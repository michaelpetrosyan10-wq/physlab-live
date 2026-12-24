/** The coach for "Sorting atoms". See README.md in the folder above. */
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { num, PEOPLE, plus, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "little-needle", habit: "picture", name: "Pictured a little needle",
    thinking: "A compass needle can point anywhere, and a needle that lies across the magnet is pulled neither way. So the atom should do what a tiny needle does: go straight on when it lies sideways, and a bit up when it leans a bit.",
    why: [
      "Then the beam would smear out. A needle that leans by 45° would land partway up, between two spots. On the plate there is nothing between the spots, whatever the angle. Each atom lands in one of three places.",
      "At 90° the needle says that all go through the middle. Counted are a quarter up, half in the middle and a quarter down. Only the average is right: as many up as down, so zero.",
    ],
    fix: "Keep the arrow for the average of many atoms. For one atom ask with what chance it takes each of the three beams.",
    always: "Three spots, nothing between. The needle is only the average.",
  },
  {
    id: "equal-shares", habit: "names", name: "Took it for equal shares",
    thinking: "There are three ways to go, and nobody can say which one an atom will take. With a fair die that means equal chances, so a third each feels natural.",
    why: [
      "Not knowing which is not the same as equally likely. You do not know either whether your next bus is late, and still it is not half and half.",
      "Turn the second machine only a tiny bit. The atoms from the upper beam nearly all go up again, since the question has hardly changed. So the chances must depend on the tilt. They are 100, 0 and 0 percent at no tilt, and 25, 50 and 25 at a right angle.",
    ],
    fix: "Find the amplitude for each beam from the tilt and square it. Then check that the three chances add up to 1.",
    always: "Unknown does not mean equal. The tilt decides the chances.",
  },
  {
    id: "evenly-with-angle", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice the angle, twice the effect. Or: 60° is a third of the way to 180°, so a third of the atoms have changed over. A straight line is the first thing one tries.",
    why: [
      "Look at the curve near zero. It starts out flat. At a tilt of 10° fewer than 2 atoms in 100 are lost from the upper beam. At 90°, half of the way to 180°, only a quarter are left, and not half.",
      "The chance is a square of an amplitude, and the amplitude itself follows the cosine. Two bends on top of each other do not make a straight line.",
    ],
    fix: "Go the whole way: cosine of the tilt first, then the amplitude, then the square.",
    always: "Cosine, amplitude, square. Never a share of the angle.",
  },
  {
    id: "already-there", habit: "everyday", name: "It had the answer all along",
    thinking: "A coin under a cup shows heads or tails before you look. So an atom from T must already be up, middle or down for S, and the machine S only finds out. That is how it is with everything we can hold.",
    why: [
      "It can be tested. Take 1,000 atoms from +S through a T at 90°. With only the upper beam open, 125 of them end in 0S. With only the lower beam open, 125 again. If each atom had really taken one of the beams, opening both would give 250.",
      "Open both, with nothing that records the way, and none arrive. No hidden answer can do that. More open doors would never bring fewer visitors.",
    ],
    fix: "Say \"it has an amplitude for each\" and not \"it is one of them, and I do not know which\".",
    always: "Before you ask, there are amplitudes and no answer.",
  },
  {
    id: "it-remembers", habit: "everyday", name: "Thought that the atom remembers",
    thinking: "Every atom here was once in +S. A blond person who is sorted by height is still blond afterwards. So it seems that the first answer must still be in the atom somewhere.",
    why: [
      "Count them. Send 1,600 atoms from +S through the middle beam of a T tilted by 60°. Of the 600 that pass, a machine like S finds only 225 in +S. The rest have turned up in 0S and −S, though all of them were +S before.",
      "Start with 0S instead, and among those that pass the shares are just the same. Behind the filter nobody can find out where an atom came from. The new answer has taken the place of the old one.",
    ],
    fix: "Ask which question was answered last. The atom is in the state of that answer, and nothing older counts.",
    always: "Only the last answer counts. The older ones are gone.",
  },
  {
    id: "every-machine-changes", habit: "cause", name: "Thought that every machine changes them",
    thinking: "The atom flies through strong magnets and is pushed up and down. After such a treatment it cannot be the same as before. Or it only takes a second look to spoil a thing.",
    why: [
      "What wipes out an answer is not the push but a new answer. In a machine with all beams open, the atom is moved apart and brought back, and in the end nobody can say which beam it took. No question was answered. And all atoms from +S are still in +S.",
      "Ask the same question twice, and nothing changes either. The second machine finds what the first one found, however strong its magnets are.",
    ],
    fix: "Ask: does anything in the world now hold the answer to a new question? If not, the atom is as it was.",
    always: "No new answer, no change.",
  },
  {
    id: "add-chances", habit: "adding", name: "Added chances where amplitudes add",
    thinking: "Each open beam brings its own atoms to the end. So you worked out what each beam brings alone and added the numbers. With doors and visitors that is just right.",
    why: [
      "Take two ways with the amplitudes 0.354 and −0.354. Alone each brings 0.125, one atom in eight. Added as chances that is a quarter. But the amplitudes add to zero, and the counter stays silent. Experiments agree with the zero.",
      "A square has forgotten its sign. If you square too early, you throw away the very thing that decides whether the ways help each other or cancel.",
    ],
    fix: "If nothing tells the ways apart, add the amplitudes with their signs, and square only the sum.",
    always: "Nothing recorded? Add first, square last.",
  },
  {
    id: "overlooked-record", habit: "limits", name: "Overlooked the record",
    thinking: "All beams are open and nothing is blocked, so it looks like the open machine, which changes nothing. A small detector that only watches seems too weak to matter.",
    why: [
      "The detector does not push, and it need not. It holds the answer to the question which beam it was. So the three ways now lead to three different ends: atom there and detector says up, atom there and detector says middle, and so on.",
      "Different ends do not interfere. With T at 90° only 375 of 1,000 atoms are found in +S again, instead of all of them. It does not help to look away: the mark is there.",
    ],
    fix: "Ask whether anything, a flash, an atom of gas, a detector, could tell the ways apart afterwards. If so, square each way and then add.",
    always: "A record makes different ends. Square each, then add.",
  },
  {
    id: "amplitude-is-chance", habit: "names", name: "Took the amplitude for the chance",
    thinking: "The amplitude was the hard part, and it is a number between 0 and 1. So it looks like a chance and feels like the answer.",
    why: [
      "Look at the table for 90°. The upper row is 0.5, 0.707, 0.5. If these were chances, they would add up to 1.9, and there would be nearly twice as many atoms as you sent in. Squared they are 0.25, 0.5 and 0.25, and that adds up to 1.",
      "Some amplitudes are below zero, and a chance of −0.707 means nothing at all. A square is never below zero.",
    ],
    fix: "Square at the end, always. Then add up the chances for all ends as a test.",
    always: "An amplitude is not yet a chance. Square it.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign or a star",
    thinking: "The size was right and the sign got lost, or an i was treated like any other number. In the chances signs never show, so it is easy to think that they do not matter.",
    why: [
      "They are what matters most. 0.25 + 0.5 + 0.25 is 1: all atoms arrive. 0.25 − 0.5 + 0.25 is 0: none do. The numbers are the same and only a sign is different.",
      "The star has the same job. An arrow that points up, i, times itself is −1. Times its star, −i, it is +1. Without the star an atom would not even be found in its own state with certainty.",
    ],
    fix: "Write the sign of every number in the table before you multiply. Going backward, turn every i into −i.",
    always: "Signs first, sizes second. Going back, i becomes −i.",
  },
  {
    id: "wrong-place", habit: "reading", name: "Took a number from the wrong place",
    thinking: "Several numbers look alike, and two of them change places quickly: row and column in the table, start and end in a bracket that is read from right to left, or the shares of two groups.",
    why: [
      "Test it with a bracket. In ⟨0T | +S⟩ the start stands on the right, +S, and the end on the left, 0T. The end tells you the row, and the start tells you the place in the row.",
      "And test it with the first machine set straight, θ = 0. Then the table has ones on the long diagonal, and every atom stays what it was. If your reading takes +S to −T there, you took the wrong place.",
    ],
    fix: "Say it as a sentence before you look: from this start to that end. End is the row, start is the place in the row.",
    always: "Right to left: from start to end. End is the row.",
  },
  {
    id: "one-way-only", habit: "part", name: "Counted only one way",
    thinking: "One beam stands out, or one kind of atoms, and you worked with that. The others lead to the same end as well, but they are easy to overlook, because each of them looks small.",
    why: [
      "Close the other beams, and the count changes. So they do take part, even if each of them looks small. A way with the amplitude 0.25 alone brings 6 atoms in 100. Together with one of 0.5 it brings 56 instead of 25.",
      "The rule says: go through all base states. For spin one that is three products, one for each open beam. A beam that is shut gives a zero, and only then may you leave it out.",
    ],
    fix: "Make a line for each open beam: amplitude in, amplitude out, product. With several kinds of atoms make a line for each kind. Then put the lines together.",
    always: "One line for each way, before you put them together.",
  },
  {
    id: "skipped-step", habit: "part", name: "Left out one of the steps",
    thinking: "Several machines stand in a row, and the last one asks the question. So its chance feels like the whole answer. What was already lost on the way is out of sight.",
    why: [
      "Follow the crowd. 1,000 atoms come in, and the first filter lets a quarter through. Now there are only 250. If half of these pass the next one, 125 are left. Half of 1,000 was never there to pass.",
      "Each filter can only take away. So the number at the end can never be larger than the number behind any filter before.",
    ],
    fix: "Write down the number of atoms after each machine, one line for each, from the beginning.",
    always: "Follow the crowd: a new number after every machine.",
  },
  {
    id: "order-does-not-matter", habit: "limits", name: "Took filters for sieves",
    thinking: "A sieve only holds back. Two sieves in a row let the same grains through whichever comes first, and a third one can only take away more. It seems that filters for atoms must do the same.",
    why: [
      "Try it with things you know. Put on your socks and then your shoes, or the other way around. The two steps are the same, and the result is not.",
      "With sieves nothing is changed by sieving. A filter for 0T does change the atom: it leaves it in 0T, whatever it was. With T at 90°, 1,000 atoms from +S give 500 behind \"first +S, then 0T\", but only 250 behind \"first 0T, then +S\".",
    ],
    fix: "Go through the machines in the order in which the atom meets them. In B A the first one, A, stands on the right.",
    always: "First machine first. In symbols it stands on the right.",
  },
  {
    id: "same-shares", habit: "names", name: "Same shares, so the same thing",
    thinking: "Two beams give the same counts in S, or the three chances have not changed. If no count differs, the atoms must be the same, and whatever holds for the one holds for the other.",
    why: [
      "S is only one of many questions. Take atoms that are all in +T, at 90°, and a bag with a quarter in +S, half in 0S and a quarter in −S. S counts the same for both. But send them into T: of the first all come out in +T, of the bag only 37.5%.",
      "What S does not show are the signs of the amplitudes, or that there are any amplitudes at all. Another machine lets the ways add up, and there the signs decide.",
    ],
    fix: "Ask what each atom is: one state with three amplitudes, or one of three states. And give the amplitudes with their signs, not only the shares.",
    always: "Equal shares in S prove little. Ask T as well.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "The number you found is true, and you need it on the way. It took some work to get there, so it feels like the end.",
    why: [
      "Say in words what it is. \"0.36 is the chance\" is not yet \"360 of 1,000 atoms\", and \"cos θ is 0.5\" is not yet the angle, which is 60°.",
      "In this lesson there are four stations: amplitude, chance, number of atoms, and sometimes the state they are in. The question names one of them, and it is easy to get off one stop too soon.",
    ],
    fix: "Say what your number is, with a word and a unit, and compare that with the question.",
    always: "Amplitude, chance, number: which one is asked?",
  },
];

type Wrong = Made["wrong"][number];
const miss = (value: number, mistake: string, why: string, ...work: string[]): Wrong & { value: number } => ({ value: Math.abs(value) < 1e-7 ? 0 : value, mistake, why, ...(work.length > 0 && { work }) });

/** The beams: 0 is the upper one, 1 the middle one, 2 the lower one. */
type Beam = 0 | 1 | 2;
const BEAMS = [0, 1, 2] as const, S = ["+S", "0S", "−S"] as const, T = ["+T", "0T", "−T"] as const, PLACE = ["upper", "middle", "lowest"] as const, RT = Math.SQRT1_2;
/** The nine amplitudes ⟨end in T | start in S⟩, for a tilt with this cosine. */
const table = (cosine: number): number[][] => { const c = Math.abs(cosine) < 1e-12 ? 0 : cosine, s = Math.sqrt(1 - c * c) * RT, a = (1 + c) / 2, b = (1 - c) / 2; return [[a, s, b], [-s, c, s], [b, -s, a]]; };
/** The same table without the formulas: hundreds of tiny tilts, one after the other. Each angle is worked out once. */
const KNOWN = new Map<number, number[][]>();
const inTinyTilts = (angle: number, steps = 600): number[][] => {
  const before = KNOWN.get(angle);
  if (before) return before;
  const d = angle / steps, move = (v: number[]) => [v[1] * RT, (v[2] - v[0]) * RT, -v[1] * RT];
  const columns = BEAMS.map((start) => {
    let v = BEAMS.map((i): number => (i === start ? 1 : 0));
    for (let i = 0; i < steps; i++) { const half = v.map((x, k) => x + (d / 2) * move(v)[k]), slope = move(half); v = v.map((x, k) => x + d * slope[k]); }
    return v;
  });
  const all = BEAMS.map((end) => columns.map((v) => v[end]));
  if (KNOWN.size < 5000) KNOWN.set(angle, all);
  return all;
};
const tilted = (c: number) => inTinyTilts(Math.acos(c));

interface Tilt { c: number; s: number; at: string }
const TILTS: Tilt[] = [
  { c: 0, s: 1, at: "by 90°" }, { c: 0.5, s: 0.866, at: "by 60°, with cos θ = 0.5 and sin θ = 0.866" }, { c: -0.5, s: 0.866, at: "by 120°, with cos θ = −0.5 and sin θ = 0.866" }, { c: 0.6, s: 0.8, at: "so far that cos θ = 0.6 and sin θ = 0.8" }, { c: 0.8, s: 0.6, at: "so far that cos θ = 0.8 and sin θ = 0.6" },
  { c: -0.6, s: 0.8, at: "so far that cos θ = −0.6 and sin θ = 0.8" }, { c: 0.28, s: 0.96, at: "so far that cos θ = 0.28 and sin θ = 0.96" }, { c: -0.28, s: 0.96, at: "so far that cos θ = −0.28 and sin θ = 0.96" }, { c: 0.96, s: 0.28, at: "so far that cos θ = 0.96 and sin θ = 0.28" },
];
const inBrackets = (x: number, digits = 3) => (x < 0 ? `(${num(x, digits)})` : num(x, digits));
/** 0.5 × 0.8 + (−0.7) × 0.6 */
const pairs = (a: readonly number[], b: readonly number[]) => a.map((x, i) => `${i ? inBrackets(x) : num(x)} × ${inBrackets(b[i])}`).join(" + ");
const listed = (words: readonly string[]) => words.join(", ").replace(/, ([^,]*)$/, " and $1");
/** Products of amplitudes are written with four digits, so that their sums come out right as they stand. */
const zero = (x: number) => (Math.abs(x) < 1e-4 ? 0 : x), amp = (x: number) => num(zero(x), 4);
/** 0.25 + 0.5 − 0.1, with the signs in the middle. */
const summed = (xs: readonly number[]) => xs.map((x, i) => (i === 0 ? amp(x) : plus(zero(x), 4))).join(" ");
const squared = (xs: readonly number[]) => xs.map((x) => (x < 0 ? `(${amp(x)})²` : `${amp(x)}²`)).join(" + ");
/** No half atoms where something has been counted. */
const whole = (x: number) => Math.abs(x - Math.round(x)) < 1e-6;
/** Numbers of atoms, with one digit more than the shares. */
const count = (x: number) => num(zero(x), 4);
const percent = (x: number) => `${num(100 * zero(x))}%`;
/** How the chance from one beam to another comes about, written out. */
const FORMULA = ["((1 + cos θ)/2)²", "sin² θ/2", "((1 − cos θ)/2)²"] as const;
const worked = (c: number, end: Beam) => (end === 1 ? `(1 − ${num(c * c)})/2` : `((1 ${plus(end === 0 ? c : -c)})/2)² = ${num((1 + (end === 0 ? c : -c)) / 2)}²`);
const CROWDS = [400, 500, 800, 1000, 1600, 2000, 2500, 5000, 10000] as const;
const ATOMS = ["", " of spin one"] as const;

const tiltedChance: Idea = {
  id: "tilted-chance", name: "What a tilt does",
  spot: "Atoms from one beam of S enter a second sorter that is tilted by an angle, and you want to know how many take each beam. Or the counts are given and the tilt is asked for.",
  teach: [
    "Begin at the two ends. No tilt: the second machine asks the same question, and all atoms go up again. Half a turn: the machine stands on its head, and what was up is now its lowest beam. Everything else must lie between, and it has to change smoothly.",
    "The number that does it is (1 + cos θ)/2. At 0° the cosine is 1 and this is 1. At 90° it is ½, and at 180° it is 0. That is the amplitude for \"up again\". Square it, and you have the chance: 1, then ¼, then 0. For the lowest beam put a minus: (1 − cos θ)/2. The middle beam gets what is left, and that is sin² θ/2.",
    "Try it with numbers. Let cos θ be 0.6. Up again: 0.8 squared, 64%. Lowest beam: 0.2 squared, 4%. Middle: 0.8 squared and halved, 32%. Together 100%, as it must be.",
    "Where did the needle go? Give each atom +1, 0 or −1 for its beam and take the average: 0.64 − 0.04 = 0.6. That is the cosine. So a great crowd of atoms leans just as a needle would, though not one of them does.",
  ],
  see: {
    demo: { plot: "spinone" },
    guess: "Atoms from the upper beam enter a machine tilted by 60°. How many go up again: two thirds, half, or a little more than half? Guess, then set the angle to 60. After that find the angle at which as many go into the middle as go up.",
    saw: "At 60° you read 56% up, 38% in the middle and 6% down. The curves for up and middle cross near 70°, where both have 44%. After that the middle beam leads until about 110°, and then the lowest one.",
  },
  plan: [
    "Which beam do the atoms come from, and which one is asked about?",
    "Find cos θ and put it into the formula for that beam.",
    "Square the amplitude. That is the chance.",
    "Multiply by the number of atoms, if a number is asked.",
    "Test: the three chances together must make 100%.",
  ],
  say: {
    ask: "If an atom is in the state \"up\", why does a tilted machine not just find it a little less up?",
    points: ["The machine can give only three answers", "There is no answer \"a little less up\"", "What changes with the tilt is the chance for each answer", "Only the average over many atoms leans smoothly"],
    model: "Because the machine has only three beams, and each atom comes out in one of them. There is no place for \"a little less up\". What changes with the tilt are the chances. With a small tilt nearly all atoms go up again, with a larger one more and more go to the middle or down. If I take the average of a great many atoms, it does lean smoothly, just like a needle. But no single atom does.",
  },
  step: "Turn the second machine",
  before: { lesson: "amplitudes", what: "that a chance is the square of an amplitude" },
  make: (r, level): Made | null => {
    const N = r.pick(CROWDS), what = `atoms${r.pick(ATOMS)}`;
    if (level === 1) {
      const t = r.pick([...TILTS, { c: 0.2, s: 0, at: "so far that cos θ = 0.2" }, { c: 0.4, s: 0, at: "so far that cos θ = 0.4" }, { c: -0.2, s: 0, at: "so far that cos θ = −0.2" }]), end = r.pick([0, 0, 1, 2] as const), P = table(t.c)[end][0] ** 2, v = N * P, angle = (Math.acos(t.c) * 180) / Math.PI;
      if (v < 1) return null;
      return {
        question: `${num(N)} ${what} come from the upper beam of S. They enter a second sorter T, tilted ${t.at.split(" and sin")[0]}. The chance for ${T[end]} is ${FORMULA[end]}. How many come out in ${T[end]}, on average?`,
        right: { value: v, why: `The chance is ${worked(t.c, end)} = ${num(P)}, and ${num(P)} × ${num(N)} = ${count(v)}.` },
        wrong: [
          ...(end === 1 ? [miss(N * (1 - t.c * t.c), "stopped-early", "That is sin² θ. It still has to be halved, because the amplitude is sin θ/√2.", `1 − ${num(t.c * t.c)} = ${num(1 - t.c * t.c)}`, `× ${num(N)} = ${count(N * (1 - t.c * t.c))}`)] : [miss(N * Math.sqrt(P), "amplitude-is-chance", `${num(Math.sqrt(P))} is the amplitude. The chance is its square.`, `${num(Math.sqrt(P))} × ${num(N)} = ${count(N * Math.sqrt(P))}`)]),
          miss(N / 3, "equal-shares", "The three beams do not get equal shares. The tilt decides.", `${num(N)} / 3 = ${num(N / 3)}`),
          ...(end === 0 ? [miss(N * (1 - angle / 180), "evenly-with-angle", "The chance does not fall evenly with the angle.", `1 − ${num(angle)}/180 = ${num(1 - angle / 180)}`)] : []),
          ...(end === 1 && t.c === 0 ? [miss(N, "little-needle", "A needle that lies across would go through the middle. These atoms do so only half of the time.", "All go straight on")] : []),
          miss(N * table(t.c)[2 - end][0] ** 2, "wrong-place", `That is the chance for ${T[2 - end]}. Look at the sign in front of the cosine.`, `${worked(t.c, (2 - end) as Beam)} = ${num(table(t.c)[2 - end][0] ** 2)}`),
        ].filter((w) => w.value > 0),
        typed: { unit: "atoms", hint: end === 1 ? "sin² θ is 1 − cos² θ. Halve it, then take that share of the atoms." : "First the bracket, then the square, then that share of the atoms." },
        solution: [end === 1 ? `sin² θ = 1 − cos² θ = 1 − ${num(t.c * t.c)} = ${num(1 - t.c * t.c)}, and half of that is ${num(P)}.` : `The bracket: (1 ${plus(end === 0 ? t.c : -t.c)})/2 = ${num(Math.sqrt(P))}. Squared it is ${num(P)}.`, `Of ${num(N)} atoms that is ${num(P)} × ${num(N)} = ${count(v)}, on average.`],
        sense: `The other two beams get ${T.map((name, i) => [name, table(t.c)[i][0] ** 2] as const).filter((_, i) => i !== end).map(([name, x]) => `${percent(x)} in ${name}`).join(" and ")}. All three together make 100%.`,
        proof: () => N * tilted(t.c)[end][0] ** 2,
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const t = r.pick(TILTS), start = r.pick([1, 1, 2] as const), end = r.pick(BEAMS), A = table(t.c)[end][start], v = N * A * A;
        if (A * A < 0.01) return null;
        const formula = start === 1 ? (end === 1 ? "cos θ" : `${end === 0 ? "" : "−"}sin θ/√2`) : end === 1 ? "sin θ/√2" : end === 0 ? "(1 − cos θ)/2" : "(1 + cos θ)/2";
        return {
          question: `This time ${num(N)} ${what} come from the ${PLACE[start]} beam of S, so they are in ${S[start]}. T is tilted ${t.at}. From ${S[start]} to ${T[end]} the table has the amplitude ${formula}. How many come out in ${T[end]}, on average?`,
          right: { value: v, why: `The amplitude is ${num(A)}. Squared that is ${num(A * A)}, and of ${num(N)} atoms it makes ${count(v)}.` },
          wrong: [
            miss(N * Math.abs(A), "amplitude-is-chance", "That is the size of the amplitude times the atoms. Square it first.", `${num(Math.abs(A))} × ${num(N)} = ${count(N * Math.abs(A))}`),
            miss(N * table(t.c)[end][0] ** 2, "wrong-place", `That is right for atoms from +S. These come from ${S[start]}.`, `From +S: ${squared([table(t.c)[end][0]])} = ${num(table(t.c)[end][0] ** 2)}`),
            miss(N / 3, "equal-shares", "The shares are not equal. They follow from the tilt.", `${num(N)} / 3 = ${num(N / 3)}`),
            ...(start === 1 && end !== 1 ? [miss(0, "little-needle", "A needle would stay in the middle. But of these atoms some do go up and down, as soon as T is tilted.", "The middle stays the middle.")] : []),
          ],
          typed: { unit: "atoms", hint: "Work out the amplitude, square it, and take that share of the atoms." },
          solution: [`The amplitude from ${S[start]} to ${T[end]} is ${formula} = ${num(A)}.`, `The chance is its square: ${num(A * A)}.${A < 0 ? " The minus sign is gone." : ""}`, `${num(A * A)} × ${num(N)} = ${count(v)} atoms, on average.`],
          sense: `From ${S[start]} the three beams get ${BEAMS.map((i) => percent(table(t.c)[i][start] ** 2)).join(", ").replace(/, ([^,]*)$/, " and $1")}, which is 100% in all.`,
          proof: () => N * tilted(t.c)[end][start] ** 2,
        };
      }
      const c = r.pick([0.8, 0.6, 0.5, 0.4, 0.2, -0.2, -0.4, -0.5, -0.6]), up = ((1 + c) / 2) ** 2, low = ((1 - c) / 2) ** 2, mid = (1 - c * c) / 2;
      // Atoms that are counted come in whole numbers.
      if (!whole(N * up) || !whole(N * low)) return null;
      if (kind === 1) return {
        question: `${num(N)} ${what} come from +S and enter a tilted sorter T. In +T ${count(N * up)} of them are counted. What is the cosine of the tilt?`,
        right: { text: num(c), value: c, why: `The chance is ${count(N * up)} / ${num(N)} = ${num(up)}, so (1 + cos θ)/2 = √${num(up)} = ${num(Math.sqrt(up))}. That gives cos θ = ${num(c)}.` },
        wrong: [
          { text: num(Math.sqrt(up)), ...miss(Math.sqrt(up), "stopped-early", "That is the amplitude, (1 + cos θ)/2. Double it and take away 1.", `√${num(up)} = ${num(Math.sqrt(up))}`) },
          { text: num(2 * up - 1), ...miss(2 * up - 1, "amplitude-is-chance", "You put the chance where the amplitude belongs. Take the root first.", `2 × ${num(up)} − 1 = ${num(2 * up - 1)}`) },
          { text: num(up), ...miss(up, "stopped-early", "That is the chance. The cosine sits inside the square.", `${count(N * up)} / ${num(N)} = ${num(up)}`) },
          { text: num(-c), ...miss(-c, "wrong-place", "That belongs to the lowest beam, where a minus stands in front of the cosine.", `1 − 2 × ${num(Math.sqrt(up))} = ${num(-c)}`) },
        ],
        solution: [`The chance for +T is ${count(N * up)} / ${num(N)} = ${num(up)}.`, `The amplitude is its root, ${num(Math.sqrt(up))}, and it is (1 + cos θ)/2.`, `So 1 + cos θ = ${num(2 * Math.sqrt(up))}, and cos θ = ${num(c)}.`],
        sense: `${up > 0.25 ? "More than a quarter went up, so the tilt is less than 90° and the cosine is above zero." : "Less than a quarter went up, so the tilt is more than 90° and the cosine is below zero."}`,
        proof: () => solve((x) => tilted(x)[0][0] ** 2 - up, -0.99, 0.99),
      };
      return {
        question: `${num(N)} ${what} come from +S and enter a tilted sorter T. ${count(N * up)} go into the upper beam and ${count(N * low)} into the lowest. Give each atom +1 for the upper beam, 0 for the middle and −1 for the lowest. What is the average over all atoms?`,
        right: { text: num(c), value: c, why: `(${count(N * up)} − ${count(N * low)}) / ${num(N)} = ${num(c)}. That is the cosine of the tilt.` },
        wrong: [
          { text: num((up - low) / (up + low)), ...miss((up - low) / (up + low), "one-way-only", "You divided by the atoms in the two outer beams alone. Those in the middle count as well, with a zero each.", `${count(N * (up - low))} / ${count(N * (up + low))} = ${num((up - low) / (up + low))}`) },
          { text: num(up), ...miss(up, "one-way-only", "That leaves out the atoms in the lowest beam. Each of them brings −1.", `${count(N * up)} / ${num(N)} = ${num(up)}`) },
          { text: num(up + low), ...miss(up + low, "lost-sign", "The atoms in the lowest beam count −1 each, and not +1.", `(${count(N * up)} + ${count(N * low)}) / ${num(N)} = ${num(up + low)}`) },
          { text: "1, since they all come from +S", ...miss(1, "it-remembers", "For S each of them would count +1. T asks another question, and gets answers of its own.") },
        ],
        solution: [`The upper beam brings ${count(N * up)} × (+1), the lowest ${count(N * low)} × (−1), and the ${count(N * mid)} atoms in the middle bring nothing.`, `Together ${count(N * up)} − ${count(N * low)} = ${count(N * (up - low))}.`, `Divided by all ${num(N)} atoms: ${num(c)}.`],
        sense: `A needle of length 1 that leans by θ has just this height, cos θ = ${num(c)}. The crowd behaves like a needle, and no single atom does.`,
        proof: () => { const w = tilted(c); return w[0][0] ** 2 - w[2][0] ** 2; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const k = r.pick([2, 3, 4, 9, 16, 25, 36, 49, 64, 81, 100]), root = Math.sqrt(k), c = (root - 1) / (root + 1), angle = (Math.acos(c) * 180) / Math.PI;
      return {
        question: `Atoms from +S enter a tilted sorter T. ${k} times as many of them come out in the upper beam as in the lowest. By how many degrees is T tilted?`,
        right: { value: angle, why: `The amplitudes are in the ratio √${k} = ${num(root)}, so 1 + cos θ = ${num(root)} × (1 − cos θ). That gives cos θ = ${num(c)}, and θ = ${num(angle)}°.` },
        wrong: [
          miss((Math.acos((k - 1) / (k + 1)) * 180) / Math.PI, "amplitude-is-chance", `${k} is the ratio of the chances. The ratio of the amplitudes is its root.`, `cos θ = (${k} − 1)/(${k} + 1) = ${num((k - 1) / (k + 1))}`, `θ = ${num((Math.acos((k - 1) / (k + 1)) * 180) / Math.PI)}°`),
          miss(180 / (k + 1), "evenly-with-angle", "You divided the half turn in the ratio of the counts. The chances do not go evenly with the angle.", `180° / (${k} + 1) = ${num(180 / (k + 1))}°`),
          miss((Math.acos(-c) * 180) / Math.PI, "wrong-place", "Then the lowest beam would have more. The upper one belongs to 1 + cos θ.", `cos θ = ${num(-c)}`, `θ = ${num((Math.acos(-c) * 180) / Math.PI)}°`),
        ],
        typed: { unit: "degrees", hint: "Write both chances as squares. What is the ratio of the two amplitudes, (1 + cos θ)/2 and (1 − cos θ)/2?" },
        solution: [`Upper: ((1 + cos θ)/2)². Lowest: ((1 − cos θ)/2)². The first is ${k} times the second.`, `Take the root on both sides: 1 + cos θ = ${num(root)} × (1 − cos θ).`, `So cos θ × (1 + ${num(root)}) = ${num(root)} − 1, and cos θ = ${num(c)}.`, `The angle with this cosine is ${num(angle)}°.`],
        sense: "At 90° both beams get the same. More in the upper one means a smaller tilt.",
        proof: () => solve((a) => { const w = inTinyTilts((a * Math.PI) / 180, 200); return w[0][0] ** 2 - k * w[2][0] ** 2; }, 1, 179),
      };
    }
    if (kind === 1) {
      const m = r.pick([0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 6, 8]), c = (2 - m) / (2 + m), angle = (Math.acos(c) * 180) / Math.PI;
      return {
        question: `Atoms from +S enter a tilted sorter T. ${m === 1 ? "Just as many come out in the middle beam as in the upper one" : `In the middle beam there are ${num(m)} times as many as in the upper one`}. By how many degrees is T tilted? (The chances are sin² θ/2 and ((1 + cos θ)/2)², and sin² θ is (1 + cos θ)(1 − cos θ).)`,
        right: { value: angle, why: `Divide the two chances: 2 (1 − cos θ)/(1 + cos θ) = ${num(m)}. That gives cos θ = ${num(c)}, and θ = ${num(angle)}°.` },
        wrong: [
          miss((Math.acos((1 - m) / (1 + m)) * 180) / Math.PI, "stopped-early", "The 2 got lost. sin² θ is divided by 2 and the other square by 4, so a 2 is left on top.", `(1 − cos θ)/(1 + cos θ) = ${num(m)}`, `θ = ${num((Math.acos((1 - m) / (1 + m)) * 180) / Math.PI)}°`),
          miss(90, "little-needle", "At a right angle the middle beam has twice as many as the upper one, and not all of them.", "Lying sideways, so 90°"),
          miss((90 * m) / 2, "evenly-with-angle", "At 90° the ratio is 2. But it does not grow evenly from zero.", `90° × ${num(m)} / 2 = ${num((90 * m) / 2)}°`),
        ].filter((w) => w.value < 180),
        typed: { unit: "degrees", hint: "Divide the chance for the middle by the chance for the upper beam. One bracket 1 + cos θ drops out." },
        solution: ["Middle over upper: (sin² θ/2) ÷ ((1 + cos θ)²/4) = 2 sin² θ/(1 + cos θ)².", "sin² θ is (1 + cos θ)(1 − cos θ), so one bracket drops out: 2 (1 − cos θ)/(1 + cos θ).", `This is ${num(m)}, so 2 − 2 cos θ = ${num(m)} + ${num(m)} cos θ, and cos θ = ${num(2 - m)} / ${num(2 + m)} = ${num(c)}.`, `The angle is ${num(angle)}°.`],
        sense: `At 0° the middle beam is empty, and at 90° it has twice as many as the upper one. ${m === 2 ? "So this is a right angle." : `Here it is ${num(m)} times, so the tilt is ${m < 2 ? "less" : "more"} than 90°.`}`.replace("is 1 times", "is just as many"),
        proof: () => solve((a) => { const w = inTinyTilts((a * Math.PI) / 180, 200); return w[1][0] ** 2 - m * w[0][0] ** 2; }, 1, 175),
      };
    }
    const k = r.pick([2, 3, 4, 5, 6, 9]), total = r.pick([90, 90, 60, 120, 180]), a = total / k, one = ((1 + Math.cos((a * Math.PI) / 180)) / 2) ** 2, v = 100 * one ** k, jump = 100 * ((1 + Math.cos((total * Math.PI) / 180)) / 2) ** 2;
    if (v < 1) return null;
    return {
      question: `Atoms from +S pass ${k} filters in a row. Each is tilted ${num(a)}° further than the one before, so that the last one is tilted by ${total}°. Each filter lets only its own upper beam pass. What percent of the atoms get through all of them?`,
      right: { value: v, why: `For each step the chance is ((1 + cos ${num(a)}°)/2)² = ${num(one, 4)}. ${k} steps in a row: ${num(one, 4)}${raised(k)} = ${num(v / 100)}, or ${num(v)}%.` },
      wrong: [
        miss(jump, "skipped-step", `That is one single jump by ${total}°. But every filter asks anew, and only a small tilt has to be passed each time.`, `((1 + cos ${total}°)/2)² = ${num(jump / 100)}`),
        miss(100 * one, "stopped-early", `That is the share that passes one filter. There are ${k} of them.`, `${num(one, 4)} = ${num(100 * one)}%`),
        miss(100 * Math.sqrt(one) ** k, "amplitude-is-chance", "You multiplied the amplitudes and did not square. Each filter really counts the atoms, so its chance is needed.", `${num(Math.sqrt(one), 4)}${raised(k)} = ${num(Math.sqrt(one) ** k)}`),
      ],
      typed: { unit: "%", hint: "Behind each filter the atoms are in the state of that filter. What is the chance for the next small step?" },
      solution: [`Behind each filter all atoms are in the upper state of that filter. For the next one they are tilted by only ${num(a)}°.`, `The chance to pass is ((1 + cos ${num(a)}°)/2)² = ${num(one, 4)}.`, `This happens ${k} times, one after the other, so multiply: ${num(one, 4)}${raised(k)} = ${num(v / 100)}.`, `That is ${num(v)}%.`],
      sense: `One jump by ${total}° would let ${jump < 0.01 ? "nothing" : `only ${num(jump)}%`} through. In many small steps you can lead the atoms around almost without loss.`,
      proof: () => { const w = inTinyTilts((a * Math.PI) / 180, 200)[0][0]; let left = 100; for (let i = 0; i < k; i++) left *= w * w; return left; },
    };
  },
};

const inARow: Idea = {
  id: "filters-in-a-row", name: "Filters in a row",
  spot: "Atoms go through one filter after another, each with only one beam open, and you want to know how many are left and in which state.",
  teach: [
    "Think of a museum with doors. At each door only a part of the visitors gets through, and whoever does gets a new badge. The next guard looks only at the badge. He does not know which badge you wore before, and nobody can tell him.",
    "So work it out door by door. 1,600 atoms in +S come to the filter 0T, tilted by 60°. 37.5% get through: 600, and all of them now wear the badge 0T. Then S asks its question again. From 0T a quarter go to 0S. That is 150 atoms, and it would be a quarter of the 600 whatever badge they had worn at the start.",
    "In symbols the chance is |⟨0S | 0T⟩|² × |⟨0T | +S⟩|². There is only one way, so it does not matter whether you square first or multiply first. That changes only when more than one beam is open.",
    "One thing is strange at first. Put a filter +S and then a filter −S: nothing gets through. Now put a third, tilted one between them, and suddenly some atoms arrive. The one in the middle does not only take away. It hands out new badges.",
  ],
  see: {
    demo: { plot: "threebeams" },
    guess: "Shut the upper beam and open the middle one: upper 0, middle 1, lower 0. Count at the end 1, which is up. Atoms from +S must get through 0T and back into +S. At which tilt do the most arrive, and how many?",
    saw: "At 90°, and it is 25%: half get into 0T, and half of those come back to +S. The two curves are the same, since with one open beam there is only one way. At 0° nothing arrives, because no atom in +S is ever found in 0T then.",
  },
  plan: [
    "Draw the machines in a row, and write the state after each filter.",
    "For each step take the chance from the state before to the state after. Nothing older counts.",
    "Multiply the number of atoms by one chance after another.",
    "Check that the number never grows from one filter to the next.",
  ],
  say: {
    ask: "Two filters, +S and then −S, let nothing through. Why does a tilted filter between them let some atoms pass?",
    points: ["An atom in +S is never found in −S", "Behind the tilted filter it is no longer in +S but in the state of T", "From there it has some chance for each beam of S", "So the filter in the middle does more than take away"],
    model: "Without it an atom comes to the last filter in the state +S, and an atom in +S is never found in −S. The tilted filter asks a new question. Whoever gets through is now in a state of T, and the old answer is gone. From that state there is some chance for −S. So the middle filter does not only hold atoms back. It turns those that pass into something new.",
  },
  step: "One step after another",
  before: { lesson: "probability", what: "that chances of steps in a row multiply" },
  make: (r, level): Made | null => {
    const t = r.pick(TILTS), N = r.pick(CROWDS), k = r.pick(BEAMS), start = r.pick(level === 1 ? ([0, 0, 1] as const) : BEAMS), end = r.pick(BEAMS), M = table(t.c), In = M[k][start] ** 2, out = M[k][end] ** 2, passed = N * In, v = passed * out;
    if (In < 0.03 || out < 0.03) return null;
    const row = (name: string) => `${count(N)} atoms in ${S[start]} meet a filter that lets only ${T[k]} pass${name}`;
    if (level === 1) return {
      question: `${row("")}. The chance for that is ${num(In)}. Behind it stands a machine like S, and an atom in ${T[k]} comes out there in ${S[end]} with the chance ${num(out)}. How many atoms end in ${S[end]}?`,
      right: { value: v, why: `${count(N)} × ${num(In)} = ${count(passed)} pass the filter, and ${count(passed)} × ${num(out)} = ${count(v)} of them end in ${S[end]}.` },
      wrong: [
        miss(N * out, "skipped-step", `You began the last step with all ${count(N)} atoms. Only those that passed the filter are still there.`, `${count(N)} × ${num(out)} = ${count(N * out)}`),
        miss(passed, "stopped-early", `Those are the atoms behind the filter. They still have to be sorted by S.`, `${count(N)} × ${num(In)} = ${count(passed)}`),
        end === start ? miss(N, "it-remembers", `They were all in ${S[start]} once. But the filter has asked a new question, and the old answer is gone.`, `All stay in ${S[start]}.`) : miss(0, "it-remembers", `They were never in ${S[end]}, that is true. But behind the filter they no longer know that they were in ${S[start]}.`, `From ${S[start]} no atom gets into ${S[end]}.`),
      ],
      typed: { unit: "atoms", hint: "How many are left behind the filter? Then take the share of those." },
      solution: [`The filter lets ${num(In)} of the atoms through: ${count(N)} × ${num(In)} = ${count(passed)}. They are now in the state ${T[k]}.`, `Of these, ${num(out)} come out in ${S[end]}: ${count(passed)} × ${num(out)} = ${count(v)}.`],
      sense: `The others behind the filter, ${count(passed - v)}, go into the other two beams of S.`,
      proof: () => { const w = tilted(t.c); return N * w[k][start] ** 2 * w[k][end] ** 2; },
    };
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind < 2) return {
        question: `${row(`. T is tilted ${t.at}`)}. Behind it stands a machine like S. How many atoms does it find in ${S[end]}? (From ${S[start]} to ${T[k]} the amplitude is ${num(M[k][start])}, and from ${T[k]} to ${S[end]} it is ${num(M[k][end])}.)`,
        right: { value: v, why: `The chances are ${num(M[k][start])}² = ${num(In)} and ${num(M[k][end])}² = ${num(out)}. So ${count(N)} × ${num(In)} × ${num(out)} = ${count(v)}.`.replace(/(^|\s)(−[\d.]+)²/g, "$1($2)²") },
        wrong: [
          miss(N * Math.abs(M[k][start] * M[k][end]), "amplitude-is-chance", "Those are amplitudes. Square them before you take a share of the atoms.", `${num(Math.abs(M[k][start]))} × ${num(Math.abs(M[k][end]))} = ${num(Math.abs(M[k][start] * M[k][end]))}`),
          miss(N * out, "skipped-step", "You left out the filter. It has taken away a part of the atoms.", `${count(N)} × ${num(out)} = ${count(N * out)}`),
          miss(passed, "stopped-early", "Those are the atoms that pass the filter, in all three states of S together.", `${count(N)} × ${num(In)} = ${count(passed)}`),
          end === start ? miss(N, "it-remembers", "The old answer is gone. The filter has put the atoms into a state of T.", `All stay in ${S[start]}.`) : miss(0, "it-remembers", "Behind the filter the atoms are no longer in their old state.", `From ${S[start]} no atom gets into ${S[end]}.`),
        ],
        typed: { unit: "atoms", hint: "Two steps. Square each amplitude, and take one share after the other." },
        solution: [`Into the filter: the amplitude ${num(M[k][start])} gives the chance ${num(In)}, so ${count(N)} × ${num(In)} = ${count(passed)} atoms pass.`, `They are now in ${T[k]}, all of them, and nothing older counts.`, `Out of it: the amplitude ${num(M[k][end])} gives the chance ${num(out)}, so ${count(passed)} × ${num(out)} = ${count(v)} atoms are found in ${S[end]}.`],
        sense: `At the end ${BEAMS.map((i) => `${percent(M[k][i] ** 2)} are in ${S[i]}`).join(", ")}. These shares would be the same for every start.`,
        proof: () => { const w = tilted(t.c); return N * (w[k][start] * w[k][end]) ** 2; },
      };
      const other = r.pick(BEAMS.filter((i) => i !== start)), In2 = M[k][other] ** 2, first = passed * out, second = N * In2 * out;
      if (In2 < 0.03 || !whole(first) || !whole(passed) || !whole(N * In2)) return null;
      return {
        question: `T is tilted ${t.at}, and only its beam ${T[k]} is open. Behind it stands a machine like S. When you send in ${count(N)} atoms from ${S[start]}, it finds ${count(first)} of them in ${S[end]}. Now you send in ${count(N)} atoms from ${S[other]} instead. From there the chance to get into ${T[k]} is ${num(In2)}, and before it was ${num(In)}. How many does the last machine find in ${S[end]} now?`,
        right: { value: second, why: `Only the first step changes. Now ${count(N * In2)} instead of ${count(passed)} atoms pass, and the same share of them ends in ${S[end]}: ${count(second)}.` },
        wrong: [
          miss(first, "stopped-early", "The share behind the filter is the same. But a different number of atoms gets through it.", `The same ${count(first)}`),
          miss((first * In) / In2, "wrong-place", "You turned the ratio around. The new chance belongs on top.", `${count(first)} × ${num(In)} / ${num(In2)} = ${num((first * In) / In2)}`),
          miss(N * In2, "skipped-step", "Those are the atoms that pass the filter. The last machine still sorts them.", `${count(N)} × ${num(In2)} = ${count(N * In2)}`),
          ...(end === other ? [miss(N, "it-remembers", "The filter has wiped out the old answer.", `All stay in ${S[other]}.`)] : []),
        ],
        typed: { unit: "atoms", hint: "Behind the filter all atoms are alike. So what is different?" },
        solution: [`Behind the filter all atoms are in ${T[k]}, wherever they came from. So the last step gives the same share as before.`, `That share is ${count(first)} / ${count(passed)} = ${num(out)}.`, `Now ${count(N)} × ${num(In2)} = ${count(N * In2)} atoms pass the filter.`, `${count(N * In2)} × ${num(out)} = ${count(second)}.`],
        sense: "The shares at the end cannot tell you where the atoms came from. Only their number differs.",
        proof: () => { const w = tilted(t.c); return N * w[k][other] ** 2 * w[k][end] ** 2; },
      };
    }
    const kind = r.int(0, 1), t2 = r.pick(TILTS.filter((x) => x !== t)), k2 = r.pick(BEAMS), W = table(t2.c);
    if (kind === 0) {
      // Three filters: T, then a second one like S, then T again.
      const mid = out, n1 = passed, n2 = n1 * mid, last = M[k2][end] ** 2, n3 = n2 * last;
      if (last < 0.03 || n3 < 5) return null;
      return {
        question: `${count(N)} atoms in ${S[start]} meet three filters. The first lets only ${T[k]} pass, the second, set like S, only ${S[end]}, and the third, set like T again, only ${T[k2]}. T is tilted ${t.at}. The amplitudes are ${num(M[k][start])} from ${S[start]} to ${T[k]}, then ${num(M[k][end])}, then ${num(M[k2][end])}. How many atoms get through all three, on average?`,
        right: { value: n3, why: `The chances are ${num(In)}, ${num(mid)} and ${num(last)}. ${count(N)} × ${num(In)} × ${num(mid)} × ${num(last)} = ${count(n3)}.` },
        wrong: [
          miss(k2 === k ? n2 : 0, "it-remembers", k2 === k ? `They were in ${T[k]} before, but the filter ${S[end]} has wiped that out. So the third filter holds some of them back.` : `From ${T[k]} no atom would get into ${T[k2]}. But in between they were turned into ${S[end]}, and from there some do.`, k2 === k ? "The third filter lets all pass." : "The third filter lets none pass."),
          ...(k2 === k ? [] : [miss(n2, "stopped-early", "Those are the atoms behind the second filter. The third one takes away some more.", `${count(N)} × ${num(In)} × ${num(mid)} = ${count(n2)}`)]),
          miss(N * Math.abs(M[k][start] * M[k][end] * M[k2][end]), "amplitude-is-chance", "You multiplied amplitudes. Their squares are the chances.", `${num(Math.abs(M[k][start]))} × ${num(Math.abs(M[k][end]))} × ${num(Math.abs(M[k2][end]))} = ${num(Math.abs(M[k][start] * M[k][end] * M[k2][end]))}`),
          miss(N * In * last, "skipped-step", "You left out the filter in the middle.", `${count(N)} × ${num(In)} × ${num(last)} = ${count(N * In * last)}`),
        ],
        typed: { unit: "atoms", hint: "Three steps, three chances. Which state are the atoms in when they come to each filter?" },
        solution: [`First filter: ${num(M[k][start])} squared is ${num(In)}, so ${count(n1)} atoms pass. They are in ${T[k]}.`, `Second filter: ${num(M[k][end])} squared is ${num(mid)}, so ${count(n2)} pass. They are in ${S[end]}, and T is forgotten.`, `Third filter: ${num(M[k2][end])} squared is ${num(last)}, so ${count(n3)} pass, in the state ${T[k2]}.`],
        sense: "Each filter leaves fewer. And without the one in the middle the last would let either all of them pass or none.",
        proof: () => { const w = tilted(t.c); return N * (w[k][start] * w[k][end] * w[k2][end]) ** 2; },
      };
    }
    // Work backward: how many had to be sent in, with a different tilt for a change.
    const pass = W[k2][start] ** 2, share = W[k2][end] ** 2, got = r.pick([20, 25, 40, 50, 80, 100, 120, 150, 200]), needed = got / (pass * share);
    if (pass < 0.03 || share < 0.03 || needed > 40000) return null;
    return {
      question: `An experiment needs ${got} atoms that came from ${S[start]}, passed the filter ${T[k2]} and were then found in ${S[end]}. T is tilted ${t2.at}. The amplitudes are ${num(W[k2][start])} into the filter and ${num(W[k2][end])} from there to ${S[end]}. How many atoms must be sent in, on average?`,
      right: { value: needed, why: `Of the atoms sent in, ${num(pass)} × ${num(share)} = ${num(pass * share)} arrive. So ${got} / ${num(pass * share)} = ${count(needed)} are needed.` },
      wrong: [
        miss(got / Math.abs(W[k2][start] * W[k2][end]), "amplitude-is-chance", "You divided by amplitudes. Square them first.", `${got} / ${num(Math.abs(W[k2][start] * W[k2][end]))} = ${num(got / Math.abs(W[k2][start] * W[k2][end]))}`),
        miss(got / share, "skipped-step", "That is how many must leave the filter. More than that have to enter it.", `${got} / ${num(share)} = ${num(got / share)}`),
        miss(got / pass, "skipped-step", `Of the atoms behind the filter only a part is found in ${S[end]}. That step is missing.`, `${got} / ${num(pass)} = ${num(got / pass)}`),
      ],
      typed: { unit: "atoms", hint: "Which share of the atoms gets all the way through? Then turn it around." },
      solution: [`Into the filter: ${num(W[k2][start])} squared is ${num(pass)}.`, `From there to ${S[end]}: ${num(W[k2][end])} squared is ${num(share)}.`, `Both must happen: ${num(pass)} × ${num(share)} = ${num(pass * share)} of all atoms.`, `So ${got} is this share of ${got} / ${num(pass * share)} = ${count(needed)} atoms.`],
      sense: `Forward again: ${count(needed)} × ${num(pass)} = ${count(needed * pass)} pass the filter, and ${num(share)} of them are ${count(needed * pass * share)}.`,
      proof: () => { const w = tilted(t2.c); return solve((n) => n * w[k2][start] ** 2 * w[k2][end] ** 2 - got, 0, 1e6); },
    };
  },
};

/** What comes out behind T, for atoms from one beam of S: amplitudes for the three beams of S, if only some beams of T are open. Followed through in tiny tilts, there and back. */
const throughT = (c: number, start: Beam, open: readonly Beam[]) => {
  const there = tilted(c), back = inTinyTilts(-Math.acos(c)), inside = BEAMS.map((k) => (open.includes(k) ? there[k][start] : 0));
  return BEAMS.map((end) => BEAMS.reduce((sum: number, k) => sum + back[end][k] * inside[k], 0));
};
const recorded = (c: number, start: Beam, open: readonly Beam[], end: Beam) => open.reduce((sum: number, k) => sum + throughT(c, start, [k])[end] ** 2, 0);
const SPIES = ["A flash of light at each beam shows which one the atom took", "A thin gas fills the machine, and each atom hits one of its atoms on the way, which gives the beam away", "A small detector at each beam notes which one the atom took, and nobody reads it"] as const;

const openOrRecorded: Idea = {
  id: "open-or-recorded", name: "Open beams, with or without a record",
  spot: "A tilted machine T has several open beams, and they are joined again. You are told whether anything records the beam, or you have to ask yourself.",
  teach: [
    "Imagine a letter that can reach you by three roads. If the post office stamps the road on the envelope, there are three kinds of letters, and you count each kind by itself. If there is no stamp, there is only one kind, and all the roads have worked together on it.",
    "Atoms are like that. A record makes three different ends. For different ends square each amplitude and add the chances. Without a record there is one end with three ways. Add the amplitudes with their signs, and square the sum.",
    "Numbers: T stands at 90°, and the atoms start in +S. To end in 0S they have the amplitude 0.354 by the upper beam, 0 by the middle one and −0.354 by the lowest. With a record: 0.125 + 0 + 0.125 = 0.25. Without: 0.354 + 0 − 0.354 = 0. Not one arrives.",
    "And the stamp need not be read. It is enough that it is on the envelope.",
  ],
  see: {
    demo: { plot: "threebeams" },
    guess: "Leave the upper beam open, shut the others, and count the middle ones at the end (2). At 90° 12.5% arrive. Now open the lowest beam as well. By itself it would bring 12.5% too. What will you read, with a record and without?",
    saw: "Without a record 0.0%, with a record 25.0%. Opening a second door has emptied the counter. Now open all three and count the upper ones (1): 100.0% without a record, whatever the tilt, and 37.5% at 90° with one.",
  },
  plan: [
    "List the open beams. For each one multiply: amplitude in, times amplitude out.",
    "Could anything in the world tell afterwards which beam it was?",
    "No: add the products with their signs, then square the sum.",
    "Yes: square each product, then add.",
    "If all beams are open and nothing is recorded, T might as well not be there.",
  ],
  say: {
    ask: "How can atoms stop arriving because I open one more beam?",
    points: ["With both beams open there are two ways to the same end", "Nothing tells them apart, so their amplitudes add", "One of them has a minus sign", "Together they give zero, though each alone would bring atoms"],
    model: "With one beam open there is one way, and its square is some chance. With two open there are two ways to the same end, and nothing in the world tells which one it was. Then the amplitudes add before squaring. If they are equally long and have opposite signs, the sum is zero. So it is not that the second beam blocks anything. Its amplitude points the other way and takes away what the first one brings.",
  },
  step: "Three ways to 0S, and they cancel",
  before: { lesson: "quantum-behavior", what: "the two holes, and how a lamp wipes out the stripes" },
  make: (r, level): Made | null => {
    const t = r.pick(TILTS.slice(0, level === 1 ? 5 : 8)), M = table(t.c), start = r.pick(level === 1 ? ([0, 0, 1] as const) : BEAMS), end = r.pick(BEAMS), N = r.pick([2000, 4000, 5000, 8000, 10000]), record = r.chance(0.45), spy = r.pick(SPIES);
    const way = (k: Beam) => M[k][start] * M[k][end];
    if (level === 1) {
      const open = r.pick([[0, 1], [0, 2], [1, 2], [0, 1, 2]] as const), ways = open.map(way), sum = zero(ways.reduce((a, b) => a + b, 0)), parts = ways.reduce((a, b) => a + b * b, 0), v = record ? parts : sum * sum, other = record ? sum * sum : parts, big = ways.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0);
      if (ways.some((w) => Math.abs(w) < 0.03) || v * N < 1) return null;
      return {
        question: `Atoms in ${S[start]} fly through a tilted machine T. ${open.length === 3 ? "All its beams are open" : `Only its ${listed(open.map((k) => PLACE[k]))} beams are open`}, and they are joined again. ${record ? `${spy}.` : "Nothing records which beam an atom took."} By way of the ${listed(open.map((k) => PLACE[k]))} beams the amplitudes to end in ${S[end]} are ${listed(ways.map(amp))}. How many of ${num(N)} atoms end in ${S[end]}?`,
        right: { value: N * v, why: record ? `There is a record, so each way is an end of its own: ${squared(ways)} = ${num(v)}. Of ${num(N)} atoms that is ${count(N * v)}.` : `Nothing tells the ways apart, so add first: ${summed(ways)} = ${amp(sum)}. The square is ${num(v)}, which makes ${count(N * v)} atoms.` },
        wrong: [
          miss(N * other, record ? "overlooked-record" : "add-chances", record ? "You added the amplitudes. But the record makes the ways different ends, even if nobody reads it." : "You squared each way and then added. That is right only if something records the beam.", record ? `(${summed(ways)})² = ${num(sum * sum)}` : `${squared(ways)} = ${num(parts)}`),
          miss(N * big * big, "one-way-only", "That is the largest of the ways alone. The others are open too.", `${squared([big])} = ${num(big * big)}`),
          miss(N * Math.abs(record ? Math.sqrt(parts) : sum), "amplitude-is-chance", "The last square is missing. Atoms are counted by chances.", `${amp(Math.abs(record ? Math.sqrt(parts) : sum))} × ${num(N)} = ${count(N * Math.abs(record ? Math.sqrt(parts) : sum))}`),
          ...(!record && ways.some((w) => w < 0) ? [miss(N * ways.reduce((a, b) => a + Math.abs(b), 0) ** 2, "lost-sign", "You dropped the minus sign. It makes one way take away from the other.", `(${ways.map((w) => amp(Math.abs(w))).join(" + ")})² = ${num(ways.reduce((a, b) => a + Math.abs(b), 0) ** 2)}`)] : []),
        ],
        typed: { unit: "atoms", hint: "Can anything tell afterwards which beam it was? That decides whether you add first or square first." },
        solution: record ? ["Something holds the answer to which beam it was. So the ways lead to different ends.", `Square each: ${squared(ways)} = ${num(v)}.`, `${num(v)} × ${num(N)} = ${count(N * v)} atoms.`] : ["Nothing holds the answer to which beam it was. So it is one end with several ways.", `Add the amplitudes: ${summed(ways)} = ${amp(sum)}.`, `Square: ${num(v)}, and × ${num(N)} that is ${count(N * v)} atoms.`],
        sense: record ? `Without the record it would be ${count(N * other)}.` : `With a record it would be ${count(N * other)}.`,
        proof: () => N * (record ? recorded(t.c, start, open, end) : throughT(t.c, start, open)[end] ** 2),
      };
    }
    if (level === 2) {
      const open = r.pick([[0, 1], [0, 2], [1, 2], [0, 1, 2], [0, 1, 2]] as const), ways = open.map(way), sum = zero(ways.reduce((a, b) => a + b, 0)), parts = ways.reduce((a, b) => a + b * b, 0), v = record ? parts : sum * sum, all = open.length === 3;
      if (!record && all && (end !== start || r.chance(0.7))) return null;
      if (v < 0.01 || ways.filter((w) => Math.abs(w) > 0.01).length < 2) return null;
      const lines = open.map((k, i) => `${T[k]}: ${num(M[k][start])} × ${inBrackets(M[k][end])} = ${amp(ways[i])}`);
      return {
        question: `T is tilted ${t.at}. ${all ? "All its beams are open" : `Its ${PLACE[([0, 1, 2] as const).find((k) => !(open as readonly Beam[]).includes(k))!]} beam is shut, and the other two are open`}. ${record ? `${spy}.` : "The beams are joined again without a trace."} Atoms come in from ${S[start]}. The amplitudes from there to ${listed(open.map((k) => T[k]))} are ${listed(open.map((k) => num(M[k][start])))}, and from there on to ${S[end]} they are ${listed(open.map((k) => num(M[k][end])))}. What percent of the atoms end in ${S[end]}?`,
        right: { value: 100 * v, why: `${lines.join(", ")}. ${record ? `With a record square each and add: ${num(v)}.` : `Without a record add, ${amp(sum)}, then square: ${num(v)}.`}` },
        wrong: [
          miss(100 * (record ? sum * sum : parts), record ? "overlooked-record" : "add-chances", record ? "You added first and then squared. But each atom has left a mark that tells its beam." : "You squared each way by itself. But nothing tells the ways apart.", record ? `(${summed(ways)})² = ${num(sum * sum)}` : `${squared(ways)} = ${num(parts)}`),
          miss(100 * Math.max(...ways.map((w) => w * w)), "one-way-only", "That is one of the ways. All open beams count.", `${num(Math.max(...ways.map((w) => w * w)))}`),
          miss(100 * ways.reduce((a, b) => a + Math.abs(b), 0) ** 2, "lost-sign", "You lost a minus sign. The signs decide whether the ways help each other or cancel.", `(${ways.map((w) => amp(Math.abs(w))).join(" + ")})²`),
          miss(100 * Math.abs(record ? Math.sqrt(v) : sum), "amplitude-is-chance", "The last square is missing.", `${amp(Math.abs(record ? Math.sqrt(v) : sum))}`),
        ].filter((w) => w.value <= 100.01),
        typed: { unit: "%", hint: "One line for each open beam: in times out. Then decide: add first, or square first?" },
        solution: [`One line for each open beam: ${lines.join("; ")}.`, record ? "Something records the beam. So these are different ends, and each way is squared by itself." : "Nothing records the beam. So these are ways to one end, and the amplitudes add.", record ? `${squared(ways)} = ${num(v)}, or ${percent(v)}.` : `${summed(ways)} = ${amp(sum)}, and squared that is ${num(v)}, or ${percent(v)}.`],
        sense: !record && all ? "All beams open and no record: T has asked nothing, so all atoms are still where they were." : record ? `Without the record it would be ${percent(sum * sum)}.` : `With a record it would be ${percent(parts)}.`,
        proof: () => 100 * (record ? recorded(t.c, start, open, end) : throughT(t.c, start, open)[end] ** 2),
      };
    }
    const kind = r.int(0, 2), ways = BEAMS.map(way), parts = ways.reduce((a, b) => a + b * b, 0), clean = start === end ? 1 : 0;
    if (kind === 0) {
      const share = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), v = (share / 100) * parts + (1 - share / 100) * clean;
      if (v < 0.01) return null;
      return {
        question: `All beams of T are open and joined again. T is tilted ${t.at}. A weak lamp shines on them: ${share}% of the atoms scatter a photon that shows the beam, the others pass unseen. From ${S[start]} to ${S[end]} the amplitudes by the three beams are ${listed(ways.map(amp))}. What percent of the atoms from ${S[start]} are found in ${S[end]}?`,
        right: { value: 100 * v, why: `Seen: ${squared(ways)} = ${num(parts)}. Unseen: ${clean === 1 ? "the ways add to 1, all of them" : "the ways add to 0, none of them"}. ${share}% of the first and ${100 - share}% of the second make ${percent(v)}.` },
        wrong: [
          miss(100 * parts, "one-way-only", `That is right for the atoms that were seen. ${100 - share}% of them left no mark.`, `${squared(ways)} = ${num(parts)}`),
          miss(100 * clean, "overlooked-record", `That is right for the atoms that passed unseen. ${share}% of them have left a mark.`, `(${summed(ways)})² = ${clean}`),
          miss((share / 100) * parts * 100, "one-way-only", "You left out the atoms that were not seen.", `${num(share / 100)} × ${num(parts)} = ${num((share / 100) * parts)}`),
          miss(100 * ((1 - share / 100) * parts + (share / 100) * clean), "wrong-place", "The two groups changed places. Those that are seen have the record.", `${num(1 - share / 100)} × ${num(parts)}${clean ? ` + ${num(share / 100)}` : ""}`),
        ],
        typed: { unit: "%", hint: "Two groups of atoms. Which rule holds for each? Then take the shares." },
        solution: [`Sort the atoms into two groups. ${share}% have left a mark, ${100 - share}% have not.`, `With a mark the ways are different ends: ${squared(ways)} = ${num(parts)}.`, `Without a mark add first: ${summed(ways)} = ${clean}, and squared that is ${clean}.`, `Together ${num(share / 100)} × ${num(parts)} + ${num(1 - share / 100)} × ${clean} = ${num(v)}, or ${percent(v)}.`],
        sense: "The weaker the lamp, the more of the old state survives. But the atoms that were seen have lost it, all the same.",
        proof: () => share * recorded(t.c, start, BEAMS, end) + (100 - share) * throughT(t.c, start, BEAMS)[end] ** 2,
      };
    }
    if (kind === 1) {
      const spied = r.pick(BEAMS), rest = BEAMS.filter((k) => k !== spied), together = zero(rest.reduce((a: number, k) => a + ways[k], 0)), v = ways[spied] ** 2 + together * together;
      if (Math.abs(ways[spied]) < 0.05 || v < 0.01) return null;
      return {
        question: `All beams of T are open and joined again. T is tilted ${t.at}. A detector watches only the ${PLACE[spied]} beam and clicks if an atom passes there. From ${S[start]} to ${S[end]} the amplitudes by the upper, middle and lowest beam are ${listed(ways.map(amp))}. What percent of the atoms from ${S[start]} are found in ${S[end]}, with or without a click?`,
        right: { value: 100 * v, why: `A click means the ${PLACE[spied]} beam: ${squared([ways[spied]])} = ${num(ways[spied] ** 2)}. No click means one of the other two, and nothing tells which: (${summed(rest.map((k) => ways[k]))})² = ${num(together * together)}. Together ${num(v)}.` },
        wrong: [
          miss(100 * parts, "add-chances", "You squared all three ways by themselves. But without a click nothing tells the other two apart.", `${squared(ways)} = ${num(parts)}`),
          miss(100 * clean, "overlooked-record", "You added all three. But a click, or no click, tells the watched beam from the others.", `(${summed(ways)})² = ${clean}`),
          miss(100 * together * together, "one-way-only", "You left out the atoms that made the detector click. They arrive as well.", `(${summed(rest.map((k) => ways[k]))})² = ${num(together * together)}`),
        ],
        typed: { unit: "%", hint: "How many different ends are there: with a click, and without? Which ways lead to each?" },
        solution: ["There are two different ends: the detector has clicked, or it has not. Both are records.", `Click: only one way, ${amp(ways[spied])}, squared ${num(ways[spied] ** 2)}.`, `No click: two ways, and nothing tells them apart. Add first: ${summed(rest.map((k) => ways[k]))} = ${amp(together)}, squared ${num(together * together)}.`, `Different ends, so add the chances: ${num(v)}, or ${percent(v)}.`],
        sense: "A detector that stays silent says something too: the atom was not there. For the others that is not enough to tell them apart.",
        proof: () => 100 * (throughT(t.c, start, [spied])[end] ** 2 + throughT(t.c, start, rest)[end] ** 2),
      };
    }
    if (end !== start) return null;
    const lost = N * (1 - parts);
    return {
      question: `${num(N)} atoms in ${S[start]} pass a T with all beams open, tilted ${t.at}. The beams are joined again without a trace, and a last machine finds all atoms in ${S[start]}. Now somebody switches on a detector that notes the beam of each atom. From ${S[start]} to the three beams of T the chances are ${listed(BEAMS.map((k) => num(M[k][start] ** 2)))}, and the way back has the same chances. How many atoms fewer does the last machine find in ${S[start]}?`,
      right: { value: lost, why: `With the record the chances add: ${BEAMS.map((k) => `${num(M[k][start] ** 2)}²`).join(" + ")} = ${num(parts)}. So ${count(N * parts)} are found and ${count(lost)} are missing.` },
      wrong: [
        miss(N * parts, "stopped-early", "That is how many are still found there. The question asks how many are missing.", `${num(parts)} × ${num(N)} = ${count(N * parts)}`),
        miss(0, "overlooked-record", "A detector need not push the atoms. It is enough that it holds the answer.", "All beams are open, so nothing changes."),
        miss(N * (1 - M[start][start] ** 4), "one-way-only", `You followed only one beam of T. The other two lead back to ${S[start]} as well.`, `${num(M[start][start] ** 2)}² = ${num(M[start][start] ** 4)}`),
      ],
      typed: { unit: "atoms", hint: "With a record multiply chance in and chance out for each beam, then add. How many are missing from the full number?" },
      solution: ["With the detector the three beams are three different ends. So work with chances.", `By each beam: there and back, ${BEAMS.map((k) => `${num(M[k][start] ** 2)} × ${num(M[k][start] ** 2)} = ${num(M[k][start] ** 4)}`).join("; ")}.`, `Together ${num(parts)}. So ${count(N * parts)} atoms are found in ${S[start]}.`, `${num(N)} − ${count(N * parts)} = ${count(lost)} are missing. They have turned up in the other two beams.`],
      sense: "No atom was blocked and none was pushed. Only the answer was written down.",
      proof: () => N * (1 - recorded(t.c, start, BEAMS, start)),
    };
  },
};

const stateOrBag: Idea = {
  id: "state-or-bag", name: "One state, or a bag of states?",
  spot: "Somebody says that an atom is \"really\" in one of the states of S. Or two beams have the same chances for S, and you are to tell them apart.",
  teach: [
    "Take a gray wall and a wall with tiny black and white tiles. From far away they look alike. Go near, and they are different things. There are two kinds of \"a quarter up, half in the middle, a quarter down\" as well.",
    "The bag: a quarter of the atoms are in +S, half in 0S and a quarter in −S, and you do not know which is which. The single state: every atom is in +T, tilted by 90°. If you put either of them into S, you count the same: 25, 50 and 25 percent. S cannot tell them apart.",
    "But T can. From the beam in +T all atoms come out in +T, for that is what they are. From the bag you must work out each kind by itself: a quarter of the +S atoms go to +T, half of the 0S atoms do, a quarter of the −S atoms do. That is ¼ × ¼ + ½ × ½ + ¼ × ¼ = ⅜. So 37.5% against 100%.",
    "What is lost in the bag are the signs, the way in which the three amplitudes belong together. To see them you must ask a question for which the ways add.",
  ],
  see: {
    demo: { plot: "threebeams" },
    guess: "Open all three beams of T and count the upper ones at the end (1). Look at 90°. One curve belongs to atoms that are still in one state, the other to a bag of atoms in +T, 0T and −T. Which is which?",
    saw: "Without a record it is 100.0%: the atoms are still in one state, +S. With a record the atoms behind T are a bag, each in one of the T states, and only 37.5% are found in +S. Between 0° and 180° the bag never gives 100%.",
  },
  plan: [
    "Is every atom prepared in the same way? Then it is one state, with an amplitude for each beam.",
    "Are there several kinds of atoms, or was the beam recorded? Then it is a bag.",
    "Bag: work out the chance for each kind, take its share, and add.",
    "One state: add amplitudes first. Asked in its own machine, it gives one certain answer.",
  ],
  say: {
    ask: "An atom in +T gives up, middle or down in S. So was it not already one of the three before, only we did not know which?",
    points: ["If each atom were one of the three, the beam would be a bag", "A bag gives other counts in T than the state +T does", "Atoms in +T are all found in +T, a bag gives only 37.5% at 90°", "So the atom has an amplitude for each and is none of them"],
    model: "Then the beam would be a bag of three kinds of atoms. I can work out what a bag does in the machine T: at 90° only 37.5% would come out in +T. But if I test atoms that came out of +T, all of them come out in +T again. So the beam is not such a bag. Each atom has an amplitude for every one of the three, and it is only the machine S that makes one of them real.",
  },
  step: "Another set, just as good",
  make: (r, level): Made | null => {
    const t = r.pick(TILTS.slice(0, level === 1 ? 2 : 8)), M = table(t.c), N = r.pick([800, 1000, 1600, 2000, 4000, 10000]), end = r.pick(BEAMS), P = BEAMS.map((i) => M[end][i] ** 2), others = BEAMS.map((i) => `${num(P[i])} from ${S[i]}`);
    if (level === 1) {
      const bag = r.pick([[0.5, 0, 0.5], [0.5, 0.5, 0], [0, 0.5, 0.5], [0.25, 0.5, 0.25], [0.2, 0.2, 0.6], [0.6, 0.4, 0], [0.4, 0.2, 0.4], [0.1, 0.8, 0.1], [0.3, 0.3, 0.4], [0.25, 0.25, 0.5]] as const), v = N * BEAMS.reduce((sum: number, i) => sum + bag[i] * P[i], 0), kinds = BEAMS.filter((i) => bag[i] > 0), top = Math.max(...kinds.map((i) => P[i]));
      if (v < 1) return null;
      return {
        question: `Somebody mixes atoms, as marbles in a bag: ${listed(kinds.map((i) => `${percent(bag[i])} in ${S[i]}`))}. ${num(N)} of them fly into a sorter T, tilted ${t.at.split(", with")[0]}. The chance for ${T[end]} is ${listed(others)}. How many come out in ${T[end]}, on average?`,
        right: { value: v, why: `Each kind for itself: ${kinds.map((i) => `${num(bag[i])} × ${num(P[i])}`).join(" + ")} = ${num(v / N)}, and of ${num(N)} atoms that is ${count(v)}.` },
        wrong: [
          miss((N * P.reduce((a, b) => a + b, 0)) / 3, "equal-shares", "You took the three kinds as equally many. The bag has its own shares.", `${num(N)} / 3 = ${num(N / 3)}`),
          miss(N * kinds.reduce((sum: number, i) => sum + Math.sqrt(bag[i]) * M[end][i], 0) ** 2, "same-shares", "You added amplitudes, as for one state. But these are different atoms, each in a state of its own, and different atoms do not interfere.", `(${summed(kinds.map((i) => Math.sqrt(bag[i]) * M[end][i]))})²`),
          miss(N * top, "one-way-only", "That is right for one kind of atoms. The others are in the bag too.", `${num(top)} × ${num(N)} = ${count(N * top)}`),
          miss(N * bag[end], "stopped-early", `Those are the atoms that are in ${S[end]} now. T asks another question and sorts all of them anew.`, `${percent(bag[end])} of ${num(N)} = ${count(N * bag[end])}`),
        ],
        typed: { unit: "atoms", hint: "Different atoms, so work out each kind by itself. Then add the numbers." },
        solution: ["In a bag every atom is in one state, and they do not interfere with each other. So count each kind by itself.", `${kinds.map((i) => `${S[i]}: ${count(N * bag[i])} atoms × ${num(P[i])} = ${count(N * bag[i] * P[i])}`).join("; ")}.`, `Together ${kinds.map((i) => count(N * bag[i] * P[i])).join(" + ")} = ${num(v)}.`],
        sense: "It is an average of the three chances, so it lies between the smallest and the largest of them.",
        proof: () => { const w = tilted(t.c); let sum = 0; for (const i of BEAMS) sum += N * bag[i] * w[end][i] ** 2; return sum; },
      };
    }
    const mixed = P.reduce((a, p) => a + p * p, 0);
    if (level === 2) {
      const which = r.int(0, 1), other = r.pick(BEAMS.filter((i) => i !== end)), Q = BEAMS.map((i) => M[other][i] ** 2), cross = BEAMS.reduce((a: number, i) => a + P[i] * Q[i], 0);
      if (which === 0) return {
        question: `T is tilted ${t.at}. Atoms in ${T[end]} give in S the shares ${listed(BEAMS.map((i) => `${percent(P[i])} in ${S[i]}`))}. Now somebody mixes atoms from S in just these shares. ${num(N)} atoms of this mixture fly into T. How many come out in ${T[end]}?`,
        right: { value: N * mixed, why: `Each kind for itself: ${P.map((p) => `${num(p)}²`).join(" + ")} = ${num(mixed)}. That is ${count(N * mixed)} of ${num(N)}, and not all of them.` },
        wrong: [
          miss(N, "same-shares", `All of them would come out in ${T[end]} only if every atom were in that state. The mixture has the same shares for S, but it is another thing.`, `(${summed(P)})² = 1`),
          miss(N * Math.max(...P), "one-way-only", "That is what one kind of atoms gives. All three are in the mixture.", `${num(Math.max(...P))} × ${num(N)} = ${count(N * Math.max(...P))}`),
          miss(N / 3, "equal-shares", "The three beams of T do not get equal shares.", `${num(N)} / 3 = ${num(N / 3)}`),
        ],
        typed: { unit: "atoms", hint: `The chance from each S state to ${T[end]} is the same as from ${T[end]} to it. Take each kind by itself.` },
        solution: [`The chance is the same there and back. So from ${listed(S)} to ${T[end]} it is ${listed(P.map((p) => num(p)))}.`, `Take each kind with its share: ${P.map((p) => `${num(p)} × ${num(p)}`).join(" + ")} = ${num(mixed)}.`, `Of ${num(N)} atoms that is ${count(N * mixed)}.`],
        sense: `Atoms that really are in ${T[end]} would all come out there. So T tells the state from the mixture, though S cannot.`,
        proof: () => N * recorded(t.c, end, BEAMS, end),
      };
      if (cross < 0.01) return null;
      return {
        question: `T is tilted ${t.at}. A beam gives in S the shares ${listed(BEAMS.map((i) => `${percent(P[i])} in ${S[i]}`))}. Either all its atoms are in ${T[end]}, or it is a mixture of atoms in the three S states. ${num(N)} of the atoms are sent into T. For the mixture, how many would come out in ${T[other]}? (From ${listed(S)} the chances for ${T[other]} are ${listed(Q.map((q) => num(q)))}.)`,
        right: { value: N * cross, why: `Each kind for itself: ${BEAMS.map((i) => `${num(P[i])} × ${num(Q[i])}`).join(" + ")} = ${num(cross)}. That is ${count(N * cross)} atoms. From atoms in ${T[end]} there would be none.` },
        wrong: [
          miss(0, "same-shares", `That is right if all atoms are in ${T[end]}, since the T states exclude each other. A mixture of S states gives some.`, `${T[end]} is never found in ${T[other]}.`),
          miss(N * mixed, "wrong-place", `That is the number for ${T[end]}. The question asks for ${T[other]}.`, `${P.map((p) => `${num(p)}²`).join(" + ")} = ${num(mixed)}`),
          miss(N / 3, "equal-shares", "A mixture need not give equal shares. Take each kind with its share.", `${num(N)} / 3 = ${num(N / 3)}`),
        ],
        typed: { unit: "atoms", hint: "In a mixture take each kind of atoms with its share, and add chances." },
        solution: ["In the mixture each atom is in one of the S states. So take each kind by itself.", `${BEAMS.map((i) => `${S[i]}: ${num(P[i])} × ${num(Q[i])} = ${num(P[i] * Q[i])}`).join("; ")}.`, `Together ${num(cross)}, and of ${num(N)} atoms that is ${count(N * cross)}.`],
        sense: `So one atom in ${T[other]} is enough to know: these were not all in ${T[end]}.`,
        proof: () => N * recorded(t.c, end, BEAMS, other),
      };
    }
    const share = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), found = (share / 100) * 1 + (1 - share / 100) * mixed, who = r.pick(PEOPLE);
    if (r.chance(0.5)) return {
      question: `${who} has a beam of atoms that should all be in ${T[end]}, with T tilted ${t.at}. On the way some of them were disturbed. The disturbed ones are now a mixture of S states, with the shares ${listed(P.map((p) => percent(p)))}. A test with T finds ${num(100 * found, 4)}% of all atoms in ${T[end]}. What percent of the atoms are undisturbed?`,
      right: { value: share, why: `A mixture gives only ${percent(mixed)} in ${T[end]}. If the share f is undisturbed, f + (1 − f) × ${num(mixed)} = ${num(found, 4)}, and f = ${num(share / 100)}.` },
      wrong: [
        miss(100 * found, "stopped-early", `Some of the disturbed atoms are found in ${T[end]} too, by chance. They must be taken away.`, `Found in ${T[end]}: ${num(100 * found, 4)}%`),
        miss(100 * (found - mixed), "stopped-early", `You took away what a full mixture would give. But only a part of the atoms is disturbed, so divide by 1 − ${num(mixed)}.`, `${num(found, 4)} − ${num(mixed)} = ${num(found - mixed)}`),
        miss(100 - share, "stopped-early", "That is the share of the disturbed ones. The question asks for the others.", `1 − ${num(share / 100)} = ${num(1 - share / 100)}`),
      ],
      typed: { unit: "%", hint: `How many percent of a full mixture would be found in ${T[end]}? And how many of the good atoms?` },
      solution: [`The good atoms are all found in ${T[end]}.`, `Of a mixture with these shares it is ${P.map((p) => `${num(p)}²`).join(" + ")} = ${num(mixed)}.`, `Let f be the share of good atoms: f + (1 − f) × ${num(mixed)} = ${num(found, 4)}.`, `So f × (1 − ${num(mixed)}) = ${num(found, 4)} − ${num(mixed)}, and f = ${num(found - mixed)} / ${num(1 - mixed)} = ${num(share / 100)}. That is ${share}%.`],
      sense: "This is how one tests in the laboratory how clean a state is: ask it its own question and count the wrong answers.",
      proof: () => solve((f) => f + (100 - f) * recorded(t.c, end, BEAMS, end) - 100 * found, 0, 100),
    };
    // A filter in front of the bag: open beams of T with a record, then T again.
    const v = found;
    return {
      question: `Atoms in ${T[end]} fly through a machine S with all beams open, and the beams are joined again. T is tilted ${t.at}. In ${100 - share}% of the cases an atom of gas is hit and shows which beam of S it was. Then the atoms go into T once more. In S the shares are ${listed(P.map((p) => percent(p)))}. What percent of the atoms are found in ${T[end]} at the end?`,
      right: { value: 100 * v, why: `Without a hit they are still in ${T[end]}, all of them. With a hit they are a mixture, and it is ${P.map((p) => `${num(p)}²`).join(" + ")} = ${num(mixed)}. Together ${num(share / 100)} + ${num(1 - share / 100)} × ${num(mixed)} = ${num(v)}.` },
      wrong: [
        miss(100 * mixed, "every-machine-changes", `That is right for the atoms that were hit. ${share}% passed without a trace, and nothing has happened to them.`, `${P.map((p) => `${num(p)}²`).join(" + ")} = ${num(mixed)}`),
        miss(100, "overlooked-record", `That is right for the atoms that left no trace. ${100 - share}% have left one.`, "All beams are open, so nothing changes."),
        miss(share, "one-way-only", `Of the atoms that were hit some are found in ${T[end]} as well.`, `Only the ${share}% that were not hit`),
      ],
      typed: { unit: "%", hint: "Two groups. Those without a trace are still in one state, those with a trace are a mixture." },
      solution: [`${share}% leave no trace. For them S has asked nothing, and all are still in ${T[end]}.`, `${100 - share}% leave a trace. They are now a mixture of S states with the shares ${listed(P.map((p) => num(p)))}.`, `Of a mixture ${P.map((p) => `${num(p)}²`).join(" + ")} = ${num(mixed)} is found in ${T[end]}.`, `Together ${num(share / 100)} + ${num(1 - share / 100)} × ${num(mixed)} = ${num(v)}, or ${percent(v)}.`],
      sense: "Leave the gas out, and it is 100%. That is why such machines need a very good vacuum.",
      proof: () => share + (100 - share) * recorded(t.c, end, BEAMS, end),
    };
  },
};

/** An amplitude with a part across and a part up. Most here lie along one of the two. */
interface Arrow { x: number; y: number }
const real = (x: number): Arrow => ({ x, y: 0 }), up = (y: number): Arrow => ({ x: 0, y });
const times = (a: Arrow, b: Arrow): Arrow => ({ x: a.x * b.x - a.y * b.y, y: a.x * b.y + a.y * b.x });
const star = (a: Arrow): Arrow => ({ x: a.x, y: -a.y });
const together = (all: readonly Arrow[]): Arrow => all.reduce((a, b) => ({ x: a.x + b.x, y: a.y + b.y }), real(0));
const size2 = (a: Arrow) => a.x * a.x + a.y * a.y;
/** "0.6", "0.8 i", "0.3 + 0.4 i". */
const show = (a: Arrow): string => (Math.abs(a.y) < 1e-9 ? num(a.x) : Math.abs(a.x) < 1e-9 ? `${num(a.y)} i` : `${num(a.x)} ${plus(a.y)} i`);
const held = (a: Arrow) => (a.x < 0 || a.y !== 0 ? `(${show(a)})` : show(a));
/** Three numbers whose squares add up to 1. */
const UNITS = [[0.6, 0.8, 0], [0.8, 0, 0.6], [0, 0.6, 0.8], [0.6, 0, 0.8], [0.8, 0.6, 0], [0.48, 0.6, 0.64], [0.64, 0.6, 0.48], [0.48, 0.64, 0.6], [0.36, 0.48, 0.8], [0.8, 0.36, 0.48], [0.28, 0.96, 0], [0.5, 0.707, 0.5]] as const;
/** The chance to find φ in χ from lengths only: how long are the sums φ + χ, φ − χ, φ + iχ and φ − iχ? No product, no star. */
const byLengths = (phi: readonly Arrow[], chi: readonly Arrow[]) => {
  const long = (k: Arrow) => phi.reduce((sum, a, n) => sum + size2(together([a, times(k, chi[n])])), 0);
  return ((long(real(1)) - long(real(-1))) / 4) ** 2 + ((long(up(1)) - long(up(-1))) / 4) ** 2;
};

const throughBase: Idea = {
  id: "through-base-states", name: "Go through all base states",
  spot: "The amplitudes of a state for +S, 0S and −S are given, and you want its amplitude or its chance for another state, or for the beams of another machine.",
  teach: [
    "You want to fly from a small town to another, and there is no direct flight. But there are three big airports, and every route goes through one of them. To know all about the trip you need only two short lists: how you get from your town to each airport, and how from each airport to the goal. Multiply along each route, and put the routes together.",
    "The base states are such airports. Each state φ has a list: its amplitudes for +S, 0S and −S. Each goal χ has one too. ⟨χ | φ⟩ is the sum of three products. Take φ with 0.6, 0.8, 0 and a goal with 0.8, 0.6, 0. The sum is 0.48 + 0.48 + 0 = 0.96, and the chance is 0.92. The two states are nearly the same.",
    "Turn one sign around, 0.8, −0.6, 0, and you get 0.48 − 0.48 = 0. These two exclude each other.",
    "Look at how the list of the goal is given. ⟨χ | i⟩ is the way from the airport to χ, so use it as it is. But the amplitudes of χ itself are ⟨i | χ⟩, the way from χ to the airport. You fly the other way, so put a star on each first: i becomes −i. Try it on φ itself with 0.6 and 0.8 i. With the star it is found in φ with 0.36 + 0.64 = 1, and without it that would fail.",
  ],
  see: {
    demo: { plot: "arrows" },
    guess: "The graph adds two arrows, each 1 long, and squares the sum, for every angle between them. A minus sign is a turn by 180°, and an i is a turn by 90°. What will the chance be when one of the two carries a minus, and what when it carries an i? Compare with the straight line, where each is squared by itself.",
    saw: "At 0° the chance is 4 and at 180° it is 0. At 90° it is 2, just where the curve crosses the line. So two ways with an i between them neither help nor hinder each other. That is why the arrow 0.3 + 0.4 i has the square 0.3² + 0.4² = 0.25, while 0.3 + 0.4 without the i has the square 0.7² = 0.49.",
  },
  plan: [
    "Write the two lists below each other: ⟨+S | φ⟩, ⟨0S | φ⟩, ⟨−S | φ⟩, and the same for the goal.",
    "If the goal is given by its own amplitudes ⟨i | χ⟩, put a star on each: i becomes −i.",
    "Multiply in pairs and add, with all signs.",
    "Square the length of the sum. That is the chance.",
    "Test: each list alone must have squares that add up to 1.",
  ],
  say: {
    ask: "Why is it enough to know three numbers of an atom of spin one, if I can tilt my machine to endlessly many angles?",
    points: ["The three S states are complete: every way goes through one of them", "For each tilt the table gives the amplitudes from the S states to the T states", "Multiply and add, and you know what any tilted machine will find", "So the three numbers already hold all answers"],
    model: "Because I can always put an open sorter S in between. It changes nothing, and then every way leads through +S, 0S or −S. My three numbers say how the atom gets there. How it goes on from there to a beam of the tilted machine stands in the table, once and for all, for any atom. So I multiply in pairs and add. The three numbers hold the answer to every tilt, and I never have to measure the rest.",
  },
  step: "The rules of the game",
  before: { lesson: "algebra", what: "complex numbers as arrows, and that i × i is −1" },
  make: (r, level): Made | null => {
    const signs = (list: readonly number[]) => list.map((x) => x * (r.chance(0.3) ? -1 : 1)), who = r.pick(PEOPLE);
    if (level === 1) {
      const phi = signs(r.pick(UNITS)), chi = signs(r.pick(UNITS)), parts = phi.map((x, i) => x * chi[i]), sum = zero(parts.reduce((a, b) => a + b, 0)), v = sum * sum, plain = parts.reduce((a, b) => a + b * b, 0), bare = parts.reduce((a, b) => a + Math.abs(b), 0);
      if (v < 0.01 || v > 0.999 || parts.filter((x) => x !== 0).length < 2) return null;
      return {
        question: `An atom in the state φ has the amplitudes ${listed(phi.map((x, i) => `${num(x)} for ${S[i]}`))}. For a state χ the amplitudes ⟨χ | i⟩ are ${listed(chi.map((x) => num(x)))}, in the same order. What is the chance to find the atom in χ?`,
        right: { value: v, why: `${pairs(phi, chi)} = ${amp(sum)}, and squared that is ${num(v)}.` },
        wrong: [
          miss(Math.abs(sum), "amplitude-is-chance", "That is the size of the amplitude. The chance is its square.", `${summed(parts)} = ${amp(sum)}`),
          miss(plain, "add-chances", "You squared the three products by themselves. Nothing tells through which base state the atom went, so add first.", `${squared(parts)} = ${num(plain)}`),
          ...(bare > Math.abs(sum) + 0.01 ? [miss(bare * bare, "lost-sign", "A minus sign got lost on the way.", `(${parts.map((x) => amp(Math.abs(x))).join(" + ")})² = ${num(bare * bare)}`)] : []),
          miss(Math.max(...parts.map((x) => x * x)), "one-way-only", "That is the largest product alone. Go through all three base states.", `${num(Math.max(...parts.map(Math.abs)))}² = ${num(Math.max(...parts.map((x) => x * x)))}`),
        ].filter((w) => w.value <= 1.0001),
        typed: { unit: "", hint: "Multiply in pairs, add the three products with their signs, then square." },
        solution: ["The atom gets from φ to χ through +S, 0S or −S. For each way multiply the two amplitudes.", `${S.map((name, i) => `${name}: ${num(phi[i])} × ${inBrackets(chi[i])} = ${amp(parts[i])}`).join("; ")}.`, `Add them: ${summed(parts)} = ${amp(sum)}.`, `Square: ${num(v)}.`],
        sense: v > 0.7 ? `${sum < 0 ? "Turn all the signs of one list around, and the two lists" : "The two lists"} are much alike, so the atom is found there most of the time.` : v < 0.1 ? "The products nearly cancel, so the two states almost exclude each other." : "It lies between 0 and 1, as a chance must.",
        proof: () => byLengths(phi.map(real), chi.map(real)),
      };
    }
    if (level === 2) {
      const t = r.pick(TILTS), M = table(t.c), kind = r.int(0, 2);
      if (kind === 0) {
        const phi = signs(r.pick(UNITS)), end = r.pick(BEAMS), parts = phi.map((x, i) => x * M[end][i]), sum = zero(parts.reduce((a, b) => a + b, 0)), v = sum * sum, flip = zero(phi.reduce((a, x, i) => a + x * M[i][end], 0)), plain = parts.reduce((a, b) => a + b * b, 0);
        if (v < 0.01) return null;
        return {
          question: `An atom has the amplitudes C₊ = ${num(phi[0])}, C₀ = ${num(phi[1])} and C₋ = ${num(phi[2])} for the states of S. ${who} works with a machine T, tilted ${t.at}. The row of the table for ${T[end]} is ${listed(M[end].map((x) => num(x)))}. With what chance does ${who} find the atom in ${T[end]}?`,
          right: { value: v, why: `The row times the three amplitudes: ${pairs(M[end], phi)} = ${amp(sum)}. Squared that is ${num(v)}.` },
          wrong: [
            miss(Math.abs(sum), "amplitude-is-chance", "That is the size of the new amplitude. Square it.", `${summed(parts)} = ${amp(sum)}`),
            miss(plain, "add-chances", "You squared the three products first. They are three ways to one end, so add first.", `${squared(parts)} = ${num(plain)}`),
            miss(flip * flip, "wrong-place", `You went down the column. That belongs to the way back, from ${T[end]} to the states of S.`, `${pairs(M.map((row) => row[end]), phi)} = ${amp(flip)}`),
            miss(phi[end] ** 2, "same-shares", `That is the chance for ${S[end]}. T asks another question.`, `${squared([phi[end]])} = ${num(phi[end] ** 2)}`),
          ],
          typed: { unit: "", hint: "Three ways lead there, one through each state of S. Multiply the row by the three amplitudes, add, square." },
          solution: [`The way to ${T[end]} goes through +S, 0S or −S. The row for ${T[end]} holds the amplitudes from each of them.`, `${phi.map((x, i) => `${num(M[end][i])} × ${inBrackets(x)} = ${amp(parts[i])}`).join("; ")}.`, `Add: ${summed(parts)} = ${amp(sum)}. This is the amplitude for ${T[end]}.`, `Square: ${num(v)}.`],
          sense: "It is the same atom in the same state. Only the question is another one.",
          proof: () => { const w = tilted(t.c); return byLengths(phi.map(real), w[end].map(real)); },
        };
      }
      if (kind === 1) {
        const [a, b, c] = r.pick(UNITS.filter((u) => u.every((x) => x > 0))), hide = r.pick(BEAMS), all = [a, b, c], given = BEAMS.filter((i) => i !== hide), rest = 1 - given.reduce((sum: number, i) => sum + all[i] ** 2, 0), first = all[given[0]] ** 2, second = all[given[1]] ** 2, ask = r.chance(0.5);
        return {
          question: `An atom of spin one has an amplitude of length ${num(all[given[0]])} for ${S[given[0]]} and one of length ${num(all[given[1]])} for ${S[given[1]]}. ${ask ? `How long is the amplitude for ${S[hide]}?` : `With what chance does S find it in ${S[hide]}?`}`,
          right: { value: ask ? Math.sqrt(rest) : rest, why: `The three chances add up to 1: 1 − ${num(first)} − ${num(second)} = ${num(rest)}.${ask ? ` The amplitude is the root of that, ${num(Math.sqrt(rest))}.` : ""}` },
          wrong: [
            miss(Math.abs(1 - all[given[0]] - all[given[1]]), "amplitude-is-chance", "You let the amplitudes add up to 1. Their squares do.", `1 − ${num(all[given[0]])} − ${num(all[given[1]])} = ${num(1 - all[given[0]] - all[given[1]])}`),
            ask ? miss(rest, "stopped-early", "That is the chance. The length of the amplitude is its root.", `1 − ${num(first)} − ${num(second)} = ${num(rest)}`) : miss(Math.sqrt(rest), "stopped-early", "That is the length of the amplitude. The chance is its square.", `√${num(rest)} = ${num(Math.sqrt(rest))}`),
            miss(ask ? Math.sqrt(first + second) : first + second, "stopped-early", `That belongs to ${S[given[0]]} and ${S[given[1]]} together. What is left is asked.`, `${num(first)} + ${num(second)} = ${num(first + second)}`),
          ],
          typed: { unit: "", hint: "The atom must be found in one of the three. What does that say about the squares?" },
          solution: [`The chances for ${S[given[0]]} and ${S[given[1]]} are ${num(all[given[0]])}² = ${num(first)} and ${num(all[given[1]])}² = ${num(second)}.`, "The three S states are complete: the atom is always found in one of them. So the three chances add up to 1.", `For ${S[hide]} there is 1 − ${num(first)} − ${num(second)} = ${num(rest)}.${ask ? ` The amplitude has the length √${num(rest)} = ${num(Math.sqrt(rest))}.` : ""}`],
          sense: ask ? "Only its length follows. Its sign, or its direction as an arrow, needs another measurement." : "This is the same test as adding up the squares in a row of the table.",
          proof: () => { const left = solve((x) => x + first + second - 1, 0, 1); return ask ? Math.exp(Math.log(left) / 2) : left; },
        };
      }
      const [p, q] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), [d, e] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.707, 0.707], [0.5, 0.866], [0.96, 0.28]] as const), [i1, i2] = r.pick([[0, 1], [1, 2], [0, 2]] as const), v = (p * d) ** 2 + (q * e) ** 2;
      return {
        question: `An atom in φ has the amplitude ${num(p)} for ${S[i1]} and ${num(q)} i for ${S[i2]}, and none for ${S[3 - i1 - i2]}. Here i is the number whose square is −1. For a state χ the amplitudes ⟨χ | +S⟩, ⟨χ | 0S⟩ and ⟨χ | −S⟩ are ${listed(BEAMS.map((b) => (b === i1 ? num(d) : b === i2 ? num(e) : "0")))}. What is the chance to find the atom in χ?`,
        right: { value: v, why: `The sum is ${num(p * d)} + ${num(q * e)} i, an arrow with a part across and a part up. The square of its length is ${num(p * d)}² + ${num(q * e)}² = ${num(v)}.` },
        wrong: [
          miss((p * d + q * e) ** 2, "lost-sign", "You left out the i and added the two as if they pointed the same way. They stand at a right angle.", `(${num(p * d)} + ${num(q * e)})² = ${num((p * d + q * e) ** 2)}`),
          miss(Math.abs((p * d) ** 2 - (q * e) ** 2), "lost-sign", "You squared with i × i = −1. The square of the length is the number times its own star, and that makes a plus.", `${num(p * d)}² − ${num(q * e)}² = ${num((p * d) ** 2 - (q * e) ** 2)}`),
          miss(Math.sqrt(v), "amplitude-is-chance", "That is the length of the arrow. The chance is its square.", `√${num(v)} = ${num(Math.sqrt(v))}`),
        ],
        typed: { unit: "", hint: "Draw the sum as an arrow: one part goes across, the one with i goes up. How long is it?" },
        solution: [`${S[i1]}: ${num(p)} × ${num(d)} = ${num(p * d)}. ${S[i2]}: ${num(q)} i × ${num(e)} = ${num(q * e)} i.`, `The sum is the arrow ${num(p * d)} + ${num(q * e)} i: ${num(p * d)} across and ${num(q * e)} up.`, `By Pythagoras the square of its length is ${num((p * d) ** 2)} + ${num((q * e) ** 2)} = ${num(v)}.`],
        sense: "At a right angle the two ways neither help nor hinder each other. It comes out as if there were a record.",
        proof: () => byLengths([real(p), up(q)], [real(d), real(e)]),
      };
    }
    const kind = r.int(0, 1);
    if (kind === 0) {
      const mark = (list: readonly number[]): Arrow[] => list.map((x) => { const y = r.chance(0.3) ? -x : x; return r.chance(0.5) ? up(y) : real(y); });
      const phi = mark(r.pick(UNITS)), chi = mark(r.pick(UNITS)), parts = phi.map((a, i) => times(star(chi[i]), a)), bare = phi.map((a, i) => times(chi[i], a)), sum = together(parts), v = size2(sum), wrongSum = size2(together(bare)), plain = parts.reduce((a, b) => a + size2(b), 0);
      if (v < 0.01 || Math.abs(v - wrongSum) < 0.02 || parts.filter((a) => size2(a) > 0).length < 2 || !chi.some((a) => a.y !== 0)) return null;
      return {
        question: `Two states are given by their amplitudes for +S, 0S and −S. For φ they are ${listed(phi.map(show))}. For χ they are ${listed(chi.map(show))}. An atom has been prepared in φ. With what chance is it found in χ?`,
        right: { value: v, why: `Going to χ needs the stars: ${listed(chi.map((a) => show(star(a))))}. Multiplied in pairs and added that is ${show(sum)}, and the square of its length is ${num(v)}.` },
        wrong: [
          miss(wrongSum, "lost-sign", "You multiplied without the star. The amplitudes of χ say how to get from χ to the base states. For the way to χ every i becomes −i.", `The sum without stars: ${show(together(bare))}`),
          miss(plain, "add-chances", "You squared the three products by themselves. They are three ways to one end.", `${parts.map((a) => num(size2(a))).join(" + ")} = ${num(plain)}`),
          miss(Math.sqrt(v), "amplitude-is-chance", "That is the length of the amplitude. Square it.", `√${num(v)} = ${num(Math.sqrt(v))}`),
        ],
        typed: { unit: "", hint: "⟨χ | φ⟩ is the sum of ⟨χ | i⟩ ⟨i | φ⟩, and ⟨χ | i⟩ is ⟨i | χ⟩ with a star." },
        solution: [
          "⟨χ | φ⟩ is the sum over the base states of ⟨χ | i⟩ ⟨i | φ⟩. Given are the ⟨i | χ⟩, so each needs a star: i becomes −i.",
          `The stars: ${listed(chi.map((a) => show(star(a))))}.`,
          `Multiply in pairs: ${phi.map((a, i) => `${held(star(chi[i]))} × ${held(a)} = ${show(parts[i])}`).join("; ")}.`,
          `Add: ${show(sum)}. The square of its length is ${num(v)}.`,
        ],
        sense: "Test the star on φ itself: with it, φ is found in φ with chance 1. Without it that fails as soon as there is an i.",
        proof: () => byLengths(phi, chi),
      };
    }
    const t = r.pick(TILTS), M = table(t.c), from = r.pick(BEAMS), [p, q] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.707, 0.707], [0.28, 0.96], [0.96, 0.28]] as const), other = r.pick(BEAMS.filter((i) => i !== from)), sign = r.sign(), end = r.pick(BEAMS);
    // A state given in T, asked for in S: down the column, with the third rule.
    const parts = [p * M[from][end], sign * q * M[other][end]], sum = parts[0] + parts[1], v = sum * sum, flipped = p * M[end][from] + sign * q * M[end][other];
    if (v < 0.01) return null;
    return {
      question: `${who} works with T, tilted ${t.at}, and finds that an atom has the amplitudes ${num(p)} for ${T[from]} and ${num(sign * q)} for ${T[other]}, and none for ${T[3 - from - other]}. In the table the row for ${T[from]} is ${listed(M[from].map((x) => num(x)))}, and the row for ${T[other]} is ${listed(M[other].map((x) => num(x)))}. With what chance does a machine S find the atom in ${S[end]}?`,
      right: { value: v, why: `Back from ${T[from]} to ${S[end]} the amplitude is ${num(M[from][end])}, and from ${T[other]} it is ${num(M[other][end])}. So ${num(p)} × ${inBrackets(M[from][end])} ${sign > 0 ? "+" : "−"} ${num(q)} × ${inBrackets(M[other][end])} = ${amp(sum)}, squared ${num(v)}.` },
      wrong: [
        miss(flipped * flipped, "wrong-place", `You used the row for ${T[end]}. But the atom starts in T and ends in S, so the numbers for ${S[end]} are needed, one from each of the two rows.`, `${num(p)} × ${inBrackets(M[end][from])} ${sign > 0 ? "+" : "−"} ${num(q)} × ${inBrackets(M[end][other])} = ${amp(flipped)}`),
        miss(parts[0] ** 2 + parts[1] ** 2, "add-chances", "You squared the two ways by themselves. Nothing records which T state it went through.", `${squared(parts)} = ${num(parts[0] ** 2 + parts[1] ** 2)}`),
        miss((Math.abs(parts[0]) + Math.abs(parts[1])) ** 2, "lost-sign", "A minus sign got lost.", `(${amp(Math.abs(parts[0]))} + ${amp(Math.abs(parts[1]))})²`),
        miss(Math.abs(sum), "amplitude-is-chance", "That is the size of the amplitude. Square it.", `${amp(Math.abs(sum))}`),
      ].filter((w) => w.value <= 1.0001),
      typed: { unit: "", hint: `Two ways: through ${T[from]} and through ${T[other]}. The way back from a T state to ${S[end]} has the same number as the way there.` },
      solution: [
        `The atom gets to ${S[end]} through ${T[from]} or through ${T[other]}.`,
        `The way back from T to S stands in the same table, with start and end exchanged: place number ${end + 1} in each of the two rows, ${num(M[from][end])} and ${num(M[other][end])}. They are ordinary numbers, so the star changes nothing.`,
        `Multiply and add: ${num(p)} × ${inBrackets(M[from][end])} ${sign > 0 ? "+" : "−"} ${num(q)} × ${inBrackets(M[other][end])} = ${amp(sum)}.`,
        `Square: ${num(v)}.`,
      ],
      sense: "Rows for the way there, columns for the way back. That is what \"flip the table over its long diagonal\" means.",
      proof: () => { const back = inTinyTilts(-Math.acos(t.c)); return (p * back[end][from] + sign * q * back[end][other]) ** 2; },
    };
  },
};

const throughMachine: Idea = {
  id: "through-a-machine", name: "In, across and out again",
  spot: "A machine stands between the start and the end: a T with some beams shut, a box known by its nine numbers, two machines in a row, or one that is swung around before the last question.",
  teach: [
    "You do not need to know what is inside a box. It is enough to ask nine questions: put in +S, 0S or −S, and see with what amplitude +S, 0S or −S comes out. Write the answers in a square table. Whatever you send in later, the table gives the answer.",
    "Two boxes in a row: the atom enters the first in j, comes out in some k, enters the second in k and leaves it in i. There are three choices for k. Multiply along each, and add: row of the second box times column of the first. The first box stands on the right, since we read from the right.",
    "A T with its middle beam shut is such a box. Its numbers come from the two ways that are left. At 90°, from +S back to +S: 0.5 × 0.5 by the upper beam and 0.5 × 0.5 by the lowest. That is 0.5, and squared 25%.",
    "One box looks as if it did nothing. Swing the machine around the vertical by φ. The three chances stay as they are, and only the arrows turn: the first forward by φ, the last back by φ. A tilt afterward adds these arrows, and then it shows. A swing by 180° between two tilts can turn all atoms from up to down.",
  ],
  see: {
    demo: { plot: "threebeams" },
    guess: "This is a T with the upper and the lowest beam open and the middle one shut. Set the sliders to 1, 0 and 1, and count the upper ones (1). At 90° each open way has the amplitude 0.25. How many percent do you expect?",
    saw: "25.0% without a record, since 0.25 + 0.25 is 0.5 and its square is 0.25. With a record it is only 12.5%. Now count the middle ones (2): 0.0% without a record. The two ways have opposite signs and cancel.",
  },
  plan: [
    "Name the start on the right and the end on the left.",
    "Go through all states the atom may have in between: one line for each open way.",
    "Along a line multiply, then add the lines. Square last.",
    "With two machines the first one stands on the right. Do not change the order.",
    "Test: with all chances for the end added up, you may not get more than went in.",
  ],
  say: {
    ask: "Why is a filter for +S followed by a filter for 0T not the same as the other way around?",
    points: ["A filter does not only hold atoms back, it leaves them in its own state", "The last filter decides the state in which they come out", "The number that passes can differ as well", "So B A and A B are different tables"],
    model: "Because each filter leaves the atoms in its own state. If 0T comes last, everything that gets out is in 0T. If +S comes last, it is in +S. And the numbers differ too. Atoms from +S all pass a filter for +S if it comes first, and then half of them pass 0T, at 90°. The other way around half are lost at 0T, and of the rest another half at +S, because by then they have forgotten that they were in +S. So the tables B A and A B are not the same.",
  },
  step: "Any machine at all",
  make: (r, level): Made | null => {
    const who = r.pick(PEOPLE);
    if (level === 1) {
      const t = r.pick(TILTS), M = table(t.c), k = r.pick([[0, 2], [0, 1], [1, 2]] as const), start = r.pick(BEAMS), end = r.pick(BEAMS), ins = k.map((b) => round(M[b][start], 3)), outs = k.map((b) => round(M[b][end], 3)), ways = ins.map((x, i) => x * outs[i]), sum = ways[0] + ways[1], v = sum * sum, parts = ways[0] ** 2 + ways[1] ** 2;
      if (Math.min(...ways.map(Math.abs)) < 0.03 || v < 0.01) return null;
      return {
        question: `A tilted machine T has only its ${PLACE[k[0]]} and its ${PLACE[k[1]]} beam open. Nothing records which one an atom takes. Atoms from ${S[start]} have the amplitudes ${num(ins[0])} and ${num(ins[1])} to get into these beams, and from there to ${S[end]} it is ${num(outs[0])} and ${num(outs[1])}. What percent of the atoms come out in ${S[end]}?`,
        right: { value: 100 * v, why: `${num(ins[0])} × ${inBrackets(outs[0])} + ${inBrackets(ins[1])} × ${inBrackets(outs[1])} = ${amp(sum)}, and ${squared([sum])} = ${num(v)}, or ${percent(v)}.` },
        wrong: [
          miss(100 * parts, "add-chances", "You squared each way and then added. That is right only if something records the beam.", `${squared(ways)} = ${num(parts)}`),
          miss(100 * Math.abs(sum), "amplitude-is-chance", "That is the amplitude for both ways together. The chance is its square.", `${summed(ways)} = ${amp(sum)}`),
          miss(100 * Math.max(...ways.map((w) => w * w)), "one-way-only", "That is one of the two beams alone.", `${num(Math.max(...ways.map((w) => w * w)))}`),
          miss(100 * (Math.abs(ways[0]) + Math.abs(ways[1])) ** 2, "lost-sign", "A minus sign got lost. With opposite signs the two ways take away from each other.", `(${amp(Math.abs(ways[0]))} + ${amp(Math.abs(ways[1]))})²`),
        ].filter((w) => w.value <= 100.01),
        typed: { unit: "%", hint: "Two ways. For each multiply in and out. Then add, then square." },
        solution: [`Way 1: ${num(ins[0])} × ${inBrackets(outs[0])} = ${amp(ways[0])}. Way 2: ${num(ins[1])} × ${inBrackets(outs[1])} = ${amp(ways[1])}.`, `Nothing tells the two apart, so add: ${amp(sum)}.`, `Square: ${num(v)}, or ${percent(v)}.`],
        sense: `Into the two open beams go ${percent(ins[0] ** 2 + ins[1] ** 2)} of the atoms, so more than that cannot come out.`,
        proof: () => 100 * throughT(t.c, start, k)[end] ** 2,
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const tenth = () => r.pick([-6, -5, -4, -3, -2, 0, 2, 3, 4, 5, 6]) / 10, A = [tenth(), tenth(), tenth()], B = [tenth(), tenth(), tenth()], start = r.pick(BEAMS), end = r.pick(BEAMS), parts = A.map((x, i) => x * B[i]), sum = zero(parts.reduce((a, b) => a + b, 0)), v = sum * sum, plain = parts.reduce((a, b) => a + b * b, 0);
        if (Math.abs(sum) < 0.1 || parts.filter((x) => x !== 0).length < 2) return null;
        const passed = A.reduce((a, x) => a + x * x, 0);
        // No box lets out more atoms than went in.
        if (passed > 1 || B.reduce((a, x) => a + x * x, 0) > 1) return null;
        return {
          question: `Atoms in ${S[start]} fly through a box A and then through a box B. From ${S[start]} the box A gives the amplitudes ${listed(A.map((x) => num(x)))} for ${listed(S)}. The box B takes these three states to ${S[end]} with the amplitudes ${listed(B.map((x) => num(x)))}. The rest of the atoms is lost inside. With what chance does an atom come out in ${S[end]}?`,
          right: { value: v, why: `Through each state in between: ${pairs(B, A)} = ${amp(sum)}. Squared that is ${num(v)}.` },
          wrong: [
            miss(plain, "add-chances", "You squared the three ways first. Between the boxes nothing records the state.", `${squared(parts)} = ${num(plain)}`),
            miss(Math.abs(sum), "amplitude-is-chance", "That is the size of the amplitude. Square it.", `${summed(parts)} = ${amp(sum)}`),
            miss(parts.reduce((a, b) => a + Math.abs(b), 0) ** 2, "lost-sign", "A minus sign got lost.", `(${parts.map((x) => amp(Math.abs(x))).join(" + ")})²`),
            miss((A[end] * B[end]) ** 2, "one-way-only", `That is only the way through ${S[end]}. The atom may be in any of the three states between the boxes.`, `(${num(A[end])} × ${inBrackets(B[end])})²`),
          ].filter((w) => w.value > 1e-6 && w.value <= 1),
          typed: { unit: "", hint: "Between the boxes the atom can be in +S, 0S or −S. One product for each, then add, then square." },
          solution: [`⟨${S[end]} | B A | ${S[start]}⟩ is the sum over the states k between the boxes of ⟨${S[end]} | B | k⟩ ⟨k | A | ${S[start]}⟩.`, `${S.map((name, i) => `${name}: ${num(B[i])} × ${inBrackets(A[i])} = ${amp(parts[i])}`).join("; ")}.`, `Add: ${summed(parts)} = ${amp(sum)}.`, `Square: ${num(v)}.`],
          sense: `Out of A come ${percent(passed)} of the atoms, all three states together. What leaves B cannot be more than that.`,
          proof: () => byLengths(A.map(real), B.map(real)),
        };
      }
      if (kind === 1) {
        const [a, b] = r.pick([[30, 30], [30, 60], [45, 45], [60, 60], [60, 30], [20, 40], [90, 45], [45, 90], [40, 50], [60, 90], [90, 30], [90, 60], [120, 60], [50, 80]] as const), end = r.pick(BEAMS), A = table(Math.cos((a * Math.PI) / 180)), B = table(Math.cos((b * Math.PI) / 180)), first = BEAMS.map((i) => A[i][0]), parts = first.map((x, i) => B[end][i] * x), sum = zero(parts.reduce((p, q) => p + q, 0)), v = sum * sum, plain = parts.reduce((p, q) => p + q * q, 0);
        if (v < 0.01) return null;
        return {
          question: `T is tilted by ${a}° against S, and U by ${b}° more against T, the same way around. All beams of T are open and nothing is recorded. Atoms in +S have the amplitudes ${listed(first.map((x) => num(x)))} for ${listed(T)}, and from there to ${["+U", "0U", "−U"][end]} it is ${listed(B[end].map((x) => num(x)))}. What percent are found in ${["+U", "0U", "−U"][end]}?`,
          right: { value: 100 * v, why: `${pairs(B[end], first)} = ${amp(sum)}, squared ${num(v)}. It is the same as one tilt by ${a + b}°.` },
          wrong: [
            miss(100 * plain, "add-chances", "You added chances. But T has all beams open, and nothing records the way.", `${squared(parts)} = ${num(plain)}`),
            miss(100 * B[end][0] ** 2, "skipped-step", "You took the atoms for +T when they come to U. They are still in +S, with an amplitude for each T state.", `${squared([B[end][0]])} = ${num(B[end][0] ** 2)}`),
            miss(100 * Math.abs(sum), "amplitude-is-chance", "The last square is missing.", `${summed(parts)} = ${amp(sum)}`),
          ],
          typed: { unit: "%", hint: "Three ways through T. Multiply along each, add, square. Or: what is the whole tilt from S to U?" },
          solution: ["Three ways lead through T, and nothing tells them apart. Multiply along each and add.", `${parts.map((x, i) => `${T[i]}: ${num(B[end][i])} × ${inBrackets(first[i])} = ${amp(x)}`).join("; ")}.`, `The sum is ${amp(sum)}, and squared it is ${num(v)}, or ${percent(v)}.`, `Check: U is tilted by ${a}° + ${b}° = ${a + b}° against S. The table for that angle gives ${num(table(Math.cos(((a + b) * Math.PI) / 180))[end][0])} at once.`],
          sense: "An open T asks nothing. So two tilts in a row are one larger tilt.",
          proof: () => 100 * inTinyTilts(((a + b) * Math.PI) / 180)[end][0] ** 2,
        };
      }
      // The order of two filters.
      const t = r.pick(TILTS), M = table(t.c), k = r.pick(BEAMS), j = r.pick(BEAMS), P = M[k][j] ** 2, N = r.pick([1000, 2000, 4000, 5000]), firstS = r.chance(0.5), v = firstS ? N * P : N * P * P, w = firstS ? N * P * P : N * P;
      if (P < 0.05 || P > 0.93) return null;
      return {
        question: `${num(N)} atoms in ${S[j]} meet two filters, one that passes only ${S[j]} and one that passes only ${T[k]}. T is tilted ${t.at}. The amplitude between the two states is ${num(M[k][j])}. The filter for ${firstS ? S[j] : T[k]} comes first. How many atoms get through both?`,
        right: { value: v, why: firstS ? `All ${num(N)} pass the first filter, since they are in ${S[j]}. Of these ${num(P)} pass the second: ${count(v)}, now in ${T[k]}.` : `${num(P)} of them pass the first: ${count(N * P)}, now in ${T[k]}. Of these again ${num(P)} pass the filter for ${S[j]}: ${count(v)}.` },
        wrong: [
          miss(w, "order-does-not-matter", firstS ? `That is the other order. Here the filter for ${S[j]} comes first, and it holds back none of them.` : `That is the other order. Here the atoms come to the filter for ${S[j]} from the state ${T[k]}, and it holds some of them back.`, `${num(N)} × ${firstS ? `${num(P)} × ${num(P)}` : num(P)} = ${count(w)}`),
          ...(firstS ? [miss(N * Math.abs(M[k][j]), "amplitude-is-chance", `${num(Math.abs(M[k][j]))} is an amplitude. The share that passes is its square.`, `${num(N)} × ${num(Math.abs(M[k][j]))} = ${count(N * Math.abs(M[k][j]))}`)] : []),
          miss(N, "it-remembers", firstS ? "The first filter lets all of them pass, but the second does not." : `They were in ${S[j]} at the start, but the filter for ${T[k]} has wiped that out.`, `All are in ${S[j]}, so all pass.`),
        ],
        typed: { unit: "atoms", hint: "In which state do the atoms come to the first filter, and in which to the second?" },
        solution: firstS ? [`The atoms are in ${S[j]}, so all of them pass the first filter.`, `At the second the chance is ${squared([M[k][j]])} = ${num(P)}.`, `${num(N)} × ${num(P)} = ${count(v)} get through, and they are in ${T[k]}.`] : [`First ${T[k]}: the chance is ${squared([M[k][j]])} = ${num(P)}, so ${count(N * P)} pass. They are now in ${T[k]} and have forgotten ${S[j]}.`, `Then ${S[j]}: the chance is the same on the way back, ${num(P)}.`, `${count(N * P)} × ${num(P)} = ${count(v)} get through, and they are in ${S[j]}.`],
        sense: `The other order gives ${count(w)}, and the atoms come out in ${firstS ? S[j] : T[k]}. So the two orders differ in the number and in the state.`,
        proof: () => { const u = tilted(t.c)[k][j]; let left = N; if (firstS) left *= u * u; else for (let i = 0; i < 2; i++) left *= u * u; return left; },
      };
    }
    const kind = r.int(0, 1);
    if (kind === 0) {
      const phi = r.pick([30, 45, 60, 90, 120, 135, 150, 180]), end = r.pick(BEAMS), c = phi === 90 ? 0 : Math.cos((phi * Math.PI) / 180), N = r.pick([400, 800, 1000, 1600, 2000]), amp = end === 0 ? (1 + c) / 2 : end === 2 ? (1 - c) / 2 : Math.sqrt(1 - c * c) / Math.SQRT2, v = N * amp * amp, plain = end === 1 ? 0.25 : 0.375;
      if (v < 1) return null;
      return {
        question: `${num(N)} atoms are surely up in a machine tilted by 90°, so for +S, 0S and −S they have the amplitudes 0.5, 0.707 and 0.5. Now the machine is swung by φ = ${phi}° around the vertical, which multiplies these three by e^(iφ), 1 and e^(−iφ). Then it is tilted by 90° as before. How many atoms come out in its ${PLACE[end]} beam? (The rows for 90° are 0.5, 0.707, 0.5, then −0.707, 0, 0.707, then 0.5, −0.707, 0.5.)`,
        right: { value: v, why: end === 1 ? `The two outer arrows are taken from each other: 0.354 × (e^(−iφ) − e^(iφ)), and its length is 0.707 × sin φ = ${num(amp)}. Squared ${num(amp * amp)}, so ${count(v)} atoms.` : `0.25 e^(iφ) + 0.25 e^(−iφ) is 0.5 cos φ = ${num(0.5 * c)}. With ${end === 0 ? "+0.5" : "−0.5"} from the middle the length is ${num(amp)}, squared ${num(amp * amp)}. That is ${count(v)} atoms.` },
        wrong: [
          miss(end === 0 ? N : 0, "same-shares", "The swing has not changed the chances for up, middle and down in S. But it has turned the arrows, and the tilt adds them.", "A swing changes no chances."),
          miss(N * plain, "add-chances", "You squared the three products by themselves. Nothing records the state between the swing and the tilt.", end === 1 ? "0.354² + 0² + 0.354² = 0.25" : "0.25² + 0.5² + 0.25² = 0.375"),
          miss(N * amp, "amplitude-is-chance", "The last square is missing.", `${num(amp)} × ${num(N)} = ${count(N * amp)}`),
        ],
        typed: { unit: "atoms", hint: "Multiply the row by the three amplitudes after the swing. e^(iφ) + e^(−iφ) is 2 cos φ, since the parts up and down cancel." },
        solution: [
          `After the swing the amplitudes are 0.5 e^(iφ), 0.707 and 0.5 e^(−iφ). Their squares are still 0.25, 0.5 and 0.25.`,
          end === 1 ? "The row for the middle: −0.354 e^(iφ) + 0 + 0.354 e^(−iφ). Two arrows, turned by φ in opposite ways, and one taken from the other." : `The row for the ${PLACE[end]} beam: 0.25 e^(iφ) ${end === 0 ? "+" : "−"} 0.5 + 0.25 e^(−iφ).`,
          end === 1 ? `Their parts across cancel and their parts up add: 2 × 0.354 × sin ${phi}° = ${num(amp)} in length.` : `e^(iφ) + e^(−iφ) = 2 cos φ, so this is 0.5 × cos ${phi}° ${end === 0 ? "+" : "−"} 0.5 = ${num(0.5 * c + (end === 0 ? 0.5 : -0.5))}.`,
          `The square is ${num(amp * amp)}, and of ${num(N)} atoms that is ${count(v)}.`,
        ],
        sense: phi === 180 ? "The swing by half a turn has made \"surely up\" into \"surely down\", though after the swing alone nobody could see a difference." : "These are the same shares as for a tilt by the angle φ. Whoever turns on the heel and then leans, leans another way.",
        proof: () => {
          // Tilt back to upright, swing the classical way: a swing by φ between two quarter tilts is a tilt by φ.
          const w = inTinyTilts((phi * Math.PI) / 180); return N * w[end][0] ** 2;
        },
      };
    }
    // Two filters with a tilted one between them, as a machine: which entry of the table?
    const t = r.pick(TILTS), M = table(t.c), k = r.pick([[0, 2], [0, 1], [1, 2]] as const), state = r.pick(UNITS.filter((x) => x.filter((y) => y > 0).length === 2)), start = state.map((x) => (r.chance(0.3) ? -x : x)), end = r.pick(BEAMS);
    const inside = k.map((b) => BEAMS.reduce((a: number, j) => a + M[b][j] * start[j], 0)), ways = inside.map((x, i) => x * M[k[i]][end]), sum = ways[0] + ways[1], v = sum * sum, parts = ways[0] ** 2 + ways[1] ** 2, used = BEAMS.filter((j) => start[j] !== 0);
    if (v < 0.01 || Math.abs(ways[0]) < 0.04 || Math.abs(ways[1]) < 0.04) return null;
    return {
      question: `${who} prepares atoms with the amplitudes ${listed(start.map((x, i) => `${num(x)} for ${S[i]}`))}. They fly through a T, tilted ${t.at}, that has only the beams ${T[k[0]]} and ${T[k[1]]} open, without a record. The rows of the table are ${listed(M[k[0]].map((x) => num(x)))} for ${T[k[0]]} and ${listed(M[k[1]].map((x) => num(x)))} for ${T[k[1]]}. What percent of the atoms does a last machine S find in ${S[end]}?`,
      right: { value: 100 * v, why: `Into the two beams: ${amp(inside[0])} and ${amp(inside[1])}. On to ${S[end]}: ${amp(inside[0])} × ${inBrackets(M[k[0]][end])} + ${inBrackets(inside[1], 4)} × ${inBrackets(M[k[1]][end])} = ${amp(sum)}. Squared ${num(v)}, or ${percent(v)}.` },
      wrong: [
        miss(100 * parts, "add-chances", "You squared the ways through the two beams by themselves. There is no record.", `${squared(ways)} = ${num(parts)}`),
        miss(100 * start[end] ** 2, "it-remembers", "That was the chance before T. With all beams open it would still hold. But one is shut, and that changes the state.", `${squared([start[end]])} = ${num(start[end] ** 2)}`),
        miss(100 * Math.max(...ways.map((x) => x * x)), "one-way-only", "That is one of the two open beams alone.", `${num(Math.max(...ways.map((x) => x * x)))}`),
        miss(100 * Math.abs(sum), "amplitude-is-chance", "The last square is missing.", `${summed(ways)} = ${amp(sum)}`),
      ].filter((w) => w.value > 0.01),
      typed: { unit: "%", hint: "First the amplitudes in the two open beams: row times state. Then from there to the end, and add. Square last." },
      solution: [
        `Into ${T[k[0]]}: ${pairs(used.map((j) => M[k[0]][j]), used.map((j) => start[j]))} = ${amp(inside[0])}.`,
        `Into ${T[k[1]]}: ${pairs(used.map((j) => M[k[1]][j]), used.map((j) => start[j]))} = ${amp(inside[1])}.`,
        `Out to ${S[end]}: ${amp(inside[0])} × ${inBrackets(M[k[0]][end])} = ${amp(ways[0])}, and ${amp(inside[1])} × ${inBrackets(M[k[1]][end])} = ${amp(ways[1])}.`,
        `Nothing records the beam, so add: ${amp(sum)}. Squared that is ${num(v)}, or ${percent(v)}.`,
      ],
      sense: `Past the wall come ${amp(inside[0])}² + ${amp(inside[1])}² = ${num(inside[0] ** 2 + inside[1] ** 2)} of the atoms. What is found in ${S[end]} cannot be more than that.`.replace(/(−[\d.]+)²/g, "($1)²"),
      proof: () => {
        // Take the shut beam away from the whole state, and look at what is left.
        const shut = BEAMS.find((b) => !(k as readonly Beam[]).includes(b))!, w = tilted(t.c), lost = BEAMS.reduce((a: number, j) => a + w[shut][j] * start[j], 0);
        return 100 * (start[end] - lost * w[shut][end]) ** 2;
      },
    };
  },
};

const lastAnswer: Idea = {
  id: "last-answer", name: "Only the last answer counts", concept: true,
  spot: "Atoms are sorted, sorted again, or sent through an open machine, and the question is what you still know about them.",
  teach: [
    "Think of a slate with room for one line only. To write a new line you must wipe off the old one. An atom of spin one is such a slate. \"+S\" fills it completely. If you ask how it stands to T, the answer \"0T\" is written, and \"+S\" is gone.",
    "If you ask for what is written there already, nothing has to be wiped off. So the same question gives the same answer, as often as you like. That is what makes it a state: you can say for sure what the next machine of the same kind will find.",
    "And if you only pretend to ask? A machine with all beams open, joined again without a trace, reads nothing and writes nothing. The slate is as it was. But let anything take down the answer, a lamp, an atom of gas, a detector that nobody looks at, and it has been written.",
    "The odd part is that the slate really is so small. It is not that we write badly. No line for S and for T together has ever been found.",
  ],
  see: {
    demo: { plot: "threebeams" },
    guess: "Atoms from +S fly through a tilted T. Open all three beams (1, 1, 1) and count those that are still up (1). Look at the first number. Now shut only the lowest beam. Half of a question is asked: lowest, or not? Will the others still all be up? Count the up ones, and then the middle ones (2).",
    saw: "With all beams open 100.0% are still up, at every tilt. T has asked nothing. With the lowest beam shut it is 56.2% at 90°, and 12.5% turn up in the middle, where there were none before. Those atoms never touched the wall. The answer \"not the lowest\" was enough to change them.",
  },
  plan: [
    "Go along the row of machines and find the last one that gave an answer.",
    "An answer means: one beam was chosen, or something noted which beam it was.",
    "The atom is now in the state of that answer. Everything older is gone.",
    "Then ask: is the next question the same one? Same question, sure answer. Another question, only chances.",
  ],
  say: {
    ask: "You sorted out the +S atoms, then the +T atoms among them. Do you not know both things about them now?",
    points: ["After the second sorting they are surely +T", "Ask S again, and only a part of them is +S", "So the second answer has replaced the first", "Both together are never sure"],
    model: "It sounds like it, but I can test it. I send them through S once more. If they were still +S, all of them would come out in the upper beam. They do not. At a tilt of 90° only a quarter do. So by asking the T question I have lost the answer to the S question. I know that they are +T now, and that is all there is to know about how they point.",
  },
  step: "Forgetting",
  before: { lesson: "the-only-mystery", what: "that finding out the way changes what happens afterward" },
  make: fromCases({
    1: [
      (r) => {
        const beam = r.pick(S), again = r.pick(["a second sorter just like it", "two more sorters just like it, one after the other", "a sorter just like it, a kilometer farther on"]);
        return {
          question: `You keep only the atoms in ${beam} and send them through ${again}. Nothing disturbs them on the way. What comes out?`,
          right: [`Only ${beam}, and none of the others`, "The same question gives the same answer. That is what we mean by a state."],
          wrong: [["All three, in equal parts", "Then the first sorting would have told us nothing. The atoms are no longer unsorted.", "equal-shares"], [`Mostly ${beam}, and a few of the others`, "Strong magnets alone do not change the state. Only another question does.", "every-machine-changes"]],
          solution: [`Behind the first sorter all atoms are in the state ${beam}.`, "The next one asks the same question.", `The same question gives the same answer: all are ${beam}.`],
          sense: "If it were not so, the word state would be empty. It says what the next machine of this kind will find.",
          because: "The three base states exclude each other, so the chance to go over into another one is exactly zero.",
        };
      },
      (r) => {
        const first = r.pick(["+S", "−S"]), second = r.pick(T), tilt = r.pick(["60°", "90°", "45°"]);
        return {
          question: `Atoms come from ${first}. Then T, tilted by ${tilt}, lets only ${second} pass. In which state are the atoms behind it?`,
          right: [`In ${second}, every one of them`, "The last answer counts. The one before has been wiped out."],
          wrong: [[`Still in ${first}, every one of them`, `Ask S once more, and not all of them are ${first} any longer. The new answer has replaced the old one.`, "it-remembers"], [`In ${first} and ${second} at once`, "Both would have to give a sure answer then. Only T does. S now has nothing but chances.", "it-remembers"], ["In no definite state any more", `T finds ${second} again, every time. So they are in a perfectly definite state.`, "every-machine-changes"]],
          solution: ["Find the last machine that gave an answer. It is T.", `All atoms that pass have the answer ${second}.`, `So they are in the state ${second}. That they came from ${first} can no longer be found out.`],
          sense: "The older answer has only decided how many got through, not what they are now.",
          because: `Start with other atoms, and those that pass behave in just the same way in every later test. So nothing of ${first} is left in them.`,
        };
      },
      (r) => {
        const n = r.pick(["a thousand", "ten thousand", "a million"]);
        return {
          question: `A beam of ${n} unsorted atoms of spin one flies into a sorter. If they were little needles that point anywhere, one would expect a broad band on the plate behind it. What is really seen?`,
          right: ["Three narrow spots and nothing between them", "How much an atom turns about a line can only be +1, 0 or −1 unit. So there are three answers."],
          wrong: [["A broad band, brightest in the middle", "That is what needles would do. It was the great surprise that atoms do not.", "little-needle"], ["Two spots, up and down", "That is right for an electron, with half a unit. With one unit there is a middle beam as well.", "one-way-only"], ["One spot, since the pulls cancel on average", "The average does not land anywhere. Each atom lands for itself, in one of three places.", "little-needle"]],
          solution: ["The machine sorts by how much the atom turns about the line of the magnet.", "This comes in whole steps. With one unit at most there are +1, 0 and −1.", "Each atom gives one of these three answers, so there are three spots."],
          sense: "The number of spots tells the kind of atom: two for a half, three for one, four for one and a half.",
          because: "Send in the atoms one at a time, and each leaves a dot at one of the three places. No dot ever falls between.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `Two atoms are both in +S. They enter a tilted sorter T. One comes out in +T, the other in 0T. ${who} says: \"Then they must have been different before.\" What do you answer?`,
          right: ["No, they were alike, and chance decided for each one", "For T this state holds only chances, so equal atoms may give different answers. Any test with S finds no difference between them, and nobody has ever found another one."],
          wrong: [["Yes, but the difference is too small to measure", "A small hidden difference would already give each atom its answer for T. Experiments with open beams show that it has none.", "already-there"], ["No, one of them was only pushed harder by the magnet", "The magnets push all of them alike. A different push would smear out the spots, and they are sharp.", "every-machine-changes"], ["Yes, one was a bit more up than the other", "\"A bit more up\" does not exist. Both were surely up for S.", "little-needle"]],
          solution: ["Both came out of the upper beam of S. Sorted once more by S, they behave alike.", "T asks a question that this state does not answer. For it there is an amplitude for each beam and no more.", "So atoms that are quite alike may go different ways."],
          sense: "This is what makes quantum mechanics different from throwing a die, where the outcome lies in the throw.",
          because: "If they had been different, one could sort out the kind that always goes to +T. No machine has ever managed to split the +S beam like that.",
        };
      },
    ],
    2: [
      (r) => {
        const beam = r.pick(S), tilt = r.pick(["30°", "60°", "90°", "120°"]);
        return {
          question: `Between two sorters S stands a machine T, tilted by ${tilt}. All its beams are open and joined again, and nothing records the way. Atoms enter from ${beam}. What does the last S find?`,
          right: [`All atoms in ${beam}, as they came`, "T has not answered any question, so it has not wiped out anything."],
          wrong: [["Atoms in all three beams", "Splitting alone is not enough. The beams are joined again, and nobody can say which one an atom took.", "every-machine-changes"], [`Fewer atoms, but all in ${beam}`, "No beam is shut. Every atom gets through.", "every-machine-changes"], [`Mostly ${beam} at a small tilt, hardly any at a large one`, "The tilt matters only if T gives an answer. An open T gives none, at any tilt.", "evenly-with-angle"]],
          solution: ["Look for the last machine that gave an answer. T had all beams open and left no trace.", "So it was the first S.", `The atoms are still in ${beam}, and the last S finds just that.`],
          sense: "Shut one beam of T, and atoms turn up in the wrong beams at once.",
          because: `Add the three ways through T: they give amplitude 1 for ${beam} and 0 for the two others, whatever the tilt.`,
        };
      },
      (r) => {
        const spy = r.pick(["each atom hits an atom of a thin gas in one of the beams", "a flash of light in T shows the beam of each atom", "a detector notes the beam of each atom on a hard disk that nobody ever reads"]);
        return {
          question: `Atoms in +S fly through a tilted T with all beams open and joined again. This time ${spy}. Does the last S still find all of them in +S?`,
          right: ["No, some are now found in 0S and −S", "The answer to the T question is now somewhere in the world. That wipes out the S answer."],
          wrong: [["Yes, since no beam was shut", "Shutting a beam is only one way to get an answer. A record is another one.", "overlooked-record"], ["Yes, as long as nobody looks at the record", "Nobody has to look. It is enough that the three ways now lead to different ends.", "overlooked-record"], ["No, none of them, since each was disturbed", "Some do end in +S again, by each of the three ways.", "every-machine-changes"]],
          solution: ["Ask whether anything holds the answer to which beam it was. Here something does.", "So each atom is now in +T, 0T or −T, as if two beams had been shut for it.", "From each of these states S finds its three answers with certain chances. So atoms turn up in all beams of S."],
          sense: "At 90° it is 37.5% in +S, 25% in 0S and 37.5% in −S.",
          because: "Now the three ways have three different ends: with a mark for upper, for middle or for lowest. Different ends cannot cancel, so 0S is no longer empty.",
        };
      },
      (r) => {
        const [a, b] = r.pick([["+S", "0S"], ["0S", "−S"], ["+S", "−S"]] as const), k = r.pick(T);
        return {
          question: `Two beams, one from ${a} and one from ${b}, go through equal filters that pass only ${k}. Somebody mixes up the two boxes with the atoms that got through. Can you find out which box is which?`,
          right: ["No, the atoms in both are in the same state", `All of them are in ${k}, and there is nothing more to know about how they point.`],
          wrong: [[`Yes, sort them with S. The first ones will mostly be ${a}`, "Both boxes give the same shares in S. The filter has wiped out where they came from.", "it-remembers"], ["Yes, with a sorter that is tilted in a clever way", "Any tilt gives the same shares for both, since the state is the same.", "already-there"], ["Yes, one atom is enough to tell", "Not even a million are enough. There is no difference to find.", "it-remembers"]],
          solution: [`Both kinds have passed a filter for ${k}. That was the last answer.`, `So all atoms in both boxes are in ${k}.`, "Any machine gives the same chances for both. Only the number of atoms in the boxes may differ."],
          sense: "A state has no history. What counts is only what can be said about the atom now.",
          because: "The amplitude for what comes next starts at the state behind the filter. What was before stands in another factor, and it only sets the number of atoms.",
        };
      },
      (r) => {
        const middle = r.pick(["+T", "0T"]), n = r.pick([1000, 2000]);
        return {
          question: `A filter +S is followed by a filter −S. Of ${num(n)} atoms none gets through. Now a filter ${middle}, tilted by 90°, is put between the two. What happens?`,
          right: ["Some, since the middle filter changes their state", `Behind the filter ${middle} they are no longer in +S, and from ${middle} there is a chance for −S.`],
          wrong: [["Still none, since a third filter can only take away more", "A filter also changes the state of those that pass. That is what lets them through the last one.", "order-does-not-matter"], ["Still none, since they were all in +S", "They were. The filter in the middle has wiped that out.", "it-remembers"], ["All get through, since the tilted filter turns them upside down", "It lets only a part pass, and the last filter again only a part of those.", "skipped-step"]],
          solution: ["Without the middle filter the atoms come to −S in the state +S, and these two exclude each other.", `The filter ${middle} asks another question. Those that pass are now in ${middle}.`, "From there the last filter finds a part of them in −S."],
          sense: `Of the ${num(n)} atoms it is ${middle === "0T" ? "a quarter" : "one in sixteen"}. You can do the same with three pairs of polarizing sunglasses.`,
          because: `The chance to pass is ${middle === "0T" ? "½ × ½" : "¼ × ¼"}, and that is not zero. Without the middle filter it is.`,
        };
      },
      (r) => {
        const beam = r.pick(["+S", "−S"]), other = beam === "+S" ? "−T" : "+T";
        return {
          question: `T is turned upside down, by 180° against S. Atoms from ${beam} enter it. Is the answer sure, and if so, which one?`,
          right: [`It is sure: all come out in ${other}`, "It is the same question, only the names of up and down have changed places."],
          wrong: [["It is not sure, since T stands differently from S", "More tilt does not mean less sure. Around 90° nothing is sure, but upside down is the same line again.", "evenly-with-angle"], [`It is sure: all come out in ${beam === "+S" ? "+T" : "−T"}`, "The arrow on T points the other way now. What is up for S is down for T.", "wrong-place"], ["They all go through the middle, since up and down cancel", "Nothing cancels. Each atom is surely at one end of the line.", "little-needle"]],
          solution: ["At 180° T sorts along the same line as S.", "Only its arrow points the other way.", `So what is ${beam} for S is ${other} for T, and that is a sure answer.`],
          sense: "In the formula: (1 + cos 180°)/2 is 0, and (1 − cos 180°)/2 is 1.",
          because: "Behind such a T the old answer is not wiped out. Turn the machine back, and all atoms are found where they were.",
        };
      },
    ],
    3: [
      (r) => {
        const lamp = r.pick(["upper", "lowest"]), other = lamp === "upper" ? "the middle or the lowest" : "the upper or the middle";
        return {
          question: `T has all beams open and joined again, tilted by 90°. A perfect detector watches only the ${lamp} beam. An atom from +S flies through, and the detector stays silent. Has anything happened to the state of this atom?`,
          right: ["Yes, the atom is no longer in +S", `Silence is an answer too. The atom was surely not in the ${lamp} beam. So this way drops out, and only the two others are left to add.`],
          wrong: [["No, since the detector did not touch it", "Nothing has to touch it. The silence rules out one of the three ways.", "every-machine-changes"], [`Yes, and it is now surely in ${lamp === "upper" ? "−T" : "+T"}`, `The silence leaves two ways, ${other}. Nothing tells these two apart.`, "one-way-only"], ["No, only a click would be a record", "A detector that would have clicked and did not is a record as well.", "overlooked-record"]],
          solution: ["Before, all three ways added up, and that gave +S.", `The silence says: not the ${lamp} beam. This is a record, and one of the three pieces is gone.`, "The two other ways still add, since nothing tells them apart. But two pieces of the three do not make +S.", "The atom is in a new state, made of these two."],
          sense: "It is just as if the watched beam had been shut for this atom.",
          because: "Send many such atoms on to S, and a part of the silent ones turns up in 0S. From +S that would never happen.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `${who} wants to know both answers of an atom, the one for S and the one for T at 90°. The plan: first S, then T, and write both down. What is wrong with the plan?`,
          right: ["The notes are true, but not both at the same moment", "After T the S answer no longer holds. Ask S again, and it often gives something else than what is written."],
          wrong: [["Nothing. Both answers are written down, so both are known", "Test the first note with another S. If it still held, it would always come out the same.", "already-there"], ["T should come first, then the notes are right", "Then the T answer is the one that no longer holds. One of the two is always the older one.", "it-remembers"], ["The magnets are too rough. With gentler ones it would work", "However gentle they are, a new answer replaces the old one. It is no matter of force.", "every-machine-changes"]],
          solution: ["S gives an answer, say +S. At that moment it is true.", "T gives an answer, say 0T. Now the atom is in 0T.", "If the first note still held, S would find +S again for sure. It finds it only in half of the cases.", "So there is no moment at which both answers hold together."],
          sense: "It is the same with where an electron is and how fast it goes.",
          because: "A state with a sure answer for both would have to be one of the S states and one of the T states at once. At 90° no such state is in the table: no entry is 1.",
        };
      },
      (r) => {
        const phi = r.pick(["40°", "90°", "180°"]);
        return {
          question: `T is not tilted. It is only swung around the vertical by ${phi}, as one turns an office chair. Atoms in +S enter it. Is this a new question that wipes out the old answer?`,
          right: ["No, for T still sorts along the same line as S", "All atoms are found in +T. What decides is the line along which the beams are pulled apart. That still points straight up."],
          wrong: [["Yes, every turn of the machine is a new question", "Only a turn that moves the line of sorting is. A swing around this line does not.", "every-machine-changes"], ["Yes, and the larger the angle, the more is lost", "At no angle of the swing is an atom from +S found in 0T or −T.", "evenly-with-angle"], ["No, and it makes no difference for any later test either", "It does. The amplitudes of +S, 0S and −S get turned against each other, and a tilt afterward shows it.", "same-shares"]],
          solution: ["The machine pulls the beams apart along its arrow.", "Swung around the vertical, the arrow still points straight up.", "So +T is the same beam as +S, and nothing is wiped out."],
          sense: "What does change are the angles of the three amplitudes. For atoms in +S alone nobody can see that.",
          because: "In the table for a swing all numbers off the long diagonal are zero. No atom goes over from one state to another.",
        };
      },
      (r) => {
        const thing = r.pick(["the color of their hair and then by their height", "their age and then by their shoe size", "their first name and then by their town"]);
        return {
          question: `People are sorted by ${thing}. Afterward everybody still has the first property. With atoms, S and then T, it is different. What is the deepest reason?`,
          right: ["There is no state of an atom that has a sure answer for both", "The +T state is itself made of all three S states. So the old answer is not hidden. It is not there."],
          wrong: [["Atoms are smaller, so sorting shakes them up more", "Two sorters of the same kind in a row shake them just as much, and the answer stays.", "every-machine-changes"], ["The sorters for atoms are still too rough. Better ones would keep the old answer", "The best ones there are do the same. And an open machine, just as rough, leaves the old answer untouched.", "every-machine-changes"], ["We just cannot read the old answer any more, but the atom still has it", "Then opening all beams would give the sum of what each brings alone. Experiments say no.", "already-there"]],
          solution: ["For people the two properties stand side by side on one list, and everybody has the whole list.", "An atom in +T has an amplitude for +S, for 0S and for −S. It is a mixture of them, in every single atom.", "So \"+T and also +S\" is not a state that atoms can be in."],
          sense: "It is like asking for a direction that is exactly north and exactly northeast.",
          because: "A state with a sure answer for both machines would show as a 1 in the table. Only at a tilt of 0° or 180° is there one, and then the two questions are the same.",
        };
      },
    ],
  }),
};

export const coach: LessonCoach = {
  lesson: "spin-one", mistakes, ideas: [lastAnswer, tiltedChance, inARow, openOrRecorded, stateOrBag, throughBase, throughMachine],
  questions: {
    // You keep only the +S atoms and send them through a second, identical sorter.
    m56y68: {
      idea: "last-answer", level: 1, options: [null, { mistake: "equal-shares" }, { mistake: "every-machine-changes" }],
      solution: ["Behind the first sorter all atoms you kept are in the state +S.", "The second sorter asks just the same question.", "The same question gives the same answer, so all come out in the upper beam, +S."],
      sense: "If this were not so, we could not speak of a state at all.",
    },
    // The chance for “up” to be up again is ((1 + cos θ)/2)². The second sorter is tilted by 60°.
    ilslus: {
      idea: "tilted-chance", level: 1,
      typed: [
        { value: 1200, why: "0.75 is the amplitude. The chance is its square.", mistake: "amplitude-is-chance", work: ["(1 + 0.5)/2 = 0.75", "0.75 × 1,600 = 1,200"] },
        { value: 533, why: "The three beams do not get equal shares. The tilt decides, and at 60° the upper one gets most.", mistake: "equal-shares", work: ["1,600 / 3 = 533"] },
        { value: 1067, why: "60° is a third of the way to 180°, but the chance does not fall evenly with the angle.", mistake: "evenly-with-angle", work: ["1 − 60/180 = 0.667", "0.667 × 1,600 = 1,067"] },
        { value: 800, why: "You took cos θ itself for the share. That is how high a needle stands that leans by 60°, and it is the average of many atoms. The share that goes up again is ((1 + cos θ)/2)².", mistake: "little-needle", work: ["0.5 × 1,600 = 800"] },
      ],
      solution: ["cos θ is 0.5, so (1 + 0.5)/2 = 0.75. That is the amplitude for up again.", "The chance is its square: 0.75² = 0.5625.", "Of 1,600 atoms that is 0.5625 × 1,600 = 900, on average."],
      sense: "More than the quarter that one gets at 90°, and less than all, as at 0°. The rest are 600 in the middle and 100 in the lowest beam.",
    },
    // At 90°, a quarter of the +S atoms come out in +T, and half of the +T atoms then come out in 0S.
    "196hgwr": {
      idea: "filters-in-a-row", level: 1,
      typed: [
        { value: 500, why: "You took half of all the atoms. But only a quarter of them got past the filter +T.", mistake: "skipped-step", work: ["1,000 × ½ = 500"] },
        { value: 250, why: "Those are the atoms behind the filter +T. Of these, half come out in 0S.", mistake: "stopped-early", work: ["1,000 × ¼ = 250"] },
        { value: 0, why: "It is true that none of them was in 0S before. But the filter +T has wiped out the old answer.", mistake: "it-remembers", work: ["From +S no atom gets into 0S."] },
        { value: 750, why: "The two steps come one after the other, so the shares multiply. You added them, as if nothing were lost on the way.", mistake: "skipped-step", work: ["¼ + ½ = ¾", "1,000 × ¾ = 750"] },
      ],
      solution: ["The filter +T lets a quarter through: 1,000 × ¼ = 250. These atoms are now in +T.", "The third machine is set like S and asks its question. From +T half of the atoms go to 0S.", "250 × ½ = 125."],
      sense: "The other 125 come out in +S and −S. And not one of the 125 in 0S was there before.",
    },
    // Between two sorters set to pass +S stands a tilted one, with all its beams open and rejoined.
    r8gmfq: {
      idea: "open-or-recorded", level: 1, options: [{ mistake: "add-chances" }, { mistake: "every-machine-changes" }, null],
      solution: ["All beams of the tilted machine are open, and they are joined again. Nothing holds the answer to which beam an atom took.", "So there is one end with three ways, and the amplitudes add. At 90° that is ¼ + ½ + ¼ = 1.", "The square of 1 is 1: all atoms arrive in +S and pass the last one."],
      sense: "It holds at every tilt. An open machine asks nothing, so it changes nothing.",
    },
    // Now spoil it. T is at 90° with all beams open, but some detector notes which beam each atom takes.
    "1ym415d": {
      idea: "open-or-recorded", level: 2,
      typed: [
        { value: 0, why: "That is right without the detector. With it the ways are different ends, and they can no longer cancel.", mistake: "overlooked-record", work: ["0.354 + 0 − 0.354 = 0"] },
        { value: 125, why: "That is one of the ways alone. The atoms can get there by +T and by −T.", mistake: "one-way-only", work: ["1,000 × ¼ × ½ = 125"] },
        { value: 500, why: "You took only the second step, the ½ from +T to 0S. But only a quarter of the atoms is in +T to begin with.", mistake: "skipped-step", work: ["1,000 × ½ = 500"] },
        { value: 333, why: "The three beams of S do not get equal shares. Follow each way.", mistake: "equal-shares", work: ["1,000 / 3 = 333"] },
      ],
      solution: ["The detector holds the answer to which beam it was. So the three ways lead to different ends, and we work with chances.", "By +T: ¼ × ½ = ⅛. By 0T: ½ × 0 = 0. By −T: ¼ × ½ = ⅛.", "Different ends, so add: ⅛ + 0 + ⅛ = ¼.", "Of 1,000 atoms that is 250."],
      sense: "Without the detector none would arrive. The detector pushes nobody. It only holds the answer.",
    },
    // An atom in the state φ has the amplitudes 0.6 for +S, 0.8 for 0S and 0 for −S.
    "1j0o3r6": {
      idea: "through-base-states", level: 1,
      typed: [
        { value: 0.7, why: "That is the amplitude ⟨χ | φ⟩. The chance is its square.", mistake: "amplitude-is-chance", work: ["0.3 + 0.4 + 0 = 0.7"] },
        { value: 0.25, why: "You squared the three products and then added. Nothing tells which base state the atom went through, so add first.", mistake: "add-chances", work: ["0.3² + 0.4² + 0² = 0.25"] },
        { value: 0.16, why: "That is the largest product alone, squared. Go through all three base states.", mistake: "one-way-only", work: ["0.8 × 0.5 = 0.4", "0.4² = 0.16"] },
        { value: 1.4, why: "You added the amplitudes of φ alone. They have to be multiplied by those of χ first.", mistake: "skipped-step", work: ["0.6 + 0.8 = 1.4"] },
      ],
      solution: ["The rule: ⟨χ | φ⟩ is the sum over the base states of ⟨χ | i⟩ ⟨i | φ⟩.", "By +S: 0.6 × 0.5 = 0.3. By 0S: 0.8 × 0.5 = 0.4. By −S: 0 × 0.707 = 0.", "Add: 0.3 + 0.4 + 0 = 0.7. That is the amplitude.", "Square: 0.7² = 0.49."],
      sense: "Both lists pass the test: 0.36 + 0.64 = 1, and 0.25 + 0.25 + 0.5 = 1.",
    },
    // Now shut only the middle beam of T, at 90° again.
    "1mf288g": {
      idea: "through-a-machine", level: 2,
      typed: [
        { value: 12.5, why: "You squared each way and then added. That is right only if something records the beam.", mistake: "add-chances", work: ["0.25² + 0.25² = 0.125"] },
        { value: 50, why: "That is the amplitude, or the share that gets past the wall. The chance to end in +S is the square of 0.5.", mistake: "amplitude-is-chance", work: ["0.25 + 0.25 = 0.5"] },
        { value: 6.25, why: "That is one of the two beams alone.", mistake: "one-way-only", work: ["0.25² = 0.0625"] },
        { value: 100, why: "That holds for a machine with all beams open. Here the middle one is shut, so the atoms do not all find back to +S.", mistake: "it-remembers", work: ["Nothing records the way, so all stay in +S."] },
      ],
      solution: ["Two ways are left: by +T and by −T.", "Each has the amplitude 0.5 × 0.5 = 0.25: in, and back to +S.", "Nothing records the way, so add first: 0.25 + 0.25 = 0.5.", "Square: 0.5² = 0.25, or 25 percent."],
      sense: "Half of the atoms get past the wall. A quarter end in +S and a quarter in −S, none in 0S, and that adds up to the half.",
    },
    // An atom is in the state +T, with T tilted by 90°. Is it also in one of the states +S, 0S and −S?
    "1im1cea": {
      idea: "state-or-bag", level: 1, options: [{ mistake: "already-there" }, null, { mistake: "little-needle" }],
      solution: ["If every atom were in one of the three, the beam would be a bag: a quarter in +S, half in 0S, a quarter in −S.", "Such a bag gives only 37.5 percent in +T, because each kind goes its own way.", "But atoms that came out of +T are found in +T again, all of them.", "So it is not a bag. Each atom has an amplitude for all three, and only a measurement with S puts it into one of them."],
      sense: "It is like a direction: northeast is not \"north or east, we do not know which\". It is made of both.",
    },
    // Which of these can wipe out what you know about an atom's S state?
    ub3824: {
      idea: "last-answer", level: 2, options: [null, { mistake: "every-machine-changes" }, { mistake: "every-machine-changes" }],
      solution: ["What wipes out an answer is a new answer to another question.", "Finding out the T beam gives such an answer. After that the atom is in a state of T, and S has only chances.", "A T machine with all beams open gives no answer. The three ways add up to the old state.", "Measuring S again gives an answer, but it is the same one."],
      sense: "It is not a matter of how strong the magnets are, but of whether anything in the world holds a new answer.",
    },
  },
};
