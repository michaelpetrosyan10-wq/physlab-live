/** The coach for "Sorting atoms". See README.md in the folder above. */
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { num, PEOPLE, plus, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "little-needle", habit: "picture", name: "Pictured a little needle",
    thinking: "You probably pictured the atom as a tiny compass needle. A needle can point anywhere, and if it lies sideways, neither end wins and it flies straight through. That works for every magnet you've ever held.",
    why: [
      "But needles would smear the beam out. One that leans by 45° would land partway up, between two spots. On the real plate there's nothing between the spots, whatever the angle. Each atom lands in one of three places.",
      "At 90° every needle would go through the middle. When we count atoms, a quarter go up, half go through the middle and a quarter go down. Only the average agrees with the needle, because as many go up as down.",
    ],
    fix: "Save the needle for the average of many atoms. For a single atom, ask for the chance of each of the three beams.",
    always: "Three spots, nothing between. The needle is only the average.",
  },
  {
    id: "equal-shares", habit: "names", name: "Took it for equal shares",
    thinking: "There are three possibilities, and nobody can say which one it will be. With a fair die that means equal chances, so a third for each feels natural.",
    why: [
      "But not knowing isn't the same as equally likely. You don't know whether your next bus will be late, and that doesn't make it fifty-fifty.",
      "Turn the second machine just a tiny bit. Nearly all the atoms from the upper beam go up again, because the question has hardly changed. So the chances must depend on the tilt. With no tilt they're 100, 0 and 0 percent, and at a right angle they're 25, 50 and 25.",
    ],
    fix: "Get the amplitude for each beam from the tilt and square it. Then check that the three chances add up to 1.",
    always: "Unknown doesn't mean equal. The tilt decides the chances.",
  },
  {
    id: "evenly-with-angle", habit: "scaling", name: "Let it grow evenly",
    thinking: "It seems fair that twice the angle has twice the effect, or that 60°, a third of the way to 180°, moves a third of the atoms over. A straight line is the first thing most of us try.",
    why: [
      "Look at the curve near zero, though. It starts out flat. A tilt of 10° costs the upper beam fewer than 2 atoms in 100. And at 90°, halfway to 180°, only a quarter are left instead of half.",
      "That's because the chance is the square of an amplitude, and the amplitude itself follows the cosine. The cosine is already curved, and squaring it doesn't make it straight.",
    ],
    fix: "Take it in order: first the cosine of the tilt, then the amplitude, then the square.",
    always: "Cosine, amplitude, square. Never a share of the angle.",
  },
  {
    id: "already-there", habit: "everyday", name: "It had the answer all along",
    thinking: "A coin under a cup shows heads or tails before you look. So it seems that an atom from T must already be up, middle or down for S, and the machine just finds out which. Everything we can hold works that way.",
    why: [
      "We can test it, though. Send 1,000 atoms from +S through a T at 90°. With only the upper beam open, 125 of them end up in 0S, and with only the lower beam open it's 125 again. If each atom had really taken one of the beams, opening both would give 250.",
      "But when both are open and nothing records the path, none arrive. No hidden answer could do that, because opening another door never brings fewer visitors.",
    ],
    fix: "Say “it has an amplitude for each one” instead of “it's one of them, and I don't know which.”",
    always: "Before you ask, there are amplitudes and no answer.",
  },
  {
    id: "it-remembers", habit: "everyday", name: "Thought that the atom remembers",
    thinking: "Every atom here was once in a known state. If you sort blond people by height, they're still blond afterward, so it seems the first answer must still be in the atom somewhere.",
    why: [
      "Let's count. Send 1,600 atoms from +S through the middle beam of a T tilted by 60°. Of the 600 that pass, a machine like S finds only 225 in +S. The others turn up in 0S and −S, even though they were all +S before.",
      "If you start with 0S instead, the atoms that pass split up in exactly the same shares. So nobody behind the filter can find out where an atom came from. The new answer has replaced the old one.",
    ],
    fix: "Ask which question was answered last. The atom is in the state of that answer, and nothing older counts.",
    always: "Only the last answer counts. The older ones are gone.",
  },
  {
    id: "every-machine-changes", habit: "cause", name: "Thought that every machine changes them",
    thinking: "The atom flies through strong magnets and gets pushed up and down. It's natural to think it can't come out the same after that, or that looking twice is already enough to spoil something.",
    why: [
      "But a push doesn't wipe out an answer. Only a new answer does. In a machine with all beams open, the atom is moved apart and brought back, and in the end nobody can say which beam it took. No question was answered, and all the +S atoms are still in +S.",
      "Asking the same question twice doesn't change anything either. The second machine finds what the first one found, however strong its magnets are.",
    ],
    fix: "Ask whether anything in the world now holds the answer to a new question. If not, the atom is the way it was.",
    always: "No new answer, no change.",
  },
  {
    id: "add-chances", habit: "adding", name: "Added chances where amplitudes add",
    thinking: "Each open beam seems to bring its own atoms to the end. So you worked out what each one brings alone and added the results. With doors and visitors that would be exactly right.",
    why: [
      "Take two paths with the amplitudes 0.354 and −0.354. Each one alone brings 0.125, or one atom in eight. If you add those chances you get a quarter. But the amplitudes add up to zero, and in experiments the counter stays silent.",
      "A square has forgotten its sign. So if you square too early, you throw away exactly what decides whether the paths help each other or cancel.",
    ],
    fix: "If nothing tells the paths apart, add the amplitudes with their signs and square only the sum.",
    always: "No record? Add first, square last.",
  },
  {
    id: "overlooked-record", habit: "limits", name: "Overlooked the record",
    thinking: "All the beams are open and nothing is blocked, so it looks like the open machine that changes nothing. And a small detector that only watches seems too weak to matter.",
    why: [
      "The detector doesn't push, and it doesn't have to. It holds the answer to the question of which beam it was. So the three paths now lead to three different outcomes: one where the detector says upper, one where it says middle and one where it says lowest.",
      "Different outcomes don't interfere. With T at 90°, only 375 of 1,000 atoms are found in +S again, instead of all of them. Not reading the detector doesn't help, because the record is there anyway.",
    ],
    fix: "Ask whether anything at all, like a flash, a gas atom or a detector, could tell the paths apart afterward. If so, square each path and then add.",
    always: "A record makes different outcomes. Square each, then add.",
  },
  {
    id: "amplitude-is-chance", habit: "names", name: "Took the amplitude for the chance",
    thinking: "Finding the amplitude was the hard part, and it's often a number between 0 and 1. So it looks like a chance, and it feels like the answer.",
    why: [
      "Look at the table for 90°. The upper row is 0.5, 0.707, 0.5. If those were chances they'd add up to 1.7, and you'd get out far more atoms than you sent in. Their squares are 0.25, 0.5 and 0.25, and those add up to 1.",
      "Some amplitudes are even negative, and a chance of −0.707 doesn't mean anything. A square is never below zero.",
    ],
    fix: "Always square at the end. Then check that the chances for all the outcomes add up to 1.",
    always: "An amplitude isn't a chance yet. Square it.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign or a star",
    thinking: "You had the sizes right, but a sign got lost, or an i was treated like any other number. Signs never show up in the chances, so it's easy to think they don't matter.",
    why: [
      "They matter more than anything else. 0.25 + 0.5 + 0.25 is 1, so all the atoms arrive. 0.25 − 0.5 + 0.25 is 0, and none do. The sizes are the same, and only one sign is different.",
      "The star does the same kind of job. An arrow that points up, i, times itself is −1, but times its conjugate, −i, it's +1. Without the star, an atom wouldn't even be sure to be found in its own state.",
    ],
    fix: "Write down the sign of every number in the table before you multiply. When you go backward, turn every i into −i.",
    always: "Signs first, sizes second. Going back, i becomes −i.",
  },
  {
    id: "wrong-place", habit: "reading", name: "Took a number from the wrong place",
    thinking: "Several numbers here look alike, and two of them are easy to swap: row and column in the table, up and down in a tilted machine, start and end in a bracket that's read from right to left, or the shares of two groups.",
    why: [
      "Take the bracket ⟨0T | +S⟩. The start, +S, is on the right, and the end, 0T, is on the left. The end tells you the row, and the start tells you which number in that row.",
      "You can also test your reading on a machine that isn't tilted, with θ = 0. Its table has ones down the long diagonal, so every atom stays what it was. If your reading takes +S to −T there, you're looking in the wrong place.",
    ],
    fix: "Before you look, say it as a sentence: from this start to that end. The end picks the row, and the start picks the number in it.",
    always: "Read right to left, from start to end. The end is the row.",
  },
  {
    id: "one-way-only", habit: "part", name: "Counted only one path",
    thinking: "One beam stands out, or one kind of atom, and you worked with that. The others lead to the same end too, but they're easy to miss because each of them looks small.",
    why: [
      "If you block the other beams, the count changes, so they do take part. A path with the amplitude 0.25 brings only 6 atoms in 100 by itself. But together with a path of 0.5 it brings 56, and the 0.5 alone would have brought 25.",
      "The rule says to go through all the base states. For spin one that's three products, one for each open beam. A blocked beam gives zero, and only then may you leave it out.",
    ],
    fix: "Write one line for each open beam: amplitude in, amplitude out, product. If there are several kinds of atoms, write a line for each kind. Then put the lines together.",
    always: "One line for each path before you put them together.",
  },
  {
    id: "skipped-step", habit: "part", name: "Left out one of the steps",
    thinking: "There are several steps in a row, and the one you used feels like the whole answer. Whatever happens in the other steps is easy to lose sight of.",
    why: [
      "Follow the crowd. 1,000 atoms come in, and the first filter lets a quarter through, so now there are 250. If half of those pass the next one, 125 are left. The second filter never sees all 1,000 atoms, so you can't take half of 1,000.",
      "A filter can only take atoms away. So the number at the end can never be larger than the number behind any filter before it.",
    ],
    fix: "Start at the beginning and write down how many atoms are left after each machine, one line for each.",
    always: "Follow the crowd: a new number after every machine.",
  },
  {
    id: "order-does-not-matter", habit: "limits", name: "Took filters for sieves",
    thinking: "A sieve only holds things back. Two sieves in a row let the same grains through in either order, and a third can only take away more. It seems that filters for atoms should work the same way.",
    why: [
      "Order often matters, though. Try putting on your shoes first and then your socks. The two steps are the same, but the result isn't.",
      "A sieve doesn't change the grains. A filter for 0T does change the atom, and leaves it in 0T whatever it was before. With T at 90°, 1,000 atoms from +S give 500 behind “first +S, then 0T,” but only 250 behind “first 0T, then +S.”",
    ],
    fix: "Go through the machines in the order the atom meets them. In B A the first one, A, is on the right.",
    always: "First machine first. In symbols it's on the right.",
  },
  {
    id: "same-shares", habit: "names", name: "Same shares, so the same thing",
    thinking: "Two beams give the same counts in S, or the three chances haven't changed. If the counts are the same, it seems the atoms must be the same, and whatever is true for one beam should be true for the other.",
    why: [
      "But S is only one of many questions. Compare atoms that are all in +T, at 90°, with a bag that holds a quarter +S, half 0S and a quarter −S. In S both give the same counts. In T, all the atoms from the first beam come out in +T, but only 37.5% of the bag do.",
      "What S can't show you is the signs of the amplitudes, or whether there are any amplitudes at all. In a different machine the paths add up, and then the signs decide.",
    ],
    fix: "Ask what each atom is: one state with three amplitudes, or one of three states. And give the amplitudes with their signs, not only the shares.",
    always: "Equal shares in S prove little. Ask T as well.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "The number you found is true, and you do need it along the way. It took some work to get there, so it feels like the end.",
    why: [
      "Say in words what your number is. “0.36 is the chance” isn't “360 of 1,000 atoms” yet, and “cos θ is 0.5” isn't the angle yet, which is 60°.",
      "In this lesson there are four stops along the line: the amplitude, the chance, the number of atoms, and sometimes the state they're in. The question names one of them, and it's easy to get off one stop too soon.",
    ],
    fix: "Say what your number is, with a word and a unit, and compare that with the question.",
    always: "Amplitude, chance, number: which one is the question asking for?",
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
  { c: 0, s: 1, at: "by 90°" }, { c: 0.5, s: 0.866, at: "by 60°, with cos θ = 0.5 and sin θ = 0.866" }, { c: -0.5, s: 0.866, at: "by 120°, with cos θ = −0.5 and sin θ = 0.866" }, { c: 0.6, s: 0.8, at: "by an angle with cos θ = 0.6 and sin θ = 0.8" }, { c: 0.8, s: 0.6, at: "by an angle with cos θ = 0.8 and sin θ = 0.6" },
  { c: -0.6, s: 0.8, at: "by an angle with cos θ = −0.6 and sin θ = 0.8" }, { c: 0.28, s: 0.96, at: "by an angle with cos θ = 0.28 and sin θ = 0.96" }, { c: -0.28, s: 0.96, at: "by an angle with cos θ = −0.28 and sin θ = 0.96" }, { c: 0.96, s: 0.28, at: "by an angle with cos θ = 0.96 and sin θ = 0.28" },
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
const ATOMS = ["", "spin-one "] as const;

const tiltedChance: Idea = {
  id: "tilted-chance", name: "What a tilt does",
  spot: "Atoms from one beam of S enter a second sorter that's tilted by an angle, and you want to know how many go into each beam. Or you have the counts and want the tilt.",
  teach: [
    "Start with the two extremes. With no tilt, the second machine asks the same question, and all the atoms go up again. With half a turn, the machine is upside down, and what was up is now its lowest beam. Everything in between has to change smoothly from one to the other.",
    "The number that does this is (1 + cos θ)/2. It's 1 at 0°, ½ at 90° and 0 at 180°. That's the amplitude for “up again,” and its square is the chance: 1, then ¼, then 0. For the lowest beam the sign changes: (1 − cos θ)/2. The middle beam gets whatever is left, and that works out to sin² θ/2.",
    "Try it with cos θ = 0.6. The chance for up again is 0.8 squared, or 64%. For the lowest beam it's 0.2 squared, or 4%. For the middle it's 0.8 squared (that's sin² θ) and halved, or 32%. Together that's 100%, as it has to be.",
    "So what happened to the compass needle? Count +1, 0 or −1 for each atom, depending on its beam, and take the average: 0.64 − 0.04 = 0.6. That's the cosine. A big crowd of atoms leans just the way a needle would, even though not one of them does.",
  ],
  see: {
    demo: { plot: "spinone" },
    guess: "Atoms from the upper beam enter a machine tilted by 60°. How many go up again: two thirds, half, or a little more than half? Make a guess, then set the angle to 60. After that, find the angle where the middle beam gets as many atoms as the upper one.",
    saw: "At 60° you read 56% up, 38% in the middle and 6% down. The curves for up and middle cross near 70°, where each has 44%. After that the middle beam leads until about 110°, and then the lowest one takes over.",
  },
  plan: [
    "Which beam do the atoms come from, and which one is the question about?",
    "Find cos θ and put it into the formula for that beam.",
    "Square the amplitude to get the chance.",
    "If the question asks for a number of atoms, multiply by how many there are.",
    "Check that the three chances add up to 100%.",
  ],
  say: {
    ask: "If an atom is in the state “up,” why doesn't a tilted machine just find it a little less up?",
    points: ["The machine can give only three answers", "“A little less up” isn't one of them", "What changes with the tilt is the chance of each answer", "Only the average over many atoms leans smoothly"],
    model: "Because the machine has only three beams, and each atom comes out in one of them. There's no place for “a little less up.” What the tilt changes is the chances. If the tilt is small, nearly all the atoms go up again, and as it gets larger, more and more go to the middle or down. If I average over a huge number of atoms, the result does lean smoothly, just like a needle. But no single atom does that.",
  },
  step: "Turn the second machine",
  before: { lesson: "amplitudes", what: "that a chance is the square of an amplitude" },
  make: (r, level): Made | null => {
    const N = r.pick(CROWDS), what = `${r.pick(ATOMS)}atoms`;
    if (level === 1) {
      const t = r.pick([...TILTS, { c: 0.2, s: 0, at: "by an angle with cos θ = 0.2" }, { c: 0.4, s: 0, at: "by an angle with cos θ = 0.4" }, { c: -0.2, s: 0, at: "by an angle with cos θ = −0.2" }]), end = r.pick([0, 0, 1, 2] as const), P = table(t.c)[end][0] ** 2, v = N * P, angle = (Math.acos(t.c) * 180) / Math.PI;
      if (v < 1) return null;
      return {
        question: `${num(N)} ${what} from the upper beam of S enter a second sorter T, tilted ${t.at.split(" and sin")[0]}. The chance for ${T[end]} is ${FORMULA[end]}. On average, how many come out in ${T[end]}?`,
        right: { value: v, why: `The chance is ${worked(t.c, end)} = ${num(P)}, and ${num(P)} × ${num(N)} = ${count(v)}.` },
        wrong: [
          ...(end === 1 ? [miss(N * (1 - t.c * t.c), "stopped-early", "That's sin² θ. It still has to be halved, because the amplitude is sin θ/√2.", `1 − ${num(t.c * t.c)} = ${num(1 - t.c * t.c)}`, `× ${num(N)} = ${count(N * (1 - t.c * t.c))}`)] : [miss(N * Math.sqrt(P), "amplitude-is-chance", `${num(Math.sqrt(P))} is the amplitude. The chance is its square.`, `${num(Math.sqrt(P))} × ${num(N)} = ${count(N * Math.sqrt(P))}`)]),
          miss(N / 3, "equal-shares", "The three beams don't get equal shares. The tilt decides how much each one gets.", `${num(N)} / 3 = ${num(N / 3)}`),
          ...(end === 0 ? [miss(N * (1 - angle / 180), "evenly-with-angle", "The chance doesn't drop evenly as the angle grows.", `1 − ${num(angle)}/180 = ${num(1 - angle / 180)}`)] : []),
          ...(end === 1 && t.c === 0 ? [miss(N, "little-needle", "A needle lying sideways would go through the middle. These atoms do that only half of the time.", "They all fly straight through")] : []),
          miss(N * table(t.c)[2 - end][0] ** 2, "wrong-place", `That's the chance for ${T[2 - end]}. Check the sign in front of the cosine.`, `${worked(t.c, (2 - end) as Beam)} = ${num(table(t.c)[2 - end][0] ** 2)}`),
        ].filter((w) => w.value > 0),
        typed: { unit: "atoms", hint: end === 1 ? "sin² θ is 1 − cos² θ. Halve that, then take that share of the atoms." : "Work out the bracket, square it, and take that share of the atoms." },
        solution: [end === 1 ? `sin² θ = 1 − cos² θ = 1 − ${num(t.c * t.c)} = ${num(1 - t.c * t.c)}, and half of that is ${num(P)}.` : `The bracket is (1 ${plus(end === 0 ? t.c : -t.c)})/2 = ${num(Math.sqrt(P))}. Its square is ${num(P)}.`, `Of ${num(N)} atoms, that's ${num(P)} × ${num(N)} = ${count(v)} on average.`],
        sense: `The other two beams get ${T.map((name, i) => [name, table(t.c)[i][0] ** 2] as const).filter((_, i) => i !== end).map(([name, x]) => `${percent(x)} in ${name}`).join(" and ")}. With this one, that makes 100%.`,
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
          question: `This time, ${num(N)} ${what} come from the ${PLACE[start]} beam of S, so they're in ${S[start]}. T is tilted ${t.at}. For going from ${S[start]} to ${T[end]}, the table gives the amplitude ${formula}. On average, how many come out in ${T[end]}?`,
          right: { value: v, why: `The amplitude is ${num(A)}. Its square is ${num(A * A)}, and that share of ${num(N)} atoms is ${count(v)}.` },
          wrong: [
            miss(N * Math.abs(A), "amplitude-is-chance", "You used the amplitude as the share of the atoms. Square it first.", `${num(Math.abs(A))} × ${num(N)} = ${count(N * Math.abs(A))}`),
            miss(N * table(t.c)[end][0] ** 2, "wrong-place", `That's right for atoms from +S, but these come from ${S[start]}.`, `From +S: ${squared([table(t.c)[end][0]])} = ${num(table(t.c)[end][0] ** 2)}`),
            miss(N / 3, "equal-shares", "The shares aren't equal. They depend on the tilt.", `${num(N)} / 3 = ${num(N / 3)}`),
            ...(start === 1 && end !== 1 ? [miss(0, "little-needle", "A needle would stay in the middle. But as soon as T is tilted, some of these atoms go up and some go down.", "What starts in the middle stays there.")] : []),
          ],
          typed: { unit: "atoms", hint: "Work out the amplitude, square it, and take that share of the atoms." },
          solution: [`The amplitude from ${S[start]} to ${T[end]} is ${formula} = ${num(A)}.`, `The chance is its square: ${num(A * A)}.${A < 0 ? " Squaring gets rid of the minus sign." : ""}`, `${num(A * A)} × ${num(N)} = ${count(v)} atoms on average.`],
          sense: `From ${S[start]}, the three beams get ${BEAMS.map((i) => percent(table(t.c)[i][start] ** 2)).join(", ").replace(/, ([^,]*)$/, " and $1")}, which adds up to 100%.`,
          proof: () => N * tilted(t.c)[end][start] ** 2,
        };
      }
      const c = r.pick([0.8, 0.6, 0.5, 0.4, 0.2, -0.2, -0.4, -0.5, -0.6]), up = ((1 + c) / 2) ** 2, low = ((1 - c) / 2) ** 2, mid = (1 - c * c) / 2;
      // Atoms that are counted come in whole numbers.
      if (!whole(N * up) || !whole(N * low)) return null;
      if (kind === 1) return {
        question: `${num(N)} ${what} in +S enter a tilted sorter T, and ${count(N * up)} of them are counted in +T. What's the cosine of the tilt?`,
        right: { text: num(c), value: c, why: `The chance is ${count(N * up)} / ${num(N)} = ${num(up)}, so (1 + cos θ)/2 = √${num(up)} = ${num(Math.sqrt(up))}. That gives cos θ = ${num(c)}.` },
        wrong: [
          { text: num(Math.sqrt(up)), ...miss(Math.sqrt(up), "stopped-early", "That's the amplitude, (1 + cos θ)/2. Double it and subtract 1.", `√${num(up)} = ${num(Math.sqrt(up))}`) },
          { text: num(2 * up - 1), ...miss(2 * up - 1, "amplitude-is-chance", "You used the chance where the amplitude belongs. Take the square root first.", `2 × ${num(up)} − 1 = ${num(2 * up - 1)}`) },
          { text: num(up), ...miss(up, "stopped-early", "That's the chance. The cosine is inside the square, so you still have to get it out.", `${count(N * up)} / ${num(N)} = ${num(up)}`) },
          { text: num(-c), ...miss(-c, "wrong-place", "That goes with the lowest beam, where there's a minus sign in front of the cosine.", `1 − 2 × ${num(Math.sqrt(up))} = ${num(-c)}`) },
        ],
        solution: [`The chance for +T is ${count(N * up)} / ${num(N)} = ${num(up)}.`, `The amplitude is its square root, ${num(Math.sqrt(up))}, and that's the same as (1 + cos θ)/2.`, `So 1 + cos θ = ${num(2 * Math.sqrt(up))}, and cos θ = ${num(c)}.`],
        sense: `${up > 0.25 ? "More than a quarter went up, so the tilt is less than 90° and the cosine is positive." : "Less than a quarter went up, so the tilt is more than 90° and the cosine is negative."}`,
        proof: () => solve((x) => tilted(x)[0][0] ** 2 - up, -0.99, 0.99),
      };
      return {
        question: `${num(N)} ${what} in +S enter a tilted sorter T. ${count(N * up)} go into the upper beam and ${count(N * low)} into the lowest. Count +1 for each atom in the upper beam, 0 for the middle and −1 for the lowest. What's the average over all the atoms?`,
        right: { text: num(c), value: c, why: `(${count(N * up)} − ${count(N * low)}) / ${num(N)} = ${num(c)}. That's the cosine of the tilt.` },
        wrong: [
          { text: num((up - low) / (up + low)), ...miss((up - low) / (up + low), "one-way-only", "You divided by the atoms in the two outer beams only. The ones in the middle count too, with a zero each.", `${count(N * (up - low))} / ${count(N * (up + low))} = ${num((up - low) / (up + low))}`) },
          { text: num(up), ...miss(up, "one-way-only", "That leaves out the atoms in the lowest beam, and each of those counts −1.", `${count(N * up)} / ${num(N)} = ${num(up)}`) },
          { text: num(up + low), ...miss(up + low, "lost-sign", "Each atom in the lowest beam counts −1, not +1.", `(${count(N * up)} + ${count(N * low)}) / ${num(N)} = ${num(up + low)}`) },
          { text: "1, since they all come from +S", ...miss(1, "it-remembers", "In S, each of them would count +1. But T asks a different question and gets its own answers.") },
        ],
        solution: [`The upper beam contributes ${count(N * up)} × (+1), the lowest ${count(N * low)} × (−1), and the ${count(N * mid)} atoms in the middle contribute nothing.`, `Together that's ${count(N * up)} − ${count(N * low)} = ${count(N * (up - low))}.`, `Divide by all ${num(N)} atoms, and you get ${num(c)}.`],
        sense: `If a needle of length 1 leans by θ, its tip is at exactly this height, cos θ = ${num(c)}. The crowd behaves like a needle, even though no single atom does.`,
        proof: () => { const w = tilted(c); return w[0][0] ** 2 - w[2][0] ** 2; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const k = r.pick([2, 3, 4, 9, 16, 25, 36, 49, 64, 81, 100]), root = Math.sqrt(k), c = (root - 1) / (root + 1), angle = (Math.acos(c) * 180) / Math.PI;
      return {
        question: `Atoms in +S enter a tilted sorter T, and ${k} times as many come out in the upper beam as in the lowest. By how many degrees is T tilted?`,
        right: { value: angle, why: `The amplitudes have the ratio √${k} = ${num(root)}, so 1 + cos θ = ${num(root)} × (1 − cos θ). That gives cos θ = ${num(c)}, and θ = ${num(angle)}°.` },
        wrong: [
          miss((Math.acos((k - 1) / (k + 1)) * 180) / Math.PI, "amplitude-is-chance", `${k} is the ratio of the chances. For the amplitudes, take its square root.`, `cos θ = (${k} − 1)/(${k} + 1) = ${num((k - 1) / (k + 1))}`, `θ = ${num((Math.acos((k - 1) / (k + 1)) * 180) / Math.PI)}°`),
          miss(180 / (k + 1), "evenly-with-angle", "You split the half turn in the ratio of the counts, but the chances don't change evenly with the angle.", `180° / (${k} + 1) = ${num(180 / (k + 1))}°`),
          miss((Math.acos(-c) * 180) / Math.PI, "wrong-place", "That would put more atoms in the lowest beam. The upper one goes with 1 + cos θ.", `cos θ = ${num(-c)}`, `θ = ${num((Math.acos(-c) * 180) / Math.PI)}°`),
        ],
        typed: { unit: "degrees", hint: "Write both chances as squares. What's the ratio of the two amplitudes, (1 + cos θ)/2 and (1 − cos θ)/2?" },
        solution: [`Upper: ((1 + cos θ)/2)². Lowest: ((1 − cos θ)/2)². The first is ${k} times as big as the second.`, `Take the square root of both sides: 1 + cos θ = ${num(root)} × (1 − cos θ).`, `So cos θ × (1 + ${num(root)}) = ${num(root)} − 1, and cos θ = ${num(c)}.`, `The angle with this cosine is ${num(angle)}°.`],
        sense: "At 90° both beams get the same share. If the upper one gets more, the tilt has to be smaller than that.",
        proof: () => solve((a) => { const w = inTinyTilts((a * Math.PI) / 180, 200); return w[0][0] ** 2 - k * w[2][0] ** 2; }, 1, 179),
      };
    }
    if (kind === 1) {
      const m = r.pick([0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 6, 8]), c = (2 - m) / (2 + m), angle = (Math.acos(c) * 180) / Math.PI;
      return {
        question: `Atoms in +S enter a tilted sorter T. ${m === 1 ? "Just as many come out in the middle beam as in the upper one" : `The middle beam gets ${num(m)} times as many as the upper one`}. By how many degrees is T tilted? (The chances are sin² θ/2 and ((1 + cos θ)/2)², and sin² θ is (1 + cos θ)(1 − cos θ).)`,
        right: { value: angle, why: `Divide the two chances: 2 (1 − cos θ)/(1 + cos θ) = ${num(m)}. That gives cos θ = ${num(c)}, and θ = ${num(angle)}°.` },
        wrong: [
          miss((Math.acos((1 - m) / (1 + m)) * 180) / Math.PI, "stopped-early", "The 2 got lost. sin² θ is divided by 2 and the other square by 4, so there's a 2 left on top.", `(1 − cos θ)/(1 + cos θ) = ${num(m)}`, `θ = ${num((Math.acos((1 - m) / (1 + m)) * 180) / Math.PI)}°`),
          miss(90, "little-needle", "At a right angle the middle beam gets twice as many as the upper one, but not all of them.", "Lying sideways, so 90°"),
          miss((90 * m) / 2, "evenly-with-angle", "At 90° the ratio is 2, but it doesn't grow evenly from zero.", `90° × ${num(m)} / 2 = ${num((90 * m) / 2)}°`),
        ].filter((w) => w.value < 180),
        typed: { unit: "degrees", hint: "Divide the chance for the middle beam by the chance for the upper one. One bracket 1 + cos θ cancels." },
        solution: ["Divide middle by upper: (sin² θ/2) ÷ ((1 + cos θ)²/4) = 2 sin² θ/(1 + cos θ)².", "sin² θ is (1 + cos θ)(1 − cos θ), so one bracket cancels and leaves 2 (1 − cos θ)/(1 + cos θ).", `This is ${num(m)}, so 2 − 2 cos θ = ${num(m)} + ${num(m)} cos θ, and cos θ = ${num(2 - m)} / ${num(2 + m)} = ${num(c)}.`, `The angle is ${num(angle)}°.`],
        sense: `At 0° the middle beam is empty, and at 90° it gets twice as many as the upper one. ${m === 2 ? "So this must be a right angle." : `Here it gets ${num(m)} times as many, so the tilt is ${m < 2 ? "less" : "more"} than 90°.`}`.replace("gets 1 times as many", "gets just as many"),
        proof: () => solve((a) => { const w = inTinyTilts((a * Math.PI) / 180, 200); return w[1][0] ** 2 - m * w[0][0] ** 2; }, 1, 175),
      };
    }
    const k = r.pick([2, 3, 4, 5, 6, 9]), total = r.pick([90, 90, 60, 120, 180]), a = total / k, one = ((1 + Math.cos((a * Math.PI) / 180)) / 2) ** 2, v = 100 * one ** k, jump = 100 * ((1 + Math.cos((total * Math.PI) / 180)) / 2) ** 2;
    if (v < 1) return null;
    return {
      question: `Atoms in +S go through ${k} filters in a row. Each is tilted ${num(a)}° more than the one before, so the last one is tilted by ${total}°. Each filter passes only its own upper beam. What percent of the atoms get through all of them?`,
      right: { value: v, why: `For each step, the chance is ((1 + cos ${num(a)}°)/2)² = ${num(one, 4)}. For ${k} steps in a row, that's ${num(one, 4)}${raised(k)} = ${num(v / 100)}, or ${num(v)}%.` },
      wrong: [
        miss(jump, "skipped-step", `That's one single jump by ${total}°. But every filter asks its own question, and the atoms only have to get through one small tilt at a time.`, `((1 + cos ${total}°)/2)² = ${num(jump / 100)}`),
        miss(100 * one, "stopped-early", `That's the share that gets through one filter, and there are ${k} of them.`, `${num(one, 4)} = ${num(100 * one)}%`),
        miss(100 * Math.sqrt(one) ** k, "amplitude-is-chance", "You multiplied the amplitudes and didn't square. Each filter gets a real answer from the atoms, so you need its chance.", `${num(Math.sqrt(one), 4)}${raised(k)} = ${num(Math.sqrt(one) ** k)}`),
      ],
      typed: { unit: "%", hint: "Behind each filter, the atoms are in that filter's state. What's the chance for the next small step?" },
      solution: [`Behind each filter, all the atoms are in its upper state. The next filter is tilted by only ${num(a)}° from there.`, `The chance to pass is ((1 + cos ${num(a)}°)/2)² = ${num(one, 4)}.`, `That happens ${k} times in a row, so multiply: ${num(one, 4)}${raised(k)} = ${num(v / 100)}.`, `That's ${num(v)}%.`],
      sense: `A single jump by ${total}° would let ${jump < 0.01 ? "nothing" : `only ${num(jump)}%`} through. The more small steps you turn the atoms in, the fewer you lose.`,
      proof: () => { const w = inTinyTilts((a * Math.PI) / 180, 200)[0][0]; let left = 100; for (let i = 0; i < k; i++) left *= w * w; return left; },
    };
  },
};

const inARow: Idea = {
  id: "filters-in-a-row", name: "Filters in a row",
  spot: "Atoms go through one filter after another, each with only one beam open, and you want to know how many are left and what state they're in.",
  teach: [
    "Think of a museum where only some of the visitors get through each door, and everyone who does gets a new badge in exchange for the old one. The next guard looks only at the new badge. He has no idea which badge you wore before, and nobody can tell him.",
    "So work it out door by door. Say 1,600 atoms in +S come to a filter for 0T, tilted by 60°. 37.5% get through. That's 600 atoms, and all of them now wear the badge 0T. Then S asks its question again, and from 0T a quarter go to 0S. That's 150 atoms, and it would be a quarter of the 600 whatever badge they wore at the start.",
    "In symbols the chance is |⟨0S | 0T⟩|² × |⟨0T | +S⟩|². There's only one path, so it doesn't matter whether you square first or multiply first. That changes only when more than one beam is open.",
    "One thing seems strange at first. Put a filter for −S behind a filter for +S, and nothing gets through. Now put a tilted one between them, and suddenly some atoms arrive. That's because the one in the middle doesn't only take atoms away. It also hands out new badges.",
  ],
  see: {
    demo: { plot: "threebeams" },
    guess: "Block the upper beam and open the middle one: upper 0, middle 1, lower 0. Set what you count at the end to 1, which is up. Atoms from +S have to get through 0T and back into +S. At which tilt do the most arrive, and how many?",
    saw: "At 90°, and it's 25%, because half get into 0T and half of those come back to +S. The two curves are the same, since with one open beam there's only one path. At 0° nothing arrives, because an atom in +S is never found in 0T then.",
  },
  plan: [
    "Draw the machines in a row, and write the state after each filter.",
    "For each step, take the chance from the state before it to the state after it. Nothing older counts.",
    "Multiply the number of atoms by one chance after another.",
    "Check that the number never grows from one filter to the next.",
  ],
  say: {
    ask: "Two filters, +S and then −S, let nothing through. Why does a tilted filter between them let some atoms pass?",
    points: ["An atom in +S is never found in −S", "Behind the tilted filter it's in a state of T and no longer in +S", "From there it has some chance for each beam of S", "So the filter in the middle does more than take atoms away"],
    model: "Without it, an atom reaches the last filter in the state +S, and an atom in +S is never found in −S. The tilted filter asks a new question. Any atom that gets through is now in a state of T, and the old answer is gone. From that state it has some chance of being found in −S. So the middle filter doesn't only hold atoms back. It also changes the state of the ones that pass.",
  },
  step: "One step after another",
  before: { lesson: "probability", what: "that chances of steps in a row multiply" },
  make: (r, level): Made | null => {
    const t = r.pick(TILTS), N = r.pick(CROWDS), k = r.pick(BEAMS), start = r.pick(level === 1 ? ([0, 0, 1] as const) : BEAMS), end = r.pick(BEAMS), M = table(t.c), In = M[k][start] ** 2, out = M[k][end] ** 2, passed = N * In, v = passed * out;
    if (In < 0.03 || out < 0.03) return null;
    const row = (name: string) => `${count(N)} atoms in ${S[start]} meet a filter that passes only ${T[k]}${name}`;
    if (level === 1) return {
      question: `${row("")}. The chance to pass is ${num(In)}. Behind it there's another machine like S, where an atom in ${T[k]} comes out in ${S[end]} with a chance of ${num(out)}. How many atoms end up in ${S[end]}?`,
      right: { value: v, why: `${count(N)} × ${num(In)} = ${count(passed)} pass the filter, and ${count(passed)} × ${num(out)} = ${count(v)} of them end up in ${S[end]}.` },
      wrong: [
        miss(N * out, "skipped-step", `You started the last step with all ${count(N)} atoms, but only the ones that passed the filter are still there.`, `${count(N)} × ${num(out)} = ${count(N * out)}`),
        miss(passed, "stopped-early", `Those are the atoms behind the filter. S still has to sort them.`, `${count(N)} × ${num(In)} = ${count(passed)}`),
        end === start ? miss(N, "it-remembers", `They were all in ${S[start]} once. But the filter has asked a new question, and the old answer is gone.`, `All stay in ${S[start]}.`) : miss(0, "it-remembers", `It's true that they were never in ${S[end]}. But behind the filter, nothing is left of ${S[start]} either.`, `From ${S[start]} no atom gets into ${S[end]}.`),
      ],
      typed: { unit: "atoms", hint: "How many atoms get through the filter? Take the second share of those." },
      solution: [`The filter lets a share of ${num(In)} through: ${count(N)} × ${num(In)} = ${count(passed)}. They're now in the state ${T[k]}.`, `Of these, a share of ${num(out)} comes out in ${S[end]}: ${count(passed)} × ${num(out)} = ${count(v)}.`],
      sense: `The other ${count(passed - v)} atoms that passed the filter go into the other two beams of S.`,
      proof: () => { const w = tilted(t.c); return N * w[k][start] ** 2 * w[k][end] ** 2; },
    };
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind < 2) return {
        question: `${row(`. T is tilted ${t.at}`)}. Behind it there's another machine like S. How many atoms does it find in ${S[end]}? (From ${S[start]} to ${T[k]} the amplitude is ${num(M[k][start])}, and from ${T[k]} to ${S[end]} it's ${num(M[k][end])}.)`,
        right: { value: v, why: `The chances are ${num(M[k][start])}² = ${num(In)} and ${num(M[k][end])}² = ${num(out)}. So ${count(N)} × ${num(In)} × ${num(out)} = ${count(v)}.`.replace(/(^|\s)(−[\d.]+)²/g, "$1($2)²") },
        wrong: [
          miss(N * Math.abs(M[k][start] * M[k][end]), "amplitude-is-chance", "Those are amplitudes. Square them before you take a share of the atoms.", `${num(Math.abs(M[k][start]))} × ${num(Math.abs(M[k][end]))} = ${num(Math.abs(M[k][start] * M[k][end]))}`),
          miss(N * out, "skipped-step", "You left out the filter, which has already taken away some of the atoms.", `${count(N)} × ${num(out)} = ${count(N * out)}`),
          miss(passed, "stopped-early", "Those are all the atoms that pass the filter. S still splits them up among its beams.", `${count(N)} × ${num(In)} = ${count(passed)}`),
          end === start ? miss(N, "it-remembers", "The old answer is gone. The filter has put the atoms in a state of T.", `All stay in ${S[start]}.`) : miss(0, "it-remembers", "Behind the filter, the atoms are no longer in their old state.", `From ${S[start]} no atom gets into ${S[end]}.`),
        ],
        typed: { unit: "atoms", hint: "There are two steps. Square each amplitude, and take one share after the other." },
        solution: [`On the way in, the amplitude ${num(M[k][start])} gives the chance ${num(In)}, so ${count(N)} × ${num(In)} = ${count(passed)} atoms pass.`, `They're all in ${T[k]} now, and nothing older counts.`, `On the way out, the amplitude ${num(M[k][end])} gives the chance ${num(out)}, so ${count(passed)} × ${num(out)} = ${count(v)} atoms are found in ${S[end]}.`],
        sense: `Of the atoms that pass, you find ${listed(BEAMS.map((i) => `${percent(M[k][i] ** 2)} in ${S[i]}`))}. You'd get the same shares from any start.`,
        proof: () => { const w = tilted(t.c); return N * (w[k][start] * w[k][end]) ** 2; },
      };
      const other = r.pick(BEAMS.filter((i) => i !== start)), In2 = M[k][other] ** 2, first = passed * out, second = N * In2 * out;
      if (In2 < 0.03 || !whole(first) || !whole(passed) || !whole(N * In2)) return null;
      return {
        question: `T is tilted ${t.at}, and only its beam ${T[k]} is open. Behind it there's another machine like S. When you send in ${count(N)} atoms from ${S[start]}, that machine finds ${count(first)} of them in ${S[end]}. Now you send in ${count(N)} atoms from ${S[other]} instead. Their chance to get into ${T[k]} is ${num(In2)}, while before it was ${num(In)}. How many atoms does the last machine find in ${S[end]} now?`,
        right: { value: second, why: `Only the first step changes. Now ${count(N * In2)} atoms pass instead of ${count(passed)}, and the same share of them ends up in ${S[end]}: ${count(second)}.` },
        wrong: [
          miss(first, "stopped-early", "The share behind the filter is the same, but a different number of atoms gets through it.", `The same ${count(first)}`),
          miss((first * In) / In2, "wrong-place", "You turned the ratio upside down. The new chance belongs on top.", `${count(first)} × ${num(In)} / ${num(In2)} = ${num((first * In) / In2)}`),
          miss(N * In2, "skipped-step", "Those are the atoms that pass the filter. The last machine still has to sort them.", `${count(N)} × ${num(In2)} = ${count(N * In2)}`),
          ...(end === other ? [miss(N, "it-remembers", "The filter has wiped out the old answer.", `All stay in ${S[other]}.`)] : []),
        ],
        typed: { unit: "atoms", hint: "Behind the filter, all the atoms are alike. So what's different this time?" },
        solution: [`Behind the filter, all the atoms are in ${T[k]}, wherever they came from. So the last step gives the same share as before.`, `That share is ${count(first)} / ${count(passed)} = ${num(out)}.`, `Now ${count(N)} × ${num(In2)} = ${count(N * In2)} atoms pass the filter.`, `Take that share of them: ${count(N * In2)} × ${num(out)} = ${count(second)}.`],
        sense: "The shares at the end can't tell you where the atoms came from. Only the total changes.",
        proof: () => { const w = tilted(t.c); return N * w[k][other] ** 2 * w[k][end] ** 2; },
      };
    }
    const kind = r.int(0, 1), t2 = r.pick(TILTS.filter((x) => x !== t)), k2 = r.pick(BEAMS), W = table(t2.c);
    if (kind === 0) {
      // Three filters: T, then a second one like S, then T again.
      const mid = out, n1 = passed, n2 = n1 * mid, last = M[k2][end] ** 2, n3 = n2 * last;
      if (last < 0.03 || n3 < 5) return null;
      return {
        question: `${count(N)} atoms in ${S[start]} meet three filters. The first passes only ${T[k]}. The second is set like S and passes only ${S[end]}. The third is set like T again and passes only ${T[k2]}. T is tilted ${t.at}. The amplitudes are ${num(M[k][start])} from ${S[start]} to ${T[k]}, then ${num(M[k][end])}, then ${num(M[k2][end])}. On average, how many atoms get through all three?`,
        right: { value: n3, why: `The chances are ${num(In)}, ${num(mid)} and ${num(last)}. ${count(N)} × ${num(In)} × ${num(mid)} × ${num(last)} = ${count(n3)}.` },
        wrong: [
          miss(k2 === k ? n2 : 0, "it-remembers", k2 === k ? `They were in ${T[k]} before, but the filter for ${S[end]} wiped that out, so the third filter stops some of them.` : `An atom in ${T[k]} would never pass a filter for ${T[k2]}. But the second filter put these atoms in ${S[end]}, and from there some do.`, k2 === k ? "The third filter passes all of them." : "The third filter passes none of them."),
          ...(k2 === k ? [] : [miss(n2, "stopped-early", "Those are the atoms behind the second filter. The third one stops some more.", `${count(N)} × ${num(In)} × ${num(mid)} = ${count(n2)}`)]),
          miss(N * Math.abs(M[k][start] * M[k][end] * M[k2][end]), "amplitude-is-chance", "You multiplied amplitudes. The chances are their squares.", `${num(Math.abs(M[k][start]))} × ${num(Math.abs(M[k][end]))} × ${num(Math.abs(M[k2][end]))} = ${num(Math.abs(M[k][start] * M[k][end] * M[k2][end]))}`),
          miss(N * In * last, "skipped-step", "You left out the filter in the middle.", `${count(N)} × ${num(In)} × ${num(last)} = ${count(N * In * last)}`),
        ],
        typed: { unit: "atoms", hint: "Three steps, three chances. What state are the atoms in when they reach each filter?" },
        solution: [`First filter: ${num(M[k][start])} squared is ${num(In)}, so ${count(n1)} atoms pass. They're now in ${T[k]}.`, `Second filter: ${num(M[k][end])} squared is ${num(mid)}, so ${count(n2)} pass. They're now in ${S[end]}, and T is forgotten.`, `Third filter: ${num(M[k2][end])} squared is ${num(last)}, so ${count(n3)} pass, in the state ${T[k2]}.`],
        sense: "Each filter leaves fewer atoms. Without the middle one, the last would pass either all that reach it or none.",
        proof: () => { const w = tilted(t.c); return N * (w[k][start] * w[k][end] * w[k2][end]) ** 2; },
      };
    }
    // Work backward: how many had to be sent in, with a different tilt for a change.
    const pass = W[k2][start] ** 2, share = W[k2][end] ** 2, got = r.pick([20, 25, 40, 50, 80, 100, 120, 150, 200]), needed = got / (pass * share);
    if (pass < 0.03 || share < 0.03 || needed > 40000) return null;
    return {
      question: `An experiment needs ${got} atoms that start in ${S[start]}, pass a filter for ${T[k2]} and are then found in ${S[end]}. T is tilted ${t2.at}. The amplitudes are ${num(W[k2][start])} into the filter and ${num(W[k2][end])} from there to ${S[end]}. On average, how many atoms do you have to send in?`,
      right: { value: needed, why: `A share of ${num(pass)} × ${num(share)} = ${num(pass * share)} makes it all the way. So you need ${got} / ${num(pass * share)} = ${count(needed)} atoms.` },
      wrong: [
        miss(got / Math.abs(W[k2][start] * W[k2][end]), "amplitude-is-chance", "You divided by the amplitudes. Square them first.", `${got} / ${num(Math.abs(W[k2][start] * W[k2][end]))} = ${num(got / Math.abs(W[k2][start] * W[k2][end]))}`),
        miss(got / share, "skipped-step", "That's how many have to leave the filter. Even more have to enter it.", `${got} / ${num(share)} = ${num(got / share)}`),
        miss(got / pass, "skipped-step", `Only some of the atoms behind the filter are found in ${S[end]}. You left out that step.`, `${got} / ${num(pass)} = ${num(got / pass)}`),
      ],
      typed: { unit: "atoms", hint: "What share of the atoms makes it all the way through? Then work backward." },
      solution: [`Into the filter: ${num(W[k2][start])} squared is ${num(pass)}.`, `From there to ${S[end]}: ${num(W[k2][end])} squared is ${num(share)}.`, `Both have to happen, so the share is ${num(pass)} × ${num(share)} = ${num(pass * share)}.`, `For ${got} atoms to be that share, you have to send in ${got} / ${num(pass * share)} = ${count(needed)}.`],
      sense: `Check it going forward: ${count(needed)} × ${num(pass)} = ${count(needed * pass)} pass the filter, and × ${num(share)} that leaves ${count(needed * pass * share)}.`,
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
const SPIES = ["A flash of light at each beam shows which one the atom took", "The machine is filled with a thin gas, and each atom bumps into a gas atom on the way, which gives its beam away", "A small detector notes which beam each atom took, but nobody ever reads it"] as const;

const openOrRecorded: Idea = {
  id: "open-or-recorded", name: "Open beams, with or without a record",
  spot: "A tilted machine T has several open beams, and they rejoin. You're told whether anything records the beam, or you have to ask yourself.",
  teach: [
    "Imagine a letter that can reach you by three roads. If the post office stamps the road on the envelope, you can get three kinds of letters, and you count each kind separately. If there's no stamp there's only one kind, and all three roads had a part in it.",
    "Atoms work like that. A record makes three different outcomes, so you square each amplitude and add the chances. Without a record there's one outcome with three paths to it, so you add the amplitudes with their signs and then square the sum.",
    "Here it is with numbers. T is at 90°, and the atoms start in +S. The amplitudes to end up in 0S are 0.354 through the upper beam, 0 through the middle one and −0.354 through the lowest. With a record you get 0.125 + 0 + 0.125 = 0.25. Without one you get 0.354 + 0 − 0.354 = 0, and not a single atom arrives.",
    "And nobody has to read the stamp. It's enough that it's on the envelope.",
  ],
  see: {
    demo: { plot: "threebeams" },
    guess: "Leave the upper beam open, block the others, and count the middle beam at the end (2). At 90°, 12.5% arrive. Now open the lowest beam as well. By itself it would bring 12.5% too. What will you read with a record, and without one?",
    saw: "Without a record it's 0.0%, and with one it's 25.0%. Opening a second door emptied the counter! Now open all three and count the upper beam (1). Without a record you get 100.0% whatever the tilt, and with one you get 37.5% at 90°.",
  },
  plan: [
    "List the open beams. For each one, multiply the amplitude in by the amplitude out.",
    "Could anything in the world tell you afterward which beam it was?",
    "If not, add the products with their signs, then square the sum.",
    "If so, square each product, then add.",
    "If all beams are open and nothing is recorded, T might as well not be there.",
  ],
  say: {
    ask: "How can atoms stop arriving because I open one more beam?",
    points: ["With both beams open there are two paths to the same outcome", "Nothing tells them apart, so their amplitudes add", "One of them has a minus sign", "Together they give zero, though each alone would bring atoms"],
    model: "With one beam open there's one path, and its amplitude squared is some chance. With two open there are two paths to the same outcome, and nothing in the world tells which one it was. So the amplitudes add before we square. If they're equally long and have opposite signs, the sum is zero. The second beam doesn't block anything. Its amplitude points the other way and cancels the first one.",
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
        question: `Atoms in ${S[start]} fly through a tilted machine T. ${open.length === 3 ? "All its beams are open" : `Only its ${listed(open.map((k) => PLACE[k]))} beams are open`}, and they rejoin. ${record ? `${spy}.` : "Nothing records which beam an atom took."} The amplitudes to end up in ${S[end]} through the ${listed(open.map((k) => PLACE[k]))} beams are ${listed(ways.map(amp))}. How many of ${num(N)} atoms end up in ${S[end]}?`,
        right: { value: N * v, why: record ? `There's a record, so each path is an outcome of its own: ${squared(ways)} = ${num(v)}. Of ${num(N)} atoms, that's ${count(N * v)}.` : `Nothing tells the paths apart, so add first: ${summed(ways)} = ${amp(sum)}. The square is ${num(v)}, which makes ${count(N * v)} atoms.` },
        wrong: [
          miss(N * other, record ? "overlooked-record" : "add-chances", record ? "You added the amplitudes. But the record turns the paths into different outcomes, even if nobody reads it." : "You squared each path and then added. That's right only if something records the beam.", record ? `(${summed(ways)})² = ${num(sum * sum)}` : `${squared(ways)} = ${num(parts)}`),
          miss(N * big * big, "one-way-only", "That's only the strongest path, and it isn't the only one open.", `${squared([big])} = ${num(big * big)}`),
          miss(N * Math.abs(record ? Math.sqrt(parts) : sum), "amplitude-is-chance", "You left out the last square. The number of atoms goes with the chance.", `${amp(Math.abs(record ? Math.sqrt(parts) : sum))} × ${num(N)} = ${count(N * Math.abs(record ? Math.sqrt(parts) : sum))}`),
          ...(!record && ways.some((w) => w < 0) ? [miss(N * ways.reduce((a, b) => a + Math.abs(b), 0) ** 2, "lost-sign", "You dropped a minus sign. Paths with opposite signs work against each other.", `(${ways.map((w) => amp(Math.abs(w))).join(" + ")})² = ${num(ways.reduce((a, b) => a + Math.abs(b), 0) ** 2)}`)] : []),
        ],
        typed: { unit: "atoms", hint: "Could anything tell you afterward which beam it was? That decides whether you add first or square first." },
        solution: record ? ["Something holds the answer to which beam it was. So the paths lead to different outcomes.", `Square each: ${squared(ways)} = ${num(v)}.`, `Of ${num(N)} atoms, that's ${num(v)} × ${num(N)} = ${count(N * v)}.`] : ["Nothing holds the answer to which beam it was. So it's one outcome with several paths.", `Add the amplitudes: ${summed(ways)} = ${amp(sum)}.`, `The square is ${num(v)}, and × ${num(N)} that makes ${count(N * v)} atoms.`],
        sense: record ? `Without the record you'd get ${count(N * other)}.` : `With a record you'd get ${count(N * other)}.`,
        proof: () => N * (record ? recorded(t.c, start, open, end) : throughT(t.c, start, open)[end] ** 2),
      };
    }
    if (level === 2) {
      const open = r.pick([[0, 1], [0, 2], [1, 2], [0, 1, 2], [0, 1, 2]] as const), ways = open.map(way), sum = zero(ways.reduce((a, b) => a + b, 0)), parts = ways.reduce((a, b) => a + b * b, 0), v = record ? parts : sum * sum, all = open.length === 3;
      if (!record && all && (end !== start || r.chance(0.7))) return null;
      if (v < 0.01 || ways.filter((w) => Math.abs(w) > 0.01).length < 2) return null;
      const lines = open.map((k, i) => `${T[k]}: ${num(M[k][start])} × ${inBrackets(M[k][end])} = ${amp(ways[i])}`);
      return {
        question: `T is tilted ${t.at}. ${all ? "All its beams are open and rejoin" : `Its ${PLACE[([0, 1, 2] as const).find((k) => !(open as readonly Beam[]).includes(k))!]} beam is blocked, and the other two are open and rejoin`}. ${record ? `${spy}.` : "Nothing records the path."} Atoms come in from ${S[start]}. Their amplitudes to ${listed(open.map((k) => T[k]))} are ${listed(open.map((k) => num(M[k][start])))}, and from there on to ${S[end]} they're ${listed(open.map((k) => num(M[k][end])))}. What percent of the atoms end up in ${S[end]}?`,
        right: { value: 100 * v, why: `${lines.join(", ")}. ${record ? `With a record, square each and add: ${num(v)}.` : `Without a record, add to get ${amp(sum)}, then square: ${num(v)}.`}` },
        wrong: [
          miss(100 * (record ? sum * sum : parts), record ? "overlooked-record" : "add-chances", record ? "You added first and then squared. But there's a record of each atom's beam." : "You squared each path separately, but nothing tells the paths apart.", record ? `(${summed(ways)})² = ${num(sum * sum)}` : `${squared(ways)} = ${num(parts)}`),
          miss(100 * Math.max(...ways.map((w) => w * w)), "one-way-only", "That's only one of the paths. Every open beam counts.", `${num(Math.max(...ways.map((w) => w * w)))}`),
          miss(100 * ways.reduce((a, b) => a + Math.abs(b), 0) ** 2, "lost-sign", "You lost a minus sign. The signs decide whether the paths help each other or cancel.", `(${ways.map((w) => amp(Math.abs(w))).join(" + ")})²`),
          miss(100 * Math.abs(record ? Math.sqrt(v) : sum), "amplitude-is-chance", "You left out the last square.", `${amp(Math.abs(record ? Math.sqrt(v) : sum))}`),
        ].filter((w) => w.value <= 100.01),
        typed: { unit: "%", hint: "Write one line for each open beam: in times out. Then decide whether to add first or square first." },
        solution: [`Write one line for each open beam: ${lines.join("; ")}.`, record ? "Something records the beam. So these are different outcomes, and we square each path separately." : "Nothing records the beam. So these are paths to one outcome, and the amplitudes add.", record ? `${squared(ways)} = ${num(v)}, or ${percent(v)}.` : `${summed(ways)} = ${amp(sum)}, and its square is ${num(v)}, or ${percent(v)}.`],
        sense: !record && all ? "With all beams open and no record, T hasn't asked anything, so all the atoms are still in their old state." : record ? `Without the record you'd get ${percent(sum * sum)}.` : `With a record you'd get ${percent(parts)}.`,
        proof: () => 100 * (record ? recorded(t.c, start, open, end) : throughT(t.c, start, open)[end] ** 2),
      };
    }
    const kind = r.int(0, 2), ways = BEAMS.map(way), parts = ways.reduce((a, b) => a + b * b, 0), clean = start === end ? 1 : 0;
    if (kind === 0) {
      const share = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), v = (share / 100) * parts + (1 - share / 100) * clean;
      if (v < 0.01) return null;
      return {
        question: `All beams of T are open and rejoin. T is tilted ${t.at}. A weak lamp shines on them, and ${share}% of the atoms scatter a photon that gives away their beam. The others pass unseen. The amplitudes from ${S[start]} to ${S[end]} through the three beams are ${listed(ways.map(amp))}. What percent of the atoms from ${S[start]} are found in ${S[end]}?`,
        right: { value: 100 * v, why: `Seen: ${squared(ways)} = ${num(parts)}. Unseen: ${clean === 1 ? "the paths add up to 1, so all of them" : "the paths add up to 0, so none of them"}. ${share}% of the first plus ${100 - share}% of the second makes ${percent(v)}.` },
        wrong: [
          miss(100 * parts, "one-way-only", `That's right for the atoms that were seen. But ${100 - share}% of all the atoms left no record.`, `${squared(ways)} = ${num(parts)}`),
          miss(100 * clean, "overlooked-record", `That's right for the atoms that passed unseen. But ${share}% of all the atoms left a record.`, `(${summed(ways)})² = ${clean}`),
          miss((share / 100) * parts * 100, "one-way-only", "You left out the atoms that weren't seen.", `${num(share / 100)} × ${num(parts)} = ${num((share / 100) * parts)}`),
          miss(100 * ((1 - share / 100) * parts + (share / 100) * clean), "wrong-place", "You swapped the two groups. The atoms that were seen are the ones with a record.", `${num(1 - share / 100)} × ${num(parts)}${clean ? ` + ${num(share / 100)}` : ""}`),
        ],
        typed: { unit: "%", hint: "There are two groups of atoms. Which rule holds for each one? Then take the shares." },
        solution: [`There are two groups of atoms. ${share}% left a record and ${100 - share}% didn't.`, `With a record, the paths are different outcomes: ${squared(ways)} = ${num(parts)}.`, `Without one, add first: ${summed(ways)} = ${clean}, and its square is ${clean}.`, `Together that's ${num(share / 100)} × ${num(parts)} + ${num(1 - share / 100)} × ${clean} = ${num(v)}, or ${percent(v)}.`],
        sense: "The weaker the lamp, the more of the old state survives. But any atom that was seen has lost it completely.",
        proof: () => share * recorded(t.c, start, BEAMS, end) + (100 - share) * throughT(t.c, start, BEAMS)[end] ** 2,
      };
    }
    if (kind === 1) {
      const spied = r.pick(BEAMS), rest = BEAMS.filter((k) => k !== spied), together = zero(rest.reduce((a: number, k) => a + ways[k], 0)), v = ways[spied] ** 2 + together * together;
      if (Math.abs(ways[spied]) < 0.05 || v < 0.01) return null;
      return {
        question: `All beams of T are open and rejoin. T is tilted ${t.at}. A detector watches only the ${PLACE[spied]} beam and clicks if an atom goes through it. The amplitudes from ${S[start]} to ${S[end]} through the upper, middle and lowest beams are ${listed(ways.map(amp))}. What percent of the atoms from ${S[start]} are found in ${S[end]}, with or without a click?`,
        right: { value: 100 * v, why: `A click means the ${PLACE[spied]} beam: ${squared([ways[spied]])} = ${num(ways[spied] ** 2)}. No click means one of the other two, and nothing tells you which: (${summed(rest.map((k) => ways[k]))})² = ${num(together * together)}. Together that's ${num(v)}.` },
        wrong: [
          miss(100 * parts, "add-chances", "You squared all three paths separately. But without a click, nothing tells the other two apart.", `${squared(ways)} = ${num(parts)}`),
          miss(100 * clean, "overlooked-record", "You added all three amplitudes. But hearing a click, or no click, tells the watched beam from the others.", `(${summed(ways)})² = ${clean}`),
          miss(100 * together * together, "one-way-only", "You left out the atoms that made the detector click. They arrive too.", `(${summed(rest.map((k) => ways[k]))})² = ${num(together * together)}`),
        ],
        typed: { unit: "%", hint: "There are two outcomes, a click and no click. Which paths lead to each one?" },
        solution: ["There are two outcomes: the detector clicked, or it didn't. Either one is a record.", `With a click there's only one path, ${amp(ways[spied])}, and its square is ${num(ways[spied] ** 2)}.`, `Without a click there are two paths, and nothing tells them apart. Add first: ${summed(rest.map((k) => ways[k]))} = ${amp(together)}, and its square is ${num(together * together)}.`, `The outcomes are different, so add the chances: ${num(v)}, or ${percent(v)}.`],
        sense: "A silent detector tells you something too: the atom wasn't there. But it can't tell you which of the other two beams it took.",
        proof: () => 100 * (throughT(t.c, start, [spied])[end] ** 2 + throughT(t.c, start, rest)[end] ** 2),
      };
    }
    if (end !== start) return null;
    const lost = N * (1 - parts);
    return {
      question: `${num(N)} atoms in ${S[start]} go through a T with all its beams open, tilted ${t.at}. The beams rejoin with no record, and a last machine finds all the atoms in ${S[start]}. Now somebody switches on a detector that notes the beam of each atom. The chances from ${S[start]} to the three beams of T are ${listed(BEAMS.map((k) => num(M[k][start] ** 2)))}, and they're the same on the way back. How many fewer atoms does the last machine find in ${S[start]} now?`,
      right: { value: lost, why: `With the record, the chances add: ${BEAMS.map((k) => `${num(M[k][start] ** 2)}²`).join(" + ")} = ${num(parts)}. So ${count(N * parts)} are found and ${count(lost)} are missing.` },
      wrong: [
        miss(N * parts, "stopped-early", "That's how many are still found there. The question asks how many are missing.", `${num(parts)} × ${num(N)} = ${count(N * parts)}`),
        miss(0, "overlooked-record", "The detector doesn't have to push the atoms. It's enough that it holds the answer.", "All beams are open, so nothing changes."),
        miss(N * (1 - M[start][start] ** 4), "one-way-only", `You followed only one beam of T. The other two lead back to ${S[start]} as well.`, `${num(M[start][start] ** 2)}² = ${num(M[start][start] ** 4)}`),
      ],
      typed: { unit: "atoms", hint: "With a record, multiply chance in by chance out for each beam, then add. How many atoms are missing from the full number?" },
      solution: ["With the detector, the three beams are three different outcomes. So work with chances.", `For each beam, there and back: ${BEAMS.map((k) => `${num(M[k][start] ** 2)} × ${num(M[k][start] ** 2)} = ${num(M[k][start] ** 4)}`).join("; ")}.`, `Together that's ${num(parts)}. So ${count(N * parts)} atoms are found in ${S[start]}.`, `${num(N)} − ${count(N * parts)} = ${count(lost)} are missing. They've turned up in the other two beams.`],
      sense: "No atom was blocked, and none was pushed. The only change is that something wrote down the answer.",
      proof: () => N * (1 - recorded(t.c, start, BEAMS, start)),
    };
  },
};

const stateOrBag: Idea = {
  id: "state-or-bag", name: "One state, or a bag of states?",
  spot: "Somebody says that an atom is “really” in one of the states of S. Or two beams have the same chances in S, and you have to tell them apart.",
  teach: [
    "A gray wall and a wall of tiny black and white tiles look the same from far away. Walk up close, and they're completely different. In the same way, there are two very different things that both give “a quarter up, half in the middle, a quarter down.”",
    "The first is a bag. A quarter of the atoms are in +S, half are in 0S and a quarter are in −S, and you don't know which is which. The second is a single state, where every atom is in +T, tilted by 90°. Send either one into S and you count 25, 50 and 25 percent, so S can't tell them apart.",
    "But T can. If every atom is in +T, they all come out in +T. For the bag, you have to work out each kind separately: a quarter of the +S atoms go to +T, half of the 0S atoms do, and a quarter of the −S atoms do. That's ¼ × ¼ + ½ × ½ + ¼ × ¼ = ⅜, so it's 37.5% against 100%.",
    "What the bag has lost is the signs, which say how the three amplitudes fit together. To see them, you have to ask a question where the paths add up.",
  ],
  see: {
    demo: { plot: "threebeams" },
    guess: "Open all three beams of T and count the upper beam at the end (1). Look at 90°. One curve is for atoms that are still in one state, and the other is for a bag of atoms in +T, 0T and −T. Which is which?",
    saw: "Without a record it's 100.0%, so those atoms are still in one state, +S. With a record, the atoms behind T are a bag, each in one of the T states, and only 37.5% are found in +S. Between 0° and 180° the bag never gives 100%.",
  },
  plan: [
    "Were all the atoms prepared in the same way? Then it's one state, with an amplitude for each beam.",
    "Are there several kinds of atoms, or was the beam recorded? Then it's a bag.",
    "For a bag, work out the chance for each kind, multiply by its share, and add.",
    "For one state, add amplitudes first. In its own machine, it always gives the same answer.",
  ],
  say: {
    ask: "An atom in +T gives up, middle or down in S. So wasn't it already one of the three before, and we just didn't know which?",
    points: ["If each atom were one of the three, the beam would be a bag", "A bag gives different counts in T than the state +T does", "Atoms in +T are all found in +T, while a bag gives only 37.5% at 90°", "So the atom has an amplitude for each and isn't any one of them"],
    model: "If it were, the beam would be a bag with three kinds of atoms. I can work out what a bag does in the machine T: at 90°, only 37.5% would come out in +T. But if I test atoms that came out of +T, they all come out in +T again. So the beam isn't a bag like that. Each atom has an amplitude for all three, and it's in one of them only after S has asked its question.",
  },
  step: "Another set, just as good",
  make: (r, level): Made | null => {
    const t = r.pick(TILTS.slice(0, level === 1 ? 2 : 8)), M = table(t.c), N = r.pick([800, 1000, 1600, 2000, 4000, 10000]), end = r.pick(BEAMS), P = BEAMS.map((i) => M[end][i] ** 2), others = BEAMS.map((i) => `${num(P[i])} from ${S[i]}`);
    if (level === 1) {
      const bag = r.pick([[0.5, 0, 0.5], [0.5, 0.5, 0], [0, 0.5, 0.5], [0.25, 0.5, 0.25], [0.2, 0.2, 0.6], [0.6, 0.4, 0], [0.4, 0.2, 0.4], [0.1, 0.8, 0.1], [0.3, 0.3, 0.4], [0.25, 0.25, 0.5]] as const), v = N * BEAMS.reduce((sum: number, i) => sum + bag[i] * P[i], 0), kinds = BEAMS.filter((i) => bag[i] > 0), top = Math.max(...kinds.map((i) => P[i]));
      if (v < 1) return null;
      return {
        question: `Somebody mixes atoms like marbles in a bag, with ${listed(kinds.map((i) => `${percent(bag[i])} in ${S[i]}`))}. ${num(N)} of them fly into a sorter T, tilted ${t.at.split(", with")[0]}. The chance for ${T[end]} is ${listed(others)}. On average, how many come out in ${T[end]}?`,
        right: { value: v, why: `Take each kind separately: ${kinds.map((i) => `${num(bag[i])} × ${num(P[i])}`).join(" + ")} = ${num(v / N)}, and of ${num(N)} atoms that's ${count(v)}.` },
        wrong: [
          miss((N * P.reduce((a, b) => a + b, 0)) / 3, "equal-shares", "You assumed equal numbers of the three kinds. This bag has its own shares.", `${num(N)} / 3 = ${num(N / 3)}`),
          miss(N * kinds.reduce((sum: number, i) => sum + Math.sqrt(bag[i]) * M[end][i], 0) ** 2, "same-shares", "You added amplitudes, as if this were one state. But these are different atoms, each in its own state, and different atoms don't interfere.", `(${summed(kinds.map((i) => Math.sqrt(bag[i]) * M[end][i]))})²`),
          miss(N * top, "one-way-only", "That's right for one kind of atom, but it isn't the only kind in the bag.", `${num(top)} × ${num(N)} = ${count(N * top)}`),
          miss(N * bag[end], "stopped-early", `Those are the atoms that are in ${S[end]} now. T asks a different question and sorts them all again.`, `${percent(bag[end])} of ${num(N)} = ${count(N * bag[end])}`),
        ],
        typed: { unit: "atoms", hint: "These are different atoms, so work out each kind separately. Then add the numbers." },
        solution: ["In a bag, each atom has its own state, and different atoms don't interfere. So count each kind separately.", `${kinds.map((i) => `${S[i]}: ${count(N * bag[i])} atoms × ${num(P[i])} = ${count(N * bag[i] * P[i])}`).join("; ")}.`, `Together that's ${kinds.map((i) => count(N * bag[i] * P[i])).join(" + ")} = ${num(v)}.`],
        sense: "The share that comes out is an average of the chances, so it lies between the smallest and the largest of them.",
        proof: () => { const w = tilted(t.c); let sum = 0; for (const i of BEAMS) sum += N * bag[i] * w[end][i] ** 2; return sum; },
      };
    }
    const mixed = P.reduce((a, p) => a + p * p, 0);
    if (level === 2) {
      const which = r.int(0, 1), other = r.pick(BEAMS.filter((i) => i !== end)), Q = BEAMS.map((i) => M[other][i] ** 2), cross = BEAMS.reduce((a: number, i) => a + P[i] * Q[i], 0);
      if (which === 0) return {
        question: `T is tilted ${t.at}. If you send atoms in ${T[end]} into S, you get ${listed(BEAMS.map((i) => `${percent(P[i])} in ${S[i]}`))}. Now somebody mixes a bag of atoms from S in exactly these shares, and ${num(N)} atoms from the bag fly into T. How many come out in ${T[end]}?`,
        right: { value: N * mixed, why: `Take each kind separately: ${P.map((p) => `${num(p)}²`).join(" + ")} = ${num(mixed)}. That's ${count(N * mixed)} of ${num(N)}, not all of them.` },
        wrong: [
          miss(N, "same-shares", `They'd all come out in ${T[end]} only if every atom were in that state. The bag gives the same shares in S, but it isn't the same thing.`, `(${summed(P)})² = 1`),
          miss(N * Math.max(...P), "one-way-only", "That's what one kind of atom gives, but it isn't the only kind in the bag.", `${num(Math.max(...P))} × ${num(N)} = ${count(N * Math.max(...P))}`),
          miss(N / 3, "equal-shares", "The three beams of T don't get equal shares.", `${num(N)} / 3 = ${num(N / 3)}`),
        ],
        typed: { unit: "atoms", hint: `Between an S state and ${T[end]}, the chance is the same in both directions. Take each kind separately.` },
        solution: [`The chance is the same in both directions. So from ${listed(S)} to ${T[end]} it's ${listed(P.map((p) => num(p)))}.`, `Multiply each chance by the share of that kind, and add: ${P.map((p) => `${num(p)} × ${num(p)}`).join(" + ")} = ${num(mixed)}.`, `Of ${num(N)} atoms, that's ${count(N * mixed)}.`],
        sense: `Atoms that really are in ${T[end]} would all come out there. So T can tell the state from the bag, even though S can't.`,
        proof: () => N * recorded(t.c, end, BEAMS, end),
      };
      if (cross < 0.01) return null;
      return {
        question: `T is tilted ${t.at}. In S, a beam gives ${listed(BEAMS.map((i) => `${percent(P[i])} in ${S[i]}`))}. Either all its atoms are in ${T[end]}, or it's a bag of atoms in the S states. You send ${num(N)} of the atoms into T. If it's the bag, how many come out in ${T[other]}? (From ${listed(S)}, the chances for ${T[other]} are ${listed(Q.map((q) => num(q)))}.)`,
        right: { value: N * cross, why: `Take each kind separately: ${BEAMS.map((i) => `${num(P[i])} × ${num(Q[i])}`).join(" + ")} = ${num(cross)}. That's ${count(N * cross)} atoms. If they were all in ${T[end]}, there'd be none.` },
        wrong: [
          miss(0, "same-shares", `That's right if all the atoms are in ${T[end]}, because the T states exclude each other. But a bag of S states gives some.`, `${T[end]} is never found in ${T[other]}.`),
          miss(N * mixed, "wrong-place", `That's the number for ${T[end]}. The question asks about ${T[other]}.`, `${P.map((p) => `${num(p)}²`).join(" + ")} = ${num(mixed)}`),
          miss(N / 3, "equal-shares", "A bag doesn't have to give equal shares. Work out each kind and use its share.", `${num(N)} / 3 = ${num(N / 3)}`),
        ],
        typed: { unit: "atoms", hint: "For a bag, multiply the chance for each kind by its share, and add." },
        solution: ["In the bag, each atom is in one of the S states. So take each kind separately.", `${BEAMS.map((i) => `${S[i]}: ${num(P[i])} × ${num(Q[i])} = ${num(P[i] * Q[i])}`).join("; ")}.`, `Together that's ${num(cross)}, and of ${num(N)} atoms it makes ${count(N * cross)}.`],
        sense: `So a single atom in ${T[other]} is enough to tell you that these weren't all in ${T[end]}.`,
        proof: () => N * recorded(t.c, end, BEAMS, other),
      };
    }
    const share = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), found = (share / 100) * 1 + (1 - share / 100) * mixed, who = r.pick(PEOPLE);
    if (r.chance(0.5)) return {
      question: `${who} has a beam of atoms that should all be in ${T[end]}, with T tilted ${t.at}. But some of them were disturbed on the way, and those are now a bag of S states, with the shares ${listed(P.map((p) => percent(p)))}. A test with T finds ${num(100 * found, 4)}% of all the atoms in ${T[end]}. What percent of the atoms are undisturbed?`,
      right: { value: share, why: `A bag like that gives only ${percent(mixed)} in ${T[end]}. If a share f is undisturbed, then f + (1 − f) × ${num(mixed)} = ${num(found, 4)}, and f = ${num(share / 100)}.` },
      wrong: [
        miss(100 * found, "stopped-early", `Some of the disturbed atoms land in ${T[end]} too, by chance. You have to take those out.`, `Found in ${T[end]}: ${num(100 * found, 4)}%`),
        miss(100 * (found - mixed), "stopped-early", `You subtracted what you'd find if every atom were disturbed. But only some are, so you still have to divide by 1 − ${num(mixed)}.`, `${num(found, 4)} − ${num(mixed)} = ${num(found - mixed)}`),
        miss(100 - share, "stopped-early", "That's the share of the disturbed atoms. The question asks for the others.", `1 − ${num(share / 100)} = ${num(1 - share / 100)}`),
      ],
      typed: { unit: "%", hint: `If every atom were disturbed, what percent would be found in ${T[end]}? And if none were?` },
      solution: [`The undisturbed atoms are all found in ${T[end]}.`, `For a bag with these shares it's ${P.map((p) => `${num(p)}²`).join(" + ")} = ${num(mixed)}.`, `Let f be the share of undisturbed atoms. Then f + (1 − f) × ${num(mixed)} = ${num(found, 4)}.`, `So f × (1 − ${num(mixed)}) = ${num(found, 4)} − ${num(mixed)}, and f = ${num(found - mixed)} / ${num(1 - mixed)} = ${num(share / 100)}. That's ${share}%.`],
      sense: "That's how you can check in a lab how pure a state is. Ask it its own question and count the wrong answers.",
      proof: () => solve((f) => f + (100 - f) * recorded(t.c, end, BEAMS, end) - 100 * found, 0, 100),
    };
    // A filter in front of the bag: open beams of T with a record, then T again.
    const v = found;
    return {
      question: `Atoms in ${T[end]} fly through a machine S whose beams are all open and rejoin. T is tilted ${t.at}. On the way, ${100 - share}% of the atoms hit a gas atom, which shows which beam of S they took. Then the atoms go into T once more. The shares in S are ${listed(P.map((p) => percent(p)))}. What percent of the atoms are found in ${T[end]} at the end?`,
      right: { value: 100 * v, why: `Without a hit, they're all still in ${T[end]}. With a hit they're a bag, and the share is ${P.map((p) => `${num(p)}²`).join(" + ")} = ${num(mixed)}. Together that's ${num(share / 100)} + ${num(1 - share / 100)} × ${num(mixed)} = ${num(v)}.` },
      wrong: [
        miss(100 * mixed, "every-machine-changes", `That's right for the atoms with a hit. But ${share}% passed with no record, and nothing has happened to them.`, `${P.map((p) => `${num(p)}²`).join(" + ")} = ${num(mixed)}`),
        miss(100, "overlooked-record", `That's right for the atoms that left no record. But ${100 - share}% did leave one.`, "All beams are open, so nothing changes."),
        miss(share, "one-way-only", `Some of the atoms with a hit are found in ${T[end]} too.`, `Only the ${share}% without a hit`),
      ],
      typed: { unit: "%", hint: "There are two groups. Without a record, the atoms are still in one state. With a record, they're a bag." },
      solution: [`${share}% leave no record. S hasn't asked them anything, so they're all still in ${T[end]}.`, `${100 - share}% leave a record. They're now a bag of S states with the shares ${listed(P.map((p) => num(p)))}.`, `The share of the bag that's found in ${T[end]} is ${P.map((p) => `${num(p)}²`).join(" + ")} = ${num(mixed)}.`, `Together that's ${num(share / 100)} + ${num(1 - share / 100)} × ${num(mixed)} = ${num(v)}, or ${percent(v)}.`],
      sense: "Without the gas it would be 100%. That's why machines like this need a very good vacuum.",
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
  spot: "You're given a state's amplitudes for +S, 0S and −S, and you want its amplitude or its chance for another state, or for the beams of another machine.",
  teach: [
    "Say you want to fly from one small town to another, and there's no direct flight. But there are three big airports, and every route goes through one of them. So two short lists tell you everything: how to get from your town to each airport, and how to get from each airport to your destination. Multiply along each route, and add up the routes.",
    "The base states are those airports. Each state φ has a list, its amplitudes for +S, 0S and −S, and so does each final state χ. Then ⟨χ | φ⟩ is the sum of three products. If φ has 0.6, 0.8, 0 and the other list is 0.8, 0.6, 0, the sum is 0.48 + 0.48 + 0 = 0.96, and the chance is 0.92. The two states are nearly the same.",
    "Change one sign, to 0.8, −0.6, 0, and you get 0.48 − 0.48 = 0. Those two exclude each other.",
    "Check how the second list is given. ⟨χ | i⟩ takes you from the airport to χ, so use it as it is. But the amplitudes of χ itself are ⟨i | χ⟩, which take you from χ to the airport. You're flying the other way, so take the conjugate of each one first: i becomes −i. Test it on φ itself with 0.6 and 0.8 i. With the star you get 0.36 + 0.64 = 1, as you should, and without it you don't.",
  ],
  see: {
    demo: { plot: "arrows" },
    guess: "The graph adds two arrows, each 1 long, and squares the sum, for every angle between them. A minus sign is a turn by 180°, and an i is a turn by 90°. What will the chance be if one of the arrows has a minus sign? And if it has an i? Compare with the straight line, where each arrow is squared separately.",
    saw: "At 0° the chance is 4, and at 180° it's 0. At 90° it's 2, right where the curve crosses the line, so two paths with an i between them neither help nor hurt each other. That's why the arrow 0.3 + 0.4 i has the square 0.3² + 0.4² = 0.25, while 0.3 + 0.4 without the i has the square 0.7² = 0.49.",
  },
  plan: [
    "Write the two lists one below the other: ⟨+S | φ⟩, ⟨0S | φ⟩, ⟨−S | φ⟩, and the same for the final state.",
    "If the final state is given by its own amplitudes ⟨i | χ⟩, put a star on each: i becomes −i.",
    "Multiply in pairs and add, with all the signs.",
    "Square the length of the sum. That's the chance.",
    "As a check, the squares in each list should add up to 1.",
  ],
  say: {
    ask: "Why is it enough to know three numbers for a spin-one atom, when I can tilt my machine to endlessly many angles?",
    points: ["The three S states are complete: every path goes through one of them", "For each tilt, the table gives the amplitudes from the S states to the T states", "Multiply and add, and you know what any tilted machine will find", "So the three numbers already hold all the answers"],
    model: "Because I can always imagine an open sorter S in between. It changes nothing, and then every path goes through +S, 0S or −S. My three numbers say how the atom gets there. How it goes on to a beam of the tilted machine is in the table, once and for all, for every atom. So I multiply in pairs and add. The three numbers hold the answer for every tilt, and I never have to measure the rest.",
  },
  step: "The rules of the game",
  before: { lesson: "algebra", what: "complex numbers as arrows, and that i × i is −1" },
  make: (r, level): Made | null => {
    const signs = (list: readonly number[]) => list.map((x) => x * (r.chance(0.3) ? -1 : 1)), who = r.pick(PEOPLE);
    if (level === 1) {
      const phi = signs(r.pick(UNITS)), chi = signs(r.pick(UNITS)), parts = phi.map((x, i) => x * chi[i]), sum = zero(parts.reduce((a, b) => a + b, 0)), v = sum * sum, plain = parts.reduce((a, b) => a + b * b, 0), bare = parts.reduce((a, b) => a + Math.abs(b), 0);
      if (v < 0.01 || v > 0.999 || parts.filter((x) => x !== 0).length < 2) return null;
      return {
        question: `An atom in the state φ has the amplitudes ${listed(phi.map((x, i) => `${num(x)} for ${S[i]}`))}. For a state χ, the amplitudes ⟨χ | i⟩ are ${listed(chi.map((x) => num(x)))}, in the same order. What's the chance of finding the atom in χ?`,
        right: { value: v, why: `${pairs(phi, chi)} = ${amp(sum)}, and its square is ${num(v)}.` },
        wrong: [
          miss(Math.abs(sum), "amplitude-is-chance", "That's the size of the amplitude. The chance is its square.", `${summed(parts)} = ${amp(sum)}`),
          miss(plain, "add-chances", "You squared the three products separately. Nothing tells you which base state the atom went through, so add first.", `${squared(parts)} = ${num(plain)}`),
          ...(bare > Math.abs(sum) + 0.01 ? [miss(bare * bare, "lost-sign", "You lost a minus sign along the way.", `(${parts.map((x) => amp(Math.abs(x))).join(" + ")})² = ${num(bare * bare)}`)] : []),
          miss(Math.max(...parts.map((x) => x * x)), "one-way-only", "That's only the largest product. Go through all three base states.", `${num(Math.max(...parts.map(Math.abs)))}² = ${num(Math.max(...parts.map((x) => x * x)))}`),
        ].filter((w) => w.value <= 1.0001),
        typed: { unit: "", hint: "Multiply in pairs, add the three products with their signs, then square." },
        solution: ["The atom gets from φ to χ through +S, 0S or −S. For each path, multiply the two amplitudes.", `${S.map((name, i) => `${name}: ${num(phi[i])} × ${inBrackets(chi[i])} = ${amp(parts[i])}`).join("; ")}.`, `Add them: ${summed(parts)} = ${amp(sum)}.`, `Square it: ${num(v)}.`],
        sense: v > 0.7 ? `${sum < 0 ? "If you flip every sign in one list, the two lists" : "The two lists"} are very similar, so the atom is found there most of the time.` : v < 0.1 ? "The products add up to very little, so the two states almost exclude each other." : "It's between 0 and 1, as every chance has to be.",
        proof: () => byLengths(phi.map(real), chi.map(real)),
      };
    }
    if (level === 2) {
      const t = r.pick(TILTS), M = table(t.c), kind = r.int(0, 2);
      if (kind === 0) {
        const phi = signs(r.pick(UNITS)), end = r.pick(BEAMS), parts = phi.map((x, i) => x * M[end][i]), sum = zero(parts.reduce((a, b) => a + b, 0)), v = sum * sum, flip = zero(phi.reduce((a, x, i) => a + x * M[i][end], 0)), plain = parts.reduce((a, b) => a + b * b, 0);
        if (v < 0.01) return null;
        return {
          question: `For the states of S, an atom has the amplitudes C₊ = ${num(phi[0])}, C₀ = ${num(phi[1])} and C₋ = ${num(phi[2])}. ${who} works with a machine T, tilted ${t.at}. The table's row for ${T[end]} is ${listed(M[end].map((x) => num(x)))}. What's the chance that ${who} finds the atom in ${T[end]}?`,
          right: { value: v, why: `Multiply the row by the three amplitudes and add: ${pairs(M[end], phi)} = ${amp(sum)}. Its square is ${num(v)}.` },
          wrong: [
            miss(Math.abs(sum), "amplitude-is-chance", "That's the size of the new amplitude. Square it.", `${summed(parts)} = ${amp(sum)}`),
            miss(plain, "add-chances", "You squared the three products first. They're three paths to one outcome, so add first.", `${squared(parts)} = ${num(plain)}`),
            miss(flip * flip, "wrong-place", `You used the column. That's for the way back, from ${T[end]} to the states of S.`, `${pairs(M.map((row) => row[end]), phi)} = ${amp(flip)}`),
            miss(phi[end] ** 2, "same-shares", `That's the chance for ${S[end]}. T asks a different question.`, `${squared([phi[end]])} = ${num(phi[end] ** 2)}`),
          ],
          typed: { unit: "", hint: "Three paths lead there, one through each state of S. Multiply the row by the three amplitudes, add, then square." },
          solution: [`Every path to ${T[end]} goes through +S, 0S or −S. The row for ${T[end]} holds the amplitudes from each of them.`, `${phi.map((x, i) => `${num(M[end][i])} × ${inBrackets(x)} = ${amp(parts[i])}`).join("; ")}.`, `Add them: ${summed(parts)} = ${amp(sum)}. That's the amplitude for ${T[end]}.`, `Square it: ${num(v)}.`],
          sense: "It's the same atom in the same state. Only the question has changed.",
          proof: () => { const w = tilted(t.c); return byLengths(phi.map(real), w[end].map(real)); },
        };
      }
      if (kind === 1) {
        const [a, b, c] = r.pick(UNITS.filter((u) => u.every((x) => x > 0))), hide = r.pick(BEAMS), all = [a, b, c], given = BEAMS.filter((i) => i !== hide), rest = 1 - given.reduce((sum: number, i) => sum + all[i] ** 2, 0), first = all[given[0]] ** 2, second = all[given[1]] ** 2, ask = r.chance(0.5);
        return {
          question: `A spin-one atom has an amplitude of length ${num(all[given[0]])} for ${S[given[0]]} and one of length ${num(all[given[1]])} for ${S[given[1]]}. ${ask ? `How long is its amplitude for ${S[hide]}?` : `What's the chance that S finds it in ${S[hide]}?`}`,
          right: { value: ask ? Math.sqrt(rest) : rest, why: `The three chances add up to 1: 1 − ${num(first)} − ${num(second)} = ${num(rest)}.${ask ? ` The amplitude is the square root of that, ${num(Math.sqrt(rest))}.` : ""}` },
          wrong: [
            miss(Math.abs(1 - all[given[0]] - all[given[1]]), "amplitude-is-chance", "You made the amplitudes add up to 1, but it's their squares that do.", `1 − ${num(all[given[0]])} − ${num(all[given[1]])} = ${num(1 - all[given[0]] - all[given[1]])}`),
            ask ? miss(rest, "stopped-early", "That's the chance. The length of the amplitude is its square root.", `1 − ${num(first)} − ${num(second)} = ${num(rest)}`) : miss(Math.sqrt(rest), "stopped-early", "That's the length of the amplitude. The chance is its square.", `√${num(rest)} = ${num(Math.sqrt(rest))}`),
            miss(ask ? Math.sqrt(first + second) : first + second, "stopped-early", `That's for ${S[given[0]]} and ${S[given[1]]} together. The question asks for what's left.`, `${num(first)} + ${num(second)} = ${num(first + second)}`),
          ],
          typed: { unit: "", hint: "The atom has to be found in one of the three. What does that tell you about the squares?" },
          solution: [`The chances for ${S[given[0]]} and ${S[given[1]]} are ${num(all[given[0]])}² = ${num(first)} and ${num(all[given[1]])}² = ${num(second)}.`, "The three S states are complete, so the atom is always found in one of them. That's why the three chances add up to 1.", `That leaves ${S[hide]} with 1 − ${num(first)} − ${num(second)} = ${num(rest)}.${ask ? ` The amplitude has the length √${num(rest)} = ${num(Math.sqrt(rest))}.` : ""}`],
          sense: ask ? "This gives you only the length. To find its sign, or its direction as an arrow, you'd need another measurement." : "It's the same test as adding up the squares in a row of the table.",
          proof: () => { const left = solve((x) => x + first + second - 1, 0, 1); return ask ? Math.exp(Math.log(left) / 2) : left; },
        };
      }
      const [p, q] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), [d, e] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.707, 0.707], [0.5, 0.866], [0.96, 0.28]] as const), [i1, i2] = r.pick([[0, 1], [1, 2], [0, 2]] as const), v = (p * d) ** 2 + (q * e) ** 2;
      return {
        question: `An atom in φ has the amplitudes ${num(p)} for ${S[i1]}, ${num(q)} i for ${S[i2]} and 0 for ${S[3 - i1 - i2]}. (This i is the number whose square is −1.) For a state χ, the amplitudes ⟨χ | +S⟩, ⟨χ | 0S⟩ and ⟨χ | −S⟩ are ${listed(BEAMS.map((b) => (b === i1 ? num(d) : b === i2 ? num(e) : "0")))}. What's the chance of finding the atom in χ?`,
        right: { value: v, why: `The sum is ${num(p * d)} + ${num(q * e)} i, an arrow with one part across and one part up. The square of its length is ${num(p * d)}² + ${num(q * e)}² = ${num(v)}.` },
        wrong: [
          miss((p * d + q * e) ** 2, "lost-sign", "You left out the i and added the two as if they pointed the same way. They're at right angles.", `(${num(p * d)} + ${num(q * e)})² = ${num((p * d + q * e) ** 2)}`),
          miss(Math.abs((p * d) ** 2 - (q * e) ** 2), "lost-sign", "You squared with i × i = −1. For the square of the length, multiply the number by its conjugate, and that makes a plus.", `${num(p * d)}² − ${num(q * e)}² = ${num((p * d) ** 2 - (q * e) ** 2)}`),
          miss(Math.sqrt(v), "amplitude-is-chance", "That's the length of the arrow. The chance is its square.", `√${num(v)} = ${num(Math.sqrt(v))}`),
        ],
        typed: { unit: "", hint: "Draw the sum as an arrow: one part goes across, and the one with i goes up. How long is it?" },
        solution: [`${S[i1]}: ${num(p)} × ${num(d)} = ${num(p * d)}. ${S[i2]}: ${num(q)} i × ${num(e)} = ${num(q * e)} i.`, `The sum is the arrow ${num(p * d)} + ${num(q * e)} i: ${num(p * d)} across and ${num(q * e)} up.`, `By the Pythagorean theorem, the square of its length is ${num((p * d) ** 2)} + ${num((q * e) ** 2)} = ${num(v)}.`],
        sense: "At right angles, the two paths neither help nor hurt each other. You get the same result as with a record.",
        proof: () => byLengths([real(p), up(q)], [real(d), real(e)]),
      };
    }
    const kind = r.int(0, 1);
    if (kind === 0) {
      const mark = (list: readonly number[]): Arrow[] => list.map((x) => { const y = r.chance(0.3) ? -x : x; return r.chance(0.5) ? up(y) : real(y); });
      const phi = mark(r.pick(UNITS)), chi = mark(r.pick(UNITS)), parts = phi.map((a, i) => times(star(chi[i]), a)), bare = phi.map((a, i) => times(chi[i], a)), sum = together(parts), v = size2(sum), wrongSum = size2(together(bare)), plain = parts.reduce((a, b) => a + size2(b), 0);
      if (v < 0.01 || Math.abs(v - wrongSum) < 0.02 || parts.filter((a) => size2(a) > 0).length < 2 || !chi.some((a) => a.y !== 0)) return null;
      return {
        question: `Two states are given by their amplitudes for +S, 0S and −S. For φ they're ${listed(phi.map(show))}. For χ they're ${listed(chi.map(show))}. An atom has been prepared in φ. What's the chance of finding it in χ?`,
        right: { value: v, why: `To go to χ, you need the conjugates: ${listed(chi.map((a) => show(star(a))))}. Multiply in pairs and add to get ${show(sum)}, and the square of its length is ${num(v)}.` },
        wrong: [
          miss(wrongSum, "lost-sign", "You multiplied without the star. The amplitudes of χ take you from χ to the base states. To go the other way, every i has to become −i.", `The sum without the star: ${show(together(bare))}`),
          miss(plain, "add-chances", "You squared the three products separately, but they're three paths to one outcome.", `${parts.map((a) => num(size2(a))).join(" + ")} = ${num(plain)}`),
          miss(Math.sqrt(v), "amplitude-is-chance", "That's the length of the amplitude. Square it.", `√${num(v)} = ${num(Math.sqrt(v))}`),
        ],
        typed: { unit: "", hint: "⟨χ | φ⟩ is the sum of ⟨χ | i⟩ ⟨i | φ⟩, and ⟨χ | i⟩ is ⟨i | χ⟩ with a star." },
        solution: [
          "⟨χ | φ⟩ is the sum over the base states of ⟨χ | i⟩ ⟨i | φ⟩. You're given the ⟨i | χ⟩, so each one needs a star: i becomes −i.",
          `The conjugates are ${listed(chi.map((a) => show(star(a))))}.`,
          `Multiply in pairs: ${phi.map((a, i) => `${held(star(chi[i]))} × ${held(a)} = ${show(parts[i])}`).join("; ")}.`,
          `Add them: ${show(sum)}. The square of its length is ${num(v)}.`,
        ],
        sense: "You can test the star on φ itself. With it, the chance of finding φ in φ is always 1. Without it, mixing ordinary numbers and i's would spoil that.",
        proof: () => byLengths(phi, chi),
      };
    }
    const t = r.pick(TILTS), M = table(t.c), from = r.pick(BEAMS), [p, q] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.707, 0.707], [0.28, 0.96], [0.96, 0.28]] as const), other = r.pick(BEAMS.filter((i) => i !== from)), sign = r.sign(), end = r.pick(BEAMS);
    // A state given in T, asked for in S: down the column, with the third rule.
    const parts = [p * M[from][end], sign * q * M[other][end]], sum = parts[0] + parts[1], v = sum * sum, flipped = p * M[end][from] + sign * q * M[end][other];
    if (v < 0.01) return null;
    return {
      question: `${who} works with a machine T, tilted ${t.at}. For the T states, an atom has the amplitudes ${num(p)} for ${T[from]}, ${num(sign * q)} for ${T[other]} and 0 for ${T[3 - from - other]}. In the table, the row for ${T[from]} is ${listed(M[from].map((x) => num(x)))}, and the row for ${T[other]} is ${listed(M[other].map((x) => num(x)))}. What's the chance that a machine S finds the atom in ${S[end]}?`,
      right: { value: v, why: `Going back from ${T[from]} to ${S[end]}, the amplitude is ${num(M[from][end])}, and from ${T[other]} it's ${num(M[other][end])}. So ${num(p)} × ${inBrackets(M[from][end])} ${sign > 0 ? "+" : "−"} ${num(q)} × ${inBrackets(M[other][end])} = ${amp(sum)}, and its square is ${num(v)}.` },
      wrong: [
        miss(flipped * flipped, "wrong-place", `You used the row for ${T[end]}. But the atom starts in T and ends up in S, so you need the numbers for ${S[end]}, one from each of the two rows.`, `${num(p)} × ${inBrackets(M[end][from])} ${sign > 0 ? "+" : "−"} ${num(q)} × ${inBrackets(M[end][other])} = ${amp(flipped)}`),
        miss(parts[0] ** 2 + parts[1] ** 2, "add-chances", "You squared the two paths separately, but nothing records which T state the atom went through.", `${squared(parts)} = ${num(parts[0] ** 2 + parts[1] ** 2)}`),
        miss((Math.abs(parts[0]) + Math.abs(parts[1])) ** 2, "lost-sign", "You lost a minus sign.", `(${amp(Math.abs(parts[0]))} + ${amp(Math.abs(parts[1]))})²`),
        miss(Math.abs(sum), "amplitude-is-chance", "That's the size of the amplitude. Square it.", `${amp(Math.abs(sum))}`),
      ].filter((w) => w.value <= 1.0001),
      typed: { unit: "", hint: `There are two paths, through ${T[from]} and through ${T[other]}. The amplitude from a T state back to ${S[end]} is the same number as in the other direction.` },
      solution: [
        `The atom can get to ${S[end]} through ${T[from]} or through ${T[other]}.`,
        `For the way back from T to S, use the same table with start and end swapped. That means number ${end + 1} in each of the two rows, ${num(M[from][end])} and ${num(M[other][end])}. They're ordinary numbers, so the star changes nothing.`,
        `Multiply and add: ${num(p)} × ${inBrackets(M[from][end])} ${sign > 0 ? "+" : "−"} ${num(q)} × ${inBrackets(M[other][end])} = ${amp(sum)}.`,
        `Square it: ${num(v)}.`,
      ],
      sense: "You use a row to go there and a column to come back. That's what it means to flip the table over its long diagonal.",
      proof: () => { const back = inTinyTilts(-Math.acos(t.c)); return (p * back[end][from] + sign * q * back[end][other]) ** 2; },
    };
  },
};

const throughMachine: Idea = {
  id: "through-a-machine", name: "In, across and out again",
  spot: "There's a machine between the start and the end: a T with some beams blocked, a box described by its nine numbers, two machines in a row, or one that's swung around before the last question.",
  teach: [
    "You don't need to know what's inside a box. Nine questions are enough: put in +S, 0S or −S, and find the amplitude for +S, 0S or −S to come out. Write the answers in a square table. Whatever you send in later, the table tells you what comes out.",
    "What about two boxes in a row? The atom enters the first in j, comes out in some k, enters the second in k and leaves it in i. There are three choices for k, so multiply along each path and add. That's a row of the second box times a column of the first. The first box is written on the right, because we read from the right.",
    "A T with its middle beam blocked is a box like that, and its numbers come from the two paths that are left. At 90°, from +S back to +S, you get 0.5 × 0.5 through the upper beam and 0.5 × 0.5 through the lowest. That adds up to 0.5, and squared it's 25%.",
    "One box seems to do nothing at all. Swing the machine around the vertical by φ, and the three chances stay the same. Only the arrows turn, the first one forward by φ and the last one back by φ. But if you tilt the machine afterward, those arrows get added up, and then it shows. A swing by 180° between two tilts can turn every atom from up to down.",
  ],
  see: {
    demo: { plot: "threebeams" },
    guess: "Make a T with the upper and lowest beams open and the middle one blocked: set the sliders to 1, 0 and 1. Count the upper beam at the end (1). At 90° each open path has the amplitude 0.25. What percent do you expect?",
    saw: "It's 25.0% without a record, because 0.25 + 0.25 is 0.5, and its square is 0.25. With a record it's only 12.5%. Now count the middle beam (2). Without a record it's 0.0%, because the two paths have opposite signs and cancel.",
  },
  plan: [
    "Write the start on the right and the end on the left.",
    "Go through all the states the atom could have in between, with one line for each open path.",
    "Multiply along each line, then add the lines. Square last.",
    "With two machines, the first one goes on the right. Don't change the order.",
    "Add up the chances for every end. You can't get out more than went in.",
  ],
  say: {
    ask: "Why is a filter for +S followed by a filter for 0T not the same as the other way around?",
    points: ["A filter doesn't only hold atoms back, it leaves them in its own state", "The last filter decides the state they come out in", "The number that passes can be different too", "So B A and A B are different tables"],
    model: "Because each filter leaves the atoms in its own state. If 0T comes last, everything that gets out is in 0T, and if +S comes last, it's all in +S. The numbers are different too. Atoms from +S all pass a filter for +S if it comes first, and then half of them pass 0T, at 90°. The other way around, half are lost at 0T, and half of the rest are lost at +S, because by then they've forgotten that they were in +S. So the tables B A and A B aren't the same.",
  },
  step: "Any machine at all",
  make: (r, level): Made | null => {
    const who = r.pick(PEOPLE);
    if (level === 1) {
      const t = r.pick(TILTS), M = table(t.c), k = r.pick([[0, 2], [0, 1], [1, 2]] as const), start = r.pick(BEAMS), end = r.pick(BEAMS), ins = k.map((b) => round(M[b][start], 3)), outs = k.map((b) => round(M[b][end], 3)), ways = ins.map((x, i) => x * outs[i]), sum = ways[0] + ways[1], v = sum * sum, parts = ways[0] ** 2 + ways[1] ** 2;
      if (Math.min(...ways.map(Math.abs)) < 0.03 || v < 0.01) return null;
      return {
        question: `A tilted machine T has only its ${PLACE[k[0]]} and ${PLACE[k[1]]} beams open, and nothing records which one an atom takes. Atoms from ${S[start]} have the amplitudes ${num(ins[0])} and ${num(ins[1])} to get into these beams, and from there to ${S[end]} they're ${num(outs[0])} and ${num(outs[1])}. What percent of the atoms come out in ${S[end]}?`,
        right: { value: 100 * v, why: `${num(ins[0])} × ${inBrackets(outs[0])} + ${inBrackets(ins[1])} × ${inBrackets(outs[1])} = ${amp(sum)}, and ${squared([sum])} = ${num(v)}, or ${percent(v)}.` },
        wrong: [
          miss(100 * parts, "add-chances", "You squared each path and then added. That's right only if something records the beam.", `${squared(ways)} = ${num(parts)}`),
          miss(100 * Math.abs(sum), "amplitude-is-chance", "That's the amplitude for both paths together. The chance is its square.", `${summed(ways)} = ${amp(sum)}`),
          miss(100 * Math.max(...ways.map((w) => w * w)), "one-way-only", "That's only one of the two beams.", `${num(Math.max(...ways.map((w) => w * w)))}`),
          miss(100 * (Math.abs(ways[0]) + Math.abs(ways[1])) ** 2, "lost-sign", "You lost a minus sign. With opposite signs, the two paths work against each other.", `(${amp(Math.abs(ways[0]))} + ${amp(Math.abs(ways[1]))})²`),
        ].filter((w) => w.value <= 100.01),
        typed: { unit: "%", hint: "There are two paths. For each one, multiply in times out. Then add, and square last." },
        solution: [`Path 1: ${num(ins[0])} × ${inBrackets(outs[0])} = ${amp(ways[0])}. Path 2: ${num(ins[1])} × ${inBrackets(outs[1])} = ${amp(ways[1])}.`, `Nothing tells the two apart, so add: ${amp(sum)}.`, `Square it: ${num(v)}, or ${percent(v)}.`],
        sense: `The two open beams let in ${percent(ins[0] ** 2 + ins[1] ** 2)} of the atoms, so no more than that can come out.`,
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
          question: `Atoms in ${S[start]} fly through a box A and then through a box B. From ${S[start]}, box A gives the amplitudes ${listed(A.map((x) => num(x)))} for ${listed(S)}. Box B takes these three states to ${S[end]} with the amplitudes ${listed(B.map((x) => num(x)))}. The other atoms are lost inside. What's the chance that an atom comes out in ${S[end]}?`,
          right: { value: v, why: `Go through each state in between: ${pairs(B, A)} = ${amp(sum)}. Its square is ${num(v)}.` },
          wrong: [
            miss(plain, "add-chances", "You squared the three paths first, but nothing records the state between the boxes.", `${squared(parts)} = ${num(plain)}`),
            miss(Math.abs(sum), "amplitude-is-chance", "That's the size of the amplitude. Square it.", `${summed(parts)} = ${amp(sum)}`),
            miss(parts.reduce((a, b) => a + Math.abs(b), 0) ** 2, "lost-sign", "You lost a minus sign.", `(${parts.map((x) => amp(Math.abs(x))).join(" + ")})²`),
            miss((A[end] * B[end]) ** 2, "one-way-only", `That's only the path through ${S[end]}. Between the boxes, the atom can be in any of the three states.`, `(${num(A[end])} × ${inBrackets(B[end])})²`),
          ].filter((w) => w.value > 1e-6 && w.value <= 1),
          typed: { unit: "", hint: "Between the boxes, the atom can be in +S, 0S or −S. Write one product for each, add them, then square." },
          solution: [`⟨${S[end]} | B A | ${S[start]}⟩ is the sum over the states k between the boxes of ⟨${S[end]} | B | k⟩ ⟨k | A | ${S[start]}⟩.`, `${S.map((name, i) => `${name}: ${num(B[i])} × ${inBrackets(A[i])} = ${amp(parts[i])}`).join("; ")}.`, `Add them: ${summed(parts)} = ${amp(sum)}.`, `Square it: ${num(v)}.`],
          sense: `Box A lets out ${percent(passed)} of the atoms, counting all three states. Box B can't let out more than that.`,
          proof: () => byLengths(A.map(real), B.map(real)),
        };
      }
      if (kind === 1) {
        const [a, b] = r.pick([[30, 30], [30, 60], [45, 45], [60, 60], [60, 30], [20, 40], [90, 45], [45, 90], [40, 50], [60, 90], [90, 30], [90, 60], [120, 60], [50, 80]] as const), end = r.pick(BEAMS), A = table(Math.cos((a * Math.PI) / 180)), B = table(Math.cos((b * Math.PI) / 180)), first = BEAMS.map((i) => A[i][0]), parts = first.map((x, i) => B[end][i] * x), sum = zero(parts.reduce((p, q) => p + q, 0)), v = sum * sum, plain = parts.reduce((p, q) => p + q * q, 0);
        if (v < 0.01) return null;
        return {
          question: `T is tilted by ${a}° from S, and U by another ${b}° from T in the same direction. All beams of T are open, and nothing is recorded. Atoms in +S have the amplitudes ${listed(first.map((x) => num(x)))} for ${listed(T)}, and from there to ${["+U", "0U", "−U"][end]} they're ${listed(B[end].map((x) => num(x)))}. What percent are found in ${["+U", "0U", "−U"][end]}?`,
          right: { value: 100 * v, why: `${pairs(B[end], first)} = ${amp(sum)}, and its square is ${num(v)}. It's the same as one tilt by ${a + b}°.` },
          wrong: [
            miss(100 * plain, "add-chances", "You added chances. But all beams of T are open, and nothing records the path.", `${squared(parts)} = ${num(plain)}`),
            miss(100 * B[end][0] ** 2, "skipped-step", "You treated the atoms as if they were all in +T when they reach U. They're still in +S, with an amplitude for each T state.", `${squared([B[end][0]])} = ${num(B[end][0] ** 2)}`),
            miss(100 * Math.abs(sum), "amplitude-is-chance", "You left out the last square.", `${summed(parts)} = ${amp(sum)}`),
          ],
          typed: { unit: "%", hint: "There are three paths through T. Multiply along each, add, then square. Or ask: what's the whole tilt from S to U?" },
          solution: ["Three paths lead through T, and nothing tells them apart. Multiply along each and add.", `${parts.map((x, i) => `${T[i]}: ${num(B[end][i])} × ${inBrackets(first[i])} = ${amp(x)}`).join("; ")}.`, `The sum is ${amp(sum)}, and its square is ${num(v)}, or ${percent(v)}.`, `As a check, U is tilted by ${a}° + ${b}° = ${a + b}° from S, and the table for that angle gives ${num(table(Math.cos(((a + b) * Math.PI) / 180))[end][0])} right away.`],
          sense: "An open T doesn't ask anything, so two tilts in a row act like one bigger tilt.",
          proof: () => 100 * inTinyTilts(((a + b) * Math.PI) / 180)[end][0] ** 2,
        };
      }
      // The order of two filters.
      const t = r.pick(TILTS), M = table(t.c), k = r.pick(BEAMS), j = r.pick(BEAMS), P = M[k][j] ** 2, N = r.pick([1000, 2000, 4000, 5000]), firstS = r.chance(0.5), v = firstS ? N * P : N * P * P, w = firstS ? N * P * P : N * P;
      if (P < 0.05 || P > 0.93) return null;
      return {
        question: `${num(N)} atoms in ${S[j]} meet two filters. One passes only ${S[j]}, and the other passes only ${T[k]}. T is tilted ${t.at}. The amplitude between the two states is ${num(M[k][j])}. The filter for ${firstS ? S[j] : T[k]} comes first. How many atoms get through both?`,
        right: { value: v, why: firstS ? `All ${num(N)} pass the first filter, because they're in ${S[j]}. A share of ${num(P)} passes the second. That's ${count(v)} atoms, now in ${T[k]}.` : `A share of ${num(P)} passes the first filter. That's ${count(N * P)} atoms, now in ${T[k]}. The same share of these passes the filter for ${S[j]}, which leaves ${count(v)}.` },
        wrong: [
          miss(w, "order-does-not-matter", firstS ? `That's for the other order. Here the filter for ${S[j]} comes first, and it lets them all through.` : `That's for the other order. Here the atoms reach the filter for ${S[j]} in the state ${T[k]}, and it stops some of them.`, `${num(N)} × ${firstS ? `${num(P)} × ${num(P)}` : num(P)} = ${count(w)}`),
          ...(firstS ? [miss(N * Math.abs(M[k][j]), "amplitude-is-chance", `${num(Math.abs(M[k][j]))} is an amplitude. The share that passes is its square.`, `${num(N)} × ${num(Math.abs(M[k][j]))} = ${count(N * Math.abs(M[k][j]))}`)] : []),
          miss(N, "it-remembers", firstS ? "The first filter lets them all through, but the second doesn't." : `They were in ${S[j]} at the start, but the filter for ${T[k]} has wiped that out.`, `All are in ${S[j]}, so all pass.`),
        ],
        typed: { unit: "atoms", hint: "What state are the atoms in when they reach the first filter? And the second?" },
        solution: firstS ? [`The atoms are in ${S[j]}, so they all pass the first filter.`, `At the second one, the chance is ${squared([M[k][j]])} = ${num(P)}.`, `${num(N)} × ${num(P)} = ${count(v)} get through, and they're in ${T[k]}.`] : [`At the filter for ${T[k]}, the chance is ${squared([M[k][j]])} = ${num(P)}, so ${count(N * P)} pass. They're now in ${T[k]} and have forgotten ${S[j]}.`, `At the filter for ${S[j]}, the chance is ${num(P)} again, because it's the same in both directions.`, `${count(N * P)} × ${num(P)} = ${count(v)} get through, and they're in ${S[j]}.`],
        sense: `In the other order you'd get ${count(w)}, and the atoms would come out in ${firstS ? S[j] : T[k]}. So the order changes both the number and the state.`,
        proof: () => { const u = tilted(t.c)[k][j]; let left = N; if (firstS) left *= u * u; else for (let i = 0; i < 2; i++) left *= u * u; return left; },
      };
    }
    const kind = r.int(0, 1);
    if (kind === 0) {
      const phi = r.pick([30, 45, 60, 90, 120, 135, 150, 180]), end = r.pick(BEAMS), c = phi === 90 ? 0 : Math.cos((phi * Math.PI) / 180), N = r.pick([400, 800, 1000, 1600, 2000]), amp = end === 0 ? (1 + c) / 2 : end === 2 ? (1 - c) / 2 : Math.sqrt(1 - c * c) / Math.SQRT2, v = N * amp * amp, plain = end === 1 ? 0.25 : 0.375;
      if (v < 1) return null;
      return {
        question: `${num(N)} atoms are certain to be up in a machine tilted by 90°, so their amplitudes for +S, 0S and −S are 0.5, 0.707 and 0.5. Now the machine is swung by φ = ${phi}° around the vertical, which multiplies these three by e^(iφ), 1 and e^(−iφ). Then it's tilted by 90° as before. How many atoms come out in its ${PLACE[end]} beam? (The rows for 90° are 0.5, 0.707, 0.5, then −0.707, 0, 0.707, then 0.5, −0.707, 0.5.)`,
        right: { value: v, why: end === 1 ? `Subtract the two outer arrows: 0.354 × (e^(−iφ) − e^(iφ)) has the length 0.707 × sin φ = ${num(amp)}. Its square is ${num(amp * amp)}, so ${count(v)} atoms.` : `0.25 e^(iφ) + 0.25 e^(−iφ) is 0.5 cos φ = ${num(0.5 * c)}. With ${end === 0 ? "+0.5" : "−0.5"} from the middle, the length is ${num(amp)}, and its square is ${num(amp * amp)}. That's ${count(v)} atoms.` },
        wrong: [
          miss(end === 0 ? N : 0, "same-shares", "The swing didn't change the chances for up, middle and down in S. But it turned the arrows, and the tilt adds them up.", "A swing changes no chances."),
          miss(N * plain, "add-chances", "You squared the three products separately, but nothing records the state between the swing and the tilt.", end === 1 ? "0.354² + 0² + 0.354² = 0.25" : "0.25² + 0.5² + 0.25² = 0.375"),
          miss(N * amp, "amplitude-is-chance", "You left out the last square.", `${num(amp)} × ${num(N)} = ${count(N * amp)}`),
        ],
        typed: { unit: "atoms", hint: "Multiply the row by the three amplitudes after the swing. e^(iφ) + e^(−iφ) is 2 cos φ, because the parts pointing up and down cancel." },
        solution: [
          `After the swing, the amplitudes are 0.5 e^(iφ), 0.707 and 0.5 e^(−iφ). Their squares are still 0.25, 0.5 and 0.25.`,
          end === 1 ? "The row for the middle: −0.354 e^(iφ) + 0 + 0.354 e^(−iφ). These are two arrows, turned by φ in opposite directions, and one is subtracted." : `The row for the ${PLACE[end]} beam: 0.25 e^(iφ) ${end === 0 ? "+" : "−"} 0.5 + 0.25 e^(−iφ).`,
          end === 1 ? `Their parts across cancel and their parts up add: 2 × 0.354 × sin ${phi}° = ${num(amp)} in length.` : `e^(iφ) + e^(−iφ) = 2 cos φ, so this is 0.5 × cos ${phi}° ${end === 0 ? "+" : "−"} 0.5 = ${num(0.5 * c + (end === 0 ? 0.5 : -0.5))}.`,
          `The square is ${num(amp * amp)}, and of ${num(N)} atoms that's ${count(v)}.`,
        ],
        sense: phi === 180 ? "Swinging by half a turn changed “certain to be up” into “certain to be down,” though right after the swing nobody could have seen a difference." : "These are the same shares as for a single tilt by the angle φ. If you turn on your heel first and then lean, you lean in a different direction.",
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
      question: `${who} prepares atoms with the amplitudes ${listed(start.map((x, i) => `${num(x)} for ${S[i]}`))}. They fly through a T, tilted ${t.at}. Only its beams ${T[k[0]]} and ${T[k[1]]} are open, and there's no record. The rows of the table are ${listed(M[k[0]].map((x) => num(x)))} for ${T[k[0]]} and ${listed(M[k[1]].map((x) => num(x)))} for ${T[k[1]]}. What percent of the atoms does a last machine S find in ${S[end]}?`,
      right: { value: 100 * v, why: `Into the two beams: ${amp(inside[0])} and ${amp(inside[1])}. On to ${S[end]}: ${amp(inside[0])} × ${inBrackets(M[k[0]][end])} + ${inBrackets(inside[1], 4)} × ${inBrackets(M[k[1]][end])} = ${amp(sum)}. Its square is ${num(v)}, or ${percent(v)}.` },
      wrong: [
        miss(100 * parts, "add-chances", "You squared the paths through the two beams separately, but there's no record.", `${squared(ways)} = ${num(parts)}`),
        miss(100 * start[end] ** 2, "it-remembers", "That was the chance before T. It would still hold with all beams open. But one is blocked, and that changes the state.", `${squared([start[end]])} = ${num(start[end] ** 2)}`),
        miss(100 * Math.max(...ways.map((x) => x * x)), "one-way-only", "That's only one of the two open beams.", `${num(Math.max(...ways.map((x) => x * x)))}`),
        miss(100 * Math.abs(sum), "amplitude-is-chance", "You left out the last square.", `${summed(ways)} = ${amp(sum)}`),
      ].filter((w) => w.value > 0.01),
      typed: { unit: "%", hint: "First find the amplitudes in the two open beams, row times state. Then go from there to the end and add. Square last." },
      solution: [
        `Into ${T[k[0]]}: ${pairs(used.map((j) => M[k[0]][j]), used.map((j) => start[j]))} = ${amp(inside[0])}.`,
        `Into ${T[k[1]]}: ${pairs(used.map((j) => M[k[1]][j]), used.map((j) => start[j]))} = ${amp(inside[1])}.`,
        `Out to ${S[end]}: ${amp(inside[0])} × ${inBrackets(M[k[0]][end])} = ${amp(ways[0])}, and ${amp(inside[1])} × ${inBrackets(M[k[1]][end])} = ${amp(ways[1])}.`,
        `Nothing records the beam, so add: ${amp(sum)}. Its square is ${num(v)}, or ${percent(v)}.`,
      ],
      sense: `The share that gets past the wall is ${amp(inside[0])}² + ${amp(inside[1])}² = ${num(inside[0] ** 2 + inside[1] ** 2)}. The share found in ${S[end]} can't be more than that.`.replace(/(−[\d.]+)²/g, "($1)²"),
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
    "Think of a slate with room for only one line. To write a new line, you have to wipe off the old one. A spin-one atom is a slate like that. “+S” fills it completely. If you ask the T question, the answer “0T” gets written, and “+S” is gone.",
    "If you ask for what's already written there, nothing has to be wiped off. So the same question gives the same answer, as often as you like. That's why we can call it a state: you can say for sure what the next machine of the same kind will find.",
    "And what if you only pretend to ask? A machine with all its beams open, which rejoin with no record, reads nothing and writes nothing, so the slate stays as it was. But if anything takes down the answer, like a lamp, a gas atom or a detector that nobody looks at, then the new line has been written.",
    "The odd part is that the slate really is that small. We aren't just bad at writing on it. Nobody has ever found an atom with a line for S and a line for T together.",
  ],
  see: {
    demo: { plot: "threebeams" },
    guess: "Atoms from +S fly through a tilted T. Open all three beams (1, 1, 1), count the atoms that are still up (1), and look at the first number. Now block only the lowest beam. That asks half a question: lowest, or not? Will the others all still be up? Count the upper beam, and then the middle one (2).",
    saw: "With all beams open, 100.0% are still up at every tilt, because T hasn't asked anything. With the lowest beam blocked it's 56.2% at 90°, and 12.5% turn up in the middle, where there were none before. Those atoms never touched the wall. The answer “not the lowest” was enough to change them.",
  },
  plan: [
    "Go along the row of machines and find the last one that gave an answer.",
    "It gave an answer if only one beam was let through, or if something recorded which beam it was.",
    "The atom is now in the state of that answer. Everything older is gone.",
    "Is the next question the same one? Then the answer is certain. If it's a different one, there are only chances.",
  ],
  say: {
    ask: "You picked out the +S atoms, and then the +T atoms among them. So don't you know both things about them now?",
    points: ["After the second sorting they're sure to be +T", "Ask S again, and only some of them are +S", "So the second answer has replaced the first", "You can never be sure of both at once"],
    model: "It sounds like it, but I can test that. I send them through S once more. If they were still +S, they'd all come out in the upper beam, and they don't. At a tilt of 90° only a quarter do. So by asking the T question I lost the answer to the S question. I know that they're +T now, and that's all there is to know about how they point.",
  },
  step: "Forgetting",
  before: { lesson: "the-only-mystery", what: "that finding out the path changes what happens afterward" },
  make: fromCases({
    1: [
      (r) => {
        const beam = r.pick(S), again = r.pick(["a second sorter just like it", "two more sorters just like it, one after the other", "a sorter just like it, a kilometer farther on"]);
        return {
          question: `You keep only the atoms in ${beam} and send them through ${again}. Nothing disturbs them on the way. What comes out?`,
          right: [`Only ${beam}, and nothing in the other beams`, "The same question gives the same answer. That's what we mean by a state."],
          wrong: [["All three, in equal shares, just like the first time", "Then the first sorting would have told us nothing. These atoms aren't unsorted any more.", "equal-shares"], [`Mostly ${beam}, and a few in the other beams`, "Strong magnets alone don't change the state. Only a different question does.", "every-machine-changes"]],
          solution: [`Behind the first sorter, all the atoms you kept are in the state ${beam}.`, "The next sorter asks the same question.", `The same question gives the same answer, so they're all ${beam}.`],
          sense: "If this weren't true, the word state would mean nothing. It says what the next machine of this kind will find.",
          because: "The three base states exclude each other, so the chance of going from one to another is exactly zero.",
        };
      },
      (r) => {
        const first = r.pick(["+S", "−S"]), second = r.pick(T), tilt = r.pick(["60°", "90°", "45°"]);
        return {
          question: `Atoms come from ${first}. Then T, tilted by ${tilt}, lets only ${second} pass. What state are the atoms in behind it?`,
          right: [`In ${second}, every one of them`, "The last answer counts, and it has wiped out the one before."],
          wrong: [[`Still in ${first}, every one of them`, `If you ask S once more, not all of them are ${first} any longer. The new answer has replaced the old one.`, "it-remembers"], [`In ${first} and ${second} at once`, "Then both machines would have to give a certain answer. Only T does. For S there are only chances now.", "it-remembers"], ["In no definite state any more", `T finds ${second} again, every time. So they're in a perfectly definite state.`, "every-machine-changes"]],
          solution: ["Find the last machine that gave an answer. That's T.", `All the atoms that pass have the answer ${second}.`, `So they're in the state ${second}. Nobody can find out any more that they came from ${first}.`],
          sense: "The older answer only decided how many atoms got through. It doesn't say what they are now.",
          because: `If you start with different atoms, the ones that pass behave exactly the same way in every later test. So nothing of ${first} is left in them.`,
        };
      },
      (r) => {
        const n = r.pick(["a thousand", "ten thousand", "a million"]);
        return {
          question: `A beam of ${n} unsorted spin-one atoms flies into a sorter. If they were little needles that could point anywhere, you'd expect a broad band on the plate behind it. What do you really see?`,
          right: ["Three narrow spots and nothing between them", "Along any line, the atom's angular momentum can only be +1, 0 or −1 unit. So there are three answers."],
          wrong: [["A broad band, brightest in the middle", "That's what needles would do. It was a big surprise that atoms don't.", "little-needle"], ["Two spots, up and down", "That's right for an electron, which has half a unit. With one unit there's a middle beam as well.", "one-way-only"], ["One spot, since the pulls cancel on average", "An average doesn't land anywhere. Each atom lands on its own, in one of three places.", "little-needle"]],
          solution: ["The machine sorts atoms by their angular momentum along the line of the magnet.", "It comes in whole steps, so with one unit at most the choices are +1, 0 and −1.", "Each atom gives one of these three answers, and that makes three spots."],
          sense: "The number of spots tells you the kind of atom: two for spin one half, three for spin one, four for spin three halves.",
          because: "Send in the atoms one at a time, and each one leaves a dot at one of the three places. No dot ever lands in between.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `Two atoms are both in +S. They enter a tilted sorter T, and one comes out in +T, the other in 0T. ${who} says, “Then they must have been different before.” What do you answer?`,
          right: ["No, they were alike, and chance decided for each one", "For T this state holds only chances, so identical atoms can give different answers. No test with S finds a difference between them, and nobody has ever found any other difference."],
          wrong: [["Yes, but the difference is too small to measure", "Even a tiny hidden difference would already give each atom its answer for T. Experiments with open beams show that there's no such answer.", "already-there"], ["No, one of them was only pushed harder by the magnet", "Random pushes would smear out the spots, and the spots are sharp.", "every-machine-changes"], ["Yes, one was a bit more up than the other", "There's no such thing as “a bit more up.” For S, both were certain to be up.", "little-needle"]],
          solution: ["Both came out of the upper beam of S. If S sorts them once more, they behave alike.", "T asks a question that this state doesn't answer. All it has is an amplitude for each beam.", "So two atoms that are exactly alike can go different ways."],
          sense: "That's how quantum mechanics differs from rolling a die, where the way you throw it decides the result.",
          because: "If they had been different, you could sort out the kind that always goes to +T. No machine has ever managed to split the +S beam like that.",
        };
      },
    ],
    2: [
      (r) => {
        const beam = r.pick(S), tilt = r.pick(["30°", "60°", "90°", "120°"]);
        return {
          question: `A machine T, tilted by ${tilt}, stands between two sorters S. All its beams are open and rejoin, and nothing records the path. Atoms enter from ${beam}. What does the last S find?`,
          right: [`All the atoms in ${beam}, the way they came in`, "T hasn't answered any question, so it hasn't wiped anything out."],
          wrong: [["Atoms in all three beams", "Splitting alone isn't enough. The beams rejoin, and nobody can say which one an atom took.", "every-machine-changes"], [`Fewer atoms, but all in ${beam}`, "No beam is blocked, so every atom gets through.", "every-machine-changes"], [`Mostly ${beam} at a small tilt, hardly any at a large one`, "The tilt matters only if T gives an answer. An open T doesn't, at any tilt.", "evenly-with-angle"]],
          solution: ["Look for the last machine that gave an answer. T had all its beams open and left no record.", "So it was the first S.", `The atoms are still in ${beam}, and that's what the last S finds.`],
          sense: "If you blocked the upper beam of T, atoms would turn up in the other beams of S right away.",
          because: `Add up the three paths through T, and they give the amplitude 1 for ${beam} and 0 for the other two, whatever the tilt.`,
        };
      },
      (r) => {
        const spy = r.pick(["each atom bumps into a gas atom in the beam it takes", "a flash of light in T shows the beam of each atom", "a detector notes the beam of each atom on a hard disk that nobody ever reads"]);
        return {
          question: `Atoms in +S fly through a tilted T whose beams are all open and rejoin. This time ${spy}. Does the last S still find all of them in +S?`,
          right: ["No, some are now found in 0S and −S", "The answer to the T question now exists somewhere in the world, and that wipes out the S answer."],
          wrong: [["Yes, since no beam was blocked", "Blocking beams is only one way to get an answer. A record is another.", "overlooked-record"], ["Yes, as long as nobody looks at the record", "Nobody has to look. It's enough that the three paths now lead to different outcomes.", "overlooked-record"], ["No, none of them, since each was disturbed", "Some do end up in +S again, by each of the three paths.", "every-machine-changes"]],
          solution: ["Ask whether anything holds the answer to which beam it was. Here something does.", "So each atom is now in +T, 0T or −T, as if the other two beams had been blocked for it.", "For each of these states, the S question has only chances. So atoms turn up in all the beams of S."],
          sense: "At 90° it's 37.5% in +S, 25% in 0S and 37.5% in −S.",
          because: "Now the three paths have three different outcomes, with a record that says upper, middle or lowest. Different outcomes can't cancel, so 0S is no longer empty.",
        };
      },
      (r) => {
        const [a, b] = r.pick([["+S", "0S"], ["0S", "−S"], ["+S", "−S"]] as const), k = r.pick(T);
        return {
          question: `Two beams, one from ${a} and one from ${b}, go through identical filters that pass only ${k}. The atoms that get through are collected in two boxes, and then somebody mixes up the boxes. Can you find out which box is which?`,
          right: ["No, the atoms in both are in the same state", `They're all in ${k}, and there's nothing more to know about how they point.`],
          wrong: [[`Yes, sort them with S. The first ones will mostly be ${a}`, "Both boxes give the same shares in S. The filter wiped out where they came from.", "it-remembers"], ["Yes, with a sorter tilted at a clever angle", "Every tilt gives the same shares for both, because the state is the same.", "already-there"], ["Yes, one atom is enough to tell", "Even a million wouldn't be enough. There's no difference to find.", "it-remembers"]],
          solution: [`Both kinds have passed a filter for ${k}. That was the last answer.`, `So all the atoms in both boxes are in ${k}.`, "Every machine gives the same chances for both. Only the number of atoms in the boxes may differ."],
          sense: "A state has no history. What counts is what you can say about the atom now.",
          because: "The amplitude for whatever comes next starts from the state behind the filter. What came before is in a separate factor, which only sets the number of atoms.",
        };
      },
      (r) => {
        const middle = r.pick(["+T", "0T"]), n = r.pick([1000, 2000]);
        return {
          question: `A filter for +S is followed by a filter for −S. You send in ${num(n)} atoms in +S, and none of them gets through both. Now you put a filter for ${middle}, tilted by 90°, between the two. What happens?`,
          right: ["Some get through, since the middle filter changes their state", `Behind the filter for ${middle} they're no longer in +S, and from ${middle} there's a chance of going to −S.`],
          wrong: [["Still none, since a third filter can only take away more", "A filter also changes the state of the atoms that pass. That's what gets them through the last one.", "order-does-not-matter"], ["Still none, since they were all in +S", "They were, but the filter in the middle has wiped that out.", "it-remembers"], ["All get through, since the tilted filter turns them upside down", "It lets only some of them pass, and the last filter passes only some of those.", "skipped-step"]],
          solution: ["Without the middle filter, the atoms reach the last one in the state +S, and +S and −S exclude each other.", `The filter for ${middle} asks a different question. The atoms that pass are now in ${middle}.`, "From there, the last filter finds some of them in −S."],
          sense: `Of the ${num(n)} atoms, ${middle === "0T" ? "a quarter get" : "one in sixteen gets"} through. You can see the same effect with three pairs of polarizing sunglasses.`,
          because: `The chance to pass is ${middle === "0T" ? "½ × ½" : "¼ × ¼"}, and that isn't zero. Without the middle filter it is.`,
        };
      },
      (r) => {
        const beam = r.pick(["+S", "−S"]), other = beam === "+S" ? "−T" : "+T";
        return {
          question: `T is upside down, tilted by 180° from S. Atoms from ${beam} enter it. Is the answer certain, and if so, what is it?`,
          right: [`It's certain: they all come out in ${other}`, "It's the same question. Only the names of up and down have traded places."],
          wrong: [["It isn't certain, since T is tilted away from S", "More tilt doesn't always mean less certain. Around 90° nothing is certain, but upside down is the same line again.", "evenly-with-angle"], [`It's certain: they all come out in ${beam === "+S" ? "+T" : "−T"}`, "The arrow on T points the other way now, so what's up for S is down for T.", "wrong-place"], ["They all go through the middle, since up and down cancel", "Nothing cancels. Each atom is certain to be at one end of the line.", "little-needle"]],
          solution: ["At 180°, T sorts along the same line as S.", "Only its arrow points the other way.", `So what's ${beam} for S is ${other} for T, and that's a certain answer.`],
          sense: "The formula agrees: (1 + cos 180°)/2 is 0, and (1 − cos 180°)/2 is 1.",
          because: "The old answer isn't wiped out behind a T like that. Turn the machine back, and all the atoms are found where they were.",
        };
      },
    ],
    3: [
      (r) => {
        const lamp = r.pick(["upper", "lowest"]), other = lamp === "upper" ? "the middle and the lowest" : "the upper and the middle";
        return {
          question: `T is tilted by 90°, and all its beams are open and rejoin. A perfect detector watches only the ${lamp} beam. An atom from +S flies through, and the detector stays silent. Has anything happened to the state of this atom?`,
          right: ["Yes, the atom is no longer in +S", `Silence is an answer too. The atom certainly wasn't in the ${lamp} beam. So that path drops out, and only the other two are left to add.`],
          wrong: [["No, since the detector never touched it", "Nothing has to touch it. The silence rules out one of the three paths.", "every-machine-changes"], [`Yes, and now it must be in ${lamp === "upper" ? "−T" : "+T"}`, `The silence leaves two paths, ${other}, and nothing tells these two apart.`, "one-way-only"], ["No, only a click would be a record", "A detector that would have clicked and didn't is a record as well.", "overlooked-record"]],
          solution: ["Before, all three paths added up, and that gave +S.", `The silence says it wasn't the ${lamp} beam. That's a record, and one of the three pieces is gone.`, "The other two paths still add, because nothing tells them apart. But two pieces out of three don't make +S.", "So the atom is in a new state, made of those two."],
          sense: "For this atom, it's just as if the watched beam had been blocked.",
          because: "Send many atoms like this on to S, and some of the silent ones turn up in 0S. From +S that would never happen.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `${who} wants to know both answers for one atom, the one for S and the one for T at 90°. The plan is to use S first, then T, and write both answers down. What's wrong with this plan?`,
          right: ["Each note is true, but not both at the same moment", "After T, the S answer no longer holds. If you ask S again, it often gives something different from what's written down."],
          wrong: [["Nothing. Both answers are written down, so both are known", "Test the first note with another S. If it still held, you'd get the same answer every time.", "already-there"], ["T should come first, then the notes are right", "Then it's the T answer that no longer holds. One of the two is always the older one.", "it-remembers"], ["The magnets are too rough. With gentler ones it would work", "However gentle they are, a new answer replaces the old one. It has nothing to do with force.", "every-machine-changes"]],
          solution: ["S gives an answer, say +S. At that moment it's true.", "T gives an answer, say 0T. Now the atom is in 0T.", "If the first note still held, S would be certain to find +S again. It does so only half of the time.", "So there's no moment when both answers hold together."],
          sense: "It's the same with where an electron is and how fast it's going.",
          because: "A state with a certain answer for both would have to be one of the S states and one of the T states at once. At 90° the table has no state like that, because no entry is 1.",
        };
      },
      (r) => {
        const phi = r.pick(["40°", "90°", "180°"]);
        return {
          question: `T isn't tilted. It's only swung around the vertical by ${phi}, like an office chair. Atoms in +S enter it. Is this a new question that wipes out the old answer?`,
          right: ["No, because T still sorts along the same line as S", "All the atoms are found in +T. What matters is the line along which the beams are pulled apart, and that still points straight up."],
          wrong: [["Yes, every turn of the machine is a new question", "Only a turn that moves the sorting line is. A swing around that line doesn't move it.", "every-machine-changes"], ["Yes, and the larger the angle, the more is lost", "Whatever the angle of the swing, an atom from +S is never found in 0T or −T.", "evenly-with-angle"], ["No, and it makes no difference for any later test either", "It does. The swing turns the amplitudes of +S, 0S and −S compared with each other, and a tilt afterward shows it.", "same-shares"]],
          solution: ["The machine pulls the beams apart along its arrow.", "When it's swung around the vertical, the arrow still points straight up.", "So +T is the same beam as +S, and nothing is wiped out."],
          sense: "What does change is the angles of the three amplitudes. If all the atoms are in +S, nobody can see that.",
          because: "In the table for a swing, every number off the long diagonal is zero. So no atom goes from one state to another.",
        };
      },
      (r) => {
        const thing = r.pick(["the color of their hair and then by their height", "their age and then by their shoe size", "their first name and then by their town"]);
        return {
          question: `If you sort people by ${thing}, everybody still has the first property afterward. If you sort atoms by S and then by T, they don't. What's the deepest reason?`,
          right: ["No state of an atom has a certain answer for both", "The +T state is itself made of all three S states. So the old answer isn't hidden somewhere. It doesn't exist."],
          wrong: [["Atoms are smaller, so sorting shakes them up more", "Two sorters of the same kind in a row shake them just as much, and the answer stays.", "every-machine-changes"], ["The sorters for atoms are still too rough. Better ones would keep the old answer", "The best ones we have do the same thing. And an open machine is just as rough, but it leaves the old answer untouched.", "every-machine-changes"], ["The atom still has the old answer, and we just can't read it any more", "Then opening all the beams would give the sum of what each one brings alone. In experiments it doesn't.", "already-there"]],
          solution: ["For people, the two properties sit side by side on one list, and everybody has the whole list.", "An atom in +T has an amplitude for +S, for 0S and for −S. Every single atom is made of all three.", "So “+T and also +S” isn't a state that an atom can be in."],
          sense: "It's like asking for a direction that's exactly north and exactly northeast.",
          because: "A state with a certain answer for both machines would show up as a 1 in the table. That happens only at a tilt of 0° or 180°, and then the two questions are the same.",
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
      solution: ["Behind the first sorter, all the atoms you kept are in the state +S.", "The second sorter asks exactly the same question.", "The same question gives the same answer, so they all come out in the upper beam, +S."],
      sense: "If this weren't true, we couldn't talk about a state at all.",
    },
    // The chance for “up” to be up again is ((1 + cos θ)/2)². The second sorter is tilted by 60°.
    ilslus: {
      idea: "tilted-chance", level: 1,
      typed: [
        { value: 1200, why: "0.75 is the amplitude. The chance is its square.", mistake: "amplitude-is-chance", work: ["(1 + 0.5)/2 = 0.75", "0.75 × 1,600 = 1,200"] },
        { value: 533, why: "The three beams don't get equal shares. The tilt decides, and at 60° the upper beam gets the most.", mistake: "equal-shares", work: ["1,600 / 3 = 533"] },
        { value: 1067, why: "60° is a third of the way to 180°, but the chance doesn't drop evenly as the angle grows.", mistake: "evenly-with-angle", work: ["1 − 60/180 = 0.667", "0.667 × 1,600 = 1,067"] },
        { value: 800, why: "You used cos θ itself as the share. That's how high the tip of a needle leaning by 60° would be, and it's the average for many atoms. The share that goes up again is ((1 + cos θ)/2)².", mistake: "little-needle", work: ["0.5 × 1,600 = 800"] },
      ],
      solution: ["cos θ is 0.5, so (1 + 0.5)/2 = 0.75. That's the amplitude for up again.", "The chance is its square: 0.75² = 0.5625.", "Of 1,600 atoms, that's 0.5625 × 1,600 = 900 on average."],
      sense: "That's more than the quarter you get at 90°, and less than all of them, which you get at 0°. The others are 600 in the middle and 100 in the lowest beam.",
    },
    // At 90°, a quarter of the +S atoms come out in +T, and half of the +T atoms then come out in 0S.
    "196hgwr": {
      idea: "filters-in-a-row", level: 1,
      typed: [
        { value: 500, why: "You took half of all the atoms. But only a quarter of them got past the filter for +T.", mistake: "skipped-step", work: ["1,000 × ½ = 500"] },
        { value: 250, why: "Those are the atoms behind the filter for +T. Half of these come out in 0S.", mistake: "stopped-early", work: ["1,000 × ¼ = 250"] },
        { value: 0, why: "It's true that none of them was in 0S before. But the filter for +T has wiped out the old answer.", mistake: "it-remembers", work: ["From +S no atom gets into 0S."] },
        { value: 750, why: "The two steps come one after the other, so the shares multiply. You added them, as if no atoms were lost on the way.", mistake: "skipped-step", work: ["¼ + ½ = ¾", "1,000 × ¾ = 750"] },
      ],
      solution: ["The filter for +T lets a quarter through: 1,000 × ¼ = 250. These atoms are now in +T.", "The third machine is set like S and asks its question. From +T, half of the atoms go to 0S.", "250 × ½ = 125."],
      sense: "The other 125 come out in +S and −S. And not one of the 125 in 0S was there at the start.",
    },
    // Between two sorters set to pass +S stands a tilted one, with all its beams open and rejoined.
    u5q3kz: {
      idea: "open-or-recorded", level: 1, options: [{ mistake: "add-chances" }, { mistake: "every-machine-changes" }, null],
      solution: ["All the beams of the tilted machine are open, and they rejoin. Nothing holds the answer to which beam an atom took.", "So there's one outcome with three paths to it, and the amplitudes add. At 90° that's ¼ + ½ + ¼ = 1.", "The square of 1 is 1, so all the atoms arrive in +S and pass the last sorter."],
      sense: "This works at every tilt. An open machine asks nothing, so it changes nothing.",
    },
    // Now spoil it. T is at 90° with all beams open, but some detector notes which beam each atom takes.
    "1ym415d": {
      idea: "open-or-recorded", level: 2,
      typed: [
        { value: 0, why: "That's right without the detector. With it, the paths lead to different outcomes, and they can't cancel any more.", mistake: "overlooked-record", work: ["0.354 + 0 − 0.354 = 0"] },
        { value: 125, why: "That's only one of the paths. The atoms can get there through +T and through −T.", mistake: "one-way-only", work: ["1,000 × ¼ × ½ = 125"] },
        { value: 500, why: "You took only the second step, the ½ from +T to 0S. But only a quarter of the atoms go to +T in the first place.", mistake: "skipped-step", work: ["1,000 × ½ = 500"] },
        { value: 333, why: "The three beams of S don't get equal shares. Follow each path.", mistake: "equal-shares", work: ["1,000 / 3 = 333"] },
      ],
      solution: ["The detector holds the answer to which beam it was. So the three paths lead to different outcomes, and we work with chances.", "Through +T: ¼ × ½ = ⅛. Through 0T: ½ × 0 = 0. Through −T: ¼ × ½ = ⅛.", "They're different outcomes, so add the chances: ⅛ + 0 + ⅛ = ¼.", "Of 1,000 atoms, that's 250."],
      sense: "Without the detector none would arrive. The detector doesn't push anything. It only holds the answer.",
    },
    // An atom in the state φ has the amplitudes 0.6 for +S, 0.8 for 0S and 0 for −S.
    "1j0o3r6": {
      idea: "through-base-states", level: 1,
      typed: [
        { value: 0.7, why: "That's the amplitude ⟨χ | φ⟩. The chance is its square.", mistake: "amplitude-is-chance", work: ["0.3 + 0.4 + 0 = 0.7"] },
        { value: 0.25, why: "You squared the three products and then added. Nothing tells you which base state the atom went through, so add first.", mistake: "add-chances", work: ["0.3² + 0.4² + 0² = 0.25"] },
        { value: 0.16, why: "That's only the largest product, squared. Go through all three base states.", mistake: "one-way-only", work: ["0.8 × 0.5 = 0.4", "0.4² = 0.16"] },
        { value: 1.4, why: "You added only the amplitudes of φ. You have to multiply them by those of χ first.", mistake: "skipped-step", work: ["0.6 + 0.8 = 1.4"] },
      ],
      solution: ["By the first rule, ⟨χ | φ⟩ is the sum over the base states of ⟨χ | i⟩ ⟨i | φ⟩.", "Through +S: 0.6 × 0.5 = 0.3. Through 0S: 0.8 × 0.5 = 0.4. Through −S: 0 × 0.707 = 0.", "Add them: 0.3 + 0.4 + 0 = 0.7. That's the amplitude.", "Square it: 0.7² = 0.49."],
      sense: "The squares in each list add up to 1, as they should: 0.36 + 0.64 = 1, and 0.25 + 0.25 + 0.5 = 1.",
    },
    // Now shut only the middle beam of T, at 90° again.
    "4p5uvx": {
      idea: "through-a-machine", level: 2,
      typed: [
        { value: 12.5, why: "You squared each path and then added. That's right only if something records the beam.", mistake: "add-chances", work: ["0.25² + 0.25² = 0.125"] },
        { value: 50, why: "That's the amplitude, or the share that gets past the wall. The chance to end up in +S is the square of 0.5.", mistake: "amplitude-is-chance", work: ["0.25 + 0.25 = 0.5"] },
        { value: 6.25, why: "That's only one of the two beams.", mistake: "one-way-only", work: ["0.25² = 0.0625"] },
        { value: 100, why: "That's true for a machine with all its beams open. Here the middle one is blocked, so not all the atoms get back to +S.", mistake: "it-remembers", work: ["Nothing records the path, so all stay in +S."] },
      ],
      solution: ["Two paths are left, through +T and through −T.", "Each has the amplitude 0.5 × 0.5 = 0.25: in, and back to +S.", "Nothing records the path, so add first: 0.25 + 0.25 = 0.5.", "Square it: 0.5² = 0.25, or 25 percent."],
      sense: "Half of the atoms get past the wall. A quarter end up in +S, a quarter in −S and none in 0S, which adds up to that half.",
    },
    // An atom is in the state +T, with T tilted by 90°. Is it also in one of the states +S, 0S and −S?
    "1im1cea": {
      idea: "state-or-bag", level: 1, options: [{ mistake: "already-there" }, null, { mistake: "little-needle" }],
      solution: ["If every atom were in one of the three, the beam would be a bag: a quarter in +S, half in 0S, a quarter in −S.", "A bag like that gives only 37.5 percent in +T, because each kind goes its own way.", "But atoms that came out of +T are all found in +T again.", "So it isn't a bag. Each atom has an amplitude for all three, and only a measurement with S puts it into one of them."],
      sense: "It's like a direction. Northeast isn't “north or east, and we don't know which.” It's made of both.",
    },
    // Which of these can wipe out what you know about an atom's S state?
    ub3824: {
      idea: "last-answer", level: 2, options: [null, { mistake: "every-machine-changes" }, { mistake: "every-machine-changes" }],
      solution: ["What wipes out an answer is a new answer to a different question.", "Finding out the T beam gives an answer like that. After it, the atom is in a state of T, and for S there are only chances.", "A T machine with all its beams open gives no answer. The three paths add up to the old state.", "Measuring S again does give an answer, but it's the same one."],
      sense: "It doesn't matter how strong the magnets are. What matters is whether anything in the world holds a new answer.",
    },
  },
};
