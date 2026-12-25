import type { Part, Tone } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

type Place = [number, number];
type Space = [right: number, away: number, up: number];
const list = <T>(count: number, make: (i: number) => T): T[] => Array.from({ length: count }, (_, i) => make(i));
const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180), sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180);
const polar = (r: number, degrees: number): Place => [r * cos(degrees), r * sin(degrees)];
const box = (left: number, low: number, right: number, high: number): Place[] => [[left, low], [right, low], [right, high], [left, high]];
/** a and b, each so many times, added up. */
const mix = (a: Space, p: number, b: Space, q: number): Space => [p * a[0] + q * b[0], p * a[1] + q * b[1], p * a[2] + q * b[2]];
/** A place on a ball of radius 1: degrees north of its equator, and degrees around. −90 is in front. */
const globe = (north: number, around: number): Space => [cos(north) * cos(around), cos(north) * sin(around), sin(north)];
const TOP: Space = [0, 0, 1], MIDDLE: Space = [0, 0, 0];
const cross = (a: Space, b: Space): Space => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** The direction in which one leaves a for b on the ball. */
const toward = (a: Space, b: Space): Space => {
  const same = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  return mix(b, 1 / Math.sqrt(1 - same * same), a, -same / Math.sqrt(1 - same * same));
};
/** The bug's straight line from a to b over the ball, a piece of a great circle. */
const overBall = (a: Space, b: Space): Space[] => {
  const far = (Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) * 180) / Math.PI;
  return list(25, (i) => mix(a, cos((far * i) / 24), toward(a, b), sin((far * i) / 24)));
};
/** The angle at a corner of a triangle on the ball, between the ways to a and to b. */
const corner = (at: Space, a: Space, b: Space, look: { tone?: Tone; name?: string; out?: number } = {}): Part => ({ angle: [mix(at, 1, toward(at, a), 1), at, mix(at, 1, toward(at, b), 1)], ...look });
/** The mark of the angle between the ways to a and to b, drawn on the ball itself, so that it ends on bent sides. */
const mark = (at: Space, a: Space, b: Space, far: number, look: { tone?: Tone; name: string }): Part => ({ line: overBall(toward(at, a), toward(at, b)).map((way) => mix(at, cos(far), way, sin(far))), ...look });
/** The ball itself with its equator, seen from the front and a little from above. */
const ball = (tone: Tone = "blue"): Part[] => [{ circle: [0, 0], r: 1, fill: true, tone, name: "ball" }, { arc: MIDDLE, r: 1, from: 180, to: 360, around: TOP, tone: "quiet", weight: "thin", name: "equator" }];
const HERE = globe(13, -153), THERE = globe(-24, -52);
/** The ends of the rulers of the bug on the tray. Near the candle they are longer. */
const RULERS: Place[] = [[-0.92, 0.5], [-0.68, 0.42], [-0.37, 0.33], [0, 0.3], [0.37, 0.33], [0.68, 0.42], [0.92, 0.5]];
/** A saddle: up in front and behind, down at both sides. */
const saddle = (x: number, y: number): Space => [x, y, 0.55 * (y * y - x * x)];
const LOWER = globe(-22, -152), OTHER = globe(-14, -28), UPPER = globe(48, -108), FOOT = overBall(LOWER, OTHER)[11];
/** A triangle with three equal sides around (x, 0), as a flat map with true angles shows it. Each side leaves its corner by so many degrees farther out than a straight one. */
const bent = (x: number, more: number): Place[] => [90, 210, 330].flatMap((at) => list(12, (i): Place => {
  const [a, b] = [polar(1.25, at), polar(1.25, at + 120)], t = i / 12, half = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, along = (2 * t - 1) * half;
  const out = more ? Math.sign(more) * (Math.sqrt((half / sin(more)) ** 2 - along ** 2) - half / Math.abs(Math.tan((more * Math.PI) / 180))) : 0;
  return [x + a[0] + (b[0] - a[0]) * t + out * cos(at + 60), a[1] + (b[1] - a[1]) * t + out * sin(at + 60)];
}));
const PAPER: Place[] = [[-0.85, 0.35], [1, 0.45], [-0.25, 1.65]];
/** A closed box around x with someone in it, and with a stone at the left and a feather at the right. */
const room = (x: number, things: string): Part[] => [
  { line: box(x - 1.5, 0, x + 1.5, 3.6), closed: true, fill: true, tone: "gold", weight: "thick", name: "box" }, { thing: "person", at: [x, 0.05], size: 0.85 }, { dot: [x - 0.95, 2.2], size: 1.7, tone: "ink", name: things },
  { line: [[x + 0.72, 2.1], [x + 0.85, 2.36], [x + 1.18, 2.42], [x + 1.05, 2.14]], closed: true, smooth: true, fill: true, tone: "ink", weight: "thin", name: things }, { line: [[x + 0.62, 1.98], [x + 1.1, 2.36]], weight: "thin", name: things },
];
/** A place around the center of the Earth, which lies 3.2 below the zero of the sketch. */
const earth = (r: number, degrees: number): Place => [r * cos(degrees), r * sin(degrees) - 3.2];
/** A cubic meter with four rows of grains, so many in each. */
const dust = (across: number): Part[] => [{ line: box(0, 0, 3.2, 3.2), closed: true, fill: true, tone: "gold", name: "box" }, ...list(4 * across, (i): Part => ({ dot: [((i % across) + 0.5) * (3.2 / across), 0.4 + 0.8 * Math.floor(i / across)], tone: "orange", size: across === 5 ? 1.4 : 1.12, name: "grains" }))];
/** A ring of dust in a wave of curvature, and two tubes at right angles that change along with it. */
const stretched = (wide: number, high: number): Part[] => [
  { circle: [0, 0], r: 1, dash: true, tone: "quiet", name: "before" }, { circle: [0, 0], r: [wide, high], tone: "blue", name: "ring" }, { line: [[0, 0], [wide, 0]], tone: "orange", weight: "thick", name: "tubes" }, { line: [[0, 0], [0, high]], tone: "orange", weight: "thick", name: "tubes" }, { dot: [0, 0], size: 1.4 },
];
/** Three round sheets through the middle of a ball. Each is drawn as four quarters, from the farthest to the nearest. */
const SHEETS = { turn: 28, lift: 24 };
const sheets = ([[[1, 0, 0], [0, 1, 0], "gold", "xy"], [[1, 0, 0], [0, 0, 1], "blue", "xz"], [[0, 1, 0], [0, 0, 1], "orange", "yz"]] as [Space, Space, Tone, string][]).flatMap(([a, b, tone, name]) => list(4, (quarter) => {
  const edge = list(16, (i) => mix(a, cos(90 * quarter + 6 * i), b, sin(90 * quarter + 6 * i))), [x, y, z] = edge[7];
  return { near: (x * sin(SHEETS.turn) - y * cos(SHEETS.turn)) * cos(SHEETS.lift) + z * sin(SHEETS.lift), part: { line: [MIDDLE, ...edge], closed: true, fill: true, tone, weight: "thin", name } as Part };
})).sort((one, two) => one.near - two.near).map(({ part }) => part);
const WEST = globe(0, -135), EAST = globe(0, -45);
/** Four sides of 55 degrees each over the ball, with a turn to the right by a right angle after each. */
const square = (() => {
  let at = globe(-24, -104), way: Space = [-sin(-24) * cos(-104), -sin(-24) * sin(-104), cos(-24)];
  return list(4, () => {
    const side = list(16, (i) => mix(at, cos((55 * i) / 15), way, sin((55 * i) / 15)));
    const end = side[15], ahead = mix(at, -sin(55), way, cos(55));
    [at, way] = [end, cross(ahead, end)];
    return side;
  });
})();

export const LESSON = lesson("curved-space", "Curved space", "How would a bug know that its world is round?", "Learn Einstein's gravity through bugs on a sphere, the missing millimeters inside the Earth, falling boxes, clocks that run faster upstairs, and why a thrown ball takes the path it takes.", 122, [
  read("Three kinds of bug",
    "Imagine flat bugs that know nothing of up and down. They can crawl, and they can lay little rulers end to end. One lives on a table. One lives on a ball. One lives on a flat metal tray with a candle under its middle. There everything grows when it gets warm, the bug, its feet and its rulers, all by the same share. So the bug never notices.",
    "Each bug does geometry. First, what is a straight line? For a bug it is the shortest way between two points, the one that takes the fewest rulers. On the table that is what you expect. On the ball it is part of a great circle, a circle as large as the ball allows, like the equator. In the sketch it is dotted. (Pull a thread tight on a globe, and it lies along one.) On the tray it bends a little toward the candle. The rulers there are longer, so fewer of them are needed.",
    { kind: "pair", names: ["The ball", "The warm tray"],
      left: { kind: "free", shows: "A ball with two places on it. The orange line between them is part of a great circle, which is drawn all around the ball", view: { turn: 0, lift: 18 }, parts: [
        ...ball().slice(0, 1), { circle: MIDDLE, r: 1, around: cross(HERE, THERE), tone: "quiet", dash: true, name: "great" }, { line: overBall(HERE, THERE), tone: "orange", weight: "thick", name: "line" }, { dot: HERE, size: 1.3, name: "line" }, { dot: THERE, size: 1.3, name: "line" },
      ] },
      right: { kind: "free", shows: "A tray from above with a candle under its middle. The straight line between two places is dotted. The line that takes the fewest rulers bends toward the candle, and near it the rulers are longer", parts: [
        { line: box(-1.1, -1.1, 1.1, 1.1), closed: true, fill: true, tone: "blue", name: "tray" }, { circle: [0, 0], r: 0.72, fill: true, tone: "gold", weight: "none", name: "warm" }, { circle: [0, 0], r: 0.36, fill: true, tone: "orange", weight: "none", name: "warm" }, { thing: "flame", at: [0, -0.28], size: 0.42 },
        { line: [[-0.92, 0.5], [0.92, 0.5]], dash: true, tone: "quiet", name: "straight" }, { line: RULERS, smooth: true, tone: "orange", weight: "thick", name: "line" },
        ...RULERS.map((at): Part => ({ dot: at, size: 0.8, name: "line" })),
      ] } },
    "Each bug is quite sure that its lines are straight. We see from outside that two of them are not. The question is: can they find out by themselves?"),
  read("Three tests",
    "Yes, they can. Here are three ways.",
    "Walk a square. Go straight for 10 steps, turn right by a right angle, and do that four times. On the table you are back where you began. On the ball you are not. There, straight lines that start out side by side come closer and closer together, as two lines from the equator do on their way to the pole. So the sides of the square do not fit. You see it on the left of the sketch.",
    "Make the sides longer and it gets strange. Start at the North Pole and go straight down to the equator, a quarter of the way around the ball. Turn a right angle and go a quarter of the way along the equator. Turn a right angle again and go straight up. After only three sides you are home.",
    { kind: "pair", names: ["Four equal sides", "Three right angles"],
      left: { kind: "free", shows: "A walk over a ball: four straight sides of the same length, with a turn to the right by a right angle after each. The end lies away from the start", view: { turn: 0, lift: 12 }, parts: [
        ...ball().slice(0, 1), ...square.map((side): Part => ({ line: side, tone: "orange", weight: "thick", name: "walk" })), ...[1, 2, 3].map((i) => corner(square[i][0], square[i - 1][0], square[i][15])),
        { dot: square[0][0], size: 1.5 }, { text: "start", at: [-0.2, -0.79] }, { dot: square[3][15], size: 1.5, label: "end", side: "left" },
      ] },
      right: { kind: "free", shows: "A walk over a ball from the North Pole down to the equator, a quarter of the way along it, and straight up again. At each of the three corners there is a right angle", view: { turn: 0, lift: 24 }, parts: [
        ...ball(), { line: [...overBall(TOP, WEST), ...overBall(WEST, EAST), ...overBall(EAST, TOP)], closed: true, fill: true, tone: "orange", weight: "thick", name: "triangle" }, corner(TOP, WEST, EAST), corner(WEST, TOP, EAST), corner(EAST, TOP, WEST), { text: "pole", at: [0, 1.14], small: true },
      ] } },
    "Add up the angles of a triangle. On the table they make 180 degrees. On the ball they make more. The triangle we just walked, on the right of the sketch, has three right angles, 270 degrees."),
  read("The third test: a circle",
    "Draw a circle. Measure the radius r along the ground, and then measure around. On the table the way around is 2 π r. On the ball it is less. Think of the North Pole as the center and the equator as the circle, as in the sketch. Its radius, for a bug, is the way from the pole down to the equator, over the bulge of the ball. That is longer than the straight way through the inside, from the axis out to the equator. So the bug finds a lot of radius for such a small circle.",
    { kind: "pair", names: ["The ball", "The saddle"],
      left: { kind: "free", shows: "A ball with the North Pole as the center of a circle, which is the equator. The radius r, in orange, runs over the bulge. The dotted line from the axis straight out to the equator is shorter", view: { turn: 0, lift: 24 }, parts: [
        ...ball().slice(0, 1), { circle: MIDDLE, r: 1, around: TOP, tone: "blue", weight: "thick", name: "circle" }, { line: overBall(TOP, globe(0, -25)), tone: "orange", weight: "thick", name: "radius" }, { text: "r", at: [0.3, 0.57], tone: "orange", name: "radius" }, { line: [MIDDLE, globe(0, -25)], dash: true, tone: "ink", name: "inside" }, { line: [MIDDLE, TOP], dash: true, tone: "quiet", name: "axis" }, { dot: TOP, name: "radius" },
      ] },
      right: { kind: "free", shows: "A saddle, up in front and behind and down on both sides, with a circle around its middle that goes up and down. Its radius r is orange", view: { turn: 22, lift: 40 }, parts: [
        ...[-1, -0.5, 0, 0.5, 1].flatMap((c): Part[] => [{ line: list(13, (i) => saddle(c, i / 6 - 1)), tone: "quiet", weight: "thin", name: "saddle" }, { line: list(13, (i) => saddle(i / 6 - 1, c)), tone: "quiet", weight: "thin", name: "saddle" }]),
        { line: list(48, (i) => saddle(...polar(0.8, 7.5 * i))), closed: true, tone: "blue", weight: "thick", name: "circle" }, { line: list(9, (i) => saddle(...polar(i / 10, -30))), tone: "orange", weight: "thick", label: "r", side: "above", name: "radius" }, { dot: MIDDLE, name: "radius" },
      ] } },
    "And the tray? Draw a circle around the candle. Along the radius the rulers are swollen, so only a few fit. Along the cooler rim they are short, and many fit. The bug counts a small radius and a long way around. So here the way around is more than 2 π r.",
    "There is a third shape, the saddle, on the right of the sketch. It curves up in front and behind, and down on both sides. A circle drawn on it goes up and down on its way around, so here too the way around is more than 2 π r.",
    "But back to the tray. As long as everything grows with the heat in the same way, no ruler can tell this bug that the heat is to blame. It should just say: my space is curved. What makes it so is another question."),
  ask("How can a bug tell that it lives on a ball, without ever leaving it?", 1, [
    ["It cannot, since it has no idea of up and down", "It needs no up and down. All it needs is rulers and care."],
    ["By adding up the angles of a big triangle", "Right. No view from outside is needed. It must be big, though. In a small triangle the difference is too small to measure."],
    ["By walking until it comes back to the start", "That happens on a rolled-up sheet of paper too, and the geometry on that is perfectly flat. Coming back says how the world is joined together, not that it is curved."],
  ]),
  graph("The bug draws a circle", "The bug measures the radius of its circle along the ground, and then the distance around. Compare a table, a ball and a saddle. Change the size of the ball and of the circle.", "bugcircle", "For small circles all three lines run together. A small piece of any smooth surface looks flat. For bigger circles the ball gives too little and the saddle too much. On the ball the distance around even shrinks again once you are past the middle. The bigger the ball, the bigger the circle must be before you notice."),
  number("On a ball 40,000 km around, like the Earth, a bug draws a circle around the pole with a radius of 10,000 km, a quarter of the way around the ball. The circle is the equator. How many times the radius is the distance around? (On a table it would be 6.28.)", 4, "times", "The equator is 40,000 km long.", "40,000 ÷ 10,000 = 4, far less than 6.28. From this one number the bug can work out the size of its world."),
  read("How curved is it here?",
    "We want one number for the curvature at a place. Take a triangle on a ball of radius a, and look by how much its angles go over 180 degrees. Call that the extra angle. A small triangle has a small one, a large triangle a large one. So the extra angle alone does not tell how curved the ball is. We must compare it with the size of the triangle.",
    "The rule is: the extra angle is the area of the triangle divided by a². Here the angle is counted in radians, where 180 degrees are π. Let us first test the rule on a triangle that we know, and then see why it must hold for every other one."),
  work("Test it on three right angles", ["Take the triangle from the pole to the equator and back, the golden one in the sketch. Every corner has 90 degrees.",
    { kind: "free", shows: "A ball seen from above its northern half. The triangle from the pole to the equator and back is colored, and it has three right angles. Two more lines from the pole show that four such triangles make the northern half", view: { turn: 0, lift: 34 }, parts: [
      ...ball(), { arc: MIDDLE, r: 1, from: 0, to: 180, around: TOP, dash: true, tone: "quiet", weight: "thin", name: "equator" }, { line: [...overBall(TOP, WEST), ...overBall(WEST, EAST), ...overBall(EAST, TOP)], closed: true, fill: true, tone: "gold", weight: "thick", name: "triangle" },
      ...[45, 135].map((around): Part => ({ line: overBall(TOP, globe(-0.01, around)), tone: "purple", dash: true, name: "others" })), corner(TOP, WEST, EAST, { name: "corners", tone: "orange" }), corner(WEST, TOP, EAST, { name: "corners", tone: "orange" }), corner(EAST, TOP, WEST, { name: "corners", tone: "orange" }),
      { line: [MIDDLE, WEST], dash: true, tone: "ink", label: "a", side: "above", name: "radius" }, { dot: MIDDLE, size: 0.8, name: "radius" },
    ] }], [
    ["Extra angle: 270 − 180 = 90 degrees", "Three times 90, less the 180 of a flat triangle.", point("corners")],
    ["In radians: π/2", "180 degrees are π, so 90 are half of that."],
    ["Area: an eighth of the ball", "The equator cuts the ball in two. The way down to it and the way up from it are a quarter turn apart, so four such triangles make the northern half.", "How many such triangles cover the whole ball?", point("triangle", "+others")],
    ["4 π a² / 8 = π a²/2", "The whole ball has the area 4 π a².", point("triangle", "radius")],
    ["(π/2) / (π a²/2) = 1/a²", "Extra angle divided by area. It fits.", point("corners", "triangle")],
    ["On the Earth, sides of 1,000 km: 433,000 / 6,371² = 0.0107", "Such a triangle has about 433,000 square kilometers: half of 1,000 times its height, 866 km. The Earth's radius is 6,371 km. And one radian has 57.3 degrees, so 0.0107 is about 0.6 degrees."],
  ], "So a triangle on the Earth with sides of 1,000 km has about 0.6 degrees too many. That is why nobody notices on a walk."),
  work("Why it holds for every triangle", ["Now for the other triangles. Take any triangle and cut it in two, from a corner to the opposite side. In the sketch the parts are golden and blue.",
    { kind: "free", shows: "A triangle on a ball, with sides that bulge a little. A cut from the upper corner to the opposite side makes two triangles, a golden and a blue one", view: { turn: 0, lift: 8 }, parts: [
      { line: [...overBall(LOWER, FOOT), ...overBall(FOOT, UPPER), ...overBall(UPPER, LOWER)], closed: true, fill: true, tone: "gold", name: "golden" }, { line: [...overBall(FOOT, OTHER), ...overBall(OTHER, UPPER), ...overBall(UPPER, FOOT)], closed: true, fill: true, tone: "blue", name: "blue" }, { line: overBall(UPPER, FOOT), tone: "ink", weight: "thick", name: "cut", label: "cut", side: "right" },
      mark(LOWER, FOOT, UPPER, 9, { name: "golden, outer" }), mark(OTHER, FOOT, UPPER, 9, { name: "blue, outer" }), mark(FOOT, LOWER, UPPER, 7, { tone: "purple", name: "foot" }), mark(FOOT, UPPER, OTHER, 9, { tone: "green", name: "foot" }), mark(UPPER, LOWER, FOOT, 9, { tone: "orange", name: "pieces" }), mark(UPPER, FOOT, OTHER, 11, { tone: "orange", name: "pieces" }),
    ] }], [
    ["At the foot of the cut there are two new angles, together 180 degrees", "They stand side by side on a straight line.", point("foot", "cut")],
    ["All angles of the two parts: the angles of the whole, plus 180", "The corner that was cut gives a piece to each part, and the two pieces together are still the old angle.", point("pieces", "outer", "foot")],
    ["Extra angles of the two parts: the angles of the whole, plus 180, less 2 × 180", "For each of the two parts we take 180 away.", point("golden", "blue")],
    ["= the angles of the whole, less 180", "That is just the extra angle of the whole triangle.", "Plus 180, less 360. What is left, compared with the whole triangle?"],
    ["The extra angles add up, just as the areas do", "Cut again and again, into tiny triangles, and it stays true."],
  ], "And every place on a ball is like every other. So equal small pieces have equal extra angles, and twice the area has twice as much of it. The extra angle must go in step with the area."),
  read("One number for each place",
    "So divide the extra angle by the area, and you get 1/a², whatever the triangle. That is the curvature. On a small ball it is large, and on a huge ball nearly zero, as it should be: a small piece of a huge ball looks flat.",
    "It can change from place to place. An egg is more curved at its tip than at its side. It can also be negative. On a saddle the angles add up to less than 180 degrees, and circles are too long. Compare the corners of the three triangles in the sketch.",
    { kind: "free", shows: "Three triangles with equal sides. On the ball the sides bulge out, and every corner has 80 degrees. On the table they are straight, with 60 degrees. On the saddle they bend inward, with 40 degrees", parts: [[20, "ball", "orange"], [0, "table", "ink"], [-20, "saddle", "blue"]].flatMap(([more, name, tone], i): Part[] => [
      { line: bent(3 * i, Number(more) / 2), closed: true, fill: true, tone: tone as Tone, name: String(name) }, ...list(3, (k): Part => { const all = bent(3 * i, Number(more) / 2); return { angle: [all[(k * 12 + 1) % 36], all[k * 12], all[(k * 12 + 35) % 36]], tone: tone as Tone, name: String(name) }; }),
      { text: `${name}\n${["over 180°", "180°", "under 180°"][i]}`, at: [3 * i, -1.45], small: true, name: String(name) },
    ]) }),
  read("Curved only from outside",
    "And it can be zero for a thing that looks curved to us. Roll a sheet of paper into a tube. The paper bends, but it does not stretch anywhere. No ruler on it has changed, so every triangle and circle on it is still right. For the bug the tube is flat. The orange triangle in the sketch has the same sides and the same angles on both.",
    { kind: "pair", stacked: true, names: ["The sheet", "Rolled into a tube"],
      left: { kind: "free", shows: "A flat sheet of paper with a triangle on it", parts: [{ line: box(-Math.PI, 0, Math.PI, 2), closed: true, fill: true, tone: "gold", name: "paper" }, { line: PAPER, closed: true, fill: true, tone: "orange", weight: "thick", name: "triangle" }] },
      right: { kind: "free", shows: "The same sheet, bent into a tube. The triangle has bent along with it, but each of its sides is as long as before", view: { turn: 0, lift: 16 }, parts: [
        { line: [...list(19, (i): Space => [cos(180 + 10 * i), sin(180 + 10 * i), 0]), ...list(19, (i): Space => [cos(10 * i), -sin(10 * i), 2])], closed: true, fill: true, tone: "gold", name: "paper" }, { circle: [0, 0, 2], r: 1, around: TOP, fill: true, tone: "gold", name: "paper" },
        { line: PAPER.flatMap(([x, y], k) => list(10, (i): Space => { const [x2, y2] = PAPER[(k + 1) % 3], a = x + ((x2 - x) * i) / 10; return [Math.sin(a), -Math.cos(a), y + ((y2 - y) * i) / 10]; })), closed: true, fill: true, tone: "orange", weight: "thick", name: "triangle" },
      ] } },
    "So the curvature we speak of is the one that can be measured from inside. How the thing looks from outside does not matter at all."),
  ask("Which of these surfaces is curved for a bug that lives on it?", 2, [
    ["A sheet of paper rolled into a tube", "Rolling does not stretch the paper, so all distances and angles on it stay as they were."],
    ["A sheet of paper folded in the middle", "The bug crosses the fold and measures nothing special. The paper was not stretched."],
    ["The skin of an orange", "Right. Try to press a piece of peel flat on the table, and it tears. You cannot make it flat without stretching it."],
  ]),
  read("Our space, too",
    "Could our own space, with its three dimensions, be curved? We cannot step outside to look. We don't need to. We measure, like the bugs.",
    "And do not ask what it would be curved into. There need not be anything. The bug on the ball never needed the room around the ball. Curved only means that what you measure does not follow the rules of a flat table."),
  read("Measure a ball",
    "The bug compared the way around a circle with its radius. We have one more dimension, so take a ball instead of a circle. Measure the area A of its surface. In flat space A = 4 π r², so you can predict the radius: divide A by 4 π and take the root, √(A/4π). Then bore a hole to the center and measure the radius r with rulers. The difference tells you about the curvature inside:",
    "extra radius = r − √(A/4π)",
    "Say the surface has 12.57 square meters. Divided by 4 π that is 1, so the radius ought to be 1 meter. If your rulers find 1.01 meters in the hole, the extra radius is 1 centimeter.",
    { kind: "free", shows: "A ball cut open through its middle, with a narrow hole from the surface down to the center. The rulers in the hole measure r = 1.01 meters. From the area of the surface one would expect a radius of 1 meter", parts: [
      { circle: [0, 0], r: 1, fill: true, tone: "blue", weight: "thick", name: "surface" }, { line: box(-0.07, 0, 0.07, 0.995), closed: true, fill: true, tone: "gold", weight: "thin", name: "hole" }, ...list(10, (i): Part => ({ line: [[-0.07, i / 10], [0.07, i / 10]], tone: "orange", weight: "thin", name: "hole" })), { arrow: [[-0.18, 0], [-0.18, 0.985]], both: true, tone: "orange", label: "1.01 m", side: "left", name: "measured" },
      { line: [[0, 0], polar(1, -35)], dash: true, name: "expected" }, { text: "expected: 1 m", at: [-0.02, -0.53], small: true, name: "expected" }, { dot: [0, 0] }, { text: "A = 12.57 m²", at: [1.6, 0.72], tone: "blue", name: "surface" },
    ] },
    "If the extra radius is zero, space in there is flat on average. If the measured radius is too long, space is curved like the ball of the bug: there too the radius was long for such a small circle.",
    "This is only an average. In three dimensions a surface can lie in many different directions, and the curvature may be different for each. To say everything about one point takes six numbers, a table like the one for the stress in a solid. But the average is all we need for the great idea that comes now."),
  read("Matter does it",
    "Einstein proposed in 1915 that our space really is curved, and that mass does it. How much? Take a ball so small that matter fills it evenly. All that counts is the mass M inside it, and not what it is made of or how large the ball is:",
    "extra radius = G M / (3 c²)",
    "G is Newton's constant of gravity, 6.67 × 10⁻¹¹, and c is the speed of light. In words: mass times a very, very small number. Twice the mass, twice the extra radius.",
    "This is a law of nature, like Newton's law of gravity. It does not follow from the bugs. We believe it because of what comes out of it, and we shall see some of that. How much is it for the whole Earth?"),
  work("The missing millimeters", ["Take the mass of the Earth, 6 × 10²⁴ kg, as if it were spread evenly."], [
    ["G M = 6.67 × 10⁻¹¹ × 6 × 10²⁴ = 4 × 10¹⁴", "Multiply the numbers, and add the powers of ten: −11 + 24 = 13. So it is 40 × 10¹³, or 4 × 10¹⁴."],
    ["3 c² = 3 × 9 × 10¹⁶ = 2.7 × 10¹⁷", "The speed of light is 3 × 10⁸ m/s, and its square is 9 × 10¹⁶."],
    ["4 × 10¹⁴ / (2.7 × 10¹⁷) = 0.0015 m", "4 divided by 2.7 is 1.5, and 14 − 17 = −3 makes thousandths. (G M is in m³/s² and c² in m²/s², so meters are left.)", "Now divide. Will it be kilometers, meters or millimeters?"],
  ], "Out come 1.5 millimeters. (The real Earth has a heavy core of iron, and that makes it about 2.) So it is a little farther from the surface to the center than the area of the surface says. Nobody has ever measured that directly. We believe it because the same theory gives other results that have been checked, and we will come to those."),
  number("Spread evenly, the Earth's mass gives an extra radius of 1.5 mm. The Sun has 333,000 times that mass. What extra radius does the rule give for the Sun, in meters, if you spread its mass evenly too?", 500, "m", "The extra radius grows in step with the mass. 1.5 mm is 0.0015 m.", "0.0015 × 333,000 = 500 m. The real Sun is far denser in the middle, and that makes it about 2 km. But the Sun's radius is 696,000 km, so even that is only three parts in a million. In our neighborhood space is very nearly flat."),
  read("And where there is no matter?",
    "If a ball is empty, its extra radius is zero. Careful: this does not say that space in there is flat. It may be curved one way in one direction and the opposite way in another, like a ball here and like a saddle there, so that the average is zero.",
    "That is how a mass can reach out through empty space. Around the Earth there is nothing, and yet space there is not flat."),
  read("The same for everybody",
    "There is one more demand, and it carries most of the weight. The rule must be true for everyone who measures, however they move.",
    "That is a lot to ask. In the lessons on relativity we saw that a person who flies past gets other lengths and other times than we do. He even finds a different mass inside the ball, because energy counts as mass, and for him it is all moving.",
    "Yet there is something on which all agree, a mixture of time and length. If two flashes are a time t and a distance x apart, everyone finds the same value for",
    "t² − x²/c²",
    "(In the lesson on space-time we let c be 1. Then the same mixture read t² − x².)"),
  work("One number for two people", ["Two flashes are 5 seconds and 3 light-seconds apart for us. (A light-second is how far light goes in one second.) You fly past, just fast enough that both flashes happen right beside you. In the sketch, distance runs to the right and time upward. The line “you” is your way.",
    { kind: "spacetime", size: 6, paths: [{ through: [[0, 0], [3, 5]], label: "you", tone: "purple" }], events: [{ x: 0, t: 0 }, { x: 3, t: 5, label: "second" }], also: [
      { text: "first", at: [-0.75, -0.45], name: "first" },
      { line: [[0, 0], [2.5, 0]], tone: "blue", weight: "thick", label: "3", side: "below" }, { line: [[2.5, 0], [2.5, 4.167]], tone: "orange", weight: "thick", label: "5", side: "right" },
    ] }], [
    ["For us: t² − x²/c² = 25 − 9 = 16", "5 seconds, squared. And 3 light-seconds divided by c are 3 seconds, squared.", point("3", "5")],
    ["For you: x = 0", "Both happen right beside you, so for you no distance lies between them.", "How far apart are the two flashes for you?", point("you", "first", "event0", "second")],
    ["t² = 16, so your own clock shows 4 seconds between them", "The number must be 16 for you too, and x gives nothing.", point("you")],
    ["Test: 5 × √(1 − 0.6²) = 5 × 0.8 = 4", "You fly 3 light-seconds in 5 seconds, so with 0.6 of the speed of light. And a moving clock runs slow by the factor √(1 − v²/c²). It fits."],
  ], "You and we do not agree on the time, and not on the distance. We agree on the mixture."),
  read("Time must take part",
    "This mixture plays the part that distance plays on the bug's table. So the world to be measured is not space alone. It has four directions, three of space and one of time, and clocks do for one of them what rulers do for the others.",
    "Now, if the extra radius is to come out right for every passerby, it cannot be enough to curve space. For his space is not our space. What he calls “everywhere, now” is a mixture of our places and our times. In the sketch the blue stripe is the ball, and his “now” is the slanted line. So when he measures his ball, he also measures along our direction of time. Time must take part in the curving as well.",
    { kind: "free", shows: "A map with place to the right and time upward. The ball is an upright stripe, for it stays where it is. Our line of now crosses it level. The line of now of someone who flies past is slanted, so on its way across the ball it also climbs in our time", parts: [
      { line: box(1.2, 0, 3.2, 3.1), closed: true, fill: true, tone: "blue", weight: "thin", name: "ball" }, { text: "ball", at: [2.2, 0.36], small: true, tone: "blue", name: "ball" }, { arrow: [[0, 0], [4.7, 0]], tone: "quiet", weight: "thin", name: "axes" }, { text: "place", at: [4.35, -0.32], small: true, tone: "quiet", name: "axes" }, { arrow: [[0, 0], [0, 3.4]], tone: "quiet", weight: "thin", label: "time", side: "above", name: "axes" },
      { line: [[0, 1.1], [4.6, 1.1]], dash: true, tone: "ink", name: "ours" }, { text: "our now", at: [4.2, 0.8], small: true, name: "ours" }, { line: [[0, 0.56], [4.6, 2.63]], tone: "orange", weight: "thick", name: "his" }, { text: "his now", at: [3.95, 2.78], tone: "orange", small: true, name: "his" },
      { arrow: [[3.2, 1.1], [3.2, 2]], tone: "purple", weight: "thick", label: "our time", side: "right", name: "climb" },
    ] },
    "In four dimensions the curvature at one point takes not one number, and not six, but twenty. The demand that our small rule holds for everybody is enough to turn it into Einstein's complete law.",
    "But what does curved time mean? For that we must talk about falling."),
  read("Everything falls alike",
    "How does time come in? Start with an old fact. Everything falls alike. Galileo said so, and a satellite has since compared two metals to about one part in 10¹⁵.",
    "Why should that be? Mass has two jobs here. It is what the Earth pulls on: twice the mass, twice the weight. And it is what resists being moved: twice the mass, twice as hard to get going. So a heavy stone is pulled harder, and just as much harder to move, and it falls like a light one. But why should these two always keep in step? Newton could only say that they do."),
  work("A box that falls", ["Imagine a closed box far from any star. A rocket pulls it upward, faster and faster. You stand inside in a space suit, with a stone and a feather in your hands. (We have let the air out, for it would hold up the feather.)",
    { kind: "free", shows: "Three closed boxes, each with someone inside. A rocket pulls the first one upward, and its floor comes up toward a stone and a feather. The second stands on the ground, where the stone and the feather fall equally fast. The cable of the third is cut, and the box, the person and a key fall together", parts: [
      ...room(0, "pulled"), { arrow: [[0, 3.6], [0, 4.6]], tone: "orange", weight: "thick", name: "rope" }, ...[-0.95, 0.95].map((x): Part => ({ arrow: [[x, 0.08], [x, 0.95]], tone: "orange", weight: "thick", name: "floor" })), { text: "rocket pulls", at: [0, 5.2], small: true, name: "pulled" },
      { ground: [[2.5, 0], [6.3, 0]] }, ...room(4.4, "standing"), ...[3.45, 5.35].map((x): Part => ({ arrow: [[x, 1.95], [x, 0.95]], tone: "blue", weight: "thick", name: "fall" })), { text: "on the ground", at: [4.4, 5.2], small: true, name: "standing" },
      { line: box(7.3, 0, 10.3, 3.6), closed: true, fill: true, tone: "gold", weight: "thick", name: "box" }, { line: [[8.8, 3.6], [8.8, 4.05]], name: "cable" }, { line: [[8.8, 4.35], [8.8, 4.75]], name: "cable" }, { thing: "person", at: [8.8, 0.35], size: 0.85, name: "you" }, { text: "cable cut", at: [8.8, 5.2], small: true, name: "you" },
      { circle: [9.75, 2.62], r: 0.17, name: "keys" }, { line: [[9.75, 2.45], [9.75, 2.05], [9.92, 2.05]], name: "keys" }, { line: [[9.75, 2.2], [9.89, 2.2]], name: "keys" }, ...([[7.85, 1.8], [9.75, 1.8], [8.8, -0.12]] as Place[]).map(([x, y]): Part => ({ arrow: [[x, y], [x, y - 1]], tone: "blue", weight: "thick", name: "together" })),
    ] }], [
    ["The stone and the feather keep the speed that they had", "Nothing pulls on them any more.", "You let go of both, and the rocket goes on pulling the box. What do the stone and the feather do?", point("pulled")],
    ["The floor comes up and meets both at the same moment", "It gets faster all the time, and they do not. To you it looks just as if things were falling.", point("pulled", "+floor")],
    ["Put the same box on the ground: again both fall alike", "From inside it looks the same.", point("standing", "+fall")],
    ["Turn it around. Cut the cable of an elevator: you and your keys fall together", "Everything falls alike, and the floor too. It no longer comes up to meet anything.", point("you", "+keys", "+together")],
    ["The keys float beside you", "They fall just as you do. The weight is gone.", "While you fall, you let go of the keys. What do you see?", point("you", "keys")],
  ], "This is why people float in a space station, though the Earth's pull up there is still almost nine tenths of what it is here."),
  read("Not even light can tell",
    "Einstein took this seriously. In a small closed box, no experiment of any kind can tell gravity from speeding up. This is the principle of equivalence. And it answers the question of the two jobs. If falling is only the floor coming up, then everything must fall alike.",
    "It even holds for light. Send a flash straight across the box that speeds up. While the flash is on its way, the box gets faster and moves up a little more than it would have done. So the flash will hit the far wall a bit too low. In the left sketch the dotted box is where it was when the flash set out. In the box on the ground the same must happen. So near the Earth light must fall too.",
    { kind: "pair", names: ["Seen from outside", "Seen in the box"], rough: "The drop is drawn very much too large.",
      left: { kind: "free", shows: "A box that is pulled upward. A flash of light crosses it along a straight level line. While it is on its way the box moves up, so the flash meets the far wall below the place across from the start", parts: [
        { line: box(0, 0.6, 3, 3.6), closed: true, fill: true, tone: "gold", name: "box" }, { line: box(0, 0, 3, 3), closed: true, dash: true, tone: "ink", name: "before" }, { arrow: [[1.5, 3.7], [1.5, 4.5]], tone: "blue", weight: "thick", name: "pull" },
        { arrow: [[0, 2.1], [3, 2.1]], tone: "orange", weight: "thick", name: "light" }, { dot: [0, 2.1], tone: "orange", size: 1.2 },
      ] },
      right: { kind: "free", shows: "The same flash for someone in the box. It starts level and bends down, and it meets the far wall lower than it started", parts: [
        { line: box(0, 0.6, 3, 3.6), closed: true, fill: true, tone: "gold", name: "box" }, { line: [[0, 2.7], [3, 2.7]], dash: true, tone: "quiet", name: "level" }, { arrow: list(16, (i): Place => [i / 5, 2.7 - 0.6 * (i / 15) ** 2]), tone: "orange", weight: "thick", name: "light" }, { dot: [0, 2.7], tone: "orange", size: 1.2 },
      ] } }),
  read("What no box can hide",
    "The word small matters. In a big box that falls toward the Earth, two stones side by side slowly drift together, because each falls toward the Earth's center. Two stones one above the other drift apart, because the lower one is pulled harder. The arrows in the sketch show how hard each stone is pulled, and which way.",
    { kind: "free", shows: "A large box above the Earth with four stones in it. All are pulled toward the center of the Earth: the two at the sides at a slant toward each other, the lower one hardest, the upper one least", parts: [
      { line: list(25, (i) => earth(1.7, 150 - 5 * i)), closed: true, fill: true, tone: "blue", weight: "thin", name: "Earth" }, { text: "Earth", at: [0, -1.95], small: true }, { line: box(-2.5, -1.1, 2.5, 4.3), closed: true, fill: true, tone: "gold", weight: "thick", name: "box" },
      ...([[0, 3.7, "above"], [0, 1.1, "below"], [-1.7, 2.4, "sides"], [1.7, 2.4, "sides"]] as [number, number, string][]).flatMap(([x, y, name]): Part[] => {
        const far = Math.hypot(x, y + 3.2), pull = 32 / far ** 3;
        return [...(x ? [{ line: [[x, y], [(x * 1.7) / far, ((y + 3.2) * 1.7) / far - 3.2]], dash: true, tone: "quiet", name } as Part] : []), { arrow: [[x, y], [x - x * pull, y - (y + 3.2) * pull]], tone: "orange", weight: "thick", name }, { dot: [x, y], size: 1.8, name }];
      }),
    ], rough: "The box is drawn far too big, so that the differences can be seen." },
    "This leftover cannot be removed by any falling. It is what makes the tides, and it is the true mark of curvature. On the bug's ball, lines that start side by side come together. Here it is the paths of two stones."),
  work("How strong is what is left over?", ["Let the box be at the distance r from the center of the Earth. The pull there, for each kilogram, is g = G M/r². In the box are stones a small distance s apart. On the left of the sketch two lie side by side. On the right we shall collect what is left over.",
    { kind: "pair", names: ["Two side by side", "What is left over"],
      left: { kind: "free", shows: "Two stones side by side, a distance s apart, both at the distance r from the center of the Earth. Seen from there they are the angle s/r apart. The pull g on the right stone has a small part toward the left one", points: { E: [0, 0], A: [0, 4], B: [1.2, 3.816] }, parts: [
        { line: "E A", tone: "quiet", weight: "thin", label: "r", side: "left" }, { line: "E B", tone: "quiet", weight: "thin" }, { angle: "B E A", label: "s/r", out: 1.7 }, { line: "A B", weight: "thin", label: "s", side: "above" }, { arrow: [[0, 4], [0, 2.4]], tone: "blue", name: "pulls" }, { arrow: [[1.2, 3.816], [0.72, 2.29]], tone: "blue", name: "pulls" },
        { arrow: [[1.2, 2.29], [0.72, 2.29]], tone: "orange", label: "g s/r", side: "right", name: "part" }, { line: [[1.2, 3.816], [1.2, 2.29]], dash: true, tone: "quiet", name: "part" }, { dot: "A", size: 1.7 }, { dot: "B", size: 1.7 },
      ] },
      right: { kind: "free", shows: "What is left over around a place in the falling box: 2 units outward above and below, and 1 unit inward from both sides, from the front and from the back", view: { turn: 28, lift: 20 }, parts: [
        { arrow: [[0, 0, 2.55], [0, 0, 4.15]], tone: "orange", weight: "thick", label: "+2", side: "right", name: "up" }, { arrow: [[0, 0, 1.85], [0, 0, 0.25]], tone: "orange", weight: "thick", name: "up" }, { arrow: [[1.4, 0, 2.2], [0.6, 0, 2.2]], tone: "blue", weight: "thick", label: "−1", side: "below", name: "side" }, { arrow: [[-1.4, 0, 2.2], [-0.6, 0, 2.2]], tone: "blue", weight: "thick", name: "side" },
        { arrow: [[0, 1.4, 2.2], [0, 0.6, 2.2]], tone: "purple", weight: "thick", name: "deep" }, { arrow: [[0, -1.4, 2.2], [0, -0.6, 2.2]], tone: "purple", weight: "thick", name: "deep" }, { text: "−1", at: [-0.9, 1.35], tone: "purple", name: "deep" }, { dot: [0, 0, 2.2], size: 1.5 },
      ] } }], [
    ["One above the other: the pulls differ by 2 g s/r", "The pull goes as 1/r². If you go up by 1% of r, it gets 2% weaker. A step s is the share s/r of r, so the share lost is 2 s/r.", point("+right.up")],
    ["Side by side: both are pulled toward the center, at a slight angle s/r", "Seen from the center, the two stones are s apart at the distance r. That is the angle, in radians.", point("left.s/r", "left.s", "left.r", "left.pulls")],
    ["So they are drawn together by g s/r", "Of the pull g the share s/r points toward the other stone.", point("+left.part", "left.pulls")],
    ["Count in units of g s/r: plus 2 up and down, minus 1 in each direction sideways", "Stretching counts as plus, and squeezing as minus. So the stretching up and down is just twice the squeezing in each of the two sideways directions.", point("right.up", "+right.side", "+right.deep")],
    ["2 − 1 − 1 = 0", "Stretching and squeezing balance exactly.", "There is one direction up and down, but two sideways. What do you get if you add up all three?", point("right.up", "right.side", "right.deep")],
  ], "That is the rule of the empty ball again, now in falling stones. In empty space the average is zero, and still something is left over in each direction. It is not much. Two stones one meter apart, one above the other, have moved apart by only half a centimeter after a minute. That is why a small box and a short time hide it."),
  ask("You are in a small closed box and you float. Can you find out whether you are far from all stars or falling freely toward the Earth?", 0, [
    ["No, not if the box is small and you have only a short time", "Right. In both cases everything floats. Only over a large distance or a long time could you see things drift together or apart."],
    ["Yes, by letting go of a stone", "It floats beside you in both cases, since it falls just as you do."],
    ["Yes, with a beam of light", "The light crosses in a straight line in both cases. That is Einstein's step beyond Galileo: not even light can tell."],
  ]),
  ask("A small ball of empty space lies high above the Earth. By the rule its extra radius is zero. Does that mean there is no curvature up there?", 1, [
    ["Yes, zero extra radius means no curvature", "That is the natural way to read it. But the extra radius is only an average over all directions. Something can still bend one way up and down and the other way sideways."],
    ["No, the parts in different directions cancel, but they are there", "Right. Two falling stones one above the other drift apart, and two side by side drift together. If there were no curvature, they would do neither."],
    ["No, so the rule must fail near a heavy body", "The rule holds. It speaks only of the average, and wherever there is no matter the average is zero, close to the Earth too."],
  ]),
  read("The clock upstairs",
    "Now sit in a rocket that speeds up by g each second. There is a clock at the front and one at the back, a distance H apart, as in the sketch. The front clock sends a flash at every tick. How often do the flashes arrive at the back?",
    { kind: "free", shows: "A rocket that speeds up along its axis, to the right. A clock at its front sends flashes to a clock at its back, a distance H away", parts: [
      { line: [[0, -1], [6.4, -1], [7.5, -0.7], [8.5, 0], [7.5, 0.7], [6.4, 1], [0, 1]], closed: true, fill: true, tone: "blue", weight: "thick", name: "rocket" }, { line: [[0, 1], [-0.7, 1.7], [1.2, 1]], closed: true, fill: true, tone: "blue", name: "rocket" }, { line: [[0, -1], [-0.7, -1.7], [1.2, -1]], closed: true, fill: true, tone: "blue", name: "rocket" }, { thing: "flame", at: [0, 0], size: 1.5, turn: 90, name: "flame" },
      { thing: "clock", at: [0.9, 0], size: 1.1, name: "clocks" }, { thing: "clock", at: [6.4, 0], size: 1.1, name: "clocks" }, ...[2.1, 3.3, 4.5].map((x): Part => ({ arrow: [[x + 0.95, 0], [x, 0]], tone: "gold", weight: "thick", name: "flashes" })), { text: "flashes", at: [3.7, 0.55], small: true, tone: "gold" },
      { span: [[0.9, -1], [6.4, -1]], away: -17, label: "H", side: "below" }, { arrow: [[2.6, 1.7], [4.8, 1.7]], tone: "orange", weight: "thick", label: "g", side: "above" }, { text: "back", at: [0.9, -2], small: true }, { text: "front", at: [6.4, -2], small: true },
    ] },
    "What we expect: the flashes start at the front and travel backward, while the back of the rocket comes to meet them, faster and faster."),
  work("Count the flashes", ["Follow one flash from the front to the back. In the sketch time runs to the right. The two curves are the front and the back of the rocket, which bend upward because it gets faster. The golden lines are two flashes.",
    { kind: "free", shows: "The front and the back of a rocket against time, two equal curves that bend upward, one above the other. Two flashes leave the front one tick apart and run down to the back, which comes up to meet them. They arrive closer together than they left", points: { A: [0, 3], B: [2.649, 0.351], C: [3, 3.45], D: [5.133, 1.317] }, parts: [
      { arrow: [[0, 0], [6.3, 0]], tone: "quiet", weight: "thin", name: "axes" }, { text: "time", at: [6.1, -0.42], small: true, tone: "quiet", name: "axes" }, { arrow: [[0, 0], [0, 5.2]], tone: "quiet", weight: "thin", label: "height", side: "above", name: "axes" }, { curve: "3 + 0.05 x^2", from: 0, to: 5.8, tone: "blue", name: "front" }, { curve: "0.05 x^2", from: 0, to: 5.8, tone: "purple", name: "back" }, { text: "front", at: [5.35, 4.95], tone: "blue", small: true, name: "front" }, { text: "back", at: [5.95, 1.25], tone: "purple", small: true, name: "back" },
      { arrow: "A B", tone: "gold", weight: "thick", name: "flash" }, { arrow: "C D", tone: "gold", weight: "thick", name: "second" }, { span: [[0, 0], [2.649, 0]], away: -10, label: "about H/c", side: "below", name: "time" }, { arrow: [[2.95, 0.435], [2.95, 1.6]], tone: "orange", weight: "thick", label: "v", side: "right" },
      { line: ["C", [3, 4.45]], dash: true, tone: "green", name: "leave" }, { arrow: [[0, 4.3], [3, 4.3]], both: true, tone: "green", weight: "thin", label: "leave", side: "above", name: "leave" }, { line: ["D", [5.133, -1.15]], dash: true, tone: "green", name: "arrive" }, { line: ["B", [2.649, -1.15]], dash: true, tone: "green", name: "arrive" }, { arrow: [[2.649, -1], [5.133, -1]], both: true, tone: "green", weight: "thin", label: "arrive", side: "above", name: "arrive" },
    ], rough: "A real rocket gains speed far more slowly." }], [
    ["It needs a time of about H/c", "Distance divided by the speed of light.", point("flash", "time")],
    ["In that time the back has gained a speed v = g H/c", "It is g times the time H/c. (The front gets faster too. But for the flash only the speed of the front at the start counts.)", "The rocket gains the speed g in each second. How much does it gain during the flight of the flash?", point("back", "+v")],
    ["Toward the flash, it meets them more often by the share v/c", "When you run toward a source of waves you meet the crests more often. At a tenth of the wave's speed you meet one tenth more of them in a second. In the sketch the two flashes arrive closer together than they left.", point("+leave", "+arrive", "flash", "second")],
    ["v/c = g H/c²", "Divide g H/c by c once more."],
    ["rate at the front = rate at the back × (1 + g H/c²)", "So, seen from the back, the front clock runs fast by the share g H/c².", point("leave", "arrive")],
  ], "Someone at the front who looks back sees the opposite: the back clock is slow. Both agree which is which."),
  read("From the rocket to the tower",
    "But standing on the ground is just like being in that rocket. In a small box no experiment can tell the two apart, and comparing two clocks is an experiment. So a clock on a tower must run faster than one at its foot, by g H/c².",
    "It has nothing to do with the works of the clock. Atoms, hearts and radioactive stones all do the same. We say that time itself runs faster up there."),
  work("There is no way around it", ["You may not trust the rocket. Here is another way, with energy alone. We carry a small mass m once around in a circle: down as a stone, up as light. The sketch has the energy beside each place.",
    { kind: "free", shows: "A round trip between the ground and a height H. On the left the mass falls as a stone, on the right light goes up. At the bottom there is the energy m c² + m g H", parts: [
      { ground: [[-3.6, 0], [3.6, 0]] }, { line: [[-3.6, 3.6], [3.6, 3.6]], dash: true, tone: "quiet", name: "height" }, { span: [[3.3, 0], [3.3, 3.6]], label: "H", side: "right", name: "height" }, { dot: [-1.8, 3.6], size: 2.2, tone: "orange", name: "stone" }, { arrow: [[-1.8, 3.3], [-1.8, 0.75]], tone: "orange", weight: "thick", label: "stone", side: "left" },
      { wave: [[1.8, 0.75], [1.8, 3.4]], tip: true, tone: "gold", label: "light", side: "right" }, { text: "m c²", at: [-1.8, 4.2], tone: "orange", name: "stone" }, { text: "m c² + m g H", at: [0, 0.45], name: "below" }, { text: "m c²", at: [1.8, 4.2], tone: "gold", name: "top" }, { thing: "clock", at: [-3, 0.58], size: 1, name: "clock" },
    ] }], [
    ["Let the mass m fall from a height H. It arrives with m c² + m g H", "The energy of its mass, plus what it gained in the fall.", point("stone", "below", "height")],
    ["Turn all of it into light, and send the light up. At the top turn it back into mass", "Energy and mass can be turned into each other. Nothing forbids it.", point("below", "light")],
    ["If the light lost nothing: more mass than at the start", "Then you could do it again, and have still more. That would be a machine that makes energy out of nothing.", "Suppose the light lost nothing on the way up. What would you have at the top?"],
    ["So the light loses m g H of its m c²: the share g H/c²", "Then the books are right. It must arrive weaker by this share. (Below it had m c² + m g H, but next to m c² the second piece is far too small to change the share.)", point("light", "below", "+top", "height")],
    ["Its frequency is lower at the top by g H/c²", "The energy of light goes with its frequency. A photon has the energy h f, with Planck's number h.", point("light", "top")],
    ["The clock below is slow", "Waves do not get lost on the way. If fewer crests arrive at the top each second than the clock below says it sends, there is only one way out: a second of the clock below takes longer.", point("+clock")],
  ], "It is the same share g H/c² as in the rocket."),
  number("A clock stands on a mountain at 3,000 m. With g = 10 and c² = 9 × 10¹⁶, how many microseconds does it gain in a year (3.16 × 10⁷ s) on a clock at sea level?", 10.5, "µs", "The share is g H/c². Multiply by the seconds in a year, then by a million.", "10 × 3,000 ÷ (9 × 10¹⁶) = 3.3 × 10⁻¹³. Times 3.16 × 10⁷ s, that is 1.05 × 10⁻⁵ s, or 10.5 microseconds. In 80 years it adds up to less than a thousandth of a second."),
  ask("Who ages faster, someone who lives on a mountain or someone who lives by the sea?", 1, [
    ["The one by the sea", "It is the other way. Lower clocks run slower."],
    ["The one on the mountain", "Right. It is far less than a second in a lifetime, but it is so."],
    ["Neither, only clocks are affected", "A body is a clock too. If hearts did not follow, you could tell from inside a closed box where you were."],
  ]),
  read("It has been seen",
    "How large is the share for one meter? g/c² is 10 ÷ (9 × 10¹⁶). One part in 10¹⁶ for each meter! How can one see that?",
    "In 1960 Pound and Rebka sent gamma rays, a kind of light, up and down a tower 22.5 meters high. The nuclei of certain iron atoms absorb only a frequency that is right to a tiny fraction. If the light has changed on the way, they let it pass. The shift came out as predicted, about 2.5 parts in 10¹⁵.",
    "In 1971 clocks were flown around the world in airliners. Today atomic clocks show it over a height of about one millimeter."),
  read("From the Sun to the center of the Earth",
    "Light from heavy stars tells the same story. It climbs out of a deep hollow, so it arrives a little redder than it left. (To climb all the way out costs G M/R for each kilogram, with the mass and the radius of the star, and that stands in the place of g H.) For the Sun this is only two parts in a million, and the motion of its gases gets in the way. For white dwarfs, which pack a Sun into the size of the Earth, it is a hundred times as much, and is measured quite well.",
    "And below our feet? Nobody has put a clock there. But add up the same rule all the way down, and the center of the Earth has fallen behind the surface by about two and a half years since the Earth was made."),
  graph("Clocks high above the Earth", "Farther up gravity gets weaker, so the gain does not grow evenly for ever. Raise a clock above the Earth.", "gravclock", "At the height of navigation satellites, about 20,000 km, a clock gains some 46 microseconds a day. The satellites are also moving, and moving clocks run slow. That costs them 7."),
  number("Satellite clocks gain 46 microseconds a day from height and lose 7 from speed. How much do they gain in all?", 39, "µs a day", "46 − 7.", "39 microseconds. In that time light goes about 12 km, so after one day every distance measured to a satellite would be wrong by that much. (You may read that your map would then be off by 12 km. That goes too far. The error is nearly the same for all satellites, and a receiver can take out most of a shared error.) The clocks are simply built to tick a little slow, and once in orbit they run right."),
  read("Space and time together are curved",
    "Now try the bug's square in a new way. Let one side be a height, and the other side be time. In space-time a clock that stays in its place moves along too. It moves through time. In the sketch time runs upward, so the two clocks draw the two upright sides.",
    { kind: "free", shows: "A square made of height and time. The left side is a clock at the foot of a tower, the right side one at its top. Flashes from halfway up start both at the same moment. When the top clock has counted 100 seconds, the clock at the foot has not got there yet, and a gap is left", parts: [
      { arrow: [[-1.7, -1.7], [-1.7, 4.4]], tone: "quiet", weight: "thin", label: "time", side: "above", name: "axes" }, { arrow: [[-1.7, -1.7], [4.4, -1.7]], tone: "quiet", weight: "thin", label: "height", side: "below", name: "axes" },
      { line: [[0, 0], [0, 4]], tone: "blue", weight: "thick", label: "100 s", side: "left", name: "foot" }, { line: [[2.8, 0], [2.8, 3.2]], tone: "purple", weight: "thick", label: "100 s", side: "right", name: "top" }, { text: "foot", at: [-0.6, -0.1], small: true, tone: "blue", name: "foot" }, { text: "top", at: [3.35, -0.1], small: true, tone: "purple", name: "top" },
      ...[0, 3.2].flatMap((y): Part[] => [[0, 1], [2.8, -1]].map(([x]): Part => ({ arrow: [[1.4, y - 1.4], [x, y]], tone: "gold", weight: "thin", name: "flashes" }))), ...[-1.4, 1.8].map((y): Part => ({ dot: [1.4, y], tone: "gold", size: 1.5, name: "flashes" })),
      { line: [[0, 3.2], [2.8, 3.2]], dash: true, tone: "quiet", name: "gap" }, { arrow: [[0.4, 3.2], [0.4, 4]], both: true, tone: "orange", label: "gap", side: "right", name: "gap" }, ...[[0, 0], [0, 4], [2.8, 0], [2.8, 3.2]].map(([x, y]): Part => ({ line: [[x - 0.15, y], [x + 0.15, y]], name: "ends" })),
    ], rough: "The gap is drawn very much too large." },
    "Hold one clock at the foot of a tower and one at the top. Start them together, with a flash sent from halfway up, which reaches both at the same moment. Wait 100 seconds on each clock. That gives two equal upright sides. Then compare the two ends, again with flashes from halfway up. They do not match. The top clock got there first. The square does not close, just as the bug's square on the ball did not."),
  read("Is it only the engine?",
    "In a rocket the same would happen, but there it is our own doing. The engine bends the path of every clock on board, so the sides of the square were never straight. Switch the engine off and it closes.",
    "Around the Earth there is no engine to switch off. A box that falls freely makes the mismatch go away in one small place, but, as the tides show, never everywhere at once. A bug would know what to say. It is not only space that is curved near the Earth. It is space and time together."),
  read("What falling is",
    "Then what does a thing do that is left alone in this curved world? In flat space-time it goes straight on at a steady speed. We found something remarkable about that path: of all the ways to be at a certain place at a certain time, it is the one on which your own clock shows the most time. Every detour makes you hurry, and moving clocks run slow. (This is the proper time from the lesson on space-time.)",
    "Einstein kept the rule and used it for the curved case. A thing that is left alone moves so that its own clock shows the most time.",
    "Try it. Throw a ball straight up, and catch it 2 seconds later. What should it do in between? High up time runs faster, so it should go up to collect some. But it must be back in time, and if it goes too high it has to rush. Rushing makes its clock slow. So there is a best height. The sketch shows three throws, all back after 2 seconds.",
    { kind: "curves", x: [0, 2.15], y: [0, 10], names: ["time", "height"], curves: [{ of: "8.6 x (2 - x)", to: 2, label: "has to rush", tone: "purple", name: "high" }, { of: "4.9 x (2 - x)", to: 2, label: "the best", tone: "orange", name: "best" }, { of: "1.4 x (2 - x)", to: 2, label: "gains little", tone: "blue", name: "low" }], ticks: { x: [[2, "2 s"]] } }),
  work("Gain and loss in each second", ["For slow things and weak gravity we can write it down. In a certain second the ball is at the height h and has the speed v. How does its clock compare with one that stays in your hand? The sketch shows the two.",
    { kind: "free", shows: "Two clocks. One stays below in your hand. The other flies with the ball, higher up by h, and moves upward with the speed v", parts: [
      { thing: "clock", at: [-1.7, 0], size: 1, name: "yours" }, { text: "in your hand", at: [-1.7, -1], small: true, name: "yours" }, { line: [[-0.9, 0], [3, 0]], dash: true, tone: "quiet", name: "height" }, { thing: "clock", at: [0.8, 2.6], size: 1, name: "ball" }, { text: "with the ball", at: [-1.15, 2.6], small: true, name: "ball" }, { line: [[1.6, 2.6], [3, 2.6]], dash: true, tone: "quiet", name: "height" },
      { arrow: [[0.8, 3.35], [0.8, 4.75]], tone: "orange", weight: "thick", label: "v", side: "right", name: "speed" }, { arrow: [[2.7, 0], [2.7, 2.6]], both: true, tone: "blue", label: "h", side: "right", name: "height" },
    ] }], [
    ["From its height it gains the share g h/c²", "The clock upstairs. This time the difference in height is h.", point("height", "ball")],
    ["From its speed its clock runs at √(1 − v²/c²)", "The clock that moves, from the lessons on relativity.", point("speed", "ball")],
    ["√(1 − v²/c²) is nearly 1 − v²/(2 c²), so it loses the share v²/(2 c²)", "Try it with v²/c² = 0.01. The root of 0.99 is 0.99499, and 1 − 0.005 is 0.995. For a ball the difference is far too small to matter.", "What is the root of 0.99, roughly?"],
    ["(g h − ½ v²) / c²", "Gain less loss. The ball must make the sum of this over the trip as large as it can."],
    ["m g h − ½ m v²: as large as possible", "Multiply by the ball's mass and by c². They are the same all along the trip, so the best path stays the best."],
    ["½ m v² − m g h: as small as possible", "Turn the sign around. Then the largest becomes the smallest."],
  ], "That is motion energy minus height energy, added up over the trip. It is the principle of least action, and we know that it gives just what Newton's law gives."),
  graph("The best throw", "You throw a ball straight up and catch it after a fixed time. The graph shows how much more time its clock has counted than yours, for throws of different heights. Find the best height.", "ownclock", "For 2 seconds it is 4.9 meters. That is exactly how high a real ball goes if it is to return after 2 seconds! Lower throws gain too little from height. Higher ones lose too much by rushing. At twice the best height the two just cancel. All this is about a few ten-millionths of a billionth of a second, and yet the ball gets it right."),
  read("Work one through: the best height",
    "The graph found the best height by trying. Algebra can find it too. The ball goes up to a height h and is back after a time t. We need two averages over the trip: that of its height, for the gain, and that of v², for the loss.",
    "One fact is enough for both. If something grows evenly from 0, the average of its square is one third of its last square. (It is the area under the curve x² from 0 to 1, and that is 1/3, because x² is the slope of x³/3. In the sketch a level line at 1/3 covers just as much.) We used it in the lesson on least action.",
    { kind: "curves", x: [0, 1.12], y: [0, 1.12], names: ["x", "x²"], curves: [{ of: "x^2", to: 1, name: "square" }], area: { from: 0, to: 1 }, levels: [{ y: 0.3333, label: "average: ⅓", to: 1 }], ticks: { x: [[1, "1"]], y: [[1, "1"]] } }),
  work("First the loss", ["The loss in each second was ½ v², if we leave out the c² for now. So we need the average of v². The sketch shows how the speed changes during the trip.",
    { kind: "curves", x: [0, 1.1], y: [0, 5], names: ["time", "speed"], curves: [{ of: "4 - 8 x", to: 0.5, name: "up" }, { of: "8 x - 4", from: 0.5, to: 1, tone: "blue", name: "down" }], ticks: { x: [[0.5, "t/2"], [1, "t"]] }, levels: [{ y: 2, label: "2 h/t", name: "average", to: 1 }], marks: [{ x: 0, name: "start", label: "4 h/t" }], also: [{ text: "up", at: [0.3, 2.6], tone: "orange", small: true, name: "up" }, { text: "down", at: [0.68, 2.6], tone: "blue", small: true, name: "down" }] }], [
    ["Average speed on the way up: 2 h/t", "The ball climbs h in half the time. h divided by t/2 is 2 h/t.", point("average")],
    ["It starts with 4 h/t", "Its speed falls evenly to zero, so it starts with twice the average.", point("up", "average", "+start")],
    ["The average of v²: ⅓ × 16 h²/t²", "A third of the largest square, and the square of 4 h/t is 16 h²/t².", "The speed goes evenly between 0 and 4 h/t. What is the average of its square?", point("up", "start")],
    ["Loss: ½ × 16 h²/(3 t²) = 8 h²/(3 t²)", "Half of that average. The way down is the same.", point("up", "down")],
  ]),
  read("Then the gain",
    "The gain was g times the height. How far the ball is below its highest point grows as the square of the time from the top. So the same fact helps again: on average it is h/3 below, at a height of 2 h/3, the dotted line in the sketch. It spends much of its time up there. That gives 2 g h/3.",
    { kind: "curves", x: [0, 1.1], y: [0, 1.25], names: ["time", "height"], curves: [{ of: "4 x (1 - x)", to: 1, name: "path" }], ticks: { x: [[1, "t"]], y: [[1, "h"]] }, levels: [{ y: 0.6667, label: "average: 2 h/3", name: "average", to: 1 }] },
    "Gain minus loss is what we want to be as large as possible:",
    "2 g h/3 − 8 h²/(3 t²)"),
  work("Find the top", ["Which height h makes this the largest? The sketch shows gain and loss for every height. What counts is how far the gain lies above the loss.",
    { kind: "curves", x: [0, 1.2], y: [0, 1.25], names: ["h", ""], curves: [{ of: "x", to: 1.15, tone: "blue", name: "gain" }, { of: "x^2", to: 1.1, tone: "orange", name: "loss" }], marks: [{ x: 1, name: "equal", drop: ["g t²/4", ""] }], also: [{ text: "gain", at: [0.3, 0.45], tone: "blue", name: "gain" }, { text: "loss", at: [0.74, 0.36], tone: "orange", name: "loss" }, { arrow: [[0.5, 0.25], [0.5, 0.5]], both: true, tone: "green", weight: "thin", name: "best" }, { line: [[0.5, 0], [0.5, 0.25]], dash: true, tone: "quiet", name: "best" }, { text: "best", at: [0.5, 0.1], small: true, tone: "green", name: "best" }, { text: "g t²/8", at: [0.5, -0.11], tone: "green", name: "best" }] }], [
    ["At h = 0 it is zero", "The ball stays in your hand. Nothing gained, nothing lost.", point("gain", "loss")],
    ["It is zero again where 2 g h/3 = 8 h²/(3 t²)", "Then the gain and the loss are equal.", point("+equal", "gain", "loss")],
    ["g = 4 h/t², so h = g t²/4", "Multiply both sides by 3, and divide by 2 h. Then solve for h."],
    ["The best height is halfway: h = g t²/8", "In between it is a parabola, and a parabola has its top halfway between its zeros.", "A parabola is zero at h = 0 and at h = g t²/4. Where is its top?", point("+best", "gain", "loss")],
    ["Newton: ½ g (t/2)² = g t²/8", "From the top the ball falls for a time t/2. The same!"],
  ], "(We only compared throws of this shape. That no other way of moving does better, you saw in the lesson on least action.) So a ball that is left alone does what Newton says, and all it does is collect as much time as it can."),
  number("A ball must be back in your hand after 4 seconds. How high should it go, if its own clock is to gain the most? Take g = 10.", 20, "m", "h = g t²/8, and t² is 16.", "10 × 16 ÷ 8 = 20 m. That is also how high a real ball rises if it is in the air for 4 seconds."),
  read("So small, and yet it turns a ball around",
    "Something may bother you here. The clocks differ by a few parts in 10¹⁶. Space and time are hardly curved at all. How can that bring a ball back within 2 seconds?",
    "Look at the path as it really is, in space and time together. In t² − x²/c² one second weighs as much as 300,000 km, the way that light goes in it. So on that scale the throw of 2 seconds is a line 600,000 km long, half as far again as the way to the Moon. And in the middle it strays from straight by 5 meters.",
    { kind: "pair", stacked: true, names: ["As we like to draw it", "On one scale for both"],
      left: { kind: "free", shows: "The height of the ball against time, drawn as a tall arch: 5 m high, with 2 s only a little wider", parts: [{ arrow: [[-2, 0], [2.4, 0]], tone: "quiet", weight: "thin", label: "2 s", side: "below" }, { arrow: [[-2, 0], [-2, 2.6]], tone: "quiet", weight: "thin" }, { curve: "2.2 - 0.55 x^2", from: -2, to: 2, tone: "orange", weight: "thick" }, { arrow: [[0, 0], [0, 2.15]], both: true, tone: "ink", weight: "thin", label: "5 m", side: "right" }] },
      right: { kind: "free", shows: "The same throw with a second as long as 300,000 km. It is a line that no eye could tell from a straight one", parts: [{ line: [[-4.4, 0], [4.4, 0]], tone: "orange", weight: "thick" }, { span: [[-4.4, 0], [4.4, 0]], away: -15, label: "600,000 km", side: "below" }] } },
    "That is a very gentle curve. In a drawing it looks sharp, as in the upper sketch, but only because we draw a second as wide as a few centimeters, and not as 300,000 km."),
  read("The whole theory in two rules",
    "So there is no force of gravity in this picture. There are two rules.",
    "First: matter sets how space and time are curved. In space, the extra radius of any small ball is G M/(3 c²), for every observer, however he moves.",
    "Second: things that are left alone follow the path of most own time.",
    "The rules are short, but the work is not. Written out for every direction, the first one becomes ten equations. (Two “Going deeper” parts show how. One comes now, the other after the next question.) And they feed on themselves, because the curving carries energy, and energy curves space and time in its turn. A few simple cases have been solved with a pencil. The rest is done with large computers."),
  read("Going deeper: ten numbers for matter",
    "(Steps called “Going deeper” work out in full what the others only use. You can pass them by.) How can one small rule about a ball turn into ten equations? It is in the words “for every observer”. So let us see what matter looks like to someone who flies past.",
    "Take dust of density ρ that lies still, and fly past it with the speed v. Each grain now has more energy for you, by the factor γ = 1/√(1 − v²/c²). And lengths along your way are shorter, so the grains are packed closer, by γ once more. You find the density γ² ρ.",
    "At 0.6 of the speed of light γ is 1.25. Each grain counts for 1.25 grains, and in each cubic meter there are 1.25 times as many. In the sketch the dots are larger, and there are 5 in a row and not 4. Together that is 1.56 times the density.",
    { kind: "pair", names: ["The dust at rest", "As you fly past"],
      left: { kind: "free", shows: "A cubic meter with grains of dust in rows of 4", parts: dust(4) },
      right: { kind: "free", shows: "The same dust for someone who flies to the right at 0.6 of the speed of light. The grains rush to the left, and now 5 of them fit into each row", parts: [...dust(5), { arrow: [[2.3, 3.7], [0.9, 3.7]], tone: "blue", weight: "thick", label: "dust: 0.6 c", side: "above", name: "motion" }] } }),
  read("Going deeper: an arrow with four parts",
    "That square is a hint. The way you move through space and time is an arrow with four parts, u_t, u_x, u_y and u_z. It says how far you go in time and in space while your own clock moves on by one. (We count time in meters of light travel, so that all four are alike.)",
    "If you are at rest they are 1, 0, 0 and 0. If you fly along x, u_t is γ and u_x is γ v/c. The sketch has them for 0.6 of the speed of light. For while your own clock moves on by one second, γ seconds go by for us, and in that time you get γ v farther. So the γ² above is u_t times u_t, a product of two parts of your arrow.",
    { kind: "free", shows: "Two arrows in a map with place to the right and time upward. The arrow of someone at rest goes straight up and is 1 long. The arrow of someone who flies at 0.6 of the speed of light reaches 1.25 up and 0.75 to the right", parts: [
      { arrow: [[0, 0], [1.7, 0]], tone: "quiet", weight: "thin", label: "x", side: "right" }, { arrow: [[0, 0], [0, 1.6]], tone: "quiet", weight: "thin", label: "t", side: "above" }, { line: [[0, 0], [1.5, 1.5]], dash: true, tone: "gold" }, { text: "light", at: [1.7, 1.5], small: true, tone: "gold" },
      { line: [[0, 0], [0.75, 0]], tone: "blue", weight: "thick", label: "u_x = 0.75", side: "below" }, { line: [[0.75, 0], [0.75, 1.25]], tone: "purple", weight: "thick", label: "u_t = 1.25", side: "right" }, { arrow: [[0, 0], [0.75, 1.25]], tone: "orange", weight: "thick", label: "u" }, { arrow: [[0, 0], [0, 1]], tone: "ink", label: "1", side: "left" },
    ] },
    "In matter that also flows and pushes, the other products count too. If energy streams along x, for example, you find more of it when you fly against the stream than when you fly with it. So that part must go with u_x, which changes its sign when you turn around. The energy that you find in each cubic meter is then",
    "T_tt u_t² + 2 T_tx u_t u_x + T_xx u_x² + …",
    "The T's are numbers that belong to the matter, and the u's belong to you. The 2 is there because u_t u_x and u_x u_t are one and the same."),
  read("Going deeper: count the products",
    "How many such products are there? Four squares, and the six pairs tx, ty, tz, xy, xz and yz. So ten numbers say all about the matter at one point: one for its energy, three for the flow of energy, six for the stress. The empty fields of the table would only repeat others.",
    { kind: "free", shows: "A table with four rows and four columns, named t, x, y and z. The four squares on the diagonal and the six fields to the right of it are colored. The six to the left of it are empty, for they repeat the others", parts: list(16, (i) => [i % 4, Math.floor(i / 4)]).flatMap(([x, y]): Part[] => [
      { line: box(x, 3 - y, x + 1, 4 - y), closed: true, fill: x >= y, tone: x === y ? "orange" : x > y ? "blue" : "quiet", weight: "thin", name: x === y ? "squares" : x > y ? "pairs" : "twins" }, ...(x >= y ? [{ text: "txyz"[y] + "txyz"[x], at: [x + 0.5, 3.5 - y], small: true, plain: true, name: x === y ? "squares" : "pairs" } as Part] : []),
      ...(y === 0 ? [{ text: "txyz"[x], at: [x + 0.5, 4.35], name: "names" } as Part, { text: "txyz"[x], at: [-0.35, 3.5 - x], name: "names" } as Part] : []),
    ]) },
    "We met them as a table in the lesson “When direction matters”. The other side of the rule, the curvature, will turn out to have ten such numbers too. That comes in the second part."),
  read("Where Einstein and Newton differ",
    "For apples and planets the two rules give Newton's results almost exactly. Where do they differ? Mercury's orbit is an oval that slowly turns. The other planets explain most of that, but 43 seconds of arc in a century were left over. A second of arc is 1/3600 of a degree. Einstein's rules gave just that.",
    "Light that grazes the Sun is bent by 1.75 seconds of arc. If only time were curved it would be half of that. An apple hardly gets anywhere in a second, compared with 300,000 km, so for it only the curving of time counts. But light goes as far in space as in time. So the curving of space, our extra radius at work, bends it just as much again. In the sketch we look back along the dotted line, and so we see the star a little farther from the Sun. It was first seen during an eclipse in 1919 and is now known very precisely.",
    { kind: "pair", names: ["The oval turns", "Starlight is bent"], rough: "Both are drawn far too strongly.",
      left: { kind: "free", shows: "Three ovals around the Sun, each turned a little further than the one before", parts: [...[0, 24, 48].map((lean, i): Part => ({ line: list(121, (k) => polar(1.05 / (1 + 0.6 * cos(3 * k)), 3 * k + lean)), tone: (["quiet", "blue", "orange"] as const)[i], ...(i < 2 && { weight: "thin" }), name: "ovals" })), { arc: [0, 0], r: 3, from: 188, to: 222, tip: true, tone: "purple", name: "turning" }, { thing: "sun", at: [0, 0], size: 0.75 }] },
      right: { kind: "free", shows: "Light from a star grazes the Sun and is bent toward it. We look back along the dotted line and see the star farther from the Sun than it is", parts: [
        { thing: "sun", at: [0, 0], size: 1.5 }, { arrow: [[-2.3, 1.15], [-1.4, 1.075], [-0.4, 0.99], [0.3, 0.92], [1.3, 0.51], [2.3, 0.1]], smooth: true, tone: "orange", name: "light" }, { line: [[0.3, 0.92], [-2.3, 1.99]], dash: true, tone: "quiet", name: "seen" }, { text: "star", at: [-2.1, 0.72], small: true }, { text: "seen here", at: [-0.75, 2.12], small: true, tone: "quiet" }, { dot: [-2.3, 1.15], tone: "gold", size: 1.7 }, { dot: [-2.3, 1.99], tone: "quiet", size: 1.4 },
      ] } },
    "Radar signals that pass close to the Sun also come back late, by about 200 millionths of a second."),
  read("Waves of curvature",
    "And curvature can travel, as waves with the speed of light. In 2015 such a wave was caught for the first time. Two black holes, places where so much mass is packed together that not even light gets out, had crashed into each other over a billion years ago.",
    "Such a wave does what the tides do: it stretches everything one way and squeezes it the other way, and then the other way around, many times a second. So one compares two long tubes that lie at right angles, with light running back and forth in each. In the sketch they are orange. When the wave passed, it changed a length of 4 km by less than a hundredth of the width of a proton.",
    { kind: "pair", names: ["At one moment", "Half a wave later"], rough: "The stretching is drawn very much too large.",
      left: { kind: "free", shows: "A ring that is stretched up and down and squeezed from the sides, with a long upright tube and a short level one", parts: stretched(0.75, 1.25) },
      right: { kind: "free", shows: "The same ring stretched sideways and squeezed from above and below. Now the level tube is the longer one", parts: stretched(1.25, 0.75) } }),
  ask("In Einstein's picture, why does a dropped apple fall?", 2, [
    ["The Earth pulls on it", "That is Newton's picture, and it works very well. But in Einstein's there is no pull."],
    ["Space is squeezed under the Earth and sucks it down", "Nothing is sucked. And for slow things like apples it is mostly time that matters, not space."],
    ["Left alone, it follows its path of most own time, and the ground comes in the way", "Right. It is the ground that pushes you, all the time. You can feel it in your feet. The apple feels nothing until it lands."],
  ]),
  read("Going deeper: ten numbers for curvature",
    "In the first part we saw that ten numbers tell every passerby how much energy he finds in the matter. Our rule says that the extra radius goes with it. So the extra radius that you measure must be such a sum as well, made of products of two parts of your arrow u.",
    "To see that it is, begin with a bug, and ask how its extra radius depends on the curvature of its ball. Then go from the bug's sheet to a ball in space, and last to someone who flies past."),
  work("Going deeper: the extra radius of a bug", ["A bug on a ball of radius a draws a circle with the radius r along the ground. The sketch cuts the ball open.",
    { kind: "free", shows: "The ball of radius a, cut through its middle, with the bug's circle around the top. The orange way r runs over the ground from the top to the circle. Seen from the center of the ball it fills the angle r/a. The circle lies a sin(r/a) from the axis", points: { O: [0, 0], N: [0, 2], P: polar(2, 38), F: [0, polar(2, 38)[1]] }, parts: [
      { circle: "O", r: 2, fill: true, tone: "blue", name: "ball" }, { circle: "F", r: [polar(2, 38)[0], 0.3], tone: "blue", name: "circle" }, { line: "O N", dash: true, tone: "quiet", name: "axis" }, { arc: "O", r: 2, from: 38, to: 90, tone: "orange", weight: "thick", name: "way" }, { text: "r", at: polar(2.25, 64), tone: "orange", name: "way" },
      { line: "O P", label: "a", side: "below", name: "slanted" }, { angle: "P O N", label: "r/a", name: "angle" }, { line: "F P", tone: "purple", weight: "thick", name: "across" }, { text: "a sin(r/a)", at: [2.45, 1.28], tone: "purple", name: "across" }, { angle: "O F P", name: "across" }, { dot: "O" },
    ] }], [
    ["From the center of the ball, r is seen under the angle r/a", "In radians an angle is the piece of the circle divided by its radius.", point("angle", "way", "slanted")],
    ["The circle lies a sin(r/a) from the axis", "Draw the axis from the center of the ball to the middle of the circle. The slanted line out to the circle is a long, and the sine gives the part across the axis. That is the radius you would guess from the way around.", point("+across", "slanted", "angle")],
    ["sin s ≈ s − s³/6", "The slope of sin s is cos s, about 1 − s²/2 for a small angle s. And the curve with this slope is s − s³/6. Test it with s = 0.5: 0.5 − 0.0208 is 0.4792, and the sine is 0.4794."],
    ["Guess: r − r³/(6 a²)", "(r/a)³ times a is r³/a².", "Put r/a for s and multiply by a. What becomes of the second piece?", point("across")],
    ["Extra radius of the bug: r³/(6 a²) = K r³/6", "What it measures is r, so the rest is extra. K stands for the curvature, 1/a².", point("way", "across")],
  ]),
  read("Going deeper: three sheets through a ball",
    "Now take your small ball in space. Lay three sheets straight through its middle, along xy, xz and yz. Each is a small world for bugs, with its own K. In the sketch the first is golden, the second blue and the third orange.",
    { kind: "free", shows: "A ball with three round sheets through its middle, all at right angles to each other: the golden one lies level along x and y, the blue one stands along x and z, the orange one along y and z", view: SHEETS, parts: [
      { circle: [0, 0], r: 1, tone: "quiet", weight: "thin", name: "ball" }, ...sheets, { arrow: [MIDDLE, [1.45, 0, 0]], tone: "ink", weight: "thin", label: "x", side: "right", name: "axes" }, { arrow: [MIDDLE, [0, 1.95, 0]], tone: "ink", weight: "thin", label: "y", side: "right", name: "axes" }, { arrow: [MIDDLE, [0, 0, 1.35]], tone: "ink", weight: "thin", label: "z", side: "above", name: "axes" },
    ] },
    "A ball favors no direction, so it takes the average of the three: K r³/6 with a third of the sum of the K's. 6 times 3 is 18, so its extra radius is",
    "extra radius = (r³/18) (K_xy + K_xz + K_yz)",
    "What does someone find who flies past? Space and time together have six such sheets. The other three, tx, ty and tz, hold the direction of time. And your own direction of time is your arrow u: if you are at rest it points along t and nowhere else. The K of all six add up to a number that is the same for everybody. So your three are that number, less the three that hold u."),
  read("Going deeper: products of two parts of u",
    "Here is the point. Curvature is a table too, and in the K of a sheet each of its two directions is used twice. So the three that hold u, taken together, give a sum of products of two parts of u, just as T did.",
    "And the fixed number can be written in that way as well, because u_t² − u_x² − u_y² − u_z² is 1 for everybody. It is our mixture again, time squared less distance squared, for one tick of your own clock. Multiply the number by this 1, and it is made of squares too. (That curvature is such a table, and that its six sheets add up to the same for all, is pure geometry. We take it on trust.) So with ten numbers of its own",
    "extra radius = (r³/18) (G_tt u_t² + 2 G_tx u_t u_x + G_xx u_x² + …)",
    "For someone at rest only the first is left. So G_tt is just K_xy + K_xz + K_yz, the curvature of plain space."),
  work("Going deeper: why ten equations", ["Now put the two together. Our rule says that the extra radius goes with the matter inside the ball, for everybody. So the two sums, the one with the T's and the one with the G's, must go together, whatever u is."], [
    ["At rest: G_tt must go with T_tt", "Then only u_t counts, and it is 1."],
    ["Fly to the left, then to the right, equally fast", "The two u_x have opposite signs. So u_t² and u_x² are the same for both, and u_t u_x has its sign turned around."],
    ["G_tx must go with T_tx", "The pieces with u_t² and u_x² are the same for both and drop out. Only the mixed piece is left.", "Subtract the rule of the one from the rule of the other. Which pieces cancel?"],
    ["G_xx must go with T_xx", "The first two pieces agree already. So the one that is left must agree as well."],
    ["G_ab = (8 π G/c⁴) T_ab", "Do this for all directions, and the ten numbers must agree one by one. The letters a and b each stand for t, x, y or z, and the G without marks is Newton's constant."],
  ], "These are Einstein's ten equations."),
  work("Going deeper: try them on dust", ["Where does the 8 π come from? Try the equations on dust at rest. Our first rule must come back."], [
    ["T_tt = ρ c²", "It is the energy in each cubic meter, and a cubic meter of dust has the mass ρ."],
    ["G_tt = 8 π G ρ/c²", "Put it into the equation. Two of the four c's cancel."],
    ["extra radius = (r³/18) × 8 π G ρ/c²", "At rest only G_tt counts."],
    ["M = 4/3 π r³ ρ, so 8 π r³ ρ = 6 M", "The mass of the dust in the ball. 8 is 6 times 4/3."],
    ["6 G M/(18 c²) = G M/(3 c²)", "It is the rule we began with. With any other number than 8 π it would not come out."],
  ]),
  read("Going deeper: what else curves space and time",
    "So not only mass curves space and time. Every flow of energy and every pressure does it too.",
    "And where there is no matter, all ten are zero. But curvature takes twenty numbers. The other ten stay free, and through them the Earth holds the Moon across empty space."),
  number("Imagine a world with time and only two directions of space. How many equations would Einstein's law have there?", 6, "equations", "Count the products of two parts: the squares first, then the pairs.", "There are three parts, t, x and y. That makes three squares and the three pairs tx, ty and xy, so 6. Curvature takes only six numbers in such a world. None would be left free, so matter there could not hold anything across empty space."),
  read("What we do not know",
    "Is the universe as a whole curved, like the ball? Then a very big triangle would show it. The biggest one we can use reaches out to the oldest light there is. In that light there are warm and cool patches, and we can work out how large they really are and how far away. So we know two corners and the side between them, and how wide such a patch looks to us is the angle at our own corner, the one at the eye in the sketch. As far as anyone can measure, to better than a percent, its angles add up to 180 degrees. On the largest scale space looks flat, or the ball is much bigger than what we can see.",
    { kind: "free", shows: "A long thin triangle. At its left corner an eye, and at the right a wall of the oldest light with warm and cool patches. One patch is the short side of the triangle", points: { E: [0, 0], A: [6.4, 0.85], B: [6.4, -0.85] }, parts: [
      { line: "E A B", closed: true, fill: true, tone: "blue", weight: "thin", name: "triangle" }, { line: "E A", tone: "blue", label: "how far away", side: "above" }, { line: "E B", tone: "blue" }, ...[2.2, 1.35, 0, -1.35, -2.2].map((y, i): Part => ({ circle: [6.75, y], r: [0.32, i === 2 ? 0.85 : i % 2 ? 0.5 : 0.35], fill: true, tone: i % 2 ? "quiet" : "orange", weight: "thin", name: "light" })),
      { line: "A B", tone: "orange", weight: "thick", name: "patch" }, { text: "one\npatch", at: [7.85, 0], small: true, tone: "orange", name: "patch" }, { angle: "B E A", tone: "purple", name: "angle", out: 2.4 }, { text: "how wide it looks", at: [2.3, -1.15], small: true, tone: "purple", name: "angle" }, { thing: "eye", at: [-0.35, 0], size: 0.95 }, { text: "oldest light", at: [6.7, -3], small: true, name: "light" },
    ] }),
  read("Two theories that do not fit",
    "And one thing does not fit at all. The theory speaks of exact places and exact paths. Quantum mechanics says that nothing has them. Where the two meet, in the middle of a black hole or at the beginning of the universe, the equations give infinity, and that means we do not know. Many clever people have tried to join the two. So far no experiment has told anybody whether they are right.",
    "The bugs would be pleased with one thing. All of this started with someone who measured carefully in his own small neighborhood and trusted what he found."),
], [
  "Curvature can be measured from inside, with triangles, squares and circles.",
  "Matter curves space: a ball with mass M inside has an extra radius of G M/(3 c²).",
  "In a small box you cannot tell gravity from speeding up.",
  "A clock higher up by H runs faster by the share g H/c².",
  "Space and time together are curved. What is left alone follows the path of most own time.",
  "Mercury's orbit, bent starlight and waves of curvature bear it out.",
  "Nobody knows yet how to join this with quantum mechanics.",
]);
