import type { Part, Sketch } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

/** Layers of air, seen from the side as upright lines. `shift` says how far the layer that belongs at x has been moved to the right. */
const air = (places: number[], [low, high]: [number, number], shift: (x: number) => number, name: string): Part[] =>
  places.map((x) => ({ line: [[x + shift(x), low], [x + shift(x), high]], tone: "blue", name }));
const upTo = (count: number) => Array.from({ length: count }, (_, i) => i);

/** The cone has taken a step of 2. All air that the squeeze has passed has taken it too, and the air ahead has not moved yet. */
const PASSING: Sketch = {
  kind: "free", shows: "A loudspeaker and layers of air in front of it",
  alt: "The same loudspeaker and the layers of air in front of it at three moments, one below the other. The cone has jumped forward. First the layers right in front of it are close together. A moment later the crowded place is in the middle, and then far to the right. Behind it the layers have their old distance again, each one a small step farther to the right. One orange layer in the middle is at its old place first, then inside the squeeze, and then a step to the right of its old place.",
  rough: "The step of the cone and of the air is drawn much too large.",
  parts: [
    { line: [[10, -1.4], [10, -9.2]], dash: true, tone: "quiet", name: "old" },
    ...[3, 10, 17].flatMap((front, row): Part[] => {
      const y = -4 * row, shift = (x: number) => 2 / (1 + Math.exp((x - front) / 0.8));
      return [
        { line: [[-0.4, y - 0.6], [1.9, y - 1.3], [1.9, y + 1.3], [-0.4, y + 0.6]], closed: true, fill: true, name: "speaker" },
        ...air(upTo(21).slice(1).filter((x) => x !== 10), [y - 1.2, y + 1.2], shift, "air"),
        { line: [[10 + shift(10), y - 1.2], [10 + shift(10), y + 1.2]], tone: "orange", weight: "thick", name: "layer" },
        { arrow: [[front + 1, y + 1.95], [front + 4, y + 1.95]], tone: "purple", weight: "thin", name: "squeeze" },
        { text: ["first", "then", "later"][row], at: [0.75, y + 2.08], name: "moment" },
      ];
    }),
    { text: "squeeze", at: [9.5, 2], tone: "purple", name: "squeeze" },
  ],
};
/** Both waves are 10 long and run to the right. */
const SHAKING: Sketch = {
  kind: "free", shows: "A sound and a wave on a rope",
  alt: "Above, layers of air, crowded in some places and thin in others. The wave runs to the right, and an orange arrow with two heads shows that the air shakes to the left and to the right, along the same line. Below, a wave on a rope, which also runs to the right. There the orange arrow points up and down, across the way of the wave.",
  parts: [
    ...air(upTo(41).map((i) => i / 2), [0, 2.4], (x) => -0.75 * Math.sin(((x - 5) * Math.PI) / 5), "sound"),
    { arrow: [[8.4, -0.75], [11.6, -0.75]], both: true, tone: "orange", weight: "thick", name: "shaking", label: "the air shakes along", side: "below" },
    { arrow: [[7, 3.2], [13, 3.2]], tone: "purple", name: "way", label: "both waves run this way", side: "above" },
    { curve: "1.3 sin(0.6283 x) - 4.8", from: 0, to: 20, tone: "blue", weight: "thick", name: "rope" },
    { arrow: [[12.5, -3.1], [12.5, -6.5]], both: true, tone: "orange", weight: "thick", name: "shaking" }, { text: "the rope shakes across", at: [12.5, -7.2], tone: "orange", name: "shaking" },
  ],
};
/** One unit is 2 m. The middle is cut out. */
const ON_THE_WAY: Sketch = {
  kind: "free", shows: "Squeezes on their way from a loudspeaker",
  alt: "A loudspeaker on the left, and the squeezes that it has sent, one behind the other at equal distances. The first one is 340 meters away. In the middle a piece is left out.",
  rough: "The 340 m are cut short: only the first few and the last few of the 170 squeezes are drawn.",
  parts: [
    { line: [[-1, -0.35], [0, -0.8], [0, 0.8], [-1, 0.35]], closed: true, fill: true, name: "speaker" },
    ...[1, 2, 3, 6, 7, 8].flatMap((x) => air([-0.12, 0, 0.12], [-0.8, 0.8], () => x, x === 8 ? "squeezes, first" : "squeezes")),
    { text: "…", at: [4.5, 0], name: "squeezes" },
    { arrow: [[8.3, 0], [9.3, 0]], tone: "purple", weight: "thin", name: "first" }, { text: "the first", at: [8.5, 1.55], tone: "purple", name: "first" },
    { span: [[0, -1.4], [8, -1.4]], label: "340 m", tone: "ink", side: "below", name: "way" },
    { span: [[6, 1.2], [7, 1.2]], label: "2 m", tone: "orange", side: "above", name: "wave" },
  ],
};
const LADDER: Sketch = {
  kind: "free", shows: "A ladder for sounds",
  alt: "A ladder with seven rungs at equal distances. The lowest rung stands for the faintest sound, 0.00002 Pa. Each rung stands for 10 times the pressure of the one below it, and the top one for 20 Pa. The pressures are on the left. On the right are the decibels, which go up by the same amount from rung to rung.",
  parts: [
    { text: "pressure", at: [-3.2, 7.1], name: "heads" }, { text: "decibels", at: [2.9, 7.1], tone: "blue", name: "heads" },
    { line: [[-1.3, -0.4], [-1.3, 6.4]], tone: "quiet" }, { line: [[1.3, -0.4], [1.3, 6.4]], tone: "quiet" },
    ...upTo(7).map((i): Part => ({ line: [[-1.3, i], [1.3, i]], tone: i in { 0: 1, 1: 1, 2: 1, 6: 1 } ? "blue" : "quiet", weight: "thick", name: `rung${i}` })),
    ...([[0, "0.00002 Pa", "0"], [1, "0.0002 Pa", "20"], [2, "0.002 Pa", "40"], [6, "20 Pa", "120"]] as const).flatMap(([i, pressure, level]): Part[] => [
      { text: pressure, at: [-3.2, i], name: `sound${i}` }, { text: level, at: [2.9, i], tone: "blue", name: `sound${i}` },
    ]),
    { arrow: [[-0.4, 0.12], [-0.4, 0.9]], tone: "orange", weight: "thin", name: "step1" }, { text: "× 10", at: [0.35, 0.5], tone: "orange", name: "step1" },
    { arrow: [[-0.4, 1.12], [-0.4, 1.9]], tone: "orange", weight: "thin", name: "step2" }, { text: "× 10", at: [0.35, 1.5], tone: "orange", name: "step2" },
  ],
};
const PEOPLE: Sketch = {
  kind: "free", shows: "Two rows of people",
  alt: "Two rows of six people, each with a mark on the floor at the old place. In the upper row all have taken the same step to the right, and they stand as far apart as before. In the lower row only the three on the left have taken it. There the third and the fourth now stand close together.",
  parts: [[0.5, 0.5, 0.5, 0.5, 0.5, 0.5], [0.5, 0.5, 0.5, 0, 0, 0]].flatMap((shifts, row): Part[] => {
    const y = -3.5 * row;
    return [
      { ground: [[7.6, y], [-0.7, y]] }, { text: row ? "only the left half takes a step" : "everybody takes a step", at: [3.4, y + 2.2], name: "row" },
      ...shifts.flatMap((s, i): Part[] => [
        { thing: "person", at: [1.3 * i + s, y], name: `person${i}` }, { line: [[1.3 * i, y - 0.05], [1.3 * i, y - 0.55]], weight: "thin", name: "place" },
        ...(s ? [{ arrow: [[1.3 * i, y - 0.42], [1.3 * i + s, y - 0.42]], tone: "orange", weight: "thin", name: "s", ...(i === 0 && !row && { label: "s", side: "below" }) } as Part] : []),
      ]),
    ];
  }),
};
/** In millimeters, with the two shifts drawn 100 times too large. */
const SLICE: Sketch = {
  kind: "free", shows: "A slice of air before and after its faces have moved",
  alt: "Above, the slice at rest, 10 mm thick. Below, the same slice after its left face has moved 0.02 mm to the right and its right face 0.03 mm.",
  rough: "The two shifts are drawn 100 times too large.",
  parts: [
    { line: [[0, 3.2], [10, 3.2], [10, 5.8], [0, 5.8]], closed: true, fill: true, tone: "blue", name: "rest", label: "at rest" },
    { span: [[0, 6.3], [10, 6.3]], label: "10 mm", tone: "ink", side: "above", name: "rest" },
    { line: [[0, 3.2], [0, -1]], dash: true, tone: "quiet", name: "old" }, { line: [[10, 3.2], [10, -1]], dash: true, tone: "quiet", name: "old" },
    { line: [[2, -0.6], [13, -0.6], [13, 2], [2, 2]], closed: true, fill: true, tone: "gold", name: "now", label: "now" },
    { line: [[2, -0.6], [2, 2]], tone: "gold", weight: "thick", name: "left" }, { line: [[13, -0.6], [13, 2]], tone: "gold", weight: "thick", name: "right" },
    { arrow: [[0, 0.7], [2, 0.7]], tone: "orange", name: "left" }, { text: "0.02 mm", at: [-2.8, 0.7], tone: "orange", name: "left" },
    { arrow: [[10, 0.7], [13, 0.7]], tone: "orange", name: "right" }, { text: "0.03 mm", at: [15.9, 0.7], tone: "orange", name: "right" },
    { span: [[2, -1.1], [13, -1.1]], label: "10.01 mm", tone: "ink", side: "below", name: "thickness" },
  ],
};
/** The same slice with letters. The right face goes as far as the left one and a bit more. */
const ANY_SLICE: Sketch = {
  kind: "free", shows: "A slice of air of the thickness Δx, before and after its faces have moved",
  alt: "Above, the slice at rest, Δx thick. Below, the same slice now. Its left face has moved to the right by s. Its right face has moved by s and a bit more, the slope times Δx. By this bit the slice has become thicker.",
  rough: "The shifts are drawn much too large.",
  parts: [
    { line: [[0, 3.6], [10, 3.6], [10, 6.2], [0, 6.2]], closed: true, fill: true, tone: "blue", name: "rest", label: "at rest" },
    { span: [[0, 6.7], [10, 6.7]], label: "Δx", tone: "ink", side: "above", name: "rest" },
    { line: [[0, 3.6], [0, -1]], dash: true, tone: "quiet", name: "old" }, { line: [[10, 3.6], [10, -1]], dash: true, tone: "quiet", name: "old" },
    { line: [[3.4, -0.6], [16, -0.6], [16, 2], [3.4, 2]], closed: true, fill: true, tone: "gold", name: "now" }, { text: "now", at: [6.7, 0.7], tone: "gold", name: "now" },
    { arrow: [[0, 0.4], [3.4, 0.4]], tone: "orange", weight: "thick", name: "left" }, { text: "s", at: [1.5, 1.25], tone: "orange", name: "left" },
    { arrow: [[10, 0.4], [13.4, 0.4]], tone: "orange", weight: "thick", name: "right" }, { text: "s", at: [11.5, 1.25], tone: "orange", name: "right" },
    { arrow: [[13.4, 0.4], [16, 0.4]], tone: "pink", weight: "thick", name: "extra" }, { text: "∂s/∂x × Δx", at: [14, 2.9], tone: "pink", name: "extra" },
  ],
};
/** The shift is 0.02 mm at x = 0 and 0.03 mm at x = 10 mm, as in the slice before it. */
const PHOTOGRAPH: Sketch = {
  kind: "curves", x: [0, 70], y: [0, 0.05], names: ["x", "s"], curves: [{ of: "0.04 sin(0.5236 + 0.03245 x)", tone: "blue" }], slope: { at: 0, run: 10, labels: ["10 mm", "0.01 mm"] },
  rough: "The heights are stretched very much.",
};
const SPRINGY: Sketch = {
  kind: "curves", x: [0, 2], y: [0, 2.4], names: ["density", "pressure"], curves: [{ of: "x^1.4", tone: "blue" }], slope: { at: 1, run: 0.4, labels: ["extra\ndensity", "extra\npressure"] }, marks: [{ x: 1, drop: ["normal", "normal"], name: "normal" }],
  rough: "The triangle is drawn much too large.",
};
/** The two pushes are as long as the pressure is high above the two faces. */
const PUSHES: Sketch = {
  kind: "free", shows: "A slice of air in a pipe, and the pressure along the pipe",
  alt: "Above, the pressure along the pipe, a line that falls to the right. Below, a slice of air in the pipe, Δx thick. Across the slice the pressure changes by the slope times Δx. It is higher at its left face, so the push on that face, to the right, is longer than the push on its right face, to the left.",
  points: { L: [3.6, 0], R: [6.4, 0] },
  parts: [
    { arrow: [[-0.4, 3], [10.6, 3]], weight: "thin", tone: "quiet", label: "x", side: "right" }, { line: [[0, 6.6], [10, 4.1]], tone: "purple", weight: "thick", name: "pressure" }, { text: "pressure", at: [2.7, 7], tone: "purple", name: "pressure" },
    { line: [[3.6, 5.7], [3.6, 1.2]], dash: true, tone: "quiet", name: "pressure" }, { line: [[6.4, 5], [6.4, 1.2]], dash: true, tone: "quiet", name: "pressure" },
    { line: [[3.6, 5.7], [6.4, 5.7]], dash: true, tone: "quiet", name: "drop" }, { line: [[6.4, 5.7], [6.4, 5]], tone: "pink", weight: "thick", label: "slope × Δx", side: "right", name: "drop" },
    { line: [[0, 1.2], [10, 1.2]] }, { line: [[0, -1.2], [10, -1.2]] },
    { line: [[3.6, -1.2], [6.4, -1.2], [6.4, 1.2], [3.6, 1.2]], closed: true, fill: true, tone: "blue", name: "slice" },
    { arrow: [[0.9, 0], [3.6, 0]], tone: "orange", weight: "thick", name: "left" }, { arrow: [[8.4, 0], [6.4, 0]], tone: "gold", weight: "thick", name: "right" },
    { arrow: [[4.65, 0], [5.35, 0]], tone: "green", weight: "thick", name: "force" }, { text: "force", at: [5, 0.65], tone: "green", name: "force" },
    { span: [[3.6, -1.6], [6.4, -1.6]], label: "Δx", tone: "ink", side: "below", name: "slice" },
  ],
};
/** A slice whose neighbors have moved in on it from both sides. */
const CROWDED: Sketch = {
  kind: "free", shows: "A slice of air, at rest and squeezed from both sides",
  alt: "Above, the slice at rest, 1 cm thick. Below, the same slice now. Its left face has moved to the right and its right face to the left, each by 0.0000005 m.",
  rough: "The two shifts are drawn very much too large.",
  parts: [
    { line: [[0, 3.2], [10, 3.2], [10, 5.8], [0, 5.8]], closed: true, fill: true, tone: "blue", name: "rest", label: "at rest" }, { span: [[0, 6.3], [10, 6.3]], label: "1 cm", tone: "ink", side: "above", name: "rest" },
    { line: [[0, 3.2], [0, -1]], dash: true, tone: "quiet", name: "old" }, { line: [[10, 3.2], [10, -1]], dash: true, tone: "quiet", name: "old" },
    { line: [[2.2, -0.6], [7.8, -0.6], [7.8, 2], [2.2, 2]], closed: true, fill: true, tone: "gold", name: "now", label: "now" },
    { line: [[2.2, -0.6], [2.2, 2]], tone: "gold", weight: "thick", name: "left" }, { line: [[7.8, -0.6], [7.8, 2]], tone: "gold", weight: "thick", name: "right" },
    { arrow: [[0, 0.7], [2.2, 0.7]], tone: "orange", name: "left" }, { text: "0.0000005 m", at: [-5.4, 0.7], tone: "orange", name: "left" },
    { arrow: [[10, 0.7], [7.8, 0.7]], tone: "orange", name: "right" }, { text: "0.0000005 m", at: [15.4, 0.7], tone: "orange", name: "right" },
  ],
};
/** In meters and pascals, with a peak at 0.55 m. */
const FOUR_PIECES: Sketch = {
  alt: "The extra pressure along x, a wave that runs to the right. From one peak to the next it is 0.8 m, and from a peak down to normal pressure 0.2 m. On the front side of a peak an orange arrow points forward, to the right. On the back side of the same peak one points backward, to the left.",
  kind: "curves", x: [0, 1.5], y: [-17, 21], names: ["", "extra pressure"], curves: [{ of: "13.9 cos(7.854 (x - 0.55))", tone: "blue", name: "wave" }],
  also: [
    { arrow: [[0.387, 4], [0.25, 4]], tone: "orange", weight: "thick", name: "backward" }, { text: "backward", at: [0.21, 9.5], tone: "orange", name: "backward" },
    { arrow: [[0.713, 4], [0.85, 4]], tone: "orange", weight: "thick", name: "forward" }, { text: "forward", at: [0.89, 9.5], tone: "orange", name: "forward" },
    { arrow: [[0.64, -13], [0.84, -13]], tone: "purple", weight: "thin", name: "way" }, { text: "the wave", at: [0.45, -13], tone: "purple", name: "way" }, { text: "x", at: [1.47, -3] },
    { span: [[0.55, 16.5], [1.35, 16.5]], label: "0.8 m", tone: "ink", side: "above", name: "whole" }, { span: [[0.55, -2], [0.75, -2]], label: "0.2 m", tone: "ink", side: "below", name: "piece" },
  ],
};
const bend = (shifts: [number, number, number], slopes: [string, string]): Sketch & { kind: "free" } => ({
  kind: "free", shows: shifts[1] ? "A bump: the shifts 0, 1 and 0. The curve goes up and then down, and the middle is pushed down" : "A hollow: the shifts 1, 0 and 1. The curve goes down and then up, and the middle is pushed up",
  parts: [
    { line: shifts[1] ? [[-0.3, 0], [2.3, 0]] : [[0.5, 0], [1.5, 0]], tone: "quiet", weight: "thin" }, { line: [[0, shifts[0]], [1, shifts[1]], [2, shifts[2]]], tone: "blue", weight: "thick", name: "curve" },
    ...shifts.map((s, i): Part => ({ dot: [i, s], size: 1.4, label: String(s), side: s ? "above" : "below" })),
    { text: slopes[0], at: shifts[1] ? [-0.06, 0.72] : [-0.4, 0.4], tone: "blue" }, { text: slopes[1], at: shifts[1] ? [2.06, 0.72] : [2.4, 0.4], tone: "blue" },
    { arrow: shifts[1] ? [[1, 0.88], [1, 0.3]] : [[1, 0.12], [1, 0.7]], tone: "orange", weight: "thick", name: "push" },
  ],
});
/** Bump and hollows, at the start and later. Ink has sunk to a third, and the sound has turned over. */
const row = (later: string, down: number): Sketch & { kind: "curves" } => ({
  kind: "curves", x: [-4.7, 4.7], y: [-1.3, 1.35], names: ["", ""], curves: [{ of: "cos(x)", tone: "blue", dash: true, name: "start" }, { of: later, tone: "orange", name: "later" }],
  also: [{ arrow: [[0, 1], [0, down]], tone: "purple", weight: "thick", name: "way" }],
});
const INK_AND_SOUND: Sketch = {
  kind: "pair", names: ["Ink", "Sound"], left: row("0.35 cos(x)", 0.35), right: row("-cos(x)", -1),
  alt: "Twice a bump with a hollow on each side, dotted at the start and solid a little later. On the left, in ink, the bump is lower and the hollows are less deep. On the right, in a sound, the curve has turned over: where the bump was there is now a hollow.",
};
const SLIDES: Sketch = {
  kind: "curves", x: [-1, 5.2], y: [0, 1.5], names: ["x", "s"], ticks: { x: [[0, "0"], [3, "c"]] },
  curves: [{ of: "exp(-x^2 / 0.2) + 0.45 exp(-(x - 0.9)^2 / 0.12)", tone: "blue", dash: true, to: 1.9, name: "start" }, { of: "exp(-(x - 3)^2 / 0.2) + 0.45 exp(-(x - 3.9)^2 / 0.12)", tone: "orange", from: 1.7, to: 4.9, name: "later" }],
  also: [{ arrow: [[0, 1.12], [3, 1.12]], tone: "purple", label: "c", side: "above", name: "slide" }, { text: "start", at: [-0.72, 0.9], tone: "blue", name: "start" }, { text: "1 second\nlater", at: [4.45, 0.95], tone: "orange", name: "later" }],
  alt: "A hump with a small shoulder on its right. Dotted: at the start, with its top at 0. Solid: the same shape one second later, with its top at c.",
};
/** The place is x = 2.2. In the wait of dt the shape slides by 0.7. */
const WAITING: Sketch = {
  kind: "curves", x: [0, 7], y: [0, 2.9], names: ["x", "s"], ticks: { x: [[2.2, "our place"]] },
  curves: [{ of: "2.3 exp(-(x - 3.2)^2 / 2.2)", tone: "blue", name: "now" }, { of: "2.3 exp(-(x - 3.9)^2 / 2.2)", tone: "blue", dash: true, name: "later" }],
  marks: [{ x: 2.2, name: "place" }],
  also: [
    { line: [[2.2, 0], [2.2, 1.46]], tone: "quiet", dash: true, name: "place" },
    { arrow: [[2.2, 1.46], [2.9, 1.46]], tone: "purple", name: "slide" }, { text: "c dt", at: [3.36, 1.46], tone: "purple", name: "slide" }, { arrow: [[2.2, 1.46], [2.2, 0.615]], tone: "orange", weight: "thick", name: "drop" },
    { text: "now", at: [1.6, 2], tone: "blue", name: "now" }, { text: "dt later", at: [5.9, 1.75], tone: "blue", name: "later" },
  ],
  alt: "A hump, drawn now and dotted a moment dt later, when it has slid to the right by c dt. At our place, on its left side, the curve rises to the right, so the height there has become smaller.",
};
/** A squeeze at 5 and a thin place at 15 in the upper row, and a single squeeze below. */
const TWO_WAYS: Sketch = {
  kind: "free", shows: "Air in a wave to the right and in a wave to the left",
  alt: "Above, a wave that runs to the right. Its squeezed air moves to the right, along with the wave, and its thinned air moves to the left. Below, a wave that runs to the left. There the squeezed air moves to the left.",
  parts: [
    ...air(upTo(21), [0, 2], (x) => -1.7 * Math.sin(((x - 5) * Math.PI) / 10), "right"), ...air(upTo(23).map((i) => 0.85 + (i * 21.7) / 22), [-6.4, -4.4], (x) => 1.7 / (1 + Math.exp((x - 10) / 0.85)) - 0.85, "left"),
    { arrow: [[7.5, 3.3], [12.5, 3.3]], tone: "purple", label: "the wave", side: "above", name: "right" }, { arrow: [[12.5, -3.1], [7.5, -3.1]], tone: "purple", label: "the wave", side: "above", name: "left" },
    { arrow: [[3.7, 1], [6.7, 1]], tone: "orange", weight: "thick", name: "air" }, { arrow: [[16.5, 1], [13.5, 1]], tone: "orange", weight: "thick", name: "air" }, { arrow: [[11.5, -5.4], [8.5, -5.4]], tone: "orange", weight: "thick", name: "air" },
    { text: "squeezed", at: [5, -0.8], name: "right" }, { text: "thin", at: [15, -0.8], name: "right" }, { text: "squeezed", at: [10, -7.2], name: "left" },
  ],
};
/** One wave is 20 long and stands for 34 cm. */
const WARMTH: Sketch = {
  kind: "free", shows: "Warm and cool places in a sound",
  alt: "Layers of air with a crowded, warm place on the left and a thin, cool place on the right. They are 17 cm apart. A very short arrow that starts at the warm place shows how far the warmth creeps: 0.1 mm.",
  rough: "The 0.1 mm is drawn much too large.",
  parts: [
    { line: [[2.5, 0], [7.5, 0], [7.5, 3], [2.5, 3]], closed: true, fill: true, weight: "none", tone: "orange", name: "warm" }, { line: [[12.5, 0], [17.5, 0], [17.5, 3], [12.5, 3]], closed: true, fill: true, weight: "none", tone: "blue", name: "cool" },
    ...air(upTo(21), [0, 3], (x) => -1.7 * Math.sin(((x - 5) * Math.PI) / 10), "air"),
    { text: "warm", at: [5, 3.7], tone: "orange", name: "warm" }, { text: "cool", at: [15, 3.7], tone: "blue", name: "cool" },
    { arrow: [[5, -0.9], [6.1, -0.9]], tone: "orange", weight: "thick", name: "creeps" }, { text: "0.1 mm", at: [8.2, -0.9], tone: "orange", name: "creeps" },
    { span: [[5, -2.3], [15, -2.3]], label: "17 cm", tone: "ink", side: "below", name: "way" },
  ],
};

export const LESSON = lesson("sound", "Sound", "What travels when you speak?", "Learn what sound waves are, how to get the wave equation from three simple facts about air, why sound has the speed it has, and why everyone hears the bass on time.", 118, [
  read("Pass it on",
    "Push the air and you squeeze it. The squeezed air pushes the air beside it, which pushes the next, and off it goes. The air itself hardly moves: in ordinary speech, far less than a hair's width. What travels is the squeeze.",
    "Take a loudspeaker. Its cone jumps forward and presses the air in front of it together. Squeezed air pushes harder than normal air, as you know from the tire. So it pushes the next layer forward. By doing that it spreads out again and gets its old room back. Now the next layer is squeezed. It does the same to the one after it, and so on across the room.",
    PASSING,
    "The sketch shows it at three moments, one below the other. Each upright line is a layer of air. Where the lines stand close together, the air is squeezed. Follow the orange layer: it takes one small step to the right and stays there, while the squeeze runs on."),
  read("What all waves share",
    "Something like this happens all over physics. Water has waves, and so do strings, the ground and light. What waves is different each time.",
    "So is the direction of the shaking. In a sound the air moves to and fro along the way the wave is going. On a string, and in light, the shaking is across it. Shake one end of a long rope up and down. The wave runs along the rope, but each bit of the rope only goes up and down. The orange arrows in the sketch show the two ways of shaking.",
    SHAKING,
    "But all waves share habits: they travel at a definite speed, they pass through each other, and where they meet they add up. You can see it on a pond, where the rings from two stones run through each other and go on. That is why it is worth following one kind from beginning to end. We take sound, because we can understand every step of it from Newton's laws."),
  graph("A frozen sound", "Here is a steady note, the pressure along a line, at one instant. The height 0 stands for the normal pressure of the air. Above it the air is squeezed, below it the air is thinned out. Change the time and watch the wave move. Then change the frequency, which is the number of squeezes that pass in a second.", "travel", "Higher notes are shorter waves, but all of them move at the same speed. The length of one full wave, the wavelength, is the speed divided by the frequency. You can hear from about 20 to 20,000 squeezes a second, so from 17 meters down to 17 millimeters. If bass were slower than treble, music from across a field would arrive as a jumble."),
  work("How long is one wave?", ["Why is the wavelength the speed divided by the frequency? Let a loudspeaker send out 170 squeezes a second. Sound covers 340 meters in a second. The sketch shows the squeezes on their way after 1 second.", ON_THE_WAY], [
    ["After 1 second the first squeeze is 340 m away", "It left at the start, and it runs at 340 m/s.", point("first", "way")],
    ["170 squeezes lie on these 340 m", "The speaker has sent 170 of them in this second, and they are all on the way, one behind the other.", point("squeezes", "way")],
    ["340/170 = 2 m from one squeeze to the next", "They share the 340 meters evenly. This is the wavelength: the speed divided by the frequency. It is the rule λ f = c from the lesson on interference, now for sound.", point("squeezes", "+wave")],
    ["Lowest note: 340/20 = 17 m", "Your ear begins at about 20 squeezes a second. So the longest waves you hear are as long as a house with five floors is high."],
    ["Highest note: 340/20,000 = 0.017 m", "That is 17 millimeters. A young ear goes up to about 20,000 a second.", "What does the same rule give for 20,000 squeezes a second?"],
  ], "Now think of a band that plays 340 meters away. If bass ran only a tenth slower than treble, the drum would reach you a tenth of a second after the flute. Nobody has ever heard that. So long waves and short ones must run at the same speed. Later in this lesson we shall see why the law of sound leaves them no choice."),
  ask("In a sound wave, what moves from the speaker to your ear?", 1, [["The air near the speaker", "That air stays by the speaker, moving back and forth a little."], ["A pattern of squeezed and thin air", "Right. Nudge the last person in a queue and the nudge runs to the front, while everybody keeps their place."], ["Tiny sound particles", "Nothing new is added to the air."]]),
  number("You see lightning and hear thunder 6 seconds later. At 340 m/s, how far away was it, in meters?", 2040, "m", "Speed times time.", "340 × 6 = 2,040 m. Light took almost no time at all."),
  read("How faint is a sound?",
    "The air presses on you with about 100,000 pascals. (A pascal is a push of one newton on each square meter.) Talking in a room changes that by about 0.02 pascals, one part in five million.",
    "How small is that? The pressure around you is the weight of the air above you. Raise your head by not quite 2 millimeters, and there is that much less air above it. This already takes 0.02 pascals off. (You don't hear it, because it does not happen many times a second.)",
    "The air moves back and forth by some 15 millionths of a millimeter, the width of a hundred atoms or so. The faintest sound a good ear can catch has a pressure a thousand times smaller still. Then the air moves by less than a tenth of the width of one atom.",
    "How can that be, when the molecules of the air fly about at 500 meters a second all the time? They fly in every direction, and that averages out. What we mean is the average place of the millions of millions of molecules in a small piece of air. The sound shifts this average. (Where the 15 millionths come from we work out later, in a deeper part, when we have the tools.)"),
  read("Counting in powers of ten",
    "The ear also bears sounds with a million times the pressure of the faintest. For such a range we count in powers of ten. Call the pressure of the sound p, and that of the faintest one p₀, which is 0.00002 pascals. Then the level is",
    "level = 20 × log₁₀(p/p₀) decibels",
    "The sign log₁₀ asks: 10 to which power? You know it from the lesson “Numbers that turn”. The logarithm of 100 to the base 10 is 2, because 10² is 100. So first see how many times larger the pressure is than the faintest one. Then ask which power of 10 that is. Then take 20 for each power."),
  work("From a whisper to pain", ["Let us read the formula with numbers, beginning at the faintest sound and going up. (Sound pressure here always means the change, not the 100,000 pascals of the air.) The sketch shows it as a ladder, with the pressure on the left and the level on the right.", LADDER], [
    ["p = 0.00002 Pa: p/p₀ = 1, level 0", "The logarithm of 1 is 0, since 10⁰ is 1. So 0 decibels is not silence. It is the faintest sound you can hear.", point("+sound0", "rung0")],
    ["p = 0.0002 Pa: p/p₀ = 10, level 20", "Ten times the pressure. 10 is 10 to the power 1, and that makes 20 × 1 = 20 decibels. This is a very quiet room.", point("+step1", "+sound1", "rung1")],
    ["p = 0.002 Pa: p/p₀ = 100, level 40", "Ten times more once again. 100 is 10², and 20 × 2 = 40. So each time the pressure is 10 times larger, you add 20 decibels.", "And ten times more once again?", point("+step2", "+sound2", "rung2")],
    ["Ten times the pressure: 10 × 10 = 100 times the energy", "Ten times the pressure pushes ten times as hard on your eardrum, and it also makes the eardrum move ten times as fast. The energy it takes up in a second is force times speed. So the energy that a sound brings goes as the square of the pressure, as with radio waves."],
    ["p = 20 Pa: p/p₀ = 1,000,000, level 120", "A million is 10⁶, and 20 × 6 = 120. At 120 decibels your ears hurt. And even there the pressure changes by only 20 pascals out of 100,000, about 2 parts in 10,000.", point("+sound6", "rung6")],
  ], "Equal steps on this scale are equal factors, not equal amounts. That is also about how your ear judges loudness."),
  number("The sound of someone talking has 1,000 times the pressure of the faintest sound you can hear. How many decibels is that?", 60, "decibels", "1,000 is 10 to the power 3. Each factor of 10 in pressure adds 20 decibels.", "20 × 3 = 60 decibels. Its energy is a million times that of the faintest sound."),
  read("A chain with three links",
    "Now let us work out how a sound moves. We need only three facts, and they form a ring.",
    "First: when the air moves, its density changes. Some places get crowded, some get thin. Second: when the density changes, the pressure changes. Third: when the pressure is not the same everywhere, the air is pushed and starts to move. And then we are back at the first. In the sketch, each arrow is one of the three.",
    { kind: "chain", cycle: true, steps: ["the air\nmoves", "crowded\nand thin places", "high and\nlow pressure"], because: ["first", "second", "third"] },
    "Our plan is this. We write each fact as a short line of mathematics. Then we put the three lines together, and out comes one law that says how any sound moves."),
  read("Two choices before we start",
    "To keep it simple, let everything happen along one line, x, as in a long pipe. So x says how far along the pipe we are, and the air can move only to the right or to the left.",
    "We also assume that the wave is long compared with the distance a molecule flies between two hits, which in air is 70 millionths of a millimeter. Why do we need that? Picture a crowded place with a thin place so close beside it that a molecule flies from one into the other without a single hit. Then the two just mix, and nobody pushes anybody. In a long wave every molecule is stopped long before that. So a small piece of air still holds a great many molecules and keeps itself together. Its pressure makes sense, and we can treat it as one lump.",
    "Is that a fair choice? The shortest wave you can hear is 17 millimeters long. That is about 240,000 such flights. So for every sound we hear, it is."),
  read("Link one: moving makes crowds",
    "Mark the bit of air that rests at place x. At some moment the sound has moved it a little way, and we call that shift s. It depends on the place and on the time.",
    "So s is not a place. It says how far this bit of air is from its own place, like a guest who has got up from chair x and stands s to the right of it. If s is below zero, the air has been moved to the left.",
    "If all the air moved by the same amount, nothing would be squeezed. Crowding comes when neighbors move by different amounts. Think of a row of people. If everybody takes one step to the right, the row is as loose as before. But if those on the left take a step to the right and those on the right stay where they are, it gets tight in the middle. The sketch shows both. The marks on the floor are the old places, and the orange arrows are the shifts s.",
    PEOPLE),
  work("From a shift to a squeeze", ["We want a rule that takes us from the shift s to the crowding. Numbers first. Take a thin slice of air, 10 mm thick, with its left face at 0 and its right face at 10 mm. Now let the sound move the two faces, and see what becomes of the slice.", SLICE], [
    ["Left face moves by 0.02 mm, right face by 0.03 mm", "Both go to the right, and the right one goes a bit farther.", point("left", "right")],
    ["New thickness: 10.03 − 0.02 = 10.01 mm", "The right face is now at 10.03 mm, and the left one at 0.02 mm. The slice has grown by 0.01 mm. That is just the difference between the two shifts.", "Is the slice now thicker or thinner than 10 mm?", point("+now", "+thickness")],
    ["It grew by 0.01/10, 1 part in 1,000", "What counts is the share: how much it grew, compared with how thick it was.", point("rest", "thickness")],
    ["Density: 1/1.001 = 0.999 of what it was", "The same air in a thicker slice is thinner air. It has 1.001 times the room, so its density is divided by 1.001, and that gives 0.999001.", point("rest", "now")],
  ], "So if the slice grows by one part in a thousand, the density falls by one part in a thousand, as nearly as we care. (This holds only for tiny changes, and in sound they are tiny. If a slice became twice as thick, the density would fall by a half and not by the whole.)"),
  read("A slope at one moment",
    "Now we want the same for any slice. For that we need a sign for how much the shift s changes from place to place.",
    "The shift depends on two things, on the place and on the time. So there are two ways to ask how fast it changes. You can take a photograph and walk along it. That is the curve in the sketch: the shift s at every place x, all at one moment. How much s grows for each meter that you go along is the slope of s, and we write it",
    "∂s/∂x",
    "Or you can stay at one place and watch the time go by. How much s grows in each second is ∂s/∂t, and that is the speed of the air there. The curly ∂ reminds you that one of the two is held still. In ∂s/∂x it is the time, in ∂s/∂t it is the place.",
    "In our example s grew by 0.01 mm on a way of 10 mm. That is the small triangle in the sketch. So the slope was 0.01/10, or 0.001.",
    PHOTOGRAPH),
  work("Any slice", ["Let the slice have the thickness Δx, which means a small step in x. The resting air has the density ρ (rho). How much does the density change? The sketch shows the slice once more, now with letters.", ANY_SLICE], [
    ["Left face: s. Right face: s + ∂s/∂x × Δx", "The slope says how much s grows for each meter. So over the short way Δx it grows by the slope times Δx. In the sketch this bit is pink.", point("+left", "+right", "+extra")],
    ["Extra thickness = ∂s/∂x × Δx", "As before, it is the difference between the two shifts.", point("extra")],
    ["Share by which it grew = ∂s/∂x", "Divide the extra thickness by the thickness Δx, and Δx drops out. So the slope is itself the share. In the example both were 0.001.", "And as a share of the thickness?", point("extra", "rest")],
    ["extra density = −ρ × ∂s/∂x", "The density falls by the same share of ρ. The minus sign is there because a thicker slice holds thinner air.", point("rest", "now")],
  ], "Link one is done. The minus sign says: where the shift falls off as you go along, the air behind runs into the air ahead and gets crowded. There the slope is below zero, and minus times minus gives a plus."),
  graph("Where is it crowded?", "One curve shows how far the air has been moved to the right. The other shows the extra pressure. Find a place where the pressure is highest. Which way has the air on each side of it moved?", "airparts", "At the highest pressure the air itself has not been moved at all. But the air on its left has come to the right and the air on its right has come to the left. They crowd in on it. A quarter of a wave further on, the air has moved the farthest, and there the pressure is just normal."),
  read("Links two and three",
    "Now link two, from the crowding to the pressure. Squeeze air a little and its pressure rises a little. Twice the squeeze gives twice the rise, as long as both are tiny. Why? Draw the pressure against the density. You get some curve. But a very short piece of any smooth curve looks straight, and a sound uses only a very short piece of it. Look at the triangle in the sketch: a step of extra density to the right, and the extra pressure that goes with it, upward.",
    SPRINGY,
    "So the extra pressure is some fixed number times the extra density. We shall call that number c², because we already suspect what it will turn out to be:",
    "extra pressure = c² × extra density",
    "The number says how springy the air is, and in the sketch it is the slope of the curve. If c² is large, the curve is steep, and a little crowding already makes a strong push. How large it is we shall find out when we have the law. (May we write it as the square of a speed? Yes: a pressure divided by a density has the unit of a speed squared.)"),
  work("Going deeper: can it be the square of a speed?", ["We wrote c², the square of something. Is that allowed? The units will tell. The number is a pressure divided by a density."], [
    ["pascal ÷ kg/m³", "The unit of a pressure, divided by the unit of a density."],
    ["1 pascal = 1 N/m²", "That is what a pascal is: a push of one newton on each square meter."],
    ["1 N = 1 kg m/s²", "Force is mass times acceleration. So a newton is what gives a kilogram a speed of one meter per second in every second."],
    ["pascal = kg/(m s²)", "Put the newton in. One of the meters above the line cancels one of the two below it."],
    ["kg/(m s²) × m³/kg = m²/s²", "To divide by kg/m³ is to multiply by m³/kg. The kilograms cancel, and one more meter.", "What is left when we divide this by kg/m³?"],
    ["m²/s² is m/s, squared", "Meters per second, times itself. So this number is the square of a speed."],
  ], "So somewhere in the springiness of air there hides a speed. We don't know yet what it is that runs at this speed. That has to come out of the calculation."),
  work("From a pressure to a push", ["Now the third link. A slice of air has pressure on its left face and on its right face. If the two are equal, nothing happens. If the pressure falls as you go along x, the push from the left wins and the slice speeds up to the right. How strongly? Let the slice be Δx thick again, and let each face have the area A. The slope is now that of the pressure: how much it rises for each meter along x. In the sketch the slanted line is the pressure along the pipe, and below it are the two pushes on the slice.", PUSHES], [
    ["Push from the left: pressure at the left face × A", "Pressure is the push on each square meter, so times the area it is the whole push. It goes to the right. On the right face it is the same with the pressure there, and that push goes to the left.", point("left", "right")],
    ["Pressure at the right = pressure at the left + slope × Δx", "Across the slice the pressure changes by its slope times Δx, just as the shift did in link one. We need only the slope of the extra pressure. The normal 100,000 pascals are the same on both sides, and their pushes cancel.", point("pressure", "+drop")],
    ["Force = −slope × Δx × A", "Left push minus right push. What the two have in common cancels, and only the difference is left. If the pressure falls along x, the slope is below zero. Then the force is above zero, and that means to the right.", "Take the push from the left minus the push from the right. What is left?", point("left", "right", "+force")],
    ["Force = −slope × volume", "But Δx times the area is the volume of the slice.", point("slice", "force")],
    ["Mass = ρ × volume", "Density is the mass of each cubic meter.", point("slice")],
    ["ρ × volume × acceleration = −slope × volume", "Put both into force = mass × acceleration. The volume stands on both sides, so it drops out. It does not matter how large a slice we took."],
    ["ρ × acceleration = −slope", "This holds for the air at every place. ρ is the mass of a cubic meter, and minus the slope is the push on a cubic meter."],
  ], "Link three is done. In words: the air speeds up toward the side where the pressure is lower."),
  read("The whole ring",
    "Here are the three links side by side. Moving makes crowds:",
    "extra density = −ρ × ∂s/∂x",
    "Crowds make pressure:",
    "extra pressure = c² × extra density",
    "And a pressure that is not the same everywhere makes the air move:",
    "ρ × ∂²s/∂t² = −∂(extra pressure)/∂x",
    "The last line is the one we just found, with our signs for the slope and for the acceleration. ∂²s/∂t² is the acceleration: the rate at which the rate of change of s itself changes with time. How fast s changes is the speed of the air, and how fast that changes is its acceleration.",
    "That is all the physics there is in sound. The rest is putting it together."),
  work("Work one through", ["Before we join the links, walk once around the ring with numbers. Take a very loud sound, and a slice of air 1 cm thick. Its left face has been moved to the right by 0.0000005 m, and its right face to the left by as much. So its neighbors have crowded in on it from both sides, as in the sketch.", CROWDED], [
    ["0.0000005 + 0.0000005 = 0.000001 m thinner", "Link one. Both faces have moved inward, so the two shifts add.", point("left", "right", "+now")],
    ["0.000001/0.01 = 1/10,000", "The slice has lost 0.000001 m of its 0.01 m. That is one part in 10,000. (In our signs, ∂s/∂x is −1/10,000.)", point("rest", "now")],
    ["extra density = 1.2/10,000 = 0.00012 kg/m³", "The same air is now in less room, so its density is higher by the same share. A cubic meter of normal air has a mass of 1.2 kg.", "The density goes up by the same share. How much is that?", point("now")],
    ["extra pressure = 340 × 340 × 0.00012 = 13.9 Pa", "Link two. The extra pressure is c² times the extra density. We do not know c yet, so let us borrow the measured speed of sound, 340 m/s, and see what comes out."],
    ["13.9/0.2 = 69 Pa for each meter", "Link three needs the slope of the pressure. Say that 20 cm further on the pressure is just normal. So it falls by 13.9 Pa in 0.2 m."],
    ["Force on a cubic meter: 69 N", "The force is the slope times the volume. For 1 cubic meter that is 69 × 1, and it points away from the squeezed place."],
    ["69/1.2 = 58 m/s in every second", "Acceleration is force divided by mass, and a cubic meter of air has a mass of 1.2 kg. A falling stone gains 9.8 m/s in every second. So this is six times as much."],
  ], "One part in 10,000 looks like nothing. And yet it shoots the air away six times as fast as a falling stone."),
  read("Then why doesn't the air fly off?",
    "Because the wave moves on, and soon the push is the other way. How soon?",
    "Follow one full wave in the sketch. It goes from the peak down to normal, on down to the thinnest place, up to normal, and up to the next peak. Those are four equal pieces, and we said that the first one is 0.2 m long. So this wave is 4 × 0.2 = 0.8 m long, and 340 ÷ 0.8 = 425 of them pass in a second.",
    FOUR_PIECES,
    "Each one turns the push around twice. On the front side of a squeeze the push is forward, and on its back side it is backward. Those are the orange arrows. So the air is pushed one way for only about a thousandth of a second, and then back.",
    "The push is strong, but it has no time. The air never gets more than about a hundredth of a millimeter from its place."),
  work("Going deeper: how far does the air get?", ["Where does the hundredth of a millimeter come from? In a steady note the air swings like the block on a spring, here 425 times a second. For such a swing we know the rule: greatest acceleration = ω² × greatest distance."], [
    ["ω = 2π × 425 = 2,670 a second", "ω is 2π times the number of swings a second."],
    ["greatest distance = greatest acceleration/ω²", "Divide both sides of the rule by ω²."],
    ["Greatest acceleration: 1.57 × 58 = 91 m/s in every second", "Our 58 was the average on the way from the peak to normal pressure. But a wave is flat at its peak and steepest where it crosses the normal line. A cosine that falls from 1 to 0 takes π/2 = 1.57 radians for it, so on average it falls by 1/1.57 for each radian. At its steepest it falls by 1. That is 1.57 times as much."],
    ["91/(2,670 × 2,670) = 0.000013 m", "That is 0.013 mm, about a hundredth of a millimeter.", "Now put the numbers in. How far does the air get?"],
  ]),
  work("The wave equation", ["Now join the links. As they stand, they speak of three things: shift, density and pressure. We want one law with only the shift s in it. So we push the density out first, and then the pressure."], [
    ["extra pressure = c² × extra density", "This is link two."],
    ["extra pressure = −c² ρ × ∂s/∂x", "Link one says that the extra density is −ρ × ∂s/∂x. Put that in its place. Now the density is gone."],
    ["Slope of the extra pressure = −c² ρ × ∂²s/∂x²", "Link three wants the slope of the pressure. c² and ρ are the same everywhere, so they stay in front. What is left is the slope of a slope, which is written ∂²s/∂x². It says how fast the slope itself changes as you go along, and so it tells how strongly the curve of s bends.", "Link three needs the slope of this along x. Which parts are fixed numbers?"],
    ["ρ × ∂²s/∂t² = c² ρ × ∂²s/∂x²", "Put it into link three: ρ × ∂²s/∂t² is minus the slope of the pressure. The two minus signs cancel."],
    ["∂²s/∂t² = c² × ∂²s/∂x²", "Divide both sides by ρ, and it cancels too. Now the pressure is gone as well, and only s is left."],
  ], "This is the wave equation. On the left stands how fast the air speeds up. On the right stands c² times the bend of the curve of its shifts."),
  read("What the equation says",
    "In words: the air speeds up where the curve of its shifts is bent, and the more it is bent the more it speeds up.",
    "What is a bend in numbers? Let the shifts at three neighboring places be 0, 1 and 0, as on the left of the sketch. The curve goes up by 1 and then down by 1. So the slope changes from 1 to −1, and the bend is −2. That is a bump, and the acceleration is below zero: the middle is pushed back down, toward its neighbors. With 1, 0 and 1, on the right, the slope goes from −1 to 1. The bend is 2, and the middle is pushed up. A bump is pulled down and a hollow is pushed up.",
    { kind: "pair", names: ["A bump", "A hollow"], left: bend([0, 1, 0], ["slope\n1", "slope\n−1"]), right: bend([1, 0, 1], ["slope\n−1", "slope\n1"]),
      alt: "On the left a bump: the shifts 0, 1 and 0. The slope is 1 and then −1, and an arrow pushes the middle down. On the right a hollow: the shifts 1, 0 and 1. The slope is −1 and then 1, and an arrow pushes the middle up." },
    "Mind that the bump is in the curve of s, not in the pipe. A bump in the curve is air that has been moved farther to the right than its neighbors. And being pulled down means being pushed back to the left."),
  read("Why sound runs and ink does not",
    "You have met a bend before, when ink spread in water. There the bend set how fast the hump sank. Once the hump was flat, nothing moved any more. You see it on the left of the sketch, for a row of bumps and hollows: dotted at the start, and orange a little later.",
    "Here the bend sets the acceleration. When the bump has become flat, the push is gone, but the air is still moving. So it overshoots, and where the bump was there comes a hollow. You see it on the right. Then that is pushed up in its turn. That is why ink only spreads and sound runs.",
    INK_AND_SOUND,
    "Many things obey this equation. Strings obey it, with other letters. So does light in empty space, and so does the shaking of a steel rod."),
  ask("At one moment, the curve of the shift s has a stretch that is a straight, slanted line. What does the air on that stretch do?", 1, [["It speeds up, since it has been moved out of its place", "That would be so if each bit of air were tied to its place by a spring. It is not. Only its neighbors push it."], ["It keeps whatever speed it has", "Right. A straight line has no bend, so there is no acceleration. You can also see it from the links. An even slope means even crowding, so the pressure is the same on both sides of every slice."], ["It is at rest", "No bend means no acceleration. That tells you that the speed does not change, not that there is none."]]),
  read("Any shape will do",
    "What motions does the equation allow? Try a shape that only slides along to the right with a speed c: s = F(x − c t).",
    "How do you read that? F is a drawing of the shape. The bracket holds a number, and it tells you where on the drawing to look. There you read off the height. Say the drawing has its hump at 0. Then the hump is where x − c t = 0, so at x = c t. After one second it is at c, after two seconds at 2 c. To find the same bit of the shape one second later, you must look c meters further on. In the sketch the dotted shape is at the start, and the solid one is one second later.",
    SLIDES,
    "F can be any smooth shape you like, a hump, a word, a chord. All we have said so far is that it slides. Does the law of sound allow it? Let us put it in and see."),
  work("Does it obey the law?", ["We need two things from s = F(x − c t): the bend along x, and the acceleration in time. Each time we ask how much the number in the bracket changes. How much F itself changes for each unit in the bracket, that is the slope of F. The solid curve in the sketch is the shape now.", WAITING], [
    ["A step dx along x: the bracket grows by dx", "The time stands still, so c t stays as it is.", point("now", "place")],
    ["∂s/∂x = slope of F", "Then F changes by its slope times dx. Divide by the step dx, and the slope of F is left.", point("now", "place")],
    ["∂²s/∂x² = bend of F", "Do the same with the slope, and you get the slope of the slope, which is the bend. So this is the bend along x."],
    ["A wait of dt: the bracket shrinks by c dt", "Now stay at one place and let the time go on. As time goes on, the bracket x − c t shrinks by c every second. The dotted curve is the shape a moment dt later: it has slid to the right by c dt.", "Now x stands still and the time runs. What happens to the bracket?", point("+later", "+slide")],
    ["∂s/∂t = −c × slope of F", "F changes by its slope times −c dt. Divide by dt. So each rate of change in time brings out a factor −c. You see the minus sign in the sketch: our place is where the curve rises to the right, and there the height drops.", point("+drop", "slide", "place")],
    ["∂²s/∂t² = c² × (bend of F)", "The slope of F slides along just as F does. So a second step in time brings out a second −c, and (−c) × (−c) is c²."],
    ["∂²s/∂t² = c² × ∂²s/∂x²", "This is the law, and both of its sides are now c² times the bend of F. The left side equals the right side."],
  ], "It fits, whatever F may be. We never had to say which shape it was."),
  read("One speed for everything",
    "Could the shape also slide at some other speed v? Then each rate of change in time would bring out a −v, and the acceleration would be v² times the bend. But the law wants c² times the bend. So v must be c. That is why the number we called c is the speed. We wrote it into link two without knowing what it was: how springy the air is decides how fast sound goes.",
    "A listener would put it like this: at a place farther on you hear exactly the same thing, only later, by the distance divided by c. You stand at x and wait for the hump. It is at x when c t = x, so at the time x/c.",
    "This is a strong statement. High or low, sharp or smooth, everything goes at the same speed and keeps its shape. That is why the bass arrives together with the flute.",
    "G(x + c t), running to the left, works just as well. There the bracket grows by c every second, so each rate of change in time brings out a factor c. Twice gives c² again."),
  read("Why waves pass through each other",
    "The equation holds only plain first powers of s. Nowhere is s multiplied by itself. So you can add two solutions and get a third. Let us see why.",
    "Take two waves that obey the law, and add their shifts at every place. The speed of the sum is the sum of the speeds, and its acceleration is the sum of the two accelerations. In the same way its bend is the sum of the two bends. Each acceleration is c² times its own bend. So the sum of the accelerations is c² times the sum of the bends, and the sum obeys the law too.",
    "With a square this would fail. If the law held s², two waves of 1 and 2 would give 1² + 2² = 5, but their sum would give 3² = 9.",
    "So each wave runs as if the other were not there. Waves can cross, and add up while they do."),
  work("Two speeds in one sound", ["The pattern runs at speed c. How fast does the air itself go? Those are two quite different speeds, and now we can compare them. Take s = F(x − c t) once more, a wave to the right."], [
    ["Speed of the air = ∂s/∂t", "s says how far a bit of air is from its place. How fast s changes in time is how fast this air moves."],
    ["Speed of the air = −c × ∂s/∂x", "We found a moment ago that ∂s/∂t is −c times the slope of F. And the slope of F is the slope of s along x."],
    ["−∂s/∂x = extra density/ρ", "This is link one again, divided by ρ. The slope, with a minus sign, is the crowding: the share by which the air is squeezed.", "What does link one say about the slope with a minus sign?"],
    ["speed of the air = c × (extra density/ρ)", "Put this in. The minus sign has been used up."],
    ["340/1,000,000 = 0.00034 m/s", "Try it. If a sound squeezes the air by one part in a million, the air moves at a millionth of the speed of sound. That is a third of a millimeter in a second."],
  ], "That is why a sound can cross a field in a moment and never feel like a wind."),
  work("Going deeper: how far does the air move when you talk?", ["At the beginning we said: some 15 millionths of a millimeter. Now we have all we need to work it out. The extra pressure of talking is 0.02 Pa."], [
    ["share = (extra pressure)/(c² ρ)", "Link two says that the extra density is the extra pressure divided by c². Divide by ρ as well, and you have the share by which the air is squeezed."],
    ["0.02/(340 × 340 × 1.2) = 0.000000144", "So the air is squeezed by about one part in 7 million."],
    ["Speed of the air: 340 × 0.000000144 = 0.000049 m/s", "Speed of sound times the share. That is a twentieth of a millimeter in a second."],
    ["ω = 2π × 500 = 3,140 a second", "In a voice the air is shaken many hundred times a second. Take 500."],
    ["0.000049/3,140 = 0.0000000156 m", "For a swing, the greatest speed is ω times the greatest distance. So divide the speed by ω.", "For a swing, greatest speed = ω × greatest distance. How far does the air get?"],
  ], "That is 15.6 millionths of a millimeter. An atom is about 0.15 millionths of a millimeter wide, so a hundred of them fit in. For the faintest sound the pressure is a thousand times smaller, and so is the distance: a tenth of one atom. For the higher notes, where the ear is sharpest, it is less still, because ω is larger."),
  read("Which way does the air go?",
    "Mind the direction. In a wave to the right, squeezed air moves to the right, along with the wave, and thinned air moves to the left. Those are the upper orange arrows. You can read it from our formula: where the extra density is above zero, so is the speed, and that means to the right.",
    "In a wave to the left it is all the other way around. There the shift is G(x + c t), and the rate of change in time brings out +c in place of −c. So the squeezed air moves to the left, and that is again along with its wave.",
    TWO_WAYS,
    "This also answers a question from the first page. Squeezed air pushes to both sides. So why does the squeeze not run back to the speaker as well? Because its air is already on the move, forward. The push backward meets that moving air and only slows it down. It brings the air to rest just when the squeeze has passed.",
    "Keep the two directions in mind for the next graph."),
  number("A very loud sound squeezes the air by 1 part in 10,000. Sound goes at 340 m/s. How fast does the air itself move at the peak, in centimeters per second?", 3.4, "cm/s", "Speed of the air = speed of sound × the share by which it is squeezed. A meter is 100 centimeters.", "340 ÷ 10,000 = 0.034 m/s, which is 3.4 cm/s. That is about the speed of a crawling beetle, inside a wave that crosses a football field in a third of a second."),
  graph("Two squeezes meet", "One squeeze comes from the left and one from the right. Run the time. Then make the second one a thinning instead: size −1.", "passing", "They pile up when they meet, and then go on as if nothing had happened. That is why you can follow a talk across a table while others talk along it. With −1 there is an instant at which the pressure is the same everywhere. The sound seems to be gone. Yet a moment later both are back."),
  ask("A squeeze and an equal thinning meet, and for an instant the pressure is normal everywhere. How can they come out again?", 2, [["The energy is stored outside the pipe for a moment", "It never leaves the air. But pressure is not the only place where a sound keeps its energy."], ["They bounce off each other like balls", "They pass straight through. If you make the two of different size, you can see which is which afterward."], ["The air there is moving, although it is not squeezed", "Right. A squeeze going right and a thinning going left both push the air to the right. So where the pressures cancel, the motions add. At that instant all the energy is in the motion, and the moving air then builds both of them again."]]),
  read("Newton's try",
    "We know now that sound runs at the speed c, and that c² is the rise in pressure for each bit of rise in density. To know the speed of sound, we need only know how springy air is. Isaac Newton did this in 1687.",
    "If you squeeze air to twice the density at the same temperature, it has twice the pressure. That is the gas law, P = n k T. Twice as many molecules in each cubic meter hit the walls twice as often, and at the same temperature each of them hits as hard as before.",
    "In the same way, a squeeze of 1 percent gives 1 percent more. That is all Newton needed."),
  work("Newton's number", ["Let P be the pressure of the air and ρ its density. We squeeze the air by 1 percent, at the same temperature, and see what c² must be."], [
    ["Extra density = 0.01 ρ", "One percent more density."],
    ["Extra pressure = 0.01 P", "And one percent more pressure, by the gas law."],
    ["c² = 0.01 P/(0.01 ρ) = P/ρ", "Link two says: extra pressure = c² × extra density. So c² is the one divided by the other. The 0.01 cancels. Any small squeeze gives the same: the pressure divided by the density.", "c² is the extra pressure divided by the extra density. What cancels?"],
    ["101,000/1.2 = 84,000 m²/s²", "Put in the numbers: P is about 101,000 pascals, and at 20 °C a cubic meter of air weighs about 1.2 kilograms."],
    ["c = √84,000 = 290 m/s", "The square root turns c² into c."],
    ["290/343 = 0.85", "But sound goes at 343 m/s. Newton had only 85 percent of it. He was 15 percent too low."],
  ], "At first the rough measurements of his time seemed to allow it. When better ones came, he saw the gap and tried to explain it away with a guess about the size of the air particles. The true reason was found more than a hundred years later by Pierre-Simon Laplace."),
  ask("Real sound is faster, so the air in it must push back harder than Newton thought. What could he have left out?", 2, [["The weight of the air above, which presses on it", "That is already in the sum. It is what makes the pressure P."], ["The push that the speaker gives at the start", "A stronger push makes the sound louder, not faster. The speed belongs to the air."], ["A quick squeeze also makes the air warmer", "Right. Think of the bicycle pump in the lesson on gases. Warm air pushes harder than cool air."]]),
  read("No time to cool",
    "The words that are wrong are “at the same temperature”. Push in a bicycle pump and the air gets hot. In a sound wave the squeezed air also gets warmer, by a tiny amount, and so it pushes back harder than Newton thought.",
    "But wait. Could the extra warmth not leak away into the cooler air beside it? Then the temperature would be the same everywhere after all, and Newton would be right. So how much time is there? Half a wavelength from the squeezed place lies the thinnest and coolest one, as in the sketch. The warmth would have to flow half a wavelength to even out, and it has only half a vibration to do so. After that the two places have changed roles.",
    "For a note of 1,000 vibrations a second that means 17 centimeters in half a thousandth of a second. In that time heat creeps about a tenth of a millimeter. So it stays where it is.",
    WARMTH,
    "And a deep note? It gives the heat more time, but also much farther to go, and heat is very slow over long distances. In ten times the time it gets only about three times as far. So for deep notes it is even more true."),
  work("Going deeper: how far can the warmth get?", ["Heat creeps through air as a smell does: molecules carry it, and they wander. In the lesson on diffusion we found width² = 2 D t, and for still air D is about 20 square millimeters in a second. Take a note of 1,000 vibrations a second."], [
    ["Half a vibration: 0.0005 s", "One vibration takes a thousandth of a second, and half of it is half a thousandth."],
    ["Half a wavelength: 0.34/2 = 0.17 m", "The wavelength is 340/1,000 = 0.34 m. So the warmth has to go 17 centimeters in half a thousandth of a second."],
    ["2 × 20 × 0.0005 = 0.02 mm²", "Now see how far it creeps in this time: 2 times D times t."],
    ["√0.02 = 0.14 mm", "In that time heat creeps about a tenth of a millimeter. It would have to go 170 millimeters. So it stays where it is."],
    ["At 100 vibrations: √(2 × 20 × 0.005) = 0.45 mm", "A deep note gives the heat ten times as much time. But heat is very slow over long distances: ten times the time takes it only about three times as far.", "Does a deep note leave the warmth enough time?"],
    ["At 100 vibrations it must go 1.7 m", "The wave is ten times as long, so there is also ten times as far to go. A tenth of a millimeter out of 170 before, and now not even half a millimeter out of 1,700."],
  ], "In every sound we can hear, the squeezed air keeps its warmth."),
  work("Laplace's number", ["From the lesson on gases we know what happens when no heat gets out: P V^γ stays the same, with V the volume and γ (gamma) a number that is 1.4 for air. We squeeze by 1 percent once more, but this time quickly."], [
    ["One percent less volume, γ percent more pressure", "That is what the law of the quick squeeze says for small steps. You saw it there: P gains γ percent when V loses one."],
    ["Pressure goes as density to the power γ", "The same said with the density. One percent less volume is one percent more density. So a squeeze of 1 percent raises the pressure by 1.4 percent, not 1."],
    ["Of these 1.4 percent, 1 is from crowding", "This part Newton had. The other 0.4 percent is from the warming: the temperature itself goes up by 0.4 percent of 293 K. That would be 1.2 degrees. (Our very loud sound squeezes by 1 part in 10,000 only. It warms the air by a hundredth of a degree.)", "Where do the 1 and the 0.4 come from?"],
    ["c² = γ × 0.01 P/(0.01 ρ)", "For the same extra density the extra pressure is γ times what Newton had."],
    ["c² = γ P/ρ", "The 0.01 cancels as before."],
    ["√1.4 = 1.183, and 290 × 1.183 = 343 m/s", "c² is 1.4 times larger, so c is larger by the square root of 1.4. It fits."],
  ], "Notice how much this one number has told us: we never saw the warming, yet we know it is there because sound is on time."),
  graph("Try other gases", "Air has molecules 29 times as heavy as a hydrogen atom, on average. Helium has 4, and γ is 1.67. Carbon dioxide has 44, and γ is about 1.3.", "soundspeed", "In helium, sound is almost three times as fast as in air. So the hollow of your throat, which strengthens certain wavelengths, strengthens higher frequencies, and a voice in helium sounds like a duck. (The note itself is made by your vocal cords and hardly changes.) In carbon dioxide sound is slower. In every gas it is faster when warm. Newton's line is always too low."),
  read("As fast as the news can go",
    "Molecules carry the news, so sound can hardly go faster than they do. A squeeze gets from here to there only because molecules fly over and hit the next ones. So let us compare the two speeds.",
    "For that we have to say P/ρ in terms of single molecules. Let there be n molecules in each cubic meter, each of mass m."),
  work("Sound against molecules", ["We begin with c² = γ P/ρ. T is the absolute temperature, counted from the greatest cold there is, and k is Boltzmann's constant, which turns a temperature into an energy."], [
    ["P = n k T and ρ = n m", "The first is the gas law. The second is the mass in a cubic meter: n molecules with the mass m each."],
    ["P/ρ = k T/m", "Divide, and n drops out.", "Divide the one by the other. What cancels?"],
    ["c = √(γ k T/m)", "Put it into c² = γ P/ρ and take the root. That is the speed of sound."],
    ["½ m v² = 3/2 k T", "And the speed of the molecules? From the lesson on gases we know the average of their energy."],
    ["v = √(3 k T/m)", "Double both sides, divide by m, and take the root. This is their typical speed."],
    ["c/v = √(γ/3)", "Both roots hold k T/m, so it cancels. The two differ only by a factor √(γ/3). For air that is √(1.4/3) = 0.68."],
    ["0.68 × 500 = 340 m/s", "Does it fit? The molecules go at 500 m/s and sound at 343. (The small gap is only from rounding.)"],
  ], "So sound goes about two thirds as fast as the molecules that carry it. It has to be slower, because they fly in all directions, and only a few of them fly straight ahead."),
  read("What does not matter",
    "Look at what is not in the formula c = √(γ k T/m). The pressure is gone. The density is gone. Only the temperature and the kind of molecule matter.",
    "How can the pressure not matter? Pump twice as much air into the pipe, at the same temperature. Now it pushes back twice as hard. But there is also twice as much mass to move. The two changes cancel, and the sound runs as fast as before.",
    "And a loud sound goes no faster than a soft one, for the size of s is not in the formula either. (That is so as long as the squeezes are tiny, which was our choice from the start.)"),
  work("A cold day, a warm day, and helium", ["Now let us use the formula. We know that at 20 °C sound goes at 343 m/s in air. From this one number we get all the others, for we need only see what has changed."], [
    ["20 °C is 293 K, −20 °C is 253 K", "The formula counts the temperature from absolute zero, which is at −273 °C. So add 273."],
    ["343 × √(253/293) = 319 m/s", "In air only T has changed, and c goes as the square root of T. The share 253/293 is 0.863, and its root is 0.929. That is a day at −20 °C."],
    ["343 × √(303/293) = 349 m/s", "And that is a day at 30 °C. A warm day helps, but only a little."],
    ["Helium: 29/4 = 7.25 and 1.67/1.4 = 1.19", "A molecule of helium is 7.25 times lighter than one of air, and m stands below the line. And γ is 1.19 times larger. So both make c² larger.", "What is different in helium?"],
    ["343 × √(7.25 × 1.19) = 1,007 m/s", "The two factors multiply, and the root of 8.63 is 2.94. So sound is almost three times as fast as in air, as you read off the graph."],
  ], "That is the duck's voice. The same wavelengths fit into the hollow of your throat as before. But the frequency is the speed divided by the wavelength, so now they belong to frequencies almost three times as high."),
  number("At 300 K, sound in air goes at 347 m/s. At what temperature, in kelvin, would it go twice as fast? (Suppose γ stays the same.)", 1200, "K", "The speed goes as the square root of the temperature.", "For twice the speed you need 2 × 2 = 4 times the temperature: 4 × 300 = 1,200 K."),
  ask("What happens to the speed of sound if you climb to where the air is thinner but just as warm?", 0, [["It stays the same", "Right. Fewer molecules carry it, but they also have less to push."], ["It drops, as there is less air", "Both the stiffness and the weight of the air drop by the same factor."], ["It rises, as there is less in the way", "There is less in the way, but also less to push with."]]),
  read("Where the simple story ends",
    "We made some choices on the way, and each one can fail.",
    "We took the sound to be weak. In a very strong one, near an explosion, the squeezed parts are hotter and run ahead, and the wave changes its shape. That is a later lesson.",
    "We took the wave to be long. If it is no longer than the free flight of a molecule, there are no lumps of air that push each other, and the sound dies at once. How high a note would that be? The frequency is the speed divided by the wavelength: 340 meters in a second, divided by 70 millionths of a millimeter. That is almost 5,000 million. So in normal air it happens at a few thousand million vibrations a second."),
  read("Not only air",
    "And air is only one case. For any gas or liquid, c² is how much the pressure rises for each bit of density. So two things count: how stiff the stuff is, and how heavy.",
    "Water weighs 800 times as much as air. You might think that sound is slow in it. But it is so stiff that sound runs through it at almost 1,500 m/s. In a steel rod, where the stiffness against stretching takes the place of pressure, it is about 5,000.",
    "Light follows the same equation and needs no stuff at all. There it is the electric and magnetic fields that wave."),
  work("Going deeper: how stiff is water?", ["Sound runs through water at 1,500 m/s, though water is 800 times as heavy as air. How stiff must it be for that?"], [
    ["extra pressure = c² × extra density", "Link two holds for water too. Squeeze both, water and air, by one percent."],
    ["Air: 343 × 343 × 0.012 = 1,400 Pa", "One percent of 1.2 kg/m³ is 0.012 kg/m³. The pressure rises by 1,400 pascals. That is 1.4 percent of the pressure of the air."],
    ["Water: 1,500 × 1,500 × 10 = 22,500,000 Pa", "A cubic meter of water has 1,000 kg, and one percent of that is 10 kg. The pressure rises by more than 200 times the pressure of the air.", "And water, with 1,000 kg in a cubic meter?"],
    ["22,500,000/1,400 = 16,000", "So water is 16,000 times as stiff as air."],
    ["16,000/800 = 20, and √20 = 4.5", "It is 16,000 times as stiff but only 800 times as heavy. So c² is 20 times larger, and c is about 4.5 times larger. That is how 343 becomes about 1,500."],
  ]),
  read("Out in the open",
    "We stayed on a line. From a small source in the open, sound spreads over larger and larger spheres.",
    "Go twice as far away. The sphere around the source is now twice as wide and twice as high, so its surface is 2 × 2 = 4 times as large. In the sketch, what goes through one window near the source has to fill four such windows farther out. The same energy covers 4 times the area at twice the distance, so the energy at your ear is a quarter and the pressure a half. (Energy goes as the square of the pressure, and ½ × ½ is ¼.) In a pipe this does not happen, and so a voice carries far through a long tube.",
    { kind: "spread", labels: { near: "near", far: "twice as far" } },
    "The rule for the speed does not change. And in the next lesson we listen to two sounds at once, so close together that they are almost one."),
], ["Sound is a traveling squeeze. The air itself moves only a tiny way back and forth.", "Loudness is counted in decibels: 10 times the pressure adds 20.", "Motion makes crowding, crowding makes pressure, and pressure makes motion. Together they give the wave equation, ∂²s/∂t² = c² ∂²s/∂x².", "Any shape can travel, at one speed for all notes. The air itself moves far slower than the pattern. Waves add up and pass through each other.", "c² = γ P/ρ. Newton left out the warming and came out 15 percent low.", "c = √(γ k T/m): it depends on temperature and on the gas, not on pressure. It is about two thirds of the speed of the molecules."]);
