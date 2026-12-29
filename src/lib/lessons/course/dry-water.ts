import type { Of, Part, Sketch, Tone } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

// The drawings of this lesson, computed from the numbers and laws of its text. x runs with the stream and y up.
type Place = [number, number];
type Free = Of<"free">;
const RAD = Math.PI / 180;
const count = (n: number) => Array.from({ length: n }, (_, i) => i);
const steps = (from: number, to: number, n: number) => count(n + 1).map((i) => from + ((to - from) * i) / n);
const polar = (r: number, degrees: number): Place => [r * Math.cos(degrees * RAD), r * Math.sin(degrees * RAD)];
/** A place beside a post, with the angle counted from its front, up over the top. */
const fromFront = (r: number, degrees: number): Place => polar(r, 180 - degrees);
const box = (x0: number, y0: number, x1: number, y1: number): Place[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Where a rising function reaches a value. */
const solve = (f: (y: number) => number, value: number, low: number, high: number) => { for (let i = 0; i < 45; i++) { const y = (low + high) / 2; if (f(y) < value) low = y; else high = y; } return low; };
/** Drawings of many equal parts are described by their sentence alone, not part by part. */
const told = (sketch: Sketch): Sketch => {
  const halves = sketch.kind === "pair" ? [sketch.left, sketch.right].map((half, i) => (half.kind === "free" ? `${sketch.names?.[i]}: ${half.shows}.` : "")) : sketch.kind === "free" ? [`${sketch.shows}.`] : [];
  return { ...sketch, alt: [...halves, ...(sketch.rough ? [`(${sketch.rough})`] : [])].join(" ") };
};

/** Water from a tap, falling freely. Lengths in units of 5 cm. It starts at 0.5 m/s, and the same amount passes every height. */
const tap = (drop: number, later: boolean): Free => {
  const speed = (y: number) => Math.sqrt(0.25 + 20 * 0.05 * y), half = (y: number) => 0.42 * Math.sqrt(0.5 / speed(y)), edge = steps(0, 4.4, 20);
  return { kind: "free", shows: later ? "The same stream, with the same shape. The marked drop is farther down now, and its arrow is longer" : "A stream of water that falls from a tap and gets thinner on its way down. A marked drop near the top has a short arrow down, its speed", parts: [
    { line: [[-1.5, 0.75], [0.5, 0.75], [0.5, 0], [-0.5, 0], [-0.5, 0.3], [-1.5, 0.3]], closed: true, fill: true, tone: "quiet", name: "tap" }, { line: [...edge.map((y): Place => [half(y), -y]), ...[...edge].reverse().map((y): Place => [-half(y), -y])], closed: true, fill: true, tone: "blue", weight: "thin", name: "water" }, { ground: [[-1.5, -4.4], [1.5, -4.4]] },
    { arrow: [[0.75, -drop], [0.75, -drop - speed(drop) * 0.6]], tone: "orange", label: later ? "faster" : "slow", side: "right", name: "speed" }, { dot: [0, -drop], tone: "orange", size: 1.7, name: "drop" },
  ] };
};

/** Between the circles of radius 1 and 2, one radian wide. An arrow is as long as the water runs in a sixth of a second. */
const slice = (outer: number, inner: number, shows: string): Free => {
  const [from, to] = [90 - 0.5 / RAD, 90 + 0.5 / RAD], arc = (r: number, a: number, b: number) => steps(a, b, 16).map((d) => polar(r, d));
  const water = (r: number, at: number, speed: number, name: string): Part => ({ arc: [0, 0], r: at, from: 90 - speed / 12 / at / RAD, to: 90 + speed / 12 / at / RAD, tip: true, tone: "orange", weight: "normal", label: String(speed), side: r > 1 ? "above" : "below", name });
  return { kind: "free", shows, parts: [
    { line: [...arc(2, from, to), ...arc(1, to, from)], closed: true, fill: true, tone: "gold", name: "loop" }, ...[from, to].map((d): Part => ({ line: [[0, 0], polar(1, d)], dash: true, tone: "quiet" })), { dot: [0, 0], name: "middle" }, { line: arc(2, from, to), tone: "gold", weight: "thick", name: "outer" }, { line: arc(1, from, to), tone: "gold", weight: "thick", name: "inner" },
    water(2, 2.18, outer, "outer"), water(1, 0.82, inner, "inner"), { text: "2 long", at: [0, 1.8], tone: "gold", name: "outer" }, { text: "1 long", at: [0, 1.2], tone: "gold", name: "inner" },
  ] };
};

/** A bundle of streamlines that gets narrower on its way up: the middle line and the half width at each place along it. */
const bundle = (u: number, side: number): Place => { const s = Math.min(1, Math.max(0, u)), soft = s * s * (3 - 2 * s); return [8 * u, 1.9 * soft + side * (0.85 - 0.35 * soft)]; };
const stretch = (from: number, to: number): Place[] => [...steps(from, to, 24).map((u) => bundle(u, 1)), ...steps(to, from, 24).map((u) => bundle(u, -1))];
/** The water between the two ends now, and after the time Δt. The piece that has gone in has the same area as the one that has come out. */
const [IN, OUT] = [0.11, (0.11 * 0.85) / 0.5];
const books = (later: boolean): Free => ({ kind: "free", shows: later ? "The same water a moment later. At the first end the piece m is gone, and at the far end a longer and thinner piece m has appeared. In between everything looks as before" : "A bundle of water between two ends. The piece m at the first end is about to move on by v₁ Δt. The water behind it pushes with p₁ A₁, and the water ahead of the far end pushes back with p₂ A₂", parts: [
  { line: stretch(later ? IN : 0, later ? 1 + OUT : 1), closed: true, fill: true, tone: "blue", weight: "thin", name: "bundle" }, { line: later ? stretch(1, 1 + OUT) : stretch(0, IN), closed: true, fill: true, tone: "orange", label: "m", name: later ? "out" : "in" },
  ...([-1, 1].map((side) => ({ line: steps(-0.16, 1.3, 40).map((u) => bundle(u, side)), dash: true, tone: "quiet", name: "walls" })) satisfies Part[]),
  ...(later ? [{ span: [bundle(1, -1), bundle(1 + OUT, -1)], away: -12, label: "v₂ Δt", side: "below", name: "way out" }] : [{ arrow: [[-1.5, 0], [0, 0]], tone: "purple", name: "push" }, { text: "p₁ A₁", at: [-0.85, 1.32], tone: "purple", name: "push" }, { arrow: [[9.5, 1.9], [8, 1.9]], tone: "purple", name: "push back" }, { text: "p₂ A₂", at: [8.85, 2.87], tone: "purple", name: "push back" }, { span: [bundle(0, -1), bundle(IN, -1)], away: -12, label: "v₁ Δt", side: "below", name: "way in" }]) satisfies Part[],
] });

/** Three jets out of a tank in which the water stands 1.6 m high. All lengths in meters. */
const jet = (d: number, name: string, tone: Tone): Part[] => { const far = 2 * Math.sqrt(d * (1.6 - d)); return [{ line: steps(0, far, 24).map((x): Place => [x, 1.6 - d - (x * x) / (4 * d)]), tone, name }, { dot: [0, 1.6 - d], tone, name }]; };

/** The pressure around a post, counted from that of the calm stream: 1 − 4 sin² θ. */
const pressures: Part[] = steps(0, 345, 23).filter((a) => a % 180 !== 30 && a % 180 !== 150).map((a): Part => { const p = 1 - 4 * Math.sin(a * RAD) ** 2, near = fromFront(1.04, a), far = fromFront(1.04 + 0.36 * Math.abs(p), a); return p > 0 ? { arrow: [far, near], tone: "blue", weight: "thin", name: "high" } : { arrow: [near, far], tone: "orange", weight: "thin", name: "low" }; });

/** Streamlines past a post of radius 1. The circling adds `extra` times the stream at its surface, with the stream above and against it below. */
const aroundPost = (extra: number, wide: number, starts: number[]): Part[] => {
  const amount = (x: number, y: number) => { const r2 = x * x + y * y; return y * (1 - 1 / r2) + (extra / 2) * Math.log(r2); };
  return starts.map((start): Part => {
    const c = amount(-wide, start), above = c > 0;
    return { line: steps(-wide, wide, 100).map((x): Place => { const rim = x * x < 1 ? Math.sqrt(1 - x * x) + 1e-6 : 0; return [x, solve((y) => amount(x, y), c, above ? (rim || -4) : -4, above ? 4 : (rim ? -rim : 4))]; }), tone: "blue", weight: "thin", name: "lines" };
  });
};

/** A wing with a sharp back edge, made from a circle, and the flow that leaves this edge smoothly. */
const wing: Free = (() => {
  type C = Place;
  const mul = ([a, b]: C, [c, d]: C): C => [a * c - b * d, a * d + b * c], div = ([a, b]: C, [c, d]: C): C => { const n = c * c + d * d; return [(a * c + b * d) / n, (b * c - a * d) / n]; }, plus = (a: C, b: C, k = 1): C => [a[0] + k * b[0], a[1] + k * b[1]];
  const middle: C = [-0.09, 0.1], R = Math.hypot(1 - middle[0], middle[1]), tilt = 6 * RAD, round = 2 * R * Math.sin(tilt + Math.asin(middle[1] / R));
  const toWing = (p: C): C => plus(p, div([1, 0], p)), slope = (p: C): C => plus([1, 0], div([1, 0], mul(p, p)), -1), level = (p: C) => mul(p, [Math.cos(tilt), -Math.sin(tilt)]);
  /** The step in the plane of the circle that goes with a unit of time on the wing. */
  const go = (p: C): C => { const q = plus(p, middle, -1), w = plus(plus([Math.cos(tilt), -Math.sin(tilt)], div([R * R * Math.cos(tilt), R * R * Math.sin(tilt)], mul(q, q)), -1), div([0, round], q)), s = slope(p), v = div(w, s); return div([v[0], -v[1]], s); };
  const line = (start: number): Place[] => {
    let p = mul([-3.4, start], [Math.cos(tilt), Math.sin(tilt)]); const all = [p];
    for (let i = 0; i < 900 && level(toWing(p))[0] < 3.4; i++) { const h = 0.012, a = go(p), b = go(plus(p, a, h / 2)); p = plus(p, b, h); if (i % 12 === 0) all.push(p); }
    return all.map((q) => level(toWing(q)));
  };
  return { kind: "free", shows: "A wing in a stream from the left. Its front is round and its back edge is sharp. The streamlines above it are crowded, those below are far apart, and both leave the sharp edge smoothly, a little downward", parts: [
    ...[-1.7, -1.35, -1, -0.68, -0.4, -0.1, 0.2, 0.55, 0.95].map((start): Part => ({ line: line(start), tone: "blue", weight: "thin", name: "lines" })),
    { line: steps(0, 354, 59).map((a) => level(toWing(plus(middle, polar(R, a + Math.atan2(-middle[1], 1 - middle[0]) / RAD))))), closed: true, fill: true, tone: "gold", name: "wing" },
  ] };
})();

/** A short turning rod of water. Its volume and Ω times its cross section stay the same when it gets `long` times as long. */
const rod = (long: number): Free => {
  const r = 0.85 / Math.sqrt(long);
  return { kind: "free", shows: long > 1 ? "The same rod, three times as long, with a third of the cross section. Its arrow Ω is three times as long" : "A short, thick rod of water that turns about its upright axle. An arrow Ω stands on it", view: { turn: 0, lift: 20 }, parts: [
    { line: [[r, 0, long], ...steps(0, -180, 24).map((d): [number, number, number] => [...polar(r, d), 0]), [-r, 0, long], ...steps(180, 0, 24).map((d): [number, number, number] => [...polar(r, d), long])], closed: true, fill: true, tone: "blue", name: "rod" }, { circle: [0, 0, long], r, around: [0, 0, 1], tone: "blue", name: "rod" },
    { arc: [0, 0, long / 2], r, from: 195, to: 345, around: [0, 0, 1], tip: true, tone: "gold", weight: "normal", name: "spin" }, { arrow: [[0, 0, long], [0, 0, long + 0.55 * long]], tone: "orange", label: "Ω", side: "above", name: "Ω" },
  ] };
};

/** One drawing for each screen that has one, in their order. */
const board = {
  holdsOrNot: told({ kind: "pair", names: ["A solid", "A fluid"], rough: "The lean of the solid is drawn much too large. Dotted: before.",
      left: { kind: "free", shows: "A block on a table. A push to the right on its top makes it lean a little, and it holds", parts: [
        { ground: [[-0.3, 0], [3, 0]] }, { line: [[0, 0], [2, 0], [2.2, 1.6], [0.2, 1.6]], closed: true, fill: true, tone: "gold", name: "solid" }, { line: box(0, 0, 2, 1.6), closed: true, dash: true, tone: "ink", name: "before" }, { arrow: [[0.55, 1.85], [1.85, 1.85]], tone: "orange", weight: "thick", name: "push" }, { text: "holds", at: [1.1, 0.8], tone: "gold", name: "solid" },
      ] },
      right: { kind: "free", shows: "A fluid under the same push. Its layers slide over each other, the upper ones farther, and they go on sliding", parts: [
        { ground: [[-0.3, 0], [3.6, 0]] }, ...count(4).map((i): Part => ({ line: box(0.1 + 0.4 * i, 0.4 * i, 2.1 + 0.4 * i, 0.4 * i + 0.4), closed: true, fill: true, tone: "blue", weight: "thin", name: "layers" })), { line: box(0, 0, 2, 1.6), closed: true, dash: true, tone: "ink", name: "before" }, { arrow: [[1.65, 1.85], [2.95, 1.85]], tone: "orange", weight: "thick", name: "push" },
      ] } }),
  wedge: { kind: "free", shows: "A tiny wedge of water with an upright face 3 tall on the left, a level face below, and a slanted face 5 long. The water pushes straight at each face: to the right at the upright one, upward at the level one, and down to the left at the slanted one. Of this last push, 3/5 points to the left", points: { M: [2, 1.5], P: [3.35, 3.3], Q: [2, 3.3] }, parts: [
      { line: [[0, 0], [4, 0], [0, 3]], closed: true, fill: true, tone: "blue", weight: "thin", name: "wedge" }, { line: [[0, 3], [0, 0]], tone: "blue", weight: "thick", label: "3", side: "right", name: "upright" }, { line: [[0, 3], [4, 0]], tone: "gold", weight: "thick", name: "slanted" }, { text: "5", at: [2.95, 1.2], tone: "gold", name: "slanted" },
      { arrow: [[-1.35, 1.5], [0, 1.5]], tone: "orange", name: "push on the upright face" }, { text: "3 p₁", at: [-0.78, 1.88], tone: "orange", name: "push on the upright face" }, { arrow: "P M", tone: "orange", label: "5 p₂", side: "right", name: "push on the slanted face" }, { arrow: [[2, -1.8], [2, 0]], tone: "quiet", name: "push from below" },
      { arrow: "P Q", tone: "purple", label: "3/5 of it", side: "above", name: "sideways" }, { line: "Q M", dash: true, tone: "quiet", name: "sideways" },
    ] },
  column: { kind: "free", shows: "An upright column of water in a pool, with the height h from the surface down. The air pushes on its top with p₀. Its weight ρ g h pulls it down. The water below pushes up on its bottom with p, as strongly as both together", parts: [
      { line: box(-3.4, -5.6, 3.4, 0), closed: true, fill: true, tone: "blue", weight: "none", name: "pool" }, { line: [[-3.4, 0], [3.4, 0]], tone: "blue", name: "pool" }, { line: box(-0.65, -3, 0.65, 0), closed: true, fill: true, tone: "gold", name: "column" }, { span: [[-0.65, 0], [-0.65, -3]], away: -16, label: "h", side: "left", tone: "ink", name: "h" },
      { arrow: [[0, 1.05], [0, 0]], tone: "purple", label: "p₀", side: "right", name: "p₀" }, { arrow: [[0, -0.75], [0, -2.25]], tone: "orange", name: "weight" }, { text: "ρ g h", at: [1.45, -1.5], tone: "orange", name: "weight" }, { arrow: [[0, -5.55], [0, -3]], label: "p", side: "right", name: "p" }, { text: "1 m²", at: [1.45, -3], name: "p" },
    ] },
  tinyBox: { kind: "pair", names: ["Pressure alone", "At rest"],
      left: { kind: "free", shows: "A tiny box of water. The push on its left face is a bit stronger than the push on its right face. What is left over, −∇p, points to the right", parts: [
        { line: box(-0.6, -0.6, 0.6, 0.6), closed: true, fill: true, tone: "blue", name: "box" }, { arrow: [[-1.9, 0], [-0.6, 0]], tone: "orange", name: "pushes" }, { arrow: [[1.4, 0], [0.6, 0]], tone: "orange", name: "pushes" }, { arrow: [[-0.25, -1.05], [0.25, -1.05]], tone: "purple", label: "−∇p", side: "below", name: "left over" },
      ] },
      right: { kind: "free", shows: "The same box in a pool at rest. The pressure pushes it up with −∇p, and its weight −ρ ∇φ pulls it down just as strongly", parts: [
        { line: box(-0.6, -0.6, 0.6, 0.6), closed: true, fill: true, tone: "blue", name: "box" }, { arrow: [[0, 0.6], [0, 1.7]], tone: "purple", label: "−∇p", side: "right", name: "up" }, { arrow: [[0, -0.6], [0, -1.7]], tone: "gold", label: "−ρ ∇φ", side: "right", name: "down" },
      ] } },
  plugs: { kind: "pipe", widths: [2, 1], labels: { v1: "" }, alt: "Water flows to the right through a pipe that gets half as wide. Two outlined plugs show what goes past in one second: a thick short one, as long as v₁, in the wide part, and a thin one, twice as long, in the narrow part. Both hold the same amount of water. The narrow part has the area A₂, the wide one A₁", also: [
      { line: box(1.5, -1.5, 2.26, 1.5), closed: true, tone: "purple", weight: "thick", name: "plugs" }, { line: box(5.9, -0.75, 7.42, 0.75), closed: true, tone: "purple", weight: "thick", name: "plugs" }, { text: "v₁", at: [2.75, 0], tone: "orange", name: "v1" },
    ] },
  river: told({ kind: "free", shows: "A river seen from above that gets narrower to the right. At many places an arrow shows how fast the water there runs, and which way. The arrows are short near the banks, longer in the middle, and longest where the river is narrow", parts: (() => {
      const half = (x: number) => 1.55 - 0.32 * (1 + Math.tanh(1.1 * (x - 3.6))), lean = (x: number) => (half(x + 0.01) - half(x - 0.01)) / 0.02, bank = (side: number) => steps(-0.3, 7.6, 40).map((x): Place => [x, side * half(x)]);
      return [
        { line: [...bank(1), ...bank(-1).reverse()], closed: true, fill: true, tone: "blue", weight: "none", name: "river" }, ...[1, -1].map((side): Part => ({ line: bank(side), tone: "gold", weight: "thick", name: "banks" })),
        ...[0, 1.7, 3.4, 4.9].flatMap((x, i) => [-0.78, -0.4, 0, 0.4, 0.78].map((f): Part => { const [y, long] = [f * half(x), (1.55 * (1 - f * f)) / half(x)]; return { arrow: [[x, y], [x + long, y + long * f * lean(x)]], tone: "orange", weight: "thin", name: "arrows", ...(i === 3 && f === 0 && { label: "v", side: "right" }) }; })),
      ];
    })() }),
  tap: told({ kind: "pair", names: ["Now", "A moment later"], left: tap(0.35, false), right: tap(2.3, true) }),
  ride: { kind: "free", shows: "A drop at one place with the speed 3 m/s, and 0.03 m farther on, where the water is faster by 0.06 m/s", rough: "The extra speed is drawn ten times too large.", parts: [
      { line: [[-0.4, 0], [6.6, 0]], tone: "quiet", weight: "thin", name: "x" }, { dot: [0, 0], tone: "blue", size: 2, name: "here" }, { arrow: [[0, 1], [3, 1]], tone: "blue", label: "3 m/s", side: "above", name: "here" }, { line: [[0, 0], [0, 1]], dash: true, tone: "quiet" },
      { arrow: [[0.3, 0], [3.3, 0]], tone: "purple", weight: "thin", label: "0.03 m", side: "below", name: "way" }, { dot: [3.6, 0], tone: "blue", size: 2, name: "there" }, { line: [[3.6, 0], [3.6, 1]], dash: true, tone: "quiet", name: "there" }, { line: [[3.6, 1], [6.6, 1]], tone: "blue", weight: "thick", name: "there" }, { arrow: [[6.6, 1], [7.2, 1]], tone: "orange", name: "more" }, { text: "+ 0.06 m/s", at: [6.2, 1.5], tone: "orange", name: "more" },
    ] },
  oneLoop: { kind: "pair", names: ["1/r whirl", "Bucket"], left: slice(3, 6, "A piece of a ring between the circles of radius 1 and 2. The water runs at 3 along the outer side and at 6 along the inner side, both counterclockwise"), right: slice(12, 6, "The same piece in a turning bucket. The water runs at 12 along the outer side and at 6 along the inner side") },
  rides: { kind: "pair", names: ["Carousel", "Big wheel"],
      left: { kind: "free", shows: "A carousel seen from above, turning counterclockwise. The horse on the right faces north, the one at the top west, the one on the left south", parts: [
        { circle: [0, 0], r: 1, tone: "quiet", name: "way" }, { arc: [0, 0], r: 0.45, from: 20, to: 160, tip: true, tone: "quiet", name: "way" }, ...count(4).map((i): Part => { const [x, y] = polar(1, 90 * i), [u, v] = polar(0.36, 90 * i + 90); return { arrow: [[x - u, y - v], [x + u, y + v]], tone: "orange", weight: "thick", name: "horses" }; }),
        { text: "north", at: [1.28, 0.86], name: "horses" }, { text: "west", at: [0, 1.42], name: "horses" }, { text: "south", at: [-1.28, -0.86], name: "horses" },
      ] },
      right: { kind: "free", shows: "A big wheel seen from the side, turning counterclockwise. In all four cabins the arrow points up", parts: [
        { circle: [0, 0], r: 1, tone: "quiet", name: "way" }, { arc: [0, 0], r: 0.45, from: 20, to: 160, tip: true, tone: "quiet", name: "way" }, ...count(4).map((i): Part => { const [x, y] = polar(1, 90 * i); return { arrow: [[x, y - 0.36], [x, y + 0.36]], tone: "orange", weight: "thick", name: "cabins" }; }),
      ] } },
  inBucket: { kind: "free", shows: "A turning bucket seen from above, with a drop at its right side that moves up the page with the speed v. From the drop the arrow Ω × v points inward, 2 ω² r long. The arrow ½ ∇(v²) points outward and is half as long. Together they point inward and are ω² r long", points: { P: [2, 0] }, parts: [
      { circle: [0, 0], r: 2, fill: true, tone: "blue", weight: "thin", name: "bucket" }, { dot: [0, 0], name: "middle" }, { arc: [0, 0], r: 0.5, from: 200, to: 340, tip: true, tone: "blue", label: "ω", side: "below", name: "bucket" }, { arrow: ["P", [2, 1.3]], tone: "blue", label: "v", side: "right", name: "v" },
      { arrow: ["P", [0.4, 0]], tone: "orange", name: "Ω × v" }, { text: "Ω × v", at: [1.05, 0.32], tone: "orange", name: "Ω × v" }, { arrow: ["P", [2.8, 0]], tone: "purple", label: "½ ∇(v²)", side: "right", name: "½ ∇(v²)" }, { arrow: [[2, -0.75], [1.2, -0.75]], weight: "thick", name: "together" }, { text: "together", at: [0.8, -1.18], name: "together" }, { line: ["P", [2, -0.75]], dash: true, tone: "quiet" }, { dot: "P", size: 1.6, name: "drop" },
    ] },
  bundle: told({ kind: "free", shows: "Streamlines that run to the right and upward and come closer together. A bundle of them is colored. At its start it is wide, with the area A₁, the speed v₁ and the pressure p₁. At its end it is narrow, with the area A₂, a longer arrow v₂ and the pressure p₂", parts: [
      { line: stretch(0, 1), closed: true, fill: true, tone: "blue", weight: "none", name: "bundle" }, ...[-2.1, -1, 1, 2.1].map((side): Part => ({ line: steps(-0.14, 1.12, 40).map((u) => bundle(u, side)), tone: "blue", weight: Math.abs(side) === 1 ? "normal" : "thin", name: "lines" })),
      ...[0, 1].map((u): Part => ({ line: [bundle(u, -1), bundle(u, 1)], tone: "gold", weight: "thick", name: "ends" })), { arrow: [[0.35, 0.25], [1.35, 0.25]], tone: "orange", label: "v₁", side: "right", name: "v₁" }, { arrow: [[8.2, 1.9], [9.9, 1.9]], tone: "orange", label: "v₂", side: "right", name: "v₂" }, { text: "A₁, p₁", at: [-1.0, 0], tone: "gold", name: "ends" }, { text: "A₂, p₂", at: [6.95, 1.9], tone: "gold", name: "ends" },
    ] }),
  books: told({ kind: "pair", stacked: true, names: ["At the start", "After the time Δt"], left: books(false), right: books(true) }),
  openTubes: { kind: "pipe", widths: [3, 1], show: ["v1", "v2", "wide", "narrow"], labels: { v1: "", v2: "", wide: "A", narrow: "A/3" }, rough: "The pipe is drawn much too thick for its tubes.", alt: "Water runs through a level pipe that narrows to one third of its area. The arrow of its speed is 2 m/s long in the wide part and 6 m/s in the narrow part. An open tube stands upright on each part. In the second one the water stands 1.6 m lower", also: [
      { text: "2 m/s", at: [3.15, 0], tone: "orange", name: "v1" }, { text: "6 m/s", at: [7.6, -0.95], tone: "orange", name: "v2" },
      ...([[2.7, 1.5], [7.9, 0.5]] as Place[]).flatMap(([x, y], i): Part[] => [{ line: box(x - 0.22, y - 0.05, x + 0.22, i ? 2.3 : 4.1), closed: true, fill: true, tone: "blue", weight: "none", name: "tubes" }, ...[-0.22, 0.22].map((side): Part => ({ line: [[x + side, y], [x + side, 4.7]], name: "tubes" })), { line: [[x - 0.22, i ? 2.3 : 4.1], [x + 0.22, i ? 2.3 : 4.1]], tone: "blue", weight: "thick", name: "tubes" }]),
      { line: [[2.92, 4.1], [8.6, 4.1]], dash: true, tone: "quiet", name: "drop" }, { span: [[7.9, 2.3], [7.9, 4.1]], away: -42, label: "1.6 m", side: "right", tone: "orange", name: "drop" },
    ] },
  hole: { kind: "free", shows: "A big tank of water with a small hole near the bottom of its right side, at the depth h below the surface. A dotted streamline leads from the surface down to the hole and out into the jet, which leaves with the speed v. At the surface and in the jet the pressure is that of the air", parts: [
      { line: box(-4, 0, 0, 4), closed: true, fill: true, tone: "blue", weight: "none", name: "water" }, { line: [[-4, 4.6], [-4, 0], [0, 0], [0, 0.72]], weight: "thick", name: "tank" }, { line: [[0, 1.0], [0, 4.6]], weight: "thick", name: "tank" }, { line: [[-4, 4], [0, 4]], tone: "blue", name: "surface" },
      { line: [...steps(0, 1.9, 12).map((x): Place => [x, 0.95 - 0.19 * x * x]), ...steps(1.9, 0, 12).map((x): Place => [x, 0.77 - 0.19 * x * x])], closed: true, fill: true, tone: "blue", weight: "thin", name: "jet" }, { line: [[-2.6, 4], [-2.5, 2.4], [-1.6, 1.25], [0, 0.86]], smooth: true, dash: true, tone: "orange", name: "streamline" },
      { arrow: [[0.1, 0.86], [1.7, 0.86]], tone: "orange", label: "v", side: "above", name: "v" }, { line: [[0, 4], [2.2, 4]], dash: true, tone: "quiet", name: "h" }, { line: [[1.75, 0.86], [2.2, 0.86]], dash: true, tone: "quiet", name: "h" }, { span: [[2.2, 4], [2.2, 0.86]], away: 0, label: "h", side: "right", tone: "ink", name: "h" }, { text: "air", at: [-2.6, 4.45], name: "air" }, { text: "air", at: [2.35, 0.3], name: "air" },
    ] },
  narrowJet: told({ kind: "free", shows: "A close look at a round hole in the wall of a tank. The water comes to it from all sides, also down along the wall, and cannot turn the sharp corner at once. So the jet still gets narrower behind the hole, until its area is 62% of the hole", parts: [
      { line: [[0, 3], [0, 1], [0.35, 0.86], [0.9, 0.8], [3, 0.787], [3, -0.787], [0.9, -0.8], [0.35, -0.86], [0, -1], [0, -3], [-3.6, -3], [-3.6, 3]], closed: true, fill: true, tone: "blue", weight: "none", name: "water" }, ...[1, -1].flatMap((s): Part[] => [
        { line: [[0, s], [0, 3 * s]], weight: "thick", name: "wall" }, { line: [[0, s], [0.12, 0.94 * s], [0.35, 0.86 * s], [0.9, 0.8 * s], [3, 0.787 * s]], smooth: true, tone: "blue", name: "jet" }, { line: [[-0.35, 3 * s], [-0.35, 1.5 * s], [-0.1, 0.9 * s], [0.4, 0.68 * s], [1, 0.63 * s], [3, 0.62 * s]], smooth: true, tone: "blue", weight: "thin", name: "lines" },
        { line: [[-2.3, 3 * s], [-1.35, 1.6 * s], [-0.4, 0.68 * s], [0.4, 0.45 * s], [1.1, 0.41 * s], [3, 0.4 * s]], smooth: true, tone: "blue", weight: "thin", name: "lines" }, { line: [[-3.6, 1.35 * s], [-1.8, 0.62 * s], [-0.5, 0.25 * s], [0.6, 0.18 * s], [3, 0.17 * s]], smooth: true, tone: "blue", weight: "thin", name: "lines" },
      ]), { span: [[0, -1], [0, 1]], away: 0, tone: "orange", name: "hole" }, { text: "hole", at: [0.55, 1.35], tone: "orange", name: "hole" }, { span: [[2.6, -0.787], [2.6, 0.787]], tone: "purple", name: "narrow" }, { text: "62% of\nthe area", at: [2.35, 1.5], tone: "purple", name: "narrow" },
    ] }),
  inwardPipe: { kind: "free", shows: "A tank from the side, with a short pipe that sticks inward from its right wall. Pushes on the two opposite walls cancel. Only across from the mouth of the pipe, with its area A, one push has no partner. It drives a jet to the right, with the area a and the speed v", parts: [
      { line: [[-4, -2.2], [0, -2.2], [0, -0.6], [-1.5, -0.6], [-1.5, 0.6], [0, 0.6], [0, 2.2], [-4, 2.2]], closed: true, fill: true, tone: "blue", weight: "none", name: "water" }, { line: [[0, -0.6], [0, -2.2], [-4, -2.2], [-4, 2.2], [0, 2.2], [0, 0.6]], weight: "thick", name: "tank" }, ...[1, -1].map((s): Part => ({ line: [[0, 0.6 * s], [-1.5, 0.6 * s]], weight: "thick", name: "pipe" })),
      ...[1.75, 1.05, -1.05, -1.75].flatMap((y): Part[] => [{ arrow: [[-4, y], [-3.2, y]], tone: "quiet", weight: "thin", name: "pairs" }, { arrow: [[0, y], [-0.8, y]], tone: "quiet", weight: "thin", name: "pairs" }]), { arrow: [[-4, 0], [-2.7, 0]], tone: "orange", weight: "thick", name: "push" }, { text: "ρ g h × A", at: [-2.95, 0.5], tone: "orange", name: "push" },
      { line: [[-1.5, 0.6], [-1.2, 0.47], [-0.7, 0.424], [2.3, 0.424], [2.3, -0.424], [-0.7, -0.424], [-1.2, -0.47], [-1.5, -0.6]], closed: true, fill: true, tone: "purple", weight: "thin", name: "jet" }, { arrow: [[0.6, 0], [2.3, 0]], tone: "purple", label: "v", side: "right", name: "jet" }, { text: "a", at: [0.33, 0], tone: "purple", name: "jet" }, { span: [[-1.5, -0.6], [-1.5, 0.6]], tone: "orange", name: "A" }, { text: "A", at: [-1.82, 0], tone: "orange", name: "A" },
    ] },
  threeJets: { kind: "free", shows: "A tank in which the water stands 1.6 m high, with three holes one above the other. The jets from the holes at the depths 0.4 m and 1.2 m land at the same spot, 1.39 m away. The jet from the hole halfway down, at 0.8 m, lands 1.6 m away", parts: [
      { line: box(-0.8, 0, 0, 1.6), closed: true, fill: true, tone: "blue", weight: "none", name: "tank" }, { line: [[-0.8, 1.75], [-0.8, 0], [0, 0], [0, 1.75]], weight: "thick", name: "tank" }, { ground: [[-0.95, 0], [1.85, 0]] }, { line: [[-0.8, 1.6], [0, 1.6]], tone: "blue", name: "tank" },
      ...jet(0.4, "first", "orange"), { span: [[0, 1.6], [0, 1.2]], away: 20, label: "d", side: "right", tone: "ink", name: "d" }, { span: [[0, 1.2], [0, 0]], away: -16, label: "1.6 − d", side: "left", tone: "ink", name: "fall" }, ...jet(0.8, "middle", "purple"), ...jet(1.2, "low", "gold"),
      { text: "1.39 m", at: [1.2, -0.2], tone: "orange", name: "first, low" }, { text: "1.6 m", at: [1.72, -0.2], tone: "purple", name: "middle" },
    ] },
  spool: { kind: "free", shows: "A thread spool cut through the middle, with a card close below it. Air goes down through the hole, hits the card and escapes to both sides through the thin gap. A pin in the card keeps it centered. The still air of the room pushes the card up from below", parts: [
      ...[1, -1].map((s): Part => ({ line: [[0.35 * s, 0], [2.2 * s, 0], [2.2 * s, 0.4], [1.2 * s, 0.4], [1.2 * s, 2], [2.2 * s, 2], [2.2 * s, 2.4], [0.35 * s, 2.4]], closed: true, fill: true, tone: "gold", name: "spool" })), { text: "spool", at: [1.72, 1.2], tone: "gold", name: "spool" },
      { line: [[-2.4, -0.44], [2.4, -0.44]], weight: "thick", name: "card" }, { line: [[0, -0.5], [0, 1.1]], name: "card" }, { text: "card", at: [2.95, -0.45], name: "card" },
      ...[1, -1].flatMap((s): Part[] => [{ arrow: [[0.19 * s, 2.95], [0.19 * s, 1.3]], tone: "blue", weight: "thin", name: "down" }, { arrow: [[0.3 * s, -0.19], [1.5 * s, -0.19]], tone: "blue", weight: "thin", name: "gap" }, { arrow: [[1.75 * s, -0.19], [2.35 * s, -0.19]], tone: "blue", weight: "thin", name: "gap" }]),
      ...[-1.6, -0.8, 0, 0.8, 1.6].map((x): Part => ({ arrow: [[x, -1.35], [x, -0.55]], tone: "orange", name: "room" })), { text: "air of the room", at: [0, -1.65], tone: "orange", name: "room" }, { text: "breath", at: [0.95, 2.8], tone: "blue", name: "down" },
    ] },
  post: { kind: "around", labels: { ball: "" }, alt: "Water streams to the right past a round post, seen from its end. The streamlines part in front of it, come close together at its two sides, where the speed is 2 V, and close up again behind it. Front and back look the same. Far away the speed is V", also: [
      ...[1, -1].flatMap((side): Part[] => [{ arrow: [[-0.9, 1.26 * side], [0.9, 1.26 * side]], tone: "orange", name: "sides" }, { text: "2V", at: [0, 0.66 * side], name: "sides" }]), { text: "post", at: [0, 0], name: "ball" }, { arrow: [[-4.45, 2.36], [-3.55, 2.36]], tone: "orange", name: "far" }, { text: "V", at: [-3.25, 2.36], tone: "orange", name: "far" }, ...[-1, 1].map((x): Part => ({ dot: [x, 0], tone: "purple", size: 1.6, name: "at rest" })), { text: "at rest", at: [-2.05, 0], tone: "purple", name: "at rest" }, { text: "at rest", at: [2.05, 0], tone: "purple", name: "at rest" },
    ] },
  squeezedPast: { kind: "free", shows: "The upper half of a round post with the radius a. In front of it a strip of the stream as high as the post is colored: the blocked water, V × a. Straight above the post arrows show the added speed, U at the post and less farther out, as 1/r². The colored area under them is as large as the strip", points: { O: [0, 0] }, parts: [
      { line: [[-4.2, 0], [3.4, 0]], tone: "quiet", weight: "thin" }, { line: [[-1, 0], ...steps(180, 0, 24).map((a) => polar(1, a)), [1, 0]], closed: true, fill: true, tone: "gold", name: "post" }, { arrow: ["O", polar(1, 40)], label: "a", side: "right", name: "post" },
      { line: [[-3.4, 0], [-1.7, 0], [-1.7, 1], [-3.4, 1]], closed: true, fill: true, tone: "orange", weight: "thin", name: "blocked" }, ...[0.2, 0.5, 0.8].map((y): Part => ({ arrow: [[-3.4, y], [-1.7, y]], tone: "orange", weight: "thin", name: "blocked" })), { text: "V", at: [-2.55, 1.28], tone: "orange", name: "blocked" }, { span: [[-3.4, 0], [-3.4, 1]], away: 10, label: "a", side: "left", tone: "ink", name: "blocked" },
      { line: [[0, 1], ...steps(1, 4, 24).map((y): Place => [1.7 / (y * y), y]), [0, 4]], closed: true, fill: true, tone: "purple", weight: "thin", name: "added" }, ...[1.04, 1.3, 1.65, 2.1, 2.7, 3.4].map((y): Part => ({ arrow: [[0, y], [1.7 / (y * y), y]], tone: "purple", weight: "thin", name: "added" })), { text: "U", at: [2, 1.12], tone: "purple", name: "added" }, { text: "U a²/r²", at: [1.45, 2.3], tone: "purple", name: "added" }, { line: ["O", [0, 4]], dash: true, tone: "quiet" },
    ] },
  pressures: told({ kind: "free", shows: "A round post in a stream from the left, with arrows for the pressure on its skin. At the front and at the back equal arrows press on it. At the top and at the bottom long arrows point outward, for there the pressure is lower than far away. The picture is the same when front and back are swapped", parts: [
      { circle: [0, 0], r: 1, fill: true, tone: "gold", label: "post", name: "post" }, ...pressures, { text: "high", at: [-1.95, 0], tone: "blue", name: "high" }, { text: "high", at: [1.95, 0], tone: "blue", name: "high" }, { text: "low", at: [1.2, 1.75], tone: "orange", name: "low" }, { text: "low", at: [1.2, -1.75], tone: "orange", name: "low" }, { arrow: [[-4, 1.2], [-2.9, 1.2]], label: "stream", side: "above", name: "stream" },
    ] }),
  outOfThePipe: { kind: "free", shows: "A long thin pipe full of holes, seen from its end, and a dotted circle around it. A place on the circle is x to the right of the pipe and y above it, at the distance r. There the water runs straight outward with the speed c/r. This arrow and its two parts make a small triangle with the same shape as the large one", points: { O: [0, 0], X: [1.6, 0], P: [1.6, 1.2], Q: [2.72, 1.2], W: [2.72, 2.04] }, parts: [
      { circle: "O", r: 2, dash: true, tone: "quiet", name: "circle" }, ...[100, 160, 220, 280, 340].map((a): Part => ({ arrow: [polar(2, a), polar(3.4, a)], tone: "quiet", weight: "thin", name: "outward" })), { line: "O X", tone: "blue", label: "x", side: "below", name: "large" }, { line: "X P", tone: "gold", label: "y", side: "left", name: "large" }, { line: "O P", label: "r", side: "above", name: "large" },
      { line: "P Q", tone: "blue", name: "small" }, { text: "c x/r²", at: [2.3, 0.86], tone: "blue", name: "small" }, { line: "Q W", tone: "gold", name: "small" }, { text: "c y/r²", at: [3.38, 1.6], tone: "gold", name: "small" }, { arrow: "P W", tone: "orange", name: "small" }, { text: "c/r", at: [1.9, 1.98], tone: "orange", name: "small" }, { dot: "O", size: 2.2, name: "pipe" },
    ] },
  tapAndDrain: told({ kind: "free", shows: "A tap on the left and a drain on the right, a distance d apart, inside a dotted circle for the post. Water runs from the tap to the drain in wide bows. It leaves the tap against the stream, which comes from the left, and beside the post it runs along with the stream", parts: [
      { circle: [0, 0], r: 2.45, dash: true, tone: "gold", name: "post" }, ...[0.7, 1.6].flatMap((c) => [1, -1].flatMap((s): Part[] => { const r = Math.hypot(0.8, c), a = Math.atan2(c, 0.8) / RAD, bow = (from: number, to: number) => steps(from, to, 24).map((d): Place => { const [x, y] = polar(r, d); return [x, s * (y + c)]; }); return [{ arrow: bow(180 + a, 80), tone: "blue", weight: "thin", name: "lines" }, { line: bow(80, -a), tone: "blue", name: "lines" }]; })),
      { arrow: [[-0.8, 0], [0.62, 0]], tone: "blue", weight: "thin", name: "lines" }, { dot: [-0.8, 0], tone: "orange", size: 2.4, name: "tap" }, { dot: [0.8, 0], tone: "purple", size: 2.4, name: "drain" }, { text: "tap", at: [-1.58, 0], tone: "orange", name: "tap" }, { text: "drain", at: [1.78, 0], tone: "purple", name: "drain" }, { span: [[-0.8, 0], [0.8, 0]], away: -20, label: "d", side: "below", tone: "ink", name: "d" },
      ...[2.6, 0, -2.6].map((y): Part => ({ arrow: [[-4.6, y], [-3.4, y]], tone: "quiet", name: "stream" })), { text: "stream", at: [-4, 0.45], name: "stream" },
    ] }),
  onTheSkin: { kind: "free", shows: "The upper half of a round post with the radius a. The angle θ is counted from its front, up over the top. A point on the skin lies a cos θ in front of the middle and a sin θ above it. At the very front the added flow points against the stream V and stops it", points: { O: [0, 0], F: [-1, 0], P: fromFront(1, 50), X: [fromFront(1, 50)[0], 0] }, parts: [
      { line: steps(0, 180, 30).map((a) => polar(1, a)), closed: true, fill: true, tone: "gold", name: "post" }, { line: "O P", label: "a", side: "right", weight: "thick", name: "point" }, { angle: "F O P", label: "θ", name: "point" }, { line: "O X", tone: "purple", weight: "thick", label: "a cos θ", side: "below", name: "point" }, { line: "X P", tone: "blue", weight: "thick", name: "point" }, { text: "a sin θ", at: [-1.3, 0.52], tone: "blue", name: "point" }, { dot: "P", size: 1.6, name: "point" },
      { arrow: [[-2.35, 0.09], [-1.75, 0.09]], tone: "orange", name: "front" }, { text: "V", at: [-2.05, 0.27], tone: "orange", name: "front" }, { arrow: [[-1.05, 0.09], [-1.65, 0.09]], tone: "gold", name: "front" }, { text: "added", at: [-1.5, -0.13], tone: "gold", name: "front" },
    ] },
  alongTheSkin: { kind: "free", shows: "The post with a point on its skin at the angle θ from the front. The arrow v of the water there is at right angles to the line from the middle, so it runs along the skin. Its parts are 2 V sin θ times sin θ along the stream and 2 V sin θ times cos θ upward", points: { O: [0, 0], F: [-1, 0], P: fromFront(1, 50), W: [fromFront(1, 50)[0] + 2 * 0.75 * Math.sin(50 * RAD) ** 2, fromFront(1, 50)[1] + 2 * 0.75 * Math.sin(50 * RAD) * Math.cos(50 * RAD)] }, parts: [
      { circle: "O", r: 1, fill: true, tone: "gold", name: "post" }, { line: "O F", dash: true, tone: "quiet" }, { angle: "F O P", label: "θ", name: "θ" }, { arrow: "O P", name: "from the middle" }, { arrow: "P W", tone: "orange", weight: "thick", label: "v", side: "above", name: "v" }, { angle: "O P W", tone: "ink", name: "right angle" }, { dot: "P", size: 1.4 }, { arrow: [[-2.2, 0], [-1.45, 0]], tone: "blue", label: "V", side: "above", name: "stream" },
    ] },
  twoFlows: told({ kind: "pair", names: ["Two flows", "Together"],
      left: { kind: "free", shows: "A post with arrows above and below it. Above, the stream V and the circling v both point to the right. Below, the stream points to the right and the circling to the left", parts: [
        { circle: [0, 0], r: 1, fill: true, tone: "gold", name: "post" }, ...[1, -1].flatMap((s): Part[] => [{ arrow: [[-0.4 * s, 1.25 * s], [0.4 * s, 1.25 * s]], tone: "orange", name: "circling" }, { arrow: [[-0.9, 1.6 * s], [0.9, 1.6 * s]], tone: "blue", name: "stream" }]), { arc: [0, 0], r: 0.66, from: 150, to: 30, tip: true, tone: "orange", name: "circling" }, { text: "stream", at: [0, 2.05], tone: "blue", name: "stream" }, { text: "circling", at: [0, -0.1], tone: "orange", name: "circling" },
      ] },
      right: { kind: "free", shows: "The two flows added. Above the post the streamlines are crowded and the water is fast, below it they are far apart and it is slow. An arrow for the lift points up", parts: [
        ...aroundPost(0.9, 2.1, [-2.1, -1.65, -1.2, -0.75, -0.3, 0.15, 0.6, 1.05, 1.5, 1.95]), { circle: [0, 0], r: 1, fill: true, tone: "gold", name: "post" }, { arrow: [[0, -0.45], [0, 0.75]], tone: "purple", weight: "thick", name: "lift" }, { text: "lift", at: [0.42, -0.1], tone: "purple", name: "lift" },
      ] } }),
  wing: told(wing),
  liftShare: { kind: "free", shows: "A post, with θ counted from its front. The circling lowers the pressure above, so the skin there is drawn outward, straight away from the middle. Of this arrow the share sin θ points upward. At the same place below, the circling raises the pressure, and an equal arrow presses on the skin from outside, upward too", points: { O: [0, 0], F: [-1, 0], P: fromFront(1, 50), N: fromFront(1.95, 50), U: [fromFront(1, 50)[0], fromFront(1.95, 50)[1]] }, parts: [
      { circle: "O", r: 1, fill: true, tone: "gold", name: "post" }, { line: "F O P", dash: true, tone: "ink", name: "θ" }, { angle: "F O P", label: "θ", name: "θ" }, { arrow: "P N", tone: "orange", name: "above" }, { text: "2 ρ V v sin θ", at: [-2.05, 1.05], tone: "orange", name: "amount" }, { arrow: "P U", tone: "purple", weight: "thick", name: "upward" }, { line: "U N", dash: true, tone: "quiet", name: "upward" }, { text: "× sin θ", at: [0, 1.4], tone: "purple", name: "upward" },
      { arrow: [fromFront(1.95, -50), fromFront(1, -50)], tone: "orange", name: "below" }, { text: "less pressure", at: [1.75, 1.05], name: "above" }, { text: "more pressure", at: [1.75, -1.05], name: "below" },
    ] },
  greatCircle: { kind: "free", shows: "A huge circle with the radius r around a small wing. The stream V comes from the left. On the circle the circling v runs up in front of the wing, along the stream above it, down behind it, and against the stream below. At the angle θ from the front its arrow has a part v sin θ along the stream and a part v cos θ upward", points: { O: [0, 0], F: [-2, 0], P: fromFront(2, 50), W: [fromFront(2, 50)[0] + 1.1 * Math.sin(50 * RAD), fromFront(2, 50)[1] + 1.1 * Math.cos(50 * RAD)], S: [fromFront(2, 50)[0] + 1.1 * Math.sin(50 * RAD), fromFront(2, 50)[1]] }, parts: [
      { circle: "O", r: 2, tone: "quiet", weight: "thin", name: "circle" }, { line: [[-0.3, 0.02], [-0.22, 0.09], [0, 0.1], [0.32, -0.04], [0, -0.01], [-0.22, -0.03]], closed: true, fill: true, smooth: true, tone: "gold", name: "wing" }, { line: "O F", dash: true, tone: "quiet" }, { line: "O P", dash: true, tone: "ink", label: "r", side: "right", name: "point" }, { angle: "F O P", label: "θ", name: "point" },
      ...([[[-2, -0.4], [-2, 0.4]], [[-0.4, 2], [0.4, 2]], [[2, 0.4], [2, -0.4]], [[0.4, -2], [-0.4, -2]]] as Place[][]).map((arrow): Part => ({ arrow, tone: "orange", name: "circling" })), { arrow: "P W", tone: "orange", weight: "thick", name: "point, v" }, { text: "v", at: [-1.15, 2.12], tone: "orange", name: "point, v" }, { line: "P S", tone: "purple", name: "parts" }, { text: "v sin θ", at: [-0.33, 1.3], tone: "purple", name: "parts" }, { line: "S W", tone: "purple", name: "parts" }, { text: "v cos θ", at: [0.18, 1.72], tone: "purple", name: "parts" }, { arrow: [[-3.6, 0], [-2.6, 0]], tone: "blue", label: "V", side: "above", name: "stream" },
    ] },
  farOutSpeed: { kind: "free", shows: "The stream V to the right, and from its tip the slanted arrow of the circling v. Its part v sin θ points along the stream and its part v cos θ upward. The speed is the arrow from the start of V to the tip of v", rough: "The circling v is drawn much too large.", points: { S: [0, 0], A: [3, 0], B: [3 + 1.5 * Math.sin(50 * RAD), 0], C: [3 + 1.5 * Math.sin(50 * RAD), 1.5 * Math.cos(50 * RAD)] }, parts: [
      { line: "A B", tone: "purple", label: "v sin θ", side: "below", name: "parts" }, { line: "B C", tone: "purple", label: "v cos θ", side: "right", name: "parts" }, { angle: "A B C", tone: "quiet" }, { arrow: "S A", tone: "blue", label: "V", side: "below", name: "V" }, { arrow: "S C", weight: "thick", label: "speed", side: "above", name: "speed" }, { arrow: "A C", tone: "orange", name: "v" }, { text: "v", at: [3.76, 0.3], tone: "orange", name: "v" },
    ] },
  inAndOut: { kind: "free", shows: "The great circle with the wing in its middle. On the left the air comes in through the circle on a slant upward. On the right it goes out on a slant downward", rough: "The slant is drawn much too large.", parts: [
      { circle: [0, 0], r: 2, tone: "quiet", weight: "thin", name: "circle" }, { line: [[-0.3, 0.02], [-0.22, 0.09], [0, 0.1], [0.32, -0.04], [0, -0.01], [-0.22, -0.03]], closed: true, fill: true, smooth: true, tone: "gold", name: "wing" },
      ...[-35, 0, 35, 145, 180, 215].map((a): Part => { const [x, y] = fromFront(2, a), [u, v] = [1.15 + 0.42 * Math.sin(a * RAD), 0.42 * Math.cos(a * RAD)], front = x < 0; return { arrow: front ? [[x - u, y - v], [x, y]] : [[x, y], [x + u, y + v]], tone: front ? "orange" : "blue", name: front ? "in" : "out" }; }),
      { text: "comes in,\nrising", at: [-0.95, 0.75], tone: "orange", name: "in" }, { text: "goes out,\nsinking", at: [0.95, -0.75], tone: "blue", name: "out" },
    ] },
  spiral: { kind: "free", shows: "A drain seen from above. A piece of water moves toward it on a spiral. At half the distance from the middle its arrow of speed is twice as long", points: { O: [0, 0] }, parts: ((): Part[] => {
      // Once around brings the water to half the distance. The arrows lie along the spiral.
      const at = (d: number): Place => polar(2 * 2 ** (-d / 360), d - 160), along = (d: number, long: number): Place[] => { const [x, y] = at(d), [u, v] = at(d + 0.5), l = Math.hypot(u - x, v - y); return [[x, y], [x + ((u - x) / l) * long, y + ((v - y) / l) * long]]; };
      return [{ line: steps(-30, 840, 145).map(at), tone: "blue", name: "spiral" }, { dot: "O", size: 2, label: "drain", side: "above", name: "drain" }, ...([[0, "v"], [360, "2 v"]] as const).flatMap(([d, fast], i): Part[] => [{ line: ["O", at(d)], dash: true, tone: "ink", name: i ? "near" : "far" }, { dot: at(d), tone: "orange", size: 1.8, name: i ? "near" : "far" }, { arrow: along(d, 0.8 * (i + 1)), tone: "orange", label: fast, name: i ? "near" : "far", side: i ? "right" : "left" }])];
    })() },
  stretchedRod: told({ kind: "pair", names: ["Before", "Stretched"], left: rod(1), right: rod(3) }),
  smokeRing: { kind: "free", shows: "A ring of smoke, cut through from the side. At its upper cut the water turns counterclockwise, at its lower cut clockwise. So on the inside both blow to the right, and the whole ring moves to the right", parts: [
      { circle: [0, 0], r: [0.55, 1.5], dash: true, tone: "quiet", name: "ring" }, ...[1, -1].flatMap((s): Part[] => [{ dot: [0, 1.5 * s], tone: "gold", size: 2.6, name: "ring" }, ...[0.42, 0.78].map((r): Part => ({ arc: [0, 1.5 * s], r, from: s * 100, to: s * 400, tip: true, tone: "blue", weight: r > 0.5 ? "thin" : "normal", name: "whirls" }))]),
      ...[0.3, 0, -0.3].map((y): Part => ({ arrow: [[-1.1, y], [1.1, y]], tone: "blue", name: "through" })), { arrow: [[1.7, 0], [3.5, 0]], tone: "orange", weight: "thick", label: "the ring", side: "above", name: "moves" },
    ] },
  paintedLine: { kind: "free", shows: "A short painted arrow s on the water, from one drop to another. The first drop moves by v. The second moves by a little more. So a moment later the arrow s between them is longer and points in a slightly different direction", points: { T: [0, 0], P: [1.5, 0.5], T2: [2.7, -0.35], P2: [5, 0.85], Q: [4.2, 0.15] }, parts: [
      { arrow: "T P", tone: "orange", weight: "thick", label: "s", side: "above", name: "before" }, { arrow: "T T2", tone: "blue", label: "v", side: "below", name: "tail" }, { arrow: "P Q", tone: "blue", label: "v", side: "above", name: "tip" }, { arrow: "Q P2", tone: "purple", name: "change" }, { text: "(s · ∇) v", at: [5.25, 0.3], tone: "purple", name: "change" },
      { line: "T2 Q", dash: true, tone: "quiet", name: "before" }, { arrow: "T2 P2", tone: "orange", weight: "thick", name: "after" }, { text: "s later", at: [3.95, -0.32], tone: "orange", name: "after" }, ...["T", "P", "T2", "P2"].map((dot): Part => ({ dot, size: 1.4, name: "drops" })),
    ] },
} satisfies Record<string, Sketch>;

export const LESSON = lesson("dry-water", "Water without friction", "Why does pressure drop where water runs fast?", "Learn why pressure grows with depth, how to write Newton's law for flowing water, Bernoulli's principle, what makes a wing lift and a drain whirl, and what is missing from ideal water.", 145, [
  read("What makes a fluid a fluid?",
    "How does an airplane weighing hundreds of tons stay up on nothing but air? And why does a hole open up in the water above a bathtub drain? Both come down to how the pressure in a fluid changes when the fluid moves. That's what we want to work out, but first we need to know what pressure is when nothing moves.",
    "Put a brick on a table and push its top gently sideways. The brick leans by an amount too small to see, and then it holds. Try the same thing with a puddle of water and the top layer just slides away. Even something as thick as honey gives way if you wait. That's what makes something a fluid, whether it's a liquid or a gas: it can't hold out against a steady sideways push.",
    board.holdsOrNot,
    "So if a fluid is at rest, there can't be any sideways pushes in it, or some part of it would still be sliding. The only push left is the one straight into a surface. The strength of that push on each square meter is the pressure p, measured in newtons per square meter, or pascals (Pa). The air around you has a pressure of about 100,000 Pa."),
  work("The same in every direction", ["If all the pushes are straight into surfaces, then at any one spot the pressure has to be the same in every direction. To see why, imagine a tiny wedge of water at rest. We can ignore its weight if we make it small enough, because the weight goes with the volume, and volume shrinks faster than surface. So the pushes on its faces have to balance on their own. Let's say the wedge is 3 tall with a slanted face 5 long, and look only at the sideways pushes.", board.wedge], [
    ["Upright face: 3 p₁, to the right", "The push is pressure times area. If the wedge is 1 unit wide, the upright face has an area of 3, and we'll call the pressure on it p₁.", point("upright", "push on the upright face")],
    ["Slanted face: 5 p₂, of which 3/5 points to the left", "This push goes straight into the slant, so it points partly down and partly left. The face rises 3 for every 5 along it, and because the push is at right angles to the face, that same 3/5 is the part of it that goes sideways.", point("slanted", "push on the slanted face", "+sideways")],
    ["3 p₁ = 3 p₂, so p₁ = p₂", "The push from below is straight up, so it can't help sideways. The other two have to cancel, or the wedge would start to move.", "5 p₂ times 3/5 is 3 p₂. What does the balance say about p₁ and p₂?", point("push on the upright face", "sideways", "push from below")],
  ], "Any other tilt gives the same result. A longer slanted face catches more push, but a smaller share of it goes sideways, and the two effects cancel exactly. That's why a diver's ears hurt the same no matter which way she turns her head."),
  read("Water at rest",
    "Her ears do hurt more the deeper she goes, though, and we can find out how much more. In your mind, mark off a column of water that goes from the surface down to a depth h, with a bottom of one square meter. It's the gold one in the drawing. The column isn't falling, so the water underneath must be holding it up, along with the air pressing down on top.",
    board.column,
    "The column has a volume of h cubic meters, so its weight is ρ g h. Here ρ (rho) is the density, which for water is 1,000 kg per cubic meter, and g is the pull of gravity on each kilogram, about 10 newtons. Add the pressure of the air on top, p₀, and you get the pressure at depth h:",
    "p = p₀ + ρ g h",
    "Notice that the shape of the container isn't in there. At the same depth, a thin pipe and a wide lake have the same pressure. If they didn't, you could connect them down there, and water would run from one to the other forever with nothing to drive it."),
  number("At a depth of 30 m, how much pressure does the water add to the pressure of the air? Take g = 10 and give it in kilopascals (1 kPa = 1,000 Pa).", 300, "kPa", "It's ρ g h, with ρ = 1,000 kg/m³. Then divide by 1,000.", "1,000 × 10 × 30 = 300,000 Pa, or 300 kPa. That's three times the pressure of the whole atmosphere, and the diver feels it on top of the atmosphere's own."),
  read("The balance at every point",
    "A tall column works fine for water at rest, but once the water flows we'll need a rule for each tiny piece of it. So take a tiny box of fluid. If the pressure on its left face is a bit higher than on its right face, the box gets pushed to the right. In the lesson on sound we found how strongly: the force on each cubic meter is the slope of the pressure, with a minus sign. For all three directions at once we write it as −∇p. The gradient ∇p points toward where the pressure rises fastest, and the minus sign is there because fluid gets pushed the other way, from high pressure to low.",
    board.tinyBox,
    "Gravity pulls on the box too. We can write its force on each cubic meter as −ρ ∇φ, where φ (phi) is the potential energy of each kilogram, g times the height. If the fluid is at rest, the two forces cancel:",
    "−∇p − ρ ∇φ = 0",
    "When the density is the same everywhere, this says that the sum p + ρ φ has no slope in any direction, so it has the same value throughout the pool. Go down by h and ρ φ drops by ρ g h, so p has to rise by ρ g h. That's the column again, but now we have it as a law for every point.",
    "In the atmosphere the density gets smaller as you go up, so you have to add up the weight in thin layers. In each layer, though, the balance is the same."),
  ask("A room has a warm wall on the left and a cold wall on the right. Warm air is lighter. Can the air in this room stay at rest?", 2, [
    ["Yes, if you leave it alone for long enough", "Waiting doesn't help as long as one wall stays warmer. There's no pressure that can balance the weight on both sides of the room at once."],
    ["Yes, because air is too light to matter", "Air doesn't weigh much, but it doesn't take much to get it moving, either."],
    ["No, it must circulate", "Right. The cold air is heavier, so going up, the pressure drops faster on the cold side than on the warm side. If the two sides balance at the floor, they can't also balance at the ceiling. So the air rises along the warm wall and sinks along the cold one. A fluid can only rest if its density is the same all along each level. Sea breezes start this way, with warm land on one side and cool water on the other."],
  ]),
  read("How do you describe a river?",
    "Now let's get the water moving. If you throw a ball, you can describe its motion by saying where it is at each moment. A river isn't in one place, so that won't work. Instead, we pick every point in the river and say how fast the water there is going, and in which direction. That gives us an arrow v at each point, which makes v a field, just like the electric field. It can change from moment to moment, too.",
    board.river,
    "In the drawing you can see the water moving slowly near the banks, faster in the middle, and fastest where the river narrows. Along with v we need the pressure p and the density ρ at each point. Then the question is what laws these three have to obey."),
  read("Water does not vanish",
    "The first law is just bookkeeping: water doesn't appear or disappear. The mass flowing through each square meter in a second is ρ v. If more of it flows out of a tiny box than flows in, there must be less and less left inside:",
    "∇ · (ρ v) = −∂ρ/∂t",
    "The left side, the divergence, is the net outflow from each cubic meter. The right side is how fast the density there is dropping. The curly ∂/∂t means that we stay at one fixed place and watch what changes with time.",
    "Luckily, water is very hard to squeeze, so its density hardly changes at all. Even air acts that way as long as it moves much slower than sound. Around a car going 30 m/s, the density changes by less than one percent. So we'll take ρ to be constant. Then the right side is zero, we can divide by ρ, and all that's left is what's called the equation of continuity:",
    "∇ · v = 0",
    board.plugs,
    "Whatever flows in has to flow out. In a pipe, the water that passes in one second is a plug as long as v, with a volume of area times v. The two purple plugs in the drawing must have the same volume, so A₁ v₁ = A₂ v₂. Where the pipe is narrow, the water has to go faster."),
  number("Water moves at 2 m/s in a pipe. The pipe narrows to one third of its area. How fast is it there, in m/s?", 6, "m/s", "The same amount of water has to get through each second.", "2 × 3 = 6 m/s. It's the same thing you do when you put your thumb over part of a garden hose."),
  read("Newton's law for water",
    "That tells us how the water flows, but not what makes it do that. For that we need Newton's law, force equals mass times acceleration. One cubic meter of fluid has a mass of ρ, so",
    "ρ × acceleration = −∇p − ρ ∇φ + f",
    "The forces are pressure, gravity, and f, the friction between neighboring layers of fluid as they slide past each other. That last one makes the problem much harder, so for this whole lesson we're going to leave it out and pretend that water has no friction at all.",
    "The mathematician John von Neumann had a name for this frictionless stuff: dry water. It was meant as a dig, because wetness is exactly what the theory ignores. He had a point, and by the end of the lesson we'll run into the trouble it causes. But a lot of what dry water teaches us is true of real water too, and it's much easier to understand."),
  read("Faster, though nothing changes",
    "Look at the acceleration first, because it's easy to get wrong. Watch a thin, steady stream of water coming out of a tap. Take a picture of it now and another one a minute from now, and you can't tell them apart. At each height the water always has the same speed, so ∂v/∂t is zero everywhere. So you might think the water isn't accelerating. But it's falling, so it has to be.",
    board.tap,
    "The catch is that ∂v/∂t watches one place, and the water doesn't stay in one place. The stream keeps its shape, but the marked drop has moved on to where the water is faster. Newton's law is about that drop, so we have to go along with it."),
  work("Go along with a drop", ["Suppose a drop is moving along x at 3 m/s in a steady flow. Farther along, the water is faster, by 2 m/s for every meter. What's the acceleration of the drop?", board.ride], [
    ["In 0.01 s it moves on by 3 × 0.01 = 0.03 m", "We follow the drop for a very short time Δt. In letters, the distance it covers is vx Δt.", point("here", "+way")],
    ["There the water is faster by 2 × 0.03 = 0.06 m/s", "The slope tells us how much speed is gained per meter, so we multiply it by the distance. In letters that's vx Δt times the slope ∂v/∂x.", "How much faster is the water there?", point("+there", "+more")],
    ["0.06/0.01 = 6 m/s in each second", "Acceleration is the change in speed divided by the time. The Δt cancels, and we're left with speed times slope, vx ∂v/∂x.", point("way", "more")],
    ["vx ∂v/∂x + vy ∂v/∂y + vz ∂v/∂z", "If the drop is also moving along y and z, those directions contribute in the same way, so we add them. The short way to write the sum is (v · ∇) v."],
  ], "So the drop gains 6 m/s every second, in a river where nothing ever changes."),
  read("The equation of dry water",
    "If the flow itself is also changing with time, that adds ∂v/∂t, so in general",
    "acceleration = ∂v/∂t + (v · ∇) v",
    "The first term is the change at the place where you are, and the second is the change you get from being carried somewhere else. Put this into Newton's law, leave out friction, divide by ρ, and you have the equation of dry water, which Leonhard Euler found in the 1750s:",
    "∂v/∂t + (v · ∇) v = −∇p/ρ − ∇φ",
    "Look at the second term, because it has v in it twice. If you double the flow, this term becomes four times as big. In the laws of electricity each field appears only once, so you can add two solutions and get another solution. With water, in general, you can't, and that one term is the reason fluids are so hard to understand."),
  ask("A calm river narrows. At every point the flow has been the same for days. Does a leaf that drifts into the narrow part accelerate?", 1, [
    ["No, because nothing in the river changes with time", "Nothing changes at any fixed place, that's true. But the leaf doesn't stay at a fixed place."],
    ["Yes, because it drifts into faster water", "Right. ∂v/∂t is zero, but (v · ∇) v isn't. A steady flow can be full of acceleration."],
    ["Only if someone opens a lock upstream", "That would make the flow change with time as well, but the leaf speeds up even without it."],
  ]),
  read("Does it turn on the spot?",
    "To get anywhere with that difficult term, we need to know one more thing about a flow. If you drop a tiny paddle wheel into the water, does it spin as it drifts along? What tells us is the vorticity, Ω (capital omega), which is the curl of the velocity:",
    "Ω = ∇ × v",
    "To find it at some point, go around a small loop there, multiply the water's speed along the loop by the distance, add it all up, and divide by the area. Wherever the water runs against you, it counts as negative.",
    "If a bucket of water turns as one solid block at ω (small omega) radians per second, then Ω is 2 ω everywhere in it, as we found for the record in the lesson on outflow and circling. But there's another kind of whirl, where the speed falls off as 1/r with the distance r from the middle. The water goes around there too, and yet Ω is zero everywhere except at the very center. Let's check that."),
  work("Two whirls, one loop", ["We'll use the same loop for both whirls. It runs along part of a circle of radius 2, in to a circle of radius 1, back along that one, and out again. We make the angle 1 radian, so the outer arc is 2 long and the inner arc is 1 long. On the two straight sides the water flows across our path, so they add nothing.", board.oneLoop], [
    ["1/r whirl: outer arc 3 × 2 = 6, inner arc 6 × 1 = 6 the other way", "Say the water moves at 6 where r = 1. Then at r = 2 it moves at half that, which is 3.", point("left.outer", "left.inner")],
    ["6 − 6 = 0", "The outer arc is twice as long, but the water there is only half as fast, so the two cancel. Ω is zero, and a paddle wheel wouldn't spin.", "Add the two arcs. What does the paddle wheel do?", point("left")],
    ["Bucket: outer arc 12 × 2 = 24, inner arc 6 × 1 = 6 the other way", "Turning as one block with ω = 6 makes the speed 6 r, so now the outer arc is longer and its water is also faster.", point("right.outer", "right.inner")],
    ["(24 − 6)/1.5 = 12, twice ω", "Now we divide by the area of the loop. A slice with an angle of 1 radian has an area of ½ r², so the piece between the arcs is 2 − ½ = 1.5.", point("right")],
  ], "So in the 1/r whirl, a paddle wheel gets carried around in a circle without ever turning on its own axle."),
  read("Two rides at the fair",
    "If that sounds impossible, think of an amusement park. On a carousel, your horse faces north, then west, then south, so it's turning while it goes around. On a Ferris wheel you also go around, but your head points up the whole time. The bucket is like the carousel, and the 1/r whirl is like the Ferris wheel.",
    board.rides),
  ask("A straight river runs fast in the middle and slowly near the bank. The water goes straight ahead everywhere. Does a small paddle wheel that floats near the bank turn?", 2, [
    ["No, because the water does not go around anything", "It doesn't have to. What matters is whether the wheel gets pushed harder on one side than on the other."],
    ["Only where the river bends", "It doesn't need a bend. In fact, water can go around a bend without turning the wheel at all, as in the 1/r whirl."],
    ["Yes", "Right. The blades toward the middle of the river get pushed harder than the ones toward the bank, so the wheel spins. A flow can be perfectly straight and still have vorticity. That will matter in the next lesson, where every wall turns out to make some."],
  ]),
  work("Splitting the hard term", ["The term (v · ∇) v mixes two different things, the water getting faster and the water turning. If we can separate them, the equation becomes much easier to read. To keep the algebra short, we'll take a flow that stays in the x-y plane."], [
    ["x part = vx ∂vx/∂x + vy ∂vx/∂y", "This is what the short notation means for the x part of the velocity."],
    ["x part = (vx ∂vx/∂x + vy ∂vy/∂x) − vy (∂vy/∂x − ∂vx/∂y)", "Here's the trick: add vy ∂vy/∂x and subtract it again. Nothing changes, but now the terms sort themselves into two groups that we can recognize."],
    ["First bracket: the slope of ½ (vx² + vy²) along x", "The slope of a square such as vx² is 2 vx times the slope of vx, and the ½ takes care of the 2. So this bracket is about the speed."],
    ["Second bracket: Ω", "This is the curl, which for a flat flow points straight up out of the plane.", "∂vy/∂x − ∂vx/∂y. Have you seen this before?"],
    ["−vy Ω is just the x part of Ω × v", "Ω is at right angles to v, so their cross product is v turned by 90° and multiplied by Ω, which is the arrow (−vy Ω, vx Ω)."],
    ["(v · ∇) v = Ω × v + ½ ∇(v²)", "The y part works out the same way, and the result also holds for flow in all three dimensions."],
  ], "All the turning is in the first piece now, and the second only cares about speed."),
  read("Test it in the bucket",
    "Let's try this on something we already understand, the bucket turning as one block. The speed there is ω r, and Ω is 2 ω.",
    "The first piece, Ω × v, has size 2 ω × ω r = 2 ω² r and points toward the center. For the second piece we need the slope of v² = ω² r². The slope of r² is 2 r, so ½ ∇(v²) has size ω² r, and it points outward because the speed grows that way.",
    board.inBucket,
    "The first is twice as big as the second, so together they leave ω² r pointing inward. That's exactly the acceleration of anything moving in a circle, so the split works."),
  work("Once none, never any", ["Now we can find out something remarkable about vorticity. Suppose the density is the same everywhere, and take the curl of the whole equation of dry water, which tells us how the turning changes. We only need one fact from the lesson on fields: the curl of a gradient is always zero. A gradient is like the slope of a hill, and if you walk around any loop on a hill, you end up at the height where you started."], [
    ["On the right: nothing", "Both terms there, for pressure and gravity, are gradients, so they drop out. They can push the water, but they can't set it spinning."],
    ["½ ∇(v²) on the left: nothing", "This is a gradient too, so it goes the same way."],
    ["∂Ω/∂t + ∇ × (Ω × v) = 0", "Two terms survive. The curl of ∂v/∂t is just ∂Ω/∂t, since it doesn't matter whether you take the curl first or the time change first."],
    ["If Ω = 0 everywhere now, then ∂Ω/∂t = 0", "The second term contains Ω, so it's zero too. That means Ω isn't changing, so it's still zero a moment later, and the moment after that.", "Suppose that nothing turns anywhere at this moment. What does the equation say about the next moment?"],
  ], "So if dry water starts without vorticity, it never gets any. A flow like that only has to obey ∇ · v = 0 and ∇ × v = 0, and those are the laws of an electric field in empty space. Every method we have for finding electric fields will also find us flows of dry water."),
  read("Bernoulli's rule, from energy",
    "Now we're ready for the question we started with: what happens to the pressure when water speeds up? Take a steady flow and draw lines that follow the arrows v everywhere. These are streamlines, and in a steady flow the water moves along them.",
    "A thin bundle of streamlines acts like a pipe without walls, since no water ever crosses its sides. In the drawing, the bundle starts with area A₁, speed v₁ and pressure p₁, and ends with A₂, v₂ and p₂. In a short time Δt some mass m flows in at the start, and the same mass flows out at the end.",
    board.bundle,
    "There's no friction, so no energy gets lost. Whatever work is done on the water in the bundle has to show up as energy of that water, and that's all we need."),
  work("Keep the books", ["How much work is done on the bundle during Δt, and where does the energy go? The water alongside the bundle pushes at right angles to the motion, so it does no work. Only the two ends count.", board.books], [
    ["At the start: p₁ A₁ × v₁ Δt", "Work is force times distance. The water behind pushes with a force of p₁ A₁, and it moves the bundle's end forward by v₁ Δt.", point("left.push", "left.way in", "left.in")],
    ["= p₁ m/ρ", "A₁ v₁ Δt is the volume that came in, and we can write that as mass divided by density.", point("left.in")],
    ["At the far end: −p₂ m/ρ", "Here the bundle has to push the water ahead of it out of the way, so it spends energy. The net gain is (p₁ − p₂) m/ρ.", point("left.push back")],
    ["(p₁ − p₂) m/ρ = m (½ v₂² + φ₂) − m (½ v₁² + φ₁)", "The flow is steady, so everything between the ends looks the same as before. The only difference is that a mass m with speed v₁ and potential energy φ₁ has been replaced by one with v₂ and φ₂.", "The flow is steady. So what has changed in the bundle after the time Δt?", point("left.in", "+right")],
    ["p₁ + ½ ρ v₁² + ρ φ₁ = p₂ + ½ ρ v₂² + ρ φ₂", "Multiply by ρ/m, and collect everything about the start on one side and everything about the end on the other."],
  ], "We could have put the two ends anywhere along the bundle, so this sum must be the same everywhere along it."),
  read("What the rule says",
    "Since φ is g h, we can write the result as",
    "p + ½ ρ v² + ρ g h = the same all along a streamline",
    "This is Bernoulli's rule. Daniel Bernoulli published the idea in 1738, and Euler gave it this form a few years later. The last two terms are the kinetic energy and the potential energy of one cubic meter of water. The pressure belongs with them because it's the work done on each cubic meter by the water pushing from behind.",
    "Now we have our answer. If the water stays at the same height and gets faster, ½ ρ v² goes up, so p has to go down. And if the water doesn't move at all, v is zero and we're back to p rising with depth."),
  work("The same rule from Newton", ["The energy argument only compared points along one streamline. Could different streamlines have different totals? To find out, we go back to the equation of dry water and use the split we made."], [
    ["Ω × v + ½ ∇(v²) = −∇p/ρ − ∇φ", "The flow is steady, so ∂v/∂t is zero."],
    ["Ω × v = −∇(½ v² + p/ρ + φ)", "If we move all the gradients to the right, the bracket is Bernoulli's sum again, except that it's per kilogram instead of per cubic meter."],
    ["Along the flow the left side is zero", "A cross product is at right angles to both of its arrows, so none of it points along v.", "Which way does Ω × v point, compared with v?"],
    ["So along the flow the bracket has no slope", "If you ride with the water, the sum never changes."],
  ], "That's Bernoulli's rule again, this time straight from Newton's law."),
  read("When may you use it?",
    "This version also tells us what happens across the flow. If the water has vorticity, Ω × v can point that way, so the sum can change from one streamline to the next. But if Ω is zero everywhere, the left side is zero in every direction, and a single number holds for all of the water.",
    "Remember what we assumed to get here: the flow is steady, the density is constant, and there's no friction. If one of those isn't true, don't trust the rule. When a gas gets squeezed, for example, some of the work goes into heating it, and we haven't counted that."),
  graph("Through a narrow place", "Water flows through a level pipe with a narrow section. Many people expect the squeezed water to press harder. What do you expect, and why? Make a guess, and then make the narrow part narrower.", "bernoulli", "The pressure drops. The water has to speed up on its way into the narrow part, and something has to push it forward, so the pressure behind it must be higher than the pressure ahead. If the pipe is half as wide, it has a quarter of the area, so the water moves four times as fast. Double the speed of the whole flow, and the pressure drop becomes four times as big. Engineers use this in reverse: they measure the drop to find out how fast the water is moving."),
  work("Work one through: how far does it drop?", ["Water flows through a level pipe at 2 m/s, and then the pipe narrows to one third of its area. How much does the pressure drop? In the drawing, an open tube stands on each part of the pipe, and the higher the pressure, the higher the water climbs in the tube.", board.openTubes], [
    ["3 × 2 = 6 m/s", "Bernoulli's rule needs both speeds, so we find the new one first. The same water has to fit through a third of the area, so it goes three times as fast.", point("v1", "+v2", "wide", "narrow")],
    ["p₁ + ½ ρ v₁² = p₂ + ½ ρ v₂²", "The pipe is level, so ρ g h is the same in both places and we can leave it out.", point("tubes", "v1", "v2")],
    ["p₁ − p₂ = ½ ρ (v₂² − v₁²)", "We want the drop in pressure, so we put the pressures on one side and the speeds on the other."],
    ["½ × 1,000 × (36 − 4) = 16,000 Pa", "Watch the order: square each speed first and then subtract. If you subtract first and square the 4 m/s, you get only half of the real drop.", "Put in 6 and 2. What comes first, squaring or subtracting?", point("+drop", "tubes")],
  ], "That's 16 kPa, the pressure of 1.6 m of water, and that's how much lower the water stands in the second tube."),
  number("In another level pipe, water flows at 1 m/s in the wide part and at 3 m/s in the narrow part. By how many kilopascals is the pressure lower in the narrow part?", 4, "kPa", "½ ρ (v₂² − v₁²), with ρ = 1,000 kg/m³. Square first, then subtract.", "½ × 1,000 × (9 − 1) = 4,000 Pa, or 4 kPa. With an open tube on each part, the water in the second one would stand 40 cm lower, so you could measure the flow with a ruler."),
  read("A hole in a tank",
    "Bernoulli's rule can also tell us how fast water shoots out of a small hole near the bottom of a big tank. Follow a streamline from the surface to the jet, like the dotted one in the drawing. At the surface the water is hardly moving, and its pressure is the pressure of the air. In the jet outside, the pressure is also that of the air. So p is the same at both ends, and all the potential energy has turned into kinetic energy: ½ ρ v² = ρ g h. The density cancels, and we get",
    "v = √(2 g h)",
    board.hole,
    "Here h is the depth of the hole below the surface. This is exactly the speed a stone would have if you dropped it from the height of the surface. Evangelista Torricelli found the rule almost a century before Bernoulli."),
  number("A tank has a small hole 3.2 m below the water surface. How fast does the jet leave, with g = 10?", 8, "m/s", "v = √(2 g h).", "√(2 × 10 × 3.2) = √64 = 8 m/s. As long as the hole is small, its size doesn't matter, and neither does the size of the tank."),
  read("Less than you would think",
    "So how much water comes out each second? It seems like it should be the speed times the area of the hole. But if you measure it, you only get about 62% of that. The speed is right, so the area must be wrong. Water comes toward the hole from all sides, and it can't turn a sharp corner, so the jet keeps getting narrower for a little while after it leaves. By the time it's running straight, its area is only 62% of the hole's.",
    board.narrowJet),
  work("A jet you can work out", [
    "For a round hole, that 62% takes a difficult calculation or a measurement. But for one special kind of hole we can get the answer with almost no work. Put a short pipe in the hole, sticking into the tank, so that the water along the walls stays at rest.",
    board.inwardPipe,
    "Now the pressures on the two opposite walls cancel, with one exception. At the mouth of the pipe a piece of wall with area A is missing, so the push from the wall straight across from it, the orange arrow, has nothing to cancel it. That push is what drives the jet out. Force is momentum delivered per second, so we can set it equal to the momentum the jet carries away."], [
    ["Push: ρ g h × A", "The extra pressure at depth h is ρ g h, and it acts on the area A of the pipe's mouth.", point("push", "A")],
    ["Mass each second: ρ a v", "We don't know the area of the jet yet, so let's call it a. In one second, a piece of jet with length v leaves the tank.", point("jet")],
    ["Momentum each second: ρ a v × v", "Momentum is mass times speed."],
    ["ρ g h A = ρ a v²", "The leftover push has to supply all the momentum that leaves.", point("push", "jet")],
    ["g h A = 2 g h a, so a = A/2", "Torricelli's rule says that v² is 2 g h. Then g h cancels, and only the areas are left.", "What do you know about v², from Torricelli's rule?", point("A", "jet")],
  ], "So this jet shrinks to exactly half the area of the opening."),
  graph("Where should the hole be?", "A tank of water stands on the ground, and you drill a hole in its side. Where should you put it so that the jet lands as far away as possible?", "jetrange", "Halfway down. Near the top, the jet comes out slowly but has a long way to fall. Near the ground, it comes out fast but lands almost right away. In the middle you get the best of both, and the jet lands as far from the tank as the water is deep. Two holes at equal distances above and below the middle hit the same spot. In a real tank, friction makes all these distances a little shorter."),
  work("Going deeper: why halfway", ["Say the water is 1.6 m deep and the hole is at depth d, with g = 10. How far does the jet get before it hits the ground?", board.threeJets], [
    ["Speed: √(2 g d)", "This is Torricelli's rule with d for the depth.", point("d")],
    ["Time to fall: √(2 (1.6 − d)/g)", "The hole is 1.6 − d above the ground. In a time t anything falls ½ g t², even if it's also moving sideways, and we solve that for t.", point("fall")],
    ["Distance = speed × time = 2 √(d (1.6 − d))", "When we multiply the two roots, g cancels.", point("first")],
    ["d = 0.4: 1.39 m. d = 0.8: 1.6 m. d = 1.2: 1.39 m", "Going from 0.4 to 1.2 just swaps d and 1.6 − d, so those two jets land in the same spot. And when two numbers have a fixed sum, their product is largest when they're equal.", "Try a depth of 0.4, of 0.8 and of 1.2 m.", point("first", "+middle", "+low")],
  ], "The best distance is 1.6 m, the full depth of the water."),
  read("Blow, and it sticks",
    "Here's one you can try at home. Push a pin through the middle of a small piece of card, and hold the card under a spool of thread so that the pin sits in the hole and keeps it centered. Now blow down through the spool as hard as you can. You'd expect the card to fly off, but it stays stuck to the spool until you stop blowing.",
    board.spool,
    "The air has to escape sideways through the thin gap. Near the hole it has very little room, so it moves fast, and as it spreads out toward the edge it slows down. At the edge its pressure is the same as in the room. Farther in, where it's faster, the pressure must be lower than that. So the still air underneath pushes the card up harder than the air in the gap pushes it down. Your breath does press down on the spot right under the hole, but that spot is small compared with the rest of the card."),
  read("Not every fast stream",
    "It's tempting to conclude that fast air always has low pressure, but that's not what Bernoulli says. His rule compares places along the same flow. A straight jet from your mouth into the open room has the same pressure as the room, even though it's fast, because your lungs gave that air extra energy. To know what a jet will do to something next to it, you have to look at how the jet bends."),
  ask("Hold a strip of paper by one end, so that it droops, and blow along its top side. It rises. What is the best reason?", 0, [
    ["The stream bends down along the curved paper and pulls it up", "Right. To bend the stream downward, the pressure on its outer side has to be higher than the pressure next to the paper. The outer side is at room pressure, so next to the paper it's lower than that."],
    ["Your breath is fast, and fast air always has low pressure", "Let the strip hang straight down and blow along one side of it. It hardly moves, even though the air is just as fast. It's the curve that matters."],
    ["Your breath is warm, and warm air carries the paper up with it", "A stream of cold air does the same thing."],
  ]),
  read("Around a post",
    "On the way to the airplane wing, let's put something simpler in the stream: a long round post, standing across the flow. The water splits, goes around both sides, and closes up again behind it. With ∇ · v = 0, ∇ × v = 0, and no water going into the post, there's enough information to find the whole flow. The water comes to rest at the very front, moves at twice the speed of the stream at the sides, and comes to rest again at the back.",
    board.post,
    "Why twice as fast? In the lesson on analogies we had a ball in a stream, and we kept the water out of it by adding the flow of a source and a drain placed close together. At the front, the added flow has to point against the stream and cancel it completely. At the sides it points along with the stream and is half as strong, so the water there moves at 1 + ½ times the speed of the stream.",
    "Water can get around a ball in every direction, but it can only get around a long post on two sides. So more of it gets squeezed past each side, and the added flow there turns out to be as strong as the stream itself. That's where 1 + 1 comes from."),
  work("Count the blocked water", ["We can check that second 1 by counting water. Let V be the speed of the stream far away and a the radius of the post. We'll look at the upper half only, for one meter of the post's length.", board.squeezedPast], [
    ["Blocked in each second: V × a", "The upper half of the post blocks a strip of the stream with height a. That water has to go somewhere, so it squeezes past above the post, on top of what was already flowing there.", point("blocked")],
    ["Added speed above the post: U a²/r²", "Call the added speed right at the post U. Farther out it falls off as 1/r². Water from a single long source would thin out as 1/r, but here a drain right beside it cancels most of that, and what's left falls off one power faster.", point("+added")],
    ["Added up from the post outward: U a² × 1/a = U a", "We need the total of 1/r² from a outward, which is 1/a. It's the same sum we did for the voltage of a charge.", point("added")],
    ["U a = V a, so U = V", "The added flow has to carry exactly the water that was blocked.", "How much water must the added flow carry in all?", point("blocked", "added")],
  ], "So at the sides the water moves at V + V, twice the speed of the stream. Straight out to the side, at a distance r from the middle, the speed is V (1 + a²/r²)."),
  read("A riddle for d'Alembert",
    "Now let's use Bernoulli's rule to find the force on the post. The pressure is high at the front, where the water stops, and low at the sides, where it's fast. At the back it's high again. In fact, the flow at the back is a mirror image of the flow at the front, so the push from behind is exactly as strong as the push from the front. The stream doesn't push the post along at all.",
    board.pressures,
    "Jean d'Alembert worked on this in the 1700s, and it bothered him so much that in 1768 he published it as a paradox and left it for later generations to solve. It isn't special to round posts, either. A body of any shape, deep inside a steady stream without vorticity, feels no drag. The theory doesn't say the drag is small; it says it's zero. But put your hand out of a car window, and you'll feel that something must be missing."),
  read("Going deeper: the water around a post",
    "The steps called “Going deeper” work out things that the rest of the lesson only uses, so you can skip them if you like. In this one we want the flow at every point around the post. Let x point along the stream and y across it, with the middle of the post at x = 0, y = 0 and its radius a. The question is what we have to add to a uniform stream so that no water goes into the post.",
    "Our building block is a long thin pipe full of tiny holes that lets water out evenly in all directions. All of that water has to cross every circle around the pipe, and a circle of radius r is 2 π r long, so the speed falls off as c/r, where c is some constant.",
    board.outOfThePipe,
    "The water moves straight outward. In the drawing, the small triangle of velocities has the same shape as the large triangle of distances, so the velocity has the parts c x/r² and c y/r². Outside the pipe this flow doesn't gain or lose any water, and it has no curl, so it obeys both of our laws."),
  work("Going deeper: a tap and a drain", ["Now put one of these pipes, a tap, a little upstream of the middle, and a drain of the same strength just as far downstream. Their flows nearly cancel. What's left is the difference between the same flow at two places a small distance d apart, and that's d times the slope of the flow along x. So we need that slope.", board.tapAndDrain], [
    ["r² grows by 2 x Δx", "r² is x² + y². If x grows by a tiny Δx, then x² grows by 2 x Δx, and y² stays the same."],
    ["The slope of 1/r² is −2 x/r⁴", "If r² grows by some small fraction, 1/r² shrinks by the same fraction. Here the fraction is 2 x Δx/r², and taking that much of 1/r² gives 2 x Δx/r⁴."],
    ["The slope of c x/r² is c (1/r² − 2 x²/r⁴)", "This is a product, so we take the slope of x, which is 1, times 1/r², and add x times the slope of 1/r²."],
    ["The slope of c y/r² is −2 c x y/r⁴", "y doesn't change as we move along x, so only the second piece appears."],
    ["x part = D (1/r² − 2 x²/r⁴) and y part = −2 D x y/r⁴", "Now multiply by the distance d, and write D for the constant c d. This is the flow we add to the stream.", point("lines")],
  ], "It's the two-dimensional version of a dipole. The tap and the drain are both inside the post, so out in the water this flow obeys both laws, whatever D is. Those laws contain v only once, so the stream plus the added flow obeys them too. And since the added flow falls off as 1/r², the stream far away isn't disturbed."),
  work("Going deeper: choose the strength", ["All that's left is to choose D. The added flow has to stop the stream at the very front of the post, and that settles its value. Then we'll have to see if it also works everywhere else on the surface.", board.onTheSkin], [
    ["At the front the added flow is −D/a²", "The very front is at x = −a and y = 0, so the x part becomes D (1/a² − 2 a²/a⁴).", point("front")],
    ["D = V a²", "With this value it cancels the stream V exactly.", point("front")],
    ["x = −a cos θ and y = a sin θ", "Now take any other point on the surface, and measure its angle θ from the front, going up over the top.", point("+point")],
    ["vx = V + V (1 − 2 cos² θ) = 2 V sin² θ", "Put this x into the formula, with r = a, and add the stream. Then use sin² θ + cos² θ = 1."],
    ["vy = 2 V sin θ cos θ", "This is −2 D x y/r⁴ at the same point. The minus sign in x cancels the one in front."],
  ], "Now we know the velocity at every point of the surface, and we can ask whether any water goes into the post."),
  read("Going deeper: along the post and not into it",
    "Both parts of the velocity contain 2 V sin θ. Take that out, and you're left with an arrow with the parts sin θ and cos θ, which has a length of 1. The arrow from the middle of the post out to our point has the parts −cos θ and sin θ. Multiply the matching parts and add them, and you get zero, so the two arrows are at right angles. The water never goes into the post. It slides along the surface with the speed",
    "v = 2 V sin θ",
    board.alongTheSkin,
    "That's zero at the front, 2 V at the sides, and zero again at the back, just as we said.",
    "Straight out to the side, where x = 0, the speed is V + D/r², which is V (1 + a²/r²). So the post only disturbs the water close to it. Three radii from the middle, the water is only a ninth faster than the stream."),
  number("A stream of 4 m/s flows past a round post with a radius of 10 cm. How fast is the water straight out to the side, 20 cm from the middle of the post?", 5, "m/s", "V (1 + a²/r²), and a/r is one half.", "4 × (1 + ¼) = 5 m/s. Right at the post it would be 8 m/s. Most of the water that has to get out of the post's way squeezes past close to it, so the speed drops off quickly as you move out."),
  number("At the very front of a post the water is brought to rest. The stream runs at 4 m/s. By how many kilopascals is the pressure there greater than in the stream far away?", 8, "kPa", "The height is the same, so p + ½ ρ v² = p at the front, with ρ = 1,000 kg/m³.", "½ × 1,000 × 4² = 8,000 Pa, or 8 kPa. This part of the theory works for real water and real air too. An airplane carries a thin tube that points forward, the air comes to rest at its mouth, and the extra pressure there tells the pilot how fast the plane is moving through the air."),
  read("Going around, and lift",
    "So a stream of dry water can't push a post along. Can it at least hold something up? It can, if we add a second flow that also fits around a post, one where the water circles it with a speed that falls off as 1/r. This is the whirl that doesn't spin a paddle wheel, so Ω is zero everywhere in the water. But go once around the post, adding up speed times distance, and you don't get zero, because now there's a post inside your loop. That sum is called the circulation, Γ (capital gamma). On a circle it's v times 2 π r, so",
    "v = Γ / (2 π r)",
    "The magnetic field around a wire has the same form, with the post in place of the wire.",
    "Now let's have the stream and the circling at the same time. Earlier we said that you can't add two flows together, because of the term with v in it twice. But without vorticity, the velocity only has to obey ∇ · v = 0 and ∇ × v = 0, which contain v once, so here the velocities do add."),
  read("Fast above, slow below",
    "Above the post, the stream and the circling go in the same direction, so the water is fast. Below it they go in opposite directions, so the water is slow. By Bernoulli's rule the pressure is lower above than below, and the post gets lifted. The lift on each meter of its length is",
    "F = ρ V Γ",
    board.twoFlows,
    "It's the density, times the speed of the stream, times the circulation, and we'll soon see where that comes from.",
    "This is part of the reason a spinning ball curves. Its surface drags some air around with it, and that makes the circulation. It takes friction to do that, though, which dry water doesn't have, and a real ball also throws the air behind it off to one side. So for a ball the formula is only a rough guide."),
  read("A wing without spinning",
    "A wing doesn't spin, so what makes the air circulate around it? It's the sharp back edge. Real air can't whip around a corner that sharp, so the flow settles down in such a way that it leaves the edge smoothly, and that takes one particular amount of circulation. You can see it in the drawing, where the lines above and below come together at the back edge.",
    board.wing,
    "You may have heard that the air on top goes faster because it has farther to go and has to meet up with the air from below at the back edge. Nothing makes it do that. In fact, the air on top gets there well ahead of the air it was next to at the front."),
  graph("Lift from circling", "Water flows past a post from the left, and the graph shows the pressure as you go once around its surface. Start with no circling, and compare the front with the back and the top with the bottom. Then add some circling.", "spinlift", "With no circling there are two equal dips, one at the top and one at the bottom, and everything cancels. When you add circling, the dip at the top gets deeper and the one at the bottom fills in, so the post is pulled up. The front and back stay equal, so there's still no drag. For a real wing there would be a little, even in dry air. A wing has ends, whirls trail off from its tips, and it takes some push to keep making them."),
  work("Where the lift comes from", ["Let's get ρ V Γ out of that graph. The post has radius a, and we measure the angle θ from the front, going up over the top. On its own, the stream moves along the surface at 2 V sin θ, which is zero at the front and 2 V at the top. The circling adds the same speed v everywhere.", board.liftShare], [
    ["(2 V sin θ + v)² = 4 V² sin² θ + 4 V v sin θ + v²", "Bernoulli's rule needs the square of the total speed, so we multiply it out."],
    ["Only 4 V v sin θ can lift", "The first term is the same above and below, and the last is the same all around, so neither gives any lift. In the middle term, sin θ is positive above the post and negative below it.", "Which of the three parts is different above and below?", point("+above", "+below")],
    ["It takes 2 ρ V v sin θ off the pressure", "That's ½ ρ times the middle term. Below the post it's negative, so there it adds to the pressure.", point("above", "below", "+amount")],
    ["Each square meter is lifted with 2 ρ V v sin² θ", "Pressure acts straight into the surface, so only the fraction sin θ of it points up. That's all of it at the top and none at the front.", point("θ", "above", "amount", "+upward")],
  ], "Now we only have to add this up around the whole post."),
  read("Once around the post",
    "Since sin² θ and cos² θ add up to 1, and they're equally big on average, the average of sin² θ around the circle is ½. So the average lift on each square meter is ρ V v. One meter of the post has 2 π a square meters of surface, which gives",
    "F = ρ V v × 2 π a",
    "But v × 2 π a is the speed times the distance around, and that's the circulation Γ. So",
    "F = ρ V Γ",
    "The radius of the post has disappeared. That's a hint that the shape doesn't matter, and the next few steps show that it's true: the same formula holds for any wing."),
  read("Going deeper: a wing of any shape",
    "How can we find the lift on a wing without knowing its shape? We go far away from it. Draw a huge circle of radius r around the wing. From out there the wing is just a dot, and all that's left of the flow is the stream V and the circling, v = Γ/(2 π r). Every other disturbance dies away faster, like the a²/r² of the post, so on a big enough circle we can ignore it. (Air streaming straight outward would also fall off only as 1/r, but that would take a source of air inside the wing.)",
    "Now think about the air inside the circle, for one meter of the wing's length. The flow is steady, so the momentum of that air stays the same. But it keeps getting upward momentum in two ways: the air outside pushes on it, and moving air carries momentum in and out. So the wing must be pushing it down just as hard, and all we have to do is add up those two contributions. We can leave out the weight of the air, because the ordinary drop of pressure with height already holds it up.",
    board.greatCircle,
    "We measure θ from the front again. As the orange arrows show, the circling goes up in front of the wing, along with the stream above it, down behind it, and against the stream below. At the angle θ, the part of v along the stream is v sin θ and the upward part is v cos θ."),
  work("Going deeper: the push on the great circle", ["We start with the pressure of the air outside the circle. Bernoulli's rule gives us that if we know the speed there, so we add the stream V and the circling v.", board.farOutSpeed], [
    ["Speed² = V² + 2 V v sin θ + v²", "The speed along the stream is V + v sin θ, and across it v cos θ. We square both and add them. Far out, v is so small that we can drop v².", point("speed", "V", "parts")],
    ["The pressure is lowered by ρ V v sin θ", "That's ½ ρ times the middle term. So the air above pushes down a little less, and the air below pushes up a little more."],
    ["Upward on each square meter: ρ V v sin² θ", "As on the post, only the fraction sin θ of the pressure points up."],
    ["From the pressure: ½ ρ V v × 2 π r = ½ ρ V Γ", "The average of sin² θ is ½, and the circle has 2 π r square meters of surface for each meter of wing."],
  ], "That's only half of the lift, so the other half must come from the moving air."),
  work("Going deeper: the momentum that goes through", ["How much air comes in through the circle, and how fast is it rising? In the drawing you can see that it's rising in front of the wing and sinking behind it.", board.inAndOut], [
    ["Through each square meter the mass ρ V cos θ comes in every second", "In front, air really does come in. Behind the wing cos θ is negative, which means that the air goes out. The circling doesn't count here, because it runs along the circle and not through it.", point("in", "out")],
    ["Each kilogram has the upward speed v cos θ", "This is positive in front and negative behind, just like the air in the drawing."],
    ["The gain on each square meter is ρ V v cos² θ", "Multiply the mass by its upward speed. The result is never negative: rising air comes in, sinking air goes out, and both leave the air inside with more upward momentum.", "Behind the wing cos θ is minus in both. What does that do to the product?"],
    ["From the momentum: ½ ρ V v × 2 π r = ½ ρ V Γ", "The average of cos² θ is ½ as well."],
  ], "And that's the other half."),
  read("Going deeper: the whole lift",
    "The two halves add up to ρ V Γ. The wing pushes the air down with this force, so the air pushes the wing up with the same force:",
    "F = ρ V Γ",
    "The radius of our circle has canceled, and we never needed the shape of the wing.",
    "What about drag? If you do the same two sums for the force along the stream, you get sin θ cos θ, which is positive as often as it's negative, so the total is zero. That's d'Alembert's riddle again, now for a long body of any shape. Dry water can lift it, but it can't drag it along."),
  ask("The air holds a wing up. If you watched that air go past the wing, what would you see?", 1, [
    ["The air comes in level and leaves faster than it came in", "Then the wing would be pushing the air backward, like a propeller, and the air would push the wing forward. That isn't lift."],
    ["The air rises a little in front of the wing and sinks a little behind it", "Right. The wing takes rising air and turns it into sinking air. To do that it has to push the air down, so the air pushes the wing up."],
    ["The air slows down and hands some of its motion over to the wing", "That would push the wing along with the stream. It's drag, and in dry air there isn't any."],
  ]),
  number("Air of density 1.2 kg/m³ meets a wing at 50 m/s. The circulation around the wing is 10 m²/s. How much lift does each meter of the wing get?", 600, "N", "F = ρ V Γ.", "1.2 × 50 × 10 = 600 N on each meter, enough to hold up a person of about 60 kg. With 10 meters of wing on each side, that comes to more than a ton."),
  read("Down the drain",
    "So now we know what holds up the airplane. Our other question was about the bathtub, where a hole as deep as your finger can open up in the water above the drain. The water usually has a little bit of turning in it from the start. As it gets drawn inward, the pressure pushes it straight toward the middle, so nothing twists it, and each piece keeps its angular momentum: mass times speed around times distance from the middle. At half the distance it has to go twice as fast. That's the 1/r whirl again, and since the water is also drifting slowly inward, each piece follows a spiral.",
    board.spiral,
    "Which way does it turn? You may have heard that the Earth's rotation decides, but in a bathtub that effect is far too weak. It depends on how you filled the tub, or how you climbed out. It takes a very careful experiment, with a round tank that's been standing still for a day, to see the Earth's effect.",
    "The hole comes from Bernoulli's rule. Everywhere on the surface the pressure is the same, the pressure of the air, so ρ g h + ½ ρ v² has to be the same too. We can compare different streamlines here because a 1/r whirl has no vorticity. Where the water is fast, the surface must be low."),
  work("How deep is the dent?", ["Far from the drain the water hardly moves, and the surface is level. Suppose that 10 cm from the middle it goes around at 0.1 m/s, and take g = 10."], [
    ["ρ g × depth = ½ ρ v²", "Compared with the water far away, this water has gained kinetic energy, so it must have lost the same amount of potential energy."],
    ["depth = v²/(2 g)", "The density cancels, so any liquid would do the same."],
    ["10 cm out: 0.01/20 = 0.0005 m", "That's half a millimeter, too little to notice."],
    ["1 cm out: 1/20 = 0.05 m", "Ten times closer means ten times faster, so 1 m/s. Now the dent is 5 cm deep.", "Now go in to 1 cm. How fast is the water there, and how deep is the dent?"],
    ["depth of the dent = v² / (2 g) = Γ² / (8 π² g r²)", "To get the whole shape at once, we put in v = Γ/(2 π r) and square it."],
  ], "Every time you cut the distance in half, the dent gets four times as deep. At the very middle the formula would need an infinite speed, but the water never gets there, because the hole is full of air."),
  graph("The shape of the hole", "Here you can see that shape. Set how fast the water goes around at 10 cm from the middle.", "drainwhirl", "The surface is almost flat until you get close to the middle, and then it drops away like a well. Double the speed and every dent gets four times as deep. A slow whirl far out, only 10 cm/s, is already moving at 1 m/s when it's 1 cm from the middle."),
  read("Threads of turning",
    "We've had whirls around wings and drains. How does a whirl behave when the water around it moves? Draw lines that follow Ω, the way we draw lines of a magnetic field. They're called vortex lines, vortex being the physicist's word for a whirl, and they run along the axles of all the little whirls in the water. You can picture them as threads.",
    "In 1858 Hermann von Helmholtz found what the equation for Ω says about these lines, and it's beautifully simple. They move along with the water, as if they were painted on it. And if you take a bundle of them, Ω times its cross section always stays the same. By Stokes's theorem, that product is the circulation around the bundle.",
    board.stretchedRod,
    "You can understand it by thinking of a small spinning rod of water. If the flow stretches the rod, it has to get thinner, because its volume can't change. Without friction nothing can twist it, so it keeps its angular momentum, and like a skater pulling in her arms, it spins faster. How much faster? The angular momentum goes as the spin times the radius squared, and the radius squared goes as the cross section. So if you make the rod three times as long, it has a third of the cross section and spins three times as fast. The same thing can happen under a thunderstorm, when rising air stretches a slow whirl into a tornado."),
  ask("A thin rod of dry water spins. The flow stretches it to twice its length. What happens to its spin?", 1, [
    ["It halves, as the spin is spread over a longer rod", "The rod gets longer, but it also gets thinner, and that brings all of its water closer to the axle."],
    ["It doubles", "Right. Twice the length means half the cross section, and Ω times the cross section stays the same."],
    ["It stays the same, as there is no friction", "Without friction, it's the angular momentum that stays the same. With the water closer to the axle, that takes a faster spin."],
  ]),
  read("Rings of smoke",
    "If you know where all these threads are, you know the whole flow. That's because ∇ × v = Ω and ∇ · v = 0 are the same as the laws for the magnetic field of a steady current, just with different letters. So water circles around each thread the way a magnetic field circles a wire. And since ∇ · Ω = 0, just like ∇ · B = 0, a thread can't end in the middle of the water. It either closes on itself or runs to a wall or the surface.",
    "You can make one that closes on itself. Take a box with a round hole in it, fill it with smoke, and tap the back. Out comes a smoke ring, which is a whirl bent into a circle. In the drawing it's cut through the middle, so you see one whirl at the top and one at the bottom. Each part of the ring sits in the flow made by all the other parts, and that flow goes forward, so the ring carries itself across the room and takes its smoke along.",
    board.smokeRing,
    "If you send a second ring after the first, the one behind shrinks, speeds up and slips through the one in front. Then they trade places and it can happen again."),
  work("Going deeper: why the threads ride along", ["Helmholtz's theorem is hidden in our equation ∂Ω/∂t + ∇ × (Ω × v) = 0. To get it out, we have to take the second term apart. We'll do the x part, since the other two work the same way."], [
    ["∂/∂y (Ω_x vy − Ω_y vx) − ∂/∂z (Ω_z vx − Ω_x vz)", "The x part of a curl is the slope along y of the z part, minus the slope along z of the y part. The two brackets are those parts of Ω × v."],
    ["(vy ∂Ω_x/∂y + vz ∂Ω_x/∂z) − vx (∂Ω_y/∂y + ∂Ω_z/∂z)", "Every slope here is the slope of a product, so each one gives two pieces, eight in all. We sort them into four groups. These are the two groups with slopes of Ω."],
    ["− (Ω_y ∂vx/∂y + Ω_z ∂vx/∂z) + Ω_x (∂vy/∂y + ∂vz/∂z)", "And these are the two groups with slopes of v."],
    ["The second group is vx ∂Ω_x/∂x", "A curl never has any outflow, so ∇ · Ω = 0. That lets us replace ∂Ω_y/∂y + ∂Ω_z/∂z by −∂Ω_x/∂x, which is exactly the piece missing from the first group."],
    ["The fourth group is −Ω_x ∂vx/∂x", "∇ · v = 0 does the same thing here, and gives us the piece missing from the third group.", "And what does ∇ · v = 0 make of the last group?"],
    ["∇ × (Ω × v) = (v · ∇) Ω − (Ω · ∇) v", "Now the first two groups together cover all three directions of (v · ∇) Ω, and the last two cover (Ω · ∇) v."],
  ], "So the law for the vorticity becomes ∂Ω/∂t + (v · ∇) Ω = (Ω · ∇) v."),
  read("Going deeper: a painted line",
    "What does that law say? We've seen the left side before: it's the change you'd notice if you rode along with the water. The right side is about how v changes as you move in the direction of Ω. To see what that means, paint a short line on the water, from one drop to another one nearby, and call it s.",
    board.paintedLine,
    "Each end of the line moves with the water around it. But the water at the tip has a slightly different velocity than the water at the tail. The difference is the slope of v along the line, times the line's length, which is (s · ∇) v. So as you ride along, the line changes at the rate",
    "change of s = (s · ∇) v",
    "That's the same rule that Ω obeys! So pick a painted line that lies along Ω right now, which makes Ω some number times s. Since both change by the same rule, Ω stays that same number times s forever. That means the thread stays on its painted drops, and if the line gets twice as long, Ω gets twice as strong.",
    "What about the cross section A? The volume A s of this bit of thread can't change, so A shrinks in the same proportion as s grows. Since Ω grows along with s, Ω times A stays the same, and that's the rest of Helmholtz's theorem.",
    "If the flow stays in a plane, Ω points straight out of that plane, and nothing changes in that direction. Then no thread ever gets stretched, and each drop keeps its Ω forever."),
  read("What is wrong with it",
    "Now it's time to pay for leaving out friction. We showed that dry water without vorticity never gets any. So how did the smoke ring get started? What set the air circulating around the wing? And why does a stream push on a post, when we proved that it can't? Dry water has no answer to any of these.",
    "Real water has very little friction, so you might hope that it behaves almost like dry water. Out in the middle of a stream it often does, and Bernoulli's rule works well there. But close to a surface, even a tiny bit of friction matters. It creates whirls there, and the stream carries them off into the rest of the water. That's where we're going in the next lesson."),
  read("Dry water in a cup",
    "Before we leave dry water, is there really such a thing? There almost is. If you cool liquid helium to below about 2.2 degrees above absolute zero, part of it flows with no friction at all. It can't swirl any way it likes, though. The circulation around each of its whirls has to be a whole number of steps of one fixed size, which is quantum mechanics showing up in something you could pour into a cup. And the cup wouldn't hold it: the helium creeps up the inside in a thin film, goes over the rim, and drips off the bottom."),
], [
  "A fluid at rest only pushes straight into a surface, and its pressure grows with depth: p = p₀ + ρ g h.",
  "Water doesn't appear or disappear, so ∇ · v = 0, and it has to go faster where a pipe is narrower.",
  "Water can speed up even in a steady flow, because it moves to places where the flow is faster.",
  "Bernoulli's rule: without friction, p + ½ ρ v² + ρ g h stays the same along a streamline.",
  "Circulation around a wing or a spinning ball gives lift, F = ρ V Γ.",
  "In dry water, whirls move along with the water, and they can never start or stop.",
  "A steady stream of dry water puts no drag on a post or a ball. Real water does, so friction matters, and the next lesson puts it back.",
]);
