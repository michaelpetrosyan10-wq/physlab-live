import type { Part, Sketch } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

type Place = [number, number];
type Tone = Part["tone"];
/** A place, so far from another and turned by so many degrees against the clock. */
const reach = (r: number, degrees: number, [x, y]: Place = [0, 0]): Place => [x + r * Math.cos((degrees * Math.PI) / 180), y + r * Math.sin((degrees * Math.PI) / 180)];
/** The two spins, the electron in blue and the proton in gold, with their middle at a place: "+−" is up-down. `front` stands before them, and `lean` tilts the line they are measured along. */
const two = ([x, y]: Place, spins: string, name = "spins", front = "", lean = 0): Part[] => [
  ...[...spins].map((s, i): Part => {
    const at: Place = [x + (i ? 0.26 : -0.26), y], way = 90 - lean + (s === "+" ? 0 : 180);
    return { arrow: [reach(0.44, way + 180, at), reach(0.44, way, at)], tone: i ? "gold" : "blue", name };
  }),
  ...(front ? [{ text: front, at: [x - 0.78, y] as Place, name }] : []),
];
/** Two clouds of gas on one line of sight, which leaves us at [0, −2] toward the upper left: where it cuts the circles with the radii 1.2 and 2.8 for the last time. */
const GAS = [1.2, 2.8].map((r): Place => reach(Math.sqrt(3) + Math.sqrt(r * r - 1), 120, [0, -2]));
/** How long the arrow of a speed is there. All go around equally fast. */
const SPEED = 1.5;
/** What the x, y and z part of σe·σp make of two spins, one below the other, and the sum of the three. */
const parts = (start: string, made: [string, string][], sum: [string, string][], alt: string): Sketch => ({
  kind: "free", shows: "Three parts act on two spins", alt, parts: [
    ...made.flatMap(([spins, front], i): Part[] => {
      const y = (3 - i) * 1.25, name = "xyz"[i];
      return [{ text: `${name} part`, at: [-1.7, y], name: `from ${name}` }, ...two([0, y], start, `from ${name}`), { arrow: [[0.75, y], [2.3, y]], tone: "quiet", name }, ...two([3.75, y], spins, name, front)];
    }),
    { line: [[-2.4, 0.62], [4.9, 0.62]], tone: "quiet", weight: "thin", name: "sum" }, { text: "together", at: [-1.45, -0.1], name: "sum" },
    ...sum.flatMap(([spins, front], i): Part[] => two([sum.length > 1 ? 2.1 + i * 1.65 : 3.75, -0.1], spins, "sum", front)),
  ],
});
/** Two spins checked along lines of the same direction, which always come out opposite. */
const opposite = (way: number): Part[] => ([[-0.95, 1, "blue"], [0.95, -1, "gold"]] as [number, number, Tone][]).flatMap(([x, sign, tone]): Part[] => [
  { line: [reach(1.05, way + 180, [x, 0]), reach(1.05, way, [x, 0])], dash: true, tone: "quiet", name: "line" }, { arrow: [reach(-0.7 * sign, way, [x, 0]), reach(0.7 * sign, way, [x, 0])], tone, weight: "thick", name: tone === "blue" ? "electron" : "proton" },
]);

export const LESSON = lesson("hyperfine", "Hydrogen's whisper", "How do we map the galaxy with a radio?", "Learn how two tiny magnets in one hydrogen atom make four states and two levels, what a magnetic field does to them, and how their radio wave of 21 centimeters maps the galaxy.", 87, [
  read("Two magnets in one atom",
    "Take a hydrogen atom in its lowest state. We usually say that it has one energy, −13.6 electronvolts. Look very closely, and you find two energies, a few millionths of an electronvolt apart. Where does the second one come from?",
    "The electron is a tiny magnet, and so is the proton. The two magnets feel each other a little. When the spins are opposite, the energy is slightly lower than when they are parallel. Splittings this small are called hyperfine. (Larger ones, which the electron makes by itself, already had the name fine.)"),
  read("Why are opposite spins lower?",
    "First look at the magnets and not at the spins. The proton's magnet points along its spin. The electron's magnet points against its spin, because its charge is negative. So opposite spins mean magnets that point the same way.",
    "But why should that be the lower energy? Two bar magnets side by side like to point opposite ways. Beside a magnet its field runs back down, and the other one turns to point along it. The answer is that these two are not side by side. (Each straight arrow in the sketch is a magnet, not a spin.)",
    { kind: "pair", names: ["Side by side", "In the middle"], alt: "Two pictures. On the left two magnets stand side by side. The field of the first one leaves it at the top and comes down where the second one stands, and so the second one points down. On the right the electron is a round cloud. Inside the cloud the field runs up, the same way as the magnet of the cloud. The proton sits in the middle, and its magnet points up as well.",
      left: { kind: "free", shows: "Two magnets that point opposite ways", parts: [{ arrow: [[0, -0.8], [0, 0.8]], tone: "blue", weight: "thick", name: "first" }, { arc: [0.9, 0.95], r: 0.9, from: 172, to: 8, tip: true, tone: "quiet", label: "field", side: "above", name: "field" }, { arrow: [[1.8, 0.8], [1.8, -0.8]], tone: "gold", weight: "thick", name: "second" }] },
      right: { kind: "free", shows: "A magnet in the middle of a cloud", parts: [{ circle: [0, 0], r: 1.35, fill: true, dash: true, tone: "blue", name: "cloud" }, { arrow: [[-0.8, -0.8], [-0.8, 0.8]], tone: "blue", name: "cloud" }, { arrow: [[0.8, -0.8], [0.8, 0.8]], tone: "blue", name: "cloud" }, { arrow: [[0, -0.55], [0, 0.55]], tone: "gold", weight: "thick", name: "proton" }, { text: "electron", at: [0, 1.7], tone: "blue", name: "cloud" }, { text: "proton", at: [0, -0.88], tone: "gold", name: "proton" }] } },
    "Look at the right half of the sketch. The electron is a cloud, and the proton sits in the middle of it, like a compass needle inside a coil. In there the field runs the same way as the coil's own magnet, and the needle turns to point along it. So the two magnets like to point the same way, and the spins opposite ways."),
  read("Only the spins can move",
    "The next higher level of the atom is 10 electronvolts up, more than a million times farther. A push of a few millionths of an electronvolt cannot lift the atom there. So nothing else in the atom changes. The cloud of the electron stays as it is, and only the two spins can do something. That makes a short list of states. How long is it?"),
  ask("How many combinations are there for two spins that are each up or down?", 1, [["Two", "Each one can choose by itself."], ["Four", "Right. Up-up, up-down, down-up and down-down. The numbers multiply, 2 × 2."], ["Eight", "That would be for three spins."]]),
  read("Four base states",
    "We write the electron's spin first and the proton's second. So the four base states are | + +⟩, | + −⟩, | − +⟩ and | − −⟩. The plus means up and the minus means down. Read | + −⟩ as “electron up, proton down”, or up-down for short. In all our sketches the electron is blue and the proton is gold. Any state of the two spins is a list of four amplitudes, one for each of these.",
    { kind: "free", shows: "Four pairs of arrows", alt: "The four base states as pairs of arrows, the electron on the left and the proton on the right in each. In | + +⟩ both point up, in | + −⟩ the electron up and the proton down, in | − +⟩ the electron down and the proton up, and in | − −⟩ both down.", parts: ["++", "+−", "−+", "−−"].flatMap((spins, i): Part[] => [
      ...two([i * 1.75, 0], spins), { text: `| ${[...spins].join(" ")}⟩`, at: [i * 1.75, -0.95] },
    ]) },
    "Then the Hamiltonian is a table of four rows and four columns, 16 numbers. For each of the four states it says how strongly each of the four feeds it. How shall we ever find them? We could try to work out how two magnets push each other, one of them smeared out in a cloud. But let us first see how far we get by just thinking."),
  read("Two sets of little tables",
    "In the last lesson we met the tables σx, σy and σz, one set for a spin. Here we need two sets. σe works on the electron's spin only and leaves the proton alone. σp works on the proton's spin only. Remember what they do: σx swaps up and down. σy swaps them too, and gives a factor i to what was up and −i to what was down. σz leaves both, with a minus sign for down.",
    { kind: "free", shows: "Two tables act on up-down", alt: "Two rows. In the first σex acts on up-down and turns the electron over: down-down comes out. In the second σpz acts on up-down. The proton is down, so minus up-down comes out.", parts: ([["σex", "blue", "−−", ""], ["σpz", "gold", "+−", "−"]] as [string, Tone, string, string][]).flatMap(([is, tone, out, front], i): Part[] => {
      const y = -i * 1.9;
      return [...two([0, y], "+−"), { arrow: [[0.75, y], [2.95, y]], tone, name: is }, { text: is, at: [1.75, y + 0.42], tone, name: is }, ...two([front ? 4.3 : 3.9, y], out, "spins", front)];
    }) },
    "Try two of them on up-down, as in the sketch. σex turns the electron over, so up-down becomes down-down. σpz looks at the proton. It is down, so up-down stays, with a minus sign in front.",
    "For one spin the order of the tables mattered. But a σe and a σp work on different things. So it does not matter whether a σe or a σp comes first, just as you may put on your hat or your shoes first."),
  read("What can the energy be?",
    "There is no field, and the electron's cloud is perfectly round. So no direction in space is special, and the energy cannot depend on where the electron's spin points by itself. It can depend only on how the two spins point compared with each other. If you turn both together, as in the sketch, it must stay the same.",
    { kind: "pair", names: ["One way", "Both turned"], alt: "Two pictures. In the first, two arrows leave one point, that of the electron and that of the proton, with 60 degrees between them. In the second, both have been turned by 75 degrees, and there are still 60 degrees between them.", left: { kind: "arrows", arrows: [{ label: "electron", size: 2, angle: 75, tone: "blue" }, { label: "proton", size: 2, angle: 15, tone: "gold" }], between: [{ of: ["proton", "electron"], label: "60°" }] }, right: { kind: "arrows", arrows: [{ label: "electron", size: 2, angle: 150, tone: "blue" }, { label: "proton", size: 2, angle: 90, tone: "gold" }], between: [{ of: ["proton", "electron"], label: "60°" }] } },
    "From two arrows you can make just one plain number of that kind, the dot product: the parts along x multiplied, plus the same for y and for z. It is largest when the two point the same way, zero at a right angle, and negative when they are opposite. For a spin the tables σx, σy and σz have taken the place of the three parts of an arrow, as we saw in the last lesson. So the only possible form is",
    "H = E₀ + A σe·σp",
    "E₀ is the ordinary energy of the atom. It only shifts everything, so put it to zero. A tells how strongly the two spins feel each other. (It must be a positive number, since opposite spins have the lower energy.) What remains of 16 unknown numbers is a single one, A. Symmetry has done nearly all the work, and measurement can give us A."),
  read("What the dot tells us to do",
    "Written out, the dot product is",
    "σe·σp = σex σpx + σey σpy + σez σpz",
    "In words: for each of the three directions, let the electron's table and the proton's table both act, and add the results.",
    "You may object: two real magnets act on each other differently side by side than end to end. True. But the electron is on every side of the proton alike, and that evens out."),
  ask("Try the machines. What does σex σpx make of up-up?", 2, [["Up-up again", "That is what σez σpz does. The x tables turn an arrow over."], ["Minus down-down", "That is what the y tables do, since i × i = −1. The x tables have no i in them."], ["Down-down", "Right. σex turns the electron over, σpx turns the proton over, and no factor appears."]]),
  read("Is that really all?",
    "In the last lesson every table for one spin was built from four pieces. Any table for two spins can be built from 16: the plain 1, the three σe, the three σp, and the nine products like σex σpy. Which of them may stand in our H?",
    "A single σ picks out a direction. With σez alone, up would cost more than down, but nothing in the atom knows what up is. And so does a single product: σez σpz asks only how the two spins point along z. Only the even mixture of σex σpx, σey σpy and σez σpz does not. That is our dot product. And higher powers, such as its square, give nothing new, as we shall see soon."),
  work("Work out the table", ["Now we find the 16 numbers. Let σe·σp act on each of the four states. It has three parts, x, y and z. Begin with up-up.",
    parts("++", [["−−", ""], ["−−", "−"], ["++", ""]], [["++", ""]], "The three parts act on up-up. The x part makes down-down, the y part minus down-down, and the z part up-up. Together that is up-up.")], [
    ["x part: down-down", "It swaps both spins, and no factor appears.", point("from x", "+x")],
    ["y part: minus down-down", "It swaps both as well. Both were up, so each gives an i, and i × i = −1.", point("from y", "+y")],
    ["z part: up-up", "σz does nothing to up.", point("from z", "+z")],
    ["H | + +⟩ = A | + +⟩", "Add the three. The x part and the y part cancel, and up-up is left. A stands in front of the whole dot product.", "Add the three parts. What is left?", point("x", "y", "z", "+sum")],
    ["H | − −⟩ = A | − −⟩", "In the same way. The y part has (−i) × (−i) = −1, and the z part has (−1) × (−1) = +1."],
  ], "These two states feed nobody. H only multiplies them by A, so they have a definite energy, A."),
  read("Now one up and one down",
    "What will be different with up-down? The x part will again turn both spins over. But the y part now meets one spin that is up and one that is down, and so does the z part. So watch the signs. They decide everything."),
  work("Up-down and down-up", ["The same three parts, on up-down: the electron up, the proton down.",
    parts("+−", [["−+", ""], ["−+", ""], ["+−", "−"]], [["−+", "2"], ["+−", "−"]], "The three parts act on up-down. The x part makes down-up, the y part down-up as well, and the z part minus up-down. Together that is 2 times down-up minus up-down.")], [
    ["x part: down-up", "Both turn over.", point("from x", "+x")],
    ["y part: down-up, times i × (−i) = +1", "The electron was up and gives i. The proton was down and gives −i.", "The electron gives i and the proton gives −i. What do they make together?", point("from y", "+y")],
    ["z part: minus up-down", "+1 for the electron that is up, −1 for the proton that is down.", point("from z", "+z")],
    ["H | + −⟩ = 2A | − +⟩ − A | + −⟩", "This time the x part and the y part add, and down-up is there twice.", point("x", "y", "z", "+sum")],
    ["H | − +⟩ = 2A | + −⟩ − A | − +⟩", "And the other way around, by the same steps."],
  ], "So these two feed each other, with the link 2A. And each has −A for itself."),
  read("All sixteen numbers",
    "So here is the whole table of 16 numbers, with the states in the order of our list. First row: A, 0, 0, 0. Second row: 0, −A, 2A, 0. Third row: 0, 2A, −A, 0. Fourth row: 0, 0, 0, A.",
    { kind: "free", shows: "The table of sixteen numbers", alt: "A square table with four rows and four columns, for up-up, up-down, down-up and down-down. The diagonal holds A, −A, −A, A. In the middle stand the two links, 2A each: from down-up to up-down, and from up-down to down-up. All other places are zero.", parts: [
      ...["A", "0", "0", "0", "0", "−A", "2A", "0", "0", "2A", "−A", "0", "0", "0", "0", "A"].map((label, i): Part => {
        const [x, y] = [(i % 4) * 1.5, (3 - Math.floor(i / 4)) * 0.95];
        return { line: [[x, y], [x + 1.5, y], [x + 1.5, y + 0.95], [x, y + 0.95]], closed: true, fill: label !== "0", weight: "thin", tone: label === "0" ? "quiet" : label === "2A" ? "orange" : "blue", label, side: "in", name: "table" };
      }),
      ...["↑↑", "↑↓", "↓↑", "↓↓"].flatMap((spins, i): Part[] => [{ text: spins, at: [i * 1.5 + 0.75, 4.2] }, { text: spins, at: [-0.5, (3 - i) * 0.95 + 0.475] }]),
    ] },
    "Read the second row like this. It belongs to up-down. Up-up gives it nothing, up-down itself gives −A, down-up gives 2A, and down-down nothing. Of the 16 numbers only six are not zero, the colored ones, and one measured number gives them all."),
  work("The pair in the middle", ["Look at the pair in the middle: up-down with the amplitude a₁, and down-up with a₂. Two states that look alike, each with −A on the diagonal and with a link 2A between them. We have done this so often now that we can write down the answer. (In the sketch energies are heights. On the left stand the numbers of the diagonal.)",
    { kind: "free", shows: "Energies as heights", alt: "Energies as heights. On the left the diagonal: up-up and down-down at A, up-down and down-up at −A. On the right the levels: up-up and down-down stay at A. The sum of up-down and down-up has moved up to A, and their difference down to −3A. The gap between the two levels is 4A.", parts: [
      { line: [[0, 1], [1.9, 1]], weight: "thick", tone: "ink", name: "outer" }, { line: [[0, -1], [1.9, -1]], weight: "thick", tone: "blue", name: "pair" }, { text: "↑↑  ↓↓", at: [0.95, 1.42], name: "outer" }, { text: "↑↓  ↓↑", at: [0.95, -1.42], tone: "blue", name: "pair" }, { text: "A", at: [-0.45, 1], name: "outer" }, { text: "−A", at: [-0.55, -1], tone: "blue", name: "pair" },
      { line: [[1.9, 1], [4.1, 1]], dash: true, tone: "quiet", name: "outer" }, { line: [[4.1, 1], [4.9, 1]], weight: "thick", tone: "ink", name: "outer" }, { text: "↑↑ ↓↓", at: [4.45, 1.42], name: "outer" },
      { line: [[1.9, -1], [5.2, 1]], dash: true, tone: "blue", name: "sum" }, { line: [[5.2, 1], [6, 1]], weight: "thick", tone: "orange", name: "sum" }, { text: "sum", at: [5.75, 1.42], tone: "orange", name: "sum" },
      { line: [[1.9, -1], [4.1, -3]], dash: true, tone: "blue", name: "difference" }, { line: [[4.1, -3], [6, -3]], weight: "thick", tone: "orange", label: "difference", side: "below", name: "difference" },
      { text: "A", at: [6.4, 1], name: "outer" }, { text: "−3A", at: [6.55, -3], tone: "orange", name: "difference" }, { span: [[6.1, -2.85], [6.1, 0.85]], label: "4A", side: "right", tone: "purple", name: "gap" },
    ] }], [
    ["E a₁ = −A a₁ + 2A a₂", "The line for up-down, in a state with a definite energy E. The other line looks alike.", point("pair")],
    ["The sum: E = −A + 2A = A", "The sum has a₂ = a₁. Then every term has the same amplitude, and it cancels.", point("+sum")],
    ["The difference: E = −A − 2A = −3A", "Now a₂ is −a₁, and the link counts with a minus.", "And if a₂ is minus a₁?", point("+difference")],
    ["A + A + A − 3A = 0", "Use the handy check. These are the four levels, up-up and down-down among them. The diagonal adds up to A − A − A + A = 0, too.", point("outer", "sum", "difference")],
    ["The gap: A − (−3A) = 4A", "From the three levels at A down to the one at −3A.", point("+gap")],
  ], "(In ammonia we called the link −A, with a minus sign, and the sum was the lower state. Here the link is plus 2A, and the sum is the upper one.)"),
  read("Three and one",
    "You might have thought that up-down and down-up are the low states. But there is a link between them, for the two spins can trade: the one gives its up to the other. So the states with a definite energy are their sum and their difference.",
    "The sum belongs with up-up and down-down: three states with the same energy, A. They are called the triplet. The difference stands alone below them, at −3A. It is the singlet. (To make the chances add up to 1, divide the sum and the difference by √2. Then up-down and down-up have the chance ½ each.)"),
  ask("Somebody sets the electron up and the proton down. Is the atom now in its lowest state?", 2, [["Yes, because opposite spins have the lowest energy", "It is a good first guess for two compass needles. But this state is a half-and-half mixture of a triplet state and the singlet."], ["No, it is in the highest state", "It is half in the high level and half in the low one. The average energy is −A, in between."], ["No. It has no definite energy, and the two spins will trade back and forth", "Right. It is ammonia on one side again. The two parts drift apart and together 1,420 million times a second. Only the difference, up-down minus down-up, is the lowest state."]]),
  number("The two levels lie at A and −3A. The gap between them is 5.87 millionths of an eV. How far below zero is the lower level, in millionths of an eV?", 4.4025, "millionths of an eV", "The gap is 4A. The lower level is at −3A.", "A = 5.87 ÷ 4 = 1.4675, and three times that is 4.40. The three upper states rise by A each and the lower one sinks by 3A. So all together the average stays at zero."),
  read("Trade the spins",
    "Paul Dirac noticed a pretty way to see it. The table σe·σp does the same as this: trade the two spins, double the result, and subtract the state you started with. (Look back at up-down. It gave 2 times down-up, minus up-down. And up-up gives 2 times up-up, minus up-up. That is up-up, as we found.)",
    "Trade the spins in up-up, in down-down or in the sum, and nothing changes. So you get 2 − 1 = 1. Trade them in the difference, up-down minus down-up, and it changes sign. You get −2 − 1 = −3. So the energies are A and −3A, without any table."),
  work("The square of the dot product", ["A third way settles the question of higher powers. Write X for the x part σex σpx, Y for the y part and Z for the z part. We square X + Y + Z. That makes nine products: three squares and six mixed ones."], [
    ["X² = Y² = Z² = 1", "The three squares give 1 each. Every σ gives 1 when it acts twice."],
    ["X Y = σexσey × σpxσpy", "The x part times the y part. A σe and a σp may change places, so put the electron's tables together, and the proton's too."],
    ["X Y = iσez × iσpz = −Z", "By the rule of the last lesson, σxσy = iσz, once for each spin. And i × i = −1."],
    ["Y X = −Z as well", "In the other order you get the same, because both signs change: (−i) × (−i) is −1, too.", "And in the other order?"],
    ["(σe·σp)² = 3 − 2 σe·σp", "X Y and Y X make −2Z. The other pairs make −2X and −2Y in the same way. So all the mixed terms together make −2 σe·σp, and the squares make 3."],
  ], "In words: the square is nothing new, only a number and the thing itself. The next power is this once more times σe·σp, so the square turns up again, and again it gives only a number and the thing itself. So no higher power can bring in anything else."),
  read("Two answers, a third time",
    "In a state of definite energy σe·σp is a plain number. Call it s. Then s² = 3 − 2s, and that has just two answers: s = 1 and s = −3. Try them. 1 is 3 − 2, and 9 is 3 + 6. (Why no others? Bring everything to the left, and s² + 2s − 3 is the same as (s − 1)(s + 3). That is zero only if one of the brackets is.) The energy is A times s, so there are our levels again, A and −3A, and there can be no others."),
  read("Spin one and spin zero",
    "What do the names mean? In the triplet the two halves add up to a thing of spin one, with the three states +1, 0 and −1 along any line. Up-up has ½ + ½ = 1, the sum has ½ − ½ = 0, and down-down has −1. Those are the orange numbers in the sketch. In the singlet they cancel to spin zero, and that has only one state.",
    { kind: "free", shows: "The four states on their two levels", alt: "Two levels. On the upper one, at A, stands the triplet: up-up with +1, up-down plus down-up with 0, and down-down with −1. On the lower one, at −3A, stands the singlet alone: up-down minus down-up, with 0.", parts: [
      { line: [[-0.7, 0], [6.7, 0]], weight: "thick", name: "triplet" }, { text: "A", at: [7.1, 0], name: "triplet" }, ...two([0, 0.75], "++", "triplet"), ...two([2.2, 0.75], "+−", "triplet"), { text: "+", at: [3, 0.75], name: "triplet" }, ...two([3.8, 0.75], "−+", "triplet"), ...two([6, 0.75], "−−", "triplet"),
      { text: "+1", at: [0, 1.75], tone: "orange", name: "triplet" }, { text: "0", at: [3, 1.75], tone: "orange", name: "triplet" }, { text: "−1", at: [6, 1.75], tone: "orange", name: "triplet" },
      { line: [[-0.7, -3.4], [6.7, -3.4]], weight: "thick", name: "singlet" }, { text: "−3A", at: [7.3, -3.4], name: "singlet" }, ...two([2.2, -2.65], "+−", "singlet"), { text: "−", at: [3, -2.65], name: "singlet" }, ...two([3.8, -2.65], "−+", "singlet"), { text: "0", at: [3, -1.65], tone: "orange", name: "singlet" }, { text: "triplet", at: [0.1, -0.5], name: "triplet" }, { text: "singlet", at: [0.1, -2.9], name: "singlet" },
    ] },
    "In that state neither spin has a direction of its own. Ask the electron alone, along any line you like, and it is up or down with equal chance. Only the pair as a whole has a definite state. Such a pair is called entangled."),
  read("The best-known number",
    "An atom that drops from the triplet to the singlet gives out one photon with the energy of the gap, 4A. A photon has the energy h f, where h is Planck's constant and f the frequency. So it is a radio wave with the frequency 4A/h.",
    "It has been measured: 1,420,405,751.77 hertz. That is a dozen digits, and nature repeats them in every hydrogen atom. For many years hardly anything was measured more exactly. Now some clocks that run on light do better.",
    "And how long is the wave? Divide the speed of light by the frequency. Light runs 30,000 million centimeters a second. So if you count the frequency in megahertz, in millions a second, the wavelength is 30,000 ÷ MHz, in centimeters."),
  number("The frequency is 1,420 MHz. What is the wavelength in cm? (30,000 ÷ MHz.)", 21.1, "cm", "30,000 ÷ 1,420.", "About 21.1 cm."),
  read("Can we calculate it?",
    "How well can we calculate it? You need the magnet of the electron, μe, the magnet of the proton, μp, and how thick the electron's cloud is right at the proton. Why only there? Away from the proton the pushes and pulls of the two magnets average out to nothing, since the cloud is round. What counts is where the electron is inside the proton. The result is",
    "A = ⅔ μ₀ μe μp × (thickness of the cloud at the center)",
    "The thickness is the chance for each bit of volume, and μ₀ is the constant from magnetism. So the energy grows with the strength of each magnet, and with how much of the electron is right at the proton. (The ⅔ belongs to the field inside a round magnet. The next part, “Where the ⅔ comes from”, gives the reason.)",
    "In a later lesson we find the cloud of hydrogen, and its thickness there is 1/(π a³), with a = 0.0529 nm. Put in the numbers and you get 1,423 MHz. That is within 0.2 percent!",
    "With all the small corrections it comes out right to about a millionth. Beyond that we would have to know better how the charge and the magnetism are spread inside the proton. The measured number is good to a millionth of a millionth. So experiment is ahead of theory here by a factor of a million."),
  read("Going deeper: Where the ⅔ comes from",
    "Near the center the electron's cloud is like a small piece of magnetized iron. M, the magnet in each cubic meter, is μe times the thickness of the cloud. What field does it make at the proton? In the lesson on iron we have done this sum already, only from the other side.",
    "There we cut a round hole into evenly magnetized iron. Let H be zero. In the full iron the field is then μ₀ M. (We wrote 1/(ε₀ c²) for μ₀ there. It is the same number.) In the round hole a third was left, ⅓ μ₀ M. So the ball that was taken out must have made the rest, ⅔ μ₀ M. (The arrows in the sketch have the right lengths, 3 to 1 to 2.)",
    { kind: "free", shows: "Full iron is iron with a round hole, plus the ball", alt: "Three pictures in a row. A block of iron with a field arrow three units long in its middle, μ₀ M. It equals the same block with a round hole, where the arrow in the hole is one unit long, ⅓ μ₀ M, plus the ball that was taken out, where the arrow is two units long, ⅔ μ₀ M.", parts: [
      { line: [[-1.25, -1.6], [1.25, -1.6], [1.25, 1.6], [-1.25, 1.6]], closed: true, fill: true, tone: "gold", name: "full" }, { arrow: [[0, -0.9], [0, 0.9]], tone: "orange", weight: "thick", name: "full" }, { text: "μ₀ M", at: [0, -2.15], tone: "orange", name: "full" }, { text: "=", at: [1.65, 0] },
      { line: [[2.05, -1.6], [4.55, -1.6], [4.55, 1.6], [2.05, 1.6]], closed: true, fill: true, tone: "gold", name: "hole" }, { circle: [3.3, 0], r: 1.02, tone: "gold", paint: { fill: "board" }, name: "hole" } as Part, { arrow: [[3.3, -0.3], [3.3, 0.3]], tone: "orange", weight: "thick", name: "hole" }, { text: "⅓ μ₀ M", at: [3.3, -2.15], tone: "orange", name: "hole" }, { text: "+", at: [4.95, 0] },
      { circle: [6.35, 0], r: 1.02, fill: true, tone: "gold", name: "ball" }, { arrow: [[6.35, -0.6], [6.35, 0.6]], tone: "orange", weight: "thick", name: "ball" }, { text: "⅔ μ₀ M", at: [6.35, -2.15], tone: "orange", name: "ball" },
    ] },
    "And the cloud farther out, where it gets thinner? Think of it as round shells, like an onion. The field in the hole was a third, however large the hole. So peel one more shell from the wall of the hole, and nothing changes in the middle. A round shell makes no field in its hollow. Only the ball right at the proton counts. That is why the formula asks for the thickness at the center.",
    "The proton is a magnet μp in this field. If both magnets point the same way, the energy is −μp × ⅔ μ₀ μe × (thickness). If they point opposite ways, it has a plus. That size is our A. And equal spins mean opposite magnets, so for equal spins it is +A, as it should be."),
  work("Going deeper: Put in the numbers", ["Three of the numbers have been measured: μ₀ = 1.257 × 10⁻⁶, μe = 9.28 × 10⁻²⁴ and μp = 1.41 × 10⁻²⁶, in units made of joules, meters and teslas. The fourth is the thickness of the cloud."], [
    ["a³ = (5.29 × 10⁻¹¹)³ = 1.48 × 10⁻³¹", "0.0529 nm in meters, multiplied by itself twice."],
    ["1/(π a³) = 2.15 × 10³⁰ for each cubic meter", "This is the thickness at the center. It is so large because the whole cloud fits into so little room."],
    ["A = ⅔ × 1.257 × 10⁻⁶ × 9.28 × 10⁻²⁴ × 1.41 × 10⁻²⁶ × 2.15 × 10³⁰ = 2.36 × 10⁻²⁵ J", "Put all four into the formula."],
    ["4A/h = 9.44 × 10⁻²⁵ ÷ (6.63 × 10⁻³⁴) = 1.42 × 10⁹", "Divide the gap by Planck's constant, and you have the frequency in hertz.", "How do we get the frequency from A?"],
  ], "With more digits it is 1,423 MHz. Nobody has fitted anything here. The strength of two magnets and the size of an atom give you the pitch of a radio wave."),
  read("A clock made of hydrogen",
    "The measuring is done with a hydrogen maser. It works like the ammonia maser: atoms that start in the upper level all give up their energy to the same wave in a box. Atoms in the upper level are sorted out with an uneven magnetic field, as ammonia was with an electric one, and are kept in a coated glass bulb in a tuned box. From hour to hour such masers are among the steadiest clocks we have. The Galileo navigation satellites carry them."),
  read("Turn on a magnetic field",
    "In a magnetic field B, pointing up, each spin gets its own energy as well. A magnet has the least energy when it points along the field. The electron's magnet points against its spin, as on the left of the sketch. So for the electron, up costs +μe B and down gives −μe B. The proton's magnet points along its spin, so it is the other way around: −μp B for up and +μp B for down.",
    { kind: "pair", names: ["Electron, spin up", "Proton, spin up"], rough: "The proton's magnet is drawn much too strong.", alt: "Two pictures, each with a field B that points up and a spin that points up. The electron's magnet points down, against the field, and that costs μe B. The proton's magnet points up, along the field, and that gives −μp B.",
      left: { kind: "free", shows: "The magnet of the electron points down", parts: [{ arrow: [[-1.2, -1], [-1.2, 1]], tone: "quiet", label: "B", side: "above", name: "B" }, { arrow: [[0, -0.65], [0, 0.65]], tone: "blue", label: "spin", side: "above", name: "spin" }, { arrow: [[1.1, 0.75], [1.1, -0.75]], tone: "orange", weight: "thick", name: "magnet" }, { text: "magnet", at: [0.95, -1.12], tone: "orange", name: "magnet" }, { text: "energy +μe B", at: [0, -1.85], name: "energy" }] },
      right: { kind: "free", shows: "The magnet of the proton points up", parts: [{ arrow: [[-1.2, -1], [-1.2, 1]], tone: "quiet", label: "B", side: "above", name: "B" }, { arrow: [[0, -0.65], [0, 0.65]], tone: "gold", label: "spin", side: "above", name: "spin" }, { arrow: [[1.1, -0.4], [1.1, 0.4]], tone: "orange", name: "magnet" }, { text: "magnet", at: [0.95, -1.12], tone: "orange", name: "magnet" }, { text: "energy −μp B", at: [0, -1.85], name: "energy" }] } },
    "Here μe and μp are the strengths of the two magnets. The electron's is 658 times stronger, mainly because the electron is so much lighter. (With the same spin and the same size of charge, the magnet goes as 1 divided by the mass. That alone would give 1,836. But the proton is made of quarks, and its magnet is 2.8 times as strong as this rule says.)",
    "σz gives +1 for up and −1 for down. So the table gets two more parts:",
    "H = A σe·σp + μe B σez − μp B σpz"),
  work("What the field adds", ["Take our four states one by one. The two new parts turn no spin over. So they change only the numbers on the diagonal. (The sketch writes them in rows: what the state had before, what the electron adds, and what the proton adds.)",
    { kind: "free", shows: "What the field adds to the four states", alt: "Four rows. Up-up had A, the electron adds μe B and the proton −μp B. Down-down had A, the electron adds −μe B and the proton μp B. Up-down had −A, the electron adds μe B and the proton μp B. Down-up had −A, the electron adds −μe B and the proton −μp B. The last two rows are joined by the link 2A.", parts: [
      { text: "before", at: [1.75, 4.55], tone: "quiet", name: "heads" }, { text: "electron", at: [3.75, 4.55], tone: "blue", name: "heads" }, { text: "proton", at: [6, 4.55], tone: "gold", name: "heads" },
      ...([["++", "A", "+ μe B", "− μp B", "up-up"], ["−−", "A", "− μe B", "+ μp B", "down-down"], ["+−", "−A", "+ μe B", "+ μp B", "up-down"], ["−+", "−A", "− μe B", "− μp B", "down-up"]] as string[][]).flatMap(([spins, before, electron, proton, name], i): Part[] => {
        const y = 3.6 - i * 1.2;
        return [...two([0, y], spins, `from ${name}`), { text: before, at: [1.75, y], name: `from ${name}` }, { text: electron, at: [3.75, y], tone: "blue", name }, { text: proton, at: [6, y], tone: "gold", name }];
      }),
      { arrow: [[-0.7, 1.2], [-1.15, 1.2], [-1.15, 0], [-0.7, 0]], both: true, tone: "orange", name: "link" }, { text: "2A", at: [-1.65, 0.6], tone: "orange", name: "link" },
    ] }], [
    ["up-up: A + (μe − μp)B", "Up-up had the energy A. The electron is up and adds μe B. The proton is up and takes μp B away. And up-up still feeds nobody, so this is its energy.", point("heads", "from up-up", "+up-up")],
    ["down-down: A − (μe − μp)B", "Both signs turn around.", "And with both spins down?", point("heads", "from down-down", "+down-down")],
    ["up-down: −A + (μe + μp)B", "Up-down had −A on the diagonal. The electron is up and adds μe B. The proton is down, and now it adds, too.", point("heads", "from up-down", "+up-down")],
    ["down-up: −A − (μe + μp)B", "Both signs turn around again.", point("heads", "from down-up", "+down-up")],
    ["The link between these two is still 2A", "The new parts turn nothing over, so they bring no link.", point("from up-down", "from down-up", "+link")],
  ], "Up-up and down-down only shift, on straight lines as the field grows. Up-down and down-up still have the link 2A, but now they are no longer alike."),
  read("The mixed pair",
    "That is the pair of unequal states you know. The average of its two diagonal numbers is −A. Half the difference is D = (μe + μp)B. And the link is 2A. Now use the formula for every pair: the average, plus or minus the long side of the right triangle over half the difference and the link. So",
    "E = −A ± √(4A² + D²)",
    { kind: "free", shows: "The triangle of the mixed pair", alt: "Energies as heights. Up-down lies D above the middle, −A, and down-up lies D below it. A right triangle starts at the middle. Its level side is the link, 2A, its upright side is D, and its long side is the root of 4A² + D². Swung up and down around the middle, the long side reaches the two levels.", points: { M: [0, 0], C: [2.8, 0], T: [2.8, 2.1] }, parts: [
      { arrow: [[0, -4], [0, 4.4]], tone: "quiet", weight: "thin", name: "energy" }, { text: "energy", at: [1.35, 4.2], tone: "quiet", name: "energy" }, { arc: "M", r: 3.5, from: -90, to: 90, dash: true, tone: "quiet", weight: "thin", name: "swing" },
      { line: "M C T", closed: true, fill: true, tone: "gold", weight: "thin", name: "triangle" }, { line: "M C", tone: "gold", label: "2A", side: "below", name: "link" }, { line: "C T", tone: "blue", name: "D" }, { text: "D", at: [2.36, 0.95], tone: "blue", name: "D" }, { line: "M T", tone: "orange", weight: "thick", name: "long" }, { text: "√(4A² + D²)", at: [4.95, 2.5], tone: "orange", name: "long" }, { angle: "M C T", tone: "quiet", name: "triangle" },
      { line: [[-1.5, 2.1], [0, 2.1]], tone: "blue", label: "↑↓", side: "left", name: "up-down" }, { line: [[-1.5, -2.1], [0, -2.1]], tone: "blue", label: "↓↑", side: "left", name: "down-up" }, { line: [[-1.5, 0], [0, 0]], dash: true, name: "middle" }, { text: "−A", at: [-2.05, 0], name: "middle" },
      { span: [[-0.7, 0], [-0.7, 2.1]], label: "D", side: "left", tone: "blue", name: "D" }, { span: [[-0.7, -2.1], [-0.7, 0]], label: "D", side: "left", tone: "blue", name: "D" },
      { line: [[-1.5, 3.5], [0, 3.5]], tone: "orange", weight: "thick", label: "upper", side: "left", name: "levels" }, { line: [[-1.5, -3.5], [0, -3.5]], tone: "orange", weight: "thick", label: "lower", side: "left", name: "levels" },
    ] },
    "The 4A² is the link 2A, squared. It is the picture of the last lesson again: swing the long side up and down, and it reaches the two levels. Test it without a field. Then D = 0, the root is 2A, and the levels are A and −3A, as before.",
    "Splitting a level with a magnetic field is called the Zeeman effect. In 1896 Pieter Zeeman saw the lines in the light of a sodium flame get wider between the poles of a magnet. Early in 1897 he saw a line of cadmium really split."),
  graph("Four levels in a field", "Follow each of the four levels from no field to a strong one. Read off the gap between the two mixed ones. (Here the small part of the proton is left out.)", "zeeman", "Three start together and fan out. Two run straight. The two mixed ones start flat, bend, and in the end run straight too. In a strong field there are two pairs of neighbors. The upper pair has the electron up, the lower pair has it down."),
  number("Measure all energies in units of A, so the link of the mixed pair is 2. In some field D is 1.5. What is the energy of the upper one of the pair, −1 + √(2² + D²)?", 1.5, "A", "4 + 2.25 = 6.25.", "The root of 6.25 is 2.5, and 2.5 − 1 = 1.5. Without a field it was at 1. The lower one has gone from −3 to −3.5."),
  read("Which state is it really?",
    "What are the two mixed states made of? With no field, they are the sum and the difference, half up-down and half down-up.",
    "In a strong field D is much larger than the link 2A. Then the link hardly matters, and each state is nearly pure: electron up and proton down, or the reverse. In between you can work it out."),
  work("Work one through: halfway to letting go", ["Take the field of the last question, where D is 1.5 and the link is 2, in units of A. What is the upper one of the pair made of?"], [
    ["Up-down on the diagonal: −1 + 1.5 = 0.5", "This is −A + D, in units of A."],
    ["The upper level is at 1.5", "You have just worked it out."],
    ["ratio = (1.5 − 0.5)/2 = 0.5", "The rule of the last lesson gives the ratio of the amplitudes, a₂/a₁ = (E − H₁₁)/H₁₂. State 1 is up-down here, and state 2 is down-up."],
    ["1 part of up-down, 0.25 part of down-up", "Square the ratio, and you have the ratio of the chances.", "The amplitudes are as 1 to 0.5. How are the chances?"],
    ["80 percent and 20 percent", "Together that is 1.25 parts, and 1/1.25 is 0.8."],
  ], "Without a field it was 50 to 50. The field has begun to pull the two spins apart."),
  read("Together or apart",
    "In words: in a weak field the two spins hold on to each other, and the atom acts as one thing with spin one or spin zero. In a strong field each spin goes its own way and minds only the field.",
    "The change comes at about 0.05 tesla, ten times the field of a small fridge magnet. There μe B is as large as 2A, so the field and the link pull equally hard. (In one tesla μe B is 58 millionths of an electronvolt, and 2A is 2.9 millionths.) In our example D was ¾ of 2A, so the field was ¾ of that, 0.038 tesla."),
  graph("Letting go", "This is the upper one of the mixed pair. How much of it is up-down, and how much is down-up? The field in our example was 0.038 tesla. Is it 80 to 20 there?", "spinpair", "At zero it is half and half. Near 0.04 tesla it is about 80 to 20, as we found. At 0.05 tesla it is about 85 to 15. At 0.3 tesla it is nearly pure. There is no sudden moment at which the spins let go of each other."),
  read("Listening to the levels",
    "Put hydrogen in a weak field and shine radio waves on it. It responds whenever a photon fits a gap. With four levels there are six gaps. (Each of the four has three others, and 4 × 3 = 12 counts every pair twice.) From them you can find A and both magnets, and check the theory many times over.",
    "But it is not enough that the photon fits. The wave must also link the two states. It is a small magnetic field that swings back and forth, and it acts on one spin at a time. So we ask of each gap: can one spin, by turning over or by changing its sign, lead from one state to the other?"),
  work("Five lines out of six", ["The steady field points along z. The magnetic field of the wave can swing across it, along x, or it can swing along z too.",
    { kind: "free", shows: "The four levels in a weak field, and the lines between them", alt: "The four levels in a weak field. From the top: up-up, the upper mixed state, down-down, and far below the lower mixed state. Five double arrows join up-up with both mixed states, down-down with both mixed states, and the two mixed states with each other. A dotted line from up-up to down-down is crossed out.", rough: "The three upper levels are drawn much too far apart.", parts: [
      ...([[2.4, "↑↑", "ink"], [1.2, "mixed", "blue"], [0, "↓↓", "ink"], [-2.4, "mixed", "blue"]] as [number, string, Tone][]).flatMap(([y, says, tone]): Part[] => [{ line: [[0, y], [6.6, y]], tone, weight: "thick", name: "levels" }, { text: says, at: [says === "mixed" ? 7.6 : 7.2, y], tone, name: "levels" }]),
      ...([[0.6, 2.4, 1.2, "up"], [1.5, 2.4, -2.4, "up"], [2.6, 0, 1.2, "down"], [3.5, 0, -2.4, "down"], [4.6, 1.2, -2.4, "along"]] as [number, number, number, string][]).map(([x, from, to, name]): Part => ({ arrow: [[x, from], [x, to]], both: true, tone: name === "along" ? "purple" : "orange", name })),
      { line: [[5.8, 2.4], [5.8, 0]], dash: true, tone: "ink", name: "none" }, { line: [[5.6, 0.4], [6, 0.8]], tone: "ink", name: "none" }, { line: [[5.6, 0.8], [6, 0.4]], tone: "ink", name: "none" },
    ] }], [
    ["Across: it turns one spin over", "It acts as σx does, on the electron or on the proton."],
    ["Up-up with each of the two mixed states: two lines", "Turn one spin of up-up over, and you have up-down or down-up. Both mixed states contain these.", point("levels", "+up")],
    ["Down-down with each of them: two more", "Turn one spin of down-down over, and it is the same.", "And from down-down?", point("levels", "+down")],
    ["Along: the two mixed states with each other", "It acts as σz does and turns no spin over, but puts a minus sign on down. Do that to the electron, and up-down plus down-up becomes up-down minus down-up. That is the fifth.", point("levels", "+along")],
    ["From up-up to down-down: no line", "The sixth. For that, both spins must turn over at once, and one photon of a weak wave cannot do it.", point("levels", "+none")],
  ], "So of the six gaps five answer."),
  read("Neighbors in the triplet",
    "The neighbors in the triplet are special. In a weak field their gap is not 1,420 megahertz but very small, and it grows in step with the field: 14,000 megahertz for each tesla. That is half of what a free electron gives.",
    { kind: "levels", columns: ["free electron", "triplet"], levels: [{ energy: 1, label: "↑", name: "free", column: 0 }, { energy: -1, label: "↓", name: "free", column: 0 }, { energy: 1, label: "↑↑", name: "triplet", column: 1 }, { energy: 0, label: "sum", name: "triplet", column: 1 }, { energy: -1, label: "↓↓", name: "triplet", column: 1 }], jumps: [{ from: 1, to: 0, label: "2μe B" }, { from: 4, to: 3, label: "μe B" }, { from: 3, to: 2, label: "μe B" }], alt: "Two ladders side by side, drawn to the same scale. For a free electron there are two levels, down below and up above, 2 μe B apart. For the triplet there are three: down-down, the sum and up-up, each μe B above the one below." },
    "Why half? A free electron goes from −μe B to +μe B, a gap of 2μe B. In the triplet up-up has risen by nearly μe B, for the proton hardly counts. And the sum stays where it was at first, since in it the electron is half up and half down. So the gap is only μe B, half as high in the sketch, and μe divided by h is 14,000 megahertz for each tesla. The triplet turns as one spin-one thing, dragging the nearly unmagnetic proton along."),
  ask("In a very weak field, how do the four levels behave?", 0, [["Two of the triplet move straight up and down, and the third one and the singlet hardly move at first", "Right. Up-up and down-down have a magnet along the field. The sum and the difference are half one way and half the other, so on average they have none. They only move by the square of the field."], ["All four move by the same amount", "Then no gap would change, and you could not see the field at all."], ["The three triplet states stay together, and the singlet moves away", "They stay together only as long as no direction is special. A field makes one direction special."]]),
  read("Magnets between the stars",
    "Astronomers use this too. In some gas clouds the 21 centimeter line is split by only ten or twenty hertz, out of 1,420 million. Why split? An atom that drops from up-up to the singlet (the orange arrow in the sketch) now sends a slightly higher frequency, and one that drops from down-down (the purple arrow) a slightly lower one. So one line becomes two. (And the sum? It stays where it was. But when it drops, it sends nothing along the direction of the field, so whoever looks along the field sees only the other two.)",
    { kind: "free", shows: "One line becomes two", alt: "Two pictures of the levels. Without a field the triplet is one level high above the singlet, and one arrow leads down. In a field up-up lies a little higher and down-down a little lower than before, and the sum stays in between. So the arrow from up-up is longer than before, and the one from down-down is shorter.", rough: "The three levels of the triplet are drawn much too far apart.", parts: [
      { line: [[0, 3.4], [2, 3.4]], weight: "thick", name: "before" }, { line: [[0, 0], [2, 0]], weight: "thick", name: "before" }, { arrow: [[1, 3.4], [1, 0]], tone: "blue", name: "one" }, { text: "triplet", at: [1, 3.85], name: "before" }, { text: "singlet", at: [1, -0.5], name: "before" }, { text: "no field", at: [1, -1.35], tone: "quiet" },
      { line: [[2, 3.4], [6.9, 3.4]], dash: true, tone: "quiet", name: "sum" }, { text: "sum", at: [7.45, 3.4], tone: "quiet", name: "sum" },
      { line: [[3.6, 4.3], [6.9, 4.3]], weight: "thick", name: "up" }, { text: "↑↑", at: [7.4, 4.3], name: "up" }, { line: [[3.6, 2.5], [6.9, 2.5]], weight: "thick", name: "down" }, { text: "↓↓", at: [7.4, 2.5], name: "down" }, { line: [[3.6, 0], [6.9, 0]], weight: "thick", name: "singlet" },
      { arrow: [[4.4, 4.3], [4.4, 0]], tone: "orange", name: "higher" }, { arrow: [[6.1, 2.5], [6.1, 0]], tone: "purple", name: "lower" }, { text: "in a field", at: [5.25, -1.35], tone: "quiet" }, { text: "singlet", at: [5.25, -0.5], name: "singlet" },
    ] },
    "How much field is that? For each tesla up-up would move up by 14 billion hertz, and down-down would move down by as much. That makes 28 billion between the two. So a split of 14 hertz means half a billionth of a tesla.",
    "So we know that there are magnetic fields between the stars, about 100,000 times weaker than the Earth's."),
  read("Twenty-one centimeters",
    "Between the stars there is mostly hydrogen, thin and cold. At 100 degrees above absolute zero the knocks between atoms still carry 1,000 times more energy than the gap 4A. For such a knock the gap is next to nothing. So nearly every atom has an equal chance to be in any of the four states. Three of the four belong to the triplet, and so three quarters of the atoms are in the upper level.",
    "Such an atom waits about 11 million years, on average, before it sends its wave. How can we ever hear that? But there are so many atoms!"),
  work("How many send right now?", ["Take as much hydrogen as there is mass in the Sun, 2 × 10³⁰ kg. A cloud like that is nothing special in a galaxy."], [
    ["2 × 10³⁰ ÷ (1.67 × 10⁻²⁷) = 1.2 × 10⁵⁷ atoms", "Divide by the mass of one hydrogen atom, in kg."],
    ["¾ of them: 9 × 10⁵⁶", "Only those in the upper level can send."],
    ["11 million years are 3.5 × 10¹⁴ seconds", "A year has 31.6 million seconds."],
    ["9 × 10⁵⁶ ÷ (3.5 × 10¹⁴) = 2.6 × 10⁴² a second", "If each of them sends once in 3.5 × 10¹⁴ seconds, on average, then in one second this share of them does.", "How many send in one second?"],
  ], "So as much hydrogen as there is mass in the Sun sends out more than 10⁴² of these photons every second."),
  ask("Why can we hear hydrogen in the galaxy although each atom takes millions of years to send its wave?", 0, [["There are so enormously many atoms", "Right. At every moment a few of them are just doing it."], ["Radio telescopes make the atoms send faster", "They can only listen. The waves left long before."], ["In the cold of space the atoms send faster", "The atom's own time does not depend on how cold it is. It is slow because the magnets are so weak and the wave is so long."]]),
  read("A map of the galaxy",
    "Hendrik van de Hulst predicted in 1944 that we could hear it. Harold Ewen and Edward Purcell did in 1951, with a horn antenna sticking out of a window at Harvard.",
    "Light is stopped by the dust in the plane of the galaxy, but a wave of 21 centimeters does not notice dust at all. The grains are far too small for so long a wave. And because the frequency is known so well, any small shift tells us how fast the gas is coming or going: coming raises the pitch, and going lowers it, as with a passing siren.",
    "The gas closer to the center gets around in less time than we do, and the gas farther out in more. So along one line of sight, gas at different distances comes to us with different shifts. The sketch shows the galaxy from above. We look up to the left, and our line of sight meets two clouds. The thin arrows show how each of the three moves around the center. The thick arrows show how much of that goes along the line of sight.",
    { kind: "free", shows: "The galaxy from above", alt: "The galaxy, seen from above. Three circles around the center, on which gas goes around with the clock. We ride on the middle one, at the bottom, and move to the left. A straight line of sight leads from us up to the left. It meets a cloud on the inner circle, and farther on a cloud on the outer circle. A thick arrow at each of the three shows how fast it moves along this line, up and to the left. That of the inner cloud is longer than ours, and that of the outer cloud is shorter.", points: { you: [0, -2], inner: GAS[0], outer: GAS[1], center: [0, 0] }, parts: [
      ...[1.2, 2, 2.8].map((r): Part => ({ circle: "center", r, tone: "quiet", weight: "thin", dash: true, name: "circles" })), { dot: "center", tone: "gold", size: 2.4, name: "center" }, { text: "center", at: [0.1, -0.42], tone: "gold", name: "center" },
      { line: ["you", reach(5.3, 120, [0, -2])], tone: "ink", weight: "thin", name: "line of sight" }, { text: "line of sight", at: [-3.75, 1.2], name: "line of sight" },
      ...([["you", "orange", [0, -2]], ["inner", "blue", GAS[0]], ["outer", "blue", GAS[1]]] as [string, Tone, Place][]).flatMap(([name, tone, at]): Part[] => {
        const [x, y] = at, r = Math.hypot(x, y), tip: Place = [x + (SPEED * y) / r, y - (SPEED * x) / r], along = ((tip[0] - x) * -1 + (tip[1] - y) * Math.sqrt(3)) / 2;
        return [{ line: [tip, reach(along, 120, at)], dash: true, tone: "quiet", name }, { arrow: [at, tip], tone, weight: "thin", name }, { arrow: [at, reach(along, 120, at)], tone, weight: "thick", name }, { dot: at, tone, size: 1.8, name }];
      }),
      { text: "you", at: [0.55, -2.25], tone: "orange", name: "you" }, { text: "inner\ncloud", at: [-2.15, -0.2], tone: "blue", name: "inner" }, { text: "outer cloud", at: [-3.75, 1.9], tone: "blue", name: "outer" },
    ] },
    "All three thick arrows point the same way, so it depends on who is faster. The inner cloud is faster along this line than we are, so it runs away from us. The outer one is slower than we are. We catch up with it, and so it comes closer. From speed and direction we work out where in the turning galaxy the gas must be. Bright young stars had just given the first signs that our galaxy has spiral arms. With hydrogen they could be followed far beyond the dust."),
  number("A gas cloud is heard at 1 megahertz below 1,420 megahertz. The shift, compared with the frequency, is the speed compared with that of light, 300,000 km/s. How fast is the cloud moving away, in km/s?", 211.3, "km/s", "300,000 × 1 ÷ 1,420.", "About 211 km/s. Speeds like this are usual in the galaxy. Here is a puzzle: far out, where there are few stars, the gas goes around just as fast as farther in. Most physicists think that something we cannot see pulls on it, and call it dark matter. Nobody knows yet what it is. A few think that our law of gravity needs a change instead."),
  read("Spin one from two halves",
    "We have found something more than a radio wave. In the lesson on spin one half we put two spins side by side, both up, and they acted as a spin one. Now we know all three states of the triplet. So we can finish the job, and work out the whole table for a spin one that is turned.",
    "What do we need for that? First, how one spin looks along a line tilted by an angle θ (theta). An up is up along the new line with the amplitude cos(θ/2), and down with −sin(θ/2). A down is down with cos(θ/2), and up with +sin(θ/2). Second, the two old rules. If both spins must do something, multiply. If there are two ways to the same end, add."),
  work("Start with both up", ["Take up-up and measure both spins along the tilted line. Half angles turn into whole ones by three rules that you have met: cos²(θ/2) = (1 + cos θ)/2, sin²(θ/2) = (1 − cos θ)/2, and 2 sin(θ/2) cos(θ/2) = sin θ. In the sketch the results stand on the right.",
    { kind: "free", shows: "Four ways from up-up", alt: "On the left up-up, along the upright line. Four arrows lead to the right, to the four results along the tilted line: both up, the proton down, the electron down, and both down. The two in the middle belong together. They make the middle state.", parts: [
      ...two([0, 0], "++", "start"), { arrow: [[0.8, 0.2], [3.3, 2.2]], tone: "ink", name: "both up" }, { arrow: [[0.8, 0.07], [3.3, 0.75]], tone: "orange", name: "one down" }, { arrow: [[0.8, -0.07], [3.3, -0.75]], tone: "orange", name: "one down" }, { arrow: [[0.8, -0.2], [3.3, -2.2]], tone: "purple", name: "both down" },
      ...two([4.2, 2.35], "++", "both up", "", 40), ...two([4.2, 0.78], "+−", "one down", "", 40), ...two([4.2, -0.78], "−+", "one down", "", 40), ...two([4.2, -2.35], "−−", "both down", "", 40),
      { text: "both up", at: [6.35, 2.35], tone: "ink", name: "both up" }, { text: "both down", at: [6.5, -2.35], tone: "purple", name: "both down" }, { line: [[5.15, 1.15], [5.35, 1.15], [5.35, -1.15], [5.15, -1.15]], tone: "orange", weight: "thin", name: "middle" }, { text: "middle\nstate", at: [6.3, 0], tone: "orange", name: "middle" },
    ] }], [
    ["To both up: cos²(θ/2) = (1 + cos θ)/2", "Each spin stays up with cos(θ/2). Both must, so multiply.", point("start", "both up")],
    ["To both down: sin²(θ/2) = (1 − cos θ)/2", "Each goes down with −sin(θ/2), and minus times minus is plus.", point("start", "both down")],
    ["One of them goes down: −cos(θ/2) sin(θ/2)", "One stays up, and the other goes down. That can be the electron or the proton, so there are two ways.", point("start", "one down")],
    ["To the middle state: −2 cos(θ/2) sin(θ/2)/√2", "The middle state is the sum of up-down and down-up over √2. So each of the two ways brings a 1/√2, and they add.", "How do the two ways lead to the middle state?", point("start", "one down", "+middle")],
    ["That is −√2 cos(θ/2) sin(θ/2) = −sin θ/√2", "2/√2 is √2, and the third rule does the rest."],
  ], "These three numbers were the first column in the table for spin one. We had come so far in the lesson on spin one half."),
  graph("The spin one, rebuilt", "These are the squares of the three amplitudes that we just found. Check them at 90 degrees: cos² 45° is one half for each spin.", "spinone", "At 90 degrees both up has the chance ½ × ½ = 25 percent, and both down as well. The middle one has 50 percent, since two ways lead there and their amplitudes add."),
  number("An atom is in the state up-up. You check both spins along a line tilted by 60°. What is the chance to find both up along it, in percent? (cos 60° = 0.5.)", 56.25, "%", "The amplitude is (1 + cos θ)/2. Then square.", "(1 + 0.5)/2 = 0.75, and 0.75² = 0.5625. Or take each spin by itself: cos² 30° = 0.75 for one, and 0.75 × 0.75 for both."),
  read("The middle state",
    "Now start in the middle state, up-down plus down-up over √2, and ask for the middle state again. That is new. Up-down can end as up-down or as down-up, and so can down-up. That makes four ways. Each has the factor 1/√2 twice, once at the start and once at the end, and that is ½."),
  work("From the middle to the middle", ["Four ways, each with a ½ in front. What does each of them bring? (In the sketch you start on the left. On the right the spins are checked along the tilted line.)",
    { kind: "free", shows: "Four ways from the middle state to the middle state", alt: "On the left the two halves of the middle state, up-down above and down-up below, along the upright line. On the right the same two along the tilted line. Two dark arrows run level, from up-down to up-down and from down-up to down-up. Two orange arrows cross, from up-down to down-up and back.", parts: [
      ...two([0, 1.2], "+−", "start"), { text: "+", at: [0, 0], name: "start" }, ...two([0, -1.2], "−+", "start"), ...two([5, 1.2], "+−", "end", "", 40), { text: "+", at: [5, 0], name: "end" }, ...two([5, -1.2], "−+", "end", "", 40),
      { arrow: [[0.85, 1.35], [4.05, 1.35]], tone: "ink", label: "both stay", side: "above", name: "stay" }, { arrow: [[0.85, -1.35], [4.05, -1.35]], tone: "ink", label: "both stay", side: "below", name: "stay" }, { arrow: [[0.85, 1.05], [4.05, -1.05]], tone: "orange", name: "over" }, { arrow: [[0.85, -1.05], [4.05, 1.05]], tone: "orange", name: "over" }, { text: "both turn", at: [2.45, 0.86], tone: "orange", name: "over" },
    ] }], [
    ["Both spins stay: cos²(θ/2), and there are two such ways", "Up-down stays up-down: the up stays up, and the down stays down. It is the same for down-up.", point("start", "stay", "end")],
    ["Both turn over: −sin²(θ/2), again two ways", "The up goes down with −sin(θ/2), and the down goes up with +sin(θ/2).", "What if up-down becomes down-up?", point("start", "over", "end")],
    ["½ × 2 cos²(θ/2) − ½ × 2 sin²(θ/2) = cos²(θ/2) − sin²(θ/2)", "Add all four.", point("start", "stay", "over", "end")],
    ["cos²(θ/2) − sin²(θ/2) = cos θ", "Put in the first two rules for half angles: (1 + cos θ)/2 less (1 − cos θ)/2."],
    ["From the middle to both up: sin θ/√2. To both down: −sin θ/√2", "One spin stays, and the other turns over. There are two ways, as before, each with a 1/√2 from the start."],
  ], "And down-down is the mirror image of up-up. So we have all nine amplitudes that the lesson on spin one gave us in a table to take on trust. Now they come from multiplying and adding."),
  read("Turn it about the vertical",
    "And a turn of the machine by φ (phi) about the vertical? Each spin that is up gets e^(iφ/2), and each that is down gets e^(−iφ/2). So up-up gets e^(iφ), down-down gets e^(−iφ), and in the middle state the two cancel. That is the rule for spin one again, all of it. In the same way three halves make spin 3/2, and so on for every spin there is."),
  read("The pair without a direction",
    "And the singlet? Do the same with the difference, up-down minus down-up. The two ways in which both spins turn over now get one more minus sign, for they lead from the plus part to the minus part, or back. So this time the two terms add, cos²(θ/2) + sin²(θ/2) = 1, and you get the difference again, whatever the angle. (And the ways to both up? Up-down brings cos(θ/2) sin(θ/2), and down-up brings the same. Now we subtract, so nothing is left. It is the same for both down.)",
    { kind: "pair", names: ["Along one line", "Along another"], alt: "Two pictures of the two spins, each checked along a dotted line. On the left the line is upright: one spin points up it, the other one down it. On the right the line is slanted, and again the two point opposite ways along it.",
      left: { kind: "free", shows: "Opposite spins along upright lines", parts: opposite(90) }, right: { kind: "free", shows: "Opposite spins along slanted lines", parts: opposite(40) } },
    "It has no direction at all. Along any line it is up-down minus down-up, and never both up or both down. So if you check both spins along one line, any line you like, you always find them opposite, as in the two halves of the sketch. Remember this pair. Two photons linked in much the same way will trouble Einstein in the lesson on angular momentum."),
], ["The spins of electron and proton give four base states.", "With no special direction, the energy can only be H = E₀ + A σe·σp.", "Three states, the triplet, lie at A. One, the singlet, lies at −3A. It is up-down minus down-up.", "The gap 4A belongs to 1,420 megahertz, a wave of 21 centimeters, which mapped our galaxy.", "In a magnetic field two levels run straight and two bend: −A ± √(4A² + D²), with D = (μe + μp)B.", "In a weak field the two spins act as one thing. In a strong field each goes its own way.", "Two halves make a spin one, and its amplitudes follow by multiplying and adding."]);
