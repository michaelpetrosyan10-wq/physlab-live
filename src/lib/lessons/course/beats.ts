import type { Part, Sketch } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

const upTo = (count: number) => Array.from({ length: count }, (_, i) => i);

/** 8 waves and 9 waves: in step at both ends, opposite in the middle. */
const TWO_NOTES: Sketch = {
  alt: "Two waves, one below the other, and their sum. In the same time one makes 8 swings and the other 9. At the left end they are in step, and the sum is large. In the middle they are opposite, and the sum is nearly zero. At the right end they are in step again, and the sum is large again.",
  kind: "waves", rows: [{ label: "1", waves: 8 }, { label: "2", waves: 9 }], sum: "sum",
  also: [
    { line: [[5, 0.9], [5, -6.4]], dash: true, tone: "quiet", name: "middle" }, { text: "in step", at: [0.9, -7.1], name: "start" }, { text: "opposite", at: [5, -7.1], name: "middle" }, { text: "in step", at: [9.1, -7.1], name: "end" },
  ],
};
/** A quarter of a slow swing, from cos d = 1 to cos d = 0. */
const VOLUME: Sketch = {
  kind: "curves", x: [0, 1], y: [-2.3, 2.3], names: ["", ""], ticks: { y: [[2, "2"]] },
  curves: [{ of: "2 cos(1.5708 x) cos(81.68 x)", tone: "blue", name: "note" }, { of: "2 cos(1.5708 x)", tone: "orange", name: "size" }, { of: "-2 cos(1.5708 x)", tone: "orange", dash: true, name: "size" }],
  also: [{ text: "2 cos d", at: [0.66, 1.62], tone: "orange", name: "size" }, { text: "time", at: [0.94, -0.75] }],
  rough: "The note is drawn much too slow, so that you can see its swings.",
  alt: "A fast note that gets smaller and smaller. Its crests touch the slow curve 2 cos d, which falls from 2 to 0, and its troughs touch the mirror image of that curve.",
};
const TURNS_AROUND: Sketch = {
  kind: "arrows", arrows: [{ label: "A", size: 5, angle: 0, tone: "blue" }, { label: "B", size: 2, angle: 62, tone: "gold" }], chain: true, sum: "sum",
  also: [
    { circle: [5, 0], r: 2, dash: true, tone: "quiet", name: "way" }, { arc: [5, 0], r: 2, from: 78, to: 128, tip: true, tone: "gold", name: "way" },
    { line: [[7, 0], [7, -3.6]], dash: true, tone: "quiet", name: "most" }, { line: [[3, 0], [3, -2.6]], dash: true, tone: "quiet", name: "least" },
    { span: [[0, -2.6], [3, -2.6]], label: "A − B", tone: "ink", side: "above", name: "least" }, { span: [[0, -3.6], [7, -3.6]], label: "A + B", tone: "ink", side: "below", name: "most" },
  ],
  alt: "The arrow A lies flat. The arrow B starts at its tip and turns around it on a dotted circle. The sum runs from the start of A to the tip of B. It is A + B long when both point the same way, and A − B when they are opposite.",
};
/** The rule of the step before it, with A = 5 and B = 2. */
const ONE_BEAT: Sketch = {
  kind: "curves", x: [0, 1], y: [0, 56], names: ["", "energy"], curves: [{ of: "29 + 20 cos(2 pi x)", tone: "blue", name: "energy" }],
  ticks: { x: [[0, "in step"], [0.25, "¼ turn"], [0.5, "opposite"], [1, "in step"]] },
  marks: [{ x: 0, name: "loud" }, { x: 0.5, name: "quiet" }, { x: 0.25, name: "between" }],
  also: [
    { line: [[0, 29], [1, 29]], tone: "orange", dash: true, name: "average" }, { text: "average 29", at: [0.885, 22.6], tone: "orange", name: "average" },
    { text: "49", at: [0.075, 53], name: "loud" }, { text: "9", at: [0.5, 14.5], name: "quiet" }, { text: "29", at: [0.31, 34], name: "between" },
  ],
  alt: "The energy during one beat. The curve begins at its highest point, where the two notes are in step. After a quarter of a turn it is halfway down, and it is lowest where they are opposite. Then it climbs back to its old height at the end of the beat. A dotted horizontal line stands for the average.",
};
/** u is 48 degrees and d is 27 degrees. */
const MIRRORED: Sketch = {
  kind: "arrows", arrows: [{ label: "e^i^a", name: "a", size: 1, angle: 75, tone: "blue" }, { label: "e^i^b", name: "b", size: 1, angle: 21, tone: "gold" }], sum: "sum", axes: [{ names: ["across", "up"] }],
  between: [{ of: ["a", "sum"], label: "d" }, { of: ["b", "sum"], label: "d" }],
  also: [{ arc: [0, 0], r: 0.62, from: 0, to: 48, tone: "purple", name: "u" }, { text: "u", at: [0.71, 0.13], tone: "purple", name: "u" }, { line: [[1.192, 1.324], [1.192, 0]], dash: true, tone: "quiet", name: "part" }, { arrow: [[0, 0], [1.192, 0]], tone: "green", weight: "thick", label: "2 cos u cos d", side: "below", name: "part" }],
  alt: "Two arrows of length 1 from one place, turned by u + d and by u − d. Their sum lies in the middle between them, at the angle u. How far the sum reaches across is 2 cos u cos d.",
};
const RADAR: Sketch = {
  kind: "free", shows: "Radio waves on their way to a car and back",
  alt: "A radar on the left and a car on the right, which drives toward it. Above, the crests that go out to the car, at equal distances. Below, the crests of the echo on their way back. They stand closer together.",
  rough: "The crowding is drawn much too large.",
  parts: [
    { thing: "source", at: [0.2, 0], size: 1.3, name: "radar" }, { text: "radar", at: [0.05, -1.15], name: "radar" }, { thing: "car", at: [10.4, -0.75], size: 1.5, flip: true, name: "car" }, { arrow: [[10.6, 1.2], [8.8, 1.2]], tone: "orange", label: "30 m/s", side: "above", name: "car" },
    ...upTo(7).map((i): Part => ({ line: [[1.4 + i, 0.5], [1.4 + i, 1.9]], tone: "blue", name: "sent" })), { arrow: [[3.4, 2.5], [6.4, 2.5]], tone: "blue", weight: "thin", label: "sent", side: "above", name: "sent" },
    ...upTo(9).map((i): Part => ({ line: [[1.4 + 0.75 * i, -1.9], [1.4 + 0.75 * i, -0.5]], tone: "purple", name: "echo" })), { arrow: [[6.4, -2.5], [3.4, -2.5]], tone: "purple", weight: "thin", label: "echo", side: "below", name: "echo" },
  ],
};
/** One and a half swings of the note, with q = 0.5. */
const STRENGTH: Sketch = {
  kind: "curves", x: [0, 9.42], y: [-1.8, 1.9], names: ["", ""], ticks: { y: [[1.5, "1.5"], [1, "1"], [0.5, "0.5"]] },
  curves: [{ of: "(1 + 0.5 cos(x)) cos(15 x)", tone: "blue", name: "wave" }, { of: "1", tone: "quiet", dash: true, name: "no sound" }, { of: "1 + 0.5 cos(x)", tone: "orange", name: "strength" }],
  also: [{ text: "1 + q cos S t", at: [3.14, 1.55], tone: "orange", name: "strength" }, { text: "time", at: [9.1, -1.75] }],
  rough: "The carrier is drawn much too slow, so that you can see its swings.",
  alt: "A fast wave, the carrier. Its crests touch a slow curve, 1 + q cos St, which goes up to 1.5, down to 0.5 and up again. A dotted horizontal line stands at 1, the strength without a sound.",
};
/** Two notes of 35 and 45 Hz, and an even mixture of all notes from 35 to 45 Hz. 1/10 of a second is 4.4 long. */
const swells = (outline: string, y: number, name: string): Part[] => [
  { line: [[-7, y], [7, y]], tone: "quiet", weight: "thin", name },
  ...[[-7, 0], [0, 7]].map(([from, to]): Part => ({ curve: `1.25 ${outline} cos(5.712 x) - ${-y}`, from, to, tone: "blue", name })),
];
const SHORT_SOUND: Sketch = {
  kind: "free", shows: "Two sounds over time",
  alt: "Two sounds over time. Above, two notes that are 10 Hz apart: one swell at time 0, then silence (an orange dot), then a second swell at 1/10 of a second, and so on. Below, all the notes in between are added too. Only the swell around time 0 is left, and after 1/10 of a second there are only faint ripples.",
  parts: [
    ...[-4.4, 0, 4.4].map((x): Part => ({ line: [[x, 0], [x, -1.5]], dash: true, tone: "quiet", name: "time" })),
    { text: "−1/10 s", at: [-4.4, -1.95], name: "time" }, { text: "0", at: [0, -1.95], name: "time" }, { text: "1/10 s", at: [4.4, -1.95], name: "time" },
    ...swells("cos(0.714 x)", 0, "two"), { text: "two notes, 10 Hz apart", at: [0, 1.95], tone: "blue", name: "two" },
    ...[-2.2, 2.2].map((x): Part => ({ dot: [x, 0], tone: "orange", size: 1.5, name: "silence" })),
    ...[-4.4, 0, 4.4].map((x): Part => ({ line: [[x, -2.4], [x, -3.9]], dash: true, tone: "quiet", name: "all" })),
    ...swells("sin(0.714 x + 0.000001) / (0.714 x + 0.000001)", -3.9, "all"), { text: "all the notes in between too", at: [0, -5.85], tone: "blue", name: "all" },
  ],
};
/** The sum of cos(12 t − 4 x) and cos(13 t − 5 x), at the time 0 and one second later. */
const along = (t: number, y: number, name: string): Part[] => [
  { line: [[-3.4, y], [7, y]], tone: "quiet", weight: "thin", name },
  { curve: `1.1 cos(4.5 x - ${12.5 * t}) cos(0.5 x - ${0.5 * t}) - ${y ? -y : 0}`, from: -3.4, to: 7, tone: "blue", name: `${name}, ${name}.ripples` }, { curve: `1.1 cos(0.5 x - ${0.5 * t}) - ${y ? -y : 0}`, from: -3.4, to: 7, tone: "orange", dash: true, name: `${name}, ${name}.outline` },
  { arrow: [[t, y + 2.4], [t, y + 1.4]], tone: "orange", weight: "thick", name }, { text: "lump", at: [t - 1.2, y + 2.1], tone: "orange", name },
  { dot: [2.778 * t, y + 1.1 * Math.cos(0.889 * t)], tone: "purple", size: 1.5, name }, { text: "one crest", at: [2.778 * t + 2 - 0.4 * t, y + 1.6 - 0.25 * t], tone: "purple", name },
];
const NOW_AND_LATER: Sketch = {
  kind: "free", shows: "The sum of the two waves along the line, now and one second later",
  parts: [
    { line: [[0, 0.9], [0, -7.7]], dash: true, tone: "quiet", name: "later" }, ...along(0, 0, "now"), ...along(1, -4.6, "later"), { text: "now", at: [5.9, 2.1], name: "now" }, { text: "1 second later", at: [4.9, -2.4], name: "later" },
    { arrow: [[0, -6.6], [1, -6.6]], tone: "orange", label: "1 m", side: "right", name: "later" }, { arrow: [[0, -7.5], [2.778, -7.5]], tone: "purple", label: "nearly 3 m", side: "right", name: "later" },
  ],
  alt: "The sum of the two waves along the line, now and one second later. Now a crest of the ripples stands right at the top of the lump. One second later the lump has moved 1 m to the right, and the same crest has run ahead to nearly 3 m.",
};
/** The rule of deep water, ω² = 4 k, at k = 2.25. */
const TWO_SLOPES: Sketch = {
  kind: "curves", x: [0, 5], y: [0, 5], names: ["k", "ω"], curves: [{ of: "2 sqrt(x)", tone: "blue", name: "curve" }, { of: "1.3333 x", to: 3.45, tone: "purple", name: "ripples" }, { of: "1.5 + 0.6667 x", from: 0.6, to: 4.4, tone: "orange", name: "lump" }],
  marks: [{ x: 2.25, name: "wave" }],
  also: [{ text: "ripples: ω/k", at: [2.05, 4.5], tone: "purple", name: "ripples" }, { text: "lump: dω/dk", at: [4, 3.15], tone: "orange", name: "lump" }, { text: "one wave", at: [3, 2.35], name: "wave" }],
  alt: "A bent curve of ω against k that starts at zero, with one wave marked as a point on it. A straight line runs from zero to this point: its steepness is ω/k. Another line touches the curve there: its steepness is dω/dk, and here it is only half as steep.",
};
const RACE: Sketch = {
  kind: "free", shows: "Paths from the surface of the glass to a place inside",
  alt: "The surface of the glass on the left, and a place at the depth z on the right. The field of the lamp goes straight there and needs z/c. Below it, the field goes to an electron at the depth y, which takes y/c, and the field of the electron goes on to the place, which takes (z − y)/c. The two pieces together are just as long as the straight path. An electron farther down, off to the side, makes the path longer, because its field comes up to the place at a slant.",
  points: { P: [6, 0], E: [2.4, 0], F: [2.4, -2.1] },
  parts: [
    { line: [[0, -2.9], [6.9, -2.9], [6.9, 1.8], [0, 1.8]], closed: true, fill: true, tone: "blue", weight: "none", name: "glass" }, { line: [[0, -2.9], [0, 1.8]], tone: "blue", weight: "thick", name: "surface" }, { text: "surface", at: [0, 2.2], tone: "blue", name: "surface" }, { line: [[6, 1.8], [6, 0]], tone: "quiet", dash: true, name: "here" }, { text: "depth z", at: [6, 2.2], name: "here" },
    { line: [[2.4, 1.8], [2.4, 0]], tone: "quiet", dash: true, name: "push" }, { text: "depth y", at: [2.4, 2.2], name: "push" },
    { arrow: [[0, 0.75], [6, 0.75]], tone: "orange", label: "z/c", side: "above", name: "lamp" },
    { arrow: [[0, 0], [2.18, 0]], tone: "orange", label: "y/c", side: "below", name: "push" }, { arrow: [[2.4, 0], [5.88, 0]], tone: "purple", label: "(z − y)/c", side: "below", name: "answer" }, { dot: "E", sign: "−", name: "push, electron" },
    { arrow: [[0, -2.1], [2.18, -2.1]], tone: "orange", name: "aside" }, { arrow: "F F~P:0.97", tone: "purple", name: "aside", label: "longer", side: "below" }, { dot: "F", sign: "−", name: "aside" },
    { dot: "P", size: 1.4, name: "here" },
  ],
};
/** The size of the wave at a depth of 100 wavelengths, n = 0.9. Worked out from the equation for free electrons: time as a multiple of z/c, and the size of the swings. */
const ARRIVAL: [number, number][] = [[1, 0.03], [1.01, 0.05], [1.03, 0.08], [1.05, 0.12], [1.07, 0.16], [1.08, 0.22], [1.09, 0.3], [1.1, 0.39], [1.11, 0.5], [1.12, 0.65], [1.13, 0.82], [1.14, 0.99], [1.15, 1.12], [1.16, 1.18], [1.17, 1.12], [1.18, 0.97], [1.19, 0.9], [1.2, 0.98], [1.21, 1.09], [1.22, 1.06], [1.23, 0.95], [1.24, 0.98], [1.25, 1.07]];
const swings = (side: 1 | -1) => ARRIVAL.map(([t, a]): [number, number] => [40 * t - 37.6, 2.5 * a * side]);
const FRONT: Sketch = {
  kind: "free", shows: "What arrives at a place deep in the glass, over time",
  alt: "The size of the wave at one place over time. Up to the time z/c there is nothing. Then comes a faint flutter, a twentieth of the full strength. Around 1.1 times z/c, when the lump is due, the wave grows quickly and is at half its strength. Soon after that it is at full strength and trembles a little around it.",
  points: { front: [2.4, 0], lump: [6.4, 0] },
  parts: [
    { line: [...swings(1), ...swings(-1).toReversed()], closed: true, fill: true, weight: "none", tone: "blue", name: "wave" }, { line: swings(1), smooth: true, tone: "blue", name: "wave" }, { line: swings(-1), smooth: true, tone: "blue", name: "wave" },
    { arrow: [[-0.4, 0], [13.2, 0]], tone: "ink", weight: "thin", name: "time" }, { text: "time", at: [11.8, -3.8], name: "time" },
    { line: [[2.4, 0.9], [2.4, -3.2]], tone: "orange", dash: true, name: "front" }, { text: "z/c", at: [2.4, -3.8], tone: "orange", name: "front" },
    { line: [[6.4, 1.25], [6.4, -3.2]], tone: "purple", dash: true, name: "lump" }, { text: "1.1 z/c", at: [6.4, -3.8], tone: "purple", name: "lump" },
    { text: "nothing", at: [0.8, 0.75], name: "before" }, { text: "flutter", at: [4.3, -1.15], tone: "blue", name: "wave" }, { text: "full strength", at: [9.6, 3.5], tone: "blue", name: "wave" }, { text: "half", at: [5.5, 1.55], tone: "purple", name: "lump" }, { dot: [6.4, 1.05], tone: "purple", name: "lump" },
  ],
};
const LUMP: Sketch = {
  kind: "waves", rows: [{ shape: "packet", waves: 11, moves: "right", name: "wave" }],
  also: [{ span: [[3.6, -1.15], [6.4, -1.15]], label: "it is likely here", side: "below", tone: "orange", name: "likely" }],
  alt: "A short train of waves that runs to the right. It is large in the middle and fades out to both sides. Where it is large, the particle is likely to be.",
};
/** A triangle with the sides 4, 3 and 5. The step is 0.9, and the short side of the small triangle lies along the longer E. */
const ENERGY_SIDE: Sketch = {
  kind: "free", shows: "A triangle with a right angle, and how its long side grows",
  alt: "A triangle with a right angle. Its horizontal side is p c, its vertical side is m c², and its long side is E. The horizontal side grows by a small step c dp, and so the long side grows by dE. The step and the growth are two sides of a small triangle at the corner, which has the shape of the large one.",
  rough: "The step c dp is drawn much too large.",
  points: { O: [0, 0], M: [0, 3], P: [4, 0], Q: [4.9, 0], F: [4.9 - (0.9 * 4.9 * 4.9) / 33.01, (0.9 * 4.9 * 3) / 33.01] },
  parts: [
    { line: "F M", tone: "quiet", dash: true, name: "dE" }, { line: "P F", tone: "quiet", dash: true, name: "dE" },
    { line: "O P", tone: "blue", weight: "thick", label: "p c", side: "below", name: "p c" }, { line: "O M", tone: "gold", weight: "thick", label: "m c²", side: "left", name: "m c²" }, { line: "M P", weight: "thick", label: "E", side: "below", name: "E" }, { angle: "P O M", name: "m c²" },
    { line: "P Q", tone: "purple", weight: "thick", label: "c dp", side: "below", name: "c dp" }, { line: "Q F", tone: "orange", weight: "thick", label: "dE", side: "above", name: "dE" }, { angle: "Q F P", name: "dE" },
  ],
};
/** E = p²/2 and the same raised by 2, both at p = 1.6. */
const RAISED: Sketch = {
  kind: "curves", x: [0, 2.6], y: [0, 5.6], names: ["p", "E"],
  curves: [
    { of: "0.5 x^2", tone: "blue", name: "low" }, { of: "0.5 x^2 + 2", tone: "blue", name: "high" }, { of: "0.8 x", to: 1.6, tone: "purple", dash: true, name: "ripples" }, { of: "2.05 x", to: 1.6, tone: "purple", dash: true, name: "ripples" },
    { of: "1.6 (x - 1.6) + 1.28", from: 0.95, to: 2.2, tone: "orange", name: "steepness" }, { of: "1.6 (x - 1.6) + 3.28", from: 0.95, to: 2.2, tone: "orange", name: "steepness" },
  ],
  also: [{ dot: [1.6, 1.28], name: "low" }, { dot: [1.6, 3.28], name: "high" }, { arrow: [[2.45, 3], [2.45, 5]], tone: "ink", label: "m c²", side: "left", name: "raise" }],
  rough: "The step up by m c² is drawn much too small.",
  alt: "The curve of E against p for a slow particle, and the same curve raised by m c². At the same p both are equally steep. But the line from zero up to the point on the raised curve is much steeper than the line to the point on the lower one.",
};
/** Two pendulums joined by a spring. The shifts are the distances from rest, to scale. */
const swing = (x: number, y: number, [a, b]: [number, number], name: string, words?: [string, string]): Part[] => {
  const bob = (place: number, s: number): [number, number] => [x + place + s, y - Math.sqrt(2.6 * 2.6 - s * s)];
  return [
    { ground: [[x + 3.2, y], [x - 0.7, y]], name },
    ...([[0, a], [2.5, b]] as const).flatMap(([place, s], i): Part[] => [
      ...(s ? [{ line: [[x + place, y], [x + place, y - 2.6]], dash: true, tone: "quiet", name } as Part] : []),
      { line: [[x + place, y], bob(place, s)], name }, { thing: "ball", at: bob(place, s), size: 0.55, tone: i ? "gold" : "blue", name },
      ...(words ? [{ text: words[i], at: [x + place + s, y - 3.45], tone: i ? "gold" : "blue", name } as Part] : []),
    ]),
    { spring: [[bob(0, a)[0] + 0.3, bob(0, a)[1]], [bob(2.5, b)[0] - 0.3, bob(2.5, b)[1]]], turns: words ? 3 : 5, tone: "quiet", name },
  ];
};
const STEADY: Sketch = {
  kind: "pair", names: ["Side by side", "Against each other"],
  left: { kind: "free", shows: "Two pendulums joined by a spring. Both are out to the right by the same distance, and the spring is as long as at rest", parts: swing(0, 0, [0.6, 0.6], "pendulums") },
  right: { kind: "free", shows: "The same two pendulums, one out to the left and one out to the right by the same distance. The spring between them is stretched", parts: swing(0, 0, [-0.6, 0.6], "pendulums") },
  alt: "Two pendulums joined by a spring, twice. On the left both are out to the right by the same distance, and the spring is as long as at rest. On the right one is out to the left and the other as far to the right, and the spring between them is stretched.",
};
const ADDED: Sketch = {
  kind: "free", shows: "Two motions of two pendulums, added",
  alt: "Two rows of pictures, each a sum. Above, at the start: both pendulums out by ½ on the same side, plus one out by ½ and the other by −½. Below, later: ½ and ½, plus −½ and ½. The last picture in each row shows what the two give together.",
  parts: [
    ...swing(0, 0, [0.5, 0.5], "together", ["½", "½"]), ...swing(5.5, 0, [0.5, -0.5], "against", ["½", "−½"]), ...swing(11, 0, [1, 0], "start", ["1", "0"]),
    ...swing(0, -5, [0.5, 0.5], "later", ["½", "½"]), ...swing(5.5, -5, [-0.5, 0.5], "later", ["−½", "½"]), ...swing(11, -5, [0, 1], "handed", ["0", "1"]),
    { text: "+", at: [4, -1.2], name: "against" }, { text: "=", at: [9.5, -1.2], name: "start" }, { text: "+", at: [4, -6.2], name: "later" }, { text: "=", at: [9.5, -6.2], name: "handed" },
  ],
};
/** The arrows are as long as the bends at the two crests, 1 and 4. */
const TWO_BENDS: Sketch = {
  kind: "free", shows: "Two waves of the same height, one with twice the k of the other",
  alt: "Two waves of the same height, one below the other. The lower one has twice the k, so its crests are half as far apart. At one crest of each an arrow points down and shows how strongly the wave is bent there. The arrow of the lower wave is four times as long.",
  parts: [
    { line: [[-1.6, 0], [8.4, 0]], tone: "quiet", weight: "thin" }, { line: [[-1.6, -3.6], [8.4, -3.6]], tone: "quiet", weight: "thin" },
    { curve: "cos(x)", from: -1.6, to: 8.4, tone: "blue", name: "long" }, { text: "k", at: [-2.1, 0], tone: "blue", name: "long" },
    { curve: "cos(2 x) - 3.6", from: -1.6, to: 8.4, tone: "gold", name: "short" }, { text: "2 k", at: [-2.2, -3.6], tone: "gold", name: "short" },
    { arrow: [[6.283, 1], [6.283, 0.55]], tone: "orange", weight: "thick", name: "bend" }, { text: "bend", at: [6.283, 1.5], tone: "orange", name: "bend" },
    { arrow: [[6.283, -2.6], [6.283, -4.4]], tone: "orange", weight: "thick", name: "bend" }, { text: "4 times the bend", at: [6.283, -2.05], tone: "orange", name: "bend" },
  ],
};
/** An arrow along x, y or z that ends at the box. */
const inward = (axis: 0 | 1 | 2, side: 1 | -1, end: number, label?: string): Part => {
  const at = (r: number): [number, number, number] => [axis === 0 ? r * side : 0, axis === 1 ? r * side : 0, axis === 2 ? r * side : 0];
  return { arrow: [at(axis === 1 ? 3 : 2.1), at(end)], tone: (["orange", "blue", "green"] as const)[axis], weight: "thick", name: "xyz"[axis], ...(label && { label, side: axis === 0 ? "above" : "right" }) };
};
const CROWDING_IN: Sketch = {
  kind: "free", shows: "A place in a room, and air that crowds in on it from six sides", view: { turn: 28, lift: 22 },
  alt: "A small box of air in a room. Two arrows push in on it along x, from the left and from the right, two along y, from the front and from the back, and two along z, from below and from above.",
  parts: [
    inward(0, -1, 0.66), inward(1, 1, 1.35, "y"), inward(2, -1, 0.72),
    ...([[[-0.5, -0.5, 0.5], [0.5, -0.5, 0.5], [0.5, 0.5, 0.5], [-0.5, 0.5, 0.5]], [[-0.5, -0.5, -0.5], [0.5, -0.5, -0.5], [0.5, -0.5, 0.5], [-0.5, -0.5, 0.5]], [[0.5, -0.5, -0.5], [0.5, 0.5, -0.5], [0.5, 0.5, 0.5], [0.5, -0.5, 0.5]]] as [number, number, number][][])
      .map((line): Part => ({ line, closed: true, fill: true, tone: "gold", weight: "thin", name: "place" })),
    inward(0, 1, 0.55, "x"), inward(1, -1, 0.5), inward(2, 1, 0.55, "z"),
  ],
};

export const LESSON = lesson("beats", "Beats", "What do two almost equal notes do together?", "Learn beats by mixing two notes, and follow the same idea to radio stations, waves that outrun light, the speed of a particle and pendulums that trade their motion.", 103, [
  read("Wah, wah, wah",
    "Pluck two guitar strings that are almost in tune, but not quite. You'd expect to hear two notes. What you actually hear is one note that keeps swelling and fading, wah, wah, wah. At one moment the two waves are in step, so they add up and the sound is loud. A little later the faster one has pulled half a wave ahead, and they cancel. Then it gains another half wave, and they're in step again. In the drawing, the orange curve is the sum of the two waves, which is what reaches your ear.",
    TWO_NOTES,
    "These swellings are called beats, and they're interference in motion. When we added two waves of exactly the same frequency, the loud and quiet places in the room stayed where they were. Now one frequency is slightly higher, so the places where the waves agree keep shifting. The whole pattern drifts through the room, and you hear the loud and quiet places sweep past your ear one after another.",
    "It sounds like something only a guitar player would care about. But the same bit of arithmetic will tell us why radio stations need room on the dial, how a wave can outrun light without breaking any laws, and how a wave can move the way a particle does."),
  graph("Make them beat", "The curve is the sum of two notes over two seconds. Real notes vibrate hundreds of times a second, but these make only about 20, so that you can see each vibration. Bring the two notes closer together and watch the swellings.", "beats", "The number of beats a second is just the difference between the two frequencies, and when the notes agree the beating stops. Piano tuners work this way, because listening for beats is far more accurate than judging the pitch. With real notes it works only while they're close. Once they differ by more than about 15 or 20 vibrations a second, your ear can't follow the swelling anymore. The sound turns rough, and farther apart you simply hear two notes."),
  work("Count the beats", ["Why should the number of beats be exactly the difference? Take one string that vibrates 100 times a second and another that vibrates 101 times, and start them in step, crest on crest."], [
    ["At the start: loud", "Both waves push the air the same way at the same time, so they add."],
    ["After half a second: 50 and 50.5 vibrations", "The fast string is half a vibration ahead, so its trough arrives together with the other one's crest. They cancel, and it's quiet.", "How many vibrations has each made after half a second? What do you hear?"],
    ["After 1 second: 100 and 101 vibrations", "Now the fast string is a whole vibration ahead. Crest meets crest again, and it's loud."],
    ["So 1 beat a second, and 101 − 100 = 1", "To get from one loud moment to the next, one string has to gain exactly one vibration on the other."],
    ["With 100 and 104: 4 beats a second", "This time the fast string gains 4 vibrations every second, so they come back into step 4 times a second."],
  ], "So the beats count how many vibrations one string gains on the other in a second, and that's the difference between their frequencies."),
  number("A tuning fork gives 440 Hz (vibrations a second). Your string beats against it 3 times a second and is too low. What is its frequency?", 437, "Hz", "The number of beats tells you how far apart the two frequencies are.", "The two are 3 Hz apart and the string is the lower one, so it's at 440 − 3 = 437 Hz.", 0.002),
  work("The same in symbols", ["Counting gave us the beats, but we'd also like to know exactly what the sum of the two waves looks like. Write the waves as cos a and cos b. The angles a and b both grow with time, one a bit faster than the other. For a note of 440 Hz, the angle goes through 440 full turns every second."], [
    ["u = their average, d = half their difference", "The two waves are nearly the same, so it makes sense to separate what they share from what makes them different. With 440 and 444, the average is 442 and half the difference is 2."],
    ["a = u + d and b = u − d", "Start from the average. Half the difference up gets you to the larger one, and half the difference down gets you to the smaller one."],
    ["cos(u + d) = cos u cos d − sin u sin d", "This is the rule for the cosine of a sum, which we got in the lesson “Numbers that turn” by multiplying two arrows."],
    ["cos(u − d) = cos u cos d + sin u sin d", "It's the same rule with −d in place of d. The cosine doesn't care about the sign of its angle, but the sine flips, so the last term becomes a plus.", "What changes in this rule if you put −d in place of d?"],
    ["cos a + cos b = 2 × cos u × cos d", "When we add the two lines, the sines cancel and we're left with cos u cos d twice."],
    ["Try 90° and 30°: 0 + 0.87 = 2 × 0.5 × 0.87", "It's worth testing a new formula on numbers you know. Here u is 60° and d is 30°, and both sides give 0.87."],
  ], "So the two waves together are one wave at the average frequency, multiplied by a slow factor at half the difference."),
  read("A hand on the volume",
    "What would that product sound like? Take 440 and 444 Hz again. The factor cos u is a note of 442 Hz, and cos d is a slow swing, only 2 times a second.",
    "While the note goes through one vibration, the slow factor hardly changes. So at any moment you're hearing an ordinary 442 Hz note, and 2 cos d tells you how big its swings are. When cos d is 1, they're twice as big as those of a single string. When cos d passes through 0, there's almost nothing left. It's as if someone had a hand on the volume knob and kept turning it up and down. In the drawing, the orange curve is 2 cos d, and the note swings back and forth between that curve and its mirror image.",
    VOLUME),
  ask("Notes of 440 and 444 Hz sound together. The slow factor cos d swings 2 times a second. How many beats a second do you hear?", 2, [["2, once for each swing", "In one swing, cos d gets large twice, once at +1 and once at −1. At −1 the wave is upside down, but it's just as loud."], ["442, the average", "That's the note you hear. The question is how often it swells."], ["4, twice for each swing", "Right. The sound is loud when the factor is +1 and loud again when it's −1, so the beats come at the full difference, 444 − 440."]]),
  read("When one is louder",
    "Our two strings were equally loud, and real strings hardly ever are. To handle that, we'll use the picture we used for interference, where each wave is the shadow of a turning arrow and we add waves by laying their arrows tip to tail.",
    "Both arrows spin hundreds of times a second, which makes them hard to think about. So let's ride along with the first one, as if we were sitting on a merry-go-round. From there the first arrow, of length A, stands still, and all we see is the small difference. The second arrow, of length B, slowly turns around the tip of the first. It makes one turn per beat, because in that time it gains exactly one vibration.",
    TURNS_AROUND,
    "The sum is the line from the start of the first arrow to the tip of the second. When both point the same way it has its greatest length, A + B. When they point in opposite directions it's down to A − B. So the sound swells and fades between those two, and it only goes completely silent if the two notes are equally strong."),
  work("Loud, quiet, and on average", [
    "This makes you wonder about the energy. In the loud moments, two equal notes carry four times the energy of one. Are we getting something for nothing?",
    "The energy a wave brings goes as the square of its size, so we need the square of the length of the sum. The lesson on interference gave us the rule for that:",
    "A² + B² + 2 A B cos(the angle between them)",
    "The first two terms are what each note would bring by itself. The last one depends on how far one arrow is ahead of the other, and with beats that angle keeps going around, once per beat. Let's take A = 5 and B = 2 and follow the energy from one loud moment to the next.",
    ONE_BEAT], [
    ["In step: 25 + 4 + 20 = 49", "The angle is 0 and its cosine is 1, so the last term is 2 × 5 × 2 = 20. That fits, because the arrows add up to 7, and 7² is 49.", point("+loud", "energy")],
    ["Opposite: 25 + 4 − 20 = 9", "Now the cosine is −1. The arrows leave 5 − 2 = 3, and 3² is 9.", point("+quiet", "energy")],
    ["Halfway between: 25 + 4 + 0 = 29", "When the arrows are at right angles, the cosine is 0 and the last term disappears.", point("+between", "energy")],
    ["On average the last term is 0", "During one beat the angle goes through a full circle. For every moment when the cosine is, say, 0.3, there's another half a turn later when it's −0.3, so everything cancels.", "What does the last term give on average, over a whole beat?"],
    ["Average = 25 + 4 = 29", "What remains is A² + B², the energies of the two notes simply added. That's the dotted line in the drawing, and the curve spends as much time above it as below.", point("+average", "energy")],
  ], "So nothing is created and nothing is lost. Beats just take energy from the quiet moments and give it to the loud ones."),
  work("Going deeper: beats with turning numbers", ["There's a way to get the rule for cos a + cos b without remembering any rules about sines. In “Numbers that turn” we wrote an arrow of length 1, turned by the angle a, as e^(i a). It reaches cos a across and sin a up. So we'll add two of those arrows, again with a = u + d and b = u − d, and at the end look only at how far the sum reaches across, since that's the part we hear.", MIRRORED], [
    ["e^(i a) = e^(i u) × e^(i d)", "When you multiply powers, the exponents add. In terms of arrows, turning by u + d is the same as turning by u and then by d.", point("a")],
    ["e^(i b) = e^(i u) × e^(−i d)", "The other arrow works the same way, except that the second turn goes backward.", point("b")],
    ["e^(i a) + e^(i b) = e^(i u) × (e^(i d) + e^(−i d))", "Both terms contain e^(i u), so we can pull it out in front."],
    ["e^(i d) + e^(−i d) = 2 cos d", "These two arrows are mirror images, one turned up by d and the other turned down by d. The up parts cancel, and the across parts add to 2 cos d. In the drawing the whole thing has also been turned by u, so the mirror is the slanted line between the arrows.", "One arrow is turned up by d, the other down by d. What is their sum?", point("a", "b", "angle")],
    ["Sum = 2 cos d × e^(i u)", "So the sum is an arrow of length 2 cos d that points at the angle u.", point("+sum", "+u")],
    ["cos a + cos b = 2 cos u cos d", "An arrow of length 1 at the angle u reaches cos u across, and ours is 2 cos d times as long.", point("sum", "+part")],
  ], "It's the same rule, but now you can see it: a single arrow turning at the average rate, while its length swells and shrinks."),
  work("Going deeper: how long is the sum?", [
    "The same numbers also give us the energy rule. This time the arrows have lengths A and B, and we want the length of their sum. To square the length of such a number, you multiply it by its mirror image, in which every i has become −i. It's called the conjugate.",
    "(A e^(i a) + B e^(i b)) × (A e^(−i a) + B e^(−i b))",
    "Everything in the first bracket multiplies everything in the second, so we'll get four products."], [
    ["A e^(i a) × A e^(−i a) = A²", "The exponents i a and −i a add to 0, and e⁰ is 1."],
    ["B e^(i b) × B e^(−i b) = B²", "The same thing happens with the second arrow and its own mirror image."],
    ["A e^(i a) × B e^(−i b) = A B e^(i (a − b))", "In the mixed products the exponents don't cancel. They leave the difference of the two angles."],
    ["B e^(i b) × A e^(−i a) = A B e^(−i (a − b))", "The other mixed product gives the same difference with the opposite sign."],
    ["Mixed ones: A B × (e^(i (a − b)) + e^(−i (a − b)))", "Both contain A B, so we take it out in front."],
    ["= 2 A B cos(a − b)", "In the bracket we have a pair of mirror images again, and we just found that they add to twice a cosine.", "Have you seen such a bracket before?"],
    ["Length² = A² + B² + 2 A B cos(a − b)", "Put all four together and we have the rule we used for the energy."],
    ["a = b: (A + B)². Half a turn apart: (A − B)²", "Check the two extremes. In step the cosine is 1, and A² + B² + 2 A B is the square of A + B. Half a turn apart it's −1, and we get the square of A − B."],
  ], "Hold on to this one. In Part 3 every chance in quantum mechanics comes from the square of a sum like this, and the last term is the one that makes the interference."),
  graph("Follow the arrow", "Make the second note weaker, then stronger. Then bring the difference in frequency down to zero.", "beatloud", "A weak second note only ruffles the first one, while two equal notes go all the way to silence. When the difference is zero, the second arrow stops turning, the loudness stays wherever it happens to be, and we're back to ordinary interference."),
  number("Two notes are almost in tune. One wave has size 3, the other size 1. How many times larger is the energy at the loudest moment than at the quietest?", 4, "times", "The sizes add to 3 + 1 when the waves are in step and leave 3 − 1 when they're opposite. The energy goes as the square.", "The size goes from 4 down to 2, so the energy goes from 16 down to 4, and 16 ÷ 4 = 4."),
  read("Can light beat?",
    "Nothing in all this was special to sound, so light should beat too. Then why don't you ever see two lamps flicker together?",
    "The trouble is that a lamp doesn't send out one long steady wave. Each atom shines for only about a hundred millionth of a second, and then another one takes over, out of step with the first. So the pattern of bright and dark jumps around many millions of times a second. Your eye only sees the average, and we know what that is: A² + B², the two lamps simply added.",
    "A laser stays in step much longer. If you shine two lasers with slightly different frequencies onto a fast detector, you can watch it happen. The detector turns light into an electric current that follows the energy of the light, and that current swells and fades at the difference of the two frequencies."),
  read("Count what is too fast to count",
    "That turns out to be very useful. Light vibrates some 500 million million times a second, and no electronics can keep up with that. But if two lasers differ by 10 million vibrations a second, they make 10 million beats a second, and any good counter can handle those. So we measure an unknown light wave by beating it against one we know.",
    "Police radar does the same with radio waves. They bounce off a moving car and come back at a slightly higher frequency. If the radar sends 24 thousand million vibrations a second and the car is coming at 30 m/s, the echo is higher by 4,800. That's 2 parts in 10 million, which would be hard to notice directly. But let the echo beat against the wave going out, and you get 4,800 beats a second. That's a whistle you could hear, and its pitch tells you how fast the car is going."),
  work("Going deeper: what a police radar counts", ["Let's see where the 4,800 comes from. The radar sends 24 thousand million vibrations a second, and the car is driving toward it at 30 m/s.", RADAR], [
    ["30/300,000,000 = 1/10,000,000", "What matters is how fast the car is compared with the wave. Radio waves travel at the speed of light, 300 million m/s, and the car has one ten-millionth of that.", point("car", "sent")],
    ["The car meets 24,000,000,000/10,000,000 = 2,400 more", "The car is driving into the waves, so it meets a few more crests each second than the radar sent, and the extra share is that same ten-millionth.", point("car", "sent")],
    ["The echo gains 2,400 once more", "The car sends each crest back while it's still moving forward, so it follows its own echo and the crests get crowded a second time.", "Now the car sends back what it has met. Is that all?", point("+echo", "car")],
    ["2,400 + 2,400 = 4,800 a second", "The beats count the difference between the echo and the wave going out, and that's both gains together.", point("sent", "echo")],
  ]),
  read("Read it the other way",
    "So far we've taken two steady waves and found a wave that swells. Now turn that around. If someone hands you a wave that swells and fades, it must really be made of several steady ones. That has consequences for anyone who wants to send a message.",
    "Take an AM radio station. It sends a fast radio wave, called the carrier, and lets the sound change its strength. AM stands for amplitude modulation, and the amplitude is the size of the wave. If the carrier has the frequency C and the sound is a single pure note of frequency S, the station sends",
    "(1 + q cos St) × cos Ct",
    "The last factor is the carrier. The bracket is its strength, which stays at 1 when there's no sound and goes up and down in the rhythm of the note when there is. Strictly speaking there should be a 2π next to each frequency, as in cos 2πSt, but we'll leave it out to keep things readable.",
    STRENGTH,
    "The number q says how strongly the sound works on the carrier. In the drawing q is 0.5, so the strength swings between 1.5 and 0.5, and the crests of the wave follow the orange curve. The largest useful value is q = 1, where the strength just touches zero. Beyond that, the sound comes out distorted."),
  work("Take the wave apart", ["Which steady waves are hidden in (1 + q cos St) × cos Ct? Our rule for two waves can tell us, if we read it backward."], [
    ["cos Ct + q × cos St × cos Ct", "Multiply out the bracket. The first term is the carrier by itself, which is already a steady wave. The second is a product of two cosines, and that's the part we have to take apart."],
    ["2 cos u cos d = cos(u + d) + cos(u − d)", "Here's our rule with its sides swapped. It turned a sum into a product before, and now it turns a product into a sum."],
    ["cos u cos d = ½ cos(u + d) + ½ cos(u − d)", "We only have one cos u cos d, so take half of both sides."],
    ["cos Ct × cos St = ½ cos (C + S)t + ½ cos (C − S)t", "In our case u is Ct and d is St, so the two new waves have the frequencies C + S and C − S.", "What are the sum and the difference of the two angles Ct and St?"],
    ["½ q cos (C + S)t + ½ q cos (C − S)t", "Put the q back in, and that's the whole second term."],
  ], "So three steady waves leave the antenna: the carrier, one a bit above it in frequency, and one a bit below. The two companions are called side bands."),
  read("Three waves or one?",
    "Suppose the carrier is at 1,000 kHz, which is a million vibrations a second, the note is at 2 kHz, and q is 0.6. Then the station sends a wave of size 1 at 1,000 kHz and two waves of size 0.3, one at 1,002 kHz and one at 998. In the drawing, each bar is as high as its wave is large.",
    { kind: "bars", values: [0.3, 1, 0.3], names: ["998", "1,000", "1,002"], labels: true, axis: "frequency in kHz" },
    "You might object that the station only sends one wave, and that the three are just a way of writing it. But tune a very sharp receiver to 1,002 kHz and it will respond exactly as if a small station were broadcasting there. The one wave and the three waves are the same thing, and nature doesn't prefer either description.",
    "Every note in the music makes its own pair of side bands. So an orchestra fills a whole band of frequencies, reaching as far above and below the carrier as its highest note."),
  graph("Send a note by radio", "The carrier here vibrates only 20 times a second, so that you can see it. Change the strength and the frequency of the sound.", "radio", "The outline of the fast wave is the sound, so a receiver only has to follow the tips. The numbers show the three steady waves that add up to exactly this curve. Notice that a higher note doesn't make the side bands any stronger. It moves them farther from the carrier."),
  ask("Why can't a radio station send speech on one exact frequency?", 1, [["Speech holds many notes. One pure note would fit on a single frequency", "Even one pure note makes two side bands, as you just saw. The only thing that fits on a single frequency is a carrier that never changes, and that tells you nothing."], ["A wave that changes in strength is made of several frequencies", "Right. And the faster the changes, the wider the band of frequencies. That's what people mean by bandwidth."], ["The transmitter is not accurate enough", "A perfect transmitter would have the same trouble, because the spread belongs to the wave itself."]]),
  number("An AM station sends sounds with frequencies up to 5 kHz (5,000 a second). How wide is the band of frequencies that it needs, in kHz?", 10, "kHz", "The band reaches 5 kHz above the carrier and just as far below it.", "2 × 5 = 10 kHz. A station at 1,000 kHz fills everything from 995 to 1,005, which is why stations have to keep their distance on the dial."),
  read("What a message costs",
    "AM is simple, but it's wasteful. The carrier never changes, so it tells you nothing, and yet it takes most of the energy. Even at full strength, with q = 1, the carrier has size 1 and each side band has size ½. Square those and you get 1, ¼ and ¼, so two thirds of the energy goes into the part without any message.",
    "The two side bands are wasteful too, because they say the same thing twice. Whatever the note is, one sits at C + S and the other at C − S, and both have the size ½ q. If you know one, you know the other.",
    "So you can filter out the carrier and one of the side bands, send only what's left, and put a carrier back in at the receiver. It takes half the room on the dial and far less power, which is why ships and radio amateurs do it that way."),
  work("What a picture costs", ["Pictures need far more room than sound. As an example, take the old American television system, which sent 30 pictures a second, each with 525 lines and about 500 dots along a line."], [
    ["525 × 500 = 262,500 dots in a picture", "Each line has 500 dots, and there are 525 lines."],
    ["262,500 × 30 = 7,900,000 dots a second", "The dots are sent one after another, so the signal has to describe almost 8 million of them every second."],
    ["2 dots for each vibration", "The finest detail you could send is light, dark, light, dark. One vibration of a wave covers one light dot and one dark dot."],
    ["7,900,000/2 is almost 4 million", "So the signal contains frequencies up to about 4 million a second. The highest note in a radio program is only a few thousand.", "How many vibrations a second does that take?"],
    ["Two full side bands: 8 million", "It would reach 4 million above the carrier and 4 million below. To save room, engineers cut away most of the lower side band, and picture and sound together fit into 6 million."],
    ["6,000,000/10,000 = 600", "An AM station needs about 10,000, so a single television channel took up as much room as 600 of them."],
  ]),
  read("Is there a way out?",
    "Maybe we're just doing it badly. What if we keep the strength constant and change the frequency instead, the way FM radio does? It doesn't help. A wave whose frequency wobbles isn't one steady wave either, so it's also a mixture of several, and you get side bands again.",
    "In fact no trick can work, because there's a general law behind this. Anything that lasts only a short time T has to contain a spread of frequencies of about 1/T. And we can understand why with nothing more than beats."),
  work("How to make a short sound", ["Suppose we want a single sound that lasts about a tenth of a second, with silence before and after. All we have to build it from is steady notes that go on forever. Which ones should we use?", SHORT_SOUND], [
    ["Two notes, 10 Hz apart, in step at time 0", "They're in step at time 0, so it's loud there. After that, one gains 10 vibrations a second on the other.", point("two", "time")],
    ["Silence after 1/20 s, and 1/20 s before", "In 1/20 of a second one note gains half a vibration, so they cancel. They also cancelled 1/20 of a second before time 0, which makes this swell about 1/10 of a second long, just what we wanted.", "When is it quiet for the first time?", point("two", "+silence")],
    ["But after 1/10 s it is loud again", "By then one note has gained a whole vibration. Two notes give swell after swell forever, and we wanted only one.", point("two", "time")],
    ["Add all the notes in between", "At time 0 they're all in step. But 1/10 of a second later the first and last notes are a whole turn apart, and the arrows of the others point in every direction in between. Laid tip to tail they close into a ring, so the sum is zero. The other swells are gone except for faint ripples, and the one at time 0 is left.", point("+all", "time")],
    ["So 1/10 s needs a spread of 10 Hz", "If we took notes that are closer together, they'd need longer to fall out of step, and the sound would last longer."],
    ["And 1/1000 s needs 1,000 Hz", "For a short click, the notes have to fall out of step quickly, so their frequencies have to be far apart. The shorter the sound, the wider the spread, and the spread is about 1/T."],
  ], "You did the same thing with a short bunch of waves in the lesson on waves and particles, except that there it was short in space and here it's short in time. So this isn't really a law about radio. It's true of every kind of wave."),
  read("The speed of a lump",
    "All this time we've stood in one place and listened. Now let's watch the wave travel. We write a steady wave as cos(ω t − k x), where ω (omega) is how many radians it turns in a second and k, the wave number, is how many radians it turns in a meter. A full turn is 2π radians.",
    "It's easy to find how fast such a wave moves if you follow one crest. The angle in the bracket is 0 there, so ω t = k x, and x = (ω/k) t. The crest moves ω/k meters every second.",
    "Now add a second wave with slightly different ω and k. At any moment there are places where the two are in step and places where they cancel, so along the line you see one lump after another with almost nothing between them. How fast do the lumps move? You'd probably guess that they go along with the ripples, as fast as the waves they're made of. Let's find out."),
  work("Follow the outline", ["Take the waves cos(ω₁t − k₁x) and cos(ω₂t − k₂x). Our rule for adding them needs the average of the two angles and half their difference. The drawing shows the sum along the line, at one moment.", NOW_AND_LATER], [
    ["Average: ω t − k x", "Here ω is the average of ω₁ and ω₂, and k is the average of k₁ and k₂. This gives us the ripples.", point("now.ripples")],
    ["d = ½ (ω₁ − ω₂) t − ½ (k₁ − k₂) x", "This is half the difference of the two angles, with the t terms and the x terms collected."],
    ["Sum = 2 × cos(ω t − k x) × cos d", "So we have ripples inside a slow outline. The outline cos d is a wave too. It just has a very small frequency and a very small wave number.", point("now.outline", "now.ripples")],
    ["Outline: ½ (ω₁ − ω₂) divided by ½ (k₁ − k₂)", "For a steady wave, the speed is the number in front of t divided by the number in front of x. The outline is a steady wave, so we can do the same with it.", "How fast does a wave run, when you know what stands in front of t and in front of x?"],
    ["= (difference in ω)/(difference in k)", "The halves cancel, and this is the speed of the lumps."],
    ["ω: 12 and 13, k: 4 and 5", "Let's try some numbers. By themselves, the two waves move at 12/4 = 3 and 13/5 = 2.6 meters a second."],
    ["Lumps: (13 − 12)/(5 − 4) = 1 m/s", "The lumps move at only 1 meter a second, slower than either of the waves they're made of. In the drawing, the marked crest starts at the top of its lump, and one second later it has run far ahead.", point("+later")],
  ], "So a lump doesn't have to move as fast as the ripples inside it."),
  read("From two waves to many",
    "Two waves give an endless row of lumps. To get a single lump you need many waves with nearly the same k, just as we needed many notes for a single short sound. Then the difference in ω divided by the difference in k becomes the slope of ω against k:",
    "speed of the ripples = ω/k, speed of the lump = dω/dk",
    "Physicists call the first one the phase velocity and the second one the group velocity. You can see both in one graph of ω against k, where each possible wave is a point on the curve. Draw a straight line from zero to that point, and its steepness is ω/k, the speed of the ripples. The steepness of the curve itself at that point is dω/dk, the speed of the lump.",
    TWO_SLOPES,
    "For sound, all notes travel at the same speed c, so ω = c k and the graph is a straight line through zero. Then the two slopes are the same, and the lump moves along with its ripples and keeps its shape. That's why any shape could travel through the air in the last lesson."),
  read("When the waves part",
    "If waves of different lengths travel at different speeds, the graph is a curve, and the two speeds are no longer the same. The waves in a lump also drift apart from each other, so the lump slowly spreads out.",
    "Water behaves this way. The curve in the last drawing is the one for deep water, where ω² is proportional to k, as we'll see in the lesson on shock waves. If you make k one percent larger, ω² gets one percent larger, so ω itself grows by only half a percent. For sound it would have grown by the full percent. That makes the slope dω/dk just half of ω/k, so in deep water the ripples go twice as fast as the lump.",
    "You can check that the next time you see a boat go by. Pick one small wave in its wake and keep your eye on it. It appears at the back of the group, runs forward through it, and dies out at the front, while the group follows at half the speed."),
  graph("Ripples inside a lump", "Run the time forward. Then choose other speeds for the ripples and the lump, and try setting each one to zero.", "wavegroup", "The outline moves at its own pace while the ripples slide through it. If the two speeds are equal, the whole thing moves like a solid object. A real lump whose waves travel at different speeds would also slowly get wider, but the graph leaves that out."),
  number("Two waves run along together. One has ω = 30 and k = 10, the other ω = 32 and k = 11 (radians per second and per meter). At what speed do their beats travel?", 2, "m/s", "Beats are lumps, so divide the difference in ω by the difference in k.", "(32 − 30) ÷ (11 − 10) = 2 m/s. The waves themselves go faster, at 30 ÷ 10 = 3 m/s and 32 ÷ 11 = 2.9 m/s."),
  read("Faster than light?",
    "Now we can clear up something that looks like a scandal. In glass, the crests of an X-ray move faster than light does in empty space. So do the crests of radio waves high in the atmosphere, where sunlight has knocked electrons loose from the air.",
    "We found out why in the lesson “Why light slows down in glass”. The crests move at c/n, where c is the speed of light in empty space and n is the index of refraction. For ordinary light in glass, n is more than 1 and the crests are slower than c. But at very high frequencies n is a little below 1, and then c/n is more than c.",
    "Is relativity in trouble? It says that no message can travel faster than c. To send a message you have to change the wave somehow, and a change travels as a lump. So what we need is the speed of the lump."),
  work("How fast is this lump?", ["In that lesson the index came out as n = 1 − a/ω², where a is a number that depends on how many electrons there are. The formula is good as long as n is close to 1. From it we want to get the slope of ω against k."], [
    ["ω/k = c/n", "Start with what we know, which is that the ripples move at c/n."],
    ["c k = n ω", "Multiply both sides by k and by n to get rid of the fractions."],
    ["c k = ω − a/ω", "Put in n = 1 − a/ω² and multiply out."],
    ["ω grows by dω: then a/ω shrinks by (a/ω²) dω", "The slope of 1/ω is −1/ω². You can test that at ω = 1, where a step of 0.01 gives 1/1.01 = 0.99, which is 0.01 less.", "ω grows by a small bit. What happens to a/ω?"],
    ["c dk = (1 + a/ω²) dω", "On the right, ω grows by dω and we also subtract less than before, so both changes make c k larger."],
    ["dω/dk = c/(1 + a/ω²)", "This is the speed of the lump. We're dividing c by more than 1, so it comes out less than c."],
    ["n = 0.9: ripples at 1.11 c, lump at 0.91 c", "With n = 0.9, a/ω² is 0.1. So the ripples go at c/0.9 and the lump at c/1.1."],
  ], "The lump is slower than light. And the farther n drops below 1, the faster the ripples go and the slower the lump."),
  read("What counts as news",
    "So the fast ripples are harmless. A perfectly steady wave has always been there and always will be, one crest just like the next, so you can't learn anything from it. To say something you have to change the wave, and the change moves with the lump.",
    "I have to add one warning. In a material that absorbs strongly, the lump gets bent out of shape, and its peak can come out surprisingly early, even earlier than light would. Even then the very beginning of the signal never beats c. Experiments confirm it, and there's a beautiful argument that shows why it has to be so."),
  work("Going deeper: a race into the glass", [
    "The argument works for any material at all, and we don't have to know anything about n. Remember what light in glass really is. Nothing in there travels slower or faster than c. There's the field of the lamp, which moves at c, and there are the fields of all the electrons it shakes, which also move at c. The wave in the glass is just the sum of all of them.",
    "So we only need to ask which of these fields can reach a given place first. Put a lamp right at the surface, switch it on at time 0, and wait at the depth z.",
    RACE], [
    ["The lamp's own field: there at the time z/c", "It has to cover the distance z at the speed c.", point("lamp", "here")],
    ["An electron at the depth y: first push at the time y/c", "Could the field of some electron get to us sooner, since the electron is closer? It would have to start moving first, and it sits still until the lamp's field reaches it.", point("+push")],
    ["Its field needs (z − y)/c more", "From the electron to us there's still a distance z − y to go, at the speed c.", point("electron", "+answer", "here")],
    ["y/c + (z − y)/c = z/c", "It arrives at exactly the same moment as the lamp's own field. What the electron gains by being closer to us, it loses by waiting for its push.", "Add the two times. Does it matter how deep the electron sits?", point("lamp", "push", "answer")],
    ["An electron off to the side: later", "Going by way of that electron is a detour, so its field arrives later. The same is true of an electron deeper than z, whose field has to come back to us.", point("+aside", "here")],
    ["From electron to electron: not sooner", "The push can also be handed from one electron to another before it reaches us. But no part of that trip is faster than c, and the path is never shorter than the straight one."],
    ["Before z/c the sum is zero", "Until then every single field at our place is zero, so their sum is too."],
  ], "We never asked whether n is above or below 1, or how much light is absorbed. So nothing gets through any material sooner than it would through empty space."),
  read("Going deeper: where the fast ripples come from",
    "Then how do crests ever get to move faster than c? After the first light has passed, the electrons take a while to settle into a steady rhythm. Once they have, the sum of all the fields is a steady wave. A crest is only a place where that sum happens to be large, and nothing actually travels along with it, so it can move at any speed.",
    "We can have a computer add up all the fields for free electrons with n = 0.9, at a depth of 100 wavelengths. Our formula says the lump goes at c/1.1, so it should be there at about 1.1 times z/c.",
    "Before the time z/c there's exactly nothing. Then a faint, quick flutter begins, with about a twentieth of the full strength. Around the time the lump is due, the wave reaches half its strength, and soon it's all there.",
    FRONT),
  number("A radio wave goes through a gas of free electrons with n = 0.9. Its crests run at 333,000 km/s and its lump at about 270,000 km/s. You switch the transmitter on. A receiver stands behind 3 m of this gas. After how many billionths of a second, at the earliest, can it notice anything?", 10, "billionths of a second", "Which speed belongs to the very first trace of a signal? It isn't the speed of the crests or of the lump. Light in empty space covers 0.3 m in a billionth of a second.", "The first trace travels at c, so it takes 3 ÷ 0.3 = 10 billionths of a second. A crest of a steady wave would cross the gas in 9, but when you've just switched on there isn't a steady wave yet. The main part of the signal arrives after about 11."),
  ask("The ripples of an X-ray in glass can go faster than light in empty space. Does this break relativity?", 0, [["No, the lump that carries the signal is slower", "Right. A steady ripple can't tell you anything new. Only a change in the wave can, and that never gets there before light would."], ["Yes, but only by a very small amount", "Even a tiny bit faster would be too much for relativity, if a signal could do it."], ["No, because the speed limit doesn't hold inside glass", "The limit holds for signals everywhere, in glass too. The ripples get away with it because they don't carry a signal."]]),
  read("A particle is a lump",
    "Now for the place where all this matters most. In quantum mechanics a particle is described by a wave. The frequency of the wave gives the energy, E = ħ ω, and the wave number gives the momentum, p = ħ k. Here ħ (h-bar) is Planck's constant divided by 2π.",
    "You've met these before as E = h f and p = h/λ, and they say the same thing. We've just moved the 2π around, since ω is 2π times f and k is 2π divided by λ.",
    "You're likely to find the particle where the wave is strong. So if the particle is roughly here, its wave has to be a lump that's roughly here.",
    LUMP,
    "But we know what it takes to make a lump. A short sound needs a spread of frequencies, and a short lump needs a spread of wave numbers. Since the wave number is the momentum, a particle that's in a definite region can't have one exact momentum."),
  ask("Suppose the wave of a particle is one perfectly steady wave, with a single wave number k. Where is the particle?", 2, [["At one of the crests", "All the crests are equally high, and they keep moving. Nothing singles out one of them."], ["At the place where the wave begins", "A perfectly steady wave has no beginning. To give it one, you'd have to mix in other wave numbers."], ["It could be anywhere", "Right. The wave is just as strong in one place as in any other. The momentum is exact, and the price is that you know nothing about the position. If you make the lump narrower, the spread of momentum gets wider."]]),
  work("Are the ripples too fast?", ["If a particle is a wave, the wave had better move the way the particle does. Let's check, starting with the ripples. For a particle with speed v, relativity gives us E = M c² and p = M v. Here M is the mass of the moving particle, which is larger than its mass at rest, m. In fact M is m divided by √(1 − v²/c²)."], [
    ["Speed of the ripples = ω/k", "That's true of any wave."],
    ["ω = E/ħ and k = p/ħ", "These are the two quantum rules, solved for ω and k."],
    ["ω/k = E/p", "When we divide one by the other, ħ cancels."],
    ["E/p = M c²/(M v) = c²/v", "The mass cancels too, and only the speeds are left.", "Now put in E = M c² and p = M v. What is left?"],
    ["At v = ½ c: c²/v = 2 c", "Write c²/v as c times c/v. Any particle is slower than light, so c/v is more than 1, and the ripples always go faster than light!"],
    ["9 × 10¹⁶/1.4 = 6 × 10¹⁶ m/s", "That's how fast your own ripples go when you walk at 1.4 m/s. The slower you walk, the faster they get."],
  ], "That looks terrible. The ripples race off at some absurd speed while the particle strolls along behind."),
  work("The slope saves it", [
    "But we've just learned not to worry about ripples. The particle is where the lump is, so it's the lump that has to move at v. And there's nothing left for us to adjust. Relativity fixes how E depends on p, and waves fix the speed of a lump. Either v comes out, or the whole idea of a particle as a lump of waves is wrong.",
    "Relativity connects energy and momentum by E² = p² c² + m² c⁴. That has the form of the Pythagorean theorem, so in the drawing E is the long side of a right triangle. We'll let p grow by a small bit dp and see how much E grows.",
    ENERGY_SIDE], [
    ["dω/dk = dE/dp", "In E = ħ ω and p = ħ k the ħ is the same, so it cancels, and the speed of the lump is the slope of E against p."],
    ["p² grows by 2 p dp", "Multiply out (p + dp)² and you get p² + 2 p dp + dp². The last term is so tiny that we can drop it. With p = 1 and dp = 0.01 it's 0.0001, compared with 0.02.", point("p c", "+c dp")],
    ["The right side grows by 2 p c² dp", "The c² just multiplies p², and m² c⁴ doesn't change at all.", point("m c²", "p c", "c dp")],
    ["The left side grows by 2 E dE", "E² works the same way as p².", "And E², when E grows by dE?", point("E", "+dE")],
    ["2 E dE = 2 p c² dp", "The two sides were equal before and they still are, so they must have grown by the same amount."],
    ["dE/dp = p c²/E", "Divide by 2 E and by dp. With c = 1, m = 3 and p = 4, E is 5 and the slope should be 4/5. Raise p to 4.01 and E becomes 5.008, so it is. You can see it in the drawing as well, because the small triangle at the corner has the same shape as the big one.", point("dE", "c dp", "p c", "E")],
    ["p c²/E = M v c²/(M c²) = v", "Now put in p = M v and E = M c². Everything cancels except v."],
  ], "The lump moves exactly as fast as the particle, and we had no freedom to make it come out that way."),
  read("The slow particle, and a riddle",
    "It should work for slow particles too, where we can use the ordinary energy of motion, E = p²/(2m). The slope of p² is 2 p, so the slope of E is 2 p/(2m) = p/m, which is just the speed. So that's fine.",
    "But look at the ripples. Now E/p comes out as p/(2m), only half the speed of the particle, and a moment ago the ripples were faster than light. How can both be right? The difference is that this time we left out m c², the energy of the mass at rest. Leaving it out shifts every frequency by the same amount.",
    "Think of a hill near the coast. If all the land were raised by a kilometer, the hill would be no steeper to climb. But a rope stretched from a boat on the water up to the hilltop would be a lot steeper than before. In the drawing, the two orange lines have the same slope, and that's the speed of the lump. The dotted lines from zero don't, and those are the ripples.",
    RAISED,
    "So which speed of the ripples is the real one? It doesn't matter, because nobody can watch the ripples of a single particle. What we can watch is the lump."),
  graph("Two speeds in one curve", "The scale is chosen so that the speed of light is 1. The curve is the rule that connects energy and momentum. Change the mass and the momentum.", "ripplespeed", "The line from zero is always steeper than 1, so the ripples outrun light. The slope of the curve is always less than 1, so the particle doesn't. Multiply the two speeds and you always get 1, which is c². Only when the mass is zero, as it is for light, do the two agree, and then everything moves at the speed of light."),
  number("The ripples of a particle's wave run at 1.25 times the speed of light. How fast does the particle itself go, as a share of the speed of light?", 0.8, "of light speed", "The ripples go at c²/v, so the two speeds multiply to c².", "1 ÷ 1.25 = 0.8, so the particle goes at 80 percent of the speed of light."),
  read("Waves in the whole of space",
    "So far our waves have moved along a line, but real ones cross rooms in any direction. In three dimensions k becomes an arrow. It points the way the wave is going, and it has a component along each axis, kx, ky and kz. The Pythagorean theorem gives its length, k² = kx² + ky² + kz².",
    "To see what a component means, look down on the crests from above and take a walk. If you walk straight along with the wave, its angle turns by k radians for each meter you go. If you walk at a slant, the crests you cross are farther apart, so the angle turns more slowly. And if you walk along a crest, it doesn't turn at all. That's just how the component of an arrow behaves. It's the full length in the arrow's own direction, less at a slant, and zero at right angles.",
    { kind: "slant", angle: 35, labels: { way: "k", wavelength: "", acrossX: "along x", acrossY: "along y" }, show: ["crests", "way", "wavelength", "acrossX", "acrossY"] },
    "So kx is simply how many radians the wave turns when you walk one meter along x, and ky and kz tell you the same for the other two directions."),
  work("The bend of a steady wave", ["Next we'll want to put a wave like this into the wave equation. That equation is about how sharply the wave is bent, which is the slope of its slope. So let's find that for cos k x, at one moment. The drawing shows two such waves, and the lower one has twice the k.", TWO_BENDS], [
    ["Take cos k x: its slope is −k sin k x", "You know this from things that swing, where cos ω t has the velocity −ω sin ω t. Here we have x in place of t. The k comes out in front because the angle grows k times as fast as x."],
    ["The slope of that is −k² cos k x", "The slope of a sine is a cosine, and a second factor of k comes out.", "And the slope of that?"],
    ["Bend = −k² × the wave", "We're back to the wave we started with, multiplied by −k². Where the wave is high it bends downward, and short waves with a large k bend much more sharply. The lower wave has twice the k, so at its crest it bends 2 × 2 = 4 times as strongly.", point("long", "short", "+bend")],
    ["Acceleration in time = −ω² × the wave", "The same steps work for time, with ω in place of k."],
  ], "So for a steady wave, taking the slope twice is nothing more than a multiplication. That turns the wave equation into simple algebra."),
  read("One bend for each direction",
    "In the last lesson we found the wave equation for sound along a line. We wrote it for s, the shift of the air, but the extra pressure P is just a fixed number times the slope of s, so it obeys the same equation. In a room there's one bend for each direction:",
    "∂²P/∂x² + ∂²P/∂y² + ∂²P/∂z² = (1/c²) × ∂²P/∂t²",
    "Why do the bends add? Air can crowd into a place from the left and right, from the front and back, and from above and below. The bend of P along one direction tells us how much the air moving in that direction makes the crowding speed up. The pressure only depends on how crowded the place is in total, no matter where the air came from, so we add the three.",
    CROWDING_IN,
    "Now put in a steady wave. The three bends give −kx², −ky² and −kz², and the time gives −ω². Every term contains P, so it cancels, and so do the minus signs. What's left is k² = ω²/c². That's our old rule ω = c k, and it holds whichever way the wave is going."),
  number("A sound wave crosses a room at a slant. Its parts are kx = 2, ky = 3 and kz = 6 radians per meter. Sound goes at 340 m/s. How large is its ω, in radians per second?", 2380, "rad/s", "First find k from its three parts: k² = 2² + 3² + 6². Then ω = c k.", "4 + 9 + 36 = 49, so k = 7, and ω = 340 × 7 = 2,380 radians a second. Divide that by 2π and you have a note of 379 Hz."),
  work("From the rule to the equation", [
    "For sound, we started with the wave equation and it gave us the rule ω = c k. For a particle we're in the opposite position. We know the rule, E² = p² c² + m² c⁴, where c is the speed of light again, but we don't know the equation. Can we work backward?",
    "We can, because we've just made ourselves a dictionary. Wherever the rule has −k², the equation must have the three bends, and wherever the rule has −ω², it must have the acceleration in time. So we'll rewrite the rule until it contains −k² and −ω²."], [
    ["ħ² ω² = ħ² k² c² + m² c⁴", "Write ħ ω for E and ħ k for p."],
    ["ω²/c² = k² + m² c²/ħ²", "Divide everything by ħ² c² to clean it up."],
    ["ω²/c² − k² = m² c²/ħ²", "Bring k² to the left. For light and sound the right side would be 0, and for a particle with mass it's a fixed number."],
    ["−k² = −ω²/c² + m² c²/ħ²", "We want −k² by itself on the left, the way the three bends are in the wave equation, so subtract ω²/c² from both sides.", "Can you bring it into a form with −k² alone on the left?"],
    ["−k² → the three bends of φ", "Now we use the dictionary. Call the particle's wave φ (phi). For a steady wave, the three bends together are −k² times φ."],
    ["−ω²/c² → (1/c²) × ∂²φ/∂t²", "The acceleration in time is −ω² times φ."],
    ["m² c²/ħ² → (m² c²/ħ²) × φ", "This one has no k or ω in it, so it's just a number multiplying φ."],
  ]),
  read("The equation of a particle's wave",
    "So the particle's wave φ should obey the ordinary wave equation with one extra term:",
    "∂²φ/∂x² + ∂²φ/∂y² + ∂²φ/∂z² = (1/c²) × ∂²φ/∂t² + (m² c²/ħ²) × φ",
    "If you put a steady wave into it, you get the particle's rule for energy and momentum back. The extra term is all that mass does. Set m = 0 and you have the plain wave equation again.",
    "This was one of the first equations anyone wrote down for quantum waves, and people got to it much as we did. It's called the Klein–Gordon equation, and it's right for particles without spin. Electrons do have spin, and they need other equations: Schrödinger's when they're slow and Dirac's when they're fast."),
  read("Beats without two notes",
    "Let's finish with something you can build at home. Hang up two equal pendulums, join them with a weak spring, and give one of them a push. Little by little its swinging passes to the other one, until the first pendulum hangs still. Then it all comes back, over and over. That looks a lot like beats, but we gave only one push. Where are the two notes?",
    "To find them, look for motions that keep going without changing. One is when both pendulums swing side by side. The spring never gets stretched, so they swing as if it weren't there. The other is when they swing against each other. Then the spring helps pull them back, so this motion is a little faster.",
    STEADY,
    "Every other motion of the two pendulums is a mixture of these two. So there are two notes after all, and their frequencies are almost the same."),
  work("Push only one", ["Let x and y be how far the first and second pendulums are from rest, blue and gold in the drawing. The side-by-side motion has the frequency ω₁, and the one against each other has ω₂, which is slightly higher. Now pull the first pendulum out to 1, leave the second at 0, and let go.", ADDED], [
    ["Side by side, half as wide: ½ and ½", "We want to build our start out of the two steady motions. Take half of the first one, with both pendulums out on the same side.", point("together")],
    ["Against each other, half as wide: ½ and −½", "Then take half of the second one, with the pendulums out on opposite sides.", point("+against")],
    ["Add them: x = 1, y = 0", "That's exactly how we started! So when you pull out just one pendulum, you're really starting both steady motions at once, in equal amounts.", "Add the two. What are x and y?", point("together", "against", "+start")],
    ["x = ½ cos ω₁t + ½ cos ω₂t, y = ½ cos ω₁t − ½ cos ω₂t", "Each motion carries on at its own frequency as if the other weren't there. So each pendulum moves as the sum of two notes that are almost the same, and we know what that does."],
    ["Half a turn ahead: cos ω₂t = −cos ω₁t", "Both cosines start at 1, and the faster one slowly gains. When it's half a turn ahead, one is exactly the opposite of the other.", point("+later")],
    ["x = 0 and y = cos ω₁t", "Now the two halves cancel in x and add in y. The first pendulum hangs still, and the second one has all the motion.", point("later", "+handed")],
    ["1.0 and 1.1 swings a second: after 5 seconds", "The faster motion gains 0.1 swing every second, so it takes 5 seconds to get half a swing ahead. After 10 seconds it's a whole swing ahead, and the first pendulum has everything back."],
  ], "So the pendulums trading their motion are nothing but beats, between two motions that never change."),
  read("Atoms do it too",
    "The same thing happens in quantum mechanics. Suppose a particle can be in either of two equal places, and it's hard but not impossible to get from one to the other. Then it moves back and forth between them, just as the swinging moved between the pendulums.",
    "The reason is the same too. There are two states that don't change with time, with slightly different energies. Since E = ħ ω, their frequencies are slightly different, and they beat. So the difference between two energies tells you how often the particle goes back and forth.",
    "That's how the nitrogen atom in an ammonia molecule flips from one side to the other. It's also how one kind of neutrino can turn into another on its way through the Earth, because each kind is a mixture of waves that slowly get out of step."),
  graph("Hand it over", "The first pendulum starts at 1 and the second at rest. Change the strength of the link. Then start the second one at 1 or at −1.", "coupled", "With a weaker link the two frequencies are closer together, so the trade takes longer, just as notes that are nearly in tune beat more slowly. If you start in one of the two steady motions, there's no beating at all, because only one note is present. Steady motions like these are called modes, and they're the subject of the next lesson."),
], ["Two notes that are close together swell and fade. The number of beats a second is the difference between the frequencies.", "With sizes A and B, the sum swings between A + B and A − B. On average the energies just add.", "A wave that changes contains a band of frequencies, and the faster the changes, the wider the band. Something that lasts a time T needs a spread of about 1/T.", "Ripples move at ω/k and a lump moves at dω/dk. Ripples can outrun light, but no signal can.", "For a particle the ripples go at c²/v and the lump at v, the speed of the particle.", "In space, the wave equation adds the bends in all three directions. A particle with mass gets one extra term.", "Two linked pendulums beat, because their motion is a mixture of two steady ones."]);
