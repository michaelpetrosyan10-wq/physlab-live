import { moving, slope, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, G_EARTH as g, many, num as n, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "inside-moves-it", habit: "part", name: "Let a push from inside move the whole",
    thinking: "A burst or a hard pull is violent, and afterward every piece is moving differently. So it feels as if something must have happened to the whole thing, too.",
    why: [
      "Stand in a laundry basket and pull up on the handles. No matter how strong you are, you won't leave the floor, because while your hands pull the basket up, the basket pulls your hands down just as hard.",
      "Every push from inside comes with a partner like that, so when you add up the pushes on all the pieces, they cancel. The pieces can fly apart as fast as they like, and their center of mass still isn't affected.",
    ],
    fix: "Draw a line around the whole thing. Only something that pushes across that line from outside can change how the center moves.",
    always: "Ask whether the push comes from outside. If it doesn't, the center just carries on.",
  },
  {
    id: "equal-push-equal-way", habit: "names", name: "Took equal pushes for equal distances",
    thinking: "The two push on each other equally hard, and you're right about that. From there it's a short step to saying they move equally far, or meet in the middle.",
    why: [
      "Stand on skates and push off from a parked truck. The truck gets exactly the same push you do, but you roll away across the parking lot while the truck doesn't seem to move at all.",
      "The same push gives a large mass only a small speed. So what comes out equal on the two sides is mass × distance, not the distance alone.",
    ],
    fix: "Write down mass × distance for each side, measured from the center of mass, and set the two equal.",
    always: "Equal pushes make mass times distance equal, not the distances.",
  },
  {
    id: "turning-for-speed", habit: "names", name: "Mixed up turning speed and speed",
    thinking: "A turning wheel can be fast in two ways: in how quickly it goes around, and in how quickly a point on it moves along. We use the same word for both, so it's easy to swap one for the other.",
    why: [
      "Imagine a long line of people holding hands and swinging around the person at one end. The people near that end only shuffle, while the one at the far end has to run. Yet they all go around in the same time.",
      "The turning speed ω tells you how many radians go by each second, and the speed tells you how many meters. A point at distance r covers r meters for every radian, so the two numbers only match at a distance of 1 m.",
    ],
    fix: "Say the unit out loud. Is it radians per second or meters per second? To get from one to the other, you need the distance from the axle.",
    always: "To get from radians per second to meters per second, multiply by the radius.",
  },
  {
    id: "turns-not-radians", habit: "units", name: "Mixed up turns and radians",
    thinking: "Turns are the natural way to count, and a number of radians looks just like a number of turns. So it's easy to take one for the other, and lose the 2π between them or put in one too many.",
    why: [
      "Roll a can along the table through one full turn. It doesn't move ahead by one radius. It moves a little more than six of them, and that's the 2π.",
      "Radians are made for this, because one radian is the angle that moves a point along by exactly one radius. So r ω gives you a speed only when ω counts radians, not turns.",
    ],
    fix: "First change turns into radians by multiplying by 2π, and minutes into seconds by dividing by 60. If you already have radians, leave the number alone.",
    always: "One turn is 2π radians, so check which of the two you have.",
  },
  {
    id: "no-distance", habit: "part", name: "Left out the distance",
    thinking: "The force, the momentum or the mass is the part you can feel, so it seems like the whole story. The distance is easy to skip, because it doesn't do anything by itself.",
    why: [
      "Open a heavy door with one finger at the handle. Then try it with the same finger two centimeters from the hinge. You're pushing just as hard, but this time the door wins.",
      "You can see it in the units, too. Torque is measured in newton-meters, so newtons alone can't tell you how strongly something is being turned. Two forces can be equal and still make very different torques.",
    ],
    fix: "Before you calculate anything, write the distance from the pivot next to every force.",
    always: "Without a distance there's no torque, so look for the meters.",
  },
  {
    id: "whole-slanted", habit: "part", name: "Counted all of a slanted arrow",
    thinking: "You had the size of the arrow and the distance to the place, so you multiplied them. When the arrow points straight across, at right angles to the arm, that's exactly right.",
    why: [
      "Lean on the edge of an open door so that you're pushing straight toward the hinges. You can put your whole weight into it and the door won't swing. If force times distance were all that mattered, it would fly around.",
      "Most directions are somewhere between straight at the hinges and straight across. The more an arrow points along the arm, the less of it is left to do any turning.",
    ],
    fix: "Extend the arrow into a long straight line and find how close it passes to the pivot. That shortest distance is the lever arm, and it's the one that counts.",
    always: "Use the shortest distance from the pivot to the line of the arrow.",
  },
  {
    id: "along-for-across", habit: "direction", name: "Took the part along the arm",
    thinking: "You knew that only one part counts, and you did take a part. It just happened to be the other one, the part that points along the arm, and that one doesn't turn anything.",
    why: [
      "An extreme case will tell you. Push straight across the door, where the torque has to be as large as it can get. If your method gives zero there, it has picked the wrong part.",
      "The same goes for a grid. If you go out to the right and then push farther to the right, you're only pulling on the pin. A distance to the right needs a push up or down, and a height needs a push to the side.",
    ],
    fix: "Pair them crosswise: distance across with force up, and distance up with force across. If you have the angle between arm and force, use the sine.",
    always: "Only the part that points across the arm can turn it.",
  },
  {
    id: "twist-sign", habit: "direction", name: "Lost which way it turns",
    thinking: "You got the sizes right. But torques can work together or against each other, and the sizes alone don't tell you which.",
    why: [
      "Two children push on a door from opposite sides, equally hard and equally far from the hinge, and the door stays where it is. If their torques added up, it would fly open.",
      "You can try it with a sheet of paper. Hold it down with a pencil at the pivot, push it where the force pushes, and you'll see right away which way it turns.",
    ],
    fix: "For every force, ask which way it would turn the object on its own. Count counterclockwise as plus and clockwise as minus, and only then add them up.",
    always: "For every torque, ask whether it's clockwise or counterclockwise.",
  },
  {
    id: "equal-shares", habit: "everyday", name: "Shared the load evenly",
    thinking: "Two of them hold it up, so each should take half. That's what seems fair when two people carry a box, and when the load is in the middle it's even true.",
    why: [
      "Carry a table with a friend and put a heavy pot near your friend's end. Your friend groans, and you hardly notice it.",
      "Slide the pot all the way over to your friend's hands and you carry none of it. Slide it to your end and you carry all of it. In between, your share changes evenly with the position, so you only get half when it's exactly in the middle.",
    ],
    fix: "Use one of the two supports as the pivot, and let the torques around it cancel.",
    always: "The closer support carries more. Half each works only in the middle.",
  },
  {
    id: "other-point", habit: "viewpoint", name: "Measured from another point",
    thinking: "There are several distances in this problem, and each of them is right for something. You used one that starts or ends at a different place than this calculation needs.",
    why: [
      "One road sign says 3 km to town and the next one says 5 km. Both can be right, because they stand in different places, but if you put both numbers into one sum you won't get anything sensible.",
      "Say a weight on a plank is 1 m from one end and 3 m from the other. Around one end its arm is 1 m, and around the other it's 3 m. Within one calculation, all the arms have to start at the same point.",
    ],
    fix: "Mark your point with a cross in a sketch, and measure every distance again from there.",
    always: "Put one cross in the sketch and start every distance there.",
  },
  {
    id: "only-in-circles", habit: "picture", name: "Looked for a circle",
    thinking: "Angular momentum sounds like spinning, and something moving in a straight line isn't spinning. So it seems there's nothing to count.",
    why: [
      "Run straight past a lamppost and grab it with one hand, and you'll swing around it right away. The post only pulls you toward itself, and a pull like that makes no torque. So you must have had that angular momentum before you ever touched it.",
      "All the definition asks for is momentum and a line of motion that misses your point. It never mentions a circle.",
    ],
    fix: "Multiply the momentum by the shortest distance from your point to the line of motion. If the line misses your point, there is angular momentum.",
    always: "Use momentum times the distance to its line. You don't need a circle.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Used the wrong power of the distance",
    thinking: "Distance shows up in a lot of these rules, once in some of them and squared in others. It's easy to grab the version that belongs to the rule next door.",
    why: [
      "Take a full bottle in each hand and twist your body left and right, first with your elbows bent and then with your arms stretched out. The bottles are only about twice as far out, but it's far more than twice as hard, because each bottle now counts four times as much.",
      "There's a reason for each rule. In a torque, the distance comes in once, as the arm. In a moment of inertia, mass farther out has to move faster and it also has a longer arm, so the distance comes in twice.",
    ],
    fix: "Ask what the distance does here. If it's only the arm, it comes in once. If it sets both the speed and the arm, it comes in twice.",
    always: "Torque and angular momentum have r once. Moment of inertia has r squared.",
  },
  {
    id: "wrong-thing-stays", habit: "names", name: "Kept the wrong thing the same",
    thinking: "You remembered that something stays the same here, and that's the key idea. It just isn't the speed, the spin, the energy or the moment of inertia.",
    why: [
      "Sit on a swivel chair with your arms out and a heavy book in each hand, and have someone give you a spin. When you pull the books in, you go around faster, so the spin doesn't stay the same. And you can feel your arms working, so the energy doesn't either.",
      "What can't change without a torque from outside is the product, moment of inertia × spin. For a single object, it's mass × distance × sideways speed.",
    ],
    fix: "Write down the product before and the product after, and set them equal.",
    always: "With no outside torque, I × ω stays the same, not ω and not the energy.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left something out",
    thinking: "One thing in the question stands out, and you worked with that. But something quieter belongs in there too: a second force, a second mass, the object's own weight, or a number that changes along with the first.",
    why: [
      "Hold a broom level by the very end of its stick. It's hard work even though nothing is hanging on it, because the broom's own weight makes a torque on your wrist, just like any other weight would.",
      "It's always the total that decides. The sum of all the torques tells you whether something starts to turn, and the sum over all the masses tells you how hard it is to turn.",
    ],
    fix: "Before you calculate, list everything that pushes, everything that has mass and everything that changes. Then check off each one as you use it.",
    always: "List everything that pushes or has mass, and then add.",
  },
  {
    id: "upside-down", habit: "sums", name: "Combined the numbers the wrong way around",
    thinking: "You had the right numbers and the right idea, but they went together the wrong way around. Maybe you divided where you should have multiplied, or the wrong number ended up on top.",
    why: [
      "A crowbar shows how to catch this. If you make the handle twice as long, you need half the push. If your formula says twice the push, it has to be upside down, because then a short crowbar would be the better tool.",
      "This works for any formula. Imagine one of the numbers becoming huge, and ask whether the answer should grow or shrink. You can nearly always tell that much without a formula.",
    ],
    fix: "Before you trust the result, ask yourself in words: if there's more of this, should there be more or less of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and it belongs to this problem. It's a number from partway through, though, and it feels like the answer because it took some work to get there.",
    why: [
      "The units will tell you. A torque is in newton-meters, a turning speed is in radians per second, and an angular acceleration is in radians per second, every second. If the question asks for one of these, the other two can't be the answer.",
      "For example, a wheel that gains 3 radians per second every second is turning at 3 after one second and at 30 after ten. So the 3 alone doesn't tell you how fast it's turning.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
];

const TURN = 2 * Math.PI, rad = (degrees: number): number => (degrees * Math.PI) / 180;
/** Inside a sum or product a negative number stands in brackets. */
const inner = (x: number): string => (x < 0 ? `(${n(x)})` : n(x));
/** "1 turn a second", "3 turns a second". */
const withUnit = (x: number, unit: string, digits = 3): string => `${n(x, digits)} ${n(x, digits) === "1" ? unit.replace(/^(turn|radian|year)s/, "$1") : unit}`;
/** Loads on a bridge are easier to follow when all their digits stand there. */
const full = (x: number): string => (Number.isInteger(x) && x >= 1e6 ? x.toLocaleString("en-US") : n(x));
const RATE = "radians per second", SPIN = "turns a second";
const inRate = (text: string): string => `${text} ${text === "1" ? "radian" : "radians"} per second`, rate = (x: number): string => inRate(n(x)), spin = (x: number, digits = 3): string => withUnit(x, SPIN, digits);
/**
 * A number from the middle of the way. It gets as many digits as the next sums need to come out as they are written:
 * `next` works them out from it, and `digits` says how many digits their results show.
 */
function fit(x: number, next: (x: number) => number[], digits = 3): string {
  if (n(x) === n(x, 5)) return n(x);
  const whole = next(x), same = (y: number, i: number) => { const k = n(whole[i]) === n(whole[i], 5) ? 5 : digits; return round(y, k) === round(whole[i], k); };
  return n(x, [3, 4].find((d) => next(round(x, d)).every(same)) ?? 5);
}
/** "a 12", "an 80". */
const an = (x: number): string => `${/^(8|11(?!\d)|18(?!\d))/.test(n(x)) ? "an" : "a"} ${n(x)}`;
/** Whole sides of right triangles: across, up, and the long side. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17]] as const;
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
  const choose = r.chance(0.3), shown = choose ? pickThree(r, right.value, wrong) : wrong, text = (x: number) => (choose ? { text: withUnit(Number.isInteger(x) ? x : round(x), typed.unit) } : {});
  return { ...rest, ...(!choose && { typed }), right: { ...right, ...text(right.value) }, wrong: shown.map(([value, why, mistake, ...work]) => ({ value, why, mistake, ...(work.length > 0 && { work }), ...text(value) })) };
}

/**
 * Writes the parts of a sum and its result with equally many decimals, so that the sum comes out right as it stands there.
 * A part that is taken away is negative. Numbers that end by themselves keep all their decimals.
 */
function lined(parts: number[], total: number): string[] {
  const all = [...parts, total], small = Math.min(...all.filter((x) => x !== 0).map(Math.abs)), least = Math.min(5, Math.max(0, 3 - 1 - Math.floor(Math.log10(small) + 1e-9)));
  const at = (x: number, places: number) => Number(x.toFixed(places)), sum = (places: number) => parts.reduce((a, x) => a + at(x, places), 0);
  const exact = [0, 1, 2, 3, 4, 5].find((places) => all.every((x) => Math.abs(at(x, places) - x) < 1e-9)), fits = [least, least + 1, least + 2].find((places) => places < 6 && Math.abs(sum(places) - at(total, places)) < 1e-9);
  const places = exact ?? fits ?? Math.min(5, least + 1);
  return [...parts.map((x) => at(x, places)), sum(places)].map((x) => n(Math.abs(at(x, places)), 6));
}
/** "200 − 173.3 = 26.7" */
const minus = (a: number, b: number): string => { const [x, y, left] = lined([a, -b], a - b); return `${x} − ${y} = ${left}`; };
/** Two things push each other apart, a little in every step, and then glide. How far has the first gone when the second is at `stop`? */
function apart(first: number, second: number, stop: number): number {
  const push = (second * stop) / 400_000;
  let [a, b, va, vb] = [0, 0, 0, 0];
  for (let i = 0; b < stop && i < 1e6; i++) { if (i < 100) { va += push / first; vb += push / second; } a += va; b += vb; }
  return a;
}
/** Where a point at distance r is after a tiny moment tells how fast it moves. */
const speedOnWheel = (r: number, w: number): number => { const t = 1e-4 / w; return Math.hypot(r * Math.cos(w * t) - r, r * Math.sin(w * t)) / t; };
/** Turn a board by a tiny angle around (a, b) and see how much work the force (P, Q) at (x, y) does. */
function twistByWork(x: number, y: number, P: number, Q: number, a = 0, b = 0): number {
  const t = 1e-5, at = (s: number) => [a + (x - a) * Math.cos(s) - (y - b) * Math.sin(s), b + (x - a) * Math.sin(s) + (y - b) * Math.cos(s)], [x1, y1] = at(-t), [x2, y2] = at(t);
  return (P * (x2 - x1) + Q * (y2 - y1)) / (2 * t);
}
/** Follows an orbit in small steps from its one end to the other, and says how fast it moves there. */
function speedAtOtherEnd(from: number, to: number, v: number): number {
  const gm = (v * v * from * (from + to)) / (2 * to);
  const end = moving({ x: from, vy: v }, (b) => { const r3 = Math.hypot(b.x, b.y) ** 3; return [(-gm * b.x) / r3, (-gm * b.y) / r3]; }, (b) => b.t > 0 && b.y <= 0, 0.012 * Math.sqrt(Math.min(from, to) ** 3 / gm));
  return Math.hypot(end.vx, end.vy);
}
/** Pulls two weights inward in small steps. The sideways push of the arms speeds the body up, and the pull inward does work. */
function pullIn(body: number, m: number, from: number, to: number, w0: number): { w: number; work: number } {
  const steps = 1500, q = (to / from) ** (1 / steps);
  let [w, work, at] = [w0, 0, from];
  for (let i = 0; i < steps; i++, at *= q) {
    const dr = at * (q - 1), middle = at + dr / 2, change = (rr: number, ww: number) => (-4 * m * rr * ww * dr) / (body + 2 * m * rr * rr), half = w + change(at, w) / 2;
    work -= 2 * m * middle * half * half * dr;
    w += change(middle, half);
  }
  return { w, work };
}
/** The area that the line from you to a passing thing sweeps over in one second, from the three sides of the triangle. */
function swept(d: number, v: number): number {
  const a = Math.hypot(3 * d, d), b = Math.hypot(3 * d + v, d), s = (a + b + v) / 2;
  return Math.sqrt(s * (s - a) * (s - b) * (s - v));
}
/** Spins something up from rest in small steps. */
function spinUp(alpha: number, time: number): { w: number; angle: number } {
  let [w, angle] = [0, 0];
  const dt = time / 200;
  for (let i = 0; i < 200; i++) { angle += (w + (alpha * dt) / 2) * dt; w += alpha * dt; }
  return { w, angle };
}

const ideas: Idea[] = [
  {
    id: "center-carries-on", name: "The center carries on",
    spot: "Several pieces push or pull on each other: someone throws something, something bursts, somebody walks along a boat. The question asks where the pieces go, or what the center of mass does.",
    teach: [
      "Stand at the back of a light raft on a still pond and walk to the front. The raft slides backward under your feet, and you can't avoid it. To walk forward you have to push something backward, and here that something gives way.",
      "Say your mass is 60 kg and the raft's is 120 kg. Then 60 × your distance one way always equals 120 × the raft's distance the other way. By the time you've come 2 m forward over the water, the raft has gone 1 m back, and the center of mass of the two of you hasn't moved at all.",
      "That's because pushes come in pairs. Your feet push the raft, and the raft pushes your feet just as hard the opposite way. When you add up all the pushes on all the pieces, each pair gives zero, and only the pushes from outside are left. They move the center as if all the mass were sitting there: total outside force = total mass × acceleration of the center.",
      "So the pieces can fly apart, crash or hold on to each other. If the center was at rest, it stays at rest, and if it was flying along a curve, it keeps following that curve.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 2, mass2: 4, bounciness: 1, velocity1: 3, velocity2: 0 }, sliders: ["bounciness"] },
      guess: "A 2 kg cart at 3 m/s runs into a 4 kg cart at rest. Before the crash, the center of mass of the two moves at 2 × 3 / 6 = 1 m/s. What will it do after a springy crash? And what if the carts stick together? Try bounciness 1, then 0.",
      saw: "With bounciness 1, the orange cart goes back at 1 m/s and the green one leaves at 2 m/s. That gives (4 × 2 − 2 × 1) / 6 = 1 m/s for the center. With bounciness 0, both roll on together at 1 m/s. The crash happens entirely inside the pair, so the center moves the same way in both cases.",
    },
    plan: [
      "Draw a line around everything that belongs together.",
      "Ask what pushes from outside. If nothing does, the center stays at rest or keeps its velocity.",
      "Work out where the center is, or where it would have gone without the burst.",
      "Measure from the center, and set mass × distance equal on its two sides.",
      "Check that the lighter piece goes farther.",
    ],
    say: {
      ask: "You're sitting in a boat without oars on a calm lake. Can you get to shore by running back and forth and jumping inside the boat?",
      points: ["Your pushes on the boat are inside forces", "The boat pushes back on you just as hard", "The center of mass of you and the boat stays where it is", "It would help to throw something out, or to paddle with your hands"],
      model: "Not if the boat glides freely on the water. When I run one way, the boat slides the other way, and the center of mass of the two of us stays where it is, because all my pushes are inside forces. I'd have to push on something outside, like the water. Or I could throw my shoes out, away from the shore, and drift slowly toward it.",
    },
    step: "Can you move with nothing to push on?",
    before: { lesson: "momentum", what: "why pushes come in pairs, and why whatever one object gains the other loses" },
    make: (r, level): Made | null => {
      const [a, b] = r.some(PEOPLE, 2);
      if (level === 1) {
        const M0 = r.pick([160, 180, 200, 210, 220, 240]), tool = r.pick(["wrench", "drill", "camera", "bag of tools", "spare battery"]);
        const [M, m, d, heavy, light, story] = r.pick([
          [M0, r.pick([2, 3, 4, 5, 6, 8]), r.pick([6, 8, 10, 12, 15, 20, 24, 30]), "the astronaut", `the ${tool}`, (x: number, y: number) => `An astronaut with a mass of ${x} kg, spacesuit included, is floating at rest in space and throws away ${an(y)} kg ${tool}.`],
          [r.pick([60, 65, 70, 80, 90]), r.pick([30, 35, 40, 45, 50]), r.pick([3, 4, 5, 6, 8]), a, b, (x: number, y: number) => `${a} (${x} kg) and ${b} (${y} kg) stand still on smooth ice and push off from each other.`],
          [r.pick([2000, 3000, 4000, 5000]), r.pick([100, 200, 250, 400, 500]), r.pick([20, 30, 40, 50, 80]), "the spacecraft", "the satellite", (x: number, y: number) => `A spring pushes ${an(y)} kg satellite away from ${an(x)} kg spacecraft. Both were floating at rest.`],
          [r.pick([60, 80, 90, 100, 120]), r.pick([12, 15, 20, 25, 30]), r.pick([1.2, 1.5, 1.8, 2, 2.4]), "the raft", "the dog", (x: number, y: number) => `${capital(an(y))} kg dog jumps off ${an(x)} kg raft that's at rest on calm water. Ignore the drag of the water.`],
        ] as const);
        // Either the way of the light one is known, or the way of the heavy one.
        const back = r.chance(0.35), [know, mk, far, seek, ms] = back ? [heavy, M, round((d * m) / M, 1), light, m] : [light, m, d, heavy, M], ans = (mk * far) / ms;
        return either(r, {
          question: `${story(M, m)} When ${know} is ${n(far)} m from the starting point, how far is ${seek} from that point, on the other side?`,
          right: { value: ans, why: `Mass × distance is the same on both sides. That's ${n(mk)} × ${n(far)} = ${n(mk * far)}, and ${n(mk * far)} / ${n(ms)} = ${n(ans)} m.` },
          wrong: [
            [far, `The two pushes are equal, but ${seek} is ${back ? "lighter and gets more" : "heavier and gets less"} speed from the same push.`, "equal-push-equal-way", `${capital(know)} moves ${n(far)} m, so ${seek} moves ${n(far)} m.`],
            [(far * ms) / mk, `The masses are swapped. The heavier one has to move the shorter distance.`, "upside-down", `${n(ms)} × ${n(far)} / ${n(mk)} = ${n((far * ms) / mk)} m`],
            back
              ? [mk * far, "That's mass × distance for one side, not a distance yet. Divide it by the mass on the other side.", "stopped-early", `${n(mk)} × ${n(far)} = ${n(mk * far)}`]
              : [0, `You can't push something away without being pushed back. ${capital(heavy)} moves too, just not as far.`, "one-part-only", `Only ${light} moves.`],
            [(mk * far) / (M + m), `You used ${n(far)} m as the distance between the two, but it's measured from the starting point.`, "other-point", `${n(mk)} × ${n(far)} / ${n(M + m)} = ${n((mk * far) / (M + m))} m`],
          ],
          typed: { unit: "m", hint: "The center of mass stays at the starting point, so mass × distance is the same on both sides of it." },
          solution: ["The two only push on each other, so their center of mass stays where it was, at the starting point.", `Measured from there, mass × distance is the same on both sides. On one side it's ${n(mk)} × ${n(far)} = ${n(mk * far)}.`, `So the other distance is ${n(mk * far)} / ${n(ms)} = ${n(ans)} m.`],
          sense: `${capital(heavy)} has ${n(M / m, 2)} times the mass, so the distance on that side should be ${n(M / m, 2)} times shorter.`,
          proof: () => apart(ms, mk, far),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const m = r.pick([40, 50, 60, 70, 75, 80]), M = r.pick([100, 120, 150, 180, 200, 250, 300]), L = r.pick([3, 4, 5, 6, 8]), boat = r.pick(["raft", "flat boat", "floating platform"]), ans = (m * L) / (m + M);
          return either(r, {
            question: `${a} (${m} kg) stands at one end of ${an(M)} kg ${boat} that's at rest on calm water. The ${boat} is ${L} m long, and ${a} walks to the other end. How far does the ${boat} slide over the water? Ignore the drag of the water.`,
            right: { value: ans, why: `Say it slides a distance s. Then ${a} moves ${L} − s forward over the water, and ${m} × (${L} − s) = ${M} × s. So s = ${m * L} / ${m + M} = ${n(ans)} m.` },
            wrong: [
              [(m * L) / M, `You used ${L} m as the distance over the water. But ${a} walks ${L} m along the ${boat}, which is sliding back the whole time.`, "other-point", `${m} × ${L} = ${M} × s`, `s = ${m * L} / ${M} = ${n((m * L) / M)} m`],
              [L / 2, `You gave each of them half of the ${L} m. The ${boat} is heavier, so it moves less than half.`, "equal-push-equal-way", `${L} / 2 = ${n(L / 2)} m`],
              [(M * L) / (m + M), `That's how far ${a} moves over the water. The ${boat} is heavier, so it has to move the shorter distance.`, "upside-down", `${M} × ${L} / ${m + M} = ${n((M * L) / (m + M))} m`],
            ],
            typed: { unit: "m", hint: `Say the ${boat} slides a distance s. How far has ${a} moved then, as seen from the shore?` },
            solution: [`Only ${a} and the ${boat} push on each other, so their center of mass stays where it is over the water.`, `Say the ${boat} slides back a distance s. ${a} walks ${L} m along it, so seen from the shore, that's only ${L} − s forward.`, `Mass × distance is the same for both, so ${m} × (${L} − s) = ${M} × s.`, `That gives ${m * L} = ${m + M} × s, so s = ${n(ans)} m.`],
            sense: `${a} moves ${n(L - ans)} m forward over the water. Add the two distances and you get ${L} m, as you should.`,
            proof: () => { const center = (person: number, middle: number) => (m * person + M * middle) / (m + M); return solve((s) => center(L - s, L / 2 - s) - center(0, L / 2), 0, L); },
          });
        }
        if (kind === 1) {
          const m1 = r.pick([40, 45, 50, 60, 70, 80, 90]), m2 = r.pick([30, 40, 50, 60, 75, 90]), D = r.pick([6, 8, 10, 12, 15, 20]), ans = (m2 * D) / (m1 + m2), place = r.pick(["on smooth ice", "in space, floating still"]);
          if (Math.abs(m1 / m2 - 1) < 0.2) return null;
          return either(r, {
            question: `${a} (${m1} kg) and ${b} (${m2} kg) are ${D} m apart ${place}, with a light rope between them. ${a} pulls the rope in hand over hand while ${b} just holds on. How far from ${a}'s starting point do they meet?`,
            right: { value: ans, why: `They meet at their center of mass, which doesn't move. It's ${m2} × ${D} / ${m1 + m2} = ${n(ans)} m from where ${a} started.` },
            wrong: [
              [D / 2, "The rope pulls equally hard on both of them, but the lighter one gets more speed from that and goes farther.", "equal-push-equal-way", `${D} / 2 = ${n(D / 2)} m`],
              [(m1 * D) / (m1 + m2), `That's the distance from where ${b} started. The heavier one moves the shorter distance.`, "upside-down", `${m1} × ${D} / ${m1 + m2} = ${n((m1 * D) / (m1 + m2))} m`],
              [D, `${a} does the pulling, but the rope pulls on ${b} just as hard, so they both move.`, "one-part-only", `Only ${a} moves, all ${D} m.`],
            ],
            typed: { unit: "m", hint: "All the pulling is inside. Which point can't move, no matter who pulls?" },
            solution: ["The rope and the hands are all inside, so the center of mass of the two stays where it is.", "When they meet, they're both at the center of mass, so that's the place we need to find.", `Measure from where ${a} started. ${a} counts ${m1} × 0, and ${b} counts ${m2} × ${D} = ${m2 * D}.`, `Divide by the total mass: ${m2 * D} / ${m1 + m2} = ${n(ans)} m.`],
            sense: `The lighter one, ${m1 < m2 ? a : b}, goes farther. It makes no difference who does the pulling.`,
            proof: () => { let [x, y, vx, vy] = [0, D, 0, 0]; const dt = 0.002; while (x < y) { vx += (50 / m1) * dt; vy -= (50 / m2) * dt; x += vx * dt; y += vy * dt; } return x; },
          });
        }
        const m1 = r.int(1, 5), m2 = r.not(1, 5, [m1]), X = 10 * r.int(9, 20), x1 = X + 10 * r.not(-6, 6, [0, 1, -1]), ans = ((m1 + m2) * X - m1 * x1) / m2;
        if (ans < 10 || ans > 400 || m1 / m2 > 3) return null;
        const M = m1 + m2, thing = r.pick(["firework shell", "signal rocket", "model rocket, already out of fuel,"]);
        return either(r, {
          question: `${capital(an(M))} kg ${thing} would land ${X} m from its launch point. In flight it bursts into pieces of ${m1} kg and ${m2} kg, which land at the same moment. The ${m1} kg piece comes down ${x1} m from the launch point. How far from the launch point does the other one land? Ignore the air.`,
          right: { value: ans, why: `The center of mass still comes down at ${X} m. So ${m1} × ${x1} + ${m2} × x = ${M} × ${X}, which gives x = ${n(ans)} m.` },
          wrong: [
            [2 * X - x1, `You put it just as far on the other side of ${X} m. That would be right if the two pieces had the same mass.`, "equal-push-equal-way", `${X} ${plus(X - x1)} = ${n(2 * X - x1)} m`],
            [X + ((X - x1) * m2) / m1, "The masses are swapped. The heavier piece has to land closer to the center of mass.", "upside-down", `${Math.abs(X - x1)} × ${m2} / ${m1} = ${n(Math.abs(((X - x1) * m2) / m1))}`, `${X} ${plus(((X - x1) * m2) / m1)} = ${n(X + ((X - x1) * m2) / m1)} m`],
            [X, `That's where the center of mass comes down. One piece landed ${x1 < X ? "short of" : "beyond"} it, so the other has to make up for that.`, "stopped-early", `It lands where the whole thing would have landed: ${X} m`],
          ].filter(([value]) => Number(value) > 0) as Draft["wrong"],
          typed: { unit: "m", hint: "Where does the center of mass come down? The average position of the pieces, weighted by mass, has to be there." },
          solution: [`The burst is all inside, so the center of mass flies on as if nothing had happened and comes down at ${X} m.`, `The first piece lands ${Math.abs(X - x1)} m ${x1 < X ? "short of" : "beyond"} that point. On its side, mass × distance is ${m1} × ${Math.abs(X - x1)} = ${m1 * Math.abs(X - x1)}.`, `The other side has to match, so the second piece lands ${m1 * Math.abs(X - x1)} / ${m2} = ${n((m1 * Math.abs(X - x1)) / m2)} m ${x1 < X ? "beyond" : "short of"} the point.`, `That's at ${x1 < X ? `${X} + ${n(ans - X)} = ${n(ans)}` : minus(X, X - ans)} m.`],
          sense: `The ${m1 < m2 ? "lighter" : "heavier"} piece is ${Math.abs(X - x1)} m from the center and the other one is ${n(Math.abs(ans - X))} m away. The lighter one is farther off, as it should be.`,
          proof: () => { const place = (x: number) => { let sum = 0; for (let i = 0; i < m1; i++) sum += x1; for (let i = 0; i < m2; i++) sum += x; return sum / M; }; return solve((x) => place(x) - X, -1000, 2000); },
        });
      }
      if (r.chance(0.5)) {
        const m1 = r.int(1, 5), m2 = r.not(1, 5, [m1]), M = m1 + m2, R = 20 * r.int(5, 15), ans = R / 2 + ((R / 2) * M) / m2;
        if (m1 / m2 > 3) return null;
        return either(r, {
          question: `${capital(an(M))} kg firework shell would come down ${R} m from its launch point. At the very top of its flight it bursts into two pieces. One of them, ${m1} kg, stops dead and falls straight down. How far from the launch point does the other piece, ${m2} kg, land? Ignore the air.`,
          right: { value: ans, why: `The first piece lands right below the top, at ${n(R / 2)} m. The center of mass still comes down at ${R} m, so ${m1} × ${n(R / 2)} + ${m2} × x = ${M} × ${R}, and x = ${n(ans)} m.` },
          wrong: [
            [1.5 * R, "You put it as far beyond the center of mass as the first piece is short of it. That would be right if the two pieces had the same mass.", "equal-push-equal-way", `${R} + ${n(R / 2)} = ${n(1.5 * R)} m`],
            [R, `That's where the center of mass comes down. The first piece falls short of it, so the other one has to go beyond it.`, "stopped-early", `It lands where the whole shell would have landed: ${R} m`],
            [((R / 2) * M) / m2, "That's measured from the point below the burst. The question asks for the distance from the launch point.", "other-point", `${n(R / 2)} × ${M} / ${m2} = ${n(((R / 2) * M) / m2)} m`],
            [R + ((R / 2) * m2) / m1, "The masses are swapped. The heavier piece has to land closer to the center of mass.", "upside-down", `${n(R / 2)} × ${m2} / ${m1} = ${n(((R / 2) * m2) / m1)}`, `${R} + ${n(((R / 2) * m2) / m1)} = ${n(R + ((R / 2) * m2) / m1)} m`],
          ],
          typed: { unit: "m", hint: "The top is halfway along. Where does the first piece land, and where does the center of mass come down?" },
          solution: [`Without air the top is exactly halfway along, so the first piece lands at ${R} / 2 = ${n(R / 2)} m.`, `The burst is all inside, so the center of mass flies on and comes down at ${R} m. Both pieces fall from the same height, starting with no speed up or down, so they land at the same moment.`, `The first piece is ${n(R / 2)} m short of the center, which makes mass × distance ${m1} × ${n(R / 2)} = ${n((m1 * R) / 2)}.`, `So the other one lands ${n((m1 * R) / 2)} / ${m2} = ${n((m1 * R) / 2 / m2)} m beyond it, at ${R} + ${n((m1 * R) / 2 / m2)} = ${n(ans)} m.`],
          sense: `After the burst, the ${m2} kg piece has all the forward momentum of the ${M} kg shell. So it's faster than before and has to land beyond ${R} m.`,
          // Another way: momentum. The piece that flies on takes over all of it.
          proof: () => {
            const vx = 20, start = { vx, vy: (g * R) / (2 * vx) }, top = moving(start, () => [0, -g], (q) => q.vy <= 0, 0.0005);
            return moving({ x: top.x, y: top.y, vx: (M * vx) / m2, vy: 0 }, () => [0, -g], (q) => q.y <= 0, 0.0005).x;
          },
        });
      }
      const m1 = r.pick([40, 50, 60, 70, 80]), m2 = r.pick([30, 45, 55, 65, 75, 90]), F = r.pick([20, 30, 40, 50, 60, 80]), T = r.pick([50, 70, 90, 100, 120, 150]), who = r.pick(PEOPLE.filter((p) => p !== a && p !== b)), ans = F / (m1 + m2);
      if (T / F < 1.2) return null;
      return either(r, {
        question: `On smooth ice, ${a} (${m1} kg) and ${b} (${m2} kg) hold the two ends of a light rope, and each pulls on it with ${T} N. At the same time, ${who} pushes ${a} toward ${b} with ${F} N. What is the acceleration of the center of mass of ${a} and ${b}?`,
        right: { value: ans, why: `Only the push of ${F} N comes from outside, so it's ${F} / (${m1} + ${m2}) = ${n(ans)} m/s².` },
        wrong: [
          [(F + T) / (m1 + m2), `The rope pulls ${a} one way and ${b} the other way, each with ${T} N. For the two of them together, that adds up to zero.`, "inside-moves-it", `${F} + ${T} = ${F + T} N`, `${F + T} / ${m1 + m2} = ${n((F + T) / (m1 + m2))} m/s²`],
          [F / m1, `You divided by ${a}'s mass alone. The center of mass belongs to both of them, so both masses count.`, "one-part-only", `${F} / ${m1} = ${n(F / m1)} m/s²`],
          [(F + T) / m1, `That's the acceleration of ${a} alone. The question is about the center of mass of both.`, "stopped-early", `(${F} + ${T}) / ${m1} = ${n((F + T) / m1)} m/s²`],
        ],
        typed: { unit: "m/s²", hint: "Which of these forces come from outside the two of them? And how much mass does that force have to move?" },
        solution: [`Treat ${a}, ${b} and the rope as one object. The pulls of the rope are inside it. They come as a pair, ${T} N one way and ${T} N the other way, so they cancel.`, `From outside, only ${who} pushes along the ice, with ${F} N.`, `Total outside force = total mass × acceleration of the center, so the acceleration is ${F} / ${m1 + m2} = ${n(ans)} m/s².`],
        sense: `${a} accelerates at ${n((F + T) / m1)} m/s², and ${b} comes the other way at ${n(T / m2)} m/s². Their center of mass picks up speed more slowly than either of them.`,
        proof: () => { const run = (force: number, m: number) => moving({}, () => [force / m, 0], (q) => q.t > 0.995, 0.01).vx; return (m1 * run(F + T, m1) + m2 * run(-T, m2)) / (m1 + m2); },
      });
    },
  },
  {
    id: "speed-and-angle", name: "From turning to speed",
    spot: "Something turns on an axle, and the question asks how fast or how far a point on it moves. Think of wheels, belts, blades or a carousel.",
    teach: [
      "A dog runs around a post on a tight leash, 3 m long. By the time it has run 3 m, exactly one leash length, the leash has swung through one radian, which is about 57 degrees. The whole circle is 2π leash lengths long, a little more than six, so a full turn is 2π radians.",
      "Now let the leash swing through one radian every second. The dog covers one leash length each second, so it runs at 3 m/s, while a beetle sitting halfway along the leash only moves at 1.5 m/s. If the leash swings at two radians per second instead, they both go twice as fast. That's the whole rule: speed = distance from the axle × radians per second, or v = r ω.",
      "So a wheel has just one ω, but every distance from the axle has its own speed. With a belt or a chain it's the other way around. The belt runs over both wheels at one speed, so the two rims move equally fast, and the small wheel has to turn faster to keep up.",
    ],
    see: {
      demo: { widget: "skater" },
      guess: "With the arms 0.8 m out, the skater makes 0.5 turns a second. That's 3.14 radians per second, so the weights move at 0.8 × 3.14 = 2.5 m/s. When you pull the arms in to 0.2 m, the spin gets about three times as fast. Do the weights speed up too?",
      saw: "The spin goes up to 1.53 turns a second, which is 9.6 radians per second. But 0.2 × 9.6 is only 1.9 m/s. The skater turns three times as fast, and yet the weights move more slowly than they did at the start, because they're four times closer to the axis.",
    },
    plan: [
      "Check whether the turning is given in radians per second. If not, multiply the turns by 2π, and divide by 60 if they're per minute.",
      "Find the distance r from the axle to the point you're asked about.",
      "Use r × ω for the speed, and r × angle for the distance along the circle.",
      "Two points on one wheel share the same ω. Two rims under one belt share the same speed.",
    ],
    say: {
      ask: "On a merry-go-round, who goes faster, the child on the outer horse or the one on the inner horse?",
      points: ["Both take the same time to go around once", "Both turn through the same angle each second", "The outer child has a longer circle to cover", "So the outer child moves faster in meters per second"],
      model: "It depends on what you mean by faster. They both take the same time to go around, so their turning speed is the same. But the outer child has a longer circle to cover in that time and moves more meters every second. If you sit twice as far out, you move twice as fast.",
    },
    step: "Measuring a turn",
    before: { lesson: "vectors", what: "how radians measure an angle by the length of an arc" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, point, dist, spins] = r.pick([
          ["A wind turbine turns", "the tip of a blade", [40, 45, 50, 60], [1, 1.2, 1.5]], ["A ceiling fan turns", "the tip of a blade", [0.5, 0.6, 0.7], [8, 10, 12, 15]], ["A carousel turns", "a wooden swan", [2, 3, 4, 5, 6], [0.4, 0.6, 0.8]],
          ["A Ferris wheel turns", "a cabin", [10, 12, 15, 20], [0.1, 0.12, 0.15]], ["A bicycle wheel spins", "the rim", [0.3, 0.32, 0.35], [10, 15, 20, 25]], ["A hammer thrower turns", "the hammer", [1.8, 2], [10, 11, 12, 13]],
          ["The drum of a washing machine spins", "a wet sock against its wall", [0.22, 0.25, 0.3], [80, 100, 120]], ["A playground merry-go-round turns", "a child at its edge", [1.5, 1.8, 2], [1.5, 2, 2.5]],
        ] as const);
        const d = r.pick(dist), w = r.pick(spins), v = d * w, around = fit(TURN * d, (q) => [v / q]);
        if (r.chance(0.6)) return either(r, {
          question: `${thing} at ω = ${rate(w)}. How fast is ${point} moving, ${n(d)} m from the axis?`,
          right: { value: v, why: `Each radian moves it ${n(d)} m along its circle, and it turns through ${withUnit(w, "radians")} each second. So v = ${n(d)} × ${n(w)} = ${n(v)} m/s.` },
          wrong: [
            [w, `${n(w)} is the turning speed in radians per second. The speed in meters per second depends on how far out you are.`, "turning-for-speed", `v = ω = ${n(w)}`],
            [TURN * v, "You'd need the 2π if ω counted turns, but it already counts radians.", "turns-not-radians", `2π × ${n(d)} × ${n(w)} = ${n(TURN * v)} m/s`],
            [w / d, "You divided by the distance. That would make a point near the axis the fastest one.", "upside-down", `${n(w)} / ${n(d)} = ${n(w / d)}`],
          ],
          typed: { unit: "m/s", hint: "In one radian, a point moves along by one radius." },
          solution: [`In one radian, a point moves along its circle by its own distance from the axis, which is ${n(d)} m here.`, `It turns through ${withUnit(w, "radians")} each second, so v = ${n(d)} × ${n(w)} = ${n(v)} m/s.`],
          sense: `One full turn takes ${n(TURN / w, 2)} s, and the circle is ${n(TURN * d, 2)} m around.`,
          proof: () => speedOnWheel(d, w),
        });
        return either(r, {
          question: `${thing} steadily, and ${point}, ${n(d)} m from the axis, moves at ${n(v)} m/s. What is the turning speed ω?`,
          right: { value: w, why: `Since v = r ω, we get ω = ${n(v)} / ${n(d)} = ${rate(w)}.` },
          wrong: [
            [v, `${n(v)} is the speed in meters per second. The turning speed tells you how many radii that is.`, "turning-for-speed", `ω = v = ${n(v)}`],
            [v * d, "You multiplied by the distance. But the farther out a point is, the less turning it takes to give it this speed.", "upside-down", `${n(v)} × ${n(d)} = ${n(v * d)}`],
            [w / TURN, "That's the number of turns each second. Each turn is 2π radians.", "turns-not-radians", `Once around: 2π × ${n(d)} = ${around} m`, `${n(v)} / ${around} = ${n(w / TURN)}`],
          ],
          typed: { unit: RATE, hint: "How many radii does the point move along its circle each second?" },
          solution: [`In one radian, the point moves along by one radius, ${n(d)} m.`, `In one second it moves ${n(v)} m, which is ${n(v)} / ${n(d)} = ${n(w)} ${w === 1 ? "radius" : "radii"}. So ω = ${rate(w)}.`],
          sense: `That's ${spin(w / TURN, 2)}, or one turn every ${n(TURN / w, 2)} s.`,
          proof: () => solve((x) => speedOnWheel(d, x) - v, 0.001, 1000),
        });
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const [thing, point, dist, rates] = r.pick([
            ["A circular saw blade makes", "a tooth", [0.08, 0.1, 0.12, 0.15], [3000, 4000, 4500, 5000]], ["A hard disk makes", "a spot at its edge", [0.03, 0.045], [5400, 7200]], ["A washing machine drum makes", "a button against its wall", [0.22, 0.25], [800, 1000, 1200, 1400]],
            ["A car wheel makes", "a stone in the tread", [0.3, 0.32], [400, 500, 600, 800]], ["A record makes", "a speck of dust", [0.06, 0.1, 0.14], [33.3, 45, 78]], ["A helicopter rotor makes", "the tip of a blade", [5, 6, 7], [250, 300]], ["A children's carousel makes", "a wooden camel", [2, 3, 4], [5, 6, 8]],
          ] as const);
          const d = r.pick(dist), rpm = r.pick(rates), w = (TURN * rpm) / 60, v = w * d, each = fit(rpm / 60, (q) => [TURN * q, q * d]), omega = fit(w, (q) => [q * d]);
          return either(r, {
            question: `${thing} ${n(rpm)} turns a minute. How fast is ${point} moving, ${n(d)} m from the axle${thing.startsWith("A car") && !thing.startsWith("A carousel") ? ", as measured from the axle" : ""}?`,
            right: { value: v, why: `${n(rpm)} turns a minute is ${each} a second, and 2π × ${each} = ${inRate(omega)}. Multiply by ${n(d)} m and you get ${n(v)} m/s.` },
            wrong: [
              [(rpm / 60) * d, "You put turns into v = r ω. A turn is 2π radians, so your answer comes out more than six times too small.", "turns-not-radians", `${n(rpm)} / 60 = ${each}`, `${each} × ${n(d)} = ${n((rpm / 60) * d)} m/s`],
              [w, `That's ω, in radians per second. Each radian moves the point ${n(d)} m, so you still have to multiply.`, "turning-for-speed", `2π × ${n(rpm)} / 60 = ${omega}`],
              [w * d * 60, "That's how many meters it covers in a minute. The question asks for meters per second.", "stopped-early", `2π × ${n(d)} × ${n(rpm)} = ${n(w * d * 60)}`],
            ],
            typed: { unit: "m/s", hint: "Find the turns per second first, then radians per second, then meters per second." },
            solution: [`In one second it makes ${n(rpm)} / 60 = ${each} turns.`, `Each turn is 2π radians, so ω = 2π × ${each} = ${inRate(omega)}.`, `Each radian moves the point ${n(d)} m along, so v = ${n(d)} × ${omega} = ${n(v)} m/s.`],
            sense: `That's ${n(v * 3.6, 2)} km/h, ${v > 60 ? "so fast that parts like this have to be built very carefully" : v < 0.8 ? "slower than a walk" : v < 2 ? "about walking speed" : v < 4 ? "like a slow run" : "quick, but nothing unusual for something like this"}.`,
            proof: () => { const sides = 2000; return (sides * 2 * d * Math.sin(Math.PI / sides) * rpm) / 60; },
          });
        }
        const [thing, one, two, near, far, v0] = r.pick([
          ["On a wind turbine blade", "a spot", "the tip", [10, 15, 20, 25], [50, 60, 75], [10, 12, 15, 20]], ["On a turning carousel", "the child on an inner horse", "the child on an outer horse", [1.5, 2, 2.5], [4, 5, 6], [0.8, 1, 1.2, 1.5]],
          ["In a line of skaters swinging around the first one", "a skater in the middle", "the last skater", [1, 1.5, 2, 3], [5, 6, 8], [1, 1.2, 1.5]], ["On a swinging garden gate", "a climbing child", "the outer edge", [0.3, 0.4, 0.5], [1.2, 1.5, 2], [0.2, 0.3, 0.4]],
        ] as const);
        const flip = r.chance(0.35), a = r.pick(near), b = r.pick(far), va = r.pick(v0), vb = round((va * b) / a), [x, vx, y] = flip ? [b, vb, a] : [a, va, b], vy = (vx * y) / x, omega = fit(vx / x, (q) => [q * y]);
        // No carousel throws its riders off, and nobody skates at the speed of a car.
        if (vb > (a >= 10 ? 95 : 6)) return null;
        return either(r, {
          question: `${thing}, ${flip ? two : one}, ${n(x)} m from the axis, moves at ${n(vx)} m/s. How fast is ${flip ? one : two} moving, ${n(y)} m from the axis?`,
          right: { value: vy, why: `They both go around in the same time, so the speed is proportional to the distance: ${n(vx)} × ${n(y)} / ${n(x)} = ${n(vy)} m/s.` },
          wrong: [
            [vx, "They do have the same turning speed, since they go around together. But the circle farther out is longer, so the speeds differ.", "turning-for-speed", `The same for both: ${n(vx)} m/s`],
            [(vx * x) / y, "The distances are swapped. Farther out has to be faster.", "upside-down", `${n(vx)} × ${n(x)} / ${n(y)} = ${n((vx * x) / y)} m/s`],
            [vx * (y / x) ** 2, "You squared the distance. But twice as far out, the circle is just twice as long, so the speed is just twice as great.", "wrong-power", `${n(vx)} × (${n(y)} / ${n(x)})² = ${n(vx * (y / x) ** 2)} m/s`],
          ],
          typed: { unit: "m/s", hint: "They turn together. So what do they have in common?" },
          solution: ["The two turn together, so they have the same ω.", `The first one tells us that ω = ${n(vx)} / ${n(x)} = ${inRate(omega)}.`, `So for the second one, v = ${n(y)} × ${omega} = ${n(vy)} m/s.`],
          sense: `It's ${n(y > x ? y / x : x / y)} times ${y > x ? "farther out, so it has to be that many times faster" : "closer in, so it has to be that many times slower"}.`,
          proof: () => { const lap = (2 * Math.PI * x) / vx; return speedOnWheel(y, TURN / lap); },
        });
      }
      if (r.chance(0.55)) {
        const front = r.pick([8, 9, 10, 11]), rear = r.pick([3, 4, 5, 6]), wheel = r.pick([0.3, 0.32, 0.34, 0.35]), rpm = r.pick([50, 60, 70, 75, 80, 90]), who = r.pick(PEOPLE);
        const w1 = (TURN * rpm) / 60, w2 = (w1 * front) / rear, v = w2 * wheel, slow = (w1 * rear) / front, turns = w2 / TURN;
        const [pedals, chain, back, wrong, spins] = [fit(w1, (q) => [q * front, q * wheel, (q * rear) / front]), fit(front * w1, (q) => [q / rear]), fit(w2, (q) => [q * wheel]), fit(slow, (q) => [q * wheel]), fit(turns, (q) => [q * wheel])];
        if (v > 13) return null;
        return either(r, {
          question: `${who} pedals a bicycle at ${rpm} turns a minute. The chain runs from a front ring with a radius of ${front} cm to a rear ring with a radius of ${rear} cm. The rear ring turns the wheel, which has a radius of ${n(wheel)} m. How fast does the bicycle go?`,
          right: { value: v, why: `The rear wheel turns ${front}/${rear} times as fast as the pedals, at ${inRate(back)}. Multiply by ${n(wheel)} m and you get ${n(v)} m/s.` },
          wrong: [
            [w1 * wheel, "You let the rear wheel turn as fast as the pedals. But what the two rings share is the speed of the chain, not ω.", "turning-for-speed", `ω = 2π × ${rpm} / 60 = ${pedals}`, `${pedals} × ${n(wheel)} = ${n(w1 * wheel)} m/s`],
            [slow * wheel, "The rings are swapped. The smaller ring has to turn faster to keep up with the chain.", "upside-down", `${pedals} × ${rear} / ${front} = ${wrong}`, `Times ${n(wheel)} m: ${n(slow * wheel)} m/s`],
            [v / TURN, "You used turns per second as if they were radians per second.", "turns-not-radians", `${rpm} / 60 × ${front} / ${rear} = ${spins}`, `Times ${n(wheel)} m: ${n(v / TURN)} m/s`],
          ],
          typed: { unit: "m/s", hint: "The chain has a single speed. Find it at the front ring, then use it at the rear ring." },
          solution: [`The pedals turn at 2π × ${rpm} / 60 = ${inRate(pedals)}.`, `The chain moves along with the rim of the front ring, at ${front} cm × ${pedals} = ${chain} cm/s.`, `The rim of the rear ring has that same speed, so it turns at ${chain} / ${rear} = ${inRate(back)}.`, `The wheel turns with it, so its rim, and the whole bicycle, moves at ${n(wheel)} × ${back} = ${n(v)} m/s.`],
          sense: `That's ${n(v * 3.6, 2)} km/h, ${v < 4 ? "an easy ride" : v < 8 ? "a normal ride" : "a fast ride"}.`,
          // Another way: lengths. How much chain passes in a minute, how many times does that turn the wheel, and how much road is it?
          proof: () => { const chain = rpm * 2 * Math.PI * front, turns = chain / (2 * Math.PI * rear); return (turns * 2 * Math.PI * wheel) / 60; },
        });
      }
      const [thing, point, dist, alphas] = r.pick([["A carousel", "a wooden lion", [2, 3, 4, 5], [0.04, 0.05, 0.06, 0.08]], ["A potter's wheel", "a drop of clay", [0.1, 0.12, 0.15], [1, 1.5, 2]], ["A big fan", "the tip of a blade", [0.4, 0.5, 0.6], [2, 3, 4]], ["A bicycle wheel on a stand", "the valve", [0.3, 0.32], [2, 3, 5]]] as const);
      const d = r.pick(dist), al = r.pick(alphas), t = r.pick([4, 5, 6, 8, 10]), s = 0.5 * al * t * t * d;
      return either(r, {
        question: `${thing} starts from rest, and its turning speed grows by ${rate(al)} every second. How far has ${point}, ${n(d)} m from the axle, moved along its circle after ${t} seconds?`,
        right: { value: s, why: `The angle is ½ × ${n(al)} × ${t}² = ${withUnit(0.5 * al * t * t, "radians")}, and each radian is ${n(d)} m along the circle. That makes ${n(s)} m.` },
        wrong: [
          [0.5 * al * t * t, `That's the angle in radians. Each radian moves ${point.replace(/^a /, "the ")} ${n(d)} m along.`, "turning-for-speed", `½ × ${n(al)} × ${t}² = ${n(0.5 * al * t * t)}`],
          [al * t * d, `That's how fast it's moving at the end, in meters per second. The question asks how far it has gone.`, "stopped-early", `${n(al)} × ${t} = ${n(al * t)}`, `${n(al * t)} × ${n(d)} = ${n(al * t * d)}`],
          [0.5 * al * t * t * d * TURN, "The angle is already in radians. You'd only need the 2π if it counted turns.", "turns-not-radians", `2π × ${n(0.5 * al * t * t)} × ${n(d)} = ${n(s * TURN)} m`],
        ],
        typed: { unit: "m", hint: "The angle works just like a distance, so from rest it's ½ α t². Then turn radians into meters." },
        solution: ["Turning works just like motion along a line, with the angle for distance, ω for speed and α for acceleration.", `From rest, the distance would be ½ a t², so the angle is ½ α t² = ½ × ${n(al)} × ${t}² = ${withUnit(0.5 * al * t * t, "radians")}.`, `In each radian, the point moves along by its radius, ${n(d)} m.`, `So it has moved ${n(0.5 * al * t * t)} × ${n(d)} = ${n(s)} m.`],
        sense: `That's ${al * t * t < 4 * Math.PI ? `${n((0.5 * al * t * t) / TURN, 2)} of a full turn` : `${n((0.5 * al * t * t) / TURN, 2)} full turns`}. At the end it's moving at ${n(al * t * d)} m/s, and its average speed was half of that.`,
        proof: () => spinUp(al * d, t).angle,
      });
    },
  },
  {
    id: "torque", name: "The torque of a force",
    spot: "Somebody pushes or pulls on something that can turn, like a wrench, a door, a pedal or a crank. You know the force and where it acts.",
    teach: [
      "Nail one end of a ruler loosely to a board, tie a string to the other end and pull. Which pull turns the ruler best? To find out, imagine the string as an endlessly long straight line, and see how close that line passes to the nail.",
      "If you pull straight across, the line stays a whole ruler length away, 0.3 m, and with 10 N the torque is 10 × 0.3 = 3 N·m. If you pull at a slant, so that the line passes only 0.15 m from the nail, the same 10 N gives you 1.5 N·m. And if you pull straight away from the nail, the line goes right through it. The distance is zero, and nothing turns no matter how hard you pull.",
      "This shortest distance is the lever arm. If you pull at a distance r from the nail, at an angle θ to the ruler, the triangle tells you that the lever arm is r sin θ. So torque = F × r sin θ. You can read that as the whole force times the short distance, or as the whole distance times the sideways part of the force, F sin θ. The product is the same either way.",
    ],
    see: {
      demo: { plot: "leverangle" },
      guess: "Leave the force at 30 N and the distance at 0.8 m. At 90 degrees, straight across, that gives 24 N·m. Now push at 45 degrees, halfway between along and across. Is half of it left, 12 N·m? Make a guess, then look at the curve above 45.",
      saw: "At 45 degrees you still have about 17 N·m, 71 percent of the maximum. It only drops to half at 30 degrees, and at 150 on the other side. The curve is round at the top, so a push that's a little off costs you almost nothing, but near the ends it falls steeply.",
    },
    plan: [
      "Find the pivot and the place where the force acts.",
      "Draw the force as a long straight line and see how close it passes to the pivot.",
      "Multiply the force by that shortest distance, or use F r sin θ with the angle between force and arm.",
      "Check the extremes: the torque is greatest straight across, and zero straight at the pivot.",
    ],
    say: {
      ask: "Why is a door handle as far as possible from the hinges?",
      points: ["It takes a certain torque to swing the door", "Torque is force times distance from the hinge", "Far from the hinge, a small force is enough", "In return, your hand has to move farther"],
      model: "To get the door moving I need a certain torque, and that's force times distance from the hinge. Far from the hinge a small push is enough, while close to it I'd need a much bigger one. It isn't free, though. At the handle my hand has to move farther, so the work comes out the same.",
    },
    step: "Torque",
    before: { lesson: "work", what: "why only the part of a force along the motion counts" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const [act, forces, arms, what] = r.pick([
          ["pulls at right angles on the end of a wrench", [40, 60, 80, 100, 150, 200], [0.15, 0.2, 0.25, 0.3, 0.4], "the bolt"], ["pushes a door at right angles", [5, 8, 10, 12, 15, 20], [0.7, 0.75, 0.8, 0.85], "the hinges"],
          ["presses straight down on a bicycle pedal while its crank is level", [150, 200, 300, 400, 500], [0.16, 0.17, 0.175], "the axle"], ["turns a big water valve by pulling along the rim of its wheel", [50, 80, 100, 120, 150], [0.15, 0.2, 0.25], "the center of the wheel"],
          ["turns a winch by pushing at right angles on its crank", [30, 50, 60, 80, 100], [0.25, 0.3, 0.35, 0.4], "the axle"],
        ] as const);
        const F = r.pick(forces), d = r.pick(arms), T = F * d, ask = r.int(0, 9);
        if (ask < 6) return either(r, {
          question: `${who} ${act}. The force is ${F} N, and it acts ${n(d)} m from ${what}. What is the torque?`,
          right: { value: T, why: `The force is straight across the arm, so all of it counts, and the torque is ${F} × ${n(d)} = ${n(T)} N·m.` },
          wrong: [
            [F, `${F} N is the force. For the torque you need the distance as well.`, "no-distance", `Torque = ${F}`],
            [F / d, "You divided by the distance. That would make it best to push right next to the pivot.", "upside-down", `${F} / ${n(d)} = ${n(F / d)}`],
            [F * d * d, "In a torque, the distance comes in once. It isn't squared.", "wrong-power", `${F} × ${n(d)}² = ${n(F * d * d)}`],
          ],
          typed: { unit: "N·m", hint: "The force is straight across, so multiply it by the distance from the pivot." },
          solution: [`The force goes straight across the arm, so all of it counts, and the lever arm is the full ${n(d)} m.`, `Torque = ${F} × ${n(d)} = ${n(T)} N·m.`],
          sense: `You'd get the same torque by hanging ${n(T / g, 2)} kg on the end of a level arm 1 m long.`,
          proof: () => twistByWork(d, 0, 0, F),
        });
        return either(r, {
          question: `${who} ${act}. The torque has to be ${n(T)} N·m, and the hand${act.includes("pedal") ? " or foot" : ""} is ${n(d)} m from ${what}. How large does the force have to be?`.replace("the hand or foot is", "the foot is"),
          right: { value: F, why: `Force × ${n(d)} has to equal ${n(T)}, so the force is ${n(T)} / ${n(d)} = ${F} N.` },
          wrong: [
            [T * d, "You multiplied. But with a shorter arm you need more force, not less.", "upside-down", `${n(T)} × ${n(d)} = ${n(T * d)} N`],
            [T, `${n(T)} N would only be right at a distance of 1 m. Here the arm is ${n(d)} m.`, "no-distance", `Force = ${n(T)} N`],
            [T / d / d, "You divided by the distance twice, but it comes into a torque only once.", "wrong-power", `${n(T)} / ${n(d)}² = ${n(T / d / d)} N`],
          ],
          typed: { unit: "N", hint: "Torque is force times distance. Which force gives you that product?" },
          solution: ["The force goes straight across the arm, so torque = force × distance.", `Force × ${n(d)} m = ${n(T)} N·m, so the force is ${n(T)} / ${n(d)} = ${F} N.`],
          sense: `The arm is shorter than 1 m, so the number of newtons has to be larger than the number of newton-meters, and it is.`,
          proof: () => solve((f) => twistByWork(d, 0, 0, f) - T, 0, 1e5),
        });
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const [thing, act, forces, arms, what] = r.pick([["wrench", "pulls on a wrench", [50, 80, 100, 120, 150, 200], [0.2, 0.25, 0.3, 0.4], "the bolt"], ["door", "pushes a door", [10, 15, 20, 25, 30], [0.6, 0.7, 0.8], "the hinges"], ["lever", "pulls on a long lever", [60, 80, 100, 150, 200], [0.5, 0.8, 1, 1.2], "the pivot"], ["crank", "pushes on the crank of a well", [40, 60, 80, 100], [0.3, 0.35, 0.4], "the axle"]] as const);
          const F = r.pick(forces), d = r.pick(arms), q = r.pick([20, 25, 30, 35, 40, 50, 55, 60, 65, 120, 130, 140, 150]), T = F * d * Math.sin(rad(q)), side = fit(F * Math.sin(rad(q)), (x) => [x * d]);
          return either(r, {
            question: `${who} ${act} with ${F} N, ${n(d)} m from ${what}. The push makes an angle of ${q} degrees with the ${thing}. What is the torque?`.replace("The push", act.startsWith("pulls") ? "The pull" : "The push"),
            right: { value: T, why: `Only the part across the ${thing} counts, and that's ${F} × sin ${q}° = ${side} N. Multiply by ${n(d)} m and you get ${n(T)} N·m.` },
            wrong: [
              [F * d, `That would be right at 90 degrees, straight across. At ${q} degrees, part of the ${F} N points along the ${thing} and doesn't turn anything.`, "whole-slanted", `${F} × ${n(d)} = ${n(F * d)} N·m`],
              [F * d * Math.cos(rad(q)), `The cosine gives you the part along the ${thing}. At 90 degrees that's zero, just where the torque should be greatest.`, "along-for-across", `${F} × ${n(d)} × cos ${q}° = ${n(F * d * Math.cos(rad(q)))}`],
              [F * Math.sin(rad(q)), "That's the sideways part of the force, in newtons. You still have to multiply by the distance.", "no-distance", `${F} × sin ${q}° = ${side}`],
            ],
            typed: { unit: "N·m", hint: `How much of the ${F} N points across the ${thing}, and not along it?` },
            solution: [`Split the ${F} N into a part along the ${thing} and a part across it. The part along it doesn't turn anything.`, `The part across is ${F} × sin ${q}° = ${side} N.`, `Torque = ${side} × ${n(d)} = ${n(T)} N·m.`],
            sense: `Straight across it would be ${n(F * d)} N·m, so at this angle you still get ${n(100 * Math.sin(rad(q)), 2)} percent of the maximum.`,
            proof: () => twistByWork(d, 0, F * Math.cos(rad(q)), F * Math.sin(rad(q))),
          });
        }
        const F = r.pick([200, 300, 400, 500, 600]), d = r.pick([0.16, 0.17, 0.175]), q = r.pick([20, 25, 30, 35, 40, 50, 55, 60, 65]), T = F * d * Math.cos(rad(q)), arm = fit(d * Math.cos(rad(q)), (x) => [F * x]);
        return either(r, {
          question: `${who} stands on a bicycle pedal, so the foot presses straight down with ${F} N. The crank is ${n(d)} m long and points forward, tilted ${q} degrees up from level. What is the torque around the axle?`,
          right: { value: T, why: `The line of the force passes ${n(d)} × cos ${q}° = ${arm} m in front of the axle, and ${F} × ${arm} = ${n(T)} N·m.` },
          wrong: [
            [F * d, "That would be right for a level crank. When the crank is tilted up, the foot isn't as far in front of the axle.", "whole-slanted", `${F} × ${n(d)} = ${n(F * d)} N·m`],
            [F * d * Math.sin(rad(q)), `The angle of ${q} degrees is measured from level, not from the force. If you use the sine, a level crank gives no torque at all.`, "along-for-across", `${F} × ${n(d)} × sin ${q}° = ${n(F * d * Math.sin(rad(q)))} N·m`],
            [F * Math.cos(rad(q)), "That's the part of the force across the crank, in newtons. You still have to multiply by the length of the crank.", "no-distance", `${F} × cos ${q}° = ${n(F * Math.cos(rad(q)))}`],
          ],
          typed: { unit: "N·m", hint: "The force points straight down. How far in front of the axle does its line pass?" },
          solution: ["Draw the force as a long line straight down through the pedal.", `Its shortest distance from the axle is how far the pedal is in front of the axle, ${n(d)} × cos ${q}° = ${arm} m.`, `Torque = ${F} × ${arm} = ${n(T)} N·m.`, `You can also use the sine. The angle between force and crank is ${90 + q} degrees, and sin ${90 + q}° = cos ${q}°.`],
          sense: "When the crank points straight up, the foot presses right at the axle and nothing turns. That's why pedaling has a dead spot at the top.",
          proof: () => Math.abs(twistByWork(d * Math.cos(rad(q)), d * Math.sin(rad(q)), 0, -F)),
        });
      }
      if (r.chance(0.5)) {
        const crank = r.pick([0.3, 0.35, 0.4, 0.45]), drum = r.pick([0.06, 0.08, 0.1, 0.12]), m = r.pick([8, 10, 12, 15, 20, 25]), W = m * g, F = (W * drum) / crank;
        return either(r, {
          question: `${who} pulls ${an(m)} kg bucket up from a well at a steady speed. The rope winds onto a drum with a radius of ${n(drum)} m, which is turned by a crank ${n(crank)} m long. How hard does ${who} have to push on the crank, straight across it?`,
          right: { value: F, why: `The rope makes a torque of ${m} × 9.8 × ${n(drum)} = ${n(W * drum)} N·m. The crank has to match it, so the force is ${n(W * drum)} / ${n(crank)} = ${n(F)} N.` },
          wrong: [
            [W, "That's the weight of the bucket. The hand is farther from the axle than the rope is, so a smaller force gives the same torque.", "no-distance", `${m} × 9.8 = ${n(W)} N`],
            [(W * crank) / drum, "The two distances are swapped. That would mean a longer crank makes the work harder.", "upside-down", `${n(W)} × ${n(crank)} / ${n(drum)} = ${n((W * crank) / drum)} N`],
            [W * drum, "That's the torque of the rope, in newton-meters. What force on the crank gives the same torque?", "stopped-early", `${n(W)} × ${n(drum)} = ${n(W * drum)}`],
          ],
          typed: { unit: "N", hint: "At a steady speed, the rope and the hand make equally large torques." },
          solution: [`At a steady speed the bucket isn't accelerating, so the rope pulls with its weight, ${m} × 9.8 = ${n(W)} N.`, `The rope comes off the edge of the drum, so its lever arm is ${n(drum)} m and its torque is ${n(W * drum)} N·m.`, "The drum isn't turning faster or slower, so the two torques cancel.", `That means force × ${n(crank)} = ${n(W * drum)}, so the force is ${n(F)} N.`],
          sense: `The force is ${n(crank / drum, 2)} times smaller than the weight. In return, the hand moves ${n(crank / drum, 2)} times as far as the bucket.`,
          // Another way: work. In one turn the hand does as much work as the bucket gains.
          proof: () => { let rise = 0, way = 0; for (let i = 0; i < 1000; i++) { rise += (TURN * drum) / 1000; way += 2 * crank * Math.sin(Math.PI / 1000); } return (W * rise) / way; },
        });
      }
      const m = r.pick([1, 2, 3, 4, 5]), hand = r.pick([0.3, 0.32, 0.35]), bend = r.pick([0.04, 0.05]), q = r.pick([30, 35, 40, 45, 50, 55, 60]), W = m * g, F = (W * hand) / (bend * Math.sin(rad(q))), arm = fit(bend * Math.sin(rad(q)), (x) => [(W * hand) / x]);
      return either(r, {
        question: `${who} holds ${an(m)} kg ball still in one hand. The forearm is level, and the ball is ${n(hand)} m from the elbow. The muscle pulls on the forearm ${n(bend)} m from the elbow, at an angle of ${q} degrees to it. How hard does the muscle pull? Ignore the weight of the arm itself.`,
        right: { value: F, why: `The ball makes a torque of ${n(W)} × ${n(hand)} = ${n(W * hand)} N·m. The muscle's lever arm is only ${n(bend)} × sin ${q}° = ${arm} m, so it has to pull with ${n(F)} N.` },
        wrong: [
          [(W * hand) / bend, `That would be right if the muscle pulled straight across the forearm. At ${q} degrees, part of its pull goes along the bone.`, "whole-slanted", `${n(W * hand)} / ${n(bend)} = ${n((W * hand) / bend)} N`],
          [W, "That's the weight of the ball. The ball is far from the elbow and the muscle is close to it, so the muscle has to pull much harder.", "no-distance", `${m} × 9.8 = ${n(W)} N`],
          [(W * hand) / (bend * Math.cos(rad(q))), "The cosine gives you the part of the pull along the bone, and that part doesn't turn anything.", "along-for-across", `${n(W * hand)} / (${n(bend)} × cos ${q}°) = ${n((W * hand) / (bend * Math.cos(rad(q))))} N`],
        ],
        typed: { unit: "N", hint: "The two torques around the elbow have to cancel. Which part of the muscle's pull points across the forearm?" },
        solution: [`Use the elbow as the pivot. The ball weighs ${m} × 9.8 = ${n(W)} N, so it turns the arm down with ${n(W)} × ${n(hand)} = ${n(W * hand)} N·m.`, `Of the muscle's pull F, only F × sin ${q}° points across the forearm, ${n(bend)} m from the elbow.`, `The two torques cancel, so F × ${n(bend)} × sin ${q}° = ${n(W * hand)}.`, `That gives F = ${n(W * hand)} / ${arm} = ${n(F)} N.`],
        sense: `That's ${n(F / W, 2)} times the weight of the ball. Muscles pull hard over short distances, and in return the hand can move far and fast.`,
        proof: () => solve((f) => twistByWork(bend, 0, -f * Math.cos(rad(q)), f * Math.sin(rad(q))) + twistByWork(hand, 0, 0, -W), 0, 1e5),
      });
    },
  },
  {
    id: "torque-grid", name: "Torque on a grid",
    spot: "The position and the force are given as numbers across and up, and the signs matter.",
    teach: [
      "Imagine a clock face with the pivot in the middle, and put your finger on the 2. That's to the right and up. If you push your finger up, the face turns backward, counterclockwise. If you push it to the right, the face turns forward, clockwise. You pushed at the same place both times, but the two torques are opposite.",
      "Now for the lever arms. A push straight up has a vertical line, and that line passes the pivot at the distance x, which is how far to the right you are. So its torque is x Q. A push to the right has a horizontal line that passes the pivot at the distance y, which is how high you are. Its torque is y P, and because it's clockwise it gets a minus: torque = x Q − y P.",
      "A slanted push does both at once. At 2 across and 1 up, with 3 N to the right and 5 N up, the torque is 2 × 5 − 1 × 3 = 7 N·m, counterclockwise.",
      "The signs take care of themselves. If the place is on the left, x is negative, and if you push down, Q is negative, so all you have to do is keep every sign. The same formula also gives you angular momentum if you put in momentum instead of force: m (x v − y u).",
    ],
    see: {
      demo: { plot: "leverangle" },
      guess: "Say the door lies along the horizontal line to the right of the hinge. You push at x = 0.8 m, y = 0, with 40 N at 30 degrees to the door. That push has a part P = 40 × cos 30° = 34.6 N along the door and a part Q = 40 × sin 30° = 20 N up. Work out x Q − y P, then set 40 N and 0.8 m and read off the torque at 30 degrees.",
      saw: "0.8 × 20 − 0 × 34.6 = 16 N·m, and the graph shows 16.0 N·m at 30 degrees. The 34.6 N is the larger part, but it doesn't do anything because the height y is zero. The grid and the angle are two ways to work out the same torque.",
    },
    plan: [
      "Mark the pivot, and write down x and y as measured from it, with their signs.",
      "Write the force as P across and Q up, with their signs.",
      "Pair them crosswise: x Q − y P.",
      "Put your finger on the place and check the sign. Counterclockwise is plus.",
    ],
    say: {
      ask: "Why does the height y go with the sideways part of the force, and not with the upward part?",
      points: ["An upward force has a vertical line", "Moving the place up or down keeps it on that same line", "So the height can't matter for that force", "For a push to the side, the height is the lever arm"],
      model: "Draw the upward force as a long vertical line. If I move the place higher, it's still on the same line, so the torque can't change. All that counts is how far out the line is, and that's x. A push to the side has a horizontal line, and the distance from that line to the pivot is the height y.",
    },
    step: "Two more ways to see torque",
    before: { lesson: "vectors", what: "how to split an arrow into a part across and a part up" },
    make: (r, level): Made | null => {
      const turns = (t: number) => (t > 0 ? "counterclockwise" : "clockwise");
      if (level === 1) {
        const [x, y, h] = r.pick([[1.5, 2, 2.5], [2, 1.5, 2.5], [0.9, 1.2, 1.5], [1.2, 0.9, 1.5], [0.6, 0.8, 1], [0.8, 0.6, 1], [0.3, 0.4, 0.5], [0.4, 0.3, 0.5], [0.15, 0.2, 0.25], [0.2, 0.15, 0.25], [1.2, 0.5, 1.3], [0.5, 1.2, 1.3]] as const), F = r.pick([5, 10, 15, 20, 25, 30, 40, 50]);
        const [way, P, Q] = r.pick([["up", 0, F], ["down", 0, -F], ["to the right", F, 0], ["to the left", -F, 0]] as const), T = x * Q - y * P, s = Math.sign(T), upright = P === 0, [arm, other] = upright ? [x, y] : [y, x];
        const thing = r.pick(["A flat board", "A metal plate", "A wooden disc", "A wooden sign"]);
        return either(r, {
          question: `${thing} is pinned at one point so that it can turn. You push at a point ${n(x)} m to the right of the pin and ${n(y)} m above it, with ${F} N straight ${way}. What is the torque around the pin? Counterclockwise counts as plus.`,
          right: { value: T, why: `The push turns it ${turns(T)}, and its line passes ${n(arm)} m from the pin, so the torque is ${s < 0 ? "−" : ""}${F} × ${n(arm)} = ${n(T)} N·m.` },
          wrong: [
            [-T, `The size is right, but a push ${way} at this place turns it ${turns(T)}, and that counts as ${s > 0 ? "plus" : "minus"}.`, "twist-sign", `${F} × ${n(arm)}, taken as ${turns(-T)}: ${n(-T)} N·m`],
            [s * F * other, `The ${n(other)} m is measured along the push. You could slide the place along that line without changing the torque. What counts is the distance across the push.`, "along-for-across", `${s < 0 ? "−" : ""}${F} × ${n(other)} = ${n(s * F * other)}`],
            [s * F * h, `${n(h)} m is the distance from the pin to the place where you push. The line of the push passes closer than that, at ${n(arm)} m.`, "whole-slanted", `√(${n(x)}² + ${n(y)}²) = ${n(h)} m`, `${s < 0 ? "−" : ""}${F} × ${n(h)} = ${n(s * F * h)}`],
          ],
          typed: { unit: "N·m", hint: "Extend the push into a long line. How far from the pin does it pass, and which way does the push turn things?" },
          solution: [`The push is ${upright ? "vertical" : "horizontal"}, so its line passes ${n(arm)} m ${upright ? "to the right of" : "above"} the pin. The other distance makes no difference.`, `The size of the torque is ${F} × ${n(arm)} = ${n(Math.abs(T))} N·m.`, `To the right of the pin and above it, a push ${way} turns things ${turns(T)}, so the torque is ${n(T)} N·m.`],
          sense: `The formula x Q − y P agrees: ${n(x)} × ${inner(Q)} − ${n(y)} × ${inner(P)} = ${n(T)}.`,
          proof: () => twistByWork(x, y, P, Q),
        });
      }
      const place = (x: number, y: number) => `x = ${n(x)} m, y = ${n(y)} m`;
      const force = (P: number, Q: number) => `${Math.abs(P)} N to the ${P > 0 ? "right" : "left"} and ${Math.abs(Q)} N ${Q > 0 ? "up" : "down"}`;
      if (level === 2 || r.chance(0.5)) {
        const [a, b] = level === 2 ? [0, 0] : [r.not(-3, 4, [0]), r.not(-3, 4, [0])], x = r.not(-4, 5, [0, a]), y = r.not(-3, 5, [0, b]), P = r.not(-12, 12, [0]), Q = r.not(-12, 12, [0]), dx = x - a, dy = y - b, T = dx * Q - dy * P;
        if (Math.abs(T) < 3 || Math.abs(dx) > 6 || Math.abs(dy) > 6) return null;
        const pin = level === 2 ? "at the origin" : `at the point x = ${n(a)} m, y = ${n(b)} m`;
        return either(r, {
          question: `A flat board is pinned ${pin}. A force acts on it at the point ${place(x, y)}, with parts of ${force(P, Q)}. What is the torque around the pin? Counterclockwise counts as plus.`,
          right: { value: T, why: `${level === 3 ? `Measured from the pin, the place is ${n(dx)} across and ${n(dy)} up. ` : ""}${n(dx)} × ${inner(Q)} − ${inner(dy)} × ${inner(P)} = ${n(dx * Q)} − ${inner(dy * P)} = ${n(T)} N·m.` },
          wrong: [
            ...(level === 3 ? [[x * Q - y * P, "You measured from the origin. But the board turns around the pin, so x and y have to start there.", "other-point", `${n(x)} × ${inner(Q)} − ${inner(y)} × ${inner(P)} = ${n(x * Q - y * P)}`] as Draft["wrong"][number]] : []),
            [dx * Q + dy * P, "You added the two parts. But pushing up on the right side and pushing right at the top turn the board opposite ways, so one of them needs a minus.", "twist-sign", `${n(dx)} × ${inner(Q)} + ${inner(dy)} × ${inner(P)} = ${n(dx * Q + dy * P)}`],
            [dx * P - dy * Q, "You paired across with across and up with up. Those pairs point along the arm, so they don't turn anything.", "along-for-across", `${n(dx)} × ${inner(P)} − ${inner(dy)} × ${inner(Q)} = ${n(dx * P - dy * Q)}`],
            [dx * Q, `That's the torque of the ${Q > 0 ? "upward" : "downward"} part alone. The part to the side makes a torque too.`, "one-part-only", `${n(dx)} × ${inner(Q)} = ${n(dx * Q)}`],
          ],
          typed: { unit: "N·m", hint: level === 3 ? "First measure the place from the pin. Then use x Q − y P, with all the signs." : "Right and up count as plus. Then use x Q − y P, with all the signs." },
          solution: [
            ...(level === 3 ? [`Measured from the pin, the place is ${n(x)} − ${inner(a)} = ${n(dx)} m across and ${n(y)} − ${inner(b)} = ${n(dy)} m up.`] : []),
            `With right and up as plus, the force has the parts P = ${n(P)} N and Q = ${n(Q)} N.`,
            `The ${Q > 0 ? "upward" : "downward"} part gives x Q = ${n(dx)} × ${inner(Q)} = ${n(dx * Q)} N·m.`,
            `The part to the side gives y P = ${inner(dy)} × ${inner(P)} = ${n(dy * P)} N·m, and we subtract that.`,
            `Together that's ${n(dx * Q)} − ${inner(dy * P)} = ${n(T)} N·m.`,
          ],
          sense: `The torque is ${T > 0 ? "positive" : "negative"}, so the board turns ${turns(T)}.`,
          proof: () => twistByWork(x, y, P, Q, a, b),
        });
      }
      const [p0, q0, h0] = r.pick(TRIPLES), k = r.pick([1, 2, 3, 5]), P = p0 * k * r.sign(), Q = q0 * k * r.sign(), size = h0 * k, x = r.int(1, 5), y = r.int(1, 5), T = x * Q - y * P, d = Math.abs(T) / size, far = Math.hypot(x, y);
      if (d < 0.3 || size > 60) return null;
      return either(r, {
        question: `A board is pinned at the origin, and a rope is tied to it at the point ${place(x, y)}. The rope pulls with parts of ${force(P, Q)}. If you extend the rope into an endless straight line, how close does that line pass to the pin?`,
        right: { value: d, why: `The torque is ${n(x)} × ${inner(Q)} − ${n(y)} × ${inner(P)} = ${n(T)} N·m, and the whole force is ${size} N. So the lever arm is ${n(Math.abs(T))} / ${size} = ${n(d)} m.` },
        wrong: [
          [far, "That's the distance from the pin to where the rope is tied. The line passes closer than that, unless the rope runs exactly across the arm.", "whole-slanted", `√(${x}² + ${y}²) = ${n(far)} m`],
          [Math.abs(T), "That's the torque, in newton-meters. Divide it by the force to get the distance.", "stopped-early", `${n(x)} × ${inner(Q)} − ${n(y)} × ${inner(P)} = ${n(T)}`],
          [Math.abs(x * Q + y * P) / size, "The torque came out wrong, because the second part needs a minus.", "twist-sign", `${n(x)} × ${inner(Q)} + ${n(y)} × ${inner(P)} = ${n(x * Q + y * P)}`, `${n(Math.abs(x * Q + y * P))} / ${size} = ${n(Math.abs(x * Q + y * P) / size)} m`],
        ],
        typed: { unit: "m", hint: "You can write the same torque in two ways: as x Q − y P, or as the whole force times the lever arm." },
        solution: [`On the grid, the torque is x Q − y P = ${n(x)} × ${inner(Q)} − ${n(y)} × ${inner(P)} = ${n(T)} N·m.`, `The two parts of the force are at right angles, so the whole force is √(${Math.abs(P)}² + ${Math.abs(Q)}²) = ${size} N.`, "The same torque is also the whole force times the shortest distance from the pin to its line.", `So that distance is ${n(Math.abs(T))} / ${size} = ${n(d)} m.`],
        sense: `The rope is tied ${n(far)} m from the pin, and its line can't pass farther away than that.`,
        // Another way: walk along the line and look for its closest point.
        proof: () => { let best = Infinity; for (let s = -15; s < 15; s += 0.004) best = Math.min(best, Math.hypot(x + (s * P) / size, y + (s * Q) / size)); return best; },
      });
    },
  },
  {
    id: "nothing-turns", name: "When nothing turns",
    spot: "Something is at rest or being held still, like a plank on supports, a wheelbarrow or a ladder, and one of the forces is unknown.",
    teach: [
      "Ana and Ben carry a bag on a pole 3 m long. The bag weighs 300 N and hangs 1 m from Ana. How much does Ben hold up? To find out, let them make a tiny movement. Ana keeps her end where it is and Ben lifts his by 3 cm. The bag is a third of the way along, so it rises 1 cm.",
      "You can't get work for free, so Ben's force × 3 cm has to equal the bag's 300 N × 1 cm. That means Ben holds up 100 N and Ana holds up the other 200 N. She's closer to the bag, so she carries more.",
      "The rule about torques says exactly the same thing. Around Ana's hands the bag makes a torque of 300 × 1, and Ben makes one of his force × 3 the other way. If nothing turns, the two are equal. So the farther out you hold something up, the less force you need.",
      "You can choose any point for this, because an object at rest isn't turning around any of them. The smart choice is a point where a force you don't know acts. That force has no arm there, so it drops out of the sum.",
    ],
    see: {
      demo: { plot: "leverangle" },
      guess: "Something presses down on a seesaw with 40 N, 0.3 m from the middle. Set the graph to these numbers and read the torque at 90 degrees. What force do you need 0.6 m out on the other side to hold it still? Make a guess, then set the distance to 0.6 m and look for it.",
      saw: "40 N at 0.3 m gives 12 N·m, and so does 20 N at 0.6 m. Twice as far out, half the force is enough. When two torques like that act on the two sides, they cancel and nothing turns.",
    },
    plan: [
      "Sketch the object and draw every force at the place where it acts. The object's own weight acts at its middle.",
      "Choose a point to measure torques around, preferably one where an unknown force acts.",
      "Measure every arm from that point, straight across to the line of the force.",
      "Set the clockwise torques equal to the counterclockwise ones, and solve.",
      "Check the forces, because they have to add up to zero as well.",
    ],
    say: {
      ask: "Two people carry a long table, and a heavy box stands near one of them. Why does that person carry more?",
      points: ["Nothing turns, so the torques cancel around any point", "Around the near person's hands, the box has a short arm", "The far person has a long arm and needs only a small force", "The near person carries all the rest"],
      model: "Use the hands of the person near the box as the pivot. The box has only a short arm there, so its torque is small. The other person is a whole table length away and can cancel it with a small force. Together they have to hold up everything, so the near one carries all the rest.",
    },
    step: "Standing still",
    before: { lesson: "conservation-of-energy", what: "how to find a force by asking how much work a tiny movement would take" },
    make: (r, level): Made | null => {
      const [who, other] = r.some(PEOPLE, 2);
      if (level === 1) {
        const [story, ask, K, p, q] = r.pick([
          [(k: number, a: number, b: number) => `The load in a wheelbarrow weighs ${k} N, and its middle is ${n(a)} m behind the axle of the wheel. The handles are ${n(b)} m behind the axle.`, `How hard does ${who} have to lift them?`, r.pick([200, 300, 400, 500, 600]), r.pick([0.4, 0.5, 0.6]), r.pick([1.2, 1.4, 1.5])],
          [(k: number, a: number, b: number) => `The edge of a paving stone presses on a crowbar with ${n(k)} N, ${n(a)} m from the pivot. ${who} pushes on the long end, ${n(b)} m from the pivot.`, "How hard a push does it take to hold the stone up?", r.pick([800, 1000, 1200, 1500]), r.pick([0.06, 0.08, 0.1]), r.pick([0.8, 1, 1.2])],
          [(k: number, a: number, b: number) => `${who} squeezes a nutcracker with ${k} N, ${n(a)} m from its hinge. The nut is ${n(b)} m from the hinge.`, "How hard does the nutcracker press on the nut?", r.pick([20, 25, 30, 40, 50]), r.pick([0.14, 0.15, 0.16]), r.pick([0.03, 0.04, 0.05])],
          [(k: number, a: number, b: number) => `A sack that weighs ${k} N lies on a seesaw, ${n(a)} m from the middle. ${who} pushes down on the other side, ${n(b)} m from the middle.`, "How hard a push keeps the seesaw level?", r.pick([150, 200, 250, 300]), r.pick([1, 1.2, 1.5, 1.8]), r.pick([0.8, 2, 2.2, 2.5])],
          [(k: number, a: number, b: number) => `${who} holds a fishing rod level, and a fish pulls straight down on its tip with ${k} N, ${n(a)} m from the lower hand. The upper hand holds the rod up, ${n(b)} m from the lower one.`, "How hard does the upper hand have to push? Ignore the weight of the rod.", r.pick([10, 15, 20, 30]), r.pick([2, 2.5, 3]), r.pick([0.4, 0.5, 0.6])],
        ] as const);
        const ans = (K * p) / q;
        return either(r, {
          question: `${story(K, p, q)} ${ask}`,
          right: { value: ans, why: `The torques have to match. One is ${n(K)} × ${n(p)} = ${n(K * p)} N·m, so the force is ${n(K * p)} / ${n(q)} = ${n(ans)} N.` },
          wrong: [
            [K, "It's the torques that have to be equal, not the forces, and the two forces act at different distances.", "no-distance", `The same force on both: ${n(K)} N`],
            [(K * q) / p, `The distances are swapped. ${q > p ? "The longer arm needs less force, not more" : "The shorter arm needs the larger force, not the smaller one"}.`, "upside-down", `${n(K)} × ${n(q)} / ${n(p)} = ${n((K * q) / p)} N`],
            [K * p, `That's the torque, in newton-meters. What force gives you that torque at ${n(q)} m?`, "stopped-early", `${n(K)} × ${n(p)} = ${n(K * p)}`],
          ],
          typed: { unit: "N", hint: "Force × distance from the pivot has to be the same for both." },
          solution: ["Nothing turns, so the two torques around the pivot cancel.", `One of them is ${n(K)} × ${n(p)} = ${n(K * p)} N·m.`, `The other one is the unknown force × ${n(q)}, so the force is ${n(K * p)} / ${n(q)} = ${n(ans)} N.`],
          sense: `This arm is ${n(q > p ? q / p : p / q, 2)} times ${q > p ? "as long, so the force is that many times smaller" : "shorter, so the force is that many times larger"}.`,
          proof: () => solve((f) => twistByWork(q, 0, 0, f) - twistByWork(p, 0, 0, K), 0, 1e5),
        });
      }
      if (level === 2) {
        const [story, L, d, W, sides] = r.pick([
          [(l: number, a: number, w: number) => `A light plank ${l} m long rests on a support at each end. ${who} weighs ${w} N and stands ${n(a)} m from the left end.`, r.pick([3, 4, 5, 6]), r.pick([0.5, 1, 1.2, 1.5, 2]), r.pick([400, 500, 600, 700, 800]), ["the left support", "the right support"]],
          [(l: number, a: number, w: number) => `${who} and ${other} carry a bag on a light pole, one of them at each end. The bag weighs ${w} N. The pole is ${n(l)} m long, and the bag hangs ${n(a)} m from ${who}.`, r.pick([2, 2.5, 3]), r.pick([0.4, 0.5, 0.6, 0.8]), r.pick([150, 200, 250, 300, 400]), [who, other]],
          [(l: number, a: number, w: number) => `A truck that weighs ${n(w)} N is standing on a bridge ${l} m long, which rests on its two ends. The middle of the truck is ${n(a)} m from the west end. Ignore the weight of the bridge.`, r.pick([20, 25, 30, 40]), r.pick([4, 5, 6, 8]), r.pick([60000, 80000, 90000, 120000]), ["the west end", "the east end"]],
        ] as const);
        if (Math.abs(d / L - 0.5) < 0.06) return null;
        const near = r.chance(0.35), arm = near ? L - d : d, ans = (W * arm) / L, [mine, far] = near ? [sides[0], sides[1]] : [sides[1], sides[0]], person = far === who || far === other, pivot = person ? `${far}'s hands` : far, there = person ? `${far} carries` : `${far} holds up`;
        return either(r, {
          question: `${story(L, d, W)} How much does ${mine} carry?`,
          right: { value: ans, why: `Around ${pivot}, the load makes a torque of ${n(W)} × ${n(arm)} = ${full(W * arm)} N·m. The arm on the other side is ${n(L)} m, so the force is ${full(W * arm)} / ${n(L)} = ${n(ans)} N.` },
          wrong: [
            [W / 2, `That would be right if the load were exactly in the middle. Here it's closer to ${sides[d < L / 2 ? 0 : 1]}.`, "equal-shares", `${n(W)} / 2 = ${n(W / 2)} N`],
            [W - ans, `You measured the load from ${mine}. The force you want has no arm there and drops out, so what you get is the load on ${far}.`, "other-point", `${n(W)} × ${n(L - arm)} / ${n(L)} = ${n(W - ans)} N`],
            [W * arm, "That's a torque, in newton-meters. Divide it by the arm of the force you want.", "stopped-early", `${n(W)} × ${n(arm)} = ${full(W * arm)}`],
          ],
          typed: { unit: "N", hint: `Measure the torques around ${pivot}. Then you don't need to know how much ${there}.` },
          solution: [`Measure the torques around ${pivot}. However much ${there}, that force has no arm here and drops out.`, `The load is ${n(arm)} m away and makes a torque of ${n(W)} × ${n(arm)} = ${full(W * arm)} N·m.`, `The force you want acts ${n(L)} m away and has to cancel that torque, so it's ${full(W * arm)} / ${n(L)} = ${n(ans)} N.`],
          sense: `The other one carries ${minus(W, ans)} N. The closer one carries more, as it should.`,
          // Another way: lift the one end a little and see how far the load rises.
          proof: () => W * slope((h) => arm * Math.sin(Math.asin(h / L)), 0),
        });
      }
      if (r.chance(0.45)) {
        const L = r.pick([3, 3.5, 4, 4.5, 4.8]), a = r.pick([1, 1.2, 1.5, 1.6, 2]), W = r.pick([400, 450, 500, 600, 700, 750]), bolt = r.chance(0.6), out = L - a, ans = (W * (bolt ? out : L)) / a, rest = (W * (bolt ? L : out)) / a;
        return either(r, {
          question: `A diving board is ${n(L)} m long. Its back end is bolted down, and it rests on a support ${n(a)} m in front of the bolt. ${who} weighs ${W} N and stands at the front end. How hard ${bolt ? "does the bolt pull the board down" : "does the support push up"}? Ignore the weight of the board.`,
          right: { value: ans, why: `Around the ${bolt ? "support" : "bolt"}, ${who} makes a torque of ${W} × ${n(bolt ? out : L)} = ${n(ans * a)} N·m. The ${bolt ? "bolt" : "support"} is ${n(a)} m away, so its force is ${n(ans * a)} / ${n(a)} = ${n(ans)} N.` },
          wrong: [
            [rest, `You measured from the ${bolt ? "bolt" : "support"}, where the force you want acts. That gives you the force of the ${bolt ? "support" : "bolt"} instead.`, "other-point", `${W} × ${n(bolt ? L : out)} / ${n(a)} = ${n(rest)} N`],
            [W, "It's the torques that have to match here, and the two arms aren't equally long.", "no-distance", `The same as the weight: ${W} N`],
            [(W * a) / (bolt ? out : L), "The two arms are swapped. The short arm needs the large force.", "upside-down", `${W} × ${n(a)} / ${n(bolt ? out : L)} = ${n((W * a) / (bolt ? out : L))} N`],
            [W / 2, "The two don't share the weight, because one pushes up and the other pulls down.", "equal-shares", `${W} / 2 = ${n(W / 2)} N`],
          ],
          typed: { unit: "N", hint: `Which point makes the force of the ${bolt ? "support" : "bolt"} drop out?` },
          solution: [`Measure the torques around the ${bolt ? "support" : "bolt"}, because its own force has no arm there.`, `${who} stands ${bolt ? `${n(L)} − ${n(a)} = ${n(out)}` : n(L)} m from that point and makes a torque of ${W} × ${n(bolt ? out : L)} = ${n(ans * a)} N·m.`, `The ${bolt ? "bolt" : "support"} is ${n(a)} m from it and has to cancel that torque.`, `So its force is ${n(ans * a)} / ${n(a)} = ${n(ans)} N.`],
          sense: `The forces balance too. The support pushes up with ${n(bolt ? rest : ans)} N, which is ${who}'s ${W} N plus the ${n(bolt ? ans : rest)} N of the bolt.`,
          // Another way: take the twists around the front end, with the support pushing up as hard as weight and bolt together.
          proof: () => solve((x) => (bolt ? (W + x) * out - x * L : x * out - (x - W) * L), 0, 1e5),
        });
      }
      const [b, h] = r.pick([[1, 3], [1, 4], [1.2, 4], [1.2, 4.8], [1.5, 4], [1.5, 5], [1.5, 3.6], [2, 4.8]] as const), Wl = r.pick([80, 100, 120, 150, 160, 200]), W = r.pick([500, 550, 600, 700, 750, 800]), [part, s] = r.pick([["a quarter", 0.25], ["halfway", 0.5], ["three quarters", 0.75]] as const);
      const twist = (Wl * b) / 2 + W * s * b, H = twist / h;
      return either(r, {
        question: `A ladder leans against a very smooth wall, which can only push straight out. The foot of the ladder is ${n(b)} m from the wall, and the top touches the wall ${n(h)} m up. The ladder weighs ${Wl} N. ${who} weighs ${W} N and stands ${part === "halfway" ? "halfway" : `${part} of the way`} up. How hard does the wall push on the ladder?`,
        right: { value: H, why: `Around the foot, the weights make a torque of ${Wl} × ${n(b / 2)} + ${W} × ${n(s * b)} = ${n(twist)} N·m. The wall pushes ${n(h)} m above the foot, so its push is ${n(twist)} / ${n(h)} = ${n(H)} N.` },
        wrong: [
          [(W * s * b) / h, `The ladder has weight too. It acts at the middle of the ladder, ${n(b / 2)} m from the foot.`, "one-part-only", `${W} × ${n(s * b)} = ${n(W * s * b)} N·m`, `${n(W * s * b)} / ${n(h)} = ${n((W * s * b) / h)} N`],
          [twist / b, `The wall pushes to the side, so its arm is the height, ${n(h)} m, not the ${n(b)} m along the ground.`, "along-for-across", `${n(twist)} / ${n(b)} = ${n(twist / b)} N`],
          [((Wl + W) * b) / h, `You let both weights act at the wall, ${n(b)} m from the foot. But the middle of the ladder is only ${n(b / 2)} m from the foot, and ${who} is ${n(s * b)} m from it.`, "other-point", `${n(Wl + W)} × ${n(b)} / ${n(h)} = ${n(((Wl + W) * b) / h)} N`],
          [twist, `That's the torque of the weights, in newton-meters. The wall has to cancel it from ${n(h)} m up.`, "stopped-early", `${Wl} × ${n(b / 2)} + ${W} × ${n(s * b)} = ${n(twist)}`],
        ],
        typed: { unit: "N", hint: "Measure the torques around the foot. The weights pull down, so their arms are along the ground. The wall pushes to the side, so its arm is a height." },
        solution: ["Measure the torques around the foot of the ladder. Whatever the ground does there, it has no arm.", `The ladder's weight acts at its middle, ${n(b / 2)} m from the foot along the ground: ${Wl} × ${n(b / 2)} = ${n((Wl * b) / 2)} N·m.`, `${who} is ${n(s)} × ${n(b)} = ${n(s * b)} m from the foot along the ground: ${W} × ${n(s * b)} = ${n(W * s * b)} N·m.`, `The wall's push is horizontal and passes ${n(h)} m above the foot, so its torque is the push × ${n(h)}, the other way.`, `The torques cancel, so the push is (${n((Wl * b) / 2)} + ${n(W * s * b)}) / ${n(h)} = ${n(H)} N.`],
        sense: `The ground has to push the foot toward the wall just as hard, by friction. The higher ${who} climbs, the more friction that takes, and that's why ladders slip.`,
        // Another way: let the foot slide out a little. The work of the sinking weights must match that of the friction, which is as large as the push of the wall.
        proof: () => { const length = Math.hypot(b, h), top = (x: number) => Math.sqrt(length ** 2 - x ** 2); return -slope((x) => (Wl / 2 + W * s) * top(x), b); },
      });
    },
  },
  {
    id: "fly-past", name: "Angular momentum without a circle",
    spot: "Something moves past a point, or around a center that only pulls it inward. Think of a car on a road, a comet or a satellite.",
    teach: [
      "Sit on a chair that swivels easily, and have a friend throw you a ball, straight and without any spin. If it comes right at your chest, you don't turn. If you catch it with your arm stretched out to the side, you start to turn. So where did the turning come from? The ball brought it along, even though it flew in a straight line.",
      "How much it brings is its momentum times the distance by which its line misses you. A 0.5 kg ball at 10 m/s, caught 0.8 m to the side, brings 0.5 × 10 × 0.8 = 4 kg·m²/s.",
      "As the ball flies toward you, its distance from you shrinks. But more and more of its speed counts as sideways, and less of it as coming closer. The two changes cancel, so the angular momentum stays the same the whole way.",
      "Now let something pull on it, but only toward the center, the way the Sun pulls on a comet. A pull like that has no lever arm, so it can't change the angular momentum. That means distance × sideways speed stays the same, and at half the distance the sideways speed is twice as great.",
    ],
    see: {
      demo: { module: "orbit", params: { speed: 36, distance: 1, starMass: 1 }, sliders: ["speed"] },
      guess: "This planet starts 1 AU from the Sun at 36 km/s, which is faster than it needs for a circle. So it climbs to about 2.7 AU before it turns back. How fast will it be moving out there? Work it out first, then run it and read the speed at the farthest point.",
      saw: "It's moving at about 13.3 km/s there. Multiply distance by speed at both ends and you get 1 × 36 = 36, and 2.71 × 13.3 = 36. The Sun slowed it down all the way out, but it couldn't change that product.",
    },
    plan: [
      "Choose the point you measure around, and draw the line of motion.",
      "Find the shortest distance from the point to that line. Or use the full distance and only the sideways part of the speed.",
      "Angular momentum = mass × speed × that shortest distance.",
      "If the only pull points at the center, distance × sideways speed is the same at any two places. At the nearest and the farthest point, all of the speed is sideways.",
    ],
    say: {
      ask: "The Sun pulls on a comet all the time. So why does the comet's angular momentum stay the same?",
      points: ["Only a torque can change angular momentum", "The Sun's pull points straight at the Sun", "Measured around the Sun, a pull like that has no lever arm", "So distance × sideways speed stays the same, and the comet speeds up when it comes closer"],
      model: "The pull does change the comet's speed and direction. But only a torque around the Sun could change its angular momentum, and a pull that points straight at the Sun has no lever arm there. So distance times sideways speed has to stay the same, and when the comet comes closer, it has to go faster.",
    },
    step: "Angular momentum",
    before: { lesson: "gravity", what: "how Kepler found the rule of equal areas, and why it means a pull toward the Sun" },
    make: (r, level): Made | null => {
      const L_UNIT = "kg·m²/s";
      if (level === 1) {
        const line = r.chance(0.65);
        const [thing, moves, m, v, d] = line ? r.pick([
          ["A car", "drives", r.pick([900, 1000, 1200, 1500]), r.pick([10, 15, 20, 25, 30]), r.pick([3, 4, 5, 6, 8])], ["A cyclist", "rides", r.pick([70, 80, 90]), r.pick([5, 6, 8, 10]), r.pick([2, 3, 4])], ["A gull", "flies", r.pick([0.8, 1, 1.2]), r.pick([10, 12, 15]), r.pick([5, 8, 20])],
          ["A bus", "drives", r.pick([8000, 9000]), r.pick([10, 12, 15]), r.pick([3, 4, 5])], ["A speed skater", "glides", r.pick([60, 70, 80]), r.pick([10, 12, 14]), r.pick([2, 3, 6])],
        ] as const) : r.pick([
          ["A stone", "is being whirled around on a string", r.pick([0.1, 0.2, 0.3, 0.5]), r.pick([4, 5, 6, 8]), r.pick([0.6, 0.8, 1.2])], ["A child", "is riding a carousel that turns steadily", r.pick([20, 25, 30, 40]), r.pick([1.5, 2, 2.5, 3]), r.pick([3, 4, 5])], ["The ball of a hammer thrower", "is being swung around on its wire", r.pick([4, 7.26]), r.pick([15, 20, 25]), r.pick([1.7, 1.8, 2])],
        ] as const);
        const L = m * v * d;
        if (line && r.chance(0.35)) return either(r, {
          question: `${thing} with a mass of ${n(m)} kg ${moves} past you along a straight line at a steady ${v} m/s. Measured around the spot where you stand, the angular momentum is ${n(L)} ${L_UNIT}. How far from you does the line of motion pass?`,
          right: { value: d, why: `The momentum is ${n(m)} × ${v} = ${n(m * v)} kg·m/s, and ${n(L)} / ${n(m * v)} = ${n(d)} m.` },
          wrong: [
            [L / m, `You divided only by the mass, but the momentum is mass × speed.`, "one-part-only", `${n(L)} / ${n(m)} = ${n(L / m)}`],
            [L / v, "You divided only by the speed, but the mass is part of the momentum too.", "one-part-only", `${n(L)} / ${v} = ${n(L / v)}`],
            [(m * v) / L, "You divided the wrong way around. If the same momentum gives more angular momentum, the distance has to be longer.", "upside-down", `${n(m * v)} / ${n(L)} = ${n((m * v) / L)}`],
          ],
          typed: { unit: "m", hint: "Angular momentum = momentum × the shortest distance to the line of motion." },
          solution: [`The momentum is ${n(m)} × ${v} = ${n(m * v)} kg·m/s.`, `Angular momentum is that × the shortest distance to the line, so the distance is ${n(L)} / ${n(m * v)} = ${n(d)} m.`],
          sense: "If the line were twice as far away, the same momentum would give twice the angular momentum around you.",
          proof: () => solve((q) => 2 * m * swept(q, v) - L, 0.01, 1000),
        });
        return either(r, {
          question: line ? `${thing} with a mass of ${n(m)} kg ${moves} past you along a straight line at a steady ${v} m/s. The line passes ${d} m from the spot where you stand. What is the angular momentum, measured around that spot?` : `${thing} ${moves}. The mass is ${n(m)} kg, the speed is ${n(v)} m/s, and the radius of the circle is ${n(d)} m. What is the angular momentum around the center?`,
          right: { value: L, why: `Multiply mass × speed × distance to the line of motion: ${n(m)} × ${n(v)} × ${n(d)} = ${n(L)} ${L_UNIT}.` },
          wrong: [
            ...(line ? [[0, "It doesn't have to go in a circle. Momentum that passes you at a distance counts.", "only-in-circles", "A straight line, so no angular momentum: 0"] as Draft["wrong"][number]] : []),
            [m * v, "That's the momentum. For angular momentum, its distance from the point counts too.", "no-distance", `${n(m)} × ${n(v)} = ${n(m * v)}`],
            [(m * v) / d, line ? "You divided by the distance. But the farther to the side it passes, the more angular momentum it has around you." : "You divided by the distance. But on a bigger circle, the same momentum has a longer arm, so it counts more.", "upside-down", `${n(m)} × ${n(v)} / ${n(d)} = ${n((m * v) / d)}`],
            [m * v * d * d, "The distance comes in only once here. It's squared in the moment of inertia, but that goes with ω and not with the speed.", "wrong-power", `${n(m)} × ${n(v)} × ${n(d)}² = ${n(m * v * d * d)}`],
          ],
          typed: { unit: L_UNIT, hint: "Multiply the momentum by the shortest distance from your point to the line of motion." },
          solution: [`The momentum is ${n(m)} × ${n(v)} = ${n(m * v)} kg·m/s.`, line ? `The line of motion passes ${d} m from you, and that's the lever arm.` : `On a circle all of the motion is sideways, so the lever arm is the radius, ${n(d)} m.`, `So the angular momentum is ${n(m * v)} × ${n(d)} = ${n(L)} ${L_UNIT}.`],
          sense: line ? "Nothing makes a torque here, so the angular momentum is the same before and after the moment of passing you." : "There's no torque around the center, so it stays the same all the way around.",
          // Another way: twice the mass times the area that the line from you to it sweeps over in one second.
          proof: () => {
            if (line) return 2 * m * swept(d, v);
            const sides = 1000, lap = (TURN * d) / v; return (2 * m * (sides / 2) * d * d * Math.sin(TURN / sides)) / lap;
          },
        });
      }
      if (level === 2) {
        if (r.chance(0.3)) {
          const [d, , far] = r.pick([[30, 40, 50], [40, 30, 50], [60, 80, 100], [50, 120, 130], [80, 60, 100], [6, 8, 10], [5, 12, 13], [12, 9, 15]] as const), [thing, m, v] = r.pick([["car drives", r.pick([900, 1100, 1200, 1500]), r.pick([15, 20, 25, 30])], ["bus drives", r.pick([8000, 9000, 12000]), r.pick([10, 15, 20])], ["motorcycle, rider included, drives", r.pick([250, 300]), r.pick([15, 20, 25])]] as const);
          return either(r, {
            question: `${capital(an(m))} kg ${thing} along a straight road at ${v} m/s. Right now it's ${far} m away from you in a straight line. When it passes you, it will be only ${d} m away. What is its angular momentum right now, measured around you?`,
            right: { value: m * v * d, why: `Its line of motion passes ${d} m from you, and that's true right now as well: ${n(m)} × ${v} × ${d} = ${n(m * v * d)} ${L_UNIT}.` },
            wrong: [
              [m * v * far, `At ${far} m, part of its speed points toward you, and only the sideways part counts. Use the shortest distance to its line instead.`, "whole-slanted", `${n(m)} × ${v} × ${far} = ${n(m * v * far)}`],
              [0, "It doesn't have to go in a circle. The road misses you by some distance, and that's enough.", "only-in-circles", "A straight road, so no angular momentum: 0"],
              [m * v, "That's the momentum. You still have to multiply by the distance to its line.", "no-distance", `${n(m)} × ${v} = ${n(m * v)}`],
            ],
            typed: { unit: L_UNIT, hint: "How far from you does its line of motion pass?" },
            solution: [`The momentum is ${n(m)} × ${v} = ${n(m * v)} kg·m/s.`, `Its lever arm is the shortest distance from you to the line of motion. That's where the road comes closest, ${d} m.`, `So the angular momentum is ${n(m * v)} × ${d} = ${n(m * v * d)} ${L_UNIT}, now and at every other moment.`],
            sense: `You can also do it the other way. Right now ${d}/${far} of the ${v} m/s is sideways, and multiplying that part by ${far} m gives the same result.`,
            proof: () => { const x = Math.sqrt(far * far - d * d); return m * far * v * Math.sin(Math.atan2(d, x)); },
          });
        }
        const sun = r.chance(0.7), near = sun ? r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2]) : r.pick([6600, 6800, 7000, 7500, 8000]), far = sun ? r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]) : r.pick([12000, 16000, 20000, 30000, 42000]);
        const v = round(Math.sqrt((2 * (sun ? 887 : 398600) * far) / (near * (near + far))), 2), w = (v * near) / far, back = r.chance(0.3), unit = sun ? "AU" : "km", thing = sun ? r.pick(near >= 0.5 && far <= 5 ? ["A comet", "An asteroid", "A space probe"] : ["A comet"]) : r.pick(["A satellite", "A spent rocket stage"]), center = sun ? "the Sun" : "the center of the Earth";
        // Either the speed at the far end is asked, or the one at the near end.
        const [d1, v1, d2, v2] = back ? [far, round(w, 3), near, (round(w, 3) * far) / near] : [near, v, far, w];
        return either(r, {
          question: `${thing} is ${n(d1)} ${unit} from ${center} at the ${back ? "farthest" : "nearest"} point of its orbit, where it moves at ${n(v1)} km/s. At the ${back ? "nearest" : "farthest"} point it's ${n(d2)} ${unit} away. How fast does it move there?`,
          right: { value: v2, why: `At both ends all of the motion is sideways, so distance × speed is the same. That gives ${n(d1)} × ${n(v1)} / ${n(d2)} = ${n(v2)} km/s.` },
          wrong: [
            [v1, `The pull points at ${sun ? "the Sun" : "the Earth"}, so it makes no torque, but it does change the speed. What stays the same is distance × speed.`, "wrong-thing-stays", `The speed stays: ${n(v1)} km/s`],
            [(v1 * d2) / d1, "The distances are swapped. It has to be fast close in and slow far out.", "upside-down", `${n(v1)} × ${n(d2)} / ${n(d1)} = ${n((v1 * d2) / d1)} km/s`],
            [v1 * Math.sqrt(d1 / d2), "The square root belongs to a different rule, the one that compares planets on different circles. Here a single object moves from one distance to another.", "wrong-power", `${n(v1)} × √(${n(d1)} / ${n(d2)}) = ${n(v1 * Math.sqrt(d1 / d2))} km/s`],
            [v1 * (d1 / d2) ** 2, "The pull depends on the square of the distance, but the speed at the two ends doesn't.", "wrong-power", `${n(v1)} × (${n(d1)} / ${n(d2)})² = ${n(v1 * (d1 / d2) ** 2)} km/s`],
          ],
          typed: { unit: "km/s", hint: "The pull has no lever arm around the center. So which product is the same at both ends?" },
          solution: ["The pull always points at the center, so it makes no torque around it, and the angular momentum stays the same.", "At the nearest and the farthest point, the motion is at right angles to the line to the center, so all of the speed counts.", `So distance × speed is the same at both: ${n(d1)} × ${n(v1)} = ${n(d1 * v1)}.`, `At the other end the speed is ${n(d1 * v1)} / ${n(d2)} = ${n(v2)} km/s.`],
          sense: `It's ${n(far / near)} times ${back ? "closer in there, so it has to be that many times faster" : "farther out there, so it has to be that many times slower"}. The mass doesn't matter, because it cancels.`,
          proof: () => speedAtOtherEnd(d1, d2, v1),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const R = 6400, h1 = r.pick([200, 300, 400, 500, 600, 800, 1000]), h2 = r.pick([5000, 8000, 10000, 15000, 20000, 30000]), near = R + h1, far = R + h2, v = round(Math.sqrt((2 * 398600 * far) / (near * (near + far))), 3), w = (v * near) / far;
        return either(r, {
          question: `At its lowest point, a satellite is ${n(h1)} km above the ground and moves at ${n(v)} km/s. At its highest point it's ${n(h2)} km above the ground. How fast is it moving there? The radius of the Earth is ${n(R)} km.`,
          right: { value: w, why: `The distances have to be measured from the center of the Earth, so they're ${n(near)} km and ${n(far)} km. The speed is ${n(v)} × ${n(near)} / ${n(far)} = ${n(w)} km/s.` },
          wrong: [
            [(v * h1) / h2, "You used the heights above the ground. The pull points at the center of the Earth, so the distances have to start there.", "other-point", `${n(v)} × ${n(h1)} / ${n(h2)} = ${n((v * h1) / h2)} km/s`],
            [v, "Gravity slows it down on the way up. What stays the same is distance × speed.", "wrong-thing-stays", `The speed stays: ${n(v)} km/s`],
            [(v * far) / near, "The distances are swapped. It has to be slower when it's higher up.", "upside-down", `${n(v)} × ${n(far)} / ${n(near)} = ${n((v * far) / near)} km/s`],
          ],
          typed: { unit: "km/s", hint: "Around which point does the pull make no torque? Measure both distances from there." },
          solution: ["The pull points at the center of the Earth, so the angular momentum around the center stays the same.", `Measured from the center, the distances are ${n(R)} + ${n(h1)} = ${n(near)} km and ${n(R)} + ${n(h2)} = ${n(far)} km.`, "At the lowest and the highest point all of the motion is sideways, so distance × speed is the same at both.", `So the speed at the highest point is ${n(near)} × ${n(v)} / ${n(far)} = ${n(w)} km/s.`],
          sense: `The distance from the center grew ${n(far / near)} times, so the speed dropped by the same factor. The height grew ${n(h2 / h1, 2)} times, but that isn't what counts.`,
          proof: () => speedAtOtherEnd(near, far, v),
        });
      }
      if (kind === 1) {
        const near = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]), far = r.pick([3, 5, 8, 10, 15, 20]), d = r.pick([1, 1.5, 2, 2.5]), V = round(Math.sqrt((2 * 887 * far) / (near * (near + far))), 3), v = round(Math.sqrt(887 * (2 / d - 2 / (near + far))), 3);
        const q = Math.round((Math.asin((near * V) / (d * v)) * 180) / Math.PI), ans = (d * v * Math.sin(rad(q))) / V;
        if (Math.abs(ans / near - 1) > 0.003) return null;
        const side = v * Math.sin(rad(q)), product = fit(d * side, (x) => [x / V]), across = fit(side, (x) => [d * x]);
        return either(r, {
          question: `A comet is falling in toward the Sun. At a distance of ${n(d)} AU it moves at ${n(v)} km/s, and its path makes an angle of ${q} degrees with the line to the Sun. At its nearest point it will move at ${n(V)} km/s. How close to the Sun does it get?`,
          right: { value: ans, why: `Only the sideways part counts, so the product is ${n(d)} × ${n(v)} × sin ${q}° = ${product}. At the nearest point all of the ${n(V)} km/s is sideways, and ${product} / ${n(V)} = ${n(ans)} AU.` },
          wrong: [
            [(d * v) / V, `Out there, part of the motion points toward the Sun. Only the part at right angles to the line to the Sun counts.`, "whole-slanted", `${n(d)} × ${n(v)} / ${n(V)} = ${n((d * v) / V)} AU`],
            [(d * v * Math.cos(rad(q))) / V, "The cosine gives you the part of the speed along the line to the Sun, and that part has no lever arm.", "along-for-across", `${n(d)} × ${n(v)} × cos ${q}° / ${n(V)} = ${n((d * v * Math.cos(rad(q))) / V)} AU`],
            [(d * V) / (v * Math.sin(rad(q))), "The speeds are swapped. Where the comet is faster, it has to be closer.", "upside-down", `${n(d)} × ${n(V)} / (${n(v)} × sin ${q}°) = ${n((d * V) / (v * Math.sin(rad(q))))} AU`],
          ],
          typed: { unit: "AU", hint: "Distance × sideways speed stays the same. How much of its speed is sideways out there, and how much at the nearest point?" },
          solution: ["The Sun's pull has no lever arm around the Sun, so distance × sideways speed stays the same.", `At ${n(d)} AU, the sideways part of the speed is ${n(v)} × sin ${q}° = ${across} km/s.`, `So the product is ${n(d)} × ${across} = ${product}.`, `At the nearest point it isn't getting closer or farther away, so all of its speed is sideways, and the distance is ${product} / ${n(V)} = ${n(ans)} AU.`],
          sense: `It's less than ${n(d)} AU, as it has to be, and the comet has sped up on the way in.`,
          // Another way: follow the comet in small steps under the Sun's gravity and see where it turns.
          proof: () => { const s = rad(q), b = moving({ x: d, vx: -v * Math.cos(s), vy: v * Math.sin(s) }, (c) => { const r3 = Math.hypot(c.x, c.y) ** 3; return [(-887 * c.x) / r3, (-887 * c.y) / r3]; }, (c) => c.x * c.vx + c.y * c.vy >= 0, (0.003 * near) / V); return Math.hypot(b.x, b.y); },
        });
      }
      const [thing, place, masses] = r.pick([["stone", "a bridge", [0.5, 1, 2, 3]], ["flowerpot", "a high balcony", [1, 2, 3, 5]], ["melon", "a tall tower", [1, 2, 3, 4]], ["bag of flour", "a high window", [0.5, 1, 2]]] as const), m = r.pick(masses), d = r.pick([2, 3, 4, 5, 6, 8]), t = r.pick([0.5, 1, 1.2, 1.5, 2]), L = m * g * t * d;
      return either(r, {
        question: `${capital(an(m))} kg ${thing} is dropped from ${place} and falls straight down. You're standing ${d} m to the side of its path. What is its angular momentum around the spot where you stand after ${many(t, "second")}, while it's still falling? Ignore the air.`,
        right: { value: L, why: `Its weight makes a steady torque of ${n(m)} × 9.8 × ${d} = ${n(m * g * d)} N·m around you. After ${many(t, "second")}, that adds up to ${n(L)} ${L_UNIT}.` },
        wrong: [
          [0, "It does fall straight down. But its line misses you, and momentum that misses you counts.", "only-in-circles", "No circle, so no angular momentum: 0"],
          [m * g * t, "That's its momentum. You still have to multiply by the distance to its line of motion.", "no-distance", `${n(m)} × 9.8 × ${n(t)} = ${n(m * g * t)}`],
          [m * g * d, "That's the torque of its weight around you, which tells you how much angular momentum is added each second.", "stopped-early", `${n(m)} × 9.8 × ${d} = ${n(m * g * d)}`],
        ],
        typed: { unit: L_UNIT, hint: "What torque does its weight make around you? And what does a torque do every second?" },
        solution: [`Its weight, ${n(m)} × 9.8 = ${n(m * g)} N, acts along a line that passes ${d} m from you, so the torque around you is ${n(m * g * d)} N·m.`, "Torque is the rate at which angular momentum changes. It starts from zero, and the torque stays the same during the fall.", `So after ${many(t, "second")} it's ${n(m * g * d)} × ${n(t)} = ${n(L)} ${L_UNIT}.`, `You can check it with the speed. By then it's falling at 9.8 × ${n(t)} = ${n(g * t)} m/s, and mass × speed × distance is ${n(m)} × ${n(g * t)} × ${d} = ${n(L)}.`],
        sense: "If you stood right under it, the distance would be zero, and it would have no angular momentum around you. It would also be a much worse place to stand.",
        proof: () => { const b = moving({ x: d, y: 30 }, () => [0, -g], (q) => q.t > t - 0.0005, 0.001); return Math.abs(m * (b.x * b.vy - b.y * b.vx)); },
      });
    },
  },
  {
    id: "turning-twins", name: "Newton's law for turning",
    spot: "A torque acts on a wheel or another stiff object, and you know its moment of inertia. The question may ask how quickly it speeds up, how much work or power that takes, or how much energy it holds.",
    teach: [
      "Turn a bicycle upside down and push along the tire with 2 N. The rim is 0.3 m from the axle, so the torque is 0.6 N·m. Say the wheel's moment of inertia is 0.1 kg·m². Then it gains 0.6 / 0.1 = 6 radians per second every second, and after 2 seconds it's turning at 12 radians per second, about two turns a second.",
      "That's just F = m a with the words swapped. Force becomes torque, mass becomes moment of inertia, and acceleration becomes angular acceleration, the turning speed gained each second. Everything you know about motion along a line carries over like this.",
      "The energy does too, because ½ m v² becomes ½ I ω². For our wheel that's ½ × 0.1 × 12² = 7.2 J. Did your hand really supply that much? In 2 seconds the wheel turned through ½ × 6 × 2² = 12 radians, and work is torque × angle, so 0.6 × 12 = 7.2 J. It matches.",
      "One thing is new. The moment of inertia depends on how much mass there is, but also on where it is, because each kilogram counts with the square of its distance from the axle.",
    ],
    see: {
      demo: { plot: "axisinertia" },
      guess: "A 3 kg stick, 1.2 m long, turns around an axis through its middle, and then around one at its end, 0.6 m away. The torque is the same both times. How many times longer does it take around the end to reach the same turning speed? Make a guess, then read the two moments of inertia.",
      saw: "It's 0.36 kg·m² around the middle and 1.44 kg·m² around the end, four times as much. So the same torque gives a quarter of the angular acceleration and needs four times as long. The mass is still the same, but on average it's farther from the axis.",
    },
    plan: [
      "Find the torque of each force, which is force × distance from the axle.",
      "Find the moment of inertia. For separate weights, add up m r².",
      "Use α = torque / I to see how much turning speed is gained each second.",
      "From there it works like motion along a line: ω = α t, angle = ½ α t², work = torque × angle, power = torque × ω, energy = ½ I ω².",
      "Keep ω in radians per second all the way through.",
    ],
    say: {
      ask: "Two wheels have the same mass. Why can one of them be much harder to spin up than the other?",
      points: ["It matters where the mass is", "At the same turning speed, mass far from the axle has to move faster", "It also has a longer arm, so it takes more torque to speed it up", "So the distance counts squared"],
      model: "It depends on where the mass is. If most of it is in the rim, it has to move fast even when the wheel turns slowly, and it also has a long lever arm. Both of those make the wheel harder to spin up, so the distance counts squared. If the mass is near the hub, the same kilograms hardly have to move.",
    },
    step: "Every law has a twin",
    before: { lesson: "newtons-laws", what: "how the total force determines the acceleration, F = m a" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const [thing, inertias, torques, most] = r.pick([["grindstone", [0.5, 1, 1.5, 2, 2.5], [2, 3, 4, 5, 6, 8], 20], ["potter's wheel", [0.8, 1, 1.5, 2], [1, 2, 3, 4], 20], ["playground merry-go-round", [200, 250, 300, 400, 500], [40, 60, 80, 100, 120, 150], 3], ["bicycle wheel", [0.08, 0.1, 0.12], [0.3, 0.4, 0.5, 0.6], 40], ["ship's propeller", [500, 800, 1000], [1000, 1500, 2000], 15]] as const);
        const I = r.pick(inertias), T = r.pick(torques), t = r.pick([2, 3, 4, 5, 6, 8, 10]), al = T / I, w = al * t;
        // Only numbers that end by themselves, so that every line comes out exactly.
        if (w < 0.8 || w > most || Math.abs(al - round(al)) > 1e-9) return null;
        if (r.chance(0.6)) return either(r, {
          question: `A ${thing} has a moment of inertia of ${n(I)} kg·m² and is at rest. A steady torque of ${n(T)} N·m acts on it. How fast is it turning after ${t} seconds?`,
          right: { value: w, why: `It gains α = ${n(T)} / ${n(I)} = ${rate(al)} every second. After ${t} seconds that's ${rate(w)}.` },
          wrong: [
            [al, `That's how much it gains in one second, and the torque acts for ${t} of them.`, "stopped-early", `${n(T)} / ${n(I)} = ${n(al)}`],
            [T * t, "You left out the moment of inertia. Something that's harder to turn has to speed up more slowly.", "one-part-only", `${n(T)} × ${t} = ${n(T * t)}`],
            [(I / T) * t, "You divided the wrong way around. More torque has to give more turning speed.", "upside-down", `${n(I)} / ${n(T)} × ${t} = ${n((I / T) * t)}`],
          ],
          typed: { unit: RATE, hint: "Torque = I α tells you how much turning speed it gains each second." },
          solution: [`Torque = I α is the turning version of F = m a. So α = ${n(T)} / ${n(I)}, which means it gains ${rate(al)} every second.`, `It starts from rest, so after ${t} seconds ω = ${n(al)} × ${t} = ${rate(w)}.`],
          sense: `That's ${spin(w / TURN, 2)}.`,
          proof: () => spinUp(al, t).w,
        });
        return either(r, {
          question: `A ${thing} has a moment of inertia of ${n(I)} kg·m² and is at rest. After ${t} seconds it should be turning at ${rate(w)}. What steady torque does that take?`,
          right: { value: T, why: `It has to gain ${n(w)} / ${t} = ${rate(al)} every second, and torque = I α = ${n(I)} × ${n(al)} = ${n(T)} N·m.` },
          wrong: [
            [I * w, `That torque would do it in one second, but you have ${t} seconds.`, "stopped-early", `${n(I)} × ${n(w)} = ${n(I * w)}`],
            [al / I, "You divided by the moment of inertia. But the larger it is, the more torque you need.", "upside-down", `${n(al)} / ${n(I)} = ${n(al / I)}`],
            [al, "You left out the moment of inertia. This would only be right for exactly 1 kg·m².", "one-part-only", `${n(w)} / ${t} = ${n(al)}`],
          ],
          typed: { unit: "N·m", hint: "How much turning speed does it have to gain each second?" },
          solution: [`It has to gain ${rate(w)} in ${t} seconds, so α = ${n(w)} / ${t} = ${n(al)} every second.`, `Torque = I α = ${n(I)} × ${n(al)} = ${n(T)} N·m.`],
          sense: `If you had twice the time, you'd need only half the torque.`,
          proof: () => solve((q) => spinUp(q / I, t).w - w, 0, 1e5),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 3);
        if (kind === 3) {
          const [story, T, rpm] = r.pick([["The motor of a small car turns its shaft", r.pick([80, 100, 120, 150]), r.pick([2000, 2400, 3000])], ["A cyclist turns the pedals", r.pick([12, 15, 20, 25]), r.pick([60, 75, 90])], ["An electric drill turns its bit", r.pick([2, 3, 4, 5]), r.pick([300, 600, 900])], ["The motor of a washing machine turns the drum", r.pick([4, 5, 6, 8]), r.pick([600, 900, 1200])]] as const), w = (TURN * rpm) / 60, P = T * w, omega = fit(w, (q) => [T * q]);
          return either(r, {
            question: `${story} with a torque of ${T} N·m, at ${n(rpm)} turns a minute. How much power does that take?`,
            right: { value: P, why: `Power is torque × ω. Here ω = 2π × ${n(rpm)} / 60 = ${inRate(omega)}, and ${T} × ${omega} = ${n(P)} W.` },
            wrong: [
              [(T * rpm) / 60, "You used turns per second for ω, but each turn is 2π radians.", "turns-not-radians", `${n(rpm)} / 60 = ${n(rpm / 60)}`, `${T} × ${n(rpm / 60)} = ${n((T * rpm) / 60)} W`],
              [P * 60, "That's the work done in a whole minute, in joules. Power is the work done in one second.", "stopped-early", `${T} × 2π × ${n(rpm)} = ${n(P * 60)}`],
              [w, "That's ω, in radians per second. The power also depends on the torque.", "stopped-early", `2π × ${n(rpm)} / 60 = ${omega}`],
            ],
            typed: { unit: "W", hint: "For motion along a line, power is force × speed. What are the turning versions of those two?" },
            solution: ["Work is torque × angle, so the work done each second is torque × the angle turned each second, and that angle is ω.", `ω = 2π × ${n(rpm)} / 60 = ${inRate(omega)}.`, `Power = torque × ω = ${T} × ${omega} = ${n(P)} W.`],
            sense: P > 1500 ? `One horsepower is about 740 W, so this is about ${n(P / 740, 2)} horsepower.` : `A person in good shape can keep up about 150 W for an hour. This is ${n(P, 2)} W.`,
            // Another way: the same torque as a force on a circle of 1 m, and its way in one second.
            proof: () => { const sides = 720; let sum = 0; for (let i = 0; i < sides; i++) sum += T * 2 * Math.sin(Math.PI / sides); return (sum * rpm) / 60; },
          });
        }
        if (kind === 0) {
          const [thing, F, d, I] = r.pick([["grindstone", r.pick([20, 30, 40]), r.pick([0.2, 0.25, 0.3]), r.pick([1, 1.5, 2, 2.5])], ["playground merry-go-round", r.pick([50, 60, 80, 100]), r.pick([1.2, 1.5, 1.8]), r.pick([200, 300, 400])], ["bicycle wheel on a stand", r.pick([1, 2, 3]), r.pick([0.3, 0.32, 0.35]), r.pick([0.1, 0.12, 0.15])]] as const), t = r.pick([2, 3, 4, 5]), w = (F * d * t) / I;
          if (w > (I > 100 ? 3 : I < 0.2 ? 40 : 20)) return null;
          return either(r, {
            question: `A ${thing} is at rest, and ${who} starts pushing along its rim with a steady ${n(F)} N. The rim is ${n(d)} m from the axle, and the moment of inertia is ${n(I)} kg·m². How fast is it turning after ${t} seconds?`,
            right: { value: w, why: `The torque is ${n(F)} × ${n(d)} = ${n(F * d)} N·m, so it gains ${n(F * d)} / ${n(I)} = ${rate((F * d) / I)} every second. After ${t} seconds that's ${rate(w)}.` },
            wrong: [
              [(F * t) / I, `You used the force as if it were the torque. But it acts ${n(d)} m from the axle, and that distance has to go in.`, "no-distance", `${n(F)} / ${n(I)} × ${t} = ${n((F * t) / I)}`],
              [(F * d) / I, `That's what it gains in one second, but the push lasts ${t} seconds.`, "stopped-early", `${n(F)} × ${n(d)} / ${n(I)} = ${n((F * d) / I)}`],
              [F * d * t, "You left out the moment of inertia. This would only be right for exactly 1 kg·m².", "one-part-only", `${n(F)} × ${n(d)} × ${t} = ${n(F * d * t)}`],
              [(F * t) / d / I, "You divided the force by the distance. But a push farther from the axle gives more torque, not less.", "upside-down", `${n(F)} / ${n(d)} / ${n(I)} × ${t} = ${n((F * t) / d / I)}`],
            ],
            typed: { unit: RATE, hint: "Find the torque first, then the gain each second, and then use the time." },
            solution: [`The push goes along the rim, so the lever arm is the full ${n(d)} m, and the torque is ${n(F)} × ${n(d)} = ${n(F * d)} N·m.`, `Torque = I α, so α = ${n(F * d)} / ${n(I)}, which means it gains ${rate((F * d) / I)} every second.`, `After ${t} seconds ω = ${n((F * d) / I)} × ${t} = ${rate(w)}.`],
            sense: `That's ${spin(w / TURN, 2)}, and the rim is then moving at ${n(w * d)} m/s.`,
            // Another way: work. Torque × angle must have become ½ I ω².
            proof: () => { const { angle } = spinUp((F * d) / I, t); return Math.sqrt((2 * F * d * angle) / I); },
          });
        }
        if (kind === 1) {
          const m = r.pick([0.5, 1, 1.5, 2, 3]), d = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]), count = r.pick([2, 3, 4]), al = r.pick([2, 3, 4, 5, 6, 8]), I = count * m * d * d, T = I * al;
          return either(r, {
            question: `${count === 2 ? "Two weights" : count === 3 ? "Three weights" : "Four weights"} of ${n(m)} kg each sit at the ends of light spokes, ${n(d)} m from the axle. What torque makes the turning speed grow by ${al} radians per second every second? Ignore the mass of the spokes.`,
            right: { value: T, why: `I = ${count} × ${n(m)} × ${n(d)}² = ${n(I)} kg·m², and torque = I α = ${n(I)} × ${al} = ${n(T)} N·m.` },
            wrong: [
              [count * m * d * al, "In the moment of inertia the distance is squared. It comes in once for the speed of the weights and once more for their arm.", "wrong-power", `${count} × ${n(m)} × ${n(d)} = ${n(count * m * d)}`, `${n(count * m * d)} × ${al} = ${n(count * m * d * al)}`],
              [m * d * d * al, `That's enough for one weight, but there are ${count}.`, "one-part-only", `${n(m)} × ${n(d)}² × ${al} = ${n(m * d * d * al)} N·m`],
              [count * m * al, "You left out the distance. Weights close to the axle are easy to turn, and the same weights far out are hard to turn.", "no-distance", `${count} × ${n(m)} × ${al} = ${n(count * m * al)}`],
              [I, "That's the moment of inertia. Multiply it by α to get the torque.", "stopped-early", `${count} × ${n(m)} × ${n(d)}² = ${n(I)}`],
            ],
            typed: { unit: "N·m", hint: "First add up m r² for all the weights. Then use torque = I α." },
            solution: [`Each weight contributes m r² = ${n(m)} × ${n(d)}² = ${n(m * d * d)} kg·m².`, `All of them together give I = ${count} × ${n(m * d * d)} = ${n(I)} kg·m².`, `Torque = I α = ${n(I)} × ${al} = ${n(T)} N·m.`],
            sense: `At twice the distance, the same weights would need four times the torque.`,
            // Another way: forces. Each weight speeds up along its circle, and the push for that acts at its arm.
            proof: () => { let sum = 0; for (let i = 0; i < count; i++) sum += twistByWork(d, 0, 0, m * (d * al)); return sum; },
          });
        }
        const [thing, forces, arms] = r.pick([["the crank of a winch", [30, 40, 50, 60, 80], [0.25, 0.3, 0.35, 0.4]], ["the handle of a coffee mill", [10, 12, 15, 20], [0.12, 0.15, 0.18]], ["the wheel of a big valve", [40, 50, 60, 80], [0.2, 0.25, 0.3]], ["the crank of a car jack", [30, 40, 50, 60], [0.15, 0.2]]] as const);
        const F = r.pick(forces), d = r.pick(arms), turns = r.pick([3, 4, 5, 6, 8, 10, 12, 20]), work = F * d * TURN * turns, angle = fit(TURN * turns, (q) => [F * d * q]);
        return either(r, {
          question: `${who} turns ${thing}, always pushing straight along the circle with ${F} N, ${n(d)} m from the axle. How much work does ${who} do in ${turns} turns?`,
          right: { value: work, why: `The torque is ${F} × ${n(d)} = ${n(F * d)} N·m, and the angle is 2π × ${turns} = ${angle} radians. Multiply them and you get ${n(work)} J.` },
          wrong: [
            [F * d * turns, "Work is torque × angle only if the angle is in radians, and each turn is 2π of them.", "turns-not-radians", `${n(F * d)} × ${turns} = ${n(F * d * turns)} J`],
            [F * d, "That's the torque. The work also depends on how far it gets turned.", "stopped-early", `${F} × ${n(d)} = ${n(F * d)}`],
            [F * TURN * turns, "You multiplied the force by the angle. But how far the hand moves also depends on its distance from the axle.", "no-distance", `${F} × 2π × ${turns} = ${n(F * TURN * turns)}`],
          ],
          typed: { unit: "J", hint: "For motion along a line, work is force × distance. What are the turning versions of those two?" },
          solution: ["Work is torque × angle, just as it's force × distance for motion along a line.", `The torque is ${F} × ${n(d)} = ${n(F * d)} N·m.`, `The angle is ${turns} turns, or 2π × ${turns} = ${angle} radians.`, `So the work is ${n(F * d)} × ${angle} = ${n(work)} J.`],
          sense: `The same energy would lift 10 kg by ${n(work / (10 * g), 2)} m.`,
          proof: () => { let sum = 0; const sides = 720; for (let i = 0; i < sides * turns; i++) sum += F * 2 * d * Math.sin(Math.PI / sides); return sum; },
        });
      }
      if (r.chance(0.5)) {
        const m = r.pick([5, 8, 10, 12, 15]), d = r.pick([0.1, 0.12, 0.15, 0.2]), I = r.pick([0.1, 0.15, 0.2, 0.3, 0.4, 0.5]), a = (m * g) / (m + I / (d * d)), al = fit((m * g * d) / I, (q) => [q * d]);
        // The drum counts like so many kilograms more, with just enough decimals for the sums to come out as written.
        const k = I / (d * d), like = [1, 2, 3, 4].map((places) => Number(k.toFixed(places))).find((q) => round((m * g) / (m + q)) === round(a)) ?? k, [more, all] = [n(like, 6), n(m + like, 6)];
        return either(r, {
          question: `The crank of a well breaks off, and ${an(m)} kg bucket falls into the well. Its rope unwinds from a drum with a radius of ${n(d)} m and a moment of inertia of ${n(I)} kg·m². What is the acceleration of the bucket? Ignore friction and the mass of the rope.`,
          right: { value: a, why: `The weight has to speed up the ${m} kg bucket and also the drum, which acts like an extra I / r² = ${more} kg. So a = ${n(m * g)} / ${all} = ${n(a)} m/s².` },
          wrong: [
            [g, "That would be free fall. Here the rope holds the bucket back, because the drum has to be turned as well.", "one-part-only", "a = 9.8 m/s²"],
            [(m * g * d * d) / I, "You let the rope pull with the full weight of the bucket. But then nothing would be left over to speed up the bucket itself.", "one-part-only", `Torque: ${n(m * g)} × ${n(d)} = ${n(m * g * d)} N·m`, `α = ${n(m * g * d)} / ${n(I)} = ${al}`, `a = ${al} × ${n(d)} = ${n((m * g * d * d) / I)} m/s²`],
            [(m * g) / (m + I / d), "The drum acts like an extra mass of I / r², with the radius squared. It comes in once for the torque, and once to turn α into a.", "wrong-power", `${n(m * g)} / (${m} + ${n(I)} / ${n(d)}) = ${n((m * g) / (m + I / d))} m/s²`],
            [a / d, "That's α, the angular acceleration of the drum. Multiply it by r to get the acceleration of the rope and the bucket.", "turning-for-speed", `α = ${n(a / d)}`],
          ],
          typed: { unit: "m/s²", hint: "Write one law for the bucket and one for the drum. The pull of the rope is in both of them, and a = r α." },
          solution: [`Call the pull of the rope P. For the bucket, ${n(m * g)} − P = ${m} × a.`, `For the drum, the rope makes a torque of P × ${n(d)}, and that equals I α = ${n(I)} × α.`, `The rope unwinds as fast as the rim moves, so α = a / ${n(d)}. That gives P = ${n(I)} × a / ${n(d)}² = ${more} × a.`, `Put this into the first line and you get ${n(m * g)} = (${m} + ${more}) × a.`, `So a = ${n(m * g)} / ${all} = ${n(a)} m/s².`],
          sense: `It's less than 9.8, as it should be. The rope pulls with ${n((I / d / d) * a)} N and not with the full ${n(m * g)} N, because otherwise the bucket wouldn't speed up at all.`,
          // Another way: energy. What the bucket loses in height goes into the bucket and the drum.
          proof: () => { const v2 = solve((q) => 0.5 * m * q + 0.5 * I * (q / (d * d)) - m * g * 1, 0, 100); return v2 / 2; },
        });
      }
      const [thing, I, rpm] = r.pick([["The flywheel of an old steam engine", r.pick([500, 800, 1000, 1500]), r.pick([60, 80, 100, 120])], ["The flywheel of a car engine", r.pick([0.15, 0.2, 0.25]), r.pick([900, 1500, 2000, 3000])], ["A grindstone", r.pick([1, 1.5, 2]), r.pick([90, 120, 150])], ["A flywheel that stores energy for a race car", r.pick([0.02, 0.025, 0.03]), r.pick([20000, 30000, 40000])]] as const);
      const w = (TURN * rpm) / 60, E = 0.5 * I * w * w, omega = fit(w, (q) => [0.5 * I * q * q, I * q, 0.5 * q * q]), each = fit(rpm / 60, (q) => [0.5 * I * q * q]);
      return either(r, {
        question: `${thing} has a moment of inertia of ${n(I)} kg·m² and makes ${n(rpm)} turns a minute. How much energy is in its turning?`,
        right: { value: E, why: `ω = 2π × ${n(rpm)} / 60 = ${inRate(omega)}, and ½ × ${n(I)} × ${omega}² = ${n(E)} J.` },
        wrong: [
          [0.5 * I * (rpm / 60) ** 2, "You used turns per second for ω. Each turn is 2π radians, and since ω is squared here, that makes your answer about 39 times too small.", "turns-not-radians", `ω = ${n(rpm)} / 60 = ${each}`, `½ × ${n(I)} × ${each}² = ${n(0.5 * I * (rpm / 60) ** 2)} J`],
          [I * w, "That's I ω, the angular momentum. For the energy, ½ I ω², take half of it and multiply by ω once more.", "stopped-early", `${n(I)} × ${omega} = ${n(I * w)}`],
          [0.5 * w * w, "You left out the moment of inertia. At the same ω, a wheel that's harder to turn holds more energy.", "one-part-only", `½ × ${omega}² = ${n(0.5 * w * w)}`],
        ],
        typed: { unit: "J", hint: "First change turns per minute into radians per second. Then use the turning version of ½ m v²." },
        solution: [`In one second it makes ${n(rpm)} / 60 = ${withUnit(rpm / 60, "turns")}, and each turn is 2π radians. So ω = 2π × ${n(rpm)} / 60 = ${inRate(omega)}.`, "For turning, the energy of motion ½ m v² becomes ½ I ω².", `½ × ${n(I)} × ${omega}² = ${n(E)} J.`],
        sense: `The same energy would lift a 70 kg person by ${n(E / (70 * g), 2)} m.`,
        // Another way: put the mass into a ring of radius 1 m, cut the ring into beads, and add up ½ m v².
        proof: () => { let sum = 0; for (let i = 0; i < 500; i++) sum += 0.5 * (I / 500) * speedOnWheel(1, w) ** 2; return sum; },
      });
    },
  },
  {
    id: "spin-change", name: "Pull in and spin faster",
    spot: "Something is already turning, there's no torque from outside, and its mass moves in or out. Or two things start turning together.",
    teach: [
      "Whirl a single weight around on a string, and let the string slip inward through your fist. The string only pulls toward the center, so it makes no torque, and distance × sideways speed stays the same. At half the distance, the weight moves twice as fast. Its circle is also half as long now, so it gets around in a quarter of the time, which means four times the spin.",
      "A skater with a weight in each hand is a mixture. Her body was close to the axis all along, so it hardly changes. The weights would run ahead if they could, but they have to drag the body along, so the spin doesn't go up by the full factor of four. How far it gets depends on the total moment of inertia I, every mass times its distance squared. The rule is that I × ω before = I × ω after.",
      "What about the energy? The weight on the string moves twice as fast, so it has four times the energy, and your hand supplied it. You pull inward on a weight that would rather fly straight on, and the weight really does move inward, so your force does work. For the skater, it's the arms that do it. And since I ω stays fixed, ½ I ω² grows by exactly the same factor as ω.",
    ],
    see: {
      demo: { widget: "skater" },
      guess: "With the arms 0.8 m out, the skater makes 0.50 turns a second. How far in do they have to come to double the spin? Would half the distance do it, 0.4 m? Make a guess, then move the slider and keep an eye on the moment of inertia as well.",
      saw: "It doubles at about 0.45 m. There the moment of inertia is 2.71, about half of the 5.34 at the start, and the spin reads 0.98. By 0.4 m it's already 1.09 turns a second. At half the distance, the weights alone would spin four times as fast, but the body's own 1.5 kg·m² doesn't shrink, and that holds the spin back.",
    },
    plan: [
      "Check whether anything outside makes a torque. If not, I × ω is the same before and after.",
      "Add up I before: the body itself, plus m r² for every mass that will move or join in.",
      "Add up I after in the same way.",
      "New spin = old spin × I before / I after.",
      "If the question asks about energy, work out ½ I ω² before and after. The difference is the work that was done.",
    ],
    say: {
      ask: "A diver leaves the board turning slowly, curls up and spins fast. Where does the extra spin come from?",
      points: ["There's no torque on the diver in the air", "Moment of inertia × spin stays the same", "Curled up, the mass is closer to the axis, so the moment of inertia is smaller", "The extra energy comes from the diver's muscles"],
      model: "Nothing in the air gives the diver a torque, so moment of inertia times spin stays what it was on leaving the board. Curling up brings the arms and legs close to the axis, so the moment of inertia drops, and the spin has to go up to keep the product the same. The energy does grow, and it comes from the muscles, because pulling in takes work.",
    },
    step: "The spinning skater",
    before: { lesson: "work", what: "why a force does work when something moves along it, and where ½ m v² comes from" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const [story, before, after, start] = r.pick([
          [`${who} jumps off a diving board stretched out, then curls up in midair`, [12, 14, 15, 16], [4, 5, 6], [0.4, 0.5, 0.6]], [`${who} spins on the ice with both arms and one leg out, then pulls them in`, [3, 3.6, 4], [1, 1.2, 1.5, 1.6], [0.8, 1, 1.2, 1.5]],
          [`${who} turns on a swivel chair with a book in each outstretched hand, then pulls the books in`, [4, 4.5, 5], [2, 2.5, 3], [0.3, 0.4, 0.5]], [`${who} does a somersault on a trampoline and pulls both knees to the chest`, [10, 12, 13], [3, 4, 5], [0.5, 0.6, 0.8]],
        ] as const);
        const I1 = r.pick(before), I2 = r.pick(after), n1 = r.pick(start), n2 = (n1 * I1) / I2, find = r.chance(0.7);
        if (n2 > 4.5) return null;
        if (find) return either(r, {
          question: `${story}. The moment of inertia goes from ${n(I1)} to ${n(I2)} kg·m². The spin was ${spin(n1)} at first. How many turns a second is it now?`,
          right: { value: n2, why: `Moment of inertia × spin stays the same. It was ${n(I1)} × ${n(n1)} = ${n(I1 * n1)}, and ${n(I1 * n1)} / ${n(I2)} = ${n(n2)}.` },
          wrong: [
            [n1, "The spin itself doesn't stay the same. What does is moment of inertia × spin.", "wrong-thing-stays", `The spin stays: ${n(n1)}`],
            [n1 * Math.sqrt(I1 / I2), "This keeps the energy ½ I ω² the same. But the muscles do work when they pull in, so the energy grows.", "wrong-thing-stays", `${n(n1)} × √(${n(I1)} / ${n(I2)}) = ${n(n1 * Math.sqrt(I1 / I2))}`],
            [(n1 * I2) / I1, "The moments of inertia are swapped. A smaller one has to mean a faster spin.", "upside-down", `${n(n1)} × ${n(I2)} / ${n(I1)} = ${n((n1 * I2) / I1)}`],
          ],
          typed: { unit: SPIN, hint: "There's no torque from outside. So which product is the same before and after?" },
          solution: ["There's no torque from outside, so moment of inertia × spin stays the same. We can count in turns a second here, because the 2π would cancel.", `Before, it's ${n(I1)} × ${n(n1)} = ${n(I1 * n1)}. After, it's ${n(I2)} × the new spin.`, `So the new spin is ${n(I1 * n1)} / ${n(I2)} = ${spin(n2)}.`],
          sense: `The moment of inertia got ${n(I1 / I2)} times smaller, so the spin got that many times faster.`,
          proof: () => pullIn(0, 1, Math.sqrt(I1 / 2), Math.sqrt(I2 / 2), n1).w,
        });
        const goal = round(n2, 2), I = (I1 * n1) / goal;
        return either(r, {
          question: `${story}. The spin goes from ${n(n1)} to ${spin(goal)}. The moment of inertia was ${n(I1)} kg·m² at first. What is it now?`,
          right: { value: I, why: `Moment of inertia × spin stays the same, so it's ${n(I1)} × ${n(n1)} / ${n(goal)} = ${n(I)} kg·m².` },
          wrong: [
            [(I1 * goal) / n1, "The spins are swapped. A faster spin has to mean a smaller moment of inertia.", "upside-down", `${n(I1)} × ${n(goal)} / ${n(n1)} = ${n((I1 * goal) / n1)}`],
            [I1 * (n1 / goal) ** 2, "This keeps the energy ½ I ω² the same. But the muscles do work, so the energy grows. What stays the same is I × ω.", "wrong-thing-stays", `${n(I1)} × (${n(n1)} / ${n(goal)})² = ${n(I1 * (n1 / goal) ** 2)}`],
            [I1, "The mass is the same as before, but now it's closer to the axis, and that makes the moment of inertia smaller.", "wrong-thing-stays", `The moment of inertia stays: ${n(I1)}`],
          ],
          typed: { unit: "kg·m²", hint: "There's no torque from outside. So which product is the same before and after?" },
          solution: ["There's no torque from outside, so moment of inertia × spin stays the same.", `Before, it's ${n(I1)} × ${n(n1)} = ${n(I1 * n1)}. So now the moment of inertia is ${n(I1 * n1)} / ${n(goal)} = ${n(I)} kg·m².`],
          sense: `The spin got ${n(goal / n1)} times faster, so the moment of inertia has to be that many times smaller.`,
          proof: () => solve((x) => pullIn(0, 1, Math.sqrt(I1 / 2), Math.sqrt(x / 2), n1).w - goal, I / 3, I1),
        });
      }
      if (level === 2) {
        const [holder, body, thing, weight] = r.pick([["on a swivel chair", r.pick([2, 2.5, 3]), "book", r.pick([2, 3, 4])], ["on smooth ice", r.pick([1.2, 1.5, 1.8]), "weight", r.pick([1, 2, 3, 4])], ["on a frictionless turntable", r.pick([1.5, 2, 2.5]), "water bottle", r.pick([1, 1.5, 2])]] as const);
        const out = r.chance(0.25), wide = r.pick([0.7, 0.75, 0.8, 0.9]), close = r.pick([0.1, 0.2, 0.25, 0.3]), [r1, r2] = out ? [close, wide] : [wide, close], n1 = out ? r.pick([1, 1.2, 1.5]) : r.pick([0.4, 0.5, 0.6, 0.8]);
        const both = 2 * weight, I1 = body + both * r1 * r1, I2 = body + both * r2 * r2, n2 = (n1 * I1) / I2, once = (n1 * (body + both * r1)) / (body + both * r2);
        return either(r, {
          question: `${who} turns ${holder} at ${spin(n1)}, with a ${n(weight)} kg ${thing} in each hand, ${n(r1)} m from the axis. Then ${who} ${out ? "stretches" : "pulls"} both hands ${out ? "out" : "in"} to ${n(r2)} m. The body and arms contribute ${n(body)} kg·m² the whole time. How many turns a second is it now?`,
          right: { value: n2, why: `I goes from ${n(I1)} to ${n(I2)} kg·m², and I × spin stays the same. So the new spin is ${n(n1)} × ${n(I1)} / ${n(I2)} = ${n(n2)}.` },
          wrong: [
            [n1 * (r1 / r2) ** 2, `That would be right for the two ${thing}s alone. But the body turns too, and its ${n(body)} kg·m² doesn't change.`, "one-part-only", `${n(n1)} × (${n(r1)} / ${n(r2)})² = ${n(n1 * (r1 / r2) ** 2)}`],
            [once, "In the moment of inertia, the distance has to be squared.", "wrong-power", `Before: ${n(body)} + ${n(both)} × ${n(r1)} = ${n(body + both * r1)}`, `After: ${n(body)} + ${n(both)} × ${n(r2)} = ${n(body + both * r2)}`, `${n(n1)} × ${n(body + both * r1)} / ${n(body + both * r2)} = ${n(once)}`],
            [n1, "The spin doesn't stay the same. What can't be changed from inside is I × spin.", "wrong-thing-stays", `The spin stays: ${n(n1)}`],
            [(n1 * I2) / I1, `The two moments of inertia are swapped. With the hands ${out ? "out" : "in"}, the spin has to be ${out ? "slower" : "faster"}.`, "upside-down", `${n(n1)} × ${n(I2)} / ${n(I1)} = ${n((n1 * I2) / I1)}`],
          ],
          typed: { unit: SPIN, hint: "Work out I twice, with the hands out and with the hands in. The body counts both times." },
          solution: [`With the hands at ${n(r1)} m, I = ${n(body)} + 2 × ${n(weight)} × ${n(r1)}² = ${n(I1)} kg·m².`, `With the hands at ${n(r2)} m, I = ${n(body)} + 2 × ${n(weight)} × ${n(r2)}² = ${n(I2)} kg·m².`, "There's no torque from outside, so I × spin stays the same.", `The new spin is ${n(n1)} × ${n(I1)} / ${n(I2)} = ${spin(n2)}.`],
          sense: `That's ${n(Math.max(n1 / n2, n2 / n1))} times ${out ? "slower" : "faster"} than before. For the two ${thing}s on their own, it would be ${n(Math.max(r1 / r2, r2 / r1) ** 2)} times.`,
          proof: () => pullIn(body, weight, r1, r2, n1).w,
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const I = r.pick([80, 100, 120, 150, 200, 250]), m = r.pick([20, 25, 30, 35, 40, 50]), d = r.pick([1.2, 1.5, 1.8, 2]), v = r.pick([2, 2.5, 3, 4]), w = (m * v * d) / (I + m * d * d), E = 0.5 * m * v * v, energy = fit(E, (q) => [Math.sqrt((2 * q) / (I + m * d * d))]);
        return either(r, {
          question: `A playground merry-go-round with a moment of inertia of ${I} kg·m² is at rest. ${who} (${m} kg) runs at ${n(v)} m/s along a straight line that just touches its edge, ${n(d)} m from the axle, and jumps on. How fast do they turn together after that?`,
          right: { value: w, why: `${who} brings along an angular momentum of ${m} × ${n(v)} × ${n(d)} = ${n(m * v * d)}. Together they have I = ${I} + ${m} × ${n(d)}² = ${n(I + m * d * d)}, so ω = ${rate(w)}.` },
          wrong: [
            [(m * v * d) / I, `${who} is riding along now, ${n(d)} m from the axle, and that adds ${m} × ${n(d)}² to the moment of inertia.`, "one-part-only", `${n(m * v * d)} / ${I} = ${n((m * v * d) / I)}`],
            [v / d, "This lets the edge take on the full running speed. But the runner has to get the merry-go-round moving, and that slows the runner down.", "wrong-thing-stays", `${n(v)} / ${n(d)} = ${n(v / d)}`],
            [(m * v) / (I + m * d * d), "You used the runner's momentum without its distance from the axle. Angular momentum is mass × speed × distance.", "no-distance", `${m} × ${n(v)} / ${n(I + m * d * d)} = ${n((m * v) / (I + m * d * d))}`],
            [v * Math.sqrt(m / (I + m * d * d)), "This keeps the energy of motion the same. But the feet slip until the two move together, and that turns some of the energy into heat.", "wrong-thing-stays", `½ × ${m} × ${n(v)}² = ${energy} J`, `ω = √(2 × ${energy} / ${n(I + m * d * d)}) = ${n(v * Math.sqrt(m / (I + m * d * d)))}`],
          ],
          typed: { unit: RATE, hint: "How much angular momentum does the runner have on that straight line? And what's turning afterward?" },
          solution: [`Even on a straight line, ${who} has angular momentum around the axle: ${m} × ${n(v)} × ${n(d)} = ${n(m * v * d)} kg·m²/s.`, "The feet and the merry-go-round push on each other, but those are inside forces. The axle pushes too, but that force has no lever arm around the axle. So the total around the axle stays the same.", `Afterward they turn together, with I = ${I} + ${m} × ${n(d)}² = ${n(I + m * d * d)} kg·m².`, `So ω = ${n(m * v * d)} / ${n(I + m * d * d)} = ${rate(w)}.`],
          sense: `The edge now moves at ${n(w * d)} m/s, slower than ${who} was running, and one turn takes ${n(TURN / w, 2)} s.`,
          // Another way: forces. The feet rub until both have the same speed.
          proof: () => { let [run, spin] = [v, 0]; const push = (m * v) / 20000; while (spin * d < run) { run -= push / m; spin += (push * d) / I; } return spin; },
        });
      }
      if (kind === 1) {
        const I1 = r.pick([3, 3.5, 4, 4.5, 5]), I2 = r.pick([1, 1.2, 1.5, 2]), n1 = r.pick([0.5, 0.8, 1, 1.2, 1.5]), w1 = TURN * n1, E1 = 0.5 * I1 * w1 * w1, w2 = (w1 * I1) / I2, E2 = (E1 * I1) / I2, work = E2 - E1;
        if ((n1 * I1) / I2 > 5) return null;
        // As many digits as the difference needs, and the same in every line.
        const digits = [3, 4].find((k) => round(round(E2, k) - round(E1, k)) === round(work)) ?? 5, [before, after] = [n(E1, digits), n(E2, digits)];
        const slow = fit(w1, (q) => [0.5 * I1 * q * q], digits), fast = fit(w2, (q) => [0.5 * I2 * q * q], digits);
        return either(r, {
          question: `${who} spins on the ice at ${spin(n1)} with both arms out, then pulls them in. The moment of inertia goes from ${n(I1)} to ${n(I2)} kg·m². How much work do the arms do?`,
          right: { value: work, why: `The spin gets ${n(I1 / I2)} times faster, and that takes the energy from ${before} J to ${after} J. The difference, ${n(work)} J, is the work.` },
          wrong: [
            [E2, `That's all the energy at the end, but ${before} J of it was there from the start.`, "stopped-early", `½ × ${n(I2)} × ${fast}² = ${after} J`],
            [0, "What stays the same is I ω, not the energy. The arms pull inward and the hands really do move inward, so the arms do work.", "wrong-thing-stays", "The energy stays the same, so the work is 0."],
            [work / TURN ** 2, "You used turns a second, but the energy ½ I ω² needs ω in radians per second.", "turns-not-radians", `½ × ${n(I1)} × ${n(n1)}² = ${n(E1 / TURN ** 2)}`, `Afterward ${n(E2 / TURN ** 2)}, so ${n(work / TURN ** 2)} J more`],
            [E1, "That's the energy at the start. The work is what gets added to it.", "stopped-early", `½ × ${n(I1)} × ${slow}² = ${before} J`],
          ],
          typed: { unit: "J", hint: "I ω stays the same. Work out ½ I ω² before and after, with ω in radians per second." },
          solution: [`Before, ω = 2π × ${n(n1)} = ${inRate(slow)}, and the energy is ½ × ${n(I1)} × ${slow}² = ${before} J.`, `I ω stays the same, so afterward ω is ${n(I1)} / ${n(I2)} = ${n(I1 / I2)} times as large, ${inRate(fast)}.`, `Now the energy is ½ × ${n(I2)} × ${fast}² = ${after} J.`, `The arms supplied the difference, ${after} − ${before} = ${n(work)} J.`],
          sense: `When I ω is fixed, the energy grows by the same factor as the spin, which is ${n(I1 / I2)} here.`,
          // Another way: force. Add up the pull on the hands over the way they come in.
          proof: () => pullIn(0, 1, Math.sqrt(I1 / 2), Math.sqrt(I2 / 2), w1).work,
        });
      }
      const R1 = r.pick([1500, 1800, 2400, 3000]), R2 = r.pick([10, 12, 15]), T = r.pick([400, 500, 600, 800, 900, 1200, 1500, 2000]), k = R1 / R2, T2 = T / (k * k);
      return either(r, {
        question: `The core of a dying star has a radius of ${n(R1)} km and turns once every ${n(T)} seconds. It collapses to a radius of ${R2} km, with its mass spread out in the same way as before and no torque from outside. How long does one turn take after that?`,
        right: { value: T2, why: `The radius gets ${n(k)} times smaller, so I gets ${n(k)}² = ${n(k * k)} times smaller and the spin gets that many times faster. One turn takes ${n(T)} / ${n(k * k)} = ${n(T2)} s.` },
        wrong: [
          [T / k, "You used the radius once, but in the moment of inertia every distance is squared.", "wrong-power", `${n(R1)} / ${R2} = ${n(k)}`, `${n(T)} / ${n(k)} = ${n(T / k)} s`],
          [T, "The spin doesn't stay the same. The mass gets closer to the axis, so the star has to turn faster to keep I ω the same.", "wrong-thing-stays", `Still ${n(T)} s`],
          [T * k * k, "It turns faster, so one turn has to take less time, not more.", "upside-down", `${n(T)} × ${n(k * k)} = ${n(T * k * k)} s`],
        ],
        typed: { unit: "s", hint: "Every distance shrinks by the same factor. What does that do to m r² for each piece?" },
        solution: [`Every piece ends up ${n(R1)} / ${R2} = ${n(k)} times closer to the axis.`, `Each m r² gets ${n(k)}² = ${n(k * k)} times smaller, and so does the whole moment of inertia.`, `I ω stays the same, so the star turns ${n(k * k)} times as fast.`, `One turn takes ${n(T)} / ${n(k * k)} = ${n(T2)} s.`],
        sense: `That's ${spin(1 / T2, 2)}. Stars like this really exist. We see them as pulsars, and the young ones turn many times a second.`,
        proof: () => TURN / pullIn(0, 1, R1, R2, TURN / T).w,
      });
    },
  },
];

export const coach: LessonCoach = {
  lesson: "rotation", mistakes, ideas,
  questions: {
    // A firework shell bursts at the top of its flight.
    jmw783: {
      idea: "center-carries-on", level: 2, options: [{ mistake: "inside-moves-it" }, { mistake: "inside-moves-it" }, null],
      solution: ["Treat all the pieces together as one object. The pushes of the burst are then inside it.", "They come in pairs, equal and opposite, so they cancel when you add them up.", "The only outside force is gravity, the same as before the burst.", "So the center of mass continues along the same curve until a piece touches the ground and the ground pushes back."],
      sense: "In a slow-motion video, you'd see the glowing pieces form a growing ball while the middle of the ball keeps following the old path.",
    },
    // An 80 kg astronaut, floating still, throws away a 2 kg tool.
    vrncpw: {
      idea: "center-carries-on", level: 1,
      typed: [
        { value: 20, why: "The two pushes are equal, but the astronaut has 40 times the mass and gets much less speed from the same push.", mistake: "equal-push-equal-way", work: ["The tool goes 20 m, so the astronaut goes 20 m."] },
        { value: 800, why: "The masses are swapped. The heavier one has to move the shorter distance.", mistake: "upside-down", work: ["80 × 20 / 2 = 800 m"] },
        { value: 40, why: "40 is mass × distance on the tool's side. You still have to divide it by the astronaut's mass.", mistake: "stopped-early", work: ["2 × 20 = 40"] },
        { value: 0, why: "You can't push a tool away without the tool pushing you back.", mistake: "one-part-only", work: ["Only the tool moves."] },
      ],
      solution: ["The astronaut and the tool only push on each other, so their center of mass stays at the starting point.", "Measured from there, mass × distance is the same on both sides. For the tool it's 2 × 20 = 40.", "So the astronaut's distance is 40 / 80 = 0.5 m."],
      sense: "The astronaut has 40 times the mass of the tool, so the distance is 40 times shorter.",
    },
    // A merry-go-round turns at ω = 0.5 radians per second.
    "43dvn3": {
      idea: "speed-and-angle", level: 1,
      typed: [
        { value: 0.5, why: "0.5 is the turning speed in radians per second. The speed in meters per second depends on how far out the horse is.", mistake: "turning-for-speed", work: ["v = ω = 0.5"] },
        { value: 12.6, why: "You'd need the 2π if ω counted turns, but it already counts radians.", mistake: "turns-not-radians", work: ["2π × 4 × 0.5 = 12.6 m/s"] },
        { value: 8, why: "You divided by ω. But if it turns faster, the horse has to move faster, not slower.", mistake: "upside-down", work: ["4 / 0.5 = 8"] },
        { value: 0.125, why: "You divided by the distance. But farther out, the horse has to move faster, not slower.", mistake: "upside-down", work: ["0.5 / 4 = 0.125"] },
      ],
      solution: ["In one radian, a point moves along its circle by its own distance from the center, which is 4 m here.", "It turns through 0.5 radians each second, so the horse moves 4 × 0.5 = 2 meters each second."],
      sense: "2 m/s is a slow run. Once around is 2π × 4 = 25 m and takes about 13 seconds, which is about right for a real merry-go-round.",
    },
    // You push at right angles on a wrench with 20 N.
    pem32w: {
      idea: "torque", level: 1,
      typed: [
        { value: 20, why: "20 N is the force. For the torque you need the distance as well.", mistake: "no-distance", work: ["Torque = 20"] },
        { value: 200 / 3, why: "You divided by the distance. That would make a very short wrench the best tool.", mistake: "upside-down", work: ["20 / 0.3 = 66.7"] },
        { value: 1.8, why: "In a torque, the distance comes in once. It isn't squared.", mistake: "wrong-power", work: ["20 × 0.3² = 1.8"] },
      ],
      solution: ["You push at right angles to the wrench, so all of the force counts, and the lever arm is the full 0.3 m.", "Torque = force × lever arm = 20 × 0.3 = 6 N·m."],
      sense: "The bolts on a car wheel need about 100 N·m. With this wrench, you'd have to push with more than 300 N.",
    },
    // Now push at the point 4 m across and 3 m up.
    "1a6qd4x": {
      idea: "torque-grid", level: 2,
      typed: [
        { value: 30, why: "You added the two parts. But the push to the right, above the pin, turns the board clockwise, so it counts as minus.", mistake: "twist-sign", work: ["4 × 6 + 3 × 2 = 30"] },
        { value: -10, why: "You paired across with across and up with up. Those pairs point along the arm, so they don't turn anything.", mistake: "along-for-across", work: ["4 × 2 − 3 × 6 = −10"] },
        { value: 24, why: "That's the torque of the upward part alone. The part to the right makes a torque too.", mistake: "one-part-only", work: ["4 × 6 = 24"] },
      ],
      solution: ["The force has the parts P = 2 N to the right and Q = 6 N up, and the place is x = 4 m, y = 3 m.", "The upward part has a vertical line, 4 m to the right of the pin. It makes a counterclockwise torque of 4 × 6 = 24 N·m.", "The part to the right has a horizontal line, 3 m above the pin. It makes a clockwise torque of 3 × 2 = 6 N·m.", "Together that's 24 − 6 = 18 N·m, counterclockwise."],
      sense: "The whole force is √(2² + 6²) = 6.32 N, and its lever arm can't be longer than 5 m. That would give 31.6 N·m, so 18 is possible.",
    },
    // A light plank 4 m long rests on a support at each end.
    "1anupx4": {
      idea: "nothing-turns", level: 2,
      typed: [
        { value: 300, why: "Half each would be right if the person stood exactly in the middle. Here the person is closer to the left end.", mistake: "equal-shares", work: ["600 / 2 = 300 N"] },
        { value: 450, why: "You measured the 3 m from the right end. That gives you the load on the left support.", mistake: "other-point", work: ["600 × 3 / 4 = 450 N"] },
        { value: 600, why: "600 × 1 is the person's torque around the left end, in newton-meters. Divide it by the 4 m to the right support.", mistake: "stopped-early", work: ["600 × 1 = 600"] },
        { value: 200, why: "You divided by the 3 m from the person to the right support. But the support's arm starts at the left end too, so it's 4 m.", mistake: "other-point", work: ["600 × 1 / 3 = 200 N"] },
      ],
      solution: ["Measure the torques around the left end. The left support acts right there, so it has no arm and drops out.", "The person makes a clockwise torque of 600 × 1 = 600 N·m.", "The right support is 4 m away and makes a counterclockwise torque of its force × 4.", "Nothing turns, so the two are equal, and the force is 600 / 4 = 150 N."],
      sense: "The person is a quarter of the way along, and the far support carries a quarter of the weight.",
    },
    // A car drives past you along a straight road at a steady speed.
    qbzhlo: {
      idea: "fly-past", level: 2, options: [{ mistake: "only-in-circles" }, null, { mistake: "one-part-only" }],
      solution: ["Angular momentum is the momentum times the shortest distance from you to the line of motion.", "The car has momentum, and the road passes you at some distance, so the angular momentum isn't zero.", "Neither the momentum nor that shortest distance changes as the car drives by, so the angular momentum stays the same.", "The law of turning agrees. The total force on the car is zero, so there's no torque on it around you either."],
      sense: "When the car is far away its distance is large, but then it's moving almost straight toward you, and only a little of its speed is sideways.",
    },
    // A comet passes the Sun at 1 AU, moving at 40 km/s.
    "8snp6g": {
      idea: "fly-past", level: 2,
      typed: [
        { value: 40, why: "The speed doesn't stay the same, because the Sun pulls the comet back all the way out. What stays the same is distance × sideways speed.", mistake: "wrong-thing-stays", work: ["The speed stays: 40 km/s"] },
        { value: 320, why: "The distances are swapped. Far out, the comet has to be slower.", mistake: "upside-down", work: ["40 × 8 = 320 km/s"] },
        { value: 14.1, why: "The square root is for comparing planets on different circles. Here a single comet moves from one distance to another.", mistake: "wrong-power", work: ["40 / √8 = 14.1 km/s"] },
        { value: 0.625, why: "Gravity depends on the square of the distance, but the speed at the two ends doesn't.", mistake: "wrong-power", work: ["40 / 8² = 0.625 km/s"] },
      ],
      solution: ["The Sun's pull points straight at the Sun, so it has no lever arm around the Sun, and the angular momentum stays the same.", "At the nearest and the farthest point all of the motion is sideways, so distance × speed is the same at both.", "At the near end it's 1 × 40 = 40. At the far end the distance is 8, so the speed is 40 / 8 = 5 km/s."],
      sense: "It's eight times as far away and eight times as slow. The mass of the comet makes no difference.",
    },
    // A grindstone has a moment of inertia of 2 kg·m² and is at rest.
    "1red1e": {
      idea: "turning-twins", level: 1,
      typed: [
        { value: 3, why: "That's how much it gains each second, and the torque acts for 4 of them.", mistake: "stopped-early", work: ["6 / 2 = 3"] },
        { value: 24, why: "You left out the moment of inertia. This would only be right for exactly 1 kg·m².", mistake: "one-part-only", work: ["6 × 4 = 24"] },
        { value: 48, why: "You multiplied by the moment of inertia. But a stone that's harder to turn has to speed up more slowly.", mistake: "upside-down", work: ["6 × 2 × 4 = 48"] },
        { value: 4 / 3, why: "You divided the wrong way around. More torque has to give more turning speed.", mistake: "upside-down", work: ["2 / 6 × 4 = 1.33"] },
      ],
      solution: ["Torque = I α is the turning version of F = m a. So α = 6 / 2 = 3, which means the stone gains 3 radians per second every second.", "It starts from rest, so after 4 seconds ω = 3 × 4 = 12 radians per second."],
      sense: "One turn is 6.28 radians, so that's almost two turns a second, a good speed for a grindstone.",
    },
    // A skater spins once a second.
    qr5h6n: {
      idea: "spin-change", level: 1,
      typed: [
        { value: 1 / 3, why: "The factor went the wrong way. A smaller moment of inertia has to mean a faster spin.", mistake: "upside-down", work: ["1 × ⅓ = 0.333"] },
        { value: 1, why: "The spin itself doesn't stay the same. What does is moment of inertia × spin.", mistake: "wrong-thing-stays", work: ["There's no torque, so it stays at 1."] },
        { value: 1.73, why: "This keeps the energy ½ I ω² the same. But the arms do work, so the energy grows. What stays the same is I × ω.", mistake: "wrong-thing-stays", work: ["√3 = 1.73"] },
        { value: 9, why: "It's the distance of the mass that gets squared, and the moment of inertia already includes that.", mistake: "wrong-power", work: ["3² = 9"] },
      ],
      solution: ["The ice is smooth, so there's no torque from outside, and moment of inertia × spin stays the same.", "The moment of inertia drops to one third, so the spin has to become three times as fast.", "That makes 3 × 1 = 3 turns a second."],
      sense: "Good skaters reach five turns a second and more, so 3 is quite normal.",
    },
    // The skater spins faster with arms in. Does their energy of movement change?
    xocmx0: {
      idea: "spin-change", level: 3, options: [null, { mistake: "wrong-thing-stays" }, { mistake: "one-part-only", work: ["½ I ω² has I in it, and I gets smaller."] }],
      solution: ["The energy of turning is ½ I ω², which is the same as ½ × (I ω) × ω.", "I ω can't change, because there's no torque from outside. But ω goes up when I gets smaller.", "So the energy goes up by the same factor as ω.", "It comes from the arms. They pull inward and the weights really do move inward, so the arms do work."],
      sense: "Try it on a swivel chair with a heavy book in each hand. You can feel that it takes strength to pull the books in while you're turning.",
    },
  },
};
