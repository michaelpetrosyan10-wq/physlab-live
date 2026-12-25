import type { Part, Sketch, Tone } from "../sketch";
import type { Lesson } from "../types";

type Place = [right: number, up: number];
const up = (degrees: number) => Math.sin((degrees * Math.PI) / 180), along = (degrees: number) => Math.cos((degrees * Math.PI) / 180);
/** Balls that stand for atoms, or for whole molecules. */
const balls = (places: Place[], size: number, tone: Tone, name: string): Part[] => places.map((at) => ({ thing: "ball", at, size, tone, name }));

/** A tiny piece of the drop, and one of its specks large beside it. */
const SPECKS: Sketch = {
  kind: "free", shows: "A few specks of a drop of water, and one of them large",
  alt: "On the left a tiny piece of the drop, packed with specks. Two dotted lines lead from one speck to a large picture of it on the right: a water molecule, one oxygen atom with two smaller hydrogen atoms stuck to it in the shape of a wide V.",
  parts: [
    { circle: [-3.4, 0], r: 1.95, tone: "quiet", weight: "thin" },
    { line: [[-1.94, 0.47], [0.02, 0.9]], dash: true, tone: "quiet" }, { line: [[-1.94, -0.37], [1.1, -1.42]], dash: true, tone: "quiet" },
    ...[[-4.71, 0.37, 0], [-4.05, -0.78, 240], [-3.44, -0.33, 280], [-4.31, 1, 110], [-2.04, 0.05, 180], [-3.63, 1.33, 240], [-2.23, -0.68, 30], [-3.96, 0.22, 80], [-3.57, -1.35, 140], [-2.94, -0.9, 140], [-2.29, 0.76, 240], [-4.69, -0.38, 330], [-2.8, 0.08, 210], [-3.32, 0.63, 60], [-2.88, 1.24, 60]]
      .map(([x, y, turn]): Part => ({ thing: "water", at: [x, y], size: 0.62, turn, tone: "blue", name: "specks" })),
    { circle: [-2.04, 0.05], r: 0.44, tone: "orange", weight: "thin", name: "one" },
    { thing: "water", at: [2, -0.5], size: 2.9, turn: 180, tone: "blue", name: "molecule" }, { line: [[0.67, 0.54], [2, -0.5], [3.33, 0.54]], weight: "thick", tone: "orange", name: "V" },
    { text: "oxygen", at: [2, -1.05] }, { text: "hydrogen", at: [0.6, 1.68] }, { text: "hydrogen", at: [3.4, 1.68] },
  ],
};

/** The same 24 molecules as ice and as water. Water needs 8 percent less room, so its box is less full. */
const boxOf = (places: Place[], more: Part[] = []): Sketch & { kind: "free" } => ({
  kind: "free", shows: "24 molecules in a box",
  parts: [{ line: [[0, 6.5], [0, 0], [5.2, 0], [5.2, 6.5]], name: "box" }, ...balls(places, 0.84, "blue", "molecules"), ...more, { line: [[0, 6], [5.2, 6]], dash: true, tone: "orange", name: "level" }],
});
const RINGS: Sketch = {
  kind: "pair", names: ["Ice", "Water"],
  alt: "Two equal boxes with 24 molecules each. In ice the molecules make six-sided rings with an empty place in the middle, and they fill the box up to a dotted line. In water they lie without order, molecules sit in the empty places, and the box is less full.",
  left: boxOf(
    [0, 1.73, 3.46].flatMap((x) => [[0.43, 0.5], [1.3, 1], [1.3, 2], [0.43, 2.5], [0.43, 3.5], [1.3, 4], [1.3, 5], [0.43, 5.5]].map(([a, b]): Place => [x + a, b])),
    [{ line: [[1.3, 2], [2.16, 2.5], [3.03, 2], [3.03, 1], [2.16, 0.5], [1.3, 1]], closed: true, tone: "orange", name: "ring" }],
  ),
  right: boxOf([
    [0.42, 0.42], [1.43, 3.43], [2.41, 0.42], [0.42, 3.17], [2.03, 4.28], [3.93, 5.08], [0.87, 4.31], [1.05, 2.29], [2.04, 1.56], [3.87, 2.91], [3.02, 4.58], [2.05, 2.6],
    [3.66, 0.42], [1.41, 0.72], [3.03, 1.25], [4.78, 2.37], [0.42, 1.46], [4.78, 3.43], [2.93, 3.37], [4.78, 1.1], [3.86, 3.95], [3.95, 1.73], [4.78, 4.47], [3.04, 2.29],
  ]),
};

/** Molecules below a surface. The pulls on two of them point to their neighbors. */
const pulls = ([x, y]: Place, angles: number[], name: string): Part[] => angles.map((a) => ({ arrow: [[x + 0.4 * along(a), y + 0.4 * up(a)], [x + 1.05 * along(a), y + 1.05 * up(a)]], tone: "orange", name }));
const ROWS = [0, 1, 2, 3].flatMap((j) => [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i): Place => [i + (j % 2) / 2, -0.5 - j * up(60)]));
const [INSIDE, TOP]: Place[] = [[2, -0.5 - 2 * up(60)], [-2, -0.5]];
const SURFACE: Sketch = {
  kind: "free", shows: "Molecules of water below a level surface",
  alt: "Molecules of water, close together below a level surface. One of them inside has arrows in all six directions, toward its neighbors. One at the surface has arrows only to both sides and downward. A third one is flying off into the air.",
  parts: [
    ...balls(ROWS, 0.8, "blue", "water"), ...balls([INSIDE], 0.8, "gold", "inside"), ...balls([TOP], 0.8, "gold", "top"), { line: [[-4.6, 0.05], [5.1, 0.05]], tone: "blue", weight: "thin", name: "surface" },
    ...pulls(INSIDE, [0, 60, 120, 180, 240, 300], "inside"), ...pulls(TOP, [0, 180, 240, 300], "top"),
    ...balls([[0.9, 1]], 0.8, "gold", "free"), { arrow: [[1.25, 1.3], [2.35, 2.2]], tone: "purple", name: "free" }, { text: "flies off", at: [3.5, 1.7], name: "free" },
  ],
};

/** One layer of salt: like a chessboard, plus and minus by turns. */
const SALT: Sketch = {
  kind: "free", shows: "One layer of a salt crystal",
  alt: "One layer of a salt crystal: plus and minus ions alternate like the squares of a chessboard. From one plus ion thick lines lead to its four nearest neighbors, all minus, and dotted lines to the like ions across the corners, 1.4 times as far away.",
  parts: [
    ...[[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([x, y]): Part => ({ line: [[0, 0], [x, y]], dash: true, tone: "purple", name: "like" })),
    ...[[1, 0], [0, 1], [-1, 0], [0, -1]].map(([x, y]): Part => ({ line: [[0, 0], [x, y]], weight: "thick", tone: "orange", name: "near" })),
    ...[2, 1, 0, -1, -2].flatMap((y) => [-3, -2, -1, 0, 1, 2, 3].map((x): Part => ({ dot: [x, y], sign: (x + y) % 2 ? "−" : "+", size: 1.45, name: "ions" }))),
  ],
};

/** Water around an ion, `far` from its middle: `turn` is 0 when the oxygen looks inward, and 180 when the hydrogens do. */
const coat = (x: number, far: number, turn: number, name: string): Part[] => [[far, 0, 90], [-far, 0, -90], [0, far, 180], [0, -far, 0]].map(([a, b, t]) => ({ thing: "water", at: [x + a, b], size: 1.1, turn: t + turn, tone: "blue", name }));

/** Atoms side by side, touching, with their letters, and below them the name of the molecule, if they make one. */
const joined = (x: number, y: number, letters: string, title: string, name: string): Part[] => [
  ...[...letters].map((label, i): Part => ({ circle: [x + 0.9 * i, y], r: 0.45, fill: true, tone: label === "C" ? "ink" : "blue", label, side: "in", plain: true, name })),
  ...(title ? [{ text: title, at: [x + 0.45 * (letters.length - 1), y - 0.86], plain: true, name } satisfies Part] : []),
];

/** A liter of gas with four molecules in it, each a pair of atoms. */
const liter = (x: number, r: number, tone: Tone, name: string): Part[] => [
  { line: [[x, 0], [x + 2.4, 0], [x + 2.4, 2.5], [x, 2.5]], closed: true, name },
  ...[[0.55, 0.6, 20], [1.6, 0.9, 75], [0.75, 1.75, 140], [1.85, 1.95, 100]].flatMap(([a, b, turn]) => balls([[x + a + r * along(turn), b + r * up(turn)], [x + a - r * along(turn), b - r * up(turn)]], 2 * r, tone, name)),
];

/** Two atoms with the pull or the push between them, to scale: 10 piconewtons are 0.6 long, and 0.1 nanometers are 1. */
const twoAtoms = (y: number, distance: number, force: number, name: string): Part[] => {
  const x = distance * 10, long = Math.abs(force) * 0.06, r = 0.62;
  const arrows: Place[][] = force > 0 ? [[[-r, y], [-r - long, y]], [[x + r, y], [x + r + long, y]]] : [[[r, y], [r + long, y]], [[x - r, y], [x - r - long, y]]];
  return [...balls([[0, y], [x, y]], 2 * r, "blue", name), ...(force ? arrows.map((arrow): Part => ({ arrow, tone: "orange", name })) : []), { text: `${distance} nm`, at: [-4.1, y], name }];
};

/** An atom that meets a piston at 500 m/s and leaves it at `back`. The arrows of the atom are to scale. */
const bounce = (y: number, back: number, name: string, title: string, moves?: Place): Part[] => [
  ...balls([[-5.3, y + 0.27]], 0.44, "blue", name),
  { line: [[0, y - 0.62], [0, y + 0.62], [0.4, y + 0.62], [0.4, y - 0.62]], closed: true, fill: true, tone: "gold", name }, { line: [[0.4, y], [1.7, y]], weight: "thick", tone: "gold", name },
  { arrow: [[-5, y + 0.27], [0, y + 0.27]], label: "500", side: "above", tone: "blue", name }, { arrow: [[0, y - 0.27], [-back / 100, y - 0.27]], label: `${back}`, side: "below", tone: "orange", name: `${name}-back` },
  ...(moves ? [{ arrow: [[moves[0], y + 0.55], [moves[1], y + 0.55]], weight: "thin", name } satisfies Part] : []), { text: title, at: [1.3, y - 0.95], small: true, name },
];

export const LESSON: Lesson = {
  slug: "atoms", title: "Everything is made of atoms", question: "What is the world made of?", minutes: 79,
  description: "Learn how moving atoms explain heat, pressure, ice, evaporation, salt water and fire, how we know they exist, with live graphs and questions.",
  steps: [
    { kind: "read", title: "One idea explains a lot", body: [
      "Break a cookie in half. Break the half in half, and go on. The crumbs soon get too small for your fingers, but suppose you had ever finer tools. Could you go on forever? People argued about this for more than two thousand years. The answer is no. Around the 75th halving you would reach the smallest grains of sugar there are. Each is a little cluster of still smaller pieces. Break the cluster, and what you have is no longer sugar at all. (Only 75? Every halving doubles the number of pieces, and doubling grows very fast.)",
      "Think of a car. You can take off a wheel, and the wheel is a real thing, but it is not a small car. In the same way the pieces of a grain of sugar are real, but none of them is sugar.",
      "The smaller pieces are called atoms, and the big idea of this lesson fits in three short facts. All matter is built from them. They are never still. And two neighboring atoms act as if there were a spring between them: move them apart and it pulls, press them together and it pushes. If all of science were lost and you could save one idea for the people after you, this would be a strong choice. Watch how much of the world follows from it.",
    ] },
    { kind: "read", title: "How small is an atom?", body: [
      "Atoms are extremely small. One is about 0.0000001 millimeters across. That is a millimeter divided by ten million. So ten million atoms, side by side in a row, make one millimeter.",
      "If every atom swelled to the size of a grain of sand 1 millimeter wide, a sheet of paper would become 1 kilometer thick. For a sheet is a tenth of a millimeter thick, and that is about a million atoms from front to back. And a million millimeters are a kilometer.",
    ] },
    { kind: "read", title: "Into a drop of water", body: [
      "Take a drop of water 4 millimeters wide and magnify it a thousand times. Now it is 4 meters across, as wide as a room, and the water still looks smooth. If it came from a pond, you would meet small creatures swimming in it. Magnify all that a thousand times more. The drop is as wide as a town, 4 kilometers, and at last it looks grainy. It is packed with specks no bigger than fine sand, and every one of them is shaking.",
      "Each speck is a group of three atoms. The sketch shows one of them large: one oxygen with two hydrogens stuck to it, in the shape of a wide V. Oxygen and hydrogen are two kinds of atom. There are about ninety kinds in nature, and everything you can touch is made of those. A group of atoms joined together is called a molecule.",
      "This one drop holds more than a thousand billion billion of them. They jostle, turn and slide past each other all the time, and that is why water flows.",
    ], sketch: { after: 1, ...SPECKS } },
    { kind: "work", title: "Going deeper: count the molecules in a drop", body: [
      "How can anyone know that there are more than a thousand billion billion molecules in one drop? Nobody has counted them one by one. It is enough to know how much room one of them takes.",
      "In water each molecule has a space about 0.0000003 millimeters wide to itself. The drop is 4 millimeters wide.",
    ], sketch: {
      after: 2, kind: "free", shows: "A round drop, 4 millimeters wide, in a box that it just fits into. One row of molecules runs along an edge of the floor, and one layer covers the floor", view: { turn: 32, lift: 20 },
      points: { O: [0, 0, 0], A: [4, 0, 0], B: [4, 4, 0], C: [0, 4, 0], P: [0, 0, 4], Q: [4, 0, 4], R: [4, 4, 4], T: [0, 4, 4], M: [1, 0, 0], middle: [2, 2, 2] },
      parts: [
        { line: "O A B C", closed: true, fill: true, tone: "gold", weight: "thin", name: "layer" }, { circle: "middle", r: 2, fill: true, tone: "blue", name: "drop", label: "drop" },
        ...["O A B C O P Q R T P", "A Q", "B R", "C T"].map((line): Part => ({ line, weight: "thin", name: "box" })),
        { line: "O A", tone: "orange", weight: "thick", label: "4 mm", side: "below", name: "row" }, { line: "O M", tone: "purple", weight: "thick", label: "1 mm", side: "below", name: "mm" },
      ],
      alt: "A round drop, 4 millimeters wide, in a box that it just fits into. A piece of 1 millimeter is marked at an edge of the floor, then the whole edge of 4 millimeters. The floor is colored: it holds one layer of molecules.",
    }, lines: [
      { do: "1 mm holds 3.3 million in a row", why: "0.0000003 is three ten-millionths. If each were one ten-millionth wide, ten million would fit into a millimeter. They are three times as wide, so only a third as many fit.", point: ["mm"] },
      { do: "4 mm hold 4 × 3.3 ≈ 13 million in a row", why: "So many lie side by side from one edge of the drop to the other.", point: ["row"] },
      { do: "One layer: 13 million × 13 million", why: "Put the drop in a box that it just fits into, as in the sketch, and fill the whole box with water. On the golden floor of the box there are 13 million rows, with 13 million in each.", point: ["layer", "row"] },
      { do: "The box: 13 million × 13 million × 13 million", why: "The box is as high as it is wide, so 13 million layers lie on top of each other.", point: ["box"] },
      { do: "13 × 13 × 13 = 2,197", why: "Multiply the plain numbers first and the millions afterward. A million has 6 zeros. Three of them multiplied make 18 zeros, and that is a billion billion. So the box holds about 2,200 billion billion.", point: ["box"] },
      { do: "A little more than half: about 1,150 billion billion", why: "The drop is a ball, and a ball fills 52 percent of the box around it. The rest is in the corners.", point: ["drop"] },
    ], end: "So it is a thousand billion billion and a bit more. Share the drop with all the eight billion people on Earth, and everybody gets more than a hundred billion molecules." },
    { kind: "read", title: "The force between two atoms", body: [
      "The molecules in the drop never rest. Yet the drop does not fly apart. Something must hold the molecules close. And you cannot squash it into a smaller drop, so something must also keep them from getting too close. Let us look at that force, in the simplest case there is: two single atoms.",
      "A force is a push or a pull. It is measured in newtons, and a newton is about the weight of a small apple in your hand. Atoms push and pull far more weakly. So we count in piconewtons: a piconewton is a millionth of a millionth of a newton. And we give the distance, from the center of one atom to the center of the other, in nanometers. A nanometer is a millionth of a millimeter, about as long as ten small atoms in a row.",
      "Our two atoms are argon, a gas that makes up about one part in a hundred of the air. Its atoms do not join into molecules, so nothing else gets mixed up with the force we want to see.",
    ] },
    { kind: "read", title: "How to read a graph", body: [
      "The next step has a graph, the first of many. A graph is a table of numbers turned into a picture.",
      "Along the bottom runs the distance between the two atoms. Pick a distance there, go straight up or down until you meet the curve, and look across to the scale at the side. It tells you the force at that distance. The dotted line in the sketch goes this way.",
      "The line at zero is special. Where the curve is above it, the atoms push each other apart. Where the curve is below it, the number has a minus sign. That does not mean “less than no force”. It means that the force points the other way: the atoms pull together. The dotted line starts at 0.5 nanometers, and there the curve stands at about −6. So at that distance the two atoms pull on each other with 6 piconewtons.",
    ], sketch: {
      after: 2, kind: "curves", x: [0.32, 0.8], y: [-15, 34], names: ["", "force"], curves: [{ of: "116.8 (2 (0.34 / x)^13 - (0.34 / x)^7)", from: 0.352, tone: "blue" }], marks: [{ x: 0.5, name: "place", drop: ["", "−6"] }],
      also: [{ text: "push apart", at: [0.6, 20] }, { text: "pull together", at: [0.64, -9] }, { text: "0.5", at: [0.5, 3.4] }, { text: "distance", at: [0.725, 3.4] }],
      alt: "A graph. The distance runs to the right along a level line, and the force upward. The curve comes down steeply at the left, crosses the level line, sinks to its lowest place and then climbs slowly back toward the line. Above the line stand the words push apart, and below it pull together. A dotted line goes from 0.5 on the level line down to the curve, and from there across to the side, where it meets the number −6.",
    } },
    { kind: "try", title: "Cling and push", body: ["The graph shows the force between two argon atoms at different distances. Above zero the atoms push each other apart. Below zero they pull together. Slide the distance and find where the force is zero. Then look for the strongest pull, and go in as close as you can."], demo: { plot: "atomforce" },
      saw: "The force is zero at about 0.38 nanometers. A little farther out the atoms pull weakly, and far apart they ignore each other. A little closer and the push rises like a wall. Two atoms left alone settle at the distance in between." },
    { kind: "read", title: "Why they settle in between", body: [
      "Why just there, at 0.38? The sketch has the two atoms at three distances. The dotted line marks the place where the force is zero, and the arrows show the forces.",
      "In the top row the atoms are a little too far apart, at 0.45 nanometers. There the force is a pull, so it brings them closer. In the bottom row they are too close, at 0.36. There it is a push, so it drives them apart. From both sides the force sends them back to the place where it is zero. A marble in a bowl does the same: it rolls to and fro around the lowest point. And atoms are never still, so they too swing to and fro around their place.",
      "That is why we said “as if there were a spring between them”. Near the resting distance it is just like one. Farther away it is not. A spring pulls harder the more you stretch it. Here the pull is strongest at about 0.42 nanometers, not quite 12 piconewtons, and beyond that it fades. So an atom that moves away fast enough gets free for good. Remember that, for we will need it when water dries up.",
      "The push on the near side does not fade. From 0.36 to 0.35 nanometers it doubles, and it keeps growing. That is the wall, and it is the reason why you cannot squash a drop.",
    ], sketch: {
      after: 1, kind: "free", shows: "Two atoms at three distances",
      alt: "Two atoms at three distances. Too far apart, at 0.45 nanometers, two arrows point inward: they pull. At 0.38 nanometers there is no arrow. Too close, at 0.36 nanometers, two longer arrows point outward: they push.",
      parts: [{ line: [[3.8, 2.6], [3.8, -2.7]], dash: true, tone: "quiet", name: "rest" }, ...twoAtoms(1.8, 0.45, -10.3, "far"), ...twoAtoms(0, 0.38, 0, "still"), ...twoAtoms(-1.8, 0.36, 32.8, "close")],
    } },
    { kind: "ask", question: "A steel spoon is hard to stretch and also hard to squash. What does that say about its atoms?", answer: 2, options: [
      { text: "They are glued to each other and cannot move at all", why: "They do move: every atom in the spoon is shaking right now. They keep their places because of forces, not glue." },
      { text: "They touch like solid marbles, with nothing between them", why: "Marbles would explain why it is hard to squash, but a pile of marbles comes apart easily. Something must also pull." },
      { text: "They sit where pull and push balance, and resist being moved either way", why: "Right. Stretch the spoon and the pull brings the atoms back. Squash it and the push does." },
    ] },
    { kind: "read", title: "Far apart and free", body: [
      "Now let us go from two atoms to a crowd. In a gas the atoms are far apart, about ten times their own size in ordinary air. At such a distance the pull in our graph has faded to almost nothing. So they fly freely between bumps: each one goes straight on, as if it were alone, until it runs into another one or into a wall.",
      "Ten times as far in each of the three directions: the box in the sketch is the room that one atom, the orange ball, has to itself. Each side is as long as ten atoms in a row. (The gray balls only measure that.) So every atom has 10 × 10 × 10 = 1,000 times as much room as it fills. That is why you can squeeze air into a tire, and cannot squeeze water.",
    ], sketch: {
      after: 1, kind: "free", shows: "A large box, 10 atoms long, 10 deep and 10 high, with one small atom in it", view: { turn: 28, lift: 18 },
      points: { A: [0, 0, 0], B: [10, 0, 0], C: [10, 10, 0], D: [0, 10, 0], E: [0, 0, 10], F: [10, 0, 10], G: [10, 10, 10], H: [0, 10, 10] },
      parts: [
        ...["A B C D A E F G H E", "B F", "C G", "D H"].map((line): Part => ({ line, weight: "thin", name: "room" })), { line: "A B", label: "10", side: "below", name: "room" }, { line: "B C", label: "10", side: "below", name: "room" }, { text: "10", at: [11.3, 10, 5], name: "room" },
        ...Array.from({ length: 10 }, (_, i): Part => ({ thing: "ball", at: [10, 10, i + 0.5], size: 0.93, tone: "quiet", name: "ruler" })), { thing: "ball", at: [5, 5, 5], size: 1, tone: "orange", name: "atom" },
      ],
      alt: "A large box, 10 atoms long, 10 deep and 10 high. In the middle of it is one small orange atom. Ten gray ones are stacked along one edge, from the floor to the ceiling, to measure it.",
    } },
    { kind: "try", title: "Turn up the heat", body: ["Each dot is an atom of gas in a box. Move the temperature slider and watch what changes. Then let the number of hits settle, double the number of atoms, and compare."], demo: { widget: "atoms" },
      saw: "Hotter means faster. What we call heat is the jiggling of atoms, and temperature measures how vigorous it is. Faster atoms also hit the walls harder and more often. That steady drumming of hits is what pressure is. And twice as many atoms give twice as many hits." },
    { kind: "read", title: "Heat and temperature", body: [
      "Heat and temperature are not the same. The heat in a thing is all of its jiggling taken together. The temperature says how vigorous the jiggling is for each atom, on average. A cup of hot tea has a higher temperature than a bathtub full of lukewarm water. But there is far more heat in the tub, because so many more molecules take part.",
      "How does heat get from one thing to another? Touch a hot stove. The iron atoms shake hard and knock against the molecules of your skin, and those begin to shake harder too. Nothing flows across except motion.",
    ] },
    { kind: "read", title: "Pressure is drumming", body: [
      "Picture rain on a tin roof. Each drop gives a tiny knock, but millions of them make a steady push. Air does this to every surface: its molecules arrive at about 500 meters a second, twice as fast as a passenger jet.",
      "A big wall catches more of these knocks than a small one. To compare them fairly we ask how hard the push is on one square meter. That is the pressure, the push on each square meter: pressure = force ÷ area.",
      "For ordinary air it is about 100,000 newtons on every square meter, the weight of ten small cars. (A small apple has 100 grams and weighs about 1 newton. So 1 kilogram weighs about 10 newtons, a car of 1,000 kilograms weighs 10,000, and ten cars weigh 100,000.)",
      "You can also turn it around. If you know the push on one square meter, then two square meters get twice as much, and half a square meter gets half: force = pressure × area.",
    ] },
    { kind: "number", question: "The palm of a hand is about 0.01 square meters. Air pushes with 100,000 newtons on each square meter. How hard does the air push on one palm, in newtons?", answer: 1000, unit: "N", hint: "Pressure = force ÷ area, so force = pressure × area.", why: "100,000 × 0.01 = 1,000 N, about the weight of a 100 kg person. You do not notice, because the air pushes just as hard on the back of your hand, and the flesh in between pushes back." },
    { kind: "read", title: "Twice as many, twice the push", body: [
      "Now reason. Put twice as many molecules in the same box, at the same temperature, and there are twice as many hits. Each hit is as strong as before. So the pressure doubles.",
      "In a thin gas, pressure is proportional to density, which means how much gas is packed into each bit of space. “Proportional” means that the two keep in step: twice the density, twice the pressure, and half the density, half the pressure.",
      "(In a very crowded gas the rule slips a little, because the molecules take up room themselves and pull on each other. The first leaves them less free space, so they hit the walls more often. The second holds them back a little, so they hit more softly.)",
    ] },
    { kind: "work", title: "Where cold ends", body: [
      "Warm the gas instead and the pressure rises too, for two reasons. Faster molecules hit the walls more often, and each hit is harder.",
      "How much does it rise? Seal some air in a stiff bottle at 0 °C and call its pressure 100. Then warm it and cool it, and watch the gauge. Everything it shows becomes a dot in the sketch.",
    ], sketch: {
      after: 2, kind: "curves", x: [-300, 120], y: [0, 150], names: ["", "pressure"], ticks: { x: [[-100, "−100 °C"], [0, "0 °C"], [100, "100 °C"]] },
      curves: [
        { of: "100 + 0.366 x", from: 0, to: 100, name: "warm" }, { of: "100 + 0.366 x", from: -100, to: 0, tone: "orange", name: "cold" }, { of: "100 + 0.366 x", from: -273, to: -100, tone: "orange", dash: true, name: "end" },
        { of: "60 + 0.2196 x", from: -273, to: 100, tone: "blue", name: "others" }, { of: "132 + 0.4831 x", from: -273, to: 20, tone: "blue", name: "others" },
      ],
      marks: [{ x: 0, label: "100", name: "start" }, { x: 100, label: "136.6", name: "warm" }, { x: -100, on: 1, name: "cold" }, { x: -273, on: 2, name: "end" }], also: [{ text: "63.4", at: [-65, 59.5], small: true, name: "cold" }, { text: "−273 °C", at: [-268, -13], small: true, name: "end" }],
      alt: "A graph of the pressure against the temperature. Three dots lie on one straight line: 63.4 at 100 degrees below zero, 100 at zero, and 136.6 at 100 degrees Celsius. Drawn on to the left as a dotted line, it comes down to nothing at minus 273 degrees. Two blue lines, one steeper and one flatter, come down to nothing at the same place.",
    }, lines: [
      { do: "At 100 °C the pressure is 136.6", why: "That is what the gauge shows when the bottle hangs in boiling water. The pressure has gained 36.6.", point: ["start", "+warm"] },
      { do: "36.6 ÷ 100 = 0.366 for each degree", why: "Halfway, at 50 °C, the gauge shows half the gain. So every degree adds the same amount, and the graph of the pressure is a straight line.", point: ["start", "warm"] },
      { do: "At −100 °C the pressure is 100 − 36.6 = 63.4", why: "The line goes on downward in the same way. Every degree colder takes 0.366 away.", ask: "What will the gauge show at 100 degrees below zero?", point: ["+cold"] },
      { do: "100 ÷ 0.366 = 273 degrees", why: "How far can this go? Each degree takes 0.366 away, and there are only 100 to take. So 273 degrees below zero the line has come down to nothing.", point: ["+end"] },
      { do: "Every thin gas points at −273 °C", why: "Take air, helium or hydrogen, much of it or little. All their lines, such as the two blue ones, come down to nothing at the same place. Real gases turn liquid before they get there, but the lines leave no doubt about where they are heading.", point: ["+others", "end"] },
    ], end: "Pressure is drumming, and where the line ends the drumming has died away. So at −273 °C the jiggling is as small as it can be. That point is called absolute zero. Nothing can be colder." },
    { kind: "read", title: "Count from where cold ends", body: [
      "The pattern is simplest if we count temperature from the point where the jiggling is as small as it can be. Degrees counted from there are called kelvins (K). A kelvin is just as big a step as a degree Celsius. Only the counting starts lower down. So we add 273, and a room at 27 °C is at 27 + 273 = 300 K.",
      "What have we won? The straight line of the pressure now starts at zero: no kelvins, no pressure. On a line that starts at zero, twice as far along is twice as high. So we get a rule that is easy to remember. Double the temperature in kelvins, in a sealed box, and the pressure doubles.",
    ] },
    { kind: "read", title: "Going deeper: twice as fast is four times as hot", body: [
      "Does the rule fit the picture of flying molecules? Suppose all of them flew twice as fast. Then there would be twice as many hits. And each hit would be twice as hard. Twice as many, each twice as hard, makes 2 × 2 = 4 times the pressure.",
      "But four times the pressure means four times the kelvins. So kelvins do not go in step with the speed. They go with the speed times itself: twice the speed, four times the temperature; three times the speed, nine times the temperature.",
      "In the box of atoms you may have noticed something odd. From −70 °C to 130 °C the kelvins double, from about 200 to about 400. The pressure on the walls doubles too. But the number of hits goes up only 1.4 times. The counter counts hits and does not say how hard they are. They are 1.4 times as hard as well, and 1.4 × 1.4 is about 2.",
    ] },
    { kind: "read", title: "The gas rule on one line", body: [
      "We have found two facts. Twice as many molecules, twice the pressure. Twice the kelvins, twice the pressure. Both facts fit on one line: p = a fixed number × n × T. In words, the pressure p grows in step with n, the number of molecules in each cubic meter, and with T, the temperature in kelvins.",
      "The fixed number has been measured, and it is the same for every thin gas. (Why that is so, you will see in the lesson on gases.) We will hardly need it, because we mostly compare a gas with itself, before and after.",
      "Try it. Put twice as many molecules into a bottle, and also double the kelvins. Each gives a factor of 2, so the pressure is 2 × 2 = 4 times as high.",
    ] },
    { kind: "ask", question: "You leave a sealed bottle of air in the sun. Why does the pressure inside go up?", answer: 1, options: [
      { text: "Heat creates more atoms", why: "The number of atoms stays the same. The bottle is sealed." },
      { text: "The atoms move faster and hit the walls harder", why: "Right. Same atoms, same space, but more frequent and stronger hits." },
      { text: "The atoms swell up and press on each other", why: "Atoms do not grow when heated. Their motion changes, not their size." },
    ] },
    { kind: "work", title: "Work one through: a tank in a fire", body: [
      "A steel tank holds gas at 20 °C and a pressure of 200 kPa. (A kilopascal, kPa, is 1,000 newtons on each square meter, so ordinary air is at 100 kPa.) A fire heats the tank to 313 °C. What is the pressure now?",
      "Our rule is p = a fixed number × n × T. We do not know how many molecules are in the tank. Watch what becomes of that.",
    ], lines: [
      { do: "20 + 273 = 293 K, and 313 + 273 = 586 K", why: "First turn both temperatures into kelvins, by adding 273. We need a scale on which zero means “as little jiggling as possible”." },
      { do: "586 ÷ 293 = 2", why: "Now compare. The temperature has doubled.", ask: "By what factor did the temperature grow?" },
      { do: "n is the same as before", why: "The tank is stiff and nothing gets out. So there are as many molecules as before, in the same space." },
      { do: "The pressure doubles too", why: "The fixed number has not changed, and n has not changed. The pressure must then grow in step with T alone. That is why we never needed to know n." },
      { do: "2 × 200 = 400 kPa", why: "Twice the pressure it had before the fire." },
    ], end: "It goes like this every time: kelvins first, then ask what grew, and by what factor." },
    { kind: "read", title: "Where Celsius leads you astray", body: [
      "Why not compare the Celsius numbers? 313 is almost 16 times 20. But by that rule a gas at 0 °C would have no pressure at all, and on the first frosty morning every car tire would be flat. (In truth it loses about 7 percent, for it cools from 293 K to 273 K.) Zero Celsius is only the point where water freezes. The atoms of a gas know nothing about it.",
      "Look at the two columns in the sketch. Above the dotted line, where Celsius begins to count, one sticks out by 20 and the other by 313. But measured from the floor one is 293 high and the other 586, just twice as high.",
      "It is as if you measured people from the top of a table. If one head is 20 centimeters above it and another 40, the second person is not twice as tall. You have to measure from the floor, and for temperature the floor is at −273 °C.",
    ], sketch: {
      after: 1, kind: "free", shows: "Two columns that stand on a floor at minus 273 degrees Celsius",
      parts: [
        { ground: [[-1.9, 0], [6.2, 0]] }, ...[{ x: 0, high: 2.93 }, { x: 3.4, high: 5.86 }].flatMap(({ x, high }): Part[] => [
          { line: [[x, 0], [x, 2.73], [x + 1, 2.73], [x + 1, 0]], closed: true, fill: true, tone: "blue", weight: "thin", name: "kelvins" }, { line: [[x, 2.73], [x, high], [x + 1, high], [x + 1, 2.73]], closed: true, fill: true, tone: "orange", weight: "thin", name: "celsius" },
          { span: [[x, 0], [x, high]], away: 14, label: `${Math.round(high * 100)} K`, name: "kelvins" }, { line: [[x + 1.12, 2.73], [x + 1.12, high]], tone: "orange", weight: "thick", name: "celsius" }, { text: `${Math.round(high * 100) - 273} °C`, at: [x + 1.95, Math.max(3.05, (2.73 + high) / 2)], tone: "orange", name: "celsius" },
        ]),
        { line: [[-1.9, 2.73], [6.2, 2.73]], dash: true, tone: "ink", name: "zero" }, { text: "0 °C", at: [-1.35, 3.05] }, { text: "−273 °C", at: [2.1, -0.62] },
      ],
      alt: "Two columns on a floor at minus 273 degrees Celsius. The left one is 293 kelvins high, the right one 586, twice as high. A dotted line at 0 degrees Celsius cuts them. Above it only 20 is left of the first, and 313 of the second.",
    } },
    { kind: "number", question: "Back to the bottle in the sun. It was sealed at 27 °C with a pressure of 100 kPa. The sun warms it to 57 °C. What is the pressure now?", answer: 110, unit: "kPa", hint: "Add 273 to each temperature to get kelvins. By what factor did the temperature grow? The pressure grows by the same factor.", why: "27 °C is 300 K and 57 °C is 330 K. 330 ÷ 300 = 1.1, so the pressure is 1.1 × 100 = 110 kPa. If you got about 211, you compared 57 with 27. Celsius numbers do not start where the jiggling does." },
    { kind: "work", title: "A ball and a moving wall", body: [
      "Pump up a bicycle tire and the pump gets hot. Why? Think of a ball thrown at a wall that is moving toward you: it comes back faster than it left. Gas atoms bounce off the advancing piston in the same way. (The piston is the disk inside the pump that pushes on the air.)",
      "How much faster? Let an atom fly at 500 m/s straight at a piston that comes in at 10 m/s. In the sketch the blue arrows are its way there, and the orange ones its way back.",
    ], sketch: {
      after: 2, kind: "free", shows: "An atom that bounces off a piston, in three cases", rough: "The arrows of the atom are to scale. Those of the piston are far too long.",
      parts: [...bounce(4.4, 500, "still", "at rest"), ...bounce(2.2, 520, "in", "comes in", [1.75, 0.75]), ...bounce(0, 480, "out", "goes out", [0.75, 1.75])],
      alt: "An atom flies to the right at 500 against a piston and comes back. From a piston at rest it comes back at 500. From a piston that comes toward it, it comes back at 520. From a piston that moves away, it comes back at 480.",
    }, lines: [
      { do: "Piston at rest: arrives at 500, leaves at 500", why: "First the easy case. A good rubber ball comes back from a solid wall as fast as it came. So does an atom, on average, if the wall is as warm as the gas.", point: ["still", "still-back"] },
      { do: "Seen from the piston: 500 + 10 = 510 m/s", why: "Now let the piston move, and sit on it like a fly. The atom comes at you with its own 500, and you go to meet it with 10. So the gap closes by 510 meters each second.", ask: "You ride on the piston. How fast does the atom come at you?", point: ["+in"] },
      { do: "It leaves the piston at 510 m/s, too", why: "To you on the piston, the piston is at rest. So the first line holds for you: what comes in at 510 goes out at 510.", point: ["in"] },
      { do: "Seen from the ground: 510 + 10 = 520 m/s", why: "Step off and stand beside the pump. The atom flies ahead of the piston at 510, and the piston itself moves the same way at 10. So the atom arrived at 500 m/s and leaves at 520 m/s.", point: ["in", "+in-back"] },
      { do: "20 m/s more with each bounce", why: "That is not much. But while the piston comes in, the atoms hit it again and again, and pass their speed on to the others. All of them get faster, and faster means hotter.", point: ["in-back"] },
      { do: "Piston moving out: 500 − 10 − 10 = 480 m/s", why: "Seen from the piston, the atom comes in at only 490, because the piston runs away from it. It leaves at 490, too. But the piston itself moves the other way now, and that takes off 10 more. The atom comes back slower than it went, and the gas gets colder.", ask: "And if the piston moves away from the atom at 10 m/s?", point: ["+out", "+out-back"] },
    ], end: "Squeezing a gas heats it. Letting it push something outward cools it. No fire and no ice is needed." },
    { kind: "try", title: "Squeeze a gas quickly", body: [
      "We have just found that squeezing makes a gas hotter. What happens then depends on time. So the graph has two curves: a slow squeeze, where the extra heat has time to leak away, and a quick one, where it stays in the gas.",
      "Along the bottom is the space that is left for the gas: 0.5 means half of what it had. Upward is the pressure, compared with the start. The gas starts at 20 °C. Read off both curves at 0.5, and then at 0.1.",
    ], demo: { plot: "squeeze" },
      saw: "Half the space gives twice the pressure if you go slowly, and more than that if you go quickly, because the gas is also hotter. Squeezed to a tenth, air reaches over 400 °C. A diesel engine lights its fuel this way, with no spark. Run it in reverse and a gas that pushes a piston out gets colder, because atoms bounce slower off a wall that is moving away." },
    { kind: "work", title: "Going deeper: does the graph fit the gas rule?", body: [
      "At half the space the graph shows 2 times the pressure for the slow squeeze, and 2.6 times for the quick one, with the gas at 114 °C. Is that a new rule? Or does it follow from p = a fixed number × n × T?",
    ], lines: [
      { do: "Half the space: n doubles", why: "The same molecules are in half the room. So there are twice as many in each cubic meter. That is true for both squeezes." },
      { do: "Slow: 2 times the pressure", why: "The extra heat leaked out through the walls, so T is as before. Only the factor 2 from n is left." },
      { do: "Quick: from 293 K to 387 K", why: "Here the heat stayed inside. Kelvins first, as always: 20 + 273 = 293, and 114 + 273 = 387." },
      { do: "387 ÷ 293 = 1.32", why: "That is the factor from T.", ask: "By what factor did the temperature grow?" },
      { do: "2 × 1.32 = 2.64 times the pressure", why: "The gas is more crowded and also hotter, and both count. The graph says 2.6." },
    ], end: "So there is only one rule, and the quick squeeze obeys it too. How hot a gas gets in a quick squeeze is worked out in the lesson on gases." },
    { kind: "read", title: "Solid, liquid, gas", body: [
      "Two things are at work between molecules. The pull holds them together, and the jiggling shakes them apart. Which one wins depends on the temperature.",
      "In ice, water molecules hold each other in a fixed pattern and only shake in place. A solid with such a repeating pattern is called a crystal. Warm it and they shake loose: they stay close but slide past each other. That is liquid water. Warm it more and they fly apart as steam, which spreads through any room you give it. The molecules are the same in all three. Only their arrangement and motion change.",
      "Why is a solid stiff, while a liquid is not? In a crystal the order runs from one end to the other. Each molecule is held in place by its neighbors, and they by theirs, so push one side and the whole block moves. In a liquid each molecule keeps order only with its nearest neighbors, and not for long. That is why it pours.",
    ] },
    { kind: "read", title: "Ice has empty rooms", body: [
      "In ice, each molecule holds four neighbors, and the pattern builds six-sided rings. That is why snowflakes have six arms. (A flake begins as a tiny plate with six corners. They stick out into the damp air and catch new molecules first, so each grows into an arm.)",
      "The rings have empty space in the middle. Look into the orange one. (The sketch shows one flat layer. So you see only three of the four neighbors, and the fourth sits above or below.) When ice melts, the pattern falls in and molecules fill the gaps, so water takes up less room than ice. Both boxes hold 24 molecules, and the water does not reach up to the dotted line.",
      "Most materials do the opposite and shrink when they freeze. In the solid their atoms are packed closely, like oranges stacked at the market. When they shake loose, the neat stack becomes an untidy heap, and that takes more room.",
    ], sketch: { after: 1, ...RINGS } },
    { kind: "read", title: "The jiggle that stays", body: [
      "What happens at absolute zero? You might think that all motion ends there. But the atoms do not stop. They keep a smallest possible jiggle that cannot be taken away.",
      "For helium even that is enough to matter: its atoms pull on each other so weakly that it stays liquid however cold you make it, unless you also squeeze it to about 25 times normal air pressure. In a solid every atom has to keep its place, and the last jiggle carries helium atoms out of theirs. Squeeze them, and each is walled in by the others. Then the helium freezes.",
      "Why a last bit of motion must remain is a story for quantum mechanics. The next lesson begins it.",
    ] },
    { kind: "ask", question: "A full glass bottle of water is left in the freezer and cracks. Why?", answer: 0, options: [
      { text: "The molecules lock into an open pattern that needs more room", why: "Right. Water grows by about 9% when it freezes. The same gaps are why ice floats." },
      { text: "The molecules get bigger as they cool", why: "Each molecule keeps its size. It is the spaces between them that changed." },
      { text: "Air gets in and pushes outward", why: "No air is needed. The ice itself takes up more space than the water did." },
    ] },
    { kind: "read", title: "Traffic at the water's surface", body: [
      "Look closely at the surface of a glass of water. Molecules below are pulled from every side, like the lower golden one in the sketch. One at the surface is held only from below and beside. The molecules do not all have the same speed, so now and then one near the surface gets an extra hard knock and flies off into the air. That is evaporation.",
      "Meanwhile water molecules already in the air come back, hit the surface and stick. So there is traffic both ways. In an open glass in a dry room more leave than return, and the water slowly disappears.",
      "With a lid on, the air above fills up until as many return as leave. Why does it stop just there? The more molecules there are in the air, the more of them hit the surface each second and return. So the flow back grows, until it is as large as the flow out. From then on the number in the air stays the same, and so does the water.",
    ], sketch: { after: 1, ...SURFACE } },
    { kind: "work", title: "Why the water gets colder", body: [
      "The molecules that leave are the fast ones. What does that do to the others? Take ten molecules and give each a number for the energy of its jiggling: 1, 2, 3, 4, 5, 6, 7, 8, 9 and 10.",
    ], lines: [
      { do: "All together: 55", why: "Add them up: 1 + 2 + 3 and so on, up to 10." },
      { do: "55 ÷ 10 = 5.5 on average", why: "The average is what counts for the temperature." },
      { do: "Now the fastest one leaves: 55 − 10 = 45", why: "Only the one with 10 had enough to break free. Nine are left, and they have 45 together.", ask: "The one with 10 flies off. Will the average of the others go up, go down, or stay?" },
      { do: "45 ÷ 9 = 5 on average", why: "Not one of the nine got slower, and still the average fell. Those that stay are slower on average, so the water left behind is colder." },
      { do: "The one that left is slow now, too", why: "Does it not make the air hot? No. While it tears itself away, all of the others pull it back, and that uses up most of its energy. So the vapor is no hotter than the water." },
    ], end: "This is how sweat cools you. The fastest molecules go, and they take their energy along." },
    { kind: "read", title: "The way back gives heat", body: [
      "Water in the form of a gas is called water vapor. When it turns back into liquid it gives out heat.",
      "A molecule that comes close to the water is pulled in by all the others, and it gets faster and faster, like a stone that falls. Then it hits, and shares its speed with the molecules around it. So the water gets warmer.",
      "That is part of why steam burns so badly. A gram of steam on your skin first turns into a gram of hot water. This alone gives out about eight times as much heat as the hot water does afterward, while it cools down to the warmth of your skin.",
    ] },
    { kind: "read", title: "A bar that only few can clear", body: [
      "Only molecules with enough energy can break free, and those are rare. How rare? Here we need a unit. The electronvolt (eV) is a unit of energy small enough for single molecules. At room temperature the energy of a molecule's motion is about 0.04 eV on average. For water it takes about 0.45 eV to escape, more than ten times as much. Only a molecule that has had one lucky knock after another gets there.",
      "With a bar so high, a little warmth makes a big difference. Think of the men of a country, 175 centimeters tall on average. Only about 1 in 5,600 is over 2 meters. Now let everybody grow by just 2 percent. In the street you would hardly notice. But about seven times as many are over 2 meters now, because so far from the average the crowd thins out very fast. The sketch shows only this thin end. Behind the dotted line there is far more room under the gold curve than under the blue one, which is the crowd as it was.",
      "With water it is the same. From 20 to 30 °C the temperature in kelvins grows by only 3 percent, from 293 to 303. But the number of molecules with 0.45 eV nearly doubles.",
    ], sketch: {
      after: 2, kind: "curves", x: [197, 209], y: [0, 40], names: ["", "men"], curves: [{ of: "1000 exp(-((x - 178.5) / 7.14)^2 / 2)", tone: "gold", name: "taller" }, { of: "1000 exp(-((x - 175) / 7)^2 / 2)", tone: "blue", name: "now" }],
      area: { from: 200, to: 209 }, ticks: { x: [[200, "200"]] },
      also: [
        { line: [[200, 0], [200, 1.7], [201, 1.01], [202, 0.59], [203, 0.34], [204, 0.19], [205, 0.1], [207, 0.03], [209, 0]], closed: true, fill: true, weight: "none", tone: "blue", name: "now" },
        { line: [[200, 0], [200, 35]], dash: true, name: "bar" }, { text: "2 meters", at: [201.6, 32] }, { text: "2 percent taller", at: [203.9, 11], tone: "gold", name: "taller" }, { text: "height in cm", at: [206, -3.6], small: true },
      ],
      alt: "The right end of two crowds, from 197 to 209 centimeters. The blue curve is the crowd as it was. The gold curve is the same crowd, 2 percent taller. A dotted line stands at 2 meters. To the right of it the space under the gold curve is about seven times as large as the space under the blue one.",
    } },
    { kind: "try", title: "Who can escape?", body: [
      "The graph shows how quickly the share of molecules with enough energy grows with temperature. It is compared with the share at 100 °C. So the curve reaches 1 there, and a height of 0.5 means half as many as at 100 °C.",
      "The slider is the height of the bar, the energy needed to escape. Set it to 0.45 eV first, for water, then try others.",
    ], demo: { plot: "arrhenius" },
      saw: "At 20 °C only a few percent as many can escape as at 100 °C. A modest rise in temperature makes a big difference, because the escapers all come from the fast end of the crowd. Raise the energy needed and the curve gets steeper still." },
    { kind: "ask", question: "A jar half full of water is tightly closed. For months the water level does not move. What are the molecules doing?", answer: 1, options: [
      { text: "None leave the water, because the lid stops them", why: "The lid is far above the surface. A molecule about to leave knows nothing of it." },
      { text: "Huge numbers leave and return, at equal rates", why: "Right. This is called equilibrium: nothing seems to happen, but only because two busy flows cancel." },
      { text: "They stopped once the air was full", why: "They never stop. The jiggling depends on temperature, and the jar is as warm as before." },
    ] },
    { kind: "ask", question: "You climb out of a pool on a warm but windy day and shiver. Why does the wind make it so much worse?", answer: 2, options: [
      { text: "Wind is colder than still air", why: "It is the same air, only moving. A thermometer reads the same in the wind as out of it. A dry person hardly shivers there." },
      { text: "It presses the cold water into your skin", why: "The push of a breeze is tiny, and pressing does not make water colder." },
      { text: "It carries off the molecules that have escaped, so they cannot come back", why: "Right. The water on your skin loses its fastest molecules and keeps the slow ones. In still air many would return and bring their energy back. Blowing on hot soup works the same way." },
    ] },
    { kind: "ask", question: "Damp air over warm ground rises. Higher up the pressure is lower, so the rising air swells and pushes the air around it outward. After a while a cloud of tiny water drops appears in it. Why?", answer: 1, options: [
      { text: "Up there it is close to the cold of space", why: "Many clouds hang only a kilometer or two up, which is hardly closer to space than you are. Look at what the rising air itself is doing: it pushes." },
      { text: "Air that pushes outward cools, so more water molecules stick together than break loose", why: "Right. It is the quick squeeze run in reverse, like a gas pushing out a piston. Slower water molecules stick when they meet, mostly on a speck of dust, and a drop grows." },
      { text: "The low pressure squeezes the water out of the air", why: "Low pressure means less squeezing, not more. With more room the water molecules are farther apart. Something else must make them stick when they meet." },
    ] },
    { kind: "read", title: "Air in water, fizz in soda", body: [
      "Air also dissolves: a few oxygen and nitrogen molecules get in among the water molecules and wander there. (Those two gases make up nearly all of the air.) Fish breathe that oxygen. Here, too, there is traffic both ways across the surface.",
      "The bubbles on the wall of a glass left standing overnight are air coming back out. The water was cold when it came from the tap. In the warm room its air molecules jiggle harder, and more of them break out than get in.",
      "Soda is the same traffic in a hurry. Carbon dioxide was pushed into it under high pressure: many hits on the surface each second, so many molecules went in. Open the bottle and that pressure is gone. The molecules in the soda leave as fast as before, but hardly any come to replace them. So far more leaves than returns, and it fizzes.",
    ] },
    { kind: "read", title: "Salt in water", body: [
      "A grain of salt is a crystal of two kinds of atoms, sodium and chlorine, alternating like the squares of a chessboard but in three directions. What holds them is electric charge. It comes in two kinds, positive and negative. Unlike kinds attract, like kinds push apart.",
      "Where does the charge come from? Every atom has both kinds inside: a positive core, and around it electrons, light particles with negative charge. As a rule the two balance, and from outside you notice nothing of them. In salt they do not. Each sodium has given away an electron. It has lost some of its negative charge, so it is left positive. Each chlorine has taken one in and is negative.",
      "(Why this way around? A sodium atom holds one of its electrons only loosely, and a chlorine atom has room for just one more.) An atom that is charged like this is called an ion, and a chlorine ion is called chloride.",
    ] },
    { kind: "read", title: "Nobody's partner", body: [
      "You cannot point at one molecule of salt. Each ion has six neighbors of the other kind, one on each side, and belongs to none of them more than to the rest. The sketch shows one layer. Orange lines lead from the ion in the middle to four of its neighbors, and the other two sit in front of the page and behind it. The whole grain hangs together.",
      "But like kinds push apart. Why does the grain not burst? On the chessboard the nearest neighbors are all of the other kind, and the like ones sit farther away, across the corners, where the dotted lines lead. Charges act more strongly the closer they are, so the pull wins.",
    ], sketch: { after: 1, ...SALT } },
    { kind: "read", title: "How water takes salt apart", body: [
      "Now drop the grain in water. In a water molecule the oxygen draws the electrons over a little. So the oxygen side of a water molecule is slightly negative and the hydrogen side slightly positive.",
      "That gives water a grip on both kinds of ion. Water molecules crowd around, the oxygen side (blue in the sketch) toward the sodium ions, the hydrogen side (white) toward the chloride ions, and pull them loose one at a time. The salt dissolves.",
      "How can they win against the pull of the crystal? Many of them pull at once, and they begin at the corners and edges, where an ion has fewer neighbors to hold it. Once it is loose, it wears a coat of water molecules, which keeps the other ions at a distance.",
    ], sketch: {
      after: 1, kind: "free", shows: "Two ions with water molecules around them",
      parts: [{ dot: [-2.5, 0], sign: "+", size: 1.6, name: "sodium" }, ...coat(-2.5, 1.35, 0, "sodium"), { dot: [2.5, 0], sign: "−", size: 2.6, name: "chloride" }, ...coat(2.5, 1.65, 180, "chloride"), { text: "sodium", at: [-2.5, 2.6], name: "sodium" }, { text: "chloride", at: [2.5, 2.6], name: "chloride" }],
      alt: "Two ions with water molecules around them. Around the plus ion, sodium, all molecules turn their oxygen inward. Around the minus ion, chloride, they turn their two hydrogens inward.",
    } },
    { kind: "work", title: "When the water is full", body: [
      "This is two-way traffic again. Ions leave the crystal, and drifting ions bump into it and stick. Let us take easy numbers. Say that 100 ions leave the crystal every second, and that each second one in ten of those in the water comes back and sticks.",
    ], lines: [
      { do: "At the start: 100 leave, 0 return", why: "There are no ions in the water yet, so none can come back." },
      { do: "200 in the water: 100 leave, 20 return", why: "One in ten of 200 is 20. The more ions are in the water, the more return. Salt still dissolves, but the water gains only 80 ions a second now.", ask: "After a while 200 ions drift in the water. How many come back each second?" },
      { do: "1,000 in the water: 100 leave, 100 return", why: "One in ten of 1,000 is 100. When the two flows are equal the water is full, or saturated, and extra salt just lies at the bottom. In 100 grams of real water that happens at about 36 grams of salt.", ask: "How many ions must be in the water before it stops getting saltier?" },
      { do: "Half the water gone: 100 leave, 200 return", why: "If water evaporates, more stick than leave and crystals grow. The same ions are now crowded into half the space, so they meet the crystal twice as often. That is how we get sea salt." },
    ], end: "Nothing gives an order to stop. The flow back grows until it has caught up with the flow out, just as with the water under its lid." },
    { kind: "read", title: "Does hot water hold more?", body: [
      "Here the simple picture cannot decide, because warming speeds up both flows. The ions in the crystal break loose more often, but the ones in the water also come back more often. It depends on which flow gains more.",
      "Sugar dissolves far better in hot water: 100 grams of water hold 200 grams of it at 20 °C and nearly 500 at 100 °C. Table salt dissolves only a little better, 36 grams at 20 °C and 39 at 100 °C, and a few salts even worse.",
    ] },
    { kind: "read", title: "Going deeper: which flow gains more?", body: [
      "The graph of the molecules that can escape tells you what to look for. The higher the bar, the more a flow gains from warmth.",
      "Both flows have a bar of their own. To leave the crystal, a molecule must tear itself away from its neighbors there. To go back, it must first shed the coat of water molecules that hold on to it. Sugar needs more energy to leave than to go back. So warmth helps the flow out more than the flow back, and hot water holds much more sugar.",
      "For table salt the two bars are almost equally high, and so warmth changes little. And there are salts on which water pulls so hard that going back is the harder way. Of these, hot water holds less.",
    ] },
    { kind: "ask", question: "You chip a corner off a salt crystal and leave it for weeks in a closed jar of saturated salt water. Its weight stays the same, but the chipped corner slowly fills in. How can that be?", answer: 0, options: [
      { text: "Ions leave and join all the time, in equal numbers but not at the same spots", why: "Right. Balance fixes only the total. Ions at rough places are held loosely and leave more easily, and arriving ones stay best where the pattern has a gap. Small swings in the temperature of the room hurry it along." },
      { text: "Nothing leaves or joins, but the crystal stretches to fill the gap", why: "The ions in a crystal keep fixed distances, so it cannot stretch like dough. The shape changes because ions are being exchanged." },
      { text: "The crystal is growing, so the scale must be wrong", why: "To grow it would need more ions arriving than leaving. In saturated water the two flows are equal." },
    ] },
    { kind: "read", title: "When atoms change partners", body: [
      "So far molecules moved around but stayed whole. In a chemical reaction the atoms themselves swap partners.",
      "Oxygen in the air travels as pairs of atoms, written O₂. (The small 2 says that there are two of them.) A lump of charcoal is carbon atoms, written C.",
      "Carbon and oxygen attract each other very strongly. When they get close enough each pulls the other in, like a magnet and a nail, and the energy of that rush leaves the new molecule moving and shaking violently. If there is plenty of oxygen each carbon ends with two, giving carbon dioxide, CO₂. If oxygen is short you also get carbon monoxide, CO, with only one. It is a poisonous gas.",
      "The sketch shows both, first with plenty of oxygen and below it with too little. Count the balls before the arrow and after it. No atom is lost and none is new. Only the partners have changed.",
    ], sketch: {
      after: 4, kind: "free", shows: "Carbon and oxygen before and after they join",
      parts: [
        ...joined(0, 1.35, "C", "", "plenty"), { text: "+", at: [1, 1.35], name: "plenty" }, ...joined(2, 1.35, "OO", "O₂", "plenty"), { arrow: [[3.9, 1.35], [5.3, 1.35]], tone: "orange", name: "plenty" }, ...joined(6.3, 1.35, "OCO", "CO₂", "plenty"),
        ...joined(-0.9, -1.35, "CC", "", "short"), { text: "+", at: [1, -1.35], name: "short" }, ...joined(2, -1.35, "OO", "O₂", "short"), { arrow: [[3.9, -1.35], [5.3, -1.35]], tone: "orange", name: "short" }, ...joined(6, -1.35, "CO", "CO", "short"), ...joined(8.2, -1.35, "CO", "CO", "short"),
      ],
      alt: "Two rows, each with balls for the atoms before and after an arrow. Above, one carbon and a pair of oxygens become one molecule with the carbon between the two oxygens, carbon dioxide. Below, two carbons and a pair of oxygens become two molecules of one carbon and one oxygen each, carbon monoxide. In each row there are as many balls of each kind after the arrow as before it.",
    } },
    { kind: "read", title: "What a flame is", body: [
      "Tearing the atoms away from their old partners costs energy, and the rush to the new ones gives energy back. When charcoal burns, that is far more than was paid. Each new CO₂ molecule brings about a hundred times the energy of ordinary jiggling at room temperature.",
      "Neighbors get knocked faster too: that is the heat of a fire. Hot enough gas and soot glow: that is the flame. (Soot is tiny specks of carbon that have not burned yet. They glow for the same reason as the wires in a toaster.)",
    ] },
    { kind: "work", title: "Going deeper: where the heat of a fire comes from", body: [
      "A hundred times ordinary jiggling: where does so much come from?",
      "The atoms had partners before: carbon sat among carbons, and oxygen in a pair. Tearing them away costs energy. Then the new partners rush together, and that gives energy. Chemists have measured both. We keep the account for one new molecule, in electronvolts.",
    ], lines: [
      { do: "Cost: 7.4 eV for the carbon", why: "One carbon atom has to be torn out of the lump, where its neighbors hold it." },
      { do: "Cost: 5.2 eV for the oxygen", why: "One pair, O₂, has to be split into two single atoms." },
      { do: "Gain: 16.7 eV", why: "One carbon and two oxygens rush together. Here is the strong pull at work. The atoms are very fast when they meet, and that is energy won.", ask: "The new partners pull harder than the old ones did. So will this number be larger or smaller than the two costs together?" },
      { do: "16.7 − 7.4 − 5.2 = 4.1 eV", why: "We gain more than we paid. What is left over stays in the new molecule, as violent motion." },
      { do: "4.1 ÷ 0.04 ≈ 100", why: "The average energy of jiggling at room temperature was about 0.04 eV. So the new molecule has about a hundred times as much." },
    ], end: "So the heat of a fire was not lying ready in the charcoal alone, or in the oxygen alone. It is what is left when the new partners pull harder than the old ones did." },
    { kind: "read", title: "Why charcoal waits for a match", body: [
      "Why does charcoal not burn on its own? The atoms must first be shaken loose from their old partners, so something has to start it. They need not pay the whole cost in advance, because the new partners pull while the old ones are still letting go. Yet there is a bar to clear, as there was for the molecules that leave the water, and at room temperature almost none has the energy for it.",
      "In the sketch the height is the energy. A match lifts the first ones over the bar, and behind it they drop far below the place where they started. That drop is the heat. Each new CO₂ then knocks its neighbors so hard that some of them clear the bar as well, and so the fire keeps itself going.",
    ], sketch: {
      after: 1, kind: "curves", x: [0, 10], y: [0, 7.4], names: ["", "energy"], land: true, ball: { x: 2.4 }, levels: [{ y: 4.52, from: 2.4, to: 9.4, name: "start", tone: "quiet" }],
      curves: [{ of: "0.6 + 3.9 / (1 + exp(2.6 (x - 6))) + 1.85 exp(-((x - 4.8) / 0.95)^2) + 1.6 exp(-x / 0.5) + exp(1.8 (x - 10))", tone: "gold", name: "hill" }],
      also: [{ arrow: [[4.72, 4.52], [4.72, 6.2]], tone: "orange", label: "bar", side: "above", name: "bar" }, { arrow: [[8, 4.52], [8, 0.65]], tone: "blue", label: "heat", side: "right", name: "heat" }, { text: "old partners", at: [1.75, 2.4] }, { text: "CO₂", at: [8, -0.5], plain: true }],
      alt: "A landscape of energy. A ball lies in a high valley, marked old partners. To its right is a hill, the bar. Behind the hill the land drops to a second valley, marked CO₂, which lies much deeper than the first. The drop from the first valley to the second is marked heat.",
    } },
    { kind: "read", title: "Same atoms, another smell", body: [
      "The arrangement matters as much as the list of atoms. The smells of spearmint and caraway come from molecules with exactly the same atoms, joined in the same order. One is the mirror image of the other, like a left and a right glove, and your nose can tell.",
      "Both gloves have the same five fingers in the same order, and yet the left one does not fit the right hand. In your nose sit large molecules that are like hands: spearmint fits into some of them, and its mirror image into others.",
    ] },
    { kind: "ask", question: "Which of these is a chemical reaction?", answer: 0, options: [
      { text: "A nail rusting", why: "Right. Iron atoms join with oxygen to make a new substance." },
      { text: "Ice melting", why: "The molecules are still water. Only their arrangement changed." },
      { text: "Sugar dissolving in tea", why: "The sugar molecules separate and spread out, but each one stays sugar." },
    ] },
    { kind: "ask", question: "A pot of water has been boiling for ten minutes. What is inside the big bubbles that rise from the bottom?", answer: 2, options: [
      { text: "Air", why: "Air does come out, in small bubbles, but during the first minutes of heating. After ten minutes nearly all of it is gone, and the pot goes on bubbling." },
      { text: "Hydrogen and oxygen", why: "For that the molecules themselves would have to break. Turning water into those two gases takes about seven times as much energy as turning it into steam, and a stove cannot do it. Luckily, because that mixture explodes." },
      { text: "Water vapor", why: "Right. The bubbles are whole water molecules that have let go of each other. Boiling changes how the molecules are arranged, not what they are." },
    ] },
    { kind: "read", title: "How do we know?", body: [
      "Atoms are thousands of times too small to show up in an ordinary microscope, so why believe in them? Because many separate clues agree. We will go through five of them.",
      "One is chemistry. Around 1800 people found that substances combine in fixed proportions by weight, in simple ratios, as if they came in whole pieces. What does weight have to do with pieces? Water shows it best. It forms when hydrogen burns, that is, when it joins with oxygen.",
    ] },
    { kind: "work", title: "Hydrogen and oxygen on the scale", body: [
      "We mix the two gases in a strong, closed bottle, light them with a spark, and weigh what comes out.",
    ], lines: [
      { do: "1 g hydrogen + 8 g oxygen: 9 g water", why: "Both gases are used up, and only water is left. Nothing got lost." },
      { do: "2 g hydrogen + 8 g oxygen: 9 g water again", why: "And 1 gram of hydrogen is left over. It found nothing to join with. You always need 8 times as much oxygen as hydrogen, by weight, and any extra stays behind.", ask: "Now take 2 grams of hydrogen, but no more oxygen than before. Will there be more water?" },
      { do: "2 slices of bread + 1 slice of cheese: 1 sandwich", why: "You know this from the kitchen. A third slice of bread does not give you a second sandwich. It is left over. It has to be so when something is put together from whole pieces. With soup it is different: you can always stir in a little more." },
      { do: "2 hydrogens + 1 oxygen: 1 molecule of water", why: "That is the sandwich. If water were like soup, any mixture of the two gases would turn into water, with nothing left over." },
    ], end: "Fixed proportions are what whole pieces look like on a scale." },
    { kind: "work", title: "Going deeper: which atom is heavier?", body: [
      "Nobody can put a single atom on a scale. But the bottle with the two gases tells us which is heavier, an atom of oxygen or an atom of hydrogen, and by how much.",
    ], sketch: {
      after: 1, kind: "free", shows: "Two liters of hydrogen and one liter of oxygen",
      parts: [...liter(0, 0.16, "gold", "hydrogen"), ...liter(2.7, 0.16, "gold", "hydrogen"), ...liter(6.1, 0.24, "blue", "oxygen"), { text: "2 liters of hydrogen", at: [2.55, 3], name: "hydrogen" }, { text: "1 liter of oxygen", at: [7.3, 3], name: "oxygen" }, { text: "+", at: [5.6, 1.25] }, { text: "weighs 1", at: [2.55, -0.5], name: "weights" }, { text: "weighs 8", at: [7.3, -0.5], name: "weights" }],
      alt: "Three equal boxes, one liter each. Two hold hydrogen and one holds oxygen. In every box there are four molecules, and each molecule is a pair of atoms. So there are 16 hydrogen atoms and 8 oxygen atoms.",
    }, lines: [
      { do: "2 liters of hydrogen use up 1 liter of oxygen", why: "This time we measure the gases in liters. The numbers come out whole again.", point: ["hydrogen", "oxygen"] },
      { do: "2 hydrogens join with 1 oxygen", why: "By the gas rule, a liter of each holds the same number of molecules, if pressure and temperature are the same. (In the sketch there are four in each box.) With the same p and the same T, there is only one n that fits. And both gases fly in pairs, H₂ and O₂. So there are two atoms of hydrogen for each one of oxygen.", point: ["hydrogen", "oxygen"] },
      { do: "8 g of oxygen for 1 g of hydrogen", why: "That is what the scale said.", point: ["+weights"] },
      { do: "One oxygen atom weighs as much as 16 hydrogens", why: "Now put the two together. For every oxygen there are two hydrogens, and the one oxygen weighs 8 times as much as both of them. So it weighs 16 times as much as one.", ask: "There are only half as many oxygen atoms, and still they weigh 8 times as much. How much heavier is a single one?", point: ["weights", "oxygen"] },
    ], end: "In this way chemists compared the weights of nearly all atoms, long before anybody could say what one of them weighs in grams." },
    { kind: "read", title: "Drawn before anyone could look", body: [
      "From the way substances react, chemists even worked out which atom is joined to which inside a molecule, long before anyone could look. This is the second clue. How can one do such a thing?",
      "Take alcohol, the kind in wine. Its molecule has two carbons, one oxygen and six hydrogens. Drop a bit of sodium metal into it, and hydrogen comes off. But each molecule gives up only one of its six hydrogens, however much sodium you add. So one hydrogen must be joined in another way than the other five. It is the one that sits on the oxygen, orange in the sketch. (C is carbon, O is oxygen, H is hydrogen.) After enough such hints only one drawing is left that fits them all, and this is it.",
      "(The full name of a chemical is really that drawing put into words. That is why such names grow so long.)",
    ], sketch: {
      after: 2, kind: "free", shows: "The molecule of alcohol",
      parts: [
        ...([[[0.52, 0], [1.18, 0]], [[2.22, 0], [2.88, 0]], [[-0.52, 0], [-1.05, 0]], [[0, 0.52], [0, 1.05]], [[0, -0.52], [0, -1.05]], [[1.7, 0.52], [1.7, 1.05]], [[1.7, -0.52], [1.7, -1.05]]] satisfies Place[][]).map((line): Part => ({ line, name: "joins" })),
        { line: [[3.92, 0], [4.45, 0]], tone: "orange", weight: "thick", name: "last" }, { circle: [4.85, 0], r: 0.4, fill: true, tone: "orange", label: "H", side: "in", plain: true, name: "last" }, { circle: [3.4, 0], r: 0.52, fill: true, tone: "blue", label: "O", side: "in", plain: true, name: "oxygen" },
        ...[0, 1.7].map((x): Part => ({ circle: [x, 0], r: 0.52, fill: true, tone: "ink", label: "C", side: "in", plain: true, name: "carbon" })), ...[[-1.45, 0], [0, 1.45], [0, -1.45], [1.7, 1.45], [1.7, -1.45]].map(([x, y]): Part => ({ circle: [x, y], r: 0.4, fill: true, tone: "gold", label: "H", side: "in", plain: true, name: "five" })),
      ],
      alt: "The molecule of alcohol: two carbon atoms in a row and then an oxygen atom. Three hydrogens sit on the first carbon and two on the second. The sixth hydrogen, in orange, sits on the oxygen.",
    } },
    { kind: "read", title: "Specks that never rest", body: [
      "A third clue is Brownian motion: tiny specks in water, seen through a microscope, never stop trembling, because unseen molecules bump them unevenly.",
      "Why unevenly? There are never exactly as many hits from the left as from the right. For a boat that tiny difference means nothing. A speck a thousandth of a millimeter wide is pushed a little one way, and in the next moment another way. So it wanders about.",
      "If water were smooth all the way down, nothing would push the speck. If its molecules were larger and fewer, the speck would wander farther. So the wandering tells how many molecules there are. In 1905 Einstein worked out how far they should wander, and Jean Perrin's measurements soon matched. From such measurements we know numbers like the one for our drop, more than a thousand billion billion molecules.",
    ] },
    { kind: "read", title: "Spots from X-rays", body: [
      "A fourth clue is X-rays: sent through a crystal, they make a pattern of spots that shows how the atoms are lined up and how far apart they are.",
      "X-rays are a kind of light that our eyes cannot see. Light is a wave, and the waves that come from all the rows of atoms add up in a few directions and cancel in the others. That makes the spots. The closer the rows are, the farther apart the spots, so you can measure the picture and work out the distances in the crystal. (How to do it comes in the lessons on diffraction and crystals.)",
      "In a grain of salt, for example, neighbors are 0.28 nanometers apart. Other crystals built on the same pattern come out much alike: 0.21 for magnesium oxide, 0.31 for potassium chloride. Light or heavy, atoms do not differ much in size. (The heaviest in nature weigh over 200 times as much as hydrogen and are only a few times as wide.) X-rays also showed that the chemists had drawn their molecules right.",
    ] },
    { kind: "read", title: "A finger for atoms", body: [
      "And the fifth clue? Today a microscope with a needle ending in a single atom can feel its way over a surface and draw the atoms one by one.",
      "It works like a finger that reads raised dots. The needle glides just above the surface, always with the same gap. So over each atom it has to rise a bit, and between two atoms it sinks: that is the dotted line in the sketch. Drawn row by row, the ups and downs make a picture with a bump for every atom.",
      "Scales, test tubes, trembling specks, spots on a film and a needle have nothing to do with each other. Yet all of them speak of the same atoms.",
    ], sketch: {
      after: 1, kind: "free", shows: "A needle above a row of atoms",
      parts: [
        ...balls([0, 2, 4, 6, 8].map((x): Place => [x, 0]), 2, "blue", "atoms"), ...[0, 2, 4, 6, 8].map((x): Part => ({ arc: [x, 0], r: 2, from: x === 8 ? 40 : 60, to: x === 0 ? 140 : 120, dash: true, tone: "orange", weight: "normal", name: "way" })),
        { line: [[4.5, 2.1], [3.87, 4], [5.37, 4], [4.74, 2.1]], closed: true, fill: true, tone: "gold", weight: "thin", label: "needle", side: "right", name: "needle" }, ...balls([[4.62, 1.9]], 0.5, "orange", "needle"),
        { line: [[4.31, 0.95], [4.54, 1.66]], tone: "purple", weight: "thick", label: "gap", side: "left", name: "gap" },
      ],
      alt: "A row of five atoms seen from the side. Above it a needle with a single atom at its tip. A dotted line shows the way of the tip: it rises over each atom and sinks between two, always at the same distance from the nearest atom.",
    } },
    { kind: "ask", question: "In one gas, 12 grams of carbon are joined with 16 grams of oxygen. In another, 12 grams of carbon are joined with 32 grams of oxygen. No gas is found in between. What does that suggest?", answer: 1, options: [
      { text: "Carbon can only hold oxygen when it is hot", why: "Temperature is not in these numbers. Look at how 16 and 32 compare." },
      { text: "Oxygen joins in whole pieces: one per carbon, or two", why: "Right. The first gas is CO and the second is CO₂. Twice as many atoms, so exactly twice the weight." },
      { text: "The measurements were not careful enough to find the ones in between", why: "More careful measurements only made the ratio of exactly 2 more certain." },
    ] },
    { kind: "read", title: "Every rule comes with a limit", body: [
      "You could now ask: why not just list all the laws of physics and be done? There are two reasons.",
      "We do not know them all: what we have are very good approximations, and we keep finding where they fail. An approximation is an answer that is close to right but not exactly right, as the gas rule was. It holds for a thin gas and slips in a crowded one.",
      "And the most exact laws are written in ideas and mathematics that take years to get used to. So this course often starts with a simple rule that is nearly right, and tells you where it stops being right.",
    ] },
    { kind: "read", title: "Small in numbers, huge in ideas", body: [
      "Think of a map of your town. It is drawn flat, and it works perfectly, though the Earth is round. Over 1 kilometer the ground curves away by only about 8 centimeters. Yet the round Earth is a completely different picture, not a small correction. On a round Earth you can walk straight ahead and come home from the other side.",
      "Physics goes the same way. The rule that speeds simply add up is wrong, but for two cars at 30 m/s the error is about one part in 100 million million. If the cars drive toward each other, each driver should see the other car come at 30 + 30 = 60 m/s. That is 216 kilometers in an hour, and the true distance is shorter by only about 2 millionths of a millimeter, the width of a few molecules.",
      "The better rule, Einstein's, is hardly different in numbers and wildly different in ideas. It says that two clocks that move past each other do not keep the same time.",
    ] },
    { kind: "work", title: "Going deeper: how wrong is a flat map?", body: [
      "Where do the 8 centimeters come from? Picture a perfectly straight board, 1 kilometer long, that lies level and touches the ground at your feet. The ground curves away beneath it. How high is the far end of the board above the ground? Call that height h. It is the purple piece in the sketch.",
      "The two blue lines run to the center of the Earth, 6,371 kilometers below you: one from your feet, and one from the far end of the board. With the board they make a long, thin triangle.",
    ], sketch: {
      after: 1, kind: "free", shows: "A level board that touches the round Earth", rough: "The board is drawn far too long beside the Earth, and so h is far too large.", points: { center: [0, -6], feet: [0, 0], end: [3.4, 0], ground: [2.96, -0.78] },
      parts: [
        { line: "center feet end", closed: true, fill: true, weight: "none", tone: "gold", name: "triangle" }, { arc: "center", r: 6, from: 48, to: 103, tone: "green", weight: "normal", name: "ground" }, { line: "center feet", tone: "blue", label: "6,371 km", side: "left", name: "down" }, { line: "center ground", tone: "blue", label: "6,371 km", side: "right", name: "far" },
        { line: "ground end", tone: "purple", weight: "thick", label: "h", side: "right", name: "h, far" }, { line: "feet end", tone: "orange", weight: "thick", label: "board, 1 km", side: "above", name: "board" }, { angle: "center feet end", name: "right" }, { dot: "center", label: "center of the Earth", side: "below" },
      ],
      alt: "The center of the Earth and a piece of the ground, which is part of a circle. A level board touches the ground at your feet and ends above the ground. One line runs from the center straight up to your feet and meets the board at a right angle. Another runs from the center to the far end of the board. Its last short piece, from the ground to the board, is h.",
    }, lines: [
      { do: "The sides are 1, 6,371 and 6,371 + h", why: "In kilometers. The board is 1. The line from your feet is 6,371. The line from the far end is 6,371 up to the ground, and then h more up to the board.", point: ["board", "down", "far"] },
      { do: "1² + 6,371² = (6,371 + h)²", why: "The board and the line from your feet meet at a right angle, like the edges of a sheet of paper. For such a triangle there is the rule of Pythagoras: the squares of the two sides at the right angle add up to the square of the third side. (The small 2 means a number times itself.)", point: ["triangle", "right", "board", "down", "far"] },
      { do: "(6,371 + h)² = 6,371² + 2 × 6,371 × h + h²", why: "Multiply the bracket by itself, each part with each part. The piece 6,371 × h turns up twice.", point: ["far"] },
      { do: "1 = 12,742 × h + h²", why: "Now 6,371² stands on both sides, so we can take it away from both. On the left only 1² = 1 is left. And 2 × 6,371 = 12,742.", point: ["board", "h"] },
      { do: "1 ≈ 12,742 × h", why: "h is a tiny part of a kilometer, and a tiny number times itself is far tinier still. So we leave h² out. We will check that when we know h.", point: ["board", "h"] },
      { do: "h = 1 ÷ 12,742 = 0.0000785 km = 7.85 cm", why: "Divide both sides by 12,742. A kilometer has 100,000 centimeters, so this is about 8 centimeters. And h² would be 0.000000006. Next to the 1 in our sum that is nothing, so we were right to leave it out.", point: ["h"] },
    ], end: "Eight centimeters on a kilometer do not bother anyone who looks for the station. But over 100 kilometers the board would be 100 × 100 times as high, nearly 800 meters, because the distance is squared. A simple rule can be perfect in the town and useless for a journey." },
    { kind: "read", title: "Going deeper: how wrong are the two cars?", body: [
      "And where does one part in 100 million million come from? Take the two speeds, multiply them, 30 × 30 = 900, and divide by the speed of light times itself. Light goes 300 million meters a second, and that squared is 90,000 million million. So the share is 900 ÷ 90,000 million million, or 1 ÷ 100 million million. The lesson on relativity shows why this is the rule.",
      "In one hour, which has 3,600 seconds, a car at 60 m/s covers 60 × 3,600 = 216,000 meters. One part in 100 million million of that is about 2 millionths of a millimeter. For two particles that fly nearly as fast as light the same rule gives a share close to 1. Then the simple sum is nearly twice as large as the truth.",
    ] },
    { kind: "read", title: "Guess, then check", body: [
      "So how do we decide what is true? We guess, using imagination and hints from experience, and then we check by experiment. Some physicists mostly do the guessing and others mostly do the checking, and neither side gets far alone.",
      "Atoms are the best example. For two thousand years they were a guess, with clever people on both sides. The trembling specks had been watched for almost eighty years before Einstein's idea told people what to measure. Only when guess and check came together was the matter settled.",
    ] },
    { kind: "read", title: "Are you only atoms?", body: [
      "One guess has done especially well. As far as anyone can tell, everything a living thing does is done by atoms that follow the same rules as those in a drop of water. How they manage it is only partly understood.",
      "Does that make you a mere heap of atoms? Think of letters. Print the same two over and over and you get wallpaper. A salt crystal is like that. Put the same alphabet in an order that never quite repeats, and you can write every story ever told. The atoms in your body are arranged in the second way, and they move and change places all the time. To say “only atoms” is like calling a library “only letters”. What such an arrangement can do, you can see right now: one of them is reading this sentence.",
    ] },
  ],
  recap: [
    "Matter is made of atoms, always in motion. Neighbors pull when moved apart and push when pressed together.",
    "Temperature measures how vigorously they move. Pressure is atoms hitting a surface.",
    "Squeezing a gas quickly heats it. Letting it push outward cools it.",
    "Solid, liquid and gas are the same molecules, arranged differently.",
    "Evaporation and dissolving are two-way traffic. Balance means equal flows, not stillness.",
    "Chemical reactions change which atoms are joined together, and can release heat.",
    "Every law we know is an approximation, tested by experiment.",
    "Living things are made of the same atoms. The arrangement makes the difference.",
  ],
};
