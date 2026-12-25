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
  alt: "The energy during one beat. The curve begins at its highest point, where the two notes are in step. After a quarter of a turn it is halfway down, and it is lowest where they are opposite. Then it climbs back to its old height at the end of the beat. A dotted level line stands for the average.",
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
  alt: "A fast wave, the carrier. Its crests touch a slow curve, 1 + q cos St, which goes up to 1.5, down to 0.5 and up again. A dotted level line stands at 1, the strength without a sound.",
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
  kind: "free", shows: "Ways from the surface of the glass to a place inside",
  alt: "The surface of the glass on the left, and a place at the depth z on the right. The field of the lamp goes straight there and needs z/c. Below it, the field goes to an electron at the depth y, which takes y/c, and the field of the electron goes on to the place, which takes (z − y)/c. The two pieces together are just as long as the straight way. An electron farther down, off to the side, has a longer way, for its field comes up to the place at a slant.",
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
  alt: "A triangle with a right angle. Its level side is p c, its upright side is m c², and its long side is E. The level side grows by a small step c dp, and so the long side grows by dE. The step and the growth are two sides of a small triangle at the corner, which has the shape of the large one.",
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

export const LESSON = lesson("beats", "Beats", "What do two almost equal notes do together?", "Learn beats by mixing two notes, and follow the same idea to radio stations, waves that outrun light, the speed of a particle and pendulums that trade their motion.", 98, [
  read("Wah, wah, wah",
    "Sound two strings that are almost in tune. You do not hear two notes. You hear one that swells and fades. At one moment the waves are in step and add. A little later one has gained half a wave on the other, and they cancel. Then in step again. The sketch has the two notes one above the other, and below them, in orange, what your ear gets: their sum.",
    TWO_NOTES,
    "These swellings are called beats. In the lesson on interference, two waves of the same frequency made loud and quiet places that stayed put. Here the frequencies differ a little. A moment later the faster one has gained a little, so now the two are in step at another place: where its way is longer by just this gain. The whole pattern of loud and quiet places drifts through the room, and one after the other they sweep past your ear.",
    "It looks like a small thing. It will take us all the way to the motion of particles."),
  graph("Make them beat", "The curve is the sum of two notes, during two seconds. They make only about 20 vibrations a second, so that you can see each one. A real note makes hundreds. Bring the two notes closer together.", "beats", "The number of beats a second is just the difference between the two frequencies. When they agree, the beating stops. That is how a piano tuner works, and it is far more accurate than judging the pitch. (With real notes there is a limit. When they differ by more than about 15 or 20 a second, the ear no longer follows the swelling. The sound turns rough, and further apart you hear two notes.)"),
  work("Count the beats", ["Why is the number of beats just the difference? Take two strings, one with 100 vibrations a second and one with 101. Let them start in step, crest on crest."], [
    ["At the start: loud", "Both waves push the air the same way at the same time, so they add."],
    ["After half a second: 50 and 50.5 vibrations", "The fast one is half a vibration ahead. So its trough comes at the same time as the crest of the other. They cancel, and it is quiet.", "How many vibrations has each made after half a second? What do you hear?"],
    ["After 1 second: 100 and 101 vibrations", "Now the fast one is a whole vibration ahead. Crest meets crest again, and it is loud."],
    ["So 1 beat a second, and 101 − 100 = 1", "From loud to loud, one string has to gain exactly one vibration on the other."],
    ["With 100 and 104: 4 beats a second", "Now the fast one gains 4 whole vibrations in every second. So 4 times a second they come into step."],
  ], "The number of beats in a second is the number of vibrations that one gains on the other in a second. And that is the difference of the two frequencies."),
  number("A tuning fork gives 440 Hz (vibrations a second). Your string beats against it 3 times a second and is too low. What is its frequency?", 437, "Hz", "The beats are the difference.", "440 − 3 = 437 Hz.", 0.002),
  work("The same in symbols", ["Let us get it from a rule about waves. Take two equal waves, cos a and cos b. The angles a and b grow with time, one a bit faster: for a note of 440 vibrations a second, the angle makes 440 full turns in every second. What is the sum of the two?"], [
    ["u = their average, d = half their difference", "The average is what the two have in common, and that is what we want to get out. With 440 and 444 the average is 442, and half the difference is 2."],
    ["a = u + d and b = u − d", "Start at the average. Go up by half the difference and you are at the larger one, down and you are at the smaller one: 442 + 2 = 444 and 442 − 2 = 440."],
    ["cos(u + d) = cos u cos d − sin u sin d", "This is the rule for the cosine of a sum. In the lesson “Numbers that turn” it came out of multiplying two arrows."],
    ["cos(u − d) = cos u cos d + sin u sin d", "The same rule with −d in place of d. The cosine of −d is that of d, but the sine turns its sign around. So here the last sign is a plus.", "What changes in this rule if you put −d in place of d?"],
    ["cos a + cos b = 2 × cos u × cos d", "Add the two lines. The sine parts cancel, and cos u cos d comes twice."],
    ["Try 90° and 30°: 0 + 0.87 = 2 × 0.5 × 0.87", "Here u is 60° and d is 30°. The cosine of 90° is 0, that of 30° is 0.87, and that of 60° is 0.5. Both sides give 0.87."],
  ], "In words: the two waves together are one wave at the average frequency, times a slow factor at half the difference."),
  read("A hand on the volume",
    "What does such a product sound like? With 440 and 444 Hz (vibrations a second) you hear a note of 442 Hz, and its size is steered by a slow swing of 2 Hz.",
    "Watch the two factors at work. While cos u swings up and down once, the slow cos d has hardly changed. So for a short while the sum is a plain note of 442 Hz, with the size 2 × cos d. When cos d is 1, the note has twice the size of one string. When cos d comes near 0, there is almost no sound left. So the slow factor is like a hand on the volume knob, which turns it up and down again and again. In the sketch the orange curve is 2 × cos d. The note swings between it and its mirror image.",
    VOLUME),
  ask("Notes of 440 and 444 Hz sound together. The slow factor cos d swings 2 times a second. How many beats a second do you hear?", 2, [["2, once for each swing", "In one swing cos d is large twice: once at +1 and once at −1. Turning the wave upside down does not make it quiet."], ["442, the average", "That is the note you hear, not how often it swells."], ["4, twice for each swing", "Right. The sound is loud both when the factor is +1 and when it is −1. So the beats come at the full difference, 444 − 440."]]),
  read("When one is louder",
    "Real strings are seldom equally loud. Then what? Picture each wave as an arrow that turns, as you did for interference. The wave is the shadow of its arrow. To add two waves, lay the arrows tip to tail.",
    "Ride along with the first arrow, of length A, as on a merry-go-round. From there it seems to stand still. The second, of length B, slowly turns around its tip, once for each beat. For from one beat to the next it gains one vibration, and that is one full turn. In the sketch the tip of B runs along the dotted circle.",
    TURNS_AROUND,
    "The sum is the line from the start of the first to the tip of the second. When both point the same way it is A + B long. When they point against each other it is A − B long. So it grows and shrinks between A + B and A − B, and never quite reaches zero unless the two are equal."),
  read("The energy of the two",
    "The energy that a wave brings goes as the square of that length:",
    "A² + B² + 2 A B cos(the angle between them)",
    "You know this rule from the lesson on interference. The first two pieces are the energies that each note brings by itself. The last piece depends on how far one arrow is ahead of the other. There the angle stayed the same. Here it goes around and around, once for each beat."),
  work("Loud, quiet, and on average", ["Do two beating notes bring more energy than the two notes one by one? Let the sizes be A = 5 and B = 2. The curve in the sketch is the energy during one beat, from one loud moment to the next.", ONE_BEAT], [
    ["In step: 25 + 4 + 20 = 49", "The angle is 0 and its cosine is 1. The last piece is 2 × 5 × 2 = 20. And 49 is the square of 5 + 2, as it should be.", point("+loud", "energy")],
    ["Opposite: 25 + 4 − 20 = 9", "Now the cosine is −1. And 9 is the square of 5 − 2.", point("+quiet", "energy")],
    ["Halfway between: 25 + 4 + 0 = 29", "When the arrows make a right angle the cosine is 0.", point("+between", "energy")],
    ["On average the last piece is 0", "In each beat the angle runs through a full circle. For every angle where the cosine is 0.3, there is one half a turn further on where it is −0.3. Averaged over many beats, the cosine is as often plus as minus, and drops out.", "What does the last piece give on average, over a whole beat?"],
    ["Average = 25 + 4 = 29", "What is left is A² + B², the energy of the two notes added. In the sketch it is the dotted line: the curve is above it as much as below it.", point("+average", "energy")],
  ], "So beats neither create energy nor lose it. They only move it from the quiet moments to the loud ones."),
  work("Going deeper: beats with turning numbers", ["In the lesson “Numbers that turn”, e^(i a) was an arrow of length 1, turned by the angle a. It reaches cos a across and sin a up. Put the two notes in as such arrows, again with a = u + d and b = u − d. What we hear is the part across.", MIRRORED], [
    ["e^(i a) = e^(i u) × e^(i d)", "Powers add when you multiply. In a picture: to turn by u + d, turn by u and then by d.", point("a")],
    ["e^(i b) = e^(i u) × e^(−i d)", "The same for u − d.", point("b")],
    ["e^(i a) + e^(i b) = e^(i u) × (e^(i d) + e^(−i d))", "Now e^(i u) stands in both and can be taken out."],
    ["e^(i d) + e^(−i d) = 2 cos d", "The two arrows in the bracket are mirror images, one turned up by d and one turned down by d. Their parts up cancel, and their parts across add to 2 cos d. (In the sketch both are turned by u as well, so the mirror is the slanted line between them.)", "One arrow is turned up by d, the other down by d. What is their sum?", point("a", "b", "angle")],
    ["Sum = 2 cos d × e^(i u)", "So the sum is an arrow that points at the angle u and is 2 cos d long.", point("+sum", "+u")],
    ["cos a + cos b = 2 cos u cos d", "Read off how far it reaches across. An arrow of length 1 at the angle u reaches cos u, and this one is 2 cos d times as long.", point("sum", "+part")],
  ], "There is no rule to look up. And you see more than before: a single arrow that turns at the average rate, while its length swells and shrinks."),
  work("Going deeper: how long is the sum?", [
    "Now let the sizes be A and B. How long is the sum? The square of a length is the number times its conjugate, its mirror image in which every i has become −i:",
    "(A e^(i a) + B e^(i b)) × (A e^(−i a) + B e^(−i b))",
    "Multiply out. Each piece of the first bracket meets each piece of the second, so there are four products."], [
    ["A e^(i a) × A e^(−i a) = A²", "The first with the first. The powers i a and −i a add to 0, and e⁰ is 1."],
    ["B e^(i b) × B e^(−i b) = B²", "The last with the last, in the same way."],
    ["A e^(i a) × B e^(−i b) = A B e^(i (a − b))", "The first mixed one. Its powers are i a and −i b."],
    ["B e^(i b) × A e^(−i a) = A B e^(−i (a − b))", "The other mixed one. Its powers are i b and −i a, and that is the same with the sign turned around."],
    ["Mixed ones: A B × (e^(i (a − b)) + e^(−i (a − b)))", "Take A B out in front of the two."],
    ["= 2 A B cos(a − b)", "That bracket is once more a pair of mirror images, so it is twice a cosine.", "Have you seen such a bracket before?"],
    ["Length² = A² + B² + 2 A B cos(a − b)", "All four together. It is just as the picture told us."],
    ["a = b: (A + B)². Half a turn apart: (A − B)²", "Check it. In step the cosine is 1, and A² + B² + 2 A B is the square of A + B. Half a turn apart it is −1, and you get the square of A − B."],
  ], "In Part 3 every chance is the square of such a sum, and you will use this line again and again."),
  graph("Follow the arrow", "Make the second note weaker, then stronger. Then bring the difference to zero.", "beatloud", "A weak second note only ruffles the first. Equal ones go all the way to silence. When the difference is zero, the second arrow stops turning. The loudness then stays where it is, and we are back at plain interference."),
  number("Two notes are almost in tune. One wave has size 3, the other size 1. How many times larger is the energy at the loudest moment than at the quietest?", 4, "times", "The sizes add to 3 + 1 and take away to 3 − 1. Then square.", "4² = 16 and 2² = 4, and 16 ÷ 4 = 4."),
  read("Can light beat?",
    "Why do two lamps never flicker together like this? Each atom in a lamp shines for only about a hundred millionth of a second, and then another one starts, out of step with it. So the pattern of bright and dark jumps many millions of times a second. Your eye sees only the average, and that is just the sum: A² + B², as we found.",
    "But the beats are there. A laser keeps in step for much longer. Shine two lasers with slightly different frequencies on a fast detector, which turns light into an electric current. It responds to the energy, and so its current swells and fades at the difference."),
  read("Count what is too fast to count",
    "That is how one counts light, which itself is far too fast to count. It vibrates some 500 million million times a second, and no instrument can follow that. But if two lasers differ by 10 million a second, then there are 10 million beats, and a good counter has no trouble with those.",
    "A police radar does it with radio waves. They bounce off a car and come back at a slightly higher frequency. At 24 thousand million vibrations a second, a car coming at 30 m/s shifts them by 4,800 a second. By itself this change is 2 parts in 10 million, and hard to see. But let the returning wave beat with the one going out, and you get 4,800 beats a second, a whistle that you could hear. So you can count the car's speed."),
  work("Going deeper: what a police radar counts", ["Where do the 4,800 come from? The radar sends 24 thousand million vibrations a second, and the car comes at 30 m/s.", RADAR], [
    ["30/300,000,000 = 1/10,000,000", "First compare the car with the wave. Radio waves run at the speed of light, 300 million m/s. The car has one ten-millionth of that.", point("car", "sent")],
    ["The car meets 24,000,000,000/10,000,000 = 2,400 more", "It drives into the waves, so in each second it meets a few more than were sent. The share is the one we just found.", point("car", "sent")],
    ["The echo gains 2,400 once more", "The car sends the waves back while it drives after them. So on their way back they are crowded a second time.", "Now the car sends back what it has met. Is that all?", point("+echo", "car")],
    ["2,400 + 2,400 = 4,800 a second", "And the number of beats is the difference between the wave that comes back and the one that goes out.", point("sent", "echo")],
  ]),
  read("Read it the other way",
    "If two steady waves make a swelling one, then a wave that swells and fades is really several steady waves. Take a radio station. It sends a fast wave, the carrier, and lets the sound change its strength. This is called amplitude modulation, or AM. (The amplitude is the size of a swing.)",
    "Let the carrier have the frequency C and the sound be one pure note of frequency S. The station sends",
    "(1 + q cos St) × cos Ct",
    "(We leave out the 2π to save ink. For S vibrations a second the angle grows by 2π S in each second, so it should really say cos 2π S t.) The last factor is the fast carrier. The bracket in front is its strength. With no sound it stays at 1. With sound it goes up and down around 1, in the rhythm of the note.",
    STRENGTH,
    "The number q tells how strongly the sound works. With q = 0.5 the strength swings between 1.5 and 0.5. That is the orange curve in the sketch. It goes up and down around 1, the dotted line, and the crests of the wave follow it. With q = 1 it swings between 2 and 0, and more than that is not possible without spoiling the sound."),
  work("Take the wave apart", ["Which steady waves are hidden in (1 + q cos St) × cos Ct? Our rule about two waves can tell."], [
    ["cos Ct + q × cos St × cos Ct", "Multiply it out. There is a plain cos Ct, the carrier itself. And there is a product of two cosines."],
    ["2 cos u cos d = cos(u + d) + cos(u − d)", "This is our rule about two waves, read from right to left. It turns a product into a sum."],
    ["cos u cos d = ½ cos(u + d) + ½ cos(u − d)", "Take half of both sides. So a product of two cosines is half the cosine of the sum plus half the cosine of the difference."],
    ["cos Ct × cos St = ½ cos (C + S)t + ½ cos (C − S)t", "Here u is Ct and d is St. Their sum is (C + S)t and their difference is (C − S)t.", "What are the sum and the difference of the two angles Ct and St?"],
    ["½ q cos (C + S)t + ½ q cos (C − S)t", "Put q back in front. That is the second part."],
  ], "So three steady waves leave the antenna: the carrier, one a bit above it and one a bit below. The two companions are called side bands."),
  read("Three waves or one?",
    "Try it with numbers. Let the carrier make 1,000 kHz, a thousand thousand vibrations a second. Let the note be 2 kHz and q be 0.6. Then out go a wave of 1,000 kHz with the size 1, one of 1,002 kHz with the size 0.3, and one of 998 kHz with the size 0.3. In the sketch each one is a bar. It stands at its frequency and is as high as the wave is large.",
    { kind: "bars", values: [0.3, 1, 0.3], names: ["998", "1,000", "1,002"], labels: true, axis: "frequency in kHz" },
    "Are these three really there, or is it only a way of writing? They are there. Tune a very sharp receiver to 1,002 kHz, and it will swing just as if a small station were sending on that frequency.",
    "Each note of the music makes its own pair. A whole orchestra, with notes up to some highest one, fills a band that reaches that far to both sides of the carrier."),
  graph("Send a note by radio", "The carrier here is only 20 vibrations a second, so that you can see it. Change the strength and the frequency of the sound.", "radio", "The outline of the fast wave is the sound. A receiver needs only follow the tips. The numbers show the three steady waves that give exactly this curve when you add them. A higher note does not make the side bands stronger. It moves them further out."),
  ask("Why can't a radio station send speech on one exact frequency?", 1, [["Speech holds many notes. One pure note would fit on a single frequency", "Even one pure note makes two side bands, as you just saw. Only a carrier that never changes fits on a single frequency, and it says nothing."], ["A wave that changes in strength is made of several frequencies", "Right. The faster the message, the wider the band. That is what is meant by bandwidth."], ["The transmitter is not accurate enough", "A perfect transmitter has the same trouble. The spread is in the wave itself."]]),
  number("An AM station sends sounds with frequencies up to 5 kHz (5,000 a second). How wide is the band of frequencies that it needs, in kHz?", 10, "kHz", "It reaches 5 kHz above the carrier and 5 kHz below it.", "2 × 5 = 10 kHz. A station at 1,000 kHz fills everything from 995 to 1,005. So stations must keep their distance on the dial."),
  read("What a message costs",
    "The carrier itself tells you nothing. It is always the same. Yet even at the greatest strength, q = 1, it has two thirds of the energy. (Energy goes as the square of the size. The carrier has the size 1 and each side band ½, so the energies are 1, ¼ and ¼. That is 1 out of 1.5.)",
    "And the two side bands tell the same story twice. Whatever the note is, one says C + S and the other says C − S, and both have the size ½ q. If you know one, you know the other.",
    "So one can filter out the carrier and one side band, send only the other, and put a carrier back in the receiver. This takes half the room and far less power. Ships and radio amateurs do it."),
  work("What a picture costs", ["A picture costs much more than a sound. The old American television sent 30 pictures a second, each of 525 lines, with some 500 dots along a line."], [
    ["525 × 500 = 262,500 dots in a picture", "Lines times dots in a line."],
    ["262,500 × 30 = 7,900,000 dots a second", "That is almost 8 million dots a second."],
    ["2 dots for each vibration", "The finest pattern is light, dark, light, dark. A wave can go from light to dark and back over two dots."],
    ["7,900,000/2 is almost 4 million", "So it takes frequencies up to about 4 million a second.", "How many vibrations a second does that take?"],
    ["Two full side bands: 8 million", "4 million above the carrier and 4 million below. So most of the lower one was cut away, and picture and sound together fitted into 6 million."],
    ["6,000,000/10,000 = 600", "An AM station needs about 10,000. So one such channel had room for hundreds of AM stations."],
  ]),
  read("Is there a way out?",
    "Can one be clever and escape? You could vary the frequency instead of the strength, as FM radio does. You still get side bands. A wave whose frequency goes up and down is not one steady wave either, and so it is again a mixture of several.",
    "Behind this stands a general law. A thing that lasts only a short time T cannot be made without a spread of frequencies of about 1/T. Our beats can show us why."),
  work("How to make a short sound", ["We want a single sound that lasts about a tenth of a second, with silence before and after. All we may use is steady notes that go on forever. How must we choose them?", SHORT_SOUND], [
    ["Two notes, 10 Hz apart, in step at time 0", "10 Hz apart means that one gains 10 vibrations a second on the other. At time 0 it is loud.", point("two", "time")],
    ["Silence after 1/20 s, and 1/20 s before", "In 1/20 of a second one gains half a vibration, and they cancel. In the same way they cancelled 1/20 of a second earlier. So this swell lasts about 1/10 of a second.", "When is it quiet for the first time?", point("two", "+silence")],
    ["But after 1/10 s it is loud again", "Then one has gained a whole vibration. So two notes give swell after swell without end, and not a single sound.", point("two", "time")],
    ["Add all the notes in between", "At time 0 all of them are in step. But at 1/10 of a second the first and the last note are a whole turn apart, and the arrows of the others point every way in between. Tip to tail they close into a ring. The sum is nothing. Apart from faint ripples, only the swell around time 0 is left.", point("+all", "time")],
    ["So 1/10 s needs a spread of 10 Hz", "If the notes lie closer together, they need longer to fall out of step, and the sound lasts longer."],
    ["And 1/1000 s needs 1,000 Hz", "For a short click they must fall out of step fast, so they must lie far apart. Spread and time go against each other: the spread is about 1/T."],
  ], "You did the same with a short bunch of waves in the lesson on waves and particles. There it was in space, here it is in time. So this is not about radio. It is about waves."),
  read("The speed of a lump",
    "So far we listened in one place. Now look along the wave as it travels. A steady wave is cos(ω t − k x). Here ω (omega) is how many radians it turns in a second, and k, the wave number, is how many radians it turns in a meter. (A full turn has 2π radians.)",
    "The ripples move at the speed ω/k. To see it, follow one crest. A crest is where the angle in the bracket is 0, so ω t = k x. Divide by k, and x = (ω/k) t. So this crest is ω/k meters farther on after each second.",
    "Now add two waves with slightly different ω and k. At one moment there are places where they are in step and places where they cancel. So along the line there is lump after lump, and in between the wave is nearly gone. How fast do the lumps run? As fast as the ripples? We shall see."),
  work("Follow the outline", ["Take the waves cos(ω₁t − k₁x) and cos(ω₂t − k₂x). Our rule wants the average of the two angles and half their difference. The sketch shows such a sum along the line, at one moment.", NOW_AND_LATER], [
    ["Average: ω t − k x", "Take ω for the average of ω₁ and ω₂, and k for that of k₁ and k₂. These are the ripples.", point("now.ripples")],
    ["d = ½ (ω₁ − ω₂) t − ½ (k₁ − k₂) x", "Half the difference of the two brackets. We have collected what belongs to t and what belongs to x."],
    ["Sum = 2 × cos(ω t − k x) × cos d", "By our rule you get ripples at the average, inside a slow outline. The outline cos d is a slow wave too, with half the difference in ω and half the difference in k.", point("now.outline", "now.ripples")],
    ["Outline: ½ (ω₁ − ω₂) divided by ½ (k₁ − k₂)", "For a steady wave the speed is the number in front of t, divided by the number in front of x. That holds for the slow wave as well.", "How fast does a wave run, when you know what stands in front of t and in front of x?"],
    ["= (difference in ω)/(difference in k)", "The halves drop out."],
    ["ω: 12 and 13, k: 4 and 5", "Try it. The ripples of the two waves go at 12/4 = 3 and 13/5 = 2.6 meters a second."],
    ["Lumps: (13 − 12)/(5 − 4) = 1 m/s", "The lumps go at only 1 meter a second. They have a speed of their own. In the sketch the marked crest has run nearly 3 meters in this second, and out of the middle of its lump.", point("+later")],
  ], "So a lump need not go as fast as the ripples it is made of."),
  read("From two waves to many",
    "For a single lump you need many waves that are close together. Then we ask how much ω rises for a small step in k, and divide by that step. This is the slope of ω against k:",
    "speed of the ripples = ω/k, speed of the lump = dω/dk",
    "They are called the phase velocity and the group velocity. Here is how to see both in one picture. The curve in the sketch has k to the right and ω upward. Each wave is a point on it. The steepness of the straight line from zero to this point is ω/k, the speed of the ripples. The steepness of the curve itself at this point is dω/dk, the speed of the lump. The orange line shows it, for it touches the curve there.",
    TWO_SLOPES,
    "For sound, every note runs at the same speed c, so ω is c × k. That is a straight line through zero. Its steepness is the same everywhere, and so both speeds are c, and the lump keeps its shape. That is what the last lesson said: any shape will do."),
  read("When the waves part",
    "If waves of different length run at different speeds, they part. Then the curve is bent, the two speeds differ, and a lump slowly spreads out.",
    "Water is like that, and the curve in the last sketch is that of deep water. There ω² goes as k. (We shall see why in the lesson on shock waves.) Make k one percent larger, and ω grows by only half a percent, because it is ω² that goes along with k. If both grew by one percent, the slope would be ω/k itself, as for sound. So here the slope dω/dk is just half of ω/k. In deep water the ripples go twice as fast as the lump.",
    "Watch a boat's wake: small waves are born at the back of each group, run through it, and vanish at the front."),
  graph("Ripples inside a lump", "Run the time. Then choose other speeds for the ripples and for the lump. Try zero for each.", "wavegroup", "The outline goes one way at its own pace, and the ripples slide through it. If the two speeds are equal, the whole thing moves like a solid object. A real lump would also grow slowly wider when its waves run at different speeds. The graph leaves that out."),
  number("Two waves run along together. One has ω = 30 and k = 10, the other ω = 32 and k = 11 (radians per second and per meter). At what speed do their beats travel?", 2, "m/s", "The difference in ω divided by the difference in k.", "(32 − 30) ÷ (11 − 10) = 2 m/s. The ripples go faster: 30 ÷ 10 = 3 m/s and 32 ÷ 11 = 2.9 m/s."),
  read("Faster than light?",
    "In glass the crests of an X-ray move faster than light in empty space. The same is true of radio waves high in the air, where the Sun has set electrons free.",
    "We found the reason in the lesson on why light slows in matter. The crests go at c/n, where c is now the speed of light in empty space and n is the index of refraction. For most light n is above 1, and the crests are slower than c. But for very fast waves the index of refraction is a little below 1, and then c/n is more than c.",
    "Is relativity in trouble? The crests are the ripples. But a message is a change in the wave, and a change is a lump. So let us work out the lump."),
  work("How fast is this lump?", ["The index we found there has the form n = 1 − a/ω², where the number a depends on how many electrons there are. (It is good as long as n is close to 1, as it is here.) We need the slope of ω against k."], [
    ["ω/k = c/n", "Begin with what we know. The ripples go at c/n, which is more than c."],
    ["c k = n ω", "Multiply both sides by k and by n."],
    ["c k = ω − a/ω", "Put n in and multiply out: ω × 1 is ω, and ω × a/ω² is a/ω."],
    ["ω grows by dω: then a/ω shrinks by (a/ω²) dω", "The slope of 1/ω is −1/ω². Try it at ω = 1: 1/1.01 is 0.99. So for a step of 0.01 it shrinks by 0.01.", "ω grows by a small bit. What happens to a/ω?"],
    ["c dk = (1 + a/ω²) dω", "So c k grows by dω, and on top of that less is taken away. Together it grows by (1 + a/ω²) times the bit."],
    ["dω/dk = c/(1 + a/ω²)", "The slope is the bit of ω divided by the bit of k. Below the line stands more than 1, so this is less than c."],
    ["n = 0.9: ripples at 1.11 c, lump at 0.91 c", "Here a/ω² is 0.1. The ripples go at c/0.9, and the lump at c/1.1."],
  ], "So the lump is slower than light. And the farther n goes below 1, the faster the ripples and the slower the lump."),
  read("What counts as news",
    "Nothing in a perfectly steady ripple is news. It has always been there and always will be. To say something you must change the wave, and the change goes with the lump.",
    "One warning. In matter that absorbs strongly, even the peak of a lump can come out early, because the lump gets bent out of shape. But the first beginning of a signal never outruns c. The next step shows why, and experiments agree."),
  read("Going deeper: why the first news never beats light",
    "How can we be so sure, for every kind of matter? The argument is short, and it needs only what we found in the lesson “Why light slows down in glass”.",
    "There is really no slow or fast light in there. There is the field of the lamp, which runs at c. And there are the fields of the electrons that it shakes, and they run at c as well. The wave in the glass is only the sum of them all.",
    "So we need not know anything about n. We need only ask: which of all these fields can be at a place first, and when?"),
  work("Going deeper: a race into the glass", ["Switch the lamp on at time 0, right at the surface, and ask about a place at the depth z.", RACE], [
    ["The lamp's own field: there at the time z/c", "Distance divided by speed.", point("lamp", "here")],
    ["An electron at the depth y: first push at the time y/c", "Could the field of some electron be there sooner? An electron sits still until something pushes it. The lamp's field needs y/c to get to it. Only then does it begin to send.", point("+push")],
    ["Its field needs (z − y)/c more", "It still has z − y to go, and it runs at c.", point("electron", "+answer", "here")],
    ["y/c + (z − y)/c = z/c", "The same moment! What it wins by sitting deeper it loses by waiting longer for its push.", "Add the two times. Does it matter how deep the electron sits?", point("lamp", "push", "answer")],
    ["An electron off to the side: later", "It makes the way longer. So does an electron deeper than z, for its field has to come back to us.", point("+aside", "here")],
    ["From electron to electron: not sooner", "If the push is handed on from one electron to the next, the way is no shorter, and no leg of it is faster than c."],
    ["Before z/c the sum is zero", "Every part of the sum is zero until then, and so is the sum."],
  ], "Nobody asked whether n is above or below 1, or how much is absorbed. So it holds for every kind of matter."),
  read("Going deeper: where the fast ripples come from",
    "Then where do the fast ripples come from? After the front has passed, the electrons fall into step, and the sum settles into a steady wave. A crest is only a place where the sum happens to be large, and such a place may move at any speed.",
    "Let a computer add it all up for free electrons with n = 0.9, at a depth of 100 wavelengths. Here a/ω² is 0.1, so by our formula the lump goes at c/1.1 and is due at about 1.1 times z/c.",
    "Up to the time z/c there is exactly nothing. Then comes a faint, quick flutter, at first a twentieth of the full strength. When the lump is due, the wave has reached half its strength, and the rest soon follows. The sketch shows how large the swings are at this place as time goes on.",
    FRONT),
  number("A radio wave goes through a gas of free electrons with n = 0.9. Its crests run at 333,000 km/s and its lump at about 270,000 km/s. You switch the transmitter on. A receiver stands behind 3 m of this gas. After how many billionths of a second, at the earliest, can it notice anything?", 10, "billionths of a second", "Which speed belongs to the very first news? Not that of the crests, and not that of the lump. Light in empty space goes 0.3 m in a billionth of a second.", "3 ÷ 0.3 = 10 billionths of a second. A crest of a steady wave crosses the gas in 9, but when you switch on there is no steady wave yet. The main part of the signal follows after about 11."),
  ask("The ripples of an X-ray in glass can go faster than light in empty space. Does this break relativity?", 0, [["No, the lump that carries the signal is slower", "Right. A steady ripple carries no news. Only a change does."], ["Yes, but only a little", "Relativity has no room for a little."], ["No, because glass is not empty", "Signals in glass still obey the limit. It is the ripples that carry no signal."]]),
  read("A particle is a lump",
    "In quantum mechanics a particle is described by a wave. Its frequency gives the energy, E = ħ ω, and its wave number gives the momentum, p = ħ k. The number ħ (h-bar) is Planck's constant divided by 2π.",
    "You have met these two as E = h f and p = h/λ. They say the same. For ω is 2π times f, and k is 2π divided by λ, and the 2π cancels against the one in ħ.",
    "Where the wave is large, you are likely to find the particle. So a particle that is roughly here is a lump of waves, like the one in the sketch.",
    LUMP,
    "And a lump needs a spread of wave numbers, as a short signal needs a spread of frequencies. So its momentum is not one exact number."),
  ask("Suppose the wave of a particle is one perfectly steady wave, with a single wave number k. Where is the particle?", 2, [["At one of the crests", "Every crest is as high as the next, and they run along. Nothing marks out one of them."], ["At the place where the wave begins", "A perfectly steady wave has no beginning. To give it one, you would have to mix in other wave numbers."], ["It could be anywhere", "Right. The wave is as strong in one place as in any other. The momentum is exact, and the price is that you know nothing about the place. The narrower you make the lump, the wider the spread of momentum."]]),
  work("Are the ripples too fast?", ["How fast does such a wave go? Relativity ties energy to momentum: E² = p² c² + m² c⁴, with m the mass at rest. For a particle that moves at the speed v we also have E = M c² and p = M v. Here M is the mass of the moving particle. It is larger than m, for it is m divided by √(1 − v²/c²). Begin with the ripples."], [
    ["Speed of the ripples = ω/k", "As for every wave."],
    ["ω = E/ħ and k = p/ħ", "The two lines of the last step, turned around."],
    ["ω/k = E/p", "Divide one by the other, and ħ cancels."],
    ["E/p = M c²/(M v) = c²/v", "The mass M cancels. A c² is left above the line and a v below it.", "Now put in E = M c² and p = M v. What is left?"],
    ["At v = ½ c: c²/v = 2 c", "c²/v is c times c/v. The particle is slower than light, so c/v is more than 1, and c²/v is more than c. That is always faster than light!"],
    ["9 × 10¹⁶/1.4 = 6 × 10¹⁶ m/s", "That is for someone walking at 1.4 m/s. The slower you walk, the faster your ripples. c² is 3 × 10⁸ squared, or 9 × 10¹⁶."],
  ], "If the lump did that too, the theory would be dead."),
  read("What has to come out",
    "The particle is where the lump is. So the lump must go at v, neither faster nor slower. If it did not, the particle and its wave would part.",
    "And there is nothing left that we could adjust. Relativity gives the rule for E and p. Waves give the rule that a lump goes at dω/dk. Put the two together, and either v comes out, or a particle is not a lump of waves."),
  work("The slope saves it", ["We need the slope dω/dk. We get it from the same rule, E² = p² c² + m² c⁴. Let p grow by a small bit dp, and see by how much E grows. The rule is that of Pythagoras, so the sketch has E as the long side of a triangle.", ENERGY_SIDE], [
    ["dω/dk = dE/dp", "The ħ in E = ħ ω and p = ħ k is the same above and below, and drops out."],
    ["p² grows by 2 p dp", "Multiply out: (p + dp)² = p² + 2 p dp + dp². The dp² is so tiny that we may forget it. With p = 1 and dp = 0.01 it is 0.0001, against 0.02.", point("p c", "+c dp")],
    ["The right side grows by 2 p c² dp", "c² is a fixed number that stands with p². And m² c⁴ does not change at all.", point("m c²", "p c", "c dp")],
    ["The left side grows by 2 E dE", "In the same way: E² grows by 2 E times the bit dE.", "And E², when E grows by dE?", point("E", "+dE")],
    ["2 E dE = 2 p c² dp", "The two sides were equal before and they are equal after. So both have grown by the same."],
    ["dE/dp = p c²/E", "Divide by 2 E and by dp. Try it with c = 1, m = 3 and p = 4. Then E is 5. For p = 4.01 you get E = 5.008. So the slope is 0.8, and that is 4/5. You see it in the sketch too: the small triangle at the corner has the shape of the large one, so dE is to c dp as p c is to E.", point("dE", "c dp", "p c", "E")],
    ["p c²/E = M v c²/(M c²) = v", "Now put in p = M v and E = M c². M and c² cancel, and out comes v."],
  ], "The lump moves exactly as the particle should!"),
  read("The slow particle, and a riddle",
    "For slow particles, use E = p²/(2m), the energy of motion. The slope of p² is 2 p, so the slope of E is 2 p/(2m), and that is p/m, the ordinary speed once more.",
    "The ripples now come out at p/(2m), only half of it. How can that be, when a moment ago they beat light? We left out the energy m c² of the mass at rest. That shifts every frequency by the same amount and so changes the speed of the ripples, but not the slope.",
    "Think of a hill. Raise the whole land by a kilometer, and the hill is as steep as before. But the straight line from sea level up to the top is much steeper now. In the sketch the two orange lines are equally steep, and the dotted ones are not.",
    RAISED,
    "Which of the two ripple speeds is right, then? It does not matter. The ripples of one particle cannot be watched. The lump can."),
  graph("Two speeds in one curve", "The scale is chosen so that light has speed 1. The curve is the rule that ties energy to momentum. Change the mass and the momentum.", "ripplespeed", "The line from zero is always steeper than 1, so the ripples outrun light. The slope of the curve itself is always less than 1. The two multiply to exactly 1. Only with no mass, as for light, do they agree: everything goes at the speed of light."),
  number("The ripples of a particle's wave run at 1.25 times the speed of light. How fast does the particle itself go, as a share of the speed of light?", 0.8, "of light speed", "Ripple speed × particle speed = c².", "1 ÷ 1.25 = 0.8. The particle goes at 80 percent of the speed of light."),
  read("Waves in the whole of space",
    "A wave in a room does not run along a line. In three dimensions k becomes an arrow. It points the way the wave goes, and has a part along each direction: kx, ky and kz. By Pythagoras, k² = kx² + ky² + kz².",
    "What does such a part mean? The sketch shows the crests from above. Walk straight along with the wave, and its angle turns by k radians in each meter. Walk at a slant, and the crests lie farther apart on your way. You see it at the two edges, along x and along y. So the angle turns by less. Walk along a crest, and it does not turn at all. That is just how the part of an arrow behaves: full along the arrow, less at a slant, nothing across it.",
    { kind: "slant", angle: 35, labels: { way: "k", wavelength: "", acrossX: "along x", acrossY: "along y" }, show: ["crests", "way", "wavelength", "acrossX", "acrossY"] },
    "So kx is how many radians the wave turns when you go one meter along x, and in the same way ky and kz for the other two directions."),
  work("The bend of a steady wave", ["Soon we shall need the bend of a steady wave: the slope of its slope. Take cos k x, at one moment of time. The sketch shows two such waves. The lower one has twice the k of the upper one.", TWO_BENDS], [
    ["Take cos k x: its slope is −k sin k x", "You know this from things that swing: the velocity of cos ω t is −ω sin ω t. Here it is the same with x in place of t. The angle grows k times as fast as x, and so a factor k comes out in front."],
    ["The slope of that is −k² cos k x", "Once more. The slope of a sine is a cosine, and there comes a second factor k.", "And the slope of that?"],
    ["Bend = −k² × the wave", "We are back at the wave we started with, times −k². So where the wave is high it is bent down, and short waves, with their large k, are bent much more strongly. In the sketch the lower wave has twice the k. So at its crest it is bent 2 × 2 = 4 times as strongly.", point("long", "short", "+bend")],
    ["Acceleration in time = −ω² × the wave", "The same steps with ω in place of k."],
  ], "For a steady wave, taking the slope twice is only a multiplication. That makes the next step short."),
  read("One bend for each direction",
    "The wave equation of the last lesson gets one bend for each direction. For the extra pressure P of a sound (it obeys the same equation as the shift s, for it is a fixed number times the slope of s) it reads",
    "∂²P/∂x² + ∂²P/∂y² + ∂²P/∂z² = (1/c²) × ∂²P/∂t²",
    "In words: add up how strongly P bends in all three directions, and you know how strongly it speeds up in time. Why add? In a room the air can crowd in on a place from left and right, from front and back, and from above and below, as the arrows in the sketch do. The bend of P along x says how fast the crowding along x speeds up, and so on for y and z. The density at the place counts all three together.",
    CROWDING_IN,
    "Now put in a steady wave. Each bend gives a factor −k² for its own direction: −kx², −ky² and −kz². In the same way the time gives −ω². P itself stands in every piece and cancels. The minus signs cancel too, and the equation then says k² = ω²/c². It is the rule ω = c k in another dress."),
  work("Work one through", ["A sound crosses a room at a slant, with kx = 1, ky = 2 and kz = 2 radians per meter. Which note is it?"], [
    ["k² = 1 + 4 + 4 = 9", "Pythagoras: square the three parts and add."],
    ["k = 3 radians per meter", "The root of 9."],
    ["ω = 340 × 3 = 1,020 radians per second", "The rule ω = c k, with 340 m/s for sound."],
    ["1,020/6.28 = 162 vibrations a second", "One vibration is 2π radians. It is a low note, such as a man may sing."],
  ]),
  number("A sound wave crosses a room at a slant. Its parts are kx = 2, ky = 3 and kz = 6 radians per meter. Sound goes at 340 m/s. How large is its ω, in radians per second?", 2380, "rad/s", "First find k by Pythagoras: k² = 2² + 3² + 6². Then ω = c k.", "4 + 9 + 36 = 49, so k = 7. Then ω = 340 × 7 = 2,380 radians a second. Divide by 2π and you have a note of 379 Hz."),
  read("The same for a particle",
    "For sound, the wave equation gave us the rule ω = c k. Turn this around for a particle. We know its rule, E² = p² c² + m² c⁴. (Here c is the speed of light again.) Which equation has this rule?",
    "We can read it off with the dictionary we just made. Wherever the rule has −k², the equation has the three bends. Wherever the rule has −ω², the equation has the acceleration in time."),
  work("From the rule to the equation", ["We start with E² = p² c² + m² c⁴ and bring it into a form with −k² and −ω² in it."], [
    ["ħ² ω² = ħ² k² c² + m² c⁴", "Write ħ ω for E and ħ k for p."],
    ["ω²/c² = k² + m² c²/ħ²", "Divide everything by ħ² c². In the last piece c⁴ becomes c²."],
    ["ω²/c² − k² = m² c²/ħ²", "Bring k² to the left. For light and sound there would be a 0 on the right. For a particle there is a fixed number."],
    ["−k² = −ω²/c² + m² c²/ħ²", "Take ω²/c² away from both sides. Now −k² stands alone on the left, as the bends do in the wave equation.", "Can you bring it into a form with −k² alone on the left?"],
    ["−k² → the three bends of φ", "Call the particle's wave φ (phi). For a steady wave the bends together are −k² times φ."],
    ["−ω²/c² → (1/c²) × ∂²φ/∂t²", "And the acceleration in time is −ω² times φ."],
    ["m² c²/ħ² → (m² c²/ħ²) × φ", "This is only a number, so it stays a number, times φ."],
  ]),
  read("The equation of a particle's wave",
    "So the particle's wave φ should obey the same equation with one more term:",
    "∂²φ/∂x² + ∂²φ/∂y² + ∂²φ/∂z² = (1/c²) × ∂²φ/∂t² + (m² c²/ħ²) × φ",
    "Put a steady wave into it and you get the particle's rule back. With m = 0 it is the plain wave equation.",
    "This was among the first equations written down for quantum waves. It works for particles without spin. Electrons need other equations: Schrödinger's when they are slow, and Dirac's when they are fast."),
  read("Beats without two notes",
    "Hang up two equal pendulums and join them with a weak spring. Push one of them. Slowly it hands its swinging over to the other, until it stands still. Then it all comes back. This looks like beats, but we have only one push and no two notes. Or have we?",
    "There are two motions that keep going unchanged. Both swing side by side, always the same way: then the spring is never stretched, and they swing as if it were not there. Or they swing against each other: then the spring helps to pull them back and they are a bit faster. The sketch shows both.",
    STEADY,
    "However you start the pendulums, what they do is some mixture of these two. So there are two notes after all."),
  work("Push only one", ["Let x and y say how far the two pendulums are from rest. (In the sketch x is blue and y is gold.) The motion side by side has the rhythm ω₁, and the one against each other has the rhythm ω₂, which is a bit faster. Now pull the first pendulum out to 1, leave the second at 0, and let go.", ADDED], [
    ["Side by side, half as wide: ½ and ½", "Both are out by the same, on the same side.", point("together")],
    ["Against each other, half as wide: ½ and −½", "Both are out by the same, on opposite sides.", point("+against")],
    ["Add them: x = 1, y = 0", "½ + ½ is 1, and ½ − ½ is 0. That is our start! So when you push just one, you start both motions at once, in equal shares.", "Add the two. What are x and y?", point("together", "against", "+start")],
    ["x = ½ cos ω₁t + ½ cos ω₂t, y = ½ cos ω₁t − ½ cos ω₂t", "Each motion goes on in its own rhythm, as if the other were not there. So each pendulum feels the sum of two notes, and it beats."],
    ["Half a turn ahead: cos ω₂t = −cos ω₁t", "At the start both cosines are 1. Then the second rhythm ω₂ slowly gains on the first. When it is half a turn ahead, one cosine is just the opposite of the other. In the lower row of the sketch the second motion has turned around.", point("+later")],
    ["x = 0 and y = cos ω₁t", "So in x the two halves cancel, and in y they add. Now x is nothing and y has it all.", point("later", "+handed")],
    ["1.0 and 1.1 swings a second: after 5 seconds", "The second rhythm gains 0.1 swing in each second. For half a swing it needs 5 seconds, and after 10 seconds the first pendulum has it all back."],
  ], "So the hand-over is nothing but beats, between two motions that never change."),
  read("Atoms do it too",
    "Quantum mechanics does the same. If a particle can be in either of two equal places with a weak way across, it goes over and back. Again there are two states that keep going unchanged. Their energies differ a little. By E = ħ ω their rhythms differ a little too, and they beat. So the particle goes over and back at a rate given by the difference between two energies.",
    "That is how the nitrogen atom in ammonia flips through the molecule. And one kind of neutrino turns into another as it flies through the Earth, because it is a mixture of waves that slowly get out of step."),
  graph("Hand it over", "The first pendulum starts at 1 and the second at rest. Change the strength of the link. Then start the second one at 1 or at −1.", "coupled", "A weaker link makes the two frequencies more alike, so the trade takes longer, just as notes closer in tune beat more slowly. Start in one of the two steady motions and there is no beating at all, since only one note is present. Motions like these are called modes. The next lesson is about them."),
], ["Two close notes swell and fade. The number of beats a second is the difference of the frequencies.", "With sizes A and B the sum goes between A + B and A − B. On average the energies just add.", "A wave that changes contains a band of frequencies. The faster the message, the wider the band.", "Ripples move at ω/k, a lump at dω/dk. Signals go with the lump, never faster than light.", "For a particle the ripples go at c²/v and the lump at v, the speed of the particle.", "In space, the wave equation adds the bends in all three directions.", "Two linked pendulums beat, because their motion is a mixture of two steady ones."]);
