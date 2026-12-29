/** What the coach knows about the lesson on operators. README.md in the folder above says how such a file is made. */
import { fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, G_EARTH as g, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "average-is-a-reading", habit: "names", name: "Took the average for a reading",
    thinking: "An average comes out of a calculation as one neat number, so it feels like the thing that a meter shows. When you measure the length of a table ten times, all the readings do lie close around it.",
    why: [
      "Throw a die. The average is 3.5, and no die has ever shown it. Each throw gives 1, 2, 3, 4, 5 or 6.",
      "Atoms do the same. If half of them show 2 eV and half 6 eV, the average is 4 eV, and there is not one atom with 4 eV among them. You see it in the light of a glowing gas: a few sharp colors that belong to steps between real levels, and darkness where the averages would be.",
    ],
    fix: "Keep two things apart: the numbers that one reading can show, and the average of many readings. The average may lie where no reading ever falls.",
    always: "One reading gives a special number. Only a crowd has an average.",
  },
  {
    id: "amplitude-as-chance", habit: "adding", name: "Used the amplitude as a chance",
    thinking: "The amplitudes are the numbers that stand in the state, so you weighed with them. A larger amplitude does mean a larger chance, so the idea points the right way.",
    why: [
      "Add up the numbers 0.6 and 0.8. You get 1.4, and chances can never add up to more than 1. Square them first, and they do what chances must: 0.36 + 0.64 = 1.",
      "An amplitude can also be −0.8 or 0.8i. Nobody finds an atom in minus 80 cases out of a hundred. Only the square of its length is always a number from 0 to 1.",
    ],
    fix: "Square the length of every amplitude before you count or weigh anything with it.",
    always: "Square first, then weigh. The squares must add up to 1.",
  },
  {
    id: "wrong-place", habit: "reading", name: "Took a number from the wrong place",
    thinking: "Two things that look alike stood side by side, such as two places in a table, two chances, or the top and the bottom of a fraction. You put the right kinds of numbers together, but one of them came from the place next door.",
    why: [
      "Read the two small numbers as a trip from right to left. A₁₂ goes from 2 to 1. So it multiplies C₂, where the trip starts, and what it gives belongs to D₁, where the trip ends.",
      "Test it with the simplest state of all, C₁ = 1 and C₂ = 0. Nothing is in state 2, so A₁₂ and A₂₂ can have no say in the result. If in your way they do, two numbers have changed places.",
    ],
    fix: "For the new amplitude 1 walk along the first line of the table. Multiply each number there by the old amplitude that has the same last small number.",
    always: "Last small number: where from. First small number: where to.",
  },
  {
    id: "one-term-only", habit: "part", name: "Left out a part of the sum",
    thinking: "You worked with the part that stands out, such as the numbers on the diagonal, the first of two terms, or the levels without their chances. What you did with it is right. The rest is easy to miss, because it stands off to the side.",
    why: [
      "Take the verb that swaps two states. On its diagonal stand two zeros. If only the diagonal counted, nothing at all would be left of any state. And yet this verb turns a whole molecule around, and loses nothing.",
      "In a sandwich with two states there are four products: from 1 to 1, from 2 to 2, from 1 to 2 and from 2 to 1. Drop the last two, and ammonia with two equal amplitudes would have the energy 5 instead of 3. What crosses over is what holds molecules together.",
    ],
    fix: "Count the products before you add. With two states there are two for each new amplitude, and four in a sandwich.",
    always: "Two states: two products in a line, four in a sandwich.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a star or a minus sign",
    thinking: "You had the right numbers. On the way one small mark went missing: a minus, a star, or the minus that comes out of i times i. It happens easily, because without the mark the line looks just as sensible.",
    why: [
      "Take the amplitude 0.8i. Multiply it by itself, and you get −0.64, a chance below zero. That cannot be. With the star it is (−0.8i) × 0.8i = 0.64.",
      "A minus between two amplitudes is no decoration either. The ammonia state with 1 and 1 lies at the energy 3, and the one with 1 and −1 at 7. The sizes are the same. One sign makes the difference between the lowest level and the highest.",
    ],
    fix: "Write every sign and every star into the line first, and only then multiply the numbers.",
    always: "The left side of a sandwich wears the stars, and i × i is −1.",
  },
  {
    id: "falls-in-time", habit: "cause", name: "Told it as a fall in time",
    thinking: "Things around you run down. A ball rolls to the bottom and stays there, and atoms that are left alone do give off light and end in their lowest level. So that seems to be the reason why the lowest state is special.",
    why: [
      "There is no clock anywhere in the argument. It compares states, as you compare heights on a map. The lowest point of a valley is its lowest point whether or not a ball ever rolls there.",
      "And a fall needs somebody who takes the energy. Left to itself, a mixture of two levels keeps the same chances for ever, since each arrow only turns. Its average energy does not sink at all.",
    ],
    fix: "Ask what happens to the average when you change the state a little, not what happens to the atom later.",
    always: "Lowest is a place on the map, not the end of a trip.",
  },
  {
    id: "way-down", habit: "direction", name: "Lost which way is down",
    thinking: "With energies below zero it is easy to lose which way is down. The number −79 looks like more than −77.5, and zero looks like the least that anything can have.",
    why: [
      "Think of a thermometer in winter. −20 degrees is colder than −10, though 20 is the larger number, and 0 is not the coldest there is.",
      "The energy of an electron in an atom is counted from far away, where the electron is free. That is zero, and bound means below it: −13.6 eV is deep down, −3.4 eV is nearer to the edge. An average of levels can never be deeper than the deepest of them. So every guess lies at the truth or above it.",
    ],
    fix: "Draw the energies as marks on a ladder, with zero where the electron is free. Then read up and down off the drawing.",
    always: "Draw the ladder. Guesses stand above the lowest rung or on it.",
  },
  {
    id: "cancel-means-none", habit: "direction", name: "Took zero average for nothing there",
    thinking: "The average is zero, and zero usually means that there is nothing. For things that cannot be negative, such as weights or prices, that is right.",
    why: [
      "Walk ten steps to the left and ten to the right. On the average you went nowhere, and your legs know that you walked all the same.",
      "Momentum has a direction, so left and right cancel. Its square has none: (−5)² is 25, just like 5². So the average of P² is far from zero for a wave in a box, and with it the energy of motion.",
    ],
    fix: "Ask whether the quantity can be plus and minus. If it can, look at the average of its square before you say that nothing is there.",
    always: "A zero average may mean that things cancel. Look at the squares too.",
  },
  {
    id: "nothing-exact", habit: "limits", name: "Read the uncertainty rule too widely",
    thinking: "Uncertainty is the best-known word of quantum mechanics, and it is usually told without its condition. So it sounds as if everything were blurred, or as if an operator that does something strange could not be measured.",
    why: [
      "The rule speaks of pairs, and only of certain pairs. The lowest energy of hydrogen is −13.6 eV for every atom and at any time. Levels of atoms are so exact that the best clocks are built on them.",
      "The clash is between a place and the momentum along the same line. The place along x and the momentum along y have nothing to do with each other. When you step along y to find a slope, x does not change at all.",
    ],
    fix: "Ask which two operators are meant, and whether their order makes a difference. If it makes none, both can be known.",
    always: "Only pairs whose order matters are uncertain. Name the pair first.",
  },
  {
    id: "verbs-as-numbers", habit: "limits", name: "Treated verbs like numbers",
    thinking: "3 × 5 is 5 × 3, and you have used that since your first years at school. So two operators side by side look like a product in which the order is only a matter of writing.",
    why: [
      "Take the two verbs “add 1” and “double”, and start with 5. First add, then double: 12. First double, then add: 11. Each verb is harmless, and still the order counts.",
      "With a slope it is the same. Take the wave ψ = x. First times x and then the slope: x² has the slope 2x. First the slope and then times x: 1 × x = x. The two differ by x, and that is ψ itself.",
    ],
    fix: "Let the verbs work one after the other, from right to left, on something definite. When a slope meets a product, both factors change.",
    always: "The verb on the right works first. A product has two slopes.",
  },
  {
    id: "small-ball", habit: "picture", name: "Pictured a little ball or stick",
    thinking: "You pictured something that you could hold: a ball that runs along a path, or an arrow like a stick that can lie along a line. For everything large that picture is right, so it comes by itself.",
    why: [
      "An electron that ran around the nucleus like a moon would give off light all the time and spiral in within about a hundredth of a billionth of a second. Atoms have been here for billions of years. The cloud of a definite energy stands still, and no average in it goes around.",
      "The arrow of angular momentum is no stick either. If it lay exactly along an axis, its parts along the two other lines would both be exactly zero, and then all three would be known at once. That is why it is always a bit longer than its largest part: for l = 2 it is 2.45 long, not 2.",
    ],
    fix: "Leave the picture and ask what is measured: a chance, an average, or a length worked out from its square.",
    always: "Ask what the average does. The ball and the stick may go.",
  },
  {
    id: "big-things-exempt", habit: "limits", name: "Thought large things are exempt",
    thinking: "Nobody has ever seen a baseball in two places, so it seems that large things follow other laws, and that the strange rules are switched off for them.",
    why: [
      "Where would the border be? One atom follows the rules, and so do ten. Molecules of 2,000 atoms have been sent through gratings and made stripes. Nobody has found a border.",
      "What changes is the size of ħ next to everything else. For a thrown ball, place times momentum is about 1 in standard units, and ħ is 10⁻³⁴. The rule X P − P X = iħ holds for the ball as well. It is only far too small to notice.",
    ],
    fix: "Keep the rule and compare sizes: ħ on one side, place times momentum on the other, or the width of the packet and the width of the hill.",
    always: "The rule holds for all. Ask how small ħ is beside it.",
  },
  {
    id: "middle-for-all", habit: "part", name: "Let the middle speak for all",
    thinking: "The middle is where the thing seems to be, so you asked only there. For a stone that is right, because every piece of it feels the same push.",
    why: [
      "Think of a long ship that lies across two currents. What the water does at its middle tells you little about the bow and the stern. The ship feels the average of all of it.",
      "Now with numbers. Half of a packet is at 1 and half at 3, and the push is the square of the place. The pushes are 1 and 9, and their average is 5. At the middle, at 2, the push is 4.",
    ],
    fix: "Find the value at each piece first. Then weigh the values with the chances, and add.",
    always: "First the push on every piece, then the average.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other, and no square anywhere. That holds for prices and for so much else that it is the first thing one tries.",
    why: [
      "Bend a strip of paper into an arch, and draw it again twice as wide and just as high. Everywhere the slope is half as steep, and it needs twice the way to change. So the bend is a quarter, not a half. That is why squeezing a wave to half its width costs four times the energy of motion.",
      "Falling is of the same kind. In twice the time a stone falls four times as far, because it falls longer and is also faster.",
    ],
    fix: "Find the power before you scale. Ask how the thing changes when you double one number: twice, four times, or half.",
    always: "Double one number and ask: twice, four times, or half?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is true, and you need it on the way. It took some work to find, so it feels like the end of the road.",
    why: [
      "When the verb has done its work, you hold a list and not yet an average. Ammonia in the lesson had the list 1.4 and 2.8. Only when each number met its partner in the state did the average come out, and it was 3.08.",
      "With squares it is the same. For l = 2 the number l(l + 1) is 6. But an arrow 6 long would have parts up to nearly 6 along an axis, and the largest ever found is 2. So 6 must be the square, and the length is its root.",
    ],
    fix: "Before you answer, say in words what your number is: a square, a chance, a list, an average, or a factor.",
    always: "Say what your number is. Then read the question once more.",
  },
  {
    id: "one-case-for-all", habit: "part", name: "Took one case for the whole",
    thinking: "The case that you know best stood in for all of them: the best of your tries, the best-known example, or the state that you had just worked out. That is how people learn, so it comes naturally.",
    why: [
      "The tallest person in your street tells you that the tallest person in the country is at least that tall. It does not tell you that the two are the same person. The best guess and the true level stand to each other in the same way.",
      "And examples are not the rule. The energy may change places with H, that is true. In an atom the angular momentum may as well, and in empty space the momentum.",
    ],
    fix: "Ask what the case really shows: that something is possible, or a limit, and not that there is nothing else.",
    always: "Ask what else would fit just as well.",
  },
];

type C = readonly [number, number];
type Pair = readonly [number, number];
type Table = readonly [Pair, Pair];
const times = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const star = ([a, b]: C): C => [a, -b];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
/** What a table of ordinary or complex numbers makes of a list. */
const act = (t: readonly (readonly C[])[], s: readonly C[]): C[] => t.map((line) => line.reduce<C>((sum, a, k) => add(sum, times(a, s[k])), [0, 0]));
/** The sandwich: the starred list times the list that the table makes. */
const sandwich = (t: readonly (readonly C[])[], s: readonly C[]): C => act(t, s).reduce<C>((sum, d, k) => add(sum, times(star(s[k]), d)), [0, 0]);
const real = (t: Table): C[][] => t.map((line) => line.map((a): C => [a, 0]));

/** 2 + 3i, −i or 4, as the lessons write them. */
const cx = ([a, b]: C): string => {
  if (b === 0) return num(a);
  const tail = `${Math.abs(b) === 1 ? "" : num(Math.abs(b))}i`;
  return a === 0 ? `${b < 0 ? "−" : ""}${tail}` : `${num(a)} ${b < 0 ? "−" : "+"} ${tail}`;
};
/** A number below zero gets brackets in the middle of a product. */
const inside = (n: number): string => (n < 0 ? `(${num(n)})` : num(n));
/** "2 × 0.6 − 1 × (−0.8)" */
const products = (terms: readonly Pair[]): string => terms.map(([a, c], i) => (i === 0 ? `${num(a)} × ${inside(c)}` : `${a < 0 ? "−" : "+"} ${num(Math.abs(a))} × ${inside(c)}`)).join(" ");
const sum = (...n: number[]): string => n.map((x, i) => (i === 0 ? num(x, 4) : plus(x, 4))).join(" ");
const table = (t: Table, name = "A"): string => `${name}₁₁ = ${num(t[0][0])}, ${name}₁₂ = ${num(t[0][1])}, ${name}₂₁ = ${num(t[1][0])}, ${name}₂₂ = ${num(t[1][1])}`;
/** Takes away what the computer leaves behind when numbers cancel, such as 4 × 10⁻¹⁶ for zero. */
const tidy = (n: number): number => Math.round(n * 1e9) / 1e9;
/** One line of a table at work. */
const line = (t: Table, i: number, s: Pair): number => tidy(t[i][0] * s[0] + t[i][1] * s[1]);
/** Draws again when a likely slip lands so near the right number that it would be taken for right. */
const fair = (idea: Idea): Idea => ({
  ...idea,
  make: (r, level) => {
    const made = idea.make(r, level), key = made?.right.value;
    if (!made?.typed || typeof key !== "number") return made;
    return made.wrong.some(({ value }) => { const off = Math.abs(Number(value) - key) / Math.abs(key); return off > 1e-9 && off < 0.032; }) ? null : made;
  },
});
const low = ["₁", "₂", "₃"];

/** What a thing with two base states can be. The photon stands last: it has no energy table. */
const HOMES = [
  ["An ammonia molecule", "nitrogen above", "nitrogen below"], ["An electron shared by two atoms", "at the left atom", "at the right atom"],
  ["The spin of an electron", "up", "down"], ["An electron in a trap with two dips", "in the left dip", "in the right dip"], ["A photon", "polarized upright", "polarized level"],
] as const;
/** Pairs of amplitudes whose squares add up to 1. */
const LISTS: readonly Pair[] = [[0.6, 0.8], [0.8, 0.6], [0.6, -0.8], [0.8, -0.6], [0.28, 0.96], [0.96, 0.28], [0.96, -0.28], [0.28, -0.96]];
/** Whole numbers for a special state; the other special state is q, −p. */
const SPECIAL: readonly Pair[] = [[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, -1], [1, -2], [2, -1]];
/** A question with two special states: p, q with the number m, and q, −p with the number n. */
const question = ([p, q]: Pair, n: number, d: number): Table => [[n + d * p * p, d * p * q], [d * p * q, n + d * q * q]];
const pair = (s: Pair): string => `${num(s[0])} and ${num(s[1])}`;
const grown = (f: number): string => (f === 1 ? "has stayed as it was" : f === -1 ? "has only turned its sign" : f === 0 ? "has become zero" : `is now ${num(f)} times what it was`);

const ideas: Idea[] = [
  {
    id: "table", name: "A verb as a table",
    spot: "A table of numbers with two small numbers each, and a list of amplitudes. You are asked for the new list, or for the state that comes back unchanged except for a factor.",
    teach: [
      "Think of a strange money changer. For each euro that you put in, the machine pays out 2 euros and 1 dollar. For each dollar it pays out 1 euro and nothing else. Now put in 6 euros and 8 dollars. How many euros come out? The 6 euros bring 6 × 2 = 12, and the 8 dollars bring 8 × 1 = 8. Together that is 20 euros.",
      "The four rates of the machine are the table. A₁₁ = 2 is euros for a euro. A₁₂ = 1 is euros for a dollar: read it from right to left, from 2, to 1. So for the euros that come out you need the first line, and each rate meets what you put in of its own kind. An operator does the same with amplitudes, only that these may also be below zero or have an i.",
      "Is there a mix of money that comes out in the same proportion as it went in, only more or less of it? Put in 1 and 1, and see whether both have grown by the same factor. If so, you have found a special mix, and the factor is its number. Special states are such mixes, and the factor is the answer to the question that the operator asks.",
    ],
    see: {
      demo: { plot: "levels" },
      guess: "Here the table has two equal numbers on the diagonal at the middle of the graph, both 0, and the link 0.6 beside them. Will the two special numbers there both be 0, as the diagonal says? Look at the middle, then change the link.",
      saw: "At the middle the special numbers are 0.6 and −0.6. The diagonal alone does not decide, for what crosses over pushes the two apart. With the link at 0 they do meet at 0. Far out to the sides the diagonal wins, and the link hardly matters.",
    },
    plan: [
      "Write the list of the state beside the table.",
      "For the new amplitude 1 take the first line: A₁₁ times C₁ plus A₁₂ times C₂. For the new amplitude 2 take the second line.",
      "Put in every minus sign, and i × i = −1, before you add.",
      "If a special state is asked: divide each new number by the old one. When all the factors agree, the state is special, and the factor is its number.",
    ],
    say: {
      ask: "A friend says: “An operator is just a number that multiplies the state.” What would you add?",
      points: ["An operator turns a list of amplitudes into another list", "Every new amplitude can get a share from every old one", "Only for special states is the result the same list times a number", "That number is the answer to the question"],
      model: "In general an operator makes a different state out of the one you give it. Each new amplitude is a mixture of all the old ones, and the table says how much of each. Only for a few special states does everything grow by the same factor. For those the operator does act like a number, and that number is the answer that you would measure.",
    },
    step: "A verb as a table",
    before: { lesson: "hamiltonian", what: "the first such table, the one that tells how a state changes with time" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [who, one, two] = r.pick(HOMES), s = r.pick(LISTS), t: Table = [[r.int(-3, 5), r.not(-4, 5, [0])], [r.not(-4, 5, [0]), r.int(-3, 5)]], i = r.int(0, 1), value = line(t, i, s), from = i === 0 ? "first" : "second";
        if (Math.abs(value) < 0.15) return null;
        const columns = r.chance(0.35), other = 1 - i;
        const turned = tidy(t[0][i] * s[0] + t[1][i] * s[1]);
        return {
          question: columns
            ? `Out of state 1 alone, an operator makes the list ${num(t[0][0])} and ${num(t[1][0])}. Out of state 2 alone it makes ${num(t[0][1])} and ${num(t[1][1])}. ${who} has the amplitudes ${num(s[0])} for state 1 (${one}) and ${num(s[1])} for state 2 (${two}). What is the ${from} number of the list that the operator makes of it?`
            : `${who} has the amplitudes C₁ = ${num(s[0])} for state 1 (${one}) and C₂ = ${num(s[1])} for state 2 (${two}). An operator has the table ${table(t)}. What is the ${from} amplitude of the new list, D${low[i]}?`,
          right: { value, why: `The new amplitude ${i + 1} gets ${products([[t[i][0], s[0]], [t[i][1], s[1]]])} = ${num(value, 4)}.` },
          wrong: [
            { value: t[i][i] * s[i], why: `That is only what goes from state ${i + 1} to itself. State ${other + 1} sends a share as well.`, mistake: "one-term-only", work: [`${num(t[i][i])} × ${inside(s[i])} = ${num(t[i][i] * s[i], 4)}`] },
            { value: turned, why: columns ? `You multiplied the two numbers that state ${i + 1} gives. But they belong to two different new amplitudes.` : `You went down the column. Those numbers say where state ${i + 1} goes to, not what arrives there.`, mistake: "wrong-place", work: [i === 0 ? `${products([[t[0][0], s[0]], [t[1][0], s[1]]])} = ${num(turned, 4)}` : `${products([[t[0][1], s[0]], [t[1][1], s[1]]])} = ${num(turned, 4)}`] },
            { value: line(t, other, s), why: `That is the ${i === 0 ? "second" : "first"} number of the new list. It is built from ${columns ? `the ${i === 0 ? "second" : "first"} number of each list` : "the other line"}.`, mistake: "wrong-place", work: [`${products([[t[other][0], s[0]], [t[other][1], s[1]]])} = ${num(line(t, other, s), 4)}`] },
            { value: line(t, i, [Math.abs(s[0]), Math.abs(s[1])]), why: "A minus sign in front of an amplitude got lost.", mistake: "lost-sign", work: [`${products([[t[i][0], Math.abs(s[0])], [t[i][1], Math.abs(s[1])]])} = ${num(line(t, i, [Math.abs(s[0]), Math.abs(s[1])]), 4)}`] },
          ],
          typed: { unit: "", hint: columns ? "The state is so much of state 1 and so much of state 2. What does each part bring to the number that is asked?" : `D${low[i]} = A${low[i]}₁ C₁ + A${low[i]}₂ C₂.` },
          solution: [
            columns ? `The state is ${num(s[0])} times state 1 and ${num(s[1])} times state 2. The operator works on each part alone, because amplitudes add.` : `The new amplitude ${i + 1} needs the ${from} line of the table: ${num(t[i][0])} tells what comes from state 1, and ${num(t[i][1])} what comes from state 2.`,
            `State 1 brings ${num(t[i][0])} × ${inside(s[0])} = ${num(t[i][0] * s[0], 4)}, and state 2 brings ${num(t[i][1])} × ${inside(s[1])} = ${num(t[i][1] * s[1], 4)}.`,
            `Together: ${sum(t[i][0] * s[0], t[i][1] * s[1])} = ${num(value, 4)}.`,
          ],
          sense: Math.abs(value) > 1 ? "The size is above 1, so this cannot be the amplitude of a finished state. That is fine: a verb that asks makes a list to work with, not a new state of the thing." : "Try your way on a state that is all in state 1. Then only what state 1 brings may be left.",
          // Another way: let the old amplitudes go over in a thousand crumbs, each one looking up where it sends its shares.
          proof: () => { const out = [0, 0]; for (let c = 0; c < 1000; c++) for (const from of [0, 1]) for (const to of [0, 1]) out[to] += (s[from] / 1000) * t[to][from]; return out[i]; },
        };
      }
      const s = r.pick(SPECIAL), [p, q] = s, size = p * p + q * q, d = r.not(size > 6 ? -1 : -2, size > 6 ? 1 : 2, [0]), n = r.int(-4, 6), m = n + d * size, t = question(s, n, d), other: Pair = q < 0 ? [-q, p] : [q, -p];
      if (level === 2) {
        if (r.chance(0.5)) {
          if (m === 0 || Math.abs(m) === 1) return null;
          const first = line(t, 0, s), wrongSign = (t[0][0] * p - t[0][1] * q) / p;
          return {
            question: `A quantity has the operator with the table ${table(t)}. For the state with the amplitudes ${pair(s)} the answer is always the same. What is it? (A common factor would make the squares add up to 1. It changes nothing here.)`,
            right: { value: m, why: `The operator makes ${num(first)} and ${num(line(t, 1, s))} out of ${pair(s)}. Both numbers are ${num(m)} times what they were.` },
            wrong: [
              { value: first, why: `That is the first number of the new list. The answer is the factor by which it has grown.`, mistake: "stopped-early", work: [`${products([[t[0][0], p], [t[0][1], q]])} = ${num(first)}`] },
              { value: t[0][0], why: "That is only the number on the diagonal. It would be the answer if nothing went over from state 2 to state 1.", mistake: "one-term-only", work: [`A₁₁ = ${num(t[0][0])}`] },
              { value: wrongSign, why: "The second product went in with the wrong sign.", mistake: "lost-sign", work: [`${sum(t[0][0] * p, -t[0][1] * q)} = ${num(t[0][0] * p - t[0][1] * q)}`, ...(p === 1 ? [] : [`${num(t[0][0] * p - t[0][1] * q)} / ${p} = ${num(wrongSign)}`])] },
              { value: t[0][0] + t[0][1], why: "You added the two numbers of the line. Each must first be multiplied by its amplitude.", mistake: "one-term-only", work: [`${sum(t[0][0], t[0][1])} = ${num(t[0][0] + t[0][1])}`] },
            ],
            typed: { unit: "", hint: "Let the operator work on the list. By which factor has each number changed?" },
            solution: [
              "A state with a definite answer comes back from the operator as the same list, only multiplied by a number. That number is the answer.",
              `First line: ${products([[t[0][0], p], [t[0][1], q]])} = ${num(first)}. That is ${num(m)} times ${num(p)}.`,
              `Second line: ${products([[t[1][0], p], [t[1][1], q]])} = ${num(line(t, 1, s))}. That is ${num(m)} times ${inside(q)}.`,
              `Both have the same factor, so the state is special, and its number is ${num(m)}.`,
            ],
            sense: "If the two lines had given two different factors, the state would not be special, or there would be a slip in one of them. So the second line is a free check.",
            // Another way: the average of a certain answer is that answer.
            proof: () => sandwich(real(t), [[p, 0], [q, 0]])[0] / size,
          };
        }
        const isSpecial = (v: Pair) => line(t, 0, v) * v[1] === line(t, 1, v) * v[0];
        const right = r.pick([s, other]), traps: [Pair, string][] = [[[right[1], right[0]], "wrong-place"], [[right[0], -right[1]], "lost-sign"], [[1, 0], "one-term-only"], [[2, 1], "one-term-only"], [[0, 1], "one-term-only"], [[1, 2], "one-term-only"], [[3, 1], "one-term-only"]];
        const wrong = traps.filter(([v]) => !isSpecial(v)).filter(([v], i, all) => all.findIndex(([w]) => w[0] * v[1] === w[1] * v[0]) === i).slice(0, 3), factor = right === s ? m : n;
        if (factor === 0 || Math.abs(factor) === 1) return null;
        const out = (v: Pair) => `${num(line(t, 0, v))} and ${num(line(t, 1, v))}`;
        return {
          question: `An operator has the table ${table(t)}. Which of these states has a definite answer to its question?`,
          right: { text: pair(right), value: pair(right), why: `${pair(right)} becomes ${out(right)}. That is ${num(factor)} times the same list.` },
          wrong: wrong.map(([v, mistake]) => ({
            text: pair(v), value: pair(v), mistake,
            why: v[0] === 0 || v[1] === 0 ? `${pair(v)} becomes ${out(v)}. Something of the other state has come in, so this one does not come back as it was.` : `${pair(v)} becomes ${out(v)}. The first number ${grown(line(t, 0, v) / v[0])}, and the second ${grown(line(t, 1, v) / v[1])}. No single factor does it.`,
            work: [`${products([[t[0][0], v[0]], [t[0][1], v[1]]])} = ${num(line(t, 0, v))}`, "Only the first number was tried."],
          })),
          solution: [
            "A state with a definite answer comes back as the same list times one number. So let the operator work on each list and compare.",
            `First line for ${pair(right)}: ${products([[t[0][0], right[0]], [t[0][1], right[1]]])} = ${num(line(t, 0, right))}.`,
            `Second line: ${products([[t[1][0], right[0]], [t[1][1], right[1]]])} = ${num(line(t, 1, right))}.`,
            `So ${pair(right)} becomes ${out(right)}, which is ${num(factor)} times ${pair(right)}. In the others the two numbers change by different factors.`,
          ],
          sense: "A list of two numbers has room for two special states that exclude each other. All other lists are mixtures of them.",
          // Another way: a certain answer has no spread, so the average of the square is the square of the average.
          proof: () => [right, ...wrong.map(([v]) => v)].filter((v) => { const D = [line(t, 0, v), line(t, 1, v)], all = v[0] ** 2 + v[1] ** 2, mean = (v[0] * D[0] + v[1] * D[1]) / all; return Math.abs((D[0] ** 2 + D[1] ** 2) / all - mean * mean) < 1e-9; }).map(pair).join("; "),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        if (n === 0 || Math.abs(n) === 1) return null;
        const got = line(t, 0, other), bad = (t[0][0] * other[0] - t[0][1] * other[1]) / other[0];
        return {
          question: `A quantity that you can measure has the table ${table(t)}. One state with a definite answer is ${pair(s)}, and its answer is ${num(m)}. What is the other possible answer?`,
          right: { value: n, why: `The other special state excludes this one, so it is ${pair(other)}. The operator makes ${num(got)} and ${num(line(t, 1, other))} of it, ${num(n)} times the same list.` },
          wrong: [
            { value: bad, why: `You took ${pair([other[0], -other[1]])}. That list does not exclude ${pair(s)}, for the products do not add up to zero.`, mistake: "lost-sign", work: [`${products([[t[0][0], other[0]], [t[0][1], -other[1]]])} = ${num(t[0][0] * other[0] - t[0][1] * other[1])}`] },
            { value: t[1][1], why: "That is a number on the diagonal. It is an answer only when nothing crosses over, and here something does.", mistake: "one-term-only", work: [`A₂₂ = ${num(t[1][1])}`] },
            { value: got, why: "That is the first number of the new list. One step is left: by which factor did it grow?", mistake: "stopped-early", work: [`${products([[t[0][0], other[0]], [t[0][1], other[1]]])} = ${num(got)}`] },
            { value: -m, why: "The second state is not the first one with a minus. Its number has to be worked out from the table.", mistake: "one-case-for-all", work: [`If one answer is ${num(m)}, take ${num(-m)} for the other.`] },
          ],
          typed: { unit: "", hint: "Two special states with different answers exclude each other: multiply matching numbers, add, and you get zero. Which list does that?" },
          solution: [
            "Special states with different answers exclude each other. So look for a list whose products with the first one add up to zero.",
            `That is ${pair(other)}, because ${products([[p, other[0]], [q, other[1]]])} = 0.`,
            `Let the operator work on it: ${products([[t[0][0], other[0]], [t[0][1], other[1]]])} = ${num(got)}, and ${products([[t[1][0], other[0]], [t[1][1], other[1]]])} = ${num(line(t, 1, other))}.`,
            `Both are ${num(n)} times what went in. So the other answer is ${num(n)}.`,
          ],
          sense: `Here is a quick check that always works: the two answers together, ${sum(m, n)} = ${num(m + n)}, are as much as the diagonal together, ${sum(t[0][0], t[1][1])}.`,
          proof: () => t[0][0] + t[1][1] - m,
        };
      }
      if (kind === 1) {
        const a: Table = [[r.int(-2, 3), r.not(-3, 3, [0])], [r.not(-3, 3, [0]), r.int(-2, 3)]], b: Table = [[r.int(-2, 3), r.not(-3, 3, [0])], [r.not(-3, 3, [0]), r.int(-2, 3)]], c = r.pick([[1, 1], [1, 2], [2, 1], [1, -1], [3, 1], [1, 3], [2, -1]] as const), [who] = r.pick(HOMES);
        const step: Pair = [line(a, 0, c), line(a, 1, c)], value = line(b, 0, step), back: Pair = [line(b, 0, c), line(b, 1, c)];
        if (value === 0 || Math.abs(value) > 40) return null;
        return {
          question: `${who} has a state with the amplitudes ${pair(c)}, up to a common factor. First the operator A works on it, then the operator B, so we write B A |φ⟩. The tables are ${table(a)} and ${table(b, "B")}. What is the first number of the last list?`,
          right: { value, why: `A makes ${pair(step)} of it. Then the first line of B gives ${products([[b[0][0], step[0]], [b[0][1], step[1]]])} = ${num(value)}.` },
          wrong: [
            { value: line(a, 0, back), why: "You let B work first. What stands next to the state works first, and that is A.", mistake: "verbs-as-numbers", work: [`B first: ${pair(back)}`, `then A: ${products([[a[0][0], back[0]], [a[0][1], back[1]]])} = ${num(line(a, 0, back))}`] },
            { value: a[0][0] * b[0][0] * c[0] + a[0][1] * b[0][1] * c[1], why: "You multiplied the tables number by number. But the second operator needs the whole list that the first one has made.", mistake: "verbs-as-numbers", work: [`${products([[a[0][0] * b[0][0], c[0]], [a[0][1] * b[0][1], c[1]]])} = ${num(a[0][0] * b[0][0] * c[0] + a[0][1] * b[0][1] * c[1])}`] },
            { value: step[0], why: "That is the list after A alone. B has still to work.", mistake: "stopped-early", work: [`${products([[a[0][0], c[0]], [a[0][1], c[1]]])} = ${num(step[0])}`] },
          ],
          typed: { unit: "", hint: "Read from right to left. Work out the whole list after A, then let B work on that list." },
          solution: [
            "Read B A |φ⟩ from right to left: A stands next to the state, so A works first.",
            `A makes ${products([[a[0][0], c[0]], [a[0][1], c[1]]])} = ${num(step[0])} and ${products([[a[1][0], c[0]], [a[1][1], c[1]]])} = ${num(step[1])}.`,
            `Now B works on ${pair(step)}. Its first line gives ${products([[b[0][0], step[0]], [b[0][1], step[1]]])} = ${num(value)}.`,
          ],
          sense: line(a, 0, back) === value ? "Here the other order happens to give the same first number. That is an accident of these tables." : `In the other order you would get ${num(line(a, 0, back))}. For verbs the order counts.`,
          // Another way: first make one table out of the two, then let it work once.
          proof: () => { const both = [0, 1].map((k) => b[0][0] * a[0][k] + b[0][1] * a[1][k]); return both[0] * c[0] + both[1] * c[1]; },
        };
      }
      const h = r.int(-3, 6), k = r.not(-5, 5, [0]), up = r.sign(), value = h + up * k;
      if (value === 0 || Math.abs(value) === 1) return null;
      const T: C[][] = [[[h, 0], [0, -k]], [[0, k], [h, 0]]], state: C[] = [[1, 0], [0, up]], [who] = r.pick(HOMES), front = k > 0 ? `(${cx([0, -k])})` : cx([0, -k]);
      return {
        question: `${who} is asked a question whose table is A₁₁ = A₂₂ = ${num(h)}, A₁₂ = ${cx([0, -k])}, A₂₁ = ${cx([0, k])}. Its state has the amplitudes 1 and ${cx([0, up])}, up to a common factor. The answer is always the same. What is it?`,
        right: { value, why: `First line: ${num(h)} + ${front} × ${up < 0 ? "(−i)" : "i"} = ${sum(h, up * k)} = ${num(value)}. The second line gives ${num(value)} times ${cx([0, up])}, so the same factor.` },
        wrong: [
          { value: h - up * k, why: "You took i × i for +1. It is −1, and that turns the sign of the second part around.", mistake: "lost-sign", work: ["i × i = 1", `${sum(h, -up * k)} = ${num(h - up * k)}`] },
          { value: h, why: "You worked with the diagonal alone. The numbers with i send something over as well.", mistake: "one-term-only", work: [`A₁₁ × 1 = ${num(h)}`] },
          { value: up * k, why: "That is only what comes over from state 2. State 1 keeps a share of its own.", mistake: "one-term-only", work: [`${cx([0, -k])} × ${up < 0 ? "(−i)" : "i"} = ${num(up * k)}`] },
        ],
        typed: { unit: "", hint: "Work out the first line of the table, with i × i = −1. The first amplitude was 1, so the result is the factor itself." },
        solution: [
          `Take the first line: ${num(h)} × 1 + ${front} × ${up < 0 ? "(−i)" : "i"}.`,
          `Since i × i is −1, the second part is ${num(up * k)}. So the first number becomes ${sum(h, up * k)} = ${num(value)}, and it was 1 before.`,
          `Check with the second line: ${cx([0, k])} × 1 + ${inside(h)} × ${up < 0 ? "(−i)" : "i"} = ${cx([0, k + up * h])}, and that is ${num(value)} times ${cx([0, up])}.`,
          `Both numbers have the factor ${num(value)}. That is the answer.`,
        ],
        sense: "The table is full of i's, and still the answer is an ordinary number. It must be, since A₂₁ is the star of A₁₂.",
        proof: () => sandwich(T, state)[0] / 2,
      };
    },
  },
  {
    id: "average", name: "Averages from amplitudes",
    spot: "You know the levels and the amplitudes for them, or a table and a state, and are asked for an average, a chance, or what one single measurement shows.",
    teach: [
      "A museum takes 2 dollars from children and 6 dollars from grown-ups. Of a hundred visitors 36 are children and 64 are grown-ups. The till holds 72 + 384 = 456 dollars, so the average visitor paid 4.56. Nobody paid 4.56. The shares did the weighing, and the shares of a state are the squares of its amplitudes: 0.6² = 0.36 and 0.8² = 0.64.",
      "That needs the special states. If you have only a table in some other base states, use the sandwich. Think of all the ways to start in one base state and end in one: from 1 to 1, from 2 to 1, from 1 to 2, from 2 to 2. For each way multiply three numbers: the starred amplitude where it ends, the number in the table, and the amplitude where it starts. Then add all four.",
      "The ways from a state to itself give the plain part. The two that cross over can raise the average or lower it, and the sign between the amplitudes decides which.",
      "Both roads give the same number. It is an average over many atoms. One atom alone always shows one of the special numbers, now this one and now that.",
    ],
    see: {
      demo: { plot: "spinbeams" },
      guess: "Atoms with one half unit of spin go through a tilted magnet. Set the number of halves to 1 and the tilt to 60°. The average of m ÷ j is then 0.5. Will there be atoms at 0.5?",
      saw: "There are only two beams, one at 1 and one at −1, and nothing at all at 0.5. The lower beam is a third as tall as the upper one. So three quarters of the atoms go up and one quarter goes down, and ¾ − ¼ is 0.5. The average is about the crowd. No atom ever shows it.",
    },
    plan: [
      "Do you know the levels and their amplitudes? Then square each amplitude, multiply it by its level, and add.",
      "Do you have a table instead? Let it work on the state, line by line, and write down the new list.",
      "Multiply each new number by its partner in the state, with a star on the partner, and add.",
      "Check: the average lies between the lowest and the highest level.",
    ],
    say: {
      ask: "The average energy of these atoms is 4.56 eV. Your friend wants to see an atom with 4.56 eV. What do you say?",
      points: ["Each single atom shows one of the levels, 2 eV or 6 eV", "The chances are the squares of the amplitudes", "The average weighs the levels with these chances", "It belongs to many atoms, not to one"],
      model: "There is none. Every single atom that you measure shows either 2 eV or 6 eV, because these are the only levels it has. The state only tells how often each of them comes. With 36 in a hundred at 2 eV and 64 at 6 eV, the average over many atoms is 4.56 eV, as the average family has 1.7 children.",
    },
    step: "The average in one line",
    before: { lesson: "probability", what: "chances, and how an average is weighed with them" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [what, levels, unit] = r.pick([
          ["sodium atoms", [0, 2.1], "eV"], ["hydrogen atoms", [-13.6, -3.4], "eV"], ["hydrogen atoms", [-3.4, -1.5], "eV"], ["mercury atoms", [0, 4.9], "eV"], ["electrons in a thin layer", [0.4, 1.6], "eV"], ["electrons in a thin layer", [0.4, 1.6, 3.6], "eV"],
          ["molecules that swing", [1, 3, 5], "units"], ["molecules that swing", [1, 3], "units"], ["neon atoms", [0, 16.6, 18.7], "eV"], ["trapped electrons", [2, 5], "eV"], ["trapped electrons", [3, 7], "eV"], ["trapped electrons", [1, 4, 9], "eV"],
        ] as const);
        const list = levels.length === 2 ? r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0.8, -0.6], [0.6, -0.8]] as const) : r.pick([[0.8, 0.48, 0.36], [0.8, 0.36, 0.48], [0.48, 0.6, 0.64], [0.64, 0.6, 0.48], [0.6, 0.64, 0.48], [0.36, 0.48, 0.8]] as const);
        const chance = list.map((c) => c * c), mean = levels.reduce<number>((a, e, i) => a + e * chance[i], 0), plain = levels.reduce<number>((a, e) => a + e, 0) / levels.length, byAmplitude = levels.reduce<number>((a, e, i) => a + e * Math.abs(list[i]), 0);
        const of = (e: number) => `${num(e)} ${unit === "units" && e === 1 ? "unit" : unit}`, state = levels.map((e, i) => `${num(list[i])} for ${of(e)}`), said = `${state.slice(0, -1).join(", ")} and ${state.at(-1)}`, kind = r.int(0, 2);
        const squares = chance.map((c, i) => `${inside(list[i])}² = ${num(c, 5)}`).join(", ");
        if (kind === 0) {
          const [who] = r.some(PEOPLE, 1), k = chance.indexOf(Math.max(...chance)), hit = r.chance(0.6) ? k : r.int(0, levels.length - 1), e = levels[hit];
          if (e === 0) return null;
          /** Without the ones that happen to be a level themselves. */
          const traps = [
            { text: `${of(mean)}`, value: mean, why: "That is the average over many. No single one ever has it.", mistake: "average-is-a-reading", work: [levels.map((x, i) => `${num(chance[i], 5)} × ${inside(x)}`).join(" + ") + ` = ${num(mean)}`] },
            { text: `${of(plain)}`, value: plain, why: "That is the middle of the levels. There is no level there, so no meter can show it.", mistake: "average-is-a-reading", work: ["Add the levels and share the sum out evenly."] },
            { text: `${of(byAmplitude)}`, value: byAmplitude, why: "You weighed the levels with the amplitudes. That is no average, and it is no level either.", mistake: "amplitude-as-chance", work: [levels.map((x, i) => `${num(Math.abs(list[i]))} × ${inside(x)}`).join(" + ") + ` = ${num(byAmplitude)}`] },
          ].filter((w) => !levels.some((l) => Math.abs(l - w.value) < 0.05));
          return {
            question: `Many ${what} are all in the same state. The amplitudes are ${said}. ${who} measures the energy of one single atom or molecule. Which of these numbers can the meter show?`.replace("atom or molecule", what.includes("atoms") ? "atom" : what.includes("molecules") ? "molecule" : "electron"),
            right: { text: `${of(e)}`, value: e, why: `It is one of the levels in the state. It comes up in about ${num(100 * chance[hit], 2)} of a hundred measurements.` },
            wrong: traps,
            solution: ["A single measurement gives one of the special numbers, and here these are the levels in the state.", `The levels are ${levels.map((x) => num(x)).join(", ").replace(/, ([^,]*)$/, " and $1")} ${unit}. Only ${of(e)} is among the choices.`, "The state does not say which level comes next. It says only how often each one comes."],
            sense: "It is like a die: 1 to 6 come up, and never the average 3.5.",
            // Another way: take away each level in turn. Only a true level makes the product zero.
            proof: () => [e, ...traps.map((w) => w.value)].filter((x) => Math.abs(levels.reduce<number>((a, l) => a * (l - x), 1)) < 1e-9).reduce((a, x) => a + x, 0),
          };
        }
        if (kind === 1) {
          const N = r.pick([1000, 2000, 5000, 10000, 20000, 50000]), i = r.int(0, levels.length - 1), value = N * chance[i];
          return {
            question: `${num(N)} ${what} are all in the same state. The amplitudes are ${said}. You measure the energy of each one once. About how many show ${of(levels[i])}?`,
            right: { value, why: `The chance is ${inside(list[i])}² = ${num(chance[i], 5)}, and ${num(chance[i], 5)} × ${num(N)} = ${num(value)}.` },
            wrong: [
              { value: N * Math.abs(list[i]), why: "You used the amplitude as if it were the chance. Square it first.", mistake: "amplitude-as-chance", work: [`${num(Math.abs(list[i]))} × ${num(N)} = ${num(N * Math.abs(list[i]))}`] },
              { value: N / levels.length, why: "You gave every level the same share. The amplitudes say how unequal the shares are.", mistake: "one-term-only", work: [`${num(N)} / ${levels.length} = ${num(N / levels.length)}`] },
              { value: N * (1 - chance[i]), why: `Those are all the others, the ones that do not show ${of(levels[i])}.`, mistake: "wrong-place", work: [`${num(N)} − ${num(value)} = ${num(N - value)}`] },
            ],
            typed: { unit: "", hint: `The amplitude for this level is ${num(list[i])}. How do you get a chance from an amplitude?` },
            solution: [`The amplitude for ${of(levels[i])} is ${num(list[i])}. The chance is its square, ${num(chance[i], 5)}.`, `Of ${num(N)} that is ${num(chance[i], 5)} × ${num(N)} = ${num(value)}.`],
            sense: `The squares of all the amplitudes add up to 1, so everything is counted once: ${chance.map((c) => num(c, 5)).join(" + ")} = 1.`,
            // Another way: what the others leave over.
            proof: () => N - N * list.reduce<number>((a, c, k) => (k === i ? a : a + c ** 2), 0),
          };
        }
        if (Math.abs(mean) < 0.05) return null;
        const swapped = levels.reduce<number>((a, e, i) => a + e * chance[levels.length - 1 - i], 0);
        return {
          question: `Many ${what} are all in the same state. The amplitudes are ${said}. What is the average energy, in ${unit}?`,
          right: { value: mean, why: `The chances are ${chance.map((c) => num(c, 5)).join(", ").replace(/, ([^,]*)$/, " and $1")}. Weigh each level with its chance: ${of(mean)}.` },
          wrong: [
            { value: byAmplitude, why: "You weighed with the amplitudes. They have to be squared first, or the weights add up to more than 1.", mistake: "amplitude-as-chance", work: [levels.map((x, i) => `${num(Math.abs(list[i]))} × ${inside(x)}`).join(" + ") + ` = ${num(byAmplitude)}`] },
            { value: plain, why: "That treats all levels alike. The state holds more of some than of others.", mistake: "one-term-only", work: [`(${sum(...levels)}) / ${levels.length} = ${num(plain)}`] },
            { value: swapped, why: "The chances met the wrong levels.", mistake: "wrong-place", work: [levels.map((x, i) => `${num(chance[levels.length - 1 - i], 5)} × ${inside(x)}`).join(" + ") + ` = ${num(swapped)}`] },
          ],
          typed: { unit, hint: "Square the amplitudes to get the chances. Then weigh each level with its chance." },
          solution: [`The chances are the squares: ${squares}.`, `Weigh each level with its chance: ${levels.map((x, i) => `${num(chance[i], 5)} × ${inside(x)}`).join(" + ")} = ${num(mean)}.`, `The average is ${of(mean)}.`],
          sense: `It lies between the lowest level, ${num(levels[0])}, and the highest, ${num(levels.at(-1)!)}, and nearer to the one with the larger amplitude.`,
          // Another way: measure ten thousand of them and count.
          proof: () => { let all = 0, count = 0; levels.forEach((e, i) => { const n = Math.round(10000 * chance[i]); for (let k = 0; k < n; k++) { all += e; count++; } }); return all / count; },
        };
      }
      const [who, one, two] = r.pick(HOMES.slice(0, 4));
      if (level === 2) {
        const s = r.pick(LISTS), same = r.chance(0.5), a = r.int(-2, 8), t: Table = [[a, 0], [0, same ? a : r.int(-2, 8)]], link = r.not(-4, 4, [0]), T: Table = [[t[0][0], link], [link, t[1][1]]];
        const D: Pair = [line(T, 0, s), line(T, 1, s)], value = tidy(s[0] * D[0] + s[1] * D[1]), cross = tidy(2 * s[0] * s[1] * link), straight = tidy(value - cross), terms = [s[0] * s[0] * T[0][0], s[0] * link * s[1], s[1] * link * s[0], s[1] * s[1] * T[1][1]];
        if (Math.abs(value) < 0.3) return null;
        return {
          question: `${who} has the amplitudes C₁ = ${num(s[0])} (${one}) and C₂ = ${num(s[1])} (${two}). In some unit its energy table is ${table(T, "H")}. What is its average energy, in the same unit?`,
          right: { value, why: `H makes the list ${num(D[0], 4)} and ${num(D[1], 4)}. Close the sandwich: ${products([[s[0], D[0]], [s[1], D[1]]]).replace(num(D[0]), num(D[0], 4))} = ${num(value, 4)}.` },
          wrong: [
            { value: straight, why: `You used the diagonal only. The two products that cross over, together ${num(cross, 4)}, are missing.`, mistake: "one-term-only", work: [`${sum(terms[0], terms[3])} = ${num(straight, 4)}`] },
            { value: tidy(straight + cross / 2), why: "The product that crosses over is there twice, once from 1 to 2 and once from 2 to 1. You counted it once.", mistake: "one-term-only", work: [`${sum(terms[0], terms[1], terms[3])} = ${num(tidy(straight + cross / 2), 4)}`] },
            { value: tidy(D[0] + D[1]), why: "You added the numbers of the new list. Each must first be multiplied by its partner in the state.", mistake: "stopped-early", work: [`${sum(D[0], D[1])} = ${num(tidy(D[0] + D[1]), 4)}`] },
            { value: tidy(straight - cross), why: "The products that cross over went in with the wrong sign.", mistake: "lost-sign", work: [`${sum(terms[0], -terms[1], -terms[2], terms[3])} = ${num(tidy(straight - cross), 4)}`] },
          ],
          typed: { unit: "", hint: "First let the table work on the state. Then multiply each new number by its partner, C₁ or C₂, and add." },
          solution: [
            `First let H work. First line: ${products([[T[0][0], s[0]], [link, s[1]]])} = ${num(D[0], 4)}.`,
            `Second line: ${products([[link, s[0]], [T[1][1], s[1]]])} = ${num(D[1], 4)}.`,
            `Close the sandwich. Each number meets its partner in the state: ${num(s[0])} × ${inside(D[0])} = ${num(s[0] * D[0], 5)} and ${num(s[1])} × ${inside(D[1])} = ${num(s[1] * D[1], 5)}.`,
            `The sum is ${num(value, 4)}. There is no i in the amplitudes, so the stars change nothing.`,
          ],
          sense: `Without the link the average would be ${num(straight, 4)}. The link ${cross < 0 ? "lowers" : "raises"} it by ${num(Math.abs(cross), 4)}, because ${s[0] * s[1] > 0 ? "the two amplitudes have the same sign" : "the two amplitudes have opposite signs"} and the link is ${link < 0 ? "below" : "above"} zero.`,
          // The long way: find the two levels, then the chances for them.
          proof: () => {
            const mid = (T[0][0] + T[1][1]) / 2, far = Math.hypot((T[0][0] - T[1][1]) / 2, link);
            return [mid + far, mid - far].reduce((all, E) => { const v: Pair = [link, E - T[0][0]], size = v[0] ** 2 + v[1] ** 2; return all + (E * (v[0] * s[0] + v[1] * s[1]) ** 2) / size; }, 0);
          },
        };
      }
      if (r.chance(0.5)) {
        const [E1, E2] = r.pick([[2, 6], [3, 7], [1, 4], [0, 5], [-3, 2], [-5, -1], [2, 12], [-10, 0], [4, 9], [1, 11]] as const), c = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0.3, 0.954], [0.5, 0.866], [0.4, 0.9165], [0.7, 0.714]] as const);
        const mean = round(E1 + (E2 - E1) * c[1] ** 2, 4), upper = r.chance(0.6), chance = upper ? (mean - E1) / (E2 - E1) : (E2 - mean) / (E2 - E1), value = Math.sqrt(chance), other = Math.sqrt(1 - chance);
        const what = r.pick(["atoms", "molecules", "trapped electrons", "nuclei"]);
        return {
          question: `Many ${what} are all in the same mixture of two levels, ${num(E1)} eV and ${num(E2)} eV. Their average energy is ${num(mean, 4)} eV. How large is the amplitude for ${num(upper ? E2 : E1)} eV? (Give its size. The average says nothing about its sign or its i's.)`,
          right: { value, why: `The chance for ${num(upper ? E2 : E1)} eV must be ${num(chance)}, and the amplitude is its root, ${num(value)}.` },
          wrong: [
            { value: chance, why: "That is the chance. The amplitude is the number whose square it is.", mistake: "stopped-early", work: [upper ? `(${num(mean, 4)} − ${inside(E1)}) / ${num(E2 - E1)} = ${num(chance)}` : `(${num(E2)} − ${inside(round(mean, 4))}) / ${num(E2 - E1)} = ${num(chance)}`] },
            { value: other, why: `That is the amplitude for the other level, ${num(upper ? E1 : E2)} eV.`, mistake: "wrong-place", work: [`√(1 − ${num(chance)}) = ${num(other)}`] },
            { value: 0.707, why: "That would make both levels equally likely, and the average would lie in the middle between them.", mistake: "one-case-for-all", work: ["Two levels, so ½ for each, and √½ = 0.707."] },
          ],
          typed: { unit: "", hint: "Let the unknown chance be P. The average is P times one level plus (1 − P) times the other. Find P first." },
          solution: [
            `Call the chance for ${num(E2)} eV P. Then the chance for ${num(E1)} eV is 1 − P, because the two make 1.`,
            `Going from ${num(E1)} to ${num(E2)} eV is a way of ${num(E2 - E1)} eV. The average has gone ${num(mean, 4)} − ${inside(E1)} = ${num(mean - E1, 4)} of it.`,
            `So P = ${num(mean - E1, 4)} / ${num(E2 - E1)} = ${num((mean - E1) / (E2 - E1))}.${upper ? "" : ` For ${num(E1)} eV that leaves 1 − P = ${num(chance)}.`}`,
            `The amplitude is the root of the chance: √${num(chance)} = ${num(value)}.`,
          ],
          sense: "The nearer the average lies to a level, the larger the amplitude for that level has to be.",
          // Another way: put a size in and see which average it gives.
          proof: () => solve((x) => (upper ? x * x * E2 + (1 - x * x) * E1 : x * x * E1 + (1 - x * x) * E2) - mean, 0, 1),
        };
      }
      const s = r.pick([...LISTS, [0.352, 0.936], [0.936, 0.352], [0.936, -0.352], [0.352, -0.936]] as const), E0 = r.int(1, 9), A = r.pick([0.5, 1, 1.5, 2, 3]), even = (s[0] + s[1]) / Math.SQRT2, lower = r.chance(0.5), amplitude = lower ? even : (s[0] - s[1]) / Math.SQRT2, value = 100 * amplitude ** 2;
      return {
        question: `${who} has the amplitudes ${num(s[0])} (${one}) and ${num(s[1])} (${two}). Its energy table has ${num(E0)} twice on the diagonal and −${num(A)} twice beside it. You measure its energy. How many times in a hundred do you find the ${lower ? "lower" : "higher"} level?`,
        right: { value, why: `The ${lower ? "lower" : "higher"} level belongs to equal amplitudes with ${lower ? "the same sign" : "opposite signs"}. The amplitude to be in that state is ${num(amplitude)}, and its square is ${num(value / 100)}.` },
        wrong: [
          { value: 100 * s[lower ? 0 : 1] ** 2, why: `That is the chance to find it ${lower ? one : two}. The state with a definite energy is another one, a mixture of both.`, mistake: "wrong-place", work: [`${inside(s[lower ? 0 : 1])}² = ${num(s[lower ? 0 : 1] ** 2, 5)}`] },
          { value: 100 - value, why: `That is the chance for the ${lower ? "higher" : "lower"} level. With a link below zero the state with equal signs lies lower.`, mistake: "lost-sign", work: [`1 − ${num(value / 100)} = ${num(1 - value / 100)}`] },
          { value: 100 * Math.abs(amplitude), why: "That is the amplitude. Square it to get the chance.", mistake: "amplitude-as-chance", work: [`${num(Math.abs(s[0] + (lower ? s[1] : -s[1])))} / √2 = ${num(Math.abs(amplitude))}`] },
          { value: 50, why: "Both levels exist, but they are not equally likely. The amplitudes decide.", mistake: "one-case-for-all", work: ["Two levels, so half each."] },
        ],
        typed: { unit: "%", hint: "Which mixture of the two states has the lower energy, the one with equal or with opposite amplitudes? Then find the amplitude to go from your state to that one." },
        solution: [
          `First the special states of the table. The list 1 and 1 comes back with the number ${num(E0)} − ${num(A)} = ${num(E0 - A)}, and 1 and −1 with ${num(E0)} + ${num(A)} = ${num(E0 + A)}. So the ${lower ? "lower" : "higher"} level belongs to ${lower ? "1 and 1" : "1 and −1"}.`,
          `As a proper state that is 1/√2 and ${lower ? "" : "−"}1/√2, so that the squares add up to 1.`,
          `The amplitude to find our state in it: multiply matching numbers and add. (${sum(s[0], lower ? s[1] : -s[1])}) / √2 = ${num(amplitude)}.`,
          `The chance is the square: ${num(value / 100)}, or ${num(value)} in a hundred.`,
        ],
        sense: `The two chances make a hundred: ${num(value)} and ${num(100 - value)}.`,
        // Another way: from the average energy, which lies between the two levels.
        proof: () => { const mean = E0 - 2 * A * s[0] * s[1]; return (100 * (lower ? E0 + A - mean : mean - (E0 - A))) / (2 * A); },
      };
    },
  },
  {
    id: "real-answers", name: "Which tables can be questions",
    spot: "The table has numbers with i in it, and you are asked whether it can belong to something you can measure, or for the number that is missing. Or stars have to be put on a list.",
    teach: [
      "Hold 2 + 3i in front of a mirror that turns the sign of every i. In the mirror stands 2 − 3i. That is its star. A number and its mirror image always add up to something without an i, here 4. And an ordinary number looks the same in this mirror.",
      "Now fold the table along the diagonal that runs from A₁₁ to A₂₂. Then A₁₂ comes to lie on A₂₁. In a question each of the two is the mirror image of the other. The numbers on the diagonal lie on the fold. Each faces itself, so each must be its own image, and that means it has no i.",
      "Why does it have to be so? In the sandwich the two crossing products come in with A₁₂ and A₂₁. If these are mirror images, the whole products are too, and their sum has no i, whatever the state is. If they are not, there is some state whose average would have an i in it, and no meter can show that.",
      "From the same rule comes another fact: two special states with different answers exclude each other. To test that, multiply matching numbers with the star on the first list, and add. The result must be zero.",
    ],
    plan: [
      "Look at the diagonal. A number with an i there rules the table out.",
      "Take the number at the upper right and turn the sign of its i. That is what must stand at the lower left.",
      "If a product with a state is asked, put the stars on the left-hand list first.",
      "Use i × i = −1, and check that no i is left at the end.",
    ],
    say: {
      ask: "Why may the table of a measurable quantity have an i in it, when no meter can show an i?",
      points: ["A meter shows only special numbers or averages", "In an average the products with A₁₂ and A₂₁ come together", "If these two are stars of each other, the parts with i cancel", "So the i is allowed off the diagonal, but not on it"],
      model: "The numbers in the table are not what the meter shows. It shows averages, or the special numbers. In every average the product with A₁₂ meets the product with A₂₁. If the two numbers are stars of each other, one brings as much i as the other takes away. So the i's cancel in every state, and what is left is an ordinary number.",
    },
    step: "No i may be left over",
    before: { lesson: "algebra", what: "numbers with an i as arrows, and what a star does to them" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const a = r.int(-5, 6), b = r.not(-5, 5, [0]), z: C = [a, b], below = r.chance(0.5), right = star(z), d1 = r.int(-3, 6), d2 = r.int(-3, 6), given = below ? "A₁₂" : "A₂₁", asked = below ? "A₂₁" : "A₁₂";
        const what = r.pick(["a part of a spin", "the energy of a molecule", "the energy of an electron on two atoms", "a quantity that a meter can show", "the momentum of an electron that hops between two atoms"]);
        const trap = (w: C, why: string, mistake: string) => ({ text: cx(w), value: cx(w), why, mistake });
        const T = (w: C): C[][] => (below ? [[[d1, 0], z], [w, [d2, 0]]] : [[[d1, 0], w], [z, [d2, 0]]]);
        const wrong = [
          trap(z, `Then the two would be equal, but not stars of each other. In some states the average would keep an i.`, "lost-sign"),
          trap([-a, -b], `You turned the sign of the whole number. The star turns only the sign of the i.`, "lost-sign"),
          trap([-a, b], `You turned the sign of the part without an i. The star leaves that part alone and turns the other.`, "wrong-place"),
          ...(a === 0 ? [trap([b, 0], "You took the i away. The star does not remove it, it turns its sign.", "lost-sign")] : [trap([a, 0], "You left the part with i out. It has to be there, with the other sign, to cancel the one across.", "one-term-only")]),
        ];
        return {
          question: `The table of ${what} has A₁₁ = ${num(d1)}, A₂₂ = ${num(d2)} and ${given} = ${cx(z)}. What must ${asked} be?`,
          right: { text: cx(right), value: cx(right), why: `It must be the star of ${cx(z)}, the same number with the sign of the i turned around.` },
          wrong,
          solution: ["This quantity can be measured, so every average must come out without an i.", "That works only if the two numbers that face each other across the table are stars of one another.", `The star of ${cx(z)} is ${cx(right)}. So ${asked} = ${cx(right)}.`],
          sense: `Add the two: ${cx(z)} and ${cx(right)} make ${num(2 * a)}. No i is left.`,
          // Another way: put every offer into the sandwich with a few states, and see which one never leaves an i.
          proof: () => [...new Set([right, z, [-a, -b] as C, [-a, b] as C, (a === 0 ? [b, 0] : [a, 0]) as C].filter((w) => ([[[0.6, 0], [0.8, 0]], [[0.6, 0], [0, 0.8]], [[0.28, 0], [0.96, 0]]] as C[][]).every((s) => Math.abs(sandwich(T(w), s)[1]) < 1e-9)).map(cx))].join("; "),
        };
      }
      if (level === 2) {
        const fault = r.pick(["none", "none", "equal", "plain", "diagonal", "minus"] as const), a = r.not(-5, 6, [0]), b = r.not(-5, 5, [0]), z: C = fault === "plain" ? [a, 0] : [a, b], d1 = r.int(-4, 7), d2 = r.not(-4, 7, [d1]), k = r.int(1, 4);
        const below: C = fault === "equal" ? z : fault === "plain" ? [a + k, 0] : fault === "minus" ? [-a, -b] : star(z), T: C[][] = [[[d1, fault === "diagonal" ? k : 0], z], [below, [d2, 0]]];
        const yes = "Yes, what faces each other across the diagonal are stars, and on it there is no i", onIt = `No, ${cx([d1, k])} may not stand on the diagonal`, must = `No, across from ${cx(z)} there must stand ${cx(star(z))}`;
        const right = fault === "none" ? yes : fault === "diagonal" ? onIt : must;
        const noI = { text: "No, a table with an i in it cannot give ordinary numbers", value: "i", why: "You looked at one number by itself. In every average it meets the number across from it. If the two are stars, their i's cancel.", mistake: "one-term-only" };
        const wrong = fault === "none"
          ? [noI, { text: `No, across from ${cx(z)} there must stand ${cx(z)} again`, value: "same", why: "Then the two i's would add up instead of cancelling. The one must be the star of the other.", mistake: "lost-sign" }, { text: `No, ${num(d1)} and ${num(d2)} on the diagonal would have to be equal`, value: "diagonal", why: "They are equal for ammonia, because above and below are alike. In general they are any two ordinary numbers.", mistake: "one-case-for-all" }]
          : fault === "plain"
            ? [{ text: "Yes, because there is no i in it at all", value: "yes", why: "The state may have an i. With C₁ = 0.6 and C₂ = 0.8i an i is left over in the average.", mistake: "one-case-for-all" }, { text: "Yes, because every number on the diagonal is an ordinary one", value: "yes2", why: "That is only half of the test. The two numbers beside the diagonal have to fit each other as well.", mistake: "one-term-only" }]
            : fault === "diagonal"
              ? [{ text: "Yes, because the two numbers beside the diagonal are stars of each other", value: "yes", why: `That half is right. But if the thing is all in state 1, its average is ${cx([d1, k])}, and no meter shows that.`, mistake: "one-term-only" }, { text: `No, across from ${cx(z)} there must stand ${cx([-a, -b])}`, value: "minus", why: "The star turns only the sign of the i. That part of the table is in order. Look at the diagonal.", mistake: "lost-sign" }, noI]
              : [{ text: fault === "equal" ? "Yes, because the two numbers across from each other are equal" : "Yes, because the two numbers across from each other are opposite", value: "yes", why: `For an ordinary number that would ${fault === "equal" ? "do" : "not even do"}. Here there is an i, and the star of ${cx(z)} is ${cx(star(z))}.`, mistake: "lost-sign" }, { text: "Yes, because there is no i on the diagonal", value: "yes2", why: "That is only half of the test. The two numbers beside the diagonal have to be stars of each other.", mistake: "one-term-only" }, noI];
        return {
          question: `Somebody writes down an operator with the table A₁₁ = ${cx(T[0][0])}, A₁₂ = ${cx(z)}, A₂₁ = ${cx(below)}, A₂₂ = ${num(d2)}. Can it belong to something that you can measure?`,
          right: { text: right, value: right, why: fault === "none" ? "The parts with i cancel in every sandwich, so every average is an ordinary number." : fault === "diagonal" ? `If the thing is all in state 1, this number is its average, and it has an i.` : `Only then do the two products that cross over add up to something without an i, in every state.` },
          wrong,
          solution: [
            "A meter shows ordinary numbers. So every average, in every state, must come out without an i.",
            `First the diagonal: ${cx(T[0][0])} and ${num(d2)}. ${fault === "diagonal" ? "The first one has an i, and that rules the table out." : "Neither has an i, so that is in order."}`,
            `Then across the diagonal: the star of ${cx(z)} is ${cx(star(z))}, and in the table stands ${cx(below)}. ${fault === "none" || fault === "diagonal" ? "That fits." : "That does not fit."}`,
            fault === "none" ? "Both tests are passed, so this can be a question." : "One test failed is enough. This cannot be a question.",
          ],
          sense: "You need not know what the quantity is. The table alone tells whether a meter could show it.",
          // Put states into the sandwich and see whether an i is left. If so, look where it comes from.
          proof: () => {
            const left = (s: C[]) => Math.abs(sandwich(T, s)[1]) > 1e-9;
            if (left([[1, 0], [0, 0]]) || left([[0, 0], [1, 0]])) return onIt;
            return left([[0.6, 0], [0.8, 0]]) || left([[0.6, 0], [0, 0.8]]) || left([[0.96, 0], [0, -0.28]]) ? must : yes;
          },
        };
      }
      if (r.chance(0.5)) {
        const [p, q] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), up = r.sign(), state: C[] = [[p, 0], [0, up * q]], A = r.int(-3, 8), B = r.not(-3, 8, [A]), where = r.pick(["A spin", "A molecule with two forms", "An electron on two atoms", "A photon"]);
        const show = (s: readonly C[]) => `${cx(s[0])} and ${cx(s[1])}`, right: C[] = [[q, 0], [0, -up * p]], trap: C[] = [[q, 0], [0, up * p]], mine: C[] = [[p, 0], [0, -up * q]], plain: C[] = [[q, 0], [-p, 0]];
        const overlap = (s: readonly C[]) => s.reduce<C>((all, c, i) => add(all, times(star(state[i]), c)), [0, 0]);
        return {
          question: `${where} is in the state ${show(state)}. For this state a certain quantity always gives the answer ${num(A)}. Which of these can be the state that always gives ${num(B)}?`,
          right: { text: show(right), value: show(right), why: `With the stars on the first list the products are ${num(p * q, 4)} and ${num(-p * q, 4)}. They add up to zero, so the two states exclude each other.` },
          wrong: [
            { text: show(trap), value: show(trap), why: `You left the star out. Without it the products do cancel. With it they give ${num(p * q, 4)} + ${num(p * q, 4)} = ${num(2 * p * q, 4)}, which is not zero.`, mistake: "lost-sign", work: [`${num(p)} × ${num(q)} = ${num(p * q, 4)}`, `${cx([0, up * q])} × ${up < 0 ? `(${cx([0, up * p])})` : cx([0, up * p])} = ${num(-p * q, 4)}`] },
            { text: show(mine), value: show(mine), why: `That is the first list with a star on it. The products give ${num(p * p, 5)} − ${num(q * q, 5)}, and that is not zero.`, mistake: "lost-sign" },
            { text: show(plain), value: show(plain), why: `That would do for ${num(p)} and ${num(q)}, a list without an i. Here the products give ${cx(overlap(plain))}, and that is not zero.`, mistake: "one-case-for-all" },
          ],
          solution: [
            "Two states with different definite answers exclude each other. So the amplitude to go from one to the other must be zero.",
            `Put stars on the first list: ${show(state.map(star))}.`,
            `Multiply matching numbers with ${show(right)}: ${num(p)} × ${num(q)} = ${num(p * q, 4)}, and ${up > 0 ? `(${cx([0, -up * q])})` : cx([0, -up * q])} × ${up > 0 ? `(${cx([0, -up * p])})` : cx([0, -up * p])} = ${num(-p * q, 4)}.`,
            "The sum is zero. None of the other lists does that.",
          ],
          sense: "The answers themselves were not needed, only that they differ.",
          // Another way: build the table that gives both answers, and see which list comes back.
          proof: () => {
            const T: C[][] = [0, 1].map((i) => [0, 1].map((j): C => { const x = times(state[i], star(state[j])), y = times(right[i], star(right[j])); return [A * x[0] + B * y[0], A * x[1] + B * y[1]]; }));
            return [right, trap, mine, plain].filter((s) => act(T, s).every((d, i) => Math.hypot(d[0] - B * s[i][0], d[1] - B * s[i][1]) < 1e-9)).map(show).join("; ");
          },
        };
      }
      const [p, q] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), up = r.sign(), a = r.not(-4, 5, [0]), b = r.not(-5, 5, [0]), value = -2 * p * q * up * b;
      const T: C[][] = [[[0, 0], [a, b]], [[a, -b], [0, 0]]], half = p * q, one = cx([-half * up * b, half * up * a]);
      return {
        question: `In a sandwich two products cross over: C₁* A₁₂ C₂ and C₂* A₂₁ C₁. The state is C₁ = ${num(p)} and C₂ = ${cx([0, up * q])}, and the table has A₁₂ = ${cx([a, b])} and A₂₁ = ${cx([a, -b])}. What do the two products give together?`,
        right: { value, why: `The first is ${one}, the second is its star. The parts with i cancel, and the others are there twice: ${num(value, 4)}.` },
        wrong: [
          { value: value / 2, why: "That is only the first product, without its i. The second one brings as much again.", mistake: "one-term-only", work: [`${num(p)} × (${cx([a, b])}) × ${up < 0 ? `(${cx([0, up * q])})` : cx([0, up * q])} = ${one}`] },
          { value: -value, why: "The minus of i × i went missing.", mistake: "lost-sign", work: ["i × i = 1", `2 × ${num(half, 4)} × ${inside(up * b)} = ${num(-value, 4)}`] },
          { value: 2 * half * a, why: `You left the i of C₂ out of it. It turns the ${num(a)} into a part with i, and the part with i into an ordinary number.`, mistake: "lost-sign", work: [`2 × ${num(p)} × ${num(q)} × ${inside(a)} = ${num(2 * half * a, 4)}`] },
        ],
        typed: { unit: "", hint: "Work out the first product with i × i = −1. The second one is its star." },
        solution: [
          `C₁ has no i, so its star changes nothing. The first product is ${num(p)} × (${cx([a, b])}) × ${up < 0 ? `(${cx([0, up * q])})` : cx([0, up * q])}.`,
          `${num(p)} × ${num(q)} is ${num(half, 4)}. And (${cx([a, b])}) × ${up < 0 ? "(−i)" : "i"} is ${cx([-up * b, up * a])}, because i × i = −1. So the first product is ${one}.`,
          `The second one is the star of the first: ${cx(star([-half * up * b, half * up * a]))}. You need not work it out again.`,
          `Together the i's cancel, and ${num(value, 4)} is left.`,
        ],
        sense: "No i is left, as it must be for a quantity that can be measured.",
        // The whole sandwich with an empty diagonal is just these two products.
        proof: () => { const s: C[] = [[p, 0], [0, up * q]], D = act(T, s), plusSide = s.reduce((all, c, i) => all + Math.hypot(c[0] + D[i][0], c[1] + D[i][1]) ** 2, 0), minusSide = s.reduce((all, c, i) => all + Math.hypot(c[0] - D[i][0], c[1] - D[i][1]) ** 2, 0); return (plusSide - minusSide) / 4; },
      };
    },
  },
  {
    id: "lowest", name: "No guess lies below the floor",
    spot: "Somebody guesses a cloud or a state and works out its average energy. You are asked what that says about the lowest level, how the average changes when the cloud is stretched, or how low it can get.",
    teach: [
      "You want to know how deep a lake is at its deepest point, and you have a boat and a weight on a string. Wherever you let the weight down, the string shows a depth. No reading can ever be deeper than the deepest point. So every reading is a sure promise: the deepest point is at least this deep. The deepest of all your readings is the best promise.",
      "With energies it is the same. A state is a mixture of levels, and an average of numbers is never below the lowest of them. So whatever cloud you guess, its average energy is a promise about the lowest level.",
      "Why does the best state have to be a state of definite energy? Suppose that H made something else out of it as well. Then you could mix in a tiny bit of that something, with the right sign, and the average would go down in proportion to this tiny bit, while the price goes only with its square. For a tiny bit the square does not count. So the average could still sink, and you would not have been at the bottom.",
      "To look for the bottom, put a knob on the guess. For the size of a cloud, stretching it makes the energy of motion fall with the square, and the pull of a nucleus fall in simple proportion. Somewhere between too wide and too narrow lies the best size.",
    ],
    see: {
      demo: { plot: "guesscloud" },
      guess: "The energy of motion wants a wide cloud and the pull wants a narrow one. Where will the bell-shaped cloud have its lowest energy, and will it get below the measured line if you only turn the knob long enough?",
      saw: "Both clouds are best at 1.5 units. The pointed one touches the measured line at −13.6 eV. The bell-shaped one stops at −11.5 eV. However you turn the knob, neither curve goes below the line. It is a floor.",
    },
    plan: [
      "Put the energies on a ladder, with less energy lower down.",
      "Ask what the average can be: never below the lowest level, never above the highest one in the mixture.",
      "For a stretched cloud change the two parts one by one: the motion goes with 1 / (stretch)², an electric pull with 1 / (stretch), and the pull of a spring with (stretch)².",
      "Add the parts, and compare with the true level: you must be at it or above it.",
    ],
    say: {
      ask: "Your computer tries a thousand clouds for an atom. How do you know which one is the best, if nobody has told you the right answer?",
      points: ["Every average is at or above the true lowest level", "So the lowest average is the nearest to the truth", "You never overshoot", "How far you still are from the truth you cannot tell from this alone"],
      model: "The one with the lowest average energy. No cloud can have an average below the true level, because an average of levels is never lower than the lowest of them. So lower always means nearer, and I cannot go too far. What I do not know is how much is still missing. Another shape might get lower yet.",
    },
    step: "A good guess is worth a lot",
    before: { lesson: "size-of-things", what: "why a small cloud costs energy of motion, and how that sets the size of an atom" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.55)) {
          const [thing, truth] = r.pick([["the two electrons of helium", -79], ["the three electrons of a lithium atom", -203.5], ["the four electrons of a beryllium atom", -399.1], ["the two electrons of a lithium ion", -198.1], ["the electron of hydrogen", -13.6], ["the two electrons of a hydrogen atom that has caught a second one", -14.4]] as const);
          const tries = r.some([0.72, 0.78, 0.83, 0.88, 0.92, 0.95, 0.97, 0.985], 3).map((f) => round(truth * f, 4)), best = Math.min(...tries), worst = Math.max(...tries), who = r.pick(PEOPLE);
          const says: [string, (l: number) => boolean][] = [[`It is ${num(best, 4)} eV or lower`, (l) => l <= best], [`It is ${num(best, 4)} eV or higher`, (l) => l >= best], [`It lies somewhere between ${num(best, 4)} and ${num(worst, 4)} eV`, (l) => l >= best && l <= worst], [`It is exactly ${num(best, 4)} eV`, (l) => l === best]];
          const third = r.chance(0.5) ? { text: says[2][0], value: says[2][0], why: "It cannot lie above any of your averages. All three are at the true level or above it.", mistake: "way-down" } : { text: says[3][0], value: says[3][0], why: "Only if this cloud happened to be exactly the right one, and the number alone does not tell you that.", mistake: "one-case-for-all" };
          return {
            question: `${who} guesses three clouds for ${thing} and works out their average energies: ${tries.map((t) => num(t, 4)).join(", ").replace(/, ([^,]*)$/, " and $1")} eV. What follows for the true lowest level?`,
            right: { text: says[0][0], value: says[0][0], why: "Every average lies at the true level or above it. So the lowest of the three gives the strongest promise." },
            wrong: [{ text: says[1][0], value: says[1][0], why: "Then this cloud would have an average below the lowest level. An average of levels cannot do that.", mistake: "way-down" }, third],
            solution: ["Each cloud is a mixture of states with definite energies, and its average is an average of these levels.", "An average is never below the lowest number that goes into it. So the true lowest level is at or below each of the three.", `The lowest of them is ${num(best, 4)} eV. The true level is there or lower.`],
            sense: `The measured value is ${num(truth, 4)} eV, and that is indeed below all three.`,
            // Try every place where the floor could be and keep those that allow all three averages. Then see which sentence always holds.
            proof: () => { const floors = Array.from({ length: 400 }, (_, i) => (i === 399 ? best : (1.4 * truth * i) / 399)).filter((l) => tries.every((t) => t >= l)); return says.filter(([, holds]) => floors.every(holds)).map(([text]) => text).join("; "); },
          };
        }
        const base = r.int(1, 9), levels = [base, base + r.int(2, 5), base + r.int(7, 14)], below = r.chance(0.65), [a, b, c] = levels;
        const right = below ? round(a - r.pick([0.4, 0.5, 0.6, 0.8]), 3) : c + r.pick([1, 2, 3]), mean = round((a + b + c) / 3, 3), near = round(a + 0.3 * (b - a), 3), what = r.pick(["A molecule", "An atom", "An electron in a trap", "A nucleus"]);
        // The middle of the levels must not happen to be a level itself.
        if (Math.abs(mean - b) < 0.5) return null;
        return {
          question: `${what} has the levels ${a}, ${b} and ${c} units and no others. Several people each prepare a state and name its average energy. Which of their numbers cannot be right?`,
          right: { text: `${num(right)} units`, value: right, why: `Every average of ${a}, ${b} and ${c} lies from ${a} to ${c}. This one lies ${below ? "below the lowest" : "above the highest"} level.` },
          wrong: [
            { text: `${num(mean)} units`, value: mean, why: "It is none of the levels, and it need not be. An average may lie anywhere between them.", mistake: "average-is-a-reading", work: ["There is no such level, so it cannot be."] },
            { text: `${num(near)} units`, value: near, why: `It lies just above the lowest level. A state that is mostly in the lowest one, with a little of a higher one, has such an average.`, mistake: "average-is-a-reading", work: ["There is no such level, so it cannot be."] },
            { text: `${b} units`, value: b, why: `It is one of the levels, so a state that is all in this level has it. Mixtures of ${a} and ${c} can have it as well.`, mistake: "one-case-for-all", work: ["Each one has its own level, so nobody has an average like that."] },
          ],
          solution: ["Every state is a mixture of the three levels, and its average weighs them with chances that add up to 1.", `If all the weight is on ${a}, the average is ${a}. If all of it is on ${c}, the average is ${c}. Any other weights give something in between.`, `So everything from ${a} to ${c} is possible, and ${num(right)} is not.`],
          sense: "It is like the ages in a family: the average age is never below the youngest and never above the oldest.",
          // Weigh the levels in all ways and see which claim is never reached.
          proof: () => { const claims = [right, mean, near, b], hit = new Set<number>(); for (let i = 0; i <= 200; i++) for (let k = 0; k <= 200 - i; k++) { const e = (a * i + b * k + c * (200 - i - k)) / 200; claims.forEach((x) => { if (Math.abs(x - e) < 0.05) hit.add(x); }); } return claims.filter((x) => !hit.has(x)).reduce((p, x) => p + x, 0); },
        };
      }
      const ATOMS = [["the electron of hydrogen", 13.6, -27.2], ["the one electron of a helium ion", 54.4, -108.8], ["the one electron left on a lithium nucleus", 122.4, -244.8], ["the two electrons of helium", 108.8, -183.6], ["the two electrons of a lithium ion", 244.8, -438.6], ["the two electrons of a beryllium ion", 435.2, -802.4], ["an electron and a positron that circle each other", 6.8, -13.6]] as const;
      const TRAPS = ["an ion held in the middle of a trap", "an atom held by laser light", "a hydrogen atom that swings in a molecule", "an electron held in a tiny round island in a chip"] as const;
      /** Works out both energies of a bell-shaped or pointed cloud by adding up thin shells, and says how they change when it is stretched. */
      const stretched = (k: number, spring: boolean): Pair => {
        const f = (x: number, s: number) => Math.exp(spring ? -((x / s) ** 2) / 2 : -x / s), parts = (s: number): Pair => {
          let all = 0, bend = 0, pull = 0;
          for (let i = 0; i < 3000; i++) { const x = ((i + 0.5) * 20 * s) / 3000, w = spring ? 1 : x * x, h = 1e-4 * s, steep = (f(x + h, s) - f(x - h, s)) / (2 * h); all += w * f(x, s) ** 2; bend += w * steep ** 2; pull += w * f(x, s) ** 2 * (spring ? x * x : 1 / x); }
          return [bend / all, pull / all];
        };
        const [one, two] = [parts(1), parts(k)];
        return [two[0] / one[0], two[1] / one[1]];
      };
      const spring = r.chance(0.4), [atom, T1, V1] = r.pick(ATOMS), before = level === 3 ? r.pick([1, 0.5, 0.8, 1.25, 2, 2.5]) : 1;
      const T = spring ? r.int(2, 30) : T1 / before ** 2, V = spring ? r.pick([1, 1, 2, 3, 4, 0.5, 0.25]) * T : V1 / before, unit = spring ? "units" : "eV", of = (x: number) => (spring && round(x, 5) === 1 ? "unit" : unit), thing = spring ? r.pick(TRAPS) : atom;
      const tell = `A guessed cloud for ${thing} has ${num(T)} ${of(T)} of energy of motion and ${num(V)} ${of(V)} ${spring ? "of potential energy, which grows with the square of the distance from the middle" : "from the electric forces"}, ${sum(T, V)} = ${num(T + V, 5)} ${unit} in all.`;
      if (level === 2) {
        const k = r.pick([0.5, 0.8, 1.25, 1.5, 2, 2.5, 3, 4, 5]), pull = spring ? V * k * k : V / k, value = T / (k * k) + pull, wide = k > 1;
        if (Math.abs(value) < 0.02 * T) return null;
        return {
          question: `${tell} Now try the same cloud, ${wide ? "stretched" : "squeezed"} to ${num(k)} times its width. What is its average energy?`,
          right: { value, why: `The motion becomes ${num(T)} / ${num(k)}² = ${num(T / (k * k), 4)}, and the other part ${num(V)} ${spring ? `× ${num(k)}²` : `/ ${num(k)}`} = ${num(pull, 4)}. Together ${num(value, 4)} ${unit}.` },
          wrong: [
            { value: spring ? T / k + V * k : T / k + V / k, why: `You let the energy of motion change evenly. But ${wide ? "a cloud twice as wide bends four times less" : "a cloud half as wide bends four times more"}, so it goes with the square.`, mistake: "grows-evenly", work: [`${num(T)} / ${num(k)} = ${num(T / k, 4)}`, `${num(T / k, 4)} ${plus(spring ? V * k : V / k, 4)} = ${num(spring ? T / k + V * k : T / k + V / k, 4)}`] },
            { value: T + pull, why: "The width changes the bend of the wave as well, and with it the energy of motion.", mistake: "one-term-only", work: [`${num(T)} ${plus(pull, 4)} = ${num(T + pull, 4)}`] },
            { value: T / (k * k) + V, why: "You changed only the energy of motion. The distances have changed too, and the other part depends on them.", mistake: "one-term-only", work: [`${num(T / (k * k), 4)} ${plus(V, 4)} = ${num(T / (k * k) + V, 4)}`] },
            { value: spring ? T / (k * k) + V * k : (T + V) / (k * k), why: spring ? "This energy goes with the square of the distance, not evenly with it." : "The electric energy goes with 1 / distance, not with the square of it.", mistake: "grows-evenly", work: [spring ? `${num(T / (k * k), 4)} + ${num(V * k, 4)} = ${num(T / (k * k) + V * k, 4)}` : `${num(T + V, 5)} / ${num(k)}² = ${num((T + V) / (k * k), 4)}`] },
          ],
          typed: { unit, hint: `Change the two parts one by one. The motion goes with 1 / (stretch)², the other part with ${spring ? "(stretch)²" : "1 / (stretch)"}.` },
          solution: [
            `Energy of motion: at ${num(k)} times the width the slopes are ${num(k)} times ${wide ? "gentler" : "as steep"}, and they change over ${num(k)} times the way. So the bend, and with it this energy, is divided by ${num(k)}² = ${num(k * k)}: ${num(T)} / ${num(k * k)} = ${num(T / (k * k), 4)} ${of(T / (k * k))}.`.replace(`are ${num(k)} times as steep`, `are ${num(1 / k)} times as steep`),
            spring ? `The other part: every distance is multiplied by ${num(k)}, and this energy goes with the square: ${num(V)} × ${num(k * k)} = ${num(pull, 4)} ${of(pull)}.` : `Electric energy: it goes with 1 / distance, and every distance is multiplied by ${num(k)}: ${num(V)} / ${num(k)} = ${num(pull, 4)} eV.`,
            `Together: ${sum(T / (k * k), pull)} = ${num(value, 4)} ${unit}.`,
          ],
          sense: value > T + V ? `That is higher than ${num(T + V, 5)} ${unit}, so the first guess was the better one.` : `That is lower than ${num(T + V, 5)} ${unit}, so it is a better guess than the first one.`,
          proof: () => { const [m, p] = stretched(k, spring); return T * m + V * p; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.int(3, 9), w = r.int(1, 4), b = a + r.int(0, 6), eps = r.pick([0.1, 0.15, 0.2, 0.25, 0.3]), top = a - 2 * eps * w + eps * eps * b, value = top / (1 + eps * eps);
        // Whoever says that nothing changes must be told so, not counted as right.
        if (Math.abs(value - a) < 0.065 * a) return null;
        const over = (x: number) => `${num(x, 5)} / ${num(1 + eps * eps, 5)} = ${num(x / (1 + eps * eps), 4)}`, what = r.pick(["a molecule", "an electron in a trap", "an atom in a crystal", "a nucleus"]);
        return {
          question: `You guess a state |1⟩ for ${what}. Its average energy is ${a} units. The energy operator makes ${a} |1⟩ + ${w === 1 ? "" : `${w} `}|χ⟩ of it, where |χ⟩ excludes |1⟩ and has an average energy of ${b} units itself. Now mix in a little: |1⟩ − ${num(eps)} |χ⟩. What is the average energy of this state?`,
          right: { value, why: `The sandwich gives ${a} − 2 × ${num(eps)} × ${w} + ${num(eps)}² × ${b} = ${num(top, 5)}. The chances add up to 1 + ${num(eps)}² = ${num(1 + eps * eps, 5)}, so divide by that.` },
          wrong: [
            { value: (a + 2 * eps * w + eps * eps * b) / (1 + eps * eps), why: "The minus in front of the small part went missing. With a plus the average goes up instead of down.", mistake: "lost-sign", work: [`${a} + 2 × ${num(eps)} × ${w} + ${num(eps * eps, 5)} × ${b} = ${num(a + 2 * eps * w + eps * eps * b, 5)}`, over(a + 2 * eps * w + eps * eps * b)] },
            { value: (a - eps * w + eps * eps * b) / (1 + eps * eps), why: "The crossing product is there twice, once in each direction. You counted it once.", mistake: "one-term-only", work: [`${a} − ${num(eps)} × ${w} + ${num(eps * eps, 5)} × ${b} = ${num(a - eps * w + eps * eps * b, 5)}`, over(a - eps * w + eps * eps * b)] },
            { value: a, why: `A little of |χ⟩ does change the average, because H itself makes some |χ⟩ out of |1⟩.`, mistake: "one-case-for-all", work: ["The first state was already the best one."] },
            { value: (a + eps * eps * b) / (1 + eps * eps), why: "You left out both products that cross over. They are what brings the average down.", mistake: "one-term-only", work: [`${a} + ${num(eps * eps, 5)} × ${b} = ${num(a + eps * eps * b, 5)}`, over(a + eps * eps * b)] },
          ],
          typed: { unit: "units", hint: "Multiply out the sandwich. There are four terms: one without the small number, two with it, one with its square. Then divide by the sum of the chances." },
          solution: [
            `The sandwich has four terms. ⟨1| H |1⟩ is ${a}.`,
            `The two that cross over are −${num(eps)} × ${w} each, because ⟨χ| H |1⟩ is ${w} and ⟨1| H |χ⟩ is its star. Together that is −${num(2 * eps * w)}.`,
            `The last one is ${num(eps)}² × ${b} = ${num(eps * eps * b, 5)}. The sum is ${num(top, 5)}.`,
            `The squares of the two amplitudes add up to 1 + ${num(eps * eps, 5)} = ${num(1 + eps * eps, 5)}. Divide: ${num(top, 5)} / ${num(1 + eps * eps, 5)} = ${num(value, 4)}.`,
          ],
          sense: value < a ? `It went down from ${a}. So |1⟩ was not the state with the lowest average, and it cannot have been one of definite energy.` : `The average did not go down here, because the step was too large for this |χ⟩. With a small enough step it always goes down.`,
          // The same as an ordinary table with two base states, |1⟩ and |χ⟩.
          proof: () => sandwich(real([[a, w], [w, b]]), [[1 / Math.hypot(1, eps), 0], [-eps / Math.hypot(1, eps), 0]])[0],
        };
      }
      const size = kind === 1, best = spring ? (T / V) ** 0.25 : (-2 * T) / V, bottom = spring ? 2 * Math.sqrt(T * V) : -(V * V) / (4 * T);
      if (Math.abs(best - 1) < 0.07 && size || (spring && T === V) || (!spring && Math.abs(best - 1) < 1e-9)) return null;
      const energy = (k: number) => T / (k * k) + (spring ? V * k * k : V / k);
      const hunt = () => { let at = 1; for (let step = 0.1; step > 1e-7; step /= 2) while (true) { if (energy(at + step) < energy(at)) at += step; else if (at > 2 * step && energy(at - step) < energy(at)) at -= step; else break; } return at; };
      return {
        question: `${tell} You may stretch or squeeze this cloud as you like. ${size ? "At how many times its present width is the average energy lowest?" : "How low can you get the average energy in this way?"}`,
        right: { value: size ? best : bottom, why: spring ? `The two parts are ${num(T)} / k² and ${num(V)} × k². Their product is always ${num(T * V)}, so their sum is smallest when they are equal: ${size ? `k⁴ = ${num(T)} / ${num(V)}` : `2 × √${num(T * V)} = ${num(bottom)} units`}.` : `With u = 1 / k the average is ${num(T)} u² − ${num(-V)} u. It is zero at u = 0 and at u = ${num(-V / T)}, and lowest halfway, at u = ${num(1 / best)}.` },
        wrong: size
          ? [
            { value: spring ? Math.sqrt(T / V) : -T / V, why: spring ? "That is the square of the width that you want. One more root is needed." : "At this width the two parts cancel, and the average is zero. The lowest place is at a larger width.", mistake: "stopped-early", work: [spring ? `k² = √(${num(T)} / ${num(V)}) = ${num(Math.sqrt(T / V))}` : `${num(T)} / k² = ${num(-V)} / k`] },
            { value: 1 / best, why: "You turned it over. Compare: does this cloud need more room or less?", mistake: "wrong-place", work: [`${num(1 / best)} instead of ${num(best)}`] },
            { value: 1, why: "The cloud as it is need not be the best one. Try a slightly different width, and the average gets lower.", mistake: "one-case-for-all", work: ["The guess is already the best."] },
          ]
          : [
            { value: T + V, why: "That is the energy at the present width. Stretching or squeezing it a little brings it lower.", mistake: "one-case-for-all", work: [`${sum(T, V)} = ${num(T + V, 5)}`] },
            { value: spring ? Math.sqrt(T * V) : V / 2, why: spring ? "That is only one of the two parts. At the best width both are this large." : "You halved the electric energy at the present width. That is right only when the present width is the best one.", mistake: "one-term-only", work: [spring ? `√(${num(T)} × ${num(V)}) = ${num(Math.sqrt(T * V))}` : `${num(V)} / 2 = ${num(V / 2)}`] },
            { value: energy(1 / best), why: "That is the average at the turned-over width. You squeezed where you had to stretch, or the other way around.", mistake: "wrong-place", work: [`k = ${num(1 / best)}`, `Average there: ${num(energy(1 / best), 4)}`] },
          ],
        typed: { unit: size ? "times" : unit, hint: spring ? "At k times the width the two parts are T / k² and V × k². What happens to their product? When is a sum of two numbers with a fixed product smallest?" : "At k times the width the average is T / k² + V / k. Write u for 1 / k. Then it is a curve like a bowl. Where are its two zeros, and where is its lowest point?" },
        solution: spring
          ? [`At k times the width the energy of motion is ${num(T)} / k² and the other part is ${num(V)} × k².`, `Multiply the two: the k² cancels, and the product is always ${num(T * V)}.`, "Two numbers with a fixed product have the smallest sum when they are equal. (With the product 16: 2 and 8 make 10, but 4 and 4 only 8.)", `So ${num(T)} / k² = ${num(V)} × k², which gives k⁴ = ${num(T / V)} and k = ${num(best)}.`, `Each part is then √${num(T * V)} = ${num(Math.sqrt(T * V))}, together ${num(bottom)} units.`]
          : [`At k times the width the average is ${num(T)} / k² − ${num(-V)} / k.`, `Write u for 1 / k: ${num(T)} u² − ${num(-V)} u = u × (${num(T)} u − ${num(-V)}).`, `This is a bowl. It is zero at u = 0 and at u = ${num(-V)} / ${num(T)} = ${num(-V / T)}. Its lowest point lies halfway, at u = ${num(1 / best)}. So k = ${num(best)}.`, `Put it in: ${num(T)} × ${num(1 / best)}² − ${num(-V)} × ${num(1 / best)} = ${num(bottom)} eV.`],
        sense: spring ? "At the bottom both parts are equal. It is so for every swinging thing in its lowest state." : `At the best width the motion costs ${num(-bottom)} eV and the electric part brings ${num(2 * bottom)} eV: twice as much, as in hydrogen.${thing.includes("of helium") ? " The measured value is −79.0 eV, so this simple cloud misses only 2%." : ""}`,
        proof: () => (size ? hunt() : energy(hunt())),
      };
    },
  },
  {
    id: "slope-verb", name: "Momentum is a slope",
    spot: "A wave is given by a formula, by its slope or by its bend, and you are asked for its momentum, its energy of motion, or what an operator with a slope in it makes of it.",
    teach: [
      "Look at the thread of a screw. Follow it along the screw, and it winds around. A fine thread makes many turns in each centimeter, a coarse one few, and there are left-handed and right-handed screws. The wave e^(ikx) is such a thread: its arrow turns as you go along x. The number k says how fast, and its sign says which way.",
      "The momentum operator reads the thread. Its slope brings the k down, with an i. The ħ/i in front takes the i away and turns turns into momentum. What comes back is the same wave with the number ħk. For a thread that winds the other way the number is −ħk.",
      "A wave without an i, such as an arch or a row of hills, is two threads at once, a right-handed and a left-handed one, equally strong. So its average momentum is zero. But both threads wind, so there is energy of motion. To see that, take the slope twice. The bend is −k² times the wave for both threads, whichever way they wind.",
      "And one warning. When a slope meets a product, such as x times ψ or V times ψ, both factors change, and there are two terms. All the strange rules about order come from that second term.",
    ],
    see: {
      demo: { plot: "well" },
      guess: "Look at the wave with n = 1. On which side of the middle does it rise, and on which does it fall? What will that do to an average of wave times slope? Then compare n = 1 with n = 2: how much more energy of motion will there be, twice or four times as much?",
      saw: "It rises on the left and falls just as much on the right, so wave times slope cancels, and the average momentum is zero. With n = 2 the arches are half as wide, so the bend and the energy are four times as large. The average momentum is zero again.",
    },
    plan: [
      "Does the wave have an i in the power, or is it a plain curve? A plain curve has the average momentum zero.",
      "For the momentum take the slope once and multiply by ħ/i. For the energy of motion take the bend and multiply by −ħ²/2m.",
      "In a mixture, weigh each momentum, with its sign, with the square of its amplitude.",
      "With two verbs in a row, let the one on the right work first. If a slope meets a product, write down both terms.",
    ],
    say: {
      ask: "How can an electron in a box have energy of motion, when its average momentum is zero?",
      points: ["Its wave is a mixture of one wave to the right and one to the left", "Their momenta are equal and opposite, so the average is zero", "The energy goes with the square of the momentum", "Squares do not cancel"],
      model: "Its wave is made of two equal parts, one that runs to the right and one that runs to the left. When you average the momentum, the two cancel. But the energy goes with the square of the momentum, and a square is never negative. Both parts give the same positive energy, so nothing cancels there. The electron goes nowhere on the average, and still it moves.",
    },
    step: "A verb for the momentum",
    before: { lesson: "wave-function", what: "slopes and bends of a wave, and how Schrödinger's equation uses them" },
    make: (r, level): Made | null => {
      const MOTION = 0.0381, thing = r.pick(["An electron", "A free electron", "An electron in a wire", "An electron in a long molecule"]);
      const bend = (f: (x: number) => number, x: number) => (f(x + 1e-3) - 2 * f(x) + f(x - 1e-3)) / 1e-6;
      if (level === 1) {
        const k = r.pick([0.5, 0.8, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]), way = r.sign();
        const kind = r.int(0, 2);
        if (kind === 0) {
          const p = 1.05 * k * way, power = `e^(${way < 0 ? "−" : ""}${num(k)}i x)`;
          return {
            question: `${thing} has the wave ${power}, with x in nanometers. What number does the momentum operator give, in units of 10⁻²⁵ kg·m/s? (ħ = 1.05 × 10⁻³⁴ in standard units, and 1 nm = 10⁻⁹ m.)`,
            right: { value: p, why: `The slope brings down ${way < 0 ? "−" : ""}${num(k)}i, and ħ/i leaves ħ × ${inside(way * k)} per nanometer. That is ${num(p)} × 10⁻²⁵ kg·m/s.` },
            wrong: [
              { value: way * k, why: `That is how fast the arrow turns, in radians for each nanometer. Multiply by ħ to get a momentum.`, mistake: "stopped-early", work: [`The number in front of x is ${num(way * k)}.`] },
              { value: -p, why: "The sign in the power was lost or turned. It says which way the wave runs.", mistake: "lost-sign", work: [`1.05 × ${inside(-way * k)} = ${num(-p)}`] },
              { value: 6.63 * k * way, why: "You used h. It goes with full turns. The k in the wave counts radians, and those go with ħ.", mistake: "wrong-place", work: [`6.63 × ${inside(way * k)} = ${num(6.63 * k * way)}`] },
            ],
            typed: { unit: "× 10⁻²⁵ kg·m/s", hint: "Take the slope of the wave: what comes down in front? Then multiply by ħ/i." },
            solution: [`The slope of ${power} is ${way < 0 ? "−" : ""}${num(k)}i times the same wave.`, `Multiply by ħ/i. The i cancels, and the wave comes back with the number ħ × ${inside(way * k)} per nanometer.`, `Per meter that is ${num(way * k)} × 10⁹, and 1.05 × 10⁻³⁴ × ${inside(way * k)} × 10⁹ = ${num(p)} × 10⁻²⁵ kg·m/s.`],
            sense: `The speed is this divided by the mass of the electron, 9.1 × 10⁻³¹ kg: about ${num(Math.abs(p) / 9.109 * 1000, 2)} km/s${way < 0 ? ", toward minus x" : ""}. For an electron that is ordinary.`,
            // De Broglie: h divided by the length of one full turn.
            proof: () => { let turned = 0, x = 0; while (turned < 2 * Math.PI) { x += 1e-5; turned += k * 1e-5; } return ((way * 2 * Math.PI * 1.05e-34) / (x * 1e-9)) * 1e25; },
          };
        }
        if (kind === 1) {
          const x = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5]), h = r.pick([0.12, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7]) * way, near = r.pick([0.8, 0.9, 1.1, 1.2]) * h;
          return {
            question: `At the place x = ${num(x)} a wave has the value ${num(h)}. A little farther on, at x = ${num(x + 0.5)}, it has ${num(near)}. The operator X, the one for the position, works on this wave. What is the value of the new wave at x = ${num(x)}?`,
            right: { value: x * h, why: `X multiplies the wave at each place by the x of that place: ${num(x)} × ${inside(h)} = ${num(x * h)}.` },
            wrong: [
              { value: h, why: "X does something to the wave. At every place it multiplies by that x.", mistake: "one-case-for-all", work: ["The wave stays as it is."] },
              { value: x, why: "That is the place itself. The operator multiplies the wave by it.", mistake: "stopped-early", work: [`X = ${num(x)}`] },
              { value: x * h * h, why: "You used the square of the wave. That belongs to the chance and to the average place. The operator works on the wave itself.", mistake: "amplitude-as-chance", work: [`${num(x)} × ${inside(h)}² = ${num(x * h * h)}`] },
              { value: (near - h) / 0.5, why: "That is the slope of the wave. The slope belongs to the momentum operator, not to X.", mistake: "wrong-place", work: [`(${num(near)} − ${inside(h)}) / 0.5 = ${num((near - h) / 0.5)}`] },
            ],
            typed: { unit: "", hint: "X only multiplies. By what, at this place?" },
            solution: ["The operator X multiplies the wave by x, at each place by its own x.", `At x = ${num(x)} the value ${num(h)} becomes ${num(x)} × ${inside(h)} = ${num(x * h)}.`],
            sense: "Far out X makes the wave larger, and near x = 0 it makes it small. So the shape changes, unless the wave sits at one single place.",
            // The average place needs ψ* (Xψ) = x |ψ|². Divide the wave out of it again.
            proof: () => (x * h ** 2) / h,
          };
        }
        const letter = r.pick(["x", "y", "z"]), waves: [string, (q: number) => C, string, string][] = [
          [`e^(${way < 0 ? "−" : ""}${num(k)}i ${letter})`, (q) => [Math.cos(k * q), way * Math.sin(k * q)], "", ""],
          [`cos(${num(k)}${letter})`, (q) => [Math.cos(k * q), 0], "Its slope is a sine, and that is another wave. A cosine is two waves at once, one each way, so its momentum is either one or the other.", "one-term-only"],
          [`sin(${num(k)}${letter})`, (q) => [Math.sin(k * q), 0], "Its slope is a cosine, and that is another wave. A sine is two waves at once, one each way, so its momentum is either one or the other.", "one-term-only"],
          [`${num(k)}${letter}`, (q) => [k * q, 0], "Its slope is the same number everywhere, that is true. But the wave itself is not, so the slope is no fixed multiple of it.", "stopped-early"],
          [`e^(−${num(k)}${letter})`, (q) => [Math.exp(-k * q), 0], "It does come back from the slope, but with ħ/i in front the number would have an i in it. No meter shows that. This wave belongs to the inside of a wall.", "lost-sign"],
        ];
        const wrong = r.some(waves.slice(1), 3);
        return {
          question: `Which of these waves has one definite momentum along ${letter}?`,
          right: { text: waves[0][0], value: waves[0][0], why: `The momentum operator gives it back unchanged, with the ordinary number ${num(way * k)} ħ.` },
          wrong: wrong.map(([text, , why, mistake]) => ({ text, value: text, why, mistake })),
          solution: ["A definite momentum means that the operator (ħ/i) × slope gives back the same wave, times an ordinary number.", `The slope of ${waves[0][0]} is ${way < 0 ? "−" : ""}${num(k)}i times the wave itself, and ħ/i takes the i away. The number is ${num(way * k)} ħ.`, "The others either turn into another wave, or come back with an i in the number."],
          sense: `The chance to find the particle is the same everywhere for this wave. A definite momentum along ${letter} leaves the place along ${letter} quite open.`,
          // At a few places divide −i times the slope by the wave. It must be the same ordinary number each time.
          proof: () => [waves[0], ...wrong].filter(([, f]) => { const at = [0.13, 0.31, 0.57].map((q) => { const w = f(q), s: C = [slope((u) => f(u)[0], q), slope((u) => f(u)[1], q)], n = times([s[1], -s[0]], star(w)), d = w[0] ** 2 + w[1] ** 2; return [n[0] / d, n[1] / d]; }); return at.every((n) => Math.abs(n[1]) < 1e-3 * k && Math.abs(n[0] - at[0][0]) < 1e-3 * k); }).map(([text]) => text).join("; "),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [c1, c2] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), k1 = r.int(1, 9), k2 = r.not(-9, 9, [0, k1]), p1 = c1 * c1, p2 = c2 * c2, value = p1 * k1 + p2 * k2;
          if (Math.abs(value) < 0.2) return null;
          const wave = (k: number) => `e^(${k === 1 ? "" : k === -1 ? "−" : num(k)}i x)`;
          return {
            question: `${thing} has a wave that is a mixture of two pure waves: ${c1} times ${wave(k1)} and ${c2} times ${wave(k2)}, with x in nanometers. The squares of ${c1} and ${c2} add up to 1. What is its average momentum, in units of ħ per nanometer?`,
            right: { value, why: `The pure waves have the momenta ${num(k1)} and ${num(k2)}. Weighed with the squares: ${num(p1, 5)} × ${k1} ${k2 < 0 ? "−" : "+"} ${num(p2, 5)} × ${Math.abs(k2)} = ${num(value, 4)}.` },
            wrong: [
              { value: tidy(c1 * k1 + c2 * k2), why: "You weighed with the amplitudes. The chances are their squares.", mistake: "amplitude-as-chance", work: [`${c1} × ${k1} ${k2 < 0 ? "−" : "+"} ${c2} × ${Math.abs(k2)} = ${num(tidy(c1 * k1 + c2 * k2), 4)}`] },
              { value: p1 * k1 + p2 * Math.abs(k2), why: "The second wave runs the other way. Its momentum counts as minus.", mistake: "lost-sign", work: [`${num(p1, 5)} × ${k1} + ${num(p2, 5)} × ${Math.abs(k2)} = ${num(p1 * k1 + p2 * Math.abs(k2), 4)}`] },
              { value: (k1 + k2) / 2, why: "That would be right if both waves were equally strong.", mistake: "one-term-only", work: [`(${sum(k1, k2)}) / 2 = ${num((k1 + k2) / 2)}`] },
              { value: c1 > c2 ? k1 : k2, why: "That is the momentum of the stronger wave alone. It comes up most often, and the other one comes up too.", mistake: "one-term-only", work: [`The larger amplitude is ${Math.max(c1, c2)}.`] },
            ],
            typed: { unit: "ħ/nm", hint: "Each pure wave has a definite momentum, which stands in its power. What are the chances for the two?" },
            solution: [`P gives ${wave(k1)} back with the number ${num(k1)} ħ, and ${wave(k2)} with ${num(k2)} ħ. So these are the two definite momenta.`, `Their chances are the squares: ${c1}² = ${num(p1, 5)} and ${c2}² = ${num(p2, 5)}.`, `Average: ${num(p1, 5)} × ${k1} + ${num(p2, 5)} × ${inside(k2)} = ${num(value, 4)}, in units of ħ per nanometer.`],
            sense: "One single measurement gives one of the two pure values. The average lies between them.",
            // The sandwich itself, added up over a stretch in which both waves close: ψ* times −i times the slope.
            proof: () => { let top = 0, all = 0; for (let i = 0; i < 2000; i++) { const x = (2 * Math.PI * i) / 2000, w: C = [c1 * Math.cos(k1 * x) + c2 * Math.cos(k2 * x), c1 * Math.sin(k1 * x) + c2 * Math.sin(k2 * x)], s: C = [-c1 * k1 * Math.sin(k1 * x) - c2 * k2 * Math.sin(k2 * x), c1 * k1 * Math.cos(k1 * x) + c2 * k2 * Math.cos(k2 * x)]; top += times(star(w), [s[1], -s[0]])[0]; all += w[0] ** 2 + w[1] ** 2; } return top / all; },
          };
        }
        const k = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]), V = r.pick([0, 0, 0.5, 1, 1.5, 2, 3, -1, -2, -3]), motion = MOTION * k * k, plain = r.chance(0.6), power = plain ? r.pick([`sin(${num(k)}x)`, `cos(${num(k)}x)`]) : `e^(${num(k)}i x)`, value = kind === 1 ? motion : motion + V;
        if (Math.abs(value) < 0.05 || (kind === 2 && V === 0)) return null;
        return {
          question: kind === 1
            ? `${thing} has the wave ${power}, with x in nanometers. What is its average energy of motion, in eV? For an electron ħ²/2m is 0.0381 eV times a square nanometer.`
            : `In a stretch of a wire the potential energy of an electron is ${num(V)} eV everywhere, and its wave there is ${power}, with x in nanometers. What does H = P²/2m + V give: what is its energy in eV? For an electron ħ²/2m is 0.0381 eV times a square nanometer.`,
          right: { value, why: `The bend is −${num(k * k)} times the wave, for the ${num(k)} comes down twice. So the energy of motion is 0.0381 × ${num(k * k)} = ${num(motion)} eV.${kind === 2 ? ` With V that makes ${num(value)} eV.` : ""}` },
          wrong: [
            { value: MOTION * k + (kind === 2 ? V : 0), why: "The slope has to be taken twice, so the number comes down twice.", mistake: "grows-evenly", work: [`0.0381 × ${num(k)} = ${num(MOTION * k)}`] },
            ...(kind === 2 ? [{ value: motion, why: "That is the energy of motion alone. H has a second part, V.", mistake: "one-term-only", work: [`0.0381 × ${num(k * k)} = ${num(motion)}`] }, { value: V - motion, why: "The bend is minus k² times the wave, and in front of it stands another minus. Together they make a plus.", mistake: "lost-sign", work: [`${num(V)} − ${num(motion)} = ${num(V - motion)}`] }] : [{ value: 0, why: plain ? "The average momentum is zero, but the energy goes with the square of the momentum. Both ways of running cost energy." : "The chance is the same everywhere, but the arrow turns, and that is motion.", mistake: "cancel-means-none", work: ["The average momentum is zero, so nothing moves."] }]),
            { value: k * k, why: "That is k², the size of the bend. It still has to be multiplied by ħ²/2m.", mistake: "stopped-early", work: [`${num(k)}² = ${num(k * k)}`] },
          ],
          typed: { unit: "eV", hint: "Take the slope twice. What stands in front of the wave then? Multiply by −ħ²/2m." },
          solution: [
            `P² means: take the slope twice and multiply by ħ/i twice, which is −ħ² in all. So the energy of motion is −ħ²/2m times the bend.`,
            `The bend of ${power} is −${num(k * k)} times the wave itself. ${plain ? "(Taken twice, the slope brings a sine or cosine back with a minus.)" : "(The i comes down twice, and i × i is −1.)"}`,
            `Minus times minus is plus: 0.0381 × ${num(k * k)} = ${num(motion)} eV.`,
            ...(kind === 2 ? [`V only multiplies the wave by ${num(V)}. So the energy is ${num(motion, 5)} ${plus(V)} = ${num(value, 5)} eV.`] : []),
          ],
          sense: `One full turn of the wave is ${num((2 * Math.PI) / k, 2)} nm long. ${k > 6 ? "Short waves cost much energy." : "An energy of this size is usual for electrons in such small things."}`,
          // Measure the bend from three neighboring points of the wave.
          proof: () => { const f = (x: number) => Math.cos(k * x), x = 0.1 / k; return (-MOTION * bend(f, x)) / f(x) + (kind === 2 ? V : 0); },
        };
      }
      const kind = r.int(0, 3), c = r.pick([0.2, 0.5, 1, 2, 3]), n = r.int(2, 4), a = r.pick([0.5, 1, 2, 3]), psi = (x: number) => c * x ** n, name = `${c === 1 ? "" : num(c)}x${["", "", "²", "³", "⁴"][n]}`;
      if (kind === 3) {
        const E = r.pick([1, 1.5, 2, 2.5, 3, 4]), q = r.pick([2, 3, 4, 5, 6, 8, 10]), value = E + MOTION * q * q;
        return {
          question: `Inside a wall the wave of an electron dies away as e^(−${q}x), with x in nanometers. Its energy is ${num(E)} eV. How high is the wall, that is, what is V inside it? H = P²/2m + V, and for an electron ħ²/2m is 0.0381 eV times a square nanometer.`,
          right: { value, why: `The bend is +${q * q} times the wave. So P²/2m gives −0.0381 × ${q * q} = −${num(MOTION * q * q)} eV, and V must be ${num(E)} + ${num(MOTION * q * q)} = ${num(value)} eV.` },
          wrong: [
            { value: E - MOTION * q * q, why: "You counted the first part as plus. For a wave that dies away the bend has the same sign as the wave, so this part is below zero.", mistake: "lost-sign", work: [`${num(E)} − ${num(MOTION * q * q)} = ${num(E - MOTION * q * q)}`] },
            { value: E + MOTION * q, why: "The slope is taken twice, so the number comes down twice.", mistake: "grows-evenly", work: [`${num(E)} + 0.0381 × ${q} = ${num(E + MOTION * q)}`] },
            { value: MOTION * q * q, why: `That is how far the wall reaches above the energy of the electron. The ${num(E)} eV come on top.`, mistake: "stopped-early", work: [`0.0381 × ${q * q} = ${num(MOTION * q * q)}`] },
          ],
          typed: { unit: "eV", hint: "Let H work on the wave. The slope brings down the number in the power, with its sign. Take it twice." },
          solution: [`The slope of e^(−${q}x) is −${q} times the wave. The bend is (−${q}) × (−${q}) = ${q * q} times the wave.`, `P²/2m is −ħ²/2m times the bend: −0.0381 × ${q * q} = −${num(MOTION * q * q)} eV. It is below zero, which no ball could manage.`, `H must give the energy: −${num(MOTION * q * q)} + V = ${num(E)}.`, `So V = ${num(E)} + ${num(MOTION * q * q)} = ${num(value)} eV.`],
          sense: "The wall is higher than the energy of the electron. That is why the wave dies away in it instead of running on.",
          proof: () => solve((V) => (-MOTION * bend((x) => Math.exp(-q * x), 0.2)) / Math.exp(-q * 0.2) + V - E, 0, 200),
        };
      }
      if (a === 0.5 && n === 4) return null;
      const V2 = r.int(2, 6), tasks = [
        { q: `First x and then S, or first S and then x. By how much is S(xψ) larger than x(Sψ) at x = ${num(a)}?`, value: psi(a), one: (n + 1) * psi(a), half: n * psi(a), proof: () => slope((x) => x * psi(x), a) - a * slope(psi, a),
          rule: `The slope of x ψ has two terms: x × slope of ψ, and ψ itself, because x has the slope 1.`, left: `The first term is just x(Sψ). So the difference is ψ, at every place.`, last: `At x = ${num(a)}: ${name} = ${num(psi(a), 4)}.`, first: `S(xψ) alone: ${num((n + 1) * psi(a), 4)}`, second: `x(Sψ) alone: ${num(n * psi(a), 4)}`, halfWhy: "That is one of the two orders by itself. The question is how far they lie apart." },
        { q: `Now take the slope twice. By how much is S(S(xψ)) larger than x(S(Sψ)) at x = ${num(a)}?`, value: 2 * c * n * a ** (n - 1), one: c * n * a ** (n - 1), half: c * (n + 1) * n * a ** (n - 1), proof: () => bend((x) => x * psi(x), a) - a * bend(psi, a),
          rule: "Let x hop over the slopes one by one. Each time a slope passes over x, one extra term is left, because x itself changes.", left: "There are two slopes, so there are two hops. Each leaves the slope of ψ behind. The difference is 2 × slope of ψ.", last: `The slope of ${name} at x = ${num(a)} is ${num(c * n * a ** (n - 1), 4)}. Twice that is ${num(2 * c * n * a ** (n - 1), 4)}.`, first: `One hop: ${num(c * n * a ** (n - 1), 4)}`, second: `S(S(xψ)) alone: ${num(c * (n + 1) * n * a ** (n - 1), 4)}`, halfWhy: "That is the first order by itself. The other one has still to be taken away." },
        { q: `Now let V be the potential energy ${V2}x². By how much is S(Vψ) larger than V(Sψ) at x = ${num(a)}?`, value: 2 * V2 * a * psi(a), one: V2 * a * a * psi(a), half: slope((x) => V2 * x * x * psi(x), a), proof: () => slope((x) => V2 * x * x * psi(x), a) - V2 * a * a * slope(psi, a),
          rule: "V ψ is a product, so its slope has two terms: V × slope of ψ, and slope of V × ψ.", left: "The first term is just V(Sψ). So the difference is the slope of V, times ψ.", last: `At x = ${num(a)} the slope of ${V2}x² is ${num(2 * V2 * a)}, and ψ is ${num(psi(a), 4)}. The product is ${num(2 * V2 * a * psi(a), 4)}.`, first: `V × ψ = ${num(V2 * a * a)} × ${num(psi(a), 4)} = ${num(V2 * a * a * psi(a), 4)}`, second: `S(Vψ) alone: ${num((n + 2) * V2 * a * psi(a), 4)}`, halfWhy: "That is one of the two orders by itself. The question is how far they lie apart." },
      ][kind];
      return {
        question: `Write S for the verb “take the slope”. (Times ħ/i it would be the momentum.) Let it work on the wave ψ = ${name}. ${tasks.q}`,
        right: { value: tasks.value, why: `${tasks.left} ${tasks.last}` },
        wrong: [
          { value: 0, why: "For numbers the order would not matter. Here a slope meets a product, and both factors of a product change.", mistake: "verbs-as-numbers", work: ["The same two verbs, so the same result."] },
          ...(kind === 0 ? [] : [{ value: tasks.one, why: kind === 1 ? "There are two slopes, and x has to pass both of them. You counted one." : "You multiplied by V itself. What is left over is the slope of V.", mistake: kind === 1 ? "one-term-only" : "stopped-early", work: [tasks.first] }]),
          { value: tasks.half, why: tasks.halfWhy, mistake: "stopped-early", work: [tasks.second] },
          ...(kind === 0 ? [{ value: tasks.one, why: tasks.halfWhy, mistake: "stopped-early", work: [tasks.first] }] : []),
        ],
        typed: { unit: "", hint: "Work out both orders on this ψ and subtract. Remember that a product has two slopes." },
        solution: ["Work from right to left, and keep in mind that in a product both factors change.", tasks.rule, tasks.left, tasks.last],
        sense: ["Put ħ/i back in front of the slope, and this left-over term becomes X P − P X = iħ. It is ψ itself, whatever wave you take.", "Put ħ/i back in front of each slope, and these two hops become the law that the middle moves with momentum / mass.", "Put ħ/i back in front of the slope, and this left-over slope of V becomes the force in F = m a."][kind],
        proof: tasks.proof,
      };
    },
  },
  {
    id: "order", name: "Does the order matter?", concept: true,
    spot: "Two operators, or an operator and H, are compared. You are asked what can be known together, what stays the same as time goes on, or whether an average moves.",
    teach: [
      "Two people get dressed in the same room. If one puts on a hat and the other ties a shoe, it makes no difference who goes first. If both want the same shoe, it does. Operators are like that. A slope along y does not touch a factor x, so Y-things and X-things get along. A slope along x meets the x and changes it, so there the order counts.",
      "If the order of two operators makes no difference, there are states in which both have a definite answer. If it makes a difference that is never zero, as for X and P along the same line, there are none.",
      "Now take H as one of the two. H is the verb that goes with waiting. If “ask A” and “wait” may change places, then waiting does nothing to the answers about A. So its average stays as it is, in every state. That is what a conservation law is. To find such an A, look for something that you can do to the whole world without changing H: shift it along a line where nothing depends on the place, or turn it when everything is round.",
      "There is a second way for an average to stand still. In a state with one definite energy all the arrows turn together, and nothing that you can measure changes at all, whatever A is. For something to move, two energies must be mixed.",
    ],
    see: {
      demo: { plot: "twobells" },
      guess: "Place and momentum along the same line are the pair whose order matters. Make the bell for the place narrow, at 0.3. What will the bell for the momentum do? Can you get both of them narrow?",
      saw: "With the spread in place at 0.3 the spread in momentum grows to 1.67. However you set the slider, the product stays at 0.50 ħ. No setting makes both narrow, because no state has a definite answer to both.",
    },
    plan: [
      "Name the two operators.",
      "Do they touch the same line? A place and the momentum along the same line do not get along, nor do two parts of the angular momentum. Most other pairs do.",
      "If one of them is H, ask what can be shifted or turned without changing H. The matching quantity keeps its average in every state.",
      "If the state has one definite energy, no average moves, whatever the quantity is.",
    ],
    say: {
      ask: "What does it mean for a quantity that its operator can be exchanged with H?",
      points: ["Asking first and waiting then gives the same as the other way around", "Its average never changes, in any state", "That is a conservation law", "It can be known exactly together with the energy"],
      model: "H is the operator that goes with waiting. If I can exchange it with the operator of a quantity, then waiting does nothing to the answers about that quantity. So its average stays the same for all time, whatever state I start with. We call such a thing conserved. It can also be known exactly at the same time as the energy.",
    },
    step: "Two ways to stand still",
    before: { lesson: "symmetry-and-conservation", what: "how a symmetry of the laws keeps something the same" },
    make: fromCases({
      1: [
        (r) => {
          const [a, b, c] = r.shuffle(["x", "y", "z"]), thing = r.pick(["An electron", "A neutron", "A proton", "A silver atom"]);
          const [right, why] = r.pick([[`Its position along ${a} and its momentum along ${b}`, `A slope along ${b} does not notice a factor ${a}. So the order makes no difference.`], [`Its momentum along ${a} and its momentum along ${b}`, "A slope of a slope is the same in either order. Both may be definite at once."], [`Its position along ${a} and its position along ${c}`, "Both operators only multiply, and factors may be exchanged. Both may be definite at once."]] as const);
          return {
            question: `${thing} flies through a wide empty chamber. Which two things can it have exactly, both at the same time?`,
            right: [right, why],
            wrong: [[`Its position along ${b} and its momentum along ${b}`, `Along the same line the slope meets the factor ${b} and changes it. The two orders differ by iħ, and so no state has both.`, "verbs-as-numbers"], ["No two things at all", "Only pairs whose order matters exclude each other. All other pairs can be known together.", "nothing-exact"]],
            solution: ["Two things can be known together if their operators may be exchanged.", `Position multiplies by a coordinate, and momentum takes a slope. They disturb each other only along the same line.`, `So the pair along ${b} and ${b} is out. ${right.replace("Its position", "The position").replace("Its momentum", "The momentum").replaceAll("its ", "the ")} get along, and there are states with both.`],
            sense: "Uncertainty is a rule about certain pairs. It is not a fog over everything.",
            because: "Such a state can be written down: a wave that is a product of one factor for each line, with each factor made for its own definite answer.",
          };
        },
        (r) => {
          const [good, reason] = r.pick([["Walk 3 m east, and walk 4 m north", "either way you end at the same spot"], ["Add 5, and add 7", "either way 12 has been added"], ["Double, and triple", "either way the number has grown six times"], ["Turn a book by 30° on a table, and turn it by 50° the same way on the table", "either way it has turned by 80°"], ["Take the slope along x, and multiply by y", "as you step along x, the factor y stays as it is"]] as const);
          const bad = r.some([["Add 5, and double", "Start with 1. First add, then double: 12. First double, then add: 7."], ["Walk 3 m straight ahead, and turn left", "If you turn first, you end up at another place."], ["Turn a book about its long edge, and turn it about its short edge, a quarter turn each", "Try it with a real book. It ends up lying differently."], ["Take the slope along x, and multiply by x", "The slope of the product x ψ has one more term, because x changes too."], ["Square, and add 1", "Start with 2. First square, then add: 5. First add, then square: 9."]] as const, 2);
          return {
            question: "In which of these pairs may the two verbs change places without making a difference?",
            right: [good, `It makes no difference: ${reason}.`],
            wrong: bad.map(([text, why]) => [text, why, "verbs-as-numbers"] as [string, string, string]),
            solution: ["Test each pair on something definite: do it in one order, then in the other, and compare.", `“${good}”: ${reason}.`, "In the other two pairs the first verb changes what the second one finds, and the results differ."],
            sense: "That is all there is to it: you compare two orders. For operators the thing on which you test them is a wave or a list of amplitudes.",
            because: "For the others a single example with two different results is enough to rule them out. For this pair no example of that kind can be found, because neither verb touches what the other one works on.",
          };
        },
        (r) => {
          const [where, middle] = r.pick([["The electron of a hydrogen atom is in the second level, a state of definite energy", "the nucleus"], ["An electron in a box is in its lowest state", "the middle of the box"], ["An atom is held in a trap, in the third level of the trap", "the middle of the trap"], ["An ammonia molecule is in its even state, a state of definite energy", "the plane in the middle, for the nitrogen"]] as const);
          return {
            question: `${where}. You prepare many copies, and measure the position in some of them now, in others later. What does the average position do as time goes on?`,
            right: ["It stays the same, at every moment", `In a state of definite energy all arrows turn together. No average changes, and this one stays at ${middle}.`],
            wrong: [["It moves around or to and fro, because there is energy of motion", "There is energy of motion, but it goes one way as often as the other. The cloud as a whole stands still.", "small-ball"], ["It sinks slowly to the place with the lowest energy", "Nothing in the state gives energy away here. With one definite energy nothing changes at all.", "falls-in-time"]],
            solution: ["The state has one definite energy, so every amplitude turns with the same e^(−iEt/ħ).", "In an average, amplitudes come in pairs, one with a star and one without. The turning of the one cancels the turning of the other.", "So the average stays as it was, and so does every other average."],
            sense: "That is why atoms in their lowest state do not shine: no charge swings to and fro in them.",
            because: "In the rate (i/ħ)(H A − A H) the H gives the same number E on both sides of the sandwich, so the two terms cancel, for every A.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, level] = r.pick([["a hydrogen atom in its lowest state", "−13.6 eV"], ["a helium atom in its lowest state", "−79.0 eV for its two electrons"], ["an electron in the lowest state of a box", "one definite level"], ["a cesium atom in its lowest state", "one definite level"]] as const);
          return {
            question: `${who} says: “Because of the uncertainty principle, nobody can say exactly what energy ${thing} has.” What is right?`,
            right: ["Its energy is definite, and every measurement gives the same", `It is a state of definite energy: ${level}. The principle speaks of pairs of quantities that do not get along.`],
            wrong: [["That is true, because every quantity is uncertain by at least ħ", "The rule is about a product of two spreads. One of the two alone may be as sharp as you like.", "nothing-exact"], ["Each measurement gives another energy, and only their average is exact", "In a special state every single result is the same number. The average is then the same number too.", "average-is-a-reading"]],
            solution: ["Ask which pair is meant. The uncertainty principle needs two operators whose order matters.", "Here only one quantity is asked for, the energy, and the state is a special state of its operator.", "So H gives the state back with one number, and every measurement shows this number."],
            sense: "What is uncertain in such a state is where the electron is and how it moves, not its energy.",
            because: "What takes in light from its lowest state takes in very sharp colors, always the same ones. That would be impossible if the lowest level were blurred.",
          };
        },
        (r) => {
          const thing = r.pick(["an electron", "a neutron", "a grain of dust", "a tiny drop of oil"]), who = r.pick(PEOPLE), x = r.int(1, 5), p = r.int(2, 9);
          return {
            question: `${who} wants to prepare ${thing} that is surely at x = ${x} and surely has the momentum ${p} along x, both in some unit. Can that be done?`,
            right: ["No, for such a state X P and P X would give the same, and they differ by iħ", `Both orders would give ${x} × ${p} = ${x * p} times the state. But the difference must be iħ times the state, and that is not zero.`],
            wrong: [["Yes, with good enough instruments", "The instruments are not the point. There is no such state to be prepared.", "verbs-as-numbers"], ["Yes, if the thing is heavy enough", "X P − P X = iħ holds for every mass. For heavy things it is only too small to notice.", "big-things-exempt"]],
            solution: [`“Surely at ${x}” means that X only multiplies the state by ${x}. “Surely ${p}” means that P only multiplies it by ${p}.`, `Then X P gives ${x * p} times the state, and P X as well. The difference would be zero.`, "But X P − P X is iħ for every state. So there is no state like this."],
            sense: "It is a statement about states, and it needs no clumsy measurement as a reason.",
            because: "A definite momentum is a wave that is spread evenly along the whole line, and a definite place is a spike. No wave is both.",
          };
        },
      ],
      2: [
        (r) => {
          const [place, kept, why, other] = r.pick([
            ["An electron flies through empty space, where the potential energy is the same everywhere", "Its momentum", "Shifting everything along a line changes nothing in H.", "Its position"],
            ["An electron moves in the pull of a nucleus, which is the same in all directions", "Its angular momentum", "Turning everything about the nucleus changes nothing in H.", "Its momentum"],
            ["An electron moves in a long straight pipe along z, and nothing changes along the pipe", "Its momentum along the pipe", "Shifting everything along the pipe changes nothing in H.", "Its momentum across the pipe"],
            ["An electron moves in a flat round dish, the same in all directions around the middle", "Its angular momentum about the axis of the dish", "Turning everything about that axis changes nothing in H.", "Its momentum along x"],
          ] as const);
          return {
            question: `${place}. Which average stays the same for all time, whatever the state is?`,
            right: [kept, `${why} So its operator may be exchanged with H.`],
            wrong: [[other, `H does not get along with this one, so in most states its average changes with time.`, "one-case-for-all"], ["None, since quantum mechanics only gives chances", "Single results are a matter of chance. But averages follow a strict law, and some of them do not change at all.", "nothing-exact"]],
            solution: ["An average stays the same in every state if its operator may be exchanged with H.", `Look for something that you can do without changing H. ${why}`, `The operator that goes with it is this one: ${kept.charAt(0).toLowerCase()}${kept.slice(1)}. It is conserved.`],
            sense: "It is the old link between a symmetry and something that is conserved, now read off from the order of two verbs.",
            because: "In the old mechanics the same quantity is conserved here for the same reason, and for a narrow packet the two must agree.",
          };
        },
        (r) => {
          const what = r.pick(["the spin of an atom along a magnetic field", "the angular momentum of an electron in an atom", "the momentum of a neutron in empty space", "the momentum of an electron along an endless straight pipe"]);
          return {
            question: `For ${what} somebody shows that its operator can be exchanged with H. What does that tell you?`,
            right: ["Its average stays the same for all time, in every state", "Its rate of change is the average of (i/ħ)(H A − A H), and that is zero."],
            wrong: [["Every measurement of it gives the same number, in every state", "In a mixed state the single results still differ. What stays the same is how often each of them comes.", "average-is-a-reading"], ["It is just another name for the energy", "The energy may be exchanged with H, and many other things may as well.", "one-case-for-all"], ["It cannot be measured while the energy is known", "It is the other way around: since the two may be exchanged, both can be known at once.", "nothing-exact"]],
            solution: ["The rate of change of an average is the average of (i/ħ)(H A − A H).", "If H and A may change places, this is zero in every state.", "So the average never changes. The quantity is conserved."],
            sense: "You need not solve for the state at all. The order of two verbs settles it for all states at once.",
            because: "Take the common special states of A and H as base states. Each amplitude only turns with time, so every chance for an answer of A stays as it is.",
          };
        },
        (r) => {
          const [thing, one, two] = r.pick([["An electron in a box", "the lowest state", "the second state"], ["A hydrogen atom", "the lowest level", "a level with n = 2"], ["An atom in a trap", "the lowest state", "the next state up"], ["An ammonia molecule", "the even state", "the odd state"]] as const);
          return {
            question: `${thing} is in a mixture of ${one} and ${two}, two states with different energies. What can the average position do?`,
            right: ["It can swing to and fro, at a rate set by the difference of the two energies", "The arrows of the two parts turn at different rates, so the angle between them keeps changing, and with it the average."],
            wrong: [["It stands still, because it stands still in each of the two states", "That holds for each state alone. In the mixture there are also products of the two amplitudes, and those swing.", "one-term-only"], ["It sinks to where it is in the lower state and stays there", "Left alone, the chances for the two energies never change. The swinging goes on.", "falls-in-time"]],
            solution: ["In a sandwich with two parts there are four products. Two of them stay within one part, and those do not change with time.", "The other two cross over from one part to the other. There one arrow turns faster than the other.", "So the angle between them grows all the time, and the average swings at the rate (E₂ − E₁)/ħ."],
            sense: "This is how atoms give off light: a charge swings at the rate of the difference between two levels.",
            because: "At one moment the two waves add up on the left side and cancel on the right. Half a swing later the sign between them has turned, and it is the other way around.",
          };
        },
        (r) => {
          const [thing, how] = r.pick([["a baseball", "about 5 kg·m/s of momentum"], ["a planet", "an enormous momentum"], ["a car on the highway", "about 40,000 kg·m/s of momentum"], ["a grain of sand", "a mass of a millionth of a kilogram"]] as const);
          return {
            question: `How large is the difference X P − P X for ${thing}, with ${how}?`,
            right: ["It is iħ, the same as for an electron", "The rule comes from the slope of a product. Neither the mass nor the size of the thing appears in it."],
            wrong: [["It is zero, because large things follow the old mechanics", "They follow the same rule. For them ħ is only so small beside place times momentum that nobody notices it.", "big-things-exempt"], ["It is much larger than for an electron, in step with the momentum", "The difference is a fixed amount. It does not grow with the momentum.", "grows-evenly"]],
            solution: ["Let both orders work on any wave. The parts with the slope cancel.", "What is left over is −(ħ/i) ψ, which is iħ ψ. Nothing in this depends on the thing.", `So for ${thing} it is iħ as well: 1.05 × 10⁻³⁴ in standard units.`],
            sense: "One cent matters in an empty purse and not in a bank. For an electron in an atom place times momentum is itself about ħ.",
            because: "A large thing is made of electrons, protons and neutrons. A rule that held for all the parts and not for the whole would contradict itself.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["z", "x"], ["z", "y"], ["x", "z"], ["y", "x"]] as const), m = r.pick(["ħ", "2ħ", "−ħ", "3ħ"]);
          return {
            question: `The angular momentum of an electron along ${a} has just been measured, and it is ${m}. What can be known exactly together with it?`,
            right: ["The length of the whole arrow", `Turning about ${a} does not change the length of an arrow. So the length and this part may be exchanged.`],
            wrong: [[`Its part along ${b}, which must be zero`, `If the arrow lay exactly along ${a}, that would be so. But it never does, and the part along ${b} is uncertain.`, "small-ball"], ["Nothing else about the angular momentum", "The three parts do not get along with each other. But the length does get along with each of them.", "nothing-exact"]],
            solution: [`Ask what may be exchanged with the part along ${a}. That part goes with turning about ${a}.`, `Turning about ${a} mixes the other two parts, so their operators cannot be exchanged with it.`, "The length of the arrow does not change when you turn it. So both can be definite at once."],
            sense: "That is why a state in an atom has two numbers of this kind, l for the length and m for one part, and not four.",
            because: "In hydrogen the p, d and f clouds are states with both numbers definite. They would not exist if the two could not be known together.",
          };
        },
      ],
      3: [
        (r) => {
          const [a, b, c] = r.shuffle(["x", "y", "z"]), where = r.pick(["between two charged plates", "in the field of a large flat charged wall", "in a stretch of a machine that speeds electrons up"]);
          return {
            question: `An electron flies ${where}. Its potential energy climbs evenly along ${a} and does not depend on ${b} or ${c}. Which averages stay the same, whatever its state is?`,
            right: [`Its momentum along ${b} and along ${c}`, `V does not change along ${b} and ${c}, so those slopes pass through V without leaving anything behind.`],
            wrong: [[`Its momentum along ${a}`, `Along ${a} the slope meets V and leaves the slope of V behind. That is the force, and it changes this momentum.`, "wrong-place"], ["Its momentum along all three lines, because the field is even", "An even field is still a force. Shifting along the field changes the potential energy, so H is not the same as before.", "one-case-for-all"]],
            solution: ["The energy of motion P²/2m gets along with every part of the momentum. So only V can make trouble.", `V P − P V leaves the slope of V along the line of that P. Along ${a} it is not zero, along ${b} and ${c} it is.`, `So the momentum along ${b} and along ${c} is conserved, and the one along ${a} is not.`],
            sense: "A thrown stone does the same: its motion across stays as it is, and only the motion up and down changes.",
            because: `You may shift the whole experiment along ${b} or ${c} and nothing changes. Shift it along ${a}, and the electron has another potential energy.`,
          };
        },
        (r) => {
          const n = r.pick(["lowest", "second", "third"]), thing = r.pick(["An electron in a box with hard walls", "A neutron in a box with hard walls", "An electron in a short piece of wire with hard ends"]);
          return {
            question: `${thing} is in its ${n} state. Inside, H is only P²/2m, and the energy is definite. Is the momentum definite as well?`,
            right: ["No, its wave runs both ways at once and ends at the walls", "A definite momentum needs a wave e^(ikx) that has the same strength everywhere. This wave gives now one value of P and now another, to the left as often as to the right."],
            wrong: [["Yes, because the energy fixes the momentum", "Inside the box it fixes only the square of the number k. Both signs of k are in the wave, and at the walls the wave stops.", "lost-sign"], ["Yes, it is zero, because the average is zero", "The average is zero because plus and minus cancel. The single results are scattered on both sides of zero.", "cancel-means-none"]],
            solution: ["A definite momentum would need a wave e^(ikx), which has the same strength everywhere.", "The wave in the box is a sine: one arch or several, and zero at the walls. Its bend is the same sine again, times a number, so the energy is definite.", "But its slope is a cosine, and that is another wave. P does not give the state back, so the momentum is not definite."],
            sense: "Think of a ball that runs to and fro between two walls: one speed, two directions. The wave holds both directions at once.",
            because: "The walls belong to H too. If you shift the electron along x, the walls stay where they are, so H is not the same as before, and P does not get along with it.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [atom, it] = r.pick([["hydrogen atoms", "electron"], ["trapped atoms", "atom"], ["electrons in equal boxes", "electron"]] as const);
          return {
            question: `${who} has many ${atom}, all in their lowest state, and measures where the ${it} is, in one after another. The average place stays the same from day to day. What about the single results?`,
            right: ["They are scattered as |ψ|² says, and this pattern stays the same too", "A state of definite energy keeps all its chances. The single results still differ from each other."],
            wrong: [["Every single one gives the average place", `The average belongs to the whole crowd. Each single ${it} turns up somewhere in the cloud.`, "average-is-a-reading"], ["They move around the middle as time goes on, like a clock hand", "Then the average of many copies would move as well. In this state nothing that you can measure changes with time.", "small-ball"]],
            solution: ["Place and energy do not get along, so in a state of definite energy the place is not definite.", "So the single results are spread over the whole cloud, with the chances |ψ|².", "But in such a state all arrows turn together, and |ψ|² does not change. The pattern on Friday is the pattern of Monday."],
            sense: "It is like throwing dice: the results jump about, and the chances stay the same for ever.",
            because: "If each result were the average, the cloud would be a point, and a point has no definite energy. It would have to be bent without end.",
          };
        },
        (r) => {
          const a = r.pick(["x", "y", "z"]), thing = r.pick(["An atom", "An electron in an atom", "A turning molecule with a small magnet in it"]);
          return {
            question: `${thing} is brought into a steady magnetic field along ${a}. Without the field all directions were alike. What of its angular momentum is still conserved?`,
            right: [`Only the part along ${a}`, `Turning everything about ${a} still changes nothing. Turning about another line tilts it against the field.`],
            wrong: [["All three parts, since a steady field does no work", "The energy is conserved, that is true. But the other two parts keep turning around the field.", "one-case-for-all"], ["Nothing, because a field disturbs every state", `The field singles out one line. It leaves the turning about that line free.`, "nothing-exact"]],
            solution: ["Ask which turns leave H as it was.", `Now H depends on the direction of the field. A turn about ${a} leaves that direction alone, and any other turn does not.`, `So only the operator for turning about ${a} may be exchanged with H, and that is the part along ${a}.`],
            sense: "The other two parts are not lost at random. They go around the field, like a spinning top around the vertical.",
            because: "Levels in a magnetic field are named by this one part, the number m. That works only because it keeps its value while the energy is definite.",
          };
        },
        (r) => {
          const thing = r.pick(["An electron", "A neutron", "A helium atom"]), k = r.pick([2, 3, 5]);
          return {
            question: `${thing} in empty space has a definite momentum, with the wave e^(${k}i x). Is its energy definite too?`,
            right: ["Yes, because H = P²/2m may be exchanged with P", "Taking the slope once or three times, in whatever order, is the same. The wave is special for both."],
            wrong: [["No, because a definite momentum makes everything else uncertain", "It leaves the place along x uncertain, and nothing more. The energy is made of the momentum.", "nothing-exact"], ["Only on the average, because each measurement gives another energy", "The wave comes back from H with one number, so every measurement gives that number.", "average-is-a-reading"]],
            solution: ["In empty space V is zero, so H is P²/2m.", `P gives the wave back with the number ${k} ħ. Then P² gives it back with ${k * k} ħ².`, "So the wave is a special state of both, and both answers are definite."],
            sense: "Turn it around and it need not hold: a definite energy leaves open which way the thing runs.",
            because: "P and P² are built from the same slope. No second factor stands between them that a slope could change.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["flat ground", "a slope"], ["a stretch without field", "a stretch with a field"]] as const), thing = r.pick(["A narrow packet", "The packet of an electron", "The packet of a neutron"]);
          return {
            question: `${thing} comes from a region where V is the same everywhere, like ${a}, into one where V climbs along its way, like ${b}. Where does its average momentum change?`,
            right: ["Only where V climbs, because only there V P and P V differ", "What the two orders leave behind is the slope of V. Where V is flat, nothing is left behind."],
            wrong: [["Everywhere, because a wave spreads out all the time", "It does spread. But the average momentum of a spreading packet in a flat region stays what it was.", "small-ball"], ["Nowhere, because P may always be exchanged with the energy", "P may be exchanged with P²/2m, but not with a V that changes from place to place.", "one-term-only"]],
            solution: ["The rate of change of the average of P is the average of (i/ħ)(H P − P H).", "P²/2m drops out. From V only −(slope of V) is left.", "Where V is flat, that is zero, and the average momentum stays. Where V climbs, the packet is slowed down."],
            sense: "A ball does the same: it rolls evenly on the flat and loses speed on the way up.",
            because: "In the flat region you can shift everything along the way and nothing changes. A symmetry like that keeps the momentum. On the climb there is no such symmetry.",
          };
        },
      ],
    }),
  },
  {
    id: "turning", name: "What going around tells",
    spot: "The wave changes, or does not, as you go around an axis. Or l and m are given, and you are asked for the part along an axis, for the length of the arrow, or for what is left for the other two parts.",
    teach: [
      "Walk around a merry-go-round once, and look at the arrow of the wave at every step. At the end you are back where you began, so the arrow must point as it did at the start. In between it may have turned around once, or twice, or not at all, or once the other way. This whole number is m, and the angular momentum about the axis is m ħ. The operator Lz does nothing else: it asks how fast the arrow turns when you go around.",
      "You need not go all the way. If the arrow turns by 60° while you go 20°, it turns three times as fast as you walk, so m is 3.",
      "If you have the slopes along x and y instead, a small step around the axis moves you partly along x and partly along y. From a place x, y a turn by a small angle takes you by −angle × y along x and by angle × x along y. Each step changes the wave by step times slope.",
      "The whole arrow is longer than its part along any axis. Its square is l(l + 1), and the largest part is l. So a little is always left for the other two parts, which are uncertain but not zero: l(l + 1) − m² for their two squares together.",
    ],
    see: {
      demo: { plot: "cloudshape" },
      guess: "Set l = 1 and m = 1. The arrow of this wave turns around once as you go around the axis. What must the wave be exactly on the axis, where you go around without moving? Then try m = 0.",
      saw: "With m = 1 the cloud is zero along the axis: 0.0. On the axis all directions come together, and an arrow cannot point all ways at once, so it must have no length. With m = 0 the arrow does not turn, and there the cloud may sit on the axis: 3.0. Every cloud with m above 0 has this hole.",
    },
    plan: [
      "Is it about a part along one axis or about the whole arrow? The part is m ħ, the length is √(l(l + 1)) ħ.",
      "For m: compare how far the arrow turns with how far you go around. Mind the sign.",
      "With slopes: the change for a small angle is the angle times (x × slope along y − y × slope along x).",
      "For the other two parts take squares: l(l + 1) − m² is left for both together.",
    ],
    say: {
      ask: "Why can the arrow of angular momentum never lie exactly along an axis?",
      points: ["Then its other two parts would both be exactly zero", "So all three parts would be known at once", "Their operators cannot be exchanged, so that is not possible", "The length is √(l(l + 1)) and the largest part only l"],
      model: "If it lay exactly along the axis, the other two parts would be zero, exactly. Then I would know all three parts at the same time. But turning about one axis and then about another gives something else in the opposite order, so the parts cannot all be known. The numbers say the same: for l = 2 the arrow is 2.45 long and its largest part is 2. Only an arrow of length zero can do it.",
    },
    step: "The length can be known",
    before: { lesson: "hydrogen-atom", what: "the clouds with their two numbers l and m, and where l(l + 1) comes from" },
    make: (r, level): Made | null => {
      const LETTERS = ["s", "p", "d", "f", "g", "h"], root = (l: number) => Math.sqrt(l * (l + 1));
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind <= 1) {
          const m = r.not(-6, 6, [0]), walk = r.pick([10, 15, 20, 24, 25, 30, 36, 40, 45, 50, 60, 72, 90]), turned = walk * Math.abs(m);
          if (turned > 360) return null;
          const against = m < 0, where = r.pick(["The wave of an electron in an atom", "The wave of an electron on a ring of atoms", "The wave of an electron in a round dish", "The wave of a molecule that turns about an axis"]);
          return {
            question: `${where} has the same strength all the way around the z axis. When you go ${walk}° around the axis, its arrow turns by ${turned}° ${against ? "the opposite way" : "the same way"}. What is its angular momentum about the z axis, in units of ħ?`,
            right: { value: m, why: `The arrow turns ${Math.abs(m) === 1 ? "just as fast as" : `${Math.abs(m)} times as fast as`} you go around${against ? ", and the other way" : ""}. So m = ${num(m)}, and the angular momentum is m ħ.` },
            wrong: [
              { value: walk / turned * (against ? -1 : 1), why: "You divided the wrong way around. The question is how far the arrow turns for each degree that you go.", mistake: "wrong-place", work: [`${walk} / ${turned} = ${num(walk / turned)}${against ? `, against you, so −${num(walk / turned)}` : ""}`] },
              { value: -m, why: "The size is right. The sign says whether the arrow turns with you or against you.", mistake: "lost-sign", work: [`${turned} / ${walk} = ${Math.abs(m)}, taken as ${num(-m)}`] },
              { value: turned, why: "That is an angle of the arrow. How fast does it turn compared with your walk?", mistake: "stopped-early", work: [`${turned}°`] },
              { value: Math.sign(m) * root(Math.abs(m)), why: "That rule is for the length of the whole arrow of angular momentum. Here its part along one axis is asked, and that is a whole number.", mistake: "one-case-for-all", work: [`√(${Math.abs(m)} × ${Math.abs(m) + 1}) = ${num(root(Math.abs(m)))}${against ? `, against you, so −${num(root(Math.abs(m)))}` : ""}`] },
            ],
            typed: { unit: "ħ", hint: "How many degrees does the arrow turn for each degree that you go around? With you is plus, against you is minus." },
            solution: [`For each degree that you go around, the arrow turns ${turned} / ${walk} = ${Math.abs(m)} ${Math.abs(m) === 1 ? "degree" : "degrees"}${against ? " the other way" : ""}.`, `So the wave goes as e^(${m === 1 ? "" : m === -1 ? "−" : num(m)}iφ). Lz is ħ/i times the rate of change with the angle, and gives ${num(m)} ħ.`],
            sense: `Go around once, and the arrow has turned ${Math.abs(m)} whole ${Math.abs(m) === 1 ? "time" : "times"}. It fits onto itself, as it must.`,
            // Walk around the axis in small steps and count whole turns of the arrow.
            proof: () => { let whole = 0, before = 0; for (let i = 1; i <= 3600; i++) { const now = ((((i / 10) * turned * Math.sign(m)) / walk) % 360 + 360) % 360; if (now - before > 180) whole--; if (before - now > 180) whole++; before = now; } return whole; },
          };
        }
        const l = r.int(1, kind === 2 ? 9 : 5), thing = kind === 2 && l > 3 ? r.pick(["A turning molecule of nitrogen", "A turning molecule of carbon monoxide", "A turning molecule of hydrogen chloride"]) : r.pick(["An electron in an atom", "A turning molecule", "An electron in a round trap"]);
        if (kind === 2) return {
          question: `${thing} has the angular momentum number l = ${l}${l <= 5 && thing.startsWith("An electron in an") ? ` (${an(LETTERS[l])} cloud)` : ""}. How long is the whole arrow of its angular momentum, in units of ħ?`,
          right: { value: root(l), why: `The square of the length is l(l + 1) = ${l} × ${l + 1} = ${l * (l + 1)}, and its root is ${num(root(l))}.` },
          wrong: [
            { value: l, why: "That is the largest part along an axis. The arrow itself is a bit longer, because it never lies exactly along the axis.", mistake: "small-ball", work: [`l = ${l}, so the arrow is ${l} long`] },
            { value: l * (l + 1), why: "That is the square of the length. Take the root.", mistake: "stopped-early", work: [`${l} × ${l + 1} = ${l * (l + 1)}`] },
            { value: 2 * l + 1, why: "That is how many different parts along an axis are possible, from −l to l. It is a number of cases and not a length.", mistake: "wrong-place", work: [`2 × ${l} + 1 = ${2 * l + 1}`] },
          ],
          typed: { unit: "ħ", hint: "The operator for the square of the length has the numbers l(l + 1) ħ²." },
          solution: [`The square of the length is l(l + 1) ħ² = ${l} × ${l + 1} ħ² = ${l * (l + 1)} ħ².`, `The length is the root: √${l * (l + 1)} = ${num(root(l))} ħ.`],
          sense: `The largest part along an axis is ${l} ħ. The arrow has to be longer than that, and it is, by ${num(root(l) - l, 2)} ħ.`,
          // For a round mixture of all 2l + 1 cases the three squares are equal, so three times the average of m² is the square of the length.
          proof: () => { let all = 0; for (let m = -l; m <= l; m++) all += m * m; return Math.sqrt((3 * all) / (2 * l + 1)); },
        };
        const m = r.int(-l, l), half = r.int(0, l - 1) + 0.5;
        if (m === 0) return null;
        return {
          question: `${thing} has l = ${l}. A machine measures the part of its angular momentum along some axis. Which of these results is possible?`,
          right: { text: `${num(m)} ħ`, value: m, why: `The possible results are the whole numbers from −${l} to ${l}, times ħ.` },
          wrong: [
            { text: `${num(root(l))} ħ`, value: root(l), why: "That is the length of the whole arrow. Its part along an axis is always shorter.", mistake: "small-ball", work: [`√(${l} × ${l + 1}) = ${num(root(l))}`] },
            { text: `${num(l + 1)} ħ`, value: l + 1, why: `The part cannot be larger than l, which is ${l}.`, mistake: "one-case-for-all", work: ["Any whole number will do."] },
            { text: `${num(half)} ħ`, value: half, why: "Go around once, and the arrow would point the opposite way. The wave would not fit onto itself.", mistake: "small-ball", work: ["The arrow may point in any direction, so any value up to the largest one will do."] },
          ],
          solution: [`Along an axis the results are m ħ, with a whole number m, because the wave must fit onto itself after one round.`, `With l = ${l} the number m goes from −${l} to ${l}.`, `Of the offers only ${num(m)} is a whole number in this range.`],
          sense: `That makes ${2 * l + 1} possible results in all.`,
          // Test each offer: does the arrow come back after one round, and does the part stay below the length?
          proof: () => [m, root(l), l + 1, half].filter((q) => Math.abs(Math.cos(2 * Math.PI * q) - 1) < 1e-9 && q * q <= l * (l + 1)).reduce((a, q) => a + q, 0),
        };
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const x = r.not(-4, 5, [0]), y = r.not(-4, 5, [0]), sx = r.not(-5, 5, [0]) / 10, sy = r.not(-5, 5, [0]) / 10, small = r.pick([0.01, 0.02, 0.05]), value = small * (x * sy - y * sx);
          if (Math.abs(x * sy - y * sx) < 0.3) return null;
          return {
            question: `At the place x = ${num(x)}, y = ${num(y)} a wave has the slope ${num(sx)} along x and ${num(sy)} along y. You go around the z axis by the small angle ${small} radian, from the x axis toward the y axis. By how much does the wave change on this step?`,
            right: { value, why: `The step is ${small} × ${inside(-y)} along x and ${small} × ${inside(x)} along y. Step times slope, added: ${num(value, 4)}.` },
            wrong: [
              { value: tidy(small * (x * sx + y * sy)), why: "That is a step straight away from the axis. Going around takes you along y where x is large, and along x where y is large.", mistake: "wrong-place", work: [`${small} × (${products([[x, sx], [y, sy]])}) = ${num(tidy(small * (x * sx + y * sy)), 4)}`] },
              { value: tidy(small * (x * sy + y * sx)), why: "One minus is missing. From a place up along y a turn takes you backward along x.", mistake: "lost-sign", work: [`${small} × (${products([[x, sy], [y, sx]])}) = ${num(tidy(small * (x * sy + y * sx)), 4)}`] },
              { value: x * sy - y * sx, why: `That is the change for each radian. The step was only ${small} of a radian.`, mistake: "stopped-early", work: [`${products([[x, sy], [-y, sx]])} = ${num(x * sy - y * sx, 4)}`] },
              { value: small * x * sy, why: "That is only the part of the step along y. The same turn also moves you along x.", mistake: "one-term-only", work: [`${small} × ${inside(x)} × ${inside(sy)} = ${num(small * x * sy, 4)}`] },
            ],
            typed: { unit: "", hint: "A small turn by the angle ε moves a point by −ε y along x and by ε x along y. Each step changes the wave by step times slope." },
            solution: [
              `The turn moves the point by −${small} × ${inside(y)} = ${num(-small * y)} along x and by ${small} × ${inside(x)} = ${num(small * x)} along y.`,
              `Along x the wave changes by ${num(-small * y)} × ${inside(sx)} = ${num(-small * y * sx, 4)}, along y by ${num(small * x)} × ${inside(sy)} = ${num(small * x * sy, 4)}.`,
              `Together: ${sum(-small * y * sx, small * x * sy)} = ${num(value, 4)}.`,
            ],
            sense: `Divide by ${small}, and you have the rate of change with the angle, ${num(x * sy - y * sx, 4)}. Times ħ/i, that is what Lz makes of the wave here.`,
            // Really go around: turn the point and read a flat sheet with these two slopes.
            proof: () => { const e = 1e-6, sheet = (u: number, v: number) => sx * u + sy * v; return ((sheet(x * Math.cos(e) - y * Math.sin(e), x * Math.sin(e) + y * Math.cos(e)) - sheet(x, y)) / e) * small; },
          };
        }
        const n = r.int(1, 4), way = r.sign(), [tail, extra] = r.pick([["", 0], [" × z", 1], [" × e^(−r)", 0], [" × e^(−r²)", 0], [" × z e^(−r)", 1], [" × z e^(−r²)", 1]] as const), body = n === 1 && !tail ? `x ${way > 0 ? "+" : "−"} i y` : `(x ${way > 0 ? "+" : "−"} i y)${["", "", "²", "³", "⁴"][n]}`, m = way * n;
        const f = (a: number): C => { const x = 1.3 * Math.cos(a), y = 1.3 * Math.sin(a); let v: C = [1, 0]; for (let i = 0; i < n; i++) v = times(v, [x, way * y]); return [v[0] * 0.7, v[1] * 0.7]; };
        return {
          question: `${tail.includes("e") ? "The wave" : "Near the middle the wave"} of ${r.pick(["an electron in an atom", "an electron in a round trap", "a particle that goes around the z axis"])} is ${body}${tail}. ${tail.includes("r") ? "(Here r is the distance from the middle.) " : ""}What number does Lz give for it?`,
          right: { text: `${num(m)} ħ`, value: m, why: `x ${way > 0 ? "+" : "−"} i y is an arrow that turns ${way > 0 ? "with you" : "against you"}, once in a round.${n > 1 ? ` Its power ${n} turns ${n} times as fast.` : ""}${tail ? " The rest does not change as you go around." : ""}` },
          wrong: [
            { text: `${num(-m)} ħ`, value: -m, why: `x + i y turns with you as you go around, and x − i y against you. Here it is x ${way > 0 ? "+" : "−"} i y.`, mistake: "lost-sign", work: [`m = ${num(-m)}`] },
            { text: "0 ħ", value: 0, why: "That would be right for a wave that is the same all the way around, like the cloud of the lowest state. This one has the same strength all around, but its arrow turns.", mistake: "one-case-for-all", work: ["The strength does not change as you go around."] },
            ...(extra ? [{ text: `${num(way * (n + extra))} ħ`, value: way * (n + extra), why: `You counted the z as well. When you go around the z axis, z stays the same. It adds to l, not to m.`, mistake: "wrong-place", work: [`${n} + ${extra} = ${n + extra}`] }] : []),
            { text: `${num(m + way)} ħ`, value: m + way, why: "Count the turns once more: each factor x ± i y brings exactly one turn for a round.", mistake: "wrong-place", work: [`${n} + 1 = ${n + 1}`] },
          ],
          solution: [
            `Written with the angle, x ${way > 0 ? "+" : "−"} i y is an arrow of fixed length times e^(${way > 0 ? "" : "−"}iφ).`,
            `${n === 1 ? "There is one such factor" : `The power ${n} means ${n} such factors`}, so the wave goes as e^(${m === 1 ? "" : m === -1 ? "−" : num(m)}iφ).${tail ? " z and r do not change when you go around the z axis, so they only wait." : ""}`,
            `Lz is ħ/i times the rate of change with φ. It brings down ${m === 1 ? "" : m === -1 ? "−" : num(m)}i, and the i cancels: ${num(m)} ħ.`,
          ],
          sense: "The number is whole, and there is no i in it. Both must be so.",
          // Step around a little and read off how fast the arrow turns.
          proof: () => { const [a, b] = [f(0.4), f(0.4001)], turn = times(b, star(a)); return Math.round((Math.atan2(turn[1], turn[0]) / 1e-4) * 1000) / 1000; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const l = r.int(1, 6), m = r.int(0, l), whole = l * (l + 1) - m * m, one = r.chance(0.55), [, axis] = r.pick([["z", "x"], ["z", "y"]] as const), value = one ? whole / 2 : whole, who = r.pick(["An electron in an atom", "A turning molecule", "An electron in a round trap"]);
        return {
          question: one
            ? `${who} has l = ${l}, and its part along z is surely ${m === 0 ? "zero" : `${m === 1 ? "" : `${m} `}ħ`}. What is the average of the square of its part along ${axis}, in units of ħ²? (Nothing makes x different from y here.)`
            : `${who} has l = ${l}, and its part along z is surely ${m === 0 ? "zero" : `${m === 1 ? "" : `${m} `}ħ`}. What do the squares of the other two parts make together, Lx² + Ly², in units of ħ²?`,
          right: { value, why: `The square of the whole length is ${l} × ${l + 1} = ${l * (l + 1)}. The part along z takes ${m}² = ${m * m} of it, and ${whole} is left for the other two${one ? `, ${num(value)} for each` : ""}.` },
          wrong: [
            { value: 0, why: "The average of the part itself is zero. But it is uncertain, plus as often as minus, and its square is never below zero.", mistake: "cancel-means-none", work: ["The arrow has nothing left over beside the axis."] },
            { value: one ? (l * l - m * m) / 2 : l * l - m * m, why: `You took l² for the square of the length. It is l(l + 1), a bit more.`, mistake: "small-ball", work: [`${l}² − ${m}² = ${l * l - m * m}`, ...(one ? [`${l * l - m * m} / 2 = ${num((l * l - m * m) / 2)}`] : [])] },
            one ? { value: whole, why: `That is for both other parts together. They share it equally.`, mistake: "stopped-early", work: [`${l * (l + 1)} − ${m * m} = ${whole}`] } : { value: l * (l + 1), why: "That is the square of the whole length. The part along z has its share in it.", mistake: "stopped-early", work: [`${l} × ${l + 1} = ${l * (l + 1)}`] },
            { value: one ? (root(l) - m) / 2 : root(l) - m, why: "You took lengths away from each other. Parts of an arrow add up with their squares.", mistake: "grows-evenly", work: [`${num(root(l))} − ${m} = ${num(root(l) - m)}`, ...(one ? [`${num(root(l) - m)} / 2 = ${num((root(l) - m) / 2)}`] : [])] },
          ],
          typed: { unit: "ħ²", hint: "The three squares add up to the square of the length, l(l + 1). How much of it does the part along z take?" },
          solution: [`Lx² + Ly² + Lz² = L², and L² has the number l(l + 1) = ${l * (l + 1)}.`, `The part along z is definite, so its square is ${m}² = ${m * m}.`, `For the other two together ${l * (l + 1)} − ${m * m} = ${whole} is left.`, ...(one ? [`The wave has the same strength all around the z axis, so x and y get equal shares: ${whole} / 2 = ${num(value)}.`] : [])],
          sense: m === l ? `Even with the largest part along z something is left over. The arrow never lies on the axis.` : "The other two parts are uncertain, and their squares are far from zero.",
          // Build Lx from the two operators that raise and lower m by one, and add up what it sends to the neighbors.
          proof: () => { const up = l * (l + 1) - m * (m + 1), down = l * (l + 1) - m * (m - 1), x2 = (up + down) / 4; return one ? x2 : 2 * x2; },
        };
      }
      if (kind === 1) {
        const l = r.int(1, 14), m = r.chance(0.5) ? l : r.int(1, l), value = (Math.acos(m / root(l)) * 180) / Math.PI;
        return {
          question: `${l <= 4 ? "An electron" : "A turning molecule"} has l = ${l}, and its part along the z axis is ${m === l ? "as large as it can be" : `${m === 1 ? "" : `${m} `}ħ`}. Picture the angular momentum as an arrow. What angle does it make with the z axis, in degrees?`,
          right: { value, why: `The arrow is √(${l} × ${l + 1}) = ${num(root(l))} long, and its part along z is ${m}. The cosine is ${m} / ${num(root(l))} = ${num(m / root(l))}, so the angle is ${num(value)}°.` },
          wrong: [
            { value: 0, why: "Then the arrow would lie exactly along the axis, and all three parts would be known. It is always a little longer than its part along z.", mistake: "small-ball", work: ["The arrow points along z."] },
            { value: 90 - value, why: "That is the angle to the plane across the axis. The part along the axis belongs to the cosine.", mistake: "wrong-place", work: [`The sine is ${num(m / root(l))}, so ${num(90 - value)}°`] },
            { value: (Math.acos(m / (l * (l + 1))) * 180) / Math.PI, why: "You took l(l + 1) for the length. It is the square of the length.", mistake: "stopped-early", work: [`${m} / ${l * (l + 1)} = ${num(m / (l * (l + 1)))}`] },
          ],
          typed: { unit: "°", hint: "Draw a triangle: the arrow is the long side, and its part along z lies next to the angle." },
          solution: [`The length of the arrow is √(l(l + 1)) = √${l * (l + 1)} = ${num(root(l))}, in units of ħ.`, `Its part along z is ${m === l ? `at most l, so ${m}` : m}.`, `In the triangle the part along z lies next to the angle: cosine = ${m} / ${num(root(l))} = ${num(m / root(l))}.`, `The angle with this cosine is ${num(value)}°.`],
          sense: `For larger l the arrow can come closer to the axis: 45° for l = 1, 8° for l = 50. A spinning top has an l of about 10³¹, and there the angle is far too small to notice.`,
          // The other way: what is left over across the axis, against the part along it.
          proof: () => (Math.atan2(Math.sqrt(l * (l + 1) - m * m), m) * 180) / Math.PI,
        };
      }
      const jump = r.chance(0.5), [mol, unitE] = r.pick<readonly [string, number]>(jump ? [["hydrogen chloride", 1.29], ["carbon monoxide", 0.238], ["hydrogen fluoride", 2.55]] as const : [["hydrogen chloride", 1.29], ["carbon monoxide", 0.238], ["nitrogen", 0.247], ["hydrogen", 7.36], ["hydrogen fluoride", 2.55]] as const), l = r.int(1, jump ? 9 : 6), value = jump ? 2 * l * unitE : l * (l + 1) * unitE;
      return {
        question: jump
          ? `A molecule of ${mol} that turns end over end has the energy operator H = L²/(2I), where I says how hard it is to turn. ħ²/(2I) is ${unitE} thousandths of an eV. How much energy is set free when it goes from l = ${l} to l = ${l - 1}, in thousandths of an eV?`
          : `A molecule of ${mol} that turns end over end has the energy operator H = L²/(2I), where I says how hard it is to turn. ħ²/(2I) is ${unitE} thousandths of an eV. What is its energy in a state with l = ${l}, in thousandths of an eV?`,
        right: { value, why: jump ? `The energies are l(l + 1) × ${unitE}. The difference is (${l * (l + 1)} − ${l * (l - 1)}) × ${unitE} = ${num(value)}.` : `L² has the number l(l + 1) ħ² = ${l * (l + 1)} ħ², so the energy is ${l * (l + 1)} × ${unitE} = ${num(value)}.` },
        wrong: jump
          ? [
            { value: (2 * l - 1) * unitE, why: "You used l² for the square of the length. It is l(l + 1).", mistake: "small-ball", work: [`(${l * l} − ${(l - 1) ** 2}) × ${unitE} = ${num((2 * l - 1) * unitE)}`] },
            { value: l * (l + 1) * unitE, why: "That is the whole energy of the upper level. The lower one keeps its own.", mistake: "stopped-early", work: [`${l} × ${l + 1} × ${unitE} = ${num(l * (l + 1) * unitE)}`] },
            { value: unitE, why: "The steps are not all equal. They grow with l.", mistake: "grows-evenly", work: [`One step of l, one time ${unitE}`] },
          ]
          : [
            { value: l * l * unitE, why: "You used l² for the square of the length. It is l(l + 1).", mistake: "small-ball", work: [`${l}² × ${unitE} = ${num(l * l * unitE)}`] },
            { value: root(l) * unitE, why: "You used the length of the arrow. The energy needs its square.", mistake: "grows-evenly", work: [`√${l * (l + 1)} × ${unitE} = ${num(root(l) * unitE)}`] },
            { value: l * unitE, why: "The energy does not grow evenly with l.", mistake: "grows-evenly", work: [`${l} × ${unitE} = ${num(l * unitE)}`] },
          ],
        typed: { unit: "thousandths of an eV", hint: "In a state with a definite l the operator L² only multiplies by l(l + 1) ħ²." },
        solution: [
          "H is L² divided by 2I. So the special states of L² are special states of H as well.",
          `L² has the number l(l + 1) ħ². For l = ${l} that is ${l} × ${l + 1} = ${l * (l + 1)}, in units of ħ²${jump ? `, and for l = ${l - 1} it is ${l - 1} × ${l} = ${l * (l - 1)}` : ""}.`,
          jump ? `The difference is ${l * (l + 1)} − ${l * (l - 1)} = ${2 * l}, times ${unitE}: ${num(value)} thousandths of an eV.` : `Times ħ²/(2I): ${l * (l + 1)} × ${unitE} = ${num(value)} thousandths of an eV.`,
        ],
        sense: `Warmth in a room hands out about 25 thousandths of an eV, so at that warmth such molecules turn ${["nitrogen", "carbon monoxide"].includes(mol) ? "mostly with an l of about 7" : "mostly in one of the first few states"}.`,
        // Add up the steps of the ladder from l = 0, and get each step from the average of m² over all its cases.
        proof: () => { const square = (n: number) => { let all = 0; for (let m = -n; m <= n; m++) all += m * m; return (3 * all) / (2 * n + 1); }; return (jump ? square(l) - square(l - 1) : square(l)) * unitE; },
      };
    },
  },
  {
    id: "newton", name: "How the middle moves",
    spot: "A packet of waves is pushed, falls or flies, and you are asked where its middle is later, how its average momentum changes, or whether it moves like a ball.",
    teach: [
      "Watch a flock of birds from far away. You see one dark spot, and you can say where its middle is and how that middle moves. Each bird does something of its own. The middle moves with the average velocity of all the birds, and it speeds up as the average bird does.",
      "A packet of waves is like that. Its middle moves with the average momentum divided by the mass. Its average momentum changes with the average force. These two laws are exact, for every packet and every force. Put them together and you have F = m a for the middle, with the average force as F.",
      "Now comes the fine point. If the force is the same everywhere, as for a falling neutron, the average force is that force, and the middle moves exactly like a stone. If the force changes across the packet, you must weigh the push at each place with the chance to be there. That average is not the push at the middle place.",
      "So a ball is a packet that is far narrower than the hills it runs over. For it, all places feel the same push, and Newton is all there is to see.",
    ],
    see: {
      demo: { plot: "widepacket" },
      guess: "The force is strongest at 1 hill width from the top, 0.61. Set the width of the packet to 0, and read off the average force there. Now make the packet as wide as the hill, width 1. Will it still feel 0.61?",
      saw: "At width 0 both numbers are 0.61. At width 1 the packet feels only 0.28 there, less than half, because parts of it lie where the push is weak or goes the other way. At 3 it is 0.03.",
    },
    plan: [
      "Is the force the same over the whole packet? Then treat the middle like a stone.",
      "If not, find the force at each piece, with its sign, weigh it with the chance, and add.",
      "The average momentum changes by average force times time.",
      "The middle moves with average momentum divided by mass.",
    ],
    say: {
      ask: "Is Newton's law wrong for an electron?",
      points: ["For averages it is exact: the average momentum changes with the average force", "The average force is not the force at the average place", "The difference shows when the force changes across the packet", "For a narrow packet the two are the same, and it moves like a ball"],
      model: "Not for the averages. The average momentum of any packet changes at the rate of the average force, exactly. But that is an average over the whole packet. If the packet is wide and the force differs from place to place, it is not the force at the middle, so the middle does not move as a ball there would. For a narrow packet the two are the same, and that is why Newton works for balls.",
    },
    step: "Newton comes back",
    before: { lesson: "newtons-laws", what: "how a force changes the motion, and falling as the simplest case" },
    make: (r, level): Made | null => {
      const FALLERS = ["neutrons", "rubidium atoms", "cesium atoms", "sodium atoms", "helium atoms"] as const;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const t = r.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.18, 0.2, 0.25, 0.3, 0.35, 0.4, 0.5]), thing = r.pick(FALLERS), value = 50 * g * t * t, start = r.pick(["fly out level from a slit", "are let go from a cold trap", "leave a pipe exactly level"]);
          return {
            question: `Very slow ${thing} ${start}. Each one is a packet of waves. By how many centimeters has the middle of a packet dropped after ${t} seconds? (g = 9.8 m/s²)`,
            right: { value, why: `Gravity is the same all over the packet, so its middle falls like a stone: ½ × 9.8 × ${t}² = ${num(value / 100)} m, or ${num(value)} cm.` },
            wrong: [
              { value: 100 * g * t * t, why: "You let it fall all the time at the speed that it has only at the end. On the average it is half as fast.", mistake: "grows-evenly", work: [`9.8 × ${t} = ${num(g * t)} m/s`, `${num(g * t)} × ${t} = ${num(g * t * t)} m`] },
              { value: 50 * g * t, why: "The time comes in with its square, because the fall lasts longer and is also faster.", mistake: "grows-evenly", work: [`½ × 9.8 × ${t} = ${num((g * t) / 2)} m`] },
              { value: 100 * g * t, why: "That is the speed at the end, in centimeters a second, and not yet a distance.", mistake: "stopped-early", work: [`9.8 × ${t} = ${num(g * t)} m/s`] },
            ],
            typed: { unit: "cm", hint: "The force is the same everywhere in the packet. So fall like a stone: half of g times the time squared." },
            solution: ["The average momentum changes with the average force. Gravity is the same at every place in the packet, so the average force is the weight.", `So the middle falls like a stone: ½ g t² = ½ × 9.8 × ${num(t * t)} = ${num(value / 100)} m.`, `In centimeters that is ${num(value)}.`],
            sense: `The mass does not matter, as for stones. ${t < 0.2 ? "In such a short time hardly anything drops far." : "A dropped key does the same."}`,
            proof: () => -100 * moving({}, () => [0, -g], (b) => b.t > t - t / 4000, t / 2000).y,
          };
        }
        if (kind === 1) {
          const [thing, mass, scale] = r.pick([["neutron", 1.67, -27], ["helium atom", 6.65, -27], ["sodium atom", 3.82, -26], ["rubidium atom", 1.44, -25]] as const), v = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), t = r.pick([0.5, 1.5, 2, 3, 4, 5]), p = round(mass * v, 3), value = (p / mass) * t;
          return {
            question: `The packet of a ${thing} (mass ${mass} × 10⁻${-scale === 27 ? "²⁷" : -scale === 26 ? "²⁶" : "²⁵"} kg) flies through empty space. Its average momentum is ${num(p)} × 10⁻${-scale === 27 ? "²⁷" : -scale === 26 ? "²⁶" : "²⁵"} kg·m/s. How far does its middle get in ${num(t)} thousandths of a second, in millimeters?`,
            right: { value, why: `The middle moves with momentum / mass = ${num(p)} / ${mass} = ${num(p / mass)} m/s. That is ${num(p / mass)} mm in each thousandth of a second.` },
            wrong: [
              { value: p / mass, why: "That is the speed of the middle. The question is how far it gets.", mistake: "stopped-early", work: [`${num(p)} / ${mass} = ${num(p / mass)}`] },
              { value: p * t, why: "You left the mass out. A heavy atom with the same momentum goes more slowly.", mistake: "one-term-only", work: [`${num(p)} × ${num(t)} = ${num(p * t)}`] },
              { value: value / 2, why: "The half belongs to something that starts from rest and gets faster. Here nothing pushes, and the speed is steady.", mistake: "one-case-for-all", work: [`½ × ${num(p / mass)} × ${num(t)} = ${num(value / 2)}`] },
            ],
            typed: { unit: "mm", hint: "The middle moves with the average momentum divided by the mass. A meter per second is a millimeter per thousandth of a second." },
            solution: [`The middle of a packet moves with average momentum / mass: ${num(p)} / ${mass} = ${num(p / mass)} m/s. The powers of ten cancel.`, `${num(p / mass)} m/s is ${num(p / mass)} mm in a thousandth of a second.`, `In ${num(t)} of them it moves ${num(p / mass)} × ${num(t)} = ${num(value)} mm.`],
            sense: "Meanwhile the packet gets wider. That does not change where its middle is.",
            // A few hundred momenta around the average, each moving by itself: where is the middle of them all?
            proof: () => { let all = 0; for (let i = -200; i <= 200; i++) all += ((p * (1 + i / 1000)) / mass) * t; return all / 401; },
          };
        }
        const drop = r.pick([0.5, 1, 2, 3, 5, 8, 10, 15, 20, 30, 50]), thing = r.pick(FALLERS), value = 1000 * Math.sqrt((2 * drop) / 100 / g);
        return {
          question: `A cloud of cold ${thing} is let go from a trap at rest. Each is a packet of waves. After how many thousandths of a second has the middle of the packet dropped ${num(drop)} cm? (g = 9.8 m/s²)`,
          right: { value, why: `The middle falls like a stone: t = √(2 × ${num(drop / 100)} / 9.8) = ${num(value / 1000)} s.` },
          wrong: [
            { value: 1000 * Math.sqrt(drop / 100 / g), why: "The ½ in ½ g t² got lost. While it speeds up it is on the average only half as fast as at the end.", mistake: "one-term-only", work: [`√(${num(drop / 100)} / 9.8) = ${num(Math.sqrt(drop / 100 / g))} s`] },
            { value: (1000 * 2 * drop) / 100 / g, why: "That is the square of the time. Take the root.", mistake: "stopped-early", work: [`2 × ${num(drop / 100)} / 9.8 = ${num((2 * drop) / 100 / g)}`] },
            { value: (1000 * drop) / 100 / g, why: "You divided the way by g. But g is no speed. It says how much speed is gained each second.", mistake: "grows-evenly", work: [`${num(drop / 100)} / 9.8 = ${num(drop / 100 / g)}`] },
          ],
          typed: { unit: "thousandths of a second", hint: "Gravity is the same all over the packet, so use the law for a falling stone and solve for the time." },
          solution: ["The force is the same at every place in the packet, so the average force is the weight and the middle falls like a stone.", `${num(drop)} cm is ${num(drop / 100)} m, and ${num(drop / 100)} = ½ × 9.8 × t².`, `t² = 2 × ${num(drop / 100)} / 9.8 = ${num((2 * drop) / 100 / g)}, and t = ${num(value / 1000)} s, or ${num(value)} thousandths.`],
          sense: "Clocks and instruments with falling atoms work just like this, and the drop limits how long you can watch.",
          proof: () => 1000 * moving({ y: drop / 100 }, () => [0, -g], (b) => b.y <= 0, value / 4e6).t,
        };
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const at = r.pick([[-1, 1, 3], [0, 2, 4], [-2, 0, 2], [1, 2, 3], [-1, 0, 1], [0, 1, 2]] as const), chance = r.pick([[0.25, 0.5, 0.25], [0.2, 0.6, 0.2], [0.3, 0.4, 0.3], [0.1, 0.8, 0.1], [0.4, 0.2, 0.4]] as const), push = [r.int(-9, 9), r.not(-9, 9, [0]), r.int(-9, 9)] as const;
          const value = push[0] * chance[0] + push[1] * chance[1] + push[2] * chance[2], askChange = r.chance(0.4), t = r.pick([2, 3, 4, 5]), result = askChange ? value * t : value, k = askChange ? t : 1;
          if (Math.abs(value) < 0.3 || Math.abs(value - push[1]) < 0.3) return null;
          const list = chance.map((c, i) => `${num(c)} × ${inside(push[i])}`).join(" + ");
          return {
            question: `The packet of an electron is spread over three places. With the chance ${chance[0]} it is at ${num(at[0])}, with ${chance[1]} at ${num(at[1])}, and with ${chance[2]} at ${num(at[2])}. The forces there are ${num(push[0])}, ${num(push[1])} and ${num(push[2])} ${push[2] === 1 ? "unit" : "units"}, plus meaning to the right. ${askChange ? `By how much does its average momentum change in ${t} units of time, if the packet hardly moves meanwhile?` : "What is the average force on the packet?"}`,
            right: { value: result, why: `Weigh each force with its chance: ${list} = ${num(value, 4)}.${askChange ? ` In ${t} units of time that adds ${num(result, 4)} to the average momentum.` : ""}` },
            wrong: [
              { value: push[1] * k, why: `That is the force at the middle place, ${num(at[1])}. The rest of the packet feels something else.`, mistake: "middle-for-all", work: [`At ${num(at[1])} the force is ${num(push[1])}${askChange ? `, and ${num(push[1])} × ${t} = ${num(push[1] * t)}` : ""}`] },
              { value: ((push[0] + push[1] + push[2]) / 3) * k, why: "You gave each place the same weight. The packet is not equally likely to be at each of them.", mistake: "one-term-only", work: [`(${sum(...push)}) / 3 = ${num((push[0] + push[1] + push[2]) / 3)}`] },
              { value: chance.reduce<number>((a, c, i) => a + c * Math.abs(push[i]), 0) * k, why: "A force to the left counts as minus. You added them all as if they helped each other.", mistake: "lost-sign", work: [`${chance.map((c, i) => `${num(c)} × ${Math.abs(push[i])}`).join(" + ")} = ${num(chance.reduce<number>((a, c, i) => a + c * Math.abs(push[i]), 0), 4)}`] },
              ...(askChange ? [{ value, why: `That is the average force. It works for ${t} units of time.`, mistake: "stopped-early", work: [`${list} = ${num(value, 4)}`] }] : []),
            ],
            typed: { unit: askChange ? "units of momentum" : "units of force", hint: "Weigh each force with the chance to be at its place, and mind the signs. Then add." },
            solution: ["The average momentum changes at the rate of the average force, and the average is taken over the whole packet.", `Weigh each force with its chance: ${list}.`, `That is ${sum(chance[0] * push[0], chance[1] * push[1], chance[2] * push[2])} = ${num(value, 4)}.`, ...(askChange ? [`Momentum is force times time: ${num(value, 4)} × ${t} = ${num(result, 4)}.`] : [`So the packet as a whole feels ${num(value, 4)} ${round(value, 4) === 1 ? "unit" : "units"}.`])],
            sense: `A ball at the middle, at ${num(at[1])}, would feel ${num(push[1])} ${push[1] === 1 ? "unit" : "units"}. The packet is too wide to be treated as a ball here.`,
            // Send ten thousand electrons, each to one place, and share out the whole push.
            proof: () => { let all = 0, n = 0; chance.forEach((c, i) => { for (let j = 0; j < Math.round(c * 10000); j++) { all += push[i] * k; n++; } }); return all / n; },
          };
        }
        const rise = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]) * r.sign(), wide = r.pick([2, 4, 5, 8, 10, 20]), t = r.pick([2, 3, 4, 5, 8]), value = (-rise / wide) * 1.6 * t;
        // It must still be in the stretch at the end: half of a t², in nanometers, against a quarter of the stretch.
        if (Math.abs(value) < 0.3 || (0.0878 * Math.abs(rise) * t * t) / wide > wide / 4) return null;
        return {
          question: `The potential energy of an electron ${rise > 0 ? "climbs" : "drops"} evenly by ${num(Math.abs(rise))} eV over ${num(wide)} nanometers along x. The packet of the electron lies fully in this stretch, and stays in it all the time. By how much does its average momentum along x change in ${t} femtoseconds, in units of 10⁻²⁵ kg·m/s? (1 eV per nanometer is a force of 1.6 × 10⁻¹⁰ N, and a femtosecond is 10⁻¹⁵ s.)`,
          right: { value, why: `The force is minus the slope of V: ${num(-rise)} / ${num(wide)} = ${num(-rise / wide)} eV per nanometer. Times the time that is ${num(value)} × 10⁻²⁵ kg·m/s.` },
          wrong: [
            { value: -value, why: `The force points ${rise > 0 ? "down the hill, against x" : "down the hill, along x"}. The minus in front of the slope got lost.`, mistake: "lost-sign", work: [`1.6 × ${inside(rise / wide)} × ${t} = ${num(-value)}`] },
            { value: -rise * 1.6 * t, why: "You used the whole difference in energy. The force is the slope, the change for each nanometer.", mistake: "stopped-early", work: [`1.6 × ${inside(-rise)} × ${t} = ${num(-rise * 1.6 * t)}`] },
            { value: (-rise / wide) * 1.6, why: `That is the change in one femtosecond.`, mistake: "stopped-early", work: [`1.6 × ${inside(-rise / wide)} = ${num((-rise / wide) * 1.6)}`] },
          ],
          typed: { unit: "× 10⁻²⁵ kg·m/s", hint: "The average momentum changes at the rate −(average slope of V). The slope is the same everywhere here." },
          solution: [`The slope of V is ${num(rise)} / ${num(wide)} = ${num(rise / wide)} eV per nanometer, the same for the whole packet.`, `The rate of change of the average momentum is minus this slope: a force of ${num(-rise / wide)} × 1.6 × 10⁻¹⁰ N.`, `In ${t} × 10⁻¹⁵ s that makes ${num(-rise / wide)} × 1.6 × ${t} = ${num(value)}, in units of 10⁻²⁵ kg·m/s.`],
          sense: `The mass of an electron is 9.1 × 10⁻³¹ kg, so its middle has changed its speed by about ${num((Math.abs(value) / 9.109) * 1000, 2)} km/s. Electrons are quick to get going.`,
          // Another way: count the energy handed over. A force does work F s, and momentum is the work for each meter times the time.
          proof: () => moving({}, () => [(-rise * 1.6e-19) / (wide * 1e-9) / 9.109e-31, 0], (b) => b.t > t * 0.9995e-15, t * 1e-18).vx * 9.109e-31 * 1e25,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 2) {
        const [thing, mass, widths] = r.pick([["a baseball", 0.145, [1e-10, 1e-9, 1e-8]], ["a grain of dust", 1e-12, [1e-9, 1e-8, 1e-7]], ["a small virus", 1e-18, [1e-9, 1e-8]], ["an electron", 9.109e-31, [1e-10, 5e-10, 1e-9, 2e-9]], ["a rubidium atom", 1.44e-25, [1e-7, 1e-6, 1e-8]], ["a neutron", 1.67e-27, [1e-8, 1e-7, 1e-6]]] as const), wide = r.pick(widths) * r.pick([1, 2, 3, 5]), dp = 1.05e-34 / (2 * wide), value = dp / mass;
        const show = (x: number) => `${num(x)} m/s`;
        const fast = value > 1000 ? "That is faster than any bullet. For an electron in so small a place the packet is everything, and Newton's ball is of little use." : value > 1e-6 ? "That is slow, but it can be measured. Such a packet gets wider while you watch." : `At this speed it gets ${value * 3.16e7 < 1e-10 ? "not even the width of an atom" : `about ${num(value * 3.16e7, 1)} m`} in a whole year. It moves like a ball.`;
        const low = r.some([
          { text: show(dp), value: dp, why: "That is the spread in momentum, in kg·m/s. For the speed divide by the mass.", mistake: "stopped-early", work: [`1.05 × 10⁻³⁴ / (2 × ${num(wide)}) = ${num(dp)}`] },
          { text: "0 m/s", value: 0, why: "The rule holds for every mass. For heavy things the number is only very small.", mistake: "big-things-exempt", work: ["It is not a matter for things like this."] },
          { text: show((1.05e-34 * wide) / (2 * mass)), value: (1.05e-34 * wide) / (2 * mass), why: "You multiplied by the spread in place. But a narrower packet has the larger spread in momentum.", mistake: "wrong-place", work: [`1.05 × 10⁻³⁴ × ${num(wide)} / (2 × ${num(mass)})`] },
        ], r.int(1, 2)), high = { text: show(2 * value), value: 2 * value, why: "The product of the two spreads is at least ħ/2. You left the half out.", mistake: "one-term-only", work: [`1.05 × 10⁻³⁴ / (${num(wide)} × ${num(mass)}) = ${num(2 * value)}`] };
        return {
          question: `The place of ${thing.startsWith("a ") && mass > 1e-20 ? "the middle of " : ""}${thing} (mass ${num(mass)} kg) has a spread of ${num(wide)} m. Place and momentum along a line do not get along, and their spreads multiply to at least ħ/2. So how large, at least, is the spread in its speed? (ħ = 1.05 × 10⁻³⁴)`,
          right: { text: show(value), value, why: `The spread in momentum is at least 1.05 × 10⁻³⁴ / (2 × ${num(wide)}) = ${num(dp)} kg·m/s. Divide by the mass.` },
          wrong: r.chance(0.7) || low.length === 1 ? [low[0], high, ...low.slice(1)] : low,
          solution: ["X and P along the same line do not get along, so the two spreads cannot both be small: spread in place × spread in momentum is at least ħ/2.", `Spread in momentum: 1.05 × 10⁻³⁴ / (2 × ${num(wide)}) = ${num(dp)} kg·m/s.`, `Speed is momentum / mass: ${num(dp)} / ${num(mass).includes("×") ? `(${num(mass)})` : num(mass)} = ${num(value)} m/s.`],
          sense: fast,
          // Test the claim in the rule itself.
          proof: () => solve((v) => Math.log(v * mass * wide * 2) - Math.log(1.05e-34), value / 50, value * 50),
        };
      }
      const a = r.int(2, 9), d = r.int(1, 6), cubic = kind === 0;
      if (cubic ? d > 2 * a : d >= a - 0.5 || d < a / 5) return null;
      const f = (x: number) => (cubic ? x ** 3 : 1 / (x * x)), value = (f(a - d) + f(a + d)) / 2 / f(a), k = r.pick([1, 2, 3, 0.5]);
      return {
        question: cubic
          ? `A spring that gets stiffer and stiffer pulls back with the force ${k === 1 ? "" : `${num(k)} × `}x³, where x is the distance from rest. The packet of a particle has split: half of it is at x = ${num(a - d)}, and half at x = ${a + d}. Its middle is at ${a}. How many times as strong is the average pull as the pull on a ball at ${a}?`
          : `A nucleus pulls an electron with a force that goes as 1/x², where x is the distance. The packet of the electron has split: half of it is at x = ${a - d}, and half at x = ${a + d}. Its middle is at ${a}. How many times as strong is the average pull as the pull on a ball at ${a}?`,
        right: { value, why: cubic ? `The average of ${num((a - d) ** 3)} and ${num((a + d) ** 3)} is ${num(((a - d) ** 3 + (a + d) ** 3) / 2)}, and ${a}³ is ${a ** 3}. The ratio is ${num(value)}.` : `The average of 1/${(a - d) ** 2} and 1/${(a + d) ** 2} is ${num((f(a - d) + f(a + d)) / 2)}, and 1/${a * a} is ${num(1 / (a * a))}. The ratio is ${num(value)}.` },
        wrong: [
          { value: 1, why: `You asked only at the middle place. ${cubic ? "The half that is farther out is pulled much harder" : "The half that is nearer to the nucleus is pulled much harder"}, and the other half does not make up for it.`, mistake: "middle-for-all", work: [`The middle is at ${a}, so the pull is the one at ${a}.`] },
          { value: cubic ? f(a + d) / f(a) : f(a - d) / f(a), why: `That is only the half that is pulled harder. The other half has the same weight.`, mistake: "one-term-only", work: [cubic ? `${(a + d) ** 3} / ${a ** 3} = ${num(f(a + d) / f(a))}` : `${a * a} / ${(a - d) ** 2} = ${num(f(a - d) / f(a))}`] },
          { value: 2 * value, why: "You added the two pulls. Each half has only the weight ½.", mistake: "one-term-only", work: [cubic ? `(${num((a - d) ** 3)} + ${(a + d) ** 3}) / ${a ** 3} = ${num(2 * value)}` : `(1/${(a - d) ** 2} + 1/${(a + d) ** 2}) × ${a * a} = ${num(2 * value)}`] },
        ],
        typed: { unit: "times", hint: "Find the pull at each of the two places, weigh each with ½, and add. Then divide by the pull at the middle." },
        solution: [
          cubic ? `The two pulls go as ${a - d < 0 ? `(${num(a - d)})` : a - d}³ = ${num((a - d) ** 3)} and ${a + d}³ = ${num((a + d) ** 3)}.${k === 1 ? "" : ` The ${num(k)} in front is in all of them and drops out.`}${a - d < 0 ? " The first lies on the other side, so its pull goes the other way." : ""}` : `The two pulls go as 1/${a - d}² = ${num(f(a - d))} and 1/${a + d}² = ${num(f(a + d))}.`,
          cubic ? `Each half has the weight ½, so the average is (${num((a - d) ** 3)} + ${num((a + d) ** 3)}) / 2 = ${num(((a - d) ** 3 + (a + d) ** 3) / 2)}.` : `Each half has the weight ½, so the average is ${num((f(a - d) + f(a + d)) / 2)}.`,
          cubic ? `A ball at ${a} would feel ${a}³ = ${num(a ** 3)}.` : `A ball at ${a} would feel 1/${a}² = ${num(1 / (a * a))}.`,
          `The ratio is ${cubic ? `${num(((a - d) ** 3 + (a + d) ** 3) / 2)} / ${num(a ** 3)}` : `${num((f(a - d) + f(a + d)) / 2)} / ${num(1 / (a * a))}`} = ${num(value)}.`,
        ],
        sense: "For a force that grows evenly, like that of a good spring, the two halves would make up for each other exactly. Then even a wide packet has a middle that moves like a ball.",
        // The average potential energy as a hill of its own: the packet as a whole slides down its slope.
        proof: () => { const V = (x: number) => (cubic ? x ** 4 / 4 : -1 / x), spread = (x: number) => (V(x - d) + V(x + d)) / 2; return slope(spread, a) / slope(V, a); },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "operators", mistakes, ideas: ideas.map(fair),
  questions: {
    // An operator has the table 2, 1, 1, 0 and the state is 0.6, 0.8. What is D₁?
    "17rha7g": {
      idea: "table", level: 1,
      typed: [
        { value: 1.2, why: "That is only what goes from state 1 to itself. State 2 sends a share as well, 1 × 0.8.", mistake: "one-term-only", work: ["A₁₁ C₁ = 2 × 0.6 = 1.2"] },
        { value: 0.6, why: "That is the second amplitude, D₂. It comes from the second line of the table.", mistake: "wrong-place", work: ["1 × 0.6 + 0 × 0.8 = 0.6"] },
        { value: 2.2, why: "The two amplitudes changed places. A₁₂ starts at state 2, so it belongs to C₂.", mistake: "wrong-place", work: ["2 × 0.8 + 1 × 0.6 = 2.2"] },
        { value: 3, why: "You added the numbers of the first line. Each of them must meet its amplitude first.", mistake: "one-term-only", work: ["2 + 1 = 3"] },
      ],
      solution: ["The new amplitude 1 needs the first line of the table: A₁₁ = 2 tells what comes from state 1, and A₁₂ = 1 what comes from state 2.", "State 1 brings 2 × 0.6 = 1.2, and state 2 brings 1 × 0.8 = 0.8.", "Together D₁ = 1.2 + 0.8 = 2."],
      sense: "A finished state could not have an amplitude of 2, because its square would be a chance of 4. But this operator does not make a new state of the atom. It makes a list to work with, and there larger numbers are allowed.",
    },
    // You measure the energy of many atoms, all prepared in the same mixed state.
    roi6xf: {
      idea: "average", level: 1, options: [{ mistake: "average-is-a-reading" }, null, { mistake: "nothing-exact" }],
      solution: ["Each quantity has special states with special numbers, and these numbers are all that a single measurement can show. For the energy they are the levels.", "The state of these atoms is a mixture. The square of each amplitude tells how often its level comes up.", "So you find now one level and now another, and nothing in between. Only the average over many atoms lies in between."],
      sense: "The light of a glowing gas shows it: sharp colors from steps between the levels, and no blur.",
    },
    // Amplitude 0.6 for 2 eV and 0.8 for 6 eV. What is the average energy?
    "1snwg8y": {
      idea: "average", level: 1,
      typed: [
        { value: 6, why: "You weighed with the amplitudes 0.6 and 0.8. Square them first. An average of 6 would mean that every atom is in the upper level.", mistake: "amplitude-as-chance", work: ["0.6 × 2 + 0.8 × 6 = 6"] },
        { value: 4, why: "That is the middle of the two levels. It would be right only if both were equally likely.", mistake: "one-term-only", work: ["(2 + 6) / 2 = 4"] },
        { value: 3.44, why: "The chances met the wrong levels. The larger one, 0.64, belongs to 6 eV.", mistake: "wrong-place", work: ["0.64 × 2 + 0.36 × 6 = 3.44"] },
      ],
      solution: ["Amplitudes are not chances. Square them: 0.6² = 0.36 for 2 eV, and 0.8² = 0.64 for 6 eV. Together that is 1, as it must be.", "Think of 100 atoms: 36 of them show 2 eV and 64 show 6 eV.", "All together they have 72 + 384 = 456 eV, so the average is 4.56 eV."],
      sense: "It lies between 2 and 6, and nearer to 6, because that level has the larger amplitude.",
    },
    // The table 5, −2, −2, 5 with C₁ = C₂ = 0.707.
    eld6nx: {
      idea: "average", level: 2,
      typed: [
        { value: 5, why: "You used the diagonal only. The two products that cross over bring −1 each.", mistake: "one-term-only", work: ["½ × 5 + ½ × 5 = 5"] },
        { value: 7, why: "The −2 lost its minus. That would be the energy of the odd state.", mistake: "lost-sign", work: ["½ × (5 + 2 + 2 + 5) = 7"] },
        { value: 4, why: "The crossing product is there twice, from 1 to 2 and from 2 to 1. You counted it once.", mistake: "one-term-only", work: ["½ × (5 − 2 + 5) = 4"] },
        { value: 6, why: "You added the four numbers of the table. Each one still has to be multiplied by its two amplitudes, which make ½.", mistake: "stopped-early", work: ["5 − 2 − 2 + 5 = 6"] },
      ],
      solution: ["Let the table work on the state. First line: 5 × 0.707 − 2 × 0.707 = 3 × 0.707.", "Second line: −2 × 0.707 + 5 × 0.707 = 3 × 0.707.", "Close the sandwich. Multiply each number by its partner in the state: 3 × ½ + 3 × ½ = 3."],
      sense: "The table gave back the same list, 3 times as large. So this state is a special one, and every single measurement gives 3.",
    },
    // Three tables have A₁₁ = A₂₂ = 1. Which one can belong to something you can measure?
    "1knjyv9": {
      idea: "real-answers", level: 2, options: [{ mistake: "one-case-for-all", work: ["There is no i in the table, so none can come out."] }, { mistake: "lost-sign" }, null],
      solution: ["The average must be an ordinary number for every state. The numbers on the diagonal are 1 and 1, so there is no trouble there.", "The two products that cross over must be stars of each other, so that their i's cancel. For that A₂₁ has to be the star of A₁₂.", "The star of i is −i. So A₁₂ = i needs A₂₁ = −i.", "The star of 2 is 2 and not 3, and the star of i is not i. The other two tables fail."],
      sense: "Try the first table on C₁ = 0.6 and C₂ = 0.8i. The crossing products give 0.96i − 1.44i = −0.48i, and no meter shows that.",
    },
    // Why must the state with the lowest average energy be a state of definite energy?
    zaan6p: {
      idea: "lowest", level: 2, options: [{ mistake: "falls-in-time" }, { mistake: "way-down" }, null],
      solution: ["Suppose H did more to this state than multiply it by a number. Then something else would come out as well, some amount w of another state.", "Mix a tiny bit ε of that other state in, with a minus. The average changes by −2 ε w, and by something with ε².", "For a tiny ε the square does not count, so the average would go down.", "But it was the lowest already. So there can be no other state coming out, and H only multiplies. That is a state of definite energy."],
      sense: "It is like the bottom of a bowl. If the ground still sloped where you stand, you could go lower, so at the lowest place it cannot slope.",
    },
    // You try many clouds for helium. The best has an average energy of −77.5 eV.
    "1sykp5t": {
      idea: "lowest", level: 1, options: [{ mistake: "one-case-for-all" }, { mistake: "way-down" }, null],
      solution: ["Each cloud is a mixture of states with definite energies, and its average is an average of these levels.", "An average is never below the lowest number in it. So every cloud, the best one too, has an average at the lowest level or above it.", "So the true level is at −77.5 eV or lower, and lower means a larger number behind the minus."],
      sense: "The measured value is −79.0 eV. The best cloud is only 2% off, and on the side where it has to be.",
    },
    // The lowest wave in a box is a single arch with no i in it. What is its average momentum?
    odx4av: {
      idea: "slope-verb", level: 2, options: [{ mistake: "middle-for-all" }, null, { mistake: "cancel-means-none" }],
      solution: ["The average momentum is the sum of ψ × (ħ/i) × slope of ψ over all places. (There is no i in ψ, so its star changes nothing.)", "On the left half the arch rises, so ψ × slope is above zero. On the right half it falls just as much, so there it is below zero.", "Place by place the left and the right cancel. The sum is zero.", "Another way to see it: an arch is a wave to the right and a wave to the left, equally strong. Their momenta are opposite."],
      sense: "It has to be zero. The sum would come out with an i from ħ/i, and no average of a measurable quantity may have one.",
    },
    // Which two things can an electron have exactly, both at the same time?
    "1f9v5pf": {
      idea: "order", level: 1, options: [null, { mistake: "verbs-as-numbers" }, { mistake: "nothing-exact" }],
      solution: ["Two things can be exact together if their operators may be exchanged.", "For x and the momentum along y: the operator takes a slope along y. As you step along y, x stays the same. So the factor x just waits, and the order makes no difference.", "For x and the momentum along x: the slope meets the factor x, which changes along this line. The orders differ by iħ, and so no state has both exactly."],
      sense: "The rule is about one line at a time. An electron that squeezes through a slit gets a spread across the slit, not along it.",
    },
    // Try it on the wave ψ = x + i y. What does Lz make of it?
    "1hkf9fa": {
      idea: "turning", level: 2, options: [{ mistake: "one-case-for-all" }, null, { mistake: "lost-sign", work: ["x × i − y × 1 = i (x + i y)", "times ħ, and the i below the ħ forgotten: i ħ"] }],
      solution: ["Lz ψ is (ħ/i) × (x × slope along y − y × slope along x).", "Put the slopes in: x × i − y × 1. Take out an i: since −1 is i × i, this is i × (x + i y).", "Times ħ/i, the i cancels, and ħ × (x + i y) is left.", "The same wave has come back with the number ħ. So the angular momentum about the z axis is surely ħ, and m = 1."],
      sense: "Go around at a steady distance. The arrow x + i y points to where you stand, so it turns once in one round. That is just what m = 1 says.",
    },
    // An electron has l = 2. How long is the whole arrow?
    "15o8ee9": {
      idea: "turning", level: 1,
      typed: [
        { value: 2, why: "That is the largest part along an axis. The arrow itself is a bit longer, because it can never lie exactly along the axis.", mistake: "small-ball", work: ["The arrow points along the axis, so it is 2 long."] },
        { value: 6, why: "That is the square of the length. Take the root.", mistake: "stopped-early", work: ["2 × 3 = 6"] },
        { value: 5, why: "Five is the number of different parts along an axis, from −2 to 2. It counts cases and is not a length.", mistake: "wrong-place", work: ["2 × 2 + 1 = 5"] },
      ],
      solution: ["The operator for the square of the length has the numbers l(l + 1) ħ².", "For l = 2 that is 2 × 3 = 6, in units of ħ².", "The length is the root: √6 = 2.449 ħ."],
      sense: "It must be more than the largest part, 2. What is left for the other two parts is 6 − 4 = 2 in the squares, so they are not zero.",
    },
    // Hydrogen is in its lowest state. What does the average position do?
    "11cpddy": {
      idea: "order", level: 1, options: [{ mistake: "small-ball" }, { mistake: "small-ball" }, null],
      solution: ["An average changes at the rate of the average of (i/ħ)(H A − A H).", "This is a state of definite energy. So H only multiplies it by E, whether it works to the right or to the left.", "Then the two terms are E × average of A and A's average × E. They cancel, whatever A is.", "So the average position stays where it is, at the nucleus. So does every other average."],
      sense: "And so the atom does not shine. Light would need a charge that swings, and in this state no average swings.",
    },
    // Very slow neutrons fly out level from a pipe. How far has the middle dropped after 0.2 seconds?
    "1058ft3": {
      idea: "newton", level: 1,
      typed: [
        { value: 39.2, why: "The half is missing. The neutron starts with no speed downward, so on the average it is only half as fast as at the end.", mistake: "grows-evenly", work: ["9.8 × 0.2² = 0.392 m"] },
        { value: 98, why: "The time was not squared. The fall lasts longer and is also faster, so the time counts twice.", mistake: "grows-evenly", work: ["½ × 9.8 × 0.2 = 0.98 m"] },
        { value: 196, why: "That is the speed at the end, 1.96 m/s, in centimeters a second. The distance is asked.", mistake: "stopped-early", work: ["9.8 × 0.2 = 1.96 m/s"] },
      ],
      solution: ["The average momentum changes at the rate of the average force. Gravity is the same all over the packet, so the average force is the weight.", "So the middle of the packet falls just as a stone does: ½ g t².", "½ × 9.8 × 0.2² = ½ × 9.8 × 0.04 = 0.196 m.", "That is 19.6 cm."],
      sense: "The packet may be wide or narrow, and may spread on the way. Since the force is the same everywhere, that makes no difference for the middle.",
    },
    // Why does F = m a work so well for a baseball?
    rlyf3q: {
      idea: "newton", level: 2, options: [null, { mistake: "big-things-exempt" }, { mistake: "big-things-exempt" }],
      solution: ["For every packet the average momentum changes at the rate of the average force. That law has no exceptions.", "The average force is the force at the middle, if the force hardly changes from one end of the packet to the other.", "The packet of a baseball can be far narrower than an atom, and the hills that it meets are meters wide. So all of it feels the same push.", "Then the middle follows F = m a, and nothing else is there to be seen."],
      sense: "Take an electron near a nucleus instead. Its cloud is as wide as the whole region in which the pull changes, and there F = m a for a point is of no use.",
    },
    // The operator of a quantity A commutes with H, so their order doesn't matter. What follows?
    "1hjuqs": {
      idea: "order", level: 2, options: [{ mistake: "nothing-exact" }, null, { mistake: "one-case-for-all" }],
      solution: ["The average of A changes at the rate of the average of (i/ħ)(H A − A H).", "If H and A may be exchanged, H A − A H is zero. It is zero for every state, not only for special ones.", "So the average of A never changes. The quantity is conserved."],
      sense: "In words: H goes with waiting. If it makes no difference whether you first wait and then ask, or first ask and then wait, waiting changes nothing about the answer.",
    },
  },
};
