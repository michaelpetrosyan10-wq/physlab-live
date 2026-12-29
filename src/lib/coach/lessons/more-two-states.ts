import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "half-photon", habit: "picture", name: "Cut a photon in half",
    thinking: "A filter lets part of a bright beam through, say half of it. So it seems natural that each photon also loses its part and goes on weaker.",
    why: [
      "A photon's energy is h times its frequency, and we see the frequency as color. Take any photon you can see, from red to violet, and cut its energy in half, and you get infrared. So if filters cut photons in half, you'd see nothing at all behind them. But look through a gray polarizing filter. The world gets darker, but red is still red and blue is still blue.",
      "Or make the light so weak that the photons come one at a time, and listen with a counter. Behind the filter there are fewer clicks, but every click is as strong as before.",
    ],
    fix: "Ask for the chance that the whole photon gets through. With many photons, that chance becomes the fraction of the light.",
    always: "A photon goes through whole or not at all. Only the chance is a fraction.",
  },
  {
    id: "average-is-answer", habit: "names", name: "Took the average for an answer",
    thinking: "You worked out the average over many tries, and that number is right. From there it's a short step to think that every single try gives that number.",
    why: [
      "Suppose the average family has 1.8 children. No actual family has 1.8 children, so an average can be a number that never comes up.",
      "Light that vibrates along a line brings zero angular momentum on average. But a single photon can only bring +ħ or −ħ along its flight. Half of them bring one, half bring the other, and none brings zero.",
    ],
    fix: "First write down which answers a single measurement can give. Then ask how often each one comes up.",
    always: "List the possible answers first. The average doesn't have to be one of them.",
  },
  {
    id: "not-squared", habit: "scaling", name: "Forgot the square",
    thinking: "You found the amplitude, and here it already looks like a chance because it's between 0 and 1. There's one more step, and it's easy to forget.",
    why: [
      "Test it with chances that have to add up to 1. At 45° the amplitudes to pass and to be stopped are both 0.71. Together that's 1.41, and there's no such thing as a 141 percent chance. Square them and you get ½ and ½, which works.",
      "It's the same with a mixture. If a₂ is half as long as a₁, state 2 doesn't have half the chance of state 1. It has a quarter.",
    ],
    fix: "Write \"amplitude\" or \"chance\" next to every number. To get from the first to the second, you always square.",
    always: "An amplitude isn't a chance yet. Square it, then check that the chances add up to 1.",
  },
  {
    id: "spin-angle", habit: "limits", name: "Used the spin one half rule for light",
    thinking: "You remembered that something has to be cut in half, either the angle or ħ. That's right for electrons and anything else with spin one half, and it took some work to learn. Light is different.",
    why: [
      "Ask how far you have to turn something to get its opposite. A spin that's up becomes down when you turn it by 180°. Light that vibrates up and down becomes light that vibrates sideways after only 90°.",
      "Two crossed filters show it. At 90° they let nothing through. With half the angle you'd get cos² 45°, so half the light would come through, and you can see for yourself that it's dark.",
    ],
    fix: "For light, use the whole angle and a whole ħ. For spin one half, use half of each.",
    always: "How far do you turn to get the opposite? 90° for light, 180° for a spin.",
  },
  {
    id: "old-direction", habit: "viewpoint", name: "Measured from the old direction",
    thinking: "It started out vertical, so you kept measuring from there. It's natural to think that a photon or an electron remembers how it began, and that a filter can only take something away.",
    why: [
      "Try it with three pairs of polarizing sunglasses. Two crossed ones look dark. Slip the third one between them at a slant, and light comes through! If those photons were still vertical, the last filter would stop every one of them.",
      "A photon that has passed a filter vibrates along that filter's line, and nothing about it remembers what it did before. So the next angle has to be measured from there.",
    ],
    fix: "After each filter, write down the light's new direction. The next angle starts there.",
    always: "The last filter it passed tells you how the light vibrates now.",
  },
  {
    id: "wrong-combining", habit: "adding", name: "Combined the numbers the wrong way",
    thinking: "You had two numbers and combined them in the first way that came to mind. But whether to add or multiply, and whether to use chances or amplitudes, depends on how the steps fit together.",
    why: [
      "Picture two gates in a row. Half the people pass the first, and half of those pass the second, so a quarter are left. Adding ½ and ½ would let everybody through. That's why you multiply for steps in a row.",
      "Two paths to the same end are different. If nothing can tell which path was taken, you add the amplitudes before you square. That's why the two-slit experiment has places where nothing arrives, even though each slit alone would send something there.",
    ],
    fix: "First ask whether it's one step after another or two paths to the same end. If it's two paths, ask whether anything could tell them apart.",
    always: "In a row, multiply. Two paths nothing can tell apart: add amplitudes, then square.",
  },
  {
    id: "added-plainly", habit: "adding", name: "Added where a triangle belongs",
    thinking: "Half the difference and the link both push the levels apart, so you added them in full. It feels natural that two pushes add up like two prices.",
    why: [
      "Put it into the equation. For H₁₁ = 9, H₂₂ = 3 and a link of 4, plain adding gives 6 + 3 + 4 = 13. Then (13 − 9)(13 − 3) is 40, but the link squared is only 16. With 11 it works, because 2 × 8 = 16.",
      "The numbers in front of σx, σy and σz are the parts of an arrow. An arrow that goes 3 to the side and 4 up is 5 long, not 7.",
    ],
    fix: "Square half the difference, square the link, add them, and take the root. Then add the average for the upper level, or start from the average and subtract for the lower one.",
    always: "Half the difference and the link: square, add, take the root.",
  },
  {
    id: "half-the-gap", habit: "names", name: "Mixed up a whole and its half",
    thinking: "The average is half of a sum, and σz carries half of a difference. You used the whole thing where half belongs, or the other way around. With this many halves in play, it happens to everybody.",
    why: [
      "Rebuild the table from your numbers and see. Suppose you were given 7 and 3. With 10 × 1 + 4σz the first corner is 10 + 4 = 14 and the last is 10 − 4 = 6, which is wrong. With 5 and 2 you get 7 and 3.",
      "Or draw the two energies as marks on a line. The average is in the middle, and from there it's only half the distance to each mark.",
    ],
    fix: "Mark the middle first and count from there, up to one number and down to the other.",
    always: "Rebuild the table from your answer and compare.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left one piece out",
    thinking: "You used the piece that stands out, and it's right as far as it goes. There was another one that's easy to miss, like the second neighbor, the link next to the diagonal, or the half that's lost before you count.",
    why: [
      "Test your method on a case you know. Two states with a link of 2 have levels 2 above and 2 below the middle. In a ring of three, each state is fed by two neighbors. If the second neighbor didn't count, the ring would do no better than a pair.",
      "Or take the mesons. A pure K beam first loses half its particles, and only then is the rest split between K and anti-K. Leave out one of those steps, and your count is twice too big.",
    ],
    fix: "Draw the states as dots and the links as lines, or write the steps in order. Then point at each one once.",
    always: "Sketch all the pieces, and touch each one as you use it.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "The number you found is true, and you need it along the way. After that much work it feels like the end. But the question asks for what comes next, or for the other part of it.",
    why: [
      "Say in words what you have. The long side of the triangle isn't a level yet, because it's measured from the average. The x in the determinant isn't a level either, because E is E₀ minus x.",
      "A ratio isn't a chance. If the chances are 1 to 0.25, neither of those numbers is the answer. Together they make 1.25, and 1 out of 1.25 is 80 percent.",
    ],
    fix: "Give your number a name, then read the last sentence of the question again.",
    always: "Before you answer, say in words what your number is.",
  },
  {
    id: "wrong-side", habit: "direction", name: "Took the other one of the two",
    thinking: "Everything here comes in twos: two levels, two states, two signs in front of a root. You worked out the right pair and then picked the other one.",
    why: [
      "There's a quick test. The upper level is above both numbers on the diagonal, and the lower level is below both, because a link always pushes the levels apart.",
      "For the chances, the upper state leans toward the state with the higher energy, and the lower state leans toward the one with the lower energy. It would be strange if the particle had the least energy while sitting mostly where the energy is high.",
    ],
    fix: "Before you calculate, say which of the two you're looking for and roughly where it has to be.",
    always: "Upper level: above both. Lower level: below both, and mostly in the low-energy state.",
  },
  {
    id: "order-is-free", habit: "everyday", name: "Thought the order doesn't matter",
    thinking: "3 × 4 is the same as 4 × 3, and nobody ever has to think about it. So when two tables give different results in the two orders, it looks like a slip, or a trick with no meaning.",
    why: [
      "The tables stand for things you do, and there the order often matters. Try putting on your shoes first and then your socks.",
      "Or take a book. Turn it a quarter turn around a vertical line and then a quarter turn around a horizontal one. Start over in the other order, and the book ends up facing a different way. It's the same with σx and σy, where the two results differ by a sign.",
    ],
    fix: "Send a simple state like up through the two machines, one step at a time. Then do it again in the other order.",
    always: "Read from right to left, one machine at a time, and don't swap them.",
  },
  {
    id: "must-be-hit", habit: "cause", name: "Looked for something that touched it",
    thinking: "Things don't usually turn into other things without a cause. So it seems that something must have hit the particle, slowed it down or stuck to it. In daily life that's a good rule.",
    why: [
      "The change happens in a perfect vacuum too, and it always follows the same schedule from the moment the beam is made. Random collisions wouldn't do that.",
      "You've seen this with ammonia. Nobody pushes the nitrogen, and it still goes to the other side. A pure K isn't a state of definite energy. It's a mixture of two kinds, and as time passes the mixture changes on its own.",
    ],
    fix: "Ask whether the starting state has a definite energy. If it doesn't, it changes without any help.",
    always: "A mixture of two energies changes on its own. Nothing has to touch it.",
  },
  {
    id: "circle-as-line", habit: "picture", name: "Treated a circle like a line",
    thinking: "You pictured the light's field as an arrow along one line. That works for light that vibrates along a line. In circular light the arrow goes around, so it seems to line up with the filter only now and then, or never.",
    why: [
      "The filter doesn't check the photon at one moment. What counts is the photon's amplitude for the filter's direction, and for circular light that has the size 1/√2 in every direction, all the time.",
      "You can see it by putting a polarizing filter in front of circular light. Turn the filter however you like, and the brightness never changes. With light that vibrates along a line, it goes from bright to dark.",
    ],
    fix: "Split the light into two vibrations at right angles. For circular light they have the same size, whichever two you choose.",
    always: "Circular light has no favorite direction. Every ordinary filter passes half of it.",
  },
  {
    id: "ring-for-row", habit: "limits", name: "Used the ring's rule for a row",
    thinking: "In a ring all the states are alike, so guessing equal amplitudes gives you E₀ − 2A right away. The same guess looks good for a row, but the ends of a row have only one neighbor.",
    why: [
      "Try equal amplitudes in a row of three. The middle is fed by two neighbors, so its line says E = E₀ − 2A. An end is fed by only one, so its line says E = E₀ − A. One state can't have two energies, so this list doesn't work.",
      "The end states need a smaller amplitude than the middle. That weakens the effect of the links, so the row doesn't get as low as the ring.",
    ],
    fix: "Check your list in every line of the law. If the lines disagree, the guess is wrong, and you can use the determinant instead.",
    always: "Put the list into every line. They all have to give the same E.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned a rule around",
    thinking: "You had the right pieces but put them together backward. Maybe a sign was flipped, or the top and bottom of a fraction traded places. With this many letters in one line, that happens easily.",
    why: [
      "Put your answer back into the first line of the law and see whether both sides agree. It takes half a minute, and a rule that's backward won't pass.",
      "Or try an extreme case. If the link is zero, state 1 has to stay state 1. If the total strangeness is zero before a reaction, it has to be zero afterward.",
    ],
    fix: "Before you trust your rule, try it on the simplest case there is.",
    always: "Put the answer back into the first line and see if it works.",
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
const SYSTEMS = ["Some two-state system", "An atom with two states", "A molecule that flips from side to side", "An electron in two linked boxes", "A quantum bit", "A spin in some field"] as const;
/** Arrows with three parts in whole numbers and a whole length. */
const ARROWS = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 5, 14, 15], [2, 10, 11, 15]] as const;

const littleTables: Idea = {
  id: "little-tables", name: "Building any table from four little ones",
  spot: "You have the four numbers H₁₁, H₁₂, H₂₁ and H₂₂ and need to write them with 1, σx, σy and σz, or the other way around. Or you're asked which arrow is behind a table.",
  teach: [
    "Two children sit on a seesaw, one 70 cm above the ground and the other 30. You could also say that the middle is at 50 cm and the seesaw is tipped by 20, so one side is 20 up and the other is 20 down. It's the same information, but now the height of the middle and the amount of tip are separate numbers.",
    "The diagonal of a table works like that. The little table 1 has 1 and 1 on its diagonal, so it lifts both sides equally, and its number is the middle. σz has 1 and −1, so it tips. Its number is how far each side is from the middle, which is half the difference.",
    "That leaves the links. σx has a plain 1 in both corners, so it takes the real part of the link. σy has −i in the upper right corner and i in the lower left, so it takes the part with i. In the upper right corner you get (number of σx) − i × (number of σy).",
    "Why bother? Because the number in front of 1 just shifts all the energies together. The other three are the parts of an arrow, and everything the system does comes from that arrow. Any two systems with the same arrow behave the same way.",
  ],
  see: {
    demo: { plot: "ammoniafield" },
    guess: "For ammonia in a field, H = E₀ × 1 + με σz − A σx. The number of σx is fixed, and the number of σz grows with the field. At what field do the two have the same size? There the arrow leans by 45°, and the gap is √2 times what it is without a field. Look for a gap of 24 × 1.41 = 34 GHz.",
    saw: "It's at about 1.6 million volts per meter. To the left of that σx wins, and the levels are nearly those of the free molecule. To the right σz wins, and the curves follow the straight lines you'd get with the nitrogen stuck on one side.",
  },
  plan: [
    "The number of 1 is the average of H₁₁ and H₂₂.",
    "The number of σz is half of H₁₁ − H₂₂, in that order.",
    "Now look at H₁₂, in the upper right corner. Its real part goes to σx.",
    "The number in front of its i goes to σy, with the sign flipped.",
    "Rebuild the table from your four numbers and compare.",
  ],
  say: {
    ask: "Why are four little tables enough for every two-state system there is?",
    points: ["The two numbers on the diagonal are real, so that makes two", "One link has a real part and a part with i, which makes two more", "The other link is the conjugate, so it adds nothing new", "Four numbers need four tables, and three of them are the parts of an arrow"],
    model: "A table has two real numbers on its diagonal. One link has a real part and a part with i, and the other link is just its conjugate. That makes four numbers, and I have four little tables to carry them. One of them only shifts the energy. The other three are the parts of an arrow, so every two-state system is a spin in some effective field.",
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
          question: `${system} has H₁₁ = ${num(a)} and H₂₂ = ${num(d)}, and both links are ${num(cx)}. If you build this table from 1, σx, σy and σz, what number goes in front of ${z ? "σz" : "the table 1"}?`,
          right: { text: num(value), value, why: z ? `It's half the difference, (${num(a)} − ${minus(d)}) / 2 = ${num(cz)}, because σz has 1 and −1 on the diagonal.` : `It's the average, (${num(a)} + ${minus(d)}) / 2 = ${num(c0)}, because the table 1 lifts both equally.` },
          wrong: [
            { text: num(2 * value), value: 2 * value, why: z ? "That's the whole difference. σz raises one side and lowers the other, so each only needs half." : "That's the sum. The table 1 gives its number to both sides, so it has to be the average.", mistake: "half-the-gap", work: [z ? `${num(a)} − ${minus(d)} = ${num(2 * cz)}` : `${num(a)} + ${minus(d)} = ${num(2 * c0)}`] },
            { text: num(z ? c0 : cz), value: z ? c0 : cz, why: z ? "That's the average. It belongs to the table 1, which has the same sign in both places." : "That's half the difference. It belongs to σz, which has opposite signs.", mistake: "wrong-side", work: [z ? `(${num(a)} + ${minus(d)}) / 2 = ${num(c0)}` : `(${num(a)} − ${minus(d)}) / 2 = ${num(cz)}`] },
            { text: num(z ? -cz : a), value: z ? -cz : a, why: z ? "You subtracted the other way around. σz has its plus in the first place." : "That's H₁₁ itself. σz has a number there too, so 1 doesn't have to carry all of it.", mistake: z ? "upside-down" : "one-part-only", work: [z ? `(${num(d)} − ${minus(a)}) / 2 = ${num(-cz)}` : `H₁₁ = ${num(a)}`] },
          ],
          solution: ["Only 1 and σz have numbers on the diagonal. 1 has the same sign in both places, and σz has opposite signs.", `So 1 carries the average, ${num(c0)}, and σz carries half the difference, ${num(cz)}.`, `Check: ${num(c0)} + ${minus(cz)} = ${num(a)} and ${num(c0)} − ${minus(cz)} = ${num(d)}.`],
          sense: "You don't need the links here. They belong to σx and σy.",
          proof: () => share(table(a, d, cx), z ? SZ : ONE),
        };
      }
      const last = r.chance(0.6), value = last ? d : a, other = last ? a : d;
      return {
        question: `${system} has the Hamiltonian H = ${recipe([c0, cx, 0, cz])}. What is ${last ? "H₂₂" : "H₁₁"}?`,
        right: { text: num(value), value, why: `In this corner the table 1 has 1, σz has ${last ? "−1" : "1"}, and σx has 0. So you get ${num(c0)} ${last ? "−" : "+"} ${minus(cz)} = ${num(value)}.` },
        wrong: [
          { text: num(other), value: other, why: `That's ${last ? "H₁₁" : "H₂₂"}. σz has 1 in the first corner and −1 in the last.`, mistake: "wrong-side", work: [`${num(c0)} ${last ? "+" : "−"} ${minus(cz)} = ${num(other)}`] },
          { text: num(c0), value: c0, why: "You left out σz. It has a number on the diagonal too.", mistake: "one-part-only", work: [`only the ${num(c0)} from the table 1`] },
          { text: num(value + cx), value: value + cx, why: "You added the number of σx as well. But σx has zeros on the diagonal, and it only makes links.", mistake: "added-plainly", work: [`${num(value)} + ${minus(cx)} = ${num(value + cx)}`] },
        ],
        solution: [`${last ? "H₂₂ is in the last corner of the table, where 1 has a 1 and σz has a −1." : "H₁₁ is in the first corner of the table, where 1 and σz both have a 1."}`, `σx has a 0 there, so its ${num(cx)} doesn't count.`, `${num(c0)} ${last ? "−" : "+"} ${minus(cz)} = ${num(value)}.`],
        sense: `The two numbers on the diagonal are the same distance above and below ${num(c0)}.`,
        proof: () => { const e = last ? 1 : 0; return c0 * ONE[e][e][0] + cx * SX[e][e][0] + cz * SZ[e][e][0]; },
      };
    }
    if (level === 2) {
      const cy = r.not(-6, 6, [0]), x = r.chance(0.8) ? cx : 0;
      if (Math.abs(x) === Math.abs(cy)) return null;
      const right = [c0, x, cy, cz] as const, build = (c: readonly number[]) => [ONE, SX, SY, SZ].reduce((sum, t, k) => sum.map((row, i) => row.map((e, j) => plusC(e, by([c[k], 0], t[i][j])))) as unknown as Table, table(0, 0, 0));
      const options = [right, [2 * c0, x, cy, 2 * cz], [c0, x, -cy, cz], [c0, cy, x, cz]] as const, given = table(a, d, x, -cy);
      return {
        question: `${system} has H₁₁ = ${num(a)}, H₂₂ = ${num(d)}, H₁₂ = ${complex(x, -cy)} and H₂₁ = ${complex(x, cy)}. How do you build this table from the little ones?`,
        right: { text: recipe(right), value: recipe(right), why: `The average is ${num(c0)} and half the difference is ${num(cz)}. σx has 1 in the upper right corner and σy has −i, so ${complex(x, -cy)} means ${x ? `${num(x)} of σx and ` : ""}${num(cy)} of σy.` },
        wrong: [
          { text: recipe(options[1]), value: recipe(options[1]), why: `You used the sum and the whole difference. That makes H₁₁ come out as ${num(2 * c0)} + ${minus(2 * cz)}, twice the ${num(a)} it should be.`, mistake: "half-the-gap", work: [`${num(a)} + ${minus(d)} = ${num(2 * c0)}`, `${num(a)} − ${minus(d)} = ${num(2 * cz)}`] },
          { text: recipe(options[2]), value: recipe(options[2]), why: "The sign of σy is flipped. It has −i in its upper right corner, not i.", mistake: "upside-down", work: [`H₁₂ has ${complex(0, -cy)} in it, so ${recipe([0, 0, -cy, 0])}`] },
          { text: recipe(options[3]), value: recipe(options[3]), why: "You swapped the two. σx has plain numbers in its corners, and σy is the one with the i.", mistake: "wrong-side", work: ["The part with i went to σx."] },
        ],
        solution: [
          `The diagonal is up to 1 and σz. The average is ${num(c0)}, and half the difference is ${num(cz)}.`,
          "The upper right corner is up to σx and σy. σx has 1 there, and σy has −i.",
          `H₁₂ = ${complex(x, -cy)}, so σx gets ${num(x)}, and σy gets ${num(cy)}, because ${num(cy)} × (−i) = ${complex(0, -cy)}.`,
          `Together that's ${recipe(right)}. As a check, it puts ${complex(x, cy)} in the lower left corner, which is the conjugate, as it should be.`,
        ],
        sense: "There are four real numbers in the table and four in front of the little tables, so nothing is lost and nothing is left over.",
        proof: () => { const fits = options.find((o) => build(o).every((row, i) => row.every((e, j) => e[0] === given[i][j][0] && e[1] === given[i][j][1]))); return fits ? recipe(fits) : "none"; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [x, y, z] = [r.not(-9, 9, [0]), r.chance(0.6) ? r.not(-9, 9, [0]) : 0, r.not(-9, 9, [0])], value = x * x + y * y + z * z, plain = Math.abs(x) + Math.abs(y) + Math.abs(z), H = table(z, -z, x, -y);
      return {
        question: `${system} has H = ${recipe([0, x, y, z])}. You send a state through this machine twice in a row, and the same state comes out, multiplied by a number. What number?`,
        right: { value, why: `Each σ squared is 1, and the mixed terms cancel. That leaves ${[x, y, z].filter(Boolean).map((q) => `${Math.abs(q)}²`).join(" + ")} = ${value}.` },
        wrong: [
          { value: plain * plain, why: "You added the numbers and then squared. But the mixed terms, such as σxσz + σzσx, cancel.", mistake: "added-plainly", work: [`(${[x, y, z].filter(Boolean).map(Math.abs).join(" + ")})² = ${num(plain * plain)}`] },
          { value: Math.sqrt(value), why: "That's the size of the two energies. Going through twice multiplies by it twice.", mistake: "stopped-early", work: [`√${value} = ${num(Math.sqrt(value))}`] },
          { value: plain, why: "You added the numbers without squaring them. One trip through H brings in each number once, so two trips bring in its square.", mistake: "added-plainly", work: [`${[x, y, z].filter(Boolean).map(Math.abs).join(" + ")} = ${plain}`] },
        ],
        typed: { unit: "", hint: "Multiply H by itself, term by term. What is σx squared? And what do σxσz and σzσx add up to?" },
        solution: ["Going through twice means H², so multiply it out term by term.", "Each little table squared changes nothing, so σx² = σy² = σz² = 1.", "The mixed terms, such as σxσz and σzσx, come in pairs with opposite signs, so they cancel.", `${[x, y, z].filter(Boolean).map((q) => `${q < 0 ? `(${num(q)})` : q}²`).join(" + ")} = ${value}.`],
        sense: `A state of definite energy gets multiplied by E each time, so E² = ${value}, and the energies are ±${num(Math.sqrt(value))}.`,
        proof: () => after(H, H)[0][0][0],
      };
    }
    if (kind === 1) {
      const [p, q, s, L] = r.pick(ARROWS), [x, y, z] = r.shuffle([p, q, s]).map((n) => n * r.sign()), mid = r.int(2, 25), up = r.chance(0.5) || L > mid - 2, value = up ? mid + L : mid - L, plain = Math.abs(x) + Math.abs(y) + Math.abs(z);
      return {
        question: `${system} has H = ${recipe([mid, x, y, z])}, in some unit of energy. What is its ${up ? "upper" : "lower"} level?`,
        right: { value, why: `The numbers of σx, σy and σz are the parts of an arrow of length √(${Math.abs(x)}² + ${Math.abs(y)}² + ${Math.abs(z)}²) = ${L}. The levels are ${mid} + ${L} and ${mid} − ${L}.` },
        wrong: [
          { value: up ? mid + plain : mid - plain, why: "You just added the three numbers. They're the parts of an arrow, so you have to add their squares.", mistake: "added-plainly", work: [`${Math.abs(x)} + ${Math.abs(y)} + ${Math.abs(z)} = ${plain}`, `${mid} ${up ? "+" : "−"} ${plain} = ${num(up ? mid + plain : mid - plain)}`] },
          { value: L, why: `That's the length of the arrow. The ${mid} in front of the table 1 still shifts both levels up.`, mistake: "stopped-early", work: [`√(${x * x} + ${y * y} + ${z * z}) = ${L}`] },
          { value: up ? mid - L : mid + L, why: `That's the ${up ? "lower" : "upper"} level.`, mistake: "wrong-side", work: [`${mid} ${up ? "−" : "+"} ${L} = ${num(up ? mid - L : mid + L)}`] },
          { value: up ? mid + Math.abs(z) : mid - Math.abs(z), why: "You used σz alone. The links from σx and σy push the levels farther apart.", mistake: "one-part-only", work: [`${mid} ${up ? "+" : "−"} ${Math.abs(z)} = ${num(up ? mid + Math.abs(z) : mid - Math.abs(z))}`] },
        ],
        typed: { unit: "units", hint: "The table 1 only shifts the levels. The other three numbers are the parts of an arrow. How long is it?" },
        solution: [`Set the ${mid} aside. The rest squared is ${x * x} + ${y * y} + ${z * z} = ${L * L}, because every σ squared is 1 and the mixed terms cancel.`, `So on its own the rest would have the energies +${L} and −${L}.`, `The ${mid} × 1 raises both by ${mid}, so the levels are ${mid + L} and ${num(mid - L)}.`, `The ${up ? "upper" : "lower"} one is ${value}.`],
        sense: `The two levels add up to ${2 * mid}, and so do H₁₁ and H₂₂.`,
        proof: () => { const f = (E: number) => (E - mid - z) * (E - mid + z) - (x * x + y * y); return up ? solve(f, mid + Math.abs(z), 500) : solve(f, -500, mid - Math.abs(z)); },
      };
    }
    const [A, B] = [r.int(1, 12), r.int(1, 12)], angle = (Math.atan2(A, B) * 180) / Math.PI, mid = r.int(0, 20);
    if (A === B) return null;
    return {
      question: `${system} has H₁₁ = ${num(mid + B)}, H₂₂ = ${num(mid - B)}, and both links are ${A}. The arrow behind this table has the number of σx as its sideways part and the number of σz as its upward part. How many degrees does it lean from vertical?`,
      right: { value: angle, why: `σz carries half the difference, ${B}, and σx carries ${A}. So the tangent of the angle is ${A}/${B}, and the angle is ${num(angle)}°.` },
      wrong: [
        { value: (Math.atan2(A, 2 * B) * 180) / Math.PI, why: `You used the whole difference ${2 * B} for the upward part. σz carries only half of that.`, mistake: "half-the-gap", work: [`tangent = ${A}/${2 * B}`, `angle = ${num((Math.atan2(A, 2 * B) * 180) / Math.PI)}°`] },
        { value: 90 - angle, why: "That's the angle from horizontal. To measure from vertical, put the sideways part on top of the fraction.", mistake: "upside-down", work: [`tangent = ${B}/${A}`, `angle = ${num(90 - angle)}°`] },
        { value: (Math.atan2(A, mid + B) * 180) / Math.PI, why: `You used H₁₁ itself. The average ${num(mid)} only shifts the energy and isn't part of the arrow.`, mistake: "one-part-only", work: [`tangent = ${A}/${num(mid + B)}`, `angle = ${num((Math.atan2(A, mid + B) * 180) / Math.PI)}°`] },
      ],
      typed: { unit: "°", hint: "What number does σz carry? Use it as the upward part of the arrow, and the link as the sideways part." },
      solution: [`Take the table apart first. The average is ${num(mid)}, half the difference is ${B}, and the links give ${A} to σx.`, `The average only shifts the energy, so the arrow goes ${B} up and ${A} to the side.`, `The tangent of its angle from vertical is ${A}/${B} = ${num(A / B)}, so the angle is ${num(angle)}°.`],
      sense: `The link is ${A > B ? "larger" : "smaller"} than half the difference, so the arrow leans ${A > B ? "more than 45°" : "less than 45°"}.`,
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
  spot: "You use the σ tables as machines, one after another. You're asked what comes out, whether the order matters, or what a spin can have definite values for.",
  teach: [
    "Take a card and do two things with it: turn it over, and stamp the side that's on top. If you turn first and then stamp, you get one card. If you stamp first and then turn, you get a different one. You didn't make a mistake. The two actions just get in each other's way.",
    "The little tables are actions like that. σx swaps up and down. σz leaves up alone and puts a minus sign on down. Start with up. If σx goes first, up becomes down, and then σz makes it minus down. If σz goes first, up stays up, and then σx makes it down. The two results differ by a sign.",
    "Why should anybody care about a sign? Because it tells you something about real spins. If a state had definite values along both x and z, each machine would only multiply it by a number. Numbers can be swapped, so for that state the order couldn't matter. But for every state the two orders give opposite results, so no such state exists. A spin that's definite along z is a coin toss along x.",
    "A machine never gets in its own way, though. Send a state through σx twice, and it's back where it started. That's why every σ squared is 1, and why measuring a spin gives only +1 or −1, whatever direction you ask about.",
  ],
  see: {
    demo: { plot: "spinhalf" },
    guess: "An electron has just come out up, so it has a definite value along the vertical. The second magnet is turned sideways, to 90°. Read off how certain the answer is there. Then look for an angle, other than 0° and 180°, where the answer is certain.",
    saw: "At 90° it's 50%, which is as uncertain as it gets. And there's no other angle with a certain answer. The curve touches 1 only at 0° and 360°, and 0 only at 180°. A spin has a definite value along one line and no other.",
  },
  plan: [
    "Read a product from right to left, because the machine on the right acts first.",
    "Start with up and send it through both machines, one at a time. If you need to, do the same with down.",
    "Do it again in the other order and compare.",
    "If the results are the same, both can be definite at once. If they differ, they can't.",
  ],
  say: {
    ask: "What does it mean for a real electron that σxσz is not the same as σzσx?",
    points: ["The tables stand for asking about the spin along x and along z", "If a state had definite values for both, the order couldn't matter", "The order does matter, so there's no such state", "A definite value along z means an even chance along x"],
    model: "The two tables go with two questions: up or down along x, and up or down along z. If an electron had a definite answer to both, each table would only multiply its state by a number, and numbers can be swapped. But the two orders give different results. So no state has both answers. If I know the spin along z, the answer along x is a coin toss.",
  },
  step: "Tables that do something",
  before: { lesson: "spin-half", what: "what happens when you measure a spin along one line and then along another" },
  make: fromCases({
    1: [
      (r) => {
        const m = r.pick(["σx", "σy", "σz"] as const), s = r.pick(["up", "down"] as const), out = DOES[m][s], flipped = m === "σz" ? (s === "up" ? "down" : "up") : s, turned = TURNED[out];
        return {
          question: `The table ${m} has the first row ${m === "σx" ? "0, 1" : m === "σy" ? "0, −i" : "1, 0"} and the second row ${m === "σx" ? "1, 0" : m === "σy" ? "i, 0" : "0, −1"}. You put in ${s}. What comes out?`,
          right: [out, `${s === "up" ? "Up goes with the first column" : "Down goes with the second column"}. The upper number says how much up comes out, and the lower number says how much down.`],
          wrong: [[flipped, m === "σz" ? "σz never swaps the two. Its numbers are on the diagonal, so what goes in as up comes out as up, and the same for down." : "This table has zeros on the diagonal, so nothing stays where it was. It swaps up and down.", "wrong-side"], [turned, "You have the right state, but not the right number in front. Read it off the column again.", "upside-down"]],
          solution: [`${s === "up" ? "Up is the first state, so look at the first number of each row" : "Down is the second state, so look at the second number of each row"}.`, `They are ${{ σx: { up: "0 and 1", down: "1 and 0" }, σy: { up: "0 and i", down: "−i and 0" }, σz: { up: "1 and 0", down: "0 and −1" } }[m][s]}: first how much up, then how much down.`, `So ${s} becomes ${out}.`],
          sense: "A sign or an i in front doesn't change the chance. It only matters when amplitudes get added later.",
          because: `Send the result through ${m} again, and you get ${s} back, just as you should, because each σ squared is 1.`,
        };
      },
      (r) => {
        const m = r.pick(["σx", "σy", "σz"]), s = r.pick(["up", "down", "a spin that points sideways"]), n = r.pick([2, 4, 6]);
        return {
          question: `You send ${s} through the machine ${m} ${n === 2 ? "twice" : `${n} times`} in a row. What comes out?`,
          right: ["The same state you started with", `Going through any σ twice changes nothing, because its square is 1.${n > 2 ? ` And ${n} times is just ${n / 2} such pairs.` : ""}`],
          wrong: [["The opposite spin", "One trip through σx or σy swaps up and down, but the second trip swaps them back.", "stopped-early"], ["Nothing, because the trips cancel", "They undo each other, and that leaves you with the state itself. It doesn't disappear.", "one-part-only"]],
          solution: [`Start with up and use ${m} twice. ${m === "σx" ? "Up becomes down, and down becomes up." : m === "σy" ? "Up becomes i times down. Then down becomes −i times up, and i × (−i) = 1." : "Up stays up both times. Down gets a minus sign twice, which makes a plus."}`, "Down comes back the same way, and so does any mixture of the two.", n > 2 ? `It's back after every second trip, so it's back after ${n}.` : "So the state is just what it was."],
          sense: "That's why a σ can only have the values +1 and −1, the numbers whose square is 1.",
          because: "A state with a definite value just gets multiplied by +1 or by −1 each time. Twice makes +1 in both cases, and every state is a mixture of those two.",
        };
      },
      (r) => {
        const [what, first, second] = r.pick([["Take a closed book. You give it a quarter turn around a vertical line and a quarter turn around a horizontal line", "the turn around the vertical line", "the turn around the horizontal line"], ["You put on socks and shoes", "putting on the socks", "putting on the shoes"], ["You crack an egg and boil it", "cracking it", "boiling it"], ["You stamp the top of a card and turn the card over", "stamping it", "turning it over"]] as const);
        return {
          question: `${what}. Does it matter whether ${first} comes before or after ${second}?`,
          right: ["Yes, and a lot of things you can do are like that", "The second action works on something the first one has already changed."],
          wrong: [["No, because you do the same two things either way", "They're the same two actions, but each one works on what the other left behind.", "order-is-free"], ["It does here, but numbers and tables can always be swapped", "Numbers can. But tables stand for actions, and there the order can matter just as it does here.", "order-is-free"]],
          solution: ["Do it once in your mind, step by step, and look at the result.", "Start over and do it in the other order.", "The results are different, so you can't swap these two actions."],
          sense: "The tables σx, σy and σz are things you do to a spin, and any two different ones behave like this.",
          because: "If the order never mattered, you could undo two actions in any order too. But shoes have to come off before socks.",
        };
      },
      (r) => {
        const [a, b] = r.pick([["z", "x"], ["x", "z"], ["z", "y"], ["x", "y"], ["y", "z"]] as const), s = r.pick(["+1", "−1"]);
        return {
          question: `An electron has just been measured along ${a}, and the answer was ${s}. What do you know about its spin along ${b}?`,
          right: ["Nothing, since +1 and −1 are equally likely", `A state with a definite value along ${a} is an equal mixture of the two answers along ${b}.`],
          wrong: [["It is zero, because the spin points along the other line", "Zero is only the average. Each electron answers +1 or −1.", "average-is-answer"], [`It is ${s} too, because it's the same spin`, "That answer is only about one line. Turn the magnet by 90°, and the outcome is open again.", "one-part-only"]],
          solution: [`Along ${a} the value is definite, so the electron is in one of the two states of σ${a}.`, `The machines σ${a} and σ${b} give different results in the two orders, so no state has definite values for both.`, "At a right angle, each answer has the chance cos² 45° = ½."],
          sense: "If you do measure it, you get an answer. But then the old one is gone.",
          because: "Both ends of the new line are at the same angle to the old direction, so nothing in this state favors one over the other.",
        };
      },
    ],
    2: [
      (r) => {
        const pairs = [["σx", "σz", "minus down", "down"], ["σz", "σx", "down", "minus down"], ["σy", "σx", "i times up", "−i times up"], ["σx", "σy", "−i times up", "i times up"], ["σy", "σz", "−i times down", "i times down"], ["σz", "σy", "i times down", "−i times down"]] as const;
        const [first, then, end, other] = r.pick(pairs), mid = DOES[first].up;
        return {
          question: `You send up through ${first} and then through ${then}. What comes out? (${turns(first, "up")}. ${turns(then, mid === "up" ? "up" : "down")}.)`,
          right: [end, `${turns(first, "up")}. Then ${then} acts on that and gives ${end}.`],
          wrong: [[other, `That's what you get in the other order, ${then} first and then ${first}. The two results differ by a sign.`, "order-is-free"], ["up", "That would be right if you used the same machine twice. Two different ones don't undo each other.", "one-part-only"]],
          solution: [`First step: ${turns(first, "up")}.`, `Second step: ${turns(then, mid === "up" ? "up" : "down")}.${mid.startsWith("i") ? " The i in front comes along for the ride." : ""}`, `So the result is ${end}. In the other order it would be ${other}.`],
          sense: `In symbols that's ${then}${first} on up, because the machine on the right acts first.`,
          because: `Send the result back through ${then} and then through ${first}, and you're at up again. With the other sign you'd end up at minus up.`,
        };
      },
      (r) => {
        const [a, b, sure] = r.pick([["σx", "σz", false], ["σy", "σz", false], ["σx", "σy", false], ["σz", "5σz", true], ["σx", "1 + σx", true], ["σy", "the table 1", true], ["σz", "3 × 1 − 2σz", true]] as const);
        return {
          question: `Can a state have definite values for ${a} and ${b} at the same time?`,
          right: [sure ? "Yes, because their order makes no difference" : "No, because their order makes a difference", sure ? `The second is made only of 1 and ${a}, and those never get in each other's way.` : "A state with both values would only get multiplied by numbers, and then the order couldn't matter."],
          wrong: [[sure ? "No, because two different tables never have definite values together" : "Yes, if you measure carefully enough", sure ? `They are different. But if ${a} only multiplies a state by a number, the second table does too, so both are definite.` : "Being careful doesn't help. There's no such state, so nobody can prepare one or find one.", sure ? "one-part-only" : "order-is-free"], [sure ? "Yes, because with tables the order never matters" : "Yes, but only as an average", sure ? "Try σx and σz, and it does matter. It works here only because the second table is so simple." : "Every state has averages. The question is about values that come out the same every time.", sure ? "order-is-free" : "average-is-answer"]],
          solution: ["A definite value means that the machine only multiplies the state by a number.", "If two machines both do that to a state, their order can't matter for it, because numbers can be swapped.", sure ? `Here you can always swap ${a} and ${b}. Every state with a definite value for ${a} has one for ${b} too.` : `But ${a}${b} and ${b}${a} give opposite results for every state, so no state has definite values for both.`],
          sense: sure ? "You can measure two things like this one after the other, and neither spoils the other." : "It's the same with a particle's position and momentum.",
          because: sure ? "Take a state that the first machine only multiplies by +1 or −1. The second machine only multiplies it by a number too." : "If both only multiplied the state by numbers, the two orders would give the same result. But the results are opposite, so that result would have to equal minus itself, and only zero does.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), [x, y] = r.pick([["Bx By", "σxσy and σyσx"], ["By Bz", "σyσz and σzσy"], ["Bz Bx", "σzσx and σxσz"]] as const);
        return {
          question: `${who} multiplies out (σx Bx + σy By + σz Bz)² and gets the product ${x} twice, with ${y} in front. What happens to these two terms?`,
          right: ["They cancel, because the two have opposite signs", "One is i times the third table, and the other is −i times that same table."],
          wrong: [[`They add up to 2 ${x}, as with ordinary numbers`, "With numbers that's right. Here the two orders give opposite results instead of equal ones.", "order-is-free"], ["They stay, but they're too small to matter", "They're as large as the squares. They're gone because they cancel exactly.", "one-part-only"]],
          solution: ["Multiply it out and keep the order of the tables.", `The two mixed terms carry ${y}.`, "Those two are opposites. One is i times the third table and the other is −i times it, so they add up to zero.", "Only Bx² + By² + Bz² is left, which is the length of the field squared."],
          sense: "That's why the energies depend only on how strong the field is, not on where it points.",
          because: "If the mixed terms stayed, turning the field would change the energies. But no direction in space is special.",
        };
      },
      (r) => {
        const dir = r.pick(["is tilted 30° from up", "points sideways", "is tilted 77° from up", "is tilted 120° from up", "is tilted 45° from up"]);
        return {
          question: `Take an arrow n of length 1 that ${dir}. The table σ·n is the spin along that arrow, and its square is 1. What answers can you get when you measure the spin along it?`,
          right: ["Only +1 and −1", "A state with a definite value s gets multiplied by s each time. Twice gives s², which has to be 1."],
          wrong: [["Any number between −1 and +1, depending on the spin", "That's the average over many electrons. A single one always gives +1 or −1.", "average-is-answer"], ["Only the part of the arrow that points up, and minus that part", "For a spin that's up, this part is the average along the arrow. But no single electron gives that answer.", "average-is-answer"]],
          solution: ["Let s be a definite value. Then the machine multiplies the state by s.", "Send it through twice, and it's multiplied by s². But the square of the table is 1, so s² = 1.", "That leaves only +1 and −1, for this direction or any other."],
          sense: "Stern and Gerlach saw just this, a beam split into two with nothing in between.",
          because: "Turn the whole laboratory until n points up. Then the table is σz, and you already know its two answers.",
        };
      },
    ],
    3: [
      (r) => {
        const n = r.pick([200, 400, 800, 1000, 2000]), axis = r.pick(["x", "y"]);
        return {
          question: `You start with ${num(n)} electrons that are all up. A magnet measures them sideways, along ${axis}, and you keep only the ones that answer +1. A second magnet measures those along the vertical again. How many come out up?`,
          right: [`About ${num(n / 4)}`, `Half of them, ${num(n / 2)}, give +1 sideways. Those have lost their old answer, so only half of them come out up again.`],
          wrong: [[`About ${num(n / 2)}, because all of these were up at the start`, "They were, but the sideways measurement wiped that out. In their new state, up or down is a coin toss.", "old-direction"], [`About ${num(n)}, because measuring only reads what's there`, "Half were thrown out at the first magnet. And for the rest, that magnet did more than read. It put them in a new state.", "one-part-only"]],
          solution: [`At the first magnet each answer has a chance of ½, so you keep ${num(n / 2)}.`, `They now have a definite value sideways. σ${axis} and σz can't both be definite, so the old answer is gone.`, `Along the vertical it's ½ again, so you get ${num(n / 4)} up and ${num(n / 4)} down.`],
          sense: "Some of these electrons are now down, though not one was down at the start. The third filter does the same thing with light.",
          because: "If they were still up, you'd know both answers for each electron, and the tables say there's no such state.",
        };
      },
      (r) => {
        const [a, b, c] = r.pick([["σx", "σy", "σz"], ["σy", "σz", "σx"], ["σz", "σx", "σy"]] as const), k = r.pick([2, 3]);
        return {
          question: `You know that ${a}${b} = i${c}. What is ${b}${a}${k === 3 ? `, and what is ${a}${b} + ${b}${a}` : ""}?`,
          right: [k === 3 ? `−i${c}, and the sum is 0` : `−i${c}`, "Swapping two different σ tables flips the sign."],
          wrong: [[k === 3 ? `i${c}, and the sum is 2i${c}` : `i${c}, the same`, "With numbers the order doesn't matter. With these tables the other order gives the opposite sign.", "order-is-free"], [k === 3 ? `${c}, and the sum is ${c} + i${c}` : `${c}, without the i`, "The i doesn't go away. Try σx and σy on up. Both orders give an i, once with a plus and once with a minus.", "one-part-only"]],
          solution: [`Send up through both machines, once in the order ${a}${b} and once in the order ${b}${a}.`, `The two results have opposite signs, and the same happens with down.`, `So ${b}${a} = −${a}${b} = −i${c}.${k === 3 ? " Add the two, and they cancel." : ""}`],
          sense: "This is why all the mixed terms drop out when you square σ·B.",
          because: `Each square is 1, so (${a} + ${b})² is 2 plus the two mixed products. But ${a} + ${b} goes with an arrow of length √2, so its square has to be just 2. The mixed products must cancel.`,
        };
      },
      (r) => {
        const [H, sure, not] = r.pick([["−μB σz", "along z", "x"], ["−μB σx", "along x", "z"], ["−μB σy", "along y", "z"]] as const);
        return {
          question: `An electron sits in a field with the Hamiltonian H = ${H}. You can ask about its spin along x, y or z. Which of the three keeps its value as time goes on?`,
          right: [`The one ${sure}`, "You can swap its table with H, so waiting and measuring don't disturb each other."],
          wrong: [[`The one along ${not}`, `σ${not} and H give different results in the two orders. So a spin that's definite along ${not} doesn't stay that way. It turns around the field.`, "wrong-side"], ["All three, because nothing touches the electron", "The field is there, and the spin turns around it. Only the part along the field stays the same.", "must-be-hit"]],
          solution: ["H is the machine that moves the state forward in time.", "If you can swap a table with H, it makes no difference whether you ask before or after waiting. So the answer stays the same.", `H is made from the table for the spin ${sure}, so you can swap those two. The other two tables can't be swapped with H, and those parts of the spin turn around the field.`],
          sense: "A leaning top does the same thing. It goes around, but its tilt stays.",
          because: "Picture the arrow moving around the field on a cone. Its height along the field never changes.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), other = r.pick(PEOPLE.filter((p) => p !== who));
        return {
          question: `${who} says: \"σxσz and σzσx differ only by a sign, and nobody can see a sign in front of an amplitude. So the order means nothing.\" ${other} disagrees. Who is right, and why?`,
          right: [`${other}, because the sign counts once you add the result to something`, "On its own you can't see it. In a sum it decides between adding and canceling, for example in (σx + σz)²."],
          wrong: [[`${who}, because the chance is the square, and a sign drops out`, "For a single amplitude that's true. But amplitudes get added, and then opposite signs cancel.", "one-part-only"], [`${who}, because the two tables are the same thing written in two ways`, "Try them on up. One gives down and the other gives minus down.", "order-is-free"]],
          solution: ["It's true that a single amplitude doesn't show its sign.", "But the results of the two orders can be added, as when you square σx + σz. The mixed terms cancel there because of this very sign.", "It also tells us that no state is definite for both. You can measure that, because a definite value along z means a coin toss along x."],
          sense: "A full turn of a spin is like that too. It gives a minus sign, and people saw it by letting two beams meet.",
          because: "If the sign meant nothing, a field along x and z together would give the energies ±(Bx + Bz) instead of ±√(Bx² + Bz²). Experiments agree with the second one.",
        };
      },
    ],
  }),
};

const levelsAndShares: Idea = {
  id: "levels-and-shares", name: "Two levels and what they are made of",
  spot: "You're given a table with fixed numbers and asked for its levels, or for the chance of finding the system in state 1 or 2 when it has a definite energy.",
  teach: [
    "Two pendulums hang side by side, one a little faster than the other, with a weak spring between them. Without the spring, each keeps its own beat. With it, there are two motions of the whole pair that keep a steady beat, and in each of them both pendulums take part, one more than the other. The two levels of a table are like those two motions.",
    "To find them you need the average of the diagonal, half the difference, and the link. The levels are at the average plus or minus √(half the difference² + link²). For 9, 3 and a link of 4 that's 6 ± 5, so 11 and 1. The link has pushed them apart, with 11 above the 9 and 1 below the 3.",
    "Then ask what a level is made of. The first line of the law says (E − H₁₁) a₁ = H₁₂ a₂. With E = 11 that's 2 a₁ = 4 a₂, so a₂ is half as long as a₁. Those are amplitudes. The chances are 1 to ¼, which means 80 percent and 20 percent.",
    "The other level has the same two percentages, swapped. It has to, because a particle that's in the upper state has no chance of being found in the lower one.",
  ],
  see: {
    demo: { plot: "spinpair" },
    guess: "Here two states of a hydrogen atom have a link that never changes, and a magnetic field raises the energy of one of them. You see what the upper level is made of. How big are the two parts without a field? And at 0.05 tesla, where half the difference is about as big as the link?",
    saw: "Without a field it's half and half. At 0.05 tesla it's 85% and 15%, and at 0.2 tesla 98.5% and 1.5%. The upper level leans more and more toward the state with the higher energy, but the other part never quite reaches zero.",
  },
  plan: [
    "Average = ½(H₁₁ + H₂₂). Half the difference = ½(H₁₁ − H₂₂).",
    "Long side = √(half the difference² + link²). The levels are the average ± the long side.",
    "To see what a level is made of, put it into a₂/a₁ = (E − H₁₁)/H₁₂.",
    "Square that ratio. The chance for state 1 is 1 ÷ (1 + ratio²).",
    "Check that the two levels add up to H₁₁ + H₂₂ and that the upper one leans toward the state with the higher energy.",
  ],
  say: {
    ask: "You have the two levels of a table. How do you find out what each of them is made of?",
    points: ["Put the energy into the first line of the law", "That gives the ratio of the two amplitudes", "Square it to get the ratio of the chances", "Scale the chances so they add up to 1"],
    model: "I put the energy of the level into the first line of the law. That tells me how long the arrow for state 2 is compared with the arrow for state 1. I square this ratio, because chances are squares of amplitudes. Then I scale the two chances so they add up to 1. For the other level I get the same two chances, swapped.",
  },
  step: "Work one through: two levels and what they are made of",
  before: { lesson: "maser", what: "how the two lines of the law give the levels of ammonia in a field" },
  make: (r, level): Made | null => {
    const system = r.pick(["An atom", "A molecule", "An electron in two linked boxes", "A quantum bit", "A pair of linked states in a crystal"]);
    const [h, l, c] = r.pick(TRIPLES), k = r.pick([1, 1, 1, 2, 3]), s = r.sign(), half = h * k * s, A = l * k, L = c * k, mid = r.int(-12, 30), up = r.chance(0.5), H1 = mid + half, H2 = mid - half, E = up ? mid + L : mid - L, link = r.chance(0.3) ? -A : A, ends = `H₁₁ = ${num(H1)} and H₂₂ = ${num(H2)}`;
    if (L > 45) return null;
    if (level === 1) {
      if (E === 0) return null;
      return {
        question: `${system} has ${ends}, and both links are ${num(link)}, in some unit of energy. What is the ${up ? "upper" : "lower"} level?`,
        right: { text: units(E), value: E, why: `The average is ${num(mid)} and half the difference is ${num(Math.abs(half))}. The long side is √(${Math.abs(half)}² + ${A}²) = ${L}. So ${num(mid)} ${up ? "+" : "−"} ${L} = ${num(E)}.` },
        wrong: [
          { text: units(up ? mid + Math.abs(half) + A : mid - Math.abs(half) - A), value: up ? mid + Math.abs(half) + A : mid - Math.abs(half) - A, why: "You just added half the difference and the link. They're the short sides of a right triangle.", mistake: "added-plainly", work: [`${Math.abs(half)} + ${A} = ${Math.abs(half) + A}`, `${num(mid)} ${up ? "+" : "−"} ${Math.abs(half) + A} = ${num(up ? mid + Math.abs(half) + A : mid - Math.abs(half) - A)}`] },
          { text: units(up ? mid - L : mid + L), value: up ? mid - L : mid + L, why: `That's the ${up ? "lower" : "upper"} level.`, mistake: "wrong-side", work: [`${num(mid)} ${up ? "−" : "+"} ${L} = ${num(up ? mid - L : mid + L)}`] },
          { text: units(up ? mid + Math.hypot(2 * half, A) : mid - Math.hypot(2 * half, A)), value: up ? mid + Math.hypot(2 * half, A) : mid - Math.hypot(2 * half, A), why: `You used the whole difference, ${2 * Math.abs(half)}. Only half of it goes into the triangle.`, mistake: "half-the-gap", work: [`√(${2 * Math.abs(half)}² + ${A}²) = ${num(Math.hypot(2 * half, A))}`] },
          { text: units(L), value: L, why: "That's how far each level is from the average. You still need the average itself.", mistake: "stopped-early", work: [`√(${Math.abs(half)}² + ${A}²) = ${L}`] },
        ],
        solution: [`Average: (${num(H1)} + ${minus(H2)}) / 2 = ${num(mid)}. Half the difference: ${num(Math.abs(half))}.`, `Long side: √(${Math.abs(half)}² + ${A}²) = √${num(L * L)} = ${L}. The sign of the link disappears when you square it.`, `The ${up ? "upper" : "lower"} level is ${num(mid)} ${up ? "+" : "−"} ${L} = ${num(E)}.`],
        sense: `It's ${up ? "above" : "below"} both numbers on the diagonal, as it should be. The other level is at ${num(up ? mid - L : mid + L)}.`,
        proof: () => tryMixtures(H1, H2, link, up).energy,
      };
    }
    const chance = (link * link) / (link * link + (E - H1) ** 2), ratio = (E - H1) / link;
    if (level === 2) {
      const one = r.chance(0.6), value = 100 * (one ? chance : 1 - chance);
      if (value < 6 || value > 94) return null;
      return {
        question: `${system} has ${ends}, and both links are ${num(link)}. It's in its ${up ? "upper" : "lower"} state, with E = ${num(E)}. What is the chance of finding it in state ${one ? 1 : 2}, in percent?`,
        right: { value, why: `a₂/a₁ = (${num(E)} − ${minus(H1)})/${minus(link)} = ${num(ratio, 4)}. Squared, that's ${num(ratio * ratio, 4)}, so state 1 has 1/(1 + ${num(ratio * ratio, 4)}) = ${num(100 * chance)} percent${one ? "" : `, and state 2 has the other ${num(100 - 100 * chance)}`}.` },
        wrong: [
          { value: (100 * (one ? 1 : Math.abs(ratio))) / (1 + Math.abs(ratio)), why: "You split it up by the amplitudes. The chances are their squares.", mistake: "not-squared", work: [`${one ? "1" : num(Math.abs(ratio), 4)}/(1 + ${num(Math.abs(ratio), 4)}) = ${num((one ? 1 : Math.abs(ratio)) / (1 + Math.abs(ratio)))}`] },
          { value: 100 - value, why: `That's the chance for state ${one ? 2 : 1}. The ${up ? "upper" : "lower"} state leans toward the state with the ${up ? "higher" : "lower"} energy.`, mistake: "wrong-side", work: [`${one ? `${num(ratio * ratio, 4)}` : "1"}/(1 + ${num(ratio * ratio, 4)}) = ${num(1 - value / 100)}`] },
          { value: 100 * ratio * ratio, why: "That's how much there is of state 2 for each part of state 1. It isn't a fraction of the whole yet.", mistake: "stopped-early", work: [`${minus(round(ratio, 4))}² = ${num(ratio * ratio, 4)}`] },
          { value: 50, why: "It's half and half only when both states have the same energy on the diagonal. Here they don't.", mistake: "one-part-only", work: ["Two states with a link, so half and half"] },
        ].filter((w) => w.value < 400),
        typed: { unit: "%", hint: "Put E into the first line: (E − H₁₁) a₁ = H₁₂ a₂. That gives you the ratio of the amplitudes, not the chances yet." },
        solution: [`First line of the law: (${num(E)} − ${minus(H1)}) a₁ = ${num(link)} a₂, so a₂/a₁ = ${num(ratio, 4)}.`, `That's a ratio of amplitudes. The chances are 1 to ${num(ratio * ratio, 4)}.`, `Together that's 1 + ${num(ratio * ratio, 4)} = ${num(1 + ratio * ratio, 4)}. State 1 has 1/${num(1 + ratio * ratio, 4)} = ${num(100 * chance)} percent.`, ...(one ? [] : [`State 2 has the rest: ${num(100 - 100 * chance)} percent.`])],
        sense: `State ${H1 > H2 ? 1 : 2} has the higher energy, and the ${up ? "upper" : "lower"} level should lean toward ${up ? "it" : "the other one"}, so this fits.`,
        proof: () => { const t = tryMixtures(H1, H2, link, up).chance; return 100 * (one ? t : 1 - t); },
      };
    }
    const kind = r.int(0, 2), E1 = mid + L, E2 = mid - L;
    if (kind === 0) {
      const want = r.chance(0.5);
      if (!want && H2 <= 1) return null;
      return {
        question: `You measure the two levels of ${system.toLowerCase()} and find ${num(E1)} and ${num(E2)}. From another experiment you know that H₁₁ = ${num(H1)}. ${want ? "How big is the link between the two states?" : "What is H₂₂?"}`,
        right: want ? { value: A, why: `The levels add up to H₁₁ + H₂₂, so H₂₂ = ${num(H2)}. Then (${num(E1)} − ${minus(H1)})(${num(E1)} − ${minus(H2)}) = ${num(A * A)}, which is the link squared.` } : { value: H2, why: `The levels add up to the same as the diagonal: ${num(E1)} + ${minus(E2)} = ${num(2 * mid)}. Then ${num(2 * mid)} − ${minus(H1)} = ${num(H2)}.` },
        wrong: want ? [
          { value: A * A, why: "That's the product of the two links, so it's the link squared. You still need the root.", mistake: "stopped-early", work: [`(${num(E1)} − ${minus(H1)}) × (${num(E1)} − ${minus(H2)}) = ${num(A * A)}`] },
          { value: L, why: "That's half the distance between the levels, the long side of the triangle. The link is one of the short sides.", mistake: "one-part-only", work: [`(${num(E1)} − ${minus(E2)}) / 2 = ${num(L)}`] },
          { value: L - Math.abs(half), why: "You just subtracted half the difference. In a right triangle you have to subtract the squares.", mistake: "added-plainly", work: [`${L} − ${Math.abs(half)} = ${L - Math.abs(half)}`] },
        ] : [
          { value: 2 * mid, why: "That's the sum of both numbers on the diagonal. You still have to subtract H₁₁.", mistake: "stopped-early", work: [`${num(E1)} + ${minus(E2)} = ${num(2 * mid)}`] },
          { value: H1 > mid ? E2 : E1, why: "You used one of the levels. But the link has pushed the levels away from the numbers on the diagonal.", mistake: "one-part-only", work: [`${num(H1)} belongs to ${num(H1 > mid ? E1 : E2)}, so H₂₂ is ${num(H1 > mid ? E2 : E1)}`] },
          { value: E1 - E2 - H1, why: "You used the difference between the levels. It's their sum that stays the same, whatever the link is.", mistake: "upside-down", work: [`${num(E1)} − ${minus(E2)} = ${num(2 * L)}`, `${num(2 * L)} − ${minus(H1)} = ${num(2 * L - H1)}`] },
        ],
        typed: { unit: "units", hint: want ? "First find H₂₂. The two levels add up to the same as the two numbers on the diagonal. Then use (E − H₁₁)(E − H₂₂) = link²." : "One thing about the two levels doesn't depend on the link at all. What do they add up to?" },
        solution: [
          "When you add the two levels, the root in the formula cancels, so together they make H₁₁ + H₂₂.",
          `${num(E1)} + ${minus(E2)} = ${num(2 * mid)}, so H₂₂ = ${num(2 * mid)} − ${minus(H1)} = ${num(H2)}.`,
          want ? `For either level, (E − H₁₁)(E − H₂₂) is the link squared: ${num(E1 - H1)} × ${num(E1 - H2)} = ${num(A * A)}.` : `As a check, the link squared is (${num(E1)} − ${minus(H1)}) × (${num(E1)} − ${minus(H2)}) = ${num(A * A)}, and that can't be negative.`,
          want ? `The root is ${A}.` : `Its root is the link, ${A}, so everything fits.`,
        ],
        sense: `Both numbers on the diagonal, ${num(H1)} and ${num(H2)}, are between the two levels, as they should be.`,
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
        question: `${system} has H₁₁ = ${num(mid + D)} and H₂₂ = ${num(mid - D)}. The links contain an i: H₁₂ = ${complex(p, q)} and H₂₁ = ${complex(p, -q)}. What is the upper level?`,
        right: { value, why: `The product of the links is ${p * p} + ${q * q} = ${p * p + q * q}. The average is ${num(mid)} and half the difference is ${D}, so the level is ${num(mid)} + √(${D * D} + ${p * p + q * q}) = ${num(value, 4)}.` },
        wrong: [
          { value: mid + Math.hypot(D, p), why: "You left out the part with the i. It counts just as much, because the size of the link is the length of an arrow.", mistake: "one-part-only", work: [`${num(mid)} + √(${D}² + ${Math.abs(p)}²) = ${num(mid + Math.hypot(D, p))}`] },
          { value: D * D + p * p >= q * q ? mid + Math.sqrt(D * D + p * p - q * q) : 0, why: "You squared the i to get −1. But H₁₂ is multiplied by its conjugate H₂₁, where the i has the other sign.", mistake: "upside-down", work: [`${D * D} + ${p * p} − ${q * q} = ${num(D * D + p * p - q * q)}`, `${num(mid)} + √${num(D * D + p * p - q * q)} = ${num(mid + Math.sqrt(Math.max(0, D * D + p * p - q * q)))}`] },
          { value: mid + D + size, why: "You just added half the difference and the size of the link. You have to add their squares.", mistake: "added-plainly", work: [`${num(mid)} + ${D} + ${num(size, 4)} = ${num(mid + D + size)}`] },
          { value: mid + Math.hypot(2 * D, size), why: `You used the whole difference ${2 * D}. Only half of it goes into the triangle.`, mistake: "half-the-gap", work: [`${num(mid)} + √(${2 * D}² + ${p * p + q * q}) = ${num(mid + Math.hypot(2 * D, size))}`] },
        ].filter((w) => w.value > 0.1),
        typed: { unit: "units", hint: "You need H₁₂ times H₂₁. A number times its own conjugate gives its length squared." },
        solution: [`H₁₂ H₂₁ = (${complex(p, q)})(${complex(p, -q)}) = ${p * p} + ${q * q} = ${p * p + q * q}, because the terms with a single i cancel and −i × i is 1.`, `The average is ${num(mid)}, and half the difference is ${D}.`, `The long side is √(${D * D} + ${p * p + q * q}) = ${num(Lc, 4)}.`, `Upper level: ${num(mid)} + ${num(Lc, 4)} = ${num(value, 4)}.`],
        sense: "The levels are ordinary real numbers even though the table has an i in it. That's because the links are conjugates.",
        proof: () => mid + Math.sqrt(after(table(D, -D, p, q), table(D, -D, p, q))[0][0][0]),
      };
    }
    const mean = 100 * (H1 - E2) / (E1 - E2);
    if (mean < 6 || mean > 94) return null;
    return {
      question: `${system} has the levels ${num(E1)} and ${num(E2)}. You put it in state 1, where H₁₁ = ${num(H1)}, and then measure its energy. What is the chance of getting the upper level, in percent?`,
      right: { value: mean, why: `Every measurement gives ${num(E1)} or ${num(E2)}, and the average has to be H₁₁ = ${num(H1)}. So the upper level has (${num(H1)} − ${minus(E2)}) out of ${num(E1 - E2)} parts, or ${num(mean)} percent.` },
      wrong: [
        { value: 100 - mean, why: "That's the chance of getting the lower level.", mistake: "wrong-side", work: [`(${num(E1)} − ${minus(H1)}) / ${num(E1 - E2)} = ${num(1 - mean / 100)}`] },
        { value: 100 * Math.sqrt(mean / 100), why: "That's the size of the amplitude. The chance is its square.", mistake: "not-squared", work: [`√${num(mean / 100, 4)} = ${num(Math.sqrt(mean / 100))}`] },
        { value: 50, why: "Two levels don't have to be equally likely. State 1 leans toward the level that's closer to it.", mistake: "one-part-only", work: ["Two levels, so half and half"] },
      ],
      typed: { unit: "%", hint: "Each measurement gives one of the two levels. If the system always starts in state 1, what does the average have to be?" },
      solution: [`Measuring the energy gives one of the two levels, ${num(E1)} or ${num(E2)}, and never anything in between.`, `But H₁₁ = ${num(H1)} is the average energy in state 1. That tells us the chance P of the upper level: P × ${minus(E1)} + (1 − P) × ${minus(E2)} = ${num(H1)}.`, `P = (${num(H1)} − ${minus(E2)}) / (${num(E1)} − ${minus(E2)}) = ${num(H1 - E2)}/${num(E1 - E2)} = ${num(mean / 100)}.`, "It's the same as the fraction of state 1 in the upper level, because the chance is the same in both directions."],
      sense: `H₁₁ is closer to the ${H1 > mid ? "upper" : "lower"} level, so that one is more likely.`,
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
  spot: "You know how some light vibrates, and it meets one or more filters. You're asked what a single photon does, or how many get through.",
  teach: [
    "A guard at a park entrance tosses a loaded coin for each visitor. Heads, and all of you goes in. Tails, and you stay out. Nobody gets in with just one leg. From far away it looks as if the gate lets through a steady fraction of the crowd, but that's only the coin, tossed over and over.",
    "A polarizing filter is a guard like that. How the coin is loaded depends on the angle θ between the photon's vibration and the filter's line. The amplitude for getting through is cos θ, and the chance is its square: 1 at 0°, ¾ at 30°, ½ at 45°, ¼ at 60° and nothing at 90°.",
    "The guard also does one more thing. Everybody who gets in is given a new coat. A photon that has passed vibrates along the filter, whatever it did before, so for the next filter you start over with the angle between the two filters. That's how a slanted filter between two crossed ones can let light through. It hands out coats that the last guard sometimes accepts.",
    "The chances multiply from step to step, but only when each step really checks the photon. If two paths through a crystal are brought back together in step and nothing recorded which one it took, you add the amplitudes, and it's as if the crystal had never been there.",
  ],
  see: {
    demo: { plot: "malus" },
    guess: "Read off the fraction at 45°. Now think of two filters at 90° to each other, with a third one between them at 45°. The light behind the first filter takes two steps of 45° each. What fraction gets through? And what if you take the third one out?",
    saw: "One step of 45° leaves 50%, so two of them leave 50% of 50%, or 25%. Without the slanted filter it's a single step of 90°, and there the curve is at zero. You add a filter and get more light!",
  },
  plan: [
    "How does the light vibrate before this filter? If it just passed a filter, it vibrates along that one.",
    "Find the angle from there to the next filter. For light you don't cut it in half.",
    "The chance is cos² of that angle.",
    "For filters one after another, multiply the chances.",
    "For two paths that nothing can tell apart, add the amplitudes first, then square.",
  ],
  say: {
    ask: "Two crossed filters let nothing through. Why does it get brighter when you put a third one in between?",
    points: ["A photon that passes a filter vibrates along that filter afterward", "The slanted filter gives some photons a new direction", "From there they have a chance at the last filter", "The filter doesn't only take light away, it also changes what's left"],
    model: "Behind the first filter all the photons are vertical, and the last filter is horizontal, so it stops every vertical photon. The slanted filter in the middle asks a new question. A photon that gets through it is now slanted, and nothing about it remembers that it was vertical. A slanted photon does have a chance at the last filter, so some light comes out at the end.",
  },
  step: "More filters, more light",
  before: { lesson: "polarization", what: "light that vibrates along a line, and what a filter does to it" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const angle = r.pick([10, 15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75, 80]), rad = (angle * Math.PI) / 180, p = cos2(angle);
      if (r.chance(0.3)) {
        const [color, E] = r.pick(COLORS);
        return {
          question: `A single ${color} photon, with an energy of ${num(E)} eV, vibrates along a line ${angle}° from vertical. It meets a vertical filter. What energy can a counter behind the filter find?`,
          right: { text: `${num(E)} eV or nothing at all`, value: "whole", why: `A photon goes through whole or not at all. At ${angle}° its chance of getting through is ${num(100 * p, 2)} percent.` },
          wrong: [
            { text: `${num(round(E * p, 2))} eV, the fraction that passes`, value: "share", why: `${num(100 * p, 2)} percent is the chance, not a piece of the photon. With less energy it would be light of a different color.`, mistake: "half-photon", work: [`${num(E)} × ${num(p)} = ${num(round(E * p, 2))} eV`] },
            { text: `${num(round(E * Math.cos(rad), 2))} eV, its part along the filter`, value: "part", why: "The part along the filter is an amplitude. It tells you about the chance, not about the energy.", mistake: "half-photon", work: [`${num(E)} × cos ${angle}° = ${num(round(E * Math.cos(rad), 2))} eV`] },
            { text: `${num(E)} eV for sure`, value: "sure", why: "That would be true only if it were already vertical. At a slant, nobody can say in advance.", mistake: "one-part-only", work: ["A photon can't be divided, so it gets through."] },
          ],
          solution: ["You never get part of a photon. Its energy h f goes with its color, and the color doesn't change.", `The amplitude to pass is cos ${angle}°, and the chance is the square, ${num(100 * p, 2)} percent.`, `So the counter finds ${num(E)} eV or nothing.`],
          sense: "Look at a colored lamp through a filter. It gets darker, but it keeps its color.",
          // Which of these energies belongs to light of the same color, so of the same frequency? And is it sure to pass?
          proof: () => { const f = 2.998e17 / (1239.8 / E), same = [["whole", E], ["share", E * p], ["part", E * Math.cos(rad)]].find(([, e]) => Math.abs((e as number) / 4.1357e-15 / f - 1) < 0.001); return p < 0.999 ? String(same?.[0]) : "sure"; },
        };
      }
      const N = r.pick([200, 400, 500, 800, 1000, 2000, 4000, 5000]), pass = r.chance(0.7), through = Math.round(N * p), value = pass ? through : N - through, spread = Math.round(Math.sqrt(N * p * (1 - p)));
      return {
        question: `${num(N)} photons all vibrate along a line ${angle}° from vertical. One after another, they meet a vertical filter. About how many ${pass ? "get through" : "are stopped"}?`,
        right: { value, why: `The chance of getting through is cos² ${angle}° = ${num(p)}. ${pass ? `Out of ${num(N)}, that's about ${num(through)}.` : `So about ${num(through)} get through and ${num(N - through)} are stopped.`}` },
        wrong: [
          { value: pass ? N * Math.cos(rad) : N * (1 - Math.cos(rad)), why: "You used cos θ itself. That's the amplitude, and the chance is its square.", mistake: "not-squared", work: [`${num(N)} × cos ${angle}° = ${num(N * Math.cos(rad), pass ? 4 : 5)}`, ...(pass ? [] : [`${num(N)} − ${num(N * Math.cos(rad), 5)} = ${num(N - N * Math.cos(rad))}`])] },
          { value: pass ? N * cos2(angle / 2) : N * (1 - cos2(angle / 2)), why: "You cut the angle in half. That's the rule for spin one half. For light, use the angle itself.", mistake: "spin-angle", work: [`cos² ${num(angle / 2)}° = ${num(cos2(angle / 2), 4)}`, `${num(N)} × ${num(cos2(angle / 2), 4)} = ${num(N * cos2(angle / 2), 4)}`, ...(pass ? [] : [`${num(N)} − ${num(N * cos2(angle / 2), 4)} = ${num(N - round(N * cos2(angle / 2), 4))}`])] },
          { value: N - value, why: pass ? "That many are stopped. You used the part across the filter instead of the part along it." : "That many get through.", mistake: "wrong-side", work: pass ? [`sin² ${angle}° = ${num(1 - p, 4)}`, `${num(N)} × ${num(1 - p, 4)}, about ${num(N - through)}`] : [`${num(N)} × ${num(p, 4)}, about ${num(through)}`] },
        ],
        typed: { unit: "photons", hint: `What is the amplitude for a photon at ${angle}° to be found vertical? And what is the chance?` },
        solution: [`For each photon, the amplitude for getting through is cos ${angle}° = ${num(Math.cos(rad))}.`, `The chance is its square, ${num(p)}.`, `So ${num(N)} × ${num(p)}, about ${num(through)}, get through${pass ? "." : `, and ${num(N)} − ${num(through)} = ${num(N - through)} are stopped.`}`],
        sense: `Each photon takes its chance on its own, so expect the count to be off by about ${spread}.`,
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
        question: `Vertical photons meet ${three ? "three filters" : "two filters"}, one after the other. The first is turned ${first}° from vertical, the second ${second}°${three ? `, the third ${third}°` : ""}. What percent of the photons get through ${three ? "all three" : "both"}?`,
        right: { value, why: `The steps are ${steps.map((s) => `${s}°`).join(", ")}. The chances multiply to ${ps.map((p) => num(p, 4)).join(" × ")} = ${num(value / 100)}.` },
        wrong: [
          { value: old, why: "You measured every angle from vertical. But behind the first filter, the photons vibrate along that filter.", mistake: "old-direction", work: [`${angles.map((q) => `cos² ${q}°`).join(" × ")} = ${num(old / 100)}`] },
          { value: steps.reduce((a, s) => a * Math.cos((s * Math.PI) / 180), 100), why: "Those are the amplitudes. You have to square each one.", mistake: "not-squared", work: [`${steps.map((s) => num(Math.cos((s * Math.PI) / 180), 4)).join(" × ")} = ${num(steps.reduce((a, s) => a * Math.cos((s * Math.PI) / 180), 1))}`] },
          { value: (100 * ps.reduce((a, b) => a + b, 0)) / ps.length, why: "You averaged the chances. But the filters come one after the other, so each one lets through its fraction of what's left.", mistake: "wrong-combining", work: [`(${ps.map((p) => num(p, 4)).join(" + ")}) / ${ps.length} = ${num(ps.reduce((a, b) => a + b, 0) / ps.length)}`] },
          { value: 100 * steps.map((s) => cos2(s / 2)).reduce((a, b) => a * b, 1), why: "You cut the angles in half. That's the rule for spin one half, not for light.", mistake: "spin-angle", work: [`${steps.map((s) => `cos² ${num(s / 2)}°`).join(" × ")} = ${num(steps.map((s) => cos2(s / 2)).reduce((a, b) => a * b, 1))}`] },
        ],
        typed: { unit: "%", hint: "How do the photons vibrate behind the first filter? Measure the next angle from there." },
        solution: [
          `At the first filter the angle is ${first}°, and cos² ${first}° = ${num(ps[0], 4)} is the fraction that gets through. Those photons now vibrate along ${first}°.`,
          `From there to the second filter it's ${second} − ${first} = ${step}°, and cos² ${step}° is ${num(ps[1], 4)}.`,
          ...(three ? [`Now they vibrate along ${second}°. To the third filter it's ${steps[2]}°, and cos² ${steps[2]}° = ${num(ps[2], 4)}.`] : []),
          `Each filter lets through its fraction of what's left, so we multiply: ${ps.map((p) => num(p, 4)).join(" × ")} = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: angles.at(-1) === 90 ? "With the last filter alone, nothing would get through, because it's horizontal." : `With the last filter alone it would be cos² ${angles.at(-1)}° = ${num(100 * cos2(angles.at(-1)!), 2)} percent.`,
        proof: () => 100 * throughFilters(angles),
      };
    }
    if (r.chance(0.5)) {
      const n = r.pick([2, 3, 4, 5, 6, 9, 10, 15, 18, 30]), end = r.pick([90, 90, 60, 45, 180]), step = end / n;
      if (step > 60 || step < 2) return null;
      const p = cos2(step), value = 100 * p ** n, fine = (x: number) => num(x, n > 9 ? 5 : 4), left = 1 - n * (1 - p);
      if (value > 99 || value < 1) return null;
      return {
        question: `You want to turn vertical light by ${end}° with a row of ${n} filters. Each one is turned ${num(step)}° more than the one before, so the last one is at ${end}°. What percent of the photons get through all of them?`,
        right: { value, why: `Every step is ${num(step)}°, with a chance of cos² ${num(step)}° = ${fine(p)}. For ${n} steps in a row that's ${fine(p)}${raised(n)} = ${num(value / 100)}.` },
        wrong: [
          { value: 100 * cos2(end), why: `That's a single step of ${end}°. In the row, each filter turns the photons by just one small step.`, mistake: "old-direction", work: [`cos² ${end}° = ${num(cos2(end))}`] },
          { value: 100 * p, why: `That's the chance at one filter. The photons have to get through all ${n}.`, mistake: "stopped-early", work: [`cos² ${num(step)}° = ${num(p)}`] },
          { value: 100 * Math.cos((step * Math.PI) / 180) ** n, why: "You used the amplitudes. The chance at each filter is the square.", mistake: "not-squared", work: [`${fine(Math.cos((step * Math.PI) / 180))}${raised(n)} = ${num(Math.cos((step * Math.PI) / 180) ** n)}`] },
          { value: snap(Math.max(0, 100 * left)), why: "You subtracted the same loss each time. But each filter takes its fraction of what's still there, not of what you started with.", mistake: "wrong-combining", work: [`1 − ${n} × ${num(1 - p, 4)} = ${num(snap(left))}${left < -1e-9 ? ", so nothing is left" : ""}`] },
        ],
        typed: { unit: "%", hint: "Behind each filter, the photons vibrate along it. How big is each step, and how many steps are there?" },
        solution: [`From each filter to the next it's ${num(step)}°, so each one lets through cos² ${num(step)}° = ${fine(p)}.`, "Each one works on what the one before let through, so the chances multiply.", `${fine(p)}${raised(n)} = ${num(value / 100)}, or ${num(value)} percent.`],
        sense: end === 90 ? "A single filter at 90° would let nothing through. The more filters you use, the smaller the steps, and the more light gets through." : end === 180 ? "At 180° the light vibrates along the same line as at the start. The row has turned it all the way around." : `A single filter at ${end}° would let ${num(100 * cos2(end), 2)} percent through.`,
        proof: () => 100 * throughFilters(Array.from({ length: n }, (_, i) => step * (i + 1))),
      };
    }
    const first = r.pick([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70]), last = r.pick([90, 90, 80, 70, 60, 45, 30]), how = r.pick(["blocked", "watched", "open"] as const), rad = (q: number) => (q * Math.PI) / 180;
    const along = Math.cos(rad(first)) * Math.cos(rad(last - first));
    // The other way: sin to go across the slant, then from the line at first − 90 to the last filter, which is −sin(last − first).
    const b = -Math.sin(rad(first)) * Math.sin(rad(last - first)), open = snap((along + b) ** 2), watched = along ** 2 + b ** 2, blocked = along ** 2, value = 100 * { blocked, watched, open }[how];
    if (value < 1.5) return null;
    const tell = { blocked: "The path of the photons that vibrate across that line is blocked", watched: "Both paths are open, but something in the crystal records which one each photon takes", open: "Both paths are open, they're brought back together in step, and nothing records which one a photon took" }[how];
    return {
      question: `Vertical photons enter a calcite crystal. It sends photons that vibrate along a line at ${first}° down one path, and photons that vibrate across that line down another. ${tell}. Behind the crystal is a filter at ${last}° from vertical. What percent of the photons get through?`,
      right: { value, why: how === "open" ? `The amplitudes of the two paths add up to cos ${last}°, just as if there were no crystal. The chance is ${num(value)} percent.` : how === "watched" ? `The two paths can be told apart, so their chances add: ${num(100 * along ** 2, 4)} + ${num(100 * b ** 2, 4)} = ${num(value)} percent.` : `Only one path is left: cos² ${first}° × cos² ${Math.abs(last - first)}° = ${num(value / 100)}.` },
      wrong: [
        { value: 100 * (how === "open" ? watched : open), why: how === "open" ? "You added the chances of the two paths. Nothing can tell which one was taken, so you have to add the amplitudes first." : how === "watched" ? "You added the amplitudes. But here the path is recorded, so you add the chances." : `That's what you'd get without a crystal, or with both paths open. Here one of them is blocked.`, mistake: how === "blocked" ? "one-part-only" : "wrong-combining", work: [how === "open" ? `${num(100 * along ** 2, 4)} + ${num(100 * b ** 2, 4)} = ${num(100 * watched)}` : `cos² ${last}° = ${num(cos2(last))}`] },
        { value: 100 * (how === "blocked" ? watched : blocked), why: how === "blocked" ? "You counted both paths, but one of them is blocked." : "You counted only the path along the slant. The photons can also come by the other one.", mistake: "one-part-only", work: [how === "blocked" ? `${num(100 * along ** 2, 4)} + ${num(100 * b ** 2, 4)} = ${num(100 * watched)}` : `cos² ${first}° × cos² ${Math.abs(last - first)}° = ${num(blocked)}`] },
        { value: 100 * cos2(first), why: "That's only the first step, onto the path along the slant. The photons still have to pass the filter at the end.", mistake: "stopped-early", work: [`cos² ${first}° = ${num(cos2(first))}`] },
      ],
      typed: { unit: "%", hint: "Two paths lead to the end, unless one is blocked. If anything can tell which one the photon took, the chances add. If not, the amplitudes add." },
      solution: [
        `On the path along the slant, the amplitude is cos ${first}° × cos ${Math.abs(last - first)}° = ${num(along, 4)}.`,
        `On the path across it, the amplitude is −sin ${first}° × sin${last < first ? `(${num(last - first)}°)` : ` ${last - first}°`} = ${num(b, 4)}.`,
        how === "open" ? `Nothing can tell the paths apart, so add the amplitudes: ${num(along, 4)} ${b < 0 ? "−" : "+"} ${num(Math.abs(b), 4)} = ${num(along + b)}. That is cos ${last}°.` : how === "watched" ? `The path is recorded, so square first: ${num(along ** 2)} and ${num(b ** 2)}. Then add.` : "The second path is blocked, so only the first one counts.",
        `The chance is ${num(value / 100)}, or ${num(value)} percent.`,
      ],
      sense: how === "open" ? "The crystal has changed nothing. As long as nothing checks the path, the photon stays as it was." : how === "watched" ? `Without a record it would be ${num(100 * open)} percent. Recording the path changes what happens.` : last === 90 ? "With both paths open and no record, nothing would get through. Blocking a path lets light through!" : `With both paths open and no record it would be cos² ${last}° = ${num(100 * open)} percent.`,
      proof: () => {
        const paths = [first, first - 90].map((q) => { const [x, y] = [Math.sin(rad(q)), Math.cos(rad(q))]; return y * (x * Math.sin(rad(last)) + y * Math.cos(rad(last))); });
        return 100 * (how === "blocked" ? paths[0] ** 2 : how === "watched" ? paths[0] ** 2 + paths[1] ** 2 : (paths[0] + paths[1]) ** 2);
      },
    };
  },
};

const circularLight: Idea = {
  id: "circular-light", name: "Light that turns", concept: true,
  spot: "The light is called R or L or circular, or you're asked about its angular momentum. Or light that vibrates along a line gets split into its two circular parts.",
  teach: [
    "Tie a rope to a door handle and shake the other end up and down. A wave runs along it, and every piece of the rope goes up and down. Now move your hand in a circle instead. The wave becomes a corkscrew, and every piece of the rope goes around. This second wave can twist something at the far end, and the first one can't.",
    "Light can do both. Take two equal vibrations, one up and down and one sideways. In step, they make a slanted line. Let one run a quarter of a cycle behind the other, and the tip of the field goes around in a circle. That quarter is the i in x + i y. If you rotate the light around its line of flight, a circle is still the same circle. Only the clock hand has turned.",
    "Every circular photon carries a fixed amount of angular momentum along its flight, +ħ for an R and −ħ for an L. There's nothing in between, not even zero. A spin-one atom at rest can have zero, but a photon has no mass and can't be at rest.",
    "So what about light that vibrates along a line? It's an equal mixture of R and L. Each photon that gets absorbed gives +ħ or −ħ, like a coin toss. Over many photons the average is zero, even though no single photon ever brought zero.",
  ],
  see: {
    demo: { plot: "tippath" },
    guess: "The light is coming straight at you, and the curve is the path of the tip of its field. With no delay it's a slanted line. By how many degrees does the up-and-down part have to lag to make a circle? There's a second delay that also makes one. What's different there?",
    saw: "At 90° it's a circle, and at 270° it's a circle again, but the tip goes around the other way. Those are the two circular kinds, R and L. On a circle the tip is always the same distance from the middle, so no filter direction is better than another. (The graph is wider than it is high, so the circle looks stretched.)",
  },
  plan: [
    "Say what kind of light it is: along a line, R, L, or a mixture.",
    "For an ordinary filter, split it into along and across. A circle has equal parts for every direction.",
    "For angular momentum, split it into R and L. R brings +ħ, and L brings −ħ.",
    "Square the amplitudes to get the chances, and remember that each photon gives one whole answer.",
    "After the test, the photon is in the state you found.",
  ],
  say: {
    ask: "Light vibrates along a line, and something absorbs one of its photons. How much does that photon twist it?",
    points: ["A photon has only two answers for its angular momentum, +ħ and −ħ", "Light along a line is an equal mixture of R and L", "Each photon gives one or the other, with equal chance", "Only the average over many photons is zero"],
    model: "It gives a full unit of twist, +ħ or −ħ, and nobody can say in advance which. Light along a line is made of equal parts of R and L, so both answers are equally likely. Many photons together give no twist on average. But a single one never gives zero, because a photon has no such state.",
  },
  step: "What a photon carries",
  before: { lesson: "spin-one", what: "the three states of a spin-one atom, with +ħ, 0 and −ħ along a line" },
  make: fromCases({
    1: [
      (r) => {
        const h = r.pick(["R", "L"]), angle = r.pick(["is vertical", "is horizontal", "is tilted by 30°", "is tilted by 45°", "is tilted by 72°"]);
        return {
          question: `A single ${h} photon meets an ordinary polarizing filter that ${angle}. What is its chance of getting through?`,
          right: ["One half", "Its amplitude has the size 1/√2 for every direction, so the angle of the filter doesn't matter."],
          wrong: [["It depends on the angle, as cos² θ", "That's true for light that vibrates along a line. A circle has no line to measure an angle from.", "circle-as-line"], ["It always gets through, since its field points along the filter at some moment", "The filter doesn't check at one moment. What counts is the photon's amplitude for this direction, and that has the size 1/√2 all the time.", "circle-as-line"], ["1/√2, or 71 percent", "That's the size of the amplitude. The chance is its square.", "not-squared"]],
          solution: ["Split the light into two vibrations, along the filter and across it.", "For circular light both have the same size, 1/√2, whichever line you choose.", "The chance is the square, ½."],
          sense: "Turn a filter in front of circular light, and the brightness doesn't change at all.",
          because: "If one direction were better than another, a circle wouldn't look the same from every side. And the two chances, along and across, have to add up to 1.",
        };
      },
      (r) => {
        const h = r.pick(["R", "L"]), n = r.pick([200, 500, 1000, 3000]), sign = h === "R" ? "+" : "−";
        return {
          question: `A black disk absorbs ${num(n)} photons, all of them ${h}. How much angular momentum along the beam does it get?`,
          right: [`${sign}${num(n)} ħ`, `Every ${h} photon brings ${sign}ħ, and with the same sign each time, they add up.`],
          wrong: [["About zero, because the answers cancel", "They cancel for light along a line, where +ħ and −ħ are equally likely. Here every photon gives the same answer.", "circle-as-line"], [`${sign}${num(n / 2)} ħ, because each photon brings ½ ħ`, "Half of ħ goes with spin one half. A photon has spin one and brings a whole ħ.", "spin-angle"], [`${sign === "+" ? "−" : "+"}${num(n)} ħ`, `You have the right size, but ${h} is the state with ${sign}ħ along the flight.`, "wrong-side"]],
          solution: [`An ${h} photon carries ${sign}ħ along its direction of flight.`, `All ${num(n)} are alike, so together they bring ${sign}${num(n)} ħ.`],
          sense: "It's a tiny twist, but in 1936 Richard Beth measured one like it with a crystal plate hanging on a thin thread.",
          because: "Send the same number of the other kind after them, and the twist is undone. So each kind has to bring its own fixed sign.",
        };
      },
      (r) => {
        const [state, name, what, wrong] = r.pick([["(x + i y)/√2", "goes around in a circle", "The i means one vibration is a quarter of a cycle out of step with the other.", "along a slanted line"], ["(x − i y)/√2", "goes around in a circle", "The −i means a quarter of a cycle out of step too, but the tip goes around the opposite way from (x + i y)/√2.", "along a slanted line"], ["(x + y)/√2", "vibrates along a line at 45°", "Both vibrations are in step, so they peak together.", "around in a circle"], ["(x − y)/√2", "vibrates along a line at 45°", "Both vibrations are in step, but one of them is flipped, so the line leans the other way from (x + y)/√2.", "around in a circle"]] as const);
        const circle = state.includes("i y");
        return {
          question: `The state of a photon is ${state}, where x vibrates from side to side and y vibrates up and down. What does its field do?`,
          right: [`It ${name}`, what],
          wrong: [[circle ? "It vibrates along a slanted line" : "It goes around in a circle", circle ? "That would be true without the i. The i puts one vibration a quarter of a cycle behind the other." : `Going ${wrong} takes a quarter turn between the two hands, and that would show up as an i.`, circle ? "circle-as-line" : "wrong-side"], ["It vibrates up and down only", "There's as much x in this state as y.", "one-part-only"]],
          solution: ["Both vibrations have the same size, 1/√2. What matters is the angle between their clock hands.", what, `So the field ${name}.`],
          sense: "In step, you get a line. A quarter of a cycle out of step, you get a circle.",
          because: circle ? "When one is at its peak, the other passes through zero. So the field is never zero, and its tip has to go around." : "Both are zero at the same moment, so the field vanishes twice in every cycle. On a circle it would never vanish.",
        };
      },
      (r) => {
        const [dir, thing] = r.pick([["from side to side", "x"], ["up and down", "y"], ["along a line at 45°", "a slanted line"]] as const);
        return {
          question: `Light vibrates ${dir}. What is it made of if you use R and L as the base states?`,
          right: ["Equal amounts of R and L", "Add two circles going around in opposite directions, and you get a vibration along a line."],
          wrong: [["Only R", "R alone goes around in a circle. To get a line, you need L to cancel the part across that line.", "one-part-only"], ["Neither, because a line doesn't go around", "The two directions cancel in the sum. But both are in it.", "average-is-answer"]],
          solution: ["R and L are two arrows going around in opposite directions.", "When you add them, their parts across one line cancel at every moment, and their parts along it add up.", `So ${thing} needs equal amounts of both. The angle between their two hands at the start decides which way the line points.`],
          sense: "It's the same trick as building one back-and-forth vibration out of two hands turning opposite ways.",
          because: "Light like this gives no twist on average. That works only if R and L are there in equal parts.",
        };
      },
    ],
    2: [
      (r) => {
        const n = r.pick([400, 600, 1000, 5000]), dir = r.pick(["up and down", "from side to side", "along a slanted line"]);
        return {
          question: `${num(n)} photons that vibrate ${dir} are absorbed one after another, and a very sensitive instrument records the angular momentum along the beam that each one brings. What does the list look like?`,
          right: [`About ${num(n / 2)} times +ħ and ${num(n / 2)} times −ħ`, "The state is an equal mixture of R and L, and each photon gives one of those two answers at random."],
          wrong: [[`${num(n)} times 0`, "Zero is the average of the list, but it isn't on the list. A photon has no state with zero.", "average-is-answer"], ["About a third each of +ħ, 0 and −ħ", "A spin-one atom at rest has three answers. A photon has only two, because it has no mass.", "one-part-only"], [`${num(n)} times ½ ħ`, "Mixing changes how often each answer comes up, but it doesn't create new answers.", "average-is-answer"]],
          solution: ["A photon has two answers for its angular momentum along the flight, +ħ and −ħ.", "Light along a line has an amplitude of size 1/√2 for each, so the chance is ½ for each.", `Of ${num(n)} photons, about half give +ħ and half −ħ.`],
          sense: "Add up the list and you get about zero. That's why light like this seems to carry no twist.",
          because: "Sort the light into R and L first. Half of the photons come out on each side, and every one of them brings its full +ħ or −ħ.",
        };
      },
      (r) => {
        const [angle, share, sq] = r.pick([[30, "37.5 percent", "¾"], [20, "44 percent", "0.88"], [60, "12.5 percent", "¼"], [70, "6 percent", "0.12"], [90, "None", "0"]] as const), h = r.pick(["R", "L"]);
        return {
          question: `${h} photons meet a vertical filter and then a second one, turned ${angle}° from vertical. What fraction of them gets through both?`,
          right: [share, `Half pass the first one and come out vertical. From there it's an ordinary step of ${angle}°, with a chance of ${sq}.`],
          wrong: [["25 percent, however you turn the second one", "The second filter would pass half only if the light were still circular. Behind the first filter it vibrates up and down.", "old-direction"], [angle === 90 ? "One half, since the field goes around through both directions" : "One half, since the second filter just passes on whatever the first one let through", "Every filter asks again. The photons behind the first one are vertical, and the second one is at an angle to that.", "one-part-only"]],
          solution: ["At the first filter the chance is ½, because circular light has no favorite direction.", "Behind it the photons aren't circular anymore. They vibrate up and down.", `The second filter passes cos² ${angle}° = ${sq} of those, which leaves ½ × ${sq}.`],
          sense: angle === 90 ? "Two crossed filters stop everything, whatever light you send in." : "The first filter has turned a circle into a line.",
          because: "Nobody could tell from the light between the two filters whether it was R, L or slanted before.",
        };
      },
      (r) => {
        const [a, b, sign] = r.pick([["R", "L", "+"], ["L", "R", "−"]] as const), n = r.pick([1, 1000, 1000000]);
        return {
          question: `A thin crystal plate turns ${a} light into ${b} light. How much angular momentum does the plate pick up ${n === 1 ? "from each photon" : `from ${num(n)} photons`}?`,
          right: [`${sign}${n === 1 ? "2" : num(2 * n)} ħ`, `Each photon comes in with ${sign}ħ and leaves with ${sign === "+" ? "−" : "+"}ħ. The difference is 2ħ, and it goes to the plate.`],
          wrong: [[`${sign}${n === 1 ? "" : `${num(n)} `}ħ`, "That would only bring each photon to zero. But it leaves with the opposite angular momentum, and that takes one more ħ.", "one-part-only"], ["None, because no photon is absorbed", "The photons do go on, but they circle the other way. What they lost, the plate gained.", "one-part-only"]],
          solution: [`Each photon comes in with ${sign}ħ and leaves with ${sign === "+" ? "−" : "+"}ħ.`, `So each photon changes by ${sign === "+" ? "−2" : "+2"} ħ.`, `The total can't change, so the plate gets ${sign}2 ħ from each${n === 1 ? "" : `, or ${sign}${num(2 * n)} ħ in all`}.`],
          sense: "A plate that reverses circular light gets twisted twice as hard as a black one that absorbs it.",
          because: "A ball that bounces back from a wall gives the wall twice the push of a ball that sticks. Here it's the same with angular momentum.",
        };
      },
      (r) => {
        const h = r.pick(["R", "L"]), angle = r.pick([20, 35, 50, 90]);
        return {
          question: `You have a source of ${h} light, and you turn the whole source by ${angle}° around the line of flight. How can a friend at the other end tell?`,
          right: ["They can't, because only its clock hand has turned", "A circle you've turned is still the same circle. The state gets multiplied by a number of length 1, so with this light alone no chance changes."],
          wrong: [[`The light now vibrates along a line ${angle}° away`, "Light along a line would do that. Circular light has no line to turn.", "circle-as-line"], [`${h === "R" ? "R" : "L"} photons become ${h === "R" ? "L" : "R"} photons, or at least some of them do`, "Turning the source doesn't change which way the field goes around. A clock on the wall still runs clockwise if you hang it crooked.", "wrong-side"]],
          solution: ["Turn the state, and x and y each become a mixture of both.", `Put them together, and you get the old ${h} times a number of length 1, which is a clock hand turned by ${angle}°.`, "Chances are squares of lengths, so nothing your friend can measure has changed."],
          sense: "That extra turn of the hand is exactly what tells us the photon carries one unit of ħ.",
          because: "If your friend could tell, the light would have to have a favorite direction across its flight. But a circle has none.",
        };
      },
      (r) => {
        const thing = r.pick(["a spin-one atom at rest", "a spin-one nucleus", "a spin-one atom in a slow beam"]);
        return {
          question: `Along any line, the angular momentum of ${thing} can be +ħ, 0 or −ħ. A photon has spin one too. Which of these can it have along its flight?`,
          right: ["Only +ħ and −ħ, because it's never at rest", "It has no mass, so you can never catch up with it. Its line of flight is always special, and the state 0 is allowed to be missing."],
          wrong: [["All three, because it has spin one", "That's right for anything that can be at rest. The photon is the exception, and experiments never find the 0.", "one-part-only"], ["+½ ħ and −½ ħ, because there are two states", "Having two states doesn't make it spin one half. Rotate an R photon by θ, and its hand turns by all of θ, not half of it.", "spin-angle"]],
          solution: ["You can bring a particle with mass to rest. Then no direction is special, and tilting it has to be able to give all three states.", "You can't bring a photon to rest, and its flight always marks one direction.", "So the state with 0 doesn't have to exist, and for light it doesn't."],
          sense: "It fits with the two ways light can vibrate. You get two states, no matter how you count them.",
          because: "The field of light vibrates only across the flight. A state with 0 would have to vibrate along the flight, and there's no such light in empty space.",
        };
      },
    ],
    3: [
      (r) => {
        const [h, k] = r.pick([["R", "R"], ["R", "L"], ["L", "R"], ["L", "L"]] as const), angle = r.pick(["a vertical", "a tilted", "a horizontal"]);
        return {
          question: `${h} photons meet ${angle} polarizing filter. Behind it is a device that lets only ${k} photons through. What fraction of the photons makes it to the end?`,
          right: ["One quarter", `Half pass the filter. Those now vibrate along a line, which is half R and half L, so half of them pass the ${k} device.`],
          wrong: [[h === k ? "One half, because they're still what they were" : "None, because R isn't L", h === k ? "They aren't anymore. The filter has put them in a new state, an equal mixture of R and L." : "That was true at the start. But behind the filter each photon vibrates along a line, and that has as much R in it as L.", "old-direction"], ["One half of 1/√2, about 35 percent", "One of these numbers is an amplitude. You have to square it in both steps.", "not-squared"]],
          solution: [`At the filter, the amplitude of ${h} for any line has the size 1/√2, so the chance is ½.`, "Behind it the photon vibrates along a line, and nothing is left of the circle.", `A line is an equal mixture of R and L, so the chance for ${k} is ½ again.`, "One step after the other gives ½ × ½ = ¼."],
          sense: h === k ? "Without the polarizing filter, all of them would make it." : "Without the polarizing filter, none would make it. You add an obstacle, and some get through.",
          because: "Half the photons stop at the filter. Behind it, R and L are equally likely by symmetry, so each gets half of the other half.",
        };
      },
      (r) => {
        const n = r.pick([1000, 2000, 10000]);
        return {
          question: `One lamp sends out photons that are each (R + L)/√2. Another sends out R photons and L photons, half and half, in random order. You have ${num(n)} from each and one polarizing filter. Can you tell the lamps apart?`,
          right: ["Yes: turn the filter. The first lamp goes from bright to dark, and the second always passes half", "The first is light along a line. In the second, each photon is circular, and half of those pass at every angle."],
          wrong: [["No, because both are half R and half L", "The fractions are the same. But in the first lamp both amplitudes belong to one photon and can cancel. In the second they belong to different photons.", "one-part-only"], ["Yes: turn the filter. The first lamp always passes half, and the second goes from bright to dark", "It's the other way around. (R + L)/√2 vibrates along a line, and a line has a favorite angle.", "wrong-side"]],
          solution: ["(R + L)/√2 is x, light that vibrates from side to side. It passes a filter as cos² θ, so it can be all or nothing.", "A random string of R and L is something else. Each photon passes with a chance of ½ at any angle.", "So turn the filter and watch. With the first lamp the count swings between everything and nothing, and with the second it stays at half."],
          sense: "Adding amplitudes and adding chances are two different things, and here you can see the difference with your own eyes.",
          because: "Turn the filter to vertical. Then nothing from the first lamp gets through, and no random mixture of circular photons could do that.",
        };
      },
      (r) => {
        const what = r.pick(["Sugar water", "A solution of a certain medicine", "A quartz crystal, with the light going along its axis,"]);
        return {
          question: `${what} lets R light and L light through equally well, but the hand of one gets a little ahead of the other's. You send in light that vibrates up and down. What comes out?`,
          right: ["Light that vibrates along a line, but the line has turned", "It's still an equal mixture of R and L. Only the angle between their two hands has changed, and that sets the direction of the line."],
          wrong: [["Circular light, because one of the two has won", "Neither one got stronger. Equal amounts of R and L still make a line.", "circle-as-line"], ["Light that vibrates up and down as before, because both pass equally well", "The sizes are the same, that's true. But the angle between the two hands counts too.", "one-part-only"]],
          solution: ["Up and down is an equal mixture of R and L.", "Along the way both keep their size, but one hand gets ahead of the other.", "When you add them, they still make a line. But the place where the two arrows meet has moved, so the line is at a different angle."],
          sense: "People use this to measure the sugar in grape juice. The more sugar there is, the farther the line turns.",
          because: "It's like a sideways spin in a magnetic field. Up and down keep their sizes, their hands drift apart, and the sideways direction turns.",
        };
      },
      (r) => {
        const [a, b, pa, pb, mean] = r.pick([["0.8", "0.6", "64", "36", "+0.28 ħ"], ["0.6", "0.8", "36", "64", "−0.28 ħ"], ["0.96", "0.28", "92", "8", "+0.84 ħ"]] as const), plain = a === "0.8" ? "+0.2 ħ" : a === "0.6" ? "−0.2 ħ" : "+0.68 ħ";
        return {
          question: `A photon is in the state ${a} R + ${b} L. A black disk absorbs many photons like this. What does each one bring, and what is the average?`,
          right: [`Each brings +ħ or −ħ, on average ${mean}`, `The chances are ${pa} and ${pb} percent, and the average is the difference between them.`],
          wrong: [[`Each brings ${mean}`, "That's the average. A single photon has only two answers, +ħ and −ħ.", "average-is-answer"], [`Each brings +ħ or −ħ, on average ${plain}`, "You subtracted the amplitudes. The chances are their squares.", "not-squared"]],
          solution: [`The chance for R is ${a}², about ${pa} percent, and for L it's ${b}², about ${pb} percent.`, "Each photon gives one whole answer, +ħ or −ħ.", `The average is the chance for R minus the chance for L, times ħ: ${mean}.`],
          sense: "The field of this light goes around in an ellipse. The rounder it is, the closer the average gets to a full ħ.",
          because: "With equal amounts the average has to be zero, and with R alone it has to be a full +ħ. The difference of the chances gives you both.",
        };
      },
      (r) => {
        const n = r.pick([500, 1000, 4000]);
        return {
          question: `${num(n)} R photons arrive at a polarizing filter. Half of them get through and then vibrate along a line. The other half are absorbed. How much angular momentum does the filter pick up in all, on average?`,
          right: [`+${num(n)} ħ, everything that came in`, "What gets through vibrates along a line and carries nothing on average. So all of it stayed in the filter."],
          wrong: [[`+${num(n / 2)} ħ, from the photons it absorbed`, "You're right about the absorbed ones. But the ones that got through lost theirs too, because they came in circular and left vibrating along a line.", "one-part-only"], ["Nothing, because an ordinary filter can't twist anything", "Something has to pick it up. The photons come in with +ħ each, and the ones that leave have an average of zero.", "one-part-only"]],
          solution: [`Together the photons bring in +${num(n)} ħ.`, `The ${num(n / 2)} that leave vibrate along a line. That's half R and half L, so on average they carry nothing.`, `The difference stayed in the filter: +${num(n)} ħ.`],
          sense: "Hang the filter on a thin thread, and circular light would slowly turn it.",
          because: "Angular momentum can't disappear. Count it for the light and the filter together, and it has to be the same before and after.",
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
  spot: "You're asked about K-mesons, their strangeness S, the short-lived and long-lived kinds, or how many of a beam act as anti-K later on.",
  teach: [
    "Think of light and filters again. Vertical and horizontal are one pair of answers. The two slants are another pair, and each of those is an equal mixture of the first two. K-mesons have two pairs of answers in the same way. A block of matter asks whether you're K or anti-K. A long flight through empty space asks whether you're the short-lived or the long-lived kind.",
    "No particle can be definite about both. A pure K is half short-lived and half long-lived, and the long-lived kind is half K and half anti-K. So start with 1,000 K and wait. The short-lived half dies, and 500 are left, all long-lived. Send these into a block of matter, and 250 act as K and 250 as anti-K, even though you started without a single anti-K.",
    "Why are there two kinds at all? Both K and anti-K can decay into two pions. In the sum of the two, the amplitudes for this add up, so it dies fast. In the difference they cancel, so it has to wait for rarer decays.",
    "While both kinds are still around, their hands also drift apart, because the two have very slightly different energies. To find the anti-K at some moment, draw two arrows, one of length 1 and one that has shrunk and turned, and look at the gap between their tips. Half of that gap is the amplitude.",
  ],
  see: {
    demo: { plot: "kaonmix" },
    guess: "Set the drift between the hands to zero, so nothing swings. Will any anti-K show up at all? And what fraction of the beam will they be after 15 short lifetimes?",
    saw: "They show up anyway, slowly and with no swinging, because the short-lived half dies away. Both curves end near 24%, close to a quarter. With the measured drift of 0.47, the anti-K even get ahead for a while, most clearly at about 5 lifetimes.",
  },
  plan: [
    "For a reaction, add up S before and after. The strong force keeps the total the same.",
    "Write the beam in the pair that fits the next step: short-lived and long-lived for waiting, K and anti-K for matter.",
    "Each state of one pair is an equal mixture of the other pair.",
    "In between, use the arrows: ¼ (1 + e^(−t) ∓ 2 e^(−t/2) cos of the angle), with t in short lifetimes. Use minus for anti-K and plus for K.",
  ],
  say: {
    ask: "A beam of pure K flies through empty space, and later there are anti-K in it. Where do they come from?",
    points: ["K isn't a state with one energy and one lifetime", "It's an equal mixture of a short-lived and a long-lived kind", "The short-lived part dies away, and the two hands drift apart", "What's left isn't pure K anymore, so it has some anti-K in it"],
    model: "Nothing has to be added on the way. A K is an equal mixture of two kinds, one that dies quickly and one that lasts. As long as both are there in equal amounts and in step, together they make a K. Once the short-lived kind has died, only the long-lived one is left, and that's half K and half anti-K. So the K beam grows anti-K all on its own.",
  },
  step: "The strange K-meson",
  before: { lesson: "symmetry", what: "particles, antiparticles, and why the laws aren't quite the same for both" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.35)) {
        const [meet, S0, out, S1, name, quarks] = r.pick(REACTIONS), S = S0 - S1;
        const wrong = ([[-S, "You have the right size but the wrong sign. Put it into the sum and see whether the total stays the same.", "upside-down", `${signed(S0)} before, ${signed(S1 - S)} after`], [-S1, `You made the total afterward come out to 0. But it was ${signed(S0)} before.`, "one-part-only", `${signed(S1)} needs ${signed(-S1)}`], [0, "The strong force keeps the total S the same, not the S of each particle. The last one has to make the totals match.", "one-part-only", "Nothing strange went in, or it's used up"], [S1, "That's the S of the particles you already know. The last one has to bring the total back to what it was.", "stopped-early", `Known: ${signed(S1)}`], [S0, "That's the total. The other particles have an S too, so you still have to subtract theirs.", "stopped-early", `Total: ${signed(S0)}`], [S + 1, "Add it up again, and the total comes out one too high.", "upside-down", `${signed(S1 + S + 1)} after`]] as const).filter((w, i, all) => w[0] !== S && all.findIndex((v) => v[0] === w[0]) === i).slice(0, 3);
        return {
          question: `${meet}. Out come ${out}, plus one more particle, all made by the strong force. Protons, neutrons and pions have S = 0. What is the strangeness S of the last particle?`,
          right: { text: `S = ${signed(S)}`, value: S, why: `The total is ${signed(S0)} before. Afterward the known particles have ${signed(S1)}, so the last one must have ${signed(S)}.` },
          wrong: wrong.map(([value, why, mistake, work]) => ({ text: `S = ${signed(value)}`, value, why, mistake, work: [work] })),
          solution: [`Before the reaction, S adds up to ${signed(S0)}. The strong force keeps that total the same.`, `Afterward you have ${signed(S1)} from the particles you know, plus the S of the last one.`, `So S = ${signed(S0)} − ${minus(S1)} = ${signed(S)}. In nature, it's ${name}.`],
          sense: "The strong force can make strange particles or pass strangeness along, but the total S always stays what it was.",
          proof: () => [...quarks].reduce((sum, q) => sum + (q === "S" ? 1 : q === "s" ? -1 : 0), 0),
        };
      }
      const N = r.pick([200, 400, 600, 800, 1000, 1200, 2000, 3000, 4000, 6000, 10000, 20000]), start = r.pick(["K", "anti-K"] as const), ask = r.pick(["left", "same", "other", "died"] as const), other = start === "K" ? "anti-K" : "K", value = ask === "left" || ask === "died" ? N / 2 : N / 4;
      return {
        question: `A beam starts out as ${num(N)} pure ${start} mesons. You wait until the short-lived kind is gone, but not so long that the long-lived kind has started to die. ${{ left: "How many mesons are left?", same: `How many of them would now act as ${start} in a block of matter?`, other: `How many of them would now act as ${other} in a block of matter?`, died: "How many have died by then?" }[ask]}`,
        right: { value, why: ask === "left" || ask === "died" ? `Each meson is an equal mixture of the two kinds. Half of them, ${num(N / 2)}, die as the short-lived kind, and the other half are left.` : `Half are left, all of the long-lived kind. That kind is half K and half anti-K, so you get ${num(N)} ÷ 2 ÷ 2 = ${num(N / 4)}.` },
        wrong: [
          { value: N, why: ask === "other" ? "That's the whole beam. Half of it dies, and the rest is split between K and anti-K." : ask === "died" ? "They don't all die in this time. Only half of each meson's state is the kind that dies quickly." : "The beam doesn't stay as it was. Half of each meson's state is the kind that dies quickly.", mistake: "one-part-only", work: [`All ${num(N)}`] },
          { value: value === N / 2 ? N / 4 : N / 2, why: value === N / 2 ? "You divided by two once too often. This question isn't about K and anti-K yet." : "That's how many are left. But they're long-lived, and only half of those act the way the question asks.", mistake: value === N / 2 ? "wrong-combining" : "stopped-early", work: [value === N / 2 ? `${num(N)} ÷ 2 ÷ 2 = ${num(N / 4)}` : `${num(N)} ÷ 2 = ${num(N / 2)}`] },
          ...(ask === "left" || ask === "died" ? [] : [{ value: ask === "same" ? (3 * N) / 4 : N / 8, why: ask === "same" ? "You counted the half that died as if it were still there." : "You divided by two once too often. Half of the beam dies, and then the rest is split once.", mistake: "wrong-combining", work: [ask === "same" ? `${num(N)} − ${num(N / 4)} = ${num((3 * N) / 4)}` : `${num(N)} ÷ 8 = ${num(N / 8)}`] }]),
        ],
        typed: { unit: "mesons", hint: `${start === "K" ? "A K" : "An anti-K"} is an equal mixture of the short-lived and the long-lived kind. And what is the long-lived kind made of?` },
        solution: [`A pure ${start} is half short-lived and half long-lived. After the wait ${num(N / 2)} have died and ${num(N / 2)} are left.`, ask === "left" || ask === "died" ? `So the answer is ${num(N / 2)}. ${ask === "left" ? "All of them are long-lived." : "Nearly all of them decayed into two pions."}` : `Those are all long-lived, and the long-lived kind is half K and half anti-K. So ${num(N / 2)} ÷ 2 = ${num(N / 4)} act as ${ask === "same" ? start : other}.`],
        sense: "It's like slanted light meeting a vertical filter. Each time you switch to the other pair, you're down to half.",
        proof: () => { const [k, a] = wait(start === "K" ? [1, 0] : [0, 1]), rest = k * k + a * a; return N * { left: rest, died: 1 - rest, same: start === "K" ? k * k : a * a, other: start === "K" ? a * a : k * k }[ask]; },
      };
    }
    if (level === 2) {
      const t = r.int(1, 6), real = r.chance(0.4), drift = real ? 27 : r.pick([15, 40, 50, 60, 75, 90, 120]), anti = r.chance(0.6), s = anti ? -1 : 1, short = Math.exp(-t / 2), angle = drift * t, cosine = angle % 180 === 90 ? 0 : Math.cos((angle * Math.PI) / 180), chance = (sign: number, c = cosine) => 25 * (1 + short * short + sign * 2 * short * c), value = chance(s);
      if (value < 2) return null;
      const which = anti ? "is found as an anti-K" : "is still found as a K";
      return {
        question: `${real ? "A beam starts as pure K. In each short lifetime the hands of the two kinds drift apart by 27°" : `Imagine a meson that behaves like the K, except that the hands of its two kinds drift apart by ${drift}° in each short lifetime. The beam starts as pure K`}. What is the chance, in percent, that a meson ${which} after ${t} short lifetime${t > 1 ? "s" : ""}? (The chance is ¼ (1 + e^(−t) ${anti ? "−" : "+"} 2 e^(−t/2) cos α). Here t is the time in short lifetimes, and α is the angle between the hands.)`,
        right: { value, why: `e^(−${t}) = ${num(short * short, 4)}, e^(−${num(t / 2)}) = ${num(short, 4)}, and the angle is ${t} × ${drift}° = ${angle}°, with cosine ${num(cosine, 4)}. Together that gives ${num(value)} percent.` },
        wrong: [
          { value: chance(-s), why: `That's the chance of finding it as ${anti ? "a K" : "an anti-K"}. The sign in front of the cosine tells them apart.`, mistake: "wrong-side", work: [`¼ (1 + ${num(short * short, 4)} ${anti ? "+" : "−"} 2 × ${num(short, 4)} × ${minus(cosine)}) = ${num(chance(-s) / 100)}`] },
          { value: chance(s, 1), why: "You left out the drift. While the short-lived arrow shrinks, the two hands also turn away from each other.", mistake: "one-part-only", work: [`¼ (1 + ${num(short * short, 4)} ${anti ? "−" : "+"} 2 × ${num(short, 4)}) = ${num(chance(s, 1) / 100)}`] },
          { value: chance(0), why: "You added the two squares and left out the middle term. The two kinds are parts of one state, so you have to combine their amplitudes before you square.", mistake: "wrong-combining", work: [`¼ (1 + ${num(short * short, 4)}) = ${num(chance(0) / 100)}`] },
          { value: 4 * value, why: "You left out the ¼. Each kind carries only half of the amplitude for this answer.", mistake: "stopped-early", work: [`1 + ${num(short * short, 4)} ${anti ? "−" : "+"} 2 × ${num(short, 4)} × ${minus(cosine)} = ${num((4 * value) / 100)}`] },
        ],
        typed: { unit: "%", hint: "Work out three things first: e^(−t), the length e^(−t/2) of the short-lived arrow, and the angle the hands have drifted apart in all this time." },
        solution: [`The long-lived arrow keeps its length of 1. The short-lived arrow has shrunk to e^(−${num(t / 2)}) = ${num(short, 4)}, and its square is ${num(short * short, 4)}.`, `The angle between them is ${t} × ${drift}° = ${angle}°, and its cosine is ${num(cosine, 4)}.`, `The middle term is 2 × ${num(short, 4)} × ${minus(cosine)} = ${num(2 * short * cosine, 4)}.`, `¼ × (1 + ${num(short * short, 4)} ${anti ? "−" : "+"} ${minus(2 * short * cosine)}) = ${num(value / 100)}, or ${num(value)} percent.`],
        sense: `Much later, both chances settle at 25 percent. ${t < 4 ? "But the short-lived kind isn't gone yet, so the swinging still matters." : "By this time it can't be far from there."}`,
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
        question: `${num(N)} long-lived mesons fly into a block of matter. It lets every K through but only ${num(100 * p)} percent of the anti-K, and it doesn't turn either hand. How many ${short ? "short-lived" : "long-lived"} mesons come out the other side? (Long-lived = (K − anti-K)/√2, short-lived = (K + anti-K)/√2.)`,
        right: { value, why: `The anti-K amplitude is multiplied by √${num(p)} = ${f}. So the amplitude for ${short ? "short-lived" : "long-lived"} is (1 ${short ? "−" : "+"} ${f})/2 = ${num((short ? 1 - f : 1 + f) / 2)}. Squared, that's ${num(value / N)}.` },
        wrong: [
          { value: N * ((short ? 1 - p : 1 + p) / 2) ** 2, why: `You used ${num(100 * p)} percent as an amplitude. But it's a fraction of the particles, so it's a chance. The amplitude is its root.`, mistake: "not-squared", work: [`((1 ${short ? "−" : "+"} ${num(p)})/2)² = ${num(((short ? 1 - p : 1 + p) / 2) ** 2)}`] },
          { value: (N * (1 + p)) / 4, why: "You counted K and anti-K separately and took half of each. But both are parts of one state, so you have to combine their amplitudes first.", mistake: "wrong-combining", work: [`${num(N / 2)} + ${num((N * p) / 2)} = ${num((N * (1 + p)) / 2)}`, `${num((N * (1 + p)) / 2)} ÷ 2 = ${num((N * (1 + p)) / 4)}`] },
          { value: N * ((short ? 1 + f : 1 - f) / 2) ** 2, why: `That's how many come out ${short ? "long-lived" : "short-lived"}.`, mistake: "wrong-side", work: [`((1 ${short ? "+" : "−"} ${f})/2)² = ${num(((short ? 1 + f : 1 - f) / 2) ** 2)}`] },
          { value: (N * (1 + p)) / 2, why: "That's how many mesons come out in all, both kinds together.", mistake: "stopped-early", work: [`${num(N)} × (1 + ${num(p)})/2 = ${num((N * (1 + p)) / 2)}`] },
        ],
        typed: { unit: "mesons", hint: "Write the beam as K and anti-K. The block shrinks one of the two amplitudes. Then ask how much of the kind you want is in what's left." },
        solution: [`Before the block, the amplitudes are 1/√2 for K and −1/√2 for anti-K.`, `The block lets ${num(100 * p)} percent of the anti-K through. That's a chance, so the amplitude shrinks by √${num(p)} = ${f}. Now they're 1/√2 and −${f}/√2.`, `The amplitude for ${short ? "short-lived" : "long-lived"} is ${short ? "the sum" : "the difference"} of the two, divided by √2 again: (1 ${short ? "−" : "+"} ${f})/2 = ${num((short ? 1 - f : 1 + f) / 2)}.`, `Squared: ${num(value / N)}. Of ${num(N)} mesons, that's ${num(value)}.`],
        sense: short ? "The short-lived kind had died out long before, and here it is again. A block that treated K and anti-K alike wouldn't bring any back." : "Some of the long-lived kind is lost, but it's still most of what comes out.",
        proof: () => { const [k, a] = block([Math.SQRT1_2, -Math.SQRT1_2], f), all = k * k + a * a, stays = wait([k, a]), long = stays[0] ** 2 + stays[1] ** 2; return N * (short ? all - long : long); },
      };
    }
    const blocks = r.pick([1, 1, 2]), ask = r.pick(["anti", "K", "left"] as const), rounds = blocks + 1, left = N / 2 ** (2 * blocks + 1), value = ask === "left" ? left : left / 2;
    if (value < 5 || !Number.isInteger(value)) return null;
    const last = { anti: "How many would act as anti-K at this point?", K: "How many would act as K at this point?", left: "How many mesons are left at this point?" }[ask];
    return {
      question: `${num(N)} pure K mesons start out, and you wait until the short-lived kind has died. A block of matter absorbs all the anti-K and lets all the K through. Then you wait again until the short-lived kind has died.${blocks === 2 ? " A second block absorbs the anti-K again, and you wait once more." : ""} None of the long-lived kind die in this time. ${last}`,
      right: { value, why: `Every wait leaves half, and so does every block. With ${rounds} waits and ${blocks} block${blocks > 1 ? "s" : ""}, ${num(N)} ÷ ${2 ** (2 * blocks + 1)} = ${num(left)} are left${ask === "left" ? "" : `, and half of them act as ${ask === "K" ? "K" : "anti-K"}`}.` },
      wrong: [
        { value: ask === "left" ? N / 2 : N / 4, why: "That's right after the first wait. Each block and each later wait takes half as well.", mistake: "stopped-early", work: [ask === "left" ? `${num(N)} ÷ 2 = ${num(N / 2)}` : `${num(N)} ÷ 2 ÷ 2 = ${num(N / 4)}`] },
        { value: ask === "left" ? N / 2 ** (blocks + 1) : N / 2 ** (blocks + 2), why: "You left out the losses after a block. But the K that come out of it are half short-lived again.", mistake: "one-part-only", work: ["The short-lived kind has already died out."] },
        { value: ask === "left" ? left / 2 : left, why: ask === "left" ? "You divided by two once too often. This question isn't about K and anti-K at the end." : "That's how many are left. Only half of them act the way the question asks.", mistake: ask === "left" ? "wrong-combining" : "stopped-early", work: [ask === "left" ? `${num(left)} ÷ 2 = ${num(left / 2)}` : `${num(N)} ÷ ${2 ** (2 * blocks + 1)} = ${num(left)}`] },
      ],
      typed: { unit: "mesons", hint: "Go step by step, and write down what the beam is made of after each one. What comes out of a block is pure K again." },
      solution: [
        `A K is half short-lived, so after the first wait ${num(N / 2)} are left, all long-lived.`,
        `The long-lived kind is half K and half anti-K, so the block lets ${num(N / 4)} through, and those are pure K again.`,
        `In the second wait half of these die, and ${num(N / 8)} long-lived ones are left.`,
        ...(blocks === 2 ? [`The second block leaves ${num(N / 16)} pure K, and the last wait leaves ${num(N / 32)} long-lived ones.`] : []),
        ask === "left" ? `So ${num(left)} are left.` : `The long-lived kind is half K and half anti-K, so that makes ${num(left)} ÷ 2 = ${num(left / 2)}.`,
      ],
      sense: "It's like a row of filters, each at 45° to the last. Every one asks a new question, and every one takes half.",
      proof: () => { let z = wait([1, 0]); for (let i = 0; i < blocks; i++) z = wait(block(z, 0)); return N * { anti: z[1] ** 2, K: z[0] ** 2, left: z[0] ** 2 + z[1] ** 2 }[ask]; },
    };
  },
};

const GOLDEN = (1 + Math.sqrt(5)) / 2;

const ringsAndRows: Idea = {
  id: "rings-and-rows", name: "Three or more states",
  spot: "More than two states are linked in a ring, in a row or around a center, and you're asked for a level. Or you know some of the levels and one is missing.",
  teach: [
    "Children stand in a ring, each swinging one arm. Everybody watches the two neighbors and gets urged on by them. If all of them swing together, each one gets the full help of both. In a row, the child at the end has only one neighbor, so the swinging is weaker there. The ring gets more out of links of the same strength.",
    "The law says the same thing. In a steady state every line has to work: E a = E₀ a − A × (the neighbors' amplitudes added up). In a ring all the amplitudes can be equal, and each state has two neighbors, so E = E₀ − 2A. It doesn't matter whether there are 10 states or 100.",
    "In a row of three, equal amplitudes don't work. Give the ends 1 and the middle m. The middle is fed 2, and an end is fed only m. For both lines to give the same E, m/1 has to equal 2/m, so m² = 2. Then E = E₀ − 1.41 A. That's lower than a pair, with 1 A, but not as low as the ring, with 2 A.",
    "There's also an easy check. The levels always add up to the sum of the diagonal, so if some go down, others have to go up. For the ring of three, the shifts are −2A, +A and +A.",
  ],
  see: {
    demo: { plot: "ringlevels" },
    guess: "The corners of the shape are at the heights of the levels. A ring of 3 has its lowest level at −2. What about a ring of 8? Does it get lower with more atoms? And where is the highest corner of the ring of 3?",
    saw: "The lowest corner is at −2 for every ring, because each atom has two neighbors. The ring of 3 has its two upper corners at only +1. Rings with an even number of atoms reach +2, because there the amplitude can change sign from each atom to the next.",
  },
  plan: [
    "Draw the states as dots and the links as lines.",
    "In a ring of identical states, equal amplitudes work, and the lowest level is E₀ − 2A.",
    "In a row or a star, states that are alike get amplitudes of the same size. Write one line of the law for each kind, or use the determinant with x = E₀ − E.",
    "Solve for x. The largest x gives the lowest level, E = E₀ − x.",
    "Check that all the levels add up to the sum of the diagonal.",
  ],
  say: {
    ask: "Why does a ring of three get lower than a row of three, even though the links are equally strong?",
    points: ["Each state is fed by its neighbors, and that's what lowers the energy", "In a ring every state has two neighbors", "In a row the two ends have only one", "What counts is the number of neighbors, not the number of states"],
    model: "What lowers the energy is what each state is fed by its neighbors. In a ring every state has two neighbors, so all three get the full help, and the lowest level is two links down. In a row only the middle one has two. The ends have one each, so they take a smaller part, and the lowest level is only 1.41 links down. What counts is the number of neighbors, not the number of states.",
  },
  step: "Work one through: three in a ring",
  before: { lesson: "two-states", what: "two equal states with a link, and the levels E₀ − A and E₀ + A" },
  make: (r, level): Made | null => {
    const E0 = r.int(6, 30), A = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), cents = (x: number) => Math.round(100 * x) / 100, at = (x: number) => E0 - x * A, shown = (x: number) => num(E0 - Math.sign(x) * cents(Math.abs(x) * A), 5);
    const [thing, homes, small] = r.pick([["An electron can sit at any of", "identical atoms", false], ["An extra charge can sit at any of", "identical atoms", false], ["An electron can sit in any of", "identical boxes on a chip", true], ["One flipped spin can sit at any of", "identical atoms of a magnet", true]] as const);
    const eV = small && level < 3 ? "thousandths of an eV" : "eV", line = (x: number, name: string) => `${E0} ${x < 0 ? "+" : "−"} ${name} = ${shown(x)}`;
    if (at(2.2) < 1) return null;
    if (level === 1) {
      if (r.chance(0.35)) {
        const n = 3, all = [r.int(2, 24), r.int(2, 24), r.int(2, 24)], diagonal = [r.int(3, 20), r.int(3, 20)], sum = all.reduce((a, b) => a + b, 0), lastOne = sum - diagonal[0] - diagonal[1], known = all.slice(0, 2).toSorted((a, b) => a - b), missing = all[2];
        const given = [...diagonal, lastOne], partial = sum - known[1];
        // The levels of a real table spread at least as far as its diagonal.
        if (lastOne < 2 || new Set(all).size < 3 || Math.max(...all) <= Math.max(...given) || Math.min(...all) >= Math.min(...given)) return null;
        return {
          question: `A table for three states has ${given.join(", ")} on its diagonal, and the states are linked. Two of its levels are ${known.join(" and ")}, all in ${eV}. What is the third level?`,
          right: { value: missing, why: `The levels add up to the sum of the diagonal, ${sum}. So the third is ${sum} − ${known.join(" − ")} = ${missing}.` },
          wrong: [
            { value: sum / n, why: "That's the average of the diagonal. The levels aren't all equal. Only their sum is fixed.", mistake: "stopped-early", work: [`${sum} ÷ ${n} = ${num(sum / n)}`] },
            { value: partial, why: `You subtracted only one of the levels you know.`, mistake: "one-part-only", work: [`${sum} − ${known[1]} = ${partial}`] },
            { value: sum, why: "That's the sum of all three levels. You know two of them, so subtract those.", mistake: "stopped-early", work: [`${given.join(" + ")} = ${sum}`] },
          ],
          typed: { unit: eV, hint: "Whatever the links are, the diagonal alone settles one thing about the levels. What is it?" },
          solution: [`Whatever the links are, the levels add up to the sum of the diagonal: ${given.join(" + ")} = ${sum}.`, `Subtract the two you know: ${sum} − ${known.join(" − ")} = ${missing}.`],
          sense: "Links push levels apart, but if some go down, others have to go up.",
          proof: () => { let total = 0; for (const g of given) for (let i = 0; i < g * 2; i++) total += 0.5; for (const k of known) for (let i = 0; i < k * 2; i++) total -= 0.5; return total; },
        };
      }
      const n = r.pick([3, 4, 5, 6, 8]), top = r.chance(0.4), x = top ? (n === 3 ? -1 : -2) : 2;
      if (top && n === 5) return null;
      const count = { 3: "three", 4: "four", 5: "five", 6: "six", 8: "eight" }[n];
      return {
        question: `${thing} ${count} ${homes} arranged in a ring. On any one of them alone, the energy would be ${E0}, and the link to each neighbor is −${num(A)}, all in ${eV}. What is the ${top ? "highest" : "lowest"} level?${top && n > 3 ? " (Let the amplitude change sign from each one to the next.)" : top ? " (The three levels add up to three times the energy of one alone.)" : ""}`,
        right: { value: at(x), why: top ? (n === 3 ? `The lowest level is E₀ − 2A = ${num(at(2))}, and the other two are equal. To make the sum ${3 * E0}, each has to be ${num(at(-1))}.` : `Both neighbors have the opposite sign, so both links raise the energy: ${line(-2, `2 × ${num(A)}`)}.`) : `With equal amplitudes, each state is fed by two neighbors: ${line(2, `2 × ${num(A)}`)}.` },
        wrong: [
          { value: at(x / 2), why: top && n === 3 ? "You made up for only half of what the lowest level goes down. The other two have to make up for all of it." : "You counted one neighbor. In a ring every state has two.", mistake: "one-part-only", work: [line(x / 2, num(Math.abs(x / 2) * A))] },
          { value: top ? at(2) : at(n === 3 ? -1 : -2), why: `That's the ${top ? "lowest" : "highest"} level.`, mistake: "wrong-side", work: [top ? line(2, `2 × ${num(A)}`) : line(n === 3 ? -1 : -2, n === 3 ? num(A) : `2 × ${num(A)}`)] },
          { value: top ? at(-n) : at(n), why: `You counted a link for each of the ${n} states. But each state is fed only by its two neighbors.`, mistake: "wrong-combining", work: [line(top ? -n : n, `${n} × ${num(A)}`)] },
          { value: E0, why: "That's the energy without any links. They still have to go in.", mistake: "one-part-only", work: [`E₀ = ${E0}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: eV, hint: "Write the line of the law for one state. What do its two neighbors feed it?" },
        solution: top ? (n === 3 ? [`With equal amplitudes the lowest level is ${line(2, `2 × ${num(A)}`)}.`, `All three levels add up to 3 × ${E0} = ${3 * E0}. The other two are equal, so each is (${3 * E0} − ${num(at(2))}) / 2 = ${num(at(-1))}.`] : [`Let the amplitude go plus, minus, plus, minus around the ring. With ${n} states that fits.`, "Each state has two neighbors with the opposite sign, and that flips the sign of what the links −A do. So they raise the energy.", `${line(-2, `2 × ${num(A)}`)}.`]) : ["The ring looks the same from every state, so try equal amplitudes.", `Then each line of the law says E = E₀ − A − A, because every state has two neighbors.`, `${line(2, `2 × ${num(A)}`)}.`],
        sense: top ? (n === 3 ? "In a ring of three the signs can't alternate, so it doesn't get as high as a ring of four." : "It's as far above the middle as the lowest level is below it.") : `The number of states doesn't matter. A ring of a hundred has its lowest level at ${num(at(2))} too.`,
        proof: () => (top ? highest : lowest)(linked(n, E0, -A, ringPairs(n))),
      };
    }
    if (level === 2) {
      const n = r.pick([3, 4]), top = r.chance(0.35), f = n === 3 ? Math.SQRT2 : GOLDEN, x = top ? -f : f, word = n === 3 ? "three" : "four";
      if (Math.abs(f * A) < 0.12 * E0) return null;
      const given = n === 3 ? "x³ − 2A² x = 0" : "x⁴ − 3A² x² + A⁴ = 0";
      return {
        question: `${thing} ${word} ${homes} arranged in a row. Neighbors are linked with −${num(A)}, and the two ends aren't linked to each other. On any one of them alone, the energy would be ${E0}, all in ${eV}. What is the ${top ? "highest" : "lowest"} level?${n === 4 ? ` (With x = E₀ − E the determinant gives ${given}.)` : ""}`,
        right: { value: at(x), why: n === 3 ? `x² = 2A², so x = ±1.414 × ${num(A)} = ±${num(cents(f * A), 5)}. The ${top ? "highest" : "lowest"} level is ${line(x, num(cents(f * A), 5))}.` : `x² = A² (3 + √5)/2, so x = ±1.618 × ${num(A)} = ±${num(cents(f * A), 5)}. The ${top ? "highest" : "lowest"} level is ${line(x, num(cents(f * A), 5))}.` },
        wrong: [
          { value: at(2 * Math.sign(x)), why: "That's the rule for a ring, where every state has two neighbors. The ends of a row have only one.", mistake: "ring-for-row", work: [line(2 * Math.sign(x), `2 × ${num(A)}`)] },
          { value: at(Math.sign(x)), why: "That's a pair, with one neighbor each. In the middle of the row there are two.", mistake: "one-part-only", work: [line(Math.sign(x), num(A))] },
          { value: at(-x), why: `That's the ${top ? "lowest" : "highest"} level.`, mistake: "wrong-side", work: [line(-x, num(cents(f * A), 5))] },
          { value: E0 - (Math.sign(x) * (f * A) ** 2), why: "You still need the root. The determinant gives x², but it's x that you subtract from E₀.", mistake: "stopped-early", work: [`x² = ${num((f * A) ** 2)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: eV, hint: n === 3 ? "Give the ends the amplitude 1 and the middle m. Write the line for an end and the line for the middle. Both have to give the same E." : "Treat x² as the unknown. You get two answers for it, and the larger one gives the lowest and the highest level." },
        solution: n === 3
          ? ["Write x for E₀ − E. The two ends are alike, so give them the amplitude 1 and the middle m.", "An end is fed only by the middle, so x = A m. The middle is fed by both ends, so x m = 2A.", `Put the first into the second: x² = 2A², so x = ±√2 × ${num(A)} = ±${num(cents(f * A), 5)}. (The third solution is x = 0.)`, `The ${top ? "highest" : "lowest"} level has the ${top ? "negative" : "positive"} x: ${line(x, num(cents(f * A), 5))}.`]
          : ["Treat x² as the unknown in x⁴ − 3A² x² + A⁴ = 0.", `x² = A² × (3 ± √5)/2. The larger one is 2.618 × ${num(A * A)} = ${num(f * f * A * A)}.`, `Its root gives x = ±${num(cents(f * A), 5)}.`, `The ${top ? "highest" : "lowest"} level has the ${top ? "negative" : "positive"} x: ${line(x, num(cents(f * A), 5))}.`],
        sense: `It's between a pair, at ${num(at(Math.sign(x)))}, and a ring of four, at ${num(at(2 * Math.sign(x)))}, as it should be.`,
        proof: () => (top ? highest : lowest)(linked(n, E0, -A, rowPairs(n))),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const n = r.pick([3, 4, 5, 6]), x = Math.sqrt(n), word = { 3: "three", 4: "four", 5: "five", 6: "six" }[n];
      if (at(n) < 1 || x * A < 0.1 * E0) return null;
      return {
        question: `A state in the middle is linked to each of ${word} others around it with −${num(A)} eV. The ${word} outer ones aren't linked to each other. Without the links, every state would have ${E0} eV. What is the lowest level, in eV?`,
        right: { value: at(x), why: `Give the outer ones the amplitude 1 and the middle m. Then x = A m and x m = ${n} A, so x² = ${n} A² and x = √${n} × ${num(A)} = ${num(cents(x * A), 5)}.` },
        wrong: [
          { value: at(n), why: `You gave every state the same amplitude and counted the ${n} links of the middle. But an outer state has only one neighbor, so its line gives a different energy.`, mistake: "ring-for-row", work: [line(n, `${n} × ${num(A)}`)] },
          { value: at(1), why: "You counted one link, as in a pair. The middle is fed from all sides.", mistake: "one-part-only", work: [line(1, num(A))] },
          { value: at(2), why: "That's the rule for a ring, where every state has two neighbors. Here the middle has more and the others have one.", mistake: "ring-for-row", work: [line(2, `2 × ${num(A)}`)] },
          { value: at(-x), why: "That's the highest level. For the lowest one, subtract x from E₀.", mistake: "wrong-side", work: [line(-x, num(cents(x * A), 5))] },
        ],
        typed: { unit: eV, hint: "The outer states are all alike, so they have the same amplitude. Write one line for an outer state and one for the middle." },
        solution: [`Write x for E₀ − E. The outer states are alike, so give each of them the amplitude 1 and the middle m.`, "An outer state is fed only by the middle, so x = A m.", `The middle is fed by all ${word}, so x m = ${n} A.`, `Put the two together: x² = ${n} A², so x = √${n} × ${num(A)} = ${num(cents(x * A), 5)}.`, `The lowest level is ${line(x, num(cents(x * A), 5))} eV.`],
        sense: n === 4 ? "The middle has four neighbors and the others have one, and the lowest level comes out just like a ring, where each has two." : `The middle has ${n} neighbors and the others have one. The result, √${n} = ${num(x)}, is between those two numbers.`,
        proof: () => lowest(linked(n + 1, E0, -A, Array.from({ length: n }, (_, i) => [0, i + 1] as const))),
      };
    }
    if (kind === 1) {
      const [p, q, c] = r.pick(TRIPLES.filter((t) => t[2] < 18)), k = r.pick([0.2, 0.25, 0.5]), [a, b, x] = [p * k, q * k, c * k].map((v) => round(v, 4)), base = r.int(8, 30);
      if (base - a - b < 1 || x < 0.12 * base) return null;
      return {
        question: `Three states in a row would each have ${base} eV on their own. The middle one is linked to the left one with −${num(a)} eV and to the right one with −${num(b)} eV. The two ends aren't linked. What is the lowest level, in eV?`,
        right: { value: base - x, why: `There's no round trip, only two trades, so x³ − (${num(a)}² + ${num(b)}²) x = 0. That gives x = √(${num(a * a, 4)} + ${num(b * b, 4)}) = ${num(x)}, and ${base} − ${num(x)} = ${num(base - x)}.` },
        wrong: [
          { value: base - a - b, why: "You added the two links in full. But then the lines for the two ends don't work. You have to add the squares.", mistake: "added-plainly", work: [`${base} − ${num(a)} − ${num(b)} = ${num(base - a - b)}`] },
          { value: base - Math.max(a, b), why: "You used the stronger link alone. The other one helps too.", mistake: "one-part-only", work: [`${base} − ${num(Math.max(a, b))} = ${num(base - Math.max(a, b))}`] },
          { value: base - x * x, why: "That's E₀ minus x². You still need the root.", mistake: "stopped-early", work: [`x² = ${num(x * x, 4)}`] },
          { value: base + x, why: "That's the highest level.", mistake: "wrong-side", work: [`${base} + ${num(x)} = ${num(base + x)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: eV, hint: "Write the determinant for three states. H₁₃ is zero, so the round trips are gone. What's left?" },
        solution: ["All three d's are equal. Call them x = E₀ − E.", `The ends aren't linked, so both round trips drop out. That leaves x³ and two trades: x³ − ${num(b)}² x − ${num(a)}² x = 0.`, `One solution is x = 0. For the others x² = ${num(a * a, 4)} + ${num(b * b, 4)} = ${num(x * x, 4)}, so x = ±${num(x)}.`, `The lowest level is ${base} − ${num(x)} = ${num(base - x)} eV.`],
        sense: `The levels are ${num(base - x)}, ${base} and ${num(base + x)}. They add up to ${3 * base}, as they should.`,
        proof: () => lowest([[base, -a, 0], [-a, base, -b], [0, -b, base]]),
      };
    }
    const U = r.pick([2, 3, 4, 5, 6, 8]), base = r.int(8, 24), D = U / 2, L = Math.hypot(D, Math.SQRT2 * A), value = base + D - L;
    if (value < 1.5 || L - D < 0.08 * base) return null;
    return {
      question: `Three states are linked in a row. The two ends have ${base} eV each, and the middle one has ${U} eV more. Each end is linked to the middle with −${num(A)} eV. What is the lowest level, in eV?`,
      right: { value, why: `The two ends act together as one state, (left + right)/√2, linked to the middle with √2 × ${num(A)} = ${num(Math.SQRT2 * A, 4)}. With ${base} and ${base + U} on the diagonal and this link, the lower level is ${num(base + D)} − √(${num(D)}² + ${num(2 * A * A)}) = ${num(value, 4)}.` },
      wrong: [
        { value: base + D - Math.hypot(D, A), why: "You linked the middle to only one end. Both ends feed it, and together their link is √2 times as strong.", mistake: "one-part-only", work: [`${num(base + D)} − √(${num(D)}² + ${num(A)}²) = ${num(base + D - Math.hypot(D, A), 4)}`] },
        { value: base - Math.SQRT2 * A, why: `That's a row of three identical states. Here the middle one is ${U} eV higher.`, mistake: "one-part-only", work: [`${base} − 1.414 × ${num(A)} = ${num(base - Math.SQRT2 * A, 4)}`] },
        { value: base + D - Math.hypot(D, 2 * A), why: `You just added the two links to get ${num(2 * A)}. For the mixture (left + right)/√2 it's √2 × ${num(A)}.`, mistake: "added-plainly", work: [`${num(base + D)} − √(${num(D)}² + ${num(2 * A)}²) = ${num(base + D - Math.hypot(D, 2 * A), 4)}`] },
        { value: base + D + L, why: "That's the highest level.", mistake: "wrong-side", work: [`${num(base + D)} + ${num(L, 4)} = ${num(base + D + L, 4)}`] },
      ],
      typed: { unit: eV, hint: "The two ends are alike. Treat them as one state, half left and half right, and you have a problem with two states." },
      solution: [
        "The ends are alike, so in the lowest state they have the same amplitude. Call their shared state a, which is (left + right)/√2.",
        `The link from a to the middle is both links added up and divided by √2: 2 × ${num(A)}/√2 = ${num(Math.SQRT2 * A, 4)}.`,
        `Now it's a two-state problem with ${base} and ${base + U} on the diagonal. The average is ${num(base + D)} and half the difference is ${num(D)}.`,
        `The lower level is ${num(base + D)} − √(${num(D)}² + ${num(Math.SQRT2 * A, 4)}²) = ${num(base + D)} − ${num(L, 4)} = ${num(value, 4)} eV.`,
      ],
      sense: `It's below the ${base} of the ends. Even though the middle state is higher, its links still bring the level down.`,
      proof: () => lowest([[base, -A, 0], [-A, base + U, -A], [0, -A, base]]),
    };
  },
};

export const coach: LessonCoach = {
  lesson: "more-two-states", mistakes, ideas: [littleTables, orderMatters, levelsAndShares, onePhoton, circularLight, strangeMesons, ringsAndRows],
  questions: {
    // Some two-state system has H₁₁ = 7, H₂₂ = 3 and no links.
    "1h1dz3i": {
      idea: "little-tables", level: 1, options: [{ mistake: "one-part-only", work: ["The 7 went to σz and the 3 to σx.", "The table 1 was left out."] }, { mistake: "half-the-gap", work: ["7 + 3 = 10", "7 − 3 = 4"] }, null],
      solution: ["There are no links, so you don't need σx and σy. Only 1 and σz have numbers on the diagonal.", "1 has the same sign in both places, so it carries the average: (7 + 3)/2 = 5.", "σz has 1 and −1, so it carries half the difference: (7 − 3)/2 = 2.", "To check, 5 + 2 = 7 and 5 − 2 = 3."],
      sense: "Shift both energies by 5, and all that's left is a spin in an effective field along z.",
    },
    // The order of σx and σz matters. What does this tell you about a real spin?
    wtf5zn: {
      idea: "order-matters", level: 2, options: [null, { mistake: "order-is-free" }, { mistake: "order-is-free" }],
      solution: ["If a spin had a definite value along x, σx would only multiply its state by a number, +1 or −1. It's the same for σz and a definite value along z.", "With both values definite, the order couldn't matter, because numbers can be swapped.", "But σxσz and σzσx differ by a sign for every state. So no state has both.", "A spin that's definitely up along z gives +1 or −1 along x with equal chance."],
      sense: "You've seen it with real atoms. Take atoms that are all up, sort them sideways, then sort them vertically again, and half of them are down.",
    },
    // An atom has H₁₁ = 9, H₂₂ = 3 and links of 4. What is its upper level?
    z9zvz6: {
      idea: "levels-and-shares", level: 1,
      typed: [
        { value: 13, why: "You just added half the difference and the link. They're the short sides of a right triangle.", mistake: "added-plainly", work: ["6 + 3 + 4 = 13"] },
        { value: 5, why: "That's how far the level is from the average. You still need to add the average, 6.", mistake: "stopped-early", work: ["√(3² + 4²) = 5"] },
        { value: 1, why: "That's the lower level. The question asks for the upper one.", mistake: "wrong-side", work: ["6 − 5 = 1"] },
        { value: 9, why: "That's H₁₁. With a link, the upper level is above both numbers on the diagonal.", mistake: "one-part-only", work: ["the larger of 9 and 3"] },
      ],
      solution: ["The average of the diagonal is (9 + 3)/2 = 6, and half the difference is (9 − 3)/2 = 3.", "With 3 and the link 4 as short sides, the long side is √(9 + 16) = 5.", "The levels are 6 + 5 = 11 and 6 − 5 = 1. The upper one is 11.", "To check, put it into the equation: (11 − 9)(11 − 3) = 16, which is 4 × 4."],
      sense: "11 is above the 9, and 1 is below the 3. The link has pushed them apart, and they still add up to 12.",
    },
    // The same atom sits in its upper state, with E = 11. What is the chance to find it in state 1?
    ll5fon: {
      idea: "levels-and-shares", level: 2,
      typed: [
        { value: 66.7, why: "You split it up by the amplitudes, 1 to 0.5. The chances are their squares, 1 to 0.25.", mistake: "not-squared", work: ["1/(1 + 0.5) = 0.667"] },
        { value: 20, why: "That's the chance for state 2. The upper state leans toward state 1, which has the higher energy.", mistake: "wrong-side", work: ["0.25/1.25 = 0.2"] },
        { value: 25, why: "0.25 is how much of state 2 there is for each part of state 1. It isn't a fraction of the whole yet.", mistake: "stopped-early", work: ["0.5² = 0.25"] },
        { value: 50, why: "It's half and half only when both states have the same energy on the diagonal. Here they have 9 and 3.", mistake: "one-part-only", work: ["Two linked states, so half and half"] },
      ],
      solution: ["The first line of the law is (E − H₁₁) a₁ = H₁₂ a₂. With our numbers that's (11 − 9) a₁ = 4 a₂.", "So a₂/a₁ = 2/4 = 0.5. That's a ratio of amplitudes.", "The chances are 1 to 0.5² = 0.25, which makes 1.25 parts together.", "State 1 has 1/1.25 = 0.8 of that, or 80 percent."],
      sense: "The upper state leans toward the state with the higher energy, and that's state 1 with its 9. In the lower state it's the other way around, and state 1 has only 20 percent.",
    },
    // A single photon slanted at 45° meets a filter. What happens?
    "1w63zn8": {
      idea: "one-photon", level: 1, options: [{ mistake: "half-photon" }, { mistake: "one-part-only" }, null],
      solution: ["A photon of this color has the energy h f. Half of that would mean a different color, and the color doesn't change.", "The amplitude for getting through is cos 45° = 0.71, and the chance is its square, ½.", "So each photon either goes through whole or is absorbed whole. Nobody can say in advance which."],
      sense: "For a bright beam, this chance becomes the fraction, so half of the light gets through.",
    },
    // Of 200 photons slanted at 45°, about how many get through?
    "1fciy3r": {
      idea: "one-photon", level: 1,
      typed: [
        { value: 141.4, why: "You used cos 45° itself. That's the amplitude, and the chance is its square.", mistake: "not-squared", work: ["200 × 0.707 = 141"] },
        { value: 170.7, why: "You cut the angle in half. That's the rule for spin one half. For light, use the angle itself.", mistake: "spin-angle", work: ["cos² 22.5° = 0.854", "200 × 0.854 = 171"] },
        { value: 200, why: "All of them would get through only if they were already lined up with the filter.", mistake: "one-part-only", work: ["A photon can't be divided, so all get through."] },
        { value: 50, why: "You squared one time too many. cos² 45° is already ½.", mistake: "wrong-combining", work: ["½ × ½ = ¼", "200 ÷ 4 = 50"] },
      ],
      solution: ["Each photon has an amplitude of cos 45° = 0.707 for getting through.", "The chance is the square, 0.5.", "Out of 200 photons, about 200 × 0.5 = 100 get through."],
      sense: "It probably won't be exactly 100. As with 200 coin tosses, the count is typically off by about 7.",
    },
    // Upright photons meet a filter turned by 30° and then a filter turned by 90°.
    nwcder: {
      idea: "one-photon", level: 2,
      typed: [
        { value: 0, why: "You measured both angles from vertical. But behind the first filter the photons vibrate along 30°, and from there to 90° it's only 60°.", mistake: "old-direction", work: ["cos² 30° × cos² 90° = 0.75 × 0 = 0"] },
        { value: 50, why: "You averaged the two chances. But the filters come one after the other, so each one lets through its fraction of what's left.", mistake: "wrong-combining", work: ["(0.75 + 0.25) / 2 = 0.5"] },
        { value: 75, why: "That's the first filter alone. The photons still have to pass the second one.", mistake: "stopped-early", work: ["cos² 30° = 0.75"] },
        { value: 25, why: "That's the second step alone. Only 75 percent of the photons get that far.", mistake: "one-part-only", work: ["cos² 60° = 0.25"] },
        { value: 43.3, why: "Those are the amplitudes. Each chance is the square.", mistake: "not-squared", work: ["0.866 × 0.5 = 0.433"] },
      ],
      solution: ["At the first filter the angle is 30°, so 75 percent get through. Now they vibrate along 30°.", "From there to the second filter, at 90°, it's 90 − 30 = 60°. The chance is cos² 60° = 0.25.", "Each filter lets through its fraction of what's left, so 0.75 × 0.25 = 0.1875, or 18.75 percent."],
      sense: "Take the slanted filter away, and nothing gets through at all. It doesn't only stop photons, it also turns the ones it lets through.",
    },
    // An R photon meets an ordinary upright filter.
    "1eh9hub": {
      idea: "circular-light", level: 1, options: [{ mistake: "circle-as-line" }, null, { mistake: "circle-as-line" }],
      solution: ["R = (x + i y)/√2, so the amplitude for vertical has the size 1/√2, and the chance is ½.", "Now turn the filter by any angle. That's the same as turning the light the other way.", "But an R photon you've turned is still an R photon. Only its clock hand has moved. So the chance stays ½."],
      sense: "What comes out isn't circular anymore. It vibrates along the filter, and a second filter could stop it completely.",
    },
    // Light that shakes along a line is swallowed by a black disk. How much angular momentum does each photon bring?
    "1lrk14r": {
      idea: "circular-light", level: 2, options: [{ mistake: "average-is-answer" }, null, { mistake: "average-is-answer" }],
      solution: ["A photon has only two answers for its angular momentum along the flight: +ħ in the state R and −ħ in the state L.", "Light along a line is an equal mixture of the two, such as x = (R + L)/√2. Each amplitude has the size 1/√2.", "So each photon brings +ħ or −ħ, with a chance of ½ for each.", "The average is zero, but no photon ever brings zero."],
      sense: "It's the slanted photon at the filter all over again. You get a whole answer every time, and only the average lies in between.",
    },
    // You start with 1,000 K-mesons and wait until the short-lived kind is gone. How many act as anti-K?
    b6wzdg: {
      idea: "strange-mesons", level: 1,
      typed: [
        { value: 500, why: "That's how many are left, all long-lived. But only half of those act as anti-K.", mistake: "stopped-early", work: ["1,000 ÷ 2 = 500"] },
        { value: 0, why: "Nothing has to touch them. A K is a mixture of two kinds, and once one of them has died, what's left isn't pure K anymore.", mistake: "must-be-hit", work: ["They started as K, so they stay K."] },
        { value: 1000, why: "Half of the beam dies as the short-lived kind, and the rest is split between K and anti-K.", mistake: "one-part-only", work: ["All of them change over."] },
        { value: 125, why: "You divided by two once too often. Half of the beam dies, and then the rest is split once.", mistake: "wrong-combining", work: ["1,000 ÷ 2 ÷ 2 ÷ 2 = 125"] },
      ],
      solution: ["A K is an equal mixture of the short-lived and the long-lived kind, so half of them die early and 500 are left.", "Those are all long-lived, and the long-lived kind is an equal mixture of K and anti-K.", "So a block of matter finds 250 K and 250 anti-K."],
      sense: "In the formula, every term with an e is gone after a long time, and only ¼ is left. A quarter of 1,000 is 250.",
    },
    // A slow beam of pure K never makes a Λ close to its source. Farther along, some do. Why?
    "1e15wxy": {
      idea: "strange-mesons", level: 2, options: [null, { mistake: "must-be-hit" }, { mistake: "must-be-hit" }],
      solution: ["A Λ has S = −1, and a proton has S = 0. The strong force keeps the total the same, so only something with S = −1 can make a Λ. An anti-K can, and a K with S = +1 can't.", "Near the source the beam is pure K, so it makes no Λ.", "But K and anti-K are linked, because both can turn into two pions. That makes a pure K a mixture of a short-lived and a long-lived kind.", "As the short-lived part dies and the hands drift apart, an amplitude for anti-K appears. So farther along, some of the mesons make a Λ."],
      sense: "It happens in empty space, just as the nitrogen in ammonia goes to the other side without anybody touching it.",
    },
    // Three equal states in a ring, E₀ = 10 eV, links of −2 eV. What is the lowest energy?
    ym9fi0: {
      idea: "rings-and-rows", level: 1,
      typed: [
        { value: 8, why: "You counted one neighbor, as in a pair. In a ring every state has two.", mistake: "one-part-only", work: ["10 − 2 = 8"] },
        { value: 4, why: "You counted all three links. But each state is fed only by its two neighbors.", mistake: "wrong-combining", work: ["10 − 3 × 2 = 4"] },
        { value: 12, why: "That's the upper level, which counts twice. The lowest one is below E₀.", mistake: "wrong-side", work: ["10 + 2 = 12"] },
        { value: 10, why: "That's the energy without any links. They still have to go in.", mistake: "one-part-only", work: ["E₀ = 10"] },
      ],
      solution: ["The ring looks the same from every state, so try three equal amplitudes a.", "Each state is fed by its two neighbors, so one line of the law is E a = 10 a − 2 a − 2 a.", "The a cancels, and E = 10 − 2 × 2 = 6 eV. All three lines say the same thing, so the list works.", "The other two levels are at 12 eV. The sum 6 + 12 + 12 = 30 is three times 10, as it should be."],
      sense: "A pair with the same link gets down to 8. The second neighbor brings it down by another 2.",
    },
    // Now cut the ring open: three equal states in a row. What is the lowest level?
    "11vww5x": {
      idea: "rings-and-rows", level: 2,
      typed: [
        { value: 6, why: "That's the ring. In a row the two ends have only one neighbor, and equal amplitudes don't work.", mistake: "ring-for-row", work: ["10 − 2 × 2 = 6"] },
        { value: 8, why: "That's a pair. The middle state in the row has two neighbors.", mistake: "one-part-only", work: ["10 − 2 = 8"] },
        { value: 2, why: "You still need the root. x² is 8, so x is 2.83.", mistake: "stopped-early", work: ["x² = 2 × 2² = 8", "10 − 8 = 2"] },
        { value: 12.83, why: "That's the highest level. The largest x gives the lowest one, because E = E₀ − x.", mistake: "wrong-side", work: ["10 + 2.83 = 12.83"] },
        { value: 10, why: "x = 0 is a solution too, but it gives the level in the middle.", mistake: "wrong-side", work: ["x = 0, so E = 10"] },
      ],
      solution: ["Write x for E₀ − E. The two ends aren't linked, so the round trips are gone, and the determinant gives x³ − 2A² x = 0.", "One solution is x = 0. For the others x² = 2A² = 2 × 4 = 8, so x = ±2.83.", "The lowest level has the largest x: 10 − 2.83 = 7.17 eV.", "You can also do it without the determinant. Give the ends 1 and the middle m. Then x = 2m and x m = 4, so x² = 8 again."],
      sense: "It's between the pair, at 8, and the ring, at 6. And 7.17 + 10 + 12.83 = 30.",
    },
    // Cut the ring of four open, so that it becomes a row of four. What is the lowest level?
    "1fl6rrg": {
      idea: "rings-and-rows", level: 3,
      typed: [
        { value: 6, why: "That's the ring. In a row the two ends have only one neighbor, so it doesn't get that low.", mistake: "ring-for-row", work: ["10 − 2 × 2 = 6"] },
        { value: 8, why: "That's a pair with one link. In the middle of the row, each state has two neighbors.", mistake: "one-part-only", work: ["10 − 2 = 8"] },
        { value: 8.764, why: "You took the smaller answer for x², which gives the second level. The lowest one needs the largest x.", mistake: "wrong-side", work: ["x² = 4 × 0.382 = 1.53, x = 1.24", "10 − 1.24 = 8.76"] },
        { value: 13.24, why: "That's the highest level. For the lowest one, subtract x from E₀.", mistake: "wrong-side", work: ["10 + 3.24 = 13.24"] },
      ],
      solution: ["Write x for E₀ − E. There are three pairs of neighbors, and only one way for two of them to trade at once, so x⁴ − 3A² x² + A⁴ = 0.", "Treat x² as the unknown. The two answers are A² × (3 ± √5)/2, so 4 × 2.618 = 10.47 and 4 × 0.382 = 1.53.", "The roots are x = ±3.24 and x = ±1.24.", "The largest x gives the lowest level: 10 − 3.24 = 6.76 eV."],
      sense: "A pair gets down to 8, a row of three to 7.17 and a row of four to 6.76. They creep toward the 6 of the ring.",
    },
  },
};
