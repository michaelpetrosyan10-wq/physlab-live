import type { Of, Part } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

type Place = [number, number];
/** A place, so far from another and turned by so many degrees against the clock. */
const reach = (r: number, degrees: number, [x, y]: Place = [0, 0]): Place => [x + r * Math.cos((degrees * Math.PI) / 180), y + r * Math.sin((degrees * Math.PI) / 180)];
/** A state in a circle. */
const state = (at: Place, says: string, tone: Part["tone"] = "blue"): Part[] => [{ circle: at, r: 0.5, fill: true, tone, weight: "normal", name: says }, { text: says, at, name: says }];
/** An arrow from one circle to the edge of the next. */
const way = ([x, y]: Place, [u, v]: Place, look: Pick<Part, "name" | "tone" | "label" | "side">): Part => {
  const l = Math.hypot(u - x, v - y), [a, b] = [(u - x) / l, (v - y) / l];
  return { arrow: [[x + 0.58 * a, y + 0.58 * b], [u - 0.62 * a, v - 0.62 * b]], ...look };
};
/** One field of the table, with its lower left corner. */
const field = (x: number, y: number, label: string, tone: Part["tone"]): Part => ({ line: [[x, y], [x + 2.4, y], [x + 2.4, y + 1.5], [x, y + 1.5]], closed: true, fill: true, tone, label });
/** Ammonia with its true proportions: the nitrogen stands 0.38 away from the middle of the triangle, and the hydrogens 0.94. */
const ammonia = (up: number): Of<"free"> => {
  const H = [58, 178, 298].map((angle): [number, number, number] => [...reach(0.94, angle), 0]);
  return { kind: "free", shows: `Three hydrogens in a level triangle, and a nitrogen ${up > 0 ? "above" : "below"} its middle`, view: { turn: 0, lift: 18 }, parts: [
    { line: H, closed: true, fill: true, tone: "gold", weight: "thin", name: "triangle" },
    // Seen from a little above, the triangle lies in front of the far bond when the nitrogen is below.
    ...H.map((at, i): Part => ({ line: [[0, 0, up], at], tone: "ink", dash: up < 0 && i === 0, name: "bonds" })),
    ...H.map((at): Part => ({ thing: "ball", at, size: 0.28, tone: "gold", label: "H", plain: true, side: "in", name: "H" })), { thing: "ball", at: [0, 0, up], size: 0.36, tone: "blue", label: "N", plain: true, side: "in", name: "N" },
  ] };
};
/** Nine equal bits, tip to tail, each turned against the one before, and what they add up to. */
const bits = (turn: number): Of<"free"> => {
  const corners = [...Array(9).keys()].reduce<Place[]>((all, n) => [...all, reach(1, turn * n, all[n])], [[0, 0]]);
  const end = corners[9], beside: Place = turn ? [0, 0] : [0, -0.55];
  return { kind: "free", shows: turn ? `Nine short arrows, tip to tail, each turned by ${turn} degrees against the one before. They run around in a circle, and the arrow from the start to the end is short` : "Nine short arrows in a straight line, and below them one arrow as long as all of them together", parts: [
    ...corners.slice(1).map((corner, n): Part => ({ arrow: [corners[n], corner], tone: "blue", name: "bits" })), { arrow: [beside, [end[0], end[1] + beside[1]]], tone: "orange", weight: "thick", name: "sum" },
  ] };
};

export const LESSON = lesson("hamiltonian", "How states change", "What replaces F = ma?", "Learn to write a quantum state as a list of amplitudes, find the law that moves the list along, and use it on a molecule that turns itself inside out.", 80, [
  read("Choose your states",
    "To describe a direction in space you pick three axes, and then give three numbers: so much east, so much north, so much up. Another person may pick other axes and get other numbers for the same direction.",
    "To describe an atom you do much the same. You pick a set of basic states, such as spin up and spin down. They are called base states. Any other state is then a mixture: so much of this one, so much of that. The numbers in the list are amplitudes, and they are complex. A spin that points sideways along x, for example, has the list 1/√2 and 1/√2. One that points along y has the list 1/√2 and i/√2.",
    "In the last lesson a state with a definite energy just turned like a clock hand. But the amplitudes of base states may do more than turn. They can grow and shrink while time goes on. We want the law that says how. It plays the part that F = m a plays for balls and planets."),
  read("Amplitudes and arrows",
    "You know the short way to write an amplitude. ⟨χ | φ⟩ is the amplitude that something which starts in the state φ (phi) is found in the state χ (chi). Read it from right to left: start at φ, end at χ.",
    "And you know the rule for the ways in between. Say there are two base states, 1 and 2. To get from φ to χ the thing can go by way of 1 or by way of 2. Along each way one thing happens after another, so the amplitudes multiply. And if nobody checks which way it was, the two ways add:",
    "⟨χ | φ⟩ = ⟨χ | 1⟩⟨1 | φ⟩ + ⟨χ | 2⟩⟨2 | φ⟩",
    { kind: "free", shows: "Two ways from a start φ at the right to an end χ at the left. The upper one leads by way of state 1, the lower one by way of state 2", alt: "Two ways from the start φ, at the right, to the end χ, at the left. The upper way leads through state 1: first ⟨1 | φ⟩, then ⟨χ | 1⟩. The lower way leads through state 2: first ⟨2 | φ⟩, then ⟨χ | 2⟩.", parts: [
      ...state([5.6, 0], "φ", "gold"), ...state([2.8, 1.35], "1"), ...state([2.8, -1.35], "2"), ...state([0, 0], "χ", "gold"),
      way([5.6, 0], [2.8, 1.35], { label: "⟨1 | φ⟩", side: "above", tone: "orange", name: "by 1" }), way([2.8, 1.35], [0, 0], { label: "⟨χ | 1⟩", side: "above", tone: "orange", name: "by 1" }),
      way([5.6, 0], [2.8, -1.35], { label: "⟨2 | φ⟩", side: "below", tone: "purple", name: "by 2" }), way([2.8, -1.35], [0, 0], { label: "⟨χ | 2⟩", side: "below", tone: "purple", name: "by 2" }),
    ] },
    "In words: the amplitude to go from φ to 1 and on to χ, plus the same by way of 2. The sketch runs from right to left too, like the formula."),
  read("The same pattern as arrows",
    "Compare this with two ordinary arrows A and B. Their dot product, which tells how much one lies along the other, is Ax Bx + Ay By + Az Bz. With 3 east and 4 north for A, and 2 east and 1 north for B, it is 3 × 2 + 4 × 1 = 10.",
    "It is the same pattern! Multiply matching parts and add up. The states 1 and 2 play the part of east and north, and ⟨1 | φ⟩ is how much of 1 there is in φ. So a state is something like an arrow, and an amplitude is something like a dot product.",
    "There is one difference. For arrows the order does not matter. For states, swapping start and end gives the complex conjugate: ⟨φ | χ⟩ = ⟨χ | φ⟩*. The star means: flip the sign of every i. So 3 + 2i becomes 3 − 2i, the mirror image. The chance is the same both ways, since the size does not change: the two arrows are equally long. (Why there must be a star, you will see soon, when we try it without one.)",
    { kind: "free", shows: "Two arrows from one point, mirror images of each other. One reaches 3 to the right and 2 up, the other 3 to the right and 2 down", points: { O: [0, 0], A: [3, 2], B: [3, -2] }, parts: [
      { arrow: [[-0.5, 0], [4.2, 0]], tone: "quiet", weight: "thin", name: "axes" }, { arrow: [[0, -2.2], [0, 2.4]], tone: "quiet", weight: "thin", label: "i", side: "above", name: "axes" },
      { line: "A B", dash: true, tone: "quiet", name: "axes" }, { arrow: "O A", tone: "orange", label: "3 + 2i", side: "above", name: "number" }, { arrow: "O B", tone: "blue", label: "3 − 2i", side: "below", name: "mirror" },
      { text: "2", at: [3.3, 1], name: "axes" }, { text: "−2", at: [3.4, -1], name: "axes" }, { text: "3", at: [1.75, 0.3], name: "axes" },
    ] }),
  work("The state by itself", ["We want to write down the state φ alone, without asking yet where it will be found. Start from our rule. The sketch shows what we are after, for two numbers without an i.",
    { kind: "arrows", arrows: [{ label: "φ", name: "φ", to: [4, 3] }], axes: [{ names: ["1", "2"] }], split: { of: "φ", labels: ["C₁", "C₂"] } }], [
    ["⟨χ | φ⟩ = ⟨χ | 1⟩⟨1 | φ⟩ + ⟨χ | 2⟩⟨2 | φ⟩", "The ending χ appears in every term."],
    ["| φ⟩ = | 1⟩⟨1 | φ⟩ + | 2⟩⟨2 | φ⟩", "So leave it off, and what remains describes the start alone.", "What remains if you leave off the ending ⟨χ | in every term?", point("φ")],
    ["C₁ = ⟨1 | φ⟩ and C₂ = ⟨2 | φ⟩", "These two are numbers. C₁ is the amplitude to find the thing in state 1, and C₂ is the same for state 2.", point("+along", "+across")],
    ["| φ⟩ = | 1⟩ C₁ + | 2⟩ C₂", "In words: the state φ is so much of 1 and so much of 2. That is just like writing an arrow as so much east and so much north.", point("φ", "along", "across")],
  ], "| φ⟩ is not a number, just as “east” is not a number. It is a state that waits for a question. Put an ending back in front of every term, and you have an amplitude again."),
  read("Bra and ket",
    "You can leave off the start just as well, and then an ending remains. (Dirac cut the word “bracket” in two. ⟨χ | is called a bra, and | φ⟩ is called a ket.) Leave off both, and you have a very short line:",
    "| = | 1⟩⟨1 | + | 2⟩⟨2 |",
    "It says: wherever you see an upright bar, you may put in a stop at the base states, all of them. Do it with the bar in ⟨χ | φ⟩, and there is our rule again. Nearly every calculation in quantum mechanics uses it somewhere.",
    "Why is that allowed? Think of an arrow on a map. Take its part to the east and its part to the north, put them together, and you have the whole arrow back. The line says the same of states: the part along 1 and the part along 2, together, are the whole. That holds only if no base state is forgotten."),
  read("What makes a good list",
    "Two rules make the list work. A thing in state 1 is certainly in 1 and certainly not in 2: ⟨1 | 1⟩ = 1 and ⟨2 | 1⟩ = 0. They are like two directions at right angles: east has nothing of north in it. And the thing must be found somewhere, so the chances add up to 1: |C₁|² + |C₂|² = 1.",
    "The list says all there is to say about the state. If you have it for one choice of base states, you can work it out for any other choice, just as you can find the parts of an arrow along new axes. Take any new state χ and ask how much of it there is in φ. That is ⟨χ | φ⟩, and our rule gets it from C₁ and C₂. Let us do that once."),
  work("Work one through", ["An atom has C₁ = 0.6 and C₂ = 0.8 i. Another state χ has the list 0.71 and 0.71 i, where 0.71 stands for 1/√2. What is the chance to find our atom in χ?"], [
    ["0.36 + 0.64 = 1", "Is the atom's a proper list? The arrow 0.8 i is 0.8 long, for the i only turns it. So the chances are 0.6² and 0.8², and together 1. Yes."],
    ["⟨χ | 1⟩ = 0.71 and ⟨χ | 2⟩ = −0.71 i", "The list of χ tells how to go from χ to 1 and to 2. We need the other direction, from 1 and 2 to χ. So we take the conjugates.", "The list of χ holds ⟨1 | χ⟩ and ⟨2 | χ⟩. We need ⟨χ | 1⟩ and ⟨χ | 2⟩. What must we do to the two numbers?"],
    ["By way of 1: 0.71 × 0.6 = 0.42", "Now multiply matching numbers."],
    ["By way of 2: −0.71 i × 0.8 i = 0.57", "i × i = −1, and the two minus signs cancel."],
    ["0.42 + 0.57 = 0.99, and the chance is 0.98", "Add the two ways, and only then square."],
  ], "The atom is almost in the state χ already."),
  read("What the star is good for",
    "Forget the star and the second product becomes −0.57. Then the sum is 0.42 − 0.57 = −0.15. Square it, and you would get a chance of only 2 percent for two states that are nearly the same.",
    "Now ask how much of χ there is in χ itself. A state must be found in itself with certainty, so the answer must be 1. Without the star you get 0.71 × 0.71 + 0.71 i × 0.71 i = 0.5 − 0.5 = 0. The state would never be found in itself! With the star the second product is +0.5, and the sum is 1. A number times its own conjugate is its length squared, and that is never negative. It is the star that sees to this."),
  number("An atom has C₁ = 0.6 and C₂ = 0.8. Another state χ has ⟨χ | 1⟩ = 0.8 and ⟨χ | 2⟩ = 0.6. What is the chance to find the atom in the state χ?", 0.9216, "", "First the amplitude: multiply matching numbers and add. Then square.", "0.8 × 0.6 + 0.6 × 0.8 = 0.96, and 0.96² = 0.92. Squaring first and adding afterward would be wrong. Nobody checked whether it was in 1 or 2."),
  read("A device is a table",
    "Now let something happen to our thing on the way, such as passing through a magnet or some other device A. Write ⟨2 | A | 1⟩ for the amplitude to go in as 1 and come out as 2. Again it reads from right to left: in as 1, through A, out as 2.",
    "With two base states there are four such numbers, a small square table. In the first row stand the two that come out as 1, ⟨1 | A | 1⟩ and ⟨1 | A | 2⟩. In the second row stand the two that come out as 2. You met such tables with spin one, where we called them matrices.",
    "Suppose the state φ goes in and we ask for χ at the end. Break the trip into ways: from φ to 1 or 2, through A, out as 1 or 2, and on to χ. That makes four ways. For each one multiply three amplitudes, for example ⟨χ | 2⟩⟨2 | A | 1⟩⟨1 | φ⟩ for the orange way, and then add up all four. So if you know the table, you know what A does to every state there is.",
    { kind: "free", shows: "Four ways", alt: "The start φ is at the right and the end χ at the left. Between them is the device A, a box with the states 1 and 2 on each side. Four lines cross the box: from 1 to 1, from 1 to 2, from 2 to 1 and from 2 to 2. One way stands out in orange: from φ into the box as 1, out of it as 2, and on to χ.", parts: [
      { line: [[2.1, -2.15], [5.9, -2.15], [5.9, 2.15], [2.1, 2.15]], closed: true, fill: true, tone: "gold", weight: "thin", name: "A" }, { text: "A", at: [4, 2.6], tone: "gold", name: "A" },
      way([8, 0], [5.3, -1.2], { tone: "quiet", name: "others" }), way([5.3, 1.2], [2.7, 1.2], { tone: "quiet", name: "others" }), way([5.3, -1.2], [2.7, -1.2], { tone: "quiet", name: "others" }), way([5.3, -1.2], [2.7, 1.2], { tone: "quiet", name: "others" }), way([2.7, 1.2], [0, 0], { tone: "quiet", name: "others" }),
      way([8, 0], [5.3, 1.2], { tone: "orange", name: "way" }), way([5.3, 1.2], [2.7, -1.2], { tone: "orange", name: "way" }), way([2.7, -1.2], [0, 0], { tone: "orange", name: "way" }),
      ...state([8, 0], "φ", "gold"), ...state([5.3, 1.2], "1"), ...state([5.3, -1.2], "2"), ...state([2.7, 1.2], "1"), ...state([2.7, -1.2], "2"), ...state([0, 0], "χ", "gold"),
    ] }),
  read("In with one list, out with another",
    "You can also say that A makes a new state out of the old one, and write | ψ⟩ = A | φ⟩. (ψ is psi.) What is the new list? There are two ways to come out in 1: in as 1, or in as 2. So",
    "new C₁ = ⟨1 | A | 1⟩ C₁ + ⟨1 | A | 2⟩ C₂",
    "The second row of the table gives the new C₂ in the same way. Keep this line in mind. The law we are looking for will grow out of it.",
    "And two devices in a row, first A and then B? It is the same rule once more: ⟨1 | BA | 1⟩ = ⟨1 | B | 1⟩⟨1 | A | 1⟩ + ⟨1 | B | 2⟩⟨2 | A | 1⟩. In words: come out of A in 1 or in 2, and go on through B from there. So a long chain of devices is only a lot of multiplying and adding."),
  work("Two tosses of a coin", ["Take a device that leaves a thing in its state with the amplitude 1/√2, and sends it over into the other state with the amplitude i/√2. Both arrows are 1/√2 long. So put in a thing in state 1, and it comes out in 1 or in 2 with equal chance, like a coin that is tossed. Now put a second such device behind the first. Two tosses should be as uncertain as one. But let us work it out. In the sketch time runs to the right. Along a blue arrow the thing stays, along an orange one it goes over.",
    { kind: "free", shows: "Two devices", alt: "Three columns with the states 1 and 2, from left to right: in, between the two devices, and out. A thing goes in as 1. Level arrows, marked 1/√2, mean that it stays in its state. Slanted arrows, marked i/√2, mean that it goes over into the other. Two ways lead to 1 at the end: stay and stay, or over and back. Two ways lead to 2: stay and over, or over and stay.", parts: [
      way([0, 1.5], [3.3, 1.5], { tone: "blue", name: "stay, stay over" }), way([3.3, 1.5], [6.6, 1.5], { tone: "blue", name: "stay" }), way([0, 1.5], [3.3, -1.5], { tone: "orange", name: "over, over stay" }), way([3.3, -1.5], [6.6, 1.5], { tone: "orange", name: "over" }),
      way([3.3, 1.5], [6.6, -1.5], { tone: "orange", name: "stay over" }), way([3.3, -1.5], [6.6, -1.5], { tone: "blue", name: "over stay" }),
      ...state([0, 1.5], "1", "gold"), ...state([3.3, 1.5], "1"), ...state([3.3, -1.5], "2"), ...state([6.6, 1.5], "1"), ...state([6.6, -1.5], "2"),
      { text: "1/√2", at: [1.65, 1.9], tone: "blue", name: "stay, stay over" }, { text: "1/√2", at: [4.95, 1.9], tone: "blue", name: "stay" }, { text: "i/√2", at: [1.05, -0.35], tone: "orange", name: "over, over stay" }, { text: "in", at: [-0.95, 1.5] }, { text: "out", at: [7.65, 1.5] }, { text: "out", at: [7.65, -1.5] },
    ] }], [
    ["Stay and stay: 1/√2 × 1/√2 = ½", "There are two ways to come out in 1. This is the first.", point("stay")],
    ["Over and back: i/√2 × i/√2 = −½", "This is the second. The two i's make −1.", point("over")],
    ["To come out in 1: ½ − ½ = 0", "Same end, and nothing tells which way it went. So add the arrows. The sum is zero!", "Add the two ways. What is the amplitude to come out in 1?", point("stay", "over")],
    ["To come out in 2: i/2 + i/2 = i", "Here too there are two ways. Stay, then over: i/2. Over, then stay: i/2. The sum is i, an arrow of length 1, so the chance is 1.", point("stay over", "over stay")],
  ], "So the thing comes out in 2 for certain. Two tosses in a row, and all the uncertainty is gone. No coin can do that. Light does it with two half-silvered mirrors, which let half of the light pass and throw half of it back, and you can check it on a table top."),
  number("A device has this table: 1 stays 1 with amplitude 0.6, 2 stays 2 with 0.6, and either one goes over into the other with 0.8 i. Send in a thing in state 1, through two such devices in a row. What is the chance, in percent, that it comes out in state 1?", 7.84, "%", "Two ways: stay and stay, or over and back. Multiply along each way, add, and only then square. Remember that i × i = −1.", "Stay and stay gives 0.36. Over and back gives 0.8 i × 0.8 i = −0.64. Together that is −0.28, and squared 0.078, about 8 percent. If you add the chances and not the amplitudes, you get 54 percent. The two ways nearly cancel. You will meet this device again."),
  read("How long is the list?",
    "How many base states do we need? For the spin of an electron, two. For a whole electron you must also say where it is, or else what its momentum is. That is an endless list, but the idea is the same.",
    "What about a hydrogen atom? That depends on what you want to know. If it only flies through a box, treat it as one thing with a momentum. If it can absorb light, you must add which energy level it is in. Or you can forget about the atom and list the states of one electron and one proton. If you hit it hard enough you must list what is inside the proton, the quarks and gluons. You must even list states with more things in them than you started with, because energy can turn into new particles.",
    "So is there one final list, the base states of everything? Nobody knows. Any list we have works only up to some energy, and new things may turn up beyond it. But we can do a great deal without the final answer. The art is to pick the few states that matter for the question and to leave out the rest."),
  ask("In an ammonia molecule a nitrogen atom sits on one side of a triangle of three hydrogens, and it can flip to the other side. You want to know how. Someone says: you must first list the states of all the quarks. What do you answer?", 1, [["True, or the answer will be wrong", "Then nobody could ever calculate anything. In something as gentle as this, the quarks inside each nucleus stay in the same state all the time."], ["Two states are enough, nitrogen on one side and nitrogen on the other, because nothing else changes here", "Right. Whatever stays the same all the time can be left out of the list. If the molecule were hit hard, we would need more."], ["No list is needed, the molecule knows what to do", "No doubt. But we want to know too, and for that we need numbers."]]),
  read("Just wait",
    "Now a very odd device: one that does nothing but wait. A thing goes in at one moment and comes out a little later. Even waiting has a table: the amplitude to go in as state 1 and to be found in state 1 later, or in state 2, and so on. If we knew this table, we would know how states change.",
    "(A table for a wait that begins long before a collision and ends long after it is what particle physicists measure. They call it the S matrix.)",
    "But a long wait is many short waits, one after another, and we know how to combine devices in a row. So we only need the table for a very short wait Δt (delta t). In a time that short almost nothing happens, and that makes the table simple."),
  work("A very short wait", ["Say the amplitudes are C₁ and C₂ now. What is C₁ after the short wait Δt? A wait is a device, so we need the first row of its table. Call the two numbers in it U₁₁, from 1 to 1, and U₁₂, from 2 to 1."], [
    ["new C₁ = U₁₁ C₁ + U₁₂ C₂", "This is the line you kept in mind. The new C₁ comes from C₁ itself, and from C₂, since what was in state 2 may have gone over."],
    ["No wait at all: U₁₁ = 1 and U₁₂ = 0", "Then everything is still where it was, and the new C₁ is the old one."],
    ["Short wait: U₁₂ is some number × Δt", "Wait twice as long, and twice as much comes over: it is the same little bit two times. So the bit is in proportion to Δt.", "In a very short time a little comes over from 2. How much is it if we wait twice as long?"],
    ["And U₁₁ is 1 + some number × Δt", "Each amplitude stays nearly what it was, with a small correction in proportion to Δt as well."],
  ], "So there are two numbers to know, one for each correction. Now they need names."),
  read("The names of the numbers",
    "Physicists write the two numbers as −(i/ħ) H₁₁ and −(i/ħ) H₁₂. Then the short wait reads",
    "new C₁ = C₁ − (i/ħ)(H₁₁ C₁ + H₁₂ C₂) Δt",
    "The H's are just numbers that say how large the corrections are. H₁₂ belongs to going from 2 to 1, again read from right to left.",
    "The factor −i/ħ is only pulled out to make the H numbers come out as energies. Check the units: energy times time, divided by ħ, is a plain number, as it must be. And why the i? You will see that when we look at one state alone."),
  work("The law of change", ["We know C₁ after a short wait. How fast does it change? In the sketch each arrow feeds the box it points to.",
    { kind: "states", labels: { first: "C₁", second: "C₂", link: "H₂₁", back: "H₁₂" }, also: [
      { arc: [1.5, 1.9], r: 0.72, from: -48, to: 228, tip: true, tone: "blue", label: "H₁₁", side: "above" }, { arc: [7.5, 1.9], r: 0.72, from: -48, to: 228, tip: true, tone: "gold", label: "H₂₂", side: "above" },
    ], alt: "Two boxes stand for the amplitudes C₁ and C₂. A bent arrow marked H₂₁ leads from C₁ to C₂, and another marked H₁₂ leads back from C₂ to C₁. A small loop marked H₁₁ leads from C₁ to itself, and one marked H₂₂ from C₂ to itself." }], [
    ["The change of C₁ is −(i/ħ)(H₁₁ C₁ + H₁₂ C₂) Δt", "That is the new C₁ less the old one.", point("first", "second", "H₁₁", "back")],
    ["dC₁/dt = −(i/ħ)(H₁₁ C₁ + H₁₂ C₂)", "The change of C₁ divided by Δt is its rate of change, which we write dC₁/dt. It is an arrow too: it says which way the tip of C₁ moves, and how fast."],
    ["iħ dC₁/dt = H₁₁ C₁ + H₁₂ C₂", "Multiply both sides by iħ. The factor −i/ħ on the right then goes away, because i times −i is 1.", "To clear the right side, multiply by iħ. What is iħ × (−i/ħ)?"],
    ["iħ dC₂/dt = H₂₁ C₁ + H₂₂ C₂", "State 2 gets a line of the same kind. H₂₁ belongs to going from 1 to 2, and H₂₂ to staying in 2.", point("first", "second", "+link", "+H₂₂")],
  ], "These two lines are the law. In words: how fast each amplitude changes depends on what all the amplitudes are right now."),
  read("One line for every state",
    "Here is the law once more, for two base states:",
    "iħ dC₁/dt = H₁₁ C₁ + H₁₂ C₂ and iħ dC₂/dt = H₂₁ C₁ + H₂₂ C₂",
    "With more base states there are more lines and more terms, all of the same kind. In short, for every state j:",
    "iħ dC_j/dt = sum over k of H_jk C_k",
    "Here k runs through all the states, 1, 2, 3 and so on. That is, state j collects something from every state k that can feed it. Give me the amplitudes now and the H's, and I can go on step by step to any later time. (If you take one state for each point of space, this same law becomes the famous equation of Erwin Schrödinger. We shall come to that.)",
    "Notice what this law does not say. It has no chances in it at all. The amplitudes move along in a perfectly definite way. Chance comes in only when somebody looks."),
  read("A table of numbers",
    "The four numbers H₁₁, H₁₂, H₂₁, H₂₂ form a table called the Hamiltonian: H₁₁ and H₁₂ in the first row, H₂₁ and H₂₂ in the second. It is named after William Rowan Hamilton, who died long before quantum mechanics but had put ordinary mechanics in a form that turned out to fit.",
    "Physicists also call it the energy matrix. To see why, take the simplest case and look at H₁₁ on its own."),
  work("One state alone", ["Suppose that there is only one state, or that the states do not feed each other. What does C₁ do?",
    { kind: "free", shows: "The arrow C₁, and a small step at its tip that goes off at a right angle, clockwise", points: { O: [0, 0], C: reach(2.4, 62), next: reach(0.85, -28, reach(2.4, 62)) }, parts: [
      { arc: "O", r: 2.4, from: 100, to: 4, dash: true, tone: "quiet", name: "circle" }, { arrow: "O C", tone: "blue", label: "C₁", side: "left" }, { angle: "O C next", tone: "ink", name: "step" }, { arrow: "C next", tone: "orange", label: "change", side: "above", name: "step" }, { dot: "O" },
    ], rough: "The step is drawn much too large." }], [
    ["iħ dC₁/dt = H₁₁ C₁", "The law, with H₁₂ = 0."],
    ["dC₁/dt = −(i/ħ) H₁₁ C₁", "Divide both sides by iħ. Dividing by i undoes a quarter turn, so it is the same as multiplying by −i."],
    ["The change is always sideways", "Multiplying by −i is a quarter turn. So each tiny step is at right angles to the arrow. That does not make it longer. It turns it.", "The change is −i times a small number times the arrow itself. In which direction does the tip move?", point("C₁", "+step")],
    ["C₁ = e^(−i H₁₁ t/ħ)", "What changes at the rate g times itself goes as e^(g t). We found that in the lesson “Numbers that turn”. Here g is −i H₁₁/ħ, and the arrow starts as 1. Step after step, the tip runs around the dotted circle.", point("C₁", "+circle")],
  ], "That is the clock hand of the last lesson, e^(−i E t/ħ), and H₁₁ is simply the energy. Now you also see why the i was pulled out in front. With an ordinary number H₁₁ behind it, the arrow turns and keeps its length."),
  read("Where do we get the table?",
    "In the table H₁₁ and H₂₂ stand on the diagonal line from corner to corner, the blue fields. They are energies. The other two, off the diagonal, are the news. H₁₂ says how strongly state 2 feeds state 1. We will call it the link between them.",
    { kind: "free", shows: "The four numbers of the Hamiltonian in a square table", alt: "A square table with two rows and two columns. The first row, to 1, holds H₁₁ from 1 and H₁₂ from 2. The second row, to 2, holds H₂₁ from 1 and H₂₂ from 2. The fields of H₁₁ and H₂₂, on the diagonal, are blue. The two links are orange.", parts: [
      field(0, 1.5, "H₁₁", "blue"), field(2.4, 1.5, "H₁₂", "orange"), field(0, 0, "H₂₁", "orange"), field(2.4, 0, "H₂₂", "blue"),
      { text: "from 1", at: [1.2, 3.35] }, { text: "from 2", at: [3.6, 3.35] }, { text: "to 1", at: [-0.75, 2.25] }, { text: "to 2", at: [-0.75, 0.75] },
    ] },
    "Where do we get the table? There is no recipe. For a spin in a magnetic field, we know the energies. For other things we use symmetry, compare with ordinary physics, or simply guess and let experiment decide. (With F = m a it is no different. That law does not tell you what the force is.) If the outside world changes, say because somebody turns up a field, then the numbers in the table change with time."),
  ask("What does the Hamiltonian tell you?", 1, [["Where the particle is", "The amplitudes tell you that, and only as chances. The Hamiltonian tells how the amplitudes move on."], ["How the amplitudes of the states feed into each other as time goes on", "Right. It does the job that F = m a does in ordinary mechanics. Give it the amplitudes now, and it gives them a moment later."], ["Which state the thing will be found in", "Not even with the exact table can you know that. You get exact amplitudes, and from those only chances."]]),
  read("No chance may leak away",
    "Can the table hold any numbers you like? No. If the thing is always in state 1 or in state 2, then |C₁|² + |C₂|² must stay 1 forever. What state 1 loses, state 2 must gain, whatever the amplitudes are just then.",
    "What does that say about the two links H₁₂ and H₂₁? We follow a short step. First: how much chance does state 1 gain through its link? Then the same for state 2. And then we ask when the two always cancel."),
  work("What state 1 gains", ["State 1 receives an extra bit, b = −(i/ħ) H₁₂ C₂ Δt. What does that do to |C₁|²? Remember that the square of a length is the number times its conjugate, C₁* C₁.",
    { kind: "free", shows: "The arrow C₁ with a small arrow b at its tip. The small arrow has a part that goes on along C₁ and a part square to it", points: { O: [0, 0], C: reach(3, 25), b: reach(1.3, 75, reach(3, 25)), foot: reach(1.3 * Math.cos((50 * Math.PI) / 180), 25, reach(3, 25)) }, parts: [
      { arrow: "O C", tone: "blue", weight: "thick", label: "C₁", side: "below" }, { arrow: "C b", tone: "orange", label: "b", side: "left" }, { line: "C foot", tone: "purple", weight: "thick", label: "along", side: "below" }, { line: "foot b", dash: true, tone: "green", label: "across", side: "right" }, { angle: "C foot b", tone: "ink", name: "along, across" },
    ], rough: "The bit b is drawn much too large." }], [
    ["(C₁* + b*)(C₁ + b) = C₁* C₁ + C₁* b + b* C₁ + b* b", "Add the bit to both, and multiply out.", point("C₁", "b")],
    ["Leave out b* b", "It is tiny times tiny. If b is a thousandth of C₁, this is a millionth."],
    ["C₁* b + b* C₁ = twice the real part of C₁* b", "The two are conjugates of each other, like 3 + 4i and 3 − 4i. Add them, and the i parts cancel. In the sketch this comes from the purple piece, the part of b that lies along C₁. Only that part makes the arrow longer. The part across turns it.", "One of the two is the mirror image of the other. What is left when you add them?", point("C₁", "b", "+along", "+across")],
    ["−i × (3 + 4i) = 4 − 3i", "Now the bit has −i in front. What does that do? Try it with a number. The 4 stood with the i before, and now it is the real part. So −i turns imaginary into real."],
    ["|C₁|² grows by 2Δt/ħ times the imaginary part of C₁* H₁₂ C₂", "Put in what b is. Behind the −i stands Δt/ħ times C₁* H₁₂ C₂, and we need its imaginary part twice."],
  ], "That is the chance that comes to state 1 through its link. If it is negative, state 1 loses."),
  read("What state 2 must lose",
    "In the same way |C₂|² grows by 2Δt/ħ times the imaginary part of C₂* H₂₁ C₁. The two together must be zero, for every possible C₁ and C₂. They are if one product is the complex conjugate of the other, because conjugates have opposite imaginary parts.",
    "So take the conjugate of the first product, C₁* H₁₂ C₂. The star goes on every factor, and a star on a star takes it away. That gives C₂* H₁₂* C₁. Compare it with the second product, C₂* H₂₁ C₁. They are the same if",
    "H₂₁ = H₁₂*",
    "In words: the link from 1 to 2 and the link from 2 to 1 have equal size. There are no one-way streets."),
  work("Going deeper: could another link do as well?", ["We found one way to make the two gains cancel. Is it the only one? The two imaginary parts must cancel for every C₁ and C₂. So try two easy cases."], [
    ["C₂ = C₁: opposite imaginary parts", "Now the products are H₁₂ and H₂₁, each times the plain number |C₁|². So H₁₂ and H₂₁ themselves must have opposite imaginary parts."],
    ["C₂ = i C₁: equal real parts", "Now C₂* is −i C₁*, so the products are i H₁₂ and −i H₂₁, again times |C₁|². Their imaginary parts are the real part of H₁₂ and minus the real part of H₂₁. These cancel only if the two real parts are equal."],
    ["H₂₁ = H₁₂*", "Equal real parts and opposite imaginary parts: that is the conjugate."],
  ], "So nothing else will do. It is not one good choice among many."),
  read("The diagonal must be real",
    "By the same argument H₁₁ and H₂₂ must be ordinary real numbers. Put H₁₁ C₁ in the place of H₁₂ C₂, and the product is H₁₁ times |C₁|². If H₁₁ had an imaginary part, |C₁|² would grow or shrink all by itself, and state 2 would know nothing of it. And with more states the same holds for every pair of them.",
    "Sometimes people break this rule on purpose. If an atom can decay into something that is not on the list, they give its energy a small negative imaginary part, as in the last lesson. Then the arrow shrinks, and chance does leak out, to the states that were left out."),
  ask("Someone hands you a table with H₁₂ = 2 + 3i, in some unit of energy. What must H₂₁ be?", 2, [["2 + 3i, since the link is the same both ways", "Almost. The sizes are equal, but with the same sign of i the total chance would not stay 1."], ["−2 − 3i, since what one gains the other loses", "It sounds good, but it is the chances that must balance, not the amplitudes. Work it through and the total would not stay 1."], ["2 − 3i, the complex conjugate", "Right. Then every bit of chance that leaves one state arrives in the other."]]),
  read("An umbrella in the wind",
    "Now let us use it. Ammonia is one nitrogen atom and three hydrogens. The hydrogens form a triangle, and the nitrogen sits above it, like the top of a low pyramid. But it could just as well sit below. Call nitrogen on top state 1, and nitrogen below state 2.",
    { kind: "pair", names: ["State 1: on top", "State 2: below"], left: ammonia(0.38), right: ammonia(-0.38), alt: "Two pictures of the ammonia molecule. In both, three hydrogens lie at the corners of a level triangle. In state 1 the nitrogen stands above the middle of the triangle, like the top of a low pyramid. In state 2 it hangs just as far below." },
    "Can the nitrogen get from one side to the other? It must squeeze through the middle of the triangle, and for that it lacks energy. The hill is about a quarter of an electronvolt high. But we have seen that thin barriers leak. So there is a small amplitude to go through, and the molecule can turn inside out, like an umbrella in the wind.",
    "The whole molecule can also move, turn and shake. We keep all that fixed and look only at the one question: which side? (But which side is “top”? If you turn the molecule over, top becomes bottom. So let it spin around its axis, and call that side “top” from which you see it turn counterclockwise. Now the two states are truly different, however you hold the molecule.)"),
  read("Write down the table",
    "What are the four numbers? The two sides look exactly alike, so H₁₁ and H₂₂ must be equal. Call them E₀, the short lines in the sketch. It is the energy the molecule would have on either side if the nitrogen could never get through.",
    { kind: "curves", x: [0, 1.8], y: [0, 0.4], names: ["", ""], curves: [{ of: "0.25 (1 - ((x - 0.95) / 0.38)^2)^2", tone: "gold", name: "hill" }], land: true, ticks: { x: [[0.57, "1: on top"], [1.33, "2: below"]] }, also: [
      { text: "energy", at: [0.21, 0.435], name: "axes" },
      { line: [[0.486, 0.06], [0.679, 0.06]], tone: "purple", weight: "thick", name: "E₀" }, { line: [[1.221, 0.06], [1.414, 0.06]], tone: "purple", weight: "thick", name: "E₀" }, { text: "E₀", at: [0.57, 0.1], tone: "purple", name: "E₀" }, { text: "E₀", at: [1.33, 0.1], tone: "purple", name: "E₀" },
      { arrow: [[0.71, 0.06], [1.19, 0.06]], both: true, dash: true, tone: "orange", label: "A", side: "above", name: "A" },
    ], alt: "A graph of the energy of the molecule against the place of the nitrogen. There are two equal valleys, 1 with the nitrogen on top and 2 with it below, and a hill between them. In each valley a short line marks the energy E₀, far below the top of the hill. A dotted arrow marked A leads through the hill from one line to the other." },
    "The links must be equal in size too, as we have just shown. Can there be an i in them? No. The two sides look alike, so the link down and the link up are the same number. But one is also the conjugate of the other, and a number that is its own conjugate has no i in it. Call them both −A, where A is a small positive energy that tells how easily the nitrogen gets through, along the dotted arrow. So the law says:",
    "iħ dC₁/dt = E₀ C₁ − A C₂",
    "iħ dC₂/dt = E₀ C₂ − A C₁",
    "In words: each arrow turns by itself with the energy E₀, and each is fed by the other.",
    "(The minus sign is a choice. Nobody can see which way an arrow points. So you may measure the arrow of state 2 from the opposite direction, and write −C₂ wherever we write C₂. Then the minus in front of A turns into a plus, and no chance would change.)"),
  work("Take three small steps", [
    "Before we do any clever algebra, let us just do what the law says, one short wait after another. Start with the nitrogen surely on top: C₁ = 1 and C₂ = 0.",
    "To keep the numbers easy, count energies from E₀, so that it drops out. (Zero is ours to choose, as we saw in the last lesson.) And take a wait so short that A Δt/ħ = 0.1."], [
    ["C₁ gains 0.1 i × C₂, and C₂ gains 0.1 i × C₁", "In a short wait C₁ gains −(i/ħ) times −A times C₂ times Δt. Minus times minus is plus, and A Δt/ħ is 0.1. For C₂ it is the same with C₁."],
    ["After one step: C₁ = 1 and C₂ = 0.1 i", "C₂ was 0, so C₁ gains nothing. C₂ gains 0.1 i times 1."],
    ["After two steps: C₁ = 1 + 0.1 i × 0.1 i = 0.99 and C₂ = 0.1 i + 0.1 i = 0.2 i", "In each step we use the amplitudes from before the step. Now i × i = −1 comes in, and C₁ loses 0.01.", "Now C₂ is 0.1 i. What does C₁ gain in the second step?"],
    ["After three steps: C₁ = 0.99 + 0.1 i × 0.2 i = 0.97 and C₂ = 0.2 i + 0.1 i × 0.99 = 0.299 i", "The same once more. C₁ loses 0.02, and C₂ gains almost another 0.1 i."],
  ], "When nobody can solve the equations on paper, a computer does just this, with millions of tiny steps."),
  read("What the steps show",
    "See what is going on. Whatever comes over from 1 arrives with a quarter turn, the i. What goes back, the purple arrow, gets another quarter turn, and i × i = −1. So it points against C₁ and takes away from it. That is why state 1 runs empty.",
    { kind: "free", shows: "Three arrows from one point: C₁ to the right, what comes over to 2 straight up, and what goes back to 1 to the left, against C₁. Two bows show the quarter turns between them", points: { O: [0, 0] }, parts: [
      { arrow: ["O", [3.2, 0]], tone: "blue", weight: "thick", label: "C₁", side: "below" }, { arrow: ["O", [0, 2]], tone: "orange", label: "over to 2", side: "above", name: "over" }, { arrow: ["O", [-1.5, 0]], tone: "purple", label: "back to 1", side: "below", name: "back" },
      { arc: "O", r: 1.1, from: 4, to: 84, tip: true, tone: "orange", label: "i", name: "over" }, { arc: "O", r: 1.1, from: 96, to: 176, tip: true, tone: "purple", label: "i", name: "back" }, { dot: "O" },
    ], rough: "The two shorter arrows are drawn too long." },
    "And look at the chance to be below. Square the lengths 0.1, 0.2 and 0.299: 1 percent, then 4, then 9. It is the amplitude that grows steadily, so the chance goes as the square of the time.",
    "(Add up both chances after the third step, 0.97² + 0.299², and you get 1.03. That is the error of taking such big steps. We left out what is tiny times tiny, and 0.1 is not so tiny. Make them shorter and it goes away.)"),
  work("The clever way", ["Two unknowns, each tangled up with the other. How do we untangle them? Look how alike the two lines are. So let us add them, and then subtract them."], [
    ["iħ d(C₁ + C₂)/dt = E₀ C₁ − A C₂ + E₀ C₂ − A C₁", "Add the two lines. On the left you get the rate of change of C₁ + C₂, because a sum changes as fast as its two parts together."],
    ["iħ d(C₁ + C₂)/dt = (E₀ − A)(C₁ + C₂)", "On the right, E₀ stands once with C₁ and once with C₂. So does −A. The sum depends only on itself!", "Sort the right side. What stands with C₁, and what stands with C₂?"],
    ["iħ d(C₁ − C₂)/dt = E₀ C₁ − A C₂ − E₀ C₂ + A C₁", "Now subtract the second line from the first. Both of its signs turn around."],
    ["iħ d(C₁ − C₂)/dt = (E₀ + A)(C₁ − C₂)", "The difference C₁ − C₂ also depends only on itself, with E₀ + A."],
  ], "The tangle is gone. Each of these two lines is the law for one state alone."),
  read("Two hands again",
    "We know what such a thing does. It turns like a clock hand. The sum turns at the rate (E₀ − A)/ħ, and the difference a little faster, at (E₀ + A)/ħ.",
    "So this is the last lesson's atom with two energies. C₁ and C₂ are only hidden in the two hands: take half of sum plus difference, and C₂ cancels. That is C₁. Take half of sum minus difference, and that is C₂."),
  work("Let it go", ["Start with the nitrogen surely on top: C₁ = 1 and C₂ = 0. Write S for the sum C₁ + C₂ and D for the difference C₁ − C₂. Both are 1 at the start.",
    { kind: "free", shows: "Two arrows of length 1, S turned up and D turned down by the same angle", points: { O: [0, 0], S: reach(1, 42), D: reach(1, -42), foot: [Math.cos((42 * Math.PI) / 180), 0] }, parts: [
      { arrow: "O S", tone: "blue", label: "S", side: "above" }, { arrow: "O D", tone: "gold", label: "D", side: "below" }, { line: "S D", dash: true, tone: "quiet", name: "mirror" }, { angle: "foot O S", name: "angle" }, { angle: "foot O D", name: "angle" }, { text: "A t/ħ", at: [0.4, 0.13], name: "angle" }, { text: "A t/ħ", at: [0.4, -0.13], name: "angle" },
      { arrow: "O foot", tone: "orange", weight: "thick", name: "cos" }, { text: "cos(A t/ħ)", at: [1.03, 0], tone: "orange", name: "cos" }, { arrow: "foot S", tone: "purple", weight: "thick", label: "i sin(A t/ħ)", side: "right", name: "sin" },
    ] }], [
    ["Later S = e^(−i(E₀ − A)t/ħ) and D = e^(−i(E₀ + A)t/ħ)", "Each turns like a clock hand, at its own rate."],
    ["S = e^(−i E₀ t/ħ) × e^(i A t/ħ) and D = e^(−i E₀ t/ħ) × e^(−i A t/ħ)", "When powers add, the factors multiply. The common part e^(−i E₀ t/ħ) can be taken out in front, and it has length 1. What is left of S and D are two arrows turned by the same angle A t/ħ to opposite sides, the blue and the gold one.", point("S", "D", "angle")],
    ["½ (e^(i A t/ħ) + e^(−i A t/ħ)) = cos(A t/ħ)", "For C₁ we need half the sum of the two. They are mirror images. The parts up and down cancel, and the parts across are a cosine each.", point("S", "D", "+cos")],
    ["½ (e^(i A t/ħ) − e^(−i A t/ħ)) = i sin(A t/ħ)", "For C₂ it is half their difference. Now the parts across cancel. The parts up are i sin and −i sin, and one minus the other is twice i sin.", "And half the difference of the two arrows?", point("S", "D", "+sin")],
    ["C₁ = e^(−i E₀ t/ħ) cos(A t/ħ) and C₂ = i e^(−i E₀ t/ħ) sin(A t/ħ)", "Put the common part back in front."],
  ], "Compare this with our three small steps. There A t/ħ was 0.3. The cosine of 0.3 (an angle in radians) is 0.955 and the sine is 0.296. We had 0.97 and 0.299. Not bad for three steps. And the i in front of the sine is the quarter turn we saw."),
  read("Over and back",
    "Square the lengths. The common part has length 1, and so has i. So the chance to find the nitrogen still on top is cos²(A t/ħ), and the chance to find it below is sin²(A t/ħ). The two always add up to 1, as they must.",
    "At first they are 1 and 0. Then the molecule goes over, until A t/ħ is a quarter of a full turn and it is surely below. And then it comes back.",
    "Remember the device with 0.6 on the diagonal and 0.8 i off it? Those are the cosine and i times the sine of one angle, about 53°. It was an ammonia molecule, waiting."),
  graph("Back and forth", "Begin with the nitrogen on top, which is state 1. First leave the difference in energy at zero and change the strength of the link. Then raise the difference, as if one side cost more than the other.", "flip", "With equal energies it goes over completely, and then back, again and again. A stronger link makes it faster. If one side costs more, it never gets across fully. Then it swings quickly but only a little."),
  read("Why it turns back early",
    "When one side costs more, why does the nitrogen never get across fully? State 2 fills up from many little bits that come over from state 1. As long as both hands turn at the same rate, every new bit arrives pointing the same way as those that are already there, and they pile up. In the sketch the blue arrows are the bits, and the orange one is what has gathered from them.",
    { kind: "pair", stacked: true, names: ["Equal energies", "One side costs more"], left: bits(0), right: bits(30), alt: "Two pictures to compare. With equal energies nine short arrows lie in one straight line, tip to tail, and together they make a long one. When one side costs more, each short arrow is turned by 30 degrees against the one before. They run around in a circle, and the arrow from the start to the end is short." },
    "If the energies differ, one hand turns faster. So each new bit arrives a little more askew. After a while they point against what is there, and take it away again, as in the lower half of the sketch. The larger the difference, the sooner that happens. So the swing is quick and small. (In the next lesson an electric field makes one side of ammonia cost more, and we work out the energies.)"),
  number("The chance to find the nitrogen below is sin²(A t/ħ). How many percent is it when A t/ħ is 0.5 (an angle in radians)?", 22.98, "%", "Take the sine of 0.5, for an angle in radians, and square it.", "0.479² = 0.23, or 23 percent. If the chance went on growing as the square of the time, it would be 25 by now. It is already slowing down, because less and less is left on top to feed it."),
  number("Ammonia goes over and back 24 billion times a second. Start with the nitrogen on top. After how many trillionths of a second is it surely below, for the first time?", 20.83, "trillionths of a second", "Over and back takes 1 ÷ 24,000,000,000 seconds. Going over is half of that.", "Over and back takes 41.7 trillionths of a second, and half of that is 20.8."),
  ask("Which states of ammonia have a definite energy?", 2, [["Nitrogen on top, and nitrogen below", "Those change into each other as time goes on. A state with a definite energy never changes in any way you could see."], ["None, because it never stops flipping", "A molecule that starts on one side flips. But we found two combinations that only turn like a clock hand."], ["Equal mixtures of the two sides, one added and one subtracted", "Right. In both, the chance is always half and half, and nothing visible changes. Their energies are E₀ − A and E₀ + A."]]),
  read("One energy becomes two",
    "Look at what the leak has done. Without it, both sides would have the same energy E₀. With it, the states of definite energy are the two mixtures.",
    "Start in the added mixture, with C₁ = C₂. Then the difference is zero, and since it depends only on itself, it stays zero for good. Only the sum is left, one single hand, with the energy E₀ − A. Start in the subtracted mixture, with C₂ = −C₁, and only the difference is left, with E₀ + A.",
    "So their energies have moved apart, one down by A and one up by A. The gap is 2A. (In the sketch the energies without the leak stand at the two sides, and those of the mixtures in the middle.)",
    { kind: "levels", columns: ["on top", "mixtures", "below"], levels: [{ energy: 0, label: "", name: "top", column: 0 }, { energy: -1, label: "E₀ − A", column: 1 }, { energy: 1, label: "E₀ + A", column: 1 }, { energy: 0, label: "E₀", column: 2 }], joins: [[0, 1], [0, 2], [3, 1], [3, 2]], also: [{ arrow: ["l1~r1", "l2~r2"], both: true, tone: "orange", label: "2A", side: "left" }] }),
  work("A photon for the gap", ["The gap is tiny: about 0.0001 electronvolt. But a molecule can jump from one level to the other, and then it takes in or gives out a photon with just that energy. What kind of light is it?"], [
    ["f = 2A/h = 0.0001 ÷ (4.14 × 10⁻¹⁵) = 24 × 10⁹ a second", "A photon of the frequency f has the energy h f. So divide the energy by h. You get 24 billion shakes a second, 24 gigahertz."],
    ["λ = 3 × 10⁸ ÷ (24 × 10⁹) = 0.0125 meters", "The speed of light divided by the frequency. That is a microwave with a wavelength of 1.25 cm."],
    ["Over and back: 2A/h times a second", "The chance sin²(A t/ħ) is back at zero when A t/ħ is π, half a turn. So t is π ħ/A, and that is h/2A. It is the same number as for the light!", "And how many times a second does the nitrogen go over and back?"],
  ], "That must be so, since both come from the difference between two clock hands."),
  read("Heavier and higher",
    "Is it really a leak? Try it with heavier hydrogen, called deuterium. The hill stays the same, but the mass goes up. (It is mostly the light hydrogens that move, while the nitrogen stirs only a little.) So the wave dies away faster under the hill, and A becomes smaller. The measured rhythm drops to 1.6 gigahertz, 15 times slower.",
    "In phosphine, a phosphorus with three hydrogens, the hill is higher and wider, and the flipping is so slow that people have looked for it for decades without seeing it. We can treat its two sides as separate for good.",
    "One molecule, two levels and one clean jump between them. In the next lesson we build an amplifier and a clock from that."),
  ask("Suppose you prepare ammonia in the added mixture, equal parts of both sides with the arrows pointing the same way. Then you wait, and check which side the nitrogen is on. What do you find?", 0, [["On top or below with equal chance, however long you waited", "Right. This is a stationary state. Only its hidden hand turns. The flipping back and forth needs both mixtures at once, with their hands drifting apart."], ["First mostly on top, later mostly below", "That happens when you start surely on top. That start is itself a combination of the two mixtures."], ["Always exactly in the middle of the triangle", "Each time you check you find one side or the other. Half and half are the chances, not the place."]]),
  ask("Now start with the nitrogen surely on top, and wait until A t/ħ is 45°. The chances are half and half again, and the arrows are 0.71 and 0.71 i. Is this the same state as the added mixture?", 1, [["Yes, half and half is half and half", "The chances for the two sides agree. But a state is a list of arrows, and the angle between the arrows counts too."], ["No. Here the arrows are a quarter turn apart, and in the added mixture they point the same way", "Right. And this decides what happens next. The added mixture stays half and half for good. This one goes on until the nitrogen is surely below."], ["No, because here the nitrogen really is on one side, and we only do not know on which", "A nitrogen that was surely on one side at 45° would start its flipping anew from there, and the chances would be half and half at 90° too. In fact it is surely below then."]]),
], ["Pick base states. Any state is a list of amplitudes: | φ⟩ = | 1⟩ C₁ + | 2⟩ C₂.", "Amplitudes combine like dot products: multiply matching parts and add. Swapping start and end gives the conjugate.", "A device, or just waiting, is a table of amplitudes. For devices in a row, multiply along each way and add.", "The law of change is iħ dC₁/dt = H₁₁ C₁ + H₁₂ C₂, with one such line for each state.", "The table H is the Hamiltonian. Its diagonal holds energies and the rest are links between states. H₂₁ is the conjugate of H₁₂, so no chance is lost.", "Two equal states with a link −A swap back and forth: the chance to have gone over is sin²(A t/ħ).", "Their sum and their difference have definite energies, E₀ − A and E₀ + A. In ammonia the gap 2A belongs to microwaves of 24 gigahertz."]);
