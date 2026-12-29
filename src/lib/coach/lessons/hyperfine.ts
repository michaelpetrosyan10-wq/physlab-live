import { fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "counting", habit: "sums", name: "Lost count of the states",
    thinking: "It's easy to slip while counting states. Maybe you counted the choices of one spin only, added where you had to multiply, counted a pair twice, or counted levels instead of states. With twos it's especially hard to notice, because 2 + 2 and 2 × 2 give the same answer.",
    why: [
      "Try numbers that aren't both two. With 3 shirts and 5 pairs of pants you can get dressed in 15 ways, not 8, because each shirt goes with each pair of pants.",
      "Then write the list, once. Up-down already says that the first spin is up and the second is down, so naming the second one first doesn't give you a new state. And when you sort the states into levels, three belong to the upper one and one to the lower.",
    ],
    fix: "Write the first few rows of the list and see how each choice of one spin meets every choice of the other. Then multiply, and count states, not levels.",
    always: "Every choice of one goes with every choice of the other, so multiply.",
  },
  {
    id: "mixed-tables", habit: "names", name: "Mixed up the three tables",
    thinking: "The three little tables have almost the same name, and each one does something different. You remembered that some of them flip a spin and that one brings a minus sign, but you gave the job to the wrong one.",
    why: [
      "It helps to connect each job to a direction. The z table is about the up-and-down line, so up stays up and down stays down, and only down gets a minus sign.",
      "The x and y tables are about directions across that line, and those tables flip a spin that's up or down. What tells them apart is that y also brings an i.",
    ],
    fix: "Before you start, write three short lines: x flips. y flips and brings i or −i. z doesn't flip, but puts a minus on down.",
    always: "x flips, y flips with an i, z only marks down with a minus.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a sign on the way",
    thinking: "Your sizes are right, but one sign went the other way. There are a lot of them here: the minus from i × i, the minus of a spin that's down, the two signs in front of a root, and whether a cloud is coming or going. It's easy for one to slip through.",
    why: [
      "A sign can decide which level is the lowest. If you wrote A + 2A instead of −A + 2A, the sum would be at 3A, high above up-up. But then the four levels wouldn't add up to zero anymore, and the diagonal of the table says they must.",
      "That gives you a check that takes ten seconds. Add up all the levels and see whether you get the total of the diagonal. Or just ask whether the answer should be above or below.",
    ],
    fix: "Write down every sign, even the ones you feel sure about. At the end, ask yourself in words whether it's above or below, toward us or away.",
    always: "Before you calculate, say whether the answer should be above or below.",
  },
  {
    id: "opposite-is-lowest", habit: "everyday", name: "Took up-down for the lowest state",
    thinking: "Opposite spins have the lower energy, and up-down has opposite spins, so it seems up-down should be at the bottom. For two compass needles you'd be right, because they swing into the best position and stay there.",
    why: [
      "But look at the table. Up-down feeds down-up with a strength of 2A, and a state that feeds another one can't stay as it is, so it isn't a state of definite energy. You saw the same thing in ammonia, where the nitrogen doesn't stay on one side.",
      "The average energy tells you too. For up-down it's −A, while the lowest level is far below that, at −3A. Only the difference of up-down and down-up gets down there, because of the link between the two.",
    ],
    fix: "For each state, ask whether it feeds another one. If it does, the levels aren't those two states but their sum and their difference.",
    always: "If a state feeds another one, it isn't a level. Add and subtract the two.",
  },
  {
    id: "gap-for-level", habit: "names", name: "Mixed up a gap with a level",
    thinking: "Several numbers belong to the same two levels: the gap 4A, the link 2A, the upper level at A, and the lower one 3A below zero. They all sound alike, and you took one of them for another.",
    why: [
      "Think of a house where the first floor is 1 m above the street and the basement floor is 3 m below it. The stairs between them are 4 m high. Those are three different numbers, and none of them can stand in for another.",
      "The levels are heights, measured from zero, and the gap is the height of the stairs. A photon has to pay for the whole staircase, so its energy is the gap. It doesn't care where you put zero.",
    ],
    fix: "Draw one line for zero, one at A and one at −3A, and write 4A next to the arrow between the levels. Then point at what the question asks for.",
    always: "Draw zero, A and −3A. A photon carries the whole step between them.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left one part out",
    thinking: "You used the part that stands out, and that part is right. But a quieter one got left out, maybe the number on the diagonal, a second way to the same end, the three quarters, or our own motion.",
    why: [
      "Try your method on a case you already know. Without a field the mixed pair has to be at A and −3A. If you count only the links you get 2A and −2A, so the −A on the diagonal has to be in there too.",
      "You can also imagine that the magnet of one spin is switched off. If your answer doesn't change, you've left out something that matters.",
    ],
    fix: "Before you calculate anything, list everything that plays a part. At the end, go down the list and check that each item got used.",
    always: "List all the parts first, and check them off at the end.",
  },
  {
    id: "plain-adding", habit: "adding", name: "Added where you need a triangle",
    thinking: "The link pushes the two levels apart, and so does the field, so it seems the two pushes should add up like two prices. And when one of them is zero, adding even gives you the right answer.",
    why: [
      "Test it in the equation for the pair. With a link of 2 and D = 1.5, adding gives a push of 3.5. But (E + 1)² has to be 2² + 1.5² = 6.25, and 3.5² is 12.25. A push of 2.5 fits.",
      "You can see it in the graph, too. The two mixed levels start out flat. If the pushes just added up, the levels would head straight up and straight down from the very first moment.",
    ],
    fix: "Square the link, square D, add them and take the root. That gives you the long side of the right triangle.",
    always: "For the link and D: square, add, take the root.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "The number you found is real, and you may well need it. After all that work it feels like the end, but it isn't quite what the question asked for.",
    why: [
      "Say in words what you have. If the root is 2.5, that tells you how far each level is from the middle of the pair. The middle is at −1, so no level is actually at 2.5.",
      "Or take the shift of a line. It's a good result that a line has shifted by one part in 1,420, but that isn't a speed yet. It becomes one when you multiply it by the speed of light.",
    ],
    fix: "Say what your number is and what unit it has. Then read the last sentence of the question again.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction upside down",
    thinking: "You had the right two numbers, but put the wrong one on top, or multiplied where you should divide. When the numbers are as strange as megahertz and years, nothing warns you.",
    why: [
      "Ask what happens if one number gets huge. A wave with a very high frequency hardly moves before the next crest comes, so it has to be short. If your formula makes it long, it's upside down.",
      "Waiting works the same way. If every atom waits longer, fewer of them send in any one second, so the waiting time belongs on the bottom.",
    ],
    fix: "Say it in words first: does more of this give more of that, or less? Then you know whether it goes on the top or the bottom.",
    always: "Make one number huge and see if the answer goes the right way.",
  },
  {
    id: "unit-slip", habit: "units", name: "Mixed up the size of the units",
    thinking: "Megahertz and hertz, years and seconds, centimeters and meters: a number looks the same whether its unit is large or small. You combined them just as they stood.",
    why: [
      "Eleven million years sounds like 1.1 × 10⁷. In seconds it's 3.5 × 10¹⁴, about thirty million times more. If you want the photons in one second, the waiting time has to be in seconds too.",
      "The shortcut 30,000 ÷ MHz has its units built in. It gives centimeters, because light travels 30,000 million centimeters a second and a megahertz is a million per second.",
    ],
    fix: "Write the unit next to every number, and convert them so they match before you divide.",
    always: "Write the unit next to each number before you combine them.",
  },
  {
    id: "treats-alike", habit: "limits", name: "Treated all the states alike",
    thinking: "Without a field the three triplet states have the same energy, so it's natural to think of them as a family that stays together. Then anything you do to the atom should move all three alike, or even all four.",
    why: [
      "They only have the same energy because no direction in space is special, and a field makes one direction special. In up-up the electron points one way and in down-down the other way, so what costs energy for one saves it for the other.",
      "Think of four people standing along a seesaw that's held level. They're all at the same height. Tilt it, and the ones at the ends go up and down, while the ones near the middle hardly move.",
    ],
    fix: "Go through the states one at a time. For each one, ask which way its magnet points, on average, compared with the field.",
    always: "Take each state by itself and ask how its magnet points in the field.",
  },
  {
    id: "must-be-hurried", habit: "cause", name: "Thought something hurries the atoms",
    thinking: "Eleven million years is so long that it seems we could never hear anything. So something must be helping, maybe the cold, a telescope or a push from outside. In daily life, rare things usually do need a reason to happen right now.",
    why: [
      "Think of a lottery where one ticket in ten million wins. You could play all your life and win nothing. But if fifty million tickets are sold, there are about five winners every week, and nobody made any ticket luckier.",
      "It's the same here. The 11 million years is an average for a single atom. Take 3.5 × 10¹⁴ of them, which is less than a billionth of a gram, and about one sends every second.",
    ],
    fix: "Multiply the small chance for one by the number there are. Only then can you say whether it's rare.",
    always: "Rare for one isn't rare for all, so multiply by how many there are.",
  },
  {
    id: "not-squared", habit: "scaling", name: "Forgot the square",
    thinking: "You found the amplitude, and since it's between 0 and 1 it already looks like a chance. There's one step left, and nothing in the number tells you so.",
    why: [
      "Test it at 90°. The three amplitudes for a tilted spin one are ½, −0.71 and ½. They can't be chances, because one is negative and together they make 0.29. Their squares are ¼, ½ and ¼, and those add up to 1.",
      "If you list every possible result, the chances have to add up to 1. Amplitudes don't have to do that.",
    ],
    fix: "Write \"amplitude\" or \"chance\" next to every number. You always need a square to get from one to the other.",
    always: "First the amplitude, then the square. All the chances together make 1.",
  },
  {
    id: "whole-angle", habit: "limits", name: "Used the whole angle for a half spin",
    thinking: "For an arrow, the part along a tilted line goes with the cosine of the tilt, and light behind a polarizing filter works the same way. So it was natural to put the whole angle into the cosine for a spin too.",
    why: [
      "Try 180°. If you turn the machine upside down, a spin that was up is certainly down for it. But cos 180° is −1, and its square says the spin is certainly up. With half the angle you get cos 90° = 0, which is right.",
      "Then try 90°. The whole angle says the spin is never up. But a spin measured sideways is up half the time, and cos² 45° is ½.",
    ],
    fix: "For each spin one half, use cos² and sin² of half the tilt. The whole angle comes back by itself when you put two halves together.",
    always: "Half a spin, half the angle. Test it with the machine upside down.",
  },
  {
    id: "misread-pair", habit: "picture", name: "Misread the entangled pair",
    thinking: "A pair without a direction is hard to picture. You may have imagined two coins that know nothing about each other, or two results that are opposite no matter how you measure. Each picture works in some cases and fails in others.",
    why: [
      "Two separate coins would match half the time. But if you check both spins of the singlet along the same line, they never match, no matter how often you try.",
      "What if you check them along two different lines? If the second machine is upside down, \"opposite\" turns into \"the same\", every time. So in between, the chance has to change gradually from one to the other, and it follows half the angle between the machines.",
    ],
    fix: "Start with the first result. It tells you that the other spin is now certainly the opposite along that same line. Then ask how that spin looks along its own line.",
    always: "After the first result, the partner points the other way. Go on from there.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it grows evenly",
    thinking: "Twice as much of one thing gives twice as much of another. That's true so often that it's natural to expect it here too. But some rules go with the square or the cube, or up and down like a wave.",
    why: [
      "Shrink a cloud to half its width. It gets half as wide, half as high and half as deep, so the same electron is packed into an eighth of the volume. The cloud becomes eight times as dense, not twice.",
      "Or let light spread out. At twice the distance it covers a sphere with four times the area, so a dish catches only a quarter as much.",
    ],
    fix: "Double one thing in the rule and work out the before and after. Then you can see how it really grows.",
    always: "Ask first: does it grow evenly, with the square, or with the cube?",
  },
];

/** Working with two spins: 0 is up and 1 is down. A table gives the new spin and a power of i. */
type Table = "x" | "y" | "z";
const does = (t: Table, spin: number): [spin: number, power: number] => (t === "z" ? [spin, spin ? 2 : 0] : [1 - spin, t === "y" ? (spin ? 3 : 1) : 0]);
const WORD = ["up", "down"], FACTOR = ["1", "i", "−1", "−i"], TABLES = ["x", "y", "z"] as const;
const nameOf = (spins: readonly number[]) => spins.map((s) => WORD[s]).join("-");
const withFactor = (power: number, spins: readonly number[]) => (power % 2 ? `${power % 4 === 1 ? "" : "−"}i times ${nameOf(spins)}` : capital(`${power % 4 ? "minus " : ""}${nameOf(spins)}`));

/** Energies in units of A as the lesson writes them: A, −A, 0 and 2.24 A. */
const inA = (n: number) => { const x = round(n, 9); return x === 0 ? "0" : Math.abs(x) === 1 ? `${x < 0 ? "−" : ""}A` : `${num(x)} A`; };
/** "1 thousandth", "2 thousandths". */
const amount = (n: number, unit: string) => `${num(n)} ${Math.abs(round(n, 9)) === 1 ? unit.replace(/(thousand|million|billion)ths/, "$1th") : unit}`;

/** The same with real tables of complex numbers, for proofs. Works for any number of spins. */
type C = readonly [number, number];
const REAL_TABLES: Record<Table, C[][]> = { x: [[[0, 0], [1, 0]], [[1, 0], [0, 0]]], y: [[[0, 0], [0, -1]], [[0, 1], [0, 0]]], z: [[[1, 0], [0, 0]], [[0, 0], [-1, 0]]] };
/** Lets one table act on one spin of a list of amplitudes. The first spin is the leading digit. */
function act(t: Table, which: number, state: C[]): C[] {
  const bit = Math.log2(state.length) - 1 - which;
  return state.map((_, row) => {
    let [re, im] = [0, 0];
    for (const old of [0, 1]) {
      const [a, b] = REAL_TABLES[t][(row >> bit) & 1][old], [c, d] = state[(row & ~(1 << bit)) | (old << bit)];
      re += a * c - b * d; im += a * d + b * c;
    }
    return [re, im];
  });
}
const pure = (spins: readonly number[]): C[] => Array.from({ length: 2 ** spins.length }, (_, k): C => [k === parseInt(spins.join(""), 2) ? 1 : 0, 0]);
/** Several products such as σ1x σ2x, each with a weight, added up. */
const together = (state: C[], parts: [Table, number, number, number][]): C[] =>
  parts.reduce<C[]>((sum, [t, a, b, weight]) => act(t, a, act(t, b, state)).map(([re, im], k): C => [sum[k][0] + weight * re, sum[k][1] + weight * im]), state.map((): C => [0, 0]));
const dot = (a = 0, b = 1, weight = 1): [Table, number, number, number][] => TABLES.map((t) => [t, a, b, weight]);

const STATES = [[0, 0], [0, 1], [1, 0], [1, 1]] as const;
/** What a table does to one spin, in words. */
const tells = (t: Table, spin: number, who: "electron" | "proton") => {
  const s = `σ${who[0]}${t}`, to = WORD[1 - spin];
  return `The ${who} is ${WORD[spin]}. ${t === "x" ? `${s} flips it to ${to}, with no factor.` : t === "y" ? `${s} flips it to ${to} and brings ${spin ? "−i" : "i"}.` : spin ? `${s} leaves it down but puts a minus sign on it.` : `${s} leaves it just as it is.`}`;
};
const NUCLEI = [["deuterium, the heavy hydrogen", 3], ["lithium-7", 4], ["lithium-6", 3], ["sodium", 4], ["potassium", 4], ["rubidium-87", 4], ["rubidium-85", 6], ["cesium", 8], ["copper", 4], ["gold", 4], ["potassium-40", 9]] as const;

const twoSpins: Idea = {
  id: "two-spins", name: "What the tables do to two spins",
  spot: "You have to count states, or one of the tables σx, σy and σz acts on up-up, up-down, down-up or down-down.",
  teach: [
    "Put two coins on the table, a large one for the electron and a small one for the proton, both heads up. There are three kinds of moves. For x, you turn a coin over. For y, you turn it over and also write a note, i if it was heads and −i if it was tails. For z, you leave the coin alone, but write a minus if it shows tails. That's all the three tables do.",
    "The letter e or p only tells you which coin the move is for. So σex σpx means you turn over the large coin and the small one. There's nothing to write down, and two heads become two tails.",
    "At the end you multiply the notes. If both coins showed heads, move y on both gives i × i = −1. If one showed heads and the other tails, it gives i × (−i) = +1. That one difference in sign is why up-up and up-down behave so differently.",
    "For the dot product, do x on both coins, then go back to the start and do y on both, then go back again and do z on both. Add the three results. Every number in the big table comes from this.",
  ],
  plan: [
    "Write the state as two words, with the electron first.",
    "Take the electron's table. Does it flip the spin, and what factor does it bring?",
    "Do the same for the proton with its own table.",
    "Multiply the factors. i × i = −1 and i × (−i) = +1.",
    "If you have several products to add, start each one from the original state and add at the end.",
  ],
  say: {
    ask: "Why does σe·σp leave up-up alone, but turn up-down partly into down-up?",
    points: ["The x part and the y part both flip the two spins", "On up-up they come with opposite signs and cancel", "On up-down they come with the same sign and add", "The z part doesn't flip anything"],
    model: "The dot product has three parts. The x and y parts both flip the two spins, while the z part only brings a sign. On up-up, the y part brings i times i, which is minus one, so it cancels the x part and nothing gets flipped. On up-down it brings i times minus i, which is plus one, so the two parts add and you get down-up twice.",
  },
  step: "Two sets of little tables",
  before: { lesson: "more-two-states", what: "the three tables σx, σy and σz, and what each one does to a single spin" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.3)) {
        const [atom, ways] = r.pick(NUCLEI), all = 2 * ways, table = r.chance(0.4);
        return {
          question: `In an atom of ${atom}, the nucleus has ${ways} spin states along a line, and the outer electron can be up or down. ${table ? "The Hamiltonian for the two spins is a table. How many numbers does it have, counting the zeros?" : "How many base states do the two have together?"}`,
          right: { value: table ? all * all : all, why: table ? `There are 2 × ${ways} = ${all} base states, and any of them could feed any other, or itself. That makes ${all} × ${all} = ${all * all} numbers.` : `Each of the electron's 2 states goes with each of the nucleus's ${ways}: 2 × ${ways} = ${all}.` },
          wrong: [
            { value: table ? (2 + ways) ** 2 : 2 + ways, why: `You added 2 and ${ways}. But each state of the electron can go with every state of the nucleus, so you have to multiply.`, mistake: "counting", work: [`2 + ${ways} = ${2 + ways}`, ...(table ? [`${2 + ways} × ${2 + ways} = ${(2 + ways) ** 2}`] : [])] },
            table ? { value: all, why: `${all} is the number of states. The table needs a row and a column for each of them.`, mistake: "stopped-early", work: [`2 × ${ways} = ${all}`] } : { value: ways, why: "That counts the nucleus alone. The electron doubles it.", mistake: "one-part-only" },
            table ? { value: ways * ways, why: "That's the table for the nucleus alone. The electron doubles the number of states.", mistake: "one-part-only", work: [`${ways} × ${ways} = ${ways * ways}`] } : { value: 2 * all, why: "This counts every pair twice, once in each order. Electron up with nucleus down is one state, no matter which you name first.", mistake: "counting", work: [`2 × 2 × ${ways} = ${2 * all}`] },
          ],
          typed: { unit: table ? "numbers" : "states", hint: "If the electron is up, how many states can the nucleus be in? And if the electron is down?" },
          solution: [`If the electron is up, the nucleus can still be in any of its ${ways} states.`, `If the electron is down, there are ${ways} again. Together that's 2 × ${ways} = ${all} base states.`, ...(table ? [`The table has one row and one column for each state, so it has ${all} × ${all} = ${all * all} numbers.`] : [])],
          sense: table ? "For hydrogen it was 4 × 4 = 16. Most of those were zero, and that's true here too." : `Without a field these states form only two levels, with ${ways + 1} and ${ways - 1} states. In hydrogen that's 3 and 1.`,
          proof: () => { let n = 0; for (let e = 0; e < 2; e++) for (let k = 0; k < ways; k++) n++; let fed = 0; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) fed++; return table ? fed : n; },
        };
      }
      const state = r.pick(STATES), kind = r.int(0, 5), e: Table | null = kind === 0 ? null : r.pick(TABLES), p: Table | null = kind === 1 ? null : r.pick(TABLES);
      const run = (a: Table | null, b: Table | null, drop: "none" | "i" | "minus" = "none") => {
        const [s, f] = a ? does(a, state[0]) : [state[0], 0], [t, g] = b ? does(b, state[1]) : [state[1], 0], power = (f + g) % 4;
        return withFactor(drop === "none" ? power : drop === "i" ? ((a === "y" ? 0 : f) + (b === "y" ? 0 : g)) % 4 : (power + 2) % 4, [s, t]);
      };
      const right = run(e, p), swap = (t: Table | null): Table | null => (t === "z" ? "x" : t ? "z" : null), hasY = e === "y" || p === "y", hasZ = e === "z" || p === "z";
      const [f, g] = [e ? does(e, state[0])[1] : 0, p ? does(p, state[1])[1] : 0], start = nameOf(state);
      const ask = e && p
        ? r.pick([`What does σe${e} σp${p} make of ${start}?`, `An atom is in the state ${start}, with the electron named first. σp${p} acts on it, and then σe${e}. What comes out?`, `In the middle of a long calculation, σe${e} σp${p} has to act on ${start}. What do you write down?`])
        : r.pick([`Only ${e ? `σe${e}` : `σp${p}`} acts on ${start}, with the electron named first. What comes out?`, `What does ${e ? `σe${e}` : `σp${p}`} alone make of ${start}?`]);
      return {
        question: ask,
        right: { text: right, value: right, why: e && p ? `${f && g ? `The factors are ${FACTOR[f]} and ${FACTOR[g]}, which make ${FACTOR[(f + g) % 4]}.` : f || g ? `Only one of the two brings a factor, ${FACTOR[f || g]}.` : "Neither one brings a factor."} The spins end up as ${right.toLowerCase().replace(/^(minus |−?i times )/, "")}.` : `It only acts on the ${e ? "electron" : "proton"}, so the other spin stays as it is.` },
        wrong: [
          ...(hasY ? [{ text: run(e, p, "i"), value: run(e, p, "i"), why: "The spins are right. But a y table also brings a factor, i for a spin that was up and −i for one that was down.", mistake: "mixed-tables", work: ["y flips the spin, just as x does."] }] : []),
          { text: run(e, p, "minus"), value: run(e, p, "minus"), why: hasY || hasZ ? "A sign got lost. Go through the factors again: i or −i from y, and a minus from z if the spin is down." : "The x tables flip spins without bringing any factor, so there's no minus sign.", mistake: "lost-sign" },
          ...(e && p ? [{ text: run(e, null), value: run(e, null), why: `That's what σe${e} does by itself. The proton's table has to act too.`, mistake: "one-part-only" }] : []),
          { text: run(swap(e), swap(p)), value: run(swap(e), swap(p)), why: `You mixed up the tables' jobs. x and y flip a spin, and z doesn't.`, mistake: "mixed-tables" },
          { text: withFactor(0, [1 - state[0], state[1]]), value: withFactor(0, [1 - state[0], state[1]]), why: "This flips only the electron and brings no factor. Check the letters again: which spin does each one mean, and which table?", mistake: "mixed-tables" },
          { text: withFactor(0, [state[0], 1 - state[1]]), value: withFactor(0, [state[0], 1 - state[1]]), why: "This flips only the proton and brings no factor. Check the letters again: which spin does each one mean, and which table?", mistake: "mixed-tables" },
        ],
        solution: [
          ...(e ? [tells(e, state[0], "electron")] : ["There's no table for the electron, so it stays as it is."]),
          ...(p ? [tells(p, state[1], "proton")] : ["There's no table for the proton, so it stays as it is."]),
          f && g ? `Multiply the factors: ${FACTOR[f]} × ${FACTOR[g].startsWith("−") ? `(${FACTOR[g]})` : FACTOR[g]} = ${FACTOR[(f + g) % 4]}. So you get ${right.toLowerCase()}.` : `The result is ${right.toLowerCase()}.`,
        ],
        sense: e && p ? "It doesn't matter which of the two acts first, because they work on different spins." : "The other spin doesn't notice a thing.",
        proof: () => {
          let list = pure(state);
          if (p) list = act(p, 1, list);
          if (e) list = act(e, 0, list);
          const at = list.findIndex(([a, b]) => Math.abs(a) + Math.abs(b) > 0.5), [re, im] = list[at];
          return withFactor(re > 0.5 ? 0 : im > 0.5 ? 1 : re < -0.5 ? 2 : 3, [at >> 1, at & 1]);
        },
      };
    }
    if (level === 2) {
      const a = r.not(-3, 5, [0]), b = r.not(-3, 5, [0]), c = r.not(-3, 5, [0, b, -b]), d = r.not(-3, 5, [0, a]), list = [a, b, c, d], kind = r.pick(["dot", "dot", "dot", "across"] as const), k = r.pick([0, 1, 1, 2, 2, 3]);
      const inner = k === 1 || k === 2, own = list[k], other = list[3 - k], dotted = kind === "dot", name = nameOf(STATES[k]), partner = nameOf(STATES[3 - k]);
      const value = inner ? 2 * other - (dotted ? own : 0) : dotted ? own : 0;
      const pair = r.pick(["the electron and the proton of a hydrogen atom", "two magnetic ions side by side in a crystal", "the electron and the muon of a muonium atom", "two electrons on neighboring atoms"]);
      const show = (n: number) => (n < 0 ? `(${num(n)})` : num(n)), text = (n: number) => num(n);
      const opt = (n: number, why: string, mistake: string, work?: string[]) => ({ text: text(n), value: n, why, mistake, ...(work && { work }) });
      return {
        question: `The spins of ${pair} have the amplitudes ${list.map((n) => num(n)).join(", ")} for up-up, up-down, down-up and down-down. (We haven't divided them yet to make the chances add up to 1.) Now ${dotted ? "the whole dot product σ·σ of the two spins acts" : "only the x and y parts of the dot product act, and the two results are added"}. What number ends up in front of ${name}?`,
        right: { text: text(value), value, why: inner ? `The x and y parts each bring the ${num(other)} of ${partner}${dotted ? `, and the z part brings ${name}'s own number with a minus: 2 × ${show(other)} − ${show(own)} = ${num(value)}` : `: 2 × ${show(other)} = ${num(value)}`}.` : dotted ? `For ${name} the x and y parts bring opposite amounts, so they cancel. The z part leaves its own ${num(own)}.` : `The x part brings ${num(other)} from ${partner}, and the y part brings the same with a minus sign, so nothing is left.` },
        wrong: inner
          ? [
              ...(dotted ? [opt(2 * other + own, "The z part has the wrong sign. The two spins are opposite, so one of them is down and brings a minus.", "lost-sign", [`2 × ${show(other)} + ${show(own)} = ${num(2 * other + own)}`])] : [opt(0, "The two parts would cancel if the spins were the same. For opposite spins the y part has i × (−i) = +1, so they add.", "lost-sign")]),
              opt(dotted ? other - own : other, `The x and y parts each bring ${num(other)}, and you counted only one of them.`, "one-part-only"),
              opt(dotted ? -own : 2 * other - own, dotted ? `That's the z part alone. The x and y parts flip both spins, so they bring something over from ${partner}.` : "You included the z part too. Here only x and y act.", dotted ? "one-part-only" : "stopped-early"),
              opt(2 * own - (dotted ? other : 0), `That number belongs in front of ${partner}. What ends up in ${name} comes from the other state.`, "stopped-early"),
            ]
          : [
              opt(2 * other + (dotted ? own : 0), "The x and y parts cancel here. For two equal spins the y part has i × i or (−i) × (−i), and both are −1.", "lost-sign", [`2 × ${show(other)}${dotted ? ` + ${show(own)}` : ""} = ${num(2 * other + (dotted ? own : 0))}`]),
              opt(other + (dotted ? own : 0), `You counted the x part, which brings ${num(other)}. But the y part brings the same with a minus sign.`, "one-part-only"),
              opt(dotted ? -own : own, dotted ? "The z part gives +1 for equal spins, from 1 × 1 or (−1) × (−1)." : "Only the z part would leave the number where it is, and it doesn't act here.", dotted ? "lost-sign" : "mixed-tables"),
            ],
        solution: inner
          ? [`Ask what can end up in ${name}. The x and y parts flip both spins, so they bring over the number in front of ${partner}, which is ${num(other)}.`, "For opposite spins the y part has the factor i × (−i) = +1, so the two parts bring the same amount and add.", ...(dotted ? [`The z part doesn't flip anything. One spin is down, so it brings ${name}'s own number with the sign changed: ${num(-own)}.`] : ["The z part doesn't act here."]), `Together: ${dotted ? `2 × ${show(other)} − ${show(own)}` : `2 × ${show(other)}`} = ${num(value)}.`]
          : [`Ask what can end up in ${name}. The x part flips both spins and brings over the number in front of ${partner}, which is ${num(other)}.`, `The y part does the same, but for equal spins its factor is −1. It brings ${num(-other)}, and the two cancel.`, dotted ? `The z part leaves the state as it is, with +1, so ${num(own)} stays.` : "The z part doesn't act here, so nothing is left: 0."],
        sense: dotted ? "Check it with the swap: swap the two spins, double the result, and subtract what you had. You get the same number." : "This is the part of the dot product that lets the two spins swap. When the spins are the same, there's nothing to swap.",
        proof: () => round(together(list.map((n): C => [n, 0]), dotted ? dot() : [["x", 0, 1, 1], ["y", 0, 1, 1]])[k][0], 6),
      };
    }
    if (r.chance(0.5)) {
      const J = r.pick([1, 1.5, 2, 2.5, 3, 4]), K = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), which = r.pick(["sum", "difference", "gap"] as const);
      if (J === K) return null;
      const sum = 2 * J - K, difference = -2 * J - K, value = which === "sum" ? sum : which === "difference" ? difference : sum - K;
      const text = (n: number) => num(n), opt = (n: number, why: string, mistake: string, work?: string[]) => ({ text: text(n), value: n, why, mistake, ...(work && { work }) });
      return {
        question: `Two magnetic ions sit in a crystal that isn't the same in every direction. The energy of their two spins is H = J (σx σx + σy σy) + K σz σz, where the first table in each product acts on one ion and the second on the other. J is ${num(J)} and K is ${num(K)}, in thousandths of an eV. ${which === "gap" ? "How far above up-up is the sum of up-down and down-up, in the same unit? (A minus sign means below.)" : `What is the energy of the ${which === "sum" ? "sum, (up-down + down-up)/√2" : "difference, (up-down − down-up)/√2"}, in the same unit?`}`,
        right: { text: text(value), value, why: which === "gap" ? `Up-up is at K = ${num(K)} and the sum is at −K + 2J = ${num(sum)}, so the step between them is ${num(value)}.` : `The diagonal has −K = ${num(-K)}, and the link is 2J = ${num(2 * J)}. In the ${which} the link counts with a ${which === "sum" ? "plus" : "minus"}, which gives ${num(value)}.` },
        wrong: which === "gap"
          ? [
              opt(0, "In hydrogen those three have the same energy, because all directions are alike there and J = K. Here they aren't.", "treats-alike"),
              opt(sum, `${num(sum)} is where the sum is, measured from zero. But up-up isn't at zero, it's at ${num(K)}.`, "stopped-early", [`−${num(K)} + ${num(2 * J)} = ${num(sum)}`]),
              opt(2 * J, "You left out the diagonal. Up-up has +K there, and up-down has −K.", "one-part-only"),
              opt(-value, "The size is right. Check again which of the two is higher.", "lost-sign"),
            ]
          : [
              opt(-value, "All your signs are flipped. For opposite spins the z part gives −K.", "lost-sign"),
              opt(which === "sum" ? difference : sum, which === "sum" ? "That's the difference. In the sum the two amplitudes are equal, so the link counts with a plus." : "That's the sum. In the difference the second amplitude has a minus, so the link counts with a minus.", "lost-sign"),
              opt(which === "sum" ? 2 * J + K : -2 * J + K, "The z part has the wrong sign. The spins are opposite, so σz σz gives −1.", "lost-sign"),
              opt(which === "sum" ? J - K : -J - K, "The link is 2J, not J. The x and y parts both flip the two spins, and here they add.", "one-part-only"),
              opt(K, "That's the energy of up-up and down-down. In hydrogen the sum is there too, but only because J and K are the same.", "treats-alike"),
            ],
        solution: [
          `Let H act on up-down. The x and y parts flip both spins, and for opposite spins both come with a plus, so the link to down-up is 2J = ${num(2 * J)}.`,
          `The z part leaves up-down as it is, with −1, so the diagonal has −K = ${num(-K)}. The same goes for down-up.`,
          `These are two matching states with a link, so the sum is at −K + 2J = ${num(sum)} and the difference at −K − 2J = ${num(difference)}.`,
          ...(which === "gap" ? [`Up-up doesn't feed any other state, and its z part gives +K = ${num(K)}. From there to the sum is ${num(sum)} − ${num(K)} = ${num(value)}.`] : []),
        ],
        sense: `If J and K were equal, the sum would be at K along with up-up and down-down, as in hydrogen. And the four levels add up to ${num(K)} + ${num(K)} + ${sum < 0 ? `(${num(sum)})` : num(sum)} + (${num(difference)}) = 0, just as the diagonal says.`,
        proof: () => {
          // The two lines for the pair in the middle, read off from the full tables. Then the place where both can hold.
          const parts: [Table, number, number, number][] = [["x", 0, 1, J], ["y", 0, 1, J], ["z", 0, 1, K]], out = together(pure([0, 1]), parts), up = together(pure([0, 0]), parts)[0][0];
          const no = (E: number) => (out[1][0] - E) ** 2 - out[2][0] ** 2, at = which === "difference" ? solve(no, out[1][0] - 60, out[1][0]) : solve(no, out[1][0], out[1][0] + 60);
          return Math.round((which === "gap" ? at - up : at) * 1e6) / 1e6;
        },
      };
    }
    const n = r.int(4, 6), ring = r.chance(0.5), spins = Array.from({ length: n }, () => r.int(0, 1)), links = ring ? n : n - 1;
    const pairs = Array.from({ length: links }, (_, i) => [i, (i + 1) % n]), unlike = pairs.filter(([i, j]) => spins[i] !== spins[j]).length, same = links - unlike, value = same - unlike;
    if (!unlike || !same) return null;
    const feeds = r.chance(0.35), text = (k: number) => (feeds ? num(k) : inA(k));
    const opt = (k: number, why: string, mistake: string) => ({ text: text(k), value: k, why, mistake });
    return {
      question: `${n} atoms, each with one spin, are arranged in a ${ring ? "ring" : "row"}: ${spins.map((s) => WORD[s]).join(", ")}. Neighbors${ring ? ", including the last and the first," : ""} feel each other through A σ·σ. ${feeds ? "How many other states does this state feed?" : "What number does this state have on the diagonal of the table?"}`,
      right: feeds
        ? { text: text(unlike), value: unlike, why: `Every pair of unlike neighbors can swap, and that gives another state. The number of such pairs is ${unlike}.` }
        : { text: text(value), value, why: `Each pair of like neighbors gives +A, and each pair of unlike ones −A. That's ${same} − ${unlike} = ${num(value)}.` },
      wrong: feeds
        ? [opt(links, "Two like neighbors can swap too, but the state looks the same afterward. That isn't another state.", "treats-alike"), opt(same, "These are the pairs that are alike. When they swap, nothing changes.", "lost-sign"), opt(2 ** n - 1, "Each pair can only swap its own two spins, so most states can't be reached in one step.", "counting"), opt(2 * unlike, "2A is how strongly each of them is fed. The question is how many there are.", "stopped-early")]
        : [opt(links, "You gave every pair +A. When two neighbors are unlike, one spin is down, so the z part gives −A.", "lost-sign"), opt(same, "These are only the pairs that are alike. The unlike ones count on the diagonal too, with −A.", "one-part-only"), opt(-unlike, "These are only the unlike pairs. Two like neighbors give +A each.", "one-part-only"), opt(2 * unlike, "That comes from the links to other states, 2A for each unlike pair. The diagonal is what the state keeps for itself.", "stopped-early"), opt(-value, "Your signs are flipped. Like neighbors give a plus, unlike ones a minus.", "lost-sign")],
      solution: [
        "Use the swap: for one pair, σ·σ gives twice the state with the two spins swapped, minus the state itself.",
        "For two like neighbors the swap changes nothing. Twice the state minus the state is the state itself, so the diagonal gets +A.",
        "For two unlike neighbors the swap gives another state. You get twice that one minus this one, which means −A on the diagonal and a link of 2A.",
        `Go through the ${links} pairs: ${same} ${same === 1 ? "is" : "are"} alike and ${unlike} ${unlike === 1 ? "is" : "are"} not.`,
        feeds ? `Each unlike pair leads to one other state, so the answer is ${unlike}.` : `So the diagonal has ${same} − ${unlike} = ${num(value)}, times A.`,
      ],
      sense: "If all the spins were up, no swap would change anything, and that state would be a level by itself. This is how people begin to understand a magnet, where billions of spins sit next to each other.",
      proof: () => { const out = together(pure(spins), pairs.flatMap(([i, j]) => dot(i, j))), me = parseInt(spins.join(""), 2); return feeds ? out.filter(([re], k) => k !== me && Math.abs(re) > 0.5).length : Math.round(out[me][0]); },
    };
  },
};

/** Pairs of half spins with H = A σ·σ. The gap is in the unit that follows. */
const SPIN_PAIRS = [
  ["the electron and the proton of a hydrogen atom", "millionths of an eV", [5.87]],
  ["the electron and the muon of a muonium atom, where a heavy cousin of the electron takes the place of the proton,", "millionths of an eV", [18.5]],
  ["the electron and the nucleus of a tritium atom", "millionths of an eV", [6.27]],
  ["the outer electron and the nucleus of a phosphorus atom in silicon", "millionths of an eV", [0.486]],
  ["two electrons in neighboring traps on a chip", "millionths of an eV", [20, 36, 50, 80, 120]],
  ["two copper ions side by side in a blue crystal", "thousandths of an eV", [10, 16, 24, 36, 40]],
  ["two neighboring ions in a magnetic crystal", "thousandths of an eV", [2, 3, 5, 8]],
] as const;
/** The numbers that σ·σ can be, found from its own rule s² = 3 − 2s and not from the table. */
const dotValues = () => { const rule = (s: number) => s * s + 2 * s - 3; return [solve(rule, 0, 9), solve(rule, -9, -1.5)] as const; };
/** Lets the pair trade in small steps: how much of the chance has gone over after `turns` rounds. */
const traded = (turns: number) => { let a = 1, b = 0; const step = (Math.PI * turns) / 4000; for (let i = 0; i < 4000; i++) { a -= (b * step) / 2; b += a * step; a -= (b * step) / 2; } return b * b; };

const threeAndOne: Idea = {
  id: "three-and-one", name: "Three up, one down",
  spot: "The question mentions the triplet and the singlet, or A, −3A and the gap 4A, or it asks what happens to a pair that starts with one spin up and one down.",
  teach: [
    "Four friends share a jar that starts out empty and ends up empty. Three of them each put in 1 dollar, and the fourth takes out 3. If you write down what each one did, you get +1, +1, +1 and −3. The total is zero, and there are 4 dollars between the three and the one. That's exactly how the levels work: A, A, A and −3A.",
    "Why isn't it two and two? Because up-down and down-up aren't levels. In those states the two spins keep swapping, and something that keeps changing has no definite energy. What does stay the same is a mixture of the two, either their sum or their difference.",
    "In the sum the link raises the energy to A, exactly where up-up and down-down are. In the difference it lowers the energy to −3A. So \"opposite spins are lower\" is only half the story. The other half is the minus sign.",
    "If you start the pair in up-down, you've made an equal mixture of the triplet and the singlet. The two parts run at different rates, like two musical notes that beat. After half a beat you find down-up, and after a whole one you're back at up-down.",
  ],
  see: {
    demo: { plot: "flip" },
    guess: "Let state 1 be up-down and state 2 down-up, and keep the energy difference at 0, because the two match. With a link of 0.4, when has the pair swapped completely? With a link of 0.8, does it take twice as long or half as long? Guess before you try it.",
    saw: "With 0.4 the swap is complete at a time of about 3.9, and the pair is back at about 7.9. With 0.8 it's complete at about 2, so it takes half as long. A stronger link swaps faster. The pair never comes to rest, because neither up-down nor down-up is a level.",
  },
  plan: [
    "Draw a line for zero. Put three states above it at A and one below it at −3A.",
    "Mark what you're given, a level or the gap 4A, and find A from it.",
    "From A, work out what the question asks for, a level or the gap.",
    "If it's about a mixture, first find what fraction is triplet and what fraction is singlet.",
    "Check that three times the upper level plus the lower one gives zero.",
  ],
  say: {
    ask: "Opposite spins have the lower energy. So why is up-down not the lowest state?",
    points: ["In up-down the two spins swap, so it doesn't stay as it is", "A state that changes has no definite energy", "The levels are the sum and the difference of up-down and down-up", "Only the difference goes down to −3A, while the sum is up at A with the others"],
    model: "Up-down doesn't stay up-down. The two spins swap, and a moment later it's down-up. Only a state that stays the same can have a definite energy, and here those are the sum and the difference of the two. The difference is at minus three A, but the sum is at A, just as high as up-up. So having opposite spins isn't enough. It's the minus sign that makes the lowest state.",
  },
  step: "Three and one",
  before: { lesson: "hamiltonian", what: "two states with a link: their sum and difference are the levels, and a system that starts in one state goes back and forth" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [pair, unit, gaps] = r.pick(SPIN_PAIRS), gap = r.pick(gaps), A = gap / 4, depth = 3 * A, kind = r.int(0, 5);
      const both = `The spins of ${pair} feel each other through H = A σ·σ`;
      const g = kind < 2 ? gap : round(kind < 4 ? A : depth, 4), given = kind < 2 ? `${both}. The gap between the two levels is ${num(g)}` : kind < 4 ? `${both}, with A = ${num(g, 4)}` : `${both}. The lowest level is ${num(g, 4)} ${unit} below zero`;
      const ask = ["How far below zero is the lower level?", "How far above zero is the upper level?", "How large is the gap between the two levels?", "How far below zero is the lower level?", "How large is the gap to the upper level?", "How far above zero is the upper level?"][kind];
      const value = [(3 * g) / 4, g / 4, 4 * g, 3 * g, (4 * g) / 3, g / 3][kind];
      const wrong: [number, string, string][] = [
        [[g, `${num(g)} is the whole step between the two levels. Zero is somewhere in between, so only part of the step is below it.`, "gap-for-level"], [g / 4, `That's A, the height of the upper level above zero. The lower one is three times as far from zero.`, "gap-for-level"], [g / 2, "You put zero in the middle of the gap. But three states go up and only one goes down, so that one has to go three times as far.", "gap-for-level"]],
        [[g / 2, "You put zero in the middle of the gap. But three states go up and only one goes down, so each of the three goes just a third as far.", "gap-for-level"], [(3 * g) / 4, "That's how far the lower level is below zero. The upper one is only a quarter of the gap above it.", "gap-for-level"], [g / 3, "You divided the gap by three. But the gap is 4A, one A above zero and three below.", "one-part-only"]],
        [[3 * g, "That only takes you from the lower level up to zero. The upper level is one more A above that.", "one-part-only"], [2 * g, "2A is the link between up-down and down-up. The two levels are 2A above and 2A below their middle, so the gap is twice that.", "gap-for-level"], [g, "A is only the height of the upper level above zero.", "gap-for-level"]],
        [[4 * g, "4A is the whole gap. The upper level uses up one A of it above zero, which leaves 3A below.", "gap-for-level"], [2 * g, "2A is the link. The mixed pair also has −A on the diagonal, and that takes the lower level down further.", "one-part-only"], [g, "The upper level is A above zero. But the lower one is one state against three, so it has to be three times as far away.", "gap-for-level"]],
        [[2 * g, "You put the upper level as far above zero as the lower one is below. It's only a third as far.", "gap-for-level"], [g, "That only takes you from the lower level up to zero. The upper level is above that.", "one-part-only"], [4 * g, `${num(g)} is 3A, not A, so divide by three first.`, "gap-for-level"]],
        [[g, "The two levels aren't equally far from zero. Three states go up and only one goes down, so each of the three goes just a third as far.", "gap-for-level"], [3 * g, "You multiplied by three where you should divide. The single state below zero is the one that goes far.", "upside-down"], [(4 * g) / 3, "That's the gap, all the way from the lower level to the upper one.", "gap-for-level"]],
      ][kind] as [number, string, string][];
      return {
        question: `${given}${kind < 4 ? ` ${unit}` : ""}. ${ask}`,
        right: { value, why: ["The gap is 4A and the lower level is 3A below zero, which is three quarters of the gap.", "The gap is 4A and the upper level is one A above zero, which is a quarter of the gap.", "From A down to −3A is 4A.", "The lower level is at −3A.", "You're given 3A, so A is a third of it, and the gap is 4A.", "The lower level is 3A below zero and the upper one is A above it."][kind] + ` That's ${num(value)}.` },
        wrong: wrong.map(([v, why, mistake]) => ({ value: v, why, mistake })),
        typed: { unit, hint: "Three states are at A and one is at −3A. Draw a line for zero and mark them." },
        solution: [
          "Three states are at A above zero and one is at −3A below it, so the gap between them is 4A.",
          kind < 2 ? `Here 4A = ${num(g)}, so A = ${num(g)} / 4 = ${num(g / 4)}.` : kind < 4 ? `Here A = ${num(g, 4)}.` : `Here 3A = ${num(g, 4)}, so A = ${num(g, 4)} / 3 = ${num(g / 3)}.`,
          [`The lower level is 3A below zero: 3 × ${num(g / 4)} = ${num(value)} ${unit}.`, `The upper level is one A above zero: ${num(value)} ${unit}.`, `The gap is 4 × ${num(g, 4)} = ${num(value)} ${unit}.`, `The lower level is 3 × ${num(g, 4)} = ${num(value)} ${unit} below zero.`, `The gap is 4 × ${num(g / 3)} = ${num(value)} ${unit}.`, `The upper level is one A above zero: ${num(value)} ${unit}.`][kind],
        ],
        sense: `Three states go up by ${num([g / 4, g / 4, g, g, g / 3, g / 3][kind])} and one goes down by ${num([(3 * g) / 4, (3 * g) / 4, 3 * g, 3 * g, g, g][kind])}. Together that's zero, as it should be.`,
        proof: () => {
          const [up, down] = dotValues(), a = kind < 2 ? g / (up - down) : kind < 4 ? g : g / -down;
          return [-down * a, up * a, (up - down) * a, -down * a, (up - down) * a, up * a][kind];
        },
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const [who, MHz] = r.pick([["a hydrogen atom, where the triplet and singlet parts beat 1,420 million times a second", 1420], ["a muonium atom, where the triplet and singlet parts beat 4,463 million times a second", 4463], ["a phosphorus atom in silicon, where the triplet and singlet parts beat 118 million times a second", 118], ["a pair of electrons in neighboring traps, where the triplet and singlet parts beat 5,000 million times a second", 5000]] as const);
        const share = r.pick([1 / 12, 0.1, 1 / 8, 1 / 6, 0.2, 0.25, 0.3, 1 / 3, 0.375, 0.4, 0.45, 0.6, 2 / 3, 0.75, 0.8]), T = 1000 / MHz, t = round(share * T, 3), turns = round(t / T, 3), angle = 180 * turns, value = 100 * Math.sin((angle * Math.PI) / 180) ** 2;
        return {
          question: `In ${who}, you set the first spin up and the second down. After ${num(t)} billionths of a second, what's the chance that the two have swapped and you find down-up?`,
          right: { value, why: `One full round takes ${num(T)} billionths of a second, so this is ${num(turns)} of a round. The chance is sin² of ${num(angle)}°, which is ${num(value)}%.` },
          wrong: [
            { value: turns < 0.5 ? 200 * turns : 200 * (1 - turns), why: "You let the chance grow evenly with time. But like a pendulum, it starts out slowly, speeds up, and slows down again near the end.", mistake: "grows-evenly", work: [`${num(turns < 0.5 ? turns : 1 - turns)} of a round, and half a round is 100%`, `${num(turns < 0.5 ? turns : 1 - turns)} / 0.5 = ${num(turns < 0.5 ? 2 * turns : 2 - 2 * turns)}`] },
            { value: 100 - value, why: "That's the chance of still finding up-down.", mistake: "stopped-early", work: [`cos² of ${num(angle)}° = ${num(100 - value)}%`] },
            { value: 100 * Math.sin((2 * angle * Math.PI) / 180) ** 2, why: "You used the whole angle by which the two parts have drifted apart. The amplitude goes with half of it, so that at 180° apart the swap is complete.", mistake: "gap-for-level", work: [`sin² of ${num(2 * angle)}° = ${num(100 * Math.sin((2 * angle * Math.PI) / 180) ** 2)}%`] },
            { value: 100 * Math.sin((angle * Math.PI) / 180), why: "That's the amplitude. Square it to get the chance.", mistake: "not-squared", work: [`sin ${num(angle)}° = ${num(Math.sin((angle * Math.PI) / 180))}`] },
          ],
          typed: { unit: "%", hint: "How long does one full round take, there and back? After half a round the swap is complete. The chance goes with a squared sine." },
          solution: [
            "Up-down is half triplet and half singlet, and the two parts run at different rates, so they drift apart.",
            `They're back together after 1,000 / ${num(MHz)} = ${num(T)} billionths of a second. That's one round, from up-down to down-up and back.`,
            `So far ${num(t)} / ${num(T)} = ${num(turns)} of a round has passed.`,
            `After half a round, or 180° of drift, the swap is complete. So the chance is sin² of half the drift, and half of 360° × ${num(turns)} is ${num(angle)}°.`,
            `sin² ${num(angle)}° = ${num(value / 100)}, so ${num(value)}%.`,
          ],
          sense: Math.abs(turns % 0.5 - 0.25) < 0.0005 ? "This is exactly halfway between up-down and down-up, so the chance is one half." : turns < 0.25 ? "Less than a quarter of a round has passed, so the chance is less than one half." : turns < 0.5 ? "It's between a quarter and half of a round, so the pair has more likely swapped than not." : turns < 0.75 ? "More than half a round has passed, so the pair is on its way back to up-down, but it hasn't gotten far yet." : "More than half a round has passed, and the pair is well on its way back to up-down.",
          proof: () => 100 * traded(turns),
        };
      }
      const [pair, unit, gaps] = r.pick(SPIN_PAIRS), A = round(r.pick(gaps) / 4, 3), p = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 80, 90, 95]), value = (A * (4 * p - 300)) / 100;
      const text = (n: number) => amount(n, unit), opt = (n: number, why: string, mistake: string, work?: string[]) => ({ text: text(n), value: n, why, mistake, ...(work && { work }) });
      return {
        question: `Take a very large number of identical pairs, each made of the spins of ${pair.replace(/,$/, "")}. ${p}% of the pairs are in the triplet and ${100 - p}% in the singlet, and A is ${amount(A, unit)}. What is the average energy of a pair? (Measure from the zero we used in the lesson, where the four levels add up to zero.)`,
        right: { text: text(value), value, why: `${num(p / 100)} × A plus ${num(1 - p / 100)} × (−3A) is ${p === 50 ? "−A" : `${num((4 * p - 300) / 100)} A`}, which makes ${num(value)}.` },
        wrong: [
          opt((A * (2 * p - 100)) / 100, "You put the singlet at −A. It's at −3A, because it's one state against three.", "gap-for-level", [`${num(p / 100)} × ${num(A)} − ${num(1 - p / 100)} × ${num(A)} = ${num((A * (2 * p - 100)) / 100)}`]),
          opt((A * (3 * p - 300)) / 100, `That's only the singlet's part. The ${p}% in the triplet raise the average.`, "one-part-only", [`${num(1 - p / 100)} × (−3A) = ${num((A * (3 * p - 300)) / 100)}`]),
          opt((A * (100 - 4 * p)) / 100, `You matched the percentages with the wrong levels. The ${p}% belong to the triplet, at A.`, "gap-for-level", [`${num(1 - p / 100)} × ${num(A)} − ${num(p / 100)} × ${num(3 * A)} = ${num((A * (100 - 4 * p)) / 100)}`]),
          opt((4 * A * p) / 100, "You measured from the lowest level. That's a fine way to do it, but the question puts zero 3A higher.", "stopped-early", [`${num(p / 100)} × 4A = ${num((4 * A * p) / 100)}`]),
        ],
        solution: [`A pair in the triplet has the energy A = ${num(A)}, and one in the singlet has −3A = ${num(-3 * A)}.`, `Imagine 100 pairs. ${p} of them bring ${p} × A, and the other ${100 - p} bring ${100 - p} × (−3A).`, `Together that's ${p}A − ${3 * (100 - p)}A = ${num(4 * p - 300)}A for all hundred pairs.`, `For one pair it's ${num((4 * p - 300) / 100)} × ${num(A)} = ${amount(value, unit)}.`],
        sense: p > 75 ? "More than three quarters are in the triplet, so the average has to be above zero." : p === 50 ? "Half and half gives −A, which is also the average for a single pair in up-down." : "With exactly three quarters in the triplet the average would be zero. Here fewer are up there, so it's below zero.",
        proof: () => { const [up, down] = dotValues(); let sum = 0; for (let i = 0; i < 1000; i++) sum += i < 10 * p ? up : down; return (sum / 1000) * A; },
      };
    }
    if (r.chance(0.5)) {
      const [x, y] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0.1, 0.995], [0.995, 0.1], [0.5, 0.866], [0.866, 0.5]] as const), s = r.sign(), b = s * y, kind = r.pick(["singlet", "triplet", "energy"] as const), plus = ((x + b) ** 2 / 2), minus = ((x - b) ** 2 / 2), norm = plus + minus;
      const up = plus / norm, down = minus / norm, who = r.pick(["the spins of a hydrogen atom", "two electrons in neighboring traps", "the spins of a muonium atom", "two neighboring ions in a crystal"]);
      const value = kind === "energy" ? up - 3 * down : 100 * (kind === "singlet" ? down : up), show = b < 0 ? `(${num(b)})` : num(b);
      const text = (n: number) => (kind === "energy" ? inA(n) : `${num(n)}%`), opt = (n: number, why: string, mistake: string, work?: string[]) => ({ text: text(n), value: n, why, mistake, ...(work && { work }) });
      return {
        question: `Someone has prepared ${who} in a mixture of up-down with amplitude ${num(x)} and down-up with amplitude ${num(b)}. ${kind === "energy" ? "What is the average energy, in units of A?" : `What is the chance of finding the pair in the ${kind}?`}`,
        right: { text: text(value), value, why: kind === "energy" ? `The chance is ${num(up)} for the triplet and ${num(down)} for the singlet, so the average is ${num(up)} × A − ${num(down)} × 3A = ${num(value)} A.` : `The amplitude for the ${kind} is (${num(x)} ${kind === "singlet" ? "−" : "+"} ${show}) / √2 = ${num((x + (kind === "singlet" ? -b : b)) / Math.SQRT2)}. The square is ${num(value / 100)}.` },
        wrong: kind === "energy"
          ? [opt(-1, "−A is what's on the diagonal, the average for up-down alone. When both states are there, the link counts too.", "one-part-only"), opt(down - 3 * up, "You matched the chances with the wrong levels. Equal signs belong to the sum, and the sum is at A.", "lost-sign"), opt(-3, "Opposite spins alone don't make the lowest state. For that, this would have to be the difference with equal parts.", "opposite-is-lowest"), opt(1, "That's the triplet alone. The singlet is part of this mixture too, and it lowers the average.", "one-part-only")]
          : [opt(50, "Half and half is right for up-down alone. Here both states are there at once, and their amplitudes add before you square.", "one-part-only"), opt(100 - value, `That's the chance for the ${kind === "singlet" ? "triplet" : "singlet"}. The singlet takes the difference of the two amplitudes and the triplet their sum.`, "lost-sign"), opt(100 * x * x, "That's the chance of finding up-down. The question asks about a certain mixture of the two instead.", "stopped-early", [`${num(x)}² = ${num(x * x)}`]), opt(200 * (kind === "singlet" ? minus : plus), "The √2 is missing. You have to divide the sum and the difference by it so that the chances add up to 1.", "one-part-only")].filter((w) => w.value <= 100),
        solution: [
          "The singlet is (up-down − down-up)/√2, and the middle state of the triplet is (up-down + down-up)/√2.",
          `Singlet: (${num(x)} − ${show}) / √2 = ${num((x - b) / Math.SQRT2)}. The square is ${num(down)}.`,
          `Triplet: (${num(x)} + ${show}) / √2 = ${num((x + b) / Math.SQRT2)}. The square is ${num(up)}.`,
          ...(kind === "energy" ? [`The triplet is at A and the singlet at −3A, so the average is ${num(up)} × 1 − ${num(down)} × 3 = ${num(value)}, in units of A.`] : [`So the chance of the ${kind} is ${num(value)}%.`]),
        ],
        sense: b > 0 ? "Both amplitudes have the same sign, so the pair is closer to the sum, which belongs to the triplet." : "The amplitudes have opposite signs, so the pair is closer to the difference, which is the singlet.",
        proof: () => { const list: C[] = [[0, 0], [x, 0], [b, 0], [0, 0]], out = together(list, dot()), mean = (x * out[1][0] + b * out[2][0]) / (x * x + b * b), share = (mean + 3) / 4; return kind === "energy" ? mean : 100 * (kind === "triplet" ? share : 1 - share); },
      };
    }
    const [who, gaps] = r.pick([["pairs of copper ions. In each pair", [16, 24, 30, 36, 40]], ["pairs of magnetic ions. In each pair", [5, 8, 10, 12, 20]]] as const), gap = r.pick(gaps), T = r.pick([30, 50, 77, 100, 150, 200, 250, 300]), kT = 0.0862 * T, x = gap / kT, e = Math.exp(-x), up = (3 * e) / (1 + 3 * e), askLow = r.chance(0.35), value = 100 * (askLow ? 1 - up : up);
    if (x < 0.4 || x > 4.5) return null;
    return {
      question: `A crystal is full of ${who} two half spins feel each other, and the triplet is ${gap} thousandths of an eV above the singlet. The crystal is at ${T} K, where k T is ${num(kT)} thousandths of an eV. What percentage of the pairs is in the ${askLow ? "singlet" : "triplet"}? (A state that's higher by the gap is rarer by the factor e^(−gap/kT).)`,
      right: { value, why: `For every pair in the singlet, one upper state has e^(−${num(x)}) = ${num(e)}. There are three upper states, so it's ${num(3 * e)} against 1.` },
      wrong: [
        { value: 100 * (askLow ? 1 / (1 + e) : e / (1 + e)), why: "You counted one upper state. The triplet has three, and each of them gets just as many.", mistake: "one-part-only", work: [askLow ? `1 / (1 + ${num(e)}) = ${num(1 / (1 + e))}` : `${num(e)} / (1 + ${num(e)}) = ${num(e / (1 + e))}`] },
        { value: askLow ? 25 : 75, why: `Three to one is only right when the gap hardly matters, as in the hydrogen between the stars. Here k T is ${kT > gap ? "not much larger" : "smaller"} than the gap.`, mistake: "one-part-only", work: [askLow ? "1 of 4 states, 25%" : "3 of 4 states, 75%"] },
        { value: 100 * (askLow ? up : 1 - up), why: `That's the percentage in the ${askLow ? "triplet" : "singlet"}.`, mistake: "stopped-early" },
        { value: 300 * e, why: "That's how many are in the triplet for every 100 in the singlet. To get the percentage, divide by all of them together.", mistake: "stopped-early", work: [`3 × ${num(e)} = ${num(3 * e)}`] },
      ],
      typed: { unit: "%", hint: "Say the singlet has 1 part. How many parts does each of the three upper states have? Then divide by the total." },
      solution: [`Compared with k T, the gap is ${gap} / ${num(kT)} = ${num(x)}.`, `So each upper state holds e^(−${num(x)}) = ${num(e)} for every 1 in the singlet.`, `The triplet has three states, which makes 3 × ${num(e)} = ${num(3 * e)} parts.`, `The total is 1 + ${num(3 * e)} = ${num(1 + 3 * e)} parts. The ${askLow ? "singlet" : "triplet"} has ${num(askLow ? 1 : 3 * e)} / ${num(1 + 3 * e)} = ${num(value / 100)}, so ${num(value)}%.`],
      sense: "In the cold all the pairs are in the singlet, and the crystal is hardly magnetic. Warm it up a little and it gets more magnetic, which is how pairs like this were discovered.",
      // Another way: let the pairs hop up and down between the four states until nothing changes any more.
      proof: () => { let low = 1, high = 0; for (let i = 0; i < 20000; i++) { const go = 0.01 * (3 * low * e - high); low -= go; high += go; } return 100 * (askLow ? low : high); },
    };
  },
};

/** Lines that are really heard or used, in megahertz. */
const LINES = [
  ["cold hydrogen between the stars", 1420.4], ["heavy hydrogen, deuterium", 327.4], ["tritium", 1516.7], ["the molecule OH in a cloud of gas", 1665.4], ["the molecule OH near the remains of an exploded star", 1720.5], ["methanol where new stars are forming", 6668.5], ["formaldehyde in a dark cloud", 4829.7],
  ["water vapor near a young star", 22235], ["ammonia in a cold cloud", 23694], ["carbon monoxide in a cloud of gas", 115271], ["the molecule CH in thin gas", 3335.5], ["silicon monoxide around an old red star", 43122], ["hydrogen cyanide in a cloud of gas", 88632], ["muonium in a laboratory", 4463.3], ["rubidium atoms in a small clock", 6834.7], ["cesium atoms in an atomic clock", 9192.6],
  ["ions of helium-3 in hot gas", 8665.6], ["positronium, an electron and a positron around each other", 203390], ["hydrogen in its second level", 177.6], ["sodium atoms in a vapor", 1771.6], ["potassium atoms in a vapor", 461.7], ["lithium atoms in a vapor", 803.5],
] as const;
/** Light speed in centimeters and megahertz. */
const LIGHT_CM = 29979.2;
/** Atoms with one electron and a nucleus of spin one half: the strength of the magnet compared with the proton's, and the charge. */
const ONE_ELECTRON = [["Tritium has a nucleus with", 1.067, 1, "tritium"], ["A helium ion with the light nucleus helium-3 has one electron left. Its nucleus has", 0.762, 2, "the helium ion"], ["A carbon atom has lost all electrons but one. Its nucleus is carbon-13, with", 0.2515, 6, "the carbon ion"], ["A nitrogen atom has lost all electrons but one. Its nucleus is nitrogen-15, with", 0.1014, 7, "the nitrogen ion"], ["A fluorine atom has lost all electrons but one. Its nucleus has", 0.941, 9, "the fluorine ion"], ["In muonium a muon stands in for the proton. It has", 3.183, 1, "muonium"]] as const;
/** Atoms with a single electron left: the charge of the nucleus, its magnet compared with the proton's, and whether that magnet points against the spin. */
const LONE_NUCLEI = [["helium-3", 2, 0.762, true], ["carbon-13", 6, 0.2515, false], ["nitrogen-15", 7, 0.1014, true], ["fluorine-19", 9, 0.941, false], ["silicon-29", 14, 0.1988, true], ["phosphorus-31", 15, 0.4052, false]] as const;
/** How thick a cloud is at its center, compared with hydrogen, if it is `wide` times as wide. Found by adding up its shells. */
const centerOf = (wide: number) => { const all = (w: number) => { let sum = 0; for (let i = 0; i < 3000; i++) { const q = ((i + 0.5) / 3000) * 15 * w; sum += q * q * Math.exp((-2 * q) / w) * ((15 * w) / 3000); } return sum; }; return all(1) / all(wide); };

const gapToWave: Idea = {
  id: "gap-to-wave", name: "From the gap to the wave",
  spot: "You have to turn an energy gap, a frequency and a wavelength into one another, or the question asks where the strength A itself comes from.",
  teach: [
    "Think of light as a walker who covers the same distance every second, 30,000 million centimeters. The frequency is the number of steps in that second. If there are 1,420 million steps, each one is 21 centimeters long. More steps in the same second have to be shorter steps, so when the frequency goes up, the wavelength goes down.",
    "The atom decides how fast the steps are. When it drops from the triplet to the singlet it gives away the whole gap 4A in one photon, and a photon with twice the energy has twice the frequency. So you go from A to the gap by multiplying by four, then divide by Planck's constant to get the frequency, and from there you get the wavelength.",
    "And where does A come from? From the two magnets, and from how much of the electron is right at the nucleus. If the nucleus is twice as strong a magnet, A doubles. If the cloud is half as wide, it's halved in all three directions, so the same electron is packed into an eighth of the volume. The cloud is then eight times as dense, and A is eight times as large.",
  ],
  see: {
    demo: { plot: "emwave" },
    guess: "A radio wave of 100 megahertz is 3 meters long. How long will it be if you double the frequency to 200 megahertz? And at 50? Guess both, then move the frequency slider.",
    saw: "At 200 megahertz it's 1.5 meters long, and at 50 megahertz it's 6 meters. Megahertz times meters is always 300, because light travels 300 million meters a second. So at 1,420 megahertz the wave is 300 / 1,420 = 0.21 meters long, and there are hydrogen's 21 centimeters.",
  },
  plan: [
    "Say what you have: A, the gap 4A, the frequency or the wavelength.",
    "To get from A to the gap, multiply by 4. To get from the gap to the frequency, divide by Planck's constant.",
    "To get from the frequency to the wavelength, use 30,000 ÷ MHz, which gives centimeters.",
    "If the atom is different, ask how A changes. It grows in step with each magnet, and it goes as 1 divided by the cube of the cloud's width.",
    "Check the direction: a larger gap means a higher frequency and a shorter wave.",
  ],
  say: {
    ask: "Why does an atom with a wider electron cloud send a longer wave?",
    points: ["What counts is how much of the electron is right at the nucleus", "In a wider cloud the electron is spread over more volume, so there's less of it at the center", "The two magnets then feel each other less, so the gap is smaller", "A smaller gap means a lower frequency and a longer wave"],
    model: "What counts is how much of the electron is right at the nucleus. If the cloud is wider, the same electron is spread over more volume, so there's less of it at the center. The two magnets feel each other less, and the gap between the triplet and the singlet gets smaller. The photon carries the whole gap, so with less energy it has a lower frequency. All waves travel at the speed of light, so if fewer of them leave each second, each one is longer.",
  },
  step: "The best-known number",
  before: { lesson: "waves-and-particles", what: "that a photon's energy is h times its frequency, and how frequency and wavelength go together" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [who, MHz] = r.pick(LINES), kind = r.pick(["wave", "wave", "frequency", "energy"] as const), cm = 30000 / MHz, shown = round(cm, 4), place = r.pick(["A receiver is tuned to", "A student looks up", "A measuring instrument picks out"]);
      if (kind === "energy") return {
        question: `${place} the line of ${who}, at ${num(MHz, 6)} megahertz. How large is the energy gap behind it, in millionths of an eV? (A photon of 1 megahertz carries 0.004136 millionths of an eV.)`,
        right: { value: 0.004136 * MHz, why: `The photon carries the whole gap: ${num(MHz, 6)} × 0.004136 = ${num(0.004136 * MHz)}.` },
        wrong: [
          { value: 0.001034 * MHz, why: "You divided by 4 and found A. But the photon carries the whole gap, which is 4A.", mistake: "gap-for-level", work: [`${num(0.004136 * MHz)} / 4 = ${num(0.001034 * MHz)}`] },
          { value: cm * 0.004136, why: "You used the wavelength. A long wave has little energy, so the energy can't grow with the wavelength.", mistake: "upside-down", work: [`30,000 / ${num(MHz, 6)} = ${num(cm)}`, `${num(cm)} × 0.004136 = ${num(cm * 0.004136)}`] },
          { value: 0.004136 / MHz, why: "You divided. But a photon with a higher frequency carries more energy, not less.", mistake: "upside-down", work: [`0.004136 / ${num(MHz, 6)} = ${num(0.004136 / MHz)}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "A photon's energy grows in step with its frequency." },
        solution: ["One photon carries the whole energy of the drop, which is the gap.", `Each megahertz means 0.004136 millionths of an eV, so it's ${num(MHz, 6)} × 0.004136 = ${num(0.004136 * MHz)}.`],
        sense: `Hydrogen's gap is 5.87. ${MHz > 1421 ? "This frequency is higher, so the gap has to be larger." : MHz < 1420 ? "This frequency is lower, so the gap has to be smaller." : "That's the number from the lesson."}`,
        proof: () => 123.984 / (LIGHT_CM / MHz),
      };
      const wave = kind === "wave", value = wave ? cm : 30000 / shown;
      return {
        question: wave ? `${place} the line of ${who}, at ${num(MHz, 6)} megahertz. What is the wavelength, in centimeters?` : `${place} the line of ${who}. The wave is ${num(shown, 4)} centimeters long. What is its frequency, in megahertz?`,
        right: { value, why: wave ? `30,000 ÷ ${num(MHz, 6)} = ${num(value)} cm.` : `30,000 ÷ ${num(shown, 4)} = ${num(value)} MHz.` },
        wrong: wave
          ? [
              { value: MHz / 30000, why: "The fraction is upside down. A high frequency has to give a short wave.", mistake: "upside-down", work: [`${num(MHz, 6)} / 30,000 = ${num(MHz / 30000)}`] },
              { value: 30 * MHz, why: "You multiplied. More waves in a second have to be shorter, so the frequency belongs on the bottom.", mistake: "upside-down", work: [`30 × ${num(MHz, 6)} = ${num(30 * MHz)}`] },
              { value: 300000 / MHz, why: "300,000 is the speed of light in kilometers per second. With megahertz and centimeters, the number is 30,000.", mistake: "unit-slip", work: [`300,000 / ${num(MHz, 6)} = ${num(300000 / MHz)}`] },
            ]
          : [
              { value: shown / 30000, why: "The fraction is upside down. A short wave has to give a high frequency.", mistake: "upside-down", work: [`${num(shown, 4)} / 30,000 = ${num(shown / 30000)}`] },
              { value: 30 * shown, why: "You multiplied. Longer waves have to come less often, so the wavelength belongs on the bottom.", mistake: "upside-down", work: [`30 × ${num(shown, 4)} = ${num(30 * shown)}`] },
              { value: 300000 / shown, why: "300,000 is the speed of light in kilometers per second. With megahertz and centimeters, the number is 30,000.", mistake: "unit-slip", work: [`300,000 / ${num(shown, 4)} = ${num(300000 / shown)}`] },
            ],
        typed: { unit: wave ? "cm" : "MHz", hint: wave ? "Light travels 30,000 million centimeters in a second. How many waves have to fit into that distance?" : "30,000 ÷ centimeters gives megahertz, just as 30,000 ÷ MHz gives centimeters." },
        solution: wave
          ? ["In one second light travels 30,000 million centimeters.", `In that second ${num(MHz, 6)} million waves leave, and they have to fit into that distance.`, `30,000 / ${num(MHz, 6)} = ${num(value)} cm for each wave.`]
          : ["In one second light travels 30,000 million centimeters.", `Each wave takes up ${num(shown, 4)} cm, so 30,000 / ${num(shown, 4)} = ${num(value)} million waves fit in.`, "A million waves per second is one megahertz."],
        sense: wave ? (cm > 21.2 ? "This is lower than hydrogen's 1,420 megahertz, so the wave has to be longer than 21 cm." : cm < 21 ? "This is higher than hydrogen's 1,420 megahertz, so the wave has to be shorter than 21 cm." : "This is the wave we used to map our galaxy.") : MHz > 10000 ? "Satellite dishes and car radar work at frequencies like this." : MHz > 1000 ? "Your phone and your microwave oven work at frequencies like this." : "Radio and television use frequencies like this.",
        proof: () => (wave ? LIGHT_CM / MHz : LIGHT_CM / shown),
      };
    }
    if (level === 2) {
      const [who, A] = r.pick([["Hydrogen", 1.469], ["Muonium", 4.614], ["Tritium", 1.568], ["Hydrogen in its second level", 0.1836], ["A phosphorus atom in silicon", 0.1215], ["A selenium ion in silicon", 1.72], ["Hydrogen frozen into solid argon", 1.485], ["A pair of electrons in two traps on a chip", r.pick([0.5, 0.8, 1.2, 2, 3, 5, 8, 12, 20])], ["A pair of electrons in two traps on a chip", r.pick([0.6, 0.9, 1.5, 2.5, 4, 6, 10, 15])]] as const);
      const kind = r.pick(["f", "wave", "A"] as const), f = (4 * A) / 0.004136, cm = 30000 / f, given = round(cm, 3), back = (30000 / given) * 0.001034;
      const about = "Its two half spins feel each other through H = A σ·σ", constant = "(A photon of 1 megahertz carries 0.004136 millionths of an eV.)";
      if (kind === "A") return {
        question: `${who} sends a wave of ${num(given)} centimeters when it drops from the triplet to the singlet. ${about}. How large is A, in millionths of an eV? ${constant}`,
        right: { value: back, why: `The frequency is ${num(30000 / given)} megahertz, so the gap is ${num(4 * back)}, and A is a quarter of that.` },
        wrong: [
          { value: 4 * back, why: "That's the gap, 4A, because the photon carries all of it. A is a quarter of that.", mistake: "gap-for-level", work: [`${num(30000 / given)} × 0.004136 = ${num(4 * back)}`] },
          { value: 2 * back, why: "That's 2A, the link between up-down and down-up. The gap is twice the link.", mistake: "gap-for-level", work: [`${num(4 * back)} / 2 = ${num(2 * back)}`] },
          { value: (4 * back) / 3, why: "You treated the lower level, 3A below zero, as if it were the whole gap. There's one more A above zero.", mistake: "gap-for-level", work: [`${num(4 * back)} / 3 = ${num((4 * back) / 3)}`] },
          { value: given * 0.001034, why: "You used the wavelength where the frequency belongs. A longer wave means a smaller gap.", mistake: "upside-down", work: [`${num(given)} × 0.004136 / 4 = ${num(given * 0.001034)}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "Find the frequency, then the energy of the photon. That's the gap, 4A." },
        solution: [`The frequency is 30,000 / ${num(given)} = ${num(30000 / given)} megahertz.`, `So the photon carries ${num(30000 / given)} × 0.004136 = ${num(4 * back)} millionths of an eV.`, "That's the whole gap, from A down to −3A, which is 4A.", `So A = ${num(4 * back)} / 4 = ${num(back)} millionths of an eV.`],
        sense: "For hydrogen, with 21.1 cm, A is 1.47. A shorter wave means a larger A.",
        proof: () => { const [up, down] = dotValues(); return 123.984 / given / (up - down); },
      };
      const wave = kind === "wave", value = wave ? cm : f, factor = (k: number) => (wave ? (4 / k) * cm : (k / 4) * f);
      return {
        question: `${who} can drop from the triplet to the singlet. ${about}, with A = ${num(A, 4)} millionths of an eV. ${wave ? "How long is the wave it sends, in centimeters?" : "What is the frequency of the wave it sends, in megahertz?"} ${constant}`,
        right: { value, why: `The gap is 4 × ${num(A, 4)} = ${num(4 * A)}, and ${num(4 * A)} / 0.004136 = ${num(f)} megahertz.${wave ? ` That makes the wave 30,000 / ${num(f)} = ${num(cm)} cm long.` : ""}` },
        wrong: [
          { value: factor(1), why: "A is only the height of the upper level above zero. The atom drops all the way down to −3A.", mistake: "gap-for-level", work: [`${num(A, 4)} / 0.004136 = ${num(f / 4)} MHz`, ...(wave ? [`30,000 / ${num(f / 4)} = ${num(factor(1))} cm`] : [])] },
          { value: factor(2), why: "2A is the link. The gap between the levels is twice that.", mistake: "gap-for-level", work: [`2 × ${num(A, 4)} / 0.004136 = ${num(f / 2)} MHz`, ...(wave ? [`30,000 / ${num(f / 2)} = ${num(factor(2))} cm`] : [])] },
          { value: factor(3), why: "3A only takes you from zero to the lower level. The drop starts one A above zero.", mistake: "one-part-only", work: [`3 × ${num(A, 4)} / 0.004136 = ${num((3 * f) / 4)} MHz`, ...(wave ? [`30,000 / ${num((3 * f) / 4)} = ${num(factor(3))} cm`] : [])] },
          ...(wave ? [{ value: f, why: "That's the frequency in megahertz. The question asks for the wavelength.", mistake: "stopped-early" }] : []),
        ],
        typed: { unit: wave ? "cm" : "MHz", hint: "How big is the drop from the triplet at A to the singlet at −3A? The photon carries all of it." },
        solution: [`From A down to −3A is 4A = 4 × ${num(A, 4)} = ${num(4 * A)} millionths of an eV.`, `The photon carries all of it, so its frequency is ${num(4 * A)} / 0.004136 = ${num(f)} megahertz.`, wave ? `The wavelength is 30,000 / ${num(f)} = ${num(cm)} cm.` : `That's ${num(f)} million waves every second.`],
        sense: `Compare that with hydrogen, where A = 1.47 gives 1,420 megahertz and 21 cm. ${A > 1.6 ? "Here A is larger, so the frequency is higher and the wave is shorter." : A < 1.4 ? "Here A is smaller, so the frequency is lower and the wave is longer." : "Here A is almost the same, and so is the wave."}`,
        proof: () => { const [up, down] = dotValues(), length = 123.984 / ((up - down) * A); return wave ? length : LIGHT_CM / length; },
      };
    }
    const kind = r.pick(["ion", "ion", "cage", "magnet", "size"] as const), wave = r.chance(0.35);
    if (kind === "magnet") {
      const [atom, Z, m, against] = r.pick(LONE_NUCLEI), long = round(30000 / (1420 * m * Z ** 3), 3), f = wave ? 30000 / long : round(1420 * m * Z ** 3, 4), times = f / 1420, value = times / Z ** 3;
      return {
        question: `An atom of ${atom} has lost all but one of its electrons. Its nucleus has spin one half and the charge ${Z}, so the cloud of the last electron is ${Z} times narrower than in hydrogen, in every direction. The line between triplet and singlet is ${wave ? `${num(long)} centimeters long` : `at ${num(f)} megahertz`}. How strong is the magnet of this nucleus compared with the proton's? (For hydrogen the line is at 1,420 megahertz, or 21.1 cm.)`,
        right: { value, why: `The frequency is ${num(times)} times hydrogen's. The narrower cloud accounts for ${Z}³ = ${num(Z ** 3)} of that, and the rest comes from the magnet: ${num(value)}.` },
        wrong: [
          { value: times, why: "You left out the cloud. It's denser at the nucleus here, and that explains a large part of the factor.", mistake: "one-part-only", work: [`${num(f)} / 1,420 = ${num(times)}`] },
          { value: times / Z, why: `The cloud is ${Z} times narrower in all three directions. That makes it ${num(Z ** 3)} times as dense, not ${Z} times.`, mistake: "grows-evenly", work: [`${num(times)} / ${Z} = ${num(times / Z)}`] },
          { value: times / Z ** 2, why: "The cloud is narrower in three directions, and you counted only two of them.", mistake: "grows-evenly", work: [`${num(times)} / ${Z * Z} = ${num(times / Z ** 2)}`] },
          { value: 1 / value, why: "The fraction is upside down. A stronger magnet means a higher frequency.", mistake: "upside-down", work: [`${num(Z ** 3)} / ${num(times)} = ${num(1 / value)}`] },
        ],
        typed: { unit: "× the proton's magnet", hint: "A depends on the magnet of the nucleus and on how dense the cloud is at the center. How much of the factor does the cloud explain?" },
        solution: [
          ...(wave ? [`First the frequency: 30,000 / ${num(long)} = ${num(f)} megahertz.`] : []),
          `The frequency goes with A. Here it's ${num(f)} / 1,420 = ${num(times)} times hydrogen's.`,
          "A = ⅔ μ₀ × (electron's magnet) × (nucleus's magnet) × (density of the cloud at the center). The electron's magnet hasn't changed.",
          `The cloud is ${Z} times narrower in each of the three directions, so it's ${Z} × ${Z} × ${Z} = ${num(Z ** 3)} times as dense.`,
          `The rest comes from the magnet: ${num(times)} / ${num(Z ** 3)} = ${num(value)} times the proton's.`,
        ],
        sense: against ? "The gap only tells you how strong the magnet is. This one points against its spin, unlike the proton's, so in this atom the singlet is actually the upper level." : "Small splittings like this one told us the magnets of many nuclei long before anyone could calculate them.",
        proof: () => times / centerOf(1 / Z),
      };
    }
    if (kind === "size") {
      const percent = r.pick([-14, -12, -10, -8, -6, 6, 8, 10, 12, 15]), long = round((30000 / 1420) * (1 + percent / 100) ** 3, 4), f = wave ? 30000 / long : round(1420 / (1 + percent / 100) ** 3, 4), room = 1420 / f, wide = Math.cbrt(room), narrow = percent < 0, value = 100 * Math.abs(wide - 1), way = narrow ? "narrower" : "wider";
      return {
        question: `A hydrogen atom is ${narrow ? "in a narrow cage inside a crystal" : "in a liquid that pulls a little on its electron"}. Its line between triplet and singlet is ${wave ? `${num(long, 4)} centimeters long instead of 21.13` : `at ${num(f, 4)} megahertz instead of 1,420`}. The electron's cloud has kept its shape. By what percentage is it ${way} than in a free atom, in every direction?`,
        right: { value, why: `The electron's cloud has ${num(room)} times the volume it has in a free atom. That's spread over three directions, so each one is ∛${num(room)} = ${num(wide)} times as wide.` },
        wrong: [
          { value: 100 * Math.abs(1 / room - 1), why: "That's how much the frequency has changed. The frequency goes as 1 divided by the cube of the width.", mistake: "grows-evenly", work: [`${num(f, 4)} / 1,420 = ${num(1 / room)}`, `${narrow ? `${num(1 / room, 4)} − 1` : `1 − ${num(1 / room, 4)}`} = ${num(Math.abs(1 / room - 1))}`] },
          { value: 100 * Math.abs(room - 1), why: "That's how much the volume has changed. The width is only one of its three directions.", mistake: "stopped-early", work: [`1,420 / ${num(f, 4)} = ${num(room, 4)}`, `${narrow ? `1 − ${num(room, 4)}` : `${num(room, 4)} − 1`} = ${num(Math.abs(room - 1))}`] },
          { value: (100 * Math.abs(1 / room - 1)) / 3, why: "You divided the change evenly among the three directions. For a tiny change that's nearly right, but the three factors multiply, so you need the cube root.", mistake: "grows-evenly", work: [`${num(100 * Math.abs(1 / room - 1))} / 3 = ${num((100 * Math.abs(1 / room - 1)) / 3)}`] },
        ],
        typed: { unit: "percent", hint: "The magnets haven't changed. By what factor did the cloud's density at the center change? From there, go to the volume and then to the width." },
        solution: [
          ...(wave ? [`First the frequency: 30,000 / ${num(long, 4)} = ${num(f, 4)} megahertz.`] : []),
          `Both magnets are the same as before, so only the cloud can have changed. It's ${num(f, 4)} / 1,420 = ${num(1 / room)} times as dense at the center.`,
          `So the same electron fills 1,420 / ${num(f, 4)} = ${num(room)} times the volume.`,
          `Volume is length times width times height, and each of the three has changed by the cube root: ∛${num(room)} = ${num(wide)}.`,
          `That's ${num(value)} percent ${way}.`,
        ],
        sense: `To check, ${num(wide)} × ${num(wide)} × ${num(wide)} = ${num(room)}. Even a small change in width moves the line a lot, so hydrogen is a good probe for the inside of a crystal or a liquid.`,
        proof: () => 100 * Math.abs(solve((w) => 1420 * centerOf(w) - f, 0.7, 1.4) - 1),
      };
    }
    let factor = 1, thick = 1, wide = 1, story = "", steps: string[] = [], plain = 1, twice = 1, name = "", cubeWords = "";
    const ask = "Where is its line between triplet and singlet";
    if (kind === "ion") {
      const [what, m, Z, short] = r.pick(ONE_ELECTRON), second = r.chance(0.3) && Z < 3;
      thick = Z ** 3 / (second ? 8 : 1); wide = 1 / Z; factor = m * thick; plain = (m * Z) / (second ? 2 : 1); twice = (m * Z * Z) / (second ? 4 : 1); name = short;
      story = `${what} ${num(m, 4)} times the magnet of the proton${Z > 1 ? ` and the charge ${Z}, so the electron's cloud is ${Z} times narrower than in hydrogen, in every direction` : ", and the electron's cloud is the same as in hydrogen"}.${second ? " The electron is in the second level, where the cloud is only an eighth as dense at the center as in the first." : ""}`;
      steps = [`The magnet of the nucleus brings a factor of ${num(m, 4)}.`, Z > 1 ? `The cloud is ${Z} times narrower in three directions, so the electron has ${Z ** 3} times less volume and is ${Z ** 3} times as dense.` : "The cloud is as wide as in hydrogen.", ...(second ? [`In the second level the density at the center is 8 times lower. Altogether the cloud brings a factor of ${num(thick)}.`] : [])];
      cubeWords = Z > 1 ? `The cloud is narrower in three directions, so the factor is ${Z} × ${Z} × ${Z}, not ${Z} once.` : "You made the cloud half as dense for the second level. At the center it's only an eighth as dense, as the question says.";
    } else {
      const percent = r.pick([-12, -10, -8, -6, -5, 5, 6, 8, 10, 15]);
      wide = 1 + percent / 100; thick = 1 / wide ** 3; factor = thick; plain = 1 / wide; twice = 1 / wide ** 2; name = "the squeezed atom";
      story = `A hydrogen atom is ${percent < 0 ? "in a narrow cage inside a crystal" : "in a liquid that pulls a little on its electron"}. The electron's cloud has kept its shape, but it's ${Math.abs(percent)} percent ${percent < 0 ? "narrower" : "wider"} than in a free atom, in every direction.`;
      if (percent > 0) name = "the stretched atom";
      steps = ["Both magnets are the same as before, so only the cloud matters.", `It's ${num(wide)} times as wide in all three directions, so it fills ${num(wide)}³ = ${num(wide ** 3)} times the volume and is 1 / ${num(wide ** 3)} = ${num(thick)} times as dense.`];
      cubeWords = "The cloud changes in all three directions, so you have to count the change three times.";
    }
    const f = 1420 * factor, of = (k: number) => (wave ? 30000 / (1420 * k) : 1420 * k), value = of(factor), unit = wave ? "cm" : "MHz", show = (k: number) => `${num(1420 * k)} MHz${wave ? `, or ${num(of(k))} cm` : ""}`;
    return {
      question: `${story} ${ask}, ${wave ? "as a wavelength in centimeters" : "in megahertz"}? (For hydrogen it's at 1,420 megahertz, or 21.1 cm.)`,
      right: { value, why: `The magnets and the density of the cloud at the center bring a factor of ${num(factor)}, so the line is at ${show(factor)}.` },
      wrong: [
        { value: of(plain), why: cubeWords, mistake: "grows-evenly", work: [`1,420 × ${num(plain)} = ${show(plain)}`] },
        { value: of(1 / factor), why: `The factor went in upside down. ${factor > 1 ? "The two magnets feel each other more here, so the frequency has to be higher." : "The two magnets feel each other less here, so the frequency has to be lower."}`, mistake: "upside-down", work: [`1,420 / ${num(factor)} = ${show(1 / factor)}`] },
        ...(kind === "ion" && Math.abs(factor / thick - 1) > 0.01 ? [{ value: of(thick), why: "You counted the cloud and left out the magnet of the nucleus. A grows with both.", mistake: "one-part-only", work: [`1,420 × ${num(thick)} = ${show(thick)}`] }] : []),
        ...(kind === "ion" ? [{ value: of(factor / thick), why: "You counted the magnet of the nucleus and left out the cloud. A grows with both.", mistake: "one-part-only", work: [`1,420 × ${num(factor / thick, 4)} = ${show(factor / thick)}`] }] : []),
        ...(wide === 1 ? [] : [{ value: of(twice), why: "The cloud changes in three directions, and you counted only two of them.", mistake: "grows-evenly", work: [`1,420 × ${num(twice)} = ${show(twice)}`] }]),
        ...(wave ? [{ value: 21.1 * factor, why: "You multiplied the wavelength by the factor. But a larger A means a higher frequency, and so a shorter wave.", mistake: "upside-down", work: [`21.1 × ${num(factor)} = ${num(21.1 * factor)} cm`] }] : []),
      ],
      typed: { unit, hint: "A grows with the magnet of the nucleus and with the density of the cloud right at the center. How does that density change with the width?" },
      solution: ["The frequency is 4A/h, and A goes with the two magnets and with the density of the cloud at the center.", ...steps, `So the frequency is 1,420 × ${num(factor)} = ${num(f)} megahertz${wave ? `, and the wave is 30,000 / ${num(f)} = ${num(value)} cm long` : ""}.`],
      sense: name === "the helium ion" && !wave ? "Radio telescopes really do pick up helium ions at 8,666 megahertz. For the second level the line was measured in a laboratory, at 1,083." : name === "the nitrogen ion" || name === "the helium ion" ? "The magnet of this nucleus points against its spin, unlike the proton's, so here the singlet is the upper level. The gap between the two is worked out the same way." : name === "muonium" && thick === 1 ? "The measured line of muonium is at 4,463 megahertz. A muon is lighter than a proton and moves a little itself, which makes the cloud slightly wider." : factor > 1 ? `The two magnets feel each other more, so ${name} has to send a higher frequency than hydrogen, and a shorter wave.` : `The two magnets feel each other less, so ${name} has to send a lower frequency than hydrogen, and a longer wave.`,
      proof: () => { const magnet = factor / thick, second = Math.abs(thick * wide ** 3 - 0.125) < 1e-9 ? 1 / 8 : 1, hertz = 1420 * magnet * second * centerOf(wide); return wave ? 30000 / hertz : hertz; },
    };
  },
};

/** Atoms in a field: the link 2A in millionths of an eV, and the fields in tesla at which it gets interesting. The nucleus is left out. */
const IN_FIELD = [["hydrogen", 2.94, 0.0507, [0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.08, 0.1, 0.15, 0.2]], ["muonium", 9.23, 0.159, [0.05, 0.08, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4]], ["tritium", 3.14, 0.0541, [0.02, 0.03, 0.05, 0.07, 0.1, 0.15]], ["phosphorus in silicon", 0.243, 0.0042, [0.001, 0.002, 0.003, 0.004, 0.005, 0.006, 0.008, 0.01]]] as const;
/** The levels of the mixed pair, found by putting E into both lines of the law. All in units of A. */
const mixedPair = (D: number, link = 2, middle = -1) => { const no = (E: number) => (middle + D - E) * (middle - D - E) - link * link, far = D + link + 1; return { upper: solve(no, middle, middle + far), lower: solve(no, middle - far, middle) }; };

const fieldLevels: Idea = {
  id: "field-levels", name: "The mixed pair in a field",
  spot: "You're given a field B or the number D = (μe + μp)B, and the question asks for the energy of a mixed level, for the gap between the two, or for what a mixed state is made of.",
  teach: [
    "Tie two ropes to a post. One pulls it north with a force of 2 and the other pulls it east with 1.5. The post doesn't feel 3.5. It feels the long side of the right triangle, 2.5. The link and the field pull on the pair in the same way, as if they were at right angles to each other.",
    "One rope is the link, which holds the two spins together, half up-down and half down-up. The other is the field, which tries to sort them, with one state above and the other below. Whichever is stronger decides what the state looks like, and the long side of the triangle tells you how far the levels are pushed from their middle.",
    "Don't forget where that middle is. Both states have −A on the diagonal, so the two levels are at −A plus the long side and −A minus the long side. Without a field the long side is 2A, and you're back at A and −3A.",
    "To see what a state is made of, put its energy into the equation for up-down. That gives you the ratio of the two amplitudes, and the square of it is the ratio of the chances.",
  ],
  see: {
    demo: { plot: "spinpair" },
    guess: "This is the upper state of the mixed pair in hydrogen. With no field it's half and half, and at 0.05 tesla the field and the link pull equally hard. How much of it is up-down there: 75 percent, 85, or all of it? Guess, then read it off. Then look at 0.1 and at 0.3 tesla.",
    saw: "At 0.05 tesla it's 85 percent, at 0.1 tesla 95 percent, and at 0.3 tesla 99 percent. The state gets sorted quickly at first and then more and more slowly, and it never becomes completely pure.",
  },
  plan: [
    "Write down the two numbers on the diagonal, −A + D for up-down and −A − D for down-up. The link is 2A.",
    "Find the long side of the triangle: √(4A² + D²).",
    "The upper level is −A plus the long side, and the lower level is −A minus it. The gap is twice the long side.",
    "For the chances: ratio = (E − up-down's diagonal number) / link. Square it, then divide by the sum of both parts.",
    "Check the case with no field: A and −3A, half and half.",
  ],
  say: {
    ask: "Why do the two mixed levels start out flat when you turn on the field, and only later rise and fall in step with it?",
    points: ["The link and the field work like the two short sides of a right triangle", "Adding a little of the second side hardly makes the long side longer", "Without a field the electron is half up and half down, so there's no magnet for the field to pull on", "In a strong field the state is sorted, and then its energy moves in step with the field"],
    model: "Without a field, the electron in each of the two states is half up and half down. On average there's no magnet, so a weak field has nothing to grab. It has to sort the state a little before it can push on it. You can see the same thing in the triangle. If one side is two and the other is tiny, the long side is still about two. Once the field side is much longer than the link, the long side is almost equal to it, and the level moves along with the field.",
  },
  step: "The mixed pair",
  before: { lesson: "more-two-states", what: "two linked states with different energies: the average plus or minus the long side of a triangle" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const D = r.pick([0.5, 0.8, 1, 1.2, 1.5, 1.8, 2, 2.1, 2.5, 3, 3.5, 3.75, 4, 4.8, 5, 6]), long = Math.hypot(2, D), kind = r.pick(["upper", "lower", "gap", "risen"] as const), atom = r.pick(["hydrogen", "muonium", "tritium"]);
      const value = { upper: long - 1, lower: -1 - long, gap: 2 * long, risen: long - 2 }[kind], text = inA;
      const ask = { upper: "What is the energy of the upper mixed level?", lower: "What is the energy of the lower mixed level?", gap: "How large is the gap between the two?", risen: "How far has the upper mixed level risen, compared with no field?" }[kind];
      const opt = (n: number, why: string, mistake: string, work?: string[]) => ({ text: text(n), value: n, why, mistake, ...(work && { work }) });
      const root = `√(2² + ${num(D)}²) = √${num(4 + D * D, 4)} = ${num(long)}`;
      return {
        question: `An atom of ${atom} is in a magnetic field, and D = (μe + μp)B is ${num(D)} in units of A. The mixed pair has the energies −A ± √(4A² + D²). ${ask}`,
        right: { text: text(value), value, why: { upper: `The long side is ${num(long)} and the middle of the pair is at −1, so the level is at ${num(value)}.`, lower: `The long side is ${num(long)} and the middle of the pair is at −1, so the level is at ${num(value)}.`, gap: `Each level is ${num(long)} away from the middle, one above it and one below. Together that's ${num(value)}.`, risen: `It's at −1 + ${num(long)} = ${num(long - 1)}. Without a field it was at 1, so it has risen by ${num(value)}.` }[kind] },
        wrong: {
          upper: [opt(1 + D, "You let the field push the level up by all of D. But the link and D are the short sides of a right triangle, so they don't just add up.", "plain-adding", [`−1 + 2 + ${num(D)} = ${num(1 + D)}`]), opt(long, "That's the long side, the distance from the middle of the pair. The middle is at −1.", "stopped-early", [root]), opt(-1 - long, "That's the lower level. For the upper one, use the plus sign.", "lost-sign"), opt(D - 1, "That's up-down's own number on the diagonal. The link pushes the level higher still.", "one-part-only", [`−1 + ${num(D)} = ${num(D - 1)}`]), opt(3 + D * D, "You left out the root. 4 + D² is the square of the long side.", "stopped-early", [`−1 + 4 + ${num(D * D)} = ${num(3 + D * D)}`])],
          lower: [opt(-3 - D, "You let the field push the level down by all of D. But the link and D are the short sides of a right triangle, so they don't just add up.", "plain-adding", [`−1 − 2 − ${num(D)} = ${num(-3 - D)}`]), opt(-long, "That's measured from the middle of the pair. The middle is at −1, so the level is one lower.", "stopped-early", [root, `the lower level: ${num(-long)}`]), opt(long - 1, "That's the upper level. For the lower one, use the minus sign.", "lost-sign"), opt(-1 - D, "That's down-up's own number on the diagonal. The link pushes the level lower still.", "one-part-only", [`−1 − ${num(D)} = ${num(-1 - D)}`])],
          gap: [opt(long, "That only takes you from the middle of the pair to one of its levels. The other is just as far away on the other side.", "gap-for-level", [root]), opt(4 + 2 * D, "You added the link and D directly, but they're the short sides of a right triangle.", "plain-adding", [`2 × (2 + ${num(D)}) = ${num(4 + 2 * D)}`]), opt(2 * D, "That's what the field does by itself. The link keeps the levels apart too.", "one-part-only"), opt(4, "That's the gap without a field. The field pushes the two farther apart.", "one-part-only")],
          risen: [opt(D, "You let the level rise by all of D. Up-up nearly does that, but a mixed level starts out flat, because of the triangle.", "plain-adding"), opt(long - 1, "That's where the level is now, measured from zero. Without a field it was already at 1.", "stopped-early", [`−1 + ${num(long)} = ${num(long - 1)}`]), opt(long, "That's the long side, the level's distance from the middle of the pair.", "stopped-early", [root]), opt(2 - long, "The size is right. But the field pushes the two levels apart, so the upper one goes up.", "lost-sign")],
        }[kind],
        solution: [`The link is 2 and D is ${num(D)}, and they're the short sides of a right triangle.`, `The long side is ${root}.`, { upper: `The middle of the pair is at −1, so the upper level is at −1 + ${num(long)} = ${num(value)}.`, lower: `The middle of the pair is at −1, so the lower level is at −1 − ${num(long)} = ${num(value)}.`, gap: `One level is ${num(long)} above the middle and the other ${num(long)} below it, so the gap is 2 × ${num(long)} = ${num(value)}.`, risen: `The upper level is now at −1 + ${num(long)} = ${num(long - 1)}. Without a field it was at −1 + 2 = 1, so it has risen by ${num(value)}.` }[kind]],
        sense: { upper: `Without a field it was at 1. The field pushes it up, but by less than D = ${num(D)}.`, lower: `Without a field it was at −3. The field pushes it down, but by less than D = ${num(D)}.`, gap: "Without a field the gap was 4, and a field can only make it larger.", risen: `That's less than D = ${num(D)}. ${D < 2 ? "In a weak field a mixed level hardly moves." : "The stronger the field gets, the better the level keeps up with D."}` }[kind],
        proof: () => { const { upper, lower } = mixedPair(D); return { upper, lower, gap: upper - lower, risen: upper - mixedPair(0).upper }[kind]; },
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const D = r.pick([0.4, 0.5, 0.8, 1, 1.2, 1.5, 1.8, 2, 2.4, 2.5, 3, 3.5, 4, 5]), long = Math.hypot(2, D), ratio = (long - D) / 2, more = 1 / (1 + ratio * ratio), askMore = r.chance(0.6), upper = r.chance(0.5);
        // In the upper state up-down has the larger share, in the lower state down-up.
        const big = upper ? "up-down" : "down-up", small = upper ? "down-up" : "up-down", value = 100 * (askMore ? more : 1 - more), E = upper ? long - 1 : -1 - long, own = upper ? D - 1 : -1 - D;
        return {
          question: `A hydrogen atom is in a magnetic field where D is ${num(D)} in units of A. The link of the mixed pair is 2. How much ${askMore ? big : small} is there in the ${upper ? "upper" : "lower"} mixed state, in percent?`,
          right: { value, why: `The level is at ${num(E)}, and ${big} has ${num(own)} on the diagonal. So the amplitudes are in the ratio 1 to ${num(ratio)}, apart from the sign, and the chances are 1 to ${num(ratio * ratio)}.` },
          wrong: [
            { value: 100 * (askMore ? 1 - more : more), why: `That's how much ${askMore ? small : big} there is. The ${upper ? "upper level has more of the state with the higher" : "lower level has more of the state with the lower"} energy.`, mistake: "lost-sign" },
            { value: 100 * (askMore ? 1 / (1 + ratio) : ratio / (1 + ratio)), why: "You divided it up by the amplitudes. The chances go with their squares.", mistake: "not-squared", work: [`${askMore ? 1 : num(ratio)} / (1 + ${num(ratio)}) = ${num(askMore ? 1 / (1 + ratio) : ratio / (1 + ratio))}`] },
            { value: 50, why: "Half and half is right without a field, but the field sorts the two.", mistake: "one-part-only" },
            { value: 100 * (askMore ? D / (D + 2) : 2 / (D + 2)), why: "You divided it up by the strengths of the field and the link. What you need is the ratio of the amplitudes, squared.", mistake: "plain-adding", work: [`${askMore ? num(D) : 2} / (${num(D)} + 2) = ${num(askMore ? D / (D + 2) : 2 / (D + 2))}`] },
          ],
          typed: { unit: "%", hint: "Start with the energy of the level. Then find the ratio of the amplitudes, (E − H₁₁) / H₁₂, and square it." },
          solution: [
            `The long side is √(2² + ${num(D)}²) = ${num(long)}, so the ${upper ? "upper" : "lower"} level is at −1 ${upper ? "+" : "−"} ${num(long)} = ${num(E)}.`,
            `On the diagonal, ${big} has −1 ${upper ? "+" : "−"} ${num(D)} = ${num(own)}.`,
            `Compared with the amplitude of ${big}, that of ${small} is (${num(E)} − ${own < 0 ? `(${num(own)})` : num(own)}) / 2 = ${num((E - own) / 2)}.`,
            `Chances are squares, so there's 1 part of ${big} and ${num(ratio * ratio)} parts of ${small}. Together that's ${num(1 + ratio * ratio)}.`,
            `So ${askMore ? big : small} gets ${num(askMore ? 1 : ratio * ratio)} / ${num(1 + ratio * ratio)} = ${num(value / 100)}, which is ${num(value)}%.`,
          ],
          sense: D < 1 ? "The field is still weak compared with the link, so the state hasn't moved far from half and half." : D <= 2.5 ? "The field and the link are about equally strong here, so the state is partly sorted, but not completely." : "The field is stronger than the link, so the state is nearly pure.",
          // Another way: let the table act again and again. What is left in the end is the level farthest from a well chosen zero.
          proof: () => { let [a, b] = [1, 0.3]; const shift = upper ? 20 : -20; for (let i = 0; i < 3000; i++) { const x = (-1 + D + shift) * a + 2 * b, y = 2 * a + (-1 - D + shift) * b, size = Math.hypot(x, y); [a, b] = [x / size, y / size]; } const upDown = 100 * a * a; return askMore === upper ? upDown : 100 - upDown; },
        };
      }
      const [atom, link, , fields] = r.pick(IN_FIELD), B = r.pick(fields), D = 57.9 * B, long = Math.hypot(link, D), value = 2 * long, weak = D < link;
      return {
        question: `An atom of ${atom} is in a field of ${num(B)} tesla. In one tesla μe B is 57.9 millionths of an eV, and the magnet of the nucleus hardly matters. The link 2A between up-down and down-up is ${num(link)} millionths of an eV. How large is the gap between the two mixed levels, in millionths of an eV?`,
        right: { value, why: `The field gives D = 57.9 × ${num(B)} = ${num(D)}, so the long side is ${num(long)}, and the gap is twice that.` },
        wrong: [
          { value: long, why: "That only takes you from the middle of the pair to one level. The other is just as far away on the other side.", mistake: "gap-for-level", work: [`√(${num(link)}² + ${num(D)}²) = ${num(long)}`] },
          { value: 2 * (link + D), why: "You added the link and D directly, but they're the short sides of a right triangle.", mistake: "plain-adding", work: [`2 × (${num(link)} + ${num(D)}) = ${num(2 * (link + D))}`] },
          { value: 2 * D, why: "That's the field alone. The link pushes the two levels apart too.", mistake: "one-part-only", work: [`2 × ${num(D)} = ${num(2 * D)}`] },
          { value: 2 * link, why: "That's the gap without any field.", mistake: "one-part-only", work: [`4A = 2 × ${num(link)} = ${num(2 * link)}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "First find D in this field. The link and D are the short sides of a right triangle, and the gap goes all the way from the lower level to the upper one." },
        solution: [`D = μe B = 57.9 × ${num(B)} = ${num(D)} millionths of an eV.`, `The link is ${num(link)}, so the long side is √(${num(link)}² + ${num(D)}²) = ${num(long)}.`, `One level is that far above the middle of the pair and the other that far below, so the gap is 2 × ${num(long)} = ${num(value)} millionths of an eV.`],
        sense: weak ? `Without a field the gap is ${num(2 * link)}. This field is weaker than the link, so the gap has only grown a little.` : D < 2 * link ? `Without a field the gap is ${num(2 * link)}. This field is a little stronger than the link, and together they push the levels far apart.` : `Without a field the gap is ${num(2 * link)}. This field is much stronger than the link, so the gap is already close to 2D = ${num(2 * D)}.`,
        proof: () => { const { upper, lower } = mixedPair(D, link, -link / 2); return upper - lower; },
      };
    }
    const kind = r.pick(["share", "times", "meet"] as const);
    if (kind === "meet") {
      const A = r.pick([1.2, 1.5, 2, 2.4, 3, 3.6, 4.5]), mp = r.pick([0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), value = A / mp;
      if (value < 6 || value > 45) return null;
      return {
        question: `An atom like hydrogen has A = ${num(A)} millionths of an eV. In one tesla the electron's magnet brings 57.9 millionths of an eV, and that of the nucleus ${num(mp)}. In a weak field up-up is above the upper mixed level, but in a very strong field it's the other way around. At about what field do the two levels meet, in tesla? (In a strong field you can replace the root √(4A² + D²) with D.)`,
        right: { value, why: `Up-up is at A + (μe − μp)B and the mixed level at −A + (μe + μp)B. They're equal when 2A = 2μp B, which is at ${num(A)} / ${num(mp)} = ${num(value)} tesla.` },
        wrong: [
          { value: 2 * value, why: "The nucleus brings energy in both states, −μp B in up-up and +μp B in the mixed one. So the two levels approach each other twice as fast as you counted.", mistake: "one-part-only", work: [`2 × ${num(A)} / ${num(mp)} = ${num(2 * value)}`] },
          { value: (2 * A) / 57.9, why: "That's where the field and the link pull equally hard. But the electron is up in both states, so its part is the same and cancels. It's the nucleus that closes the gap.", mistake: "one-part-only", work: [`2 × ${num(A)} / 57.9 = ${num((2 * A) / 57.9)}`] },
          { value: value / 2, why: "Up-up starts from +A and the mixed level from −A, so there's 2A between them, not just A.", mistake: "gap-for-level", work: [`${num(A)} = 2 × ${num(mp)} × B`, `B = ${num(value / 2)}`] },
          { value: mp / A, why: "The fraction is upside down. A weaker nucleus needs a stronger field, not a weaker one.", mistake: "upside-down", work: [`${num(mp)} / ${num(A)} = ${num(mp / A)}`] },
        ],
        typed: { unit: "tesla", hint: "Write down both energies for a strong field. Which part do they share, and where do they differ?" },
        solution: [`Up-up has E = A + μe B − μp B, a straight line in any field.`, "In a strong field the mixed level has E = −A + D = −A + μe B + μp B.", "The electron is up in both, so the part μe B is the same and cancels.", "What's left is A − μp B = −A + μp B, so 2A = 2μp B, and B = A / μp.", `B = ${num(A)} / ${num(mp)} = ${num(value)} tesla.`],
        sense: "For real hydrogen it's 1.47 / 0.088, or about 17 tesla. That takes a strong magnet, but laboratories have them. The electron plays no part in this, even though its magnet is hundreds of times stronger.",
        proof: () => solve((B) => mixedPair((57.9 + mp) * B, 2 * A, -A).upper - A - (57.9 - mp) * B, value * 0.4, value * 2.5),
      };
    }
    const [atom, , even] = r.pick(IN_FIELD), small = even < 0.01, scale = small ? 1000 : 1, unit = small ? "thousandths of a tesla" : "tesla", equal = even * scale;
    if (kind === "times") {
      const k = r.pick([1.1, 1.25, 1.5, 2, 2.5, 3, 4, 5]), root = Math.sqrt(k * k - 1), value = equal * root;
      return {
        question: `In an atom of ${atom}, the field and the link pull equally hard at ${num(equal)} ${unit}, which means that D is as large as the link 2A there. At what field is the gap between the two mixed levels ${num(k)} times as large as without a field?`,
        right: { value, why: `The long side has to be ${num(k)} times the link. So D is √(${num(k)}² − 1) = ${num(root)} times the link, and the field is ${num(root)} × ${num(equal)}.` },
        wrong: [
          { value: equal * (k - 1), why: "You added the link and D directly, but they're the short sides of a right triangle.", mistake: "plain-adding", work: [`1 + ${num(k - 1)} = ${num(k)}`, `${num(k - 1)} × ${num(equal)} = ${num(equal * (k - 1))}`] },
          { value: equal * k, why: "You let the gap grow in step with the field. But there's a gap even without a field, and at first it hardly grows.", mistake: "grows-evenly", work: [`${num(k)} × ${num(equal)} = ${num(equal * k)}`] },
          { value: equal * (k * k - 1), why: "You left out the root. That number is the square of the side you're looking for.", mistake: "stopped-early", work: [`${num(k)}² − 1 = ${num(k * k - 1)}`, `${num(k * k - 1)} × ${num(equal)} = ${num(equal * (k * k - 1))}`] },
          { value: equal * Math.sqrt(k * k + 1), why: "You're given the long side here and need a short one, so you have to subtract the squares.", mistake: "lost-sign", work: [`√(${num(k)}² + 1) = ${num(Math.sqrt(k * k + 1))}`, `${num(Math.sqrt(k * k + 1))} × ${num(equal)} = ${num(equal * Math.sqrt(k * k + 1))}`] },
        ],
        typed: { unit, hint: "Measure everything in links. One short side is 1, and the long side has to be the given number. How long is the other short side?" },
        solution: ["The gap is twice the long side of a triangle whose short sides are the link and D.", `Measure in links. Without a field the long side is 1, and now it has to be ${num(k)}.`, `By Pythagoras D² = ${num(k)}² − 1² = ${num(k * k - 1)}, so D = ${num(root)} links.`, `D is 1 link at ${num(equal)} ${unit}, and it grows in step with the field. So the field is ${num(root)} × ${num(equal)} = ${num(value)} ${unit}.`],
        sense: k < 1.4 ? "The gap has hardly grown, even though the field is no longer small. A mixed pair starts out flat." : k < 2.1 ? "This is more than the field where both pull equally hard, because there the gap is 1.41 times as large." : `This field is much stronger than the link, so the gap grows nearly in step with it, and the answer is close to ${num(k)} × ${num(equal)}.`,
        proof: () => solve((B) => { const { upper, lower } = mixedPair((2 * B) / equal); return (upper - lower) / 4 - k; }, 0, equal * k * 2),
      };
    }
    const percent = r.pick([60, 65, 70, 75, 80, 85, 90, 95, 98]), ratio = Math.sqrt((100 - percent) / percent), D = 1 / ratio - ratio, value = (equal * D) / 2, x = percent / 100;
    return {
      question: `In an atom of ${atom}, the field and the link pull equally hard at ${num(equal)} ${unit}, which means that D is as large as the link 2A there. At what field is the upper mixed state ${percent} percent up-down and ${100 - percent} percent down-up?`,
      right: { value, why: `The amplitudes are in the ratio 1 to ${num(ratio)}. That takes D = ${num(D)} A, which is ${num(D / 2)} times the link.` },
      wrong: [
        { value: (equal * (x / (1 - x) - (1 - x) / x)) / 2, why: "You used the chances where the amplitudes belong. Take the root of the ratio first.", mistake: "not-squared", work: [`${num((1 - x) / x)} instead of √${num((1 - x) / x)}`, `(1 / ${num((1 - x) / x)} − ${num((1 - x) / x)}) / 2 = ${num((x / (1 - x) - (1 - x) / x) / 2)} links`, `${num((x / (1 - x) - (1 - x) / x) / 2)} × ${num(equal)} = ${num((equal * (x / (1 - x) - (1 - x) / x)) / 2)}`] },
        { value: equal * D, why: `This D is in units of A, and the link is 2A. So D is ${num(D / 2)} times the link, not ${num(D)} times.`, mistake: "gap-for-level", work: [`${num(D)} × ${num(equal)} = ${num(equal * D)}`] },
        { value: equal * x, why: "The percentages don't grow in step with the field. They start at half and half and get closer and closer to 100 percent, more and more slowly.", mistake: "grows-evenly", work: [`${num(x)} × ${num(equal)} = ${num(equal * x)}`] },
        { value: equal * (2 * x - 1), why: "It's true that up-down goes from 50 to 100 percent. But it doesn't go evenly, and it isn't finished when the field and the link are equal.", mistake: "grows-evenly", work: [`(${percent} − 50) / 50 = ${num(2 * x - 1)}`, `${num(2 * x - 1)} × ${num(equal)} = ${num(equal * (2 * x - 1))}`] },
      ],
      typed: { unit, hint: "Work backward. A root takes you from the chances to the amplitudes, and from their ratio the two equations of the pair give you D." },
      solution: [
        `The chances are ${percent} to ${100 - percent}, so the amplitudes are 1 to √(${100 - percent}/${percent}) = ${num(ratio)}.`,
        `The equation for up-down says E − (−A + D) = 2A × ${num(ratio)}, and the one for down-up says E − (−A − D) = 2A / ${num(ratio)}.`,
        `Subtract the first from the second: 2D = 2A × (${num(1 / ratio)} − ${num(ratio)}), so D = ${num(D)} A. That's ${num(D / 2)} times the link 2A.`,
        `D grows in step with the field, and it equals the link at ${num(equal)} ${unit}. So the field is ${num(D / 2)} × ${num(equal)} = ${num(value)} ${unit}.`,
      ],
      sense: "When the field and the link pull equally hard, the state is 85 to 15. " + (percent < 85 ? "This one is less sorted, so the field has to be weaker than that." : percent === 85 ? "That's exactly what you have here." : "This one is sorted further, so the field has to be stronger than that."),
      proof: () => solve((B) => { const D1 = (2 * B) / equal, up = mixedPair(D1).upper, a2 = (up - (-1 + D1)) / 2; return 1 / (1 + a2 * a2) - x; }, 0, equal * 20),
    };
  },
};

const weakField: Idea = {
  id: "weak-or-strong", name: "Four states in a weak and a strong field", concept: true,
  spot: "There's no long calculation. The question asks which state moves, which way and how fast, which gap responds to a wave, or whether the two spins act as one thing or as two.",
  teach: [
    "Imagine four small boats, each with a sail. The wind is the field, and the sail is the electron's magnet. Up-up has its sail set one way, and the wind drives it upward. Down-down has it set the other way, and it gets driven downward. The sum and the difference each have half a sail one way and half the other, so in a light wind the two halves cancel and those boats stay put.",
    "The proton is hardly a sail at all, because its magnet is 658 times weaker. So always start by asking which way the electron points. That tells you almost everything.",
    "When the wind picks up, it begins to turn the half sails. The sum becomes more electron up, and the difference more electron down. Only then do they move, and the more they're turned, the more wind they catch. That's why they move with the square of the field at first: ten times the field gives a hundred times the shift.",
    "In a storm each sail is set the way the wind wants it. Now there are two pairs, one with the electron up and one with the electron down, and what the nucleus does only makes a small difference inside each pair.",
  ],
  see: {
    demo: { plot: "zeeman" },
    guess: "Look at the four levels near zero field. Which two leave right away, straight up and straight down? And what will the gap of the mixed pair do between 0 and 0.05 tesla: hardly change, grow by 40 percent, or double? It starts at 1,420 megahertz.",
    saw: "Up-up and down-down leave right away, while the mixed levels start out flat. At 0.05 tesla their gap is 1,995 megahertz, 40 percent more. At 0.1 tesla it's 3,141, and from there on it grows almost in step with the field.",
  },
  plan: [
    "Name the state and ask which way its electron points: up, down, or half and half.",
    "In a field, up costs energy and down saves it. Half and half does nothing at first.",
    "Is the field weak or strong? The switch happens where μe B is as large as the link, which is 0.05 tesla for hydrogen.",
    "For a wave, ask whether changing a single spin can take you from one state to the other.",
  ],
  say: {
    ask: "Why does a weak field move up-up right away, but leave the sum of up-down and down-up almost where it was?",
    points: ["The field pulls mainly on the electron's magnet", "In up-up the electron has a definite direction", "In the sum the electron is half up and half down, so on average it has no magnet along the field", "The sum only moves once the field has begun to sort it, and that goes with the square of the field"],
    model: "The field pulls almost only on the electron. In up-up the electron points up, and that costs energy right away, more and more as the field grows. In the sum the electron is up in one half and down in the other. One half would rise and the other would sink, so on average nothing happens. The field has to change the mixture a little first, and that's why the sum only moves with the square of the field.",
  },
  step: "What the field adds",
  before: { lesson: "maser", what: "the levels of ammonia in an electric field, which start out flat and end up straight" },
  make: fromCases({
    1: [
      (r) => {
        const [state, right, why, turn] = r.pick([
          ["up-up", "Up, in step with the field", "The electron is up, and its magnet points against its spin. So the magnet points against the field, and that costs energy.", "The electron is up"],
          ["down-down", "Down, in step with the field", "The electron is down, so its magnet points along the field, and that saves energy.", "The electron is down"],
          ["the sum of up-down and down-up", "It hardly moves at first", "In this state the electron is half up and half down, so on average it has no magnet along the field.", "The electron is half up and half down"],
          ["the difference of up-down and down-up", "It hardly moves at first", "In this state the electron is half up and half down, so on average it has no magnet along the field.", "The electron is half up and half down"],
        ] as const), half = state.length > 12;
        const others = (["Up, in step with the field", "Down, in step with the field", "It hardly moves at first"] as const).filter((t) => t !== right);
        return {
          question: `A hydrogen atom is in ${half ? "" : "the state "}${state}. You slowly turn on a weak magnetic field that points up. What does the energy of the state do?`,
          right: [right, why],
          wrong: others.map((t): [string, string, string] => [t, half ? "For that it would need a magnet along the field. But the electron is up in one half of the mixture and down in the other." : t.startsWith("It") ? "That's true for the sum and the difference. Here the electron has a definite direction, so the field can pull on it right away." : "The size is right, but the direction isn't. The electron's magnet points against its spin, because its charge is negative.", half || t.startsWith("It") ? "treats-alike" : "lost-sign"]),
          solution: ["The proton's magnet is 658 times weaker, so ask about the electron first.", `${turn} in this state.`, half ? "The half with the electron up would rise and the other half would sink, so on average nothing happens at first." : "The electron's magnet points against its spin. A magnet that points against the field costs energy, and one that points along it saves energy.", `So: ${right.charAt(0).toLowerCase()}${right.slice(1)}.`],
          sense: "In the graph of the four levels, two lines leave the start at a slant and two leave it flat.",
          because: half ? "Turn the whole atom upside down, and you get the same state back, except perhaps for an overall sign. So it can't matter whether the field points up or down, but a shift in step with the field would change direction with it." : "If you turned the field around, the level would have to move the other way. For a state with a definite direction, that's just what the energy μe B does.",
        };
      },
      (r) => {
        const times = r.pick([2, 3, 4, 5, 10]), mixed = r.chance(0.5), state = mixed ? "the sum of up-down and down-up" : r.pick(["up-up", "down-down"]);
        return {
          question: `In a very weak field the energy of ${state} is shifted a little. Then the field is made ${times} times as strong, which is still very weak. What happens to the shift?`,
          right: [`It gets ${mixed ? times * times : times} times as large`, mixed ? `This state has no magnet on average. The field has to make one first and then pull on it, so the field counts twice: ${times} × ${times}.` : `This state has a magnet of a fixed size, so its energy grows in step with the field.`],
          wrong: mixed
            ? [[`It gets ${times} times as large`, "That's how up-up moves, because its magnet has a fixed size. The sum starts out flat.", "grows-evenly"], ["It stays as it is", "The shift is small at first, but it isn't zero. The field sorts the two halves a little.", "treats-alike"]]
            : [[`It gets ${times * times} times as large`, "That's how the sum moves. Here the electron has a definite direction from the start.", "treats-alike"], ["It stays as it is", "The energy of a magnet in a field grows with the field.", "one-part-only"]],
          solution: ["Ask whether the state has a magnet along the field before you turn the field on.", mixed ? "In the sum the electron is half up and half down, so there isn't one." : "Here the electron has a definite direction, so there is one, and its size is fixed.", mixed ? "The field first has to shift the mixture a little toward electron up. That makes a small magnet, which grows with the field." : "Its energy is this magnet times the field.", mixed ? `The energy is magnet times field, and both grow ${times} times, so it's ${times * times} times as large.` : `So ${times} times the field gives ${times} times the shift.`],
          sense: mixed ? "Try it in √(4A² + D²). For a small D the root grows by D²/(4A), and there's the square." : "In the graph, this level is a straight line from the start.",
          because: mixed ? "If you turn the field around, this state must shift by the same amount, because it looks the same upside down. A square doesn't notice a change of sign." : "If you turn the field around, the shift has to turn around too. A square couldn't do that.",
        };
      },
      {
        question: "Without a field, an instrument that sorts atoms by energy finds hydrogen at two energies. What does it find in a weak field?",
        right: ["Four energies, three of them close together", "Up-up, the sum and down-down now differ a little, while the singlet is still far below them."],
        wrong: [["Two energies, both a little higher than before", "The field doesn't treat all states alike. Up-up rises and down-down sinks.", "treats-alike"], ["Two energies, farther apart than before", "The triplet doesn't stay together. As soon as one direction is special, its three states differ.", "treats-alike"]],
        solution: ["Without a field there are three states at A and one at −3A.", "In the field up-up goes up and down-down goes down, while the sum stays almost where it was.", "So the upper energy splits into three, and the lower one stays single."],
        sense: "This is how you find out how many states are hidden in a level. A field pulls them apart, and then you can count them.",
        because: "The three upper states have different magnets: one points against the field, one along it, and one state has none at first. So no two of them can keep the same energy.",
      },
      (r) => {
        const B = r.pick([1, 2, 3, 5]);
        return {
          question: `In a strong field of ${B} tesla the four levels of hydrogen form two pairs, one far above the other. What do the two states in a pair have in common?`,
          right: ["The direction of the electron", "Nearly all of the magnetism belongs to the electron. The upper pair has it up, the lower pair down."],
          wrong: [["The direction of the proton", "The proton's magnet is 658 times weaker, so it only makes a small difference inside a pair.", "one-part-only"], ["In one pair the spins are the same, in the other they're opposite", "That's roughly how the states are sorted without a field. In a strong field the two spins hardly respond to each other.", "treats-alike"]],
          solution: [`The field and the link pull equally hard at 0.05 tesla. ${B} tesla is ${B * 20} times that, so the link hardly matters.`, "So each spin has its own energy in the field.", "For the electron that energy is 658 times as large as for the proton, so the electron decides whether a level is high or low."],
          sense: "The small gap inside each pair comes mostly from A, because the proton still feels which way the electron points.",
          because: `At ${B} tesla the electron brings ${num(57.9 * B)} millionths of an eV up or down, while the link and the proton bring only a few.`,
        };
      },
      {
        question: "In a field that points up, why does electron up cost energy while proton up saves it?",
        right: ["The electron's magnet points against its spin, and the proton's along its spin", "That's because the electron's charge is negative. A magnet has the least energy when it points along the field."],
        wrong: [["The electron's magnet points up when its spin is up, and up is against the field", "The field points up as well, so a magnet pointing up would have the least energy. When the electron's spin is up, its magnet actually points down.", "lost-sign"], ["The two attract each other, so they have to point opposite ways", "That's about the link between the two. Here each one responds to the field by itself.", "opposite-is-lowest"]],
        solution: ["A magnet has the least energy when it points along the field and the most when it points against it.", "A spinning positive charge makes a magnet along its spin. So for proton up the magnet points up, along the field.", "For the negative electron the magnet points the other way. So for electron up it points down, against the field."],
        sense: "You can see it in the two signs: +μe B for electron up, −μp B for proton up.",
        because: "A positron has the same mass and spin as an electron but the opposite charge. For a positron up saves energy, just as it does for the proton.",
      },
    ],
    2: [
      (r) => {
        const B = r.pick([0.001, 0.002, 0.003, 0.004]), f = 14000 * B;
        return {
          question: `In a field of ${B} tesla, a free electron flips when it's hit by a wave of ${num(2 * f)} megahertz. But neighbors in hydrogen's triplet respond at ${num(f)} megahertz. Why only half?`,
          right: ["From the sum to up-up, the electron only goes from half up to fully up, so the energy changes by μe B, not 2μe B", "A free electron goes all the way from down to up. In the sum it's already halfway there, so to speak."],
          wrong: [["The proton's magnet works against the electron's magnet and takes away half of the energy that a free electron would need", "The proton's magnet is 658 times weaker, so it can't change the number by even one percent.", "one-part-only"], ["In hydrogen the energy is measured from zero, and for a free electron it's measured from the lower of its two levels", "A photon always pays for the whole step between two levels, no matter where you put zero. In hydrogen the step itself is smaller.", "gap-for-level"]],
          solution: ["A free electron has two levels, at −μe B and +μe B. The gap is 2μe B.", "In the triplet, up-up has gone up by nearly μe B, because its electron is up.", "The sum hasn't moved, because its electron is half up and half down.", "So the gap between these neighbors is μe B, which is half as much."],
          sense: "It's 14,000 megahertz for each tesla. In a field this small, that's in the range of ordinary radio.",
          because: "The triplet turns as a single thing with spin one. It has the magnet of one electron but twice the spin, so it turns half as fast.",
        };
      },
      (r) => {
        const [from, to, across] = r.pick([["up-up", "the sum of up-down and down-up", true], ["down-down", "the difference of up-down and down-up", true], ["the sum of up-down and down-up", "the difference", false], ["up-up", "the difference of up-down and down-up", true], ["down-down", "the sum of up-down and down-up", true]] as const);
        return {
          question: `A steady weak field points up. You want to use a radio wave to take hydrogen from ${from} to ${to}, and its frequency fits the gap. Along what line does the wave's magnetic field have to swing?`,
          right: [across ? "Across the steady field" : "Along the steady field", across ? "One spin has to flip, and a field across does that, like σx." : "No spin has to flip. Only the sign on down has to change, and a field along does that, like σz."],
          wrong: [[across ? "Along the steady field" : "Across the steady field", across ? "A field along the line of the spins doesn't flip either of them. It only changes a sign, as σz does." : "A field across flips one spin. From up-down that leads to up-up or down-down, not to the difference.", "mixed-tables"], ["It doesn't matter, as long as the frequency fits", "The photon has to fit, but that isn't enough. The wave also has to link the two states.", "one-part-only"]],
          solution: [`Compare ${from} with ${to}.`, across ? "In the first the spins point the same way and in the second they're opposite, so one of them has to flip." : "Both are made of up-down and down-up, and only the sign between them is different.", across ? "A field that swings across acts the way σx does and flips a spin." : "A field that swings along acts on the electron the way σz does, with plus on up and minus on down. That changes the sign between the two parts.", `So the wave has to swing ${across ? "across" : "along"}.`],
          sense: "Experimenters make use of this. They turn the coil that makes the wave and see which lines disappear.",
          because: across ? "Count the ups. Their number has to change by one, and a field along the line can't change it." : "Count the ups. There's one before and one after, and a field across always changes that number.",
        };
      },
      (r) => {
        const [B, strong] = r.pick([[0.001, false], [0.003, false], [0.005, false], [0.5, true], [1, true], [5, true]] as const);
        return {
          question: `Hydrogen atoms are in a field of ${B} tesla. Which picture fits them better?`,
          right: strong ? ["Two spins, each responding only to the field", "The field pulls much harder here than the link that holds the two spins together."] : ["One thing with spin one or spin zero", "The link between the two spins is much stronger here than the pull of the field."],
          wrong: [[strong ? "One thing with spin one or spin zero" : "Two spins, each responding only to the field", strong ? "That's right in a weak field. For hydrogen the switch happens around 0.05 tesla." : "That's right in a strong field. For hydrogen the switch happens around 0.05 tesla.", "treats-alike"], ["Two spins that always point opposite ways", "Only some of the states have opposite spins. Up-up and down-down exist in every field.", "opposite-is-lowest"]],
          solution: ["Compare two energies: μe B, the pull of the field, and 2A, the link.", "They're equal at 0.05 tesla.", `${B} tesla is ${strong ? `${num(B / 0.05)} times that` : `only ${num(B / 0.05)} times that`}, so the ${strong ? "field" : "link"} wins.`],
          sense: strong ? "In the graph the levels run straight here, in two pairs." : "A small fridge magnet has about 0.005 tesla. Even right next to one, the two spins hold together.",
          because: strong ? "The upper mixed state is at least 99 percent up-down here, so checking one spin by itself gives a clear answer." : "The upper mixed state is still nearly half up-down and half down-up here, so neither spin has a direction of its own.",
        };
      },
      {
        question: "The 21 centimeter line comes from a cloud with a weak field in it. Instead of one line you find two, close together. Which two drops make them?",
        right: ["From up-up to the singlet, and from down-down to the singlet", "Up-up has gone up a little and down-down has gone down a little, so one sends a slightly higher frequency and the other a slightly lower one."],
        wrong: [["From the triplet to the singlet, and back from the singlet to the triplet", "An atom going up takes in a wave instead of sending one, and both frequencies would be the same.", "lost-sign"], ["From up-up to the singlet, and from the sum to the singlet", "The first one is right. But the sum hardly moves in a weak field, so the other line comes from the state that goes down.", "one-part-only"]],
        solution: ["The singlet hardly moves in a weak field.", "Up-up has the electron up and rises by nearly μe B, while down-down sinks by the same amount.", "So their gaps to the singlet differ by 2μe B, and you get two frequencies."],
        sense: "In a field of 0.5 billionths of a tesla the two are 14 hertz apart, out of 1,420 million, and yet people have measured it.",
        because: "The two lines get farther apart as the field grows, and without a field they're one. So they have to come from states whose energy depends on the field, and those are up-up and down-down.",
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `${who} says: "In the sum of up-down and down-up the two spins are opposite, so their magnets always cancel, and no field can ever shift this state." What's the truth?`,
          right: ["On average there's no magnet at first, but the field makes one", "The field shifts the mixture toward electron up. And the proton could never cancel the electron anyway, because its magnet is 658 times weaker."],
          wrong: [["That's right, and the level stays flat no matter how strong the field gets", "Look at the graph of the four levels. In a strong field this one rises just as steeply as up-up.", "treats-alike"], ["It shifts right away and in step with the field, just as up-up does", "At the very beginning it's flat, because the electron is up in one half and down in the other.", "treats-alike"]],
          solution: ["The two magnets don't cancel each other, because the electron's is 658 times stronger.", "What does cancel is the two halves of the mixture, with the electron up in one and down in the other.", "A field makes one half larger. Then they're out of balance, and a magnet appears.", "So the level starts out flat and then bends upward."],
          sense: "At 0.05 tesla the upper mixed state is already 85 percent up-down.",
          because: "The formula √(4A² + D²) says the same. For a small D the root stays near 2A, and for a large D it follows D.",
        };
      },
    ],
    3: [
      (r) => {
        const hertz = r.pick([6, 8, 10, 14, 17, 20, 28]), n = hertz / 28;
        return {
          question: `A radio telescope finds that the hydrogen line of a gas cloud is split into two lines, ${hertz} hertz apart. In one tesla up-up would go up by 14 billion hertz and down-down would go down by the same amount. How strong is the field in the cloud?`,
          right: [amount(n, "billionths of a tesla"), `The two lines move apart by 28 billion hertz for each tesla, and ${hertz} divided by 28 billion is ${n === 1 ? "one billionth" : `${num(n)} billionths`}.`],
          wrong: [[amount(2 * n, "billionths of a tesla"), "You counted only one of the two lines. The other moves just as far in the opposite direction.", "one-part-only", [`${hertz} / 14 = ${num(2 * n)}`]], [amount(28 / hertz, "billionths of a tesla"), "The fraction is upside down. A larger split has to mean a stronger field.", "upside-down", [`28 / ${hertz} = ${num(28 / hertz)}`]], [amount(n / 2, "billionths of a tesla"), "The 28 billion already covers both lines, so you doubled once too often.", "counting", [`${hertz} / 56 = ${num(n / 2)}`]]],
          solution: ["The singlet stays put. The field raises the frequency from up-up and lowers the one from down-down.", "For each tesla that puts them 14 + 14 = 28 billion hertz apart.", `Here they are ${hertz} hertz apart: ${hertz} / 28 billion = ${amount(n, "billionths of a tesla")}.`],
          sense: `The Earth's field is about 50,000 billionths of a tesla. This one is roughly ${num(50000 / n, 1)} times weaker, but it fills the space between the stars.`,
          because: `Try it backward. In ${amount(n, "billionths of a tesla")} each line moves by 14 × ${num(n)} = ${num(14 * n)} hertz, one up and one down, and that puts them ${hertz} hertz apart.`,
        };
      },
      {
        question: "In positronium a positron takes the place of the proton. Its magnet is just as strong as the electron's, but it points along the spin. What does a field do to up-up of positronium?",
        right: ["Nothing at all", "Both spins are up, so the two magnets point opposite ways. And since they're equally strong, they cancel completely."],
        wrong: [["It shifts it twice as much as in hydrogen, because both are strong magnets", "Both are strong, that's true. But one charge is negative and the other positive, so when the spins are the same the magnets are opposite.", "lost-sign"], ["It shifts it as much as in hydrogen, because the electron is the same", "In hydrogen the other magnet hardly matters. Here it's as strong as the electron's.", "one-part-only"]],
        solution: ["For up-up the energy is A + (μe − μp)B, with the partner's magnet in place of μp.", "The positron's magnet is as strong as the electron's, so the difference in parentheses is zero.", "The energy stays at A in every field.", "What the field does change is the mixed pair. There D = (μe + μe)B, twice what the electron alone would give."],
        sense: "It's just the opposite of hydrogen in a weak field, where up-up moves right away and the mixed states hardly do.",
        because: "Replace both particles with their antiparticles. Up-up of positronium is still up-up, but any magnet would have to turn around, so there can't be one.",
      },
      (r) => {
        const [atom, times] = r.pick([["muonium, where A is 3.1 times larger than in hydrogen", "three times larger"], ["phosphorus in silicon, where A is 12 times smaller than in hydrogen", "twelve times smaller"]] as const), larger = times.includes("larger");
        return {
          question: `Take ${atom}. There too, the nucleus is a very weak magnet next to the electron. What's different in a magnetic field?`,
          right: [`The spins let go of each other at a field ${times}, but in a weak field, neighbors in the triplet have the same gap as in hydrogen`, "The switch happens where μe B is as large as the link 2A. But the gap between the neighbors is μe B, and there's no A in it."],
          wrong: [[`Both of these are ${times}: the field at which the spins let go of each other, and the weak-field gap between neighbors in the triplet`, "The gap between neighbors comes only from the electron's magnet and the field. The link plays no part in it.", "treats-alike"], ["Nothing is different, because the electron is the same", "The electron is the same, but the link isn't, and the link decides how long the two spins hold together.", "one-part-only"]],
          solution: ["Two energies compete here, the pull of the field, μe B, and the link, 2A.", `The electron's magnet is the same, but the link is ${times}.`, `So the field that matches the link is ${times} too.`, "In a weak field up-up rises by μe B and the sum stays put. That gap has no A in it, so it's the same in all these atoms."],
          sense: larger ? "The switch happens at 0.05 tesla for hydrogen and at 0.16 for muonium." : "The switch happens at 0.05 tesla for hydrogen. For phosphorus in silicon it's at 0.004, less than the field of a small fridge magnet.",
          because: "Draw the four levels with the energy in units of A and the field in units of the one that matches the link. The picture is the same for all these atoms, and only the scale of the field changes.",
        };
      },
      (r) => {
        const B = r.pick([1, 2, 3, 5]);
        return {
          question: `Hydrogen is in a strong field of ${B} tesla, and you prepare it with the electron up and the proton down. Without a field the two spins would swap back and forth. What happens here?`,
          right: ["It stays almost entirely as it is", "In a strong field up-down is nearly a state of definite energy. Down-up is far below it, and the link can only move a tiny part over."],
          wrong: [["The spins swap as completely as before, only faster", "It does go faster, because the gap is larger. But the two states don't match anymore, so only a small part goes over.", "treats-alike"], ["It's now the lowest state, because the spins are opposite, so it stays there", "With the electron up, it's actually the upper state of the mixed pair. It does stay, but for another reason: it's nearly a level.", "opposite-is-lowest"]],
          solution: ["The swap is only complete between two states that match.", `Here the electron costs 57.9 × ${B} = ${num(57.9 * B)} millionths of an eV when it's up and saves the same amount when it's down, so the two states are far apart.`, "The link is only 2.94, far too small to bridge that.", `At most a fraction of 2.94² / (2.94² + ${num(57.9 * B)}²) goes over, which is ${num((100 * 2.94 ** 2) / (2.94 ** 2 + (57.9 * B) ** 2), 2)} percent.`],
          sense: "It's like two pendulums hanging from the same string. If one is much shorter than the other, they hardly pick up each other's swing.",
          because: `The upper mixed state is ${num(50 + (50 * B) / Math.hypot(B, 0.0507), 4)} percent up-down here, and a state that's nearly a level hardly changes.`,
        };
      },
      {
        question: "A skeptical friend asks: \"How can you be sure, without any formula, that the sum of up-down and down-up doesn't shift in step with a weak field?\" Which argument works?",
        right: ["Turned upside down, the sum is the same state. So fields up and down must shift it equally, but a shift in step with the field would change sign", "Turning the atom over turns up-down into down-up and the reverse, so their sum stays the same."],
        wrong: [["The two spins in the sum are always opposite, so the electron's magnet and the proton's magnet cancel each other, and the field has nothing to pull on", "The proton's magnet is 658 times weaker. It could never cancel the electron's.", "one-part-only"], ["A weak field has too little energy to move any of the levels", "It moves up-up right away, in step with the field, so strength isn't the reason.", "treats-alike"]],
        solution: ["Turn everything over, the atom and the field together. Nothing real has changed, so the energy is the same.", "The sum turns into itself, because up-down becomes down-up and down-up becomes up-down.", "So the sum has the same energy whether the field points up or down.", "A shift like \"some number times B\" would change sign along with B. A shift that goes as B² doesn't, so that's allowed."],
        sense: "Up-up is different. Turned over it's down-down, which is another state, so up-up can rise while down-down sinks.",
        because: "Try numbers in −1 + √(4 + D²). D = 0.1 and D = −0.1 both give 1.0025. That's 0.0025 above 1, which is D² divided by 4.",
      },
      (r) => {
        const times = r.pick([2, 3]);
        return {
          question: `No single photon of a weak wave can take hydrogen from up-up to down-down. Now suppose the wave is very strong, and its frequency is ${times === 2 ? "half" : "a third"} of what that gap would need. Can an atom go all the way by taking in ${times} photons, each of which flips one spin?`,
          right: times === 2 ? ["Yes, each photon can flip one of the spins", "Two spins have to flip, and two photons can do that, one each. Together they bring the whole energy of the gap."] : ["No, with three flips one spin would end as it began", "Three photons bring enough energy. But each of the two spins has to flip once, and a third flip would undo one of them."],
          wrong: times === 2 ? [["No, because the frequency doesn't fit the gap", "One photon doesn't fit, but two together do, and in a strong wave an atom can take in both at once.", "one-part-only"], ["No, a wave can never flip both spins", "One photon flips one spin. With two photons there's one for each.", "one-part-only"]] : [["Yes, because three photons bring exactly the energy of the gap", "The energy is right. But the spins have to end up right too, with each of them flipped, and neither flipped back.", "one-part-only"], ["Yes, if the wave is strong enough", "A stronger wave makes rare things happen more often. But it can't make an odd number of flips do the work of two.", "one-part-only"]],
          solution: ["Two things have to fit: the energy, and which spins get flipped.", `${times === 2 ? "Two" : "Three"} photons with 1/${times} of the gap each bring the whole energy, so that part fits.`, "To get from up-up to down-down, the electron and the proton each have to flip once. That's two flips.", times === 2 ? "Two photons can flip two spins, one each. So it's possible, though it's rare as long as the wave is weak." : "With three flips, either one spin flips twice, or one flips three times and the other not at all. You never end up at down-down."],
          sense: "In a weak wave it's extremely unlikely that two photons act together. That's why the lesson counts five lines.",
          because: `Count the ups. Each flip changes their number by one, up or down. Going from two ups to none takes an even number of flips, and ${times} is ${times === 2 ? "even" : "odd"}.`,
        };
      },
    ],
  }),
};

/** How long an atom in the upper level waits on average, in seconds, and what one Sun's mass of hydrogen sends in a second. */
const WAIT = 3.5e14, SUN = 2e30, ATOM = 1.67e-27, YEAR = 3.156e7, LIGHT_YEAR = 9.46e15;
/** "10²⁶" with nothing in front cannot be read back as a number, so such results are drawn again. */
const bare = (n: number) => num(n).startsWith("10⁻") || /^10[⁰¹²³⁴-⁹]/.test(num(n));
/** How many of `n` waiting things go within `time`, without the rounding that kills tiny shares. */
const goneIn = (n: number, time: number, wait: number) => -n * Math.expm1(-time / wait);

const manyAtoms: Idea = {
  id: "many-atoms", name: "Rare for one, frequent for all",
  spot: "An atom waits millions of years, and the question asks how many send right now, how much hydrogen there must be, or how much of the signal reaches us.",
  teach: [
    "In a city of a million people, somebody turns eighty almost every hour, even though each person does it only once in a lifetime. Nobody has to hurry, because there are so many of them. A year has 8,766 hours, so if 9,000 people turn eighty this year, that's about one an hour.",
    "To get the rule, you divide the number of things that can go by how long each one waits on average. If 600 things each wait 60 seconds on average, about 10 of them go every second.",
    "For hydrogen the waiting time is 11 million years, or 3.5 × 10¹⁴ seconds. Only atoms in the upper level can send, and that's three quarters of them, because three of the four states are up there. So if you have 3.5 × 10¹⁴ atoms in the upper level, about one photon leaves every second. That many atoms weigh less than a billionth of a gram, while a gas cloud can weigh more than a star.",
    "Much less than that reaches us. The photons leave in all directions, and by the time they get here they're spread over a huge sphere. A dish catches only the fraction of that sphere that it covers.",
  ],
  see: {
    demo: { plot: "tosses" },
    guess: "Say you watch sixty atoms, and each has a chance of 0.2 to send while you look. How many will most likely send? Could it be none at all? Set 60 tries and a chance of 0.2, and first look for where the hill is.",
    saw: "The hill is at 12, which is 60 × 0.2, and it reaches about 3 to each side. None at all practically never happens. The more atoms there are, the closer the number stays to its average, even though nobody can say which atom will be next.",
  },
  plan: [
    "How many atoms are there? If you're given a mass, divide it by the mass of one atom.",
    "Take three quarters of them, because only the triplet can send.",
    "Convert the waiting time to seconds, and divide the number of atoms by it.",
    "If the photons have to reach a dish, multiply by the area of the dish divided by 4π times the distance squared.",
    "Check that more atoms give more photons and a longer wait gives fewer.",
  ],
  say: {
    ask: "An atom needs 11 million years to send its photon. How can a telescope hear hydrogen every second of the night?",
    points: ["11 million years is the average for one single atom", "Some atoms send early and some late, completely at random", "A cloud has an enormous number of atoms", "The number that send each second is the number of atoms divided by the waiting time"],
    model: "Eleven million years is the average for one atom, and nobody knows when any particular one will send. But a cloud with as much hydrogen as the Sun has mass contains more than 10⁵⁷ atoms. Divide that by the waiting time in seconds, and you find that more than 10⁴² of them send every second. Nothing makes them hurry. There are just so many that some of them are sending at any moment.",
  },
  step: "How many send right now?",
  before: { lesson: "probability", what: "that a small chance times a large number of tries tells you what to expect" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [what, power] = r.pick([["A glass bulb in a hydrogen maser contains", 12], ["A cubic kilometer of a gas cloud between the stars contains", 16], ["A glass tube where hydrogen is split into single atoms contains", 20], ["The thin cloud of hydrogen around a comet contains", 35], ["A very small cloud between the stars contains", 50], ["Part of a gas cloud contains", 52]] as const), front = r.pick([1.4, 2, 3.5, 5, 7, 9]), N = front * 10 ** power, value = N / WAIT;
        if ([value, N, N * WAIT].some(bare)) return null;
        return {
          question: `${what} ${num(N)} hydrogen atoms in the upper level. Each of them waits 3.5 × 10¹⁴ seconds, on average, before it sends its photon by itself. How many photons leave each second?`,
          right: { text: `${num(value)} photons`, value, why: `Divide the number of atoms by the waiting time: ${num(N)} / (3.5 × 10¹⁴) = ${num(value)}.` },
          wrong: [
            { text: `${num(N * WAIT)} photons`, value: N * WAIT, why: "You multiplied. But if each atom waits longer, fewer of them send in any one second.", mistake: "upside-down", work: [`${num(N)} × 3.5 × 10¹⁴ = ${num(N * WAIT)}`] },
            { text: "0 photons, because 11 million years have to pass first", value: 0, why: "That's the average for one atom. They don't all wait together and then go. Some send early and some late.", mistake: "must-be-hurried" },
            { text: `${num(N)} photons`, value: N, why: "They can't all send in the same second. On average, each one waits a very long time.", mistake: "one-part-only" },
          ],
          solution: ["On average, each atom sends once in 3.5 × 10¹⁴ seconds.", "So in any one second, one atom out of 3.5 × 10¹⁴ sends.", `${num(N)} / (3.5 × 10¹⁴) = ${num(value)} photons each second.`],
          sense: value < 1 ? "That's less than one per second, so you'd have to wait for each photon. In a maser, a wave makes the atoms send much sooner." : "Each atom is terribly slow, but there are so many of them that a lot of photons still leave.",
          proof: () => goneIn(N, 1, WAIT),
        };
      }
      if (kind === 1) {
        const [every, seconds] = r.pick([["every second", 1], ["every minute", 60], ["every hour", 3600], ["ten times a second", 0.1], ["a thousand times a second", 0.001], ["once a day", 86400]] as const), quick = r.pick([[3.5, 14, "Hydrogen atoms in the upper level"], [2.1, 16, "Atoms of heavy hydrogen in the upper level"], [2, 8, "Some molecules in a gas cloud"], [5, 10, "Some molecules in a gas cloud"], [8, 12, "Some ions in hot gas"]] as const), wait = quick[0] * 10 ** quick[1], value = wait / seconds;
        if ([value, wait * seconds, value / 4, value / YEAR].some(bare)) return null;
        return {
          question: `${quick[2]} wait ${num(wait)} seconds, on average, before they send their photon by themselves. How many of them do you need for a photon to leave about ${every}?`,
          right: { text: `${num(value)} of them`, value, why: `With ${num(wait)} of them, about one goes each second.${seconds === 1 ? "" : seconds > 1 ? ` To get one in ${num(seconds)} seconds, divide that by ${num(seconds)}.` : ` To get ${num(1 / seconds)} per second, you need ${num(1 / seconds)} times as many.`}` },
          wrong: [
            { text: `${num(wait * seconds)} of them`, value: wait * seconds, why: "The time went in the wrong way. More photons take more atoms, and fewer photons take fewer.", mistake: "upside-down", work: [`${num(wait)} × ${num(seconds)} = ${num(wait * seconds)}`] },
            { text: "No number is enough, because each one has to wait so long", value: 0, why: "The waiting time is an average for one. If you have enough of them, some are going at any moment.", mistake: "must-be-hurried" },
            { text: `${num(value / 4)} of them`, value: value / 4, why: "You took only a quarter of them. But all of these can send, so there's nothing to leave out.", mistake: "counting", work: [`${num(value)} / 4 = ${num(value / 4)}`] },
            ...(value / YEAR < 10 ? [] : [{ text: `${num(value / YEAR)} of them`, value: value / YEAR, why: "You converted the waiting time to years. But you're counting photons by the second, so it has to stay in seconds.", mistake: "unit-slip", work: [`${num(wait)} / (3.156 × 10⁷) = ${num(wait / YEAR)} years`, ...(seconds === 1 ? [] : [`${num(wait / YEAR)} / ${num(seconds)} = ${num(value / YEAR)}`])] }]),
          ],
          solution: [`On average, each one goes once in ${num(wait)} seconds.`, `So if you have ${num(wait)} of them, about one photon leaves each second.`, `You want one ${seconds === 1 ? "each second" : `in ${num(seconds)} seconds`}, so you need ${num(wait)} / ${num(seconds)} = ${num(value)}.`],
          sense: value > 1e17 ? "A gram of hydrogen has 6 × 10²³ atoms, so this is still a tiny speck of matter." : "That's a tiny speck of matter. A gram of hydrogen has 6 × 10²³ atoms.",
          proof: () => solve((n) => goneIn(n, seconds, wait) - 1, 0, value * 7),
        };
      }
      const all = r.pick([2, 4, 6, 8, 12, 20, 28, 40]), power = r.pick([14, 16, 18, 21, 24, 30, 45]), N = all * 10 ** power, value = (0.75 * N) / WAIT;
      if ([value, N / WAIT, N / 4 / WAIT, N / 2 / WAIT].some(bare)) return null;
      return {
        question: `A piece of cold gas between the stars has ${num(N)} hydrogen atoms. Collisions have spread them evenly over the four spin states. An atom in the upper level waits 3.5 × 10¹⁴ seconds, on average, before it sends its photon. How many photons leave each second?`,
        right: { text: `${num(value)} photons`, value, why: `Three of the four states are in the upper level, so ${num(0.75 * N)} atoms can send. Divided by the waiting time, that's ${num(value)}.` },
        wrong: [
          { text: `${num(N / WAIT)} photons`, value: N / WAIT, why: "You let all the atoms send. A quarter of them are in the singlet, and there's nothing below it.", mistake: "one-part-only", work: [`${num(N)} / (3.5 × 10¹⁴) = ${num(N / WAIT)}`] },
          { text: `${num((0.25 * N) / WAIT)} photons`, value: (0.25 * N) / WAIT, why: "You took the quarter in the singlet, and those are the ones that can't send. The three states of the triplet are above it.", mistake: "counting", work: [`${num(0.25 * N)} / (3.5 × 10¹⁴) = ${num((0.25 * N) / WAIT)}`] },
          { text: `${num(N / 2 / WAIT)} photons`, value: N / 2 / WAIT, why: "Two levels don't mean half and half. The upper one has three states and the lower one has only one.", mistake: "counting", work: [`${num(N / 2)} / (3.5 × 10¹⁴) = ${num(N / 2 / WAIT)}`] },
        ],
        solution: ["The gap is tiny compared with the energy of the collisions, so each of the four states holds the same number of atoms.", `Three states are in the upper level, so ¾ × ${num(N)} = ${num(0.75 * N)} atoms can send.`, `Divide by the waiting time: ${num(0.75 * N)} / (3.5 × 10¹⁴) = ${num(value)} photons each second.`],
        sense: "Sending photons doesn't empty the upper level, because collisions between the atoms keep filling it up again.",
        proof: () => { let sum = 0; for (const up of [true, true, true, false]) sum += up ? goneIn(N / 4, 1, WAIT) : 0; return sum; },
      };
    }
    if (level === 2) {
      const suns = r.pick([0.5, 2, 5, 12, 20, 35, 60, 80, 150, 300, 700, 1500, 5000, 20000]), perSun = ((SUN / ATOM) * 0.75) / WAIT, kind = r.int(0, 2);
      if (kind === 0) {
        const thick = r.pick([0.5, 2, 5, 20, 30, 50]), wide = r.pick([2, 3, 5, 10, 15, 20, 30]), room = (wide * LIGHT_YEAR) ** 3, atoms = thick * 1e6 * room, value = (0.75 * atoms) / WAIT, opt = (n: number, why: string, mistake: string, work?: string[]) => ({ text: `${num(n)} photons`, value: n, why, mistake, ...(work && { work }) });
        if ([value, atoms / WAIT, 0.75 * atoms, value / 1e6].some(bare)) return null;
        return {
          question: `A cloud between the stars is like a box, ${wide} light-years long, wide and high. ${thick === 0.5 ? "On average there's half a hydrogen atom in each cubic centimeter, or one atom in every two of them" : `Each cubic centimeter has ${thick} hydrogen atoms in it`}. An atom in the upper level waits 3.5 × 10¹⁴ seconds, on average, before it sends. How many 21 centimeter photons leave the cloud each second? (One light-year is 9.46 × 10¹⁵ meters, and a cubic meter has a million cubic centimeters.)`,
          right: { text: `${num(value)} photons`, value, why: `There are ${num(atoms)} atoms, and three quarters of them can send. Divided by the waiting time, that's ${num(value)}.` },
          wrong: [
            opt(value / 1e6, "You used the atoms in a cubic centimeter for a whole cubic meter. There are a million times as many.", "unit-slip"),
            opt(atoms / WAIT, "You let all the atoms send. Only those in the three upper states can.", "one-part-only", [`${num(atoms)} / (3.5 × 10¹⁴) = ${num(atoms / WAIT)}`]),
            opt((0.75 * thick * 1e6 * wide * LIGHT_YEAR) / WAIT, "You used the length of the box only once. Its volume is length times width times height.", "grows-evenly"),
            opt(0.75 * atoms, "That's how many atoms can send. They don't all do it in the same second.", "stopped-early"),
          ],
          solution: [`One side is ${wide} × 9.46 × 10¹⁵ = ${num(wide * LIGHT_YEAR)} meters. The volume is the cube of that, ${num(room)} cubic meters.`, `A cubic meter holds ${num(thick * 1e6)} atoms, so the box holds ${num(atoms)}.`, `Three quarters of them are in the triplet and can send: ${num(0.75 * atoms)}.`, `Each one waits 3.5 × 10¹⁴ seconds on average, so ${num(0.75 * atoms)} / (3.5 × 10¹⁴) = ${num(value)} of them send each second.`],
          sense: `The cloud has the mass of ${num((atoms * ATOM) / SUN, 2)} Suns, even though it's emptier than the best vacuum any laboratory can make.`,
          proof: () => { const perBit = goneIn(thick * 1e6 * 0.75, 3600, WAIT) / 3600; let sum = 0; const n = 20, bit = (wide * LIGHT_YEAR) / n; for (let i = 0; i < n ** 3; i++) sum += bit ** 3 * perBit; return sum; },
        };
      }
      if (kind === 1) {
        const mass = suns * SUN, atoms = mass / ATOM, value = (0.75 * atoms) / WAIT;
        if ([value, atoms / WAIT, 0.75 * atoms, (0.75 * atoms) / 1.1e7, (0.25 * atoms) / WAIT].some(bare)) return null;
        return {
          question: `A cloud of cold hydrogen has a mass of ${num(mass)} kg, ${suns === 0.5 ? "half as much as the Sun" : `${num(suns)} times as much as the Sun`}. One atom has a mass of 1.67 × 10⁻²⁷ kg, and an atom in the upper level waits 3.5 × 10¹⁴ seconds, on average, before it sends. How many 21 centimeter photons leave the cloud each second?`,
          right: { text: `${num(value)} photons`, value, why: `There are ${num(atoms)} atoms, and three quarters of them can send. Divided by the waiting time, that's ${num(value)}.` },
          wrong: [
            { text: `${num(atoms / WAIT)} photons`, value: atoms / WAIT, why: "You let all the atoms send. Only those in the three upper states can.", mistake: "one-part-only", work: [`${num(atoms)} / (3.5 × 10¹⁴) = ${num(atoms / WAIT)}`] },
            { text: `${num((0.75 * atoms) / 1.1e7)} photons`, value: (0.75 * atoms) / 1.1e7, why: "You divided by 11 million, the waiting time in years. To get the photons per second, it has to be in seconds.", mistake: "unit-slip", work: [`${num(0.75 * atoms)} / (1.1 × 10⁷) = ${num((0.75 * atoms) / 1.1e7)}`] },
            { text: `${num(0.75 * atoms)} photons`, value: 0.75 * atoms, why: "That's how many atoms can send. They don't all do it in the same second.", mistake: "stopped-early" },
            { text: `${num((0.25 * atoms) / WAIT)} photons`, value: (0.25 * atoms) / WAIT, why: "You took the quarter in the singlet. Those can't send, because they're already at the bottom.", mistake: "counting" },
          ],
          solution: [`Count the atoms: ${num(mass)} / (1.67 × 10⁻²⁷) = ${num(atoms)}.`, `Three quarters of them are in the triplet and can send: ${num(0.75 * atoms)}.`, `Each one waits 3.5 × 10¹⁴ seconds on average, so ${num(0.75 * atoms)} / (3.5 × 10¹⁴) = ${num(value)} of them send each second.`],
          sense: "For hydrogen with the mass of the Sun it's 2.6 × 10⁴² per second, and the number grows in step with the mass.",
          proof: () => { const perKilogram = goneIn(1 / ATOM, 86400, WAIT) / 86400; return perKilogram * mass * (3 / 4); },
        };
      }
      const seen = round(perSun * suns, 2), value = seen / 2.57e42;
      return {
        question: `From the strength of the 21 centimeter signal and the distance of a cloud, astronomers work out that ${num(seen)} photons leave it every second. Hydrogen with the mass of the Sun has 1.2 × 10⁵⁷ atoms, and an atom in the upper level waits 3.5 × 10¹⁴ seconds, on average, before it sends. How much hydrogen is in the cloud, in Sun masses?`,
        right: { value, why: `One Sun mass has 9 × 10⁵⁶ atoms that can send, and they give 2.57 × 10⁴² photons a second. The cloud gives ${num(value)} times as many.` },
        wrong: [
          { value: value * 0.75, why: "You left out that a quarter of the atoms are in the singlet, where we can't hear them. So there has to be more hydrogen than just the atoms that send.", mistake: "one-part-only", work: ["1.2 × 10⁵⁷ / (3.5 × 10¹⁴) = 3.43 × 10⁴² for one Sun mass", `${num(seen)} / (3.43 × 10⁴²) = ${num(value * 0.75)}`] },
          { value: value * 3, why: "You let only a quarter of the atoms send. It's three quarters, because the triplet is the upper level.", mistake: "counting", work: ["3 × 10⁵⁶ / (3.5 × 10¹⁴) = 8.57 × 10⁴¹ for one Sun mass", `${num(seen)} / (8.57 × 10⁴¹) = ${num(value * 3)}`] },
          { value: 1 / value, why: "The fraction is upside down. More photons mean more hydrogen.", mistake: "upside-down", work: [`2.57 × 10⁴² / (${num(seen)}) = ${num(1 / value)}`] },
        ],
        typed: { unit: "Sun masses", hint: "How many photons a second would one Sun mass of hydrogen send? Don't forget the quarter that can't send." },
        solution: ["One Sun mass has 1.2 × 10⁵⁷ atoms, and ¾ of them, 9 × 10⁵⁶, are in the upper level.", "They send 9 × 10⁵⁶ / (3.5 × 10¹⁴) = 2.57 × 10⁴² photons each second.", `The cloud sends ${num(seen)}, and ${num(seen)} / (2.57 × 10⁴²) = ${num(value)}.`],
        sense: "This is how astronomers weighed the hydrogen in our galaxy. Altogether it's several billion times the mass of the Sun.",
        proof: () => { const atomsUp = seen * WAIT; return (atomsUp / 3 * 4 * ATOM) / SUN; },
      };
    }
    const [what, suns, far, dish] = r.pick([["A gas cloud in our part of the galaxy", r.pick([50, 100, 200, 500]), r.pick([1000, 2000, 3000]), r.pick([25, 64, 100])], ["A large cloud far across the galaxy", r.pick([10000, 30000, 100000]), r.pick([20000, 30000, 40000]), r.pick([25, 64, 100])], ["A neighboring galaxy", r.pick([2e9, 4e9, 5e9]), r.pick([2e6, 2.5e6, 3e6, 1e7]), r.pick([25, 64, 100, 300])], ["A small neighboring galaxy", r.pick([2e8, 4e8, 6e8]), r.pick([160000, 200000, 700000]), r.pick([25, 64, 100])]] as const);
    const leave = 2.57e42 * suns, d = far * LIGHT_YEAR, share = dish ** 2 / (16 * d * d), value = leave * share;
    if ([value, 0.75 * value, leave, 4 * value, leave * (dish / (4 * d))].some(bare)) return null;
    return {
      question: `${what} has ${suns >= 1e6 ? `${num(suns / 1e6)} million` : num(suns)} Sun masses of cold hydrogen and is ${far >= 1e6 ? `${num(far / 1e6)} million` : num(far)} light-years away. One Sun mass sends 2.57 × 10⁴² photons of 21 centimeters each second, evenly in all directions. How many of them reach a round dish ${dish} meters across each second? (One light-year is 9.46 × 10¹⁵ meters. Assume that nothing gets lost on the way.)`,
      right: { text: `${num(value)} photons`, value, why: `${num(leave)} leave each second. The dish covers a fraction ${num(share)} of the sphere around the cloud, so it catches ${num(value)}.` },
      wrong: r.shuffle([
        { text: `${num(0.75 * value)} photons`, value: 0.75 * value, why: "You took away the quarter in the singlet. But the 2.57 × 10⁴² already counts only the atoms that can send.", mistake: "counting", work: [`¾ × ${num(value)} = ${num(0.75 * value)}`] },
        { text: `${num(leave * (dish / (4 * d)))} photons`, value: leave * (dish / (4 * d)), why: "You used the distance, but it has to be squared. The photons spread over a surface, not along a line.", mistake: "grows-evenly", work: [`${dish} / (4 × ${num(d)}) = ${num(dish / (4 * d))}`, `${num(leave)} × ${num(dish / (4 * d))} = ${num(leave * (dish / (4 * d)))}`] },
        { text: `${num(4 * value)} photons`, value: 4 * value, why: "You used the width of the dish where its radius belongs, or left out the 4 in the area of the sphere, 4π times the distance squared.", mistake: "one-part-only", work: [`${num(leave)} × ${dish}² / (4 × (${num(d)})²) = ${num(4 * value)}`] },
        { text: `${num(leave)} photons`, value: leave, why: "That's how many leave the cloud, in all directions. Nearly all of them miss us.", mistake: "stopped-early" },
        { text: "0 photons, because the atoms wait 11 million years", value: 0, why: "Each single atom does wait that long. But there are so many that some send every second.", mistake: "must-be-hurried" },
      ]),
      solution: [
        `Each second ${num(suns)} × 2.57 × 10⁴² = ${num(leave)} photons leave.`,
        `The distance is ${num(far)} × 9.46 × 10¹⁵ = ${num(d)} meters. By then the photons are spread over a sphere with an area of 4π × (${num(d)})² = ${num(4 * Math.PI * d * d)} square meters.`,
        `The dish covers π × ${num(dish / 2)}² = ${num((Math.PI * dish * dish) / 4)} square meters.`,
        `So it catches a fraction ${num((Math.PI * dish * dish) / 4)} / (${num(4 * Math.PI * d * d)}) = ${num(share)}, which is ${num(value)} photons each second.`,
      ],
      sense: `Each of these photons carries only 5.87 millionths of an electronvolt. It takes about 400,000 of them to match one photon of green light, and that's one reason why radio telescopes have to be so big.`,
      // Another way: the share of all directions that lie inside a narrow cone is sin² of half its opening from the axis.
      proof: () => { const cone = Math.atan(dish / 2 / d); return ((goneIn(((suns * 2.57e42) * WAIT), 3600, WAIT)) / 3600) * Math.sin(cone / 2) ** 2; },
    };
  },
};

/** Light speed as in the lesson, in km/s, and the line of hydrogen in megahertz. */
const KM = 300000, LINE = 1420;
/** The speed that belongs to a frequency, by the full rule of relativity. Going away counts as plus. */
const speedFor = (seen: number, sent: number) => KM * solve((v) => seen / sent - Math.sqrt((1 - v) / (1 + v)), -0.5, 0.5);

const shiftSpeed: Idea = {
  id: "shift-speed", name: "From the shift to the speed",
  spot: "Hydrogen's line comes in a little above or below 1,420 megahertz, and the question asks how fast something is moving, or which way.",
  teach: [
    "Someone walks away from you and throws you a ball every second. Each ball has farther to go than the last one, so they reach you a little less often than once a second. If the person walks toward you, they reach you more often. Waves do the same thing.",
    "By how much? If the person walks at a hundredth of the speed of the balls, each ball has a hundredth more to travel, so the rhythm slows by about a hundredth. The fraction by which the rhythm changes is the person's speed divided by the speed of the balls. Radio waves travel at the speed of light, so shift ÷ frequency = speed ÷ speed of light.",
    "One megahertz out of 1,420 is one part in 1,420. So the speed is one part in 1,420 of 300,000 km/s, which is 211 km/s. From there you can scale up or down: half a megahertz is 106 km/s, and two megahertz are 423.",
    "Remember that the shift only tells you about motion along the line of sight, between the source and us. And we're moving too. The Earth goes around the Sun, and the Sun goes around the center of the galaxy at about 220 km/s.",
  ],
  see: {
    demo: { plot: "doppler" },
    guess: "Speeds to the left of zero mean moving away. If something moves away at 5 percent of the speed of light, by what factor does its frequency change? What about 10 percent, or 50? Guess all three before you move the slider.",
    saw: "At −0.05 it's 0.95 times and at −0.10 it's 0.90 times, so the fraction you lose is the same as the fraction of the speed of light. At −0.50 it's 0.58 times, not 0.50. The easy rule works for small speeds, and gas clouds are very slow compared with light.",
  },
  plan: [
    "Find the shift, the difference between the frequency you receive and 1,420 megahertz.",
    "Lower means moving away, higher means coming toward us.",
    "Divide the shift by the frequency. That fraction, times 300,000 km/s, is the speed.",
    "Ask whether we're moving too, and whether the question wants the speed we see or the true one.",
    "Check it with 1 megahertz, which means 211 km/s.",
  ],
  say: {
    ask: "How can you tell that a gas cloud thousands of light-years away is moving, when it always stays in the same place in the sky?",
    points: ["Hydrogen always sends the same frequency, 1,420 megahertz", "If the cloud moves away, the waves arrive a little less often", "The missing fraction of the frequency equals the cloud's speed as a fraction of the speed of light", "It only works along the line of sight"],
    model: "Every hydrogen atom sends exactly 1,420 megahertz, so it's like a musical note that everybody knows. If the cloud is moving away, each wave starts a bit farther out than the last one, so the waves arrive less often and the note sounds lower. If it's lower by one part in a thousand, the cloud is moving away at a thousandth of the speed of light. So you can read the speed from the note, even if the cloud seems to stand still in the sky.",
  },
  step: "A map of the galaxy",
  before: { lesson: "light-and-motion", what: "why a lamp that's coming closer looks bluer and one that's moving away looks redder" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kilo = r.chance(0.5), shift = kilo ? r.pick([20, 30, 40, 50, 60, 80, 90, 120, 150, 180, 240, 300]) / 1000 : r.pick([0.2, 0.25, 0.35, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.3, 1.5]), below = r.chance(0.6), v = (KM * shift) / LINE;
      const what = r.pick(["A gas cloud", "The hydrogen in one arm of the galaxy", "A cloud high above the plane of the galaxy", "The hydrogen of a small neighboring galaxy"]), written = kilo ? `${num(shift * 1000)} kilohertz` : `${num(shift)} megahertz`, way = below ? "away from us" : "toward us", other = below ? "toward us" : "away from us";
      const lines = [...(kilo ? [`${written} is ${num(shift)} megahertz.`] : []), `As a fraction of the frequency, the shift is ${num(shift)} / 1,420 = ${num(shift / LINE)}.`, `The speed is the same fraction of the speed of light: 300,000 × ${num(shift)} / 1,420 = ${num(v)} km/s.`];
      if (r.chance(0.45)) {
        const t = (n: number, w: string) => `${num(n)} km/s, ${w}`;
        return {
          question: `${what} is heard ${written} ${below ? "below" : "above"} 1,420 megahertz. How fast is it moving, and which way?`,
          right: { text: t(v, way), value: t(v, way), why: `The shift is ${num(shift / LINE)} of the frequency, so the speed is that fraction of the speed of light. The pitch is ${below ? "lower, so the gas is moving away" : "higher, so the gas is coming closer"}.` },
          wrong: [
            { text: t(v, other), value: t(v, other), why: `The speed is right. But think of a siren: when it's ${below ? "moving away" : "coming closer"} it sounds ${below ? "lower" : "higher"}.`, mistake: "lost-sign" },
            { text: t(300 * shift, way), value: t(300 * shift, way), why: "You compared the shift with 1,000 megahertz, but the line is at 1,420.", mistake: "unit-slip", work: [`300,000 × ${num(shift)} / 1,000 = ${num(300 * shift)}`] },
            { text: `${num(KM - v, 6)} km/s, ${way}`, value: `${num(KM - v, 6)} km/s, ${way}`, why: "You compared the whole frequencies. The speed goes with the difference between them.", mistake: "stopped-early", work: [`300,000 × ${num(LINE - shift, 6)} / 1,420 = ${num(KM - v, 6)}`] },
          ],
          solution: [...lines, `The frequency is ${below ? "too low, so the waves arrive less often and the gas is moving away from us" : "too high, so the waves arrive more often and the gas is moving toward us"}.`],
          sense: "Speeds from ten to a few hundred km/s are normal in a galaxy. One megahertz means 211 km/s.",
          proof: () => { const out = speedFor(LINE + (below ? -shift : shift), LINE); return t(round(Math.abs(out), 2) === round(v, 2) || Math.abs(Math.abs(out) / v - 1) < 0.005 ? v : Math.abs(out), out > 0 ? "away from us" : "toward us"); },
        };
      }
      return {
        question: `${what} is heard ${written} ${below ? "below" : "above"} the 1,420 megahertz of hydrogen at rest. How fast is it moving ${way}, in km/s? (Light travels at 300,000 km/s.)`,
        right: { value: v, why: `300,000 × ${num(shift)} / 1,420 = ${num(v)} km/s.` },
        wrong: [
          { value: shift / LINE, why: "That's the fraction of the speed of light. Multiply it by 300,000 km/s to get the speed.", mistake: "stopped-early", work: [`${num(shift)} / 1,420 = ${num(shift / LINE)}`] },
          { value: 300 * shift, why: "You compared the shift with 1,000 megahertz, but the line is at 1,420.", mistake: "unit-slip", work: [`300,000 × ${num(shift)} / 1,000 = ${num(300 * shift)}`] },
          { value: KM / (LINE * shift), why: "The shift ended up on the bottom. A larger shift has to mean a higher speed.", mistake: "upside-down", work: [`300,000 / (1,420 × ${num(shift)}) = ${num(KM / (LINE * shift))}`] },
          ...(kilo ? [{ value: 1000 * v, why: "You divided kilohertz by megahertz. Convert one of them first.", mistake: "unit-slip", work: [`300,000 × ${num(shift * 1000)} / 1,420 = ${num(1000 * v)}`] }] : []),
        ],
        typed: { unit: "km/s", hint: "What fraction of 1,420 megahertz is the shift? The speed is the same fraction of the speed of light." },
        solution: lines,
        sense: v < 15 ? "That's slow for a galaxy, but still several times as fast as a rifle bullet." : v < 45 ? "That's roughly the speed of the Earth on its way around the Sun, 30 km/s." : "Speeds like this are normal in a galaxy. The Sun itself goes around the center at about 220 km/s.",
        proof: () => Math.abs(speedFor(LINE + (below ? -shift : shift), LINE)),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const shift = r.pick([-3.8, -2.6, -1.9, -1.4, -1.1, -0.7, -0.45, -0.3, 0.35, 0.6, 0.9, 1.4]), seen = LINE + shift, v = (KM * Math.abs(shift)) / LINE, away = shift < 0;
        return {
          question: `A telescope picks up the hydrogen of a ${Math.abs(shift) > 1.5 ? "galaxy" : "gas cloud"} at ${num(seen, 6)} megahertz. At rest, hydrogen sends 1,420 megahertz. How fast is the gas ${away ? "moving away from us" : "coming toward us"}, in km/s?`,
          right: { value: v, why: `The shift is ${num(Math.abs(shift))} megahertz, and 300,000 × ${num(Math.abs(shift))} / 1,420 = ${num(v)} km/s.` },
          wrong: [
            { value: (KM * Math.min(seen, LINE)) / Math.max(seen, LINE), why: "You compared the whole frequencies. The speed goes with the difference between them.", mistake: "stopped-early", work: [`300,000 × ${num(Math.min(seen, LINE), 6)} / ${num(Math.max(seen, LINE), 6)} = ${num((KM * Math.min(seen, LINE)) / Math.max(seen, LINE))}`] },
            { value: 300 * Math.abs(shift), why: "You compared the shift with 1,000 megahertz, but the line is at 1,420.", mistake: "unit-slip", work: [`300,000 × ${num(Math.abs(shift))} / 1,000 = ${num(300 * Math.abs(shift))}`] },
            { value: Math.abs(shift) / LINE, why: "That's the fraction of the speed of light. Multiply it by 300,000 km/s.", mistake: "stopped-early", work: [`${num(Math.abs(shift))} / 1,420 = ${num(Math.abs(shift) / LINE)}`] },
          ],
          typed: { unit: "km/s", hint: "First find the shift. How far is the line from 1,420 megahertz? Then ask what fraction of the frequency that is." },
          solution: [`The line has moved by ${num(Math.max(seen, LINE), 6)} − ${num(Math.min(seen, LINE), 6)} = ${num(Math.abs(shift))} megahertz.`, `Compared with 1,420 that's a fraction of ${num(Math.abs(shift) / LINE)}.`, `The speed is the same fraction of the speed of light: 300,000 × ${num(Math.abs(shift) / LINE)} = ${num(v)} km/s, ${away ? "away from us, because the pitch is lower" : "toward us, because the pitch is higher"}.`],
          sense: "One megahertz means 211 km/s, so you can check this in your head.",
          proof: () => Math.abs(speedFor(seen, LINE)),
        };
      }
      if (kind === 1) {
        const longer = r.pick([0.004, 0.006, 0.008, 0.01, 0.012, 0.015, 0.02, 0.03, 0.05]), away = r.chance(0.6), rest = 21.106, seen = rest + (away ? longer : -longer), v = (KM * longer) / rest;
        return {
          question: `At rest, hydrogen sends a wave of 21.106 centimeters. From a gas cloud it arrives with ${num(seen, 5)} centimeters. How fast is the cloud ${away ? "moving away" : "coming closer"}, in km/s? (For small shifts the wavelength changes by the same fraction as the frequency, but the other way.)`,
          right: { value: v, why: `The wave is ${num(longer)} centimeters ${away ? "longer" : "shorter"}, and 300,000 × ${num(longer)} / 21.106 = ${num(v)} km/s.` },
          wrong: [
            { value: KM * longer, why: "The shift alone isn't a fraction yet. Divide it by the 21.106 centimeters first.", mistake: "one-part-only", work: [`300,000 × ${num(longer)} = ${num(KM * longer)}`] },
            { value: (KM * longer) / LINE, why: "You divided centimeters by megahertz. Compare the change in wavelength with the wavelength.", mistake: "unit-slip", work: [`300,000 × ${num(longer)} / 1,420 = ${num((KM * longer) / LINE)}`] },
            { value: longer / rest, why: "That's the fraction of the speed of light. Multiply it by 300,000 km/s.", mistake: "stopped-early", work: [`${num(longer)} / 21.106 = ${num(longer / rest)}`] },
          ],
          typed: { unit: "km/s", hint: "By what fraction has the wavelength changed? The speed is the same fraction of the speed of light." },
          solution: [`The wavelength has changed by ${num(longer)} centimeters.`, `Compared with 21.106 centimeters that's a fraction of ${num(longer / rest)}.`, `So the speed is 300,000 × ${num(longer / rest)} = ${num(v)} km/s.`, `The wave is ${away ? "longer, so the cloud is moving away" : "shorter, so the cloud is coming closer"}.`],
          sense: "Even a change of a hundredth of a centimeter means 142 km/s, so this line is a very fine ruler.",
          proof: () => Math.abs(speedFor(LIGHT_CM / seen, LIGHT_CM / rest)),
        };
      }
      if (kind === 2) {
        const v = r.pick([12, 25, 40, 75, 110, 150, 180, 240, 290, 450, 700, 1100, 1300]), shift = (LINE * v) / KM;
        return {
          question: `${v > 400 ? "A galaxy" : "A gas cloud"} is moving away from us at ${num(v)} km/s. By how many megahertz is its hydrogen line shifted from 1,420 megahertz?`,
          right: { value: shift, why: `The speed is ${num(v / KM)} of the speed of light, and that fraction of 1,420 megahertz is ${num(shift)}.` },
          wrong: [
            { value: v / KM, why: "That's the fraction. Multiply it by the 1,420 megahertz.", mistake: "stopped-early", work: [`${num(v)} / 300,000 = ${num(v / KM)}`] },
            { value: v / LINE, why: "You divided the speed by the frequency. Compare speed with speed first, then frequency with frequency.", mistake: "unit-slip", work: [`${num(v)} / 1,420 = ${num(v / LINE)}`] },
            { value: KM / v / LINE, why: "The fraction is upside down. A faster cloud has to have a larger shift.", mistake: "upside-down", work: [`300,000 / ${num(v)} / 1,420 = ${num(KM / v / LINE)}`] },
          ],
          typed: { unit: "MHz", hint: "What fraction of the speed of light is this? The frequency changes by the same fraction." },
          solution: [`Compare the speeds: ${num(v)} / 300,000 = ${num(v / KM)}.`, "The frequency changes by the same fraction.", `1,420 × ${num(v / KM)} = ${num(shift)} megahertz. It's moving away, so the line comes in lower by that much.`],
          sense: `One megahertz means 211 km/s. ${v < 211 ? "This is slower, so the shift is less than one megahertz." : "This is faster, so the shift is more than one megahertz."}`,
          proof: () => LINE - solve((f) => speedFor(f, LINE) - v, 1400, 1420),
        };
      }
      const a = r.pick([0.2, 0.3, 0.45, 0.6, 0.8]), b = r.pick([0.15, 0.25, 0.4, 0.55, 0.7, 0.95]), opposite = r.chance(0.6), sum = opposite ? a + b : Math.abs(a - b), v = (KM * sum) / LINE;
      if (sum < 0.05) return null;
      return {
        question: `There are two gas clouds along the same line of sight. The first is heard ${num(a)} megahertz ${opposite ? "above" : "below"} 1,420 megahertz, and the second ${num(b)} megahertz below 1,420. How fast are the two moving relative to each other along that line, in km/s?`,
        right: { value: v, why: `Their lines are ${num(sum)} megahertz apart, and 300,000 × ${num(sum)} / 1,420 = ${num(v)} km/s.` },
        wrong: [
          { value: (KM * (opposite ? Math.abs(a - b) : a + b)) / LINE, why: opposite ? "One is coming toward us and the other is moving away, so their speeds add." : "Both are moving away from us, so only the difference of their speeds counts.", mistake: "lost-sign", work: [`${num(Math.max(a, b))} ${opposite ? "−" : "+"} ${num(Math.min(a, b))} = ${num(opposite ? Math.abs(a - b) : a + b)}`, `300,000 × ${num(opposite ? Math.abs(a - b) : a + b)} / 1,420 = ${num((KM * (opposite ? Math.abs(a - b) : a + b)) / LINE)}`] },
          { value: (KM * a) / LINE, why: "That's how fast the first one is moving relative to us. The second one is moving too.", mistake: "one-part-only", work: [`300,000 × ${num(a)} / 1,420 = ${num((KM * a) / LINE)}`] },
          { value: (KM * b) / LINE, why: "That's how fast the second one is moving relative to us. The first one is moving too.", mistake: "one-part-only", work: [`300,000 × ${num(b)} / 1,420 = ${num((KM * b) / LINE)}`] },
        ],
        typed: { unit: "km/s", hint: "How far apart are the two lines? Check which one is above 1,420 and which is below." },
        solution: [`The first cloud ${opposite ? "is coming toward us" : "is moving away"} at 300,000 × ${num(a)} / 1,420 = ${num((KM * a) / LINE)} km/s.`, `The second is moving away at 300,000 × ${num(b)} / 1,420 = ${num((KM * b) / LINE)} km/s.`, opposite ? "One is coming and one is going, so the two speeds add." : "Both are moving away, so only the difference counts.", `That makes ${num(v)} km/s, which matches the ${num(sum)} megahertz between the two lines.`],
        sense: "That's quite normal in a rotating galaxy, where gas at different distances moves in different directions.",
        proof: () => Math.abs(speedFor(LINE + (opposite ? a : -a), LINE) - speedFor(LINE - b, LINE)),
      };
    }
    const kind = r.pick(["inside", "edges", "mass", "seasons"] as const);
    if (kind === "inside") {
      const degrees = r.pick([20, 25, 30, 35, 40, 45, 50, 60]), sin = Math.sin((degrees * Math.PI) / 180), real = r.pick([190, 200, 205, 210, 215, 225, 230, 240, 250]), shift = round((LINE * (real - 220 * sin)) / KM, 3), out = (KM * shift) / LINE, own = 220 * sin, value = out + own;
      if (out < 12) return null;
      return {
        question: `You look into the galaxy at an angle of ${degrees}° from its center. Along this line the gas moves around the center in circles. The gas that moves away from us fastest is where the line comes closest to the center, because there it moves straight along the line. It's heard ${num(shift)} megahertz below 1,420. The Sun goes around the center too, at 220 km/s, and the part of that along the line is 220 × sin ${degrees}° = ${num(own)} km/s, in the same direction as the gas. How fast does that gas go around the center, in km/s?`,
        right: { value, why: `The shift gives ${num(out)} km/s, but that's only how much faster than us the gas moves along this line. Our own part is ${num(own)}, so together it's ${num(value)}.` },
        wrong: [
          { value: out, why: "That's how fast it moves away from us. But we're moving after it, so you have to add our part.", mistake: "one-part-only", work: [`300,000 × ${num(shift)} / 1,420 = ${num(out)}`] },
          ...(Math.abs(out - own) < 10 ? [] : [{ value: Math.abs(out - own), why: "Along this line we move the same way as the gas. It still gets away from us, so it has to be faster than we are, and the two add up.", mistake: "lost-sign", work: [`${num(Math.max(out, own))} − ${num(Math.min(out, own))} = ${num(Math.abs(out - own))}`] }]),
          { value: out + 220, why: "Only part of our motion points along the line of sight, and the question gives you that part.", mistake: "one-part-only", work: [`${num(out)} + 220 = ${num(out + 220)}`] },
        ],
        typed: { unit: "km/s", hint: "The shift shows the difference between two motions along the line, the gas's and our own part." },
        solution: [`The shift gives the speed between us and the gas: 300,000 × ${num(shift)} / 1,420 = ${num(out)} km/s, moving away.`, `We're moving along the same line at ${num(own)} km/s, in the same direction.`, "The gas still gets away from us, so along the line it moves at our speed plus that much more.", `${num(out)} + ${num(own)} = ${num(value)} km/s. The gas moves straight along the line there, so this is its whole speed.`],
        sense: "Astronomers did this for one angle after another. The gas goes around at 200 to 250 km/s, almost the same near and far, even though there are fewer and fewer stars farther out. That's the puzzle behind dark matter.",
        // Another way: walk along the line of sight through a galaxy that turns, and look for the fastest gas.
        proof: () => solve((V) => { let best = -1e9; for (let s = 0; s <= 2; s += 0.001) { const R = Math.sqrt(1 + s * s - 2 * s * Math.cos((degrees * Math.PI) / 180)); if (R > 0.05) best = Math.max(best, (V * sin) / R - 220 * sin); } return best - out; }, 50, 600),
      };
    }
    if (kind === "seasons") {
      const own = r.pick([-60, -45, -20, 25, 40, 55, 70, 90]), toward = round((LINE * (own - 30)) / KM, 3), after = round((LINE * (own + 30)) / KM, 3), value = Math.abs((KM * (toward + after)) / 2 / LINE), away = own > 0;
      const side = (d: number) => `${num(Math.abs(d))} megahertz ${d > 0 ? "below" : "above"}`;
      return {
        question: `The Earth goes around the Sun at 30 km/s. In June it's moving straight toward a certain gas cloud, and the cloud's line is heard ${side(toward)} 1,420 megahertz. In December the Earth is moving straight away from the cloud, and the line is heard ${side(after)} 1,420. How fast is the cloud moving ${away ? "away from" : "toward"} the Sun, in km/s?`,
        right: { value, why: `The Earth's motion counts once with a plus and once with a minus, so it cancels in the average of the two shifts. That's ${num(Math.abs(toward + after) / 2)} megahertz, or ${num(value)} km/s.` },
        wrong: [
          { value: Math.abs((KM * toward) / LINE), why: "That's the speed as seen from the Earth in June, so the Earth's own 30 km/s is still in it.", mistake: "one-part-only", work: [`300,000 × ${num(Math.abs(toward))} / 1,420 = ${num(Math.abs((KM * toward) / LINE))}`] },
          { value: Math.abs((KM * after) / LINE), why: "That's the speed as seen from the Earth in December, so the Earth's own 30 km/s is still in it.", mistake: "one-part-only", work: [`300,000 × ${num(Math.abs(after))} / 1,420 = ${num(Math.abs((KM * after) / LINE))}`] },
          { value: 30, why: "Half the difference of the two shifts gives you the Earth's 30 km/s. For the cloud you need their average.", mistake: "stopped-early", work: [`half of the difference is ${num(Math.abs(after - toward) / 2)} megahertz`, "300,000 × that / 1,420 = 30 km/s"] },
        ],
        typed: { unit: "km/s", hint: "Between June and December the cloud hasn't changed, but the Earth has turned around. What's halfway between the two shifts?" },
        solution: [`In June: 300,000 × ${num(Math.abs(toward))} / 1,420 = ${num(Math.abs((KM * toward) / LINE))} km/s, ${toward > 0 ? "moving away" : "coming closer"}. If moving away counts as plus, this is the cloud's own speed minus the Earth's 30 km/s, because we're moving toward it.`, `In December: ${num(Math.abs((KM * after) / LINE))} km/s, ${after > 0 ? "moving away" : "coming closer"}. This is the cloud's own speed plus the Earth's 30 km/s, because now we're moving away from it.`, `In the average the 30 km/s cancel. Halfway between ${num((KM * toward) / LINE)} and ${num((KM * after) / LINE)} is ${num((KM * (toward + after)) / 2 / LINE)}.`, `So the cloud itself is moving at ${num(value)} km/s, ${away ? "away from" : "toward"} the Sun.`],
        sense: "The two speeds differ by 60 km/s, twice the speed of the Earth. So you could also use this to measure how fast the Earth moves.",
        proof: () => { const both = (cloud: number) => speedFor(LINE - toward, LINE) + 30 - cloud + (speedFor(LINE - after, LINE) - 30 - cloud); return Math.abs(solve(both, -200, 200)); },
      };
    }
    const turn = r.pick([90, 120, 150, 180, 200, 220, 250, 280]), leave = r.pick([400, 600, 800, 1000, 1200]), low = round(LINE - (LINE * (leave + turn)) / KM, 6), high = round(LINE - (LINE * (leave - turn)) / KM, 6), v = (KM * (high - low)) / 2 / LINE, radius = r.pick([20, 30, 40, 50, 60, 80, 100]);
    const start = `You see a galaxy exactly edge-on. It's moving away from us as a whole, and it's also rotating. The hydrogen at one edge is heard at ${num(low, 6)} megahertz and at the other edge at ${num(high, 6)}. At rest it would be 1,420.`;
    const base = [`The two edges are ${num(high - low)} megahertz apart, because one edge is moving away from us faster than the middle of the galaxy and the other one slower.`, `So each edge differs from the middle by half of that, or ${num((high - low) / 2)} megahertz.`, `300,000 × ${num((high - low) / 2)} / 1,420 = ${num(v)} km/s, and that's how fast the edge goes around.`];
    if (kind === "edges") return {
      question: `${start} How fast does the gas at the edge go around the center, in km/s?`,
      right: { value: v, why: `The motion of the whole galaxy is the same for both edges. Half of their difference, ${num((high - low) / 2)} megahertz, comes from the rotation, and that's ${num(v)} km/s.` },
      wrong: [
        { value: 2 * v, why: "That's how fast the two edges move relative to each other. Compared with the middle, each one moves at half of that.", mistake: "one-part-only", work: [`300,000 × ${num(high - low)} / 1,420 = ${num(2 * v)}`] },
        { value: (KM * (LINE - low)) / LINE, why: "This shift also includes the motion of the whole galaxy. Compare the two edges with each other instead.", mistake: "one-part-only", work: [`1,420 − ${num(low, 6)} = ${num(LINE - low)}`, `300,000 × ${num(LINE - low)} / 1,420 = ${num((KM * (LINE - low)) / LINE)}`] },
        { value: (KM * (LINE - (low + high) / 2)) / LINE, why: "That's how fast the whole galaxy is moving away. For the rotation you need the difference between the two edges.", mistake: "stopped-early", work: [`the middle is at ${num((low + high) / 2, 6)} megahertz`, `300,000 × ${num(LINE - (low + high) / 2)} / 1,420 = ${num((KM * (LINE - (low + high) / 2)) / LINE)}`] },
      ],
      typed: { unit: "km/s", hint: "What's the same for both edges, and what's opposite? The difference between them contains the rotation twice." },
      solution: base,
      sense: "Large galaxies rotate at 100 to 300 km/s at the edge.",
      proof: () => (speedFor(low, LINE) - speedFor(high, LINE)) / 2,
    };
    const r0 = radius * 1000 * LIGHT_YEAR, mass = ((v * 1000) ** 2 * r0) / 6.67e-11 / SUN / 1e9;
    return {
      question: `${start} The edge is ${radius},000 light-years from the center. How much mass does it take inside to hold the gas in its circle, in billions of Sun masses? (For a circle M = v² r / G, with G = 6.67 × 10⁻¹¹. One light-year is 9.46 × 10¹⁵ meters, and the Sun has a mass of 2 × 10³⁰ kg.)`,
      right: { value: mass, why: `The edge goes around at ${num(v)} km/s, half the difference between the two edges. Then v² r / G gives ${num(mass)} billion Sun masses.` },
      wrong: [
        { value: 4 * mass, why: "You used the whole difference between the edges as the speed. It contains the rotation twice, and squaring that makes the mass 4 times too large.", mistake: "one-part-only", work: [`v = ${num(2 * v)} km/s`, `M = ${num(4 * mass)} billion`] },
        { value: (mass * (LINE - low) ** 2) / ((high - low) / 2) ** 2, why: "You used the full shift of one edge. That includes the motion of the whole galaxy, which doesn't need any mass to hold it.", mistake: "one-part-only", work: [`v = ${num((KM * (LINE - low)) / LINE)} km/s`, `M = ${num((mass * (LINE - low) ** 2) / ((high - low) / 2) ** 2)} billion`] },
        { value: mass / 1e6, why: "You used the speed in kilometers per second. With the distance in meters it has to be in meters per second, and squaring that factor of a thousand makes a million.", mistake: "unit-slip", work: [`M = (${num(v)})² × ${num(r0)} / (6.67 × 10⁻¹¹) = ${num(mass * 1000 * SUN)} kg`, `That's ${num(mass / 1e6)} billion Sun masses.`] },
        { value: mass / 1000 / v, why: "The speed goes in squared, and you used it only once.", mistake: "grows-evenly", work: [`M = ${num(v * 1000)} × ${num(r0)} / (6.67 × 10⁻¹¹) = ${num((mass * 1e6 * SUN) / v)} kg`, `That's ${num(mass / 1000 / v)} billion Sun masses.`] },
      ],
      typed: { unit: "billion Sun masses", hint: "First get the rotation speed from the difference between the two edges. Then convert everything to meters and seconds." },
      solution: [...base, `The edge is ${radius},000 × 9.46 × 10¹⁵ = ${num(r0)} meters from the center.`, `M = v² r / G = (${num(v * 1000)})² × ${num(r0)} / (6.67 × 10⁻¹¹) = ${num(mass * 1e9 * SUN)} kg.`, `Divide by 2 × 10³⁰ kg: ${num(mass)} billion Sun masses.`],
      sense: "If you add up the stars and gas we can see, you get far less than that. That's why most physicists think there's dark matter.",
      // Another way: let a cloud move under gravity in small steps, and look for the pull that brings it to the same distance again.
      proof: () => { const pull = solve((k) => 1 - (() => { const b = moving({ x: 1, vy: 1 }, (q) => { const d3 = Math.hypot(q.x, q.y) ** 3; return [(-k * q.x) / d3, (-k * q.y) / d3]; }, (q) => q.t > 1.5, 0.005); return Math.hypot(b.x, b.y); })(), 0.5, 1.6); return (pull * (((speedFor(low, LINE) - speedFor(high, LINE)) / 2) * 1000) ** 2 * r0) / 6.67e-11 / SUN / 1e9; },
    };
  },
};

/** Asks every spin of a list along a line tilted by an angle: the amplitudes for all the ends. One angle for each spin. */
function asked(list: number[], degrees: number[]): number[] {
  const n = degrees.length;
  return degrees.reduce((state, angle, which) => {
    const c = Math.cos((angle * Math.PI) / 360), s = Math.sin((angle * Math.PI) / 360), bit = 1 << (n - 1 - which);
    return state.map((_, k) => (k & bit ? -s * state[k & ~bit] + c * state[k] : c * state[k] + s * state[k | bit]));
  }, list);
}
const R2 = Math.SQRT1_2, KET = { upup: [1, 0, 0, 0], middle: [0, R2, R2, 0], singlet: [0, R2, -R2, 0], downdown: [0, 0, 0, 1] };
const overlap = (a: number[], b: number[]) => a.reduce((sum, x, i) => sum + x * b[i], 0) ** 2;
const ANGLES = [20, 30, 40, 45, 50, 60, 70, 75, 80, 90, 100, 110, 120, 135, 150];

const halvesTogether: Idea = {
  id: "halves-together", name: "Two halves, one tilted machine",
  spot: "Two or more half spins are checked along a tilted line, or a spin one is built from two halves. The question asks for the chance of both up, both down or the middle state.",
  teach: [
    "Two darts players throw one dart each. If each one hits with a chance of ¾, they both hit with ¾ × ¾, a bit more than half. That's all there is to \"both up\". One spin tilted by θ is up with a chance of cos²(θ/2), so both are up with the square of that. Written with the whole angle, it's ((1 + cos θ)/2)².",
    "For the middle state you can't just multiply chances, because there are two ways to get there: either the first spin flips or the second does. Nobody can tell which one it was, since the middle state is the sum of both. So you add the amplitudes of the two ways first, and then you square.",
    "This is where a spin one comes from. Its three states are nothing new, just both up, the sum, and both down. And its strange table of amplitudes is nothing but cos(θ/2) and sin(θ/2), multiplied and added.",
    "The singlet is special, because it always turns back into itself, no matter how you tilt the machine. If you check both spins along the same line, they're opposite every time. If you check them along two different lines, half the angle between the lines decides how often they're opposite.",
  ],
  see: {
    demo: { plot: "spinone" },
    guess: "Two spins are both up, and you check them both along a line that's tilted by 45°. How often are both up along it: 50 percent, 73 or 85? What about 90°? Guess first, then set the angle.",
    saw: "At 45° you get 73 percent for both up, 25 for the middle and 2 for both down. A single spin would be up 85.4 percent of the time, and 0.854 × 0.854 = 0.73. At 90° you get 25, 50 and 25. The three always add up to 100.",
  },
  plan: [
    "Write down what a single spin does: it stays with cos(θ/2) and flips with sin(θ/2), and one of the two flips gets a minus sign.",
    "Ask what each spin has to do, and multiply the amplitudes.",
    "If there's a second way to the same end, add its amplitude, with its sign.",
    "Square the result to get the chance.",
    "Check 0°, 90° and 180°, and make sure the chances of all the results add up to 100 percent.",
  ],
  say: {
    ask: "If I tilt the machine by 90°, each spin is up half the time. So why do I find the middle state half the time, and both up only a quarter of the time?",
    points: ["For both up, each spin has to be up: ½ × ½", "There's only one way to get that", "You can get the middle state in two ways, because either spin can be the one that's down", "All the chances have to add up to 1"],
    model: "For both up, the first spin has to be up and so does the second, so that's one half times one half, a quarter. Both down works the same way. For the middle state, one spin is up and the other down, and it doesn't matter which. That gives you two ways to get there, so the chance is twice as large, one half. And a quarter, a half and a quarter add up to one, as they should.",
  },
  step: "Start with both up",
  before: { lesson: "spin-half", what: "that a spin tilted by θ stays up with the amplitude cos(θ/2)" },
  make: (r, level): Made | null => {
    const angle = r.pick(ANGLES), c = angle === 90 ? 0 : Math.cos((angle * Math.PI) / 180), half = Math.cos((angle * Math.PI) / 360), other = Math.sin((angle * Math.PI) / 360), one = half * half, turned = other * other, cosine = `(cos ${angle}° = ${num(round(c, 3))}.)`;
    const cText = c < -1e-9 ? `(${num(c)})` : num(round(c, 3));
    const work = (what: string, v: number) => [`${what} = ${num(v)}`];
    if (level === 1) {
      const what = r.pick(["A hydrogen atom is in the state up-up", "Two electrons both have their spins up", "An atom of muonium is in the state up-up", "Two half spins that act together as a spin one are both up"]), down = r.chance(0.35), value = 100 * (down ? turned * turned : one * one), front = down ? "1 −" : "1 +";
      if (value < 0.4) return null;
      return {
        question: `${what}. You check both spins along a line that's tilted by ${angle}°. What is the chance of finding both ${down ? "down" : "up"} along it, in percent? ${cosine}`,
        right: { value, why: `The amplitude is (${front} ${cText}) / 2 = ${num(down ? turned : one)}, and its square is ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (down ? turned : one), why: `That's the amplitude for both, and also the chance for a single spin. For both of them you have to square it.`, mistake: "not-squared", work: work(`(${front} ${cText}) / 2`, down ? turned : one) },
          { value: 100 * (down ? one * one : turned * turned), why: `That's the chance of finding both ${down ? "up" : "down"}. ${down ? "Flipping takes the minus sign." : "Staying up takes the plus sign."}`, mistake: "lost-sign" },
          { value: 100 * c * c, why: "You put the whole angle into the cosine, as you would for light behind a polarizing filter. That isn't right for one spin or for both.", mistake: "whole-angle", work: work(`cos² ${angle}°`, c * c) },
          { value: 50 * (1 - c * c), why: "That's the chance for the middle state, with one up and one down.", mistake: "stopped-early" },
        ],
        typed: { unit: "%", hint: `The amplitude for both ${down ? "down" : "up"} is (${front} cos θ)/2. Then square it.` },
        solution: [`A single spin ${down ? "flips" : "stays up"} with the amplitude ${down ? "−sin(θ/2)" : "cos(θ/2)"}.`, `Both have to do that, so multiply: ${down ? "sin²(θ/2) = (1 − cos θ)/2" : "cos²(θ/2) = (1 + cos θ)/2"} = (${front} ${cText}) / 2 = ${num(down ? turned : one)}.`, `Square it to get the chance: ${num(down ? turned : one)}² = ${num(value / 100)}, so ${num(value)}%.`],
        sense: angle === 90 ? "Sideways, each spin has an even chance, and ½ × ½ is a quarter." : down === angle < 90 ? `At 90° it's 25%. Here ${down ? "the machine is tilted less, so both down is less likely" : "the machine is tilted more, so both up is less likely"}.` : `At 90° it's 25%. Here ${down ? "the machine is tilted more, so both down is more likely" : "the machine is tilted less, so both up is more likely"}.`,
        proof: () => 100 * asked(KET.upup, [angle, angle])[down ? 3 : 0] ** 2,
      };
    }
    if (level === 2) {
      const kind = r.pick(["out", "in", "stay"] as const), s2 = 1 - c * c;
      if (kind === "stay") {
        const value = 100 * c * c;
        if (value < 0.5) return null;
        return {
          question: `Two half spins are in the middle state, up-down plus down-up over √2. They go through a machine that's tilted by ${angle}°. What is the chance of finding them in the tilted machine's middle state, in percent? ${cosine}`,
          right: { value, why: `There are four ways to get there, and their amplitudes add up to cos²(θ/2) − sin²(θ/2) = cos θ = ${num(c)}. The square is ${num(c * c)}.` },
          wrong: [
            { value: 100 * Math.abs(c), why: "That's the amplitude. Square it to get the chance.", mistake: "not-squared", work: work(`cos ${angle}°`, c) },
            { value: 100 * one * one, why: "You counted the ways in which both spins stay. But they can also both flip, and that leads to the middle state too.", mistake: "one-part-only", work: work("cos⁴(θ/2)", one * one) },
            { value: 100 * (one * one + turned * turned), why: "You squared first and added afterward. Nobody can tell the ways apart, so you add the amplitudes first, and the flipped ones come with a minus.", mistake: "lost-sign", work: work("cos⁴(θ/2) + sin⁴(θ/2)", one * one + turned * turned) },
            { value: 50 * s2, why: "That's the chance of going from the middle to both up, or to both down.", mistake: "stopped-early" },
          ],
          typed: { unit: "%", hint: "Either both spins stay, or both flip. What does each case bring, and with what sign?" },
          solution: ["Both spins can stay as they are, which gives cos(θ/2) × cos(θ/2). There are two ways to do that, and each has a ½ in front.", "Or both can flip, which gives sin(θ/2) × (−sin(θ/2)). There are two ways to do that as well.", `Together that's cos²(θ/2) − sin²(θ/2) = cos θ = ${num(c)}.`, `The chance is its square: ${num(c * c)}, so ${num(value)}%.`],
          sense: angle < 90 ? "At 0° it would be certain and at 90° impossible, so here it's in between." : "At 90° it's impossible, and at 180° it's certain again, because upside down the middle state is still the middle state.",
          proof: () => 100 * overlap(asked(KET.middle, [angle, angle]), KET.middle),
        };
      }
      const [from, to] = kind === "out" ? r.pick([["both up", "the tilted machine's middle state, up-down plus down-up over √2"], ["both down", "the tilted machine's middle state, up-down plus down-up over √2"]] as const) : r.pick([["the middle state, up-down plus down-up over √2", "both up"], ["the middle state, up-down plus down-up over √2", "both down"]] as const), value = 50 * s2;
      return {
        question: `Two half spins are ${kind === "out" ? from : `in ${from}`}. They go through a machine that's tilted by ${angle}°. What is the chance of finding ${kind === "out" ? `them in ${to}` : `${to} along the tilted line`}, in percent? ${cosine}`,
        right: { value, why: `There are two ways to get there, and together their amplitude is sin θ/√2, apart from the sign. The square is ½ sin² θ = ½ × (1 − ${num(c * c)}) = ${num(value / 100)}.` },
        wrong: [
          { value: value / 2, why: "You counted only one of the two ways. Either spin can be the one that flips.", mistake: "one-part-only", work: work("cos²(θ/2) × sin²(θ/2)", value / 200) },
          { value: 100 * Math.sqrt(value / 100), why: "That's the amplitude. Square it to get the chance.", mistake: "not-squared", work: work("sin θ/√2", Math.sqrt(value / 100)) },
          { value: 2 * value, why: "You left out the √2 of the middle state. Each of the two ways has a 1/√2, so the square has a ½.", mistake: "one-part-only", work: work("sin² θ", s2) },
          { value: 100 * one * one, why: `That's the chance that both spins stay as they are.`, mistake: "stopped-early", work: work("cos⁴(θ/2)", one * one) },
        ],
        typed: { unit: "%", hint: "One spin stays and the other flips. In how many ways can that happen? Add the amplitudes, then square." },
        solution: ["One spin has to stay, with cos(θ/2), and the other has to flip, with sin(θ/2). You can ignore the sign, because it's the same for both ways.", "Either the first or the second can be the one that flips. That makes two ways, each with the 1/√2 of the middle state.", "Add them: 2 cos(θ/2) sin(θ/2) / √2 = sin θ/√2.", `Square: ½ sin² θ = ½ × (1 − cos² θ) = ½ × (1 − ${num(c * c)}) = ${num(value / 100)}, so ${num(value)}%.`],
        sense: angle === 90 ? "At 90° it's 50%, the most it can ever be." : "At 90° it's 50%, the most it can ever be. At 0° and 180° it's zero.",
        proof: () => { const start = from === "both up" ? KET.upup : from === "both down" ? KET.downdown : KET.middle, end = kind === "out" ? KET.middle : to === "both up" ? KET.upup : KET.downdown; return 100 * overlap(asked(start, [angle, angle]), end); },
      };
    }
    if (r.chance(0.5)) {
      const kind = r.pick(["opposite", "alike", "up"] as const), value = 100 * { opposite: one, alike: turned, up: turned / 2 }[kind], names = r.some(PEOPLE, 2);
      if (value < 0.5) return null;
      const ask = { opposite: "that one finds up and the other finds down, each along the line of their own machine", alike: "that both find the same, up and up or down and down, each along the line of their own machine", up: "that both find up, each along the line of their own machine" }[kind];
      return {
        question: `Two half spins are in the singlet. One flies to ${names[0]} and the other to ${names[1]}, and each of them checks one spin. But ${names[1]}'s machine is tilted by ${angle}° compared with ${names[0]}'s. What is the chance ${ask}, in percent? ${cosine}`,
        right: { value, why: `If ${names[0]} finds up, the other spin is down along ${names[0]}'s line. Along the tilted line it's down with a chance of cos²(θ/2) = ${num(one)} and up with sin²(θ/2) = ${num(turned)}.${kind === "up" ? ` And ${names[0]} only finds up half the time.` : ""}` },
        wrong: [
          { value: kind === "up" ? 25 : 50, why: "You treated them like two coins that know nothing about each other. But in the singlet the second result depends on the first.", mistake: "misread-pair" },
          ...(kind === "opposite" ? [{ value: 100, why: "They're always opposite when you check both along the same line. Here the two lines are different.", mistake: "misread-pair" }] : []),
          { value: kind === "opposite" ? 100 * c * c : kind === "alike" ? 100 * (1 - c * c) : 50 * (1 - c * c), why: "You used the whole angle between the two machines. For a half spin you need half of it.", mistake: "whole-angle", work: work(kind === "opposite" ? `cos² ${angle}°` : kind === "alike" ? `sin² ${angle}°` : `½ sin² ${angle}°`, kind === "opposite" ? c * c : kind === "alike" ? 1 - c * c : (1 - c * c) / 2) },
          kind === "up" ? { value: 100 * turned, why: `That's the chance for ${names[1]} once ${names[0]} has found up. But ${names[0]} only finds up half the time.`, mistake: "one-part-only", work: work("sin²(θ/2)", turned) } : { value: 100 - value, why: `That's the chance of the ${kind === "opposite" ? "same" : "opposite"} result.`, mistake: "stopped-early" },
        ],
        typed: { unit: "%", hint: `Suppose ${names[0]} finds up. Which way does the other spin point now, along ${names[0]}'s line? And how does that look along the tilted line?` },
        solution: [
          "In the singlet neither spin has a direction of its own. The first result is up or down with equal chance.",
          `Say ${names[0]} finds up. Then the other spin is certainly down along that same line.`,
          `${names[1]} checks it along a line tilted by ${angle}°. There it's down with a chance of cos²(θ/2) = (1 + ${cText}) / 2 = ${num(one)}, and up with ${num(turned)}.`,
          { opposite: `So the chance that they're opposite is ${num(one)}. If ${names[0]} finds down, everything is reversed and the chance is the same.`, alike: `So the chance that they match is ${num(turned)}. If ${names[0]} finds down, everything is reversed and the chance is the same.`, up: `For both up, ${names[0]} has to find up, ½, and then so does ${names[1]}, ${num(turned)}: ½ × ${num(turned)} = ${num(turned / 2)}.` }[kind],
        ],
        sense: `Test the extremes. If both machines are set the same way, the results are always opposite. If one is upside down, they always match. ${angle}° is in between.`,
        proof: () => { const [uu, ud, du, dd] = asked(KET.singlet, [0, angle]).map((a) => 100 * a * a); return { opposite: ud + du, alike: uu + dd, up: uu }[kind]; },
      };
    }
    const three = [1, 0, 0, 0, 0, 0, 0, 0], kind = r.pick(["all", "one", "none"] as const), value = 100 * { all: one ** 3, one: 3 * one * one * turned, none: turned ** 3 }[kind];
    if (value < 0.5) return null;
    return {
      question: `Three half spins that all point up act together as a spin 3/2. They go through a machine that's tilted by ${angle}°. What is the chance of finding ${{ all: "all three up", one: "two of them up and one down, no matter which one,", none: "all three down" }[kind]} along the tilted line, in percent? ${cosine}`,
      right: { value, why: { all: `Each one stays up with a chance of (1 + cos θ)/2 = ${num(one)}, and all three have to: ${num(one)}³ = ${num(one ** 3)}.`, one: `Two stay up and one flips: ${num(one)} × ${num(one)} × ${num(turned)}. Any of the three can be the one that flips, so it's 3 times that.`, none: `Each one flips with a chance of (1 − cos θ)/2 = ${num(turned)}, and all three have to: ${num(turned)}³ = ${num(turned ** 3)}.` }[kind] },
      wrong: [
        ...(kind === "one" ? [{ value: value / 3, why: "You counted one way. Any of the three spins can be the one that flips.", mistake: "one-part-only", work: work(`${num(one)}² × ${num(turned)}`, value / 300) }] : [{ value: 100 * (kind === "all" ? one : turned), why: "That's the chance for a single spin. All three have to do it.", mistake: "one-part-only", work: work(kind === "all" ? "cos²(θ/2)" : "sin²(θ/2)", kind === "all" ? one : turned) }]),
        { value: 100 * (kind === "one" ? 2 * one * turned : (kind === "all" ? one : turned) ** 2), why: "That's the result for two spins, which make a spin one. Here there are three.", mistake: "one-part-only", work: work(kind === "one" ? `2 × ${num(one)} × ${num(turned)}` : `${num(kind === "all" ? one : turned)}²`, kind === "one" ? 2 * one * turned : (kind === "all" ? one : turned) ** 2) },
        { value: 100 * (kind === "all" ? c ** 6 : kind === "one" ? 3 * c ** 4 * (1 - c * c) : (1 - c * c) ** 3), why: "You used the whole angle for each spin. A half spin takes half the angle.", mistake: "whole-angle" },
        { value: 100 * (kind === "all" ? turned ** 3 : kind === "one" ? 3 * turned * turned * one : one ** 3), why: `That's the chance for ${kind === "all" ? "all three down" : kind === "one" ? "one up and two down" : "all three up"}. ${kind === "one" ? "Count again how many of them stay up." : "Staying up takes the plus sign, flipping the minus sign."}`, mistake: "lost-sign" },
      ],
      typed: { unit: "%", hint: "Start with one spin: it's up along the line with (1 + cos θ)/2 and down with (1 − cos θ)/2. Then multiply, and count the ways." },
      solution: [
        `A single spin stays up with a chance of (1 + ${cText}) / 2 = ${num(one)} and flips with ${num(turned)}.`,
        kind === "one" ? `Say the first and second stay up and the third flips: ${num(one)} × ${num(one)} × ${num(turned)} = ${num(one * one * turned)}.` : `All three have to ${kind === "all" ? "stay up" : "flip"}, so multiply: ${num(kind === "all" ? one : turned)}³ = ${num(value / 100)}.`,
        kind === "one" ? `The second or the first could also be the one that flips, so it's three times as much: ${num(value / 100)}.` : "There's only one way to get this result, so there's nothing to add.",
        `In percent that's ${num(value)}.`,
      ],
      sense: `The four possible results, with three, two, one or no spins up, have ${num(100 * one ** 3)}, ${num(300 * one * one * turned)}, ${num(300 * one * turned * turned)} and ${num(100 * turned ** 3)} percent, and together that makes 100. You can build any spin from halves in the same way.`,
      proof: () => { let sum = 0; asked(three, [angle, angle, angle]).forEach((a, k) => { const downs = (k & 1) + ((k >> 1) & 1) + (k >> 2); if (downs === { all: 0, one: 1, none: 3 }[kind]) sum += a * a; }); return 100 * sum; },
    };
  },
};

export const coach: LessonCoach = {
  lesson: "hyperfine", mistakes, ideas: [twoSpins, threeAndOne, gapToWave, fieldLevels, weakField, manyAtoms, shiftSpeed, halvesTogether],
  questions: {
    // How many combinations are there for two spins that are each up or down?
    "1tnxgjx": {
      idea: "two-spins", level: 1, options: [{ mistake: "counting", work: ["up or down: 2"] }, null, { mistake: "counting", work: ["2 × 2 = 4, and each pair counted in two orders: 8"] }],
      solution: ["If the electron is up, the proton can still be up or down. That's two states, up-up and up-down.", "If the electron is down, the proton again has both choices, which gives down-up and down-down.", "So there are 2 × 2 = 4, because each choice for one spin goes with each choice for the other."],
      sense: "With three spins it would be 2 × 2 × 2 = 8. Every extra spin doubles the list, which is why it's so hard to calculate what many spins do together.",
    },
    // Try the machines. What does σex σpx make of up-up?
    "1s13vud": {
      idea: "two-spins", level: 1, options: [{ mistake: "mixed-tables", work: ["σez σpz leaves up-up as it is."] }, { mistake: "mixed-tables", work: ["σey gives i, σpy gives i, and i × i = −1."] }, null],
      solution: ["Read the letters: e is for the electron, p is for the proton, and x tells you what to do.", "σex flips the electron from up to down. The x table doesn't bring any factor.", "σpx flips the proton in the same way.", "Now both are down with nothing in front, so you get down-down."],
      sense: "If you do it twice, you're back at up-up. That has to be true, because every σ gives 1 when it acts twice.",
    },
    // Somebody sets the electron up and the proton down. Is the atom now in its lowest state?
    "1i33yx1": {
      idea: "three-and-one", level: 2, options: [{ mistake: "opposite-is-lowest" }, { mistake: "one-part-only", work: ["The sum of up-down and down-up is at A, among the highest.", "Up-down is a part of that sum."] }, null],
      solution: [
        "Let H act on up-down. It gives 2A times down-up minus A times up-down, so up-down feeds down-up.",
        "A state that feeds another one doesn't stay as it is, so it has no definite energy.",
        "The states with a definite energy are the sum of the two, at A, and their difference, at −3A.",
        "Up-down is half of each, because if you add the sum and the difference, down-up cancels. So the average energy is ½ × A + ½ × (−3A) = −A.",
        "The two halves run at different rates, so after a while you find down-up, and then up-down again.",
      ],
      sense: "It's like ammonia when you put the nitrogen on one side. That wasn't a state of definite energy either.",
    },
    // The two levels lie at A and −3A. The gap between them is 5.87 millionths of an eV.
    pvk77l: {
      idea: "three-and-one", level: 1,
      typed: [
        { value: 5.87, why: "That's the whole gap, from the lower level to the upper one. Zero is somewhere in between, so only part of the gap is below it.", mistake: "gap-for-level", work: ["the gap is 5.87"] },
        { value: 1.4675, why: "That's A, the height of the upper level above zero. The lower one is three times as far from zero.", mistake: "gap-for-level", work: ["5.87 / 4 = 1.4675"] },
        { value: 2.935, why: "You put zero in the middle of the gap. But three states go up and only one goes down, so that one has to go three times as far.", mistake: "gap-for-level", work: ["5.87 / 2 = 2.935"] },
        { value: 1.957, why: "You divided the gap by three. But the gap is 4A, three below zero and one more above it.", mistake: "one-part-only", work: ["5.87 / 3 = 1.957"] },
      ],
      solution: ["The upper level is at A and the lower one at −3A, so the gap between them is 4A.", "So 4A = 5.87, and A = 5.87 / 4 = 1.4675 millionths of an eV.", "The lower level is 3A below zero: 3 × 1.4675 = 4.40 millionths of an eV."],
      sense: "Three states go up by 1.4675, which makes 4.40, and one state goes down by 4.40. Together that's zero, just as the diagonal of the table says.",
    },
    // The frequency is 1,420 MHz. What is the wavelength in cm? (30,000 ÷ MHz.)
    "17fk85s": {
      idea: "gap-to-wave", level: 1,
      typed: [
        { value: 0.0473, why: "The fraction is upside down. A high frequency has to give a short wave, so the frequency belongs on the bottom.", mistake: "upside-down", work: ["1,420 / 30,000 = 0.0473"] },
        { value: 211, why: "300,000 is the speed of light in kilometers per second. With megahertz and centimeters, the number is 30,000.", mistake: "unit-slip", work: ["300,000 / 1,420 = 211"] },
        { value: 42600000, why: "You multiplied. But if more waves leave in the same second, they have to be shorter.", mistake: "upside-down", work: ["30,000 × 1,420 = 42,600,000"] },
      ],
      solution: ["In one second light travels 30,000 million centimeters.", "In that second 1,420 million waves leave, one behind the other, and they have to fit into that distance.", "30,000 / 1,420 = 21.1 centimeters for each wave."],
      sense: "That's a little longer than your hand. A wire mesh with holes a few centimeters wide still works as a mirror for it.",
    },
    // Measure all energies in units of A, so the link of the mixed pair is 2. In some field D is 1.5.
    "7e5pm": {
      idea: "field-levels", level: 1,
      typed: [
        { value: 2.5, why: "2.5 is the long side of the triangle, the distance from the middle of the pair, and the middle is at −1. (If you just added, −1 + 2 + 1.5 gives 2.5 too, but the link and D don't add up like that.)", mistake: "stopped-early", work: ["√(4 + 2.25) = √6.25 = 2.5"] },
        { value: -3.5, why: "That's the lower level. For the upper one the root counts with a plus.", mistake: "lost-sign", work: ["−1 − 2.5 = −3.5"] },
        { value: 5.25, why: "You left out the root. 6.25 is the square of the long side.", mistake: "stopped-early", work: ["−1 + 6.25 = 5.25"] },
        { value: 1, why: "That's where the level was without a field. The field pushes it up a little.", mistake: "one-part-only", work: ["−1 + √4 = 1"] },
        { value: 0.5, why: "That's up-down's own number on the diagonal. The link pushes the level higher still.", mistake: "one-part-only", work: ["−1 + 1.5 = 0.5"] },
      ],
      solution: ["The link, 2, and the field's part, D = 1.5, are the short sides of a right triangle.", "The long side is √(2² + 1.5²) = √6.25 = 2.5.", "The middle of the pair is at −1, because both states have −A on the diagonal.", "The upper level is at −1 + 2.5 = 1.5, in units of A."],
      sense: "Without a field it was at 1. The field has only pushed it up by 0.5, even though D is 1.5, because a mixed level starts out flat.",
    },
    // In a very weak field, how do the four levels behave?
    "1djh9co": {
      idea: "weak-or-strong", level: 2, options: [null, { mistake: "treats-alike" }, { mistake: "treats-alike" }],
      solution: [
        "For each state, ask which way its electron points, because the proton's magnet is 658 times weaker.",
        "In up-up the electron is up, so the level rises in step with the field. Down-down sinks by the same amount.",
        "In the sum and the difference the electron is half up and half down. On average there's no magnet, so at first those levels stay where they are.",
        "The formula agrees: −A ± √(4A² + D²) hardly changes as long as D is small.",
      ],
      sense: "In the triplet, one state goes up, one stays and one goes down, which is just what a spin one does in a field.",
    },
    // Why can we hear the hydrogen in the galaxy when each atom takes millions of years to send its wave?
    s0a1j9: {
      idea: "many-atoms", level: 1, options: [null, { mistake: "must-be-hurried" }, { mistake: "must-be-hurried" }],
      solution: ["11 million years is the average for one atom. Some send earlier and some later, and nobody knows which one will be next.", "Hydrogen with the mass of the Sun has more than 10⁵⁷ atoms, and three quarters of them can send.", "Divide by 3.5 × 10¹⁴ seconds, and you find that more than 10⁴² photons leave every second.", "So nothing has to hurry the atoms. There are enough of them."],
      sense: "Most of the waves we pick up tonight left long ago, before there were radio telescopes, so nothing we do here can have made the atoms send.",
    },
    // A gas cloud is heard at 1 megahertz below 1,420 megahertz.
    "156vl9j": {
      idea: "shift-speed", level: 1,
      typed: [
        { value: 300, why: "You compared the shift with 1,000 megahertz, but the line is at 1,420.", mistake: "unit-slip", work: ["300,000 / 1,000 = 300"] },
        { value: 0.000704, why: "That's the fraction of the speed of light. Multiply it by 300,000 km/s to get the speed.", mistake: "stopped-early", work: ["1 / 1,420 = 0.000704"] },
        { value: 299789, why: "You compared the whole frequencies. The speed goes with the difference between them.", mistake: "stopped-early", work: ["300,000 × 1,419 / 1,420 = 299,789"] },
        { value: 426000000, why: "You multiplied by 1,420. But the shift is only a small part of the frequency, so the speed has to be a small part of the speed of light.", mistake: "upside-down", work: ["300,000 × 1,420 = 426,000,000"] },
      ],
      solution: ["The line has shifted by 1 megahertz out of 1,420, which is a fraction of 1/1,420.", "The speed is the same fraction of the speed of light: 300,000 / 1,420 = 211 km/s.", "The frequency is lower, so the waves arrive less often, and the cloud is moving away."],
      sense: "The Sun goes around the center of the galaxy at about 220 km/s, so this is a normal speed there.",
    },
    // An atom is in the state up-up. You check both spins along a line tilted by 60°.
    in56t8: {
      idea: "halves-together", level: 1,
      typed: [
        { value: 75, why: "That's the amplitude for both, and also the chance for a single spin. For both up you have to square it.", mistake: "not-squared", work: ["(1 + 0.5) / 2 = 0.75"] },
        { value: 25, why: "You put the whole angle into the cosine: cos² 60° = 0.25. A half spin takes half the angle.", mistake: "whole-angle", work: ["cos² 60° = 0.25"] },
        { value: 6.25, why: "That's the chance of finding both down. For both up the cosine comes with a plus.", mistake: "lost-sign", work: ["(1 − 0.5) / 2 = 0.25", "0.25² = 0.0625"] },
        { value: 37.5, why: "That's the chance for the middle state, with one up and one down.", mistake: "stopped-early", work: ["½ × sin² 60° = ½ × 0.75 = 0.375"] },
        { value: 50, why: "That's cos 60° itself. The amplitude for both up is (1 + cos θ)/2, and you still have to square it.", mistake: "whole-angle", work: ["cos 60° = 0.5"] },
      ],
      solution: ["One spin tilted by 60° stays up with the amplitude cos 30° = 0.866.", "Both have to stay up, so multiply: 0.866 × 0.866 = 0.75, which is the same as (1 + cos 60°)/2.", "That's still an amplitude. The chance is its square: 0.75 × 0.75 = 0.5625, so 56.25%."],
      sense: "The middle state has 37.5% and both down has 6.25%, so all three together make 100%.",
    },
  },
};
