import { fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "counting", habit: "sums", name: "Lost count of the states",
    thinking: "When states are counted, a lot can slip: the choices of one spin are taken for all, two numbers are added that have to be multiplied, one thing is counted twice, or levels are counted where states are meant. With twos it is hard to notice, for 2 + 2 and 2 × 2 give the same.",
    why: [
      "Take numbers that are not both two. With 3 shirts and 5 pairs of trousers you can dress in 15 ways, not in 8. Each shirt goes with each pair of trousers.",
      "And write the list once. Up-down says all there is to say: the first is up, the second is down. Naming the second one first gives no new state. Then mark in the list which states belong to which level: three to the upper one, one to the lower.",
    ],
    fix: "Write the first rows of the list and see how often each choice of the one meets each choice of the other. Then multiply. Count states, not levels.",
    always: "Each choice of the one goes with each choice of the other: multiply.",
  },
  {
    id: "mixed-tables", habit: "names", name: "Mixed up the three tables",
    thinking: "Three small tables with nearly the same name, and each does something else. You knew that one of them turns a spin over and one of them brings a minus sign, and you gave the job to the wrong one.",
    why: [
      "Tie each job to the line it belongs to. The z table asks about the up-and-down line, so an up stays up and a down stays down. Only the down gets a minus sign.",
      "The x and y tables ask about lines across. A spin that is up has no definite direction there, and these tables turn it over. To tell the two apart, y carries the i.",
    ],
    fix: "Before you begin, write three short lines: x swaps. y swaps with i or −i. z keeps, with a minus for down.",
    always: "x swaps, y swaps with an i, z keeps and marks the down.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a sign on the way",
    thinking: "The sizes are right, and one sign went the other way. There are many of them here: the minus from i × i, the minus of a spin that is down, the two signs in front of a root, and coming or going for a cloud. One slips through easily.",
    why: [
      "A sign decides which level is the lowest. With A + 2A instead of −A + 2A the sum would lie at 3A, high above up-up. But then the four levels would no longer add up to zero, as the diagonal of the table says they must.",
      "So there is a check that costs ten seconds. Add all levels and see whether you get the sum of the diagonal. Or ask in plain words whether the answer should be above or below.",
    ],
    fix: "Write every sign down, also the ones that feel certain. At the end ask in words: above or below, toward us or away?",
    always: "Say before you calculate whether the answer lies above or below.",
  },
  {
    id: "opposite-is-lowest", habit: "everyday", name: "Took up-down for the lowest state",
    thinking: "Opposite spins have the lower energy, and up-down has opposite spins. So up-down should be the bottom. With two compass needles that would be right: they swing into the best position and stay there.",
    why: [
      "Look at the table. Up-down feeds down-up with the strength 2A. A state that feeds another one does not keep its amplitude, so it cannot be a state of definite energy. In ammonia you met the same: the nitrogen on one side does not stay there.",
      "The average energy tells it too. For up-down it is −A. The lowest level lies at −3A, far below. Only the difference of up-down and down-up gets there, because in it the trading helps.",
    ],
    fix: "Ask of each state whether it feeds another one. If it does, add and subtract the two, and look for the levels there.",
    always: "If a state feeds another, it is not a level. Add and subtract the two.",
  },
  {
    id: "gap-for-level", habit: "names", name: "Mixed up a gap with a level",
    thinking: "Several numbers belong to the same two levels: the gap 4A, the link 2A, A itself for the upper level, and 3A below zero for the lower one. They all sound alike, and you took one of them for another.",
    why: [
      "Think of a house. The floor of the first story is 1 m above the street, and the cellar floor is 3 m below it. The stairs between them are 4 m long. None of these three numbers can stand for another one.",
      "The levels are heights, counted from zero. The gap is the length of the stairs. A photon pays for the stairs, so its energy is the gap. It knows nothing of where zero is.",
    ],
    fix: "Draw a line for zero, a line at A and a line at −3A. Then write 4A beside the arrow between them, and point at what is asked.",
    always: "Draw zero, A and −3A. A photon carries the whole step between them.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left one part out",
    thinking: "You used the part that stands out, and it is right as far as it goes. A quieter one was forgotten: the number on the diagonal beside the link, a second way to the same end, the three quarters, or our own motion.",
    why: [
      "Try your way on a case that you know. Without a field the mixed pair must lie at A and −3A. If you count only the links, you get 2A and −2A. So the −A on the diagonal has to be in it as well.",
      "Or put the magnet of one spin to zero in your mind. If your answer does not notice, something that acts has been left out.",
    ],
    fix: "Make the list of everything that plays a part, before the first sum. At the end touch each item once more.",
    always: "List all the parts first, and touch each one again at the end.",
  },
  {
    id: "plain-adding", habit: "adding", name: "Added where a triangle belongs",
    thinking: "The link pushes the two levels apart, and the field pushes them apart as well. So it seems that the two pushes add up, like two prices. When one of them is zero, that even gives the right answer.",
    why: [
      "Put it into the equation of the pair. With a link of 2 and D = 1.5, plain adding gives a push of 3.5. But (E + 1)² has to be 2² + 1.5² = 6.25, and 3.5² is 12.25. With 2.5 it fits.",
      "You can also see it in the graph. The two mixed levels start out flat. If the pushes added plainly, they would leave with a kink, straight up and straight down from the first moment.",
    ],
    fix: "Square the link, square D, add, and take the root. That is the long side of the right triangle.",
    always: "Link and difference: square, add, take the root.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Gave a number from the way",
    thinking: "What you found is true, and you may well need it. After some work it feels like the end. But it is not yet, or not quite, the thing that the question asks for.",
    why: [
      "Say in words what you have. \"The root is 2.5\" tells how far each level lies from the middle of the pair. The middle is at −1. So no level is at 2.5.",
      "Or the share of a frequency. That a line is shifted by one part in 1,420 is a fine result, but nobody can drive at one part in 1,420. It becomes a speed when you multiply it by the speed of light.",
    ],
    fix: "Name your number and its unit. Then read the last sentence of the question again.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right two numbers, and put the wrong one on top, or multiplied where you should divide. When both numbers are strange, such as megahertz and years, nothing warns you.",
    why: [
      "Ask what happens if one number gets huge. A very quick wave has no time to run far before the next crest comes, so a high frequency must give a short wave. If your way makes it long, it is upside down.",
      "The same with waiting. If every atom waits longer, fewer of them send in each second. So the waiting time belongs below the line.",
    ],
    fix: "Say in words: more of this gives more or less of that? Then put it above or below the line.",
    always: "Make one number huge and see if the answer goes the right way.",
  },
  {
    id: "unit-slip", habit: "units", name: "Mixed up the size of the units",
    thinking: "Megahertz and hertz, years and seconds, centimeters and meters: the numbers look the same whether the unit is large or small. You put them together as they stood.",
    why: [
      "Eleven million years sounds like 1.1 × 10⁷. In seconds it is 3.5 × 10¹⁴, thirty million times more. If you ask for photons in one second, the waiting time has to be in seconds as well.",
      "The short way 30,000 ÷ MHz has its units built in. It gives centimeters, because light runs 30,000 million centimeters a second and a megahertz is a million a second.",
    ],
    fix: "Write the unit beside every number, and turn all of them into one family before you divide.",
    always: "Write the unit beside each number before you put them together.",
  },
  {
    id: "treats-alike", habit: "limits", name: "Let them all change alike",
    thinking: "Without a field the three triplet states lie at one height, and it is natural to think of them as a family that stays together. Then whatever comes should move all three alike, or even all four.",
    why: [
      "They have the same energy only because no direction in space is special. A field is a special direction. Up-up has its electron one way, down-down the other way. What costs energy for the one saves energy for the other.",
      "Think of four people standing on a level floor. As long as it is level, all have the same height. Tilt the floor, and the ones at the ends go up and down while those in the middle hardly move.",
    ],
    fix: "Go through the states one by one. For each ask which way its magnet points, on average, compared with the field.",
    always: "Take each state by itself and ask how its magnet stands to the field.",
  },
  {
    id: "must-be-hurried", habit: "cause", name: "Looked for something that hurries the atoms",
    thinking: "Eleven million years is so long that it seems nothing could ever be heard. So something must help: the cold, a telescope, a push from outside. In daily life rare things do need a reason to happen now.",
    why: [
      "Think of a lottery where one ticket in ten million wins. You may play all your life and win nothing. But with fifty million tickets sold there are about five winners every week, and nobody has made any ticket luckier.",
      "It is the same here. The time of 11 million years is an average for one atom. Take 3.5 × 10¹⁴ atoms, which is less than a billionth of a gram, and about one of them sends in every second.",
    ],
    fix: "Multiply the small chance of one by the number of all. Only then say whether it is rare.",
    always: "Rare for one is not rare for all: multiply by how many there are.",
  },
  {
    id: "not-squared", habit: "scaling", name: "Forgot the square",
    thinking: "You found the amplitude, and it looks like a chance already, because it lies between 0 and 1. One step is still missing, and it is a step that does not announce itself.",
    why: [
      "Test it at 90°. The three amplitudes for a tilted spin one are ½, −0.71 and ½. They cannot be chances: one is below zero, and together they make 0.29. Squared they are ¼, ½ and ¼, and that is 1.",
      "Whenever you list all the ends that are possible, their chances have to add up to 1. Amplitudes do not do that.",
    ],
    fix: "Write \"amplitude\" or \"chance\" beside every number. Between the two there is always a square.",
    always: "Amplitude first, then the square. All chances together make 1.",
  },
  {
    id: "whole-angle", habit: "limits", name: "Used the whole angle for a half spin",
    thinking: "For an arrow, the part along a tilted line goes with the cosine of the tilt. For light behind a filter it is the same. So you put the whole angle into the cosine for a spin as well.",
    why: [
      "Try 180°. Turn the machine upside down, and a spin that was up is certainly down for it. With cos 180° = −1, squared, it would be up with certainty. With half the angle you get cos 90° = 0, and that is right.",
      "Try 90° too. The whole angle would say that it is never up. But a spin asked sideways is up half of the time, and cos² 45° is ½.",
    ],
    fix: "For each spin one half take cos² and sin² of half the tilt. The whole angle returns by itself when two halves are put together.",
    always: "One half spin, half the angle. Test it with a machine upside down.",
  },
  {
    id: "misread-pair", habit: "picture", name: "Misread the linked pair",
    thinking: "The pair without a direction is hard to picture. Either you think of two coins that know nothing of each other, or of two answers that are opposite whatever you ask. Each picture is right in one case and wrong in the others.",
    why: [
      "Two coins would come up alike half of the time. But if both spins of the singlet are checked along one line, they are never alike, however often you try.",
      "And if you check them along two different lines? When the second machine stands upside down, \"opposite\" turns into \"alike\", every time. So in between the chance must slide from the one to the other. It follows half the angle between the two machines.",
    ],
    fix: "Let the first answer settle the second spin: it is now certainly the other way along that same line. Then ask how it looks along its own line.",
    always: "After the first answer the partner points the other way. Go on from there.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of the one, twice as much of the other. It is so often right that you did not stop to ask how this rule goes: with the square, the cube, or a wave that turns around.",
    why: [
      "Shrink a cloud to half its width. It gets half as wide, half as high and half as deep. So the same electron sits in an eighth of the room, and the cloud is eight times as thick, not twice.",
      "Or let light spread. At twice the distance it covers a sphere with four times the surface, so a dish catches a quarter.",
    ],
    fix: "Double one thing in the rule and work it out before and after. Then you see how it really grows.",
    always: "Ask first: evenly, with the square, or with the cube?",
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
  return `The ${who} is ${WORD[spin]}. ${t === "x" ? `${s} turns it over to ${to}, without any factor.` : t === "y" ? `${s} turns it over to ${to} and gives ${spin ? "−i" : "i"}.` : spin ? `${s} leaves it down and gives a minus sign.` : `${s} leaves it just as it is.`}`;
};
const NUCLEI = [["deuterium, the heavy hydrogen", 3], ["lithium-7", 4], ["lithium-6", 3], ["sodium", 4], ["potassium", 4], ["rubidium-87", 4], ["rubidium-85", 6], ["cesium", 8], ["copper", 4], ["gold", 4], ["potassium-40", 9]] as const;

const twoSpins: Idea = {
  id: "two-spins", name: "What the tables do to two spins",
  spot: "States are counted, or one of the tables σx, σy and σz acts on up-up, up-down, down-up or down-down.",
  teach: [
    "Put two coins on the table, a large one for the electron and a small one for the proton, both heads up. Now you have three kinds of moves. Move x: turn a coin over. Move y: turn it over and write a note, i if it was heads and −i if it was tails. Move z: leave the coin, and write a minus if it shows tails. That is all that the three tables do.",
    "The letter e or p only says which coin the move is for. So σex σpx means: turn the large coin over, and turn the small one over. Nothing is written down. From two heads you get two tails.",
    "At the end multiply the notes. If both coins showed heads, move y on both gives i × i = −1. If one showed heads and one tails, it gives i × (−i) = +1. This one difference in sign is the reason why up-up and up-down behave so differently.",
    "And the dot product? Do x on both, then y on both, then z on both, each time from the start, and add the three results. Every number in the large table comes from this.",
  ],
  plan: [
    "Write the state as two words, the electron first.",
    "Take the table for the electron. Does it turn the spin over? Which factor does it give?",
    "Do the same for the proton, with its own table.",
    "Multiply the factors. i × i = −1 and i × (−i) = +1.",
    "If several products are added, do each one from the start and add at the end.",
  ],
  say: {
    ask: "Why does σe·σp leave up-up alone, but turn up-down partly into down-up?",
    points: ["The x part and the y part both turn the two spins over", "On up-up they have opposite signs and cancel", "On up-down they have the same sign and add", "The z part turns nothing over"],
    model: "The dot product has three parts. The x part and the y part both turn the two spins over, and the z part only gives a sign. On up-up the y part brings i times i, which is minus one, so it cancels the x part and nothing is turned. On up-down it brings i times minus i, which is plus one. So the two add up, and down-up comes out twice.",
  },
  step: "Two sets of little tables",
  before: { lesson: "more-two-states", what: "the three tables σx, σy and σz, and what each one does to a single spin" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.3)) {
        const [atom, ways] = r.pick(NUCLEI), all = 2 * ways, table = r.chance(0.4);
        return {
          question: `In an atom of ${atom}, the nucleus can stand in ${ways} ways along a line. The outer electron can be up or down. ${table ? "The Hamiltonian for the two spins is a table. How many numbers does it have, counting the zeros?" : "How many base states do the two make together?"}`,
          right: { value: table ? all * all : all, why: table ? `There are 2 × ${ways} = ${all} base states, and each can be fed by each: ${all} × ${all} = ${all * all}.` : `Each of the 2 ways of the electron goes with each of the ${ways} ways of the nucleus: 2 × ${ways} = ${all}.` },
          wrong: [
            { value: table ? (2 + ways) ** 2 : 2 + ways, why: `You added 2 and ${ways}. But each way of the electron can go with each way of the nucleus.`, mistake: "counting", work: [`2 + ${ways} = ${2 + ways}`, ...(table ? [`${2 + ways} × ${2 + ways} = ${(2 + ways) ** 2}`] : [])] },
            table ? { value: all, why: `${all} is the number of states. The table has a row and a column for each of them.`, mistake: "stopped-early", work: [`2 × ${ways} = ${all}`] } : { value: ways, why: "These are the ways of the nucleus alone. The electron doubles them.", mistake: "one-part-only" },
            table ? { value: ways * ways, why: "That is the table for the nucleus alone. The electron doubles the number of states.", mistake: "one-part-only", work: [`${ways} × ${ways} = ${ways * ways}`] } : { value: 2 * all, why: "Here every pair is counted twice, once in each order. Electron up with nucleus down is one state, whichever you name first.", mistake: "counting", work: [`2 × 2 × ${ways} = ${2 * all}`] },
          ],
          typed: { unit: table ? "numbers" : "states", hint: "Take the electron up. How many ways are there for the nucleus? And with the electron down?" },
          solution: [`Let the electron be up. Then the nucleus still has all its ${ways} ways.`, `Let it be down, and the nucleus has ${ways} ways again. Together that is 2 × ${ways} = ${all} base states.`, ...(table ? [`The table has one row and one column for each state: ${all} × ${all} = ${all * all} numbers.`] : [])],
          sense: table ? "For hydrogen it was 4 × 4 = 16. Most of the numbers are zero there, and here too." : `Without a field they lie in only two levels, with ${ways + 1} and ${ways - 1} states. In hydrogen that is 3 and 1.`,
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
        ? r.pick([`What does σe${e} σp${p} make of ${start}?`, `An atom is in the state ${start}, the electron named first. First σp${p} acts on it, and then σe${e}. What comes out?`, `In a long calculation σe${e} σp${p} has to act on ${start}. What do you write down?`])
        : r.pick([`Only ${e ? `σe${e}` : `σp${p}`} acts on ${start}, with the electron named first. What comes out?`, `What does ${e ? `σe${e}` : `σp${p}`} alone make of ${start}?`]);
      return {
        question: ask,
        right: { text: right, value: right, why: e && p ? `${f && g ? `The factors are ${FACTOR[f]} and ${FACTOR[g]}, together ${FACTOR[(f + g) % 4]}.` : f || g ? `Only one of the two brings a factor, ${FACTOR[f || g]}.` : "Neither of the two brings a factor."} The spins end as ${right.toLowerCase().replace(/^(minus |−?i times )/, "")}.` : `It works on the ${e ? "electron" : "proton"} only, and the other spin stays as it is.` },
        wrong: [
          ...(hasY ? [{ text: run(e, p, "i"), value: run(e, p, "i"), why: "The spins are right. But a y table also gives a factor, i for a spin that was up and −i for one that was down.", mistake: "mixed-tables", work: ["y turns the spin over, just as x does."] }] : []),
          { text: run(e, p, "minus"), value: run(e, p, "minus"), why: hasY || hasZ ? "One sign is lost. Go through the factors again: i or −i from y, and a minus from z when the spin is down." : "The x tables turn spins over and give no factor at all, so there is no minus sign.", mistake: "lost-sign" },
          ...(e && p ? [{ text: run(e, null), value: run(e, null), why: `That is what σe${e} does by itself. The table for the proton has to act as well.`, mistake: "one-part-only" }] : []),
          { text: run(swap(e), swap(p)), value: run(swap(e), swap(p)), why: `You gave the jobs to the wrong tables. x and y turn a spin over, and z leaves it as it is.`, mistake: "mixed-tables" },
          { text: withFactor(0, [1 - state[0], state[1]]), value: withFactor(0, [1 - state[0], state[1]]), why: "Only the electron is turned over here, and no factor is given. Look at the letters: which spin is meant, and which table?", mistake: "mixed-tables" },
          { text: withFactor(0, [state[0], 1 - state[1]]), value: withFactor(0, [state[0], 1 - state[1]]), why: "Only the proton is turned over here, and no factor is given. Look at the letters: which spin is meant, and which table?", mistake: "mixed-tables" },
        ],
        solution: [
          ...(e ? [tells(e, state[0], "electron")] : ["No table is there for the electron, so it stays as it is."]),
          ...(p ? [tells(p, state[1], "proton")] : ["No table is there for the proton, so it stays as it is."]),
          f && g ? `Multiply the factors: ${FACTOR[f]} × ${FACTOR[g].startsWith("−") ? `(${FACTOR[g]})` : FACTOR[g]} = ${FACTOR[(f + g) % 4]}. The result is ${right.toLowerCase()}.` : `The result is ${right.toLowerCase()}.`,
        ],
        sense: e && p ? "It makes no difference which of the two acts first, since they work on different spins." : "The other spin does not notice anything.",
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
        question: `The spins of ${pair} have the amplitudes ${list.map((n) => num(n)).join(", ")} for up-up, up-down, down-up and down-down. (They are not yet divided so that the chances make 1.) Now ${dotted ? "the whole dot product σ·σ of the two spins acts" : "only the x part and the y part of the dot product act, added together"}. Which number stands in front of ${name} afterward?`,
        right: { text: text(value), value, why: inner ? `The x part and the y part each bring the ${num(other)} of ${partner}${dotted ? `, and the z part brings its own number with a minus: 2 × ${show(other)} − ${show(own)} = ${num(value)}` : `: 2 × ${show(other)} = ${num(value)}`}.` : dotted ? `Into ${name} the x part and the y part bring opposite amounts, and they cancel. The z part leaves its own ${num(own)}.` : `The x part brings ${num(other)} from ${partner}, and the y part brings the same with a minus. Nothing is left.` },
        wrong: inner
          ? [
              ...(dotted ? [opt(2 * other + own, "The z part got the wrong sign. The two spins are opposite here, so one of them is down and gives a minus.", "lost-sign", [`2 × ${show(other)} + ${show(own)} = ${num(2 * other + own)}`])] : [opt(0, "The two parts would cancel for equal spins. For opposite spins the y part has i × (−i) = +1, so they add.", "lost-sign")]),
              opt(dotted ? other - own : other, `The x part and the y part each bring ${num(other)}. You counted only one of them.`, "one-part-only"),
              opt(dotted ? -own : 2 * other - own, dotted ? `That is the z part alone. The x part and the y part turn both spins over, so they bring something from ${partner}.` : "You took the z part along as well. Here only x and y act.", dotted ? "one-part-only" : "stopped-early"),
              opt(2 * own - (dotted ? other : 0), `That number belongs in front of ${partner}. Into ${name} comes what the other state has.`, "stopped-early"),
            ]
          : [
              opt(2 * other + (dotted ? own : 0), "The x part and the y part cancel here, since equal spins give i × i or (−i) × (−i), and both are −1.", "lost-sign", [`2 × ${show(other)}${dotted ? ` + ${show(own)}` : ""} = ${num(2 * other + (dotted ? own : 0))}`]),
              opt(other + (dotted ? own : 0), `You counted the x part, which brings ${num(other)}. The y part brings the same with a minus sign.`, "one-part-only"),
              opt(dotted ? -own : own, dotted ? "The z part gives +1 for equal spins: 1 × 1, or (−1) × (−1)." : "Only the z part would leave the number where it is, and it does not act here.", dotted ? "lost-sign" : "mixed-tables"),
            ],
        solution: inner
          ? [`Ask what can end in ${name}. The x part and the y part turn both spins over, so they bring what was in front of ${partner}, which is ${num(other)}.`, "For opposite spins the y part has the factor i × (−i) = +1. So the two parts bring the same, and they add.", ...(dotted ? [`The z part turns nothing over. One spin is down, so it brings the number that was there with its sign turned: ${num(-own)}.`] : ["The z part does not act here."]), `Together: ${dotted ? `2 × ${show(other)} − ${show(own)}` : `2 × ${show(other)}`} = ${num(value)}.`]
          : [`Ask what can end in ${name}. The x part turns both spins over and brings what was in front of ${partner}, which is ${num(other)}.`, `The y part does so too, but for equal spins its factor is −1. It brings ${num(-other)}, and the two cancel.`, dotted ? `The z part leaves the state as it is, with +1. So ${num(own)} stays.` : "The z part does not act here, so nothing is left: 0."],
        sense: dotted ? "Try it with the trade: swap the two spins, double, and take away what you had. It gives the same number." : "This is the part of the dot product that lets the two spins trade. Equal spins have nothing to trade.",
        proof: () => round(together(list.map((n): C => [n, 0]), dotted ? dot() : [["x", 0, 1, 1], ["y", 0, 1, 1]])[k][0], 6),
      };
    }
    if (r.chance(0.5)) {
      const J = r.pick([1, 1.5, 2, 2.5, 3, 4]), K = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), which = r.pick(["sum", "difference", "gap"] as const);
      if (J === K) return null;
      const sum = 2 * J - K, difference = -2 * J - K, value = which === "sum" ? sum : which === "difference" ? difference : sum - K;
      const text = (n: number) => num(n), opt = (n: number, why: string, mistake: string, work?: string[]) => ({ text: text(n), value: n, why, mistake, ...(work && { work }) });
      return {
        question: `Two magnetic ions sit in a crystal that is not alike in all directions. For their two spins the energy is H = J (σx σx + σy σy) + K σz σz, where the first table of each product belongs to one ion and the second to the other. J is ${num(J)} and K is ${num(K)}, in thousandths of an eV. ${which === "gap" ? "How far above up-up does the sum of up-down and down-up lie, in the same unit? (A minus sign means below.)" : `What is the energy of the ${which === "sum" ? "sum, (up-down + down-up)/√2" : "difference, (up-down − down-up)/√2"}, in the same unit?`}`,
        right: { text: text(value), value, why: which === "gap" ? `Up-up lies at K = ${num(K)}. The sum lies at −K + 2J = ${num(sum)}. The step between them is ${num(value)}.` : `On the diagonal stands −K = ${num(-K)}, and the link is 2J = ${num(2 * J)}. For the ${which} it counts with a ${which === "sum" ? "plus" : "minus"}: ${num(value)}.` },
        wrong: which === "gap"
          ? [
              opt(0, "In hydrogen the three belong together, because there all directions are alike and J = K. Here they are not alike.", "treats-alike"),
              opt(sum, `${num(sum)} is where the sum lies, counted from zero. Up-up is not at zero, but at ${num(K)}.`, "stopped-early", [`−${num(K)} + ${num(2 * J)} = ${num(sum)}`]),
              opt(2 * J, "You forgot what stands on the diagonal. Up-up has +K there, and up-down has −K.", "one-part-only"),
              opt(-value, "The size is right. Look at which of the two lies higher.", "lost-sign"),
            ]
          : [
              opt(-value, "Every sign has gone the other way. With opposite spins the z part gives −K.", "lost-sign"),
              opt(which === "sum" ? difference : sum, which === "sum" ? "That is the difference. For the sum the two amplitudes are equal, and the link counts with a plus." : "That is the sum. In the difference the second amplitude has a minus, so the link counts with a minus.", "lost-sign"),
              opt(which === "sum" ? 2 * J + K : -2 * J + K, "The z part has the wrong sign. The spins are opposite, so σz σz gives −1.", "lost-sign"),
              opt(which === "sum" ? J - K : -J - K, "The link is 2J and not J. The x part and the y part both turn the two spins over, and here they add.", "one-part-only"),
              opt(K, "That is up-up and down-down. In hydrogen the sum lies there as well, but only because J and K are the same there.", "treats-alike"),
            ],
        solution: [
          `Let H act on up-down. The x part and the y part turn both spins over, and for opposite spins both have a plus. So the link to down-up is 2J = ${num(2 * J)}.`,
          `The z part leaves up-down as it is, with −1. So −K = ${num(-K)} stands on the diagonal, for down-up as well.`,
          `Two equal states with a link: the sum lies at −K + 2J = ${num(sum)}, the difference at −K − 2J = ${num(difference)}.`,
          ...(which === "gap" ? [`Up-up feeds nobody, and its z part gives +K = ${num(K)}. From there to the sum it is ${num(sum)} − ${num(K)} = ${num(value)}.`] : []),
        ],
        sense: `With J = K the sum would lie at K, together with up-up and down-down, as in hydrogen. All four levels add up to ${num(K)} + ${num(K)} + ${sum < 0 ? `(${num(sum)})` : num(sum)} + (${num(difference)}) = 0, as the diagonal says.`,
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
      question: `${n} atoms with one spin each stand in a ${ring ? "ring" : "row"}: ${spins.map((s) => WORD[s]).join(", ")}. Every two neighbors${ring ? ", also the last and the first," : ""} feel each other through A σ·σ. ${feeds ? "How many other states does this state feed?" : "What number stands on the diagonal of the table for this state?"}`,
      right: feeds
        ? { text: text(unlike), value: unlike, why: `Each pair of unlike neighbors can trade, and that leads to another state. There are ${unlike} such pairs.` }
        : { text: text(value), value, why: `Each pair of like neighbors gives +A, and each pair of unlike ones −A. That is ${same} − ${unlike} = ${num(value)}.` },
      wrong: feeds
        ? [opt(links, "Two like neighbors can trade as well, but then the state looks just as before. That is not another state.", "treats-alike"), opt(same, "These are the pairs that are alike. When they trade, nothing changes.", "lost-sign"), opt(2 ** n - 1, "Each pair trades only its own two spins. Most states cannot be reached in one step.", "counting"), opt(2 * unlike, "2A is how strongly each of them is fed. The question is how many there are.", "stopped-early")]
        : [opt(links, "You gave every pair +A. For unlike neighbors the z part has one spin down, and that makes −A.", "lost-sign"), opt(same, "These are only the pairs that are alike. The unlike ones stand on the diagonal too, with −A.", "one-part-only"), opt(-unlike, "These are only the unlike pairs. Two like neighbors give +A each.", "one-part-only"), opt(2 * unlike, "That has to do with the links to other states, 2A for each unlike pair. The diagonal is what stays.", "stopped-early"), opt(-value, "The signs are turned around. Like neighbors give a plus, unlike ones a minus.", "lost-sign")],
      solution: [
        "Use the trade: σ·σ for a pair is twice the state with the two spins traded, less the state itself.",
        "Two like neighbors: the trade changes nothing. Twice the state less once the state is the state itself, so +A stands on the diagonal.",
        "Two unlike neighbors: the trade gives another state. So there is twice that one, less this one. That is −A on the diagonal and a link of 2A.",
        `Go through the ${links} pairs: ${same} ${same === 1 ? "is" : "are"} alike and ${unlike} ${unlike === 1 ? "is" : "are"} not.`,
        feeds ? `Each unlike pair leads to one other state, so there are ${unlike}.` : `So the diagonal has ${same} − ${unlike} = ${num(value)}, times A.`,
      ],
      sense: "With all spins up nothing could trade. That state would be a level by itself. This is how one begins to understand a magnet, in which billions of spins stand side by side.",
      proof: () => { const out = together(pure(spins), pairs.flatMap(([i, j]) => dot(i, j))), me = parseInt(spins.join(""), 2); return feeds ? out.filter(([re], k) => k !== me && Math.abs(re) > 0.5).length : Math.round(out[me][0]); },
    };
  },
};

/** Pairs of half spins with H = A σ·σ. The gap is in the unit that follows. */
const SPIN_PAIRS = [
  ["the electron and the proton of a hydrogen atom", "millionths of an eV", [5.87]],
  ["the electron and the muon of a muonium atom, in which a heavy cousin of the electron stands in for the proton,", "millionths of an eV", [18.5]],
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
  spot: "The question speaks of the triplet and the singlet, of A, −3A or the gap 4A, or of what happens to a pair that starts with one spin up and one down.",
  teach: [
    "Four friends have a jar that begins empty and ends empty. Three of them put in 1 dollar each, and the fourth takes out 3. Write down what each one has put in: +1, +1, +1 and −3. The sum is zero, and between the three and the one there are 4 dollars. This is the whole pattern of the levels: A, A, A and −3A.",
    "Why not two and two? Because up-down and down-up are not levels. In them the two spins trade: the one hands its up to the other, and back again. A thing that keeps changing has no definite energy. What stays the same while they trade is the mixture of the two, either added or subtracted.",
    "In the sum the trading costs energy, and it lands at A, exactly beside up-up and down-down. In the difference the trading saves energy, and it sinks to −3A. So \"opposite spins are lower\" is only half of the story. The other half is the minus sign.",
    "Set the pair to up-down, and you have made half of each, a part in the triplet and a part in the singlet. The two parts run at different rates, as two tones do that beat. After half a beat you find down-up, and after a whole one up-down again.",
  ],
  see: {
    demo: { plot: "flip" },
    guess: "Let state 1 be up-down and state 2 down-up. Keep the difference in energy at 0, for the two are alike. With a link of 0.4, when has the pair traded completely? And with a link of 0.8? Guess first whether it takes twice as long or half as long.",
    saw: "With 0.4 it has gone over completely at a time of about 3.9, and is back at about 7.9. With 0.8 it has gone over at about 2 already, so it takes half as long. A stronger link trades faster. At no time does the pair come to rest, for neither up-down nor down-up is a level.",
  },
  plan: [
    "Draw a line for zero. Put three states at A above it and one at −3A below it.",
    "Mark what is given: a level, or the gap 4A. Find A from it.",
    "Go from A to what is asked, a level or the gap.",
    "Is it about a mixture? Then find its share in the triplet and its share in the singlet first.",
    "Check: three times the upper level and once the lower one must give zero.",
  ],
  say: {
    ask: "Opposite spins have the lower energy. So why is up-down not the lowest state?",
    points: ["In up-down the two spins trade places, so it does not stay as it is", "A state that changes has no definite energy", "The levels are the sum and the difference of up-down and down-up", "Only the difference sinks to −3A, and the sum lies up at A with the others"],
    model: "Up-down does not stay up-down. The two spins trade, and after a moment it is down-up. Only something that stays the same can have a definite energy, and that is the sum or the difference of the two. The difference lies at minus three A. The sum lies at A, just as high as both up. So opposite spins alone are not enough. It is the minus sign that makes the lowest state.",
  },
  step: "Three and one",
  before: { lesson: "hamiltonian", what: "two states with a link: their sum and difference are the levels, and the thing goes back and forth" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [pair, unit, gaps] = r.pick(SPIN_PAIRS), gap = r.pick(gaps), A = gap / 4, depth = 3 * A, kind = r.int(0, 5);
      const both = `The spins of ${pair} feel each other through H = A σ·σ`;
      const g = kind < 2 ? gap : round(kind < 4 ? A : depth, 4), given = kind < 2 ? `${both}. The gap between the two levels is ${num(g)}` : kind < 4 ? `${both}, with A = ${num(g, 4)}` : `${both}. The lowest level lies ${num(g, 4)} ${unit} below zero`;
      const ask = ["How far below zero is the lower level?", "How far above zero is the upper level?", "How large is the gap between the two levels?", "How far below zero is the lower level?", "How large is the gap to the upper level?", "How far above zero is the upper level?"][kind];
      const value = [(3 * g) / 4, g / 4, 4 * g, 3 * g, (4 * g) / 3, g / 3][kind];
      const wrong: [number, string, string][] = [
        [[g, `${num(g)} is the whole step between the two levels. Zero lies in between, so only a part of it is below.`, "gap-for-level"], [g / 4, `That is A, the height of the upper level above zero. The lower one is three times as far from zero.`, "gap-for-level"], [g / 2, "You put zero in the middle of the gap. But three states go up and only one goes down, so that one has to go three times as far.", "gap-for-level"]],
        [[g / 2, "You put zero in the middle of the gap. But three states share the way up, and one alone goes all the way down.", "gap-for-level"], [(3 * g) / 4, "That is how far the lower level is below zero. The upper one is only a quarter of the gap above it.", "gap-for-level"], [g / 3, "You shared the gap among the three. But the gap is 4A: one A above zero and three below.", "one-part-only"]],
        [[3 * g, "That is the way from the lower level up to zero. From zero to the upper level there is one more A.", "one-part-only"], [2 * g, "2A is the link between up-down and down-up. The two levels lie 2A above and 2A below their middle, so the gap is twice that.", "gap-for-level"], [g, "A is only the height of the upper level above zero.", "gap-for-level"]],
        [[4 * g, "4A is the whole gap. Zero lies one A below the upper level, so 3A are left.", "gap-for-level"], [2 * g, "2A is the link. The pair in the middle also has −A on the diagonal, and that takes it down further.", "one-part-only"], [g, "The upper level is A above zero. The lower one is not the same distance below, because it is one state against three.", "gap-for-level"]],
        [[2 * g, "You put the upper level just as far above zero as the lower one is below. But it lies only a third as far.", "gap-for-level"], [g, "That is the way from the lower level up to zero. The upper level lies above zero.", "one-part-only"], [4 * g, `${num(g)} is 3A and not A. Divide by three first.`, "gap-for-level"]],
        [[g, "Up and down are not alike here. Three states share the way up, so each goes only a third as far.", "gap-for-level"], [3 * g, "You multiplied by three. The one state below is the one that has gone far.", "upside-down"], [(4 * g) / 3, "That is the gap, from the lower level all the way to the upper one.", "gap-for-level"]],
      ][kind] as [number, string, string][];
      return {
        question: `${given}${kind < 4 ? ` ${unit}` : ""}. ${ask}`,
        right: { value, why: ["The gap is 4A, and the lower level is 3A below zero. That is three quarters of the gap.", "The gap is 4A, and the upper level is one A above zero. That is a quarter of the gap.", "From A down to −3A it is 4A.", "The lower level lies at −3A.", "3A is given, so A is a third of it, and the gap is 4A.", "The lower level is 3A below zero, and the upper one is A above it."][kind] + ` So it is ${num(value)}.` },
        wrong: wrong.map(([v, why, mistake]) => ({ value: v, why, mistake })),
        typed: { unit, hint: "Three states lie at A and one at −3A. Draw a line for zero and mark them." },
        solution: [
          "Three states lie at A above zero, and one lies at −3A below it. The gap between them is 4A.",
          kind < 2 ? `Here 4A = ${num(g)}, so A = ${num(g)} / 4 = ${num(g / 4)}.` : kind < 4 ? `Here A = ${num(g, 4)}.` : `Here 3A = ${num(g, 4)}, so A = ${num(g, 4)} / 3 = ${num(g / 3)}.`,
          [`The lower level is 3A below zero: 3 × ${num(g / 4)} = ${num(value)} ${unit}.`, `The upper level is one A above zero: ${num(value)} ${unit}.`, `The gap is 4 × ${num(g, 4)} = ${num(value)} ${unit}.`, `The lower level is 3 × ${num(g, 4)} = ${num(value)} ${unit} below zero.`, `The gap is 4 × ${num(g / 3)} = ${num(value)} ${unit}.`, `The upper level is one A above zero: ${num(value)} ${unit}.`][kind],
        ],
        sense: `Three states up by ${num([g / 4, g / 4, g, g, g / 3, g / 3][kind])} and one down by ${num([(3 * g) / 4, (3 * g) / 4, 3 * g, 3 * g, g, g][kind])}: together that is zero, as it must be.`,
        proof: () => {
          const [up, down] = dotValues(), a = kind < 2 ? g / (up - down) : kind < 4 ? g : g / -down;
          return [-down * a, up * a, (up - down) * a, -down * a, (up - down) * a, up * a][kind];
        },
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const [who, MHz] = r.pick([["a hydrogen atom, where the triplet and the singlet drift apart and together 1,420 million times a second", 1420], ["a muonium atom, where the triplet and the singlet drift apart and together 4,463 million times a second", 4463], ["a phosphorus atom in silicon, where the triplet and the singlet drift apart and together 118 million times a second", 118], ["a pair of electrons in neighboring traps, where the triplet and the singlet drift apart and together 5,000 million times a second", 5000]] as const);
        const share = r.pick([1 / 12, 0.1, 1 / 8, 1 / 6, 0.2, 0.25, 0.3, 1 / 3, 0.375, 0.4, 0.45, 0.6, 2 / 3, 0.75, 0.8]), T = 1000 / MHz, t = round(share * T, 3), turns = round(t / T, 3), angle = 180 * turns, value = 100 * Math.sin((angle * Math.PI) / 180) ** 2;
        return {
          question: `In ${who}, the first spin is set up and the second down. What is the chance, ${num(t)} billionths of a second later, that the two have traded and it is down-up?`,
          right: { value, why: `One full round takes ${num(T)} billionths of a second. This is ${num(turns)} of a round, and the chance is sin² of ${num(angle)}°, which is ${num(value)}%.` },
          wrong: [
            { value: turns < 0.5 ? 200 * turns : 200 * (1 - turns), why: "You let the chance grow evenly with the time. It starts slowly, then goes fast, and gets slow again near the end, like a pendulum.", mistake: "grows-evenly", work: [`${num(turns < 0.5 ? turns : 1 - turns)} of a round, and half a round is 100%`, `${num(turns < 0.5 ? turns : 1 - turns)} / 0.5 = ${num(turns < 0.5 ? 2 * turns : 2 - 2 * turns)}`] },
            { value: 100 - value, why: "That is the chance to find it still in up-down.", mistake: "stopped-early", work: [`cos² of ${num(angle)}° = ${num(100 - value)}%`] },
            { value: 100 * Math.sin((2 * angle * Math.PI) / 180) ** 2, why: "You used the whole angle by which the two parts have drifted apart. The amplitude goes with half of it: when they are 180° apart, all has gone over.", mistake: "gap-for-level", work: [`sin² of ${num(2 * angle)}° = ${num(100 * Math.sin((2 * angle * Math.PI) / 180) ** 2)}%`] },
            { value: 100 * Math.sin((angle * Math.PI) / 180), why: "That is the amplitude. Square it to get the chance.", mistake: "not-squared", work: [`sin ${num(angle)}° = ${num(Math.sin((angle * Math.PI) / 180))}`] },
          ],
          typed: { unit: "%", hint: "How long is one full round, there and back? At half a round it has traded for certain. The chance goes with a squared sine." },
          solution: [
            "Up-down is half triplet and half singlet. The two parts run at different rates, so they drift apart.",
            `They are together again after 1,000 / ${num(MHz)} = ${num(T)} billionths of a second. That is one round, up-down to down-up and back.`,
            `Here ${num(t)} / ${num(T)} = ${num(turns)} of a round has passed.`,
            `After half a round, 180° of drift, everything has gone over. So the chance is sin² of half the drift: half of 360° × ${num(turns)} is ${num(angle)}°.`,
            `sin² ${num(angle)}° = ${num(value / 100)}, so ${num(value)}%.`,
          ],
          sense: Math.abs(turns % 0.5 - 0.25) < 0.0005 ? "This is just the middle between up-down and down-up, so the chance is one half." : turns < 0.25 ? "Less than a quarter of a round, so less than an even chance." : turns < 0.5 ? "More than a quarter of a round and less than a half, so it has traded more likely than not." : turns < 0.75 ? "More than half a round has passed. It is on the way back to up-down, but not yet far." : "More than half a round has passed, and it is well on the way back to up-down.",
          proof: () => 100 * traded(turns),
        };
      }
      const [pair, unit, gaps] = r.pick(SPIN_PAIRS), A = round(r.pick(gaps) / 4, 3), p = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 80, 90, 95]), value = (A * (4 * p - 300)) / 100;
      const text = (n: number) => amount(n, unit), opt = (n: number, why: string, mistake: string, work?: string[]) => ({ text: text(n), value: n, why, mistake, ...(work && { work }) });
      return {
        question: `Take very many equal pairs of spins. Each pair belongs to ${pair.replace(/,$/, "")}. ${p}% of the pairs are in the triplet and ${100 - p}% in the singlet. A is ${amount(A, unit)}. What is the average energy of a pair? (Count from the zero of the lesson, for which the four levels add up to zero.)`,
        right: { text: text(value), value, why: `${num(p / 100)} × A and ${num(1 - p / 100)} × (−3A) make ${p === 50 ? "−A" : `${num((4 * p - 300) / 100)} A`}, and that is ${num(value)}.` },
        wrong: [
          opt((A * (2 * p - 100)) / 100, "You put the singlet at −A. It lies at −3A, because it is alone against three.", "gap-for-level", [`${num(p / 100)} × ${num(A)} − ${num(1 - p / 100)} × ${num(A)} = ${num((A * (2 * p - 100)) / 100)}`]),
          opt((A * (3 * p - 300)) / 100, `That is the part of the singlet. The ${p}% in the triplet lift the average.`, "one-part-only", [`${num(1 - p / 100)} × (−3A) = ${num((A * (3 * p - 300)) / 100)}`]),
          opt((A * (100 - 4 * p)) / 100, `You gave the shares to the wrong levels. The ${p}% belong to the triplet at A.`, "gap-for-level", [`${num(1 - p / 100)} × ${num(A)} − ${num(p / 100)} × ${num(3 * A)} = ${num((A * (100 - 4 * p)) / 100)}`]),
          opt((4 * A * p) / 100, "You counted from the lowest level. That is a fine way to count, but the question puts zero elsewhere, 3A higher.", "stopped-early", [`${num(p / 100)} × 4A = ${num((4 * A * p) / 100)}`]),
        ],
        solution: [`A pair in the triplet has the energy A = ${num(A)}. A pair in the singlet has −3A = ${num(-3 * A)}.`, `Take 100 pairs. Then ${p} of them bring ${p} × A, and ${100 - p} bring ${100 - p} × (−3A).`, `Together that is ${p}A − ${3 * (100 - p)}A = ${num(4 * p - 300)}A for the hundred.`, `For one pair it is ${num((4 * p - 300) / 100)} × ${num(A)} = ${amount(value, unit)}.`],
        sense: p > 75 ? "More than three quarters are in the triplet, so the average has to lie above zero." : p === 50 ? "Half and half gives −A. That is also the average for a single pair in up-down." : "With exactly three quarters in the triplet it would be zero. Here fewer are up there, so it lies below.",
        proof: () => { const [up, down] = dotValues(); let sum = 0; for (let i = 0; i < 1000; i++) sum += i < 10 * p ? up : down; return (sum / 1000) * A; },
      };
    }
    if (r.chance(0.5)) {
      const [x, y] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0.1, 0.995], [0.995, 0.1], [0.5, 0.866], [0.866, 0.5]] as const), s = r.sign(), b = s * y, kind = r.pick(["singlet", "triplet", "energy"] as const), plus = ((x + b) ** 2 / 2), minus = ((x - b) ** 2 / 2), norm = plus + minus;
      const up = plus / norm, down = minus / norm, who = r.pick(["the spins of a hydrogen atom", "two electrons in neighboring traps", "the spins of a muonium atom", "two neighboring ions in a crystal"]);
      const value = kind === "energy" ? up - 3 * down : 100 * (kind === "singlet" ? down : up), show = b < 0 ? `(${num(b)})` : num(b);
      const text = (n: number) => (kind === "energy" ? inA(n) : `${num(n)}%`), opt = (n: number, why: string, mistake: string, work?: string[]) => ({ text: text(n), value: n, why, mistake, ...(work && { work }) });
      return {
        question: `Somebody has prepared ${who} in a mixture of up-down with the amplitude ${num(x)} and down-up with the amplitude ${num(b)}. ${kind === "energy" ? "What is the average energy, in units of A?" : `What is the chance to find the pair in the ${kind}?`}`,
        right: { text: text(value), value, why: kind === "energy" ? `The chance of the triplet is ${num(up)} and of the singlet ${num(down)}. So the average is ${num(up)} × A − ${num(down)} × 3A = ${num(value)} A.` : `The amplitude for the ${kind} is (${num(x)} ${kind === "singlet" ? "−" : "+"} ${show}) / √2 = ${num((x + (kind === "singlet" ? -b : b)) / Math.SQRT2)}. Squared that is ${num(value / 100)}.` },
        wrong: kind === "energy"
          ? [opt(-1, "−A stands on the diagonal. It is the average for up-down alone. When both are there, the link counts too.", "one-part-only"), opt(down - 3 * up, "You gave the shares to the wrong levels. Equal signs belong to the sum, and the sum lies at A.", "lost-sign"), opt(-3, "Opposite spins alone do not make the lowest state. This mixture is not the difference with equal parts.", "opposite-is-lowest"), opt(1, "That is the triplet alone. The singlet has a share in this mixture too, and it pulls the average down.", "one-part-only")]
          : [opt(50, "Half and half is right for up-down alone. Here both are there at once, and their amplitudes add before you square.", "one-part-only"), opt(100 - value, `That is the chance of the ${kind === "singlet" ? "triplet" : "singlet"}. The singlet takes the difference of the two amplitudes, and the triplet their sum.`, "lost-sign"), opt(100 * x * x, "That is the chance to find up-down. The question asks for something else, a certain mixture of the two.", "stopped-early", [`${num(x)}² = ${num(x * x)}`]), opt(200 * (kind === "singlet" ? minus : plus), "The √2 is missing. The difference and the sum have to be divided by it, so that their chances make 1.", "one-part-only")].filter((w) => w.value <= 100),
        solution: [
          "The singlet is up-down minus down-up over √2. The middle state of the triplet is their sum over √2.",
          `Singlet: (${num(x)} − ${show}) / √2 = ${num((x - b) / Math.SQRT2)}. Squared that is ${num(down)}.`,
          `Triplet: (${num(x)} + ${show}) / √2 = ${num((x + b) / Math.SQRT2)}. Squared that is ${num(up)}.`,
          ...(kind === "energy" ? [`The triplet lies at A and the singlet at −3A. So the average is ${num(up)} × 1 − ${num(down)} × 3 = ${num(value)}, in units of A.`] : [`So the chance of the ${kind} is ${num(value)}%.`]),
        ],
        sense: b > 0 ? "Both amplitudes have the same sign, so the pair is closer to the sum, and that belongs to the triplet." : "The amplitudes have opposite signs, so the pair is closer to the difference, and that is the singlet.",
        proof: () => { const list: C[] = [[0, 0], [x, 0], [b, 0], [0, 0]], out = together(list, dot()), mean = (x * out[1][0] + b * out[2][0]) / (x * x + b * b), share = (mean + 3) / 4; return kind === "energy" ? mean : 100 * (kind === "triplet" ? share : 1 - share); },
      };
    }
    const [who, gaps] = r.pick([["pairs of copper ions. In each pair", [16, 24, 30, 36, 40]], ["pairs of magnetic ions. In each pair", [5, 8, 10, 12, 20]]] as const), gap = r.pick(gaps), T = r.pick([30, 50, 77, 100, 150, 200, 250, 300]), kT = 0.0862 * T, x = gap / kT, e = Math.exp(-x), up = (3 * e) / (1 + 3 * e), askLow = r.chance(0.35), value = 100 * (askLow ? 1 - up : up);
    if (x < 0.4 || x > 4.5) return null;
    return {
      question: `A crystal is full of ${who} two half spins feel each other, and the triplet lies ${gap} thousandths of an eV above the singlet. The crystal is at ${T} K, where k T is ${num(kT)} thousandths of an eV. What share of the pairs is in the ${askLow ? "singlet" : "triplet"}? (A state that is higher by the gap is rarer by the factor e^(−gap/kT).)`,
      right: { value, why: `One upper state has e^(−${num(x)}) = ${num(e)} for each one in the singlet. There are three such states, so ${num(3 * e)} against 1.` },
      wrong: [
        { value: 100 * (askLow ? 1 / (1 + e) : e / (1 + e)), why: "You counted one upper state. The triplet has three, and each of them gets its share.", mistake: "one-part-only", work: [askLow ? `1 / (1 + ${num(e)}) = ${num(1 / (1 + e))}` : `${num(e)} / (1 + ${num(e)}) = ${num(e / (1 + e))}`] },
        { value: askLow ? 25 : 75, why: `Three to one is right only when the gap hardly matters, as for the hydrogen between the stars. Here k T is ${kT > gap ? "not much larger" : "smaller"} than the gap.`, mistake: "one-part-only", work: [askLow ? "1 of 4 states, 25%" : "3 of 4 states, 75%"] },
        { value: 100 * (askLow ? up : 1 - up), why: `That is the share in the ${askLow ? "triplet" : "singlet"}.`, mistake: "stopped-early" },
        { value: 300 * e, why: "That is how many are in the triplet for every 100 in the singlet. For the share, divide by all of them together.", mistake: "stopped-early", work: [`3 × ${num(e)} = ${num(3 * e)}`] },
      ],
      typed: { unit: "%", hint: "Let the singlet have 1 part. How many parts has each of the three upper states? Then divide by the sum of all parts." },
      solution: [`The gap compared with k T is ${gap} / ${num(kT)} = ${num(x)}.`, `So each upper state holds e^(−${num(x)}) = ${num(e)} for each 1 in the singlet.`, `The triplet has three states: 3 × ${num(e)} = ${num(3 * e)} parts.`, `All parts together are 1 + ${num(3 * e)} = ${num(1 + 3 * e)}. The ${askLow ? "singlet" : "triplet"} has ${num(askLow ? 1 : 3 * e)} / ${num(1 + 3 * e)} = ${num(value / 100)}, so ${num(value)}%.`],
      sense: "In the cold all pairs sit in the singlet, and the crystal is hardly magnetic. Warm it a little, and it becomes more magnetic. That is how such pairs were discovered.",
      // Another way: let the pairs hop up and down between the four states until nothing changes any more.
      proof: () => { let low = 1, high = 0; for (let i = 0; i < 20000; i++) { const go = 0.01 * (3 * low * e - high); low -= go; high += go; } return 100 * (askLow ? low : high); },
    };
  },
};

/** Lines that are really heard or used, in megahertz. */
const LINES = [
  ["cold hydrogen between the stars", 1420.4], ["heavy hydrogen, deuterium", 327.4], ["tritium", 1516.7], ["the molecule OH in a cloud of gas", 1665.4], ["the molecule OH, on another of its lines", 1720.5], ["methanol where new stars are forming", 6668.5], ["formaldehyde in a dark cloud", 4829.7],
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
  spot: "An energy gap, a frequency and a wavelength are to be turned into one another, or the question asks where the strength A itself comes from.",
  teach: [
    "Think of light as a walker who always covers the same way in a second, 30,000 million centimeters. The frequency is the number of steps in that second. With 1,420 million steps each step is 21 centimeters long. More steps in the same time must be shorter steps. So frequency and wavelength go against each other.",
    "How quick the steps are is decided by the atom. When it drops from the triplet to the singlet it gives away the whole gap 4A in one lump, and a lump with twice the energy has twice the frequency. So the chain is: A, times four, divided by Planck's constant, and there is the frequency. Then the wavelength.",
    "And where does A come from? From the two magnets, and from how much of the electron is right at the nucleus. Make the nucleus twice as strong a magnet, and A doubles. Make the cloud half as wide, and the same electron fills an eighth of the room, for it is halved in all three directions. So it gets eight times as thick, and A grows eight times.",
  ],
  see: {
    demo: { plot: "emwave" },
    guess: "A radio wave of 100 megahertz is 3 meters long. How long will it be if you double the frequency to 200 megahertz? And at 50? Guess both, then move the slider for the frequency.",
    saw: "At 200 megahertz it is 1.5 meters long, at 50 megahertz 6 meters. Megahertz times meters is always 300, for light runs 300 million meters in a second. So at 1,420 megahertz it is 300 / 1,420 = 0.21 meters. There are the 21 centimeters of hydrogen.",
  },
  plan: [
    "Say which one you have: A, the gap 4A, the frequency or the wavelength.",
    "From A to the gap multiply by 4. From the gap to the frequency divide by Planck's constant.",
    "From the frequency to the wavelength: 30,000 ÷ MHz gives centimeters.",
    "If the atom is changed, ask how A changes: with each magnet evenly, and with the width of the cloud to the third power, turned over.",
    "Check the direction: a larger gap means a higher frequency and a shorter wave.",
  ],
  say: {
    ask: "Why does an atom with a wider electron cloud send a longer wave?",
    points: ["What counts is how much of the electron is right at the nucleus", "In a wider cloud the electron is spread over more room, so it is thinner at the center", "The two magnets then feel each other less, and the gap is smaller", "A smaller gap means a lower frequency and a longer wave"],
    model: "The two magnets only feel each other where the electron is right at the nucleus. If the cloud is wider, the same electron is spread over more room, and less of it is at the center. So the gap between the triplet and the singlet gets smaller. A photon carries the whole gap, and a smaller lump of energy vibrates more slowly. Fewer waves in each second, all at the speed of light, means that each one is longer.",
  },
  step: "The best-known number",
  before: { lesson: "waves-and-particles", what: "that a photon carries h times its frequency, and how frequency and wavelength go together" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [who, MHz] = r.pick(LINES), kind = r.pick(["wave", "wave", "frequency", "energy"] as const), cm = 30000 / MHz, shown = round(cm, 4), place = r.pick(["A receiver is tuned to", "A student looks up", "A measuring instrument picks out"]);
      if (kind === "energy") return {
        question: `${place} the line of ${who}, at ${num(MHz, 6)} megahertz. How large is the energy gap behind it, in millionths of an eV? (A photon of 1 megahertz carries 0.004136 millionths of an eV.)`,
        right: { value: 0.004136 * MHz, why: `The photon carries the whole gap: ${num(MHz, 6)} × 0.004136 = ${num(0.004136 * MHz)}.` },
        wrong: [
          { value: 0.001034 * MHz, why: "You divided by 4 and found A. The photon carries the gap, and that is 4A.", mistake: "gap-for-level", work: [`${num(0.004136 * MHz)} / 4 = ${num(0.001034 * MHz)}`] },
          { value: cm * 0.004136, why: "You used the wavelength. A long wave has little energy, so the energy cannot grow with the wavelength.", mistake: "upside-down", work: [`30,000 / ${num(MHz, 6)} = ${num(cm)}`, `${num(cm)} × 0.004136 = ${num(cm * 0.004136)}`] },
          { value: 0.004136 / MHz, why: "You divided. But a photon of a higher frequency carries more, not less.", mistake: "upside-down", work: [`0.004136 / ${num(MHz, 6)} = ${num(0.004136 / MHz)}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "The energy of a photon grows evenly with its frequency." },
        solution: ["One photon carries the whole energy of the drop, which is the gap.", `Each megahertz stands for 0.004136 millionths of an eV: ${num(MHz, 6)} × 0.004136 = ${num(0.004136 * MHz)}.`],
        sense: `Hydrogen has 5.87. ${MHz > 1421 ? "This frequency is higher, so the gap has to be larger." : MHz < 1420 ? "This frequency is lower, so the gap has to be smaller." : "That is the number of the lesson."}`,
        proof: () => 123.984 / (LIGHT_CM / MHz),
      };
      const wave = kind === "wave", value = wave ? cm : 30000 / shown;
      return {
        question: wave ? `${place} the line of ${who}, at ${num(MHz, 6)} megahertz. How long is the wave, in centimeters?` : `${place} the line of ${who}. The wave is ${num(shown, 4)} centimeters long. What is its frequency in megahertz?`,
        right: { value, why: wave ? `30,000 ÷ ${num(MHz, 6)} = ${num(value)} cm.` : `30,000 ÷ ${num(shown, 4)} = ${num(value)} MHz.` },
        wrong: wave
          ? [
              { value: MHz / 30000, why: "The fraction is turned over. A high frequency has to give a short wave.", mistake: "upside-down", work: [`${num(MHz, 6)} / 30,000 = ${num(MHz / 30000)}`] },
              { value: 30 * MHz, why: "You multiplied. More waves in a second must be shorter waves, so the frequency belongs below the line.", mistake: "upside-down", work: [`30 × ${num(MHz, 6)} = ${num(30 * MHz)}`] },
              { value: 300000 / MHz, why: "300,000 is the speed of light in kilometers a second. For megahertz and centimeters the number is 30,000.", mistake: "unit-slip", work: [`300,000 / ${num(MHz, 6)} = ${num(300000 / MHz)}`] },
            ]
          : [
              { value: shown / 30000, why: "The fraction is turned over. A short wave has to give a high frequency.", mistake: "upside-down", work: [`${num(shown, 4)} / 30,000 = ${num(shown / 30000)}`] },
              { value: 30 * shown, why: "You multiplied. A longer wave must come less often, so the length belongs below the line.", mistake: "upside-down", work: [`30 × ${num(shown, 4)} = ${num(30 * shown)}`] },
              { value: 300000 / shown, why: "300,000 is the speed of light in kilometers a second. For megahertz and centimeters the number is 30,000.", mistake: "unit-slip", work: [`300,000 / ${num(shown, 4)} = ${num(300000 / shown)}`] },
            ],
        typed: { unit: wave ? "cm" : "MHz", hint: wave ? "Light covers 30,000 million centimeters in a second. Into how many waves is that way divided?" : "30,000 ÷ centimeters gives megahertz, just as 30,000 ÷ MHz gives centimeters." },
        solution: wave
          ? ["In one second light runs 30,000 million centimeters.", `In that second ${num(MHz, 6)} million waves leave. They have to share that way.`, `30,000 / ${num(MHz, 6)} = ${num(value)} cm for each wave.`]
          : ["In one second light runs 30,000 million centimeters.", `Each wave takes up ${num(shown, 4)} cm of it, so 30,000 / ${num(shown, 4)} = ${num(value)} million waves fit in.`, "A million waves in a second is one megahertz."],
        sense: wave ? (cm > 21.2 ? "Lower than hydrogen's 1,420 megahertz, so the wave must be longer than 21 cm." : cm < 21 ? "Higher than hydrogen's 1,420 megahertz, so the wave must be shorter than 21 cm." : "This is the wave that mapped our galaxy.") : MHz > 10000 ? "Satellite dishes and the radar of cars work with frequencies of this kind." : MHz > 1000 ? "Your phone and the oven in the kitchen work with frequencies of this kind." : "Radio and television send at frequencies of this kind.",
        proof: () => (wave ? LIGHT_CM / MHz : LIGHT_CM / shown),
      };
    }
    if (level === 2) {
      const [who, A] = r.pick([["Hydrogen", 1.469], ["Muonium", 4.614], ["Tritium", 1.568], ["Hydrogen in its second level", 0.1836], ["A phosphorus atom in silicon", 0.1215], ["A selenium ion in silicon", 1.72], ["Hydrogen frozen into solid argon", 1.485], ["A pair of electrons in two traps on a chip", r.pick([0.5, 0.8, 1.2, 2, 3, 5, 8, 12, 20])], ["A pair of electrons in two traps on a chip", r.pick([0.6, 0.9, 1.5, 2.5, 4, 6, 10, 15])]] as const);
      const kind = r.pick(["f", "wave", "A"] as const), f = (4 * A) / 0.004136, cm = 30000 / f, given = round(cm, 3), back = (30000 / given) * 0.001034;
      const about = "Its two spins of one half feel each other through H = A σ·σ", constant = "(A photon of 1 megahertz carries 0.004136 millionths of an eV.)";
      if (kind === "A") return {
        question: `${who} sends a wave of ${num(given)} centimeters when it drops from the triplet to the singlet. ${about}. How large is A, in millionths of an eV? ${constant}`,
        right: { value: back, why: `The frequency is ${num(30000 / given)} megahertz, so the gap is ${num(4 * back)}. A is a quarter of the gap.` },
        wrong: [
          { value: 4 * back, why: "That is the gap, 4A. The photon carries all of it.", mistake: "gap-for-level", work: [`${num(30000 / given)} × 0.004136 = ${num(4 * back)}`] },
          { value: 2 * back, why: "2A is the link between up-down and down-up. The gap is twice the link.", mistake: "gap-for-level", work: [`${num(4 * back)} / 2 = ${num(2 * back)}`] },
          { value: (4 * back) / 3, why: "You took the lower level, 3A below zero, for the whole gap. There is one more A above zero.", mistake: "gap-for-level", work: [`${num(4 * back)} / 3 = ${num((4 * back) / 3)}`] },
          { value: given * 0.001034, why: "You put the wavelength where the frequency belongs. A longer wave means a smaller gap.", mistake: "upside-down", work: [`${num(given)} × 0.004136 / 4 = ${num(given * 0.001034)}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "First the frequency, then the energy of the photon. That is the gap 4A." },
        solution: [`The frequency is 30,000 / ${num(given)} = ${num(30000 / given)} megahertz.`, `So the photon carries ${num(30000 / given)} × 0.004136 = ${num(4 * back)} millionths of an eV.`, "That is the whole gap, from A down to −3A, which is 4A.", `A = ${num(4 * back)} / 4 = ${num(back)} millionths of an eV.`],
        sense: "For hydrogen, with 21.1 cm, A is 1.47. A shorter wave means a larger A.",
        proof: () => { const [up, down] = dotValues(); return 123.984 / given / (up - down); },
      };
      const wave = kind === "wave", value = wave ? cm : f, factor = (k: number) => (wave ? (4 / k) * cm : (k / 4) * f);
      return {
        question: `${who} can drop from the triplet to the singlet. ${about}, with A = ${num(A, 4)} millionths of an eV. ${wave ? "How long is the wave that it sends, in centimeters?" : "What is the frequency of the wave that it sends, in megahertz?"} ${constant}`,
        right: { value, why: `The gap is 4 × ${num(A, 4)} = ${num(4 * A)}, and ${num(4 * A)} / 0.004136 = ${num(f)} megahertz.${wave ? ` That makes 30,000 / ${num(f)} = ${num(cm)} cm.` : ""}` },
        wrong: [
          { value: factor(1), why: "A is only the height of the upper level above zero. The drop goes all the way down to −3A.", mistake: "gap-for-level", work: [`${num(A, 4)} / 0.004136 = ${num(f / 4)} MHz`, ...(wave ? [`30,000 / ${num(f / 4)} = ${num(factor(1))} cm`] : [])] },
          { value: factor(2), why: "2A is the link. The gap between the levels is twice the link.", mistake: "gap-for-level", work: [`2 × ${num(A, 4)} / 0.004136 = ${num(f / 2)} MHz`, ...(wave ? [`30,000 / ${num(f / 2)} = ${num(factor(2))} cm`] : [])] },
          { value: factor(3), why: "3A is the way from zero to the lower level. The drop starts one A above zero.", mistake: "one-part-only", work: [`3 × ${num(A, 4)} / 0.004136 = ${num((3 * f) / 4)} MHz`, ...(wave ? [`30,000 / ${num((3 * f) / 4)} = ${num(factor(3))} cm`] : [])] },
          ...(wave ? [{ value: f, why: "That is the frequency in megahertz. The question asks for the length of the wave.", mistake: "stopped-early" }] : []),
        ],
        typed: { unit: wave ? "cm" : "MHz", hint: "How large is the step from the triplet at A to the singlet at −3A? The photon carries all of it." },
        solution: [`From A down to −3A it is 4A = 4 × ${num(A, 4)} = ${num(4 * A)} millionths of an eV.`, `The photon carries all of it. So its frequency is ${num(4 * A)} / 0.004136 = ${num(f)} megahertz.`, wave ? `Its length is 30,000 / ${num(f)} = ${num(cm)} cm.` : `That is ${num(f)} million swings in a second.`],
        sense: `Compare with hydrogen: A = 1.47, 1,420 megahertz, 21 cm. ${A > 1.6 ? "Here A is larger, so the frequency is higher and the wave is shorter." : A < 1.4 ? "Here A is smaller, so the frequency is lower and the wave is longer." : "Here A is nearly the same, and so is the wave."}`,
        proof: () => { const [up, down] = dotValues(), length = 123.984 / ((up - down) * A); return wave ? length : LIGHT_CM / length; },
      };
    }
    const kind = r.pick(["ion", "ion", "cage", "magnet", "size"] as const), wave = r.chance(0.35);
    if (kind === "magnet") {
      const [atom, Z, m, against] = r.pick(LONE_NUCLEI), long = round(30000 / (1420 * m * Z ** 3), 3), f = wave ? 30000 / long : round(1420 * m * Z ** 3, 4), times = f / 1420, value = times / Z ** 3;
      return {
        question: `An atom of ${atom} has lost all its electrons but one. Its nucleus has spin one half and the charge ${Z}, so the cloud of the last electron is ${Z} times narrower than in hydrogen, in every direction. The line between triplet and singlet is ${wave ? `${num(long)} centimeters long` : `at ${num(f)} megahertz`}. How strong is the magnet of this nucleus, compared with the proton's? (For hydrogen the line is at 1,420 megahertz, or 21.1 cm.)`,
        right: { value, why: `The frequency is ${num(times)} times hydrogen's. The narrower cloud makes ${Z}³ = ${num(Z ** 3)} of that, and the rest comes from the magnet: ${num(value)}.` },
        wrong: [
          { value: times, why: "You left out the cloud. It is thicker at the nucleus here, and that makes a large part of the factor.", mistake: "one-part-only", work: [`${num(f)} / 1,420 = ${num(times)}`] },
          { value: times / Z, why: `The cloud is ${Z} times narrower in all three directions. That is ${num(Z ** 3)} times as thick, not ${Z} times.`, mistake: "grows-evenly", work: [`${num(times)} / ${Z} = ${num(times / Z)}`] },
          { value: times / Z ** 2, why: "The cloud is narrower in three directions, and you counted two of them.", mistake: "grows-evenly", work: [`${num(times)} / ${Z * Z} = ${num(times / Z ** 2)}`] },
          { value: 1 / value, why: "The fraction is turned over. A stronger magnet means a higher frequency.", mistake: "upside-down", work: [`${num(Z ** 3)} / ${num(times)} = ${num(1 / value)}`] },
        ],
        typed: { unit: "× the proton's magnet", hint: "A goes with the magnet of the nucleus and with how thick the cloud is at the center. How much of the factor does the cloud explain?" },
        solution: [
          ...(wave ? [`First the frequency: 30,000 / ${num(long)} = ${num(f)} megahertz.`] : []),
          `The frequency goes with A. Here it is ${num(f)} / 1,420 = ${num(times)} times hydrogen's.`,
          "A = ⅔ μ₀ × (electron's magnet) × (nucleus' magnet) × (thickness of the cloud at the center). The electron's magnet is the same.",
          `The cloud is ${Z} times narrower in each of three directions, so it is ${Z} × ${Z} × ${Z} = ${num(Z ** 3)} times as thick.`,
          `What is left belongs to the magnet: ${num(times)} / ${num(Z ** 3)} = ${num(value)} times the proton's.`,
        ],
        sense: against ? "The gap tells only how strong the magnet is. This one points against its spin, unlike the proton's, and there the singlet is the upper one of the two." : "Small splittings like this one gave the magnets of many nuclei, long before anyone could calculate them.",
        proof: () => times / centerOf(1 / Z),
      };
    }
    if (kind === "size") {
      const percent = r.pick([-14, -12, -10, -8, -6, 6, 8, 10, 12, 15]), long = round((30000 / 1420) * (1 + percent / 100) ** 3, 4), f = wave ? 30000 / long : round(1420 / (1 + percent / 100) ** 3, 4), room = 1420 / f, wide = Math.cbrt(room), narrow = percent < 0, value = 100 * Math.abs(wide - 1), way = narrow ? "narrower" : "wider";
      return {
        question: `A hydrogen atom sits ${narrow ? "in a narrow cage inside a crystal" : "in a liquid that pulls a little at its electron"}. Its line between triplet and singlet is ${wave ? `${num(long, 4)} centimeters long instead of 21.13` : `at ${num(f, 4)} megahertz instead of 1,420`}. The cloud of its electron has kept its shape. By how many percent is it ${way} than in a free atom, in every direction?`,
        right: { value, why: `The electron has ${num(room)} times the room of a free atom. That is spread over three directions, so each is ∛${num(room)} = ${num(wide)} times as wide.` },
        wrong: [
          { value: 100 * Math.abs(1 / room - 1), why: "That is by how much the frequency has changed. The frequency goes with the third power of the width, turned over.", mistake: "grows-evenly", work: [`${num(f, 4)} / 1,420 = ${num(1 / room)}`, `${narrow ? `${num(1 / room, 4)} − 1` : `1 − ${num(1 / room, 4)}`} = ${num(Math.abs(1 / room - 1))}`] },
          { value: 100 * Math.abs(room - 1), why: "That is by how much the room has changed. The width is only one of its three directions.", mistake: "stopped-early", work: [`1,420 / ${num(f, 4)} = ${num(room, 4)}`, `${narrow ? `1 − ${num(room, 4)}` : `${num(room, 4)} − 1`} = ${num(Math.abs(room - 1))}`] },
          { value: (100 * Math.abs(1 / room - 1)) / 3, why: "You shared the change out among the three directions. For a tiny change that is nearly right. But the three factors are multiplied, so you need the third root.", mistake: "grows-evenly", work: [`${num(100 * Math.abs(1 / room - 1))} / 3 = ${num((100 * Math.abs(1 / room - 1)) / 3)}`] },
        ],
        typed: { unit: "percent", hint: "The magnets are as before. By which factor has the cloud become thicker or thinner at the center? Then go from the room to the width." },
        solution: [
          ...(wave ? [`First the frequency: 30,000 / ${num(long, 4)} = ${num(f, 4)} megahertz.`] : []),
          `Both magnets are as before, so only the cloud can have changed. It is ${num(f, 4)} / 1,420 = ${num(1 / room)} times as thick at the center.`,
          `So the same electron fills 1,420 / ${num(f, 4)} = ${num(room)} times the room.`,
          `Room is length times width times height. Each of the three has changed by the third root: ∛${num(room)} = ${num(wide)}.`,
          `That is ${num(value)} percent ${way}.`,
        ],
        sense: `Check it: ${num(wide)} × ${num(wide)} × ${num(wide)} = ${num(room)}. Even a small change of the width moves the line a lot, so hydrogen is a fine probe for the inside of a crystal or a liquid.`,
        proof: () => 100 * Math.abs(solve((w) => 1420 * centerOf(w) - f, 0.7, 1.4) - 1),
      };
    }
    let factor = 1, thick = 1, wide = 1, story = "", steps: string[] = [], plain = 1, twice = 1, name = "", cubeWords = "";
    const ask = "Where is its line between triplet and singlet";
    if (kind === "ion") {
      const [what, m, Z, short] = r.pick(ONE_ELECTRON), second = r.chance(0.3) && Z < 3;
      thick = Z ** 3 / (second ? 8 : 1); wide = 1 / Z; factor = m * thick; plain = (m * Z) / (second ? 2 : 1); twice = (m * Z * Z) / (second ? 4 : 1); name = short;
      story = `${what} ${num(m, 4)} times the magnet of the proton${Z > 1 ? ` and the charge ${Z}, so the cloud of the electron is ${Z} times narrower than in hydrogen, in every direction` : ", and the cloud of the electron is as in hydrogen"}.${second ? " The electron is in the second level, where the cloud is only an eighth as thick at the center as in the first." : ""}`;
      steps = [`The magnet of the nucleus brings a factor ${num(m, 4)}.`, Z > 1 ? `The cloud is ${Z} times narrower in three directions, so the electron has ${Z ** 3} times less room and is ${Z ** 3} times as thick.` : "The cloud has the same width as in hydrogen.", ...(second ? [`The second level makes it 8 times thinner. Together the cloud brings ${num(thick)}.`] : [])];
      cubeWords = Z > 1 ? `The cloud is narrower in three directions. That brings ${Z} × ${Z} × ${Z}, not ${Z} once.` : "You made the cloud half as thick for the second level. At the center it is only an eighth as thick there, as the question says.";
    } else {
      const percent = r.pick([-12, -10, -8, -6, -5, 5, 6, 8, 10, 15]);
      wide = 1 + percent / 100; thick = 1 / wide ** 3; factor = thick; plain = 1 / wide; twice = 1 / wide ** 2; name = "the squeezed atom";
      story = `A hydrogen atom sits ${percent < 0 ? "in a narrow cage inside a crystal" : "in a liquid that pulls a little at its electron"}. The cloud of its electron is ${Math.abs(percent)} percent ${percent < 0 ? "narrower" : "wider"} than in a free atom, in every direction, with the same shape.`;
      if (percent > 0) name = "the stretched atom";
      steps = ["Both magnets are as before, so only the cloud matters.", `It is ${num(wide)} times as wide in three directions, so it fills ${num(wide)}³ = ${num(wide ** 3)} times the room, and is 1 / ${num(wide ** 3)} = ${num(thick)} times as thick.`];
      cubeWords = "The cloud changes in all three directions, so its thickness changes three times over.";
    }
    const f = 1420 * factor, of = (k: number) => (wave ? 30000 / (1420 * k) : 1420 * k), value = of(factor), unit = wave ? "cm" : "MHz", show = (k: number) => `${num(1420 * k)} MHz${wave ? `, that is ${num(of(k))} cm` : ""}`;
    return {
      question: `${story} ${ask}, ${wave ? "as a wavelength in centimeters" : "in megahertz"}? (For hydrogen it is 1,420 megahertz, or 21.1 cm.)`,
      right: { value, why: `The magnets and the thickness of the cloud at the center bring a factor ${num(factor)}. So the line is at ${show(factor)}.` },
      wrong: [
        { value: of(plain), why: cubeWords, mistake: "grows-evenly", work: [`1,420 × ${num(plain)} = ${show(plain)}`] },
        { value: of(1 / factor), why: `The factor went in upside down. ${factor > 1 ? "Here the two magnets feel each other more, so the frequency must be higher." : "Here the two magnets feel each other less, so the frequency must be lower."}`, mistake: "upside-down", work: [`1,420 / ${num(factor)} = ${show(1 / factor)}`] },
        ...(kind === "ion" && Math.abs(factor / thick - 1) > 0.01 ? [{ value: of(thick), why: "You counted the cloud and left out the magnet of the nucleus. A grows with both.", mistake: "one-part-only", work: [`1,420 × ${num(thick)} = ${show(thick)}`] }] : []),
        ...(kind === "ion" ? [{ value: of(factor / thick), why: "You counted the magnet of the nucleus and left out the cloud. A grows with both.", mistake: "one-part-only", work: [`1,420 × ${num(factor / thick, 4)} = ${show(factor / thick)}`] }] : []),
        ...(wide === 1 ? [] : [{ value: of(twice), why: "The cloud changes in three directions, and you counted two of them.", mistake: "grows-evenly", work: [`1,420 × ${num(twice)} = ${show(twice)}`] }]),
        ...(wave ? [{ value: 21.1 * factor, why: "You multiplied the wavelength by the factor. But a larger A means a higher frequency and so a shorter wave.", mistake: "upside-down", work: [`21.1 × ${num(factor)} = ${num(21.1 * factor)} cm`] }] : []),
      ],
      typed: { unit, hint: "A grows with the magnet of the nucleus, and with how thick the cloud is right at the center. How does that thickness change with the width?" },
      solution: ["The frequency is 4A/h, and A goes with the two magnets and with the thickness of the cloud at the center.", ...steps, `So the frequency is 1,420 × ${num(factor)} = ${num(f)} megahertz${wave ? `, and the wave is 30,000 / ${num(f)} = ${num(value)} cm long` : ""}.`],
      sense: name === "the helium ion" && !wave ? "Radio telescopes do hear helium ions at 8,666 megahertz. For the second level the line was measured in a laboratory, at 1,083." : name === "the nitrogen ion" || name === "the helium ion" ? "The magnet of this nucleus points against its spin, unlike the proton's. So there the singlet is the upper one of the two levels. The gap between them is worked out in the same way." : name === "muonium" && thick === 1 ? "The measured line of muonium is at 4,463 megahertz. The muon is lighter than a proton and gives way a little, and that makes the cloud slightly wider." : factor > 1 ? `A stronger grip of the two magnets, so ${name} must send a higher frequency than hydrogen, and a shorter wave.` : `A weaker grip of the two magnets, so ${name} must send a lower frequency than hydrogen, and a longer wave.`,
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
  spot: "A field B or the number D = (μe + μp)B is given, and the question asks for the energy of a mixed level, for the gap between the two, or for what a mixed state is made of.",
  teach: [
    "Two ropes are tied to one post. One pulls it north with 2, the other east with 1.5. The post does not feel 3.5. It feels the long side of the triangle, 2.5. The link and the field pull at the pair in the same way, as if at a right angle to each other.",
    "The one rope is the link. It wants the two spins to hold together, half up-down and half down-up. The other rope is the field. It wants to sort them, the one state above and the other below. Whichever is stronger decides how the state looks, and the long side of the triangle says how far the levels are pushed from their middle.",
    "And do not forget where the middle is. Both states have −A on the diagonal, so the two levels lie at −A plus the long side and at −A minus it. Without a field the long side is 2A, and you are back at A and −3A.",
    "What is the state made of? Take its energy and put it into the line for up-down. Then you get the ratio of the two amplitudes. Square it, and you have the ratio of the chances.",
  ],
  see: {
    demo: { plot: "spinpair" },
    guess: "This is the upper one of the pair in hydrogen. At no field it is half and half. At 0.05 tesla the field and the link pull equally hard. How much is up-down there: 75 percent, 85, or all of it? Guess, then read it off. Then look at 0.1 and at 0.3 tesla.",
    saw: "At 0.05 tesla it is 85 percent, at 0.1 tesla 95 percent, and at 0.3 tesla 99 percent. The state is sorted quickly at first and then ever more slowly. It never becomes quite pure.",
  },
  plan: [
    "Write down the two numbers on the diagonal: −A + D for up-down and −A − D for down-up. The link is 2A.",
    "Take the long side of the triangle: √(4A² + D²).",
    "Upper level: −A plus the long side. Lower level: −A minus it. The gap is twice the long side.",
    "For the shares: ratio = (E − the number of up-down) / link. Square it, then divide by the sum of both parts.",
    "Check with no field: A and −3A, half and half.",
  ],
  say: {
    ask: "Why do the two mixed levels start out flat when the field is turned on, and only later rise and fall in step with it?",
    points: ["The link and the field work like the two short sides of a right triangle", "A little of the second side makes the long side hardly longer", "Without a field the electron is half up and half down, so there is no magnet for the field to pull at", "In a strong field the state is sorted, and then it moves in step with the field"],
    model: "Without a field each of the two states has its electron half up and half down. So on average there is no magnet, and a weak field has nothing to get hold of. It first has to sort the state a little, and only then can it push. In the triangle you see the same. If one side is two and the other is tiny, the long side is still about two. Once the field side is much longer than the link, the long side is nearly the field side, and the level goes along with the field.",
  },
  step: "The mixed pair",
  before: { lesson: "more-two-states", what: "two unequal states with a link: the average plus or minus the long side of a triangle" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const D = r.pick([0.5, 0.8, 1, 1.2, 1.5, 1.8, 2, 2.1, 2.5, 3, 3.5, 3.75, 4, 4.8, 5, 6]), long = Math.hypot(2, D), kind = r.pick(["upper", "lower", "gap", "risen"] as const), atom = r.pick(["hydrogen", "muonium", "tritium"]);
      const value = { upper: long - 1, lower: -1 - long, gap: 2 * long, risen: long - 2 }[kind], text = inA;
      const ask = { upper: "What is the energy of the upper one of the pair?", lower: "What is the energy of the lower one of the pair?", gap: "How large is the gap between the two?", risen: "How far has the upper one of the pair risen, compared with no field?" }[kind];
      const opt = (n: number, why: string, mistake: string, work?: string[]) => ({ text: text(n), value: n, why, mistake, ...(work && { work }) });
      const root = `√(2² + ${num(D)}²) = √${num(4 + D * D, 4)} = ${num(long)}`;
      return {
        question: `An atom of ${atom} is in a magnetic field, and D = (μe + μp)B is ${num(D)}, measured in units of A. The mixed pair has the energies −A ± √(4A² + D²). ${ask}`,
        right: { text: text(value), value, why: { upper: `The long side is ${num(long)}, and the middle of the pair is at −1. So it lies at ${num(value)}.`, lower: `The long side is ${num(long)}, and the middle of the pair is at −1. So it lies at ${num(value)}.`, gap: `Each level is ${num(long)} away from the middle, one up and one down. Together that is ${num(value)}.`, risen: `It lies at −1 + ${num(long)} = ${num(long - 1)}. Without a field it was at 1, so it has risen by ${num(value)}.` }[kind] },
        wrong: {
          upper: [opt(1 + D, "You let the field push it up by the whole D. But link and field are the short sides of a triangle, so they do not add up plainly.", "plain-adding", [`−1 + 2 + ${num(D)} = ${num(1 + D)}`]), opt(long, "That is the long side, the distance from the middle of the pair. The middle is at −1.", "stopped-early", [root]), opt(-1 - long, "That is the lower one of the pair. For the upper one take the plus.", "lost-sign"), opt(D - 1, "That is the number of up-down on the diagonal. The link pushes the level higher still.", "one-part-only", [`−1 + ${num(D)} = ${num(D - 1)}`]), opt(3 + D * D, "The root is missing. 4 + D² is the square of the long side.", "stopped-early", [`−1 + 4 + ${num(D * D)} = ${num(3 + D * D)}`])],
          lower: [opt(-3 - D, "You let the field push it down by the whole D. But link and field are the short sides of a triangle, so they do not add up plainly.", "plain-adding", [`−1 − 2 − ${num(D)} = ${num(-3 - D)}`]), opt(-long, "That is counted from the middle of the pair. The middle is at −1, so it lies one lower.", "stopped-early", [root, `the lower one: ${num(-long)}`]), opt(long - 1, "That is the upper one of the pair. For the lower one take the minus.", "lost-sign"), opt(-1 - D, "That is the number of down-up on the diagonal. The link pushes the level lower still.", "one-part-only", [`−1 − ${num(D)} = ${num(-1 - D)}`])],
          gap: [opt(long, "That is only from the middle of the pair to one of its levels. The other one is just as far away on the other side.", "gap-for-level", [root]), opt(4 + 2 * D, "You added the link and the field plainly. They are the short sides of a triangle.", "plain-adding", [`2 × (2 + ${num(D)}) = ${num(4 + 2 * D)}`]), opt(2 * D, "That is what the field does by itself. The link holds the levels apart as well.", "one-part-only"), opt(4, "That is the gap without a field. The field pushes the two farther apart.", "one-part-only")],
          risen: [opt(D, "You let the level rise by the whole D. Up-up does nearly that. The mixed one starts flat, because of the triangle.", "plain-adding"), opt(long - 1, "That is where it is now, counted from zero. Without a field it was at 1 already.", "stopped-early", [`−1 + ${num(long)} = ${num(long - 1)}`]), opt(long, "That is the long side, its distance from the middle of the pair.", "stopped-early", [root]), opt(2 - long, "The size is right. But the field pushes the two levels of the pair apart, so the upper one goes up.", "lost-sign")],
        }[kind],
        solution: [`The link is 2 and D is ${num(D)}. They are the short sides of a right triangle.`, `The long side is ${root}.`, { upper: `The middle of the pair is at −1. So the upper level is at −1 + ${num(long)} = ${num(value)}.`, lower: `The middle of the pair is at −1. So the lower level is at −1 − ${num(long)} = ${num(value)}.`, gap: `One level lies ${num(long)} above the middle and one ${num(long)} below it. The gap is 2 × ${num(long)} = ${num(value)}.`, risen: `Now it is at −1 + ${num(long)} = ${num(long - 1)}. Without a field it was at −1 + 2 = 1. It has risen by ${num(value)}.` }[kind]],
        sense: { upper: `Without a field it was at 1. The field pushes it up, but by less than D = ${num(D)}.`, lower: `Without a field it was at −3. The field pushes it down, but by less than D = ${num(D)}.`, gap: "Without a field the gap was 4. A field can only make it larger.", risen: `That is less than D = ${num(D)}. ${D < 2 ? "In a weak field a mixed level moves only a little." : "In a stronger field it keeps up with D better and better."}` }[kind],
        proof: () => { const { upper, lower } = mixedPair(D); return { upper, lower, gap: upper - lower, risen: upper - mixedPair(0).upper }[kind]; },
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const D = r.pick([0.4, 0.5, 0.8, 1, 1.2, 1.5, 1.8, 2, 2.4, 2.5, 3, 3.5, 4, 5]), long = Math.hypot(2, D), ratio = (long - D) / 2, more = 1 / (1 + ratio * ratio), askMore = r.chance(0.6), upper = r.chance(0.5);
        // In the upper state up-down has the larger share, in the lower state down-up.
        const big = upper ? "up-down" : "down-up", small = upper ? "down-up" : "up-down", value = 100 * (askMore ? more : 1 - more), E = upper ? long - 1 : -1 - long, own = upper ? D - 1 : -1 - D;
        return {
          question: `A hydrogen atom is in a magnetic field in which D is ${num(D)}, measured in units of A. The link of the mixed pair is 2. How much ${askMore ? big : small} is in the ${upper ? "upper" : "lower"} one of the pair, in percent?`,
          right: { value, why: `The level is at ${num(E)}, and ${big} stands at ${num(own)} on the diagonal. So the amplitudes are as 1 to ${num(ratio)} in size, and the chances as 1 to ${num(ratio * ratio)}.` },
          wrong: [
            { value: 100 * (askMore ? 1 - more : more), why: `That is the share of ${askMore ? small : big}. In the ${upper ? "upper level the state with the higher" : "lower level the state with the lower"} energy has the larger share.`, mistake: "lost-sign" },
            { value: 100 * (askMore ? 1 / (1 + ratio) : ratio / (1 + ratio)), why: "You shared by the amplitudes. The chances go with their squares.", mistake: "not-squared", work: [`${askMore ? 1 : num(ratio)} / (1 + ${num(ratio)}) = ${num(askMore ? 1 / (1 + ratio) : ratio / (1 + ratio))}`] },
            { value: 50, why: "Half and half is right without a field. The field sorts the two.", mistake: "one-part-only" },
            { value: 100 * (askMore ? D / (D + 2) : 2 / (D + 2)), why: "You shared by the strengths of the field and the link. The shares come from the ratio of the amplitudes, squared.", mistake: "plain-adding", work: [`${askMore ? num(D) : 2} / (${num(D)} + 2) = ${num(askMore ? D / (D + 2) : 2 / (D + 2))}`] },
          ],
          typed: { unit: "%", hint: "First the energy of the level. Then the ratio of the amplitudes: (E − H₁₁) / H₁₂. Then the squares." },
          solution: [
            `The long side is √(2² + ${num(D)}²) = ${num(long)}, so the ${upper ? "upper" : "lower"} level is at −1 ${upper ? "+" : "−"} ${num(long)} = ${num(E)}.`,
            `On the diagonal ${big} has −1 ${upper ? "+" : "−"} ${num(D)} = ${num(own)}.`,
            `The amplitude of ${small}, compared with that of ${big}, is (${num(E)} − ${own < 0 ? `(${num(own)})` : num(own)}) / 2 = ${num((E - own) / 2)}.`,
            `Square it: 1 part of ${big}, ${num(ratio * ratio)} parts of ${small}. Together that is ${num(1 + ratio * ratio)}.`,
            `So ${askMore ? big : small} has ${num(askMore ? 1 : ratio * ratio)} / ${num(1 + ratio * ratio)} = ${num(value / 100)}, which is ${num(value)}%.`,
          ],
          sense: D < 1 ? "The field is still weak compared with the link, so it has not moved far from half and half." : D <= 2.5 ? "Field and link are of about the same strength here. So the state is sorted, but not completely." : "The field is stronger than the link, so the state is nearly pure.",
          // Another way: let the table act again and again. What is left in the end is the level farthest from a well chosen zero.
          proof: () => { let [a, b] = [1, 0.3]; const shift = upper ? 20 : -20; for (let i = 0; i < 3000; i++) { const x = (-1 + D + shift) * a + 2 * b, y = 2 * a + (-1 - D + shift) * b, size = Math.hypot(x, y); [a, b] = [x / size, y / size]; } const upDown = 100 * a * a; return askMore === upper ? upDown : 100 - upDown; },
        };
      }
      const [atom, link, , fields] = r.pick(IN_FIELD), B = r.pick(fields), D = 57.9 * B, long = Math.hypot(link, D), value = 2 * long, weak = D < link;
      return {
        question: `An atom of ${atom} is in a field of ${num(B)} tesla. In one tesla μe B is 57.9 millionths of an eV, and the magnet of the nucleus hardly counts. The link 2A between up-down and down-up is ${num(link)} millionths of an eV. How large is the gap between the two mixed levels, in millionths of an eV?`,
        right: { value, why: `The field gives D = 57.9 × ${num(B)} = ${num(D)}. The long side is ${num(long)}, and the gap is twice that.` },
        wrong: [
          { value: long, why: "That is from the middle of the pair to one level. The other level is just as far away on the other side.", mistake: "gap-for-level", work: [`√(${num(link)}² + ${num(D)}²) = ${num(long)}`] },
          { value: 2 * (link + D), why: "You added the link and the field plainly. They are the short sides of a right triangle.", mistake: "plain-adding", work: [`2 × (${num(link)} + ${num(D)}) = ${num(2 * (link + D))}`] },
          { value: 2 * D, why: "That is the field alone. The link pushes the two levels apart as well.", mistake: "one-part-only", work: [`2 × ${num(D)} = ${num(2 * D)}`] },
          { value: 2 * link, why: "That is the gap without any field.", mistake: "one-part-only", work: [`4A = 2 × ${num(link)} = ${num(2 * link)}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "First D in this field. Then link and D are the short sides of a right triangle. And the gap reaches from the lower to the upper level." },
        solution: [`D = μe B = 57.9 × ${num(B)} = ${num(D)} millionths of an eV.`, `The link is ${num(link)}. The long side is √(${num(link)}² + ${num(D)}²) = ${num(long)}.`, `One level lies that far above the middle of the pair, the other that far below. So the gap is 2 × ${num(long)} = ${num(value)} millionths of an eV.`],
        sense: weak ? `Without a field the gap is ${num(2 * link)}. This field is weaker than the link, so the gap has grown only a little.` : D < 2 * link ? `Without a field the gap is ${num(2 * link)}. Here the field is a little stronger than the link, and together they push the levels far apart.` : `Without a field the gap is ${num(2 * link)}. Here the field is much stronger than the link, and the gap is already close to 2D = ${num(2 * D)}.`,
        proof: () => { const { upper, lower } = mixedPair(D, link, -link / 2); return upper - lower; },
      };
    }
    const kind = r.pick(["share", "times", "meet"] as const);
    if (kind === "meet") {
      const A = r.pick([1.2, 1.5, 2, 2.4, 3, 3.6, 4.5]), mp = r.pick([0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), value = A / mp;
      if (value < 6 || value > 45) return null;
      return {
        question: `An atom like hydrogen has A = ${num(A)} millionths of an eV. In one tesla the electron's magnet brings 57.9 millionths of an eV, and that of the nucleus ${num(mp)}. In a weak field up-up lies above the upper one of the mixed pair. In a very strong field it is the other way around. At about which field do the two meet, in tesla? (In a strong field the root √(4A² + D²) is as good as D.)`,
        right: { value, why: `Up-up is at A + (μe − μp)B, and the mixed one at −A + (μe + μp)B. They are equal when 2A = 2μp B, so at ${num(A)} / ${num(mp)} = ${num(value)} tesla.` },
        wrong: [
          { value: 2 * value, why: "The nucleus brings energy in both states, −μp B in up-up and +μp B in the mixed one. So the two approach each other twice as fast as you counted.", mistake: "one-part-only", work: [`2 × ${num(A)} / ${num(mp)} = ${num(2 * value)}`] },
          { value: (2 * A) / 57.9, why: "There the field and the link pull equally hard. In both states the electron is up, so its part is the same and drops out. The nucleus has to do it.", mistake: "one-part-only", work: [`2 × ${num(A)} / 57.9 = ${num((2 * A) / 57.9)}`] },
          { value: value / 2, why: "Up-up is at +A and the mixed one at −A, so 2A lie between them and not only A.", mistake: "gap-for-level", work: [`${num(A)} = 2 × ${num(mp)} × B`, `B = ${num(value / 2)}`] },
          { value: mp / A, why: "The fraction is turned over. A weaker nucleus needs a stronger field, not a weaker one.", mistake: "upside-down", work: [`${num(mp)} / ${num(A)} = ${num(mp / A)}`] },
        ],
        typed: { unit: "tesla", hint: "Write down both energies for a strong field. What do they have in common, and in what do they differ?" },
        solution: [`Up-up: E = A + μe B − μp B. It runs straight in any field.`, "The mixed one in a strong field: E = −A + D = −A + μe B + μp B.", "The part μe B is the same in both, because the electron is up in both. It drops out.", "What is left: A − μp B = −A + μp B, so 2A = 2μp B, and B = A / μp.", `B = ${num(A)} / ${num(mp)} = ${num(value)} tesla.`],
        sense: "For real hydrogen it is 1.47 / 0.088, about 17 tesla. That is a strong magnet, but laboratories have it. The electron plays no part, though its magnet is hundreds of times stronger.",
        proof: () => solve((B) => mixedPair((57.9 + mp) * B, 2 * A, -A).upper - A - (57.9 - mp) * B, value * 0.4, value * 2.5),
      };
    }
    const [atom, , even] = r.pick(IN_FIELD), small = even < 0.01, scale = small ? 1000 : 1, unit = small ? "thousandths of a tesla" : "tesla", equal = even * scale;
    if (kind === "times") {
      const k = r.pick([1.1, 1.25, 1.5, 2, 2.5, 3, 4, 5]), root = Math.sqrt(k * k - 1), value = equal * root;
      return {
        question: `In an atom of ${atom}, the field and the link pull equally hard at ${num(equal)} ${unit}. There D is as large as the link 2A. At which field is the gap between the two mixed levels ${num(k)} times as large as without a field?`,
        right: { value, why: `The long side has to be ${num(k)} times the link. So D is √(${num(k)}² − 1) = ${num(root)} times the link, and the field is ${num(root)} × ${num(equal)}.` },
        wrong: [
          { value: equal * (k - 1), why: "You let link and field add up plainly. They are the short sides of a right triangle.", mistake: "plain-adding", work: [`1 + ${num(k - 1)} = ${num(k)}`, `${num(k - 1)} × ${num(equal)} = ${num(equal * (k - 1))}`] },
          { value: equal * k, why: "You let the gap grow in step with the field. But it is there without a field already, and at first it hardly grows.", mistake: "grows-evenly", work: [`${num(k)} × ${num(equal)} = ${num(equal * k)}`] },
          { value: equal * (k * k - 1), why: "The root is missing. That number is the square of the side that you want.", mistake: "stopped-early", work: [`${num(k)}² − 1 = ${num(k * k - 1)}`, `${num(k * k - 1)} × ${num(equal)} = ${num(equal * (k * k - 1))}`] },
          { value: equal * Math.sqrt(k * k + 1), why: "The long side is given here, and a short one is wanted. So the squares have to be subtracted.", mistake: "lost-sign", work: [`√(${num(k)}² + 1) = ${num(Math.sqrt(k * k + 1))}`, `${num(Math.sqrt(k * k + 1))} × ${num(equal)} = ${num(equal * Math.sqrt(k * k + 1))}`] },
        ],
        typed: { unit, hint: "Count in links. The one short side is 1, and the long side has to be the given number. How long is the other short side?" },
        solution: ["The gap is twice the long side of a triangle. Its short sides are the link and D.", `Count in links. Without a field the long side is 1. Now it has to be ${num(k)}.`, `By Pythagoras D² = ${num(k)}² − 1² = ${num(k * k - 1)}, so D = ${num(root)} links.`, `D is 1 link at ${num(equal)} ${unit}, and it grows evenly with the field. So the field is ${num(root)} × ${num(equal)} = ${num(value)} ${unit}.`],
        sense: k < 1.4 ? "The gap has hardly grown, and yet the field is not small. A mixed pair starts flat." : k < 2.1 ? "More than the field at which both pull equally hard, where the gap is 1.41 times as large." : `Here the field is much stronger than the link. So the gap grows nearly in step with it, and the answer is close to ${num(k)} × ${num(equal)}.`,
        proof: () => solve((B) => { const { upper, lower } = mixedPair((2 * B) / equal); return (upper - lower) / 4 - k; }, 0, equal * k * 2),
      };
    }
    const percent = r.pick([60, 65, 70, 75, 80, 85, 90, 95, 98]), ratio = Math.sqrt((100 - percent) / percent), D = 1 / ratio - ratio, value = (equal * D) / 2, x = percent / 100;
    return {
      question: `In an atom of ${atom}, the field and the link pull equally hard at ${num(equal)} ${unit}. There D is as large as the link 2A. At which field is the upper one of the mixed pair ${percent} percent up-down and ${100 - percent} percent down-up?`,
      right: { value, why: `The amplitudes are as 1 to ${num(ratio)}. That needs D = ${num(D)} A, which is ${num(D / 2)} times the link.` },
      wrong: [
        { value: (equal * (x / (1 - x) - (1 - x) / x)) / 2, why: "You worked with the chances where the amplitudes belong. Take the root of the ratio first.", mistake: "not-squared", work: [`${num((1 - x) / x)} instead of √${num((1 - x) / x)}`, `(1 / ${num((1 - x) / x)} − ${num((1 - x) / x)}) / 2 = ${num((x / (1 - x) - (1 - x) / x) / 2)} links`, `${num((x / (1 - x) - (1 - x) / x) / 2)} × ${num(equal)} = ${num((equal * (x / (1 - x) - (1 - x) / x)) / 2)}`] },
        { value: equal * D, why: `D is counted in A here, and the link is 2A. So D is ${num(D / 2)} times the link, not ${num(D)} times.`, mistake: "gap-for-level", work: [`${num(D)} × ${num(equal)} = ${num(equal * D)}`] },
        { value: equal * x, why: "The shares do not grow evenly with the field. They start at half and half and go ever more slowly toward 100 percent.", mistake: "grows-evenly", work: [`${num(x)} × ${num(equal)} = ${num(equal * x)}`] },
        { value: equal * (2 * x - 1), why: "The shares move from 50 to 100 percent, that is right. But they do not do it evenly, and it is not finished when field and link are equal.", mistake: "grows-evenly", work: [`(${percent} − 50) / 50 = ${num(2 * x - 1)}`, `${num(2 * x - 1)} × ${num(equal)} = ${num(equal * (2 * x - 1))}`] },
      ],
      typed: { unit, hint: "Go backward. From the chances to the amplitudes, a root. Then both lines of the law give you the ratio, and with it D." },
      solution: [
        `The chances are as ${percent} to ${100 - percent}, so the amplitudes are as 1 to √(${100 - percent}/${percent}) = ${num(ratio)}.`,
        `The line for up-down says E − (−A + D) = 2A × ${num(ratio)}. The line for down-up says E − (−A − D) = 2A / ${num(ratio)}.`,
        `Subtract the two: 2D = 2A × (${num(1 / ratio)} − ${num(ratio)}), so D = ${num(D)} A. That is ${num(D / 2)} times the link 2A.`,
        `D grows evenly with the field, and it is one link at ${num(equal)} ${unit}. So the field is ${num(D / 2)} × ${num(equal)} = ${num(value)} ${unit}.`,
      ],
      sense: "When field and link pull equally hard, the shares are 85 to 15. " + (percent < 85 ? "Here the state is less sorted, so the field has to be weaker than that." : percent === 85 ? "That is just the case here." : "Here the state is sorted further, so the field has to be stronger than that."),
      proof: () => solve((B) => { const D1 = (2 * B) / equal, up = mixedPair(D1).upper, a2 = (up - (-1 + D1)) / 2; return 1 / (1 + a2 * a2) - x; }, 0, equal * 20),
    };
  },
};

const weakField: Idea = {
  id: "weak-or-strong", name: "Four states in a weak and a strong field", concept: true,
  spot: "No long calculation is asked for, but which state moves, which way and how fast, which gap answers to a wave, and whether the two spins act as one thing or as two.",
  teach: [
    "Imagine four small ships, each with a sail. The wind is the field, and the sail is the magnet of the electron. Up-up has its sail set one way: it is driven upward. Down-down has it set the other way: it is driven downward. The sum and the difference have half a sail each way. The two halves cancel, and a light wind does not move them.",
    "The proton is hardly a sail at all, for its magnet is 658 times weaker. So ask first, always: which way does the electron point? That tells you nearly everything.",
    "If the wind gets stronger, it begins to turn the half sails. The sum takes on more of electron up, the difference more of electron down. Only then do they move, and the more they are turned, the better the wind gets hold of them. So at first they move with the square of the field: ten times the field, a hundred times the shift.",
    "In a storm each sail stands as the wind wants it. Then there are two pairs, one with the electron up and one with the electron down, and what the nucleus does makes only a small difference inside each pair.",
  ],
  see: {
    demo: { plot: "zeeman" },
    guess: "Look at the four levels near zero field. Which two leave at once, straight up and straight down? And what will the gap of the mixed pair do from 0 to 0.05 tesla: hardly change, grow by 40 percent, or double? It begins at 1,420 megahertz.",
    saw: "Both up and both down leave at once. The mixed ones start flat. At 0.05 tesla their gap is 1,995 megahertz, 40 percent more. At 0.1 tesla it is 3,141, and from there on it grows almost in step with the field.",
  },
  plan: [
    "Name the state, and ask which way its electron points: up, down, or half and half.",
    "Up costs energy in a field, down saves it. Half and half does nothing at first.",
    "Is the field weak or strong? The border is where μe B is as large as the link, for hydrogen at 0.05 tesla.",
    "For a wave: can one single spin lead from the one state to the other?",
  ],
  say: {
    ask: "Why does a weak field move up-up at once, but leave the sum of up-down and down-up nearly where it was?",
    points: ["What the field pulls at is mainly the electron's magnet", "In up-up the electron has a definite direction", "In the sum the electron is half up and half down, so on average it has no magnet along the field", "Only when the field has begun to sort the sum does it move, and that goes with the square of the field"],
    model: "The field pulls almost only at the electron. In up-up the electron points up, and that costs energy at once, the more the stronger the field. In the sum the electron is up in one half and down in the other. The one half would rise and the other would sink, so on average nothing happens. The field first has to change the mixture a little, and that is why the sum moves only with the square of the field.",
  },
  step: "What the field adds",
  before: { lesson: "maser", what: "the levels of ammonia in an electric field, flat at first and then straight" },
  make: fromCases({
    1: [
      (r) => {
        const [state, right, why, turn] = r.pick([
          ["up-up", "Up, in step with the field", "The electron is up, and its magnet points against its spin. So it stands against the field, and that costs energy.", "The electron is up"],
          ["down-down", "Down, in step with the field", "The electron is down, so its magnet points along the field, and that saves energy.", "The electron is down"],
          ["the sum of up-down and down-up", "It hardly moves at first", "The electron is half up and half down in it. On average it has no magnet along the field.", "The electron is half up and half down"],
          ["the difference of up-down and down-up", "It hardly moves at first", "The electron is half up and half down in it. On average it has no magnet along the field.", "The electron is half up and half down"],
        ] as const), half = state.length > 12;
        const others = (["Up, in step with the field", "Down, in step with the field", "It hardly moves at first"] as const).filter((t) => t !== right);
        return {
          question: `A hydrogen atom is in ${half ? "" : "the state "}${state}. A weak magnetic field, pointing up, is slowly turned on. Which way does the energy of the state go?`,
          right: [right, why],
          wrong: others.map((t): [string, string, string] => [t, half ? "For that it would need a magnet along the field. But in the one half the electron is up and in the other half it is down." : t.startsWith("It") ? "That is true for the sum and the difference. Here the electron has a definite direction, so the field gets hold of it at once." : "The size is right and the direction is not. The electron's magnet points against its spin, because its charge is negative.", half || t.startsWith("It") ? "treats-alike" : "lost-sign"]),
          solution: ["The proton's magnet is 658 times weaker, so ask about the electron first.", `${turn} in this state.`, half ? "The half with the electron up would rise, and the other half would sink. On average nothing happens at first." : "The electron's magnet points against its spin. A magnet against the field costs energy, and along the field it saves energy.", `So: ${right.charAt(0).toLowerCase()}${right.slice(1)}.`],
          sense: "In the graph of the four levels two lines leave the start at a slant, and two leave it flat.",
          because: half ? "Turn the whole atom upside down, and this state is the same as before. So it cannot matter to it whether the field points up or down, and a shift in step with the field would have to turn around." : "Turn the field around, and the atom would have to go the other way. For a state with a definite direction that is just what the energy μe B does.",
        };
      },
      (r) => {
        const times = r.pick([2, 3, 4, 5, 10]), mixed = r.chance(0.5), state = mixed ? "the sum of up-down and down-up" : r.pick(["up-up", "down-down"]);
        return {
          question: `In a very weak field the energy of ${state} is shifted a little. The field is then made ${times} times as strong, and is still very weak. How does the shift change?`,
          right: [`It gets ${mixed ? times * times : times} times as large`, mixed ? `This state has no magnet on average. The field has to make one first, and then it pulls at it. So the field counts twice: ${times} × ${times}.` : `This state has a magnet of a fixed size. So the energy goes evenly with the field.`],
          wrong: mixed
            ? [[`It gets ${times} times as large`, "That is how up-up moves, with a magnet of a fixed size. The sum starts flat.", "grows-evenly"], ["It stays as it is", "It is small at first, but it is not zero. The field sorts the two halves a little.", "treats-alike"]]
            : [[`It gets ${times * times} times as large`, "That is how the sum moves. In this state the electron has a definite direction from the start.", "treats-alike"], ["It stays as it is", "The energy of a magnet in a field grows with the field.", "one-part-only"]],
          solution: ["Ask whether the state has a magnet along the field before the field is there.", mixed ? "In the sum the electron is half up and half down. So there is none." : "Here the electron has a definite direction. So there is one, of a fixed size.", mixed ? "The field must first pull the mixture a little toward electron up. This makes a small magnet, which grows with the field." : "Its energy is this magnet times the field.", mixed ? `The energy is magnet times field, and both grow ${times} times: ${times * times} times.` : `${times} times the field makes ${times} times the shift.`],
          sense: mixed ? "Put it into √(4A² + D²). For a small D the root grows by D²/(4A), and there is the square." : "In the graph this level is a straight line from the start.",
          because: mixed ? "Turn the field around, and this state must be shifted by the same amount, because it looks the same upside down. A square does not notice a change of sign." : "Turn the field around, and the shift has to turn around too. A square could not do that.",
        };
      },
      {
        question: "Without a field, an instrument that sorts atoms by energy finds hydrogen at two heights. What does it find in a weak field?",
        right: ["Four heights, three of them close together", "Up-up, the sum and down-down now differ a little, and the singlet stays far below."],
        wrong: [["Two heights, both a little higher than before", "The field does not treat all states alike. Up-up rises and down-down sinks.", "treats-alike"], ["Two heights, farther apart than before", "The triplet does not stay together. As soon as a direction is special, its three states differ.", "treats-alike"]],
        solution: ["Without a field there are three states at A and one at −3A.", "In the field up-up goes up and down-down goes down. The sum stays almost where it was.", "So the upper height splits into three, and the lower one stays single."],
        sense: "This is how a level shows how many states are hidden in it. A field pulls them apart, and you can count them.",
        because: "The magnets of the three upper states stand differently to the field: one against it, one along it, and one state has none at first. So no two of them can keep the same energy.",
      },
      (r) => {
        const B = r.pick([1, 2, 3, 5]);
        return {
          question: `In a strong field of ${B} tesla the four levels of hydrogen come in two pairs, one pair high above the other. What do the two states of one pair have in common?`,
          right: ["The direction of the electron", "The electron has nearly all of the magnetism. Up is the high pair, down the low one."],
          wrong: [["The direction of the proton", "The proton's magnet is 658 times weaker. It makes only a small difference inside a pair.", "one-part-only"], ["Both spins point the same way in the one pair, and opposite ways in the other", "That is how it is sorted without a field, more or less. In a strong field the two spins no longer mind each other.", "treats-alike"]],
          solution: [`At 0.05 tesla the field and the link pull equally hard. ${B} tesla is ${B * 20} times that, so the link hardly counts.`, "Each spin then has its own energy in the field.", "For the electron this is 658 times as much as for the proton. So the electron decides whether a level is high or low."],
          sense: "The small gap inside each pair comes mostly from A. There the proton feels which way the electron beside it points.",
          because: `At ${B} tesla the electron brings ${num(57.9 * B)} millionths of an eV up or down, and the link and the proton only a few.`,
        };
      },
      {
        question: "Why does electron up cost energy in a field that points up, and proton up save energy?",
        right: ["The electron's magnet points against its spin, and the proton's along its spin", "The charge of the electron is negative. A magnet has the least energy when it points along the field."],
        wrong: [["When the electron is up, its magnet points up, and up is against the field", "The field points up as well, so that would be along the field, with the least energy. The electron's magnet points down when its spin is up.", "lost-sign"], ["The two attract each other, so they must point opposite ways", "That is the link between the two. Here each one is alone with the field.", "opposite-is-lowest"]],
        solution: ["A magnet has the least energy along the field and the most against it.", "A turning positive charge makes a magnet along the spin. So proton up is a magnet that points up, along the field.", "For the negative electron the magnet points the other way. So electron up is a magnet that points down, against the field."],
        sense: "In the formula you see it in the two signs: +μe B for the electron that is up, −μp B for the proton that is up.",
        because: "A positron has the same mass and spin as an electron, and the opposite charge. For it, up saves energy, just as for the proton.",
      },
    ],
    2: [
      (r) => {
        const B = r.pick([0.001, 0.002, 0.003, 0.004]), f = 14000 * B;
        return {
          question: `In a field of ${B} tesla, a free electron turns over when a wave of ${num(2 * f)} megahertz reaches it. In hydrogen's triplet the neighbors answer at ${num(f)} megahertz. Why only half?`,
          right: ["The step is from the sum to up-up. In the sum the electron is half up and half down, so the energy changes by μe B and not by 2μe B", "A free electron goes all the way from down to up. Here half of that has already been done, so to speak."],
          wrong: [["The proton's magnet works against the electron's and takes half of it away", "The proton's magnet is 658 times weaker. It can change the number by less than a percent.", "one-part-only"], ["In hydrogen the energy is counted from zero, and for a free electron from its lower level", "Nothing is counted differently. A photon pays for the whole step between two levels, here as there. The step itself is smaller.", "gap-for-level"]],
          solution: ["A free electron has two levels, at −μe B and +μe B. The gap is 2μe B.", "In the triplet, up-up has risen by nearly μe B, for its electron is up.", "The sum is still where it was, for its electron is half up and half down.", "So the gap between these neighbors is μe B, half as much."],
          sense: "14,000 megahertz for each tesla. In a small field that is a frequency an ordinary radio could send.",
          because: "The triplet turns as one thing with spin one. It has the magnet of one electron, but twice the spin, so it turns half as fast.",
        };
      },
      (r) => {
        const [from, to, across] = r.pick([["up-up", "the sum of up-down and down-up", true], ["down-down", "the difference of up-down and down-up", true], ["the sum of up-down and down-up", "the difference", false], ["up-up", "the difference of up-down and down-up", true], ["down-down", "the sum of up-down and down-up", true]] as const);
        return {
          question: `A steady weak field points up. A radio wave is to take hydrogen from ${from} to ${to}, and its frequency fits the gap. Along which line must the magnetic field of the wave swing?`,
          right: [across ? "Across the steady field" : "Along the steady field", across ? "One spin has to turn over. That is what a field across does, like σx." : "No spin has to turn over. Only a sign has to change on down, and that is what a field along does, like σz."],
          wrong: [[across ? "Along the steady field" : "Across the steady field", across ? "A field along the line of the spins turns none of them over. It only changes a sign, as σz does." : "A field across turns one spin over. From up-down that leads to up-up or down-down, and not to the difference.", "mixed-tables"], ["That makes no difference, as long as the frequency fits", "The photon must fit, but that is not enough. The wave also has to link the two states.", "one-part-only"]],
          solution: [`Compare ${from} with ${to}.`, across ? "In the first both spins point the same way, in the second they are opposite. So one of them has to turn over." : "Both are made of up-down and down-up. Only the sign between the two is different.", across ? "A field that swings across acts as σx does, and turns a spin over." : "A field that swings along acts as σz does on the electron: plus on up, minus on down. So plus turns into minus between the two.", `So the wave must swing ${across ? "across" : "along"}.`],
          sense: "Experimenters use this. They turn the coil that makes the wave, and see which of the lines disappear.",
          because: across ? "Count the ups. The number changes by one here, and a field along the line cannot change that number." : "Count the ups. There is one up before and after, and a field across always changes that number.",
        };
      },
      (r) => {
        const [B, strong] = r.pick([[0.001, false], [0.003, false], [0.005, false], [0.5, true], [1, true], [5, true]] as const);
        return {
          question: `Hydrogen atoms are in a field of ${B} tesla. Which picture fits them better?`,
          right: strong ? ["Two spins, each of which minds only the field", "Here the field pulls much harder than the link that holds the two spins together."] : ["One thing with spin one or spin zero", "Here the link between the two spins is much stronger than the pull of the field."],
          wrong: [[strong ? "One thing with spin one or spin zero" : "Two spins, each of which minds only the field", strong ? "That holds for a weak field. The border for hydrogen is at 0.05 tesla." : "That holds for a strong field. The border for hydrogen is at 0.05 tesla.", "treats-alike"], ["Two spins that always stand opposite to each other", "Opposite spins are only a part of the states. Up-up and down-down are there in every field.", "opposite-is-lowest"]],
          solution: ["Compare two energies: μe B, by which the field pulls, and 2A, the link.", "They are equal at 0.05 tesla.", `${B} tesla is ${strong ? `${num(B / 0.05)} times more` : `only ${num(B / 0.05)} of that`}, so the ${strong ? "field" : "link"} wins.`],
          sense: strong ? "In the graph the levels run straight here, in two pairs." : "A small fridge magnet has about 0.005 tesla. Even right at such a magnet the two spins hold together.",
          because: strong ? "The upper mixed state is up-down to 99 percent here, so asking for each spin alone gives a sharp answer." : "The upper mixed state is still nearly half up-down and half down-up here, so neither spin has a direction of its own.",
        };
      },
      {
        question: "The line of 21 centimeters comes from a cloud with a weak field in it. Instead of one line there are two, close together. Which two drops make them?",
        right: ["From up-up to the singlet, and from down-down to the singlet", "Up-up has risen a little and down-down has sunk a little. So the one sends a slightly higher frequency and the other a slightly lower one."],
        wrong: [["From the triplet to the singlet, and back from the singlet to the triplet", "Going up takes in a wave and does not send one. And both would have the same frequency.", "lost-sign"], ["From up-up to the singlet, and from the sum to the singlet", "The first is right. But the sum hardly moves in a weak field. The other line comes from the state that sinks.", "one-part-only"]],
        solution: ["The singlet hardly moves in a weak field.", "Up-up has the electron up and rises by nearly μe B. Down-down sinks by the same.", "So the two gaps down to the singlet differ by 2μe B, and there are two frequencies."],
        sense: "In 0.5 billionths of a tesla the two are 14 hertz apart, out of 1,420 million. And yet it has been measured.",
        because: "The distance of the two lines grows with the field and is zero without one. So it must come from states whose energy depends on the field, and these are up-up and down-down.",
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `${who} says: "In the sum of up-down and down-up the two spins are opposite, so its magnets always cancel. No field can ever shift it." What is right?`,
          right: ["On average there is no magnet at first, but the field changes the mixture, and then there is one", "It pulls the state toward electron up. The proton could never cancel the electron anyway, being 658 times weaker."],
          wrong: [["That is right, and the level stays flat in every field", "Look at the graph of the four levels. In a strong field this level rises just as steeply as up-up.", "treats-alike"], ["It is shifted at once and in step with the field, like up-up", "At the very beginning it is flat. The electron is up in one half and down in the other.", "treats-alike"]],
          solution: ["The two magnets do not cancel each other. The electron's is 658 times stronger.", "What cancels are the two halves of the mixture, the electron up in one and down in the other.", "A field makes the one half larger. The balance is lost, and a magnet appears.", "So the level is flat at first and then bends upward."],
          sense: "At 0.05 tesla the upper one of the pair is already up-down to 85 percent.",
          because: "The formula √(4A² + D²) says the same. For a small D the root stays at 2A, and for a large D it follows D.",
        };
      },
    ],
    3: [
      (r) => {
        const hertz = r.pick([6, 8, 10, 14, 17, 20, 28]), n = hertz / 28;
        return {
          question: `A radio telescope finds that the hydrogen line of a gas cloud is split into two lines, ${hertz} hertz apart. In one tesla up-up would go up by 14 billion hertz and down-down would go down by as much. How strong is the field in the cloud?`,
          right: [amount(n, "billionths of a tesla"), `The two lines move apart by 28 billion hertz for each tesla, and ${hertz} / 28 billion is ${n === 1 ? "one billionth" : `${num(n)} billionths`}.`],
          wrong: [[amount(2 * n, "billionths of a tesla"), "You counted one of the two lines. The other one moves just as far, the other way.", "one-part-only", [`${hertz} / 14 = ${num(2 * n)}`]], [amount(28 / hertz, "billionths of a tesla"), "The fraction is turned over. A larger split has to mean a stronger field.", "upside-down", [`28 / ${hertz} = ${num(28 / hertz)}`]], [amount(n / 2, "billionths of a tesla"), "The 28 billion are for both lines together already. You doubled once too often.", "counting", [`${hertz} / 56 = ${num(n / 2)}`]]],
          solution: ["The singlet does not move. The frequency of up-up goes up with the field, that of down-down goes down.", "For each tesla they come 14 + 14 = 28 billion hertz apart.", `Here they are ${hertz} hertz apart: ${hertz} / 28 billion = ${amount(n, "billionths of a tesla")}.`],
          sense: `The Earth's field is about 50,000 billionths of a tesla. This one is some ${num(50000 / n, 1)} times weaker, but it fills the space between the stars.`,
          because: `Try it backward. In ${amount(n, "billionths of a tesla")} each line moves by 14 × ${num(n)} = ${num(14 * n)} hertz, one up and one down, and that makes ${hertz} hertz between them.`,
        };
      },
      {
        question: "In positronium a positron stands in for the proton. Its magnet is just as strong as the electron's, but it points along the spin. What does a field do to up-up of positronium?",
        right: ["Nothing at all", "Both spins are up, so the two magnets point opposite ways. And here they are equally strong, so they cancel completely."],
        wrong: [["It shifts it twice as much as in hydrogen, since both are strong magnets", "Both are strong, that is true. But for equal spins the two magnets are opposite, for one charge is negative and the other positive.", "lost-sign"], ["It shifts it as in hydrogen, since the electron is the same", "In hydrogen the other magnet hardly counts. Here it is as strong as the electron's.", "one-part-only"]],
        solution: ["For up-up the energy is A + (μe − μp)B, with the magnet of the partner in place of μp.", "The positron's magnet has the same strength as the electron's. So the difference in the bracket is zero.", "The energy stays at A in every field.", "What the field does change is the mixed pair, since there D = (μe + μe)B is twice as large as with the electron alone."],
        sense: "It is just the opposite of hydrogen in a weak field. There up-up moves at once, and the mixed ones hardly.",
        because: "Exchange the two particles for their antiparticles, and up-up of positronium is up-up again, while a magnet would have to turn around. So it has none.",
      },
      (r) => {
        const [atom, times] = r.pick([["muonium, where A is 3.1 times larger than in hydrogen", "three times larger"], ["phosphorus in silicon, where A is 12 times smaller than in hydrogen", "twelve times smaller"]] as const), larger = times.includes("larger");
        return {
          question: `Take ${atom}. The nucleus is a very weak magnet there too, next to the electron. What is different in a magnetic field?`,
          right: [`The spins let go of each other at a field that is ${times}. In a weak field the neighbors in the triplet have the same gap as in hydrogen`, "The border lies where μe B is as large as the link 2A. But the gap of the neighbors is μe B, and there is no A in it."],
          wrong: [[`Both are ${times}, the border and the gap of the neighbors`, "The gap of the neighbors comes from the electron's magnet and the field alone. The link has no part in it.", "treats-alike"], ["Nothing is different, for the electron is the same", "The electron is the same, but the link is not. It decides how long the two spins hold together.", "one-part-only"]],
          solution: ["Two energies play against each other: the pull of the field, μe B, and the link, 2A.", `The electron's magnet is the same. The link is ${times}.`, `So the field that matches the link is ${times}, too.`, "In a weak field up-up rises by μe B and the sum stays. This gap has no A in it, so it is the same in all these atoms."],
          sense: larger ? "The border for hydrogen is at 0.05 tesla. For muonium it is at 0.16." : "The border for hydrogen is at 0.05 tesla. For phosphorus in silicon it is at 0.004, less than a small fridge magnet has.",
          because: "Draw the four levels with the field counted in borders and the energy counted in A. Then the picture is the same for all these atoms, and only the scale of the field changes.",
        };
      },
      (r) => {
        const B = r.pick([1, 2, 3, 5]);
        return {
          question: `Hydrogen is in a strong field of ${B} tesla, and somebody prepares the electron up and the proton down. Without a field this state would trade back and forth. What does it do here?`,
          right: ["It stays almost entirely as it is", "In a strong field up-down is nearly a state of definite energy. Down-up lies far below it, and the link can move only a tiny part over."],
          wrong: [["It trades as completely as before, only faster", "It does go faster, since the gap is larger. But the two are not alike any more, so only a small part goes over.", "treats-alike"], ["It is now the lowest state, since the spins are opposite, and there it stays", "With the electron up it is even the upper one of the pair. It does stay, but for another reason: it is nearly a level.", "opposite-is-lowest"]],
          solution: ["Trading is complete only between two states that are alike.", `Here the electron costs 57.9 × ${B} = ${num(57.9 * B)} millionths of an eV when it is up, and it saves as much when it is down. The two are far apart.`, "The link is only 2.94, and it cannot bridge that.", `At most a share of 2.94² / (2.94² + ${num(57.9 * B)}²) goes over, which is ${num((100 * 2.94 ** 2) / (2.94 ** 2 + (57.9 * B) ** 2), 2)} percent.`],
          sense: "It is the same with two pendulums on one string. If one is much shorter than the other, they hardly take up each other's swing.",
          because: `In the upper one of the mixed pair ${num(50 + (50 * B) / Math.hypot(B, 0.0507), 4)} percent is up-down here. A state that is nearly a level hardly changes.`,
        };
      },
      {
        question: "A very careful friend asks: \"How can you be sure, without any formula, that the sum of up-down and down-up is not shifted in step with a weak field?\" Which argument holds?",
        right: ["Turn the atom upside down, and the sum is the same state. So a field that points up and one that points down must shift it equally, and a shift in step with the field would change its sign", "Up-down and down-up trade places when you turn the atom over, and their sum does not notice."],
        wrong: [["The two spins are opposite, so the two magnets cancel each other", "The proton's magnet is 658 times weaker. It could never cancel the electron's.", "one-part-only"], ["A weak field has too little energy to move any level", "It moves up-up at once, in step with the field. So it is not a matter of strength.", "treats-alike"]],
        solution: ["Turn everything over, the atom and the field. Nothing real has changed, so the energy is the same.", "The sum turns into itself: up-down becomes down-up, and down-up becomes up-down.", "So the sum has the same energy in a field that points up and in one that points down.", "A shift like \"some number times B\" would turn its sign around with B. Only a shift like B² is allowed."],
        sense: "With up-up it is different. Turned over it is down-down, another state. So up-up may rise while down-down sinks.",
        because: "Put numbers into −1 + √(4 + D²). With D = 0.1 and with D = −0.1 you get the same, 1.0025, and that is 0.01 divided by 4 above 1.",
      },
      (r) => {
        const times = r.pick([2, 3]);
        return {
          question: `Six gaps, five lines: no single photon of a weak wave leads from up-up to down-down. Suppose the wave is made very strong. Its frequency is ${times === 2 ? "half" : "a third"} of what that gap would need. Can an atom go all the way by taking in ${times} photons, each of which turns one spin over?`,
          right: times === 2 ? ["Yes, with two photons, each of which turns one spin over", "Two spins have to turn, and two photons can do it, one spin each. Together they bring the whole energy of the gap."] : ["No, for with three turnings one spin would end as it began", "Three photons bring enough energy. But two spins have to turn over once, and a third turning would undo one of them."],
          wrong: times === 2 ? [["No, for the frequency does not fit the gap", "One photon does not fit. Two together do, and in a strong wave an atom can take both at once.", "one-part-only"], ["No, a wave can never turn both spins over", "One photon turns one spin. With two photons there is one for each.", "one-part-only"]] : [["Yes, for three photons bring just the energy of the gap", "The energy is right. But the spins must end right as well: both turned over, and neither of them twice.", "one-part-only"], ["Yes, if the wave is strong enough", "A stronger wave makes rare things more frequent. It cannot turn an odd number of turnings into two.", "one-part-only"]],
          solution: ["Two things must fit: the energy, and which spins are turned over.", `${times === 2 ? "Two" : "Three"} photons at 1/${times} of the gap bring the whole energy. That part fits.`, "From up-up to down-down, the electron and the proton each have to turn over once. That is two turnings.", times === 2 ? "Two photons can turn two spins, one each. So it is possible, and it is rare as long as the wave is weak." : "With three turnings one spin is turned twice, or one of them three times and the other not at all. The end is never down-down."],
          sense: "For a weak wave the chance that two photons come at the same moment is tiny. That is why the lesson counts five lines.",
          because: `Count the ups. Each turning changes their number by one, up or down. From two ups to none takes an even number of turnings, and ${times} is ${times === 2 ? "even" : "odd"}.`,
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
  spot: "An atom waits millions of years, and the question is how many send now, how much hydrogen there must be, or how much of it reaches us.",
  teach: [
    "In a town of a million people somebody turns eighty nearly every hour, though each of them does it only once in a lifetime. Nobody has to hurry. It is enough that there are many. One year has 8,766 hours, and if 9,000 people of the town turn eighty this year, that is about one in each hour.",
    "The rule is a division: the number of those who can, divided by how long each one waits on average. If 600 things each wait 60 seconds on average, about 10 of them go in every second.",
    "For hydrogen the waiting time is 11 million years, or 3.5 × 10¹⁴ seconds. Only the atoms in the upper level can send, and that is three out of four, because three of the four states are up there. So with 3.5 × 10¹⁴ atoms in the upper level about one photon leaves every second. That many atoms weigh less than a billionth of a gram, and a gas cloud weighs more than a star.",
    "What reaches us is much less. The photons leave in all directions, and at our distance they are spread over a huge sphere. A dish catches as much of them as it covers of that sphere.",
  ],
  see: {
    demo: { plot: "tosses" },
    guess: "Sixty atoms are watched, and each has the chance 0.2 to send while you look. How many will send, most likely? And could it be none at all? Set 60 tries and the chance 0.2, and look first where the hill stands.",
    saw: "The hill stands at 12, which is 60 × 0.2, and it is about 3 wide to each side. None at all practically never happens. With more atoms the number gets ever more certain, though nobody can say which atom will be the next.",
  },
  plan: [
    "How many atoms are there? From a mass, divide by the mass of one atom.",
    "Take three quarters of them: only the triplet can send.",
    "Turn the waiting time into seconds and divide the number of atoms by it.",
    "Does it have to reach a dish? Then multiply by the area of the dish over 4π times the distance squared.",
    "Check: more atoms means more photons, and a longer wait means fewer.",
  ],
  say: {
    ask: "An atom needs 11 million years to send its photon. How can a telescope hear hydrogen every second of the night?",
    points: ["11 million years is the average for one single atom", "Some atoms send early and some late, at random", "A cloud has an unimaginable number of atoms", "The number that send in each second is the number of atoms divided by the waiting time"],
    model: "Eleven million years is the average for one atom, and nobody knows when a certain one will send. But a cloud with as much hydrogen as the Sun has mass holds more than 10⁵⁷ atoms. Divide that by the waiting time in seconds, and more than 10⁴² of them send in every second. Nothing makes them hurry. There are so many that at every moment some of them are just doing it.",
  },
  step: "How many send right now?",
  before: { lesson: "probability", what: "that a small chance times a large number of tries gives what to expect" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [what, power] = r.pick([["A glass bulb in a hydrogen maser holds", 12], ["A cubic kilometer of a gas cloud between the stars holds", 16], ["A glass tube in which hydrogen is split into single atoms holds", 20], ["The thin cloud of hydrogen around a comet holds", 35], ["A very small cloud between the stars holds", 50], ["A piece of a gas cloud holds", 52]] as const), front = r.pick([1.4, 2, 3.5, 5, 7, 9]), N = front * 10 ** power, value = N / WAIT;
        if ([value, N, N * WAIT].some(bare)) return null;
        return {
          question: `${what} ${num(N)} hydrogen atoms in the upper level. Each of them waits 3.5 × 10¹⁴ seconds on average before it sends its photon by itself. How many photons leave in each second?`,
          right: { text: `${num(value)} photons`, value, why: `The number of atoms divided by the waiting time: ${num(N)} / (3.5 × 10¹⁴) = ${num(value)}.` },
          wrong: [
            { text: `${num(N * WAIT)} photons`, value: N * WAIT, why: "You multiplied. But if each atom waits longer, fewer of them send in a second.", mistake: "upside-down", work: [`${num(N)} × 3.5 × 10¹⁴ = ${num(N * WAIT)}`] },
            { text: "0 photons, for 11 million years have to pass first", value: 0, why: "That is the average for one atom. They do not all wait together and then go. Some send early and some late.", mistake: "must-be-hurried" },
            { text: `${num(N)} photons`, value: N, why: "They cannot all send in the same second. Each of them waits a very long time, on average.", mistake: "one-part-only" },
          ],
          solution: ["Each atom sends once in 3.5 × 10¹⁴ seconds, on average.", "So in one second one atom out of 3.5 × 10¹⁴ does it.", `${num(N)} / (3.5 × 10¹⁴) = ${num(value)} photons in each second.`],
          sense: value < 1 ? "Less than one a second. For such a small number you would have to wait for each photon. In a maser a wave makes them send much sooner." : "Each single atom is terribly slow, and still many photons leave, because there are so many atoms.",
          proof: () => goneIn(N, 1, WAIT),
        };
      }
      if (kind === 1) {
        const [every, seconds] = r.pick([["every second", 1], ["every minute", 60], ["every hour", 3600], ["ten times a second", 0.1], ["a thousand times a second", 0.001], ["once a day", 86400]] as const), quick = r.pick([[3.5, 14, "Hydrogen atoms in the upper level"], [2.1, 16, "Atoms of heavy hydrogen in the upper level"], [2, 8, "Some molecules in a gas cloud"], [5, 10, "Some molecules in a gas cloud"], [8, 12, "Some ions in hot gas"]] as const), wait = quick[0] * 10 ** quick[1], value = wait / seconds;
        if ([value, wait * seconds, value / 4, value / YEAR].some(bare)) return null;
        return {
          question: `${quick[2]} wait ${num(wait)} seconds on average before they send their photon by themselves. How many of them do you need, so that a photon leaves about ${every}?`,
          right: { text: `${num(value)} of them`, value, why: `With ${num(wait)} of them about one goes in each second.${seconds === 1 ? "" : seconds > 1 ? ` For one in ${num(seconds)} seconds you need ${num(seconds)} times fewer.` : ` For ${num(1 / seconds)} a second you need ${num(1 / seconds)} times more.`}` },
          wrong: [
            { text: `${num(wait * seconds)} of them`, value: wait * seconds, why: "The time went in the wrong way around. More photons need more atoms, and fewer photons need fewer.", mistake: "upside-down", work: [`${num(wait)} × ${num(seconds)} = ${num(wait * seconds)}`] },
            { text: "No number will do, since each one has to wait so long", value: 0, why: "The waiting time is an average for one. With enough of them some are always just going.", mistake: "must-be-hurried" },
            { text: `${num(value / 4)} of them`, value: value / 4, why: "You took only a quarter of them. But all of these can send, so nothing has to be taken away.", mistake: "counting", work: [`${num(value)} / 4 = ${num(value / 4)}`] },
            ...(value / YEAR < 10 ? [] : [{ text: `${num(value / YEAR)} of them`, value: value / YEAR, why: "You turned the waiting time into years. But the photons are counted in seconds, so the waiting time has to stay in seconds.", mistake: "unit-slip", work: [`${num(wait)} / (3.156 × 10⁷) = ${num(wait / YEAR)} years`, ...(seconds === 1 ? [] : [`${num(wait / YEAR)} / ${num(seconds)} = ${num(value / YEAR)}`])] }]),
          ],
          solution: [`Each one goes once in ${num(wait)} seconds, on average.`, `So with ${num(wait)} of them there is about one photon in each second.`, `You want one ${seconds === 1 ? "in each second" : `in ${num(seconds)} seconds`}, so you need ${num(wait)} / ${num(seconds)} = ${num(value)}.`],
          sense: value > 1e17 ? "In a gram of hydrogen there are 6 × 10²³ atoms. So this is still a tiny speck of matter." : "That is a tiny speck of matter. A gram of hydrogen has 6 × 10²³ atoms.",
          proof: () => solve((n) => goneIn(n, seconds, wait) - 1, 0, value * 7),
        };
      }
      const all = r.pick([2, 4, 6, 8, 12, 20, 28, 40]), power = r.pick([14, 16, 18, 21, 24, 30, 45]), N = all * 10 ** power, value = (0.75 * N) / WAIT;
      if ([value, N / WAIT, N / 4 / WAIT, N / 2 / WAIT].some(bare)) return null;
      return {
        question: `There are ${num(N)} hydrogen atoms in a piece of cold gas between the stars. The knocks between them have spread them evenly over the four spin states. Atoms in the upper level send their photon after 3.5 × 10¹⁴ seconds on average. How many photons leave in each second?`,
        right: { text: `${num(value)} photons`, value, why: `Three of the four states are up, so ${num(0.75 * N)} atoms can send. Divided by the waiting time that is ${num(value)}.` },
        wrong: [
          { text: `${num(N / WAIT)} photons`, value: N / WAIT, why: "You let all atoms send. A quarter of them sit in the singlet, and there is nothing below it.", mistake: "one-part-only", work: [`${num(N)} / (3.5 × 10¹⁴) = ${num(N / WAIT)}`] },
          { text: `${num((0.25 * N) / WAIT)} photons`, value: (0.25 * N) / WAIT, why: "You took the quarter in the singlet. Those are the ones that cannot send. The three states of the triplet lie above it.", mistake: "counting", work: [`${num(0.25 * N)} / (3.5 × 10¹⁴) = ${num((0.25 * N) / WAIT)}`] },
          { text: `${num(N / 2 / WAIT)} photons`, value: N / 2 / WAIT, why: "Two levels do not mean half and half. The upper one has three states and the lower one only one.", mistake: "counting", work: [`${num(N / 2)} / (3.5 × 10¹⁴) = ${num(N / 2 / WAIT)}`] },
        ],
        solution: ["The gap is tiny compared with the energy of the knocks. So each of the four states holds the same number of atoms.", `Three states are up. That makes ¾ × ${num(N)} = ${num(0.75 * N)} atoms that can send.`, `Divide by the waiting time: ${num(0.75 * N)} / (3.5 × 10¹⁴) = ${num(value)} photons in each second.`],
        sense: "The photons that leave do not empty the upper level, because the knocks between the atoms keep filling it again.",
        proof: () => { let sum = 0; for (const up of [true, true, true, false]) sum += up ? goneIn(N / 4, 1, WAIT) : 0; return sum; },
      };
    }
    if (level === 2) {
      const suns = r.pick([0.5, 2, 5, 12, 20, 35, 60, 80, 150, 300, 700, 1500, 5000, 20000]), perSun = ((SUN / ATOM) * 0.75) / WAIT, kind = r.int(0, 2);
      if (kind === 0) {
        const thick = r.pick([0.5, 2, 5, 20, 30, 50]), wide = r.pick([2, 3, 5, 10, 15, 20, 30]), room = (wide * LIGHT_YEAR) ** 3, atoms = thick * 1e6 * room, value = (0.75 * atoms) / WAIT, opt = (n: number, why: string, mistake: string, work?: string[]) => ({ text: `${num(n)} photons`, value: n, why, mistake, ...(work && { work }) });
        if ([value, atoms / WAIT, 0.75 * atoms, value / 1e6].some(bare)) return null;
        return {
          question: `A cloud between the stars is like a box, ${wide} light-years long, wide and high. ${thick === 0.5 ? "On average there is half a hydrogen atom in each cubic centimeter, that is one atom in every two of them" : `In each cubic centimeter there are ${thick} hydrogen atoms`}. An atom in the upper level waits 3.5 × 10¹⁴ seconds on average. How many photons of 21 centimeters leave the cloud in each second? (One light-year is 9.46 × 10¹⁵ meters, and a cubic meter has a million cubic centimeters.)`,
          right: { text: `${num(value)} photons`, value, why: `There are ${num(atoms)} atoms, three quarters of them can send, and divided by the waiting time that makes ${num(value)}.` },
          wrong: [
            opt(value / 1e6, "You counted the atoms of a cubic centimeter for a whole cubic meter. There are a million times as many.", "unit-slip"),
            opt(atoms / WAIT, "You let all atoms send. Only the three upper ones of the four states can.", "one-part-only", [`${num(atoms)} / (3.5 × 10¹⁴) = ${num(atoms / WAIT)}`]),
            opt((0.75 * thick * 1e6 * wide * LIGHT_YEAR) / WAIT, "You took the length of the box once. Its room is length times width times height.", "grows-evenly"),
            opt(0.75 * atoms, "That is how many atoms can send. They do not all do it in the same second.", "stopped-early"),
          ],
          solution: [`One side is ${wide} × 9.46 × 10¹⁵ = ${num(wide * LIGHT_YEAR)} meters. The room inside is that number to the third power: ${num(room)} cubic meters.`, `A cubic meter holds ${num(thick * 1e6)} atoms, so the box holds ${num(atoms)}.`, `Three quarters of them are in the triplet and can send: ${num(0.75 * atoms)}.`, `Each waits 3.5 × 10¹⁴ seconds, so ${num(0.75 * atoms)} / (3.5 × 10¹⁴) = ${num(value)} of them go in each second.`],
          sense: `The cloud has the mass of ${num((atoms * ATOM) / SUN, 2)} Suns, though it is emptier than the best vacuum that a laboratory can make.`,
          proof: () => { const perBit = goneIn(thick * 1e6 * 0.75, 3600, WAIT) / 3600; let sum = 0; const n = 20, bit = (wide * LIGHT_YEAR) / n; for (let i = 0; i < n ** 3; i++) sum += bit ** 3 * perBit; return sum; },
        };
      }
      if (kind === 1) {
        const mass = suns * SUN, atoms = mass / ATOM, value = (0.75 * atoms) / WAIT;
        if ([value, atoms / WAIT, 0.75 * atoms, (0.75 * atoms) / 1.1e7, (0.25 * atoms) / WAIT].some(bare)) return null;
        return {
          question: `A cloud of cold hydrogen has a mass of ${num(mass)} kg, ${suns === 0.5 ? "half as much as the Sun" : `${num(suns)} times as much as the Sun`}. One atom has 1.67 × 10⁻²⁷ kg, and an atom in the upper level waits 3.5 × 10¹⁴ seconds on average. How many photons of 21 centimeters leave the cloud in each second?`,
          right: { text: `${num(value)} photons`, value, why: `There are ${num(atoms)} atoms, three quarters of them can send, and divided by the waiting time that makes ${num(value)}.` },
          wrong: [
            { text: `${num(atoms / WAIT)} photons`, value: atoms / WAIT, why: "You let all atoms send. Only the three upper ones of the four states can.", mistake: "one-part-only", work: [`${num(atoms)} / (3.5 × 10¹⁴) = ${num(atoms / WAIT)}`] },
            { text: `${num((0.75 * atoms) / 1.1e7)} photons`, value: (0.75 * atoms) / 1.1e7, why: "You divided by 11 million, which is the waiting time in years. For photons in a second it has to be in seconds.", mistake: "unit-slip", work: [`${num(0.75 * atoms)} / (1.1 × 10⁷) = ${num((0.75 * atoms) / 1.1e7)}`] },
            { text: `${num(0.75 * atoms)} photons`, value: 0.75 * atoms, why: "That is how many atoms can send. They do not all do it in the same second.", mistake: "stopped-early" },
            { text: `${num((0.25 * atoms) / WAIT)} photons`, value: (0.25 * atoms) / WAIT, why: "You took the quarter in the singlet. Those cannot send, because they are at the bottom.", mistake: "counting" },
          ],
          solution: [`Count the atoms: ${num(mass)} / (1.67 × 10⁻²⁷) = ${num(atoms)}.`, `Three quarters of them are in the triplet and can send: ${num(0.75 * atoms)}.`, `Each waits 3.5 × 10¹⁴ seconds, so in each second ${num(0.75 * atoms)} / (3.5 × 10¹⁴) = ${num(value)} of them go.`],
          sense: "For one Sun's mass of hydrogen it is 2.6 × 10⁴² a second. The number grows evenly with the mass.",
          proof: () => { const perKilogram = goneIn(1 / ATOM, 86400, WAIT) / 86400; return perKilogram * mass * (3 / 4); },
        };
      }
      const seen = round(perSun * suns, 2), value = seen / 2.57e42;
      return {
        question: `A radio telescope has measured how much of the 21 centimeter wave comes from a cloud, and how far away it is. It turns out that ${num(seen)} photons leave the cloud in every second. As much hydrogen as the Sun has mass is 1.2 × 10⁵⁷ atoms, and an atom in the upper level waits 3.5 × 10¹⁴ seconds on average. How much hydrogen is in the cloud, in masses of the Sun?`,
        right: { value, why: `One Sun's mass has 9 × 10⁵⁶ atoms that can send, and they give 2.57 × 10⁴² photons a second. The cloud gives ${num(value)} times as many.` },
        wrong: [
          { value: value * 0.75, why: "You left out that a quarter of the atoms is in the singlet and cannot be heard. So there must be more hydrogen than those that send.", mistake: "one-part-only", work: ["1.2 × 10⁵⁷ / (3.5 × 10¹⁴) = 3.43 × 10⁴² for one Sun's mass", `${num(seen)} / (3.43 × 10⁴²) = ${num(value * 0.75)}`] },
          { value: value * 3, why: "You took a quarter for those that can send. It is three quarters: the triplet lies above the singlet.", mistake: "counting", work: ["3 × 10⁵⁶ / (3.5 × 10¹⁴) = 8.57 × 10⁴¹ for one Sun's mass", `${num(seen)} / (8.57 × 10⁴¹) = ${num(value * 3)}`] },
          { value: 1 / value, why: "The fraction is turned over. More photons mean more hydrogen.", mistake: "upside-down", work: [`2.57 × 10⁴² / (${num(seen)}) = ${num(1 / value)}`] },
        ],
        typed: { unit: "masses of the Sun", hint: "How many photons a second would one Sun's mass of hydrogen send? Do not forget the quarter that cannot send." },
        solution: ["In one Sun's mass there are 1.2 × 10⁵⁷ atoms, and ¾ of them, 9 × 10⁵⁶, are in the upper level.", "They send 9 × 10⁵⁶ / (3.5 × 10¹⁴) = 2.57 × 10⁴² photons in each second.", `The cloud sends ${num(seen)}, and ${num(seen)} / (2.57 × 10⁴²) = ${num(value)}.`],
        sense: "This is how the hydrogen in our galaxy was weighed. All together it is several billion times the mass of the Sun.",
        proof: () => { const atomsUp = seen * WAIT; return (atomsUp / 3 * 4 * ATOM) / SUN; },
      };
    }
    const [what, suns, far, dish] = r.pick([["A gas cloud in our part of the galaxy", r.pick([50, 100, 200, 500]), r.pick([1000, 2000, 3000]), r.pick([25, 64, 100])], ["A large cloud far across the galaxy", r.pick([10000, 30000, 100000]), r.pick([20000, 30000, 40000]), r.pick([25, 64, 100])], ["A neighbor galaxy", r.pick([2e9, 4e9, 5e9]), r.pick([2e6, 2.5e6, 3e6, 1e7]), r.pick([25, 64, 100, 300])], ["A small neighbor galaxy", r.pick([2e8, 4e8, 6e8]), r.pick([160000, 200000, 700000]), r.pick([25, 64, 100])]] as const);
    const leave = 2.57e42 * suns, d = far * LIGHT_YEAR, share = dish ** 2 / (16 * d * d), value = leave * share;
    if ([value, 0.75 * value, leave, 4 * value, leave * (dish / (4 * d))].some(bare)) return null;
    return {
      question: `${what} holds ${suns >= 1e6 ? `${num(suns / 1e6)} million` : num(suns)} Sun masses of cold hydrogen and is ${far >= 1e6 ? `${num(far / 1e6)} million` : num(far)} light-years away. One Sun's mass sends 2.57 × 10⁴² photons of 21 centimeters in each second, evenly in all directions. How many of them reach a round dish ${dish} meters across in each second? (One light-year is 9.46 × 10¹⁵ meters. Suppose that nothing is lost on the way.)`,
      right: { text: `${num(value)} photons`, value, why: `${num(leave)} leave in each second. The dish covers ${num(share)} of the sphere around the cloud, and that leaves ${num(value)}.` },
      wrong: r.shuffle([
        { text: `${num(0.75 * value)} photons`, value: 0.75 * value, why: "You took away the quarter in the singlet. In the 2.57 × 10⁴² only those that can send are counted already.", mistake: "counting", work: [`¾ × ${num(value)} = ${num(0.75 * value)}`] },
        { text: `${num(leave * (dish / (4 * d)))} photons`, value: leave * (dish / (4 * d)), why: "The share does not go with the distance but with its square. The photons spread over a surface, not along a line.", mistake: "grows-evenly", work: [`${dish} / (4 × ${num(d)}) = ${num(dish / (4 * d))}`, `${num(leave)} × ${num(dish / (4 * d))} = ${num(leave * (dish / (4 * d)))}`] },
        { text: `${num(4 * value)} photons`, value: 4 * value, why: "You put the width of the dish where its radius belongs, or left out the 4 in the surface of the sphere, 4π times the distance squared.", mistake: "one-part-only", work: [`${num(leave)} × ${dish}² / (4 × (${num(d)})²) = ${num(4 * value)}`] },
        { text: `${num(leave)} photons`, value: leave, why: "That many leave the cloud, in all directions. Nearly all of them miss us.", mistake: "stopped-early" },
        { text: "0 photons, because the atoms wait 11 million years", value: 0, why: "Each single atom does. But there are so many that some send in every second.", mistake: "must-be-hurried" },
      ]),
      solution: [
        `In each second ${num(suns)} × 2.57 × 10⁴² = ${num(leave)} photons leave.`,
        `The distance is ${num(far)} × 9.46 × 10¹⁵ = ${num(d)} meters. There they are spread over a sphere with the surface 4π × (${num(d)})² = ${num(4 * Math.PI * d * d)} square meters.`,
        `The dish covers π × ${num(dish / 2)}² = ${num((Math.PI * dish * dish) / 4)} square meters.`,
        `So it catches the share ${num((Math.PI * dish * dish) / 4)} / (${num(4 * Math.PI * d * d)}) = ${num(share)}, and that is ${num(value)} photons in each second.`,
      ],
      sense: `Each of these photons has only 5.87 millionths of an electronvolt. For one photon of green light you would need about 400,000 of them. That is one reason why radio telescopes have to be so large.`,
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
  spot: "The line of hydrogen comes in a little above or below 1,420 megahertz, and the question asks how fast something moves, or which way.",
  teach: [
    "Someone walks away from you and throws you a ball every second. Each ball has a longer way to go than the last one, so they arrive a little less often than once a second. If the walker comes toward you, they arrive more often. Waves do the same.",
    "By how much? If the walker goes at a hundredth of the speed of the balls, each ball comes a hundredth later than it should. So the share by which the rhythm changes is the share that the speed has of the speed of the balls. For radio waves the balls are as fast as light: shift ÷ frequency = speed ÷ speed of light.",
    "One megahertz out of 1,420 is one part in 1,420. So the speed is one part in 1,420 of 300,000 km/s, and that is 211 km/s. From there on you can count in this unit: half a megahertz is 106 km/s, two megahertz are 423.",
    "And remember that the shift tells of the motion between the two of us, along the line of sight. We are moving, too. The Earth goes around the Sun, and the Sun around the center of the galaxy at some 220 km/s.",
  ],
  see: {
    demo: { plot: "doppler" },
    guess: "Speeds to the left of zero mean going away. Something goes away at 5 percent of light speed. By what factor does its frequency change? And at 10 percent, and at 50? Guess all three before you move the slider.",
    saw: "At −0.05 it is 0.95 times, at −0.10 it is 0.90 times, so the share that is lost is just the share of light speed. At −0.50 it is 0.58 times and not 0.50. The easy rule holds for small speeds, and those of gas clouds are very small.",
  },
  plan: [
    "Find the shift: the difference between what comes in and 1,420 megahertz.",
    "Lower means going away, higher means coming.",
    "Divide the shift by the frequency. That share, times 300,000 km/s, is the speed.",
    "Ask whether we move as well, and whether the question wants the speed as we see it or the true one.",
    "Check: 1 megahertz stands for 211 km/s.",
  ],
  say: {
    ask: "How can you know that a gas cloud thousands of light-years away is moving, when it never changes its place in the sky?",
    points: ["Hydrogen always sends the same frequency, 1,420 megahertz", "If the cloud goes away, the waves arrive a little less often", "The share that is missing is the share of the speed of light at which it moves", "It works along the line of sight, and only there"],
    model: "Every hydrogen atom sends exactly 1,420 megahertz. That is like a note that everybody knows. If the cloud moves away, each wave starts a bit farther out than the last, so the waves arrive less often and the note is lower. If it is lower by one part in a thousand, the cloud goes away at a thousandth of the speed of light. So I read the speed off the note, even if the cloud seems to stand still in the sky.",
  },
  step: "A map of the galaxy",
  before: { lesson: "light-and-motion", what: "why a lamp that comes closer looks bluer, and one that goes away redder" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kilo = r.chance(0.5), shift = kilo ? r.pick([20, 30, 40, 50, 60, 80, 90, 120, 150, 180, 240, 300]) / 1000 : r.pick([0.2, 0.25, 0.35, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.3, 1.5]), below = r.chance(0.6), v = (KM * shift) / LINE;
      const what = r.pick(["A gas cloud", "The hydrogen in one arm of the galaxy", "A cloud high above the plane of the galaxy", "The hydrogen of a small neighbor galaxy"]), written = kilo ? `${num(shift * 1000)} kilohertz` : `${num(shift)} megahertz`, way = below ? "away from us" : "toward us", other = below ? "toward us" : "away from us";
      const lines = [...(kilo ? [`${written} are ${num(shift)} megahertz.`] : []), `The shift is ${num(shift)} / 1,420 = ${num(shift / LINE)} of the frequency.`, `So the speed is the same share of the speed of light: 300,000 × ${num(shift)} / 1,420 = ${num(v)} km/s.`];
      if (r.chance(0.45)) {
        const t = (n: number, w: string) => `${num(n)} km/s, ${w}`;
        return {
          question: `${what} is heard ${written} ${below ? "below" : "above"} 1,420 megahertz. How fast does it move, and which way?`,
          right: { text: t(v, way), value: t(v, way), why: `The shift is ${num(shift / LINE)} of the frequency, so the speed is that share of light speed. The pitch is ${below ? "lower, so it goes away" : "higher, so it comes closer"}.` },
          wrong: [
            { text: t(v, other), value: t(v, other), why: `The speed is right. But think of a siren: when it ${below ? "goes away" : "comes closer"} it sounds ${below ? "lower" : "higher"}.`, mistake: "lost-sign" },
            { text: t(300 * shift, way), value: t(300 * shift, way), why: "You compared the shift with 1,000 megahertz. The line is at 1,420.", mistake: "unit-slip", work: [`300,000 × ${num(shift)} / 1,000 = ${num(300 * shift)}`] },
            { text: `${num(KM - v, 6)} km/s, ${way}`, value: `${num(KM - v, 6)} km/s, ${way}`, why: "You compared the whole frequencies with each other. The speed goes with the difference between them.", mistake: "stopped-early", work: [`300,000 × ${num(LINE - shift, 6)} / 1,420 = ${num(KM - v, 6)}`] },
          ],
          solution: [...lines, `The frequency is ${below ? "too low, so the waves arrive less often. The gas goes away from us" : "too high, so the waves arrive more often. The gas comes toward us"}.`],
          sense: "Speeds from ten to a few hundred km/s are usual in a galaxy. One megahertz stands for 211 km/s.",
          proof: () => { const out = speedFor(LINE + (below ? -shift : shift), LINE); return t(round(Math.abs(out), 2) === round(v, 2) || Math.abs(Math.abs(out) / v - 1) < 0.005 ? v : Math.abs(out), out > 0 ? "away from us" : "toward us"); },
        };
      }
      return {
        question: `${what} is heard ${written} ${below ? "below" : "above"} the 1,420 megahertz of hydrogen at rest. How fast does it move ${way}, in km/s? (Light runs at 300,000 km/s.)`,
        right: { value: v, why: `300,000 × ${num(shift)} / 1,420 = ${num(v)} km/s.` },
        wrong: [
          { value: shift / LINE, why: "That is the share of light speed. Multiply it by 300,000 km/s to get the speed.", mistake: "stopped-early", work: [`${num(shift)} / 1,420 = ${num(shift / LINE)}`] },
          { value: 300 * shift, why: "You compared the shift with 1,000 megahertz. The line is at 1,420.", mistake: "unit-slip", work: [`300,000 × ${num(shift)} / 1,000 = ${num(300 * shift)}`] },
          { value: KM / (LINE * shift), why: "The shift went below the line. A larger shift has to mean a higher speed.", mistake: "upside-down", work: [`300,000 / (1,420 × ${num(shift)}) = ${num(KM / (LINE * shift))}`] },
          ...(kilo ? [{ value: 1000 * v, why: "You divided kilohertz by megahertz. Turn one of them into the other first.", mistake: "unit-slip", work: [`300,000 × ${num(shift * 1000)} / 1,420 = ${num(1000 * v)}`] }] : []),
        ],
        typed: { unit: "km/s", hint: "What share of 1,420 megahertz is the shift? The speed is the same share of the speed of light." },
        solution: lines,
        sense: v < 15 ? "That is slow for a galaxy, but still several times as fast as a rifle bullet." : v < 45 ? "That is about as fast as the Earth goes around the Sun, 30 km/s." : "Speeds like this are usual in a galaxy. The Sun itself goes around the center at some 220 km/s.",
        proof: () => Math.abs(speedFor(LINE + (below ? -shift : shift), LINE)),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const shift = r.pick([-3.8, -2.6, -1.9, -1.4, -1.1, -0.7, -0.45, -0.3, 0.35, 0.6, 0.9, 1.4]), seen = LINE + shift, v = (KM * Math.abs(shift)) / LINE, away = shift < 0;
        return {
          question: `A telescope hears the hydrogen of a ${Math.abs(shift) > 1.5 ? "galaxy" : "gas cloud"} at ${num(seen, 6)} megahertz. At rest hydrogen sends 1,420 megahertz. How fast does the gas ${away ? "go away from us" : "come toward us"}, in km/s?`,
          right: { value: v, why: `The shift is ${num(Math.abs(shift))} megahertz, and 300,000 × ${num(Math.abs(shift))} / 1,420 = ${num(v)} km/s.` },
          wrong: [
            { value: (KM * Math.min(seen, LINE)) / Math.max(seen, LINE), why: "You compared the whole frequencies. The speed goes with the difference between them.", mistake: "stopped-early", work: [`300,000 × ${num(Math.min(seen, LINE), 6)} / ${num(Math.max(seen, LINE), 6)} = ${num((KM * Math.min(seen, LINE)) / Math.max(seen, LINE))}`] },
            { value: 300 * Math.abs(shift), why: "You compared the shift with 1,000 megahertz. The line is at 1,420.", mistake: "unit-slip", work: [`300,000 × ${num(Math.abs(shift))} / 1,000 = ${num(300 * Math.abs(shift))}`] },
            { value: Math.abs(shift) / LINE, why: "That is the share of light speed. Multiply it by 300,000 km/s.", mistake: "stopped-early", work: [`${num(Math.abs(shift))} / 1,420 = ${num(Math.abs(shift) / LINE)}`] },
          ],
          typed: { unit: "km/s", hint: "First the shift: how far is it from 1,420 megahertz? Then the share of the frequency." },
          solution: [`The line has moved by ${num(Math.max(seen, LINE), 6)} − ${num(Math.min(seen, LINE), 6)} = ${num(Math.abs(shift))} megahertz.`, `Compared with 1,420 that is a share of ${num(Math.abs(shift) / LINE)}.`, `The speed is the same share of light speed: 300,000 × ${num(Math.abs(shift) / LINE)} = ${num(v)} km/s, ${away ? "away from us, because the pitch is lower" : "toward us, because the pitch is higher"}.`],
          sense: "One megahertz stands for 211 km/s, so you can check it in your head.",
          proof: () => Math.abs(speedFor(seen, LINE)),
        };
      }
      if (kind === 1) {
        const longer = r.pick([0.004, 0.006, 0.008, 0.01, 0.012, 0.015, 0.02, 0.03, 0.05]), away = r.chance(0.6), rest = 21.106, seen = rest + (away ? longer : -longer), v = (KM * longer) / rest;
        return {
          question: `At rest hydrogen sends a wave of 21.106 centimeters. From a gas cloud it comes in with ${num(seen, 5)} centimeters. How fast does the cloud ${away ? "go away" : "come closer"}, in km/s? (For small shifts the wavelength changes by the same share as the frequency, the other way.)`,
          right: { value: v, why: `The wave is ${num(longer)} centimeters ${away ? "longer" : "shorter"}, and 300,000 × ${num(longer)} / 21.106 = ${num(v)} km/s.` },
          wrong: [
            { value: KM * longer, why: "The shift itself is not yet a share. Divide it by the 21.106 centimeters first.", mistake: "one-part-only", work: [`300,000 × ${num(longer)} = ${num(KM * longer)}`] },
            { value: (KM * longer) / LINE, why: "You divided centimeters by megahertz. Compare the change of the wavelength with the wavelength.", mistake: "unit-slip", work: [`300,000 × ${num(longer)} / 1,420 = ${num((KM * longer) / LINE)}`] },
            { value: longer / rest, why: "That is the share of light speed. Multiply it by 300,000 km/s.", mistake: "stopped-early", work: [`${num(longer)} / 21.106 = ${num(longer / rest)}`] },
          ],
          typed: { unit: "km/s", hint: "By what share has the wave changed? The speed is the same share of light speed." },
          solution: [`The wave has changed by ${num(longer)} centimeters.`, `Compared with 21.106 centimeters that is a share of ${num(longer / rest)}.`, `So the speed is 300,000 × ${num(longer / rest)} = ${num(v)} km/s.`, `The wave is ${away ? "longer, so the cloud goes away" : "shorter, so the cloud comes closer"}.`],
          sense: "A change of a hundredth of a centimeter already means 142 km/s. The line is a very fine ruler.",
          proof: () => Math.abs(speedFor(LIGHT_CM / seen, LIGHT_CM / rest)),
        };
      }
      if (kind === 2) {
        const v = r.pick([12, 25, 40, 75, 110, 150, 180, 240, 290, 450, 700, 1100, 1300]), shift = (LINE * v) / KM;
        return {
          question: `${v > 400 ? "A galaxy" : "A gas cloud"} goes away from us at ${num(v)} km/s. By how many megahertz is its hydrogen line shifted from 1,420 megahertz?`,
          right: { value: shift, why: `The speed is ${num(v / KM)} of light speed, and that share of 1,420 megahertz is ${num(shift)}.` },
          wrong: [
            { value: v / KM, why: "That is the share. Multiply it by the 1,420 megahertz.", mistake: "stopped-early", work: [`${num(v)} / 300,000 = ${num(v / KM)}`] },
            { value: v / LINE, why: "You divided the speed by the frequency. Compare speed with speed, and then frequency with frequency.", mistake: "unit-slip", work: [`${num(v)} / 1,420 = ${num(v / LINE)}`] },
            { value: KM / v / LINE, why: "The fraction is turned over. A faster cloud must have a larger shift.", mistake: "upside-down", work: [`300,000 / ${num(v)} / 1,420 = ${num(KM / v / LINE)}`] },
          ],
          typed: { unit: "MHz", hint: "What share of light speed is this? The frequency changes by the same share." },
          solution: [`Compare the speeds: ${num(v)} / 300,000 = ${num(v / KM)}.`, "The frequency changes by the same share.", `1,420 × ${num(v / KM)} = ${num(shift)} megahertz. It goes away, so the line comes in lower by that much.`],
          sense: `One megahertz stands for 211 km/s. ${v < 211 ? "This is slower, so the shift is less than one megahertz." : "This is faster, so the shift is more than one megahertz."}`,
          proof: () => LINE - solve((f) => speedFor(f, LINE) - v, 1400, 1420),
        };
      }
      const a = r.pick([0.2, 0.3, 0.45, 0.6, 0.8]), b = r.pick([0.15, 0.25, 0.4, 0.55, 0.7, 0.95]), opposite = r.chance(0.6), sum = opposite ? a + b : Math.abs(a - b), v = (KM * sum) / LINE;
      if (sum < 0.05) return null;
      return {
        question: `Along one line of sight there are two gas clouds. The first is heard ${num(a)} megahertz ${opposite ? "above" : "below"} 1,420 megahertz, the second ${num(b)} megahertz below it. How fast do the two move relative to each other along that line, in km/s?`,
        right: { value: v, why: `Their lines are ${num(sum)} megahertz apart, and 300,000 × ${num(sum)} / 1,420 = ${num(v)} km/s.` },
        wrong: [
          { value: (KM * (opposite ? Math.abs(a - b) : a + b)) / LINE, why: opposite ? "The one comes toward us and the other goes away. So their speeds add up." : "Both go away from us. So only the difference of their speeds counts.", mistake: "lost-sign", work: [`${num(Math.max(a, b))} ${opposite ? "−" : "+"} ${num(Math.min(a, b))} = ${num(opposite ? Math.abs(a - b) : a + b)}`, `300,000 × ${num(opposite ? Math.abs(a - b) : a + b)} / 1,420 = ${num((KM * (opposite ? Math.abs(a - b) : a + b)) / LINE)}`] },
          { value: (KM * a) / LINE, why: "That is how fast the first one moves relative to us. The second one moves as well.", mistake: "one-part-only", work: [`300,000 × ${num(a)} / 1,420 = ${num((KM * a) / LINE)}`] },
          { value: (KM * b) / LINE, why: "That is how fast the second one moves relative to us. The first one moves as well.", mistake: "one-part-only", work: [`300,000 × ${num(b)} / 1,420 = ${num((KM * b) / LINE)}`] },
        ],
        typed: { unit: "km/s", hint: "How far apart are the two lines? Watch which one is above and which is below 1,420." },
        solution: [`The first cloud ${opposite ? "comes toward us" : "goes away"} at 300,000 × ${num(a)} / 1,420 = ${num((KM * a) / LINE)} km/s.`, `The second goes away at 300,000 × ${num(b)} / 1,420 = ${num((KM * b) / LINE)} km/s.`, opposite ? "One comes and one goes, so the two speeds add up." : "Both go away, so only the difference counts.", `That makes ${num(v)} km/s, just as ${num(sum)} megahertz between the two lines say.`],
        sense: "In a turning galaxy this is quite usual: gas at different distances goes around at different rates.",
        proof: () => Math.abs(speedFor(LINE + (opposite ? a : -a), LINE) - speedFor(LINE - b, LINE)),
      };
    }
    const kind = r.pick(["inside", "edges", "mass", "seasons"] as const);
    if (kind === "inside") {
      const degrees = r.pick([20, 25, 30, 35, 40, 45, 50, 60]), sin = Math.sin((degrees * Math.PI) / 180), real = r.pick([190, 200, 205, 210, 215, 225, 230, 240, 250]), shift = round((LINE * (real - 220 * sin)) / KM, 3), out = (KM * shift) / LINE, own = 220 * sin, value = out + own;
      if (out < 12) return null;
      return {
        question: `You look into the galaxy at an angle of ${degrees}° beside its center. Along this line the gas goes around the center on circles. The gas that goes away from us fastest is where the line comes closest to the center, for there it moves straight along the line. It is heard ${num(shift)} megahertz below 1,420. The Sun goes around as well, at 220 km/s, and the share of that along the line is 220 × sin ${degrees}° = ${num(own)} km/s, in the same direction as the gas. How fast does that gas go around the center, in km/s?`,
        right: { value, why: `The shift says ${num(out)} km/s, but that is only by how much the gas is faster than we are along this line. Our own share is ${num(own)}. Together: ${num(value)}.` },
        wrong: [
          { value: out, why: "That is how fast it goes away from us. But we are moving after it, and that has to be added.", mistake: "one-part-only", work: [`300,000 × ${num(shift)} / 1,420 = ${num(out)}`] },
          ...(Math.abs(out - own) < 10 ? [] : [{ value: Math.abs(out - own), why: "We move the same way as the gas, along this line. It still gets away from us, so it must be faster than we are, and the two add up.", mistake: "lost-sign", work: [`${num(Math.max(out, own))} − ${num(Math.min(out, own))} = ${num(Math.abs(out - own))}`] }]),
          { value: out + 220, why: "Only a part of our motion points along the line of sight. That part is what the question gives you.", mistake: "one-part-only", work: [`${num(out)} + 220 = ${num(out + 220)}`] },
        ],
        typed: { unit: "km/s", hint: "What the shift shows is the difference between two motions along the line: that of the gas and our own share." },
        solution: [`The shift gives the speed between us and the gas: 300,000 × ${num(shift)} / 1,420 = ${num(out)} km/s, going away.`, `We ourselves move along the same line at ${num(own)} km/s, in the same direction.`, "It gets away from us all the same. So it moves along the line at our speed and that much more.", `${num(out)} + ${num(own)} = ${num(value)} km/s. There the gas moves straight along the line, so this is its whole speed.`],
        sense: "Astronomers did this for one angle after another. The gas goes around at 200 to 250 km/s, almost the same near and far, though there are ever fewer stars farther out. That is the puzzle of the dark matter.",
        // Another way: walk along the line of sight through a galaxy that turns, and look for the fastest gas.
        proof: () => solve((V) => { let best = -1e9; for (let s = 0; s <= 2; s += 0.001) { const R = Math.sqrt(1 + s * s - 2 * s * Math.cos((degrees * Math.PI) / 180)); if (R > 0.05) best = Math.max(best, (V * sin) / R - 220 * sin); } return best - out; }, 50, 600),
      };
    }
    if (kind === "seasons") {
      const own = r.pick([-60, -45, -20, 25, 40, 55, 70, 90]), toward = round((LINE * (own - 30)) / KM, 3), after = round((LINE * (own + 30)) / KM, 3), value = Math.abs((KM * (toward + after)) / 2 / LINE), away = own > 0;
      const side = (d: number) => `${num(Math.abs(d))} megahertz ${d > 0 ? "below" : "above"}`;
      return {
        question: `The Earth goes around the Sun at 30 km/s. In June it moves straight toward a certain gas cloud, and its line is heard ${side(toward)} 1,420 megahertz. In December the Earth moves straight away from the cloud, and the line is heard ${side(after)} 1,420. How fast does the cloud move ${away ? "away from" : "toward"} the Sun, in km/s?`,
        right: { value, why: `The Earth's motion counts once with plus and once with minus, so it drops out in the middle between the two: ${num(Math.abs(toward + after) / 2)} megahertz, and that is ${num(value)} km/s.` },
        wrong: [
          { value: Math.abs((KM * toward) / LINE), why: "That is the speed as seen from the Earth in June. The Earth's own 30 km/s is in it.", mistake: "one-part-only", work: [`300,000 × ${num(Math.abs(toward))} / 1,420 = ${num(Math.abs((KM * toward) / LINE))}`] },
          { value: Math.abs((KM * after) / LINE), why: "That is the speed as seen from the Earth in December. The Earth's own 30 km/s is in it.", mistake: "one-part-only", work: [`300,000 × ${num(Math.abs(after))} / 1,420 = ${num(Math.abs((KM * after) / LINE))}`] },
          { value: 30, why: "Half the difference of the two shifts gives the 30 km/s of the Earth. For the cloud take the middle between them.", mistake: "stopped-early", work: [`half of the difference is ${num(Math.abs(after - toward) / 2)} megahertz`, "300,000 × that / 1,420 = 30 km/s"] },
        ],
        typed: { unit: "km/s", hint: "Between June and December the cloud has not changed, but the Earth has turned around. What lies in the middle between the two shifts?" },
        solution: [`In June: 300,000 × ${num(Math.abs(toward))} / 1,420 = ${num(Math.abs((KM * toward) / LINE))} km/s, ${toward > 0 ? "going away" : "coming closer"}. Count going away as plus. Then this is the cloud's own speed less the Earth's 30 km/s, for we move toward it.`, `In December: ${num(Math.abs((KM * after) / LINE))} km/s, ${after > 0 ? "going away" : "coming closer"}. This is the cloud's own speed plus the Earth's 30 km/s, for now we move away from it.`, `In the middle between the two the 30 km/s drop out. The middle between ${num((KM * toward) / LINE)} and ${num((KM * after) / LINE)} is ${num((KM * (toward + after)) / 2 / LINE)}.`, `So the cloud itself moves at ${num(value)} km/s, ${away ? "away from" : "toward"} the Sun.`],
        sense: "The two differ by 60 km/s, twice the speed of the Earth. So this is also a way to measure how fast the Earth moves.",
        proof: () => { const both = (cloud: number) => speedFor(LINE - toward, LINE) + 30 - cloud + (speedFor(LINE - after, LINE) - 30 - cloud); return Math.abs(solve(both, -200, 200)); },
      };
    }
    const turn = r.pick([90, 120, 150, 180, 200, 220, 250, 280]), leave = r.pick([400, 600, 800, 1000, 1200]), low = round(LINE - (LINE * (leave + turn)) / KM, 6), high = round(LINE - (LINE * (leave - turn)) / KM, 6), v = (KM * (high - low)) / 2 / LINE, radius = r.pick([20, 30, 40, 50, 60, 80, 100]);
    const start = `You see a galaxy exactly from the side. It goes away from us as a whole, and it turns. The hydrogen at one edge is heard at ${num(low, 6)} megahertz, at the other edge at ${num(high, 6)}. At rest it would be 1,420.`;
    const base = [`The two edges are ${num(high - low)} megahertz apart. One edge moves away from us faster than the middle of the galaxy, the other one slower.`, `So each edge differs from the middle by half of that, ${num((high - low) / 2)} megahertz.`, `300,000 × ${num((high - low) / 2)} / 1,420 = ${num(v)} km/s. That is how fast it turns at the edge.`];
    if (kind === "edges") return {
      question: `${start} How fast does the gas at the edge go around the center, in km/s?`,
      right: { value: v, why: `The motion of the whole galaxy is the same for both edges. Half of their difference, ${num((high - low) / 2)} megahertz, belongs to the turning, and that is ${num(v)} km/s.` },
      wrong: [
        { value: 2 * v, why: "That is how fast the two edges move relative to each other. One goes and one comes, each at half of that.", mistake: "one-part-only", work: [`300,000 × ${num(high - low)} / 1,420 = ${num(2 * v)}`] },
        { value: (KM * (LINE - low)) / LINE, why: "In this shift there is also the motion of the whole galaxy. Compare the two edges with each other.", mistake: "one-part-only", work: [`1,420 − ${num(low, 6)} = ${num(LINE - low)}`, `300,000 × ${num(LINE - low)} / 1,420 = ${num((KM * (LINE - low)) / LINE)}`] },
        { value: (KM * (LINE - (low + high) / 2)) / LINE, why: "That is how fast the whole galaxy goes away. For the turning take the difference of the two edges.", mistake: "stopped-early", work: [`the middle is at ${num((low + high) / 2, 6)} megahertz`, `300,000 × ${num(LINE - (low + high) / 2)} / 1,420 = ${num((KM * (LINE - (low + high) / 2)) / LINE)}`] },
      ],
      typed: { unit: "km/s", hint: "What is the same for both edges, and what is opposite? The difference of the two holds the turning twice." },
      solution: base,
      sense: "Large galaxies turn at 100 to 300 km/s at the edge.",
      proof: () => (speedFor(low, LINE) - speedFor(high, LINE)) / 2,
    };
    const r0 = radius * 1000 * LIGHT_YEAR, mass = ((v * 1000) ** 2 * r0) / 6.67e-11 / SUN / 1e9;
    return {
      question: `${start} The edge is ${radius},000 light-years from the center. How much mass must be inside, to hold the gas on its circle? Give it in billions of Sun masses. (For a circle M = v² r / G, with G = 6.67 × 10⁻¹¹. One light-year is 9.46 × 10¹⁵ meters, and the Sun has 2 × 10³⁰ kg.)`,
      right: { value: mass, why: `The edge goes around at ${num(v)} km/s, half of what lies between the two edges. Then v² r / G gives ${num(mass)} billion Sun masses.` },
      wrong: [
        { value: 4 * mass, why: "You used the whole difference between the edges as the speed. It holds the turning twice, and squared that makes 4 times too much.", mistake: "one-part-only", work: [`v = ${num(2 * v)} km/s`, `M = ${num(4 * mass)} billion`] },
        { value: (mass * (LINE - low) ** 2) / ((high - low) / 2) ** 2, why: "You used the full shift of one edge. In it there is also the motion of the whole galaxy, which nothing has to hold.", mistake: "one-part-only", work: [`v = ${num((KM * (LINE - low)) / LINE)} km/s`, `M = ${num((mass * (LINE - low) ** 2) / ((high - low) / 2) ** 2)} billion`] },
        { value: mass / 1e6, why: "You put the speed in as kilometers a second. With the distance in meters it has to be meters a second, and squared that makes a million.", mistake: "unit-slip", work: [`M = (${num(v)})² × ${num(r0)} / (6.67 × 10⁻¹¹) = ${num(mass * 1000 * SUN)} kg`, `That is ${num(mass / 1e6)} billion Sun masses.`] },
        { value: mass / 1000 / v, why: "The speed goes in squared, and you took it once.", mistake: "grows-evenly", work: [`M = ${num(v * 1000)} × ${num(r0)} / (6.67 × 10⁻¹¹) = ${num((mass * 1e6 * SUN) / v)} kg`, `That is ${num(mass / 1000 / v)} billion Sun masses.`] },
      ],
      typed: { unit: "billion Sun masses", hint: "First the speed of the turning, from the difference of the two edges. Then turn everything into meters and seconds." },
      solution: [...base, `The edge is ${radius},000 × 9.46 × 10¹⁵ = ${num(r0)} meters from the center.`, `M = v² r / G = (${num(v * 1000)})² × ${num(r0)} / (6.67 × 10⁻¹¹) = ${num(mass * 1e9 * SUN)} kg.`, `Divide by 2 × 10³⁰ kg: ${num(mass)} billion Sun masses.`],
      sense: "Add up the stars and the gas that one can see, and it is far less. That is why most physicists think of dark matter.",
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
  spot: "Two or more half spins are checked along a tilted line, or a spin one is put together from two halves. Chances for both up, both down or the middle are asked.",
  teach: [
    "Two darts players throw one dart each. If each hits with the chance ¾, both hit with ¾ × ¾, a bit more than half. That is all there is to \"both up\". One spin tilted by θ is up with the chance cos²(θ/2), so both are up with that chance squared. Written with the whole angle it is ((1 + cos θ)/2)².",
    "For the middle state it is not enough to multiply chances, because two ways lead there: the first turns over, or the second does. Nobody can tell which one it was, since the middle state is the sum of both. So the amplitudes of the two ways add up first, and then you square.",
    "This is where a spin one comes from. Its three states are nothing new: both up, the sum, both down. Its strange table of amplitudes is only cos(θ/2) and sin(θ/2), multiplied and added.",
    "The singlet is special. Its two ways always lead back to itself, whatever the tilt. Check both spins along one line, and they are opposite, every time. Check them along two different lines, and half the angle between the lines decides how often they are opposite.",
  ],
  see: {
    demo: { plot: "spinone" },
    guess: "Two spins are both up, and both are checked along a line that is tilted by 45°. How often are both up along it: 50 percent, 73 or 85? And at 90°? Guess first, then set the angle.",
    saw: "At 45° it is 73 percent for both up, 25 for the middle and 2 for both down. One spin alone would be up in 85.4 percent, and 0.854 × 0.854 = 0.73. At 90° it is 25, 50 and 25. The three always add up to 100.",
  },
  plan: [
    "Write down for one single spin: stays with cos(θ/2), turns over with sin(θ/2), one of the two ways with a minus.",
    "For each spin say what it has to do. Multiply the amplitudes.",
    "Is there a second way to the same end? Then add its amplitude, with its sign.",
    "Square the result. Now it is a chance.",
    "Check with 0°, 90° and 180°, and that all the ends together make 100 percent.",
  ],
  say: {
    ask: "If I tilt the machine by 90°, each spin is up half of the time. Why do I find the middle state in half of the cases, and both up in only a quarter?",
    points: ["Both up needs both spins to be up: ½ × ½", "There is only one way to that end", "The middle state can be reached in two ways, for the one or the other can be down", "All the chances together have to make 1"],
    model: "For both up the first has to be up and the second as well, and that is one half times one half, a quarter. It is the same for both down. For the middle one of them is up and the other down, and it does not matter which. So there are two ways to it, and it gets twice as much, one half. A quarter, a half and a quarter make one, as they must.",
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
        question: `${what}. Both spins are checked along a line that is tilted by ${angle}°. What is the chance to find both ${down ? "down" : "up"} along it, in percent? ${cosine}`,
        right: { value, why: `The amplitude is (${front} ${cText}) / 2 = ${num(down ? turned : one)}, and its square is ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (down ? turned : one), why: `That is the amplitude for both, and also the chance for one spin alone. For both of them it has to be squared.`, mistake: "not-squared", work: work(`(${front} ${cText}) / 2`, down ? turned : one) },
          { value: 100 * (down ? one * one : turned * turned), why: `That is the chance to find both ${down ? "up" : "down"}. ${down ? "Turning over takes the minus sign." : "Staying up takes the plus sign."}`, mistake: "lost-sign" },
          { value: 100 * c * c, why: "You put the whole angle into the cosine, as for light behind a filter. That gives neither one spin nor both.", mistake: "whole-angle", work: work(`cos² ${angle}°`, c * c) },
          { value: 50 * (1 - c * c), why: "That is the chance of the middle state, one up and one down.", mistake: "stopped-early" },
        ],
        typed: { unit: "%", hint: `The amplitude for both ${down ? "down" : "up"} is (${front} cos θ)/2. Then square.` },
        solution: [`One spin ${down ? "turns over" : "stays up"} with the amplitude ${down ? "−sin(θ/2)" : "cos(θ/2)"}.`, `Both must do it, so multiply: ${down ? "sin²(θ/2) = (1 − cos θ)/2" : "cos²(θ/2) = (1 + cos θ)/2"} = (${front} ${cText}) / 2 = ${num(down ? turned : one)}.`, `Square it for the chance: ${num(down ? turned : one)}² = ${num(value / 100)}, so ${num(value)}%.`],
        sense: angle === 90 ? "Sideways each spin is an even chance, and ½ × ½ is a quarter." : down === angle < 90 ? `At 90° it is 25%. Here ${down ? "the machine is tilted less, so both down is rarer" : "the machine is tilted more, so both up is rarer"}.` : `At 90° it is 25%. Here ${down ? "the machine is tilted more, so both down is more frequent" : "the machine is tilted less, so both up is more frequent"}.`,
        proof: () => 100 * asked(KET.upup, [angle, angle])[down ? 3 : 0] ** 2,
      };
    }
    if (level === 2) {
      const kind = r.pick(["out", "in", "stay"] as const), s2 = 1 - c * c;
      if (kind === "stay") {
        const value = 100 * c * c;
        if (value < 0.5) return null;
        return {
          question: `Two half spins are in the middle state, up-down plus down-up over √2. They go through a machine that is tilted by ${angle}°. What is the chance to find them in the middle state of the tilted machine, in percent? ${cosine}`,
          right: { value, why: `Four ways lead there, and their amplitudes add up to cos²(θ/2) − sin²(θ/2) = cos θ = ${num(c)}. Squared that is ${num(c * c)}.` },
          wrong: [
            { value: 100 * Math.abs(c), why: "That is the amplitude. Square it to get the chance.", mistake: "not-squared", work: work(`cos ${angle}°`, c) },
            { value: 100 * one * one, why: "You counted the ways in which both spins stay. They can also both turn over, and that leads to the middle state as well.", mistake: "one-part-only", work: work("cos⁴(θ/2)", one * one) },
            { value: 100 * (one * one + turned * turned), why: "You squared first and added afterward. Nobody can tell the ways apart, so the amplitudes add first, and the turned ones come with a minus.", mistake: "lost-sign", work: work("cos⁴(θ/2) + sin⁴(θ/2)", one * one + turned * turned) },
            { value: 50 * s2, why: "That is the chance to go from the middle to both up, or to both down.", mistake: "stopped-early" },
          ],
          typed: { unit: "%", hint: "Both spins stay, or both turn over. What does each of these bring, with its sign?" },
          solution: ["Both spins may stay as they are: cos(θ/2) × cos(θ/2). There are two such ways, and each has a ½ in front.", "Or both turn over: sin(θ/2) × (−sin(θ/2)). There are two such ways as well.", `Together that is cos²(θ/2) − sin²(θ/2) = cos θ = ${num(c)}.`, `The chance is its square: ${num(c * c)}, so ${num(value)}%.`],
          sense: angle < 90 ? "At 0° it would be certain, and at 90° impossible. Here it is in between." : "At 90° it is impossible, and at 180° it is certain again, for upside down the middle is still the middle.",
          proof: () => 100 * overlap(asked(KET.middle, [angle, angle]), KET.middle),
        };
      }
      const [from, to] = kind === "out" ? r.pick([["both up", "the middle state, up-down plus down-up over √2,"], ["both down", "the middle state, up-down plus down-up over √2,"]] as const) : r.pick([["the middle state, up-down plus down-up over √2", "both up"], ["the middle state, up-down plus down-up over √2", "both down"]] as const), value = 50 * s2;
      return {
        question: `Two half spins are ${kind === "out" ? from : `in ${from}`}. They go through a machine that is tilted by ${angle}°. What is the chance to find ${kind === "out" ? `${to} of the tilted machine` : `${to} along the tilted line`}, in percent? ${cosine}`,
        right: { value, why: `Two ways lead there, and together they have the amplitude sin θ/√2 in size. Squared that is ½ sin² θ = ½ × (1 − ${num(c * c)}) = ${num(value / 100)}.` },
        wrong: [
          { value: value / 2, why: "You counted only one of the two ways. Either of the two spins can be the one that turns over.", mistake: "one-part-only", work: work("cos²(θ/2) × sin²(θ/2)", value / 200) },
          { value: 100 * Math.sqrt(value / 100), why: "That is the amplitude. Square it to get the chance.", mistake: "not-squared", work: work("sin θ/√2", Math.sqrt(value / 100)) },
          { value: 2 * value, why: "The √2 of the middle state is missing. Each of the two ways has a 1/√2, so the square has a ½.", mistake: "one-part-only", work: work("sin² θ", s2) },
          { value: 100 * one * one, why: `That is the chance that both spins stay as they are.`, mistake: "stopped-early", work: work("cos⁴(θ/2)", one * one) },
        ],
        typed: { unit: "%", hint: "One spin stays and the other turns over. In how many ways can that happen? Add the amplitudes, then square." },
        solution: ["One spin has to stay, with cos(θ/2), and the other has to turn over, with sin(θ/2). Leave the sign aside, for it is the same for both ways.", "It can be the first or the second that turns over. That makes two ways, and each has the 1/√2 of the middle state.", "Add them: 2 cos(θ/2) sin(θ/2) / √2 = sin θ/√2.", `Square: ½ sin² θ = ½ × (1 − cos² θ) = ½ × (1 − ${num(c * c)}) = ${num(value / 100)}, so ${num(value)}%.`],
        sense: angle === 90 ? "At 90° this is 50%, the most that it can ever be." : "At 90° it is 50%, the most that it can be. At 0° and at 180° it is zero.",
        proof: () => { const start = from === "both up" ? KET.upup : from === "both down" ? KET.downdown : KET.middle, end = kind === "out" ? KET.middle : to === "both up" ? KET.upup : KET.downdown; return 100 * overlap(asked(start, [angle, angle]), end); },
      };
    }
    if (r.chance(0.5)) {
      const kind = r.pick(["opposite", "alike", "up"] as const), value = 100 * { opposite: one, alike: turned, up: turned / 2 }[kind], names = r.some(PEOPLE, 2);
      if (value < 0.5) return null;
      const ask = { opposite: "that one finds up and the other finds down, each along the line of their own machine", alike: "that both find the same, up and up or down and down, each along the line of their own machine", up: "that both find up, each along the line of their own machine" }[kind];
      return {
        question: `Two half spins are in the singlet. One flies to ${names[0]}, the other to ${names[1]}. Each of them checks one spin, but the two machines are not set alike: ${names[1]}'s is tilted by ${angle}° compared with ${names[0]}'s. What is the chance ${ask}, in percent? ${cosine}`,
        right: { value, why: `If ${names[0]} finds up, the partner is down along ${names[0]}'s line. Along the tilted line it is down with the chance cos²(θ/2) = ${num(one)} and up with sin²(θ/2) = ${num(turned)}.${kind === "up" ? ` And ${names[0]} finds up in only half of the cases.` : ""}` },
        wrong: [
          { value: kind === "up" ? 25 : 50, why: "You took them for two coins that know nothing of each other. But in the singlet the second answer hangs on the first.", mistake: "misread-pair" },
          ...(kind === "opposite" ? [{ value: 100, why: "They are always opposite when both are checked along the same line. Here the two lines differ.", mistake: "misread-pair" }] : []),
          { value: kind === "opposite" ? 100 * c * c : kind === "alike" ? 100 * (1 - c * c) : 50 * (1 - c * c), why: "You used the whole angle between the two machines. For a half spin it is half of that.", mistake: "whole-angle", work: work(kind === "opposite" ? `cos² ${angle}°` : kind === "alike" ? `sin² ${angle}°` : `½ sin² ${angle}°`, kind === "opposite" ? c * c : kind === "alike" ? 1 - c * c : (1 - c * c) / 2) },
          kind === "up" ? { value: 100 * turned, why: `That is the chance for ${names[1]} once ${names[0]} has found up. But ${names[0]} finds up only in half of the cases.`, mistake: "one-part-only", work: work("sin²(θ/2)", turned) } : { value: 100 - value, why: `That is the chance for the ${kind === "opposite" ? "same" : "opposite"} result.`, mistake: "stopped-early" },
        ],
        typed: { unit: "%", hint: `Suppose ${names[0]} finds up. Which way does the other spin point now, along ${names[0]}'s line? How does that look along the tilted line?` },
        solution: [
          "In the singlet neither spin has a direction by itself. The first answer is up or down with equal chance.",
          `Say ${names[0]} finds up. Then the other spin is certainly down along that line.`,
          `${names[1]} checks it along a line tilted by ${angle}°. A spin that is down is down there with cos²(θ/2) = (1 + ${cText}) / 2 = ${num(one)}, and up with ${num(turned)}.`,
          { opposite: `So the two are opposite with the chance ${num(one)}. If ${names[0]} finds down, it is the same the other way around.`, alike: `So the two are alike with the chance ${num(turned)}. If ${names[0]} finds down, it is the same the other way around.`, up: `Both up needs ${names[0]} to find up, ½, and then ${names[1]} as well, ${num(turned)}: ½ × ${num(turned)} = ${num(turned / 2)}.` }[kind],
        ],
        sense: `Test the ends. With both machines set alike they are always opposite. With one upside down they are always alike. At ${angle}° it lies between.`,
        proof: () => { const [uu, ud, du, dd] = asked(KET.singlet, [0, angle]).map((a) => 100 * a * a); return { opposite: ud + du, alike: uu + dd, up: uu }[kind]; },
      };
    }
    const three = [1, 0, 0, 0, 0, 0, 0, 0], kind = r.pick(["all", "one", "none"] as const), value = 100 * { all: one ** 3, one: 3 * one * one * turned, none: turned ** 3 }[kind];
    if (value < 0.5) return null;
    return {
      question: `Three half spins that all point up act together as a spin 3/2. They go through a machine that is tilted by ${angle}°. What is the chance to find ${{ all: "all three up", one: "two of them up and one down, no matter which one,", none: "all three down" }[kind]} along the tilted line, in percent? ${cosine}`,
      right: { value, why: { all: `Each stays up with the chance (1 + cos θ)/2 = ${num(one)}, and all three must: ${num(one)}³ = ${num(one ** 3)}.`, one: `Two stay up and one turns over: ${num(one)} × ${num(one)} × ${num(turned)}. It can be any of the three, so times 3.`, none: `Each turns over with the chance (1 − cos θ)/2 = ${num(turned)}, and all three must: ${num(turned)}³ = ${num(turned ** 3)}.` }[kind] },
      wrong: [
        ...(kind === "one" ? [{ value: value / 3, why: "You counted one way. Any of the three spins can be the one that turns over.", mistake: "one-part-only", work: work(`${num(one)}² × ${num(turned)}`, value / 300) }] : [{ value: 100 * (kind === "all" ? one : turned), why: "That is the chance for one spin alone. All three have to do it.", mistake: "one-part-only", work: work(kind === "all" ? "cos²(θ/2)" : "sin²(θ/2)", kind === "all" ? one : turned) }]),
        { value: 100 * (kind === "one" ? 2 * one * turned : (kind === "all" ? one : turned) ** 2), why: "That is the result for two spins, a spin one. Here there are three.", mistake: "one-part-only", work: work(kind === "one" ? `2 × ${num(one)} × ${num(turned)}` : `${num(kind === "all" ? one : turned)}²`, kind === "one" ? 2 * one * turned : (kind === "all" ? one : turned) ** 2) },
        { value: 100 * (kind === "all" ? c ** 6 : kind === "one" ? 3 * c ** 4 * (1 - c * c) : (1 - c * c) ** 3), why: "You used the whole angle for each spin. A half spin takes half the angle.", mistake: "whole-angle" },
        { value: 100 * (kind === "all" ? turned ** 3 : kind === "one" ? 3 * turned * turned * one : one ** 3), why: `That is the chance for ${kind === "all" ? "all three down" : kind === "one" ? "one up and two down" : "all three up"}. ${kind === "one" ? "Count again which of them stay up." : "Staying up takes the plus sign, turning over the minus sign."}`, mistake: "lost-sign" },
      ],
      typed: { unit: "%", hint: "Begin with one spin: up along the line with (1 + cos θ)/2, down with (1 − cos θ)/2. Then multiply, and count the ways." },
      solution: [
        `One spin that is up stays up with the chance (1 + ${cText}) / 2 = ${num(one)}, and turns over with ${num(turned)}.`,
        kind === "one" ? `The first and the second stay up and the third turns over: ${num(one)} × ${num(one)} × ${num(turned)} = ${num(one * one * turned)}.` : `All three have to ${kind === "all" ? "stay up" : "turn over"}, so multiply: ${num(kind === "all" ? one : turned)}³ = ${num(value / 100)}.`,
        kind === "one" ? `It can also be the second or the first that turns over. That makes three times as much: ${num(value / 100)}.` : "There is only one way to this end, so nothing has to be added.",
        `In percent that is ${num(value)}.`,
      ],
      sense: `The four ends, with three, two, one or no spin up, have ${num(100 * one ** 3)}, ${num(300 * one * one * turned)}, ${num(300 * one * turned * turned)} and ${num(100 * turned ** 3)} percent. Together that is 100. In the same way any spin can be built from halves.`,
      proof: () => { let sum = 0; asked(three, [angle, angle, angle]).forEach((a, k) => { const downs = (k & 1) + ((k >> 1) & 1) + (k >> 2); if (downs === { all: 0, one: 1, none: 3 }[kind]) sum += a * a; }); return 100 * sum; },
    };
  },
};

export const coach: LessonCoach = {
  lesson: "hyperfine", mistakes, ideas: [twoSpins, threeAndOne, gapToWave, fieldLevels, weakField, manyAtoms, shiftSpeed, halvesTogether],
  questions: {
    // How many combinations are there for two spins that are each up or down?
    "1tnxgjx": {
      idea: "two-spins", level: 1, options: [{ mistake: "counting", work: ["up or down: 2"] }, null, { mistake: "counting", work: ["2 × 2 = 4, and each pair in two orders: 8"] }],
      solution: ["Let the electron be up. The proton can still be up or down. That makes two states, up-up and up-down.", "Let the electron be down. Again the proton has both choices: down-up and down-down.", "So there are 2 × 2 = 4. Each choice of the one goes with each choice of the other."],
      sense: "With three spins it would be 2 × 2 × 2 = 8. Every further spin doubles the list, and that is why many spins together are so hard to calculate.",
    },
    // Try the machines. What does σex σpx make of up-up?
    "1s13vud": {
      idea: "two-spins", level: 1, options: [{ mistake: "mixed-tables", work: ["σez σpz leaves up-up as it is."] }, { mistake: "mixed-tables", work: ["σey gives i, σpy gives i, and i × i = −1."] }, null],
      solution: ["Read the letters: e is for the electron, p for the proton, and x says what is done.", "σex turns the electron over, from up to down. The x table gives no factor.", "σpx turns the proton over in the same way.", "Both are down now, and nothing stands in front: down-down."],
      sense: "Do it twice, and you are back at up-up. This has to be so, since every σ gives 1 when it acts twice.",
    },
    // Somebody sets the electron up and the proton down. Is the atom now in its lowest state?
    "1i33yx1": {
      idea: "three-and-one", level: 2, options: [{ mistake: "opposite-is-lowest" }, { mistake: "one-part-only", work: ["The sum of up-down and down-up lies at A, among the highest.", "Up-down is a part of that sum."] }, null],
      solution: [
        "Let H act on up-down. It gives 2A times down-up, less A times up-down. So up-down feeds down-up.",
        "A state that feeds another one does not stay as it is, and has no definite energy.",
        "The levels are the sum of the two, at A, and their difference, at −3A.",
        "Up-down is half of each: add the sum and the difference, and down-up drops out. So the average energy is ½ × A + ½ × (−3A) = −A.",
        "The two halves run at different rates. So after a while it is down-up, and then up-down again.",
      ],
      sense: "It is like ammonia with the nitrogen put on one side. That was not a state of definite energy either.",
    },
    // The two levels lie at A and −3A. The gap between them is 5.87 millionths of an eV.
    pvk77l: {
      idea: "three-and-one", level: 1,
      typed: [
        { value: 5.87, why: "That is the whole gap, from the lower level to the upper one. Zero lies in between, so only a part of it is below zero.", mistake: "gap-for-level", work: ["the gap is 5.87"] },
        { value: 1.4675, why: "That is A, the height of the upper level above zero. The lower one is three times as far from zero.", mistake: "gap-for-level", work: ["5.87 / 4 = 1.4675"] },
        { value: 2.935, why: "You put zero in the middle of the gap. But three states go up and only one goes down, so that one has to go three times as far.", mistake: "gap-for-level", work: ["5.87 / 2 = 2.935"] },
        { value: 1.957, why: "You shared the gap by three. But the gap is 4A: three below zero and one more above it.", mistake: "one-part-only", work: ["5.87 / 3 = 1.957"] },
      ],
      solution: ["The upper level is at A, the lower one at −3A. From the one to the other it is 4A.", "So 4A = 5.87, and A = 5.87 / 4 = 1.4675 millionths of an eV.", "The lower level is 3A below zero: 3 × 1.4675 = 4.40 millionths of an eV."],
      sense: "Three states up by 1.4675 make 4.40, and one state down by 4.40. Together that is zero, as the diagonal of the table says.",
    },
    // The frequency is 1,420 MHz. What is the wavelength in cm? (30,000 ÷ MHz.)
    "17fk85s": {
      idea: "gap-to-wave", level: 1,
      typed: [
        { value: 0.0473, why: "The fraction is turned over. A high frequency has to give a short wave, so the frequency belongs below the line.", mistake: "upside-down", work: ["1,420 / 30,000 = 0.0473"] },
        { value: 211, why: "300,000 is the speed of light in kilometers a second. For megahertz and centimeters the number is 30,000.", mistake: "unit-slip", work: ["300,000 / 1,420 = 211"] },
        { value: 42600000, why: "You multiplied. But more waves in the same second have to be shorter waves.", mistake: "upside-down", work: ["30,000 × 1,420 = 42,600,000"] },
      ],
      solution: ["In one second light runs 30,000 million centimeters.", "In that second 1,420 million waves leave, one behind the other. They have to share the way.", "30,000 / 1,420 = 21.1 centimeters for each wave."],
      sense: "That is about the length of a hand with the fingers stretched out. A metal net with holes of a few centimeters still works as a mirror for it.",
    },
    // Measure all energies in units of A, so the link of the mixed pair is 2. In some field D is 1.5.
    "7e5pm": {
      idea: "field-levels", level: 1,
      typed: [
        { value: 2.5, why: "2.5 is the long side of the triangle, the distance from the middle of the pair. The middle is at −1. (Plain adding, −1 + 2 + 1.5, gives 2.5 as well, and that is not right either.)", mistake: "stopped-early", work: ["√(4 + 2.25) = √6.25 = 2.5"] },
        { value: -3.5, why: "That is the lower one of the pair. For the upper one the root counts with a plus.", mistake: "lost-sign", work: ["−1 − 2.5 = −3.5"] },
        { value: 5.25, why: "The root is missing. 6.25 is the square of the long side.", mistake: "stopped-early", work: ["−1 + 6.25 = 5.25"] },
        { value: 1, why: "That is where it was without a field. The field pushes it up a little.", mistake: "one-part-only", work: ["−1 + √4 = 1"] },
        { value: 0.5, why: "That is the number of up-down on the diagonal. The link pushes the level higher still.", mistake: "one-part-only", work: ["−1 + 1.5 = 0.5"] },
      ],
      solution: ["The link 2 and the field number D = 1.5 are the short sides of a right triangle.", "The long side is √(2² + 1.5²) = √6.25 = 2.5.", "The middle of the pair lies at −1, for both states have −A on the diagonal.", "The upper level is at −1 + 2.5 = 1.5, in units of A."],
      sense: "Without a field it was at 1. The field has pushed it up by only 0.5, though D is 1.5. A mixed level starts flat.",
    },
    // In a very weak field, how do the four levels behave?
    "1djh9co": {
      idea: "weak-or-strong", level: 2, options: [null, { mistake: "treats-alike" }, { mistake: "treats-alike" }],
      solution: [
        "Ask for each state which way its electron points, for the proton's magnet is 658 times weaker.",
        "Up-up: the electron is up, so the level rises in step with the field. Down-down: it sinks by the same amount.",
        "The sum and the difference: the electron is half up and half down. On average there is no magnet, so at first they stay where they are.",
        "The formula says the same: −A ± √(4A² + D²) hardly changes as long as D is small.",
      ],
      sense: "Three states with one spin, up, none and down along the field: this is just how a spin one behaves.",
    },
    // Why can we hear hydrogen in the galaxy although each atom takes millions of years to send its wave?
    "1cishny": {
      idea: "many-atoms", level: 1, options: [null, { mistake: "must-be-hurried" }, { mistake: "must-be-hurried" }],
      solution: ["11 million years is the average for one atom. Some send earlier and some later, and nobody knows which one is next.", "As much hydrogen as the Sun has mass holds more than 10⁵⁷ atoms, and three quarters of them can send.", "Divide by 3.5 × 10¹⁴ seconds, and more than 10⁴² photons leave in every second.", "So nothing has to hurry the atoms. There are enough of them."],
      sense: "Most of the waves that we hear tonight left long ago, before there were radio telescopes. What we do here cannot have made them send.",
    },
    // A gas cloud is heard at 1 megahertz below 1,420 megahertz.
    wluthr: {
      idea: "shift-speed", level: 1,
      typed: [
        { value: 300, why: "You compared the shift with 1,000 megahertz. The line is at 1,420.", mistake: "unit-slip", work: ["300,000 / 1,000 = 300"] },
        { value: 0.000704, why: "That is the share of light speed. Multiply it by 300,000 km/s to get the speed.", mistake: "stopped-early", work: ["1 / 1,420 = 0.000704"] },
        { value: 299789, why: "You compared the whole frequencies. The speed goes with the difference between them.", mistake: "stopped-early", work: ["300,000 × 1,419 / 1,420 = 299,789"] },
        { value: 426000000, why: "You multiplied by 1,420. But the shift is only a small part of the frequency, so the speed must be a small part of light speed.", mistake: "upside-down", work: ["300,000 × 1,420 = 426,000,000"] },
      ],
      solution: ["The line has moved by 1 megahertz out of 1,420. That is a share of 1/1,420.", "The speed is the same share of the speed of light: 300,000 / 1,420 = 211 km/s.", "The frequency is lower, so the waves arrive less often: the cloud is moving away."],
      sense: "The Sun goes around the center of the galaxy at some 220 km/s, so this is a usual speed there.",
    },
    // An atom is in the state up-up. You check both spins along a line tilted by 60°.
    in56t8: {
      idea: "halves-together", level: 1,
      typed: [
        { value: 75, why: "That is the amplitude for both, and also the chance for one spin alone. For both it has to be squared.", mistake: "not-squared", work: ["(1 + 0.5) / 2 = 0.75"] },
        { value: 25, why: "You put the whole angle into the cosine: cos² 60° = 0.25. A half spin takes half the angle.", mistake: "whole-angle", work: ["cos² 60° = 0.25"] },
        { value: 6.25, why: "That is the chance to find both down. For both up the cosine counts with a plus.", mistake: "lost-sign", work: ["(1 − 0.5) / 2 = 0.25", "0.25² = 0.0625"] },
        { value: 37.5, why: "That is the chance for the middle state, one up and one down.", mistake: "stopped-early", work: ["½ × sin² 60° = ½ × 0.75 = 0.375"] },
        { value: 50, why: "That is cos 60° itself. The amplitude for both up is (1 + cos θ)/2, and then comes the square.", mistake: "whole-angle", work: ["cos 60° = 0.5"] },
      ],
      solution: ["One spin tilted by 60° stays up with the amplitude cos 30° = 0.866.", "Both have to stay up, so multiply: 0.866 × 0.866 = 0.75. That is (1 + cos 60°)/2.", "It is still an amplitude. The chance is its square: 0.75 × 0.75 = 0.5625, so 56.25%."],
      sense: "The other two ends have 37.5% for the middle and 6.25% for both down. Together that is 100%.",
    },
  },
};
