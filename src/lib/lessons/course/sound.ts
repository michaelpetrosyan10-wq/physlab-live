import type { Part, Sketch } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

/** Layers of air, seen from the side as vertical lines. `shift` says how far the layer that belongs at x has been moved to the right. */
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
  alt: "Above, layers of air, crowded in some places and thin in others. The wave runs to the right, and an orange arrow with two heads shows that the air moves left and right along the same line. Below, a wave on a rope, which also runs to the right. There the orange arrow points up and down, at right angles to the direction of the wave.",
  parts: [
    ...air(upTo(41).map((i) => i / 2), [0, 2.4], (x) => -0.75 * Math.sin(((x - 5) * Math.PI) / 5), "sound"),
    { arrow: [[8.4, -0.75], [11.6, -0.75]], both: true, tone: "orange", weight: "thick", name: "shaking", label: "the air moves back and forth", side: "below" },
    { arrow: [[7, 3.2], [13, 3.2]], tone: "purple", name: "way", label: "both waves travel this way", side: "above" },
    { curve: "1.3 sin(0.6283 x) - 4.8", from: 0, to: 20, tone: "blue", weight: "thick", name: "rope" },
    { arrow: [[12.5, -3.1], [12.5, -6.5]], both: true, tone: "orange", weight: "thick", name: "shaking" }, { text: "the rope moves up and down", at: [12.5, -7.2], tone: "orange", name: "shaking" },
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
  alt: "Layers of air with a crowded, warm place on the left and a thin, cool place on the right. They are 17 cm apart. A very short arrow that starts at the warm place shows how far the heat gets: 0.1 mm.",
  rough: "The 0.1 mm is drawn much too large.",
  parts: [
    { line: [[2.5, 0], [7.5, 0], [7.5, 3], [2.5, 3]], closed: true, fill: true, weight: "none", tone: "orange", name: "warm" }, { line: [[12.5, 0], [17.5, 0], [17.5, 3], [12.5, 3]], closed: true, fill: true, weight: "none", tone: "blue", name: "cool" },
    ...air(upTo(21), [0, 3], (x) => -1.7 * Math.sin(((x - 5) * Math.PI) / 10), "air"),
    { text: "warm", at: [5, 3.7], tone: "orange", name: "warm" }, { text: "cool", at: [15, 3.7], tone: "blue", name: "cool" },
    { arrow: [[5, -0.9], [6.1, -0.9]], tone: "orange", weight: "thick", name: "creeps" }, { text: "0.1 mm", at: [8.2, -0.9], tone: "orange", name: "creeps" },
    { span: [[5, -2.3], [15, -2.3]], label: "17 cm", tone: "ink", side: "below", name: "way" },
  ],
};

export const LESSON = lesson("sound", "Sound", "What travels when you speak?", "Follow a squeeze through the air, turn three simple facts about air into the wave equation, and use it to calculate the speed of sound from the pressure and the density of the air.", 120, [
  read("Pass it on",
    "When you talk to a friend across the room, something gets from you to them, and it isn't the air from your mouth. In ordinary speech the air moves back and forth by much less than the width of a hair. So what makes the trip?",
    "A loudspeaker shows it most clearly. When its cone jumps forward, it squeezes the air right in front of it. Squeezed air pushes harder than normal air, like the air in a tire, so it shoves the next layer forward. In doing that it spreads out again and goes back to normal, but now the next layer is the squeezed one. That layer shoves the one after it, and so on across the room. What travels is the squeeze.",
    PASSING,
    "The drawing shows three moments, one below the other, with each vertical line standing for a layer of air. Follow the orange layer. It takes one small step to the right as the squeeze goes by, and then it stays put while the squeeze keeps going.",
    "Sound covers about 340 meters every second. By the end of this lesson we'll be able to calculate that number without ever timing a sound, just from how air pushes and how much it weighs."),
  read("What all waves share",
    "Physics is full of waves. There are waves on water, on guitar strings, in the ground during an earthquake, and in light. What's doing the waving is different each time, and so is the direction it moves in.",
    "In a sound wave, the air moves back and forth along the same line the wave travels on. On a rope it's different: if you shake one end up and down, the wave runs along the rope, but each piece of rope only goes up and down. Light is like the rope in this way. The orange arrows in the drawing show both kinds of motion.",
    SHAKING,
    "Still, waves have a lot in common. They travel at a definite speed, they pass right through each other, and where they meet, they add up. You can watch that on a pond when the rings from two stones cross and carry on as if nothing had happened.",
    "So if we understand one kind of wave really well, we've learned a lot about all of them. Sound is a good one to pick, because we can get every step of it from Newton's laws."),
  graph("A frozen sound", "This is a steady note, frozen at one instant. The curve shows the pressure along a line through the air: above 0 the air is squeezed, and below 0 it's thinner than normal. Change the time and watch the wave move. Then change the frequency, which is the number of squeezes that pass you each second.", "travel", "Higher notes have shorter waves, but they all move at the same speed. The length of one full wave is called the wavelength, and it's the speed divided by the frequency. People can hear from about 20 to 20,000 squeezes a second, which means waves from 17 meters down to 17 millimeters long."),
  work("How long is one wave?", ["Why should the wavelength be the speed divided by the frequency? Suppose a loudspeaker sends out 170 squeezes a second, and sound covers 340 meters in that time. The drawing shows where the squeezes are after 1 second.", ON_THE_WAY], [
    ["After 1 second the first squeeze is 340 m away", "It left right at the start, and it has been moving at 340 m/s ever since.", point("first", "way")],
    ["170 squeezes are spread over those 340 m", "The speaker sent out 170 of them during that second, and they're all still traveling, one behind the other.", point("squeezes", "way")],
    ["340/170 = 2 m from one squeeze to the next", "They're evenly spaced, so each one gets an equal share of the 340 meters. That's the wavelength, and we've just rediscovered the rule λ f = c from the lesson on interference.", point("squeezes", "+wave")],
    ["Lowest note: 340/20 = 17 m", "The deepest notes you can hear have about 20 squeezes a second, so their waves are as long as a five-story building is tall."],
    ["Highest note: 340/20,000 = 0.017 m", "Young ears can hear up to about 20,000 squeezes a second, and those waves are only 17 millimeters long.", "What does the same rule give for 20,000 squeezes a second?"],
  ], "Now imagine a band playing 340 meters away. If bass traveled even a tenth slower than treble, you'd hear the drum a tenth of a second after the flute, and the music would fall apart. That doesn't happen, so long waves and short waves must travel at the same speed. Later we'll see that the law of sound gives them no choice."),
  ask("In a sound wave, what moves from the speaker to your ear?", 1, [["The air that was right in front of the speaker", "That air stays near the speaker and just moves back and forth a little."], ["A pattern of squeezed and thin air", "Right. If you nudge the last person in a line, the nudge can run all the way to the front while everybody keeps their place."], ["Tiny particles of sound", "The speaker doesn't add anything to the air. It only moves the air that's already there."]]),
  number("You see lightning and hear thunder 6 seconds later. At 340 m/s, how far away was it, in meters?", 2040, "m", "The light reaches you almost instantly, so the sound took the whole 6 seconds. Distance is speed times time.", "340 × 6 = 2,040 m. The light covered the same distance in less than a hundred-thousandth of a second, so we can ignore the time it took."),
  read("How faint is a sound?",
    "The air around you presses on everything with about 100,000 pascals, where a pascal is one newton on each square meter. When someone talks to you, that pressure goes up and down by about 0.02 pascals, which is one part in five million.",
    "To get a feeling for how little that is, remember that the pressure comes from the weight of the air above you. If you raise your head by not quite 2 millimeters, there's slightly less air above it, and the pressure on your ears drops by 0.02 pascals. You don't hear that, because it doesn't happen hundreds of times a second.",
    "The air doesn't move much either. In normal speech it goes back and forth by about 15 millionths of a millimeter, roughly the width of a hundred atoms. The faintest sound a good ear can pick up has a thousand times less pressure than that, and there the air moves by less than a tenth of the width of a single atom.",
    "That sounds impossible, because air molecules are flying around at 500 meters a second all the time. But they fly in every direction, so on average they go nowhere. Even a tiny bit of air contains an enormous number of molecules, and what a sound shifts is their average position. Later on, once we have the tools, we'll work out where those 15 millionths come from."),
  read("Counting in powers of ten",
    "Your ear can handle sounds with a million times the pressure of the faintest one. With a range that big, it's easier to count in powers of ten. If p is the pressure of the sound and p₀ is the pressure of the faintest one, 0.00002 pascals, then the level of the sound is",
    "level = 20 × log₁₀(p/p₀) decibels",
    "The log₁₀ asks what power of 10 you need to get a number, as we saw in “Numbers that turn”. For 100 the answer is 2, because 10² is 100. So the formula tells you to find how many times stronger the pressure is than the faintest one, write that as a power of 10, and count 20 decibels for each power."),
  work("From a whisper to pain", ["Let's try the formula on a few sounds, starting with the faintest and working up. Remember that the pressure of a sound means the change in pressure, not the 100,000 pascals that are always there. In the drawing the sounds are rungs on a ladder.", LADDER], [
    ["p = 0.00002 Pa: p/p₀ = 1, level 0", "The logarithm of 1 is 0, because 10⁰ is 1. So 0 decibels doesn't mean silence. It means the faintest sound you can hear.", point("+sound0", "rung0")],
    ["p = 0.0002 Pa: p/p₀ = 10, level 20", "Now the pressure is ten times higher. 10 is 10 to the first power, so the level is 20 decibels, about what you'd get in a very quiet room.", point("+step1", "+sound1", "rung1")],
    ["p = 0.002 Pa: p/p₀ = 100, level 40", "100 is 10², which gives 2 × 20 = 40. Each time you multiply the pressure by 10, you add another 20 decibels.", "What happens if we make the pressure ten times higher again?", point("+step2", "+sound2", "rung2")],
    ["Ten times the pressure: 10 × 10 = 100 times the energy", "Ten times the pressure pushes on your eardrum ten times as hard, and it also makes the eardrum move ten times as fast. The energy delivered each second is force times speed, so it goes as the square of the pressure."],
    ["p = 20 Pa: p/p₀ = 1,000,000, level 120", "A million is 10⁶, so this is 6 × 20 = 120 decibels, and it hurts. Yet even here the pressure of the air changes by only 20 pascals out of 100,000, or 2 parts in 10,000.", point("+sound6", "rung6")],
  ], "Each rung of the ladder multiplies the pressure by the same factor, rather than adding the same amount. That's also roughly how your ear judges loudness."),
  number("The sound of someone talking has 1,000 times the pressure of the faintest sound you can hear. How many decibels is that?", 60, "decibels", "1,000 is 10 to the power 3, and each factor of 10 in pressure adds 20 decibels.", "3 × 20 = 60 decibels. In energy, that's a million times the faintest sound."),
  read("A chain with three links",
    "We know what a sound is now, but not why it moves or how fast. For that we need three facts about air, and none of them is hard.",
    "The first is that when air moves, some places get crowded and others get thin. The second is that crowded air has a higher pressure and thin air has a lower one. And the third is that when the pressure is higher on one side than on the other, the air gets pushed and starts to move. That brings us back to the first fact, so the three form a ring, and a sound keeps going around it.",
    { kind: "chain", cycle: true, steps: ["the air\nmoves", "crowded\nand thin places", "high and\nlow pressure"], because: ["first", "second", "third"] },
    "We're going to write each link as one short equation. When we join the three, we'll get a single law that tells us how any sound moves."),
  read("Two choices before we start",
    "We'll make things easier in two ways. First, everything happens along one line, as in a long pipe. So x tells us how far along the pipe we are, and the air can only move left or right.",
    "Second, we'll assume the wave is long compared with the distance a molecule flies before it hits another one, which in air is about 70 millionths of a millimeter. If a crowded place and a thin place were closer together than that, molecules would fly straight from one to the other, and the two would simply mix without anything getting pushed. In a longer wave, each molecule gets stopped by its neighbors long before it can cross over. That lets us treat a small piece of air as a lump that stays together and has its own pressure.",
    "Is that safe to assume? The shortest wave you can hear is 17 millimeters long, which is about 240,000 of those little flights. So for every sound we can hear, it's fine."),
  read("Link one: moving makes crowds",
    "Pick a bit of air that normally sits at the place x. When a sound comes by, it moves that air a small distance, and we'll call this shift s. If the air has moved to the right, s is positive, and if it has moved to the left, s is negative. Notice that s isn't a position. It tells us how far a bit of air is from where it belongs, and it can be different at every place and at every moment.",
    "Now, moving the air isn't enough to squeeze it. Think of a row of people. If everybody takes one step to the right, they're exactly as far apart as before. But if only the people on the left take that step, it gets crowded in the middle. The drawing shows both cases, with marks on the floor where everyone started.",
    PEOPLE,
    "So crowding doesn't depend on how far the air has moved. What matters is that neighbors move by different amounts."),
  work("From a shift to a squeeze", ["Let's put numbers on that. We take a thin slice of air, 10 mm thick, with its left face at 0 and its right face at 10 mm. Then a sound comes along and moves the two faces by slightly different amounts.", SLICE], [
    ["Left face moves by 0.02 mm, right face by 0.03 mm", "Both faces move to the right, but the right one goes a little farther.", point("left", "right")],
    ["New thickness: 10.03 − 0.02 = 10.01 mm", "The faces are now at 10.03 mm and 0.02 mm. The slice has grown by 0.01 mm, which is just the difference between the two shifts.", "Is the slice now thicker or thinner than 10 mm?", point("+now", "+thickness")],
    ["It grew by 0.01/10, 1 part in 1,000", "The 0.01 mm means nothing by itself. What matters is how it compares with the thickness we started with.", point("rest", "thickness")],
    ["Density: 1/1.001 = 0.999 of what it was", "The same air now fills 1.001 times as much space, so there's a little less of it in each cubic meter.", point("rest", "now")],
  ], "So when the slice gets thicker by one part in a thousand, the density drops by one part in a thousand. That's only true for tiny changes, since a slice that got twice as thick would keep half its density, but in sound the changes really are tiny."),
  read("A slope at one moment",
    "To do this for any slice, we need a way to say how much the shift changes from one place to the next. The shift depends on both place and time, so there are two different ways to ask how fast it changes.",
    "One way is to freeze time, as if you took a photograph, and look along the pipe. That gives you the curve in the drawing. The amount that s grows for each meter you go along is the slope of that curve, and we write it",
    "∂s/∂x",
    "The other way is to stay at one place and let time run. The amount that s grows each second is ∂s/∂t, and since s tells you how far the air has moved, this is the speed of the air there. The curly ∂ is a reminder that we're holding something still: the time in ∂s/∂x, and the place in ∂s/∂t.",
    "In our example s grew by 0.01 mm over a distance of 10 mm, which is the little triangle in the drawing. So the slope was 0.01/10, or 0.001.",
    PHOTOGRAPH),
  work("Any slice", ["Now we can redo the calculation with letters. The slice has a thickness Δx, which just means a small step in x, and ρ (rho) is the density of the air when it's at rest. We want to know how much the density goes up or down from there, and we'll call that change the extra density.", ANY_SLICE], [
    ["Left face: s. Right face: s + ∂s/∂x × Δx", "The slope tells us how much s grows per meter, so over a distance Δx it grows by the slope times Δx. That's the pink arrow in the drawing.", point("+left", "+right", "+extra")],
    ["Extra thickness = ∂s/∂x × Δx", "Just as before, the slice grows by the difference between the two shifts.", point("extra")],
    ["Extra thickness/Δx = ∂s/∂x", "When we compare the growth with the original thickness, Δx cancels. So the slope itself tells us the share by which the slice grew, which is why both came out as 0.001 in our example.", "What is that as a share of the original thickness?", point("extra", "rest")],
    ["extra density = −ρ × ∂s/∂x", "The density drops by the same share that the thickness grows, and the minus sign takes care of the fact that a thicker slice holds thinner air.", point("rest", "now")],
  ], "That's link one. To see that the minus sign makes sense, imagine a place where the shift gets smaller as you go to the right. The air on the left has moved farther, so it's catching up with the air ahead of it. The slope is negative there, and the formula gives extra density, just as it should."),
  graph("Where is it crowded?", "One curve shows how far the air has moved to the right, and the other shows the extra pressure. Find a place where the pressure is highest. Which way has the air on each side of it moved?", "airparts", "Where the pressure is highest, the air hasn't moved at all. But the air on its left has moved right and the air on its right has moved left, so it's being crowded from both sides. A quarter of a wave farther on, the air has moved the most, and the pressure there is exactly normal."),
  read("Links two and three",
    "Link two takes us from density to pressure. If you squeeze air a little, its pressure goes up a little, and if you squeeze it twice as much, the pressure goes up twice as much. For a big squeeze that simple rule can fail, but for a tiny one it always works, and here's why. The graph of pressure against density is some smooth curve, and if you look at a short enough piece of a smooth curve, it's practically straight. A sound only ever uses a very short piece.",
    SPRINGY,
    "So the extra pressure, meaning how far the pressure is above normal, is some fixed number times the extra density. That number is the slope of the curve, and it tells us how springy the air is. We'll call it c²:",
    "extra pressure = c² × extra density",
    "Writing it as the square of something may look odd. We do it because we suspect that c will turn out to be the speed of sound, and at least the units agree, since a pressure divided by a density has the units of a speed squared. We don't know yet how big it is. First we'll find the law of sound, and then we'll come back for the number."),
  work("Going deeper: can it be the square of a speed?", ["Let's check that claim about the units. Our number is a pressure divided by a density, so we start there and break everything down into meters, kilograms and seconds."], [
    ["pascal ÷ kg/m³", "Pressure is measured in pascals, and density in kilograms per cubic meter."],
    ["1 pascal = 1 N/m²", "A pascal is a push of one newton on each square meter."],
    ["1 N = 1 kg m/s²", "This comes from force = mass × acceleration. One newton makes a kilogram gain one meter per second every second."],
    ["pascal = kg/(m s²)", "When we put the newton into the pascal, the meter on top cancels one of the two on the bottom."],
    ["kg/(m s²) × m³/kg = m²/s²", "Dividing by kg/m³ is the same as multiplying by m³/kg. The kilograms cancel, along with one meter.", "What is left when we divide this by kg/m³?"],
    ["m²/s² = (m/s)²", "That's meters per second, squared, so our number really is the square of a speed."],
  ], "So there's a speed hidden in the springiness of air. The units can't tell us what it's the speed of, though. That has to come out of the calculation."),
  work("From a pressure to a push", ["Now for link three. A slice of air gets pushed on both faces, and if the pressures are equal, the pushes cancel. But if the pressure drops as you go to the right, the push from the left wins and the slice speeds up to the right. We want to know by how much. The slice is Δx thick, each face has an area A, and this time the slope is the slope of the pressure along x.", PUSHES], [
    ["Push from the left: pressure at the left face × A", "Pressure is the push on each square meter, so we multiply by the area to get the whole push. The right face works the same way, but that push goes to the left.", point("left", "right")],
    ["Pressure at the right = pressure at the left + slope × Δx", "This is the same reasoning we used for the shift in link one. We only need the slope of the extra pressure, because the normal 100,000 pascals are the same everywhere.", point("pressure", "+drop")],
    ["Force = −slope × Δx × A", "When we subtract the two pushes, only the difference is left. The sign works out too: if the pressure drops to the right, the slope is negative and the force is positive, which means it points to the right.", "Take the push from the left minus the push from the right. What is left?", point("left", "right", "+force")],
    ["Force = −slope × volume", "The thickness Δx times the area is the volume of the slice.", point("slice", "force")],
    ["Mass = ρ × volume", "To use Newton's law we also need the mass, and density is the mass of each cubic meter.", point("slice")],
    ["ρ × volume × acceleration = −slope × volume", "This is mass × acceleration = force. The volume appears on both sides, so it cancels, and it doesn't matter how big a slice we chose."],
    ["ρ × acceleration = −slope", "The size of the slice is gone, so this holds for the air at every place."],
  ], "That's link three, and all it says is that air accelerates toward lower pressure."),
  read("The whole ring",
    "Here are all three links together. Link one says that uneven motion makes crowds:",
    "extra density = −ρ × ∂s/∂x",
    "Link two says that crowds make pressure:",
    "extra pressure = c² × extra density",
    "And link three says that uneven pressure makes the air move:",
    "ρ × ∂²s/∂t² = −∂(extra pressure)/∂x",
    "The last one is the equation we just found, written in symbols. We've already seen that ∂s/∂t is the speed of the air. ∂²s/∂t² is how fast that speed changes, so it's the acceleration.",
    "There's no more physics to add. Everything a sound does follows from these three lines, and the rest is putting them together."),
  work("Work one through", ["Before we do that in general, let's go around the ring once with numbers. We take a very loud sound and a slice of air 1 cm thick. Its left face has been pushed to the right by 0.0000005 m, and its right face to the left by the same amount, so the slice is squeezed from both sides.", CROWDED], [
    ["0.0000005 + 0.0000005 = 0.000001 m thinner", "We start with link one. Both faces have moved inward, so the two shifts add up.", point("left", "right", "+now")],
    ["0.000001/0.01 = 1/10,000", "The slice was 0.01 m thick, so it has lost one part in 10,000. In symbols, ∂s/∂x is −1/10,000.", point("rest", "now")],
    ["extra density = 1.2/10,000 = 0.00012 kg/m³", "The density goes up by the same share, and a cubic meter of normal air has a mass of 1.2 kg.", "The density goes up by the same share. How much is that?", point("now")],
    ["extra pressure = 340 × 340 × 0.00012 = 13.9 Pa", "Link two needs c, which we haven't worked out yet. If our suspicion is right and it's the speed of sound, we can borrow the measured value, 340 m/s."],
    ["13.9/0.2 = 69 Pa for each meter", "Link three needs the slope of the pressure. Let's say the pressure is back to normal 20 cm farther on, so it drops by 13.9 Pa in 0.2 m."],
    ["Force on a cubic meter: 69 N", "The force is the slope times the volume, and it points away from the squeezed place."],
    ["69/1.2 = 58 m/s in every second", "Acceleration is force divided by mass. A falling stone gains 9.8 m/s every second, so this is six times as much."],
  ], "A squeeze of one part in 10,000 sounds like nothing, and yet it makes the air accelerate six times as fast as a falling stone."),
  read("Then why doesn't the air fly off?",
    "With an acceleration like that, you'd expect a gale. But the wave keeps moving, and very soon the push points the other way.",
    "We can work out how soon. In the drawing, one full wave goes from a peak down to normal, down to the thinnest place, back up to normal, and up to the next peak. Those are four equal pieces, and we said the first is 0.2 m long. So the whole wave is 0.8 m long, and 340 ÷ 0.8 = 425 of them go by every second.",
    FOUR_PIECES,
    "Each wave that goes by pushes the air both ways, forward on the front side of the squeeze and backward on its back side, as the orange arrows show. So the air is pushed in one direction for only about a thousandth of a second before the push reverses.",
    "In that short a time even a strong push doesn't get the air very far. It never ends up more than about a hundredth of a millimeter from where it started."),
  work("Going deeper: how far does the air get?", ["Where does that hundredth of a millimeter come from? In a steady note, the air swings back and forth like a block on a spring, here 425 times a second. For any swing like that we know that greatest acceleration = ω² × greatest distance."], [
    ["ω = 2π × 425 = 2,670 a second", "ω is 2π times the number of swings per second."],
    ["greatest distance = greatest acceleration/ω²", "We want the distance, so we divide both sides of the rule by ω²."],
    ["Greatest acceleration: 1.57 × 58 = 91 m/s in every second", "Our 58 was only an average over the quarter wave from the peak to normal pressure. The curve is flat at the peak and steepest where it crosses normal. A cosine falls from 1 to 0 over π/2 = 1.57 radians, but at its steepest it falls by 1 in a single radian, so its greatest slope is 1.57 times the average."],
    ["91/(2,670 × 2,670) = 0.000013 m", "That's 0.013 mm, or about a hundredth of a millimeter.", "Now put the numbers in. How far does the air get?"],
  ]),
  work("The wave equation", ["Now let's join the three links in general. Right now they involve three things that change: the shift, the density and the pressure. We'd like one law that contains only the shift s, so we'll get rid of the density first and then the pressure."], [
    ["extra pressure = c² × extra density", "We start from link two."],
    ["extra pressure = −c² ρ × ∂s/∂x", "Link one tells us what the extra density is, so we put that in, and the density is gone."],
    ["Slope of the extra pressure = −c² ρ × ∂²s/∂x²", "c² and ρ are the same everywhere, so only ∂s/∂x changes along the pipe. Its slope is the slope of a slope, written ∂²s/∂x², and it tells us how strongly the curve of s bends.", "Link three needs the slope of this along x. Which parts are fixed numbers?"],
    ["ρ × ∂²s/∂t² = c² ρ × ∂²s/∂x²", "Link three says that ρ × ∂²s/∂t² is minus the slope of the pressure, and the two minus signs cancel."],
    ["∂²s/∂t² = c² × ∂²s/∂x²", "Finally ρ cancels as well, and s is the only changing thing left."],
  ], "This is called the wave equation. The left side is the acceleration of the air, and the right side is c² times the bend in the curve of its shifts."),
  read("What the equation says",
    "The equation says that the air accelerates wherever the curve of its shifts is bent, and the sharper the bend, the greater the acceleration.",
    "Let's see what a bend looks like in numbers. On the left of the drawing, three neighboring places have shifts of 0, 1 and 0. The curve goes up by 1 and then down by 1, so its slope changes from 1 to −1, and the bend is −2. That's a bump. The acceleration is negative, so the middle is pushed back down toward its neighbors. On the right the shifts are 1, 0 and 1. The slope goes from −1 to 1, the bend is 2, and the middle is pushed up. So bumps get pushed down and hollows get pushed up.",
    { kind: "pair", names: ["A bump", "A hollow"], left: bend([0, 1, 0], ["slope\n1", "slope\n−1"]), right: bend([1, 0, 1], ["slope\n−1", "slope\n1"]),
      alt: "On the left a bump: the shifts 0, 1 and 0. The slope is 1 and then −1, and an arrow pushes the middle down. On the right a hollow: the shifts 1, 0 and 1. The slope is −1 and then 1, and an arrow pushes the middle up." },
    "Just remember that the bump is in the graph, not in the pipe. A bump means that some air has moved farther to the right than its neighbors, and pushing it down means pushing that air back to the left."),
  read("Why sound runs and ink does not",
    "A bend also came up when we watched ink spread in water. In that case the bend set how fast the amount of ink at a place changed. Once a bump had flattened out, there was no bend, so nothing moved anymore. The left side of the drawing shows this, with the start dotted and a later moment in orange.",
    "In sound, the bend sets the acceleration instead. By the time a bump has flattened out there's no push left, but the air is still moving, so it overshoots and the bump becomes a hollow, as you can see on the right. Then the hollow gets pushed up, overshoots, and becomes a bump again. That's why ink just fades away while sound keeps going.",
    INK_AND_SOUND,
    "And air isn't the only thing that behaves like this. A guitar string, a vibrating steel rod and light in empty space all obey the same equation, with other quantities in the place of s."),
  ask("At one moment, the curve of the shift s has a stretch that is a straight, slanted line. What does the air on that stretch do?", 1, [["It speeds up, since it has been moved out of its place", "That would be true if each bit of air were attached to its place by a spring. It isn't. Only its neighbors push on it."], ["It keeps whatever speed it has", "Right. A straight line has no bend, so there's no acceleration. You can also see it from the links: an even slope means the air is crowded by the same amount all along the stretch, so the pressure is the same on both sides of every slice."], ["It is at rest", "Without a bend there's no acceleration, but that only means the speed doesn't change. The air could still be moving."]]),
  read("Any shape will do",
    "So what kinds of motion does this equation allow? We've seen that a squeeze travels, so let's try a shape that simply slides to the right at a speed c. We write it s = F(x − c t).",
    "Here F is a picture of the shape, and the number in the parentheses tells you where on the picture to look. Suppose the picture has its peak at 0. Then you'll find the peak wherever x − c t = 0, which is at x = c t. After one second it's at c, after two seconds it's at 2 c, and so on. The whole shape moves along with it, as in the drawing.",
    SLIDES,
    "F can be any smooth shape you like, whether it's a single thump, a word or a whole chord. So far, though, we've only written down a shape that slides. We still have to find out whether the law of sound allows it, so let's put it into the equation."),
  work("Does it obey the law?", ["The wave equation compares the acceleration in time with the bend along x, so we need both of those for s = F(x − c t). Each time, we ask how much the number in the parentheses changes and then what that does to F.", WAITING], [
    ["A step dx along x: x − c t grows by dx", "We're holding the time still, so c t doesn't change.", point("now", "place")],
    ["∂s/∂x = slope of F", "F changes by its slope times dx. Dividing by dx leaves just the slope.", point("now", "place")],
    ["∂²s/∂x² = bend of F", "Doing the same thing again gives the slope of the slope, and that's the bend."],
    ["A wait of dt: x − c t shrinks by c dt", "Now we stay at one place and let a moment dt go by. In the drawing, the dotted curve shows that the shape has slid to the right by c dt.", "Now x stands still and the time runs. What happens to x − c t?", point("+later", "+slide")],
    ["∂s/∂t = −c × slope of F", "F changes by its slope times −c dt, and dividing by dt leaves a factor of −c. The drawing shows why there's a minus sign: at our place the curve slopes upward, so when the shape slides to the right, the height there drops.", point("+drop", "slide", "place")],
    ["∂²s/∂t² = c² × (bend of F)", "Taking the rate of change in time once more brings out another −c, and (−c) × (−c) is c²."],
    ["∂²s/∂t² = c² × ∂²s/∂x²", "The bend of F is the same thing as ∂²s/∂x², so this is exactly the wave equation."],
  ], "It works, and we never had to say what shape F was. Any shape can travel through the air."),
  read("One speed for everything",
    "Could the shape slide at some other speed v instead? Then we'd get −v each time we took the rate of change in time, and the acceleration would be v² times the bend. But the law says it's c² times the bend, so v has to be c.",
    "That tells us what c is. When we wrote link two, c² was just a number for how springy the air is. Now it turns out that c is the speed of sound, so once we know how springy air is, we know how fast sound travels through it.",
    "It also settles the question about the band. High notes and low notes, sharp clicks and smooth hums all travel at the same speed, and they keep their shape as they go. If you stand a distance x away, you hear exactly what was played, only later by the time x/c. That's why the drum and the flute arrive together.",
    "A shape can travel to the left just as well. We write that G(x + c t), where the plus sign brings out a factor of c instead of −c, and squaring it gives c² again."),
  read("Why waves pass through each other",
    "We said at the start that waves pass through each other and add up. Now we can see why. Suppose you have two sounds that each obey the wave equation, and you add their shifts at every place. The acceleration of the sum is the sum of the two accelerations, and the bend of the sum is the sum of the two bends. Each acceleration is c² times its own bend, so the total acceleration is c² times the total bend. That means the sum obeys the law too.",
    "This works because s only appears by itself in the equation and is never squared. If the law contained s², two waves with sizes 1 and 2 would give 1² + 2² = 5 separately, but 3² = 9 together, and adding them wouldn't work anymore.",
    "So each wave travels as if the other one weren't there. That's how you can follow a conversation across the table while other people's voices are crossing right through it."),
  work("Two speeds in one sound", ["There are really two speeds in a sound wave. The pattern travels at c, but how fast does the air itself move? We can find out by taking a wave that goes to the right, s = F(x − c t)."], [
    ["Speed of the air = ∂s/∂t", "The shift s tells us how far a bit of air is from its place, so the rate at which s changes is the speed of that air."],
    ["Speed of the air = −c × ∂s/∂x", "We just found that ∂s/∂t is −c times the slope of F, and the slope of F is ∂s/∂x."],
    ["−∂s/∂x = extra density/ρ", "This is link one divided by ρ. It's the share by which the air is squeezed.", "What does link one say about the slope with a minus sign?"],
    ["speed of the air = c × (extra density/ρ)", "So the air moves at the speed of sound times the share by which it's squeezed."],
    ["340/1,000,000 = 0.00034 m/s", "Suppose a sound squeezes the air by one part in a million. Then the air moves at a millionth of the speed of sound, which is a third of a millimeter per second."],
  ], "That's why a sound can cross a field in a moment without anyone feeling a wind."),
  work("Going deeper: how far does the air move when you talk?", ["Earlier we said that the air moves by about 15 millionths of a millimeter when someone talks. Now we can work that out, starting from the extra pressure of 0.02 Pa."], [
    ["share = (extra pressure)/(c² ρ)", "Link two gives us the extra density if we divide the extra pressure by c². Dividing by ρ as well gives the share by which the air is squeezed."],
    ["0.02/(340 × 340 × 1.2) = 0.000000144", "So talking squeezes the air by about one part in 7 million."],
    ["Speed of the air: 340 × 0.000000144 = 0.000049 m/s", "This is the rule we just found. It comes to a twentieth of a millimeter per second."],
    ["ω = 2π × 500 = 3,140 a second", "A voice contains many different frequencies. We'll take 500 vibrations a second as a typical one."],
    ["0.000049/3,140 = 0.0000000156 m", "In a swing, the greatest speed is ω times the greatest distance, so we divide the speed by ω.", "For a swing, greatest speed = ω × greatest distance. How far does the air get?"],
  ], "That's 15.6 millionths of a millimeter. An atom is about 0.15 millionths of a millimeter wide, so this is about a hundred atoms. The faintest sound has a thousand times less pressure, which makes the distance a tenth of an atom. For the higher notes, where your ear is most sensitive, it's even less, because ω is larger."),
  read("Which way does the air go?",
    "Our formula also tells us the direction. In a wave that travels to the right, the speed of the air is positive wherever the extra density is positive. So squeezed air moves to the right, along with the wave, and thin air moves to the left, against it.",
    "In a wave that travels to the left, everything is mirrored. The shift is G(x + c t), so we get +c instead of −c, and squeezed air moves to the left. Either way, squeezed air moves in the same direction as its wave, as the orange arrows in the drawing show.",
    TWO_WAYS,
    "This clears up something that may have bothered you from the start. Squeezed air pushes in both directions, so why doesn't the squeeze run back toward the speaker too? It does push backward, but the air in the squeeze is already moving forward. All the backward push does is slow that air down, and it comes to rest just as the squeeze has gone by."),
  number("A very loud sound squeezes the air by 1 part in 10,000. Sound goes at 340 m/s. How fast does the air itself move at the peak, in centimeters per second?", 3.4, "cm/s", "The speed of the air is the speed of sound times the share by which it's squeezed. A meter is 100 centimeters.", "340 ÷ 10,000 = 0.034 m/s, which is 3.4 cm/s. That's about how fast a beetle crawls, inside a wave that crosses a football field in a third of a second."),
  graph("Two squeezes meet", "One squeeze comes from the left and another from the right. Run the time and watch them cross. Then set the size of the second one to −1, so that it's a thinning instead of a squeeze.", "passing", "They pile up when they meet, and then each one carries on as if nothing had happened. With −1 something stranger happens: for an instant the pressure is the same everywhere, and the sound seems to be gone. Yet a moment later both waves are back."),
  ask("A squeeze and an equal thinning meet, and for an instant the pressure is normal everywhere. How can they come out again?", 2, [["The energy is stored outside the pipe for a moment", "The energy never leaves the air. But squeezing isn't the only way air can hold energy."], ["They bounce off each other like balls", "They pass right through. If you give them different sizes in the graph, you can see which is which afterward."], ["The air there is still moving", "Right. A squeeze traveling right and a thinning traveling left both move the air to the right, so where the pressures cancel, the speeds add up. At that instant all the energy is in the motion, and the moving air goes on to build both waves again."]]),
  read("Newton's try",
    "Now we can go after the number itself. We know that sound travels at the speed c, and that c² tells us how much the pressure rises when the density rises a little. So to predict the speed of sound, all we need to know is how springy air is. Isaac Newton saw this and worked it out in 1687.",
    "In today's language, his reasoning uses the gas law, P = n k T. If you squeeze air to twice its density and keep the temperature the same, there are twice as many molecules in each cubic meter. They hit the walls twice as often, each one just as hard as before, so the pressure doubles.",
    "Small squeezes work the same way: 1 percent more density gives 1 percent more pressure. Let's see what speed that leads to."),
  work("Newton's number", ["Let P be the normal pressure of the air and ρ its normal density. We squeeze the air by 1 percent at a constant temperature and work out what c² has to be."], [
    ["Extra density = 0.01 ρ", "That's what squeezing by 1 percent means."],
    ["Extra pressure = 0.01 P", "According to the gas law, the pressure goes up by 1 percent too."],
    ["c² = 0.01 P/(0.01 ρ) = P/ρ", "Link two says that c² is the extra pressure divided by the extra density. The 0.01 cancels, so any other small squeeze would give the same answer.", "c² is the extra pressure divided by the extra density. What cancels?"],
    ["101,000/1.2 = 84,000 m²/s²", "Normal air pressure is about 101,000 pascals, and at 20 °C a cubic meter of air has a mass of about 1.2 kilograms."],
    ["c = √84,000 = 290 m/s", "We take the square root to get from c² to c."],
    ["290/343 = 0.85", "At 20 °C sound really travels at 343 m/s, so Newton's answer is 15 percent too low."],
  ], "That's impressive for someone who only used the pressure and the density of air, but it isn't right. As measurements got better, Newton saw the gap too, and he tried to explain it with a guess about the size of the air particles. That guess was wrong. The real reason was found more than a hundred years later by Pierre-Simon Laplace."),
  ask("Real sound is faster, so the air in it must push back harder than Newton thought. What could he have left out?", 2, [["The weight of the air above, which presses on it", "That's already included. It's what gives the air its pressure P."], ["The push that the speaker gives at the start", "A stronger push makes the sound louder, but not faster. The speed is set by the air."], ["A quick squeeze also warms the air", "Right. It's like the bicycle pump in the lesson on gases, and warm air pushes harder than cool air."]]),
  read("No time to cool",
    "Newton's mistake was in the words “at a constant temperature”. When you squeeze air quickly, it heats up, as you'll notice if you pump up a bicycle tire. The squeezed air in a sound wave gets a tiny bit warmer too, so it pushes back harder than Newton thought.",
    "But couldn't that heat leak away into the cooler air nearby? If it did, the temperature would stay the same and Newton would be right after all. So we have to ask how much time there is. The coolest air is half a wavelength away, where the air is thinnest, and the heat has only half a vibration to get there. After that the two places have switched roles.",
    "For a note with 1,000 vibrations a second, the heat would have to travel 17 centimeters in half a thousandth of a second. In that time it only gets about a tenth of a millimeter, so it practically stays where it is.",
    WARMTH,
    "You might think that a deep note would give the heat a better chance, because each vibration takes longer. But then the wave is longer too, and heat is hopeless at long distances. With ten times the time it only gets about three times as far, while it has ten times as far to go. So for deep notes the heat has even less of a chance."),
  work("Going deeper: how far can the warmth get?", ["Heat spreads through air in the same way a smell does, carried by molecules that wander around. In the lesson on diffusion we found width² = 2 D t, and for heat in still air D is about 20 square millimeters per second. Let's take a note of 1,000 vibrations a second."], [
    ["Half a vibration: 0.0005 s", "One vibration takes a thousandth of a second, and the heat has half of that."],
    ["Half a wavelength: 0.34/2 = 0.17 m", "The wavelength is 340/1,000 = 0.34 m, so the nearest cool place is 17 centimeters away."],
    ["2 × 20 × 0.0005 = 0.02 mm²", "This is 2 D t, which gives the square of the distance the heat spreads in that time."],
    ["√0.02 = 0.14 mm", "So the heat gets about a tenth of a millimeter, when it would need to go 170 millimeters."],
    ["At 100 vibrations: √(2 × 20 × 0.005) = 0.45 mm", "A deeper note gives the heat ten times as long, but because of the square root it only gets about three times as far.", "Does a deep note leave the heat enough time?"],
    ["At 100 vibrations it must go 1.7 m", "The wave is ten times as long too. So now the heat gets less than half a millimeter out of 1,700, which is an even smaller share than before."],
  ], "So in every sound we can hear, the squeezed air keeps its heat."),
  work("Laplace's number", ["In the lesson on gases we found what happens when no heat gets in or out: P V^γ stays the same, where V is the volume and γ (gamma) is a number that's 1.4 for air. Let's squeeze the air by 1 percent again, but quickly this time."], [
    ["One percent less volume, γ percent more pressure", "That's what the law gives for small changes."],
    ["Pressure goes as density to the power γ", "This is the same law in terms of density. One percent less volume means one percent more density, so the pressure goes up by 1.4 percent instead of 1."],
    ["1.4 percent = 1 from crowding + 0.4 from warming", "Newton had the first part. The other 0.4 percent is there because the temperature goes up by 0.4 percent, which is about 1.2 degrees for a squeeze this big. Even a very loud sound squeezes the air a hundred times less than that and warms it by only a hundredth of a degree.", "Where do the 1 and the 0.4 come from?"],
    ["c² = γ × 0.01 P/(0.01 ρ)", "For the same extra density, we now get γ times the extra pressure Newton had."],
    ["c² = γ P/ρ", "The 0.01 cancels, just as it did before."],
    ["√1.4 = 1.183, and 290 × 1.183 = 343 m/s", "Since c² is 1.4 times larger, c is larger by the square root of 1.4. And 343 m/s is exactly what we measure."],
  ], "So we've done what we set out to do, and calculated the speed of sound without timing one. All it took was the pressure of the air, its density and γ. We also learned something nobody could feel or see: the air in a sound wave warms up and cools down with every vibration. If it didn't, sound would be 15 percent slower."),
  graph("Try other gases", "On average, air molecules are 29 times as heavy as a hydrogen atom. Helium atoms are only 4 times as heavy, and their γ is 1.67. For carbon dioxide the numbers are 44 and about 1.3. Compare the speed of sound in each gas, and then change the temperature.", "soundspeed", "Sound goes almost three times as fast in helium as in air, and slower in carbon dioxide. In every gas it goes faster when it's warm, and Newton's line is always too low. This is also why your voice sounds like a duck when you breathe in helium. Your throat and mouth strengthen certain wavelengths, and when sound goes faster, those same wavelengths belong to higher frequencies. The note your vocal cords make hardly changes."),
  read("As fast as the news can go",
    "Why does sound in air go at a few hundred meters per second, and not a few thousand? Think about how a layer of air finds out that its neighbor has been squeezed. It can't feel anything until the news arrives, and that happens when molecules from the squeezed layer fly over and hit the ones in the next.",
    "So a sound can hardly go faster than the molecules that carry it, and we'd expect the two speeds to be related. The formula c² = γ P/ρ doesn't show that, because it only talks about the air as a whole. We need to look inside it and see what the pressure and the density are made of."),
  work("Sound against molecules", ["To compare the two speeds, we'll write c² = γ P/ρ in terms of single molecules. Let n be the number of molecules in each cubic meter and m the mass of each one. T is the absolute temperature, and k is Boltzmann's constant, which turns a temperature into an energy."], [
    ["P = n k T and ρ = n m", "The first is the gas law. The second says that the mass in a cubic meter is the number of molecules times the mass of each."],
    ["P/ρ = k T/m", "Both contain n, so it cancels when we divide.", "Divide one by the other. What cancels?"],
    ["c = √(γ k T/m)", "Now we put that into c² = γ P/ρ and take the square root. This is the speed of sound in any gas."],
    ["½ m v² = 3/2 k T", "For the speed of the molecules, we use their average energy from the lesson on gases."],
    ["v = √(3 k T/m)", "Solving for v gives us their typical speed."],
    ["c/v = √(γ/3)", "Both formulas contain k T/m, so it cancels and only a plain number is left. For air it's √(1.4/3) = 0.68."],
    ["0.68 × 500 = 340 m/s", "The molecules in air have a typical speed of about 500 m/s, so sound should go at about 340. It does."],
  ], "So sound travels about two thirds as fast as the molecules do. It makes sense that it's slower, because the molecules fly in all directions and only a few of them happen to be going straight ahead."),
  read("What does not matter",
    "The interesting thing about c = √(γ k T/m) is what isn't in it. There's no pressure and no density, only the temperature and the kind of gas.",
    "How can the pressure not matter? Imagine pumping twice as much air into the pipe at the same temperature. The air pushes back twice as hard, which should make sound faster. But there's also twice as much mass to move, which should make it slower. The two effects cancel exactly.",
    "The size of s isn't in the formula either, so a shout doesn't travel any faster than a whisper. That's true as long as the squeezes are tiny, which we assumed in links one and two."),
  work("A cold day, a warm day, and helium", ["Once we know the speed of sound in one case, the formula gives us all the others, because we only need to ask what has changed. We'll start from 343 m/s, the speed in air at 20 °C."], [
    ["20 °C is 293 K, −20 °C is 253 K", "The formula needs the absolute temperature, which starts at −273 °C, so we add 273."],
    ["343 × √(253/293) = 319 m/s", "In air only T changes, and c goes as the square root of T. So this is the speed on a day at −20 °C."],
    ["343 × √(303/293) = 349 m/s", "And this is a day at 30 °C. Warm weather makes sound faster, but not by much."],
    ["Helium: 29/4 = 7.25 and 1.67/1.4 = 1.19", "A helium atom is 7.25 times lighter than an average air molecule, and γ is 1.19 times larger. Both of these make c² larger.", "What is different in helium?"],
    ["343 × √(7.25 × 1.19) = 1,007 m/s", "The square root comes to 2.94, so sound is almost three times as fast as in air, as you saw in the graph."],
  ], "That's where the duck voice comes from. The frequency is the speed divided by the wavelength, so in helium the frequencies that your throat and mouth strengthen are almost three times as high."),
  number("At 300 K, sound in air goes at 347 m/s. At what temperature, in kelvin, would it go twice as fast? (Suppose γ stays the same.)", 1200, "K", "The speed goes as the square root of the temperature.", "To double the speed you need 2 × 2 = 4 times the temperature, and 4 × 300 = 1,200 K."),
  ask("What happens to the speed of sound if you climb to where the air is thinner but just as warm?", 0, [["It stays the same", "Right. The thinner air pushes back less, but there's also less of it to move."], ["It drops, as there is less air", "Thinner air does push back less, but it's also lighter by the same factor."], ["It rises, as there is less in the way", "There's less mass to move, but the air also pushes back less, by the same factor."]]),
  read("Where the simple story ends",
    "We made two assumptions along the way, and both of them can fail.",
    "We assumed that the sound was weak. In a very strong one, near an explosion for example, the squeezed parts are noticeably hotter and the air in them is already rushing forward, so they run ahead of the rest and the wave changes its shape. There's a later lesson about that.",
    "We also assumed that the wave was long. If it's no longer than the distance a molecule flies between collisions, there aren't any lumps of air to push on each other, and the sound dies out right away. We can work out how high a note that would be by dividing 340 meters per second by 70 millionths of a millimeter. In normal air it comes to a few billion vibrations a second, far beyond anything we can hear."),
  read("Not only air",
    "The three links don't care that we were talking about air. In any gas or liquid, c² tells you how much the pressure rises when the density rises a little. So the speed of sound always depends on two things, how stiff the material is and how heavy it is.",
    "Water is 800 times as dense as air, so you might expect sound to crawl through it. But water is so hard to squeeze that sound goes through it at almost 1,500 m/s. In a steel rod it's about 5,000 m/s, and there the stiffness against stretching does the job of the pressure.",
    "Light follows the same wave equation without any material at all. In light, it's the electric and magnetic fields that do the waving."),
  work("Going deeper: how stiff is water?", ["If water is 800 times as dense as air and sound still goes through it at 1,500 m/s, water must be very stiff. Let's find out how stiff."], [
    ["extra pressure = c² × extra density", "Link two holds for water too, so we can squeeze both of them by one percent and compare."],
    ["Air: 343 × 343 × 0.012 = 1,400 Pa", "One percent of 1.2 kg/m³ is 0.012 kg/m³. The pressure goes up by 1,400 pascals, which is the 1.4 percent we found before."],
    ["Water: 1,500 × 1,500 × 10 = 22,500,000 Pa", "A cubic meter of water has a mass of 1,000 kg, and one percent of that is 10 kg. This is more than 200 times the normal pressure of the air.", "And water, with 1,000 kg in a cubic meter?"],
    ["22,500,000/1,400 = 16,000", "So it takes 16,000 times as much pressure to squeeze water by one percent as it takes for air."],
    ["16,000/800 = 20, and √20 = 4.5", "Water is 16,000 times as stiff but only 800 times as dense, so c² is 20 times larger and c is about 4.5 times larger. That's how we get from 343 to about 1,500."],
  ]),
  read("Out in the open",
    "All this time we've kept the sound in a pipe. Out in the open, the sound from a small source spreads out in all directions, over larger and larger spheres.",
    "If you go twice as far away, the sphere has 2 × 2 = 4 times the surface. In the drawing, whatever goes through one window near the source has to cover four such windows farther out. So your ear gets a quarter of the energy. The energy goes as the square of the pressure, so the pressure is cut in half, because ½ × ½ is ¼. In a pipe the sound can't spread out like that, which is why a voice carries so far through a long tube.",
    { kind: "spread", labels: { near: "near", far: "twice as far" } },
    "Spreading makes a sound weaker, but it doesn't change its speed. And two sounds in the open still pass through each other and add up. In the next lesson we'll listen to what that does when the two notes are almost the same."),
], ["A sound is a squeeze that travels through the air. The air itself only moves back and forth a tiny bit.", "Loudness is measured in decibels, and 10 times the pressure adds 20 decibels.", "When air moves unevenly it gets crowded, crowded air has more pressure, and uneven pressure makes the air move. Together these give the wave equation, ∂²s/∂t² = c² ∂²s/∂x².", "Any shape can travel, and all notes travel at the same speed. The air itself moves much more slowly than the pattern does. Waves pass through each other and add up.", "The speed of sound is given by c² = γ P/ρ. Newton left out the warming, so his answer was 15 percent too low.", "In terms of molecules, c = √(γ k T/m). The speed depends on the temperature and the kind of gas but not on the pressure, and it's about two thirds of the speed of the molecules."]);
