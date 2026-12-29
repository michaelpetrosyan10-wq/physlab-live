import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "chances-added", habit: "adding", name: "Added chances where arrows add",
    thinking: "Two ways lead there, and each has its chance, so you added the chances. With dice and lottery tickets that is right. There you can always find out afterward which way it was.",
    why: [
      "Look at the two tosses of this lesson. Each of the two ways back into state 1 has a chance of one quarter. Added, that makes one half. But nothing ever comes out there. Chances could never give that, for none of them is below zero.",
      "Arrows can. Two that point against each other leave nothing. So as long as nothing in the world tells which way it was, it is the arrows that add.",
    ],
    fix: "Multiply along each way. Add the arrows of all the ways that lead to the same end. Square once, at the very end.",
    always: "First add the arrows, then square, once, at the very end.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true. But it is a number from the middle of the way, such as an amplitude that must still be squared, or it belongs to something that was not asked, such as the other state. It feels like the answer because it took some work to get there.",
    why: [
      "A device that is as uncertain as a coin has the amplitude 0.71 for each side. If that were the chance, both sides together would make 142 percent. Squared they are 50 and 50.",
      "Names help. A chance lies between 0 and 1, and so an answer below zero or with an i in it cannot be one. An energy is in electronvolts, and a time is in seconds.",
    ],
    fix: "Say what your number is: an amplitude, a chance, an energy or a time. Then compare it with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "swapped", habit: "direction", name: "Took one direction for the other",
    thinking: "There is one number for every start and every end, and some of them even have the same size. So it is natural to take the one you have at hand for another direction, and to forget the star that tells them apart.",
    why: [
      "Ask how much of a state there is in itself. The answer must be 1. Take the list 0.71 and 0.71 i without a star: 0.5 − 0.5 = 0. This state would never be found in itself.",
      "Think of the turning. If the way there turns the arrow to the left, the way back must turn it just as far to the right. The size is the same and the turning is the opposite. That is what the star does.",
    ],
    fix: "Read every amplitude from right to left: first where it starts, then where it ends. If you have the number for the other direction, change the sign of every i.",
    always: "Swap start and end, and every i changes its sign.",
  },
  {
    id: "i-ignored", habit: "sums", name: "Lost an i or a minus sign",
    thinking: "What seems to count is the size of the number. An i or a minus sign beside it looks like a small extra that you can carry along, drop at the end, or put back later.",
    why: [
      "They are directions. The i is a quarter turn, and two of them make half a turn, so i × i = −1. Two ways with 0.5 and −0.5 give nothing together, and with 0.5 and 0.5 they give certainty. The sizes are the same both times.",
      "In a sum the i stands for up, while a plain number stands for across. Draw 3 + 4i on squared paper, 3 to the right and 4 up. The straight line is 5 long, not 7.",
    ],
    fix: "Carry every sign to the end. Replace i × i by −1 at once. For a length take across and up like the sides of a right triangle.",
    always: "An i or a minus is a direction. Carry it to the end.",
  },
  {
    id: "one-part", habit: "part", name: "Left one part out",
    thinking: "One way or one term stands out, and you worked with that. The others are easy to miss, because they are smaller, or because they were there before you started, or because nobody mentions them.",
    why: [
      "The law has one term for every state that can feed this one, and what was there before stays too. Leave out what goes back from 2 to 1, and state 2 only fills while state 1 never empties. Soon there would be more than one molecule.",
      "That is a quick test for every list: do the chances still make 1? If something is missing or too much, a term was left out.",
    ],
    fix: "Count the ways, the terms or the states before you start to multiply. Then write down one line for each.",
    always: "Count the ways first, and then write one line for each.",
  },
  {
    id: "everything-needed", habit: "everyday", name: "Wanted everything on the list",
    thinking: "A good description seems to need everything: every part of the thing, and every way it could be. In daily life more details do make a better picture, and leaving some out feels like cheating.",
    why: [
      "But you leave things out all the time. To say when a train arrives, nobody counts its seats. They are there, and they do not matter for the question.",
      "Here there is a reason in numbers. To stir up what is inside a nucleus takes many thousand electronvolts, and the flipping of ammonia is about 0.0001. What stays in one and the same state all the time turns all arrows alike, and changes no chance.",
    ],
    fix: "Ask what can change in this experiment, with the energy that is there. Those states make the list, and mixtures of them need no place of their own.",
    always: "List what can change here. Leave out what stays the same.",
  },
  {
    id: "state-and-law", habit: "names", name: "Mixed up the state and its law",
    thinking: "Three things lie close together here: the thing itself, the list that describes it now, and the table that moves the list on. In daily life we never tell them apart. A ball is where it is, and that seems to be all.",
    why: [
      "Take two ammonia molecules, one with the nitrogen on top and one with it below. Their lists differ: 1 and 0 for one, 0 and 1 for the other. The table is the same for both, because they are the same kind of molecule.",
      "With balls it is no different. Gravity is the same for all of them, but where a ball is depends on how it was thrown. And here even the exact list gives only chances for what somebody will find.",
    ],
    fix: "Ask whether the question is about now, about how things go on, or about what somebody finds. The list, the table and the chances answer one of these each.",
    always: "The list says now, the table says how it goes on.",
  },
  {
    id: "arrows-balanced", habit: "names", name: "Balanced arrows instead of chances",
    thinking: "What one state loses the other gains, and that is true. So it seems that the amplitudes themselves should make 1 together, or that the two links should be opposite, like money that changes hands.",
    why: [
      "Follow ammonia for a while. The arrow on top has shrunk from 1 to 0.955, and the arrow below has grown from 0 to 0.296. One lost 0.045 and the other gained more than six times as much. Nothing balances here.",
      "Now square them: 0.91 and 0.09, together 1. It is the chances that balance.",
    ],
    fix: "Square the lengths first. Then what one state loses is what the other gains.",
    always: "Chances make 1 together. Arrows do not.",
  },
  {
    id: "hidden-side", habit: "picture", name: "Gave it a hidden place",
    thinking: "Everything you have ever held was at one definite place at every moment. So half and half seems to mean that it is hidden on one of the two sides, or that it sits somewhere between them.",
    why: [
      "Test it. Start with a thousand molecules on top and wait until the chances are half and half. Suppose that 500 were really on top now and 500 really below. Each would begin its flipping anew from there, and after the same wait it would be half and half again.",
      "In truth all thousand are then below. So no molecule had chosen its side. Both arrows were there and went on together.",
    ],
    fix: "Keep both arrows until somebody looks, and let the law move both of them.",
    always: "Until somebody looks, both arrows are there.",
  },
  {
    id: "same-chances", habit: "names", name: "Took equal chances for equal states",
    thinking: "The chances are the same, and chances are all that anybody can measure. So it seems that the states must be the same too, or at least that they will do the same later.",
    why: [
      "The lists 0.71 and 0.71, and 0.71 and 0.71 i, both say half and half. The first stays so for good. The second goes on until the nitrogen is surely on one side. Wait a little, and everybody can see the difference.",
      "Two swings may pass the middle at the same moment, one on its way to the left and one to the right. A photo shows no difference, and a moment later there is a big one.",
    ],
    fix: "Compare two things: the lengths of the arrows, and the angle between them.",
    always: "Look at the angle between the arrows, not only at their lengths.",
  },
  {
    id: "always-flips", habit: "everyday", name: "Thought that it always flips",
    thinking: "The flipping is the great news about ammonia, billions of times a second. So it seems that every ammonia molecule does it all the time, whatever state it is in.",
    why: [
      "Hang two equal weights on strings, side by side from a slack cord. Push one of them alone, and the motion wanders over to the other and back. Now push both together the same way. They swing side by side, and nothing wanders. The cord is the same as before, only the start is different.",
      "Flipping needs two hands that turn at different rates. In the added mixture there is only one hand, and one hand cannot drift apart from itself.",
    ],
    fix: "Split the start into sum and difference. Only if both are there does anything go back and forth.",
    always: "One hand alone never flips. Look for two.",
  },
  {
    id: "grows-on", habit: "scaling", name: "Let it go on as it began",
    thinking: "You used one simple rule from the beginning to the end, such as twice the time, twice as much. For short times or for steady things such a rule works well, so it is tempting to go on with it.",
    why: [
      "Go on far enough, and the chance would pass 100 percent. That cannot be, so the rule must bend before.",
      "It bends because what goes over is fed by what is left. With A t/ħ = 0.1 the chance is 1 percent, at 0.2 it is 4, at 0.5 it is 23 and not 25, and at 1 it is 71 and not 100. The sine knows about this.",
    ],
    fix: "For the chance use the sine squared. The square of the time is good only as long as the chance is small.",
    always: "A chance cannot grow past 1, so its rule must bend.",
  },
  {
    id: "there-and-back", habit: "part", name: "Mixed up over with over and back",
    thinking: "Over, and over and back: both sound like one flip, and only a factor of 2 lies between them. You had the right idea and took the other one of the two.",
    why: [
      "Think of a child on a swing. When it is back at the start, one full round is over. On the far side only half of it is over.",
      "The same here. The chance to have gone over is sin²(A t/ħ). It is 1 when the angle is 90°, and it is back at 0 at 180°. So over takes half as long as over and back.",
    ],
    fix: "Write down which time is given, and draw the curve: 0 at the start, 1 in the middle, 0 at the end.",
    always: "Over is half of over and back. Say which one you mean.",
  },
  {
    id: "half-the-gap", habit: "names", name: "Mixed up A and the gap",
    thinking: "The link is A, and the levels are E₀ − A and E₀ + A. So A stands in both of them, and it looks like the distance between the two.",
    why: [
      "Put in numbers. With E₀ = 100 and A = 3 the levels are 97 and 103. They lie 6 apart, and that is twice 3.",
      "A is how far each level has moved away from the middle. A photon has to bring the whole step, from the lower one up to the upper one.",
    ],
    fix: "Draw three lines: E₀ in the middle, one level below and one above. A is from the middle to a level, and 2A is from level to level.",
    always: "From the middle it is A, from level to level it is 2A.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost a factor in the units",
    thinking: "Some factors hide in small signs. A radian is about 57 degrees, one full turn is 6.28 radians, and ħ is h divided by 6.28. The number that comes out looks just as good either way.",
    why: [
      "Test the angle. The sine of a quarter turn is 1. If your calculator says that the sine of 1.57 is 0.027, it is set to degrees.",
      "And h goes with full turns, while ħ goes with radians. E t/h says how many turns the arrow has made, and E t/ħ says how many radians. The second number is 6.28 times the first, for the very same arrow.",
    ],
    fix: "Write the unit behind every number: turns, radians or degrees. h belongs to turns and ħ to radians.",
    always: "h goes with turns, ħ with radians. Check the calculator.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the rule over",
    thinking: "You had the right numbers, and then divided where you should multiply, or the other way around. With h, ħ and powers of ten in the rule, it turns over easily.",
    why: [
      "Make one number huge and ask what must happen. A stronger link makes the flipping quicker, so with a huge A the time must be tiny. If your way gives a long time, it is turned over.",
      "The units tell too. An energy divided by h is so many times a second. h divided by an energy is a time.",
    ],
    fix: "Before you trust a rule, say it in words: more of this gives more or less of that?",
    always: "Make one number huge and see where the answer goes.",
  },
];

/** A complex number: the part across and the part up. */
type C = readonly [number, number];
const times = ([a, b]: C, [c, d]: C): C => [a * c - b * d, a * d + b * c];
const size2 = ([a, b]: C): number => a * a + b * b;
/** "2i", "0.8 i", "−i". */
const up = (x: number): string => { const s = num(Math.abs(x)); return `${x < 0 ? "−" : ""}${s === "1" ? "i" : s.includes(".") ? `${s} i` : `${s}i`}`; };
const show = ([x, y]: C): string => (y === 0 ? num(x) : x === 0 ? up(y) : `${num(x)} ${y < 0 ? "−" : "+"} ${up(Math.abs(y))}`);
const root = (x: number): string => { const s = num(x); return s.includes("×") ? `√(${s})` : `√${s}`; };
const signed = (x: number): string => (x < 0 ? `(${num(x, 4)})` : num(x, 4));
/** "1 trillionth of a second", "2.5 trillionths of a second". */
const ps = (t: number): string => `${num(t)} ${t === 1 ? "trillionth" : "trillionths"} of a second`;

/** Follows the law of change in many tiny steps, with ħ = 1: a table, a list to start with, and a time. */
function follow(table: C[][], start: C[], time: number, steps = 300): C[] {
  const rate = (c: C[]) => table.map((row): C => { let [x, y] = [0, 0]; row.forEach((h, k) => { const [p, q] = times(h, c[k]); x += p; y += q; }); return [y, -x]; });
  const go = (c: C[], d: C[], t: number) => c.map(([x, y], k): C => [x + d[k][0] * t, y + d[k][1] * t]);
  let c = start;
  for (let i = 0; i < steps; i++) c = go(c, rate(go(c, rate(c), time / steps / 2)), time / steps);
  return c;
}
/** Two states with a link −1, and the energies d and −d. */
const pair = (d = 0): C[][] => [[[d, 0], [-1, 0]], [[-1, 0], [-d, 0]]];
const TOP: C[] = [[1, 0], [0, 0]];
/** The chance for state 2 after the angle x = A t/ħ, stepped along by the law. */
const over = (x: number, start = TOP): number => size2(follow(pair(), start, x)[1]);
/** The first time at which the chance for state 2 is greatest, for a link A with ħ = `hbar`: walk until it falls again. */
function firstTop(A: number, hbar: number): number {
  const dt = (0.002 * hbar) / A;
  let c = TOP, was = -1, t = 0;
  while (size2(c[1]) > was) { was = size2(c[1]); c = follow(pair(), c, 0.002, 1); t += dt; }
  return t - dt;
}

/** Lengths whose squares make 1. */
const LISTS = [[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const;
const THREES = [[0.48, 0.64, 0.6], [0.36, 0.48, 0.8], [0.48, 0.36, 0.8], [0.8, 0.36, 0.48], [0.64, 0.48, 0.6], [0.8, 0.48, 0.36], [0.6, 0.64, 0.48]] as const;
/** How much of χ is in φ, found without multiplying lists: which share of χ comes nearest to φ, and how far off is it still? */
function nearness(phi: C[], chi: C[]): number {
  const off = (x: number, y: number) => phi.reduce((sum, [a, b], k) => { const [p, q] = times([x, y], chi[k]); return sum + (a - p) ** 2 + (b - q) ** 2; }, 0);
  const best = (f: (z: number) => number) => solve((z) => f(z + 0.01) - f(z - 0.01), -2, 2);
  return 1 - off(best((x) => off(x, 0)), best((y) => off(0, y)));
}
/** The square of a sum of arrows, found as the loudness of swings: add them at every moment of one round and take the average. */
const loudness = (arrows: [size: number, angle: number][]): number => {
  let sum = 0;
  for (let i = 0; i < 360; i++) sum += arrows.reduce((x, [size, angle]) => x + size * Math.cos((2 * Math.PI * i) / 360 + angle), 0) ** 2;
  return sum / 180;
};
const THINGS = [
  ["An electron", "1 is spin up, 2 is spin down"], ["A photon", "1 is light that swings upright, 2 is light that swings level"], ["An ammonia molecule", "1 is nitrogen on top, 2 is nitrogen below"],
  ["A quantum bit", "1 and 2 are its two levels"], ["A neutron", "1 and 2 are two ways through a crystal"], ["An electron", "1 and 2 are two tiny boxes on a chip"], ["A silver atom", "1 is the upper beam behind a magnet, 2 is the lower one"],
] as const;

const overlap: Idea = {
  id: "overlap", name: "How much of one state is in another",
  spot: "You are given lists of amplitudes. You are asked for a chance, for a missing arrow, or how likely a thing in one state is found in another.",
  teach: [
    "Two friends give marks to the same two songs. Amara gives 0.8 and 0.6, Ben gives 0.96 and 0.28. How alike is their taste? Multiply the two marks for each song and add: 0.77 + 0.17 = 0.94. That is close to 1, so they like nearly the same music. If Ben gives 0.6 and −0.8, it is 0.48 − 0.48 = 0. They have nothing in common.",
    "⟨χ | φ⟩ does just this. It lays one list beside the other and says how well they agree. The square of that number is the chance that a thing in the state φ is found to be a χ. For a state and itself it must be 1. That is why the squares in a list always make 1.",
    "But amplitudes are arrows and have directions too. To compare two clock hands you ask for the angle between them, so you take one angle away from the other. Multiplying adds angles. So first turn one list backward, by changing the sign of every i. That is the star. Then two hands that point the same way give the angle zero and count in full.",
  ],
  see: {
    demo: { plot: "halfamp" },
    guess: "How much of \"up\" is there in a spin whose machine was tilted? This graph shows both numbers of the list, the one for up and the one for down. With 0° the list is 1 and 0. Guess the two at 90°, and the tilt at which nothing of up is left. Then move the tilt to read off.",
    saw: "At 90° the amplitude for up is 0.71, and the chance is 50%. Nothing of up is left at 180°, where the spin is down. The curve for down lies below zero there. That minus is only a direction, and the square does not see it. Square both curves at any tilt and add: it always makes 1.",
  },
  plan: [
    "Write the two lists one under the other. The list of the state in which the trip ends, ⟨χ |, gets the star: change the sign of every i in it.",
    "Multiply the matching numbers, one product for each base state. Replace i × i by −1.",
    "Add the products, across with across and up with up.",
    "Square the length of the sum. Check that the result lies between 0 and 1.",
  ],
  say: {
    ask: "What does the number ⟨χ | φ⟩ tell you, and how do you get it from two lists?",
    points: ["It says how much of χ there is in φ", "Multiply matching numbers and add", "The list of χ gets a star, because its numbers are needed in the other direction", "Its square is the chance to find χ"],
    model: "It is the amplitude to find a thing in the state χ when it starts in the state φ, so it says how well the two states agree. I multiply the matching numbers of the two lists and add. The list of χ needs the star first, because I want the amplitudes that end in χ and not those that start there. Then I square the length, and that is the chance.",
  },
  step: "What makes a good list",
  before: { lesson: "algebra", what: "numbers with two parts, and why i × i is −1" },
  make: (r, level): Made | null => {
    const [who, states] = r.pick(THINGS), here = `(Here ${states}.)`, it = `the ${who.replace(/^An? /, "")}`;
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const x = r.int(1, 9) / 10, y = (r.sign() * r.int(1, 9)) / 10, k = r.pick([1, 2] as const), value = 100 * (x * x + y * y);
        if (value > 92 || Math.abs(Math.abs(y) - x) < 0.05) return null;
        return {
          question: `${who} is in a state with C${k === 1 ? "₁" : "₂"} = ${show([x, y])}. ${here} What is the chance, in percent, to find it in state ${k}?`,
          right: { value, why: `The arrow is ${num(x)} across and ${num(Math.abs(y))} ${y < 0 ? "down" : "up"}. The square of its length is ${num(x * x)} + ${num(y * y)} = ${num(value / 100)}.` },
          wrong: [
            { value: 100 * (x * x - y * y), why: `You squared the number as it stands, and i × i gave a minus. For the length take the number times its conjugate, and both squares are plus.`, mistake: "swapped", work: [`${num(x)}² − ${num(Math.abs(y))}² = ${num(x * x - y * y)}`] },
            { value: 100 * (x + Math.abs(y)) ** 2, why: "You added the two parts like plain numbers. One goes across and the other goes up, so they are the sides of a right triangle.", mistake: "i-ignored", work: [`(${num(x)} + ${num(Math.abs(y))})² = ${num((x + Math.abs(y)) ** 2)}`] },
            { value: 100 * Math.hypot(x, y), why: "That is the length of the arrow. The chance is its square.", mistake: "stopped-early", work: [`√(${num(x * x)} + ${num(y * y)}) = ${num(Math.hypot(x, y))}`] },
            { value: 100 * x * x, why: "You used only the part without i. The part with i makes the arrow longer too.", mistake: "one-part", work: [`${num(x)}² = ${num(x * x)}`] },
          ],
          typed: { unit: "%", hint: "How long is the arrow? Take the two parts like the sides of a right triangle, and square the length." },
          solution: [`The number ${show([x, y])} is an arrow, ${num(x)} across and ${num(Math.abs(y))} ${y < 0 ? "down" : "up"}.`, `By Pythagoras the square of its length is ${num(x)}² + ${num(Math.abs(y))}² = ${num(x * x)} + ${num(y * y)} = ${num(value / 100)}.`, `The square of the length is the chance: ${num(value)} percent.`],
          sense: `The other state has the rest, ${num(100 - value)} percent.`,
          proof: () => { const angle = Math.atan2(y, x); return 100 * (x / Math.cos(angle)) ** 2; },
        };
      }
      if (kind === 1) {
        const p = r.int(2, 18) * 5, a = round(Math.sqrt(p / 100), 2), rest = 1 - a * a, value = Math.sqrt(rest), k = r.pick([1, 2] as const), [k1, k2] = k === 1 ? ["C₁", "C₂"] : ["C₂", "C₁"], tail = r.pick(["", " i"]);
        return {
          question: `${who} is in a state with ${k1} = ${num(a)}${tail}. ${here} How long is the arrow ${k2}?`,
          right: { value, why: `The chances make 1. State ${k} has ${num(a)}² = ${num(a * a)}, so ${num(rest)} is left, and the arrow is ${root(rest)} = ${num(value)} long.` },
          wrong: [
            { value: 1 - a, why: "You made the two arrows add up to 1. It is their squares, the chances, that make 1.", mistake: "arrows-balanced", work: [`1 − ${num(a)} = ${num(1 - a)}`] },
            { value: rest, why: "That is the chance for the other state. The arrow is its square root.", mistake: "stopped-early", work: [`1 − ${num(a)}² = ${num(rest)}`] },
            { value: a, why: "That is the arrow you were given. The other one belongs to the chance that is left. The two are equally long only if the chances are half and half.", mistake: "one-part", work: [`${k1} is ${num(a)} long, and so ${k2} would be as long.`] },
          ],
          typed: { unit: "", hint: "The two chances make 1 together. First find the chance that is left." },
          solution: [`The chance for state ${k} is the square of the length: ${num(a)}² = ${num(a * a)}.${tail ? " (The i only turns the arrow.)" : ""}`, `The thing must be found somewhere, so the other state has 1 − ${num(a * a)} = ${num(rest)}.`, `That is a chance. The arrow is its root: ${root(rest)} = ${num(value)}.`],
          sense: `Together the two arrows are ${num(a + value)} long, more than 1. That is as it should be. Only the squares make 1.`,
          proof: () => solve((c) => a * a + c * c - 1, 0, 1),
        };
      }
      const w1 = r.int(10, 60) / 100, w2 = (r.sign() * r.int(10, 45)) / 100, sum = w1 + w2, value = 100 * sum * sum;
      if (Math.abs(sum) > 0.98 || value < 1 || Math.abs(Math.abs(w1) - Math.abs(w2)) < 0.04) return null;
      return {
        question: `${who} is in the state φ. ${here} You want to know whether it is found in the state χ. By way of 1 the amplitude is ${num(w1)}, and by way of 2 it is ${num(w2)}. Nothing records the way. What is the chance for χ, in percent?`,
        right: { value, why: `The two ways add as arrows: ${num(w1)} ${w2 < 0 ? "−" : "+"} ${num(Math.abs(w2))} = ${num(sum)}. Squared that is ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (w1 * w1 + w2 * w2), why: "You squared each way by itself and added the chances. That would be right only if something told which way it was.", mistake: "chances-added", work: [`${num(w1)}² + ${num(Math.abs(w2))}² = ${num(w1 * w1 + w2 * w2)}`] },
          { value: 100 * sum, why: "That is the amplitude. The chance is its square.", mistake: "stopped-early", work: [`${num(w1)} ${w2 < 0 ? "−" : "+"} ${num(Math.abs(w2))} = ${num(sum)}`] },
          { value: 100 * Math.max(w1 * w1, w2 * w2), why: "You took the stronger way alone. The other one leads to the same end and counts as well.", mistake: "one-part", work: [`${num(Math.max(w1, Math.abs(w2)))}² = ${num(Math.max(w1 * w1, w2 * w2))}`] },
        ],
        typed: { unit: "%", hint: "Two ways lead to the same end, and nobody knows which one was taken. What adds up, and what do you do at the very end?" },
        solution: ["Both ways end in χ, and nothing records which one was taken. So the arrows add.", `${num(w1)} ${w2 < 0 ? "−" : "+"} ${num(Math.abs(w2))} = ${num(sum)}.`, `Now square: ${num(value / 100)}, or ${num(value)} percent.`],
        sense: w2 < 0 ? `The second way takes away from the first. With the first alone it would be ${num(100 * w1 * w1)} percent.` : `Together they give more than the two chances added, ${num(100 * (w1 * w1 + w2 * w2))} percent, because both arrows point the same way.`,
        proof: () => 100 * loudness([[w1, 0], [Math.abs(w2), w2 < 0 ? Math.PI : 0]]),
      };
    }
    if (level === 2) {
      const [a, b] = r.pick(LISTS), [c, d] = r.pick(LISTS), sb = r.sign(), sd = r.sign(), imaginary = r.chance(0.6), part = sb * sd * b * d, amp = a * c + part, value = 100 * amp * amp;
      if (value < 1 || value > 99.5) return null;
      const phi: C[] = imaginary ? [[a, 0], [0, sb * b]] : [[a, 0], [sb * b, 0]], chi: C[] = imaginary ? [[c, 0], [0, sd * d]] : [[c, 0], [sd * d, 0]], line = `${num(a * c)} ${part < 0 ? "−" : "+"} ${num(Math.abs(part))} = ${num(amp, 4)}`;
      return {
        question: `${who} is in a state with C₁ = ${num(a)} and C₂ = ${show(phi[1])}. ${here} Another state χ has the list ${num(c)} and ${show(chi[1])}. What is the chance, in percent, to find ${it} in the state χ?`,
        right: { value, why: `${imaginary ? "With the star on the list of χ the" : "The"} two products are ${num(a * c)} and ${num(part)}. Their sum is ${num(amp, 4)}, and squared that is ${num(value / 100)}.` },
        wrong: [
          ...(imaginary ? [{ value: 100 * (a * c - part) ** 2, why: "You forgot the star. The list of χ says how to go from χ to 1 and 2. You need the way into χ, so the i changes its sign.", mistake: "swapped", work: [`${show(chi[1])} × ${sb < 0 ? `(${show(phi[1])})` : show(phi[1])} = ${num(-part)}`, `${num(a * c)} ${-part < 0 ? "−" : "+"} ${num(Math.abs(part))} = ${num(a * c - part, 4)}`] }] : []),
          { value: 100 * (a * a * c * c + b * b * d * d), why: "You squared each way first and added the chances. But nothing tells whether it went by way of 1 or of 2.", mistake: "chances-added", work: [`${num(a * c)}² + ${num(b * d)}² = ${num(a * a * c * c + b * b * d * d)}`] },
          { value: 100 * Math.abs(amp), why: "That is the size of the amplitude. Square it to get the chance.", mistake: "stopped-early", work: [`${line}`] },
          { value: 100 * a * a * c * c, why: "You followed only the way through state 1. There is a second one, through state 2.", mistake: "one-part", work: [`${num(c)} × ${num(a)} = ${num(a * c)}`, `${num(a * c)}² = ${num(a * a * c * c)}`] },
        ],
        typed: { unit: "%", hint: `Multiply matching numbers${imaginary ? ", with the star on the list of χ" : ""}, add the two products, and square at the end.` },
        solution: [
          ...(imaginary ? [`We need the amplitudes that end in χ, so change the sign of the i in its list: ⟨χ | 1⟩ = ${num(c)} and ⟨χ | 2⟩ = ${show([0, -sd * d])}.`] : [`The list of χ has no i in it, so the star changes nothing: ⟨χ | 1⟩ = ${num(c)} and ⟨χ | 2⟩ = ${num(sd * d)}.`]),
          `By way of 1: ${num(c)} × ${num(a)} = ${num(a * c)}.`,
          `By way of 2: ${imaginary ? show([0, -sd * d]) : num(sd * d)} × ${sb < 0 ? `(${show(phi[1])})` : show(phi[1])} = ${num(part)}.${imaginary ? " Here i × i = −1 came in." : ""}`,
          `Add the two ways: ${line}.`,
          `Square it: ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: value > 80 ? "The two lists are nearly the same, so a high chance is what we expect." : value < 20 ? "The two states have little in common." : "The two states agree in part.",
        proof: () => 100 * nearness(phi, chi),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [a, b] = r.pick(LISTS), [p, q] = r.pick(LISTS), [c, d] = r.pick(LISTS), sq = r.sign(), sd = r.sign(), phi: C[] = [[a, 0], [b * p, sq * b * q]], chi: C[] = [[c, 0], [sd * d, 0]];
      const x = a * c + sd * d * b * p, y = sd * d * b * q * sq, value = 100 * (x * x + y * y);
      if (value < 2 || a === 0.28 || p === 0.28) return null;
      return {
        question: `${who} is in a state with C₁ = ${num(a)} and C₂ = ${show(phi[1])}. ${here} A second state χ has the list ${num(c)} and ${num(sd * d)}. What is the chance, in percent, to find ${it} in the state χ?`,
        right: { value, why: `The sum of the two ways is ${show([round(x, 4), round(y, 4)])}. The square of its length is ${num(x * x, 4)} + ${num(y * y, 4)} = ${num(value / 100, 4)}.` },
        wrong: [
          { value: 100 * x * x, why: "You squared only the part across. The sum also has a part with i, and it makes the arrow longer.", mistake: "one-part", work: [`${signed(x)}² = ${num(x * x)}`] },
          { value: 100 * (a * c + sd * d * b) ** 2, why: `You used the length of C₂, which is ${num(b)}, as if it pointed across like C₁. It points partly ${sq < 0 ? "down" : "up"}, and that part does not join in line.`, mistake: "i-ignored", work: [`${num(a * c)} ${sd < 0 ? "−" : "+"} ${num(b * d)} = ${num(a * c + sd * d * b)}`, `Squared: ${num((a * c + sd * d * b) ** 2)}`] },
          { value: 100 * (a * a * c * c + b * b * d * d), why: "You added the chances of the two ways. The arrows must be added first, across with across and up with up.", mistake: "chances-added", work: [`${num(a * c)}² + ${num(b * d)}² = ${num(a * a * c * c + b * b * d * d)}`] },
          { value: 100 * Math.hypot(x, y), why: "That is the length of the sum. The chance is its square.", mistake: "stopped-early", work: [`√(${num(x * x)} + ${num(y * y)}) = ${num(Math.hypot(x, y))}`] },
        ],
        typed: { unit: "%", hint: "Multiply the matching numbers. Add across with across and up with up. Then square the length of what comes out." },
        solution: [
          "The list of χ has no i, so its star changes nothing.",
          `By way of 1: ${num(c)} × ${num(a)} = ${num(a * c)}. This arrow points across.`,
          `By way of 2: ${num(sd * d)} × (${show(phi[1])}) = ${show([round(sd * d * b * p, 5), round(y, 5)])}. This one is slanted.`,
          `Add across with across: ${num(a * c)} ${sd < 0 ? "−" : "+"} ${num(d * b * p)} = ${num(x, 4)}. The part with i has no partner, so it stays ${up(round(y, 4))}.`,
          `Square the length: ${num(x * x, 4)} + ${num(y * y, 4)} = ${num(value / 100, 4)}, or ${num(value)} percent.`,
        ],
        sense: `If both arrows pointed the same way it would be ${num(100 * (a * c + d * b) ** 2)} percent, and if they were opposite ${num(100 * (a * c - d * b) ** 2)}. The answer has to lie between.`,
        proof: () => 100 * nearness(phi, chi),
      };
    }
    if (kind === 1) {
      const p = r.pick([4, 9, 10, 16, 20, 25, 30, 36, 40]), q = r.pick([4, 10, 16, 20, 25, 30, 36, 45, 49, 60, 64]), most = r.chance(0.5), a = Math.sqrt(p / 100), b = Math.sqrt(1 - p / 100), c = Math.sqrt(q / 100), d = Math.sqrt(1 - q / 100), low = (a * c - b * d) ** 2, high = (a * c + b * d) ** 2, value = 100 * (most ? high : low);
      if (value < 1 || value > 99) return null;
      return {
        question: `${who} would be found in state 1 with ${p} percent and in state 2 with ${100 - p} percent. ${here} For another state χ these two chances are ${q} and ${100 - q} percent. Nobody knows the angles between the arrows. What is the ${most ? "greatest" : "smallest"} chance, in percent, that ${it} could have to be found in the state χ?`,
        right: { value, why: `The two ways have the lengths √(${num(p / 100)} × ${num(q / 100)}) = ${num(a * c)} and √(${num(1 - p / 100)} × ${num(1 - q / 100)}) = ${num(b * d)}. When they point ${most ? "the same way they add" : "opposite ways they take away from each other"}: ${num(Math.sqrt(value / 100))}, squared ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (a * a * c * c + b * b * d * d), why: "You multiplied and added the chances. That is right only if something records the way through 1 or 2. The arrows can do more, in both directions.", mistake: "chances-added", work: [`${num(p / 100)} × ${num(q / 100)} + ${num(1 - p / 100)} × ${num(1 - q / 100)} = ${num(a * a * c * c + b * b * d * d)}`] },
          { value: 100 * Math.sqrt(value / 100), why: "That is the amplitude. One step is left, the square.", mistake: "stopped-early", work: [`${num(b * d, 4)} ${most ? "+" : "−"} ${num(a * c, 4)} = ${num(b * d + (most ? 1 : -1) * a * c, 4)}`] },
          { value: 100 * Math.max(a * c, b * d) ** 2, why: "You took the stronger way alone. The other one is always there too, and its arrow helps or takes away.", mistake: "one-part", work: [`${num(Math.max(a * c, b * d))}² = ${num(Math.max(a * c, b * d) ** 2)}`] },
        ],
        typed: { unit: "%", hint: "Take the roots to get the lengths of all four arrows. Then ask how the two ways must point to give the most or the least." },
        solution: [
          `The lengths are the roots of the chances: ${num(a)} and ${num(b)} for the first, ${num(c)} and ${num(d)} for χ.`,
          `By way of 1 the arrow is ${num(a)} × ${num(c)} = ${num(a * c)} long, and by way of 2 it is ${num(b)} × ${num(d)} = ${num(b * d)}.`,
          `The angle between them can be anything. The sum is ${most ? "longest when they point the same way" : "shortest when they point opposite ways"}: ${num(Math.sqrt(value / 100))}.`,
          `Square it: ${num(value)} percent.`,
        ],
        sense: `Every chance from ${num(100 * low, 2)} to ${num(100 * high, 2)} percent is possible. The chances alone do not say all there is to a state.`,
        proof: () => { let found = most ? 0 : 1; for (let i = 0; i < 360; i++) { const t = (i * Math.PI) / 180, now = nearness([[a, 0], [b, 0]], [[c, 0], [d * Math.cos(t), d * Math.sin(t)]]); found = most ? Math.max(found, now) : Math.min(found, now); } return 100 * found; },
      };
    }
    const one = r.shuffle(r.pick(THREES)), two = r.shuffle(r.pick(THREES)), signs = [r.sign(), r.sign()], phi = [one[0], signs[0] * one[1], signs[1] * one[2]], products = phi.map((x, k) => x * two[k]), sum = products.reduce((x, y) => x + y), value = 100 * sum * sum;
    if (value < 2 || value > 98) return null;
    const [what, it3] = r.pick([["An atom of spin one has three base states: up, middle and down", "atom"], ["An electron can sit in one of three tiny boxes in a row", "electron"], ["An extra electron can sit on one of three groups of a molecule", "electron"]] as const);
    return {
      question: `${what}. Its list is ${phi.map((x) => num(x)).join(", ").replace(/, ([^,]+)$/, " and $1")}. Another state χ has the list ${two.map((x) => num(x)).join(", ").replace(/, ([^,]+)$/, " and $1")}. What is the chance, in percent, to find the ${it3} in the state χ?`,
      right: { value, why: `Three base states, three ways. The products are ${products.map((x) => num(x)).join(", ").replace(/, ([^,]+)$/, " and $1")}. Their sum is ${num(sum, 4)}, and squared ${num(value / 100)}.` },
      wrong: [
        { value: 100 * products.reduce((x, y) => x + y * y, 0), why: "You squared each way and added the chances. The three ways cannot be told apart, so the arrows add first.", mistake: "chances-added", work: [`${products.map((x) => `${num(Math.abs(x))}²`).join(" + ")} = ${num(products.reduce((x, y) => x + y * y, 0))}`] },
        { value: 100 * (products[0] + products[1]) ** 2, why: "Two of the three ways are in it. The third base state is a way too.", mistake: "one-part", work: [`${num(products[0])} ${products[1] < 0 ? "−" : "+"} ${num(Math.abs(products[1]))} = ${num(products[0] + products[1])}`, `Squared: ${num((products[0] + products[1]) ** 2)}`] },
        { value: 100 * Math.abs(sum), why: "That is the size of the amplitude. Square it.", mistake: "stopped-early", work: [`The sum of the three products is ${num(sum, 4)}.`] },
        ...(signs[0] + signs[1] < 2 ? [{ value: 100 * products.reduce((x, y) => x + Math.abs(y), 0) ** 2, why: "You left out the minus signs. An arrow with a minus points the other way, and it takes away.", mistake: "i-ignored", work: [`${products.map((x) => num(Math.abs(x))).join(" + ")} = ${num(products.reduce((x, y) => x + Math.abs(y), 0), 4)}`] }] : []),
      ],
      typed: { unit: "%", hint: "The rule is the same as for two base states, only with one more way." },
      solution: [
        "With three base states there are three ways to get to χ, one through each. None of the numbers has an i, so the star changes nothing.",
        `The products are ${products.map((x, k) => `${num(two[k])} × ${signed(phi[k])} = ${num(x)}`).join(", ")}.`,
        `Add them: ${products.map((x, k) => (k === 0 ? num(x) : `${x < 0 ? "−" : "+"} ${num(Math.abs(x))}`)).join(" ")} = ${num(sum, 4)}.`,
        `Square it: ${num(value / 100)}, or ${num(value)} percent.`,
      ],
      sense: "However long the lists are, the rule stays the same: multiply matching numbers, add, and square at the end.",
      proof: () => 100 * nearness(phi.map((x): C => [x, 0]), two.map((x): C => [x, 0])),
    };
  },
};

/** Things that act as a device with two ways in and two ways out: they stay with a plain number and go over with an i. */
const DEVICES = [
  ["A mirror lets a part of the light through and throws the rest upward. State 1 is light that runs to the right, state 2 is light that runs upward", "photon"],
  ["A microwave pulse acts on a quantum bit with the levels 1 and 2", "bit"],
  ["A short stay in a magnetic field acts on a spin. State 1 is up, state 2 is down", "spin"],
  ["Two glass threads run side by side for a short stretch, and light leaks from one to the other. State 1 is light in the left thread, state 2 is light in the right one", "photon"],
  ["A thin crystal sends a part of the neutrons into a second beam. The straight beam is state 1, the other one is state 2", "neutron"],
] as const;
/** The chance to come out in state 2, for devices taken as short waits of a flipping molecule. */
const waits = (angles: number[], start = TOP): number => over(angles.reduce((x, y) => x + y, 0), start);

const devices: Idea = {
  id: "devices", name: "Two devices in a row",
  spot: "Something passes a device, or several, and you know with which amplitudes it stays or goes over. You are asked where it comes out.",
  teach: [
    "Put on headphones that cancel noise. The sound of the airplane reaches your ear by two ways: straight through the shell, and by way of a small loudspeaker that plays the same sound upside down. Two sounds, and together they make silence. What counts is not how much comes by each way, but whether the two push the same way when they meet.",
    "Devices for atoms and light work like that. Each device is a small table: with this amplitude a thing stays, with that one it goes over. To follow it through several devices, write down every way from the start to the end you ask for. Along one way the amplitudes multiply, because one thing happens after another. At the end the ways add.",
    "Small numbers show the surprise. In the first device a thing stays with 0.6 and goes over with 0.8 i, in the second with 0.8 and 0.6 i. To end where it began it can stay twice, 0.6 × 0.8 = 0.48, or go over and back, 0.8 i × 0.6 i = −0.48. The sum is 0, so it never comes out there. Yet each way alone would bring it there with 23 percent.",
    "If somebody checks between the devices, the ways can be told apart. Then nothing cancels any more, and the chances add as in daily life.",
  ],
  see: {
    demo: { plot: "arrows" },
    guess: "Two ways lead to the same end. Alone, the first would give a chance of 1 on this scale. Let the second be just as strong. What do both together give when their arrows point the same way, at 0°, and what when they are opposite, at 180°? Guess again for a second way of half the strength.",
    saw: "Equal ways give 4 and 0. With half the strength it is 2.25 and 0.25. The flat line is what you get if something records the way: 2, and then 1.25. Only then may you add the chances.",
  },
  plan: [
    "Write down where it starts and where it must end.",
    "List every way in between, through each base state. With two devices there are two ways.",
    "Multiply the amplitudes along each way. Two i's make −1.",
    "Add the ways, if nothing records which one was taken. If something does, square each one first.",
    "Square the length of the sum.",
  ],
  say: {
    ask: "Two devices in a row each toss a coin, and yet the end result is certain. How can that be?",
    points: ["Two ways lead to each end", "Along a way the amplitudes multiply, and two i's make a minus", "The ways add as arrows and cancel at one end", "At the other end they point the same way"],
    model: "A coin that is tossed has already fallen on one side before the second toss. Here nothing records what happened in the middle, so both ways are still open. For coming out in state 1 there is stay and stay, and there is over and back. The two i's make the second one a minus, and the arrows cancel. For state 2 both ways point the same way, and so everything comes out there.",
  },
  step: "Two tosses of a coin",
  before: { lesson: "amplitudes", what: "why arrows are multiplied along a way and added for different ways" },
  make: (r, level): Made | null => {
    const [story, thing] = r.pick(DEVICES), [c, s] = r.pick(LISTS), x = Math.atan2(s, c), table = `The amplitude to stay is ${num(c)}, and the amplitude to go over is ${num(s)} i.`;
    if (level === 1) {
      const kind = r.int(0, 2), from = r.pick([1, 2] as const), to = from === 1 ? 2 : 1;
      if (kind === 0) {
        const turn = r.pick([20, 40, 45, 55, 60, 80]), [stay, go] = [round(Math.cos((turn * Math.PI) / 200), 2), round(Math.sin((turn * Math.PI) / 200), 2)], wantStay = r.chance(0.4), amp = wantStay ? stay : go, value = 100 * amp * amp;
        return {
          question: `${story}. The amplitude to stay is ${num(stay)}, and the amplitude to go over is ${num(go)} i. A ${thing} goes in as state ${from}. What is the chance, in percent, that it comes out as state ${wantStay ? from : to}?`,
          right: { value, why: `It ${wantStay ? "has to stay" : "has to go over"}, with the amplitude ${wantStay ? num(stay) : `${num(go)} i`}. That arrow is ${num(amp)} long${wantStay ? "" : ", since the i only turns it"}, and ${num(amp)}² = ${num(amp * amp)}.` },
          wrong: [
            { value: 100 * amp, why: "You read the amplitude as a chance. Square its length first.", mistake: "stopped-early", work: [`${num(amp)} is ${num(100 * amp)} percent.`] },
            { value: 100 * (wantStay ? go : stay) ** 2, why: `That is the chance to come out as state ${wantStay ? to : from}. Read the table from right to left: first in, then out.`, mistake: "swapped", work: [`${num(wantStay ? go : stay)}² = ${num((wantStay ? go : stay) ** 2)}`] },
            ...(wantStay ? [] : [{ value: -value, why: "You squared the i as well and got a minus. A chance is the square of the length, and the length of 0.5 i is 0.5.", mistake: "i-ignored", work: [`(${num(go)} i)² = −${num(go * go)}`] }]),
          ],
          typed: { unit: "%", hint: "Which of the two amplitudes belongs to this question? How long is that arrow?" },
          solution: [`It goes in as ${from} and must come out as ${wantStay ? from : to}. So it ${wantStay ? "stays, and the amplitude is" : "goes over, and the amplitude is"} ${wantStay ? num(stay) : `${num(go)} i`}.`, `The length of this arrow is ${num(amp)}.${wantStay ? "" : " An i in front turns it by a quarter turn and does not make it longer or shorter."}`, `Square the length: ${num(amp)}² = ${num(amp * amp)}, or ${num(value)} percent.`],
          sense: `The other end gets the rest, about ${num(100 - value, 2)} percent.`,
          proof: () => 100 * (wantStay ? 1 - over(Math.acos(stay)) : over(Math.asin(go))),
        };
      }
      const [c2, s2] = r.pick(LISTS), blocked = r.pick([1, 2] as const), way = blocked === 2 ? c * c2 : s * s2, other = blocked === 2 ? s * s2 : c * c2, value = 100 * way * way;
      if (kind === 1) return value < 1 ? null : {
        question: `${story}. Two of these follow each other. In the first the amplitude to stay is ${num(c)} and to go over ${num(s)} i, in the second it is ${num(c2)} and ${num(s2)} i. A ${thing} goes in as state 1. Between the two, state ${blocked} is blocked: whatever is there is caught. What is the chance, in percent, that it comes out as state 1?`,
        right: { value, why: `Only the way through state ${blocked === 2 ? 1 : 2} is open. Along it the amplitudes multiply, and the length is ${num(blocked === 2 ? c : s)} × ${num(blocked === 2 ? c2 : s2)} = ${num(way)}. Squared that is ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (c * c2 - s * s2) ** 2, why: "You also counted the way that is blocked. It brings nothing here.", mistake: "everything-needed", work: [`${num(c * c2)} − ${num(s * s2)} = ${num(c * c2 - s * s2)}`, `Squared: ${num((c * c2 - s * s2) ** 2)}`] },
          { value: 100 * way, why: "That is the length of the amplitude. Square it.", mistake: "stopped-early", work: [`${num(blocked === 2 ? c : s)} × ${num(blocked === 2 ? c2 : s2)} = ${num(way)}`] },
          { value: 100 * other * other, why: `That is the way through state ${blocked}, and this is the one that is shut.`, mistake: "one-part", work: [`${num(blocked === 2 ? s : c)} × ${num(blocked === 2 ? s2 : c2)} = ${num(other)}`, `Squared: ${num(other * other)}`] },
        ],
        typed: { unit: "%", hint: "Only one way is left. Multiply along it, then square the length." },
        solution: [`State ${blocked} is blocked in the middle, so the only way left is ${blocked === 2 ? "stay and stay" : "over and back"}.`, `Along a way the amplitudes multiply. The length is ${num(blocked === 2 ? c : s)} × ${num(blocked === 2 ? c2 : s2)} = ${num(way)}.`, `Square it: ${num(value / 100)}, or ${num(value)} percent.`],
        sense: "With one way alone nothing can cancel. So here you may also multiply the two chances.",
        proof: () => { const first = over(Math.atan2(s, c)), second = over(Math.atan2(s2, c2)); return 100 * (blocked === 2 ? (1 - first) * (1 - second) : first * second); },
      };
      const [a, b] = r.pick(LISTS), stay = c * a, came = s * b, amp = stay - came, chance = 100 * amp * amp;
      return Math.abs(amp) < 0.05 ? null : {
        question: `${story}. ${table} A ${thing} goes in with the list C₁ = ${num(a)} and C₂ = ${num(b)} i. What is the new C₁?`,
        right: { value: amp, why: `What stays is ${num(c)} × ${num(a)} = ${num(stay)}. What comes over from 2 is ${num(s)} i × ${num(b)} i = −${num(came)}. Together ${num(amp)}.` },
        wrong: [
          { value: stay + came, why: "You let i × i be +1. It is −1, so what comes over from state 2 takes away.", mistake: "i-ignored", work: [`${num(stay)} + ${num(came)} = ${num(stay + came)}`] },
          { value: stay, why: "That is what stays in state 1. Something also comes over from state 2.", mistake: "one-part", work: [`${num(c)} × ${num(a)} = ${num(stay)}`] },
          { value: chance / 100, why: "That is the chance. The question asks for the amplitude itself.", mistake: "stopped-early", work: [`${signed(amp)}² = ${num(chance / 100)}`] },
        ],
        typed: { unit: "", hint: "Two things end in state 1: what stays there, and what comes over from 2. Remember that i × i = −1." },
        solution: ["The new C₁ is collected from both old amplitudes: new C₁ = (stay) × C₁ + (go over) × C₂.", `What stays: ${num(c)} × ${num(a)} = ${num(stay)}.`, `What comes over: ${num(s)} i × ${num(b)} i = −${num(came)}, because i × i = −1.`, `Together ${num(stay)} − ${num(came)} = ${num(amp)}.`],
        sense: `Its square is ${num(chance / 100)}, so ${num(chance)} percent come out in state 1.`,
        proof: () => follow(pair(), [[a, 0], [0, b]], x)[0][0],
      };
    }
    const [c2, s2] = r.pick(LISTS), y = Math.atan2(s2, c2);
    if (level === 2) {
      const end = r.pick([1, 2] as const), one = end === 1 ? c * c2 : c * s2, two = end === 1 ? -s * s2 : s * c2, amp = one + two, value = 100 * amp * amp, same = c === c2, tail = end === 1 ? "" : " i";
      if (value < 1 || value > 99.9) return null;
      return {
        question: `${story}. ${same ? `${table} Two such devices follow each other.` : `Two of these follow each other. In the first the amplitude to stay is ${num(c)} and to go over ${num(s)} i, in the second it is ${num(c2)} and ${num(s2)} i.`} A ${thing} goes in as state 1, and nobody checks in between. What is the chance, in percent, that it comes out as state ${end}?`,
        right: { value, why: `The two ways are ${num(one)}${tail} and ${num(two)}${tail}. Added they give ${num(amp, 4)}${tail}, and the square of the length is ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (one * one + two * two), why: "You added the chances of the two ways. That is what happens if somebody checks in between, and nobody does.", mistake: "chances-added", work: [`${num(Math.abs(one))}² + ${num(Math.abs(two))}² = ${num(one * one + two * two)}`] },
          ...(end === 1 ? [{ value: 100 * (one - two) ** 2, why: "You let i × i be +1. The two i's on the way over and back make −1, so this way takes away.", mistake: "i-ignored", work: [`${num(one)} + ${num(-two)} = ${num(one - two)}`] }] : []),
          { value: 100 * Math.abs(amp), why: "That is the length of the amplitude. Square it.", mistake: "stopped-early", work: [`The two ways add up to ${num(amp, 4)}${tail}.`] },
          { value: 100 * one * one, why: `You followed only the first way, ${end === 1 ? "stay and stay" : "stay, then over"}. There is a second one through state 2.`, mistake: "one-part", work: [`${num(c)} × ${num(end === 1 ? c2 : s2)} = ${num(one)}`, `Squared: ${num(one * one)}`] },
        ],
        typed: { unit: "%", hint: "Two ways lead to this end, one through each state. Multiply along each, add, and square only then." },
        solution: end === 1 ? [
          "To come out in 1 it can stay twice, or go over and come back.",
          `Stay and stay: ${num(c)} × ${num(c2)} = ${num(one)}.`,
          `Over and back: ${num(s)} i × ${num(s2)} i = ${num(two)}, because i × i = −1.`,
          `Nobody checked, so the arrows add: ${num(one)} − ${num(-two)} = ${num(amp, 4)}.`,
          `Squared: ${num(value / 100)}, or ${num(value)} percent.`,
        ] : [
          "To come out in 2 it can stay and then go over, or go over and then stay.",
          `Stay, then over: ${num(c)} × ${num(s2)} i = ${num(one)} i.`,
          `Over, then stay: ${num(s)} i × ${num(c2)} = ${num(two)} i.`,
          `Both point up, so they add: ${num(amp, 4)} i.`,
          `The square of the length: ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: `The other end gets ${num(100 - value)} percent. ${end === 1 ? "There" : "Here"} the two ways point the same way.`,
        proof: () => 100 * (end === 2 ? waits([x, y]) : 1 - waits([x, y])),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const wave = r.pick([405, 450, 532, 589, 633, 650, 780, 852]), late = r.int(2, 34) / 40, nm = round(late * wave, 3), deg = (360 * nm) / wave, end = r.pick([1, 2] as const), apart = end === 1 ? Math.abs(180 - deg) : Math.min(deg, 360 - deg), value = 100 * Math.cos((apart * Math.PI) / 360) ** 2;
      if (value < 2 || value > 98) return null;
      return {
        question: `Light with a wavelength of ${wave} nm (billionths of a meter) meets a half-silvered mirror. It goes through with the amplitude 1/√2 and is thrown to the side with i/√2. Both beams are led to a second mirror of the same kind. In one of them stands a thin glass that makes the light ${num(nm)} nm late. A photon goes in. What is the chance, in percent, that it leaves on the side where it comes out ${end === 1 ? "if it passes both mirrors or is thrown by both" : "if it passes one mirror and is thrown by the other"}?`,
        right: { value, why: `The glass turns one arrow by ${num(nm)} ÷ ${wave} of a turn, which is ${num(deg, 4)}°. The two arrows of length ½ then stand ${num(apart, 4)}° apart, and their sum has the square ${num(value / 100)}.` },
        wrong: [
          { value: end === 1 ? 0 : 100, why: "That is the result without the glass. The glass turns one of the two arrows, and the balance is gone.", mistake: "one-part", work: [end === 1 ? "½ − ½ = 0" : "½ i + ½ i = i, and squared 1"] },
          { value: 50, why: "You added the two chances of one quarter. But nothing records which way the photon took.", mistake: "chances-added", work: ["(½)² + (½)² = 0.5"] },
          { value: 100 - value, why: end === 1 ? "You left out that two throws bring i × i = −1. Without the glass nothing leaves on this side." : "You put a minus between the two ways. On this side each way has just one i, so without the glass both arrows point the same way.", mistake: "i-ignored", work: [`${end === 1 ? "cos²" : "sin²"} ${num(deg / 2)}° = ${num(1 - value / 100)}`] },
        ],
        typed: { unit: "%", hint: "Two arrows, each ½ long. What is the angle between them without the glass? And by how much does the glass turn one of them?" },
        solution: [
          "Two ways lead to this side, each with an arrow of length 1/√2 × 1/√2 = ½.",
          end === 1 ? "Without the glass they are ½ and i/√2 × i/√2 = −½. They point opposite ways, 180° apart." : "Without the glass both are i/2. They point the same way.",
          `Light that comes ${num(nm)} nm late is ${num(nm)} ÷ ${wave} = ${num(nm / wave)} of a wave behind. That turns its arrow by ${num(deg, 4)}°.`,
          end === 1 ? `Before, the two stood 180° apart. Now it is ${deg < 180 ? `180° − ${num(deg, 4)}°` : `${num(deg, 4)}° − 180°`} = ${num(apart, 4)}°.` : deg <= 180 ? `So the two arrows now stand ${num(apart, 4)}° apart.` : `Measured the short way around, the two arrows now stand 360° − ${num(deg, 4)}° = ${num(apart, 4)}° apart.`,
          `The sum of two arrows of length ½ is as long as the cosine of half that angle: cos ${num(apart / 2, 4)}° = ${num(Math.sqrt(value / 100))}.`,
          `Squared: ${num(value)} percent.`,
        ],
        sense: "Turn it around, and you can measure the thickness of a glass to a few billionths of a meter by counting photons. Such instruments are in daily use.",
        proof: () => 100 * loudness([[0.5, 0], [0.5, (end === 1 ? Math.PI : 0) + (deg * Math.PI) / 180]]),
      };
    }
    if (kind === 1) {
      const share = r.pick([20, 25, 30, 40, 50, 60, 75, 80]), checked = c * c * c2 * c2 + s * s * s2 * s2, free = (c * c2 - s * s2) ** 2, value = share * checked + (100 - share) * free, stayed = 100 * (c * c2) ** 2;
      return {
        question: `${story}. Two of these follow each other. In the first the amplitude to stay is ${num(c)} and to go over ${num(s)} i, in the second it is ${num(c2)} and ${num(s2)} i. Between the two sits a detector. It notes in which state the ${thing} is and lets it go on, but it catches only ${share} percent of them. The others pass unseen. What percentage of all that go in as state 1 comes out as state 1?`,
        right: { value, why: `For those that were seen the chances add: ${num(checked)}. For the unseen the arrows add: ${num(free)}. The mixture is ${num(share / 100)} × ${num(checked)} + ${num(1 - share / 100)} × ${num(free)} = ${num(value / 100)}.` },
        wrong: [
          { value: 100 * free, why: "You added the arrows for all of them. For those that were seen something in the world tells the way, and then the chances add.", mistake: "one-part", work: [`(${num(c * c2)} − ${num(s * s2)})² = ${num(free)}`] },
          { value: 100 * checked, why: "You added the chances for all of them. That is right only for those that the detector noticed.", mistake: "chances-added", work: [`${num(c * c2)}² + ${num(s * s2)}² = ${num(checked)}`] },
          { value: stayed, why: "You followed only the way stay and stay. It can also go over and come back.", mistake: "one-part", work: [`${num(c * c2)}² = ${num(stayed / 100)}`] },
        ],
        typed: { unit: "%", hint: "Work out two chances: one for those that were seen and one for the unseen. Then mix them in the right shares." },
        solution: [
          `The two ways have the arrows ${num(c * c2)} for stay and stay, and ${num(-s * s2)} for over and back.`,
          `Unseen, ${100 - share} percent of them: nothing tells the way, so the arrows add. (${num(c * c2)} − ${num(s * s2)})² = ${num(free)}.`,
          `Seen, ${share} percent: the way is known, so the chances add. ${num(c * c2)}² + ${num(s * s2)}² = ${num(checked)}.`,
          `Together ${num(1 - share / 100)} × ${num(free)} + ${num(share / 100)} × ${num(checked)} = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: "The better the detector sees, the more it behaves like two ordinary coins in a row.",
        proof: () => { const middle = over(x), seen = (1 - middle) * (1 - over(y)) + middle * over(y); return share * seen + (100 - share) * (1 - waits([x, y])); },
      };
    }
    const end = r.pick([1, 2] as const), long = end === 1 ? c ** 3 : -(s ** 3), mixed = round(end === 1 ? -c * s * s : c * c * s), amp = long + 3 * mixed, value = 100 * amp * amp;
    return value < 1 || value > 99.5 ? null : {
      question: `${story}. ${table} Three such devices follow each other. A ${thing} goes in as state 1, and nobody checks on the way. What is the chance, in percent, that it comes out as state ${end}?`,
      right: { value, why: `There are four ways. One ${end === 1 ? "stays three times" : "goes over three times"}, ${num(long)}${end === 1 ? "" : " i"}, and three have ${end === 1 ? "two changes" : "one change"}, ${num(mixed)}${end === 1 ? "" : " i"} each. The sum is ${num(amp)}${end === 1 ? "" : " i"}, and squared ${num(value / 100)}.` },
      wrong: [
        { value: 100 * (long * long + 3 * mixed * mixed), why: "You added the chances of the four ways. Nobody checks, so the arrows add first.", mistake: "chances-added", work: [`${num(Math.abs(long))}² + 3 × ${num(Math.abs(mixed))}² = ${num(long * long + 3 * mixed * mixed)}`] },
        { value: 100 * (long + mixed) ** 2, why: `You counted ${end === 1 ? "the two changes" : "the one change"} only once. ${end === 1 ? "They can happen at the devices 1 and 2, 2 and 3, or 1 and 3" : "It can happen at the first, the second or the third device"}.`, mistake: "one-part", work: [`${num(long)} ${mixed < 0 ? "−" : "+"} ${num(Math.abs(mixed))} = ${num(long + mixed)}`] },
        { value: 100 * (Math.abs(long) + 3 * Math.abs(mixed)) ** 2, why: "You left out the signs. Every pair of i's makes −1 and turns the arrow around.", mistake: "i-ignored", work: [`${num(Math.abs(long))} + 3 × ${num(Math.abs(mixed))} = ${num(Math.abs(long) + 3 * Math.abs(mixed))}`] },
        { value: 100 * Math.abs(amp), why: "That is the length of the amplitude. Square it.", mistake: "stopped-early", work: [`The four ways add up to ${num(amp)}${end === 1 ? "" : " i"}.`] },
      ],
      typed: { unit: "%", hint: `How many ways through three devices end in state ${end}? Count the changes on each.` },
      solution: [
        end === 1 ? "To end in 1 the number of changes must be even: none, or two." : "To end in 2 the number of changes must be odd: one, or three.",
        end === 1 ? `No change: ${num(c)} × ${num(c)} × ${num(c)} = ${num(long)}.` : `Three changes: (${num(s)} i) × (${num(s)} i) × (${num(s)} i) = ${num(long)} i, because i × i × i = −i.`,
        end === 1 ? `Two changes: ${num(c)} × (${num(s)} i) × (${num(s)} i) = ${num(mixed)}. There are three such ways: 1 and 2, 2 and 3, 1 and 3.` : `One change: ${num(c)} × ${num(c)} × ${num(s)} i = ${num(mixed)} i. It can happen at each of the three devices, so there are three such ways.`,
        `Add all four: ${num(long)} ${mixed < 0 ? "−" : "+"} 3 × ${num(Math.abs(mixed))} = ${num(amp)}${end === 1 ? "" : ", all with an i"}.`,
        `Squared: ${num(value / 100)}, or ${num(value)} percent.`,
      ],
      sense: `The other end gets ${num(100 - value)} percent. Work it out the same way as a check: together it must be 100.`,
      proof: () => 100 * (end === 2 ? waits([x, x, x]) : 1 - waits([x, x, x])),
    };
  },
};

const pickStates: Idea = {
  id: "pick-states", name: "Which states belong on the list", concept: true,
  spot: "You are asked how many base states are needed, whether some may be left out, or whether another choice would do as well.",
  teach: [
    "Say you want to tell a friend about the lamp in your room. On or off: two words are enough. You do not mention the color of the walls, for it stays the same whatever the lamp does. If the bulb can burn out, you need a third word. The list depends on what can happen, not on how rich the room is.",
    "Choosing base states is the same art. Ask what can change in this experiment, with the energy that is there. An atom that drifts through empty space needs only its motion. In sunlight it can take in light, and you add its energy levels. In a violent collision even its nucleus can break, and the list grows again.",
    "Two things make a list good. Its states exclude each other: whatever is surely in one of them is never found in another. And there is no gap: the thing is always found in one of them. Mixtures need no place of their own. A spin that points sideways is already there, as so much of up and so much of down.",
  ],
  see: {
    demo: { plot: "frozen" },
    guess: "Two atoms in a molecule can shake against each other, but only in steps of energy. Set one step to 0.2 eV. Must the shaking be on your list at room temperature, 300 K? And at 1,000 K? Guess how much of it is awake each time, then read it off.",
    saw: "At 300 K only 3% of the shaking is awake, so you may leave it out. At 1,000 K it is 65%, and you need it. The molecule is the same. What changed is the energy at hand.",
  },
  plan: [
    "Say what is asked, and what can happen to the thing here.",
    "Compare energies: which steps can the light, the heat or the collision pay for?",
    "List the states between which it can change. Do they exclude each other, and is there no gap?",
    "Leave out what stays the same all the time, and all mixtures of states that you already have.",
  ],
  say: {
    ask: "\"You treat a whole molecule as a thing with two states? But it has dozens of electrons!\" What do you answer?",
    points: ["The electrons are there, but they stay in the same state", "There is not enough energy to change them", "What does not change turns all arrows alike and changes no chance", "If I hit it harder, I would need a longer list"],
    model: "The electrons are there, and I do not deny it. But in this experiment nothing has enough energy to change what they do. They stay in one state all the time, so they turn both of my arrows by the same angle, and no chance depends on that. The only thing that changes is the side of the nitrogen, and for that two states are enough. If I shone ultraviolet light on it, I would have to add more.",
  },
  step: "How long is the list?",
  make: fromCases({
    1: [
      (r) => {
        const [who, where] = r.pick([["electron", "held in a small trap"], ["proton", "in a piece of ice, inside a large magnet"], ["carbon-13 nucleus", "in a diamond"], ["muon", "that has come to rest in a piece of copper"], ["silver nucleus", "at a fixed place in a crystal"]] as const);
        return {
          question: `You study the spin of ${/^[e]/.test(who) ? "an" : "a"} ${who} ${where}. It has spin one half, and it stays where it is. You only ask where the spin points. How many base states do you need?`,
          right: ["Two, spin up and spin down", "Every other direction is a mixture of these two. Its two amplitudes say how much of each there is."],
          wrong: [["Endlessly many, one for every direction", "A slanted spin needs no place of its own. It is so much up and so much down, and the two arrows say which slant it is.", "everything-needed"], ["One, because it is one particle", "With one state alone nothing could change but a turning that nobody sees. The spin can be found up or down, and that makes two.", "one-part"]],
          solution: [`What can change? Only the spin, because the ${who} stays at its place.`, "A magnet sorts such spins into two beams, up and down. They exclude each other, and there is no third.", "Every other direction is a mixture of up and down, so the list is complete with two."],
          sense: "With arrows on paper it is the same: two axes are enough for all directions on the sheet.",
          because: "If a third direction were needed, a magnet would have to sort such particles into three beams, and two is all that anybody has ever seen.",
        };
      },
      (r) => {
        const thing = r.pick(["A hydrogen atom", "A helium atom", "A molecule of nitrogen", "A ball of sixty carbon atoms"]), place = r.pick(["an empty, dark tube", "a dark vacuum chamber", "a long, empty pipe without any light"]);
        return {
          question: `${thing} flies slowly through ${place} toward a wall with two slits. Nothing bumps into it on the way. You want the stripes behind the slits. What must your base states describe?`,
          right: ["Only its motion as a whole: where it is, or its momentum", "Nothing on the way can change its inside, so the inside stays in one state and drops out."],
          wrong: [["The places of all its electrons and nuclei", "They are there. But nothing here has the energy to change what they do, so they never make a difference.", "everything-needed"], ["Nothing, because it finds its way by itself", "It does. But you want to say where it will be found, and for that you need amplitudes for its places.", "state-and-law"]],
          solution: ["What can change on the way? No light and no bumps, so nothing can stir up its inside.", "What does change is where it is. That is the motion as a whole.", "So treat it as one thing with a momentum."],
          sense: "Stripes have been seen even with molecules of hundreds of atoms, and this simple list predicts them.",
          because: "Of the thing itself, only its mass and its speed go into the distance between the stripes. No property of the inside does.",
        };
      },
      (r) => {
        const [what, one, two, much] = r.pick([["In a hydrogen bond a proton sits close to one of two oxygen atoms, and it can leak across", "near the left oxygen", "near the right oxygen", "the electrons of the oxygen atoms"], ["An electron is caught in one of two tiny boxes on a chip, and it can leak across", "in the left box", "in the right box", "all the atoms of the chip"], ["In a small cold ring of metal a current runs without loss, to the left or to the right, and it can turn over", "a current to the left", "a current to the right", "every electron in the metal"], ["A nitrogen atom sits on one side of three hydrogens, and it can leak through", "nitrogen on one side", "nitrogen on the other side", "the quarks in every nucleus"]] as const);
        return {
          question: `${what}. Everything is cold and quiet, and you ask only how it goes over. Which list is enough?`,
          right: [`Two states: ${one}, and ${two}`, "Between these two it changes. All the rest stays as it is."],
          wrong: [[`These two, and also the states of ${much}`, "They stay in the same state all the time. So they turn both arrows alike and change no chance.", "everything-needed"], ["Only the state it is in now", "Then there is nowhere to go. A list must also hold the states it can get into.", "one-part"]],
          solution: ["Ask what can change here: only which of the two it is.", `The two states exclude each other, and it is always found in one of them: ${one}, or ${two}.`, "So two amplitudes are enough. The law then says how they feed each other."],
          sense: "Very different things, one and the same list of two. That is why one calculation serves them all.",
          because: "The measured rhythm of such leaks comes out right from two amplitudes and one link, with nothing else put in.",
        };
      },
      (r) => {
        const [one, two] = r.pick([["nitrogen on top", "nitrogen below"], ["spin up", "spin down"], ["electron in the left box", "electron in the right box"], ["light that swings upright", "light that swings level"]] as const);
        return {
          question: `Take the base states 1, ${one}, and 2, ${two}. What does ⟨2 | 1⟩ = 0 say?`,
          right: ["What is surely in state 1 is never found in state 2", "Read it from right to left: it starts in 1, and the amplitude to be found in 2 is zero."],
          wrong: [["Nothing can ever get from 1 to 2", "It speaks of one moment, not of what happens later. How things go on is in the table H, not here.", "state-and-law"], ["The two amplitudes C₁ and C₂ add up to zero", "C₁ and C₂ belong to the state of the thing. This line speaks about the two base states themselves.", "arrows-balanced"]],
          solution: ["Read the bracket from right to left: start in 1, end in 2.", "The amplitude is zero, so the chance is zero. The two states exclude each other.", "It is like two directions at right angles: east has nothing of north in it."],
          sense: "If it were not zero, the chances for 1 and 2 would count some cases twice.",
          because: "Send a beam that is sorted into state 1 straight into a second sorter of the same kind, and nothing comes out at the exit for state 2.",
        };
      },
    ],
    2: [
      (r) => {
        const [atom, light, color] = r.pick([["Sodium atoms", "the yellow light of a street lamp", "yellow"], ["Mercury atoms", "ultraviolet light", "ultraviolet"], ["Lithium atoms", "red light from a laser", "red"], ["Rubidium atoms", "a laser just beyond the red", "infrared"]] as const);
        return {
          question: `${atom} fly through a box. Until now you treated each as one thing with a momentum, and that worked. Now you shine ${light} on them, and they take it in. What about your list?`,
          right: ["It needs more: also which energy level each atom is in", "Now something else can change. An atom that takes in a photon is afterward in a higher level."],
          wrong: [["It stays the same, because they are still the same atoms", "The atoms are the same, but now more can happen to them. The list follows what can happen.", "one-part"], ["Now it must hold the quarks in the nuclei too", `A photon of ${color} light brings a few electronvolts at most. To stir up a nucleus takes many thousands.`, "everything-needed"]],
          solution: ["What can change now? An atom can take in a photon.", "Then its electrons are in another level, and the atom has more energy.", "So the list needs the momentum and the level. The nucleus still stays as it is, and it can be left out."],
          sense: "The question decides about the list, not the thing.",
          because: `With only one inner state on the list there would be nowhere for the energy of the photon to go, yet the light does get weaker.`,
        };
      },
      (r) => {
        const n = r.pick([2, 3, 4]), [what, one, two] = r.pick([["electron spins that sit side by side", "up", "down"], ["quantum bits on a chip", "1", "0"], ["ammonia molecules next to each other", "nitrogen on top", "nitrogen below"], ["protons in one molecule", "spin up", "spin down"]] as const), all = 2 ** n, word = ["", "", "two", "three", "four"][n];
        return {
          question: `You have ${word} ${what}. Each of them has two states, ${one} and ${two}. How many base states does the whole group have?`,
          right: [String(all), `Each choice for the first goes with each choice for the others: ${Array(n).fill("2").join(" × ")} = ${all}.`],
          wrong: [[String(n === 2 ? 3 : 2 * n), n === 2 ? `"One of each" is not a single state. The first can be ${one} and the second ${two}, or the other way around, and these are different.` : `That counts the states of each by itself. A state of the group must say what all ${word} of them do at the same time.`, "one-part"], ["2", "That is one of them alone. A state of the group must say what each one does.", "one-part"], ["Endlessly many", "The mixtures are endless. But they are all built from a short list.", "everything-needed"]],
          solution: ["A base state of the group must say for every single one what it does.", `The first has 2 choices, and for each of them the next has 2 again: ${Array(n).fill("2").join(" × ")} = ${all}.`, `So any state of the group is a list of ${all} amplitudes.`],
          sense: "It doubles with each new member. For 300 quantum bits the list would be longer than the number of atoms in all the stars we can see.",
          because: `Write them down with signs for ${one} and ${two}, and you get ${all} different rows, no more and no fewer.`,
        };
      },
      (r) => {
        const [thing, n, places] = r.pick([["An atomic beam goes through an uneven magnet and splits into three beams", "Three", "up, middle and down"], ["An atomic beam goes through an uneven magnet and splits into four beams", "Four", "one for each beam"], ["An extra electron can sit on any of three equal groups of a flat molecule", "Three", "one for each group"], ["An electron can hop between four tiny boxes in a row", "Four", "one for each box"]] as const);
        return {
          question: `${thing}. How many base states do you need to follow this?`,
          right: [`${n}, ${places}`, "These are the results that exclude each other, and together they leave no gap."],
          wrong: [["Two, as for every quantum thing", "Two is only the shortest list on which something can change. Here more results are possible.", "one-part"], ["Endlessly many, because any mixture is possible", "Mixtures are built from the states on the list. They need no place of their own.", "everything-needed"]],
          solution: ["Look for results that exclude each other. If it is found in one, it is not in any other.", `Here there are ${n.toLowerCase()}: ${places}.`, "Is there a gap? No, it is always found in one of these. So the list is complete."],
          sense: "The law keeps its form. There is one line for every state, and one term for every state that feeds it.",
          because: `Sort the things once more in the same way, and each group stays together. So these ${n.toLowerCase()} are really different and pure.`,
        };
      },
      (r) => {
        const [a, b] = r.shuffle(PEOPLE).slice(0, 2), [other, meaning] = r.pick([["spin along +x and spin along −x", "spin up and spin down"], ["the added and the subtracted mixture", "nitrogen on top and nitrogen below"], ["light that turns to the left and light that turns to the right", "light that swings upright and light that swings level"], ["the two tilted directions of a filter at 45°", "light that swings upright and light that swings level"]] as const);
        return {
          question: `${a} describes a thing with the base states ${meaning}. ${b} uses ${other} instead, which exclude each other as well. Both have the same thing before them. What will they find?`,
          right: ["Their lists look different, but they predict the same chances for every experiment", "The numbers change with the base states, as the parts of an arrow change with the axes. The state itself is the same."],
          wrong: [["Only one of the two can be right", "A state has no built-in axes. Any set of states that exclude each other and leave no gap will do.", "state-and-law"], ["Both lists are the same, because it is the same state", "The state is the same. The numbers are not, for they say how much there is of other base states.", "same-chances"]],
          solution: ["A state is like an arrow. The base states are like the axes.", "Other axes give other numbers for the same arrow.", "Every chance comes from ⟨χ | φ⟩, and this comes out the same in both lists, as the length of an arrow does."],
          sense: "So choose the states that make the work short. For flipping ammonia the two mixtures are the short way.",
          because: "One can translate one list into the other with a fixed table and back again, so no prediction can be lost or gained.",
        };
      },
    ],
    3: [
      (r) => {
        const T = r.pick([[1000, 0.09], [1200, 0.1], [1500, 0.13]] as const);
        return {
          question: `The two-state picture of ammonia works very well in a cold beam. Now somebody uses it for ammonia at ${num(T[0])} kelvins, where bumps bring about ${T[1]} eV each time. The nitrogen can be made to shake against the hydrogens in steps of about 0.12 eV. What do you say?`,
          right: ["The list is too short now: the shaking states must be added", "The bumps can pay for these steps. So the shaking changes all the time, and it changes how easily the nitrogen gets through."],
          wrong: [["The list is still fine, because the nitrogen can only be on two sides", "The sides are two. But a shaking molecule leaks at another rate than a quiet one, so the shaking matters.", "one-part"], ["Now every quark must be on the list", `${T[1]} eV is nothing for a nucleus. Quarks would need hundreds of millions of electronvolts.`, "everything-needed"]],
          solution: ["Compare what the bumps bring with what each change costs.", `Shaking costs about 0.12 eV, and the bumps bring about ${T[1]}. So the shaking is stirred up often.`, "Exciting an electron costs several electronvolts, and a nucleus thousands. Those stay asleep.", "So add the shaking states, and leave out the rest."],
          sense: "No list is right by itself. It is right for a certain amount of energy.",
          because: "The rhythm that is measured in a hot gas is not the single line of the cold one, but a crowd of lines at many other places, because each state of shaking has a rhythm of its own.",
        };
      },
      (r) => {
        const seen = r.pick([0.9, 0.85, 0.94, 0.8, 0.97]), [thing, one, two] = r.pick([["a quantum bit", "level 1", "level 2"], ["an ion in a trap", "level 1", "level 2"], ["an electron", "the left box", "the right box"], ["an atom", "the lower level", "the upper level"]] as const);
        return {
          question: `You describe ${thing} with two base states, ${one} and ${two}. After a strong pulse you check a great many times. The chances for the two add up to only ${num(seen)}. Your counting is right. What is the most likely reason?`,
          right: ["There is another state that is not on your list, and some went there", `The missing ${num(100 * (1 - seen), 2)} percent must be somewhere. The pulse was strong enough to reach a state that you had left out.`],
          wrong: [["Amplitudes need not add up to 1", "That is true for the amplitudes. But these are chances, and chances for all possible results do make 1.", "arrows-balanced"], ["The pulse was a little too short, so not all of them have changed over", "Then more would be found in the first state and fewer in the second. Together the two would still make 1.", "one-part"]],
          solution: ["If a list is complete, the thing is always found in one of its states, and the chances make 1.", `Here they make ${num(seen)}. So the list has a gap.`, `The strong pulse sent ${num(100 * (1 - seen), 2)} percent into a state that you had not thought of, such as a third level. Add it to the list.`],
          sense: "Builders of quantum computers fight with just this. They call it leakage.",
          because: "Look for the missing ones with a detector that also responds to a third level, and the sum comes back to 1.",
        };
      },
      (r) => {
        const [energy, machine] = r.pick([["many billion electronvolts", "In a large accelerator two protons"], ["a hundred billion electronvolts", "High in the air a proton from space and a nucleus of nitrogen"]] as const);
        return {
          question: `${machine} hit each other with ${energy}. A student lists the base states as \"all ways to arrange the quarks that were there before\". Why is this not enough?`,
          right: ["Energy can turn into new particles, so states with more particles must be on the list", "After such a hit you find many particles that did not exist before. Their states were possible, so they belong on the list."],
          wrong: [["Quarks are too small to have states", "Size does not matter here. In a hit this hard the quarks are just what changes.", "state-and-law"], ["Two states are always enough: they hit, or they do not", "Then you could never say what comes out, and there are very many different results.", "one-part"]],
          solution: ["What can change here? Nearly everything, because there is so much energy.", "With E = m c² a part of it can become new particles.", "So the list must hold states with different numbers of particles, more than went in."],
          sense: "Nobody has a list that would be good for every energy. For ammonia we do not need one.",
          because: "In nearly every such collision particles come out that are found in no nucleus, and some of them live only a moment.",
        };
      },
      (r) => {
        const [T, kT, turn, shake, out] = r.pick([["at room temperature", 0.026, 0.0005, 0.29, 7], ["as cold as dry ice, at 195 K,", 0.017, 0.0002, 0.19, 6], ["at 600 K", 0.052, 0.005, 0.49, 10]] as const);
        return {
          question: `The molecules of a gas ${T} bump into each other with about ${kT} eV. To turn faster, a molecule needs a step of ${turn} eV. To shake it needs ${shake} eV, and to lift an electron ${out} eV. Which of these changes must be on the list, if you want to know what the bumps do?`,
          right: ["The turning, and not the other two", `Only the step of ${turn} eV is small compared with the ${kT} eV that a bump brings.`],
          wrong: [["All three, because the molecule can do all of them", "It could, if somebody paid for it. A bump brings far too little for the other two.", "everything-needed"], ["Only the lifting of the electron, because it is the largest change", `That costs ${out} eV, and a bump brings ${kT}. It practically never happens.`, "one-part"]],
          solution: [`A bump brings about ${kT} eV.`, `Turning costs ${turn} eV, much less than that. It is changed by nearly every bump.`, `Shaking costs ${num(shake / kT, 2)} times as much as a bump brings, and lifting an electron ${num(out / kT, 2)} times. These stay as they are.`, "So the turning is on the list, and the rest stays fixed."],
          sense: "This is also why shaking adds nothing to the heat that such a gas can store. It is frozen.",
          because: `By Boltzmann's rule the share with enough energy for the shaking is about e to the power −${num(shake / kT, 2)}, far less than one in a thousand.`,
        };
      },
      (r) => {
        const third = r.pick([["spin to the right", "spin up", "spin down", "half up and half down"], ["the added mixture", "nitrogen on top", "nitrogen below", "half on top and half below"], ["light that swings at 45°", "light that swings upright", "light that swings level", "half upright and half level"]] as const);
        return {
          question: `Somebody wants to be thorough and takes three base states: ${third[1]}, ${third[2]}, and ${third[0]}. What goes wrong?`,
          right: [`The third is not at a right angle to the others, so chances would be counted twice`, `${capital(third[0])} is found as ${third[1]} with a chance of one half. So it does not exclude the first two.`],
          wrong: [["Nothing, a longer list is always the safer one", "A list must have no gap, but its states must also exclude each other. The third is a mixture of the first two.", "everything-needed"], [`Nothing, as long as all three amplitudes together make 1`, "Not amplitudes but chances make 1, and even they do so only if the states exclude each other.", "arrows-balanced"]],
          solution: ["Test each pair: is a thing in the one ever found in the other?", `${capital(third[1])} and ${third[2]} exclude each other. Good.`, `But ${third[0]} is ${third[3]}. Its amplitude for the first state is 0.71 and not 0.`, "So the third state brings nothing new, and the chances of all three would add up to more than 1."],
          sense: "On a sheet of paper, east, north and northeast are not three axes either.",
          because: `A thing that is surely in the state called ${third[0]} would get the chances ½, ½ and 1 for the three, and that makes 2.`,
        };
      },
    ],
  }),
};

/** Millionths of an electronvolt times trillionths of a second: ħ is 658 and h is 4,140 of these. */
const HB = 658, H = 4140;
/** How many full turns an arrow of energy E makes, counted while it is moved in small steps. */
function turnsOf(E: number, t: number, h: number): number {
  const steps = Math.ceil((60 * E * t) / h) + 20, rate = (2 * Math.PI * E) / h;
  let [c, angle]: [C, number] = [[1, 0], 0];
  for (let i = 0; i < steps; i++) { const [next] = follow([[[rate, 0]]], [c], t / steps, 6); angle += Math.atan2(c[0] * next[1] - c[1] * next[0], c[0] * next[0] + c[1] * next[1]); c = next; }
  return Math.abs(angle) / (2 * Math.PI);
}

const lawOfChange: Idea = {
  id: "law-of-change", name: "One short step of the law",
  spot: "You are asked what the Hamiltonian does, how an amplitude changes in a short time, how fast an arrow turns, or what comes over through a link.",
  teach: [
    "Stand ten meters from a tree and look at it. Turn a quarter to the side, take one short step, look at the tree again, and repeat. You never walk toward the tree and never away from it, and so you go around it. After about 63 meters you are back. The rule spoke only about one short step, and it made a circle.",
    "The law of change is such a rule. It says what the next small step of each amplitude is, if you know all amplitudes now. For one state alone the step is −i times a small number times the arrow. The −i is the quarter turn, so the step is always sideways, and the arrow goes around without getting longer.",
    "With two states each step has two parts. C₁ changes by H₁₁ C₁, which turns it, and by H₁₂ C₂, which is what comes over from state 2. Both are multiplied by −i Δt/ħ. Take C₂ = 1, C₁ = 0 and a link −A with A Δt/ħ = 0.1. After one step C₁ is 0.1 i. The chance is only 1 percent, but it has begun.",
    "So the table H is not a picture of the thing. It is the rule for the next step, as F = m a is for a ball. Where the thing is now stands in the list of amplitudes.",
  ],
  see: {
    demo: { plot: "turnsteps" },
    guess: "Here one state alone is moved in steps, each one sideways to the arrow, once around the circle. With only 4 big steps, will the arrow keep its length, get shorter or get longer? Guess, and then try 100 and 200 steps.",
    saw: "With 4 steps the arrow ends 12 times as long as it began, for each big sideways step leads outward. With 100 steps it is 1.22, and with 200 steps 1.10. The law speaks of very short steps, and in the limit the length stays exactly 1.",
  },
  plan: [
    "Write down all amplitudes as they are now.",
    "For the amplitude you want, collect one term from every state: H₁₁ C₁ + H₁₂ C₂.",
    "Multiply by −i Δt/ħ. Replace i × i by −1.",
    "New is old plus change. Use the amplitudes from before the step for all the terms.",
    "If a chance is asked, square the length at the end.",
  ],
  say: {
    ask: "What F = m a does for a ball, the law with the H's does for a quantum state. In what way?",
    points: ["Both say how things change in the next moment", "You need the present: place and speed there, the list of amplitudes here", "The table H plays the part of the force and must be found by experiment", "The amplitudes move on exactly, and chance comes in only when somebody looks"],
    model: "F = m a does not say where the ball is. It says how its motion changes in the next moment, if I know where it is and how fast it goes. The law with the H's does the same for the list of amplitudes. I put in the list, I get the change in a short time, and I go on step by step. The table H has to be found out, like a force. And the list moves on without any chance in it. Chance comes in only when somebody looks.",
  },
  step: "The law of change",
  before: { lesson: "time-and-amplitudes", what: "why the arrow of a state with a definite energy turns like a clock hand" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [what, energies, times_] = r.pick([["An electron in an atom is in a state of definite energy", [1.5, 2, 2.5, 3, 4, 5, 8], [2, 3, 5, 8, 10, 15, 20]], ["A molecule shakes in a state of definite energy", [0.1, 0.15, 0.2, 0.3, 0.4, 0.5], [20, 30, 50, 80, 100]], ["A nucleus is in an excited state of definite energy", [1000, 2000, 5000, 14400], [0.002, 0.005, 0.01, 0.02]]] as const);
        const E = r.pick(energies), t = r.pick(times_), value = (E * t) / 4.14;
        return {
          question: `${what}, ${num(E)} eV above the level from which we count. How many full turns does the arrow of its amplitude make in ${num(t)} × 10⁻¹⁵ seconds? (h = 4.14 × 10⁻¹⁵ eV s.)`,
          right: { value, why: `The arrow turns E/h times in a second. So E t/h = ${num(E)} × ${num(t)} ÷ 4.14 = ${num(value)} turns.` },
          wrong: [
            { value: value * 2 * Math.PI, why: "That is the angle in radians, E t/ħ. One full turn is 6.28 radians.", mistake: "lost-unit", work: [`${num(value)} × 6.28 = ${num(value * 2 * Math.PI)}`] },
            { value: 1 / value, why: "You divided the wrong way around. More energy or more time gives more turns.", mistake: "upside-down", work: [`4.14 ÷ (${num(E)} × ${num(t)}) = ${num(1 / value)}`] },
            { value: E * t, why: "The h is missing. Energy times time is not yet a number of turns.", mistake: "lost-unit", work: [`${num(E)} × ${num(t)} = ${num(E * t)}`] },
          ],
          typed: { unit: "turns", hint: "Energy divided by h says how many turns there are in a second." },
          solution: ["One state alone: the law gives an arrow that turns evenly, like a clock hand.", `It makes E/h turns in a second. In the time t that is E t/h.`, `${num(E)} × ${num(t)} ÷ 4.14 = ${num(value)} turns. The powers of ten in t and h cancel.`],
          sense: "Nobody can see this turning. But if a second state is mixed in, the difference between two such hands shows.",
          proof: () => turnsOf(E, t, 4.14),
        };
      }
      if (kind === 1) {
        const A = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 80, 100]), t = r.pick([0.5, 0.8, 1, 1.5, 2, 3, 4, 5, 6, 8]), x = (A * t) / HB, value = 100 * x * x;
        if (x < 0.03 || x > 0.16) return null;
        const [story, end] = r.pick([["A molecule can turn itself inside out. It is surely in state 1 now", "in state 2"], ["An electron sits surely in the left one of two tiny boxes", "in the right one"], ["A quantum bit is surely in level 1 when a pulse begins", "in level 2"], ["A proton between two oxygen atoms is surely at the left one now", "at the right one"]] as const);
        return {
          question: `${story}. The link to the other state is ${num(A)} millionths of an eV. What is the chance, in percent, to find it ${end} after only ${ps(t)}? (In these units ħ = 658.)`,
          right: { value, why: `In a short time the arrow that comes over is A t/ħ = ${num(A)} × ${num(t)} ÷ 658 = ${num(x)} long. Squared that is ${num(x * x)}.` },
          wrong: [
            { value: 100 * x, why: "That is the length of the arrow that came over. The chance is its square.", mistake: "stopped-early", work: [`${num(A)} × ${num(t)} ÷ 658 = ${num(x)}`] },
            { value: 100 * ((A * t) / H) ** 2, why: "You divided by h. The step of the law has ħ in it, which is 6.28 times smaller.", mistake: "lost-unit", work: [`${num(A)} × ${num(t)} ÷ 4,140 = ${num((A * t) / H)}`, `Squared: ${num(((A * t) / H) ** 2)}`] },
            { value: 100 - value, why: "That is the chance to be still where it was.", mistake: "stopped-early", work: [`1 − ${num(x * x)} = ${num(1 - x * x)}`] },
          ],
          typed: { unit: "%", hint: "In a short step the empty state gets an arrow of length A t/ħ. What must you do to get a chance?" },
          solution: ["The other state is empty, so its change comes only through the link: −(i/ħ) × (link) × 1 × t.", `The length of this arrow is A t/ħ = ${num(A)} × ${num(t)} ÷ 658 = ${num(x)}.`, `The chance is the square: ${num(x * x)}, or ${num(value)} percent.`],
          sense: "Twice the time would give four times the chance, as long as the chance is small.",
          proof: () => 100 * over(x),
        };
      }
      const [a, b] = r.pick(LISTS), sb = r.sign(), row = r.pick([1, 2] as const), h11 = r.int(2, 9), h22 = r.not(2, 9, [h11]), link = r.sign() * r.int(1, 6), list = [a, sb * b], own = row === 1 ? h11 : h22, mine = list[row - 1], theirs = list[2 - row], value = own * mine + link * theirs;
      if (Math.abs(value) < 0.3) return null;
      const s1 = row === 1 ? "₁" : "₂", s2 = row === 1 ? "₂" : "₁";
      return {
        question: `In some unit of energy a table reads H₁₁ = ${h11}, H₂₂ = ${h22}, and both links are ${num(link)}. At this moment C₁ = ${num(a)} and C₂ = ${num(sb * b)}. What is the right side of the law for C${s1}, the sum that decides how C${s1} changes now?`,
        right: { value, why: `Line ${row} collects one term from each state: ${own} × ${signed(mine)} + ${signed(link)} × ${signed(theirs)} = ${num(value)}.` },
        wrong: [
          { value: own * mine, why: "You left out what state " + (3 - row) + " feeds in through the link.", mistake: "one-part", work: [`${own} × ${signed(mine)} = ${num(own * mine)}`] },
          { value: own * theirs + link * mine, why: `You gave each number the wrong partner. H${s1}${s1} belongs to C${s1}, and H${s1}${s2} belongs to C${s2}: the second small number tells from where.`, mistake: "swapped", work: [`${own} × ${signed(theirs)} + ${signed(link)} × ${signed(mine)} = ${num(own * theirs + link * mine)}`] },
          { value: own * mine - link * theirs, why: "The link went in with the wrong sign.", mistake: "i-ignored", work: [`${own} × ${signed(mine)} − ${signed(link)} × ${signed(theirs)} = ${num(own * mine - link * theirs)}`] },
        ],
        typed: { unit: "units of energy", hint: `H${s1}${s2} belongs to what comes from state ${3 - row}. Each line has one term for every state.` },
        solution: [`The line for state ${row} is iħ dC${s1}/dt = H${s1}${s1} C${s1} + H${s1}${s2} C${s2}.`, `From itself: ${own} × ${signed(mine)} = ${num(own * mine)}.`, `From state ${3 - row}, through the link: ${signed(link)} × ${signed(theirs)} = ${num(link * theirs)}.`, `Together ${num(own * mine)} ${link * theirs < 0 ? "−" : "+"} ${num(Math.abs(link * theirs))} = ${num(value)}.`],
        sense: `Multiply this by −i Δt/ħ, and you have the change of C${s1} in the next short time Δt.`,
        proof: () => { const table: C[][] = [[[h11, 0], [link, 0]], [[link, 0], [h22, 0]]], next = follow(table, [[a, 0], [sb * b, 0]], 1e-5, 1); return -next[row - 1][1] / 1e-5; },
      };
    }
    if (level === 2) {
      const [a, b] = r.pick([...LISTS, [1, 0], [0, 1]] as const), sb = r.sign(), g = r.pick([0.1, 0.12, 0.15, 0.2, 0.25]), n = r.pick([2, 2, 3]), first = r.chance(0.5), states: [number, number][] = [[a, sb * b]], wrongWay: [number, number][] = [[a, sb * b]];
      for (let k = 0; k < n; k++) { const [u, v] = states[k], [p, q] = wrongWay[k]; states.push([u - g * v, v + g * u]); wrongWay.push([p + g * q, q + g * p]); }
      const at = first ? 0 : 1, value = states[n][at], say = (z: number) => (z === 0 ? "0" : first ? num(z, 4) : up(round(z, 4)));
      if (Math.abs(value) < 0.05) return null;
      const whole = ([u, v]: [number, number]) => `C₁ = ${num(u, 4)} and C₂ = ${v === 0 ? "0" : up(round(v, 4))}`;
      return {
        question: `Follow the law for two equal states with the link −A. Count energies from E₀, and take steps with A Δt/ħ = ${num(g)}. So in each step C₁ gains ${num(g)} i × C₂, and C₂ gains ${num(g)} i × C₁, always with the amplitudes from before the step. Start with ${whole(states[0])}. What is ${first ? "C₁" : "the number in front of the i in C₂"} after ${n === 2 ? "two" : "three"} steps?`,
        right: { value, why: `After one step ${whole(states[1])}, after two ${whole(states[2])}${n === 3 ? `, after three ${whole(states[3])}` : ""}.` },
        wrong: [
          { value: states[n - 1][at], why: `That is after ${n === 2 ? "one step" : "two steps"}. One more is left.`, mistake: "stopped-early", work: [`${first ? "C₁" : "C₂"} = ${say(states[n - 1][at])}`] },
          { value: wrongWay[n][at], why: "You let i × i be +1. It is −1, so what comes over goes in with the opposite sign.", mistake: "i-ignored", work: wrongWay.slice(1).map((w, k) => `After step ${k + 1}: ${num(w[at], 4)}`) },
          { value: value - states[n - 1][at], why: "That is only what is added in the last step. New is old plus change.", mistake: "one-part", work: [`${num(g)} i × ${first ? `(${up(round(states[n - 1][1], 4))})` : signed(round(states[n - 1][0], 4))} = ${say(value - states[n - 1][at])}`] },
          { value: states[0][at], why: "You left the amplitude as it was at the start. What comes over from the other state changes it.", mistake: "one-part", work: ["Nothing pushes it, so it stays."] },
        ].filter((w) => w.value !== 0),
        typed: { unit: first ? "" : "i", hint: "Do one step at a time, and write down both amplitudes after each. Remember that i × i = −1." },
        solution: [
          `Start: ${whole(states[0])}.`,
          ...states.slice(1).map((now, k) => { const [u, v] = states[k]; return `Step ${k + 1}: C₁ gains ${num(g)} i × ${v === 0 ? "0" : v === 1 ? "i" : `(${up(round(v, 4))})`} = ${num(round(-g * v, 4), 4)}, and C₂ gains ${num(g)} i × ${signed(round(u, 4))} = ${u === 0 ? "0" : up(round(g * u, 4))}. Now ${whole(now)}.`; }),
          `So ${first ? "C₁" : "C₂"} = ${say(value)}.`,
        ],
        sense: `Both chances together are ${num(states[n][0] ** 2 + states[n][1] ** 2)} and not exactly 1. That is the price of such big steps.`,
        proof: () => { const angle = Math.atan2(sb * b, a) + n * Math.atan(g), long = (1 + g * g) ** (n / 2); return long * (first ? Math.cos(angle) : Math.sin(angle)); },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const P = r.pick([0.04, 0.09, 0.16, 0.25, 0.36, 0.49, 0.64, 1, 1.21, 1.44, 1.96, 2.25]), t = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12]), value = (HB * Math.sqrt(P / 100)) / t, x = Math.sqrt(P / 100);
      if (value < 4 || value > 150) return null;
      const story = r.pick(["You put molecules on one side and look a moment later", "You load an electron into the left one of two tiny boxes and look a moment later", "You start a pair of equal quantum bits with only the first one excited, and look a moment later", "You put a proton close to one of two oxygen atoms and look a moment later"]);
      return {
        question: `${story}, many thousand times. After ${ps(t)} ${num(P)} percent have gone over to the other state, and both states have the same energy. How strong is the link A, in millionths of an eV? (In these units ħ = 658.)`,
        right: { value, why: `The arrow that came over is ${root(P / 100)} = ${num(x)} long, and that is A t/ħ. So A = ${num(x)} × 658 ÷ ${num(t)} = ${num(value)}.` },
        wrong: [
          { value: (HB * P) / 100 / t, why: "You used the chance as if it were the amplitude. The link feeds the amplitude, so take the root first.", mistake: "stopped-early", work: [`${num(P / 100)} × 658 ÷ ${num(t)} = ${num((HB * P) / 100 / t)}`] },
          { value: (H * x) / t, why: "You used h. The step of the law has ħ in it.", mistake: "lost-unit", work: [`${num(x)} × 4,140 ÷ ${num(t)} = ${num((H * x) / t)}`] },
          { value: HB * x * t, why: "You multiplied by the time. If the same chance takes longer to come over, the link must be weaker.", mistake: "upside-down", work: [`${num(x)} × 658 × ${num(t)} = ${num(HB * x * t)}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "From the chance find the length of the arrow. In a short time this length is A t/ħ." },
        solution: ["The chance is small, so hardly anything is lost from the first state, and the arrow of the other one grows evenly: A t/ħ.", `Its length is the root of the chance: ${root(P / 100)} = ${num(x)}.`, `So A = ${num(x)} × ħ/t = ${num(x)} × 658 ÷ ${num(t)} = ${num(value)} millionths of an eV.`],
        sense: "For ammonia the link is about 50 millionths of an eV. That is how such small energies are found: not with a scale but with a clock.",
        proof: () => solve((A) => 100 * over((A * t) / HB) - P, 0, (HB * 0.8) / t),
      };
    }
    if (kind === 1) {
      const A = r.pick([10, 20, 25, 30, 40, 50, 60, 80, 100]), t = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5]), x = (A * t) / HB, value = 1e6 * (x * x / 2) ** 2, [what, place] = r.pick([["Three tiny boxes stand in a row on a chip, and an electron", "box"], ["Three equal groups of atoms sit in a row in a long molecule, and an extra electron", "group"], ["Three glass threads run side by side, and a photon", "thread"], ["Three equal quantum bits sit in a row, and one excitation", "bit"]] as const);
      if (x < 0.06 || x > 0.15) return null;
      return {
        question: `${what} can leak from each ${place} to the next. Each link is ${num(A)} millionths of an eV, and the first and the third ${place} have no link between them. It starts in the first ${place}. In how many of a million tries is it in the third ${place} after ${ps(t)}? (In these units ħ = 658.)`,
        right: { value, why: `With x = A t/ħ = ${num(x, 4)}, the arrow of the second ${place} has grown evenly from 0 to x. The third collects it all the time, half of x × x: ${num(x * x / 2, 4)}. Squared, times a million, that is ${num(value)}.` },
        wrong: [
          { value: 1e6 * x ** 4, why: `You let the second ${place} feed the third with its full arrow from the beginning. But that arrow grows from nothing, so on average only half of it was there.`, mistake: "grows-on", work: [`${num(x, 4)} × ${num(x, 4)} = ${num(x * x, 4)}`, `Squared, times a million: ${num(1e6 * x ** 4)}`] },
          { value: 1e6 * x * x, why: `That is for the second ${place}. The third is one more link away.`, mistake: "stopped-early", work: [`${num(x, 4)}² × 1,000,000 = ${num(1e6 * x * x, 4)}`] },
          { value: 1e6 * (x * x) / 2, why: "That is the amplitude, times a million. Square it first.", mistake: "stopped-early", work: [`½ × ${num(x, 4)}² × 1,000,000 = ${num(1e6 * (x * x) / 2, 4)}`] },
        ],
        typed: { unit: "of a million", hint: `The second ${place} fills evenly, with an arrow of length A t/ħ. The third is fed by this growing arrow. What is the area under a line that rises evenly?` },
        solution: [
          `The time is short, so the first ${place} stays nearly full. Write x for A t/ħ = ${num(A)} × ${num(t)} ÷ 658 = ${num(x, 4)}.`,
          `The second ${place} is fed evenly. Its arrow grows in a straight line from 0 to x.`,
          `The third is fed by the second. It collects the area under that line, a triangle: ½ × x × x = ${num(x * x / 2, 4)}.`,
          `The chance is the square, ${num((x * x / 2) ** 2)}. Of a million tries that is ${num(value)}.`,
        ],
        sense: `The second ${place} has it in ${num(1e6 * x * x)} of a million tries. Two links in a row make it much rarer, as it should be so soon.`,
        proof: () => 1e6 * size2(follow([[[0, 0], [-1, 0], [0, 0]], [[-1, 0], [0, 0], [-1, 0]], [[0, 0], [-1, 0], [0, 0]]], [[1, 0], [0, 0], [0, 0]], x)[2]),
      };
    }
    const [c2, c3] = r.pick(LISTS), s3 = r.sign(), A = r.pick([20, 30, 40, 50, 60, 80]), B = r.pick([20, 30, 40, 50, 60, 80]), t = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), one = (A * c2 * t) / HB, two = (s3 * B * c3 * t) / HB, sum = one + two, value = 100 * sum * sum;
    if ((Math.hypot(A, B) * t) / HB > 0.15 || Math.abs(sum) < 0.02) return null;
    return {
      question: `State 1 is empty at this moment. Two other states of the same energy both have a link to it: C₂ = ${num(c2)} with the link −${num(A)}, and C₃ = ${num(s3 * c3)} with the link −${num(B)}, in millionths of an eV. What is the chance for state 1 after ${ps(t)}, in percent? (In these units ħ = 658.)`,
      right: { value, why: `Both feed the same arrow: ${num(one, 4)} ${two < 0 ? "−" : "+"} ${num(Math.abs(two), 4)} = ${num(sum, 4)}. Squared that is ${num(sum * sum)}.` },
      wrong: [
        { value: 100 * (one * one + two * two), why: "You worked out a chance from each state and added the two. Both feed one and the same arrow, so the bits add before you square.", mistake: "chances-added", work: [`${num(one, 4)}² + ${num(Math.abs(two), 4)}² = ${num(one * one + two * two)}`] },
        ...(s3 < 0 ? [{ value: 100 * (one - two) ** 2, why: "C₃ has a minus sign. So what comes from state 3 points against what comes from state 2.", mistake: "i-ignored", work: [`${num(one, 4)} + ${num(-two, 4)} = ${num(one - two, 4)}`] }] : []),
        { value: 100 * one * one, why: "You counted only what comes from state 2. State 3 feeds in as well.", mistake: "one-part", work: [`${num(A)} × ${num(c2)} × ${num(t)} ÷ 658 = ${num(one, 4)}`, `Squared: ${num(one * one)}`] },
        { value: 100 * Math.abs(sum), why: "That is the length of the arrow. Square it.", mistake: "stopped-early", work: [`${num(one, 4)} ${two < 0 ? "−" : "+"} ${num(Math.abs(two), 4)} = ${num(sum, 4)}`] },
      ],
      typed: { unit: "%", hint: "The line for C₁ has one term for each state that feeds it. Add these terms first." },
      solution: [
        "The line for state 1 has a term for every state that feeds it: iħ dC₁/dt = H₁₂ C₂ + H₁₃ C₃.",
        `From state 2 comes an arrow of length ${num(A)} × ${num(c2)} × ${num(t)} ÷ 658 = ${num(one, 4)}.`,
        `From state 3 comes ${num(B)} × ${signed(s3 * c3)} × ${num(t)} ÷ 658 = ${num(two, 4)}. Both have the same i in front, so they lie on one line.`,
        `Together ${num(one, 4)} ${two < 0 ? "−" : "+"} ${num(Math.abs(two), 4)} = ${num(sum, 4)}.`,
        `Squared: ${num(sum * sum)}, or ${num(value)} percent.`,
      ],
      sense: s3 < 0 ? "Two states that both leak into a third can hinder each other. Their arrows point opposite ways." : "Two that feed in step give more than the two chances added.",
      proof: () => 100 * size2(follow([[[0, 0], [-A / HB, 0], [-B / HB, 0]], [[-A / HB, 0], [0, 0], [0, 0]], [[-B / HB, 0], [0, 0], [0, 0]]], [[0, 0], [c2, 0], [s3 * c3, 0]], t)[0]),
    };
  },
};

/** Tries a value for H₂₁ or H₁₁ and says whether the chances still make 1 a little later, for two different starts. */
const keepsOne = (table: C[][]): boolean => ([[[0.6, 0], [0, 0.8]], [[0.8, 0], [0.6, 0]]] as C[][]).every((start) => Math.abs(follow(table, start, 0.01, 40).reduce((sum, c) => sum + size2(c), 0) - 1) < 1e-4);
/** What flows, as a sentence: percent of chance in a trillionth of a second, from state 1 to state 2 if it is above zero. */
const flowText = (rate: number): string => (rate === 0 ? "Nothing at this moment" : `${num(Math.abs(rate))} percent, from ${rate > 0 ? "1 to 2" : "2 to 1"}`);

const noLeak: Idea = {
  id: "no-leak", name: "What one loses the other gains",
  spot: "You are asked which numbers may stand in the table H, how two links belong together, or how chance flows between states or gets lost.",
  teach: [
    "Two bank accounts belong to one person, and money only moves between them. You may not know when and how much. But you know this: what leaves one arrives in the other, at the same moment. If the sum changed, there would have to be a third account.",
    "The chances of a thing with two states are such accounts. They make 1 today and tomorrow. In a short time state 1 gains (2/ħ) times the imaginary part of C₁* H₁₂ C₂, and state 2 gains (2/ħ) times the imaginary part of C₂* H₂₁ C₁. For every possible C₁ and C₂ the two must cancel.",
    "Mirror images do that. 3 + 2i and 3 − 2i have opposite parts with i. So the second product has to be the mirror image of the first, and for that H₂₁ must be the mirror image of H₁₂. The numbers on the diagonal belong to one state alone. They have to be their own mirror image, so they are ordinary numbers.",
    "If somebody writes a diagonal number with −i in it on purpose, it is a third account: the chance gets away to states that are not on the list. Then the arrow shrinks as e^(−γ t/ħ), and the chance, which is its square, as e^(−2γ t/ħ).",
  ],
  see: {
    demo: { plot: "flip" },
    guess: "Look at both curves at one moment, wherever you like. Will their heights always make 1, or only when the two states have the same energy? Guess, then change the link and the difference in energy.",
    saw: "Whatever you set, one curve goes up exactly as much as the other goes down. The link and the energies decide how fast and how far. They never change the sum.",
  },
  plan: [
    "For a link in the other direction, take the mirror image: keep the plain part, and change the sign of the part with i.",
    "On the diagonal only plain numbers may stand. A part with −i there means that chance gets lost.",
    "For a flow, work out C₁* H₁₂ C₂. The part with i, times 2/ħ, is what state 1 gains each second.",
    "Check: what one state gains, the others must lose together.",
  ],
  say: {
    ask: "Why can there be no one-way street between two quantum states, with a link from 1 to 2 and none back?",
    points: ["The two chances must always make 1", "What state 1 loses has to arrive in state 2 at that moment", "This holds for every pair of amplitudes only if H₂₁ is the mirror image of H₁₂", "So the two links have the same size"],
    model: "The thing is always found in one of the two states, so the chances must make 1 at every moment. What one of them loses has to arrive in the other. If you write that down for every possible pair of amplitudes, only one rule does it: the link back is the mirror image of the link there. The two have the same size. A one-way street would make chance appear out of nothing or vanish.",
  },
  step: "What state 2 must lose",
  before: { lesson: "algebra", what: "the complex conjugate, and how it gives the length of an arrow" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const x = r.sign() * r.int(1, 9), y = r.sign() * r.not(1, 9, [Math.abs(x)]), kind = r.int(0, 2), z = show([x, y]), right = show([x, -y]), unit = r.pick(["in millionths of an eV", "in thousandths of an eV", "in some unit of energy"]);
      if (kind === 0 || kind === 2) {
        const [from, to] = r.pick<readonly [string, string]>(kind === 0 ? [["₁₂", "₂₁"], ["₂₁", "₁₂"]] : [["₁₃", "₃₁"], ["₃₂", "₂₃"], ["₂₃", "₃₂"]]), other: C = [r.int(1, 9), r.not(1, 9, [Math.abs(y)])], what = kind === 0 ? r.pick(["For a spin in a magnetic field", "For a quantum bit in a microwave field", "For a molecule with two states", "For an electron in two tiny boxes"]) : r.pick(["For an atom of spin one", "For an electron in a ring of three boxes", "For three quantum bits that share one excitation"]);
        return {
          question: `${what} somebody has measured the number H${from} = ${z}, ${unit}.${kind === 2 ? ` Another number of the same table is H${from === "₁₃" ? "₁₂" : "₁₃"} = ${show(other)}.` : ""} What must stand at H${to}?`,
          right: { text: right, value: right, why: "It is the mirror image. The plain part stays, and the part with i changes its sign. Then every bit of chance that leaves one state arrives in the other." },
          wrong: [
            { text: z, value: z, why: "The size is right. But the turning must be the opposite one. With the same number both ways, the total chance would not stay 1.", mistake: "swapped", work: ["The link is the same in both directions."] },
            { text: show([-x, -y]), value: show([-x, -y]), why: "It is the chances that must balance, not the numbers in the table. With this one the total would change.", mistake: "arrows-balanced", work: ["What one gains the other loses, so I turn the sign around."] },
            { text: num(x), value: num(x), why: "You dropped the part with i. The two links must have the same size, and this one is too small.", mistake: "i-ignored", work: ["Energies are plain numbers, so I leave out the i."] },
          ],
          solution: ["The two links belong to the two directions of one street. What leaves by one must arrive by the other.", "That works for all amplitudes only if one is the conjugate of the other.", `Keep the ${num(x)}, and change the sign of the part with i: ${right}.`],
          sense: `Both have the same length, √(${x * x} + ${y * y}) = ${num(Math.hypot(x, y))}. No direction is preferred.`,
          proof: () => { const tries: C[] = [[x, y], [-x, -y], [x, 0], [x, -y]]; return show(tries.find((back) => keepsOne([[[3, 0], [x, y]], [back, [5, 0]]]))!); },
        };
      }
      const E = r.int(2, 30), g = r.int(1, 9), which = r.pick(["H₁₁", "H₂₂"]);
      return {
        question: `Two states feed only each other, and nothing gets lost. Four people propose a number for ${which}, ${unit}. Which one can be right?`,
        right: { text: num(E), value: num(E), why: "A number on the diagonal is the energy of a state. It must be a plain number, or the chance would grow or shrink by itself." },
        wrong: [
          { text: show([E, -g]), value: show([E, -g]), why: "The −i in it makes the arrow shrink. That is used for things that decay, and here nothing gets lost.", mistake: "i-ignored", work: ["A small part with i does no harm."] },
          { text: show([E, g]), value: show([E, g]), why: "The part with i makes the arrow grow, and soon the chance would be more than 1.", mistake: "i-ignored", work: ["Amplitudes are complex, so the energies may be too."] },
          { text: up(g), value: up(g), why: "With a pure i nothing turns at all. The arrow only grows, and the chance with it.", mistake: "i-ignored", work: ["There is an i in the law, so there is one in the energy."] },
        ],
        solution: ["State 1 alone obeys iħ dC₁/dt = H₁₁ C₁, and state 2 likewise.", "With a plain number the step is sideways to the arrow, so it only turns.", "With a part with i the step is partly along the arrow. It gets longer or shorter, and no other state knows of it."],
        sense: "You can also read it from the rule for the links. A diagonal number is its own partner, so it must equal its own mirror image.",
        proof: () => { const tries: C[] = [[E, -g], [E, g], [0, g], [E, 0]]; return show(tries.find((d) => keepsOne([[d, [2, 1]], [[2, -1], [4, 0]]]))!); },
      };
    }
    if (level === 2) {
      const [a, b] = r.pick(LISTS), A = r.pick([10, 15, 20, 30, 40, 50, 60, 80, 100]), phase = r.pick(["i", "i", "−i", "−i", "1", "−1"] as const), c2: C = phase === "i" ? [0, b] : phase === "−i" ? [0, -b] : phase === "1" ? [b, 0] : [-b, 0], size = (200 * a * b * A) / HB, rate = phase === "i" ? size : phase === "−i" ? -size : 0;
      const story = r.pick(["An ammonia molecule has the nitrogen on side 1 or 2", "An electron can be in box 1 or in box 2", "An excitation can sit in quantum bit 1 or 2", "A proton can be at oxygen atom 1 or 2"]), options = [size, -size, 0, rate === 0 ? size / 2 : rate / 2];
      return {
        question: `${story}. Both have the same energy, and the links are H₁₂ = H₂₁ = −${num(A)} millionths of an eV. At this moment C₁ = ${num(a)} and C₂ = ${show(c2)}. How much chance flows now, in each trillionth of a second? (In these units ħ = 658.)`,
        right: { text: flowText(rate), value: flowText(rate), why: rate === 0 ? "C₁* H₁₂ C₂ is a plain number here, without any i. So at this moment nothing flows." : `C₁* H₁₂ C₂ = ${show(times([a * -A, 0], c2))}. State 1 ${rate > 0 ? "loses" : "gains"} 2/ħ times the part with i, and state 2 ${rate > 0 ? "gains" : "loses"} the same.` },
        wrong: rate === 0 ? [
          { text: flowText(size), value: flowText(size), why: "You took only the lengths of the two arrows. The angle between them counts too: they lie on one line, and then nothing flows.", mistake: "same-chances", work: [`2 × ${num(a)} × ${num(b)} × ${num(A)} ÷ 658 = ${num(size / 100)}`] },
          { text: flowText(-size), value: flowText(-size), why: "The lengths alone do not tell. When the arrows lie on one line, what comes over turns them but makes neither of them longer.", mistake: "same-chances", work: [`2 × ${num(a)} × ${num(b)} × ${num(A)} ÷ 658 = ${num(size / 100)}, and it goes back.`] },
        ] : [
          { text: flowText(-rate), value: flowText(-rate), why: "The size is right and the direction is not. The sign of the i in C₂ decides which way it goes.", mistake: "i-ignored", work: [`i × i was taken as +1.`] },
          { text: flowText(rate / 2), value: flowText(rate / 2), why: "The factor 2 is missing. The square of the length is C₁* times C₁, and in a short step both of them change.", mistake: "one-part", work: [`${num(a)} × ${num(b)} × ${num(A)} ÷ 658 = ${num(size / 200)}`] },
          { text: flowText(0), value: flowText(0), why: "The links are equal, but that does not mean that the flows cancel. At this moment the arrows are a quarter turn apart, and then the flow is strongest.", mistake: "arrows-balanced", work: ["Both links are the same, so as much goes there as comes back."] },
        ],
        solution: [
          "State 1 gains (2/ħ) times the part with i of C₁* H₁₂ C₂.",
          `C₁ is a plain number, so its star changes nothing: ${num(a)} × (−${num(A)}) × ${phase === "−i" || phase === "−1" ? `(${show(c2)})` : show(c2)} = ${show(times([a * -A, 0], c2))}.`,
          rate === 0 ? "There is no part with i. So nothing flows at this moment." : `Twice the part with i, divided by 658: ${num(2 * a * b * A)} ÷ 658 = ${num(size / 100)} in each trillionth of a second.`,
          rate === 0 ? "A moment later the arrows have turned a little against each other. If they are not equally long, a flow begins." : `The sign says that state 1 ${rate > 0 ? "loses" : "gains"}. So ${num(size)} percent go from ${rate > 0 ? "1 to 2" : "2 to 1"}.`,
        ],
        sense: rate === 0 ? "The added mixture is of this kind, with both arrows equal. There nothing ever flows." : "It cannot go on at this rate for long. The angle between the arrows and their lengths change all the time.",
        proof: () => { const dt = 1e-3, next = size2(follow(pair(), [[a, 0], c2], (A * dt) / HB, 4)[1]), flow = (100 * (next - b * b)) / dt; return flowText(options.reduce((best, o) => (Math.abs(o - flow) < Math.abs(best - flow) ? o : best))); },
      };
    }
    const kind = r.int(0, 3);
    if (kind === 0) {
      const g = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]), t = r.pick([50, 80, 100, 150, 200, 300, 400, 500, 800, 1000]), x = (g * t) / HB, value = 100 * Math.exp(-2 * x);
      if (x < 0.06 || x > 1.3) return null;
      const thing = g > 0.5 ? "An electron in a tiny box with a thin wall" : r.pick(["An excited atom", "An excited quantum bit", "An electron in a tiny box with a thin wall"]), how = thing.includes("box") ? "It can leak out into a wire, and the wire is not on the list" : "It can give its energy away as light, and the state with the light is not on the list";
      return {
        question: `${thing} is described with one state only. ${how}. So its energy is written as E₀ − iγ, with γ = ${many(g, "millionth of an eV", "millionths of an eV")}. What is the chance, in percent, that it is still in this state after ${ps(t)}? (In these units ħ = 658.)`,
        right: { value, why: `The arrow shrinks as e^(−γt/ħ), and its square as e^(−2γt/ħ) = e^(−${num(2 * x)}) = ${num(value / 100)}.` },
        wrong: [
          { value: 100 * Math.exp(-x), why: "That is the length of the arrow. The chance is its square, so it falls twice as fast.", mistake: "stopped-early", work: [`e^(−${num(x)}) = ${num(Math.exp(-x))}`] },
          ...(2 * x < 1 ? [{ value: 100 * (1 - 2 * x), why: "You let it lose the same amount all the time. But the less is left, the less gets away.", mistake: "grows-on", work: [`1 − 2 × ${num(x, 4)} = ${num(1 - 2 * x)}`] }] : []),
          { value: 100 - value, why: "That is what has gone. The question asks for what is still there.", mistake: "stopped-early", work: [`1 − ${num(value / 100)} = ${num(1 - value / 100)}`] },
          { value: 100 * Math.exp((-2 * g * t) / H), why: "You used h. In the law of change stands ħ.", mistake: "lost-unit", work: [`e^(−2 × ${num(g)} × ${num(t)} ÷ 4,140) = ${num(Math.exp((-2 * g * t) / H))}`] },
        ],
        typed: { unit: "%", hint: "Put E₀ − iγ into e^(−iEt/ħ). What does the part with γ do to the length of the arrow? And then to its square?" },
        solution: [
          "One state alone: C = e^(−iEt/ħ). Put in E = E₀ − iγ.",
          "The part with E₀ only turns the arrow. The part with γ gives −i × (−iγ) t/ħ = −γt/ħ, so the length is e^(−γt/ħ).",
          `Here γt/ħ = ${num(g)} × ${num(t)} ÷ 658 = ${num(x)}.`,
          `The chance is the square of the length: e^(−${num(2 * x)}) = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: `The missing ${num(100 - value)} percent are not gone from the world. They are in states that were left off the list.`,
        proof: () => 100 * size2(follow([[[0, -g / HB]]], [[1, 0]], t)[0]),
      };
    }
    if (kind === 1) {
      const half = r.pick([10, 15, 20, 30, 40, 50, 80, 100, 150, 200, 300, 400, 500, 600, 800]), thing = half < 300 ? "An electron in a tiny leaky box" : r.pick(["The excited level of an atom", "The upper level of a quantum bit", "An electron in a tiny leaky box"]), value = (HB * Math.LN2) / (2 * half);
      return {
        question: `${thing} is gone with a chance of one half after ${half} trillionths of a second. You want to describe it with the single energy E₀ − iγ. How large must γ be, in millionths of an eV? (In these units ħ = 658.)`,
        right: { value, why: `The chance is e^(−2γt/ħ), and it must be ½ after ${half}. So 2γ × ${half} ÷ 658 = 0.693, and γ = ${num(value)}.` },
        wrong: [
          { value: 2 * value, why: "You let the arrow itself fall to one half. The chance is the square of the arrow, so half of this γ is enough.", mistake: "stopped-early", work: [`0.693 × 658 ÷ ${half} = ${num(2 * value)}`] },
          { value: HB / (4 * half), why: "You let the chance fall evenly. It falls fast at first and more slowly later.", mistake: "grows-on", work: [`1 − 2γ × ${half} ÷ 658 = ½ gives γ = ${num(HB / (4 * half))}`] },
          { value: (H * Math.LN2) / (2 * half), why: "You used h. In the law of change stands ħ.", mistake: "lost-unit", work: [`0.693 × 4,140 ÷ (2 × ${half}) = ${num((H * Math.LN2) / (2 * half))}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "The chance falls as e^(−2γt/ħ). And e to the power −0.693 is one half." },
        solution: ["With E₀ − iγ the arrow shrinks as e^(−γt/ħ), and the chance as e^(−2γt/ħ).", `It is one half when 2γt/ħ = 0.693, the natural logarithm of 2.`, `So γ = 0.693 × ħ/(2t) = 0.693 × 658 ÷ ${2 * half} = ${num(value)} millionths of an eV.`],
        sense: "A state that lives for a shorter time has a larger γ, and its energy is less sharp. The two always go together.",
        proof: () => solve((g) => { const [c] = follow([[[0, -g / HB]]], [[1, 0]], half, 200); return 0.5 - size2(c); }, 0, 500 / half),
      };
    }
    if (kind === 2) {
      const [a, b] = r.pick(LISTS), re = r.sign() * r.pick([5, 10, 12, 20, 24, 30, 40]), im = r.sign() * r.pick([5, 7, 10, 15, 16, 21, 30, 40]), sb = r.sign(), value = (200 * a * sb * b * im) / HB, whole = Math.hypot(re, im);
      return {
        question: `A magnetic field links two states with H₁₂ = ${show([re, im])} and H₂₁ = ${show([re, -im])} millionths of an eV. At this moment C₁ = ${num(a)} and C₂ = ${num(sb * b)}, both without any i. How much chance, in percent, does state 1 gain in each trillionth of a second? Type a minus sign if it loses. (In these units ħ = 658.)`,
        right: { value, why: `C₁* H₁₂ C₂ = ${num(a * sb * b, 4)} × (${show([re, im])}). Its part with i is ${num(a * sb * b * im, 4)}. Twice that, divided by 658, is ${num(value / 100)}.` },
        wrong: [
          { value: (200 * a * sb * b * whole) / HB, why: "You used the whole length of the link. Only the part with i makes chance flow here, because both arrows are plain numbers.", mistake: "i-ignored", work: [`√(${num(re * re)} + ${num(im * im)}) = ${num(whole, 4)}`, `2 × ${signed(a * sb * b)} × ${num(whole, 4)} ÷ 658 = ${num((2 * a * sb * b * whole) / HB)}`] },
          { value: -value, why: "That is what state 2 gains. You used H₂₁, the link in the other direction.", mistake: "swapped", work: [`2 × ${signed(a * sb * b)} × ${signed(-im)} ÷ 658 = ${num(-value / 100)}`] },
          { value: value / 2, why: "The factor 2 is missing. The chance is C₁* times C₁, and both of them change in a short step.", mistake: "one-part", work: [`${num(a * sb * b, 4)} × ${signed(im)} ÷ 658 = ${num(value / 200)}`] },
        ],
        typed: { unit: "%", hint: "State 1 gains (2/ħ) times the imaginary part of C₁* H₁₂ C₂. With plain numbers for C₁ and C₂, which part of the link is left?" },
        solution: [
          "State 1 gains (2/ħ) times the imaginary part of C₁* H₁₂ C₂.",
          `C₁ and C₂ are plain numbers: ${num(a)} × ${signed(sb * b)} = ${num(a * sb * b, 4)}. So the product is ${num(a * sb * b, 4)} × (${show([re, im])}).`,
          `Its part with i is ${num(a * sb * b, 4)} × ${signed(im)} = ${num(a * sb * b * im, 4)}.`,
          `Twice that, divided by 658: ${num(value / 100)}, which is ${num(value)} percent in each trillionth of a second.`,
        ],
        sense: `State 2 gains ${num(-value)}. Work it out with H₂₁ as a check: the sum is zero.`,
        proof: () => { const dt = 1e-3, table: C[][] = [[[0, 0], [re / HB, im / HB]], [[re / HB, -im / HB], [0, 0]]]; return (100 * (size2(follow(table, [[a, 0], [sb * b, 0]], dt, 4)[0]) - a * a)) / dt; },
      };
    }
    const [a, b, c] = r.shuffle(r.pick(THREES)), sc = r.sign(), A = r.pick([10, 20, 30, 40, 50, 60]), B = r.pick([10, 20, 30, 40, 50, 60]), one = (200 * a * b * A) / HB, two = (200 * sc * c * b * B) / HB, value = one + two;
    if (Math.abs(value) < 0.3) return null;
    const what = r.pick(["Three tiny boxes stand in a row, and an electron can leak between neighbors", "Three quantum bits sit in a row and pass one excitation to their neighbors", "Three glass threads run side by side, and light leaks between neighbors"]);
    return {
      question: `${what}. The link between 1 and 2 is −${num(A)}, and the link between 2 and 3 is −${num(B)} millionths of an eV. At this moment C₁ = ${num(a)}, C₂ = ${num(b)} i and C₃ = ${num(sc * c)}. How much chance, in percent, does the middle one gain in each trillionth of a second? Type a minus sign if it loses. (In these units ħ = 658.)`,
      right: { value, why: `From 1 come 2 × ${num(a)} × ${num(b)} × ${num(A)} ÷ 658 = ${num(one, 4)} percent, and from 3 ${num(two, 4)}. Together ${num(value, 4)}.` },
      wrong: [
        { value: one, why: "That is what comes from the first. The third is linked to the middle too.", mistake: "one-part", work: [`2 × ${num(a)} × ${num(b)} × ${num(A)} ÷ 658 = ${num(one / 100)}`] },
        ...(sc < 0 ? [{ value: one - two, why: "C₃ has a minus sign, so there the flow goes the other way: from the middle to the third.", mistake: "i-ignored", work: [`${num(one, 4)} + ${num(-two, 4)} = ${num(one - two, 4)}`] }] : []),
        { value: value / 2, why: "The factor 2 is missing. The chance is C₂* times C₂, and both of them change in a short step.", mistake: "one-part", work: [`Half of ${num(value)} is ${num(value / 2)}.`] },
        { value: -value, why: "That is what the two outer ones gain together. The question is about the middle one.", mistake: "swapped", work: [`1 and 3 together: ${num(-value)}`] },
      ],
      typed: { unit: "%", hint: "Work out the flow through each link by itself: 2/ħ times the part with i of C₂* H₂₁ C₁, and the same for state 3. Then add them." },
      solution: [
        "State 2 gains (2/ħ) times the part with i of C₂* H₂₁ C₁, and the same with state 3. Flows of chance through different links add.",
        `C₂* is −${num(b)} i. From 1: −${num(b)} i × (−${num(A)}) × ${num(a)} = ${show([0, round(a * b * A, 5)])}. Twice that ÷ 658 is ${num(one / 100, 4)}.`,
        `From 3: −${num(b)} i × (−${num(B)}) × ${signed(sc * c)} = ${show([0, round(sc * c * b * B, 5)])}. Twice that ÷ 658 is ${num(two / 100, 4)}.`,
        `Together ${num(one, 4)} ${two < 0 ? "−" : "+"} ${num(Math.abs(two), 4)} = ${num(value, 4)} percent in each trillionth of a second.`,
      ],
      sense: `The two outer ones ${value > 0 ? "lose" : "gain"} just that much together. State 1 loses ${num(one)}${two < 0 ? `, and state 3 gains ${num(-two)}` : `, and state 3 loses ${num(two)}`}.`,
      proof: () => { const dt = 1e-3, table: C[][] = [[[0, 0], [-A / HB, 0], [0, 0]], [[-A / HB, 0], [0, 0], [-B / HB, 0]], [[0, 0], [-B / HB, 0], [0, 0]]], next = follow(table, [[a, 0], [0, b], [sc * c, 0]], dt, 4); return (100 * (size2(next[1]) - b * b)) / dt; },
    };
  },
};

/** Things that go over and back between two equal states: how it begins, where it goes, how long over and back takes, and the unit. */
const FLIPPERS = [
  ["An ammonia molecule starts with the nitrogen on top", "with the nitrogen below", [41.7], "trillionths of a second"],
  ["A molecule of ammonia with heavy hydrogen starts with the nitrogen on top", "with the nitrogen below", [625], "trillionths of a second"],
  ["An electron starts in the left one of two equal tiny boxes on a chip", "in the right box", [80, 100, 120, 150, 200, 250, 400], "trillionths of a second"],
  ["An excitation starts in the first one of two equal quantum bits", "in the second one", [30, 40, 50, 60, 80, 100, 120], "billionths of a second"],
  ["Light starts in the left one of two equal glass threads that lie side by side", "in the right thread", [4, 5, 6, 8, 10, 12, 15], "millimeters"],
  ["A spin starts up in a field that lies sideways", "down", [20, 25, 36, 50, 70, 90], "billionths of a second"],
] as const;

const flipping: Idea = {
  id: "flipping", name: "How much has gone over",
  spot: "Something starts surely in one of two equal states with a link. You are asked for the chance to find it in the other one, or when a chance is reached.",
  teach: [
    "Try this at home. Tie a slack cord between two chairs and hang two equal weights from it on equal strings. Push one of them. After a while it has nearly stopped, and the other one swings as widely as the first did. Then it all comes back. Nobody carries the motion over. Each weight pulls at the cord a little, and these little pulls add up.",
    "The swing of a weight is like an amplitude. One goes as a cosine, from full to nothing, while the other goes as a sine, from nothing to full. The energy goes as the square of the swing, and so the energies go as cos² and sin². Together they always make the same.",
    "For ammonia it is just so: the chance to have gone over is sin²(A t/ħ). It begins slowly, because the second arrow starts from nothing and the square of a small number is tiny. In the middle it goes fastest. At A t/ħ = 90° everything is over, and at 180° it is back.",
    "With numbers: at 30° the sine is 0.5 and the chance 25 percent. At 45° it is 50 percent, and at 60° it is 75.",
  ],
  see: {
    demo: { plot: "flip" },
    guess: "Leave the difference in energy at 0 and set the link to 0.5. When will the chance to have gone over reach its top for the first time? And will it be at one half of the top after half of that time? Guess before you look.",
    saw: "The top comes at 3.14, where the angle is 90°. Halfway, at 1.57, the chance is one half. But after a quarter of the time it is only 15 percent, not 25. It starts slowly and hurries in the middle.",
  },
  plan: [
    "Find the angle A t/ħ. If the time for over and back is given, the angle is 180° times t over that time.",
    "Gone over: sine squared. Still there: cosine squared.",
    "Check that the calculator is set to the unit of your angle.",
    "Draw the curve: 0 at the start, 1 at half of over and back, 0 at the end. Does your answer fit?",
  ],
  say: {
    ask: "Why does the chance to have gone over start so slowly, and not grow evenly from the first moment?",
    points: ["What the link feeds is the amplitude", "At first the second arrow grows evenly with time", "The chance is its square", "So twice the time gives four times the chance at first"],
    model: "The link does not move chance over directly. In every moment it adds a small piece to the arrow of the other state. So at first the arrow grows evenly with the time. But the chance is the square of the arrow. After a tenth of the way it is a hundredth. Twice the time gives four times the chance, and so it looks as if hardly anything happens at the beginning.",
  },
  step: "Over and back",
  before: { lesson: "time-and-amplitudes", what: "clock hands that turn at different rates, and how a chance swings" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const degrees = r.chance(0.5), deg = 5 * r.not(2, 34, [9, 18, 27]), x = degrees ? (deg * Math.PI) / 180 : r.not(2, 30, [10]) / 10, gone = r.chance(0.65), value = 100 * (gone ? Math.sin(x) ** 2 : Math.cos(x) ** 2), [start, end] = r.pick(FLIPPERS), angle = degrees ? `${deg}°` : num(x), fn = gone ? "sin" : "cos";
      if (value < 2 || value > 99) return null;
      return {
        question: `${start}. Both states have the same energy, and the angle A t/ħ is now ${angle}${degrees ? "" : " (in radians)"}. What is the chance, in percent, to find it ${gone ? end : "still as it started"}?`,
        right: { value, why: `${gone ? "To have gone over it is sin²" : "To be still there it is cos²"}(A t/ħ). ${fn} ${angle} = ${num(gone ? Math.sin(x) : Math.cos(x))}, and squared ${num(value / 100)}.` },
        wrong: [
          { value: 100 * Math.abs(gone ? Math.sin(x) : Math.cos(x)), why: "That is the length of the arrow. The chance is its square.", mistake: "stopped-early", work: [`${fn} ${angle} = ${num(gone ? Math.sin(x) : Math.cos(x))}`] },
          { value: 100 - value, why: gone ? "That is the chance to be still where it started. It begins at 1, and this one begins at 0." : "That is the chance to have gone over. It begins at 0, and this one begins at 1.", mistake: "stopped-early", work: [`${gone ? "cos" : "sin"}² ${angle} = ${num(1 - value / 100)}`] },
          ...(degrees ? [] : [{ value: 100 * (gone ? Math.sin((x * Math.PI) / 180) ** 2 : Math.cos((x * Math.PI) / 180) ** 2), why: `Your calculator took the angle as ${num(x)} degrees. It is ${num(x)} radians, and one radian is 57.3°.`, mistake: "lost-unit", work: [`${fn}² ${num(x)}° = ${num(gone ? Math.sin((x * Math.PI) / 180) ** 2 : Math.cos((x * Math.PI) / 180) ** 2)}`] }]),
          ...(gone && x < 1 && !degrees ? [{ value: 100 * x * x, why: "You let the chance go on as the square of the time. That is good only at the very beginning.", mistake: "grows-on", work: [`${num(x)}² = ${num(x * x)}`] }] : []),
        ],
        typed: { unit: "%", hint: gone ? "At the start this chance is 0. Which one starts at 0, the sine or the cosine?" : "At the start this chance is 1. Which one starts at 1, the sine or the cosine?" },
        solution: [gone ? "At the start it is surely not there yet, so the chance must begin at 0. That is the sine: sin²(A t/ħ)." : "At the start it is surely there, so the chance must begin at 1. That is the cosine: cos²(A t/ħ).", `${fn} ${angle} = ${num(gone ? Math.sin(x) : Math.cos(x))}${degrees ? "" : ", with the calculator set to radians"}.`, `Squared: ${num(value / 100)}, or ${num(value)} percent.`],
        sense: `Everything is over at 90°, which is 1.57 radians. ${x < Math.PI / 2 ? "This is before that moment." : "This is after it, so it is on the way back."}`,
        proof: () => (gone ? 100 * over(x) : 100 - 100 * over(x)),
      };
    }
    const [start, end, rounds, unit] = r.pick(FLIPPERS), T = r.pick(rounds);
    if (level === 2) {
      if (r.chance(0.55)) {
        const part = r.not(3, 47, [12, 13, 24, 25, 26, 37, 38]) / 50, t = round(part * T, 3), x = (Math.PI * t) / T, value = 100 * Math.sin(x) ** 2;
        if (value < 3 || value > 97) return null;
        return {
          question: `${start}. Over and back takes ${num(T)} ${unit}. What is the chance, in percent, to find it ${end} after ${num(t)} ${unit}?`,
          right: { value, why: `Over and back is half a turn of the angle, 180°. So now the angle is 180° × ${num(t)} ÷ ${num(T)} = ${num((x * 180) / Math.PI)}°, and sin² of that is ${num(value / 100)}.` },
          wrong: [
            { value: 100 * Math.sin(2 * x) ** 2, why: "You took over and back as a full turn, 360°. But the square of the sine is back at zero after half a turn.", mistake: "there-and-back", work: [`360° × ${num(t)} ÷ ${num(T)} = ${num((x * 360) / Math.PI)}°`, `sin² of it = ${num(Math.sin(2 * x) ** 2)}`] },
            { value: 200 * Math.min(t / T, 1 - t / T), why: `You let the chance grow evenly ${unit === "millimeters" ? "along the way" : "with the time"}. It starts slowly, hurries in the middle and slows down before the top.`, mistake: "grows-on", work: [`Over takes ${num(T / 2)}. ${num(Math.min(t, T - t))} ÷ ${num(T / 2)} = ${num(2 * Math.min(t / T, 1 - t / T))}`] },
            { value: 100 * Math.sin(x), why: "That is the length of the arrow. Square it.", mistake: "stopped-early", work: [`sin ${num((x * 180) / Math.PI)}° = ${num(Math.sin(x))}`] },
            { value: 100 - value, why: "That is the chance that it is where it started.", mistake: "stopped-early", work: [`cos² ${num((x * 180) / Math.PI)}° = ${num(1 - value / 100)}`] },
          ],
          typed: { unit: "%", hint: "sin² is zero at the start and zero again at 180°. That is over and back. How many degrees is it now?" },
          solution: ["The chance is sin²(A t/ħ). It is back at zero when the angle is 180°.", `So ${num(T)} ${unit} belong to 180°, and ${num(t)} belong to 180° × ${num(t)} ÷ ${num(T)} = ${num((x * 180) / Math.PI)}°.`, `sin ${num((x * 180) / Math.PI)}° = ${num(Math.sin(x))}, and squared that is ${num(value / 100)}: ${num(value)} percent.`],
          sense: `It is surely over at ${num(T / 2, 4)} ${unit}. ${t < T / 2 ? "This is before that." : "This is after it, on the way back."}`,
          proof: () => 100 * over(x),
        };
      }
      const P = r.pick([5, 10, 15, 20, 25, 30, 40, 60, 70, 75, 80, 90, 95]), x = Math.asin(Math.sqrt(P / 100)), value = (T * x) / Math.PI, deg = (x * 180) / Math.PI;
      if (num(value) === "1") return null;
      return {
        question: `${start}. Over and back takes ${num(T)} ${unit}. After how many ${unit} does the chance to find it ${end} reach ${P} percent for the first time?`,
        right: { value, why: `The sine must be ${root(P / 100)} = ${num(Math.sqrt(P / 100))}, and that is at ${num(deg, 4)}°. Over and back is 180°, so it takes ${num(T)} × ${num(deg, 4)} ÷ 180 = ${num(value)}.` },
        wrong: [
          { value: (T * P) / 200, why: "You let the chance grow evenly until it is over. The curve is a sine squared, slow at the start and at the end.", mistake: "grows-on", work: [`${num(T / 2)} × ${num(P / 100)} = ${num((T * P) / 200)}`] },
          { value: value / 2, why: "You took over and back as 360°. The square of the sine is back at zero after 180°.", mistake: "there-and-back", work: [`${num(T)} × ${num(deg, 4)} ÷ 360 = ${num(value / 2)}`] },
          { value: (T * Math.asin(P / 100)) / Math.PI, why: "You looked for the angle whose sine is the chance. The sine is the arrow, so take the root of the chance first.", mistake: "stopped-early", work: [`sin x = ${num(P / 100)} at ${num((Math.asin(P / 100) * 180) / Math.PI, 4)}°`, `${num(T)} × ${num((Math.asin(P / 100) * 180) / Math.PI, 4)} ÷ 180 = ${num((T * Math.asin(P / 100)) / Math.PI)}`] },
        ],
        typed: { unit, hint: "First the length of the arrow: the root of the chance. At which angle is the sine that large? Over and back is 180°." },
        solution: [`We need sin²(A t/ħ) = ${num(P / 100)}, so the sine is ${root(P / 100)} = ${num(Math.sqrt(P / 100))}.`, `The first angle with this sine is ${num(deg, 4)}°.`, `Over and back is 180° and takes ${num(T)} ${unit}. So the answer is ${num(T)} × ${num(deg, 4)} ÷ 180 = ${num(value)} ${unit}.`],
        sense: `The chance is 50 percent at a quarter of ${num(T)}, which is ${num(T / 4, 4)}. ${P < 50 ? "This is less, so it is earlier." : "This is more, so it is later."}`,
        proof: () => solve((t) => over((Math.PI * t) / T) - P / 100, 0, T / 2),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [a, b] = r.pick(LISTS), way = r.sign(), begin = way * Math.atan2(b, a), more = 5 * r.int(2, 24), x = (more * Math.PI) / 180, value = 100 * Math.sin(begin + x) ** 2, was = (Math.abs(begin) * 180) / Math.PI;
      if (value < 3 || value > 98) return null;
      const story = r.pick(["An ammonia molecule is in the state", "Two equal quantum bits share one excitation. Their state is", "An electron in two equal boxes is in the state", "Light runs in two equal glass threads. A photon is in the state"]);
      return {
        question: `${story} C₁ = ${num(a)} and C₂ = ${show([0, way * b])}, and nothing disturbs it. The link is −A. Now wait until A t/ħ has grown by another ${more}°. What is the chance for state 2 then, in percent?`,
        right: { value, why: `A thing that started surely in state 1 has cos x and i sin x. So the state now belongs to x = ${way < 0 ? "−" : ""}${num(was)}°. Later it is ${way < 0 ? "−" : ""}${num(was)}° + ${more}° = ${num((begin * 180) / Math.PI + more)}°, and sin² of that is ${num(value / 100)}.` },
        wrong: [
          { value: 100 * Math.sin(-begin + x) ** 2, why: way < 0 ? "You read C₂ as +i. With −i it is on its way back to state 1, so it has to go there first." : "You counted the angle that it has already gone as a debt. With +i it is on its way to state 2.", mistake: "i-ignored", work: [`sin²(${way < 0 ? "" : "−"}${num(was)}° + ${more}°) = ${num(Math.sin(-begin + x) ** 2)}`] },
          { value: 100 * Math.sin(x) ** 2, why: "You let it start surely in state 1. But at the beginning there already was something in state 2, with a direction of its own.", mistake: "one-part", work: [`sin² ${more}° = ${num(Math.sin(x) ** 2)}`] },
          { value: 100 * (a * a * Math.sin(x) ** 2 + b * b * Math.cos(x) ** 2), why: "You treated it as surely in 1 or surely in 2, only unknown, and mixed the two chances. But both arrows are there, and they add before you square.", mistake: "hidden-side", work: [`${num(a * a)} × sin² ${more}° + ${num(b * b)} × cos² ${more}° = ${num(a * a * Math.sin(x) ** 2 + b * b * Math.cos(x) ** 2)}`] },
        ],
        typed: { unit: "%", hint: `A thing that starts surely in state 1 has C₁ = cos x and C₂ = i sin x. At which x does it look like this one? Mind the sign.` },
        solution: [
          "A thing that starts surely in state 1 has C₁ = cos x and C₂ = i sin x, with x = A t/ħ.",
          `Here cos x = ${num(a)} and sin x = ${num(way * b)}. That is x = ${way < 0 ? "−" : ""}${num(was)}°.${way < 0 ? " The minus says that it will be surely in state 1 a little later." : ""}`,
          `After the wait x is ${way < 0 ? "−" : ""}${num(was)}° + ${more}° = ${num((begin * 180) / Math.PI + more)}°.`,
          `The chance for state 2 is sin² of that: ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: `The chance for state 2 is ${num(100 * b * b)} percent at first, with +i or with −i. What comes next depends on the sign.`,
        proof: () => 100 * over(x, [[a, 0], [0, way * b]]),
      };
    }
    if (kind === 1) {
      const n = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 30, 45]), each = 90 / n, stay = Math.cos((each * Math.PI) / 180) ** 2, value = 100 * stay ** n;
      return {
        question: `${start}. Left alone, it would surely be ${end} after ${num(T / 2, 4)} ${unit}. But on the way it is checked ${n} times, at even steps, the last time just at that moment. Each check finds only whether it has gone over, and it goes on from what was found. What is the chance, in percent, that every check finds it still as it started?`,
        right: { value, why: `From one check to the next the angle grows by 90° ÷ ${n} = ${num(each)}°. It is still there with cos² ${num(each)}° = ${num(stay, 4)}. After each such result it starts anew. So the chance is ${num(stay, 4)} to the power ${n}, which is ${num(value / 100)}.` },
        wrong: [
          { value: 0, why: "Without any checks it would surely be gone. But every check that finds it at the start sets its angle back to zero.", mistake: "one-part", work: ["At the end the angle is 90°, and cos² 90° = 0."] },
          { value: 100 * stay, why: "That is the chance for one check. All of them have to find it there.", mistake: "stopped-early", work: [`cos² ${num(each)}° = ${num(stay, 4)}`] },
          { value: 100 * (1 - 1 / n) ** n, why: "You let it lose an even part in each step. But the chance starts very slowly, as the square of the time, and so the losses are much smaller.", mistake: "grows-on", work: [`(1 − 1/${n}) to the power ${n} = ${num((1 - 1 / n) ** n)}`] },
        ],
        typed: { unit: "%", hint: "How far does the angle grow between two checks? What is the chance to be still there then? And all the checks must say so." },
        solution: [
          `Left alone it goes over when the angle is 90°. In ${n} even steps that is ${num(each)}° for each.`,
          `The first check finds it still there with cos² ${num(each)}° = ${num(stay, 4)}.`,
          "If it is found there, it is surely there. So it starts anew, with the angle zero.",
          `All ${n} checks must say so: ${num(stay, 4)} to the power ${n} = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: "The more often you look, the longer it stays. In the limit it never goes over. This has been measured with atoms in a trap.",
        proof: () => { let chance = 100; for (let i = 0; i < n; i++) chance *= 1 - over(Math.PI / 2 / n); return chance; },
      };
    }
    const first = r.pick([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70]), second = r.pick([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70]), [s1, s2] = [first, second].map((d) => Math.sin((d * Math.PI) / 180) ** 2), value = 100 * (s1 * (1 - s2) + (1 - s1) * s2), free = 100 * Math.sin(((first + second) * Math.PI) / 180) ** 2, before = (T * first) / 180, after = (T * second) / 180;
    if (num(before) === "1" || num(after) === "1") return null;
    return {
      question: `${start}. Over and back takes ${num(T)} ${unit}. After ${num(before)} ${unit} somebody checks which of the two it is, and does not tell you. It goes on from what was found. What is the chance, in percent, that you find it ${end} another ${num(after)} ${unit} later?`,
      right: { value, why: `The first wait is ${first}° and the second ${second}°. Something in the world knows the state in the middle, so the chances of the two ways add: ${num(1 - s1, 4)} × ${num(s2, 4)} + ${num(s1, 4)} × ${num(1 - s2, 4)} = ${num(value / 100)}.` },
      wrong: [
        { value: free, why: `You let the angle grow on to ${first + second}°, as if nobody had looked. The check set it to one state or the other, and from there it began anew.`, mistake: "one-part", work: [`sin² ${first + second}° = ${num(free / 100)}`] },
        { value: 100 * (1 - s1) * s2, why: "You followed only the way where it was still at the start in the middle. It may also have gone over before, and stayed over.", mistake: "one-part", work: [`${num(1 - s1, 4)} × ${num(s2, 4)} = ${num((1 - s1) * s2)}`] },
        { value: 100 * s2, why: "You let it start anew at the check, always from where it began. It may have been found on the other side.", mistake: "one-part", work: [`sin² ${second}° = ${num(s2)}`] },
      ],
      typed: { unit: "%", hint: "Turn both waits into angles, with 180° for over and back. There are two ways through the middle, and now they can be told apart." },
      solution: [
        `Over and back is 180°. So the first wait is 180° × ${num(before)} ÷ ${num(T)} = ${first}°, and the second is ${second}°.`,
        `At the check it has gone over with sin² ${first}° = ${num(s1, 4)}, and it is still there with ${num(1 - s1, 4)}.`,
        `Way one: still there, then over in the second wait: ${num(1 - s1, 4)} × ${num(s2, 4)} = ${num((1 - s1) * s2, 4)}.`,
        `Way two: over, and then staying there: ${num(s1, 4)} × ${num(1 - s2, 4)} = ${num(s1 * (1 - s2), 4)}.`,
        `The check makes the two ways different, so the chances add: ${num(value / 100)}, or ${num(value)} percent.`,
      ],
      sense: `Without the check it would be ${num(free)} percent. Looking changes the result, even if nobody tells you what was seen.`,
      proof: () => { const x1 = (first * Math.PI) / 180, x2 = (second * Math.PI) / 180, middle = follow(pair(), TOP, x1).map(size2); return 100 * (middle[0] * over(x2) + middle[1] * over(x2, [[0, 0], [1, 0]])); },
    };
  },
};

/** Molecules and other things with two equal states: a name, what it does, and likely links in millionths of an eV. */
const LINKED = [
  ["A light atom in a molecule with two equal sides", "goes over", [30, 40, 50, 60, 80]], ["An electron in two equal tiny boxes on a chip", "goes over", [5, 8, 10, 15, 20, 25, 30, 40]], ["A proton between two equal places in a crystal", "goes over", [10, 20, 40, 60, 100, 150]],
  ["An excitation that is shared by two equal quantum bits", "goes over", [0.02, 0.03, 0.04, 0.05, 0.08]], ["The nitrogen in a molecule like ammonia", "goes through", [20, 25, 35, 45, 50, 55]],
] as const;

const gapRhythm: Idea = {
  id: "gap-rhythm", name: "The gap sets the rhythm",
  spot: "A link, a gap between two levels, a frequency, a wavelength or the time of a flip is given, and you are asked for another of these.",
  teach: [
    "A piano tuner strikes two strings that should be alike. One makes 440 swings a second and the other 442. What you hear is one note that swells and fades, twice a second. The two strings start together, drift apart, and are together again when one has gained a full swing. The rhythm of the swelling is the difference of the two rhythms.",
    "A thing with two levels does the same. Each level has a hand that turns E/h times a second. The faster one gains a full turn (E upper − E lower)/h times a second. That is how often it goes over and back. For two equal states with a link A the levels are E₀ + A and E₀ − A. So the gap is 2A, and the rhythm is 2A/h.",
    "Now light. A photon that lifts the thing from the lower to the upper level must bring just the gap, so its frequency is 2A/h as well. The two numbers are the same, because both ask for the difference of the same two energies.",
    "Ammonia: the gap is 100 millionths of an eV, and h is 4.14 millionths of an eV for each gigahertz. That gives 24 gigahertz, 24 billion times a second. The nitrogen is over after half a round, about 21 trillionths of a second.",
  ],
  see: {
    demo: { plot: "twohands" },
    guess: "Two hands with energies 2 eV apart. The graph shows how the chance swings. If you make the difference 4 eV, will one full beat take twice as long, half as long, or the same? Then change only the share of the higher energy. Will that change the time?",
    saw: "A beat of 2.07 millionths of a billionth of a second becomes 1.03, half as long. More difference, quicker drifting. The share changes how far the chance swings, but not how long a beat takes. Only the gap decides that.",
  },
  plan: [
    "Is A given, or the gap 2A? Draw the three lines E₀ − A, E₀, E₀ + A.",
    "Frequency = gap ÷ h. That is both the light and how often it goes over and back.",
    "Over and back takes 1 ÷ frequency. Over takes half of that.",
    "Wavelength = speed of light ÷ frequency.",
  ],
  say: {
    ask: "Why does ammonia take in light of just the frequency with which its nitrogen goes over and back?",
    points: ["There are two levels, and each has a hand that turns at its own rate", "The flipping comes from the difference between the two hands", "A photon must bring the difference between the two levels", "Both are the same difference, divided by h"],
    model: "The molecule has two levels, and each belongs to a hand that turns at the rate E/h. The nitrogen goes over and back as often as the faster hand gains a full turn on the slower one, and that is the difference of the energies divided by h. A photon that lifts the molecule has to bring the same difference, and its frequency is that energy divided by h. So it is one number, seen in two ways.",
  },
  step: "A photon for the gap",
  before: { lesson: "beats", what: "how two rhythms close together make a slow swelling" },
  make: (r, level): Made | null => {
    const [who, , links] = r.pick(LINKED), quick = r.pick(LINKED.filter(([name]) => !name.includes("quantum bits")));
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const f = r.pick([1.6, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 23.9, 25, 30, 40, 50, 60]), other = r.chance(0.35), full = 1000 / f, value = other ? full : full / 2;
        return {
          question: `${quick[0]} ${quick[1]} and comes back ${num(f)} billion times a second. It starts surely on one side. After how many trillionths of a second is it ${other ? "surely back for the first time" : "surely on the other side for the first time"}?`,
          right: { value, why: `Over and back takes 1,000 ÷ ${num(f)} = ${num(full)} trillionths of a second. ${other ? "That is when it is back." : `Over is half of that, ${num(full / 2)}.`}` },
          wrong: [
            { value: other ? full / 2 : full, why: other ? "That is when it is on the other side. It still has to come back." : "By then it has gone over and come back. Over is half of that.", mistake: "there-and-back", work: [other ? `1,000 ÷ ${num(2 * f)} = ${num(full / 2)}` : `1,000 ÷ ${num(f)} = ${num(full)}`] },
            { value: other ? f : f / 2, why: "That is still a number of times a second. The time for one is 1 divided by it.", mistake: "upside-down", work: [other ? `${num(f)} billion a second` : `${num(f)} ÷ 2 = ${num(f / 2)}`] },
            { value: value / 1000, why: "That is in billionths of a second. The question asks for trillionths, and there are 1,000 of them in a billionth.", mistake: "lost-unit", work: [other ? `1 ÷ ${num(f)} = ${num(value / 1000)}` : `1 ÷ ${num(f)} ÷ 2 = ${num(value / 1000)}`] },
          ],
          typed: { unit: "trillionths of a second", hint: "First: how long does one round, over and back, take? A billionth of a second is 1,000 trillionths." },
          solution: [`${num(f)} billion rounds fit into a second, so one round takes 1 ÷ ${num(f)} billionths of a second. That is ${num(full)} trillionths.`, other ? "After one round it is surely back." : "The chance sin² is 1 in the middle of the round, so over takes half of it.", `So the time is ${num(value)} trillionths of a second.`],
          sense: "Light goes only 0.3 millimeters in a trillionth of a second. These are short times, and yet clocks can count them.",
          proof: () => { const A = (H * f) / 2000, top = firstTop(A, HB); return other ? 2 * top : top; },
        };
      }
      if (kind === 1) {
        const gap = 2 * r.pick(links), f = gap / 4.14;
        return {
          question: `${who} has two levels that lie ${num(gap)} millionths of an eV apart. Light of which frequency lifts it from the lower to the upper level, in gigahertz? (h is 4.14 millionths of an eV for each gigahertz.)`,
          right: { value: f, why: `The photon must bring the gap: ${num(gap)} ÷ 4.14 = ${num(f)} gigahertz.` },
          wrong: [
            { value: 2 * f, why: "You doubled the gap. It is already the whole distance from the lower to the upper level.", mistake: "half-the-gap", work: [`2 × ${num(gap)} ÷ 4.14 = ${num(2 * f)}`] },
            { value: gap * 4.14, why: "You multiplied by h. The energy of a photon is h times its frequency, so the frequency is the energy divided by h.", mistake: "upside-down", work: [`${num(gap)} × 4.14 = ${num(gap * 4.14)}`] },
            { value: f / 2, why: "You halved the gap. The photon must bring all of it, from the lower to the upper level.", mistake: "half-the-gap", work: [`${num(gap / 2)} ÷ 4.14 = ${num(f / 2)}`] },
          ],
          typed: { unit: "gigahertz", hint: "The energy of a photon is h times its frequency. How much must it bring?" },
          solution: ["To go from the lower to the upper level the thing needs the whole gap at once.", `A photon with the frequency f brings h f. So f = ${num(gap)} ÷ 4.14 = ${num(f)} gigahertz.`],
          sense: f > 3 ? "Such waves are microwaves, a few centimeters long or less." : "Such waves are used for radio and for quantum bits.",
          proof: () => (gap * 1e-6 * 1.602e-19) / 6.626e-34 / 1e9,
        };
      }
      const E0 = r.int(12, 400), A = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), up_ = r.chance(0.5), ask = r.chance(0.5), level_ = up_ ? E0 + A : E0 - A;
      if (A * 2 > E0) return null;
      return ask ? {
        question: `Two equal states would each have the energy ${E0} if nothing could go over. The link between them is −${A}, all in millionths of an eV. How far apart are the two levels of definite energy?`,
        right: { value: 2 * A, why: `They lie at ${E0} − ${A} = ${E0 - A} and ${E0} + ${A} = ${E0 + A}. The distance is ${2 * A}.` },
        wrong: [
          { value: A, why: "That is from the middle to one of them. From the lower to the upper level it is twice as far.", mistake: "half-the-gap", work: [`The link is ${A}, so they are ${A} apart.`] },
          { value: E0 + A, why: "That is where the upper level lies. The question asks for the distance to the lower one.", mistake: "stopped-early", work: [`${E0} + ${A} = ${E0 + A}`] },
          { value: E0, why: "That is the middle of the two. The link moves both levels away from it.", mistake: "one-part", work: [`Both sides have ${E0}.`] },
        ],
        typed: { unit: "millionths of an eV", hint: "One level moves down by A, and the other one up by A." },
        solution: [`The link splits the energy ${E0} into two levels: ${E0} − ${A} = ${E0 - A} and ${E0} + ${A} = ${E0 + A}.`, `The distance is ${E0 + A} − ${E0 - A} = ${2 * A}.`],
        sense: `The ${E0} does not matter for the distance. It only says from where we count.`,
        proof: () => { const beat = 2 * firstTop(A, HB); return H / beat; },
      } : {
        question: `Two equal states would each have the energy ${E0} if nothing could go over. The link between them is −${A}, all in millionths of an eV. Where does the ${up_ ? "upper" : "lower"} level of definite energy lie?`,
        right: { value: level_, why: `The two mixtures have E₀ − A and E₀ + A. The ${up_ ? "upper" : "lower"} one is ${E0} ${up_ ? "+" : "−"} ${A} = ${level_}.` },
        wrong: [
          { value: up_ ? E0 - A : E0 + A, why: `That is the ${up_ ? "lower" : "upper"} level. Read the question once more.`, mistake: "stopped-early", work: [`${E0} ${up_ ? "−" : "+"} ${A} = ${up_ ? E0 - A : E0 + A}`] },
          { value: up_ ? E0 + 2 * A : E0 - 2 * A, why: "2A is the distance between the two levels. From the middle each one is only A away.", mistake: "half-the-gap", work: [`${E0} ${up_ ? "+" : "−"} ${2 * A} = ${up_ ? E0 + 2 * A : E0 - 2 * A}`] },
          { value: E0, why: "That would be right if nothing could go over. The link splits it into two.", mistake: "one-part", work: ["Both sides are equal, so there is only one energy."] },
        ],
        typed: { unit: "millionths of an eV", hint: "The sum C₁ + C₂ turns with one energy, and the difference C₁ − C₂ with another. Where do they lie?" },
        solution: ["The sum of the two amplitudes turns with E₀ − A, and the difference with E₀ + A.", `The ${up_ ? "upper" : "lower"} one is ${E0} ${up_ ? "+" : "−"} ${A} = ${level_} millionths of an eV.`],
        sense: `The other one lies at ${up_ ? E0 - A : E0 + A}. The middle of the two is still ${E0}.`,
        proof: () => { const sign = up_ ? -1 : 1, s = Math.SQRT1_2, dt = 1e-6, next = follow([[[E0, 0], [-A, 0]], [[-A, 0], [E0, 0]]], [[s, 0], [sign * s, 0]], dt, 1); return -next[0][1] / dt / s; },
      };
    }
    if (level === 2) {
      const A = r.pick(links) * r.pick([1, 1.2, 0.9]), kind = r.int(0, 2), f = (2 * A) / 4.14;
      if (kind === 0) {
        const value = 500 / f, big = value > 2000, scale = big ? 1000 : 1, unit = big ? "billionths of a second" : "trillionths of a second", h = big ? 4.14 : H;
        return {
          question: `${who} has the link A = ${num(A)} millionths of an eV between its two states. It starts surely in one of them. After how many ${unit} is it surely in the other for the first time? (In these units h = ${num(h)}.)`,
          right: { value: value / scale, why: `The gap is 2A = ${num(2 * A)}. Over and back takes h/(2A) = ${num(h)} ÷ ${num(2 * A)} = ${num((2 * value) / scale)}, and over is half of it.` },
          wrong: [
            { value: (2 * value) / scale, why: "Then it has gone over and come back. Over takes half as long.", mistake: "there-and-back", work: [`${num(h)} ÷ ${num(2 * A)} = ${num((2 * value) / scale)}`] },
            { value: value / scale / (2 * Math.PI), why: "You used ħ in the place of h. The number of full rounds is energy times time divided by h.", mistake: "lost-unit", work: [`${num(h / (2 * Math.PI))} ÷ (4 × ${num(A)}) = ${num(value / scale / (2 * Math.PI))}`] },
            { value: (4 * value) / scale, why: "You took A for the gap, and then the time for over and back. The two hands differ by 2A, and over is only half a round.", mistake: "half-the-gap", work: [`${num(h)} ÷ ${num(A)} = ${num((4 * value) / scale)}`] },
          ],
          typed: { unit, hint: "Two things to take care of: the gap is 2A, and over is half of over and back." },
          solution: [`The two levels lie 2A = ${num(2 * A)} millionths of an eV apart.`, `Over and back takes h ÷ gap = ${num(h)} ÷ ${num(2 * A)} = ${num((2 * value) / scale)} ${unit}.`, `Over takes half of it: ${num(value / scale)} ${unit}.`],
          sense: "A stronger link would make it quicker. Here twice the link means half the time.",
          proof: () => firstTop(A, HB) / scale,
        };
      }
      if (kind === 1) {
        const cm = 30 / f, unit = cm >= 100 ? "meters" : "centimeters", s = cm >= 100 ? 100 : 1;
        return {
          question: `${who} has the link A = ${num(A)} millionths of an eV between its two equal states. Light of which wavelength lifts it from the lower to the upper mixture, in ${unit}? (h is 4.14 millionths of an eV for each gigahertz, and light runs 30 centimeters in a billionth of a second.)`,
          right: { value: cm / s, why: `The gap is 2A = ${num(2 * A)}. That is ${num(2 * A)} ÷ 4.14 = ${num(f, 4)} gigahertz, and 30 ÷ ${num(f, 4)} = ${num(cm)} centimeters.` },
          wrong: [
            { value: (2 * cm) / s, why: "You used A alone. The photon has to bring the whole step, from E₀ − A up to E₀ + A.", mistake: "half-the-gap", work: [`${num(A)} ÷ 4.14 = ${num(f / 2, 4)} gigahertz`, `30 ÷ ${num(f / 2, 4)} = ${num(2 * cm)} centimeters`] },
            { value: (30 * f) / s, why: "You multiplied by the frequency. A higher frequency means a shorter wave.", mistake: "upside-down", work: [`30 × ${num(f, 4)} = ${num(30 * f)}`] },
            { value: f, why: "That is the frequency in gigahertz. The question asks for the wavelength.", mistake: "stopped-early", work: [`${num(2 * A)} ÷ 4.14 = ${num(f)}`] },
          ],
          typed: { unit, hint: "First the gap, then the frequency, then the wavelength." },
          solution: [`The two mixtures have E₀ − A and E₀ + A, so the gap is 2A = ${num(2 * A)} millionths of an eV.`, `The frequency is ${num(2 * A)} ÷ 4.14 = ${num(f, 4)} gigahertz, that many swings in a billionth of a second.`, `In this time light runs 30 centimeters. So one wave is 30 ÷ ${num(f, 4)} = ${num(cm)} centimeters long.${s === 100 ? ` That is ${num(cm / 100)} meters.` : ""}`],
          sense: "For ammonia it is 1.25 centimeters.",
          proof: () => (6.626e-34 * 2.998e8 * 100) / (2 * A * 1e-6 * 1.602e-19) / s,
        };
      }
      const wave = r.pick([0.5, 0.6, 0.8, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 18.7, 20]), freq = 30 / wave, link = (freq * 4.14) / 2;
      return {
        question: `A molecule with two equal states takes in microwaves of ${many(wave, "centimeter")}. How large is the link A between its two states, in millionths of an eV? (Light runs 30 centimeters in a billionth of a second, and h is 4.14 millionths of an eV for each gigahertz.)`,
        right: { value: link, why: `The frequency is 30 ÷ ${num(wave)} = ${num(freq)} gigahertz, so the gap is ${num(freq)} × 4.14 = ${num(2 * link)}. The link is half of the gap.` },
        wrong: [
          { value: 2 * link, why: "That is the gap 2A, from the lower to the upper level. A is half of it.", mistake: "half-the-gap", work: [`${num(freq)} × 4.14 = ${num(2 * link)}`] },
          { value: (wave / 30) * 4.14 / 2, why: "The frequency is turned over. A short wave has a high frequency.", mistake: "upside-down", work: [`${num(wave)} ÷ 30 = ${num(wave / 30)}`, `${num(wave / 30)} × 4.14 ÷ 2 = ${num((wave / 30) * 2.07)}`] },
          { value: freq, why: "That is the frequency in gigahertz. Turn it into an energy, and then into A.", mistake: "stopped-early", work: [`30 ÷ ${num(wave)} = ${num(freq)}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "Wavelength, then frequency, then the energy of the photon. That energy is the gap. And A?" },
        solution: [`In a billionth of a second 30 ÷ ${num(wave)} = ${num(freq)} waves go by, so the frequency is ${num(freq)} gigahertz.`, `A photon brings ${num(freq)} × 4.14 = ${num(2 * link)} millionths of an eV. That is the gap.`, `The gap is 2A, so A = ${num(link)} millionths of an eV.`],
        sense: "So a ruler for waves can measure how easily an atom leaks through a hill.",
        proof: () => (6.626e-34 * 2.998e8 * 100) / wave / 1.602e-19 / 1e-6 / 2,
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [P, deg] = r.pick([[25, 30], [50, 45], [75, 60], [10, 18.435], [90, 71.565], [20, 26.565], [80, 63.435]] as const), t = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60]), f = (1000 * deg) / (180 * t);
      if (f < 0.8 || f > 90) return null;
      const story = r.pick(["Molecules are prepared surely on one side", "Electrons are loaded into the left one of two equal boxes", "Protons are put close to one of two equal oxygen atoms"]);
      return {
        question: `${story}. After ${ps(t)} ${P} percent of them are found on the other side, for the first time that many. Which microwaves would lift them from the lower to the upper mixture? Give the frequency in gigahertz.`,
        right: { value: f, why: `sin² x = ${num(P / 100)} at x = ${num(deg)}°. Over and back is 180° and takes ${t} × 180 ÷ ${num(deg)} = ${num(1000 / f)} trillionths of a second. 1,000 ÷ ${num(1000 / f)} = ${num(f)} rounds in a billionth, and the light has the same number.` },
        wrong: [
          { value: 2 * f, why: "You took 90° for a whole round. At 90° it has only gone over.", mistake: "there-and-back", work: [`1,000 × ${num(deg)} ÷ (90 × ${t}) = ${num(2 * f)}`] },
          { value: f / 2, why: "You took 360° for a whole round. The square of the sine is back at zero after 180°.", mistake: "there-and-back", work: [`1,000 × ${num(deg)} ÷ (360 × ${t}) = ${num(f / 2)}`] },
          { value: (5 * P) / t, why: "You let the chance grow evenly with the time. It grows as the square of a sine.", mistake: "grows-on", work: [`Over would take ${t} ÷ ${num(P / 100)} = ${num((100 * t) / P)}, and a whole round ${num((200 * t) / P)}`, `1,000 ÷ ${num((200 * t) / P)} = ${num((5 * P) / t)}`] },
        ],
        typed: { unit: "gigahertz", hint: "Which angle has a sine squared of this size? A whole round, over and back, is 180°. The light has the same rhythm as the rounds." },
        solution: [
          `The chance is sin² x, so sin x = ${root(P / 100)} = ${num(Math.sqrt(P / 100))}, and x = ${num(deg)}°.`,
          `This took ${ps(t)}. A whole round is 180°, so it takes ${t} × 180 ÷ ${num(deg)} = ${num(1000 / f)}.`,
          `That makes 1,000 ÷ ${num(1000 / f)} = ${num(f)} rounds in a billionth of a second.`,
          `The rhythm of the rounds is gap ÷ h, and so is the frequency of the light: ${num(f)} gigahertz.`,
        ],
        sense: "No energy had to be given, and not even h. A clock alone tells the color of the light.",
        proof: () => { const A = solve((a) => over((a * t) / HB) - P / 100, 0, (HB * Math.PI) / 2 / t); return ((2 * A) / H) * 1000; },
      };
    }
    if (kind === 1) {
      const k = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), n = r.pick([1, 3, 5]), x = (n * 90) / k, value = 100 * Math.sin((x * Math.PI) / 180) ** 2;
      if (value < 0.5 || value > 97) return null;
      const story = r.pick(["In a molecule of the ammonia kind the light hydrogen is replaced by a heavier one, and the link A becomes", "The wall between two tiny boxes is made a little thicker on a second chip, and the link A becomes", "Two glass threads are laid a little farther apart, and the link A becomes"]);
      return {
        question: `${story} ${k} times smaller. You start the old and the new one at the same moment, each surely in its first state. When the old one is surely over for the ${n === 1 ? "first" : n === 3 ? "second" : "third"} time, what is the chance, in percent, that the new one is found over?`,
        right: { value, why: `For the old one the angle A t/ħ is then ${n * 90}°. The angle of the new one is ${k} times smaller: ${n * 90}° ÷ ${k} = ${num(x)}°. sin² of that is ${num(value / 100)}.` },
        wrong: [
          { value: 100 / k, why: `You made the chance ${k} times smaller. It is the angle that becomes ${k} times smaller, and the chance is the square of its sine.`, mistake: "grows-on", work: [`100 ÷ ${k} = ${num(100 / k)}`] },
          { value: 100 * Math.sin((2 * x * Math.PI) / 180) ** 2, why: "You took 180° for having gone over. At 180° it is already back.", mistake: "there-and-back", work: [`${2 * n * 90}° ÷ ${k} = ${num(2 * x)}°`, `sin² ${num(2 * x)}° = ${num(Math.sin((2 * x * Math.PI) / 180) ** 2)}`] },
          { value: 100 * Math.abs(Math.sin((x * Math.PI) / 180)), why: "That is the length of the arrow. Square it.", mistake: "stopped-early", work: [`sin ${num(x)}° = ${num(Math.sin((x * Math.PI) / 180))}`] },
        ],
        typed: { unit: "%", hint: "Do not look for a time. What is the angle of the old one when it is over? And what is the angle of the new one at the same moment?" },
        solution: [
          `The old one is surely over at 90°, at 270° and at 450°. Here it is at ${n * 90}°.`,
          `The angle is A t/ħ. With the same time and a link ${k} times smaller it is ${n * 90}° ÷ ${k} = ${num(x)}°.`,
          `The chance for the new one is sin² ${num(x)}° = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: k === 15 ? "Fifteen is just what happens when ammonia is made with heavy hydrogen." : "There was no need for any time in seconds. The same moment means the same time for both, and then the angles go as the links.",
        proof: () => 100 * over(((n * Math.PI) / 2) / k),
      };
    }
    const E1 = r.int(20, 300), A = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), E2 = E1 + 2 * A, half = H / (4 * A), wantLink = r.chance(0.4), thing = r.pick(["A molecule with two equal sides", "An electron in two equal boxes", "A proton between two equal places"]);
    return wantLink ? {
      question: `${thing} has two levels of definite energy, at ${E1} and at ${E2} millionths of an eV. Which energy would each side have if nothing could leak from one to the other?`,
      right: { value: E1 + A, why: `The levels are E₀ − A and E₀ + A, so E₀ lies in the middle: (${E1} + ${E2}) ÷ 2 = ${E1 + A}.` },
      wrong: [
        { value: E1, why: "That is the added mixture, already lowered by the leak. Without a leak both sides would lie higher.", mistake: "one-part", work: [`The lowest level is ${E1}.`] },
        { value: E2 - E1, why: "That is the gap, 2A. It says how strong the leak is, and not where the sides lie.", mistake: "stopped-early", work: [`${E2} − ${E1} = ${E2 - E1}`] },
        { value: E1 + 2 * A + A, why: "You added A to the upper level. It has already been raised by A, so go down.", mistake: "half-the-gap", work: [`${E2} + ${A} = ${E2 + A}`] },
      ],
      typed: { unit: "millionths of an eV", hint: "One level has moved down by A, and the other up by A. Where were they before?" },
      solution: ["With a leak the level E₀ becomes two: E₀ − A and E₀ + A.", "Add the two, and A cancels: together they make 2E₀.", `So E₀ = (${E1} + ${E2}) ÷ 2 = ${E1 + A} millionths of an eV. And A = ${A}.`],
      sense: "It has to lie between the two, for one was pushed down and the other up by the same amount.",
      proof: () => { const beat = firstTop(A, HB); return E2 - H / (4 * beat); },
    } : {
      question: `${thing} has two levels of definite energy, at ${E1} and at ${E2} millionths of an eV. At first it is surely on the left. After how many trillionths of a second is it surely on the right for the first time? (In these units h = 4,140.)`,
      right: { value: half, why: `The gap is ${E2} − ${E1} = ${2 * A}. Over and back takes 4,140 ÷ ${2 * A} = ${num(2 * half)}, and over is half of that.` },
      wrong: [
        { value: 2 * half, why: "Then it is back on the left. Over takes half as long.", mistake: "there-and-back", work: [`4,140 ÷ ${2 * A} = ${num(2 * half)}`] },
        { value: H / (2 * E2), why: "You used the upper energy alone. A single hand never makes anything go over. What counts is how fast the two hands drift apart.", mistake: "one-part", work: [`4,140 ÷ (2 × ${E2}) = ${num(H / (2 * E2))}`] },
        { value: half / 2, why: "You doubled the gap once more. From one level to the other it is already 2A.", mistake: "half-the-gap", work: [`4,140 ÷ ${4 * A} ÷ 2 = ${num(half / 2)}`] },
      ],
      typed: { unit: "trillionths of a second", hint: "Two hands turn at the rates E/h. When has one gained half a turn on the other?" },
      solution: ["Surely on the left means both mixtures at once, each with its own hand.", `Their energies differ by ${E2} − ${E1} = ${2 * A}. So one hand gains a full turn in 4,140 ÷ ${2 * A} = ${num(2 * half)} trillionths of a second.`, `After half a turn the difference has changed its sign, and the thing is surely on the right: ${num(half)} trillionths of a second.`],
      sense: "Where the levels lie does not matter, only how far apart they are.",
      proof: () => firstTop(A, HB),
    };
  },
};

/** Pairs of equal places: what it is, and the two places in words. */
const HOMES = [["the nitrogen of an ammonia molecule", "on top", "below"], ["an electron", "in the left box", "in the right box"], ["a proton", "at the left atom", "at the right atom"], ["the excitation of two equal quantum bits", "in the first bit", "in the second bit"]] as const;

const definite: Idea = {
  id: "definite-energy", name: "States that only turn", concept: true,
  spot: "Mixtures of two sides come up, added or subtracted, or states with a definite energy. You are asked what will be found later, or whether two states are the same.",
  teach: [
    "Take the two weights that hang from one slack cord. Push one, and the motion wanders back and forth between them. Now push both together, side by side. They swing in step, and nothing wanders, however long you look. Push them against each other, one left and one right, and again nothing wanders. This second way is a little faster.",
    "So there are two special ways to swing that stay as they are. Any other start is a mixture of the two, and because one is faster, they get out of step. That is where the wandering comes from.",
    "In ammonia the special ways are the added mixture, C₁ = C₂, with the energy E₀ − A, and the subtracted one, C₂ = −C₁, with E₀ + A. In each of them there is one hand only. Both arrows turn together, their lengths stay, and the angle between them stays. So nothing that you could measure changes.",
    "\"Surely on top\" is not one of them. It is half and half of both. That is why it does not stay, and also why it has no single energy. If you measure its energy, you get E₀ − A or E₀ + A, each with one half.",
  ],
  see: {
    demo: { plot: "twohands" },
    guess: "The graph shows a chance for something with two energies. The slider sets how much of the higher energy is mixed in. For which settings will nothing change with time? Guess, then try 50, 20, 100 and 0 percent.",
    saw: "At 50 percent the chance swings all the way between 0 and 1. At 20 percent it still swings, from 0.1 to 0.9. Only at 0 and at 100 percent the line is flat. With one energy alone nothing moves.",
  },
  plan: [
    "Look at the lengths of the two arrows, and also at the angle between them.",
    "Split the state: how much of the sum is in it, and how much of the difference?",
    "Only one of them: nothing you can measure changes, ever. Its energy is E₀ − A for the sum and E₀ + A for the difference.",
    "Both: the two hands drift apart, and the chances go back and forth.",
    "If somebody looks, start anew from what was found.",
  ],
  say: {
    ask: "Two boxes of ammonia both give half and half when you check the sides. Can they still be different?",
    points: ["The lengths of the arrows are equal, and that gives half and half", "The angle between the arrows may differ", "In the added mixture it stays half and half, with a quarter turn between them it does not", "Waiting shows the difference, and so does the energy"],
    model: "Yes. Half and half says only that both arrows are equally long. If they point the same way, the state has one definite energy, and it stays half and half for good. If they stand a quarter turn apart, the molecule is just on its way from one side to the other, and a little later it is surely there. So I wait a moment and check again, and then I know which box is which. Measuring the energy tells them apart too: the first box always gives the same value, and the second gives one of two.",
  },
  step: "One energy becomes two",
  before: { lesson: "time-and-amplitudes", what: "why a state with one definite energy never changes in a way you could see" },
  make: fromCases({
    1: [
      (r) => {
        const [what, one, two] = r.pick(HOMES), added = r.chance(0.5), wait = r.pick(["a second", "an hour", "a millionth of a second", "a whole day"]);
        return {
          question: `The state of ${what} is the ${added ? "added" : "subtracted"} mixture: ${added ? "C₁ = 0.71 and C₂ = 0.71" : "C₁ = 0.71 and C₂ = −0.71"}. Nothing disturbs it. You wait ${wait} and then look where it is. What do you find?`,
          right: [`${capital(one)} or ${two}, each with a chance of one half`, "This is a state of definite energy. Both arrows turn together, so their lengths never change."],
          wrong: [["It depends on the exact time, because it goes back and forth", "Going back and forth needs both mixtures at once. Here there is only one of them.", "always-flips"], ["Something halfway between the two places", "Whoever looks finds one place or the other. One half is the chance for each, and not a place.", "hidden-side"]],
          solution: [`Split the state into sum and difference. The ${added ? "difference C₁ − C₂" : "sum C₁ + C₂"} is zero, and it depends only on itself, so it stays zero.`, `Only one hand is left, with the energy E₀ ${added ? "−" : "+"} A. Both arrows turn with it.`, "The lengths stay 0.71, so the chances stay one half each, whatever the time is."],
          sense: "Such a state is called stationary: it stands still in everything that can be measured.",
          because: "The rate of the flow between the two is the imaginary part of C₁* H₁₂ C₂, and for two arrows on one line this is zero at every moment.",
        };
      },
      (r) => {
        const [what, one, two] = r.pick(HOMES);
        return {
          question: `Which start for ${what} never shows any change later on? (Both places are equal, and there is a link between them.)`,
          right: ["C₁ = 0.71 and C₂ = 0.71", "This is the added mixture. It contains one hand only."],
          wrong: [[`C₁ = 1 and C₂ = 0, surely ${one}`, `This contains both mixtures. Their hands drift apart, and later it is surely ${two}.`, "one-part"], ["C₁ = 0.71 and C₂ = 0.71 i", "The chances are half and half, but the arrows stand a quarter turn apart. It is on its way over.", "same-chances"], ["None, because it always goes back and forth", "It does so only if both mixtures are there. Two starts contain just one.", "always-flips"]],
          solution: ["Look for a start with only the sum or only the difference in it.", "With C₁ = C₂ the difference is zero and stays zero. One hand is left, and it turns both arrows together.", "In all the other starts here both the sum and the difference are there."],
          sense: "The second steady start would be 0.71 and −0.71.",
          because: "Put C₁ = C₂ into the two lines of the law: both arrows change by exactly the same amount, so they remain equal at every later moment.",
        };
      },
      (r) => {
        const E0 = r.int(20, 90) * 10, A = r.int(2, 9) * 5, added = r.chance(0.5), [what] = r.pick(HOMES);
        return {
          question: `For ${what} each place alone would have the energy ${E0}, and the link is −${A}, both in millionths of an eV. It is in the ${added ? "added" : "subtracted"} mixture. Its energy is measured. What comes out?`,
          right: [`Always ${added ? E0 - A : E0 + A}`, `The ${added ? "added" : "subtracted"} mixture turns with E₀ ${added ? "−" : "+"} A, and this is its one and only energy.`],
          wrong: [[`Always ${E0}, because it is always at one place or the other`, "That would be the energy if nothing could go over. The link changes it.", "hidden-side"], [`${E0 - A} or ${E0 + A}, each half of the time`, "That is so if it starts surely at one place. This mixture is one of the two levels itself.", "same-chances"]],
          solution: ["The sum of the two amplitudes turns with E₀ − A, and the difference with E₀ + A.", `Here only the ${added ? "sum" : "difference"} is there, so there is a single energy.`, `It is ${E0} ${added ? "−" : "+"} ${A} = ${added ? E0 - A : E0 + A}.`],
          sense: `The other mixture has ${added ? E0 + A : E0 - A}, ${2 * A} ${added ? "higher" : "lower"}.`,
          because: "A definite energy is the same as one steady turning, and in this state both arrows turn at one common rate.",
        };
      },
      (r) => {
        const [what, one, two] = r.pick(HOMES);
        return {
          question: `The state of ${what} is one of the two mixtures with a definite energy. What changes in it while time goes by?`,
          right: ["Only the common direction of the two arrows, and nobody can see that", "They turn together. The lengths and the angle between them stay, and everything that can be measured depends on these."],
          wrong: [["The chances for the two places", "They depend on the lengths of the arrows, and these stay the same.", "always-flips"], [`Its place: now it is ${one}, a moment later ${two}`, "It has no hidden place that changes. Before somebody looks, both arrows are there.", "hidden-side"]],
          solution: ["A definite energy E means that both amplitudes turn at the rate E/ħ.", "So their lengths stay, and also the angle between them.", "Chances come from the lengths, and from the angle when arrows are added. So nothing that can be measured changes."],
          sense: "It is like a clock with one hand and no dial. It turns, but there is nothing to read it against.",
          because: "Turn both amplitudes by the same angle, and in any chance you work out this angle cancels, because a number is always multiplied by its conjugate.",
        };
      },
    ],
    2: [
      (r) => {
        const [what, one, two] = r.pick(HOMES), back = r.chance(0.5);
        return {
          question: `Right now the state of ${what} is C₁ = 0.71 and C₂ = ${back ? "−0.71 i" : "0.71 i"}. (State 1 is ${one}, state 2 is ${two}. The link is −A.) Nothing disturbs it. What comes next?`,
          right: [`The chance to find it ${back ? one : two} grows until it is surely there`, back ? "With −i it is on its way back to state 1. The bit that comes over from state 2 is +i times −i, and that adds to C₁." : "A thing that started in state 1 has i in C₂ on its way over. It goes on until it is surely in state 2."],
          wrong: [["It stays half and half for good", "That is so when the two arrows lie on one line. Here they stand a quarter turn apart.", "same-chances"], [`The chance to find it ${back ? two : one} grows until it is surely there`, "The sign of the i decides which way it goes. Make one small step of the law and see which arrow grows.", "i-ignored"]],
          solution: ["Make one short step. C₁ gains a small number times i times C₂.", back ? "With C₂ = −0.71 i the two make i × (−i) = +1. So something small is added, and C₁ grows." : "With C₂ = 0.71 i the two make i × i = −1. So something small is taken away, and C₁ shrinks.", `What one loses the other gains. So it goes on until it is surely ${back ? one : two}.`],
          sense: "The same two chances, and yet a different future. The angle between the arrows is a part of the state.",
          because: `A start surely ${back ? two : one} leads through just this state after half of its way${back ? ", apart from a common turning that nobody can see" : ""}, and we know how that goes on.`,
        };
      },
      (r) => {
        const E0 = r.int(20, 90) * 10, A = r.int(2, 9) * 5, [what, one] = r.pick(HOMES);
        return {
          question: `The state of ${what} is now surely ${one}. If nothing could go over, its energy would be ${E0}. The link is −${A}, all in millionths of an eV. Now somebody measures its energy exactly. What comes out?`,
          right: [`${E0 - A} or ${E0 + A}, each with a chance of one half`, "This start is an equal mixture of the added and the subtracted state. Those are the states with a definite energy."],
          wrong: [[`${E0}, because it is surely at one place`, "The average over many tries is this number. But a single exact measurement never gives it, for no level lies there.", "one-part"], [`Always ${E0 - A}, because nature takes the lowest`, "Only if it has first given away the rest of its energy. Now both hands are there with equal strength.", "one-part"]],
          solution: ["With C₁ = 1 and C₂ = 0 the sum is 1 and the difference is 1. Both hands are there, equally strong.", `The sum belongs to ${E0} − ${A} = ${E0 - A}, and the difference to ${E0} + ${A} = ${E0 + A}.`, "So each of the two energies comes out with one half."],
          sense: "A thing that is surely at one place does not have a definite energy, and one with a definite energy is not at a definite place.",
          because: "If it had one single energy, nothing about it could change with time. But it does go over, so there must be more than one.",
        };
      },
      (r) => {
        const [what, one, two] = r.pick(HOMES);
        return {
          question: `The state of ${what} was the added mixture. You look and find it ${one}. You leave it alone, wait a little, and look again. What do you expect?`,
          right: ["That depends on how long you wait, for now it goes back and forth", `After you found it, it is surely ${one}. That contains both mixtures, and their hands drift apart.`],
          wrong: [["Half and half, however long you wait", "That was so before you looked. Your look has changed the state.", "same-chances"], [`Still ${one}, because that is where it really was`, `It was not hidden there. And from there it leaks: after a while it is surely ${two}.`, "hidden-side"]],
          solution: ["Before the look there was one hand only, and nothing changed.", `The look finds it ${one}, and right after that C₁ = 1 and C₂ = 0.`, "This start has both the sum and the difference in it. So from now on the chance swings as sin²(A t/ħ)."],
          sense: "Looking is not innocent. It turned a steady state into one that moves.",
          because: "Ask about its energy: before the look it was definite, and after it two values are possible. So the state cannot be the same as before.",
        };
      },
      (r) => {
        const [what, one, two] = r.pick(HOMES), n = r.pick([100, 1000, 10000]);
        return {
          question: `${num(n)} copies of ${what} all start surely ${one}. At the moment when half of them would be found ${two}, two people argue. One says: "${num(n / 2)} are now really over, and ${num(n / 2)} have not moved." Nobody has looked. What does an experiment say, if one waits the same time once more?`,
          right: [`All ${num(n)} are found ${two}, so this was wrong`, "If half of them had really gone over, those would by now be on their way back. In truth all copies did the same, with both arrows."],
          wrong: [[`Half and half once more, so this was right`, "That is what would happen if each had been at one place. It is not what is measured.", "hidden-side"], [`Three quarters are found ${two}`, "This would fit if one half of those that are left went over each time. But the arrows add, and it is over completely.", "chances-added"]],
          solution: ["At half and half the angle A t/ħ is 45°. After the same time once more it is 90°.", `Then sin² 90° = 1, so every one of them is found ${two}.`, "Had half of them really been over, each part would have started anew. That gives half and half at the end, and nobody finds that."],
          sense: "Half and half is not a report about hidden places. It is the size of two arrows that are both there.",
          because: "In the picture with hidden places the chances would be ½ × ½ + ½ × ½ = ½ at the end, and the measurement shows 1.",
        };
      },
      (r) => {
        const [what, one] = r.pick(HOMES.slice(0, 3)), thing = r.pick(["the wall between the two places is made very thick", "the hill between the two places is made very high"]);
        return {
          question: `Think of ${what}. Suppose that ${thing}, so that the link A is practically zero. What about the state "surely ${one}" now?`,
          right: ["Now it is as good as a state of definite energy, and it stays", "The two mixtures have the same energy now, so their hands never drift apart."],
          wrong: [["It goes back and forth as before", "What carries it over is the link. The smaller the link, the longer it takes, and with no link it takes forever.", "always-flips"], ["After a while it is half and half, because the two places are equal", "The places are equal, and so the table treats both alike. But the list does not: it starts at one of them, and without a link nothing in the law ever changes that.", "state-and-law"]],
          solution: ["The two levels are E₀ − A and E₀ + A. With A = 0 they are the same.", "So both hands turn at the same rate, and nothing drifts apart.", "The time to go over is h/(4A). It becomes longer than anybody can wait."],
          sense: "In phosphine, a relative of ammonia, it is like this. Its two sides can be treated as separate for good.",
          because: "In the law the only term that could change a zero amplitude for the other place is the link, and it is gone.",
        };
      },
    ],
    3: [
      (r) => {
        const [x, y] = r.pick([[0.8, 0.6], [0.96, 0.28], [0.6, 0.8], [0.28, 0.96]] as const), [what, one] = r.pick(HOMES), now = Math.round(10000 * x * x) / 100;
        return {
          question: `Right now the state of ${what} is C₁ = ${x} and C₂ = ${y}. Both arrows point the same way, but they are not equally long. What will the chance to find it ${one} do?`,
          right: [`It swings between ${num(now)} and ${num(100 - now, 4)} percent, again and again`, `The sum is ${num(x + y)} and the difference ${num(x - y)}. Both are there, but the difference is weaker. So it swings, and not all the way.`],
          wrong: [[`It stays at ${num(now)} percent, because the arrows point the same way`, "Only equal arrows stay. Here the difference is not zero, so there is a second hand that turns at another rate.", "one-part"], ["It swings between 0 and 100 percent", "It gets that far only if sum and difference are equally strong, as when it starts surely at one place.", "always-flips"]],
          solution: [`Sum: ${x} + ${y} = ${num(x + y)}. Difference: ${x} − ${y} = ${num(x - y)}. Neither is zero, so two hands turn at different rates.`, "C₁ is half of sum plus difference, and C₂ is half of sum minus difference.", `When the difference has turned by half a turn against the sum, its sign is changed. Then C₁ and C₂ have changed places: the chance is ${num(100 - now, 4)} percent.`, "After a full turn everything is as before."],
          sense: "It is a mild version of the flipping. The more alike the two arrows are, the less there is to see.",
          because: `By energy: this state has the added mixture with ${num(50 * (x + y) ** 2)} percent and the subtracted one with ${num(50 * (x - y) ** 2)}. With two energies the state must change, but the weak part can only move it a little.`,
        };
      },
      (r) => {
        const [what, one, two] = r.pick(HOMES), t = r.pick(["after a quarter of a round", `when it is surely ${two}`, "after three full rounds"]);
        return {
          question: `At the start ${what} is surely ${one}. Then it goes over and back, again and again. Now ask another question: what is the chance to find it in the added mixture, ${t}?`,
          right: ["One half, at this and at every other moment", "The added mixture is a state of definite energy. Its amplitude only turns, so its length never changes."],
          wrong: [["It goes back and forth between 0 and 1 like the place", "The place goes back and forth because two hands add up there. The added mixture has one hand to itself.", "always-flips"], ["One at the moments when it is half and half", "Half and half on the way over means a quarter turn between the arrows. That is not the added mixture.", "same-chances"]],
          solution: ["Use the two mixtures as base states. For them the table has no links at all, only the energies E₀ − A and E₀ + A.", "So neither of them feeds the other. Each amplitude only turns, and keeps its length.", "At the start each has a chance of one half, and so it stays."],
          sense: "That is energy conservation: the chances for the two energies never change as long as nothing disturbs it.",
          because: "Work it out at the end of the trip: with C₁ = 0 and C₂ = i the sum is i, exactly as long as the sum 1 at the start.",
        };
      },
      (r) => {
        const [a, b] = r.shuffle(PEOPLE).slice(0, 2), [what] = r.pick(HOMES);
        return {
          question: `${a} writes the links for ${what} as −A. ${b} writes +A for the very same thing, and measures the arrow of state 2 from the opposite direction. For ${b} the lower level is then the subtracted mixture. Who is right?`,
          right: ["Both. They predict the same energies and the same chances", `Where ${a} writes C₂, ${b} writes −C₂. So what is called added by one is called subtracted by the other, and it is the same state.`],
          wrong: [[`Only ${a}, because the added mixture must have the lower energy`, "Which one is called added depends on how the arrow of state 2 is drawn. The lower energy is E₀ − A for both.", "state-and-law"], ["Nobody can say before the sign of the link has been measured", "No measurement shows this sign. It depends on how somebody draws the arrow of state 2, and not on the thing.", "state-and-law"]],
          solution: [`Replace C₂ by −C₂ in both lines of the law. Then −A turns into +A, and nothing else changes.`, "The lengths of the arrows stay the same, and so do all chances.", "The two levels are E₀ − A and E₀ + A in both ways of writing. Only the names of the mixtures change places."],
          sense: "It is like choosing which end of a street to call the beginning.",
          because: "No measurement can show the direction of a single arrow, so no measurement can prefer one of the two ways to draw it.",
        };
      },
      (r) => {
        const [what, f] = r.pick([["ammonia", 24], ["ammonia with heavy hydrogen", 1.6], ["a relative of ammonia with a higher hill", 6], ["a relative of ammonia with a lower hill", 40]] as const);
        return {
          question: `Two cold gases both consist of ${what}. In gas P all molecules are in the added mixture, in gas Q all are in the subtracted one. How can you tell them apart?`,
          right: [`Send microwaves with the frequency 2A/h, here ${f} gigahertz: P takes energy in, and Q gives energy out`, "The two differ in energy by 2A. The lower one can only take in this photon, the upper one can give it."],
          wrong: [[`Check many of them: in P more have the nitrogen on top, in Q more have it below`, "In both it is half and half. The sign between the arrows does not change their lengths.", "same-chances"], ["Not at all, because both are half and half", "The places are the same, half and half. But the energies differ, and energies can be measured.", "same-chances"]],
          solution: ["Compare the lengths: 0.71 and 0.71 in both. So checking the places tells nothing.", "Compare the energies: E₀ − A for P and E₀ + A for Q. They differ by 2A.", `A photon with h f = 2A, here at ${f} gigahertz, lifts one of P up. The same wave brings one of Q down, and the wave gets stronger.`],
          sense: "The next lesson builds an amplifier and a clock on just this difference.",
          because: "There is a second test that agrees. In an electric field that is stronger at one end, the two gases are pushed to opposite ends. That can only be if they are different states.",
        };
      },
      (r) => {
        const [what, one] = r.pick(HOMES);
        return {
          question: `Someone wants to bring ${what} from "surely ${one}" into the added mixture, and only waits for the moment when the chances are half and half. Why does this not work, and what is missing?`,
          right: ["The arrows are then a quarter turn apart. One of them must still be turned back by a quarter", "Waiting alone gives 0.71 and 0.71 i. If you lower the energy of one place for a short time, its arrow falls behind, and the angle can be put right."],
          wrong: [["It does work, half and half is the added mixture", "The added mixture needs equal lengths and the same direction. Here the directions differ.", "same-chances"], ["One must wait for the other half and half, on the way back", "There the arrows are 0.71 and −0.71 i, apart from a common turning. That is again a quarter turn, only the other way around.", "same-chances"]],
          solution: ["From C₁ = 1 the law gives cos x and i sin x. At x = 45° these are 0.71 and 0.71 i.", "In the added mixture they would be 0.71 and 0.71. The lengths fit, the angle does not.", "So one arrow has to be turned by a quarter turn against the other. Making one place cost more or less for a short time does that, for a hand turns at the rate E/ħ."],
          sense: "Quantum computers do this all the time: a pulse that moves the chances, and then one that turns an arrow.",
          because: "The chances for the two energies cannot change while it is left alone. At the start they were half and half, and in the added mixture one of them must be zero.",
        };
      },
    ],
  }),
};

export const coach: LessonCoach = {
  lesson: "hamiltonian",
  mistakes,
  ideas: [overlap, devices, pickStates, lawOfChange, noLeak, flipping, gapRhythm, definite],
  questions: {
    // An atom has C₁ = 0.6 and C₂ = 0.8. What is the chance to find it in the state χ?
    "1ygih58": {
      idea: "overlap", level: 1,
      solution: [
        "There are two ways from the atom's state to χ, one through state 1 and one through state 2.",
        "Along each way two things happen one after the other, so the amplitudes multiply. By way of 1: 0.8 × 0.6 = 0.48.",
        "By way of 2: 0.6 × 0.8 = 0.48.",
        "Nobody checks which way it was, so the two arrows add: 0.48 + 0.48 = 0.96.",
        "Only now square: 0.96² = 0.92.",
      ],
      sense: "The lists 0.6, 0.8 and 0.8, 0.6 are nearly alike, so a chance close to 1 is what we expect.",
      typed: [
        { value: 0.96, why: "That is the amplitude. The chance is its square.", mistake: "stopped-early", work: ["0.48 + 0.48 = 0.96"] },
        { value: 0.4608, why: "You squared each way and added the two chances. That would be right only if something recorded the way through 1 or 2.", mistake: "chances-added", work: ["0.48² + 0.48² = 0.46"] },
        { value: 0.2304, why: "You followed only one of the two ways. The other one leads to χ just as well.", mistake: "one-part", work: ["0.8 × 0.6 = 0.48", "0.48² = 0.23"] },
      ],
    },
    // Through two devices in a row. What is the chance, in percent, that it comes out in state 1?
    ev5z4n: {
      idea: "devices", level: 2,
      solution: [
        "It starts in 1 and must end in 1. In the middle it can be in 1 or in 2, so there are two ways.",
        "Stay and stay: 0.6 × 0.6 = 0.36.",
        "Over and back: 0.8 i × 0.8 i = 0.64 × (−1) = −0.64, because i × i = −1.",
        "Nothing records the way, so the arrows add: 0.36 − 0.64 = −0.28.",
        "Square it: 0.078, or about 8 percent. The minus sign is gone, as it must be for a chance.",
      ],
      sense: "It comes out in state 2 with 0.6 × 0.8 i + 0.8 i × 0.6 = 0.96 i, and squared that is 92 percent. Together they make 100.",
      typed: [
        { value: 53.92, why: "You added the chances of the two ways. That is what comes out if somebody checks in the middle, and nobody does.", mistake: "chances-added", work: ["0.36² + 0.64² = 0.13 + 0.41 = 0.54"] },
        { value: 100, why: "You let i × i be +1. It is −1, so the way over and back takes away from the other one.", mistake: "i-ignored", work: ["0.36 + 0.64 = 1"] },
        { value: 12.96, why: "You followed only stay and stay. It can also go over and come back.", mistake: "one-part", work: ["0.6 × 0.6 = 0.36", "0.36² = 0.13"] },
        { value: 28, why: "That is the length of the amplitude. Square it to get the chance.", mistake: "stopped-early", work: ["0.36 − 0.64 = −0.28"] },
      ],
    },
    // Someone says: you must first list the states of all the quarks.
    "1gxicqp": {
      idea: "pick-states", level: 1,
      solution: [
        "Ask what can change in this question: only the side on which the nitrogen sits.",
        "To stir up quarks takes hundreds of millions of electronvolts. The flipping is a matter of 0.0001.",
        "So the quarks stay in one state all the time. They turn both arrows by the same angle and change no chance.",
        "Two base states are enough: nitrogen on one side, and nitrogen on the other.",
      ],
      sense: "With two states and one number for the link, the lesson says that ammonia has two levels close together and takes in microwaves of one rhythm. That is what is measured.",
      options: [{ mistake: "everything-needed", work: ["The nuclei are made of quarks, so I need them all."] }, null, { mistake: "state-and-law", work: ["Nature needs no list, so we do not need one either."] }],
    },
    // What does the Hamiltonian tell you?
    ff399i: {
      idea: "law-of-change", level: 1,
      solution: [
        "Look at the law: iħ dC₁/dt = H₁₁ C₁ + H₁₂ C₂.",
        "On the left stands how C₁ changes. On the right stand the amplitudes as they are now, each multiplied by an H.",
        "So the H's say how much each state feeds into the change of each other one, and of itself.",
        "Where the thing is now is in the C's, not in the H's. And what somebody will find is given by their squares, as a chance.",
      ],
      sense: "Two ammonia molecules in different states have the same H. So H cannot tell where the nitrogen is.",
      options: [{ mistake: "state-and-law", work: ["The Hamiltonian describes the particle, so it says where it is."] }, null, { mistake: "state-and-law", work: ["If I know the law exactly, I know what will be found."] }],
    },
    // H₁₂ = 2 + 3i. What must H₂₁ be?
    jup49e: {
      idea: "no-leak", level: 1,
      solution: [
        "Whatever leaves one state must arrive in the other, for all possible amplitudes.",
        "State 1 gains through the part with i of C₁* H₁₂ C₂, and state 2 through the part with i of C₂* H₂₁ C₁. The two must be opposite.",
        "They are, if one product is the mirror image of the other. So H₂₁ is the conjugate of H₁₂.",
        "Keep the 2 and change the sign of the part with i: H₂₁ = 2 − 3i.",
      ],
      sense: "Both have the length √(4 + 9) = 3.6. The street is equally wide in both directions.",
      options: [{ mistake: "swapped", work: ["The link is the same both ways: 2 + 3i."] }, { mistake: "arrows-balanced", work: ["What one gains the other loses: −(2 + 3i)."] }, null],
    },
    // The chance to find the nitrogen below when A t/ħ is 0.5.
    "3z955t": {
      idea: "flipping", level: 1,
      solution: [
        "The chance to have gone over is sin²(A t/ħ), and the angle is given: 0.5 radians. That is 28.6°.",
        "The sine of it is 0.479. (Set the calculator to radians.)",
        "Squared: 0.479² = 0.23, so 23 percent.",
      ],
      sense: "Everything is over at 90°. At a third of that angle about a quarter has gone over, for sin² 30° = 0.25.",
      typed: [
        { value: 47.94, why: "That is the sine itself, the length of the arrow. The chance is its square.", mistake: "stopped-early", work: ["sin 0.5 = 0.479"] },
        { value: 25, why: "You used the square of the angle. That is good only for very small angles. Here the growth is already slowing down.", mistake: "grows-on", work: ["0.5² = 0.25"] },
        { value: 77.02, why: "That is cos², the chance that the nitrogen is still on top.", mistake: "stopped-early", work: ["cos² 0.5 = 0.77"] },
        { value: 0.0076, why: "Your calculator took 0.5 as degrees. It is 0.5 radians, which is 28.6°.", mistake: "lost-unit", work: ["sin 0.5° = 0.00873", "Squared, in percent: 0.0076"] },
      ],
    },
    // Ammonia goes over and back 24 billion times a second. When is it surely below for the first time?
    "1uyh5ml": {
      idea: "gap-rhythm", level: 1,
      solution: [
        "24 billion rounds fit into one second. So one round, over and back, takes 1 ÷ 24 billionths of a second.",
        "A billionth is 1,000 trillionths, so that is 1,000 ÷ 24 = 41.7 trillionths of a second.",
        "The chance sin² is 1 in the middle of the round. So over takes half of it: 20.8 trillionths of a second.",
      ],
      sense: "Light goes about 6 millimeters in this time.",
      typed: [
        { value: 41.67, why: "By then it has gone over and come back. Over is half of it.", mistake: "there-and-back", work: ["1,000 ÷ 24 = 41.7"] },
        { value: 10.42, why: "You halved twice. The 24 billion already count over and back as one, so you need to halve only once.", mistake: "there-and-back", work: ["1,000 ÷ 24 ÷ 4 = 10.4"] },
        { value: 0.02083, why: "That is in billionths of a second. In trillionths it is 1,000 times as many.", mistake: "lost-unit", work: ["1 ÷ 24 ÷ 2 = 0.0208"] },
        { value: 12, why: "You halved the number of rounds in a second. That is not a time yet. The time is 1 divided by it.", mistake: "upside-down", work: ["24 ÷ 2 = 12"] },
      ],
    },
    // Which states of ammonia have a definite energy?
    hv7w3n: {
      idea: "definite-energy", level: 1,
      solution: [
        "A state has a definite energy when it does nothing but turn like one clock hand.",
        "The law says that the sum C₁ + C₂ depends only on itself, with E₀ − A. The difference C₁ − C₂ depends only on itself, with E₀ + A.",
        "So the states where only the sum or only the difference is there have a definite energy.",
        "These are the equal mixtures: C₁ = C₂, and C₂ = −C₁.",
      ],
      sense: "In both the chance for each side is one half and stays so. Nothing that you could see changes, as it must be for a definite energy.",
      options: [{ mistake: "hidden-side", work: ["The nitrogen is always on one side, so these are its two real states."] }, { mistake: "always-flips", work: ["It flips all the time, so nothing about it is definite."] }, null],
    },
    // Ammonia in the added mixture. You wait and check the side.
    "5pkqhz": {
      idea: "definite-energy", level: 1,
      solution: [
        "In the added mixture C₁ = C₂. So the difference C₁ − C₂ is zero.",
        "The difference depends only on itself, so it stays zero for good.",
        "Only the sum is left, one hand that turns. Both arrows turn with it and keep their length.",
        "So the chances stay one half and one half, however long you wait.",
      ],
      sense: "Put C₁ = C₂ into the law: both lines become the same. So the two arrows cannot become different.",
      options: [null, { mistake: "always-flips", work: ["Ammonia flips from top to bottom, so it depends on the time."] }, { mistake: "hidden-side", work: ["Half and half means halfway between top and bottom."] }],
    },
    // Start on top and wait until A t/ħ is 45°. Is this the added mixture?
    "1xkt14i": {
      idea: "definite-energy", level: 2,
      solution: [
        "From C₁ = 1 the law gives cos x and i sin x. At 45° that is 0.71 and 0.71 i.",
        "The added mixture is 0.71 and 0.71. The lengths agree, but here the second arrow is turned by a quarter turn.",
        "Does that matter? Wait on. The added mixture stays half and half. This one goes on to 90°, where the nitrogen is surely below.",
        "So they are different states.",
      ],
      sense: "Split it into sum and difference: here both are there, equally long. In the added mixture the difference is zero.",
      options: [{ mistake: "same-chances", work: ["½ and ½ here, ½ and ½ there: the same."] }, null, { mistake: "hidden-side", work: ["It is on one side already. Half and half only says that I do not know."] }],
    },
  },
};
