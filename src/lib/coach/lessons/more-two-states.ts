import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "half-photon", habit: "picture", name: "Cut a photon in half",
    thinking: "Of a bright beam a filter lets a part through, half of it for example. So it seems natural that each photon loses its share too, and goes on weaker.",
    why: [
      "The energy of a photon is h times its frequency, and the frequency is the color. Take half the energy of any photon that you can see, from red to violet, and it is infrared. So behind a filter that cut photons in half, you would see nothing at all. Look through a gray polarizing filter: the world is darker, but red is still red and blue is still blue.",
      "Make the light so weak that the photons come one at a time, and listen with a counter. It clicks or it does not. There are fewer clicks behind the filter, and every one is as strong as before.",
    ],
    fix: "Ask for the chance that the whole photon gets through. For many photons this chance becomes the share.",
    always: "A photon goes through whole or not at all. Only the chance has parts.",
  },
  {
    id: "average-is-answer", habit: "names", name: "Took the average for an answer",
    thinking: "You worked out what comes out on average over very many tries, and that number is right. From there it is a short step to say that each single one brings just that.",
    why: [
      "A family has 1.8 children on average. No family has 1.8 children. The average can lie at a place where no single answer ever falls.",
      "Light that shakes along a line brings no turning on average. But a photon has only two answers for its turning along the flight, +ħ and −ħ. Half the photons bring the one, half the other, and none brings zero.",
    ],
    fix: "First write down which answers a single measurement can give. Then ask how often each of them comes.",
    always: "List the possible answers first. The average need not be one of them.",
  },
  {
    id: "not-squared", habit: "scaling", name: "Forgot the square",
    thinking: "You found the amplitude, and it already looks like a share, since it lies between 0 and 1. It takes one more step to get the chance, and that step is quickly forgotten.",
    why: [
      "Test it with something that must add up to 1. At 45° the amplitudes to pass and to be stopped are 0.71 and 0.71. Together that is 1.41, and there cannot be a chance of 141 percent. Squared they are ½ and ½, and that fits.",
      "The same holds for a mixture. If a₂ is half as long as a₁, state 2 does not have half the chance of state 1, but a quarter.",
    ],
    fix: "Write \"amplitude\" or \"chance\" beside every number. Between the two always stands a square.",
    always: "An amplitude is not yet a chance. Square it, then check that all chances make 1.",
  },
  {
    id: "spin-angle", habit: "limits", name: "Used the halves of a spin one half",
    thinking: "You remembered that something must be halved, the angle or the portion ħ. For electrons and other things with spin one half that is right, and it took some work to learn. For light it is not so.",
    why: [
      "Ask by how much you must turn a thing until it becomes its opposite. A spin that is up becomes down when it is turned by 180°. Light that shakes up and down becomes light that shakes sideways when it is turned by 90°.",
      "Two crossed filters prove it. At 90° they let nothing through. With the half angle, cos² 45° would be left, half of the light, and you can see with your own eyes that it is dark.",
    ],
    fix: "For light take the whole angle and a whole ħ. For spin one half take half of each.",
    always: "Which turn makes the opposite? 90° for light, 180° for a spin.",
  },
  {
    id: "old-direction", habit: "viewpoint", name: "Measured from the old direction",
    thinking: "It was upright at the start, so you went on counting from there. It seems that a photon or an electron should still know how it began, and that a filter can only take something away.",
    why: [
      "Try it with three pairs of polarizing sunglasses. Two crossed ones are dark. Slip the third one between them at a slant, and light comes through! If the photons still were upright, the last filter would stop every one of them.",
      "A photon that has passed a filter shakes along that filter's line. This is the only thing it knows. So the next angle must be measured from there.",
    ],
    fix: "After each filter write down the new direction of the light. The next angle starts from it.",
    always: "The last filter that it passed says how the light shakes now.",
  },
  {
    id: "wrong-combining", habit: "adding", name: "Combined the numbers the wrong way",
    thinking: "There were two numbers, and you put them together in the way that came first to mind. Whether you add or multiply, and whether you do it with chances or with amplitudes, depends on how the steps belong together.",
    why: [
      "Two gates in a row: half of the people pass the first, and half of those pass the second. A quarter is left. Adding ½ and ½ would let everybody through. So steps in a row multiply.",
      "Two ways to the same end are another matter. If nobody can tell which way it went, the amplitudes add before you square. In the two-slit experiment this makes places where nothing arrives at all, though each way alone would bring something there.",
    ],
    fix: "Ask first: one step after the other, or two ways to the same end? Then ask whether anybody can tell the ways apart.",
    always: "In a row: multiply. Two ways that nobody can tell apart: add amplitudes, then square.",
  },
  {
    id: "added-plainly", habit: "adding", name: "Added where a triangle belongs",
    thinking: "Half the difference and the link both push the levels apart, so you let each give its full share. It feels natural that two pushes add up like two prices.",
    why: [
      "Put it into the equation. For H₁₁ = 9, H₂₂ = 3 and a link of 4, plain adding gives 6 + 3 + 4 = 13. Then (13 − 9)(13 − 3) is 40, but the link squared is only 16. With 11 it fits: 2 × 8 = 16.",
      "The three numbers in front of σx, σy and σz are the parts of an arrow. An arrow with 3 to the side and 4 up is 5 long, and not 7.",
    ],
    fix: "Square half the difference, square the link, add, and take the root. Then add the average.",
    always: "Half the difference and the link: square, add, take the root.",
  },
  {
    id: "half-the-gap", habit: "names", name: "Mixed up a whole and its half",
    thinking: "The average is half of a sum, and the arrow along z is half of a difference. You used a whole one where a half belongs, or the other way around. With so many halves around, this happens to everybody.",
    why: [
      "Build the table again from your numbers and look. With 10 × 1 + 4σz the first corner is 10 + 4 = 14 and the last is 10 − 4 = 6. But 7 and 3 were given. With 5 and 2 it is 7 and 3.",
      "Draw the two energies as marks on a line. The average lies in the middle, and from there it is only half of the way to each mark.",
    ],
    fix: "Mark the middle first. Count everything from there: up to the one, down to the other.",
    always: "Build the table again from your answer and compare.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left one piece out",
    thinking: "You used the piece that stands out, and it is right as far as it goes. Another one was easy to overlook: the second neighbor, the link beside the diagonal, or the half that is lost before you count.",
    why: [
      "Test your way on a case that you know. Two states with a link of 2 lie 2 above and below the middle. In a ring of three each home has two neighbors that feed it. If the second neighbor did not count, the ring would be no better than a pair.",
      "Or take the mesons. A pure K beam loses half of its particles first, and only then is the rest shared between K and anti-K. Leave out one of the two steps, and you count twice as many.",
    ],
    fix: "Draw the states as dots and the links as lines, or the steps one after the other. Then point at each of them once.",
    always: "Make a sketch with all the pieces, and touch each one as you use it.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "The number that you found is true, and you need it on the way. After some work it feels like the end. But the question asks for what comes after it, or for the other part of it.",
    why: [
      "Say in words what you have. The long side of the triangle is not yet a level, because a level is counted from zero and the triangle from the average. The x of the determinant is not a level either: E is E₀ minus x.",
      "A ratio is not a chance. If the chances are as 1 to 0.25, neither 1 nor 0.25 is the answer. Together they make 1.25, and 1 out of 1.25 is 80 percent.",
    ],
    fix: "Name your number, then read the last sentence of the question again.",
    always: "Say in words what your number is before you give it away.",
  },
  {
    id: "wrong-side", habit: "direction", name: "Took the other one of the two",
    thinking: "There are two of everything here: two levels, two states, two signs in front of a root. You worked out the right pair and then picked the other one.",
    why: [
      "A quick test helps. The upper level lies above both numbers on the diagonal, and the lower one lies below both. A link always pushes outward.",
      "For the chances: the upper state leans toward the state that has the higher energy, and the lower state toward the cheaper one. It would be strange if the thing with the least energy sat mostly at the costly place.",
    ],
    fix: "Before you calculate, say which of the two is asked and roughly where it must lie.",
    always: "Upper level: above both. Lower level: below both, and mostly at the cheap state.",
  },
  {
    id: "order-is-free", habit: "everyday", name: "Thought that the order does not matter",
    thinking: "3 × 4 is the same as 4 × 3, and nobody has ever had to think about it. So when two tables give different results in the two orders, it looks like a slip, or like a trick without any meaning.",
    why: [
      "The tables stand for things that are done, and with those the order often matters. Put on your socks and then your shoes. Now do it the other way around.",
      "Or take a book. Turn it a quarter around the upright line and then a quarter around a level line. Start again and do it in the other order. It ends up lying differently. With σx and σy it is just the same: the results differ by a sign.",
    ],
    fix: "Send a simple state such as up through the two machines, step by step, and then once more in the other order.",
    always: "Read from right to left, one machine at a time, and never swap them.",
  },
  {
    id: "must-be-hit", habit: "cause", name: "Looked for something that touched it",
    thinking: "Things do not turn into other things without a cause. So something must have hit the particle, slowed it down or stuck to it. In daily life this is a good rule.",
    why: [
      "The change happens in a perfect vacuum as well, and always at the same pace after the birth of the beam. A chance collision would keep no such time.",
      "You know the pattern from ammonia. Nobody pushes the nitrogen, and yet it goes to the other side. A pure K is not a state of definite energy. It is a mixture of two kinds, and as time goes on the mixture changes by itself.",
    ],
    fix: "Ask whether the thing at the start is a state with a definite energy. If not, it changes without any help.",
    always: "A mixture of two energies changes by itself. Nothing has to touch it.",
  },
  {
    id: "circle-as-line", habit: "picture", name: "Treated a circle like a line",
    thinking: "You thought of the field of the light as an arrow with one direction. For light that shakes along a line that works. In circular light the arrow goes around, and so it seems to fit the filter now and then, or never.",
    why: [
      "The photon is not asked at one moment. What counts is its amplitude for the filter's direction, and for circular light that has the same size, 1/√2, for every direction and at all times.",
      "A straight filter in front of circular light shows it. Turn the filter as you like, and the brightness never changes. With light along a line it goes from bright to dark.",
    ],
    fix: "Split the light into two straight shakings. For a circle they are equally large, whichever two you take.",
    always: "Circular light has no favorite direction. Every straight filter passes one half.",
  },
  {
    id: "ring-for-row", habit: "limits", name: "Used the rule of the ring for a row",
    thinking: "In a ring all homes are alike, and a guess with equal amplitudes gives E₀ − 2A at once. The same guess looks good for a row. But the ends of a row have only one neighbor.",
    why: [
      "Try equal amplitudes in a row of three. For the middle, two neighbors send something in, and for an end only one. The first says E = E₀ − 2A, the other says E = E₀ − A. One state cannot have two energies, so this list does not work.",
      "The homes at the ends need a smaller amplitude. That costs something, so the row does not get as low as the ring.",
    ],
    fix: "Check your list in every line of the law. If the lines disagree, the guess is wrong, and the determinant helps.",
    always: "Put the list into every line. All must give the same E.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned a rule over",
    thinking: "You had the right pieces and put them together the wrong way around: a sign the other way, or above the line what belongs below it. With many letters in one line this happens easily.",
    why: [
      "Put your answer back into the first line of the law and see whether both sides agree. It takes half a minute, and a rule that is turned over cannot pass.",
      "Or try an extreme. If the link is zero, state 1 must stay state 1. If the strangeness before a reaction is zero, all of it together must be zero afterward.",
    ],
    fix: "Try your rule on the simplest case there is before you trust it.",
    always: "Put the answer back into the first line and see if it fits.",
  },
];

/** Little tables with complex numbers, each written as [real part, part with i]. */
type C = readonly [number, number];
type Table = readonly [readonly [C, C], readonly [C, C]];
const by = ([a, b]: C, [c, d]: C): C => [a * c - b * d, a * d + b * c], plusC = (p: C, q: C): C => [p[0] + q[0], p[1] + q[1]];
const ONE: Table = [[[1, 0], [0, 0]], [[0, 0], [1, 0]]], SX: Table = [[[0, 0], [1, 0]], [[1, 0], [0, 0]]], SY: Table = [[[0, 0], [0, -1]], [[0, 1], [0, 0]]], SZ: Table = [[[1, 0], [0, 0]], [[0, 0], [-1, 0]]];
/** Two machines in a row: first `b`, then `a`. */
const after = (a: Table, b: Table): Table => [0, 1].map((i) => [0, 1].map((j) => plusC(by(a[i][0], b[0][j]), by(a[i][1], b[1][j])))) as unknown as Table;
/** How much of one of the four little tables is in H: multiply, add the diagonal, take half. No average or difference is formed. */
const share = (H: Table, s: Table) => { const t = after(s, H); return (t[0][0][0] + t[1][1][0]) / 2; };
/** The table with the numbers a, d on the diagonal and the link p + q i in the upper right corner. */
const table = (a: number, d: number, p: number, q = 0): Table => [[[a, 0], [p, q]], [[p, -q], [d, 0]]];

/** The lowest or the highest average energy of any mixture of two linked states, and the chance for state 1 there. Found by trying mixtures. */
const tryMixtures = (first: number, second: number, link: number, up: boolean) => {
  let energy = first, chance = 1;
  for (let i = 1; i < 6000; i++) {
    const c = Math.cos((Math.PI * i) / 6000), s = Math.sin((Math.PI * i) / 6000), e = first * c * c + second * s * s + 2 * link * c * s;
    if (up ? e > energy : e < energy) { energy = e; chance = c * c; }
  }
  return { energy, chance };
};
/** The lowest level of a table of any size: send a list through the machine again and again, and only the lowest state survives. */
const lowest = (H: number[][]) => {
  const n = H.length, top = Math.max(...H.map((row, i) => row.reduce((sum, h, j) => sum + (i === j ? h : Math.abs(h)), 0)));
  let list = Array.from({ length: n }, (_, i) => 1 + 0.137 * i), level = 0;
  for (let k = 0; k < 500; k++) {
    const out = list.map((a, i) => top * a - H[i].reduce((sum, h, j) => sum + h * list[j], 0)), size = Math.hypot(...out);
    level = top - size / Math.hypot(...list);
    list = out.map((a) => a / size);
  }
  return level;
};
const highest = (H: number[][]) => -lowest(H.map((row) => row.map((h) => -h)));
/** A table with E on the diagonal and the link between the pairs that are given. */
const linked = (n: number, E: number, link: number, pairs: (readonly [number, number])[]) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? E : pairs.some(([a, b]) => (a === i && b === j) || (a === j && b === i)) ? link : 0)));
const ringPairs = (n: number) => Array.from({ length: n }, (_, i) => [i, (i + 1) % n] as const), rowPairs = (n: number) => ringPairs(n).slice(0, n - 1);

const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15]] as const;
const minus = (x: number) => (x < 0 ? `(${num(x, 4)})` : num(x, 4));
const units = (x: number) => `${num(x)} unit${Math.abs(x) === 1 ? "" : "s"}`;

/** "5 × 1 + 2σx − σy": how a table is written with the four little ones. */
const recipe = (parts: readonly [number, number, number, number]) => {
  const names = [" × 1", "σx", "σy", "σz"], used = parts.map((c, i) => [c, names[i]] as const).filter(([c]) => c !== 0);
  return used.map(([c, name], i) => `${i ? (c < 0 ? " − " : " + ") : c < 0 ? "−" : ""}${Math.abs(c) === 1 && name !== " × 1" ? "" : num(Math.abs(c))}${name}`).join("");
};
/** A link such as 3 − 2i. */
const complex = (p: number, q: number) => (q === 0 ? num(p) : `${p === 0 ? "" : `${num(p)} `}${p === 0 ? (q < 0 ? "−" : "") : q < 0 ? "− " : "+ "}${Math.abs(q) === 1 ? "" : num(Math.abs(q))}i`);
const SYSTEMS = ["Some two-state system", "An atom with two states", "A molecule that flips from side to side", "An electron in two linked boxes", "A bit of a quantum computer", "A spin in some field"] as const;
/** Arrows with three parts in whole numbers and a whole length. */
const ARROWS = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 5, 14, 15], [2, 10, 11, 15]] as const;

const littleTables: Idea = {
  id: "little-tables", name: "Building a table from four little ones",
  spot: "Four numbers H₁₁, H₁₂, H₂₁ and H₂₂ are to be written with 1, σx, σy and σz, or the other way around. Or somebody asks which arrow stands behind a table.",
  teach: [
    "Two children sit on a seesaw, one 70 cm above the ground and the other 30. You can say it in another way: the middle is at 50 cm, and the seesaw is tipped by 20. Up 20 on the one side, down 20 on the other. Same facts, but now \"where is the middle\" and \"how much is it tipped\" are separate numbers.",
    "The diagonal of the table works like this. The little table 1 has 1 and 1 on the diagonal: it lifts both sides alike, so its number is the middle. σz has 1 and −1: it tips, so its number is how far each side is from the middle, half of the difference.",
    "The links are the other half of the job. σx has a plain 1 in both corners, so it takes the ordinary part of the link. σy has −i in the upper right corner and i in the lower left, so it takes the part with i. In the upper right corner stands (number of σx) − i × (number of σy).",
    "Why bother? Because the number of 1 only shifts everything and does nothing else. The other three are the parts of an arrow, and the whole behavior of the system is that arrow. All two-state systems with the same arrow do the same thing.",
  ],
  see: {
    demo: { plot: "ammoniafield" },
    guess: "For ammonia in a field, H = E₀ × 1 + με σz − A σx. The number of σx is fixed, and the number of σz grows with the field. At which field are the two equally large? There the arrow leans by 45°, and the gap is √2 times the gap without a field. Look for a gap of 24 × 1.41 = 34 GHz.",
    saw: "It is at about 1.6 million volts per meter. To the left of it σx rules, and the levels are nearly those of the free molecule. To the right σz rules, and the curves follow the straight lines of a nitrogen that is stuck on one side.",
  },
  plan: [
    "Number of 1: the average of H₁₁ and H₂₂.",
    "Number of σz: half of H₁₁ − H₂₂, in this order.",
    "Look at H₁₂, the upper right corner. Its ordinary part belongs to σx.",
    "The number in front of its i belongs to σy, with the sign turned around.",
    "Build the table again from your four numbers and compare.",
  ],
  say: {
    ask: "Why are four little tables enough for every two-state system there is?",
    points: ["The two numbers on the diagonal are ordinary numbers, so that makes two", "One link has an ordinary part and a part with i, two more", "The other link is the conjugate, so it brings nothing new", "Four numbers need four tables, and three of them are the parts of an arrow"],
    model: "A table has two ordinary numbers on its diagonal. One link has an ordinary part and a part with i, and the other link is just its conjugate. That makes four numbers in all, and I have four little tables to carry them. One of them only shifts the energy. The other three are the parts of an arrow, so every two-state system is a spin in some field.",
  },
  step: "Three little tables",
  before: { lesson: "two-states", what: "the table of a spin in a field that points in any direction" },
  make: (r, level): Made | null => {
    const system = r.pick(SYSTEMS), c0 = r.int(-6, 14), cz = r.not(-7, 7, [0]), cx = r.not(-7, 7, [0]), a = c0 + cz, d = c0 - cz;
    if (level === 1) {
      if (c0 === 0 || a === 0 || d === 0) return null;
      if (r.chance(0.6)) {
        const z = r.chance(0.6), value = z ? cz : c0;
        return {
          question: `${system} has H₁₁ = ${num(a)} and H₂₂ = ${num(d)}, and both links are ${num(cx)}. When you build this table from 1, σx, σy and σz, which number stands in front of ${z ? "σz" : "the table 1"}?`,
          right: { text: num(value), value, why: z ? `Half of the difference: (${num(a)} − ${minus(d)}) / 2 = ${num(cz)}. On the diagonal σz has 1 and −1.` : `The average: (${num(a)} + ${minus(d)}) / 2 = ${num(c0)}. The table 1 lifts both alike.` },
          wrong: [
            { text: num(2 * value), value: 2 * value, why: z ? "That is the whole difference. σz lifts the one side and lowers the other, so half is enough for each." : "That is the sum. The table 1 gives its number to both sides, so it is the average.", mistake: "half-the-gap", work: [z ? `${num(a)} − ${minus(d)} = ${num(2 * cz)}` : `${num(a)} + ${minus(d)} = ${num(2 * c0)}`] },
            { text: num(z ? c0 : cz), value: z ? c0 : cz, why: z ? "That is the average. It belongs to the table 1, which has the same sign on both sides." : "That is half the difference. It belongs to σz, which has opposite signs.", mistake: "wrong-side", work: [z ? `(${num(a)} + ${minus(d)}) / 2 = ${num(c0)}` : `(${num(a)} − ${minus(d)}) / 2 = ${num(cz)}`] },
            { text: num(z ? -cz : a), value: z ? -cz : a, why: z ? "You took the difference the other way around. In σz the plus stands at the first place." : "That is H₁₁ itself. σz also has a number there, so 1 must not carry all of it.", mistake: z ? "upside-down" : "one-part-only", work: [z ? `(${num(d)} − ${minus(a)}) / 2 = ${num(-cz)}` : `H₁₁ = ${num(a)}`] },
          ],
          solution: ["On the diagonal only 1 and σz have numbers. 1 has the same sign at both places, σz has opposite signs.", `So 1 carries the average, ${num(c0)}, and σz carries half the difference, ${num(cz)}.`, `Check: ${num(c0)} + ${minus(cz)} = ${num(a)} and ${num(c0)} − ${minus(cz)} = ${num(d)}.`],
          sense: "The links are not needed here. They belong to σx and σy.",
          proof: () => share(table(a, d, cx), z ? SZ : ONE),
        };
      }
      const last = r.chance(0.6), value = last ? d : a, other = last ? a : d;
      return {
        question: `${system} has the Hamiltonian H = ${recipe([c0, cx, 0, cz])}. What is ${last ? "H₂₂" : "H₁₁"}?`,
        right: { text: num(value), value, why: `At this place the table 1 has 1 and σz has ${last ? "−1" : "1"}, and σx has 0. So it is ${num(c0)} ${last ? "−" : "+"} ${minus(cz)} = ${num(value)}.` },
        wrong: [
          { text: num(other), value: other, why: `That is ${last ? "H₁₁" : "H₂₂"}. σz has 1 at the first place of the diagonal and −1 at the last.`, mistake: "wrong-side", work: [`${num(c0)} ${last ? "+" : "−"} ${minus(cz)} = ${num(other)}`] },
          { text: num(c0), value: c0, why: "You left out σz. It also has a number on the diagonal.", mistake: "one-part-only", work: [`Only the ${num(c0)} of the table 1`] },
          { text: num(value + cx), value: value + cx, why: "You added the number of σx as well. But σx has zeros on the diagonal. It only makes links.", mistake: "added-plainly", work: [`${num(value)} + ${minus(cx)} = ${num(value + cx)}`] },
        ],
        solution: [`${last ? "H₂₂ stands in the last corner of the table. There 1 has a 1 and σz has a −1." : "H₁₁ stands in the first corner of the table. There 1 has a 1 and σz has a 1."}`, `σx has a 0 there, so its ${num(cx)} does not count.`, `${num(c0)} ${last ? "−" : "+"} ${minus(cz)} = ${num(value)}.`],
        sense: `The two numbers on the diagonal lie evenly on both sides of ${num(c0)}.`,
        proof: () => { const e = last ? 1 : 0; return c0 * ONE[e][e][0] + cx * SX[e][e][0] + cz * SZ[e][e][0]; },
      };
    }
    if (level === 2) {
      const cy = r.not(-6, 6, [0]), x = r.chance(0.8) ? cx : 0;
      if (Math.abs(x) === Math.abs(cy)) return null;
      const right = [c0, x, cy, cz] as const, build = (c: readonly number[]) => [ONE, SX, SY, SZ].reduce((sum, t, k) => sum.map((row, i) => row.map((e, j) => plusC(e, by([c[k], 0], t[i][j])))) as unknown as Table, table(0, 0, 0));
      const options = [right, [2 * c0, x, cy, 2 * cz], [c0, x, -cy, cz], [c0, cy, x, cz]] as const, given = table(a, d, x, -cy);
      return {
        question: `${system} has H₁₁ = ${num(a)}, H₂₂ = ${num(d)}, H₁₂ = ${complex(x, -cy)} and H₂₁ = ${complex(x, cy)}. How is this table built from the little ones?`,
        right: { text: recipe(right), value: recipe(right), why: `The average is ${num(c0)} and half the difference is ${num(cz)}. In the upper right corner σx has 1 and σy has −i, so ${complex(x, -cy)} means ${x ? `${num(x)} of σx and ` : ""}${num(cy)} of σy.` },
        wrong: [
          { text: recipe(options[1]), value: recipe(options[1]), why: `You used the sum and the whole difference. Build it again: ${num(2 * c0)} + ${minus(2 * cz)} is not ${num(a)}.`, mistake: "half-the-gap", work: [`${num(a)} + ${minus(d)} = ${num(2 * c0)}`, `${num(a)} − ${minus(d)} = ${num(2 * cz)}`] },
          { text: recipe(options[2]), value: recipe(options[2]), why: "The sign of σy is turned around. Its upper right corner holds −i, not i.", mistake: "upside-down", work: [`H₁₂ has ${complex(0, -cy)} in it, so ${recipe([0, 0, -cy, 0])}`] },
          { text: recipe(options[3]), value: recipe(options[3]), why: "You exchanged the two links. σx has plain numbers in its corners, and σy is the one with the i.", mistake: "wrong-side", work: ["The part with i went to σx."] },
        ],
        solution: [
          `The diagonal belongs to 1 and σz: the average is ${num(c0)}, and half the difference is ${num(cz)}.`,
          "The upper right corner belongs to σx and σy. σx has 1 there, and σy has −i.",
          `H₁₂ = ${complex(x, -cy)}, so σx gets ${num(x)}, and σy gets ${num(cy)}, because ${num(cy)} × (−i) = ${complex(0, -cy)}.`,
          `Together: ${recipe(right)}. Check the lower left corner: ${complex(x, cy)}, the conjugate, as it must be.`,
        ],
        sense: "Four real numbers in the table, four real numbers in front of the little tables. Nothing is lost and nothing is left over.",
        proof: () => { const fits = options.find((o) => build(o).every((row, i) => row.every((e, j) => e[0] === given[i][j][0] && e[1] === given[i][j][1]))); return fits ? recipe(fits) : "none"; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [x, y, z] = [r.not(-9, 9, [0]), r.chance(0.6) ? r.not(-9, 9, [0]) : 0, r.not(-9, 9, [0])], value = x * x + y * y + z * z, plain = Math.abs(x) + Math.abs(y) + Math.abs(z), H = table(z, -z, x, -y);
      return {
        question: `${system} has H = ${recipe([0, x, y, z])}. You send a state through this machine twice in a row. Out comes the same state, multiplied by one number. Which one?`,
        right: { value, why: `Each σ squared is 1, and the mixed terms cancel. What is left is ${[x, y, z].filter(Boolean).map((q) => `${Math.abs(q)}²`).join(" + ")} = ${value}.` },
        wrong: [
          { value: plain * plain, why: "You added the three numbers and then squared. But the mixed terms, such as σxσz + σzσx, cancel each other.", mistake: "added-plainly", work: [`(${[x, y, z].filter(Boolean).map(Math.abs).join(" + ")})² = ${num(plain * plain)}`] },
          { value: Math.sqrt(value), why: "That is the size of the two energies. Twice through the machine multiplies by it twice.", mistake: "stopped-early", work: [`√${value} = ${num(Math.sqrt(value))}`] },
          { value: plain, why: "You added the numbers without squaring. Send a state through and see: the σx part turns up into down, and only the second time does it come back.", mistake: "added-plainly", work: [`${[x, y, z].filter(Boolean).map(Math.abs).join(" + ")} = ${plain}`] },
        ],
        typed: { unit: "", hint: "Multiply H by itself, term by term. What is the square of σx? And what do σxσz and σzσx make together?" },
        solution: ["Twice through the machine means H². Multiply out term by term.", "Each little table squared changes nothing: σx² = σy² = σz² = 1.", "The mixed terms come in pairs with opposite signs, such as σxσz and σzσx, so they cancel.", `${[x, y, z].filter(Boolean).map((q) => `${q < 0 ? `(${num(q)})` : q}²`).join(" + ")} = ${value}.`],
        sense: `A state with a definite energy is multiplied by E each time. So E² = ${value}, and the energies are ±${num(Math.sqrt(value))}.`,
        proof: () => after(H, H)[0][0][0],
      };
    }
    if (kind === 1) {
      const [p, q, s, L] = r.pick(ARROWS), [x, y, z] = r.shuffle([p, q, s]).map((n) => n * r.sign()), mid = r.int(2, 25), up = r.chance(0.5) || L > mid - 2, value = up ? mid + L : mid - L, plain = Math.abs(x) + Math.abs(y) + Math.abs(z);
      return {
        question: `${system} has H = ${recipe([mid, x, y, z])}, in some unit of energy. What is its ${up ? "upper" : "lower"} level?`,
        right: { value, why: `The three numbers of the σ tables are an arrow of length √(${Math.abs(x)}² + ${Math.abs(y)}² + ${Math.abs(z)}²) = ${L}. The levels are ${mid} + ${L} and ${mid} − ${L}.` },
        wrong: [
          { value: up ? mid + plain : mid - plain, why: "You added the three numbers plainly. They are the parts of an arrow, so their squares add.", mistake: "added-plainly", work: [`${Math.abs(x)} + ${Math.abs(y)} + ${Math.abs(z)} = ${plain}`, `${mid} ${up ? "+" : "−"} ${plain} = ${num(up ? mid + plain : mid - plain)}`] },
          { value: L, why: `That is the length of the arrow. The ${mid} in front of the table 1 shifts both levels up.`, mistake: "stopped-early", work: [`√(${x * x} + ${y * y} + ${z * z}) = ${L}`] },
          { value: up ? mid - L : mid + L, why: `That is the ${up ? "lower" : "upper"} level.`, mistake: "wrong-side", work: [`${mid} ${up ? "−" : "+"} ${L} = ${num(up ? mid - L : mid + L)}`] },
          { value: up ? mid + Math.abs(z) : mid - Math.abs(z), why: "You used σz alone. The links from σx and σy push the levels farther apart.", mistake: "one-part-only", work: [`${mid} ${up ? "+" : "−"} ${Math.abs(z)} = ${num(up ? mid + Math.abs(z) : mid - Math.abs(z))}`] },
        ],
        typed: { unit: "units", hint: "The table 1 only shifts. The other three numbers are the parts of an arrow. How long is it?" },
        solution: [`Leave the ${mid} aside. The rest squared is ${x * x} + ${y * y} + ${z * z} = ${L * L}, because every σ squared is 1 and the mixed terms cancel.`, `So the rest alone would have the energies +${L} and −${L}.`, `The ${mid} × 1 lifts both by ${mid}: the levels are ${mid + L} and ${num(mid - L)}.`, `The ${up ? "upper" : "lower"} one is ${value}.`],
        sense: `Both together make ${2 * mid}, and that is also H₁₁ + H₂₂.`,
        proof: () => { const f = (E: number) => (E - mid - z) * (E - mid + z) - (x * x + y * y); return up ? solve(f, mid + Math.abs(z), 500) : solve(f, -500, mid - Math.abs(z)); },
      };
    }
    const [A, B] = [r.int(1, 12), r.int(1, 12)], angle = (Math.atan2(A, B) * 180) / Math.PI, mid = r.int(0, 20);
    if (A === B) return null;
    return {
      question: `${system} has H₁₁ = ${num(mid + B)}, H₂₂ = ${num(mid - B)}, and both links are ${A}. Behind this table stands an arrow, with the number of σx as its part to the side and the number of σz as its part up. By how many degrees does it lean from the vertical?`,
      right: { value: angle, why: `σz has half the difference, ${B}, and σx has ${A}. So the tangent of the angle is ${A}/${B}, and the angle is ${num(angle)}°.` },
      wrong: [
        { value: (Math.atan2(A, 2 * B) * 180) / Math.PI, why: `You used the whole difference ${2 * B} for the part up. σz carries only half of it.`, mistake: "half-the-gap", work: [`tangent = ${A}/${2 * B}`, `angle = ${num((Math.atan2(A, 2 * B) * 180) / Math.PI)}°`] },
        { value: 90 - angle, why: "That is the angle from the horizontal. From the vertical, the part to the side stands above the line.", mistake: "upside-down", work: [`tangent = ${B}/${A}`, `angle = ${num(90 - angle)}°`] },
        { value: (Math.atan2(A, mid + B) * 180) / Math.PI, why: `You used H₁₁ itself. The average ${num(mid)} only shifts the energy and is no part of the arrow.`, mistake: "one-part-only", work: [`tangent = ${A}/${num(mid + B)}`, `angle = ${num((Math.atan2(A, mid + B) * 180) / Math.PI)}°`] },
      ],
      typed: { unit: "°", hint: "Which number belongs to σz? Then draw the arrow: so much up, so much to the side." },
      solution: [`Take the table apart. The average is ${num(mid)}, half the difference is ${B}, and the links give ${A} to σx.`, `The average only shifts the energy. The arrow has ${B} up and ${A} to the side.`, `The tangent of its angle from the vertical is ${A}/${B} = ${num(A / B)}, so the angle is ${num(angle)}°.`],
      sense: `The link is ${A > B ? "larger" : "smaller"} than half the difference, so the arrow lies ${A > B ? "closer to the side than to up" : "closer to up than to the side"}.`,
      // Another way: the state of highest energy points along the arrow, and its chance for state 1 is cos² of half the angle.
      proof: () => (2 * Math.acos(Math.sqrt(tryMixtures(mid + B, mid - B, A, true).chance)) * 180) / Math.PI,
    };
  },
};

/** What each machine turns up and down into, and the same with the wrong sign. */
const DOES = { σx: { up: "down", down: "up" }, σy: { up: "i times down", down: "−i times up" }, σz: { up: "up", down: "minus down" } } as const;
const TURNED = { up: "minus up", down: "minus down", "i times down": "−i times down", "−i times up": "i times up", "minus down": "down" } as const;

const turns = (m: keyof typeof DOES, s: "up" | "down") => (DOES[m][s] === s ? `${m} leaves ${s} as it is` : `${m} turns ${s} into ${DOES[m][s]}`);

const orderMatters: Idea = {
  id: "order-matters", name: "Tables that do something", concept: true,
  spot: "The σ tables are used as machines, one after another. You are asked what comes out, whether the order matters, or what a spin can have a sure answer to.",
  teach: [
    "Write your name on a card. Now do two things with it: turn it over, and stamp a mark on the side that is on top. Turn first and stamp then, or stamp first and turn then. You end up with two different cards. It is not that you made a mistake. The two actions get in each other's way.",
    "The little tables are actions of this kind. σx exchanges up and down. σz leaves up alone and puts a minus on down. Start with up. First σx, then σz: up becomes down, and down becomes minus down. Now first σz, then σx: up stays up, and then it becomes down. The results are minus down and down. They differ by a sign.",
    "Why should anybody care about a sign? Because it says something about real spins. If a state had a sure answer for x and a sure answer for z, both machines would only multiply it by a number. Numbers can be exchanged freely, so for that state the order could not matter. But it matters for every state: the two results are always opposite. So no such state exists. A spin that is sure along z is an even gamble along x.",
    "One machine never disturbs itself. Send a state through σx twice, and it is back where it began. That is why each σ squared is 1, and why every measurement of a spin gives one of only two values, +1 or −1, along any direction.",
  ],
  see: {
    demo: { plot: "spinhalf" },
    guess: "An electron has just come out as up, so it has a sure answer along the vertical. The second magnet lies sideways, at 90°. How sure is its answer there? Read it off. Then look for an angle, other than 0° and 180°, at which the answer is sure.",
    saw: "At 90° it is 50%, as unsure as can be. And there is no other angle with a sure answer: the curve touches 1 only at 0° and 360°, and 0 only at 180°. A spin is sure along one line and no other.",
  },
  plan: [
    "Read a product from right to left. The machine on the right acts first.",
    "Follow up through both machines, one at a time. Do the same with down if it is needed.",
    "Do it once more in the other order and compare.",
    "Same result: both can be sure at once. Different: they cannot.",
  ],
  say: {
    ask: "What does it mean for a real electron that σxσz is not the same as σzσx?",
    points: ["The tables stand for asking the spin along x and along z", "If a state had sure answers for both, the order could not matter", "The order does matter, so there is no such state", "A sure answer along z means an even chance along x"],
    model: "The two tables belong to two questions, up or down along x, and up or down along z. If an electron had a sure answer to both, each table would only multiply its state by a number, and numbers can be exchanged. But the results differ in the two orders. So no state has both answers. If I know the spin along z, the answer along x is a coin toss.",
  },
  step: "Tables that do something",
  before: { lesson: "spin-half", what: "what happens when a spin is measured along one line and then along another" },
  make: fromCases({
    1: [
      (r) => {
        const m = r.pick(["σx", "σy", "σz"] as const), s = r.pick(["up", "down"] as const), out = DOES[m][s], flipped = m === "σz" ? (s === "up" ? "down" : "up") : s, turned = TURNED[out];
        return {
          question: `The table ${m} has the first row ${m === "σx" ? "0, 1" : m === "σy" ? "0, −i" : "1, 0"} and the second row ${m === "σx" ? "1, 0" : m === "σy" ? "i, 0" : "0, −1"}. You send ${s} into it. What comes out?`,
          right: [out, `${s === "up" ? "Up belongs to the first column" : "Down belongs to the second column"}: its upper number says how much up comes out, and its lower number how much down.`],
          wrong: [[flipped, m === "σz" ? "σz never exchanges the two. Its numbers stand on the diagonal, so what goes in as one comes out as the same one." : "Nothing on the diagonal, so nothing stays where it was. This table exchanges up and down.", "wrong-side"], [turned, "The state is right, but not the number in front. Read it off the column once more.", "upside-down"]],
          solution: [`${s === "up" ? "Up is the first state, so look at the first number of each row" : "Down is the second state, so look at the second number of each row"}.`, `They are ${{ σx: { up: "0 and 1", down: "1 and 0" }, σy: { up: "0 and i", down: "−i and 0" }, σz: { up: "1 and 0", down: "0 and −1" } }[m][s]}: first the share of up, then the share of down.`, `So ${s} becomes ${out}.`],
          sense: "The chance is the same with a sign or an i in front. It matters only when amplitudes are added later.",
          because: `Send the result through ${m} once more, and you get ${s} back, as you must, since each σ squared is 1.`,
        };
      },
      (r) => {
        const m = r.pick(["σx", "σy", "σz"]), s = r.pick(["up", "down", "a spin that leans to the side"]), n = r.pick([2, 4, 6]);
        return {
          question: `You send ${s} through the machine ${m} ${n === 2 ? "twice" : `${n} times`} in a row. What comes out?`,
          right: ["The same state as at the start", `Twice through any σ changes nothing: its square is 1.${n > 2 ? ` And ${n} times is ${n / 2} such pairs.` : ""}`],
          wrong: [["The opposite spin", "Once through σx or σy exchanges up and down, but the second time exchanges them back.", "stopped-early"], ["Nothing, because the passes cancel", "They undo each other, and that leaves the state itself. It does not disappear.", "one-part-only"]],
          solution: [`Follow up through ${m} twice. ${m === "σx" ? "Up becomes down, and down becomes up." : m === "σy" ? "Up becomes i times down. Then down becomes −i times up, and i × (−i) = 1." : "Up stays up both times. Down gets a minus twice, and that is a plus."}`, "Down comes back in the same way, and so does every mixture of the two.", n > 2 ? `After every second pass it is back, so also after ${n}.` : "So the state is just what it was."],
          sense: "That is why a σ can only have the values +1 and −1. Their squares are 1.",
          because: "A state with a sure answer is only multiplied by +1 or −1 each time. Twice makes +1 in both cases, and every state is a mixture of these two.",
        };
      },
      (r) => {
        const [what, first, second] = r.pick([["Take a closed book. You turn it a quarter around an upright line and a quarter around a level line", "turning around the upright line", "turning around the level line"], ["You put on socks and shoes", "the socks", "the shoes"], ["You crack an egg and boil it", "cracking", "boiling"], ["You stamp a card on its top side and turn it over", "stamping", "turning"]] as const);
        return {
          question: `${what}. Does it matter whether ${first} comes before or after ${second}?`,
          right: ["Yes, and many things that you do to something have this property", "The second action meets a thing that the first one has already changed."],
          wrong: [["No, the same two things are done in both cases", "The same two actions, that is true. But each one works on what the other has left behind.", "order-is-free"], ["It matters here, but numbers and tables can always be exchanged", "Numbers can. Tables stand for actions, and with those the order can matter just as it does here.", "order-is-free"]],
          solution: ["Do it once in your mind, step by step, and look at the end.", "Start again and do it in the other order.", "The ends differ. So these two actions cannot be exchanged."],
          sense: "The tables σx, σy and σz are actions on a spin, and any two different ones behave like this.",
          because: "If the order never mattered, you could undo two actions in any order too. But shoes must come off before socks.",
        };
      },
      (r) => {
        const [a, b] = r.pick([["z", "x"], ["x", "z"], ["z", "y"], ["x", "y"], ["y", "z"]] as const), s = r.pick(["+1", "−1"]);
        return {
          question: `An electron has just been measured along ${a}, with the answer ${s}. What do you know about its spin along ${b}?`,
          right: ["Nothing: +1 and −1 are equally likely", `A state with a sure answer along ${a} is an equal mixture of the two answers along ${b}.`],
          wrong: [["It is zero, because the spin points along the other line", "Zero is only the average. Each single electron answers +1 or −1.", "average-is-answer"], [`It is ${s} too, because it is the same spin`, "The answer belongs to one line only. Turn the magnet by 90°, and the electron has to choose anew.", "one-part-only"]],
          solution: [`Along ${a} the answer is sure, so the state is one of the two states of σ${a}.`, `The machines σ${a} and σ${b} give different results in the two orders, so no state is sure for both.`, "At a right angle the chance is cos² 45° = ½ for each answer."],
          sense: "If you measure it, you get an answer. But then the old one is gone.",
          because: "Nothing in this state prefers one end of the new line to the other, since both stand at the same angle to the old direction.",
        };
      },
    ],
    2: [
      (r) => {
        const pairs = [["σx", "σz", "minus down", "down"], ["σz", "σx", "down", "minus down"], ["σy", "σx", "i times up", "−i times up"], ["σx", "σy", "−i times up", "i times up"], ["σy", "σz", "−i times down", "i times down"], ["σz", "σy", "i times down", "−i times down"]] as const;
        const [first, then, end, other] = r.pick(pairs), mid = DOES[first].up;
        return {
          question: `Up goes through ${first} first and then through ${then}. What comes out? (${turns(first, "up")}. ${turns(then, mid === "up" ? "up" : "down")}.)`,
          right: [end, `${turns(first, "up")}. Then ${then} works on that, and the result is ${end}.`],
          wrong: [[other, `That comes out in the other order, first ${then} and then ${first}. The two results differ by a sign.`, "order-is-free"], ["up", "That would be so if you sent it through the same machine twice. Two different ones do not undo each other.", "one-part-only"]],
          solution: [`First step: ${turns(first, "up")}.`, `Second step: ${turns(then, mid === "up" ? "up" : "down")}.${mid.startsWith("i") ? " The i in front comes along and is multiplied." : ""}`, `So the result is ${end}. In the other order it would be ${other}.`],
          sense: `In symbols this is ${then}${first} on up. The machine on the right acts first.`,
          because: `Send the result back through ${then} and then through ${first}, and you are at up again. With the other sign you would end at minus up.`,
        };
      },
      (r) => {
        const [a, b, sure] = r.pick([["σx", "σz", false], ["σy", "σz", false], ["σx", "σy", false], ["σz", "5σz", true], ["σx", "1 + σx", true], ["σy", "the table 1", true], ["σz", "3 × 1 − 2σz", true]] as const);
        return {
          question: `Can a state have a sure answer for ${a} and at the same time for ${b}?`,
          right: [sure ? "Yes, because the order of these two makes no difference" : "No, because the order of these two makes a difference", sure ? `The second is built from 1 and ${a} alone, and these never get in each other's way.` : "A state with both answers would only be multiplied by numbers, and then the order could not matter."],
          wrong: [[sure ? "No, because two different tables never have sure answers together" : "Yes, if you measure carefully enough", sure ? `Different they are. But the second one only stretches and shifts ${a}, so a sure answer for one is a sure answer for the other.` : "Care does not help. There is no such state, so nobody can prepare it or find it.", sure ? "one-part-only" : "order-is-free"], [sure ? "Yes, because with tables the order never matters" : "Yes, but only as an average", sure ? "Try σx and σz, and it does matter. It works here only because the two are made of the same stuff." : "Averages exist for every state. The question asks for answers that are sure each time.", sure ? "order-is-free" : "average-is-answer"]],
          solution: ["A sure answer means that the machine only multiplies the state by a number.", "If two machines both do that to a state, their order cannot matter for it, for numbers can be exchanged.", sure ? `Here ${a} and ${b} can be exchanged always. Every state with a sure answer for ${a} has one for ${b}.` : `But ${a}${b} and ${b}${a} are opposite to each other for every state. So no state is sure for both.`],
          sense: sure ? "Things that go together like this can be measured one after the other without any harm." : "It is the same with place and momentum of a particle.",
          because: sure ? "Try it with an example: a state that is only multiplied by +1 or −1 in the first machine is only multiplied by a number in the second." : "If a state were only multiplied by numbers, both orders would give the same. But they differ by a minus, so it would have to be equal to minus itself, and only zero is.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), [x, y] = r.pick([["Bx By", "σxσy and σyσx"], ["By Bz", "σyσz and σzσy"], ["Bz Bx", "σzσx and σxσz"]] as const);
        return {
          question: `${who} multiplies out (σx Bx + σy By + σz Bz)² and finds the mixed product ${x} twice, once with each of ${y}. What becomes of the two?`,
          right: ["They cancel, because the two orders have opposite signs", "One is i times the third table, and the other is −i times the same table."],
          wrong: [[`They add up to 2 ${x}, as with ordinary numbers`, "With numbers that is right. Here the two orders are not equal but opposite.", "order-is-free"], ["They stay, but they are too small to matter", "They are as large as the squares. They vanish because they cancel exactly.", "one-part-only"]],
          solution: ["Multiply out and keep the order of the tables.", `The two mixed terms carry ${y}.`, "These two are opposite: the one is i times the third table, the other −i times it. Their sum is zero.", "So only Bx² + By² + Bz² is left, the square of the length of the field."],
          sense: "That is why the energies depend only on the length of the field and not on its direction.",
          because: "If the mixed terms stayed, turning the field would change the energies. But no direction in space is special.",
        };
      },
      (r) => {
        const dir = r.pick(["leans by 30° from up", "points sideways", "leans by 77° from up", "leans by 120° from up", "leans by 45° from up"]);
        return {
          question: `Take an arrow n of length 1 that ${dir}. The table σ·n is the spin along this line. Its square is 1. Which answers can a measurement along this line give?`,
          right: ["Only +1 and −1", "A state with a sure answer s is multiplied by s each time. Twice gives s², and that must be 1."],
          wrong: [["Any number between −1 and +1, depending on the spin", "That is the average over many electrons. A single one always gives one of the two ends.", "average-is-answer"], ["Only the part of the arrow that points up, and minus that part", "For a spin that is up, this part is the average along the line. But a single electron never answers with it.", "average-is-answer"]],
          solution: ["Let s be a sure answer. Then the machine multiplies the state by s.", "Send it through twice, and it is multiplied by s². But the square of the table is 1, so s² = 1.", "That leaves +1 and −1, for this line as for any other."],
          sense: "Stern and Gerlach saw just this: two spots, however they turned the magnet.",
          because: "Turn the whole laboratory until n points up. Then the table is σz, and everybody knows its two answers.",
        };
      },
    ],
    3: [
      (r) => {
        const n = r.pick([200, 400, 800, 1000, 2000]), axis = r.pick(["x", "y"]);
        return {
          question: `${num(n)} electrons are all up. A first magnet measures them sideways along ${axis}, and you keep only those with the answer +1. Then a second magnet measures the kept ones along the vertical again. How many of them are up?`,
          right: [`About ${num(n / 4)}`, `Half of them, ${num(n / 2)}, give +1 at the side. Those have lost their old answer, and only half of them are up again.`],
          wrong: [[`About ${num(n / 2)}, because all that are left were up at the start`, "They were up, but the measurement to the side has wiped that out. Their new state is an even gamble along the vertical.", "old-direction"], [`About ${num(n)}, because a measurement only reads what is there`, "Half were thrown away at the first magnet. And for the others the first magnet did more than read: it made a new state.", "one-part-only"]],
          solution: [`At the first magnet each answer has the chance ½, so ${num(n / 2)} are kept.`, `They are now in a state with a sure answer to the side. σ${axis} and σz cannot both be sure, so the old answer is gone.`, `Along the vertical it is ½ again: ${num(n / 4)} up and ${num(n / 4)} down.`],
          sense: "Some of the kept electrons are now down, though not one was down at the start. The third filter in the light does the same.",
          because: "If they still were up, you would know both answers of each electron, and the tables say that there is no such state.",
        };
      },
      (r) => {
        const [a, b, c] = r.pick([["σx", "σy", "σz"], ["σy", "σz", "σx"], ["σz", "σx", "σy"]] as const), k = r.pick([2, 3]);
        return {
          question: `You know that ${a}${b} = i${c}. What is ${b}${a}${k === 3 ? `, and what is ${a}${b} + ${b}${a}` : ""}?`,
          right: [k === 3 ? `−i${c}, and the sum is 0` : `−i${c}`, "Exchanging two different σ tables turns the sign around."],
          wrong: [[k === 3 ? `i${c}, and the sum is 2i${c}` : `i${c}, the same`, "For numbers the order is free. For these tables the other order gives the opposite sign.", "order-is-free"], [k === 3 ? `${c}, and the sum is ${c} + i${c}` : `${c}, without the i`, "The i does not go away. Try it on up: both orders give an i, once with plus and once with minus.", "one-part-only"]],
          solution: [`Try it on up. First one order, then the other, as in ${a}${b} and ${b}${a}.`, `The two results have opposite signs. The same is true for down.`, `So ${b}${a} = −${a}${b} = −i${c}.${k === 3 ? " Added together, the two cancel." : ""}`],
          sense: "This is why all the mixed terms drop out when you square σ·B.",
          because: `Squares are 1. So (${a} + ${b})² is 2 plus the two mixed products. But ${a} + ${b} is an arrow of length √2, and its square must be just 2. So the mixed ones cancel.`,
        };
      },
      (r) => {
        const [H, sure, not] = r.pick([["−μB σz", "along z", "x"], ["−μB σx", "along x", "z"], ["−μB σy", "along y", "z"]] as const);
        return {
          question: `An electron sits in a field with the Hamiltonian H = ${H}. You can ask for its spin along x, along y or along z. Which of these three answers stays the same as time goes on?`,
          right: [`The one ${sure}`, "Its table and H can be exchanged, so waiting and measuring do not disturb each other."],
          wrong: [[`The one along ${not}`, `σ${not} and H give different results in the two orders. So a spin that is sure along ${not} does not stay so. It turns around the field.`, "wrong-side"], ["All three, because nothing touches the electron", "The field is there, and the spin turns around it. Only its part along the field stays.", "must-be-hit"]],
          solution: ["H is the machine that moves the state on in time.", "If a table can be exchanged with H, then it makes no difference whether you ask before or after waiting. The answer stays.", `H is made of the table for the spin ${sure}, so this one can be exchanged with it. The other two cannot, and the spin turns around the field.`],
          sense: "A leaning top does the same. It goes around, but its tilt stays.",
          because: "In the picture of the cone the arrow runs around the field, and only its height along the field never changes.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), other = r.pick(PEOPLE.filter((p) => p !== who));
        return {
          question: `${who} says: \"σxσz and σzσx differ only by a sign, and nobody can see a sign in front of an amplitude. So the order has no meaning.\" ${other} disagrees. Who is right, and why?`,
          right: [`${other}, because the sign shows as soon as the result is added to something else`, "Alone it cannot be seen. In a sum it decides between adding and canceling, for example in (σx + σz)²."],
          wrong: [[`${who}, because the chance is the square, and a sign drops out`, "For one state alone that is true. But states are mixed, and in a mixture opposite signs cancel.", "one-part-only"], [`${who}, because the two tables are the same thing written in two ways`, "Try them on a mixture of up and down. Then one product minus the other is not zero.", "order-is-free"]],
          solution: ["One amplitude alone does not show its sign, that is right.", "But the results of the two orders can be added or compared, as when you square σx + σz. There the mixed terms cancel because of just this sign.", "And it tells us that no state is sure for both. That can be measured: a sure answer along z means an even gamble along x."],
          sense: "It is the same with a full turn of a spin. The minus sign that it brings was seen by letting two beams meet.",
          because: "If the sign had no meaning, a field along x and z together would give the energies ±(Bx + Bz) and not ±√(Bx² + Bz²), and experiments decide for the second.",
        };
      },
    ],
  }),
};

const levelsAndShares: Idea = {
  id: "levels-and-shares", name: "Two levels and what they are made of",
  spot: "A table with fixed numbers is given, and you are asked for its levels, or for the chance to find the thing in state 1 or 2 when it has a definite energy.",
  teach: [
    "Two pendulums hang side by side, one a little faster, with a weak spring between them. Left alone, each would keep its own beat. With the spring there are two motions of the whole pair that keep a steady beat, and in each of them both pendulums take part, the one more, the other less. The two levels of a table are such motions of the whole.",
    "To find them you need three numbers: the average of the diagonal, half of the difference, and the link. The levels lie at the average plus or minus √(half the difference² + link²). For 9, 3 and a link of 4 that is 6 ± 5, so 11 and 1. The link pushes them outward: 11 is above the 9, and 1 is below the 3.",
    "Then ask what a level is made of. The first line of the law says (E − H₁₁) a₁ = H₁₂ a₂. With E = 11 it reads 2 a₁ = 4 a₂. So a₂ is half as long as a₁. Those are amplitudes. The chances are as 1 to ¼, which is 80 percent and 20 percent.",
    "The other level has the same two numbers, but exchanged. That must be so, because a thing that is surely in the upper state has no chance to be found in the lower one.",
  ],
  see: {
    demo: { plot: "spinpair" },
    guess: "Here two states of a hydrogen atom have a link that never changes, and a magnetic field makes the one of them costlier. You see what the upper level is made of. Without a field, how large are the two shares? And at 0.05 tesla, where half the difference is about as large as the link?",
    saw: "Without a field it is half and half. At 0.05 tesla it is 85% and 15%, and at 0.2 tesla 98.5% and 1.5%. The upper level leans more and more toward the costlier state. But the other share never becomes exactly zero.",
  },
  plan: [
    "Average = ½(H₁₁ + H₂₂). Half the difference = ½(H₁₁ − H₂₂).",
    "Long side = √(half the difference² + link²). The levels are average ± long side.",
    "For the shares put the level into a₂/a₁ = (E − H₁₁)/H₁₂.",
    "Square the ratio. The chance for state 1 is 1 ÷ (1 + ratio²).",
    "Check: both levels together make H₁₁ + H₂₂, and the upper one leans to the costlier state.",
  ],
  say: {
    ask: "You have the two levels of a table. How do you find out what each of them is made of?",
    points: ["Put the energy into the first line of the law", "It gives the ratio of the two amplitudes", "Square it to get the ratio of the chances", "Share out so that both chances make 1"],
    model: "I put the energy of the level into the first line of the law. That tells me how long the arrow of state 2 is, compared with the arrow of state 1. I square this ratio, because chances are squares of amplitudes. Then I share out 1 in this proportion. For the other level I get the same two shares, only exchanged.",
  },
  step: "Work one through: two levels and what they are made of",
  before: { lesson: "maser", what: "how the two lines of the law give the levels of ammonia in a field" },
  make: (r, level): Made | null => {
    const system = r.pick(["An atom", "A molecule", "An electron in two linked boxes", "A bit of a quantum computer", "A pair of linked states in a crystal"]);
    const [h, l, c] = r.pick(TRIPLES), k = r.pick([1, 1, 1, 2, 3]), s = r.sign(), half = h * k * s, A = l * k, L = c * k, mid = r.int(-12, 30), up = r.chance(0.5), H1 = mid + half, H2 = mid - half, E = up ? mid + L : mid - L, link = r.chance(0.3) ? -A : A, ends = `H₁₁ = ${num(H1)} and H₂₂ = ${num(H2)}`;
    if (L > 45) return null;
    if (level === 1) {
      if (E === 0) return null;
      return {
        question: `${system} has ${ends}, and both links are ${num(link)}, in some unit of energy. What is the ${up ? "upper" : "lower"} level?`,
        right: { text: units(E), value: E, why: `The average is ${num(mid)}, half the difference is ${num(Math.abs(half))}, and √(${Math.abs(half)}² + ${A}²) = ${L}. So ${num(mid)} ${up ? "+" : "−"} ${L} = ${num(E)}.` },
        wrong: [
          { text: units(up ? mid + Math.abs(half) + A : mid - Math.abs(half) - A), value: up ? mid + Math.abs(half) + A : mid - Math.abs(half) - A, why: "You added half the difference and the link plainly. They are the short sides of a right triangle.", mistake: "added-plainly", work: [`${Math.abs(half)} + ${A} = ${Math.abs(half) + A}`, `${num(mid)} ${up ? "+" : "−"} ${Math.abs(half) + A} = ${num(up ? mid + Math.abs(half) + A : mid - Math.abs(half) - A)}`] },
          { text: units(up ? mid - L : mid + L), value: up ? mid - L : mid + L, why: `That is the ${up ? "lower" : "upper"} level.`, mistake: "wrong-side", work: [`${num(mid)} ${up ? "−" : "+"} ${L} = ${num(up ? mid - L : mid + L)}`] },
          { text: units(up ? mid + Math.hypot(2 * half, A) : mid - Math.hypot(2 * half, A)), value: up ? mid + Math.hypot(2 * half, A) : mid - Math.hypot(2 * half, A), why: `You used the whole difference, ${2 * Math.abs(half)}. In the triangle stands half of it.`, mistake: "half-the-gap", work: [`√(${2 * Math.abs(half)}² + ${A}²) = ${num(Math.hypot(2 * half, A))}`] },
          { text: units(L), value: L, why: "That is how far the levels lie from the average. The average itself is still missing.", mistake: "stopped-early", work: [`√(${Math.abs(half)}² + ${A}²) = ${L}`] },
        ],
        solution: [`Average: (${num(H1)} + ${minus(H2)}) / 2 = ${num(mid)}. Half the difference: ${num(Math.abs(half))}.`, `Long side: √(${Math.abs(half)}² + ${A}²) = √${num(L * L)} = ${L}. The sign of the link drops out in the square.`, `The ${up ? "upper" : "lower"} level is ${num(mid)} ${up ? "+" : "−"} ${L} = ${num(E)}.`],
        sense: `It lies ${up ? "above" : "below"} both numbers on the diagonal, as it must. The other level is at ${num(up ? mid - L : mid + L)}.`,
        proof: () => tryMixtures(H1, H2, link, up).energy,
      };
    }
    const chance = (link * link) / (link * link + (E - H1) ** 2), ratio = (E - H1) / link;
    if (level === 2) {
      const one = r.chance(0.6), value = 100 * (one ? chance : 1 - chance);
      if (value < 6 || value > 94) return null;
      return {
        question: `${system} has ${ends}, and both links are ${num(link)}. It sits in its ${up ? "upper" : "lower"} state, with E = ${num(E)}. If you check, what is the chance to find it in state ${one ? 1 : 2}, in percent?`,
        right: { value, why: `a₂/a₁ = (${num(E)} − ${minus(H1)})/${minus(link)} = ${num(ratio, 4)}. Squared that is ${num(ratio * ratio, 4)}, so state 1 has 1/(1 + ${num(ratio * ratio, 4)}) = ${num(100 * chance)} percent${one ? "" : `, and state 2 the other ${num(100 - 100 * chance)}`}.` },
        wrong: [
          { value: (100 * (one ? 1 : Math.abs(ratio))) / (1 + Math.abs(ratio)), why: "You shared out by the amplitudes. The chances are their squares.", mistake: "not-squared", work: [`${one ? "1" : num(Math.abs(ratio), 4)}/(1 + ${num(Math.abs(ratio), 4)}) = ${num((one ? 1 : Math.abs(ratio)) / (1 + Math.abs(ratio)))}`] },
          { value: 100 - value, why: `That is the chance for state ${one ? 2 : 1}. The ${up ? "upper" : "lower"} state leans toward the state with the ${up ? "higher" : "lower"} energy.`, mistake: "wrong-side", work: [`${one ? `${num(ratio * ratio, 4)}` : "1"}/(1 + ${num(ratio * ratio, 4)}) = ${num(1 - value / 100)}`] },
          { value: 100 * ratio * ratio, why: "That is how many parts state 2 has for each part of state 1. It is not yet a share of the whole.", mistake: "stopped-early", work: [`${minus(round(ratio, 4))}² = ${num(ratio * ratio, 4)}`] },
          { value: 50, why: "Half and half is right only when the two states have the same energy on the diagonal. Here they differ.", mistake: "one-part-only", work: ["Two states with a link, so half and half"] },
        ].filter((w) => w.value < 400),
        typed: { unit: "%", hint: "Put E into the first line: (E − H₁₁) a₁ = H₁₂ a₂. That gives the ratio of the amplitudes, not yet of the chances." },
        solution: [`First line of the law: (${num(E)} − ${minus(H1)}) a₁ = ${num(link)} a₂, so a₂/a₁ = ${num(ratio, 4)}.`, `That is a ratio of amplitudes. The chances are as 1 to ${num(ratio * ratio, 4)}.`, `Together 1 + ${num(ratio * ratio, 4)} = ${num(1 + ratio * ratio, 4)}. State 1 has 1/${num(1 + ratio * ratio, 4)} = ${num(100 * chance)} percent.`, ...(one ? [] : [`State 2 has the rest: ${num(100 - 100 * chance)} percent.`])],
        sense: `State ${H1 > H2 ? 1 : 2} has the higher energy, and the ${up ? "upper" : "lower"} level leans toward ${up ? "it" : "the other one"}. That fits.`,
        proof: () => { const t = tryMixtures(H1, H2, link, up).chance; return 100 * (one ? t : 1 - t); },
      };
    }
    const kind = r.int(0, 2), E1 = mid + L, E2 = mid - L;
    if (kind === 0) {
      const want = r.chance(0.5);
      if (!want && H2 <= 1) return null;
      return {
        question: `Somebody measures the two levels of ${system.toLowerCase()} and finds ${num(E1)} and ${num(E2)}. From another experiment H₁₁ = ${num(H1)} is known. ${want ? "How large is the link between the two states?" : "What is H₂₂?"}`,
        right: want ? { value: A, why: `The levels add up to H₁₁ + H₂₂, so H₂₂ = ${num(H2)}. Then (${num(E1)} − ${minus(H1)})(${num(E1)} − ${minus(H2)}) = ${num(A * A)} is the link squared.` } : { value: H2, why: `The levels add up to the sum of the diagonal: ${num(E1)} + ${minus(E2)} = ${num(2 * mid)}, and ${num(2 * mid)} − ${minus(H1)} = ${num(H2)}.` },
        wrong: want ? [
          { value: A * A, why: "That is the product of the two links, so the link squared. The root is missing.", mistake: "stopped-early", work: [`(${num(E1)} − ${minus(H1)}) × (${num(E1)} − ${minus(H2)}) = ${num(A * A)}`] },
          { value: L, why: "That is half the distance between the levels, the long side of the triangle. The link is one of the short sides.", mistake: "one-part-only", work: [`(${num(E1)} − ${minus(E2)}) / 2 = ${num(L)}`] },
          { value: L - Math.abs(half), why: "You took half the difference away plainly. In a right triangle the squares are subtracted.", mistake: "added-plainly", work: [`${L} − ${Math.abs(half)} = ${L - Math.abs(half)}`] },
        ] : [
          { value: 2 * mid, why: "That is the sum of both numbers on the diagonal. H₁₁ still has to be taken away.", mistake: "stopped-early", work: [`${num(E1)} + ${minus(E2)} = ${num(2 * mid)}`] },
          { value: H1 > mid ? E2 : E1, why: "You took one of the levels for it. The link has pushed the levels away from the numbers on the diagonal.", mistake: "one-part-only", work: [`${num(H1)} belongs to ${num(H1 > mid ? E1 : E2)}, so H₂₂ is ${num(H1 > mid ? E2 : E1)}`] },
          { value: E1 - E2 - H1, why: "You used the difference of the levels. It is the sum that stays the same, whatever the link is.", mistake: "upside-down", work: [`${num(E1)} − ${minus(E2)} = ${num(2 * L)}`, `${num(2 * L)} − ${minus(H1)} = ${num(2 * L - H1)}`] },
        ],
        typed: { unit: "units", hint: want ? "First find H₂₂: the two levels add up to the same as the two numbers on the diagonal. Then use (E − H₁₁)(E − H₂₂) = link²." : "One thing about the two levels does not depend on the link at all. What do they add up to?" },
        solution: [
          "In the formula for the levels the root drops out when you add them. So both levels together make H₁₁ + H₂₂.",
          `${num(E1)} + ${minus(E2)} = ${num(2 * mid)}, so H₂₂ = ${num(2 * mid)} − ${minus(H1)} = ${num(H2)}.`,
          want ? `For every level (E − H₁₁)(E − H₂₂) is the link squared: ${num(E1 - H1)} × ${num(E1 - H2)} = ${num(A * A)}.` : `Check with the link: (${num(E1)} − ${minus(H1)}) × (${num(E1)} − ${minus(H2)}) = ${num(A * A)}, and that must not be below zero.`,
          want ? `The root is ${A}.` : `Its root is the link, ${A}. It all fits together.`,
        ],
        sense: `Both numbers on the diagonal, ${num(H1)} and ${num(H2)}, lie between the two levels, as they must.`,
        proof: () => {
          const other = solve((q) => tryMixtures(H1, q, Math.sqrt(Math.max(0, (E1 - H1) * (E1 - q))), false).energy - E2, E2 - 0.001, E1);
          return want ? solve((q) => tryMixtures(H1, other, q, true).energy - E1, 0, 2 * L) : other;
        },
      };
    }
    if (kind === 1) {
      const p = r.not(-9, 9, [0]), q = r.not(-9, 9, [0]), D = r.int(1, 9), size = Math.hypot(p, q), Lc = Math.hypot(D, p, q), value = mid + Lc;
      if (value < 1) return null;
      return {
        question: `${system} has H₁₁ = ${num(mid + D)} and H₂₂ = ${num(mid - D)}. The links have an i in them: H₁₂ = ${complex(p, q)} and H₂₁ = ${complex(p, -q)}. What is the upper level?`,
        right: { value, why: `The product of the links is ${p * p} + ${q * q} = ${p * p + q * q}. With the average ${num(mid)} and half the difference ${D} the level is ${num(mid)} + √(${D * D} + ${p * p + q * q}) = ${num(value, 4)}.` },
        wrong: [
          { value: mid + Math.hypot(D, p), why: "You left out the part with the i. It counts like the other: the size of the link is the length of an arrow.", mistake: "one-part-only", work: [`${num(mid)} + √(${D}² + ${Math.abs(p)}²) = ${num(mid + Math.hypot(D, p))}`] },
          { value: D * D + p * p >= q * q ? mid + Math.sqrt(D * D + p * p - q * q) : 0, why: "You squared the i to −1. But H₁₂ is multiplied by its conjugate H₂₁, and there the i has the other sign.", mistake: "upside-down", work: [`${D * D} + ${p * p} − ${q * q} = ${num(D * D + p * p - q * q)}`, `${num(mid)} + √${num(D * D + p * p - q * q)} = ${num(mid + Math.sqrt(Math.max(0, D * D + p * p - q * q)))}`] },
          { value: mid + D + size, why: "You added half the difference and the link plainly. Their squares add.", mistake: "added-plainly", work: [`${num(mid)} + ${D} + ${num(size, 4)} = ${num(mid + D + size)}`] },
          { value: mid + Math.hypot(2 * D, size), why: `You used the whole difference ${2 * D}. Half of it stands in the triangle.`, mistake: "half-the-gap", work: [`${num(mid)} + √(${2 * D}² + ${p * p + q * q}) = ${num(mid + Math.hypot(2 * D, size))}`] },
        ].filter((w) => w.value > 0.1),
        typed: { unit: "units", hint: "You need H₁₂ times H₂₁. A number times its own conjugate is its length squared." },
        solution: [`H₁₂ H₂₁ = (${complex(p, q)})(${complex(p, -q)}) = ${p * p} + ${q * q} = ${p * p + q * q}, for the parts with i cancel and −i × i is 1.`, `The average is ${num(mid)}, and half the difference is ${D}.`, `The long side is √(${D * D} + ${p * p + q * q}) = ${num(Lc, 4)}.`, `Upper level: ${num(mid)} + ${num(Lc, 4)} = ${num(value, 4)}.`],
        sense: "The levels are ordinary numbers, though there is an i in the table. It must be so, because the links are conjugates.",
        proof: () => mid + Math.sqrt(after(table(D, -D, p, q), table(D, -D, p, q))[0][0][0]),
      };
    }
    const mean = 100 * (H1 - E2) / (E1 - E2);
    if (mean < 6 || mean > 94) return null;
    return {
      question: `${system} has the levels ${num(E1)} and ${num(E2)}. You prepare it surely in state 1, where H₁₁ = ${num(H1)}, and then measure its energy. What is the chance, in percent, to find the upper level?`,
      right: { value: mean, why: `Every measurement gives ${num(E1)} or ${num(E2)}, and the average must be H₁₁ = ${num(H1)}. So the upper level has (${num(H1)} − ${minus(E2)}) out of ${num(E1 - E2)} parts, ${num(mean)} percent.` },
      wrong: [
        { value: 100 - mean, why: "That is the chance for the lower level.", mistake: "wrong-side", work: [`(${num(E1)} − ${minus(H1)}) / ${num(E1 - E2)} = ${num(1 - mean / 100)}`] },
        { value: 100 * Math.sqrt(mean / 100), why: "That is the size of the amplitude. The chance is its square.", mistake: "not-squared", work: [`√${num(mean / 100, 4)} = ${num(Math.sqrt(mean / 100))}`] },
        { value: 50, why: "Two levels do not mean equal chances. State 1 leans toward the level that lies closer to it.", mistake: "one-part-only", work: ["Two levels, so half and half"] },
      ],
      typed: { unit: "%", hint: "Each single measurement gives one of the two levels. What must the average of many of them be, if it is surely in state 1?" },
      solution: [`A measurement of the energy gives one of the two levels, ${num(E1)} or ${num(E2)}, never something in between.`, `But H₁₁ = ${num(H1)} is the average energy in state 1. So the chance P for the upper level must fit: P × ${minus(E1)} + (1 − P) × ${minus(E2)} = ${num(H1)}.`, `P = (${num(H1)} − ${minus(E2)}) / (${num(E1)} − ${minus(E2)}) = ${num(H1 - E2)}/${num(E1 - E2)} = ${num(mean / 100)}.`, "It is the same number as the share of state 1 in the upper level, for the chance is the same in both directions."],
      sense: `H₁₁ lies closer to the ${H1 > mid ? "upper" : "lower"} level, so that one is the more likely.`,
      proof: () => 100 * tryMixtures(H1, H2, link, true).chance,
    };
  },
};

/** A zero that comes out as a tiny number is a zero. */
const snap = (x: number) => (Math.abs(x) < 1e-12 ? 0 : x);
const cos2 = (degrees: number) => { const c = Math.cos((degrees * Math.PI) / 180) ** 2; return snap(c); };
/** A light wave as an old-fashioned arrow: only its part along each filter goes on. What is left of its strength at the end. */
const throughFilters = (angles: readonly number[]) => {
  let [x, y] = [0, 1];
  for (const q of angles) { const a = (q * Math.PI) / 180, [nx, ny] = [Math.sin(a), Math.cos(a)], part = x * nx + y * ny; [x, y] = [part * nx, part * ny]; }
  return x * x + y * y;
};
const COLORS = [["red", 1.9], ["orange", 2.05], ["yellow", 2.15], ["green", 2.35], ["blue", 2.7], ["violet", 3.0]] as const;

const onePhoton: Idea = {
  id: "one-photon", name: "One photon at a filter",
  spot: "Light with a known shaking meets one filter or several. You are asked what a single photon does, or how many get through.",
  teach: [
    "At the entrance of a park stands a guard who tosses a loaded coin for each visitor. Heads, and you go in, all of you. Tails, and you stay out. Nobody goes in with one leg. From far away it looks as if the gate let through a steady share of the crowd, but that is only the coin, tossed very often.",
    "A polarizing filter is such a guard. How the coin is loaded depends on the angle between the shaking of the photon and the line of the filter. The amplitude is the part of the one along the other, cos θ. The chance is its square: 1 at 0°, ¾ at 30°, ½ at 45°, ¼ at 60° and nothing at 90°.",
    "And the guard does one thing more. Whoever gets in receives a new coat. A photon that has passed shakes along the filter, whatever it did before. So for the next filter you begin again, with the angle from the last filter to this one. That is how a slanted filter between two crossed ones can let light through: it hands out coats that the last guard sometimes accepts.",
    "Step after step, the chances multiply. But that is so only when each step really asks the photon. If the two ways through a crystal are brought together again and nobody has looked, the amplitudes add, and it is as if the crystal had not been there.",
  ],
  see: {
    demo: { plot: "malus" },
    guess: "Read off the share at 45°. Now think of two filters at 90° to each other, with a third one between them at 45°. The light behind the first filter has to take two steps of 45° each. What share gets through? And without the third one?",
    saw: "One step of 45° leaves 50%, so two of them leave 50% of 50%, which is 25%. Without the slanted filter it is a single step of 90°, and there the curve is at zero. One more filter, and more light!",
  },
  plan: [
    "How does the light shake before this filter? After a filter it is always along that filter.",
    "Take the angle from there to the next filter. No halving for light.",
    "Chance = cos² of this angle.",
    "Filters one after another: multiply the chances.",
    "Two ways that nobody tells apart: add the amplitudes first, then square.",
  ],
  say: {
    ask: "Two crossed filters let nothing through. Why does it get brighter when you put a third one in between?",
    points: ["A photon that passes a filter shakes along that filter afterward", "The slanted filter gives some photons a new direction", "From there they have a chance at the last filter", "It does not only take light away, it also changes what is left"],
    model: "Behind the first filter all photons are upright, and the last filter, which lies on its side, stops every upright photon. The slanted filter in the middle asks a new question. A photon that gets through it is now slanted, and it has forgotten that it was upright. A slanted photon has a chance at the last filter. So some light comes through at the end.",
  },
  step: "More filters, more light",
  before: { lesson: "polarization", what: "light that shakes along a line, and what a filter does to it" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const angle = r.pick([10, 15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75, 80]), rad = (angle * Math.PI) / 180, p = cos2(angle);
      if (r.chance(0.3)) {
        const [color, E] = r.pick(COLORS);
        return {
          question: `A single ${color} photon, with an energy of ${num(E)} eV, shakes along a line ${angle}° from upright. It meets an upright filter. What energy can a counter behind the filter find?`,
          right: { text: `${num(E)} eV or nothing at all`, value: "whole", why: `A photon goes through whole or not at all. At ${angle}° it gets through with the chance ${num(100 * p, 2)} percent.` },
          wrong: [
            { text: `${num(round(E * p, 2))} eV, its share`, value: "share", why: `${num(100 * p, 2)} percent is the chance, not a piece of the photon. With less energy it would be light of another color.`, mistake: "half-photon", work: [`${num(E)} × ${num(p)} = ${num(round(E * p, 2))} eV`] },
            { text: `${num(round(E * Math.cos(rad), 2))} eV, its part along the filter`, value: "part", why: "The part along the filter is an amplitude. It tells about the chance and not about the energy.", mistake: "half-photon", work: [`${num(E)} × cos ${angle}° = ${num(round(E * Math.cos(rad), 2))} eV`] },
            { text: `${num(E)} eV for sure`, value: "sure", why: "That would be so only if it shook upright already. At a slant nobody can say in advance.", mistake: "one-part-only", work: ["A photon cannot be divided, so it gets through."] },
          ],
          solution: ["There are no parts of a photon. The energy h f belongs to its color, and the color does not change.", `The amplitude to pass is cos ${angle}°, and the chance is the square, ${num(100 * p, 2)} percent.`, `So the counter finds ${num(E)} eV, or it finds nothing.`],
          sense: "Look at a colored lamp through a filter: it gets darker, but it keeps its color.",
          // Which of these energies belongs to light of the same color, so of the same frequency? And is it sure to pass?
          proof: () => { const f = 2.998e17 / (1239.8 / E), same = [["whole", E], ["share", E * p], ["part", E * Math.cos(rad)]].find(([, e]) => Math.abs((e as number) / 4.1357e-15 / f - 1) < 0.001); return p < 0.999 ? String(same?.[0]) : "sure"; },
        };
      }
      const N = r.pick([200, 400, 500, 800, 1000, 2000, 4000, 5000]), pass = r.chance(0.7), through = Math.round(N * p), value = pass ? through : N - through, spread = Math.round(Math.sqrt(N * p * (1 - p)));
      return {
        question: `${num(N)} photons, one after another, all shake along a line ${angle}° from upright. They meet an upright filter. About how many ${pass ? "get through" : "are stopped"}?`,
        right: { value, why: `The chance to pass is cos² ${angle}° = ${num(p)}. ${pass ? `Of ${num(N)} that makes about ${num(through)}.` : `So about ${num(through)} pass and ${num(N - through)} are stopped.`}` },
        wrong: [
          { value: pass ? N * Math.cos(rad) : N * (1 - Math.cos(rad)), why: "You used cos θ itself. That is the amplitude, and the chance is its square.", mistake: "not-squared", work: [`${num(N)} × cos ${angle}° = ${num(N * Math.cos(rad), pass ? 4 : 5)}`, ...(pass ? [] : [`${num(N)} − ${num(N * Math.cos(rad), 5)} = ${num(N - N * Math.cos(rad))}`])] },
          { value: pass ? N * cos2(angle / 2) : N * (1 - cos2(angle / 2)), why: "You halved the angle. That is the rule for a spin one half. Light uses the angle itself.", mistake: "spin-angle", work: [`cos² ${num(angle / 2)}° = ${num(cos2(angle / 2), 4)}`, `${num(N)} × ${num(cos2(angle / 2), 4)} = ${num(N * cos2(angle / 2), 4)}`, ...(pass ? [] : [`${num(N)} − ${num(N * cos2(angle / 2), 4)} = ${num(N - round(N * cos2(angle / 2), 4))}`])] },
          { value: N - value, why: pass ? "That many are stopped. You used the part across the filter instead of the part along it." : "That many get through.", mistake: "wrong-side", work: pass ? [`sin² ${angle}° = ${num(1 - p, 4)}`, `${num(N)} × ${num(1 - p, 4)}, about ${num(N - through)}`] : [`${num(N)} × ${num(p, 4)}, about ${num(through)}`] },
        ],
        typed: { unit: "photons", hint: `What is the amplitude of a photon at ${angle}° for upright? And what is the chance?` },
        solution: [`For each photon the amplitude to pass is cos ${angle}° = ${num(Math.cos(rad))}.`, `The chance is its square, ${num(p)}.`, `So ${num(N)} × ${num(p)}, about ${num(through)}, get through${pass ? "." : `, and ${num(N)} − ${num(through)} = ${num(N - through)} are stopped.`}`],
        sense: `Each photon takes its chance alone, so the number varies by about ${spread}.`,
        // The old wave picture: the strength of a shaking field, averaged over one swing, before and behind the filter.
        proof: () => { const E = Math.sin(rad), up = Math.cos(rad), swing = (amp: number) => area((t) => (amp * Math.cos(t)) ** 2, 0, 2 * Math.PI, 200); return Math.round((N * (pass ? swing(up) : swing(E))) / (swing(up) + swing(E))); },
      };
    }
    if (level === 2) {
      const first = r.pick([15, 20, 30, 40, 45, 50, 60, 70, 75]), second = r.pick([45, 60, 75, 90, 90, 90, 105, 120]), step = second - first, three = r.chance(0.25), third = second + r.pick([30, 45, 60]);
      if (step < 15 || step > 80) return null;
      const angles = three ? [first, second, third] : [first, second], steps = angles.map((q, i) => q - (angles[i - 1] ?? 0)), ps = steps.map(cos2), value = 100 * ps.reduce((a, b) => a * b, 1), old = 100 * angles.map(cos2).reduce((a, b) => a * b, 1);
      if (value < 2) return null;
      return {
        question: `Upright photons meet ${three ? "three filters" : "two filters"}, one after the other. The first is turned by ${first}° from upright, the second by ${second}°${three ? `, the third by ${third}°` : ""}. What percent of the photons get through ${three ? "all three" : "both"}?`,
        right: { value, why: `The steps are ${steps.map((s) => `${s}°`).join(", ")}. The chances ${ps.map((p) => num(p, 4)).join(" × ")} make ${num(value / 100)}.` },
        wrong: [
          { value: old, why: "You measured every angle from upright. But behind the first filter the photons shake along that filter.", mistake: "old-direction", work: [`${angles.map((q) => `cos² ${q}°`).join(" × ")} = ${num(old / 100)}`] },
          { value: steps.reduce((a, s) => a * Math.cos((s * Math.PI) / 180), 100), why: "Those are the amplitudes. Square each of them.", mistake: "not-squared", work: [`${steps.map((s) => num(Math.cos((s * Math.PI) / 180), 4)).join(" × ")} = ${num(steps.reduce((a, s) => a * Math.cos((s * Math.PI) / 180), 1))}`] },
          { value: (100 * ps.reduce((a, b) => a + b, 0)) / ps.length, why: "You took the middle of the chances. The filters stand one behind the other, so each takes its share of what is left.", mistake: "wrong-combining", work: [`(${ps.map((p) => num(p, 4)).join(" + ")}) / ${ps.length} = ${num(ps.reduce((a, b) => a + b, 0) / ps.length)}`] },
          { value: 100 * steps.map((s) => cos2(s / 2)).reduce((a, b) => a * b, 1), why: "You halved the angles. That is the rule for a spin one half, not for light.", mistake: "spin-angle", work: [`${steps.map((s) => `cos² ${num(s / 2)}°`).join(" × ")} = ${num(steps.map((s) => cos2(s / 2)).reduce((a, b) => a * b, 1))}`] },
        ],
        typed: { unit: "%", hint: "How do the photons shake behind the first filter? The next angle starts from there." },
        solution: [
          `At the first filter the angle is ${first}°, and cos² ${first}° = ${num(ps[0], 4)} get through. They now shake along ${first}°.`,
          `From there to the second filter it is ${second} − ${first} = ${step}°, and cos² ${step}° = ${num(ps[1], 4)}.`,
          ...(three ? [`Behind it they shake along ${second}°. To the third it is ${steps[2]}°, and cos² ${steps[2]}° = ${num(ps[2], 4)}.`] : []),
          `Each filter takes its share of what is left, so multiply: ${ps.map((p) => num(p, 4)).join(" × ")} = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: angles.at(-1) === 90 ? "Without the slanted filter it would be none at all, for the last one lies on its side." : `With the last filter alone it would be cos² ${angles.at(-1)}° = ${num(100 * cos2(angles.at(-1)!), 2)} percent.`,
        proof: () => 100 * throughFilters(angles),
      };
    }
    if (r.chance(0.5)) {
      const n = r.pick([2, 3, 4, 5, 6, 9, 10, 15, 18, 30]), end = r.pick([90, 90, 60, 45, 180]), step = end / n;
      if (step > 60 || step < 2) return null;
      const p = cos2(step), value = 100 * p ** n, fine = (x: number) => num(x, n > 9 ? 5 : 4), left = 1 - n * (1 - p);
      if (value > 99 || value < 1) return null;
      return {
        question: `You want to turn upright light by ${end}° with a row of ${n} filters. Each one is turned by ${num(step)}° more than the one before, so the last stands at ${end}°. What percent of the photons get through all of them?`,
        right: { value, why: `Every step is ${num(step)}°, with the chance cos² ${num(step)}° = ${fine(p)}. ${n} steps in a row: ${fine(p)}${raised(n)} = ${num(value / 100)}.` },
        wrong: [
          { value: 100 * cos2(end), why: `That is a single step of ${end}°. In the row each filter takes the photons along by a small step.`, mistake: "old-direction", work: [`cos² ${end}° = ${num(cos2(end))}`] },
          { value: 100 * p, why: `That is the chance at one filter. There are ${n} of them, one behind the other.`, mistake: "stopped-early", work: [`cos² ${num(step)}° = ${num(p)}`] },
          { value: 100 * Math.cos((step * Math.PI) / 180) ** n, why: "You used the amplitudes. The chance at each filter is the square.", mistake: "not-squared", work: [`${fine(Math.cos((step * Math.PI) / 180))}${raised(n)} = ${num(Math.cos((step * Math.PI) / 180) ** n)}`] },
          { value: snap(Math.max(0, 100 * left)), why: "You took the same loss from the start each time. Every filter takes its share of what is still there.", mistake: "wrong-combining", work: [`1 − ${n} × ${num(1 - p, 4)} = ${num(snap(left))}${left < -1e-9 ? ", so nothing is left" : ""}`] },
        ],
        typed: { unit: "%", hint: "Behind each filter the photons shake along it. How large is every single step, and how many steps are there?" },
        solution: [`From each filter to the next it is ${num(step)}°, so each lets through cos² ${num(step)}° = ${fine(p)}.`, "Each one works on what the one before has left, so the chances multiply.", `${fine(p)}${raised(n)} = ${num(value / 100)}, or ${num(value)} percent.`],
        sense: end === 90 ? "One filter at 90° would let nothing through. The more filters, the smaller the steps, and the more light arrives." : end === 180 ? "At 180° the light shakes along the same line as at the start. The row has turned it all the way around." : `One filter at ${end}° would let ${num(100 * cos2(end), 2)} percent through.`,
        proof: () => 100 * throughFilters(Array.from({ length: n }, (_, i) => step * (i + 1))),
      };
    }
    const first = r.pick([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70]), last = r.pick([90, 90, 80, 70, 60, 45, 30]), how = r.pick(["blocked", "watched", "open"] as const), rad = (q: number) => (q * Math.PI) / 180;
    const along = Math.cos(rad(first)) * Math.cos(rad(last - first));
    // The other way: sin to go across the slant, then from the line at first − 90 to the last filter, which is −sin(last − first).
    const b = -Math.sin(rad(first)) * Math.sin(rad(last - first)), open = snap((along + b) ** 2), watched = along ** 2 + b ** 2, blocked = along ** 2, value = 100 * { blocked, watched, open }[how];
    if (value < 1.5) return null;
    const tell = { blocked: "The path of the photons that shake across the slant is blocked", watched: "Both paths are open, but something in the crystal records which way each photon goes", open: "Both paths are open, the two are brought together again in step, and nothing records the way" }[how];
    return {
      question: `Upright photons enter a crystal of calcite. It sends those that shake along a line at ${first}° one way, and those that shake across it another way. ${tell}. Behind it stands a filter at ${last}° from upright. What percent of the photons get through?`,
      right: { value, why: how === "open" ? `The amplitudes of the two ways add up to cos ${last}°, just as if there were no crystal. The chance is ${num(value)} percent.` : how === "watched" ? `The two ways can be told apart, so their chances add: ${num(100 * along ** 2, 4)} + ${num(100 * b ** 2, 4)} = ${num(value)} percent.` : `Only one way is left: cos² ${first}° × cos² ${Math.abs(last - first)}° = ${num(value / 100)}.` },
      wrong: [
        { value: 100 * (how === "open" ? watched : open), why: how === "open" ? "You added the chances of the two ways. Nobody can tell which way it went, so the amplitudes have to be added first." : how === "watched" ? "You added the amplitudes. But here the way is recorded, so the chances are added." : `That is what comes through without any crystal, or with both ways open. Here one way is blocked.`, mistake: how === "blocked" ? "one-part-only" : "wrong-combining", work: [how === "open" ? `${num(100 * along ** 2, 4)} + ${num(100 * b ** 2, 4)} = ${num(100 * watched)}` : `cos² ${last}° = ${num(cos2(last))}`] },
        { value: 100 * (how === "blocked" ? watched : blocked), why: how === "blocked" ? "You counted both ways. One of them is blocked." : "You counted only the way along the slant. The photons can also come by the other one.", mistake: "one-part-only", work: [how === "blocked" ? `${num(100 * along ** 2, 4)} + ${num(100 * b ** 2, 4)} = ${num(100 * watched)}` : `cos² ${first}° × cos² ${Math.abs(last - first)}° = ${num(blocked)}`] },
        { value: 100 * cos2(first), why: "That is only the first step, into the way along the slant. The filter at the end still has to be passed.", mistake: "stopped-early", work: [`cos² ${first}° = ${num(cos2(first))}`] },
      ],
      typed: { unit: "%", hint: "Two ways lead to the end. Can anybody tell which one the photon took? Then the chances add. If not, the amplitudes add." },
      solution: [
        `By the way along the slant the amplitude is cos ${first}° × cos ${Math.abs(last - first)}° = ${num(along, 4)}.`,
        `By the way across it the amplitude is −sin ${first}° × sin${last < first ? `(${num(last - first)}°)` : ` ${last - first}°`} = ${num(b, 4)}.`,
        how === "open" ? `Nothing tells the ways apart, so add the amplitudes: ${num(along, 4)} ${b < 0 ? "−" : "+"} ${num(Math.abs(b), 4)} = ${num(along + b)}. That is cos ${last}°.` : how === "watched" ? `The way is recorded, so square first: ${num(along ** 2)} and ${num(b ** 2)}. Then add.` : "The second way is blocked, so only the first one counts.",
        `The chance is ${num(value / 100)}, or ${num(value)} percent.`,
      ],
      sense: how === "open" ? "The crystal has changed nothing. As long as nobody asks, the photon keeps its old shaking." : how === "watched" ? `Without a record it would be ${num(100 * open)} percent. Looking changes what happens.` : last === 90 ? "With both ways open and no record it would be nothing. Blocking a way lets light through!" : `With both ways open and no record it would be cos² ${last}° = ${num(100 * open)} percent.`,
      proof: () => {
        const paths = [first, first - 90].map((q) => { const [x, y] = [Math.sin(rad(q)), Math.cos(rad(q))]; return y * (x * Math.sin(rad(last)) + y * Math.cos(rad(last))); });
        return 100 * (how === "blocked" ? paths[0] ** 2 : how === "watched" ? paths[0] ** 2 + paths[1] ** 2 : (paths[0] + paths[1]) ** 2);
      },
    };
  },
};

const circularLight: Idea = {
  id: "circular-light", name: "Light that turns", concept: true,
  spot: "The light is called R or L, or circular, or its angular momentum is asked. Or light along a line is taken apart into two ways of turning.",
  teach: [
    "Tie a rope to a door handle and shake the other end up and down. A wave runs along it, and every piece of the rope goes up and down. Now move your hand in a circle. The wave that runs along the rope is a corkscrew, and every piece goes around. This second wave can twist something at the far end. The first one cannot.",
    "Light has both kinds. Shaking up and down and shaking sideways, in step, make a slanted line. Let the one run a quarter behind the other, and the tip of the field goes around in a circle. That quarter is the i in x + i y. Turn the light around its line of flight, and a circle stays the same circle. Only the hidden hand moves on.",
    "Each circular photon carries a fixed portion of turning along its flight: +ħ if it is an R, −ħ if it is an L. There is nothing in between, and not even a zero. A spin-one atom at rest could have a zero, but a photon has no mass and cannot rest.",
    "So what about light that shakes along a line? It is an equal mixture of R and L. Each photon that is swallowed gives +ħ or −ħ, like a coin toss. After many of them the average is zero, though no single photon ever brought zero.",
  ],
  see: {
    demo: { plot: "tippath" },
    guess: "The light comes straight toward you, and the curve is the path of the tip of its field. Without a delay it is a slanted line. By how many degrees must the up-and-down part run late to make a circle? And there is a second delay that makes one. What is different there?",
    saw: "At 90° it is a circle, and at 270° it is one again, but the tip goes around the other way. These are the two circular kinds, R and L. On a circle the tip is always equally far from the middle, so no straight filter stands better than another. (The graph is wider than it is high, so the circle looks stretched.)",
  },
  plan: [
    "Say which light it is: along a line, or R, or L, or a mixture.",
    "For a straight filter, split it into along and across. A circle has equal shares for every line.",
    "For the turning, split it into R and L. R brings +ħ, L brings −ħ.",
    "Square the amplitudes to get the chances, and remember that each photon gives one whole answer.",
    "After the test the photon is in the state that was found.",
  ],
  say: {
    ask: "A photon of light that shakes along a line is swallowed. How much does it twist the thing that swallows it?",
    points: ["A photon has only two answers for its turning, +ħ and −ħ", "Light along a line is an equal mixture of R and L", "Each photon gives the one or the other, with equal chance", "Only the average over many is zero"],
    model: "It gives a full portion of twist, +ħ or −ħ, and nobody can say beforehand which. Light along a line is made of equal amounts of the two ways of turning, so both answers are equally likely. Many photons together give no twist on average. But a single one never gives zero, because a photon has no such state.",
  },
  step: "What a photon carries",
  before: { lesson: "spin-one", what: "the three states of a spin-one atom, with +ħ, 0 and −ħ along a line" },
  make: fromCases({
    1: [
      (r) => {
        const h = r.pick(["R", "L"]), angle = r.pick(["is upright", "lies on its side", "is turned by 30°", "is turned by 45°", "is turned by 72°"]);
        return {
          question: `A single ${h} photon meets a straight polarizing filter that ${angle}. What is the chance that it gets through?`,
          right: ["One half", "Its amplitude has the size 1/√2 for every direction, so the angle of the filter does not matter."],
          wrong: [["It depends on the angle, as cos² θ", "That is so for light that shakes along a line. A circle has no line to measure an angle from.", "circle-as-line"], ["It passes for certain, since its field points along the filter at some moment", "The photon is not asked at one moment. What counts is its amplitude for this direction, and that is 1/√2 all the time.", "circle-as-line"], ["1/√2, or 71 percent", "That is the size of the amplitude. The chance is its square.", "not-squared"]],
          solution: ["Split the light into two straight shakings, along the filter and across it.", "For circular light the two have the same size, 1/√2, whichever line you choose.", "The chance is the square, ½."],
          sense: "Turn the filter in front of circular light, and the brightness does not change at all.",
          because: "If one direction were better than another, a circle would not look the same from all sides. And the two chances, along and across, must make 1.",
        };
      },
      (r) => {
        const h = r.pick(["R", "L"]), n = r.pick([200, 500, 1000, 3000]), sign = h === "R" ? "+" : "−";
        return {
          question: `A black disk swallows ${num(n)} photons, all of them ${h}. How much angular momentum along the beam does it get?`,
          right: [`${sign}${num(n)} ħ`, `Every ${h} photon brings ${sign}ħ, and all of them turn the same way, so it adds up.`],
          wrong: [["About zero, because the answers cancel", "They cancel for light along a line, where +ħ and −ħ come equally often. Here all answers are the same.", "circle-as-line"], [`${sign}${num(n / 2)} ħ, because each photon brings ½ ħ`, "Half a portion belongs to a spin one half. A photon is a thing of spin one and brings a whole ħ.", "spin-angle"], [`${sign === "+" ? "−" : "+"}${num(n)} ħ`, `The size is right. But ${h} is the state with ${sign}ħ along the flight.`, "wrong-side"]],
          solution: [`An ${h} photon carries ${sign}ħ along its line of flight.`, `All ${num(n)} are alike, so the portions add up to ${sign}${num(n)} ħ.`],
          sense: "This is a tiny twist, but in 1936 it was measured with a plate that hung on a thin thread.",
          because: "Send the same number of the other kind after them, and the twist is undone. So each kind must bring its own fixed sign.",
        };
      },
      (r) => {
        const [state, name, what, wrong] = r.pick([["(x + i y)/√2", "goes around in a circle", "The i means that one shaking is a quarter out of step with the other.", "along a slanted line"], ["(x − i y)/√2", "goes around in a circle, opposite to the one of (x + i y)/√2", "The −i means a quarter out of step in the other direction.", "along a slanted line"], ["(x + y)/√2", "shakes along a line at 45°", "Both shakings are in step, so they reach their peaks together.", "around in a circle"], ["(x − y)/√2", "shakes along a line at 45° that leans to the other side", "Both are in step, but one is turned around.", "around in a circle"]] as const);
        const circle = state.includes("i y");
        return {
          question: `The state of a photon is ${state}, where x is shaking from side to side and y is shaking up and down. What does its field do?`,
          right: [`It ${name}`, what],
          wrong: [[circle ? "It shakes along a slanted line" : "It goes around in a circle", circle ? "That would be so without the i. The i puts one shaking a quarter behind the other." : `Going ${wrong} needs a quarter turn between the two, and that would show as an i.`, circle ? "circle-as-line" : "wrong-side"], ["It shakes up and down only", "There is as much of x in this state as there is of y.", "one-part-only"]],
          solution: ["Both shakings have the same size, 1/√2. What matters is how their hands stand to each other.", what, `So the field ${name}.`],
          sense: "In step makes a line. A quarter out of step makes a circle.",
          because: circle ? "When the one is at its peak, the other passes through zero. So the field is never zero and its tip must go around." : "Both are zero at the same moment, so the field vanishes twice in every swing. On a circle it would never vanish.",
        };
      },
      (r) => {
        const [dir, thing] = r.pick([["from side to side", "x"], ["up and down", "y"], ["along a line at 45°", "a slanted line"]] as const);
        return {
          question: `Light shakes ${dir}. What is it made of, if you take R and L as the base states?`,
          right: ["Equal amounts of R and L", "Add two circles that go around in opposite ways, and you get a shaking along a line."],
          wrong: [["Only R", "R alone goes around in a circle. To get a line, the other way of turning must cancel one of the two directions.", "one-part-only"], ["Neither, because a line does not turn", "The two ways of turning cancel each other in the sum. But both are in it.", "average-is-answer"]],
          solution: ["R and L are two hands that go around in opposite ways.", "Added together, their parts across one line cancel at every moment, and their parts along it add up.", `So a line, such as ${thing}, needs equal amounts of both. How the two hands stand at the start decides which line it is.`],
          sense: "It is the same trick by which a swing is made of two turning hands.",
          because: "Such light passes no twist on, on average. That works only if the two ways of turning are there in equal parts.",
        };
      },
    ],
    2: [
      (r) => {
        const n = r.pick([400, 600, 1000, 5000]), dir = r.pick(["up and down", "from side to side", "along a slanted line"]);
        return {
          question: `${num(n)} photons that shake ${dir} are swallowed one after the other, and a very fine instrument records the twist along the beam that each one gives. What does the list look like?`,
          right: [`About ${num(n / 2)} times +ħ and about ${num(n / 2)} times −ħ, in no order`, "The state is an equal mixture of R and L, and each photon gives one of these two answers."],
          wrong: [[`${num(n)} times 0`, "Zero is the average of the list, but it stands nowhere in it. A photon has no state with zero.", "average-is-answer"], ["About a third each of +ħ, 0 and −ħ", "A spin-one atom at rest has three answers. A photon has only two, for it has no mass.", "one-part-only"], [`${num(n)} times ½ ħ`, "Mixing changes how often an answer comes, and not the answers.", "average-is-answer"]],
          solution: ["A photon has two answers for its turning along the flight: +ħ and −ħ.", "Light along a line has the amplitude 1/√2 for each, so the chance is ½ for each.", `Of ${num(n)} photons about half give +ħ and half −ħ.`],
          sense: "Add up the list, and you get about zero. That is why such light seems to carry no twist.",
          because: "Sort such light into R and L first. Half of the photons come out on each side, and every one of them brings its full +ħ or −ħ.",
        };
      },
      (r) => {
        const [angle, share, sq] = r.pick([[30, "37.5 percent", "¾"], [20, "44 percent", "0.88"], [60, "12.5 percent", "¼"], [70, "6 percent", "0.12"], [90, "None", "0"]] as const), h = r.pick(["R", "L"]);
        return {
          question: `${h} photons meet an upright filter and behind it a second one, turned by ${angle}°. What part of them gets through both?`,
          right: [share, `Half pass the first and are upright then. From there it is an ordinary step of ${angle}°, with the chance ${sq}.`],
          wrong: [["25 percent, however the second one is turned", "The second filter would pass one half only if the light were still circular. Behind the first filter it shakes up and down.", "old-direction"], [angle === 90 ? "One half, since the light goes around through both directions" : "One half, since the second filter only passes on what the first one has let through", "Every filter asks again. The photons behind the first one are upright, and the second one stands at an angle to that.", "one-part-only"]],
          solution: ["At the first filter the chance is ½, for circular light has no favorite direction.", "Behind it the photons are no longer circular. They shake up and down.", `The second filter passes cos² ${angle}° = ${sq} of them. So ½ × ${sq} is left.`],
          sense: angle === 90 ? "Two crossed filters stop everything, whatever light you send in." : "The first filter has turned a circle into a line.",
          because: "Look at the light between the two filters. Nobody could tell from it whether it was R, L or slanted before.",
        };
      },
      (r) => {
        const [a, b, sign] = r.pick([["R", "L", "+"], ["L", "R", "−"]] as const), n = r.pick([1, 1000, 1000000]);
        return {
          question: `A thin crystal plate turns ${a} light into ${b} light. How much angular momentum does the plate take ${n === 1 ? "from each photon" : `from ${num(n)} photons`}?`,
          right: [`${sign}${n === 1 ? "2" : num(2 * n)} ħ`, `Each photon came with ${sign}ħ and leaves with ${sign === "+" ? "−" : "+"}ħ. The change is two portions, and the plate gets them.`],
          wrong: [[`${sign}${n === 1 ? "" : `${num(n)} `}ħ`, "That would do to bring the photon to zero. But it leaves turning the other way, and that takes one more portion.", "one-part-only"], ["None, because no photon is swallowed", "The photons go on, but they turn the other way. What they have lost, the plate has gained.", "one-part-only"]],
          solution: [`Before: ${sign}ħ for each photon. After: ${sign === "+" ? "−" : "+"}ħ.`, `The change of each photon is ${sign === "+" ? "−2" : "+2"} ħ.`, `The total cannot change, so the plate gets ${sign}2 ħ from each${n === 1 ? "" : `, together ${sign}${num(2 * n)} ħ`}.`],
          sense: "A plate that only turns light around is twisted twice as hard as a black one that swallows it.",
          because: "A ball thrown back by a wall gives the wall twice the push of a ball that sticks. Here it is the same with turning.",
        };
      },
      (r) => {
        const h = r.pick(["R", "L"]), angle = r.pick([20, 35, 50, 90]);
        return {
          question: `You take a source of ${h} light and turn the whole source by ${angle}° around the line of flight. How can a friend at the other end notice it?`,
          right: ["Not at all with this light alone, because only its hidden hand has moved on", "A turned circle is the same circle. The state gets a factor of length 1, and no chance changes."],
          wrong: [[`The light now shakes along a line ${angle}° away`, "Light along a line would do that. Circular light has no line that could turn.", "circle-as-line"], [`${h === "R" ? "R" : "L"} photons become ${h === "R" ? "L" : "R"} photons, at least a part of them`, "Turning the source does not turn the sense in which the field goes around. A clock still runs clockwise when you tilt it on the wall.", "wrong-side"]],
          solution: ["Turn the state, and x and y each become a mixture of both.", `Put together, the result is the old ${h} times a factor of length 1, a hand turned by ${angle}°.`, "Chances are squares of lengths, so nothing that the friend can measure has changed."],
          sense: "That factor is just what tells us that the photon carries one unit of ħ.",
          because: "If the friend could notice, the light would have a favorite direction across the flight. But a circle has none.",
        };
      },
      (r) => {
        const thing = r.pick(["a spin-one atom at rest", "a spin-one nucleus", "a spin-one atom in a slow beam"]);
        return {
          question: `Along a line ${thing} can have +ħ, 0 or −ħ. A photon is a thing of spin one as well. Which of these can it have along its flight?`,
          right: ["Only +ħ and −ħ, because it has no mass and never rests", "You can never ride along with it. So its line of flight stays special for everybody, and the state 0 is allowed to be missing."],
          wrong: [["All three, because it has spin one", "For things that can be at rest that is so. The photon is the exception, and experiments never find the 0.", "one-part-only"], ["+½ ħ and −½ ħ, because there are two states", "Two states alone do not make a spin one half. Turn an R photon by θ, and its hand turns by a whole θ, not by half of it.", "spin-angle"]],
          solution: ["A thing with mass can be brought to rest. Then no direction is special, and turning it must give all three states.", "A photon cannot be brought to rest. Its flight always marks one direction.", "So the state with 0 need not exist, and for light it does not."],
          sense: "It fits with the two ways in which light can shake. Two states, no matter how you count them.",
          because: "The field of light shakes only across the flight. A state with 0 would be a shaking along the flight, and there is no such light in empty space.",
        };
      },
    ],
    3: [
      (r) => {
        const [h, k] = r.pick([["R", "R"], ["R", "L"], ["L", "R"], ["L", "L"]] as const), angle = r.pick(["an upright", "a slanted", "a level"]);
        return {
          question: `${h} photons pass ${angle} straight filter, if they can. Behind it stands a device that lets only ${k} photons through. What part of the photons gets to the end?`,
          right: ["One quarter", `Half pass the straight filter. Then they shake along a line, which is half R and half L, so half of them pass the ${k} device.`],
          wrong: [[h === k ? "One half, because they are still what they were" : "None, because R is not L", h === k ? "They were. But the straight filter has made something new of them, an equal mixture of both turnings." : "At the start that was so. Behind the straight filter each photon shakes along a line, and there is as much of the one in it as of the other.", "old-direction"], ["One half of 1/√2, about 35 percent", "One of the two numbers is an amplitude. Both steps need the square.", "not-squared"]],
          solution: [`At the straight filter: the amplitude of ${h} for any line is 1/√2, so the chance is ½.`, "Behind it the photon shakes along a line, and it has forgotten the circle.", `A line is an equal mixture of R and L, so the chance for ${k} is ½ again.`, "One after the other: ½ × ½ = ¼."],
          sense: h === k ? "Without the filter in the middle all of them would arrive." : "Without the filter in the middle none would arrive. One more obstacle, and some get through.",
          because: "Put the four possible ends side by side: stopped at the filter, then R, then L behind it. The last two are equal by symmetry and together make one half.",
        };
      },
      (r) => {
        const n = r.pick([1000, 2000, 10000]);
        return {
          question: `Two lamps. From the first come photons that are each (R + L)/√2. From the second come R photons and L photons, half and half, in random order. You have ${num(n)} from each and one straight filter. Can you tell the lamps apart?`,
          right: ["Yes: turn the filter. The first lamp goes from bright to dark, the second always passes one half", "The first is light along a line. In the second each photon is a circle, and circles pass one half at every angle."],
          wrong: [["No, because both are half R and half L", "The shares are the same. But in the first the two amplitudes belong to one photon and can cancel, and in the second they belong to different photons.", "one-part-only"], ["Yes: the first one passes half at every angle, and the second goes from bright to dark", "It is the other way around. (R + L)/√2 shakes along a line, and a line has a favorite angle.", "wrong-side"]],
          solution: ["(R + L)/√2 is x, light that shakes from side to side. It passes a filter as cos² θ, so it can be all or nothing.", "A random row of R and L is something else. Each photon alone passes with the chance ½ at any angle.", "So turn the filter and watch: with the first lamp the count swings between everything and nothing, with the second it stays at one half."],
          sense: "Adding amplitudes and adding chances are two different things, and here you can see it with your eyes.",
          because: "Turn the filter to upright. The first lamp then sends nothing through at all, and no random mixture of circles could do that.",
        };
      },
      (r) => {
        const what = r.pick(["Sugar water", "A solution of a certain medicine", "A crystal of quartz, looked through along its axis"]);
        return {
          question: `${what} lets R light and L light pass equally well, but the hand of one of them runs a little ahead of the other. You send light through that shakes up and down. What comes out?`,
          right: ["Light that shakes along a line, but the line has turned", "It is still an equal mixture of R and L. Only the angle between their two hands has changed, and that decides the direction of the line."],
          wrong: [["Circular light, because one of the two has won", "Neither has become stronger. Both are still equally large, and equal amounts of R and L make a line.", "circle-as-line"], ["Light that shakes up and down as before, because both pass equally well", "The sizes are the same, that is true. But the angle between the two hands counts too.", "one-part-only"]],
          solution: ["Up and down is an equal mixture of R and L.", "On the way both keep their size, but one hand gets ahead of the other.", "Added together they still make a line. The place where the two hands meet has moved, so the line stands at another angle."],
          sense: "This is how the sugar in grape juice is measured. The farther the line turns, the more sugar.",
          because: "It is like the spin in a magnetic field: up and down keep their sizes, their hands drift apart, and the direction sideways turns.",
        };
      },
      (r) => {
        const [a, b, pa, pb, mean] = r.pick([["0.8", "0.6", "64", "36", "+0.28 ħ"], ["0.6", "0.8", "36", "64", "−0.28 ħ"], ["0.96", "0.28", "92", "8", "+0.84 ħ"]] as const), plain = a === "0.8" ? "+0.2 ħ" : a === "0.6" ? "−0.2 ħ" : "+0.68 ħ";
        return {
          question: `A photon is in the state ${a} R + ${b} L. A black disk swallows many such photons. What does each one bring, and what is the average?`,
          right: [`Each brings +ħ or −ħ, on average ${mean}`, `The chances are ${pa} and ${pb} percent, and the average is their difference.`],
          wrong: [[`Each brings ${mean}`, "That is the average. A single photon has only the two answers +ħ and −ħ.", "average-is-answer"], [`Each brings +ħ or −ħ, on average ${plain}`, "You took the difference of the amplitudes. The chances are their squares.", "not-squared"]],
          solution: [`The chance for R is ${a}², about ${pa} percent, and for L it is ${b}², about ${pb} percent.`, "Each photon gives one whole answer, +ħ or −ħ.", `The average is the one chance minus the other, ${mean}.`],
          sense: "The field of such light runs around an ellipse. The rounder it is, the closer the average comes to a full ħ.",
          because: "With equal amounts the average must be zero, and with R alone a full +ħ. The difference of the chances does both.",
        };
      },
      (r) => {
        const n = r.pick([500, 1000, 4000]);
        return {
          question: `${num(n)} R photons arrive at a straight filter. Half of them get through and shake along a line afterward. The other half are swallowed. How much angular momentum has the filter taken in all, on average?`,
          right: [`+${num(n)} ħ, everything that came in`, "What goes on shakes along a line and carries nothing on average. So all of it has stayed in the filter."],
          wrong: [[`+${num(n / 2)} ħ, from the photons that it swallowed`, "Those it swallowed gave theirs, that is right. But the ones that got through have also lost theirs: they came as circles and left as lines.", "one-part-only"], ["Nothing, because a straight filter cannot turn anything", "Something has to take it. The photons come in with +ħ each, and those that leave have an average of zero.", "one-part-only"]],
          solution: [`Together the photons bring +${num(n)} ħ.`, `The ${num(n / 2)} that leave shake along a line. That is half R and half L, so on average they carry nothing.`, `The difference has stayed in the filter: +${num(n)} ħ.`],
          sense: "Hang the filter on a thin thread, and circular light would slowly turn it.",
          because: "Angular momentum cannot vanish. Count it before and after, for the light and the filter together, and it must be the same.",
        };
      },
    ],
  }),
};

/** Real reactions by the strong force: what meets, its S, what comes out, the S of that, and what the last particle is, with its quarks (S is an anti-strange one, s a strange one). */
const REACTIONS = [
  ["A negative pion hits a proton", 0, "a Λ (S = −1)", -1, "a K⁰", "dS"], ["A K⁻ (S = −1) hits a proton", -1, "a Ξ⁻ (S = −2)", -2, "a K⁺", "uS"], ["A K⁻ (S = −1) hits a proton", -1, "an Ω⁻ (S = −3) and a K⁺ (S = +1)", -2, "a K⁰", "dS"],
  ["A K⁻ (S = −1) hits a proton", -1, "a K⁺ (S = +1)", 1, "a Ξ⁻", "dss"], ["A K⁻ (S = −1) hits a proton", -1, "a Λ (S = −1)", -1, "a pion", "ud"], ["Two protons collide", 0, "two protons and a K⁺ (S = +1)", 1, "a K⁻", "us"],
  ["Two protons collide", 0, "a proton and a Λ (S = −1)", -1, "a K⁺", "uS"], ["A positive pion hits a proton", 0, "a K⁺ (S = +1)", 1, "a Σ⁺", "uus"], ["A K⁰ (S = +1) hits a proton", 1, "a K⁺ (S = +1)", 1, "a neutron", "udd"],
  ["An anti-K⁰ (S = −1) hits a proton", -1, "a Λ (S = −1)", -1, "a positive pion", "ud"], ["A K⁻ (S = −1) hits a proton", -1, "a K⁰ (S = +1)", 1, "a Ξ⁰", "uss"], ["A positive pion hits a neutron", 0, "a K⁺ (S = +1)", 1, "a Λ", "uds"], ["A negative pion hits a proton", 0, "a neutron and a K⁺ (S = +1)", 1, "a K⁻", "us"],
] as const;
const signed = (n: number) => (n > 0 ? `+${n}` : num(n));
/** A beam of mesons as two amplitudes, for K and anti-K, both with ordinary numbers. Waiting kills the sum, a block shrinks the part of the anti-K. */
const wait = ([k, a]: [number, number]): [number, number] => [(k - a) / 2, (a - k) / 2], block = ([k, a]: [number, number], left: number): [number, number] => [k, a * left];

const strangeMesons: Idea = {
  id: "strange-mesons", name: "A K that turns into an anti-K",
  spot: "K-mesons, their strangeness S, the short-lived and the long-lived kind, or how many of a beam act as anti-K later on.",
  teach: [
    "Take the two filters again. Upright and sideways light are one pair of answers. The two slants are another pair, and each is an equal mixture of the first two. K-mesons have two pairs of answers in the same way. A block of matter asks: are you K or anti-K? Empty space asks another question: are you the kind that dies quickly, or the kind that lasts?",
    "The two questions do not fit together. A pure K is half quick and half lasting. The lasting kind is half K and half anti-K. So start with 1,000 K and wait. The quick half dies, and 500 are left, all of the lasting kind. Ask these with a block of matter, and 250 act as K and 250 as anti-K, though at the start there was not a single one.",
    "Why is there a quick and a lasting kind at all? Both K and anti-K can die into two pions. In the sum of the two, the amplitudes for this add up, and it dies fast. In the difference they cancel, and it has to wait for rarer ways.",
    "While both kinds are still there, their hands also drift apart, since the two have very slightly different energies. To find the anti-K at some moment, draw two arrows, one of length 1 and one that has shrunk and turned, and look at the gap between their tips. Half of that gap is the amplitude.",
  ],
  see: {
    demo: { plot: "kaonmix" },
    guess: "Set the drift between the hands to zero, so that nothing swings. Will any anti-K appear at all? And how large is their share after 15 short lifetimes?",
    saw: "They appear all the same, slowly and without any swinging, because the quick half dies away. Both curves end near 24%, close to a quarter. With the measured drift of 0.47 the anti-K even get ahead for a while, most clearly at about 5 lifetimes.",
  },
  plan: [
    "For a reaction: add up S before and after. The strong force keeps the total.",
    "Write the beam in the pair that fits the next step: quick and lasting for waiting, K and anti-K for matter.",
    "Each change from one pair to the other is an equal mixture.",
    "In between use the arrows: ¼ (1 + e^(−t) ∓ 2 e^(−t/2) cos of the angle), with t in short lifetimes. Minus for anti-K, plus for K.",
  ],
  say: {
    ask: "A beam of pure K flies through empty space, and later there are anti-K in it. Where do they come from?",
    points: ["K is not a state with one energy and one lifetime", "It is an equal mixture of a quick and a lasting kind", "The quick part dies away, or the hands of the two drift apart", "What is left is no longer pure K, but has anti-K in it"],
    model: "Nothing has to be added on the way. A K is an equal mixture of two kinds, one that dies quickly and one that lasts. As long as both are there in the right proportion and in step, together they look like a K. When the quick kind has died, only the lasting one is left, and that is half K and half anti-K. So the anti-K grow out of the K by themselves.",
  },
  step: "The strange K-meson",
  before: { lesson: "symmetry", what: "particles, antiparticles, and the small crack in the double mirror" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.35)) {
        const [meet, S0, out, S1, name, quarks] = r.pick(REACTIONS), S = S0 - S1;
        const wrong = ([[-S, "The size is right, the sign is not. Put it into the sum and see whether the total stays the same.", "upside-down", `${signed(S0)} before, ${signed(S1 - S)} after`], [-S1, `You balanced only what comes out. But the total was ${signed(S0)} before, not 0.`, "one-part-only", `${signed(S1)} needs ${signed(-S1)}`], [0, "The strong force keeps the total S the same, not the S of each particle. Something must balance the others.", "one-part-only", "Nothing strange went in, or it is used up"], [S1, "That is the S of what you know already. The last particle must bring the total back to what it was.", "stopped-early", `Known: ${signed(S1)}`], [S0, "That is the total. The other particles have already taken a part of it.", "stopped-early", `Total: ${signed(S0)}`], [S + 1, "Add it up once more: the total comes out one too high.", "upside-down", `${signed(S1 + S + 1)} after`]] as const).filter((w, i, all) => w[0] !== S && all.findIndex((v) => v[0] === w[0]) === i).slice(0, 3);
        return {
          question: `${meet}. Out come ${out} and one more particle. It is the strong force that makes them, and protons, neutrons and pions have S = 0. What is the strangeness S of the last particle?`,
          right: { text: `S = ${signed(S)}`, value: S, why: `Before, the total is ${signed(S0)}. The known particles after it have ${signed(S1)}, so the last one must have ${signed(S)}.` },
          wrong: wrong.map(([value, why, mistake, work]) => ({ text: `S = ${signed(value)}`, value, why, mistake, work: [work] })),
          solution: [`Add up S before: ${signed(S0)}. The strong force keeps this total.`, `After: ${signed(S1)} from the particles that are named, plus S of the last one.`, `So S = ${signed(S0)} − ${minus(S1)} = ${signed(S)}. In nature it is ${name}.`],
          sense: "Strange things are always born together, so that their S adds up to what was there before.",
          proof: () => [...quarks].reduce((sum, q) => sum + (q === "S" ? 1 : q === "s" ? -1 : 0), 0),
        };
      }
      const N = r.pick([200, 400, 600, 800, 1000, 1200, 2000, 3000, 4000, 6000, 10000, 20000]), start = r.pick(["K", "anti-K"] as const), ask = r.pick(["left", "same", "other", "died"] as const), other = start === "K" ? "anti-K" : "K", value = ask === "left" || ask === "died" ? N / 2 : N / 4;
      return {
        question: `A beam begins as ${num(N)} pure ${start} mesons. You wait until the short-lived kind is gone, but not so long that the long-lived kind has begun to die. ${{ left: "How many mesons are left?", same: `How many of them would now act as ${start} in a block of matter?`, other: `How many of them would now act as ${other} in a block of matter?`, died: "How many have died by then?" }[ask]}`,
        right: { value, why: ask === "left" || ask === "died" ? `Each meson is an equal mixture of the two kinds. Half of them, ${num(N / 2)}, die as the short-lived kind, and as many are left.` : `Half are left, all of the long-lived kind, and that is half K and half anti-K: ${num(N)} ÷ 2 ÷ 2 = ${num(N / 4)}.` },
        wrong: [
          { value: N, why: ask === "other" ? "That is the whole beam. Half of it dies, and the rest is shared by K and anti-K." : ask === "died" ? "Not all of them die in this time. Only half of every meson's state belongs to the kind that dies quickly." : "The beam does not stay as it was. Half of every meson's state belongs to the kind that dies quickly.", mistake: "one-part-only", work: [`All ${num(N)}`] },
          { value: value === N / 2 ? N / 4 : N / 2, why: value === N / 2 ? "You took a half once too often. The question is not yet about K and anti-K." : "That many are left. But they are of the long-lived kind, and only half of those answer in this way.", mistake: value === N / 2 ? "wrong-combining" : "stopped-early", work: [value === N / 2 ? `${num(N)} ÷ 2 ÷ 2 = ${num(N / 4)}` : `${num(N)} ÷ 2 = ${num(N / 2)}`] },
          ...(ask === "left" || ask === "died" ? [] : [{ value: ask === "same" ? (3 * N) / 4 : N / 8, why: ask === "same" ? "You counted the half that has died as if it were still there." : "You took a half once too often. First half of the beam dies, then the rest is shared once.", mistake: "wrong-combining", work: [ask === "same" ? `${num(N)} − ${num(N / 4)} = ${num((3 * N) / 4)}` : `${num(N)} ÷ 8 = ${num(N / 8)}`] }]),
        ],
        typed: { unit: "mesons", hint: `${start === "K" ? "A K" : "An anti-K"} is an equal mixture of the short-lived and the long-lived kind. And what is the long-lived kind made of?` },
        solution: [`A pure ${start} is half short-lived and half long-lived. After the wait ${num(N / 2)} have died and ${num(N / 2)} are left.`, ask === "left" || ask === "died" ? `So the answer is ${num(N / 2)}. ${ask === "left" ? "All of them are of the long-lived kind." : "Nearly all of them died into two pions."}` : `Those are all of the long-lived kind, which is half K and half anti-K. So ${num(N / 2)} ÷ 2 = ${num(N / 4)} act as ${ask === "same" ? start : other}.`],
        sense: "It is like slanted light that meets an upright filter: every change of the question halves the number.",
        proof: () => { const [k, a] = wait(start === "K" ? [1, 0] : [0, 1]), rest = k * k + a * a; return N * { left: rest, died: 1 - rest, same: start === "K" ? k * k : a * a, other: start === "K" ? a * a : k * k }[ask]; },
      };
    }
    if (level === 2) {
      const t = r.int(1, 6), real = r.chance(0.4), drift = real ? 27 : r.pick([15, 40, 50, 60, 75, 90, 120]), anti = r.chance(0.6), s = anti ? -1 : 1, short = Math.exp(-t / 2), angle = drift * t, cosine = angle % 180 === 90 ? 0 : Math.cos((angle * Math.PI) / 180), chance = (sign: number, c = cosine) => 25 * (1 + short * short + sign * 2 * short * c), value = chance(s);
      if (value < 2) return null;
      const which = anti ? "is found as an anti-K" : "is still found as a K";
      return {
        question: `${real ? "A beam starts as pure K. In each short lifetime the hands of the two kinds drift apart by 27°" : `In a thought experiment a meson behaves like the K, but in each short lifetime the hands of its two kinds drift apart by ${drift}°. The beam starts as pure K`}. What is the chance, in percent, that a meson ${which} after ${t} short lifetime${t > 1 ? "s" : ""}? (The chance is ¼ (1 + e^(−t) ${anti ? "−" : "+"} 2 e^(−t/2) cos α). Here t counts the short lifetimes, and α is the angle between the hands.)`,
        right: { value, why: `e^(−${t}) = ${num(short * short, 4)}, e^(−${num(t / 2)}) = ${num(short, 4)}, and the angle is ${t} × ${drift}° = ${angle}° with the cosine ${num(cosine, 4)}. Together: ${num(value)} percent.` },
        wrong: [
          { value: chance(-s), why: `That is the chance to find it as ${anti ? "a K" : "an anti-K"}. The sign in front of the cosine decides between the two.`, mistake: "wrong-side", work: [`¼ (1 + ${num(short * short, 4)} ${anti ? "+" : "−"} 2 × ${num(short, 4)} × ${minus(cosine)}) = ${num(chance(-s) / 100)}`] },
          { value: chance(s, 1), why: "You left out the drift. While they fade, the two hands also turn away from each other.", mistake: "one-part-only", work: [`¼ (1 + ${num(short * short, 4)} ${anti ? "−" : "+"} 2 × ${num(short, 4)}) = ${num(chance(s, 1) / 100)}`] },
          { value: chance(0), why: "You added the two squares and left out the middle term. The two kinds are parts of one state, so their amplitudes are put together before squaring.", mistake: "wrong-combining", work: [`¼ (1 + ${num(short * short, 4)}) = ${num(chance(0) / 100)}`] },
          { value: 4 * value, why: "The ¼ is missing. Each kind has only half of the amplitude for this answer.", mistake: "stopped-early", work: [`1 + ${num(short * short, 4)} ${anti ? "−" : "+"} 2 × ${num(short, 4)} × ${minus(cosine)} = ${num((4 * value) / 100)}`] },
        ],
        typed: { unit: "%", hint: "Work out three things first: how much of the quick kind is left, how long its arrow is, and by what angle the hands have drifted apart in all this time." },
        solution: [`The arrow of the long-lived kind keeps its length 1. The arrow of the short-lived kind has shrunk to e^(−${num(t / 2)}) = ${num(short, 4)}, and its square is ${num(short * short, 4)}.`, `The angle between them is ${t} × ${drift}° = ${angle}°, and its cosine is ${num(cosine, 4)}.`, `The middle term: 2 × ${num(short, 4)} × ${minus(cosine)} = ${num(2 * short * cosine, 4)}.`, `¼ × (1 + ${num(short * short, 4)} ${anti ? "−" : "+"} ${minus(2 * short * cosine)}) = ${num(value / 100)}, or ${num(value)} percent.`],
        sense: `Much later it goes to 25 percent for both. ${t < 4 ? "But the short-lived kind is not gone yet, so the swinging still counts." : "After this time it is not far from there."}`,
        // The law of change itself, with the road through two pions: iħ dC₁/dt = w (C₁ + C₂), and the same for C₂.
        proof: () => {
          const a = (drift * Math.PI) / 180, steps = 4000, dt = t / steps, rate = ([p, q, u, v]: number[]) => { const [x, y] = [p + u, q + v], [re, im] = [(-0.5 * x + a * y) / 2, (-0.5 * y - a * x) / 2]; return [re, im, re, im]; };
          let z = [1, 0, 0, 0];
          for (let i = 0; i < steps; i++) { const k = rate(z), m = rate(z.map((q, j) => q + (k[j] * dt) / 2)); z = z.map((q, j) => q + m[j] * dt); }
          return 100 * (anti ? z[2] ** 2 + z[3] ** 2 : z[0] ** 2 + z[1] ** 2);
        },
      };
    }
    const N = r.pick([400, 800, 1000, 1600, 2000, 3200, 4800, 6400, 10000, 16000]);
    if (r.chance(0.5)) {
      const f = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]), p = f * f, short = r.chance(0.65), value = N * ((short ? 1 - f : 1 + f) / 2) ** 2;
      if (value < 5 || Math.abs(value - Math.round(value)) > 1e-6) return null;
      return {
        question: `${num(N)} long-lived mesons fly into a block of matter. It lets every K pass, but only ${num(100 * p)} percent of the anti-K, and it turns neither of the two hands. How many mesons of the ${short ? "short-lived" : "long-lived"} kind come out behind it? (Long-lived = (K − anti-K)/√2, short-lived = (K + anti-K)/√2.)`,
        right: { value, why: `The amplitude of the anti-K shrinks to √${num(p)} = ${f} of itself. So the amplitude for ${short ? "short-lived" : "long-lived"} is (1 ${short ? "−" : "+"} ${f})/2 = ${num((short ? 1 - f : 1 + f) / 2)}, and squared that is ${num(value / N)}.` },
        wrong: [
          { value: N * ((short ? 1 - p : 1 + p) / 2) ** 2, why: `You used ${num(100 * p)} percent as an amplitude. It is a share of the particles, so a chance. The amplitude is its root.`, mistake: "not-squared", work: [`((1 ${short ? "−" : "+"} ${num(p)})/2)² = ${num(((short ? 1 - p : 1 + p) / 2) ** 2)}`] },
          { value: (N * (1 + p)) / 4, why: "You counted K and anti-K separately and took half of each. But both are parts of one state, so their amplitudes are added first.", mistake: "wrong-combining", work: [`${num(N / 2)} + ${num((N * p) / 2)} = ${num((N * (1 + p)) / 2)}`, `${num((N * (1 + p)) / 2)} ÷ 2 = ${num((N * (1 + p)) / 4)}`] },
          { value: N * ((short ? 1 + f : 1 - f) / 2) ** 2, why: `That is how many come out ${short ? "long-lived" : "short-lived"}.`, mistake: "wrong-side", work: [`((1 ${short ? "+" : "−"} ${f})/2)² = ${num(((short ? 1 + f : 1 - f) / 2) ** 2)}`] },
          { value: (N * (1 + p)) / 2, why: "That is how many mesons come out in all, of both kinds together.", mistake: "stopped-early", work: [`${num(N)} × (1 + ${num(p)})/2 = ${num((N * (1 + p)) / 2)}`] },
        ],
        typed: { unit: "mesons", hint: "Write the beam as K and anti-K. The block shrinks one of the two amplitudes. Then ask how much of the wanted kind is in what is left." },
        solution: [`In front of the block the amplitudes are 1/√2 for K and −1/√2 for anti-K.`, `The block lets ${num(100 * p)} percent of the anti-K pass. That is a chance, so the amplitude shrinks by √${num(p)} = ${f}. Now it is 1/√2 and −${f}/√2.`, `The amplitude for ${short ? "short-lived" : "long-lived"} is ${short ? "the sum" : "the difference"} of the two, once more divided by √2: (1 ${short ? "−" : "+"} ${f})/2 = ${num((short ? 1 - f : 1 + f) / 2)}.`, `Squared: ${num(value / N)}. Of ${num(N)} mesons that is ${num(value)}.`],
        sense: short ? "The short-lived kind had died out long before, and here it is again. A block that treated both alike would bring none back." : "The long-lived kind loses some, but it is still the larger part.",
        proof: () => { const [k, a] = block([Math.SQRT1_2, -Math.SQRT1_2], f), all = k * k + a * a, stays = wait([k, a]), long = stays[0] ** 2 + stays[1] ** 2; return N * (short ? all - long : long); },
      };
    }
    const blocks = r.pick([1, 1, 2]), ask = r.pick(["anti", "K", "left"] as const), rounds = blocks + 1, left = N / 2 ** (2 * blocks + 1), value = ask === "left" ? left : left / 2;
    if (value < 5 || !Number.isInteger(value)) return null;
    const last = { anti: "How many would act as anti-K at this moment?", K: "How many would act as K at this moment?", left: "How many mesons are left at this moment?" }[ask];
    return {
      question: `${num(N)} pure K mesons start out. You wait until the short-lived kind has died. A block of matter swallows all the anti-K and lets all the K pass. You wait again until the short-lived kind has died.${blocks === 2 ? " A second block swallows the anti-K again, and you wait once more." : ""} The long-lived kind does not die in this time. ${last}`,
      right: { value, why: `Every wait leaves half, and every block leaves half. That makes ${rounds} waits and ${blocks} block${blocks > 1 ? "s" : ""}, so ${num(N)} ÷ ${2 ** (2 * blocks + 1)} = ${num(left)} are left${ask === "left" ? "" : `, and half of them act as ${ask === "K" ? "K" : "anti-K"}`}.` },
      wrong: [
        { value: ask === "left" ? N / 2 : N / 4, why: "That is right after the first wait. The block and the second wait each take their half as well.", mistake: "stopped-early", work: [ask === "left" ? `${num(N)} ÷ 2 = ${num(N / 2)}` : `${num(N)} ÷ 2 ÷ 2 = ${num(N / 4)}`] },
        { value: ask === "left" ? N / 2 ** (blocks + 1) : N / 2 ** (blocks + 2), why: "You thought that behind the block nothing dies any more. But the K that come out of it are again half short-lived.", mistake: "one-part-only", work: ["The short-lived kind has died out already."] },
        { value: ask === "left" ? left / 2 : left, why: ask === "left" ? "You took a half once too often. The question is not about K and anti-K at the end." : "That many are left. Only half of them answer in this way.", mistake: ask === "left" ? "wrong-combining" : "stopped-early", work: [ask === "left" ? `${num(left)} ÷ 2 = ${num(left / 2)}` : `${num(N)} ÷ ${2 ** (2 * blocks + 1)} = ${num(left)}`] },
      ],
      typed: { unit: "mesons", hint: "Go through it step by step, and write down after each step what the beam is made of. What comes out of a block is pure K again." },
      solution: [
        `First wait: a K is half short-lived, so ${num(N / 2)} are left, all long-lived.`,
        `Block: the long-lived kind is half K and half anti-K. The K pass, ${num(N / 4)} of them, and they are pure K again.`,
        `Second wait: half of these die, and ${num(N / 8)} long-lived ones are left.`,
        ...(blocks === 2 ? [`The second block leaves ${num(N / 16)} pure K, and the last wait ${num(N / 32)} long-lived ones.`] : []),
        ask === "left" ? `So ${num(left)} are left.` : `The long-lived kind is half K and half anti-K: ${num(left)} ÷ 2 = ${num(left / 2)}.`,
      ],
      sense: "It is a row of filters that stand at 45° to each other. Every one asks anew, and every one takes half.",
      proof: () => { let z = wait([1, 0]); for (let i = 0; i < blocks; i++) z = wait(block(z, 0)); return N * { anti: z[1] ** 2, K: z[0] ** 2, left: z[0] ** 2 + z[1] ** 2 }[ask]; },
    };
  },
};

const GOLDEN = (1 + Math.sqrt(5)) / 2;

const ringsAndRows: Idea = {
  id: "rings-and-rows", name: "Three states and more",
  spot: "More than two equal states are linked in a ring, a row or around a center, and a level is asked. Or some levels are known and another is missing.",
  teach: [
    "Children stand in a ring, and each swings an arm. Everybody watches the two neighbors and is urged on by them. If all swing together, each one gets the full help of both. In a row the child at the end has only one neighbor, so the swinging there is weaker. The ring gets more out of the same links than the row.",
    "In the language of the law: a home with the amplitude a is fed by its neighbors. For a steady state the sum must fit, E a = E₀ a − A × (amplitudes of the neighbors). In the ring all amplitudes can be equal, each home has two neighbors, and so E = E₀ − 2A. With 10 homes or 100 it is the same.",
    "In a row of three, equal amplitudes do not work. Let the ends have 1 and the middle m. The middle gets 2, an end gets only m. For both to fit, m/1 must be the same as 2/m, so m² = 2. Then E = E₀ − 1.41 A. That is better than a pair with 1 A, and not as good as the ring with 2 A.",
    "And a check that costs nothing: all levels together make the sum of the diagonal. What some levels gain, others must lose. For the ring of three: −2A, +A and +A.",
  ],
  see: {
    demo: { plot: "ringlevels" },
    guess: "The corners of the shape stand at the heights of the levels. A ring of 3 has its lowest level at −2, and what about a ring of 8? Does it get lower with more atoms? And where is the highest corner of the ring of 3?",
    saw: "The lowest corner is always at −2, for every ring, since each home has two neighbors. The ring of 3 has its two upper corners at +1 only. Rings with an even number reach up to +2, because there the amplitudes can change their sign from home to home.",
  },
  plan: [
    "Draw the homes as dots and the links as lines.",
    "Ring: equal amplitudes fit, and the lowest level is E₀ − 2A.",
    "Row or star: homes that are alike get the same amplitude. Write one line of the law for each kind, or use the determinant with x = E₀ − E.",
    "Solve for x. The largest x gives the lowest level, E = E₀ − x.",
    "Check with the sum: all levels together make the sum of the diagonal.",
  ],
  say: {
    ask: "Why does a ring of three get lower than a row of three, though the links are equally strong?",
    points: ["Each home is fed by its neighbors, and the energy falls with what is sent in", "In a ring every home has two neighbors", "In a row the two ends have only one", "The number of neighbors counts, and not the number of homes"],
    model: "The energy of a home falls by what its neighbors send in. In a ring each home has two neighbors, so all three get the full help, and the level is two links lower. In a row only the middle one has two. The ends have one each, so they take part less, and the lowest level is only 1.41 links down. It is the number of neighbors that counts, not the number of homes.",
  },
  step: "Work one through: three in a ring",
  before: { lesson: "two-states", what: "two equal states with a link, and the levels E₀ − A and E₀ + A" },
  make: (r, level): Made | null => {
    const E0 = r.int(6, 30), A = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), cents = (x: number) => Math.round(100 * x) / 100, at = (x: number) => E0 - x * A, shown = (x: number) => num(E0 - Math.sign(x) * cents(Math.abs(x) * A), 5);
    const [thing, homes, small] = r.pick([["An electron can sit at any of", "equal atoms", false], ["An extra charge can sit at any of", "equal atoms", false], ["An electron can sit in any of", "equal boxes on a chip", true], ["One turned spin can sit at any of", "equal atoms of a magnet", true]] as const);
    const eV = small && level < 3 ? "thousandths of an eV" : "eV", line = (x: number, name: string) => `${E0} ${x < 0 ? "+" : "−"} ${name} = ${shown(x)}`;
    if (at(2.2) < 1) return null;
    if (level === 1) {
      if (r.chance(0.35)) {
        const n = 3, all = [r.int(2, 24), r.int(2, 24), r.int(2, 24)], diagonal = [r.int(3, 20), r.int(3, 20)], sum = all.reduce((a, b) => a + b, 0), lastOne = sum - diagonal[0] - diagonal[1], known = all.slice(0, 2).toSorted((a, b) => a - b), missing = all[2];
        const given = [...diagonal, lastOne], partial = sum - known[1];
        // The levels of a real table spread at least as far as its diagonal.
        if (lastOne < 2 || new Set(all).size < 3 || Math.max(...all) <= Math.max(...given) || Math.min(...all) >= Math.min(...given)) return null;
        return {
          question: `A table for three states has the numbers ${given.join(", ")} on its diagonal, and there are links. Two of its levels are ${known.join(" and ")}, all in ${eV}. What is the third?`,
          right: { value: missing, why: `All levels together make the sum of the diagonal, ${sum}. So the third is ${sum} − ${known.join(" − ")} = ${missing}.` },
          wrong: [
            { value: sum / n, why: "That is the average of the diagonal. The levels are not all equal, only their sum is fixed.", mistake: "stopped-early", work: [`${sum} ÷ ${n} = ${num(sum / n)}`] },
            { value: partial, why: `You took away only one of the levels that are known.`, mistake: "one-part-only", work: [`${sum} − ${known[1]} = ${partial}`] },
            { value: sum, why: "That is the sum of all three levels. Two of them are known, so take them away.", mistake: "stopped-early", work: [`${given.join(" + ")} = ${sum}`] },
          ],
          typed: { unit: eV, hint: "Whatever the links are, one thing about the levels is fixed by the diagonal alone." },
          solution: [`Whatever the links are, the levels add up to the sum of the diagonal: ${given.join(" + ")} = ${sum}.`, `Take away the two that are known: ${sum} − ${known.join(" − ")} = ${missing}.`],
          sense: "Links push levels apart, but what one gains another must lose.",
          proof: () => { let total = 0; for (const g of given) for (let i = 0; i < g * 2; i++) total += 0.5; for (const k of known) for (let i = 0; i < k * 2; i++) total -= 0.5; return total; },
        };
      }
      const n = r.pick([3, 4, 5, 6, 8]), top = r.chance(0.4), x = top ? (n === 3 ? -1 : -2) : 2;
      if (top && n === 5) return null;
      const count = { 3: "three", 4: "four", 5: "five", 6: "six", 8: "eight" }[n];
      return {
        question: `${thing} ${count} ${homes}, which form a ring. At one of them alone the energy would be ${E0}, and the link to each neighbor is −${num(A)}, in ${eV}. What is the ${top ? "highest" : "lowest"} level?${top && n > 3 ? " (Let the amplitude change its sign from home to home.)" : top ? " (The three levels add up to three times the energy at one home.)" : ""}`,
        right: { value: at(x), why: top ? (n === 3 ? `The lowest level is E₀ − 2A = ${num(at(2))}, and the other two are equal. For the sum ${3 * E0} each must be ${num(at(-1))}.` : `Both neighbors have the opposite sign, so the two links raise the energy: ${line(-2, `2 × ${num(A)}`)}.`) : `With equal amplitudes each home is fed by two neighbors: ${line(2, `2 × ${num(A)}`)}.` },
        wrong: [
          { value: at(x / 2), why: top && n === 3 ? "You shared out only half of what the lowest level gains. The other two must make up for all of it." : "You counted one neighbor. In a ring every home has two.", mistake: "one-part-only", work: [line(x / 2, num(Math.abs(x / 2) * A))] },
          { value: top ? at(2) : at(n === 3 ? -1 : -2), why: `That is the ${top ? "lowest" : "highest"} level.`, mistake: "wrong-side", work: [top ? line(2, `2 × ${num(A)}`) : line(n === 3 ? -1 : -2, n === 3 ? num(A) : `2 × ${num(A)}`)] },
          { value: top ? at(-n) : at(n), why: `You counted a link for each of the ${n} homes. What feeds a home are only its two neighbors.`, mistake: "wrong-combining", work: [line(top ? -n : n, `${n} × ${num(A)}`)] },
          { value: E0, why: "That is the energy at one home alone. The links have been left out.", mistake: "one-part-only", work: [`E₀ = ${E0}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: eV, hint: "Write one line of the law for one home. What do its two neighbors send in?" },
        solution: top ? (n === 3 ? [`With equal amplitudes the lowest level is ${line(2, `2 × ${num(A)}`)}.`, `All three levels make 3 × ${E0} = ${3 * E0}. The other two are equal, so each is (${3 * E0} − ${num(at(2))}) / 2 = ${num(at(-1))}.`] : [`Let the amplitude be plus, minus, plus, minus around the ring. With ${n} homes this fits.`, "Each home has two neighbors with the opposite sign, and the link −A turns both of them around. So they raise the energy.", `${line(-2, `2 × ${num(A)}`)}.`]) : ["The ring looks the same from every home, so try equal amplitudes.", `Then each line of the law says E = E₀ − A − A, because every home has two neighbors.`, `${line(2, `2 × ${num(A)}`)}.`],
        sense: top ? (n === 3 ? "In a ring of three the signs cannot change from home to home, so it does not get as high as a ring of four." : "It lies as far above the middle as the lowest level lies below it.") : `The number of homes does not matter. A ring of a hundred has its lowest level at ${num(at(2))} too.`,
        proof: () => (top ? highest : lowest)(linked(n, E0, -A, ringPairs(n))),
      };
    }
    if (level === 2) {
      const n = r.pick([3, 4]), top = r.chance(0.35), f = n === 3 ? Math.SQRT2 : GOLDEN, x = top ? -f : f, word = n === 3 ? "three" : "four";
      if (Math.abs(f * A) < 0.12 * E0) return null;
      const given = n === 3 ? "x³ − 2A² x = 0" : "x⁴ − 3A² x² + A⁴ = 0";
      return {
        question: `${thing} ${word} ${homes}, which stand in a row. Neighbors are linked with −${num(A)}, and the ends are not linked to each other. At one of them alone the energy would be ${E0}, all in ${eV}. What is the ${top ? "highest" : "lowest"} level?${n === 4 ? ` (With x = E₀ − E the determinant gives ${given}.)` : ""}`,
        right: { value: at(x), why: n === 3 ? `x² = 2A², so x = ±1.414 × ${num(A)} = ±${num(cents(f * A), 5)}. The ${top ? "highest" : "lowest"} level is ${line(x, num(cents(f * A), 5))}.` : `x² = A² (3 + √5)/2, so x = ±1.618 × ${num(A)} = ±${num(cents(f * A), 5)}. The ${top ? "highest" : "lowest"} level is ${line(x, num(cents(f * A), 5))}.` },
        wrong: [
          { value: at(2 * Math.sign(x)), why: "That is the rule for a ring, where every home has two neighbors. The ends of a row have only one.", mistake: "ring-for-row", work: [line(2 * Math.sign(x), `2 × ${num(A)}`)] },
          { value: at(Math.sign(x)), why: "That is a pair, with one neighbor for each. In the middle of the row there are two.", mistake: "one-part-only", work: [line(Math.sign(x), num(A))] },
          { value: at(-x), why: `That is the ${top ? "lowest" : "highest"} level.`, mistake: "wrong-side", work: [line(-x, num(cents(f * A), 5))] },
          { value: E0 - (Math.sign(x) * (f * A) ** 2), why: "You forgot the root. The determinant gives x², and x itself has to be taken from the energy.", mistake: "stopped-early", work: [`x² = ${num((f * A) ** 2)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: eV, hint: n === 3 ? "Let the ends have the amplitude 1 and the middle m. Write the line for an end and the line for the middle. Both must give the same E." : "Take x² as the unknown. You get two answers for it, and the larger one belongs to the lowest and the highest level." },
        solution: n === 3
          ? ["Write x for E₀ − E. The two ends are alike, so give them the amplitude 1 and the middle m.", "An end is fed by the middle alone: x = A m. The middle is fed by both ends: x m = 2A.", `Put the first into the second: x² = 2A², so x = ±√2 × ${num(A)} = ±${num(cents(f * A), 5)}. (The third answer is x = 0.)`, `The ${top ? "highest" : "lowest"} level has the ${top ? "negative" : "positive"} x: ${line(x, num(cents(f * A), 5))}.`]
          : ["Take x² as the unknown in x⁴ − 3A² x² + A⁴ = 0.", `x² = A² × (3 ± √5)/2. The larger one is 2.618 × ${num(A * A)} = ${num(f * f * A * A)}.`, `Its root is x = ±${num(cents(f * A), 5)}.`, `The ${top ? "highest" : "lowest"} level has the ${top ? "negative" : "positive"} x: ${line(x, num(cents(f * A), 5))}.`],
        sense: `It lies between a pair, ${num(at(Math.sign(x)))}, and a ring, ${num(at(2 * Math.sign(x)))}, as it should.`,
        proof: () => (top ? highest : lowest)(linked(n, E0, -A, rowPairs(n))),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const n = r.pick([3, 4, 5, 6]), x = Math.sqrt(n), word = { 3: "three", 4: "four", 5: "five", 6: "six" }[n];
      if (at(n) < 1 || x * A < 0.1 * E0) return null;
      return {
        question: `One place in the middle is linked to ${word} others around it with −${num(A)} eV each. The ${word} outer ones are not linked to each other. All places are alike, with ${E0} eV each. What is the lowest level?`,
        right: { value: at(x), why: `Give the outer ones the amplitude 1 and the middle m. Then x = A m and x m = ${n} A, so x² = ${n} A² and x = √${n} × ${num(A)} = ${num(cents(x * A), 5)}.` },
        wrong: [
          { value: at(n), why: `You gave all places equal amplitudes and counted the ${n} links of the middle. But an outer one has only one neighbor, so its line gives another energy.`, mistake: "ring-for-row", work: [line(n, `${n} × ${num(A)}`)] },
          { value: at(1), why: "You counted one link, as in a pair. The middle is fed from all sides.", mistake: "one-part-only", work: [line(1, num(A))] },
          { value: at(2), why: "That is the rule for a ring, with two neighbors for every home. Here the middle has more and the others have one.", mistake: "ring-for-row", work: [line(2, `2 × ${num(A)}`)] },
          { value: at(-x), why: "That is the highest level. For the lowest one take x away from E₀.", mistake: "wrong-side", work: [line(-x, num(cents(x * A), 5))] },
        ],
        typed: { unit: eV, hint: "The outer places are all alike, so they have the same amplitude. Write one line for an outer place and one for the middle." },
        solution: [`Write x for E₀ − E. The outer places are alike: amplitude 1 for each, and m for the middle.`, "An outer place is fed by the middle alone: x = A m.", `The middle is fed by all ${word}: x m = ${n} A.`, `Put them together: x² = ${n} A², so x = √${n} × ${num(A)} = ${num(cents(x * A), 5)}.`, `The lowest level is ${line(x, num(cents(x * A), 5))} eV.`],
        sense: n === 4 ? "Here the middle has four neighbors and the others one, and it comes out like a ring with two for each." : `The middle has ${n} neighbors and the others one. The result, √${n} = ${num(x)}, lies between the two.`,
        proof: () => lowest(linked(n + 1, E0, -A, Array.from({ length: n }, (_, i) => [0, i + 1] as const))),
      };
    }
    if (kind === 1) {
      const [p, q, c] = r.pick(TRIPLES.filter((t) => t[2] < 18)), k = r.pick([0.2, 0.25, 0.5]), [a, b, x] = [p * k, q * k, c * k].map((v) => round(v, 4)), base = r.int(8, 30);
      if (base - a - b < 1 || x < 0.12 * base) return null;
      return {
        question: `Three equal places stand in a row, each with ${base} eV. The middle one is linked to the left one with −${num(a)} eV and to the right one with −${num(b)} eV. The two ends are not linked. What is the lowest level?`,
        right: { value: base - x, why: `There is no round trip, only two trades: x³ − (${num(a)}² + ${num(b)}²) x = 0. So x = √(${num(a * a, 4)} + ${num(b * b, 4)}) = ${num(x)}, and ${base} − ${num(x)} = ${num(base - x)}.` },
        wrong: [
          { value: base - a - b, why: "You let both links give their full share to the middle. But then the lines for the two ends do not fit. The squares add.", mistake: "added-plainly", work: [`${base} − ${num(a)} − ${num(b)} = ${num(base - a - b)}`] },
          { value: base - Math.max(a, b), why: "You used the stronger link alone. The other one helps as well.", mistake: "one-part-only", work: [`${base} − ${num(Math.max(a, b))} = ${num(base - Math.max(a, b))}`] },
          { value: base - x * x, why: "That is E₀ minus x². The root is missing.", mistake: "stopped-early", work: [`x² = ${num(x * x, 4)}`] },
          { value: base + x, why: "That is the highest level.", mistake: "wrong-side", work: [`${base} + ${num(x)} = ${num(base + x)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: eV, hint: "Write the determinant for three. H₁₃ is zero, so the round trips are gone. What is left?" },
        solution: ["All three d's are equal. Call them x = E₀ − E.", `The ends are not linked, so both round trips drop out. Left are x³ and two trades: x³ − ${num(b)}² x − ${num(a)}² x = 0.`, `One answer is x = 0. For the others x² = ${num(a * a, 4)} + ${num(b * b, 4)} = ${num(x * x, 4)}, so x = ±${num(x)}.`, `The lowest level is ${base} − ${num(x)} = ${num(base - x)} eV.`],
        sense: `The levels are ${num(base - x)}, ${base} and ${num(base + x)}. They add up to ${3 * base}, as they must.`,
        proof: () => lowest([[base, -a, 0], [-a, base, -b], [0, -b, base]]),
      };
    }
    const U = r.pick([2, 3, 4, 5, 6, 8]), base = r.int(8, 24), D = U / 2, L = Math.hypot(D, Math.SQRT2 * A), value = base + D - L;
    if (value < 1.5 || L - D < 0.08 * base) return null;
    return {
      question: `Three places stand in a row. The two ends have ${base} eV each, but the middle one costs ${U} eV more. Each end is linked to the middle with −${num(A)} eV. What is the lowest level?`,
      right: { value, why: `The two ends act together as one state, (left + right)/√2, linked to the middle with √2 × ${num(A)} = ${num(Math.SQRT2 * A, 4)}. For ${base} and ${base + U} with this link the lower level is ${num(base + D)} − √(${num(D)}² + ${num(2 * A * A)}) = ${num(value, 4)}.` },
      wrong: [
        { value: base + D - Math.hypot(D, A), why: "You linked the middle to one end only. Both ends feed it, and together their link is √2 times as strong.", mistake: "one-part-only", work: [`${num(base + D)} − √(${num(D)}² + ${num(A)}²) = ${num(base + D - Math.hypot(D, A), 4)}`] },
        { value: base - Math.SQRT2 * A, why: `That is the row of three equal places. Here the middle costs ${U} eV more.`, mistake: "one-part-only", work: [`${base} − 1.414 × ${num(A)} = ${num(base - Math.SQRT2 * A, 4)}`] },
        { value: base + D - Math.hypot(D, 2 * A), why: `You let the two links add plainly to ${num(2 * A)}. For the mixture (left + right)/√2 it is √2 × ${num(A)}.`, mistake: "added-plainly", work: [`${num(base + D)} − √(${num(D)}² + ${num(2 * A)}²) = ${num(base + D - Math.hypot(D, 2 * A), 4)}`] },
        { value: base + D + L, why: "That is the highest level.", mistake: "wrong-side", work: [`${num(base + D)} + ${num(L, 4)} = ${num(base + D + L, 4)}`] },
      ],
      typed: { unit: eV, hint: "The two ends are alike. Take them together as one state, half left and half right, and you have a problem with two states." },
      solution: [
        "The ends are alike, so in the lowest state they have the same amplitude. Call a their common state, (left + right)/√2.",
        `The link from a to the middle is the sum of both links divided by √2: 2 × ${num(A)}/√2 = ${num(Math.SQRT2 * A, 4)}.`,
        `Now it is a problem with two states: ${base} and ${base + U}, with the average ${num(base + D)} and half the difference ${num(D)}.`,
        `The lower level is ${num(base + D)} − √(${num(D)}² + ${num(Math.SQRT2 * A, 4)}²) = ${num(base + D)} − ${num(L, 4)} = ${num(value, 4)} eV.`,
      ],
      sense: `It lies below the ${base} of the ends. The costly middle still helps, because it links them.`,
      proof: () => lowest([[base, -A, 0], [-A, base + U, -A], [0, -A, base]]),
    };
  },
};

export const coach: LessonCoach = {
  lesson: "more-two-states", mistakes, ideas: [littleTables, orderMatters, levelsAndShares, onePhoton, circularLight, strangeMesons, ringsAndRows],
  questions: {
    // Some two-state system has H₁₁ = 7, H₂₂ = 3 and no links.
    "15ankkg": {
      idea: "little-tables", level: 1, options: [{ mistake: "one-part-only", work: ["The 7 went to σz and the 3 to σx.", "The table 1 was left out."] }, { mistake: "half-the-gap", work: ["7 + 3 = 10", "7 − 3 = 4"] }, null],
      solution: ["There are no links, so σx and σy are not needed. Only 1 and σz have numbers on the diagonal.", "1 has the same sign at both places, so it carries the average: (7 + 3)/2 = 5.", "σz has 1 and −1, so it carries half the difference: (7 − 3)/2 = 2.", "Check: 5 + 2 = 7 and 5 − 2 = 3."],
      sense: "Shift the whole system by 5, and all that is left is a spin in a field that points along z.",
    },
    // The order of σx and σz matters. What does this tell you about a real spin?
    wtf5zn: {
      idea: "order-matters", level: 2, options: [null, { mistake: "order-is-free" }, { mistake: "order-is-free" }],
      solution: ["If a spin had a sure answer along x, σx would only multiply its state by a number, +1 or −1. The same with σz for a sure answer along z.", "With sure answers for both, the order could not matter, because numbers can be exchanged.", "But σxσz and σzσx differ by a sign for every state. So there is no state with both answers.", "A spin that is surely up along z gives +1 or −1 along x with equal chance."],
      sense: "You have seen it with real atoms: up, then sorted sideways, then sorted upright again, and half of them are down.",
    },
    // An atom has H₁₁ = 9, H₂₂ = 3 and links of 4. What is its upper level?
    z9zvz6: {
      idea: "levels-and-shares", level: 1,
      typed: [
        { value: 13, why: "You added half the difference and the link plainly. They are the short sides of a right triangle.", mistake: "added-plainly", work: ["6 + 3 + 4 = 13"] },
        { value: 5, why: "That is how far the level lies from the average. The average of 6 is still missing.", mistake: "stopped-early", work: ["√(3² + 4²) = 5"] },
        { value: 1, why: "That is the lower level. The question asks for the upper one.", mistake: "wrong-side", work: ["6 − 5 = 1"] },
        { value: 9, why: "That is H₁₁. With a link the upper level lies above both numbers on the diagonal.", mistake: "one-part-only", work: ["The larger one of 9 and 3"] },
      ],
      solution: ["The average of the diagonal is (9 + 3)/2 = 6, and half the difference is (9 − 3)/2 = 3.", "The long side over 3 and the link 4 is √(9 + 16) = 5.", "The levels are 6 + 5 = 11 and 6 − 5 = 1. The upper one is 11.", "Check in the equation: (11 − 9)(11 − 3) = 16, and that is 4 × 4."],
      sense: "11 lies above the 9 and 1 lies below the 3. The link has pushed them apart, and their sum is still 12.",
    },
    // The same atom sits in its upper state, with E = 11. What is the chance to find it in state 1?
    "9usj2p": {
      idea: "levels-and-shares", level: 2,
      typed: [
        { value: 66.7, why: "You shared out by the amplitudes, 1 to 0.5. The chances are their squares, 1 to 0.25.", mistake: "not-squared", work: ["1/(1 + 0.5) = 0.667"] },
        { value: 20, why: "That is the chance for state 2. The upper state leans toward state 1, which has the higher energy.", mistake: "wrong-side", work: ["0.25/1.25 = 0.2"] },
        { value: 25, why: "0.25 is how much state 2 has for each part of state 1. It is not yet a share of the whole.", mistake: "stopped-early", work: ["0.5² = 0.25"] },
        { value: 50, why: "Half and half is right only when both states have the same energy on the diagonal. Here they have 9 and 3.", mistake: "one-part-only", work: ["Two linked states, so half and half"] },
      ],
      solution: ["The first line of the law is (E − H₁₁) a₁ = H₁₂ a₂. With the numbers: (11 − 9) a₁ = 4 a₂.", "So a₂/a₁ = 2/4 = 0.5. That is a ratio of amplitudes.", "The chances are as 1 to 0.5² = 0.25. Together that makes 1.25 parts.", "State 1 has 1/1.25 = 0.8 of it, so 80 percent."],
      sense: "The upper state leans toward the costlier place, and that is state 1 with its 9. In the lower state it is the other way around, 20 percent.",
    },
    // A single photon slanted at 45° meets a filter. What happens?
    "1w63zn8": {
      idea: "one-photon", level: 1, options: [{ mistake: "half-photon" }, { mistake: "one-part-only" }, null],
      solution: ["A photon of this color has the energy h f. There is no half of it, unless the color changes, and it does not.", "The amplitude to pass is cos 45° = 0.71, and the chance is the square, ½.", "So each photon goes through whole or is swallowed whole. Nobody can say in advance which."],
      sense: "For a bright beam this chance becomes the share: half of the light gets through.",
    },
    // Of 200 photons slanted at 45°, about how many get through?
    "1fciy3r": {
      idea: "one-photon", level: 1,
      typed: [
        { value: 141.4, why: "You used cos 45° itself. That is the amplitude, and the chance is its square.", mistake: "not-squared", work: ["200 × 0.707 = 141"] },
        { value: 170.7, why: "You halved the angle. That is the rule for a spin one half. For light the angle itself counts.", mistake: "spin-angle", work: ["cos² 22.5° = 0.854", "200 × 0.854 = 171"] },
        { value: 200, why: "All of them would pass only if they were lined up with the filter.", mistake: "one-part-only", work: ["A photon cannot be divided, so all get through."] },
        { value: 50, why: "You squared once too often. cos² 45° is already ½.", mistake: "wrong-combining", work: ["½ × ½ = ¼", "200 ÷ 4 = 50"] },
      ],
      solution: ["Each photon has the amplitude cos 45° = 0.707 to pass.", "The chance is the square, 0.5.", "Of 200 photons about 200 × 0.5 = 100 get through."],
      sense: "It will hardly be exactly 100. Like 200 tosses of a coin, it varies by about 7 to either side.",
    },
    // Upright photons meet a filter turned by 30° and then a filter turned by 90°.
    nwcder: {
      idea: "one-photon", level: 2,
      typed: [
        { value: 0, why: "You measured both angles from upright. But behind the first filter the photons shake along 30°, and from there to 90° it is only 60°.", mistake: "old-direction", work: ["cos² 30° × cos² 90° = 0.75 × 0 = 0"] },
        { value: 50, why: "You took the middle of the two chances. The filters stand one behind the other, so each takes its share of what is left.", mistake: "wrong-combining", work: ["(0.75 + 0.25) / 2 = 0.5"] },
        { value: 75, why: "That is the first filter alone. The second one still has to be passed.", mistake: "stopped-early", work: ["cos² 30° = 0.75"] },
        { value: 25, why: "That is the second step alone. Only 75 percent of the photons get that far.", mistake: "one-part-only", work: ["cos² 60° = 0.25"] },
        { value: 43.3, why: "Those are the amplitudes. Each chance is the square.", mistake: "not-squared", work: ["0.866 × 0.5 = 0.433"] },
      ],
      solution: ["At the first filter the angle is 30°, so 75 percent get through. Now they shake along 30°.", "From there to the second filter, at 90°, it is 90 − 30 = 60°. The chance is cos² 60° = 0.25.", "Each filter takes its share of what is left: 0.75 × 0.25 = 0.1875, or 18.75 percent."],
      sense: "Take the slanted filter away, and nothing gets through at all. It does not only stop photons, it also turns the others.",
    },
    // An R photon meets an ordinary upright filter.
    "1izx2oq": {
      idea: "circular-light", level: 1, options: [{ mistake: "circle-as-line" }, null, { mistake: "circle-as-line" }],
      solution: ["R = (x + i y)/√2. So the amplitude for upright has the size 1/√2, and the chance is ½.", "Turn the filter by any angle. For the filter this is the same as turning the light the other way.", "But a turned R is again an R, only times a hand of length 1. So the chance stays ½."],
      sense: "What comes out is no longer circular. It shakes along the filter, and a second filter could stop it completely.",
    },
    // Light that shakes along a line is swallowed by a black disk. How much angular momentum does each photon bring?
    "1c8ng3q": {
      idea: "circular-light", level: 2, options: [{ mistake: "average-is-answer" }, null, { mistake: "average-is-answer" }],
      solution: ["For its turning along the flight a photon has only two answers: +ħ in the state R and −ħ in the state L.", "Light along a line is x = (R + L)/√2. The amplitudes are 1/√2 each.", "So each photon brings +ħ or −ħ, with the chance ½ for each.", "The average is zero, but no photon ever brings zero."],
      sense: "It is the slanted photon at the filter once more: a whole answer every time, and only the average lies in between.",
    },
    // You start with 1,000 K-mesons and wait until the short-lived kind is gone. How many act as anti-K?
    b6wzdg: {
      idea: "strange-mesons", level: 1,
      typed: [
        { value: 500, why: "That many are left, all of the long-lived kind. But only half of those act as anti-K.", mistake: "stopped-early", work: ["1,000 ÷ 2 = 500"] },
        { value: 0, why: "Nothing has to touch them. A K is a mixture of two kinds, and when one of them has died, what is left is no longer pure K.", mistake: "must-be-hit", work: ["They started as K, so they stay K."] },
        { value: 1000, why: "Half of the beam dies as the short-lived kind, and the rest is shared by K and anti-K.", mistake: "one-part-only", work: ["All of them change over."] },
        { value: 125, why: "You took a half once too often. Half of the beam dies, and then the rest is shared once.", mistake: "wrong-combining", work: ["1,000 ÷ 2 ÷ 2 ÷ 2 = 125"] },
      ],
      solution: ["A K is an equal mixture of the short-lived and the long-lived kind. So half of them die early, and 500 are left.", "These are all of the long-lived kind. That is an equal mixture of K and anti-K.", "So a block of matter finds 250 K and 250 anti-K."],
      sense: "In the formula all terms with e are gone after a long time, and ¼ is left. A quarter of 1,000 is 250.",
    },
    // A slow beam of pure K never makes a Λ close to its source. Farther along, some do. Why?
    "2pv0fk": {
      idea: "strange-mesons", level: 2, options: [null, { mistake: "must-be-hit" }, { mistake: "must-be-hit" }],
      solution: ["A Λ has S = −1, and a proton has S = 0. The strong force keeps the total, so only something with S = −1 can make a Λ. An anti-K can, and a K with S = +1 cannot.", "Near the source the beam is pure K, so there is no Λ.", "But K and anti-K are linked, since both can turn into two pions. A pure K is a mixture of a short-lived and a long-lived kind.", "As the short-lived part dies and the hands drift apart, an amplitude for anti-K appears. So farther along some of the mesons make a Λ."],
      sense: "It happens in empty space, just as ammonia turns over without anybody touching it.",
    },
    // Three equal states in a ring, E₀ = 10 eV, links of −2 eV. What is the lowest energy?
    ym9fi0: {
      idea: "rings-and-rows", level: 1,
      typed: [
        { value: 8, why: "You counted one neighbor, as in a pair. In a ring every home has two.", mistake: "one-part-only", work: ["10 − 2 = 8"] },
        { value: 4, why: "You counted all three links. But each home is fed only by its two neighbors.", mistake: "wrong-combining", work: ["10 − 3 × 2 = 4"] },
        { value: 12, why: "That is the upper level, where two states lie. The lowest one lies below E₀.", mistake: "wrong-side", work: ["10 + 2 = 12"] },
        { value: 10, why: "That is the energy at one home alone. The links have been left out.", mistake: "one-part-only", work: ["E₀ = 10"] },
      ],
      solution: ["The ring looks the same from each home, so try three equal amplitudes a.", "One line of the law: E a = 10 a − 2 a − 2 a. Each home is fed by its two neighbors.", "The a cancels, and E = 10 − 2 × 2 = 6 eV. All three lines say the same, so the list works.", "The other two levels lie at 12 eV. The sum 6 + 12 + 12 = 30 is three times 10, as it must be."],
      sense: "A pair with the same link gets down to 8. The second neighbor brings it down by another 2.",
    },
    // Now cut the ring open: three equal states in a row. What is the lowest level?
    "11vww5x": {
      idea: "rings-and-rows", level: 2,
      typed: [
        { value: 6, why: "That is the ring. In a row the two ends have only one neighbor, and equal amplitudes do not fit.", mistake: "ring-for-row", work: ["10 − 2 × 2 = 6"] },
        { value: 8, why: "That is a pair. The place in the middle of the row has two neighbors.", mistake: "one-part-only", work: ["10 − 2 = 8"] },
        { value: 2, why: "The root is missing. x² is 8, and x is 2.83.", mistake: "stopped-early", work: ["x² = 2 × 2² = 8", "10 − 8 = 2"] },
        { value: 12.83, why: "That is the highest level. The largest x belongs to the lowest one, since E = E₀ − x.", mistake: "wrong-side", work: ["10 + 2.83 = 12.83"] },
        { value: 10, why: "x = 0 is an answer too, but it belongs to the level in the middle.", mistake: "wrong-side", work: ["x = 0, so E = 10"] },
      ],
      solution: ["Write x for E₀ − E. The two ends are not linked, so the round trips are gone, and the determinant gives x³ − 2A² x = 0.", "One answer is x = 0. For the others x² = 2A² = 2 × 4 = 8, so x = ±2.83.", "The lowest level has the largest x: 10 − 2.83 = 7.17 eV.", "The same without the determinant: ends 1, middle m. Then x = 2m and x m = 4, so x² = 8 again."],
      sense: "It lies between the pair with 8 and the ring with 6. And 7.17 + 10 + 12.83 = 30.",
    },
    // Cut the ring of four open, so that it becomes a row of four. What is the lowest level?
    "1fl6rrg": {
      idea: "rings-and-rows", level: 3,
      typed: [
        { value: 6, why: "That is the ring. In a row the two ends have only one neighbor, so it does not get so low.", mistake: "ring-for-row", work: ["10 − 2 × 2 = 6"] },
        { value: 8, why: "That is a pair with one link. In the middle of the row each place has two neighbors.", mistake: "one-part-only", work: ["10 − 2 = 8"] },
        { value: 8.764, why: "You took the smaller answer for x². That gives the second level. The lowest one needs the largest x.", mistake: "wrong-side", work: ["x² = 4 × 0.382 = 1.53, x = 1.24", "10 − 1.24 = 8.76"] },
        { value: 13.24, why: "That is the highest level. For the lowest one take x away from E₀.", mistake: "wrong-side", work: ["10 + 3.24 = 13.24"] },
      ],
      solution: ["Write x for E₀ − E. There are three pairs of neighbors, and two of them can trade at once in only one way: x⁴ − 3A² x² + A⁴ = 0.", "Take x² as the unknown. Its answers are A² × (3 ± √5)/2, so 4 × 2.618 = 10.47 and 4 × 0.382 = 1.53.", "The roots are x = ±3.24 and x = ±1.24.", "The lowest level belongs to the largest x: 10 − 3.24 = 6.76 eV."],
      sense: "A pair gets to 8, a row of three to 7.17 and a row of four to 6.76. They creep toward the 6 of the ring.",
    },
  },
};
