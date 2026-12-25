import type { Of, Part, Tone } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

type Place = [x: number, y: number];
type Space = [x: number, y: number, z: number];
const RAD = Math.PI / 180;
/** `shows` tells all there is to see, so the list of parts is left out of the description. */
const said = (sketch: Of<"free">): Of<"free"> => ({ ...sketch, alt: `${sketch.shows}.` });
/** Two sketches to compare, described by what each of them shows. */
const compare = (names: [string, string], left: Of<"free">, right: Of<"free">, stacked = false): Of<"pair"> => ({ kind: "pair", names, left, right, ...(stacked && { stacked }), alt: `Two pictures to compare. ${names[0]}: ${left.shows}. ${names[1]}: ${right.shows}.` });
/** So far from a place, and so many degrees against the clock from the right. */
const reach = (r: number, degrees: number, [x, y]: Place = [0, 0]): Place => [x + r * Math.cos(degrees * RAD), y + r * Math.sin(degrees * RAD)];
/** An amplitude of the old or the new list, in a circle. */
const amplitude = (at: Place, says: string, tone: Tone): Part[] => [{ circle: at, r: 0.5, fill: true, tone, weight: "normal", name: says }, { text: says, at, name: says }];
/** What a verb makes of two states: the blue arrow goes in, the orange one comes out. */
const tries = (shows: string, list: [into: Place, out: Place][]): Of<"free"> => said({ kind: "free", shows, parts: [
  { line: [[-1.3, 0], [4.3, 0]], tone: "quiet", weight: "thin" }, { line: [[0, -1.3], [0, 5.2]], tone: "quiet", weight: "thin" },
  ...[-1, 1, 2, 3, 4].map((i): Part => ({ line: [[i, -0.1], [i, 0.1]], tone: "quiet", weight: "thin" })), ...[-1, 1, 2, 3, 4, 5].map((i): Part => ({ line: [[-0.1, i], [0.1, i]], tone: "quiet", weight: "thin" })),
  ...list.map(([, end], i): Part => ({ arrow: [[0, 0], end], tone: "orange", name: `out${i + 1}` })), ...list.map(([end], i): Part => ({ arrow: [[0, 0], end], tone: "blue", name: `in${i + 1}` })),
] });
/** A square table. Each field has its words and its color. */
const table = (rows: [string, Tone][][], heads: { from?: string[]; to?: string[] } = {}): Part[] => [
  ...rows.flatMap((row, r) => row.map(([label, tone], c): Part => ({ line: [[2 * c, -1.3 * r], [2 * c + 2, -1.3 * r], [2 * c + 2, -1.3 * r - 1.3], [2 * c, -1.3 * r - 1.3]], closed: true, fill: true, tone, weight: "thin", label, side: "in", name: `field${r + 1}${c + 1}` }))),
  ...(heads.from ?? []).map((text, c): Part => ({ text, at: [2 * c + 1, 0.38], name: "heads" })), ...(heads.to ?? []).map((text, r): Part => ({ text, at: [-0.75, -1.3 * r - 0.65], name: "heads" })),
];
/** The wave of a definite momentum at nine places in a row. From one place to the next its arrow turns by so many degrees. */
const turning = (step: number): Of<"free"> => said({ kind: "free", shows: `Nine arrows along a line, for nine places. From one place to the next the arrow turns by ${step} degrees`, parts: [
  { line: [[-0.4, 0], [8.7, 0]], tone: "quiet", weight: "thin" }, ...Array.from({ length: 9 }, (_, i): Part => ({ arrow: [[i, 0], reach(0.62, i * step, [i, 0])], tone: "orange", name: "arrows" })), ...Array.from({ length: 9 }, (_, i): Part => ({ dot: [i, 0], size: 0.7 })),
] });
/** Two arrows at four moments, one after the other. In each step they turn clockwise by so many degrees. */
const moments = (blue: number, orange: number): Of<"free"> => said({ kind: "free", shows: `Two arrows at four moments. From one moment to the next the blue one turns clockwise by ${blue} degrees and the orange one by ${orange} degrees, so the angle between them ${blue === orange ? "stays the same" : "changes"}`, parts: [0, 1, 2, 3].flatMap((i): Part[] => [
  { circle: [2.5 * i, 0], r: 1, tone: "quiet", dash: true, name: "round" }, { arrow: [[2.5 * i, 0], reach(1, 130 - blue * i, [2.5 * i, 0])], tone: "blue", name: "blue" }, { arrow: [[2.5 * i, 0], reach(1, 70 - orange * i, [2.5 * i, 0])], tone: "orange", name: "orange" },
]) });
/** Once around the axis: at eight places the arrow has turned m times as far as you. The purple one is what it has become when you are back. */
const round = (m: number, shows: string): Of<"free"> => said({ kind: "free", shows, parts: [
  { circle: [0, 0], r: 1.7, dash: true, tone: "quiet" }, { dot: [0, 0], sign: "out", name: "axis" },
  ...Array.from({ length: 8 }, (_, i): Part => ({ arrow: [reach(1.7, 45 * i), reach(0.9, 45 * i * m, reach(1.7, 45 * i))], tone: "orange", name: "arrows" })),
  ...(m % 1 ? [{ arrow: [[1.7, 0], reach(0.9, 360 * m, [1.7, 0])], tone: "purple", name: "back" } as Part] : []), { dot: [1.7, 0], size: 1.3, name: "back" },
] });
/** How the book is seen: from the front, a little from the right and from above. */
const VIEW = { turn: 35, lift: 24 };
/** Quarter turns of a place around the middle of the book: up toward you, and to the left as on a turntable. */
const tip = ([x, y, z]: Space): Space => [x, -z, y], turnLeft = ([x, y, z]: Space): Space => [-y, x, z];
/** A book after some quarter turns. Only the faces that you can see are drawn. The arrow on its cover points to the top of the page. */
const book = (moves: ((p: Space) => Space)[], right: number, up: number): Part[] => {
  const [c, s] = [Math.cos(VIEW.turn * RAD), Math.sin(VIEW.turn * RAD)];
  const [a, b] = [Math.cos(VIEW.lift * RAD), Math.sin(VIEW.lift * RAD)];
  const turned = (p: Space) => moves.reduce((q, move) => move(q), p);
  const put = (p: Space): Space => { const [x, y, z] = turned(p); return [x + right * c, y + right * s, z + up]; };
  const [w, h, d] = [0.75, 1.05, 0.2];
  const faces: [normal: Space, corners: Space[], tone: Tone][] = [
    [[0, 0, 1], [[-w, -h, d], [w, -h, d], [w, h, d], [-w, h, d]], "orange"], [[0, 0, -1], [[-w, -h, -d], [w, -h, -d], [w, h, -d], [-w, h, -d]], "orange"],
    [[-1, 0, 0], [[-w, -h, -d], [-w, h, -d], [-w, h, d], [-w, -h, d]], "blue"], [[1, 0, 0], [[w, -h, -d], [w, h, -d], [w, h, d], [w, -h, d]], "quiet"],
    [[0, 1, 0], [[-w, h, -d], [w, h, -d], [w, h, d], [-w, h, d]], "quiet"], [[0, -1, 0], [[-w, -h, -d], [w, -h, -d], [w, -h, d], [-w, -h, d]], "quiet"],
  ];
  const seen = (n: Space) => { const [x, y, z] = turned(n); return x * s * a - y * c * a + z * b > 0.01; };
  return [
    ...faces.filter(([n]) => seen(n)).map(([, corners, tone]): Part => ({ line: corners.map(put), closed: true, fill: true, tone, weight: "thin", name: "book" })),
    ...(seen([0, 0, 1]) ? [{ arrow: [put([0, -0.65, d]), put([0, 0.7, d])], tone: "ink", name: "book" } as Part] : []),
  ];
};
/** An arrow from one stage of the book to the next, with what is done. */
const then = (label: string, right: number, up: number): Part => {
  const [c, s] = [Math.cos(VIEW.turn * RAD), Math.sin(VIEW.turn * RAD)];
  return { arrow: [[right * c, right * s, up], [(right + 1.5) * c, (right + 1.5) * s, up]], tone: "purple", label, side: "above", name: label };
};

export const LESSON = lesson("operators", "Asking questions of a state", "Where did the ordinary world go?", "Learn what an operator is, how to get averages from amplitudes, why the order of questions matters, and how Newton's law comes out of quantum mechanics.", 144, [
  read("Doing something to a state",
    "Turn an atom around. Shift it a little to the right. Wait a second. Send it through a magnet. Each of these takes a state and makes another state out of it. We call such a thing an operator. The state is a noun, and the operator is a verb.",
    "A state is written in half a bracket, as before: |φ⟩ is “the atom in the state φ”. We write operators as capital letters and put them on the left:",
    "|ψ⟩ = A |φ⟩",
    "In words: start with the state φ (phi), do A to it, and you have the state ψ (psi). Read it from right to left, like the amplitudes. So far this is only a way of writing."),
  read("Verbs that ask",
    "But we will soon meet operators of another sort. There is one for energy, one for momentum and one for position. They do not push the atom about. They are tools with which you put a question to a state.",
    "How can a verb ask a question? By what comes back. If it gives you back the same state, only multiplied by a number, then the number is the answer. If something else comes back, then this state has no single answer. We shall see how that works.",
    "And in the end the operators will answer the question that stands over this lesson. The world is made of amplitudes. So where do balls, forces and F = m a come from?"),
  read("A verb as a table",
    "How do you write down what an operator does? Pick base states, as before, and describe φ by its list of amplitudes, C₁, C₂ and so on. So φ is so much of state 1 and so much of state 2.",
    "Now do A to it. If you know what A makes of state 1 alone and of state 2 alone, then you know what it makes of every mixture, because amplitudes add. The new state has another list, D₁, D₂ and so on. Each new amplitude can get a share from every old one:",
    "D₁ = A₁₁ C₁ + A₁₂ C₂ and D₂ = A₂₁ C₁ + A₂₂ C₂",
    said({ kind: "free", shows: "On the right the two old amplitudes C₁ and C₂, on the left the two new ones D₁ and D₂. Four arrows lead from right to left: A₁₁ from C₁ to D₁, A₂₁ from C₁ to D₂, A₂₂ from C₂ to D₂, and in orange A₁₂ from C₂ to D₁", parts: [
      ...amplitude([5, 1.3], "C₁", "blue"), ...amplitude([5, -1.3], "C₂", "blue"), ...amplitude([0, 1.3], "D₁", "gold"), ...amplitude([0, -1.3], "D₂", "gold"),
      { arrow: [[4.4, 1.3], [0.62, 1.3]], label: "A₁₁", side: "above" }, { arrow: [[4.4, -1.3], [0.62, -1.3]], label: "A₂₂", side: "below" },
      { arrow: [[4.47, 1.02], [0.55, -1.01]], name: "A₂₁" }, { arrow: [[4.47, -1.02], [0.55, 1.01]], tone: "orange", name: "A₁₂" },
      { text: "A₂₁", at: [3.1, 0.72], name: "A₂₁" }, { text: "A₁₂", at: [3.1, -0.72], tone: "orange", name: "A₁₂" }, { text: "old", at: [5, 2.2] }, { text: "new", at: [0, 2.2] }] }),
    "So the operator is a square table of numbers. A₁₂, the orange arrow, tells how much of the old state 2 goes into the new state 1. Read this from right to left too: from 2, to 1."),
  work("Read a table", ["A verb has the table A₁₁ = 0, A₁₂ = 1, A₂₁ = 1, A₂₂ = 0. What does it do? The sketch draws a state as an arrow: its first amplitude goes to the right, and its second one goes up.",
    { kind: "arrows", arrows: [{ label: "", name: "before", tone: "blue", to: [0.6, 0.8] }, { label: "", name: "after", tone: "orange", to: [0.8, 0.6] }], axes: [{ names: ["state 1", "state 2"] }], split: { of: "before", labels: ["0.6", "0.8"] }, also: [{ line: [[0, 0], [0.95, 0.95]], dash: true, tone: "quiet", name: "mirror" }, { text: "before", at: [0.6, 0.88], tone: "blue", name: "before" }, { text: "after", at: [0.95, 0.6], tone: "orange", name: "after" }], alt: "A state drawn as an arrow, 0.6 to the right for state 1 and 0.8 up for state 2. After the swap it is an arrow of 0.8 to the right and 0.6 up. A dotted line runs halfway between the two axes, and the two arrows are mirror images of each other on it." }], [
    ["D₁ = 0 × C₁ + 1 × C₂ = C₂", "Take the first line. The new amplitude for state 1 is what the old one for state 2 was."],
    ["D₂ = 1 × C₁ + 0 × C₂ = C₁", "The second line the same way.", "And the new amplitude for state 2?"],
    ["0.6 and 0.8 becomes 0.8 and 0.6", "Try it on a state. The verb has changed the two around. In the sketch the arrow flips over the dotted line.", point("before", "+mirror", "+after")],
  ], "So this verb means: swap the two states. For ammonia it takes the nitrogen from one side to the other. You see it in the table: nothing goes from a state to itself, and everything goes over."),
  read("The verb behind the table",
    "You met such a table before. The Hamiltonian H, which tells how fast a state changes with time, is just one of these verbs. Its law was iħ × (rate of change of C₁) = H₁₁ C₁ + H₁₂ C₂, and what stands on the right is the first line of a table at work.",
    "If you take other base states, all the numbers in the table change, just as the numbers for a direction change when you turn your axes. The thing you do to the atom is still the same. That is why it pays to think of the verb A, and not of its table."),
  number("An operator has the table A₁₁ = 2, A₁₂ = 1, A₂₁ = 1, A₂₂ = 0. The state has C₁ = 0.6 and C₂ = 0.8. What is the first amplitude of the new state, D₁?", 2, "", "D₁ = A₁₁ C₁ + A₁₂ C₂.", "2 × 0.6 + 1 × 0.8 = 2. This is larger than 1, so its square cannot be a chance. That is allowed. Operators like the one for energy do not make a new state of the atom. They make a list that is useful for working things out."),
  read("Definite answers",
    "Ask an atom: what is your energy? For most states the answer is not certain. But for some special states the answer is always the same. They are what we were looking for with strings, boxes and atoms: the states of definite energy. How do you recognize them?",
    "Look at how they change with time. In such a state all the arrows turn together, as e^(−iEt/ħ). As always with e, the rate of change brings down what stands in front of t:",
    "rate of change of the state = −(iE/ħ) × the state",
    "And the law of change says that iħ times this rate is what H makes of the state. So multiply by iħ. ħ cancels, i times −i is 1, and what is left is E times the state.",
    "So the energy operator H leaves such a state as it is and only multiplies it by a number, and the number is the energy:",
    "H |1⟩ = E₁ |1⟩"),
  work("Which states come back?", ["Let us see this happen in a table. Take a verb with A₁₁ = A₂₂ = 1 and A₁₂ = A₂₁ = 2. We try a few states. (The squares do not add up to 1 here. A common factor would set that right, and we leave it out to keep the numbers whole.) In the sketch the states are arrows again. Blue goes in, and orange comes out.",
    compare(["1 and 0, 2 and 1", "1 and 1, 1 and −1"], tries("The arrow 1 and 0 becomes 1 and 2, and the arrow 2 and 1 becomes 4 and 5. Both come out in a new direction", [[[1, 0], [1, 2]], [[2, 1], [4, 5]]]), tries("The arrow 1 and 1 becomes 3 and 3, three times as long in the same direction. The arrow 1 and −1 becomes −1 and 1, just as long and the other way around. The two blue arrows stand at a right angle", [[[1, 1], [3, 3]], [[1, -1], [-1, 1]]]))], [
    ["1 and 0 becomes 1 and 2", "First line: 1 × 1 + 2 × 0 = 1. Second line: 2 × 1 + 1 × 0 = 2. Something else has come out, a mixture. So state 1 is not special for this verb.", point("left.in1", "+left.out1")],
    ["1 and 1 becomes 3 and 3", "1 + 2 = 3, and 2 + 1 = 3. That is 3 times 1 and 1. The same state has come back, with the number 3. The orange arrow lies along the blue one.", point("right.in1", "+right.out1")],
    ["1 and −1 becomes −1 and 1", "1 − 2 = −1, and 2 − 1 = 1. That is −1 times what we put in. The number is −1. The arrow is turned around, but it still lies on the same line.", "What comes out of 1 and −1? Is it a multiple of what went in?", point("right.in2", "+right.out2")],
    ["2 and 1 becomes 4 and 5", "Twice 2 is 4, but twice 1 is not 5. No single number does it.", point("left.in2", "+left.out2")],
  ], "So this verb has two special states. Its answers are 3 and −1. There is no third, because a list of two numbers has room for only two states that exclude each other. (In the sketch they stand at a right angle.)"),
  read("The only answers",
    "It is the same for every other quantity that can be measured. Each has its operator A. Each A has special states that it only multiplies by a number, and these numbers are the only answers you will ever get when you measure it. (Books call the special states eigenstates and their numbers eigenvalues. “Eigen” is German for “own”.)",
    "Why should we believe that? It is one of the basic rules, and nobody has found it by thinking alone. It is what the experiments show. A magnet splits a beam of atoms into separate spots, with nothing between them. The light of hydrogen has only the colors that belong to its levels."),
  read("Three facts",
    "Three facts make this work.",
    "The numbers are ordinary real numbers, as they must be if a meter is to show them.",
    "Two special states with different answers exclude each other: an atom in one is never found in the other.",
    "And every state is a mixture of the special ones. So they can serve as base states.",
    "I shall prove the first two in a moment. The third has a step of its own a little later. For two states you have found both special ones yourself, more than once."),
  ask("You measure the energy of many atoms, all prepared in the same mixed state. What do you find?", 1, [["The same average value each time", "The average belongs to the whole lot, not to one atom."], ["Always one of the definite energies, now this one and now that", "Right. Only the average over many comes out in between."], ["Any energy whatever", "Only the numbers that belong to the special states ever appear."]]),
  number("The state of these atoms has the amplitude 0.6 for the energy 2 eV and 0.8 for 6 eV. What is the average energy, in eV?", 4.56, "eV", "Square the amplitudes to get the chances. Then weigh each energy with its chance.", "The chances are 0.36 and 0.64. So 0.36 × 2 + 0.64 × 6 = 4.56 eV, though not one atom ever showed 4.56."),
  work("The average in one line", ["You have just used the rule: average = |C₁|² E₁ + |C₂|² E₂. It works if you know the special states and their energies. Often you do not. Is there a way around? Look at the first term."], [
    ["|C₁|² = C₁* C₁", "The star means that the sign of every i is flipped. Try 3 + 2i: (3 − 2i)(3 + 2i) is 9 + 4 = 13, the square of the length."],
    ["The first term is C₁* × E₁ C₁", "We only put E₁ next to C₁. For products of numbers the order does not matter."],
    ["E₁ C₁ is the first amplitude of the state H |ψ⟩", "ψ is so much of state 1 and so much of state 2. H multiplies each special state by its energy. So after H there is E₁ C₁ of state 1 and E₂ C₂ of state 2."],
    ["average = the amplitudes of ψ, starred, times those of H |ψ⟩, added up", "The second term goes the same way. This is what we have added up."],
    ["average energy = ⟨ψ| H |ψ⟩", "That is just the way to write the amplitude to go from one state to another: multiply matching numbers, with a star on those of the end state, and add. Here the start is H |ψ⟩ and the end is ψ.", "Do you remember how to work out ⟨χ | φ⟩ from two lists? Compare."],
  ], "Read it as a sandwich: the state on both sides, the operator in the middle."),
  read("Any base states will do",
    "The nice thing is that this line does not speak of any base states. The amplitude to go from one state to another is one number, whichever stops you choose on the way. It is like the length of an arrow, which does not care how you lay your axes.",
    "So you may use whichever base states you like, even if in them the energy is not definite at all. And it holds for any quantity. Put its operator in the middle, and you get its average."),
  work("Work one through", ["Take ammonia, with the nitrogen above, C₁, or below, C₂. In some unit its energy table is H₁₁ = H₂₂ = 5 and H₁₂ = H₂₁ = −2. A molecule has C₁ = 0.6 and C₂ = 0.8, the arrow ψ in the sketch. What is its average energy?",
    { kind: "arrows", arrows: [{ label: "ψ", tone: "orange", to: [0.6, 0.8] }], axes: [{ names: ["C₁", "C₂"] }, { names: ["even", "odd"], turn: 45, tone: "purple" }], split: { of: "ψ", labels: ["0.99", "0.14"] } }], [
    ["First number of H |ψ⟩: 5 × 0.6 − 2 × 0.8 = 1.4", "First let the verb work, because the sandwich needs the list of H |ψ⟩. This is the first line of the table."],
    ["Second number: −2 × 0.6 + 5 × 0.8 = 2.8", "The second line of the table."],
    ["0.6 × 1.4 + 0.8 × 2.8 = 3.08", "Then multiply each by its partner in ψ and add. (There is no i in these amplitudes, so the stars change nothing.)", "Now close the sandwich. What do you multiply, and with what?"],
    ["The even state has the energy 5 − 2 = 3 and the odd one 5 + 2 = 7", "Now the long way, as a test. We know the special states of ammonia. Even means both amplitudes equal, odd means equal and opposite. (Try the odd one: 1 and −1 becomes 7 and −7.) In the sketch they are the two purple axes.", point("+axes1")],
    ["The amplitude to be even is (0.6 + 0.8)/√2 = 0.99", "The even state has the list 1/√2 and 1/√2. Multiply matching numbers and add. That is how far the arrow ψ reaches along the even axis. So its chance is 0.98, and 0.02 is left for the odd one.", point("ψ", "+along", "+across")],
    ["0.98 × 3 + 0.02 × 7 = 3.08", "Weigh each energy with its chance."],
  ], "It is the same number. But for the long way we had to find the levels first, and for the sandwich we did not."),
  number("The same table again, H₁₁ = H₂₂ = 5 and H₁₂ = H₂₁ = −2. Now the state has C₁ = C₂ = 0.707, so that each square is ½. What is the average energy, in the same units?", 3, "", "Add four products: C₁ H₁₁ C₁ + C₁ H₁₂ C₂ + C₂ H₂₁ C₁ + C₂ H₂₂ C₂. Each C times C is ½.", "½ × (5 − 2 − 2 + 5) = 3. We did not need to know the levels, 3 and 7, for that. In this case the average is equal to the lowest level, because our state happens to be that level."),
  read("Which verbs are questions?",
    "“Turn by 30 degrees” is an operator, but no meter shows its value. So which operators belong to something you can measure?",
    "A meter shows an ordinary number. The average of many readings is an ordinary number too. But amplitudes are full of i's, and so may the table be. So we ask: how must the table look, so that no i is left over in the sandwich, whatever the state is?"),
  work("No i may be left over", ["Look at the sandwich, written out with a table. There are four terms. The sketch is for the last line: to the right goes the ordinary part of a number, and up goes the part with i.",
    said({ kind: "free", shows: "The number 3 + 2i as an arrow, 3 to the right and 2 up. At its tip begins its star, 3 − 2i, which goes 3 to the right and 2 down. Together they reach 6 to the right and nothing up", parts: [
      { arrow: [[-0.4, 0], [7.1, 0]], tone: "quiet", weight: "thin" }, { arrow: [[0, -0.4], [0, 2.8]], tone: "quiet", weight: "thin" }, { text: "i", at: [0, 3.15], tone: "quiet" },
      { line: [[3, 0], [3, 2]], dash: true, tone: "quiet", label: "2", side: "right", name: "number, star" }, { arrow: [[0, 0], [3, 2]], tone: "blue", name: "number" }, { text: "3 + 2i", at: [0.95, 1.5], tone: "blue", name: "number" },
      { arrow: [[3, 2], [6, 0]], tone: "gold", name: "star" }, { text: "3 − 2i", at: [5.15, 1.5], tone: "gold", name: "star" }, { arrow: [[0, 0], [6, 0]], tone: "orange", weight: "thick", name: "sum" }, { text: "6", at: [3, -0.5], tone: "orange", name: "sum" }] })], [
    ["C₁* A₁₁ C₁ + C₁* A₁₂ C₂ + C₂* A₂₁ C₁ + C₂* A₂₂ C₂", "The first line of the table gives A₁₁ C₁ + A₁₂ C₂, and its partner is C₁*. The second line goes with C₂*."],
    ["The numbers on the diagonal must be real", "C₁* C₁ is |C₁|² and has no i. So the first term has none if A₁₁ is an ordinary number. In the same way the last. (And they must be: an atom that is all in state 1 gives the average A₁₁, and nothing else.)"],
    ["The star of C₁* A₁₂ C₂ is C₂* A₁₂* C₁", "Now the two in the middle. To star a product, star every factor. And starring C₁* takes the star away again."],
    ["If A₂₁ = A₁₂*, the third term is the star of the second", "Compare the last line with the third term, C₂* A₂₁ C₁."],
    ["A number plus its star has no i left", "(3 + 2i) + (3 − 2i) = 6. As much as the first arrow goes up, the second comes down. And so the average is real for every state.", "What is 3 + 2i plus its star?", point("number", "+star", "+sum")],
  ], "So there is one way to be sure, for every state. (There is no other. If A₂₁ is not the star of A₁₂, you can always find a state for which an i is left over.)"),
  read("The rule for a question",
    "The two numbers that face each other across the table must be stars of one another, and those on the diagonal must be real:",
    "A₂₁ = A₁₂*",
    "Try it with C₁ = 0.6 and C₂ = 0.8. Let A₁₂ be 2 + i and A₂₁ its star, 2 − i. The two middle terms are 0.48 × (2 + i) + 0.48 × (2 − i) = 1.92. No i is left. Now let both be 2 + i. Then you get 1.92 + 0.96i, and no meter can show that.",
    "In a special state the average is just its number, so all the possible results are real too. That was the first of our three facts. We found the same rule for H before, when we asked that no chance leaks away. Such operators are named Hermitian, after the mathematician Charles Hermite."),
  read("The dagger",
    "For any operator A you can write the table with rows and columns swapped and every number starred. It is called A† (say “A dagger”). Watch the blue and the gold field in the sketch: they change places.",
    compare(["A", "A†"], said({ kind: "free", shows: "A square table with A₁₁ and A₁₂ in the first row, A₂₁ and A₂₂ in the second", parts: table([[["A₁₁", "quiet"], ["A₁₂", "blue"]], [["A₂₁", "gold"], ["A₂₂", "quiet"]]]) }), said({ kind: "free", shows: "The first row has A₁₁ with a star and A₂₁ with a star, the second A₁₂ with a star and A₂₂ with a star", parts: table([[["A₁₁*", "quiet"], ["A₂₁*", "gold"]], [["A₁₂*", "blue"], ["A₂₂*", "quiet"]]]) })),
    "What is it for? In a sandwich ⟨χ| A |φ⟩ we let the verb work to the right, on φ. But there is a state on the left side as well, and it is written with stars. You may let the verb work on that one first. You get the same number, if you use A† there. Why should that be?"),
  work("The verb works to the left", ["Write out the sandwich with lists: D₁ and D₂ for the state χ on the left, C₁ and C₂ for φ on the right."], [
    ["D₁* A₁₁ C₁ + D₁* A₁₂ C₂ + D₂* A₂₁ C₁ + D₂* A₂₂ C₂", "The four terms as before. Only now there are two different states on the two sides."],
    ["= (D₁* A₁₁ + D₂* A₂₁) C₁ + (D₁* A₁₂ + D₂* A₂₂) C₂", "Before, we took the table together with the C's. Now we take it together with the D's. The terms are the same."],
    ["The first bracket is the star of A₁₁* D₁ + A₂₁* D₂", "To star a sum of products, star every factor. And two stars on the same number make none."],
    ["That is the first line of the table A† at work on χ", "Rows and columns are swapped, and every number has a star. So A₁₁* and A₂₁* stand side by side in the first line.", "Look at A₁₁* and A₂₁*. In which table do they stand in one line?"],
  ], "The second bracket goes the same way. So A† tells what A does to the starred state on the left side of a sandwich."),
  read("To the left or to the right",
    "For a question, A† is the same as A, for that is just what our rule says. So a question may work to the left or to the right, as we please. We shall use this at once.",
    "For a turn or a shift, A† is the one that undoes it. You did this with spin one: to translate back, flip the table over its long diagonal and put a star on each number."),
  ask("Three tables all have A₁₁ = A₂₂ = 1. Which one can belong to something you can measure?", 2, [["A₁₂ = 2 and A₂₁ = 3", "Real numbers alone do not help. In a state such as C₁ = 0.6 and C₂ = 0.8i the average would come out with an i in it."], ["A₁₂ = i and A₂₁ = i", "These are equal, but not stars of each other. The star of i is −i."], ["A₁₂ = i and A₂₁ = −i", "Right. An i is allowed inside the table, as long as the number across from it is its star. Every average is then real."]]),
  read("Why different answers exclude each other",
    "I still owe you a proof. Take two special states of the same question A. State a has the number 3 and state b has the number 7. The amplitude to find the one in the other is ⟨a|b⟩. How large is it?",
    "The trick is to work out one and the same sandwich in two ways, once to the right and once to the left."),
  work("One sandwich, read two ways", ["Look at the sandwich ⟨a| A |b⟩."], [
    ["To the right: 7 × ⟨a|b⟩", "First let A work to the right. It multiplies b by 7."],
    ["To the left the verb is A†, and that is A itself", "Now let it work to the left instead. A is a question."],
    ["To the left: 3 × ⟨a|b⟩", "It multiplies a by 3. (The star of 3 is 3, since the answers are real.)"],
    ["7 × ⟨a|b⟩ = 3 × ⟨a|b⟩", "It is the same sandwich, so it must be the same number."],
    ["⟨a|b⟩ = 0", "Seven times something cannot be three times the same thing, unless the thing is zero.", "For which number is seven times it the same as three times it?"],
  ], "An atom that surely gives the answer 3 is never found in the state that gives 7. All we used was that the two numbers differ. (If two states share one number, they need not exclude each other. But you can always choose mixtures of them that do: take away from the second what it has of the first.)"),
  read("For a wave",
    "An electron in an atom has an amplitude at every place, ψ(x), instead of a short list. Then the sum over base states becomes a sum over all places. Cut space into small pieces, like the strips in the sketch. In each piece the chance is |ψ|² times the size of the piece, because |ψ|² is a chance per volume. So multiply each term by the size of its piece, and add:",
    { kind: "curves", x: [0, 6], y: [0, 1.15], names: ["x", "|ψ|²"], curves: [{ of: "exp(-(x - 3)^2 / 1.6)", tone: "blue" }], area: { from: 0.6, to: 5.4, strips: 12, strip: 8 }, also: [{ text: "one piece", at: [4.85, 0.7] }] },
    "average energy = sum over all space of ψ* (Hψ) × (size of the piece)",
    "(We take it that the chances |ψ|² add up to 1, as they should.)",
    "What is Hψ? You know it already. It is the left side of Schrödinger's equation: −ħ²/2m times the bend of ψ, plus the potential energy V times ψ."),
  read("Who comes first?",
    "One thing to watch. H works on the ψ on its right, before you multiply by ψ*. If you first multiply ψ* by ψ and then let H act, you get nonsense.",
    "See it on an even wave, e^(ikx), an electron that flies along freely. Its arrow has the length 1 everywhere, so ψ* ψ is 1 everywhere. A flat line has no bend, and H would tell you that the electron has no energy of motion at all.",
    "Now do it in the right order. The bend of e^(ikx) is −k² times itself, so Hψ is ħ²k²/2m times ψ. Then multiply by ψ*, and you have ħ²k²/2m, as you should. The order counts, as we shall see."),
  read("Going deeper: Why the special states are enough",
    "One of the three facts is still open: every state is a mixture of the special ones. Here is why, for a list of N amplitudes.",
    "Look at all states whose chances add up to 1, and pick the one with the smallest average of A. Is there one? Yes. The numbers in the table are finite, so the averages have a floor. And the states form a closed surface, like that of a ball. On such a surface there is no edge over which the lowest place could escape, so the lowest value is really reached somewhere.",
    "Call this state |1⟩ and its average a₁. I claim that A only multiplies it. To see it, we suppose the opposite and show that it cannot be."),
  work("Going deeper: The lowest one must be special", ["Suppose A does not only multiply the state |1⟩. Then something else would come out as well. In the sketch states are arrows again. To the right goes what is like |1⟩, and up goes what excludes it.",
    said({ kind: "free", shows: "The state |1⟩ as a level arrow. What A makes of it is a longer arrow that leans up: a₁ to the right and w up. A third arrow is nearly the state |1⟩, but its tip has been moved down a little, by ε", parts: [
      { arrow: [[-0.3, 0], [4.7, 0]], tone: "quiet", weight: "thin" }, { arrow: [[0, -0.9], [0, 2]], tone: "quiet", weight: "thin" }, { text: "χ", at: [0, 2.3], tone: "quiet" },
      { arrow: [[0, 0], [4, 1.4]], tone: "orange", name: "A" }, { text: "A |1⟩", at: [1.75, 1.12], tone: "orange", name: "A" }, { line: [[4, 0], [4, 1.4]], tone: "gold", weight: "thick", label: "w", side: "right", name: "w" },
      { arrow: [[0, 0], [2.4, 0]], tone: "blue", name: "one" }, { text: "|1⟩", at: [2.75, 0.32], tone: "blue", name: "one" }, { arrow: [[0, 0], [2.4, -0.65]], tone: "purple", name: "mixed" }, { line: [[2.4, 0], [2.4, -0.65]], tone: "purple", dash: true, label: "ε", side: "right", name: "mixed" }], rough: "The step ε is drawn much too large." })], [
    ["A |1⟩ = a₁ |1⟩ + w |χ⟩", "Here χ (chi) is a state that excludes |1⟩, and w is a positive number, how much of it there is. (If the arrow of w points another way, we count its turn as part of χ.) The part along |1⟩ has to be a₁, because that is what the sandwich ⟨1| A |1⟩ gives.", point("one", "+A", "+w")],
    ["Mix a tiny bit of χ into our state: |1⟩ − ε |χ⟩", "ε (epsilon) is very small. What is the average of A in this new state? Multiply out its sandwich. There are four terms.", point("one", "+mixed")],
    ["The term without ε is a₁. The two with one ε are −2ε w together", "The first is the sandwich of |1⟩ itself. Then come two terms with one ε. The sandwich ⟨χ| A |1⟩ is w: look at the first line, and remember that χ excludes |1⟩. The other one, ⟨1| A |χ⟩, is its star, also w."],
    ["Everything else goes as ε²", "The last of the four terms has ε twice. And the total chance of the new state is 1 + ε², which changes the average only that little."],
    ["New average: a₁ − 2ε w + (terms with ε²)", "If ε is a thousandth, ε² is a millionth. So for a small enough ε the last part does not count.", "Is this above or below a₁, when ε is very small?"],
    ["So the new average lies below a₁", "But a₁ was the smallest of all! That cannot be."],
  ], "So w must be zero, and |1⟩ is a special state."),
  read("Going deeper: Set it aside and go on",
    "Now set |1⟩ aside and look only at the states that exclude it. A never leads out of this set. For take a state φ in it, so that ⟨1|φ⟩ is zero. Let A work to the left in ⟨1| A |φ⟩, and you get a₁ ⟨1|φ⟩. That is zero too, so what A makes of φ excludes |1⟩ as well.",
    "So you can play the same game there, with one base state fewer. Find the smallest average, set that state aside, and go on.",
    "After N rounds nothing is left. You hold N special states that exclude each other, and a list of N amplitudes has room for no more. So they are a full set of base states, and every state is a mixture of them."),
  work("Going deeper: Try it on ammonia", ["Take the table from “Work one through”, with 5 on the diagonal and −2 beside it. We look for the state with the smallest average.",
    { kind: "curves", x: [0, 180], y: [0, 7.6], names: ["α", "average"], curves: [{ of: "5 - 2 sin(2 pi x / 180)", name: "average" }], marks: [{ x: 45, name: "lowest", drop: ["45°", "3"] }, { x: 135, name: "highest", drop: ["135°", "7"] }] }], [
    ["C₁ = cos α and C₂ = sin α", "Then the chances add up to 1 for every angle α, since cos² α + sin² α = 1. So with one knob, α, we get all the states without an i."],
    ["average = 5 cos² α − 4 sin α cos α + 5 sin² α", "The four terms of the sandwich. The two in the middle are −2 sin α cos α each."],
    ["= 5 − 4 sin α cos α", "The two with 5 make 5 together."],
    ["= 5 − 2 sin 2α", "2 sin α cos α is sin 2α. (Try 30°: 2 × 0.5 × 0.866 is 0.866, and that is sin 60°.) The sketch shows this curve.", point("average")],
    ["Smallest at 45°: 5 − 2 = 3", "A sine is never more than 1, and it is 1 when 2α is 90°. There C₁ and C₂ are equal, so the state is the even one.", point("+lowest")],
    ["The only state that excludes it is the odd one, with 7", "At 135° sin 2α is −1, and the average is 5 + 2.", point("lowest", "+highest")],
  ], "One round, and one state is left, just as the proof said. (For a wave the list has no end, and mathematicians had to work harder. But for a particle that is held in one place the idea is the same.)"),
  ask("Why must the state with the lowest average energy be a state of definite energy?", 2, [["Because everything falls into its lowest state after a while and stays there", "It may, if it can give its energy away. But our argument never spoke of time. It only compared states with each other."], ["Because its energy is zero", "Zero is only a choice of where to start counting. The lowest state of hydrogen has −13.6 eV."], ["Because otherwise you could mix in a little of another state and get still lower", "Right. A state that H does more to than multiply always has a lower one next to it. Only at the bottom does this stop."]]),
  read("A good guess is worth a lot",
    "Our third fact has a fine use. Every state is a mixture of the states of definite energy. So its average energy is an average of the levels, and an average is never below the lowest one. (If the levels are 3 and 7, you may get 3.08 or 5 or 6.9, but never 2.9.) It follows that whatever cloud you guess, its average energy is at or above the true lowest level.",
    "So you can hunt for it. Guess a cloud with a knob on it, say its size. Work out the average energy, and turn the knob until the energy is as low as it gets. You will not be below the truth, and you are often surprisingly near it. This is how the energies of atoms and molecules are calculated in practice, with thousands of knobs, turned by a computer.",
    "Try it on hydrogen, for which we know the answer. We take two guesses: a cloud with a sharp point at the nucleus, e^(−r/a), and a smooth one, shaped like a bell, e^(−b r²). The sketch shows both along a line through the nucleus.",
    { kind: "curves", x: [-4, 4], y: [0, 1.12], names: ["", ""], curves: [{ of: "exp(-abs(x))", name: "pointed", tone: "orange" }, { of: "exp(-0.283 x^2)", label: "smooth", tone: "blue" }], ticks: { x: [[0, "nucleus"]] }, also: [{ text: "pointed", at: [0.87, 0.12], tone: "orange", name: "pointed" }], alt: "Two curves along a line through the nucleus, both highest there and dying away on both sides. The orange one has a sharp point at the nucleus. The blue one is smooth and round on top, like a bell." }),
  work("What the knob does", ["Why is there a best size? Take the pointed cloud e^(−r/a), where a is the knob. We count in the units of the last lesson, 0.053 nm and 13.6 eV. The average energy has two parts, one from the motion and one from the pull. How do they change with a?",
    { kind: "curves", x: [0, 4], y: [-2.6, 3], names: ["", "energy"], curves: [{ of: "1/x^2", from: 0.625, label: "motion", tone: "gold" }, { of: "-2/x", from: 0.77, label: "pull", tone: "blue" }, { of: "1/x^2 - 2/x", from: 0.366, name: "sum", tone: "orange" }], ticks: { x: [[1, "1"], [2, "2"]] }, also: [{ text: "a", at: [3.88, 0.48] }, { text: "sum", at: [0.78, 0.62], tone: "orange", name: "sum" }, { dot: [1, -1], size: 1.4, name: "best" }, { text: "−1", at: [1.03, -1.42], name: "best" }, { dot: [2, -0.75], size: 1.4, name: "others" }, { dot: [0.5, 0], size: 1.4, name: "others" }], alt: "The energy against the size a of the cloud. The part from the motion, 1/a², is high for a small cloud and falls toward zero. The part from the pull, −2/a, is deep for a small cloud and rises toward zero. Their sum is lowest at a = 1, with −1. At a = ½ it is 0, and at a = 2 it is −¾." }], [
    ["The part from the motion goes as 1/a²", "Stretch a cloud to twice its width. Then it bends four times less: the slopes are half as steep, and they change over twice the way.", point("motion")],
    ["The part from the pull goes as 1/a", "Every distance is doubled, so the electric energy −2/r is halved everywhere.", point("pull")],
    ["average energy = 1/a² − 2/a", "At a = 1 we have the true state of hydrogen, with −1 in all. There the pull gives −2 and the motion costs 1. (In the lesson “What waves tell us about size” we found that the motion costs just half of what the pull gives.)", point("+sum", "+best")],
    ["a = 2 gives −¾, and a = ½ gives 0", "¼ − 1, and 4 − 4. Both are worse than −1.", "Try a cloud twice as wide, and one half as wide.", point("sum", "+others")],
  ], "Too wide, and you lose the pull. Too narrow, and the motion costs too much. (In the experiment the axis shows the average distance of the electron. For this cloud that is 1.5 times a.)"),
  graph("Hunt for the lowest energy", "Change the size of the cloud until its average energy is as low as you can get it.", "guesscloud", "Both are best at the same average distance, 1.5 units. The pointed cloud reaches −13.6 eV, the exact value, because this guess happens to be the true state. The bell-shaped cloud gets to −11.5 eV and no lower. It is the wrong shape, and still only 15% off."),
  ask("You try many clouds for the two electrons of helium. The best of them has an average energy of −77.5 eV. What do you know about the true lowest energy?", 2, [["It is exactly −77.5 eV", "Only if one of your guesses was exactly right, and you cannot know that from the number alone."], ["It is somewhat above −77.5 eV", "It cannot be. An average of levels can never be lower than the lowest of them."], ["It is −77.5 eV or lower", "Right. The measured value is −79.0 eV. A better guess would bring you closer, and never past it."]]),
  read("Where is it, and how fast?",
    "What is the average place of an electron? The chance to be near x is |ψ|², so the average is the sum of x |ψ|², place by place, or of ψ* x ψ. Compare this with the sandwich, the sum of ψ* (Aψ). They agree if the verb makes x ψ out of ψ.",
    "So the operator for position, X, is as simple as can be. It multiplies the wave by x: where x is 2, the wave is doubled, and where x is 3 it is tripled. In the sketch it makes the orange curve out of the blue one.",
    { kind: "curves", x: [0, 4.6], y: [0, 2.8], names: ["x", ""], curves: [{ of: "exp(-0.8 (x - 2.2)^2)", label: "ψ", tone: "blue" }, { of: "x exp(-0.8 (x - 2.2)^2)", label: "x ψ", tone: "orange" }], ticks: { x: [[2, "2"], [3, "3"]] }, also: [
      { arrow: [[2, 0.9685], [2, 1.937]], tone: "purple", label: "× 2", side: "right", name: "doubled" }, { arrow: [[3, 0.5993], [3, 1.798]], tone: "purple", label: "× 3", side: "right", name: "tripled" }] },
    "And the momentum? Here we do it the other way around. We know the special states, and we look for the verb."),
  work("A verb for the momentum", ["A wave with the definite momentum p is e^(i p x/ħ). It must be a special state of the momentum operator P, with the number p. What can you do to this wave that gives p times the same wave? In the sketch each arrow is the wave at one place.",
    compare(["Small momentum", "Large momentum"], turning(15), turning(45), true)], [
    ["The slope of e^(i p x/ħ) is i p/ħ times itself", "As always with e: the slope brings down what stands in front of x. So the slope gives us the same wave back, and there is a p in the number. You see it in the sketch: the larger p is, the more the arrow changes from place to place. We are close.", point("left.arrows", "right.arrows")],
    ["Multiply by ħ/i, and p is left", "ħ/i times i p/ħ is p. So take the slope and multiply by ħ/i.", "What must you multiply i p/ħ by, so that only p is left?"],
    ["P ψ = (ħ/i) × (slope of ψ along x)", "For a pure wave this is right. But every wave is a mixture of such pure ones, and the slope of a sum is the sum of the slopes. So P gives each part its own p, and this holds for all of them."],
    ["average momentum = the sum of ψ* (Pψ) over all places", "Again a sandwich."],
  ], "You could also do it the long way. Take the wave apart into its pure waves, and weigh each p with its chance. The answer is the same, because the sandwich does not care which base states you use."),
  read("The roles swapped",
    "With pure waves as base states the roles are swapped. Then the state is a list of amplitudes, one for each momentum p, and so a curve over p. There P just multiplies by p, and it is X that takes a slope: X is iħ times the slope along p.",
    "So place and momentum are two ways to write down the same state, and neither is better."),
  work("Going deeper: A check on the swapped roles", ["Is X really iħ times the slope along p? Check it on a particle that is surely at x."], [
    ["Its amplitudes for the momenta are e^(−i p x/ħ)", "The amplitude to go from the place x to a momentum p. It has the opposite sign in the power, because start and end are swapped."],
    ["Seen as a curve in p, this has the slope −i x/ħ times itself", "Now x is a fixed number, and p changes. The slope brings down what stands in front of p."],
    ["Times iħ, that is x", "iħ × (−i x/ħ): the two ħ cancel, and i times −i is 1."],
  ], "So this state is a special state of X, with the number x, as it must be."),
  ask("The lowest wave of an electron in a box is a single arch, with no i in it. What is its average momentum?", 1, [["ħ/i times the slope at the middle", "The slope at the middle is zero, but that is not the reason. The average is taken over all places, not at one of them."], ["Zero", "Right. The arch climbs on the left and falls just as much on the right, so the terms ψ × slope cancel. The electron has energy of motion, but it goes left as often as right."], ["It has none, because the electron does not move", "Its average is zero, and that is something else. The average of P² is not zero, and neither is the energy of motion."]]),
  work("The energy, put together", [
    "Now look at the energy. The ordinary formula is p²/2m + V, energy of motion plus potential energy. Put in the operators:",
    "H = P²/2m + V",
    "What does this verb do to a wave?",
  ], [
    ["P² means: do P twice", "Like 5², which is 5 times 5."],
    ["Take the slope twice, which gives the bend of the wave", "The slope of the slope."],
    ["Multiply by ħ/i twice, which gives −ħ²", "ħ times ħ is ħ², and below stands i times i, which is −1."],
    ["So the first part is −ħ²/2m times the bend", "P²ψ divided by 2m. In space there are three such parts, one for each direction."],
    ["Hψ = −(ħ²/2m) ∇²ψ + V ψ", "V only multiplies, like x. That is exactly what stands in Schrödinger's equation."],
  ]),
  read("How to guess the energy",
    "So the operators are connected in the same way as the numbers in ordinary mechanics. This gives you a way to guess H for something new: write down the old formula for the energy, and put operators in it. It is a guess, and experiment has to say if it was right."),
  work("Momentum shifts, energy waits", ["There is another way to see what P is. Take a wave and move it to the right by a tiny distance δ (delta). You stand still at one place. How does the wave change there?",
    { kind: "curves", x: [0, 7], y: [0, 2.6], names: ["x", ""], curves: [{ of: "2.2 exp(-(x - 3.9)^2 / 3)", label: "ψ", tone: "blue" }, { of: "2.2 exp(-(x - 4.7)^2 / 3)", label: "moved", tone: "orange" }], points: { before: [2.6, 1.2525], left: [1.8, 0.5062], now: [2.6, 0.5062] }, also: [
      { line: [[2.6, 0], [2.6, 2.4]], dash: true, tone: "quiet", name: "you" }, { text: "you", at: [2.6, -0.16], name: "you" }, { line: "left now", tone: "ink", weight: "thick", name: "δ" }, { text: "δ", at: [2.4, 0.71], name: "δ" }, { dot: "left", size: 1.2, name: "δ" },
      { line: "now before", tone: "purple", weight: "thick", name: "change" }, { text: "δ × slope", at: [1.2, 1.12], tone: "purple", name: "change" }, { dot: "before", size: 1.2, name: "change" }, { dot: "now", size: 1.2, name: "δ, change" }], rough: "The shift δ is drawn much too large.", alt: "A wave with one crest, and the same wave moved to the right by δ. At the place where you stand the wave rises to the right. After the move you see there what was δ farther to the left, and it is lower, by about δ times the slope. (The shift δ is drawn much too large.)" }], [
    ["You now see what was a little to the left", "Like a train that rolls to the right past your window. The car that comes next is the one that was on the left.", point("you", "+moved", "+δ")],
    ["The wave there changes by −δ times its slope", "If the wave rises to the right, it is lower on the left. With the slope 2 and a shift of 0.1 you now see 0.2 less than before.", point("δ", "+change")],
    ["The slope is (i/ħ) Pψ", "P is ħ/i times the slope. So the slope is P ψ divided by ħ/i, and dividing by ħ/i is multiplying by i/ħ."],
    ["The moved wave is ψ − (i/ħ) δ Pψ", "Put the one into the other. P has done it.", point("ψ", "moved")],
    ["After a short wait Δt the state is ψ − (i/ħ) Δt Hψ", "The law of change says that iħ times the rate of change is Hψ. So the rate is −(i/ħ) Hψ, because 1/i is −i. Multiply by the time Δt.", "Do you remember the law for how a state changes with time? Use it for a short wait."],
  ], "Compare the last two lines. They have the same form. H is the operator that goes with waiting, and P is the one that goes with shifting. Turning by a small angle has one as well, and that is angular momentum."),
  read("Time, place and direction",
    "This is why these quantities are so important. Time, place and direction each have their operator.",
    "Now think of a world in which nothing in the laws depends on where you are. Then it makes no difference whether you first shift a thing and then wait, or first wait and then shift it. In the sketch place runs to the right and time upward, and both ways lead to the same corner. So the verbs P and H may change places. And we saw in the lesson on symmetry what follows: a state that has a certain momentum now has it tomorrow as well. Shifting does nothing to H, and momentum stays the same.",
    said({ kind: "free", shows: "A map with place to the right and time upward. Two ways lead from the lower left corner to the upper right one. The blue way shifts first and then waits, the orange way waits first and then shifts", points: { A: [0, 0], B: [3, 0], C: [0, 1.9], D: [3, 1.9] }, parts: [
      { arrow: "A B", tone: "blue", label: "shift", side: "below" }, { arrow: "B D", tone: "blue", label: "wait", side: "right" }, { arrow: "A C", tone: "orange", label: "wait", side: "left" }, { arrow: "C D", tone: "orange", label: "shift", side: "above" },
      { dot: "A", size: 1.6 }, { dot: "D", size: 1.6 }] }),
    "That is the link between symmetry and conservation from the earlier lesson, in the language of operators."),
  read("The order matters",
    "Put on your socks and then your shoes. Now try it the other way.",
    "With numbers, 3 × 5 is 5 × 3. With verbs you must be careful. Let us see whether X and P can be exchanged. We read from right to left, so X P means: first P, then X. The slope first, and then times x. In P X it is the other way around: first times x, and then the slope."),
  work("X and P in both orders", ["We let both orders work on some wave ψ, and then we subtract."], [
    ["X P ψ = (ħ/i) x × slope of ψ", "First take the slope of ψ, then multiply by x. The ħ/i belongs to P."],
    ["Slope of x ψ = x × slope of ψ + ψ", "Now the other way. First multiply by x, then take the slope of the product x ψ. A product has two factors that can change: ψ changes while x waits, and x changes, with the slope 1, while ψ waits.", "First comes x ψ, and now its slope. How many factors can change?"],
    ["P X ψ = (ħ/i)(x × slope of ψ + ψ)", "Times ħ/i."],
    ["X P ψ − P X ψ = −(ħ/i) ψ", "Subtract. The parts with the slope cancel, whatever the wave is. (Try ψ = x², and leave ħ/i aside. The one order gives x times 2x, or 2x². The other gives the slope of x³, which is 3x². The difference is −x², and that is −ψ.)"],
    ["−ħ/i = iħ", "1/i is −i, because i times −i is 1."],
    ["X P − P X = i ħ", "Since it is the same for every wave, we need not write the wave."],
  ]),
  read("Small, but not zero",
    "In words: the two orders differ by a fixed amount, whatever the state.",
    "The amount is tiny, 1.05 × 10⁻³⁴ in standard units, but it is not zero. A ball that rolls through a room has a place times a momentum of about 1 in the same units, so nobody will ever notice. For an electron in an atom, place times momentum is itself about ħ, and there the difference is everything.",
    "And for x and the momentum along y the order does not matter, since a slope along y does not notice a factor x. As you walk along y, x stays the same."),
  work("Never both at once", ["What does that have to do with uncertainty? Suppose a state had a definite place and a definite momentum at once, say the place 2 and the momentum 5."], [
    ["P ψ = 5 ψ and X ψ = 2 ψ", "Then X and P would only multiply it by two numbers. That is what definite means."],
    ["X P ψ = 10 ψ and P X ψ = 10 ψ", "2 × 5 or 5 × 2. The order could not matter."],
    ["X P ψ − P X ψ = 0", "But the rule says it must be iħ ψ, and that is not zero.", "Does this fit our rule?"],
  ], "So there is no such state. This is the uncertainty principle again. You need not think of clumsy instruments. It is in the algebra."),
  ask("Which two things can an electron have exactly, both at the same time?", 0, [["Its position along x and its momentum along y", "Right. Those two operators may be exchanged, so there are states in which both are definite."], ["Its position along x and its momentum along x", "Their orders differ by iħ. No state gives a definite answer to both."], ["Nothing at all can be known exactly", "One thing alone always can, and so can any set of things whose operators may be exchanged."]]),
  read("Two doors to one room",
    "This little rule is older than Schrödinger's wave. In the summer of 1925 Werner Heisenberg, 23 years old, gave up on orbits that nobody can see. He worked only with what an atom shows: its colors, and how strong they are.",
    said({ kind: "free", shows: "A square table with three columns, from level 1, 2 and 3, and three rows, to level 1, 2 and 3. The field for the jump from 3 to 2 stands out in orange: third column, second row", parts: table(
      [1, 2, 3].map((to) => [1, 2, 3].map((from): [string, Tone] => [from === to ? "" : `${from} to ${to}`, from === 3 && to === 2 ? "orange" : from === to ? "quiet" : "blue"])), { from: ["from 1", "from 2", "from 3"], to: ["to 1", "to 2", "to 3"] }) }),
    "These numbers belong to jumps from one level to another. A jump has a level where it starts and one where it ends. So the numbers form a square table, with a row for each end and a column for each start. The orange field is for the jump from 3 to 2. He found out how two such tables must be multiplied. The result depended on the order, and that worried him.",
    "Max Born, for whom he worked, saw that mathematicians had long known such tables, under the name of matrices. With Pascual Jordan he found X P − P X = iħ."),
  read("One theory, written twice",
    "Half a year later Schrödinger came with his waves. For a few weeks there were two theories of the atom that seemed to have nothing in common but the right answers. Then Schrödinger himself, and others, showed that they are one.",
    "You can see why. A verb is a table if you write the state as a list. It is a slope if you write the state as a wave. The verb is the same.",
    "And both have their strangeness in that one tiny number. If ħ were zero, the order would never matter, and Newton would have been the end of the story."),
  work("Turning", [
    "In ordinary mechanics, the angular momentum about the z axis is x times the momentum along y, minus y times the momentum along x. Put operators in place of the numbers:",
    "Lz = X Py − Y Px",
    "What does this do to a wave? We go around the axis by a tiny angle ε (epsilon) and see how the wave changes on the way.",
    said({ kind: "free", shows: "The axis at O, seen from its end, and a place P that lies x to the right and y up. A small turn by the angle ε moves it along the orange arrow, at a right angle to the line from O. This step has two parts: ε x straight up, and ε y to the left", points: { O: [0, 0], X: [2.6, 0], P: [2.6, 1.5], K: [2.6, 2.28], Q: [2.15, 2.28] }, parts: [
      { line: "O X", tone: "ink", weight: "thin", label: "x", side: "below" }, { line: "X P", tone: "ink", weight: "thin", name: "y" }, { text: "y", at: [2.83, 0.75], name: "y" }, { line: "O P", tone: "quiet", weight: "thin" }, { line: "O Q", tone: "quiet", weight: "thin", name: "turn" }, { angle: "P O Q", label: "ε", name: "ε", out: 1.6 },
      { arrow: "P K", tone: "blue", label: "ε x", side: "right" }, { arrow: "K Q", tone: "purple", label: "ε y", side: "above" }, { arrow: "P Q", tone: "orange", name: "turn" }, { dot: "O", label: "O", side: "below" }, { dot: "P" }], rough: "The angle ε is drawn much too large." }),
  ], [
    ["A point at x, y moves by −ε y along x and by ε x along y", "Two cases show it. From a place straight along x, a small turn takes you along y, by the angle times the distance, ε x. From a place straight along y it takes you backward along x, by ε y. In the sketch the place lies between the two, so it does both.", point("x", "y", "+turn", "+ε", "+ε x", "+ε y")],
    ["The wave changes by ε × (x × slope along y − y × slope along x)", "Each small step changes the wave by step times slope. Add the two steps.", point("ε x", "ε y")],
    ["The bracket is just what stands in Lz, apart from ħ/i", "Py is ħ/i times the slope along y, and Px is ħ/i times the slope along x.", "Compare the bracket with Lz. What is missing?"],
    ["Lz ψ = (ħ/i) × (rate of change of ψ with the angle φ)", "Divide the change by the angle ε, and you have the rate of change as you go around. Here φ is the angle around the axis."],
  ], "It is like momentum, with an angle in place of a distance."),
  read("Why it comes in steps",
    "Which waves come back from Lz, only multiplied by a number? Try e^(i m φ), an arrow that turns as you walk around the axis. Its rate of change with φ is i m times itself. Times ħ/i, that is m ħ. So this is a special state of Lz, with the number m ħ.",
    "And m cannot be just anything. Go around once, and you are back at the same place, where the wave has only one value. So it must meet itself, and its arrow must have turned a whole number of times. In the sketch with m = 1½ it comes back as the purple arrow, and that is not the one you left. m has to be a whole number.",
    compare(["m = 1 fits", "m = 1½ does not"], round(1, "Eight arrows on a ring around the axis. On the way around the arrow turns once, and back at the start it is the same as before"), round(1.5, "Eight arrows on a ring around the axis. On the way around the arrow turns one and a half times, and back at the start it points the opposite way")),
    "That is why angular momentum comes in steps. (The spin of an electron has halves. That is allowed, because the spin is not a wave that you can walk around in space.)"),
  ask("Try it on the wave ψ = x + i y. Its slope along x is 1 and its slope along y is i. What does Lz make of it?", 1, [["Zero", "That happens to a round wave, which stays the same as you go around. This one changes: x times i, minus y times 1, is not zero."], ["ħ times the same wave", "Right. x × i − y × 1 is i (x + i y), and the ħ/i in front takes the i away. So this is a special state of Lz with the number ħ, which means m = 1. (Written with the angle it is r e^(iφ).) You met it in hydrogen, as the p cloud with m = 1."], ["i ħ times the same wave", "You left out the i below the ħ. And a quantity that a meter can show never has an i in its answer."]]),
  read("Turn a book",
    "Are Lx, Ly and Lz friendly with each other? Take a book. Turn it a quarter turn about one axis and then about another. Do it in the opposite order, and it lies differently. So they cannot be exchanged.",
    "Try it with a real one. Lay it flat in front of you. Tip it up toward you by a quarter turn, and then turn it a quarter turn to the left, as on a turntable. Now begin again, and do the turn to the left first. In the sketch the arrow on the orange cover points to the top of the page.",
    said({ kind: "free", shows: "The same book in two rows of three pictures. It begins flat, with its cover up and the top of the page away from you. In the upper row it is first tipped up toward you and then turned to the left: it stands upright and its cover faces right. In the lower row it is first turned to the left and then tipped up: it stands on its long side, and its cover faces you, with the top of the page to the left", view: VIEW, parts: [
      ...book([], 0, 3.4), then("tip up", 1.75, 3.4), ...book([tip], 4.9, 3.4), then("turn", 6.3, 3.4), ...book([tip, turnLeft], 9.4, 3.4),
      ...book([], 0, 0), then("turn", 1.75, 0), ...book([turnLeft], 4.9, 0), then("tip up", 6.65, 0), ...book([turnLeft, tip], 9.4, 0)] })),
  work("By how much does the order matter?", ["Lx is Y Pz − Z Py, and Ly is Z Px − X Pz. It is the same pattern as for Lz, with the letters moved on. Multiply them out in both orders and subtract."], [
    ["Lx Ly = Y Pz Z Px − Y Pz X Pz − Z Py Z Px + Z Py X Pz", "Each part of the first bracket with each part of the second."],
    ["Ly Lx has the same four in the other order, and the two in the middle cancel", "Nearly everything in them may be exchanged: places with places, momenta with momenta, and a place with the momentum along another line. Only Z and Pz do not get along. In each of the two in the middle one of these is missing, so the order does not matter.", "Which two letters in these products may not change places?"],
    ["The first leaves Y Px × (Pz Z − Z Pz)", "In Lx Ly the Pz stands before the Z, in Ly Lx after it. Y and Px get along with everything here, so we take them out in front."],
    ["The last leaves X Py × (Z Pz − Pz Z)", "Here it is the other way around."],
    ["What stays is (X Py − Y Px) × (Z Pz − Pz Z)", "Turn the bracket of the first around, and it gets a minus sign. Then both have the same bracket."],
    ["Lx Ly − Ly Lx = iħ Lz", "The second bracket is iħ, by our rule, and the first is Lz."],
  ], "If you know one part of the angular momentum, the other two are uncertain. (Only when all three are zero can you know them all. Then both sides are zero.)"),
  read("The length can be known",
    "But the length can be known with it, because no turn changes the length of an arrow. Lz is the verb that goes with turning about z. Whether you ask for the length and then turn, or turn and then ask, you get the same. So the length may change places with Lz, and there are states in which both are definite.",
    "The operator L² = Lx² + Ly² + Lz² has the numbers l(l + 1)ħ², the same ones that we met in hydrogen. There the cost of going around was l(l + 1)/r².",
    said({ kind: "free", shows: "An upright axis z and an arrow L that leans away from it. Its length is 1.41 ħ and its part along z is ħ. The tip lies on a level ring around the axis, and it may be anywhere on this ring", view: { turn: 0, lift: 22 }, points: { O: [0, 0, 0], top: [0, 0, 1], tip: [0.94, -0.342, 1] }, parts: [
      { line: [[0, 0, 0], [0, 0, 1.75]], tone: "quiet", weight: "thin", label: "z", side: "above" }, { circle: "top", r: 1, around: [0, 0, 1], tone: "gold", fill: true, weight: "normal", name: "ring" }, { line: "top tip", dash: true, tone: "quiet", name: "ring" },
      { line: "O top", tone: "blue", weight: "thick", label: "ħ", is: 1, side: "left", name: "part" }, { arrow: "O tip", tone: "orange", label: "√2 ħ", is: 1.414, side: "right", name: "L" }, { dot: "O" }] }),
    "The sketch shows it for l = 1 and m = 1. The length is √2 ħ, and the part along z is ħ. The parts along x and y are not known, so the tip of the arrow may be anywhere on the ring."),
  number("An electron has l = 2. Its angular momentum along any axis is at most 2ħ. How long is the whole arrow, in units of ħ?", 2.449, "ħ", "The square of the length is l(l + 1).", "√(2 × 3) = √6 = 2.449. The arrow is longer than its largest part along an axis. So it can never point exactly along the axis. If it did, the other two parts would both be exactly zero, and all three would be known. That is possible only for l = 0."),
  read("How averages change",
    "Now to the ordinary world. What we see of a big thing are averages. A ball is made of countless atoms, each with its cloud, and what we call its place is the middle of it all.",
    "So we ask: how does an average ⟨ψ| A |ψ⟩ change with time? Every state follows the law with H in it. If we put that into the sandwich, we get a law for the average of anything we like."),
  work("The rate of an average", ["The sandwich has three parts, the state on the left, the verb and the state on the right. Which of them change?"], [
    ["The state on the right changes at the rate −(i/ħ) H |ψ⟩", "The law for waiting, from a few steps ago."],
    ["The state on the left changes at the rate +(i/ħ) ⟨ψ| H", "It is the starred one, so −i becomes +i, and it changes with the opposite sign. And H stands to its right, because there everything is read the other way around. (H is a question, so its dagger is H.)", "The state on the left is the starred one. What happens to the i?"],
    ["The verb A stays as it is", "We take the question itself not to change. Where the electron is may change, but not what “where” means."],
    ["From the left: (i/ħ) ⟨ψ| H A |ψ⟩. From the right: −(i/ħ) ⟨ψ| A H |ψ⟩", "The rule for products: let the left state change while the rest waits, then the right one."],
    ["rate of change of the average of A = average of (i/ħ)(H A − A H)", "Add the two changes. Both are sandwiches with the same bread."],
  ], "In words: what counts is by how much the order of H and A matters."),
  read("Two ways to stand still",
    "First harvest: if A and H can be exchanged, the average of A never changes, in any state. That is what a conservation law is in quantum mechanics. An electron in the round pull of a nucleus keeps its angular momentum, because turning everything changes nothing in H.",
    "There is a second way to get zero. In a state with a definite energy E, H only multiplies by E, whether it works to the right or to the left. So the average of H A is E times the average of A, and the average of A H is the same. They cancel, for every A.",
    compare(["One energy", "Two energies"], moments(40, 40), moments(40, 85), true),
    "In such a state no average ever moves. To see something happen, you must mix two energies. Then their arrows turn at different rates, and the angle between them changes. Follow the two arrows in the sketch from left to right, from one moment to the next. In the upper row they turn together. In the lower row the orange one turns faster."),
  ask("Hydrogen is in its lowest state, a state of definite energy. Its electron has plenty of energy of motion. What does the average position of the electron do as time goes on?", 2, [["It goes around the nucleus", "That is the planet again. If the middle of the cloud went around, an average would change with time, and in a state of definite energy none does."], ["It drifts inward, because a moving charge gives off light", "A charge that swings to and fro does. But here nothing swings, since no average changes. And below the lowest level there is nowhere to go."], ["Nothing, it stays at the nucleus", "Right. H gives the same E on both sides of the sandwich, so no average can change. The motion is real and shows in the average of P². But it goes in all directions alike, and nothing gets anywhere."]]),
  work("How the middle moves", ["Second harvest. Put position for A. We need H X − X H, and H is P²/2m + V."], [
    ["X can be exchanged with V", "Both only multiply. So V drops out, and we need only P² X − X P²."],
    ["X P = P X + iħ", "With P² it cannot be exchanged. Our rule X P − P X = iħ says that whenever X hops over a P from left to right, we get an extra iħ."],
    ["X P² = P X P + iħ P = P² X + 2iħ P", "In X P P it must hop twice. The first hop gives P X P and an extra iħ P. In P X P it hops once more, and there is another iħ P.", "X P² is X P P. How often must X hop to get to the right end?"],
    ["P² X − X P² = −2iħ P, so H X − X H = −(iħ/m) P", "Bring X P² to the other side, and then divide by 2m."],
    ["(i/ħ)(H X − X H) = P/m", "Now multiply by i/ħ, as the law says. ħ cancels. Since i times i is −1, the signs go away."],
    ["rate of change of average x = (average momentum)/m", "Take the average of both sides."],
  ]),
  read("Just like a ball",
    "In words: the middle of the wave moves with a velocity of momentum divided by mass. You would have said the same of a ball.",
    "But a ball does something more. When it is pushed, its momentum changes, by Newton's law. Does the average momentum of a wave do that too? One more round with the same law will tell."),
  work("Newton comes back", ["Now put momentum for A. P can be exchanged with P², but not with V. So only V P − P V counts. Let both orders work on a wave."], [
    ["V P ψ = V × (ħ/i) × slope of ψ", "First the slope, then times V."],
    ["P V ψ = (ħ/i) × (V × slope of ψ + slope of V × ψ)", "In P V ψ we take the slope of the product V ψ, and that has one more part.", "First times V, then the slope. What is the slope of the product V ψ?"],
    ["H P − P H = −(ħ/i) × (slope of V) = iħ × (slope of V)", "Subtract, and only the extra part is left, with a minus sign. And −1/i is i."],
    ["(i/ħ)(H P − P H) = −(slope of V)", "Multiply by i/ħ. i times i is −1, and ħ cancels."],
    ["rate of change of average momentum = −(average slope of V)", "Take the average."],
  ], "And minus the slope of the potential energy is the force: a ball is pushed downhill, and the harder the steeper the hill. So the average momentum changes at the rate of the average force."),
  read("There it is",
    "Put the two laws together. The middle of the wave moves with the velocity momentum/m. So mass times velocity is the momentum. And the momentum changes at the rate of the force. So mass times the rate of change of the velocity is the force. The rate of change of velocity is what we call acceleration.",
    "There it is, F = m a! We did not put it in. It has been hiding in X P − P X = iħ.",
    said({ kind: "free", shows: "A packet that is thrown out level, drawn as a round cloud at four moments, each as long after the last. The cloud gets a little wider on the way. An orange dot marks its middle. The four dots lie on the falling curve of a thrown ball, farther and farther below the level line on which it would go on without a force", parts: [
      { line: [[0, 0], [5, 0]], dash: true, tone: "quiet", name: "level" }, ...[0.45, 0.48, 0.56, 0.68].map((r, i): Part => ({ circle: [1.45 * i, -0.27 * i * i], r, fill: true, tone: "blue", weight: "thin", name: "cloud" })),
      { curve: "-0.27 (x / 1.45)^2", from: 0, to: 5, tone: "orange", dash: true, name: "path" }, ...[0, 1, 2, 3].map((i): Part => ({ dot: [1.45 * i, -0.27 * i * i], tone: "orange", size: 1.4, name: "middle" })),
      { text: "no force", at: [4.4, 0.32], tone: "quiet", name: "level" }, { text: "middle", at: [1.75, -1.35], tone: "orange", name: "middle" }] }),
    "In the sketch a packet is thrown out level, and gravity pulls at all of it alike. The cloud is wide, but its middle, the orange dot, takes the path of a ball.",
    "For a ball the packet is so narrow, compared with everything around it, that the average is all you see."),
  number("Very slow neutrons fly out level from a pipe. Each is a packet of waves. The force of gravity is the same everywhere, so the averages follow Newton exactly. By how many centimeters has the middle of a packet dropped after 0.2 seconds? (g = 9.8 m/s²)", 19.6, "cm", "As for a stone: half of g times the time squared.", "½ × 9.8 × 0.04 = 0.196 m, or 19.6 cm. Falling neutrons have been watched, and they drop like stones, though each one is a wave."),
  read("The small print",
    "Look closely at the last law. It says: the average of the force. It does not say: the force at the average place. For a wide packet that is not the same thing.",
    "Think of a wide packet whose middle lies on the right slope of a hill. A ball at that place would be pushed right, and hard. But a part of the packet lies left of the top, and there the push is to the left. Another part reaches out to flat ground, where there is no push."),
  work("The average of three pushes", ["Put in numbers. The top of the hill is at 0. Say half of the packet is at 1, the large dot in the sketch, a quarter at −1 and a quarter at 3. The pushes there are 0.61 to the right, 0.61 to the left, and 0.03 to the right. (An arrow for 0.03 would be too short to see.)",
    { kind: "curves", x: [-2.9, 4.1], y: [0, 1.35], names: ["", "V"], curves: [{ of: "exp(-x^2 / 2)", tone: "gold", name: "hill" }], land: true, ticks: { x: [[-1, "−1"], [1, "1"], [3, "3"]] }, also: [
      { arrow: [[-1, 0.6065], [-2.03, 0.6065]], tone: "blue", label: "0.61", is: 0.61, side: "above", name: "left" }, { dot: [-1, 0.6065], size: 1.7, tone: "blue", name: "left" },
      { arrow: [[1, 0.6065], [2.03, 0.6065]], tone: "orange", label: "0.61", is: 0.61, side: "above", name: "middle" }, { dot: [1, 0.6065], size: 2.4, tone: "orange", name: "middle" },
      { arrow: [[3, 0.0111], [3.051, 0.0111]], tone: "blue", name: "right" }, { text: "0.03", at: [3.1, 0.16], tone: "blue", name: "right" }, { dot: [3, 0.0111], size: 1.7, tone: "blue", name: "right" }], alt: "A hill with its top at 0, and three pieces of a packet on it. The half at 1 is pushed to the right with 0.61. The quarter at −1, on the other side of the top, is pushed to the left with 0.61. The quarter at 3 lies on nearly flat ground, and is pushed to the right with only 0.03." }], [
    ["A ball at the middle, at 1, feels 0.61", "The average place is ½ × 1 + ¼ × (−1) + ¼ × 3 = 1.", point("middle")],
    ["The packet feels ½ × 0.61 − ¼ × 0.61 + ¼ × 0.03", "Weigh each push with its chance. To the left counts as minus.", "What is the average push on the packet?", point("left", "middle", "right")],
    ["= 0.16", "0.305 − 0.153 + 0.008."],
  ], "So the average is much weaker than the push at the middle, and in time the packet is torn apart, since its pieces are pushed in different ways."),
  read("When Newton is good",
    "So Newton is good when the force hardly changes across the packet. Then all the pieces feel the same push, and it does not matter which one you ask.",
    "When it does change, you see what no ball ever does. The packet spreads, splits, and part of it may leak through where a ball would turn back."),
  graph("When is a packet a ball?", "The potential energy is a hill with its top at 0. The dark curve is the force on a ball at each place. The other is the average force on a packet whose middle is there. Make the packet narrow, then wide.", "widepacket", "At width 0 the two curves are one, and the packet moves like a ball. Already at half the width of the hill the average is clearly weaker. At 3 it has nearly forgotten the hill. For a baseball the packet can be far narrower than an atom, and the hills it meets are meters wide."),
  ask("Why does F = m a work so well for a baseball?", 0, [["Its packet is so narrow that the average force is the force at its middle", "Right. Newton's law holds for averages, and for a baseball there is nothing else to notice."], ["Quantum mechanics does not apply to large things", "It applies to them, and it gives F = m a."], ["The difference X P − P X is zero for heavy things", "It is iħ for everything. But compared with the momentum and the size of a ball, ħ is far too small to matter."]]),
  ask("A quantity A has an operator that can be exchanged with H. What follows?", 1, [["A can never be measured", "On the contrary. It can be known together with the energy."], ["The average of A stays the same for all time, in every state", "Right. Its rate of change is the average of (i/ħ)(H A − A H), and that is zero. This is a conservation law."], ["A must be the energy itself", "The energy is one example. Angular momentum in an atom and momentum in empty space are others."]]),
], ["An operator turns one state into another. With base states chosen, it is a table of numbers.", "Special states are only multiplied by a number. These numbers are the possible results of a measurement, and they are real because A₂₁ = A₁₂*.", "The average of a quantity is the sandwich ⟨ψ| A |ψ⟩. The average energy of any guess is never below the lowest level.", "Position multiplies by x, momentum is ħ/i times the slope, and H = P²/2m + V.", "X P − P X = iħ. The uncertainty principle is contained in this.", "An average changes at the rate of the average of (i/ħ)(H A − A H). If the order does not matter, the quantity is conserved.", "The average momentum changes at the rate of the average force. That is F = m a for the middle of the packet, as long as the force hardly changes across it."]);
