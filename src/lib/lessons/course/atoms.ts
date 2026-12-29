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
  slug: "atoms", title: "Everything is made of atoms", question: "What is the world made of?", minutes: 82,
  description: "See how moving atoms explain heat, pressure, ice, evaporation, salt water and fire, and how we know atoms exist, with live graphs and questions.",
  steps: [
    { kind: "read", title: "One idea explains a lot", body: [
      "Break a cookie in half, then break the half in half, and keep going. Pretty soon the crumbs are too small for your fingers, but imagine you had finer and finer tools. Could you keep cutting forever? People argued about that for more than two thousand years, and the answer turns out to be no. After about 75 cuts you'd be down to the smallest bit of sugar there is, a tiny cluster of even smaller pieces. You can break that cluster too, but what you get isn't sugar anymore.",
      "It's like taking a car apart. A wheel is a perfectly real thing, but it isn't a small car. The pieces inside that last bit of sugar are just as real, and none of them is sweet, or white, or anything like sugar.",
      "Those pieces are atoms, and the big idea of this lesson is what they're like. Everything is made of them. They never stop moving. And two atoms that are close together act as if there were a spring between them: pull them apart a little and they attract, push them too close and they repel. If all of science were about to be lost and you could pass on just one idea, this would be a great one to pick, because so much of the world follows from it. The rest of this lesson is about how much.",
    ] },
    { kind: "read", title: "How small is an atom?", body: [
      "An atom is about 0.0000001 millimeters across. A number like that doesn't mean much to anyone, so think of it this way: you'd have to line up ten million atoms to get one millimeter.",
      "Or take a sheet of paper. It's only a tenth of a millimeter thick, but that's still about a million atoms from front to back. If every atom swelled up to the size of a grain of sand, 1 millimeter wide, that sheet of paper would be 1 kilometer thick.",
    ] },
    { kind: "read", title: "Into a drop of water", body: [
      "Suppose we could zoom in on a drop of water 4 millimeters wide. Magnify it a thousand times and it's as wide as a room, but the water still looks perfectly smooth. Now magnify that a thousand times more. The drop is 4 kilometers wide, the size of a town, and finally it stops looking smooth. It's packed with specks about the size of fine sand, and every one of them is jiggling.",
      "Each speck is a group of three atoms: one oxygen with two hydrogens stuck to it in a wide V, like the big one in the drawing. Oxygen and hydrogen are two kinds of atom. Nature has only about ninety kinds, and everything you can touch is made from them. A group of atoms joined together like this is called a molecule.",
      "This one drop holds more than a thousand billion billion water molecules. They're close together, but they're constantly bumping, turning and sliding past each other, and that's why water flows.",
    ], sketch: { after: 1, ...SPECKS } },
    { kind: "work", title: "Going deeper: count the molecules in a drop", body: [
      "How could anyone know there are more than a thousand billion billion molecules in a drop? Nobody counted them. But we don't have to, as long as we know how much room one of them takes up.",
      "In water, each molecule has a space about 0.0000003 millimeters wide to itself, and our drop is 4 millimeters wide.",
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
      { do: "1 mm holds 3.3 million in a row", why: "If each molecule were one ten-millionth of a millimeter wide, ten million would fit in a millimeter. They're three times that wide, so only a third as many fit.", point: ["mm"] },
      { do: "4 mm hold 4 × 3.3 ≈ 13 million in a row", why: "That's how many it takes to get from one side of the drop to the other.", point: ["row"] },
      { do: "One layer: 13 million × 13 million", why: "A box is easier to count than a ball, so put the drop in a box that just fits and fill the whole box with water. The gold floor is covered by 13 million rows of 13 million molecules each.", point: ["layer", "row"] },
      { do: "The box: 13 million × 13 million × 13 million", why: "The box is as tall as it is wide, so there are 13 million of those layers, one on top of another.", point: ["box"] },
      { do: "13 × 13 × 13 = 2,197", why: "We can deal with the millions separately. A million times a million times a million is a 1 with 18 zeros, which is a billion billion. So the box holds about 2,200 billion billion molecules.", point: ["box"] },
      { do: "A little more than half: about 1,150 billion billion", why: "The drop doesn't reach into the corners. A ball fills only 52 percent of the box around it.", point: ["drop"] },
    ], end: "So there really are a bit more than a thousand billion billion. If you shared that one drop among all eight billion people on Earth, everyone would get more than a hundred billion molecules." },
    { kind: "read", title: "The force between two atoms", body: [
      "The molecules in that drop never rest, and yet the drop doesn't fly apart, so something must be holding them together. You also can't squash the drop into a smaller one, so something must be keeping them from getting too close. To see how both can be true, let's look at the simplest case we can find: two single atoms and the force between them.",
      "A force is a push or a pull, and we measure it in newtons. One newton is roughly the weight of a small apple. Atoms push and pull far more weakly than that, so we'll use piconewtons, which are millionths of a millionth of a newton. For distances we'll use nanometers. A nanometer is a millionth of a millimeter, about ten small atoms in a row, and we always measure from the center of one atom to the center of the other.",
      "The two atoms will be argon, a gas that makes up about one percent of the air. Argon atoms don't join up into molecules, so there's nothing else going on to confuse us.",
    ] },
    { kind: "read", title: "How to read a graph", body: [
      "We're about to look at that force on a graph, the first of many in this course, so here's how to read one.",
      "The distance between the two atoms runs along the bottom. Pick a distance, go straight up or down until you hit the curve, then look across to the scale on the side. That's the force at that distance. The dotted line in the drawing does this for 0.5 nanometers and lands at about −6.",
      "What does a minus sign mean for a force? It just tells you the direction. When the curve is above the zero line, the atoms push each other apart, and when it's below, they pull each other together. So −6 means that at 0.5 nanometers the two atoms pull on each other with 6 piconewtons.",
    ], sketch: {
      after: 2, kind: "curves", x: [0.32, 0.8], y: [-15, 34], names: ["", "force"], curves: [{ of: "116.8 (2 (0.34 / x)^13 - (0.34 / x)^7)", from: 0.352, tone: "blue" }], marks: [{ x: 0.5, name: "place", drop: ["", "−6"] }],
      also: [{ text: "push apart", at: [0.6, 20] }, { text: "pull together", at: [0.64, -9] }, { text: "0.5", at: [0.5, 3.4] }, { text: "distance", at: [0.725, 3.4] }],
      alt: "A graph. The distance runs to the right along a horizontal line, and the force upward. The curve comes down steeply at the left, crosses the horizontal line, sinks to its lowest point and then climbs slowly back toward the line. Above the line stand the words push apart, and below it pull together. A dotted line goes from 0.5 on the horizontal line down to the curve, and from there across to the side, where it meets the number −6.",
    } },
    { kind: "try", title: "Cling and push", body: ["Here's the force between two argon atoms at different distances. Above zero they push apart, below zero they pull together. Slide the distance until the force is zero, then look for the strongest pull. After that, see what happens when you bring them as close as you can."], demo: { plot: "atomforce" },
      saw: "The force is zero at about 0.38 nanometers. A little farther out the atoms attract each other weakly, and far apart they hardly notice each other at all. But move them just a little closer than 0.38 and the push shoots up like a wall. So if you leave two atoms alone, they settle right there, between the pull and the wall." },
    { kind: "read", title: "Why they settle in between", body: [
      "What makes 0.38 so special? Suppose the atoms are a little too far apart, like the top pair in the drawing. Then the force pulls them back together. If they're a little too close, like the bottom pair, it pushes them apart. Either way they get sent back toward the distance where the force is zero.",
      "A marble in a bowl does the same thing. Nudge it to either side and it rolls back toward the bottom, overshoots, and rolls back again. Since atoms are never still, they also keep swinging back and forth around their resting distance.",
      "That's why we said they act as if there were a spring between them. Close to the resting distance that's a very good description, but farther out it fails. A real spring pulls harder the more you stretch it, while the pull between the atoms is strongest at about 0.42 nanometers, at not quite 12 piconewtons, and then fades away. So an atom that's moving fast enough can escape for good. Remember that, because it's how a puddle dries up.",
      "The push on the near side never fades. It doubles just between 0.36 and 0.35 nanometers, and it keeps on growing. That's the wall you run into when you try to squash a drop of water.",
    ], sketch: {
      after: 1, kind: "free", shows: "Two atoms at three distances",
      alt: "Two atoms at three distances. Too far apart, at 0.45 nanometers, two arrows point inward: they pull. At 0.38 nanometers there is no arrow. Too close, at 0.36 nanometers, two longer arrows point outward: they push.",
      parts: [{ line: [[3.8, 2.6], [3.8, -2.7]], dash: true, tone: "quiet", name: "rest" }, ...twoAtoms(1.8, 0.45, -10.3, "far"), ...twoAtoms(0, 0.38, 0, "still"), ...twoAtoms(-1.8, 0.36, 32.8, "close")],
    } },
    { kind: "ask", question: "A steel spoon is hard to stretch and also hard to squash. What does that say about its atoms?", answer: 2, options: [
      { text: "They are glued to each other and cannot move at all", why: "They do move. Every atom in the spoon is jiggling right now. What keeps them in place is the force between them, which always sends them back." },
      { text: "They touch like solid marbles, with nothing between them", why: "That would explain why the spoon is hard to squash, but you can pull a pile of marbles apart with no effort. Something must be pulling the atoms together, too." },
      { text: "They sit at the distance where pull and push are equal", why: "Right. If you stretch the spoon, the atoms pull each other back. If you squash it, they push each other away." },
    ] },
    { kind: "read", title: "Far apart and free", body: [
      "Now let's go from two atoms to a whole crowd, starting with a gas. In ordinary air the molecules are about ten times their own size apart. At that distance the pull on our graph has faded to almost nothing, so each one flies in a straight line, as if it were alone, until it runs into another one or hits a wall.",
      "Ten times as far doesn't sound like a lot, but it's ten times in every direction. That gives each one 10 × 10 × 10 = 1,000 times as much room as it fills, like the orange ball in the big box in the drawing. (The gray ones are only there to measure the box.) So a gas is almost entirely empty space, and that's why you can squeeze a lot of extra air into a tire. In water the molecules are already touching, so there's nothing to squeeze.",
    ], sketch: {
      after: 1, kind: "free", shows: "A large box, 10 atoms long, 10 deep and 10 high, with one small atom in it", view: { turn: 28, lift: 18 },
      points: { A: [0, 0, 0], B: [10, 0, 0], C: [10, 10, 0], D: [0, 10, 0], E: [0, 0, 10], F: [10, 0, 10], G: [10, 10, 10], H: [0, 10, 10] },
      parts: [
        ...["A B C D A E F G H E", "B F", "C G", "D H"].map((line): Part => ({ line, weight: "thin", name: "room" })), { line: "A B", label: "10", side: "below", name: "room" }, { line: "B C", label: "10", side: "below", name: "room" }, { text: "10", at: [11.3, 10, 5], name: "room" },
        ...Array.from({ length: 10 }, (_, i): Part => ({ thing: "ball", at: [10, 10, i + 0.5], size: 0.93, tone: "quiet", name: "ruler" })), { thing: "ball", at: [5, 5, 5], size: 1, tone: "orange", name: "atom" },
      ],
      alt: "A large box, 10 atoms long, 10 deep and 10 high. In the middle of it is one small orange atom. Ten gray ones are stacked along one edge, from the floor to the ceiling, to measure it.",
    } },
    { kind: "try", title: "Turn up the heat", body: ["Each dot is an atom of gas in a box. Move the temperature slider and watch what changes. Then let the number of hits settle down, double the number of atoms, and compare."], demo: { widget: "atoms" },
      saw: "Hotter means faster. What we feel as heat is the jiggling of atoms, and temperature tells us how vigorous that jiggling is. Faster atoms also hit the walls harder and more often, and all those hits together are what we call pressure. With twice as many atoms you get twice as many hits." },
    { kind: "read", title: "Heat and temperature", body: [
      "In everyday talk heat and temperature mean about the same thing, but they're different. Temperature is about how vigorously each molecule jiggles, on average. Heat is about the energy of all the jiggling added together. A cup of hot tea has a higher temperature than a bathtub of lukewarm water, but there's far more heat in the tub, because there are so many more molecules in it.",
      "This picture also tells us how heat gets from one thing to another. When you touch a hot stove, its atoms are shaking hard, and they knock against the molecules of your skin until those are shaking hard too. No substance flows into your finger. The only thing that gets passed along is motion.",
    ] },
    { kind: "read", title: "Pressure is drumming", body: [
      "When rain falls on a tin roof, each drop gives it a tiny knock, but with millions of drops the knocks blur into one steady push. Air does this to everything it touches. Its molecules come in at about 500 meters a second, twice as fast as a passenger jet, and there are so many of them that all you'd ever notice is a constant push.",
      "Of course a big wall gets hit more often than a small one. To compare them fairly, we ask how hard the push is on each square meter, and that's what pressure means: pressure = force ÷ area.",
      "For ordinary air it comes to about 100,000 newtons on every square meter, which is the weight of ten small cars. And if we know the pressure, we can turn the rule around to get the push on a surface of any size: force = pressure × area.",
    ] },
    { kind: "number", question: "The palm of a hand is about 0.01 square meters. Air pushes with 100,000 newtons on each square meter. How hard does the air push on one palm, in newtons?", answer: 1000, unit: "N", hint: "Pressure = force ÷ area, so force = pressure × area.", why: "100,000 × 0.01 = 1,000 N, which is about the weight of a 100 kg person. You don't notice it because the air pushes just as hard on the back of your hand, and the flesh in between pushes back." },
    { kind: "read", title: "Twice as many, twice the push", body: [
      "If pressure is just molecules hitting the walls, we should be able to predict what it does. Put twice as many molecules in the same box at the same temperature. Each hit is as strong as before, but there are twice as many of them, so the pressure doubles.",
      "In other words, the pressure of a thin gas is proportional to its density, which is how much gas is packed into each bit of space. Proportional means the two change by the same factor: double one and the other doubles, cut one in half and the other is cut in half too.",
      "Notice that I said a thin gas. When a gas gets very crowded, the molecules start to get in each other's way and to feel each other's pull, and then the rule is a little off. The room they take up makes the pressure higher than the rule says, and the pull makes it lower.",
    ] },
    { kind: "work", title: "Where cold ends", body: [
      "The other way to raise the pressure is to warm the gas. Faster molecules hit the walls more often, and each hit is harder.",
      "To find out how much it rises, seal some air in a stiff bottle at 0 °C and call its pressure 100. Then warm it up, cool it down, and mark what the gauge says on a graph.",
    ], sketch: {
      after: 2, kind: "curves", x: [-300, 120], y: [0, 150], names: ["", "pressure"], ticks: { x: [[-100, "−100 °C"], [0, "0 °C"], [100, "100 °C"]] },
      curves: [
        { of: "100 + 0.366 x", from: 0, to: 100, name: "warm" }, { of: "100 + 0.366 x", from: -100, to: 0, tone: "orange", name: "cold" }, { of: "100 + 0.366 x", from: -273, to: -100, tone: "orange", dash: true, name: "end" },
        { of: "60 + 0.2196 x", from: -273, to: 100, tone: "blue", name: "others" }, { of: "132 + 0.4831 x", from: -273, to: 20, tone: "blue", name: "others" },
      ],
      marks: [{ x: 0, label: "100", name: "start" }, { x: 100, label: "136.6", name: "warm" }, { x: -100, on: 1, name: "cold" }, { x: -273, on: 2, name: "end" }], also: [{ text: "63.4", at: [-65, 59.5], small: true, name: "cold" }, { text: "−273 °C", at: [-268, -13], small: true, name: "end" }],
      alt: "A graph of the pressure against the temperature. Three dots lie on one straight line: 63.4 at 100 degrees below zero, 100 at zero, and 136.6 at 100 degrees Celsius. Drawn on to the left as a dotted line, it comes down to nothing at minus 273 degrees. Two blue lines, one steeper and one flatter, come down to nothing at the same place.",
    }, lines: [
      { do: "At 100 °C the pressure is 136.6", why: "We hang the bottle in boiling water and read the gauge. The pressure has gone up by 36.6.", point: ["start", "+warm"] },
      { do: "36.6 ÷ 100 = 0.366 for each degree", why: "At 50 °C the gauge shows exactly half that gain, so every degree adds the same amount. That's why the graph is a straight line.", point: ["start", "warm"] },
      { do: "At −100 °C the pressure is 100 − 36.6 = 63.4", why: "The same line continues below zero, so every degree colder takes away 0.366.", ask: "What will the gauge show at 100 degrees below zero?", point: ["+cold"] },
      { do: "100 ÷ 0.366 = 273 degrees", why: "This can't go on forever. We started with 100 and lose 0.366 with every degree, so after 273 degrees there's no pressure left to lose.", point: ["+end"] },
      { do: "Every thin gas points at −273 °C", why: "Try it with helium or hydrogen, with a lot of gas or a little, and you get different lines, like the two blue ones. But they all come down to zero at the same temperature. Real gases turn liquid before they get there, but there's no doubt about where the lines are heading.", point: ["+others", "end"] },
    ], end: "Pressure comes from molecules hitting the walls, so where the pressure would be gone, the jiggling must be as small as it can get. That happens at −273 °C. We call it absolute zero, and nothing can be colder." },
    { kind: "read", title: "Count from where cold ends", body: [
      "If there's a coldest possible temperature, that's the natural place to start counting. Degrees counted from absolute zero are called kelvins (K). They're the same size as Celsius degrees and only start lower, so to convert you add 273. A room at 27 °C is at 27 + 273 = 300 K.",
      "This makes the gas rule very simple. In kelvins, the straight line for the pressure starts at zero, and on a line like that, going twice as far along always takes you twice as high. So if you double the temperature in kelvins, the pressure in a sealed box doubles.",
    ] },
    { kind: "read", title: "Going deeper: twice as fast is four times as hot", body: [
      "Does that agree with our picture of flying molecules? Suppose every molecule in the box suddenly went twice as fast. There would be twice as many hits, and each hit would be twice as hard. That makes 2 × 2 = 4 times the pressure.",
      "But four times the pressure means four times the temperature in kelvins. So the temperature isn't proportional to the speed of the molecules. It's proportional to the square of the speed: twice the speed is four times the temperature, and three times the speed is nine times the temperature.",
      "You may have noticed this in the box of atoms. Going from −70 °C to 130 °C doubles the temperature, from about 200 K to about 400 K, and the pressure doubles with it. But the number of hits goes up only 1.4 times. The counter doesn't show that each hit is also 1.4 times as hard, and 1.4 × 1.4 is about 2.",
    ] },
    { kind: "read", title: "The gas rule on one line", body: [
      "Now we have two facts about a gas. Twice as many molecules in the same space give twice the pressure, and twice the kelvins give twice the pressure. We can put both on one line: p = a fixed number × n × T. Here p is the pressure, n is the number of molecules in each cubic meter, and T is the temperature in kelvins.",
      "The remarkable part is that the fixed number is the same for every thin gas, no matter what it's made of. We'll see why in the lesson on gases. For now we hardly need its value, because we'll mostly compare a gas with itself, before and after something happens to it.",
      "For example, if you put twice as many molecules into a bottle and also double the temperature in kelvins, each change doubles the pressure, so you end up with 2 × 2 = 4 times as much.",
    ] },
    { kind: "ask", question: "You leave a sealed bottle of air in the sun. Why does the pressure inside go up?", answer: 1, options: [
      { text: "Heat creates new atoms inside the bottle", why: "The bottle is sealed, and warming it doesn't make any atoms. There are exactly as many as before." },
      { text: "The atoms move faster and hit the walls harder", why: "Right. It's the same atoms in the same space, but they hit more often and each hit is stronger." },
      { text: "The atoms swell up and press on each other", why: "Atoms don't grow when you heat them. They only move faster." },
    ] },
    { kind: "work", title: "Work one through: a tank in a fire", body: [
      "A steel tank holds gas at 20 °C and a pressure of 200 kPa. (A kilopascal, kPa, is 1,000 newtons on each square meter, so ordinary air is at about 100 kPa.) Then a fire heats the tank to 313 °C. What's the pressure now?",
      "Our rule is p = a fixed number × n × T, and nobody has told us how many molecules are in the tank. It turns out we don't need to know.",
    ], lines: [
      { do: "20 + 273 = 293 K, and 313 + 273 = 586 K", why: "The rule only works in kelvins, where zero really means the least possible jiggling, so we convert first." },
      { do: "586 ÷ 293 = 2", why: "What matters is the factor, and here the temperature has exactly doubled.", ask: "By what factor did the temperature grow?" },
      { do: "n is the same as before", why: "The tank is stiff and nothing leaks out, so there are just as many molecules in just as much space." },
      { do: "The pressure doubles too", why: "The fixed number didn't change and neither did n, so the pressure has to grow by the same factor as T. That's why we never needed to know n." },
      { do: "2 × 200 = 400 kPa", why: "Now we use the pressure we were given and double it." },
    ], end: "Every problem of this kind goes the same way. Convert to kelvins, then ask what changed and by what factor." },
    { kind: "read", title: "Where Celsius leads you astray", body: [
      "It's tempting to skip the kelvins and just compare the Celsius numbers. But 313 is almost 16 times 20, and the pressure certainly didn't go up 16 times. By that logic a gas at 0 °C would have no pressure at all, and every car tire would go flat on the first freezing morning.",
      "The trouble is that zero Celsius is just the point where water freezes, and a gas doesn't care about that. Measuring temperature from there is like measuring people from the top of a table. If one person's head is 20 centimeters above the table and another's is 40, the second person isn't twice as tall. You have to measure from the floor.",
      "For temperature the floor is −273 °C. In the drawing, the parts above the dotted line are the Celsius numbers, 20 and 313. Measured from the floor, the columns are 293 and 586, and one is exactly twice the other.",
    ], sketch: {
      after: 2, kind: "free", shows: "Two columns that stand on a floor at minus 273 degrees Celsius",
      parts: [
        { ground: [[-1.9, 0], [6.2, 0]] }, ...[{ x: 0, high: 2.93 }, { x: 3.4, high: 5.86 }].flatMap(({ x, high }): Part[] => [
          { line: [[x, 0], [x, 2.73], [x + 1, 2.73], [x + 1, 0]], closed: true, fill: true, tone: "blue", weight: "thin", name: "kelvins" }, { line: [[x, 2.73], [x, high], [x + 1, high], [x + 1, 2.73]], closed: true, fill: true, tone: "orange", weight: "thin", name: "celsius" },
          { span: [[x, 0], [x, high]], away: 14, label: `${Math.round(high * 100)} K`, name: "kelvins" }, { line: [[x + 1.12, 2.73], [x + 1.12, high]], tone: "orange", weight: "thick", name: "celsius" }, { text: `${Math.round(high * 100) - 273} °C`, at: [x + 1.95, Math.max(3.05, (2.73 + high) / 2)], tone: "orange", name: "celsius" },
        ]),
        { line: [[-1.9, 2.73], [6.2, 2.73]], dash: true, tone: "ink", name: "zero" }, { text: "0 °C", at: [-1.35, 3.05] }, { text: "−273 °C", at: [2.1, -0.62] },
      ],
      alt: "Two columns on a floor at minus 273 degrees Celsius. The left one is 293 kelvins high, the right one 586, twice as high. A dotted line at 0 degrees Celsius cuts them. Above it only 20 is left of the first, and 313 of the second.",
    } },
    { kind: "number", question: "Back to the bottle in the sun. It was sealed at 27 °C with a pressure of 100 kPa. The sun warms it to 57 °C. What is the pressure now?", answer: 110, unit: "kPa", hint: "Add 273 to each temperature to get kelvins. By what factor did the temperature grow? The pressure grows by the same factor.", why: "27 °C is 300 K and 57 °C is 330 K. The temperature grew by a factor of 330 ÷ 300 = 1.1, so the pressure is 1.1 × 100 = 110 kPa. If you got about 211, you compared 57 with 27, and Celsius doesn't start counting at the real zero." },
    { kind: "work", title: "A ball and a moving wall", body: [
      "Heating a gas raises its pressure, but you can also make a gas hot without any fire. Pump up a bicycle tire and the pump gets warm. To see why, think of throwing a ball at a wall that's moving toward you: it comes back faster than you threw it. Gas atoms do the same thing when they bounce off the piston, the disk inside the pump that pushes on the air.",
      "How much faster do they get? Let's send an atom at 500 m/s straight at a piston that's coming the other way at 10 m/s.",
    ], sketch: {
      after: 2, kind: "free", shows: "An atom that bounces off a piston, in three cases", rough: "The arrows of the atom are to scale. Those of the piston are far too long.",
      parts: [...bounce(4.4, 500, "still", "at rest"), ...bounce(2.2, 520, "in", "comes in", [1.75, 0.75]), ...bounce(0, 480, "out", "goes out", [0.75, 1.75])],
      alt: "An atom flies to the right at 500 against a piston and comes back. From a piston at rest it comes back at 500. From a piston that comes toward it, it comes back at 520. From a piston that moves away, it comes back at 480.",
    }, lines: [
      { do: "Piston at rest: arrives at 500, leaves at 500", why: "Start with the easy case. A good rubber ball bounces off a solid wall as fast as it came in, and so does an atom, on average, if the wall is as warm as the gas.", point: ["still", "still-back"] },
      { do: "Seen from the piston: 500 + 10 = 510 m/s", why: "Now let the piston move, and imagine you're a fly sitting on it. The atom is coming at you at 500 and you're moving toward it at 10, so the gap between you closes at 510 meters a second.", ask: "You ride on the piston. How fast does the atom come at you?", point: ["+in"] },
      { do: "It leaves the piston at 510 m/s, too", why: "From where you sit, the piston isn't moving. So it's the easy case again, and the atom leaves as fast as it arrived.", point: ["in"] },
      { do: "Seen from the ground: 510 + 10 = 520 m/s", why: "Now watch from beside the pump. The atom pulls ahead of the piston at 510, and the piston itself is moving in the same direction at 10. So an atom that came in at 500 goes back at 520.", point: ["in", "+in-back"] },
      { do: "20 m/s more with each bounce", why: "That's not much, but atoms hit the piston over and over while it moves in, and they pass the extra speed on to the others when they collide. Soon all of them are faster, and faster means hotter.", point: ["in-back"] },
      { do: "Piston moving out: 500 − 10 − 10 = 480 m/s", why: "Now everything goes the other way. The piston is running away, so on the piston you see the atom arrive and leave at only 490, and from the ground you have to take off another 10. The atom comes back slower, so the gas gets colder.", ask: "And if the piston moves away from the atom at 10 m/s?", point: ["+out", "+out-back"] },
    ], end: "So squeezing a gas heats it, and letting it push something outward cools it, with no fire or ice involved." },
    { kind: "try", title: "Squeeze a gas quickly", body: [
      "How much hotter the gas ends up depends on how fast you squeeze. If you go slowly, the extra heat has time to leak out through the walls. If you go quickly, it's trapped in the gas. The graph shows both.",
      "Along the bottom is how much space the gas has left, so 0.5 means half of what it started with. The height is the pressure compared with the start. The gas begins at 20 °C. Read both curves at 0.5, and then at 0.1.",
    ], demo: { plot: "squeeze" },
      saw: "In half the space you get twice the pressure if you go slowly, and more than that if you go quickly, because then the gas is also hotter. Squeeze air quickly to a tenth of its space and it gets above 400 °C. That's how a diesel engine lights its fuel without a spark. It works in reverse, too: let the gas push the piston out, and it cools down." },
    { kind: "work", title: "Going deeper: does the graph fit the gas rule?", body: [
      "At half the space, the graph shows 2 times the pressure for the slow squeeze and 2.6 times for the quick one, with the gas at 114 °C. Do we need a new rule for that, or is it already in p = a fixed number × n × T?",
    ], lines: [
      { do: "Half the space: n doubles", why: "The same molecules now share half the room, so there are twice as many in each cubic meter. That's true for both squeezes." },
      { do: "Slow: 2 times the pressure", why: "The extra heat leaked away, so T is back where it started and the doubling of n is all that's left." },
      { do: "Quick: from 293 K to 387 K", why: "This time the heat stayed in, so T changed too. As always, we convert to kelvins first: 20 + 273 = 293 and 114 + 273 = 387." },
      { do: "387 ÷ 293 = 1.32", why: "This is the extra factor we get from the higher temperature.", ask: "By what factor did the temperature grow?" },
      { do: "2 × 1.32 = 2.64 times the pressure", why: "The gas is more crowded and also hotter, so we multiply the two factors. The graph said 2.6." },
    ], end: "One rule covers both. What it doesn't tell us is why a quick squeeze takes the gas to 114 °C and not some other temperature. We'll work that out in the lesson on gases." },
    { kind: "read", title: "Solid, liquid, gas", body: [
      "So far our molecules have been flying around freely. But they also attract each other, so there's always a contest: the attraction tries to hold them together and the jiggling tries to shake them apart. The temperature decides who wins.",
      "In ice, the attraction wins. Each water molecule is held in its place in a regular pattern and can only shake there. A solid with a repeating pattern like that is called a crystal. Warm it up and the molecules shake loose from their places. They still stay close together, but now they can slide past each other, and that's liquid water. Warm it more and they break away completely and fly off as steam. It's the same molecules all along, and only their arrangement and their motion have changed.",
      "It also explains why you can pick up an ice cube but not a handful of water. In a crystal every molecule is locked in place by its neighbors, and they're locked in by theirs, all the way across. Push on one side and the whole thing moves. In a liquid that order only reaches as far as the nearest neighbors, and even they keep trading places, so the molecules just slide out of the way.",
    ] },
    { kind: "read", title: "Ice has empty rooms", body: [
      "Most materials shrink when they freeze. That makes sense, because in a solid the atoms are stacked neatly, like oranges at the market, and a neat stack takes up less room than a messy heap. Water does the opposite, and the reason is the pattern its molecules make.",
      "In ice each molecule holds on to just four neighbors, and that builds six-sided rings with empty space in the middle, like the orange one in the drawing. (The drawing is one flat layer, so you only see three of the four neighbors.) When the ice melts, the pattern collapses and molecules fall into the gaps. Both boxes hold 24 molecules, but the water doesn't fill its box as high. So water takes up less room than ice.",
      "Those six-sided rings are also why snowflakes have six arms. A flake starts out as a tiny plate with six corners. The corners stick out into the damp air, so they catch new molecules first, and each one grows into an arm.",
    ], sketch: { after: 2, ...RINGS } },
    { kind: "read", title: "The jiggle that stays", body: [
      "If cooling something means less jiggling, you'd expect everything to stand perfectly still at absolute zero. It doesn't. Atoms always keep a little bit of motion that nothing can take away.",
      "For most materials that hardly matters, but in helium you can see the effect. Helium atoms attract each other so weakly that this last jiggle is enough to keep them from settling into a crystal. No matter how cold you make it, helium stays liquid, unless you also squeeze it to about 25 times normal air pressure, so that each atom is boxed in by its neighbors.",
      "Why does some motion have to be left over? That comes from quantum mechanics, and the next lesson starts on it.",
    ] },
    { kind: "ask", question: "A full glass bottle of water is left in the freezer and cracks. Why?", answer: 0, options: [
      { text: "The molecules lock into an open pattern", why: "Right. The pattern has gaps in it, so it needs more room, and water grows by about 9% when it freezes. Those gaps are also why ice floats." },
      { text: "The molecules get bigger as they cool", why: "Each molecule stays the same size. What changes is the space between them." },
      { text: "Air gets in and pushes outward", why: "It would crack without any air. The ice simply takes up more space than the water did." },
    ] },
    { kind: "read", title: "Traffic at the water's surface", body: [
      "You don't have to boil water to turn it into a gas. Leave a glass out for a few days and the water slowly disappears. Inside the water a molecule is pulled from every side, like the lower gold one in the drawing, but one at the surface is held only from below and from the sides. The molecules don't all move at the same speed, so every now and then one at the surface gets an extra hard knock and flies off into the air. That's evaporation.",
      "At the same time, water molecules that are already in the air hit the surface and stick. So there's traffic in both directions. In an open glass in a dry room more leave than come back, and the water slowly goes away.",
      "Put a lid on the glass and something different happens. The molecules that leave can't get away, so they collect in the air above the water. The more there are, the more of them hit the surface and return each second, until just as many come back as leave. From then on the water level stays put, even though the traffic never stops.",
    ], sketch: { after: 1, ...SURFACE } },
    { kind: "work", title: "Why the water gets colder", body: [
      "The molecules that get away are the fast ones. What does that do to the ones left behind? Let's take just ten molecules and give them jiggling energies of 1, 2, 3, 4, 5, 6, 7, 8, 9 and 10.",
    ], lines: [
      { do: "All together: 55", why: "We want the average, so we start with the total." },
      { do: "55 ÷ 10 = 5.5 on average", why: "This is the number that matters, because temperature goes with the average energy." },
      { do: "Now the fastest one leaves: 55 − 10 = 45", why: "Only the molecule with 10 had enough energy to break free, and it takes all of that energy with it.", ask: "The one with 10 flies off. Will the average of the others go up, go down, or stay?" },
      { do: "45 ÷ 9 = 5 on average", why: "None of the nine slowed down, but the average dropped anyway, because the fastest one is missing. So the water left behind is colder." },
      { do: "The one that left is slow now, too", why: "You might expect the escaped molecule to heat up the air. But all the others were pulling it back as it left, and that used up most of its energy. So the vapor is no hotter than the water." },
    ], end: "This is how sweating cools you. The fastest molecules leave, and they take their energy with them." },
    { kind: "read", title: "The way back gives heat", body: [
      "If water cools when molecules leave, it should warm up when they come back, and it does. A molecule of water vapor, which is just water in the form of a gas, gets pulled in as it comes near the surface. It speeds up like a falling stone, and when it hits, it shares that speed with the molecules around it.",
      "That's a big part of why steam burns are so bad. When a gram of steam touches your skin, it first turns into a gram of hot water, and that step alone gives off about eight times as much heat as the hot water then does while it cools down to the temperature of your skin.",
    ] },
    { kind: "read", title: "A bar that only a few can clear", body: [
      "How many molecules are fast enough to escape? Very few, it turns out. We can measure their energies in electronvolts (eV), a unit small enough for single molecules. At room temperature a molecule's energy of motion is about 0.04 eV on average, and getting out of water takes about 0.45 eV. That's more than ten times the average, so a molecule needs a whole series of lucky knocks to get there.",
      "When the bar is that high, a little warmth makes a big difference. Think of the men in a country where the average height is 175 centimeters. Only about 1 in 5,600 is taller than 2 meters. Now suppose everyone grew by just 2 percent. You'd hardly notice it on the street, but there would be about seven times as many men over 2 meters. Far from the average there are so few people that a small shift changes their number a lot. The drawing shows just that end of the crowd, before in blue and after in gold.",
      "It's the same with water. Going from 20 to 30 °C raises the temperature by only 3 percent, from 293 K to 303 K, but the number of molecules with 0.45 eV nearly doubles.",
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
      "This graph shows how the share of molecules with enough energy to escape grows with temperature. Everything is compared with 100 °C, so the curve reaches 1 there, and a height of 0.5 means half as many as at 100 °C.",
      "The slider sets the bar, the energy a molecule needs to escape. Start with 0.45 eV, which is about right for water, and then try other values.",
    ], demo: { plot: "arrhenius" },
      saw: "At 20 °C only a few percent as many molecules can escape as at 100 °C. A modest rise in temperature makes a huge difference, because the ones that escape all come from the fast end of the crowd. The higher you set the bar, the steeper the curve gets." },
    { kind: "ask", question: "A jar half full of water is tightly closed. For months the water level does not move. What are the molecules doing?", answer: 1, options: [
      { text: "None leave the water, because the lid stops them", why: "The lid is far above the surface, and a molecule that's about to leave can't know it's there." },
      { text: "Huge numbers leave and return, at equal rates", why: "Right. This is called equilibrium. It looks as if nothing is happening, but really two busy flows are canceling each other." },
      { text: "They stopped once the air was full", why: "They never stop. The jiggling depends on the temperature, and the jar is as warm as it was before." },
    ] },
    { kind: "ask", question: "You climb out of a pool on a warm but windy day and shiver. Why does the wind make it so much worse?", answer: 2, options: [
      { text: "Wind is colder than the still air around it", why: "It's the same air, just moving, and a thermometer shows the same temperature in the wind as out of it. Someone dry would hardly shiver there." },
      { text: "It presses the cold water into your skin", why: "The push of a breeze is tiny, and pressing on water doesn't make it colder anyway." },
      { text: "It carries off the molecules that have escaped", why: "Right. The water on your skin keeps losing its fastest molecules. In still air many of them would come back and return their energy, but the wind takes them away. That's also why you blow on hot soup." },
    ] },
    { kind: "ask", question: "Damp air over warm ground rises. Higher up the pressure is lower, so the rising air swells and pushes the air around it outward. After a while a cloud of tiny water drops appears in it. Why?", answer: 1, options: [
      { text: "Up there the cold of space is near, and it chills the rising air", why: "Many clouds are only a kilometer or two up, which is hardly any closer to space than you are. Look at what the rising air itself is doing: it's pushing something outward." },
      { text: "Swelling cools the air, so its water molecules stick together", why: "Right. It's like a gas pushing out a piston, which makes the gas colder. Slower water molecules stick when they meet, usually on a speck of dust, and once more of them stick than break loose, a drop grows." },
      { text: "The low pressure squeezes the water out of the air", why: "Lower pressure means less squeezing, not more. The water molecules actually end up farther apart, so something else must be making them stick when they meet." },
    ] },
    { kind: "read", title: "Air in water, fizz in soda", body: [
      "Water isn't the only thing that crosses the surface. Air is almost entirely oxygen and nitrogen, and a few of those molecules are always getting in among the water molecules and wandering around there. That's the oxygen fish breathe. And just like before, some are going in while others are coming out.",
      "You can see this in a glass of tap water left out overnight, when little bubbles show up on the inside of the glass. The water was cold when it came out of the tap. As it warms up, the air molecules in it jiggle harder, so more of them break out than get in, and the bubbles are that air.",
      "Soda does the same thing in a hurry. It's bottled under carbon dioxide at high pressure, so lots of those molecules hit the surface each second and lots of them go in. When you open the bottle, that pressure is gone. The molecules in the soda keep leaving as fast as before, but now hardly any are coming back, so it fizzes.",
    ] },
    { kind: "read", title: "Salt in water", body: [
      "Solids can dissolve in water too, and salt does it in an interesting way. A grain of salt is a crystal built from two kinds of atoms, sodium and chlorine, that alternate like the squares of a chessboard, only in three dimensions. What holds them together is electric charge. Charge comes in two kinds, positive and negative. Opposite kinds attract and like kinds repel.",
      "Every atom has both kinds inside it: a positive core and, around it, light negative particles called electrons. Normally the two balance exactly, so you don't notice any charge from outside. But a sodium atom holds one of its electrons only loosely, and a chlorine atom has room for one more. So in salt each sodium has given an electron to a chlorine. That leaves the sodium positive and the chlorine negative.",
      "An atom with a charge like that is called an ion, and when chlorine becomes an ion we call it chloride.",
    ] },
    { kind: "read", title: "Nobody's partner", body: [
      "In water you can point at one molecule and say which atoms belong to it. In salt you can't. Each ion has six neighbors of the opposite kind, one on each side, and it doesn't belong to any one of them more than the others. (The drawing shows a single layer, so you see four of the six. The other two are in front of the page and behind it.) The whole grain just hangs together.",
      "But like charges repel, so why doesn't the grain burst? Look at who's closest. An ion's nearest neighbors, on the orange lines, are all of the opposite kind, and the ones like itself are farther away, across the corners. Charges act more strongly the closer they are, so the attraction wins.",
    ], sketch: { after: 1, ...SALT } },
    { kind: "read", title: "How water takes salt apart", body: [
      "If the attraction is that strong, how can plain water pull the grain apart? The answer is that a water molecule is a little lopsided. Its oxygen draws the electrons toward itself, so the oxygen side is slightly negative and the hydrogen side is slightly positive.",
      "That lets water grab both kinds of ion. When you drop salt in water, the molecules crowd around it. They turn their oxygen side, blue in the drawing, toward the positive sodium ions and their hydrogen side toward the negative chloride ions, and they pull the ions loose one at a time. That's what dissolving is.",
      "One water molecule could never do it alone, but many of them pull at once, and they start at the corners and edges, where an ion has fewer neighbors holding on to it. Once an ion is loose, it's surrounded by a coat of water molecules, and that keeps the other ions from getting close enough to grab it back.",
    ], sketch: {
      after: 2, kind: "free", shows: "Two ions with water molecules around them",
      parts: [{ dot: [-2.5, 0], sign: "+", size: 1.6, name: "sodium" }, ...coat(-2.5, 1.35, 0, "sodium"), { dot: [2.5, 0], sign: "−", size: 2.6, name: "chloride" }, ...coat(2.5, 1.65, 180, "chloride"), { text: "sodium", at: [-2.5, 2.6], name: "sodium" }, { text: "chloride", at: [2.5, 2.6], name: "chloride" }],
      alt: "Two ions with water molecules around them. Around the plus ion, sodium, all molecules turn their oxygen inward. Around the minus ion, chloride, they turn their two hydrogens inward.",
    } },
    { kind: "work", title: "When the water is full", body: [
      "If you keep adding salt, at some point no more seems to dissolve. This is two-way traffic again: ions leave the crystal, and ions drifting in the water bump into it and stick. Let's make up some easy numbers. Say 100 ions leave the crystal every second, and one in ten of the ions in the water comes back each second.",
    ], lines: [
      { do: "At the start: 100 leave, 0 return", why: "There are no ions in the water yet, so none can come back." },
      { do: "200 in the water: 100 leave, 20 return", why: "One in ten of 200 is 20. The salt is still dissolving, but the water now gains only 80 ions a second.", ask: "After a while 200 ions drift in the water. How many come back each second?" },
      { do: "1,000 in the water: 100 leave, 100 return", why: "Now the two flows are equal. We say the water is saturated, and any extra salt just lies on the bottom. In 100 grams of real water that happens at about 36 grams of salt.", ask: "How many ions must be in the water before it stops getting saltier?" },
      { do: "Half the water gone: 100 leave, 200 return", why: "If water evaporates, the same ions are crowded into half the space, so they run into the crystal twice as often. More stick than leave, and the crystals grow. That's how we get sea salt." },
    ], end: "Nothing ever tells the salt to stop dissolving. The return traffic just grows until it catches up, just like the water under its lid." },
    { kind: "read", title: "Does hot water hold more?", body: [
      "You might expect hot water to dissolve more of anything, but our picture doesn't promise that. Warming the water makes ions leave the crystal faster, and it also makes them come back faster. What matters is which flow gains more.",
      "Sugar dissolves much better in hot water: 100 grams of water hold 200 grams of sugar at 20 °C and nearly 500 at 100 °C. Table salt hardly changes, from 36 grams at 20 °C to 39 at 100 °C, and a few salts even dissolve less in hot water than in cold.",
    ] },
    { kind: "read", title: "Going deeper: which flow gains more?", body: [
      "What decides it is something we've already seen in evaporation. When molecules need a lot of energy to get over a bar, a little warmth helps a lot, and the higher the bar, the more it helps.",
      "Here both directions have a bar. To leave the crystal, a molecule has to tear itself away from its neighbors. To go back, it has to shed its coat of water molecules. For sugar, leaving takes more energy than going back, so warmth helps the flow out more, and hot water holds much more sugar.",
      "For table salt the two bars are almost the same height, so warming changes very little. And in some salts the ions are held so tightly by the water that going back is the harder direction. Those salts dissolve less when the water is hot.",
    ] },
    { kind: "ask", question: "You chip a corner off a salt crystal and leave it for weeks in a closed jar of saturated salt water. Its weight stays the same, but the chipped corner slowly fills in. How can that be?", answer: 0, options: [
      { text: "Ions keep leaving and joining, but not at the same spots", why: "Right. Balance only means that the totals are equal. Ions at rough places are held loosely and leave more easily, and arriving ones stick best where the pattern has a gap. Small changes in the room's temperature speed it up." },
      { text: "Nothing leaves or joins, but the crystal stretches to fill the gap", why: "The ions in a crystal keep fixed distances, so it can't stretch like dough. The shape can only change if ions move from one place to another." },
      { text: "The crystal is growing, so the scale must be wrong", why: "To grow, it would need more ions arriving than leaving, and in saturated water the two are equal." },
    ] },
    { kind: "read", title: "When atoms change partners", body: [
      "Until now the molecules have moved around but stayed whole. In a chemical reaction the atoms themselves change partners, and that's what happens when something burns.",
      "Take charcoal, which is mostly carbon, written C. The oxygen in the air comes in pairs of atoms, written O₂, where the small 2 means two of them. Carbon and oxygen attract each other very strongly. When they get close enough they snap together, like a magnet and a nail, and the energy of that rush leaves the new molecule moving and shaking violently.",
      "If there's plenty of oxygen, each carbon ends up with two, and you get carbon dioxide, CO₂. If oxygen is short, you also get molecules with only one, called carbon monoxide, CO, which is a poisonous gas. The drawing shows both. If you count the atoms before and after, you'll find that none are lost and none are new.",
    ], sketch: {
      after: 3, kind: "free", shows: "Carbon and oxygen before and after they join",
      parts: [
        ...joined(0, 1.35, "C", "", "plenty"), { text: "+", at: [1, 1.35], name: "plenty" }, ...joined(2, 1.35, "OO", "O₂", "plenty"), { arrow: [[3.9, 1.35], [5.3, 1.35]], tone: "orange", name: "plenty" }, ...joined(6.3, 1.35, "OCO", "CO₂", "plenty"),
        ...joined(-0.9, -1.35, "CC", "", "short"), { text: "+", at: [1, -1.35], name: "short" }, ...joined(2, -1.35, "OO", "O₂", "short"), { arrow: [[3.9, -1.35], [5.3, -1.35]], tone: "orange", name: "short" }, ...joined(6, -1.35, "CO", "CO", "short"), ...joined(8.2, -1.35, "CO", "CO", "short"),
      ],
      alt: "Two rows, each with balls for the atoms before and after an arrow. Above, one carbon and a pair of oxygens become one molecule with the carbon between the two oxygens, carbon dioxide. Below, two carbons and a pair of oxygens become two molecules of one carbon and one oxygen each, carbon monoxide. In each row there are as many balls of each kind after the arrow as before it.",
    } },
    { kind: "read", title: "What a flame is", body: [
      "It costs energy to tear atoms away from their old partners, and you get energy back when they rush to the new ones. When charcoal burns you get back far more than you paid. Each new CO₂ molecule ends up with about a hundred times the energy of ordinary jiggling at room temperature.",
      "It doesn't keep that energy to itself. It knocks into its neighbors and gets them moving faster too, and that's the heat of the fire. When gas and soot get hot enough they glow, and that's the flame. (Soot is tiny specks of carbon that haven't burned yet. They glow for the same reason the wires in a toaster do.)",
    ] },
    { kind: "work", title: "Going deeper: where the heat of a fire comes from", body: [
      "A hundred times the energy of ordinary jiggling is a lot, so let's check where it comes from.",
      "Before the fire, each carbon was attached to other carbons and each oxygen was in a pair. Pulling them away from those partners costs energy, and joining the new ones gives energy back. Chemists have measured both, so we can do the accounting for a single new molecule, in electronvolts.",
    ], lines: [
      { do: "Cost: 7.4 eV for the carbon", why: "One carbon atom has to be torn out of the lump, and its neighbors hold on to it tightly." },
      { do: "Cost: 5.2 eV for the oxygen", why: "We need two single oxygen atoms, so one O₂ has to be split." },
      { do: "Gain: 16.7 eV", why: "Now the carbon and the two oxygens rush together. They attract each other so strongly that they're moving extremely fast when they meet.", ask: "The new partners pull harder than the old ones did. So will this number be larger or smaller than the two costs together?" },
      { do: "16.7 − 7.4 − 5.2 = 4.1 eV", why: "We got back more than we paid. What's left stays in the new molecule as violent motion." },
      { do: "4.1 ÷ 0.04 ≈ 100", why: "To see how much that is, compare it with the 0.04 eV of ordinary jiggling at room temperature. It's about a hundred times as much." },
    ], end: "So the heat of a fire wasn't stored in the charcoal alone, or in the oxygen alone. You get it because the new partners attract each other more strongly than the old ones did." },
    { kind: "read", title: "Why charcoal waits for a match", body: [
      "If burning gives off so much energy, why doesn't a bag of charcoal burst into flames in the garage? Because the atoms first have to be shaken loose from their old partners. They don't have to pay the full cost up front, since the new partners start pulling while the old ones are still letting go. But there's still a bar to clear, like the one for molecules leaving the water, and at room temperature almost none of them have enough energy.",
      "The drawing shows it as a hill, where height means energy. A match gets the first few atoms over the top, and on the other side they drop to a place much lower than where they started. That drop is the heat. Each new CO₂ then knocks its neighbors hard enough to get some of them over the hill too, and from then on the fire keeps itself going.",
    ], sketch: {
      after: 1, kind: "curves", x: [0, 10], y: [0, 7.4], names: ["", "energy"], land: true, ball: { x: 2.4 }, levels: [{ y: 4.52, from: 2.4, to: 9.4, name: "start", tone: "quiet" }],
      curves: [{ of: "0.6 + 3.9 / (1 + exp(2.6 (x - 6))) + 1.85 exp(-((x - 4.8) / 0.95)^2) + 1.6 exp(-x / 0.5) + exp(1.8 (x - 10))", tone: "gold", name: "hill" }],
      also: [{ arrow: [[4.72, 4.52], [4.72, 6.2]], tone: "orange", label: "bar", side: "above", name: "bar" }, { arrow: [[8, 4.52], [8, 0.65]], tone: "blue", label: "heat", side: "right", name: "heat" }, { text: "old partners", at: [1.75, 2.4] }, { text: "CO₂", at: [8, -0.5], plain: true }],
      alt: "A landscape of energy. A ball lies in a high valley, marked old partners. To its right is a hill, the bar. Behind the hill the land drops to a second valley, marked CO₂, which lies much deeper than the first. The drop from the first valley to the second is marked heat.",
    } },
    { kind: "read", title: "Same atoms, another smell", body: [
      "You might think that a molecule is completely described once you've listed its atoms and said which is joined to which. But the smells of spearmint and caraway come from two molecules with exactly the same atoms, joined in exactly the same order. The only difference is that one is the mirror image of the other, like a left glove and a right glove.",
      "Your nose can tell them apart because the large molecules in it that catch smells are like hands. A left glove doesn't fit a right hand, and in the same way the spearmint molecule fits some of them and its mirror image fits others. So the arrangement of the atoms matters just as much as which atoms there are.",
    ] },
    { kind: "ask", question: "Which of these is a chemical reaction?", answer: 0, options: [
      { text: "A nail rusting", why: "Right. Iron atoms join with oxygen and make a new substance." },
      { text: "Ice melting", why: "The molecules are still water. Only their arrangement has changed." },
      { text: "Sugar dissolving in tea", why: "The sugar molecules separate and spread out, but each one is still sugar." },
    ] },
    { kind: "ask", question: "A pot of water has been boiling for ten minutes. What is inside the big bubbles that rise from the bottom?", answer: 2, options: [
      { text: "Air", why: "Some air does come out, in small bubbles during the first few minutes of heating. After ten minutes nearly all of it is gone, and the pot is still bubbling." },
      { text: "Hydrogen and oxygen", why: "For that, the molecules themselves would have to break. That takes about seven times as much energy as turning water into steam, and a stove can't do it. That's lucky, because a mixture of those two gases explodes." },
      { text: "Water vapor", why: "Right. The bubbles are full of whole water molecules that have let go of each other. Boiling changes how the molecules are arranged, not what they are." },
    ] },
    { kind: "read", title: "How do we know?", body: [
      "I've been talking about atoms as if we could see them. But they're thousands of times too small for an ordinary microscope, so why should you believe any of this? Because many separate clues all point to the same answer. We'll look at five.",
      "The first one comes from chemistry. Around 1800, people noticed that substances always combine in fixed proportions by weight, as if they came in whole pieces. Water is a good example. When hydrogen burns, it joins with oxygen, and what you get is water.",
    ] },
    { kind: "work", title: "Hydrogen and oxygen on the scale", body: [
      "Suppose we mix the two gases in a strong, closed bottle, light them with a spark, and weigh what comes out.",
    ], lines: [
      { do: "1 g hydrogen + 8 g oxygen: 9 g water", why: "With these amounts both gases get used up completely, and all of their weight is in the water." },
      { do: "2 g hydrogen + 8 g oxygen: 9 g water again", why: "The second gram of hydrogen is left over, because there was no oxygen for it to join. You always need 8 times as much oxygen as hydrogen by weight, and anything extra stays behind.", ask: "Now take 2 grams of hydrogen, but no more oxygen than before. Will there be more water?" },
      { do: "2 slices of bread + 1 slice of cheese: 1 sandwich", why: "You know this from the kitchen. A third slice of bread doesn't get you a second sandwich. That's what happens when things are put together from whole pieces. Soup is different, because you can always stir in a little more of anything." },
      { do: "2 hydrogens + 1 oxygen: 1 molecule of water", why: "Water behaves like the sandwich. If it were like soup, any mixture of the two gases would turn into water with nothing left over." },
    ], end: "So fixed proportions are what you'd expect to see on a scale if matter comes in whole pieces." },
    { kind: "work", title: "Going deeper: which atom is heavier?", body: [
      "Nobody could put a single atom on a scale. But the same experiment can tell us how much heavier an oxygen atom is than a hydrogen atom, if we measure the gases in liters as well as in grams.",
    ], sketch: {
      after: 1, kind: "free", shows: "Two liters of hydrogen and one liter of oxygen",
      parts: [...liter(0, 0.16, "gold", "hydrogen"), ...liter(2.7, 0.16, "gold", "hydrogen"), ...liter(6.1, 0.24, "blue", "oxygen"), { text: "2 liters of hydrogen", at: [2.55, 3], name: "hydrogen" }, { text: "1 liter of oxygen", at: [7.3, 3], name: "oxygen" }, { text: "+", at: [5.6, 1.25] }, { text: "weighs 1", at: [2.55, -0.5], name: "weights" }, { text: "weighs 8", at: [7.3, -0.5], name: "weights" }],
      alt: "Three equal boxes, one liter each. Two hold hydrogen and one holds oxygen. In every box there are four molecules, and each molecule is a pair of atoms. So there are 16 hydrogen atoms and 8 oxygen atoms.",
    }, lines: [
      { do: "2 liters of hydrogen use up 1 liter of oxygen", why: "When you measure the gases by volume, you get simple whole numbers again.", point: ["hydrogen", "oxygen"] },
      { do: "2 hydrogens join with 1 oxygen", why: "The gas rule says that at the same pressure and temperature, n has to be the same too. So a liter of either gas holds the same number of molecules (four in each box of the drawing). Both gases come in pairs, H₂ and O₂, so there are two hydrogen atoms for every oxygen atom.", point: ["hydrogen", "oxygen"] },
      { do: "8 g of oxygen for 1 g of hydrogen", why: "This is what we found on the scale.", point: ["+weights"] },
      { do: "One oxygen atom weighs as much as 16 hydrogens", why: "Put the two together. Each oxygen atom weighs 8 times as much as the two hydrogens that go with it, so it weighs 16 times as much as one of them.", ask: "There are only half as many oxygen atoms, and still they weigh 8 times as much. How much heavier is a single one?", point: ["weights", "oxygen"] },
    ], end: "Chemists compared the weights of nearly all the atoms this way, long before anyone could say what a single one weighs in grams." },
    { kind: "read", title: "Drawn before anyone could look", body: [
      "The second clue is even more impressive. Just from the way substances react, chemists worked out which atom is joined to which inside a molecule, long before anyone could look.",
      "Here's how that kind of detective work goes. A molecule of alcohol, the kind in wine, has two carbons, one oxygen and six hydrogens. If you drop a bit of sodium metal into it, hydrogen comes off. But no matter how much sodium you add, each molecule gives up only one of its six hydrogens. So one hydrogen must be attached differently from the other five. It's the one on the oxygen, orange in the drawing.",
      "Collect enough hints like that, and in the end only one arrangement fits them all. The long names of chemicals are really those arrangements put into words, which is why they get so long.",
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
      "For the third clue, put some very fine specks in water and look at them through a microscope. They never stop trembling. This is called Brownian motion, and it happens because water molecules are hitting the specks from all sides, but never quite evenly. For a boat the difference is far too small to matter. A speck a thousandth of a millimeter wide is so light that it gets pushed a little one way, then a little another way, and it wanders around.",
      "If water were perfectly smooth, the speck would just sit there. And if its molecules were bigger and there were fewer of them, the speck would wander farther. So by measuring how far it wanders, you can work out how many molecules there are.",
      "Einstein figured out the connection in 1905, and Jean Perrin's measurements soon matched it. Measurements like his are how we know numbers like the one for our drop of water, more than a thousand billion billion molecules.",
    ] },
    { kind: "read", title: "Spots from X-rays", body: [
      "The fourth clue shows us how the atoms are lined up. If you send X-rays through a crystal, you get a pattern of spots on the other side.",
      "X-rays are a kind of light our eyes can't see, and light is a wave. The waves coming from all the rows of atoms add up in a few directions and cancel in the others, and that makes the spots. The closer together the rows are, the farther apart the spots. So you can measure the picture and work out the distances inside the crystal. We'll see how in the lessons on diffraction and crystals.",
      "In a grain of salt, neighboring ions turn out to be 0.28 nanometers apart. In magnesium oxide, which has the same pattern, it's 0.21, and in potassium chloride it's 0.31. So atoms don't differ much in size, even though the heaviest ones in nature weigh more than 200 times as much as hydrogen. X-rays also showed that the chemists had drawn their molecules correctly.",
    ] },
    { kind: "read", title: "A finger for atoms", body: [
      "The fifth clue is the most direct one. Today there's a kind of microscope that feels its way across a surface, atom by atom, with a needle that ends in a single atom.",
      "It works a little like a finger reading Braille. The needle moves along just above the surface and always keeps the same gap, so it has to rise over each atom and dip between them. Record those ups and downs, row after row, and you get a picture with a bump for every atom.",
      "Scales, chemical reactions, trembling specks, X-ray spots and a needle have almost nothing to do with each other. If atoms weren't real, it would be very hard to explain why they all tell the same story.",
    ], sketch: {
      after: 2, kind: "free", shows: "A needle above a row of atoms",
      parts: [
        ...balls([0, 2, 4, 6, 8].map((x): Place => [x, 0]), 2, "blue", "atoms"), ...[0, 2, 4, 6, 8].map((x): Part => ({ arc: [x, 0], r: 2, from: x === 8 ? 40 : 60, to: x === 0 ? 140 : 120, dash: true, tone: "orange", weight: "normal", name: "way" })),
        { line: [[4.5, 2.1], [3.87, 4], [5.37, 4], [4.74, 2.1]], closed: true, fill: true, tone: "gold", weight: "thin", label: "needle", side: "right", name: "needle" }, ...balls([[4.62, 1.9]], 0.5, "orange", "needle"),
        { line: [[4.31, 0.95], [4.54, 1.66]], tone: "purple", weight: "thick", label: "gap", side: "left", name: "gap" },
      ],
      alt: "A row of five atoms seen from the side. Above it a needle with a single atom at its tip. A dotted line shows the path of the tip: it rises over each atom and sinks between two, always at the same distance from the nearest atom.",
    } },
    { kind: "ask", question: "In one gas, 12 grams of carbon are joined with 16 grams of oxygen. In another, 12 grams of carbon are joined with 32 grams of oxygen. No gas is found in between. What does that suggest?", answer: 1, options: [
      { text: "Carbon can only hold oxygen when it is hot", why: "These numbers don't say anything about temperature. Look at how 16 and 32 compare." },
      { text: "Oxygen joins in whole pieces: one per carbon, or two", why: "Right. The first gas is CO and the second is CO₂. It has twice as many oxygen atoms, so exactly twice the weight of oxygen." },
      { text: "The measurements were not careful enough to find the ones in between", why: "More careful measurements only made people more certain that the ratio is exactly 2." },
    ] },
    { kind: "read", title: "Every rule comes with a limit", body: [
      "Atoms are real, then, and we have some good rules for what they do. So why not just write down all the laws of physics and be done with it? There are two reasons.",
      "The first is that we don't know them all. What we have are very good approximations, answers that are close to right but not exactly right, and we keep finding out where they fail. You've already met one: the gas rule works for a thin gas and is a little off for a crowded one.",
      "The second is that the most exact laws we have use ideas and mathematics that take years to get used to. So this course will often start with a simple rule that's nearly right, and then tell you where it stops working.",
    ] },
    { kind: "read", title: "Small in numbers, huge in ideas", body: [
      "Sometimes a rule is off by almost nothing and the idea behind it is still completely wrong. A map of your town is flat, and it works perfectly well, because over 1 kilometer the ground curves away by only about 8 centimeters. But a round Earth isn't a slightly corrected flat one. On a round Earth you can keep walking straight ahead and come home from the other side.",
      "The same thing happened in physics with something as simple as adding speeds. If two cars drive toward each other at 30 m/s, each driver should see the other one coming at 30 + 30 = 60 m/s. That's not quite right, but it's off by only about one part in 100 million million. After a whole hour, the distance would be off by about 2 millionths of a millimeter, the width of a few molecules.",
      "Einstein's rule fixes that tiny error, and for cars it gives practically the same numbers. But the idea behind it is wildly different. It says that two clocks moving past each other don't keep the same time.",
    ] },
    { kind: "work", title: "Going deeper: how wrong is a flat map?", body: [
      "Where do those 8 centimeters come from? Imagine a perfectly straight board, 1 kilometer long, lying level so that it touches the ground at your feet. The ground curves away underneath it. We want to know how high the far end is above the ground, and we'll call that height h.",
      "Now draw a line to the center of the Earth from each end of the board. The center is 6,371 kilometers below your feet, so the two lines and the board make a very long, thin triangle.",
    ], sketch: {
      after: 2, kind: "free", shows: "A level board that touches the round Earth", rough: "The board is drawn far too long beside the Earth, and so h is far too large.", points: { center: [0, -6], feet: [0, 0], end: [3.4, 0], ground: [2.96, -0.78] },
      parts: [
        { line: "center feet end", closed: true, fill: true, weight: "none", tone: "gold", name: "triangle" }, { arc: "center", r: 6, from: 48, to: 103, tone: "green", weight: "normal", name: "ground" }, { line: "center feet", tone: "blue", label: "6,371 km", side: "left", name: "down" }, { line: "center ground", tone: "blue", label: "6,371 km", side: "right", name: "far" },
        { line: "ground end", tone: "purple", weight: "thick", label: "h", side: "right", name: "h, far" }, { line: "feet end", tone: "orange", weight: "thick", label: "board, 1 km", side: "above", name: "board" }, { angle: "center feet end", name: "right" }, { dot: "center", label: "center of the Earth", side: "below" },
      ],
      alt: "The center of the Earth and a piece of the ground, which is part of a circle. A level board touches the ground at your feet and ends above the ground. One line runs from the center straight up to your feet and meets the board at a right angle. Another runs from the center to the far end of the board. Its last short piece, from the ground to the board, is h.",
    }, lines: [
      { do: "The sides are 1, 6,371 and 6,371 + h", why: "We'll do everything in kilometers. The line from the far end is a little longer than the other one, because it has to go 6,371 to reach the ground and then h more to reach the board.", point: ["board", "down", "far"] },
      { do: "1² + 6,371² = (6,371 + h)²", why: "The board is level and the line from your feet goes straight down, so they meet at a right angle. That means we can use the Pythagorean theorem: the squares of the two sides at the right angle add up to the square of the third side.", point: ["triangle", "right", "board", "down", "far"] },
      { do: "(6,371 + h)² = 6,371² + 2 × 6,371 × h + h²", why: "To get h out of the parentheses, we multiply the square out. The product 6,371 × h shows up twice.", point: ["far"] },
      { do: "1 = 12,742 × h + h²", why: "Now 6,371² appears on both sides, so it cancels.", point: ["board", "h"] },
      { do: "1 ≈ 12,742 × h", why: "We expect h to be a tiny fraction of a kilometer, and a tiny number squared is far tinier still. So we drop h² and check afterward whether that was fair.", point: ["board", "h"] },
      { do: "h = 1 ÷ 12,742 = 0.0000785 km = 7.85 cm", why: "Dividing by 12,742 gives us h, about 8 centimeters. And h² would be 0.000000006, which is nothing next to the 1 in our equation, so dropping it was fine.", point: ["h"] },
    ], end: "Eight centimeters in a kilometer won't bother anyone looking for the train station. But h grows with the square of the distance, so over 100 kilometers it's 100 × 100 times as much, nearly 800 meters. The same simple rule can be perfect in town and useless on a long trip." },
    { kind: "read", title: "Going deeper: how wrong are the two cars?", body: [
      "The one part in 100 million million comes from a simple rule: multiply the two speeds and divide by the speed of light squared. For the cars the product is 30 × 30 = 900. Light travels 300 million meters a second, and the square of that is 90,000 million million. So the error is 900 ÷ 90,000 million million, which is 1 ÷ 100 million million. We'll see why this is the rule in the lesson on relativity.",
      "At 60 m/s the other car covers 60 × 3,600 = 216,000 meters in an hour, and one part in 100 million million of that is about 2 millionths of a millimeter. For cars you can forget about it. But for two particles flying at almost the speed of light, the same rule gives an error close to 1, which is 100 percent. Simply adding the speeds then gives you nearly twice the true answer.",
    ] },
    { kind: "read", title: "Guess, then check", body: [
      "If even our best rules are approximations, how do we decide what to believe? We guess, using imagination and hints from experience, and then we check the guess by experiment. Some physicists mostly guess and others mostly check, and neither group gets very far without the other.",
      "Atoms are a perfect example. For two thousand years they were only a guess, with smart people on both sides. And the trembling specks had been watched for almost eighty years before Einstein's idea told people what to measure. It took the guess and the check together to settle it.",
    ] },
    { kind: "read", title: "Are you only atoms?", body: [
      "One guess has worked out especially well. As far as anyone can tell, everything living things do is done by atoms, and those atoms follow the same rules as the ones in a drop of water. How they manage it is something we only partly understand.",
      "Does that make you just a pile of atoms? Think about letters. Print the same two letters over and over and you get something like wallpaper, and a salt crystal is like that. But arrange the same alphabet in an order that never quite repeats, and you can write every story ever told. The atoms in your body are arranged in that second way, and on top of that they're always moving and changing places.",
      "So calling a person “only atoms” is a bit like calling a library “only letters”. It's true, but it leaves out the arrangement, and the arrangement can do amazing things. One of them is reading this sentence.",
    ] },
  ],
  recap: [
    "Everything is made of atoms, and they never stop moving. Neighbors attract when they're pulled apart a little and repel when they're pushed too close.",
    "Temperature tells us how vigorously atoms jiggle. Pressure is atoms hitting a surface.",
    "Squeezing a gas quickly heats it. Letting it push something outward cools it.",
    "Solid, liquid and gas are the same molecules, arranged differently.",
    "Evaporation and dissolving are two-way traffic. Balance means the flows are equal, not that nothing moves.",
    "Chemical reactions change which atoms are joined together, and they can give off heat.",
    "Every law we know is an approximation, tested by experiment.",
    "Living things are made of the same atoms as everything else. The arrangement makes the difference.",
  ],
};
