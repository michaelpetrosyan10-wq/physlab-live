import type { Random } from "../random";
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, G_EARTH as g, num as n, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "middle-is-center", habit: "everyday", name: "Assumed it balances in the middle",
    thinking: "Rulers, planks and boxes all balance in the middle, and equal distances on both sides look fair. So it's natural to go for the middle without asking how the mass is spread.",
    why: [
      "Lay a hammer across one finger. It balances close to the head, nowhere near the middle of its length.",
      "Now imagine sawing a broom in two at its balancing point. The short piece with the brush weighs much more than the long one, and still the two sides balanced. So balance isn't about equal weights either. What has to match is mass × distance.",
    ],
    fix: "Let every piece count by its mass. The balancing point ends up closer to where most of the mass is.",
    always: "Find where most of the mass is. The balancing point is on that side of the middle.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left a part out",
    thinking: "One piece or one effect stood out, and you worked with that. A quieter one belongs in the answer too, and it's easy to miss: a light handle, the turning that comes along with the moving, or the second half of a push.",
    why: [
      "If the handle didn't count, a hammer would balance right in the middle of its head. Put your finger there and see: it tips toward the handle at once, however light the handle is.",
      "The balancing point, the moment of inertia and the energy are all sums over every piece. If you leave a piece out, you get the right answer for a different object.",
    ],
    fix: "Before you calculate, list all the pieces and all the motions. Then tick each one off as it goes into your sum.",
    always: "Count the pieces before you add them up, and again after.",
  },
  {
    id: "other-point", habit: "viewpoint", name: "Measured from the wrong point",
    thinking: "There are several distances in the picture: to an edge, to a middle, along the whole length. Each of them is good for something, but the one you picked starts or ends at a different point than this rule needs.",
    why: [
      "Think of a child on a carousel. How fast the child goes around depends on how far the child is from the middle. The size of the carousel doesn't matter, and neither does the distance to the edge.",
      "Balancing points and axes work the same way. A plank counts at its own middle, even if its end is much farther away.",
    ],
    fix: `Say both ends of your distance out loud, such as "from this axis to the center of this piece".`,
    always: "For every distance, ask: from where, and to where?",
  },
  {
    id: "must-be-inside", habit: "picture", name: "Looked for it inside the material",
    thinking: `"Center of mass" sounds like a real spot in the object, one you could mark with a pen. So it seems there has to be some material there.`,
    why: [
      "Hang a bracelet over your finger, first by one spot and then by another. Each time, its empty middle comes to rest right below your finger. So that's where the balancing point is, and there's no bracelet there at all.",
      "An average doesn't have to be one of the things you're averaging. Families can have 1.5 children on average, and nobody goes looking for the half child.",
    ],
    fix: "Think of it as an average position. If the object is bent or hollow, that position can be in empty air.",
    always: "The center of mass is a position, not a piece.",
  },
  {
    id: "falling-and-turning", habit: "names", name: "Mixed up falling and turning",
    thinking: "The falling and the turning happen to the same body at the same time, so it seems that one has to affect the other. And when a ball rolls down a ramp, the two really are tied together.",
    why: [
      "Toss a pen so that it spins, and watch it turn. It keeps the same beat on the way up and on the way down. Jugglers depend on that, because it lets them catch every club by the handle.",
      "Gravity pulls on every piece in proportion to its mass, so the twists on the two sides of the center of mass cancel, just as they do when you balance the thing on a finger. And without a twist, the turning can't change.",
    ],
    fix: "Ask two separate questions. Where does the center go? That depends on the total force. How does the body turn? That depends on the twist around the center.",
    always: "The center follows the force, and the turning follows the twist.",
  },
  {
    id: "push-off-nothing", habit: "cause", name: "Pushed against nothing",
    thinking: "When you arch, kick or swing your arms in the air, you can feel that you're doing something, and your body really does change its shape. So it seems that this should lift you or make you lighter.",
    why: [
      "Stand on a bathroom scale and swing your arms up. The number jumps, because your feet are pressing on the scale. In the air there's no scale and no floor, so nothing can push back on you.",
      "When one part of your body goes up, another part goes down. The average of them all, the center of mass, stays on the curve that was settled when your feet left the ground.",
    ],
    fix: "Ask what there is to push against. In the air there's nothing, so all you can change is your shape around the center.",
    always: "In the air you can change your shape, but not the path of your center.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Used the wrong power",
    thinking: "In these rules some things count once and others count squared. For balance, distance counts just once, and that's the rule you learn first, so it's easy to mix them up.",
    why: [
      "Hold a hammer near its head and twist it back and forth. Then hold it by the end of the handle and do it again. It's the same hammer, but now it's far harder to turn, much more than you'd expect if distance counted only once.",
      "That's because distance comes in twice. A piece twice as far out has to move twice as fast for the same turning, and its momentum also has twice the distance to the axis. Two times two makes four.",
    ],
    fix: "Balance: mass × distance. Moment of inertia: mass × distance squared. Push on a circle: speed squared.",
    always: "For balance, distance counts once. For turning, it counts squared.",
  },
  {
    id: "other-shape", habit: "names", name: "Used the number for another shape",
    thinking: "The factors all look alike: 1, ½, 2/5, ¼, 1/3, 1/12. Each one belongs to a certain shape and a certain axis, and the one you used goes with another shape, or with another axis of this one.",
    why: [
      "The factor tells you how much of the mass is far out. In a ring all of it is at the distance R, so the factor is 1. A disc has a lot of its mass closer in, so its factor has to be smaller, and a ball has even more near the axis.",
      "The axis matters just as much. When a coin spins on its edge, the parts near the vertical line across it hardly move. So that has to be easier than turning it like a wheel, and in fact the factor is half as large.",
    ],
    fix: "Sketch the shape and the axis, and ask how far most of the mass is from the axis. Then choose the factor and check that it fits.",
    always: "Name the shape and the axis before you name the factor.",
  },
  {
    id: "not-through-center", habit: "limits", name: "Started from the wrong axis",
    thinking: "When a rule works this well, you expect it to work from any point. It's easy to miss its one condition, which is that you have to start at the center of mass.",
    why: [
      "Swing a broomstick by its end, and then twirl it around its middle. The middle is much easier. But if you could always add M d² when you move the axis, going from the end to the middle would make it harder.",
      "The rule works because the sum of mass × distance comes out to zero when you measure from the center of mass. From any other point it generally doesn't, so there's an extra term that the rule leaves out.",
    ],
    fix: "Always go through the center. First subtract M d² to get down to I₀, and then add the new M d².",
    always: "I is lowest at the center of mass. Start there, or go there first.",
  },
  {
    id: "forgot-turning", habit: "part", name: "Forgot that it also turns",
    thinking: "It's true that without friction, everything slides down a ramp at the same rate. And a rolling ball looks a lot like a sliding one, so it's easy to overlook that it's also turning.",
    why: [
      "Turn a bicycle upside down and spin one wheel fast. It isn't going anywhere, but you still wouldn't put your hand in it. There's energy in the turning alone.",
      "The height of a ramp gives a fixed amount of energy. Whatever goes into turning is missing from the forward motion, so anything that rolls has to arrive later than something that slides without friction.",
    ],
    fix: "Always write down both energies: ½ M v² for the motion of the center, and ½ I ω² for the turning.",
    always: "If it rolls, it has two kinds of energy: moving and turning.",
  },
  {
    id: "weight-decides", habit: "everyday", name: "Let the weight decide",
    thinking: "A heavy thing seems to push harder down the ramp, and a light, hollow one seems easier to get going. Weight matters nearly everywhere in daily life, so you'd expect it to matter here too.",
    why: [
      "Roll a small marble and a large one down a tilted board, side by side. They stay together all the way.",
      "A heavier ball gets more energy from the same height, but it also has more mass to get moving and turning, and the two cancel. What doesn't cancel is how the mass is spread, because mass far from the axis takes more energy to turn.",
    ],
    fix: "Forget about kilograms and size. Just ask where the mass is: near the axis, or out at the rim.",
    always: "In a rolling race, look at the shape, not the weight.",
  },
  {
    id: "two-views", habit: "viewpoint", name: "Mixed two points of view",
    thinking: "You can watch this from the turning floor or from the ground beside it. Speeds, paths and pushes look different from the two places, and part of your answer came from the wrong one.",
    why: [
      "When a car speeds up, you feel thrown back into your seat. A friend at the roadside doesn't see anything throw you. She sees the seat pushing you forward. So the real push and the feeling point in opposite directions.",
      "Speeds change with the point of view too. If you walk toward the back of a slow train at just the right pace, a farmer outside sees you staying in one place.",
    ],
    fix: "Decide whose point of view you're using. From the ground, use the speed seen from the ground and only the real pushes. On the turning floor, use your speed over the floor and add the throws.",
    always: "First say who's watching: someone on the floor, or someone on the ground?",
  },
  {
    id: "wrong-throw", habit: "names", name: "Mixed up the two throws",
    thinking: "On a turning floor there are two throws. Everybody knows the outward one from riding a carousel, so it comes to mind first, and it's easy to forget the sideways one or mix the two up.",
    why: [
      "If you stand still on a carousel, you feel only the outward throw, m r ω², and it depends on where you're standing. Once you walk, there's a second throw, 2 m ω v, at right angles to your path. That one doesn't care where you are, only how fast you walk.",
      "You can see it when children throw a ball to each other across a playground merry-go-round. It always misses to the side, and always to the same side.",
    ],
    fix: "Ask two questions. How far out am I? That gives the outward throw. How fast am I moving over the floor? That gives the sideways one.",
    always: "Standing: outward, m r ω². Moving: sideways too, 2 m ω v.",
  },
  {
    id: "turns-not-radians", habit: "units", name: "Lost the 2π",
    thinking: "Once around sounds like one, so the 2π gets lost along the way. That happens with the distance around a circle, and with the turning speed too.",
    why: [
      "Measure once around a cup with a piece of string. The string is much longer than one radius, or even two. It's a little more than six of them, and that's the 2π.",
      "It's the same with turning. One turn in 10 seconds isn't 0.1 radians per second, because a full turn is 6.28 radians. It's 0.628.",
    ],
    fix: "For the distance once around, write 2π × radius. For ω, write 2π ÷ the time of one turn.",
    always: "Once around is 2π radii, and one turn is 2π radians.",
  },
  {
    id: "upside-down", habit: "sums", name: "Combined the numbers the wrong way",
    thinking: "You had the right idea, but the numbers went together the wrong way. Maybe the wrong one ended up on top, or there was a minus for a plus, a plain sum where you needed Pythagoras, or a ½ that got lost.",
    why: [
      "Try an extreme case. A very heavy child has to sit almost in the middle of a seesaw. If your formula sends the heavier child farther out, it's upside down.",
      "You can do this with any rule. Imagine that one of the numbers is huge, and ask whether the answer should get larger or smaller. You can nearly always tell without a formula.",
    ],
    fix: "Before you trust a result, ask yourself: if there's more of this, should the answer go up or down?",
    always: "Imagine one number is huge, and check that the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out belongs to this problem, but it isn't quite what was asked for. It's a number from along the way, or a close neighbor of the answer, and it feels finished because it took some work to get there.",
    why: [
      "The units can tell you. A sum of mass × position has kilograms in it, but a position is just in meters. As long as the kilograms are still there, you haven't divided yet.",
      "So can the last words of the question. The energy of turning and the energy of moving are both real parts of the problem, but only one of them was asked for.",
    ],
    fix: "Say what your number is, with its unit. Then check that against the last sentence of the question.",
    always: "Say what your number is, then read the question once more.",
  },
];

const TURN = 2 * Math.PI;
const rate = (w: number): string => `${n(w)} ${n(w) === "1" ? "radian" : "radians"} per second`;

/** A problem as it is written below. A wrong answer is its value, what was done, the mistake, and the work line by line. */
type Draft = Omit<Made, "right" | "wrong"> & { right: { value: number; why: string }; wrong: [value: number, why: string, mistake: string, ...work: string[]][] };
/** Three wrong answers to choose from, so that the right one is not always at the same place when they stand in order. */
function pickThree(r: Random, right: number, wrong: Draft["wrong"]): Draft["wrong"] {
  const below = wrong.filter(([x]) => x < right), above = wrong.filter(([x]) => x >= right), count = wrong.length > 3 || r.chance(0.4) ? 3 : 2;
  const k = r.int(Math.max(0, count - above.length), Math.min(count, below.length)), kept = [...below.slice(0, k), ...above.slice(0, count - k)];
  return wrong.filter((w) => kept.includes(w));
}
/** Finishes a problem: typed, or now and then with the numbers to choose from. */
function either(r: Random, { typed, right, wrong, ...rest }: Draft & { typed: { unit: string; hint: string } }): Made {
  const choose = r.chance(0.3), shown = choose ? pickThree(r, right.value, wrong) : wrong, text = (x: number) => (choose ? { text: `${n(Number.isInteger(x) ? x : round(x))} ${typed.unit}` } : {});
  return { ...rest, ...(!choose && { typed }), right: { ...right, ...text(right.value) }, wrong: shown.map(([value, why, mistake, ...work]) => ({ value, why, mistake, ...(work.length > 0 && { work }), ...text(value) })) };
}

/**
 * Writes the parts of a sum and its result with equally many decimals, so that the sum comes out right as it stands there.
 * A part that is taken away is negative. Numbers that end by themselves keep all their decimals.
 */
function lined(parts: number[], total: number): string[] {
  const all = [...parts, total], small = Math.min(...all.filter((x) => x !== 0).map(Math.abs)), least = Math.min(5, Math.max(0, (parts.some((x) => x < 0) ? 3 : 2) - 1 - Math.floor(Math.log10(small) + 1e-9)));
  const at = (x: number, places: number) => Number(x.toFixed(places)), sum = (places: number) => parts.reduce((a, x) => a + at(x, places), 0);
  const exact = [0, 1, 2, 3, 4, 5].find((places) => all.every((x) => Math.abs(at(x, places) - x) < 1e-9)), fits = [least, least + 1, least + 2].find((places) => places < 6 && Math.abs(sum(places) - at(total, places)) < 1e-9);
  const places = exact ?? fits ?? Math.min(5, least + 1);
  return [...parts.map((x) => at(x, places)), sum(places)].map((x) => n(Math.abs(at(x, places)), 6));
}
/** "0.107 + 0.005 + 1.35 = 1.462" */
const plusAll = (parts: number[]): string => { const all = lined(parts, parts.reduce((a, b) => a + b)); return `${all.slice(0, -1).join(" + ")} = ${all.at(-1)}`; };
/** "22.14 − 15.65 = 6.49" */
const minus = (a: number, b: number): string => { const [x, y, left] = lined([a, -b], a - b); return `${x} − ${y} = ${left}`; };
/** The place around which many little pieces of a stick do not twist, found by trying. `mass` says how much sits at each place. */
const balance = (pieces: [mass: number, at: number][]): number => solve((x) => pieces.reduce((sum, [m, at]) => sum + m * (x - at), 0), -1000, 1000);
/** Many equal little pieces, evenly along a line. */
const strip = (mass: number, from: number, to: number, count = 200): [number, number][] => Array.from({ length: count }, (_, i) => [mass / count, from + ((i + 0.5) * (to - from)) / count]);
/** The sum of m r² over a round thing cut into rings and pieces, around an axis `d` from its center. Rings reach from `inner` to `outer`. */
function turned(mass: number, inner: number, outer: number, d: number): number {
  let [sum, all] = [0, 0];
  for (let i = 0; i < 100; i++) {
    const r = inner + ((i + 0.5) * (outer - inner)) / 100, share = inner === outer ? 1 : r;
    for (let k = 0; k < 60; k++) { const a = (TURN * (k + 0.5)) / 60; sum += share * ((d + r * Math.cos(a)) ** 2 + (r * Math.sin(a)) ** 2); all += share; }
  }
  return (mass * sum) / all;
}
/** Rolls something down a ramp by forces: friction twists it, and the ramp pulls it down. How fast is it after dropping by h? `edge` is the radius on which it rolls. */
function rollDown(c: number, outer: number, h: number, edge = outer): number {
  const pull = g * 0.3, rub = solve((f) => pull - f - (edge * edge * f) / (c * outer * outer), 0, pull);
  return moving({}, () => [pull - rub, 0], (b) => b.x * 0.3 >= h, 0.0005).vx;
}

const ideas: Idea[] = [
  {
    id: "balance-point", name: "Finding the balancing point",
    spot: "You have several masses at known positions, or an object made of parts. Where does it balance, or where does something have to go to make it balance?",
    teach: [
      "Say you carry a broomstick on your shoulder with a 3 kg shopping bag on one end and a 1 kg bag on the other. If your shoulder is in the middle, the heavy side drops. So you move toward the heavy bag until both sides twist equally hard, which means 3 × the short distance = 1 × the long one. On an 80 cm stick, that's 20 cm from the heavy bag and 60 cm from the light one.",
      "You don't have to find that by trying. Pick any zero point, say the heavy bag, and average the positions, with each one counted by its mass: (3 × 0 + 1 × 80) / 4 = 20 cm. It's the same point.",
      "Real objects have mass all over, but a part with a simple shape counts as if all its mass were at its own center. So take the object apart, write down the mass and the center of each part, and average those.",
      "It even works backward. A plate with a hole is a full plate minus the missing piece, so give that piece a minus sign, both on top and on the bottom.",
    ],
    plan: [
      "Choose a zero point and a direction. An end or an edge is usually easiest.",
      "Take the object apart. For each part, write down its mass and the position of its own center.",
      "Add up mass × position, and divide by the total mass.",
      "Check it from the balancing point: mass × distance has to be the same on both sides.",
    ],
    say: {
      ask: "Why doesn't a hammer balance in the middle of its length?",
      points: ["The head is heavier than the handle", "What has to match is mass × distance on the two sides", "The heavy head needs only a short distance", "So the point is close to the head"],
      model: "Balancing isn't about having the same length on both sides. What has to match is mass times distance. The steel head is heavy, so a short distance is enough for it, while the light handle needs a long one. That's why the balancing point is close to the head.",
    },
    step: "Finding it piece by piece",
    before: { lesson: "rotation", what: "torque, and why the twists on something at rest cancel" },
    make: (r, level): Made | null => {
      const [who, other] = r.some(PEOPLE, 2);
      if (level === 1) {
        if (r.chance(0.55)) {
          const [story, m1, d1, m2, unit] = r.pick([
            [(a: number, d: number, b: number) => `${who} (${a} kg) sits ${n(d)} m from the middle of a seesaw. How far from the middle does ${other} (${b} kg) have to sit on the other side to balance it?`, r.pick([20, 24, 25, 30, 35, 40]), r.pick([1, 1.2, 1.5, 1.8, 2]), r.pick([25, 30, 40, 45, 50, 60, 75]), "m"],
            [(a: number, d: number, b: number) => `In a mobile, a paper bird of ${a} g hangs ${n(d)} cm from the string that holds up the stick. How far from that string does a wooden fish of ${b} g have to hang on the other side? Ignore the mass of the stick.`, r.pick([10, 12, 15, 20, 30]), r.pick([10, 12, 15, 18, 20]), r.pick([16, 24, 25, 40, 50]), "cm"],
            [(a: number, d: number, b: number) => `${who} carries a light pole across one shoulder. A bucket of ${a} kg hangs ${n(d)} cm in front of the shoulder. How far behind it does a bucket of ${b} kg have to hang?`, r.pick([6, 8, 9, 10, 12]), r.pick([40, 50, 60, 70]), r.pick([5, 7, 10, 14, 15]), "cm"],
          ] as const), d2 = (m1 * d1) / m2;
          if (Math.abs(m1 / m2 - 1) < 0.1 || (unit === "m" && d2 > 2.5)) return null;
          return either(r, {
            question: story(m1, d1, m2),
            right: { value: d2, why: `Mass × distance has to match: ${m1} × ${n(d1)} = ${n(m1 * d1)}, and ${n(m1 * d1)} / ${m2} = ${n(d2)} ${unit}.` },
            wrong: [
              [(m2 * d1) / m1, "You swapped the masses. The heavier one has to be closer to the balancing point.", "upside-down", `${m2} × ${n(d1)} / ${m1} = ${n((m2 * d1) / m1)} ${unit}`],
              [d1, "Equal distances only balance equal masses.", "middle-is-center", `The same distance: ${n(d1)} ${unit}`],
              [m1 * d1, "That's mass × distance. To get a distance, you still have to divide by the other mass.", "stopped-early", `${m1} × ${n(d1)} = ${n(m1 * d1)}`],
            ],
            typed: { unit, hint: "Mass × distance has to be the same on both sides." },
            solution: [`On one side, mass × distance is ${m1} × ${n(d1)} = ${n(m1 * d1)}.`, `The other side has to match that, so ${m2} × the distance is also ${n(m1 * d1)}.`, `That makes the distance ${n(m1 * d1)} / ${m2} = ${n(d2)} ${unit}.`],
            sense: `The second one is ${m2 > m1 ? "heavier, so it has to be closer in" : "lighter, so it has to be farther out"}, and it is.`,
            proof: () => solve((x) => balance([[m1, -d1], [m2, x]]), 0.01, 900),
          });
        }
        const m1 = r.pick([0.2, 0.3, 0.5, 1, 1.5, 2, 3]), m2 = r.pick([0.4, 0.6, 1, 1.5, 2, 4, 5, 6]), L = r.pick([20, 30, 40, 50, 60, 80, 100]), X = (m2 * L) / (m1 + m2);
        if (Math.abs(m1 / m2 - 1) < 0.2 || m2 / m1 > 8) return null;
        const [a, b] = r.pick([["a wooden ball", "a steel ball"], ["a red weight", "a blue weight"], ["a bag of rice", "a bag of beans"], ["a bag of apples", "a bag of potatoes"]] as const);
        return either(r, {
          question: `A light stick, ${L} cm long, has ${a} (${n(m1)} kg) at its left end and ${b} (${n(m2)} kg) at its right end. How far from the left end is the balancing point?`,
          right: { value: X, why: `From the left end: (${n(m1)} × 0 + ${n(m2)} × ${L}) / ${n(m1 + m2)} = ${n(X)} cm.` },
          wrong: [
            [L / 2, "That's the middle of the stick, which would be right only if the two masses were equal.", "middle-is-center", `${L} / 2 = ${n(L / 2)} cm`],
            [L - X, "That's the distance from the right end, but the question asks for it from the left.", "other-point", `${n(m1)} × ${L} / ${n(m1 + m2)} = ${n(L - X)} cm`],
            [m2 * L, "That's mass × position. You still have to divide by the total mass.", "stopped-early", `${n(m2)} × ${L} = ${n(m2 * L)}`],
            [(m1 * L) / m2, "You divided one mass by the other. In an average you divide by the total mass, and the mass at the far end goes on top.", "upside-down", `${n(m1)} × ${L} / ${n(m2)} = ${n((m1 * L) / m2)} cm`],
          ],
          typed: { unit: "cm", hint: "Average the two positions, with each one counted by its mass. The left end is at 0." },
          solution: [`Measure from the left end, so the first mass is at 0 and the second is at ${L} cm.`, `Mass × position adds up to ${n(m1)} × 0 + ${n(m2)} × ${L} = ${n(m2 * L)}.`, `Divide by the total mass, ${n(m1)} + ${n(m2)} = ${n(m1 + m2)} kg, and you get ${n(X)} cm.`],
          sense: `It's closer to the ${m2 > m1 ? "right" : "left"} end, where the heavier one is. As a check, ${n(m1)} × ${n(X)} and ${n(m2)} × ${n(L - X)} both come to ${n(m1 * X)}.`,
          proof: () => balance([[m1, 0], [m2, L]]),
        });
      }
      if (level === 2) {
        const [thing, stick, ms, L, head, mh, wide] = r.pick([
          ["hammer", "handle", r.pick([0.2, 0.3, 0.4]), r.pick([26, 28, 30]), "steel head", r.pick([0.5, 0.6, 0.8, 1]), r.pick([2, 3])], ["broom", "stick", r.pick([0.4, 0.5, 0.6]), r.pick([120, 130, 140]), "brush", r.pick([0.3, 0.35, 0.8]), r.pick([4, 5, 6])],
          ["paddle", "shaft", r.pick([0.4, 0.5]), r.pick([100, 110, 120]), "blade", r.pick([0.3, 0.6, 0.7]), r.pick([20, 25])], ["spade", "handle", r.pick([0.6, 0.8]), r.pick([90, 100]), "steel blade", r.pick([1, 1.2, 1.4]), r.pick([14, 15])], ["mallet", "handle", r.pick([0.2, 0.3]), r.pick([25, 30, 35]), "rubber head", r.pick([0.4, 0.5, 0.6]), r.pick([3, 4])],
        ] as const), at = L + wide, X = (ms * (L / 2) + mh * at) / (ms + mh);
        return either(r, {
          question: `A ${thing} has a ${stick} of ${n(ms)} kg, ${L} cm long, and a ${head} of ${n(mh)} kg at one end of it. The middle of the ${head} is ${wide} cm beyond the end of the ${stick}. How far from the free end of the ${stick} is the balancing point?`,
          right: { value: X, why: `The ${stick} counts at its center, ${n(L / 2)} cm, and the ${head} at ${at} cm: (${n(ms)} × ${n(L / 2)} + ${n(mh)} × ${at}) / ${n(ms + mh)} = ${n(X)} cm.` },
          wrong: [
            [(ms * L + mh * at) / (ms + mh), `You counted the ${stick} at its far end. Its mass is spread along its length, so it counts at its own center, ${n(L / 2)} cm.`, "other-point", `(${n(ms)} × ${L} + ${n(mh)} × ${at}) / ${n(ms + mh)} = ${n((ms * L + mh * at) / (ms + mh))} cm`],
            [(L / 2 + at) / 2, `You went halfway between the two centers, but the ${head} and the ${stick} don't have the same mass.`, "middle-is-center", `(${n(L / 2)} + ${at}) / 2 = ${n((L / 2 + at) / 2)} cm`],
            [(mh * at) / (ms + mh), `You left the ${stick} out of the sum. It adds ${n(ms)} × ${n(L / 2)} to mass × position.`, "one-part-only", `${n(mh)} × ${at} / ${n(ms + mh)} = ${n((mh * at) / (ms + mh))} cm`],
            [at, `That's where the ${head} would balance alone. The ${stick} moves the point toward itself.`, "one-part-only", `The middle of the ${head}: ${at} cm`],
          ],
          typed: { unit: "cm", hint: `There are two parts, and each counts at its own center. How far from the free end is the center of the ${stick}, and how far is the center of the ${head}?` },
          solution: [`Take it apart, and measure everything from the free end of the ${stick}.`, `The ${stick} has ${n(ms)} kg, with its center at ${L} / 2 = ${n(L / 2)} cm. The ${head} has ${n(mh)} kg, with its center at ${L} + ${wide} = ${at} cm.`, `Mass × position adds up to ${n(ms)} × ${n(L / 2)} + ${n(mh)} × ${at} = ${n(ms * (L / 2) + mh * at)}.`, `Divide by the total mass, ${n(ms + mh)} kg, and you get ${n(X)} cm.`],
          sense: `It's between the two centers, and closer to the ${mh > ms ? head : stick}, which is heavier.`,
          proof: () => balance([...strip(ms, 0, L), [mh, at]]),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const L = r.pick([3, 4, 5, 6]), out = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), M = r.pick([20, 25, 30, 40, 50, 60]), m = r.pick([20, 25, 30, 40, 50, 60]), arm = L / 2 - out, x = (M * arm) / m;
        if (arm < 0.3 || x > out * 0.95 || x < 0.15 || M === m) return null;
        return either(r, {
          question: `A plank, ${L} m long and ${M} kg, lies loose on a flat roof and sticks out ${n(out)} m past the edge. ${who} (${m} kg) walks out along it. How far past the edge can ${who} get before the plank tips?`,
          right: { value: x, why: `The center of the plank is ${n(L / 2)} − ${n(out)} = ${n(arm)} m inside the edge. ${M} × ${n(arm)} = ${n(M * arm)}, and ${n(M * arm)} / ${m} = ${n(x)} m.` },
          wrong: [
            [(M * (L / 2)) / m, "You measured from the end of the plank. It tips around the edge of the roof, so every distance has to start there.", "other-point", `${M} × ${n(L / 2)} / ${m} = ${n((M * (L / 2)) / m)} m`],
            [(M * (L - out) ** 2) / (2 * L * m), "You counted only the part that's on the roof. The part outside has weight too, and it pulls down on the other side.", "one-part-only", `On the roof: ${M} × ${n(L - out)} / ${L} = ${n((M * (L - out)) / L)} kg, its middle at ${n((L - out) / 2)} m`, `${n((M * (L - out)) / L)} × ${n((L - out) / 2)} / ${m} = ${n((M * (L - out) ** 2) / (2 * L * m))} m`],
            [(m * arm) / M, "You swapped the masses. A heavier plank should let you walk farther out, not less far.", "upside-down", `${m} × ${n(arm)} / ${M} = ${n((m * arm) / M)} m`],
          ],
          typed: { unit: "m", hint: "The plank tips around the edge of the roof. How far from that edge is its center?" },
          solution: ["Just before it tips, the plank is balancing on the edge of the roof, so we measure from there.", `The center of the plank is ${n(L / 2)} m from its end, and ${n(out)} m of it is past the edge. That puts the center ${n(arm)} m inside the edge.`, `Inside, mass × distance is ${M} × ${n(arm)} = ${n(M * arm)}. Outside, it's ${m} × the distance to ${who}.`, `They're equal at ${n(M * arm)} / ${m} = ${n(x)} m.`],
          sense: `That's still ${n(out - x)} m from the end of the plank. A heavier person would tip it even sooner.`,
          proof: () => solve((q) => balance([...strip(M, out - L, out), [m, q]]), 0, out + 5),
        });
      }
      if (kind === 1) {
        const R = r.pick([6, 8, 9, 10, 12, 15, 20]), hole = r.pick([2, 3, 4, 5, 6, 8, 10]), e = r.pick([2, 3, 4, 5, 6, 8, 10]), x = (hole * hole * e) / (R * R - hole * hole);
        if (hole + e > R - 1 || x < 0.2) return null;
        return either(r, {
          question: `A round wooden disc has a radius of ${R} cm. Someone cuts a round hole of radius ${hole} cm in it, and the center of the hole is ${e} cm from the center of the disc. How far from the center of the disc does it balance now?`,
          right: { value: x, why: `The full disc balances at its center. The missing piece counts ${hole}² = ${hole * hole} at ${e} cm, and what's left counts ${R}² − ${hole}² = ${R * R - hole * hole}. So it's ${hole * hole} × ${e} / ${R * R - hole * hole} = ${n(x)} cm, on the side away from the hole.` },
          wrong: [
            [(hole * hole * e) / (R * R), "You divided by the full disc. But the missing piece is gone, so you have to divide by the mass that's left.", "one-part-only", `${hole * hole} × ${e} / ${R * R} = ${n((hole * hole * e) / (R * R))} cm`],
            [(hole * e) / (R - hole), "The mass of a round piece goes with its area, so the radius counts squared.", "wrong-power", `${hole} × ${e} / (${R} − ${hole}) = ${n((hole * e) / (R - hole))} cm`],
            [0, "The center would be right for a full disc. With a hole on one side, the other side is heavier.", "middle-is-center", "Still at the center: 0 cm"],
          ],
          typed: { unit: "cm", hint: "The disc with the hole plus the piece that was cut out make a full disc. Where does each of them balance?" },
          solution: ["Imagine putting the missing piece back. Then the disc is full, and it balances at its center.", `Areas can stand for masses, and the π cancels. So the hole counts ${hole}² = ${hole * hole}, and the rest counts ${R}² − ${hole}² = ${R * R - hole * hole}.`, `Around the center the two have to balance, so ${hole * hole} × ${e} = ${R * R - hole * hole} × the distance of the rest.`, `That distance is ${n(hole * hole * e)} / ${R * R - hole * hole} = ${n(x)} cm, on the side away from the hole.`],
          sense: `The point moves toward the side with more wood. It moves less than ${e} cm, the distance of the hole, because more than half of the disc is still there.`,
          // Another way: cut the disc into thin strips across, and take the hole out of each of them.
          proof: () => { const wide = (rad2: number, x0: number) => 2 * Math.sqrt(Math.max(0, rad2 * rad2 - x0 * x0)), left = (q: number) => wide(R, q) - wide(hole, q - e); return -area((q) => q * left(q), -R, R, 20000) / area(left, -R, R, 20000); },
        });
      }
      const w = r.pick([40, 60, 80]), h1 = r.pick([20, 30, 40, 50, 60]), h2 = r.pick([15, 24, 30, 36, 45, 60]), A1 = w * h1, A2 = (w * h2) / 2, y = (A1 * (h1 / 2) + A2 * (h1 + h2 / 3)) / (A1 + A2);
      return either(r, {
        question: `A sign cut from an even sheet of cardboard is shaped like a house: a rectangle ${w} cm wide and ${h1} cm high, with a triangle on top that's just as wide and ${h2} cm high. How high above its bottom edge does it balance?`,
        right: { value: y, why: `The rectangle has ${n(A1)} cm² with its center at ${n(h1 / 2)} cm. The triangle has ${n(A2)} cm² and balances a third of the way up, at ${h1} + ${n(h2 / 3)} = ${n(h1 + h2 / 3)} cm. The average is ${n(y)} cm.` },
        wrong: [
          [(A1 * (h1 / 2) + A2 * (h1 + h2 / 2)) / (A1 + A2), "You had the triangle balancing halfway up. A triangle has more of its area near its base, so its balancing point is only a third of the way up.", "middle-is-center", `Triangle at ${h1} + ${n(h2 / 2)} = ${n(h1 + h2 / 2)} cm`, `Average: ${n((A1 * (h1 / 2) + A2 * (h1 + h2 / 2)) / (A1 + A2))} cm`],
          [(A1 * (h1 / 2) + 2 * A2 * (h1 + h2 / 3)) / (A1 + 2 * A2), "You gave the triangle the area of a full rectangle. It only has half of width × height.", "other-shape", `Triangle: ${w} × ${h2} = ${n(2 * A2)} cm²`, `Average: ${n((A1 * (h1 / 2) + 2 * A2 * (h1 + h2 / 3)) / (A1 + 2 * A2))} cm`],
          [(h1 + h2) / 2, "That's half of the total height. The sign gets narrow at the top, so more of it is lower down.", "middle-is-center", `(${h1} + ${h2}) / 2 = ${n((h1 + h2) / 2)} cm`],
          [h1 / 2, "That's the center of the rectangle alone. The triangle on top moves the point up.", "one-part-only", `${h1} / 2 = ${n(h1 / 2)} cm`],
        ],
        typed: { unit: "cm", hint: "Take it as two parts, and let areas stand for masses. A triangle balances a third of the way up from its base." },
        solution: ["The cardboard is the same all over, so areas can stand for masses. Take the sign apart.", `The rectangle has ${w} × ${h1} = ${n(A1)} cm², with its center at ${n(h1 / 2)} cm.`, `The triangle has ½ × ${w} × ${h2} = ${n(A2)} cm². It balances a third of the way up from its base, at ${h1} + ${h2} / 3 = ${n(h1 + h2 / 3)} cm.`, `The average is (${n(A1)} × ${n(h1 / 2)} + ${n(A2)} × ${n(h1 + h2 / 3)}) / ${n(A1 + A2)} = ${n(y)} cm.`],
        sense: `It's higher than ${n(h1 / 2)} cm, the center of the rectangle alone, and lower than ${n((h1 + h2) / 2)} cm, half of the total height.`,
        proof: () => { const wide = (q: number) => (q < h1 ? w : (w * (h1 + h2 - q)) / h2); return area((q) => q * wide(q), 0, h1 + h2, 20000) / area(wide, 0, h1 + h2, 20000); },
      });
    },
  },
  {
    id: "two-stories", name: "Falling and turning, side by side", concept: true,
    spot: "Something flies, falls or gets pushed, and it's turning at the same time. The question is where its center goes, or whether its turning changes. There's nothing to calculate.",
    teach: [
      "Put two glowing dots on a stick, one at the balancing point and one at the end, and toss it in the dark. The first dot draws a smooth curve, like a thrown pebble. The second one draws loops around that curve. Everything the stick does is just those two motions put together.",
      "The first one is the motion of the center, and only the total outside force matters for it, no matter where that force acts. For the stick that's gravity, so its center moves like anything else you throw. The same goes for you: once you're in the air, nothing you do with your arms and legs can change that curve.",
      "The second one is the turning around the center, and only the twist around that point matters for it. Gravity doesn't give one, because the twists from the two sides of the balancing point cancel. So in the air the turning goes on at a steady rate.",
      "And remember that the center is a position, not a piece. When you bend, it can be outside your body. High jumpers use that: the body goes over the bar one part at a time, while the center passes below it.",
    ],
    see: {
      demo: { module: "projectile", params: { angle: 60, speed: 12, mass: 0.15, diameter: 0.075, airDensity: 0 }, sliders: ["mass", "diameter", "airDensity"] },
      guess: "Let this ball stand for the center of mass of anything you toss. If there's no air, does its path change when the thing is heavier or larger? Try 0.15 kg and then 10 kg, and the largest diameter.",
      saw: "Nothing changes. It lands 12.7 m away every time and climbs to 5.5 m. So if you toss a wrench, a cat or a ball in the same way, their centers all follow the same curve. Only the air can make a difference.",
    },
    plan: [
      "Find the center of mass. It can be outside the material.",
      "First the center: which forces come from outside? Only their total moves the center, no matter where they act.",
      "Then the turning: does any of them give a twist around the center? Gravity never does, as long as it pulls equally hard on every kilogram.",
      "Put the two together, and don't let one change the other.",
    ],
    say: {
      ask: "Why can a cat turn over in the air, but not slow its fall by kicking?",
      points: ["In the air there's nothing to push against", "The center of mass falls the way gravity says", "Kicking moves one part of the body up and another part down", "Twisting parts of the body against each other only changes the shape around the center"],
      model: "To change how its center falls, the cat would have to push on something outside, and there's only thin air. When it kicks its legs down, the rest of its body goes up a little, so the average stays on its curve. It can still bend and twist its parts against each other and end up feet first, but all of that happens around the falling center.",
    },
    step: "Turning around a point that is falling",
    before: { lesson: "rotation", what: "why only outside forces move the center of mass, and why it takes a twist to change the turning" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, heavy] = r.pick([["hammer", "head"], ["broom", "brush"], ["tennis racket", "frame"], ["ax", "blade"], ["golf club", "metal end"]] as const);
          return {
            question: `You toss ${thing === "ax" ? "an ax" : `a ${thing}`} across a yard, and it tumbles as it flies. Which point of it follows a smooth curve, like a small stone would? Ignore the air.`,
            right: ["Its center of mass", `That's the point where it would balance on your finger, closer to the ${heavy} than the middle of its length is. Gravity moves it as if all the mass were there.`],
            wrong: [["The middle of its length", `The ${heavy} is heavier than the other end, so the middle of the length isn't the balancing point. It draws loops too.`, "middle-is-center"], [`The exact center of the ${heavy}`, "That's close, but the other end counts too. This point still draws small loops around the true one.", "one-part-only"]],
            solution: ["Gravity is the only outside force.", "The total outside force moves the center of mass as if all the mass were there.", "So the center flies like a small stone, and every other point circles around it."],
            sense: "You can test this. Balance the thing on a finger, mark the spot with bright tape, and film a toss.",
            because: "Take two equal balls joined by a stick. Whenever one is a little above the average, the other is just as far below it, so the point halfway between them doesn't show any of the tumbling.",
          };
        },
        (r) => {
          const thing = r.pick(["a wooden hoop", "a bracelet", "the tire of a bicycle", "a rubber ring", "a doughnut"]);
          return {
            question: `Where is the center of mass of ${thing}?`,
            right: ["In the middle of the hole", "Every piece has an equal one straight across from it, and halfway between the two is always the center."],
            wrong: [["Somewhere in the ring itself, because there has to be some material there", "The center of mass is an average position. Nothing says there has to be anything there.", "must-be-inside"], ["It doesn't have one, because the middle is empty", "Every body has one. It's the average position of all the pieces, and there's always an average.", "must-be-inside"]],
            solution: ["Pair up the pieces, so that each one goes with the equal piece straight across from it.", "The average position of each pair is the middle of the hole.", "So the average of them all is there too, even though there's nothing at that spot to touch."],
            sense: "Spin it as you throw it, and it turns neatly around its empty middle.",
            because: "Hang it on a nail from any spot on the ring. The line straight down from the nail always goes through the middle of the hole, and that's the only place where all those lines cross.",
          };
        },
        (r) => {
          const [who] = r.some(PEOPLE, 1), thing = r.pick(["an oddly shaped piece of cardboard", "a wooden map of Italy", "a flat piece of driftwood", "a cardboard letter L"]);
          return {
            question: `${who} hangs ${thing} loosely on a nail through one corner. It swings a little and comes to rest. Where is its center of mass?`,
            right: ["Somewhere on the line straight down from the nail", "If it were off to one side, the weight would twist the thing until it hung straight below."],
            wrong: [["Halfway between the highest and the lowest point", "That works for an even strip. But here one half can have much more of the mass than the other.", "middle-is-center"], ["On the side with most of the material, away from that line", "The larger side stays close to the line, and the smaller one reaches farther out. That's how the two balance around it.", "one-part-only"]],
            solution: ["Look at the twists around the nail. The nail's own push gives none, because it acts right there.", "Gravity acts as if all the weight were at the center of mass.", "At rest there's no twist, so the weight has to pull straight away from the nail. That puts the center on that line."],
            sense: "If you hang it from a second corner, you get a second line, and the center of mass is where the two cross.",
            because: "Hanging things settle as low as they can, and the center of mass is lowest when it's straight below the nail.",
          };
        },
        (r) => {
          const [thing, from, rate] = r.pick([["A juggler's club", "hand", 2], ["A drumstick", "hand", 3], ["A pancake", "pan", 1], ["A coin", "thumb", 10], ["A toy stick", "hand", 4]] as const);
          return {
            question: `${thing} leaves the ${from} and turns ${rate === 1 ? "once" : rate === 2 ? "twice" : `${rate} times`} a second on its way up. How does it turn at the very top of its flight? Ignore the air.`,
            right: ["Just as fast as before", "Gravity doesn't give any twist around the center of mass, so nothing can change the turning."],
            wrong: [["More slowly, because it's moving slowly up there", "It's the center that moves slowly at the top. The turning is a separate problem.", "falling-and-turning"], ["For a moment it doesn't, because everything stops at the top", "Only the motion up and down stops for a moment. The turning goes on.", "falling-and-turning"]],
            solution: ["Changing the turning takes a twist around the center of mass.", "Gravity pulls on every piece in proportion to its mass, and around the center those twists cancel.", "So the turning stays the same on the way up, at the top and on the way down."],
            sense: "In a slow-motion film of a coin toss, the coin flips at a steady beat all the way.",
            because: "Ride along with the center. In that falling view gravity seems to be gone, and something that's turning in empty space just keeps on turning.",
          };
        },
      ],
      2: [
        (r) => {
          const thing = r.pick(["rulers", "sticks", "wooden slats", "steel bars"]);
          return {
            question: `Two identical ${thing} are dropped at the same moment, with their middles at rest and at the same height. One is spinning end over end, and the other isn't turning at all. Which middle comes down faster? Ignore the air.`,
            right: ["Both come down side by side", "The same weight pulls on the same mass. The spinning doesn't change the total force."],
            wrong: [["The spinning one, because it's already moving", "Its ends are moving, but its middle starts from rest, just like the other one.", "falling-and-turning"], ["The one that isn't spinning, because spinning holds a thing up", "Spinning doesn't give any upward force. A helicopter needs air for that.", "falling-and-turning"]],
            solution: ["The center moves the way the total outside force tells it to.", "That force is the weight, and it's the same for both, spinning or not.", "So both centers have the same acceleration, and they fall side by side."],
            sense: "The tip of the spinning one might touch the floor first, but we're asking about the middles.",
            because: "Film them from an elevator that's falling along with them. One just hangs there and the other turns in place, and neither one drifts away.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [place, move, other] = r.pick([["jumps off a wall", "throws both arms up", "body"], ["leaves a trampoline", "pulls both knees up to the chest", "upper body"], ["jumps for a basketball", "swings both legs back", "upper body"], ["leaps over a brook", "stretches both arms forward", "rest of the body"]] as const);
          return {
            question: `${who} ${place} and, once in the air, ${move}. What does that do to the path of ${who}'s center of mass? Ignore the air.`,
            right: ["Nothing, it stays on the same curve", "All those pushes are inside the body. Gravity is still the only outside force."],
            wrong: [["It gets lifted a little, because of the swing", `There's nothing to push against. The swing moves one part one way and the ${other} the other way.`, "push-off-nothing"], ["It gets pushed the opposite way", `The ${other} does move the opposite way, but the average of all the parts doesn't.`, "one-part-only"]],
            solution: ["In the air, gravity is the only outside force.", "The muscles push one part of the body against another. Those pushes come in pairs and cancel.", "So the center of mass follows the curve that was settled when the feet left the ground."],
            sense: "What does change is the shape around the center. That's how a hand can reach higher, or the feet can clear more.",
            because: `Add up mass × change of position over the whole body. Whatever the moving limbs add on one side, the ${other} makes up for on the other.`,
          };
        },
        (r) => {
          const [sport, bar] = r.pick([["A high jumper", "the bar"], ["A pole vaulter", "the bar"], ["An acrobat, folded like a hairpin,", "a rope"]] as const), it = bar === "a rope" ? "the rope" : "the bar";
          return {
            question: `${sport} gets over ${bar}, although the center of mass stays a little below ${it} the whole time. How can that be?`,
            right: ["The body is bent, so the center is outside it, just below", "The body goes over one part at a time. At every moment, most of the mass hangs lower on the two sides."],
            wrong: [["It can't, because the center is always inside the body", "In a bent body the average position can be in the air next to it, as it is in a ring.", "must-be-inside"], ["The legs kick in the air and lift the center over at the last moment", "Kicking against nothing doesn't lift anything. The path of the center was settled at takeoff.", "push-off-nothing"]],
            solution: ["The center of mass is the average position of all the parts.", `While the middle of the body is above ${it}, the head and the legs hang down on the two sides.`, "So the average can be lower than the part that's just passing over."],
            sense: "That's worth doing. The same takeoff lifts the center to the same height, but a bent body clears more.",
            because: "Pull a wet towel slowly over a clothesline. Most of it is always hanging below the line, and yet all of it gets across.",
          };
        },
        (r) => {
          const [thing, end] = r.pick([["wrench", "handle"], ["hammer", "handle"], ["hockey stick", "blade"], ["heavy key", "tip"]] as const), place = r.pick(["over smooth ice", "over a table with an air cushion", "through empty space"]);
          return {
            question: `Someone gives a ${thing} a shove, and it glides ${place}, turning as it goes. What does its center of mass do?`,
            right: ["It moves in a straight line at a steady speed", "No force acts along its path, so the center keeps its velocity. All the other points circle around it."],
            wrong: [["It swings from side to side as the thing turns", `The ${end} does that. For the center to swing, something outside would have to push it sideways.`, "falling-and-turning"], ["It slows down, because the turning uses up the motion", "The turning doesn't use anything up. Without a twist it just goes on, and so does the forward motion.", "falling-and-turning"]],
            solution: ["Along its path, no outside force acts.", "So the center of mass keeps its speed and its direction.", "Nothing twists the thing either, so it also turns at a steady rate. The two motions go on side by side."],
            sense: "You can see it in a photograph taken with many flashes. The marks at the center are in a straight line, equally far apart.",
            because: "If the center swung to one side, the total momentum would change, and there's nothing outside to change it.",
          };
        },
      ],
      3: [
        (r) => {
          const [thing, place] = r.pick([["plank", "on smooth ice"], ["steel beam", "outside a space station"], ["ladder", "on a frozen pond with no friction at all"], ["pole", "on an air table"]] as const), F = r.pick([10, 20, 30, 50]);
          return {
            question: `A ${thing} is lying still ${place}. You push it straight across with ${F} N for one second, first at its middle, and another time at one end. How does its center of mass move afterward in the two cases?`,
            right: ["The same in both cases, but the second time it also turns", `The total force is ${F} N both times, and only the total moves the center. Where it acts decides the turning.`],
            wrong: [["More slowly the second time, because part of the push goes into the turning", "A force doesn't get used up by turning something. All of it moves the center, and it gives a twist as well.", "falling-and-turning"], ["The second time it doesn't move, only the end does", "It's true that the end moves the most. But an outside force is acting, so the center can't stay at rest.", "one-part-only"]],
            solution: ["First the center: total outside force = mass × acceleration of the center. Where the force acts isn't in there.", `So ${F} N for one second gives the center the same speed both times.`, "Then the turning. A push at the middle has no distance to the center, so it gives no twist. At the end the distance is large, so the thing starts to turn as well."],
            sense: "Does the second push cost you more? Yes. The end gives way faster, so your hand moves farther in that second and does more work.",
            because: "Look at the momentum. The same push for one second gives the same momentum wherever it acts, and momentum is the mass times the speed of the center.",
          };
        },
        (r) => {
          const thing = r.pick(["A pencil", "A long pole", "A ruler", "A straight stick"]);
          return {
            question: `${thing} stands upright on a perfectly smooth floor. It tips over and falls flat. Where does its middle end up?`,
            right: ["Right where the foot was standing", "A smooth floor can't push sideways, so the center only moves straight down."],
            wrong: [["Half a length to the side, because the foot stays where it is", "On a rough floor that's nearly what happens, because the floor holds the foot. A smooth floor can't, so the foot slides away to the other side.", "falling-and-turning"], ["A whole length away, where the tip comes down", "The tip comes down half a length away on one side, and the foot slides half a length to the other.", "other-point"]],
            solution: ["Two outside forces act, the weight and the push of the floor, and both are straight up or down.", "So nothing moves the center sideways. It goes straight down.", "When the thing lies flat, its middle is where the foot used to be, and the foot has slid away by half a length."],
            sense: "Try it with a pencil on a wet, soapy tile. The foot shoots away as the tip comes down.",
            because: "Nothing moves sideways at the start, so there's no sideways momentum. Without a sideways force there never will be, so the average position stays on the same vertical line.",
          };
        },
        (r) => {
          const [one, two] = r.pick([["a heavy ball", "a light ball"], ["a full bottle", "an empty bottle"], ["a stone", "a tennis ball"]] as const), what = r.pick(["the string breaks", "the string tears"]);
          return {
            question: `${capital(one)} and ${two} are tied together with a short string. You throw them, and they whirl around each other. In midair ${what}. What does the center of mass of the two do until one of them lands? Ignore the air.`,
            right: ["It keeps going along the same curve", "The string only pulled inside the pair. Gravity is still the only outside force."],
            wrong: [["It goes along with the heavier one from then on", "The heavier one is closer to the center, but it flies off on its own path. The light one, farther out on the other side, makes up for it.", "one-part-only"], ["It's gone, because nothing holds the two together", "The center of mass is an average position. It's there whether or not anything holds the things together.", "must-be-inside"]],
            solution: ["Keep treating the two as one object.", "While the string held, its two pulls were a pair and canceled. Now both are gone, and that doesn't change the total.", "The weight is the only outside force, before and after. So the center keeps going along its curve."],
            sense: "It's the same when a firework bursts: the center of all the sparks keeps following the path of the shell.",
            because: "The total momentum of the two is the same just before and just after the string gives way, and that sets the velocity of the center.",
          };
        },
        (r) => {
          const thing = r.pick(["wrench", "club", "drumstick", "hammer"]);
          return {
            question: `A ${thing} tumbles while it falls faster and faster. We found the rule "twist = rate of change of angular momentum" for a point at rest. Why are we still allowed to use it around the center of mass?`,
            right: ["Because the extra force gives no twist there, just like gravity", "In the falling view there's an extra force on each piece, in proportion to its mass. Around the balancing point, forces like that cancel."],
            wrong: [["Because the rule holds around every point, no matter how it moves", "It fails around the end of the handle, for example, which gets whipped around. The extra force does give a twist there.", "not-through-center"], ["Because no force acts on something that's falling freely", "Its weight acts the whole time, and that's why it speeds up. What's missing is a twist around the center.", "one-part-only"]],
            solution: ["Ride along with the center. In that view every piece feels an extra force, −m A, opposite to the acceleration.", "It's in proportion to the mass of each piece and points the same way everywhere, just like an even gravity.", "An even gravity gives no twist around the balancing point.", "So the extra force drops out there, and the simple rule still holds."],
            sense: "That's why a tossed object turns so steadily, even though its center is speeding up the whole time.",
            because: "The sum of m × x is zero when you measure x from the center of mass. That one fact makes things balance, and it also gets rid of the extra twist.",
          };
        },
        (r) => {
          const block = r.pick(["wooden blocks", "blocks of clay", "pumpkins"]);
          return {
            question: `Two identical ${block} lie on open stands. An arrow is shot straight up into each one and sticks. One is hit in the middle and the other near its edge, so that one also spins. Which one rises higher? Ignore the air.`,
            right: ["They rise equally high", "Both get the same momentum, so their centers start out at the same speed."],
            wrong: [["The one hit in the middle, because it doesn't lose energy to spinning", "Spinning does take energy, but that comes out of what would have turned into heat, not out of the rising. The speed of the center is set by the momentum.", "falling-and-turning"], ["The spinning one, because it has more motion", "Spinning is a separate matter. It doesn't push the center upward.", "falling-and-turning"]],
            solution: ["The arrow brings the same momentum in both cases, and it sticks both times.", "The momentum of target and arrow together is their total mass times the speed of their center.", "So both centers start upward at the same speed, and gravity stops them at the same height.", "The hit near the edge also gives a twist, so that one spins on its way up."],
            sense: "Where does the energy of the spinning come from? Near the edge the target gives way more easily, so less energy turns into heat.",
            because: "The arrow gets stuck, so some energy turns into heat in both hits and energy can't tell us the height. Momentum is conserved, so that's what decides.",
          };
        },
      ],
    }),
  },
  {
    id: "swept-volume", name: "The volume of something swept around",
    spot: "For a ring, a tube or a rim: a flat shape swings once around an axis, and you want the volume, the surface, or the position of the center.",
    teach: [
      "Take a straight sausage. Its volume is the area of a slice times its length. Now bend it until the ends meet. The filling gets squeezed on the inside of the bend and stretched on the outside, and the two make up for each other, so the volume stays the same. The only question is which length to use, and it's the one along the middle, where nothing is squeezed or stretched.",
      "In a ring, that length is once around, 2π times the distance from the axis to the center of the slice. So volume = area of the slice × 2π × that distance. If the slice is 10 cm² and its center is 4 cm from the axis, you get 10 × 25.1 = 251 cm³.",
      "It works for a slice of any shape, as long as you use its center of mass. It also runs backward: if you know the volume, you can find the center of the slice.",
      "The surface follows the same rule, with the edge of the slice in place of its area: length around the slice × distance the center of that edge travels.",
    ],
    plan: [
      "Sketch the slice and the axis, and find the area of the slice.",
      "Find the center of the slice and its distance from the axis. Be careful with an inner radius, because it only reaches the edge.",
      "The center travels 2π × that distance.",
      "Volume = area × the distance the center travels. For a surface, use the length around the slice instead of its area.",
    ],
    say: {
      ask: "Why does the distance traveled by the center of the slice count, and not that of its inner or outer edge?",
      points: ["Each small patch sweeps out a thin ring", "Patches farther out make longer rings, and patches farther in make shorter ones", "On average they travel as far as the center does", "That's because the center is at the average distance"],
      model: "Each little patch of the slice makes its own thin ring, and the outer rings are longer than the inner ones. When I add them all up, only the average length matters. The average distance of all the patches from the axis is just the distance of the center of mass. So the slice sweeps out as much as if all of it were at its center.",
    },
    step: "A trick with a spinning shape",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, slice, A, R, unit] = r.pick([["A ring cake", "of cake", r.pick([20, 25, 30, 40]), r.pick([7, 8, 9, 10])], ["A life belt", "of foam", r.pick([80, 100, 120]), r.pick([25, 28, 30])], ["A bagel", "of dough", r.pick([8, 9, 10, 12]), r.pick([3, 3.5, 4])], ["A wreath of straw", "of straw", r.pick([15, 20, 25]), r.pick([14, 15, 18, 20])], ["The rubber ring of a jar", "of rubber", r.pick([0.2, 0.25, 0.3]), r.pick([4, 4.5, 5])]].map((x) => [...x, "cm"]) as [string, string, number, number, string][]), way = TURN * R, V = A * way;
        const back = r.chance(0.3);
        if (back) return either(r, {
          question: `${thing} has a volume of ${n(V, 4)} ${unit}³. The center of its cross section is ${n(R)} ${unit} from the axis. What is the area of the cross section?`,
          right: { value: A, why: `The center travels 2π × ${n(R)} = ${n(way, 4)} ${unit}, and ${n(V, 4)} / ${n(way, 4)} = ${n(A)} ${unit}².` },
          wrong: [
            [V / R, "Once around is 2π × the radius, not one radius.", "turns-not-radians", `${n(V, 4)} / ${n(R)} = ${n(V / R)}`],
            [V * way, "You multiplied. The volume is a small slice carried a long way, so the area has to be the much smaller number.", "upside-down", `${n(V, 4)} × ${n(way, 4)} = ${n(V * way)}`],
            [V / (Math.PI * R * R), "You divided by the area of the circle the center goes around. What counts is the distance once around it.", "wrong-power", `π × ${n(R)}² = ${n(Math.PI * R * R)}`, `${n(V, 4)} / ${n(Math.PI * R * R)} = ${n(V / (Math.PI * R * R))}`],
          ],
          typed: { unit: `${unit}²`, hint: "Volume = area × the distance the center travels. How far does it travel?" },
          solution: [`The center of the cross section goes once around a circle of radius ${n(R)} ${unit}, so it travels 2π × ${n(R)} = ${n(way, 4)} ${unit}.`, `Volume = area × that distance, so the area is ${n(V, 4)} / ${n(way, 4)} = ${n(A)} ${unit}².`],
          sense: "If you cut the ring open and straighten it, you get a rod with this cross section and this length.",
          proof: () => { const side = 0.01; return solve((q) => { const h = q / side; return Math.PI * ((R + side / 2) ** 2 - (R - side / 2) ** 2) * h - V; }, 0, 1000); },
        });
        return either(r, {
          question: `${thing} shows ${n(A)} ${unit}² ${slice} when you cut through it in one place. The center of that cross section is ${n(R)} ${unit} from the axis. What is the volume of the whole ring?`,
          right: { value: V, why: `The center travels 2π × ${n(R)} = ${n(way, 4)} ${unit}, and ${n(A)} × ${n(way, 4)} = ${n(V)} ${unit}³.` },
          wrong: [
            [A * R, "Once around is 2π × the radius, not one radius.", "turns-not-radians", `${n(A)} × ${n(R)} = ${n(A * R)} ${unit}³`],
            [way, "That's only the distance the center travels. You still have to multiply it by the area.", "stopped-early", `2π × ${n(R)} = ${n(way, 4)}`],
            [A * Math.PI * R * R, "You used the area of the circle the center goes around. What counts is the distance once around it.", "wrong-power", `π × ${n(R)}² = ${n(Math.PI * R * R)}`, `${n(A)} × ${n(Math.PI * R * R)} = ${n(A * Math.PI * R * R)}`],
          ],
          typed: { unit: `${unit}³`, hint: "Multiply the area by the distance the center of the cross section travels." },
          solution: [`The center of the cross section goes once around, so it travels 2π × ${n(R)} = ${n(way, 4)} ${unit}.`, `Volume = area × that distance = ${n(A)} × ${n(way, 4)} = ${n(V)} ${unit}³.`],
          sense: `If you cut the ring open and straighten it, you get a rod ${n(way)} ${unit} long with a cross section of ${n(A)} ${unit}². It has the same volume.`,
          proof: () => { const side = 0.01, h = A / side; return Math.PI * ((R + side / 2) ** 2 - (R - side / 2) ** 2) * h; },
        });
      }
      if (level === 2) {
        const [thing, w, h, inner, unit] = r.pick([["A round stone wall stands around a well", r.pick([0.3, 0.4, 0.5]), r.pick([0.8, 1, 1.2]), r.pick([0.6, 0.8, 1]), "m"], ["A raised flower bed forms a ring around a tree", r.pick([0.6, 0.8, 1]), r.pick([0.3, 0.4, 0.5]), r.pick([0.5, 0.8, 1]), "m"], ["A concrete pipe stands on its end", r.pick([0.1, 0.12, 0.2]), r.pick([1.5, 2, 2.5]), r.pick([0.3, 0.4, 0.5]), "m"], ["A silver ring for a finger has a flat band", r.pick([1.5, 2, 2.5]), r.pick([4, 5, 6]), r.pick([8, 8.5, 9, 9.5]), "mm"], ["A roll of tape has a hole in the middle", r.pick([1, 1.5, 2, 2.5]), r.pick([2, 4, 5]), r.pick([3, 3.8, 4]), "cm"]] as const);
        const A = w * h, mid = inner + w / 2, V = TURN * mid * A;
        return either(r, {
          question: `${thing}. Its cross section is a rectangle, ${n(w)} ${unit} thick and ${n(h)} ${unit} high. The inner radius is ${n(inner)} ${unit}. What is its volume?`,
          right: { value: V, why: `The center of the rectangle is ${n(inner)} + ${n(w / 2)} = ${n(mid)} ${unit} from the axis. So the volume is ${n(w)} × ${n(h)} × 2π × ${n(mid)} = ${n(V)} ${unit}³.` },
          wrong: [
            [TURN * inner * A, "The inner radius only reaches the edge of the rectangle. Its center is half a thickness farther out.", "other-point", `${n(A)} × 2π × ${n(inner)} = ${n(TURN * inner * A)}`],
            [TURN * (inner + w) * A, "You used the outer edge, which travels farther than the center of the rectangle does.", "other-point", `${n(A)} × 2π × ${n(inner + w)} = ${n(TURN * (inner + w) * A)}`],
            [mid * A, "Once around is 2π × the radius, not one radius.", "turns-not-radians", `${n(A)} × ${n(mid)} = ${n(mid * A)}`],
            [A, "That's the area of the cross section. It still has to go once around.", "stopped-early", `${n(w)} × ${n(h)} = ${n(A)}`],
          ],
          typed: { unit: `${unit}³`, hint: "How far is the center of the rectangle from the axis?" },
          solution: [`The area of the cross section is ${n(w)} × ${n(h)} = ${n(A)} ${unit}².`, `Its center is in the middle of the thickness, ${n(inner)} + ${n(w)} / 2 = ${n(mid)} ${unit} from the axis.`, `So the center travels 2π × ${n(mid)} = ${n(TURN * mid, 4)} ${unit}.`, `Volume = ${n(A)} × ${n(TURN * mid, 4)} = ${n(V)} ${unit}³.`],
          sense: `You can check it another way: a full cylinder of radius ${n(inner + w)} minus one of radius ${n(inner)} gives the same volume.`,
          proof: () => Math.PI * ((inner + w) ** 2 - inner ** 2) * h,
        });
      }
      if (r.chance(0.55)) {
        const b = r.pick([0.6, 0.9, 1.2, 1.5, 3]), h = r.pick([0.4, 0.5, 0.8, 1, 1.5, 2]), inner = r.pick([1, 1.5, 2, 3, 4, 5]), out = r.chance(0.5), A = (b * h) / 2, d = inner + (out ? b / 3 : (2 * b) / 3), V = A * TURN * d, half = A * TURN * (inner + b / 2);
        return either(r, {
          question: `A round wall of earth is built around a pond. Its cross section is a triangle with a right angle, ${n(b)} m wide at the ground and ${n(h)} m high. The vertical side is on the ${out ? "inside, toward the pond" : "outside, away from the pond"}. The inner edge is ${n(inner)} m from the middle of the pond. What is the volume of the wall?`,
          right: { value: V, why: `A triangle balances a third of the way from its vertical side, which is ${n(d)} m from the middle of the pond. So the volume is ${n(A)} × 2π × ${n(d)} = ${n(V)} m³.` },
          wrong: [
            [half, "You had the triangle balancing halfway across. More of it is near the vertical side, so the center is only a third of the way from there.", "middle-is-center", `${n(inner)} + ${n(b / 2)} = ${n(inner + b / 2)} m`, `${n(A)} × 2π × ${n(inner + b / 2)} = ${n(half)} m³`],
            [2 * V, "That would be a wall whose cross section is a rectangle. A triangle has half that area.", "other-shape", `${n(b)} × ${n(h)} × 2π × ${n(d)} = ${n(2 * V)} m³`],
            [A * TURN * inner, "The inner edge is where the triangle starts. Its center is farther out.", "other-point", `${n(A)} × 2π × ${n(inner)} = ${n(A * TURN * inner)} m³`],
            [A * d, "Once around is 2π × the radius, not one radius.", "turns-not-radians", `${n(A)} × ${n(d)} = ${n(A * d)} m³`],
          ],
          typed: { unit: "m³", hint: "Where does a triangle balance? Measure from its vertical side." },
          solution: [`The area of the triangle is ½ × ${n(b)} × ${n(h)} = ${n(A)} m².`, `It balances a third of its width from the vertical side, which is ${out ? `${n(b / 3)}` : `${n(b)} − ${n(b / 3)} = ${n((2 * b) / 3)}`} m from the inner edge.`, `So it's ${n(inner)} + ${n(d - inner)} = ${n(d)} m from the middle of the pond.`, `Volume = ${n(A)} × 2π × ${n(d)} = ${n(V)} m³.`],
          sense: `If you turned it around, with the vertical side on the ${out ? "outside" : "inside"}, the same triangle would take ${out ? "more" : "less"} earth, because more of it would be farther ${out ? "out" : "in"}.`,
          // Another way: cut the wall into thin upright shells and add them up.
          proof: () => area((x) => TURN * (inner + x) * h * (out ? 1 - x / b : x / b), 0, b),
        });
      }
      const a = r.pick([1.5, 2, 2.5, 3, 4]), R = r.pick([4, 5, 6, 8, 10, 12]), S = TURN * a * TURN * R, thing = r.pick(["A doughnut gets icing all around", "A wooden ring gets a coat of paint", "A ring cake is covered with chocolate all around", "A ring of clay gets a glaze all around"]);
      if (R < a * 1.8) return null;
      return either(r, {
        question: `${thing}. If you cut through the ring, you see a circle of radius ${n(a)} cm, and the center of this circle is ${R} cm from the axis. How much surface has to be covered?`,
        right: { value: S, why: `The edge of the circle is 2π × ${n(a)} = ${n(TURN * a, 4)} cm long, and its center travels 2π × ${R} = ${n(TURN * R, 4)} cm. Multiplied together, that's ${n(S)} cm².` },
        wrong: [
          [Math.PI * a * a * TURN * R, "That's the volume, in cubic centimeters. For the surface, use the length of the edge instead of the area inside it.", "stopped-early", `π × ${n(a)}² × 2π × ${R} = ${n(Math.PI * a * a * TURN * R)}`],
          [a * TURN * R, "Once around the circle is 2π × its radius, not one radius.", "turns-not-radians", `${n(a)} × 2π × ${R} = ${n(a * TURN * R)} cm²`],
          [S / 2, "You went only halfway around the circle. All of its edge has to be covered, on the inside of the ring too.", "one-part-only", `π × ${n(a)} × 2π × ${R} = ${n(S / 2)} cm²`],
          [TURN * a * TURN * (R + a), "The outer edge does travel farther, but the inner one travels less. On average, the edge of the circle is as far out as its center.", "other-point", `${n(TURN * a, 4)} × 2π × ${n(R + a)} = ${n(TURN * a * TURN * (R + a))} cm²`],
        ],
        typed: { unit: "cm²", hint: "The rule for volumes works for surfaces too. Use the length once around the slice in place of its area." },
        solution: ["A line sweeps out a surface the way an area sweeps out a volume: length × distance its center travels.", `Here the line is the edge of the circle, and it's 2π × ${n(a)} = ${n(TURN * a, 4)} cm long.`, `Its center is the center of the circle, which travels 2π × ${R} = ${n(TURN * R, 4)} cm.`, `Surface = ${n(TURN * a, 4)} × ${n(TURN * R, 4)} = ${n(S)} cm².`],
        sense: `If you straighten the ring, you get a rod ${n(TURN * R, 4)} cm long, and its curved side has exactly this area.`,
        proof: () => { let sum = 0; for (let i = 0; i < 2000; i++) { const q = (TURN * (i + 0.5)) / 2000; sum += (TURN * a) / 2000 * TURN * (R + a * Math.cos(q)); } return sum; },
      });
    },
  },
  {
    id: "move-axis", name: "Moving the axis",
    spot: "You know the moment of inertia around the center of mass, or around some other axis, and you want it around another axis parallel to that one.",
    teach: [
      "Hold a full bottle upright at arm's length and turn around once, keeping its label toward you. Two things happen at once. The bottle as a whole goes around a wide circle, and it also turns once around itself. You can tell, because its label has faced every wall of the room.",
      "Both of those take effort. For the wide circle, all the mass counts at the distance d of its center, which gives M d². For the turning around itself, you need I₀, the moment of inertia around its own center. Together, I = I₀ + M d².",
      "Say a 2 kg disc with I₀ = 0.01 kg·m² sits at the end of a light arm of 0.5 m. Then I = 0.01 + 2 × 0.25 = 0.51. With an arm that long, I₀ hardly matters, but with a short one it does.",
      "The rule always starts at the center of mass, where the moment of inertia is smallest. If you know it around some other axis, first go down to the center by subtracting M d². Then go back up to the new axis.",
    ],
    see: {
      demo: { plot: "axisinertia" },
      guess: "Leave the stick at 3 kg and 1.2 m, and read off how much extra you get for an axis 0.3 m from the middle. Now guess the extra at 0.6 m, twice as far out. Is it twice as much?",
      saw: "The extra goes from 0.27 to 1.08 kg·m², which is four times as much, because distance counts squared. The 0.36 kg·m² around the middle is always there too, so the total goes from 0.63 to 1.44.",
    },
    plan: [
      "Mark the center of mass and the axis you want.",
      "Find I₀ around the center. If you only know another axis, subtract its M d² first.",
      "Measure d from the center of mass to the new axis.",
      "Then I = I₀ + M d². It can never be less than I₀.",
    ],
    say: {
      ask: "Why is a stick four times as hard to swing by its end as it is to twirl around its middle?",
      points: ["Around the end, most of the mass is farther from the axis", "The center itself now goes around a circle, with a radius of half the length", "That adds M × (half the length) squared", "That's three times the stick's own I₀, and adding I₀ makes four"],
      model: "When I twirl it around the middle, no part is farther from the axis than half the length. When I swing it by the end, its center goes around a circle with a radius of half the length. That adds M times that distance squared, which is three times what the stick has around its middle. It still turns around itself too, so in total it's four times as much.",
    },
    step: "Moving the axis",
    before: { lesson: "rotation", what: "what a moment of inertia is, and why distance counts squared" },
    make: (r, level): Made | null => {
      const U = "kg·m²";
      if (level === 1) {
        const [thing, I0, M, d, where] = r.pick([
          ["A wooden door", r.pick([1.2, 1.4, 1.6]), r.pick([20, 25, 30]), r.pick([0.4, 0.45]), "the line of its hinges"], ["A bicycle wheel", r.pick([0.08, 0.1, 0.12]), r.pick([1.2, 1.4, 1.5]), r.pick([0.29, 0.3, 0.31]), "a hook in the garage that holds it by the rim"], ["A baseball bat", r.pick([0.04, 0.045, 0.05]), r.pick([0.9, 1]), r.pick([0.4, 0.5, 0.55]), "an axis through the hands at its thin end"],
          ["A swinging inn sign", r.pick([0.3, 0.4, 0.5]), r.pick([8, 10, 12]), r.pick([0.3, 0.4, 0.5]), "the rod it hangs from"], ["A wall clock", r.pick([0.02, 0.03]), r.pick([1.5, 2, 2.5]), r.pick([0.1, 0.12, 0.15]), "the nail it swings from"],
        ] as const), extra = M * d * d, I = I0 + extra;
        return either(r, {
          question: `${thing} of ${n(M)} kg has a moment of inertia of ${n(I0)} ${U} around an axis through its center of mass. What is its moment of inertia around ${where}? The two axes are parallel and ${n(d)} m apart.`,
          right: { value: I, why: `I = I₀ + M d² = ${n(I0)} + ${n(M)} × ${n(d)}² = ${n(I)} ${U}.` },
          wrong: [
            [extra, "That's only the part for the wide circle. The object also turns around itself.", "one-part-only", `${n(M)} × ${n(d)}² = ${n(extra)}`],
            [I0 + M * d, "The distance has to be squared.", "wrong-power", `${n(I0)} + ${n(M)} × ${n(d)} = ${n(I0 + M * d)}`],
            [I0, "The mass is the same, but now most of it is farther from the axis.", "one-part-only", `As before: ${n(I0)}`],
            [Math.abs(extra - I0), "You subtracted, but the two parts add up. The wide circle and the turning around itself both count.", "upside-down", `${n(Math.max(extra, I0))} − ${n(Math.min(extra, I0))} = ${n(Math.abs(extra - I0))}`],
          ],
          typed: { unit: U, hint: "The center goes around a circle of radius d, and the object also turns around its own center." },
          solution: [`The center of mass goes around a circle of radius ${n(d)} m, which gives M d² = ${n(M)} × ${n(d)}² = ${n(extra)} ${U}.`, `Each time around, the object also turns once around its own center, which gives I₀ = ${n(I0)}.`, `Together that's ${plusAll([I0, extra])} ${U}.`],
          sense: `It's more than ${n(I0)}, as it has to be, because the axis through the center is the easiest of all the parallel ones.`,
          // Another way: put the mass into a thin ring that has this I₀, cut it into beads and add up m r² about the new axis.
          proof: () => { const k = Math.sqrt(I0 / M); return turned(M, k, k, d); },
        });
      }
      if (level === 2) {
        const [thing, c, inner, M, R, d, where, stick] = r.pick([
          ["A hoop", 1, 1, r.pick([0.5, 0.6, 0.8, 1]), r.pick([0.3, 0.4, 0.5]), 0, "hangs on a nail by its rim and swings in its own plane", false], ["A thin steel ring", 1, 1, r.pick([1, 2, 3]), r.pick([0.2, 0.25, 0.3]), 0, "hangs over a hook and swings in its own plane", false],
          ["A solid wooden disc", 0.5, 0, r.pick([1, 2, 3, 4]), r.pick([0.2, 0.3, 0.4]), 0, "is pinned at its rim and swings in its own plane", false], ["A solid steel disc", 0.5, 0, r.pick([4, 5, 6, 8]), r.pick([0.1, 0.15, 0.2]), r.pick([0.4, 0.5, 0.6]), "is fixed flat to a light arm and goes around in its own plane", false],
          ["A thin stick", 1 / 12, 0, r.pick([0.5, 0.6, 1, 1.2, 2]), r.pick([0.8, 1, 1.2, 1.6, 2]), 1, "is pinned a quarter of its length from one end and swings", true],
        ] as const), D = stick ? R / 4 : d === 0 ? R : d, I0 = c * M * R * R, extra = M * D * D, I = I0 + extra;
        const size = stick ? `${n(R)} m long` : `with a radius of ${n(R)} m`, name = thing.split(" ").at(-1)!, factor = stick ? "M D²/12" : c === 1 ? "M R²" : "½ M R²";
        return either(r, {
          question: `${thing} of ${n(M)} kg, ${size}, ${where}.${!stick && d ? ` Its center is ${n(d)} m from the axis.` : ""} What is its moment of inertia around this axis?`,
          right: { value: I, why: `Around its center the ${name} has ${factor} = ${n(I0)}. The axis is ${n(D)} m away, which adds ${n(M)} × ${n(D)}² = ${n(extra)}. Together that's ${n(I)} ${U}.` },
          wrong: [
            [I0, `That's the value around its own center, but the axis is ${n(D)} m away from there.`, "stopped-early", `${factor} = ${n(I0)}`],
            [extra, `You treated the ${name} as if all of it were at its center. It also turns around itself.`, "one-part-only", `${n(M)} × ${n(D)}² = ${n(extra)}`],
            stick ? [(M * R * R) / 3 + extra, "The rule starts at the center of mass, but you started with the value around the end.", "not-through-center", `M D²/3 = ${n((M * R * R) / 3)}`, plusAll([(M * R * R) / 3, extra])]
              : [(c === 1 ? 0.5 : 1) * M * R * R + extra, `${c === 1 ? "½ M R² belongs to a full disc. In a ring, all the mass is at the rim." : "M R² belongs to a thin ring. In a disc, much of the mass is closer to the center."}`, "other-shape", `${c === 1 ? "½ " : ""}M R² = ${n((c === 1 ? 0.5 : 1) * M * R * R)}`, plusAll([(c === 1 ? 0.5 : 1) * M * R * R, extra])],
            [I0 + M * D, "The distance to the new axis has to be squared.", "wrong-power", `${n(I0)} + ${n(M)} × ${n(D)} = ${n(I0 + M * D)}`],
          ],
          typed: { unit: U, hint: `First find its value around its own center, and then move to the new axis. How far is the ${stick ? "pin from the middle" : "axis from the center"}?` },
          solution: [`Around its center of mass it has ${factor} = ${stick ? `${n(M)} × ${n(R)}² / 12` : `${c === 1 ? "" : "½ × "}${n(M)} × ${n(R)}²`} = ${n(I0)} ${U}.`, stick ? `The pin is ${n(R / 4)} m from the end, and the middle is ${n(R / 2)} m from that same end. So the axis is ${n(D)} m from the center.` : `The axis is ${n(D)} m from the center${d ? "" : ", because it's at the rim"}.`, `Moving the axis there adds M d² = ${n(M)} × ${n(D)}² = ${n(extra)}.`, `Together that's ${plusAll([I0, extra])} ${U}.`],
          sense: `That's ${n(I / I0)} times as much as around its own center.`,
          proof: () => (stick ? strip(M, -R / 4, (3 * R) / 4, 2000).reduce((sum, [m, x]) => sum + m * x * x, 0) : turned(M, inner * R, R, D)),
        });
      }
      if (r.chance(0.5)) {
        const [thing, masses] = r.pick([["crowbar", [2, 3, 4]], ["walking stick", [0.3, 0.4, 0.5]], ["paddle", [0.8, 1, 1.2]], ["spade", [1.5, 1.8, 2]]] as const), M = r.pick(masses), d1 = r.pick([0.1, 0.15, 0.2, 0.3, 0.4]), d2 = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), I0 = round(M * r.pick([0.06, 0.07, 0.08, 0.1]), 3), I1 = round(I0 + M * d1 * d1, 5), I2 = I0 + M * d2 * d2;
        if (Math.abs(d1 - d2) < 0.05) return null;
        return either(r, {
          question: `A ${thing} of ${n(M)} kg swings around a nail that is ${n(d1)} m from its center of mass. Its moment of inertia around this nail is ${n(I1)} ${U}. What is it around a parallel axis on the other side of the center, ${n(d2)} m from the center?`,
          right: { value: I2, why: `Go through the center: I₀ = ${n(I1)} − ${n(M)} × ${n(d1)}² = ${n(I0)}, and then ${n(I0)} + ${n(M)} × ${n(d2)}² = ${n(I2)} ${U}.` },
          wrong: [
            [I1 + M * d2 * d2, "You added to the value around the nail, but the rule only starts at the center of mass.", "not-through-center", `${n(I1)} + ${n(M)} × ${n(d2)}² = ${n(I1 + M * d2 * d2)}`],
            [I1 + M * (d1 + d2) ** 2, "You went straight from the nail to the new axis. The rule only works from the center of mass, where the sum of m x is zero.", "not-through-center", `${n(d1)} + ${n(d2)} = ${n(d1 + d2)} m`, `${n(I1)} + ${n(M)} × ${n(d1 + d2)}² = ${n(I1 + M * (d1 + d2) ** 2)}`],
            [I0, "That's the value around the center of mass, but the new axis isn't there.", "stopped-early", `${n(I1)} − ${n(M)} × ${n(d1)}² = ${n(I0)}`],
          ],
          typed: { unit: U, hint: "Which axis does the rule start from? Go there first from the nail." },
          solution: ["The rule I = I₀ + M d² starts at the center of mass, so we go down to that first.", `Around the nail, ${n(I1)} = I₀ + ${n(M)} × ${n(d1)}², so I₀ = ${n(I1)} − ${n(M * d1 * d1)} = ${n(I0)} ${U}.`, `Then we go up to the new axis, which adds ${n(M)} × ${n(d2)}² = ${n(M * d2 * d2)}.`, `Together that's ${plusAll([I0, M * d2 * d2])} ${U}.`],
          sense: `The new axis is ${d2 > d1 ? "farther from the center than the nail, so it has to be harder" : "closer to the center than the nail, so it has to be easier"} to turn around. Which side it's on makes no difference.`,
          proof: () => { const size = solve((k) => turned(M, k, k, d1) - I1, 0, 2); return turned(M, size, size, d2); },
        });
      }
      const Mr = r.pick([0.2, 0.3, 0.4, 0.5]), L = r.pick([0.5, 0.6, 0.8, 1]), Md = r.pick([1, 1.5, 2, 3]), R = r.pick([0.08, 0.1, 0.12, 0.15]), I_rod = (Mr * L * L) / 3, own = 0.5 * Md * R * R, far = Md * (L + R) ** 2, I = I_rod + own + far;
      return either(r, {
        question: `The pendulum of a grandfather clock is a thin rod of ${n(Mr)} kg, ${n(L)} m long, with a solid disc of ${n(Md)} kg and radius ${n(R)} m below it. The rim of the disc touches the end of the rod, and the disc swings in its own plane. What is the moment of inertia around the upper end of the rod?`,
        right: { value: I, why: `The rod around its end has ${n(I_rod)}. The disc has ½ M R² + M d² with d = ${n(L)} + ${n(R)} = ${n(L + R)} m, so ${n(own)} + ${n(far)}. Together that's ${n(I)} ${U}.` },
        wrong: [
          [I_rod + own + Md * L * L, `The center of the disc isn't at the end of the rod. It's one radius farther down, at ${n(L + R)} m.`, "other-point", `${n(I_rod)} + ${n(own)} + ${n(Md)} × ${n(L)}² = ${n(I_rod + own + Md * L * L)}`],
          [I_rod + own, "You took the disc around its own center. But it's swinging at the end of a long rod.", "one-part-only", plusAll([I_rod, own])],
          [I_rod + own + Md * (L + 2 * R) ** 2, "The center of the disc is one radius below the rod. You went down by two.", "other-point", `d = ${n(L)} + 2 × ${n(R)} = ${n(L + 2 * R)} m`, `${n(I_rod)} + ${n(own)} + ${n(Md)} × ${n(L + 2 * R)}² = ${n(I_rod + own + Md * (L + 2 * R) ** 2)}`],
          [I_rod + own + Md * (L + R), "The distance has to be squared.", "wrong-power", `${n(I_rod)} + ${n(own)} + ${n(Md)} × ${n(L + R)} = ${n(I_rod + own + Md * (L + R))}`],
        ],
        typed: { unit: U, hint: "There are two parts and one axis. How far is the center of the disc from the upper end of the rod?" },
        solution: [`The rod around its own end has M D²/3 = ${n(Mr)} × ${n(L)}² / 3 = ${n(I_rod)} ${U}.`, `The disc around its own center has ½ M R² = ½ × ${n(Md)} × ${n(R)}² = ${n(own)} ${U}.`, `The center of the disc is ${n(L)} + ${n(R)} = ${n(L + R)} m from the axis, which adds ${n(Md)} × ${n(L + R)}² = ${n(far)}.`, `Moments of inertia around the same axis add up: ${plusAll([I_rod, own, far])} ${U}.`],
        sense: "Nearly all of it is the M d² of the disc. That's why a clock pendulum behaves almost like a single point at the end of a string.",
        proof: () => strip(Mr, 0, L, 2000).reduce((sum, [m, x]) => sum + m * x * x, 0) + turned(Md, 0, R, L + R),
      });
    },
  },
  {
    id: "known-shapes", name: "Known shapes, put together",
    spot: "A ring, a coin, a plate or a cylinder turns around an axis through its middle: like a wheel, on its edge, or end over end.",
    teach: [
      "Start by asking where the mass is when you look along the axis. If you look at a hoop along its axle, all of it is at the distance R, so I = M R². A disc has mass at every distance from 0 to R, and the average of r² is half of R², so I = ½ M R².",
      "For flat things there's a trick. Lay a coin on graph paper with its center where two lines cross. For a bit of it at x and y, the distance to the vertical axis, squared, is x² + y². If the coin flips around the line across the paper, only y² counts, and around the line up the paper, only x². So the two flat lines share what the vertical axis has. A round coin shares it equally, ¼ M R² each.",
      "A plate with sides a and b has M a²/12 around one line and M b²/12 around the other, so when it spins flat on the table it has the sum of the two.",
      "Thick things are stacks of flat ones. When a stack turns like a wheel, every coin in it does the same thing, so nothing changes. When it turns end over end, each coin also goes around at its own distance z from the middle, and that adds the stick part, M D²/12. So I = M (R²/4 + D²/12).",
    ],
    see: {
      demo: { plot: "axisinertia" },
      guess: "Moments of inertia around the same axis add up. Let's test it: a stick of 4 kg, 1.2 m long, is two sticks of 2 kg, 0.6 m long, end to end. Set the graph to one of those halves, with the axis 0.3 m from its middle, and double what you read. Will that match the long stick around its middle?",
      saw: "The half stick has 0.06 around its own middle and gets 0.18 more for the move, so 0.24 in all. Twice that is 0.48. Now set 4 kg and 1.2 m, and the graph shows 0.48 around the middle. The whole is the sum of its parts.",
    },
    plan: [
      "Name the shape and the axis. Is it turning like a wheel, on its edge, or end over end?",
      "Start with the basic value: ring M R², disc ½ M R², stick M D²/12.",
      "For a flat thing, the upright value is the sum of the two flat ones. If it's round, each flat one is half.",
      "For a stack turning end over end, take the flat part and add M D²/12 for the length.",
      "Test the result: squash the thing flat, or make it very thin, and see whether you get a value you know.",
    ],
    say: {
      ask: "Why is a hoop easier to spin on its edge than to turn like a wheel?",
      points: ["Turned like a wheel, every piece is at the distance R", "On its edge, some pieces are close to the axis", "Only the pieces out at the sides are still nearly R away", "On average, the distance squared is half as large"],
      model: "When the hoop turns like a wheel, every bit of it is as far from the axis as it can be. When it spins on its edge, the axis runs through the top and the bottom of the hoop. The parts near there hardly move at all, and only the two sides are still far out. On average the distance squared comes to half, so it's half as hard to turn.",
    },
    step: "A shortcut for flat things",
    make: (r, level): Made | null => {
      const U = "kg·m²";
      if (level === 1) {
        const [thing, c, M, R] = r.pick([["A thin hoop", 1, r.pick([0.5, 0.8, 1, 1.5, 2]), r.pick([0.3, 0.4, 0.5])], ["A bicycle rim without tire and spokes", 1, r.pick([0.6, 0.8, 1]), r.pick([0.3, 0.32])], ["A flat round tray", 0.5, r.pick([0.5, 0.6, 0.8, 1]), r.pick([0.15, 0.2, 0.25])], ["A solid round table top", 0.5, r.pick([8, 10, 12, 15]), r.pick([0.4, 0.5, 0.6])], ["A flat stone disc", 0.5, r.pick([2, 3, 4, 5, 6]), r.pick([0.1, 0.15, 0.2])]] as const);
        const across = r.chance(0.65), wheel = c * M * R * R, I = across ? wheel / 2 : wheel, other = across ? wheel : wheel / 2, f = (x: number) => ({ 1: "", 0.5: "½ ", 0.25: "¼ " })[x] ?? "";
        return either(r, {
          question: `${thing} has a mass of ${n(M)} kg and a radius of ${n(R)} m. It turns ${across ? "around a line straight across its middle, like a coin spinning on a table" : "around its center like a wheel"}. What is its moment of inertia?`,
          right: { value: I, why: across ? `Turning like a wheel, it has ${f(c)}M R² = ${n(wheel)}. Two lines across it share that equally, so each has ${n(I)} ${U}.` : `${c === 1 ? "All the mass is at the distance R" : "The average of r² over a disc is half of R²"}, so it has ${f(c)}M R² = ${n(I)} ${U}.` },
          wrong: [
            [other, across ? "That's for turning like a wheel. When it spins on its edge, much of it is close to the axis." : "That's for spinning on its edge. When it turns like a wheel, more of it is far from the axis.", "other-shape", `${f(across ? c : c / 2)}M R² = ${n(other)}`],
            [across ? (c === 1 ? I / 2 : I * 2) : c === 1 ? wheel / 2 : wheel * 2, c === 1 ? "That's the factor for a full disc. Here all the mass is at the rim." : "That's the factor for a thin ring. A full disc has much of its mass closer in.", "other-shape", `${f((c === 1 ? 0.5 : 1) * (across ? 0.5 : 1))}M R² = ${n(across ? (c === 1 ? I / 2 : I * 2) : c === 1 ? wheel / 2 : wheel * 2)}`],
            [(M * R * R) / 12, "The factor 1/12 belongs to a thin stick, and there it goes with the length. This thing is round.", "other-shape", `M R²/12 = ${n((M * R * R) / 12)}`],
            [I / R, "The radius has to be squared.", "wrong-power", `${f(across ? c / 2 : c)}× ${n(M)} × ${n(R)} = ${n(I / R)}`.replace(/^× /, "")],
          ],
          typed: { unit: U, hint: across ? "First find the value for turning like a wheel. Two lines across the face share it." : "How far is the mass from the axis?" },
          solution: across ? [`Turning like a wheel, it has ${f(c)}M R² = ${c === 1 ? "" : "½ × "}${n(M)} × ${n(R)}² = ${n(wheel)} ${U}.`, "It's flat, so this is the sum of the values for two lines across its face at right angles.", `It's also round, so both lines have the same value: ${n(wheel)} / 2 = ${n(I)} ${U}.`] : [c === 1 ? "Every piece is at the distance R from the axis, so each one counts m R²." : "There's mass at every distance from 0 to R, and the average of r² is half of R².", `So I = ${f(c)}M R² = ${c === 1 ? "" : "½ × "}${n(M)} × ${n(R)}² = ${n(I)} ${U}.`],
          sense: across ? "That's easier than turning it like a wheel, because the pieces near the line hardly move." : "No piece is farther out than R, so it can never be more than M R².",
          proof: () => { if (!across) return turned(M, c === 1 ? R : 0, R, 0); let sum = 0, all = 0; for (let i = 0; i < 200; i++) { const q = c === 1 ? R : (R * (i + 0.5)) / 200, share = c === 1 ? 1 : q; for (let k = 0; k < 60; k++) { sum += share * (q * Math.sin((TURN * (k + 0.5)) / 60)) ** 2; all += share; } } return (M * sum) / all; },
        });
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const [thing, M, a, b] = r.pick([["A door", r.pick([20, 24, 30]), r.pick([0.8, 0.9]), r.pick([2, 2.1])], ["A book", r.pick([0.6, 0.9, 1.2]), r.pick([0.15, 0.16, 0.2]), r.pick([0.24, 0.25, 0.3])], ["A table top", r.pick([12, 15, 18, 24]), r.pick([0.6, 0.8]), r.pick([1.2, 1.5, 1.6])], ["A paving slab", r.pick([24, 30, 36]), r.pick([0.4, 0.5]), r.pick([0.6, 0.8, 1])], ["A brick", r.pick([3, 3.6]), 0.12, r.pick([0.24, 0.25])]] as const), I = (M * (a * a + b * b)) / 12;
          return either(r, {
            question: `${thing} of ${n(M)} kg is ${n(a)} m wide and ${n(b)} m long. It lies flat on smooth ice and spins around a vertical axis through its center. What is its moment of inertia?`,
            right: { value: I, why: `Both sides count: ${n(M)} × (${n(a)}² + ${n(b)}²) / 12 = ${n(I)} ${U}.` },
            wrong: [
              [(M * b * b) / 12, "That's a thin stick of the same length. The width counts too.", "one-part-only", `${n(M)} × ${n(b)}² / 12 = ${n((M * b * b) / 12)}`],
              [(M * (a * a + b * b)) / 3, "The factor 1/3 belongs to an axis at the edge. Here the axis goes through the center.", "other-shape", `${n(M)} × (${n(a)}² + ${n(b)}²) / 3 = ${n((M * (a * a + b * b)) / 3)}`],
              [(M * (a + b)) / 12, "Each side has to be squared.", "wrong-power", `${n(M)} × (${n(a)} + ${n(b)}) / 12 = ${n((M * (a + b)) / 12)}`],
              [(M * a * a) / 12, "You counted only the width. The length reaches farther out and matters even more.", "one-part-only", `${n(M)} × ${n(a)}² / 12 = ${n((M * a * a) / 12)}`],
            ],
            typed: { unit: U, hint: "In a flat thing, the vertical axis has the sum of the two lines across its face. What does each of those have?" },
            solution: ["Look at the two center lines that run across its face.", `Around the long one, it's just a wide stick of length ${n(a)} m, so it has M a²/12 = ${n((M * a * a) / 12)} ${U}.`, `Around the short one, it's a stick of length ${n(b)} m, so it has M b²/12 = ${n((M * b * b) / 12)} ${U}.`, `The vertical axis has the sum of the two, ${n(I)} ${U}. The thickness makes no difference.`],
            sense: "Imagine making it very narrow. Then you should be left with the formula for a thin stick, and you are.",
            proof: () => { let sum = 0; for (let i = 0; i < 60; i++) for (let k = 0; k < 60; k++) sum += ((a * (i + 0.5)) / 60 - a / 2) ** 2 + ((b * (k + 0.5)) / 60 - b / 2) ** 2; return (M * sum) / 3600; },
          });
        }
        // The mass is that of real steel, 7,850 kg for every cubic meter.
        const R = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), a = round(R * r.pick([0.4, 0.5, 0.6, 0.7, 0.8]), 2), M = round(7850 * Math.PI * (R * R - a * a) * r.pick([0.005, 0.01, 0.02]), 2), I = 0.5 * M * (a * a + R * R);
        return either(r, {
          question: `A flat ring is cut from a steel plate. Its outer radius is ${n(R)} m, the hole has a radius of ${n(a)} m, and the mass of the ring is ${n(M)} kg. It turns like a wheel. What is its moment of inertia?`,
          right: { value: I, why: `The values of r² are spread evenly from ${n(a * a)} to ${n(R * R)}, so their average is ${n((a * a + R * R) / 2)}. Multiplied by ${n(M)} kg, that's ${n(I)} ${U}.` },
          wrong: [
            [0.5 * M * (R * R - a * a), "It should be a plus. The hole does take away mass, but the ring's mass already allows for that. What's left is farther out than in a full disc.", "upside-down", `½ × ${n(M)} × (${n(R)}² − ${n(a)}²) = ${n(0.5 * M * (R * R - a * a))}`],
            [0.5 * M * R * R, "That would be a full disc of the same mass. Here nothing is close to the center, so it has to be more.", "other-shape", `½ × ${n(M)} × ${n(R)}² = ${n(0.5 * M * R * R)}`],
            [M * R * R, "That would be a thin hoop with all its mass at the rim. Here some of it is closer in.", "other-shape", `${n(M)} × ${n(R)}² = ${n(M * R * R)}`],
          ],
          typed: { unit: U, hint: "What values does r² take between the hole and the rim? They're spread evenly." },
          solution: [`Every piece is between ${n(a)} and ${n(R)} m from the axis.`, `Equal areas have equal steps of r², so r² is spread evenly from ${n(a)}² = ${n(a * a)} to ${n(R)}² = ${n(R * R)}.`, `The average of evenly spread values is the one in the middle, ½ × (${n(a * a)} + ${n(R * R)}) = ${n((a * a + R * R) / 2)} m².`, `So I = ${n(M)} × ${n((a * a + R * R) / 2)} = ${n(I)} ${U}.`],
          sense: `It's between a full disc, ${n(0.5 * M * R * R)}, and a thin hoop, ${n(M * R * R)}.`,
          proof: () => turned(M, a, R, 0),
        });
      }
      // The masses come from the size, with 700 kg of wood, 7,850 kg of steel and 2,600 kg of stone in a cubic meter.
      const [thing, share, heavy, R, D] = r.pick([["A solid tree trunk", 0.25, 700, r.pick([0.08, 0.1, 0.12, 0.15, 0.2]), r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5])], ["A thin steel pipe", 0.5, 7850 * r.pick([0.002, 0.003]), r.pick([0.05, 0.08, 0.1, 0.15]), r.pick([0.4, 0.5, 0.6, 0.8, 1])], ["A solid stone column", 0.25, 2600, r.pick([0.08, 0.1, 0.12, 0.15]), r.pick([0.4, 0.5, 0.6, 0.8, 1])], ["An empty barrel without lids", 0.5, 700 * 0.02, r.pick([0.25, 0.3]), r.pick([0.8, 0.9])]] as const);
      const M = round(heavy * (share === 0.25 ? Math.PI * R * R : TURN * R) * D, 2);
      const end = r.chance(0.35), flat = M * share * R * R, stick = (M * D * D) / 12, move = end ? (M * D * D) / 4 : 0, I = flat + stick + move, full = share === 0.25;
      return either(r, {
        question: `${thing} has a mass of ${n(M)} kg, a radius of ${n(R)} m and a length of ${n(D)} m. What is its moment of inertia when it turns end over end around a line across ${end ? "one of its ends" : "its middle"}?`,
        right: { value: I, why: `${full ? "Like a coin on its edge" : "Like a hoop on its edge"}, it has ${full ? "¼" : "½"} M R² = ${n(flat)}. The length adds M D²/12 = ${n(stick)}.${end ? ` Moving the axis to the end adds M (D/2)² = ${n(move)}.` : ""} Together that's ${n(I)} ${U}.` },
        wrong: [
          ...(end ? [[flat + stick, "That's for turning around its middle. The axis at the end is half a length away, and that adds M (D/2)².", "stopped-early", plusAll([flat, stick])] as Draft["wrong"][number]] : [[flat + (M * D * D) / 3, "M D²/3 belongs to a stick turning around its end. Here the axis goes through the middle.", "other-shape", plusAll([flat, (M * D * D) / 3])] as Draft["wrong"][number]]),
          [2 * flat, "That's for turning around its long axis, like a rolling log. This one turns end over end.", "other-shape", `${full ? "½ " : ""}M R² = ${n(2 * flat)}`],
          [stick + move, "That's for a thin stick. This one is thick, and every slice of it also turns around its own line across.", "one-part-only", `${end ? "M D²/3" : "M D²/12"} = ${n(stick + move)}`],
          [M * (full ? 0.5 : 0.25) * R * R + stick + move, full ? "½ M R² belongs to a hoop on its edge. The slices here are full, so it's ¼ M R²." : "¼ M R² belongs to a full coin on its edge. The slices here are hoops, so it's ½ M R².", "other-shape", plusAll([M * (full ? 0.5 : 0.25) * R * R, stick + move])],
        ],
        typed: { unit: U, hint: `Think of it as a stack of thin ${full ? "coins" : "hoops"}. Each one turns around its own line across, and also goes around at its own distance.` },
        solution: [`Think of it as a stack of thin ${full ? "coins" : "hoops"}. Around a line across its own middle, each one has ${full ? "¼" : "½"} m R². Together they make ${n(flat)} ${U}.`, `Each one is also some distance z from the middle of the stack, which adds m z². The average of z² is D²/12, as in a thin stick, so this part makes ${n(stick)} ${U}.`, ...(end ? [`Now move the axis from the middle to the end, a distance of ${n(D / 2)} m. That adds ${n(M)} × ${n(D / 2)}² = ${n(move)} ${U}.`] : []), `Together that's ${plusAll(end ? [flat, stick, move] : [flat, stick])} ${U}.`],
        sense: "Two tests: if you make it very thin, only the stick is left, and if you squash it flat, only the slice on its edge is left.",
        proof: () => { let sum = 0; for (let i = 0; i < 300; i++) { const z = (D * (i + 0.5)) / 300 - (end ? 0 : D / 2); sum += z * z; } let y2 = 0, all = 0; for (let i = 0; i < 100; i++) { const q = full ? (R * (i + 0.5)) / 100 : R, w = full ? q : 1; for (let k = 0; k < 40; k++) { y2 += w * (q * Math.sin((TURN * (k + 0.5)) / 40)) ** 2; all += w; } } return M * (sum / 300 + y2 / all); },
      });
    },
  },
  {
    id: "rolling", name: "Rolling: two kinds of energy",
    spot: "Something round rolls without slipping: down a ramp, up a ramp, or in a race. The question is about its speed, a height, or how its energy is shared.",
    teach: [
      "Say a child gets 10 dollars for ice cream and rides, with one rule: for every dollar that goes to ice cream, half a dollar has to go to rides. Then two thirds of the money goes to ice cream and one third to rides. A rolling disc has a rule like that. It can't move forward without turning, and the turning always takes half as much energy as the moving.",
      "Where does that rule come from? In one turn, the disc moves forward by the distance around its rim, so v = R ω. With I = c M R², the energy of turning is ½ c M R² ω², which is c × ½ M v². The factor c is 1 for a ring, ½ for a disc and 2/5 for a ball.",
      "So the total energy is ½ M v² × (1 + c), and on a ramp it comes from the height, M g h. Set the two equal, and the mass cancels because it's on both sides. The radius is already gone, so v² = 2 g h / (1 + c).",
      "A block sliding without friction would have v² = 2 g h, and anything that rolls is slower than that. A ball reaches 85 percent of the block's speed, a disc 82 percent and a ring 71 percent.",
    ],
    see: {
      demo: { widget: "race" },
      guess: "The ring puts half of its energy into turning, and the ball only two sevenths. The ball takes about 2.7 seconds to get down this ramp. How long will the ring take: twice as long, half as long again, or just a little longer? Guess, then start the race.",
      saw: "The ball takes 2.66 s, the disc 2.75 s and the ring 3.18 s. So the ring takes only a fifth longer than the ball. That's because energy goes with the square of the speed, and the square root makes the difference smaller: √(2 / 1.4) = 1.2.",
    },
    plan: [
      "Name the shape and its factor c: ring 1, disc ½, ball 2/5.",
      "Write down both energies: ½ M v² for moving and c × ½ M v² for turning. Together that's ½ M v² (1 + c).",
      "If the energy comes from a height or goes into one, set this equal to M g h.",
      "Cancel the mass and solve.",
      "Check that it's slower than a sliding block, √(2 g h).",
    ],
    say: {
      ask: "Why does a full can of thick stew lose a race against a full can of clear broth?",
      points: ["For its mass, each can gets the same energy from the height", "The stew has to turn with its can, and that takes energy", "The broth hardly turns, so nearly all of its energy goes into moving", "Weight and size don't matter"],
      model: "Each can gets energy from the height in proportion to its mass, so the weight doesn't decide it. But the thick stew has to turn along with its can, and that takes part of the energy. The clear broth hardly turns while the can spins around it, so nearly all of its energy goes into moving forward. That's why the broth gets there first.",
    },
    step: "Why size and mass drop out",
    before: { lesson: "conservation-of-energy", what: "how height turns into speed, m g h into ½ m v²" },
    make: (r, level): Made | null => {
      const SHAPES = [["solid ball", 0.4, "2/5"], ["solid disc", 0.5, "½"], ["thin ring", 1, "1"]] as const, [shape, c, word] = r.pick(SHAPES), [otherShape, oc, otherWord] = r.pick(SHAPES.filter((s) => s[0] !== shape)), who = r.pick(PEOPLE);
      const [name, M, R] = shape === "solid ball" ? r.pick([["A bowling ball", r.pick([5, 6, 7]), 0.108], ["A steel ball", r.pick([0.5, 1, 2]), 0.03], ["A wooden croquet ball", r.pick([0.4, 0.45]), 0.046]] as const) : shape === "solid disc" ? r.pick([["A solid wooden wheel", r.pick([2, 3, 4]), 0.2], ["A solid steel roller", r.pick([5, 8, 10]), 0.05], ["A jar full of solid wax", r.pick([0.5, 1]), 0.04]] as const) : r.pick([["A hula hoop", r.pick([0.3, 0.4, 0.5]), 0.45], ["A piece of thin steel pipe", r.pick([1, 2, 3]), 0.05], ["A bare bicycle rim", r.pick([0.5, 0.6, 0.8]), 0.3]] as const);
      if (level === 1) {
        if (r.chance(0.25)) {
          const [a, b] = r.some([["bowling ball", 0.4, 6], ["glass marble", 0.4, 0.005], ["steel ball", 0.4, 1], ["solid wooden wheel", 0.5, 3], ["coin", 0.5, 0.006], ["solid steel roller", 0.5, 10], ["hula hoop", 1, 0.4], ["bare bicycle rim", 1, 0.8]] as const, 2);
          const heavy = a[2] > b[2] ? a : b, first = a[1] < b[1] ? a : b, last = first === a ? b : a, tie = a[1] === b[1], kind = (x: typeof a) => `${n(x[1])}`, mass = (x: typeof a) => (x[2] < 0.1 ? `${n(x[2] * 1000)} g` : `${n(x[2])} kg`);
          const other = (x: typeof a, why: string) => ({ text: `The ${x[0]} (${mass(x)})`, value: x[0], why, mistake: "weight-decides" });
          return {
            question: `A ${a[0]} of ${mass(a)} and a ${b[0]} of ${mass(b)} start together at the top of a long ramp and roll down without slipping. Which one gets to the bottom first?`,
            right: tie ? { text: "They get there together", value: "tie", why: `In both, the mass is spread the same way, with c = ${kind(a)}. Weight and size don't matter.` } : { text: `The ${first[0]} (${mass(first)})`, value: first[0], why: `Its factor c is ${kind(first)}, and the other one's is ${kind(last)}. So less of its energy goes into turning.` },
            wrong: tie
              ? [other(heavy, "It gets more energy from the height, but it also has more mass to get moving and turning. The two cancel."), other(heavy === a ? b : a, "It has less mass to get moving, but it also gets less energy from the height. The two cancel.")]
              : [other(last, `${last === heavy ? "Its larger weight" : "Being lighter"} doesn't help, because the mass cancels. What matters is that more of its mass is far from the axis.`), { text: "They get there together", value: "tie", why: "That would be right if they slid without friction. But they also have to turn, and one of them needs more energy for that.", mistake: "forgot-turning" }],
            solution: ["For its mass, each one gets the same energy from the height, g h for every kilogram. So the weight cancels.", `That energy is shared between moving, which counts as 1, and turning, which counts as c. For the ${a[0]} c = ${kind(a)}, and for the ${b[0]} c = ${kind(b)}.`, tie ? "The factors are the same, so the energy is shared the same way. They stay side by side." : `The smaller c leaves more for moving forward, so the ${first[0]} is faster all the way.`],
            sense: "These are the factors to remember: ball 0.4, disc 0.5, ring 1.",
            proof: () => { const [x, y] = [rollDown(a[1], 0.1, 1), rollDown(b[1], 0.3, 1)]; return Math.abs(x / y - 1) < 0.005 ? "tie" : x > y ? a[0] : b[0]; },
          };
        }
        if (r.chance(0.55)) {
          const v = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), slide = 0.5 * M * v * v, E = slide * (1 + c);
          return either(r, {
            question: `${name} with a mass of ${n(M)} kg rolls along a level floor at ${n(v)} m/s without slipping. Treat it as a ${shape}. What is its total energy of motion?`,
            right: { value: E, why: `Moving takes ½ × ${n(M)} × ${n(v)}² = ${n(slide)} J. Turning takes ${c === 1 ? "just as much" : `${word} of that`}, ${n(slide * c)} J. Together that's ${n(E)} J.` },
            wrong: [
              [slide, "That's the energy of moving forward. But it's turning as well.", "forgot-turning", `½ × ${n(M)} × ${n(v)}² = ${n(slide)} J`],
              [slide * c, "That's only the energy of turning. The energy of moving forward has to be added.", "stopped-early", `${word} × ${n(slide)} = ${n(slide * c)} J`],
              [slide * (1 + oc), `You used the factor for a ${otherShape}. For a ${shape} it's ${word}.`, "other-shape", `${n(slide)} × (1 + ${otherWord}) = ${n(slide * (1 + oc))} J`],
              [M * v * v * (1 + c), "You left out the ½. The energy of moving is ½ M v².", "upside-down", `${n(M)} × ${n(v)}² × (1 + ${word}) = ${n(M * v * v * (1 + c))} J`],
            ],
            typed: { unit: "J", hint: "There are two kinds: ½ M v² for the moving, and c times as much for the turning." },
            solution: [`The energy of moving forward is ½ M v² = ½ × ${n(M)} × ${n(v)}² = ${n(slide)} J.`, `It rolls, so v = R ω, and that makes ½ I ω² equal to c × ½ M v². For a ${shape} c = ${word}, so the turning has ${n(slide * c)} J.`, `Together that's ${n(slide)} + ${n(slide * c)} = ${n(E)} J.`],
            sense: "We didn't need the radius. A small one turns faster, and that exactly makes up for its smaller size.",
            // Another way: around the point that touches the floor, the whole thing only turns, at v / R.
            proof: () => { const k = Math.sqrt(c) * R; return (0.5 * turned(M, k, k, R) * v * v) / (R * R); },
          });
        }
        const E = (shape === "solid ball" ? 7 : shape === "solid disc" ? 3 : 2) * r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15]), turn = (E * c) / (1 + c);
        // Nobody rolls a ball faster than about 7 m/s over a floor.
        if ((2 * E) / (M * (1 + c)) > 50) return null;
        return either(r, {
          question: `${name} rolls across a level floor without slipping. Treat it as a ${shape}. Its total energy of motion is ${E} J. How much of that is energy of turning?`,
          right: { value: turn, why: `Moving counts as 1 and turning counts as ${word}. So the turning gets ${word} out of ${n(1 + c)}, which is ${n(turn)} J.` },
          wrong: [
            [E * c, `The factor ${word} compares the turning with the moving, not with the total.`, "one-part-only", `${E} × ${word} = ${n(E * c)} J`],
            [E - turn, "That's the energy of moving forward, but the question asks for the turning.", "stopped-early", `${E} / ${n(1 + c)} = ${n(E - turn)} J`],
            [(E * oc) / (1 + oc), `You used the factor for a ${otherShape}. For a ${shape} it's ${word}.`, "other-shape", `${E} × ${n(oc)} / ${n(1 + oc)} = ${n((E * oc) / (1 + oc))} J`],
            [0, "It's rolling, not sliding, so it turns, and that takes energy too.", "forgot-turning", "It only moves forward: 0 J"],
          ],
          typed: { unit: "J", hint: `If the moving counts as 1, the turning counts as c. For a ${shape} c = ${word}.` },
          solution: ["It rolls, so v = R ω, and the energy of turning is c times the energy of moving.", `For a ${shape} c = ${word}. So out of every ${n(1 + c)} parts, 1 is moving and ${n(c)} is turning.`, `That makes ${E} × ${n(c)} / ${n(1 + c)} = ${n(turn)} J.`],
          sense: `That leaves ${n(E - turn)} J for the moving, and ${n(turn)} is ${word === "1" ? "just as much" : `${word} of that`}.`,
          proof: () => { const v = solve((q) => 0.5 * M * q * q + 0.5 * c * M * R * R * (q / R) ** 2 - E, 0, 1000); return 0.5 * c * M * R * R * (v / R) ** 2; },
        });
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const h = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 3]), v2 = (2 * g * h) / (1 + c), v = Math.sqrt(v2);
          return either(r, {
            question: `${who} lets ${name.replace(/^A/, "a")} roll down a ramp from rest, without slipping. Its mass is ${n(M)} kg, and you can treat it as a ${shape}. The ramp drops by ${n(h)} m. How fast is it going at the bottom?`,
            right: { value: v, why: `v² = 2 × 9.8 × ${n(h)} / (1 + ${word}) = ${n(v2)}, and the square root is ${n(v)} m/s.` },
            wrong: [
              [Math.sqrt(2 * g * h), "That would be a block sliding without friction. Here part of the energy goes into turning.", "forgot-turning", `√(2 × 9.8 × ${n(h)}) = ${n(Math.sqrt(2 * g * h))} m/s`],
              [v2, "That's v². You still have to take the square root.", "stopped-early", `2 × 9.8 × ${n(h)} / ${n(1 + c)} = ${n(v2)}`],
              [Math.sqrt((2 * g * h) / (1 + oc)), `You used the factor for a ${otherShape}. For a ${shape} it's ${word}.`, "other-shape", `√(2 × 9.8 × ${n(h)} / ${n(1 + oc)}) = ${n(Math.sqrt((2 * g * h) / (1 + oc)))} m/s`],
              [Math.sqrt(2 * g * h * (1 + c)), "You multiplied by 1 + c. Turning takes energy, so it has to be slower than a sliding block, not faster.", "upside-down", `√(2 × 9.8 × ${n(h)} × ${n(1 + c)}) = ${n(Math.sqrt(2 * g * h * (1 + c)))} m/s`],
            ],
            typed: { unit: "m/s", hint: "M g h = ½ M v² (1 + c). Which factor c goes with this shape?" },
            solution: [`The height gives it M g h. That goes into moving, ½ M v², and into turning, ${word} × ½ M v².`, `So M g h = ½ M v² × (1 + ${word}). The mass cancels, which leaves v² = 2 g h / ${n(1 + c)}.`, `That makes v² = 2 × 9.8 × ${n(h)} / ${n(1 + c)} = ${n(v2)}, so v = ${n(v)} m/s.`],
            sense: `A sliding block would reach ${n(Math.sqrt(2 * g * h))} m/s. This one has to be slower, whatever its weight.`,
            proof: () => rollDown(c, R, h),
          });
        }
        const v = r.pick([1, 1.5, 2, 2.5, 3, 3.5, 4, 5]), h = (v * v * (1 + c)) / (2 * g);
        return either(r, {
          question: `${name} with a mass of ${n(M)} kg rolls along the floor at ${n(v)} m/s and then up a ramp, never slipping. Treat it as a ${shape}. How high above the floor does it get before it stops?`,
          right: { value: h, why: `M g h = ½ M v² (1 + ${word}), so h = ${n(v * v)} × ${n(1 + c)} / 19.6 = ${n(h)} m.` },
          wrong: [
            [(v * v) / (2 * g), "That's for something that slides. The turning has energy too, and that helps it climb.", "forgot-turning", `${n(v * v)} / 19.6 = ${n((v * v) / (2 * g))} m`],
            [(v * v) / (2 * g * (1 + c)), "You divided by 1 + c. The energy of turning comes on top, so it has to get higher than a sliding thing would.", "upside-down", `${n(v * v)} / (19.6 × ${n(1 + c)}) = ${n((v * v) / (2 * g * (1 + c)))} m`],
            [(v * v * (1 + oc)) / (2 * g), `You used the factor for a ${otherShape}. For a ${shape} it's ${word}.`, "other-shape", `${n(v * v)} × ${n(1 + oc)} / 19.6 = ${n((v * v * (1 + oc)) / (2 * g))} m`],
          ],
          typed: { unit: "m", hint: "All the energy of motion turns into height, including the energy of turning." },
          solution: [`On the floor it has ½ M v² from moving and ${word} × ½ M v² from turning. Together that's ½ M v² × ${n(1 + c)}.`, "At the highest point it isn't moving or turning. All the energy is in the height, M g h.", `The mass cancels, so h = v² × ${n(1 + c)} / (2 g) = ${n(v * v)} × ${n(1 + c)} / 19.6 = ${n(h)} m.`],
          sense: `A sliding thing would only get ${n((v * v) / (2 * g))} m high. The energy that turning costs on the way down is given back on the way up.`,
          proof: () => solve((q) => rollDown(c, R, q) - v, 0.001, 5),
        });
      }
      if (r.chance(0.45)) {
        const k = r.pick([0.1, 0.15, 0.2, 0.3, 0.35, 0.45, 0.6, 0.67, 0.75, 0.8, 0.9]), h = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]), v = round(Math.sqrt((2 * g * h) / (1 + k)), 4), ratio = round((2 * g * h) / (v * v)), ans = round(ratio - 1, 2), turning = round(1 - 1 / ratio), forward = round(1 / ratio);
        const thing = r.pick(["A can with unknown contents", "A closed wooden box in the shape of a wheel", "A wheel made of two kinds of metal", ...(k > 0.35 && k < 0.67 ? ["A painted ball that may be hollow"] : [])]);
        return either(r, {
          question: `${thing} rolls down from a height of ${n(h)} m without slipping. ${who} measures ${n(v, 4)} m/s at the bottom. How is its mass spread? Find the factor c in I = c M R².`,
          right: { value: ans, why: `v² = 2 g h / (1 + c), so 1 + c = ${n(2 * g * h)} / ${n(v * v, 5)} = ${n(ratio)}, and c = ${n(ans)}.` },
          wrong: [
            [ratio, "That's 1 + c. The 1 belongs to the forward motion.", "stopped-early", `${n(2 * g * h)} / ${n(v * v, 5)} = ${n(ratio)}`],
            [turning, "That's the share of the turning in the total energy. The factor c compares the turning with the moving.", "one-part-only", `1 − ${n(v * v, 5)} / ${n(2 * g * h)} = ${n(turning)}`],
            [forward, "You divided the wrong way around, and got the share of the moving in the total energy.", "upside-down", `${n(v * v, 5)} / ${n(2 * g * h)} = ${n(forward)}`],
          ],
          typed: { unit: "× M R²", hint: "Compare v² with 2 g h, the value for a block that slides without friction." },
          solution: ["M g h = ½ M v² (1 + c), and the mass cancels.", `So 1 + c = 2 g h / v² = ${n(2 * g * h)} / ${n(v * v, 5)} = ${n(ratio)}.`, `That leaves c = ${n(ans)}.`],
          sense: k < 0.38 ? "It's less than the 0.4 of a solid ball. So its mass is packed closer to the axis, or some of what's inside doesn't turn with it." : k > 0.6 ? "It's well above the ½ of a solid disc, so much of the mass is out near the rim." : "It's close to the 0.4 of a solid ball and the ½ of a solid disc, so the mass is spread fairly evenly.",
          // The speed answers sharply to c, so here c is looked for with the forces on the ramp.
          proof: () => solve((q) => v - rollDown(q, 0.1, h), 0.001, 3),
        });
      }
      const axle = r.pick([0.01, 0.015, 0.02, 0.025, 0.03]), big = axle * r.pick([2, 2.5, 3, 4, 5]), h = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), k = 0.5 * (big / axle) ** 2, v = Math.sqrt((2 * g * h) / (1 + k)), q = big / axle;
      return either(r, {
        question: `A solid disc of radius ${n(big * 100)} cm sits on a thin, light axle of radius ${n(axle * 100)} cm. The axle rolls down two rails without slipping, and the disc hangs freely between them. The rails drop by ${n(h)} m. How fast is it going at the bottom?`,
        right: { value: v, why: `It rolls on the axle, so ω = v / ${n(axle)}. The turning takes ½ × (${n(big * 100)} / ${n(axle * 100)})² = ${n(k)} times as much energy as the moving. So v = √(2 × 9.8 × ${n(h)} / ${n(1 + k)}) = ${n(v)} m/s.` },
        wrong: [
          [Math.sqrt((2 * g * h) / 1.5), "That's a disc rolling on its own rim. Here, one turn only moves it forward by the distance around the thin axle.", "other-point", `√(2 × 9.8 × ${n(h)} / 1.5) = ${n(Math.sqrt((2 * g * h) / 1.5))} m/s`],
          [Math.sqrt((2 * g * h) / (1 + 0.5 * q)), "The ratio of the two radii has to be squared, because the energy goes with I and with ω².", "wrong-power", `√(2 × 9.8 × ${n(h)} / (1 + ½ × ${n(q)})) = ${n(Math.sqrt((2 * g * h) / (1 + 0.5 * q)))} m/s`],
          [Math.sqrt(2 * g * h), "That's for something that slides. Here most of the energy goes into turning.", "forgot-turning", `√(2 × 9.8 × ${n(h)}) = ${n(Math.sqrt(2 * g * h))} m/s`],
        ],
        typed: { unit: "m/s", hint: "How far does it move in one turn? That gives you ω. The moment of inertia still belongs to the large disc." },
        solution: [`The axle touches the rails. In one turn it moves forward by the distance around the axle, so v = ${n(axle)} × ω.`, `The disc has I = ½ M × ${n(big)}². So its energy of turning is ½ I ω² = ½ M v² × ½ × (${n(big)} / ${n(axle)})² = ½ M v² × ${n(k)}.`, `M g h = ½ M v² × (1 + ${n(k)}), and the mass cancels.`, `So v = √(2 × 9.8 × ${n(h)} / ${n(1 + k)}) = ${n(v)} m/s.`],
        sense: "Most of the energy is in the spinning, so it goes down slowly. A yo-yo works the same way, with its string unwinding from a thin axle.",
        proof: () => rollDown(0.5, big, h, axle),
      });
    },
  },
  {
    id: "sideways-push", name: "The sideways push on a turning floor",
    spot: "Something moves over a turning floor: you walk out or in on a carousel, or air or a ball moves over the turning Earth. Which way is it thrown, and how hard does the floor have to push?",
    teach: [
      "Watch from the ceiling, so that you don't turn with the floor. Someone walks out from the middle along a painted line. Near the middle the floor hardly moves. One step farther out it moves sideways at some speed, and two steps out it moves twice as fast. So with every step the walker has to be brought up to a higher sideways speed, and the floor does that by pushing sideways.",
      "There's a second reason. The painted line is turning, so the direction of the walk turns with it. If an arrow of length v turns at the rate ω, its tip gains v ω of sideways speed every second. The first reason takes just as much, so together the push is m × 2 ω v.",
      "The walker feels it the other way. In a car that speeds up, the seat pushes you forward and you feel thrown back. Here the floor pushes you along with the turning, and you feel thrown against it. On a floor that turns counterclockwise, that's to your right as you walk outward.",
      "When you walk inward, everything is reversed. You come from a fast part of the floor to a slower one, so you run ahead of it, and that's to your right again. On a clockwise floor it's always to your left. And how far out you are doesn't matter at all.",
    ],
    plan: [
      "Which way does the floor turn, seen from above? Counterclockwise throws you to your right and clockwise to your left, whichever way you walk.",
      "Get ω in radians per second: 2π ÷ the time of one turn.",
      "Use v as measured on the floor. The sideways throw is 2 m ω v.",
      "The floor's push is just as large and points the opposite way.",
      "Just standing on the floor also takes an inward push, m r ω². Keep the two apart.",
    ],
    say: {
      ask: "Why does a ball thrown straight across a turning merry-go-round seem to curve, although nobody touches it?",
      points: ["Seen from the ground, the ball flies in a straight line", "Meanwhile the merry-go-round and everyone on it turn away underneath", "So the riders see it curve", "The sideways throw is what straight-line motion looks like when you're turning"],
      model: "If you watch from the ground, the ball flies in a straight line and never bends to either side. But while it's in the air, the merry-go-round turns and carries the riders somewhere else. So from their turning seats the ball seems to bend to the side. Nothing is pushing it sideways. The curve comes from the turning of the people who are watching.",
    },
    step: "The sideways push on a carousel",
    before: { lesson: "kinds-of-force", what: "forces that show up only because the observer is speeding up or turning" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const m = r.pick([30, 40, 50, 60, 70, 80]), w = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1]), v = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), d = r.pick([2, 3, 4, 5]), F = 2 * m * w * v, place = r.pick(["a carousel", "a round stage", d <= 2 ? "a playground merry-go-round" : "a revolving floor", "a large turntable"]);
        // On a real floor the feet must be able to hold it.
        if (Math.hypot(2 * w * v, w * w * d) > 4) return null;
        const proof = (speed: number) => { const t = 1e-3, at = (s: number) => [(d + speed * s) * Math.cos(w * s), (d + speed * s) * Math.sin(w * s)]; return (m * (at(t)[1] - 2 * at(0)[1] + at(-t)[1])) / (t * t); };
        if (r.chance(0.3)) return either(r, {
          question: `${who} (${m} kg) walks straight outward on ${place} that turns at ${rate(w)}. Scales in the floor show that it pushes ${who} sideways with ${n(F)} N. How fast is ${who} walking over the floor?`,
          right: { value: v, why: `2 m ω v = ${n(F)}, so v = ${n(F)} / (2 × ${m} × ${n(w)}) = ${n(v)} m/s.` },
          wrong: [
            [2 * v, "The push is 2 m ω v, and you left out the 2. It's there because the floor has two equal jobs to do.", "one-part-only", `${n(F)} / (${m} × ${n(w)}) = ${n(2 * v)} m/s`],
            [F / (2 * m), "You left out the turning speed ω. This would only be right at exactly 1 radian per second.", "one-part-only", `${n(F)} / (2 × ${m}) = ${n(F / (2 * m))}`],
            [(2 * m * w) / F, "You divided the wrong way around. A larger push has to go with a faster walk.", "upside-down", `2 × ${m} × ${n(w)} / ${n(F)} = ${n((2 * m * w) / F)}`],
          ],
          typed: { unit: "m/s", hint: "Set the sideways push, 2 m ω v, equal to what the scales show." },
          solution: ["To keep someone on a straight line outward, the floor has to push sideways with 2 m ω v.", `Here that's 2 × ${m} × ${n(w)} × v = ${n(2 * m * w)} × v = ${n(F)}.`, `So v = ${n(F)} / ${n(2 * m * w)} = ${n(v)} m/s.`],
          sense: "We didn't need to know how far out this happens. It makes no difference to the sideways push.",
          proof: () => solve((q) => proof(q) - F, 0, 100),
        });
        return either(r, {
          question: `${who} (${m} kg) walks straight outward at ${n(v)} m/s on ${place} that turns at ${rate(w)}. How hard does the floor have to push sideways when ${who} is ${d} m from the middle?`,
          right: { value: F, why: `2 m ω v = 2 × ${m} × ${n(w)} × ${n(v)} = ${n(F)} N. Being ${d} m out doesn't matter.` },
          wrong: [
            [F / 2, "That's only one of two equal parts. The floor brings the walker up to a higher sideways speed, and it also turns the direction of the walk.", "one-part-only", `${m} × ${n(w)} × ${n(v)} = ${n(F / 2)} N`],
            [m * d * w * w, "That's the inward push for standing on the turning floor, m r ω². The sideways one comes from walking.", "wrong-throw", `${m} × ${d} × ${n(w)}² = ${n(m * d * w * w)} N`],
            [2 * m * v, "You left out the turning speed ω. On a floor that hardly turns, the push has to be tiny.", "one-part-only", `2 × ${m} × ${n(v)} = ${n(2 * m * v)}`],
          ],
          typed: { unit: "N", hint: "Which of these numbers go into 2 m ω v, and which one don't you need?" },
          solution: ["Walking outward takes a sideways push of 2 m ω v, no matter where on the floor you are.", `Here that's 2 × ${m} × ${n(w)} × ${n(v)} = ${n(F)} N.`],
          sense: `That's like the weight of ${n(F / g, 2)} kg pushing from the side.`,
          proof: () => proof(v),
        });
      }
      if (level === 2) {
        if (r.chance(0.4)) {
          const counter = r.chance(0.5), walkOut = r.chance(0.5), feel = r.chance(0.6), [thing, act] = r.pick([["a carousel", "walk"], ["a round stage", "run"], ["a playground merry-go-round", "crawl"], ["a large turntable", "roll on skates"]] as const), thrown = counter ? "right" : "left", opposite = counter ? "left" : "right", ask = feel ? thrown : opposite;
          return {
            question: `Seen from above, ${thing} turns ${counter ? "counterclockwise" : "clockwise"}. You ${act} straight ${walkOut ? "outward from the middle toward the edge" : "inward from the edge toward the middle"}. ${feel ? "Which way do you feel thrown because you're moving?" : "Which way does the floor have to push you to keep you on your line?"}`,
            right: { text: `To your ${ask}`, value: ask, why: feel ? `On a floor that turns ${counter ? "counterclockwise" : "clockwise"}, everything that moves is thrown to its ${thrown}, whether it's going out or in.` : `You feel thrown to your ${thrown}, so the floor has to push you to the ${opposite}.` },
            wrong: [
              { text: `To your ${ask === "right" ? "left" : "right"}`, value: ask === "right" ? "left" : "right", why: feel ? "That's the way the floor pushes you. What you feel is the opposite, as in a car that speeds up." : "That's the way you feel thrown. The real push of the floor is the other way.", mistake: "two-views" },
              { text: feel ? "Only outward, not to either side" : "Only inward, not to either side", value: "radial", why: "That's all there is when you're standing still. When you move over the floor, there's a sideways part too, 2 m ω v.", mistake: "wrong-throw" },
            ],
            solution: [
              `The farther out you are, the faster the floor moves. You're going ${walkOut ? "out, to where it's faster" : "in, to where it's slower"}.`,
              `So you ${walkOut ? "lag behind" : "run ahead of"} the floor${walkOut ? "" : ", because you still have the speed from farther out"}.`,
              `The floor turns ${counter ? "counterclockwise" : "clockwise"}. For someone going ${walkOut ? "outward" : "inward"}, it's moving to the ${walkOut ? opposite : thrown}.`,
              feel ? `So you feel thrown ${walkOut ? `against it, to your ${thrown}` : `along with it, to your ${thrown}`}.` : `You're thrown to your ${thrown}, so to keep you on the line, the floor pushes you to your ${opposite}.`,
            ],
            sense: "It all fits in one line: counterclockwise floors throw you to the right, and clockwise ones to the left.",
            // Another way: let a puck slide freely, seen from the ground it goes straight, and look where it is for someone on the floor.
            proof: () => {
              const w = counter ? 0.5 : -0.5, v = walkOut ? 1 : -1, d = 3, t = 0.01, [x, y] = [d + v * t, d * w * t], aside = y * Math.cos(w * t) - x * Math.sin(w * t);
              const drift = v * aside < 0 ? "right" : "left";
              return feel ? drift : drift === "right" ? "left" : "right";
            },
          };
        }
        const m = r.pick([20, 30, 40, 50, 60, 70, 80]), T = r.pick([5, 6, 8, 10, 12, 15, 20]), v = r.pick([0.8, 1, 1.2, 1.5, 2]), d = r.pick([2, 3, 4, 5]), w = TURN / T, F = 2 * m * w * v;
        if (Math.hypot(2 * w * v, w * w * d) > 4) return null;
        return either(r, {
          question: `A carousel turns once every ${T} seconds. ${who} (${m} kg) walks straight ${r.pick(["outward", "inward"])} at ${n(v)} m/s and is ${d} m from the middle right now. How large is the sideways push of the floor?`,
          right: { value: F, why: `ω = 2π / ${T} = ${n(w, 4)} radians per second, and 2 × ${m} × ${n(w, 4)} × ${n(v)} = ${n(F)} N.` },
          wrong: [
            [(2 * m * v) / T, "You used turns per second for ω. One turn is 2π radians, so you're missing a factor of 2π.", "turns-not-radians", `ω = 1 / ${T} = ${n(1 / T)}`, `2 × ${m} × ${n(1 / T)} × ${n(v)} = ${n((2 * m * v) / T)} N`],
            [F / 2, "That's only one of two equal parts. The floor changes the walker's sideways speed, and it also turns the direction of the walk.", "one-part-only", `${m} × ${n(w, 4)} × ${n(v)} = ${n(F / 2)} N`],
            [m * d * w * w, "That's the inward push for standing on the turning floor. The sideways one comes from walking.", "wrong-throw", `${m} × ${d} × ${n(w, 4)}² = ${n(m * d * w * w)} N`],
          ],
          typed: { unit: "N", hint: "First find ω in radians per second. Then use 2 m ω v." },
          solution: [`One turn has 2π radians, so ω = 2π / ${T} = ${n(w, 4)} radians per second.`, "Walking over the turning floor takes a sideways push of 2 m ω v, whether you go outward or inward.", `Here that's 2 × ${m} × ${n(w, 4)} × ${n(v)} = ${n(F)} N. Being ${d} m from the middle doesn't matter.`],
          sense: `That's ${n((100 * F) / (m * g), 2)} percent of ${who}'s weight.`,
          proof: () => { const t = 1e-3, at = (s: number) => (d + v * s) * Math.sin(w * s); return (m * (at(t) - 2 * at(0) + at(-t))) / (t * t); },
        });
      }
      if (r.chance(0.2)) {
        const north = r.chance(0.5), place = r.pick(north ? ["the North Atlantic", "the sea off Japan", "the Gulf of Mexico", "the North Sea", "the sea near Iceland"] : ["the sea near Australia", "the sea off Madagascar", "the ocean south of Africa", "the sea east of Argentina", "the Tasman Sea"]), side = north ? "right" : "left", other = north ? "left" : "right", round = north ? "counterclockwise" : "clockwise", wrongWay = north ? "clockwise" : "counterclockwise";
        return {
          question: `Over ${place}, ${north ? "north" : "south"} of the equator, there's a region of low pressure. Air rushes toward it from all sides for a day or longer. How does the air end up moving, as seen from above?`,
          right: { text: `Around the middle, ${round}`, value: round, why: `The air drifts to its ${side} and misses the middle, which is then on its ${other}. The low pressure keeps pulling it in, so it circles with the middle on its ${other}. That's ${round}.` },
          wrong: [
            { text: `Around the middle, ${wrongWay}`, value: wrongWay, why: `The air does drift to its ${side}. But that puts the middle on its ${other}, and the pull toward the middle bends the path to the ${other}, not to the ${side}.`, mistake: "one-part-only" },
            { text: "Straight into the middle", value: "straight", why: "If the Earth stood still, it would. But the ground is turning, and within hours the small sideways throw adds up to as much as the whole wind.", mistake: "one-part-only" },
          ],
          solution: [`Seen from above the ${north ? "North" : "South"} Pole, the Earth turns ${round}. So anything moving over the ground is thrown to its ${side}.`, `The air rushing in drifts to its ${side} and misses the middle, so it has the middle on its ${other}.`, `The low pressure keeps pulling it toward the middle, to its ${other}. So the path closes into a whirl.`, `Circling with the middle always on the ${other} is ${round}, as seen from above.`],
          sense: "You can see it in satellite pictures. Storms whirl counterclockwise in the north and clockwise in the south.",
          // Another way: follow a bit of air in small steps, with a pull toward the middle and the sideways throw.
          proof: () => { const f = north ? 1 : -1, b = moving({ x: 1 }, (q) => { const far = Math.hypot(q.x, q.y); return [-q.x / far + f * q.vy, -q.y / far - f * q.vx]; }, (q) => q.t > 0.5); return b.x * b.vy - b.y * b.vx > 0 ? "counterclockwise" : "clockwise"; },
        };
      }
      if (r.chance(0.5)) {
        const m = r.pick([40, 50, 60, 70, 80]), w = r.pick([0.4, 0.5, 0.6, 0.8, 1]), v = r.pick([1, 1.2, 1.5, 2, 2.5]), d = r.pick([2, 3, 4, 5, 6]), side = 2 * m * w * v, inward = m * d * w * w, F = Math.hypot(side, inward);
        if (inward > 3 * side || side > 3.5 * inward) return null;
        return either(r, {
          question: `A carousel turns at ${rate(w)}. ${who} (${m} kg) walks straight outward at a steady ${n(v)} m/s and is ${d} m from the middle right now. How large is the total push along the ground that the floor has to give?`,
          right: { value: F, why: `Sideways it's 2 m ω v = ${n(side)} N, and inward it's m r ω² = ${n(inward)} N. They're at right angles, so the total is √(${n(side)}² + ${n(inward)}²) = ${n(F)} N.` },
          wrong: [
            [side, "That's only the sideways part. Being carried around the middle takes an inward push as well.", "one-part-only", `2 × ${m} × ${n(w)} × ${n(v)} = ${n(side)} N`],
            [inward, "That's only the inward part, for standing still. Walking adds a sideways push.", "wrong-throw", `${m} × ${d} × ${n(w)}² = ${n(inward)} N`],
            [side + inward, "The two pushes are at right angles. Combine them with Pythagoras instead of adding them.", "upside-down", `${n(side)} + ${n(inward)} = ${n(side + inward)} N`],
          ],
          typed: { unit: "N", hint: "There are two pushes at right angles: one for being on the turning floor, and one for walking over it." },
          solution: [`Being carried around at ${d} m takes an inward push m r ω² = ${m} × ${d} × ${n(w)}² = ${n(inward)} N.`, `Walking outward over the turning floor takes a sideways push 2 m ω v = 2 × ${m} × ${n(w)} × ${n(v)} = ${n(side)} N.`, `The two are at right angles, so we use Pythagoras: ${n(side)}² + ${n(inward)}² = ${n(F * F)}.`, `The square root of that is ${n(F)} N.`],
          sense: `On a dry floor, shoes can grip with a force of about half your weight, here ${n(0.5 * m * g, 2)} N. ${F < 0.5 * m * g ? "So this is possible, but it feels odd." : "So here the feet would slip."}`,
          // Another way: watch from the ground. How does the velocity change?
          proof: () => { const t = 1e-3, at = (s: number) => [(d + v * s) * Math.cos(w * s), (d + v * s) * Math.sin(w * s)], [p, q, o] = [at(t), at(-t), at(0)]; return (m * Math.hypot(p[0] - 2 * o[0] + q[0], p[1] - 2 * o[1] + q[1])) / (t * t); },
        });
      }
      const W = 7.29e-5, [thing, v, t] = r.pick([["a curling stone glides", r.pick([2, 3]), r.pick([20, 25])], ["an arrow flies", r.pick([60, 70]), r.pick([1.5, 2])], ["a rifle bullet flies", r.pick([600, 800]), r.pick([1.2, 1.5])], ["an iceboat coasts without friction", r.pick([10, 15, 20]), r.pick([60, 120, 300])], ["a cannonball flies", r.pick([200, 300]), r.pick([5, 10, 15])], ["a snowball flies", r.pick([15, 20]), r.pick([2, 3])]] as const), drift = W * v * t * t, big = drift >= 1, u = big ? 1 : 100, unit = big ? "m" : "cm", short = (x: number) => n(round(x)), way = (x: number) => `${short(x)} m${big ? "" : `, or ${short(x * 100)} cm`}`, a = short(2 * W * v);
      return either(r, {
        question: `Near the North Pole, ${thing} at a steady ${n(v)} m/s for ${n(t)} seconds. The Earth turns under it at 7.29 × 10⁻⁵ radians per second. How far to the side of its aim does it end up, as seen from the ice?`,
        right: { value: round(drift * u), why: `The sideways acceleration is 2 ω v = ${a} m/s². In ${n(t)} s that makes ½ × ${a} × ${n(t)}² = ${way(drift)}, to the right.` },
        wrong: [
          [round((drift * u) / 2), "You used ω v. There are two equal reasons for the sideways throw, so the acceleration is 2 ω v.", "one-part-only", `½ × ${short(W * v)} × ${n(t)}² = ${way(drift / 2)}`],
          [round(2 * drift * u), "You left out the ½. The sideways speed grows from zero, so its average is only half of what it is at the end.", "upside-down", `${a} × ${n(t)}² = ${way(2 * drift)}`],
          [round(2 * W * v * t * u), "That's the sideways speed at the end, not the distance.", "stopped-early", `${a} × ${n(t)} = ${way(2 * W * v * t)} each second`],
        ],
        typed: { unit, hint: "Near the pole, the ice is like the floor of a very slow carousel. Find the sideways acceleration, and then the distance it gives from rest." },
        solution: ["Near the pole, the ground is a carousel that turns once a day. Anything moving over it is thrown sideways with 2 m ω v.", `Divide by the mass, and the sideways acceleration is 2 × 7.29 × 10⁻⁵ × ${n(v)} = ${a} m/s².`, `It has no sideways speed at the start, so the distance is ½ a t² = ½ × ${a} × ${n(t)}² = ${way(drift)}.`],
        sense: `Over a path of ${n(v * t)} m that's ${drift / (v * t) > 0.005 ? "easy to notice" : "hardly anything"}. But moving air has hours, and then the path bends into a wide curve.`,
        // Another way: from outside it flies straight, and the ice turns away under it by the angle ω t.
        proof: () => v * t * Math.sin(W * t) * u,
      });
    },
  },
  {
    id: "walk-around", name: "Walking around on a turning floor",
    spot: "Someone moves in a circle on a turning floor, with the turning or against it, on a carousel or in a turning space station.",
    teach: [
      "Think of walking down an escalator that's running up. Your legs only know your speed on the steps. But someone watching from the wall sees the two speeds together, and they can even cancel. A turning floor is like an escalator bent into a circle.",
      "Keeping anything on a circle takes an inward push of mass × speed² ÷ radius. The speed has to be the one seen from the ground, because that's where Newton's laws work without any extra forces. If you walk with the turning, the two speeds add up. If you walk against it, subtract the smaller from the larger.",
      "Say you're 3 m from the middle, where the floor moves at 2 m/s. If you stand still on it, each of your kilograms needs 2² / 3 = 1.33 N. If you walk with it at 1 m/s, that's 3² / 3 = 3 N, more than twice as much. Against it at 1 m/s, it's only 1² / 3 = 0.33 N. And against it at 2 m/s you need nothing, because seen from the ground you're standing still.",
      "From the floor's point of view there are three parts: v²/r for your own circle, r ω² for the floor's, and 2 ω v because you're doing both at once. Multiply out (v + r ω)²/r, and all three are there.",
    ],
    see: {
      demo: { module: "circular", params: { speed: 2, radius: 2, mass: 0.5 }, sliders: ["speed", "radius", "mass"] },
      guess: "Let the ball be a small robot on a turning floor whose edge, 2 m from the middle, moves at 2 m/s. While the robot stands still at the edge, the pull toward the middle is 1 N. Now it drives with the turning, at 2 m/s over the floor. Will the pull be 2 N? And which speed do you have to set?",
      saw: "Seen from the ground it goes 2 + 2 = 4 m/s, so you set 4. The pull is 4 N, not 2. One newton is for its own circle, one is for the floor's, and the other two come from doing both at once.",
    },
    plan: [
      "Look from the ground. The floor's speed at this distance is r × ω.",
      "If you go with the turning, add your own speed. If you go against it, take the difference.",
      "The inward push is mass × (that speed)² ÷ r.",
      "Check it with the three parts: m v²/r, m r ω² and ± 2 m ω v.",
    ],
    say: {
      ask: "You're running along the floor of a turning space station. Why do you feel heavier in one direction and lighter in the other?",
      points: ["The floor pushes you inward to keep you on a circle, and that feels like weight", "The push goes with the square of your speed as seen from outside", "Running with the turning adds to that speed", "Running against it takes some away"],
      model: "What feels like weight up there is the push of the floor that keeps me on my circle, and it depends on how fast I'm really going around, as seen from outside. If I run with the turning, my speed adds to the floor's, so the push gets stronger. If I run against it, I'm going slower as seen from outside, and I feel lighter.",
    },
    step: "Walking around instead of outward",
    before: { lesson: "vectors", what: "how much acceleration it takes to go in a circle, v² / R" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE), m = r.pick([30, 40, 50, 60, 70, 80]), along = r.chance(0.5), s = along ? 1 : -1, way = along ? "with the turning" : "against the turning";
      const push = (d: number, speed: number) => { const w = speed / d, t = 1e-3 / w, at = (q: number) => [d * Math.cos(w * q), d * Math.sin(w * q)], [a, b, o] = [at(t), at(-t), at(0)]; return (m * Math.hypot(a[0] - 2 * o[0] + b[0], a[1] - 2 * o[1] + b[1])) / (t * t); };
      if (level < 3) {
        const d = r.pick([2, 2.5, 3, 4, 5, 6]), w = level === 2 ? r.pick([0.3, 0.4, 0.5, 0.6, 0.8]) : 0, u = level === 2 ? d * w : r.pick([1, 1.5, 2, 2.5, 3]), v = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), real = u + s * v, F = (m * real * real) / d;
        if (Math.abs(real) < 0.4 || u > 3.5 || (real * real) / d > 5) return null;
        const place = r.pick(["a carousel", "a round stage", "a round platform"]), floor = level === 2 ? `${n(d)} × ${n(w)} = ${n(u)}` : n(u);
        return either(r, {
          question: level === 2 ? `${capital(place)} turns at ${rate(w)}. ${who} (${m} kg) walks around on it in a circle, ${n(d)} m from the middle, ${way}, at ${n(v)} m/s as measured on the floor. How large is the inward push of the floor?` : `${capital(place)} is turning, and ${n(d)} m from the middle its floor moves at ${n(u)} m/s. ${who} (${m} kg) walks around the circle there at ${n(v)} m/s over the floor, ${way}. How large is the inward push of the floor?`,
          right: { value: F, why: `Seen from the ground, ${who} moves at ${n(u)} ${along ? "+" : "−"} ${n(v)} = ${n(real)} m/s, and ${m} × ${n(Math.abs(real))}² / ${n(d)} = ${n(F)} N.` },
          wrong: [
            [(m * v * v) / d, "You used the speed over the floor. Newton's laws need the speed as seen from the ground.", "two-views", `${m} × ${n(v)}² / ${n(d)} = ${n((m * v * v) / d)} N`],
            [(m * (v * v + u * u)) / d, `You added the push for walking and the push for being carried along. Doing both at once brings in a third part, 2 m ω v, which has to be ${along ? "added" : "subtracted"}.`, "one-part-only", `${m} × (${n(v)}² + ${n(u)}²) / ${n(d)} = ${n((m * (v * v + u * u)) / d)} N`],
            [(m * (u - s * v) ** 2) / d, `That's for walking the other way. ${capital(way)}, the speeds ${along ? "add up" : "work against each other"}, as seen from the ground.`, "two-views", `${m} × (${n(u)} ${along ? "−" : "+"} ${n(v)})² / ${n(d)} = ${n((m * (u - s * v) ** 2) / d)} N`],
            [(m * u * u) / d, "That's for standing still on the floor. Walking changes the speed as seen from the ground.", "one-part-only", `${m} × ${n(u)}² / ${n(d)} = ${n((m * u * u) / d)} N`],
          ],
          typed: { unit: "N", hint: `${level === 2 ? "First, how fast is the floor moving at this distance? Then, h" : "H"}ow fast is ${who} moving as seen from the ground?` },
          solution: [
            ...(level === 2 ? [`At ${n(d)} m from the middle, the floor moves at r ω = ${floor} m/s.`] : ["Look from the ground, because that's where the simple law for circles works."]),
            `${who} walks ${way}, so the speed seen from the ground is ${n(u)} ${along ? "+" : "−"} ${n(v)} = ${n(real)} m/s.${real < 0 ? " The minus sign means going around the other way." : ""}`,
            `The inward push is mass × speed² ÷ radius: ${m} × ${n(Math.abs(real))}² / ${n(d)} = ${n(F)} N.`,
          ],
          sense: `Standing still on the floor takes ${n((m * u * u) / d)} N. Walking ${way} changes that to ${n(F)} N.`,
          proof: () => push(d, Math.abs(real)),
        });
      }
      const R = r.pick([40, 50, 60, 80, 100, 120, 150, 200, 250]), u = round(Math.sqrt(g * R), 3), rest = (m * u * u) / R;
      if (r.chance(0.55)) {
        const v = r.pick([2, 2.5, 3, 3.5, 4, 4.5, 5]), real = u + s * v, F = (m * real * real) / R;
        return either(r, {
          question: `A space station is a huge wheel with a radius of ${R} m. It turns so that its floor, the inside of the rim, moves at ${n(u)} m/s. ${who} (${m} kg) jogs along this floor at ${v} m/s, ${way}. How hard does the floor push on ${who}?`,
          right: { value: F, why: `Seen from outside, ${who} goes around at ${n(u)} ${along ? "+" : "−"} ${v} = ${n(real)} m/s, so the push is ${m} × ${n(real)}² / ${R} = ${n(F)} N.` },
          wrong: [
            [rest, "That's for standing still on the floor. Jogging changes the speed as seen from outside.", "one-part-only", `${m} × ${n(u)}² / ${R} = ${n(rest)} N`],
            [(m * (u - s * v) ** 2) / R, `That's for jogging the other way. ${capital(way)}, the speeds ${along ? "add up" : "work against each other"}.`, "two-views", `${m} × (${n(u)} ${along ? "−" : "+"} ${v})² / ${R} = ${n((m * (u - s * v) ** 2) / R)} N`],
            [(m * v * v) / R, "You used the speed over the floor. The simple law for circles needs the speed as seen from outside.", "two-views", `${m} × ${v}² / ${R} = ${n((m * v * v) / R)} N`],
            [(m * (u * u + v * v)) / R, "You left out the middle part, 2 m ω v. Here it makes the biggest change of all.", "one-part-only", `${m} × (${n(u)}² + ${v}²) / ${R} = ${n((m * (u * u + v * v)) / R)} N`],
          ],
          typed: { unit: "N", hint: `Look from outside the station. How fast is ${who} going around?` },
          solution: ["Nothing pulls you down there. The floor pushes everyone inward to keep them on a circle, and that feels like weight.", `Seen from outside the station, ${who} goes around at ${n(u)} ${along ? "+" : "−"} ${v} = ${n(real)} m/s.`, `The push is mass × speed² ÷ radius: ${m} × ${n(real)}² / ${R} = ${n(F)} N.`],
          sense: `Standing still, ${who} feels ${n(rest)} N, about the same as on Earth. Jogging ${way} makes ${who} feel ${n((100 * Math.abs(F - rest)) / rest, 2)} percent ${along ? "heavier" : "lighter"}.`,
          proof: () => push(R, real),
        });
      }
      const [part, name] = r.pick([[0.25, "a quarter"], [0.5, "half"], [0.36, "36 percent"], [0.64, "64 percent"], [0.81, "81 percent"], [0.49, "49 percent"], [0.09, "9 percent"]] as const), v = u * (1 - Math.sqrt(part));
      // Nobody rides a bicycle much faster than 50 km/h.
      if (v > 14) return null;
      return either(r, {
        question: `A space station is a huge wheel with a radius of ${R} m, and its floor, the inside of the rim, moves at ${n(u)} m/s. ${who} wants to feel only ${name} of the usual weight by riding a bicycle around the floor, against the turning. How fast does ${who} have to ride?`,
        right: { value: v, why: `The push goes with the square of the speed seen from outside. For ${name} of the push you need ${n(Math.sqrt(part))} of the speed, ${n(u * Math.sqrt(part), 4)} m/s. So ${who} rides at ${minus(u, u * Math.sqrt(part))} m/s.` },
        wrong: [
          [u * (1 - part), "You treated the push as proportional to the speed, but it goes with the square of the speed.", "wrong-power", `${n(part)} × ${n(u)} = ${n(part * u)} m/s are left`, `${minus(u, part * u)} m/s`],
          [u * Math.sqrt(part), "That's the speed as seen from outside, but the question asks for the speed over the floor.", "two-views", `√${n(part)} × ${n(u)} = ${n(u * Math.sqrt(part), 4)} m/s`],
          [u, "At that speed the bicycle is standing still as seen from outside, and nothing presses on the floor anymore.", "stopped-early", `As fast as the floor: ${n(u)} m/s`],
        ],
        typed: { unit: "m/s", hint: "How fast should the bicycle go around, as seen from outside? The push goes with the square of that speed." },
        solution: ["What feels like weight is the inward push of the floor, mass × speed² ÷ radius, with the speed as seen from outside.", `The radius and the mass stay the same. So for ${name} of the push, the speed has to be √${n(part)} = ${n(Math.sqrt(part))} of the usual one, which is ${n(u * Math.sqrt(part), 4)} m/s.`, `Riding against the turning, you subtract your speed: ${n(u)} − v = ${n(u * Math.sqrt(part), 4)}.`, `So v = ${n(v)} m/s.`],
        sense: `That's ${n(v * 3.6, 2)} km/h. At ${n(u)} m/s the rider would float off, bicycle and all.`,
        proof: () => solve((q) => push(R, u - q) - part * rest, 0, u * 0.99),
      });
    },
  },
];

export const coach: LessonCoach = {
  lesson: "center-of-mass", mistakes, ideas,
  questions: {
    // A 30 kg child sits 2 m from the middle of a seesaw.
    "3bp1vc": {
      idea: "balance-point", level: 1,
      typed: [
        { value: 8 / 3, why: "You swapped the masses. The heavier child has to sit closer to the middle, not farther out.", mistake: "upside-down", work: ["40 × 2 / 30 = 2.67 m"] },
        { value: 2, why: "Equal distances only balance equal masses.", mistake: "middle-is-center", work: ["The same distance: 2 m"] },
        { value: 60, why: "That's mass × distance for the first child. You still have to divide it by the 40 kg.", mistake: "stopped-early", work: ["30 × 2 = 60"] },
      ],
      solution: ["Mass × distance has to be the same on both sides, because then the two twists cancel.", "For the first child it's 30 × 2 = 60.", "So the second child has to sit 60 / 40 = 1.5 m from the middle."],
      sense: "The heavier child sits closer to the middle, just as you'd see on any playground.",
    },
    // A high jumper arches backward over the bar.
    "1o8yb94": {
      idea: "two-stories", level: 2, options: [{ mistake: "push-off-nothing" }, { mistake: "push-off-nothing" }, null],
      solution: ["In the air, gravity is the only outside force, so the path of the center of mass is settled at takeoff.", "The center is an average position, so in a bent body it can be outside, in the air.", "When the back is arched, the head and the legs hang low on both sides of the bar, and the center can pass below it.", "So the same takeoff gets the body over a higher bar."],
      sense: "It works the other way too. If you jump over standing upright, you have to lift your center far above the bar.",
    },
    // A hammer has a 0.9 kg steel head and a 0.3 kg handle.
    "170i9nk": {
      idea: "balance-point", level: 2,
      typed: [
        { value: 8, why: "That's halfway between the two centers, which would be right for two equal masses.", mistake: "middle-is-center", work: ["16 / 2 = 8 cm"] },
        { value: 12, why: "That's the distance from the middle of the handle, but the question asks for it from the middle of the head.", mistake: "other-point", work: ["0.9 × 16 / 1.2 = 12 cm"] },
        { value: 4.8, why: "That's mass × position. You still have to divide by the total mass.", mistake: "stopped-early", work: ["0.3 × 16 = 4.8"] },
        { value: 16 / 3, why: "You divided by the mass of the head alone. The total mass includes the handle.", mistake: "one-part-only", work: ["4.8 / 0.9 = 5.33 cm"] },
      ],
      solution: ["Measure from the middle of the head. That puts the head at 0 and the handle at 16 cm.", "Mass × position adds up to 0.9 × 0 + 0.3 × 16 = 4.8.", "Divide by the total mass, 0.9 + 0.3 = 1.2 kg, and you get 4.8 / 1.2 = 4 cm."],
      sense: "It's close to the heavy head. And 0.9 × 4 = 3.6 on one side matches 0.3 × 12 = 3.6 on the other.",
    },
    // Slice through a doughnut and you see a circle of dough with area 12 cm².
    "1ljjruc": {
      idea: "swept-volume", level: 1,
      typed: [
        { value: 60, why: "Once around is 2π × the radius, not one radius.", mistake: "turns-not-radians", work: ["12 × 5 = 60 cm³"] },
        { value: 942, why: "You used the area of the circle the center goes around. What counts is the distance once around it.", mistake: "wrong-power", work: ["π × 5² = 78.5", "12 × 78.5 = 942"] },
        { value: 31.4, why: "That's only the distance the center travels. You still have to multiply it by the area of the dough.", mistake: "stopped-early", work: ["2π × 5 = 31.4"] },
      ],
      solution: ["The circle of dough swings once around the hole, so its center goes around a circle of radius 5 cm.", "That's a distance of 2π × 5 = 31.4 cm.", "Volume = area × distance the center travels = 12 × 31.4 = 377 cm³."],
      sense: "If you cut the doughnut open and straighten it, you get a roll of dough 31 cm long with a cross section of 12 cm². That's a large doughnut.",
    },
    // You toss a ruler so that it spins end over end.
    c5qxm6: {
      idea: "two-stories", level: 1, options: [null, { mistake: "falling-and-turning" }, { mistake: "falling-and-turning" }],
      solution: ["Changing the rate of spinning takes a twist around the center of mass.", "Gravity pulls on both halves in proportion to their mass, so around the center the two twists cancel.", "Without a twist the angular momentum stays the same, and so does the rate of spinning.", "Meanwhile the center rises and falls, but that's a separate motion."],
      sense: "Toss a pen and watch it turn on the way up and on the way down. It keeps a steady beat.",
    },
    // A 6 kg stick, 1 m long, has a moment of inertia of 0.5 kg·m² about its middle.
    "14v5b2r": {
      idea: "move-axis", level: 1,
      typed: [
        { value: 6.5, why: "You used the full length for d. The end is only half a length from the center of mass.", mistake: "other-point", work: ["0.5 + 6 × 1² = 6.5"] },
        { value: 3.5, why: "The distance has to be squared.", mistake: "wrong-power", work: ["0.5 + 6 × 0.5 = 3.5"] },
        { value: 1.5, why: "That's only the part for the wide circle. The stick also turns around its own middle.", mistake: "one-part-only", work: ["6 × 0.5² = 1.5"] },
        { value: 0.5, why: "The mass is the same, but around the end most of it is farther from the axis.", mistake: "one-part-only", work: ["As before: 0.5"] },
      ],
      solution: ["The center of mass is the middle of the stick, and the end is d = 0.5 m away from it.", "When the stick swings around its end, the center goes around a circle of radius 0.5 m. That gives M d² = 6 × 0.5² = 1.5.", "The stick also turns around its own center, which gives I₀ = 0.5.", "Together that's 0.5 + 1.5 = 2 kg·m²."],
      sense: "Try it with a broomstick. It's easy to twirl around its middle, and four times as hard to swing by its end.",
    },
    // A thin hoop has a mass of 2 kg and a radius of 0.5 m.
    rxfl9j: {
      idea: "known-shapes", level: 1,
      typed: [
        { value: 0.5, why: "That's for turning like a wheel. When you spin it like a coin, much of the hoop is close to the axis.", mistake: "other-shape", work: ["2 × 0.5² = 0.5"] },
        { value: 0.125, why: "¼ M R² belongs to a full disc spinning on its edge. In a hoop, all the mass is at the rim.", mistake: "other-shape", work: ["¼ × 2 × 0.5² = 0.125"] },
        { value: 1, why: "The radius has to be squared, and each of the two lines gets only half.", mistake: "wrong-power", work: ["2 × 0.5 = 1"] },
      ],
      solution: ["Turning like a wheel, the hoop has all its mass at the distance R, so it has M R² = 2 × 0.5² = 0.5 kg·m².", "The hoop is flat, so this is the sum of the values for two lines across it at right angles.", "The hoop is also round, so the two lines have the same value, 0.5 / 2 = 0.25 kg·m²."],
      sense: "That's less than for turning like a wheel, because the top and the bottom of the hoop hardly move.",
    },
    // A solid log has a mass of 10 kg, a radius of 0.2 m and a length of 0.6 m.
    "2xher8": {
      idea: "known-shapes", level: 3,
      typed: [
        { value: 0.2, why: "That's for rolling around its long axis. Here the log turns end over end.", mistake: "other-shape", work: ["½ × 10 × 0.2² = 0.2"] },
        { value: 0.3, why: "That's for a thin stick. The log is thick, and every slice of it also turns around its own line across.", mistake: "one-part-only", work: ["10 × 0.6² / 12 = 0.3"] },
        { value: 0.1, why: "That's only the part from the slices turning around their own lines. Each one also goes around at its distance from the middle.", mistake: "one-part-only", work: ["10 × 0.2² / 4 = 0.1"] },
        { value: 1.3, why: "M D²/3 belongs to an axis at the end. Here the log turns around its middle.", mistake: "other-shape", work: ["0.1 + 10 × 0.6² / 3 = 1.3"] },
      ],
      solution: ["Think of the log as a stack of thin coins. Around a line across its own middle, each coin has ¼ m R². Together they make 10 × 0.2² / 4 = 0.1.", "Each coin also goes around at its distance z from the middle of the stack, which adds m z².", "The average of z² is D²/12, as in a thin stick, so this part makes 10 × 0.6² / 12 = 0.3.", "Together that's 0.1 + 0.3 = 0.4 kg·m²."],
      sense: "If you squash the log flat, you're left with ¼ M R², a coin on its edge. If you make it very thin, you're left with the stick. Both are right.",
    },
    // A solid ball, a solid disc and a hollow ring start together down a ramp.
    "10mzgy4": {
      idea: "rolling", level: 2, options: [null, { mistake: "weight-decides" }, { mistake: "forgot-turning" }],
      solution: ["For its mass, each one gets the same energy from the height, and has to share it between moving and turning.", "The farther out the mass is, the more energy goes into turning. The factor is 1 for the ring, ½ for the disc and 2/5 for the ball.", "The ball needs the least for turning, so it has the most left for moving forward. It wins, and then come the disc and the ring."],
      sense: "Weight and size cancel out. A marble and a bowling ball would tie.",
    },
    // What percent of a rolling solid disc's energy of motion is energy of turning?
    "1f76yy4": {
      idea: "rolling", level: 1,
      typed: [
        { value: 50, why: "The ½ compares the turning with the moving. The question asks for its share of the total, and that's ½ out of 1½.", mistake: "one-part-only", work: ["c = ½, so 50 percent"] },
        { value: 66.7, why: "That's the share of moving forward, but the question asks for the turning.", mistake: "stopped-early", work: ["1 / 1½ = 66.7 percent"] },
        { value: 28.6, why: "That's right for a solid ball, with c = 2/5. For a disc c = ½.", mistake: "other-shape", work: ["0.4 / 1.4 = 28.6 percent"] },
      ],
      solution: ["It rolls, so v = R ω. With I = ½ M R², the energy of turning is ½ of the energy of moving.", "If the moving counts as 1, the turning counts as ½, and the total is 1½.", "So the share of the turning is ½ / 1½ = 1/3, about 33.3 percent."],
      sense: "It's between the ball's 29 percent and the ring's 50, and that fits, because a disc has its mass farther out than a ball and closer in than a ring.",
    },
    // Seen from above, a carousel turns counterclockwise.
    "154umk0": {
      idea: "sideways-push", level: 2, options: [{ mistake: "two-views" }, null, { mistake: "wrong-throw" }],
      solution: ["The floor moves faster farther out. You only have the sideways speed from farther in, so you lag behind.", "The carousel turns counterclockwise, so for someone walking outward its floor moves to the left.", "That means you lag behind to the right, and that's what you feel: a throw to your right.", "The floor's real push is the opposite, to your left."],
      sense: "The Earth also turns counterclockwise, seen from above the North Pole, and in the north winds drift to their right.",
    },
    // You have a mass of 50 kg and walk outward at 1.2 m/s on a carousel.
    "17go3rr": {
      idea: "sideways-push", level: 1,
      typed: [
        { value: 30, why: "That's only one of two equal parts. The floor brings you up to a higher sideways speed, and it also turns the direction of your walk.", mistake: "one-part-only", work: ["50 × 0.5 × 1.2 = 30 N"] },
        { value: 15, why: "You put 1.2 into m r ω², which is for the outward throw. But 1.2 is a speed, not a distance, and the sideways push is 2 m ω v.", mistake: "wrong-throw", work: ["50 × 1.2 × 0.5² = 15"] },
        { value: 120, why: "You left out the turning speed ω. On a floor that hardly turns, the push has to be tiny.", mistake: "one-part-only", work: ["2 × 50 × 1.2 = 120"] },
      ],
      solution: ["Every second you're 1.2 m farther out, where the floor is faster by 1.2 × 0.5 = 0.6 m/s, and you have to be brought up to that speed.", "The direction of your walk is turning as well, and that takes another 0.6 m/s every second.", "Together that's a sideways acceleration of 1.2 m/s². For 50 kg that takes 50 × 1.2 = 60 N, the same as 2 m ω v = 2 × 50 × 0.5 × 1.2."],
      sense: "That's like the weight of 6 kg pushing you from the side. You notice it at every step.",
    },
    // You are 3 m from the center of a carousel, and the floor there moves at 1.5 m/s.
    "14z8sv0": {
      idea: "walk-around", level: 3, options: [{ mistake: "two-views", work: ["That counts one push for the floor and an equal one for the walking, but the two motions are opposite and cancel."] }, { mistake: "two-views", work: ["That would be 1.5 m/s as seen from the ground, but there you aren't moving at all."] }, null],
      solution: ["Look from the ground. The floor carries you one way at 1.5 m/s, and you walk the other way at 1.5 m/s.", "So you stay in one spot while the floor slides away under your feet.", "Something that stays in one spot doesn't need an inward push, so it's zero.", "You can check it with the three parts, for each kilogram: 1.5² / 3 = 0.75 for the walking, 0.75 for the floor, and 2 ω v = 2 × 0.5 × 1.5 = 1.5 against them. They cancel."],
      sense: "It's like walking down an escalator that's running up. To someone watching from the wall, you're standing still.",
    },
  },
};
