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

export const LESSON = lesson("operators", "Asking questions of a state", "Where did the ordinary world go?", "Learn what an operator is, how to get averages out of amplitudes, why the order of two operators matters, and how Newton's law comes out of quantum mechanics.", 154, [
  read("Doing something to a state",
    "By now we can describe an atom by its amplitudes, but we'd also like to do things to it. We might turn it, shift it a little to the right, send it through a magnet, or just wait a second. Each of these takes one state and turns it into another.",
    "Anything that does that is called an operator. If a state is like a noun, an operator is like a verb. We've been writing a state as half a bracket, so |φ⟩ means “the atom in the state φ”. We'll write an operator as a capital letter and put it on the left:",
    "|ψ⟩ = A |φ⟩",
    "This says: start in the state φ (phi), do A to it, and you end up in the state ψ (psi). You read it from right to left, just like amplitudes. So far that's nothing but notation, but it's about to start working for us."),
  read("Verbs that ask",
    "Some operators don't do anything to the atom at all. There's one for energy, one for momentum and one for position, and what they're good for is asking the state a question. How much energy do you have? Where are you?",
    "The answer is in what comes back. If the operator gives you the same state again, just multiplied by a number, then that number is the answer. If it gives you a different state, then your state had no single answer to that question. It's not obvious that this should work, and we'll spend a good part of the lesson finding out why it does.",
    "It's worth the trouble, because these operators solve a puzzle that's been following us around. If the world is really made of amplitudes, where do baseballs and forces and F = m a come from? By the end of this lesson, we'll be able to derive F = m a from the operators."),
  read("A verb as a table",
    "First we need a way to write down what an operator does. As before, we choose some base states and describe φ by its list of amplitudes, C₁, C₂ and so on, which tell us how much of state 1 it contains, how much of state 2, and so on down the list.",
    "Amplitudes add. So if you know what A does to state 1 alone and to state 2 alone, you know what it does to any mixture of them. The new state has its own list, D₁, D₂ and so on, and each new amplitude can get a contribution from every old one:",
    "D₁ = A₁₁ C₁ + A₁₂ C₂ and D₂ = A₂₁ C₁ + A₂₂ C₂",
    said({ kind: "free", shows: "On the right the two old amplitudes C₁ and C₂, on the left the two new ones D₁ and D₂. Four arrows lead from right to left: A₁₁ from C₁ to D₁, A₂₁ from C₁ to D₂, A₂₂ from C₂ to D₂, and in orange A₁₂ from C₂ to D₁", parts: [
      ...amplitude([5, 1.3], "C₁", "blue"), ...amplitude([5, -1.3], "C₂", "blue"), ...amplitude([0, 1.3], "D₁", "gold"), ...amplitude([0, -1.3], "D₂", "gold"),
      { arrow: [[4.4, 1.3], [0.62, 1.3]], label: "A₁₁", side: "above" }, { arrow: [[4.4, -1.3], [0.62, -1.3]], label: "A₂₂", side: "below" },
      { arrow: [[4.47, 1.02], [0.55, -1.01]], name: "A₂₁" }, { arrow: [[4.47, -1.02], [0.55, 1.01]], tone: "orange", name: "A₁₂" },
      { text: "A₂₁", at: [3.1, 0.72], name: "A₂₁" }, { text: "A₁₂", at: [3.1, -0.72], tone: "orange", name: "A₁₂" }, { text: "old", at: [5, 2.2] }, { text: "new", at: [0, 2.2] }] }),
    "So an operator is a square table of numbers. The orange arrow in the drawing is A₁₂, and it tells you how much of the old state 2 ends up in the new state 1. The little numbers read from right to left too: from 2, to 1."),
  work("Read a table", ["Here's an operator whose table is A₁₁ = 0, A₁₂ = 1, A₂₁ = 1, A₂₂ = 0. What does it do? In the drawing a state is an arrow, with its first amplitude going to the right and its second one going up.",
    { kind: "arrows", arrows: [{ label: "", name: "before", tone: "blue", to: [0.6, 0.8] }, { label: "", name: "after", tone: "orange", to: [0.8, 0.6] }], axes: [{ names: ["state 1", "state 2"] }], split: { of: "before", labels: ["0.6", "0.8"] }, also: [{ line: [[0, 0], [0.95, 0.95]], dash: true, tone: "quiet", name: "mirror" }, { text: "before", at: [0.6, 0.88], tone: "blue", name: "before" }, { text: "after", at: [0.95, 0.6], tone: "orange", name: "after" }], alt: "A state drawn as an arrow, 0.6 to the right for state 1 and 0.8 up for state 2. After the swap it is an arrow of 0.8 to the right and 0.6 up. A dotted line runs halfway between the two axes, and the two arrows are mirror images of each other on it." }], [
    ["D₁ = 0 × C₁ + 1 × C₂ = C₂", "The first row of the table says that the new amplitude for state 1 is whatever the old one for state 2 was."],
    ["D₂ = 1 × C₁ + 0 × C₂ = C₁", "The second row does the same thing in the other direction.", "And the new amplitude for state 2?"],
    ["0.6 and 0.8 becomes 0.8 and 0.6", "Try it on an actual state and the two amplitudes trade places. In the drawing, the arrow flips over the dotted line.", point("before", "+mirror", "+after")],
  ], "This operator swaps the two states. For an ammonia molecule, that means moving the nitrogen from one side to the other. You can see that in the table at a glance. The zeros on the diagonal say that nothing stays where it was, and the ones beside them say that everything crosses over."),
  read("The verb behind the table",
    "We've actually been using one of these tables for a while. The Hamiltonian H, which tells us how fast a state changes with time, is an operator. Its law was iħ × (rate of change of C₁) = H₁₁ C₁ + H₁₂ C₂, and the right side of that is just the first row of the table acting on the list.",
    "If you choose different base states, every number in the table changes, the way the components of an arrow change when you turn your axes. But the arrow itself doesn't change, and neither does the thing you're doing to the atom. That's why it's better to think about the operator A itself than about any one of its tables."),
  number("An operator has the table A₁₁ = 2, A₁₂ = 1, A₂₁ = 1, A₂₂ = 0. The state has C₁ = 0.6 and C₂ = 0.8. What is the first amplitude of the new state, D₁?", 2, "", "D₁ = A₁₁ C₁ + A₁₂ C₂.", "2 × 0.6 + 1 × 0.8 = 2. If you square that you get 4, which can't be a chance, and that's all right. An operator like the one for energy doesn't put the atom into a new state. It gives us a list of numbers to calculate with."),
  read("Definite answers",
    "Now let's ask an atom for its energy. For most states there's no single answer. But we've met special ones, in strings and boxes and atoms, where the answer is the same every time: the states of definite energy. How would an operator recognize one?",
    "The clue is in how such a state changes with time. All its amplitudes turn together, as e^(−iEt/ħ), and the rate of change of an e-power brings down whatever multiplies t:",
    "rate of change of the state = −(iE/ħ) × the state",
    "The law of change says that if we multiply this rate by iħ, we get what H does to the state. On the right side the ħ cancels and i times −i is 1, so all that's left is E times the state.",
    "That means the energy operator gives a state of definite energy right back, multiplied by a number, and the number is its energy:",
    "H |1⟩ = E₁ |1⟩"),
  work("Which states come back?", ["Let's watch that happen with an actual table. Take A₁₁ = A₂₂ = 1 and A₁₂ = A₂₁ = 2, and try it on a few states to see which ones come back. To keep the numbers whole, we won't bother to make the squares add up to 1, since that's only a common factor. In the drawing, the blue arrows go in and the orange ones come out.",
    compare(["1 and 0, 2 and 1", "1 and 1, 1 and −1"], tries("The arrow 1 and 0 becomes 1 and 2, and the arrow 2 and 1 becomes 4 and 5. Both come out in a new direction", [[[1, 0], [1, 2]], [[2, 1], [4, 5]]]), tries("The arrow 1 and 1 becomes 3 and 3, three times as long in the same direction. The arrow 1 and −1 becomes −1 and 1, just as long and in the opposite direction. The two blue arrows are at right angles", [[[1, 1], [3, 3]], [[1, -1], [-1, 1]]]))], [
    ["1 and 0 becomes 1 and 2", "The first row of the table gives 1 × 1 + 2 × 0 = 1, and the second gives 2 × 1 + 1 × 0 = 2. We put in pure state 1 and got a mixture, so state 1 isn't special for this operator.", point("left.in1", "+left.out1")],
    ["1 and 1 becomes 3 and 3", "This one does come back, multiplied by 3. The orange arrow is longer than the blue one but points in exactly the same direction.", point("right.in1", "+right.out1")],
    ["1 and −1 becomes −1 and 1", "This one comes back too, with the number −1. The arrow has flipped around, but it's still on the same line.", "What comes out of 1 and −1? Is it a multiple of what went in?", point("right.in2", "+right.out2")],
    ["2 and 1 becomes 4 and 5", "The 2 was doubled but the 1 wasn't, so no single number will do it, and this state isn't special either.", point("left.in2", "+left.out2")],
  ], "We've found two special states, and their answers are 3 and −1. You can stop looking for a third. The two arrows are at right angles, and as we'll soon prove, for anything you can measure that always happens when two special states have different answers. On a flat page there's no room for another arrow at right angles to both."),
  read("The only answers",
    "The same thing is true of every quantity you can measure. Each one has an operator A, and each operator has its special states, which it only multiplies by a number. Those numbers are the only results you'll ever get when you measure that quantity. In books you'll find the special states called eigenstates and their numbers eigenvalues, from the German word “eigen”, which means “own”.",
    "Why should we believe that? Nobody has derived it from something simpler. It's one of the basic rules of quantum mechanics, and we believe it because it's what experiments show. A magnet splits a beam of atoms into a few separate spots with nothing in between, and glowing hydrogen gives off only those colors that fit its energy levels."),
  read("Three facts",
    "To use this idea, we're going to rely on three facts about any quantity you can measure.",
    "First, the special numbers are real, with no i in them. They'd better be, if a meter is going to show them.",
    "Second, two special states with different answers exclude each other, so an atom that's in one of them is never found in the other.",
    "Third, every state is a mixture of the special ones, which means we can use them as base states.",
    "None of these is obvious, and we'll prove all three as we go along. But first let's see what they're good for."),
  ask("You measure the energy of many atoms, all prepared in the same mixed state. What do you find?", 1, [["The same average value each time", "The average belongs to the whole collection of atoms. No single atom has to show it."], ["One of the definite energies each time", "Right. One atom gives this energy, the next may give another. Only the average over many of them comes out in between."], ["Any energy at all", "The only results you'll ever see are the numbers that belong to the special states."]]),
  number("The state of these atoms has the amplitude 0.6 for the energy 2 eV and 0.8 for 6 eV. What is the average energy, in eV?", 4.56, "eV", "Square the amplitudes to get the chances. Then weigh each energy with its chance.", "The chances are 0.36 and 0.64, so the average is 0.36 × 2 + 0.64 × 6 = 4.56 eV, even though not one atom ever showed 4.56."),
  work("The average in one line", ["The rule you just used was average = |C₁|² E₁ + |C₂|² E₂. It's fine as long as you know the special states and their energies, but finding those is usually the hard part. It would be nice to get the average without them, and with a little rearranging we can. Look at the first term."], [
    ["|C₁|² = C₁* C₁", "The star means that you flip the sign of every i. For 3 + 2i, that gives (3 − 2i)(3 + 2i) = 9 + 4 = 13, which is the square of the arrow's length."],
    ["The first term is C₁* × E₁ C₁", "These are ordinary numbers, so we can multiply them in any order, and we choose to put E₁ next to C₁."],
    ["E₁ C₁ is the first amplitude of the state H |ψ⟩", "H multiplies each special state by its energy. So where ψ had an amount C₁ of state 1 and C₂ of state 2, H |ψ⟩ has E₁ C₁ and E₂ C₂."],
    ["average = the amplitudes of ψ, starred, times those of H |ψ⟩, added up", "The second term works the same way, so the whole average is made by pairing up two lists."],
    ["average energy = ⟨ψ| H |ψ⟩", "This is how we get the amplitude to go from one state to another: multiply the matching numbers, with a star on those of the final state, and add. Here we start from H |ψ⟩ and end in ψ.", "Where have you paired up two lists like this before?"],
  ], "It looks like a sandwich, with the state on both sides and the operator in the middle, and that's what we'll call it."),
  read("Any base states will do",
    "The special states got us to this formula, but look at it now: they're not in it anymore. The amplitude to go from one state to another is a single number, and it comes out the same whichever base states you use to calculate it, just as an arrow has the same length however you draw your axes.",
    "So you're free to use whatever base states are convenient, even ones in which the energy isn't definite at all. And nothing in the argument was special to energy. Put the operator of any other quantity in the middle of the sandwich, and you get the average of that quantity."),
  work("Work one through", ["That sounds almost too convenient, so let's test it on ammonia. C₁ is the amplitude for the nitrogen to be above and C₂ for it to be below. In suitable units, the energy table is H₁₁ = H₂₂ = 5 and H₁₂ = H₂₁ = −2. Our molecule has C₁ = 0.6 and C₂ = 0.8, which is the arrow ψ in the drawing. What's its average energy?",
    { kind: "arrows", arrows: [{ label: "ψ", tone: "orange", to: [0.6, 0.8] }], axes: [{ names: ["C₁", "C₂"] }, { names: ["even", "odd"], turn: 45, tone: "purple" }], split: { of: "ψ", labels: ["0.99", "0.14"] } }], [
    ["First number of H |ψ⟩: 5 × 0.6 − 2 × 0.8 = 1.4", "The sandwich needs the list of H |ψ⟩, so we let H act first. This is the first row of its table."],
    ["Second number: −2 × 0.6 + 5 × 0.8 = 2.8", "And this is the second row."],
    ["0.6 × 1.4 + 0.8 × 2.8 = 3.08", "Now pair each number with its partner in ψ and add. There's no i in these amplitudes, so the stars don't change anything.", "Now close the sandwich. What do you multiply, and with what?"],
    ["The even state has the energy 5 − 2 = 3 and the odd one 5 + 2 = 7", "To check, let's also do it the long way, with the special states. For ammonia we know them: the even state has two equal amplitudes, and in the odd one they're equal and opposite. They're the purple axes in the drawing.", point("+axes1")],
    ["The amplitude to be even is (0.6 + 0.8)/√2 = 0.99", "The even state has the list 1/√2 and 1/√2, so we multiply matching numbers and add. In the drawing, this is how far ψ reaches along the even axis. Its square gives a chance of 0.98, which leaves 0.02 for the odd state.", point("ψ", "+along", "+across")],
    ["0.98 × 3 + 0.02 × 7 = 3.08", "Weigh each energy with its chance, and out comes the same number."],
  ], "Both ways agree. But the long way only worked because we already knew the energy levels, and the sandwich never asked for them."),
  number("The same table again, H₁₁ = H₂₂ = 5 and H₁₂ = H₂₁ = −2. Now the state has C₁ = C₂ = 0.707, so that each square is ½. What is the average energy, in the same units?", 3, "", "Add four products: C₁ H₁₁ C₁ + C₁ H₁₂ C₂ + C₂ H₂₁ C₁ + C₂ H₂₂ C₂. Each C times C is ½.", "½ × (5 − 2 − 2 + 5) = 3. That's exactly the lowest level, and it should be, because a state with two equal amplitudes is the even state."),
  read("Which verbs are questions?",
    "“Turn by 30 degrees” is a perfectly good operator, but no meter will ever show you its value. So which operators do belong to something you can measure?",
    "Whatever a meter shows is an ordinary number, and so is the average of many readings. But amplitudes are full of i's, and the table may have some too. So for a measurable quantity, the table has to be built in such a way that every i drops out of the sandwich, no matter what state we put in. What kind of table does that?"),
  work("No i may be left over", ["Let's write out the sandwich with a table and hunt for the i's. For the last step, the drawing shows complex numbers as arrows, with the real part going to the right and the part with i going up.",
    said({ kind: "free", shows: "The number 3 + 2i as an arrow, 3 to the right and 2 up. At its tip begins its star, 3 − 2i, which goes 3 to the right and 2 down. Together they reach 6 to the right and nothing up", parts: [
      { arrow: [[-0.4, 0], [7.1, 0]], tone: "quiet", weight: "thin" }, { arrow: [[0, -0.4], [0, 2.8]], tone: "quiet", weight: "thin" }, { text: "i", at: [0, 3.15], tone: "quiet" },
      { line: [[3, 0], [3, 2]], dash: true, tone: "quiet", label: "2", side: "right", name: "number, star" }, { arrow: [[0, 0], [3, 2]], tone: "blue", name: "number" }, { text: "3 + 2i", at: [0.95, 1.5], tone: "blue", name: "number" },
      { arrow: [[3, 2], [6, 0]], tone: "gold", name: "star" }, { text: "3 − 2i", at: [5.15, 1.5], tone: "gold", name: "star" }, { arrow: [[0, 0], [6, 0]], tone: "orange", weight: "thick", name: "sum" }, { text: "6", at: [3, -0.5], tone: "orange", name: "sum" }] })], [
    ["C₁* A₁₁ C₁ + C₁* A₁₂ C₂ + C₂* A₂₁ C₁ + C₂* A₂₂ C₂", "The first row of the table gives A₁₁ C₁ + A₁₂ C₂, which gets paired with C₁*. The second row gets paired with C₂*."],
    ["The numbers on the diagonal must be real", "If the atom is entirely in state 1, only the first term is left and the average is just A₁₁, so that number has to be real. The same goes for A₂₂ and state 2. And C₁* C₁ is |C₁|², so then the first and last terms never have an i."],
    ["The star of C₁* A₁₂ C₂ is C₂* A₁₂* C₁", "That leaves the two terms in the middle. To see how they're related, take the star of the first one. You star each factor, and a factor that already had a star loses it."],
    ["If A₂₁ = A₁₂*, the third term is the star of the second", "The third term is C₂* A₂₁ C₁, so it matches the line above exactly when A₂₁ is A₁₂*."],
    ["A number plus its star has no i left", "For example, (3 + 2i) + (3 − 2i) = 6. The second arrow goes down exactly as far as the first one goes up. So the two middle terms add up to a real number, whatever the state is.", "What is 3 + 2i plus its star?", point("number", "+star", "+sum")],
  ], "A table like this always gives a real average. It's also the only kind that does: if A₂₁ isn't the star of A₁₂, you can always find some state that leaves an i in the answer."),
  read("The rule for a question",
    "So here's how to recognize the operator of something you can measure. The numbers on the diagonal of its table are real, and any two numbers that face each other across the diagonal are stars of each other:",
    "A₂₁ = A₁₂*",
    "Let's try it with C₁ = 0.6 and C₂ = 0.8. If A₁₂ is 2 + i and A₂₁ is its star, 2 − i, the middle terms are 0.48 × (2 + i) + 0.48 × (2 − i) = 1.92, and the i is gone. If both were 2 + i, you'd get 1.92 + 0.96i, and no meter can show you that.",
    "This also takes care of the first of our three facts. In a special state every measurement gives the same number, so that number is the average, and we've just seen that averages are real.",
    "Operators like this are called Hermitian, after the mathematician Charles Hermite. You've seen the rule before, too. It's what we needed from H to make sure that the chances always add up to 1."),
  read("The dagger",
    "For the second fact we need one more tool. Take the table of any operator A, swap its rows and columns, and put a star on every number. The result is called A†, or “A dagger”. In the drawing, the blue and gold squares trade places.",
    compare(["A", "A†"], said({ kind: "free", shows: "A square table with A₁₁ and A₁₂ in the first row, A₂₁ and A₂₂ in the second", parts: table([[["A₁₁", "quiet"], ["A₁₂", "blue"]], [["A₂₁", "gold"], ["A₂₂", "quiet"]]]) }), said({ kind: "free", shows: "The first row has A₁₁ with a star and A₂₁ with a star, the second A₁₂ with a star and A₂₂ with a star", parts: table([[["A₁₁*", "quiet"], ["A₂₁*", "gold"]], [["A₁₂*", "blue"], ["A₂₂*", "quiet"]]]) })),
    "Here's what it's good for. In a sandwich ⟨χ| A |φ⟩ we've always let A act to the right, on φ. But there's a state on the left too, and we could let the operator act on that one first. You'll get the same number, as long as you use A† there. Let's see why."),
  work("The verb works to the left", ["We'll write out the sandwich once more, this time with two different states. Let χ, on the left, have the list D₁ and D₂, and let φ, on the right, have C₁ and C₂."], [
    ["D₁* A₁₁ C₁ + D₁* A₁₂ C₂ + D₂* A₂₁ C₁ + D₂* A₂₂ C₂", "These are the same four terms as before, except that the starred amplitudes now come from χ."],
    ["= (D₁* A₁₁ + D₂* A₂₁) C₁ + (D₁* A₁₂ + D₂* A₂₂) C₂", "Earlier we grouped the table with the C's. Nothing stops us from grouping it with the D's instead, because it's the same sum."],
    ["The first bracket is the star of A₁₁* D₁ + A₂₁* D₂", "Take the star of every factor. The ones that end up with two stars have none."],
    ["That is the first row of the table A† acting on χ", "In the dagger table, rows and columns are swapped and everything is starred, so A₁₁* and A₂₁* sit side by side in the first row. The second bracket works the same way.", "Which table has A₁₁* and A₂₁* next to each other in one row?"],
  ], "So you can let an operator act to the left, as long as you replace it with A†. If it's the operator of something you can measure, our rule says that A† is just A, so it can act on whichever side we like. For a turn or a shift, A† isn't A but the operator that undoes it. That's how we translated back for spin one, by flipping the table over its diagonal and starring each number."),
  ask("Three tables all have A₁₁ = A₂₂ = 1. Which one can belong to something you can measure?", 2, [["A₁₂ = 2 and A₂₁ = 3", "Having real numbers isn't enough. For a state such as C₁ = 0.6 and C₂ = 0.8i, the average would come out with an i in it."], ["A₁₂ = i and A₂₁ = i", "These two are equal, but they aren't stars of each other. The star of i is −i."], ["A₁₂ = i and A₂₁ = −i", "Right. The table is allowed to have an i in it, as long as the number across from it is its star. Then every average is real."]]),
  read("Why different answers exclude each other",
    "Now we can prove the second fact. Take two special states of the same measurable quantity A. In state a the answer is always 3, and in state b it's always 7. If you have an atom in state b, how likely are you to find it in state a? The amplitude for that is ⟨a|b⟩, so that's what we need to know.",
    "The trick is to calculate one sandwich twice, letting A act to the right the first time and to the left the second time."),
  work("One sandwich, read two ways", ["The sandwich is ⟨a| A |b⟩."], [
    ["To the right: 7 × ⟨a|b⟩", "Acting to the right, A meets b, which is a special state, so it just multiplies by 7."],
    ["To the left, A acts as A†, which is A itself", "That's because A belongs to something we can measure, so its table is its own dagger."],
    ["To the left: 3 × ⟨a|b⟩", "There it meets a and multiplies by 3. Strictly it's the star of 3, but the answers are real, so that's 3 again."],
    ["7 × ⟨a|b⟩ = 3 × ⟨a|b⟩", "We calculated the same sandwich both times, so the results have to be equal."],
    ["⟨a|b⟩ = 0", "Subtract the right side from the left and you have 4 × ⟨a|b⟩ = 0, so the amplitude has to be zero.", "What number gives the same result whether you multiply it by 7 or by 3?"],
  ], "That's the second fact. An atom that's certain to answer 3 will never be found in a state that answers 7. All we needed was that the two numbers are different. If two special states share the same number, they don't have to exclude each other, but you can always choose mixtures of them that do."),
  read("For a wave",
    "So far our states have been short lists. An electron in an atom has an amplitude at every place, ψ(x), so the sum over base states becomes a sum over all of space. Cut space into little pieces, like the strips in the drawing. Since |ψ|² is a chance per volume, the chance for one piece is |ψ|² times its size, and so each term in our sum gets multiplied by the size of its piece:",
    { kind: "curves", x: [0, 6], y: [0, 1.15], names: ["x", "|ψ|²"], curves: [{ of: "exp(-(x - 3)^2 / 1.6)", tone: "blue" }], area: { from: 0.6, to: 5.4, strips: 12, strip: 8 }, also: [{ text: "one piece", at: [4.85, 0.7] }] },
    "average energy = sum over all space of ψ* (Hψ) × (size of the piece)",
    "This takes for granted that all the chances |ψ|² add up to 1, as they should.",
    "And we already know what Hψ is, because it's the left side of Schrödinger's equation: −ħ²/2m times the bend of ψ, plus the potential energy V times ψ."),
  read("Who comes first?",
    "There's one thing to be careful about. H has to act on the ψ to its right before you multiply by ψ*. If you multiply ψ* by ψ first and then let H act on the result, you get nonsense.",
    "You can see it with an electron flying along freely, whose wave is e^(ikx). The amplitude has length 1 everywhere, so ψ* ψ is 1 everywhere. That's a flat line with no bend in it, and H would tell you that this electron has no energy of motion at all.",
    "Do it in the right order and the trouble goes away. The bend of e^(ikx) is −k² times itself, so Hψ is ħ²k²/2m times ψ. Now multiply by ψ*, and you get ħ²k²/2m, which is right. So the order of things matters here, and before long that's going to be the most important thing in the lesson."),
  read("Going deeper: Why the special states are enough",
    "We still owe a proof of the third fact, that every state is a mixture of the special ones. Let's do it for a state described by a list of N amplitudes.",
    "Of all the states whose chances add up to 1, pick the one with the smallest average of A. Are we sure there is one? The numbers in the table are finite, so there's a limit to how low the average can go. And the states form a closed surface, like the surface of a ball. It has no edge where the lowest point could slip away, so some state really does have the smallest average.",
    "Call that state |1⟩ and its average a₁. The claim is that A does nothing to |1⟩ except multiply it. To prove it, we'll suppose that A does something more, and run into a contradiction."),
  work("Going deeper: The lowest one must be special", ["If A did more than multiply |1⟩, something else would have to come out too. In the drawing states are arrows again, with |1⟩ pointing to the right and the states that exclude it pointing up.",
    said({ kind: "free", shows: "The state |1⟩ as a level arrow. What A makes of it is a longer arrow that leans up: a₁ to the right and w up. A third arrow is nearly the state |1⟩, but its tip has been moved down a little, by ε", parts: [
      { arrow: [[-0.3, 0], [4.7, 0]], tone: "quiet", weight: "thin" }, { arrow: [[0, -0.9], [0, 2]], tone: "quiet", weight: "thin" }, { text: "χ", at: [0, 2.3], tone: "quiet" },
      { arrow: [[0, 0], [4, 1.4]], tone: "orange", name: "A" }, { text: "A |1⟩", at: [1.75, 1.12], tone: "orange", name: "A" }, { line: [[4, 0], [4, 1.4]], tone: "gold", weight: "thick", label: "w", side: "right", name: "w" },
      { arrow: [[0, 0], [2.4, 0]], tone: "blue", name: "one" }, { text: "|1⟩", at: [2.75, 0.32], tone: "blue", name: "one" }, { arrow: [[0, 0], [2.4, -0.65]], tone: "purple", name: "mixed" }, { line: [[2.4, 0], [2.4, -0.65]], tone: "purple", dash: true, label: "ε", side: "right", name: "mixed" }], rough: "The step ε is drawn much too large." })], [
    ["A |1⟩ = a₁ |1⟩ + w |χ⟩", "Here χ (chi) is a state that excludes |1⟩, and w says how much of it came out. We can take w to be a positive number, because any i or minus sign can go into χ. The part along |1⟩ has to be a₁, because that's what the sandwich ⟨1| A |1⟩ gives.", point("one", "+A", "+w")],
    ["Mix a tiny bit of χ into our state: |1⟩ − ε |χ⟩", "We'll take ε (epsilon) very small and ask for the average of A in this new state. Its sandwich has four terms.", point("one", "+mixed")],
    ["The term without ε is a₁. The two with one ε are −2ε w together", "The first is the sandwich of |1⟩ with itself. In the next two we need ⟨χ| A |1⟩, and since χ excludes |1⟩, the first line says that it's w. The other one, ⟨1| A |χ⟩, is its star, which is also w."],
    ["Everything else goes as ε²", "The fourth term contains ε twice. The total chance of the new state isn't exactly 1 either, but 1 + ε², and that's just as small a correction."],
    ["New average: a₁ − 2ε w + (terms with ε²)", "If ε is a thousandth, ε² is only a millionth. So once ε is small enough, the last part doesn't matter.", "Is this above or below a₁, when ε is very small?"],
    ["So the new average lies below a₁", "But we picked a₁ because it was the smallest average there is, so this is impossible."],
  ], "The only way out is that w is zero. Then nothing extra comes out, and |1⟩ is a special state."),
  read("Going deeper: Set it aside and go on",
    "That's one special state. To get the rest, set |1⟩ aside and look only at the states that exclude it. If A acts on one of those, does the result still exclude |1⟩? Call the state φ, so ⟨1|φ⟩ is zero, and let A act to the left in ⟨1| A |φ⟩. You get a₁ ⟨1|φ⟩, which is zero as well. So it does.",
    "That means we can play the same game again with one base state fewer. Find the state with the smallest average, set it aside, and repeat.",
    "After N rounds there's nothing left, and you're holding N special states that all exclude each other. A list of N amplitudes has no room for more than that. So they're a complete set of base states, and every state is a mixture of them."),
  work("Going deeper: Try it on ammonia", ["Let's play one round with the table from “Work one through”, which had 5 on the diagonal and −2 in the other two places. Which state has the smallest average?",
    { kind: "curves", x: [0, 180], y: [0, 7.6], names: ["α", "average"], curves: [{ of: "5 - 2 sin(2 pi x / 180)", name: "average" }], marks: [{ x: 45, name: "lowest", drop: ["45°", "3"] }, { x: 135, name: "highest", drop: ["135°", "7"] }] }], [
    ["C₁ = cos α and C₂ = sin α", "Since cos² α + sin² α = 1, the chances add up to 1 for any angle α. So by turning this one knob we go through all the states without an i."],
    ["average = 5 cos² α − 4 sin α cos α + 5 sin² α", "These are the four terms of the sandwich. The two in the middle are −2 sin α cos α each, so we've combined them."],
    ["= 5 − 4 sin α cos α", "The two terms with 5 add up to 5, because cos² α + sin² α = 1."],
    ["= 5 − 2 sin 2α", "This uses the identity 2 sin α cos α = sin 2α. It's the curve in the drawing.", point("average")],
    ["Smallest at 45°: 5 − 2 = 3", "A sine is never larger than 1, and it gets there when 2α is 90°. At 45° the two amplitudes are equal, so this is the even state.", point("+lowest")],
    ["The only state that excludes it is the odd one, with 7", "It's at 135°, where sin 2α is −1 and the average is 5 + 2.", point("lowest", "+highest")],
  ], "So after one round there was one state left, just as the proof promised. For a wave the list never ends, and mathematicians had to work a good deal harder. But for a particle that's held in one place, the idea is the same."),
  ask("Why must the state with the lowest average energy be a state of definite energy?", 2, [["Because everything falls into its lowest state after a while and stays there", "It may, if it can get rid of its energy. But our argument never mentioned time. It only compared states with each other."], ["Because its energy is zero", "Zero is just where we choose to start counting. The lowest state of hydrogen has −13.6 eV."], ["Because otherwise mixing in a bit of another state could lower the average", "Right. If H does more to a state than multiply it, there's always a state close by with a lower average. So the lowest of all has to be one that H only multiplies."]]),
  read("A good guess is worth a lot",
    "The third fact has a very practical use. Every state is a mixture of the states of definite energy, so its average energy is an average of the levels, and an average can't be lower than the lowest number in it. If the levels are 3 and 7, you might get 3.08 or 5 or 6.9, but never 2.9. So if you guess any cloud at all for an electron, its average energy will be at or above the true lowest level.",
    "That gives us a way to hunt for the lowest level. Guess a cloud that has a knob on it, say its size, calculate the average energy, and turn the knob until the energy is as low as it will go. You can't overshoot, and you often land surprisingly close. Chemists calculate the energies of molecules this way, using thousands of knobs and a computer to turn them.",
    "We'll try it on hydrogen, where we know the answer. Our two guesses are a cloud that comes to a sharp point at the nucleus, e^(−r/a), and a smooth one shaped like a bell, e^(−b r²). The drawing shows both along a line through the nucleus.",
    { kind: "curves", x: [-4, 4], y: [0, 1.12], names: ["", ""], curves: [{ of: "exp(-abs(x))", name: "pointed", tone: "orange" }, { of: "exp(-0.283 x^2)", label: "smooth", tone: "blue" }], ticks: { x: [[0, "nucleus"]] }, also: [{ text: "pointed", at: [0.87, 0.12], tone: "orange", name: "pointed" }], alt: "Two curves along a line through the nucleus, both highest there and dying away on both sides. The orange one has a sharp point at the nucleus. The blue one is smooth and round on top, like a bell." }),
  work("What the knob does", ["Why should there be a best size at all? Take the pointed cloud e^(−r/a), where a is the knob. We'll use the units of the last lesson, 0.053 nm for length and 13.6 eV for energy. The average energy has one part from the electron's motion and one from the pull of the nucleus, and each depends on a in its own way.",
    { kind: "curves", x: [0, 4], y: [-2.6, 3], names: ["", "energy"], curves: [{ of: "1/x^2", from: 0.625, label: "motion", tone: "gold" }, { of: "-2/x", from: 0.77, label: "pull", tone: "blue" }, { of: "1/x^2 - 2/x", from: 0.366, name: "sum", tone: "orange" }], ticks: { x: [[1, "1"], [2, "2"]] }, also: [{ text: "a", at: [3.88, 0.48] }, { text: "sum", at: [0.78, 0.62], tone: "orange", name: "sum" }, { dot: [1, -1], size: 1.4, name: "best" }, { text: "−1", at: [1.03, -1.42], name: "best" }, { dot: [2, -0.75], size: 1.4, name: "others" }, { dot: [0.5, 0], size: 1.4, name: "others" }], alt: "The energy against the size a of the cloud. The part from the motion, 1/a², is high for a small cloud and falls toward zero. The part from the pull, −2/a, is deep for a small cloud and rises toward zero. Their sum is lowest at a = 1, with −1. At a = ½ it is 0, and at a = 2 it is −¾." }], [
    ["The part from the motion goes as 1/a²", "If you stretch the cloud to twice its width, its slopes are half as steep, and they take twice the distance to change. So the bend, which is what costs energy, is four times smaller.", point("motion")],
    ["The part from the pull goes as 1/a", "All the distances double, so the electric energy −2/r is cut in half everywhere.", point("pull")],
    ["average energy = 1/a² − 2/a", "At a = 1 we have the true state of hydrogen, with −1 in all. There the pull gives −2 and the motion costs 1, half of what the pull gives, as we found in the lesson “What waves tell us about size”. That fixes the numbers in front.", point("+sum", "+best")],
    ["a = 2 gives −¾, and a = ½ gives 0", "That's ¼ − 1 and 4 − 4, and both are worse than −1.", "Try a cloud twice as wide, and one half as wide.", point("sum", "+others")],
  ], "If the cloud is too wide, the nucleus can't pull on it as strongly. If it's too narrow, the motion costs too much. The best size is where those two balance. In the experiment coming up, the axis shows the electron's average distance, which for this cloud is 1.5 times a."),
  graph("Hunt for the lowest energy", "Try both clouds. Change the size until the average energy is as low as you can get it.", "guesscloud", "Both clouds do best at the same average distance, 1.5 units. The pointed one reaches −13.6 eV, which is exactly right, because that guess happens to be the true state. The bell-shaped one gets to −11.5 eV and no lower. It's the wrong shape, and still it's only 15% off."),
  ask("You try many clouds for the two electrons of helium. The best of them has an average energy of −77.5 eV. What do you know about the true lowest energy?", 2, [["It is exactly −77.5 eV", "Only if one of your guesses was exactly right, and the number alone can't tell you that."], ["It is somewhat above −77.5 eV", "It can't be. An average of the levels is never lower than the lowest of them."], ["It is −77.5 eV or lower", "Right. The measured value is −79.0 eV. A better guess would bring you closer to it, but never past it."]]),
  read("Where is it, and how fast?",
    "We have an operator for energy. What about position and momentum? Start with position. The chance to find the electron near x is |ψ|², so its average position is the sum of x |ψ|² over all places, which we can write as the sum of ψ* x ψ. A sandwich is the sum of ψ* (Aψ), and the two match if the operator turns ψ into x ψ.",
    "So the position operator, X, is as simple as it could be: it multiplies the wave by x. Where x is 2 the wave gets doubled, and where x is 3 it gets tripled, which turns the blue curve in the drawing into the orange one.",
    { kind: "curves", x: [0, 4.6], y: [0, 2.8], names: ["x", ""], curves: [{ of: "exp(-0.8 (x - 2.2)^2)", label: "ψ", tone: "blue" }, { of: "x exp(-0.8 (x - 2.2)^2)", label: "x ψ", tone: "orange" }], ticks: { x: [[2, "2"], [3, "3"]] }, also: [
      { arrow: [[2, 0.9685], [2, 1.937]], tone: "purple", label: "× 2", side: "right", name: "doubled" }, { arrow: [[3, 0.5993], [3, 1.798]], tone: "purple", label: "× 3", side: "right", name: "tripled" }] },
    "For momentum we'll go at it from the other end. We already know the special states, and we have to find the operator that goes with them."),
  work("A verb for the momentum", ["A wave with a definite momentum p is e^(i p x/ħ). So the momentum operator P has to give this wave back, multiplied by p. What could you do to the wave that would have that effect? In the drawing, each arrow is the amplitude at one place.",
    compare(["Small momentum", "Large momentum"], turning(15), turning(45), true)], [
    ["The slope of e^(i p x/ħ) is i p/ħ times itself", "The slope of an e-power brings down whatever multiplies x. So taking the slope gives us the same wave back, with p in front of it, which is nearly what we want. You can see why p shows up: the larger the momentum, the more the arrow turns from one place to the next.", point("left.arrows", "right.arrows")],
    ["Multiply by ħ/i, and p is left", "That gets rid of the i/ħ we didn't want.", "What must you multiply i p/ħ by, so that only p is left?"],
    ["P ψ = (ħ/i) × (slope of ψ along x)", "We found this for a pure wave, but it works for any wave. Every wave is a mixture of pure ones, and the slope of a sum is the sum of the slopes, so each pure part gets multiplied by its own p."],
    ["average momentum = the sum of ψ* (Pψ) over all places", "This is our sandwich again, with P in the middle."],
  ], "You could also take the wave apart into its pure waves and weigh each p with its chance. That's a lot more work, and it gives the same answer, because the sandwich doesn't care which base states you use."),
  read("The roles swapped",
    "We could also have used the pure waves as our base states. Then the state would be a list with one amplitude for each momentum, which is a curve over p instead of over x. In that description it's P that simply multiplies, by p, and X that has to take a slope: X is iħ times the slope along p.",
    "So position and momentum give us two ways to write down the same state, and neither one is more real than the other."),
  work("Going deeper: A check on the swapped roles", ["Is X really iħ times the slope along p? We can test it on a particle that's certain to be at one place x, because X should give that state back, multiplied by x."], [
    ["Its amplitudes for the momenta are e^(−i p x/ħ)", "This is the amplitude to go from the place x to the momentum p. The pure wave was the amplitude to go from p to x, and swapping start and finish puts a star on the amplitude, which flips the sign of the i."],
    ["Seen as a curve in p, this has the slope −i x/ħ times itself", "Now x is fixed and p is what changes, so the slope brings down whatever multiplies p."],
    ["Times iħ, that is x", "The ħ cancels, and i times −i is 1."],
  ], "So the state does come back multiplied by x, just as it should."),
  ask("The lowest wave of an electron in a box is a single arch, with no i in it. What is its average momentum?", 1, [["ħ/i times the slope at the middle", "The slope at the middle does happen to be zero, but that's not the reason. The average is taken over all places, not just one."], ["Zero", "Right. The arch climbs on the left and falls just as much on the right, so the contributions ψ × slope cancel. The electron does have energy of motion, but it goes left as often as it goes right."], ["It has none, because the electron doesn't move", "The average is zero, but that doesn't mean nothing is moving. The average of P² isn't zero, and so neither is the energy of motion."]]),
  work("The energy, put together", [
    "With X and P in hand, we can look at the energy again. In ordinary mechanics it's p²/2m + V, energy of motion plus potential energy. Suppose we simply put operators in place of the numbers:",
    "H = P²/2m + V",
    "Is that the H we've been using? Let's see what it does to a wave.",
  ], [
    ["P² means: do P twice", "That's what squaring means for an operator."],
    ["Take the slope twice, which gives the bend of the wave", "The bend is how fast the slope changes, so it's the slope of the slope."],
    ["Multiply by ħ/i twice, which gives −ħ²", "Squaring ħ/i gives ħ² over i², and i² is −1."],
    ["So the first part is −ħ²/2m times the bend", "We've divided by 2m, as the formula says. In space there's one of these for each of the three directions, and ∇² stands for all three bends together."],
    ["Hψ = −(ħ²/2m) ∇²ψ + V ψ", "V depends only on position, so it just multiplies, the way x does. And this is exactly what's in Schrödinger's equation."],
  ], "The operators are related to each other the same way the numbers are in ordinary mechanics. That's very useful when you meet something new: write down the old formula for its energy, and put operators in it. It's still only a guess, and it takes an experiment to tell you if it's right."),
  work("Momentum shifts, energy waits", ["There's another way to understand P, and it tells you why momentum matters so much. Take a wave and move the whole thing to the right by a tiny distance δ (delta). If you're standing still at one place, how does the wave change where you are?",
    { kind: "curves", x: [0, 7], y: [0, 2.6], names: ["x", ""], curves: [{ of: "2.2 exp(-(x - 3.9)^2 / 3)", label: "ψ", tone: "blue" }, { of: "2.2 exp(-(x - 4.7)^2 / 3)", label: "moved", tone: "orange" }], points: { before: [2.6, 1.2525], left: [1.8, 0.5062], now: [2.6, 0.5062] }, also: [
      { line: [[2.6, 0], [2.6, 2.4]], dash: true, tone: "quiet", name: "you" }, { text: "you", at: [2.6, -0.16], name: "you" }, { line: "left now", tone: "ink", weight: "thick", name: "δ" }, { text: "δ", at: [2.4, 0.71], name: "δ" }, { dot: "left", size: 1.2, name: "δ" },
      { line: "now before", tone: "purple", weight: "thick", name: "change" }, { text: "δ × slope", at: [1.2, 1.12], tone: "purple", name: "change" }, { dot: "before", size: 1.2, name: "change" }, { dot: "now", size: 1.2, name: "δ, change" }], rough: "The shift δ is drawn much too large.", alt: "A wave with one crest, and the same wave moved to the right by δ. At the place where you stand the wave rises to the right. After the move you see there what was δ farther to the left, and it is lower, by about δ times the slope. (The shift δ is drawn much too large.)" }], [
    ["You now see what was a little to the left", "It's like watching a train roll to the right past your window. The car that arrives in front of you is the one that was on your left.", point("you", "+moved", "+δ")],
    ["The wave there changes by −δ times its slope", "If the wave rises to the right, then what comes from the left is lower. The change is the distance times the slope, with a minus sign.", point("δ", "+change")],
    ["The slope is (i/ħ) Pψ", "P is ħ/i times the slope, so we turn that around to get the slope from P."],
    ["The moved wave is ψ − (i/ħ) δ Pψ", "Put the slope into the line before it. So P is what shifts the wave.", point("ψ", "moved")],
    ["After a short wait Δt the state is ψ − (i/ħ) Δt Hψ", "The law of change says that iħ times the rate of change is Hψ. So the rate is −(i/ħ) Hψ, and to get the change over a short time we multiply it by Δt.", "Do you remember the law for how a state changes with time? Use it for a short wait."],
  ], "The last two lines have exactly the same form. P goes with shifting a thing in space, and H goes with waiting. There's an operator that goes with turning, too, and it's the angular momentum."),
  read("Time, place and direction",
    "So energy, momentum and angular momentum aren't just three items on a long list of quantities. They belong to time, place and direction themselves.",
    "Now suppose the laws of nature are the same everywhere. Then it makes no difference whether you shift something and then wait, or wait and then shift it. In the drawing, both routes end at the same corner. That means P and H can be done in either order. And from the lesson on symmetry we know what follows: if a state has a definite momentum now, it will have the same momentum tomorrow.",
    said({ kind: "free", shows: "A map with place to the right and time upward. Two routes go from the lower left corner to the upper right one. The blue route shifts first and then waits, the orange route waits first and then shifts", points: { A: [0, 0], B: [3, 0], C: [0, 1.9], D: [3, 1.9] }, parts: [
      { arrow: "A B", tone: "blue", label: "shift", side: "below" }, { arrow: "B D", tone: "blue", label: "wait", side: "right" }, { arrow: "A C", tone: "orange", label: "wait", side: "left" }, { arrow: "C D", tone: "orange", label: "shift", side: "above" },
      { dot: "A", size: 1.6 }, { dot: "D", size: 1.6 }] }),
    "So momentum is conserved because the laws are the same everywhere, and in the language of operators that takes only one short statement: P and H can trade places. But not every pair of operators can do that, and the most interesting things happen with the ones that can't."),
  read("The order matters",
    "Putting on your socks and then your shoes isn't the same as putting on your shoes and then your socks. With numbers we never worry about that, because 3 × 5 is the same as 5 × 3. But operators are things you do, so we have to check.",
    "Let's check X and P. We read from right to left, so X P means that P goes first: take the slope, then multiply by x. In P X, you multiply by x first and then take the slope."),
  work("X and P in both orders", ["We'll let both orders act on some wave ψ, whatever it may be, and subtract."], [
    ["X P ψ = (ħ/i) x × slope of ψ", "P takes the slope and brings its ħ/i, and then X multiplies by x."],
    ["Slope of x ψ = x × slope of ψ + ψ", "For the other order we need the slope of the product x ψ. Both factors change as you move along, so there are two parts. In one ψ changes and x stays put, and in the other x changes, with slope 1, and ψ stays put.", "First comes x ψ, and now its slope. How many factors can change?"],
    ["P X ψ = (ħ/i)(x × slope of ψ + ψ)", "That slope times ħ/i is what P makes of x ψ."],
    ["X P ψ − P X ψ = −(ħ/i) ψ", "When we subtract, the parts with the slope cancel, whatever wave we started with. All that survives is the extra ψ from the product."],
    ["−ħ/i = iħ", "1/i is −i, so the two minus signs cancel."],
    ["X P − P X = i ħ", "Since it's true for every wave, we can leave the wave out."],
  ], "So the order does matter, and the difference is the same for every state. When two operators give the same result in either order, we say that they commute. X and P don't."),
  read("Small, but not zero",
    "That amount is tiny. ħ is 1.05 × 10⁻³⁴ in standard units, while a ball rolling across a room has a position times a momentum of around 1 in the same units. Nobody is ever going to notice the difference with a ball. But for an electron in an atom, position times momentum is itself only about as big as ħ, and there you can't ignore the difference at all.",
    "Position along x and momentum along y, on the other hand, do commute. If you walk in the y direction, x doesn't change, so the slope along y treats x as just a constant."),
  work("Never both at once", ["What does this have to do with uncertainty? Suppose there were a state with a definite position and a definite momentum at the same time, say position 2 and momentum 5."], [
    ["P ψ = 5 ψ and X ψ = 2 ψ", "That's what definite means: each operator just multiplies the state by its number."],
    ["X P ψ = 10 ψ and P X ψ = 10 ψ", "Then we'd only be multiplying by 2 and by 5, and for numbers the order doesn't matter."],
    ["X P ψ − P X ψ = 0", "But we've just shown that this difference is iħ ψ, for every state, and that isn't zero.", "Does this fit our rule?"],
  ], "That's a contradiction, so there's no such state. This is the uncertainty principle again, but this time we never mentioned a clumsy instrument bumping into the electron. It follows from the rule for X and P alone."),
  ask("Which two things can an electron have exactly, both at the same time?", 0, [["Its position along x and its momentum along y", "Right. The order of those two operators doesn't matter, so there are states in which both are definite."], ["Its position along x and its momentum along x", "The two orders differ by iħ, so no state gives a definite answer to both."], ["Nothing at all can be known exactly", "Any one thing can be, and so can several things at once, as long as their operators commute."]]),
  read("Two doors to one room",
    "This little rule is older than Schrödinger's wave. In the summer of 1925, Werner Heisenberg was 23 years old and had given up on electron orbits, because nobody can see them. He decided to work only with what an atom really shows us, which is the colors of its light and how strong each color is.",
    said({ kind: "free", shows: "A square table with three columns, from level 1, 2 and 3, and three rows, to level 1, 2 and 3. The square for the jump from 3 to 2 stands out in orange: third column, second row", parts: table(
      [1, 2, 3].map((to) => [1, 2, 3].map((from): [string, Tone] => [from === to ? "" : `${from} to ${to}`, from === 3 && to === 2 ? "orange" : from === to ? "quiet" : "blue"])), { from: ["from 1", "from 2", "from 3"], to: ["to 1", "to 2", "to 3"] }) }),
    "Those numbers belong to jumps from one level to another. Since every jump has a level where it starts and a level where it ends, they naturally form a square table. In the drawing, the orange square belongs to the jump from 3 to 2. Heisenberg worked out how two of these tables have to be multiplied, and found to his discomfort that the result depended on the order.",
    "Max Born, whom he was working for, realized that mathematicians had known about such tables for a long time and called them matrices. Together with Pascual Jordan he found the rule X P − P X = iħ."),
  read("One theory, written twice",
    "About half a year later Schrödinger published his waves, and for a little while there were two theories of the atom that seemed to have nothing in common except the right answers. Then Schrödinger and others showed that they're the same theory.",
    "You're in a good position to see why. If you write a state as a list, an operator is a table. If you write the state as a wave, the operator can be a slope. It's the same operator either way.",
    "And in both versions, everything strange comes from that one tiny number. If ħ were zero, the order would never matter, and Newton would have had the last word."),
  work("Turning", [
    "We said that angular momentum goes with turning. In ordinary mechanics, the angular momentum about the z axis is x times the momentum along y, minus y times the momentum along x. Putting operators in place of the numbers gives us",
    "Lz = X Py − Y Px",
    "Let's see if that really has to do with turning. We'll go around the axis by a tiny angle ε (epsilon) and see how the wave changes along the way.",
    said({ kind: "free", shows: "The axis at O, seen from its end, and a place P that lies x to the right and y up. A small turn by the angle ε moves it along the orange arrow, at a right angle to the line from O. This step has two parts: ε x straight up, and ε y to the left", points: { O: [0, 0], X: [2.6, 0], P: [2.6, 1.5], K: [2.6, 2.28], Q: [2.15, 2.28] }, parts: [
      { line: "O X", tone: "ink", weight: "thin", label: "x", side: "below" }, { line: "X P", tone: "ink", weight: "thin", name: "y" }, { text: "y", at: [2.83, 0.75], name: "y" }, { line: "O P", tone: "quiet", weight: "thin" }, { line: "O Q", tone: "quiet", weight: "thin", name: "turn" }, { angle: "P O Q", label: "ε", name: "ε", out: 1.6 },
      { arrow: "P K", tone: "blue", label: "ε x", side: "right" }, { arrow: "K Q", tone: "purple", label: "ε y", side: "above" }, { arrow: "P Q", tone: "orange", name: "turn" }, { dot: "O", label: "O", side: "below" }, { dot: "P" }], rough: "The angle ε is drawn much too large." }),
  ], [
    ["A point at x, y moves by −ε y along x and by ε x along y", "The step has two parts. The distance x to the right turns into a small step up, of length ε x, and the distance y up turns into a small step to the left, of length ε y.", point("x", "y", "+turn", "+ε", "+ε x", "+ε y")],
    ["The wave changes by ε × (x × slope along y − y × slope along x)", "For each part, the change in the wave is the step times the slope in that direction.", point("ε x", "ε y")],
    ["The bracket is Lz without its ħ/i", "Py is ħ/i times the slope along y, and Px is ħ/i times the slope along x.", "How does the bracket differ from Lz?"],
    ["Lz ψ = (ħ/i) × (rate of change of ψ with the angle φ)", "Dividing the change by ε gives the rate at which the wave changes as you go around. Here φ is the angle around the axis."],
  ], "Lz is built just like the momentum, with an angle in place of a distance."),
  read("Why it comes in steps",
    "Now we can find the special states of Lz, and with them the possible values of the angular momentum. Try e^(i m φ), an arrow that turns as you walk around the axis. Its rate of change with φ is i m times itself, and multiplying by ħ/i leaves m ħ. So it's a special state, and its number is m ħ.",
    "But m can't be just anything. If you go around once, you're back where you started, and the wave can have only one value there. So the arrow has to have made a whole number of turns. In the drawing with m = 1½, it comes back as the purple arrow, which doesn't match the one you started with. So m has to be a whole number.",
    compare(["m = 1 fits", "m = 1½ does not"], round(1, "Eight arrows on a ring around the axis. On the way around the arrow turns once, and back at the start it is the same as before"), round(1.5, "Eight arrows on a ring around the axis. On the way around the arrow turns one and a half times, and back at the start it points the opposite way")),
    "That's why angular momentum comes in steps. (An electron's spin does come in halves. It's allowed to, because spin isn't a wave in space that you could walk around.)"),
  ask("Try it on the wave ψ = x + i y. Its slope along x is 1 and its slope along y is i. What does Lz make of it?", 1, [["Zero", "That would happen for a wave that stays the same as you go around. This one changes: x times i, minus y times 1, isn't zero."], ["ħ times the same wave", "Right. x × i − y × 1 is i (x + i y), and the ħ/i in front takes the i away. So this is a special state of Lz with the number ħ, which means m = 1. You met it in hydrogen, as the p cloud with m = 1."], ["i ħ times the same wave", "You left out the i below the ħ. And something you can measure never has an i in its answer."]]),
  read("Turn a book",
    "There's an angular momentum about each of the three axes. Can you know all three at once? That depends on whether the order of the turns matters, and you can find out with a book.",
    "Lay it flat in front of you. Tip it up toward you by a quarter turn, and then turn it a quarter turn to the left, as if it were on a turntable. Now start over and do the turn to the left first, and then tip it up. The book ends up in a different position, as you can see in the drawing, where the arrow on the orange cover points to the top of the page.",
    said({ kind: "free", shows: "The same book in two rows of three pictures. It begins flat, with its cover up and the top of the page away from you. In the upper row it is first tipped up toward you and then turned to the left: it stands upright and its cover faces right. In the lower row it is first turned to the left and then tipped up: it stands on its long side, and its cover faces you, with the top of the page to the left", view: VIEW, parts: [
      ...book([], 0, 3.4), then("tip up", 1.75, 3.4), ...book([tip], 4.9, 3.4), then("turn", 6.3, 3.4), ...book([tip, turnLeft], 9.4, 3.4),
      ...book([], 0, 0), then("turn", 1.75, 0), ...book([turnLeft], 4.9, 0), then("tip up", 6.65, 0), ...book([turnLeft, tip], 9.4, 0)] }),
    "So the order of turns about different axes does matter, and that means Lx, Ly and Lz don't commute with each other. How big is the difference?"),
  work("By how much does the order matter?", ["Lx is Y Pz − Z Py, and Ly is Z Px − X Pz. That's the same pattern as Lz, with x, y and z each moved on to the next letter. We'll multiply them in both orders and subtract."], [
    ["Lx Ly = Y Pz Z Px − Y Pz X Pz − Z Py Z Px + Z Py X Pz", "Multiply each part of the first bracket by each part of the second, and keep the order."],
    ["Ly Lx has the same four in the other order, and the two in the middle cancel", "Almost everything here commutes. The only pair that doesn't is Z and Pz. Each of the two middle products has one of them but not the other, so for those the order makes no difference.", "Which two letters in these products can't trade places?"],
    ["The first leaves Y Px × (Pz Z − Z Pz)", "In Lx Ly, the Pz comes before the Z, and in Ly Lx it comes after. Y and Px don't care where they are, so we can pull them out in front."],
    ["The last leaves X Py × (Z Pz − Pz Z)", "Here it's the other way around, with Z before Pz in Lx Ly."],
    ["What stays is (X Py − Y Px) × (Z Pz − Pz Z)", "Turning Pz Z − Z Pz around gives it a minus sign, and then both products end in the same bracket."],
    ["Lx Ly − Ly Lx = iħ Lz", "The first bracket is Lz. The second is our rule again, this time for z, so it's iħ."],
  ], "So if you know one component of the angular momentum exactly, the other two are uncertain. There's a single exception. If all three are zero, both sides of this rule are zero too, and you can know them all."),
  read("The length can be known",
    "There's one more thing you can know along with Lz, and that's the length of the arrow. Lz goes with turning about the z axis, and turning an arrow doesn't change its length. So it makes no difference whether you ask for the length before the turn or after it, which means there are states where the length and Lz are both definite.",
    "The operator for the square of the length is L² = Lx² + Ly² + Lz², and its possible values are l(l + 1)ħ². We ran into those numbers in hydrogen, where the energy it costs to go around was l(l + 1)/r².",
    said({ kind: "free", shows: "A vertical axis z and an arrow L that leans away from it. Its length is 1.41 ħ and its part along z is ħ. The tip lies on a level ring around the axis, and it may be anywhere on this ring", view: { turn: 0, lift: 22 }, points: { O: [0, 0, 0], top: [0, 0, 1], tip: [0.94, -0.342, 1] }, parts: [
      { line: [[0, 0, 0], [0, 0, 1.75]], tone: "quiet", weight: "thin", label: "z", side: "above" }, { circle: "top", r: 1, around: [0, 0, 1], tone: "gold", fill: true, weight: "normal", name: "ring" }, { line: "top tip", dash: true, tone: "quiet", name: "ring" },
      { line: "O top", tone: "blue", weight: "thick", label: "ħ", is: 1, side: "left", name: "part" }, { arrow: "O tip", tone: "orange", label: "√2 ħ", is: 1.414, side: "right", name: "L" }, { dot: "O" }] }),
    "The drawing shows the case l = 1 and m = 1. The arrow is √2 ħ long, and its part along z is ħ. The parts along x and y aren't known, so its tip could be anywhere on the ring."),
  number("An electron has l = 2. Its angular momentum along any axis is at most 2ħ. How long is the whole arrow, in units of ħ?", 2.449, "ħ", "The square of the length is l(l + 1).", "√(2 × 3) = √6 = 2.449. The arrow is longer than its largest part along any axis, so it can never point exactly along one. If it did, the parts along the other two axes would be exactly zero, and you'd know all three at once, which is only possible for l = 0."),
  read("How averages change",
    "We've come a long way into the world of amplitudes, and it's time to look for the way back out. When you watch a ball, what you see are averages. The ball is made of countless atoms, each with its own cloud, and what you call its position is the middle of all that.",
    "So if we want to find ordinary motion in quantum mechanics, the thing to ask is how an average ⟨ψ| A |ψ⟩ changes with time. We know how every state changes, because H tells us. If we put that into the sandwich, we'll get a law for the average of anything we like."),
  work("The rate of an average", ["The sandwich has three parts: the state on the left, the operator, and the state on the right. Which of them change with time?"], [
    ["The state on the right changes at the rate −(i/ħ) H |ψ⟩", "This is the law of change we used a little while ago, for waiting."],
    ["The state on the left changes at the rate +(i/ħ) ⟨ψ| H", "This one is starred, so −i becomes +i. H now acts to the left, and it can do that unchanged because energy is something we can measure.", "The state on the left is the starred one. What happens to the i?"],
    ["The verb A stays as it is", "The electron's position may change, but what we mean by “position” doesn't."],
    ["From the left: (i/ħ) ⟨ψ| H A |ψ⟩. From the right: −(i/ħ) ⟨ψ| A H |ψ⟩", "As with any product, we let one factor change while the others hold still, and then the other one."],
    ["rate of change of the average of A = average of (i/ħ)(H A − A H)", "Both changes are sandwiches with the same state on the outside, so we can add them into one."],
  ], "The average of a quantity changes only if the order of its operator and H makes a difference. The bigger the difference, the faster it changes."),
  read("Two ways to stand still",
    "The first thing this law tells us is when nothing changes. If A and H commute, the average of A stays the same forever, no matter what the state is. That's what a conservation law is in quantum mechanics. An electron held by a nucleus, for example, keeps its angular momentum, because the pull is the same in every direction and turning everything leaves H the same.",
    "There's also a second way to get zero. In a state with a definite energy E, H just multiplies by E, whichever side it acts on. So H A and A H both have the average E times the average of A, and they cancel, no matter what A is.",
    compare(["One energy", "Two energies"], moments(40, 40), moments(40, 85), true),
    "In a state like that, no average ever changes. To make something happen you have to mix at least two energies. In the drawing, the arrows are the amplitudes of two parts of a state, and time passes from left to right. In the upper row there's only one energy, so the two arrows turn together. In the lower row the orange one turns faster, the angle between them changes, and only then can an average change too."),
  ask("Hydrogen is in its lowest state, a state of definite energy. Its electron has plenty of energy of motion. What does the average position of the electron do as time goes on?", 2, [["It goes around the nucleus", "That's the little planet again. If the middle of the cloud went around, an average would be changing with time, and in a state of definite energy none of them do."], ["It drifts inward, because a moving charge gives off light", "A charge that swings back and forth does give off light. But here no average changes, so nothing is swinging, and there's no lower level to fall to."], ["Nothing, it stays at the nucleus", "Right. H gives the same E on both sides of the sandwich, so no average can change. The motion is real, and you can see it in the average of P², but it goes in all directions equally and never gets anywhere."]]),
  work("How the middle moves", ["Now for something that does move. Let A be the position X, so the middle of the wave is what we're following. We need H X − X H, and H is P²/2m + V."], [
    ["X and V commute", "Both of them just multiply, so their order doesn't matter. V drops out, and we only need P² X − X P²."],
    ["X P = P X + iħ", "This is our rule X P − P X = iħ, written another way. It says that every time X hops over a P from left to right, we pick up an extra iħ."],
    ["X P² = P X P + iħ P = P² X + 2iħ P", "To get all the way to the right, X has to hop over two P's, and each hop leaves behind an extra iħ P.", "X P² is X P P. How often must X hop to get to the right end?"],
    ["P² X − X P² = −2iħ P, so H X − X H = −(iħ/m) P", "Move X P² to the other side, and then divide by 2m, because that's how P² appears in H."],
    ["(i/ħ)(H X − X H) = P/m", "The law tells us to multiply by i/ħ. The ħ cancels, and i times −i is 1."],
    ["rate of change of average x = (average momentum)/m", "Take the average of both sides."],
  ], "So the middle of the wave moves with a velocity equal to its momentum divided by its mass, which is just what you'd say about a ball. But when a ball is pushed, its momentum changes too, the way Newton said. Does the average momentum of a wave do that? The same law will tell us."),
  work("Newton comes back", ["This time let A be the momentum P. It commutes with P² but not with V, so only V P − P V matters. We'll let both orders act on a wave."], [
    ["V P ψ = V × (ħ/i) × slope of ψ", "P acts first and takes the slope, and then V multiplies."],
    ["P V ψ = (ħ/i) × (V × slope of ψ + slope of V × ψ)", "Now P has to take the slope of the product V ψ. Both factors can change, so there are two parts, just as there were with x ψ.", "First times V, then the slope. What is the slope of the product V ψ?"],
    ["H P − P H = −(ħ/i) × (slope of V) = iħ × (slope of V)", "When we subtract, only the extra part survives, with a minus sign. And −1/i is i."],
    ["(i/ħ)(H P − P H) = −(slope of V)", "Multiply by i/ħ, as the law says. This time i times i gives −1."],
    ["rate of change of average momentum = −(average slope of V)", "Take the average of both sides."],
  ], "Minus the slope of the potential energy is something we know well: it's the force. A ball gets pushed downhill, and harder where the hill is steeper. So the average momentum changes at a rate equal to the average force."),
  read("There it is",
    "Put the two laws together. The first says that the velocity of the middle is the momentum divided by m, so the momentum is mass times velocity. The second says that the momentum changes at a rate equal to the force. So mass times the rate of change of the velocity is the force, and the rate of change of velocity is what we call acceleration.",
    "That's F = m a! We never put it in. We put in the energy, P²/2m + V, the law for how states change with time, and X P − P X = iħ, and it came out.",
    said({ kind: "free", shows: "A packet that is thrown out level, drawn as a round cloud at four moments, equally spaced in time. The cloud gets a little wider as it goes. An orange dot marks its middle. The four dots lie on the falling curve of a thrown ball, farther and farther below the horizontal line on which it would go on without a force", parts: [
      { line: [[0, 0], [5, 0]], dash: true, tone: "quiet", name: "level" }, ...[0.45, 0.48, 0.56, 0.68].map((r, i): Part => ({ circle: [1.45 * i, -0.27 * i * i], r, fill: true, tone: "blue", weight: "thin", name: "cloud" })),
      { curve: "-0.27 (x / 1.45)^2", from: 0, to: 5, tone: "orange", dash: true, name: "path" }, ...[0, 1, 2, 3].map((i): Part => ({ dot: [1.45 * i, -0.27 * i * i], tone: "orange", size: 1.4, name: "middle" })),
      { text: "no force", at: [4.4, 0.32], tone: "quiet", name: "level" }, { text: "middle", at: [1.75, -1.35], tone: "orange", name: "middle" }] }),
    "In the drawing, a packet of waves is thrown out level, and gravity pulls on all of it equally. The cloud is wide and gets wider, but its middle, the orange dot, follows the same path a ball would.",
    "For an actual ball, the packet is so narrow compared with everything around it that the middle is all you ever see. So that's where the ordinary world went: it's what the averages do."),
  number("Very slow neutrons fly out level from a pipe. Each is a packet of waves. The force of gravity is the same everywhere, so the averages follow Newton exactly. By how many centimeters has the middle of a packet dropped after 0.2 seconds? (g = 9.8 m/s²)", 19.6, "cm", "As for a stone: half of g times the time squared.", "½ × 9.8 × 0.04 = 0.196 m, or 19.6 cm. People have done this with real neutrons, and they fall the way stones do, even though each one is a wave."),
  read("The small print",
    "But if Newton's law comes out exactly, why did we need quantum mechanics at all? Look closely at what we found. The momentum changes at a rate equal to the average of the force, and that's not the same as the force at the average position. For a wide packet, the two can be very different.",
    "Suppose the middle of a wide packet is on the right side of a hill. A ball sitting there would get a strong push to the right. But the packet also reaches over the top to the left side, where the push is to the left, and out onto the flat ground, where there's hardly any push at all."),
  work("The average of three pushes", ["Let's put numbers on that. The top of the hill is at 0. Say half of the packet is at 1, a quarter is at −1, and a quarter is at 3. The pushes at those three places are 0.61 to the right, 0.61 to the left, and 0.03 to the right, which is too small for an arrow you could see.",
    { kind: "curves", x: [-2.9, 4.1], y: [0, 1.35], names: ["", "V"], curves: [{ of: "exp(-x^2 / 2)", tone: "gold", name: "hill" }], land: true, ticks: { x: [[-1, "−1"], [1, "1"], [3, "3"]] }, also: [
      { arrow: [[-1, 0.6065], [-2.03, 0.6065]], tone: "blue", label: "0.61", is: 0.61, side: "above", name: "left" }, { dot: [-1, 0.6065], size: 1.7, tone: "blue", name: "left" },
      { arrow: [[1, 0.6065], [2.03, 0.6065]], tone: "orange", label: "0.61", is: 0.61, side: "above", name: "middle" }, { dot: [1, 0.6065], size: 2.4, tone: "orange", name: "middle" },
      { arrow: [[3, 0.0111], [3.051, 0.0111]], tone: "blue", name: "right" }, { text: "0.03", at: [3.1, 0.16], tone: "blue", name: "right" }, { dot: [3, 0.0111], size: 1.7, tone: "blue", name: "right" }], alt: "A hill with its top at 0, and three pieces of a packet on it. The half at 1 is pushed to the right with 0.61. The quarter at −1, on the other side of the top, is pushed to the left with 0.61. The quarter at 3 lies on nearly flat ground, and is pushed to the right with only 0.03." }], [
    ["A ball at the middle, at 1, feels 0.61", "The average position of the packet is ½ × 1 + ¼ × (−1) + ¼ × 3 = 1, so that's where a ball would be.", point("middle")],
    ["The packet feels ½ × 0.61 − ¼ × 0.61 + ¼ × 0.03", "We weigh each push with its chance, and a push to the left counts as negative.", "What is the average push on the packet?", point("left", "middle", "right")],
    ["= 0.16", "That's about a quarter of what the ball feels."],
  ], "The middle of this packet won't move the way a ball would. And since its pieces are pushed in different directions, the packet also gets torn apart."),
  read("When Newton is good",
    "So Newton's law works well when the force hardly changes from one side of the packet to the other. Then every part of the packet feels the same push, and the average force is just the force at the middle.",
    "When the force does change across the packet, you see things no ball ever does. The packet spreads, it splits, and part of it may leak through a hill where a ball would have to turn back."),
  graph("When is a packet a ball?", "Here the potential energy is a hill with its top at 0. The dark curve is the force on a ball at each place, and the other curve is the average force on a packet whose middle is at that place. Start with a narrow packet and make it wider.", "widepacket", "At width 0 the two curves are the same, and the packet moves like a ball. By the time it's half as wide as the hill, the average force is clearly weaker, and at 3 the packet hardly notices the hill. A baseball's packet can be far narrower than an atom, and the hills it meets are meters wide."),
  ask("Why does F = m a work so well for a baseball?", 0, [["The force hardly changes across its narrow packet", "Right. Then the average force is the force at the middle. Newton's law holds for averages, and with a baseball there's nothing else to notice."], ["Quantum mechanics doesn't apply to large things", "It does apply to them, and what it gives is F = m a."], ["The difference X P − P X is zero for heavy things", "It's iħ for everything. But ħ is far too small to matter next to the size and the momentum of a ball."]]),
  ask("The operator of a quantity A commutes with H, so their order doesn't matter. What follows?", 1, [["A can never be measured", "It can be, and it can even be known together with the energy."], ["The average of A never changes", "Right. Its rate of change is the average of (i/ħ)(H A − A H), and that's zero in every state. This is a conservation law."], ["A must be the energy itself", "Energy is one example, but there are others, like angular momentum in an atom or momentum in empty space."]]),
], ["An operator turns one state into another. Once you choose base states, it's a table of numbers.", "An operator only multiplies its special states by a number. Those numbers are the possible results of a measurement, and they're real because A₂₁ = A₁₂*.", "The average of a quantity is the sandwich ⟨ψ| A |ψ⟩. The average energy of any guess is never below the lowest level.", "Position multiplies by x, momentum is ħ/i times the slope, and H = P²/2m + V.", "X P − P X = iħ. That's why no state has both a definite position and a definite momentum.", "The average of A changes at a rate equal to the average of (i/ħ)(H A − A H). If A and H commute, the quantity is conserved.", "The average momentum changes at a rate equal to the average force. For the middle of a packet that's F = m a, as long as the force hardly changes across it."]);
