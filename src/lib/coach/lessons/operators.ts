/** What the coach knows about the lesson on operators. README.md in the folder above says how such a file is made. */
import { fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, G_EARTH as g, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "average-is-a-reading", habit: "names", name: "Took the average for a reading",
    thinking: "The average comes out of your calculation as one neat number, so it feels like what a meter would show. If you measure a table ten times, the readings really do all land close to their average.",
    why: [
      "Roll a die. The average is 3.5, but no die has ever shown 3.5. Every roll gives you 1, 2, 3, 4, 5 or 6.",
      "Atoms are the same. If half of them show 2 eV and half show 6 eV, the average is 4 eV, and yet there isn't a single atom with 4 eV among them. You can see it in the light of a glowing gas. It has a few sharp colors that come from steps between the real levels, and it's dark where the averages would be.",
    ],
    fix: "Keep two things apart: what one reading can show, and what many readings average to. The average can land where no reading ever does.",
    always: "One reading gives you a special number. Only a crowd has an average.",
  },
  {
    id: "amplitude-as-chance", habit: "adding", name: "Used the amplitude as a chance",
    thinking: "The amplitudes are the numbers you're given, so you weighed with them. A larger amplitude does mean a larger chance, so you were heading in the right direction.",
    why: [
      "Add 0.6 and 0.8 and you get 1.4, but chances can never add up to more than 1. Square them first and it works out: 0.36 + 0.64 = 1.",
      "An amplitude can also be −0.8 or 0.8i, and nobody finds an atom in minus 80 cases out of a hundred. Only the square of its length is always a number from 0 to 1.",
    ],
    fix: "Square the length of every amplitude before you count or weigh anything with it.",
    always: "Square first, then weigh. The squares have to add up to 1.",
  },
  {
    id: "wrong-place", habit: "reading", name: "Took a number from the wrong place",
    thinking: "There were two things side by side that look alike, like two places in a table, two chances, or the top and bottom of a fraction. You had the right kind of numbers, but one of them came from the spot next door.",
    why: [
      "Read the two little numbers as a trip from right to left. A₁₂ goes from 2 to 1, so it multiplies C₂, where the trip starts, and the result belongs to D₁, where the trip ends.",
      "You can test it on the simplest state there is, C₁ = 1 and C₂ = 0. Nothing is in state 2, so A₁₂ and A₂₂ can't have any say in the result. If they do when you work it out, two numbers have traded places.",
    ],
    fix: "For the new amplitude 1, go along the first row of the table. Multiply each number by the old amplitude that has the same last little number.",
    always: "The last little number is where the trip starts, the first is where it ends.",
  },
  {
    id: "one-term-only", habit: "part", name: "Left out part of the sum",
    thinking: "You worked with the part that stands out, like the numbers on the diagonal, the first of two terms, or the levels without their chances. What you did with it is fine, and the rest is easy to miss because it's off to the side.",
    why: [
      "Take the operator that swaps two states. It has two zeros on its diagonal, so if only the diagonal counted, it would leave nothing of any state. But this operator flips a whole ammonia molecule over and doesn't lose a thing.",
      "A sandwich with two states has four products: from 1 to 1, from 2 to 2, from 1 to 2 and from 2 to 1. If you drop the last two, ammonia with two equal amplitudes comes out at 5 instead of 3. The parts that cross over are what holds molecules together.",
    ],
    fix: "Count the products before you add. With two states, there are two for each new amplitude and four in a sandwich.",
    always: "With two states, it's two products in a row and four in a sandwich.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a star or a minus sign",
    thinking: "You had the right numbers, but one little mark went missing along the way: a minus, a star, or the minus that comes from i times i. It happens easily, because the line looks just as reasonable without it.",
    why: [
      "Take the amplitude 0.8i. If you multiply it by itself you get −0.64, a chance below zero, and that can't be. With the star it's (−0.8i) × 0.8i = 0.64.",
      "A minus between two amplitudes matters just as much. The ammonia state with 1 and 1 has the energy 3, and the one with 1 and −1 has 7. The sizes are the same, and that one sign takes you from the lowest level to the highest.",
    ],
    fix: "Write down every sign and every star first, and multiply the numbers only after that.",
    always: "The left side of a sandwich wears the stars, and i × i is −1.",
  },
  {
    id: "falls-in-time", habit: "cause", name: "Told it as a fall in time",
    thinking: "Things around you run down. A ball rolls to the bottom and stays there, and atoms left alone do give off light and end up in their lowest level. So that looks like the reason the lowest state is special.",
    why: [
      "There's no clock anywhere in the argument. It compares states with each other, the way you'd compare heights on a map. The lowest point of a valley is the lowest point whether or not a ball ever rolls there.",
      "And to fall, an atom has to give its energy to something. Left entirely to itself, a mixture of two levels keeps the same chances forever, because each arrow only turns. Its average energy doesn't drop at all.",
    ],
    fix: "Ask what happens to the average when you change the state a little, not what happens to the atom later on.",
    always: "The lowest state is a place on the map, not the end of a trip.",
  },
  {
    id: "way-down", habit: "direction", name: "Lost track of which way is down",
    thinking: "With energies below zero, it's easy to lose track of which way is down. The number −79 looks like more than −77.5, and zero looks like the least anything could have.",
    why: [
      "Think of a thermometer in winter. −20 degrees is colder than −10, even though 20 is the larger number, and 0 isn't the coldest it can get.",
      "We count the energy of an electron in an atom from far away, where the electron is free, and call that zero. Bound electrons are below it, so −13.6 eV is deep down and −3.4 eV is closer to the edge. An average of levels can't be deeper than the deepest of them, so every guess ends up at the true level or above it.",
    ],
    fix: "Draw the energies as marks on a ladder, with zero where the electron is free. Then you can see which way is up.",
    always: "Draw the ladder. A guess is on the lowest rung or above it.",
  },
  {
    id: "cancel-means-none", habit: "direction", name: "Took a zero average for nothing there",
    thinking: "The average is zero, and zero usually means there's nothing there. For things that can't be negative, like weights or prices, that's right.",
    why: [
      "Walk ten steps to the left and ten to the right. On average you went nowhere, but your legs know that you walked.",
      "Momentum has a direction, so left and right cancel. Its square doesn't have one: (−5)² is 25, just like 5². So for a wave in a box, the average of P² is far from zero, and so is the energy of motion.",
    ],
    fix: "Ask whether the quantity can be both plus and minus. If it can, look at the average of its square before you decide that nothing is there.",
    always: "If the average is zero, things may just be canceling. Look at the squares too.",
  },
  {
    id: "nothing-exact", habit: "limits", name: "Read too much into the uncertainty rule",
    thinking: "Uncertainty is the most famous word in quantum mechanics, and it's usually told without the fine print. So it sounds as if everything were blurred, or as if an operator that does something odd couldn't be measured.",
    why: [
      "The rule is about pairs, and only certain pairs. The lowest energy of hydrogen is −13.6 eV for every atom at any time. Levels in atoms are so exact that our best clocks are built on them.",
      "The trouble is between a position and the momentum along the same line. Position along x and momentum along y don't bother each other, because when you step along y to find a slope, x doesn't change at all.",
    ],
    fix: "Ask which two operators are meant and whether their order makes a difference. If it doesn't, you can know both.",
    always: "Only pairs whose order matters are uncertain, so name the pair first.",
  },
  {
    id: "verbs-as-numbers", habit: "limits", name: "Treated operators like numbers",
    thinking: "3 × 5 is the same as 5 × 3, and you've relied on that since grade school. So two operators side by side look like a product, where the order is just a matter of how you write it.",
    why: [
      "Take “add 1” and “double”, and start with 5. If you add first and then double, you get 12. If you double first and then add, you get 11. Each step is harmless, but the order still counts.",
      "A slope does the same thing. Take the wave ψ = x. Multiply by x first and then take the slope: x² has the slope 2x. Take the slope first and then multiply by x: 1 × x = x. The two differ by x, and that's ψ itself.",
    ],
    fix: "Let the operators act one at a time, from right to left, on something definite. When you take the slope of a product, both factors change.",
    always: "The operator on the right goes first, and the slope of a product has two parts.",
  },
  {
    id: "small-ball", habit: "picture", name: "Pictured a little ball or stick",
    thinking: "You pictured something you could hold, like a ball running along a path, or an arrow like a stick that can lie along a line. That picture is right for everything large, so it comes to mind all by itself.",
    why: [
      "An electron that ran around the nucleus like a moon would give off light the whole time, and it would spiral in within about a hundredth of a billionth of a second. But atoms have been around for billions of years. The cloud of a state with a definite energy stands still, and no average in it goes around.",
      "The arrow of angular momentum isn't a stick either. If it pointed exactly along an axis, its parts along the other two would be exactly zero, and you'd know all three at once. That's why it's always a bit longer than its largest part. For l = 2 it's 2.45 long, not 2.",
    ],
    fix: "Let go of the picture and ask what's measured: a chance, an average, or a length you get from its square.",
    always: "Ask what the average does, and let go of the ball and the stick.",
  },
  {
    id: "big-things-exempt", habit: "limits", name: "Thought large things are exempt",
    thinking: "Nobody has ever seen a baseball in two places, so it seems that large things follow different laws, and that the strange rules are switched off for them.",
    why: [
      "Where would the border be? One atom follows the rules, and so do ten. Molecules of 2,000 atoms have been sent through gratings, and they made stripes. Nobody has ever found a border.",
      "What changes is how big ħ is next to everything else. For a thrown ball, position times momentum is about 1 in standard units, and ħ is 10⁻³⁴. The rule X P − P X = iħ holds for the ball too, but the difference is far too small to notice.",
    ],
    fix: "Keep the rule and compare sizes. Put ħ next to position times momentum, or the width of the packet next to the width of the hill.",
    always: "The rule holds for everything. Ask how small ħ is next to it.",
  },
  {
    id: "middle-for-all", habit: "part", name: "Let the middle speak for everything",
    thinking: "The middle is where the thing seems to be, so that's the only place you asked. For a stone that's right, because every piece of it feels the same push.",
    why: [
      "Think of a long ship lying across two currents. What the water does at the middle doesn't tell you much about the bow and the stern. The ship feels the average of all of it.",
      "Now try it with numbers. Half of a packet is at 1 and half is at 3, and the push is the square of the position. The pushes are 1 and 9, so their average is 5. But at the middle, at 2, the push is only 4.",
    ],
    fix: "First find the value at each piece. Then weigh the values with the chances, and add.",
    always: "First the push on every piece, then the average.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Missed a square",
    thinking: "Twice as much of one thing means twice as much of the other, with no squares anywhere. That works for prices and so many other things that it's the first thing anyone tries.",
    why: [
      "Draw an arch, and then draw it again twice as wide but just as high. Every slope is half as steep, and it takes twice the distance to change, so the bend is a quarter and not a half. That's why squeezing a wave to half its width costs four times the energy of motion.",
      "Falling works the same way. In twice the time a stone falls four times as far, because it falls longer and it's also moving faster.",
    ],
    fix: "Before you scale anything, ask what happens to it when you double one number. Does it double, go up four times, or drop to half?",
    always: "Double one number and ask: twice, four times, or half?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is true, and you need it along the way. It took some work to find, so it feels like the end of the road.",
    why: [
      "Once the operator has acted, you have a list, not an average yet. In the lesson, ammonia had the list 1.4 and 2.8. Only when each number met its partner in the state did the average come out, and it was 3.08.",
      "It's the same with squares. For l = 2, the number l(l + 1) is 6. But an arrow of length 6 would have parts of up to nearly 6 along an axis, and the largest anyone finds is 2. So 6 has to be the square, and the length is its root.",
    ],
    fix: "Before you answer, say in words what your number is: a square, a chance, a list, an average or a factor.",
    always: "Say what your number is, then read the question again.",
  },
  {
    id: "one-case-for-all", habit: "part", name: "Took one case for the whole",
    thinking: "The case you know best stood in for all of them. Maybe it was the best of your tries, the best-known example, or the state you'd just worked out. That's how people learn, so it comes naturally.",
    why: [
      "The tallest person on your street tells you that the tallest person in the country is at least that tall. It doesn't tell you that they're the same person. The best guess and the true level are related in just that way.",
      "And one example isn't the whole rule. It's true that the energy commutes with H. But so does the angular momentum in an atom, and so does the momentum in empty space.",
    ],
    fix: "Ask what the case really shows. It may show that something is possible, or give you a limit, without ruling out everything else.",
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
  ["The spin of an electron", "up", "down"], ["An electron in a trap with two dips", "in the left dip", "in the right dip"], ["A photon", "polarized vertically", "polarized horizontally"],
] as const;
/** Pairs of amplitudes whose squares add up to 1. */
const LISTS: readonly Pair[] = [[0.6, 0.8], [0.8, 0.6], [0.6, -0.8], [0.8, -0.6], [0.28, 0.96], [0.96, 0.28], [0.96, -0.28], [0.28, -0.96]];
/** Whole numbers for a special state; the other special state is q, −p. */
const SPECIAL: readonly Pair[] = [[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, -1], [1, -2], [2, -1]];
/** A question with two special states: p, q with the number m, and q, −p with the number n. */
const question = ([p, q]: Pair, n: number, d: number): Table => [[n + d * p * p, d * p * q], [d * p * q, n + d * q * q]];
const pair = (s: Pair): string => `${num(s[0])} and ${num(s[1])}`;
const grown = (f: number): string => (f === 1 ? "has stayed the same" : f === -1 ? "has only flipped its sign" : f === 0 ? "has become zero" : `is now ${num(f)} times what it was`);

const ideas: Idea[] = [
  {
    id: "table", name: "A verb as a table",
    spot: "You have a table of numbers and a list of amplitudes. You're asked for the new list, or for the state that comes back unchanged except for a factor.",
    teach: [
      "Think of a strange money machine. For each euro you put in, it pays out 2 euros and 1 dollar. For each dollar, it pays out 1 euro and nothing else. If you put in 6 euros and 8 dollars, how many euros come out? The 6 euros bring 6 × 2 = 12 and the 8 dollars bring 8 × 1 = 8, so you get 20.",
      "The machine's four rates are the table. A₁₁ = 2 is euros per euro, and A₁₂ = 1 is euros per dollar, which you read from right to left: from 2, to 1. So for the euros that come out you need the first row, with each rate multiplying its own kind of money. An operator does the same with amplitudes, except that those can also be negative or have an i.",
      "Is there a mix of money that comes back in the same proportion, just more or less of it? Try different amounts and see whether both kinds grow by the same factor. If they do, you've found a special mix. Special states are mixes like that, and the factor is the answer to the operator's question.",
    ],
    see: {
      demo: { plot: "levels" },
      guess: "At the middle of the graph, the two numbers on the diagonal are both 0, and the link beside them is 0.6. Will the two special numbers there both be 0, as the diagonal says? Look at the middle, then change the link.",
      saw: "At the middle, the special numbers are 0.6 and −0.6. The diagonal doesn't decide it alone, because what crosses over pushes the two apart. With the link at 0 they do meet at 0. Far out to the sides the diagonal wins, and the link hardly matters.",
    },
    plan: [
      "Write the state's list next to the table.",
      "For the new amplitude 1, use the first row: A₁₁ times C₁ plus A₁₂ times C₂. For the new amplitude 2, use the second row.",
      "Put in every minus sign, and i × i = −1, before you add.",
      "If you're asked about a special state, divide each new number by the old one. If you get the same factor every time, the state is special and the factor is its number.",
    ],
    say: {
      ask: "A friend says, “An operator is just a number that multiplies the state.” What would you add?",
      points: ["An operator turns a list of amplitudes into another list", "Every old amplitude can contribute to every new one", "Only a special state comes back as the same list times a number", "That number is the answer to the operator's question"],
      model: "Usually an operator turns the state you give it into a different one. Each new amplitude is a mixture of all the old ones, and the table tells you how much of each. Only for a few special states does everything grow by the same factor. For those the operator does act like a number, and it's the number you'd measure.",
    },
    step: "A verb as a table",
    before: { lesson: "hamiltonian", what: "the first of these tables, the one that tells you how a state changes with time" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [who, one, two] = r.pick(HOMES), s = r.pick(LISTS), t: Table = [[r.int(-3, 5), r.not(-4, 5, [0])], [r.not(-4, 5, [0]), r.int(-3, 5)]], i = r.int(0, 1), value = line(t, i, s), from = i === 0 ? "first" : "second";
        if (Math.abs(value) < 0.15) return null;
        const columns = r.chance(0.35), other = 1 - i;
        const turned = tidy(t[0][i] * s[0] + t[1][i] * s[1]);
        return {
          question: columns
            ? `An operator turns state 1 alone into the list ${num(t[0][0])} and ${num(t[1][0])}, and state 2 alone into ${num(t[0][1])} and ${num(t[1][1])}. ${who} has the amplitudes ${num(s[0])} for state 1 (${one}) and ${num(s[1])} for state 2 (${two}). What's the ${from} number of the list the operator makes from it?`
            : `${who} has the amplitudes C₁ = ${num(s[0])} for state 1 (${one}) and C₂ = ${num(s[1])} for state 2 (${two}). An operator has the table ${table(t)}. What's the ${from} amplitude of the new list, D${low[i]}?`,
          right: { value, why: `The new amplitude ${i + 1} is ${products([[t[i][0], s[0]], [t[i][1], s[1]]])} = ${num(value, 4)}.` },
          wrong: [
            { value: t[i][i] * s[i], why: `That's only what goes from state ${i + 1} to itself. State ${other + 1} contributes too.`, mistake: "one-term-only", work: [`${num(t[i][i])} × ${inside(s[i])} = ${num(t[i][i] * s[i], 4)}`] },
            { value: turned, why: columns ? `You multiplied the two numbers that state ${i + 1} gives, but they belong to two different new amplitudes.` : `You went down the column. Those numbers tell you where state ${i + 1} goes, not what arrives there.`, mistake: "wrong-place", work: [i === 0 ? `${products([[t[0][0], s[0]], [t[1][0], s[1]]])} = ${num(turned, 4)}` : `${products([[t[0][1], s[0]], [t[1][1], s[1]]])} = ${num(turned, 4)}`] },
            { value: line(t, other, s), why: `That's the ${i === 0 ? "second" : "first"} number of the new list. You get it from ${columns ? `the ${i === 0 ? "second" : "first"} number of each list` : "the other row"}.`, mistake: "wrong-place", work: [`${products([[t[other][0], s[0]], [t[other][1], s[1]]])} = ${num(line(t, other, s), 4)}`] },
            { value: line(t, i, [Math.abs(s[0]), Math.abs(s[1])]), why: "A minus sign in front of an amplitude got lost.", mistake: "lost-sign", work: [`${products([[t[i][0], Math.abs(s[0])], [t[i][1], Math.abs(s[1])]])} = ${num(line(t, i, [Math.abs(s[0]), Math.abs(s[1])]), 4)}`] },
          ],
          typed: { unit: "", hint: columns ? "The state is so much of state 1 plus so much of state 2. What does each part add to the number you want?" : `D${low[i]} = A${low[i]}₁ C₁ + A${low[i]}₂ C₂.` },
          solution: [
            columns ? `The state is ${num(s[0])} times state 1 plus ${num(s[1])} times state 2. Amplitudes add, so we can let the operator act on each part separately.` : `For the new amplitude ${i + 1} we need the ${from} row of the table: ${num(t[i][0])} is for what comes from state 1, and ${num(t[i][1])} is for what comes from state 2.`,
            `State 1 contributes ${num(t[i][0])} × ${inside(s[0])} = ${num(t[i][0] * s[0], 4)}, and state 2 contributes ${num(t[i][1])} × ${inside(s[1])} = ${num(t[i][1] * s[1], 4)}.`,
            `Together: ${sum(t[i][0] * s[0], t[i][1] * s[1])} = ${num(value, 4)}.`,
          ],
          sense: Math.abs(value) > 1 ? "This is larger than 1, so it can't be an amplitude the thing really has. That's fine, because an operator that asks a question only gives us a list to calculate with." : "Try your method on something that's entirely in state 1. Only the contribution from state 1 should be left.",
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
            question: `The operator of some quantity has the table ${table(t)}. For the state with the amplitudes ${pair(s)}, a measurement always gives the same answer. What is it? (We've left out the common factor that makes the squares add up to 1, since it changes nothing here.)`,
            right: { value: m, why: `The operator turns ${pair(s)} into ${num(first)} and ${num(line(t, 1, s))}. Both numbers are ${num(m)} times what they were.` },
            wrong: [
              { value: first, why: "That's the first number of the new list. The answer is the factor it grew by.", mistake: "stopped-early", work: [`${products([[t[0][0], p], [t[0][1], q]])} = ${num(first)}`] },
              { value: t[0][0], why: "That's only the number on the diagonal. It would be the answer if nothing crossed over from state 2 to state 1.", mistake: "one-term-only", work: [`A₁₁ = ${num(t[0][0])}`] },
              { value: wrongSign, why: "The second product went in with the wrong sign.", mistake: "lost-sign", work: [`${sum(t[0][0] * p, -t[0][1] * q)} = ${num(t[0][0] * p - t[0][1] * q)}`, ...(p === 1 ? [] : [`${num(t[0][0] * p - t[0][1] * q)} / ${p} = ${num(wrongSign)}`])] },
              { value: t[0][0] + t[0][1], why: "You added the two numbers in the row, but each one has to be multiplied by its amplitude first.", mistake: "one-term-only", work: [`${sum(t[0][0], t[0][1])} = ${num(t[0][0] + t[0][1])}`] },
            ],
            typed: { unit: "", hint: "Let the operator act on the list. What factor did each number change by?" },
            solution: [
              "A state with a definite answer comes back from the operator as the same list times a number, and that number is the answer.",
              `First row: ${products([[t[0][0], p], [t[0][1], q]])} = ${num(first)}. That's ${num(m)} times ${num(p)}.`,
              `Second row: ${products([[t[1][0], p], [t[1][1], q]])} = ${num(line(t, 1, s))}. That's ${num(m)} times ${inside(q)}.`,
              `The factor is the same both times, so the state is special and its number is ${num(m)}.`,
            ],
            sense: "If the two rows had given different factors, the state wouldn't be special, or one of them would have a slip in it. So the second row is a free check.",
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
          right: { text: pair(right), value: pair(right), why: `${pair(right)} becomes ${out(right)}, which is ${num(factor)} times the same list.` },
          wrong: wrong.map(([v, mistake]) => ({
            text: pair(v), value: pair(v), mistake,
            why: v[0] === 0 || v[1] === 0 ? `${pair(v)} becomes ${out(v)}. Some of the other state has gotten in, so it doesn't come back as it was.` : `${pair(v)} becomes ${out(v)}. The first number ${grown(line(t, 0, v) / v[0])}, and the second ${grown(line(t, 1, v) / v[1])}, so no single factor works.`,
            work: [`${products([[t[0][0], v[0]], [t[0][1], v[1]]])} = ${num(line(t, 0, v))}`, "Only the first number was tried."],
          })),
          solution: [
            "A state with a definite answer comes back as the same list times a number. So let the operator act on each list and compare.",
            `First row for ${pair(right)}: ${products([[t[0][0], right[0]], [t[0][1], right[1]]])} = ${num(line(t, 0, right))}.`,
            `Second row: ${products([[t[1][0], right[0]], [t[1][1], right[1]]])} = ${num(line(t, 1, right))}.`,
            `So ${pair(right)} becomes ${out(right)}, which is ${num(factor)} times ${pair(right)}. In the other lists, the two numbers change by different factors.`,
          ],
          sense: "A list of two numbers only has room for two special states that exclude each other. Every other list is a mixture of them.",
          // Another way: a certain answer has no spread, so the average of the square is the square of the average.
          proof: () => [right, ...wrong.map(([v]) => v)].filter((v) => { const D = [line(t, 0, v), line(t, 1, v)], all = v[0] ** 2 + v[1] ** 2, mean = (v[0] * D[0] + v[1] * D[1]) / all; return Math.abs((D[0] ** 2 + D[1] ** 2) / all - mean * mean) < 1e-9; }).map(pair).join("; "),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        if (n === 0 || Math.abs(n) === 1) return null;
        const got = line(t, 0, other), bad = (t[0][0] * other[0] - t[0][1] * other[1]) / other[0];
        return {
          question: `A quantity you can measure has the table ${table(t)}. One state with a definite answer is ${pair(s)}, and its answer is ${num(m)}. What's the other possible answer?`,
          right: { value: n, why: `The other special state excludes this one, so it's ${pair(other)}. The operator turns it into ${num(got)} and ${num(line(t, 1, other))}, which is ${num(n)} times the same list.` },
          wrong: [
            { value: bad, why: `You took ${pair([other[0], -other[1]])}. That list doesn't exclude ${pair(s)}, because the products don't add up to zero.`, mistake: "lost-sign", work: [`${products([[t[0][0], other[0]], [t[0][1], -other[1]]])} = ${num(t[0][0] * other[0] - t[0][1] * other[1])}`] },
            { value: t[1][1], why: "That's a number on the diagonal. It's only an answer when nothing crosses over, and here something does.", mistake: "one-term-only", work: [`A₂₂ = ${num(t[1][1])}`] },
            { value: got, why: "That's the first number of the new list. There's one step left: what factor did it grow by?", mistake: "stopped-early", work: [`${products([[t[0][0], other[0]], [t[0][1], other[1]]])} = ${num(got)}`] },
            { value: -m, why: "The second answer isn't just the first with a minus sign. You have to work it out from the table.", mistake: "one-case-for-all", work: [`If one answer is ${num(m)}, the other must be ${num(-m)}.`] },
          ],
          typed: { unit: "", hint: "Two special states with different answers exclude each other: multiply matching numbers, add, and you get zero. Which list does that with this one?" },
          solution: [
            "Special states with different answers exclude each other, so look for a list whose products with the first one add up to zero.",
            `That's ${pair(other)}, because ${products([[p, other[0]], [q, other[1]]])} = 0.`,
            `Let the operator act on it: ${products([[t[0][0], other[0]], [t[0][1], other[1]]])} = ${num(got)}, and ${products([[t[1][0], other[0]], [t[1][1], other[1]]])} = ${num(line(t, 1, other))}.`,
            `Both are ${num(n)} times what went in, so the other answer is ${num(n)}.`,
          ],
          sense: `Here's a quick check that always works. The two answers add up to ${sum(m, n)} = ${num(m + n)}, and so do the numbers on the diagonal, ${sum(t[0][0], t[1][1])}.`,
          proof: () => t[0][0] + t[1][1] - m,
        };
      }
      if (kind === 1) {
        const a: Table = [[r.int(-2, 3), r.not(-3, 3, [0])], [r.not(-3, 3, [0]), r.int(-2, 3)]], b: Table = [[r.int(-2, 3), r.not(-3, 3, [0])], [r.not(-3, 3, [0]), r.int(-2, 3)]], c = r.pick([[1, 1], [1, 2], [2, 1], [1, -1], [3, 1], [1, 3], [2, -1]] as const), [who] = r.pick(HOMES);
        const step: Pair = [line(a, 0, c), line(a, 1, c)], value = line(b, 0, step), back: Pair = [line(b, 0, c), line(b, 1, c)];
        if (value === 0 || Math.abs(value) > 40) return null;
        return {
          question: `${who} has a state with the amplitudes ${pair(c)}, leaving out a common factor. First the operator A acts on it and then the operator B, which we write as B A |φ⟩. The tables are ${table(a)} and ${table(b, "B")}. What's the first number of the final list?`,
          right: { value, why: `A turns it into ${pair(step)}. Then the first row of B gives ${products([[b[0][0], step[0]], [b[0][1], step[1]]])} = ${num(value)}.` },
          wrong: [
            { value: line(a, 0, back), why: "You let B go first. The operator next to the state goes first, and that's A.", mistake: "verbs-as-numbers", work: [`B first: ${pair(back)}`, `then A: ${products([[a[0][0], back[0]], [a[0][1], back[1]]])} = ${num(line(a, 0, back))}`] },
            { value: a[0][0] * b[0][0] * c[0] + a[0][1] * b[0][1] * c[1], why: "You multiplied the tables number by number. But the second operator needs the whole list that the first one made.", mistake: "verbs-as-numbers", work: [`${products([[a[0][0] * b[0][0], c[0]], [a[0][1] * b[0][1], c[1]]])} = ${num(a[0][0] * b[0][0] * c[0] + a[0][1] * b[0][1] * c[1])}`] },
            { value: step[0], why: "That's the list after A alone. B still has to act on it.", mistake: "stopped-early", work: [`${products([[a[0][0], c[0]], [a[0][1], c[1]]])} = ${num(step[0])}`] },
          ],
          typed: { unit: "", hint: "Read from right to left. Work out the whole list after A, then let B act on that list." },
          solution: [
            "Read B A |φ⟩ from right to left. A is next to the state, so A goes first.",
            `A gives ${products([[a[0][0], c[0]], [a[0][1], c[1]]])} = ${num(step[0])} and ${products([[a[1][0], c[0]], [a[1][1], c[1]]])} = ${num(step[1])}.`,
            `Now B acts on ${pair(step)}. Its first row gives ${products([[b[0][0], step[0]], [b[0][1], step[1]]])} = ${num(value)}.`,
          ],
          sense: line(a, 0, back) === value ? "Here the other order happens to give the same first number, but that's just an accident of these tables." : `In the other order you'd get ${num(line(a, 0, back))}. With operators, the order counts.`,
          // Another way: first make one table out of the two, then let it work once.
          proof: () => { const both = [0, 1].map((k) => b[0][0] * a[0][k] + b[0][1] * a[1][k]); return both[0] * c[0] + both[1] * c[1]; },
        };
      }
      const h = r.int(-3, 6), k = r.not(-5, 5, [0]), up = r.sign(), value = h + up * k;
      if (value === 0 || Math.abs(value) === 1) return null;
      const T: C[][] = [[[h, 0], [0, -k]], [[0, k], [h, 0]]], state: C[] = [[1, 0], [0, up]], [who] = r.pick(HOMES), front = k > 0 ? `(${cx([0, -k])})` : cx([0, -k]);
      return {
        question: `${who} is asked a question whose table is A₁₁ = A₂₂ = ${num(h)}, A₁₂ = ${cx([0, -k])}, A₂₁ = ${cx([0, k])}. Its state has the amplitudes 1 and ${cx([0, up])}, leaving out a common factor. The answer is always the same. What is it?`,
        right: { value, why: `First row: ${num(h)} + ${front} × ${up < 0 ? "(−i)" : "i"} = ${sum(h, up * k)} = ${num(value)}. The second row gives ${num(value)} times ${cx([0, up])}, so it's the same factor.` },
        wrong: [
          { value: h - up * k, why: "You took i × i as +1. It's −1, and that flips the sign of the second part.", mistake: "lost-sign", work: ["i × i = 1", `${sum(h, -up * k)} = ${num(h - up * k)}`] },
          { value: h, why: "You only used the diagonal. The numbers with an i make something cross over too.", mistake: "one-term-only", work: [`A₁₁ × 1 = ${num(h)}`] },
          { value: up * k, why: "That's only what crosses over from state 2. State 1 also contributes to itself.", mistake: "one-term-only", work: [`${cx([0, -k])} × ${up < 0 ? "(−i)" : "i"} = ${num(up * k)}`] },
        ],
        typed: { unit: "", hint: "Work out the first row of the table, with i × i = −1. The first amplitude was 1, so your result is the factor itself." },
        solution: [
          `Take the first row: ${num(h)} × 1 + ${front} × ${up < 0 ? "(−i)" : "i"}.`,
          `Since i × i is −1, the second part is ${num(up * k)}. So the first number was 1 before, and now it's ${sum(h, up * k)} = ${num(value)}.`,
          `Check it with the second row: ${cx([0, k])} × 1 + ${inside(h)} × ${up < 0 ? "(−i)" : "i"} = ${cx([0, k + up * h])}, which is ${num(value)} times ${cx([0, up])}.`,
          `Both numbers have the factor ${num(value)}, so that's the answer.`,
        ],
        sense: "There are i's in the table, and still the answer is an ordinary number. It has to be, because A₂₁ is the star of A₁₂.",
        proof: () => sandwich(T, state)[0] / 2,
      };
    },
  },
  {
    id: "average", name: "Averages from amplitudes",
    spot: "You know the levels and their amplitudes, or a table and a state. You're asked for an average, a chance, or what a single measurement shows.",
    teach: [
      "A museum charges children 2 dollars and adults 6. Out of a hundred visitors, 36 are children and 64 are adults, so the register has 72 + 384 = 456 dollars and the average visitor paid 4.56. But nobody paid 4.56. The shares did the weighing, and in a state the shares are the squares of the amplitudes: 0.6² = 0.36 and 0.8² = 0.64.",
      "For that you need the special states. If all you have is a table in some other base states, use the sandwich. Each of its products takes you from one base state to another or back to the same one, so there are four ways to go: from 1 to 1, from 2 to 1, from 1 to 2 and from 2 to 2. For each way, multiply the starred amplitude where it ends, the number in the table, and the amplitude where it starts. Then add all four.",
      "The two that cross over can raise the average or lower it, and that depends on the sign between the amplitudes.",
      "Both methods give the same number, an average over many atoms. A single atom always shows one of the special numbers, sometimes this one and sometimes that one.",
    ],
    see: {
      demo: { plot: "spinbeams" },
      guess: "Atoms with half a unit of spin go through a tilted magnet. Set the number of halves to 1 and the tilt to 60°, so that the average of m ÷ j is 0.5. Will there be any atoms at 0.5?",
      saw: "There are only two beams, one at 1 and one at −1, and nothing at all at 0.5. The lower beam is a third as tall as the upper one, so three quarters of the atoms go up and one quarter goes down, and ¾ − ¼ is 0.5. That's the average of the crowd, but no atom ever shows it.",
    },
    plan: [
      "If you know the levels and their amplitudes, square each amplitude, multiply by its level, and add.",
      "If you have a table instead, let it act on the state, row by row, and write down the new list.",
      "Multiply each new number by its partner in the state, with a star on the partner, and add.",
      "Check that the average is between the lowest level and the highest.",
    ],
    say: {
      ask: "The average energy of these atoms is 4.56 eV. Your friend wants to see an atom with 4.56 eV. What do you say?",
      points: ["Each single atom shows one of the levels, 2 eV or 6 eV", "The chances are the squares of the amplitudes", "The average weighs the levels with these chances", "It belongs to many atoms, not to one"],
      model: "There isn't one. Every atom you measure shows either 2 eV or 6 eV, because those are the only levels it has. The state only tells you how often each one comes up. With 36 in a hundred at 2 eV and 64 at 6 eV, the average is 4.56 eV, in the same way that the average family can have 1.7 children.",
    },
    step: "The average in one line",
    before: { lesson: "probability", what: "chances, and how to weigh an average with them" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [what, levels, unit] = r.pick([
          ["sodium atoms", [0, 2.1], "eV"], ["hydrogen atoms", [-13.6, -3.4], "eV"], ["hydrogen atoms", [-3.4, -1.5], "eV"], ["mercury atoms", [0, 4.9], "eV"], ["electrons in a thin layer", [0.4, 1.6], "eV"], ["electrons in a thin layer", [0.4, 1.6, 3.6], "eV"],
          ["vibrating molecules", [1, 3, 5], "units"], ["vibrating molecules", [1, 3], "units"], ["neon atoms", [0, 16.6, 18.7], "eV"], ["trapped electrons", [2, 5], "eV"], ["trapped electrons", [3, 7], "eV"], ["trapped electrons", [1, 4, 9], "eV"],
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
            { text: `${of(mean)}`, value: mean, why: "That's the average over many of them. No single one ever has it.", mistake: "average-is-a-reading", work: [levels.map((x, i) => `${num(chance[i], 5)} × ${inside(x)}`).join(" + ") + ` = ${num(mean)}`] },
            { text: `${of(plain)}`, value: plain, why: "That's the middle of the levels. There's no level there, so no meter can show it.", mistake: "average-is-a-reading", work: ["Add the levels and divide by how many there are."] },
            { text: `${of(byAmplitude)}`, value: byAmplitude, why: "You weighed the levels with the amplitudes. That isn't an average, and it isn't a level either.", mistake: "amplitude-as-chance", work: [levels.map((x, i) => `${num(Math.abs(list[i]))} × ${inside(x)}`).join(" + ") + ` = ${num(byAmplitude)}`] },
          ].filter((w) => !levels.some((l) => Math.abs(l - w.value) < 0.05));
          return {
            question: `Many ${what} are all in the same state. The amplitudes are ${said}. ${who} measures the energy of one single atom or molecule. Which of these numbers can the meter show?`.replace("atom or molecule", what.includes("atoms") ? "atom" : what.includes("molecules") ? "molecule" : "electron"),
            right: { text: `${of(e)}`, value: e, why: `It's one of the levels in the state. It comes up in about ${num(100 * chance[hit], 2)} out of a hundred measurements.` },
            wrong: traps,
            solution: ["A single measurement gives one of the special numbers, and for the energy those are the levels in the state.", `The levels are ${levels.map((x) => num(x)).join(", ").replace(/, ([^,]*)$/, " and $1")} ${unit}, and the only one among the choices is ${of(e)}.`, "The state doesn't tell you which level comes next, only how often each one comes up."],
            sense: "It's like a die. You can roll anything from 1 to 6, but never the average, 3.5.",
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
              { value: N / levels.length, why: "You gave every level the same share, but the amplitudes tell you the shares are different.", mistake: "one-term-only", work: [`${num(N)} / ${levels.length} = ${num(N / levels.length)}`] },
              { value: N * (1 - chance[i]), why: `Those are all the others, the ones that don't show ${of(levels[i])}.`, mistake: "wrong-place", work: [`${num(N)} − ${num(value)} = ${num(N - value)}`] },
            ],
            typed: { unit: "", hint: `The amplitude for this level is ${num(list[i])}. How do you get a chance from an amplitude?` },
            solution: [`The amplitude for ${of(levels[i])} is ${num(list[i])}, so the chance is its square, ${num(chance[i], 5)}.`, `Out of ${num(N)}, that's ${num(chance[i], 5)} × ${num(N)} = ${num(value)}.`],
            sense: `The squares of all the amplitudes add up to 1, so everything gets counted exactly once: ${chance.map((c) => num(c, 5)).join(" + ")} = 1.`,
            // Another way: what the others leave over.
            proof: () => N - N * list.reduce<number>((a, c, k) => (k === i ? a : a + c ** 2), 0),
          };
        }
        if (Math.abs(mean) < 0.05) return null;
        const swapped = levels.reduce<number>((a, e, i) => a + e * chance[levels.length - 1 - i], 0);
        return {
          question: `Many ${what} are all in the same state. The amplitudes are ${said}. What's the average energy, in ${unit}?`,
          right: { value: mean, why: `The chances are ${chance.map((c) => num(c, 5)).join(", ").replace(/, ([^,]*)$/, " and $1")}. Weigh each level with its chance and you get ${of(mean)}.` },
          wrong: [
            { value: byAmplitude, why: "You weighed with the amplitudes. You have to square them first, or the weights add up to more than 1.", mistake: "amplitude-as-chance", work: [levels.map((x, i) => `${num(Math.abs(list[i]))} × ${inside(x)}`).join(" + ") + ` = ${num(byAmplitude)}`] },
            { value: plain, why: "That treats all the levels alike, but some of them come up more often than others.", mistake: "one-term-only", work: [`(${sum(...levels)}) / ${levels.length} = ${num(plain)}`] },
            { value: swapped, why: "The chances got paired with the wrong levels.", mistake: "wrong-place", work: [levels.map((x, i) => `${num(chance[levels.length - 1 - i], 5)} × ${inside(x)}`).join(" + ") + ` = ${num(swapped)}`] },
          ],
          typed: { unit, hint: "Square the amplitudes to get the chances. Then weigh each level with its chance." },
          solution: [`The chances are the squares: ${squares}.`, `Weigh each level with its chance: ${levels.map((x, i) => `${num(chance[i], 5)} × ${inside(x)}`).join(" + ")} = ${num(mean)}.`, `So the average is ${of(mean)}.`],
          sense: `It's between the lowest level, ${num(levels[0])}, and the highest, ${num(levels.at(-1)!)}, and the levels with the larger amplitudes pull it their way.`,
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
          question: `${who} has the amplitudes C₁ = ${num(s[0])} (${one}) and C₂ = ${num(s[1])} (${two}). In suitable units its energy table is ${table(T, "H")}. What's its average energy, in the same units?`,
          right: { value, why: `H gives the list ${num(D[0], 4)} and ${num(D[1], 4)}. Close the sandwich: ${products([[s[0], D[0]], [s[1], D[1]]]).replace(num(D[0]), num(D[0], 4))} = ${num(value, 4)}.` },
          wrong: [
            { value: straight, why: `You only used the diagonal. The two products that cross over are missing, and together they're ${num(cross, 4)}.`, mistake: "one-term-only", work: [`${sum(terms[0], terms[3])} = ${num(straight, 4)}`] },
            { value: tidy(straight + cross / 2), why: "The product that crosses over is there twice, once from 1 to 2 and once from 2 to 1. You counted it once.", mistake: "one-term-only", work: [`${sum(terms[0], terms[1], terms[3])} = ${num(tidy(straight + cross / 2), 4)}`] },
            { value: tidy(D[0] + D[1]), why: "You added the numbers of the new list, but each one has to be multiplied by its partner in the state first.", mistake: "stopped-early", work: [`${sum(D[0], D[1])} = ${num(tidy(D[0] + D[1]), 4)}`] },
            { value: tidy(straight - cross), why: "The products that cross over went in with the wrong sign.", mistake: "lost-sign", work: [`${sum(terms[0], -terms[1], -terms[2], terms[3])} = ${num(tidy(straight - cross), 4)}`] },
          ],
          typed: { unit: "", hint: "First let the table act on the state. Then multiply each new number by its partner, C₁ or C₂, and add." },
          solution: [
            `First let H act. The first row gives ${products([[T[0][0], s[0]], [link, s[1]]])} = ${num(D[0], 4)}.`,
            `The second row gives ${products([[link, s[0]], [T[1][1], s[1]]])} = ${num(D[1], 4)}.`,
            `Now close the sandwich by pairing each number with its partner in the state: ${num(s[0])} × ${inside(D[0])} = ${num(s[0] * D[0], 5)} and ${num(s[1])} × ${inside(D[1])} = ${num(s[1] * D[1], 5)}.`,
            `They add up to ${num(value, 4)}. There's no i in the amplitudes, so the stars don't change anything.`,
          ],
          sense: `Without the link, the average would be ${num(straight, 4)}. The link ${cross < 0 ? "lowers" : "raises"} it by ${num(Math.abs(cross), 4)}, because ${s[0] * s[1] > 0 ? "the two amplitudes have the same sign" : "the two amplitudes have opposite signs"} and the link is ${link < 0 ? "below" : "above"} zero.`,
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
          question: `Many ${what} are all in the same mixture of two levels, ${num(E1)} eV and ${num(E2)} eV. Their average energy is ${num(mean, 4)} eV. How large is the amplitude for ${num(upper ? E2 : E1)} eV? (Just give its size. The average can't tell you its sign or whether it has an i.)`,
          right: { value, why: `The chance for ${num(upper ? E2 : E1)} eV has to be ${num(chance)}, and the amplitude is its root, ${num(value)}.` },
          wrong: [
            { value: chance, why: "That's the chance. The amplitude is its square root.", mistake: "stopped-early", work: [upper ? `(${num(mean, 4)} − ${inside(E1)}) / ${num(E2 - E1)} = ${num(chance)}` : `(${num(E2)} − ${inside(round(mean, 4))}) / ${num(E2 - E1)} = ${num(chance)}`] },
            { value: other, why: `That's the amplitude for the other level, ${num(upper ? E1 : E2)} eV.`, mistake: "wrong-place", work: [`√(1 − ${num(chance)}) = ${num(other)}`] },
            { value: 0.707, why: "That would make both levels equally likely, and then the average would be halfway between them.", mistake: "one-case-for-all", work: ["Two levels, so ½ for each, and √½ = 0.707."] },
          ],
          typed: { unit: "", hint: "Call the unknown chance P. The average is P times one level plus (1 − P) times the other, so find P first." },
          solution: [
            `Let P be the chance for ${num(E2)} eV. Then the chance for ${num(E1)} eV is 1 − P, because the two add up to 1.`,
            `From ${num(E1)} to ${num(E2)} eV is a distance of ${num(E2 - E1)} eV, and the average has gone ${num(mean, 4)} − ${inside(E1)} = ${num(mean - E1, 4)} of it.`,
            `So P = ${num(mean - E1, 4)} / ${num(E2 - E1)} = ${num((mean - E1) / (E2 - E1))}.${upper ? "" : ` That leaves 1 − P = ${num(chance)} for ${num(E1)} eV.`}`,
            `The amplitude is the root of the chance: √${num(chance)} = ${num(value)}.`,
          ],
          sense: "The closer the average is to a level, the larger the amplitude for that level has to be.",
          // Another way: put a size in and see which average it gives.
          proof: () => solve((x) => (upper ? x * x * E2 + (1 - x * x) * E1 : x * x * E1 + (1 - x * x) * E2) - mean, 0, 1),
        };
      }
      const s = r.pick([...LISTS, [0.352, 0.936], [0.936, 0.352], [0.936, -0.352], [0.352, -0.936]] as const), E0 = r.int(1, 9), A = r.pick([0.5, 1, 1.5, 2, 3]), even = (s[0] + s[1]) / Math.SQRT2, lower = r.chance(0.5), amplitude = lower ? even : (s[0] - s[1]) / Math.SQRT2, value = 100 * amplitude ** 2;
      return {
        question: `${who} has the amplitudes ${num(s[0])} (${one}) and ${num(s[1])} (${two}). In its energy table, both numbers on the diagonal are ${num(E0)} and both numbers beside it are −${num(A)}. You measure its energy. How many times in a hundred do you find the ${lower ? "lower" : "higher"} level?`,
        right: { value, why: `The ${lower ? "lower" : "higher"} level belongs to two equal amplitudes with ${lower ? "the same sign" : "opposite signs"}. The amplitude to be in that state is ${num(amplitude)}, and its square is ${num(value / 100)}.` },
        wrong: [
          { value: 100 * s[lower ? 0 : 1] ** 2, why: `That's the chance of finding “${lower ? one : two}”. But a state with a definite energy is a mixture of both.`, mistake: "wrong-place", work: [`${inside(s[lower ? 0 : 1])}² = ${num(s[lower ? 0 : 1] ** 2, 5)}`] },
          { value: 100 - value, why: `That's the chance for the ${lower ? "higher" : "lower"} level. When the link is negative, the state with equal signs is the lower one.`, mistake: "lost-sign", work: [`1 − ${num(value / 100)} = ${num(1 - value / 100)}`] },
          { value: 100 * Math.abs(amplitude), why: "That's the amplitude. Square it to get the chance.", mistake: "amplitude-as-chance", work: [`${num(Math.abs(s[0] + (lower ? s[1] : -s[1])))} / √2 = ${num(Math.abs(amplitude))}`] },
          { value: 50, why: "There are two levels, but they aren't equally likely. The amplitudes decide.", mistake: "one-case-for-all", work: ["There are two levels, so it's half and half."] },
        ],
        typed: { unit: "%", hint: "Which mixture has the lower energy, the one with equal amplitudes or the one with opposite ones? Then find the amplitude to go from your state to the one you need." },
        solution: [
          `First we need the special states of the table. The list 1 and 1 comes back with the number ${num(E0)} − ${num(A)} = ${num(E0 - A)}, and 1 and −1 with ${num(E0)} + ${num(A)} = ${num(E0 + A)}. So the ${lower ? "lower" : "higher"} level belongs to ${lower ? "1 and 1" : "1 and −1"}.`,
          `To make the squares add up to 1, we write that state as 1/√2 and ${lower ? "" : "−"}1/√2.`,
          `For the amplitude to find our state in it, multiply matching numbers and add: (${sum(s[0], lower ? s[1] : -s[1])}) / √2 = ${num(amplitude)}.`,
          `The chance is the square, ${num(value / 100)}, or ${num(value)} in a hundred.`,
        ],
        sense: `The chances for the two levels add up to a hundred: ${num(value)} and ${num(100 - value)}.`,
        // Another way: from the average energy, which lies between the two levels.
        proof: () => { const mean = E0 - 2 * A * s[0] * s[1]; return (100 * (lower ? E0 + A - mean : mean - (E0 - A))) / (2 * A); },
      };
    },
  },
  {
    id: "real-answers", name: "Which tables can be questions",
    spot: "The table has an i in it, and you're asked whether it can belong to something you can measure, or which number is missing. Or you have to put stars on a list.",
    teach: [
      "Hold 2 + 3i up to a mirror that flips the sign of every i, and you see 2 − 3i. That's its star. A number plus its mirror image never has an i left, and here it's 4. An ordinary number looks the same in this mirror.",
      "Now fold the table along the diagonal from A₁₁ to A₂₂, so that A₁₂ lands on A₂₁. In the table of a question, each of these two is the mirror image of the other. The numbers on the diagonal are right on the fold, so they land on themselves. Each has to be its own mirror image, which means it has no i.",
      "Why does it have to be that way? In the sandwich, the two products that cross over contain A₁₂ and A₂₁. If those are mirror images, so are the whole products, and their sum has no i whatever the state is. If they aren't, some state would have an average with an i in it, and no meter can show that.",
      "The same rule tells us something else: two special states with different answers exclude each other. To test it, multiply matching numbers, with the star on the first list, and add. You should get zero.",
    ],
    plan: [
      "Look at the diagonal. A number with an i there rules the table out.",
      "Take the number at the upper right and flip the sign of its i. That's what has to be at the lower left.",
      "If you have to multiply with a state, put the stars on the left list first.",
      "Use i × i = −1, and check that there's no i left at the end.",
    ],
    say: {
      ask: "If no meter can show an i, why can the table of something you can measure have an i in it?",
      points: ["A meter only shows special numbers, and many readings give an average", "Every average contains the products with A₁₂ and A₂₁ together", "If those two are stars of each other, their i's cancel", "So an i is allowed off the diagonal, but not on it"],
      model: "The numbers in the table aren't what a meter shows. You only ever see special numbers and averages. In every average, the product with A₁₂ gets added to the one with A₂₁. If the two numbers are stars of each other, the i's cancel, whatever the state is, and you're left with an ordinary number.",
    },
    step: "No i may be left over",
    before: { lesson: "algebra", what: "numbers with an i as arrows, and what a star does to them" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const a = r.int(-5, 6), b = r.not(-5, 5, [0]), z: C = [a, b], below = r.chance(0.5), right = star(z), d1 = r.int(-3, 6), d2 = r.int(-3, 6), given = below ? "A₁₂" : "A₂₁", asked = below ? "A₂₁" : "A₁₂";
        const what = r.pick(["one part of a spin", "the energy of a molecule", "the energy of an electron shared by two atoms", "a quantity you can measure", "the momentum of an electron that hops between two atoms"]);
        const trap = (w: C, why: string, mistake: string) => ({ text: cx(w), value: cx(w), why, mistake });
        const T = (w: C): C[][] => (below ? [[[d1, 0], z], [w, [d2, 0]]] : [[[d1, 0], w], [z, [d2, 0]]]);
        const wrong = [
          trap(z, "Then the two would be equal, but they wouldn't be stars of each other. In some states the average would still have an i.", "lost-sign"),
          trap([-a, -b], "You flipped the sign of the whole number. The star only flips the sign of the i.", "lost-sign"),
          trap([-a, b], "You flipped the sign of the part without an i. The star leaves that part alone and flips the other one.", "wrong-place"),
          ...(a === 0 ? [trap([b, 0], "You took the i away. The star doesn't remove it, it flips its sign.", "lost-sign")] : [trap([a, 0], "You left out the part with the i. It has to be there, with the opposite sign, to cancel the one across from it.", "one-term-only")]),
        ];
        return {
          question: `The table of ${what} has A₁₁ = ${num(d1)}, A₂₂ = ${num(d2)} and ${given} = ${cx(z)}. What does ${asked} have to be?`,
          right: { text: cx(right), value: cx(right), why: `It has to be the star of ${cx(z)}, which is the same number with the sign of the i flipped.` },
          wrong,
          solution: ["This is something you can measure, so every average has to come out without an i.", "That only works if the two numbers across from each other in the table are stars of each other.", `The star of ${cx(z)} is ${cx(right)}, so ${asked} = ${cx(right)}.`],
          sense: `If you add the two, ${cx(z)} and ${cx(right)} make ${num(2 * a)}, and there's no i left.`,
          // Another way: put every offer into the sandwich with a few states, and see which one never leaves an i.
          proof: () => [...new Set([right, z, [-a, -b] as C, [-a, b] as C, (a === 0 ? [b, 0] : [a, 0]) as C].filter((w) => ([[[0.6, 0], [0.8, 0]], [[0.6, 0], [0, 0.8]], [[0.28, 0], [0.96, 0]]] as C[][]).every((s) => Math.abs(sandwich(T(w), s)[1]) < 1e-9)).map(cx))].join("; "),
        };
      }
      if (level === 2) {
        const fault = r.pick(["none", "none", "equal", "plain", "diagonal", "minus"] as const), a = r.not(-5, 6, [0]), b = r.not(-5, 5, [0]), z: C = fault === "plain" ? [a, 0] : [a, b], d1 = r.int(-4, 7), d2 = r.not(-4, 7, [d1]), k = r.int(1, 4);
        const below: C = fault === "equal" ? z : fault === "plain" ? [a + k, 0] : fault === "minus" ? [-a, -b] : star(z), T: C[][] = [[[d1, fault === "diagonal" ? k : 0], z], [below, [d2, 0]]];
        const yes = "Yes, the two off the diagonal are stars, and there's no i on it", onIt = `No, ${cx([d1, k])} can't be on the diagonal`, must = `No, across from ${cx(z)} there has to be ${cx(star(z))}`;
        const right = fault === "none" ? yes : fault === "diagonal" ? onIt : must;
        const noI = { text: "No, a table with an i in it can't give ordinary numbers", value: "i", why: "You looked at one number by itself. In every average it meets the number across from it, and if the two are stars, their i's cancel.", mistake: "one-term-only" };
        const wrong = fault === "none"
          ? [noI, { text: `No, across from ${cx(z)} there has to be ${cx(z)} again`, value: "same", why: "Then the two i's would add up instead of canceling. Each has to be the star of the other.", mistake: "lost-sign" }, { text: `No, ${num(d1)} and ${num(d2)} on the diagonal would have to be equal`, value: "diagonal", why: "They're equal for ammonia, because it's the same above and below. In general they can be any two ordinary numbers.", mistake: "one-case-for-all" }]
          : fault === "plain"
            ? [{ text: "Yes, because there's no i in it at all", value: "yes", why: "There may be an i in the state. With C₁ = 0.6 and C₂ = 0.8i, the average still has an i in it.", mistake: "one-case-for-all" }, { text: "Yes, because every number on the diagonal is an ordinary one", value: "yes2", why: "That's only half of the test. The two numbers off the diagonal have to match each other too.", mistake: "one-term-only" }]
            : fault === "diagonal"
              ? [{ text: "Yes, because the two numbers off the diagonal are stars of each other", value: "yes", why: `That half is right. But if the thing is entirely in state 1, its average is ${cx([d1, k])}, and no meter can show that.`, mistake: "one-term-only" }, { text: `No, across from ${cx(z)} there has to be ${cx([-a, -b])}`, value: "minus", why: "The star only flips the sign of the i, so that part of the table is fine. Look at the diagonal.", mistake: "lost-sign" }, noI]
              : [{ text: fault === "equal" ? "Yes, because the two numbers across from each other are equal" : "Yes, because the two numbers across from each other are opposite", value: "yes", why: `For an ordinary number, that would ${fault === "equal" ? "work" : "not work either"}. But here there's an i, and the star of ${cx(z)} is ${cx(star(z))}.`, mistake: "lost-sign" }, { text: "Yes, because there's no i on the diagonal", value: "yes2", why: "That's only half of the test. The two numbers off the diagonal have to be stars of each other.", mistake: "one-term-only" }, noI];
        return {
          question: `Someone writes down an operator with the table A₁₁ = ${cx(T[0][0])}, A₁₂ = ${cx(z)}, A₂₁ = ${cx(below)}, A₂₂ = ${num(d2)}. Can it belong to something you can measure?`,
          right: { text: right, value: right, why: fault === "none" ? "The parts with an i cancel in every sandwich, so every average is an ordinary number." : fault === "diagonal" ? "If the thing is entirely in state 1, this number is its average, and it has an i." : "Only then do the two products that cross over add up to something without an i in every state." },
          wrong,
          solution: [
            "A meter shows ordinary numbers, so every average has to come out without an i, whatever the state is.",
            `Start with the diagonal, which has ${cx(T[0][0])} and ${num(d2)}. ${fault === "diagonal" ? "The first one has an i, and that rules the table out." : "Neither has an i, so that's fine."}`,
            `Now look across the diagonal. The star of ${cx(z)} is ${cx(star(z))}, and the table has ${cx(below)}. ${fault === "none" || fault === "diagonal" ? "That matches." : "That doesn't match."}`,
            fault === "none" ? "It passes both tests, so this can be a question." : "Failing one test is enough, so this can't be a question.",
          ],
          sense: "You don't need to know what the quantity is. The table alone tells you whether a meter could show it.",
          // Put states into the sandwich and see whether an i is left. If so, look where it comes from.
          proof: () => {
            const left = (s: C[]) => Math.abs(sandwich(T, s)[1]) > 1e-9;
            if (left([[1, 0], [0, 0]]) || left([[0, 0], [1, 0]])) return onIt;
            return left([[0.6, 0], [0.8, 0]]) || left([[0.6, 0], [0, 0.8]]) || left([[0.96, 0], [0, -0.28]]) ? must : yes;
          },
        };
      }
      if (r.chance(0.5)) {
        const [p, q] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), up = r.sign(), state: C[] = [[p, 0], [0, up * q]], A = r.int(-3, 8), B = r.not(-3, 8, [A]), where = r.pick(["A spin", "A molecule with two forms", "An electron shared by two atoms", "A photon"]);
        const show = (s: readonly C[]) => `${cx(s[0])} and ${cx(s[1])}`, right: C[] = [[q, 0], [0, -up * p]], trap: C[] = [[q, 0], [0, up * p]], mine: C[] = [[p, 0], [0, -up * q]], plain: C[] = [[q, 0], [-p, 0]];
        const overlap = (s: readonly C[]) => s.reduce<C>((all, c, i) => add(all, times(star(state[i]), c)), [0, 0]);
        return {
          question: `${where} is in the state ${show(state)}, for which a certain quantity always gives the answer ${num(A)}. Which of these could be a state that always gives ${num(B)}?`,
          right: { text: show(right), value: show(right), why: `With the stars on the first list, the products are ${num(p * q, 4)} and ${num(-p * q, 4)}. They add up to zero, so the two states exclude each other.` },
          wrong: [
            { text: show(trap), value: show(trap), why: `You left out the star. Without it the products do cancel, but with it they give ${num(p * q, 4)} + ${num(p * q, 4)} = ${num(2 * p * q, 4)}, which isn't zero.`, mistake: "lost-sign", work: [`${num(p)} × ${num(q)} = ${num(p * q, 4)}`, `${cx([0, up * q])} × ${up < 0 ? `(${cx([0, up * p])})` : cx([0, up * p])} = ${num(-p * q, 4)}`] },
            { text: show(mine), value: show(mine), why: `That's the first list with a star on it. The products give ${num(p * p, 5)} − ${num(q * q, 5)}, and that isn't zero.`, mistake: "lost-sign" },
            { text: show(plain), value: show(plain), why: `That would work for ${num(p)} and ${num(q)}, a list without an i. Here the products give ${cx(overlap(plain))}, and that isn't zero.`, mistake: "one-case-for-all" },
          ],
          solution: [
            "Two states with different definite answers exclude each other, so the amplitude to go from one to the other has to be zero.",
            `Put stars on the first list: ${show(state.map(star))}.`,
            `Multiply matching numbers with ${show(right)}: ${num(p)} × ${num(q)} = ${num(p * q, 4)}, and ${up > 0 ? `(${cx([0, -up * q])})` : cx([0, -up * q])} × ${up > 0 ? `(${cx([0, -up * p])})` : cx([0, -up * p])} = ${num(-p * q, 4)}.`,
            "They add up to zero, and none of the other lists does that.",
          ],
          sense: "We never needed the answers themselves, only that they're different.",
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
        question: `In a sandwich, two products cross over: C₁* A₁₂ C₂ and C₂* A₂₁ C₁. The state has C₁ = ${num(p)} and C₂ = ${cx([0, up * q])}, and the table has A₁₂ = ${cx([a, b])} and A₂₁ = ${cx([a, -b])}. What do the two products add up to?`,
        right: { value, why: `The first is ${one}, and the second is its star. The parts with an i cancel and the other parts add up to ${num(value, 4)}.` },
        wrong: [
          { value: value / 2, why: "That's only the first product, without its i. The second one adds the same amount again.", mistake: "one-term-only", work: [`${num(p)} × (${cx([a, b])}) × ${up < 0 ? `(${cx([0, up * q])})` : cx([0, up * q])} = ${one}`] },
          { value: -value, why: "The minus from i × i went missing.", mistake: "lost-sign", work: ["i × i = 1", `2 × ${num(half, 4)} × ${inside(up * b)} = ${num(-value, 4)}`] },
          { value: 2 * half * a, why: `You left out the i of C₂. It turns the ${num(a)} into a part with an i, and the part with an i into an ordinary number.`, mistake: "lost-sign", work: [`2 × ${num(p)} × ${num(q)} × ${inside(a)} = ${num(2 * half * a, 4)}`] },
        ],
        typed: { unit: "", hint: "Work out the first product with i × i = −1. The second one is its star." },
        solution: [
          `C₁ has no i, so its star changes nothing. The first product is ${num(p)} × (${cx([a, b])}) × ${up < 0 ? `(${cx([0, up * q])})` : cx([0, up * q])}.`,
          `${num(p)} × ${num(q)} is ${num(half, 4)}, and (${cx([a, b])}) × ${up < 0 ? "(−i)" : "i"} is ${cx([-up * b, up * a])}, because i × i = −1. So the first product is ${one}.`,
          `The second product is the star of the first, ${cx(star([-half * up * b, half * up * a]))}, so there's no need to work it out again.`,
          `When we add them the i's cancel, and ${num(value, 4)} is left.`,
        ],
        sense: "There's no i left, as it should be for something you can measure.",
        // The whole sandwich with an empty diagonal is just these two products.
        proof: () => { const s: C[] = [[p, 0], [0, up * q]], D = act(T, s), plusSide = s.reduce((all, c, i) => all + Math.hypot(c[0] + D[i][0], c[1] + D[i][1]) ** 2, 0), minusSide = s.reduce((all, c, i) => all + Math.hypot(c[0] - D[i][0], c[1] - D[i][1]) ** 2, 0); return (plusSide - minusSide) / 4; },
      };
    },
  },
  {
    id: "lowest", name: "No guess is below the lowest level",
    spot: "Someone guesses a cloud or a state and works out its average energy. You're asked what that tells you about the lowest level, how the average changes when you stretch the cloud, or how low it can get.",
    teach: [
      "Say you want to know how deep a lake is at its deepest point, and you have a boat and a weight on a string. Wherever you drop the weight, the string shows you a depth, and it can never be more than the deepest point. So every reading is a promise that the lake is at least this deep, and your deepest reading is the best promise.",
      "Energies work the same way. A state is a mixture of levels, and an average is never below the lowest number in it. So whatever cloud you guess, the true lowest level is at its average energy or below.",
      "Why does the best state have to have a definite energy? Suppose H also turned part of it into something else. Then you could mix in a tiny bit of that something, with the right sign. The gain would be proportional to that tiny bit, while the cost goes with its square, which is far smaller. So the average could still drop, which means you weren't at the bottom after all.",
      "To look for the bottom, put a knob on your guess, like the size of the cloud. If you double the size, the energy of motion drops to a quarter and the pull of a nucleus drops to half. Somewhere between too wide and too narrow is the best size.",
    ],
    see: {
      demo: { plot: "guesscloud" },
      guess: "The energy of motion favors a wide cloud, and the pull favors a narrow one. Where will the bell-shaped cloud have its lowest energy? And will it ever get below the measured line if you keep turning the knob?",
      saw: "Both clouds do best at 1.5 units. The pointed one touches the measured line at −13.6 eV, and the bell-shaped one stops at −11.5 eV. However you turn the knob, neither curve goes below the line.",
    },
    plan: [
      "Put the energies on a ladder, with less energy lower down.",
      "Ask what the average can be. It's never below the lowest level, and never above the highest one in the mixture.",
      "If you stretch a cloud, change each part separately. The motion goes as 1 / (stretch)², an electric pull as 1 / (stretch), and the energy of a spring as (stretch)².",
      "Add the parts and compare with the true level. You should be at it or above it.",
    ],
    say: {
      ask: "Your computer tries a thousand clouds for an atom. If nobody has told you the right answer, how do you know which cloud is best?",
      points: ["Every average is at the true lowest level or above it", "So the lowest average is closest to the truth", "You can never overshoot", "This alone can't tell you how far off you still are"],
      model: "It's the one with the lowest average energy. No cloud can have an average below the true level, because an average of levels is never lower than the lowest of them. So lower always means closer, and I can't go too far. What I don't know is how much is still missing. Another shape might get lower yet.",
    },
    step: "A good guess is worth a lot",
    before: { lesson: "size-of-things", what: "why a small cloud costs energy of motion, and how that sets the size of an atom" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.55)) {
          const [thing, truth] = r.pick([["the two electrons of helium", -79], ["the three electrons of a lithium atom", -203.5], ["the four electrons of a beryllium atom", -399.1], ["the two electrons of a lithium ion", -198.1], ["the electron of hydrogen", -13.6], ["the two electrons of a hydrogen atom that has picked up an extra one", -14.4]] as const);
          const tries = r.some([0.72, 0.78, 0.83, 0.88, 0.92, 0.95, 0.97, 0.985], 3).map((f) => round(truth * f, 4)), best = Math.min(...tries), worst = Math.max(...tries), who = r.pick(PEOPLE);
          const says: [string, (l: number) => boolean][] = [[`It's ${num(best, 4)} eV or lower`, (l) => l <= best], [`It's ${num(best, 4)} eV or higher`, (l) => l >= best], [`It's somewhere between ${num(best, 4)} and ${num(worst, 4)} eV`, (l) => l >= best && l <= worst], [`It's exactly ${num(best, 4)} eV`, (l) => l === best]];
          const third = r.chance(0.5) ? { text: says[2][0], value: says[2][0], why: "It can't be above any of your averages. All three are at the true level or above it.", mistake: "way-down" } : { text: says[3][0], value: says[3][0], why: "Only if this cloud happened to be exactly the right one, and the number alone can't tell you that.", mistake: "one-case-for-all" };
          return {
            question: `${who} guesses three clouds for ${thing} and works out their average energies: ${tries.map((t) => num(t, 4)).join(", ").replace(/, ([^,]*)$/, " and $1")} eV. What does that tell you about the true lowest level?`,
            right: { text: says[0][0], value: says[0][0], why: "Every average is at the true level or above it, so the lowest of the three tells you the most." },
            wrong: [{ text: says[1][0], value: says[1][0], why: "Then this cloud would have an average below the lowest level, and an average of levels can't do that.", mistake: "way-down" }, third],
            solution: ["Each cloud is a mixture of states with definite energies, so its average energy is an average of those levels.", "An average is never below the lowest number that goes into it. So the true lowest level is at or below each of the three.", `The lowest of them is ${num(best, 4)} eV, so the true level is there or lower.`],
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
          question: `${what} has the levels ${a}, ${b} and ${c} units and no others. Several people each prepare a state and report its average energy. Whose number can't be right?`,
          right: { text: `${num(right)} units`, value: right, why: `Every average of ${a}, ${b} and ${c} is somewhere from ${a} to ${c}. This one is ${below ? "below the lowest" : "above the highest"} level.` },
          wrong: [
            { text: `${num(mean)} units`, value: mean, why: "It isn't one of the levels, but it doesn't have to be. An average can be anywhere between them.", mistake: "average-is-a-reading", work: ["There's no such level, so it can't be."] },
            { text: `${num(near)} units`, value: near, why: "It's just above the lowest level. A state that's mostly in the lowest one, with a little of a higher one, has an average like that.", mistake: "average-is-a-reading", work: ["There's no such level, so it can't be."] },
            { text: `${b} units`, value: b, why: `It's one of the levels, so a state entirely in that level has it. Mixtures of ${a} and ${c} can have it too.`, mistake: "one-case-for-all", work: ["Everyone has their own mixture, so nobody gets exactly a level."] },
          ],
          solution: ["Every state is a mixture of the three levels, and its average weighs them with chances that add up to 1.", `If all the weight is on ${a}, the average is ${a}, and if it's all on ${c}, the average is ${c}. Any other weights give you something in between.`, `So everything from ${a} to ${c} is possible, but ${num(right)} isn't.`],
          sense: "It's like the ages in a family. The average age is never below the youngest and never above the oldest.",
          // Weigh the levels in all ways and see which claim is never reached.
          proof: () => { const claims = [right, mean, near, b], hit = new Set<number>(); for (let i = 0; i <= 200; i++) for (let k = 0; k <= 200 - i; k++) { const e = (a * i + b * k + c * (200 - i - k)) / 200; claims.forEach((x) => { if (Math.abs(x - e) < 0.05) hit.add(x); }); } return claims.filter((x) => !hit.has(x)).reduce((p, x) => p + x, 0); },
        };
      }
      const ATOMS = [["the electron of hydrogen", 13.6, -27.2], ["the one electron of a helium ion", 54.4, -108.8], ["the one electron left on a lithium nucleus", 122.4, -244.8], ["the two electrons of helium", 108.8, -183.6], ["the two electrons of a lithium ion", 244.8, -438.6], ["the two electrons of a beryllium ion", 435.2, -802.4], ["an electron and a positron orbiting each other", 6.8, -13.6]] as const;
      const TRAPS = ["an ion held in the middle of a trap", "an atom held by laser light", "a hydrogen atom vibrating in a molecule", "an electron held in a tiny round island on a chip"] as const;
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
      const tell = `A guessed cloud for ${thing} has ${num(T)} ${of(T)} of energy of motion and ${num(V)} ${of(V)} ${spring ? "of potential energy, which grows with the square of the distance from the middle" : "from the electric forces"}. Together that makes ${sum(T, V)} = ${num(T + V, 5)} ${unit}.`;
      if (level === 2) {
        const k = r.pick([0.5, 0.8, 1.25, 1.5, 2, 2.5, 3, 4, 5]), pull = spring ? V * k * k : V / k, value = T / (k * k) + pull, wide = k > 1;
        if (Math.abs(value) < 0.02 * T) return null;
        return {
          question: `${tell} Now try the same cloud ${wide ? "stretched" : "squeezed"} to ${num(k)} times its width. What's its average energy?`,
          right: { value, why: `The motion becomes ${num(T)} / ${num(k)}² = ${num(T / (k * k), 4)}, and the other part ${num(V)} ${spring ? `× ${num(k)}²` : `/ ${num(k)}`} = ${num(pull, 4)}. Together that's ${num(value, 4)} ${unit}.` },
          wrong: [
            { value: spring ? T / k + V * k : T / k + V / k, why: `You let the energy of motion change in step with the width. But ${wide ? "a cloud twice as wide bends only a quarter as much" : "a cloud half as wide bends four times as much"}, so it goes with the square.`, mistake: "grows-evenly", work: [`${num(T)} / ${num(k)} = ${num(T / k, 4)}`, `${num(T / k, 4)} ${plus(spring ? V * k : V / k, 4)} = ${num(spring ? T / k + V * k : T / k + V / k, 4)}`] },
            { value: T + pull, why: "The width changes the bend of the wave too, and with it the energy of motion.", mistake: "one-term-only", work: [`${num(T)} ${plus(pull, 4)} = ${num(T + pull, 4)}`] },
            { value: T / (k * k) + V, why: "You only changed the energy of motion. The distances have changed too, and the other part depends on them.", mistake: "one-term-only", work: [`${num(T / (k * k), 4)} ${plus(V, 4)} = ${num(T / (k * k) + V, 4)}`] },
            { value: spring ? T / (k * k) + V * k : (T + V) / (k * k), why: spring ? "This energy goes with the square of the distance, so doubling the width makes it four times as large." : "The electric energy goes as 1 / distance, not as 1 / distance².", mistake: "grows-evenly", work: [spring ? `${num(T / (k * k), 4)} + ${num(V * k, 4)} = ${num(T / (k * k) + V * k, 4)}` : `${num(T + V, 5)} / ${num(k)}² = ${num((T + V) / (k * k), 4)}`] },
          ],
          typed: { unit, hint: `Change each part separately. The motion goes as 1 / (stretch)², and the other part as ${spring ? "(stretch)²" : "1 / (stretch)"}.` },
          solution: [
            `Energy of motion: at ${num(k)} times the width, the slopes are ${num(k)} times ${wide ? "gentler" : "as steep"}, and they change over ${num(k)} times the distance. So the bend, and this energy with it, gets divided by ${num(k)}² = ${num(k * k)}: ${num(T)} / ${num(k * k)} = ${num(T / (k * k), 4)} ${of(T / (k * k))}.`.replace(`are ${num(k)} times as steep`, `are ${num(1 / k)} times as steep`),
            spring ? `The other part: every distance gets multiplied by ${num(k)}, and this energy goes with the square, so it's ${num(V)} × ${num(k * k)} = ${num(pull, 4)} ${of(pull)}.` : `Electric energy: it goes as 1 / distance, and every distance gets multiplied by ${num(k)}, so it's ${num(V)} / ${num(k)} = ${num(pull, 4)} eV.`,
            `Together: ${sum(T / (k * k), pull)} = ${num(value, 4)} ${unit}.`,
          ],
          sense: value > T + V ? `That's higher than ${num(T + V, 5)} ${unit}, so the first guess was better.` : `That's lower than ${num(T + V, 5)} ${unit}, so it's a better guess than the first one.`,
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
          question: `You guess a state |1⟩ for ${what}, and its average energy is ${a} units. The energy operator turns it into ${a} |1⟩ + ${w === 1 ? "" : `${w} `}|χ⟩, where |χ⟩ excludes |1⟩ and has an average energy of ${b} units itself. Now mix in a little of it: |1⟩ − ${num(eps)} |χ⟩. What's the average energy of this new state?`,
          right: { value, why: `The sandwich gives ${a} − 2 × ${num(eps)} × ${w} + ${num(eps)}² × ${b} = ${num(top, 5)}. The chances add up to 1 + ${num(eps)}² = ${num(1 + eps * eps, 5)}, so divide by that.` },
          wrong: [
            { value: (a + 2 * eps * w + eps * eps * b) / (1 + eps * eps), why: "The minus in front of the small part went missing. With a plus, the average goes up instead of down.", mistake: "lost-sign", work: [`${a} + 2 × ${num(eps)} × ${w} + ${num(eps * eps, 5)} × ${b} = ${num(a + 2 * eps * w + eps * eps * b, 5)}`, over(a + 2 * eps * w + eps * eps * b)] },
            { value: (a - eps * w + eps * eps * b) / (1 + eps * eps), why: "The product that crosses over is there twice, once in each direction. You counted it once.", mistake: "one-term-only", work: [`${a} − ${num(eps)} × ${w} + ${num(eps * eps, 5)} × ${b} = ${num(a - eps * w + eps * eps * b, 5)}`, over(a - eps * w + eps * eps * b)] },
            { value: a, why: "A little of |χ⟩ does change the average, because H itself turns part of |1⟩ into |χ⟩.", mistake: "one-case-for-all", work: ["The first state was already the best one."] },
            { value: (a + eps * eps * b) / (1 + eps * eps), why: "You left out both products that cross over, and they're the ones that bring the average down.", mistake: "one-term-only", work: [`${a} + ${num(eps * eps, 5)} × ${b} = ${num(a + eps * eps * b, 5)}`, over(a + eps * eps * b)] },
          ],
          typed: { unit: "units", hint: "Multiply out the sandwich. One of its four terms doesn't have the small number, two have it once, and one has its square. Then divide by the sum of the chances." },
          solution: [
            `The sandwich has four terms. The first one, ⟨1| H |1⟩, is ${a}.`,
            `The two that cross over are −${num(eps)} × ${w} each, because ⟨χ| H |1⟩ is ${w} and ⟨1| H |χ⟩ is its star. Together that's −${num(2 * eps * w)}.`,
            `The last one is ${num(eps)}² × ${b} = ${num(eps * eps * b, 5)}. All four add up to ${num(top, 5)}.`,
            `The squares of the two amplitudes add up to 1 + ${num(eps * eps, 5)} = ${num(1 + eps * eps, 5)}, so we divide by that: ${num(top, 5)} / ${num(1 + eps * eps, 5)} = ${num(value, 4)}.`,
          ],
          sense: value < a ? `It went down from ${a}. So |1⟩ wasn't the state with the lowest average, and since H did more than multiply it, it didn't have a definite energy either.` : "The average didn't go down here, because the step was too large for this |χ⟩. With a small enough step, it always does.",
          // The same as an ordinary table with two base states, |1⟩ and |χ⟩.
          proof: () => sandwich(real([[a, w], [w, b]]), [[1 / Math.hypot(1, eps), 0], [-eps / Math.hypot(1, eps), 0]])[0],
        };
      }
      const size = kind === 1, best = spring ? (T / V) ** 0.25 : (-2 * T) / V, bottom = spring ? 2 * Math.sqrt(T * V) : -(V * V) / (4 * T);
      if (Math.abs(best - 1) < 0.07 && size || (spring && T === V) || (!spring && Math.abs(best - 1) < 1e-9)) return null;
      const energy = (k: number) => T / (k * k) + (spring ? V * k * k : V / k);
      const hunt = () => { let at = 1; for (let step = 0.1; step > 1e-7; step /= 2) while (true) { if (energy(at + step) < energy(at)) at += step; else if (at > 2 * step && energy(at - step) < energy(at)) at -= step; else break; } return at; };
      return {
        question: `${tell} You can stretch or squeeze this cloud as you like. ${size ? "At how many times its present width is the average energy lowest?" : "How low can you get the average energy this way?"}`,
        right: { value: size ? best : bottom, why: spring ? `The two parts are ${num(T)} / k² and ${num(V)} × k². Their product is always ${num(T * V)}, so their sum is smallest when they're equal: ${size ? `k⁴ = ${num(T)} / ${num(V)}` : `2 × √${num(T * V)} = ${num(bottom)} units`}.` : `With u = 1 / k, the average is ${num(T)} u² − ${num(-V)} u. It's zero at u = 0 and at u = ${num(-V / T)}, and lowest halfway between, at u = ${num(1 / best)}.` },
        wrong: size
          ? [
            { value: spring ? Math.sqrt(T / V) : -T / V, why: spring ? "That's the square of the width you want. Take one more root." : "At this width the two parts cancel and the average is zero. The lowest point is at a larger width.", mistake: "stopped-early", work: [spring ? `k² = √(${num(T)} / ${num(V)}) = ${num(Math.sqrt(T / V))}` : `${num(T)} / k² = ${num(-V)} / k`] },
            { value: 1 / best, why: "You have it upside down. Ask yourself whether this cloud needs more room or less.", mistake: "wrong-place", work: [`${num(1 / best)} instead of ${num(best)}`] },
            { value: 1, why: "The cloud you start with doesn't have to be the best one. Try a slightly different width, and the average gets lower.", mistake: "one-case-for-all", work: ["The guess is already the best."] },
          ]
          : [
            { value: T + V, why: "That's the energy at the present width. You can get lower by stretching or squeezing the cloud a little.", mistake: "one-case-for-all", work: [`${sum(T, V)} = ${num(T + V, 5)}`] },
            { value: spring ? Math.sqrt(T * V) : V / 2, why: spring ? "That's only one of the two parts. At the best width, both are this large." : "You took half of the electric energy at the present width. That only works if the present width is the best one.", mistake: "one-term-only", work: [spring ? `√(${num(T)} × ${num(V)}) = ${num(Math.sqrt(T * V))}` : `${num(V)} / 2 = ${num(V / 2)}`] },
            { value: energy(1 / best), why: "You have the width upside down, so you squeezed where you had to stretch, or the other way around.", mistake: "wrong-place", work: [`k = ${num(1 / best)}`, `Average there: ${num(energy(1 / best), 4)}`] },
          ],
        typed: { unit: size ? "times" : unit, hint: spring ? "At k times the width, the two parts are T / k² and V × k². What happens to their product? And when two numbers have a fixed product, when is their sum smallest?" : "At k times the width, the average is T / k² + V / k. Write u for 1 / k and you get a curve like a bowl. Where are its two zeros, and where's its lowest point?" },
        solution: spring
          ? [`At k times the width, the energy of motion is ${num(T)} / k² and the other part is ${num(V)} × k².`, `If you multiply the two, the k² cancels, so the product is always ${num(T * V)}.`, "Two numbers with a fixed product have the smallest sum when they're equal. (If the product is 16, then 2 and 8 make 10, but 4 and 4 make only 8.)", `So ${num(T)} / k² = ${num(V)} × k², which gives k⁴ = ${num(T / V)} and k = ${num(best)}.`, `Each part is then √${num(T * V)} = ${num(Math.sqrt(T * V))}, which makes ${num(bottom)} units together.`]
          : [`At k times the width, the average is ${num(T)} / k² − ${num(-V)} / k.`, `Write u for 1 / k: ${num(T)} u² − ${num(-V)} u = u × (${num(T)} u − ${num(-V)}).`, `This curve is a bowl. It's zero at u = 0 and at u = ${num(-V)} / ${num(T)} = ${num(-V / T)}, and its lowest point is halfway between, at u = ${num(1 / best)}. So k = ${num(best)}.`, `Put that in: ${num(T)} × ${num(1 / best)}² − ${num(-V)} × ${num(1 / best)} = ${num(bottom)} eV.`],
        sense: spring ? "At the bottom the two parts are equal. That's true of anything that swings on a spring, when it's in its lowest state." : `At the best width, the motion costs ${num(-bottom)} eV and the electric part gives ${num(2 * bottom)} eV, twice as much, just as in hydrogen.${thing.includes("of helium") ? " The measured value is −79.0 eV, so this simple cloud is only 2% off." : ""}`,
        proof: () => (size ? hunt() : energy(hunt())),
      };
    },
  },
  {
    id: "slope-verb", name: "Momentum is a slope",
    spot: "You get a wave as a formula, or its slope or bend. You're asked for its momentum, its energy of motion, or what an operator with a slope in it makes of it.",
    teach: [
      "Look at the thread of a screw as it winds around. A fine thread makes many turns per centimeter and a coarse one only a few, and there are right-handed and left-handed screws. The wave e^(ikx) is like that: its arrow turns as you go along x. The number k tells you how fast, and its sign tells you which way.",
      "The momentum operator reads the thread. Taking the slope brings down the k, along with an i, and the ħ/i in front removes the i and turns k into a momentum. So the same wave comes back with the number ħk. For a thread that winds the other way, it's −ħk.",
      "A wave without an i, like an arch or a row of hills, is two threads at once, one right-handed and one left-handed, equally strong. So its average momentum is zero. But both threads wind, so there is energy of motion. You can see that by taking the slope twice. The bend is −k² times the wave for both threads, whichever way they wind.",
      "One warning, though. When you take the slope of a product, like x times ψ or V times ψ, both factors change, so there are two terms. All the strange rules about order come from that second term.",
    ],
    see: {
      demo: { plot: "well" },
      guess: "Look at the wave with n = 1. Where does it rise and where does it fall, and what does that do to the average of wave times slope? Then compare n = 1 with n = 2. Will there be twice as much energy of motion, or four times as much?",
      saw: "It rises on the left and falls just as much on the right, so wave times slope cancels, and the average momentum is zero. With n = 2 the arches are half as wide, so the bend and the energy are four times as large. The average momentum is still zero.",
    },
    plan: [
      "Does the wave have an i in the power, or is it a plain curve? The average momentum of a plain curve is zero.",
      "For the momentum, take the slope once and multiply by ħ/i. For the energy of motion, take the bend and multiply by −ħ²/2m.",
      "In a mixture, weigh each momentum, including its sign, with the square of its amplitude.",
      "With two operators in a row, let the one on the right go first. If you take the slope of a product, write down both terms.",
    ],
    say: {
      ask: "How can an electron in a box have energy of motion if its average momentum is zero?",
      points: ["Its wave is a mixture of one wave going right and one going left", "Their momenta are equal and opposite, so the average is zero", "The energy goes with the square of the momentum", "Squares don't cancel"],
      model: "Its wave has two equal parts, one going to the right and one going to the left. When you average the momentum, they cancel. But the energy goes with the square of the momentum, and a square is never negative. Both parts give the same positive energy, so nothing cancels there. On average the electron goes nowhere, and still it's moving.",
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
            right: { value: p, why: `The slope brings down ${way < 0 ? "−" : ""}${num(k)}i, and ħ/i leaves ħ × ${inside(way * k)} per nanometer. That's ${num(p)} × 10⁻²⁵ kg·m/s.` },
            wrong: [
              { value: way * k, why: "That's how fast the arrow turns, in radians per nanometer. Multiply by ħ to get a momentum.", mistake: "stopped-early", work: [`The number in front of x is ${num(way * k)}.`] },
              { value: -p, why: "The sign in the power got lost or flipped. It tells you which way the wave is going.", mistake: "lost-sign", work: [`1.05 × ${inside(-way * k)} = ${num(-p)}`] },
              { value: 6.63 * k * way, why: "You used h, which goes with full turns. The k in the wave counts radians, and those go with ħ.", mistake: "wrong-place", work: [`6.63 × ${inside(way * k)} = ${num(6.63 * k * way)}`] },
            ],
            typed: { unit: "× 10⁻²⁵ kg·m/s", hint: "Take the slope of the wave. What comes down in front? Then multiply by ħ/i." },
            solution: [`The slope of ${power} is ${way < 0 ? "−" : ""}${num(k)}i times the same wave.`, `Multiply by ħ/i. The i cancels, so the wave comes back with the number ħ × ${inside(way * k)} per nanometer.`, `Per meter that's ${num(way * k)} × 10⁹, and 1.05 × 10⁻³⁴ × ${inside(way * k)} × 10⁹ = ${num(p)} × 10⁻²⁵ kg·m/s.`],
            sense: `Divide by the mass of the electron, 9.1 × 10⁻³¹ kg, and you get its speed, about ${num(Math.abs(p) / 9.109 * 1000, 2)} km/s${way < 0 ? " toward minus x" : ""}. For an electron that's nothing unusual.`,
            // De Broglie: h divided by the length of one full turn.
            proof: () => { let turned = 0, x = 0; while (turned < 2 * Math.PI) { x += 1e-5; turned += k * 1e-5; } return ((way * 2 * Math.PI * 1.05e-34) / (x * 1e-9)) * 1e25; },
          };
        }
        if (kind === 1) {
          const x = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5]), h = r.pick([0.12, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7]) * way, near = r.pick([0.8, 0.9, 1.1, 1.2]) * h;
          return {
            question: `At the position x = ${num(x)} a wave has the value ${num(h)}. A little farther along, at x = ${num(x + 0.5)}, it has ${num(near)}. Now the position operator X acts on this wave. What's the value of the new wave at x = ${num(x)}?`,
            right: { value: x * h, why: `At each position, X multiplies the wave by the x of that position: ${num(x)} × ${inside(h)} = ${num(x * h)}.` },
            wrong: [
              { value: h, why: "X does do something to the wave. At every position, it multiplies it by that x.", mistake: "one-case-for-all", work: ["The wave stays the same."] },
              { value: x, why: "That's just the position. The operator multiplies the wave by it.", mistake: "stopped-early", work: [`X = ${num(x)}`] },
              { value: x * h * h, why: "You used the square of the wave. You need that for chances and for the average position, but the operator acts on the wave itself.", mistake: "amplitude-as-chance", work: [`${num(x)} × ${inside(h)}² = ${num(x * h * h)}`] },
              { value: (near - h) / 0.5, why: "That's the slope of the wave, which goes with the momentum operator and not with X.", mistake: "wrong-place", work: [`(${num(near)} − ${inside(h)}) / 0.5 = ${num((near - h) / 0.5)}`] },
            ],
            typed: { unit: "", hint: "All X does is multiply. By what, at this position?" },
            solution: ["The operator X multiplies the wave by x, using the x of each position.", `At x = ${num(x)}, the value ${num(h)} becomes ${num(x)} × ${inside(h)} = ${num(x * h)}.`],
            sense: "X makes the wave larger far out and smaller near x = 0. So the shape changes, unless the wave is all at one position.",
            // The average place needs ψ* (Xψ) = x |ψ|². Divide the wave out of it again.
            proof: () => (x * h ** 2) / h,
          };
        }
        const letter = r.pick(["x", "y", "z"]), waves: [string, (q: number) => C, string, string][] = [
          [`e^(${way < 0 ? "−" : ""}${num(k)}i ${letter})`, (q) => [Math.cos(k * q), way * Math.sin(k * q)], "", ""],
          [`cos(${num(k)}${letter})`, (q) => [Math.cos(k * q), 0], "Its slope is a sine, which is a different wave. A cosine is two waves at once, one going each way, so its momentum can come out either way.", "one-term-only"],
          [`sin(${num(k)}${letter})`, (q) => [Math.sin(k * q), 0], "Its slope is a cosine, which is a different wave. A sine is two waves at once, one going each way, so its momentum can come out either way.", "one-term-only"],
          [`${num(k)}${letter}`, (q) => [k * q, 0], "It's true that its slope is the same number everywhere. But the wave itself isn't, so the slope isn't a fixed multiple of it.", "stopped-early"],
          [`e^(−${num(k)}${letter})`, (q) => [Math.exp(-k * q), 0], "It does come back when you take the slope, but with ħ/i in front the number would have an i in it, and no meter shows that. You find this wave inside a wall.", "lost-sign"],
        ];
        const wrong = r.some(waves.slice(1), 3);
        return {
          question: `Which of these waves has a definite momentum along ${letter}?`,
          right: { text: waves[0][0], value: waves[0][0], why: `The momentum operator gives this wave right back, times the ordinary number ${num(way * k)} ħ.` },
          wrong: wrong.map(([text, , why, mistake]) => ({ text, value: text, why, mistake })),
          solution: ["With a definite momentum, the operator (ħ/i) × slope gives back the same wave times an ordinary number.", `The slope of ${waves[0][0]} is ${way < 0 ? "−" : ""}${num(k)}i times the wave itself, and ħ/i removes the i, so the number is ${num(way * k)} ħ.`, "The others either turn into a different wave or come back with an i in the number."],
          sense: `With this wave, you're equally likely to find the particle anywhere. A definite momentum along ${letter} leaves the position along ${letter} completely open.`,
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
            question: `${thing} has a wave that is a mixture of two pure waves, ${c1} times ${wave(k1)} and ${c2} times ${wave(k2)}, with x in nanometers. The squares of ${c1} and ${c2} add up to 1. What's its average momentum, in units of ħ per nanometer?`,
            right: { value, why: `The pure waves have the momenta ${num(k1)} and ${num(k2)}. Weigh them with the squares: ${num(p1, 5)} × ${k1} ${k2 < 0 ? "−" : "+"} ${num(p2, 5)} × ${Math.abs(k2)} = ${num(value, 4)}.` },
            wrong: [
              { value: tidy(c1 * k1 + c2 * k2), why: "You weighed with the amplitudes, but the chances are their squares.", mistake: "amplitude-as-chance", work: [`${c1} × ${k1} ${k2 < 0 ? "−" : "+"} ${c2} × ${Math.abs(k2)} = ${num(tidy(c1 * k1 + c2 * k2), 4)}`] },
              { value: p1 * k1 + p2 * Math.abs(k2), why: "The second wave goes the other way, so its momentum counts as minus.", mistake: "lost-sign", work: [`${num(p1, 5)} × ${k1} + ${num(p2, 5)} × ${Math.abs(k2)} = ${num(p1 * k1 + p2 * Math.abs(k2), 4)}`] },
              { value: (k1 + k2) / 2, why: "That would be right if both waves were equally strong.", mistake: "one-term-only", work: [`(${sum(k1, k2)}) / 2 = ${num((k1 + k2) / 2)}`] },
              { value: c1 > c2 ? k1 : k2, why: "That's the momentum of the stronger wave alone. It comes up most often, but the other one comes up too.", mistake: "one-term-only", work: [`The larger amplitude is ${Math.max(c1, c2)}.`] },
            ],
            typed: { unit: "ħ/nm", hint: "Each pure wave has a definite momentum, and you can read it off its power. What are the chances for the two?" },
            solution: [`P gives ${wave(k1)} back with the number ${num(k1)} ħ, and ${wave(k2)} with ${num(k2)} ħ, so those are the two definite momenta.`, `Their chances are the squares: ${c1}² = ${num(p1, 5)} and ${c2}² = ${num(p2, 5)}.`, `Average: ${num(p1, 5)} × ${k1} + ${num(p2, 5)} × ${inside(k2)} = ${num(value, 4)}, in units of ħ per nanometer.`],
            sense: "A single measurement gives you one of the two pure values, and the average is between them.",
            // The sandwich itself, added up over a stretch in which both waves close: ψ* times −i times the slope.
            proof: () => { let top = 0, all = 0; for (let i = 0; i < 2000; i++) { const x = (2 * Math.PI * i) / 2000, w: C = [c1 * Math.cos(k1 * x) + c2 * Math.cos(k2 * x), c1 * Math.sin(k1 * x) + c2 * Math.sin(k2 * x)], s: C = [-c1 * k1 * Math.sin(k1 * x) - c2 * k2 * Math.sin(k2 * x), c1 * k1 * Math.cos(k1 * x) + c2 * k2 * Math.cos(k2 * x)]; top += times(star(w), [s[1], -s[0]])[0]; all += w[0] ** 2 + w[1] ** 2; } return top / all; },
          };
        }
        const k = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]), V = r.pick([0, 0, 0.5, 1, 1.5, 2, 3, -1, -2, -3]), motion = MOTION * k * k, plain = r.chance(0.6), power = plain ? r.pick([`sin(${num(k)}x)`, `cos(${num(k)}x)`]) : `e^(${num(k)}i x)`, value = kind === 1 ? motion : motion + V;
        if (Math.abs(value) < 0.05 || (kind === 2 && V === 0)) return null;
        return {
          question: kind === 1
            ? `${thing} has the wave ${power}, with x in nanometers. What's its average energy of motion, in eV? For an electron, ħ²/2m is 0.0381 eV times a square nanometer.`
            : `In one stretch of a wire, the potential energy of an electron is ${num(V)} eV everywhere, and its wave there is ${power}, with x in nanometers. Use H = P²/2m + V to find its energy in eV. For an electron, ħ²/2m is 0.0381 eV times a square nanometer.`,
          right: { value, why: `The bend is −${num(k * k)} times the wave, because the ${num(k)} comes down twice. So the energy of motion is 0.0381 × ${num(k * k)} = ${num(motion)} eV.${kind === 2 ? ` Adding V makes it ${num(value)} eV.` : ""}` },
          wrong: [
            { value: MOTION * k + (kind === 2 ? V : 0), why: "You have to take the slope twice, so the number comes down twice.", mistake: "grows-evenly", work: [`0.0381 × ${num(k)} = ${num(MOTION * k)}`] },
            ...(kind === 2 ? [{ value: motion, why: "That's the energy of motion alone. H has a second part, V.", mistake: "one-term-only", work: [`0.0381 × ${num(k * k)} = ${num(motion)}`] }, { value: V - motion, why: "The bend is minus k² times the wave, and there's another minus in front of it. Together they make a plus.", mistake: "lost-sign", work: [`${num(V)} − ${num(motion)} = ${num(V - motion)}`] }] : [{ value: 0, why: plain ? "The average momentum is zero, but the energy goes with the square of the momentum, so both directions count." : "The chance is the same everywhere, but the arrow turns, and that's motion.", mistake: "cancel-means-none", work: ["The average momentum is zero, so nothing moves."] }]),
            { value: k * k, why: "That's k², the size of the bend. You still have to multiply it by ħ²/2m.", mistake: "stopped-early", work: [`${num(k)}² = ${num(k * k)}`] },
          ],
          typed: { unit: "eV", hint: "Take the slope twice. What's in front of the wave now? Multiply that by −ħ²/2m." },
          solution: [
            "P² means that you take the slope twice and multiply by ħ/i twice, which gives −ħ² in all. So the energy of motion is −ħ²/2m times the bend.",
            `The bend of ${power} is −${num(k * k)} times the wave itself. ${plain ? "(If you take the slope of a sine or cosine twice, it comes back with a minus.)" : "(The i comes down twice, and i × i is −1.)"}`,
            `The two minus signs make a plus, so it's 0.0381 × ${num(k * k)} = ${num(motion)} eV.`,
            ...(kind === 2 ? [`V just multiplies the wave by ${num(V)}, so the energy is ${num(motion, 5)} ${plus(V)} = ${num(value, 5)} eV.`] : []),
          ],
          sense: `One full turn of this wave is ${num((2 * Math.PI) / k, 2)} nm long. ${k > 6 ? "Short waves cost a lot of energy." : "Energies of this size are normal for electrons in something this small."}`,
          // Measure the bend from three neighboring points of the wave.
          proof: () => { const f = (x: number) => Math.cos(k * x), x = 0.1 / k; return (-MOTION * bend(f, x)) / f(x) + (kind === 2 ? V : 0); },
        };
      }
      const kind = r.int(0, 3), c = r.pick([0.2, 0.5, 1, 2, 3]), n = r.int(2, 4), a = r.pick([0.5, 1, 2, 3]), psi = (x: number) => c * x ** n, name = `${c === 1 ? "" : num(c)}x${["", "", "²", "³", "⁴"][n]}`;
      if (kind === 3) {
        const E = r.pick([1, 1.5, 2, 2.5, 3, 4]), q = r.pick([2, 3, 4, 5, 6, 8, 10]), value = E + MOTION * q * q;
        return {
          question: `Inside a wall, the wave of an electron dies away as e^(−${q}x), with x in nanometers. Its energy is ${num(E)} eV. How high is the wall? In other words, what's V inside it? H = P²/2m + V, and for an electron ħ²/2m is 0.0381 eV times a square nanometer.`,
          right: { value, why: `The bend is +${q * q} times the wave. So P²/2m gives −0.0381 × ${q * q} = −${num(MOTION * q * q)} eV, and V has to be ${num(E)} + ${num(MOTION * q * q)} = ${num(value)} eV.` },
          wrong: [
            { value: E - MOTION * q * q, why: "You counted the first part as positive. When a wave dies away, its bend has the same sign as the wave, so this part is negative.", mistake: "lost-sign", work: [`${num(E)} − ${num(MOTION * q * q)} = ${num(E - MOTION * q * q)}`] },
            { value: E + MOTION * q, why: "You have to take the slope twice, so the number comes down twice.", mistake: "grows-evenly", work: [`${num(E)} + 0.0381 × ${q} = ${num(E + MOTION * q)}`] },
            { value: MOTION * q * q, why: `That's how far the wall rises above the electron's energy. You still have to add the electron's own ${num(E)} eV.`, mistake: "stopped-early", work: [`0.0381 × ${q * q} = ${num(MOTION * q * q)}`] },
          ],
          typed: { unit: "eV", hint: "Let H act on the wave. Each time you take the slope, the number in the power comes down with its sign. Do that twice." },
          solution: [`The slope of e^(−${q}x) is −${q} times the wave, so the bend is (−${q}) × (−${q}) = ${q * q} times the wave.`, `P²/2m is −ħ²/2m times the bend: −0.0381 × ${q * q} = −${num(MOTION * q * q)} eV. That's below zero, which no ball could manage.`, `All of H has to give the energy: −${num(MOTION * q * q)} + V = ${num(E)}.`, `So V = ${num(E)} + ${num(MOTION * q * q)} = ${num(value)} eV.`],
          sense: "The wall is higher than the energy of the electron. That's why the wave dies away inside it instead of running on.",
          proof: () => solve((V) => (-MOTION * bend((x) => Math.exp(-q * x), 0.2)) / Math.exp(-q * 0.2) + V - E, 0, 200),
        };
      }
      if (a === 0.5 && n === 4) return null;
      const V2 = r.int(2, 6), tasks = [
        { q: `You can multiply by x first and then do S, or do S first and then multiply by x. By how much is S(xψ) larger than x(Sψ) at x = ${num(a)}?`, value: psi(a), one: (n + 1) * psi(a), half: n * psi(a), proof: () => slope((x) => x * psi(x), a) - a * slope(psi, a),
          rule: "The slope of x ψ has two terms: x × slope of ψ, and ψ itself, because x has the slope 1.", left: "The first term is just x(Sψ), so the difference is ψ, wherever you look.", last: `At x = ${num(a)}: ${name} = ${num(psi(a), 4)}.`, first: `S(xψ) alone: ${num((n + 1) * psi(a), 4)}`, second: `x(Sψ) alone: ${num(n * psi(a), 4)}`, halfWhy: "That's one of the two orders by itself. We want to know how far apart they are." },
        { q: `Now take the slope twice. By how much is S(S(xψ)) larger than x(S(Sψ)) at x = ${num(a)}?`, value: 2 * c * n * a ** (n - 1), one: c * n * a ** (n - 1), half: c * (n + 1) * n * a ** (n - 1), proof: () => bend((x) => x * psi(x), a) - a * bend(psi, a),
          rule: "Let x hop over the slopes one at a time. Each hop leaves one extra term behind, because x itself changes.", left: "There are two slopes, so there are two hops, and each one leaves the slope of ψ behind. The difference is 2 × slope of ψ.", last: `The slope of ${name} at x = ${num(a)} is ${num(c * n * a ** (n - 1), 4)}, and twice that is ${num(2 * c * n * a ** (n - 1), 4)}.`, first: `One hop: ${num(c * n * a ** (n - 1), 4)}`, second: `S(S(xψ)) alone: ${num(c * (n + 1) * n * a ** (n - 1), 4)}`, halfWhy: "That's the first order by itself. You still have to subtract the other one." },
        { q: `Now let V be the potential energy ${V2}x². By how much is S(Vψ) larger than V(Sψ) at x = ${num(a)}?`, value: 2 * V2 * a * psi(a), one: V2 * a * a * psi(a), half: slope((x) => V2 * x * x * psi(x), a), proof: () => slope((x) => V2 * x * x * psi(x), a) - V2 * a * a * slope(psi, a),
          rule: "V ψ is a product, so its slope has two terms: V × slope of ψ, and slope of V × ψ.", left: "The first term is just V(Sψ), so the difference is the slope of V times ψ.", last: `At x = ${num(a)}, the slope of ${V2}x² is ${num(2 * V2 * a)} and ψ is ${num(psi(a), 4)}. Their product is ${num(2 * V2 * a * psi(a), 4)}.`, first: `V × ψ = ${num(V2 * a * a)} × ${num(psi(a), 4)} = ${num(V2 * a * a * psi(a), 4)}`, second: `S(Vψ) alone: ${num((n + 2) * V2 * a * psi(a), 4)}`, halfWhy: "That's one of the two orders by itself. We want to know how far apart they are." },
      ][kind];
      return {
        question: `Write S for “take the slope”. (With ħ/i in front, it would be the momentum.) Let it act on the wave ψ = ${name}. ${tasks.q}`,
        right: { value: tasks.value, why: `${tasks.left} ${tasks.last}` },
        wrong: [
          { value: 0, why: "With numbers the order wouldn't matter. But here you take the slope of a product, and both of its factors change.", mistake: "verbs-as-numbers", work: ["It's the same two steps, so it's the same result."] },
          ...(kind === 0 ? [] : [{ value: tasks.one, why: kind === 1 ? "There are two slopes, and x has to hop over both of them. You counted one." : "You multiplied by V itself, but what's left over is the slope of V.", mistake: kind === 1 ? "one-term-only" : "stopped-early", work: [tasks.first] }]),
          { value: tasks.half, why: tasks.halfWhy, mistake: "stopped-early", work: [tasks.second] },
          ...(kind === 0 ? [{ value: tasks.one, why: tasks.halfWhy, mistake: "stopped-early", work: [tasks.first] }] : []),
        ],
        typed: { unit: "", hint: "Work out both orders for this ψ and subtract. Remember that the slope of a product has two parts." },
        solution: ["Work from right to left, and remember that in a product both factors change.", tasks.rule, tasks.left, tasks.last],
        sense: ["Put ħ/i back in front of the slope, and this leftover term becomes X P − P X = iħ. It's ψ itself, whatever wave you take.", "Put ħ/i back in front of each slope, and these two hops become the law that the middle moves at the speed momentum / mass.", "Put ħ/i back in front of the slope, and this leftover slope of V becomes the force in F = m a."][kind],
        proof: tasks.proof,
      };
    },
  },
  {
    id: "order", name: "Does the order matter?", concept: true,
    spot: "You have two operators, or one operator and H. You're asked what can be known together, what stays the same over time, or whether an average moves.",
    teach: [
      "Two people are getting dressed. If one puts on a hat and the other ties a shoe, it doesn't matter who goes first. If they both want the same shoe, it does. Operators are like that. A slope along y doesn't affect a factor x, so those two commute. A slope along x does change the x, so there the order counts.",
      "If two operators commute, there are states where both have a definite answer. If the order makes a difference that's never zero, as with X and P along the same line, there are none.",
      "Now let one of the two be H, the operator that goes with waiting. If “ask A” and “wait” can trade places, then waiting does nothing to the answers about A, so its average stays the same in every state. That's a conservation law. To find such an A, look for something you can do to everything without changing H. If nothing depends on where you are along a line, you can shift along it, and if everything is round, you can turn it.",
      "There's a second way for an average to stand still. In a state with one definite energy, all the arrows turn together, and nothing you can measure ever changes, whatever A is. To get something to move, you have to mix at least two energies.",
    ],
    see: {
      demo: { plot: "twobells" },
      guess: "Position and momentum along the same line are the pair whose order matters. Make the position bell narrow, at 0.3. What will the momentum bell do? Can you get both of them narrow?",
      saw: "With the position spread at 0.3, the momentum spread grows to 1.67. Wherever you put the slider, the product stays at 0.50 ħ. No setting makes both narrow, because no state has a definite answer to both.",
    },
    plan: [
      "Name the two operators.",
      "Are they about the same line? A position and the momentum along the same line don't commute, and neither do two parts of the angular momentum. Most other pairs you'll meet here do.",
      "If one of them is H, ask what you can shift or turn without changing H. The quantity that goes with it keeps its average in every state.",
      "If the state has one definite energy, no average moves, whatever the quantity is.",
    ],
    say: {
      ask: "What does it tell you about a quantity if its operator commutes with H?",
      points: ["You can ask and then wait, or wait and then ask, and it comes out the same", "Its average never changes, in any state", "That's a conservation law", "You can know it exactly together with the energy"],
      model: "H is the operator that goes with waiting. If the operator of some quantity commutes with it, then waiting does nothing to the answers about that quantity. So its average stays the same forever, whatever state I start with. We say that the quantity is conserved. I can also know it exactly at the same time as the energy.",
    },
    step: "Two ways to stand still",
    before: { lesson: "symmetry-and-conservation", what: "how a symmetry of the laws keeps something the same" },
    make: fromCases({
      1: [
        (r) => {
          const [a, b, c] = r.shuffle(["x", "y", "z"]), thing = r.pick(["An electron", "A neutron", "A proton", "A silver atom"]);
          const [right, why] = r.pick([[`Its position along ${a} and its momentum along ${b}`, `The slope along ${b} treats a factor ${a} as a constant, so the order makes no difference.`], [`Its momentum along ${a} and its momentum along ${b}`, "You can take two slopes in either order and get the same thing, so both can be definite at once."], [`Its position along ${a} and its position along ${c}`, "Both operators just multiply, and you can multiply in any order. So both can be definite at once."]] as const);
          return {
            question: `${thing} is flying through a wide empty chamber. Which two things can it have exactly, both at the same time?`,
            right: [right, why],
            wrong: [[`Its position along ${b} and its momentum along ${b}`, `Along the same line, taking the slope changes the factor ${b} too. The two orders differ by iħ, so no state has both.`, "verbs-as-numbers"], ["No two things at all", "Only pairs whose order matters exclude each other. You can know any other pair together.", "nothing-exact"]],
            solution: ["You can know two things together if their operators commute.", "Position multiplies by a coordinate and momentum takes a slope, so they only get in each other's way along the same line.", `That rules out the position and the momentum along ${b}. ${right.replace("Its position", "The position").replace("Its momentum", "The momentum").replaceAll("its ", "the ")} commute, so there are states with both.`],
            sense: "Uncertainty is a rule about certain pairs, not a fog over everything.",
            because: "You can write such a state down. It's a wave made of one factor for each line, and you choose each factor to have its own definite answer.",
          };
        },
        (r) => {
          const [good, reason] = r.pick([["Walk 3 m east, and walk 4 m north", "either way you end up at the same spot"], ["Add 5, and add 7", "either way you've added 12"], ["Double, and triple", "either way the number gets six times as large"], ["Turn a book by 30° on a table, and turn it by 50° the same way", "either way it has turned by 80°"], ["Take the slope along x, and multiply by y", "as you step along x, the factor y stays the same"]] as const);
          const bad = r.some([["Add 5, and double", "Start with 1. If you add first and then double, you get 12. If you double first and then add, you get 7."], ["Walk 3 m straight ahead, and turn left", "If you turn first, you end up somewhere else."], ["Turn a book about its long edge, and turn it about its short edge, a quarter turn each", "Try it with a real book. It ends up in a different position."], ["Take the slope along x, and multiply by x", "The slope of the product x ψ has an extra term, because x changes too."], ["Square, and add 1", "Start with 2. If you square first and then add, you get 5. If you add first and then square, you get 9."]] as const, 2);
          return {
            question: "In which of these pairs can you swap the order without making a difference?",
            right: [good, `It makes no difference: ${reason}.`],
            wrong: bad.map(([text, why]) => [text, why, "verbs-as-numbers"] as [string, string, string]),
            solution: ["Test each pair on something definite. Do it in one order, then in the other, and compare.", `“${good}”: ${reason}.`, "In the other two pairs, the first step changes what the second one has to work with, so the results differ."],
            sense: "That's all there is to it: you compare two orders. For operators, you test them on a wave or a list of amplitudes.",
            because: "One example with two different results is enough to rule out each of the others. You'll never find one for this pair, because neither step touches what the other one works on.",
          };
        },
        (r) => {
          const [where, middle] = r.pick([["The electron in a hydrogen atom is in the second level, a state of definite energy", "the nucleus"], ["An electron in a box is in its lowest state", "the middle of the box"], ["An atom is held in a trap, in the third level of the trap", "the middle of the trap"], ["An ammonia molecule is in its even state, a state of definite energy", "the middle plane, halfway between the two places for the nitrogen"]] as const);
          return {
            question: `${where}. You prepare many copies, and measure the position in some of them now and in others later. What does the average position do as time goes on?`,
            right: ["It stays the same the whole time", `In a state of definite energy all the arrows turn together, so no average changes. This one stays at ${middle}.`],
            wrong: [["It moves around or back and forth, because there's energy of motion", "There is energy of motion, but it goes one way as often as the other, so the cloud as a whole stands still.", "small-ball"], ["It slowly sinks to the place with the lowest energy", "Nothing here is giving energy away. With one definite energy, nothing changes at all.", "falls-in-time"]],
            solution: ["The state has one definite energy, so every amplitude turns with the same e^(−iEt/ħ).", "In an average, amplitudes come in pairs, one with a star and one without, so the turning of one cancels the turning of the other.", "So the average doesn't change, and neither does any other average."],
            sense: "That's why atoms in their lowest state don't shine. No charge in them is swinging back and forth.",
            because: "In the rate (i/ħ)(H A − A H), H gives the same number E on both sides of the sandwich, so the two terms cancel for every A.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, level] = r.pick([["a hydrogen atom in its lowest state", "−13.6 eV"], ["a helium atom in its lowest state", "−79.0 eV for its two electrons"], ["an electron in the lowest state of a box", "one definite level"], ["a cesium atom in its lowest state", "one definite level"]] as const);
          return {
            question: `${who} says, “Because of the uncertainty principle, nobody can say exactly what energy ${thing} has.” What's right?`,
            right: ["Its energy is definite, and you get the same one every time", `It's a state of definite energy: ${level}. The principle is about pairs of quantities that don't commute.`],
            wrong: [["That's true, because every quantity is uncertain by at least ħ", "The rule is about the product of two spreads. Either one alone can be as small as you like.", "nothing-exact"], ["Each measurement gives a different energy, and only the average is exact", "In a special state every single result is the same number, and then the average is that number too.", "average-is-a-reading"]],
            solution: ["Ask which pair is meant. The uncertainty principle needs two operators whose order matters.", "Here we're asking about only one quantity, the energy, and the state is a special state of its operator.", "So H gives the state back times one number, and every measurement shows that number."],
            sense: "What's uncertain in a state like this is where the electron is and how it's moving, not its energy.",
            because: "When atoms absorb light from their lowest state, they absorb very sharp colors, always the same ones. They couldn't do that if the lowest level were blurred.",
          };
        },
        (r) => {
          const thing = r.pick(["an electron", "a neutron", "a grain of dust", "a tiny drop of oil"]), who = r.pick(PEOPLE), x = r.int(1, 5), p = r.int(2, 9);
          return {
            question: `${who} wants to prepare ${thing} that's certain to be at x = ${x} and certain to have the momentum ${p} along x, both in some unit. Can that be done?`,
            right: ["No, because X P and P X would then agree, but they differ by iħ", `Both orders would give ${x} × ${p} = ${x * p} times the state. But the difference has to be iħ times the state, and that isn't zero.`],
            wrong: [["Yes, with good enough instruments", "The instruments aren't the problem. There's no such state to prepare.", "verbs-as-numbers"], ["Yes, if the thing is heavy enough", "X P − P X = iħ holds for every mass. For heavy things it's just too small to notice.", "big-things-exempt"]],
            solution: [`If it's certain to be at ${x}, X just multiplies the state by ${x}. If its momentum is certain to be ${p}, P just multiplies it by ${p}.`, `Then X P gives ${x * p} times the state, and so does P X, so the difference would be zero.`, "But X P − P X is iħ for every state, so there's no state like this."],
            sense: "This is about the states themselves. You don't need a clumsy measurement to explain it.",
            because: "A wave with a definite momentum is spread evenly along the whole line, and a wave with a definite position is a spike. No wave is both.",
          };
        },
      ],
      2: [
        (r) => {
          const [place, kept, why, other] = r.pick([
            ["An electron is flying through empty space, where the potential energy is the same everywhere", "Its momentum", "You can shift everything along a line without changing H.", "Its position"],
            ["An electron is held by a nucleus, whose pull is the same in all directions", "Its angular momentum", "You can turn everything about the nucleus without changing H.", "Its momentum"],
            ["An electron is moving in a long straight pipe along z, and nothing changes along the pipe", "Its momentum along the pipe", "You can shift everything along the pipe without changing H.", "Its momentum across the pipe"],
            ["An electron is moving in a flat round dish, the same in all directions around the middle", "Its angular momentum about the axis of the dish", "You can turn everything about that axis without changing H.", "Its momentum along x"],
          ] as const);
          return {
            question: `${place}. Which average stays the same forever, whatever the state is?`,
            right: [kept, `${why} So its operator commutes with H.`],
            wrong: [[other, "This one doesn't commute with H, so in most states its average changes with time.", "one-case-for-all"], ["None, since quantum mechanics only gives chances", "Single results are a matter of chance. But averages follow a strict law, and some of them don't change at all.", "nothing-exact"]],
            solution: ["An average stays the same in every state if its operator commutes with H.", `So look for something you can do without changing H. ${why}`, `The quantity that goes with that is conserved: ${kept.charAt(0).toLowerCase()}${kept.slice(1)}.`],
            sense: "It's the old connection between symmetries and conserved quantities. Now you can read it off from the order of two operators.",
            because: "In ordinary mechanics the same quantity is conserved here for the same reason, and for a narrow packet the two have to agree.",
          };
        },
        (r) => {
          const what = r.pick(["the spin of an atom along a magnetic field", "the angular momentum of an electron in an atom", "the momentum of a neutron in empty space", "the momentum of an electron along an endless straight pipe"]);
          return {
            question: `Someone shows that the operator for ${what} commutes with H. What does that tell you?`,
            right: ["Its average stays the same forever, in every state", "Its rate of change is the average of (i/ħ)(H A − A H), and that's zero."],
            wrong: [["Every measurement of it gives the same number, in every state", "In a mixed state the single results still differ. What stays the same is how often each one comes up.", "average-is-a-reading"], ["It's just another name for the energy", "The energy commutes with H, but so do many other things.", "one-case-for-all"], ["It can't be measured while the energy is known", "It's the other way around. Since the two commute, you can know both at once.", "nothing-exact"]],
            solution: ["The rate of change of an average is the average of (i/ħ)(H A − A H).", "If H and A commute, this is zero in every state.", "So the average never changes, which means the quantity is conserved."],
            sense: "You don't have to solve for the state at all. The order of two operators settles it for every state at once.",
            because: "Take the states that are special for both A and H as base states. Each amplitude only turns with time, so the chance for every answer of A stays the same.",
          };
        },
        (r) => {
          const [thing, one, two] = r.pick([["An electron in a box", "the lowest state", "the second state"], ["A hydrogen atom", "the lowest level", "a level with n = 2"], ["An atom in a trap", "the lowest state", "the next state up"], ["An ammonia molecule", "the even state", "the odd state"]] as const);
          return {
            question: `${thing} is in a mixture of ${one} and ${two}, which have different energies. What can the average position do?`,
            right: ["It can swing back and forth, at a rate set by the difference of the energies", "The arrows of the two parts turn at different rates, so the angle between them keeps changing, and the average changes with it."],
            wrong: [["It stands still, because it stands still in each of the two states", "That's true for each state alone. But in the mixture there are also products of the two amplitudes, and those swing.", "one-term-only"], ["It sinks to where it is in the lower state and stays there", "Left alone, the chances for the two energies never change, so the swinging goes on.", "falls-in-time"]],
            solution: ["With two parts, a sandwich has four products. Two of them stay within one part, and those don't change with time.", "The other two cross over from one part to the other, and there one arrow turns faster than the other.", "So the angle between them keeps growing, and the average swings at the rate (E₂ − E₁)/ħ."],
            sense: "This is how atoms give off light. A charge swings at a rate set by the difference between two levels.",
            because: "At one moment the two waves add up on the left side and cancel on the right. Half a swing later the sign between them has flipped, so it's the other way around.",
          };
        },
        (r) => {
          const [thing, how] = r.pick([["a baseball", "about 5 kg·m/s of momentum"], ["a planet", "an enormous momentum"], ["a car on the highway", "about 40,000 kg·m/s of momentum"], ["a grain of sand", "a mass of a millionth of a kilogram"]] as const);
          return {
            question: `How large is the difference X P − P X for ${thing}, with ${how}?`,
            right: ["It's iħ, the same as for an electron", "The rule comes from the slope of a product, and neither the mass nor the size of the thing appears in it."],
            wrong: [["It's zero, because large things follow ordinary mechanics", "They follow the same rule. But next to their position times momentum, ħ is so small that nobody notices it.", "big-things-exempt"], ["It's much larger than for an electron, because the momentum is", "The difference is a fixed amount. It doesn't grow with the momentum.", "grows-evenly"]],
            solution: ["Let both orders act on any wave. When you subtract, the parts with the slope cancel.", "What's left over is −(ħ/i) ψ, which is iħ ψ, and nothing in that depends on the thing.", `So for ${thing} it's iħ too: 1.05 × 10⁻³⁴ in standard units.`],
            sense: "One cent matters in an empty purse, but not in a bank. For an electron in an atom, position times momentum is itself only about ħ.",
            because: "A large thing is made of electrons, protons and neutrons. A rule that held for all the parts but not for the whole would contradict itself.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["z", "x"], ["z", "y"], ["x", "z"], ["y", "x"]] as const), m = r.pick(["ħ", "2ħ", "−ħ", "3ħ"]);
          return {
            question: `The angular momentum of an electron along ${a} has just been measured, and it's ${m}. What else can you know exactly along with it?`,
            right: ["The length of the whole arrow", `Turning about ${a} doesn't change the length of an arrow, so the length commutes with this part.`],
            wrong: [[`Its part along ${b}, which must be zero`, `That would be true if the arrow pointed exactly along ${a}. But it never does, and the part along ${b} is uncertain.`, "small-ball"], ["Nothing else about the angular momentum", "The three parts don't commute with each other, but the length commutes with each of them.", "nothing-exact"]],
            solution: [`Ask what commutes with the part along ${a}. That part goes with turning about ${a}.`, `Turning about ${a} mixes the other two parts, so their operators don't commute with it.`, "Turning the arrow doesn't change its length, so both can be definite at once."],
            sense: "That's why a state in an atom has two numbers of this kind, l for the length and m for one part, and not four.",
            because: "In hydrogen, the p, d and f clouds are states where both numbers are definite. If you couldn't know the two together, they wouldn't exist.",
          };
        },
      ],
      3: [
        (r) => {
          const [a, b, c] = r.shuffle(["x", "y", "z"]), where = r.pick(["between two charged plates", "in the field of a large flat charged wall", "through a machine that speeds electrons up"]);
          return {
            question: `An electron is flying ${where}. Its potential energy climbs evenly along ${a} and doesn't depend on ${b} or ${c}. Which averages stay the same, whatever its state is?`,
            right: [`Its momentum along ${b} and along ${c}`, `V doesn't change along ${b} and ${c}, so it commutes with those two momenta.`],
            wrong: [[`Its momentum along ${a}`, `Along ${a}, the two orders of V and P differ by the slope of V. That's the force, and it changes this momentum.`, "wrong-place"], ["Its momentum along all three lines, because the field is uniform", "A uniform field still pushes. If you shift along the field, the potential energy changes, so H isn't the same as before.", "one-case-for-all"]],
            solution: ["The energy of motion P²/2m commutes with every part of the momentum, so only V can cause trouble.", `V P − P V leaves behind the slope of V along the line of that P. Along ${a} that isn't zero, but along ${b} and ${c} it is.`, `So the momentum along ${b} and along ${c} is conserved, and the one along ${a} isn't.`],
            sense: "A thrown stone does the same thing. Its sideways motion stays as it is, and only the up and down motion changes.",
            because: `You can shift the whole experiment along ${b} or ${c} and nothing changes. If you shift it along ${a}, the electron's potential energy is different.`,
          };
        },
        (r) => {
          const n = r.pick(["lowest", "second", "third"]), thing = r.pick(["An electron in a box with hard walls", "A neutron in a box with hard walls", "An electron in a short piece of wire with hard ends"]);
          return {
            question: `${thing} is in its ${n} state. Inside, H is just P²/2m, and the energy is definite. Is the momentum definite too?`,
            right: ["No, its wave goes both ways at once and ends at the walls", "A definite momentum needs a wave e^(ikx) that is equally strong everywhere. Here you find the momentum pointing left as often as right."],
            wrong: [["Yes, because the energy fixes the momentum", "Inside the box, it only fixes the square of the number k. The wave has both signs of k in it, and it stops at the walls.", "lost-sign"], ["Yes, it's zero, because the average is zero", "The average is zero because plus and minus cancel. The single results are scattered on both sides of zero.", "cancel-means-none"]],
            solution: ["A definite momentum would need a wave e^(ikx), which is equally strong everywhere.", "The wave in the box is a sine, with one or more arches, and it's zero at the walls. Its bend is the same sine times a number, so the energy is definite.", "But its slope is a cosine, which is a different wave. P doesn't give the state back, so the momentum isn't definite."],
            sense: "Think of a ball bouncing back and forth between two walls. It has one speed but two directions, and the wave has both directions in it at once.",
            because: "The walls are part of H too. If you shift the electron along x, the walls stay where they are, so H isn't the same as before, and P doesn't commute with it.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [atom, it] = r.pick([["hydrogen atoms", "electron"], ["trapped atoms", "atom"], ["electrons in identical boxes", "electron"]] as const);
          return {
            question: `${who} has many ${atom}, all in their lowest state, and measures where the ${it} is in one after another. The average position is the same from day to day. What about the single results?`,
            right: ["They're scattered as |ψ|² says, and that pattern stays the same too", "A state of definite energy keeps all its chances, but the single results still differ from each other."],
            wrong: [["Every single one gives the average position", `The average belongs to the whole crowd. Each single ${it} turns up somewhere in the cloud.`, "average-is-a-reading"], ["They move around the middle as time goes on, like a clock hand", "Then the average over many copies would move too. In this state, nothing you can measure changes with time.", "small-ball"]],
            solution: ["Position and energy don't commute, so in a state of definite energy the position isn't definite.", "So the single results are spread over the whole cloud, with the chances |ψ|².", "But in a state like this all the arrows turn together, so |ψ|² doesn't change. Friday's pattern is the same as Monday's."],
            sense: "It's like rolling dice. The results jump around, but the chances stay the same forever.",
            because: "If every result were the average, the cloud would be a single point. A wave that narrow has no definite energy, because it would have to bend infinitely sharply.",
          };
        },
        (r) => {
          const a = r.pick(["x", "y", "z"]), thing = r.pick(["An atom", "An electron in an atom", "A turning molecule with a small magnet in it"]);
          return {
            question: `${thing} is put into a steady magnetic field along ${a}. Without the field, all directions were the same. How much of its angular momentum is still conserved?`,
            right: [`Only the part along ${a}`, `You can still turn everything about ${a} without changing anything. If you turn about another line, you tilt it against the field.`],
            wrong: [["All three parts, since a steady field does no work", "It's true that the energy is conserved. But the other two parts keep turning around the field.", "one-case-for-all"], ["Nothing, because a field disturbs every state", "The field singles out one line, but turning about that line still changes nothing.", "nothing-exact"]],
            solution: ["Ask which turns leave H the way it was.", `Now H depends on the direction of the field. Turning about ${a} doesn't change that direction, but any other turn does.`, `So only the operator for turning about ${a} commutes with H, and that's the part along ${a}.`],
            sense: "The other two parts don't change at random. They go around the field, like a spinning top around the vertical.",
            because: "We label levels in a magnetic field by this one part, the number m. That only works because it keeps its value while the energy is definite.",
          };
        },
        (r) => {
          const thing = r.pick(["An electron", "A neutron", "A helium atom"]), k = r.pick([2, 3, 5]);
          return {
            question: `${thing} in empty space has a definite momentum, with the wave e^(${k}i x). Is its energy definite too?`,
            right: ["Yes, because H = P²/2m commutes with P", "P and P² are just slopes taken one after another, and their order makes no difference. So this wave is special for both."],
            wrong: [["No, because a definite momentum makes everything else uncertain", "It makes the position along x uncertain, and nothing else. The energy is built from the momentum.", "nothing-exact"], ["Only on average, because each measurement gives a different energy", "The wave comes back from H with one number, so every measurement gives that number.", "average-is-a-reading"]],
            solution: ["In empty space V is zero, so H is P²/2m.", `P gives the wave back with the number ${k} ħ, so P² gives it back with ${k * k} ħ².`, "So the wave is a special state of both, and both answers are definite."],
            sense: "It doesn't have to work the other way around. A definite energy leaves open which way the thing is going.",
            because: "P and P² are built from the same slope. There's nothing else in either of them that a slope could change.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["flat ground", "a slope"], ["a stretch with no field", "a stretch with a field"]] as const), thing = r.pick(["A narrow packet", "The packet of an electron", "The packet of a neutron"]);
          return {
            question: `${thing} goes from a region where V is the same everywhere, like ${a}, into one where V climbs along its path, like ${b}. Where does its average momentum change?`,
            right: ["Only where V climbs, because only there V P and P V differ", "What the two orders leave behind is the slope of V, so where V is flat, nothing is left."],
            wrong: [["Everywhere, because a wave spreads out all the time", "It does spread. But in a flat region, the average momentum of a spreading packet stays the same.", "small-ball"], ["Nowhere, because P always commutes with the energy", "P commutes with P²/2m, but not with a V that changes from place to place.", "one-term-only"]],
            solution: ["The rate of change of the average of P is the average of (i/ħ)(H P − P H).", "P²/2m drops out, and all V leaves is −(slope of V).", "Where V is flat, that's zero and the average momentum stays the same. Where V climbs, the packet slows down."],
            sense: "A ball does the same thing. It rolls steadily on the flat and slows down on the way up.",
            because: "In the flat region you can shift everything along the path and nothing changes, and that symmetry is what conserves the momentum. On the climb there's no such symmetry.",
          };
        },
      ],
    }),
  },
  {
    id: "turning", name: "What going around tells you",
    spot: "The wave changes, or doesn't, as you go around an axis. Or you're given l and m, and asked for the part along an axis, the length of the arrow, or what's left for the other two parts.",
    teach: [
      "Imagine walking once around a merry-go-round and looking at the arrow of the wave at every step. At the end you're back where you started, so the arrow has to point the way it did at first. Along the way it may have turned once, or twice, or not at all, or once in the other direction. That whole number is m, and the angular momentum about the axis is m ħ. All the operator Lz asks is how fast the arrow turns as you go around.",
      "You don't have to go all the way. If the arrow turns 60° while you go 20°, it turns three times as fast as you walk, so m is 3.",
      "If you have the slopes along x and y instead, a small step around the axis moves you partly along x and partly along y. From a point x, y, turning by a small angle takes you −angle × y along x and angle × x along y. Each step changes the wave by step times slope.",
      "The whole arrow is longer than its part along any axis. Its square is l(l + 1), and the largest part is l. So there's always a little left for the other two parts, which are uncertain but not zero. Their two squares together make l(l + 1) − m².",
    ],
    see: {
      demo: { plot: "cloudshape" },
      guess: "Set l = 1 and m = 1. The arrow of this wave turns once as you go around the axis. What does the wave have to be right on the axis, where going around doesn't move you at all? Then try m = 0.",
      saw: "With m = 1, the cloud is zero along the axis: 0.0. All directions meet there, and since an arrow can't point every way at once, it has to have no length. With m = 0 the arrow doesn't turn, so the cloud can sit on the axis: 3.0. Every cloud with m above 0 has this hole.",
    },
    plan: [
      "Is the question about a part along one axis or about the whole arrow? The part is m ħ, and the length is √(l(l + 1)) ħ.",
      "For m, compare how far the arrow turns with how far you go around. Watch the sign.",
      "With slopes, the change for a small angle is the angle times (x × slope along y − y × slope along x).",
      "For the other two parts, use squares. Together they have l(l + 1) − m² left.",
    ],
    say: {
      ask: "Why can't the arrow of angular momentum ever point exactly along an axis?",
      points: ["Then its other two parts would both be exactly zero", "So you'd know all three parts at once", "Their operators don't commute, so that isn't possible", "The length is √(l(l + 1)), but the largest part is only l"],
      model: "If it pointed exactly along the axis, the other two parts would be exactly zero, so I'd know all three at the same time. But when you turn about one axis and then another, the order matters, so the parts can't all be known. The numbers say the same thing. For l = 2, the arrow is 2.45 long and its largest part is 2. Only an arrow of length zero gets around this.",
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
          const against = m < 0, where = r.pick(["The wave of an electron in an atom", "The wave of an electron on a ring of atoms", "The wave of an electron in a round dish", "The wave of a molecule turning about an axis"]);
          return {
            question: `${where} is equally strong all the way around the z axis. As you go ${walk}° around the axis, its arrow turns by ${turned}° ${against ? "the opposite way" : "the same way"}. What is its angular momentum about the z axis, in units of ħ?`,
            right: { value: m, why: `The arrow turns ${Math.abs(m) === 1 ? "just as fast as" : `${Math.abs(m)} times as fast as`} you do${against ? ", but the other way" : ""}. So m = ${num(m)}, and the angular momentum is m ħ.` },
            wrong: [
              { value: walk / turned * (against ? -1 : 1), why: "You have the fraction upside down. We want to know how far the arrow turns for each degree you go.", mistake: "wrong-place", work: [`${walk} / ${turned} = ${num(walk / turned)}${against ? `, against you, so −${num(walk / turned)}` : ""}`] },
              { value: -m, why: "The size is right. The sign says whether the arrow turns with you or against you.", mistake: "lost-sign", work: [`${turned} / ${walk} = ${Math.abs(m)}, taken as ${num(-m)}`] },
              { value: turned, why: "That's the angle the arrow turned. How fast is that compared with your walk?", mistake: "stopped-early", work: [`${turned}°`] },
              { value: Math.sign(m) * root(Math.abs(m)), why: "That rule is for the length of the whole arrow of angular momentum. This question is about its part along one axis, and that's a whole number.", mistake: "one-case-for-all", work: [`√(${Math.abs(m)} × ${Math.abs(m) + 1}) = ${num(root(Math.abs(m)))}${against ? `, against you, so −${num(root(Math.abs(m)))}` : ""}`] },
            ],
            typed: { unit: "ħ", hint: "How many degrees does the arrow turn for each degree you go around? With you is plus, against you is minus." },
            solution: [`For each degree you go around, the arrow turns ${turned} / ${walk} = ${Math.abs(m)} ${Math.abs(m) === 1 ? "degree" : "degrees"}${against ? " the other way" : ""}.`, `So the wave goes as e^(${m === 1 ? "" : m === -1 ? "−" : num(m)}iφ). Lz is ħ/i times the rate of change with the angle, which gives ${num(m)} ħ.`],
            sense: `If you go around once, the arrow makes ${Math.abs(m)} whole ${Math.abs(m) === 1 ? "turn" : "turns"}, so it ends up matching itself, as it must.`,
            // Walk around the axis in small steps and count whole turns of the arrow.
            proof: () => { let whole = 0, before = 0; for (let i = 1; i <= 3600; i++) { const now = ((((i / 10) * turned * Math.sign(m)) / walk) % 360 + 360) % 360; if (now - before > 180) whole--; if (before - now > 180) whole++; before = now; } return whole; },
          };
        }
        const l = r.int(1, kind === 2 ? 9 : 5), thing = kind === 2 && l > 3 ? r.pick(["A turning molecule of nitrogen", "A turning molecule of carbon monoxide", "A turning molecule of hydrogen chloride"]) : r.pick(["An electron in an atom", "A turning molecule", "An electron in a round trap"]);
        if (kind === 2) return {
          question: `${thing} has the angular momentum number l = ${l}${l <= 5 && thing.startsWith("An electron in an") ? ` (${an(LETTERS[l])} cloud)` : ""}. How long is the whole arrow of its angular momentum, in units of ħ?`,
          right: { value: root(l), why: `The square of the length is l(l + 1) = ${l} × ${l + 1} = ${l * (l + 1)}, and its root is ${num(root(l))}.` },
          wrong: [
            { value: l, why: "That's the largest part along an axis. The arrow itself is a bit longer, because it never points exactly along the axis.", mistake: "small-ball", work: [`l = ${l}, so the arrow is ${l} long`] },
            { value: l * (l + 1), why: "That's the square of the length. Take the root.", mistake: "stopped-early", work: [`${l} × ${l + 1} = ${l * (l + 1)}`] },
            { value: 2 * l + 1, why: "That's how many different parts along an axis are possible, from −l to l. It counts cases and isn't a length.", mistake: "wrong-place", work: [`2 × ${l} + 1 = ${2 * l + 1}`] },
          ],
          typed: { unit: "ħ", hint: "For the square of the length, the operator gives l(l + 1) ħ²." },
          solution: [`The square of the length is l(l + 1) ħ² = ${l} × ${l + 1} ħ² = ${l * (l + 1)} ħ².`, `The length is the root of that: √${l * (l + 1)} = ${num(root(l))} ħ.`],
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
            { text: `${num(root(l))} ħ`, value: root(l), why: "That's the length of the whole arrow. Its part along an axis is always shorter.", mistake: "small-ball", work: [`√(${l} × ${l + 1}) = ${num(root(l))}`] },
            { text: `${num(l + 1)} ħ`, value: l + 1, why: `The part can't be larger than l, which is ${l}.`, mistake: "one-case-for-all", work: ["Any whole number will do."] },
            { text: `${num(half)} ħ`, value: half, why: "After one trip around, the arrow would point the opposite way, so the wave wouldn't match itself.", mistake: "small-ball", work: ["The arrow can point in any direction, so any value up to the largest one will do."] },
          ],
          solution: ["Along an axis the results are m ħ, where m is a whole number, because the wave has to match itself after one trip around.", `With l = ${l}, m goes from −${l} to ${l}.`, `Of the choices, only ${num(m)} is a whole number in this range.`],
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
            question: `At the point x = ${num(x)}, y = ${num(y)}, a wave has the slope ${num(sx)} along x and ${num(sy)} along y. You go around the z axis by the small angle ${small} radian, from the x axis toward the y axis. How much does the wave change on this step?`,
            right: { value, why: `The step is ${small} × ${inside(-y)} along x and ${small} × ${inside(x)} along y. Multiply each step by its slope and add: ${num(value, 4)}.` },
            wrong: [
              { value: tidy(small * (x * sx + y * sy)), why: "That's a step straight away from the axis. When you go around, x moves you along y, and y moves you along x.", mistake: "wrong-place", work: [`${small} × (${products([[x, sx], [y, sy]])}) = ${num(tidy(small * (x * sx + y * sy)), 4)}`] },
              { value: tidy(small * (x * sy + y * sx)), why: "A minus is missing. If you're up along y, turning takes you backward along x.", mistake: "lost-sign", work: [`${small} × (${products([[x, sy], [y, sx]])}) = ${num(tidy(small * (x * sy + y * sx)), 4)}`] },
              { value: x * sy - y * sx, why: `That's the change per radian, but the step was only ${small} of a radian.`, mistake: "stopped-early", work: [`${products([[x, sy], [-y, sx]])} = ${num(x * sy - y * sx, 4)}`] },
              { value: small * x * sy, why: "That's only the part of the step along y. The same turn also moves you along x.", mistake: "one-term-only", work: [`${small} × ${inside(x)} × ${inside(sy)} = ${num(small * x * sy, 4)}`] },
            ],
            typed: { unit: "", hint: "Turning by a small angle ε moves a point by −ε y along x and by ε x along y. Each step changes the wave by step times slope." },
            solution: [
              `The turn moves the point by −${small} × ${inside(y)} = ${num(-small * y)} along x and by ${small} × ${inside(x)} = ${num(small * x)} along y.`,
              `Along x, the wave changes by ${num(-small * y)} × ${inside(sx)} = ${num(-small * y * sx, 4)}, and along y by ${num(small * x)} × ${inside(sy)} = ${num(small * x * sy, 4)}.`,
              `Together: ${sum(-small * y * sx, small * x * sy)} = ${num(value, 4)}.`,
            ],
            sense: `If you divide by ${small}, you get the rate of change with the angle, ${num(x * sy - y * sx, 4)}. Multiply that by ħ/i, and you have what Lz makes of the wave here.`,
            // Really go around: turn the point and read a flat sheet with these two slopes.
            proof: () => { const e = 1e-6, sheet = (u: number, v: number) => sx * u + sy * v; return ((sheet(x * Math.cos(e) - y * Math.sin(e), x * Math.sin(e) + y * Math.cos(e)) - sheet(x, y)) / e) * small; },
          };
        }
        const n = r.int(1, 4), way = r.sign(), [tail, extra] = r.pick([["", 0], [" × z", 1], [" × e^(−r)", 0], [" × e^(−r²)", 0], [" × z e^(−r)", 1], [" × z e^(−r²)", 1]] as const), body = n === 1 && !tail ? `x ${way > 0 ? "+" : "−"} i y` : `(x ${way > 0 ? "+" : "−"} i y)${["", "", "²", "³", "⁴"][n]}`, m = way * n;
        const f = (a: number): C => { const x = 1.3 * Math.cos(a), y = 1.3 * Math.sin(a); let v: C = [1, 0]; for (let i = 0; i < n; i++) v = times(v, [x, way * y]); return [v[0] * 0.7, v[1] * 0.7]; };
        return {
          question: `${tail.includes("e") ? "The wave" : "Near the middle the wave"} of ${r.pick(["an electron in an atom", "an electron in a round trap", "a particle that goes around the z axis"])} is ${body}${tail}. ${tail.includes("r") ? "(Here r is the distance from the middle.) " : ""}What number does Lz give for it?`,
          right: { text: `${num(m)} ħ`, value: m, why: `x ${way > 0 ? "+" : "−"} i y is an arrow that turns ${way > 0 ? "with you" : "against you"}, once per trip around.${n > 1 ? ` Raised to the power ${n}, it turns ${n} times as fast.` : ""}${tail ? " The rest doesn't change as you go around." : ""}` },
          wrong: [
            { text: `${num(-m)} ħ`, value: -m, why: `As you go around, x + i y turns with you and x − i y turns against you. Here it's x ${way > 0 ? "+" : "−"} i y.`, mistake: "lost-sign", work: [`m = ${num(-m)}`] },
            { text: "0 ħ", value: 0, why: "That would be right for a wave that's the same all the way around, like the cloud of the lowest state. This one is equally strong all around, but its arrow turns.", mistake: "one-case-for-all", work: ["The strength doesn't change as you go around."] },
            ...(extra ? [{ text: `${num(way * (n + extra))} ħ`, value: way * (n + extra), why: "You counted the z too. But when you go around the z axis, z stays the same. It adds to l, not to m.", mistake: "wrong-place", work: [`${n} + ${extra} = ${n + extra}`] }] : []),
            { text: `${num(m + way)} ħ`, value: m + way, why: "Count the turns again. Each factor x ± i y gives exactly one turn per trip around.", mistake: "wrong-place", work: [`${n} + 1 = ${n + 1}`] },
          ],
          solution: [
            `In terms of the angle, x ${way > 0 ? "+" : "−"} i y is an arrow of fixed length times e^(${way > 0 ? "" : "−"}iφ).`,
            `${n === 1 ? "There is one such factor" : `The power ${n} means ${n} of these factors`}, so the wave goes as e^(${m === 1 ? "" : m === -1 ? "−" : num(m)}iφ).${tail ? " z and r don't change when you go around the z axis, so they're just constants here." : ""}`,
            `Lz is ħ/i times the rate of change with φ. That brings down ${m === 1 ? "" : m === -1 ? "−" : num(m)}i, and the i cancels, which leaves ${num(m)} ħ.`,
          ],
          sense: "The number is whole and has no i in it, and both of those have to be true.",
          // Step around a little and read off how fast the arrow turns.
          proof: () => { const [a, b] = [f(0.4), f(0.4001)], turn = times(b, star(a)); return Math.round((Math.atan2(turn[1], turn[0]) / 1e-4) * 1000) / 1000; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const l = r.int(1, 6), m = r.int(0, l), whole = l * (l + 1) - m * m, one = r.chance(0.55), [, axis] = r.pick([["z", "x"], ["z", "y"]] as const), value = one ? whole / 2 : whole, who = r.pick(["An electron in an atom", "A turning molecule", "An electron in a round trap"]);
        return {
          question: one
            ? `${who} has l = ${l}, and its part along z is certain to be ${m === 0 ? "zero" : `${m === 1 ? "" : `${m} `}ħ`}. What's the average of the square of its part along ${axis}, in units of ħ²? (Nothing makes x different from y here.)`
            : `${who} has l = ${l}, and its part along z is certain to be ${m === 0 ? "zero" : `${m === 1 ? "" : `${m} `}ħ`}. What do the squares of the other two parts add up to, Lx² + Ly², in units of ħ²?`,
          right: { value, why: `The square of the whole length is ${l} × ${l + 1} = ${l * (l + 1)}. The part along z takes ${m}² = ${m * m} of it, which leaves ${whole} for the other two${one ? `, or ${num(value)} for each` : ""}.` },
          wrong: [
            { value: 0, why: "The average of the part itself is zero. But it's uncertain, plus as often as minus, and its square is never negative.", mistake: "cancel-means-none", work: ["The arrow has nothing left over away from the axis."] },
            { value: one ? (l * l - m * m) / 2 : l * l - m * m, why: "You used l² for the square of the length. It's l(l + 1), which is a bit more.", mistake: "small-ball", work: [`${l}² − ${m}² = ${l * l - m * m}`, ...(one ? [`${l * l - m * m} / 2 = ${num((l * l - m * m) / 2)}`] : [])] },
            one ? { value: whole, why: "That's for both of the other parts together, and they share it equally.", mistake: "stopped-early", work: [`${l * (l + 1)} − ${m * m} = ${whole}`] } : { value: l * (l + 1), why: "That's the square of the whole length, and the part along z takes its share of it.", mistake: "stopped-early", work: [`${l} × ${l + 1} = ${l * (l + 1)}`] },
            { value: one ? (root(l) - m) / 2 : root(l) - m, why: "You subtracted lengths. The parts of an arrow add up with their squares.", mistake: "grows-evenly", work: [`${num(root(l))} − ${m} = ${num(root(l) - m)}`, ...(one ? [`${num(root(l) - m)} / 2 = ${num((root(l) - m) / 2)}`] : [])] },
          ],
          typed: { unit: "ħ²", hint: "The three squares add up to the square of the length, l(l + 1). How much of that does the part along z take?" },
          solution: [`Lx² + Ly² + Lz² = L², and the number for L² is l(l + 1) = ${l * (l + 1)}.`, `The part along z is definite, so its square is ${m}² = ${m * m}.`, `That leaves ${l * (l + 1)} − ${m * m} = ${whole} for the other two together.`, ...(one ? [`The wave is equally strong all around the z axis, so x and y get equal shares: ${whole} / 2 = ${num(value)}.`] : [])],
          sense: m === l ? "Even with the largest part along z, something is left over. The arrow never points exactly along the axis." : "The other two parts are uncertain, and their squares are far from zero.",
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
            { value: 0, why: "Then the arrow would point exactly along the axis, and you'd know all three parts. It's always a little longer than its part along z.", mistake: "small-ball", work: ["The arrow points along z."] },
            { value: 90 - value, why: "That's the angle to the plane at right angles to the axis. The part along the axis goes with the cosine.", mistake: "wrong-place", work: [`The sine is ${num(m / root(l))}, so ${num(90 - value)}°`] },
            { value: (Math.acos(m / (l * (l + 1))) * 180) / Math.PI, why: "You used l(l + 1) for the length, but it's the square of the length.", mistake: "stopped-early", work: [`${m} / ${l * (l + 1)} = ${num(m / (l * (l + 1)))}`] },
          ],
          typed: { unit: "°", hint: "Draw a triangle. The arrow is the long side, and its part along z is next to the angle." },
          solution: [`The length of the arrow is √(l(l + 1)) = √${l * (l + 1)} = ${num(root(l))}, in units of ħ.`, `Its part along z is ${m === l ? `as large as it can be, so it's ${m}` : m}.`, `In the triangle, the part along z is next to the angle, so the cosine is ${m} / ${num(root(l))} = ${num(m / root(l))}.`, `The angle with this cosine is ${num(value)}°.`],
          sense: "The larger l is, the closer the arrow can come to the axis: 45° for l = 1, but 8° for l = 50. A spinning top has an l of about 10³¹, and there the angle is far too small to notice.",
          // The other way: what is left over across the axis, against the part along it.
          proof: () => (Math.atan2(Math.sqrt(l * (l + 1) - m * m), m) * 180) / Math.PI,
        };
      }
      const jump = r.chance(0.5), [mol, unitE] = r.pick<readonly [string, number]>(jump ? [["hydrogen chloride", 1.29], ["carbon monoxide", 0.238], ["hydrogen fluoride", 2.55]] as const : [["hydrogen chloride", 1.29], ["carbon monoxide", 0.238], ["nitrogen", 0.247], ["hydrogen", 7.36], ["hydrogen fluoride", 2.55]] as const), l = r.int(1, jump ? 9 : 6), value = jump ? 2 * l * unitE : l * (l + 1) * unitE;
      return {
        question: jump
          ? `A molecule of ${mol} that turns end over end has the energy operator H = L²/(2I), where I tells you how hard it is to turn. ħ²/(2I) is ${unitE} thousandths of an eV. How much energy does it give off when it goes from l = ${l} to l = ${l - 1}, in thousandths of an eV?`
          : `A molecule of ${mol} that turns end over end has the energy operator H = L²/(2I), where I tells you how hard it is to turn. ħ²/(2I) is ${unitE} thousandths of an eV. What is its energy in a state with l = ${l}, in thousandths of an eV?`,
        right: { value, why: jump ? `The energies are l(l + 1) × ${unitE}. The difference is (${l * (l + 1)} − ${l * (l - 1)}) × ${unitE} = ${num(value)}.` : `The number for L² is l(l + 1) ħ² = ${l * (l + 1)} ħ², so the energy is ${l * (l + 1)} × ${unitE} = ${num(value)}.` },
        wrong: jump
          ? [
            { value: (2 * l - 1) * unitE, why: "You used l² for the square of the length. It's l(l + 1).", mistake: "small-ball", work: [`(${l * l} − ${(l - 1) ** 2}) × ${unitE} = ${num((2 * l - 1) * unitE)}`] },
            { value: l * (l + 1) * unitE, why: "That's all the energy of the upper level, but the lower one keeps its own.", mistake: "stopped-early", work: [`${l} × ${l + 1} × ${unitE} = ${num(l * (l + 1) * unitE)}`] },
            { value: unitE, why: "The steps aren't all equal. They grow with l.", mistake: "grows-evenly", work: [`One step of l, so one times ${unitE}`] },
          ]
          : [
            { value: l * l * unitE, why: "You used l² for the square of the length. It's l(l + 1).", mistake: "small-ball", work: [`${l}² × ${unitE} = ${num(l * l * unitE)}`] },
            { value: root(l) * unitE, why: "You used the length of the arrow, but the energy needs its square.", mistake: "grows-evenly", work: [`√${l * (l + 1)} × ${unitE} = ${num(root(l) * unitE)}`] },
            { value: l * unitE, why: "The energy doesn't grow in step with l.", mistake: "grows-evenly", work: [`${l} × ${unitE} = ${num(l * unitE)}`] },
          ],
        typed: { unit: "thousandths of an eV", hint: "In a state with a definite l, the operator L² just multiplies by l(l + 1) ħ²." },
        solution: [
          "H is L² divided by 2I, so the special states of L² are special states of H too.",
          `The number for L² is l(l + 1) ħ². For l = ${l} that's ${l} × ${l + 1} = ${l * (l + 1)}, in units of ħ²${jump ? `, and for l = ${l - 1} it's ${l - 1} × ${l} = ${l * (l - 1)}` : ""}.`,
          jump ? `The difference is ${l * (l + 1)} − ${l * (l - 1)} = ${2 * l}, times ${unitE}: ${num(value)} thousandths of an eV.` : `Times ħ²/(2I): ${l * (l + 1)} × ${unitE} = ${num(value)} thousandths of an eV.`,
        ],
        sense: `At room temperature, collisions pass around about 25 thousandths of an eV, so molecules like this turn ${["nitrogen", "carbon monoxide"].includes(mol) ? "mostly with an l of about 7" : "mostly in one of the first few states"}.`,
        // Add up the steps of the ladder from l = 0, and get each step from the average of m² over all its cases.
        proof: () => { const square = (n: number) => { let all = 0; for (let m = -n; m <= n; m++) all += m * m; return (3 * all) / (2 * n + 1); }; return (jump ? square(l) - square(l - 1) : square(l)) * unitE; },
      };
    },
  },
  {
    id: "newton", name: "How the middle moves",
    spot: "A packet of waves is pushed, falls or flies. You're asked where its middle is later, how its average momentum changes, or whether it moves like a ball.",
    teach: [
      "Watch a flock of birds from far away. You see one dark spot, and you can say where its middle is and how that middle moves. Each bird does its own thing, but the middle moves with the average velocity of all the birds and speeds up the way the average bird does.",
      "A packet of waves is like that. Its middle moves with the average momentum divided by the mass, and its average momentum changes with the average force. These two laws are exact for every packet and every force. Put them together and you have F = m a for the middle, where F is the average force.",
      "But there's some small print. If the force is the same everywhere, as it is for a falling neutron, the average force is just that force, and the middle moves exactly like a stone. If the force changes across the packet, you have to weigh the push at each place with the chance to be there, and that average isn't the push at the middle.",
      "So a ball is a packet that's far narrower than the hills it runs over. Every part of it feels the same push, and all you ever see is Newton's law.",
    ],
    see: {
      demo: { plot: "widepacket" },
      guess: "The force on a ball is strongest at 1 hill width from the top, where it's 0.61. Set the packet's width to 0 and read off the average force there. Then make the packet as wide as the hill, width 1. Will it still feel 0.61?",
      saw: "At width 0, both numbers are 0.61. At width 1 the packet feels only 0.28 there, less than half, because parts of it are where the push is weak or goes the other way. At width 3 it's 0.03.",
    },
    plan: [
      "Is the force the same over the whole packet? Then treat the middle like a stone.",
      "If not, find the force at each piece, with its sign. Weigh it with the chance, and add.",
      "The average momentum changes by average force times time.",
      "The middle moves with average momentum divided by mass.",
    ],
    say: {
      ask: "Is Newton's law wrong for an electron?",
      points: ["It's exact for averages: the average momentum changes at a rate equal to the average force", "The average force isn't the force at the average position", "You see the difference when the force changes across the packet", "For a narrow packet the two are the same, so it moves like a ball"],
      model: "Not for the averages. The average momentum of any packet changes at a rate equal to the average force, exactly. But that's an average over the whole packet. If the packet is wide and the force changes from place to place, it isn't the force at the middle, so the middle doesn't move the way a ball there would. For a narrow packet the two are the same, and that's why Newton works for balls.",
    },
    step: "Newton comes back",
    before: { lesson: "newtons-laws", what: "how a force changes the motion, with falling as the simplest case" },
    make: (r, level): Made | null => {
      const FALLERS = ["neutrons", "rubidium atoms", "cesium atoms", "sodium atoms", "helium atoms"] as const;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const t = r.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.18, 0.2, 0.25, 0.3, 0.35, 0.4, 0.5]), thing = r.pick(FALLERS), value = 50 * g * t * t, start = r.pick(["fly out level from a slit", "are released from a cold trap", "leave a pipe exactly level"]);
          return {
            question: `Very slow ${thing} ${start}. Each one is a packet of waves. By how many centimeters has the middle of a packet dropped after ${t} seconds? (g = 9.8 m/s²)`,
            right: { value, why: `Gravity is the same all over the packet, so its middle falls like a stone: ½ × 9.8 × ${t}² = ${num(value / 100)} m, or ${num(value)} cm.` },
            wrong: [
              { value: 100 * g * t * t, why: "You let it fall the whole time at the speed it only reaches at the end. On average it's half as fast.", mistake: "grows-evenly", work: [`9.8 × ${t} = ${num(g * t)} m/s`, `${num(g * t)} × ${t} = ${num(g * t * t)} m`] },
              { value: 50 * g * t, why: "The time goes in squared, because the packet falls longer and it's also moving faster.", mistake: "grows-evenly", work: [`½ × 9.8 × ${t} = ${num((g * t) / 2)} m`] },
              { value: 100 * g * t, why: "That's the speed at the end, in centimeters per second, and not a distance yet.", mistake: "stopped-early", work: [`9.8 × ${t} = ${num(g * t)} m/s`] },
            ],
            typed: { unit: "cm", hint: "The force is the same everywhere in the packet, so it falls like a stone: half of g times the time squared." },
            solution: ["The average momentum changes at a rate equal to the average force. Gravity is the same everywhere in the packet, so the average force is just the weight.", `So the middle falls like a stone: ½ g t² = ½ × 9.8 × ${num(t * t)} = ${num(value / 100)} m.`, `In centimeters, that's ${num(value)}.`],
            sense: `The mass doesn't matter, just as it doesn't for stones. ${t < 0.2 ? "In such a short time hardly anything drops far." : "If you drop your keys, they do the same."}`,
            proof: () => -100 * moving({}, () => [0, -g], (b) => b.t > t - t / 4000, t / 2000).y,
          };
        }
        if (kind === 1) {
          const [thing, mass, scale] = r.pick([["neutron", 1.67, -27], ["helium atom", 6.65, -27], ["sodium atom", 3.82, -26], ["rubidium atom", 1.44, -25]] as const), v = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), t = r.pick([0.5, 1.5, 2, 3, 4, 5]), p = round(mass * v, 3), value = (p / mass) * t;
          return {
            question: `The packet of a ${thing} (mass ${mass} × 10⁻${-scale === 27 ? "²⁷" : -scale === 26 ? "²⁶" : "²⁵"} kg) is flying through empty space. Its average momentum is ${num(p)} × 10⁻${-scale === 27 ? "²⁷" : -scale === 26 ? "²⁶" : "²⁵"} kg·m/s. How far does its middle get in ${num(t)} thousandths of a second, in millimeters?`,
            right: { value, why: `The middle moves with momentum / mass = ${num(p)} / ${mass} = ${num(p / mass)} m/s, and that's ${num(p / mass)} mm in each thousandth of a second.` },
            wrong: [
              { value: p / mass, why: "That's the speed of the middle. The question is how far it gets.", mistake: "stopped-early", work: [`${num(p)} / ${mass} = ${num(p / mass)}`] },
              { value: p * t, why: "You left out the mass. A heavy atom with the same momentum moves more slowly.", mistake: "one-term-only", work: [`${num(p)} × ${num(t)} = ${num(p * t)}`] },
              { value: value / 2, why: "The half is for something that starts from rest and speeds up. Here nothing is pushing, so the speed is steady.", mistake: "one-case-for-all", work: [`½ × ${num(p / mass)} × ${num(t)} = ${num(value / 2)}`] },
            ],
            typed: { unit: "mm", hint: "The middle moves with the average momentum divided by the mass. One meter per second is the same as one millimeter per thousandth of a second." },
            solution: [`The middle of a packet moves with average momentum / mass: ${num(p)} / ${mass} = ${num(p / mass)} m/s. The powers of ten cancel.`, `${num(p / mass)} m/s is ${num(p / mass)} mm in a thousandth of a second.`, `In ${num(t)} of them it moves ${num(p / mass)} × ${num(t)} = ${num(value)} mm.`],
            sense: "The packet also gets wider as it flies, but that doesn't change where its middle is.",
            // A few hundred momenta around the average, each moving by itself: where is the middle of them all?
            proof: () => { let all = 0; for (let i = -200; i <= 200; i++) all += ((p * (1 + i / 1000)) / mass) * t; return all / 401; },
          };
        }
        const drop = r.pick([0.5, 1, 2, 3, 5, 8, 10, 15, 20, 30, 50]), thing = r.pick(FALLERS), value = 1000 * Math.sqrt((2 * drop) / 100 / g);
        return {
          question: `A cloud of cold ${thing} is released from a trap at rest. Each one is a packet of waves. After how many thousandths of a second has the middle of a packet dropped ${num(drop)} cm? (g = 9.8 m/s²)`,
          right: { value, why: `The middle falls like a stone: t = √(2 × ${num(drop / 100)} / 9.8) = ${num(value / 1000)} s.` },
          wrong: [
            { value: 1000 * Math.sqrt(drop / 100 / g), why: "The ½ in ½ g t² got lost. While it speeds up, its average speed is only half of what it has at the end.", mistake: "one-term-only", work: [`√(${num(drop / 100)} / 9.8) = ${num(Math.sqrt(drop / 100 / g))} s`] },
            { value: (1000 * 2 * drop) / 100 / g, why: "That's the square of the time. Take the root.", mistake: "stopped-early", work: [`2 × ${num(drop / 100)} / 9.8 = ${num((2 * drop) / 100 / g)}`] },
            { value: (1000 * drop) / 100 / g, why: "You divided the distance by g. But g isn't a speed. It tells you how much speed the packet gains each second.", mistake: "grows-evenly", work: [`${num(drop / 100)} / 9.8 = ${num(drop / 100 / g)}`] },
          ],
          typed: { unit: "thousandths of a second", hint: "Gravity is the same all over the packet, so use the law for a falling stone and solve for the time." },
          solution: ["The force is the same everywhere in the packet, so the average force is the weight and the middle falls like a stone.", `${num(drop)} cm is ${num(drop / 100)} m, and ${num(drop / 100)} = ½ × 9.8 × t².`, `t² = 2 × ${num(drop / 100)} / 9.8 = ${num((2 * drop) / 100 / g)}, and t = ${num(value / 1000)} s, or ${num(value)} thousandths.`],
          sense: "Clocks and other instruments that use falling atoms work just like this, and the drop limits how long you can watch.",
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
            question: `The packet of an electron is spread over three places. It's at ${num(at[0])} with the chance ${chance[0]}, at ${num(at[1])} with ${chance[1]} and at ${num(at[2])} with ${chance[2]}. The forces there are ${num(push[0])}, ${num(push[1])} and ${num(push[2])} ${push[2] === 1 ? "unit" : "units"}, where plus means to the right. ${askChange ? `By how much does its average momentum change in ${t} units of time, if the packet hardly moves in that time?` : "What is the average force on the packet?"}`,
            right: { value: result, why: `Weigh each force with its chance: ${list} = ${num(value, 4)}.${askChange ? ` Over ${t} units of time, that adds ${num(result, 4)} to the average momentum.` : ""}` },
            wrong: [
              { value: push[1] * k, why: `That's the force at the middle, at ${num(at[1])}. The rest of the packet feels something else.`, mistake: "middle-for-all", work: [`At ${num(at[1])} the force is ${num(push[1])}${askChange ? `, and ${num(push[1])} × ${t} = ${num(push[1] * t)}` : ""}`] },
              { value: ((push[0] + push[1] + push[2]) / 3) * k, why: "You gave each place the same weight, but the packet isn't equally likely to be at each of them.", mistake: "one-term-only", work: [`(${sum(...push)}) / 3 = ${num((push[0] + push[1] + push[2]) / 3)}`] },
              { value: chance.reduce<number>((a, c, i) => a + c * Math.abs(push[i]), 0) * k, why: "A force to the left counts as negative. You added them all as if they pushed the same way.", mistake: "lost-sign", work: [`${chance.map((c, i) => `${num(c)} × ${Math.abs(push[i])}`).join(" + ")} = ${num(chance.reduce<number>((a, c, i) => a + c * Math.abs(push[i]), 0), 4)}`] },
              ...(askChange ? [{ value, why: `That's the average force, and it acts for ${t} units of time.`, mistake: "stopped-early", work: [`${list} = ${num(value, 4)}`] }] : []),
            ],
            typed: { unit: askChange ? "units of momentum" : "units of force", hint: "Weigh each force with the chance to be at its place, and watch the signs. Then add." },
            solution: ["The average momentum changes at a rate equal to the average force, and that's an average over the whole packet.", `Weigh each force with its chance: ${list}.`, `That is ${sum(chance[0] * push[0], chance[1] * push[1], chance[2] * push[2])} = ${num(value, 4)}.`, ...(askChange ? [`The change in momentum is force times time: ${num(value, 4)} × ${t} = ${num(result, 4)}.`] : [`So the packet as a whole feels ${num(value, 4)} ${round(value, 4) === 1 ? "unit" : "units"}.`])],
            sense: `A ball at the middle, at ${num(at[1])}, would feel ${num(push[1])} ${push[1] === 1 ? "unit" : "units"}. The packet is too wide for us to treat it as a ball here.`,
            // Send ten thousand electrons, each to one place, and share out the whole push.
            proof: () => { let all = 0, n = 0; chance.forEach((c, i) => { for (let j = 0; j < Math.round(c * 10000); j++) { all += push[i] * k; n++; } }); return all / n; },
          };
        }
        const rise = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]) * r.sign(), wide = r.pick([2, 4, 5, 8, 10, 20]), t = r.pick([2, 3, 4, 5, 8]), value = (-rise / wide) * 1.6 * t;
        // It must still be in the stretch at the end: half of a t², in nanometers, against a quarter of the stretch.
        if (Math.abs(value) < 0.3 || (0.0878 * Math.abs(rise) * t * t) / wide > wide / 4) return null;
        return {
          question: `The potential energy of an electron ${rise > 0 ? "climbs" : "drops"} evenly by ${num(Math.abs(rise))} eV over ${num(wide)} nanometers along x. The electron's packet is entirely in this stretch and stays there the whole time. By how much does its average momentum along x change in ${t} femtoseconds, in units of 10⁻²⁵ kg·m/s? (1 eV per nanometer is a force of 1.6 × 10⁻¹⁰ N, and a femtosecond is 10⁻¹⁵ s.)`,
          right: { value, why: `The force is minus the slope of V: ${num(-rise)} / ${num(wide)} = ${num(-rise / wide)} eV per nanometer. Multiply by the time and you get ${num(value)} × 10⁻²⁵ kg·m/s.` },
          wrong: [
            { value: -value, why: `The force points ${rise > 0 ? "downhill, against x" : "downhill, along x"}. The minus in front of the slope got lost.`, mistake: "lost-sign", work: [`1.6 × ${inside(rise / wide)} × ${t} = ${num(-value)}`] },
            { value: -rise * 1.6 * t, why: "You used the whole difference in energy. The force is the slope, which is the change per nanometer.", mistake: "stopped-early", work: [`1.6 × ${inside(-rise)} × ${t} = ${num(-rise * 1.6 * t)}`] },
            { value: (-rise / wide) * 1.6, why: "That's the change in one femtosecond.", mistake: "stopped-early", work: [`1.6 × ${inside(-rise / wide)} = ${num((-rise / wide) * 1.6)}`] },
          ],
          typed: { unit: "× 10⁻²⁵ kg·m/s", hint: "The average momentum changes at the rate −(average slope of V), and here the slope is the same everywhere." },
          solution: [`The slope of V is ${num(rise)} / ${num(wide)} = ${num(rise / wide)} eV per nanometer, the same for the whole packet.`, `The average momentum changes at a rate equal to minus this slope, which is a force of ${num(-rise / wide)} × 1.6 × 10⁻¹⁰ N.`, `Over ${t} × 10⁻¹⁵ s that makes ${num(-rise / wide)} × 1.6 × ${t} = ${num(value)}, in units of 10⁻²⁵ kg·m/s.`],
          sense: `The mass of an electron is 9.1 × 10⁻³¹ kg, so the speed of its middle has changed by about ${num((Math.abs(value) / 9.109) * 1000, 2)} km/s. It doesn't take much to get an electron going.`,
          // Another way: count the energy handed over. A force does work F s, and momentum is the work for each meter times the time.
          proof: () => moving({}, () => [(-rise * 1.6e-19) / (wide * 1e-9) / 9.109e-31, 0], (b) => b.t > t * 0.9995e-15, t * 1e-18).vx * 9.109e-31 * 1e25,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 2) {
        const [thing, mass, widths] = r.pick([["a baseball", 0.145, [1e-10, 1e-9, 1e-8]], ["a grain of dust", 1e-12, [1e-9, 1e-8, 1e-7]], ["a small virus", 1e-18, [1e-9, 1e-8]], ["an electron", 9.109e-31, [1e-10, 5e-10, 1e-9, 2e-9]], ["a rubidium atom", 1.44e-25, [1e-7, 1e-6, 1e-8]], ["a neutron", 1.67e-27, [1e-8, 1e-7, 1e-6]]] as const), wide = r.pick(widths) * r.pick([1, 2, 3, 5]), dp = 1.05e-34 / (2 * wide), value = dp / mass;
        const show = (x: number) => `${num(x)} m/s`;
        const fast = value > 1000 ? "That's faster than any bullet. For an electron in such a small space the packet is everything, and Newton's ball isn't much use." : value > 1e-6 ? "That's slow, but you can measure it. A packet like this gets wider while you watch." : `At this speed it moves ${value * 3.16e7 < 1e-10 ? "less than the width of an atom" : `about ${num(value * 3.16e7, 1)} m`} in a whole year, so it acts like a ball.`;
        const low = r.some([
          { text: show(dp), value: dp, why: "That's the spread in momentum, in kg·m/s. Divide by the mass to get the speed.", mistake: "stopped-early", work: [`1.05 × 10⁻³⁴ / (2 × ${num(wide)}) = ${num(dp)}`] },
          { text: "0 m/s", value: 0, why: "The rule holds for every mass. For heavy things, the number is just very small.", mistake: "big-things-exempt", work: ["The rule isn't meant for things like this."] },
          { text: show((1.05e-34 * wide) / (2 * mass)), value: (1.05e-34 * wide) / (2 * mass), why: "You multiplied by the spread in position. But a narrower packet has the larger spread in momentum.", mistake: "wrong-place", work: [`1.05 × 10⁻³⁴ × ${num(wide)} / (2 × ${num(mass)})`] },
        ], r.int(1, 2)), high = { text: show(2 * value), value: 2 * value, why: "The product of the two spreads is at least ħ/2. You left out the half.", mistake: "one-term-only", work: [`1.05 × 10⁻³⁴ / (${num(wide)} × ${num(mass)}) = ${num(2 * value)}`] };
        return {
          question: `The position of ${thing.startsWith("a ") && mass > 1e-20 ? "the middle of " : ""}${thing} (mass ${num(mass)} kg) has a spread of ${num(wide)} m. Position and momentum along a line don't commute, and their spreads multiply to at least ħ/2. So what's the smallest spread its speed can have? (ħ = 1.05 × 10⁻³⁴)`,
          right: { text: show(value), value, why: `The spread in momentum is at least 1.05 × 10⁻³⁴ / (2 × ${num(wide)}) = ${num(dp)} kg·m/s. Divide by the mass.` },
          wrong: r.chance(0.7) || low.length === 1 ? [low[0], high, ...low.slice(1)] : low,
          solution: ["X and P along the same line don't commute, so the two spreads can't both be small: spread in position × spread in momentum is at least ħ/2.", `So the spread in momentum is at least 1.05 × 10⁻³⁴ / (2 × ${num(wide)}) = ${num(dp)} kg·m/s.`, `Speed is momentum / mass: ${num(dp)} / ${num(mass).includes("×") ? `(${num(mass)})` : num(mass)} = ${num(value)} m/s.`],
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
          ? `A spring that gets stiffer and stiffer pulls back with the force ${k === 1 ? "" : `${num(k)} × `}x³, where x is the distance from rest. A particle's packet has split, with half of it at x = ${num(a - d)} and half at x = ${a + d}, so its middle is at ${a}. How many times as strong is the average pull as the pull on a ball at ${a}?`
          : `A nucleus pulls on an electron with a force that goes as 1/x², where x is the distance. The electron's packet has split, with half of it at x = ${a - d} and half at x = ${a + d}, so its middle is at ${a}. How many times as strong is the average pull as the pull on a ball at ${a}?`,
        right: { value, why: cubic ? `The average of ${num((a - d) ** 3)} and ${num((a + d) ** 3)} is ${num(((a - d) ** 3 + (a + d) ** 3) / 2)}, and ${a}³ is ${a ** 3}. The ratio is ${num(value)}.` : `The average of 1/${(a - d) ** 2} and 1/${(a + d) ** 2} is ${num((f(a - d) + f(a + d)) / 2)}, and 1/${a * a} is ${num(1 / (a * a))}. The ratio is ${num(value)}.` },
        wrong: [
          { value: 1, why: `You only asked at the middle. ${cubic ? "The half that's farther out is pulled much harder" : "The half that's closer to the nucleus is pulled much harder"}, and the other half doesn't make up for it.`, mistake: "middle-for-all", work: [`The middle is at ${a}, so the pull is the one at ${a}.`] },
          { value: cubic ? f(a + d) / f(a) : f(a - d) / f(a), why: "That's only the half that's pulled harder. The other half has the same weight.", mistake: "one-term-only", work: [cubic ? `${(a + d) ** 3} / ${a ** 3} = ${num(f(a + d) / f(a))}` : `${a * a} / ${(a - d) ** 2} = ${num(f(a - d) / f(a))}`] },
          { value: 2 * value, why: "You added the two pulls, but each half only has the weight ½.", mistake: "one-term-only", work: [cubic ? `(${num((a - d) ** 3)} + ${(a + d) ** 3}) / ${a ** 3} = ${num(2 * value)}` : `(1/${(a - d) ** 2} + 1/${(a + d) ** 2}) × ${a * a} = ${num(2 * value)}`] },
        ],
        typed: { unit: "times", hint: "Find the pull at each of the two places, weigh each with ½, and add. Then divide by the pull at the middle." },
        solution: [
          cubic ? `The two pulls go as ${a - d < 0 ? `(${num(a - d)})` : a - d}³ = ${num((a - d) ** 3)} and ${a + d}³ = ${num((a + d) ** 3)}.${k === 1 ? "" : ` The ${num(k)} in front is in all of them, so it cancels.`}${a - d < 0 ? " The first is on the other side, so its pull goes the other way." : ""}` : `The two pulls go as 1/${a - d}² = ${num(f(a - d))} and 1/${a + d}² = ${num(f(a + d))}.`,
          cubic ? `Each half has the weight ½, so the average is (${num((a - d) ** 3)} + ${num((a + d) ** 3)}) / 2 = ${num(((a - d) ** 3 + (a + d) ** 3) / 2)}.` : `Each half has the weight ½, so the average is ${num((f(a - d) + f(a + d)) / 2)}.`,
          cubic ? `A ball at ${a} would feel ${a}³ = ${num(a ** 3)}.` : `A ball at ${a} would feel 1/${a}² = ${num(1 / (a * a))}.`,
          `The ratio is ${cubic ? `${num(((a - d) ** 3 + (a + d) ** 3) / 2)} / ${num(a ** 3)}` : `${num((f(a - d) + f(a + d)) / 2)} / ${num(1 / (a * a))}`} = ${num(value)}.`,
        ],
        sense: "If the force grew evenly, like that of a good spring, the two halves would balance out exactly. Then even the middle of a wide packet would move like a ball.",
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
        { value: 1.2, why: "That's only what goes from state 1 to itself. State 2 contributes too, with 1 × 0.8.", mistake: "one-term-only", work: ["A₁₁ C₁ = 2 × 0.6 = 1.2"] },
        { value: 0.6, why: "That's the second amplitude, D₂. It comes from the second row of the table.", mistake: "wrong-place", work: ["1 × 0.6 + 0 × 0.8 = 0.6"] },
        { value: 2.2, why: "The two amplitudes traded places. A₁₂ starts at state 2, so it goes with C₂.", mistake: "wrong-place", work: ["2 × 0.8 + 1 × 0.6 = 2.2"] },
        { value: 3, why: "You added the numbers in the first row. Each one has to be multiplied by its amplitude first.", mistake: "one-term-only", work: ["2 + 1 = 3"] },
      ],
      solution: ["For the new amplitude 1 we need the first row of the table: A₁₁ = 2 is for what comes from state 1, and A₁₂ = 1 is for what comes from state 2.", "State 1 contributes 2 × 0.6 = 1.2, and state 2 contributes 1 × 0.8 = 0.8.", "Together D₁ = 1.2 + 0.8 = 2."],
      sense: "An atom can't have an amplitude of 2, because its square would be a chance of 4. But this operator doesn't put the atom into a new state. It gives us a list to calculate with, and larger numbers are fine there.",
    },
    // You measure the energy of many atoms, all prepared in the same mixed state.
    roi6xf: {
      idea: "average", level: 1, options: [{ mistake: "average-is-a-reading" }, null, { mistake: "nothing-exact" }],
      solution: ["Each quantity has special states with special numbers, and those numbers are all a single measurement can show. For the energy, they're the levels.", "The state of these atoms is a mixture. The square of each amplitude tells you how often its level comes up.", "So sometimes you find one level and sometimes another, but never anything in between. Only the average over many atoms is in between."],
      sense: "You can see it in the light of a glowing gas: sharp colors from steps between the levels, and no blur.",
    },
    // Amplitude 0.6 for 2 eV and 0.8 for 6 eV. What is the average energy?
    "1snwg8y": {
      idea: "average", level: 1,
      typed: [
        { value: 6, why: "You weighed with the amplitudes 0.6 and 0.8. Square them first. An average of 6 would mean that every atom is in the upper level.", mistake: "amplitude-as-chance", work: ["0.6 × 2 + 0.8 × 6 = 6"] },
        { value: 4, why: "That's the middle of the two levels. It would only be right if both were equally likely.", mistake: "one-term-only", work: ["(2 + 6) / 2 = 4"] },
        { value: 3.44, why: "The chances got paired with the wrong levels. The larger one, 0.64, belongs to 6 eV.", mistake: "wrong-place", work: ["0.64 × 2 + 0.36 × 6 = 3.44"] },
      ],
      solution: ["Amplitudes aren't chances, so square them: 0.6² = 0.36 for 2 eV, and 0.8² = 0.64 for 6 eV. They add up to 1, as they should.", "Now think of 100 atoms. 36 of them show 2 eV and 64 show 6 eV.", "Together they have 72 + 384 = 456 eV, so the average is 4.56 eV."],
      sense: "It's between 2 and 6, and closer to 6, because that level has the larger amplitude.",
    },
    // The table 5, −2, −2, 5 with C₁ = C₂ = 0.707.
    eld6nx: {
      idea: "average", level: 2,
      typed: [
        { value: 5, why: "You only used the diagonal. The two products that cross over add −1 each.", mistake: "one-term-only", work: ["½ × 5 + ½ × 5 = 5"] },
        { value: 7, why: "The −2 lost its minus. That would be the energy of the odd state.", mistake: "lost-sign", work: ["½ × (5 + 2 + 2 + 5) = 7"] },
        { value: 4, why: "The product that crosses over is there twice, from 1 to 2 and from 2 to 1. You counted it once.", mistake: "one-term-only", work: ["½ × (5 − 2 + 5) = 4"] },
        { value: 6, why: "You added the four numbers in the table. Each one still has to be multiplied by its two amplitudes, which make ½.", mistake: "stopped-early", work: ["5 − 2 − 2 + 5 = 6"] },
      ],
      solution: ["Let the table act on the state. The first row gives 5 × 0.707 − 2 × 0.707 = 3 × 0.707.", "The second row gives −2 × 0.707 + 5 × 0.707 = 3 × 0.707.", "Close the sandwich by multiplying each number by its partner in the state: 3 × ½ + 3 × ½ = 3."],
      sense: "The table gave back the same list, 3 times as large. So this is a special state, and every single measurement gives 3.",
    },
    // Three tables have A₁₁ = A₂₂ = 1. Which one can belong to something you can measure?
    "1knjyv9": {
      idea: "real-answers", level: 2, options: [{ mistake: "one-case-for-all", work: ["There's no i in the table, so none can come out."] }, { mistake: "lost-sign" }, null],
      solution: ["The average has to be an ordinary number for every state. The numbers on the diagonal are 1 and 1, so there's no trouble there.", "The two products that cross over have to be stars of each other, so that their i's cancel. That means A₂₁ has to be the star of A₁₂.", "The star of i is −i. So A₁₂ = i needs A₂₁ = −i.", "The other two tables fail, because the star of 2 is 2 and not 3, and the star of i isn't i."],
      sense: "Try the first table on C₁ = 0.6 and C₂ = 0.8i. The products that cross over give 0.96i − 1.44i = −0.48i, and no meter shows that.",
    },
    // Why must the state with the lowest average energy be a state of definite energy?
    zaan6p: {
      idea: "lowest", level: 2, options: [{ mistake: "falls-in-time" }, { mistake: "way-down" }, null],
      solution: ["Suppose H did more to this state than multiply it by a number. Then something else would come out too, some amount w of another state.", "Mix in a tiny bit ε of that other state, with a minus sign. The average changes by −2 ε w, plus something with ε².", "For a tiny ε, the part with the square doesn't matter, so the average would go down.", "But it was already the lowest. So no other state can come out, which means H only multiplies, and that's a state of definite energy."],
      sense: "It's like the bottom of a bowl. If the ground still sloped where you're standing, you could go lower, so at the lowest point it can't slope.",
    },
    // You try many clouds for helium. The best has an average energy of −77.5 eV.
    "1sykp5t": {
      idea: "lowest", level: 1, options: [{ mistake: "one-case-for-all" }, { mistake: "way-down" }, null],
      solution: ["Each cloud is a mixture of states with definite energies, so its average energy is an average of those levels.", "An average is never below the lowest number in it. So every cloud, even the best one, has an average at the lowest level or above it.", "So the true level is −77.5 eV or lower, and lower means a larger number behind the minus."],
      sense: "The measured value is −79.0 eV. The best cloud is only 2% off, and on the side it has to be on.",
    },
    // The lowest wave in a box is a single arch with no i in it. What is its average momentum?
    odx4av: {
      idea: "slope-verb", level: 2, options: [{ mistake: "middle-for-all" }, null, { mistake: "cancel-means-none" }],
      solution: ["The average momentum is the sum of ψ × (ħ/i) × slope of ψ over all places. (There's no i in ψ, so the star doesn't change it.)", "On the left half the arch rises, so ψ × slope is positive. On the right half it falls just as much, so there it's negative.", "The left and the right cancel place by place, so the sum is zero.", "You can also see it this way: an arch is a wave going right plus a wave going left, equally strong, and their momenta are opposite."],
      sense: "It has to be zero. Otherwise the ħ/i would leave an i in the answer, and no average of something you can measure has one.",
    },
    // Which two things can an electron have exactly, both at the same time?
    "1f9v5pf": {
      idea: "order", level: 1, options: [null, { mistake: "verbs-as-numbers" }, { mistake: "nothing-exact" }],
      solution: ["You can know two things exactly at once if their operators commute.", "Take x and the momentum along y, which goes with a slope along y. As you step along y, x stays the same, so it's just a constant and the order makes no difference.", "Now take x and the momentum along x. Here x changes along the line where you take the slope. The orders differ by iħ, so no state has both exactly."],
      sense: "The rule is about one line at a time. An electron that squeezes through a slit gets a spread in momentum across the slit, not along it.",
    },
    // Try it on the wave ψ = x + i y. What does Lz make of it?
    "1hkf9fa": {
      idea: "turning", level: 2, options: [{ mistake: "one-case-for-all" }, null, { mistake: "lost-sign", work: ["x × i − y × 1 = i (x + i y)", "times ħ, forgetting the i below it: i ħ"] }],
      solution: ["Lz ψ is (ħ/i) × (x × slope along y − y × slope along x).", "Put in the slopes: x × i − y × 1. Now pull out an i. Since −1 is i × i, this is i × (x + i y).", "Multiply by ħ/i. The i cancels, and ħ × (x + i y) is left.", "The same wave has come back with the number ħ. So the angular momentum about the z axis is certain to be ħ, and m = 1."],
      sense: "Go around at a fixed distance. The arrow x + i y always points to where you are, so it turns once per trip around, and that's just what m = 1 says.",
    },
    // An electron has l = 2. How long is the whole arrow?
    "15o8ee9": {
      idea: "turning", level: 1,
      typed: [
        { value: 2, why: "That's the largest part along an axis. The arrow itself is a bit longer, because it can never point exactly along the axis.", mistake: "small-ball", work: ["The arrow points along the axis, so it's 2 long."] },
        { value: 6, why: "That's the square of the length. Take the root.", mistake: "stopped-early", work: ["2 × 3 = 6"] },
        { value: 5, why: "Five is how many different parts are possible along an axis, from −2 to 2. It counts cases and isn't a length.", mistake: "wrong-place", work: ["2 × 2 + 1 = 5"] },
      ],
      solution: ["For the square of the length, the operator gives l(l + 1) ħ².", "For l = 2, that's 2 × 3 = 6, in units of ħ².", "The length is the root of that: √6 = 2.449 ħ."],
      sense: "It has to be more than the largest part, 2. In the squares, that leaves 6 − 4 = 2 for the other two parts, so they aren't zero.",
    },
    // Hydrogen is in its lowest state. What does the average position do?
    "11cpddy": {
      idea: "order", level: 1, options: [{ mistake: "small-ball" }, { mistake: "small-ball" }, null],
      solution: ["An average changes at a rate equal to the average of (i/ħ)(H A − A H).", "This is a state of definite energy, so H just multiplies it by E, whether it acts to the right or to the left.", "Then the two terms are E × average of A and average of A × E, and they cancel, whatever A is.", "So the average position stays where it is, at the nucleus, and no other average changes either."],
      sense: "That's also why the atom doesn't shine. To give off light it would need a charge that swings, and in this state no average does.",
    },
    // Very slow neutrons fly out level from a pipe. How far has the middle dropped after 0.2 seconds?
    "1058ft3": {
      idea: "newton", level: 1,
      typed: [
        { value: 39.2, why: "The half is missing. The neutron starts with no downward speed, so on average it's only half as fast as at the end.", mistake: "grows-evenly", work: ["9.8 × 0.2² = 0.392 m"] },
        { value: 98, why: "The time wasn't squared. The neutron falls longer and it's also moving faster, so the time counts twice.", mistake: "grows-evenly", work: ["½ × 9.8 × 0.2 = 0.98 m"] },
        { value: 196, why: "That's the speed at the end, 1.96 m/s, in centimeters per second. The question asks for the distance.", mistake: "stopped-early", work: ["9.8 × 0.2 = 1.96 m/s"] },
      ],
      solution: ["The average momentum changes at a rate equal to the average force. Gravity is the same all over the packet, so the average force is the weight.", "So the middle of the packet falls just as a stone does: ½ g t².", "½ × 9.8 × 0.2² = ½ × 9.8 × 0.04 = 0.196 m.", "That is 19.6 cm."],
      sense: "The packet can be wide or narrow, and it may spread along the way. Since the force is the same everywhere, none of that matters for the middle.",
    },
    // Why does F = m a work so well for a baseball?
    rlyf3q: {
      idea: "newton", level: 2, options: [null, { mistake: "big-things-exempt" }, { mistake: "big-things-exempt" }],
      solution: ["For every packet, the average momentum changes at a rate equal to the average force. That law has no exceptions.", "The average force is the force at the middle if the force hardly changes from one end of the packet to the other.", "A baseball's packet can be far narrower than an atom, and the hills it meets are meters wide, so all of it feels the same push.", "Then the middle follows F = m a, and there's nothing else to see."],
      sense: "Compare an electron near a nucleus. Its cloud is as wide as the whole region where the pull changes, so F = m a for a point is no use there.",
    },
    // The operator of a quantity A commutes with H, so their order doesn't matter. What follows?
    "1hjuqs": {
      idea: "order", level: 2, options: [{ mistake: "nothing-exact" }, null, { mistake: "one-case-for-all" }],
      solution: ["The average of A changes at a rate equal to the average of (i/ħ)(H A − A H).", "If H and A commute, H A − A H is zero, and not just for special states but for every one.", "So the average of A never changes, which means the quantity is conserved."],
      sense: "In words: H goes with waiting. If you can wait and then ask, or ask and then wait, and get the same thing, then waiting changes nothing about the answer.",
    },
  },
};
