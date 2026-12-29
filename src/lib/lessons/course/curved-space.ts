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

export const LESSON = lesson("curved-space", "Curved space", "How would a bug know that its world is round?", "Learn Einstein's gravity through bugs on a sphere, the missing millimeters inside the Earth, falling boxes, clocks that run faster upstairs, and why a thrown ball takes the path it takes.", 130, [
  read("Three kinds of bug",
    "Photographs from space show that the Earth is round. But suppose nobody could ever leave the ground, or even look up. Could you still find out? It turns out you could, and the same trick works for space itself, which nobody can step out of. To see how, we'll borrow some very flat bugs. They know nothing about up and down. All they can do is crawl around and lay little rulers end to end.",
    "The first bug lives on a table and the second on a ball. The third lives on a metal tray with a candle under the middle. Everything on the tray expands when it gets warm, including the bug and its rulers, and it all expands by the same percentage, so the bug never notices.",
    "Now ask each bug to draw a straight line, meaning the shortest path between two points, the one that takes the fewest rulers. On the table you get what you'd expect. On the ball you get part of a great circle, which is a circle as big as the ball allows, like the equator. On the tray the line bends a little toward the candle, because the rulers are longer where it's warm and you need fewer of them.",
    { kind: "pair", names: ["The ball", "The warm tray"],
      left: { kind: "free", shows: "A ball with two places on it. The orange line between them is part of a great circle, which is drawn all around the ball", view: { turn: 0, lift: 18 }, parts: [
        ...ball().slice(0, 1), { circle: MIDDLE, r: 1, around: cross(HERE, THERE), tone: "quiet", dash: true, name: "great" }, { line: overBall(HERE, THERE), tone: "orange", weight: "thick", name: "line" }, { dot: HERE, size: 1.3, name: "line" }, { dot: THERE, size: 1.3, name: "line" },
      ] },
      right: { kind: "free", shows: "A tray from above with a candle under its middle. The straight line between two places is dotted. The line that takes the fewest rulers bends toward the candle, and near it the rulers are longer", parts: [
        { line: box(-1.1, -1.1, 1.1, 1.1), closed: true, fill: true, tone: "blue", name: "tray" }, { circle: [0, 0], r: 0.72, fill: true, tone: "gold", weight: "none", name: "warm" }, { circle: [0, 0], r: 0.36, fill: true, tone: "orange", weight: "none", name: "warm" }, { thing: "flame", at: [0, -0.28], size: 0.42 },
        { line: [[-0.92, 0.5], [0.92, 0.5]], dash: true, tone: "quiet", name: "straight" }, { line: RULERS, smooth: true, tone: "orange", weight: "thick", name: "line" },
        ...RULERS.map((at): Part => ({ dot: at, size: 0.8, name: "line" })),
      ] } },
    "Every bug is sure that its own line is straight. Looking from outside, we can see that two of them bend. Is there any way the bugs could find that out for themselves?"),
  read("Three tests",
    "There is, and we'll look at three ways to do it. The first is to walk in a square. Go straight for 10 steps, turn right by 90 degrees, and do that four times. On the table you end up where you started, but on the ball you don't. If two bugs start out side by side on a ball and both walk straight ahead, their paths slowly come together, the way two lines running north from the equator meet at the pole. So opposite sides of the square don't match, and it fails to close.",
    "With longer sides it gets stranger. Start at the North Pole and walk straight down to the equator, a quarter of the way around the ball. Turn 90 degrees, walk a quarter of the way along the equator, turn 90 degrees again in the same direction and keep going straight. You're back at the pole after only three sides.",
    { kind: "pair", names: ["Four equal sides", "Three right angles"],
      left: { kind: "free", shows: "A walk over a ball: four straight sides of the same length, with a turn to the right by a right angle after each. The end lies away from the start", view: { turn: 0, lift: 12 }, parts: [
        ...ball().slice(0, 1), ...square.map((side): Part => ({ line: side, tone: "orange", weight: "thick", name: "walk" })), ...[1, 2, 3].map((i) => corner(square[i][0], square[i - 1][0], square[i][15])),
        { dot: square[0][0], size: 1.5 }, { text: "start", at: [-0.2, -0.79] }, { dot: square[3][15], size: 1.5, label: "end", side: "left" },
      ] },
      right: { kind: "free", shows: "A walk over a ball from the North Pole down to the equator, a quarter of the way along it, and straight up again. At each of the three corners there is a right angle", view: { turn: 0, lift: 24 }, parts: [
        ...ball(), { line: [...overBall(TOP, WEST), ...overBall(WEST, EAST), ...overBall(EAST, TOP)], closed: true, fill: true, tone: "orange", weight: "thick", name: "triangle" }, corner(TOP, WEST, EAST), corner(WEST, TOP, EAST), corner(EAST, TOP, WEST), { text: "pole", at: [0, 1.14], small: true },
      ] } },
    "That walk also gives us the second test, which is to add up the angles of a triangle. On a table you always get 180 degrees. On a ball you get more, and the triangle we just walked has three right angles, which makes 270."),
  read("The third test: a circle",
    "The third test is to draw a circle, measure its radius r along the ground, and then measure the distance around it. On the table that distance is 2 π r. On the ball it's less. Take the equator as the circle and the North Pole as its center. The bug has to measure the radius over the bulge of the ball, which is longer than the straight dotted line through the inside. So it finds a lot of radius for such a small circle.",
    { kind: "pair", names: ["The ball", "The saddle"],
      left: { kind: "free", shows: "A ball with the North Pole as the center of a circle, which is the equator. The radius r, in orange, runs over the bulge. The dotted line from the axis straight out to the equator is shorter", view: { turn: 0, lift: 24 }, parts: [
        ...ball().slice(0, 1), { circle: MIDDLE, r: 1, around: TOP, tone: "blue", weight: "thick", name: "circle" }, { line: overBall(TOP, globe(0, -25)), tone: "orange", weight: "thick", name: "radius" }, { text: "r", at: [0.3, 0.57], tone: "orange", name: "radius" }, { line: [MIDDLE, globe(0, -25)], dash: true, tone: "ink", name: "inside" }, { line: [MIDDLE, TOP], dash: true, tone: "quiet", name: "axis" }, { dot: TOP, name: "radius" },
      ] },
      right: { kind: "free", shows: "A saddle, up in front and behind and down on both sides, with a circle around its middle that goes up and down. Its radius r is orange", view: { turn: 22, lift: 40 }, parts: [
        ...[-1, -0.5, 0, 0.5, 1].flatMap((c): Part[] => [{ line: list(13, (i) => saddle(c, i / 6 - 1)), tone: "quiet", weight: "thin", name: "saddle" }, { line: list(13, (i) => saddle(i / 6 - 1, c)), tone: "quiet", weight: "thin", name: "saddle" }]),
        { line: list(48, (i) => saddle(...polar(0.8, 7.5 * i))), closed: true, tone: "blue", weight: "thick", name: "circle" }, { line: list(9, (i) => saddle(...polar(i / 10, -30))), tone: "orange", weight: "thick", label: "r", side: "above", name: "radius" }, { dot: MIDDLE, name: "radius" },
      ] } },
    "The opposite can happen too. The surface on the right is a saddle, which curves up in front and behind and down at the sides. A circle drawn on it has to go up and down as it goes around, and that makes it longer than 2 π r.",
    "The tray does the same thing. If the bug draws a circle around the candle, the rulers along the radius are swollen with heat and only a few of them fit, while along the cooler rim they're short and many fit. So the distance around is again more than 2 π r.",
    "We'd say that the tray is flat and the heat has spoiled the rulers. But since everything on the tray swells in the same way, no ruler could ever tell the bug that. The honest thing for it to say is “my space is curved.” What causes the curving is a separate question, and we'll come to it."),
  ask("How can a bug tell that it lives on a ball, without ever leaving it?", 1, [
    ["It can't, because it knows nothing about up and down", "It doesn't need up and down. Rulers and careful measuring are enough."],
    ["By adding up the angles of a big triangle", "Right. It never has to look from outside. The triangle does have to be big, because in a small one the difference is too tiny to measure."],
    ["By walking until it comes back to the start", "You can do that on a rolled-up sheet of paper too, and the geometry there is perfectly flat. Coming back tells you how the world is joined together, not whether it's curved."],
  ]),
  graph("The bug draws a circle", "Here you can compare the bug's circle on a table, a ball and a saddle. Change the size of the ball and the size of the circle, and see when the difference becomes noticeable.", "bugcircle", "For small circles the three lines run together, because a small piece of any smooth surface looks flat. As the circle grows, the distance around comes out too short on the ball and too long on the saddle. On the ball the distance even starts to shrink once the circle is past the middle. And the bigger the ball is, the bigger the circle has to be before you notice anything."),
  number("On a ball 40,000 km around, like the Earth, a bug draws a circle around the pole with a radius of 10,000 km, a quarter of the way around the ball. The circle is the equator. How many times the radius is the distance around? (On a table it would be 6.28.)", 4, "times", "The equator is 40,000 km long.", "40,000 ÷ 10,000 = 4, which is far less than 6.28. From that one number the bug could work out the size of its whole world."),
  read("How curved is it here?",
    "So a bug can tell that its world is curved. Next we'd like a number that says how curved it is at a particular place.",
    "Take a triangle on a ball of radius a, and see how far its angles go over 180 degrees. Call that the extra angle. It can't be the number we want, because on the same ball a small triangle has a small extra angle and a large triangle has a large one. We have to compare it with the size of the triangle.",
    "The rule turns out to be very simple: the extra angle equals the area of the triangle divided by a². The angle has to be in radians here, where 180 degrees is π. We'll test the rule on a triangle we already know, and then see why it has to work for all the others."),
  work("Test it on three right angles", ["We'll use the triangle we walked before, from the pole to the equator and back, with 90 degrees at every corner.",
    { kind: "free", shows: "A ball seen from above its northern half. The triangle from the pole to the equator and back is colored, and it has three right angles. Two more lines from the pole show that four such triangles make the northern half", view: { turn: 0, lift: 34 }, parts: [
      ...ball(), { arc: MIDDLE, r: 1, from: 0, to: 180, around: TOP, dash: true, tone: "quiet", weight: "thin", name: "equator" }, { line: [...overBall(TOP, WEST), ...overBall(WEST, EAST), ...overBall(EAST, TOP)], closed: true, fill: true, tone: "gold", weight: "thick", name: "triangle" },
      ...[45, 135].map((around): Part => ({ line: overBall(TOP, globe(-0.01, around)), tone: "purple", dash: true, name: "others" })), corner(TOP, WEST, EAST, { name: "corners", tone: "orange" }), corner(WEST, TOP, EAST, { name: "corners", tone: "orange" }), corner(EAST, TOP, WEST, { name: "corners", tone: "orange" }),
      { line: [MIDDLE, WEST], dash: true, tone: "ink", label: "a", side: "above", name: "radius" }, { dot: MIDDLE, size: 0.8, name: "radius" },
    ] }], [
    ["Extra angle: 270 − 180 = 90 degrees", "Three right angles make 270, and a flat triangle would have 180.", point("corners")],
    ["In radians: π/2", "180 degrees is π, so 90 degrees is half of that."],
    ["Area: an eighth of the ball", "Four triangles like this one fit around the pole and cover the northern half, and four more would cover the southern half.", "How many such triangles cover the whole ball?", point("triangle", "+others")],
    ["4 π a² / 8 = π a²/2", "The surface of a whole ball is 4 π a², and we have an eighth of it.", point("triangle", "radius")],
    ["(π/2) / (π a²/2) = 1/a²", "Dividing the extra angle by the area gives 1/a², just as the rule says.", point("corners", "triangle")],
    ["On the Earth, sides of 1,000 km: 433,000 / 6,371² = 0.0107", "Now let's use the rule on something we don't know yet. A triangle with these sides has an area of about 433,000 square kilometers, and the Earth's radius is 6,371 km. The answer is in radians, and it comes to about 0.6 degrees."],
  ], "So even a triangle 1,000 km on a side has only 0.6 degrees too many, which is why you never notice it on a walk."),
  work("Why it holds for every triangle", ["Our test triangle was a very special one. To get to all the others, take any triangle on the ball and cut it in two, from one corner to the opposite side.",
    { kind: "free", shows: "A triangle on a ball, with sides that bulge a little. A cut from the upper corner to the opposite side makes two triangles, a golden and a blue one", view: { turn: 0, lift: 8 }, parts: [
      { line: [...overBall(LOWER, FOOT), ...overBall(FOOT, UPPER), ...overBall(UPPER, LOWER)], closed: true, fill: true, tone: "gold", name: "golden" }, { line: [...overBall(FOOT, OTHER), ...overBall(OTHER, UPPER), ...overBall(UPPER, FOOT)], closed: true, fill: true, tone: "blue", name: "blue" }, { line: overBall(UPPER, FOOT), tone: "ink", weight: "thick", name: "cut", label: "cut", side: "right" },
      mark(LOWER, FOOT, UPPER, 9, { name: "golden, outer" }), mark(OTHER, FOOT, UPPER, 9, { name: "blue, outer" }), mark(FOOT, LOWER, UPPER, 7, { tone: "purple", name: "foot" }), mark(FOOT, UPPER, OTHER, 9, { tone: "green", name: "foot" }), mark(UPPER, LOWER, FOOT, 9, { tone: "orange", name: "pieces" }), mark(UPPER, FOOT, OTHER, 11, { tone: "orange", name: "pieces" }),
    ] }], [
    ["At the foot of the cut there are two new angles, together 180 degrees", "They sit side by side on a straight line, and that's half a turn.", point("foot", "cut")],
    ["All angles of the two parts: the angles of the whole, plus 180", "The corner we cut through is split between the two parts, but its two pieces still add up to the old angle. The only thing we've added is the 180 at the foot.", point("pieces", "outer", "foot")],
    ["Extra angles of the two parts: the angles of the whole, plus 180, minus 2 × 180", "To get an extra angle you subtract 180, and we have two triangles now, so we do it twice.", point("golden", "blue")],
    ["= the angles of the whole, minus 180", "And that's exactly the extra angle of the triangle we started with.", "You add 180 and take away 360. How does that compare with the whole triangle?"],
    ["The extra angles add up, just as the areas do", "You can cut the parts again, and go on until the triangles are tiny, and it stays true at every cut."],
  ], "A ball is the same everywhere, so equal tiny pieces must have equal extra angles. That means twice the area always has twice the extra angle, whatever the shape of the triangle."),
  read("One number for each place",
    "So if you divide the extra angle by the area, you get 1/a² for every triangle on the ball, and that's the number we wanted. We call it the curvature. It's large on a small ball and almost zero on a huge one, which is why a huge ball looks flat when you're standing on it.",
    "Curvature can change from place to place. An egg, for example, is more curved at its tip than on its side. It can also be negative. On a saddle the angles of a triangle add up to less than 180 degrees, and circles come out too long.",
    { kind: "free", shows: "Three triangles with equal sides. On the ball the sides bulge out, and every corner has 80 degrees. On the table they are straight, with 60 degrees. On the saddle they bend inward, with 40 degrees", parts: [[20, "ball", "orange"], [0, "table", "ink"], [-20, "saddle", "blue"]].flatMap(([more, name, tone], i): Part[] => [
      { line: bent(3 * i, Number(more) / 2), closed: true, fill: true, tone: tone as Tone, name: String(name) }, ...list(3, (k): Part => { const all = bent(3 * i, Number(more) / 2); return { angle: [all[(k * 12 + 1) % 36], all[k * 12], all[(k * 12 + 35) % 36]], tone: tone as Tone, name: String(name) }; }),
      { text: `${name}\n${["over 180°", "180°", "under 180°"][i]}`, at: [3 * i, -1.45], small: true, name: String(name) },
    ]) }),
  read("Curved only from outside",
    "Some things that look curved to us have no curvature at all. Roll a sheet of paper into a tube. The paper bends, but no part of it gets stretched, so a triangle drawn on it keeps the same sides and the same angles. Every measurement the bug makes comes out the way it did on the table, so for the bug the tube is flat.",
    { kind: "pair", stacked: true, names: ["The sheet", "Rolled into a tube"],
      left: { kind: "free", shows: "A flat sheet of paper with a triangle on it", parts: [{ line: box(-Math.PI, 0, Math.PI, 2), closed: true, fill: true, tone: "gold", name: "paper" }, { line: PAPER, closed: true, fill: true, tone: "orange", weight: "thick", name: "triangle" }] },
      right: { kind: "free", shows: "The same sheet, bent into a tube. The triangle has bent along with it, but each of its sides is as long as before", view: { turn: 0, lift: 16 }, parts: [
        { line: [...list(19, (i): Space => [cos(180 + 10 * i), sin(180 + 10 * i), 0]), ...list(19, (i): Space => [cos(10 * i), -sin(10 * i), 2])], closed: true, fill: true, tone: "gold", name: "paper" }, { circle: [0, 0, 2], r: 1, around: TOP, fill: true, tone: "gold", name: "paper" },
        { line: PAPER.flatMap(([x, y], k) => list(10, (i): Space => { const [x2, y2] = PAPER[(k + 1) % 3], a = x + ((x2 - x) * i) / 10; return [Math.sin(a), -Math.cos(a), y + ((y2 - y) * i) / 10]; })), closed: true, fill: true, tone: "orange", weight: "thick", name: "triangle" },
      ] } },
    "When we talk about curvature, then, we mean the kind you can measure from inside. What the thing looks like from outside doesn't matter."),
  ask("Which of these surfaces is curved for a bug that lives on it?", 2, [
    ["A sheet of paper rolled into a tube", "Rolling doesn't stretch the paper, so all the distances and angles on it stay the same."],
    ["A sheet of paper folded in the middle", "The bug walks across the fold and measures nothing unusual, because the paper wasn't stretched."],
    ["The skin of an orange", "Right. If you try to press a piece of peel flat on the table, it tears. You can't flatten it without stretching it."],
  ]),
  read("Our space, too",
    "Now for ourselves. Could our own space, with its three dimensions, be curved? We can't step outside it and look, but we've just seen that we don't have to. We can measure, the way the bugs do.",
    "People often ask what space would be curving into. It doesn't need to curve into anything. The bug on the ball never used the room around the ball for any of its tests. When we say that space is curved, we only mean that our measurements don't come out the way flat geometry says they should."),
  read("Measure a ball",
    "The bug compared the distance around a circle with its radius. We have one more dimension, so we'll use a ball. First measure the area A of its surface. In flat space A = 4 π r², so the area tells you what the radius ought to be, which is √(A/4π). Then drill a hole to the center and measure the real radius r with rulers. The difference tells you about the curvature inside:",
    "extra radius = r − √(A/4π)",
    "For example, if the surface is 12.57 square meters, the radius ought to be 1 meter. If the rulers in the hole say 1.01 meters, the extra radius is 1 centimeter.",
    { kind: "free", shows: "A ball cut open through its middle, with a narrow hole from the surface down to the center. The rulers in the hole measure r = 1.01 meters. From the area of the surface one would expect a radius of 1 meter", parts: [
      { circle: [0, 0], r: 1, fill: true, tone: "blue", weight: "thick", name: "surface" }, { line: box(-0.07, 0, 0.07, 0.995), closed: true, fill: true, tone: "gold", weight: "thin", name: "hole" }, ...list(10, (i): Part => ({ line: [[-0.07, i / 10], [0.07, i / 10]], tone: "orange", weight: "thin", name: "hole" })), { arrow: [[-0.18, 0], [-0.18, 0.985]], both: true, tone: "orange", label: "1.01 m", side: "left", name: "measured" },
      { line: [[0, 0], polar(1, -35)], dash: true, name: "expected" }, { text: "expected: 1 m", at: [-0.02, -0.53], small: true, name: "expected" }, { dot: [0, 0] }, { text: "A = 12.57 m²", at: [1.6, 0.72], tone: "blue", name: "surface" },
    ] },
    "A radius that's too long means that space is curved the way the bug's ball was, since there too we found a lot of radius for a small circle. If the extra radius is zero, space in there is flat on average.",
    "The words “on average” matter. In three dimensions you can lay a surface in many different directions, and the curvature can be different for each. To describe it completely at one point takes six numbers, in a table like the one for the stress in a solid. But the average is all we need for what comes next."),
  read("Matter does it",
    "In 1915 Einstein proposed that our space really is curved, and that mass is what curves it. He could also say by how much. Take a ball small enough that the matter inside is spread evenly. Then the extra radius depends only on the total mass M in the ball. It doesn't matter how big the ball is or what it's made of:",
    "extra radius = G M / (3 c²)",
    "Here G is Newton's constant of gravity, 6.67 × 10⁻¹¹, and c is the speed of light. Twice the mass gives twice the extra radius, but because c² is so enormous, it takes an enormous mass to get anything you'd notice.",
    "You can't derive this from the bugs. They only showed us how to measure curvature, and this is a law about what causes it. Like any law of nature, we believe it because its consequences have been checked, and we'll see several of them. But first let's find out how big the effect is for the whole Earth."),
  work("The missing millimeters", ["The Earth's mass is 6 × 10²⁴ kg. We'll pretend it's spread evenly, so that we can use the formula."], [
    ["G M = 6.67 × 10⁻¹¹ × 6 × 10²⁴ = 4 × 10¹⁴", "This is the top of the formula."],
    ["3 c² = 3 × 9 × 10¹⁶ = 2.7 × 10¹⁷", "This is the bottom. The speed of light is 3 × 10⁸ m/s, so its square is 9 × 10¹⁶."],
    ["4 × 10¹⁴ / (2.7 × 10¹⁷) = 0.0015 m", "The top is in m³/s² and the bottom in m²/s², so what's left is in meters.", "Now divide. Will it be kilometers, meters or millimeters?"],
  ], "So the center of the Earth is 1.5 millimeters farther down than you'd expect from the area of its surface. (The real Earth has a heavy iron core, which makes it about 2.) Nobody has ever measured this directly. We trust it because the same theory predicts other things that have been measured."),
  number("Spread evenly, the Earth's mass gives an extra radius of 1.5 mm. The Sun has 333,000 times that mass. What extra radius does the rule give for the Sun, in meters, if you spread its mass evenly too?", 500, "m", "The extra radius grows in proportion to the mass, and 1.5 mm is 0.0015 m.", "0.0015 × 333,000 = 500 m. The real Sun is much denser in the middle, which brings it up to about 2 km. But the Sun's radius is 696,000 km, so even that is only three parts in a million. In our neighborhood, space is very nearly flat."),
  read("And where there is no matter?",
    "If there's no matter inside the ball, the rule says that its extra radius is zero. It's tempting to conclude that empty space is flat, but remember that the extra radius is only an average. Space can curve one way in some directions, like a ball, and the opposite way in others, like a saddle, so that the average comes out zero.",
    "That's exactly what happens in the empty space around the Earth, and it's how a mass can have an effect far away from where it is."),
  read("The same for everybody",
    "So far we have a rule about space, and it isn't gravity yet. To get there, Einstein made one more demand: the rule has to be true for everyone who measures, no matter how they're moving.",
    "That's asking a lot. In the lessons on relativity we saw that someone flying past us measures different lengths and different times than we do. He even finds a different mass inside the ball, because energy counts as mass, and from his point of view all that matter is moving.",
    "But there's one thing we'd still agree on, and it's a combination of time and distance. If two flashes of light are a time t and a distance x apart, everyone gets the same value for",
    "t² − x²/c²",
    "In the lesson on space-time we set c equal to 1, and there it was simply t² − x²."),
  work("One number for two people", ["Let's try it. For us, two flashes are 5 seconds and 3 light-seconds apart, where a light-second is the distance light travels in one second. You fly past us at just the right speed for both flashes to happen right beside you. In the drawing, distance runs to the right and time runs upward.",
    { kind: "spacetime", size: 6, paths: [{ through: [[0, 0], [3, 5]], label: "you", tone: "purple" }], events: [{ x: 0, t: 0 }, { x: 3, t: 5, label: "second" }], also: [
      { text: "first", at: [-0.75, -0.45], name: "first" },
      { line: [[0, 0], [2.5, 0]], tone: "blue", weight: "thick", label: "3", side: "below" }, { line: [[2.5, 0], [2.5, 4.167]], tone: "orange", weight: "thick", label: "5", side: "right" },
    ] }], [
    ["For us: t² − x²/c² = 25 − 9 = 16", "The time is 5 seconds. Light needs 3 seconds to cover the distance, so x/c is 3 seconds.", point("3", "5")],
    ["For you: x = 0", "You were there for both of them, so as far as you're concerned they happened in the same place.", "How far apart are the two flashes for you?", point("you", "first", "event0", "second")],
    ["t² = 16, so your own clock shows 4 seconds between them", "The combination has to be 16 for you too, and in your case all of it is time.", point("you")],
    ["Test: 5 × √(1 − 0.6²) = 5 × 0.8 = 4", "We can check that with what we know about moving clocks. You cover 3 light-seconds in 5 seconds, so you're flying at 0.6 of the speed of light, and your clock runs slow by the factor √(1 − v²/c²)."],
  ], "You and we disagree about the time and about the distance, but we agree about the combination."),
  read("Time must take part",
    "This combination does the job that distance did for the bugs. So the world we have to measure isn't just space. It has four directions, three of space and one of time, and we measure the fourth one with clocks instead of rulers.",
    "Now go back to Einstein's demand. Someone flies past and measures the same ball. To measure its size he has to look at all of it at one moment, but his “now” isn't our “now.” In the drawing the blue stripe is the ball, sitting still while time goes by, and his “now” is the slanted line across it. So part of what he calls distance is, for us, a difference in time.",
    { kind: "free", shows: "A map with place to the right and time upward. The ball is an upright stripe, for it stays where it is. Our line of now crosses it level. The line of now of someone who flies past is slanted, so on its way across the ball it also climbs in our time", parts: [
      { line: box(1.2, 0, 3.2, 3.1), closed: true, fill: true, tone: "blue", weight: "thin", name: "ball" }, { text: "ball", at: [2.2, 0.36], small: true, tone: "blue", name: "ball" }, { arrow: [[0, 0], [4.7, 0]], tone: "quiet", weight: "thin", name: "axes" }, { text: "place", at: [4.35, -0.32], small: true, tone: "quiet", name: "axes" }, { arrow: [[0, 0], [0, 3.4]], tone: "quiet", weight: "thin", label: "time", side: "above", name: "axes" },
      { line: [[0, 1.1], [4.6, 1.1]], dash: true, tone: "ink", name: "ours" }, { text: "our now", at: [4.2, 0.8], small: true, name: "ours" }, { line: [[0, 0.56], [4.6, 2.63]], tone: "orange", weight: "thick", name: "his" }, { text: "his now", at: [3.95, 2.78], tone: "orange", small: true, name: "his" },
      { arrow: [[3.2, 1.1], [3.2, 2]], tone: "purple", weight: "thick", label: "our time", side: "right", name: "climb" },
    ] },
    "If the extra radius is going to come out right for him as well, it can't be enough to curve space. Time has to be curved too.",
    "In four dimensions, the curvature at one point takes twenty numbers. Yet the demand that our simple rule about the extra radius works for everybody is enough to give Einstein's complete law. We'll see later how that happens. First we should find out what curved time could possibly mean, and the best way in is to think about falling."),
  read("Everything falls alike",
    "It's an old observation, going back to Galileo, that everything falls the same way if the air doesn't interfere. A satellite has since compared two different metals and found no difference to about one part in 10¹⁵.",
    "That's stranger than it sounds, because mass does two different jobs. It decides how hard the Earth pulls on a thing, and it also decides how hard the thing is to get moving. A stone with twice the mass is pulled twice as hard and is twice as hard to move, so it falls exactly like the lighter one.",
    "But why should those two jobs always match so perfectly? Newton's theory works because they do, but it gives no reason. Einstein found one, and he found it by thinking about people in boxes."),
  work("A box that falls", ["Imagine a closed box far away from any star, with a rocket pulling it upward faster and faster. You're standing inside in a space suit, holding a stone and a feather. We've let the air out, so nothing holds the feather back.",
    { kind: "free", shows: "Three closed boxes, each with someone inside. A rocket pulls the first one upward, and its floor comes up toward a stone and a feather. The second stands on the ground, where the stone and the feather fall equally fast. The cable of the third is cut, and the box, the person and a key fall together", parts: [
      ...room(0, "pulled"), { arrow: [[0, 3.6], [0, 4.6]], tone: "orange", weight: "thick", name: "rope" }, ...[-0.95, 0.95].map((x): Part => ({ arrow: [[x, 0.08], [x, 0.95]], tone: "orange", weight: "thick", name: "floor" })), { text: "rocket pulls", at: [0, 5.2], small: true, name: "pulled" },
      { ground: [[2.5, 0], [6.3, 0]] }, ...room(4.4, "standing"), ...[3.45, 5.35].map((x): Part => ({ arrow: [[x, 1.95], [x, 0.95]], tone: "blue", weight: "thick", name: "fall" })), { text: "on the ground", at: [4.4, 5.2], small: true, name: "standing" },
      { line: box(7.3, 0, 10.3, 3.6), closed: true, fill: true, tone: "gold", weight: "thick", name: "box" }, { line: [[8.8, 3.6], [8.8, 4.05]], name: "cable" }, { line: [[8.8, 4.35], [8.8, 4.75]], name: "cable" }, { thing: "person", at: [8.8, 0.35], size: 0.85, name: "you" }, { text: "cable cut", at: [8.8, 5.2], small: true, name: "you" },
      { circle: [9.75, 2.62], r: 0.17, name: "keys" }, { line: [[9.75, 2.45], [9.75, 2.05], [9.92, 2.05]], name: "keys" }, { line: [[9.75, 2.2], [9.89, 2.2]], name: "keys" }, ...([[7.85, 1.8], [9.75, 1.8], [8.8, -0.12]] as Place[]).map(([x, y]): Part => ({ arrow: [[x, y], [x, y - 1]], tone: "blue", weight: "thick", name: "together" })),
    ] }], [
    ["The stone and the feather keep the speed they had", "Once you let go, nothing is pulling on them anymore.", "You let go of both, and the rocket goes on pulling the box. What do the stone and the feather do?", point("pulled")],
    ["The floor comes up and meets both at the same moment", "The floor keeps getting faster and they don't, so it catches up with them. To you it looks as if they both fell, side by side.", point("pulled", "+floor")],
    ["Put the same box on the ground: again both fall alike", "This time it's gravity, but from inside you can't see any difference.", point("standing", "+fall")],
    ["Now cut the cable of an elevator: you and your keys fall together", "It works the other way around too. The elevator falls just as fast as you do, so its floor no longer comes up to meet anything.", point("you", "+keys", "+together")],
    ["The keys float beside you", "They're falling exactly as you are, so inside the box it's as if gravity had been switched off.", "While you fall, you let go of the keys. What do you see?", point("you", "keys")],
  ], "This is why people float in a space station. The Earth still pulls on them with almost nine tenths of its pull down here, but they and the station are falling together."),
  read("Not even light can tell",
    "Einstein took this completely seriously. He said that in a small closed box, no experiment of any kind can tell gravity from acceleration. It's called the principle of equivalence, and it answers the puzzle about the two jobs of mass. If falling is just the floor coming up to meet things, then of course everything falls the same way.",
    "But “no experiment” includes experiments with light. Send a flash straight across the accelerating box. While it's on its way, the box picks up a little more speed, so the flash hits the far wall slightly too low. The dotted outline shows where the box was when the flash set out. For someone inside, the light has bent downward.",
    { kind: "pair", names: ["Seen from outside", "Seen in the box"], rough: "The drop is drawn very much too large.",
      left: { kind: "free", shows: "A box that is pulled upward. A flash of light crosses it along a straight horizontal line. While it is on its way the box moves up, so the flash meets the far wall below the place across from the start", parts: [
        { line: box(0, 0.6, 3, 3.6), closed: true, fill: true, tone: "gold", name: "box" }, { line: box(0, 0, 3, 3), closed: true, dash: true, tone: "ink", name: "before" }, { arrow: [[1.5, 3.7], [1.5, 4.5]], tone: "blue", weight: "thick", name: "pull" },
        { arrow: [[0, 2.1], [3, 2.1]], tone: "orange", weight: "thick", name: "light" }, { dot: [0, 2.1], tone: "orange", size: 1.2 },
      ] },
      right: { kind: "free", shows: "The same flash for someone in the box. It starts level and bends down, and it meets the far wall lower than it started", parts: [
        { line: box(0, 0.6, 3, 3.6), closed: true, fill: true, tone: "gold", name: "box" }, { line: [[0, 2.7], [3, 2.7]], dash: true, tone: "quiet", name: "level" }, { arrow: list(16, (i): Place => [i / 5, 2.7 - 0.6 * (i / 15) ** 2]), tone: "orange", weight: "thick", name: "light" }, { dot: [0, 2.7], tone: "orange", size: 1.2 },
      ] } },
    "And if it happens in that box, it has to happen in the box on the ground as well. Light falls too."),
  read("What no box can hide",
    "The box has to be small, though. In a big box falling toward the Earth, two stones that start side by side slowly drift together, because each of them falls toward the Earth's center. Two stones that start one above the other drift apart, because the lower one is closer to the Earth and gets pulled harder.",
    { kind: "free", shows: "A large box above the Earth with four stones in it. All are pulled toward the center of the Earth: the two at the sides at a slant toward each other, the lower one hardest, the upper one least", parts: [
      { line: list(25, (i) => earth(1.7, 150 - 5 * i)), closed: true, fill: true, tone: "blue", weight: "thin", name: "Earth" }, { text: "Earth", at: [0, -1.95], small: true }, { line: box(-2.5, -1.1, 2.5, 4.3), closed: true, fill: true, tone: "gold", weight: "thick", name: "box" },
      ...([[0, 3.7, "above"], [0, 1.1, "below"], [-1.7, 2.4, "sides"], [1.7, 2.4, "sides"]] as [number, number, string][]).flatMap(([x, y, name]): Part[] => {
        const far = Math.hypot(x, y + 3.2), pull = 32 / far ** 3;
        return [...(x ? [{ line: [[x, y], [(x * 1.7) / far, ((y + 3.2) * 1.7) / far - 3.2]], dash: true, tone: "quiet", name } as Part] : []), { arrow: [[x, y], [x - x * pull, y - (y + 3.2) * pull]], tone: "orange", weight: "thick", name }, { dot: [x, y], size: 1.8, name }];
      }),
    ], rough: "The box is drawn far too big, so that the differences can be seen." },
    "You can't get rid of this by falling, and it's what causes the tides. It should also remind you of the bug on the ball, whose straight paths started side by side and then came together. Here the paths of two falling stones do the same thing. This leftover is the real sign of curvature."),
  work("How strong is what is left over?", ["Let's see how big this leftover is. Our box is at a distance r from the center of the Earth, where the pull on each kilogram is g = G M/r², and it holds stones a small distance s apart.",
    { kind: "pair", names: ["Two side by side", "What is left over"],
      left: { kind: "free", shows: "Two stones side by side, a distance s apart, both at the distance r from the center of the Earth. Seen from there they are the angle s/r apart. The pull g on the right stone has a small part toward the left one", points: { E: [0, 0], A: [0, 4], B: [1.2, 3.816] }, parts: [
        { line: "E A", tone: "quiet", weight: "thin", label: "r", side: "left" }, { line: "E B", tone: "quiet", weight: "thin" }, { angle: "B E A", label: "s/r", out: 1.7 }, { line: "A B", weight: "thin", label: "s", side: "above" }, { arrow: [[0, 4], [0, 2.4]], tone: "blue", name: "pulls" }, { arrow: [[1.2, 3.816], [0.72, 2.29]], tone: "blue", name: "pulls" },
        { arrow: [[1.2, 2.29], [0.72, 2.29]], tone: "orange", label: "g s/r", side: "right", name: "part" }, { line: [[1.2, 3.816], [1.2, 2.29]], dash: true, tone: "quiet", name: "part" }, { dot: "A", size: 1.7 }, { dot: "B", size: 1.7 },
      ] },
      right: { kind: "free", shows: "What is left over around a place in the falling box: 2 units outward above and below, and 1 unit inward from both sides, from the front and from the back", view: { turn: 28, lift: 20 }, parts: [
        { arrow: [[0, 0, 2.55], [0, 0, 4.15]], tone: "orange", weight: "thick", label: "+2", side: "right", name: "up" }, { arrow: [[0, 0, 1.85], [0, 0, 0.25]], tone: "orange", weight: "thick", name: "up" }, { arrow: [[1.4, 0, 2.2], [0.6, 0, 2.2]], tone: "blue", weight: "thick", label: "−1", side: "below", name: "side" }, { arrow: [[-1.4, 0, 2.2], [-0.6, 0, 2.2]], tone: "blue", weight: "thick", name: "side" },
        { arrow: [[0, 1.4, 2.2], [0, 0.6, 2.2]], tone: "purple", weight: "thick", name: "deep" }, { arrow: [[0, -1.4, 2.2], [0, -0.6, 2.2]], tone: "purple", weight: "thick", name: "deep" }, { text: "−1", at: [-0.9, 1.35], tone: "purple", name: "deep" }, { dot: [0, 0, 2.2], size: 1.5 },
      ] } }], [
    ["One above the other: the pulls differ by 2 g s/r", "The pull goes as 1/r², so if you go up by 1% of r, it gets 2% weaker. Going up by s is a fraction s/r of r, so the pull changes by a fraction 2 s/r.", point("+right.up")],
    ["Side by side: both are pulled toward the center, at a slight angle s/r", "Seen from the center of the Earth, the stones are s apart at a distance r, and that's the angle in radians.", point("left.s/r", "left.s", "left.r", "left.pulls")],
    ["So they are drawn together by g s/r", "The pulls aren't quite parallel, so a small fraction s/r of the pull on one stone points toward the other.", point("+left.part", "left.pulls")],
    ["In units of g s/r: +2 up and down, −1 in each direction sideways", "We'll count stretching as plus and squeezing as minus, so that we can compare them.", point("right.up", "+right.side", "+right.deep")],
    ["2 − 1 − 1 = 0", "The stretching and the squeezing balance exactly.", "There is one direction up and down, but two sideways. What do you get if you add up all three?", point("right.up", "right.side", "right.deep")],
  ], "This is the rule for the empty ball again, now in falling stones: the average is zero, but the separate directions aren't. The effect is small, though. Two stones 1 meter apart, one above the other, have drifted only half a centimeter farther apart after a minute, which is why you can't see it in a small box in a short time."),
  ask("You are in a small closed box and you float. Can you find out whether you are far from all stars or falling freely toward the Earth?", 0, [
    ["No, not in a small box and a short time", "Right. Everything floats in both cases. You'd need a big box or a long time to see things drift together or apart."],
    ["Yes, by letting go of a stone and watching it", "It floats beside you in both cases, because it falls just as you do."],
    ["Yes, by sending a beam of light across the box", "The light crosses in a straight line in both cases. That was Einstein's step beyond Galileo: even light can't tell you."],
  ]),
  ask("A small ball of empty space lies high above the Earth. By the rule its extra radius is zero. Does that mean there is no curvature up there?", 1, [
    ["Yes, zero extra radius means zero curvature", "It's natural to read it that way, but the extra radius is only an average over all directions. Space can still curve one way up and down and the opposite way sideways."],
    ["No, opposite curvatures cancel in the average", "Right. Two falling stones drift apart if one is above the other, and drift together if they're side by side. With no curvature they'd do neither."],
    ["No, so the rule must fail near a heavy body", "The rule is fine. It only tells you the average, and wherever there's no matter the average is zero, even close to the Earth."],
  ]),
  read("The clock upstairs",
    "The box also tells us what gravity does to time. Imagine a rocket that keeps speeding up, gaining a speed g every second. It has one clock at the front and one at the back, a distance H apart. Every time the front clock ticks, it sends a flash of light to the back. How often do those flashes arrive?",
    { kind: "free", shows: "A rocket that speeds up along its axis, to the right. A clock at its front sends flashes to a clock at its back, a distance H away", parts: [
      { line: [[0, -1], [6.4, -1], [7.5, -0.7], [8.5, 0], [7.5, 0.7], [6.4, 1], [0, 1]], closed: true, fill: true, tone: "blue", weight: "thick", name: "rocket" }, { line: [[0, 1], [-0.7, 1.7], [1.2, 1]], closed: true, fill: true, tone: "blue", name: "rocket" }, { line: [[0, -1], [-0.7, -1.7], [1.2, -1]], closed: true, fill: true, tone: "blue", name: "rocket" }, { thing: "flame", at: [0, 0], size: 1.5, turn: 90, name: "flame" },
      { thing: "clock", at: [0.9, 0], size: 1.1, name: "clocks" }, { thing: "clock", at: [6.4, 0], size: 1.1, name: "clocks" }, ...[2.1, 3.3, 4.5].map((x): Part => ({ arrow: [[x + 0.95, 0], [x, 0]], tone: "gold", weight: "thick", name: "flashes" })), { text: "flashes", at: [3.7, 0.55], small: true, tone: "gold" },
      { span: [[0.9, -1], [6.4, -1]], away: -17, label: "H", side: "below" }, { arrow: [[2.6, 1.7], [4.8, 1.7]], tone: "orange", weight: "thick", label: "g", side: "above" }, { text: "back", at: [0.9, -2], small: true }, { text: "front", at: [6.4, -2], small: true },
    ] },
    "You can guess the answer before doing any calculation. While a flash is traveling toward the back, the back is rushing to meet it, faster and faster. So the flashes should arrive more often than they were sent."),
  work("Count the flashes", ["Let's find out how much more often, by following one flash from the front to the back. In this drawing time runs to the right. The two curves are the front and the back of the rocket, bending upward as it speeds up, and the golden lines are two flashes.",
    { kind: "free", shows: "The front and the back of a rocket against time, two equal curves that bend upward, one above the other. Two flashes leave the front one tick apart and run down to the back, which comes up to meet them. They arrive closer together than they left", points: { A: [0, 3], B: [2.649, 0.351], C: [3, 3.45], D: [5.133, 1.317] }, parts: [
      { arrow: [[0, 0], [6.3, 0]], tone: "quiet", weight: "thin", name: "axes" }, { text: "time", at: [6.1, -0.42], small: true, tone: "quiet", name: "axes" }, { arrow: [[0, 0], [0, 5.2]], tone: "quiet", weight: "thin", label: "height", side: "above", name: "axes" }, { curve: "3 + 0.05 x^2", from: 0, to: 5.8, tone: "blue", name: "front" }, { curve: "0.05 x^2", from: 0, to: 5.8, tone: "purple", name: "back" }, { text: "front", at: [5.35, 4.95], tone: "blue", small: true, name: "front" }, { text: "back", at: [5.95, 1.25], tone: "purple", small: true, name: "back" },
      { arrow: "A B", tone: "gold", weight: "thick", name: "flash" }, { arrow: "C D", tone: "gold", weight: "thick", name: "second" }, { span: [[0, 0], [2.649, 0]], away: -10, label: "about H/c", side: "below", name: "time" }, { arrow: [[2.95, 0.435], [2.95, 1.6]], tone: "orange", weight: "thick", label: "v", side: "right" },
      { line: ["C", [3, 4.45]], dash: true, tone: "green", name: "leave" }, { arrow: [[0, 4.3], [3, 4.3]], both: true, tone: "green", weight: "thin", label: "leave", side: "above", name: "leave" }, { line: ["D", [5.133, -1.15]], dash: true, tone: "green", name: "arrive" }, { line: ["B", [2.649, -1.15]], dash: true, tone: "green", name: "arrive" }, { arrow: [[2.649, -1], [5.133, -1]], both: true, tone: "green", weight: "thin", label: "arrive", side: "above", name: "arrive" },
    ], rough: "A real rocket gains speed far more slowly." }], [
    ["It needs a time of about H/c", "The flash has to cover a distance H at the speed of light.", point("flash", "time")],
    ["In that time the back has gained a speed v = g H/c", "It gains g every second, and the trip takes H/c seconds. The front speeds up too, but for this flash it only matters how fast the front was going when the flash left.", "The rocket gains the speed g in each second. How much does it gain during the flight of the flash?", point("back", "+v")],
    ["Moving toward the flashes, it meets them more often, by the fraction v/c", "If you run into the waves, you meet more crests each second. At a tenth of the speed of the waves you'd meet a tenth more, so here it's v/c more.", point("+leave", "+arrive", "flash", "second")],
    ["v/c = g H/c²", "Now we put in the speed we just found."],
    ["rate at the front = rate at the back × (1 + g H/c²)", "So when the back compares the arriving flashes with its own clock, it finds that the front clock runs faster, by the fraction g H/c².", point("leave", "arrive")],
  ], "Someone at the front, looking back, sees the back clock running slow. So they agree about which clock is the fast one."),
  read("From the rocket to the tower",
    "Now use the principle of equivalence. Standing on the ground is just like standing in that rocket, and since no experiment can tell them apart, comparing two clocks can't either. So a clock at the top of a tower has to run faster than one at the bottom, by the fraction g H/c².",
    "It isn't a fault in the clock. Any kind of clock would show the same thing, and so would atoms, heartbeats and radioactive stones. If everything that happens goes faster by the same amount, then the only sensible thing to say is that time itself runs faster up there."),
  work("There is no way around it", ["Maybe you don't trust an argument about rockets. Here's another one that uses only energy. We'll take a small mass m on a round trip, going down as a stone and coming back up as light.",
    { kind: "free", shows: "A round trip between the ground and a height H. On the left the mass falls as a stone, on the right light goes up. At the bottom there is the energy m c² + m g H", parts: [
      { ground: [[-3.6, 0], [3.6, 0]] }, { line: [[-3.6, 3.6], [3.6, 3.6]], dash: true, tone: "quiet", name: "height" }, { span: [[3.3, 0], [3.3, 3.6]], label: "H", side: "right", name: "height" }, { dot: [-1.8, 3.6], size: 2.2, tone: "orange", name: "stone" }, { arrow: [[-1.8, 3.3], [-1.8, 0.75]], tone: "orange", weight: "thick", label: "stone", side: "left" },
      { wave: [[1.8, 0.75], [1.8, 3.4]], tip: true, tone: "gold", label: "light", side: "right" }, { text: "m c²", at: [-1.8, 4.2], tone: "orange", name: "stone" }, { text: "m c² + m g H", at: [0, 0.45], name: "below" }, { text: "m c²", at: [1.8, 4.2], tone: "gold", name: "top" }, { thing: "clock", at: [-3, 0.58], size: 1, name: "clock" },
    ] }], [
    ["Let the mass m fall from a height H. It arrives with m c² + m g H", "It has the energy of its mass, plus the energy it gained by falling.", point("stone", "below", "height")],
    ["Turn all of it into light, and send the light up. At the top turn it back into mass", "Energy and mass can be turned into each other, and no law forbids doing it completely.", point("below", "light")],
    ["If the light lost nothing: more mass than at the start", "Then you could go around again and end up with even more. You'd have a machine that makes energy out of nothing, and there's no such thing.", "Suppose the light lost nothing on the way up. What would you have at the top?"],
    ["So the light loses m g H of its m c²: the fraction g H/c²", "That's what it takes to come out even. (The light really started with m c² + m g H, but the second piece is far too small to change the fraction.)", point("light", "below", "+top", "height")],
    ["Its frequency is lower at the top by g H/c²", "The energy of a photon is h f, where h is Planck's constant, so light with less energy has a lower frequency.", point("light", "top")],
    ["The clock below is slow", "Crests can't disappear on the way up. If fewer of them arrive each second than the clock at the bottom says were sent, then one second on the bottom clock must be longer than one second at the top.", point("+clock")],
  ], "We never mentioned a rocket, and we got the same fraction, g H/c²."),
  number("A clock stands on a mountain at 3,000 m. With g = 10 and c² = 9 × 10¹⁶, how many microseconds does it gain in a year (3.16 × 10⁷ s) on a clock at sea level?", 10.5, "µs", "The fraction is g H/c². Multiply it by the seconds in a year, and then by a million to get microseconds.", "10 × 3,000 ÷ (9 × 10¹⁶) = 3.3 × 10⁻¹³. Times 3.16 × 10⁷ s, that's 1.05 × 10⁻⁵ s, or 10.5 microseconds. Even in 80 years it adds up to less than a thousandth of a second."),
  ask("Who ages faster, someone who lives on a mountain or someone who lives by the sea?", 1, [
    ["The one by the sea", "It's the other way around. Clocks run slower lower down."],
    ["The one on the mountain", "Right. In a whole lifetime it comes to far less than a second, but it's real."],
    ["Neither, only clocks are affected", "Your body is a clock too. If your heart didn't follow along, you could tell from inside a closed box where you were."],
  ]),
  read("It has been seen",
    "For a height of one meter the fraction is g/c², or 10 ÷ (9 × 10¹⁶), which is about one part in 10¹⁶. How could anyone hope to measure that?",
    "In 1960 Robert Pound and Glen Rebka did it with gamma rays, which are light of very high frequency, sent up and down a tower 22.5 meters high. Certain iron nuclei absorb gamma rays only if the frequency is exactly right, to within a fantastically small fraction. If the frequency shifts even slightly on the way, the rays go straight through. The shift was there, about 2.5 parts in 10¹⁵, just as predicted.",
    "In 1971 atomic clocks were flown around the world on airliners, and they came home with the expected differences. Today's best clocks can see the effect over a height of about one millimeter."),
  read("From the Sun to the center of the Earth",
    "Starlight shows it too. Light climbing away from a star loses energy, so it reaches us slightly redder than it started. For light that gets all the way out, G M/R takes the place of g H, where M and R are the mass and radius of the star, so the fraction it loses is G M/(R c²). For the Sun the shift is only two parts in a million, and the churning of its gases makes it hard to see. A white dwarf packs the mass of a Sun into something the size of the Earth, so its shift is a hundred times bigger and has been measured quite well.",
    "What about the ground under our feet? Nobody has put a clock at the center of the Earth, but we can add up the effect all the way down. Since the Earth was formed, its center has fallen about two and a half years behind the surface."),
  graph("Clocks high above the Earth", "Our formula g H/c² assumes that g stays the same all the way up. If you go high enough, gravity gets weaker, and each extra kilometer helps less. Raise a clock above the Earth and see what it gains.", "gravclock", "At 20,000 km, the height of navigation satellites, a clock gains about 46 microseconds a day. But the satellites are also moving, and moving clocks run slow, which costs them 7."),
  number("Satellite clocks gain 46 microseconds a day from height and lose 7 from speed. How much do they gain in all?", 39, "µs a day", "One effect speeds the clock up and the other slows it down, so subtract.", "46 − 7 = 39 microseconds. Light goes about 12 km in that time, so after one day every distance measured to a satellite would be wrong by that much. (Your position on the map wouldn't be off by 12 km, though. The error is nearly the same for all the satellites, and a receiver can remove most of a shared error.) The solution is to build the clocks to tick slightly slow, so that they run right once they're in orbit."),
  read("Space and time together are curved",
    "Now we can go back to the bug's square and try it in space-time. Two of its sides will be heights, and the other two will be times. A clock that stays in one place is still moving through time, so just by waiting it draws a side of our square. In the drawing time runs upward, so the clocks at the bottom and the top of a tower draw the two vertical sides.",
    { kind: "free", shows: "A square made of height and time. The left side is a clock at the foot of a tower, the right side one at its top. Flashes from halfway up start both at the same moment. When the top clock has counted 100 seconds, the clock at the foot has not got there yet, and a gap is left", parts: [
      { arrow: [[-1.7, -1.7], [-1.7, 4.4]], tone: "quiet", weight: "thin", label: "time", side: "above", name: "axes" }, { arrow: [[-1.7, -1.7], [4.4, -1.7]], tone: "quiet", weight: "thin", label: "height", side: "below", name: "axes" },
      { line: [[0, 0], [0, 4]], tone: "blue", weight: "thick", label: "100 s", side: "left", name: "foot" }, { line: [[2.8, 0], [2.8, 3.2]], tone: "purple", weight: "thick", label: "100 s", side: "right", name: "top" }, { text: "foot", at: [-0.6, -0.1], small: true, tone: "blue", name: "foot" }, { text: "top", at: [3.35, -0.1], small: true, tone: "purple", name: "top" },
      ...[0, 3.2].flatMap((y): Part[] => [[0, 1], [2.8, -1]].map(([x]): Part => ({ arrow: [[1.4, y - 1.4], [x, y]], tone: "gold", weight: "thin", name: "flashes" }))), ...[-1.4, 1.8].map((y): Part => ({ dot: [1.4, y], tone: "gold", size: 1.5, name: "flashes" })),
      { line: [[0, 3.2], [2.8, 3.2]], dash: true, tone: "quiet", name: "gap" }, { arrow: [[0.4, 3.2], [0.4, 4]], both: true, tone: "orange", label: "gap", side: "right", name: "gap" }, ...[[0, 0], [0, 4], [2.8, 0], [2.8, 3.2]].map(([x, y]): Part => ({ line: [[x - 0.15, y], [x + 0.15, y]], name: "ends" })),
    ], rough: "The gap is drawn very much too large." },
    "Start both clocks with a flash sent from halfway up, so that it reaches them at the same moment. Then let each clock count 100 seconds, which gives us two equal sides. When we compare the ends, again with flashes from halfway up, they don't match. The top clock got to 100 first. We've drawn a square with equal sides, and it doesn't close, which is exactly what happened to the bug on the ball."),
  read("Is it only the engine?",
    "You might object that the same thing happens in the rocket, where there's no gravity at all. That's true, but there it's our own doing. The engine keeps bending the paths of the clocks, so the sides of the square were never straight. Switch it off, and the square closes.",
    "Around the Earth there's no engine to switch off. You can get rid of the mismatch in one small place, by falling freely, but the tides show that you can't get rid of it everywhere at once. A bug would know what that means. Near the Earth, space and time together are curved."),
  read("What falling is",
    "So what does an object do in curved space-time if you leave it alone? In flat space-time it moves in a straight line at a steady speed. In the lesson on space-time we found something remarkable about that path: of all the ways to get from here and now to a certain place at a certain time, it's the one where your own clock counts the most time. Any detour makes you hurry, and moving clocks run slow.",
    "Einstein kept that rule for curved space-time. An object that's left alone moves so that its own clock counts the most time. The time on its own clock is called its proper time.",
    "Try it with a ball that you throw straight up and catch 2 seconds later. What should it do in between? Time runs faster higher up, so it pays to go up and spend some time there. But the ball has to be back in 2 seconds, and if it goes too high it has to rush, which slows its clock. Somewhere in between there's a best height.",
    { kind: "curves", x: [0, 2.15], y: [0, 10], names: ["time", "height"], curves: [{ of: "8.6 x (2 - x)", to: 2, label: "has to rush", tone: "purple", name: "high" }, { of: "4.9 x (2 - x)", to: 2, label: "the best", tone: "orange", name: "best" }, { of: "1.4 x (2 - x)", to: 2, label: "gains little", tone: "blue", name: "low" }], ticks: { x: [[2, "2 s"]] } }),
  work("Gain and loss in each second", ["Let's turn that into a formula. At some moment the ball is at a height h and has a speed v. How does its clock compare with the one in your hand? We'll assume that gravity is weak and the ball is slow, which is certainly true here.",
    { kind: "free", shows: "Two clocks. One stays below in your hand. The other flies with the ball, higher up by h, and moves upward with the speed v", parts: [
      { thing: "clock", at: [-1.7, 0], size: 1, name: "yours" }, { text: "in your hand", at: [-1.7, -1], small: true, name: "yours" }, { line: [[-0.9, 0], [3, 0]], dash: true, tone: "quiet", name: "height" }, { thing: "clock", at: [0.8, 2.6], size: 1, name: "ball" }, { text: "with the ball", at: [-1.15, 2.6], small: true, name: "ball" }, { line: [[1.6, 2.6], [3, 2.6]], dash: true, tone: "quiet", name: "height" },
      { arrow: [[0.8, 3.35], [0.8, 4.75]], tone: "orange", weight: "thick", label: "v", side: "right", name: "speed" }, { arrow: [[2.7, 0], [2.7, 2.6]], both: true, tone: "blue", label: "h", side: "right", name: "height" },
    ] }], [
    ["From its height it gains the fraction g h/c²", "This is the clock upstairs, with h as the difference in height.", point("height", "ball")],
    ["From its speed its clock runs at √(1 − v²/c²)", "And this is the moving clock from the lessons on relativity.", point("speed", "ball")],
    ["√(1 − v²/c²) is nearly 1 − v²/(2 c²), so it loses the fraction v²/(2 c²)", "When you take the square root of a number just below 1, the small missing piece is cut in half. The root of 0.99 is 0.99499, which is almost exactly 1 − 0.005. For a ball v²/c² is so tiny that you'd never see the difference.", "What is the root of 0.99, roughly?"],
    ["(g h − ½ v²) / c²", "That's the gain minus the loss. Added up over the whole trip, it has to be as large as possible."],
    ["m g h − ½ m v²: as large as possible", "We can multiply by m and by c², because they stay the same during the trip and can't change which path is best."],
    ["½ m v² − m g h: as small as possible", "If we flip the sign, the largest value becomes the smallest."],
  ], "And that's kinetic energy minus potential energy, added up over the trip. It's the principle of least action, and we already know that it gives Newton's law."),
  graph("The best throw", "You throw a ball straight up and catch it after a fixed time. The graph shows how much more time its clock has counted than yours, for throws of different heights. Find the best height.", "ownclock", "For 2 seconds the best height is 4.9 meters, and that's exactly how high a real ball goes if it comes back after 2 seconds. A lower throw gains too little from height, and a higher one loses too much by rushing. At twice the best height the two effects just cancel. The whole competition is over a few ten-millionths of a billionth of a second, and the ball gets it right every time."),
  read("Work one through: the best height",
    "We found the best height by trying different throws, but we can also get it from algebra. Say the ball goes up to a height h and is back after a time t. The gain depends on its average height during the trip, and the loss depends on the average of v², so those are the two averages we need.",
    "One fact gives us both of them. If something grows evenly from 0, the average of its square is one third of its final square. We used that in the lesson on least action. It's the area under the curve x² from 0 to 1, which is 1/3, because x² is the slope of x³/3. The horizontal line in the drawing covers the same area as the curve.",
    { kind: "curves", x: [0, 1.12], y: [0, 1.12], names: ["x", "x²"], curves: [{ of: "x^2", to: 1, name: "square" }], area: { from: 0, to: 1 }, levels: [{ y: 0.3333, label: "average: ⅓", to: 1 }], ticks: { x: [[1, "1"]], y: [[1, "1"]] } }),
  work("First the loss", ["In each second the loss is ½ v², if we leave out the c² for now. So we need the average of v², and we start from how the speed changes during the trip.",
    { kind: "curves", x: [0, 1.1], y: [0, 5], names: ["time", "speed"], curves: [{ of: "4 - 8 x", to: 0.5, name: "up" }, { of: "8 x - 4", from: 0.5, to: 1, tone: "blue", name: "down" }], ticks: { x: [[0.5, "t/2"], [1, "t"]] }, levels: [{ y: 2, label: "2 h/t", name: "average", to: 1 }], marks: [{ x: 0, name: "start", label: "4 h/t" }], also: [{ text: "up", at: [0.3, 2.6], tone: "orange", small: true, name: "up" }, { text: "down", at: [0.68, 2.6], tone: "blue", small: true, name: "down" }] }], [
    ["Average speed on the way up: 2 h/t", "The ball climbs h in half the total time, and h divided by t/2 is 2 h/t.", point("average")],
    ["It starts with 4 h/t", "The speed drops evenly to zero, so it must have started at twice its average.", point("up", "average", "+start")],
    ["The average of v²: ⅓ × 16 h²/t²", "Here's where we use our fact. The square of 4 h/t is 16 h²/t², and the average is a third of that.", "The speed goes evenly between 0 and 4 h/t. What is the average of its square?", point("up", "start")],
    ["Loss: ½ × 16 h²/(3 t²) = 8 h²/(3 t²)", "Half the average of v² is the loss. The way down is a mirror image of the way up, so it has the same average.", point("up", "down")],
  ]),
  read("Then the gain",
    "The gain is g times the average height. How far the ball is below its highest point grows as the square of the time from the top, so we can use the same fact again. On average the ball is h/3 below the top, which puts it at a height of 2 h/3, and the average gain is 2 g h/3.",
    { kind: "curves", x: [0, 1.1], y: [0, 1.25], names: ["time", "height"], curves: [{ of: "4 x (1 - x)", to: 1, name: "path" }], ticks: { x: [[1, "t"]], y: [[1, "h"]] }, levels: [{ y: 0.6667, label: "average: 2 h/3", name: "average", to: 1 }] },
    "What we want to make as large as possible is the gain minus the loss:",
    "2 g h/3 − 8 h²/(3 t²)"),
  work("Find the top", ["Which height h makes that the largest? The drawing shows the gain and the loss for every height, and we're looking for the place where the gain is farthest above the loss.",
    { kind: "curves", x: [0, 1.2], y: [0, 1.25], names: ["h", ""], curves: [{ of: "x", to: 1.15, tone: "blue", name: "gain" }, { of: "x^2", to: 1.1, tone: "orange", name: "loss" }], marks: [{ x: 1, name: "equal", drop: ["g t²/4", ""] }], also: [{ text: "gain", at: [0.3, 0.45], tone: "blue", name: "gain" }, { text: "loss", at: [0.74, 0.36], tone: "orange", name: "loss" }, { arrow: [[0.5, 0.25], [0.5, 0.5]], both: true, tone: "green", weight: "thin", name: "best" }, { line: [[0.5, 0], [0.5, 0.25]], dash: true, tone: "quiet", name: "best" }, { text: "best", at: [0.5, 0.1], small: true, tone: "green", name: "best" }, { text: "g t²/8", at: [0.5, -0.11], tone: "green", name: "best" }] }], [
    ["At h = 0 it is zero", "If the ball stays in your hand, it gains nothing and loses nothing.", point("gain", "loss")],
    ["It is zero again where 2 g h/3 = 8 h²/(3 t²)", "That's where the two curves cross, and the loss has caught up with the gain.", point("+equal", "gain", "loss")],
    ["g = 4 h/t², so h = g t²/4", "Multiply both sides by 3 and divide by 2 h, and then solve for h."],
    ["The best height is halfway: h = g t²/8", "The difference between gain and loss is a parabola, and a parabola has its top halfway between its zeros.", "A parabola is zero at h = 0 and at h = g t²/4. Where is its top?", point("+best", "gain", "loss")],
    ["Newton: ½ g (t/2)² = g t²/8", "In Newton's picture the ball falls from the top for a time t/2, and the height comes out the same."],
  ], "We've only compared throws of this one shape, but in the lesson on least action you saw that no other motion does better. So the ball does just what Newton says, and yet all it's doing is collecting as much time as it can."),
  number("A ball must be back in your hand after 4 seconds. How high should it go, if its own clock is to gain the most? Take g = 10.", 20, "m", "Use h = g t²/8, with t² = 16.", "10 × 16 ÷ 8 = 20 m, which is also how high a real ball goes if it's in the air for 4 seconds."),
  read("So small, and yet it turns a ball around",
    "Something about this may bother you. The clocks differ by only a few parts in 10¹⁶, so space-time is hardly curved at all. How can that be enough to turn a ball around in 2 seconds?",
    "The trouble is with the way we draw the path. In the combination t² − x²/c², one second counts as much as 300,000 km. So in space-time a throw of 2 seconds is 600,000 km long, about one and a half times the distance to the Moon, and in the middle of all that length the ball strays from a straight line by 5 meters.",
    { kind: "pair", stacked: true, names: ["As we like to draw it", "On one scale for both"],
      left: { kind: "free", shows: "The height of the ball against time, drawn as a tall arch: 5 m high, with 2 s only a little wider", parts: [{ arrow: [[-2, 0], [2.4, 0]], tone: "quiet", weight: "thin", label: "2 s", side: "below" }, { arrow: [[-2, 0], [-2, 2.6]], tone: "quiet", weight: "thin" }, { curve: "2.2 - 0.55 x^2", from: -2, to: 2, tone: "orange", weight: "thick" }, { arrow: [[0, 0], [0, 2.15]], both: true, tone: "ink", weight: "thin", label: "5 m", side: "right" }] },
      right: { kind: "free", shows: "The same throw with a second as long as 300,000 km. It is a line that no eye could tell from a straight one", parts: [{ line: [[-4.4, 0], [4.4, 0]], tone: "orange", weight: "thick" }, { span: [[-4.4, 0], [4.4, 0]], away: -15, label: "600,000 km", side: "below" }] } },
    "That's an extremely gentle curve. It only looks sharp when we draw it, because we make a second a few centimeters wide instead of 300,000 km."),
  read("The whole theory in two rules",
    "In this picture there's no force of gravity at all. There are just two rules. The first says how matter curves space-time: in any small ball, the extra radius is G M/(3 c²), and that's true for every observer, no matter how they're moving.",
    "The second says how things move in it: anything that's left alone follows the path of most proper time.",
    "The rules are short, but using them is hard. Written out for every direction, the first one becomes ten equations, and we'll see where they come from in the parts called “Going deeper.” Those equations also feed back on themselves, because curvature carries energy, and energy causes more curvature. People have solved a few simple cases with pencil and paper. Almost everything else takes large computers."),
  read("Going deeper: ten numbers for matter",
    "How can one small rule about a ball turn into ten equations? The secret is in the words “for every observer.” So let's see what matter looks like to someone who's flying past.",
    "Take some dust with a density ρ that's lying still, and fly past it at a speed v. For you each grain is moving, so it has more energy, by the factor γ = 1/√(1 − v²/c²). Lengths along your direction of flight are also shorter, so the grains are packed closer together, by the same factor γ. Altogether you find a density of γ² ρ.",
    "At 0.6 of the speed of light γ is 1.25, so each cubic meter holds 1.25 times as many grains and each one counts for 1.25. That makes the dust 1.56 times as dense for you as it is for us.",
    { kind: "pair", names: ["The dust at rest", "As you fly past"],
      left: { kind: "free", shows: "A cubic meter with grains of dust in rows of 4", parts: dust(4) },
      right: { kind: "free", shows: "The same dust for someone who flies to the right at 0.6 of the speed of light. The grains rush to the left, and now 5 of them fit into each row", parts: [...dust(5), { arrow: [[2.3, 3.7], [0.9, 3.7]], tone: "blue", weight: "thick", label: "dust: 0.6 c", side: "above", name: "motion" }] } }),
  read("Going deeper: an arrow with four parts",
    "The square in γ² is a clue. We can describe how you're moving with an arrow in space-time that has four parts, u_t, u_x, u_y and u_z. They tell us how far you go through time and through space, on our map, while your own clock advances by one. We measure time in meters of light travel, so that all four parts have the same units.",
    "If you're at rest, the parts are 1, 0, 0 and 0. If you fly along x, then γ of our seconds go by for each of yours, so u_t is γ, and in that time you cover some distance too, which makes u_x equal to γ v/c.",
    { kind: "free", shows: "Two arrows in a map with place to the right and time upward. The arrow of someone at rest goes straight up and is 1 long. The arrow of someone who flies at 0.6 of the speed of light reaches 1.25 up and 0.75 to the right", parts: [
      { arrow: [[0, 0], [1.7, 0]], tone: "quiet", weight: "thin", label: "x", side: "right" }, { arrow: [[0, 0], [0, 1.6]], tone: "quiet", weight: "thin", label: "t", side: "above" }, { line: [[0, 0], [1.5, 1.5]], dash: true, tone: "gold" }, { text: "light", at: [1.7, 1.5], small: true, tone: "gold" },
      { line: [[0, 0], [0.75, 0]], tone: "blue", weight: "thick", label: "u_x = 0.75", side: "below" }, { line: [[0.75, 0], [0.75, 1.25]], tone: "purple", weight: "thick", label: "u_t = 1.25", side: "right" }, { arrow: [[0, 0], [0.75, 1.25]], tone: "orange", weight: "thick", label: "u" }, { arrow: [[0, 0], [0, 1]], tone: "ink", label: "1", side: "left" },
    ] },
    "So the γ² we found for the dust is u_t times u_t, a product of two parts of your arrow. If the matter is also flowing and pushing, other products come in. Say energy is streaming along x. You find more of it when you fly against the stream than when you fly with it, so there must be a piece that contains u_x just once, because that's what changes sign when you turn around. Altogether, the energy you find in each cubic meter is",
    "T_tt u_t² + 2 T_tx u_t u_x + T_xx u_x² + …",
    "The T's describe the matter, and the u's describe you. The 2 is there because u_t u_x and u_x u_t are the same product."),
  read("Going deeper: count the products",
    "How many different products are there? There are four squares, and six pairs: tx, ty, tz, xy, xz and yz. So it takes ten numbers to say everything about the matter at one point. One is its energy, three describe the flow of energy, and six describe the stress. The empty boxes in the table would only repeat the others.",
    { kind: "free", shows: "A table with four rows and four columns, named t, x, y and z. The four squares on the diagonal and the six fields to the right of it are colored. The six to the left of it are empty, for they repeat the others", parts: list(16, (i) => [i % 4, Math.floor(i / 4)]).flatMap(([x, y]): Part[] => [
      { line: box(x, 3 - y, x + 1, 4 - y), closed: true, fill: x >= y, tone: x === y ? "orange" : x > y ? "blue" : "quiet", weight: "thin", name: x === y ? "squares" : x > y ? "pairs" : "twins" }, ...(x >= y ? [{ text: "txyz"[y] + "txyz"[x], at: [x + 0.5, 3.5 - y], small: true, plain: true, name: x === y ? "squares" : "pairs" } as Part] : []),
      ...(y === 0 ? [{ text: "txyz"[x], at: [x + 0.5, 4.35], name: "names" } as Part, { text: "txyz"[x], at: [-0.35, 3.5 - x], name: "names" } as Part] : []),
    ]) },
    "We met this table in the lesson “When direction matters.” It's one side of Einstein's equations. The other side is the curvature, and later we'll see that it needs ten numbers of the same kind."),
  read("Where Einstein and Newton differ",
    "These two rules, matter curving space-time and things following the path of most proper time, give almost exactly what Newton's law gives for apples and planets. To test Einstein, you have to look for the small differences. One of them was already known. Mercury's orbit is an oval that slowly turns, and the pull of the other planets explains most of the turning, but not all. There were 43 seconds of arc per century left over, where a second of arc is 1/3600 of a degree. Einstein's theory gave exactly that.",
    "Another test is starlight that grazes the Sun, which is bent by 1.75 seconds of arc, so that we see the star slightly farther from the Sun than it really is.",
    { kind: "pair", names: ["The oval turns", "Starlight is bent"], rough: "Both are drawn far too strongly.",
      left: { kind: "free", shows: "Three ovals around the Sun, each turned a little further than the one before", parts: [...[0, 24, 48].map((lean, i): Part => ({ line: list(121, (k) => polar(1.05 / (1 + 0.6 * cos(3 * k)), 3 * k + lean)), tone: (["quiet", "blue", "orange"] as const)[i], ...(i < 2 && { weight: "thin" }), name: "ovals" })), { arc: [0, 0], r: 3, from: 188, to: 222, tip: true, tone: "purple", name: "turning" }, { thing: "sun", at: [0, 0], size: 0.75 }] },
      right: { kind: "free", shows: "Light from a star grazes the Sun and is bent toward it. We look back along the dotted line and see the star farther from the Sun than it is", parts: [
        { thing: "sun", at: [0, 0], size: 1.5 }, { arrow: [[-2.3, 1.15], [-1.4, 1.075], [-0.4, 0.99], [0.3, 0.92], [1.3, 0.51], [2.3, 0.1]], smooth: true, tone: "orange", name: "light" }, { line: [[0.3, 0.92], [-2.3, 1.99]], dash: true, tone: "quiet", name: "seen" }, { text: "star", at: [-2.1, 0.72], small: true }, { text: "seen here", at: [-0.75, 2.12], small: true, tone: "quiet" }, { dot: [-2.3, 1.15], tone: "gold", size: 1.7 }, { dot: [-2.3, 1.99], tone: "quiet", size: 1.4 },
      ] } },
    "If only time were curved, the bending would be half as much. For an apple the curving of time is all that counts, because the apple hardly gets anywhere in a second compared with 300,000 km. But light goes as far through space as it does through time, so it also feels the curving of space, which bends it by the same amount again. That's our extra radius at work. The bending was first seen during an eclipse in 1919, and by now it has been measured very precisely.",
    "Radar signals that pass close to the Sun are affected too. They come back about 200 millionths of a second late."),
  read("Waves of curvature",
    "Then there's a prediction with no counterpart in Newton's theory at all. If a very heavy mass is shaken hard, the curvature around it changes, and the change travels outward through empty space as a wave, at the speed of light. The first such wave was caught in 2015. It came from two black holes that crashed into each other more than a billion years ago. A black hole is a place where so much mass is packed together that not even light can get out.",
    "A wave like that does what the tides do. It stretches everything in one direction and squeezes it in the other, and then it switches, many times a second. To catch one, you build two long tubes at right angles, send light back and forth in both, and compare their lengths. When that first wave went by, a length of 4 km changed by less than a hundredth of the width of a proton.",
    { kind: "pair", names: ["At one moment", "Half a wave later"], rough: "The stretching is drawn very much too large.",
      left: { kind: "free", shows: "A ring that is stretched up and down and squeezed from the sides, with a long upright tube and a short level one", parts: stretched(0.75, 1.25) },
      right: { kind: "free", shows: "The same ring stretched sideways and squeezed from above and below. Now the level tube is the longer one", parts: stretched(1.25, 0.75) } }),
  ask("In Einstein's picture, why does a dropped apple fall?", 2, [
    ["The Earth pulls on it with a force", "That's Newton's picture, and it works very well. But in Einstein's picture there is no pull."],
    ["Space is squeezed under the Earth and sucks it down", "Nothing gets sucked down. And for something as slow as an apple, it's mostly time that matters, not space."],
    ["It follows the path of most time until it lands", "Right. Nothing pushes the apple until it hits the ground. You're the one being pushed, by the ground, all the time, and you can feel it in your feet."],
  ]),
  read("Going deeper: ten numbers for curvature",
    "Now we can finish the story of the ten equations. We found that ten numbers tell every passerby how much energy there is in the matter. Our rule says that the extra radius is proportional to it, for everyone. So the extra radius you measure must also be a sum of products of two parts of your arrow u.",
    "Is it? To find out, we'll start with a bug and see how its extra radius depends on the curvature. After that we'll move on to a ball in space, and finally to someone who's flying past."),
  work("Going deeper: the extra radius of a bug", ["A bug on a ball of radius a draws a circle, and its radius along the ground is r. If we cut the ball open, we can see how r compares with the radius you'd guess from the distance around.",
    { kind: "free", shows: "The ball of radius a, cut through its middle, with the bug's circle around the top. The orange arc r runs along the ground from the top to the circle. Seen from the center of the ball it covers the angle r/a. The circle lies a sin(r/a) from the axis", points: { O: [0, 0], N: [0, 2], P: polar(2, 38), F: [0, polar(2, 38)[1]] }, parts: [
      { circle: "O", r: 2, fill: true, tone: "blue", name: "ball" }, { circle: "F", r: [polar(2, 38)[0], 0.3], tone: "blue", name: "circle" }, { line: "O N", dash: true, tone: "quiet", name: "axis" }, { arc: "O", r: 2, from: 38, to: 90, tone: "orange", weight: "thick", name: "way" }, { text: "r", at: polar(2.25, 64), tone: "orange", name: "way" },
      { line: "O P", label: "a", side: "below", name: "slanted" }, { angle: "P O N", label: "r/a", name: "angle" }, { line: "F P", tone: "purple", weight: "thick", name: "across" }, { text: "a sin(r/a)", at: [2.45, 1.28], tone: "purple", name: "across" }, { angle: "O F P", name: "across" }, { dot: "O" },
    ] }], [
    ["Seen from the center of the ball, r covers the angle r/a", "An angle in radians is the length of the arc divided by the radius.", point("angle", "way", "slanted")],
    ["The circle lies a sin(r/a) from the axis", "The slanted line has length a, and the sine gives us the part of it that goes straight out from the axis. That's the radius you'd guess from the distance around the circle.", point("+across", "slanted", "angle")],
    ["sin s ≈ s − s³/6", "For a small angle, the slope of sin s is cos s, which is about 1 − s²/2, and s − s³/6 is the curve with that slope. Try s = 0.5: you get 0.4792, and the sine is 0.4794."],
    ["Guess: r − r³/(6 a²)", "The a in front cancels one of the three a's under r³.", "Put r/a for s and multiply by a. What becomes of the second piece?", point("across")],
    ["Extra radius of the bug: r³/(6 a²) = K r³/6", "The bug really measures r, so this is how much it finds beyond the guess. K is the curvature, 1/a².", point("way", "across")],
  ]),
  read("Going deeper: three sheets through a ball",
    "Now take a small ball in space and lay three sheets through its middle, along xy, xz and yz. We make them as straight as the space allows, but if the space is curved they can't be perfectly flat. So each sheet is a little world for bugs, with its own curvature K.",
    { kind: "free", shows: "A ball with three round sheets through its middle, all at right angles to each other: the golden one lies level along x and y, the blue one stands along x and z, the orange one along y and z", view: SHEETS, parts: [
      { circle: [0, 0], r: 1, tone: "quiet", weight: "thin", name: "ball" }, ...sheets, { arrow: [MIDDLE, [1.45, 0, 0]], tone: "ink", weight: "thin", label: "x", side: "right", name: "axes" }, { arrow: [MIDDLE, [0, 1.95, 0]], tone: "ink", weight: "thin", label: "y", side: "right", name: "axes" }, { arrow: [MIDDLE, [0, 0, 1.35]], tone: "ink", weight: "thin", label: "z", side: "above", name: "axes" },
    ] },
    "The ball doesn't favor any direction, so its extra radius is the bug's K r³/6 with the average of the three K's. The average is a third of their sum, and 6 times 3 is 18:",
    "extra radius = (r³/18) (K_xy + K_xz + K_yz)",
    "What would someone flying past find? In space-time there are six sheets like these. The other three, tx, ty and tz, contain the direction of time, and your own direction of time is your arrow u. Now, the K's of all six sheets add up to a number that's the same for everybody. So the sum of your three space sheets is that number minus the three sheets that contain u."),
  read("Going deeper: products of two parts of u",
    "Curvature is a table too, and in the K of a sheet, each of the sheet's two directions is used twice. So the three sheets that contain u together give a sum of products of two parts of u, just as we had for the matter.",
    "What about the fixed number? We can write it that way as well, because u_t² − u_x² − u_y² − u_z² is 1 for everybody. That's our old combination, time squared minus distance squared, for one tick of your own clock. Multiply the fixed number by this 1, and it's made of squares too.",
    "You'll have to take two things on trust here: that curvature is such a table, and that its six sheets add up to the same number for everyone. Both are pure geometry, and proving them would take us too far away.",
    "So the extra radius does have the form we were hoping for, with ten numbers of its own:",
    "extra radius = (r³/18) (G_tt u_t² + 2 G_tx u_t u_x + G_xx u_x² + …)",
    "If you're at rest, only the first piece is left. So G_tt is just K_xy + K_xz + K_yz, the curvature of ordinary space."),
  work("Going deeper: why ten equations", ["Now we put the two halves together. The rule says that the extra radius is proportional to the energy in the ball, for everybody. So the sum with the G's has to be proportional to the sum with the T's, whatever your u is."], [
    ["At rest: G_tt must be proportional to T_tt", "If you aren't moving, only u_t counts, and it's 1, so these are the only pieces left."],
    ["Fly to the left, then to the right, equally fast", "This changes the sign of u_x. The squares u_t² and u_x² stay the same, but the product u_t u_x flips its sign."],
    ["G_tx must be proportional to T_tx", "The squares are the same on both flights, so they drop out when we subtract, and only the mixed piece is left.", "Write down the rule for both flights and subtract one from the other. Which pieces cancel?"],
    ["G_xx must be proportional to T_xx", "The first two pieces already agree, so the third one has to agree as well."],
    ["G_ab = (8 π G/c⁴) T_ab", "Flying in the other directions gives us the rest, always with the same constant. Here a and b each stand for t, x, y or z, and the G on the right is Newton's constant."],
  ], "These are Einstein's ten equations."),
  work("Going deeper: try them on dust", ["Where does the 8 π come from? To see that, we'll use the equations on dust at rest, where they ought to give back the rule we started with."], [
    ["T_tt = ρ c²", "This is the energy in each cubic meter, and a cubic meter of dust has a mass ρ."],
    ["G_tt = 8 π G ρ/c²", "Put that into the equation, and two of the four c's cancel."],
    ["extra radius = (r³/18) × 8 π G ρ/c²", "At rest only G_tt counts."],
    ["M = 4/3 π r³ ρ, so 8 π r³ ρ = 6 M", "The mass in the ball is its volume times the density, and 8 is 6 times 4/3. That lets us replace the density with M."],
    ["6 G M/(18 c²) = G M/(3 c²)", "And there's our old rule. With any number other than 8 π it wouldn't come out."],
  ]),
  read("Going deeper: what else curves space and time",
    "The equations tell us something that the simple rule didn't show. Mass isn't the only thing that curves space-time. Every flow of energy does it, and so does every pressure.",
    "And where there's no matter, all ten of the G's are zero. But the full curvature takes twenty numbers, so the other ten are still free. It's through those ten that the Earth holds on to the Moon across empty space."),
  number("Imagine a world with time and only two directions of space. How many equations would Einstein's law have there?", 6, "equations", "Count the products of two parts. Start with the squares, and then count the pairs.", "There are three parts, t, x and y. They make three squares and the three pairs tx, ty and xy, so 6 equations. In such a world the full curvature also takes only six numbers, so none would be left free, and matter couldn't hold on to anything across empty space."),
  read("What we do not know",
    "Is the universe as a whole curved, like the bug's ball? We could tell from the angles of a very big triangle. The biggest one we can use reaches out to the oldest light there is, which has warm and cool patches in it. We can work out how large those patches really are and how far away they are, and that gives us the sides of a long, thin triangle. Then we measure how wide a patch looks to us, which is the angle at our own corner.",
    { kind: "free", shows: "A long thin triangle. At its left corner an eye, and at the right a wall of the oldest light with warm and cool patches. One patch is the short side of the triangle", points: { E: [0, 0], A: [6.4, 0.85], B: [6.4, -0.85] }, parts: [
      { line: "E A B", closed: true, fill: true, tone: "blue", weight: "thin", name: "triangle" }, { line: "E A", tone: "blue", label: "how far away", side: "above" }, { line: "E B", tone: "blue" }, ...[2.2, 1.35, 0, -1.35, -2.2].map((y, i): Part => ({ circle: [6.75, y], r: [0.32, i === 2 ? 0.85 : i % 2 ? 0.5 : 0.35], fill: true, tone: i % 2 ? "quiet" : "orange", weight: "thin", name: "light" })),
      { line: "A B", tone: "orange", weight: "thick", name: "patch" }, { text: "one\npatch", at: [7.85, 0], small: true, tone: "orange", name: "patch" }, { angle: "B E A", tone: "purple", name: "angle", out: 2.4 }, { text: "how wide it looks", at: [2.3, -1.15], small: true, tone: "purple", name: "angle" }, { thing: "eye", at: [-0.35, 0], size: 0.95 }, { text: "oldest light", at: [6.7, -3], small: true, name: "light" },
    ] },
    "It comes out just as it would in flat space. The angles add up to 180 degrees, and the measurements are good to better than one percent. So either space is flat on the largest scale, or it's curved so gently that the part we can see is too small to show it."),
  read("Two theories that do not fit",
    "There's also something that doesn't fit at all. Einstein's theory talks about exact places and exact paths, and quantum mechanics says that nothing has them. In the middle of a black hole, or at the very beginning of the universe, we'd need both theories at once, and there the equations give infinity, which is their way of telling us that we don't know. Many clever people have tried to join the two, and so far no experiment has told any of them whether they're right.",
    "Still, think how far we've come from a bug with a ruler. It found out the shape of its world by measuring carefully in its own neighborhood and believing the result. We've done the same with our clocks and falling stones, and that's how we know that ours is curved."),
], [
  "You can measure curvature from inside, with squares, triangles and circles.",
  "Matter curves space: a ball with a mass M inside has an extra radius of G M/(3 c²).",
  "In a small box you can't tell gravity from acceleration.",
  "A clock higher up by H runs faster by the fraction g H/c².",
  "Space and time are curved together, and anything left alone follows the path of most time on its own clock.",
  "Mercury's orbit, bent starlight and waves of curvature all support the theory.",
  "Nobody knows yet how to join it with quantum mechanics.",
]);
