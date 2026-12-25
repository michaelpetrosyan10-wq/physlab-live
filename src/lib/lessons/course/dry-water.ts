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
  oneLoop: { kind: "pair", names: ["1/r whirl", "Bucket"], left: slice(3, 6, "A piece of a ring between the circles of radius 1 and 2. The water runs at 3 along the outer side and at 6 along the inner side, both against the clock"), right: slice(12, 6, "The same piece in a turning bucket. The water runs at 12 along the outer side and at 6 along the inner side") },
  rides: { kind: "pair", names: ["Carousel", "Big wheel"],
      left: { kind: "free", shows: "A carousel seen from above, turning against the clock. The horse on the right faces north, the one at the top west, the one on the left south", parts: [
        { circle: [0, 0], r: 1, tone: "quiet", name: "way" }, { arc: [0, 0], r: 0.45, from: 20, to: 160, tip: true, tone: "quiet", name: "way" }, ...count(4).map((i): Part => { const [x, y] = polar(1, 90 * i), [u, v] = polar(0.36, 90 * i + 90); return { arrow: [[x - u, y - v], [x + u, y + v]], tone: "orange", weight: "thick", name: "horses" }; }),
        { text: "north", at: [1.28, 0.86], name: "horses" }, { text: "west", at: [0, 1.42], name: "horses" }, { text: "south", at: [-1.28, -0.86], name: "horses" },
      ] },
      right: { kind: "free", shows: "A big wheel seen from the side, turning against the clock. In all four cabins the arrow points up", parts: [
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
  post: { kind: "around", labels: { ball: "" }, alt: "Water streams to the right past a round post, seen from its end. The streamlines part in front of it, come close together at its two sides, where the speed is 2 V, and close again behind it. Front and back look the same. Far away the speed is V", also: [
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
  smokeRing: { kind: "free", shows: "A ring of smoke, cut through from the side. At its upper cut the water turns against the clock, at its lower cut with the clock. So on the inside both blow to the right, and the whole ring moves to the right", parts: [
      { circle: [0, 0], r: [0.55, 1.5], dash: true, tone: "quiet", name: "ring" }, ...[1, -1].flatMap((s): Part[] => [{ dot: [0, 1.5 * s], tone: "gold", size: 2.6, name: "ring" }, ...[0.42, 0.78].map((r): Part => ({ arc: [0, 1.5 * s], r, from: s * 100, to: s * 400, tip: true, tone: "blue", weight: r > 0.5 ? "thin" : "normal", name: "whirls" }))]),
      ...[0.3, 0, -0.3].map((y): Part => ({ arrow: [[-1.1, y], [1.1, y]], tone: "blue", name: "through" })), { arrow: [[1.7, 0], [3.5, 0]], tone: "orange", weight: "thick", label: "the ring", side: "above", name: "moves" },
    ] },
  paintedLine: { kind: "free", shows: "A short painted arrow s on the water, from one drop to another. The first drop moves by v. The second moves by a little more. So a moment later the arrow s between them is longer and points a little another way", points: { T: [0, 0], P: [1.5, 0.5], T2: [2.7, -0.35], P2: [5, 0.85], Q: [4.2, 0.15] }, parts: [
      { arrow: "T P", tone: "orange", weight: "thick", label: "s", side: "above", name: "before" }, { arrow: "T T2", tone: "blue", label: "v", side: "below", name: "tail" }, { arrow: "P Q", tone: "blue", label: "v", side: "above", name: "tip" }, { arrow: "Q P2", tone: "purple", name: "change" }, { text: "(s · ∇) v", at: [5.25, 0.3], tone: "purple", name: "change" },
      { line: "T2 Q", dash: true, tone: "quiet", name: "before" }, { arrow: "T2 P2", tone: "orange", weight: "thick", name: "after" }, { text: "s later", at: [3.95, -0.32], tone: "orange", name: "after" }, ...["T", "P", "T2", "P2"].map((dot): Part => ({ dot, size: 1.4, name: "drops" })),
    ] },
} satisfies Record<string, Sketch>;

export const LESSON = lesson("dry-water", "Water without friction", "Why does pressure drop where water runs fast?", "Learn why pressure grows with depth, how to write Newton's law for flowing water, Bernoulli's principle, what makes a wing lift and a drain whirl, and what is missing from ideal water.", 136, [
  read("What makes a fluid a fluid?",
    "Put a brick on a table and push its top gently sideways. It holds. Do the same with a puddle of water, or with honey. It gives way. Honey gives way slowly, but it never holds. That is the difference. A solid can resist a steady sideways push. A fluid, which means a liquid or a gas, cannot. In the sketch both get the same push, the orange arrow. The solid leans a little and holds. The layers of the fluid slide over each other, on and on.",
    board.holdsOrNot,
    "So in a fluid at rest there are no sideways pushes at all. If there were one, something would still be moving. All that is left is a push straight at every surface. That push on each square meter is the pressure p, in newtons per square meter, also called pascals (Pa). The air around you pushes with about 100,000 of them."),
  work("The same in every direction", ["One thing follows at once. At any one spot the pressure is the same in every direction. Imagine a tiny wedge of water, resting. Its weight hardly counts, because when things shrink, their volume shrinks faster than their surface: ten times smaller has a hundredth of the surface and only a thousandth of the volume. So the pushes on its faces must balance alone. Say it is 3 tall and its slanted face is 5 long, and look only at what pushes sideways.", board.wedge], [
    ["Upright face: 3 p₁, to the right", "Pressure times area. For each unit of width the upright face has the area 3. Let the pressure on it be p₁.", point("upright", "push on the upright face")],
    ["Slanted face: 5 p₂, of which 3/5 points to the left", "The push goes straight at the slant, so it points partly down and partly to the left. How much is sideways? The arrow of the push is the slanted edge, given a quarter turn. So what was height, 3 of 5, is now sideways: the purple arrow.", point("slanted", "push on the slanted face", "+sideways")],
    ["3 p₁ = 3 p₂, so p₁ = p₂", "The flat face below pushes only upward. So these two must balance alone, or the wedge would move.", "5 p₂ times 3/5. What does the balance say about p₁ and p₂?", point("push on the upright face", "sideways", "push from below")],
  ], "For a wedge of any tilt it goes the same way: the slanted face is larger than the upright one, but just as much of its push is lost to other directions. So it only works if the pushes are equally strong per square meter. A diver's ears hurt just the same whichever way she turns her head."),
  read("Water at rest",
    "Why is there more pressure deeper down? Cut out, in your mind, an upright column of water with a bottom of one square meter and a height h, the golden one in the sketch. It is not falling, so the water below must carry it, together with the air above it.",
    board.column,
    "The column has the volume h, in cubic meters. So it weighs ρ g h, where ρ (rho) is the density, 1,000 kg in each cubic meter, and g is the pull of gravity on each kilogram, about 10 newtons. The air on top adds its own push, p₀. So",
    "p = p₀ + ρ g h",
    "In words: the pressure at depth h is the pressure p₀ at the surface plus the weight of the water above each square meter. The shape of the container does not come in. A thin pipe and a wide lake press equally hard at the same depth. If they did not, and you joined them there, water would flow from one to the other for ever."),
  number("How much does water press at a depth of 30 m, on top of the pressure of the air? Take g = 10 and give it in kilopascals (1 kPa = 1,000 Pa).", 300, "kPa", "ρ g h, with ρ = 1,000 kg/m³. Then divide by 1,000.", "1,000 × 10 × 30 = 300,000 Pa, or 300 kPa. That is three times the push of the whole atmosphere, and a diver feels it on top of the usual one."),
  read("The balance at every point",
    "For later we want the same rule for a tiny box of fluid. If the pressure is a bit greater on the left face than on the right, the box is pushed to the right, as in the left half of the sketch. In the lesson on sound we found how hard: the push on each cubic meter is the slope of the pressure, with a minus sign. In all three directions together that is −∇p. The sign ∇p, the gradient, is the arrow that points where p rises fastest. The minus says that fluid is pushed from high to low pressure.",
    board.tinyBox,
    "Gravity pulls with −ρ ∇φ, where φ (phi) is the height energy of each kilogram, g times the height. (It rises by g for each meter up. So this is an arrow of size ρ g, straight down.) At rest the two must cancel, as in the right half:",
    "−∇p − ρ ∇φ = 0",
    "If the density is the same everywhere, the two slopes are one: the sum p + ρ φ has no slope in any direction. And what has no slope never changes from place to place. So p + ρ φ is one fixed number in the whole pool. Go down by h, and ρ φ falls by ρ g h. So p must rise by ρ g h, as we just found.",
    "In the open air ρ gets smaller as you go up. There you must add the weight layer by thin layer, but the balance in each layer is the same."),
  ask("A room has a warm wall on the left and a cold wall on the right. Warm air is lighter. Can the air in this room stay at rest?", 2, [
    ["Yes, if the walls are left alone for long enough", "Waiting does not help as long as one wall is warmer. The pressure cannot balance the weight on both sides at once."],
    ["Yes, because air is too light to matter", "Light air has little weight, but it also needs only a little push to move."],
    ["No, it must circulate", "Right. Going up, the pressure drops faster in the cold air than in the warm air. If the two sides balance at the floor, they cannot balance at the ceiling. So air rises at the warm wall and sinks at the cold one. Rest is only possible if the density is the same all along each level. Sea breezes start in this way."],
  ]),
  read("How do you describe a river?",
    "Now let the water flow. For a thrown ball you say where it is. A river has no single place. So we do something else. We stand at every point and write down how fast the water there is going, and which way. That arrow is v. It may differ from point to point and from moment to moment, so v is a field, like the electric field. In the sketch each arrow stands at its own place in a river. They are short near the banks, long in the middle, and longest where the river is narrow.",
    board.river,
    "We also need the pressure p, the density ρ and sometimes the temperature. A fluid that conducts electricity needs still more."),
  read("Water does not vanish",
    "The first law is that water does not vanish. In each second the mass ρ v goes through each square meter that stands across the flow. If more flows out of a tiny box than into it, the box must get emptier:",
    "∇ · (ρ v) = −∂ρ/∂t",
    "The left side, the divergence, is what flows out of each cubic meter, less what flows in. The right side is how fast the density there falls. The curly ∂/∂t means the change with time at one fixed place.",
    "Now a great help. Water can hardly be squeezed. Even air is hardly squeezed as long as it flows much slower than sound. Around a car at 30 m/s its density changes by less than one percent. If ρ never changes, the right side is zero, and on the left we can divide by it. The law becomes",
    "∇ · v = 0",
    board.plugs,
    "What goes in comes out. Look at a pipe. In one second a plug of water as long as v goes past, and its volume is area times v. The purple frames show two such plugs. It must be the same volume all along: A₁ v₁ = A₂ v₂."),
  number("Water moves at 2 m/s in a pipe. The pipe narrows to one third of its area. How fast is it there, in m/s?", 6, "m/s", "The same amount has to get through each second.", "2 × 3 = 6 m/s. You use this when you put your thumb over part of a hose."),
  read("Newton's law for water",
    "The second law is Newton's, mass times acceleration equals force. Take one cubic meter of fluid. Its mass is ρ. So",
    "ρ × acceleration = −∇p − ρ ∇φ + f",
    "Three pushes act on it: the pressure, gravity, and the rubbing f of the neighboring fluid as it slides past. The rubbing makes everything much harder. So let us begin by throwing it out, and pretend that water has no friction whatever.",
    "The mathematician John von Neumann made fun of people who worked with this. He said they studied dry water, because they had left out what makes water wet. He was right, and at the end we will pay for it. But dry water is a good place to start, and some of what it teaches is true for real water."),
  read("Faster, though nothing changes",
    "We need the acceleration, and here is a trap. Watch a thin stream of water from a tap. Take a photo now, and another in a minute. They look the same. At each height the speed is always what it was. So ∂v/∂t is zero everywhere. Is the water not accelerating, then? It must be. It is falling!",
    board.tap,
    "The trouble is that ∂v/∂t looks at one place, and the water does not stay in one place. The stream keeps its shape, but the marked drop has moved on, to where the water is faster."),
  work("Go along with a drop", ["A drop runs along x with 3 m/s. The flow does not change with time, but the water farther on is faster: by 2 m/s for each meter. What acceleration does the drop feel?", board.ride], [
    ["In 0.01 s it moves on by 3 × 0.01 = 0.03 m", "Speed times time. With letters, vx Δt.", point("here", "+way")],
    ["There the water is faster by 2 × 0.03 = 0.06 m/s", "Slope times distance. With letters, vx Δt times the slope ∂v/∂x.", "How much faster is the water there?", point("+there", "+more")],
    ["0.06/0.01 = 6 m/s in each second", "Divide by the time, and Δt drops out. What is left is speed times slope, 3 × 2, or vx ∂v/∂x.", point("way", "more")],
    ["vx ∂v/∂x + vy ∂v/∂y + vz ∂v/∂z", "If the drop also moves along y and z, the same goes for them. Add them up. We write this (v · ∇) v for short."],
  ], "Six meters a second more in every second, and yet nothing in the river ever changes."),
  read("The equation of dry water",
    "The flow itself may change with time, too. That adds ∂v/∂t:",
    "acceleration = ∂v/∂t + (v · ∇) v",
    "In words: how v changes here, plus how v changes because you are carried along. Put it into Newton's law, leave out the friction, and divide by ρ. So the equation of dry water is",
    "∂v/∂t + (v · ∇) v = −∇p/ρ − ∇φ",
    "See that v appears twice in one term. Double the flow and this term gets four times as big. The laws of electric fields hold each field only once, so there you may add two answers and get a third. Here you cannot in general add two flows together and get a third, and it is where the trouble with water comes from."),
  ask("A calm river narrows. At every point the flow has been the same for days. Does a leaf that drifts into the narrow part accelerate?", 1, [
    ["No, because nothing in the river changes with time", "Nothing changes at a fixed place. But the leaf does not stay at a fixed place."],
    ["Yes, because it moves to a place where the water is faster", "Right. ∂v/∂t is zero, but (v · ∇) v is not. A steady flow can be full of acceleration."],
    ["Only if someone opens a lock upstream", "That would make the flow change with time as well. The leaf speeds up even without it."],
  ]),
  read("Does it turn on the spot?",
    "Drop a tiny paddle wheel into the water. As it drifts, does it turn? The answer is the vorticity, Ω (capital omega):",
    "Ω = ∇ × v",
    "∇ ×, the curl, measures the turning at a point: walk around a small loop, add up speed times distance, and divide by the area. Where the water runs against you, count it as minus.",
    "If a bucket of water turns as one block, making ω (small omega) radians a second, then Ω is twice ω, everywhere in it, as for the record in the lesson on outflow and circling. But look at a whirl in which the water goes around with a speed that falls as 1/r, where r is the distance from the middle. There Ω is zero, except at the very middle."),
  work("Two whirls, one loop", ["Let us check both on the same loop. Two circles around the middle have the radius 1 and 2. Go along the outer one through an angle of 1 radian, in to the inner one, back along it, and out again. So the outer arc is 2 long and the inner one is 1 long. On the two short sides the water runs across your way, and they count nothing. The orange arrows show how fast it runs.", board.oneLoop], [
    ["1/r whirl: outer arc 3 × 2 = 6, inner arc 6 × 1 = 6 the other way", "Say it runs at 6 where r = 1. Then it runs at 3 where r = 2.", point("left.outer", "left.inner")],
    ["6 − 6 = 0", "The outer side is longer, but the water there is slower by the same factor, and it all cancels. So there Ω is zero.", "Add the two arcs. What does the paddle wheel do?", point("left")],
    ["Bucket: outer arc 12 × 2 = 24, inner arc 6 × 1 = 6 the other way", "It turns as one block with ω = 6, so the speed is 6 r. Now the outer side is longer and faster.", point("right.outer", "right.inner")],
    ["(24 − 6)/1.5 = 12, twice ω", "Divide by the area between the arcs. A slice of pie with an angle of 1 radian has the area ½ r², so this is 2 − ½ = 1.5.", point("right")],
  ], "In the 1/r whirl a paddle wheel is carried around in a circle without turning on its axle."),
  read("Two rides at the fair",
    "A fairground has both. On a carousel your horse faces north, then west, then south. It turns as it goes around. In a cabin of a big wheel you also go around, but you stay upright all the way. Going around is one thing. Turning on the spot is another. (In the sketch the arrows show where the horse looks, and where your head is.)",
    board.rides),
  ask("A straight river runs fast in the middle and slowly near the bank. The water goes straight ahead everywhere. Does a small paddle wheel that floats near the bank turn?", 2, [
    ["No, because the water does not go around anything", "It need not. What counts is whether the wheel is pushed harder on one side than on the other."],
    ["Only where the river bends", "A bend is not needed. And there are bends in which it would not turn at all, like the 1/r whirl."],
    ["Yes", "Right. The blades on the side of the middle are pushed harder than those on the side of the bank. So there is vorticity in perfectly straight flow. Remember this. In the next lesson it will come from every wall."],
  ]),
  work("Splitting the hard term", ["Two different things are hidden in the hard term (v · ∇) v: the water gets faster, and it turns. Let us pull them apart. To keep it short, take a flow that stays in the plane of x and y."], [
    ["x part = vx ∂vx/∂x + vy ∂vx/∂y", "Our short sign, written out for the part vx."],
    ["x part = (vx ∂vx/∂x + vy ∂vy/∂x) − vy (∂vy/∂x − ∂vx/∂y)", "Now add vy ∂vy/∂x and take it away again. That changes nothing, but it lets us sort."],
    ["First bracket: the slope of ½ (vx² + vy²) along x", "For the slope of a square like vx² is 2 vx times the slope of vx. (From 3 to 3.01 the square goes from 9 to 9.06, up by 2 × 3 × 0.01.)"],
    ["Second bracket: Ω", "It is the curl, the part that stands upright on the plane.", "∂vy/∂x − ∂vx/∂y. Have you seen this before?"],
    ["−vy Ω is just the x part of Ω × v", "Ω stands upright and v lies flat. Their cross product is v, given a quarter turn and made Ω times as long: the arrow (−vy Ω, vx Ω). So it is an arrow at right angles to the flow."],
    ["(v · ∇) v = Ω × v + ½ ∇(v²)", "The y part works the same way, and so does a flow in all three directions."],
  ], "So one piece has the turning in it, and the other does not."),
  read("Test it in the bucket",
    "Let us test it in the bucket, where we know the answer. There the speed is ω r, and Ω is 2 ω.",
    "Ω × v is Ω times the speed, 2 ω × ω r. So it points inward, with size 2 ω² r: the orange arrow. And v² is ω² r². The slope of r² is 2 r, so v² grows outward with the slope 2 ω² r, and ½ ∇(v²) points outward, with size ω² r: the purple one.",
    board.inBucket,
    "Together: ω² r inward. That is just the acceleration of anything that goes around in a circle. It works."),
  work("Once none, never any", ["Now a trick. Let the density be the same everywhere, and take the curl of the whole equation of dry water. That asks how the turning changes. Remember from the lesson on fields: the curl of any gradient is zero, because on a hill you come back to the height where you began."], [
    ["On the right: nothing", "There are only gradients, of p/ρ and of φ. So pressure and gravity drop out. They push, but they do not twist."],
    ["½ ∇(v²) on the left: nothing", "The same goes for this one."],
    ["∂Ω/∂t + ∇ × (Ω × v) = 0", "Two terms remain. The curl of ∂v/∂t is ∂Ω/∂t, for it does not matter whether you first wait a moment or first take slopes."],
    ["If Ω = 0 everywhere now, then ∂Ω/∂t = 0", "The second term holds Ω, so it is zero as well. Then Ω is not changing, so it stays zero for ever.", "Suppose that nothing turns anywhere at this moment. What does the equation say about the next moment?"],
  ], "Dry water that starts without vorticity can never get any. Then the flow obeys only ∇ · v = 0 and ∇ × v = 0. Those are the laws of an electric field in empty space. Every trick for finding electric fields also finds flows of dry water."),
  read("Bernoulli's rule, from energy",
    "Now the most useful result. Let the flow be steady. Draw lines that point along v at every place. They are called streamlines, and in a steady flow the water moves along them.",
    "Take a thin bundle of water with streamlines for its walls, the colored one in the sketch. Nothing crosses these walls. It is like a pipe without a pipe. At the start its area is A₁, the speed v₁, the pressure p₁. At the end they are A₂, v₂, p₂. In a short time Δt a mass m goes in at the start, and the same mass comes out at the end.",
    board.bundle,
    "Without friction no energy is lost. So the work done on the bundle must show up as energy of the water."),
  work("Keep the books", ["What work do the pushes at the two ends do in the time Δt, and where does it go? (The water beside the bundle pushes too, but straight at its walls, across the motion. That does no work.)", board.books], [
    ["At the start: p₁ A₁ × v₁ Δt", "The water behind pushes with force p₁ A₁, pressure times area, through a distance v₁ Δt.", point("left.push", "left.way in", "left.in")],
    ["= p₁ m/ρ", "A₁ v₁ Δt is the volume that has come in, and volume is mass divided by density.", point("left.in")],
    ["At the far end: −p₂ m/ρ", "There the bundle has to push the water ahead of it, and that costs work. So the bundle gains (p₁ − p₂) m/ρ.", point("left.push back")],
    ["(p₁ − p₂) m/ρ = m (½ v₂² + φ₂) − m (½ v₁² + φ₁)", "In between, everything looks as before. All that has changed is that a mass m with speed v₁ and height energy φ₁ is gone, and one with v₂ and φ₂ has appeared.", "The flow is steady. So what has changed in the bundle after the time Δt?", point("left.in", "+right")],
    ["p₁ + ½ ρ v₁² + ρ φ₁ = p₂ + ½ ρ v₂² + ρ φ₂", "Multiply by ρ/m, and move everything that belongs to one end to one side."],
  ], "The two ends can be anywhere along the bundle. So this sum is the same everywhere on it."),
  read("What the rule says",
    "Put g h for φ, and we have",
    "p + ½ ρ v² + ρ g h = the same all along a streamline",
    "In words: pressure, plus motion energy, plus height energy, all for one cubic meter, add up to one number. Why does pressure count as energy? Because it is the work that the water behind does for each cubic meter that it pushes past. This is Bernoulli's rule. Daniel Bernoulli published the idea in 1738, and Leonhard Euler soon gave it this form. And with v = 0 we are back at water at rest."),
  work("The same rule from Newton", ["Is it the same number for all streamlines? Energy did not tell us. So go back to the equation of dry water, with the split form of the hard term."], [
    ["Ω × v + ½ ∇(v²) = −∇p/ρ − ∇φ", "In a steady flow ∂v/∂t is zero."],
    ["Ω × v = −∇(½ v² + p/ρ + φ)", "Bring every gradient to the right. The bracket is Bernoulli's sum again, only for each kilogram and not for each cubic meter."],
    ["Along the flow the left side is zero", "A cross product stands at right angles to both of its arrows. So it has no part along v.", "Which way does Ω × v point, compared with v?"],
    ["So along the flow the bracket has no slope", "If you go with the water, it never changes."],
  ], "That is Bernoulli's rule, straight from Newton's law."),
  read("When may you use it?",
    "Across the flow the bracket may change, so another streamline can have another number. But if Ω is zero everywhere, the left side is zero in every direction, and one number holds for all the water.",
    "Keep in mind what we assumed: the flow is steady, the density does not change, and there is no friction. Where one of these fails, do not trust the rule. (In a gas that gets squeezed, for example, some of the work goes into heat inside it, and you must count that too.)"),
  graph("Through a narrow place", "Water flows level through a pipe with a narrow part. Before you touch anything, guess: is the pressure in the narrow part higher or lower? Then make the narrow part narrower.", "bernoulli", "Lower. Many people expect squeezed water to press harder. But the water has to get faster on the way in, so something must push it forward: the pressure behind it must be greater than the pressure ahead. Half as wide means a quarter of the area and four times the speed. Double the speed of the whole flow, and the drop is four times as big. Engineers turn this around. They measure the drop to learn how fast the water runs."),
  work("Work one through: how far does it drop?", ["Water runs through a level pipe at 2 m/s. Then the pipe narrows to one third of its area. How much lower is the pressure there? Two open tubes stand on the pipe in the sketch: the harder the water presses, the higher it climbs in them.", board.openTubes], [
    ["3 × 2 = 6 m/s", "First find the new speed, because Bernoulli's rule asks for it. The same amount must get through a third of the area, so the water runs three times as fast.", point("v1", "+v2", "wide", "narrow")],
    ["p₁ + ½ ρ v₁² = p₂ + ½ ρ v₂²", "Now compare the two places. The pipe is level, so ρ g h is the same in both and drops out.", point("tubes", "v1", "v2")],
    ["p₁ − p₂ = ½ ρ (v₂² − v₁²)", "Bring the pressures to one side and the speeds to the other. This is the drop."],
    ["½ × 1,000 × (36 − 4) = 16,000 Pa", "Be careful to square first and subtract afterwards. If you square the difference of the speeds, 4 m/s, you get only half of the true drop.", "Put in 6 and 2. What comes first, squaring or subtracting?", point("+drop", "tubes")],
  ], "That is 16 kPa, the pressure under 1.6 m of water."),
  number("In another level pipe water runs at 1 m/s, and at 3 m/s in the narrow part. By how many kilopascals is the pressure lower there?", 4, "kPa", "½ ρ (v₂² − v₁²), with ρ = 1,000 kg/m³. Square first, then subtract.", "½ × 1,000 × (9 − 1) = 4,000 Pa, or 4 kPa. If you set a thin open tube upright on each part of the pipe, the water stands 40 cm lower in the second one. So you can read the flow off a ruler."),
  read("A hole in a tank",
    "A big tank has a small hole near the bottom. How fast does the water shoot out? Follow a streamline from the surface to the jet, the dotted one. At the surface the water hardly moves, and the pressure is that of the air. In the jet outside, the pressure is that of the air too. So p is the same at both ends, and only height and motion are left: ½ ρ v² = ρ g h. The ρ drops out. Multiply by 2 and take the root:",
    "v = √(2 g h)",
    board.hole,
    "Here h is the depth of the hole below the surface. It is just the speed of a stone dropped from the surface. Torricelli found it almost a century before Bernoulli."),
  number("A tank has a small hole 3.2 m below the water surface. How fast does the jet leave, with g = 10?", 8, "m/s", "v = √(2 g h).", "√(2 × 10 × 3.2) = √64 = 8 m/s. The size of the hole or the tank does not come in, as long as the hole is small."),
  read("Less than you would think",
    "How much comes out? You might say speed times the area of the hole. Measure it, and you get only about 62% of that. Look closely. Water comes to the hole from all sides, as the blue lines show, and it cannot turn a sharp corner. So the jet goes on shrinking for a little way after the hole. Its final area is 62% of the hole.",
    board.narrowJet),
  work("A jet you can work out", [
    "For one kind of hole you can work it out in your head. Let a short pipe stick inward into the tank, so that the water along the walls is at rest. Now compare two opposite walls. Each pushes the water back with ρ g h on every square meter, on top of the air. They cancel, as the small arrows do, except at the mouth of the pipe. There a piece of wall with the area A is missing. So the wall across from it pushes the water toward the pipe, and nothing pushes back: the orange arrow.",
    board.inwardPipe,
    "Force is momentum given in each second. So compare the push with the momentum that the jet, of area a, carries off."], [
    ["Push: ρ g h × A", "The push that drives out the jet is the pressure ρ g h times the area A of the pipe.", point("push", "A")],
    ["Mass each second: ρ a v", "In a second a piece of jet as long as v goes out, with the area a.", point("jet")],
    ["Momentum each second: ρ a v × v", "Mass times speed."],
    ["ρ g h A = ρ a v²", "The push must equal the momentum that leaves each second.", point("push", "jet")],
    ["g h A = 2 g h a, so a = A/2", "We just found that v² is 2 g h. Then g h drops out as well.", "What do you know about v², from Torricelli's rule?", point("A", "jet")],
  ], "The jet is exactly half as big as the hole."),
  graph("Where should the hole be?", "A tank stands on the ground. Drill a hole at some depth and the jet flies off sideways. Where must the hole be for the jet to land farthest away?", "jetrange", "Halfway down. A hole near the top gives a slow jet with a long fall. A hole near the ground gives a fast jet that lands at once. In the middle the two balance, and the jet lands as far away as the water is deep. Holes equally far above and below the middle send their jets to the same spot. In a real tank friction makes it a little less."),
  work("Going deeper: why halfway", ["The water stands 1.6 m high, and the hole is at the depth d. Let g be 10. How far does the jet get before it hits the ground?", board.threeJets], [
    ["Speed: √(2 g d)", "Torricelli's rule, with d for the depth.", point("d")],
    ["Time to fall: √(2 (1.6 − d)/g)", "The hole is 1.6 − d above the ground. In the time t a thing falls ½ g t², sideways motion or not.", point("fall")],
    ["Way = speed × time = 2 √(d (1.6 − d))", "Under the roots g drops out, and 2 × 2 is 4.", point("first")],
    ["d = 0.4: 1.39 m. d = 0.8: 1.6 m. d = 1.2: 1.39 m", "d and 1.6 − d change places when you go from 0.4 to 1.2. So the two jets land on the same spot. Two numbers with a fixed sum have the greatest product when they are equal.", "Try a depth of 0.4, of 0.8 and of 1.2 m.", point("first", "+middle", "+low")],
  ], "In the middle the way is 1.6 m, just the depth of the water."),
  read("Blow, and it sticks",
    "Push a pin through the middle of a small piece of card. Hold the card under a thread spool, with the pin in the hole to keep it centered. Now blow down through the spool as hard as you like. You would expect to blow the card away. Instead it hangs there, and drops when you stop.",
    board.spool,
    "Why? The air has to escape sideways through the thin gap. Near the hole it has little room, so it is fast. As it spreads out toward the edge it has more room, so it slows down. At the edge its pressure is that of the room. Farther in it moves faster, so its pressure is lower than that of the room. The still air below the card pushes it up: the orange arrows. Right under the hole, where the stream hits it, the card is pushed down. But that is a small spot, and the thin gap around it is much larger."),
  read("Not every fast stream",
    "A warning. Bernoulli compares places along one flow. It does not say that every fast stream of air has low pressure. A jet from your mouth, out in the open, has the same pressure as the room. What it does to things depends on how it bends."),
  ask("Hold a strip of paper by one end, so that it droops, and blow along its top side. It rises. What is the best reason?", 0, [
    ["The stream clings to the curved paper and bends down, so the paper is pulled up", "Right. To bend the stream downward, the pressure on its outer side must be higher than next to the paper. The outer side is at room pressure, so next to the paper it is lower."],
    ["Your breath is fast, and fast air always has low pressure", "Let the strip hang straight down and blow along one side. It hardly moves, although the air is just as fast. The curve matters."],
    ["Your breath is warm and carries the paper along", "A stream of cold air does the same."],
  ]),
  read("Around a post",
    "Let dry water stream past a round post that stands across it. The water divides, runs around both sides and closes again behind. With ∇ · v = 0, ∇ × v = 0 and no flow into the post, you can work the whole thing out. Right at the front the water is at rest. At the sides it goes twice as fast as the stream. At the back it is at rest again. (In the sketch you look along the post, so its two sides are above and below.)",
    board.post,
    "Why twice? In the lesson on analogies we kept the water out of a ball by adding the flow of a dipole, a source and a drain close together. At the front it must push out as hard as the stream pushes in. Its part that runs around the ball is half as strong as that, so at the sides the water ran one and a half times as fast as the stream.",
    "A post is long, so there the added flow can spread only sideways, and it fades more slowly, as 1/r² and not as 1/r³. Its two parts then turn out equally strong, and at the sides it adds as much as the stream itself. So the ball had 1 + ½, and the post has 1 + 1."),
  work("Count the blocked water", ["Can we check that second 1? Yes, by counting water. Let V be the speed of the stream far away and a the radius of the post. Look at the upper half only, and at one meter of the post's length.", board.squeezedPast], [
    ["Blocked in each second: V × a", "The upper half of the post stands in the way of a strip of the stream with the height a. Water does not vanish, so this much must squeeze past above the post, on top of what streams there already.", point("blocked")],
    ["Added speed above the post: U a²/r²", "U is what is added right at the post, where r = a. Farther out it fades as 1/r². (A long tap alone would fade as 1/r, for its water spreads over circles. Of a tap and a drain side by side only the slope of that is left, and it goes as 1/r².)", point("+added")],
    ["Added up from the post outward: U a² × 1/a = U a", "Adding up 1/r² from a outward gives 1/a. We did this sum for the voltage of a charge.", point("added")],
    ["U a = V a, so U = V", "Just as much as was blocked, for it is the same water.", "How much water must the added flow carry in all?", point("blocked", "added")],
  ], "So at the sides the water runs with V + V, twice as fast as the stream. And straight out to the side, at the distance r from the middle, it runs with V (1 + a²/r²). (The steps called “Going deeper” find the flow at every point.)"),
  read("A riddle for d'Alembert",
    "Now use Bernoulli. Where the water is at rest the pressure is high, and where it is fast the pressure is low. So the pressure is high at the front, low at the sides, and high at the back. The back looks exactly like the front, seen in a mirror. So the push from behind equals the push from the front. The total force of the stream on the post is zero! (In the sketch the blue arrows press on the post. The orange ones point outward, where the pressure is lower than far away.)",
    board.pressures,
    "The French mathematician d'Alembert at first refused to believe such a thing. In 1768 he had to admit that the theory says so, and he left the riddle to those who came after him. It holds for a body of any shape, deep inside a steady stream that has no vorticity. The answer is not small. It is exactly zero. Put your hand out of a car window. Zero is not what you feel."),
  read("Going deeper: the water around a post",
    "(Steps called “Going deeper” work out in full what the others only use. You can pass them by.) We want a flow that is even far away and never runs into the post. Let x point along the stream and y across it. The middle of the post is at x = 0 and y = 0, and its radius is a. What must we add to the even stream?",
    "Think of a long thin pipe full of holes that lets out water evenly on all sides. All this water must cross every circle around the pipe, and a circle of radius r is 2 π r long. So the water slows down as c/r, where c is a fixed number.",
    board.outOfThePipe,
    "It goes straight outward, so the arrow has the parts c x/r² and c y/r². (The arrow from the pipe to you has the parts x and y and the length r. Divide by r, and its length is 1. Then make it c/r long. So in the sketch the small triangle has the shape of the large one.) Outside the pipe this flow loses no water, and it does not turn."),
  work("Going deeper: a tap and a drain", ["Now put such a tap a little upstream of the middle, and a drain of the same strength just as far downstream. (The dotted circle in the sketch is the skin of the post.) The two nearly cancel. What is left is their distance d times the slope of the tap's flow along x. For it is the difference of two values of the same flow, a small step d apart. We need that slope.", board.tapAndDrain], [
    ["r² grows by 2 x Δx", "r² is x² + y². When x grows by a tiny Δx, x² grows by 2 x Δx, and y² stays."],
    ["The slope of 1/r² is −2 x/r⁴", "If r² grows by a small share, 1/r² shrinks by the same share. The share is 2 x Δx/r², and of 1/r² that is 2 x Δx/r⁴."],
    ["The slope of c x/r² is c (1/r² − 2 x²/r⁴)", "The slope of a product: the slope of x, which is 1, times 1/r², plus x times the slope of 1/r²."],
    ["The slope of c y/r² is −2 c x y/r⁴", "Here y does not change, so only the second piece is there."],
    ["x part = D (1/r² − 2 x²/r⁴) and y part = −2 D x y/r⁴", "Multiply by the distance d, and write D for the fixed number c d. This is the added flow.", point("lines")],
  ], "This is the flat brother of a dipole. Tap and drain sit inside the post, so out in the water it obeys both laws, whatever D is. In each of the two laws v appears only once, so the sum of this flow and the stream obeys them too. And the added flow fades as 1/r², so far away the stream stays even."),
  work("Going deeper: choose the strength", ["Now choose D. At the very front the added flow must stop the stream V. Then see whether it is right for the rest of the post too.", board.onTheSkin], [
    ["At the front the added flow is −D/a²", "At the very front, x is −a and y is 0. So D (1/a² − 2 a²/a⁴) is left.", point("front")],
    ["D = V a²", "It must stop the stream V.", point("front")],
    ["x = −a cos θ and y = a sin θ", "Any other point on the surface. Measure the angle θ from the front, up over the top.", point("+point")],
    ["vx = V + V (1 − 2 cos² θ) = 2 V sin² θ", "Put this in, with r = a. Together that is 2 V (1 − cos² θ), and sin² θ + cos² θ = 1."],
    ["vy = 2 V sin θ cos θ", "−2 D x y/r⁴ with the same x and y. The two minus signs make a plus."],
  ], "So at every point of the surface we know the arrow. Does it run into the post?"),
  read("Going deeper: along the post and not into it",
    "Take out what they share, 2 V sin θ. What is left is the arrow with the parts sin θ and cos θ. Its length is 1. Compare it with the arrow from the middle of the post to our point, which has the parts −cos θ and sin θ. Multiply the matching parts and add: you get zero, so the two are at right angles, as in the sketch. So the water nowhere runs into the post, and it slides along it with the speed",
    "v = 2 V sin θ",
    board.alongTheSkin,
    "At the front that is zero, at the sides 2 V, and at the back zero again.",
    "And farther out to the side? There x = 0, so only V + D/r² is left. The stream has the speed V (1 + a²/r²). Three radii from the middle it is only a ninth faster than far away."),
  number("A stream of 4 m/s flows past a round post with a radius of 10 cm. How fast is the water straight out to the side, 20 cm from the middle of the post?", 5, "m/s", "V (1 + a²/r²), and a/r is one half.", "4 × (1 + ¼) = 5 m/s. Right at the post it is 8 m/s. The water that had to make room for the post hurries past close to it, and farther out hardly anything has changed."),
  number("At the very front of a post the water is brought to rest. The stream runs at 4 m/s. By how many kilopascals is the pressure there greater than in the stream far away?", 8, "kPa", "The height is the same, so p + ½ ρ v² = p at the front, with ρ = 1,000 kg/m³.", "½ × 1,000 × 4² = 8,000 Pa, or 8 kPa. This part of the theory is right for real water and real air too. A plane carries a thin tube that points forward. The air stops at its mouth, and from the extra pressure the pilot reads the speed."),
  read("Going around, and lift",
    "There is a second flow that fits around a post: the water circles it, with a speed that falls as 1/r. Again nothing turns on the spot, so Ω is zero in all of the water. Still, walk once around the post and add up speed times distance. You do not get zero, for this loop has not only water inside it but also the post. The sum is called the circulation, Γ (capital gamma). On a circle it is v times 2 π r, so",
    "v = Γ / (2 π r)",
    "This is just how the magnetic field circles a wire. The post plays the part of the wire.",
    "Now let the stream flow and the water circle, both at once. Did we not say that flows cannot be added? In general not, because of the hard term. But without vorticity only ∇ · v = 0 and ∇ × v = 0 count, and they hold v only once. So here the two velocities do add."),
  read("Fast above, slow below",
    "Above the post they point the same way, so the water there is fast. Below they are opposed, so it is slow. By Bernoulli the pressure is lower above than below, and the post is lifted. (On the right you see both flows added.) On each meter of its length the lift is",
    "F = ρ V Γ",
    board.twoFlows,
    "with V the speed of the stream far away. In words: density, times stream, times circulation. We will see in a moment where it comes from.",
    "This is the first reason why a spinning ball curves. Its skin drags some air around with it. For that you need friction, which dry water does not have. (On a real ball the disturbed air behind it is also thrown off to one side, so the formula gives only a rough idea.)"),
  read("A wing without spinning",
    "A wing does the same without spinning. Its back edge is sharp, and air cannot whip around it. The flow settles so that it leaves the edge smoothly, and that takes just enough circulation. Follow the lines in the sketch to the back edge.",
    board.wing,
    "You may have heard that the air above hurries because it must meet its old neighbors at the back. That is not so. It arrives well before them."),
  graph("Lift from circling", "Water streams past a post from the left. The graph follows the pressure along the surface, once around. Start without circling. Compare front and back, then top and bottom. Now add some circling.", "spinlift", "Without circling there are two equal dips, at the top and at the bottom, and everything cancels. With circling, the dip at the top becomes deep and the one at the bottom fills up. The post is pulled upward. But front and back stay equal, so still nothing pushes it along with the stream. So this stream lifts the post but does not push it along at all. For a real wing even dry air would do a little more. A wing has ends, whirls trail off from its tips, and making them costs some push."),
  work("Where the lift comes from", ["Can we get ρ V Γ out of that graph? Yes. Let the post have the radius a, and measure the angle θ from its front, up over the top. The stream alone runs along the surface with the speed 2 V sin θ: zero at the front, 2 V at the top. The circling adds the same speed v everywhere.", board.liftShare], [
    ["(2 V sin θ + v)² = 4 V² sin² θ + 4 V v sin θ + v²", "Bernoulli asks for the square of the sum."],
    ["Only 4 V v sin θ can lift", "The first part is the same above and below, and the last is the same all around. Neither can lift. But in the middle part sin θ is plus above and minus below.", "Which of the three parts is different above and below?", point("+above", "+below")],
    ["It takes 2 ρ V v sin θ off the pressure", "By Bernoulli it is ½ ρ × 4 V v sin θ. Below the post that means pressure is added.", point("above", "below", "+amount")],
    ["Each square meter is lifted with 2 ρ V v sin² θ", "The surface is slanted, so only the share sin θ of this points upward: all of it at the top, nothing at the front.", point("θ", "above", "amount", "+upward")],
  ], "Now it only has to be added up, once around."),
  read("Once around the post",
    "The average of sin² θ, once around, is ½, because sin² θ and cos² θ add up to 1 and have equal shares in it. And each meter of post has 2 π a square meters of surface. Take 2 ρ V v, half of it, times this area:",
    "F = ρ V v × 2 π a",
    "But v × 2 π a, the speed times the way around, is the circulation Γ. So",
    "F = ρ V Γ",
    "The size of the post has dropped out. The same formula holds for a wing of any shape, as the next steps show."),
  read("Going deeper: a wing of any shape",
    "How can we find the lift if we do not know the shape? By going far away. Draw a huge circle of radius r around the wing. Out there the wing is only a dot. What is left is the stream V and the circling, v = Γ/(2 π r). Every other disturbance dies away faster, as the a²/r² of the post did, and a very large circle does not notice it. (Air that streams straight outward would also fade only as 1/r. But for that there would have to be a tap inside the wing.)",
    "Take the air inside the circle, for one meter of the wing's length. The flow is steady, so its momentum does not change. Two things give it upward momentum: the push of the air outside, and the air that comes in and goes out. The wing must push it down just as strongly. So let us add up the two. (We leave out the weight of the air, and the slow change of pressure with height that carries it.)",
    board.greatCircle,
    "Measure θ from the front again, up over the top. The circling goes up in front of the wing, along the stream above it, down behind it, and against the stream below, as the orange arrows show. Its part along the stream is v sin θ, and its upward part is v cos θ."),
  work("Going deeper: the push on the great circle", ["First the push. How hard does the air outside press on the circle, and which way? Bernoulli asks for the speed there. In the sketch the stream V and the circling v are added.", board.farOutSpeed], [
    ["Speed² = V² + 2 V v sin θ + v²", "Along the stream the speed is V + v sin θ, across it v cos θ. Square both and add. sin² θ and cos² θ make 1. Far out the last piece is too small to count.", point("speed", "V", "parts")],
    ["The pressure is lowered by ρ V v sin θ", "By Bernoulli, ½ ρ times the middle piece. Above the wing the air outside pushes down less, and below it pushes up more."],
    ["Upward on each square meter: ρ V v sin² θ", "As on the post, only the share sin θ of this counts as upward."],
    ["From the pressure: ½ ρ V v × 2 π r = ½ ρ V Γ", "The average of sin² θ is ½, and each meter of wing has 2 π r square meters of circle."],
  ], "That is only half of the lift."),
  work("Going deeper: the momentum that goes through", ["Now the momentum. How much air comes in through the circle, and how fast does it rise? The arrows in the sketch show how the air runs, in front of the wing and behind it.", board.inAndOut], [
    ["Through each square meter the mass ρ V cos θ comes in every second", "In front it really comes in. Behind, cos θ is minus, and it goes out. (The circling runs along the circle, so it carries nothing through.)", point("in", "out")],
    ["Each kilogram has the upward speed v cos θ", "Up in front, down behind."],
    ["The gain on each square meter is ρ V v cos² θ", "Mass times speed. It is never minus, because air that rises comes in, and air that sinks goes out.", "Behind the wing cos θ is minus in both. What does that do to the product?"],
    ["From the momentum: ½ ρ V v × 2 π r = ½ ρ V Γ", "The average of cos² θ is ½ as well."],
  ], "The same once more."),
  read("Going deeper: the whole lift",
    "Together that is ρ V Γ. The wing pushes the air down with this force, so the air pushes the wing up with the same:",
    "F = ρ V Γ",
    "The radius has dropped out, and we never asked for the shape.",
    "What about a force along the stream? The same two sums then hold sin θ cos θ, which is as often plus as minus, and they give zero. So here is d'Alembert's riddle for a long body of any shape. Dry water can lift it, but not drag it along."),
  ask("On the great circle, half of the lift came from the momentum of the air. What does someone see who watches the air pass the wing?", 1, [
    ["The air comes in level and leaves faster than it came", "Then the wing would push the air backward, like a propeller, and would itself be pushed forward. That is not lift."],
    ["The air rises a little before it reaches the wing, and sinks a little behind it", "Right. The wing takes rising air and turns it into sinking air. To do that it must push the air down, so the air pushes the wing up."],
    ["The air slows down and gives its motion to the wing", "That would push the wing along with the stream. It is drag, and here there is none."],
  ]),
  number("Air of density 1.2 kg/m³ meets a wing at 50 m/s. The circulation around the wing is 10 m²/s. How much lift does each meter of the wing get?", 600, "N", "F = ρ V Γ.", "1.2 × 50 × 10 = 600 N on each meter, enough for a person of about 60 kg. With 10 meters of wing on each side, that is more than a tonne."),
  read("Down the drain",
    "Let a bathtub drain. A hole appears in the water, as deep as your finger. Why? The water starts out with a little turning. As it is drawn inward, no force twists it, since the pressure pushes straight toward the middle. So each piece keeps its turning momentum, mass times speed times distance from the middle. Half the distance, twice the speed: compare the two orange arrows. That is our 1/r whirl again. At the same time the water moves slowly inward, so each piece follows a spiral.",
    board.spiral,
    "The surface shows the pressure. All along it the pressure is that of the air, so in Bernoulli's rule only two terms are left: ρ g h + ½ ρ v² is the same everywhere on the surface. (There is no vorticity, so one number holds for all the water.) Where v is large the surface must be low."),
  work("How deep is the dent?", ["Far out the water hardly moves, and there the surface is level. Say it runs at 0.1 m/s when it is 10 cm from the middle. Take g = 10."], [
    ["ρ g × depth = ½ ρ v²", "What the water has gained in motion energy it must have lost in height energy."],
    ["depth = v²/(2 g)", "The ρ drops out."],
    ["10 cm out: 0.01/20 = 0.0005 m", "Half a millimeter. You would not see it."],
    ["1 cm out: 1/20 = 0.05 m", "Ten times nearer, so ten times faster, 1 m/s. The dent is 5 cm deep.", "Now go in to 1 cm. How fast is the water there, and how deep is the dent?"],
    ["depth of the dent = v² / (2 g) = Γ² / (8 π² g r²)", "The same with letters, with v = Γ/(2 π r). Square it, and 2 × 4 makes the 8."],
  ], "Half the distance gives four times the dent. At the very middle the formula would need endless speed. Before that, air takes over."),
  graph("The shape of the hole", "Set how fast the water goes around at 10 cm from the middle.", "drainwhirl", "The surface is almost flat until close to the middle. Then it falls away like a well. Double the speed and every dent is four times as deep. Water that drifts along at only 10 cm/s far out is already doing 1 m/s when it is 1 cm from the middle."),
  read("The Earth does not decide it",
    "Which way does it turn? In a bathtub that depends on how you filled it, or on how you got out. The turning of the Earth is far too slow to decide it, except in a very careful experiment with a round tank that has stood still for a day."),
  read("Threads of turning",
    "Draw lines along Ω, the way one draws lines of magnetic field. They run along the axles of all the little whirls. What do they do as the water flows?",
    "The equation for Ω has a beautiful answer, found by Helmholtz in 1858. The lines are carried along by the water, as if they were painted on it. And for a bundle of them, Ω times its cross section never changes. (By Stokes's theorem this product is the circulation around the bundle.)",
    board.stretchedRod,
    "You can see why. Take a small turning rod of water. Let the flow stretch it. Its volume is fixed, so it gets thinner. No friction can twist it, so it keeps its turning momentum, and like a skater who pulls in her arms it spins faster. A third of the cross section, three times the spin, as on the right. (Turning momentum goes as spin times radius squared, and radius squared goes as the cross section.) Air drawn up under a thunderstorm can turn a slow whirl into a tornado this way. (Later, some steps called “Going deeper” get the whole theorem from the equation.)"),
  ask("A thin rod of dry water spins. The flow stretches it to twice its length. What happens to its spin?", 1, [
    ["It halves, as the spin is spread over a longer rod", "The rod does get longer, but it also gets thinner. All its water is now closer to the axle."],
    ["It doubles", "Right. Twice as long means half the cross section, and Ω times the cross section stays the same."],
    ["It stays the same, as there is no friction", "Without friction the turning momentum stays. But with the water closer to the axle, the same turning momentum means faster spin."],
  ]),
  read("Rings of smoke",
    "If you know where the threads are, you know the flow. The laws ∇ × v = Ω and ∇ · v = 0 are the laws of the magnetic field of a current, with other letters. So each thread makes the water circle around it, just as each wire makes a magnetic field that circles it. The lines also never end inside the water, because ∇ · Ω = 0, just as ∇ · B = 0. They close on themselves, or they run to a wall or to the surface.",
    "Take a box with a round hole, fill it with smoke, and tap the back. Out comes a ring: a whirl bent into a circle. Each part of it is carried along by the flow of all the other parts. They all blow forward through the ring, and each part feels that at its own place. So the ring walks through the room and takes its smoke with it. (The sketch shows a ring cut through from the side, so you see one whirl above and one below.)",
    board.smokeRing,
    "Send a second one after it. The one behind shrinks, speeds up and slips through the one in front. Then they change places."),
  work("Going deeper: why the threads ride along", ["Helmholtz's theorem hides in ∂Ω/∂t + ∇ × (Ω × v) = 0. We take the second term apart. Its x part will do."], [
    ["∂/∂y (Ω_x vy − Ω_y vx) − ∂/∂z (Ω_z vx − Ω_x vz)", "The x part of a curl is the slope along y of the z part, less the slope along z of the y part. And by the rule for a cross product these parts of Ω × v are Ω_x vy − Ω_y vx and Ω_z vx − Ω_x vz."],
    ["(vy ∂Ω_x/∂y + vz ∂Ω_x/∂z) − vx (∂Ω_y/∂y + ∂Ω_z/∂z)", "The slope of a product is the slope of the first times the second, plus the first times the slope of the second. That makes eight pieces. Sort them into four heaps. Here are the first two, with the slopes of Ω."],
    ["− (Ω_y ∂vx/∂y + Ω_z ∂vx/∂z) + Ω_x (∂vy/∂y + ∂vz/∂z)", "And here are the other two, with the slopes of v."],
    ["The second heap is vx ∂Ω_x/∂x", "Now use that a curl has no outflow, ∇ · Ω = 0. It says that ∂Ω_y/∂y + ∂Ω_z/∂z is the same as −∂Ω_x/∂x. So this is just the piece that the first heap was missing."],
    ["The fourth heap is −Ω_x ∂vx/∂x", "∇ · v = 0 does the same here. It is just what the third was missing.", "And what does ∇ · v = 0 make of the last heap?"],
    ["∇ × (Ω × v) = (v · ∇) Ω − (Ω · ∇) v", "The first two heaps are now all three directions of (v · ∇) Ω, the last two those of (Ω · ∇) v. The y and z parts go the same way."],
  ], "So the law for the vorticity becomes ∂Ω/∂t + (v · ∇) Ω = (Ω · ∇) v."),
  read("Going deeper: a painted line",
    "Read the law. The left side is an old friend. It is the change that you see when you ride along with the water. The right side tells how v differs from one end of a small arrow to the other, if you lay the arrow along Ω.",
    board.paintedLine,
    "Now paint a short line on the water, from one drop to a drop close by, and call this arrow s. It is orange in the sketch. Its tail goes with the water, and so does its tip. But at the tip the water has a slightly different speed, by (s · ∇) v, which is the slope of v along the arrow, times its length. So if you ride along, you see the arrow change each second by",
    "change of s = (s · ∇) v",
    "That is the same rule, with s in place of Ω! So choose a painted line that lies along Ω now. Then Ω is some number times s. Both change by the same rule from then on, so Ω stays that number times s for ever. The thread stays on its painted drops, and if the line gets twice as long, Ω gets twice as strong."),
  read("Going deeper: and the cross section?",
    "And the cross section A? The bit of thread is a tiny rod with the volume A s, and water cannot be squeezed. So A shrinks just as s grows. Ω grows as s does, so Ω times A stays the same. That is all of Helmholtz's theorem.",
    "One check. If the water moves only in the plane of x and y, Ω points straight out of that plane, and in that direction nothing changes. Then the right side is zero: no thread is stretched, and each drop keeps its Ω for ever."),
  read("What is wrong with it",
    "By our own equation, dry water without vorticity stays without it for ever. Then how did the smoke ring get started? And who set the air around the wing going? And why does a stream push a post? Dry water has no answer.",
    "You might hope that real water, with its very small friction, is almost like dry water. In the middle of a stream it often is, and there Bernoulli works well. But close to any surface even the smallest friction matters. It makes whirls there, and the stream carries them off. That is the next lesson."),
  read("Dry water in a cup",
    "Does dry water exist? Nearly. Below about 2.2 degrees above absolute zero, a part of liquid helium flows with no friction at all. But it cannot swirl as it likes. Its whirls come only in whole steps of one fixed circulation. That is quantum mechanics, in something you could pour into a cup. It would not stay there. It creeps up the inside of the cup, over the rim, and drips off below."),
], [
  "A fluid at rest pushes straight at every surface, and p = p₀ + ρ g h.",
  "Water is not lost: ∇ · v = 0, so a narrower pipe means faster flow.",
  "Water can speed up in a steady flow, because it moves to where the flow is faster.",
  "Bernoulli: p + ½ ρ v² + ρ g h stays the same along a streamline.",
  "Circulation around a wing or a spinning ball gives lift, F = ρ V Γ.",
  "In dry water, whirls move with the water. They never begin and never end.",
  "A steady stream of dry water would put no drag on a post or a ball. So the missing friction matters, and the next lesson puts it back.",
]);
