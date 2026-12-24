import type { Random } from "../random";
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, G_EARTH as g, num as n, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "middle-is-center", habit: "everyday", name: "Took the middle for the balancing point",
    thinking: "Rulers, planks and boxes balance in the middle, and equal distances on both sides look fair. So the middle seems to be the place, whatever the thing is made of.",
    why: [
      "Lay a hammer across one finger. It balances close to the head, far from the middle of its length.",
      "There is a well known trick with a broom. Saw it through exactly at its balancing point and weigh the two parts. The short part with the brush is much heavier. The two do not balance because they weigh the same. They balance because mass × distance is the same.",
    ],
    fix: "Count every piece by its mass. The balancing point lies closer to where more of the mass is.",
    always: "Ask where most of the mass is. The balancing point lies on that side of the middle.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left a part out",
    thinking: "One piece or one effect stands out, and you worked with that. A quieter one belongs in the sum as well: the light handle, the turning besides the moving, or the second half of a push.",
    why: [
      "Leave the handle out, and a hammer would balance right in the middle of its head. Try it with your finger there. It tips toward the handle at once, however light the handle is.",
      "Every rule in this lesson is a sum over all the pieces: the balancing point, the moment of inertia, the energy. Leave out a piece, and the answer belongs to another object.",
    ],
    fix: "Write down the list of all pieces and all motions first. Tick off each one when it is in your sum.",
    always: "Before you add up, count the pieces. After you add up, count them again.",
  },
  {
    id: "other-point", habit: "viewpoint", name: "Measured from the wrong place",
    thinking: "There are several distances in the picture: to an edge, to a middle, along the whole length. Each is right for something. You took one that begins or ends at another place than this rule needs.",
    why: [
      "Think of a child on a carousel. How fast the child goes depends on the distance from the middle of the carousel to the child, not on the size of the carousel and not on the distance to the edge.",
      "It is the same with balancing points and axes. A plank that lies on the table counts from its own middle, though its end may be far away.",
    ],
    fix: "Say both ends of your distance out loud: from this axis to the center of this piece.",
    always: "Name both ends of every distance: from where, and to where?",
  },
  {
    id: "must-be-inside", habit: "picture", name: "Looked for it in the material",
    thinking: "The center of mass sounds like a real spot in the thing, one that you could mark with a pen. So it seems that there must be some material at that place.",
    why: [
      "Hang a bracelet over your finger, first at one place and then at another. Each time its empty middle settles straight below the finger. So the balancing point is in the middle, where there is no bracelet at all.",
      "An average need not be one of the things you average. A family can have 1.5 children on average, and nobody looks for the half child.",
    ],
    fix: "Treat it as a place that comes out of an average. For bent or hollow things it may lie in the air beside them.",
    always: "The center of mass is a place, not a piece.",
  },
  {
    id: "falling-and-turning", habit: "names", name: "Mixed up falling and turning",
    thinking: "Falling and turning happen to the same body at the same time, so it seems that the one must change the other. When a ball rolls down a ramp, the two really are tied together.",
    why: [
      "Toss a pen so that it spins, and watch it turn. The turns come at an even beat, on the way up and on the way down. Jugglers rely on it. Their clubs arrive with the handle first every time.",
      "Gravity pulls on every piece in proportion to its mass. Around the center of mass the twists on the two sides cancel, just as they do when you balance the thing on a finger. Without a twist the turning cannot change.",
    ],
    fix: "Tell two separate stories. Where does the center go? Ask for the total force. How does it turn? Ask for the twist around the center.",
    always: "Two stories: the center follows the force, the turning follows the twist.",
  },
  {
    id: "push-off-nothing", habit: "cause", name: "Pushed off from nothing",
    thinking: "When you arch, kick or swing your arms in the air, you clearly feel that you are doing something, and your body does change its shape. So it seems that this must lift you or make you lighter.",
    why: [
      "Swing your arms up while you stand on a bathroom scale. The number jumps, because your feet press on the scale. In the air there is no scale and no floor, so nothing can press back.",
      "Whatever goes up in one part of the body makes another part go down. The average, the center of mass, keeps to the curve that was settled when your feet left the ground.",
    ],
    fix: "Ask what there is to push against. In the air there is nothing, so only the shape around the center can change.",
    always: "In the air you can change your shape, not the path of your center.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Took the wrong power",
    thinking: "Some things come into these rules once and others squared. In a balance the distance counts once, and that is the rule you learn first, so it is easy to mix them up.",
    why: [
      "Hold a hammer near its head and twist it back and forth. Then hold it at the end of the handle and do the same. The mass is the same, and the difference is huge. It would not be, if the distance counted only once.",
      "There is a reason. A piece twice as far out must move twice as fast for the same turning, and it also resists with twice the arm. Two times two is four.",
    ],
    fix: "Balance: mass × distance. Moment of inertia: mass × distance squared. Push on a circle: speed squared.",
    always: "To balance, the distance counts once. To turn, it counts squared.",
  },
  {
    id: "other-shape", habit: "names", name: "Took the number of another shape",
    thinking: "The factors look much alike: 1, ½, 2/5, ¼, 1/3, 1/12. Each belongs to one shape and one axis, and you took one that belongs to another shape, or to another axis of the same shape.",
    why: [
      "The factor says how much of the mass is far out. In a ring all of it is at the distance R, so the factor is 1. In a disc much of it is closer in, so it must be less. A ball has even more of it near the axis.",
      "The axis matters as much as the shape. Spin a coin on its edge, and the parts near the upright line across it hardly move. So this must be easier than turning it like a wheel, and the factor is only half as large.",
    ],
    fix: "Sketch the shape and the axis, and ask how far from the axis most of the mass is. Then choose the factor, and see whether it fits.",
    always: "Name the shape and the axis before you name the factor.",
  },
  {
    id: "not-through-center", habit: "limits", name: "Started from the wrong axis",
    thinking: "A rule that works so well seems to work from everywhere. Its one condition is easy to miss: it holds only when you start at the center of mass.",
    why: [
      "Hold a broomstick at its end and swing it, and then hold it at its middle and twirl it. The middle is much easier. If you could always add M d² for moving the axis, going from the end to the middle would make it harder.",
      "The rule rests on a sum that is zero only when it is measured from the center of mass. Around any other axis this sum is not zero, and the simple rule is gone.",
    ],
    fix: "Go through the center every time. First take M d² away to come down to I₀, then add the new M d².",
    always: "The center of mass is the lowest point. Start there, or go there first.",
  },
  {
    id: "forgot-turning", habit: "part", name: "Forgot that it also turns",
    thinking: "On a ramp without friction everything slides down alike, and that is a true rule. A rolling ball looks much like a sliding one, so its turning is easily overlooked.",
    why: [
      "Turn a bicycle upside down and spin a wheel fast. It goes nowhere, and still you would not put your hand into it. There is energy in the turning alone.",
      "The height of a ramp gives a fixed amount of energy. What goes into the turning is missing from the motion forward. So whatever rolls must arrive later than something that slides without rubbing.",
    ],
    fix: "Write both energies every time: ½ M v² for the motion of the center, and ½ I ω² for the turning.",
    always: "If it rolls, it has two kinds of energy of motion.",
  },
  {
    id: "weight-decides", habit: "everyday", name: "Let the weight decide",
    thinking: "A heavy thing seems to press on down the ramp harder, and a light, hollow one seems to get going more easily. In daily life the weight matters nearly everywhere, so it should matter here too.",
    why: [
      "Let a small and a large marble roll down a tilted board side by side. They stay together all the way.",
      "A heavier ball gets more energy from the same height, and it also has more mass to get moving and turning. The two cancel. What does not cancel is how the mass is spread: far out it costs more turning.",
    ],
    fix: "Forget kilograms and size. Ask only where the mass is: near the axis, or out at the rim.",
    always: "For a rolling race look at the shape, not at the scale.",
  },
  {
    id: "two-views", habit: "viewpoint", name: "Mixed the two views",
    thinking: "Two people watch the same thing: you on the turning floor, and someone standing on the ground beside it. Speeds, paths and pushes look different to the two, and you took a piece from each.",
    why: [
      "Sit in a car that speeds up. You feel thrown back into the seat. A friend at the roadside sees nobody throw you. The seat pushes you forward. The real push and the feeling point in opposite directions.",
      "Speeds differ as well. Walk toward the back of a moving train at the right pace, and a farmer outside sees you standing still.",
    ],
    fix: "Decide whose view you calculate in. From the ground count the true speed and only real pushes. On the floor add the throws.",
    always: "Say first who is watching: someone on the floor or someone on the ground?",
  },
  {
    id: "wrong-throw", habit: "names", name: "Took one throw for the other",
    thinking: "On a turning floor there are two throws. The outward one is what everybody knows from a carousel, so it comes to mind first, and the sideways one is easily taken for it.",
    why: [
      "Stand still on a carousel, and you feel only the outward throw, m r ω². It depends on where you stand. Now walk. A second throw comes on top of it, to the side, 2 m ω v. It does not matter where you are, only how fast you walk.",
      "Children notice it when they throw a ball to each other across a playground roundabout. It misses to the side, every time to the same side.",
    ],
    fix: "Ask two questions. Where am I? That gives the outward throw. How fast do I move over the floor? That gives the sideways one.",
    always: "Standing: outward, m r ω². Moving: sideways as well, 2 m ω v.",
  },
  {
    id: "turns-not-radians", habit: "units", name: "Lost the 2π",
    thinking: "Once around sounds like one, so the 2π goes missing on the way. It happens with the length of a circle and with the turning speed alike.",
    why: [
      "Take a cup and a piece of string, and measure once around. It is not one radius long and not two. It is a little more than six, and that is the 2π.",
      "The same holds for turning. One turn in 10 seconds is not 0.1 radians per second. A turn has 6.28 radians, so it is 0.628.",
    ],
    fix: "For a path once around write 2π × radius. For ω write 2π ÷ the time of one turn.",
    always: "Once around is 2π radii, and one turn is 2π radians.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea, and then they went together the wrong way: the wrong one on top, a minus for a plus, a plain sum where Pythagoras belongs, or a ½ that got lost.",
    why: [
      "Try an extreme. A very heavy child on a seesaw must sit almost in the middle. If your way sends the heavier child farther out, it is turned over.",
      "It works for every rule. Make one number huge in your mind and ask whether the answer should grow or shrink. That much you nearly always know without a formula.",
    ],
    fix: "Before you trust the result, ask in words: more of this gives more or less of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true and belongs to this problem. But it is a number from the middle of the way, or a neighbor of the one that was asked for, and it feels like the answer because it took work.",
    why: [
      "Look at the units. A sum of mass × distance is in kilogram-meters. A place is in meters. As long as the kilograms are still there, the division is missing.",
      "Or look at the last words of the question. The energy of turning and the energy of moving are both true numbers, but only one of them was asked for.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question once more.",
    always: "Name your number and its unit, then read the question again.",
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
    spot: "Several masses at known places, or a thing made of parts. Where does it balance, or where must something sit so that it does?",
    teach: [
      "Hang a shopping bag of 3 kg on one end of a broomstick and one of 1 kg on the other end, and carry it on your shoulder. Where must the shoulder be? Not in the middle, for the heavy side would drop. You move toward the heavy bag until both sides twist equally hard: 3 × the short distance = 1 × the long one. On a stick of 80 cm that is 20 cm from the heavy bag and 60 cm from the light one.",
      "You need not try it out. Choose any zero point, say the heavy bag, and take the average of the places, each counted by its mass: (3 × 0 + 1 × 80) / 4 = 20 cm. It is the same place.",
      "Real things have mass everywhere, but a part with a simple shape counts as if all of its mass sat at its own middle. So take a thing apart, note the mass and the middle of each part, and average.",
      "It works backward too. A plate with a hole is a full plate minus the piece that is missing. Give the missing piece a minus, both on top and below.",
    ],
    plan: [
      "Choose a zero point and a direction. An end or an edge is handy.",
      "Take the thing apart. For each part write its mass and the place of its own middle.",
      "Add up mass × place, and divide by the whole mass.",
      "Check from the balancing point: mass × distance must match on the two sides.",
    ],
    say: {
      ask: "Why does a hammer not balance in the middle of its length?",
      points: ["The head is heavier than the handle", "What must match is mass × distance on the two sides", "The heavy head needs only a short distance", "So the point lies close to the head"],
      model: "Balance does not ask for equal lengths. It asks that mass times distance is the same on both sides. The steel head is heavy, so a short distance is enough for it. The light handle needs a long one. That is why the balancing point is close to the head.",
    },
    step: "Finding it piece by piece",
    before: { lesson: "rotation", what: "torque, and why the twists on a thing at rest cancel" },
    make: (r, level): Made | null => {
      const [who, other] = r.some(PEOPLE, 2);
      if (level === 1) {
        if (r.chance(0.55)) {
          const [story, m1, d1, m2, unit] = r.pick([
            [(a: number, d: number, b: number) => `${who} (${a} kg) sits ${n(d)} m from the middle of a seesaw. How far from the middle must ${other} (${b} kg) sit on the other side, so that it balances?`, r.pick([20, 24, 25, 30, 35, 40]), r.pick([1, 1.2, 1.5, 1.8, 2]), r.pick([25, 30, 40, 45, 50, 60, 75]), "m"],
            [(a: number, d: number, b: number) => `In a mobile a paper bird of ${a} g hangs ${n(d)} cm from the string that holds the stick. How far from this string must a wooden fish of ${b} g hang on the other side? Leave out the mass of the stick.`, r.pick([10, 12, 15, 20, 30]), r.pick([10, 12, 15, 18, 20]), r.pick([16, 24, 25, 40, 50]), "cm"],
            [(a: number, d: number, b: number) => `${who} carries a light pole across the shoulder. A bucket of ${a} kg hangs ${n(d)} cm in front of the shoulder. How far behind it must a bucket of ${b} kg hang?`, r.pick([6, 8, 9, 10, 12]), r.pick([40, 50, 60, 70]), r.pick([5, 7, 10, 14, 15]), "cm"],
          ] as const), d2 = (m1 * d1) / m2;
          if (Math.abs(m1 / m2 - 1) < 0.1 || (unit === "m" && d2 > 2.5)) return null;
          return either(r, {
            question: story(m1, d1, m2),
            right: { value: d2, why: `Mass × distance must match: ${m1} × ${n(d1)} = ${n(m1 * d1)}, and ${n(m1 * d1)} / ${m2} = ${n(d2)} ${unit}.` },
            wrong: [
              [(m2 * d1) / m1, "The masses changed places. The heavier one must be closer to the balancing point.", "upside-down", `${m2} × ${n(d1)} / ${m1} = ${n((m2 * d1) / m1)} ${unit}`],
              [d1, "Equal distances balance only equal masses.", "middle-is-center", `The same distance: ${n(d1)} ${unit}`],
              [m1 * d1, `That is mass × distance. Divide it by the other mass to get a distance.`, "stopped-early", `${m1} × ${n(d1)} = ${n(m1 * d1)}`],
            ],
            typed: { unit, hint: "Mass × distance must be the same on both sides." },
            solution: [`On the one side mass × distance is ${m1} × ${n(d1)} = ${n(m1 * d1)}.`, `On the other side it must be just as much: ${m2} × the distance.`, `So the distance is ${n(m1 * d1)} / ${m2} = ${n(d2)} ${unit}.`],
            sense: `The second one is ${m2 > m1 ? "heavier, so it must be closer in" : "lighter, so it must be farther out"}. It is.`,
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
            [L / 2, `That is the middle of the stick. It would be right only for two equal masses.`, "middle-is-center", `${L} / 2 = ${n(L / 2)} cm`],
            [L - X, "That is the distance from the right end. The question counts from the left.", "other-point", `${n(m1)} × ${L} / ${n(m1 + m2)} = ${n(L - X)} cm`],
            [m2 * L, "That is mass × place. Divide it by the whole mass.", "stopped-early", `${n(m2)} × ${L} = ${n(m2 * L)}`],
            [(m1 * L) / m2, "The masses went together the wrong way. The average is divided by the whole mass, and the one at the far end counts on top.", "upside-down", `${n(m1)} × ${L} / ${n(m2)} = ${n((m1 * L) / m2)} cm`],
          ],
          typed: { unit: "cm", hint: "Average the two places, each counted by its mass. The left end is at 0." },
          solution: [`Count from the left end. The first mass is at 0 and the second at ${L} cm.`, `Mass × place adds up to ${n(m1)} × 0 + ${n(m2)} × ${L} = ${n(m2 * L)}.`, `Divide by the whole mass, ${n(m1)} + ${n(m2)} = ${n(m1 + m2)} kg: ${n(X)} cm.`],
          sense: `It is closer to the ${m2 > m1 ? "right" : "left"} end, where the heavier one is. Check: ${n(m1)} × ${n(X)} and ${n(m2)} × ${n(L - X)} are both ${n(m1 * X)}.`,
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
          right: { value: X, why: `The ${stick} counts at its middle, ${n(L / 2)} cm, and the ${head} at ${at} cm: (${n(ms)} × ${n(L / 2)} + ${n(mh)} × ${at}) / ${n(ms + mh)} = ${n(X)} cm.` },
          wrong: [
            [(ms * L + mh * at) / (ms + mh), `You let the ${stick} count at its far end. Its mass is spread along it, and its own middle is at ${n(L / 2)} cm.`, "other-point", `(${n(ms)} × ${L} + ${n(mh)} × ${at}) / ${n(ms + mh)} = ${n((ms * L + mh * at) / (ms + mh))} cm`],
            [(L / 2 + at) / 2, `You took the middle between the two centers. The ${head} and the ${stick} do not weigh the same.`, "middle-is-center", `(${n(L / 2)} + ${at}) / 2 = ${n((L / 2 + at) / 2)} cm`],
            [(mh * at) / (ms + mh), `The ${stick} is missing in the sum. Its mass × place is ${n(ms)} × ${n(L / 2)}.`, "one-part-only", `${n(mh)} × ${at} / ${n(ms + mh)} = ${n((mh * at) / (ms + mh))} cm`],
            [at, `There the ${head} alone would balance. The ${stick} pulls the point toward itself.`, "one-part-only", `The middle of the ${head}: ${at} cm`],
          ],
          typed: { unit: "cm", hint: `Two parts, each at its own middle. Where is the middle of the ${stick}, and where that of the ${head}, counted from the free end?` },
          solution: [`Take it apart. Count all places from the free end of the ${stick}.`, `The ${stick}: ${n(ms)} kg, its middle at ${L} / 2 = ${n(L / 2)} cm. The ${head}: ${n(mh)} kg, its middle at ${L} + ${wide} = ${at} cm.`, `Mass × place: ${n(ms)} × ${n(L / 2)} + ${n(mh)} × ${at} = ${n(ms * (L / 2) + mh * at)}.`, `Divide by the whole mass, ${n(ms + mh)} kg: ${n(X)} cm.`],
          sense: `It lies between the two centers, and closer to that of the ${mh > ms ? head : stick}, which is heavier.`,
          proof: () => balance([...strip(ms, 0, L), [mh, at]]),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const L = r.pick([3, 4, 5, 6]), out = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), M = r.pick([20, 25, 30, 40, 50, 60]), m = r.pick([20, 25, 30, 40, 50, 60]), arm = L / 2 - out, x = (M * arm) / m;
        if (arm < 0.3 || x > out * 0.95 || x < 0.15 || M === m) return null;
        return either(r, {
          question: `A plank, ${L} m long and ${M} kg, lies loose on a flat roof and sticks out ${n(out)} m over the edge. ${who} (${m} kg) walks out along it. How far beyond the edge does ${who} get before the plank tips?`,
          right: { value: x, why: `The middle of the plank is ${n(L / 2)} − ${n(out)} = ${n(arm)} m inside the edge. ${M} × ${n(arm)} = ${n(M * arm)}, and ${n(M * arm)} / ${m} = ${n(x)} m.` },
          wrong: [
            [(M * (L / 2)) / m, "You measured the plank from its end. It tips about the edge of the roof, so all distances begin there.", "other-point", `${M} × ${n(L / 2)} / ${m} = ${n((M * (L / 2)) / m)} m`],
            [(M * (L - out) ** 2) / (2 * L * m), "You counted only the part that lies on the roof. The part outside has weight too, and it pulls down on the other side.", "one-part-only", `On the roof: ${M} × ${n(L - out)} / ${L} = ${n((M * (L - out)) / L)} kg, its middle at ${n((L - out) / 2)} m`, `${n((M * (L - out)) / L)} × ${n((L - out) / 2)} / ${m} = ${n((M * (L - out) ** 2) / (2 * L * m))} m`],
            [(m * arm) / M, "The masses changed places. A heavier plank must let you walk farther out.", "upside-down", `${m} × ${n(arm)} / ${M} = ${n((m * arm) / M)} m`],
          ],
          typed: { unit: "m", hint: "It tips about the edge. How far from the edge is the middle of the plank?" },
          solution: ["At the moment of tipping the plank balances on the edge of the roof. So measure from there.", `The middle of the plank is ${n(L / 2)} m from its end, and ${n(out)} m stick out. So its middle is ${n(arm)} m inside the edge.`, `Mass × distance inside: ${M} × ${n(arm)} = ${n(M * arm)}. Outside: ${m} × the distance of ${who}.`, `They match at ${n(M * arm)} / ${m} = ${n(x)} m.`],
          sense: `That is ${n(out - x)} m before the end of the plank. A heavier person would tip it even sooner.`,
          proof: () => solve((q) => balance([...strip(M, out - L, out), [m, q]]), 0, out + 5),
        });
      }
      if (kind === 1) {
        const R = r.pick([6, 8, 9, 10, 12, 15, 20]), hole = r.pick([2, 3, 4, 5, 6, 8, 10]), e = r.pick([2, 3, 4, 5, 6, 8, 10]), x = (hole * hole * e) / (R * R - hole * hole);
        if (hole + e > R - 1 || x < 0.2) return null;
        return either(r, {
          question: `A round wooden disc has a radius of ${R} cm. Someone cuts a round hole of radius ${hole} cm into it, with the middle of the hole ${e} cm from the middle of the disc. How far from the middle of the disc does it balance now?`,
          right: { value: x, why: `The full disc balances in the middle. The missing piece counts ${hole}² = ${hole * hole} at ${e} cm, and ${R}² − ${hole}² = ${R * R - hole * hole} is left: ${hole * hole} × ${e} / ${R * R - hole * hole} = ${n(x)} cm, on the side away from the hole.` },
          wrong: [
            [(hole * hole * e) / (R * R), "You divided by the full disc. But the missing piece is gone, so less mass is left to share.", "one-part-only", `${hole * hole} × ${e} / ${R * R} = ${n((hole * hole * e) / (R * R))} cm`],
            [(hole * e) / (R - hole), "The mass of a round piece goes with its area, so its radius counts squared.", "wrong-power", `${hole} × ${e} / (${R} − ${hole}) = ${n((hole * e) / (R - hole))} cm`],
            [0, "The middle would be right for a full disc. With the hole on one side, the other side is heavier.", "middle-is-center", "It still balances in the middle: 0 cm"],
          ],
          typed: { unit: "cm", hint: "Disc with hole + the cut out piece = full disc. Where does each of them balance?" },
          solution: ["Think of putting the missing piece back. Then the disc is full and balances in its middle.", `Areas tell the masses, and π drops out: the hole counts ${hole}² = ${hole * hole}, and the rest ${R}² − ${hole}² = ${R * R - hole * hole}.`, `Around the middle the two must balance: ${hole * hole} × ${e} = ${R * R - hole * hole} × the distance of the rest.`, `So that distance is ${n(hole * hole * e)} / ${R * R - hole * hole} = ${n(x)} cm, on the side away from the hole.`],
          sense: `The point moves toward the side where more wood is left. It moves less than the ${e} cm of the hole, for more than half of the disc is still there.`,
          // Another way: cut the disc into thin strips across, and take the hole out of each of them.
          proof: () => { const wide = (rad2: number, x0: number) => 2 * Math.sqrt(Math.max(0, rad2 * rad2 - x0 * x0)), left = (q: number) => wide(R, q) - wide(hole, q - e); return -area((q) => q * left(q), -R, R, 20000) / area(left, -R, R, 20000); },
        });
      }
      const w = r.pick([40, 60, 80]), h1 = r.pick([20, 30, 40, 50, 60]), h2 = r.pick([15, 24, 30, 36, 45, 60]), A1 = w * h1, A2 = (w * h2) / 2, y = (A1 * (h1 / 2) + A2 * (h1 + h2 / 3)) / (A1 + A2);
      return either(r, {
        question: `A sign of even cardboard has the shape of a house: a rectangle ${w} cm wide and ${h1} cm high, and on top of it a triangle, just as wide and ${h2} cm high. How high above the lower edge does it balance?`,
        right: { value: y, why: `The rectangle has ${n(A1)} cm² with its middle at ${n(h1 / 2)} cm. The triangle has ${n(A2)} cm², and it balances a third of the way up, at ${h1} + ${n(h2 / 3)} = ${n(h1 + h2 / 3)} cm. The average is ${n(y)} cm.` },
        wrong: [
          [(A1 * (h1 / 2) + A2 * (h1 + h2 / 2)) / (A1 + A2), "You put the triangle's balancing point halfway up. A triangle has more of its area near its base, so it is only a third of the way up.", "middle-is-center", `Triangle at ${h1} + ${n(h2 / 2)} = ${n(h1 + h2 / 2)} cm`, `Average: ${n((A1 * (h1 / 2) + A2 * (h1 + h2 / 2)) / (A1 + A2))} cm`],
          [(A1 * (h1 / 2) + 2 * A2 * (h1 + h2 / 3)) / (A1 + 2 * A2), "You gave the triangle the area of a whole rectangle. It has only half of width × height.", "other-shape", `Triangle: ${w} × ${h2} = ${n(2 * A2)} cm²`, `Average: ${n((A1 * (h1 / 2) + 2 * A2 * (h1 + h2 / 3)) / (A1 + 2 * A2))} cm`],
          [(h1 + h2) / 2, "That is half of the whole height. The sign gets narrow at the top, so more of it is below.", "middle-is-center", `(${h1} + ${h2}) / 2 = ${n((h1 + h2) / 2)} cm`],
          [h1 / 2, "That is the middle of the rectangle alone. The triangle on top pulls the point up.", "one-part-only", `${h1} / 2 = ${n(h1 / 2)} cm`],
        ],
        typed: { unit: "cm", hint: "Two parts. Areas stand for the masses. A triangle balances one third of the way up from its base." },
        solution: ["The cardboard is even, so areas stand for masses. Take the sign apart.", `Rectangle: ${w} × ${h1} = ${n(A1)} cm², its middle at ${n(h1 / 2)} cm.`, `Triangle: ½ × ${w} × ${h2} = ${n(A2)} cm². It balances a third of its height above its base: ${h1} + ${h2} / 3 = ${n(h1 + h2 / 3)} cm.`, `Average: (${n(A1)} × ${n(h1 / 2)} + ${n(A2)} × ${n(h1 + h2 / 3)}) / ${n(A1 + A2)} = ${n(y)} cm.`],
        sense: `It is higher than ${n(h1 / 2)} cm, the middle of the rectangle, and lower than ${n((h1 + h2) / 2)} cm, the middle of the whole height.`,
        proof: () => { const wide = (q: number) => (q < h1 ? w : (w * (h1 + h2 - q)) / h2); return area((q) => q * wide(q), 0, h1 + h2, 20000) / area(wide, 0, h1 + h2, 20000); },
      });
    },
  },
  {
    id: "two-stories", name: "Falling and turning, side by side", concept: true,
    spot: "A body flies, falls or is pushed and turns at the same time. The question asks where its center goes, or whether its turning changes. No calculation.",
    teach: [
      "Take a stick, stick two bright dots on it, one at the balancing point and one at the end, and toss it in the dark. The first dot draws a smooth curve like a thrown pebble. The second one draws loops around it. Everything the stick does is just these two things put together.",
      "The first story is about the center. It asks only for the total force from outside, wherever that force takes hold. The stick is pulled by gravity, so its center moves like any thrown thing. Nothing you do with your arms and legs in the air can change that curve.",
      "The second story is about the turning around the center. It asks only for the twist around that point. Gravity gives none, for around the balancing point the twists of the two sides cancel. So in the air the turning goes on at an even rate.",
      "Remember too that the center is a place and not a piece. When you bend, it can lie outside your body. A high jumper uses that. The body goes over the bar piece by piece, and the center passes below it.",
    ],
    see: {
      demo: { module: "projectile", params: { angle: 60, speed: 12, mass: 0.15, diameter: 0.075, airDensity: 0 }, sliders: ["mass", "diameter", "airDensity"] },
      guess: "Let this ball stand for the center of mass of anything you toss. Without air, does its path change when the thing is heavier or larger? Try 0.15 kg and then 10 kg, and the largest diameter.",
      saw: "Nothing changes. It lands 12.7 m away each time and climbs 5.5 m. So a tumbling wrench, a cat and a ball all send their centers along the same curve, if they start alike. Only the air can tell them apart.",
    },
    plan: [
      "Find the center of mass. It may lie outside the material.",
      "First story: which forces come from outside? They alone move the center, wherever they take hold.",
      "Second story: does one of them give a twist around the center? Gravity never does, as long as it is even.",
      "Put the two together, and let neither change the other.",
    ],
    say: {
      ask: "Why can a cat turn around in the air, but not slow its fall by kicking?",
      points: ["In the air there is nothing to push against", "The center of mass falls as gravity says", "Kicking moves one part up and another part down", "Turning parts of the body against each other changes only the shape around the center"],
      model: "To change how its center falls, the cat would need something outside to push on, and there is only thin air. If it kicks its legs down, the rest of the body goes up a little, and the average stays on its curve. It can bend and twist its parts against each other, but all of that happens around the falling center.",
    },
    step: "Turning around a point that is falling",
    before: { lesson: "rotation", what: "why outside forces alone move the center of mass, and why only a twist changes the turning" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, heavy] = r.pick([["hammer", "head"], ["broom", "brush"], ["tennis racket", "frame"], ["ax", "blade"], ["golf club", "metal end"]] as const);
          return {
            question: `You toss ${thing === "ax" ? "an ax" : `a ${thing}`} across a yard, and it tumbles as it flies. Which point of it follows a smooth curve, like a small stone would? Leave the air out.`,
            right: ["Its center of mass", `That is the point where it would balance on a finger. It lies nearer to the ${heavy} than the middle of the length does. Gravity moves it as if the whole mass sat there.`],
            wrong: [["The middle of its length", `The ${heavy} is heavier than the other end, so the balancing point is not in the middle of the length. The middle draws loops too.`, "middle-is-center"], [`The very middle of the ${heavy}`, "Close, but the other end counts as well. It draws small loops around the true point.", "one-part-only"]],
            solution: ["Gravity is the only force from outside.", "The total outside force moves the center of mass as if all the mass were there.", "So the center flies like a small stone, and every other point circles around it."],
            sense: "You can test it: balance the thing on a finger, mark that spot with bright tape, and film a toss.",
            because: "Take two equal balls joined by a stick. When one goes up a little more than the average, the other goes up as much less, and the point between them shows nothing of the tumbling.",
          };
        },
        (r) => {
          const thing = r.pick(["a wooden hoop", "a bracelet", "the tire of a bicycle", "a rubber ring", "a doughnut"]);
          return {
            question: `Where is the center of mass of ${thing}?`,
            right: ["In the middle of the hole", "For every piece there is an equal one straight across, and halfway between the two is always the middle."],
            wrong: [["Somewhere in the ring itself, for there must be some material there", "The center of mass is an average place. Nothing says that something has to be there.", "must-be-inside"], ["It has none, because the middle is empty", "Every body has one. It is the average of the places of all its pieces, and an average always exists.", "must-be-inside"]],
            solution: ["Pair up the pieces: each one has an equal partner straight across.", "The average of each pair is the middle of the hole.", "So the average of all of them is there too, though there is nothing to touch at that place."],
            sense: "Spin it as you throw it, and it turns neatly around its empty middle.",
            because: "Hang it on a nail at any place of the ring. The line straight down from the nail always goes through the middle of the hole, and all these lines cross only there.",
          };
        },
        (r) => {
          const [who] = r.some(PEOPLE, 1), thing = r.pick(["an oddly shaped piece of cardboard", "a wooden map of Italy", "a flat piece of driftwood", "a cardboard letter L"]);
          return {
            question: `${who} hangs ${thing} loosely on a nail through one corner. It swings a little and comes to rest. Where is its center of mass?`,
            right: ["Somewhere on the line straight down from the nail", "If it were to one side, its weight would twist the thing until it hangs below."],
            wrong: [["Halfway between the highest and the lowest point", "That would do for an even strip. Here one half may hold much more of the mass than the other.", "middle-is-center"], ["On the side where most of the material is, away from that line", "The larger side lies closer to the line and the smaller one reaches farther out. Around the line the two balance.", "one-part-only"]],
            solution: ["Take the twists around the nail. The nail itself has no arm.", "Gravity acts as if the whole weight sat at the center of mass.", "At rest there is no twist, so the weight must point straight away from the nail. The center is on that line."],
            sense: "Hang it from a second corner, and you get a second line. The two cross at the center of mass.",
            because: "Hanging things settle as low as they can, and the center of mass is lowest when it is straight below the nail.",
          };
        },
        (r) => {
          const [thing, from, rate] = r.pick([["A juggler's club", "hand", 2], ["A drumstick", "hand", 3], ["A pancake", "pan", 1], ["A coin", "thumb", 10], ["A toy stick", "hand", 4]] as const);
          return {
            question: `${thing} leaves the ${from} and turns ${rate === 1 ? "once" : rate === 2 ? "twice" : `${rate} times`} a second on its way up. How does it turn at the very top of its flight? Leave the air out.`,
            right: ["Just as fast as before", "Gravity gives no twist around the center of mass, so nothing can change the turning."],
            wrong: [["More slowly, because it moves slowly up there", "It is the center that moves slowly at the top. The turning is a separate story.", "falling-and-turning"], ["For a moment not at all, because everything stops at the top", "Only the motion up and down stops for a moment. The turning goes on.", "falling-and-turning"]],
            solution: ["To change the turning takes a twist around the center of mass.", "Gravity pulls on every piece for its mass, and around the center these twists cancel.", "So the turning stays as it was, up, at the top and down."],
            sense: "In slow motion films of a coin toss the coin flips at an even beat all the way.",
            because: "Ride along with the center. In that falling view gravity has gone, and a thing that turns in empty space keeps on turning.",
          };
        },
      ],
      2: [
        (r) => {
          const thing = r.pick(["rulers", "sticks", "wooden slats", "steel bars"]);
          return {
            question: `Two equal ${thing} are let go at the same moment, with their middles at rest and at the same height. One is spinning end over end, the other does not turn at all. Which middle comes down faster? Leave the air out.`,
            right: ["Both come down side by side", "On both the same weight pulls the same mass. The spinning does not change the total force."],
            wrong: [["The spinning one, because it is moving already", "Its ends move, but its middle starts from rest like the other one.", "falling-and-turning"], ["The one that does not spin, because spinning holds a thing up", "Spinning gives no upward force. A helicopter needs air for that.", "falling-and-turning"]],
            solution: ["The center moves as the total outside force says.", "That force is the weight, the same for both, whether they spin or not.", "So both centers have the same acceleration and fall side by side."],
            sense: "The tip of the spinning one may touch the floor first. The question is about the middles.",
            because: "Film them from an elevator that falls along with them. The one hangs there without moving, the other one turns in its place, and neither drifts away.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [place, move, other] = r.pick([["jumps off a wall", "throws both arms up", "body"], ["leaves a trampoline", "pulls the knees up to the chest", "upper body"], ["jumps for a basketball", "swings both legs back", "upper body"], ["leaps over a brook", "stretches the arms forward", "rest of the body"]] as const);
          return {
            question: `${who} ${place}, and in the air ${who} ${move}. What does that do to the path of ${who}'s center of mass? Leave the air out.`,
            right: ["Nothing, it stays on the same curve", "All these pushes are inside the body. Gravity is still the only force from outside."],
            wrong: [["It is lifted a little, because of the swing", `There is nothing to push against. The swing moves one part one way and the ${other} the other way.`, "push-off-nothing"], ["It is pushed the opposite way", `The ${other} does move the opposite way. But the average of all the parts does not.`, "one-part-only"]],
            solution: ["In the air only gravity acts from outside.", "The muscles push one part of the body against another. Such pushes come in pairs and cancel.", "So the center of mass follows the curve that was fixed when the feet left the ground."],
            sense: `What does change is the shape around the center, so a hand can reach higher, or the feet can clear more.`,
            because: `Add up mass × change of place over the whole body. What the moving limbs gain on one side, the ${other} gives back on the other.`,
          };
        },
        (r) => {
          const [sport, bar] = r.pick([["A high jumper", "the bar"], ["A pole vaulter", "the bar"], ["An acrobat, folded like a hairpin,", "a rope"]] as const), it = bar === "a rope" ? "the rope" : "the bar";
          return {
            question: `${sport} gets over ${bar}, though the center of mass stays a little below ${it} the whole time. How can that be?`,
            right: ["The body is bent, so that the center lies outside of it, below", "The body goes over piece by piece. At every moment most of the mass hangs lower on the two sides."],
            wrong: [["It cannot be, for the center is always inside the body", "For a bent body the average place can lie in the air beside it, as in a ring.", "must-be-inside"], ["The legs kick in the air and lift the center over at the last moment", "Kicking against nothing lifts nothing. The path of the center was fixed at takeoff.", "push-off-nothing"]],
            solution: ["The center of mass is an average of the places of all the parts.", `While the middle of the body is above ${it}, the head and the legs hang down on the two sides.`, "So the average can be lower than any part that is just passing over."],
            sense: "It pays: the same takeoff lifts the center to the same height, and the bent body clears more.",
            because: "Pull a wet towel slowly over a clothesline. Most of it is always hanging below the line, and yet all of it gets across.",
          };
        },
        (r) => {
          const [thing, end] = r.pick([["wrench", "handle"], ["hammer", "handle"], ["hockey stick", "blade"], ["heavy key", "tip"]] as const), place = r.pick(["over smooth ice", "over a table with an air cushion", "through empty space"]);
          return {
            question: `A ${thing} is given a shove and glides ${place}, turning as it goes. What does its center of mass do?`,
            right: ["It moves along a straight line at a steady speed", "No force acts along its way, so the center keeps its velocity. All other points circle around it."],
            wrong: [["It swings from side to side while the thing turns", `The ${end} does that. For the center to swing, something from outside would have to push it to the side.`, "falling-and-turning"], ["It gets slower, because the turning uses up the motion", "The turning costs nothing. Without a twist it goes on by itself, just as the motion forward does.", "falling-and-turning"]],
            solution: ["Along the way no force acts from outside.", "So the center of mass keeps its speed and its direction.", "Nothing twists the thing either, so it also turns evenly. Both stories go on, side by side."],
            sense: "Photographs with many flashes show it nicely: the marks at the center lie on a line, equally far apart.",
            because: "If the center swung to one side, the total momentum would change, and there is nothing outside to give it any.",
          };
        },
      ],
      3: [
        (r) => {
          const [thing, place] = r.pick([["plank", "on smooth ice"], ["steel beam", "outside a space station"], ["ladder", "on a frozen pond without any rubbing"], ["pole", "on an air table"]] as const), F = r.pick([10, 20, 30, 50]);
          return {
            question: `A ${thing} lies still ${place}. You push it straight across with ${F} N for one second, once at its middle, and another time at one end. How does its center of mass move afterwards in the two cases?`,
            right: ["The same in both cases, but the second time it also turns", `The total force is ${F} N both times, and it is only the total that moves the center. Where it takes hold decides the turning.`],
            wrong: [["More slowly the second time, because a part of the push goes into the turning", "A force is not used up by turning something. The whole of it moves the center, and the twist comes on top.", "falling-and-turning"], ["Not at all the second time, only the end moves", "The end moves most, that is true. But an outside force acts, so the center cannot stay at rest.", "one-part-only"]],
            solution: ["First story: total outside force = mass × acceleration of the center. It does not ask where the force acts.", `So ${F} N for one second gives the center the same speed both times.`, "Second story: at the middle the push has no arm around the center. At the end it has a long one, so the thing starts to turn as well."],
            sense: "Does the second push cost more? Yes. The end gives way faster, so your hand moves farther in that second and does more work.",
            because: "Look at the momentum. A push of one second hands over the same momentum wherever it takes hold, and momentum is the mass times the speed of the center.",
          };
        },
        (r) => {
          const thing = r.pick(["A pencil", "A long pole", "A ruler", "A straight stick"]);
          return {
            question: `${thing} stands upright on a perfectly smooth floor. It tips over and falls flat. Where does its middle end up?`,
            right: ["Right at the place where the foot stood", "Nothing pushes sideways on a smooth floor, so the center moves only straight down."],
            wrong: [["Half a length to the side, because the foot stays in place", "On a rough floor it does nearly that, for the floor holds the foot. A smooth floor cannot hold it. The foot slides away to the other side.", "falling-and-turning"], ["A whole length away, where the tip comes down", "The tip comes down half a length away on one side, and the foot slides half a length to the other side.", "other-point"]],
            solution: ["Two forces act from outside: the weight and the push of the floor. Both are upright.", "So nothing moves the center sideways. It goes straight down.", "Lying flat, the middle is where the foot was at the start, and the foot has slid away by half a length."],
            sense: "Try it with a pencil on a wet, soapy tile. The foot shoots away as the tip comes down.",
            because: "At the start nothing moves sideways, so there is no momentum to the side. Without a force to the side there can never be any, so the average place stays on the same upright line.",
          };
        },
        (r) => {
          const [one, two] = r.pick([["a heavy ball", "a light ball"], ["a full bottle", "an empty bottle"], ["a stone", "a tennis ball"]] as const), what = r.pick(["the string breaks", "the string tears"]);
          return {
            question: `${capital(one)} and ${two} are tied together with a short string. Thrown through the air, they whirl around each other. In mid flight ${what}. What does the center of mass of the two do until one of them lands? Leave the air out.`,
            right: ["It goes on along the same curve", "The string was an inside matter. Gravity is still the only force from outside."],
            wrong: [["It goes along with the heavier one from now on", "The heavier one is closer to the center, but it flies off on its own. The light one, far away on the other side, makes up for it.", "one-part-only"], ["There is none any more, because nothing joins the two", "The center of mass is an average place. It exists whether or not anything holds the things together.", "must-be-inside"]],
            solution: ["Take the two as one thing, as before.", "While the string held, its two pulls came as a pair and canceled. Now both are gone, and that changes nothing in the sum.", "The weight is the only outside force before and after. So the center goes on along its curve."],
            sense: "It is the same with a firework that bursts: the cloud of sparks falls along the path of the shell.",
            because: "The total momentum of the two is the same just before and just after the string gives way, and it is the momentum of the center.",
          };
        },
        (r) => {
          const thing = r.pick(["wrench", "club", "drumstick", "hammer"]);
          return {
            question: `A ${thing} tumbles while it falls faster and faster. The rule "twist = rate of change of angular momentum" was found for a point at rest. Why may you still use it around the center of mass?`,
            right: ["In the falling view an extra force appears, but it acts like an even gravity and has no twist around that point", "The extra force on each piece is in proportion to its mass. Around the balancing point such forces cancel."],
            wrong: [["Because the rule holds around every point, however it moves", "Around the end of the handle, which is whipped around, it fails. The extra forces have a twist there.", "not-through-center"], ["Because no force acts on something that falls freely", "Its weight acts all the time, and that is why it speeds up. What is missing is a twist around the center.", "one-part-only"]],
            solution: ["Ride along with the center. In this view every piece feels an extra force, −m A, against the acceleration.", "It is in proportion to the mass of each piece and has the same direction everywhere. That is just what an even gravity does.", "An even gravity gives no twist around the balancing point.", "So the extra force drops out there, and the simple rule stays true."],
            sense: "That is why a tossed thing turns so evenly, though its center speeds up all the time.",
            because: "The sum of m × x is zero when x is measured from the center of mass. This one fact makes things balance, and it removes the extra twist as well.",
          };
        },
        (r) => {
          const block = r.pick(["wooden blocks", "blocks of clay", "pumpkins"]);
          return {
            question: `Two equal ${block} lie on open stands. An arrow is shot straight up into each of them and sticks. One is hit in the middle, and the other near its edge, so that it also spins. Which one rises higher? Leave the air out.`,
            right: ["Both rise equally high", "Both take over the same momentum, so their centers start with the same speed."],
            wrong: [["The one hit in the middle, because it loses no energy to spinning", "The spin does need energy. But that is energy which otherwise would have gone into heat, not into rising. The momentum sets the speed of the center.", "falling-and-turning"], ["The spinning one, because it moves more", "Spinning is another story. It does not push the center upward.", "falling-and-turning"]],
            solution: ["The arrow brings the same momentum in both cases, and it sticks both times.", "The momentum of block and arrow together is their mass times the speed of their center.", "So both centers start upward equally fast, and gravity stops them at the same height.", "Near the edge there is a twist as well, so that block spins on its way."],
            sense: "Where does the energy of spinning come from? Near the edge the block gives way more easily, and less is turned into heat.",
            because: "A sensible check: energy is not kept in either hit, since the arrow gets stuck. So energy cannot decide the height, and momentum, which is kept, must.",
          };
        },
      ],
    }),
  },
  {
    id: "swept-volume", name: "The volume of something swept around",
    spot: "A ring, a tube, a rim: a flat shape is swept once around an axis, and you want the volume, the surface, or the place of the center.",
    teach: [
      "Take a straight sausage. Its volume is the area of a slice times its length. Now bend it until the two ends meet. On the inside of the bend the filling is squeezed together, on the outside it is stretched, and the two make up for each other. So the volume stays the same. The only question is which length to take. It is the length along the middle, where nothing is squeezed or stretched.",
      "For a ring that length is once around: 2π times the distance from the axis to the center of the slice. So volume = area of the slice × 2π × that distance. For a slice of 10 cm², centered 4 cm from the axis, it is 10 × 25.1 = 251 cm³.",
      "It works for any shape of the slice, as long as you use its center of mass. And it runs backward too. If you know the volume, you can find where the center of the slice is.",
      "The surface follows the same rule, with the edge of the slice in place of its area: length once around the slice × length of the way of its center.",
    ],
    plan: [
      "Sketch the slice and the axis. Find the area of the slice.",
      "Find the center of the slice, and its distance from the axis. Mind an inner radius: it reaches only to the edge.",
      "The center travels 2π × that distance.",
      "Volume = area × this way. For a surface take the length around the slice instead of its area.",
    ],
    say: {
      ask: "Why is it the center of the slice whose way counts, and not its inner or outer edge?",
      points: ["Each small patch sweeps out a thin ring", "Patches farther out make longer rings, patches farther in shorter ones", "On average the way is that of the center", "Because the center is the average of the distances"],
      model: "Each little patch of the slice makes its own thin ring. The outer ones are longer and the inner ones shorter. When I add them all up, only the average length matters, and the average distance of all the patches is just what the center of mass is. So the whole slice sweeps out as much as if all of it sat there.",
    },
    step: "A trick with a spinning shape",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, slice, A, R, unit] = r.pick([["A ring cake", "of cake", r.pick([20, 25, 30, 40]), r.pick([7, 8, 9, 10])], ["A life belt", "of foam", r.pick([80, 100, 120]), r.pick([25, 28, 30])], ["A bagel", "of dough", r.pick([8, 9, 10, 12]), r.pick([3, 3.5, 4])], ["A wreath of straw", "of straw", r.pick([15, 20, 25]), r.pick([14, 15, 18, 20])], ["The rubber ring of a jar", "of rubber", r.pick([0.2, 0.25, 0.3]), r.pick([4, 4.5, 5])]].map((x) => [...x, "cm"]) as [string, string, number, number, string][]), way = TURN * R, V = A * way;
        const back = r.chance(0.3);
        if (back) return either(r, {
          question: `${thing} has a volume of ${n(V, 4)} ${unit}³. The middle of its cross section is ${n(R)} ${unit} from the axis. How large is the area of the cross section?`,
          right: { value: A, why: `The center travels 2π × ${n(R)} = ${n(way, 4)} ${unit}, and ${n(V, 4)} / ${n(way, 4)} = ${n(A)} ${unit}².` },
          wrong: [
            [V / R, "Once around is 2π × the radius, not one radius.", "turns-not-radians", `${n(V, 4)} / ${n(R)} = ${n(V / R)}`],
            [V * way, "You multiplied. A thin slice on a long way must make the volume, so the area is much smaller.", "upside-down", `${n(V, 4)} × ${n(way, 4)} = ${n(V * way)}`],
            [V / (Math.PI * R * R), "You divided by the area of the circle that the center goes around. What counts is the length of its way.", "wrong-power", `π × ${n(R)}² = ${n(Math.PI * R * R)}`, `${n(V, 4)} / ${n(Math.PI * R * R)} = ${n(V / (Math.PI * R * R))}`],
          ],
          typed: { unit: `${unit}²`, hint: "Volume = area × the way of the center. How long is that way?" },
          solution: [`The center of the cross section goes once around a circle of radius ${n(R)} ${unit}. That is 2π × ${n(R)} = ${n(way, 4)} ${unit}.`, `Volume = area × this way, so the area is ${n(V, 4)} / ${n(way, 4)} = ${n(A)} ${unit}².`],
          sense: "Cut the ring open and straighten it, and you have a rod with this cross section and this length.",
          proof: () => { const side = 0.01; return solve((q) => { const h = q / side; return Math.PI * ((R + side / 2) ** 2 - (R - side / 2) ** 2) * h - V; }, 0, 1000); },
        });
        return either(r, {
          question: `${thing}, cut through at one place, shows ${n(A)} ${unit}² ${slice}. The middle of that cross section is ${n(R)} ${unit} from the axis. What is the volume of the whole ring?`,
          right: { value: V, why: `The center travels 2π × ${n(R)} = ${n(way, 4)} ${unit}, and ${n(A)} × ${n(way, 4)} = ${n(V)} ${unit}³.` },
          wrong: [
            [A * R, "Once around is 2π × the radius, not one radius.", "turns-not-radians", `${n(A)} × ${n(R)} = ${n(A * R)} ${unit}³`],
            [way, "That is only the way of the center. Multiply it by the area.", "stopped-early", `2π × ${n(R)} = ${n(way, 4)}`],
            [A * Math.PI * R * R, "You used the area of the circle that the center goes around. What counts is the length of its way.", "wrong-power", `π × ${n(R)}² = ${n(Math.PI * R * R)}`, `${n(A)} × ${n(Math.PI * R * R)} = ${n(A * Math.PI * R * R)}`],
          ],
          typed: { unit: `${unit}³`, hint: "Area × the way that the center of the cross section travels." },
          solution: [`The center of the cross section goes once around: 2π × ${n(R)} = ${n(way, 4)} ${unit}.`, `Volume = area × this way = ${n(A)} × ${n(way, 4)} = ${n(V)} ${unit}³.`],
          sense: `Cut the ring open and straighten it: a rod ${n(way)} ${unit} long, with ${n(A)} ${unit}² at every cut. It holds just as much.`,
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
            [TURN * inner * A, "The inner radius reaches only to the edge of the rectangle. Its center is half a thickness farther out.", "other-point", `${n(A)} × 2π × ${n(inner)} = ${n(TURN * inner * A)}`],
            [TURN * (inner + w) * A, "That is the way of the outer edge. The center of the rectangle travels less far.", "other-point", `${n(A)} × 2π × ${n(inner + w)} = ${n(TURN * (inner + w) * A)}`],
            [mid * A, "Once around is 2π × the radius, not one radius.", "turns-not-radians", `${n(A)} × ${n(mid)} = ${n(mid * A)}`],
            [A, "That is the area of the cross section. It still has to go once around.", "stopped-early", `${n(w)} × ${n(h)} = ${n(A)}`],
          ],
          typed: { unit: `${unit}³`, hint: "How far from the axis is the center of the rectangle?" },
          solution: [`The area of the cross section is ${n(w)} × ${n(h)} = ${n(A)} ${unit}².`, `Its center is in the middle of the thickness: ${n(inner)} + ${n(w)} / 2 = ${n(mid)} ${unit} from the axis.`, `The center travels 2π × ${n(mid)} = ${n(TURN * mid, 4)} ${unit}.`, `Volume = ${n(A)} × ${n(TURN * mid, 4)} = ${n(V)} ${unit}³.`],
          sense: `The other way: a full cylinder of radius ${n(inner + w)} minus one of radius ${n(inner)} gives the same.`,
          proof: () => Math.PI * ((inner + w) ** 2 - inner ** 2) * h,
        });
      }
      if (r.chance(0.55)) {
        const b = r.pick([0.6, 0.9, 1.2, 1.5, 3]), h = r.pick([0.4, 0.5, 0.8, 1, 1.5, 2]), inner = r.pick([1, 1.5, 2, 3, 4, 5]), out = r.chance(0.5), A = (b * h) / 2, d = inner + (out ? b / 3 : (2 * b) / 3), V = A * TURN * d, half = A * TURN * (inner + b / 2);
        return either(r, {
          question: `A round wall of earth is built around a pond. Its cross section is a triangle with a right angle, ${n(b)} m wide at the ground and ${n(h)} m high. The upright side is on the ${out ? "inside, toward the pond" : "outside, away from the pond"}. The inner edge is ${n(inner)} m from the middle of the pond. How much earth is in the wall?`,
          right: { value: V, why: `A triangle balances a third of the way from the upright side. That is ${n(d)} m from the middle of the pond. So the volume is ${n(A)} × 2π × ${n(d)} = ${n(V)} m³.` },
          wrong: [
            [half, "You put the center of the triangle in the middle of its width. More of it is near the upright side, so it is only a third of the way from there.", "middle-is-center", `${n(inner)} + ${n(b / 2)} = ${n(inner + b / 2)} m`, `${n(A)} × 2π × ${n(inner + b / 2)} = ${n(half)} m³`],
            [2 * V, "That is a wall with a rectangle for a cross section. A triangle has half that area.", "other-shape", `${n(b)} × ${n(h)} × 2π × ${n(d)} = ${n(2 * V)} m³`],
            [A * TURN * inner, "The inner edge is where the triangle begins. Its center is farther out.", "other-point", `${n(A)} × 2π × ${n(inner)} = ${n(A * TURN * inner)} m³`],
            [A * d, "Once around is 2π × the radius, not one radius.", "turns-not-radians", `${n(A)} × ${n(d)} = ${n(A * d)} m³`],
          ],
          typed: { unit: "m³", hint: "Where does a triangle balance? Start at its upright side." },
          solution: [`The area of the triangle is ½ × ${n(b)} × ${n(h)} = ${n(A)} m².`, `It balances one third of its width from the upright side, so ${out ? `${n(b / 3)}` : `${n(b)} − ${n(b / 3)} = ${n((2 * b) / 3)}`} m from the inner edge.`, `From the middle of the pond that is ${n(inner)} + ${n(d - inner)} = ${n(d)} m.`, `Volume = ${n(A)} × 2π × ${n(d)} = ${n(V)} m³.`],
          sense: `Turned around, with the upright side on the ${out ? "outside" : "inside"}, the same wall would need ${out ? "more" : "less"} earth, because more of it would lie farther ${out ? "out" : "in"}.`,
          // Another way: cut the wall into thin upright shells and add them up.
          proof: () => area((x) => TURN * (inner + x) * h * (out ? 1 - x / b : x / b), 0, b),
        });
      }
      const a = r.pick([1.5, 2, 2.5, 3, 4]), R = r.pick([4, 5, 6, 8, 10, 12]), S = TURN * a * TURN * R, thing = r.pick(["A doughnut gets icing all around", "A wooden ring gets a coat of paint", "A ring cake is covered with chocolate all around", "A ring of clay gets a glaze all around"]);
      if (R < a * 1.8) return null;
      return either(r, {
        question: `${thing}. A cut through the ring is a circle of radius ${n(a)} cm, and the middle of this circle is ${R} cm from the axis. How large is the surface that has to be covered?`,
        right: { value: S, why: `The edge of the circle is 2π × ${n(a)} = ${n(TURN * a, 4)} cm long, and its center travels 2π × ${R} = ${n(TURN * R, 4)} cm. The product is ${n(S)} cm².` },
        wrong: [
          [Math.PI * a * a * TURN * R, "That is the volume, in cubic centimeters. For the surface take the length of the edge, not the area inside.", "stopped-early", `π × ${n(a)}² × 2π × ${R} = ${n(Math.PI * a * a * TURN * R)}`],
          [a * TURN * R, "Once around the circle is 2π × its radius, not one radius.", "turns-not-radians", `${n(a)} × 2π × ${R} = ${n(a * TURN * R)} cm²`],
          [S / 2, "You covered only half of the way around. But the whole edge of the circle needs a cover, on the inside of the ring too.", "one-part-only", `π × ${n(a)} × 2π × ${R} = ${n(S / 2)} cm²`],
          [TURN * a * TURN * (R + a), "The outer edge travels farther than the center does. On average the edge of the circle is as far out as its center.", "other-point", `${n(TURN * a, 4)} × 2π × ${n(R + a)} = ${n(TURN * a * TURN * (R + a))} cm²`],
        ],
        typed: { unit: "cm²", hint: "The rule for volumes works for surfaces as well. Take the length once around the slice in place of its area." },
        solution: ["A bent line sweeps out a surface in the same way as an area sweeps out a volume: length × way of the center.", `The line here is the edge of the circle: 2π × ${n(a)} = ${n(TURN * a, 4)} cm.`, `Its center is the center of the circle. It travels 2π × ${R} = ${n(TURN * R, 4)} cm.`, `Surface = ${n(TURN * a, 4)} × ${n(TURN * R, 4)} = ${n(S)} cm².`],
        sense: `Straighten the ring, and it is a rod ${n(TURN * R, 4)} cm long. Its skin has just this area.`,
        proof: () => { let sum = 0; for (let i = 0; i < 2000; i++) { const q = (TURN * (i + 0.5)) / 2000; sum += (TURN * a) / 2000 * TURN * (R + a * Math.cos(q)); } return sum; },
      });
    },
  },
  {
    id: "move-axis", name: "Moving the axis",
    spot: "You know the moment of inertia about the center of mass, or about some axis, and want it about another axis parallel to it.",
    teach: [
      "Hold a full bottle upright at arm's length and turn around once, with its label always toward you. Two things happen at once. The bottle as a whole goes around a wide circle. And it also turns once about itself, for its label has faced every wall of the room in turn.",
      "Each of the two costs something. For the wide circle, take the whole mass at the distance d of its center: M d². For the turning about itself, take I₀, the moment of inertia about its own center. Together I = I₀ + M d².",
      "In numbers: a 2 kg disc with I₀ = 0.01 kg·m² at the end of a light arm of 0.5 m has 0.01 + 2 × 0.25 = 0.51. With such a long arm the I₀ hardly matters. With a short one it does.",
      "The rule always starts at the center of mass, where the moment of inertia is smallest. If you know it about another axis, first go down to the center by taking M d² away. Then go up to the new axis.",
    ],
    see: {
      demo: { plot: "axisinertia" },
      guess: "Leave the stick at 3 kg and 1.2 m. Read the extra for an axis 0.3 m from the middle. Then guess the extra at 0.6 m, twice as far: twice as much?",
      saw: "It goes from 0.27 to 1.08 kg·m², four times as much, because the distance counts squared. The 0.36 kg·m² about the middle are there all the time. So the whole goes from 0.63 to 1.44.",
    },
    plan: [
      "Mark the center of mass, and the axis you want.",
      "Find I₀ about the center. If you only know another axis, take its M d² away first.",
      "Measure d from the center of mass to the new axis.",
      "I = I₀ + M d². It can never be less than I₀.",
    ],
    say: {
      ask: "Why is a stick four times as hard to swing by its end as to twirl by its middle?",
      points: ["About the end most of the mass is farther from the axis", "The center itself now goes around a circle of half the length", "That adds M × (half the length) squared", "It is three times as much as the I₀ of the stick, and with I₀ it makes four"],
      model: "Around the middle no part is farther from the axis than half the length. Around the end the whole stick swings, and its center goes around a circle of half the length. That adds M times that distance squared, which is three times what the stick has about its middle. Together with the turning about itself it makes four times.",
    },
    step: "Moving the axis",
    before: { lesson: "rotation", what: "what a moment of inertia is, and why it counts the distance squared" },
    make: (r, level): Made | null => {
      const U = "kg·m²";
      if (level === 1) {
        const [thing, I0, M, d, where] = r.pick([
          ["A wooden door", r.pick([1.2, 1.4, 1.6]), r.pick([20, 25, 30]), r.pick([0.4, 0.45]), "the line of its hinges"], ["A bicycle wheel", r.pick([0.08, 0.1, 0.12]), r.pick([1.2, 1.4, 1.5]), r.pick([0.29, 0.3, 0.31]), "a hook in the garage that holds it by the rim"], ["A baseball bat", r.pick([0.04, 0.045, 0.05]), r.pick([0.9, 1]), r.pick([0.4, 0.5, 0.55]), "an axis through the hands at its thin end"],
          ["A swinging inn sign", r.pick([0.3, 0.4, 0.5]), r.pick([8, 10, 12]), r.pick([0.3, 0.4, 0.5]), "the rod it hangs from"], ["A wall clock", r.pick([0.02, 0.03]), r.pick([1.5, 2, 2.5]), r.pick([0.1, 0.12, 0.15]), "the nail it swings from"],
        ] as const), extra = M * d * d, I = I0 + extra;
        return either(r, {
          question: `${thing} of ${n(M)} kg has a moment of inertia of ${n(I0)} ${U} about an axis through its center of mass. What is its moment of inertia about ${where}? The two axes are parallel, ${n(d)} m apart.`,
          right: { value: I, why: `I = I₀ + M d² = ${n(I0)} + ${n(M)} × ${n(d)}² = ${n(I)} ${U}.` },
          wrong: [
            [extra, "That is the share of the wide circle alone. The thing also turns about itself.", "one-part-only", `${n(M)} × ${n(d)}² = ${n(extra)}`],
            [I0 + M * d, "The distance counts squared.", "wrong-power", `${n(I0)} + ${n(M)} × ${n(d)} = ${n(I0 + M * d)}`],
            [I0, "The mass is the same, but now most of it is farther from the axis.", "one-part-only", `As before: ${n(I0)}`],
            [Math.abs(extra - I0), "The two belong together with a plus. Both the wide circle and the turning about itself cost something.", "upside-down", `${n(Math.max(extra, I0))} − ${n(Math.min(extra, I0))} = ${n(Math.abs(extra - I0))}`],
          ],
          typed: { unit: U, hint: "The center goes around a circle of radius d, and the thing also turns about its center." },
          solution: [`The center of mass goes around a circle of radius ${n(d)} m. That counts M d² = ${n(M)} × ${n(d)}² = ${n(extra)} ${U}.`, `The thing turns once about its own center in every round as well. That is I₀ = ${n(I0)}.`, `Together ${plusAll([I0, extra])} ${U}.`],
          sense: `It is more than ${n(I0)}, as it has to be: no parallel axis is easier than the one through the center.`,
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
          question: `${thing} of ${n(M)} kg, ${size}, ${where}.${!stick && d ? ` Its center is ${n(d)} m from the axis.` : ""} What is its moment of inertia about this axis?`,
          right: { value: I, why: `About its center the ${name} has ${factor} = ${n(I0)}. The axis is ${n(D)} m away, which adds ${n(M)} × ${n(D)}² = ${n(extra)}. Together ${n(I)} ${U}.` },
          wrong: [
            [I0, `That is the value about its own center. The axis is ${n(D)} m away from it.`, "stopped-early", `${factor} = ${n(I0)}`],
            [extra, `The ${name} was treated as if all of it sat at its center. It also turns about itself.`, "one-part-only", `${n(M)} × ${n(D)}² = ${n(extra)}`],
            stick ? [(M * R * R) / 3 + extra, "The rule starts at the center of mass. You started with the value about the end.", "not-through-center", `M D²/3 = ${n((M * R * R) / 3)}`, plusAll([(M * R * R) / 3, extra])]
              : [(c === 1 ? 0.5 : 1) * M * R * R + extra, `${c === 1 ? "½ M R² belongs to a full disc. In a ring all of the mass is at the rim." : "M R² belongs to a thin ring. In a disc much of the mass is closer to the middle."}`, "other-shape", `${c === 1 ? "½ " : ""}M R² = ${n((c === 1 ? 0.5 : 1) * M * R * R)}`, plusAll([(c === 1 ? 0.5 : 1) * M * R * R, extra])],
            [I0 + M * D, "The distance to the new axis counts squared.", "wrong-power", `${n(I0)} + ${n(M)} × ${n(D)} = ${n(I0 + M * D)}`],
          ],
          typed: { unit: U, hint: `First its value about its own center, then the step to the new axis. How far is the ${stick ? "pin from the middle" : "axis from the center"}?` },
          solution: [`About its center of mass: ${factor} = ${stick ? `${n(M)} × ${n(R)}² / 12` : `${c === 1 ? "" : "½ × "}${n(M)} × ${n(R)}²`} = ${n(I0)} ${U}.`, stick ? `The pin is ${n(R / 4)} m from the end, and the middle ${n(R / 2)} m. So the axis is ${n(D)} m from the center.` : `The axis is ${n(D)} m from the center${d ? "" : ", for it is at the rim"}.`, `Moving the axis adds M d² = ${n(M)} × ${n(D)}² = ${n(extra)}.`, `Together ${plusAll([I0, extra])} ${U}.`],
          sense: `That is ${n(I / I0)} times as much as about its own center.`,
          proof: () => (stick ? strip(M, -R / 4, (3 * R) / 4, 2000).reduce((sum, [m, x]) => sum + m * x * x, 0) : turned(M, inner * R, R, D)),
        });
      }
      if (r.chance(0.5)) {
        const [thing, masses] = r.pick([["crowbar", [2, 3, 4]], ["walking stick", [0.3, 0.4, 0.5]], ["paddle", [0.8, 1, 1.2]], ["spade", [1.5, 1.8, 2]]] as const), M = r.pick(masses), d1 = r.pick([0.1, 0.15, 0.2, 0.3, 0.4]), d2 = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), I0 = round(M * r.pick([0.06, 0.07, 0.08, 0.1]), 3), I1 = round(I0 + M * d1 * d1, 5), I2 = I0 + M * d2 * d2;
        if (Math.abs(d1 - d2) < 0.05) return null;
        return either(r, {
          question: `A ${thing} of ${n(M)} kg swings about a nail that is ${n(d1)} m from its center of mass. Its moment of inertia about this nail is ${n(I1)} ${U}. What is it about a parallel axis on the other side of the center, ${n(d2)} m from the center?`,
          right: { value: I2, why: `Go through the center: I₀ = ${n(I1)} − ${n(M)} × ${n(d1)}² = ${n(I0)}, and then ${n(I0)} + ${n(M)} × ${n(d2)}² = ${n(I2)} ${U}.` },
          wrong: [
            [I1 + M * d2 * d2, "You added to the value about the nail. The rule starts only at the center of mass.", "not-through-center", `${n(I1)} + ${n(M)} × ${n(d2)}² = ${n(I1 + M * d2 * d2)}`],
            [I1 + M * (d1 + d2) ** 2, "You went straight from the nail to the new axis. The rule holds only from the center of mass, where the sum of m x is zero.", "not-through-center", `${n(d1)} + ${n(d2)} = ${n(d1 + d2)} m`, `${n(I1)} + ${n(M)} × ${n(d1 + d2)}² = ${n(I1 + M * (d1 + d2) ** 2)}`],
            [I0, "That is the value about the center of mass. The new axis is not there.", "stopped-early", `${n(I1)} − ${n(M)} × ${n(d1)}² = ${n(I0)}`],
          ],
          typed: { unit: U, hint: "At which axis does the rule start? First go there from the nail." },
          solution: ["The rule I = I₀ + M d² starts at the center of mass. So first go down to it.", `About the nail: ${n(I1)} = I₀ + ${n(M)} × ${n(d1)}², so I₀ = ${n(I1)} − ${n(M * d1 * d1)} = ${n(I0)} ${U}.`, `Then up to the new axis: ${n(M)} × ${n(d2)}² = ${n(M * d2 * d2)}.`, `Together ${plusAll([I0, M * d2 * d2])} ${U}.`],
          sense: `The new axis is ${d2 > d1 ? "farther from the center than the nail, so it must be harder" : "closer to the center than the nail, so it must be easier"} to turn about. On which side it lies makes no difference.`,
          proof: () => { const size = solve((k) => turned(M, k, k, d1) - I1, 0, 2); return turned(M, size, size, d2); },
        });
      }
      const Mr = r.pick([0.2, 0.3, 0.4, 0.5]), L = r.pick([0.5, 0.6, 0.8, 1]), Md = r.pick([1, 1.5, 2, 3]), R = r.pick([0.08, 0.1, 0.12, 0.15]), I_rod = (Mr * L * L) / 3, own = 0.5 * Md * R * R, far = Md * (L + R) ** 2, I = I_rod + own + far;
      return either(r, {
        question: `The pendulum of a grandfather clock is a thin rod of ${n(Mr)} kg, ${n(L)} m long, with a solid disc of ${n(Md)} kg and radius ${n(R)} m below it. The rim of the disc touches the end of the rod, and the disc swings in its own plane. What is the moment of inertia about the upper end of the rod?`,
        right: { value: I, why: `Rod about its end: ${n(I_rod)}. Disc: ½ M R² + M d² with d = ${n(L)} + ${n(R)} = ${n(L + R)} m, so ${n(own)} + ${n(far)}. Together ${n(I)} ${U}.` },
        wrong: [
          [I_rod + own + Md * L * L, `The center of the disc is not at the end of the rod. It is one radius farther down, at ${n(L + R)} m.`, "other-point", `${n(I_rod)} + ${n(own)} + ${n(Md)} × ${n(L)}² = ${n(I_rod + own + Md * L * L)}`],
          [I_rod + own, "You took the disc about its own center. But it swings around at the end of a long rod.", "one-part-only", plusAll([I_rod, own])],
          [I_rod + own + Md * (L + 2 * R) ** 2, "The center of the disc is one radius below the rod. You went down by its whole width.", "other-point", `d = ${n(L)} + 2 × ${n(R)} = ${n(L + 2 * R)} m`, `${n(I_rod)} + ${n(own)} + ${n(Md)} × ${n(L + 2 * R)}² = ${n(I_rod + own + Md * (L + 2 * R) ** 2)}`],
          [I_rod + own + Md * (L + R), "The distance counts squared.", "wrong-power", `${n(I_rod)} + ${n(own)} + ${n(Md)} × ${n(L + R)} = ${n(I_rod + own + Md * (L + R))}`],
        ],
        typed: { unit: U, hint: "Two parts, one axis. For the disc: how far is its center from the upper end of the rod?" },
        solution: [`Rod about its own end: M D²/3 = ${n(Mr)} × ${n(L)}² / 3 = ${n(I_rod)} ${U}.`, `Disc about its own center: ½ M R² = ½ × ${n(Md)} × ${n(R)}² = ${n(own)} ${U}.`, `The center of the disc is ${n(L)} + ${n(R)} = ${n(L + R)} m from the axis. That adds ${n(Md)} × ${n(L + R)}² = ${n(far)}.`, `Moments of inertia about the same axis add up: ${plusAll([I_rod, own, far])} ${U}.`],
        sense: `Nearly all of it is M d² of the disc. That is why a clock pendulum behaves almost like a single point at the end of a string.`,
        proof: () => strip(Mr, 0, L, 2000).reduce((sum, [m, x]) => sum + m * x * x, 0) + turned(Md, 0, R, L + R),
      });
    },
  },
  {
    id: "known-shapes", name: "Known shapes, put together",
    spot: "A ring, a coin, a plate or a cylinder turns about an axis through its middle: like a wheel, across its face, or end over end.",
    teach: [
      "Start from one picture: where is the mass, as seen along the axis? If you look at a hoop along its axle, all of it is at the distance R, so I = M R². A disc has mass at all distances from 0 to R, and the average of r² is half of R². So ½ M R².",
      "Now a trick for everything flat. Lay a coin on squared paper with its middle at the crossing. A crumb at x and y has the distance squared x² + y² from the upright axis. For turning about the line along the paper only y² counts, and for the line up the paper only x². So the two flat lines share what the upright axis has. For a round coin the shares are equal: ¼ M R² each.",
      "For a plate with the sides a and b, one line gives M a²/12 and the other M b²/12, and flat on the table it has the sum of the two.",
      "Thick things are stacks of flat ones. Turned like a wheel, every coin of a stack does the same, and nothing changes. Turned end over end, each coin also goes around at its own distance z from the middle, and that adds the stick part, M D²/12: I = M (R²/4 + D²/12).",
    ],
    see: {
      demo: { plot: "axisinertia" },
      guess: "Moments of inertia about one axis add up. Test it: a stick of 4 kg, 1.2 m long, is two sticks of 2 kg, 0.6 m long, end to end. Set the graph to such a half, with the axis 0.3 m from its middle, and double what you read. Will it be the same as for the long stick about its middle?",
      saw: "The half stick has 0.06 about its own middle, and 0.18 more for the move, 0.24 together. Twice that is 0.48. Now set 4 kg and 1.2 m: it shows 0.48 about the middle. The whole is the sum of its parts.",
    },
    plan: [
      "Name the shape and the axis: like a wheel, across the face, or end over end?",
      "Find the flat value: ring M R², disc ½ M R², stick M D²/12.",
      "Flat thing across its face: the upright value is the sum of the two flat ones.",
      "Stack turned end over end: the flat share, plus M D²/12 for the length.",
      "Test it: squash the thing flat or make it very thin, and see whether a known value comes out.",
    ],
    say: {
      ask: "Why is a hoop easier to spin on its edge than to turn like a wheel?",
      points: ["Turned like a wheel, every piece is at the distance R", "On its edge, the pieces near the axis are close to it", "Only the pieces out at the sides are still at R", "On average the square of the distance is half as large"],
      model: "Turned like a wheel, every bit of the hoop is as far from the axis as possible. When it spins on its edge, the axis runs through the top and the bottom of the hoop. The parts near there hardly move at all, and only the two sides are still far out. On average it comes to half, so it is half as hard.",
    },
    step: "A shortcut for flat things",
    make: (r, level): Made | null => {
      const U = "kg·m²";
      if (level === 1) {
        const [thing, c, M, R] = r.pick([["A thin hoop", 1, r.pick([0.5, 0.8, 1, 1.5, 2]), r.pick([0.3, 0.4, 0.5])], ["A bicycle rim without tire and spokes", 1, r.pick([0.6, 0.8, 1]), r.pick([0.3, 0.32])], ["A flat round tray", 0.5, r.pick([0.5, 0.6, 0.8, 1]), r.pick([0.15, 0.2, 0.25])], ["A solid round table top", 0.5, r.pick([8, 10, 12, 15]), r.pick([0.4, 0.5, 0.6])], ["A flat stone disc", 0.5, r.pick([2, 3, 4, 5, 6]), r.pick([0.1, 0.15, 0.2])]] as const);
        const across = r.chance(0.65), wheel = c * M * R * R, I = across ? wheel / 2 : wheel, other = across ? wheel : wheel / 2, f = (x: number) => ({ 1: "", 0.5: "½ ", 0.25: "¼ " })[x] ?? "";
        return either(r, {
          question: `${thing} has a mass of ${n(M)} kg and a radius of ${n(R)} m. It turns ${across ? "about a line straight across its middle, like a coin spun on a table" : "about its middle like a wheel"}. What is its moment of inertia?`,
          right: { value: I, why: across ? `Like a wheel it has ${f(c)}M R² = ${n(wheel)}. Two lines across share this equally, so each has ${n(I)} ${U}.` : `${c === 1 ? "All of the mass is at the distance R" : "The average of r² over a disc is half of R²"}: ${f(c)}M R² = ${n(I)} ${U}.` },
          wrong: [
            [other, across ? "That is for turning like a wheel. Spun on its edge, much of it is close to the axis." : "That is for spinning on its edge, about a line across. Like a wheel, more of it is far from the axis.", "other-shape", `${f(across ? c : c / 2)}M R² = ${n(other)}`],
            [across ? (c === 1 ? I / 2 : I * 2) : c === 1 ? wheel / 2 : wheel * 2, c === 1 ? "That is the factor of a full disc. Here all of the mass is at the rim." : "That is the factor of a thin ring. A full disc has much of its mass closer in.", "other-shape", `${f((c === 1 ? 0.5 : 1) * (across ? 0.5 : 1))}M R² = ${n(across ? (c === 1 ? I / 2 : I * 2) : c === 1 ? wheel / 2 : wheel * 2)}`],
            [(M * R * R) / 12, "The factor 1/12 belongs to a thin stick, and there it goes with the length. This is a round thing.", "other-shape", `M R²/12 = ${n((M * R * R) / 12)}`],
            [I / R, "The radius counts squared.", "wrong-power", `${f(across ? c / 2 : c)}× ${n(M)} × ${n(R)} = ${n(I / R)}`.replace(/^× /, "")],
          ],
          typed: { unit: U, hint: across ? "First the value for turning like a wheel. Two lines across the face share it." : "How far from the axis is the mass?" },
          solution: across ? [`Turned like a wheel it has ${f(c)}M R² = ${c === 1 ? "" : "½ × "}${n(M)} × ${n(R)}² = ${n(wheel)} ${U}.`, "It is flat, so this is the sum of the values for two lines across its face at a right angle.", `The thing is round, so both lines have the same: ${n(wheel)} / 2 = ${n(I)} ${U}.`] : [c === 1 ? "Every piece is at the distance R from the axis, so each counts m R²." : "The mass lies at all distances from 0 to R, and the average of r² is half of R².", `I = ${f(c)}M R² = ${c === 1 ? "" : "½ × "}${n(M)} × ${n(R)}² = ${n(I)} ${U}.`],
          sense: across ? "Easier than like a wheel, for the pieces near the line across hardly move." : "No piece is farther out than R, so it can never be more than M R².",
          proof: () => { if (!across) return turned(M, c === 1 ? R : 0, R, 0); let sum = 0, all = 0; for (let i = 0; i < 200; i++) { const q = c === 1 ? R : (R * (i + 0.5)) / 200, share = c === 1 ? 1 : q; for (let k = 0; k < 60; k++) { sum += share * (q * Math.sin((TURN * (k + 0.5)) / 60)) ** 2; all += share; } } return (M * sum) / all; },
        });
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const [thing, M, a, b] = r.pick([["A door", r.pick([20, 24, 30]), r.pick([0.8, 0.9]), r.pick([2, 2.1])], ["A book", r.pick([0.6, 0.9, 1.2]), r.pick([0.15, 0.16, 0.2]), r.pick([0.24, 0.25, 0.3])], ["A table top", r.pick([12, 15, 18, 24]), r.pick([0.6, 0.8]), r.pick([1.2, 1.5, 1.6])], ["A paving slab", r.pick([24, 30, 36]), r.pick([0.4, 0.5]), r.pick([0.6, 0.8, 1])], ["A brick", r.pick([3, 3.6]), 0.12, r.pick([0.24, 0.25])]] as const), I = (M * (a * a + b * b)) / 12;
          return either(r, {
            question: `${thing} of ${n(M)} kg is ${n(a)} m wide and ${n(b)} m long. It lies flat on smooth ice and is spun about an upright axis through its middle. What is its moment of inertia?`,
            right: { value: I, why: `Both sides count: ${n(M)} × (${n(a)}² + ${n(b)}²) / 12 = ${n(I)} ${U}.` },
            wrong: [
              [(M * b * b) / 12, "That is a thin stick of the same length. The width matters as well.", "one-part-only", `${n(M)} × ${n(b)}² / 12 = ${n((M * b * b) / 12)}`],
              [(M * (a * a + b * b)) / 3, "The factor 1/3 belongs to an axis at the edge. Here the axis goes through the middle.", "other-shape", `${n(M)} × (${n(a)}² + ${n(b)}²) / 3 = ${n((M * (a * a + b * b)) / 3)}`],
              [(M * (a + b)) / 12, "The sides count squared.", "wrong-power", `${n(M)} × (${n(a)} + ${n(b)}) / 12 = ${n((M * (a + b)) / 12)}`],
              [(M * a * a) / 12, "You counted only the width. The length reaches farther out and matters even more.", "one-part-only", `${n(M)} × ${n(a)}² / 12 = ${n((M * a * a) / 12)}`],
            ],
            typed: { unit: U, hint: "For a flat thing the upright axis has the sum of the two lines across its face. What does each of them have?" },
            solution: ["Look at the two middle lines that run across the face.", `Turned about the long one, it is only a wide stick of ${n(a)} m: M a²/12 = ${n((M * a * a) / 12)} ${U}.`, `Turned about the short one, it is a stick of ${n(b)} m: M b²/12 = ${n((M * b * b) / 12)} ${U}.`, `The upright axis has the sum of the two: ${n(I)} ${U}. How thick the thing is makes no difference.`],
            sense: "Make it very narrow in your mind, and the formula of the thin stick must come out. It does.",
            proof: () => { let sum = 0; for (let i = 0; i < 60; i++) for (let k = 0; k < 60; k++) sum += ((a * (i + 0.5)) / 60 - a / 2) ** 2 + ((b * (k + 0.5)) / 60 - b / 2) ** 2; return (M * sum) / 3600; },
          });
        }
        // The mass is that of real steel, 7,850 kg for every cubic meter.
        const R = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), a = round(R * r.pick([0.4, 0.5, 0.6, 0.7, 0.8]), 2), M = round(7850 * Math.PI * (R * R - a * a) * r.pick([0.005, 0.01, 0.02]), 2), I = 0.5 * M * (a * a + R * R);
        return either(r, {
          question: `A flat ring is cut from a steel plate. Its outer radius is ${n(R)} m, the hole has a radius of ${n(a)} m, and the mass of the ring is ${n(M)} kg. It turns like a wheel. What is its moment of inertia?`,
          right: { value: I, why: `The values of r² run evenly from ${n(a * a)} to ${n(R * R)}, so their average is ${n((a * a + R * R) / 2)}. Times ${n(M)} kg that is ${n(I)} ${U}.` },
          wrong: [
            [0.5 * M * (R * R - a * a), "It is a plus. The hole takes away mass, but that is already in the mass of the ring. What is left lies farther out than in a full disc.", "upside-down", `½ × ${n(M)} × (${n(R)}² − ${n(a)}²) = ${n(0.5 * M * (R * R - a * a))}`],
            [0.5 * M * R * R, "That would be a full disc of the same mass. Here nothing is close to the middle, so it must be more.", "other-shape", `½ × ${n(M)} × ${n(R)}² = ${n(0.5 * M * R * R)}`],
            [M * R * R, "That would be a thin hoop with everything at the rim. Here some of it is closer in.", "other-shape", `${n(M)} × ${n(R)}² = ${n(M * R * R)}`],
          ],
          typed: { unit: U, hint: "Which values does r² take from the hole to the rim? They are spread evenly." },
          solution: [`Every piece is between ${n(a)} and ${n(R)} m from the axis.`, `Equal areas have equal steps of r². So r² runs evenly from ${n(a)}² = ${n(a * a)} to ${n(R)}² = ${n(R * R)}.`, `The average of evenly spread values is the middle one: ½ × (${n(a * a)} + ${n(R * R)}) = ${n((a * a + R * R) / 2)} m².`, `I = ${n(M)} × ${n((a * a + R * R) / 2)} = ${n(I)} ${U}.`],
          sense: `It lies between a full disc, ${n(0.5 * M * R * R)}, and a thin hoop, ${n(M * R * R)}.`,
          proof: () => turned(M, a, R, 0),
        });
      }
      // The masses come from the size, with 700 kg of wood, 7,850 kg of steel and 2,600 kg of stone in a cubic meter.
      const [thing, share, heavy, R, D] = r.pick([["A solid tree trunk", 0.25, 700, r.pick([0.08, 0.1, 0.12, 0.15, 0.2]), r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5])], ["A thin steel pipe", 0.5, 7850 * r.pick([0.002, 0.003]), r.pick([0.05, 0.08, 0.1, 0.15]), r.pick([0.4, 0.5, 0.6, 0.8, 1])], ["A solid stone column", 0.25, 2600, r.pick([0.08, 0.1, 0.12, 0.15]), r.pick([0.4, 0.5, 0.6, 0.8, 1])], ["An empty barrel without lids", 0.5, 700 * 0.02, r.pick([0.25, 0.3]), r.pick([0.8, 0.9])]] as const);
      const M = round(heavy * (share === 0.25 ? Math.PI * R * R : TURN * R) * D, 2);
      const end = r.chance(0.35), flat = M * share * R * R, stick = (M * D * D) / 12, move = end ? (M * D * D) / 4 : 0, I = flat + stick + move, full = share === 0.25;
      return either(r, {
        question: `${thing} has a mass of ${n(M)} kg, a radius of ${n(R)} m and a length of ${n(D)} m. What is its moment of inertia when it turns end over end about a line across ${end ? "one of its ends" : "its middle"}?`,
        right: { value: I, why: `${full ? "Like a coin on its edge" : "Like a hoop on its edge"}: ${full ? "¼" : "½"} M R² = ${n(flat)}. For the length M D²/12 = ${n(stick)}.${end ? ` For the axis at the end M (D/2)² = ${n(move)} more.` : ""} Together ${n(I)} ${U}.` },
        wrong: [
          ...(end ? [[flat + stick, "That is about its middle. The axis at the end is half a length away, and that adds M (D/2)².", "stopped-early", plusAll([flat, stick])] as Draft["wrong"][number]] : [[flat + (M * D * D) / 3, "M D²/3 belongs to a stick that turns about its end. Here the axis goes through the middle.", "other-shape", plusAll([flat, (M * D * D) / 3])] as Draft["wrong"][number]]),
          [2 * flat, `That is for turning about its long axis, like a rolling log. End over end is another matter.`, "other-shape", `${full ? "½ " : ""}M R² = ${n(2 * flat)}`],
          [stick + move, "That is for a thin stick. This one is thick, and every slice of it also turns about its own line across.", "one-part-only", `${end ? "M D²/3" : "M D²/12"} = ${n(stick + move)}`],
          [M * (full ? 0.5 : 0.25) * R * R + stick + move, full ? "½ M R² belongs to a hoop on its edge. The slices here are full, so it is ¼ M R²." : "¼ M R² belongs to a full coin on its edge. The slices here are hoops, so it is ½ M R².", "other-shape", plusAll([M * (full ? 0.5 : 0.25) * R * R, stick + move])],
        ],
        typed: { unit: U, hint: `See it as a stack of thin ${full ? "coins" : "hoops"}. Each one turns about its own line across, and also goes around at its own distance.` },
        solution: [`See it as a stack of thin ${full ? "coins" : "hoops"}. About a line across its own middle each one has ${full ? "¼" : "½"} m R². Together ${n(flat)} ${U}.`, `Each one is also some distance z from the middle of the stack, which adds m z². The average of z² is D²/12, as for a thin stick: ${n(stick)} ${U}.`, ...(end ? [`Now move the axis from the middle to the end, by ${n(D / 2)} m: ${n(M)} × ${n(D / 2)}² = ${n(move)} ${U} more.`] : []), `Together ${plusAll(end ? [flat, stick, move] : [flat, stick])} ${U}.`],
        sense: "Two tests: make it very thin, and only the stick is left. Squash it flat, and only the edge-on slice is left.",
        proof: () => { let sum = 0; for (let i = 0; i < 300; i++) { const z = (D * (i + 0.5)) / 300 - (end ? 0 : D / 2); sum += z * z; } let y2 = 0, all = 0; for (let i = 0; i < 100; i++) { const q = full ? (R * (i + 0.5)) / 100 : R, w = full ? q : 1; for (let k = 0; k < 40; k++) { y2 += w * (q * Math.sin((TURN * (k + 0.5)) / 40)) ** 2; all += w; } } return M * (sum / 300 + y2 / all); },
      });
    },
  },
  {
    id: "rolling", name: "Rolling: two kinds of energy",
    spot: "Something round rolls without slipping: down a ramp, up a ramp, in a race. The question is about its speed, a height, or how its energy is shared.",
    teach: [
      "Give a child 10 dollars to spend on ice cream and on rides, with one rule: for every dollar on ice cream, half a dollar must go to rides. Then ice cream gets two thirds of the money and rides one third. A rolling disc is under such a rule. It cannot move forward without turning, and the turning always costs half as much as the moving.",
      "Where does the rule come from? In one turn it rolls ahead by its own edge, so v = R ω. With I = c M R² the energy of turning is ½ c M R² ω², and that is c × ½ M v². The factor c is 1 for a ring, ½ for a disc and 2/5 for a ball.",
      "So the whole energy is ½ M v² × (1 + c). On a ramp it comes from the height, M g h. Set the two equal. The mass is on both sides and drops out, and the radius has gone already: v² = 2 g h / (1 + c).",
      "A block that slides without rubbing would have v² = 2 g h. Whatever rolls is slower than that. A ball reaches 85 percent of the block's speed, a disc 82 percent and a ring 71 percent.",
    ],
    see: {
      demo: { widget: "race" },
      guess: "The ring puts half of its energy into turning, the ball only two sevenths. The ball takes about 2.7 seconds for this ramp. How long will the ring take: twice as long, half as long again, or only a little longer? Guess, then start the race.",
      saw: "The ball needs 2.66 s, the disc 2.75 s and the ring 3.18 s. That is only a fifth longer than the ball. The energy sets the square of the speed, so the difference shrinks when you take the root: √(2 / 1.4) = 1.2.",
    },
    plan: [
      "Name the shape and its factor c: ring 1, disc ½, ball 2/5.",
      "Write both energies: ½ M v² for moving and c × ½ M v² for turning, together ½ M v² (1 + c).",
      "Set this equal to M g h if the energy comes from a height or goes into one.",
      "Cancel the mass and solve.",
      "Check: slower than a sliding block, √(2 g h).",
    ],
    say: {
      ask: "Why does a full can of thick stew lose against a full can of clear broth?",
      points: ["The height gives each of them energy for its mass", "The stew must turn with its can, and that takes energy", "The broth hardly turns, so nearly all of its energy goes into moving", "Weight and size do not matter"],
      model: "Both get energy from the height in proportion to their mass, so the weight does not decide it. But the thick stew turns together with its can, and the turning takes a part of the energy. The clear broth stays nearly still inside while the can turns around it. So nearly all of its energy goes into moving forward, and it arrives first.",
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
            question: `A ${a[0]} of ${mass(a)} and a ${b[0]} of ${mass(b)} start together at the top of a long ramp and roll down without slipping. Which one arrives first?`,
            right: tie ? { text: "They arrive together", value: "tie", why: `Both have their mass spread in the same way, with c = ${kind(a)}. Weight and size do not matter.` } : { text: `The ${first[0]} (${mass(first)})`, value: first[0], why: `Its factor c is ${kind(first)}, and that of the other one is ${kind(last)}. So less of its energy goes into turning.` },
            wrong: tie
              ? [other(heavy, "It gets more energy from the height, but it also has more mass to get moving and turning. The two cancel."), other(heavy === a ? b : a, "It has less mass to get moving, but it also gets less energy from the height. The two cancel.")]
              : [other(last, `${last === heavy ? "Its larger weight" : "Being lighter"} does not help, for the mass cancels. What counts is that more of its mass is far from the axis.`), { text: "They arrive together", value: "tie", why: "That would be right if they slid without rubbing. But they also have to turn, and one of them needs more energy for that.", mistake: "forgot-turning" }],
            solution: ["For its mass each gets the same energy from the height, g h for every kilogram. So the weight drops out.", `This energy is shared between moving, which counts 1, and turning, which counts c. For the ${a[0]} c = ${kind(a)}, for the ${b[0]} c = ${kind(b)}.`, tie ? "The factors are equal, so the shares are equal too. They stay side by side." : `The smaller c leaves more for moving forward. So the ${first[0]} is faster all the way.`],
            sense: "The factors to remember: ball 0.4, disc 0.5, ring 1.",
            proof: () => { const [x, y] = [rollDown(a[1], 0.1, 1), rollDown(b[1], 0.3, 1)]; return Math.abs(x / y - 1) < 0.005 ? "tie" : x > y ? a[0] : b[0]; },
          };
        }
        if (r.chance(0.55)) {
          const v = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), slide = 0.5 * M * v * v, E = slide * (1 + c);
          return either(r, {
            question: `${name} with a mass of ${n(M)} kg rolls along a level floor at ${n(v)} m/s without slipping. It counts as a ${shape}. How large is its whole energy of motion?`,
            right: { value: E, why: `Moving: ½ × ${n(M)} × ${n(v)}² = ${n(slide)} J. Turning: ${c === 1 ? "just as much" : `${word} of that`}, ${n(slide * c)} J. Together ${n(E)} J.` },
            wrong: [
              [slide, "That is the energy of moving forward. It turns as well.", "forgot-turning", `½ × ${n(M)} × ${n(v)}² = ${n(slide)} J`],
              [slide * c, "That is the energy of turning alone. The moving forward belongs to it too.", "stopped-early", `${word} × ${n(slide)} = ${n(slide * c)} J`],
              [slide * (1 + oc), `You used the factor of a ${otherShape}. For a ${shape} it is ${word}.`, "other-shape", `${n(slide)} × (1 + ${otherWord}) = ${n(slide * (1 + oc))} J`],
              [M * v * v * (1 + c), "The ½ is missing. The energy of moving is ½ M v².", "upside-down", `${n(M)} × ${n(v)}² × (1 + ${word}) = ${n(M * v * v * (1 + c))} J`],
            ],
            typed: { unit: "J", hint: "Two kinds: ½ M v² for the moving, and c times as much for the turning." },
            solution: [`Energy of moving forward: ½ M v² = ½ × ${n(M)} × ${n(v)}² = ${n(slide)} J.`, `It rolls, so v = R ω, and ½ I ω² is c × ½ M v². For a ${shape} c = ${word}: ${n(slide * c)} J.`, `Together ${n(slide)} + ${n(slide * c)} = ${n(E)} J.`],
            sense: "The radius was not needed. A small one turns faster, and that just makes up for its smaller size.",
            // Another way: around the point that touches the floor, the whole thing only turns, at v / R.
            proof: () => { const k = Math.sqrt(c) * R; return (0.5 * turned(M, k, k, R) * v * v) / (R * R); },
          });
        }
        const E = (shape === "solid ball" ? 7 : shape === "solid disc" ? 3 : 2) * r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15]), turn = (E * c) / (1 + c);
        // Nobody rolls a ball faster than about 7 m/s over a floor.
        if ((2 * E) / (M * (1 + c)) > 50) return null;
        return either(r, {
          question: `${name} rolls over a level floor without slipping. It counts as a ${shape}, and its whole energy of motion is ${E} J. How much of that is energy of turning?`,
          right: { value: turn, why: `Moving counts 1 and turning counts ${word}. So the turning has ${word} out of ${n(1 + c)}: ${n(turn)} J.` },
          wrong: [
            [E * c, `The factor ${word} compares the turning with the moving part, not with the whole.`, "one-part-only", `${E} × ${word} = ${n(E * c)} J`],
            [E - turn, "That is the energy of moving forward. The question asks for the turning.", "stopped-early", `${E} / ${n(1 + c)} = ${n(E - turn)} J`],
            [(E * oc) / (1 + oc), `You used the factor of a ${otherShape}. For a ${shape} it is ${word}.`, "other-shape", `${E} × ${n(oc)} / ${n(1 + oc)} = ${n((E * oc) / (1 + oc))} J`],
            [0, "It rolls and does not slide, so it turns. That takes energy too.", "forgot-turning", "It only moves forward: 0 J"],
          ],
          typed: { unit: "J", hint: `If the moving part counts 1, the turning part counts c. For a ${shape} c = ${word}.` },
          solution: ["It rolls, so v = R ω, and the energy of turning is c times the energy of moving.", `For a ${shape} c = ${word}. So of every ${n(1 + c)} parts, 1 is moving and ${n(c)} is turning.`, `${E} × ${n(c)} / ${n(1 + c)} = ${n(turn)} J.`],
          sense: `${n(E - turn)} J are left for the moving, and ${n(turn)} is ${word === "1" ? "just as much" : `${word} of that`}.`,
          proof: () => { const v = solve((q) => 0.5 * M * q * q + 0.5 * c * M * R * R * (q / R) ** 2 - E, 0, 1000); return 0.5 * c * M * R * R * (v / R) ** 2; },
        });
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const h = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 3]), v2 = (2 * g * h) / (1 + c), v = Math.sqrt(v2);
          return either(r, {
            question: `${who} lets ${name.replace(/^A/, "a")} roll down a ramp from rest, without slipping. Its mass is ${n(M)} kg, and it counts as a ${shape}. The ramp drops by ${n(h)} m. How fast is it at the bottom?`,
            right: { value: v, why: `v² = 2 × 9.8 × ${n(h)} / (1 + ${word}) = ${n(v2)}, and the root is ${n(v)} m/s.` },
            wrong: [
              [Math.sqrt(2 * g * h), "That would be a block that slides without rubbing. Here a part of the energy goes into turning.", "forgot-turning", `√(2 × 9.8 × ${n(h)}) = ${n(Math.sqrt(2 * g * h))} m/s`],
              [v2, "That is v². The root is still missing.", "stopped-early", `2 × 9.8 × ${n(h)} / ${n(1 + c)} = ${n(v2)}`],
              [Math.sqrt((2 * g * h) / (1 + oc)), `You used the factor of a ${otherShape}. For a ${shape} it is ${word}.`, "other-shape", `√(2 × 9.8 × ${n(h)} / ${n(1 + oc)}) = ${n(Math.sqrt((2 * g * h) / (1 + oc)))} m/s`],
              [Math.sqrt(2 * g * h * (1 + c)), "You multiplied by 1 + c. Turning costs energy, so it must be slower than a sliding block, not faster.", "upside-down", `√(2 × 9.8 × ${n(h)} × ${n(1 + c)}) = ${n(Math.sqrt(2 * g * h * (1 + c)))} m/s`],
            ],
            typed: { unit: "m/s", hint: "M g h = ½ M v² (1 + c). Which factor c belongs to this shape?" },
            solution: [`From the height it gets M g h. That goes into moving, ½ M v², and into turning, ${word} × ½ M v².`, `So M g h = ½ M v² × (1 + ${word}). The mass cancels: v² = 2 g h / ${n(1 + c)}.`, `v² = 2 × 9.8 × ${n(h)} / ${n(1 + c)} = ${n(v2)}, so v = ${n(v)} m/s.`],
            sense: `A sliding block would have ${n(Math.sqrt(2 * g * h))} m/s. This one must be slower, whatever its weight.`,
            proof: () => rollDown(c, R, h),
          });
        }
        const v = r.pick([1, 1.5, 2, 2.5, 3, 3.5, 4, 5]), h = (v * v * (1 + c)) / (2 * g);
        return either(r, {
          question: `${name} with a mass of ${n(M)} kg rolls along the floor at ${n(v)} m/s and then up a ramp, never slipping. It counts as a ${shape}. How high does it get above the floor before it stops?`,
          right: { value: h, why: `M g h = ½ M v² (1 + ${word}), so h = ${n(v * v)} × ${n(1 + c)} / 19.6 = ${n(h)} m.` },
          wrong: [
            [(v * v) / (2 * g), "That is for something that slides. The turning brings energy along as well, and it helps to climb.", "forgot-turning", `${n(v * v)} / 19.6 = ${n((v * v) / (2 * g))} m`],
            [(v * v) / (2 * g * (1 + c)), "You divided by 1 + c. The energy of turning is there on top, so it must get higher than a sliding thing.", "upside-down", `${n(v * v)} / (19.6 × ${n(1 + c)}) = ${n((v * v) / (2 * g * (1 + c)))} m`],
            [(v * v * (1 + oc)) / (2 * g), `You used the factor of a ${otherShape}. For a ${shape} it is ${word}.`, "other-shape", `${n(v * v)} × ${n(1 + oc)} / 19.6 = ${n((v * v * (1 + oc)) / (2 * g))} m`],
          ],
          typed: { unit: "m", hint: "All the energy of motion turns into height, that of the turning as well." },
          solution: [`On the floor it has ½ M v² from moving and ${word} × ½ M v² from turning, together ½ M v² × ${n(1 + c)}.`, "At the highest point it neither moves nor turns. All of the energy is in the height, M g h.", `The mass cancels: h = v² × ${n(1 + c)} / (2 g) = ${n(v * v)} × ${n(1 + c)} / 19.6 = ${n(h)} m.`],
          sense: `A sliding thing would get only ${n((v * v) / (2 * g))} m high. The turning helps on the way up just as much as it cost on the way down.`,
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
            [ratio, "That is 1 + c. The 1 belongs to the moving forward.", "stopped-early", `${n(2 * g * h)} / ${n(v * v, 5)} = ${n(ratio)}`],
            [turning, "That is the share of the turning in the whole energy. The factor c compares the turning with the moving part.", "one-part-only", `1 − ${n(v * v, 5)} / ${n(2 * g * h)} = ${n(turning)}`],
            [forward, "You divided the wrong way around. This is the share of the moving part in the whole energy.", "upside-down", `${n(v * v, 5)} / ${n(2 * g * h)} = ${n(forward)}`],
          ],
          typed: { unit: "× M R²", hint: "Compare v² with that of a block that slides without rubbing, 2 g h." },
          solution: ["M g h = ½ M v² (1 + c). The mass cancels.", `So 1 + c = 2 g h / v² = ${n(2 * g * h)} / ${n(v * v, 5)} = ${n(ratio)}.`, `c = ${n(ans)}.`],
          sense: k < 0.38 ? "It is less than the 0.4 of a solid ball. So its mass is packed closer to the axis, or a part of the contents does not turn along." : k > 0.6 ? "It is well above the ½ of a solid disc, so much of the mass is out near the rim." : "It is close to the 0.4 of a solid ball and the ½ of a solid disc, so the mass is spread fairly evenly.",
          // The speed answers sharply to c, so here c is looked for with the forces on the ramp.
          proof: () => solve((q) => v - rollDown(q, 0.1, h), 0.001, 3),
        });
      }
      const axle = r.pick([0.01, 0.015, 0.02, 0.025, 0.03]), big = axle * r.pick([2, 2.5, 3, 4, 5]), h = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), k = 0.5 * (big / axle) ** 2, v = Math.sqrt((2 * g * h) / (1 + k)), q = big / axle;
      return either(r, {
        question: `A solid disc of radius ${n(big * 100)} cm sits on a thin, light axle of radius ${n(axle * 100)} cm. The axle rolls down two rails, without slipping, and the disc hangs free between them. The rails drop by ${n(h)} m. How fast is it at the bottom?`,
        right: { value: v, why: `It rolls on the axle, so ω = v / ${n(axle)}. The turning takes ½ × (${n(big * 100)} / ${n(axle * 100)})² = ${n(k)} times as much energy as the moving. So v = √(2 × 9.8 × ${n(h)} / ${n(1 + k)}) = ${n(v)} m/s.` },
        wrong: [
          [Math.sqrt((2 * g * h) / 1.5), "That is a disc that rolls on its own rim. Here one turn carries it forward by the edge of the thin axle only.", "other-point", `√(2 × 9.8 × ${n(h)} / 1.5) = ${n(Math.sqrt((2 * g * h) / 1.5))} m/s`],
          [Math.sqrt((2 * g * h) / (1 + 0.5 * q)), "The two radii count squared, for the energy goes with I and with ω².", "wrong-power", `√(2 × 9.8 × ${n(h)} / (1 + ½ × ${n(q)})) = ${n(Math.sqrt((2 * g * h) / (1 + 0.5 * q)))} m/s`],
          [Math.sqrt(2 * g * h), "That is a thing that slides. Here most of the energy goes into turning.", "forgot-turning", `√(2 × 9.8 × ${n(h)}) = ${n(Math.sqrt(2 * g * h))} m/s`],
        ],
        typed: { unit: "m/s", hint: "How far does it move in one turn? That gives ω. The moment of inertia still belongs to the large disc." },
        solution: [`The axle touches the rails. In one turn it rolls ahead by the edge of the axle, so v = ${n(axle)} × ω.`, `The disc has I = ½ M × ${n(big)}². Its energy of turning is ½ I ω² = ½ M v² × ½ × (${n(big)} / ${n(axle)})² = ½ M v² × ${n(k)}.`, `M g h = ½ M v² × (1 + ${n(k)}), and the mass cancels.`, `v = √(2 × 9.8 × ${n(h)} / ${n(1 + k)}) = ${n(v)} m/s.`],
        sense: "Most of the energy is in the spinning, so it goes down slowly. A yo-yo works in the same way: its string runs off a thin axle.",
        proof: () => rollDown(0.5, big, h, axle),
      });
    },
  },
  {
    id: "sideways-push", name: "The sideways push on a turning floor",
    spot: "Something moves over a floor that turns: walking out or in on a carousel, air and balls over the turning Earth. Which way is it thrown, and how hard must it be held?",
    teach: [
      "Look at it from the ceiling, so that you do not turn along. Somebody walks out from the middle along a painted line. Close to the middle the floor hardly moves. One step farther out it moves sideways at some speed, two steps out twice as fast. So with every step the walker has to be brought up to a higher sideways speed. The floor does that, with a push to the side.",
      "There is a second reason. The painted line turns, so the direction of walking turns with it. To turn an arrow of length v around at the rate ω takes v ω of new speed every second, also to the side. The two are equally large. Together the push is m × 2 ω v.",
      "The walker feels it the other way. In a car that speeds up, the seat pushes you forward and you feel thrown back. Here the floor pushes along with the turning, and you feel thrown against it. On a floor that turns counterclockwise that is to your right when you walk outward.",
      "Walk inward and all of it turns around: you come from a fast part of the floor to a slower one, and run ahead of it. That is to your right again. Clockwise floors do the same to the left. How far out you are does not matter at all.",
    ],
    plan: [
      "Which way does the floor turn, seen from above? Counterclockwise throws you to your right, clockwise to your left, whichever way you walk.",
      "Get ω in radians per second: 2π ÷ the time of one turn.",
      "Take v as measured on the floor. The sideways throw is 2 m ω v.",
      "The floor's push is just as large and points the other way.",
      "Standing on the floor also takes an inward push m r ω². Keep the two apart.",
    ],
    say: {
      ask: "Why does a ball thrown straight across a turning roundabout seem to curve, though nobody touches it?",
      points: ["Seen from the ground the ball flies straight", "Meanwhile the roundabout and everyone on it turn away under it", "So the riders see it curve", "The sideways throw is what straight motion looks like from a turning place"],
      model: "Watch it from the ground, and the ball flies in a straight line, as it should. But while it flies, the roundabout turns and carries the riders to another place. From their turning seats the ball seems to bend to the side. Nothing pushes it. The curve comes from the turning of those who watch.",
    },
    step: "The sideways push on a carousel",
    before: { lesson: "kinds-of-force", what: "forces that appear only because the observer speeds up or turns" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const m = r.pick([30, 40, 50, 60, 70, 80]), w = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1]), v = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), d = r.pick([2, 3, 4, 5]), F = 2 * m * w * v, place = r.pick(["a carousel", "a round stage", d <= 2 ? "a playground roundabout" : "a revolving floor", "a large turntable"]);
        // On a real floor the feet must be able to hold it.
        if (Math.hypot(2 * w * v, w * w * d) > 4) return null;
        const proof = (speed: number) => { const t = 1e-3, at = (s: number) => [(d + speed * s) * Math.cos(w * s), (d + speed * s) * Math.sin(w * s)]; return (m * (at(t)[1] - 2 * at(0)[1] + at(-t)[1])) / (t * t); };
        if (r.chance(0.3)) return either(r, {
          question: `${who} (${m} kg) walks straight outward on ${place} that turns at ${rate(w)}. Scales in the floor show that it pushes ${who} sideways with ${n(F)} N. How fast does ${who} walk over the floor?`,
          right: { value: v, why: `2 m ω v = ${n(F)}, so v = ${n(F)} / (2 × ${m} × ${n(w)}) = ${n(v)} m/s.` },
          wrong: [
            [2 * v, "The push is 2 m ω v. You left out the 2, which stands for the two equal reasons.", "one-part-only", `${n(F)} / (${m} × ${n(w)}) = ${n(2 * v)} m/s`],
            [F / (2 * m), "The turning speed ω is missing. That would be right for exactly 1 radian per second.", "one-part-only", `${n(F)} / (2 × ${m}) = ${n(F / (2 * m))}`],
            [(2 * m * w) / F, "You divided the wrong way around. A larger push must belong to a faster walk.", "upside-down", `2 × ${m} × ${n(w)} / ${n(F)} = ${n((2 * m * w) / F)}`],
          ],
          typed: { unit: "m/s", hint: "Set the sideways push 2 m ω v equal to what the scales show." },
          solution: ["To stay on a line outward, the floor must push sideways with 2 m ω v.", `Here 2 × ${m} × ${n(w)} × v = ${n(2 * m * w)} × v = ${n(F)}.`, `So v = ${n(F)} / ${n(2 * m * w)} = ${n(v)} m/s.`],
          sense: "How far out it happens makes no difference to this sideways push.",
          proof: () => solve((q) => proof(q) - F, 0, 100),
        });
        return either(r, {
          question: `${who} (${m} kg) walks straight outward at ${n(v)} m/s on ${place} that turns at ${rate(w)}. How hard must the floor push sideways at the moment when ${who} is ${d} m from the middle?`,
          right: { value: F, why: `2 m ω v = 2 × ${m} × ${n(w)} × ${n(v)} = ${n(F)} N. The ${d} m do not matter.` },
          wrong: [
            [F / 2, "That is only one of two equal shares. The floor speeds the walker up sideways, and it also turns the direction of walking.", "one-part-only", `${m} × ${n(w)} × ${n(v)} = ${n(F / 2)} N`],
            [m * d * w * w, "That is the inward push for standing on the turning floor, m r ω². The sideways one comes from walking.", "wrong-throw", `${m} × ${d} × ${n(w)}² = ${n(m * d * w * w)} N`],
            [2 * m * v, "The turning speed ω is missing. On a floor that hardly turns, the push must be tiny.", "one-part-only", `2 × ${m} × ${n(v)} = ${n(2 * m * v)}`],
          ],
          typed: { unit: "N", hint: "Which of the numbers belong in 2 m ω v, and which one is not needed?" },
          solution: ["Walking outward brings a sideways push of 2 m ω v, wherever on the floor it happens.", `2 × ${m} × ${n(w)} × ${n(v)} = ${n(F)} N.`],
          sense: `That is like the weight of ${n(F / g, 2)} kg, pushing from the side.`,
          proof: () => proof(v),
        });
      }
      if (level === 2) {
        if (r.chance(0.4)) {
          const counter = r.chance(0.5), walkOut = r.chance(0.5), feel = r.chance(0.6), [thing, act] = r.pick([["a carousel", "walk"], ["a round stage", "run"], ["a playground roundabout", "crawl"], ["a large turntable", "roll on skates"]] as const), thrown = counter ? "right" : "left", opposite = counter ? "left" : "right", ask = feel ? thrown : opposite;
          return {
            question: `Seen from above, ${thing} turns ${counter ? "counterclockwise" : "clockwise"}. You ${act} straight ${walkOut ? "outward from the middle toward the edge" : "inward from the edge toward the middle"}. ${feel ? "Which way does your motion make you feel thrown?" : "Which way must the floor push you to keep you on your line?"}`,
            right: { text: `To your ${ask}`, value: ask, why: feel ? `On a floor that turns ${counter ? "counterclockwise" : "clockwise"} everything that moves is thrown to its ${thrown}, whether it goes out or in.` : `You feel thrown to your ${thrown}, so the floor has to push you to the ${opposite}.` },
            wrong: [
              { text: `To your ${ask === "right" ? "left" : "right"}`, value: ask === "right" ? "left" : "right", why: feel ? "That is the way the floor pushes you. What you feel is the opposite, as in a car that speeds up." : "That is the way you feel thrown. The real push of the floor works against it.", mistake: "two-views" },
              { text: feel ? "Only outward, not to either side" : "Only inward, not to either side", value: "radial", why: `That is all there is when you stand still. Moving over the floor adds a part to the side, 2 m ω v.`, mistake: "wrong-throw" },
            ],
            solution: [
              `The floor moves faster the farther out it is. You go ${walkOut ? "out, to where it is faster" : "in, to where it is slower"}.`,
              `So you ${walkOut ? "lag behind" : "run ahead of"} the floor${walkOut ? "" : ", with the speed you still have from farther out"}.`,
              `The floor turns ${counter ? "counterclockwise" : "clockwise"}. For someone who goes ${walkOut ? "outward" : "inward"}, its motion is to the ${walkOut ? opposite : thrown}.`,
              feel ? `So you feel thrown ${walkOut ? `against it, to your ${thrown}` : `along with it, to your ${thrown}`}.` : `You are thrown to your ${thrown}, and to hold you on the line the floor pushes to your ${opposite}.`,
            ],
            sense: `The rule fits in one line: counterclockwise floors throw to the right, clockwise ones to the left.`,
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
          question: `A carousel turns once in ${T} seconds. ${who} (${m} kg) walks straight ${r.pick(["outward", "inward"])} at ${n(v)} m/s and is just now ${d} m from the middle. How large is the sideways push of the floor?`,
          right: { value: F, why: `ω = 2π / ${T} = ${n(w, 4)} radians per second, and 2 × ${m} × ${n(w, 4)} × ${n(v)} = ${n(F)} N.` },
          wrong: [
            [(2 * m * v) / T, "One turn is 2π radians. You used turns per second for ω.", "turns-not-radians", `ω = 1 / ${T} = ${n(1 / T)}`, `2 × ${m} × ${n(1 / T)} × ${n(v)} = ${n((2 * m * v) / T)} N`],
            [F / 2, "That is one of two equal shares. The floor changes the sideways speed, and it also turns the direction of walking.", "one-part-only", `${m} × ${n(w, 4)} × ${n(v)} = ${n(F / 2)} N`],
            [m * d * w * w, "That is the inward push for standing on the turning floor. The sideways one comes from walking.", "wrong-throw", `${m} × ${d} × ${n(w, 4)}² = ${n(m * d * w * w)} N`],
          ],
          typed: { unit: "N", hint: "First ω in radians per second. Then 2 m ω v." },
          solution: [`One turn has 2π radians, so ω = 2π / ${T} = ${n(w, 4)} radians per second.`, `Moving over the turning floor takes a sideways push of 2 m ω v, whether outward or inward.`, `2 × ${m} × ${n(w, 4)} × ${n(v)} = ${n(F)} N. The ${d} m from the middle do not matter.`],
          sense: `That is ${n((100 * F) / (m * g), 2)} percent of ${who}'s weight.`,
          proof: () => { const t = 1e-3, at = (s: number) => (d + v * s) * Math.sin(w * s); return (m * (at(t) - 2 * at(0) + at(-t))) / (t * t); },
        });
      }
      if (r.chance(0.2)) {
        const north = r.chance(0.5), place = r.pick(north ? ["the North Atlantic", "the sea off Japan", "the Gulf of Mexico", "the North Sea", "the sea near Iceland"] : ["the sea near Australia", "the sea off Madagascar", "the ocean south of Africa", "the sea east of Argentina", "the Tasman Sea"]), side = north ? "right" : "left", other = north ? "left" : "right", round = north ? "counterclockwise" : "clockwise", wrongWay = north ? "clockwise" : "counterclockwise";
        return {
          question: `Over ${place}, ${north ? "north" : "south"} of the equator, there is a region of low pressure. Air rushes toward it from all sides for a day and longer. How does the air end up moving, as seen from above?`,
          right: { text: `Around the middle, ${round}`, value: round, why: `The air drifts to its ${side} and misses the middle, which is then on its ${other}. The low pressure keeps pulling it in, so it goes around with the middle on its ${other}. That is ${round}.` },
          wrong: [
            { text: `Around the middle, ${wrongWay}`, value: wrongWay, why: `The air does drift to its ${side}. But then the middle is on its ${other}, and the pull toward the middle bends the path to the ${other}, not to the ${side}.`, mistake: "one-part-only" },
            { text: "Straight into the middle", value: "straight", why: "On an Earth that stands still it would do that. But the ground turns, and in a day the small sideways throw adds up to as much as the whole wind.", mistake: "one-part-only" },
          ],
          solution: [`Seen from above the ${north ? "North" : "South"} Pole, the Earth turns ${round}. So whatever moves over the ground is thrown to its ${side}.`, `Air that rushes in is turned aside to its ${side}, and it passes the middle. So it has the middle on its ${other}.`, `The low pressure goes on pulling it toward the middle, to its ${other}. So the path closes into a whirl.`, `Going around with the middle always on the ${other} is ${round}, as seen from above.`],
          sense: `Satellite pictures show it: storms whirl counterclockwise in the north and clockwise in the south.`,
          // Another way: follow a bit of air in small steps, with a pull toward the middle and the sideways throw.
          proof: () => { const f = north ? 1 : -1, b = moving({ x: 1 }, (q) => { const far = Math.hypot(q.x, q.y); return [-q.x / far + f * q.vy, -q.y / far - f * q.vx]; }, (q) => q.t > 0.5); return b.x * b.vy - b.y * b.vx > 0 ? "counterclockwise" : "clockwise"; },
        };
      }
      if (r.chance(0.5)) {
        const m = r.pick([40, 50, 60, 70, 80]), w = r.pick([0.4, 0.5, 0.6, 0.8, 1]), v = r.pick([1, 1.2, 1.5, 2, 2.5]), d = r.pick([2, 3, 4, 5, 6]), side = 2 * m * w * v, inward = m * d * w * w, F = Math.hypot(side, inward);
        if (inward > 3 * side || side > 3.5 * inward) return null;
        return either(r, {
          question: `A carousel turns at ${rate(w)}. ${who} (${m} kg) walks straight outward at a steady ${n(v)} m/s and is just now ${d} m from the middle. How large is the whole push that the floor must give along the ground, everything together?`,
          right: { value: F, why: `Sideways 2 m ω v = ${n(side)} N, inward m r ω² = ${n(inward)} N. They stand at a right angle: √(${n(side)}² + ${n(inward)}²) = ${n(F)} N.` },
          wrong: [
            [side, "That is the sideways part. Being carried around the middle takes an inward push as well.", "one-part-only", `2 × ${m} × ${n(w)} × ${n(v)} = ${n(side)} N`],
            [inward, "That is the inward part, for standing still. Walking adds a push to the side.", "wrong-throw", `${m} × ${d} × ${n(w)}² = ${n(inward)} N`],
            [side + inward, "The two pushes stand at a right angle. Put them together with Pythagoras, not with a plain sum.", "upside-down", `${n(side)} + ${n(inward)} = ${n(side + inward)} N`],
          ],
          typed: { unit: "N", hint: "Two pushes at a right angle: one for being on the turning floor, one for walking over it." },
          solution: [`To be carried around at ${d} m takes an inward push m r ω² = ${m} × ${d} × ${n(w)}² = ${n(inward)} N.`, `To walk outward over the turning floor takes a sideways push 2 m ω v = 2 × ${m} × ${n(w)} × ${n(v)} = ${n(side)} N.`, `The two are at a right angle: ${n(side)}² + ${n(inward)}² = ${n(F * F)}.`, `The root is ${n(F)} N.`],
          sense: `Shoes on a dry floor can hold about half of the weight, here ${n(0.5 * m * g, 2)} N. ${F < 0.5 * m * g ? "So this is possible, but it feels odd." : "So here the feet would slip."}`,
          // Another way: watch from the ground. How does the velocity change?
          proof: () => { const t = 1e-3, at = (s: number) => [(d + v * s) * Math.cos(w * s), (d + v * s) * Math.sin(w * s)], [p, q, o] = [at(t), at(-t), at(0)]; return (m * Math.hypot(p[0] - 2 * o[0] + q[0], p[1] - 2 * o[1] + q[1])) / (t * t); },
        });
      }
      const W = 7.29e-5, [thing, v, t] = r.pick([["a curling stone glides", r.pick([2, 3]), r.pick([20, 25])], ["an arrow flies", r.pick([60, 70]), r.pick([1.5, 2])], ["a rifle bullet flies", r.pick([600, 800]), r.pick([1.2, 1.5])], ["an iceboat coasts without friction", r.pick([10, 15, 20]), r.pick([60, 120, 300])], ["a cannonball flies", r.pick([200, 300]), r.pick([5, 10, 15])], ["a snowball flies", r.pick([15, 20]), r.pick([2, 3])]] as const), drift = W * v * t * t, big = drift >= 1, u = big ? 1 : 100, unit = big ? "m" : "cm", short = (x: number) => n(round(x)), way = (x: number) => `${short(x)} m${big ? "" : `, or ${short(x * 100)} cm`}`, a = short(2 * W * v);
      return either(r, {
        question: `Close to the North Pole, ${thing} at a steady ${n(v)} m/s for ${n(t)} seconds. The Earth turns under it at 7.29 × 10⁻⁵ radians per second. How far to the side of its aim is it at the end, as seen from the ice?`,
        right: { value: round(drift * u), why: `The sideways acceleration is 2 ω v = ${a} m/s². In ${n(t)} s that makes ½ × ${a} × ${n(t)}² = ${way(drift)}, to the right.` },
        wrong: [
          [round((drift * u) / 2), "You used ω v. There are two equal reasons for the sideways throw, so the acceleration is 2 ω v.", "one-part-only", `½ × ${short(W * v)} × ${n(t)}² = ${way(drift / 2)}`],
          [round(2 * drift * u), "The ½ is missing. The sideways speed grows from zero, so on average it is only half as large as at the end.", "upside-down", `${a} × ${n(t)}² = ${way(2 * drift)}`],
          [round(2 * W * v * t * u), "That is the sideways speed at the end, not the way.", "stopped-early", `${a} × ${n(t)} = ${way(2 * W * v * t)} each second`],
        ],
        typed: { unit, hint: "At the pole the ice is the floor of a very slow carousel. Find the sideways acceleration, then the way from rest." },
        solution: ["Near the pole the ground is a carousel that turns once a day. Anything that moves over it is thrown sideways with 2 m ω v.", `Divide by the mass: the acceleration to the side is 2 × 7.29 × 10⁻⁵ × ${n(v)} = ${a} m/s².`, `It starts from rest to the side, so the way is ½ a t² = ½ × ${a} × ${n(t)}² = ${way(drift)}.`],
        sense: `On the way of ${n(v * t)} m that is ${drift / (v * t) > 0.005 ? "easy to notice" : "hardly anything"}. Over hours, as with moving air, it bends the path into a wide curve.`,
        // Another way: from outside it flies straight, and the ice turns away under it by the angle ω t.
        proof: () => v * t * Math.sin(W * t) * u,
      });
    },
  },
  {
    id: "walk-around", name: "Walking around on a turning floor",
    spot: "Somebody moves in a circle on a floor that turns: with the turning or against it, on a carousel or in a turning space station.",
    teach: [
      "Think of an escalator that you walk down while it runs up. What counts for your legs is your speed on the steps. What counts for someone who watches from the wall is the two together, and they may cancel. A turning floor is an escalator bent into a circle.",
      "To keep anything on a circle takes an inward push of mass × speed² ÷ radius. Here the speed must be the one seen from the ground, for only there are the simple laws true. Walk with the turning, and the two speeds add up. Walk against it, and take the smaller from the larger.",
      "At 3 m from the middle the floor may move at 2 m/s. Stand still on it, and each of your kilograms needs 2² / 3 = 1.33 N. Walk with it at 1 m/s: 3² / 3 = 3 N, more than twice as much. Walk against it: 1² / 3 = 0.33 N. Walk against it at 2 m/s, and nothing is needed. From the ground you stand still.",
      "On the floor one says it with three pieces: v²/r for your own circle, r ω² for that of the floor, and 2 ω v because you do both at once. Multiply out (v + r ω)²/r, and all three are there.",
    ],
    see: {
      demo: { module: "circular", params: { speed: 2, radius: 2, mass: 0.5 }, sliders: ["speed", "radius", "mass"] },
      guess: "Let the ball be a small robot on a floor whose edge, 2 m from the middle, moves at 2 m/s. While it stands still, the pull toward the middle is 1 N. Now it drives with the turning, at 2 m/s over the floor. Will the pull be 2 N? Which speed do you have to set?",
      saw: "From the ground it goes 2 + 2 = 4 m/s, so set 4. The pull is 4 N, not 2. One newton is for its own circle, one for that of the floor, and the other two come from doing both at once.",
    },
    plan: [
      "Look from the ground. Find the speed of the floor at this place: r × ω.",
      "Add your own speed if you go with the turning. Take the difference if you go against it.",
      "Inward push = mass × (this speed)² ÷ r.",
      "Check with the three pieces: m v²/r, m r ω² and ± 2 m ω v.",
    ],
    say: {
      ask: "In a turning space station you run along the floor. Why do you feel heavier in one direction and lighter in the other?",
      points: ["The floor pushes you inward to keep you on a circle, and that feels like weight", "The push goes with the square of the speed as seen from outside", "Running with the turning adds to that speed", "Running against it takes away from it"],
      model: "What feels like weight up there is the push of the floor that keeps me on my circle. It depends on how fast I really go around, as seen from outside. If I run with the turning, my speed is added to that of the floor, and the push gets much stronger. If I run against it, I am slower as seen from outside, and I feel light.",
    },
    step: "Walking around instead of outward",
    before: { lesson: "vectors", what: "how much acceleration a circle takes, v² / R" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE), m = r.pick([30, 40, 50, 60, 70, 80]), along = r.chance(0.5), s = along ? 1 : -1, way = along ? "with the turning" : "against the turning";
      const push = (d: number, speed: number) => { const w = speed / d, t = 1e-3 / w, at = (q: number) => [d * Math.cos(w * q), d * Math.sin(w * q)], [a, b, o] = [at(t), at(-t), at(0)]; return (m * Math.hypot(a[0] - 2 * o[0] + b[0], a[1] - 2 * o[1] + b[1])) / (t * t); };
      if (level < 3) {
        const d = r.pick([2, 2.5, 3, 4, 5, 6]), w = level === 2 ? r.pick([0.3, 0.4, 0.5, 0.6, 0.8]) : 0, u = level === 2 ? d * w : r.pick([1, 1.5, 2, 2.5, 3]), v = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), real = u + s * v, F = (m * real * real) / d;
        if (Math.abs(real) < 0.4 || u > 3.5 || (real * real) / d > 5) return null;
        const place = r.pick(["a carousel", "a round stage", "a round platform"]), floor = level === 2 ? `${n(d)} × ${n(w)} = ${n(u)}` : n(u);
        return either(r, {
          question: level === 2 ? `${capital(place)} turns at ${rate(w)}. ${who} (${m} kg) walks around on it in a circle, ${n(d)} m from the middle, ${way}, at ${n(v)} m/s as measured on the floor. How large is the inward push of the floor?` : `${capital(place)} turns. ${n(d)} m from the middle its floor moves at ${n(u)} m/s. There ${who} (${m} kg) walks around the circle at ${n(v)} m/s over the floor, ${way}. How large is the inward push of the floor?`,
          right: { value: F, why: `From the ground ${who} moves at ${n(u)} ${along ? "+" : "−"} ${n(v)} = ${n(real)} m/s, and ${m} × ${n(Math.abs(real))}² / ${n(d)} = ${n(F)} N.` },
          wrong: [
            [(m * v * v) / d, "You used the speed over the floor. The simple law needs the speed as seen from the ground.", "two-views", `${m} × ${n(v)}² / ${n(d)} = ${n((m * v * v) / d)} N`],
            [(m * (v * v + u * u)) / d, `You added the push for walking and the push for being carried along. Doing both at once brings a third piece, 2 m ω v, and it is ${along ? "added" : "taken away"}.`, "one-part-only", `${m} × (${n(v)}² + ${n(u)}²) / ${n(d)} = ${n((m * (v * v + u * u)) / d)} N`],
            [(m * (u - s * v) ** 2) / d, `That is for walking the other way. ${capital(way)} the speeds ${along ? "add up" : "work against each other"}, as seen from the ground.`, "two-views", `${m} × (${n(u)} ${along ? "−" : "+"} ${n(v)})² / ${n(d)} = ${n((m * (u - s * v) ** 2) / d)} N`],
            [(m * u * u) / d, "That is for standing still on the floor. The walking changes the speed as seen from the ground.", "one-part-only", `${m} × ${n(u)}² / ${n(d)} = ${n((m * u * u) / d)} N`],
          ],
          typed: { unit: "N", hint: `${level === 2 ? "How fast is the floor at this place? Then: h" : "H"}ow fast does ${who} move as seen from the ground?` },
          solution: [
            ...(level === 2 ? [`At ${n(d)} m from the middle the floor moves at r ω = ${floor} m/s.`] : ["Look from the ground, where the simple law for circles holds."]),
            `${who} walks ${way}, so the speed seen from the ground is ${n(u)} ${along ? "+" : "−"} ${n(v)} = ${n(real)} m/s.${real < 0 ? " The minus sign means that the way around is the other one." : ""}`,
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
          right: { value: F, why: `Seen from outside ${who} goes around at ${n(u)} ${along ? "+" : "−"} ${v} = ${n(real)} m/s: ${m} × ${n(real)}² / ${R} = ${n(F)} N.` },
          wrong: [
            [rest, "That is for standing still on the floor. Jogging changes the speed as seen from outside.", "one-part-only", `${m} × ${n(u)}² / ${R} = ${n(rest)} N`],
            [(m * (u - s * v) ** 2) / R, `That is for jogging the other way. ${capital(way)} the speeds ${along ? "add up" : "work against each other"}.`, "two-views", `${m} × (${n(u)} ${along ? "−" : "+"} ${v})² / ${R} = ${n((m * (u - s * v) ** 2) / R)} N`],
            [(m * v * v) / R, "You used the speed over the floor. The simple law for circles needs the speed as seen from outside.", "two-views", `${m} × ${v}² / ${R} = ${n((m * v * v) / R)} N`],
            [(m * (u * u + v * v)) / R, "The middle piece is missing, 2 m ω v. It is the largest change of all here.", "one-part-only", `${m} × (${n(u)}² + ${v}²) / ${R} = ${n((m * (u * u + v * v)) / R)} N`],
          ],
          typed: { unit: "N", hint: `Look from outside the station. How fast does ${who} go around there?` },
          solution: ["Nothing pulls down in space. The floor pushes inward, to keep everybody on a circle, and that feels like weight.", `Seen from outside the station ${who} goes around at ${n(u)} ${along ? "+" : "−"} ${v} = ${n(real)} m/s.`, `The push is mass × speed² ÷ radius: ${m} × ${n(real)}² / ${R} = ${n(F)} N.`],
          sense: `Standing still, ${who} feels ${n(rest)} N, about as on the Earth. Jogging ${way} makes ${who} feel ${n((100 * Math.abs(F - rest)) / rest, 2)} percent ${along ? "heavier" : "lighter"}.`,
          proof: () => push(R, real),
        });
      }
      const [part, name] = r.pick([[0.25, "a quarter"], [0.5, "half"], [0.36, "36 percent"], [0.64, "64 percent"], [0.81, "81 percent"], [0.49, "49 percent"], [0.09, "9 percent"]] as const), v = u * (1 - Math.sqrt(part));
      // Nobody rides a bicycle much faster than 50 km/h.
      if (v > 14) return null;
      return either(r, {
        question: `A space station is a huge wheel with a radius of ${R} m, and its floor, the inside of the rim, moves at ${n(u)} m/s. ${who} wants to feel only ${name} of the usual weight by riding a bicycle around the floor, against the turning. How fast must ${who} ride?`,
        right: { value: v, why: `The push goes with the square of the speed seen from outside. ${capital(name)} of the push needs ${n(Math.sqrt(part))} of the speed, ${n(u * Math.sqrt(part), 4)} m/s. So ${who} rides at ${minus(u, u * Math.sqrt(part))} m/s.` },
        wrong: [
          [u * (1 - part), "You let the push grow evenly with the speed. It goes with the square of the speed.", "wrong-power", `${n(part)} × ${n(u)} = ${n(part * u)} m/s are left`, `${minus(u, part * u)} m/s`],
          [u * Math.sqrt(part), "That is the speed as seen from outside. The question asks for the speed over the floor.", "two-views", `√${n(part)} × ${n(u)} = ${n(u * Math.sqrt(part), 4)} m/s`],
          [u, "At that speed the bicycle stands still as seen from outside, and nothing presses on the floor any more.", "stopped-early", `As fast as the floor: ${n(u)} m/s`],
        ],
        typed: { unit: "m/s", hint: "How fast may the bicycle go around, as seen from outside? The push goes with the square of that speed." },
        solution: ["What feels like weight is the inward push of the floor, mass × speed² ÷ radius, with the speed as seen from outside.", `The radius and the mass stay the same. So for ${name} of the push the speed must be √${n(part)} = ${n(Math.sqrt(part))} of the usual one: ${n(u * Math.sqrt(part), 4)} m/s.`, `Against the turning the speeds work against each other: ${n(u)} − v = ${n(u * Math.sqrt(part), 4)}.`, `So v = ${n(v)} m/s.`],
        sense: `That is ${n(v * 3.6, 2)} km/h. At ${n(u)} m/s the rider would float off, together with the bicycle.`,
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
        { value: 8 / 3, why: "The masses changed places. The heavier child must sit closer to the middle, not farther out.", mistake: "upside-down", work: ["40 × 2 / 30 = 2.67 m"] },
        { value: 2, why: "Equal distances balance only equal masses.", mistake: "middle-is-center", work: ["The same distance: 2 m"] },
        { value: 60, why: "That is mass × distance for the first child. Divide it by the 40 kg.", mistake: "stopped-early", work: ["30 × 2 = 60"] },
      ],
      solution: ["Mass × distance must be the same on both sides, for only then do the two twists cancel.", "For the first child it is 30 × 2 = 60.", "So the second child's distance is 60 / 40 = 1.5 m."],
      sense: "The heavier child sits closer to the middle, as on every playground.",
    },
    // A high jumper arches backward over the bar.
    "1o8yb94": {
      idea: "two-stories", level: 2, options: [{ mistake: "push-off-nothing" }, { mistake: "push-off-nothing" }, null],
      solution: ["In the air only gravity acts from outside. So the path of the center of mass is settled at takeoff.", "The center is an average place. For a bent body it can lie outside, in the air.", "With an arched back the head and the legs hang low on both sides of the bar, and the center can pass below it.", "So with the same takeoff the body gets over a higher bar."],
      sense: "It works the other way too. Whoever jumps over upright must lift the center far above the bar.",
    },
    // A hammer has a 0.9 kg steel head and a 0.3 kg handle.
    "170i9nk": {
      idea: "balance-point", level: 2,
      typed: [
        { value: 8, why: "That is halfway between the two middles. It would be right for two equal masses.", mistake: "middle-is-center", work: ["16 / 2 = 8 cm"] },
        { value: 12, why: "That is the distance from the middle of the handle. The question counts from the middle of the head.", mistake: "other-point", work: ["0.9 × 16 / 1.2 = 12 cm"] },
        { value: 4.8, why: "That is mass × place. Divide it by the whole mass.", mistake: "stopped-early", work: ["0.3 × 16 = 4.8"] },
        { value: 16 / 3, why: "You divided by the head alone. The whole mass counts, handle included.", mistake: "one-part-only", work: ["4.8 / 0.9 = 5.33 cm"] },
      ],
      solution: ["Count all places from the middle of the head. The head is then at 0 and the handle at 16 cm.", "Mass × place adds up to 0.9 × 0 + 0.3 × 16 = 4.8.", "Divide by the whole mass, 0.9 + 0.3 = 1.2 kg: 4.8 / 1.2 = 4 cm."],
      sense: "It is close to the heavy head. And 0.9 × 4 = 3.6 on the one side matches 0.3 × 12 = 3.6 on the other.",
    },
    // Slice through a doughnut and you see a circle of dough with area 12 cm².
    "1ljjruc": {
      idea: "swept-volume", level: 1,
      typed: [
        { value: 60, why: "Once around is 2π × the radius, not one radius.", mistake: "turns-not-radians", work: ["12 × 5 = 60 cm³"] },
        { value: 942, why: "You used the area of the circle that the center goes around. What counts is the length of its way.", mistake: "wrong-power", work: ["π × 5² = 78.5", "12 × 78.5 = 942"] },
        { value: 31.4, why: "That is only the way of the center. Multiply it by the area of the dough.", mistake: "stopped-early", work: ["2π × 5 = 31.4"] },
      ],
      solution: ["The circle of dough is swept once around the hole. Its center goes along a circle of radius 5 cm.", "That way is 2π × 5 = 31.4 cm long.", "Volume = area × way of the center = 12 × 31.4 = 377 cm³."],
      sense: "Cut the doughnut open and straighten it: a roll of dough 31 cm long, with 12 cm² at every cut. That is a large doughnut.",
    },
    // You toss a ruler so that it spins end over end.
    c5qxm6: {
      idea: "two-stories", level: 1, options: [null, { mistake: "falling-and-turning" }, { mistake: "falling-and-turning" }],
      solution: ["To change the rate of spinning takes a twist around the center of mass.", "Gravity pulls on both halves in proportion to their mass. Around the center the two twists cancel.", "Without a twist the angular momentum stays, and so does the rate of spinning.", "The center rises and falls meanwhile. That is another story."],
      sense: "Toss a pen and count its turns up and down. They come at an even beat.",
    },
    // A 6 kg stick, 1 m long, has a moment of inertia of 0.5 kg·m² about its middle.
    "14v5b2r": {
      idea: "move-axis", level: 1,
      typed: [
        { value: 6.5, why: "You used the whole length for d. The end is only half a length from the center of mass.", mistake: "other-point", work: ["0.5 + 6 × 1² = 6.5"] },
        { value: 3.5, why: "The distance counts squared.", mistake: "wrong-power", work: ["0.5 + 6 × 0.5 = 3.5"] },
        { value: 1.5, why: "That is the part for the wide circle alone. The stick also turns about its own middle.", mistake: "one-part-only", work: ["6 × 0.5² = 1.5"] },
        { value: 0.5, why: "The mass is the same, but about the end most of it is farther from the axis.", mistake: "one-part-only", work: ["As before: 0.5"] },
      ],
      solution: ["The center of mass is the middle of the stick. The end is d = 0.5 m away from it.", "Around the end the center goes along a circle of radius 0.5 m. That counts M d² = 6 × 0.5² = 1.5.", "The stick also turns about its own center, with I₀ = 0.5.", "Together 0.5 + 1.5 = 2 kg·m²."],
      sense: "Try it with a broomstick. Twirled at its middle it is easy, swung by its end it is four times as hard.",
    },
    // A thin hoop has a mass of 2 kg and a radius of 0.5 m.
    rxfl9j: {
      idea: "known-shapes", level: 1,
      typed: [
        { value: 0.5, why: "That is for turning like a wheel. Spun like a coin, much of the hoop is close to the axis.", mistake: "other-shape", work: ["2 × 0.5² = 0.5"] },
        { value: 0.125, why: "¼ M R² belongs to a full disc spun on its edge. In a hoop all of the mass is at the rim.", mistake: "other-shape", work: ["¼ × 2 × 0.5² = 0.125"] },
        { value: 1, why: "The radius counts squared, and one of the two lines gets only half.", mistake: "wrong-power", work: ["2 × 0.5 = 1"] },
      ],
      solution: ["Turned like a wheel, all of the hoop is at the distance R: M R² = 2 × 0.5² = 0.5 kg·m².", "The hoop is flat. So this is the sum of the values for two lines across it, at a right angle.", "The hoop is round, so the two lines have the same value: 0.5 / 2 = 0.25 kg·m²."],
      sense: "Less than like a wheel, for the top and the bottom of the hoop hardly move.",
    },
    // A solid log has a mass of 10 kg, a radius of 0.2 m and a length of 0.6 m.
    "2xher8": {
      idea: "known-shapes", level: 3,
      typed: [
        { value: 0.2, why: "That is for rolling about its long axis. End over end is another matter.", mistake: "other-shape", work: ["½ × 10 × 0.2² = 0.2"] },
        { value: 0.3, why: "That is for a thin stick. The log is thick, and every slice of it also turns about its own line across.", mistake: "one-part-only", work: ["10 × 0.6² / 12 = 0.3"] },
        { value: 0.1, why: "That is the part of the slices alone. Each of them also goes around at its distance from the middle.", mistake: "one-part-only", work: ["10 × 0.2² / 4 = 0.1"] },
        { value: 1.3, why: "M D²/3 belongs to an axis at the end. Here the log turns about its middle.", mistake: "other-shape", work: ["0.1 + 10 × 0.6² / 3 = 1.3"] },
      ],
      solution: ["See the log as a stack of thin coins. About a line across its own middle each coin has ¼ m R². Together 10 × 0.2² / 4 = 0.1.", "Each coin also goes around at its distance z from the middle of the stack. That adds m z².", "The average of z² is D²/12, as for a thin stick: 10 × 0.6² / 12 = 0.3.", "Together 0.1 + 0.3 = 0.4 kg·m²."],
      sense: "Squash the log flat, and ¼ M R² is left, a coin on its edge. Make it thin, and the stick is left. Both are right.",
    },
    // A solid ball, a solid disc and a hollow ring start together down a ramp.
    "10mzgy4": {
      idea: "rolling", level: 2, options: [null, { mistake: "weight-decides" }, { mistake: "forgot-turning" }],
      solution: ["For its mass each one gets the same energy from the height. It must be shared between moving and turning.", "The farther out the mass is, the more the turning takes. The factor is 1 for the ring, ½ for the disc and 2/5 for the ball.", "The ball needs the least for turning, so the most is left for moving forward. It wins, then come the disc and the ring."],
      sense: "Weight and size drop out. A marble and a bowling ball would tie.",
    },
    // What percent of a rolling solid disc's energy of motion is energy of turning?
    "1f76yy4": {
      idea: "rolling", level: 1,
      typed: [
        { value: 50, why: "½ compares the turning with the moving part. The question asks for its share in the whole, and that is ½ out of 1½.", mistake: "one-part-only", work: ["c = ½, so 50 percent"] },
        { value: 66.7, why: "That is the share of moving forward. The question asks for the turning.", mistake: "stopped-early", work: ["1 / 1½ = 66.7 percent"] },
        { value: 28.6, why: "That is right for a solid ball, with c = 2/5. For a disc c = ½.", mistake: "other-shape", work: ["0.4 / 1.4 = 28.6 percent"] },
      ],
      solution: ["It rolls, so v = R ω. With I = ½ M R² the energy of turning is ½ of the energy of moving.", "If the moving counts 1, the turning counts ½, and the whole is 1½.", "½ / 1½ = 1/3, about 33.3 percent."],
      sense: "It lies between the ball with 29 percent and the ring with 50, as the spread of the mass says.",
    },
    // Seen from above, a carousel turns counterclockwise.
    "154umk0": {
      idea: "sideways-push", level: 2, options: [{ mistake: "two-views" }, null, { mistake: "wrong-throw" }],
      solution: ["Farther out the floor moves faster. You bring only the sideways speed from farther in, so you lag behind.", "The carousel turns counterclockwise. For someone who walks outward its floor moves to the left.", "You lag behind to the right, and that is what you feel: a throw to your right.", "The floor works against it and pushes you to the left."],
      sense: "In the north of the Earth, which also turns counterclockwise seen from above the pole, winds drift to their right.",
    },
    // You have a mass of 50 kg and walk outward at 1.2 m/s on a carousel.
    "17go3rr": {
      idea: "sideways-push", level: 1,
      typed: [
        { value: 30, why: "That is only one of two equal shares. The floor speeds you up sideways, and it also turns the direction of your walking.", mistake: "one-part-only", work: ["50 × 0.5 × 1.2 = 30 N"] },
        { value: 15, why: "You put 1.2 into m r ω², the outward throw. But 1.2 is a speed, not a distance, and the sideways push is 2 m ω v.", mistake: "wrong-throw", work: ["50 × 1.2 × 0.5² = 15"] },
        { value: 120, why: "The turning speed ω is missing. On a floor that hardly turns the push must be tiny.", mistake: "one-part-only", work: ["2 × 50 × 1.2 = 120"] },
      ],
      solution: ["Each second you are 1.2 m farther out, where the floor is faster by 1.2 × 0.5 = 0.6 m/s. You must be brought up to that.", "The direction of your walk turns as well, and that takes another 0.6 m/s every second.", "Together 1.2 m/s² to the side. For 50 kg that is 50 × 1.2 = 60 N, or 2 m ω v = 2 × 50 × 0.5 × 1.2."],
      sense: "That is the weight of 6 kg, pushing from the side. You notice it at every step.",
    },
    // You are 3 m from the center of a carousel, and the floor there moves at 1.5 m/s.
    "14z8sv0": {
      idea: "walk-around", level: 3, options: [{ mistake: "two-views", work: ["Floor 1.5 and walking 1.5 make more than one alone."] }, { mistake: "two-views", work: ["1.5 m/s again, only the other way around."] }, null],
      solution: ["Look from the ground. The floor carries you one way at 1.5 m/s, and you walk the other way at 1.5 m/s.", "So you stay in one place, while the floor slides away under your feet.", "Something that stays in one place needs no push inward. It is zero.", "With the three pieces: 1.5² / 3 = 0.75 for walking, 0.75 for the floor, and 2 ω v = 2 × 0.5 × 1.5 = 1.5 against them. They cancel."],
      sense: "It is like walking down an escalator that runs up. For someone at the wall you stand still.",
    },
  },
};
