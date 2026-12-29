import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "chances-added", habit: "adding", name: "Added chances instead of amplitudes",
    thinking: "There are two ways to get there, each with its own chance, so you added the chances. With dice and lottery tickets that's exactly right, because you can always find out afterward which way it happened. Here nothing keeps a record.",
    why: [
      "Think of the two coin tosses in this lesson. Each of the two ways back into state 1 has a chance of one quarter, and added together that makes one half. But nothing ever comes out there. Chances could never cancel like that, because none of them is below zero.",
      "Arrows can, because two arrows that point against each other leave nothing. So as long as nothing in the world tells which way it went, it's the arrows that add.",
    ],
    fix: "Multiply along each way, add the arrows of all the ways that lead to the same end, and square once at the very end.",
    always: "Add the arrows first. Square once, at the very end.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, but it isn't what was asked for yet. It may be an amplitude that still has to be squared, or it may belong to the other state. It feels like the answer because getting there already took some work.",
    why: [
      "A device that's as uncertain as a coin toss has an amplitude of 0.71 for each side. If that were the chance, the two sides together would make 142 percent. Square them, and you get 50 and 50.",
      "It helps to name what you have. A chance is always between 0 and 1, so a number below zero, or one with an i in it, can't be a chance. An energy comes in electronvolts, and a time comes in seconds.",
    ],
    fix: "Say what your number is: an amplitude, a chance, an energy, or a time. Then compare that with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "swapped", habit: "direction", name: "Mixed up the two directions",
    thinking: "There's one number for each start and each end, and some of them even have the same size. So it's natural to grab the one you already have and use it for the other direction, forgetting the star that tells the two apart.",
    why: [
      "Ask how much of a state there is in itself. The answer has to be 1. But if you take the list 0.71 and 0.71 i and leave out the star, you get 0.5 − 0.5 = 0, as if the state could never be found in itself.",
      "Think about how the arrows turn. If going there turns the arrow to the left, coming back has to turn it just as far to the right. The length stays the same and the turn is reversed, and that's exactly what the star does.",
    ],
    fix: "Read every amplitude from right to left: first where it starts, then where it ends. If you have the number for the other direction, change the sign of every i.",
    always: "Swap start and end, and every i changes its sign.",
  },
  {
    id: "i-ignored", habit: "sums", name: "Lost an i or a minus sign",
    thinking: "It feels as if only the size of a number really counts. An i or a minus sign next to it looks like a small extra that you can drop, or put back later.",
    why: [
      "But they tell you which way the arrow points. An i is a quarter turn, and two of them make half a turn, so i × i = −1. Two ways with 0.5 and −0.5 cancel completely, while 0.5 and 0.5 give certainty, even though the sizes are the same both times.",
      "A plain number points across, and a number with an i points up. Draw 3 + 4i on graph paper, 3 to the right and 4 up, and measure the straight line. It's 5 long, not 7.",
    ],
    fix: "Carry every sign to the end, and replace i × i with −1 right away. To get a length, treat across and up as the two short sides of a right triangle.",
    always: "An i or a minus is a direction, so carry it to the end.",
  },
  {
    id: "one-part", habit: "part", name: "Left one part out",
    thinking: "One way or one term stood out, and you worked with that one. The others are easy to miss, because they're smaller, or because they were there before you started, or because the question never mentions them.",
    why: [
      "The law has one term for every state that can feed this one, and whatever was there before stays too. If you leave out what goes back from 2 to 1, state 2 keeps filling while state 1 never empties, and soon you'd have more than one molecule.",
      "That gives you a quick test for any list: do the chances still add up to 1? If they don't, a term got left out.",
    ],
    fix: "Before you multiply anything, count the ways, the terms, or the states. Then write one line for each.",
    always: "Count the ways first, then write one line for each.",
  },
  {
    id: "everything-needed", habit: "everyday", name: "Wanted everything on the list",
    thinking: "It seems that a good description needs everything: every part of the thing, and every way it could be. In daily life more detail does make a better picture, and leaving things out feels like cheating.",
    why: [
      "But you leave things out all the time. To say when a train arrives, nobody counts its seats. They're there, but they make no difference to the question.",
      "Here we can see why in numbers. Changing anything inside a nucleus takes many thousand electronvolts, and the flipping of ammonia involves about 0.0001. Whatever stays in the same state the whole time turns all the arrows alike, so it doesn't change any chance.",
    ],
    fix: "Ask what can change in this experiment with the energy that's available. Those states make up the list, and mixtures of them don't need a place of their own.",
    always: "List what can change here, and leave out what stays the same.",
  },
  {
    id: "state-and-law", habit: "names", name: "Mixed up the state and its law",
    thinking: "Three things are easy to mix up here: the thing itself, the list that describes it now, and the table that tells how the list changes. In daily life we never have to separate them. A ball is where it is, and that seems to be all.",
    why: [
      "Take two ammonia molecules, one with the nitrogen on top and one with it below. Their lists are different, 1 and 0 for one and 0 and 1 for the other. But the table is the same for both, because they're the same kind of molecule.",
      "It's no different with balls. Gravity is the same for all of them, but where a ball is depends on how it was thrown. And here, even the exact list only gives you chances for what somebody will find.",
    ],
    fix: "Ask whether the question is about how things are now, how they change, or what somebody will find. The list answers the first, the table the second, and the chances the third.",
    always: "The list says how things are now. The table says how they change.",
  },
  {
    id: "arrows-balanced", habit: "names", name: "Balanced arrows instead of chances",
    thinking: "You know that what one state loses the other gains, and that's true. So it seems that the amplitudes themselves should add up to 1, or that the two links should be opposite, like money changing hands.",
    why: [
      "Follow ammonia for a while. The arrow for the top has shrunk from 1 to 0.955, and the arrow for below has grown from 0 to 0.296. One lost 0.045, and the other gained more than six times as much, so the arrows don't balance.",
      "Now square them. You get 0.91 and 0.09, and together that's 1. It's the chances that balance.",
    ],
    fix: "Square the lengths first. Then what one state loses is what the other gains.",
    always: "Chances add up to 1. Arrows don't.",
  },
  {
    id: "hidden-side", habit: "picture", name: "Gave it a hidden place",
    thinking: "Everything you've ever held was in one definite place at every moment. So half and half seems to mean that it's really on one side and we just don't know which, or that it sits somewhere in between.",
    why: [
      "We can test that. Start with a thousand molecules on top and wait until the chances are half and half. Suppose 500 really were on top now and 500 really below. Each one would start its flipping over from there, and after the same wait it would be half and half again.",
      "In fact, all thousand are below by then. So no molecule had picked a side. Both arrows were there, and they went on together.",
    ],
    fix: "Keep both arrows until somebody looks, and let the law move both of them.",
    always: "Until somebody looks, both arrows are there.",
  },
  {
    id: "same-chances", habit: "names", name: "Took equal chances to mean equal states",
    thinking: "The chances are the same, and chances are all that anybody can measure. So it seems that the states must be the same too, or at least that they'll do the same thing later.",
    why: [
      "The lists 0.71 and 0.71, and 0.71 and 0.71 i, both say half and half. But the first one stays that way for good, while the second goes on until the nitrogen is certain to be on one side. Wait a little, and anybody can see the difference.",
      "Picture two swings passing the middle at the same moment, one going left and one going right. In a photo they look the same, but a moment later they're far apart.",
    ],
    fix: "Compare two things: the lengths of the arrows, and the angle between them.",
    always: "Look at the angle between the arrows, not just at their lengths.",
  },
  {
    id: "always-flips", habit: "everyday", name: "Thought that it always flips",
    thinking: "The flipping is the big news about ammonia, billions of times a second. So it seems that every ammonia molecule must be doing it all the time, whatever state it's in.",
    why: [
      "Hang two equal weights side by side from a slack cord. If you push just one of them, the motion wanders over to the other and back. If you push both together in the same direction, they swing side by side and nothing wanders. The cord is the same as before, and only the start is different.",
      "Flipping needs two hands that turn at different rates. The added mixture has only one hand, and one hand can't drift apart from itself.",
    ],
    fix: "Split the start into its sum and its difference. Things go back and forth only if both are there.",
    always: "One hand alone never flips. Look for two.",
  },
  {
    id: "grows-on", habit: "scaling", name: "Assumed it keeps going as it began",
    thinking: "You used one simple rule from start to finish, such as “twice the time, twice as much.” For short times, or for things that are steady, a rule like that works well, so it's tempting to keep using it.",
    why: [
      "Keep going long enough, though, and the chance would pass 100 percent. That can't happen, so the rule has to bend before it gets there.",
      "It bends because what goes over is fed by what's left. With A t/ħ = 0.1 the chance is 1 percent, and at 0.2 it's 4. But at 0.5 it's 23 instead of 25, and at 1 it's 71 instead of 100. The sine takes care of that for you.",
    ],
    fix: "Use the sine squared for the chance. The square of the time only works while the chance is still small.",
    always: "A chance can't grow past 1, so its rule has to bend.",
  },
  {
    id: "there-and-back", habit: "part", name: "Mixed up over with over and back",
    thinking: "“Over” and “over and back” both sound like one flip, and there's only a factor of 2 between them. You had the right idea and used the other one of the two.",
    why: [
      "Think of a child on a swing. When the child is back where the swing started, one full swing is done. At the far side it's only half done.",
      "It's the same here. The chance of having gone over is sin²(A t/ħ). It reaches 1 when the angle is 90°, and it's back at 0 at 180°. So going over takes half as long as going over and back.",
    ],
    fix: "Write down which of the two times you were given, and draw the curve: 0 at the start, 1 in the middle, 0 at the end.",
    always: "Over is half of over and back. Say which one you mean.",
  },
  {
    id: "half-the-gap", habit: "names", name: "Mixed up A and the gap",
    thinking: "The link is A, and the levels are E₀ − A and E₀ + A. Since A shows up in both of them, it looks as if A should be the distance between the two.",
    why: [
      "Put in some numbers. With E₀ = 100 and A = 3, the levels are 97 and 103. They're 6 apart, and that's twice 3.",
      "A is how far each level has moved away from the middle. A photon has to supply the whole step, from the lower level to the upper one.",
    ],
    fix: "Draw three lines: E₀ in the middle, one level below it, and one above. From the middle to a level is A, and from level to level is 2A.",
    always: "From the middle it's A. From level to level it's 2A.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost a factor in the units",
    thinking: "Some factors hide in small signs. A radian is about 57 degrees, one full turn is 6.28 radians, and ħ is h divided by 6.28. If you lose one of them, the number that comes out still looks perfectly good.",
    why: [
      "You can test your calculator. The sine of a quarter turn is 1, and a quarter turn is 1.57 radians. If it says that the sine of 1.57 is 0.027, it's set to degrees.",
      "And h goes with full turns, while ħ goes with radians. E t/h tells you how many turns the arrow has made, and E t/ħ tells you how many radians. The second number is 6.28 times the first, for the very same arrow.",
    ],
    fix: "Write the unit after every number: turns, radians, or degrees. Use h with turns and ħ with radians.",
    always: "h goes with turns, ħ with radians. Check the calculator.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the rule upside down",
    thinking: "You had the right numbers, but you divided where you should multiply, or the other way around. With h, ħ, and powers of ten all in one rule, it easily ends up upside down.",
    why: [
      "Make one number huge and ask what has to happen. A stronger link makes the flipping faster, so with a huge A the time has to be tiny. If your rule gives a long time instead, it's upside down.",
      "The units tell you too. An energy divided by h is a number of times per second, and h divided by an energy is a time.",
    ],
    fix: "Before you trust a rule, say it in words: does more of this give more of that, or less?",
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
  ["An electron", "1 is spin up, and 2 is spin down"], ["A photon", "1 is vertical polarization, and 2 is horizontal polarization"], ["An ammonia molecule", "1 is nitrogen on top, and 2 is nitrogen below"],
  ["A quantum bit", "1 and 2 are its two levels"], ["A neutron", "1 and 2 are two paths through a crystal"], ["An electron", "1 and 2 are two tiny boxes on a chip"], ["A silver atom", "1 is the upper beam behind a magnet, and 2 is the lower one"],
] as const;

const overlap: Idea = {
  id: "overlap", name: "How much of one state is in another",
  spot: "You're given lists of amplitudes, and you're asked for a chance, for a missing arrow, or how likely it is that a thing in one state will be found in another.",
  teach: [
    "Two friends rate the same two songs. Amara gives them 0.8 and 0.6, and Ben gives them 0.96 and 0.28. How similar is their taste? Multiply their two ratings for each song and add: 0.77 + 0.17 = 0.94. That's close to 1, so they like nearly the same music. If Ben gives 0.6 and −0.8, you get 0.48 − 0.48 = 0, and they have nothing in common.",
    "⟨χ | φ⟩ does exactly this. It puts one list next to the other and tells you how well they agree, and its square is the chance that a thing in the state φ will be found in χ. For a state and itself it has to be 1, which is why the squares in a list always add up to 1.",
    "But amplitudes are arrows, so they have directions too. To compare two clock hands you want the angle between them, which means subtracting one angle from the other. Multiplying adds angles, so we first have to turn one list backward by changing the sign of every i. That's the star. With it, two hands that point the same way give an angle of zero and count in full.",
  ],
  see: {
    demo: { plot: "halfamp" },
    guess: "How much “up” is there in a spin that comes from a tilted machine? This graph shows both numbers in the list, one for up and one for down. At 0° the list is 1 and 0. Guess the two numbers at 90°, and guess at which tilt there's no up left at all. Then move the tilt and read them off.",
    saw: "At 90° the amplitude for up is 0.71, and the chance is 50%. There's no up left at 180°, where the spin is down. The curve for down is below zero there, but that minus is only a direction, and squaring removes it. Square both curves at any tilt and add them, and you always get 1.",
  },
  plan: [
    "Write the two lists one under the other. The list of the state you end in, ⟨χ |, gets the star: change the sign of every i in it.",
    "Multiply the matching numbers, one product for each base state. Replace i × i with −1.",
    "Add the products, across with across and up with up.",
    "Square the length of the sum, and check that the result is between 0 and 1.",
  ],
  say: {
    ask: "What does the number ⟨χ | φ⟩ tell you, and how do you get it from two lists?",
    points: ["It tells you how much of χ there is in φ", "You multiply matching numbers and add", "The list of χ gets a star, because you need its numbers in the other direction", "Its square is the chance of finding χ"],
    model: "It's the amplitude for finding a thing in the state χ when it starts in the state φ, so it tells me how well the two states agree. I multiply the matching numbers of the two lists and add. The list of χ needs the star first, because I want the amplitudes that end in χ, not the ones that start there. Then I square the length, and that's the chance.",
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
          question: `${who} is in a state with C${k === 1 ? "₁" : "₂"} = ${show([x, y])}. ${here} What is the chance, in percent, of finding it in state ${k}?`,
          right: { value, why: `The arrow goes ${num(x)} across and ${num(Math.abs(y))} ${y < 0 ? "down" : "up"}, so the square of its length is ${num(x * x)} + ${num(y * y)} = ${num(value / 100)}.` },
          wrong: [
            { value: 100 * (x * x - y * y), why: `You squared the number as it is, and i × i gave you a minus. To get the length, multiply the number by its conjugate, and then both squares are positive.`, mistake: "swapped", work: [`${num(x)}² − ${num(Math.abs(y))}² = ${num(x * x - y * y)}`] },
            { value: 100 * (x + Math.abs(y)) ** 2, why: "You added the two parts like ordinary numbers. But one goes across and the other goes up, so they're the short sides of a right triangle.", mistake: "i-ignored", work: [`(${num(x)} + ${num(Math.abs(y))})² = ${num((x + Math.abs(y)) ** 2)}`] },
            { value: 100 * Math.hypot(x, y), why: "That's the length of the arrow. The chance is its square.", mistake: "stopped-early", work: [`√(${num(x * x)} + ${num(y * y)}) = ${num(Math.hypot(x, y))}`] },
            { value: 100 * x * x, why: "You used only the part without the i. The part with the i makes the arrow longer too.", mistake: "one-part", work: [`${num(x)}² = ${num(x * x)}`] },
          ],
          typed: { unit: "%", hint: "How long is the arrow? Treat the two parts as the short sides of a right triangle, then square the length." },
          solution: [`The number ${show([x, y])} is an arrow that goes ${num(x)} across and ${num(Math.abs(y))} ${y < 0 ? "down" : "up"}.`, `By Pythagoras the square of its length is ${num(x)}² + ${num(Math.abs(y))}² = ${num(x * x)} + ${num(y * y)} = ${num(value / 100)}.`, `The square of the length is the chance, so it's ${num(value)} percent.`],
          sense: `The other state gets the rest, ${num(100 - value)} percent.`,
          proof: () => { const angle = Math.atan2(y, x); return 100 * (x / Math.cos(angle)) ** 2; },
        };
      }
      if (kind === 1) {
        const p = r.int(2, 18) * 5, a = round(Math.sqrt(p / 100), 2), rest = 1 - a * a, value = Math.sqrt(rest), k = r.pick([1, 2] as const), [k1, k2] = k === 1 ? ["C₁", "C₂"] : ["C₂", "C₁"], tail = r.pick(["", " i"]);
        return {
          question: `${who} is in a state with ${k1} = ${num(a)}${tail}. ${here} How long is the arrow ${k2}?`,
          right: { value, why: `The chances add up to 1. State ${k} has ${num(a)}² = ${num(a * a)}, which leaves ${num(rest)}, so the other arrow is ${root(rest)} = ${num(value)} long.` },
          wrong: [
            { value: 1 - a, why: "You made the two arrows add up to 1. It's their squares, the chances, that do that.", mistake: "arrows-balanced", work: [`1 − ${num(a)} = ${num(1 - a)}`] },
            { value: rest, why: "That's the chance for the other state. The arrow is its square root.", mistake: "stopped-early", work: [`1 − ${num(a)}² = ${num(rest)}`] },
            { value: a, why: "That's the arrow you were given. The other one has to match the chance that's left, and the two are equally long only when the chances are half and half.", mistake: "one-part", work: [`${k1} is ${num(a)} long, so ${k2} should be just as long.`] },
          ],
          typed: { unit: "", hint: "The two chances add up to 1, so first find the chance that's left." },
          solution: [`The chance for state ${k} is the square of the length: ${num(a)}² = ${num(a * a)}.${tail ? " (The i only turns the arrow.)" : ""}`, `It has to be found somewhere, so the other state gets 1 − ${num(a * a)} = ${num(rest)}.`, `That's a chance, and the arrow is its square root: ${root(rest)} = ${num(value)}.`],
          sense: `Together the two arrows are ${num(a + value)} long, which is more than 1. That's fine, because only their squares have to add up to 1.`,
          proof: () => solve((c) => a * a + c * c - 1, 0, 1),
        };
      }
      const w1 = r.int(10, 60) / 100, w2 = (r.sign() * r.int(10, 45)) / 100, sum = w1 + w2, value = 100 * sum * sum;
      if (Math.abs(sum) > 0.98 || value < 1 || Math.abs(Math.abs(w1) - Math.abs(w2)) < 0.04) return null;
      return {
        question: `${who} is in the state φ. ${here} You want to know whether it will be found in the state χ. By way of 1 the amplitude is ${num(w1)}, and by way of 2 it is ${num(w2)}. Nothing records which way it went. What is the chance of finding it in χ, in percent?`,
        right: { value, why: `The two ways add as arrows: ${num(w1)} ${w2 < 0 ? "−" : "+"} ${num(Math.abs(w2))} = ${num(sum)}. Squared, that's ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (w1 * w1 + w2 * w2), why: "You squared each way by itself and added the chances. That would only be right if something recorded which way it went.", mistake: "chances-added", work: [`${num(w1)}² + ${num(Math.abs(w2))}² = ${num(w1 * w1 + w2 * w2)}`] },
          { value: 100 * sum, why: "That's the amplitude. The chance is its square.", mistake: "stopped-early", work: [`${num(w1)} ${w2 < 0 ? "−" : "+"} ${num(Math.abs(w2))} = ${num(sum)}`] },
          { value: 100 * Math.max(w1 * w1, w2 * w2), why: "You used only the stronger way. The other one leads to the same end, so it counts too.", mistake: "one-part", work: [`${num(Math.max(w1, Math.abs(w2)))}² = ${num(Math.max(w1 * w1, w2 * w2))}`] },
        ],
        typed: { unit: "%", hint: "Two ways lead to the same end, and nobody knows which one was taken. What do you add, and what do you do at the very end?" },
        solution: ["Both ways end in χ, and nothing records which one was taken, so the arrows add.", `${num(w1)} ${w2 < 0 ? "−" : "+"} ${num(Math.abs(w2))} = ${num(sum)}.`, `Now square: ${num(value / 100)}, or ${num(value)} percent.`],
        sense: w2 < 0 ? `The second way cancels part of the first. The first one alone would give ${num(100 * w1 * w1)} percent.` : `You get more than the two chances added, which would be ${num(100 * (w1 * w1 + w2 * w2))} percent, because both arrows point the same way.`,
        proof: () => 100 * loudness([[w1, 0], [Math.abs(w2), w2 < 0 ? Math.PI : 0]]),
      };
    }
    if (level === 2) {
      const [a, b] = r.pick(LISTS), [c, d] = r.pick(LISTS), sb = r.sign(), sd = r.sign(), imaginary = r.chance(0.6), part = sb * sd * b * d, amp = a * c + part, value = 100 * amp * amp;
      if (value < 1 || value > 99.5) return null;
      const phi: C[] = imaginary ? [[a, 0], [0, sb * b]] : [[a, 0], [sb * b, 0]], chi: C[] = imaginary ? [[c, 0], [0, sd * d]] : [[c, 0], [sd * d, 0]], line = `${num(a * c)} ${part < 0 ? "−" : "+"} ${num(Math.abs(part))} = ${num(amp, 4)}`;
      return {
        question: `${who} is in a state with C₁ = ${num(a)} and C₂ = ${show(phi[1])}. ${here} Another state χ has the list ${num(c)} and ${show(chi[1])}. What is the chance, in percent, of finding ${it} in the state χ?`,
        right: { value, why: `${imaginary ? "With the star on the list of χ, the" : "The"} two products are ${num(a * c)} and ${num(part)}. They add up to ${num(amp, 4)}, and squared, that's ${num(value / 100)}.` },
        wrong: [
          ...(imaginary ? [{ value: 100 * (a * c - part) ** 2, why: "You forgot the star. The list of χ tells you how to get from χ to 1 and 2. You need the other direction, into χ, so the i changes its sign.", mistake: "swapped", work: [`${show(chi[1])} × ${sb < 0 ? `(${show(phi[1])})` : show(phi[1])} = ${num(-part)}`, `${num(a * c)} ${-part < 0 ? "−" : "+"} ${num(Math.abs(part))} = ${num(a * c - part, 4)}`] }] : []),
          { value: 100 * (a * a * c * c + b * b * d * d), why: "You squared each way first and added the chances. But nothing records whether it went by way of 1 or 2.", mistake: "chances-added", work: [`${num(a * c)}² + ${num(b * d)}² = ${num(a * a * c * c + b * b * d * d)}`] },
          { value: 100 * Math.abs(amp), why: "That's the size of the amplitude. Square it to get the chance.", mistake: "stopped-early", work: [`${line}`] },
          { value: 100 * a * a * c * c, why: "You followed only the way through state 1. There's a second one, through state 2.", mistake: "one-part", work: [`${num(c)} × ${num(a)} = ${num(a * c)}`, `${num(a * c)}² = ${num(a * a * c * c)}`] },
        ],
        typed: { unit: "%", hint: `Multiply the matching numbers${imaginary ? ", with the star on the list of χ" : ""}, add the two products, and square at the end.` },
        solution: [
          ...(imaginary ? [`We need the amplitudes that end in χ, so change the sign of the i in its list: ⟨χ | 1⟩ = ${num(c)} and ⟨χ | 2⟩ = ${show([0, -sd * d])}.`] : [`The list of χ has no i in it, so the star changes nothing: ⟨χ | 1⟩ = ${num(c)} and ⟨χ | 2⟩ = ${num(sd * d)}.`]),
          `By way of 1: ${num(c)} × ${num(a)} = ${num(a * c)}.`,
          `By way of 2: ${imaginary ? show([0, -sd * d]) : num(sd * d)} × ${sb < 0 ? `(${show(phi[1])})` : show(phi[1])} = ${num(part)}.${imaginary ? " (That uses i × i = −1.)" : ""}`,
          `Add the two ways: ${line}.`,
          `Square it: ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: value > 80 ? "The two lists are nearly the same, so we'd expect a high chance." : value < 20 ? "The two states have little in common, so a small chance makes sense." : "The two states are partly alike, so a chance in between makes sense.",
        proof: () => 100 * nearness(phi, chi),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [a, b] = r.pick(LISTS), [p, q] = r.pick(LISTS), [c, d] = r.pick(LISTS), sq = r.sign(), sd = r.sign(), phi: C[] = [[a, 0], [b * p, sq * b * q]], chi: C[] = [[c, 0], [sd * d, 0]];
      const x = a * c + sd * d * b * p, y = sd * d * b * q * sq, value = 100 * (x * x + y * y);
      if (value < 2 || a === 0.28 || p === 0.28) return null;
      return {
        question: `${who} is in a state with C₁ = ${num(a)} and C₂ = ${show(phi[1])}. ${here} A second state χ has the list ${num(c)} and ${num(sd * d)}. What is the chance, in percent, of finding ${it} in the state χ?`,
        right: { value, why: `The two ways add up to ${show([round(x, 4), round(y, 4)])}. The square of its length is ${num(x * x, 4)} + ${num(y * y, 4)} = ${num(value / 100, 4)}.` },
        wrong: [
          { value: 100 * x * x, why: "You squared only the part that goes across. The sum also has a part with an i, and that makes the arrow longer.", mistake: "one-part", work: [`${signed(x)}² = ${num(x * x)}`] },
          { value: 100 * (a * c + sd * d * b) ** 2, why: `You used the length of C₂, which is ${num(b)}, as if it pointed straight across like C₁. It points partly ${sq < 0 ? "down" : "up"}, so its whole length doesn't line up with the other arrow.`, mistake: "i-ignored", work: [`${num(a * c)} ${sd < 0 ? "−" : "+"} ${num(b * d)} = ${num(a * c + sd * d * b)}`, `Squared: ${num((a * c + sd * d * b) ** 2)}`] },
          { value: 100 * (a * a * c * c + b * b * d * d), why: "You added the chances of the two ways. The arrows have to be added first, across with across and up with up.", mistake: "chances-added", work: [`${num(a * c)}² + ${num(b * d)}² = ${num(a * a * c * c + b * b * d * d)}`] },
          { value: 100 * Math.hypot(x, y), why: "That's the length of the sum. The chance is its square.", mistake: "stopped-early", work: [`√(${num(x * x)} + ${num(y * y)}) = ${num(Math.hypot(x, y))}`] },
        ],
        typed: { unit: "%", hint: "Multiply the matching numbers. Add across with across and up with up, and then square the length of the result." },
        solution: [
          "The list of χ has no i, so the star changes nothing.",
          `By way of 1: ${num(c)} × ${num(a)} = ${num(a * c)}. This arrow points across.`,
          `By way of 2: ${num(sd * d)} × (${show(phi[1])}) = ${show([round(sd * d * b * p, 5), round(y, 5)])}. This one is at an angle.`,
          `Add the parts that go across: ${num(a * c)} ${sd < 0 ? "−" : "+"} ${num(d * b * p)} = ${num(x, 4)}. The part with the i has nothing to add to, so it stays ${up(round(y, 4))}.`,
          `Square the length: ${num(x * x, 4)} + ${num(y * y, 4)} = ${num(value / 100, 4)}, or ${num(value)} percent.`,
        ],
        sense: `If both arrows pointed the same way it would be ${num(100 * (a * c + d * b) ** 2)} percent, and if they pointed opposite ways it would be ${num(100 * (a * c - d * b) ** 2)}. The answer has to be in between.`,
        proof: () => 100 * nearness(phi, chi),
      };
    }
    if (kind === 1) {
      const p = r.pick([4, 9, 10, 16, 20, 25, 30, 36, 40]), q = r.pick([4, 10, 16, 20, 25, 30, 36, 45, 49, 60, 64]), most = r.chance(0.5), a = Math.sqrt(p / 100), b = Math.sqrt(1 - p / 100), c = Math.sqrt(q / 100), d = Math.sqrt(1 - q / 100), low = (a * c - b * d) ** 2, high = (a * c + b * d) ** 2, value = 100 * (most ? high : low);
      if (value < 1 || value > 99) return null;
      return {
        question: `${who} would be found in state 1 with a chance of ${p} percent and in state 2 with ${100 - p} percent. ${here} For another state χ these two chances are ${q} and ${100 - q} percent. Nobody knows the angles between the arrows. What is the ${most ? "greatest" : "smallest"} possible chance, in percent, of finding ${it} in the state χ?`,
        right: { value, why: `The arrows for the two ways have lengths √(${num(p / 100)} × ${num(q / 100)}) = ${num(a * c)} and √(${num(1 - p / 100)} × ${num(1 - q / 100)}) = ${num(b * d)}. When they point ${most ? "the same way, they add up to" : "opposite ways, they leave"} ${num(Math.sqrt(value / 100))}, and squared, that's ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (a * a * c * c + b * b * d * d), why: "You multiplied and added the chances. That's only right if something records whether it went through 1 or 2. Arrows can give more than that, or less.", mistake: "chances-added", work: [`${num(p / 100)} × ${num(q / 100)} + ${num(1 - p / 100)} × ${num(1 - q / 100)} = ${num(a * a * c * c + b * b * d * d)}`] },
          { value: 100 * Math.sqrt(value / 100), why: "That's the amplitude. You still have to square it.", mistake: "stopped-early", work: [`${num(b * d, 4)} ${most ? "+" : "−"} ${num(a * c, 4)} = ${num(b * d + (most ? 1 : -1) * a * c, 4)}`] },
          { value: 100 * Math.max(a * c, b * d) ** 2, why: "You used only the stronger way. The other one is always there too, and its arrow either adds or cancels.", mistake: "one-part", work: [`${num(Math.max(a * c, b * d))}² = ${num(Math.max(a * c, b * d) ** 2)}`] },
        ],
        typed: { unit: "%", hint: "Take square roots to get the lengths of all four arrows. Then ask how the two ways have to point to give the most or the least." },
        solution: [
          `The lengths are the square roots of the chances: ${num(a)} and ${num(b)} for the first state, ${num(c)} and ${num(d)} for χ.`,
          `By way of 1 the arrow is ${num(a)} × ${num(c)} = ${num(a * c)} long, and by way of 2 it is ${num(b)} × ${num(d)} = ${num(b * d)}.`,
          `The angle between them could be anything. The sum is ${most ? "longest when they point the same way" : "shortest when they point opposite ways"}: ${num(Math.sqrt(value / 100))}.`,
          `Square it: ${num(value)} percent.`,
        ],
        sense: `Any chance from ${num(100 * low, 2)} to ${num(100 * high, 2)} percent is possible. So the chances alone don't tell you everything about a state.`,
        proof: () => { let found = most ? 0 : 1; for (let i = 0; i < 360; i++) { const t = (i * Math.PI) / 180, now = nearness([[a, 0], [b, 0]], [[c, 0], [d * Math.cos(t), d * Math.sin(t)]]); found = most ? Math.max(found, now) : Math.min(found, now); } return 100 * found; },
      };
    }
    const one = r.shuffle(r.pick(THREES)), two = r.shuffle(r.pick(THREES)), signs = [r.sign(), r.sign()], phi = [one[0], signs[0] * one[1], signs[1] * one[2]], products = phi.map((x, k) => x * two[k]), sum = products.reduce((x, y) => x + y), value = 100 * sum * sum;
    if (value < 2 || value > 98) return null;
    const [what, it3] = r.pick([["An atom of spin one has three base states: up, middle, and down", "atom"], ["An electron can sit in one of three tiny boxes in a row", "electron"], ["An extra electron can sit on one of three groups of a molecule", "electron"]] as const);
    return {
      question: `${what}. Its list is ${phi.map((x) => num(x)).join(", ").replace(/, ([^,]+)$/, " and $1")}. Another state χ has the list ${two.map((x) => num(x)).join(", ").replace(/, ([^,]+)$/, " and $1")}. What is the chance, in percent, of finding the ${it3} in the state χ?`,
      right: { value, why: `Three base states mean three ways. The products are ${products.map((x) => num(x)).join(", ").replace(/, ([^,]+)$/, " and $1")}. They add up to ${num(sum, 4)}, and squared, that's ${num(value / 100)}.` },
      wrong: [
        { value: 100 * products.reduce((x, y) => x + y * y, 0), why: "You squared each way and added the chances. Nothing tells the three ways apart, so the arrows add first.", mistake: "chances-added", work: [`${products.map((x) => `${num(Math.abs(x))}²`).join(" + ")} = ${num(products.reduce((x, y) => x + y * y, 0))}`] },
        { value: 100 * (products[0] + products[1]) ** 2, why: "You have two of the three ways. The third base state is a way too.", mistake: "one-part", work: [`${num(products[0])} ${products[1] < 0 ? "−" : "+"} ${num(Math.abs(products[1]))} = ${num(products[0] + products[1])}`, `Squared: ${num((products[0] + products[1]) ** 2)}`] },
        { value: 100 * Math.abs(sum), why: "That's the size of the amplitude. Now square it.", mistake: "stopped-early", work: [`The three products add up to ${num(sum, 4)}.`] },
        ...(signs[0] + signs[1] < 2 ? [{ value: 100 * products.reduce((x, y) => x + Math.abs(y), 0) ** 2, why: "You left out the minus signs. An arrow with a minus points the other way, so it cancels part of the others.", mistake: "i-ignored", work: [`${products.map((x) => num(Math.abs(x))).join(" + ")} = ${num(products.reduce((x, y) => x + Math.abs(y), 0), 4)}`] }] : []),
      ],
      typed: { unit: "%", hint: "It's the same rule as for two base states, just with one more way." },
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
  ["A mirror lets part of the light through and reflects the rest upward. State 1 is light moving to the right, and state 2 is light moving upward", "photon"],
  ["A microwave pulse acts on a quantum bit with the levels 1 and 2", "bit"],
  ["A short time in a magnetic field acts on a spin. State 1 is up, and state 2 is down", "spin"],
  ["Two glass fibers run side by side for a short stretch, and light leaks from one to the other. State 1 is light in the left fiber, and state 2 is light in the right one", "photon"],
  ["A thin crystal sends part of a neutron beam off into a second beam. The straight beam is state 1, and the other one is state 2", "neutron"],
] as const;
/** The chance to come out in state 2, for devices taken as short waits of a flipping molecule. */
const waits = (angles: number[], start = TOP): number => over(angles.reduce((x, y) => x + y, 0), start);

const devices: Idea = {
  id: "devices", name: "Two devices in a row",
  spot: "Something passes through one device or several, and you know the amplitudes for staying and for going over. You're asked where it comes out.",
  teach: [
    "Think of headphones that cancel noise. The sound of the airplane reaches your ear in two ways: straight through the shell, and from a small speaker that plays the same sound upside down. Together, the two sounds make silence. What counts isn't how much arrives by each way, but whether the two push in the same direction when they meet.",
    "Devices for atoms and light work like that too. Each device is a small table that gives the amplitude for staying and the amplitude for going over. To follow something through several devices, write down every way from the start to the end you're asked about. Along one way the amplitudes multiply, because one thing happens after another. At the end, you add the ways.",
    "Here's a surprising example. In the first device, a thing stays with 0.6 and goes over with 0.8 i, and in the second, with 0.8 and 0.6 i. To end where it began, it can stay twice, 0.6 × 0.8 = 0.48, or go over and back, 0.8 i × 0.6 i = −0.48. The sum is 0, so it never comes out there, even though each way alone would bring it there with a chance of 23 percent.",
    "If somebody checks between the devices, the ways can be told apart. Then nothing cancels anymore, and the chances add as they do in daily life.",
  ],
  see: {
    demo: { plot: "arrows" },
    guess: "Two ways lead to the same end. By itself, the first would give a chance of 1 on this scale, and we'll make the second just as strong. What do the two give together when their arrows point the same way, at 0°, and when they're opposite, at 180°? Then guess again for a second way that's half as strong.",
    saw: "Two equal ways give 4 and 0. With the second at half strength you get 2.25 and 0.25. The flat line is what you get if something records the way: 2 in the first case and 1.25 in the second. Only then can you add the chances.",
  },
  plan: [
    "Write down where it starts and where it has to end.",
    "List every way to get there, one through each base state in between. With two devices there are two ways.",
    "Multiply the amplitudes along each way. Two i's make −1.",
    "Add the ways if nothing records which one was taken. If something does, square each one first.",
    "Square the length of the sum.",
  ],
  say: {
    ask: "Two devices in a row each act like a coin toss, and yet the final result is certain. How can that be?",
    points: ["Two ways lead to each end", "Along each way the amplitudes multiply, and two i's make a minus", "The ways add as arrows, and at one end they cancel", "At the other end they point the same way"],
    model: "A real coin has already landed on one side before the second toss. Here nothing records what happened in the middle, so both ways are still open. To come out in state 1, it can stay and stay, or go over and back. The two i's make that second way negative, so the two arrows cancel. For state 2, both ways point in the same direction, so everything comes out there.",
  },
  step: "Two tosses of a coin",
  before: { lesson: "amplitudes", what: "why we multiply arrows along one way and add them for different ways" },
  make: (r, level): Made | null => {
    const [story, thing] = r.pick(DEVICES), [c, s] = r.pick(LISTS), x = Math.atan2(s, c), table = `The amplitude for staying is ${num(c)}, and the amplitude for going over is ${num(s)} i.`;
    if (level === 1) {
      const kind = r.int(0, 2), from = r.pick([1, 2] as const), to = from === 1 ? 2 : 1;
      if (kind === 0) {
        const turn = r.pick([20, 40, 45, 55, 60, 80]), [stay, go] = [round(Math.cos((turn * Math.PI) / 200), 2), round(Math.sin((turn * Math.PI) / 200), 2)], wantStay = r.chance(0.4), amp = wantStay ? stay : go, value = 100 * amp * amp;
        return {
          question: `${story}. The amplitude for staying is ${num(stay)}, and the amplitude for going over is ${num(go)} i. A ${thing} goes in as state ${from}. What is the chance, in percent, that it comes out as state ${wantStay ? from : to}?`,
          right: { value, why: `It ${wantStay ? "has to stay" : "has to go over"}, and the amplitude for that is ${wantStay ? num(stay) : `${num(go)} i`}. That arrow is ${num(amp)} long${wantStay ? "" : ", since the i only turns it"}, and ${num(amp)}² = ${num(amp * amp)}.` },
          wrong: [
            { value: 100 * amp, why: "You used the amplitude as if it were a chance. Square its length first.", mistake: "stopped-early", work: [`${num(amp)} is ${num(100 * amp)} percent.`] },
            { value: 100 * (wantStay ? go : stay) ** 2, why: `That's the chance of coming out as state ${wantStay ? to : from}. Read the question once more: which state does it go in as, and which one should it come out as?`, mistake: "swapped", work: [`${num(wantStay ? go : stay)}² = ${num((wantStay ? go : stay) ** 2)}`] },
            ...(wantStay ? [] : [{ value: -value, why: "You squared the i as well and got a minus. A chance is the square of the length, and the length of 0.5 i is 0.5.", mistake: "i-ignored", work: [`(${num(go)} i)² = −${num(go * go)}`] }]),
          ],
          typed: { unit: "%", hint: "Which of the two amplitudes does this question need? And how long is that arrow?" },
          solution: [`It goes in as ${from} and has to come out as ${wantStay ? from : to}. So it ${wantStay ? "stays, and the amplitude is" : "goes over, and the amplitude is"} ${wantStay ? num(stay) : `${num(go)} i`}.`, `The length of this arrow is ${num(amp)}.${wantStay ? "" : " The i turns it by a quarter turn, but doesn't make it longer or shorter."}`, `Square the length: ${num(amp)}² = ${num(amp * amp)}, or ${num(value)} percent.`],
          sense: `The other state gets the rest, about ${num(100 - value, 2)} percent.`,
          proof: () => 100 * (wantStay ? 1 - over(Math.acos(stay)) : over(Math.asin(go))),
        };
      }
      const [c2, s2] = r.pick(LISTS), blocked = r.pick([1, 2] as const), way = blocked === 2 ? c * c2 : s * s2, other = blocked === 2 ? s * s2 : c * c2, value = 100 * way * way;
      if (kind === 1) return value < 1 ? null : {
        question: `${story}. There are two such devices in a row. In the first, the amplitude for staying is ${num(c)} and for going over ${num(s)} i. In the second, they are ${num(c2)} and ${num(s2)} i. A ${thing} goes in as state 1. Between the two, state ${blocked} is blocked, so whatever is there gets caught. What is the chance, in percent, that it comes out as state 1?`,
        right: { value, why: `Only the way through state ${blocked === 2 ? 1 : 2} is open. Along it the amplitudes multiply, so the length is ${num(blocked === 2 ? c : s)} × ${num(blocked === 2 ? c2 : s2)} = ${num(way)}. Squared, that's ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (c * c2 - s * s2) ** 2, why: "You also counted the way that's blocked. Nothing gets through there.", mistake: "everything-needed", work: [`${num(c * c2)} − ${num(s * s2)} = ${num(c * c2 - s * s2)}`, `Squared: ${num((c * c2 - s * s2) ** 2)}`] },
          { value: 100 * way, why: "That's the length of the amplitude. Now square it.", mistake: "stopped-early", work: [`${num(blocked === 2 ? c : s)} × ${num(blocked === 2 ? c2 : s2)} = ${num(way)}`] },
          { value: 100 * other * other, why: `That's the way through state ${blocked}, which is the one that's blocked.`, mistake: "one-part", work: [`${num(blocked === 2 ? s : c)} × ${num(blocked === 2 ? s2 : c2)} = ${num(other)}`, `Squared: ${num(other * other)}`] },
        ],
        typed: { unit: "%", hint: "Only one way is left. Multiply along it, then square the length." },
        solution: [`State ${blocked} is blocked in the middle, so the only way left is ${blocked === 2 ? "stay and stay" : "over and back"}.`, `Along one way the amplitudes multiply, so the length is ${num(blocked === 2 ? c : s)} × ${num(blocked === 2 ? c2 : s2)} = ${num(way)}.`, `Square it: ${num(value / 100)}, or ${num(value)} percent.`],
        sense: "With only one way there's nothing to cancel, so here you could also have multiplied the two chances.",
        proof: () => { const first = over(Math.atan2(s, c)), second = over(Math.atan2(s2, c2)); return 100 * (blocked === 2 ? (1 - first) * (1 - second) : first * second); },
      };
      const [a, b] = r.pick(LISTS), stay = c * a, came = s * b, amp = stay - came, chance = 100 * amp * amp;
      return Math.abs(amp) < 0.05 ? null : {
        question: `${story}. ${table} A ${thing} goes in with the list C₁ = ${num(a)} and C₂ = ${num(b)} i. What is the new C₁?`,
        right: { value: amp, why: `What stays is ${num(c)} × ${num(a)} = ${num(stay)}. What comes over from 2 is ${num(s)} i × ${num(b)} i = −${num(came)}. Together that's ${num(amp)}.` },
        wrong: [
          { value: stay + came, why: "You took i × i as +1. It's −1, so what comes over from state 2 cancels part of what stayed.", mistake: "i-ignored", work: [`${num(stay)} + ${num(came)} = ${num(stay + came)}`] },
          { value: stay, why: "That's what stays in state 1. Something also comes over from state 2.", mistake: "one-part", work: [`${num(c)} × ${num(a)} = ${num(stay)}`] },
          { value: chance / 100, why: "That's the chance. The question asks for the amplitude itself.", mistake: "stopped-early", work: [`${signed(amp)}² = ${num(chance / 100)}`] },
        ],
        typed: { unit: "", hint: "Two things end up in state 1: what stays there, and what comes over from 2. Remember that i × i = −1." },
        solution: ["Both old amplitudes feed the new C₁: new C₁ = (stay) × C₁ + (go over) × C₂.", `What stays: ${num(c)} × ${num(a)} = ${num(stay)}.`, `What comes over: ${num(s)} i × ${num(b)} i = −${num(came)}, because i × i = −1.`, `Together ${num(stay)} − ${num(came)} = ${num(amp)}.`],
        sense: `Its square is ${num(chance / 100)}, so ${num(chance)} percent of them come out in state 1.`,
        proof: () => follow(pair(), [[a, 0], [0, b]], x)[0][0],
      };
    }
    const [c2, s2] = r.pick(LISTS), y = Math.atan2(s2, c2);
    if (level === 2) {
      const end = r.pick([1, 2] as const), one = end === 1 ? c * c2 : c * s2, two = end === 1 ? -s * s2 : s * c2, amp = one + two, value = 100 * amp * amp, same = c === c2, tail = end === 1 ? "" : " i";
      if (value < 1 || value > 99.9) return null;
      return {
        question: `${story}. ${same ? `${table} There are two such devices in a row.` : `There are two such devices in a row. In the first, the amplitude for staying is ${num(c)} and for going over ${num(s)} i. In the second, they are ${num(c2)} and ${num(s2)} i.`} A ${thing} goes in as state 1, and nobody checks in between. What is the chance, in percent, that it comes out as state ${end}?`,
        right: { value, why: `The two ways give ${num(one)}${tail} and ${num(two)}${tail}. They add up to ${num(amp, 4)}${tail}, and the square of the length is ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (one * one + two * two), why: "You added the chances of the two ways. That's what happens if somebody checks in between, and here nobody does.", mistake: "chances-added", work: [`${num(Math.abs(one))}² + ${num(Math.abs(two))}² = ${num(one * one + two * two)}`] },
          ...(end === 1 ? [{ value: 100 * (one - two) ** 2, why: "You took i × i as +1. The two i's on the way over and back make −1, so this way cancels part of the other.", mistake: "i-ignored", work: [`${num(one)} + ${num(-two)} = ${num(one - two)}`] }] : []),
          { value: 100 * Math.abs(amp), why: "That's the length of the amplitude. Now square it.", mistake: "stopped-early", work: [`The two ways add up to ${num(amp, 4)}${tail}.`] },
          { value: 100 * one * one, why: `You followed only the first way (${end === 1 ? "stay and stay" : "stay, then over"}). There's a second one, through state 2.`, mistake: "one-part", work: [`${num(c)} × ${num(end === 1 ? c2 : s2)} = ${num(one)}`, `Squared: ${num(one * one)}`] },
        ],
        typed: { unit: "%", hint: "Two ways lead to this end, one through each state. Multiply along each one, add them, and only then square." },
        solution: end === 1 ? [
          "To come out in 1, it can stay twice, or go over and come back.",
          `Stay and stay: ${num(c)} × ${num(c2)} = ${num(one)}.`,
          `Over and back: ${num(s)} i × ${num(s2)} i = ${num(two)}, because i × i = −1.`,
          `Nobody checked, so the arrows add: ${num(one)} − ${num(-two)} = ${num(amp, 4)}.`,
          `Square it: ${num(value / 100)}, or ${num(value)} percent.`,
        ] : [
          "To come out in 2, it can stay and then go over, or go over and then stay.",
          `Stay, then over: ${num(c)} × ${num(s2)} i = ${num(one)} i.`,
          `Over, then stay: ${num(s)} i × ${num(c2)} = ${num(two)} i.`,
          `Both point up, so they add to ${num(amp, 4)} i.`,
          `Square the length: ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: `The other state gets ${num(100 - value)} percent. ${end === 1 ? "There" : "Here"} the two ways point in the same direction.`,
        proof: () => 100 * (end === 2 ? waits([x, y]) : 1 - waits([x, y])),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const wave = r.pick([405, 450, 532, 589, 633, 650, 780, 852]), late = r.int(2, 34) / 40, nm = round(late * wave, 3), deg = (360 * nm) / wave, end = r.pick([1, 2] as const), apart = end === 1 ? Math.abs(180 - deg) : Math.min(deg, 360 - deg), value = 100 * Math.cos((apart * Math.PI) / 360) ** 2;
      if (value < 2 || value > 98) return null;
      return {
        question: `Light with a wavelength of ${wave} nm (billionths of a meter) hits a half-silvered mirror. The amplitude to go through is 1/√2, and the amplitude to be reflected is i/√2. Both beams are led to a second mirror of the same kind, but one of them passes through a thin piece of glass that puts the light ${num(nm)} nm behind. A photon goes in. What is the chance, in percent, that it leaves on the side it reaches ${end === 1 ? "by going through both mirrors or being reflected by both" : "by going through one mirror and being reflected by the other"}?`,
        right: { value, why: `The glass turns one arrow by ${num(nm)} ÷ ${wave} of a turn, which is ${num(deg, 4)}°. That leaves the two arrows, each ½ long, ${num(apart, 4)}° apart, and the square of their sum is ${num(value / 100)}.` },
        wrong: [
          { value: end === 1 ? 0 : 100, why: "That's the result without the glass. The glass turns one of the two arrows, so they no longer line up.", mistake: "one-part", work: [end === 1 ? "½ − ½ = 0" : "½ i + ½ i = i, and i is 1 long"] },
          { value: 50, why: "You added the two chances of one quarter. But nothing records which way the photon went.", mistake: "chances-added", work: ["(½)² + (½)² = 0.5"] },
          { value: 100 - value, why: end === 1 ? "You left out that two reflections bring i × i = −1. Without the glass, nothing leaves on this side." : "You put a minus between the two ways. On this side each way has just one i, so without the glass both arrows point in the same direction.", mistake: "i-ignored", work: [`${end === 1 ? "cos²" : "sin²"} ${num(deg / 2)}° = ${num(1 - value / 100)}`] },
        ],
        typed: { unit: "%", hint: "You have two arrows, each ½ long. What's the angle between them without the glass? And how far does the glass turn one of them?" },
        solution: [
          "Two ways lead to this side, each with an arrow of length 1/√2 × 1/√2 = ½.",
          end === 1 ? "Without the glass they are ½ and i/√2 × i/√2 = −½. They point opposite ways, 180° apart." : "Without the glass both are i/2, so they point in the same direction.",
          `The glass puts the light ${num(nm)} nm behind. That's ${num(nm)} ÷ ${wave} = ${num(nm / wave)} of a wave, which turns its arrow by ${num(deg, 4)}°.`,
          end === 1 ? `Before, the two were 180° apart. Now it's ${deg < 180 ? `180° − ${num(deg, 4)}°` : `${num(deg, 4)}° − 180°`} = ${num(apart, 4)}°.` : deg <= 180 ? `So the two arrows are now ${num(apart, 4)}° apart.` : `The short way around, the two arrows are now 360° − ${num(deg, 4)}° = ${num(apart, 4)}° apart.`,
          `Two arrows of length ½ add up to an arrow as long as the cosine of half the angle between them: cos ${num(apart / 2, 4)}° = ${num(Math.sqrt(value / 100))}.`,
          `Square it, and you get ${num(value)} percent.`,
        ],
        sense: "You can also run this backward: by counting photons, you can measure the thickness of a piece of glass to a few billionths of a meter. Instruments that work this way are in everyday use.",
        proof: () => 100 * loudness([[0.5, 0], [0.5, (end === 1 ? Math.PI : 0) + (deg * Math.PI) / 180]]),
      };
    }
    if (kind === 1) {
      const share = r.pick([20, 25, 30, 40, 50, 60, 75, 80]), checked = c * c * c2 * c2 + s * s * s2 * s2, free = (c * c2 - s * s2) ** 2, value = share * checked + (100 - share) * free, stayed = 100 * (c * c2) ** 2;
      return {
        question: `${story}. There are two such devices in a row. In the first, the amplitude for staying is ${num(c)} and for going over ${num(s)} i. In the second, they are ${num(c2)} and ${num(s2)} i. Between the two sits a detector that notes which state the ${thing} is in and lets it go on. But it only notices ${share} percent of them, and the others pass unseen. Of all that go in as state 1, what percentage comes out as state 1?`,
        right: { value, why: `For the ones that were seen, the chances add: ${num(checked)}. For the unseen ones, the arrows add: ${num(free)}. Mixed together, that's ${num(share / 100)} × ${num(checked)} + ${num(1 - share / 100)} × ${num(free)} = ${num(value / 100)}.` },
        wrong: [
          { value: 100 * free, why: "You added the arrows for all of them. But for the ones that were seen, something in the world records the way, and then the chances add.", mistake: "one-part", work: [`(${num(c * c2)} − ${num(s * s2)})² = ${num(free)}`] },
          { value: 100 * checked, why: "You added the chances for all of them. That's only right for the ones the detector noticed.", mistake: "chances-added", work: [`${num(c * c2)}² + ${num(s * s2)}² = ${num(checked)}`] },
          { value: stayed, why: "You followed only one way, stay and stay. It can also go over and come back.", mistake: "one-part", work: [`${num(c * c2)}² = ${num(stayed / 100)}`] },
        ],
        typed: { unit: "%", hint: "Work out two chances, one for those that were seen and one for the unseen ones. Then mix them in the right shares." },
        solution: [
          `The arrows for the two ways are ${num(c * c2)} for stay and stay, and ${num(-s * s2)} for over and back.`,
          `For the ${100 - share} percent that pass unseen, nothing records the way, so the arrows add. (${num(c * c2)} − ${num(s * s2)})² = ${num(free)}.`,
          `For the ${share} percent that are seen, the way is known, so the chances add. ${num(c * c2)}² + ${num(s * s2)}² = ${num(checked)}.`,
          `Together that's ${num(1 - share / 100)} × ${num(free)} + ${num(share / 100)} × ${num(checked)} = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: "The more of them the detector sees, the more this behaves like two ordinary coin tosses in a row.",
        proof: () => { const middle = over(x), seen = (1 - middle) * (1 - over(y)) + middle * over(y); return share * seen + (100 - share) * (1 - waits([x, y])); },
      };
    }
    const end = r.pick([1, 2] as const), long = end === 1 ? c ** 3 : -(s ** 3), mixed = round(end === 1 ? -c * s * s : c * c * s), amp = long + 3 * mixed, value = 100 * amp * amp;
    return value < 1 || value > 99.5 ? null : {
      question: `${story}. ${table} There are three such devices in a row. A ${thing} goes in as state 1, and nobody checks along the way. What is the chance, in percent, that it comes out as state ${end}?`,
      right: { value, why: `There are four ways. One ${end === 1 ? "stays three times" : "goes over three times"}, ${num(long)}${end === 1 ? "" : " i"}, and three have ${end === 1 ? "two switches" : "one switch"}, ${num(mixed)}${end === 1 ? "" : " i"} each. They add up to ${num(amp)}${end === 1 ? "" : " i"}, and the square of the length is ${num(value / 100)}.` },
      wrong: [
        { value: 100 * (long * long + 3 * mixed * mixed), why: "You added the chances of the four ways. Nobody checks, so the arrows add first.", mistake: "chances-added", work: [`${num(Math.abs(long))}² + 3 × ${num(Math.abs(mixed))}² = ${num(long * long + 3 * mixed * mixed)}`] },
        { value: 100 * (long + mixed) ** 2, why: `You counted the way with ${end === 1 ? "two switches" : "one switch"} only once. ${end === 1 ? "The switches can happen at devices 1 and 2, 2 and 3, or 1 and 3" : "The switch can happen at the first, the second, or the third device"}.`, mistake: "one-part", work: [`${num(long)} ${mixed < 0 ? "−" : "+"} ${num(Math.abs(mixed))} = ${num(long + mixed)}`] },
        { value: 100 * (Math.abs(long) + 3 * Math.abs(mixed)) ** 2, why: "You left out the signs. Every pair of i's makes −1 and turns the arrow around.", mistake: "i-ignored", work: [`${num(Math.abs(long))} + 3 × ${num(Math.abs(mixed))} = ${num(Math.abs(long) + 3 * Math.abs(mixed))}`] },
        { value: 100 * Math.abs(amp), why: "That's the length of the amplitude. Now square it.", mistake: "stopped-early", work: [`The four ways add up to ${num(amp)}${end === 1 ? "" : " i"}.`] },
      ],
      typed: { unit: "%", hint: `How many ways through three devices end in state ${end}? Count the switches in each one.` },
      solution: [
        end === 1 ? "To end in 1, the number of switches has to be even: none, or two." : "To end in 2, the number of switches has to be odd: one, or three.",
        end === 1 ? `No switch: ${num(c)} × ${num(c)} × ${num(c)} = ${num(long)}.` : `Three switches: (${num(s)} i) × (${num(s)} i) × (${num(s)} i) = ${num(long)} i, because i × i × i = −i.`,
        end === 1 ? `Two switches: ${num(c)} × (${num(s)} i) × (${num(s)} i) = ${num(mixed)}. There are three such ways, with the switches at 1 and 2, 2 and 3, or 1 and 3.` : `One switch: ${num(c)} × ${num(c)} × ${num(s)} i = ${num(mixed)} i. It can happen at any of the three devices, so there are three such ways.`,
        `Add all four: ${num(long)} ${mixed < 0 ? "−" : "+"} 3 × ${num(Math.abs(mixed))} = ${num(amp)}${end === 1 ? "" : ", all with an i"}.`,
        `Square the length: ${num(value / 100)}, or ${num(value)} percent.`,
      ],
      sense: `The other state gets ${num(100 - value)} percent. As a check, work that one out the same way, and the two should add up to 100.`,
      proof: () => 100 * (end === 2 ? waits([x, x, x]) : 1 - waits([x, x, x])),
    };
  },
};

const pickStates: Idea = {
  id: "pick-states", name: "Which states belong on the list", concept: true,
  spot: "You're asked how many base states are needed, whether some can be left out, or whether another choice would work just as well.",
  teach: [
    "Say you're telling a friend about the lamp in your room. On or off, two words are enough. You don't mention the color of the walls, because it stays the same whatever the lamp does. If the bulb can burn out, you need a third word. So the list depends on what can happen, not on how much there is in the room.",
    "Choosing base states works the same way. Ask what can change in this experiment with the energy that's available. For an atom drifting through empty space, you only need its motion. In sunlight it can absorb light, so you add its energy levels. In a violent collision even its nucleus can break apart, and the list grows again.",
    "A good list has two properties. Its states exclude each other, so whatever is certain to be in one is never found in another. And there's no gap, so the thing is always found in one of them. Mixtures don't need a place of their own. A spin that points sideways is already covered, as so much up and so much down.",
  ],
  see: {
    demo: { plot: "frozen" },
    guess: "The two atoms in a molecule can vibrate against each other, but only in steps of energy. Set one step to 0.2 eV. Does the vibration have to be on your list at room temperature, 300 K? What about at 1,000 K? Guess how much of it is awake each time, then read it off.",
    saw: "At 300 K only 3% of the vibration is awake, so you can leave it out. At 1,000 K it's 65%, and you need it. The molecule is the same, and what changed is the energy available.",
  },
  plan: [
    "Say what's being asked, and what can happen to the thing here.",
    "Compare energies: which steps can the light, the heat, or the collision pay for?",
    "List the states it can change between. Do they exclude each other, and is there no gap?",
    "Leave out whatever stays the same the whole time, and any mixtures of states you already have.",
  ],
  say: {
    ask: "“You treat a whole ammonia molecule as a thing with two states? But it has ten electrons!” What do you answer?",
    points: ["The electrons are there, but they stay in the same state", "There isn't enough energy to change them", "What doesn't change turns all the arrows alike, so it changes no chance", "If I hit the molecule harder, I'd need a longer list"],
    model: "The electrons are there, sure. But in this experiment nothing has enough energy to change what they're doing. They stay in one state the whole time, so they turn both of my arrows by the same angle, and no chance depends on that. The only thing that changes is which side the nitrogen is on, and two states are enough for that. If I shone ultraviolet light on it, I'd have to add more.",
  },
  step: "How long is the list?",
  make: fromCases({
    1: [
      (r) => {
        const [who, where] = r.pick([["electron", "held in a small trap"], ["proton", "in a piece of ice, inside a large magnet"], ["carbon-13 nucleus", "in a diamond"], ["muon", "that has come to rest in a piece of copper"], ["silver nucleus", "at a fixed place in a crystal"]] as const);
        return {
          question: `You're studying the spin of ${/^[e]/.test(who) ? "an" : "a"} ${who} ${where}. It has spin one half, and it stays where it is, so all you care about is which way the spin points. How many base states do you need?`,
          right: ["Two, spin up and spin down", "Any other direction is a mixture of these two. The two amplitudes say how much of each there is."],
          wrong: [["Infinitely many, one for every direction", "A tilted spin doesn't need a place of its own. It's so much up and so much down, and the two arrows tell you which way it tilts.", "everything-needed"], ["One, because it's one particle", "With only one state, nothing could change except a turning that nobody can see. The spin can be found up or down, and that makes two.", "one-part"]],
          solution: [`What can change? Only the spin, because the ${who} stays where it is.`, "A magnet sorts spins like this into two beams, up and down. They exclude each other, and there's no third beam.", "Any other direction is a mixture of up and down, so the list is complete with two."],
          sense: "It's the same with arrows on paper, where two axes are enough for every direction on the sheet.",
          because: "If a third state were needed, a magnet would have to sort such particles into three beams, and nobody has ever seen more than two.",
        };
      },
      (r) => {
        const thing = r.pick(["A hydrogen atom", "A helium atom", "A molecule of nitrogen", "A ball of sixty carbon atoms"]), place = r.pick(["an empty, dark tube", "a dark vacuum chamber", "a long, empty pipe with no light in it"]);
        return {
          question: `${thing} flies slowly through ${place} toward a wall with two slits, and nothing bumps into it on the way. You want to predict the stripes behind the slits. What do your base states have to describe?`,
          right: ["Only its motion as a whole: where it is, or its momentum", "Nothing along the way can change its inside, so the inside stays in one state and drops out."],
          wrong: [["The positions of all its electrons and nuclei", "They're there, but nothing here has the energy to change what they're doing, so they never make a difference.", "everything-needed"], ["Nothing, because it finds its way by itself", "It does, but you want to say where it will be found, and for that you need amplitudes for the places it can be.", "state-and-law"]],
          solution: ["What can change on the way? There's no light and nothing to bump into, so its inside can't change.", "What does change is where it is, which is its motion as a whole.", "So you can treat it as one object with a momentum."],
          sense: "Stripes have been seen even with molecules made of hundreds of atoms, and this simple list predicts them.",
          because: "Of everything about the thing itself, only its mass and speed affect the spacing of the stripes. Nothing about its inside does.",
        };
      },
      (r) => {
        const [what, one, two, much] = r.pick([["In a hydrogen bond a proton sits close to one of two oxygen atoms, and it can leak across to the other", "near the left oxygen", "near the right oxygen", "the electrons of the oxygen atoms"], ["An electron is caught in one of two tiny boxes on a chip, and it can leak across", "in the left box", "in the right box", "all the atoms of the chip"], ["In a small cold ring of metal, a current runs without loss to the left or to the right, and it can reverse", "a current to the left", "a current to the right", "every electron in the metal"], ["A nitrogen atom sits on one side of three hydrogens, and it can leak through", "nitrogen on one side", "nitrogen on the other side", "the quarks in every nucleus"]] as const);
        return {
          question: `${what}. Everything is cold and quiet, and you only want to know how it goes from one to the other. Which list is enough?`,
          right: [`Two states: ${one}, and ${two}`, "Those are the two it changes between. Everything else stays as it is."],
          wrong: [[`These two, and also the states of ${much}`, "Those stay in the same state the whole time, so they turn both arrows alike and change no chance.", "everything-needed"], ["Only the state it's in right now", "Then there'd be nowhere to go. A list also has to include the states it can get into.", "one-part"]],
          solution: ["Ask what can change here. It's only which of the two it is.", `The two states exclude each other, and it's always found in one of them: ${one}, or ${two}.`, "So two amplitudes are enough, and the law tells you how they feed each other."],
          sense: "Very different things can share the same list of two, so one calculation works for all of them.",
          because: "Two amplitudes and one link, with nothing else put in, give the measured rate at which things like this leak back and forth.",
        };
      },
      (r) => {
        const [one, two] = r.pick([["nitrogen on top", "nitrogen below"], ["spin up", "spin down"], ["electron in the left box", "electron in the right box"], ["vertical polarization", "horizontal polarization"]] as const);
        return {
          question: `Take the base states 1, ${one}, and 2, ${two}. What does ⟨2 | 1⟩ = 0 tell you?`,
          right: ["Something certain to be in state 1 is never found in state 2", "Read it from right to left: it starts in 1, and the amplitude of finding it in 2 is zero."],
          wrong: [["Nothing can ever get from state 1 to state 2 as time goes on", "This is about one moment, not about what happens later. How things change is in the table H, not here.", "state-and-law"], ["The two amplitudes C₁ and C₂ add up to zero", "C₁ and C₂ belong to the state of the thing. This line is about the two base states themselves.", "arrows-balanced"]],
          solution: ["Read the bracket from right to left: start in 1, end in 2.", "The amplitude is zero, so the chance is zero. The two states exclude each other.", "It's like two directions at right angles, since east has no north in it."],
          sense: "If it weren't zero, the chances for 1 and 2 would count some cases twice.",
          because: "Take a beam that has been sorted into state 1 and send it straight into a second sorter of the same kind. Nothing comes out at the exit for state 2.",
        };
      },
    ],
    2: [
      (r) => {
        const [atom, light, color] = r.pick([["Sodium atoms", "the yellow light of a street lamp", "yellow"], ["Mercury atoms", "ultraviolet light", "ultraviolet"], ["Lithium atoms", "red light from a laser", "red"], ["Rubidium atoms", "a laser just beyond the red", "infrared"]] as const);
        return {
          question: `${atom} fly through a box. Up to now you treated each one as a single object with a momentum, and that worked. Now you shine ${light} on them, and they absorb it. What happens to your list?`,
          right: ["It also needs to say which energy level each atom is in", "Now something else can change, because an atom that absorbs a photon ends up in a higher level."],
          wrong: [["It stays the same, because they're still the same atoms", "The atoms are the same, but more can happen to them now, and the list depends on what can happen.", "one-part"], ["Now it has to include the quarks in the nuclei too", `A photon of ${color} light brings a few electronvolts at most. Changing a nucleus takes many thousands.`, "everything-needed"]],
          solution: ["What can change now? An atom can absorb a photon.", "Then its electrons are in another level, and the atom has more energy.", "So the list needs the momentum and the level. The nucleus still stays as it is, so you can leave it out."],
          sense: "It's the question that decides what goes on the list, not the thing itself.",
          because: `With only one inner state on the list, the energy of the photon would have nowhere to go. Yet the light does get weaker.`,
        };
      },
      (r) => {
        const n = r.pick([2, 3, 4]), [what, one, two] = r.pick([["electron spins sitting side by side", "up", "down"], ["quantum bits on a chip", "1", "0"], ["ammonia molecules next to each other", "nitrogen on top", "nitrogen below"], ["protons in one molecule", "spin up", "spin down"]] as const), all = 2 ** n, word = ["", "", "two", "three", "four"][n];
        return {
          question: `You have ${word} ${what}. Each one has two states, ${one} and ${two}. How many base states does the whole group have?`,
          right: [String(all), `Every choice for one goes with every choice for the rest: ${Array(n).fill("2").join(" × ")} = ${all}.`],
          wrong: [[String(n === 2 ? 3 : 2 * n), n === 2 ? `“One of each” isn't a single state. The first can be ${one} and the second ${two}, or the other way around, and those are different.` : `That counts the states of each one separately. A state of the group has to say what all ${word} are doing at the same time.`, "one-part"], ["2", "That's for one of them alone. A state of the group has to say what each one is doing.", "one-part"], ["Infinitely many", "There are infinitely many mixtures, but they're all built from a short list.", "everything-needed"]],
          solution: ["A base state of the group has to say what every single one is doing.", `The first has 2 choices, and for each of those the next has 2 again: ${Array(n).fill("2").join(" × ")} = ${all}.`, `So any state of the group is a list of ${all} amplitudes.`],
          sense: "The number doubles with each new member. For 300 quantum bits, the list would be longer than the number of atoms in all the stars we can see.",
          because: `Write down every row of signs you can make for ${one} and ${two}, and you get ${all} different rows, no more and no fewer.`,
        };
      },
      (r) => {
        const [thing, n, places] = r.pick([["A beam of atoms goes through an uneven magnet and splits into three beams", "Three", "up, middle, and down"], ["A beam of atoms goes through an uneven magnet and splits into four beams", "Four", "one for each beam"], ["An extra electron can sit on any of three identical groups in a flat molecule", "Three", "one for each group"], ["An electron can hop between four tiny boxes in a row", "Four", "one for each box"]] as const);
        return {
          question: `${thing}. How many base states do you need to follow this?`,
          right: [`${n}, ${places}`, "These are the results that exclude each other, and together they leave no gap."],
          wrong: [["Two, because every quantum thing has two states", "Two is just the shortest list on which anything can change. Here there are more possible results.", "one-part"], ["Infinitely many, because any mixture is possible", "Mixtures are built from the states on the list, so they don't need a place of their own.", "everything-needed"]],
          solution: ["Look for results that exclude each other. If it's found in one, it isn't in any of the others.", `Here there are ${n.toLowerCase()}: ${places}.`, "Is there a gap? No, it's always found in one of these, so the list is complete."],
          sense: "The law keeps its form, with one equation for every state and one term for every state that feeds it.",
          because: `Sort the things in the same way a second time, and each group stays together. So these ${n.toLowerCase()} really are different states.`,
        };
      },
      (r) => {
        const [a, b] = r.shuffle(PEOPLE).slice(0, 2), [other, meaning] = r.pick([["spin along +x and spin along −x", "spin up and spin down"], ["the added mixture and the subtracted mixture", "nitrogen on top and nitrogen below"], ["left and right circular polarization", "vertical and horizontal polarization"], ["polarization at +45° and at −45°", "vertical and horizontal polarization"]] as const);
        return {
          question: `${a} describes something with the base states ${meaning}. ${b} uses ${other} instead, and these exclude each other too. Both are looking at the same thing. What will they find?`,
          right: ["Their lists look different, but they predict the same chances for any experiment", "The numbers change with the base states, just as the parts of an arrow change with the axes. The state itself is the same."],
          wrong: [["Only one of them can be right, because a thing has only one true list of base states", "A state has no built-in axes. Any set of states will do if they exclude each other and leave no gap.", "state-and-law"], ["Both lists are the same, because it's the same state", "The state is the same, but the numbers aren't, because they tell you how much there is of different base states.", "same-chances"]],
          solution: ["A state is like an arrow, and the base states are like the axes.", "Different axes give you different numbers for the same arrow.", "Every chance comes from ⟨χ | φ⟩, and that comes out the same with both lists, just as the length of an arrow does."],
          sense: "So pick the states that make the work short. For ammonia, that's the two mixtures.",
          because: "A fixed table translates one list into the other and back again, so no prediction can be lost or gained.",
        };
      },
    ],
    3: [
      (r) => {
        const T = r.pick([[1000, 0.09], [1200, 0.1], [1500, 0.13]] as const);
        return {
          question: `The two-state picture of ammonia works very well in a cold beam. Now somebody uses it for ammonia at ${num(T[0])} kelvins, where each collision brings about ${T[1]} eV. The nitrogen can vibrate against the hydrogens in steps of about 0.12 eV. What do you say?`,
          right: ["The list is too short now, and the vibrating states have to be added", "The collisions can pay for these steps. So the vibration keeps changing, and that changes how easily the nitrogen gets through."],
          wrong: [["The list is still fine, because the nitrogen can only be on two sides", "There are only two sides, but a vibrating molecule leaks at a different rate than a quiet one, so the vibration matters.", "one-part"], ["Now every quark has to be on the list", `${T[1]} eV is nothing to a nucleus, and quarks would need hundreds of millions of electronvolts.`, "everything-needed"]],
          solution: ["Compare what the collisions bring with what each change costs.", `A step of vibration costs about 0.12 eV, and the collisions bring about ${T[1]}, so vibrations get started often.`, "Exciting an electron costs several electronvolts, and a nucleus takes thousands. Those stay asleep.", "So add the vibrating states, and leave out the rest."],
          sense: "No list is right all by itself. It's right for a certain amount of energy.",
          because: "A cold beam absorbs at a single line, but a hot gas shows a crowd of lines in many other places, because each vibrating state flips at a rate of its own.",
        };
      },
      (r) => {
        const seen = r.pick([0.9, 0.85, 0.94, 0.8, 0.97]), [thing, one, two] = r.pick([["a quantum bit", "level 1", "level 2"], ["an ion in a trap", "level 1", "level 2"], ["an electron", "the left box", "the right box"], ["an atom", "the lower level", "the upper level"]] as const);
        return {
          question: `You describe ${thing} with two base states, ${one} and ${two}. After a strong pulse you check a great many times, and the chances for the two add up to only ${num(seen)}. You counted correctly. What is the most likely reason?`,
          right: ["There's another state that isn't on your list, and some went there", `The missing ${num(100 * (1 - seen), 2)} percent have to be somewhere. The pulse was strong enough to reach a state you'd left out.`],
          wrong: [["Amplitudes don't have to add up to 1", "That's true for amplitudes. But these are chances, and the chances for all possible results do add up to 1.", "arrows-balanced"], ["The pulse was a little too short, so not all of them have changed over", "Then you'd find more in the first state and fewer in the second, but together the two would still make 1.", "one-part"]],
          solution: ["If a list is complete, the thing is always found in one of its states, and the chances add up to 1.", `Here they add up to ${num(seen)}, so the list has a gap.`, `The strong pulse sent ${num(100 * (1 - seen), 2)} percent into a state you hadn't thought of, such as a third level. Add it to the list.`],
          sense: "People who build quantum computers struggle with exactly this. They call it leakage.",
          because: "Look for the missing ones with a detector that also responds to a third level, and the sum comes back to 1.",
        };
      },
      (r) => {
        const [energy, machine] = r.pick([["many billion electronvolts", "In a large accelerator, two protons"], ["a hundred billion electronvolts", "High in the atmosphere, a proton from space and a nitrogen nucleus"]] as const);
        return {
          question: `${machine} hit each other with ${energy}. A student lists the base states as “all the ways to arrange the quarks that were there before.” Why isn't that enough?`,
          right: ["Energy can turn into new particles, so states with more particles have to be on the list", "After a collision like that, you find many particles that didn't exist before. Their states were possible, so they belong on the list."],
          wrong: [["Quarks are far too small to have states of their own, so they can't be on any list", "Size doesn't matter here. In a collision this hard, the quarks are exactly what changes.", "state-and-law"], ["Two states are always enough: they hit, or they don't", "Then you could never say what comes out, and there are a great many different results.", "one-part"]],
          solution: ["What can change here? Nearly everything, because there's so much energy.", "Since E = m c², part of it can become new particles.", "So the list has to include states with different numbers of particles, more than went in."],
          sense: "Nobody has a list that works for every energy. For ammonia we don't need one.",
          because: "In nearly every collision like this, particles come out that aren't found in any nucleus, and some of them live only for a moment.",
        };
      },
      (r) => {
        const [T, kT, turn, shake, out] = r.pick([["at room temperature", 0.026, 0.0005, 0.29, 7], ["at 195 K, as cold as dry ice,", 0.017, 0.0002, 0.19, 6], ["at 600 K", 0.052, 0.005, 0.49, 10]] as const);
        return {
          question: `The molecules of a gas ${T} bump into each other with about ${kT} eV. To rotate faster, a molecule needs a step of ${turn} eV. To vibrate it needs ${shake} eV, and to excite an electron it needs ${out} eV. If you want to know what the collisions do, which of these changes have to be on the list?`,
          right: ["The rotation, and not the other two", `Only the step of ${turn} eV is small compared with the ${kT} eV that a collision brings.`],
          wrong: [["All three, because the molecule can do all of them", "It could, if something paid for it. A collision brings far too little for the other two.", "everything-needed"], ["Only the excited electron, because that's the largest change", `That costs ${out} eV, and a collision brings ${kT}. It practically never happens.`, "one-part"]],
          solution: [`A collision brings about ${kT} eV.`, `Rotating faster costs ${turn} eV, much less than that, so nearly every collision changes the rotation.`, `Vibrating costs ${num(shake / kT, 2)} times what a collision brings, and exciting an electron costs ${num(out / kT, 2)} times as much. Those stay as they are.`, "So the rotation is on the list, and the rest stays fixed."],
          sense: "That's also why vibration adds hardly anything to the heat this gas can store. It's frozen.",
          because: `By Boltzmann's rule, the fraction with enough energy to vibrate is about e to the power −${num(shake / kT, 2)}, far less than one in a thousand.`,
        };
      },
      (r) => {
        const third = r.pick([["spin to the right", "spin up", "spin down", "half up and half down"], ["the added mixture", "nitrogen on top", "nitrogen below", "half on top and half below"], ["polarization at 45°", "vertical polarization", "horizontal polarization", "half vertical and half horizontal"]] as const);
        return {
          question: `Somebody wants to be thorough and takes three base states: ${third[1]}, ${third[2]}, and ${third[0]}. What goes wrong?`,
          right: [`The third one doesn't exclude the others, so chances get counted twice`, `${capital(third[0])} is found as ${third[1]} with a chance of one half, so it isn't completely different from the first two.`],
          wrong: [["Nothing, because a longer list is always the safer choice", "A list can't have a gap, but its states also have to exclude each other. The third is a mixture of the first two.", "everything-needed"], [`Nothing, as long as all three amplitudes add up to 1`, "It's chances that add up to 1, not amplitudes, and even they only do so if the states exclude each other.", "arrows-balanced"]],
          solution: ["Test each pair: is something in one state ever found in the other?", `${capital(third[1])} and ${third[2]} exclude each other. Good.`, `But ${third[0]} is ${third[3]}. Its amplitude for the first state is 0.71, not 0.`, "So the third state adds nothing new, and the chances for all three would add up to more than 1."],
          sense: "It's the same on a sheet of paper, where east, north, and northeast aren't three separate axes.",
          because: `Something certain to be in the third state, ${third[0]}, would get the chances ½, ½, and 1 for the three, and that makes 2.`,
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
  spot: "You're asked what the Hamiltonian does, how an amplitude changes in a short time, how fast an arrow turns, or what comes over through a link.",
  teach: [
    "Stand ten meters from a tree and face it. Turn a quarter turn to the side, take one short step, face the tree again, and repeat. You never walk toward the tree or away from it, so you end up walking around it, and after about 63 meters you're back where you started. The rule only told you how to take one short step, and it made a circle.",
    "The law of change is a rule like that. If you know all the amplitudes now, it tells you the next small step of each one. For one state alone, the step is −i times a small number times the arrow. The −i is a quarter turn, so the step is always sideways, and the arrow goes around without getting longer.",
    "With two states, each step has two parts. C₁ changes by H₁₁ C₁, which turns it, and by H₁₂ C₂, which is what comes over from state 2, and both are multiplied by −i Δt/ħ. Take C₂ = 1, C₁ = 0, and a link −A with A Δt/ħ = 0.1. After one step C₁ is 0.1 i. That's a chance of only 1 percent, but it's a start.",
    "So the table H isn't a picture of the thing. It's the rule for the next step, just as F = m a is for a ball. To know the state right now, you look at the list of amplitudes.",
  ],
  see: {
    demo: { plot: "turnsteps" },
    guess: "Here one state alone is moved once around the circle in steps, each one sideways to the arrow. With only 4 big steps, will the arrow keep its length, get shorter, or get longer? Guess, then try 100 and 200 steps.",
    saw: "With 4 steps the arrow ends up 12 times as long as it began, because each big sideways step also leads outward. With 100 steps it's 1.22 times as long, and with 200 steps 1.10. The law is about very short steps, and in the limit the length stays exactly 1.",
  },
  plan: [
    "Write down all the amplitudes as they are now.",
    "For the amplitude you want, collect one term from every state: H₁₁ C₁ + H₁₂ C₂.",
    "Multiply by −i Δt/ħ. Replace i × i with −1.",
    "The new amplitude is the old one plus the change. For every term, use the amplitudes from before the step.",
    "If you're asked for a chance, square the length at the end.",
  ],
  say: {
    ask: "What F = m a does for a ball, the law with the H's does for a quantum state. In what way?",
    points: ["Both tell you how things change in the next moment", "You need to know how things are now: position and velocity there, the list of amplitudes here", "The table H plays the role of the force, and it has to be found by experiment", "The amplitudes move along exactly, and chance only comes in when somebody looks"],
    model: "F = m a doesn't tell me where the ball is. It tells me how its motion changes in the next moment, if I know where it is and how fast it's going. The law with the H's does the same for the list of amplitudes. I put in the list, I get the change over a short time, and I go on step by step. The table H has to be found out, just like a force. And there's no chance in how the list moves along. Chance only comes in when somebody looks.",
  },
  step: "The law of change",
  before: { lesson: "time-and-amplitudes", what: "why the arrow of a state with a definite energy turns like a clock hand" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [what, energies, times_] = r.pick([["An electron in an atom is in a state of definite energy", [1.5, 2, 2.5, 3, 4, 5, 8], [2, 3, 5, 8, 10, 15, 20]], ["A molecule vibrates in a state of definite energy", [0.1, 0.15, 0.2, 0.3, 0.4, 0.5], [20, 30, 50, 80, 100]], ["A nucleus is in an excited state of definite energy", [1000, 2000, 5000, 14400], [0.002, 0.005, 0.01, 0.02]]] as const);
        const E = r.pick(energies), t = r.pick(times_), value = (E * t) / 4.14;
        return {
          question: `${what}, ${num(E)} eV above the level we count from. How many full turns does the arrow of its amplitude make in ${num(t)} × 10⁻¹⁵ seconds? (h = 4.14 × 10⁻¹⁵ eV s.)`,
          right: { value, why: `The arrow turns E/h times a second, so it makes E t/h = ${num(E)} × ${num(t)} ÷ 4.14 = ${num(value)} turns.` },
          wrong: [
            { value: value * 2 * Math.PI, why: "That's the angle in radians, E t/ħ. One full turn is 6.28 radians.", mistake: "lost-unit", work: [`${num(value)} × 6.28 = ${num(value * 2 * Math.PI)}`] },
            { value: 1 / value, why: "You divided the wrong way around. More energy or more time has to give more turns.", mistake: "upside-down", work: [`4.14 ÷ (${num(E)} × ${num(t)}) = ${num(1 / value)}`] },
            { value: E * t, why: "The h is missing. Energy times time isn't a number of turns yet.", mistake: "lost-unit", work: [`${num(E)} × ${num(t)} = ${num(E * t)}`] },
          ],
          typed: { unit: "turns", hint: "Energy divided by h tells you how many turns there are in a second." },
          solution: ["For one state alone, the law gives an arrow that turns steadily, like a clock hand.", `It makes E/h turns a second, so in the time t it makes E t/h.`, `${num(E)} × ${num(t)} ÷ 4.14 = ${num(value)} turns. The powers of ten in t and h cancel.`],
          sense: "Nobody can see this turning. But if you mix in a second state, the difference between the two hands does show.",
          proof: () => turnsOf(E, t, 4.14),
        };
      }
      if (kind === 1) {
        const A = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 80, 100]), t = r.pick([0.5, 0.8, 1, 1.5, 2, 3, 4, 5, 6, 8]), x = (A * t) / HB, value = 100 * x * x;
        if (x < 0.03 || x > 0.16) return null;
        const [story, end] = r.pick([["A molecule can turn itself inside out. Right now it is certain to be in state 1", "in state 2"], ["An electron is certain to be in the left one of two tiny boxes", "in the right one"], ["A quantum bit is certain to be in level 1 when a pulse begins", "in level 2"], ["A proton between two oxygen atoms is certain to be at the left one now", "at the right one"]] as const);
        return {
          question: `${story}. The link to the other state is ${num(A)} millionths of an eV. What is the chance, in percent, of finding it ${end} after only ${ps(t)}? (In these units ħ = 658.)`,
          right: { value, why: `In a short time the arrow that comes over is A t/ħ = ${num(A)} × ${num(t)} ÷ 658 = ${num(x)} long. Squared, that's ${num(x * x)}.` },
          wrong: [
            { value: 100 * x, why: "That's the length of the arrow that came over. The chance is its square.", mistake: "stopped-early", work: [`${num(A)} × ${num(t)} ÷ 658 = ${num(x)}`] },
            { value: 100 * ((A * t) / H) ** 2, why: "You divided by h. The law has ħ in it, which is 6.28 times smaller.", mistake: "lost-unit", work: [`${num(A)} × ${num(t)} ÷ 4,140 = ${num((A * t) / H)}`, `Squared: ${num(((A * t) / H) ** 2)}`] },
            { value: 100 - value, why: "That's the chance that it's still where it was.", mistake: "stopped-early", work: [`1 − ${num(x * x)} = ${num(1 - x * x)}`] },
          ],
          typed: { unit: "%", hint: "In a short time the empty state gets an arrow of length A t/ħ. What do you have to do to get a chance?" },
          solution: ["The other state is empty, so it changes only through the link: −(i/ħ) × (link) × 1 × t.", `The length of this arrow is A t/ħ = ${num(A)} × ${num(t)} ÷ 658 = ${num(x)}.`, `The chance is the square: ${num(x * x)}, or ${num(value)} percent.`],
          sense: "Twice the time would give four times the chance, as long as the chance stays small.",
          proof: () => 100 * over(x),
        };
      }
      const [a, b] = r.pick(LISTS), sb = r.sign(), row = r.pick([1, 2] as const), h11 = r.int(2, 9), h22 = r.not(2, 9, [h11]), link = r.sign() * r.int(1, 6), list = [a, sb * b], own = row === 1 ? h11 : h22, mine = list[row - 1], theirs = list[2 - row], value = own * mine + link * theirs;
      if (Math.abs(value) < 0.3) return null;
      const s1 = row === 1 ? "₁" : "₂", s2 = row === 1 ? "₂" : "₁";
      return {
        question: `In some unit of energy, a table has H₁₁ = ${h11}, H₂₂ = ${h22}, and both links are ${num(link)}. At this moment C₁ = ${num(a)} and C₂ = ${num(sb * b)}. What is the right side of the law for C${s1}, the sum that decides how C${s1} is changing now?`,
        right: { value, why: `The equation for state ${row} collects one term from each state: ${own} × ${signed(mine)} + ${signed(link)} × ${signed(theirs)} = ${num(value)}.` },
        wrong: [
          { value: own * mine, why: "You left out what state " + (3 - row) + " feeds in through the link.", mistake: "one-part", work: [`${own} × ${signed(mine)} = ${num(own * mine)}`] },
          { value: own * theirs + link * mine, why: `You paired each number with the wrong amplitude. H${s1}${s1} goes with C${s1}, and H${s1}${s2} goes with C${s2}, because the second small number says where it comes from.`, mistake: "swapped", work: [`${own} × ${signed(theirs)} + ${signed(link)} × ${signed(mine)} = ${num(own * theirs + link * mine)}`] },
          { value: own * mine - link * theirs, why: "The link went in with the wrong sign.", mistake: "i-ignored", work: [`${own} × ${signed(mine)} − ${signed(link)} × ${signed(theirs)} = ${num(own * mine - link * theirs)}`] },
        ],
        typed: { unit: "units of energy", hint: `H${s1}${s2} goes with what comes from state ${3 - row}. Each equation has one term for every state.` },
        solution: [`The equation for state ${row} is iħ dC${s1}/dt = H${s1}${s1} C${s1} + H${s1}${s2} C${s2}.`, `From itself: ${own} × ${signed(mine)} = ${num(own * mine)}.`, `From state ${3 - row}, through the link: ${signed(link)} × ${signed(theirs)} = ${num(link * theirs)}.`, `Together that's ${num(own * mine)} ${link * theirs < 0 ? "−" : "+"} ${num(Math.abs(link * theirs))} = ${num(value)}.`],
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
        question: `Follow the law for two equal states with the link −A. Measure energies from E₀, and take steps with A Δt/ħ = ${num(g)}. So in each step C₁ gains ${num(g)} i × C₂, and C₂ gains ${num(g)} i × C₁, always using the amplitudes from before the step. Start with ${whole(states[0])}. What is ${first ? "C₁" : "the number in front of the i in C₂"} after ${n === 2 ? "two" : "three"} steps?`,
        right: { value, why: `After one step ${whole(states[1])}, after two ${whole(states[2])}${n === 3 ? `, after three ${whole(states[3])}` : ""}.` },
        wrong: [
          { value: states[n - 1][at], why: `That's after ${n === 2 ? "one step" : "two steps"}. There's one more to go.`, mistake: "stopped-early", work: [`${first ? "C₁" : "C₂"} = ${say(states[n - 1][at])}`] },
          { value: wrongWay[n][at], why: "You took i × i as +1. It's −1, so what comes back goes in with the opposite sign.", mistake: "i-ignored", work: wrongWay.slice(1).map((w, k) => `After step ${k + 1}: ${num(w[at], 4)}`) },
          { value: value - states[n - 1][at], why: "That's only what gets added in the last step. The new amplitude is the old one plus the change.", mistake: "one-part", work: [`${num(g)} i × ${first ? `(${up(round(states[n - 1][1], 4))})` : signed(round(states[n - 1][0], 4))} = ${say(value - states[n - 1][at])}`] },
          { value: states[0][at], why: "You left the amplitude as it was at the start. What comes over from the other state changes it.", mistake: "one-part", work: ["Nothing pushes it, so it stays the same."] },
        ].filter((w) => w.value !== 0),
        typed: { unit: first ? "" : "i", hint: "Do one step at a time, and write down both amplitudes after each one. Remember that i × i = −1." },
        solution: [
          `Start: ${whole(states[0])}.`,
          ...states.slice(1).map((now, k) => { const [u, v] = states[k]; return `Step ${k + 1}: C₁ gains ${num(g)} i × ${v === 0 ? "0" : v === 1 ? "i" : `(${up(round(v, 4))})`} = ${num(round(-g * v, 4), 4)}, and C₂ gains ${num(g)} i × ${signed(round(u, 4))} = ${u === 0 ? "0" : up(round(g * u, 4))}. Now ${whole(now)}.`; }),
          `So ${first ? "C₁" : "C₂"} = ${say(value)}.`,
        ],
        sense: `The two chances add up to ${num(states[n][0] ** 2 + states[n][1] ** 2)} instead of exactly 1. That's the error you get from such big steps.`,
        proof: () => { const angle = Math.atan2(sb * b, a) + n * Math.atan(g), long = (1 + g * g) ** (n / 2); return long * (first ? Math.cos(angle) : Math.sin(angle)); },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const P = r.pick([0.04, 0.09, 0.16, 0.25, 0.36, 0.49, 0.64, 1, 1.21, 1.44, 1.96, 2.25]), t = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12]), value = (HB * Math.sqrt(P / 100)) / t, x = Math.sqrt(P / 100);
      if (value < 4 || value > 150) return null;
      const story = r.pick(["You put molecules on one side and look a moment later", "You load an electron into the left one of two tiny boxes and look a moment later", "You start a pair of equal quantum bits with only the first one excited, and look a moment later", "You put a proton close to one of two oxygen atoms and look a moment later"]);
      return {
        question: `${story}, many thousands of times. Both states have the same energy. After ${ps(t)}, ${num(P)} percent have gone over to the other state. How strong is the link A, in millionths of an eV? (In these units ħ = 658.)`,
        right: { value, why: `The arrow that came over is ${root(P / 100)} = ${num(x)} long, and that's A t/ħ. So A = ${num(x)} × 658 ÷ ${num(t)} = ${num(value)}.` },
        wrong: [
          { value: (HB * P) / 100 / t, why: "You used the chance as if it were the amplitude. The link feeds the amplitude, so take the square root first.", mistake: "stopped-early", work: [`${num(P / 100)} × 658 ÷ ${num(t)} = ${num((HB * P) / 100 / t)}`] },
          { value: (H * x) / t, why: "You used h. The law has ħ in it.", mistake: "lost-unit", work: [`${num(x)} × 4,140 ÷ ${num(t)} = ${num((H * x) / t)}`] },
          { value: HB * x * t, why: "You multiplied by the time. If the same chance takes longer to come over, the link has to be weaker.", mistake: "upside-down", work: [`${num(x)} × 658 × ${num(t)} = ${num(HB * x * t)}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "Get the length of the arrow from the chance. In a short time that length is A t/ħ." },
        solution: ["The chance is small, so the first state has hardly lost anything, and the arrow of the other one grows steadily: A t/ħ.", `Its length is the square root of the chance: ${root(P / 100)} = ${num(x)}.`, `So A = ${num(x)} × ħ/t = ${num(x)} × 658 ÷ ${num(t)} = ${num(value)} millionths of an eV.`],
        sense: "For ammonia the link is about 50 millionths of an eV. That's how such small energies are found, not with a scale but with a clock.",
        proof: () => solve((A) => 100 * over((A * t) / HB) - P, 0, (HB * 0.8) / t),
      };
    }
    if (kind === 1) {
      const A = r.pick([10, 20, 25, 30, 40, 50, 60, 80, 100]), t = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5]), x = (A * t) / HB, value = 1e6 * (x * x / 2) ** 2, [what, place] = r.pick([["Three tiny boxes are in a row on a chip, and an electron", "box"], ["Three identical groups of atoms are in a row in a long molecule, and an extra electron", "group"], ["Three glass fibers run side by side, and a photon", "fiber"], ["Three equal quantum bits are in a row, and one excitation", "bit"]] as const);
      if (x < 0.06 || x > 0.15) return null;
      return {
        question: `${what} can leak from each ${place} to the next. Each link is ${num(A)} millionths of an eV, and there is no link between the first and the third ${place}. It starts in the first ${place}. In how many of a million tries is it in the third ${place} after ${ps(t)}? (In these units ħ = 658.)`,
        right: { value, why: `With x = A t/ħ = ${num(x, 4)}, the arrow of the second ${place} has grown steadily from 0 to x. The third collects from it the whole time, half of x × x: ${num(x * x / 2, 4)}. Square that and multiply by a million, and you get ${num(value)}.` },
        wrong: [
          { value: 1e6 * x ** 4, why: `You let the second ${place} feed the third with its full arrow from the start. But that arrow grows from nothing, so on average only half of it was there.`, mistake: "grows-on", work: [`${num(x, 4)} × ${num(x, 4)} = ${num(x * x, 4)}`, `Squared, times a million: ${num(1e6 * x ** 4)}`] },
          { value: 1e6 * x * x, why: `That's for the second ${place}. The third is one more link away.`, mistake: "stopped-early", work: [`${num(x, 4)}² × 1,000,000 = ${num(1e6 * x * x, 4)}`] },
          { value: 1e6 * (x * x) / 2, why: "That's the amplitude times a million. Square it first.", mistake: "stopped-early", work: [`½ × ${num(x, 4)}² × 1,000,000 = ${num(1e6 * (x * x) / 2, 4)}`] },
        ],
        typed: { unit: "of a million", hint: `The second ${place} fills steadily, with an arrow of length A t/ħ, and this growing arrow feeds the third. What's the area under a line that rises steadily?` },
        solution: [
          `The time is short, so the first ${place} stays nearly full. Write x for A t/ħ = ${num(A)} × ${num(t)} ÷ 658 = ${num(x, 4)}.`,
          `The second ${place} is fed steadily, so its arrow grows in a straight line from 0 to x.`,
          `The third is fed by the second, so it collects the area under that line, a triangle: ½ × x × x = ${num(x * x / 2, 4)}.`,
          `The chance is the square, ${num((x * x / 2) ** 2)}. Out of a million tries, that's ${num(value)}.`,
        ],
        sense: `The second ${place} has it in ${num(1e6 * x * x)} of a million tries. Being two links away makes it much rarer this early on.`,
        proof: () => 1e6 * size2(follow([[[0, 0], [-1, 0], [0, 0]], [[-1, 0], [0, 0], [-1, 0]], [[0, 0], [-1, 0], [0, 0]]], [[1, 0], [0, 0], [0, 0]], x)[2]),
      };
    }
    const [c2, c3] = r.pick(LISTS), s3 = r.sign(), A = r.pick([20, 30, 40, 50, 60, 80]), B = r.pick([20, 30, 40, 50, 60, 80]), t = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), one = (A * c2 * t) / HB, two = (s3 * B * c3 * t) / HB, sum = one + two, value = 100 * sum * sum;
    if ((Math.hypot(A, B) * t) / HB > 0.15 || Math.abs(sum) < 0.02) return null;
    return {
      question: `State 1 is empty at this moment. Two other states of the same energy both have a link to it: C₂ = ${num(c2)} with the link −${num(A)}, and C₃ = ${num(s3 * c3)} with the link −${num(B)}, in millionths of an eV. What is the chance for state 1 after ${ps(t)}, in percent? (In these units ħ = 658.)`,
      right: { value, why: `Both feed the same arrow: ${num(one, 4)} ${two < 0 ? "−" : "+"} ${num(Math.abs(two), 4)} = ${num(sum, 4)}. Squared, that's ${num(sum * sum)}.` },
      wrong: [
        { value: 100 * (one * one + two * two), why: "You worked out a chance from each state and added the two. But both feed the same arrow, so what they bring adds before you square.", mistake: "chances-added", work: [`${num(one, 4)}² + ${num(Math.abs(two), 4)}² = ${num(one * one + two * two)}`] },
        ...(s3 < 0 ? [{ value: 100 * (one - two) ** 2, why: "C₃ has a minus sign, so what comes from state 3 points against what comes from state 2.", mistake: "i-ignored", work: [`${num(one, 4)} + ${num(-two, 4)} = ${num(one - two, 4)}`] }] : []),
        { value: 100 * one * one, why: "You counted only what comes from state 2. State 3 feeds it as well.", mistake: "one-part", work: [`${num(A)} × ${num(c2)} × ${num(t)} ÷ 658 = ${num(one, 4)}`, `Squared: ${num(one * one)}`] },
        { value: 100 * Math.abs(sum), why: "That's the length of the arrow. Now square it.", mistake: "stopped-early", work: [`${num(one, 4)} ${two < 0 ? "−" : "+"} ${num(Math.abs(two), 4)} = ${num(sum, 4)}`] },
      ],
      typed: { unit: "%", hint: "The equation for C₁ has one term for each state that feeds it. Add those terms first." },
      solution: [
        "The equation for state 1 has a term for every state that feeds it: iħ dC₁/dt = H₁₂ C₂ + H₁₃ C₃.",
        `From state 2 comes an arrow of length ${num(A)} × ${num(c2)} × ${num(t)} ÷ 658 = ${num(one, 4)}.`,
        `From state 3 comes ${num(B)} × ${signed(s3 * c3)} × ${num(t)} ÷ 658 = ${num(two, 4)}. Both have the same i in front, so they're along one line.`,
        `Together that's ${num(one, 4)} ${two < 0 ? "−" : "+"} ${num(Math.abs(two), 4)} = ${num(sum, 4)}.`,
        `Square it: ${num(sum * sum)}, or ${num(value)} percent.`,
      ],
      sense: s3 < 0 ? "Two states that both leak into a third can get in each other's way, because their arrows point opposite ways." : "Two states that feed in step give more than the two chances added.",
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
  spot: "You're asked which numbers are allowed in the table H, how two links belong together, or how chance flows between states or gets lost.",
  teach: [
    "Say you have two bank accounts, and money only ever moves between them. You may not know when it moves or how much, but you do know that whatever leaves one arrives in the other at the same moment. If the total changed, there would have to be a third account.",
    "The chances for a thing with two states work like that. They add up to 1 today, and they will tomorrow. In a short time Δt, state 1 gains 2Δt/ħ times the imaginary part of C₁* H₁₂ C₂, and state 2 gains 2Δt/ħ times the imaginary part of C₂* H₂₁ C₁. For every possible C₁ and C₂, the two have to cancel.",
    "Conjugates do exactly that, because 3 + 2i and 3 − 2i have opposite imaginary parts. So the second product has to be the conjugate of the first, and that means H₂₁ has to be the conjugate of H₁₂. A number on the diagonal belongs to one state alone. It has to be its own conjugate, so it's an ordinary real number.",
    "Sometimes people put a diagonal number with a −i in it on purpose. That's the third account: chance leaks away to states that aren't on the list. Then the arrow shrinks as e^(−γ t/ħ), and the chance, which is its square, as e^(−2γ t/ħ).",
  ],
  see: {
    demo: { plot: "flip" },
    guess: "Pick any moment and look at both curves. Will their heights always add up to 1, or only when the two states have the same energy? Guess, then change the link and the difference in energy.",
    saw: "Whatever you set, one curve goes up by exactly as much as the other goes down. The link and the energies decide how fast and how far they go, but they never change the sum.",
  },
  plan: [
    "For the link in the other direction, take the conjugate: keep the real part, and change the sign of the part with the i.",
    "Only real numbers are allowed on the diagonal. A part with −i there means that chance is being lost.",
    "For a flow, work out C₁* H₁₂ C₂. Its imaginary part, times 2/ħ, is what state 1 gains per second.",
    "Check: whatever one state gains, the others have to lose together.",
  ],
  say: {
    ask: "Why can't there be a one-way street between two quantum states, with a link from 1 to 2 and none back?",
    points: ["The two chances always have to add up to 1", "What state 1 loses has to arrive in state 2 at that same moment", "That works for every pair of amplitudes only if H₂₁ is the conjugate of H₁₂", "So the two links have the same size"],
    model: "The thing is always found in one of the two states, so the chances have to add up to 1 at every moment, and whatever one loses has to arrive in the other. If you write that down for every possible pair of amplitudes, only one rule works: the link back is the complex conjugate of the link there. So the two have the same size. With a one-way street, chance would appear out of nowhere or vanish.",
  },
  step: "What state 2 must lose",
  before: { lesson: "algebra", what: "the complex conjugate, and how it gives the length of an arrow" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const x = r.sign() * r.int(1, 9), y = r.sign() * r.not(1, 9, [Math.abs(x)]), kind = r.int(0, 2), z = show([x, y]), right = show([x, -y]), unit = r.pick(["in millionths of an eV", "in thousandths of an eV", "in some unit of energy"]);
      if (kind === 0 || kind === 2) {
        const [from, to] = r.pick<readonly [string, string]>(kind === 0 ? [["₁₂", "₂₁"], ["₂₁", "₁₂"]] : [["₁₃", "₃₁"], ["₃₂", "₂₃"], ["₂₃", "₃₂"]]), other: C = [r.int(1, 9), r.not(1, 9, [Math.abs(y)])], what = kind === 0 ? r.pick(["For a spin in a magnetic field", "For a quantum bit in a microwave field", "For a molecule with two states", "For an electron in two tiny boxes"]) : r.pick(["For an atom of spin one", "For an electron in a ring of three boxes", "For three quantum bits that share one excitation"]);
        return {
          question: `${what}, somebody has measured the number H${from} = ${z}, ${unit}.${kind === 2 ? ` Another number in the same table is H${from === "₁₃" ? "₁₂" : "₁₃"} = ${show(other)}.` : ""} What must H${to} be?`,
          right: { text: right, value: right, why: "It's the complex conjugate. The real part stays the same, and the part with the i changes its sign. Then all the chance that leaves one state arrives in the other." },
          wrong: [
            { text: z, value: z, why: "The size is right, but the i needs the opposite sign. With the same number both ways, the total chance wouldn't stay 1.", mistake: "swapped", work: ["The link is the same in both directions."] },
            { text: show([-x, -y]), value: show([-x, -y]), why: "It's the chances that have to balance, not the numbers in the table. With this one, the total would change.", mistake: "arrows-balanced", work: ["What one gains the other loses, so I flip the sign."] },
            { text: num(x), value: num(x), why: "You dropped the part with the i. The two links have to have the same size, and this one is too small.", mistake: "i-ignored", work: ["Energies are ordinary numbers, so I leave out the i."] },
          ],
          solution: ["The two links are like the two directions of one street. What leaves by one has to arrive by the other.", "That works for all amplitudes only if one link is the conjugate of the other.", `Keep the ${num(x)}, and change the sign of the part with the i: ${right}.`],
          sense: `Both have the same length, √(${x * x} + ${y * y}) = ${num(Math.hypot(x, y))}, so neither direction is favored.`,
          proof: () => { const tries: C[] = [[x, y], [-x, -y], [x, 0], [x, -y]]; return show(tries.find((back) => keepsOne([[[3, 0], [x, y]], [back, [5, 0]]]))!); },
        };
      }
      const E = r.int(2, 30), g = r.int(1, 9), which = r.pick(["H₁₁", "H₂₂"]);
      return {
        question: `Two states feed only each other, and nothing gets lost. Four people each suggest a number for ${which}, ${unit}. Which one could be right?`,
        right: { text: num(E), value: num(E), why: "A number on the diagonal is the energy of a state. It has to be real, or the chance would grow or shrink by itself." },
        wrong: [
          { text: show([E, -g]), value: show([E, -g]), why: "The −i in it makes the arrow shrink. That's used for things that decay, and here nothing gets lost.", mistake: "i-ignored", work: ["A small part with an i won't do any harm."] },
          { text: show([E, g]), value: show([E, g]), why: "The part with the i makes the arrow grow, and soon the chance would be more than 1.", mistake: "i-ignored", work: ["Amplitudes are complex, so the energies can be too."] },
          { text: up(g), value: up(g), why: "With nothing but an i, the arrow doesn't turn at all. It only grows, and the chance grows with it.", mistake: "i-ignored", work: ["There's an i in the law, so there should be one in the energy."] },
        ],
        solution: ["By itself, state 1 follows iħ dC₁/dt = H₁₁ C₁, and state 2 has an equation like it.", "With a real number, the step is sideways to the arrow, so the arrow only turns.", "If the number has a part with an i, the step goes partly along the arrow. The arrow gets longer or shorter, and no other state makes up for it."],
        sense: "You can also get this from the rule for the links. A diagonal number is its own partner, so it has to equal its own conjugate.",
        proof: () => { const tries: C[] = [[E, -g], [E, g], [0, g], [E, 0]]; return show(tries.find((d) => keepsOne([[d, [2, 1]], [[2, -1], [4, 0]]]))!); },
      };
    }
    if (level === 2) {
      const [a, b] = r.pick(LISTS), A = r.pick([10, 15, 20, 30, 40, 50, 60, 80, 100]), phase = r.pick(["i", "i", "−i", "−i", "1", "−1"] as const), c2: C = phase === "i" ? [0, b] : phase === "−i" ? [0, -b] : phase === "1" ? [b, 0] : [-b, 0], size = (200 * a * b * A) / HB, rate = phase === "i" ? size : phase === "−i" ? -size : 0;
      const story = r.pick(["An ammonia molecule has the nitrogen on side 1 or 2", "An electron can be in box 1 or in box 2", "An excitation can sit in quantum bit 1 or 2", "A proton can be at oxygen atom 1 or 2"]), options = [size, -size, 0, rate === 0 ? size / 2 : rate / 2];
      return {
        question: `${story}. Both states have the same energy, and the links are H₁₂ = H₂₁ = −${num(A)} millionths of an eV. At this moment C₁ = ${num(a)} and C₂ = ${show(c2)}. How much chance is flowing now, per trillionth of a second? (In these units ħ = 658.)`,
        right: { text: flowText(rate), value: flowText(rate), why: rate === 0 ? "C₁* H₁₂ C₂ is a real number here, with no i in it, so at this moment nothing flows." : `C₁* H₁₂ C₂ = ${show(times([a * -A, 0], c2))}. State 1 ${rate > 0 ? "loses" : "gains"} 2/ħ times the part with the i, and state 2 ${rate > 0 ? "gains" : "loses"} the same amount.` },
        wrong: rate === 0 ? [
          { text: flowText(size), value: flowText(size), why: "You used only the lengths of the two arrows. The angle between them counts too, and when they're along the same line, nothing flows.", mistake: "same-chances", work: [`2 × ${num(a)} × ${num(b)} × ${num(A)} ÷ 658 = ${num(size / 100)}`] },
          { text: flowText(-size), value: flowText(-size), why: "The lengths alone don't tell you. When the arrows are along the same line, what comes over turns them, but makes neither of them longer.", mistake: "same-chances", work: [`2 × ${num(a)} × ${num(b)} × ${num(A)} ÷ 658 = ${num(size / 100)}, and it flows back.`] },
        ] : [
          { text: flowText(-rate), value: flowText(-rate), why: "The size is right, but the direction isn't. The sign of the i in C₂ decides which way it flows.", mistake: "i-ignored", work: [`i × i was taken as +1.`] },
          { text: flowText(rate / 2), value: flowText(rate / 2), why: "The factor of 2 is missing. The square of the length is C₁* times C₁, and in a short step both of them change.", mistake: "one-part", work: [`${num(a)} × ${num(b)} × ${num(A)} ÷ 658 = ${num(size / 200)}`] },
          { text: flowText(0), value: flowText(0), why: "The links are equal, but that doesn't make the flows cancel. At this moment the arrows are a quarter turn apart, and that's when the flow is strongest.", mistake: "arrows-balanced", work: ["Both links are the same, so as much flows one way as the other."] },
        ],
        solution: [
          "State 1 gains (2/ħ) times the imaginary part of C₁* H₁₂ C₂.",
          `C₁ is a real number, so the star changes nothing: ${num(a)} × (−${num(A)}) × ${phase === "−i" || phase === "−1" ? `(${show(c2)})` : show(c2)} = ${show(times([a * -A, 0], c2))}.`,
          rate === 0 ? "There's no part with an i, so nothing flows at this moment." : `Twice the part with the i, divided by 658: ${num(2 * a * b * A)} ÷ 658 = ${num(size / 100)} per trillionth of a second.`,
          rate === 0 ? "A moment later the arrows have turned a little against each other. If they aren't equally long, a flow begins." : `The sign tells you that state 1 ${rate > 0 ? "loses" : "gains"}. So ${num(size)} percent flows from ${rate > 0 ? "1 to 2" : "2 to 1"}.`,
        ],
        sense: rate === 0 ? "The added and subtracted mixtures are like this too, with both arrows equally long. In those, nothing ever flows." : "It can't keep up this rate for long, because the lengths of the arrows keep changing.",
        proof: () => { const dt = 1e-3, next = size2(follow(pair(), [[a, 0], c2], (A * dt) / HB, 4)[1]), flow = (100 * (next - b * b)) / dt; return flowText(options.reduce((best, o) => (Math.abs(o - flow) < Math.abs(best - flow) ? o : best))); },
      };
    }
    const kind = r.int(0, 3);
    if (kind === 0) {
      const g = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]), t = r.pick([50, 80, 100, 150, 200, 300, 400, 500, 800, 1000]), x = (g * t) / HB, value = 100 * Math.exp(-2 * x);
      if (x < 0.06 || x > 1.3) return null;
      const thing = g > 0.5 ? "An electron in a tiny box with a thin wall" : r.pick(["An excited atom", "An excited quantum bit", "An electron in a tiny box with a thin wall"]), how = thing.includes("box") ? "It can leak out into a wire, and the wire isn't on the list" : "It can give off its energy as light, and the state with the light isn't on the list";
      return {
        question: `${thing} is described with only one state. ${how}. So its energy is written as E₀ − iγ, with γ = ${many(g, "millionth of an eV", "millionths of an eV")}. What is the chance, in percent, that it is still in this state after ${ps(t)}? (In these units ħ = 658.)`,
        right: { value, why: `The arrow shrinks as e^(−γt/ħ), so its square shrinks as e^(−2γt/ħ) = e^(−${num(2 * x)}) = ${num(value / 100)}.` },
        wrong: [
          { value: 100 * Math.exp(-x), why: "That's the length of the arrow. The chance is its square, so it falls twice as fast.", mistake: "stopped-early", work: [`e^(−${num(x)}) = ${num(Math.exp(-x))}`] },
          ...(2 * x < 1 ? [{ value: 100 * (1 - 2 * x), why: "You let it lose the same amount the whole time. But the less there is left, the less leaks away.", mistake: "grows-on", work: [`1 − 2 × ${num(x, 4)} = ${num(1 - 2 * x)}`] }] : []),
          { value: 100 - value, why: "That's what has leaked away. The question asks for what's still there.", mistake: "stopped-early", work: [`1 − ${num(value / 100)} = ${num(1 - value / 100)}`] },
          { value: 100 * Math.exp((-2 * g * t) / H), why: "You used h. The law of change has ħ in it.", mistake: "lost-unit", work: [`e^(−2 × ${num(g)} × ${num(t)} ÷ 4,140) = ${num(Math.exp((-2 * g * t) / H))}`] },
        ],
        typed: { unit: "%", hint: "Put E₀ − iγ into e^(−iEt/ħ). What does the part with γ do to the length of the arrow, and what does that do to its square?" },
        solution: [
          "For one state alone, C = e^(−iEt/ħ). Put in E = E₀ − iγ.",
          "The part with E₀ only turns the arrow. The part with γ gives −i × (−iγ) t/ħ = −γt/ħ, so the length is e^(−γt/ħ).",
          `Here γt/ħ = ${num(g)} × ${num(t)} ÷ 658 = ${num(x)}.`,
          `The chance is the square of the length: e^(−${num(2 * x)}) = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: `The missing ${num(100 - value)} percent hasn't left the world. It's in states that were left off the list.`,
        proof: () => 100 * size2(follow([[[0, -g / HB]]], [[1, 0]], t)[0]),
      };
    }
    if (kind === 1) {
      const half = r.pick([10, 15, 20, 30, 40, 50, 80, 100, 150, 200, 300, 400, 500, 600, 800]), thing = half < 300 ? "An electron in a tiny leaky box" : r.pick(["The excited level of an atom", "The upper level of a quantum bit", "An electron in a tiny leaky box"]), value = (HB * Math.LN2) / (2 * half);
      return {
        question: `${thing} has a chance of one half of being gone after ${half} trillionths of a second. You want to describe it with the single energy E₀ − iγ. How large must γ be, in millionths of an eV? (In these units ħ = 658.)`,
        right: { value, why: `The chance is e^(−2γt/ħ), and it has to be ½ after ${half} trillionths of a second. So 2γ × ${half} ÷ 658 = 0.693, and γ = ${num(value)}.` },
        wrong: [
          { value: 2 * value, why: "You let the arrow itself fall to one half. The chance is the square of the arrow, so half of this γ is enough.", mistake: "stopped-early", work: [`0.693 × 658 ÷ ${half} = ${num(2 * value)}`] },
          { value: HB / (4 * half), why: "You let the chance fall at a steady rate. In fact it falls fast at first and more slowly later.", mistake: "grows-on", work: [`1 − 2γ × ${half} ÷ 658 = ½ gives γ = ${num(HB / (4 * half))}`] },
          { value: (H * Math.LN2) / (2 * half), why: "You used h. The law of change has ħ in it.", mistake: "lost-unit", work: [`0.693 × 4,140 ÷ (2 × ${half}) = ${num((H * Math.LN2) / (2 * half))}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "The chance falls as e^(−2γt/ħ), and e to the power −0.693 is one half." },
        solution: ["With E₀ − iγ, the arrow shrinks as e^(−γt/ħ) and the chance as e^(−2γt/ħ).", `That's one half when 2γt/ħ = 0.693, the natural logarithm of 2.`, `So γ = 0.693 × ħ/(2t) = 0.693 × 658 ÷ ${2 * half} = ${num(value)} millionths of an eV.`],
        sense: "A state that lives for a shorter time has a larger γ, and its energy is less sharp. Those two always go together.",
        proof: () => solve((g) => { const [c] = follow([[[0, -g / HB]]], [[1, 0]], half, 200); return 0.5 - size2(c); }, 0, 500 / half),
      };
    }
    if (kind === 2) {
      const [a, b] = r.pick(LISTS), re = r.sign() * r.pick([5, 10, 12, 20, 24, 30, 40]), im = r.sign() * r.pick([5, 7, 10, 15, 16, 21, 30, 40]), sb = r.sign(), value = (200 * a * sb * b * im) / HB, whole = Math.hypot(re, im);
      return {
        question: `A magnetic field links two states with H₁₂ = ${show([re, im])} and H₂₁ = ${show([re, -im])} millionths of an eV. At this moment C₁ = ${num(a)} and C₂ = ${num(sb * b)}, neither with an i. How much chance, in percent, does state 1 gain per trillionth of a second? Type a minus sign if it loses. (In these units ħ = 658.)`,
        right: { value, why: `C₁* H₁₂ C₂ = ${num(a * sb * b, 4)} × (${show([re, im])}). Its part with the i is ${num(a * sb * b * im, 4)}, and twice that, divided by 658, is ${num(value / 100)}.` },
        wrong: [
          { value: (200 * a * sb * b * whole) / HB, why: "You used the whole length of the link. Both arrows are real numbers here, so only the part with the i makes chance flow.", mistake: "i-ignored", work: [`√(${num(re * re)} + ${num(im * im)}) = ${num(whole, 4)}`, `2 × ${signed(a * sb * b)} × ${num(whole, 4)} ÷ 658 = ${num((2 * a * sb * b * whole) / HB)}`] },
          { value: -value, why: "That's what state 2 gains. You used H₂₁, the link in the other direction.", mistake: "swapped", work: [`2 × ${signed(a * sb * b)} × ${signed(-im)} ÷ 658 = ${num(-value / 100)}`] },
          { value: value / 2, why: "The factor of 2 is missing. The chance is C₁* times C₁, and in a short step both of them change.", mistake: "one-part", work: [`${num(a * sb * b, 4)} × ${signed(im)} ÷ 658 = ${num(value / 200)}`] },
        ],
        typed: { unit: "%", hint: "State 1 gains (2/ħ) times the imaginary part of C₁* H₁₂ C₂. If C₁ and C₂ are real numbers, which part of the link still matters?" },
        solution: [
          "State 1 gains (2/ħ) times the imaginary part of C₁* H₁₂ C₂.",
          `C₁ and C₂ are real numbers: ${num(a)} × ${signed(sb * b)} = ${num(a * sb * b, 4)}. So the product is ${num(a * sb * b, 4)} × (${show([re, im])}).`,
          `Its part with the i is ${num(a * sb * b, 4)} × ${signed(im)} = ${num(a * sb * b * im, 4)}.`,
          `Twice that, divided by 658, is ${num(value / 100)}, or ${num(value)} percent per trillionth of a second.`,
        ],
        sense: `State 2 gains ${num(-value)}. You can check that with H₂₁, and the two add up to zero.`,
        proof: () => { const dt = 1e-3, table: C[][] = [[[0, 0], [re / HB, im / HB]], [[re / HB, -im / HB], [0, 0]]]; return (100 * (size2(follow(table, [[a, 0], [sb * b, 0]], dt, 4)[0]) - a * a)) / dt; },
      };
    }
    const [a, b, c] = r.shuffle(r.pick(THREES)), sc = r.sign(), A = r.pick([10, 20, 30, 40, 50, 60]), B = r.pick([10, 20, 30, 40, 50, 60]), one = (200 * a * b * A) / HB, two = (200 * sc * c * b * B) / HB, value = one + two;
    if (Math.abs(value) < 0.3) return null;
    const what = r.pick(["Three tiny boxes are in a row, and an electron can leak between neighbors", "Three quantum bits are in a row and pass one excitation to their neighbors", "Three glass fibers run side by side, and light leaks between neighbors"]);
    return {
      question: `${what}. The link between 1 and 2 is −${num(A)}, and the link between 2 and 3 is −${num(B)} millionths of an eV. At this moment C₁ = ${num(a)}, C₂ = ${num(b)} i, and C₃ = ${num(sc * c)}. How much chance, in percent, does the middle one gain per trillionth of a second? Type a minus sign if it loses. (In these units ħ = 658.)`,
      right: { value, why: `From 1 it gains 2 × ${num(a)} × ${num(b)} × ${num(A)} ÷ 658 = ${num(one, 4)} percent, and from 3 ${num(two, 4)}. Together that's ${num(value, 4)}.` },
      wrong: [
        { value: one, why: "That's what comes from the first one. The third is linked to the middle too.", mistake: "one-part", work: [`2 × ${num(a)} × ${num(b)} × ${num(A)} ÷ 658 = ${num(one / 100)}`] },
        ...(sc < 0 ? [{ value: one - two, why: "C₃ has a minus sign, so there the flow goes the other way, from the middle to the third.", mistake: "i-ignored", work: [`${num(one, 4)} + ${num(-two, 4)} = ${num(one - two, 4)}`] }] : []),
        { value: value / 2, why: "The factor of 2 is missing. The chance is C₂* times C₂, and in a short step both of them change.", mistake: "one-part", work: [`Half of ${num(value)} is ${num(value / 2)}.`] },
        { value: -value, why: "That's what the two outer ones gain together. The question is about the middle one.", mistake: "swapped", work: [`1 and 3 together: ${num(-value)}`] },
      ],
      typed: { unit: "%", hint: "Work out the flow through each link by itself: 2/ħ times the imaginary part of C₂* H₂₁ C₁, and the same for state 3. Then add them." },
      solution: [
        "State 2 gains (2/ħ) times the imaginary part of C₂* H₂₁ C₁, and the same goes for state 3. Flows of chance through different links add.",
        `C₂* is −${num(b)} i. From 1: −${num(b)} i × (−${num(A)}) × ${num(a)} = ${show([0, round(a * b * A, 5)])}. Twice that ÷ 658 is ${num(one / 100, 4)}.`,
        `From 3: −${num(b)} i × (−${num(B)}) × ${signed(sc * c)} = ${show([0, round(sc * c * b * B, 5)])}. Twice that ÷ 658 is ${num(two / 100, 4)}.`,
        `Together that's ${num(one, 4)} ${two < 0 ? "−" : "+"} ${num(Math.abs(two), 4)} = ${num(value, 4)} percent per trillionth of a second.`,
      ],
      sense: `Together, the two outer ones ${value > 0 ? "lose" : "gain"} exactly that much. State 1 loses ${num(one)}${two < 0 ? `, and state 3 gains ${num(-two)}` : `, and state 3 loses ${num(two)}`}.`,
      proof: () => { const dt = 1e-3, table: C[][] = [[[0, 0], [-A / HB, 0], [0, 0]], [[-A / HB, 0], [0, 0], [-B / HB, 0]], [[0, 0], [-B / HB, 0], [0, 0]]], next = follow(table, [[a, 0], [0, b], [sc * c, 0]], dt, 4); return (100 * (size2(next[1]) - b * b)) / dt; },
    };
  },
};

/** Things that go over and back between two equal states: how it begins, where it goes, how long over and back takes, and the unit. */
const FLIPPERS = [
  ["An ammonia molecule starts with the nitrogen on top", "with the nitrogen below", [41.7], "trillionths of a second"],
  ["A molecule of ammonia with heavy hydrogen starts with the nitrogen on top", "with the nitrogen below", [625], "trillionths of a second"],
  ["An electron starts in the left one of two equal tiny boxes on a chip", "in the right box", [80, 100, 120, 150, 200, 250, 400], "trillionths of a second"],
  ["An excitation starts in the first of two equal quantum bits", "in the second one", [30, 40, 50, 60, 80, 100, 120], "billionths of a second"],
  ["Light starts in the left one of two equal glass fibers that lie side by side", "in the right fiber", [4, 5, 6, 8, 10, 12, 15], "millimeters"],
  ["A spin starts out pointing up in a field that points sideways", "down", [20, 25, 36, 50, 70, 90], "billionths of a second"],
] as const;

const flipping: Idea = {
  id: "flipping", name: "How much has gone over",
  spot: "Something starts out completely in one of two equal states with a link between them. You're asked for the chance of finding it in the other one, or for the time when that chance reaches a certain value.",
  teach: [
    "You can try this at home. Tie a slack cord between two chairs and hang two equal weights from it on equal strings. Push one of them. After a while it has nearly stopped, and the other one is swinging as widely as the first one did. Then it all goes back. Nobody carries the motion over. Each weight tugs a little on the cord, and all those little tugs add up.",
    "The swing of a weight is like an amplitude. One goes as a cosine, from full to nothing, while the other goes as a sine, from nothing to full. The energy goes as the square of the swing, so the energies go as cos² and sin², and together they always make the same total.",
    "It's the same for ammonia, where the chance of having gone over is sin²(A t/ħ). It starts slowly, because the second arrow grows from nothing, and the square of a small number is tiny. It goes fastest in the middle. At A t/ħ = 90° it has all gone over, and at 180° it's back.",
    "In numbers, at 30° the sine is 0.5 and the chance is 25 percent. At 45° it's 50 percent, and at 60° it's 75.",
  ],
  see: {
    demo: { plot: "flip" },
    guess: "Leave the difference in energy at 0 and set the link to 0.5. When will the chance of having gone over reach its top for the first time? And will it be at half of the top after half of that time? Guess before you look.",
    saw: "The top comes at 3.14, where the angle is 90°. Halfway there, at 1.57, the chance is one half. But after a quarter of the time it's only 15 percent, not 25, because it starts slowly and speeds up toward the middle.",
  },
  plan: [
    "Find the angle A t/ħ. If you're given the time for over and back, the angle is 180° times t divided by that time.",
    "For the chance that it has gone over, use sine squared. For the chance that it's still there, use cosine squared.",
    "Check that your calculator is set to the unit of your angle.",
    "Draw the curve: 0 at the start, 1 halfway through over and back, and 0 at the end. Does your answer fit?",
  ],
  say: {
    ask: "Why does the chance of having gone over start out so slowly, instead of growing steadily from the first moment?",
    points: ["The link feeds the amplitude, not the chance", "At first the second arrow grows steadily with time", "The chance is its square", "So at first, twice the time gives four times the chance"],
    model: "The link doesn't move chance over directly. At every moment it adds a small piece to the arrow of the other state, so at first that arrow grows steadily with time. But the chance is the square of the arrow. When the arrow is a tenth, the chance is only a hundredth. Twice the time gives four times the chance, so at the beginning it looks as if hardly anything is happening.",
  },
  step: "Over and back",
  before: { lesson: "time-and-amplitudes", what: "clock hands that turn at different rates, and how a chance swings" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const degrees = r.chance(0.5), deg = 5 * r.not(2, 34, [9, 18, 27]), x = degrees ? (deg * Math.PI) / 180 : r.not(2, 30, [10]) / 10, gone = r.chance(0.65), value = 100 * (gone ? Math.sin(x) ** 2 : Math.cos(x) ** 2), [start, end] = r.pick(FLIPPERS), angle = degrees ? `${deg}°` : num(x), fn = gone ? "sin" : "cos";
      if (value < 2 || value > 99) return null;
      return {
        question: `${start}. Both states have the same energy, and the angle A t/ħ is now ${angle}${degrees ? "" : " (in radians)"}. What is the chance, in percent, of finding it ${gone ? end : "still as it started"}?`,
        right: { value, why: `The chance that it ${gone ? "has gone over is sin²" : "is still there is cos²"}(A t/ħ). Here ${fn} ${angle} = ${num(gone ? Math.sin(x) : Math.cos(x))}, and squared, that's ${num(value / 100)}.` },
        wrong: [
          { value: 100 * Math.abs(gone ? Math.sin(x) : Math.cos(x)), why: "That's the length of the arrow. The chance is its square.", mistake: "stopped-early", work: [`${fn} ${angle} = ${num(gone ? Math.sin(x) : Math.cos(x))}`] },
          { value: 100 - value, why: gone ? "That's the chance that it's still where it started. That one begins at 1, and the one you want begins at 0." : "That's the chance that it has gone over. That one begins at 0, and the one you want begins at 1.", mistake: "stopped-early", work: [`${gone ? "cos" : "sin"}² ${angle} = ${num(1 - value / 100)}`] },
          ...(degrees ? [] : [{ value: 100 * (gone ? Math.sin((x * Math.PI) / 180) ** 2 : Math.cos((x * Math.PI) / 180) ** 2), why: `Your calculator took the angle as ${num(x)} degrees. It's ${num(x)} radians, and one radian is 57.3°.`, mistake: "lost-unit", work: [`${fn}² ${num(x)}° = ${num(gone ? Math.sin((x * Math.PI) / 180) ** 2 : Math.cos((x * Math.PI) / 180) ** 2)}`] }]),
          ...(gone && x < 1 && !degrees ? [{ value: 100 * x * x, why: "You let the chance keep growing as the square of the time. That only works at the very beginning.", mistake: "grows-on", work: [`${num(x)}² = ${num(x * x)}`] }] : []),
        ],
        typed: { unit: "%", hint: gone ? "At the start this chance is 0. Which one starts at 0, the sine or the cosine?" : "At the start this chance is 1. Which one starts at 1, the sine or the cosine?" },
        solution: [gone ? "At the start it's certain not to be there yet, so the chance has to begin at 0. That's the sine: sin²(A t/ħ)." : "At the start it's certain to be there, so the chance has to begin at 1. That's the cosine: cos²(A t/ħ).", `${fn} ${angle} = ${num(gone ? Math.sin(x) : Math.cos(x))}${degrees ? "" : ", with the calculator set to radians"}.`, `Square it: ${num(value / 100)}, or ${num(value)} percent.`],
        sense: `It has all gone over at 90°, which is 1.57 radians. ${x < Math.PI / 2 ? "This is before that moment." : "This is after it, so it's on the way back."}`,
        proof: () => (gone ? 100 * over(x) : 100 - 100 * over(x)),
      };
    }
    const [start, end, rounds, unit] = r.pick(FLIPPERS), T = r.pick(rounds);
    if (level === 2) {
      if (r.chance(0.55)) {
        const part = r.not(3, 47, [12, 13, 24, 25, 26, 37, 38]) / 50, t = round(part * T, 3), x = (Math.PI * t) / T, value = 100 * Math.sin(x) ** 2;
        if (value < 3 || value > 97) return null;
        return {
          question: `${start}. Over and back takes ${num(T)} ${unit}. What is the chance, in percent, of finding it ${end} after ${num(t)} ${unit}?`,
          right: { value, why: `Over and back takes the angle through half a turn, 180°. So now the angle is 180° × ${num(t)} ÷ ${num(T)} = ${num((x * 180) / Math.PI)}°, and sin² of that is ${num(value / 100)}.` },
          wrong: [
            { value: 100 * Math.sin(2 * x) ** 2, why: "You took over and back as a full turn, 360°. But the square of the sine is already back at zero after half a turn.", mistake: "there-and-back", work: [`360° × ${num(t)} ÷ ${num(T)} = ${num((x * 360) / Math.PI)}°`, `sin² of it = ${num(Math.sin(2 * x) ** 2)}`] },
            { value: 200 * Math.min(t / T, 1 - t / T), why: `You let the chance grow steadily ${unit === "millimeters" ? "along the way" : "with time"}. In fact it starts slowly, speeds up in the middle, and slows down before the top.`, mistake: "grows-on", work: [`Going over takes ${num(T / 2)}. ${num(Math.min(t, T - t))} ÷ ${num(T / 2)} = ${num(2 * Math.min(t / T, 1 - t / T))}`] },
            { value: 100 * Math.sin(x), why: "That's the length of the arrow. Now square it.", mistake: "stopped-early", work: [`sin ${num((x * 180) / Math.PI)}° = ${num(Math.sin(x))}`] },
            { value: 100 - value, why: "That's the chance that it's where it started.", mistake: "stopped-early", work: [`cos² ${num((x * 180) / Math.PI)}° = ${num(1 - value / 100)}`] },
          ],
          typed: { unit: "%", hint: "sin² is zero at the start and zero again at 180°, and that's over and back. How many degrees is it at now?" },
          solution: ["The chance is sin²(A t/ħ), and it's back at zero when the angle is 180°.", `So ${num(T)} ${unit} means 180°, and ${num(t)} means 180° × ${num(t)} ÷ ${num(T)} = ${num((x * 180) / Math.PI)}°.`, `sin ${num((x * 180) / Math.PI)}° = ${num(Math.sin(x))}, and squared, that's ${num(value / 100)}, or ${num(value)} percent.`],
          sense: `It's certain to be over at ${num(T / 2, 4)} ${unit}. ${t < T / 2 ? "This is before that." : "This is after it, on the way back."}`,
          proof: () => 100 * over(x),
        };
      }
      const P = r.pick([5, 10, 15, 20, 25, 30, 40, 60, 70, 75, 80, 90, 95]), x = Math.asin(Math.sqrt(P / 100)), value = (T * x) / Math.PI, deg = (x * 180) / Math.PI;
      if (num(value) === "1") return null;
      return {
        question: `${start}. Over and back takes ${num(T)} ${unit}. After how many ${unit} does the chance of finding it ${end} reach ${P} percent for the first time?`,
        right: { value, why: `The sine has to be ${root(P / 100)} = ${num(Math.sqrt(P / 100))}, which happens at ${num(deg, 4)}°. Over and back is 180°, so it takes ${num(T)} × ${num(deg, 4)} ÷ 180 = ${num(value)}.` },
        wrong: [
          { value: (T * P) / 200, why: "You let the chance grow steadily until it's all the way over. The curve is a sine squared, slow at the start and near the top.", mistake: "grows-on", work: [`${num(T / 2)} × ${num(P / 100)} = ${num((T * P) / 200)}`] },
          { value: value / 2, why: "You took over and back as 360°. The square of the sine is back at zero after 180°.", mistake: "there-and-back", work: [`${num(T)} × ${num(deg, 4)} ÷ 360 = ${num(value / 2)}`] },
          { value: (T * Math.asin(P / 100)) / Math.PI, why: "You looked for the angle whose sine is the chance. The sine is the arrow, so take the square root of the chance first.", mistake: "stopped-early", work: [`sin x = ${num(P / 100)} at ${num((Math.asin(P / 100) * 180) / Math.PI, 4)}°`, `${num(T)} × ${num((Math.asin(P / 100) * 180) / Math.PI, 4)} ÷ 180 = ${num((T * Math.asin(P / 100)) / Math.PI)}`] },
        ],
        typed: { unit, hint: "Start with the length of the arrow, the square root of the chance. At which angle is the sine that large? Over and back is 180°." },
        solution: [`We need sin²(A t/ħ) = ${num(P / 100)}, so the sine is ${root(P / 100)} = ${num(Math.sqrt(P / 100))}.`, `The first angle with this sine is ${num(deg, 4)}°.`, `Over and back is 180° and takes ${num(T)} ${unit}, so the answer is ${num(T)} × ${num(deg, 4)} ÷ 180 = ${num(value)} ${unit}.`],
        sense: `The chance is 50 percent at a quarter of ${num(T)}, which is ${num(T / 4, 4)}. ${P < 50 ? "This is less, so it comes earlier." : "This is more, so it comes later."}`,
        proof: () => solve((t) => over((Math.PI * t) / T) - P / 100, 0, T / 2),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [a, b] = r.pick(LISTS), way = r.sign(), begin = way * Math.atan2(b, a), more = 5 * r.int(2, 24), x = (more * Math.PI) / 180, value = 100 * Math.sin(begin + x) ** 2, was = (Math.abs(begin) * 180) / Math.PI;
      if (value < 3 || value > 98) return null;
      const story = r.pick(["An ammonia molecule is in the state", "Two equal quantum bits share one excitation. Their state is", "An electron in two equal boxes is in the state", "Light travels in two equal glass fibers. A photon is in the state"]);
      return {
        question: `${story} C₁ = ${num(a)} and C₂ = ${show([0, way * b])}, and nothing disturbs it. The link is −A. Now wait until A t/ħ has grown by another ${more}°. What is the chance for state 2 then, in percent?`,
        right: { value, why: `Something that started out in state 1 has cos x and i sin x. So the state now corresponds to x = ${way < 0 ? "−" : ""}${num(was)}°. Later it's at ${way < 0 ? "−" : ""}${num(was)}° + ${more}° = ${num((begin * 180) / Math.PI + more)}°, and sin² of that is ${num(value / 100)}.` },
        wrong: [
          { value: 100 * Math.sin(-begin + x) ** 2, why: way < 0 ? "You read C₂ as +i. With −i it's on its way back to state 1, so it has to go there first." : "You subtracted the angle it has already covered. With +i it's on its way to state 2, so that angle counts as a head start.", mistake: "i-ignored", work: [`sin²(${way < 0 ? "" : "−"}${num(was)}° + ${more}°) = ${num(Math.sin(-begin + x) ** 2)}`] },
          { value: 100 * Math.sin(x) ** 2, why: "You let it start out completely in state 1. But at the beginning there was already something in state 2, with a direction of its own.", mistake: "one-part", work: [`sin² ${more}° = ${num(Math.sin(x) ** 2)}`] },
          { value: 100 * (a * a * Math.sin(x) ** 2 + b * b * Math.cos(x) ** 2), why: "You treated it as if it were really in 1 or really in 2 and nobody knew which, and mixed the two chances. But both arrows are there, and they add before you square.", mistake: "hidden-side", work: [`${num(a * a)} × sin² ${more}° + ${num(b * b)} × cos² ${more}° = ${num(a * a * Math.sin(x) ** 2 + b * b * Math.cos(x) ** 2)}`] },
        ],
        typed: { unit: "%", hint: `Something that starts out in state 1 has C₁ = cos x and C₂ = i sin x. At which x does it look like this one? Watch the sign.` },
        solution: [
          "Something that starts out in state 1 has C₁ = cos x and C₂ = i sin x, with x = A t/ħ.",
          `Here cos x = ${num(a)} and sin x = ${num(way * b)}, so x = ${way < 0 ? "−" : ""}${num(was)}°.${way < 0 ? " The minus means that a little later it's certain to be in state 1." : ""}`,
          `After the wait x is ${way < 0 ? "−" : ""}${num(was)}° + ${more}° = ${num((begin * 180) / Math.PI + more)}°.`,
          `The chance for state 2 is sin² of that: ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: `The chance for state 2 starts at ${num(100 * b * b)} percent, with +i or with −i. What happens next depends on the sign.`,
        proof: () => 100 * over(x, [[a, 0], [0, way * b]]),
      };
    }
    if (kind === 1) {
      const n = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 30, 45]), each = 90 / n, stay = Math.cos((each * Math.PI) / 180) ** 2, value = 100 * stay ** n;
      return {
        question: `${start}. Left alone, it would be certain to be ${end} after ${num(T / 2, 4)} ${unit}. But along the way it is checked ${n} times, at even steps, with the last check right at that moment. Each check only finds out whether it has gone over, and it goes on from what was found. What is the chance, in percent, that every check finds it still as it started?`,
        right: { value, why: `Between one check and the next, the angle grows by 90° ÷ ${n} = ${num(each)}°. The chance that it's still there is cos² ${num(each)}° = ${num(stay, 4)}, and after each such result it starts over. So the chance is ${num(stay, 4)} to the power ${n}, which is ${num(value / 100)}.` },
        wrong: [
          { value: 0, why: "Without any checks it would be certain to be gone. But every check that finds it at the start sets its angle back to zero.", mistake: "one-part", work: ["At the end the angle is 90°, and cos² 90° = 0."] },
          { value: 100 * stay, why: "That's the chance for one check. All of them have to find it there.", mistake: "stopped-early", work: [`cos² ${num(each)}° = ${num(stay, 4)}`] },
          { value: 100 * (1 - 1 / n) ** n, why: "You let it lose an equal part in each step. But the chance starts out very slowly, as the square of the time, so the losses are much smaller.", mistake: "grows-on", work: [`(1 − 1/${n}) to the power ${n} = ${num((1 - 1 / n) ** n)}`] },
        ],
        typed: { unit: "%", hint: "How far does the angle grow between two checks? What's the chance that it's still there then? And remember that every check has to say so." },
        solution: [
          `Left alone, it has gone over when the angle is 90°. Split into ${n} even steps, that's ${num(each)}° for each one.`,
          `The chance that the first check finds it still there is cos² ${num(each)}° = ${num(stay, 4)}.`,
          "If it's found there, it's certain to be there, so it starts over with the angle at zero.",
          `All ${n} checks have to say so: ${num(stay, 4)} to the power ${n} = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: "The more often you look, the longer it stays, and in the limit it never goes over at all. This has been measured with atoms in a trap.",
        proof: () => { let chance = 100; for (let i = 0; i < n; i++) chance *= 1 - over(Math.PI / 2 / n); return chance; },
      };
    }
    const first = r.pick([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70]), second = r.pick([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70]), [s1, s2] = [first, second].map((d) => Math.sin((d * Math.PI) / 180) ** 2), value = 100 * (s1 * (1 - s2) + (1 - s1) * s2), free = 100 * Math.sin(((first + second) * Math.PI) / 180) ** 2, before = (T * first) / 180, after = (T * second) / 180;
    if (num(before) === "1" || num(after) === "1") return null;
    return {
      question: `${start}. Over and back takes ${num(T)} ${unit}. After ${num(before)} ${unit} somebody checks which of the two states it is in, but doesn't tell you. It goes on from what was found. What is the chance, in percent, that you find it ${end} after another ${num(after)} ${unit}?`,
      right: { value, why: `The first wait is ${first}° and the second is ${second}°. Something in the world recorded the state in the middle, so the chances of the two ways add: ${num(1 - s1, 4)} × ${num(s2, 4)} + ${num(s1, 4)} × ${num(1 - s2, 4)} = ${num(value / 100)}.` },
      wrong: [
        { value: free, why: `You let the angle keep growing to ${first + second}°, as if nobody had looked. The check put it in one state or the other, and it started over from there.`, mistake: "one-part", work: [`sin² ${first + second}° = ${num(free / 100)}`] },
        { value: 100 * (1 - s1) * s2, why: "You followed only the way where it was still at the start when it was checked. It may also have gone over before that, and stayed over.", mistake: "one-part", work: [`${num(1 - s1, 4)} × ${num(s2, 4)} = ${num((1 - s1) * s2)}`] },
        { value: 100 * s2, why: "You let it start over at the check, always from where it began. But it may have been found on the other side.", mistake: "one-part", work: [`sin² ${second}° = ${num(s2)}`] },
      ],
      typed: { unit: "%", hint: "Turn both waits into angles, with 180° for over and back. There are two ways through the middle, and now they can be told apart." },
      solution: [
        `Over and back is 180°. So the first wait is 180° × ${num(before)} ÷ ${num(T)} = ${first}°, and the second is ${second}°.`,
        `At the check, the chance that it has gone over is sin² ${first}° = ${num(s1, 4)}, and the chance that it's still there is ${num(1 - s1, 4)}.`,
        `Way one is to still be there, and then go over in the second wait: ${num(1 - s1, 4)} × ${num(s2, 4)} = ${num((1 - s1) * s2, 4)}.`,
        `Way two is to go over, and then stay there: ${num(s1, 4)} × ${num(1 - s2, 4)} = ${num(s1 * (1 - s2), 4)}.`,
        `The check makes it possible to tell the two ways apart, so the chances add: ${num(value / 100)}, or ${num(value)} percent.`,
      ],
      sense: `Without the check it would be ${num(free)} percent. Looking changes the result, even if nobody tells you what was seen.`,
      proof: () => { const x1 = (first * Math.PI) / 180, x2 = (second * Math.PI) / 180, middle = follow(pair(), TOP, x1).map(size2); return 100 * (middle[0] * over(x2) + middle[1] * over(x2, [[0, 0], [1, 0]])); },
    };
  },
};

/** Molecules and other things with two equal states: a name, what it does, and likely links in millionths of an eV. */
const LINKED = [
  ["A light atom in a molecule with two identical sides", "goes over", [30, 40, 50, 60, 80]], ["An electron in two equal tiny boxes on a chip", "goes over", [5, 8, 10, 15, 20, 25, 30, 40]], ["A proton between two equal places in a crystal", "goes over", [10, 20, 40, 60, 100, 150]],
  ["An excitation shared by two equal quantum bits", "goes over", [0.02, 0.03, 0.04, 0.05, 0.08]], ["The nitrogen in a molecule like ammonia", "goes through", [20, 25, 35, 45, 50, 55]],
] as const;

const gapRhythm: Idea = {
  id: "gap-rhythm", name: "The gap sets the rhythm",
  spot: "You're given a link, a gap between two levels, a frequency, a wavelength, or the time of a flip, and you're asked for another one of these.",
  teach: [
    "A piano tuner strikes two strings that should sound the same. One vibrates 440 times a second and the other 442. What you hear is one note that swells and fades twice a second. The two strings start together, drift apart, and come together again when one has gained a full cycle on the other. So the rate of the swelling is the difference between the two rates.",
    "A thing with two levels does the same. Each level has a hand that turns E/h times a second, so the faster one gains a full turn (E upper − E lower)/h times a second. That's how often the thing goes over and back. For two equal states with a link A, the levels are E₀ + A and E₀ − A. So the gap is 2A, and the rate is 2A/h.",
    "Now bring in light. A photon that lifts the thing from the lower level to the upper one has to have exactly the energy of the gap, so its frequency is 2A/h as well. The two numbers agree because both come from the difference between the same two energies.",
    "For ammonia the gap is 100 millionths of an eV, and h is 4.14 millionths of an eV for each gigahertz. That gives 24 gigahertz, or 24 billion times a second. The nitrogen is over after half a round, about 21 trillionths of a second.",
  ],
  see: {
    demo: { plot: "twohands" },
    guess: "Here are two hands with energies 2 eV apart, and the graph shows how the chance swings. If you make the difference 4 eV, will one full beat take twice as long, half as long, or the same time? Then change only the share of the higher energy. Will that change the time?",
    saw: "A beat of 2.07 millionths of a billionth of a second becomes 1.03, half as long. With a bigger difference the hands drift apart faster. The share changes how far the chance swings, but not how long a beat takes. Only the gap decides that.",
  },
  plan: [
    "Were you given A, or the gap 2A? Draw the three lines E₀ − A, E₀, and E₀ + A.",
    "Frequency = gap ÷ h. That's the frequency of the light, and also how often it goes over and back.",
    "Over and back takes 1 ÷ frequency. Going over takes half of that.",
    "Wavelength = speed of light ÷ frequency.",
  ],
  say: {
    ask: "Why does ammonia absorb light of exactly the frequency at which its nitrogen goes over and back?",
    points: ["There are two levels, and each has a hand that turns at its own rate", "The flipping comes from the difference between the two hands", "A photon has to supply the difference between the two levels", "Both are the same difference, divided by h"],
    model: "The molecule has two levels, and each one has a hand that turns at the rate E/h. The nitrogen goes over and back as often as the faster hand gains a full turn on the slower one, and that's the difference between the energies divided by h. A photon that lifts the molecule has to supply that same difference, and its frequency is its energy divided by h. So it's one number, seen in two ways.",
  },
  step: "A photon for the gap",
  before: { lesson: "beats", what: "how two rates that are close together make a slow swelling" },
  make: (r, level): Made | null => {
    const [who, , links] = r.pick(LINKED), quick = r.pick(LINKED.filter(([name]) => !name.includes("quantum bits")));
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const f = r.pick([1.6, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 23.9, 25, 30, 40, 50, 60]), other = r.chance(0.35), full = 1000 / f, value = other ? full : full / 2;
        return {
          question: `${quick[0]} ${quick[1]} and comes back ${num(f)} billion times a second. At the start it is certain to be on one side. After how many trillionths of a second is it ${other ? "certain to be back for the first time" : "certain to be on the other side for the first time"}?`,
          right: { value, why: `Over and back takes 1,000 ÷ ${num(f)} = ${num(full)} trillionths of a second. ${other ? "That's when it's back." : `Going over takes half of that, ${num(full / 2)}.`}` },
          wrong: [
            { value: other ? full / 2 : full, why: other ? "That's when it's on the other side. It still has to come back." : "By then it has gone over and come back. Going over takes half of that.", mistake: "there-and-back", work: [other ? `1,000 ÷ ${num(2 * f)} = ${num(full / 2)}` : `1,000 ÷ ${num(f)} = ${num(full)}`] },
            { value: other ? f : f / 2, why: "That's still a number of times per second. The time for one round is 1 divided by it.", mistake: "upside-down", work: [other ? `${num(f)} billion a second` : `${num(f)} ÷ 2 = ${num(f / 2)}`] },
            { value: value / 1000, why: "That's in billionths of a second. The question asks for trillionths, and there are 1,000 of those in a billionth.", mistake: "lost-unit", work: [other ? `1 ÷ ${num(f)} = ${num(value / 1000)}` : `1 ÷ ${num(f)} ÷ 2 = ${num(value / 1000)}`] },
          ],
          typed: { unit: "trillionths of a second", hint: "First, how long does one round take, over and back? A billionth of a second is 1,000 trillionths." },
          solution: [`${num(f)} billion rounds fit into a second, so one round takes 1 ÷ ${num(f)} billionths of a second. That's ${num(full)} trillionths.`, other ? "After one round it's certain to be back." : "The chance sin² is 1 in the middle of the round, so going over takes half of it.", `So the time is ${num(value)} trillionths of a second.`],
          sense: "Light travels only 0.3 millimeters in a trillionth of a second. These times are very short, and yet clocks can count them.",
          proof: () => { const A = (H * f) / 2000, top = firstTop(A, HB); return other ? 2 * top : top; },
        };
      }
      if (kind === 1) {
        const gap = 2 * r.pick(links), f = gap / 4.14;
        return {
          question: `${who} has two levels that are ${num(gap)} millionths of an eV apart. What frequency of light, in gigahertz, lifts it from the lower level to the upper one? (h is 4.14 millionths of an eV for each gigahertz.)`,
          right: { value: f, why: `The photon has to supply the gap: ${num(gap)} ÷ 4.14 = ${num(f)} gigahertz.` },
          wrong: [
            { value: 2 * f, why: "You doubled the gap. It's already the whole distance from the lower level to the upper one.", mistake: "half-the-gap", work: [`2 × ${num(gap)} ÷ 4.14 = ${num(2 * f)}`] },
            { value: gap * 4.14, why: "You multiplied by h. The energy of a photon is h times its frequency, so the frequency is the energy divided by h.", mistake: "upside-down", work: [`${num(gap)} × 4.14 = ${num(gap * 4.14)}`] },
            { value: f / 2, why: "You halved the gap. The photon has to supply all of it, from the lower level to the upper one.", mistake: "half-the-gap", work: [`${num(gap / 2)} ÷ 4.14 = ${num(f / 2)}`] },
          ],
          typed: { unit: "gigahertz", hint: "The energy of a photon is h times its frequency. How much does it have to supply?" },
          solution: ["To go from the lower level to the upper one, it needs the whole gap at once.", `A photon with frequency f has the energy h f, so f = ${num(gap)} ÷ 4.14 = ${num(f)} gigahertz.`],
          sense: f > 3 ? "Waves like that are microwaves, less than about ten centimeters long." : "Waves like that are used for radio and for quantum bits.",
          proof: () => (gap * 1e-6 * 1.602e-19) / 6.626e-34 / 1e9,
        };
      }
      const E0 = r.int(12, 400), A = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), up_ = r.chance(0.5), ask = r.chance(0.5), level_ = up_ ? E0 + A : E0 - A;
      if (A * 2 > E0) return null;
      return ask ? {
        question: `Two equal states would each have the energy ${E0} if nothing could go over. The link between them is −${A}, all in millionths of an eV. How far apart are the two levels of definite energy?`,
        right: { value: 2 * A, why: `They're at ${E0} − ${A} = ${E0 - A} and ${E0} + ${A} = ${E0 + A}, so they're ${2 * A} apart.` },
        wrong: [
          { value: A, why: "That's from the middle to one of them. From the lower level to the upper one is twice as far.", mistake: "half-the-gap", work: [`The link is ${A}, so they are ${A} apart.`] },
          { value: E0 + A, why: "That's where the upper level is. The question asks how far it is from the lower one.", mistake: "stopped-early", work: [`${E0} + ${A} = ${E0 + A}`] },
          { value: E0, why: "That's the middle of the two. The link moves both levels away from it.", mistake: "one-part", work: [`Both sides have the energy ${E0}.`] },
        ],
        typed: { unit: "millionths of an eV", hint: "One level moves down by A, and the other moves up by A." },
        solution: [`The link splits the energy ${E0} into two levels: ${E0} − ${A} = ${E0 - A} and ${E0} + ${A} = ${E0 + A}.`, `They are ${E0 + A} − ${E0 - A} = ${2 * A} apart.`],
        sense: `The ${E0} makes no difference to the distance. It only depends on where we start counting energy.`,
        proof: () => { const beat = 2 * firstTop(A, HB); return H / beat; },
      } : {
        question: `Two equal states would each have the energy ${E0} if nothing could go over. The link between them is −${A}, all in millionths of an eV. What is the energy of the ${up_ ? "upper" : "lower"} level?`,
        right: { value: level_, why: `The two mixtures have the energies E₀ − A and E₀ + A. The ${up_ ? "upper" : "lower"} one is ${E0} ${up_ ? "+" : "−"} ${A} = ${level_}.` },
        wrong: [
          { value: up_ ? E0 - A : E0 + A, why: `That's the ${up_ ? "lower" : "upper"} level. Read the question once more.`, mistake: "stopped-early", work: [`${E0} ${up_ ? "−" : "+"} ${A} = ${up_ ? E0 - A : E0 + A}`] },
          { value: up_ ? E0 + 2 * A : E0 - 2 * A, why: "2A is the distance between the two levels. Each one is only A away from the middle.", mistake: "half-the-gap", work: [`${E0} ${up_ ? "+" : "−"} ${2 * A} = ${up_ ? E0 + 2 * A : E0 - 2 * A}`] },
          { value: E0, why: "That would be right if nothing could go over. The link splits it into two.", mistake: "one-part", work: ["Both sides are equal, so there is only one energy."] },
        ],
        typed: { unit: "millionths of an eV", hint: "The sum C₁ + C₂ turns with one energy, and the difference C₁ − C₂ with another. What are they?" },
        solution: ["The sum of the two amplitudes turns with E₀ − A, and the difference with E₀ + A.", `The ${up_ ? "upper" : "lower"} one is ${E0} ${up_ ? "+" : "−"} ${A} = ${level_} millionths of an eV.`],
        sense: `The other one is at ${up_ ? E0 - A : E0 + A}, and the middle of the two is still ${E0}.`,
        proof: () => { const sign = up_ ? -1 : 1, s = Math.SQRT1_2, dt = 1e-6, next = follow([[[E0, 0], [-A, 0]], [[-A, 0], [E0, 0]]], [[s, 0], [sign * s, 0]], dt, 1); return -next[0][1] / dt / s; },
      };
    }
    if (level === 2) {
      const A = r.pick(links) * r.pick([1, 1.2, 0.9]), kind = r.int(0, 2), f = (2 * A) / 4.14;
      if (kind === 0) {
        const value = 500 / f, big = value > 2000, scale = big ? 1000 : 1, unit = big ? "billionths of a second" : "trillionths of a second", h = big ? 4.14 : H;
        return {
          question: `${who} has the link A = ${num(A)} millionths of an eV between its two states, and it starts out certain to be in one of them. After how many ${unit} is it certain to be in the other for the first time? (In these units h = ${num(h)}.)`,
          right: { value: value / scale, why: `The gap is 2A = ${num(2 * A)}. Over and back takes h/(2A) = ${num(h)} ÷ ${num(2 * A)} = ${num((2 * value) / scale)}, and going over takes half of that.` },
          wrong: [
            { value: (2 * value) / scale, why: "By then it has gone over and come back. Going over takes half as long.", mistake: "there-and-back", work: [`${num(h)} ÷ ${num(2 * A)} = ${num((2 * value) / scale)}`] },
            { value: value / scale / (2 * Math.PI), why: "You used ħ in place of h. The number of full rounds is energy times time divided by h.", mistake: "lost-unit", work: [`${num(h / (2 * Math.PI))} ÷ (4 × ${num(A)}) = ${num(value / scale / (2 * Math.PI))}`] },
            { value: (4 * value) / scale, why: "You took A for the gap, and then used the time for over and back. The two hands differ by 2A, and going over is only half a round.", mistake: "half-the-gap", work: [`${num(h)} ÷ ${num(A)} = ${num((4 * value) / scale)}`] },
          ],
          typed: { unit, hint: "There are two things to watch: the gap is 2A, and going over is half of over and back." },
          solution: [`The two levels are 2A = ${num(2 * A)} millionths of an eV apart.`, `Over and back takes h ÷ gap = ${num(h)} ÷ ${num(2 * A)} = ${num((2 * value) / scale)} ${unit}.`, `Going over takes half of that: ${num(value / scale)} ${unit}.`],
          sense: "A stronger link would make it faster. Twice the link would mean half the time.",
          proof: () => firstTop(A, HB) / scale,
        };
      }
      if (kind === 1) {
        const cm = 30 / f, unit = cm >= 100 ? "meters" : "centimeters", s = cm >= 100 ? 100 : 1;
        return {
          question: `${who} has the link A = ${num(A)} millionths of an eV between its two equal states. What wavelength of light, in ${unit}, lifts it from the lower mixture to the upper one? (h is 4.14 millionths of an eV for each gigahertz, and light travels 30 centimeters in a billionth of a second.)`,
          right: { value: cm / s, why: `The gap is 2A = ${num(2 * A)}. That makes ${num(2 * A)} ÷ 4.14 = ${num(f, 4)} gigahertz, and 30 ÷ ${num(f, 4)} = ${num(cm)} centimeters.` },
          wrong: [
            { value: (2 * cm) / s, why: "You used A alone. The photon has to supply the whole step, from E₀ − A up to E₀ + A.", mistake: "half-the-gap", work: [`${num(A)} ÷ 4.14 = ${num(f / 2, 4)} gigahertz`, `30 ÷ ${num(f / 2, 4)} = ${num(2 * cm)} centimeters`] },
            { value: (30 * f) / s, why: "You multiplied by the frequency. A higher frequency means a shorter wave.", mistake: "upside-down", work: [`30 × ${num(f, 4)} = ${num(30 * f)}`] },
            { value: f, why: "That's the frequency in gigahertz. The question asks for the wavelength.", mistake: "stopped-early", work: [`${num(2 * A)} ÷ 4.14 = ${num(f)}`] },
          ],
          typed: { unit, hint: "Find the gap first, then the frequency, then the wavelength." },
          solution: [`The two mixtures have the energies E₀ − A and E₀ + A, so the gap is 2A = ${num(2 * A)} millionths of an eV.`, `The frequency is ${num(2 * A)} ÷ 4.14 = ${num(f, 4)} gigahertz, which means that many cycles in a billionth of a second.`, `In that time light travels 30 centimeters, so one wave is 30 ÷ ${num(f, 4)} = ${num(cm)} centimeters long.${s === 100 ? ` That's ${num(cm / 100)} meters.` : ""}`],
          sense: "For comparison, ammonia's wavelength is 1.25 centimeters.",
          proof: () => (6.626e-34 * 2.998e8 * 100) / (2 * A * 1e-6 * 1.602e-19) / s,
        };
      }
      const wave = r.pick([0.5, 0.6, 0.8, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 18.7, 20]), freq = 30 / wave, link = (freq * 4.14) / 2;
      return {
        question: `A molecule with two equal states absorbs microwaves with a wavelength of ${many(wave, "centimeter")}. How large is the link A between its two states, in millionths of an eV? (Light travels 30 centimeters in a billionth of a second, and h is 4.14 millionths of an eV for each gigahertz.)`,
        right: { value: link, why: `The frequency is 30 ÷ ${num(wave)} = ${num(freq)} gigahertz, so the gap is ${num(freq)} × 4.14 = ${num(2 * link)}. The link is half of that.` },
        wrong: [
          { value: 2 * link, why: "That's the gap 2A, from the lower level to the upper one. A is half of it.", mistake: "half-the-gap", work: [`${num(freq)} × 4.14 = ${num(2 * link)}`] },
          { value: (wave / 30) * 4.14 / 2, why: "You have the frequency upside down. A short wave has a high frequency.", mistake: "upside-down", work: [`${num(wave)} ÷ 30 = ${num(wave / 30)}`, `${num(wave / 30)} × 4.14 ÷ 2 = ${num((wave / 30) * 2.07)}`] },
          { value: freq, why: "That's the frequency in gigahertz. Turn it into an energy, and then into A.", mistake: "stopped-early", work: [`30 ÷ ${num(wave)} = ${num(freq)}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "Go from the wavelength to the frequency, and then to the energy of the photon. That energy is the gap. So what is A?" },
        solution: [`In a billionth of a second, 30 ÷ ${num(wave)} = ${num(freq)} waves go by, so the frequency is ${num(freq)} gigahertz.`, `A photon has the energy ${num(freq)} × 4.14 = ${num(2 * link)} millionths of an eV, and that's the gap.`, `The gap is 2A, so A = ${num(link)} millionths of an eV.`],
        sense: "So by measuring a wavelength, you can find out how easily an atom leaks through a hill.",
        proof: () => (6.626e-34 * 2.998e8 * 100) / wave / 1.602e-19 / 1e-6 / 2,
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [P, deg] = r.pick([[25, 30], [50, 45], [75, 60], [10, 18.435], [90, 71.565], [20, 26.565], [80, 63.435]] as const), t = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60]), f = (1000 * deg) / (180 * t);
      if (f < 0.8 || f > 90) return null;
      const story = r.pick(["Molecules are prepared so that all of them are on one side", "Electrons are loaded into the left one of two equal boxes", "Protons are put close to one of two equal oxygen atoms"]);
      return {
        question: `${story}. The chance of finding them on the other side grows from zero and reaches ${P} percent for the first time after ${ps(t)}. What frequency of microwaves, in gigahertz, would lift them from the lower mixture to the upper one?`,
        right: { value: f, why: `sin² x = ${num(P / 100)} at x = ${num(deg)}°. Over and back is 180°, so it takes ${t} × 180 ÷ ${num(deg)} = ${num(1000 / f)} trillionths of a second. That makes 1,000 ÷ ${num(1000 / f)} = ${num(f)} rounds in a billionth of a second, and the light has the same frequency.` },
        wrong: [
          { value: 2 * f, why: "You took 90° for a whole round. At 90° it has only gone over.", mistake: "there-and-back", work: [`1,000 × ${num(deg)} ÷ (90 × ${t}) = ${num(2 * f)}`] },
          { value: f / 2, why: "You took 360° for a whole round. The square of the sine is back at zero after 180°.", mistake: "there-and-back", work: [`1,000 × ${num(deg)} ÷ (360 × ${t}) = ${num(f / 2)}`] },
          { value: (5 * P) / t, why: "You let the chance grow steadily with time. It grows as the square of a sine.", mistake: "grows-on", work: [`Going over would take ${t} ÷ ${num(P / 100)} = ${num((100 * t) / P)}, and a whole round ${num((200 * t) / P)}`, `1,000 ÷ ${num((200 * t) / P)} = ${num((5 * P) / t)}`] },
        ],
        typed: { unit: "gigahertz", hint: "Which angle has a sine squared of this size? A whole round, over and back, is 180°. The light has the same frequency as the rounds." },
        solution: [
          `The chance is sin² x, so sin x = ${root(P / 100)} = ${num(Math.sqrt(P / 100))}, and x = ${num(deg)}°.`,
          `This took ${ps(t)}. A whole round is 180°, so it takes ${t} × 180 ÷ ${num(deg)} = ${num(1000 / f)}.`,
          `That makes 1,000 ÷ ${num(1000 / f)} = ${num(f)} rounds in a billionth of a second.`,
          `The frequency of the rounds is gap ÷ h, and so is the frequency of the light: ${num(f)} gigahertz.`,
        ],
        sense: "You didn't need any energy, or even h. A clock alone tells you the frequency of the light.",
        proof: () => { const A = solve((a) => over((a * t) / HB) - P / 100, 0, (HB * Math.PI) / 2 / t); return ((2 * A) / H) * 1000; },
      };
    }
    if (kind === 1) {
      const k = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), n = r.pick([1, 3, 5]), x = (n * 90) / k, value = 100 * Math.sin((x * Math.PI) / 180) ** 2;
      if (value < 0.5 || value > 97) return null;
      const story = r.pick(["In a molecule like ammonia, the light hydrogen is replaced by a heavier kind, and the link A becomes", "The wall between two tiny boxes is made a little thicker on a second chip, and the link A becomes", "Two glass fibers are laid a little farther apart, and the link A becomes"]);
      return {
        question: `${story} ${k} times smaller. You start the old one and the new one at the same moment, each completely in its first state. When the old one is certain to be over for the ${n === 1 ? "first" : n === 3 ? "second" : "third"} time, what is the chance, in percent, of finding the new one over?`,
        right: { value, why: `At that moment the angle A t/ħ of the old one is ${n * 90}°. The angle of the new one is ${k} times smaller: ${n * 90}° ÷ ${k} = ${num(x)}°, and sin² of that is ${num(value / 100)}.` },
        wrong: [
          { value: 100 / k, why: `You made the chance ${k} times smaller. It's the angle that gets ${k} times smaller, and the chance is the square of its sine.`, mistake: "grows-on", work: [`100 ÷ ${k} = ${num(100 / k)}`] },
          { value: 100 * Math.sin((2 * x * Math.PI) / 180) ** 2, why: "You took 180° for having gone over. At 180° it's already back.", mistake: "there-and-back", work: [`${2 * n * 90}° ÷ ${k} = ${num(2 * x)}°`, `sin² ${num(2 * x)}° = ${num(Math.sin((2 * x * Math.PI) / 180) ** 2)}`] },
          { value: 100 * Math.abs(Math.sin((x * Math.PI) / 180)), why: "That's the length of the arrow. Now square it.", mistake: "stopped-early", work: [`sin ${num(x)}° = ${num(Math.sin((x * Math.PI) / 180))}`] },
        ],
        typed: { unit: "%", hint: "You don't need a time. What's the angle of the old one when it's over? And what's the angle of the new one at that same moment?" },
        solution: [
          `The old one is certain to be over at 90°, at 270°, and at 450°. Here it's at ${n * 90}°.`,
          `The angle is A t/ħ. With the same time and a link ${k} times smaller, it's ${n * 90}° ÷ ${k} = ${num(x)}°.`,
          `The chance for the new one is sin² ${num(x)}° = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: k === 15 ? "A factor of 15 is just what you get when ammonia is made with heavy hydrogen." : "You never needed a time in seconds. The time is the same for both, so the angles are in the same ratio as the links.",
        proof: () => 100 * over(((n * Math.PI) / 2) / k),
      };
    }
    const E1 = r.int(20, 300), A = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), E2 = E1 + 2 * A, half = H / (4 * A), wantLink = r.chance(0.4), thing = r.pick(["A molecule with two identical sides", "An electron in two equal boxes", "A proton between two equal places"]);
    return wantLink ? {
      question: `${thing} has two levels of definite energy, at ${E1} and at ${E2} millionths of an eV. What energy would each side have if nothing could leak from one to the other?`,
      right: { value: E1 + A, why: `The levels are E₀ − A and E₀ + A, so E₀ is in the middle: (${E1} + ${E2}) ÷ 2 = ${E1 + A}.` },
      wrong: [
        { value: E1, why: "That's the added mixture, which the leak has already lowered. Without the leak, both sides would be higher.", mistake: "one-part", work: [`The lowest level is ${E1}.`] },
        { value: E2 - E1, why: "That's the gap, 2A. It tells you how strong the leak is, not what energy the sides have.", mistake: "stopped-early", work: [`${E2} − ${E1} = ${E2 - E1}`] },
        { value: E1 + 2 * A + A, why: "You added A to the upper level. The leak has already raised it by A, so you need to go down.", mistake: "half-the-gap", work: [`${E2} + ${A} = ${E2 + A}`] },
      ],
      typed: { unit: "millionths of an eV", hint: "One level has moved down by A, and the other up by A. Where were they before?" },
      solution: ["With the leak, the one energy E₀ becomes two: E₀ − A and E₀ + A.", "If you add the two, A cancels, and you get 2E₀.", `So E₀ = (${E1} + ${E2}) ÷ 2 = ${E1 + A} millionths of an eV. And A = ${A}.`],
      sense: "It has to be between the two, because one was pushed down and the other up by the same amount.",
      proof: () => { const beat = firstTop(A, HB); return E2 - H / (4 * beat); },
    } : {
      question: `${thing} has two levels of definite energy, at ${E1} and at ${E2} millionths of an eV. At first it is certain to be on the left. After how many trillionths of a second is it certain to be on the right for the first time? (In these units h = 4,140.)`,
      right: { value: half, why: `The gap is ${E2} − ${E1} = ${2 * A}. Over and back takes 4,140 ÷ ${2 * A} = ${num(2 * half)}, and going over takes half of that.` },
      wrong: [
        { value: 2 * half, why: "By then it's back on the left. Going over takes half as long.", mistake: "there-and-back", work: [`4,140 ÷ ${2 * A} = ${num(2 * half)}`] },
        { value: H / (2 * E2), why: "You used only the upper energy. One hand alone never makes anything go over. What counts is how fast the two hands drift apart.", mistake: "one-part", work: [`4,140 ÷ (2 × ${E2}) = ${num(H / (2 * E2))}`] },
        { value: half / 2, why: "You doubled the gap again. The distance from one level to the other is already 2A.", mistake: "half-the-gap", work: [`4,140 ÷ ${4 * A} ÷ 2 = ${num(half / 2)}`] },
      ],
      typed: { unit: "trillionths of a second", hint: "Two hands turn at the rates E/h. When has one gained half a turn on the other?" },
      solution: ["If it's certain to be on the left, both mixtures are there at once, each with its own hand.", `Their energies differ by ${E2} − ${E1} = ${2 * A}. So one hand gains a full turn in 4,140 ÷ ${2 * A} = ${num(2 * half)} trillionths of a second.`, `After half a turn the difference has changed its sign, and it's certain to be on the right: ${num(half)} trillionths of a second.`],
      sense: "It doesn't matter where the levels are, only how far apart they are.",
      proof: () => firstTop(A, HB),
    };
  },
};

/** Pairs of equal places: what it is, and the two places in words. */
const HOMES = [["the nitrogen of an ammonia molecule", "on top", "below"], ["an electron", "in the left box", "in the right box"], ["a proton", "at the left atom", "at the right atom"], ["the excitation in two equal quantum bits", "in the first bit", "in the second bit"]] as const;

const definite: Idea = {
  id: "definite-energy", name: "States that only turn", concept: true,
  spot: "You see a mixture of two sides, added or subtracted, or a state with a definite energy. You're asked what will be found later, or whether two states are the same.",
  teach: [
    "Take two weights hanging from one slack cord. If you push one, the motion wanders back and forth between them. Now push both together in the same direction. They swing in step, and nothing wanders, however long you watch. Push them in opposite directions, one left and one right, and again nothing wanders. This second way is a little faster.",
    "So there are two special ways of swinging that stay the way they are. Any other start is a mixture of the two, and because one is faster, they get out of step. That's where the wandering comes from.",
    "In ammonia the special ways are the added mixture, C₁ = C₂, with the energy E₀ − A, and the subtracted one, C₂ = −C₁, with E₀ + A. Each of them has only one hand. Both arrows turn together, so their lengths and the angle between them stay the same, and nothing you could measure changes.",
    "“Certain to be on top” isn't one of them. It's an equal mixture of both, which is why it doesn't last, and also why it has no single energy. If you measure its energy, you get E₀ − A or E₀ + A, each with a chance of one half.",
  ],
  see: {
    demo: { plot: "twohands" },
    guess: "The graph shows a chance for something with two energies, and the slider sets how much of the higher energy is mixed in. For which settings will nothing change with time? Guess, then try 50, 20, 100, and 0 percent.",
    saw: "At 50 percent the chance swings all the way between 0 and 1. At 20 percent it still swings, from 0.1 to 0.9. Only at 0 and 100 percent is the line flat, because with just one energy nothing changes.",
  },
  plan: [
    "Look at the lengths of the two arrows, and also at the angle between them.",
    "Split the state: how much of the sum is in it, and how much of the difference?",
    "If only one of them is there, nothing you can measure ever changes. The energy is E₀ − A for the sum and E₀ + A for the difference.",
    "If both are there, the two hands drift apart, and the chances go back and forth.",
    "If somebody looks, start over from what was found.",
  ],
  say: {
    ask: "Two boxes of ammonia both give half and half when you check the sides. Could they still be different?",
    points: ["The arrows are equally long, and that gives half and half", "The angle between the arrows can be different", "The added mixture stays half and half, but arrows a quarter turn apart don't", "Waiting shows the difference, and so does the energy"],
    model: "Yes. Half and half only tells me that both arrows are equally long. If they point the same way, the state has one definite energy, and it stays half and half for good. If they're a quarter turn apart, the molecule is on its way from one side to the other, and a little later it's certain to be there. So I wait a moment and check again, and then I know which box is which. Measuring the energy works too, because the first box always gives the same value, and the second gives one of two.",
  },
  step: "One energy becomes two",
  before: { lesson: "time-and-amplitudes", what: "why a state with one definite energy never changes in a way you could see" },
  make: fromCases({
    1: [
      (r) => {
        const [what, one, two] = r.pick(HOMES), added = r.chance(0.5), wait = r.pick(["a second", "an hour", "a millionth of a second", "a whole day"]);
        return {
          question: `The state of ${what} is the ${added ? "added" : "subtracted"} mixture: ${added ? "C₁ = 0.71 and C₂ = 0.71" : "C₁ = 0.71 and C₂ = −0.71"}. Nothing disturbs it. You wait ${wait} and then check where it is. What do you find?`,
          right: [`${capital(one)} or ${two}, each with a chance of one half`, "This is a state of definite energy. Both arrows turn together, so their lengths never change."],
          wrong: [["It depends on the exact time, because it goes back and forth", "To go back and forth, it would need both mixtures at once. Here it has only one of them.", "always-flips"], ["Something halfway between the two places", "When you look, you find it in one place or the other. One half is the chance for each, not a position.", "hidden-side"]],
          solution: [`Split the state into sum and difference. The ${added ? "difference C₁ − C₂" : "sum C₁ + C₂"} is zero, and since it depends only on itself, it stays zero.`, `That leaves only one hand, with the energy E₀ ${added ? "−" : "+"} A, and both arrows turn with it.`, "The lengths stay 0.71, so the chances stay one half each, no matter how long you wait."],
          sense: "A state like this is called stationary, because nothing you can measure about it ever changes.",
          because: "The flow between the two depends on the imaginary part of C₁* H₁₂ C₂, and for two arrows along the same line that's zero at every moment.",
        };
      },
      (r) => {
        const [what, one, two] = r.pick(HOMES);
        return {
          question: `Which start for ${what} never shows any change later on? (Both places are equal, and there is a link between them.)`,
          right: ["C₁ = 0.71 and C₂ = 0.71", "This is the added mixture, and it has only one hand."],
          wrong: [[`C₁ = 1 and C₂ = 0, certain to be ${one}`, `This contains both mixtures. Their hands drift apart, and later it's certain to be ${two}.`, "one-part"], ["C₁ = 0.71 and C₂ = 0.71 i", "The chances are half and half, but the arrows are a quarter turn apart, so it's on its way over.", "same-chances"], ["None, because it always goes back and forth", "It only does that if both mixtures are there. There are two starts that contain just one.", "always-flips"]],
          solution: ["Look for a start that has only the sum or only the difference in it.", "With C₁ = C₂, the difference is zero and stays zero. That leaves one hand, which turns both arrows together.", "All the other starts given here contain both the sum and the difference."],
          sense: "The other steady start would be 0.71 and −0.71.",
          because: "Put C₁ = C₂ into the two equations of the law. Both arrows change by exactly the same amount, so they stay equal at every later moment.",
        };
      },
      (r) => {
        const E0 = r.int(20, 90) * 10, A = r.int(2, 9) * 5, added = r.chance(0.5), [what] = r.pick(HOMES);
        return {
          question: `For ${what}, each place alone would have the energy ${E0}, and the link is −${A}, both in millionths of an eV. It is in the ${added ? "added" : "subtracted"} mixture. If you measure its energy, what do you get?`,
          right: [`Always ${added ? E0 - A : E0 + A}`, `The ${added ? "added" : "subtracted"} mixture turns with E₀ ${added ? "−" : "+"} A, and that's the only energy it has.`],
          wrong: [[`Always ${E0}, because it's always in one place or the other`, "That would be the energy if nothing could go over. The link changes it.", "hidden-side"], [`${E0 - A} or ${E0 + A}, each half of the time`, "That's what you get if it's certain to be in one place at the start. This mixture is one of the two levels itself.", "same-chances"]],
          solution: ["The sum of the two amplitudes turns with E₀ − A, and the difference with E₀ + A.", `Only the ${added ? "sum" : "difference"} is there, so there's a single energy.`, `That energy is ${E0} ${added ? "−" : "+"} ${A} = ${added ? E0 - A : E0 + A}.`],
          sense: `The other mixture has ${added ? E0 + A : E0 - A}, which is ${2 * A} ${added ? "higher" : "lower"}.`,
          because: "Having a definite energy means turning at one steady rate, and in this state both arrows turn at the same rate.",
        };
      },
      (r) => {
        const [what, one, two] = r.pick(HOMES);
        return {
          question: `The state of ${what} is one of the two mixtures with a definite energy. What changes in it as time goes by?`,
          right: ["Only the common direction of the two arrows, and nobody can see that", "They turn together. Their lengths and the angle between them stay the same, and everything you can measure depends on those."],
          wrong: [["The chances for the two places", "Those depend on the lengths of the arrows, and the lengths stay the same.", "always-flips"], [`Its place: now it's ${one}, and a moment later ${two}`, "It has no hidden place that could change. Until somebody looks, both arrows are there.", "hidden-side"]],
          solution: ["With a definite energy E, both amplitudes turn at the rate E/ħ.", "So their lengths stay the same, and so does the angle between them.", "Chances come from the lengths, and from the angle when arrows are added. So nothing you can measure changes."],
          sense: "It's like a clock with one hand and no dial. It turns, but there's nothing to read it against.",
          because: "If you turn both amplitudes by the same angle, that angle cancels in any chance you work out, because a number always gets multiplied by its conjugate.",
        };
      },
    ],
    2: [
      (r) => {
        const [what, one, two] = r.pick(HOMES), back = r.chance(0.5);
        return {
          question: `Right now the state of ${what} is C₁ = 0.71 and C₂ = ${back ? "−0.71 i" : "0.71 i"}. (State 1 is ${one}, and state 2 is ${two}. The link is −A.) Nothing disturbs it. What happens next?`,
          right: [`The chance of finding it ${back ? one : two} grows until it's certain`, back ? "With −i it's on its way back to state 1. What comes over from state 2 brings i × (−i) = +1, so it adds to C₁." : "Something that started in state 1 has an i in C₂ on its way over. It keeps going until it's certain to be in state 2."],
          wrong: [["It stays half and half for good, because the chances are already equal", "That's true when the two arrows are along the same line. Here they're a quarter turn apart.", "same-chances"], [`The chance of finding it ${back ? two : one} grows until it's certain`, "The sign of the i decides which way it goes. Take one small step of the law and see which arrow grows.", "i-ignored"]],
          solution: ["Take one short step. C₁ gains a small number times i times C₂.", back ? "With C₂ = −0.71 i, you get i × (−i) = +1. So a little is added, and C₁ grows." : "With C₂ = 0.71 i, you get i × i = −1. So a little is taken away, and C₁ shrinks.", `What one loses the other gains, so it goes on until it's certain to be ${back ? one : two}.`],
          sense: "The two chances are the same, but the future is different. The angle between the arrows is part of the state.",
          because: `If it starts out ${back ? two : one}, it passes through exactly this state halfway over${back ? ", apart from a common turning that nobody can see" : ""}, and we know how that goes on.`,
        };
      },
      (r) => {
        const E0 = r.int(20, 90) * 10, A = r.int(2, 9) * 5, [what, one] = r.pick(HOMES);
        return {
          question: `Right now ${what} is certain to be ${one}. If nothing could go over, its energy would be ${E0}. The link is −${A}, all in millionths of an eV. Now somebody measures its energy exactly. What do they get?`,
          right: [`${E0 - A} or ${E0 + A}, each with a chance of one half`, "This state is an equal mixture of the added and the subtracted state, and those are the ones with a definite energy."],
          wrong: [[`${E0}, because it's certain to be in one place`, "That's the average over many tries. But a single exact measurement never gives it, because there's no level there.", "one-part"], [`Always ${E0 - A}, because nature takes the lowest`, "That would only be so if it had already given away the rest of its energy. Right now both hands are there, equally strong.", "one-part"]],
          solution: ["With C₁ = 1 and C₂ = 0, the sum is 1 and the difference is 1. So both hands are there, equally strong.", `The sum goes with ${E0} − ${A} = ${E0 - A}, and the difference with ${E0} + ${A} = ${E0 + A}.`, "So you get each of the two energies with a chance of one half."],
          sense: "Something certain to be in one place doesn't have a definite energy, and something with a definite energy isn't in a definite place.",
          because: "If it had just one energy, nothing about it could change with time. But it does go over, so there has to be more than one.",
        };
      },
      (r) => {
        const [what, one, two] = r.pick(HOMES);
        return {
          question: `The state of ${what} was the added mixture. You look and find it ${one}. You leave it alone, wait a little, and look again. What do you expect?`,
          right: ["That depends on how long you wait, because now it goes back and forth", `Once you've found it, it's certain to be ${one}. That state contains both mixtures, and their hands drift apart.`],
          wrong: [["Half and half, however long you wait, because it's the added mixture", "That was true before you looked. Looking changed the state.", "same-chances"], [`Still ${one}, because that's where it really was`, `It wasn't hidden there. And from there it leaks, so after a while it's certain to be ${two}.`, "hidden-side"]],
          solution: ["Before you looked there was only one hand, and nothing changed.", `You find it ${one}, and right after that C₁ = 1 and C₂ = 0.`, "This state has both the sum and the difference in it. So from now on the chance of having gone over swings as sin²(A t/ħ)."],
          sense: "Looking does something to the state. It turned a steady one into one that moves.",
          because: "Think about its energy. Before you looked it was definite, and afterward two values are possible, so the state can't be the same as before.",
        };
      },
      (r) => {
        const [what, one, two] = r.pick(HOMES), n = r.pick([100, 1000, 10000]);
        return {
          question: `${num(n)} copies of ${what} all start out certain to be ${one}. At the moment when half of them would be found ${two}, somebody says, “${num(n / 2)} have really gone over now, and ${num(n / 2)} haven't moved.” Nobody has looked. If you now wait the same time again and then check, what do you find?`,
          right: [`All ${num(n)} are ${two}, so that person was wrong`, "If half of them had really gone over, those would be on their way back by now. In fact all the copies did the same thing, with both arrows."],
          wrong: [[`Half and half again, so that person was right`, "That's what would happen if each one had been in one place. It isn't what's measured.", "hidden-side"], [`Three quarters of them are found ${two}`, "That would fit if half of the ones that are left went over each time. But the arrows add, so they go over completely.", "chances-added"]],
          solution: ["At half and half, the angle A t/ħ is 45°. After the same time again it's 90°.", `Then sin² 90° = 1, so every one of them is found ${two}.`, "If half of them really had gone over, each part would have started over from there. That would give half and half at the end, and nobody finds that."],
          sense: "Half and half isn't a report about hidden places. It tells you the size of two arrows that are both there.",
          because: "With hidden places, the chance at the end would be ½ × ½ + ½ × ½ = ½, and the measurement gives 1.",
        };
      },
      (r) => {
        const [what, one] = r.pick(HOMES.slice(0, 3)), thing = r.pick(["the wall between the two places is made very thick", "the hill between the two places is made very high"]);
        return {
          question: `Think of ${what}. Suppose that ${thing}, so the link A is practically zero. What can you say about the state “certain to be ${one}” now?`,
          right: ["It's practically a state of definite energy now, and it stays", "The two mixtures now have the same energy, so their hands never drift apart."],
          wrong: [["It goes back and forth as before", "The link is what carries it over. The smaller the link, the longer it takes, and with no link it takes forever.", "always-flips"], ["After a while it's half and half, because the two places are equal", "The places are equal, so the table treats both alike. But the list doesn't. It starts out in one of them, and without a link nothing in the law ever changes that.", "state-and-law"]],
          solution: ["The two levels are E₀ − A and E₀ + A. With A = 0 they're the same.", "So both hands turn at the same rate, and nothing drifts apart.", "The time to go over is h/(4A), and that becomes longer than anybody can wait."],
          sense: "Phosphine, a relative of ammonia, is like this. Its two sides can be treated as separate for good.",
          because: "The only term in the law that could change a zero amplitude for the other place is the link, and it's gone.",
        };
      },
    ],
    3: [
      (r) => {
        const [x, y] = r.pick([[0.8, 0.6], [0.96, 0.28], [0.6, 0.8], [0.28, 0.96]] as const), [what, one] = r.pick(HOMES), now = Math.round(10000 * x * x) / 100;
        return {
          question: `Right now the state of ${what} is C₁ = ${x} and C₂ = ${y}. Both arrows point the same way, but they aren't equally long. What will the chance of finding it ${one} do?`,
          right: [`It swings between ${num(now)} and ${num(100 - now, 4)} percent, again and again`, `The sum is ${num(x + y)} and the difference is ${num(x - y)}. Both are there, but they aren't equally strong, so it swings, but not all the way.`],
          wrong: [[`It stays at ${num(now)} percent, because the arrows point the same way`, "Arrows that point the same way only stay put if they're equal. Here the difference isn't zero, so there's a second hand that turns at another rate.", "one-part"], ["It swings between 0 and 100 percent, again and again", "It only gets that far if the sum and the difference are equally strong, as when it's certain to be in one place at the start.", "always-flips"]],
          solution: [`The sum is ${x} + ${y} = ${num(x + y)}, and the difference is ${x} − ${y} = ${num(x - y)}. Neither is zero, so two hands turn at different rates.`, "Add the sum and the difference and take half, and you have C₁. Subtract them and take half, and you have C₂.", `When the difference has turned half a turn against the sum, its sign has flipped. Then C₁ and C₂ have traded places, and the chance is ${num(100 - now, 4)} percent.`, "After a full turn everything is back as it was."],
          sense: "It's a milder version of the flipping. The more alike the two arrows are, the less there is to see.",
          because: `Think about the energies. This state has the added mixture with a chance of ${num(50 * (x + y) ** 2)} percent and the subtracted one with ${num(50 * (x - y) ** 2)}. With two energies the state has to change, but the weak part can only move it a little.`,
        };
      },
      (r) => {
        const [what, one, two] = r.pick(HOMES), t = r.pick(["after a quarter of a round", `when it's certain to be ${two}`, "after three full rounds"]);
        return {
          question: `At the start, ${what} is certain to be ${one}. Then it goes over and back, again and again. Now ask a different question: what is the chance of finding it in the added mixture ${t}?`,
          right: ["One half, at this and at every other moment", "The added mixture is a state of definite energy. Its amplitude only turns, so its length never changes."],
          wrong: [["It goes back and forth between 0 and 1, just as the place does", "The place goes back and forth because two hands add up there. The added mixture has one hand all to itself.", "always-flips"], ["It's 1 at the moments when the places are half and half", "Half and half on the way over means that the arrows are a quarter turn apart. That isn't the added mixture.", "same-chances"]],
          solution: ["Use the two mixtures as base states. For them the table has no links at all, only the energies E₀ − A and E₀ + A.", "So neither one feeds the other. Each amplitude only turns, and keeps its length.", "At the start each one has a chance of one half, so it stays that way."],
          sense: "That's conservation of energy: the chances for the two energies never change as long as nothing disturbs the system.",
          because: "Check it at the far end of the trip. With C₁ = 0 and C₂ = i, the sum is i, and that's exactly as long as the sum at the start, which was 1.",
        };
      },
      (r) => {
        const [a, b] = r.shuffle(PEOPLE).slice(0, 2), [what] = r.pick(HOMES);
        return {
          question: `${a} writes the links for ${what} as −A. ${b} writes +A for the very same thing, and draws the arrow of state 2 the opposite way. So for ${b}, the lower level is the subtracted mixture. Who is right?`,
          right: ["Both. They predict the same energies and the same chances", `Where ${a} writes C₂, ${b} writes −C₂. So what one calls added the other calls subtracted, and it's the same state.`],
          wrong: [[`Only ${a}, because the added mixture must have the lower energy`, "Which mixture is called added depends on how you draw the arrow of state 2. The lower energy is E₀ − A for both.", "state-and-law"], ["Nobody can say until the sign of the link has been measured", "No measurement can show this sign. It depends on how you draw the arrow of state 2, not on the thing itself.", "state-and-law"]],
          solution: [`Replace C₂ with −C₂ in both equations of the law. Then −A turns into +A, and nothing else changes.`, "The lengths of the arrows stay the same, and so do all the chances.", "The two levels are E₀ − A and E₀ + A either way. Only the names of the mixtures trade places."],
          sense: "It's like choosing which end of a street to call the beginning.",
          because: "No measurement can show the direction of a single arrow, so none can favor one of the two ways of drawing it.",
        };
      },
      (r) => {
        const [what, f] = r.pick([["ammonia", 24], ["ammonia with heavy hydrogen", 1.6], ["a relative of ammonia with a higher hill", 6], ["a relative of ammonia with a lower hill", 40]] as const);
        return {
          question: `Two cold gases both consist of ${what}. In gas P all the molecules are in the added mixture, and in gas Q all of them are in the subtracted one. How can you tell the gases apart?`,
          right: [`Send in microwaves with the frequency 2A/h, here ${f} gigahertz: P absorbs energy, and Q gives energy off`, "Their energies differ by 2A. The lower one can only absorb this photon, and the upper one can give it off."],
          wrong: [[`Check many of them: more of the molecules in P have the nitrogen on top, and more in Q have it below`, "In both gases it's half and half. The sign between the arrows doesn't change their lengths.", "same-chances"], ["You can't, because in both gases it's half and half", "The sides are half and half in both. But the energies are different, and energies can be measured.", "same-chances"]],
          solution: ["Compare the lengths: 0.71 and 0.71 in both. So checking the sides tells you nothing.", "Compare the energies: E₀ − A for P and E₀ + A for Q. They differ by 2A.", `A photon with h f = 2A, here at ${f} gigahertz, lifts a molecule of P up. The same wave brings a molecule of Q down, and that makes the wave stronger.`],
          sense: "The next lesson builds an amplifier and a clock from exactly this difference.",
          because: "A second test agrees. In an electric field that's stronger at one end, the two gases get pushed toward opposite ends, and that can only happen if they're in different states.",
        };
      },
      (r) => {
        const [what, one] = r.pick(HOMES);
        return {
          question: `Someone wants to get ${what} from “certain to be ${one}” into the added mixture, and just waits until the chances are half and half. Why doesn't this work, and what's missing?`,
          right: ["By then the arrows are a quarter turn apart, and one of them still has to turn back", "Waiting alone gives 0.71 and 0.71 i. If you change the energy of one place for a short time, its arrow turns at a different rate, and that can fix the angle."],
          wrong: [["It does work, because half and half is the added mixture", "The added mixture needs equal lengths and the same direction. Here the directions are different.", "same-chances"], ["You have to wait for the other half and half, on the way back", "There the arrows are 0.71 and −0.71 i, apart from a common turning. That's a quarter turn again, just the other way around.", "same-chances"]],
          solution: ["From C₁ = 1, the law gives cos x and i sin x. At x = 45° these are 0.71 and 0.71 i.", "In the added mixture they'd be 0.71 and 0.71. The lengths match, but the angle doesn't.", "So one arrow has to turn by a quarter turn against the other. You can do that by raising or lowering the energy of one place for a short time, because a hand turns at the rate E/ħ."],
          sense: "Quantum computers do this all the time, with one pulse that changes the chances and another that turns an arrow.",
          because: "The chances for the two energies can't change while it's left alone. At the start they were half and half, and in the added mixture one of them has to be zero.",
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
        "There are two ways to get from the atom's state to χ, one through state 1 and one through state 2.",
        "Along each way two things happen one after the other, so we multiply the amplitudes. By way of 1: 0.8 × 0.6 = 0.48.",
        "By way of 2: 0.6 × 0.8 = 0.48.",
        "Nothing records which way it went, so the two arrows add: 0.48 + 0.48 = 0.96.",
        "Only now do we square: 0.96² = 0.92.",
      ],
      sense: "The lists 0.6, 0.8 and 0.8, 0.6 are nearly alike, so we'd expect a chance close to 1.",
      typed: [
        { value: 0.96, why: "That's the amplitude. The chance is its square.", mistake: "stopped-early", work: ["0.48 + 0.48 = 0.96"] },
        { value: 0.4608, why: "You squared each way and added the two chances. That would only be right if something recorded whether it went through 1 or 2.", mistake: "chances-added", work: ["0.48² + 0.48² = 0.46"] },
        { value: 0.2304, why: "You followed only one of the two ways. The other one leads to χ too.", mistake: "one-part", work: ["0.8 × 0.6 = 0.48", "0.48² = 0.23"] },
      ],
    },
    // Through two devices in a row. What is the chance, in percent, that it comes out in state 1?
    ev5z4n: {
      idea: "devices", level: 2,
      solution: [
        "It starts in 1 and has to end in 1. In between it can be in 1 or in 2, so there are two ways.",
        "Stay and stay: 0.6 × 0.6 = 0.36.",
        "Over and back: 0.8 i × 0.8 i = 0.64 × (−1) = −0.64, because i × i = −1.",
        "Nothing records which way it went, so the arrows add: 0.36 − 0.64 = −0.28.",
        "Square it: 0.078, or about 8 percent. Squaring removes the minus sign, as it has to for a chance.",
      ],
      sense: "The amplitude for coming out in state 2 is 0.6 × 0.8 i + 0.8 i × 0.6 = 0.96 i, and the square of its length is 92 percent. Together they make 100.",
      typed: [
        { value: 53.92, why: "You added the chances of the two ways. That's what you'd get if somebody checked in the middle, and nobody does.", mistake: "chances-added", work: ["0.36² + 0.64² = 0.13 + 0.41 = 0.54"] },
        { value: 100, why: "You took i × i as +1. It's −1, so the way over and back cancels part of the other one.", mistake: "i-ignored", work: ["0.36 + 0.64 = 1"] },
        { value: 12.96, why: "You followed only stay and stay. It can also go over and come back.", mistake: "one-part", work: ["0.6 × 0.6 = 0.36", "0.36² = 0.13"] },
        { value: 28, why: "That's the length of the amplitude. Square it to get the chance.", mistake: "stopped-early", work: ["0.36 − 0.64 = −0.28"] },
      ],
    },
    // Someone says: you must first list the states of all the quarks.
    "1gxicqp": {
      idea: "pick-states", level: 1,
      solution: [
        "Ask what can change in this question. It's only which side the nitrogen is on.",
        "Changing anything about the quarks takes hundreds of millions of electronvolts. The flipping involves about 0.0001.",
        "So the quarks stay in one state the whole time. They turn both arrows by the same angle and change no chance.",
        "Two base states are enough: nitrogen on one side, and nitrogen on the other.",
      ],
      sense: "With two states and one number for the link, the lesson finds that ammonia has two levels close together and absorbs microwaves of one frequency. That's exactly what's measured.",
      options: [{ mistake: "everything-needed", work: ["The nuclei are made of quarks, so I need them all."] }, null, { mistake: "state-and-law", work: ["Nature needs no list, so we don't need one either."] }],
    },
    // What does the Hamiltonian tell you?
    ff399i: {
      idea: "law-of-change", level: 1,
      solution: [
        "Look at the law: iħ dC₁/dt = H₁₁ C₁ + H₁₂ C₂.",
        "The left side is about how C₁ changes. The right side has the amplitudes as they are now, each multiplied by an H.",
        "So the H's tell you how much each state feeds into the change of every other one, and of itself.",
        "The state right now is in the C's, not in the H's. And for what somebody will find, the squares of the C's only give you chances.",
      ],
      sense: "Two ammonia molecules in different states have the same H, so H can't tell you where the nitrogen is.",
      options: [{ mistake: "state-and-law", work: ["The Hamiltonian describes the particle, so it says where it is."] }, null, { mistake: "state-and-law", work: ["If I know the law exactly, I know what will be found."] }],
    },
    // H₁₂ = 2 + 3i. What must H₂₁ be?
    jup49e: {
      idea: "no-leak", level: 1,
      solution: [
        "Whatever leaves one state has to arrive in the other, for all possible amplitudes.",
        "State 1 gains through the imaginary part of C₁* H₁₂ C₂, and state 2 through the imaginary part of C₂* H₂₁ C₁. The two have to be opposite.",
        "They're opposite if one product is the conjugate of the other. So H₂₁ is the conjugate of H₁₂.",
        "Keep the 2 and change the sign of the part with the i: H₂₁ = 2 − 3i.",
      ],
      sense: "Both have the length √(4 + 9) = 3.6, so the link is equally strong in both directions.",
      options: [{ mistake: "swapped", work: ["The link is the same both ways: 2 + 3i."] }, { mistake: "arrows-balanced", work: ["What one gains the other loses: −(2 + 3i)."] }, null],
    },
    // The chance to find the nitrogen below when A t/ħ is 0.5.
    "3z955t": {
      idea: "flipping", level: 1,
      solution: [
        "The chance of having gone over is sin²(A t/ħ), and we're given the angle: 0.5 radians, which is 28.6°.",
        "Its sine is 0.479. (Set the calculator to radians.)",
        "Squared: 0.479² = 0.23, so 23 percent.",
      ],
      sense: "It has all gone over at 90°. At a third of that angle about a quarter has gone over, because sin² 30° = 0.25.",
      typed: [
        { value: 47.94, why: "That's the sine itself, the length of the arrow. The chance is its square.", mistake: "stopped-early", work: ["sin 0.5 = 0.479"] },
        { value: 25, why: "You used the square of the angle. That only works for very small angles, and here the growth is already slowing down.", mistake: "grows-on", work: ["0.5² = 0.25"] },
        { value: 77.02, why: "That's cos², the chance that the nitrogen is still on top.", mistake: "stopped-early", work: ["cos² 0.5 = 0.77"] },
        { value: 0.0076, why: "Your calculator took 0.5 as degrees. It's 0.5 radians, which is 28.6°.", mistake: "lost-unit", work: ["sin 0.5° = 0.00873", "Squared, in percent: 0.0076"] },
      ],
    },
    // Ammonia goes over and back 24 billion times a second. When is it surely below for the first time?
    "1uyh5ml": {
      idea: "gap-rhythm", level: 1,
      solution: [
        "24 billion rounds fit into one second, so one round, over and back, takes 1 ÷ 24 billionths of a second.",
        "A billionth is 1,000 trillionths, so that's 1,000 ÷ 24 = 41.7 trillionths of a second.",
        "The chance sin² is 1 in the middle of the round, so going over takes half of it: 20.8 trillionths of a second.",
      ],
      sense: "That's a very short time. Light travels only about 6 millimeters in it.",
      typed: [
        { value: 41.67, why: "By then it has gone over and come back. Going over takes half of that.", mistake: "there-and-back", work: ["1,000 ÷ 24 = 41.7"] },
        { value: 10.42, why: "You halved it twice. The 24 billion already count over and back as one, so you only need to halve once.", mistake: "there-and-back", work: ["1,000 ÷ 24 ÷ 4 = 10.4"] },
        { value: 0.02083, why: "That's in billionths of a second. In trillionths it's 1,000 times as many.", mistake: "lost-unit", work: ["1 ÷ 24 ÷ 2 = 0.0208"] },
        { value: 12, why: "You halved the number of rounds per second. That isn't a time yet. The time is 1 divided by it.", mistake: "upside-down", work: ["24 ÷ 2 = 12"] },
      ],
    },
    // Which states of ammonia have a definite energy?
    hv7w3n: {
      idea: "definite-energy", level: 1,
      solution: [
        "A state has a definite energy when all it does is turn like a single clock hand.",
        "The law says that the sum C₁ + C₂ depends only on itself, with E₀ − A, and the difference C₁ − C₂ depends only on itself, with E₀ + A.",
        "So the states with a definite energy are the ones where only the sum or only the difference is there.",
        "These are the equal mixtures: C₁ = C₂, and C₂ = −C₁.",
      ],
      sense: "In both of them the chance for each side is one half and stays that way. Nothing you could see changes, just as it should be for a definite energy.",
      options: [{ mistake: "hidden-side", work: ["The nitrogen is always on one side, so those are its two real states."] }, { mistake: "always-flips", work: ["It flips all the time, so nothing about it is definite."] }, null],
    },
    // Ammonia in the added mixture. You wait and check the side.
    "5pkqhz": {
      idea: "definite-energy", level: 1,
      solution: [
        "In the added mixture C₁ = C₂. So the difference C₁ − C₂ is zero.",
        "The difference depends only on itself, so it stays zero for good.",
        "Only the sum is left, a single hand that turns. Both arrows turn with it and keep their length.",
        "So the chances stay one half and one half, however long you wait.",
      ],
      sense: "Put C₁ = C₂ into the law, and the two equations become the same. So the two arrows can't become different.",
      options: [null, { mistake: "always-flips", work: ["Ammonia flips from top to bottom, so it depends on the time."] }, { mistake: "hidden-side", work: ["Half and half means halfway between top and bottom."] }],
    },
    // Start on top and wait until A t/ħ is 45°. Is this the added mixture?
    "1xkt14i": {
      idea: "definite-energy", level: 2,
      solution: [
        "From C₁ = 1, the law gives cos x and i sin x. At 45° that's 0.71 and 0.71 i.",
        "The added mixture is 0.71 and 0.71. The lengths agree, but here the second arrow is a quarter turn away.",
        "Does that matter? Keep waiting and see. The added mixture stays half and half, but this one goes on to 90°, where the nitrogen is certain to be below.",
        "So they are different states.",
      ],
      sense: "Split it into sum and difference. Here both are there, equally long, but in the added mixture the difference is zero.",
      options: [{ mistake: "same-chances", work: ["½ and ½ here, ½ and ½ there, so they're the same."] }, null, { mistake: "hidden-side", work: ["It's already on one side. Half and half only means that I don't know which."] }],
    },
  },
};
