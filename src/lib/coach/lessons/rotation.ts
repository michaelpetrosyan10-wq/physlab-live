import { moving, slope, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, G_EARTH as g, many, num as n, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "inside-moves-it", habit: "part", name: "Let a push from inside move the whole",
    thinking: "A burst or a hard pull is violent, and every piece moves differently afterwards. So it seems that something must have happened to the whole as well.",
    why: [
      "Stand in a laundry basket and pull up on its handles. However strong you are, you do not rise. Your hands pull the basket up, and the basket pulls your hands down just as hard.",
      "Every push from inside has such a partner. Added up over all the pieces, the two cancel. The pieces may fly apart at any speed, and the average place, with each piece counted by its mass, does not notice.",
    ],
    fix: "Draw a line around the whole thing. Only what pushes across that line from outside can change how the center moves.",
    always: "Ask whether the push comes from outside. If not, the center carries on.",
  },
  {
    id: "equal-push-equal-way", habit: "names", name: "Took equal pushes for equal distances",
    thinking: "The two push on each other equally hard, and that is true. From there it is a short step to say that they move equally far, or that they meet in the middle.",
    why: [
      "Stand on skates and push off from a parked truck. The truck gets exactly the push that you get. You roll away across the yard, and the truck does not seem to move at all.",
      "The same push gives a large mass a small speed. What comes out the same on both sides is mass × distance, not the distance.",
    ],
    fix: "Write mass × distance for each side, measured from the center of mass, and set the two equal.",
    always: "Equal pushes make mass times distance equal, not the distances.",
  },
  {
    id: "turning-for-speed", habit: "names", name: "Took turning speed for speed",
    thinking: "Two things are called fast in a turning wheel: how quickly it goes around, and how quickly a point on it moves along. In daily talk there is one word for both, so one easily stands in for the other.",
    why: [
      "Hold hands in a long line and swing around the person at one end. The one in the middle only shuffles, and the one at the far end has to run. Yet all of you go around in the same time.",
      "The turning speed ω says how many radians go by each second. The speed says how many meters. A point at distance r covers r meters for every radian, so the two are the same number only at a distance of 1 m.",
    ],
    fix: "Say the unit out loud: radians per second or meters per second? To get from one to the other you need the distance from the axle.",
    always: "Radians per second are not meters per second. The radius stands between them.",
  },
  {
    id: "turns-not-radians", habit: "units", name: "Mixed up turns and radians",
    thinking: "Turns are the natural way to count, and a number of radians looks just like a number of turns. So it is easy to take the one for the other, and to lose the 2π between them or put in one too many.",
    why: [
      "Stand a can on a strip of paper and roll it once around. It does not get one radius ahead. It gets a little more than six radii ahead, and that is the 2π.",
      "The radian is made for this. One radian is the angle that carries a point along by exactly one radius. So r ω is a speed only if ω counts radians, and not turns.",
    ],
    fix: "Change turns into radians first: times 2π. Change minutes into seconds: divided by 60. If the number is in radians already, leave it alone.",
    always: "One turn is 2π radians. Check which of the two you have.",
  },
  {
    id: "no-distance", habit: "part", name: "Left out the distance",
    thinking: "The force, the momentum or the mass is the part you can feel, so it seems to be the whole story. The distance is easy to pass over, because it does nothing by itself.",
    why: [
      "Open a heavy door with one finger at the handle. Now try it with the same finger two centimeters from the hinge. It is the same finger and the same push, and this time the door wins.",
      "The units say it too. A twist is counted in newton-meters. Newtons alone cannot tell you how hard something is twisted, and two forces can be equal while their twists are not.",
    ],
    fix: "Write the distance from the pivot beside every force before you calculate anything.",
    always: "There is no twist without a distance. Look for the meters.",
  },
  {
    id: "whole-slanted", habit: "part", name: "Counted the whole slanted arrow",
    thinking: "The size of the arrow and the distance to the place are both given, so you multiplied the two. For an arrow that points straight across, that is exactly right.",
    why: [
      "Lean on the edge of an open door so that you push straight toward its hinges. You can put your whole weight into it, and the door will not swing. If force times distance were everything, it would fly around.",
      "Between straight at the hinges and straight across lies every other direction. The more an arrow points along the arm, the less of it is left for turning.",
    ],
    fix: "Extend the arrow into a long straight line, and find how close it passes to the pivot. That shortest distance is the one that counts.",
    always: "Use the shortest distance from the pivot to the line of the arrow.",
  },
  {
    id: "along-for-across", habit: "direction", name: "Took the part along the arm",
    thinking: "You knew that only a part counts, and you took a part. But it is the other one, the part that points along the line to the pivot, and that one turns nothing.",
    why: [
      "Test it with an extreme. Push straight across the door. Now the twist must be as large as it can be. If your way gives zero there, it has picked out the wrong part.",
      "On a grid it is the same. Go out to the right and then push farther to the right: that only pulls on the pin. A distance to the right needs a push up or down, and a height needs a push to the side.",
    ],
    fix: "Pair them crosswise: distance across with force up, distance up with force across. With the angle between arm and force, take the sine.",
    always: "Only what points across the arm can turn it.",
  },
  {
    id: "twist-sign", habit: "direction", name: "Lost which way it twists",
    thinking: "The sizes are right. But twists can work with each other or against each other, and the numbers alone do not show which it is.",
    why: [
      "Two children push on a door from opposite sides, equally hard and equally far from the hinge. The door stays where it is. If their twists were added, it would fly open.",
      "Lay a sheet of paper on the table and hold it with a pencil at the pivot. Push it where the force pushes. You see at once which way it turns.",
    ],
    fix: "For every force ask which way it alone would turn the thing. Give it a plus against the clock and a minus with the clock, and only then add.",
    always: "For every twist ask: with the clock or against it?",
  },
  {
    id: "equal-shares", habit: "everyday", name: "Shared the load evenly",
    thinking: "Two hold it up, so each takes half. When two people carry a box, that seems fair, and with the load in the middle it is even true.",
    why: [
      "Carry a table with a friend and put a heavy pot down near your friend's end. Your friend groans, and you hardly notice it.",
      "Slide the pot all the way over your friend's hands, and your share of it is zero. Slide it to your end, and you carry all of it. In between, your share changes evenly with the place. Only the exact middle gives half.",
    ],
    fix: "Take one of the two supports as the pivot, and let the twists around it cancel.",
    always: "The nearer support carries more. Half each is only for the middle.",
  },
  {
    id: "other-point", habit: "viewpoint", name: "Measured from another point",
    thinking: "There are several distances in the picture, and each of them is right for something. You took one that begins or ends at another place than this calculation needs.",
    why: [
      "A signpost says 3 km and the next one says 5 km, and both are right, because they stand in different places. Put the two into one sum, and nothing sensible comes out.",
      "A weight on a plank may be 1 m from one end and 3 m from the other. Around the one end its arm is 1 m, around the other end 3 m. In one calculation all arms must begin at the same point.",
    ],
    fix: "Mark your point with a cross in a sketch, and measure every distance anew from there.",
    always: "One cross in the sketch, and every distance begins at it.",
  },
  {
    id: "only-in-circles", habit: "picture", name: "Looked for a circle",
    thinking: "Angular momentum sounds like spinning, and something that moves along a straight line does not spin. So there seems to be nothing to count.",
    why: [
      "Run straight past a lamp post and grab it with one hand. You swing around it at once. The post pulls you only toward itself, and such a pull cannot twist you. So you must have had the turning before you touched it.",
      "The rule asks for momentum and for a distance to one side. It never asks for a circle.",
    ],
    fix: "Take the momentum times the shortest distance from your point to the line of motion. If the line does not go through your point, there is angular momentum.",
    always: "Momentum times the distance to its line. No circle is needed.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Took the wrong power of the distance",
    thinking: "The distance comes into many rules, into some of them once and into others squared. It is easy to reach for the one from the rule next door.",
    why: [
      "Take a full bottle in each hand and twist your body left and right, first with your elbows bent, then with your arms stretched out. The bottles are only about twice as far out, and yet it is far more than twice as hard. Each bottle now counts four times.",
      "Each rule has its reason. A push acts once, at its distance, so a torque has r once. In a moment of inertia the mass farther out must move faster, and it also has the longer arm. So r comes in twice.",
    ],
    fix: "Ask where the distance comes in. For the arm alone it comes in once. For speed and arm together it comes in twice.",
    always: "Torque and angular momentum: r once. Moment of inertia: r squared.",
  },
  {
    id: "wrong-thing-stays", habit: "names", name: "Kept the wrong thing the same",
    thinking: "You remembered that something stays the same here, and that is the key. But it is not the speed, not the spin and not the energy.",
    why: [
      "Sit on a swivel chair with a heavy book in each hand and your arms out, and let someone give you a turn. Then pull the books in. You go around faster, so the spin does not stay. And you feel your arms work, so the energy does not stay either.",
      "What nobody outside can change without a twist is the product: moment of inertia × spin. For a single thing it is mass × distance × sideways speed.",
    ],
    fix: "Write down the product before and the product after, and set the two equal.",
    always: "Without a twist from outside I × ω stays. Not ω, and not the energy.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left something out",
    thinking: "One thing in the question stands out, and you worked with that. Something quieter belongs in the sum as well: a second force, a second mass, the thing's own weight, or a number that changes along with the first.",
    why: [
      "Hold a broom level at the very end of its stick. It is hard work, though nothing hangs on it. Its own weight twists your wrist, and it counts like any other weight.",
      "The total decides, every time. The sum of all the twists says whether something turns, and the sum over all the masses says how hard it is to turn.",
    ],
    fix: "Make a list before you calculate: everything that pushes, everything that has mass, everything that changes. Tick off each one as you use it.",
    always: "List everything that pushes or has mass. Then add.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea, and then they went together the wrong way around: divided instead of multiplied, or with the wrong one on top.",
    why: [
      "A crowbar shows how to test it. Take the handle twice as long, and you need half the push. If your way says twice the push, it is turned over, for then a short crowbar would be the better tool.",
      "It works for every formula. Make one number huge in your mind, and ask whether the answer should grow or shrink. You nearly always know that much without any formula.",
    ],
    fix: "Before you trust the result, ask in words: more of this gives more or less of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and it belongs to this problem. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "Units show it. A twist is in newton-meters, a turning speed in radians per second, a turning acceleration in radians per second, gained every second. If the question asks for one of them, the other two cannot be the answer.",
      "Here is a check in one line. A wheel that gains 3 radians per second every second turns at 3 after one second and at 30 after ten. So the 3 alone does not say how fast it turns.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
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
    spot: "Several pieces push or pull on each other: a throw, a burst, a jump, a walk in a boat. The question asks where the pieces go, or what the center of mass does.",
    teach: [
      "Stand at the back of a light raft on a still pond and walk to the front. The raft slides backward under your feet. You cannot help it. To walk forward you push something backward, and here that something gives way.",
      "Say you have 60 kg and the raft has 120 kg. Then your 60 × your distance one way always equals its 120 × its distance the other way. When you have come 2 m forward over the water, the raft has gone 1 m back. The balance point of the two together has not moved at all.",
      "The reason is that pushes come in pairs. Your feet push the raft, and the raft pushes your feet, equally hard and the opposite way. Add up all the pushes on all the pieces, and each pair gives zero. Only what pushes from outside is left, and it moves the center as if the whole mass sat there: total outside force = total mass × acceleration of the center.",
      "So the pieces may fly apart, crash or hug. A center at rest stays at rest. A center that flies along a curve goes on along that curve.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 2, mass2: 4, bounciness: 1, velocity1: 3, velocity2: 0 }, sliders: ["bounciness"] },
      guess: "A 2 kg cart at 3 m/s runs into a 4 kg cart at rest. Before the crash the center of mass of the two moves at 2 × 3 / 6 = 1 m/s. What will the center do after a springy crash? And after one in which the carts stick together? Try bounciness 1, then 0.",
      saw: "With bounciness 1 the orange cart goes back at 1 m/s and the green one leaves at 2 m/s. For the center that makes (4 × 2 − 2 × 1) / 6 = 1 m/s. With bounciness 0 both roll on together at 1 m/s. The crash is an inside affair, and the center does not notice it.",
    },
    plan: [
      "Draw a line around everything that belongs together.",
      "Ask what pushes from outside. Nothing? Then the center stays at rest, or keeps its speed.",
      "Say where the center is, or where it would have gone without the burst.",
      "Set mass × distance equal on its two sides, measured from the center.",
      "Check: the lighter piece must get the longer way.",
    ],
    say: {
      ask: "You sit in a boat without oars on a calm lake. Can you get to the shore by running back and forth and jumping inside the boat?",
      points: ["Your pushes on the boat come from inside", "The boat pushes you back equally hard", "The center of mass of you and the boat stays where it is", "Throwing something out, or paddling with your hands, would help"],
      model: "Not if the water lets the boat glide freely. When I run one way the boat slides the other way, and the balance point of the two of us stays where it is. My pushes are all inside pushes. I would have to push against something outside, such as the water. Or I could throw my shoes out, away from the shore, and drift slowly toward it.",
    },
    step: "Can you move with nothing to push on?",
    before: { lesson: "momentum", what: "why pushes come in pairs, and why what one thing gains the other loses" },
    make: (r, level): Made | null => {
      const [a, b] = r.some(PEOPLE, 2);
      if (level === 1) {
        const M0 = r.pick([160, 180, 200, 210, 220, 240]), tool = r.pick(["wrench", "drill", "camera", "bag of tools", "spare battery"]);
        const [M, m, d, heavy, light, story] = r.pick([
          [M0, r.pick([2, 3, 4, 5, 6, 8]), r.pick([6, 8, 10, 12, 15, 20, 24, 30]), "the astronaut", `the ${tool}`, (x: number, y: number) => `An astronaut of ${x} kg, suit included, floats still in space and throws away ${an(y)} kg ${tool}.`],
          [r.pick([60, 65, 70, 80, 90]), r.pick([30, 35, 40, 45, 50]), r.pick([3, 4, 5, 6, 8]), a, b, (x: number, y: number) => `${a} (${x} kg) and ${b} (${y} kg) stand still on smooth ice and push off from each other.`],
          [r.pick([2000, 3000, 4000, 5000]), r.pick([100, 200, 250, 400, 500]), r.pick([20, 30, 40, 50, 80]), "the spacecraft", "the satellite", (x: number, y: number) => `A spring pushes ${an(y)} kg satellite away from ${an(x)} kg spacecraft. Both were floating still.`],
          [r.pick([60, 80, 90, 100, 120]), r.pick([12, 15, 20, 25, 30]), r.pick([1.2, 1.5, 1.8, 2, 2.4]), "the raft", "the dog", (x: number, y: number) => `${capital(an(y))} kg dog jumps off ${an(x)} kg raft that lies still on calm water. Leave out the rubbing of the water.`],
        ] as const);
        // Either the way of the light one is known, or the way of the heavy one.
        const back = r.chance(0.35), [know, mk, far, seek, ms] = back ? [heavy, M, round((d * m) / M, 1), light, m] : [light, m, d, heavy, M], ans = (mk * far) / ms;
        return either(r, {
          question: `${story(M, m)} When ${know} is ${n(far)} m from the starting point, how far from it is ${seek}, on the other side?`,
          right: { value: ans, why: `Mass × distance is the same on both sides: ${n(mk)} × ${n(far)} = ${n(mk * far)}, and ${n(mk * far)} / ${n(ms)} = ${n(ans)} m.` },
          wrong: [
            [far, `The two pushes are equal, but ${seek} is ${back ? "lighter and gets more" : "heavier and gets less"} speed from the same push.`, "equal-push-equal-way", `${capital(know)} moves ${n(far)} m, so ${seek} moves ${n(far)} m.`],
            [(far * ms) / mk, `The masses changed places. The heavier one must have the shorter way.`, "upside-down", `${n(ms)} × ${n(far)} / ${n(mk)} = ${n((far * ms) / mk)} m`],
            back
              ? [mk * far, "That is mass × distance on the one side, not yet a distance. Divide it by the mass on the other side.", "stopped-early", `${n(mk)} × ${n(far)} = ${n(mk * far)}`]
              : [0, `Nobody can push something away without being pushed back. ${capital(heavy)} moves too, only less.`, "one-part-only", `Only ${light} moves.`],
            [(mk * far) / (M + m), `You took ${n(far)} m as the distance between the two. But it is measured from the starting point.`, "other-point", `${n(mk)} × ${n(far)} / ${n(M + m)} = ${n((mk * far) / (M + m))} m`],
          ],
          typed: { unit: "m", hint: "The center of mass stays at the starting point. So mass × distance is the same on both sides of it." },
          solution: ["The two push only on each other, so their center of mass stays where it was: at the starting point.", `Measured from there, mass × distance is the same on both sides. On one side it is ${n(mk)} × ${n(far)} = ${n(mk * far)}.`, `So the other distance is ${n(mk * far)} / ${n(ms)} = ${n(ans)} m.`],
          sense: `${capital(heavy)} has ${n(M / m, 2)} times the mass, so its distance must be ${n(M / m, 2)} times shorter.`,
          proof: () => apart(ms, mk, far),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const m = r.pick([40, 50, 60, 70, 75, 80]), M = r.pick([100, 120, 150, 180, 200, 250, 300]), L = r.pick([3, 4, 5, 6, 8]), boat = r.pick(["raft", "flat boat", "floating platform"]), ans = (m * L) / (m + M);
          return either(r, {
            question: `${a} (${m} kg) stands at one end of ${an(M)} kg ${boat} that lies still on calm water. The ${boat} is ${L} m long, and ${a} walks to its other end. How far does the ${boat} slide over the water? Leave out the rubbing of the water.`,
            right: { value: ans, why: `Let it slide s. Then ${a} gets ${L} − s forward over the water, and ${m} × (${L} − s) = ${M} × s. So s = ${m * L} / ${m + M} = ${n(ans)} m.` },
            wrong: [
              [(m * L) / M, `You counted the ${L} m as the way over the water. But ${L} m is the way along the ${boat}, and the ${boat} slides back meanwhile.`, "other-point", `${m} × ${L} = ${M} × s`, `s = ${m * L} / ${M} = ${n((m * L) / M)} m`],
              [L / 2, `You gave each of the two half of the ${L} m. The ${boat} is heavier, so it gets the smaller part.`, "equal-push-equal-way", `${L} / 2 = ${n(L / 2)} m`],
              [(M * L) / (m + M), `That is how far ${a} gets over the water. The heavier ${boat} must have the shorter way.`, "upside-down", `${M} × ${L} / ${m + M} = ${n((M * L) / (m + M))} m`],
            ],
            typed: { unit: "m", hint: `Call the way of the ${boat} s. How far does ${a} then get, seen from the shore?` },
            solution: [`Only ${a} and the ${boat} push on each other, so the center of mass of the two stays where it is over the water.`, `Let the ${boat} slide back by s. ${a} walks ${L} m along it, so seen from the shore ${a} gets ${L} − s forward.`, `Mass × distance is the same for both: ${m} × (${L} − s) = ${M} × s.`, `So ${m * L} = ${m + M} × s, and s = ${n(ans)} m.`],
            sense: `${a} gets ${n(L - ans)} m forward over the water. The two ways together are ${L} m, as they must be.`,
            proof: () => { const center = (person: number, middle: number) => (m * person + M * middle) / (m + M); return solve((s) => center(L - s, L / 2 - s) - center(0, L / 2), 0, L); },
          });
        }
        if (kind === 1) {
          const m1 = r.pick([40, 45, 50, 60, 70, 80, 90]), m2 = r.pick([30, 40, 50, 60, 75, 90]), D = r.pick([6, 8, 10, 12, 15, 20]), ans = (m2 * D) / (m1 + m2), place = r.pick(["on smooth ice", "in space, floating still"]);
          if (Math.abs(m1 / m2 - 1) < 0.2) return null;
          return either(r, {
            question: `${a} (${m1} kg) and ${b} (${m2} kg) are ${D} m apart ${place}, with a light rope between them. ${a} pulls the rope in hand over hand, and ${b} only holds on. How far from the place where ${a} began do they meet?`,
            right: { value: ans, why: `They meet at their center of mass, and it does not move: ${m2} × ${D} / ${m1 + m2} = ${n(ans)} m from where ${a} began.` },
            wrong: [
              [D / 2, "The rope pulls equally hard on both. But the lighter one gets more speed from that and comes farther.", "equal-push-equal-way", `${D} / 2 = ${n(D / 2)} m`],
              [(m1 * D) / (m1 + m2), `That is the distance from where ${b} began. The heavier one has the shorter way.`, "upside-down", `${m1} × ${D} / ${m1 + m2} = ${n((m1 * D) / (m1 + m2))} m`],
              [D, `${a} does the pulling, but the rope pulls on ${b} just as hard. So both of them move.`, "one-part-only", `Only ${a} moves, all ${D} m.`],
            ],
            typed: { unit: "m", hint: "All the pulling is inside. Which point cannot move, whoever does the pulling?" },
            solution: ["The rope and the hands are all inside, so the center of mass of the two stays where it is.", "When they meet, both of them are at the center of mass. So that is the place.", `Measure from where ${a} began. There ${a} counts ${m1} × 0, and ${b} counts ${m2} × ${D} = ${m2 * D}.`, `Divide by the whole mass: ${m2 * D} / ${m1 + m2} = ${n(ans)} m.`],
            sense: `The lighter one, ${m1 < m2 ? a : b}, comes farther. It makes no difference who pulls.`,
            proof: () => { let [x, y, vx, vy] = [0, D, 0, 0]; const dt = 0.002; while (x < y) { vx += (50 / m1) * dt; vy -= (50 / m2) * dt; x += vx * dt; y += vy * dt; } return x; },
          });
        }
        const m1 = r.int(1, 5), m2 = r.not(1, 5, [m1]), X = 10 * r.int(9, 20), x1 = X + 10 * r.not(-6, 6, [0, 1, -1]), ans = ((m1 + m2) * X - m1 * x1) / m2;
        if (ans < 10 || ans > 400 || m1 / m2 > 3) return null;
        const M = m1 + m2, thing = r.pick(["firework shell", "signal rocket", "model rocket, already out of fuel,"]);
        return either(r, {
          question: `${capital(an(M))} kg ${thing} would land ${X} m from its launch place. In flight it bursts into pieces of ${m1} kg and ${m2} kg, which land at the same moment. The ${m1} kg piece comes down ${x1} m from the launch place. How far from it does the other one land? Leave the air out.`,
          right: { value: ans, why: `The center of mass still comes down at ${X} m. So ${m1} × ${x1} + ${m2} × x = ${M} × ${X}, and x = ${n(ans)} m.` },
          wrong: [
            [2 * X - x1, `You put it as far on the other side of ${X} m. That would be right for two equal pieces.`, "equal-push-equal-way", `${X} ${plus(X - x1)} = ${n(2 * X - x1)} m`],
            [X + ((X - x1) * m2) / m1, "The masses changed places. The heavier piece must land closer to the center of mass.", "upside-down", `${Math.abs(X - x1)} × ${m2} / ${m1} = ${n(Math.abs(((X - x1) * m2) / m1))}`, `${X} ${plus(((X - x1) * m2) / m1)} = ${n(X + ((X - x1) * m2) / m1)} m`],
            [X, `Only the center of mass still comes down at ${X} m. One piece fell ${x1 < X ? "short" : "beyond"}, so the other must make up for it.`, "stopped-early", `It lands where the whole would have landed: ${X} m`],
          ].filter(([value]) => Number(value) > 0) as Draft["wrong"],
          typed: { unit: "m", hint: "Where does the center of mass come down? Then the average place, counted by mass, must be there." },
          solution: [`The burst is all inside, so the center of mass flies on as if nothing had happened. It comes down at ${X} m.`, `The first piece is ${Math.abs(X - x1)} m ${x1 < X ? "short of" : "beyond"} that point. Mass × distance on this side is ${m1} × ${Math.abs(X - x1)} = ${m1 * Math.abs(X - x1)}.`, `The other side must match: ${m1 * Math.abs(X - x1)} / ${m2} = ${n((m1 * Math.abs(X - x1)) / m2)} m ${x1 < X ? "beyond" : "short of"} the point.`, `So it lands at ${x1 < X ? `${X} + ${n(ans - X)} = ${n(ans)}` : minus(X, X - ans)} m.`],
          sense: `The ${m1 < m2 ? "lighter" : "heavier"} piece is ${Math.abs(X - x1)} m away from the center and the other one ${n(Math.abs(ans - X))} m. The lighter one is farther off, as it should be.`,
          proof: () => { const place = (x: number) => { let sum = 0; for (let i = 0; i < m1; i++) sum += x1; for (let i = 0; i < m2; i++) sum += x; return sum / M; }; return solve((x) => place(x) - X, -1000, 2000); },
        });
      }
      if (r.chance(0.5)) {
        const m1 = r.int(1, 5), m2 = r.not(1, 5, [m1]), M = m1 + m2, R = 20 * r.int(5, 15), ans = R / 2 + ((R / 2) * M) / m2;
        if (m1 / m2 > 3) return null;
        return either(r, {
          question: `${capital(an(M))} kg firework shell would come down ${R} m from its launch place. At the very top of its flight it bursts into two pieces. One of them, ${m1} kg, stops dead and falls straight down. How far from the launch place does the other piece, ${m2} kg, land? Leave the air out.`,
          right: { value: ans, why: `The first piece lands at ${n(R / 2)} m, under the top. The center of mass must come down at ${R} m, so ${m1} × ${n(R / 2)} + ${m2} × x = ${M} × ${R}, and x = ${n(ans)} m.` },
          wrong: [
            [1.5 * R, "You put it as far beyond the center of mass as the first piece is short of it. That would be right for two equal pieces.", "equal-push-equal-way", `${R} + ${n(R / 2)} = ${n(1.5 * R)} m`],
            [R, `At ${R} m the center of mass comes down. Since the first piece falls short of it, the other one must go beyond it.`, "stopped-early", `It lands where the whole would have landed: ${R} m`],
            [((R / 2) * M) / m2, "That is measured from the point under the burst. The question asks for the distance from the launch place.", "other-point", `${n(R / 2)} × ${M} / ${m2} = ${n(((R / 2) * M) / m2)} m`],
            [R + ((R / 2) * m2) / m1, "The masses changed places. The heavier piece must land closer to the center of mass.", "upside-down", `${n(R / 2)} × ${m2} / ${m1} = ${n(((R / 2) * m2) / m1)}`, `${R} + ${n(((R / 2) * m2) / m1)} = ${n(R + ((R / 2) * m2) / m1)} m`],
          ],
          typed: { unit: "m", hint: "The top is halfway. Where does the first piece land, and where does the center of mass come down?" },
          solution: [`Without air the top lies exactly halfway, so the first piece lands at ${R} / 2 = ${n(R / 2)} m.`, `The burst is all inside. The center of mass flies on and comes down at ${R} m. Both pieces fall from the same height without any speed up or down, so they land at the same moment.`, `The first piece is ${n(R / 2)} m short of the center. Mass × distance is ${m1} × ${n(R / 2)} = ${n((m1 * R) / 2)}.`, `The other one is ${n((m1 * R) / 2)} / ${m2} = ${n((m1 * R) / 2 / m2)} m beyond it, at ${R} + ${n((m1 * R) / 2 / m2)} = ${n(ans)} m.`],
          sense: `After the burst the ${m2} kg piece has all the forward momentum of the ${M} kg shell. So it is faster than before and must fly beyond ${R} m.`,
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
        question: `On smooth ice ${a} (${m1} kg) and ${b} (${m2} kg) hold the two ends of a light rope and pull on it with ${T} N. At the same time ${who} pushes ${a} toward ${b} with ${F} N. How quickly does the center of mass of ${a} and ${b} speed up?`,
        right: { value: ans, why: `Only the ${F} N come from outside: ${F} / (${m1} + ${m2}) = ${n(ans)} m/s².` },
        wrong: [
          [(F + T) / (m1 + m2), `The rope pulls ${a} one way and ${b} the other way, each with ${T} N. For the two together that adds up to nothing.`, "inside-moves-it", `${F} + ${T} = ${F + T} N`, `${F + T} / ${m1 + m2} = ${n((F + T) / (m1 + m2))} m/s²`],
          [F / m1, `You shared the push among the kilograms of ${a} alone. The center belongs to both, so both masses count.`, "one-part-only", `${F} / ${m1} = ${n(F / m1)} m/s²`],
          [(F + T) / m1, `That is how quickly ${a} alone speeds up. The question is about the center of mass of both.`, "stopped-early", `(${F} + ${T}) / ${m1} = ${n((F + T) / m1)} m/s²`],
        ],
        typed: { unit: "m/s²", hint: "Which of these forces come from outside the two? And how much mass belongs to the center?" },
        solution: [`Look at ${a}, ${b} and the rope as one thing. The pulls of the rope are inside. They come as a pair, ${T} N one way and ${T} N the other way, and cancel.`, `From outside, along the ice, only ${who} pushes, with ${F} N.`, `Total outside force = total mass × acceleration of the center. So the acceleration is ${F} / ${m1 + m2} = ${n(ans)} m/s².`],
        sense: `${a} speeds up at ${n((F + T) / m1)} m/s², and ${b} comes the other way at ${n(T / m2)} m/s². Their center moves off more slowly than either of them.`,
        proof: () => { const run = (force: number, m: number) => moving({}, () => [force / m, 0], (q) => q.t > 0.995, 0.01).vx; return (m1 * run(F + T, m1) + m2 * run(-T, m2)) / (m1 + m2); },
      });
    },
  },
  {
    id: "speed-and-angle", name: "From turning to speed",
    spot: "Something turns about an axle, and the question asks how fast or how far a point on it moves. Wheels, belts, blades, a carousel.",
    teach: [
      "A dog runs around a post on a tight leash, 3 m long. When it has run 3 m, just one leash length, the leash has swung through one radian, about 57 degrees. The whole circle is 2π leash lengths long, a little more than six. So a full turn is 2π radians.",
      "Now let the leash swing by one radian every second. The dog moves one leash length every second, 3 m/s. A beetle that sits halfway along the leash moves only 1.5 m/s. The post stays where it is. Let the leash swing twice as fast, at two radians per second, and dog and beetle are both twice as fast. That is the whole rule: speed = distance from the axle × radians per second, v = r ω.",
      "So one wheel has one ω, but as many speeds as it has places. With a belt or a chain it is the other way around. The belt runs over both wheels at one speed, so the two rims share their speed. The small wheel then has to turn faster.",
    ],
    see: {
      demo: { widget: "skater" },
      guess: "With the arms 0.8 m out, the skater makes 0.5 turns a second. That is 3.14 radians per second, so the weights move at 0.8 × 3.14 = 2.5 m/s. Now pull the arms in to 0.2 m. The spin gets about three times as fast. Do the weights get faster too?",
      saw: "The spin goes to 1.53 turns a second, which is 9.6 radians per second. But 0.2 × 9.6 is only 1.9 m/s. The skater turns three times as fast, and the weights move more slowly than at the start, because they are four times closer to the axle.",
    },
    plan: [
      "Is the turning given in radians per second? If not, multiply the turns by 2π, and divide by 60 if they are per minute.",
      "Find the distance r from the axle to the point you are asked about.",
      "Speed is r × ω. Distance along the circle is r × angle.",
      "Two points on one wheel share ω. Two rims under one belt share the speed.",
    ],
    say: {
      ask: "On a merry-go-round, who goes faster: the child on the outer horse or the one on the inner horse?",
      points: ["Both take the same time for one round", "Both turn through the same angle each second", "The outer one has the longer way around", "So the outer one moves faster in meters per second"],
      model: "It depends on what you mean by faster. Both go around in the same time, so their turning speed is the same. But the outer child has a longer circle to cover in that time, so it moves more meters every second. Twice as far out means twice the speed.",
    },
    step: "Measuring a turn",
    before: { lesson: "vectors", what: "how a piece of a circle is measured with an angle in radians" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, point, dist, spins] = r.pick([
          ["A wind turbine turns", "the tip of a blade", [40, 45, 50, 60], [1, 1.2, 1.5]], ["A ceiling fan turns", "the tip of a blade", [0.5, 0.6, 0.7], [8, 10, 12, 15]], ["A carousel turns", "a wooden swan", [2, 3, 4, 5, 6], [0.4, 0.6, 0.8]],
          ["A Ferris wheel turns", "a cabin", [10, 12, 15, 20], [0.1, 0.12, 0.15]], ["A bicycle wheel spins", "the rim", [0.3, 0.32, 0.35], [10, 15, 20, 25]], ["A hammer thrower turns", "the hammer", [1.8, 2], [10, 11, 12, 13]],
          ["The drum of a washing machine spins", "a wet sock at its wall", [0.22, 0.25, 0.3], [80, 100, 120]], ["A playground roundabout turns", "a child at its edge", [1.5, 1.8, 2], [1.5, 2, 2.5]],
        ] as const);
        const d = r.pick(dist), w = r.pick(spins), v = d * w, around = fit(TURN * d, (q) => [v / q]);
        if (r.chance(0.6)) return either(r, {
          question: `${thing} at ω = ${rate(w)}. How fast does ${point} move, ${n(d)} m from the axis?`,
          right: { value: v, why: `Each radian carries it ${n(d)} m along, and there are ${n(w)} of them each second: ${n(d)} × ${n(w)} = ${n(v)} m/s.` },
          wrong: [
            [w, `${n(w)} is the turning speed in radians per second. In meters per second it depends on how far out you are.`, "turning-for-speed", `v = ω = ${n(w)}`],
            [TURN * v, "The 2π would belong there if ω counted turns. It counts radians already.", "turns-not-radians", `2π × ${n(d)} × ${n(w)} = ${n(TURN * v)} m/s`],
            [w / d, "You divided by the distance. Then a point near the axis would be the fastest one.", "upside-down", `${n(w)} / ${n(d)} = ${n(w / d)}`],
          ],
          typed: { unit: "m/s", hint: "One radian carries a point along by one radius." },
          solution: [`One radian carries a point along by its own distance from the axis. Here that is ${n(d)} m.`, `It turns through ${withUnit(w, "radians")} each second, so v = ${n(d)} × ${n(w)} = ${n(v)} m/s.`],
          sense: `One full turn takes ${n(TURN / w, 2)} s, and the way around is ${n(TURN * d, 2)} m long.`,
          proof: () => speedOnWheel(d, w),
        });
        return either(r, {
          question: `${thing} steadily, and ${point}, ${n(d)} m from the axis, moves at ${n(v)} m/s. What is ω, the turning speed?`,
          right: { value: w, why: `v = r ω, so ω = ${n(v)} / ${n(d)} = ${rate(w)}.` },
          wrong: [
            [v, `${n(v)} is the speed in meters per second. The turning speed says how many radii that is.`, "turning-for-speed", `ω = v = ${n(v)}`],
            [v * d, "You multiplied by the distance. But the farther out a point is, the slower the turning that gives it this speed.", "upside-down", `${n(v)} × ${n(d)} = ${n(v * d)}`],
            [w / TURN, "That is the number of turns in each second. One turn has 2π radians.", "turns-not-radians", `Way around: 2π × ${n(d)} = ${around} m`, `${n(v)} / ${around} = ${n(w / TURN)}`],
          ],
          typed: { unit: RATE, hint: "How many radii does the point move along its circle in each second?" },
          solution: [`One radian carries the point along by one radius, ${n(d)} m.`, `In one second it moves ${n(v)} m. That is ${n(v)} / ${n(d)} = ${n(w)} ${w === 1 ? "radius" : "radii"}, so ω = ${rate(w)}.`],
          sense: `That is ${spin(w / TURN, 2)}, or one turn in ${n(TURN / w, 2)} s.`,
          proof: () => solve((x) => speedOnWheel(d, x) - v, 0.001, 1000),
        });
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const [thing, point, dist, rates] = r.pick([
            ["A circular saw blade makes", "a tooth", [0.08, 0.1, 0.12, 0.15], [3000, 4000, 4500, 5000]], ["A hard disk makes", "a spot at its edge", [0.03, 0.045], [5400, 7200]], ["A washing machine drum makes", "a button at its wall", [0.22, 0.25], [800, 1000, 1200, 1400]],
            ["A car wheel makes", "a stone in the tread", [0.3, 0.32], [400, 500, 600, 800]], ["A record makes", "a speck of dust", [0.06, 0.1, 0.14], [33.3, 45, 78]], ["A helicopter rotor makes", "the tip of a blade", [5, 6, 7], [250, 300]], ["A children's carousel makes", "a wooden camel", [2, 3, 4], [5, 6, 8]],
          ] as const);
          const d = r.pick(dist), rpm = r.pick(rates), w = (TURN * rpm) / 60, v = w * d, each = fit(rpm / 60, (q) => [TURN * q, q * d]), omega = fit(w, (q) => [q * d]);
          return either(r, {
            question: `${thing} ${n(rpm)} turns a minute. How fast does ${point} move, ${n(d)} m from the axle${thing.startsWith("A car") && !thing.startsWith("A carousel") ? ", measured against the axle" : ""}?`,
            right: { value: v, why: `${n(rpm)} turns a minute are ${each} a second, and 2π × ${each} = ${inRate(omega)}. Times ${n(d)} m that is ${n(v)} m/s.` },
            wrong: [
              [(rpm / 60) * d, "You put turns into v = r ω. A turn is 2π radians, so this comes out more than six times too small.", "turns-not-radians", `${n(rpm)} / 60 = ${each}`, `${each} × ${n(d)} = ${n((rpm / 60) * d)} m/s`],
              [w, `That is ω, in radians per second. Each radian carries the point only ${n(d)} m.`, "turning-for-speed", `2π × ${n(rpm)} / 60 = ${omega}`],
              [w * d * 60, "That is how many meters it covers in one minute. The question asks for meters per second.", "stopped-early", `2π × ${n(d)} × ${n(rpm)} = ${n(w * d * 60)}`],
            ],
            typed: { unit: "m/s", hint: "First turns per second, then radians per second, then meters per second." },
            solution: [`In one second it makes ${n(rpm)} / 60 = ${each} turns.`, `Each turn is 2π radians, so ω = 2π × ${each} = ${inRate(omega)}.`, `One radian carries the point ${n(d)} m along: v = ${n(d)} × ${omega} = ${n(v)} m/s.`],
            sense: `That is ${n(v * 3.6, 2)} km/h. ${v > 60 ? "Fast, and this is why such parts are built so carefully." : v < 0.8 ? "Slower than a walk." : v < 2 ? "About walking speed." : v < 4 ? "Like a slow run." : "Quick, but nothing unusual for such a thing."}`,
            proof: () => { const sides = 2000; return (sides * 2 * d * Math.sin(Math.PI / sides) * rpm) / 60; },
          });
        }
        const [thing, one, two, near, far, v0] = r.pick([
          ["On a wind turbine blade", "a spot", "the tip", [10, 15, 20, 25], [50, 60, 75], [10, 12, 15, 20]], ["On a turning carousel", "the child on an inner horse", "the child on an outer horse", [1.5, 2, 2.5], [4, 5, 6], [0.8, 1, 1.2, 1.5]],
          ["In a line of skaters that swings around the first one", "a skater in the middle", "the last skater", [1, 1.5, 2, 3], [5, 6, 8], [1, 1.2, 1.5]], ["On a swinging garden gate", "a climbing child", "the outer edge", [0.3, 0.4, 0.5], [1.2, 1.5, 2], [0.2, 0.3, 0.4]],
        ] as const);
        const flip = r.chance(0.35), a = r.pick(near), b = r.pick(far), va = r.pick(v0), vb = round((va * b) / a), [x, vx, y] = flip ? [b, vb, a] : [a, va, b], vy = (vx * y) / x, omega = fit(vx / x, (q) => [q * y]);
        // No carousel throws its riders off, and nobody skates at the speed of a car.
        if (vb > (a >= 10 ? 95 : 6)) return null;
        return either(r, {
          question: `${thing}, ${flip ? two : one}, ${n(x)} m from the axis, moves at ${n(vx)} m/s. How fast does ${flip ? one : two} move, ${n(y)} m from the axis?`,
          right: { value: vy, why: `Both go around in the same time, so speed grows evenly with distance: ${n(vx)} × ${n(y)} / ${n(x)} = ${n(vy)} m/s.` },
          wrong: [
            [vx, "Both have the same turning speed, since they go around together. But the circle farther out is longer.", "turning-for-speed", `The same for both: ${n(vx)} m/s`],
            [(vx * x) / y, "The distances changed places. Farther out must be faster.", "upside-down", `${n(vx)} × ${n(x)} / ${n(y)} = ${n((vx * x) / y)} m/s`],
            [vx * (y / x) ** 2, "You counted the distance squared. The way around grows evenly with the distance, and so does the speed.", "wrong-power", `${n(vx)} × (${n(y)} / ${n(x)})² = ${n(vx * (y / x) ** 2)} m/s`],
          ],
          typed: { unit: "m/s", hint: "What do the two have in common, because they turn together?" },
          solution: ["The two turn together, so they have the same ω.", `From the first: ω = ${n(vx)} / ${n(x)} = ${inRate(omega)}.`, `For the second: v = ${n(y)} × ${omega} = ${n(vy)} m/s.`],
          sense: `It is ${y > x ? "farther out, so it must be faster" : "closer in, so it must be slower"}, by the factor ${n(y > x ? y / x : x / y)}.`,
          proof: () => { const lap = (2 * Math.PI * x) / vx; return speedOnWheel(y, TURN / lap); },
        });
      }
      if (r.chance(0.55)) {
        const front = r.pick([8, 9, 10, 11]), rear = r.pick([3, 4, 5, 6]), wheel = r.pick([0.3, 0.32, 0.34, 0.35]), rpm = r.pick([50, 60, 70, 75, 80, 90]), who = r.pick(PEOPLE);
        const w1 = (TURN * rpm) / 60, w2 = (w1 * front) / rear, v = w2 * wheel, slow = (w1 * rear) / front, turns = w2 / TURN;
        const [pedals, chain, back, wrong, spins] = [fit(w1, (q) => [q * front, q * wheel, (q * rear) / front]), fit(front * w1, (q) => [q / rear]), fit(w2, (q) => [q * wheel]), fit(slow, (q) => [q * wheel]), fit(turns, (q) => [q * wheel])];
        if (v > 13) return null;
        return either(r, {
          question: `${who} pedals a bicycle at ${rpm} turns a minute. The chain runs from a front ring of radius ${front} cm to a rear ring of radius ${rear} cm. The rear ring turns the wheel, which has a radius of ${n(wheel)} m. How fast does the bicycle go?`,
          right: { value: v, why: `The rear wheel turns ${front}/${rear} times as fast as the pedals, at ${inRate(back)}. Times ${n(wheel)} m that is ${n(v)} m/s.` },
          wrong: [
            [w1 * wheel, "You let the rear wheel turn as fast as the pedals. What the two rings share is the speed of the chain, not ω.", "turning-for-speed", `ω = 2π × ${rpm} / 60 = ${pedals}`, `${pedals} × ${n(wheel)} = ${n(w1 * wheel)} m/s`],
            [slow * wheel, "The rings changed places. The smaller ring has to turn faster to keep up with the chain.", "upside-down", `${pedals} × ${rear} / ${front} = ${wrong}`, `Times ${n(wheel)} m: ${n(slow * wheel)} m/s`],
            [v / TURN, "You counted turns per second as if they were radians per second.", "turns-not-radians", `${rpm} / 60 × ${front} / ${rear} = ${spins}`, `Times ${n(wheel)} m: ${n(v / TURN)} m/s`],
          ],
          typed: { unit: "m/s", hint: "The chain has one speed. Find it at the front ring, then use it at the rear ring." },
          solution: [`The pedals turn at 2π × ${rpm} / 60 = ${inRate(pedals)}.`, `The chain moves with the rim of the front ring, at ${front} cm × ${pedals} = ${chain} cm/s.`, `The rim of the rear ring has the same speed, so it turns at ${chain} / ${rear} = ${inRate(back)}.`, `The wheel turns along with it. Its rim, and so the bicycle, moves at ${n(wheel)} × ${back} = ${n(v)} m/s.`],
          sense: `That is ${n(v * 3.6, 2)} km/h, ${v < 4 ? "an easy ride" : v < 8 ? "a normal ride" : "a fast ride"}.`,
          // Another way: lengths. How much chain passes in a minute, how many times does that turn the wheel, and how much road is it?
          proof: () => { const chain = rpm * 2 * Math.PI * front, turns = chain / (2 * Math.PI * rear); return (turns * 2 * Math.PI * wheel) / 60; },
        });
      }
      const [thing, point, dist, alphas] = r.pick([["A carousel", "a wooden lion", [2, 3, 4, 5], [0.04, 0.05, 0.06, 0.08]], ["A potter's wheel", "a drop of clay", [0.1, 0.12, 0.15], [1, 1.5, 2]], ["A big fan", "the tip of a blade", [0.4, 0.5, 0.6], [2, 3, 4]], ["A bicycle wheel on a stand", "the valve", [0.3, 0.32], [2, 3, 5]]] as const);
      const d = r.pick(dist), al = r.pick(alphas), t = r.pick([4, 5, 6, 8, 10]), s = 0.5 * al * t * t * d;
      return either(r, {
        question: `${thing} starts from rest, and its turning speed grows by ${rate(al)} every second. How far along its circle has ${point}, ${n(d)} m from the axle, moved after ${t} seconds?`,
        right: { value: s, why: `The angle is ½ × ${n(al)} × ${t}² = ${withUnit(0.5 * al * t * t, "radians")}, and each radian is ${n(d)} m of the circle: ${n(s)} m.` },
        wrong: [
          [0.5 * al * t * t, `That is the angle in radians. Each radian carries ${point.replace(/^a /, "the ")} ${n(d)} m along.`, "turning-for-speed", `½ × ${n(al)} × ${t}² = ${n(0.5 * al * t * t)}`],
          [al * t * d, `That is how fast it moves at the end, in meters per second. The question asks how far it has come.`, "stopped-early", `${n(al)} × ${t} = ${n(al * t)}`, `${n(al * t)} × ${n(d)} = ${n(al * t * d)}`],
          [0.5 * al * t * t * d * TURN, "The angle is in radians already. The 2π would belong there only if it counted turns.", "turns-not-radians", `2π × ${n(0.5 * al * t * t)} × ${n(d)} = ${n(s * TURN)} m`],
        ],
        typed: { unit: "m", hint: "Angle copies distance: from rest, it is ½ α t². Then turn radians into meters." },
        solution: ["Turning copies straight motion: angle for distance, ω for speed, α for acceleration.", `From rest the distance is ½ a t², so the angle is ½ α t² = ½ × ${n(al)} × ${t}² = ${withUnit(0.5 * al * t * t, "radians")}.`, `One radian carries the point along by its radius, ${n(d)} m.`, `So it has moved ${n(0.5 * al * t * t)} × ${n(d)} = ${n(s)} m.`],
        sense: `That is ${al * t * t < 4 * Math.PI ? `${n((0.5 * al * t * t) / TURN, 2)} of a full turn` : `${n((0.5 * al * t * t) / TURN, 2)} full turns`}. At the end it moves at ${n(al * t * d)} m/s, and on average half as fast.`,
        proof: () => spinUp(al * d, t).angle,
      });
    },
  },
  {
    id: "torque", name: "The twist of a force",
    spot: "Somebody pushes or pulls on something that can turn: a wrench, a door, a pedal, a crank. You know a force and where it acts.",
    teach: [
      "Nail one end of a ruler loosely to a board, tie a string to the other end and pull. Which pull turns the ruler best? Do not look at the string alone. Imagine it as an endlessly long straight line, and see how close this line passes to the nail.",
      "Pull straight across. The line stays a whole ruler away, 0.3 m. With 10 N the twist is 10 × 0.3 = 3 N·m. Now pull at a slant, so that the line passes only 0.15 m from the nail. The same 10 N give 1.5 N·m. Pull straight away from the nail. The line goes through the nail, the distance is zero, and nothing turns, however hard you pull.",
      "This shortest distance is the lever arm. If the place is at distance r from the nail, and the pull makes the angle θ with the ruler, the triangle gives r sin θ for it. So torque = F × r sin θ. You may read it as the whole force times the short distance, or as the whole distance times the sideways part of the force, F sin θ. It is the same product.",
    ],
    see: {
      demo: { plot: "leverangle" },
      guess: "Leave the force at 30 N and the distance at 0.8 m. Straight across, at 90 degrees, that gives 24 N·m. Now push at 45 degrees, halfway between along and across. Is half of it left, 12 N·m? Guess, then look at the curve above 45.",
      saw: "There it is still at about 17 N·m, 71 percent of the most. It drops to half only at 30 degrees, and on the other side at 150. The curve is round on top, so a push that is a little off hardly costs you anything. Near the ends it falls steeply.",
    },
    plan: [
      "Find the pivot, and the place where the force acts.",
      "Draw the force as a long straight line. How close does it pass to the pivot?",
      "Torque = force × that shortest distance, or F r sin θ with the angle between force and arm.",
      "Check the extremes: straight across is the most, straight at the pivot is zero.",
    ],
    say: {
      ask: "Why is the handle of a door as far as possible from the hinges?",
      points: ["To swing the door takes a certain twist", "Twist is force times distance from the hinge", "Far out, a small force is enough", "In return the hand has to move a longer way"],
      model: "To get the door moving I need a certain twist, and a twist is force times distance from the hinge. Far away from the hinge a small push is enough. Close to it I would need a much larger one. It is not free, though: at the handle my hand moves a longer way, so the work is the same.",
    },
    step: "Torque",
    before: { lesson: "work", what: "why only the part of a force along the motion counts" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const [act, forces, arms, what] = r.pick([
          ["pulls at right angles on the end of a wrench", [40, 60, 80, 100, 150, 200], [0.15, 0.2, 0.25, 0.3, 0.4], "the bolt"], ["pushes a door at right angles", [5, 8, 10, 12, 15, 20], [0.7, 0.75, 0.8, 0.85], "the hinges"],
          ["presses straight down on a bicycle pedal whose crank is level", [150, 200, 300, 400, 500], [0.16, 0.17, 0.175], "the axle"], ["turns a big water valve and pulls along the edge of its wheel", [50, 80, 100, 120, 150], [0.15, 0.2, 0.25], "the middle"],
          ["turns a winch and pushes at right angles to its crank", [30, 50, 60, 80, 100], [0.25, 0.3, 0.35, 0.4], "the axle"],
        ] as const);
        const F = r.pick(forces), d = r.pick(arms), T = F * d, ask = r.int(0, 9);
        if (ask < 6) return either(r, {
          question: `${who} ${act}, with ${F} N, ${n(d)} m from ${what}. How large is the torque?`,
          right: { value: T, why: `The force is straight across the arm, so the torque is ${F} × ${n(d)} = ${n(T)} N·m.` },
          wrong: [
            [F, `${F} N is the force. A torque needs the distance as well.`, "no-distance", `Torque = ${F}`],
            [F / d, "You divided by the distance. Then pushing right beside the pivot would be best.", "upside-down", `${F} / ${n(d)} = ${n(F / d)}`],
            [F * d * d, "The distance counts once in a torque, not squared.", "wrong-power", `${F} × ${n(d)}² = ${n(F * d * d)}`],
          ],
          typed: { unit: "N·m", hint: "Force times distance from the pivot, since the push is straight across." },
          solution: [`The push goes straight across the arm, so all of it counts, and the lever arm is the full ${n(d)} m.`, `Torque = ${F} × ${n(d)} = ${n(T)} N·m.`],
          sense: `Hang ${n(T / g, 2)} kg on a level arm 1 m long, and you get the same twist.`,
          proof: () => twistByWork(d, 0, 0, F),
        });
        return either(r, {
          question: `${who} ${act}. This has to give a torque of ${n(T)} N·m, and the hand${act.includes("pedal") ? " or foot" : ""} is ${n(d)} m from ${what}. How large must the force be?`.replace("the hand or foot is", "the foot is"),
          right: { value: F, why: `Force × ${n(d)} = ${n(T)}, so the force is ${n(T)} / ${n(d)} = ${F} N.` },
          wrong: [
            [T * d, "You multiplied. But a shorter arm must need more force, not less.", "upside-down", `${n(T)} × ${n(d)} = ${n(T * d)} N`],
            [T, `${n(T)} N would be enough only at a distance of 1 m. Here the arm is ${n(d)} m.`, "no-distance", `Force = ${n(T)} N`],
            [T / d / d, "You divided by the distance twice. It counts once in a torque.", "wrong-power", `${n(T)} / ${n(d)}² = ${n(T / d / d)} N`],
          ],
          typed: { unit: "N", hint: "The torque is the force times the distance. Which force makes that product come out?" },
          solution: ["The push goes straight across the arm, so torque = force × distance.", `Force × ${n(d)} m = ${n(T)} N·m, so the force is ${n(T)} / ${n(d)} = ${F} N.`],
          sense: `Since the arm is shorter than 1 m, the number of newtons must be larger than the number of newton-meters. It is.`,
          proof: () => solve((f) => twistByWork(d, 0, 0, f) - T, 0, 1e5),
        });
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const [thing, act, forces, arms, what] = r.pick([["wrench", "pulls on a wrench", [50, 80, 100, 120, 150, 200], [0.2, 0.25, 0.3, 0.4], "the bolt"], ["door", "pushes a door", [10, 15, 20, 25, 30], [0.6, 0.7, 0.8], "the hinges"], ["lever", "pulls on a long lever", [60, 80, 100, 150, 200], [0.5, 0.8, 1, 1.2], "the pivot"], ["crank", "pushes on the crank of a well", [40, 60, 80, 100], [0.3, 0.35, 0.4], "the axle"]] as const);
          const F = r.pick(forces), d = r.pick(arms), q = r.pick([20, 25, 30, 35, 40, 50, 55, 60, 65, 120, 130, 140, 150]), T = F * d * Math.sin(rad(q)), side = fit(F * Math.sin(rad(q)), (x) => [x * d]);
          return either(r, {
            question: `${who} ${act} with ${F} N, ${n(d)} m from ${what}. The push makes an angle of ${q} degrees with the ${thing}. How large is the torque?`.replace("The push", act.startsWith("pulls") ? "The pull" : "The push"),
            right: { value: T, why: `Only the part across the ${thing} counts: ${F} × sin ${q}° = ${side} N. Times ${n(d)} m that is ${n(T)} N·m.` },
            wrong: [
              [F * d, `That would be right straight across, at 90 degrees. At ${q} degrees a part of the ${F} N points along the ${thing} and turns nothing.`, "whole-slanted", `${F} × ${n(d)} = ${n(F * d)} N·m`],
              [F * d * Math.cos(rad(q)), `The cosine gives the part along the ${thing}. At 90 degrees it would be zero, just where the twist is largest.`, "along-for-across", `${F} × ${n(d)} × cos ${q}° = ${n(F * d * Math.cos(rad(q)))}`],
              [F * Math.sin(rad(q)), "That is the sideways part of the force, in newtons. The distance is still missing.", "no-distance", `${F} × sin ${q}° = ${side}`],
            ],
            typed: { unit: "N·m", hint: `Which part of the ${F} N points across the ${thing}, and not along it?` },
            solution: [`Split the ${F} N into a part along the ${thing} and a part across it. The part along it turns nothing.`, `The part across is ${F} × sin ${q}° = ${side} N.`, `Torque = ${side} × ${n(d)} = ${n(T)} N·m.`],
            sense: `Straight across it would be ${n(F * d)} N·m, so ${n(100 * Math.sin(rad(q)), 2)} percent of the greatest twist is left.`,
            proof: () => twistByWork(d, 0, F * Math.cos(rad(q)), F * Math.sin(rad(q))),
          });
        }
        const F = r.pick([200, 300, 400, 500, 600]), d = r.pick([0.16, 0.17, 0.175]), q = r.pick([20, 25, 30, 35, 40, 50, 55, 60, 65]), T = F * d * Math.cos(rad(q)), arm = fit(d * Math.cos(rad(q)), (x) => [F * x]);
        return either(r, {
          question: `${who} stands on a bicycle pedal, so that the foot presses straight down with ${F} N. The crank is ${n(d)} m long and points forward and ${q} degrees up from the level. How large is the torque around the axle?`,
          right: { value: T, why: `The line of the force passes ${n(d)} × cos ${q}° = ${arm} m in front of the axle, and ${F} × ${arm} = ${n(T)} N·m.` },
          wrong: [
            [F * d, "That would be right for a level crank. When it points up at a slant, the foot is not as far in front of the axle.", "whole-slanted", `${F} × ${n(d)} = ${n(F * d)} N·m`],
            [F * d * Math.sin(rad(q)), `The ${q} degrees are measured from the level, not from the force. With the sine, a level crank would give no twist at all.`, "along-for-across", `${F} × ${n(d)} × sin ${q}° = ${n(F * d * Math.sin(rad(q)))} N·m`],
            [F * Math.cos(rad(q)), "That is the part of the force across the crank, in newtons. The length of the crank is still missing.", "no-distance", `${F} × cos ${q}° = ${n(F * Math.cos(rad(q)))}`],
          ],
          typed: { unit: "N·m", hint: "The force points straight down. How far in front of the axle does its line pass?" },
          solution: ["Draw the force as a long line straight down through the pedal.", `Its shortest distance from the axle is how far the pedal is in front of the axle: ${n(d)} × cos ${q}° = ${arm} m.`, `Torque = ${F} × ${arm} = ${n(T)} N·m.`, `With the sine it comes out the same: between force and crank there are ${90 + q} degrees, and sin ${90 + q}° = cos ${q}°.`],
          sense: "When the crank points straight up, the foot presses right at the axle and nothing turns. That is why there is a dead spot at the top.",
          proof: () => Math.abs(twistByWork(d * Math.cos(rad(q)), d * Math.sin(rad(q)), 0, -F)),
        });
      }
      if (r.chance(0.5)) {
        const crank = r.pick([0.3, 0.35, 0.4, 0.45]), drum = r.pick([0.06, 0.08, 0.1, 0.12]), m = r.pick([8, 10, 12, 15, 20, 25]), W = m * g, F = (W * drum) / crank;
        return either(r, {
          question: `${who} pulls up ${an(m)} kg bucket from a well at a steady speed. The rope winds onto a drum of radius ${n(drum)} m, which is turned by a crank ${n(crank)} m long. How hard must ${who} push on the crank, straight across it?`,
          right: { value: F, why: `The rope twists with ${m} × 9.8 × ${n(drum)} = ${n(W * drum)} N·m. The crank must give the same: ${n(W * drum)} / ${n(crank)} = ${n(F)} N.` },
          wrong: [
            [W, "That is the weight of the bucket. The hand is farther from the axle than the rope, so a smaller force gives the same twist.", "no-distance", `${m} × 9.8 = ${n(W)} N`],
            [(W * crank) / drum, "The two distances changed places. Then a longer crank would make the work harder.", "upside-down", `${n(W)} × ${n(crank)} / ${n(drum)} = ${n((W * crank) / drum)} N`],
            [W * drum, "That is the twist of the rope, in newton-meters. Which force on the crank gives the same twist?", "stopped-early", `${n(W)} × ${n(drum)} = ${n(W * drum)}`],
          ],
          typed: { unit: "N", hint: "At a steady speed the twist of the rope and the twist of the hand are equally large." },
          solution: [`At a steady speed the bucket has no acceleration, so the rope pulls with its weight, ${m} × 9.8 = ${n(W)} N.`, `The rope runs off the edge of the drum, so its lever arm is ${n(drum)} m, and its torque is ${n(W * drum)} N·m.`, "The turning does not get faster or slower, so the two torques cancel.", `Force × ${n(crank)} = ${n(W * drum)}, and the force is ${n(F)} N.`],
          sense: `The force is ${n(crank / drum, 2)} times smaller than the weight. In return the hand moves ${n(crank / drum, 2)} times as far as the bucket.`,
          // Another way: work. In one turn the hand does as much work as the bucket gains.
          proof: () => { let rise = 0, way = 0; for (let i = 0; i < 1000; i++) { rise += (TURN * drum) / 1000; way += 2 * crank * Math.sin(Math.PI / 1000); } return (W * rise) / way; },
        });
      }
      const m = r.pick([1, 2, 3, 4, 5]), hand = r.pick([0.3, 0.32, 0.35]), bend = r.pick([0.04, 0.05]), q = r.pick([30, 35, 40, 45, 50, 55, 60]), W = m * g, F = (W * hand) / (bend * Math.sin(rad(q))), arm = fit(bend * Math.sin(rad(q)), (x) => [(W * hand) / x]);
      return either(r, {
        question: `${who} holds ${an(m)} kg ball still in one hand. The forearm is level, and the ball is ${n(hand)} m from the elbow. The muscle pulls on the forearm ${n(bend)} m from the elbow, at an angle of ${q} degrees to it. How hard does the muscle pull? Leave out the weight of the arm itself.`,
        right: { value: F, why: `The ball twists down with ${n(W)} × ${n(hand)} = ${n(W * hand)} N·m. The muscle has a lever arm of only ${n(bend)} × sin ${q}° = ${arm} m, so it needs ${n(F)} N.` },
        wrong: [
          [(W * hand) / bend, `That would be right if the muscle pulled straight across the forearm. At ${q} degrees a part of its pull goes along the bone.`, "whole-slanted", `${n(W * hand)} / ${n(bend)} = ${n((W * hand) / bend)} N`],
          [W, "That is the weight of the ball. It hangs far from the elbow and the muscle sits close to it, so the muscle needs much more.", "no-distance", `${m} × 9.8 = ${n(W)} N`],
          [(W * hand) / (bend * Math.cos(rad(q))), "The cosine gives the part of the pull along the bone. That part turns nothing.", "along-for-across", `${n(W * hand)} / (${n(bend)} × cos ${q}°) = ${n((W * hand) / (bend * Math.cos(rad(q))))} N`],
        ],
        typed: { unit: "N", hint: "The two twists around the elbow must cancel. Which part of the muscle's pull points across the forearm?" },
        solution: [`Take the elbow as the pivot. The ball weighs ${m} × 9.8 = ${n(W)} N and twists the arm down with ${n(W)} × ${n(hand)} = ${n(W * hand)} N·m.`, `Of the muscle's pull F only F × sin ${q}° points across the forearm, at ${n(bend)} m.`, `The two twists cancel: F × ${n(bend)} × sin ${q}° = ${n(W * hand)}.`, `So F = ${n(W * hand)} / ${arm} = ${n(F)} N.`],
        sense: `That is ${n(F / W, 2)} times the weight of the ball. Muscles pull hard over short ways, and in return the hand moves far and fast.`,
        proof: () => solve((f) => twistByWork(bend, 0, -f * Math.cos(rad(q)), f * Math.sin(rad(q))) + twistByWork(hand, 0, 0, -W), 0, 1e5),
      });
    },
  },
  {
    id: "torque-grid", name: "Torque on a grid",
    spot: "Places are given as numbers across and up, and a force by its part across and its part up. Signs matter.",
    teach: [
      "Think of a clock face with the pivot in the middle, and put your finger on the 2. That is a place to the right and up. Push the finger up: the face turns backward, against the clock. Push it to the right: the face turns forward, with the clock. Both pushes act at the same place, and they twist opposite ways.",
      "Now the arms. A push straight up has an upright line, and that line passes the pivot at the distance x, how far out to the right you are. So its twist is x Q. A push to the right has a level line, and it passes the pivot at the distance y, how high you are. Its twist is y P, and it goes with the clock, so it gets a minus: torque = x Q − y P.",
      "A slanted push is both at once. At 2 across and 1 up, with 3 N to the right and 5 N up, the torque is 2 × 5 − 1 × 3 = 7 N·m, against the clock.",
      "The signs run by themselves. Put the place on the left, and x is negative. Push down, and Q is negative. You never have to imagine it, as long as you keep every sign. And the same recipe gives the angular momentum, with momentum in place of force: m (x v − y u).",
    ],
    see: {
      demo: { plot: "leverangle" },
      guess: "Let the door lie along the level line to the right of the hinge, and push at x = 0.8 m, y = 0, with 40 N at 30 degrees to the door. The push has the parts P = 40 × cos 30° = 34.6 N along the door and Q = 40 × sin 30° = 20 N up. Work out x Q − y P. Then set 40 N and 0.8 m, and read the torque at 30 degrees.",
      saw: "0.8 × 20 − 0 × 34.6 = 16 N·m, and the graph shows 16.0 N·m at 30 degrees. The 34.6 N are the larger part, and yet they do nothing, because the height y is zero. The grid and the angle are two ways to say the same thing.",
    },
    plan: [
      "Mark the pivot. Write x and y as measured from it, with their signs.",
      "Write the force as P across and Q up, with their signs.",
      "Pair them crosswise: x Q − y P.",
      "Put your finger on the place and check the sign: against the clock is plus.",
    ],
    say: {
      ask: "Why does the height y go together with the part of the force to the side, and not with the part upward?",
      points: ["A force upward has an upright line", "That line stays the same if you move the place up or down", "So the height cannot matter for it", "For a push to the side the height is the lever arm"],
      model: "Draw the upward force as a long upright line. If I move the place higher, it is still the same line, so nothing about its twist can change. Only how far out it is counts, and that is x. A push to the side has a level line, and how close that one passes to the pivot is the height y.",
    },
    step: "Two more ways to see torque",
    before: { lesson: "vectors", what: "how an arrow is taken apart into a part across and a part up" },
    make: (r, level): Made | null => {
      const turns = (t: number) => (t > 0 ? "counterclockwise" : "clockwise");
      if (level === 1) {
        const [x, y, h] = r.pick([[1.5, 2, 2.5], [2, 1.5, 2.5], [0.9, 1.2, 1.5], [1.2, 0.9, 1.5], [0.6, 0.8, 1], [0.8, 0.6, 1], [0.3, 0.4, 0.5], [0.4, 0.3, 0.5], [0.15, 0.2, 0.25], [0.2, 0.15, 0.25], [1.2, 0.5, 1.3], [0.5, 1.2, 1.3]] as const), F = r.pick([5, 10, 15, 20, 25, 30, 40, 50]);
        const [way, P, Q] = r.pick([["up", 0, F], ["down", 0, -F], ["to the right", F, 0], ["to the left", -F, 0]] as const), T = x * Q - y * P, s = Math.sign(T), upright = P === 0, [arm, other] = upright ? [x, y] : [y, x];
        const thing = r.pick(["A flat board", "A metal plate", "A wooden disc", "A wooden sign"]);
        return either(r, {
          question: `${thing} is pinned at one point, so that it can turn. You push at a point ${n(x)} m to the right of the pin and ${n(y)} m above it, with ${F} N straight ${way}. What is the torque around the pin? Counterclockwise counts as plus.`,
          right: { value: T, why: `The line of the push passes ${n(arm)} m from the pin, and it turns the thing ${turns(T)}: ${s < 0 ? "−" : ""}${F} × ${n(arm)} = ${n(T)} N·m.` },
          wrong: [
            [-T, `The size is right. But a push ${way} at this place turns it ${turns(T)}, and that counts as ${s > 0 ? "plus" : "minus"}.`, "twist-sign", `${F} × ${n(arm)}, taken as ${turns(-T)}: ${n(-T)} N·m`],
            [s * F * other, `The ${n(other)} m lie along the push. Slide the place along its line, and the twist does not change. What counts is the distance across the push.`, "along-for-across", `${s < 0 ? "−" : ""}${F} × ${n(other)} = ${n(s * F * other)}`],
            [s * F * h, `${n(h)} m is the distance from the pin to the place. The line of the push passes closer, at ${n(arm)} m.`, "whole-slanted", `√(${n(x)}² + ${n(y)}²) = ${n(h)} m`, `${s < 0 ? "−" : ""}${F} × ${n(h)} = ${n(s * F * h)}`],
          ],
          typed: { unit: "N·m", hint: "Extend the push into a long line. How far from the pin does it pass, and which way does it turn the thing?" },
          solution: [`The push is ${upright ? "upright" : "level"}, so its line passes the pin ${n(arm)} m ${upright ? "to the right" : "above it"}. The other distance makes no difference.`, `The size is ${F} × ${n(arm)} = ${n(Math.abs(T))} N·m.`, `At a place to the right and above the pin, a push ${way} turns it ${turns(T)}. So the torque is ${n(T)} N·m.`],
          sense: `The rule x Q − y P says the same: ${n(x)} × ${inner(Q)} − ${n(y)} × ${inner(P)} = ${n(T)}.`,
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
          question: `A flat board is pinned ${pin}. A force acts at the point ${place(x, y)}. Its parts are ${force(P, Q)}. What is the torque around the pin? Counterclockwise counts as plus.`,
          right: { value: T, why: `${level === 3 ? `Measured from the pin the place is ${n(dx)} across and ${n(dy)} up. ` : ""}${n(dx)} × ${inner(Q)} − ${inner(dy)} × ${inner(P)} = ${n(dx * Q)} − ${inner(dy * P)} = ${n(T)} N·m.` },
          wrong: [
            ...(level === 3 ? [[x * Q - y * P, "You measured from the origin. But the board turns about the pin, so x and y must start there.", "other-point", `${n(x)} × ${inner(Q)} − ${inner(y)} × ${inner(P)} = ${n(x * Q - y * P)}`] as Draft["wrong"][number]] : []),
            [dx * Q + dy * P, "The two parts were added. A push up at the right and a push to the right at the top turn opposite ways, so one of them needs the minus.", "twist-sign", `${n(dx)} × ${inner(Q)} + ${inner(dy)} × ${inner(P)} = ${n(dx * Q + dy * P)}`],
            [dx * P - dy * Q, "You paired across with across and up with up. Such a pair points along the arm and turns nothing.", "along-for-across", `${n(dx)} × ${inner(P)} − ${inner(dy)} × ${inner(Q)} = ${n(dx * P - dy * Q)}`],
            [dx * Q, `That is the twist of the part ${Q > 0 ? "up" : "down"} alone. The part to the side twists as well.`, "one-part-only", `${n(dx)} × ${inner(Q)} = ${n(dx * Q)}`],
          ],
          typed: { unit: "N·m", hint: level === 3 ? "First measure the place from the pin. Then x Q − y P, with all signs." : "Right and up count as plus. Then x Q − y P, with all signs." },
          solution: [
            ...(level === 3 ? [`Measure from the pin: across ${n(x)} − ${inner(a)} = ${n(dx)} m, up ${n(y)} − ${inner(b)} = ${n(dy)} m.`] : []),
            `With right and up as plus, the force has the parts P = ${n(P)} N and Q = ${n(Q)} N.`,
            `The part ${Q > 0 ? "up" : "down"} twists with x Q = ${n(dx)} × ${inner(Q)} = ${n(dx * Q)} N·m.`,
            `For the part to the side y P = ${inner(dy)} × ${inner(P)} = ${n(dy * P)} N·m, and it is taken away.`,
            `Together ${n(dx * Q)} − ${inner(dy * P)} = ${n(T)} N·m.`,
          ],
          sense: `The number is ${T > 0 ? "above" : "below"} zero, so the board turns ${turns(T)}.`,
          proof: () => twistByWork(x, y, P, Q, a, b),
        });
      }
      const [p0, q0, h0] = r.pick(TRIPLES), k = r.pick([1, 2, 3, 5]), P = p0 * k * r.sign(), Q = q0 * k * r.sign(), size = h0 * k, x = r.int(1, 5), y = r.int(1, 5), T = x * Q - y * P, d = Math.abs(T) / size, far = Math.hypot(x, y);
      if (d < 0.3 || size > 60) return null;
      return either(r, {
        question: `A board is pinned at the origin. A rope is tied to it at the point ${place(x, y)}. The parts of its pull are ${force(P, Q)}. Extend the rope into an endless straight line. How close does this line pass to the pin?`,
        right: { value: d, why: `The torque is ${n(x)} × ${inner(Q)} − ${n(y)} × ${inner(P)} = ${n(T)} N·m, and the whole force is ${size} N. The lever arm is ${n(Math.abs(T))} / ${size} = ${n(d)} m.` },
        wrong: [
          [far, "That is the distance from the pin to the place where the rope is tied. Its line passes closer than that, unless the rope goes exactly across the arm.", "whole-slanted", `√(${x}² + ${y}²) = ${n(far)} m`],
          [Math.abs(T), "That is the torque in newton-meters. Divide it by the force, and the distance is left.", "stopped-early", `${n(x)} × ${inner(Q)} − ${n(y)} × ${inner(P)} = ${n(T)}`],
          [Math.abs(x * Q + y * P) / size, "The torque came out wrong: the second part needs a minus.", "twist-sign", `${n(x)} × ${inner(Q)} + ${n(y)} × ${inner(P)} = ${n(x * Q + y * P)}`, `${n(Math.abs(x * Q + y * P))} / ${size} = ${n(Math.abs(x * Q + y * P) / size)} m`],
        ],
        typed: { unit: "m", hint: "There are two ways to write one torque: x Q − y P, and the whole force times the lever arm." },
        solution: [`On the grid the torque is x Q − y P = ${n(x)} × ${inner(Q)} − ${n(y)} × ${inner(P)} = ${n(T)} N·m.`, `The two parts of the force stand at a right angle, so the whole force is √(${Math.abs(P)}² + ${Math.abs(Q)}²) = ${size} N.`, "The same torque is the whole force times the shortest distance from the pin to its line.", `So this distance is ${n(Math.abs(T))} / ${size} = ${n(d)} m.`],
        sense: `The rope is tied ${n(far)} m from the pin, and the line cannot pass farther away than that.`,
        // Another way: walk along the line and look for its closest point.
        proof: () => { let best = Infinity; for (let s = -15; s < 15; s += 0.004) best = Math.min(best, Math.hypot(x + (s * P) / size, y + (s * Q) / size)); return best; },
      });
    },
  },
  {
    id: "nothing-turns", name: "When nothing turns",
    spot: "Something stands still or is held still: a plank on supports, a wheelbarrow, a ladder. One of the forces is unknown.",
    teach: [
      "Ana and Ben carry a bag on a pole 3 m long. The bag weighs 300 N and hangs 1 m from Ana. How much does Ben hold? Try a tiny movement. Ana keeps her end where it is, and Ben lifts his by 3 cm. The bag is a third of the way along, so it rises 1 cm.",
      "Nothing is won for nothing. Ben's force × 3 cm must be the bag's 300 N × 1 cm. So Ben holds 100 N, and Ana holds the other 200 N. She is closer to the bag, and carries more.",
      "The rule of twists says just that. Around Ana's hands the bag twists with 300 × 1, and Ben twists back with his force × 3. If nothing turns, the two are equal. The farther away you hold something up, the less force you need.",
      "You may choose any point for this, since a thing at rest turns around none of them. So choose the point where a force acts that you do not know. Around that point it has no arm, and it drops out of the sum.",
    ],
    see: {
      demo: { plot: "leverangle" },
      guess: "A seesaw has 40 N pressing at 0.3 m. Set the graph to these numbers and read the torque straight across. Which force do you need at 0.6 m on the other side to hold it still? Guess, then set the distance to 0.6 m and look for it.",
      saw: "40 N at 0.3 m give 12 N·m, and so do 20 N at 0.6 m. Twice as far out, half the force is enough. Two such twists on the two sides cancel, and nothing turns.",
    },
    plan: [
      "Sketch the thing, and draw every force on it with its place. Its own weight acts at its middle.",
      "Choose a point for the twists, best where an unknown force acts.",
      "Measure every arm from that point, straight across to the line of the force.",
      "Set the twists one way equal to the twists the other way, and solve.",
      "Check with the forces: together they must also add up to zero.",
    ],
    say: {
      ask: "Two people carry a long table. A heavy box stands near one of them. Why does that one carry more?",
      points: ["Nothing turns, so the twists cancel around every point", "Around the hands of the near person, the box has a short arm", "The far person has a long arm and needs only a small force", "The near person carries all the rest"],
      model: "Take the hands of the person near the box as the pivot. The box has only a short arm there, so it twists a little. The other person is a whole table away and can cancel that with a small force. Both together must carry everything, so the near one has all the rest.",
    },
    step: "Standing still",
    before: { lesson: "conservation-of-energy", what: "how to find a force by asking what a tiny movement would cost" },
    make: (r, level): Made | null => {
      const [who, other] = r.some(PEOPLE, 2);
      if (level === 1) {
        const [story, ask, K, p, q] = r.pick([
          [(k: number, a: number, b: number) => `The load of a wheelbarrow weighs ${k} N, and its middle is ${n(a)} m behind the axle of the wheel. The handles are ${n(b)} m behind the axle.`, `How hard must ${who} lift them?`, r.pick([200, 300, 400, 500, 600]), r.pick([0.4, 0.5, 0.6]), r.pick([1.2, 1.4, 1.5])],
          [(k: number, a: number, b: number) => `The edge of a paving stone presses with ${n(k)} N on a crowbar, ${n(a)} m from the point where the bar turns. ${who} pushes on the long end, ${n(b)} m from that point.`, "Which push holds the stone up?", r.pick([800, 1000, 1200, 1500]), r.pick([0.06, 0.08, 0.1]), r.pick([0.8, 1, 1.2])],
          [(k: number, a: number, b: number) => `${who} squeezes a nutcracker with ${k} N, ${n(a)} m from its hinge. The nut lies ${n(b)} m from the hinge.`, "How hard does the cracker press on the nut?", r.pick([20, 25, 30, 40, 50]), r.pick([0.14, 0.15, 0.16]), r.pick([0.03, 0.04, 0.05])],
          [(k: number, a: number, b: number) => `On a seesaw a sack that weighs ${k} N lies ${n(a)} m from the middle. ${who} pushes down on the other side, ${n(b)} m from the middle.`, "Which push keeps the seesaw level?", r.pick([150, 200, 250, 300]), r.pick([1, 1.2, 1.5, 1.8]), r.pick([0.8, 2, 2.2, 2.5])],
          [(k: number, a: number, b: number) => `A fish pulls straight down with ${k} N on the tip of a fishing rod that is held level, ${n(a)} m from the lower hand of ${who}. The upper hand holds the rod up, ${n(b)} m from the lower one.`, "How hard must the upper hand push? Leave out the weight of the rod.", r.pick([10, 15, 20, 30]), r.pick([2, 2.5, 3]), r.pick([0.4, 0.5, 0.6])],
        ] as const);
        const ans = (K * p) / q;
        return either(r, {
          question: `${story(K, p, q)} ${ask}`,
          right: { value: ans, why: `The twists must match: ${n(K)} × ${n(p)} = ${n(K * p)} N·m, and ${n(K * p)} / ${n(q)} = ${n(ans)} N.` },
          wrong: [
            [K, "The twists must be equal, not the forces. The two act at different distances.", "no-distance", `The same force on both: ${n(K)} N`],
            [(K * q) / p, `The distances changed places. ${q > p ? "The longer arm needs less force" : "The shorter arm has the larger force"}, not ${q > p ? "more" : "the smaller one"}.`, "upside-down", `${n(K)} × ${n(q)} / ${n(p)} = ${n((K * q) / p)} N`],
            [K * p, `That is the twist, in newton-meters. Which force makes this twist at ${n(q)} m?`, "stopped-early", `${n(K)} × ${n(p)} = ${n(K * p)}`],
          ],
          typed: { unit: "N", hint: "Force × distance from the turning point must be the same for both." },
          solution: ["Nothing turns, so the two twists around the turning point cancel.", `The one twist is ${n(K)} × ${n(p)} = ${n(K * p)} N·m.`, `The other one is the unknown force × ${n(q)}. So the force is ${n(K * p)} / ${n(q)} = ${n(ans)} N.`],
          sense: `The arm is ${n(q > p ? q / p : p / q, 2)} times ${q > p ? "as long, so the force is as many times smaller" : "shorter, so the force is as many times larger"}.`,
          proof: () => solve((f) => twistByWork(q, 0, 0, f) - twistByWork(p, 0, 0, K), 0, 1e5),
        });
      }
      if (level === 2) {
        const [story, L, d, W, sides] = r.pick([
          [(l: number, a: number, w: number) => `A light plank ${l} m long rests on a support at each end. ${who} weighs ${w} N and stands ${n(a)} m from the left end.`, r.pick([3, 4, 5, 6]), r.pick([0.5, 1, 1.2, 1.5, 2]), r.pick([400, 500, 600, 700, 800]), ["the left support", "the right support"]],
          [(l: number, a: number, w: number) => `${who} and ${other} carry a bag that weighs ${w} N on a light pole, one at each end. The pole is ${n(l)} m long, and the bag hangs ${n(a)} m from ${who}.`, r.pick([2, 2.5, 3]), r.pick([0.4, 0.5, 0.6, 0.8]), r.pick([150, 200, 250, 300, 400]), [who, other]],
          [(l: number, a: number, w: number) => `A truck that weighs ${n(w)} N stands on a bridge ${l} m long, which rests on its two ends. The middle of the truck is ${n(a)} m from the west end. Forget the weight of the bridge.`, r.pick([20, 25, 30, 40]), r.pick([4, 5, 6, 8]), r.pick([60000, 80000, 90000, 120000]), ["the west end", "the east end"]],
        ] as const);
        if (Math.abs(d / L - 0.5) < 0.06) return null;
        const near = r.chance(0.35), arm = near ? L - d : d, ans = (W * arm) / L, [mine, far] = near ? [sides[0], sides[1]] : [sides[1], sides[0]], person = far === who || far === other, pivot = person ? `the hands of ${far}` : far, there = person ? `${far} carries` : "is carried there";
        return either(r, {
          question: `${story(L, d, W)} How much does ${mine} carry?`,
          right: { value: ans, why: `Around ${pivot} the load twists with ${n(W)} × ${n(arm)} = ${full(W * arm)} N·m. The arm on the other side is ${n(L)} m: ${full(W * arm)} / ${n(L)} = ${n(ans)} N.` },
          wrong: [
            [W / 2, `That would be right in the exact middle. Here the load is closer to ${sides[d < L / 2 ? 0 : 1]}.`, "equal-shares", `${n(W)} / 2 = ${n(W / 2)} N`],
            [W - ans, `You measured the load from ${mine}. The force you want has no arm there and drops out. What you get is the load on ${far}.`, "other-point", `${n(W)} × ${n(L - arm)} / ${n(L)} = ${n(W - ans)} N`],
            [W * arm, "That is a twist, in newton-meters. Divide it by the arm of the force you want.", "stopped-early", `${n(W)} × ${n(arm)} = ${full(W * arm)}`],
          ],
          typed: { unit: "N", hint: `Take the twists around ${pivot}. Then you do not need to know what ${there}.` },
          solution: [`Choose ${pivot} as the point for the twists. Whatever ${there}, it has no arm and drops out.`, `The load is ${n(arm)} m away and twists with ${n(W)} × ${n(arm)} = ${full(W * arm)} N·m.`, `The force you want is ${n(L)} m away and must twist back just as much: ${full(W * arm)} / ${n(L)} = ${n(ans)} N.`],
          sense: `The other one carries ${minus(W, ans)} N. The nearer one has more, as it should.`,
          // Another way: lift the one end a little and see how far the load rises.
          proof: () => W * slope((h) => arm * Math.sin(Math.asin(h / L)), 0),
        });
      }
      if (r.chance(0.45)) {
        const L = r.pick([3, 3.5, 4, 4.5, 4.8]), a = r.pick([1, 1.2, 1.5, 1.6, 2]), W = r.pick([400, 450, 500, 600, 700, 750]), bolt = r.chance(0.6), out = L - a, ans = (W * (bolt ? out : L)) / a, rest = (W * (bolt ? L : out)) / a;
        return either(r, {
          question: `A diving board is ${n(L)} m long. Its back end is bolted down, and it rests on a support ${n(a)} m in front of the bolt. ${who} weighs ${W} N and stands at the front end. How hard ${bolt ? "does the bolt pull the board down" : "does the support push up"}? Leave out the weight of the board.`,
          right: { value: ans, why: `Around the ${bolt ? "support" : "bolt"} ${who} twists with ${W} × ${n(bolt ? out : L)} = ${n(ans * a)} N·m. The ${bolt ? "bolt" : "support"} is ${n(a)} m away and needs ${n(ans * a)} / ${n(a)} = ${n(ans)} N.` },
          wrong: [
            [rest, `You measured from the ${bolt ? "bolt" : "support"}, where the force you want acts. That gives the force of the ${bolt ? "support" : "bolt"}.`, "other-point", `${W} × ${n(bolt ? L : out)} / ${n(a)} = ${n(rest)} N`],
            [W, "The twists must cancel, not only the forces. The two arms are not equally long.", "no-distance", `The same as the weight: ${W} N`],
            [(W * a) / (bolt ? out : L), "The two arms changed places. The short arm needs the large force.", "upside-down", `${W} × ${n(a)} / ${n(bolt ? out : L)} = ${n((W * a) / (bolt ? out : L))} N`],
            [W / 2, "The two do not share the weight. One pushes up and the other pulls down.", "equal-shares", `${W} / 2 = ${n(W / 2)} N`],
          ],
          typed: { unit: "N", hint: `Which point makes the force of the ${bolt ? "support" : "bolt"} drop out?` },
          solution: [`Take the twists around the ${bolt ? "support" : "bolt"}. Its own force has no arm there.`, `${who} stands ${bolt ? `${n(L)} − ${n(a)} = ${n(out)}` : n(L)} m from that point and twists with ${W} × ${n(bolt ? out : L)} = ${n(ans * a)} N·m.`, `The ${bolt ? "bolt" : "support"} is ${n(a)} m from it and must twist back just as much.`, `So its force is ${n(ans * a)} / ${n(a)} = ${n(ans)} N.`],
          sense: `Up and down it fits as well. The support pushes up with ${n(bolt ? rest : ans)} N, and that is the ${W} N of ${who} plus the ${n(bolt ? ans : rest)} N of the bolt.`,
          // Another way: take the twists around the front end, with the support pushing up as hard as weight and bolt together.
          proof: () => solve((x) => (bolt ? (W + x) * out - x * L : x * out - (x - W) * L), 0, 1e5),
        });
      }
      const [b, h] = r.pick([[1, 3], [1, 4], [1.2, 4], [1.2, 4.8], [1.5, 4], [1.5, 5], [1.5, 3.6], [2, 4.8]] as const), Wl = r.pick([80, 100, 120, 150, 160, 200]), W = r.pick([500, 550, 600, 700, 750, 800]), [part, s] = r.pick([["a quarter", 0.25], ["halfway", 0.5], ["three quarters", 0.75]] as const);
      const twist = (Wl * b) / 2 + W * s * b, H = twist / h;
      return either(r, {
        question: `A ladder leans against a very smooth wall, which can only push straight out. The foot stands ${n(b)} m from the wall, and the top touches it ${n(h)} m up. The ladder weighs ${Wl} N. ${who} weighs ${W} N and stands ${part === "halfway" ? "halfway" : `${part} of the way`} up. How hard does the wall push on the ladder?`,
        right: { value: H, why: `Around the foot the weights twist with ${Wl} × ${n(b / 2)} + ${W} × ${n(s * b)} = ${n(twist)} N·m. The wall pushes ${n(h)} m above the foot, so ${n(twist)} / ${n(h)} = ${n(H)} N.` },
        wrong: [
          [(W * s * b) / h, `The ladder has weight too. It acts at the middle of the ladder, ${n(b / 2)} m from the foot.`, "one-part-only", `${W} × ${n(s * b)} = ${n(W * s * b)} N·m`, `${n(W * s * b)} / ${n(h)} = ${n((W * s * b) / h)} N`],
          [twist / b, `The wall pushes to the side, so its arm is the height, ${n(h)} m, not the ${n(b)} m along the ground.`, "along-for-across", `${n(twist)} / ${n(b)} = ${n(twist / b)} N`],
          [((Wl + W) * b) / h, `You let both weights act at the wall, ${n(b)} m from the foot. The middle of the ladder is only ${n(b / 2)} m away, and ${who} ${n(s * b)} m.`, "other-point", `${n(Wl + W)} × ${n(b)} / ${n(h)} = ${n(((Wl + W) * b) / h)} N`],
          [twist, `That is the twist of the weights, in newton-meters. The wall works against it ${n(h)} m up.`, "stopped-early", `${Wl} × ${n(b / 2)} + ${W} × ${n(s * b)} = ${n(twist)}`],
        ],
        typed: { unit: "N", hint: "Take the twists around the foot. The weights pull down, so their arms lie along the ground. The wall pushes to the side, so its arm is a height." },
        solution: ["Take the twists around the foot of the ladder. Whatever the ground does there has no arm.", `The ladder's weight acts at its middle, ${n(b / 2)} m from the foot along the ground: ${Wl} × ${n(b / 2)} = ${n((Wl * b) / 2)} N·m.`, `${who} is ${n(s)} × ${n(b)} = ${n(s * b)} m from the foot along the ground: ${W} × ${n(s * b)} = ${n(W * s * b)} N·m.`, `The push of the wall is level and passes ${n(h)} m above the foot. It twists back with the push × ${n(h)}.`, `So the push is (${n((Wl * b) / 2)} + ${n(W * s * b)}) / ${n(h)} = ${n(H)} N.`],
        sense: `The ground must push the foot toward the wall just as hard, by friction. The higher ${who} climbs, the harder that gets, and that is when ladders slip.`,
        // Another way: let the foot slide out a little. The work of the sinking weights must match that of the friction, which is as large as the push of the wall.
        proof: () => { const length = Math.hypot(b, h), top = (x: number) => Math.sqrt(length ** 2 - x ** 2); return -slope((x) => (Wl / 2 + W * s) * top(x), b); },
      });
    },
  },
  {
    id: "fly-past", name: "Angular momentum without a circle",
    spot: "Something moves past a point, or around a center that only pulls it inward: a car on a road, a comet, a satellite.",
    teach: [
      "Sit on a chair that swivels easily. A friend throws you a ball, straight and without any spin. If it comes right at your chest, you do not turn. If you catch it with your arm stretched out to the side, you begin to turn. Where did the turning come from? The ball brought it along, though it flew in a straight line.",
      "How much it brings is its momentum times the distance by which its line misses you. A 0.5 kg ball at 10 m/s, caught 0.8 m to the side, brings 0.5 × 10 × 0.8 = 4 kg·m²/s.",
      "While it flies toward you, the ball gets closer. But more and more of its speed then counts as sideways, and less as coming nearer. The two changes cancel, and the angular momentum is the same all the way.",
      "Now let something pull on it, but only toward the center, as the Sun pulls on a comet. Such a pull has no arm, so it cannot change the angular momentum. Distance × sideways speed stays the same. Half as far away, the sideways speed is twice as great.",
    ],
    see: {
      demo: { module: "orbit", params: { speed: 36, distance: 1, starMass: 1 }, sliders: ["speed"] },
      guess: "This planet starts 1 AU from the Sun at 36 km/s, more than a circle needs. It climbs to about 2.7 AU before it turns back. How fast will it be out there? Work it out first, then run it and read the speed at the farthest point.",
      saw: "It moves at about 13.3 km/s there. Multiply at both ends: 1 × 36 = 36, and 2.71 × 13.3 = 36. The Sun slowed it down all the way out, but it could not change this product.",
    },
    plan: [
      "Choose the point you measure around, and draw the line of motion.",
      "Take the shortest distance from the point to that line, or the distance times the sideways part of the speed.",
      "Angular momentum = mass × speed × that distance.",
      "If the only pull points at the center, set distance × sideways speed equal at two places. At the nearest and the farthest point all of the speed is sideways.",
    ],
    say: {
      ask: "A comet is pulled by the Sun all the time. Why does its angular momentum stay the same?",
      points: ["Only a twist can change angular momentum", "The Sun's pull points straight at the Sun", "Measured around the Sun such a pull has no lever arm", "So the comet speeds up when it comes closer, and distance × sideways speed stays"],
      model: "The pull does change its speed and its direction. But only a twist around the Sun could change the angular momentum, and a pull that points straight at the Sun has no arm around it. So distance times sideways speed must stay the same. When the comet comes closer, it has to go faster.",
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
          ["A stone", "is whirled around on a string", r.pick([0.1, 0.2, 0.3, 0.5]), r.pick([4, 5, 6, 8]), r.pick([0.6, 0.8, 1.2])], ["A child", "sits on a carousel that turns steadily", r.pick([20, 25, 30, 40]), r.pick([1.5, 2, 2.5, 3]), r.pick([3, 4, 5])], ["The ball of a hammer thrower", "is swung around on its wire", r.pick([4, 7.26]), r.pick([15, 20, 25]), r.pick([1.7, 1.8, 2])],
        ] as const);
        const L = m * v * d;
        if (line && r.chance(0.35)) return either(r, {
          question: `${thing} with a mass of ${n(m)} kg ${moves} past you along a straight line at a steady ${v} m/s. Measured around the spot where you stand, the angular momentum is ${n(L)} ${L_UNIT}. How far from you does the line of motion pass?`,
          right: { value: d, why: `The momentum is ${n(m)} × ${v} = ${n(m * v)} kg·m/s, and ${n(L)} / ${n(m * v)} = ${n(d)} m.` },
          wrong: [
            [L / m, `You divided by the mass alone. The momentum is mass × speed.`, "one-part-only", `${n(L)} / ${n(m)} = ${n(L / m)}`],
            [L / v, "You divided by the speed alone. The mass belongs to the momentum too.", "one-part-only", `${n(L)} / ${v} = ${n(L / v)}`],
            [(m * v) / L, "You divided the wrong way around. More angular momentum from the same momentum means a longer distance.", "upside-down", `${n(m * v)} / ${n(L)} = ${n((m * v) / L)}`],
          ],
          typed: { unit: "m", hint: "Angular momentum = momentum × the shortest distance to the line of motion." },
          solution: [`The momentum is ${n(m)} × ${v} = ${n(m * v)} kg·m/s.`, `Angular momentum is this × the shortest distance to the line. So the distance is ${n(L)} / ${n(m * v)} = ${n(d)} m.`],
          sense: "The same momentum on a line twice as far away would have twice the angular momentum around you.",
          proof: () => solve((q) => 2 * m * swept(q, v) - L, 0.01, 1000),
        });
        return either(r, {
          question: line ? `${thing} with a mass of ${n(m)} kg ${moves} past you along a straight line at a steady ${v} m/s. The line passes ${d} m from the spot where you stand. How large is the angular momentum, measured around that spot?` : `${thing} ${moves}. The mass is ${n(m)} kg, the speed ${n(v)} m/s, and the radius of the circle ${n(d)} m. How large is the angular momentum around the center?`,
          right: { value: L, why: `Mass × speed × distance to the line of motion: ${n(m)} × ${n(v)} × ${n(d)} = ${n(L)} ${L_UNIT}.` },
          wrong: [
            ...(line ? [[0, "It needs no circle. Momentum that passes you at a distance counts.", "only-in-circles", "A straight line, so no angular momentum: 0"] as Draft["wrong"][number]] : []),
            [m * v, "That is the momentum. Around a point its distance counts too.", "no-distance", `${n(m)} × ${n(v)} = ${n(m * v)}`],
            [(m * v) / d, line ? "You divided by the distance. The farther to the side it passes, the more it can twist." : "You divided by the distance. On a longer string the same momentum has the longer arm, so it counts more.", "upside-down", `${n(m)} × ${n(v)} / ${n(d)} = ${n((m * v) / d)}`],
            [m * v * d * d, "The distance counts only once here. It is squared in the moment of inertia, together with ω and not with the speed.", "wrong-power", `${n(m)} × ${n(v)} × ${n(d)}² = ${n(m * v * d * d)}`],
          ],
          typed: { unit: L_UNIT, hint: "Momentum times the shortest distance from your point to the line of motion." },
          solution: [`The momentum is ${n(m)} × ${n(v)} = ${n(m * v)} kg·m/s.`, line ? `The line of motion passes you at ${d} m. That is its lever arm.` : `On a circle all of the motion is sideways, so the lever arm is the radius, ${n(d)} m.`, `Angular momentum: ${n(m * v)} × ${n(d)} = ${n(L)} ${L_UNIT}.`],
          sense: line ? "It is the same before it reaches you and after it has passed, since no twist acts on it." : "Nothing twists it around the center, so it stays the same all the way around.",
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
            question: `${capital(an(m))} kg ${thing} along a straight road at ${v} m/s. Right now it is ${far} m away from you in a straight line. When it passes you, it will be only ${d} m away. How large is its angular momentum right now, measured around you?`,
            right: { value: m * v * d, why: `Its line of motion passes you at ${d} m, now as later: ${n(m)} × ${v} × ${d} = ${n(m * v * d)} ${L_UNIT}.` },
            wrong: [
              [m * v * far, `At ${far} m a part of its speed points toward you, and only the sideways part counts. Take the shortest distance to its line.`, "whole-slanted", `${n(m)} × ${v} × ${far} = ${n(m * v * far)}`],
              [0, "It needs no circle. The road misses you by some meters, and that is enough.", "only-in-circles", "A straight road, so no angular momentum: 0"],
              [m * v, "That is the momentum. The distance to its line is still missing.", "no-distance", `${n(m)} × ${v} = ${n(m * v)}`],
            ],
            typed: { unit: L_UNIT, hint: "How far from you does its line of motion pass?" },
            solution: [`The momentum is ${n(m)} × ${v} = ${n(m * v)} kg·m/s.`, `Its lever arm is the shortest distance from you to the line of motion. That is where the road comes closest, ${d} m.`, `So the angular momentum is ${n(m * v)} × ${d} = ${n(m * v * d)} ${L_UNIT}, now and at every other moment.`],
            sense: `The other way gives the same. Of the ${v} m/s the share ${d}/${far} is sideways right now, and that part acts at ${far} m.`,
            proof: () => { const x = Math.sqrt(far * far - d * d); return m * far * v * Math.sin(Math.atan2(d, x)); },
          });
        }
        const sun = r.chance(0.7), near = sun ? r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2]) : r.pick([6600, 6800, 7000, 7500, 8000]), far = sun ? r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]) : r.pick([12000, 16000, 20000, 30000, 42000]);
        const v = round(Math.sqrt((2 * (sun ? 887 : 398600) * far) / (near * (near + far))), 2), w = (v * near) / far, back = r.chance(0.3), unit = sun ? "AU" : "km", thing = sun ? r.pick(near >= 0.5 && far <= 5 ? ["A comet", "An asteroid", "A space probe"] : ["A comet"]) : r.pick(["A satellite", "A spent rocket stage"]), center = sun ? "the Sun" : "the center of the Earth";
        // Either the speed at the far end is asked, or the one at the near end.
        const [d1, v1, d2, v2] = back ? [far, round(w, 3), near, (round(w, 3) * far) / near] : [near, v, far, w];
        return either(r, {
          question: `${thing} is ${n(d1)} ${unit} from ${center} at the ${back ? "farthest" : "nearest"} point of its orbit, and moves there at ${n(v1)} km/s. At the ${back ? "nearest" : "farthest"} point it is ${n(d2)} ${unit} away. How fast does it move there?`,
          right: { value: v2, why: `At both ends all of the motion is sideways, so distance × speed is the same: ${n(d1)} × ${n(v1)} / ${n(d2)} = ${n(v2)} km/s.` },
          wrong: [
            [v1, `The pull points at ${sun ? "the Sun" : "the Earth"} and cannot twist, but it does change the speed. What stays is distance × speed.`, "wrong-thing-stays", `The speed stays: ${n(v1)} km/s`],
            [(v1 * d2) / d1, "The distances changed places. Close in it must be fast, and far out slow.", "upside-down", `${n(v1)} × ${n(d2)} / ${n(d1)} = ${n((v1 * d2) / d1)} km/s`],
            [v1 * Math.sqrt(d1 / d2), "The root belongs to another rule: how planets on different circles compare. Here one and the same thing moves from one distance to another.", "wrong-power", `${n(v1)} × √(${n(d1)} / ${n(d2)}) = ${n(v1 * Math.sqrt(d1 / d2))} km/s`],
            [v1 * (d1 / d2) ** 2, "The pull goes with the square of the distance. The speed at the two ends does not.", "wrong-power", `${n(v1)} × (${n(d1)} / ${n(d2)})² = ${n(v1 * (d1 / d2) ** 2)} km/s`],
          ],
          typed: { unit: "km/s", hint: "The pull has no arm around the center. So which product is the same at both ends?" },
          solution: ["The pull always points at the center, so it gives no torque around it, and the angular momentum stays the same.", "At the nearest and at the farthest point the motion is square to the line to the center. All of the speed counts there.", `So distance × speed is the same at both: ${n(d1)} × ${n(v1)} = ${n(d1 * v1)}.`, `At the other end the speed is ${n(d1 * v1)} / ${n(d2)} = ${n(v2)} km/s.`],
          sense: `It is ${n(far / near)} times ${back ? "closer in there, so it must be that many times faster" : "farther out there, so it must be that many times slower"}. The mass cancels.`,
          proof: () => speedAtOtherEnd(d1, d2, v1),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const R = 6400, h1 = r.pick([200, 300, 400, 500, 600, 800, 1000]), h2 = r.pick([5000, 8000, 10000, 15000, 20000, 30000]), near = R + h1, far = R + h2, v = round(Math.sqrt((2 * 398600 * far) / (near * (near + far))), 3), w = (v * near) / far;
        return either(r, {
          question: `A satellite passes ${n(h1)} km above the ground at its lowest point, at ${n(v)} km/s. At its highest point it is ${n(h2)} km above the ground. How fast is it there? The radius of the Earth is ${n(R)} km.`,
          right: { value: w, why: `The distances count from the center of the Earth: ${n(near)} km and ${n(far)} km. So the speed is ${n(v)} × ${n(near)} / ${n(far)} = ${n(w)} km/s.` },
          wrong: [
            [(v * h1) / h2, "You used the heights above the ground. The pull points at the center of the Earth, so the distances must begin there.", "other-point", `${n(v)} × ${n(h1)} / ${n(h2)} = ${n((v * h1) / h2)} km/s`],
            [v, "Gravity slows it down on the way up. Distance × speed is what stays the same.", "wrong-thing-stays", `The speed stays: ${n(v)} km/s`],
            [(v * far) / near, "The distances changed places. High up it must be slower.", "upside-down", `${n(v)} × ${n(far)} / ${n(near)} = ${n((v * far) / near)} km/s`],
          ],
          typed: { unit: "km/s", hint: "Around which point does the pull have no twist? Measure both distances from there." },
          solution: ["The pull points at the center of the Earth, so the angular momentum around the center stays the same.", `From the center the distances are ${n(R)} + ${n(h1)} = ${n(near)} km and ${n(R)} + ${n(h2)} = ${n(far)} km.`, "At the lowest and the highest point all of the motion is sideways, so distance × speed is equal at the two.", `The speed at the top is ${n(near)} × ${n(v)} / ${n(far)} = ${n(w)} km/s.`],
          sense: `The distance grows by the factor ${n(far / near)}, so the speed shrinks by that factor. The height grew ${n(h2 / h1, 2)} times, but that is not what counts.`,
          proof: () => speedAtOtherEnd(near, far, v),
        });
      }
      if (kind === 1) {
        const near = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]), far = r.pick([3, 5, 8, 10, 15, 20]), d = r.pick([1, 1.5, 2, 2.5]), V = round(Math.sqrt((2 * 887 * far) / (near * (near + far))), 3), v = round(Math.sqrt(887 * (2 / d - 2 / (near + far))), 3);
        const q = Math.round((Math.asin((near * V) / (d * v)) * 180) / Math.PI), ans = (d * v * Math.sin(rad(q))) / V;
        if (Math.abs(ans / near - 1) > 0.003) return null;
        const side = v * Math.sin(rad(q)), product = fit(d * side, (x) => [x / V]), across = fit(side, (x) => [d * x]);
        return either(r, {
          question: `A comet falls in toward the Sun. At a distance of ${n(d)} AU it moves at ${n(v)} km/s, and its path makes an angle of ${q} degrees with the line to the Sun. At its nearest point it will move at ${n(V)} km/s. How close to the Sun does it come?`,
          right: { value: ans, why: `Only the sideways part counts: ${n(d)} × ${n(v)} × sin ${q}° = ${product}. At the nearest point all of the ${n(V)} km/s is sideways: ${product} / ${n(V)} = ${n(ans)} AU.` },
          wrong: [
            [(d * v) / V, `Out there a part of the motion points toward the Sun. Only the part square to the line to the Sun counts.`, "whole-slanted", `${n(d)} × ${n(v)} / ${n(V)} = ${n((d * v) / V)} AU`],
            [(d * v * Math.cos(rad(q))) / V, "The cosine gives the part of the speed along the line to the Sun. That part has no arm.", "along-for-across", `${n(d)} × ${n(v)} × cos ${q}° / ${n(V)} = ${n((d * v * Math.cos(rad(q))) / V)} AU`],
            [(d * V) / (v * Math.sin(rad(q))), "The speeds changed places. Where it is faster, it must be closer.", "upside-down", `${n(d)} × ${n(V)} / (${n(v)} × sin ${q}°) = ${n((d * V) / (v * Math.sin(rad(q))))} AU`],
          ],
          typed: { unit: "AU", hint: "Distance × sideways speed stays the same. How much of its speed is sideways out there, and how much at the nearest point?" },
          solution: ["The Sun's pull has no arm around the Sun, so distance × sideways speed stays the same.", `At ${n(d)} AU the sideways part of the speed is ${n(v)} × sin ${q}° = ${across} km/s.`, `The product is ${n(d)} × ${across} = ${product}.`, `At the nearest point it is neither coming closer nor going away, so all of the speed is sideways: the distance is ${product} / ${n(V)} = ${n(ans)} AU.`],
          sense: `It is less than ${n(d)} AU, as it must be, and the speed has grown on the way in.`,
          // Another way: follow the comet in small steps under the Sun's gravity and see where it turns.
          proof: () => { const s = rad(q), b = moving({ x: d, vx: -v * Math.cos(s), vy: v * Math.sin(s) }, (c) => { const r3 = Math.hypot(c.x, c.y) ** 3; return [(-887 * c.x) / r3, (-887 * c.y) / r3]; }, (c) => c.x * c.vx + c.y * c.vy >= 0, (0.003 * near) / V); return Math.hypot(b.x, b.y); },
        });
      }
      const [thing, place, masses] = r.pick([["stone", "a bridge", [0.5, 1, 2, 3]], ["flowerpot", "a high balcony", [1, 2, 3, 5]], ["melon", "a tall tower", [1, 2, 3, 4]], ["bag of flour", "a high window", [0.5, 1, 2]]] as const), m = r.pick(masses), d = r.pick([2, 3, 4, 5, 6, 8]), t = r.pick([0.5, 1, 1.2, 1.5, 2]), L = m * g * t * d;
      return either(r, {
        question: `${capital(an(m))} kg ${thing} is dropped from ${place} and falls straight down. You stand ${d} m to the side of its line of fall. How large is its angular momentum around the spot where you stand after ${many(t, "second")}, while it is still in the air? Leave the air out.`,
        right: { value: L, why: `Its weight twists around you with ${n(m)} × 9.8 × ${d} = ${n(m * g * d)} N·m, all the time. In ${many(t, "second")} that makes ${n(L)} ${L_UNIT}.` },
        wrong: [
          [0, "It falls straight down, that is true. But its line misses you, and momentum that misses you counts.", "only-in-circles", "No circle, so no angular momentum: 0"],
          [m * g * t, "That is its momentum. The distance to its line of fall is still missing.", "no-distance", `${n(m)} × 9.8 × ${n(t)} = ${n(m * g * t)}`],
          [m * g * d, "That is the torque of its weight around you. The torque says how much angular momentum is added in each second.", "stopped-early", `${n(m)} × 9.8 × ${d} = ${n(m * g * d)}`],
        ],
        typed: { unit: L_UNIT, hint: "Which torque does its weight have around you? And what does a torque do in every second?" },
        solution: [`Its weight, ${n(m)} × 9.8 = ${n(m * g)} N, acts along a line that passes you at ${d} m. The torque around you is ${n(m * g * d)} N·m.`, "Torque is the rate at which angular momentum changes. It starts from zero, and the torque stays the same during the fall.", `After ${many(t, "second")} it is ${n(m * g * d)} × ${n(t)} = ${n(L)} ${L_UNIT}.`, `The other way: it falls at 9.8 × ${n(t)} = ${n(g * t)} m/s, and mass × speed × distance is ${n(m)} × ${n(g * t)} × ${d} = ${n(L)}.`],
        sense: "Stand right under it, and the distance is zero. Then it has no angular momentum around you, though that is the worse place to be.",
        proof: () => { const b = moving({ x: d, y: 30 }, () => [0, -g], (q) => q.t > t - 0.0005, 0.001); return Math.abs(m * (b.x * b.vy - b.y * b.vx)); },
      });
    },
  },
  {
    id: "turning-twins", name: "Newton's law for turning",
    spot: "A torque acts on a wheel or another stiff thing, and you know its moment of inertia. How quickly does it speed up, what work is done and with what power, how much energy does it hold?",
    teach: [
      "Turn a bicycle upside down and push along the tire with 2 N. The rim is 0.3 m from the axle, so the torque is 0.6 N·m. Say the wheel has a moment of inertia of 0.1 kg·m². Then it gains 0.6 / 0.1 = 6 radians per second in every second. After 2 seconds it turns at 12 radians per second, about two turns a second.",
      "That is F = m a in other words. Push becomes torque, mass becomes moment of inertia, acceleration becomes the gain in turning speed each second. All you know about straight motion carries over like this.",
      "The energy as well: ½ m v² becomes ½ I ω². Here that is ½ × 0.1 × 12² = 7.2 J. Did your hand supply so much? In the 2 seconds the wheel turned through ½ × 6 × 2² = 12 radians. Work is torque × angle: 0.6 × 12 = 7.2 J. It fits.",
      "One thing is new. The moment of inertia is not only about how much mass there is, but about where it is. Each kilogram counts with the square of its distance from the axle.",
    ],
    see: {
      demo: { plot: "axisinertia" },
      guess: "A stick of 3 kg, 1.2 m long, turns about an axis at its middle, and then about one at its end, 0.6 m away. The same torque acts both times. How many times longer does it take around the end to reach the same turning speed? Guess, then read the two moments of inertia.",
      saw: "Around the middle it is 0.36 kg·m² and around the end 1.44 kg·m², four times as much. So the same twist gives a quarter of the acceleration and needs four times as long. The mass is the same. It only lies farther from the axis.",
    },
    plan: [
      "Find the torque: force × distance from the axle, for each force.",
      "Find the moment of inertia. For separate weights add up m r².",
      "α = torque / I says how much turning speed is gained each second.",
      "From there go on as in straight motion: ω = α t, angle = ½ α t², work = torque × angle, power = torque × ω, energy = ½ I ω².",
      "Keep ω in radians per second all the way.",
    ],
    say: {
      ask: "Two wheels have the same mass. Why can one of them be much harder to spin up than the other?",
      points: ["What counts is where the mass is", "Far from the axle it has to move faster at the same turning speed", "It also has the longer arm, so speeding it up takes more twist", "So the distance counts squared"],
      model: "Because it matters where the mass sits. If most of it is in the rim, it has to move fast even when the wheel turns slowly, and it also resists with a long arm. Both make it harder, so the distance counts squared. In a wheel with its mass near the hub the same kilograms hardly have to move.",
    },
    step: "Every law has a twin",
    before: { lesson: "newtons-laws", what: "how the total force decides the acceleration, F = m a" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const [thing, inertias, torques, most] = r.pick([["grindstone", [0.5, 1, 1.5, 2, 2.5], [2, 3, 4, 5, 6, 8], 20], ["potter's wheel", [0.8, 1, 1.5, 2], [1, 2, 3, 4], 20], ["playground roundabout", [200, 250, 300, 400, 500], [40, 60, 80, 100, 120, 150], 3], ["bicycle wheel", [0.08, 0.1, 0.12], [0.3, 0.4, 0.5, 0.6], 40], ["ship's propeller", [500, 800, 1000], [1000, 1500, 2000], 15]] as const);
        const I = r.pick(inertias), T = r.pick(torques), t = r.pick([2, 3, 4, 5, 6, 8, 10]), al = T / I, w = al * t;
        // Only numbers that end by themselves, so that every line comes out exactly.
        if (w < 0.8 || w > most || Math.abs(al - round(al)) > 1e-9) return null;
        if (r.chance(0.6)) return either(r, {
          question: `A ${thing} has a moment of inertia of ${n(I)} kg·m² and is at rest. A steady torque of ${n(T)} N·m acts on it. How fast does it turn after ${t} seconds?`,
          right: { value: w, why: `α = ${n(T)} / ${n(I)} = ${n(al)}, gained every second. After ${t} seconds that is ${rate(w)}.` },
          wrong: [
            [al, `That is how much it gains in one second. It has ${t} of them.`, "stopped-early", `${n(T)} / ${n(I)} = ${n(al)}`],
            [T * t, "The moment of inertia is missing. Something that is harder to turn must gain speed more slowly.", "one-part-only", `${n(T)} × ${t} = ${n(T * t)}`],
            [(I / T) * t, "You divided the wrong way around. More torque must give more turning speed.", "upside-down", `${n(I)} / ${n(T)} × ${t} = ${n((I / T) * t)}`],
          ],
          typed: { unit: RATE, hint: "Torque = I α tells how much turning speed is gained in each second." },
          solution: [`Torque = I α, the twin of F = m a. So α = ${n(T)} / ${n(I)} = ${rate(al)}, gained in every second.`, `It starts from rest, so after ${t} seconds ω = ${n(al)} × ${t} = ${rate(w)}.`],
          sense: `That is ${spin(w / TURN, 2)}.`,
          proof: () => spinUp(al, t).w,
        });
        return either(r, {
          question: `A ${thing} has a moment of inertia of ${n(I)} kg·m² and is at rest. After ${t} seconds it should turn at ${rate(w)}. Which steady torque does that take?`,
          right: { value: T, why: `It must gain ${n(w)} / ${t} = ${rate(al)} every second, and torque = I α = ${n(I)} × ${n(al)} = ${n(T)} N·m.` },
          wrong: [
            [I * w, `That torque would do it in one second. There are ${t} seconds for it.`, "stopped-early", `${n(I)} × ${n(w)} = ${n(I * w)}`],
            [al / I, "You divided by the moment of inertia. But more of it needs more torque, not less.", "upside-down", `${n(al)} / ${n(I)} = ${n(al / I)}`],
            [al, "The moment of inertia is missing. That would be right for exactly 1 kg·m².", "one-part-only", `${n(w)} / ${t} = ${n(al)}`],
          ],
          typed: { unit: "N·m", hint: "How much turning speed must it gain in each second?" },
          solution: [`It must gain ${rate(w)} in ${t} seconds. That is α = ${n(w)} / ${t} = ${n(al)} in every second.`, `Torque = I α = ${n(I)} × ${n(al)} = ${n(T)} N·m.`],
          sense: `Twice the time would need only half the torque.`,
          proof: () => solve((q) => spinUp(q / I, t).w - w, 0, 1e5),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 3);
        if (kind === 3) {
          const [story, T, rpm] = r.pick([["The motor of a small car turns the shaft", r.pick([80, 100, 120, 150]), r.pick([2000, 2400, 3000])], ["A cyclist turns the pedals", r.pick([12, 15, 20, 25]), r.pick([60, 75, 90])], ["An electric drill turns its bit", r.pick([2, 3, 4, 5]), r.pick([300, 600, 900])], ["The motor of a washing machine turns the drum", r.pick([4, 5, 6, 8]), r.pick([600, 900, 1200])]] as const), w = (TURN * rpm) / 60, P = T * w, omega = fit(w, (q) => [T * q]);
          return either(r, {
            question: `${story} with a torque of ${T} N·m, at ${n(rpm)} turns a minute. How much power is that?`,
            right: { value: P, why: `Power is torque × ω. Here ω = 2π × ${n(rpm)} / 60 = ${inRate(omega)}, and ${T} × ${omega} = ${n(P)} W.` },
            wrong: [
              [(T * rpm) / 60, "You used turns per second for ω. Each turn has 2π radians.", "turns-not-radians", `${n(rpm)} / 60 = ${n(rpm / 60)}`, `${T} × ${n(rpm / 60)} = ${n((T * rpm) / 60)} W`],
              [P * 60, "That is the work of a whole minute, in joules. Power is the work of one second.", "stopped-early", `${T} × 2π × ${n(rpm)} = ${n(P * 60)}`],
              [w, "That is ω, in radians per second. The power also depends on how hard it twists.", "stopped-early", `2π × ${n(rpm)} / 60 = ${omega}`],
            ],
            typed: { unit: "W", hint: "In straight motion power is force × speed. What are the twins of these two in turning?" },
            solution: ["Work is torque × angle, so the work of each second is torque × the angle turned in each second. That is ω.", `ω = 2π × ${n(rpm)} / 60 = ${inRate(omega)}.`, `Power = torque × ω = ${T} × ${omega} = ${n(P)} W.`],
            sense: P > 1500 ? `One horsepower is about 740 W, so this is about ${n(P / 740, 2)} horsepower.` : `A person in good shape can keep up about 150 W for an hour. This is ${n(P, 2)} W.`,
            // Another way: the same torque as a force on a circle of 1 m, and its way in one second.
            proof: () => { const sides = 720; let sum = 0; for (let i = 0; i < sides; i++) sum += T * 2 * Math.sin(Math.PI / sides); return (sum * rpm) / 60; },
          });
        }
        if (kind === 0) {
          const [thing, F, d, I] = r.pick([["grindstone", r.pick([20, 30, 40]), r.pick([0.2, 0.25, 0.3]), r.pick([1, 1.5, 2, 2.5])], ["playground roundabout", r.pick([50, 60, 80, 100]), r.pick([1.2, 1.5, 1.8]), r.pick([200, 300, 400])], ["bicycle wheel on a stand", r.pick([1, 2, 3]), r.pick([0.3, 0.32, 0.35]), r.pick([0.1, 0.12, 0.15])]] as const), t = r.pick([2, 3, 4, 5]), w = (F * d * t) / I;
          if (w > (I > 100 ? 3 : I < 0.2 ? 40 : 20)) return null;
          return either(r, {
            question: `${who} pushes along the rim of a ${thing} with a steady ${n(F)} N. The rim is ${n(d)} m from the axle, and the moment of inertia is ${n(I)} kg·m². It was at rest. How fast does it turn after ${t} seconds?`,
            right: { value: w, why: `The torque is ${n(F)} × ${n(d)} = ${n(F * d)} N·m, so it gains ${n(F * d)} / ${n(I)} = ${n((F * d) / I)} every second. After ${t} seconds that is ${rate(w)}.` },
            wrong: [
              [(F * t) / I, `You used the force as if it were the torque. It acts ${n(d)} m from the axle.`, "no-distance", `${n(F)} / ${n(I)} × ${t} = ${n((F * t) / I)}`],
              [(F * d) / I, `That is what it gains in one second. The push lasts ${t} seconds.`, "stopped-early", `${n(F)} × ${n(d)} / ${n(I)} = ${n((F * d) / I)}`],
              [F * d * t, "The moment of inertia is missing. That would be right for exactly 1 kg·m².", "one-part-only", `${n(F)} × ${n(d)} × ${t} = ${n(F * d * t)}`],
              [(F * t) / d / I, "You divided the force by the distance. Farther from the axle a push twists more.", "upside-down", `${n(F)} / ${n(d)} / ${n(I)} × ${t} = ${n((F * t) / d / I)}`],
            ],
            typed: { unit: RATE, hint: "First the torque, then the gain in each second, then the time." },
            solution: [`The push goes along the rim, so the lever arm is the full ${n(d)} m. The torque is ${n(F)} × ${n(d)} = ${n(F * d)} N·m.`, `Torque = I α, so α = ${n(F * d)} / ${n(I)} = ${rate((F * d) / I)}, gained every second.`, `After ${t} seconds ω = ${n((F * d) / I)} × ${t} = ${rate(w)}.`],
            sense: `That is ${spin(w / TURN, 2)}. The rim then moves at ${n(w * d)} m/s.`,
            // Another way: work. Torque × angle must have become ½ I ω².
            proof: () => { const { angle } = spinUp((F * d) / I, t); return Math.sqrt((2 * F * d * angle) / I); },
          });
        }
        if (kind === 1) {
          const m = r.pick([0.5, 1, 1.5, 2, 3]), d = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]), count = r.pick([2, 3, 4]), al = r.pick([2, 3, 4, 5, 6, 8]), I = count * m * d * d, T = I * al;
          return either(r, {
            question: `${count === 2 ? "Two weights" : count === 3 ? "Three weights" : "Four weights"} of ${n(m)} kg each sit at the ends of light spokes, each ${n(d)} m from the axle. Which torque makes the turning speed grow by ${al} radians per second every second? Leave out the mass of the spokes.`,
            right: { value: T, why: `I = ${count} × ${n(m)} × ${n(d)}² = ${n(I)} kg·m², and torque = I α = ${n(I)} × ${al} = ${n(T)} N·m.` },
            wrong: [
              [count * m * d * al, "The distance counts squared in the moment of inertia: once for the speed of the weights, and once more for their arm.", "wrong-power", `${count} × ${n(m)} × ${n(d)} = ${n(count * m * d)}`, `${n(count * m * d)} × ${al} = ${n(count * m * d * al)}`],
              [m * d * d * al, `That is enough for one weight. There are ${count}.`, "one-part-only", `${n(m)} × ${n(d)}² × ${al} = ${n(m * d * d * al)} N·m`],
              [count * m * al, "The distance is missing. Weights close to the axle are easy to turn, and far out they are hard to turn.", "no-distance", `${count} × ${n(m)} × ${al} = ${n(count * m * al)}`],
              [I, "That is the moment of inertia. Multiply it by α to get the torque.", "stopped-early", `${count} × ${n(m)} × ${n(d)}² = ${n(I)}`],
            ],
            typed: { unit: "N·m", hint: "Add up m r² for all the weights first. Then torque = I α." },
            solution: [`Every weight counts m r² = ${n(m)} × ${n(d)}² = ${n(m * d * d)} kg·m².`, `All of them together: I = ${count} × ${n(m * d * d)} = ${n(I)} kg·m².`, `Torque = I α = ${n(I)} × ${al} = ${n(T)} N·m.`],
            sense: `At twice the distance the same weights would need four times the torque.`,
            // Another way: forces. Each weight speeds up along its circle, and the push for that acts at its arm.
            proof: () => { let sum = 0; for (let i = 0; i < count; i++) sum += twistByWork(d, 0, 0, m * (d * al)); return sum; },
          });
        }
        const [thing, forces, arms] = r.pick([["the crank of a winch", [30, 40, 50, 60, 80], [0.25, 0.3, 0.35, 0.4]], ["the handle of a coffee mill", [10, 12, 15, 20], [0.12, 0.15, 0.18]], ["the wheel of a big valve", [40, 50, 60, 80], [0.2, 0.25, 0.3]], ["the crank of a car jack", [30, 40, 50, 60], [0.15, 0.2]]] as const);
        const F = r.pick(forces), d = r.pick(arms), turns = r.pick([3, 4, 5, 6, 8, 10, 12, 20]), work = F * d * TURN * turns, angle = fit(TURN * turns, (q) => [F * d * q]);
        return either(r, {
          question: `${who} turns ${thing}, always pushing straight along the circle with ${F} N, ${n(d)} m from the axle. How much work does ${who} do in ${turns} turns?`,
          right: { value: work, why: `The torque is ${F} × ${n(d)} = ${n(F * d)} N·m, and the angle is 2π × ${turns} = ${angle} radians. The product is ${n(work)} J.` },
          wrong: [
            [F * d * turns, "Work is torque × angle only when the angle is in radians. Each turn has 2π of them.", "turns-not-radians", `${n(F * d)} × ${turns} = ${n(F * d * turns)} J`],
            [F * d, "That is the torque. The work also depends on how far the handle is turned.", "stopped-early", `${F} × ${n(d)} = ${n(F * d)}`],
            [F * TURN * turns, "You multiplied the force by the angle. The way of the hand also depends on how long the handle is.", "no-distance", `${F} × 2π × ${turns} = ${n(F * TURN * turns)}`],
          ],
          typed: { unit: "J", hint: "In straight motion work is force × distance. What are the twins of these two in turning?" },
          solution: ["Work is torque × angle, just as it is force × distance in straight motion.", `Torque: ${F} × ${n(d)} = ${n(F * d)} N·m.`, `Angle: ${turns} turns are 2π × ${turns} = ${angle} radians.`, `Work: ${n(F * d)} × ${angle} = ${n(work)} J.`],
          sense: `The same energy lifts 10 kg by ${n(work / (10 * g), 2)} m.`,
          proof: () => { let sum = 0; const sides = 720; for (let i = 0; i < sides * turns; i++) sum += F * 2 * d * Math.sin(Math.PI / sides); return sum; },
        });
      }
      if (r.chance(0.5)) {
        const m = r.pick([5, 8, 10, 12, 15]), d = r.pick([0.1, 0.12, 0.15, 0.2]), I = r.pick([0.1, 0.15, 0.2, 0.3, 0.4, 0.5]), a = (m * g) / (m + I / (d * d)), al = fit((m * g * d) / I, (q) => [q * d]);
        // The drum counts like so many kilograms more, with just enough decimals for the sums to come out as written.
        const k = I / (d * d), like = [1, 2, 3, 4].map((places) => Number(k.toFixed(places))).find((q) => round((m * g) / (m + q)) === round(a)) ?? k, [more, all] = [n(like, 6), n(m + like, 6)];
        return either(r, {
          question: `The crank of a well breaks off, and ${an(m)} kg bucket falls into the well. Its rope unwinds from a drum of radius ${n(d)} m with a moment of inertia of ${n(I)} kg·m². How large is the acceleration of the bucket? Leave out friction and the mass of the rope.`,
          right: { value: a, why: `The weight has to speed up the bucket, ${m} kg, and the drum, which acts like I / r² = ${more} kg more. So a = ${n(m * g)} / ${all} = ${n(a)} m/s².` },
          wrong: [
            [g, "That would be free fall. The rope holds the bucket back, because the drum has to be turned as well.", "one-part-only", "a = 9.8 m/s²"],
            [(m * g * d * d) / I, "You let the rope pull with the whole weight of the bucket. Then nothing would be left over to speed up the bucket itself.", "one-part-only", `Torque: ${n(m * g)} × ${n(d)} = ${n(m * g * d)} N·m`, `α = ${n(m * g * d)} / ${n(I)} = ${al}`, `a = ${al} × ${n(d)} = ${n((m * g * d * d) / I)} m/s²`],
            [(m * g) / (m + I / d), "The drum has I / r² on the side of the mass. The radius comes in twice: once for the torque, and once to turn α into a.", "wrong-power", `${n(m * g)} / (${m} + ${n(I)} / ${n(d)}) = ${n((m * g) / (m + I / d))} m/s²`],
            [a / d, "That is α, how quickly the drum speeds up. The rope runs off at r times that.", "turning-for-speed", `α = ${n(a / d)}`],
          ],
          typed: { unit: "m/s²", hint: "Write one law for the bucket and one for the drum. The pull of the rope is in both of them, and a = r α." },
          solution: [`Call the pull of the rope P. For the bucket: ${n(m * g)} − P = ${m} × a.`, `For the drum: the rope twists it with P × ${n(d)}, and that is I α = ${n(I)} × α.`, `The rope runs off as fast as the rim moves, so α = a / ${n(d)}. Then P = ${n(I)} × a / ${n(d)}² = ${more} × a.`, `Put this into the first line: ${n(m * g)} = (${m} + ${more}) × a.`, `So a = ${n(m * g)} / ${all} = ${n(a)} m/s².`],
          sense: `It is less than 9.8. The rope pulls with ${n((I / d / d) * a)} N and not with the full ${n(m * g)} N, for otherwise the bucket would not speed up at all.`,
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
          [0.5 * I * (rpm / 60) ** 2, "You put turns per second in for ω. One turn is 2π radians, and here that counts squared, about 39 times.", "turns-not-radians", `ω = ${n(rpm)} / 60 = ${each}`, `½ × ${n(I)} × ${each}² = ${n(0.5 * I * (rpm / 60) ** 2)} J`],
          [I * w, "That is I ω, the angular momentum. The energy is ½ I ω², so half of this times ω once more.", "stopped-early", `${n(I)} × ${omega} = ${n(I * w)}`],
          [0.5 * w * w, "The moment of inertia is missing. At the same ω a wheel that is harder to turn holds more energy.", "one-part-only", `½ × ${omega}² = ${n(0.5 * w * w)}`],
        ],
        typed: { unit: "J", hint: "First turns per minute into radians per second. Then the twin of ½ m v²." },
        solution: [`In a second it makes ${n(rpm)} / 60 = ${withUnit(rpm / 60, "turns")}, and each turn is 2π radians. So ω = 2π × ${n(rpm)} / 60 = ${inRate(omega)}.`, "The energy of motion ½ m v² becomes ½ I ω² for turning.", `½ × ${n(I)} × ${omega}² = ${n(E)} J.`],
        sense: `The same energy lifts a person of 70 kg by ${n(E / (70 * g), 2)} m.`,
        // Another way: put the mass into a ring of radius 1 m, cut the ring into beads, and add up ½ m v².
        proof: () => { let sum = 0; for (let i = 0; i < 500; i++) sum += 0.5 * (I / 500) * speedOnWheel(1, w) ** 2; return sum; },
      });
    },
  },
  {
    id: "spin-change", name: "Pull in and spin faster",
    spot: "Something already turns, nothing outside twists it, and its mass moves in or out. Or two things begin to turn together.",
    teach: [
      "Whirl a single weight around on a string, and let the string slip inward through your fist. The string pulls only toward the middle, so nothing twists, and distance × sideways speed stays the same. At half the distance the weight moves twice as fast. Its circle is now half as long as well. So it gets around in a quarter of the time: four times the spin.",
      "A skater with a weight in each hand is a mixture. The trunk was close to the axis all along and does not change. The weights would like to run ahead, but they have to drag the trunk along. So the whole does not reach four times, only what the total allows. That total is the moment of inertia I, every mass times its distance squared. The rule is I × ω before = I × ω after.",
      "Now the energy. The weight on the string moves twice as fast, so it has four times the energy. Your hand supplied it. It pulls inward against a weight that would rather fly straight on, and the weight really does come inward. Force along a way is work. For the skater the arms do it. In numbers: with I ω fixed, ½ I ω² grows exactly as ω does.",
    ],
    see: {
      demo: { widget: "skater" },
      guess: "With the arms 0.8 m out, the skater makes 0.50 turns a second. How far do they have to come in until the spin is doubled? To half, 0.4 m? Guess, then move the slider and watch the moment of inertia as well.",
      saw: "It doubles at about 0.45 m. There the moment of inertia is 2.71, about half of the 5.34 at the start, and the spin reads 0.98. At 0.4 m it is 1.09 turns a second already. The weights alone would give four times the spin at half the distance, but the body's own 1.5 kg·m² does not shrink, and that holds it back.",
    },
    plan: [
      "Does anything outside twist it? If not, I × ω is the same before and after.",
      "Add up I before: the body itself, and m r² for every mass that will move or join in.",
      "Add up I after, in the same way.",
      "New spin = old spin × I before / I after.",
      "If energy is asked, work out ½ I ω² twice. The difference is the work that was done.",
    ],
    say: {
      ask: "A diver leaves the board turning slowly, curls up and spins fast. Who gives the extra spin?",
      points: ["Nobody gives a twist in the air", "Moment of inertia × spin stays the same", "Curled up, the mass is closer to the axis, so the moment of inertia is smaller", "The extra energy comes from the diver's muscles"],
      model: "Nobody twists the diver in the air. The product of moment of inertia and spin was fixed at the board. Curling up brings the legs and arms close to the axis, so the moment of inertia drops, and the spin must rise to keep the product. The energy does grow, and the muscles pay for it, because pulling in takes work.",
    },
    step: "The spinning skater",
    before: { lesson: "work", what: "why a force along a way does work, and where ½ m v² comes from" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const [story, before, after, start] = r.pick([
          [`${who} jumps from a diving board, stretched out, and curls up in the air`, [12, 14, 15, 16], [4, 5, 6], [0.4, 0.5, 0.6]], [`${who} spins on the ice with arms and one leg out, and then draws them in`, [3, 3.6, 4], [1, 1.2, 1.5, 1.6], [0.8, 1, 1.2, 1.5]],
          [`${who} turns on a swivel chair with books in the outstretched hands, and pulls them in`, [4, 4.5, 5], [2, 2.5, 3], [0.3, 0.4, 0.5]], [`${who} does a somersault from a trampoline and pulls the knees to the chest`, [10, 12, 13], [3, 4, 5], [0.5, 0.6, 0.8]],
        ] as const);
        const I1 = r.pick(before), I2 = r.pick(after), n1 = r.pick(start), n2 = (n1 * I1) / I2, find = r.chance(0.7);
        if (n2 > 4.5) return null;
        if (find) return either(r, {
          question: `${story}. The moment of inertia goes from ${n(I1)} to ${n(I2)} kg·m². At first it was ${spin(n1)}. How many turns a second are there now?`,
          right: { value: n2, why: `Moment of inertia × spin stays the same: ${n(I1)} × ${n(n1)} = ${n(I1 * n1)}, and ${n(I1 * n1)} / ${n(I2)} = ${n(n2)}.` },
          wrong: [
            [n1, "The spin itself does not stay. What stays is moment of inertia × spin.", "wrong-thing-stays", `The spin stays: ${n(n1)}`],
            [n1 * Math.sqrt(I1 / I2), "This keeps the energy ½ I ω² the same. But the arms and legs do work when they pull in, so the energy grows.", "wrong-thing-stays", `${n(n1)} × √(${n(I1)} / ${n(I2)}) = ${n(n1 * Math.sqrt(I1 / I2))}`],
            [(n1 * I2) / I1, "The moments of inertia changed places. A smaller one must mean a faster spin.", "upside-down", `${n(n1)} × ${n(I2)} / ${n(I1)} = ${n((n1 * I2) / I1)}`],
          ],
          typed: { unit: SPIN, hint: "Nothing outside twists. So which product is the same before and after?" },
          solution: ["Nothing outside gives a twist, so moment of inertia × spin stays the same. Turns a second will do here, since both sides are counted alike.", `Before: ${n(I1)} × ${n(n1)} = ${n(I1 * n1)}. After: ${n(I2)} × the new spin.`, `So the new spin is ${n(I1 * n1)} / ${n(I2)} = ${spin(n2)}.`],
          sense: `The moment of inertia became ${n(I1 / I2)} times smaller, and the spin as many times faster.`,
          proof: () => pullIn(0, 1, Math.sqrt(I1 / 2), Math.sqrt(I2 / 2), n1).w,
        });
        const goal = round(n2, 2), I = (I1 * n1) / goal;
        return either(r, {
          question: `${story}. The spin goes from ${n(n1)} to ${spin(goal)}. At first the moment of inertia was ${n(I1)} kg·m². What is it now?`,
          right: { value: I, why: `Moment of inertia × spin stays the same: ${n(I1)} × ${n(n1)} / ${n(goal)} = ${n(I)} kg·m².` },
          wrong: [
            [(I1 * goal) / n1, "The spins changed places. A faster spin must mean a smaller moment of inertia.", "upside-down", `${n(I1)} × ${n(goal)} / ${n(n1)} = ${n((I1 * goal) / n1)}`],
            [I1 * (n1 / goal) ** 2, "This keeps the energy ½ I ω² the same. But the muscles do work, so it grows. What stays is I × ω.", "wrong-thing-stays", `${n(I1)} × (${n(n1)} / ${n(goal)})² = ${n(I1 * (n1 / goal) ** 2)}`],
            [I1, "The mass is the same as before, but it lies closer to the axis now, and that counts.", "wrong-thing-stays", `The moment of inertia stays: ${n(I1)}`],
          ],
          typed: { unit: "kg·m²", hint: "Nothing outside twists. So which product is the same before and after?" },
          solution: ["Nothing outside gives a twist, so moment of inertia × spin stays the same.", `Before it is ${n(I1)} × ${n(n1)} = ${n(I1 * n1)}. So now it is ${n(I1 * n1)} / ${n(goal)} = ${n(I)} kg·m².`],
          sense: `The spin got ${n(goal / n1)} times faster, so the moment of inertia must be as many times smaller.`,
          proof: () => solve((x) => pullIn(0, 1, Math.sqrt(I1 / 2), Math.sqrt(x / 2), n1).w - goal, I / 3, I1),
        });
      }
      if (level === 2) {
        const [holder, body, thing, weight] = r.pick([["on a swivel chair", r.pick([2, 2.5, 3]), "book", r.pick([2, 3, 4])], ["on smooth ice", r.pick([1.2, 1.5, 1.8]), "weight", r.pick([1, 2, 3, 4])], ["on a turntable that runs without friction", r.pick([1.5, 2, 2.5]), "full bottle", r.pick([1, 1.5, 2])]] as const);
        const out = r.chance(0.25), wide = r.pick([0.7, 0.75, 0.8, 0.9]), close = r.pick([0.1, 0.2, 0.25, 0.3]), [r1, r2] = out ? [close, wide] : [wide, close], n1 = out ? r.pick([1, 1.2, 1.5]) : r.pick([0.4, 0.5, 0.6, 0.8]);
        const both = 2 * weight, I1 = body + both * r1 * r1, I2 = body + both * r2 * r2, n2 = (n1 * I1) / I2, once = (n1 * (body + both * r1)) / (body + both * r2);
        return either(r, {
          question: `${who} turns ${holder} with a ${thing} of ${n(weight)} kg in each hand, ${n(r1)} m from the axis, at ${spin(n1)}. Then ${who} ${out ? "stretches" : "pulls"} both hands ${out ? "out" : "in"} to ${n(r2)} m. Body and arms count ${n(body)} kg·m² all the time. How many turns a second are there now?`,
          right: { value: n2, why: `I goes from ${n(I1)} to ${n(I2)} kg·m², and I × spin stays the same: ${n(n1)} × ${n(I1)} / ${n(I2)} = ${n(n2)}.` },
          wrong: [
            [n1 * (r1 / r2) ** 2, `That would be right for the two ${thing}s alone. The body turns too, and its ${n(body)} kg·m² do not change.`, "one-part-only", `${n(n1)} × (${n(r1)} / ${n(r2)})² = ${n(n1 * (r1 / r2) ** 2)}`],
            [once, "The distance counts squared in the moment of inertia, not once.", "wrong-power", `Before: ${n(body)} + ${n(both)} × ${n(r1)} = ${n(body + both * r1)}`, `After: ${n(body)} + ${n(both)} × ${n(r2)} = ${n(body + both * r2)}`, `${n(n1)} × ${n(body + both * r1)} / ${n(body + both * r2)} = ${n(once)}`],
            [n1, "The spin does not stay. What nobody can change from inside is I × spin.", "wrong-thing-stays", `The spin stays: ${n(n1)}`],
            [(n1 * I2) / I1, `The two moments of inertia changed places. With the hands ${out ? "out" : "in"} it must turn ${out ? "more slowly" : "faster"}.`, "upside-down", `${n(n1)} × ${n(I2)} / ${n(I1)} = ${n((n1 * I2) / I1)}`],
          ],
          typed: { unit: SPIN, hint: "Work out I twice, with the hands out and with the hands in. The body counts in both." },
          solution: [`With the hands at ${n(r1)} m: I = ${n(body)} + 2 × ${n(weight)} × ${n(r1)}² = ${n(I1)} kg·m².`, `With the hands at ${n(r2)} m: I = ${n(body)} + 2 × ${n(weight)} × ${n(r2)}² = ${n(I2)} kg·m².`, "No twist from outside, so I × spin stays the same.", `New spin: ${n(n1)} × ${n(I1)} / ${n(I2)} = ${spin(n2)}.`],
          sense: `It turns ${n(Math.max(n1 / n2, n2 / n1))} times ${out ? "more slowly" : "faster"} than before. Without the body's own share the change would be ${n(Math.max(r1 / r2, r2 / r1) ** 2)} times.`,
          proof: () => pullIn(body, weight, r1, r2, n1).w,
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const I = r.pick([80, 100, 120, 150, 200, 250]), m = r.pick([20, 25, 30, 35, 40, 50]), d = r.pick([1.2, 1.5, 1.8, 2]), v = r.pick([2, 2.5, 3, 4]), w = (m * v * d) / (I + m * d * d), E = 0.5 * m * v * v, energy = fit(E, (q) => [Math.sqrt((2 * q) / (I + m * d * d))]);
        return either(r, {
          question: `A playground roundabout with a moment of inertia of ${I} kg·m² stands still. ${who} (${m} kg) runs at ${n(v)} m/s along a straight line that just touches its edge, ${n(d)} m from the axle, and jumps on. How fast do the two turn then?`,
          right: { value: w, why: `${who} brings the angular momentum ${m} × ${n(v)} × ${n(d)} = ${n(m * v * d)}. Together they have I = ${I} + ${m} × ${n(d)}² = ${n(I + m * d * d)}. So ω = ${rate(w)}.` },
          wrong: [
            [(m * v * d) / I, `${who} turns along with the roundabout, ${n(d)} m from the axle, and counts ${m} × ${n(d)}² in the new moment of inertia.`, "one-part-only", `${n(m * v * d)} / ${I} = ${n((m * v * d) / I)}`],
            [v / d, "This lets the edge take on the full running speed. But the roundabout must be set in motion, and that slows the runner down.", "wrong-thing-stays", `${n(v)} / ${n(d)} = ${n(v / d)}`],
            [(m * v) / (I + m * d * d), "Running past the axle counts with its distance: mass × speed × distance.", "no-distance", `${m} × ${n(v)} / ${n(I + m * d * d)} = ${n((m * v) / (I + m * d * d))}`],
            [v * Math.sqrt(m / (I + m * d * d)), "This keeps the energy of motion. But the feet slip until the two move together, and some of it turns into heat.", "wrong-thing-stays", `½ × ${m} × ${n(v)}² = ${energy} J`, `ω = √(2 × ${energy} / ${n(I + m * d * d)}) = ${n(v * Math.sqrt(m / (I + m * d * d)))}`],
          ],
          typed: { unit: RATE, hint: "How much angular momentum does the runner bring along the straight path? And who turns afterwards?" },
          solution: [`Even on a straight line ${who} has angular momentum around the axle: ${m} × ${n(v)} × ${n(d)} = ${n(m * v * d)} kg·m²/s.`, "The feet and the roundabout push on each other, and that is inside. The axle pushes too, but it has no arm around itself. So the total around the axle stays the same.", `Afterwards both turn together, with I = ${I} + ${m} × ${n(d)}² = ${n(I + m * d * d)} kg·m².`, `ω = ${n(m * v * d)} / ${n(I + m * d * d)} = ${rate(w)}.`],
          sense: `The edge then moves at ${n(w * d)} m/s, slower than ${who} was running, and one turn takes ${n(TURN / w, 2)} s.`,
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
          question: `${who} spins on the ice at ${spin(n1)} with the arms out, and pulls them in. The moment of inertia goes from ${n(I1)} to ${n(I2)} kg·m². How much work do the arms do?`,
          right: { value: work, why: `The energy goes from ${before} J to ${after} J, because the spin becomes ${n(I1 / I2)} times faster. The difference, ${n(work)} J, is the work.` },
          wrong: [
            [E2, `That is all the energy afterwards. ${before} J of it were there before.`, "stopped-early", `½ × ${n(I2)} × ${fast}² = ${after} J`],
            [0, "What stays the same is I ω, not the energy. The arms pull inward, and the hands really move inward. That is work.", "wrong-thing-stays", "The energy stays the same, so the work is 0."],
            [work / TURN ** 2, "The energy ½ I ω² needs ω in radians per second. You used turns a second.", "turns-not-radians", `½ × ${n(I1)} × ${n(n1)}² = ${n(E1 / TURN ** 2)}`, `Afterwards ${n(E2 / TURN ** 2)}, so ${n(work / TURN ** 2)} J more`],
            [E1, "That is the energy at the start. The work is what comes on top of it.", "stopped-early", `½ × ${n(I1)} × ${slow}² = ${before} J`],
          ],
          typed: { unit: "J", hint: "Work out ½ I ω² before and after, with ω in radians per second. I ω stays the same." },
          solution: [`Before: ω = 2π × ${n(n1)} = ${inRate(slow)}, and the energy is ½ × ${n(I1)} × ${slow}² = ${before} J.`, `I ω stays the same, so afterwards ω is ${n(I1)} / ${n(I2)} = ${n(I1 / I2)} times as large, ${inRate(fast)}.`, `The energy is now ½ × ${n(I2)} × ${fast}² = ${after} J.`, `The arms supplied the difference: ${after} − ${before} = ${n(work)} J.`],
          sense: `With I ω fixed, the energy grows as the spin does, here ${n(I1 / I2)} times.`,
          // Another way: force. Add up the pull on the hands over the way they come in.
          proof: () => pullIn(0, 1, Math.sqrt(I1 / 2), Math.sqrt(I2 / 2), w1).work,
        });
      }
      const R1 = r.pick([1500, 1800, 2400, 3000]), R2 = r.pick([10, 12, 15]), T = r.pick([400, 500, 600, 800, 900, 1200, 1500, 2000]), k = R1 / R2, T2 = T / (k * k);
      return either(r, {
        question: `The core of a dying star has a radius of ${n(R1)} km and turns once in ${n(T)} seconds. It collapses to a radius of ${R2} km, with its mass spread in the same way as before. Nothing twists it from outside. How long does one turn take then?`,
        right: { value: T2, why: `The radius gets ${n(k)} times smaller, so I gets ${n(k)}² = ${n(k * k)} times smaller, and the spin as many times faster: ${n(T)} / ${n(k * k)} = ${n(T2)} s.` },
        wrong: [
          [T / k, "You counted the radius once. In the moment of inertia every distance is squared.", "wrong-power", `${n(R1)} / ${R2} = ${n(k)}`, `${n(T)} / ${n(k)} = ${n(T / k)} s`],
          [T, "The spin does not stay. The mass comes closer to the axis, so it must turn faster to keep I ω.", "wrong-thing-stays", `Still ${n(T)} s`],
          [T * k * k, "It turns faster, so one turn takes less time, not more.", "upside-down", `${n(T)} × ${n(k * k)} = ${n(T * k * k)} s`],
        ],
        typed: { unit: "s", hint: "Every distance shrinks by the same factor. What does that do to m r² for every piece?" },
        solution: [`Every piece comes ${n(R1)} / ${R2} = ${n(k)} times closer to the axis.`, `Each m r² becomes ${n(k)}² = ${n(k * k)} times smaller, and so does the whole moment of inertia.`, `I ω stays the same, so it turns ${n(k * k)} times as fast.`, `One turn takes ${n(T)} / ${n(k * k)} = ${n(T2)} s.`],
        sense: `That is ${spin(1 / T2, 2)}. Such stars are really seen. They are called pulsars, and the young ones turn many times a second.`,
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
      solution: ["Take all the pieces together as one thing. The pushes of the burst are inside it.", "They come in pairs, equal and opposite, so in the sum they cancel.", "The only force from outside is gravity, the same as before the burst.", "So the center of mass goes on along the same curve, until a piece touches the ground and the ground pushes back."],
      sense: "In a photograph the glowing pieces form a growing ball, and the middle of that ball keeps falling along the old path.",
    },
    // An 80 kg astronaut, floating still, throws away a 2 kg tool.
    vrncpw: {
      idea: "center-carries-on", level: 1,
      typed: [
        { value: 20, why: "The two pushes are equal, but the astronaut has 40 times the mass and gets much less speed from the same push.", mistake: "equal-push-equal-way", work: ["The tool goes 20 m, so the astronaut goes 20 m."] },
        { value: 800, why: "The masses changed places. The heavier one must have the shorter way.", mistake: "upside-down", work: ["80 × 20 / 2 = 800 m"] },
        { value: 40, why: "40 is mass × distance on the tool's side. Divide it by the astronaut's mass.", mistake: "stopped-early", work: ["2 × 20 = 40"] },
        { value: 0, why: "Nobody can push a tool away without being pushed back by it.", mistake: "one-part-only", work: ["Only the tool moves."] },
      ],
      solution: ["Astronaut and tool push only on each other, so their center of mass stays at the starting point.", "Measured from there, mass × distance is the same on both sides. For the tool it is 2 × 20 = 40.", "So the astronaut's distance is 40 / 80 = 0.5 m."],
      sense: "The astronaut is 40 times as heavy, so the way is 40 times shorter.",
    },
    // A merry-go-round turns at ω = 0.5 radians per second.
    nf4cro: {
      idea: "speed-and-angle", level: 1,
      typed: [
        { value: 0.5, why: "0.5 is the turning speed in radians per second. In meters per second it depends on how far out the horse is.", mistake: "turning-for-speed", work: ["v = ω = 0.5"] },
        { value: 12.6, why: "The 2π would belong there if ω counted turns. It counts radians already.", mistake: "turns-not-radians", work: ["2π × 4 × 0.5 = 12.6 m/s"] },
        { value: 8, why: "You divided. A faster turning must give a faster horse, not a slower one.", mistake: "upside-down", work: ["4 / 0.5 = 8"] },
        { value: 0.125, why: "You divided by the distance. Farther out must be faster, not slower.", mistake: "upside-down", work: ["0.5 / 4 = 0.125"] },
      ],
      solution: ["One radian carries a point along by its own distance from the center, here 4 m.", "It turns through 0.5 radians each second, so the horse moves 4 × 0.5 = 2 meters each second."],
      sense: "2 m/s is a slow run. One round is 2π × 4 = 25 m long and takes about 13 seconds, as on a real merry-go-round.",
    },
    // You push at right angles on a wrench with 20 N.
    pem32w: {
      idea: "torque", level: 1,
      typed: [
        { value: 20, why: "20 N is the force. A torque needs the distance as well.", mistake: "no-distance", work: ["Torque = 20"] },
        { value: 200 / 3, why: "You divided by the distance. Then a very short wrench would be the best tool.", mistake: "upside-down", work: ["20 / 0.3 = 66.7"] },
        { value: 1.8, why: "The distance counts once in a torque, not squared.", mistake: "wrong-power", work: ["20 × 0.3² = 1.8"] },
      ],
      solution: ["The push is at right angles to the wrench, so all of it counts, and the lever arm is the full 0.3 m.", "Torque = force × lever arm = 20 × 0.3 = 6 N·m."],
      sense: "A bolt on a car wheel needs about 100 N·m. With this wrench you would have to push with more than 300 N.",
    },
    // Now push at the point 4 m across and 3 m up.
    "1a6qd4x": {
      idea: "torque-grid", level: 2,
      typed: [
        { value: 30, why: "The two parts were added. The push to the right, high above the pin, twists clockwise, so it counts as minus.", mistake: "twist-sign", work: ["4 × 6 + 3 × 2 = 30"] },
        { value: -10, why: "You paired across with across and up with up. Such a pair points along the arm and turns nothing.", mistake: "along-for-across", work: ["4 × 2 − 3 × 6 = −10"] },
        { value: 24, why: "That is the twist of the upward part alone. The part to the right twists as well.", mistake: "one-part-only", work: ["4 × 6 = 24"] },
      ],
      solution: ["Take the force apart: P = 2 N to the right and Q = 6 N up. The place is x = 4 m, y = 3 m.", "The upward part has an upright line, 4 m to the right of the pin. It twists counterclockwise with 4 × 6 = 24 N·m.", "The part to the right has a level line, 3 m above the pin. It twists clockwise with 3 × 2 = 6 N·m.", "Together 24 − 6 = 18 N·m, counterclockwise."],
      sense: "The whole force is √(2² + 6²) = 6.32 N, and 5 m is the longest arm it could have. That would give 31.6 N·m, so 18 is possible.",
    },
    // A light plank 4 m long rests on a support at each end.
    "1anupx4": {
      idea: "nothing-turns", level: 2,
      typed: [
        { value: 300, why: "Half each would be right with the person exactly in the middle. Here the person is closer to the left end.", mistake: "equal-shares", work: ["600 / 2 = 300 N"] },
        { value: 450, why: "You measured the 3 m from the right end. That gives the load on the left support.", mistake: "other-point", work: ["600 × 3 / 4 = 450 N"] },
        { value: 600, why: "600 × 1 is the twist of the person around the left end, in newton-meters. Divide it by the 4 m of the right support.", mistake: "stopped-early", work: ["600 × 1 = 600"] },
        { value: 200, why: "You divided by the 3 m from the person to the right support. The arm of the support begins at the left end too, so it is 4 m.", mistake: "other-point", work: ["600 × 1 / 3 = 200 N"] },
      ],
      solution: ["Choose the left end as the point for the twists. The left support acts right there, has no arm, and drops out.", "The person twists clockwise with 600 × 1 = 600 N·m.", "The right support twists back, 4 m away: its force × 4.", "Nothing turns, so the two are equal: the force is 600 / 4 = 150 N."],
      sense: "The person is a quarter of the way along, and the far support carries a quarter of the weight.",
    },
    // A car drives past you along a straight road at a steady speed.
    qbzhlo: {
      idea: "fly-past", level: 2, options: [{ mistake: "only-in-circles" }, null, { mistake: "one-part-only" }],
      solution: ["Angular momentum is momentum times the shortest distance from you to the line of motion.", "The car has momentum, and the road passes you at some distance. So it is not zero.", "Neither the momentum nor that shortest distance changes while the car drives by, so it stays the same.", "It must be so. No force acts on the car in total, so nothing twists it around you either."],
      sense: "Far away the distance to the car is large, but then the car moves almost straight toward you, and little of its speed is sideways.",
    },
    // A comet passes the Sun at 1 AU, moving at 40 km/s.
    "8snp6g": {
      idea: "fly-past", level: 2,
      typed: [
        { value: 40, why: "The speed does not stay the same. The Sun holds the comet back all the way out. What stays is distance × sideways speed.", mistake: "wrong-thing-stays", work: ["The speed stays: 40 km/s"] },
        { value: 320, why: "The distances changed places. Far out it must be slower.", mistake: "upside-down", work: ["40 × 8 = 320 km/s"] },
        { value: 14.1, why: "The root compares planets on different circles. Here one and the same comet moves from one distance to another.", mistake: "wrong-power", work: ["40 / √8 = 14.1 km/s"] },
        { value: 0.625, why: "Gravity goes with the square of the distance. The speed at the two ends does not.", mistake: "wrong-power", work: ["40 / 8² = 0.625 km/s"] },
      ],
      solution: ["The Sun's pull points straight at the Sun. Around the Sun it has no arm, so the angular momentum stays the same.", "At the nearest and the farthest point all of the motion is sideways, so distance × speed is the same at both.", "At the near end it is 1 × 40 = 40. At the far end the distance is 8, so the speed is 40 / 8 = 5 km/s."],
      sense: "Eight times as far, eight times as slow. The mass of the comet makes no difference.",
    },
    // A grindstone has a moment of inertia of 2 kg·m² and is at rest.
    "1red1e": {
      idea: "turning-twins", level: 1,
      typed: [
        { value: 3, why: "That is how much it gains in each second. It has 4 of them.", mistake: "stopped-early", work: ["6 / 2 = 3"] },
        { value: 24, why: "The moment of inertia is missing. That would be right for exactly 1 kg·m².", mistake: "one-part-only", work: ["6 × 4 = 24"] },
        { value: 48, why: "You multiplied by the moment of inertia. But a stone that is harder to turn must gain speed more slowly.", mistake: "upside-down", work: ["6 × 2 × 4 = 48"] },
        { value: 4 / 3, why: "You divided the wrong way around. More torque must give more turning speed.", mistake: "upside-down", work: ["2 / 6 × 4 = 1.33"] },
      ],
      solution: ["Torque = I α is the twin of F = m a. So α = 6 / 2 = 3 radians per second, gained in every second.", "It starts from rest, so after 4 seconds ω = 3 × 4 = 12 radians per second."],
      sense: "One turn is 6.28 radians, so that is almost two turns a second. A good speed for a grindstone.",
    },
    // A skater spins once a second.
    qr5h6n: {
      idea: "spin-change", level: 1,
      typed: [
        { value: 1 / 3, why: "The factor went the wrong way. A smaller moment of inertia must mean a faster spin.", mistake: "upside-down", work: ["1 × ⅓ = 0.333"] },
        { value: 1, why: "The spin itself does not stay. What stays is moment of inertia × spin.", mistake: "wrong-thing-stays", work: ["Nobody twists, so it stays at 1."] },
        { value: 1.73, why: "This keeps the energy ½ I ω² the same. But the arms do work, so the energy grows. I × ω is what stays.", mistake: "wrong-thing-stays", work: ["√3 = 1.73"] },
        { value: 9, why: "The square belongs to the distance of the mass. The moment of inertia has it inside already.", mistake: "wrong-power", work: ["3² = 9"] },
      ],
      solution: ["The ice is smooth, so nothing outside twists the skater, and moment of inertia × spin stays the same.", "The moment of inertia becomes one third. So the spin must become three times as large.", "3 × 1 = 3 turns a second."],
      sense: "Good skaters reach five turns a second and more, so 3 is quite normal.",
    },
    // The skater spins faster with arms in. Does their energy of movement change?
    "1tysxmy": {
      idea: "spin-change", level: 3, options: [null, { mistake: "wrong-thing-stays" }, { mistake: "one-part-only", work: ["½ I ω² has I in it, and I gets smaller."] }],
      solution: ["The energy of turning is ½ I ω². That is the same as ½ × (I ω) × ω.", "I ω cannot change, because nothing outside twists the skater. But ω becomes three times as large.", "So the energy becomes three times as large too.", "It comes from the arms. They pull inward, the weights really move inward, and a force along a way is work."],
      sense: "Try it on a swivel chair with a heavy book in each hand. You feel clearly that pulling the books in takes strength while you turn.",
    },
  },
};
