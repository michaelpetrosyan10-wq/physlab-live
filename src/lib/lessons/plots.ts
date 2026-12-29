/** Live graphs for the lessons. Each is a formula, a few sliders and a readout. */
import type { ColorRole } from "@/lib/lab/modules";

type P = Record<string, number>;
export interface PlotSpec {
  x: [label: string, min: number, max: number];
  y: [label: string, min: number, max: number];
  sliders: [key: string, label: string, min: number, max: number, step: number, initial: number, unit: string][];
  curves: [name: string, color: ColorRole | "ink", f: (x: number, p: P) => number][];
  readout?: (p: P) => [label: string, value: string][];
}

const { PI, sin, cos, exp, sqrt, abs } = Math;
const f = (n: number, digits = 2) => n.toFixed(digits).replace(/^-/, "\u2212");
/** Total light from n slits, scaled so the brightest point is 1. */
export const slits = (n: number, phase: number) => (abs(sin(phase / 2)) < 1e-6 ? 1 : (sin((n * phase) / 2) / (n * sin(phase / 2))) ** 2);
export const response = (r: number, damping: number) => 1 / sqrt((1 - r * r) ** 2 + (damping * r) ** 2);

/** A block let go at 0.5 m on a spring with a = −4 x, worked out in steps of h seconds. */
const springSteps = (t: number, h: number, half: boolean) => {
  const n = Math.floor(t / h + 1e-9);
  let x = 0.5, v = half ? -2 * x * h : 0;
  for (let i = 0; i < n; i++) {
    const old = x;
    x += h * v;
    v -= 4 * h * (half ? x : old);
  }
  return x + (t - n * h) * v;
};
/** One electron and two protons, solved exactly every 0.02 nm from 0.04 nm: middle of the two levels, and half the gap, in eV. */
const ION_MIDDLE = [20.797, 10.785, 6.171, 3.642, 2.156, 1.258, 0.713, 0.383, 0.187, 0.074, 0.012, -0.019, -0.033, -0.036, -0.035, -0.032, -0.028, -0.023, -0.02];
const ION_LINK = [14.16, 11.019, 8.443, 6.417, 4.866, 3.691, 2.802, 2.126, 1.61, 1.217, 0.915, 0.686, 0.511, 0.379, 0.279, 0.205, 0.15, 0.109, 0.079];
/** Smooth curve through one of these lists, nm nanometers between the protons. */
const ionAt = (list: number[], nm: number) => {
  const s = (nm - 0.04) / 0.02, i = Math.min(17, Math.max(0, Math.floor(s))), u = s - i;
  const [b, c] = [list[i], list[i + 1]], a = list[i - 1] ?? 2 * b - c, d = list[i + 2] ?? 2 * c - b;
  return b + (u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * b - a - 3 * c + d)))) / 2;
};
/** Heat, in watts per square meter, out of a room at 20 °C through 20 cm of brick and p.d cm of foam, with p.o °C outside. */
const wallFlow = (p: P) => (20 - p.o) / (0.2 / 0.6 + p.d / 3.5);
/** Force between two neutral atoms, scaled so that the strongest pull is −1. */
const atomForce = (r: number) => (r ** -13 - r ** -7) / 0.2242;
/** Measured drag number of a long smooth post, roughly. Both numbers are powers of ten. */
const POST_DRAG = [[-1, 1.76], [0, 1.02], [1, 0.45], [1.6, 0.18], [2, 0.13], [3, -0.01], [3.5, -0.02], [4, 0.05], [5, 0.08], [5.3, 0.08], [5.4, 0.04], [5.6, -0.5], [6, -0.46], [6.5, -0.21], [7, -0.15]];
const postDrag = (s: number) => {
  const i = Math.max(1, POST_DRAG.findIndex(([at], k) => k > 0 && s <= at + 1e-9)), [a, ya] = POST_DRAG[i - 1], [b, yb] = POST_DRAG[i];
  return ya + ((yb - ya) * (s - a)) / (b - a);
};
/** Gravity x Earth radii from the center, compared with the surface, for an even core out to 0.55 with a share s of the mass. */
const coreGravity = (x: number, s: number) => (x < 0.55 ? (s * x) / 0.55 ** 3 : (s + (1 - s) * Math.min(1, (x ** 3 - 0.55 ** 3) / (1 - 0.55 ** 3))) / (x * x));
/** Extra time, in 10⁻¹⁶ s, on the clock of a ball thrown h meters up and caught after t seconds. */
const ownClock = (h: number, t: number) => ((t * (2 * 9.8 * h) - (8 * h * h) / t) / 3 / 8.988e16) * 1e16;

/** Angle, in radians, at which you see a charge circling at v times light speed, a time m (in radians of its turning) after the flash. */
const seenAngle = (m: number, v: number) => {
  let low = m - 1, high = m + 1;
  for (let i = 0; i < 30; i++) {
    const middle = (low + high) / 2;
    if (middle - v * sin(middle) < m) low = middle;
    else high = middle;
  }
  return low;
};
/** Govardovskii's curve for how well a pigment with its peak at `peak` catches light of a given wavelength, both in nanometers. */
export const pigment = (wavelength: number, peak: number) => {
  const x = peak / wavelength, a = 0.8795 + 0.0459 * exp(-((peak - 300) ** 2) / 11940);
  return 1 / (exp(69.7 * (a - x)) + exp(28 * (0.922 - x)) + exp(-14.9 * (1.104 - x)) + 0.674);
};
const dayEye = (nm: number) => exp(-285.4 * (nm / 1000 - 0.559) ** 2);
const nightEye = (nm: number) => exp(-321 * (nm / 1000 - 0.503) ** 2);
/** How much of a screen's red, green and blue lamps matches a pure light: Wyman's fit to the 1931 color-matching data, in the lamps of a standard screen. */
const lampRecipe = (nm: number) => {
  const g = (m: number, a: number, b: number) => exp(-0.5 * ((nm - m) / (nm < m ? a : b)) ** 2);
  const x = 1.056 * g(599.8, 37.9, 31) + 0.362 * g(442, 16, 26.7) - 0.065 * g(501.1, 20.4, 26.2);
  const y = 0.821 * g(568.8, 46.9, 40.5) + 0.286 * g(530.9, 16.3, 31.1), z = 1.217 * g(437, 11.8, 36) + 0.681 * g(459, 26, 13.8);
  return [3.2406 * x - 1.5372 * y - 0.4986 * z, -0.9689 * x + 1.8758 * y + 0.0415 * z, 0.0557 * x - 0.204 * y + 1.057 * z];
};
/** Pure lights on the 1931 color map: wavelength in nm, then the two shares x and y. */
const PURE = [
  [400, 0.1733, 0.0048], [440, 0.1644, 0.0109], [450, 0.1566, 0.0177], [460, 0.144, 0.0297], [470, 0.1241, 0.0578], [480, 0.0913, 0.1327],
  [485, 0.0687, 0.2007], [490, 0.0454, 0.295], [495, 0.0235, 0.4127], [500, 0.0082, 0.5384], [505, 0.0039, 0.6548], [510, 0.0139, 0.7502],
  [515, 0.0389, 0.812], [520, 0.0743, 0.8338], [525, 0.1142, 0.8262], [530, 0.1547, 0.8059], [540, 0.2296, 0.7543], [550, 0.3016, 0.6923],
  [560, 0.3731, 0.6245], [570, 0.4441, 0.5547], [580, 0.5125, 0.4866], [590, 0.5752, 0.4242], [600, 0.627, 0.3725], [610, 0.6658, 0.334],
  [620, 0.6915, 0.3083], [640, 0.719, 0.2809], [700, 0.7347, 0.2653],
];
/** Height at x of the line through two points of the map, and nothing outside them. */
const joinLine = (x: number, [ax, ay]: number[], [bx, by]: number[]) => (x < Math.min(ax, bx) || x > Math.max(ax, bx) ? Infinity : ay + ((by - ay) * (x - ax)) / (bx - ax));
const pureEdge = (x: number, points: number[][]) => {
  const i = points.findIndex((q, k) => k > 0 && (x - q[1]) * (x - points[k - 1][1]) <= 0);
  return i < 1 ? Infinity : joinLine(x, points[i - 1].slice(1), points[i].slice(1));
};
const pureSpot = (nm: number) => {
  const i = PURE.findIndex((q, k) => k > 0 && nm <= q[0]), a = PURE[i - 1], b = PURE[i], s = (nm - a[0]) / (b[0] - a[0]);
  return [a[1] + s * (b[1] - a[1]), a[2] + s * (b[2] - a[2])];
};
/** Weakest light seen after t minutes in the dark, as a power of ten, picked to follow typical measurements. 0 is the best the rods can do. */
const conesNeed = (t: number) => 3 + 2.5 * exp(-t / 2);
const rodsNeed = (t: number) => 6.5 * exp(-t / 10);
/** Pulses a second in a nerve fiber, t seconds after light of strength 10^l comes on. A typical shape, not one measurement. */
const fiberRate = (t: number, l: number) => (t < 0 ? 0 : (8 + 6 * l) * (1 + 1.5 * exp(-t / 0.15)));
/** Green-cone signal ÷ red-cone signal for p.r parts of 640 nm light and p.g parts of 540 nm light. */
const mixRatio = (p: P) => (p.r * pigment(640, 530) + p.g * pigment(540, 530)) / (p.r * pigment(640, 560) + p.g * pigment(540, 560));
/** What a cell reports after taking off a share s of the light on each neighbor. Cells below 0 get light 10, the others get `dim`. */
const edgeSignal = (cell: number, s: number, dim: number) => {
  const light = (n: number) => (n < 0 ? 10 : dim);
  return Math.max(0, light(cell) - s * (light(cell - 1) + light(cell + 1)));
};

/** Wavelength of an electron, in thousandths of a nanometer, after so many thousand volts, with relativity. */
const electronWave = (kv: number) => 1226.43 / sqrt(1000 * kv * (1 + 9.7848e-4 * kv));

/** The tram in "describing motion": position in m and speed in m/s after t seconds. */
const tramAt = (t: number) => (t < 20 ? 0.4 * t * t : t < 40 ? 160 + 16 * (t - 20) : 640 - 0.4 * (60 - t) ** 2);
const tramSpeed = (t: number) => (t < 20 ? 0.8 * t : t < 40 ? 16 : 0.8 * (60 - t));
/** Third place of the planet in "gravity", after a tug of size p.k at (3, 3), turned p.a degrees away from the Sun. */
const tugged = (p: P) => [5 + p.k * cos(((225 + p.a) * PI) / 180), 3 + p.k * sin(((225 + p.a) * PI) / 180)];
/** Extra pull of the Moon, in millionths of a m/s², x Earth radii from the center toward it, with the Moon d thousand km away. */
const tideAt = (x: number, d: number) => 4.9028e6 * ((d - 6.371 * x) ** -2 - d ** -2);

/** Gaps between the hits on one molecule, in units of their average, picked by hand to follow the e^(−t) rule. */
const HIT_GAPS = [0.3, 1.36, 0.13, 0.72, 2.5, 0.05, 1.02, 0.45, 3.6, 0.22, 0.9, 0.75];
/** Time since the last hit, in the same units. */
const sinceHit = (t: number) => {
  let left = t % 12, i = 0;
  while (i < 11 && left >= HIT_GAPS[i]) left -= HIT_GAPS[i++];
  return left;
};
/** Speed, in m/s, that a field of e kV/m gives a nitrogen ion in one nanosecond. */
const ionKick = (e: number) => (1.602e-19 * e * 1000 * 1e-9) / 4.65e-26;
/** One mole of a single-atom gas taken around Carnot's cycle from 10 liters at 600 K. v in liters, pressure in bar. */
const carnotTop = (v: number, p: P) => {
  const end = 10 * p.r * (600 / p.c) ** 1.5;
  if (v < 10 || v > end) return Infinity;
  return v < 10 * p.r ? 49.89 / v : (49.89 / v) * ((10 * p.r) / v) ** (2 / 3);
};
const carnotBottom = (v: number, p: P) => {
  const turn = 10 * (600 / p.c) ** 1.5;
  if (v < 10 || v > turn * p.r) return Infinity;
  return v < turn ? (49.89 / v) * (10 / v) ** (2 / 3) : (0.08314 * p.c) / v;
};
/** Pressure in kPa at which water boils at t °C, from Clausius-Clapeyron with a fixed latent heat. */
const steamPressure = (t: number) => 101.3 * exp(4895 * (1 / 373.15 - 1 / (t + 273.15)));
/** Pressure of 1 kg of water in v cubic meters at t °C: liquid, then flat while it boils, then thin gas. */
const steamLine = (v: number, t: number) => (v < 0.001 ? 1e4 : Math.min(steamPressure(t), (0.4615 * (t + 273.15)) / v));
/** Entropy change, in J/K, of a 10 kg copper block at t kelvin that takes in q kilojoules. */
const blockEntropy = (q: number, t: number) => 3850 * Math.log(1 + q / 3.85 / t);

/** Capacitance of two round shells from a guessed voltage with bend k, over the true one. The outer radius is 1 + q times the inner. */
const shellGuess = (k: number, q: number) => (1 + q + (q * q) / 3 + 2 * k * (q / 3 + (q * q) / 6) + k * k * (1 / 3 + q / 3 + (2 * q * q) / 15)) / (1 + q);

/** Fresnel integrals C and S, to about 0.002 (rational approximation). */
const fresnelCS = (x: number): [number, number] => {
  const z = abs(x), a = (PI * z * z) / 2;
  const u = (1 + 0.926 * z) / (2 + 1.792 * z + 3.104 * z * z), v = 1 / (2 + 4.142 * z + 3.492 * z * z + 6.67 * z ** 3);
  const c = 0.5 + u * sin(a) - v * cos(a), s = 0.5 - u * cos(a) - v * sin(a);
  return x < 0 ? [-c, -s] : [c, s];
};
/** Blur of one star seen through a round opening. u = π × width × angle ÷ wavelength. */
const starBlur = (u: number) => {
  if (abs(u) < 1e-3) return 1;
  let j1 = 0;
  for (let k = 0; k <= 48; k++) j1 += (k % 48 === 0 ? 0.5 : 1) * cos((PI * k) / 48 - u * sin((PI * k) / 48));
  return (2 * j1 / 48 / u) ** 2;
};

/** Bessel function J of order n, by averaging cos(n θ − x sin θ) around a half circle. */
const bessel = (n: number, x: number) => {
  let sum = 0;
  for (let k = 0; k <= 48; k++) sum += (k % 48 === 0 ? 0.5 : 1) * cos((n * PI * k) / 48 - x * sin((PI * k) / 48));
  return sum / 48;
};
/** Lowest and highest point, at x, of a polygon with n corners that stands on one corner in a circle of radius 2. */
const ringSide = (n: number, x: number): [number, number] => {
  let low = Infinity, high = -Infinity;
  for (let s = 0; s < n; s++) {
    const [ax, ay, bx, by] = [s, s + 1].flatMap((k) => [2 * sin((2 * PI * k) / n), -2 * cos((2 * PI * k) / n)]);
    if (abs(bx - ax) < 1e-9 || (x - ax) * (x - bx) > 0) continue;
    const y = ay + ((by - ay) * (x - ax)) / (bx - ax);
    low = Math.min(low, y);
    high = Math.max(high, y);
  }
  return [low, high];
};
/** The first n corrections to a steady field, 1 − x²/4 + x⁴/64 − …, on the way to J₀. */
const besselSum = (x: number, n: number) => {
  let term = 1, sum = 1;
  for (let k = 1; k <= n; k++) sum += term *= -(x * x) / (4 * k * k);
  return sum;
};
/** Voltage left after one section of an endless ladder of coils and capacitors, u times its limiting frequency. */
const ladderPass = (u: number) => (u <= 1 ? 1 : (u - sqrt(u * u - 1)) ** 2);
/** Square of 2π ÷ (crest distance in cm) in a pipe w cm wide at g GHz. Below zero, the wave only fades. */
const pipeK2 = (g: number, w: number) => ((2 * PI * g) / 29.979) ** 2 - (PI / w) ** 2;

/** Height, at x, of a field line that comes in at height k toward a rod of radius 1 across an even field. Infinity once it has ended on the rod. */
const rodLine = (x: number, k: number) => {
  let low = sqrt(Math.max(0, 1 - x * x)), high = k;
  if (2 * low >= k) return Infinity;
  for (let i = 0; i < 40; i++) {
    const y = (low + high) / 2;
    if (y * (1 + 1 / (x * x + y * y)) < k) low = y;
    else high = y;
  }
  return low;
};

/** Voltage at x mm between plates at 0 and 100 V, 10 mm apart, after n rounds of averaging from left to right. */
const relaxed = (n: number, x: number) => {
  const v = Array.from({ length: 12 }, (_, j): number => (j < 10 ? 0 : 100));
  for (let i = 0; i < n; i++) for (let j = 1; j < 10; j++) v[j] = (v[j - 1] + v[j + 1]) / 2;
  const j = Math.floor(x);
  return v[j] + (x - j) * (v[j + 1] - v[j]);
};
/** Risen air and still air, °C at h km: 30 °C at the ground, cloud from b km up, still air cooling by g °C per km up to 11 km. */
const risenAir = (h: number, b: number) => 30 - 10 * Math.min(h, b) - 6 * Math.max(0, h - b);
const stillAir = (h: number, g: number) => 30 - g * Math.min(h, 11);

/** Current in a lightning stroke that rises in about 2 µs and fades in t µs, scaled so that the peak is 1. */
const strokePeak = (t: number) => {
  const x = 2 * Math.log(1 + t / 2);
  return exp(-x / t) * (1 - exp(-x / 2));
};
const strokeShape = (x: number, t: number) => (exp(-x / t) * (1 - exp(-x / 2))) / strokePeak(t);

/** Chance of exactly k successes in n tries that each succeed with chance p. */
const binomial = (k: number, n: number, p: number) => {
  if (k < 0 || k > n) return 0;
  let chance = p ** k * (1 - p) ** (n - k);
  for (let i = 1; i <= k; i++) chance *= (n - k + i) / i;
  return chance;
};
/** Share of the peak power in a loop of 200 microhenries, c picofarads and r ohms, at a frequency in kHz. */
const tuned = (kHz: number, c: number, r: number) => {
  const w = 2 * PI * kHz * 1e3;
  return 1 / (1 + ((w * 2e-4 - 1 / (w * c * 1e-12)) / r) ** 2);
};
/** A block let go from rest at 1, with natural frequency 1 and damping z times critical. */
const released = (t: number, z: number) => {
  if (abs(z - 1) < 1e-6) return (1 + t) * exp(-t);
  const w = sqrt(abs(1 - z * z));
  return z < 1 ? exp(-z * t) * (cos(w * t) + (z / w) * sin(w * t)) : ((z + w) * exp((w - z) * t) - (z - w) * exp((-w - z) * t)) / (2 * w);
};

/** A hump that runs to the right: steep in front, with a long tail. */
const hump = (u: number) => exp(-((u / (u > 0 ? 0.5 : 1.4)) ** 2));
/** Frequency of drum mode m by n compared with mode 1 by 1, for a drum whose long side is r times its short side. */
const drumMode = (m: number, n: number, r: number) => sqrt(((m / r) ** 2 + n * n) / (1 / r ** 2 + 1));
/** A sine wave whose high parts run ahead, t times as far as it takes to form a wall. After that the wall sits in the middle and eats the crest. */
const steepWave = (x: number, t: number): number => {
  const angle = 2 * PI * (x % 1);
  if (angle > PI) return -steepWave(1 - (x % 1), t);
  let low = 0, high = t > 1 ? Math.acos(-1 / t) : PI;
  for (let i = 0; i < 40; i++) {
    const middle = (low + high) / 2;
    if (middle + t * sin(middle) < angle) low = middle;
    else high = middle;
  }
  return sin(low);
};
/** Radians a second for water waves with k in radians per cm, on water d cm deep: gravity 980 cm/s², surface tension 73 dyn/cm. */
const waterRate = (k: number, d: number) => sqrt((980 * k + 73 * k ** 3) * Math.tanh(k * d));
const lumpSpeed = (k: number, d: number) => (waterRate(k * 1.001, d) - waterRate(k * 0.999, d)) / (0.002 * k);

/** A bell-shaped line at x0 with width w. */
const line = (x: number, x0: number, w: number) => exp(-(((x - x0) / w) ** 2));
/** The strongest visible lines of four elements, in nanometers. */
const LAMPS: [name: string, lines: number[]][] = [
  ["Hydrogen", [410.2, 434, 486.1, 656.3]], ["Helium", [447.1, 501.6, 587.6, 667.8]], ["Sodium", [589.3]], ["Calcium", [393.4, 396.8, 422.7]],
];
/** Dark lines of a star like the Sun: hydrogen, sodium, calcium, then iron (438.4, 527) and magnesium (517.3). */
const STAR = [...LAMPS[0][1], ...LAMPS[2][1], ...LAMPS[3][1], 438.4, 527, 517.3];
/** Electrons through one hole, `side` away from the middle of the screen, and the extra piece that two unwatched holes add. */
const holeHill = (x: number, side: number) => exp(-(((x - side) / 4.5) ** 2));
const holeMix = (x: number) => 2 * sqrt(holeHill(x, -1) * holeHill(x, 1)) * cos((2 * PI * x) / 2.5);
/** Chance that a spin-one atom with m units along the axis, going to spin zero, sends a photon of the given hand (1 right, −1 left) at an angle in degrees. */
const photonShare = (degrees: number, m: number, hand: number) => (m === 0 ? sin((degrees * PI) / 180) ** 2 / 2 : ((1 + m * hand * cos((degrees * PI) / 180)) / 2) ** 2);
/** Second of two photons in a row, spin 0 to j to 0, compared with 90 degrees. */
const twoFlashes = (degrees: number, j: number) => {
  const c = cos((degrees * PI) / 180) ** 2;
  return j === 1 ? 1 + c : 1 - 3 * c + 4 * c * c;
};

/** Chance that either of two charged particles comes out at `angle` degrees. Sign 0: different kinds. 1 or −1: twins whose amplitudes add or subtract. */
const twinHits = (angle: number, push: number, sign: number) => {
  const near = sin((angle * PI) / 360) ** 2, far = 1 - near;
  return Math.max(0, near ** -2 + far ** -2 + (sign * 2 * cos(push * Math.log(near / far))) / (near * far)) / 4;
};

/** Spin-one atoms that start up: their amplitudes to reach the state p.e by the upper, middle and lower beam of a machine tilted by `angle` degrees. */
const beamWays = (angle: number, p: P) => {
  const c = cos((angle * PI) / 180), s = sin((angle * PI) / 180) / sqrt(2), a = (1 + c) / 2, b = (1 - c) / 2;
  const back = p.e === 1 ? [a, -s, b] : p.e === 2 ? [s, c, -s] : [b, s, a];
  return [p.u * a * back[0], p.m * -s * back[1], p.d * b * back[2]];
};

/** The toy weather rule: tomorrow = 3.9 × today × (1 − today), joined by straight lines between days. */
const toyWeather = (day: number, start: number) => {
  let today = start;
  for (let i = 0; i < Math.floor(day); i++) today = 3.9 * today * (1 - today);
  return today + (day % 1) * (3.9 * today * (1 - today) - today);
};
const partDay = (offset: number) => {
  let day = 0;
  while (day < 60 && abs(toyWeather(day, 0.2) - toyWeather(day, 0.2 + offset)) < 0.2) day++;
  return day;
};

/** Light beside the shadow of a straight edge, full light being 1. w is distance from the edge in Fresnel units, positive on the lit side. */
const edgeLight = (w: number) => {
  // Standard approximations to the Fresnel integrals, good to about 0.002.
  const u = abs(w), a = (PI * u * u) / 2;
  const F = (1 + 0.926 * u) / (2 + 1.792 * u + 3.104 * u * u), G = 1 / (2 + 4.142 * u + 3.492 * u * u + 6.67 * u ** 3);
  return w < 0 ? (F * F + G * G) / 2 : ((1 + F * sin(a) - G * cos(a)) ** 2 + (1 - F * cos(a) - G * sin(a)) ** 2) / 2;
};

/** Sideways acceleration of a charge that is jerked aside around t = 2 and stops again, largest value 1. */
const jerk = (t: number) => -((t - 2) / 0.5) * exp((1 - ((t - 2) / 0.5) ** 2) / 2);
/** Energy from two equal masts d wavelengths apart, the second one l degrees late, compared with one. */
const twoMasts = (x: number, p: P) => 2 + 2 * cos(2 * PI * p.d * sin((x * PI) / 180) - (p.l * PI) / 180);

/** Height at x of the field line that leaves a plus charge at −1 at `angle` degrees (up to 90) and ends on an equal minus charge at 1. */
const pairLine = (x: number, angle: number) => {
  if (abs(x) > 1) return Infinity;
  let low = 0, high = 9;
  for (let i = 0; i < 30; i++) {
    const y = (low + high) / 2;
    if ((1 + x) / Math.hypot(1 + x, y) + (1 - x) / Math.hypot(1 - x, y) > 1 + cos((angle * PI) / 180)) low = y;
    else high = y;
  }
  return low;
};
/** Height at u cm of the curve of v volts, with 1 nC at u = 1 and −1 nC at u = −1. */
const pairLevel = (u: number, v: number) => {
  const volts = (x: number, y: number) => 900 / Math.hypot(x - 1, y) - 900 / Math.hypot(x + 1, y);
  if (volts(u, 0) < v) return volts(u - 0.02, 0) >= v || volts(u + 0.02, 0) >= v ? 0 : Infinity;
  let low = 0, high = 9;
  for (let i = 0; i < 30; i++) {
    const y = (low + high) / 2;
    if (volts(u, y) > v) low = y;
    else high = y;
  }
  return low;
};

/** Outward field at x radii from the center of an evenly charged hollow ball if the force fell as distance to the power n. */
const insideShell = (x: number, n: number) => {
  if (x < 1e-3 || abs(n - 2) < 1e-6) return 0;
  const a = 3 - n, g = (1 + x) ** a - (1 - x) ** a, slope = a * ((1 + x) ** (a - 1) + (1 - x) ** (a - 1));
  return (g - x * slope) / (2 * x * x * (n - 1) * a);
};

/** Heat taken by a vibration with lumps of `lump` eV at temperature t, as a share of the full amount, k per molecule. */
const vibrationHeat = (lump: number, t: number) => {
  const z = lump / (8.617e-5 * t);
  return (z * z * exp(z)) / (exp(z) - 1) ** 2;
};
/** Einstein's √(2kTt/μ) in µm for a grain of radius p.a µm after t seconds, at 20 °C. The drag μ is 6π × viscosity × radius. */
const grainDistance = (t: number, p: P) => sqrt((2 * 4.047e-21 * t) / (6 * PI * 1e-3 * p.v * p.a * 1e-6)) * 1e6;
/** Saha's equation for hydrogen: the share of atoms that have lost their electron, at temperature t with 10^d atoms in a cubic meter. */
const ionShare = (t: number, d: number) => 2 / (1 + sqrt(1 + (4 * 10 ** d) / (2.414e21 * t ** 1.5 * exp(-157888 / t))));
/** Energy along the way of a reaction: from 0 over a hill of height h down to −w. */
const hillPath = (x: number, h: number, w: number) => {
  const s = (u: number) => u * u * (3 - 2 * u);
  return x < 0.5 ? h * s(2 * x) : h - (h + w) * s(2 * x - 1);
};

/** Atoms left of the middle after each hop: n start there, and each time one atom picked at random changes sides. Same run every time. */
const hopRuns = new Map<number, number[]>();
const hopRun = (n: number) => {
  let run = hopRuns.get(n);
  if (run) return run;
  run = [n];
  for (let i = 0, seed = 1000 + n; i < 10 * n; i++) {
    seed = (seed * 48271) % 2147483647;
    run.push(run[i] + (seed / 2147483647 < run[i] / n ? -1 : 1));
  }
  hopRuns.set(n, run);
  return run;
};

/** Share of the spins lined up at temperature t (Curie temperature = 1) when each feels the average of the others: m = tanh(m/t). */
const spinOrder = (t: number) => {
  let low = 0, high = 1;
  for (let i = 0; i < 40; i++) {
    const m = (low + high) / 2;
    if (Math.tanh(m / t) > m) low = m;
    else high = m;
  }
  return t < 1 ? low : 0;
};
/** Heat for one more degree that goes into breaking this order, in units of k for each spin: −m dm/dt. */
const spinHeat = (t: number) => {
  const m = spinOrder(t), left = 1 - m * m;
  return t < 1 ? (m * m * left) / (t * (t - left)) : 0;
};
/** Euler's bent strut: bow in the middle ÷ length, when the push is p times the buckling push. Infinity once the ends have met. */
const strutBow = (p: number) => {
  // Complete elliptic integral K(k), by the arithmetic-geometric mean.
  const quarter = (k: number) => {
    let a = 1, b = sqrt(1 - k * k);
    for (let i = 0; i < 6; i++) [a, b] = [(a + b) / 2, sqrt(a * b)];
    return PI / (2 * a);
  };
  if (p <= 1) return 0;
  if (p > 2.183) return Infinity;
  let low = 0, high = 0.92;
  for (let i = 0; i < 25; i++) {
    const k = (low + high) / 2;
    if (((2 * quarter(k)) / PI) ** 2 < p) low = k;
    else high = k;
  }
  return low / quarter(low);
};
/** Stretching stiffness of a cube crystal, pulled in the plane of a cube face, a degrees from the edge. c is C_xxxx, r is C_xxyy ÷ C_xxxx, s is C_xyxy. */
const cubeStiffness = (a: number, { c, r, s }: P) => {
  const all = c * (1 - r) * (1 + 2 * r), along = (1 + r) / all, across = -r / all;
  return 1 / (along - 2 * (along - across - 1 / (2 * s)) * (sin((a * PI) / 180) * cos((a * PI) / 180)) ** 2);
};
/** Force on each square mm of a bar of steel at a stretch of x percent: 200 GPa up to the yield point p.s, then hardening by p.h for each percent. */
const steelPull = (x: number, p: P) => Math.min(2000 * x, p.s + p.h * (x - p.s / 2000));
/** Stretch, in percent, of soft plastic t seconds after a pull that lasts 20 s: at once, delayed with 5 s, and flowing. */
const puttyStretch = (t: number, p: P) => {
  const late = (u: number) => (u > 0 ? 1 - exp(-u / 5) : 0);
  return (t < 0 || t > 20 ? 0 : p.e) + p.d * (late(t) - late(t - 20)) + p.f * Math.max(0, Math.min(t, 20));
};
/** Speed of sideways waves ÷ speed of squeeze waves, for a solid with Poisson's ratio s. */
const shakeRatio = (s: number) => sqrt((1 - 2 * s) / (2 - 2 * s));

/** Index of a dense material with one resonance, both parts. x is frequency ÷ natural frequency, s is N α for slow light, g the drag. */
const crowdedIndex = (x: number, s: number, g: number): [slows: number, fades: number] => {
  const a = 1 - s / 3 - x * x, b = g * x, d = a * a + b * b, re = 1 + (s * a) / d, im = (s * b) / d, size = Math.hypot(re, im);
  return [sqrt(Math.max(0, (size + re) / 2)), sqrt(Math.max(0, (size - re) / 2))];
};
/** Longest wavelength, in nm, that passes a metal with n × 10²⁸ free electrons in each cubic meter. */
const clearBelow = (n: number) => 333.9 / sqrt(n);
/** How fast the field dies out beyond a glass surface with n = 1.5, for each wavelength in air. */
const leakRate = (angle: number) => 2 * PI * sqrt((1.5 * sin((angle * PI) / 180)) ** 2 - 1);
/** Share of the light, shaking level with the surface, that crosses a gap of d wavelengths between two such glasses. */
const crossesGap = (d: number, angle: number) => {
  const k = 2 * PI * 1.5 * cos((angle * PI) / 180), l = leakRate(angle);
  return 1 / (1 + (((k * k + l * l) / (2 * k * l)) * Math.sinh(l * d)) ** 2);
};

/** Distance times the round wave of hydrogen, drawn outward from the nucleus. r in units of 0.053 nm, e = energy ÷ 13.6 eV. */
const roundWave = (r: number, e: number) => {
  let before = 0, now = 1, power = r, sum = r;
  for (let k = 1; k < 200; k++) {
    const next = (-2 * now - e * before) / (k * (k + 1));
    power *= r;
    sum += next * power;
    before = now;
    now = next;
  }
  return sum;
};
/** Chance per bit of distance for the three kinds of state in hydrogen's third shell, r in units of 0.053 nm. */
const THIRD_SHELL = [
  (r: number) => ((2 * r) / (3 * sqrt(3)) * (1 - (2 * r) / 3 + (2 * r * r) / 27) * exp(-r / 3)) ** 2,
  (r: number) => ((8 / (27 * sqrt(6))) * r * r * (1 - r / 6) * exp(-r / 3)) ** 2,
  (r: number) => ((4 / (81 * sqrt(30))) * r ** 3 * exp(-r / 3)) ** 2,
];
const thirdWithin = (l: number, r: number) => Array.from({ length: 200 }, (_, i) => THIRD_SHELL[l]((r * (i + 0.5)) / 200)).reduce((a, b) => a + b) * (r / 200);
/** How an electron cloud with angular momentum l and part m along the axis is spread over the angles, average 1. c and s are cosine and sine. */
const CLOUD_SHAPES: ((c: number, s: number) => number)[][] = [
  [() => 1],
  [(c) => 3 * c * c, (_, s) => 1.5 * s * s],
  [(c) => 1.25 * (3 * c * c - 1) ** 2, (c, s) => 7.5 * s * s * c * c, (_, s) => 1.875 * s ** 4],
  [(c) => 1.75 * (5 * c ** 3 - 3 * c) ** 2, (c, s) => 1.3125 * s * s * (5 * c * c - 1) ** 2, (c, s) => 13.125 * s ** 4 * c * c, (_, s) => 2.1875 * s ** 6],
];
/** Hydrogen to krypton: name, energy in eV to take away one electron, and the states filled last. */
const FIRST_ELEMENTS: [string, number, string][] = [
  ["hydrogen", 13.6, "1s¹"], ["helium", 24.59, "1s²"], ["lithium", 5.39, "2s¹"], ["beryllium", 9.32, "2s²"], ["boron", 8.3, "2s² 2p¹"], ["carbon", 11.26, "2s² 2p²"],
  ["nitrogen", 14.53, "2s² 2p³"], ["oxygen", 13.62, "2s² 2p⁴"], ["fluorine", 17.42, "2s² 2p⁵"], ["neon", 21.56, "2s² 2p⁶"], ["sodium", 5.14, "3s¹"], ["magnesium", 7.65, "3s²"],
  ["aluminum", 5.99, "3s² 3p¹"], ["silicon", 8.15, "3s² 3p²"], ["phosphorus", 10.49, "3s² 3p³"], ["sulfur", 10.36, "3s² 3p⁴"], ["chlorine", 12.97, "3s² 3p⁵"], ["argon", 15.76, "3s² 3p⁶"],
  ["potassium", 4.34, "4s¹"], ["calcium", 6.11, "4s²"], ["scandium", 6.56, "3d¹ 4s²"], ["titanium", 6.83, "3d² 4s²"], ["vanadium", 6.75, "3d³ 4s²"], ["chromium", 6.77, "3d⁵ 4s¹"],
  ["manganese", 7.43, "3d⁵ 4s²"], ["iron", 7.9, "3d⁶ 4s²"], ["cobalt", 7.88, "3d⁷ 4s²"], ["nickel", 7.64, "3d⁸ 4s²"], ["copper", 7.73, "3d¹⁰ 4s¹"], ["zinc", 9.39, "3d¹⁰ 4s²"],
  ["gallium", 6, "4s² 4p¹"], ["germanium", 7.9, "4s² 4p²"], ["arsenic", 9.79, "4s² 4p³"], ["selenium", 9.75, "4s² 4p⁴"], ["bromine", 11.81, "4s² 4p⁵"], ["krypton", 14, "4s² 4p⁶"],
];

export const PLOTS = {
  atomforce: {
    x: ["Distance between the atoms, nanometers", 0.34, 0.9], y: ["Force in piconewtons: above zero pushes apart, below pulls together", -15, 40],
    sliders: [["d", "Distance to read off", 0.35, 0.9, 0.01, 0.5, "nm"]],
    // Argon: size 0.34 nm, depth of the well 1.654e-21 J.
    curves: [["Two argon atoms", "motion", (r) => 116.8 * (2 * (0.34 / r) ** 13 - (0.34 / r) ** 7)]],
    readout: (p) => {
      const force = 116.8 * (2 * (0.34 / p.d) ** 13 - (0.34 / p.d) ** 7);
      return [["Force", `${f(abs(force), 1)} pN`], ["Direction", abs(force) < 0.5 ? "Almost none" : force > 0 ? "Pushing apart" : "Pulling together"]];
    },
  },
  squeeze: {
    x: ["Space left for the gas, share of the original", 0.1, 1], y: ["Pressure, compared with the start", 0, 26],
    sliders: [["v", "Space left", 0.1, 1, 0.05, 0.5, ""]],
    curves: [["Slow squeeze", "motion", (x) => 1 / x], ["Quick squeeze", "heat", (x) => x ** -1.4]],
    readout: (p) => [["Slow: pressure", `${f(1 / p.v, 1)}×`], ["Slow: temperature", "20 °C"], ["Quick: pressure", `${f(p.v ** -1.4, 1)}×`], ["Quick: temperature", `${f(293.15 * p.v ** -0.4 - 273.15, 0)} °C`]],
  },
  atomsize: {
    x: ["Size of the atom, nanometers", 0.02, 0.3], y: ["Energy, eV", -80, 100],
    sliders: [["a", "Size to read off", 0.02, 0.3, 0.001, 0.15, "nm"]],
    curves: [["Energy of motion", "motion", (a) => 13.606 * (0.05292 / a) ** 2], ["Electric energy", "stored", (a) => -27.211 * (0.05292 / a)], ["Total", "ink", (a) => 13.606 * (0.05292 / a) ** 2 - 27.211 * (0.05292 / a)]],
    readout: (p) => [["Energy of motion", `${f(13.606 * (0.05292 / p.a) ** 2, 1)} eV`], ["Electric energy", `${f(-27.211 * (0.05292 / p.a), 1)} eV`], ["Total", `${f(13.606 * (0.05292 / p.a) ** 2 - 27.211 * (0.05292 / p.a), 1)} eV`]],
  },
  whichhole: {
    x: ["Place on the screen", -10, 10], y: ["Electrons arriving, most with one hole alone = 1", 0, 4.2],
    sliders: [["s", "Electrons the lamp catches", 0, 100, 5, 100, "%"]],
    curves: [["Total", "ink", (x, p) => holeHill(x, -1) + holeHill(x, 1) + (1 - p.s / 100) * holeMix(x)], ["Not seen", "motion", (x, p) => (1 - p.s / 100) * (holeHill(x, -1) + holeHill(x, 1) + holeMix(x))], ["Seen at hole 1", "stored", (x, p) => (p.s / 100) * holeHill(x, 1)], ["Seen at hole 2", "heat", (x, p) => (p.s / 100) * holeHill(x, -1)]],
    readout: (p) => [["Middle of the screen", f(2 * holeHill(0, 1) + (1 - p.s / 100) * holeMix(0))], ["Dark stripe beside it", f(holeHill(1.25, 1) + holeHill(1.25, -1) + (1 - p.s / 100) * holeMix(1.25))]],
  },
  finestripes: {
    x: ["Place on the screen", -5, 5], y: ["What the counter reports, one hole alone = 1", 0, 4.2],
    sliders: [["p", "Momentum", 1, 16, 1, 1, "× the first"], ["w", "Width of the counter", 0.05, 0.5, 0.05, 0.25, ""]],
    // Stripes 3 apart at momentum 1, averaged by a counter with soft edges whose spread is w / 2.5.
    curves: [["Counter", "motion", (x, p) => 2 * exp(-((x / 3.5) ** 2)) * (1 + exp(-2 * ((PI * p.w * p.p) / 7.5) ** 2) * cos((2 * PI * x * p.p) / 3))], ["Pellets", "stored", (x) => 2 * exp(-((x / 3.5) ** 2))]],
    readout: (p) => [["Distance between stripes", f(3 / p.p)], ["Stripes covered by the counter", f((p.w * p.p) / 3)]],
  },
  bragg: {
    x: ["Angle to the layers, degrees", 0, 90], y: ["Brightness, all layers in step = 1", 0, 1.05],
    sliders: [["l", "Wavelength, compared with the distance between layers", 0.3, 2.4, 0.05, 1, "×"], ["n", "Number of layers", 2, 20, 1, 5, ""]],
    curves: [["Reflected waves", "motion", (x, p) => slits(p.n, (4 * PI * sin((x * PI) / 180)) / p.l)]],
    readout: (p) => [["First strong beam at", p.l > 2 ? "no angle" : `${f((Math.asin(p.l / 2) * 180) / PI, 1)}°`], ["Strong beams", `${Math.floor(2 / p.l + 1e-9)}`]],
  },
  gammasqueeze: {
    x: ["Space left for the gas, share of the original", 0.1, 1], y: ["Pressure, compared with the start", 0, 48],
    sliders: [["g", "γ: 1.67 single atoms, 1.4 air, 1.33 light", 1.1, 1.67, 0.01, 1.67, ""], ["v", "Space left", 0.1, 1, 0.05, 0.5, ""]],
    curves: [["Slow squeeze", "motion", (x) => 1 / x], ["Quick squeeze", "heat", (x, p) => x ** -p.g]],
    readout: (p) => [["Slow: pressure", `${f(1 / p.v, 1)}×`], ["Quick: pressure", `${f(p.v ** -p.g, 1)}×`], ["Quick: temperature, from 300 K", `${f(300 * p.v ** (1 - p.g), 0)} K`]],
  },
  mixing: {
    x: ["Times each atom has hit one of the other kind", 0, 60], y: ["Average energy of motion, cold gas at the start = 1", 0, 3.2],
    sliders: [["r", "Heavy atom, compared with light one", 1, 50, 1, 4, "× the mass"]],
    // One round of collisions closes the share 4 m₁m₂/(m₁ + m₂)² of the gap.
    curves: [["Light atoms", "heat", (x, p) => 2 + ((p.r - 1) / (p.r + 1)) ** (2 * x)], ["Heavy atoms", "stored", (x, p) => 2 - ((p.r - 1) / (p.r + 1)) ** (2 * x)]],
    readout: (p) => [["Part of the gap closed by one hit each", `${f((400 * p.r) / (p.r + 1) ** 2, 0)}%`]],
  },
  enzyme: {
    x: ["Progress of the change: before on the left, after on the right", 0, 1], y: ["Energy, eV", -0.6, 1.1],
    sliders: [["l", "How much the enzyme lowers the hill", 0, 0.6, 0.05, 0, "eV"]],
    curves: [["Without enzyme", "stored", (x) => -0.4 * x * x * (3 - 2 * x) + 1.1 * line(x, 0.5, 0.13)], ["With enzyme", "motion", (x, p) => -0.4 * x * x * (3 - 2 * x) + (1.1 - p.l) * line(x, 0.5, 0.13)]],
    readout: (p) => [["Height of the hill", `${f(0.9 - p.l)} eV`], ["Speed at body temperature", `${Number(exp(p.l / (8.617e-5 * 310)).toPrecision(2)).toLocaleString("en-US")}×`]],
  },
  starlight: {
    x: ["Wavelength, nanometers", 380, 700], y: ["Brightness: star above, lamp below", 0, 1.05],
    sliders: [["n", "Lamp: 1 hydrogen, 2 helium, 3 sodium, 4 calcium", 1, 4, 1, 1, ""]],
    curves: [["Light of the star", "motion", (x) => 1 - 0.4 * Math.max(...STAR.map((at) => line(x, at, 0.9)))], ["Lamp", "heat", (x, p) => 0.02 + 0.4 * Math.max(...LAMPS[p.n - 1][1].map((at) => line(x, at, 0.9)))]],
    readout: (p) => [["Element in the lamp", LAMPS[p.n - 1][0]], ["Its lines found in the star", `${LAMPS[p.n - 1][1].filter((at) => STAR.includes(at)).length} of ${LAMPS[p.n - 1][1].length}`]],
  },
  chaos: {
    x: ["Day", 0, 50], y: ["Toy weather", 0, 1],
    sliders: [["d", "Decimal place where the starts differ", 2, 9, 1, 3, ""]],
    curves: [["Starts at 0.2", "stored", (x) => toyWeather(x, 0.2)], ["Starts a hair higher", "motion", (x, p) => toyWeather(x, 0.2 + 10 ** -p.d)]],
    readout: (p) => [["Difference at the start", f(10 ** -p.d, p.d)], ["They part company on day", `${partDay(10 ** -p.d)}`]],
  },
  spiral: {
    x: ["Time", 0, 10], y: ["Value", -3, 3],
    sliders: [["w", "Turning speed", 0.5, 5, 0.5, 2, ""], ["g", "Growth or decay", -0.5, 0.1, 0.05, -0.2, ""]],
    curves: [["Real part", "motion", (x, p) => 2 * exp(p.g * x) * cos(p.w * x)], ["Imaginary part", "stored", (x, p) => 2 * exp(p.g * x) * sin(p.w * x)]],
  },
  resonance: {
    x: ["Pushing frequency ÷ natural frequency", 0, 2.5], y: ["Size of swing", 0, 10],
    sliders: [["d", "Damping", 0.1, 1, 0.05, 0.2, ""]],
    curves: [["Swing", "motion", (x, p) => response(x, p.d)]],
    readout: (p) => [["Swing at resonance", `${f(response(1, p.d), 1)}×`], ["Swing for a slow push", "1.0×"]],
  },
  transient: {
    x: ["Time", 0, 40], y: ["Swing", -1.2, 1.2],
    sliders: [["g", "Damping", 0.05, 0.6, 0.05, 0.1, ""]],
    // Exact motion with natural frequency 2 and amplitude dying as e^(-g t): pushed at its natural frequency, or released from rest.
    curves: [["Pushed from rest", "motion", (x, p) => sin(2 * x) - (exp(-p.g * x) * 2 * sin(sqrt(4 - p.g ** 2) * x)) / sqrt(4 - p.g ** 2)], ["Left alone", "heat", (x, p) => exp(-p.g * x) * (cos(sqrt(4 - p.g ** 2) * x) + (p.g / sqrt(4 - p.g ** 2)) * sin(sqrt(4 - p.g ** 2) * x))]],
    readout: (p) => [["Settling time", f(1 / p.g, 1)]],
  },
  axisinertia: {
    x: ["Distance of the axis from the middle of the stick, m", -1, 1], y: ["Moment of inertia, kg·m²", 0, 8],
    sliders: [["m", "Mass of the stick", 1, 6, 0.5, 3, "kg"], ["l", "Length of the stick", 0.5, 2, 0.1, 1.2, "m"], ["d", "Axis to read off", 0, 1, 0.05, 0.6, "m"]],
    curves: [["Around this axis", "motion", (x, p) => (p.m * p.l ** 2) / 12 + p.m * x * x], ["Around the middle", "stored", (_x, p) => (p.m * p.l ** 2) / 12]],
    readout: (p) => [["Around the middle", `${f((p.m * p.l ** 2) / 12)} kg·m²`], ["Extra for moving the axis", `${f(p.m * p.d ** 2)} kg·m²`], ["Around the axis you chose", `${f((p.m * p.l ** 2) / 12 + p.m * p.d ** 2)} kg·m²`]],
  },
  precess: {
    x: ["Spin of the wheel, turns a second", 2, 10], y: ["Circling of the axle, turns a minute", 0, 26],
    sliders: [["d", "Distance from support to wheel", 5, 30, 1, 20, "cm"], ["n", "Spin to read off", 2, 10, 0.5, 3, "turns a second"]],
    // A wheel of radius 0.3 m with its mass in the rim, axle level: rate = g d / (R² ω).
    curves: [["Circling", "motion", (x, p) => (9.8 * p.d * 0.01 * 60) / (0.09 * x * 4 * PI ** 2)]],
    readout: (p) => {
      const rate = (9.8 * p.d * 0.01 * 60) / (0.09 * p.n * 4 * PI ** 2);
      return [["Circling", `${f(rate, 1)} turns a minute`], ["Time for one circle", `${f(60 / rate, 1)} s`]];
    },
  },
  nutation: {
    x: ["Time after letting go, s", 0, 0.8], y: ["Degrees", 0, 60],
    sliders: [["n", "Spin", 3, 10, 0.5, 3, "turns a second"]],
    // The wheel of "precess", 0.2 m from the support, let go at rest with its axle level. Good for small dips.
    curves: [["Dip of the axle", "heat", (t, p) => {
      const w = (2 * PI * p.n * 0.09) / 0.085, rate = 1.96 / (0.09 * 2 * PI * p.n);
      return (((rate / w) * (1 - cos(w * t))) * 180) / PI;
    }], ["Swing to the side", "motion", (t, p) => {
      const w = (2 * PI * p.n * 0.09) / 0.085, rate = 1.96 / (0.09 * 2 * PI * p.n);
      return ((rate * t - (rate / w) * sin(w * t)) * 180) / PI;
    }], ["Dip of a wheel that does not spin", "ink", (t) => {
      let dip = 0, speed = 0;
      for (let i = 0; i < 80; i++) {
        speed += (1.96 / 0.085) * cos(dip) * (t / 80);
        dip += speed * (t / 80);
      }
      return (dip * 180) / PI;
    }]],
    readout: (p) => {
      const w = (2 * PI * p.n * 0.09) / 0.085, rate = 1.96 / (0.09 * 2 * PI * p.n);
      return [["Deepest dip", `${f(((2 * rate) / w) * (180 / PI), 1)}°`], ["Nods each second", f(w / (2 * PI), 1)], ["Average swing to the side", `${f((rate * 180) / PI, 0)}° a second`]];
    },
  },
  tiltedwheel: {
    x: ["Slant between the shaft and the axis of the shape, degrees", 0, 90], y: ["Angle between the spin and L, degrees", -2, 60],
    // r is the moment of inertia about the shape's own axis divided by that about a line across it.
    sliders: [["r", "Shape (disc 2, ball 1, rod near 0)", 0.1, 2, 0.1, 2, ""]],
    curves: [["Angle between them", "motion", (x, p) => {
      const a = (x * PI) / 180;
      return (abs(a - Math.atan2(sin(a), p.r * cos(a))) * 180) / PI;
    }]],
    readout: (p) => [["Largest angle between them", `${f((Math.asin(abs(p.r - 1) / (p.r + 1)) * 180) / PI, 1)}°`], ["Found at a slant of", abs(p.r - 1) < 0.01 ? "None, they always agree" : `${f((Math.atan(sqrt(p.r)) * 180) / PI, 0)}°`]],
  },
  shmrates: {
    x: ["Time, s", 0, 12], y: ["Position, velocity and acceleration", -2.4, 2.4],
    sliders: [["w", "Angular frequency ω", 0.5, 1.5, 0.1, 1, "rad/s"]],
    curves: [["Position", "stored", (x, p) => cos(p.w * x)], ["Velocity", "motion", (x, p) => -p.w * sin(p.w * x)], ["Acceleration", "heat", (x, p) => -p.w * p.w * cos(p.w * x)]],
    readout: (p) => [["Time for one swing", `${f((2 * PI) / p.w, 1)} s`], ["Greatest acceleration ÷ greatest distance", f(p.w * p.w)]],
  },
  shmstart: {
    x: ["Time, s", 0, 8], y: ["Position, cm", -5, 5],
    sliders: [["x", "Starting position", -3, 3, 0.5, 2, "cm"], ["v", "Starting velocity", -6, 6, 1, 2, "cm/s"]],
    // The block's angular frequency is 2 rad/s.
    curves: [["Block", "motion", (t, p) => p.x * cos(2 * t) + (p.v / 2) * sin(2 * t)]],
    readout: (p) => [["Farthest it gets from rest", `${f(Math.hypot(p.x, p.v / 2))} cm`], ["Time for one swing", `${f(PI)} s`]],
  },
  shmenergy: {
    x: ["Time, s", 0, 1.3], y: ["Energy, J", 0, 1.1],
    sliders: [["a", "How far you pull it", 2, 10, 1, 8, "cm"]],
    // k = 200 N/m and m = 2 kg, so the angular frequency is 10 rad/s.
    curves: [["Motion energy", "motion", (t, p) => (p.a / 10) ** 2 * sin(10 * t) ** 2], ["Spring energy", "stored", (t, p) => (p.a / 10) ** 2 * cos(10 * t) ** 2], ["Total", "ink", (_t, p) => (p.a / 10) ** 2]],
    readout: (p) => [["Total energy", `${f((p.a / 10) ** 2)} J`], ["Top speed", `${f(p.a / 10)} m/s`]],
  },
  shmdrive: {
    x: ["Pushing frequency ÷ natural frequency", 0, 2.5], y: ["Swing, compared with a very slow push", -6, 6],
    sliders: [["r", "Pushing frequency to read off", 0.1, 2.5, 0.1, 0.5, "× natural"]],
    curves: [["Moves with the push", "motion", (x) => (x < 1 ? 1 / (1 - x * x) : Infinity)], ["Moves against the push", "heat", (x) => (x > 1 ? 1 / (1 - x * x) : Infinity)]],
    readout: (p) => [["Size of swing", abs(p.r - 1) < 0.01 ? "No limit" : `${f(abs(1 / (1 - p.r * p.r)))}×`], ["Direction", abs(p.r - 1) < 0.01 ? "Never settles" : p.r < 1 ? "With the push" : "Against the push"]],
  },
  shmrest: {
    x: ["Time, in free swings", 0, 8], y: ["Position, compared with a very slow push", -26, 26],
    sliders: [["r", "Pushing pace ÷ natural pace", 0.7, 1.3, 0.05, 0.8, ""]],
    // No friction, at rest until a push cos(r t) starts at t = 0. The natural angular frequency is 1.
    curves: [["Block", "motion", (x, p) => {
      const t = 2 * PI * x;
      return abs(p.r - 1) < 0.001 ? (t * sin(t)) / 2 : (cos(p.r * t) - cos(t)) / (1 - p.r * p.r);
    }]],
    readout: (p) => [["Swells and sinks once every", abs(p.r - 1) < 0.001 ? "Never sinks" : `${f(1 / abs(p.r - 1), 1)} free swings`]],
  },
  tenpower: {
    x: ["Power s", 0, 1], y: ["Ten to the power s", 0, 10.5],
    sliders: [["s", "Power to read off", 0.01, 1, 0.01, 0.5, ""]],
    curves: [["10 to the power s", "motion", (x) => 10 ** x], ["Straight line 1 + 2.3026 s", "stored", (x) => 1 + 2.3026 * x]],
    readout: (p) => [["10 to the power s", f(10 ** p.s, 4)], ["Extra above 1, divided by s", f((10 ** p.s - 1) / p.s, 3)]],
  },
  turnsteps: {
    x: ["Angle θ, radians", 0, 2 * PI], y: ["Part across", -2, 2],
    sliders: [["n", "Number of small steps", 1, 200, 1, 4, ""]],
    curves: [["True turning, cos θ", "stored", (x) => cos(x)], ["Small steps multiplied", "motion", (x, p) => (1 + (x / p.n) ** 2) ** (p.n / 2) * cos(p.n * Math.atan(x / p.n))]],
    readout: (p) => [["Arrow length after one full turn (should be 1)", f((1 + ((2 * PI) / p.n) ** 2) ** (p.n / 2))]],
  },
  imagpower: {
    x: ["Power s", 0, 10], y: ["Across and up parts of b to the power i s", -1.3, 1.3],
    sliders: [["b", "Base b", 2, 20, 0.1, 10, ""]],
    curves: [["Across", "motion", (s, p) => cos(Math.log(p.b) * s)], ["Up", "stored", (s, p) => sin(Math.log(p.b) * s)]],
    readout: (p) => [["Natural logarithm of b", f(Math.log(p.b), 3)], ["One full turn takes s =", f((2 * PI) / Math.log(p.b))]],
  },
  lag: {
    x: ["Pushing frequency ÷ natural frequency", 0, 2.5], y: ["How far the motion runs late, degrees", 0, 190],
    sliders: [["d", "Damping", 0.05, 1, 0.05, 0.2, ""]],
    curves: [["Delay", "motion", (x, p) => (Math.atan2(p.d * x, 1 - x * x) * 180) / PI]],
    readout: (p) => [["At half the natural frequency", `${f((Math.atan2(p.d * 0.5, 0.75) * 180) / PI, 0)}°`], ["At the natural frequency", "90°"], ["At twice the natural frequency", `${f((Math.atan2(p.d * 2, -3) * 180) / PI, 0)}°`]],
  },
  tuning: {
    x: ["Frequency, kHz", 500, 1600], y: ["Power in the circuit, compared with its peak", 0, 1.1],
    sliders: [["c", "Capacitor", 50, 500, 5, 200, "pF"], ["r", "Resistance", 5, 50, 5, 20, "Ω"]],
    // Coil of 200 microhenries; power goes as the current squared, 1 / (1 + (X / R)^2).
    curves: [["Circuit", "motion", (x, p) => tuned(x, p.c, p.r)]],
    readout: (p) => [["Natural frequency", `${f(1e-3 / (2 * PI * sqrt(2e-4 * p.c * 1e-12)), 0)} kHz`], ["Width at half height", `${f((1e-3 * p.r) / (2 * PI * 2e-4), 0)} kHz`], ["Station at 1,125 kHz comes in at", `${f(100 * tuned(1125, p.c, p.r), 0)}%`]],
  },
  pushpower: {
    x: ["Time, in cycles", 0, 2], y: ["Push, speed and power", -1.1, 1.1],
    sliders: [["a", "Speed out of step with the push", 0, 90, 5, 0, "°"]],
    curves: [["Push", "stored", (x) => cos(2 * PI * x)], ["Speed", "motion", (x, p) => cos(2 * PI * x - (p.a * PI) / 180)], ["Power", "heat", (x, p) => cos(2 * PI * x) * cos(2 * PI * x - (p.a * PI) / 180)]],
    readout: (p) => [["Average power, compared with being in step", `${f(100 * cos((p.a * PI) / 180), 0)}%`]],
  },
  stopping: {
    x: ["Time, in units of 1/ω₀", 0, 16], y: ["Distance from rest, compared with the start", -0.8, 1.1],
    sliders: [["z", "Damping, compared with critical", 0.1, 3, 0.1, 0.3, "×"]],
    curves: [["Critical damping", "stored", (x) => released(x, 1)], ["Your block", "motion", (x, p) => released(x, p.z)]],
    readout: (p) => [["What it does", abs(p.z - 1) < 0.01 ? "Stops without overshoot" : p.z < 1 ? "Overshoots" : "Creeps back"]],
  },
  switchon: {
    x: ["Time", 0, 60], y: ["Swing, compared with the final steady swing", -2.4, 2.4],
    sliders: [["r", "Pushing frequency ÷ natural frequency", 0.5, 2, 0.05, 1.2, ""], ["d", "Damping", 0.1, 0.5, 0.05, 0.1, ""]],
    // Natural frequency 1, at rest until a push cos(r t) starts at t = 0. Steady motion is cos(r t - a).
    curves: [["What you see", "motion", (t, p) => {
      const a = Math.atan2(p.d * p.r, 1 - p.r * p.r), w = sqrt(1 - (p.d * p.d) / 4);
      return cos(p.r * t - a) - exp((-p.d * t) / 2) * (cos(a) * cos(w * t) + ((p.r * sin(a) + (p.d / 2) * cos(a)) / w) * sin(w * t));
    }], ["Final steady part alone", "stored", (t, p) => cos(p.r * t - Math.atan2(p.d * p.r, 1 - p.r * p.r))]],
    readout: (p) => [["Transient falls to a third in about", f(2 / p.d, 0)]],
  },
  superpose: {
    x: ["Time", 0, 12], y: ["Displacement", -3, 3],
    sliders: [["a", "First wave, size", 0, 1.5, 0.1, 1, ""], ["b", "Second wave, size", 0, 1.5, 0.1, 1, ""], ["s", "Shift of second wave", 0, 360, 10, 0, "°"]],
    curves: [["First", "motion", (x, p) => p.a * sin(2 * x)], ["Second", "stored", (x, p) => p.b * sin(2 * x + (p.s * PI) / 180)], ["Together", "heat", (x, p) => p.a * sin(2 * x) + p.b * sin(2 * x + (p.s * PI) / 180)]],
  },
  tramtrip: {
    x: ["Time, s", 0, 60], y: ["Position along the line, m", 0, 700],
    sliders: [["t", "Moment to look at", 0, 60, 1, 10, "s"]],
    // A tram gains 0.8 m/s each second for 20 s, holds 16 m/s for 20 s, then brakes to a stop.
    curves: [["The tram", "motion", tramAt], ["Straight line with the same steepness", "stored", (x, p) => tramAt(p.t) + tramSpeed(p.t) * (x - p.t)]],
    readout: (p) => [["Position", `${f(tramAt(p.t), 0)} m`], ["Steepness, which is the speed", `${f(tramSpeed(p.t), 1)} m/s`]],
  },
  chord: {
    x: ["Time since you let go, s", 0, 4], y: ["Distance fallen, m", 0, 80],
    sliders: [["d", "Time between the two moments", 0.01, 2, 0.01, 1.5, "s"]],
    curves: [["Falling stone, 4.9 t²", "motion", (x) => 4.9 * x * x], ["Line through the two moments", "heat", (x, p) => 19.6 + (19.6 + 4.9 * p.d) * (x - 2)]],
    readout: (p) => [["Distance in that time", `${f(19.6 * p.d + 4.9 * p.d ** 2, 3)} m`], ["Divided by the time", `${f(19.6 + 4.9 * p.d)} m/s`]],
  },
  speedstrips: {
    x: ["Time, s", 0, 2], y: ["Speed, m/s", 0, 21],
    sliders: [["n", "Number of strips", 2, 50, 1, 4, ""]],
    // The last point belongs to the last strip.
    curves: [["Real speed of the stone", "motion", (x) => 9.8 * x], ["Speed held steady in each strip", "heat", (x, p) => (19.6 / p.n) * Math.min(p.n - 1, Math.floor((x * p.n) / 2 + 1e-9))]],
    readout: (p) => [["All the strips added up", `${f(19.6 * (1 - 1 / p.n))} m`], ["Real distance", "19.60 m"]],
  },
  keplerthird: {
    x: ["Average distance from the Sun, in Earth distances", 0, 10], y: ["Years for one trip around", 0, 32],
    sliders: [["a", "Distance to read off", 0.4, 10, 0.1, 5.2, "× Earth's"]],
    curves: [["Kepler's rule", "motion", (x) => x ** 1.5], ["If time simply grew with distance", "stored", (x) => x]],
    readout: (p) => [["One trip takes", `${f(p.a ** 1.5)} years`], ["Average speed", `${f(29.8 / sqrt(p.a), 1)} km/s`]],
  },
  tidalpull: {
    x: ["Where you are: far side −1, center 0, side facing the Moon 1", -1, 1], y: ["Moon's pull minus its pull at the center, millionths of a m/s²", -4.5, 4.5],
    sliders: [["d", "Distance to the Moon", 260, 600, 10, 380, "thousand km"]],
    curves: [["Leftover pull", "motion", (x, p) => tideAt(x, p.d)]],
    readout: (p) => [["Facing side, toward the Moon", `+${f(tideAt(1, p.d))}`], ["Far side", f(tideAt(-1, p.d))]],
  },
  suntug: {
    x: ["Distance to the right of the Sun", 0, 7], y: ["Distance above the Sun", 0, 4.5],
    sliders: [["k", "How hard the tug is", 0, 1.5, 0.1, 1, ""], ["a", "Turn the tug away from the Sun", -60, 60, 10, 0, "°"]],
    // The Sun is at (0, 0). The planet is at (1, 3), then (3, 3), and would coast on to (5, 3).
    curves: [
      ["Sun to planet, first tick", "stored", (x) => joinLine(x, [0, 0], [1, 3])],
      ["Second tick", "stored", (x) => joinLine(x, [0, 0], [3, 3])],
      ["Third tick", "stored", (x, p) => joinLine(x, [0, 0], tugged(p))],
      ["Without the tug", "heat", (x) => joinLine(x, [3, 3], [5, 3])],
      ["Path of the planet", "motion", (x, p) => (x < 3 ? joinLine(x, [1, 3], [3, 3]) : joinLine(x, [3, 3], tugged(p)))],
    ],
    readout: (p) => [["First triangle", "3.00"], ["Second triangle", f(1.5 * (tugged(p)[0] - tugged(p)[1]))]],
  },
  smallsteps: {
    x: ["Time, s", 0, 8], y: ["Position of the block, m", -1.5, 1.5],
    // Whole steps in each second, so that both ways really arrive at 1 second.
    sliders: [["n", "Steps in each second", 5, 50, 5, 10, ""]],
    curves: [["Exact answer", "ink", (x) => 0.5 * cos(2 * x)], ["Plain steps", "heat", (x, p) => springSteps(x, 1 / p.n, false)], ["Half-step speeds", "motion", (x, p) => springSteps(x, 1 / p.n, true)]],
    readout: (p) => [
      ["Size of each step", `${f(1 / p.n, 3)} s`],
      ["Plain steps, off after 1 s", `${f(1000 * abs(springSteps(1, 1 / p.n, false) - 0.5 * cos(2)), 1)} mm`], ["Half-step speeds, off after 1 s", `${f(1000 * abs(springSteps(1, 1 / p.n, true) - 0.5 * cos(2)), 1)} mm`],
      ["After one full swing, exact", "0.500 m"], ["Plain steps", `${f(springSteps(PI, 1 / p.n, false), 3)} m`], ["Half-step speeds", `${f(springSteps(PI, 1 / p.n, true), 3)} m`],
    ],
  },
  rocket: {
    x: ["Mass at launch ÷ mass at the end", 1, 20], y: ["Final speed, km/s", 0, 14],
    sliders: [["u", "Speed of the exhaust", 1, 4.5, 0.25, 3, "km/s"], ["r", "Mass ratio to read off", 1, 20, 1, 4, ""]],
    curves: [["Rocket", "motion", (x, p) => p.u * Math.log(x)], ["Needed for a low orbit", "stored", () => 7.8]],
    readout: (p) => [["Final speed", `${f(p.u * Math.log(p.r), 1)} km/s`], ["Fuel's share of the launch mass", `${f(100 * (1 - 1 / p.r), 0)}%`]],
  },
  fastmomentum: {
    x: ["Speed, as a share of light speed", 0, 0.99], y: ["Momentum, in units of m times light speed", 0, 7.5],
    sliders: [["v", "Speed to read off", 0.1, 0.99, 0.01, 0.6, "c"]],
    curves: [["Measured", "motion", (x) => x / sqrt(1 - x * x)], ["Newton's m v", "stored", (x) => x]],
    readout: (p) => [["Newton's m v", f(p.v)], ["Measured", f(p.v / sqrt(1 - p.v * p.v))], ["Newton is short by a factor of", f(1 / sqrt(1 - p.v * p.v))]],
  },
  addspeeds: {
    x: ["Speed measured on board, as a share of light speed", -1, 1], y: ["Speed we measure, as a share of light speed", -1, 2],
    sliders: [["v", "Speed of the ship", 0, 0.95, 0.05, 0.5, "c"], ["w", "Speed on board to read off", -1, 1, 0.05, 0.6, "c"]],
    curves: [["Measured", "motion", (x, p) => (x + p.v) / (1 + x * p.v)], ["Plain adding", "stored", (x, p) => x + p.v], ["Light", "heat", () => 1]],
    readout: (p) => [["Plain adding", f(p.w + p.v)], ["What we measure", f((p.w + p.v) / (1 + p.w * p.v), 3)]],
  },
  speedcost: {
    x: ["Energy of motion ÷ m c²", 0, 5], y: ["Speed, as a share of light speed", 0, 2.5],
    sliders: [["k", "Energy to read off", 0.1, 20, 0.1, 1, "× m c²"]],
    curves: [["Measured", "motion", (x) => sqrt(1 - 1 / (1 + x) ** 2)], ["Newton's rule", "stored", (x) => sqrt(2 * x)], ["Light", "heat", () => 1]],
    readout: (p) => [["Newton's speed", `${f(sqrt(2 * p.k))} c`], ["Measured speed", `${f(sqrt(1 - 1 / (1 + p.k) ** 2), 4)} c`]],
  },
  massshell: {
    x: ["Momentum p c", 0, 5], y: ["Energy E, in the same units", 0, 6],
    sliders: [["m", "Mass, as m c²", 0, 3, 0.25, 2, ""], ["p", "Momentum to read off", 0.5, 5, 0.5, 1.5, ""]],
    curves: [["Particle", "motion", (x, p) => sqrt(x * x + p.m * p.m)], ["Light", "heat", (x) => x]],
    readout: (p) => {
      const e = sqrt(p.p ** 2 + p.m ** 2);
      return [["Energy", f(e)], ["Energy of motion", f(e - p.m)], ["Speed", `${f(p.p / e, 3)} c`]];
    },
  },
  spacetime: {
    x: ["Place, light-years", -1, 3], y: ["Time, years", -1, 3],
    sliders: [["v", "Speed of the traveler", 0.1, 0.9, 0.05, 0.5, "c"]],
    curves: [["Light", "heat", (x) => abs(x)], ["Traveler's path", "motion", (x, p) => x / p.v], ["Traveler's “now”", "stored", (x, p) => x * p.v], ["Their clock reads 1 year", "ink", (x) => sqrt(1 + x * x)]],
    readout: (p) => {
      const g = 1 / sqrt(1 - p.v * p.v);
      return [["When their clock reads 1 year, yours reads", `${f(g)} years`], ["and they are this far away", `${f(g * p.v)} light-years`]];
    },
  },
  leverangle: {
    x: ["Angle between the push and the door, degrees", 0, 180], y: ["Torque, N·m", 0, 40],
    sliders: [["F", "Force", 5, 40, 5, 30, "N"], ["r", "Distance from the hinge", 0.1, 1, 0.1, 0.8, "m"]],
    curves: [["Torque", "motion", (x, p) => p.r * p.F * sin((x * PI) / 180)]],
    readout: (p) => [["Straight across, 90°", `${f(p.r * p.F, 1)} N·m`], ["At a slant of 30°", `${f((p.r * p.F) / 2, 1)} N·m`]],
  },
  turnaxes: {
    x: ["Angle the axes are turned, degrees", 0, 360], y: ["Meters", -6, 6],
    sliders: [["a", "Arrow, part east", -4, 4, 1, 4, "m"], ["b", "Arrow, part north", -4, 4, 1, 3, "m"], ["t", "Angle to read off", 0, 360, 5, 30, "°"]],
    curves: [["First number, x′", "motion", (x, p) => p.a * cos((x * PI) / 180) + p.b * sin((x * PI) / 180)], ["Second number, y′", "stored", (x, p) => p.b * cos((x * PI) / 180) - p.a * sin((x * PI) / 180)], ["Length of the arrow", "heat", (_x, p) => sqrt(p.a ** 2 + p.b ** 2)]],
    readout: (p) => {
      const t = (p.t * PI) / 180;
      return [["x′", `${f(p.a * cos(t) + p.b * sin(t))} m`], ["y′", `${f(p.b * cos(t) - p.a * sin(t))} m`], ["Length", `${f(sqrt(p.a ** 2 + p.b ** 2))} m`]];
    },
  },
  chop: {
    x: ["Stretch of the spring, m", 0, 1], y: ["Force, N", 0, 110],
    sliders: [["n", "Number of steps", 1, 40, 1, 4, ""]],
    // k = 100 N/m. Each step keeps the force it had at its start.
    curves: [["Pull of the spring", "motion", (x) => 100 * x], ["Fixed during each step", "stored", (x, p) => (100 * Math.min(Math.floor(x * p.n + 1e-9), p.n - 1)) / p.n]],
    readout: (p) => [["Work, added in steps", `${f(50 * (1 - 1 / p.n), 1)} J`], ["True work, ½ k x²", "50.0 J"]],
  },
  escape: {
    x: ["Distance from the Earth's center, in Earth radii", 1, 10], y: ["Energy of each kilogram, million J", -70, 40],
    sliders: [["v", "Launch speed", 2, 14, 0.1, 8, "km/s"]],
    // G M / R is 62.6 million J/kg for the Earth.
    curves: [["Potential energy", "stored", (x) => -62.6 / x], ["Total energy", "motion", (_x, p) => p.v ** 2 / 2 - 62.6]],
    readout: (p) => [["Total energy", `${f(p.v ** 2 / 2 - 62.6, 1)} million J`], ["Turns back at", p.v ** 2 / 2 < 62.6 ? `${f(62.6 / (62.6 - p.v ** 2 / 2), 1)} Earth radii` : "Never"]],
  },
  shell: {
    x: ["Distance from the center", 0, 5], y: ["Potential and pull", -1.1, 1.1],
    sliders: [["a", "Radius of the shell", 1, 3, 0.1, 1.5, ""]],
    curves: [["Potential", "stored", (x, p) => -1 / Math.max(x, p.a)], ["Pull toward the center", "motion", (x, p) => (x > p.a ? 1 / (x * x) : 0)]],
    readout: (p) => [["Potential inside", f(-1 / p.a)], ["Pull just outside", f(1 / (p.a * p.a))], ["Pull inside", "0"]],
  },
  earthshaft: {
    x: ["Distance from the center, in Earth radii", 0, 2], y: ["Gravity, compared with the surface", 0, 1.5],
    sliders: [["s", "Share of the mass in the core", 17, 40, 1, 32, "%"], ["r", "Distance to read off", 0.05, 2, 0.05, 0.5, "Earth radii"]],
    curves: [["With a dense core", "motion", (x, p) => coreGravity(x, p.s / 100)], ["Same density all through", "stored", (x) => (x < 1 ? x : 1 / (x * x))]],
    readout: (p) => [["With a dense core", f(coreGravity(p.r, p.s / 100))], ["Same density all through", f(p.r < 1 ? p.r : 1 / (p.r * p.r))]],
  },
  atomvalley: {
    x: ["Distance between two atoms ÷ the distance where they rest", 0.85, 2.5], y: ["Energy, in units of the valley's depth", -1.1, 1],
    sliders: [["e", "Total energy", -1, 0.5, 0.05, -0.5, ""]],
    curves: [["Potential energy", "stored", (x) => x ** -12 - 2 * x ** -6], ["Total energy", "motion", (_x, p) => p.e]],
    // With u = 1 / r⁶ the turning points solve u² − 2 u = e.
    readout: (p) => [["Closest", f((1 + sqrt(Math.max(0, 1 + p.e))) ** (-1 / 6))], ["Farthest", p.e < -1e-9 ? f((1 - sqrt(Math.max(0, 1 + p.e))) ** (-1 / 6)) : "Never turns back"]],
  },
  lightrace: {
    x: ["Speed of the instrument, as a share of light speed", 0, 0.9], y: ["Time for the round trip, compared with rest", 0.9, 5.4],
    sliders: [["s", "Shrinking, as a share of what Lorentz proposed", 0, 100, 5, 0, "%"], ["v", "Speed to read off", 0, 0.9, 0.05, 0.6, "c"]],
    curves: [["Along the motion", "motion", (x, p) => (1 - (p.s / 100) * (1 - sqrt(1 - x * x))) / (1 - x * x)], ["Across the motion", "stored", (x) => 1 / sqrt(1 - x * x)]],
    readout: (p) => [["Along", `${f((1 - (p.s / 100) * (1 - sqrt(1 - p.v ** 2))) / (1 - p.v ** 2), 3)}×`], ["Across", `${f(1 / sqrt(1 - p.v ** 2), 3)}×`]],
  },
  steadypush: {
    x: ["Time by clocks at home, years", 0, 5], y: ["Speed, as a share of light speed", 0, 1.5],
    sliders: [["a", "Push", 0.2, 3, 0.1, 1, "g"], ["t", "Time to read off", 0.5, 5, 0.5, 1, "years"]],
    // One g for one year is 1.03 times the speed of light.
    curves: [["Real speed", "motion", (x, p) => (1.03 * p.a * x) / sqrt(1 + (1.03 * p.a * x) ** 2)], ["Newton", "stored", (x, p) => 1.03 * p.a * x], ["Speed of light", "ink", () => 1]],
    readout: (p) => [["Newton", `${f(1.03 * p.a * p.t)} c`], ["Real speed", `${f((1.03 * p.a * p.t) / sqrt(1 + (1.03 * p.a * p.t) ** 2), 3)} c`]],
  },
  frictionpush: {
    x: ["Your push, N", 0, 100], y: ["Friction, N", 0, 105],
    sliders: [["n", "Force pressing the surfaces together", 20, 120, 10, 100, "N"], ["s", "Coefficient at rest", 0.4, 0.8, 0.05, 0.5, ""], ["k", "Coefficient while sliding", 0.1, 0.4, 0.05, 0.4, ""]],
    curves: [["Block at rest", "stored", (x, p) => (x <= p.s * p.n ? x : Infinity)], ["Block sliding", "heat", (x, p) => (x > p.s * p.n ? p.k * p.n : Infinity)]],
    readout: (p) => [["It lets go at", `${f(p.s * p.n, 0)} N`], ["Friction while sliding", `${f(p.k * p.n, 0)} N`]],
  },
  atompull: {
    x: ["Distance between two atoms ÷ the distance where they rest", 0.9, 2.5], y: ["Force: above zero pushes apart, below pulls together", -1.3, 3],
    sliders: [["d", "Distance to read off", 0.95, 2.5, 0.01, 1.01, ""]],
    curves: [["Two atoms, roughly", "motion", atomForce], ["A perfect spring", "stored", (x) => 26.76 * (1 - x)]],
    readout: (p) => [["Two atoms", f(atomForce(p.d))], ["A perfect spring", f(26.76 * (1 - p.d))]],
  },
  nuclearreach: {
    x: ["Distance, in units of 10⁻¹⁵ m", 1, 6], y: ["Force, compared with distance 1", 0, 1.05],
    sliders: [["r", "Reach of the nuclear force", 0.5, 3, 0.1, 1.4, "× 10⁻¹⁵ m"], ["d", "Distance to read off", 1, 6, 0.5, 5, "× 10⁻¹⁵ m"]],
    curves: [["Electric force, 1/r²", "stored", (x) => 1 / (x * x)], ["Nuclear force, rough sketch", "heat", (x, p) => exp((1 - x) / p.r) / (x * x)]],
    readout: (p) => [["Electric, share left", `${f(100 / p.d ** 2, 1)}%`], ["Nuclear, share left", `${f((100 * exp((1 - p.d) / p.r)) / p.d ** 2, 2)}%`]],
  },
  leasttime: {
    x: ["Where the dog enters the water, m along the shore", 0, 100], y: ["Total time, s", 20, 120],
    sliders: [["r", "Running speed", 2, 8, 0.5, 6, "m/s"], ["s", "Swimming speed", 0.5, 3, 0.1, 1.5, "m/s"]],
    curves: [["Time to reach the ball", "motion", (x, p) => sqrt(x * x + 900) / p.r + sqrt((100 - x) ** 2 + 900) / p.s]],
    readout: (p) => {
      let best = 0;
      const t = (x: number) => sqrt(x * x + 900) / p.r + sqrt((100 - x) ** 2 + 900) / p.s;
      for (let x = 0; x <= 100; x += 0.1) if (t(x) < t(best)) best = x;
      return [["Quickest entry point", `${f(best, 0)} m`], ["Quickest time", `${f(t(best), 1)} s`], ["Straight line", `${f(t(50), 1)} s`]];
    },
  },
  tuner: {
    x: ["Frequency of a station, kHz", 500, 1600], y: ["Current in the radio, compared with a perfect match", 0, 1.05],
    sliders: [["f", "Radio tuned to", 600, 1500, 10, 700, "kHz"], ["q", "Quality Q of the circuit", 5, 100, 5, 50, ""]],
    curves: [["Response", "motion", (x, p) => 1 / sqrt(1 + (p.q * (x / p.f - p.f / x)) ** 2)]],
    readout: (p) => [900, 1000].map((s) => [`Station at ${s} kHz`, `${f(100 / sqrt(1 + (p.q * (s / p.f - p.f / s)) ** 2), 0)}%`]),
  },
  taps: {
    x: ["Time, s", 0, 20], y: ["Position of the block", -3, 3],
    sliders: [["n", "Taps in place of the long push", 1, 20, 1, 1, ""], ["g", "Damping", 0.1, 1, 0.1, 0.2, ""]],
    // Natural frequency 1 rad/s. A steady push of 1 lasting 3 s, against n taps with the same total.
    curves: [["One steady push, 3 s long", "stored", (t, p) => {
      const w = sqrt(1 - p.g ** 2 / 4);
      const step = (s: number) => (s <= 0 ? 0 : 1 - exp((-p.g * s) / 2) * (cos(w * s) + (p.g / (2 * w)) * sin(w * s)));
      return step(t) - step(t - 3);
    }], ["Taps added up", "motion", (t, p) => {
      const w = sqrt(1 - p.g ** 2 / 4);
      let total = 0;
      for (let k = 0; k < p.n; k++) {
        const s = t - ((k + 0.5) * 3) / p.n;
        if (s > 0) total += ((3 / p.n) * exp((-p.g * s) / 2) * sin(w * s)) / w;
      }
      return total;
    }]],
  },
  mirrorpath: {
    x: ["Where the light touches the mirror, m from below the lamp", 0, 4], y: ["Length of the path, m", 4, 8.2],
    sliders: [["x", "Your bounce point", 0, 4, 0.1, 3, "m"], ["a", "Height of the lamp", 0.5, 3, 0.5, 1, "m"], ["b", "Height of the eye", 0.5, 3, 0.5, 3, "m"]],
    curves: [["Lamp to mirror to eye", "motion", (x, p) => sqrt(x * x + p.a ** 2) + sqrt((4 - x) ** 2 + p.b ** 2)]],
    readout: (p) => [["Length of your path", `${f(sqrt(p.x ** 2 + p.a ** 2) + sqrt((4 - p.x) ** 2 + p.b ** 2), 3)} m`], ["Angle coming in", `${f((Math.atan(p.x / p.a) * 180) / PI, 0)}°`], ["Angle going out", `${f((Math.atan((4 - p.x) / p.b) * 180) / PI, 0)}°`]],
  },
  patharrows: {
    x: ["Where the path crosses, measured from the quickest path", -3, 3], y: ["Wave on arrival, and total so far", -1.2, 1.4],
    sliders: [["a", "Shortness of the waves", 0.3, 3, 0.1, 0.5, ""]],
    curves: [["Wave from this path", "motion", (x, p) => cos(2 * PI * p.a * x * x)], ["Total so far, adding from the left", "heat", (x, p) => {
      const [c, s] = fresnelCS(2 * sqrt(p.a) * x);
      return Math.hypot(c + 0.5, s + 0.5) / sqrt(2);
    }]],
    readout: (p) => [["Paths less than half a wave late reach out to", `±${f(1 / sqrt(2 * p.a))}`]],
  },
  lensdelay: {
    x: ["Where the light crosses the lens, cm from the middle", -2, 2], y: ["Time compared with the middle, trillionths of a second", -10, 10],
    sliders: [["s", "Distance from lens to screen", 10, 60, 1, 30, "cm"], ["f", "Focal length of the lens", 8, 20, 1, 10, "cm"]],
    // A point of light 30 cm in front of a thin lens. Light covers 0.03 cm in a trillionth of a second.
    curves: [["Extra, for the longer way through air", "motion", (h, p) => ((h * h) / 2) * (1 / 30 + 1 / p.s) / 0.03], ["Saved, because the glass is thinner", "stored", (h, p) => (-h * h) / (2 * p.f) / 0.03], ["Both together", "heat", (h, p) => ((h * h) / 2) * (1 / 30 + 1 / p.s - 1 / p.f) / 0.03]],
    readout: (p) => [["Light through the edge, compared with the middle", `${f(2 * (1 / 30 + 1 / p.s - 1 / p.f) / 0.03, 1)} trillionths of a second`]],
  },
  mirrorfocus: {
    x: ["Distance of the ray from the axis ÷ radius of the sphere", 0, 0.85], y: ["Where it crosses the axis ÷ radius", 0, 0.6],
    sliders: [["h", "Ray to read off", 0.05, 0.85, 0.05, 0.1, "of the radius"]],
    curves: [["Round mirror", "motion", (x) => 1 - 1 / (2 * sqrt(1 - x * x))], ["Parabola", "stored", () => 0.5]],
    readout: (p) => [["Round mirror", `${f(1 - 1 / (2 * sqrt(1 - p.h ** 2)), 3)} of the radius`], ["Misses the focus by", `${f(100 * (1 / sqrt(1 - p.h ** 2) - 1), 1)}% of the focal length`]],
  },
  twostars: {
    x: ["Direction, seconds of arc", -4, 4], y: ["Brightness", 0, 2.1],
    sliders: [["d", "Width of the telescope", 5, 50, 5, 5, "cm"], ["s", "Angle between the stars", 0.2, 3, 0.1, 1.5, "seconds of arc"]],
    // Green light, 550 nm, through a round opening. One second of arc is 1/206265 radian.
    curves: [["First star", "motion", (x, p) => starBlur((PI * p.d * 0.01 * (x + p.s / 2)) / 206265 / 550e-9)], ["Second star", "stored", (x, p) => starBlur((PI * p.d * 0.01 * (x - p.s / 2)) / 206265 / 550e-9)], ["What you see", "heat", (x, p) => starBlur((PI * p.d * 0.01 * (x + p.s / 2)) / 206265 / 550e-9) + starBlur((PI * p.d * 0.01 * (x - p.s / 2)) / 206265 / 550e-9)]],
    readout: (p) => [["Wavelength ÷ width", `${f((206265 * 550e-9) / (p.d * 0.01))} seconds of arc`]],
  },
  nearfar: {
    x: ["Distance", 1, 10], y: ["Field strength", 0, 1],
    sliders: [["a", "Share that is radiation", 0.02, 0.3, 0.02, 0.1, ""]],
    curves: [["Ordinary field, 1/r²", "stored", (x, p) => (1 - p.a) / (x * x)], ["Radiation, 1/r", "heat", (x, p) => p.a / x]],
    readout: (p) => [["Radiation wins beyond", f((1 - p.a) / p.a, 1)]],
  },
  twoslit: {
    x: ["Angle, degrees", -90, 90], y: ["Brightness", 0, 1.05],
    sliders: [["d", "Distance between sources", 0.25, 5, 0.25, 2, "wavelengths"]],
    curves: [["Two sources", "motion", (x, p) => cos(PI * p.d * sin((x * PI) / 180)) ** 2]],
  },
  grating: {
    x: ["Angle, degrees", -60, 60], y: ["Brightness", 0, 1.05],
    sliders: [["n", "Number of slits", 2, 20, 1, 2, ""], ["d", "Spacing", 1, 4, 0.25, 2, "wavelengths"]],
    curves: [["Pattern", "motion", (x, p) => slits(p.n, 2 * PI * p.d * sin((x * PI) / 180))]],
  },
  kick: {
    x: ["Time, billionths of a second", 0, 24], y: ["Compared with the largest acceleration, or the largest field 1 m away", -1.2, 1.2],
    sliders: [["r", "Your distance", 0.9, 6, 0.3, 3, "m"]],
    // Radiation part only: a copy of the acceleration, reversed, r / (0.3 m) later and 1/r as large.
    curves: [["Acceleration of the charge", "motion", (t) => jerk(t)], ["Field where you are", "heat", (t, p) => -jerk(t - p.r / 0.3) / p.r]],
    readout: (p) => [["News takes", `${f(p.r / 0.3, 0)} billionths of a second`], ["Largest field, compared with 1 m", f(1 / p.r)]],
  },
  aerial: {
    x: ["Your direction, degrees from the rod", 0, 180], y: ["Compared with straight out from the side", 0, 1.05],
    sliders: [["a", "Direction to read off", 0, 180, 5, 45, "°"]],
    curves: [["Field", "motion", (x) => sin((x * PI) / 180)], ["Energy arriving", "heat", (x) => sin((x * PI) / 180) ** 2]],
    readout: (p) => [["Field", f(sin((p.a * PI) / 180))], ["Energy", f(sin((p.a * PI) / 180) ** 2)]],
  },
  masts: {
    x: ["Direction, degrees", 0, 360], y: ["Strength, one mast alone = 1", 0, 4.2],
    sliders: [["d", "Distance between masts", 0.25, 3, 0.25, 0.5, "wavelengths"], ["l", "Mast 2 runs late by", 0, 360, 15, 0, "°"]],
    curves: [["Two masts", "motion", (x, p) => twoMasts(x, p)], ["One mast alone", "stored", () => 1]],
    readout: (p) => [["Across the line, 0°", f(twoMasts(0, p))], ["Toward mast 2, 90°", f(twoMasts(90, p))], ["Toward mast 1, 270°", f(twoMasts(270, p))]],
  },
  array: {
    x: ["Direction, degrees", -90, 90], y: ["Strength, all in step = 1", 0, 1.05],
    sliders: [["n", "Number of antennas", 2, 40, 1, 8, ""], ["l", "Delay from each to the next", -150, 150, 10, 0, "°"]],
    curves: [["Row of antennas", "motion", (x, p) => slits(p.n, PI * sin((x * PI) / 180) - (p.l * PI) / 180)]],
    readout: (p) => [["Beam points to", `${f((Math.asin(p.l / 180) * 180) / PI, 0)}°`], ["Length of the row", `${f((p.n - 1) / 2, 1)} wavelengths`]],
  },
  sodium: {
    x: ["Wavelength this direction belongs to, nm", 587.8, 590.8], y: ["Brightness, one color alone = 1", 0, 2.1],
    sliders: [["n", "Lines lit", 100, 3000, 100, 300, ""], ["m", "Order", 1, 3, 1, 1, ""]],
    curves: [["589.0 nm alone", "stored", (x, p) => slits(p.n, (2 * PI * p.m * x) / 589)], ["589.6 nm alone", "heat", (x, p) => slits(p.n, (2 * PI * p.m * x) / 589.6)], ["What you see", "ink", (x, p) => slits(p.n, (2 * PI * p.m * x) / 589) + slits(p.n, (2 * PI * p.m * x) / 589.6)]],
    readout: (p) => [["Smallest difference it can show", `${f(589.3 / (p.m * p.n))} nm`], ["Needed", "0.60 nm"]],
  },
  opening: {
    x: ["Angle, degrees", -90, 90], y: ["Brightness, straight ahead = 1", 0, 1.05],
    sliders: [["w", "Width of the opening", 1, 20, 0.5, 5, "wavelengths"]],
    curves: [["Light behind the opening", "motion", (x, p) => {
      const u = PI * p.w * sin((x * PI) / 180);
      return abs(u) < 1e-6 ? 1 : (sin(u) / u) ** 2;
    }]],
    readout: (p) => [["First darkness at", `${f((Math.asin(1 / p.w) * 180) / PI, 1)}°`]],
  },
  film: {
    x: ["Thickness of the film, nm", 0, 800], y: ["Share of the greatest possible reflection", 0, 1.05],
    sliders: [["t", "Thickness to read off", 0, 800, 10, 100, "nm"]],
    // Soapy water, index 1.33. One of the two reflections comes back upside down.
    curves: [["Blue, 450 nm", "motion", (x) => sin((2 * PI * 1.33 * x) / 450) ** 2], ["Green, 550 nm", "stored", (x) => sin((2 * PI * 1.33 * x) / 550) ** 2], ["Red, 650 nm", "heat", (x) => sin((2 * PI * 1.33 * x) / 650) ** 2]],
    readout: (p) => [["Blue", 450], ["Green", 550], ["Red", 650]].map(([name, l]) => [`${name}`, `${f(100 * sin((2 * PI * 1.33 * p.t) / Number(l)) ** 2, 0)}%`]),
  },
  shadow: {
    x: ["Distance from the edge of the shadow, mm (lit side above 0)", -2, 4], y: ["Brightness, full light = 1", 0, 1.45],
    sliders: [["b", "Distance to the wall", 0.5, 8, 0.5, 1, "m"], ["l", "Wavelength", 400, 700, 10, 500, "nm"]],
    curves: [["Light on the wall", "motion", (x, p) => edgeLight(x * sqrt(2000 / (p.l * p.b)))], ["A perfectly sharp shadow", "stored", (x) => (x < 0 ? 0 : 1)]],
    readout: (p) => [["At the edge", "0.25"], ["First bright band at", `${f(1.217 / sqrt(2000 / (p.l * p.b)))} mm`]],
  },
  scatter: {
    x: ["Wavelength, nanometers (violet 400, red 700)", 380, 720], y: ["Light scattered", 0, 1.1],
    sliders: [["t", "Thickness of air", 0.1, 14, 0.1, 0.4, ""]],
    curves: [["Scattered sideways", "motion", (x) => (400 / x) ** 4], ["Left in the direct beam", "heat", (x, p) => exp(-p.t * (400 / x) ** 4)]],
  },
  malus: {
    x: ["Angle between the two filters, degrees", 0, 180], y: ["Light getting through", 0, 1.05],
    sliders: [["m", "Angle to read off", 0, 180, 5, 45, "°"]],
    curves: [["Two filters", "motion", (x) => cos((x * PI) / 180) ** 2]],
    readout: (p) => [["At this angle", `${f(100 * cos((p.m * PI) / 180) ** 2, 0)}%`]],
  },
  reply: {
    x: ["Time, in degrees of the incoming wave", 0, 720], y: ["Field", -1.6, 1.6],
    sliders: [["a", "Size of the reply", 0, 0.5, 0.05, 0.3, ""], ["d", "Reply runs late by", 90, 270, 15, 90, "°"]],
    curves: [["Incoming", "stored", (x) => cos((x * PI) / 180)], ["Reply", "heat", (x, p) => p.a * cos(((x - p.d) * PI) / 180)], ["Together", "motion", (x, p) => cos((x * PI) / 180) + p.a * cos(((x - p.d) * PI) / 180)]],
    readout: (p) => {
      const across = 1 + p.a * cos((p.d * PI) / 180), up = p.a * sin((p.d * PI) / 180), late = Math.round((Math.atan2(up, across) * 180) / PI);
      return [["Height of the total", f(Math.hypot(across, up))], ["Total arrives", late === 0 ? "On time" : `${abs(late)}° ${late > 0 ? "late" : "early"}`]];
    },
  },
  dispersion: {
    x: ["Light's frequency ÷ natural frequency", 0, 2.5], y: ["Index and absorption, scaled", -3, 5.5],
    sliders: [["g", "Drag on the electrons", 0.2, 0.8, 0.05, 0.3, ""]],
    curves: [["Index above 1, n − 1", "motion", (x, p) => (1 - x * x) * response(x, p.g) ** 2], ["Absorption", "heat", (x, p) => p.g * x * response(x, p.g) ** 2]],
    readout: (p) => [["Index falls between", `${f(sqrt(1 - p.g))} and ${f(sqrt(1 + p.g))} × natural`], ["Absorption at resonance", f(1 / p.g, 1)]],
  },
  atomglow: {
    x: ["Time, billionths of a second", 0, 60], y: ["Light given off, share of the start", 0, 1.05],
    sliders: [["l", "Wavelength", 200, 1000, 50, 600, "nm"]],
    // Classical fading time Q / ω with Q = 3 λ / (4π r₀): 16.2 ns at 600 nm, growing as the wavelength squared.
    curves: [["One atom", "heat", (x, p) => exp(-x / (16.19 * (p.l / 600) ** 2))]],
    readout: (p) => [["Falls to 37% in", `${f(16.19 * (p.l / 600) ** 2, 1)} ns`], ["Vibrations in that time", `${f((299.79 * 16.19 * (p.l / 600) ** 2) / p.l, 1)} million`], ["Q", `${f(50.83 * (p.l / 600), 0)} million`]],
  },
  scattertarget: {
    x: ["Light's frequency ÷ natural frequency", 0, 3], y: ["Size of target, compared with a free electron", 0, 7],
    sliders: [["g", "Drag on the electron", 0.4, 1, 0.05, 0.4, ""], ["r", "Frequency to read off", 0.1, 3, 0.1, 0.2, "× natural"]],
    curves: [["Fourth power only", "stored", (x) => x ** 4], ["Electron on a spring", "motion", (x, p) => x ** 4 * response(x, p.g) ** 2]],
    readout: (p) => [["Electron on a spring", f(p.r ** 4 * response(p.r, p.g) ** 2, 4)], ["Fourth power only", f(p.r ** 4, 4)]],
  },
  tippath: {
    x: ["Field, left and right", -2, 2], y: ["Field, up and down", -1.1, 1.1],
    sliders: [["d", "Up-and-down part runs late by", 0, 360, 15, 0, "°"]],
    // The tip is at (cos θ, cos(θ − d)). Each curve is one half of its path; both meet at the ends, x = ±1.
    curves: [["Path of the tip", "motion", (x, p) => (abs(x) > 1.01 ? Infinity : x * cos((p.d * PI) / 180) + sqrt(Math.max(0, 1 - x * x)) * sin((p.d * PI) / 180))], ["Other half of the path", "motion", (x, p) => (abs(x) > 1.01 ? Infinity : x * cos((p.d * PI) / 180) - sqrt(Math.max(0, 1 - x * x)) * sin((p.d * PI) / 180))]],
    readout: (p) => [["Shape", p.d % 180 === 0 ? "Straight line" : p.d % 180 === 90 ? "Circle" : "Ellipse"], ["Way around", p.d % 180 === 0 ? "None" : p.d < 180 ? "Anticlockwise" : "Clockwise"]],
  },
  skypolar: {
    x: ["Angle between the Sun and where you look, degrees", 0, 180], y: ["Light scattered to you, for each direction of shaking", 0, 1.05],
    sliders: [["a", "Angle to read off", 0, 180, 5, 60, "°"]],
    curves: [["Shaking across the plane of Sun, air and you", "motion", () => 1], ["Shaking in that plane", "heat", (x) => cos((x * PI) / 180) ** 2]],
    readout: (p) => [["Polarized share", `${f((100 * sin((p.a * PI) / 180) ** 2) / (1 + cos((p.a * PI) / 180) ** 2), 0)}%`]],
  },
  doppler: {
    x: ["Speed toward you, as a share of light speed", -0.9, 0.9], y: ["Frequency you see ÷ frequency sent", 0, 5],
    sliders: [["v", "Speed to read off", -0.9, 0.9, 0.05, 0.5, "c"]],
    curves: [["Light", "motion", (x) => sqrt((1 + x) / (1 - x))]],
    readout: (p) => [["Frequency changes by", `${f(sqrt((1 + p.v) / (1 - p.v)))}×`]],
  },
  cusps: {
    x: ["Time when the light reaches you, in turns", -1.5, 1.5], y: ["Position to the side, as seen from the edge of the circle", -1.2, 1.2],
    sliders: [["v", "Speed of the charge", 0, 0.95, 0.05, 0.3, "c"]],
    curves: [["If light took no time", "stored", (x) => cos(2 * PI * x)], ["Where you see it", "motion", (x, p) => cos(seenAngle(2 * PI * x, p.v))]],
    readout: (p) => [["Time squeezed at the top by", `${f(1 / (1 - p.v), 1)}×`], ["Field in the flash stronger by", `${f(1 / (1 - p.v) ** 2, 1)}×`]],
  },
  dopplerangle: {
    x: ["Angle between the lamp's motion and the way to you, degrees", 0, 180], y: ["Frequency you see ÷ frequency sent", 0, 5.2],
    sliders: [["v", "Speed of the lamp", 0, 0.8, 0.05, 0.5, "c"], ["a", "Angle to read off", 0, 180, 5, 90, "°"]],
    curves: [["Light", "motion", (x, p) => sqrt(1 - p.v * p.v) / (1 - p.v * cos((x * PI) / 180))], ["If moving clocks did not run slow", "stored", (x, p) => 1 / (1 - p.v * cos((x * PI) / 180))]],
    readout: (p) => [["Light at this angle", `${f(sqrt(1 - p.v * p.v) / (1 - p.v * cos((p.a * PI) / 180)))}×`], ["Without slow clocks", `${f(1 / (1 - p.v * cos((p.a * PI) / 180)))}×`]],
  },
  skycrowd: {
    x: ["Angle of the star from straight ahead, if you stood still, degrees", 0, 180], y: ["Angle at which you see it, degrees", 0, 185],
    sliders: [["v", "Your speed", 0, 0.99, 0.01, 0.5, "c"]],
    curves: [["Standing still", "stored", (x) => x], ["Moving", "motion", (x, p) => (Math.acos((cos((x * PI) / 180) + p.v) / (1 + p.v * cos((x * PI) / 180))) * 180) / PI]],
    readout: (p) => [["A star straight to the side is seen at", `${f((Math.acos(p.v) * 180) / PI, 0)}°`], ["Stars in the front half of your view", `${f(50 * (1 + p.v), p.v > 0.9 ? 1 : 0)}%`]],
  },
  adapt: {
    x: ["Minutes in the dark", 0, 40], y: ["Weakest light you can see, as a power of ten", 0, 7],
    sliders: [["t", "Time to read off", 0, 40, 1, 5, "min"]],
    curves: [["Cones", "heat", conesNeed], ["Rods", "stored", rodsNeed]],
    readout: (p) => [["Best at this moment", conesNeed(p.t) < rodsNeed(p.t) ? "cones" : "rods"], ["Weakest light seen, compared with the end", `${f(10 ** Math.min(conesNeed(p.t), rodsNeed(p.t)), 0)}×`]],
  },
  recipe: {
    x: ["Wavelength of the pure light, nanometers", 400, 700], y: ["Amount of each lamp needed", -1.1, 2.7],
    sliders: [["w", "Wavelength to read off", 400, 700, 10, 500, "nm"]],
    curves: [["Blue lamp", "motion", (x) => lampRecipe(x)[2]], ["Green lamp", "stored", (x) => lampRecipe(x)[1]], ["Red lamp", "heat", (x) => lampRecipe(x)[0]]],
    readout: (p) => ["Red lamp", "Green lamp", "Blue lamp"].map((name, i) => [name, f(lampRecipe(p.w)[i])]),
  },
  colormap: {
    x: ["Share x, larger toward red", 0, 0.8], y: ["Share y, larger toward green", 0, 0.9],
    sliders: [["a", "First pure light", 450, 500, 5, 480, "nm"], ["b", "Second pure light", 560, 640, 5, 610, "nm"]],
    curves: [
      ["Pure lights, green to red", "ink", (x) => pureEdge(x, PURE.slice(10))], ["Pure lights, violet to green", "ink", (x) => pureEdge(x, PURE.slice(0, 11))],
      ["Purples", "stored", (x) => joinLine(x, PURE[0].slice(1), PURE[PURE.length - 1].slice(1))],
      ["Screen, upper edges", "heat", (x) => (x < 0.3 ? joinLine(x, [0.15, 0.06], [0.3, 0.6]) : joinLine(x, [0.3, 0.6], [0.64, 0.33]))], ["Screen, lower edge", "heat", (x) => joinLine(x, [0.15, 0.06], [0.64, 0.33])],
      ["Mixtures of your two lights", "motion", (x, p) => joinLine(x, pureSpot(p.a), pureSpot(p.b))], ["White, the short dash", "ink", (x) => (abs(x - 1 / 3) < 0.008 ? 1 / 3 : Infinity)],
    ],
    readout: (p) => {
      const miss = joinLine(1 / 3, pureSpot(p.a), pureSpot(p.b)) - 1 / 3;
      return [["Your line passes white", abs(miss) < 0.01 ? "almost exactly" : `${f(abs(miss))} ${miss > 0 ? "above" : "below"} it`]];
    },
  },
  fiber: {
    x: ["Seconds after the light comes on", -0.3, 1.2], y: ["Pulses each second", 0, 85],
    sliders: [["l", "Strength of the light, in steps of ten times", 0, 4, 1, 1, ""]],
    curves: [["Weakest light", "stored", (x) => fiberRate(x, 0)], ["Your light", "motion", (x, p) => fiberRate(x, p.l)]],
    readout: (p) => [["Light, weakest = 1", f(10 ** p.l, 0)], ["Pulses a second at the start", f(fiberRate(0, p.l), 0)], ["After it settles", f(8 + 6 * p.l, 0)]],
  },
  daynight: {
    x: ["Wavelength, nanometers (blue 450, green 530, red 650)", 400, 700], y: ["Sensitivity, compared with the best wavelength", 0, 1.05],
    sliders: [["w", "Wavelength to read off", 400, 700, 10, 650, "nm"]],
    curves: [["Night, rods", "stored", nightEye], ["Day, cones together", "heat", dayEye]],
    readout: (p) => [["Rods", `${f(100 * nightEye(p.w), 1)}%`], ["Cones", `${f(100 * dayEye(p.w), 1)}%`]],
  },
  cones: {
    x: ["Wavelength, nanometers", 400, 700], y: ["Chance of catching light, compared with the best", 0, 1.05],
    sliders: [["w", "Wavelength to read off", 400, 700, 10, 580, "nm"]],
    curves: [["Blue cones", "motion", (x) => pigment(x, 420)], ["Green cones", "stored", (x) => pigment(x, 530)], ["Red cones", "heat", (x) => pigment(x, 560)]],
    readout: (p) => [["Blue cones", `${f(100 * pigment(p.w, 420), 0)}%`], ["Green cones", `${f(100 * pigment(p.w, 530), 0)}%`], ["Red cones", `${f(100 * pigment(p.w, 560), 0)}%`]],
  },
  metamer: {
    x: ["Wavelength of a single pure light, nanometers", 540, 640], y: ["Green-cone signal ÷ red-cone signal", 0, 1.1],
    sliders: [["r", "Red light, 640 nm", 0, 10, 0.5, 2, "parts"], ["g", "Green light, 540 nm", 1, 10, 0.5, 1, "parts"]],
    curves: [["One pure light", "motion", (x) => pigment(x, 530) / pigment(x, 560)], ["Your mixture", "heat", (_x, p) => mixRatio(p)]],
    readout: (p) => {
      let low = 540, high = 640;
      for (let i = 0; i < 30; i++) {
        const middle = (low + high) / 2;
        if (pigment(middle, 530) / pigment(middle, 560) > mixRatio(p)) low = middle;
        else high = middle;
      }
      return [["Your mixture looks like a pure light of", `${f(low, 0)} nm`]];
    },
  },
  beeeye: {
    x: ["Width of each tube, millionths of a meter", 5, 100], y: ["Smallest angle it can tell apart, degrees", 0, 6],
    sliders: [["r", "Radius of the eye", 1, 5, 0.5, 3, "mm"], ["l", "Wavelength of the light", 350, 650, 10, 400, "nm"]],
    curves: [["Angle between tubes", "stored", (x, p) => ((x / 1000 / p.r) * 180) / PI], ["Blur from spreading waves", "heat", (x, p) => ((p.l / 1000 / x) * 180) / PI], ["Both added", "motion", (x, p) => ((x / 1000 / p.r + p.l / 1000 / x) * 180) / PI]],
    readout: (p) => [["Best width", `${f(sqrt(p.l * p.r), 0)} millionths of a meter`], ["Both added, at best", `${f((2 * sqrt(p.l / 1e6 / p.r) * 180) / PI, 1)}°`]],
  },
  edges: {
    x: ["Position across the eye, one cell per step", -6, 6], y: ["Light and signal", 0, 10.5],
    sliders: [["s", "Share taken off for each neighbor", 0, 0.3, 0.05, 0.1, ""], ["d", "Light on the dim side", 0, 10, 1, 5, ""]],
    curves: [["Light falling on the cell", "stored", (x, p) => (Math.floor(x) < 0 ? 10 : p.d)], ["Signal sent to the brain", "motion", (x, p) => edgeSignal(Math.floor(x), p.s, p.d)]],
    readout: (p) => [["Bright side, far from the edge", f(edgeSignal(-5, p.s, p.d), 1)], ["Bright side, at the edge", f(edgeSignal(-1, p.s, p.d), 1)], ["Dim side, at the edge", f(edgeSignal(0, p.s, p.d), 1)], ["Dim side, far from the edge", f(edgeSignal(5, p.s, p.d), 1)]],
  },
  packet: {
    x: ["Position", -10, 10], y: ["Wave", -1.1, 1.1],
    sliders: [["w", "Length of the wave train", 0.5, 6, 0.25, 2, ""]],
    curves: [["Wave", "motion", (x, p) => exp(-((x / p.w) ** 2) / 4) * cos(4 * x)]],
    readout: (p) => [["Spread in position", f(p.w)], ["Smallest spread in momentum", f(1 / (2 * p.w))], ["Product", "0.50"]],
  },
  barometer: {
    x: ["Height, km", 0, 40], y: ["Air pressure, share of sea level", 0, 1.05],
    sliders: [["t", "Temperature", 150, 400, 10, 280, "K"]],
    curves: [["Air", "motion", (x, p) => exp(-(4.8e-26 * 9.8 * x * 1000) / (1.38e-23 * p.t))]],
    readout: (p) => [["Pressure halves every", `${f((Math.LN2 * 1.38e-23 * p.t) / (4.8e-26 * 9.8) / 1000, 1)} km`]],
  },
  arrhenius: {
    x: ["Temperature, °C", 0, 100], y: ["Share able to escape, compared with 100 °C", 0, 1.05],
    sliders: [["w", "Energy needed to escape", 0.1, 1, 0.05, 0.4, "eV"]],
    curves: [["Molecules with enough energy", "heat", (x, p) => exp((-p.w / 8.617e-5) * (1 / (x + 273.15) - 1 / 373.15))]],
  },
  gaslayers: {
    x: ["Height, km", 0, 100], y: ["Number of molecules, share of ground level", 0, 1.05],
    sliders: [["h", "Height to read off", 0, 100, 5, 20, "km"], ["t", "Temperature", 150, 400, 10, 280, "K"]],
    // e^(−mgh/kT) for molecules of 28, 4 and 2 atomic mass units.
    curves: [["Nitrogen", "motion", (x, p) => exp((-28 * 1.1787 * x) / p.t)], ["Helium", "stored", (x, p) => exp((-4 * 1.1787 * x) / p.t)], ["Hydrogen", "heat", (x, p) => exp((-2 * 1.1787 * x) / p.t)]],
    readout: (p) => [["Nitrogen", `${f(100 * exp((-28 * 1.1787 * p.h) / p.t), 1)}%`], ["Helium", `${f(100 * exp((-4 * 1.1787 * p.h) / p.t), 1)}%`], ["Hydrogen", `${f(100 * exp((-2 * 1.1787 * p.h) / p.t), 1)}%`]],
  },
  paircrowd: {
    x: ["Distance between two molecules, best distance = 1", 0.8, 3], y: ["Energy in valley depths, and crowding compared with even", -1.5, 8],
    sliders: [["t", "kT, measured in depths of the valley", 0.5, 5, 0.1, 1, ""]],
    curves: [["Energy of the pair", "stored", (x) => x ** -12 - 2 * x ** -6], ["Crowding, e^(−V/kT)", "motion", (x, p) => exp((2 * x ** -6 - x ** -12) / p.t)]],
    readout: (p) => [["Crowding at the best distance", `${f(exp(1 / p.t))} × even`]],
  },
  frozen: {
    x: ["Temperature, K", 100, 3000], y: ["γ of a gas with two atoms in each molecule", 1.2, 1.5],
    sliders: [["l", "One lump of vibration", 0.03, 0.6, 0.01, 0.2, "eV"], ["t", "Temperature to read off", 100, 3000, 50, 300, "K"]],
    curves: [["Old theory, no lumps", "stored", () => 9 / 7], ["With lumps", "motion", (x, p) => 1 + 1 / (2.5 + vibrationHeat(p.l, x))]],
    readout: (p) => [["γ", f(1 + 1 / (2.5 + vibrationHeat(p.l, p.t)))], ["Size of kT", `${f(8.617e-5 * p.t, 3)} eV`], ["Vibration awake", `${f(100 * vibrationHeat(p.l, p.t), 0)}%`]],
  },
  ladder: {
    x: ["Rung of the ladder", -0.5, 10.5], y: ["Share of oscillators on this rung", 0, 1.05],
    sliders: [["r", "kT, measured in lumps", 0.2, 5, 0.1, 1, ""]],
    curves: [["Oscillators", "motion", (x, p) => (1 - exp(-1 / p.r)) * exp(-Math.round(x) / p.r)]],
    readout: (p) => [["Average energy", `${f(1 / (exp(1 / p.r) - 1))} lumps`], ["Old theory, kT", `${f(p.r)} lumps`]],
  },
  hotglow: {
    x: ["Frequency, millions of millions per second", 0, 1500], y: ["Brightness at each frequency", 0, 1.2],
    sliders: [["t", "Temperature", 3000, 6000, 100, 5000, "K"]],
    // With z = hf/kT, Planck gives T³ z³/(e^z − 1) and the old theory T³ z². Scaled so that the peak at 6000 K is 1.
    curves: [["Old theory", "heat", (x, p) => ((p.t / 6000) ** 3 * ((47.99 * x) / p.t) ** 2) / 1.4214], ["Planck, and measurement", "motion", (x, p) => (x < 1 ? 0 : ((p.t / 6000) ** 3 * ((47.99 * x) / p.t) ** 3) / (exp((47.99 * x) / p.t) - 1) / 1.4214)]],
    readout: (p) => [["Planck's curve peaks at", f(0.05879 * p.t, 0)]],
  },
  grainwalk: {
    x: ["Time, seconds", 0, 120], y: ["Typical distance, thousandths of a millimeter", 0, 24],
    sliders: [["a", "Radius of the grain, thousandths of a millimeter", 0.1, 2, 0.1, 0.5, ""], ["v", "Thickness of the liquid", 1, 10, 1, 1, "× water"]],
    curves: [["Grain", "motion", (x, p) => grainDistance(x, p)]],
    readout: (p) => [["After 1 minute", `${f(grainDistance(60, p), 1)} thousandths of a mm`], ["After 2 minutes", `${f(grainDistance(120, p), 1)} thousandths of a mm`]],
  },
  ionized: {
    x: ["Temperature, K", 2000, 20000], y: ["Share of hydrogen atoms taken apart", 0, 1.05],
    sliders: [["d", "Atoms in a cubic meter, power of ten", 14, 25, 1, 20, ""], ["t", "Temperature to read off", 2000, 20000, 200, 10000, "K"]],
    curves: [["Hydrogen", "heat", (x, p) => ionShare(x, p.d)]],
    readout: (p) => [["Taken apart", `${f(100 * ionShare(p.t, p.d), 3)}%`], ["Size of kT", `${f(8.617e-5 * p.t)} eV`], ["Cost of one electron", "13.6 eV"]],
  },
  reactionhill: {
    x: ["From X and Y apart to XY", 0, 1], y: ["Energy, eV", -1.1, 1.3],
    sliders: [["h", "Height of the hill", 0.4, 1.2, 0.05, 0.8, "eV"], ["w", "Energy given out", 0, 1, 0.05, 0.5, "eV"], ["c", "Lowered by a helper", 0, 0.3, 0.01, 0.1, "eV"]],
    curves: [["Alone", "heat", (x, p) => hillPath(x, p.h, p.w)], ["With a helper", "motion", (x, p) => hillPath(x, p.h - p.c, p.w)]],
    readout: (p) => [["Climb there, helped", `${f(p.h - p.c)} eV`], ["Climb back, helped", `${f(p.h - p.c + p.w)} eV`], ["Both ways faster, at 300 K", `${f(exp(p.c / 0.02585), 0)} times`]],
  },
  lasergain: {
    x: ["Distance through the material", 0, 10], y: ["Brightness of the beam", 0, 8],
    sliders: [["s", "Atoms in the upper level", 0, 100, 5, 10, "%"]],
    curves: [["Beam", "motion", (x, p) => exp(0.2 * x * ((2 * p.s) / 100 - 1))]],
    readout: (p) => [["Beam at the far end", `${f(exp(2 * ((2 * p.s) / 100 - 1)))} × what went in`]],
  },
  diffuse: {
    x: ["Position", -10, 10], y: ["Amount", 0, 1.05],
    sliders: [["t", "Time", 0.2, 20, 0.2, 0.5, ""]],
    curves: [["Ink in still water", "motion", (x, p) => exp((-x * x) / (4 * p.t * 0.5)) / sqrt(p.t / 0.2)]],
    readout: (p) => [["Typical spread", f(sqrt(2 * 0.5 * p.t))]],
  },
  freepath: {
    x: ["Distance flown, nm", 0, 500], y: ["Molecules not yet hit, %", 0, 105],
    sliders: [["p", "Pressure", 0.2, 2, 0.1, 1, "atm"], ["d", "Width of a molecule", 0.2, 0.6, 0.01, 0.37, "nm"]],
    // Number per volume at 300 K, and the √2 because the targets move too.
    curves: [["Still free", "motion", (x, p) => 100 * exp(-x * sqrt(2) * PI * p.d ** 2 * 0.02446 * p.p)]],
    readout: (p) => [["Mean free path", `${f(1 / (sqrt(2) * PI * p.d ** 2 * 0.02446 * p.p), 0)} nm`], ["Mean free path ÷ width", f(1 / (sqrt(2) * PI * p.d ** 3 * 0.02446 * p.p), 0)]],
  },
  driftsaw: {
    x: ["Time, ns", 0, 3], y: ["Speed gained from the field, m/s", 0, 60],
    sliders: [["e", "Electric field", 5, 15, 1, 10, "kV/m"], ["t", "Average time between hits", 0.1, 0.3, 0.01, 0.15, "ns"]],
    curves: [["Since the last hit", "motion", (x, p) => ionKick(p.e) * p.t * sinceHit(x / p.t)], ["Average, the drift speed", "heat", (_x, p) => ionKick(p.e) * p.t]],
    readout: (p) => [["Drift speed", `${f(ionKick(p.e) * p.t, 1)} m/s`], ["Random speed, for comparison", "about 500 m/s"]],
  },
  thermos: {
    x: ["Air pressure, power of ten in pascals", -3, 5], y: ["Heat carried, still air = 1", 0, 1.1],
    sliders: [["g", "Width of the gap", 1, 20, 1, 5, "mm"], ["p", "Power of ten to read off", -3, 5, 0.5, 5, ""]],
    curves: [["Heat through the gap", "heat", (x, p) => 1 / (1 + (3.2 * 6.8) / (10 ** x * p.g))]],
    readout: (p) => {
      const path = 6.8 / 10 ** p.p;
      return [["Mean free path", path < 0.001 ? `${f(path * 1e6, 0)} nm` : path < 1000 ? `${f(path, path < 1 ? 3 : 1)} mm` : `${f(path / 1000, 1)} m`], ["Heat, compared with still air", `${f(100 / (1 + (3.2 * path) / p.g), 2)}%`]];
    },
  },
  carnotcycle: {
    x: ["Volume, liters", 0, 90], y: ["Pressure, bar", 0, 5.4],
    sliders: [["c", "Cold side", 300, 500, 10, 400, "K"], ["r", "How far the first stroke swells it", 1.5, 3, 0.1, 2, "×"]],
    curves: [["Swelling: heat comes in at 600 K, then none", "heat", carnotTop], ["Squeezing: heat goes out on the cold side, then none", "stored", carnotBottom]],
    readout: (p) => {
      const q = 8.314 * Math.log(p.r);
      return [["Heat in", `${f(q * 600, 0)} J`], ["Heat out", `${f(q * p.c, 0)} J`], ["Work, the area inside", `${f(q * (600 - p.c), 0)} J`], ["Share that became work", `${f(100 * (1 - p.c / 600), 0)}%`]];
    },
  },
  blockentropy: {
    x: ["Heat moved from hot to cold, kJ", 0, 400], y: ["Change in total entropy, J/K", -60, 100],
    sliders: [["h", "Hot block at the start", 310, 370, 5, 360, "K"], ["c", "Cold block at the start", 275, 300, 5, 280, "K"]],
    curves: [["Both blocks together", "heat", (x, p) => blockEntropy(-x, p.h) + blockEntropy(x, p.c)]],
    readout: (p) => [["Top of the hill at", `${f((3.85 * (p.h - p.c)) / 2, 0)} kJ`], ["Both blocks are then at", `${f((p.h + p.c) / 2, 1)} K`], ["Entropy made", `${f(blockEntropy((3.85 * (p.c - p.h)) / 2, p.h) + blockEntropy((3.85 * (p.h - p.c)) / 2, p.c), 1)} J/K`]],
  },
  boilstrip: {
    x: ["Volume of 1 kg of water and steam, m³", 0, 4], y: ["Pressure, kPa", 0, 220],
    sliders: [["t", "Lower temperature", 80, 110, 1, 100, "°C"], ["d", "Step between the two", 1, 10, 1, 5, "°C"]],
    curves: [["Warmer", "heat", (x, p) => steamLine(x, p.t + p.d)], ["Cooler", "stored", (x, p) => steamLine(x, p.t)]],
    readout: (p) => {
      const low = steamPressure(p.t), high = steamPressure(p.t + p.d);
      const width = (0.4615 * (p.t + 273.15)) / low / 2 + (0.4615 * (p.t + p.d + 273.15)) / high / 2;
      return [["Pressures", `${f(low, 0)} and ${f(high, 0)} kPa`], ["Area, height × average width", `${f((high - low) * width, 1)} kJ`], ["Latent heat × ΔT/T", `${f((2260 * p.d) / (p.t + p.d + 273.15), 1)} kJ`]];
    },
  },
  vaporcurve: {
    x: ["Temperature, °C", 40, 130], y: ["Pressure, bar", 0, 2.8],
    sliders: [["p", "Pressure on the water", 0.3, 2.5, 0.05, 1, "bar"]],
    // Clausius-Clapeyron with a fixed 40.7 kJ per mole. Heights are for the standard atmosphere.
    curves: [["Pressure of the vapor", "motion", (x) => 1.013 * exp(4895 * (1 / 373.15 - 1 / (x + 273.15)))], ["Pressure on the water", "stored", (_x, p) => p.p]],
    readout: (p) => [["Boils at", `${f(1 / (1 / 373.15 - Math.log(p.p / 1.013) / 4895) - 273.15, 0)} °C`], ["Where", p.p < 0.98 ? `${f(44.33 * (1 - (p.p / 1.013) ** 0.1903), 1)} km up` : p.p < 1.08 ? "Near sea level" : "In a pressure cooker"]],
  },
  fourthpower: {
    x: ["Temperature of the surface, K", 0, 7000], y: ["Light from each square meter, megawatts", 0, 140],
    sliders: [["t", "Temperature to read off", 500, 7000, 100, 2900, "K"]],
    curves: [["Perfectly black surface", "heat", (x) => 5.67e-14 * x ** 4]],
    readout: (p) => [["Light from each square meter", `${f(5.67e-11 * p.t ** 4, 0)} kW`], ["Compared with the Sun", `${f((100 * p.t ** 4) / 5772 ** 4, p.t < 2000 ? 3 : 1)}%`]],
  },
  carnot: {
    x: ["Hot side temperature, K", 300, 1500], y: ["Best possible efficiency", 0, 1],
    sliders: [["c", "Cold side", 200, 300, 10, 300, "K"], ["h", "Hot side to read off", 300, 1500, 50, 600, "K"]],
    curves: [["Limit", "motion", (x, p) => 1 - p.c / x]],
    readout: (p) => [["At most", `${f(100 * (1 - p.c / p.h), 0)}% becomes work`]],
  },
  travel: {
    x: ["Distance, m", 0, 10], y: ["Pressure change", -1.2, 1.2],
    sliders: [["h", "Frequency", 50, 500, 10, 170, "Hz"], ["t", "Time", 0, 30, 0.5, 0, "ms"]],
    curves: [["Sound", "motion", (x, p) => sin(2 * PI * p.h * (x / 340 - p.t / 1000))]],
    readout: (p) => [["Wavelength", `${f(340 / p.h)} m`]],
  },
  beats: {
    x: ["Time, s", 0, 2], y: ["Sound", -2.2, 2.2],
    sliders: [["a", "First note", 10, 30, 1, 20, "Hz"], ["b", "Second note", 10, 30, 1, 22, "Hz"]],
    curves: [["Both together", "motion", (x, p) => cos(2 * PI * p.a * x) + cos(2 * PI * p.b * x)]],
    readout: (p) => [["Beats", `${abs(p.a - p.b)} a second`]],
  },
  hopping: {
    x: ["Time in the film, in hops per atom", 0, 10], y: ["Share of the atoms in the left half", 0, 1.05],
    sliders: [["n", "Number of atoms", 4, 400, 4, 4, ""], ["b", "Film: 0 forward, 1 backward", 0, 1, 1, 0, ""]],
    curves: [["Left half", "motion", (x, p) => hopRun(p.n)[Math.floor((p.b ? 10 - x : x) * p.n + 1e-9)] / p.n], ["Half of them", "stored", () => 0.5]],
    readout: (p) => [["Times all of them came back", String(hopRun(p.n).slice(1).filter((left) => left === p.n).length)], ["Chance to find all on the left", p.n < 20 ? `1 in ${2 ** p.n}` : `1 in a number with ${Math.floor(p.n * Math.log10(2)) + 1} digits`]],
  },
  ratchet: {
    x: ["Load: work to lift the weight one step, as a share of the energy to lift the catch", -1, 1], y: ["Net steps forward, for each slip backward by accident", -1.2, 5],
    sliders: [["h", "Temperature of the vanes", 200, 400, 20, 300, "K"], ["c", "Temperature of the catch", 200, 400, 20, 300, "K"]],
    // Lifting the catch costs 0.05 eV, which is k × 580 K.
    curves: [["Ratchet", "motion", (x, p) => exp(580 / p.c - (580 * (1 + x)) / p.h) - 1]],
    readout: (p) => [["With no load", f(exp(580 / p.c - 580 / p.h) - 1)], ["Load that stops it", f(p.h / p.c - 1)]],
  },
  passing: {
    x: ["Position, m", -3, 3], y: ["Extra pressure", -2.2, 2.2],
    sliders: [["t", "Time", 0, 12, 0.2, 0, "ms"], ["s", "Size of the second squeeze", -1, 1, 0.1, 1, ""]],
    curves: [["What the air does", "motion", (x, p) => exp(-(((x + 2 - 0.34 * p.t) / 0.35) ** 2)) + p.s * exp(-(((x - 2 + 0.34 * p.t) / 0.35) ** 2))]],
  },
  airparts: {
    x: ["Position, m", 0, 4], y: ["Compared with its largest value", -1.2, 1.2],
    sliders: [["t", "Time", 0, 12, 0.25, 0, "ms"], ["h", "Frequency", 100, 400, 10, 170, "Hz"]],
    curves: [["How far the air is moved to the right", "stored", (x, p) => cos(2 * PI * p.h * (x / 340 - p.t / 1000))], ["Extra pressure", "motion", (x, p) => sin(2 * PI * p.h * (x / 340 - p.t / 1000))]],
  },
  soundspeed: {
    x: ["Temperature, °C", -50, 100], y: ["Speed of sound, m/s", 0, 1200],
    sliders: [["m", "Mass of a molecule, in units of a hydrogen atom", 4, 44, 1, 29, ""], ["g", "Stiffening from the warming, γ", 1.1, 1.67, 0.01, 1.4, ""]],
    curves: [["Real sound", "motion", (x, p) => sqrt((p.g * 8.314 * (x + 273.15)) / (p.m / 1000))], ["Newton, no warming", "stored", (x, p) => sqrt((8.314 * (x + 273.15)) / (p.m / 1000))]],
    readout: (p) => [["At 20 °C", `${f(sqrt((p.g * 8.314 * 293.15) / (p.m / 1000)), 0)} m/s`], ["Newton at 20 °C", `${f(sqrt((8.314 * 293.15) / (p.m / 1000)), 0)} m/s`]],
  },
  beatloud: {
    x: ["Time, s", 0, 2], y: ["Sound", -2.2, 2.2],
    sliders: [["b", "Size of the second note, the first is 1", 0, 1, 0.05, 0.5, ""], ["d", "Difference in frequency", 0, 5, 0.25, 2, "Hz"]],
    curves: [["Both together", "motion", (x, p) => cos(2 * PI * 20 * x) + p.b * cos(2 * PI * (20 + p.d) * x)], ["Length of the summed arrow", "heat", (x, p) => sqrt(Math.max(0, 1 + p.b ** 2 + 2 * p.b * cos(2 * PI * p.d * x)))]],
    readout: (p) => [["Energy when in step", f((1 + p.b) ** 2)], ["Energy when opposite", f((1 - p.b) ** 2)]],
  },
  radio: {
    x: ["Time, s", 0, 2], y: ["Radio wave", -2.2, 2.2],
    sliders: [["m", "How strongly the sound changes it", 0, 1, 0.05, 0.6, ""], ["s", "Frequency of the sound", 1, 4, 0.5, 1, "Hz"]],
    curves: [["What the station sends", "motion", (x, p) => (1 + p.m * cos(2 * PI * p.s * x)) * cos(2 * PI * 20 * x)], ["The sound it carries", "heat", (x, p) => 1 + p.m * cos(2 * PI * p.s * x)]],
    readout: (p) => [["Size at 20 Hz", "1.00"], [`Size at ${f(20 - p.s, 1)} Hz`, f(p.m / 2)], [`Size at ${f(20 + p.s, 1)} Hz`, f(p.m / 2)]],
  },
  wavegroup: {
    x: ["Position, m", -8, 28], y: ["Wave", -1.15, 1.15],
    sliders: [["t", "Time", 0, 10, 0.1, 0, "s"], ["r", "Speed of the ripples", 0, 2, 0.1, 2, "m/s"], ["g", "Speed of the lump", 0, 2, 0.1, 1, "m/s"]],
    curves: [["Ripples", "motion", (x, p) => exp(-(((x - p.g * p.t) / 4) ** 2)) * cos(3 * (x - p.r * p.t))], ["Outline of the lump", "heat", (x, p) => exp(-(((x - p.g * p.t) / 4) ** 2))]],
  },
  ripplespeed: {
    x: ["Wave number k (momentum)", 0, 3], y: ["Frequency ω (energy)", 0, 4],
    sliders: [["m", "Mass of the particle", 0, 2, 0.1, 1, ""], ["k", "Momentum to read off", 0.2, 3, 0.1, 1, ""]],
    // Units in which the speed of light and ħ are 1, so ω² = k² + m².
    curves: [["Rule for this particle", "motion", (x, p) => Math.hypot(x, p.m)], ["Line from zero: ripple speed", "stored", (x, p) => (x * Math.hypot(p.k, p.m)) / p.k], ["Steepness here: lump speed", "heat", (x, p) => Math.hypot(p.k, p.m) + (p.k / Math.hypot(p.k, p.m)) * (x - p.k)]],
    readout: (p) => [["Ripples", `${f(Math.hypot(p.k, p.m) / p.k)} × light speed`], ["Lump", `${f(p.k / Math.hypot(p.k, p.m))} × light speed`]],
  },
  fourier: {
    x: ["Time", 0, 2], y: ["Value", -1.4, 1.4],
    sliders: [["n", "Pure tones added", 1, 25, 1, 1, ""]],
    curves: [["Goal", "stored", (x) => (x % 1 < 0.5 ? 1 : -1)], ["Sum", "motion", (x, p) => {
      let total = 0;
      for (let k = 0; k < p.n; k++) total += sin(2 * PI * (2 * k + 1) * x) / (2 * k + 1);
      return (4 / PI) * total;
    }]],
  },
  mach: {
    x: ["Speed ÷ speed of sound", 1, 5], y: ["Half-angle of the cone, degrees", 0, 95],
    sliders: [["v", "Speed to read off", 1, 5, 0.1, 2, "× sound"]],
    curves: [["Shock cone", "motion", (x) => (Math.asin(1 / x) * 180) / PI]],
    readout: (p) => [["Cone angle", `${f((Math.asin(1 / p.v) * 180) / PI, 0)}°`]],
  },
  shockfront: {
    x: ["Speed of the piston, m/s", 0, 1500], y: ["Speed, m/s", 0, 2000],
    sliders: [["u", "Piston speed to read off", 0, 1500, 10, 270, "m/s"]],
    // V² = c² + 1.2 u V, for air with γ = 1.4 and c = 340 m/s.
    curves: [["Shock front", "motion", (x) => 0.6 * x + Math.hypot(0.6 * x, 340)], ["Air behind it, and the piston", "heat", (x) => x], ["Sound in the still air", "stored", () => 340]],
    readout: (p) => [["Front", `${f(0.6 * p.u + Math.hypot(0.6 * p.u, 340), 0)} m/s`], ["Air behind it", `${f((0.6 * p.u + Math.hypot(0.6 * p.u, 340)) / (Math.hypot(0.6 * p.u, 340) - 0.4 * p.u))} times as dense`]],
  },
  bounce: {
    x: ["Position (the wall is at 0)", -8, 8], y: ["Sideways shift", -1.3, 1.3],
    sliders: [["t", "Time", 0, 10, 0.25, 0, ""]],
    // A hump F that is steep in front, and its upside-down, back-to-front image: y = F(x − t) − F(−x − t).
    curves: [["Real string", "motion", (x, p) => (x > 0 ? Infinity : hump(x + 5 - p.t) - hump(5 - x - p.t))], ["Imagined string behind the wall", "stored", (x, p) => (x < 0 ? Infinity : hump(x + 5 - p.t) - hump(5 - x - p.t))]],
  },
  mixmodes: {
    x: ["Position along the string", 0, 1], y: ["Sideways shift", -2.6, 2.6],
    sliders: [["b", "Second mode", 0, 1, 0.1, 0.5, ""], ["c", "Third mode", 0, 1, 0.1, 0.3, ""], ["t", "Time, in cycles of the lowest mode", 0, 1, 0.02, 0, ""]],
    curves: [["All together", "motion", (x, p) => sin(PI * x) * cos(2 * PI * p.t) + p.b * sin(2 * PI * x) * cos(4 * PI * p.t) + p.c * sin(3 * PI * x) * cos(6 * PI * p.t)], ["First mode alone", "stored", (x, p) => sin(PI * x) * cos(2 * PI * p.t)]],
  },
  drummodes: {
    x: ["Long side ÷ short side", 1, 3], y: ["Frequency ÷ lowest frequency", 1, 2.5],
    sliders: [["r", "Shape to read off", 1, 3, 0.05, 1.35, ""]],
    curves: [["2 by 1", "motion", (x) => drumMode(2, 1, x)], ["3 by 1", "heat", (x) => drumMode(3, 1, x)], ["1 by 2", "stored", (x) => drumMode(1, 2, x)], ["2 by 2", "ink", (x) => drumMode(2, 2, x)]],
    readout: (p) => [["2 by 1", `${f(drumMode(2, 1, p.r))}×`], ["3 by 1", `${f(drumMode(3, 1, p.r))}×`], ["1 by 2", `${f(drumMode(1, 2, p.r))}×`]],
  },
  coupled: {
    x: ["Time, in swings of one pendulum alone", 0, 30], y: ["Distance from rest", -1.2, 1.2],
    sliders: [["s", "Start of the second pendulum", -1, 1, 0.25, 0, ""], ["k", "Strength of the link", 0.02, 0.2, 0.01, 0.06, ""]],
    // Modes: together at 1, opposite at √(1 + 2k), where k is the link's pull ÷ gravity's pull.
    curves: [["First pendulum", "motion", (x, p) => ((1 + p.s) / 2) * cos(2 * PI * x) + ((1 - p.s) / 2) * cos(2 * PI * sqrt(1 + 2 * p.k) * x)], ["Second pendulum", "heat", (x, p) => ((1 + p.s) / 2) * cos(2 * PI * x) - ((1 - p.s) / 2) * cos(2 * PI * sqrt(1 + 2 * p.k) * x)]],
    readout: (p) => [["Rhythm together", "1.00×"], ["Rhythm opposite", `${f(sqrt(1 + 2 * p.k))}×`], ["There and back again", `${f(1 / (sqrt(1 + 2 * p.k) - 1), 0)} swings`]],
  },
  timbre: {
    x: ["Time, in periods", 0, 2], y: ["Pressure change", -2.8, 2.8],
    sliders: [["a", "Second harmonic", 0, 1, 0.1, 0.6, ""], ["b", "Third harmonic", 0, 1, 0.1, 0.5, ""], ["s", "Shift of the higher ones", 0, 180, 5, 0, "°"]],
    curves: [["Shifted", "motion", (x, p) => sin(2 * PI * x) + p.a * sin(4 * PI * x + (p.s * PI) / 180) + p.b * sin(6 * PI * x + (p.s * PI) / 180)], ["Not shifted", "stored", (x, p) => sin(2 * PI * x) + p.a * sin(4 * PI * x) + p.b * sin(6 * PI * x)]],
    readout: (p) => [["Average of the square", f((1 + p.a ** 2 + p.b ** 2) / 2)]],
  },
  fourierpick: {
    x: ["Time, in periods", 0, 1], y: ["Value", -1.3, 1.3],
    sliders: [["n", "Cycles of the test tone, n", 1, 9, 1, 1, ""]],
    curves: [["Square wave", "stored", (x) => (x < 0.5 ? 1 : -1)], ["Square wave × test tone", "motion", (x, p) => (x < 0.5 ? 1 : -1) * sin(2 * PI * p.n * x)]],
    readout: (p) => [["Amount of this tone, 2 × average", p.n % 2 ? f(4 / (PI * p.n)) : "0"]],
  },
  pluckplace: {
    x: ["Position along the string", 0, 1], y: ["Sideways shift", -1.2, 1.2],
    sliders: [["d", "Where you pluck", 0.1, 0.5, 0.05, 0.25, "of the length"], ["n", "Modes added", 1, 20, 1, 20, ""], ["t", "Time, in cycles of the lowest mode", 0, 1, 0.02, 0, ""]],
    curves: [["Shape you pulled", "stored", (x, p) => (x < p.d ? x / p.d : (1 - x) / (1 - p.d))], ["Sum of the modes now", "motion", (x, p) => {
      let total = 0;
      for (let k = 1; k <= p.n; k++) total += (sin(k * PI * p.d) / (k * k)) * sin(k * PI * x) * cos(2 * PI * k * p.t);
      return (2 * total) / (PI * PI * p.d * (1 - p.d));
    }]],
    readout: (p) => [2, 3, 4].map((k) => [`Mode ${k} ÷ mode 1`, `${f((100 * abs(sin(k * PI * p.d))) / (k * k * sin(PI * p.d)), 0)}%`]),
  },
  bent: {
    x: ["Time", 0, 1], y: ["Input and output", -2.2, 4.2],
    sliders: [["e", "How bent the answer is, e", 0, 0.5, 0.05, 0.3, ""], ["b", "Strength of the second tone", 0, 1, 0.1, 0, ""]],
    curves: [["Input x", "stored", (x, p) => cos(10 * PI * x) + p.b * cos(12 * PI * x)], ["Output x + e x²", "motion", (x, p) => cos(10 * PI * x) + p.b * cos(12 * PI * x) + p.e * (cos(10 * PI * x) + p.b * cos(12 * PI * x)) ** 2]],
    readout: (p) => [["New steady part", f((p.e * (1 + p.b ** 2)) / 2)], ["New tone at 10 cycles", f(p.e / 2)], ["New tones at 1 and 11 cycles", f(p.e * p.b)]],
  },
  steepen: {
    x: ["Position, in wavelengths", 0, 2], y: ["Pressure change", -1.2, 1.2],
    sliders: [["t", "Time", 0, 4, 0.1, 0, ""]],
    curves: [["Wave now", "motion", (x, p) => steepWave(x, p.t)], ["Wave at the start", "stored", (x) => sin(2 * PI * x)]],
    readout: (p) => [["Sudden jump, as a share of the first height", p.t > 1 ? `${f(100 * steepWave(0.5, p.t), 0)}%` : "none yet"]],
  },
  ripples: {
    x: ["Wavelength, cm", 0.3, 10], y: ["Speed, cm/s", 0, 60],
    sliders: [["l", "Wavelength to read off", 0.4, 10, 0.1, 1.7, "cm"], ["d", "Depth of the water", 0.5, 10, 0.5, 10, "cm"]],
    curves: [["Crests", "motion", (x, p) => waterRate((2 * PI) / x, p.d) / ((2 * PI) / x)], ["Lump, which carries the energy", "heat", (x, p) => lumpSpeed((2 * PI) / x, p.d)]],
    readout: (p) => [["Crests", `${f(waterRate((2 * PI) / p.l, p.d) / ((2 * PI) / p.l), 1)} cm/s`], ["Lump", `${f(lumpSpeed((2 * PI) / p.l, p.d), 1)} cm/s`]],
  },
  waterdepth: {
    x: ["Depth of the water, m", 0, 100], y: ["Speed of the crests, m/s", 0, 25],
    sliders: [["l", "Wavelength", 20, 400, 10, 100, "m"]],
    curves: [["Wave", "motion", (x, p) => sqrt(((9.8 * p.l) / (2 * PI)) * Math.tanh((2 * PI * x) / p.l))], ["Shallow water rule, √(g h)", "stored", (x) => sqrt(9.8 * x)]],
    readout: (p) => [["Speed in very deep water", `${f(sqrt((9.8 * p.l) / (2 * PI)), 1)} m/s`], ["Deep means more than", `${f(p.l / 2, 0)} m`]],
  },
  carbondate: {
    x: ["Age, years", 0, 40000], y: ["Carbon-14 left, %", 0, 105],
    sliders: [["t", "Age to read off", 0, 40000, 100, 5700, "years"]],
    curves: [["Carbon-14", "motion", (x) => 100 * 0.5 ** (x / 5700)]],
    readout: (p) => [["Still left", `${f(100 * 0.5 ** (p.t / 5700), 1)}%`], ["Half-lives passed", f(p.t / 5700)]],
  },
  tosses: {
    x: ["Number of successes", -0.5, 60.5], y: ["Chance", 0, 0.45],
    sliders: [["n", "Number of tries", 5, 60, 1, 10, ""], ["p", "Chance of each success", 0.2, 0.8, 0.05, 0.5, ""]],
    curves: [["Exact chance", "motion", (x, p) => binomial(Math.round(x), p.n, p.p)]],
    readout: (p) => [["Middle of the hill, n × p", f(p.n * p.p, 1)], ["Typical miss", f(sqrt(p.n * p.p * (1 - p.p)), 1)]],
  },
  tossshare: {
    x: ["Share of heads, %", 30, 70], y: ["How likely, compared with one half", 0, 1.05],
    sliders: [["n", "Number of flips", 100, 10000, 100, 100, ""]],
    curves: [["Fair coin", "motion", (x, p) => exp(-2 * p.n * (x / 100 - 0.5) ** 2)]],
    readout: (p) => [["Typical miss, in heads", f(sqrt(p.n) / 2, 1)], ["Typical miss, as a share", `${f(50 / sqrt(p.n))}%`]],
  },
  bell: {
    x: ["Distance from the start, m", -20, 20], y: ["Probability density, per meter", 0, 0.22],
    sliders: [["n", "Number of steps", 4, 100, 1, 9, ""]],
    curves: [["Walkers", "motion", (x, p) => exp((-x * x) / (2 * p.n)) / sqrt(2 * PI * p.n)]],
    readout: (p) => [["Width σ", `${f(sqrt(p.n), 1)} m`], ["Height in the middle", f(1 / sqrt(2 * PI * p.n), 3)], ["Share within one σ", "68%"]],
  },
  gasspeeds: {
    x: ["Speed, m/s", 0, 2000], y: ["Share of molecules in each 100 m/s, %", 0, 36],
    sliders: [["t", "Temperature", 100, 1000, 50, 300, "K"]],
    // Maxwell's curve for nitrogen, 28 g per mole. The most likely speed is √(2RT/M).
    curves: [["Nitrogen", "motion", (x, p) => (1e4 * 4 * x * x * exp((-x * x) / (593.86 * p.t))) / (sqrt(PI) * (593.86 * p.t) ** 1.5)]],
    readout: (p) => [["Most likely speed", `${f(sqrt(593.86 * p.t), 0)} m/s`], ["Average speed", `${f(1.12838 * sqrt(593.86 * p.t), 0)} m/s`]],
  },
  hill: {
    x: ["Distance along the ground, km", 0, 10], y: ["Height and steepness", -1.6, 1.6],
    sliders: [["h", "Height of the hill", 0.2, 1.4, 0.1, 1, ""], ["w", "Width", 0.8, 2.5, 0.1, 1.5, ""]],
    curves: [["Height", "stored", (x, p) => p.h * exp(-(((x - 5) / p.w) ** 2))], ["Steepness", "heat", (x, p) => (-2 * (x - 5) * p.h * exp(-(((x - 5) / p.w) ** 2))) / p.w ** 2]],
  },
  speedpick: {
    x: ["Speed of the proton, km/s", 0, 500], y: ["Force on the proton, 10⁻¹⁵ N, up is plus", -12, 8],
    // Electric push up, magnetic push down. kV/m and km/s times tesla are the same unit.
    sliders: [["e", "Electric field", 10, 40, 1, 20, "thousand N/C"], ["b", "Magnetic field", 0.05, 0.3, 0.01, 0.1, "T"]],
    curves: [["Electric push", "heat", (_, p) => 0.1602 * p.e], ["Magnetic push", "motion", (x, p) => -0.1602 * x * p.b], ["Both together", "ink", (x, p) => 0.1602 * (p.e - x * p.b)]],
    readout: (p) => [["Goes straight through at", `${f(p.e / p.b, 0)} km/s`]],
  },
  hoopflow: {
    x: ["Tilt of the hoop, degrees", 0, 180], y: ["Air through the hoop, cubic meters per second", -20, 20],
    sliders: [["v", "Wind", 1, 10, 0.5, 6, "m/s"], ["a", "Area of the hoop", 0.5, 2, 0.1, 2, "m²"], ["t", "Tilt to read off", 0, 180, 5, 60, "°"]],
    curves: [["Flow", "motion", (x, p) => p.v * p.a * cos((x * PI) / 180)]],
    readout: (p) => [["Flow at that tilt", `${f(p.v * p.a * cos((p.t * PI) / 180), 1)} m³/s`], ["Share of the full flow", f(cos((p.t * PI) / 180))]],
  },
  slopeway: {
    x: ["Direction you walk, degrees from east toward north", 0, 360], y: ["Climb in 100 m, meters", -15, 15],
    sliders: [["a", "Rise for 100 m east", -10, 10, 1, 3, "m"], ["b", "Rise for 100 m north", -10, 10, 1, 4, "m"]],
    curves: [["Climb", "stored", (x, p) => p.a * cos((x * PI) / 180) + p.b * sin((x * PI) / 180)]],
    readout: (p) => [["Steepest climb", `${f(Math.hypot(p.a, p.b), 1)} m in 100 m`], ["In the direction", p.a || p.b ? `${f(((Math.atan2(p.b, p.a) * 180) / PI + 360) % 360, 0)}°` : "none, it is level"]],
  },
  wallheat: {
    x: ["Distance from the room, cm", 0, 45], y: ["Temperature, °C", -22, 22],
    // 20 cm of brick (0.6 W per meter and degree), then d cm of foam (0.035).
    sliders: [["d", "Thickness of the foam", 1, 20, 1, 10, "cm"], ["o", "Temperature outside", -20, 15, 1, 0, "°C"]],
    curves: [["Temperature", "heat", (x, p) => (x < 20 ? 20 - (wallFlow(p) * x) / 60 : x < 20 + p.d ? 20 - wallFlow(p) * (1 / 3 + (x - 20) / 3.5) : p.o)]],
    readout: (p) => [["Heat through each square meter", `${f(wallFlow(p), 1)} W`], ["Slope in the brick", `${f(wallFlow(p) / 60)} °C per cm`], ["Slope in the foam", `${f(wallFlow(p) / 3.5)} °C per cm`]],
  },
  heatspot: {
    x: ["Position on the rod, cm", -15, 15], y: ["Extra temperature, share of the first peak", 0, 1.05],
    // A bell-shaped spot 1 cm wide (standard deviation) at the start.
    sliders: [["t", "Time", 0, 60, 1, 0, "s"], ["d", "D of the material", 0.1, 1.2, 0.02, 1.2, "cm²/s"]],
    curves: [["Now", "heat", (x, p) => exp((-x * x) / (2 * (1 + 2 * p.d * p.t))) / sqrt(1 + 2 * p.d * p.t)], ["At the start", "stored", (x) => exp((-x * x) / 2)]],
    readout: (p) => [["Left at the top", `${f(100 / sqrt(1 + 2 * p.d * p.t), 0)}%`], ["Typical spread", `${f(sqrt(1 + 2 * p.d * p.t), 1)} cm`]],
  },
  whirl: {
    x: ["Distance from the middle of the whirl, cm", 0, 10], y: ["Share of the largest value", 0, 1.1],
    sliders: [["a", "Radius of the core", 0.5, 5, 0.5, 2, "cm"], ["r", "Radius of your loop", 0.5, 10, 0.5, 4, "cm"]],
    curves: [["Speed of the water", "motion", (x, p) => (x < p.a ? x / p.a : p.a / x)], ["Circulation around a loop", "heat", (x, p) => (x < p.a ? (x / p.a) ** 2 : 1)]],
    readout: (p) => [["Speed on your loop", f(p.r < p.a ? p.r / p.a : p.a / p.r)], ["Circulation around it", f(p.r < p.a ? (p.r / p.a) ** 2 : 1)]],
  },
  sphere: {
    x: ["Distance from the center", 0, 5], y: ["Electric field", 0, 1.05],
    sliders: [["a", "Radius of the ball", 0.5, 3, 0.25, 1.5, ""]],
    curves: [["Charge spread through the ball", "motion", (x, p) => (x < p.a ? x / p.a : (p.a / x) ** 2)], ["Charge only on the surface", "heat", (x, p) => (x < p.a ? 0 : (p.a / x) ** 2)]],
  },
  shapes: {
    x: ["Distance", 1, 10], y: ["Electric field, compared with distance 1", 0, 1.05],
    sliders: [["d", "Distance to read off", 1, 10, 0.5, 2, ""]],
    curves: [["Point", "motion", (x) => 1 / x ** 2], ["Long wire", "stored", (x) => 1 / x], ["Large flat sheet", "heat", () => 1]],
    readout: (p) => [["Point", f(1 / p.d ** 2, 3)], ["Wire", f(1 / p.d, 3)], ["Sheet", "1.000"]],
  },
  dipole: {
    x: ["Distance, in units of the gap between the charges", 3, 12], y: ["Field, compared with a single charge at 2", 0, 1.05],
    sliders: [["d", "Distance to read off", 3, 12, 0.5, 4, ""]],
    curves: [["Single charge", "motion", (x) => (2 / x) ** 2], ["Opposite pair", "heat", (x) => 4 * (1 / (x - 0.5) ** 2 - 1 / (x + 0.5) ** 2)]],
    readout: (p) => [["Single", f((2 / p.d) ** 2, 3)], ["Pair", f(4 * (1 / (p.d - 0.5) ** 2 - 1 / (p.d + 0.5) ** 2), 3)]],
  },
  voltsum: {
    x: ["Distance along the line, cm", -6, 6], y: ["Voltage, thousands of volts", -7, 7],
    // Two small balls of radius 0.5 cm, 2 cm to each side of the middle. 1 nC at 1 cm makes 0.9 kV.
    sliders: [["a", "Left charge", -3, 3, 0.5, 2, "nC"], ["b", "Right charge", -3, 3, 0.5, 2, "nC"]],
    curves: [["From the left charge", "heat", (x, p) => (0.9 * p.a) / Math.max(abs(x + 2), 0.5)], ["From the right charge", "motion", (x, p) => (0.9 * p.b) / Math.max(abs(x - 2), 0.5)], ["Total", "ink", (x, p) => (0.9 * p.a) / Math.max(abs(x + 2), 0.5) + (0.9 * p.b) / Math.max(abs(x - 2), 0.5)]],
    readout: (p) => [["Voltage in the middle", `${f(0.45 * (p.a + p.b) * 1000, 0)} V`], ["Field in the middle, to the right", `${f(0.225 * (p.a - p.b) * 1000, 0)} V/cm`]],
  },
  pairmap: {
    x: ["Along the line through both charges, cm", -3.5, 3.5], y: ["Distance to the side, cm", 0, 2.2],
    // 1 nC at −1 cm and −1 nC at 1 cm. Upper half of the picture.
    sliders: [["v", "Voltage of the level curves", 200, 2000, 100, 500, "V"]],
    curves: [
      ["Field line leaving at 30°", "heat", (x) => pairLine(x, 30)], ["at 60°", "heat", (x) => pairLine(x, 60)], ["at 90°", "heat", (x) => pairLine(x, 90)],
      ["Level curve around the plus", "motion", (x, p) => pairLevel(-x, p.v)], ["Level curve around the minus", "stored", (x, p) => pairLevel(x, p.v)],
    ],
    readout: (p) => [["Voltage on the curves", `+${f(p.v, 0)} V and −${f(p.v, 0)} V`], ["They pass between the charges", `${f((Math.hypot(900, p.v) - 900) / p.v)} cm from the middle`]],
  },
  notrap: {
    x: ["Distance from the center", -0.6, 0.6], y: ["Change in voltage", -0.5, 1.5],
    // Two charges of 1 at ±1 on the first axis, and s at ±1 on each of the two axes across it.
    sliders: [["s", "Strength of the four extra charges", 0, 2, 0.1, 0, ""]],
    curves: [
      ["Toward the first pair", "motion", (x, p) => 2 / (1 - x * x) + (4 * p.s) / sqrt(1 + x * x) - 2 - 4 * p.s],
      ["Straight across", "stored", (x, p) => (2 * p.s) / (1 - x * x) + (2 + 2 * p.s) / sqrt(1 + x * x) - 2 - 4 * p.s],
      ["Between all the charges", "heat", (x, p) => (1 + 2 * p.s) * (1 / sqrt(1 + x * x - (2 * x) / sqrt(3)) + 1 / sqrt(1 + x * x + (2 * x) / sqrt(3)) - 2)],
    ],
  },
  twosheets: {
    x: ["Position across the sheets", -3, 3], y: ["Field, in units of σ/ε₀", -2.2, 2.2],
    sliders: [["a", "Charge of the left sheet", -2, 2, 0.5, 1, ""], ["b", "Charge of the right sheet", -2, 2, 0.5, 0, ""]],
    curves: [["Field, plus means to the right", "motion", (x, p) => 0.5 * (p.a * Math.sign(x + 1) + p.b * Math.sign(x - 1))]],
    readout: (p) => [["Left of both", f(-0.5 * (p.a + p.b))], ["Between", f(0.5 * (p.a - p.b))], ["Right of both", f(0.5 * (p.a + p.b))]],
  },
  powertest: {
    x: ["Distance from the center, in radii of the ball", 0, 0.95], y: ["Push on a plus charge, away from the center", -0.4, 0.4],
    // Inside a hollow ball with even charge, if each bit pushed as 1/distance to the power n.
    sliders: [["n", "The power in the force law", 1.5, 2.5, 0.05, 2.2, ""]],
    curves: [["Field inside the hollow ball", "motion", (x, p) => insideShell(x, p.n)]],
    readout: (p) => [["Push halfway out", f(insideShell(0.5, p.n), 4)]],
  },
  dipoleangle: {
    x: ["Angle from the dipole's arrow, degrees", 0, 180], y: ["Field, compared with straight beside it", -2.2, 2.2],
    sliders: [["r", "Distance", 1, 2, 0.1, 1, ""], ["t", "Angle to read off", 0, 180, 5, 0, "°"]],
    curves: [["Part pointing away from the dipole", "heat", (x, p) => (2 * cos((x * PI) / 180)) / p.r ** 3], ["Part pointing around it", "motion", (x, p) => sin((x * PI) / 180) / p.r ** 3], ["Total strength", "ink", (x, p) => sqrt(1 + 3 * cos((x * PI) / 180) ** 2) / p.r ** 3]],
    readout: (p) => [["Away", f((2 * cos((p.t * PI) / 180)) / p.r ** 3)], ["Around", f(sin((p.t * PI) / 180) / p.r ** 3)], ["Total", f(sqrt(1 + 3 * cos((p.t * PI) / 180) ** 2) / p.r ** 3)]],
  },
  platecharge: {
    x: ["Distance along the plate, cm", -15, 15], y: ["Field at the plate, thousands of volts per meter", 0, 21],
    // 1 nC held h cm above a wide metal plate.
    sliders: [["h", "Height of the charge", 3, 10, 0.5, 5, "cm"]],
    curves: [["Field at the metal", "motion", (x, p) => (180 * p.h) / (x * x + p.h * p.h) ** 1.5]],
    readout: (p) => [["Straight below the charge", `${f(180 / p.h ** 2, 1)} kV/m`], ["Pull on the charge", `${f(22.5 / p.h ** 2)} millionths of a newton`]],
  },
  sharpball: {
    x: ["Radius of the ball, mm", 1, 50], y: ["Field at its surface, millions of volts per meter", 0, 10],
    sliders: [["v", "Voltage of the ball", 5, 60, 1, 30, "kV"]],
    curves: [["Field at the surface", "motion", (x, p) => p.v / x], ["Air starts to break down", "heat", () => 3]],
    readout: (p) => [["Breaks down if the radius is under", `${f(p.v / 3, 1)} mm`]],
  },
  capacitor: {
    x: ["Voltage, V", 0, 12], y: ["Stored energy, millijoules", 0, 80],
    sliders: [["c", "Capacitance", 100, 1000, 50, 500, "µF"], ["v", "Voltage to read off", 0, 12, 0.5, 6, "V"]],
    curves: [["Energy", "stored", (x, p) => 0.5 * p.c * 1e-3 * x * x]],
    readout: (p) => [["Charge", `${f(p.c * p.v * 1e-3, 1)} mC`], ["Energy", `${f(0.5 * p.c * 1e-3 * p.v ** 2, 1)} mJ`]],
  },
  saddlefield: {
    x: ["x", 0, 6], y: ["y", 0, 3],
    sliders: [["c", "Equal voltage, c", -4, 16, 0.5, 4, ""], ["k", "Field line, k", 1, 12, 0.5, 6, ""]],
    curves: [["Equal voltage", "stored", (x, p) => (x * x < p.c ? -1 : sqrt(x * x - p.c))], ["Field line", "motion", (x, p) => p.k / (2 * x)]],
    readout: (p) => {
      const x = sqrt((p.c + Math.hypot(p.c, p.k)) / 2), y = p.k / (2 * x);
      return [["They cross at", `x = ${f(x)}, y = ${f(y)}`], ["Slope of the first", f(x / y)], ["Slope of the second", f(-y / x)], ["Slopes multiplied", f((x / y) * (-y / x))]];
    },
  },
  rodlines: {
    x: ["Place along the even field, in rod radii", -4, 0], y: ["Height above the middle of the rod", 0, 3.2],
    sliders: [["k", "Height of the line far away", 0.2, 3, 0.1, 1, "radii"]],
    curves: [["Rod", "ink", (x) => (x < -1 ? Infinity : sqrt(1 - x * x))], ["The line without a rod", "stored", (_x, p) => p.k], ["Field line", "motion", (x, p) => rodLine(x, p.k)]],
    readout: (p) => [p.k < 2 ? ["It ends on the rod at height", f(p.k / 2)] : ["It passes the top of the rod at height", f((p.k + sqrt(p.k * p.k - 4)) / 2)]],
  },
  relaxing: {
    x: ["Distance from the left plate, mm", 0, 10], y: ["Voltage, V", 0, 105],
    // Points 1 mm apart, all guessed as 0 V, each replaced in turn by the average of its two neighbors.
    sliders: [["n", "Rounds of averaging", 0, 40, 1, 2, ""]],
    curves: [["Computer's voltage", "motion", (x, p) => relaxed(p.n, x)], ["True voltage", "stored", (x) => 10 * x]],
    readout: (p) => [["Halfway between the plates", `${f(relaxed(p.n, 5), 1)} V`], ["True value there", "50 V"]],
  },
  cornerfield: {
    x: ["Distance from the corner, cm", 0, 2], y: ["Field, 1 cm from the corner = 1", 0, 4],
    // The voltage goes as r^(180/angle) between two sheets of metal that meet at the angle.
    sliders: [["a", "Open angle between the two sides", 45, 360, 15, 90, "°"]],
    curves: [["Field", "motion", (x, p) => x ** (180 / p.a - 1)]],
    readout: (p) => [["Shape", p.a < 180 ? "inside corner" : p.a === 180 ? "flat sheet" : p.a < 360 ? "outside corner" : "edge of a thin sheet"], ["Field at 0.1 cm", f(0.1 ** (180 / p.a - 1), p.a < 180 ? 3 : 2)]],
  },
  plasmaring: {
    x: ["Electrons in a cubic meter, millions of millions", 0, 4], y: ["Frequency, MHz", 0, 25],
    sliders: [["n", "Electrons", 0.1, 4, 0.1, 1, "× 10¹²"], ["s", "Radio station", 1, 24, 0.5, 6, "MHz"]],
    curves: [["Natural frequency", "motion", (x) => 8.98 * sqrt(x)], ["Radio station", "stored", (_, p) => p.s]],
    readout: (p) => [["Natural frequency", `${f(8.98 * sqrt(p.n), 1)} MHz`], ["The wave", p.s < 8.98 * sqrt(p.n) ? "is thrown back" : "goes through"]],
  },
  saltcloud: {
    x: ["Distance from the grain, nanometers", 0, 15], y: ["Voltage left, % of that at the surface", 0, 105],
    // Debye length in water at 25 °C: 9.61 nm ÷ √(salt in mmol per liter).
    sliders: [["c", "Salt", 1, 200, 1, 2, "mmol per liter"]],
    curves: [["Voltage", "stored", (x, p) => 100 * exp((-x * sqrt(p.c)) / 9.61)]],
    readout: (p) => [["Thickness of the cloud, D", `${f(9.61 / sqrt(p.c), 1)} nm`], ["Voltage left at 3 nm", `${f(100 * exp((-3 * sqrt(p.c)) / 9.61), 1)}%`]],
  },
  wirefence: {
    x: ["Place along the fence, in wire spacings", -2, 2], y: ["Field, average = 1", 0, 3.5],
    sliders: [["z", "Height above the fence, in wire spacings", 0.1, 2, 0.05, 0.1, ""]],
    // Exact upward field of a row of equal line charges.
    curves: [["Field", "motion", (x, p) => Math.sinh(2 * PI * p.z) / (Math.cosh(2 * PI * p.z) - cos(2 * PI * x))]],
    readout: (p) => [["Above a wire", f(1 / Math.tanh(PI * p.z), 3)], ["Between two wires", f(Math.tanh(PI * p.z), 3)]],
  },
  saltwell: {
    x: ["Distance between neighbors, 10⁻¹⁰ m", 1.8, 7], y: ["Energy for each pair of ions, eV", -15, 8],
    sliders: [["n", "Steepness of the push", 5, 12, 1, 9, ""]],
    curves: [
      ["Electric only", "stored", (x) => -25.16 / x],
      ["Push of touching clouds", "heat", (x, p) => (8.955 / p.n) * (2.81 / x) ** p.n],
      ["Total", "ink", (x, p) => -25.16 / x + (8.955 / p.n) * (2.81 / x) ** p.n],
    ],
    readout: (p) => [["Lowest point at", "2.81"], ["Energy to pull a pair out", `${f(8.955 * (1 - 1 / p.n))} eV`]],
  },
  skyfield: {
    x: ["Height, km", 0, 20], y: ["Field, volts per meter", 0, 160],
    // Gish's fit to balloon measurements.
    sliders: [["h", "Height to read off", 0, 20, 0.5, 1, "km"]],
    curves: [["Field", "motion", (x) => 93.8 * exp(-4.527 * x) + 44.4 * exp(-0.375 * x) + 11.8 * exp(-0.121 * x)]],
    readout: (p) => [
      ["Field there", `${f(93.8 * exp(-4.527 * p.h) + 44.4 * exp(-0.375 * p.h) + 11.8 * exp(-0.121 * p.h), 1)} V/m`],
      ["Voltage above the ground", `${f((93.8 / 4.527) * (1 - exp(-4.527 * p.h)) + (44.4 / 0.375) * (1 - exp(-0.375 * p.h)) + (11.8 / 0.121) * (1 - exp(-0.121 * p.h)), 0)} thousand V`],
    ],
  },
  cloudair: {
    x: ["Height, km", 0, 18], y: ["Temperature, °C", -80, 40],
    sliders: [["g", "Still air cools, for each km up, by", 5, 9, 0.5, 7.5, "°C"], ["b", "Height where cloud begins", 0.5, 3, 0.5, 1, "km"]],
    curves: [["Still air", "stored", (x, p) => stillAir(x, p.g)], ["Rising air", "motion", (x, p) => risenAir(x, p.b)]],
    readout: (p) => {
      if (risenAir(11, p.b) <= stillAir(11, p.g)) return [["Rising air is warmer", "nowhere, so no storm"]];
      return [["Rising air is warmer from", `${f((4 * p.b) / (p.g - 6), 1)} km`], ["up to", `${f((11 * p.g - 4 * p.b) / 6, 1)} km`]];
    },
  },
  earthclock: {
    x: ["Your local time, hours", 0, 24], y: ["Fair-weather field, volts per meter", 60, 140],
    sliders: [["z", "Your clock, compared with London", -11, 12, 1, -4, "hours"]],
    curves: [["Field", "motion", (x, p) => 100 + 18 * cos((PI * (x - p.z - 19)) / 12)]],
    readout: (p) => [["Strongest, on your clock", `${(19 + p.z + 24) % 24}:00`], ["Strongest, on London's clock", "19:00"]],
  },
  stroke: {
    x: ["Time, millionths of a second", 0, 300], y: ["Current, thousand amperes", 0, 105],
    sliders: [["i", "Peak current", 10, 100, 5, 30, "thousand A"], ["t", "Time to fade", 30, 150, 10, 80, "µs"]],
    curves: [["Current", "heat", (x, p) => p.i * strokeShape(x, p.t)]],
    readout: (p) => [["Peak", `${f(p.i, 0)} thousand A`], ["Charge that passes", `${f((p.i * (p.t - (2 * p.t) / (p.t + 2))) / strokePeak(p.t) / 1000, 1)} C`]],
  },
  align: {
    x: ["Strength of the field", 0, 10], y: ["How well the molecules line up", 0, 1.05],
    sliders: [["t", "Temperature", 0.5, 4, 0.25, 1, ""]],
    curves: [["Alignment", "motion", (x, p) => (x < 1e-6 ? 0 : 1 / Math.tanh(x / p.t) - p.t / x)]],
  },
  slabvoltage: {
    x: ["Distance from the minus plate, mm", 0, 10], y: ["Voltage, V", 0, 105],
    sliders: [["k", "Dielectric constant κ of the slab", 1, 10, 0.5, 4, ""], ["b", "Thickness of the slab", 0, 10, 1, 6, "mm"]],
    // 10 volts per mm in the air, 10 ÷ κ in a slab that sits in the middle.
    curves: [["With the slab", "motion", (x, p) => 10 * (x - (1 - 1 / p.k) * Math.min(p.b, Math.max(0, x - (10 - p.b) / 2)))], ["Empty gap", "heat", (x) => 10 * x]],
    readout: (p) => [["Voltage between the plates", `${f(100 - 10 * p.b * (1 - 1 / p.k), 1)} V`], ["Field in the slab", `${f(10 / p.k)} V per mm`], ["Capacitance, empty = 1", f(1 / (1 - (p.b / 10) * (1 - 1 / p.k)))]],
  },
  slabpull: {
    x: ["How far the slab is in, cm", 0, 20], y: ["Stored energy, millionths of a joule", 0, 95],
    // Plates 20 cm square, 2 mm apart: 177 pF, so 88.5 µJ at 1,000 V.
    sliders: [["k", "Dielectric constant κ of the slab", 1, 8, 0.5, 3, ""], ["v", "Voltage before the slab goes in", 500, 1000, 50, 1000, "V"], ["d", "Distance to read off", 0, 20, 1, 0, "cm"]],
    curves: [["Energy", "stored", (x, p) => (88.54 * (p.v / 1000) ** 2) / (1 + ((p.k - 1) * x) / 20)]],
    readout: (p) => {
      const gain = 1 + ((p.k - 1) * p.d) / 20;
      return [["Voltage now", `${f(p.v / gain, 0)} V`], ["Pull on the slab", `${f((0.4427 * (p.k - 1) * (p.v / 1000) ** 2) / gain ** 2)} mN`]];
    },
  },
  polargas: {
    x: ["1,000 ÷ temperature in kelvin", 0, 3.5], y: ["κ − 1, in thousandths", 0, 14],
    // N p²/(3 ε₀ k T) for a gas as dense as one at 0 °C and normal pressure.
    sliders: [["p", "Dipole of each molecule", 0, 2, 0.05, 1.85, "debye"], ["s", "Response from stretching", 0.2, 2, 0.1, 0.5, "thousandths"]],
    curves: [["Stretching and turning", "motion", (x, p) => p.s + 0.815 * p.p ** 2 * x], ["Stretching alone", "heat", (_x, p) => p.s]],
    readout: (p) => [["κ at 300 K", f(1 + (p.s + (0.815 * p.p ** 2) / 0.3) / 1000, 4)], ["κ at 600 K", f(1 + (p.s + (0.815 * p.p ** 2) / 0.6) / 1000, 4)]],
  },
  neighbors: {
    x: ["N α, how strongly the material responds", 0, 2.95], y: ["Dielectric constant κ", 0, 20],
    sliders: [["n", "N α to read off", 0, 2.9, 0.05, 0.45, ""]],
    curves: [["With the neighbors' help", "motion", (x) => 1 + x / (1 - x / 3)], ["Without it, 1 + N α", "heat", (x) => 1 + x]],
    readout: (p) => [["With the neighbors", f(1 + p.n / (1 - p.n / 3))], ["Without", f(1 + p.n)]],
  },
  pipeheat: {
    x: ["Distance from the center of the pipe, cm", 0, 14], y: ["Temperature, °C", 0, 90],
    // The insulation conducts 0.04 watts per meter and degree.
    sliders: [["a", "Radius of the pipe", 1, 3, 0.5, 2, "cm"], ["b", "Outer radius of the insulation", 4, 12, 0.5, 6, "cm"]],
    curves: [
      ["Around the pipe", "heat", (x, p) => (x < p.a ? 80 : x > p.b ? 20 : 80 - (60 * Math.log(x / p.a)) / Math.log(p.b / p.a))],
      ["Flat wall of the same thickness", "stored", (x, p) => (x < p.a ? 80 : x > p.b ? 20 : 80 - (60 * (x - p.a)) / (p.b - p.a))],
    ],
    readout: (p) => [["Heat lost from each meter of pipe", `${f((2 * PI * 0.04 * 60) / Math.log(p.b / p.a), 1)} W`], ["Halfway through the insulation", `${f(80 - (60 * Math.log((p.a + p.b) / (2 * p.a))) / Math.log(p.b / p.a), 0)} °C`]],
  },
  groundheat: {
    x: ["Distance along the ground, m", -10, 10], y: ["Warming, °C", 0, 13],
    // Alone in endless rock the heater warms a place r meters away by 6/r degrees. Its image doubles that on the ground.
    sliders: [["h", "Depth of the heater", 1, 5, 0.25, 2, "m"]],
    curves: [["On the covered ground", "heat", (x, p) => 12 / Math.hypot(x, p.h)], ["Same place in endless rock", "stored", (x, p) => 6 / Math.hypot(x, p.h)]],
    readout: (p) => [["Straight above the heater", `${f(12 / p.h, 1)} °C`], ["Down to half at", `${f(sqrt(3) * p.h, 1)} m to the side`]],
  },
  neutronball: {
    x: ["Distance from the center, m", 0, 6], y: ["Neutrons in each cubic meter, compared with 1 m from a point", 0, 3.2],
    sliders: [["a", "Radius of the ball with the sources", 0.5, 3, 0.25, 1.5, "m"]],
    curves: [["All sources in one point", "heat", (x) => 1 / x], ["Sources spread through the ball", "motion", (x, p) => (x < p.a ? (3 - (x / p.a) ** 2) / (2 * p.a) : 1 / x)]],
    readout: (p) => [["At the center", f(1.5 / p.a)], ["At the edge of the ball", f(1 / p.a)]],
  },
  pastball: {
    x: ["Distance from the center, in radii of the ball", 1, 5], y: ["Speed of the water, stream = 1", 0, 1.6],
    sliders: [["d", "Distance to read off", 1, 5, 0.25, 2, "radii"]],
    curves: [["Out to the side", "motion", (x) => 1 + 0.5 / x ** 3], ["Straight ahead of it", "heat", (x) => 1 - 1 / x ** 3]],
    readout: (p) => [["To the side", f(1 + 0.5 / p.d ** 3, 3)], ["Ahead", f(1 - 1 / p.d ** 3, 3)]],
  },
  lampgrid: {
    x: ["Distance along the table, m", 0, 6], y: ["Light on the table, average = 1", 0, 3.5],
    // Endless rows of thin lamps: the sum over rows of h/(h² + x²), done exactly.
    sliders: [["h", "Height of the lamps", 0.3, 3, 0.1, 0.5, "m"], ["b", "Space between the rows", 1, 3, 0.1, 2, "m"]],
    curves: [["Light", "heat", (x, p) => Math.sinh((2 * PI * p.h) / p.b) / (Math.cosh((2 * PI * p.h) / p.b) - cos((2 * PI * x) / p.b))]],
    readout: (p) => [["Under a lamp", f(1 / Math.tanh((PI * p.h) / p.b), 3)], ["Between two rows", f(Math.tanh((PI * p.h) / p.b), 3)]],
  },
  wire: {
    x: ["Distance from the wire, cm", 0.5, 10], y: ["Magnetic field, microtesla", 0, 200],
    sliders: [["i", "Current", 0.5, 5, 0.5, 3, "A"]],
    curves: [["Wire", "motion", (x, p) => (20 * p.i) / x], ["The Earth's field", "stored", () => 50]],
    readout: (p) => [["Beats the Earth's field out to", `${f((20 * p.i) / 50, 1)} cm`]],
  },
  solenoid: {
    x: ["Distance from the middle, along the axis, cm", -25, 25], y: ["Magnetic field, millitesla", 0, 4],
    // On the axis of a coil 4 cm wide with 1,000 turns on each meter.
    sliders: [["l", "Length of the coil", 4, 40, 2, 20, "cm"], ["i", "Current", 0.5, 3, 0.25, 2, "A"]],
    curves: [
      ["This coil", "motion", (x, p) => 0.2 * PI * p.i * ((x + p.l / 2) / sqrt((x + p.l / 2) ** 2 + 4) - (x - p.l / 2) / sqrt((x - p.l / 2) ** 2 + 4))],
      ["Endless coil", "stored", (_x, p) => 0.4 * PI * p.i],
    ],
    readout: (p) => [["In the middle", `${f((0.4 * PI * p.i * p.l) / sqrt(p.l ** 2 + 16))} mT`], ["At each end", `${f((0.2 * PI * p.i * p.l) / sqrt(p.l ** 2 + 4))} mT`], ["Endless coil", `${f(0.4 * PI * p.i)} mT`]],
  },
  wiredensity: {
    x: ["Your speed along the electrons, share of light speed", 0, 0.8], y: ["Charge on each meter, atoms at rest = 1", 0, 1.8],
    sliders: [["v", "Speed of the electrons", 0.1, 0.8, 0.05, 0.5, "c"]],
    curves: [["Atoms, positive", "heat", (x) => 1 / sqrt(1 - x * x)], ["Electrons, negative", "motion", (x, p) => (1 - x * p.v) / sqrt(1 - x * x)], ["Net charge", "ink", (x, p) => (x * p.v) / sqrt(1 - x * x)]],
    readout: (p) => [["At rest", "Neutral"], ["Riding with the electrons, net charge", f(p.v ** 2 / sqrt(1 - p.v ** 2))]],
  },
  loopfield: {
    x: ["Distance along the axis, in loop radii", 0.5, 8], y: ["Field, compared with the center of the loop", 0, 1.05],
    sliders: [["d", "Distance to read off", 1, 8, 0.5, 3, "radii"]],
    curves: [["Round loop", "motion", (x) => (1 + x * x) ** -1.5], ["Dipole rule", "heat", (x) => x ** -3]],
    readout: (p) => [["Loop", f((1 + p.d ** 2) ** -1.5, 4)], ["Dipole rule", f(p.d ** -3, 4)], ["Dipole rule is too large by", `${f(100 * ((1 + p.d ** -2) ** 1.5 - 1), 0)}%`]],
  },
  coilpotential: {
    x: ["Distance from the axis of the coil, cm", 0, 10], y: ["Compared with its largest value", 0, 1.1],
    sliders: [["a", "Radius of the coil", 1, 5, 0.5, 2, "cm"]],
    curves: [["Magnetic field B", "stored", (r, p) => (r < p.a ? 1 : 0)], ["Vector potential A", "motion", (r, p) => (r < p.a ? r / p.a : p.a / r)]],
    readout: (p) => [["B at 10 cm", "0"], ["A at 10 cm, compared with its largest value", `${f(10 * p.a, 0)}%`]],
  },
  dipoleturn: {
    x: ["Angle between the loop's arrow and the field, degrees", 0, 180], y: ["Energy in J, twist in N·m", -1.05, 1.05],
    sliders: [["m", "Magnetic moment", 0.4, 1, 0.1, 0.8, "A·m²"], ["b", "Magnetic field", 0.4, 1, 0.1, 0.8, "T"]],
    curves: [["Energy", "stored", (x, p) => -p.m * p.b * cos((PI * x) / 180)], ["Twist back toward the field", "heat", (x, p) => p.m * p.b * sin((PI * x) / 180)]],
    readout: (p) => [["Work to turn it all the way over", `${f(2 * p.m * p.b)} J`], ["Strongest twist", `${f(p.m * p.b)} N·m`]],
  },
  abshift: {
    x: ["Place on the screen, in stripes", -4, 4], y: ["Electrons arriving", 0, 1.05],
    sliders: [["s", "Flux in the hidden coil, in units of h/q", 0, 2, 0.05, 0.25, ""]],
    curves: [["Coil off", "stored", (x) => exp(-((x / 2.6) ** 2)) * cos(PI * x) ** 2], ["Coil on", "motion", (x, p) => exp(-((x / 2.6) ** 2)) * cos(PI * (x - p.s)) ** 2]],
    readout: (p) => [["Stripes have moved by", f(p.s)], ["Field on the electrons' paths", "0"]],
  },
  generator: {
    x: ["Time, s", 0, 0.1], y: ["Voltage", -20, 20],
    sliders: [["n", "Turns of the coil each second", 10, 60, 5, 30, ""]],
    curves: [["Generator", "motion", (x, p) => 0.3 * p.n * sin(2 * PI * p.n * x)]],
    readout: (p) => [["Peak voltage", `${f(0.3 * p.n, 1)} V`]],
  },
  magnetpass: {
    x: ["Time, thousandths of a second", -100, 100], y: ["Voltage, V", -0.2, 0.2],
    // A tiny magnet on the axis of a coil of radius 3 cm. The flux through all turns together peaks at 0.002 tesla-square meters.
    sliders: [["v", "Speed of the magnet", 0.5, 3, 0.25, 1.5, "m/s"]],
    curves: [
      ["Voltage", "motion", (t, p) => (0.002 * p.v * 3 * ((p.v * t) / 30)) / 0.03 / (1 + ((p.v * t) / 30) ** 2) ** 2.5],
      ["Field through the coil, not to scale", "stored", (t, p) => 0.15 * (1 + ((p.v * t) / 30) ** 2) ** -1.5],
    ],
    readout: (p) => [["Highest voltage", `${f(0.002 * (p.v / 0.03) * (1.5 / 1.25 ** 2.5), 3)} V`], ["Between the two peaks", `${f(30 / p.v, 0)} ms`]],
  },
  eddydrag: {
    x: ["Speed of the magnet, m/s", 0, 60], y: ["Force, compared with the full lift", 0, 1],
    // Magnet over a wide thin copper sheet (Reitz, 1970). The sheet's own speed is 2/(mu0 × conductivity × thickness), 26.7 m/s for 1 mm.
    sliders: [["d", "Thickness of the copper", 1, 10, 1, 3, "mm"]],
    curves: [
      ["Lift", "motion", (x, p) => 1 - 1 / sqrt(1 + ((x * p.d) / 26.7) ** 2)],
      ["Drag", "heat", (x, p) => (x * p.d) / 26.7 / (sqrt(1 + ((x * p.d) / 26.7) ** 2) * (1 + sqrt(1 + ((x * p.d) / 26.7) ** 2)))],
    ],
    readout: (p) => [["Drag is strongest at", `${f((1.272 * 26.7) / p.d, 1)} m/s`], ["Lift at 60 m/s", `${f(100 * (1 - 1 / sqrt(1 + ((60 * p.d) / 26.7) ** 2)), 0)}%`]],
  },
  fluxturn: {
    x: ["Time, s", 0, 0.2], y: ["Voltage in V, flux in hundredths of T·m²", -4, 4],
    sliders: [["n", "Turns of the coil each second", 5, 30, 1, 10, ""]],
    curves: [["Flux", "stored", (x, p) => 2 * cos(2 * PI * p.n * x)], ["Voltage", "motion", (x, p) => 0.02 * 2 * PI * p.n * sin(2 * PI * p.n * x)]],
    readout: (p) => [["Peak flux", "0.02 T·m²"], ["Peak voltage", `${f(0.04 * PI * p.n)} V`]],
  },
  displacement: {
    x: ["Distance from the middle, cm", 0, 20], y: ["Magnetic field, microtesla", 0, 16],
    sliders: [["r", "Radius of the plates", 4, 10, 0.5, 6, "cm"], ["i", "Current", 0.5, 3, 0.5, 2, "A"]],
    curves: [["Around the wire", "stored", (x, p) => (20 * p.i) / x], ["In the gap", "motion", (x, p) => (20 * p.i * (x < p.r ? x / p.r ** 2 : 1 / x))]],
    readout: (p) => [["At the edge of the plates", `${f((20 * p.i) / p.r, 1)} µT`], ["In the gap, halfway to the edge", `${f((10 * p.i) / p.r, 1)} µT`]],
  },
  sheetpulse: {
    x: ["Distance from the sheet, m", -9, 9], y: ["Field, E and B drawn to different scales", -1.2, 1.2],
    sliders: [["t", "Time since switching on", 0, 30, 1, 10, "ns"], ["d", "The sheet runs for", 2, 20, 1, 15, "ns"]],
    curves: [
      ["Electric", "motion", (x, p) => (p.t - abs(x) / 0.3 > 0 && p.t - abs(x) / 0.3 < p.d ? -1 : 0)],
      ["Magnetic", "stored", (x, p) => (p.t - abs(x) / 0.3 > 0 && p.t - abs(x) / 0.3 < p.d ? (x > 0 ? -0.6 : 0.6) : 0)],
    ],
    readout: (p) => [["Front of the field", `${f(0.3 * p.t, 1)} m out`], ["Thickness of the slab", `${f(0.3 * Math.min(p.t, p.d), 1)} m`]],
  },
  inductor: {
    x: ["Time, ms", 0, 20], y: ["Current, share of final value", 0, 1.05],
    sliders: [["l", "Inductance", 5, 100, 5, 30, "mH"], ["r", "Resistance", 5, 20, 1, 10, "Ω"]],
    curves: [["Current", "motion", (x, p) => 1 - exp((-x * p.r) / p.l)]],
    readout: (p) => [["Time to reach 63%", `${f(p.l / p.r, 1)} ms`]],
  },
  action: {
    x: ["Height of the path's middle, m", -5, 25], y: ["Action, J·s", -120, 200],
    sliders: [["t", "Time allowed", 1, 3, 0.25, 2, "s"]],
    // 1 kg thrown up and caught at the same height after time t, along a parabola of height x.
    curves: [["Action of that path", "motion", (x, p) => (8 * x * x) / (3 * p.t) - (2 / 3) * 9.8 * x * p.t]],
    readout: (p) => [["Lowest action at", `${f((9.8 * p.t * p.t) / 8)} m`], ["A real ball rises", `${f((9.8 * p.t * p.t) / 8)} m`]],
  },
  wobble: {
    x: ["Size of the bend, m", -3, 3], y: ["Change of the action, J·s", -40, 60],
    sliders: [["n", "Bumps in the bend", 1, 4, 1, 1, ""]],
    // 1 kg thrown up and caught after 2 s, with a bend x sin(nπt/2) added to the true path.
    curves: [["From the energy of motion", "motion", (x, p) => (19.6 * x * (1 - cos(p.n * PI))) / (p.n * PI) + (p.n * PI * x) ** 2 / 8], ["From the energy of height", "stored", (x, p) => (-19.6 * x * (1 - cos(p.n * PI))) / (p.n * PI)], ["Both together", "heat", (x, p) => (p.n * PI * x) ** 2 / 8]],
    readout: (p) => [["Bend of 1 m adds", `${f((p.n * PI) ** 2 / 8)} J·s`], ["Bend of 0.1 m adds", `${f((p.n * PI * 0.1) ** 2 / 8, 4)} J·s`]],
  },
  actionphase: {
    x: ["Middle of the path, mm away from the true one", -30, 30], y: ["Arrow of this path, and total so far", -1.2, 1.4],
    sliders: [["m", "Mass, in electrons", 1, 8, 0.5, 1, ""]],
    // Extra action 8 m x²/(3T) over ħ, for a flight of T = 2 s: 0.011517 radians per mm² for one electron.
    curves: [["Arrow, seen from the side", "motion", (x, p) => cos(0.011517 * p.m * x * x)], ["Total so far, adding from the left", "heat", (x, p) => {
      const [c, s] = fresnelCS(x * sqrt((2 * 0.011517 * p.m) / PI));
      return Math.hypot(c + 0.5, s + 0.5) / sqrt(2);
    }]],
    readout: (p) => [["Arrows less than half a turn off, out to", `±${f(sqrt(PI / (0.011517 * p.m)), 1)} mm`]],
  },
  capguess: {
    x: ["Bend of the guess, 0 is a straight line", -1.5, 1], y: ["Capacitance found ÷ true value", 0.9, 2.5],
    sliders: [["r", "Outer radius ÷ inner radius", 1.2, 5, 0.2, 2, ""]],
    // Guess 1 − s + x s(1 − s), with s running from 0 at the inner shell to 1 at the outer.
    curves: [["From your guess", "motion", (x, p) => shellGuess(x, p.r - 1)], ["True value", "stored", () => 1]],
    readout: (p) => {
      const q = p.r - 1, best = -(q / 3 + (q * q) / 6) / (1 / 3 + q / 3 + (2 * q * q) / 15);
      return [["Straight line is too high by", `${f(100 * (shellGuess(0, q) - 1), 1)}%`], ["Best bend", f(best)], ["Then too high by", `${f(100 * (shellGuess(best, q) - 1), 2)}%`]];
    },
  },
  splitheat: {
    x: ["Current through the first resistor, amperes of 6", 0, 6], y: ["Heat made each second, W", 0, 360],
    sliders: [["a", "First resistor", 1, 10, 0.5, 2, "Ω"], ["b", "Second resistor", 1, 10, 0.5, 4, "Ω"]],
    curves: [["Heat in both", "heat", (x, p) => p.a * x * x + p.b * (6 - x) ** 2]],
    readout: (p) => [["Least heat with", `${f((6 * p.b) / (p.a + p.b))} A in the first`], ["Voltage across each then", `${f((6 * p.a * p.b) / (p.a + p.b), 1)} V`]],
  },
  twopulses: {
    x: ["Position, m", -6, 6], y: ["Field, one pulse alone = 1", -2.2, 2.2],
    sliders: [["t", "Time", 0, 27, 0.5, 0, "ns"], ["s", "Size of the second pulse", -1, 1, 0.1, 1, ""]],
    curves: [["Electric", "motion", (x, p) => exp(-((x + 4 - 0.3 * p.t) ** 2)) + p.s * exp(-((x - 4 + 0.3 * p.t) ** 2))], ["Magnetic, scaled", "stored", (x, p) => exp(-((x + 4 - 0.3 * p.t) ** 2)) - p.s * exp(-((x - 4 + 0.3 * p.t) ** 2))]],
  },
  roundwave: {
    x: ["Distance from the source, m", 0.5, 12], y: ["Wave, compared with 1 m", -1.2, 1.2],
    sliders: [["m", "Frequency", 50, 200, 10, 100, "MHz"], ["t", "Time", 0, 40, 0.5, 0, "ns"]],
    curves: [["Wave", "motion", (x, p) => cos(2 * PI * p.m * (x / 300 - p.t / 1000)) / x], ["Outline, 1/r", "stored", (x) => 1 / x]],
    readout: (p) => [["Wavelength", `${f(300 / p.m)} m`]],
  },
  zones: {
    x: ["Distance from the rod, m", 0.5, 20], y: ["Size, compared with the wave", 0, 4],
    sliders: [["m", "Frequency", 5, 50, 1, 30, "MHz"]],
    curves: [["Piece that falls as 1/r³", "stored", (x, p) => (300 / (2 * PI * p.m * x)) ** 2], ["Piece that falls as 1/r²", "motion", (x, p) => 300 / (2 * PI * p.m * x)], ["Wave, falls as 1/r", "heat", () => 1]],
    readout: (p) => [["Wavelength", `${f(300 / p.m, 1)} m`], ["All equal at", `${f(300 / (2 * PI * p.m))} m`]],
  },
  passby: {
    x: ["Where the charge is now, 0 is right beside you", -4, 4], y: ["Voltage, charge at rest beside you = 1", 0, 4],
    sliders: [["v", "Speed", 0, 0.95, 0.05, 0.8, "c"]],
    // The old distance follows from the light that left then and arrives now.
    curves: [["Old distance only, wrong", "stored", (x, p) => (1 - p.v ** 2) / (sqrt(x * x + 1 - p.v ** 2) - p.v * x)], ["True voltage", "heat", (x, p) => 1 / sqrt(x * x + 1 - p.v ** 2)], ["Charge at rest there", "motion", (x) => 1 / sqrt(x * x + 1)]],
    readout: (p) => [["True voltage as it passes", f(1 / sqrt(1 - p.v ** 2))]],
  },
  emwave: {
    x: ["Distance, meters", 0, 12], y: ["Field", -1.2, 1.2],
    sliders: [["m", "Frequency", 50, 200, 10, 100, "MHz"], ["t", "Time", 0, 20, 0.5, 0, "ns"]],
    curves: [["Electric", "motion", (x, p) => sin(2 * PI * ((p.m * x) / 300 - (p.m * p.t) / 1000))], ["Magnetic, scaled", "stored", (x, p) => 0.6 * sin(2 * PI * ((p.m * x) / 300 - (p.m * p.t) / 1000))]],
    readout: (p) => [["Wavelength", `${f(300 / p.m)} m`]],
  },
  acpower: {
    x: ["Time, in cycles", 0, 2], y: ["Compared with the largest value", -1.1, 1.1],
    sliders: [["d", "Current runs behind the voltage by", -90, 90, 15, 0, "°"]],
    curves: [["Voltage", "ink", (x) => sin(2 * PI * x)], ["Current", "motion", (x, p) => sin(2 * PI * x - (PI * p.d) / 180)], ["Power = voltage × current", "heat", (x, p) => sin(2 * PI * x) * sin(2 * PI * x - (PI * p.d) / 180)]],
    readout: (p) => [["Average power", `${f(0.5 * cos((PI * p.d) / 180))} × peak volts × peak amperes`]],
  },
  lcladder: {
    x: ["Frequency, compared with the limit", 0, 3], y: ["Share of the voltage that gets through", 0, 1.05],
    sliders: [["n", "Sections passed", 1, 6, 1, 1, ""]],
    curves: [["Coils along, capacitors across", "motion", (x, p) => ladderPass(x) ** p.n], ["Capacitors along, coils across", "stored", (x, p) => ladderPass(1 / Math.max(x, 1e-3)) ** p.n]],
    readout: (p) => [["At twice the limit, coils along pass 1 part in", Math.round(ladderPass(2) ** -p.n).toLocaleString("en")]],
  },
  realcoil: {
    x: ["Frequency, MHz", 0, 60], y: ["Volts for each ampere, in thousands", 0, 20],
    sliders: [["l", "Coil", 10, 100, 5, 10, "µH"], ["c", "Capacitance between its turns", 1, 10, 1, 4, "pF"]],
    // 50 Ω in the wire, which sits in a row with the coil. The capacitance lies across both.
    curves: [
      ["Coil in a book", "stored", (x, p) => (2 * PI * x * p.l) / 1000],
      ["Real coil", "motion", (x, p) => {
        const coil = 2 * PI * x * p.l, gap = 2 * PI * x * p.c * 1e-6;
        return Math.hypot(50, coil) / Math.hypot(1 - gap * coil, 50 * gap) / 1000;
      }],
    ],
    readout: (p) => [["Above this it acts as a capacitor", `${f(1000 / (2 * PI * sqrt(p.l * p.c)), 1)} MHz`]],
  },
  canfield: {
    x: ["Distance from the center, cm", 0, 20], y: ["Electric field, compared with the center", -1.1, 1.3],
    sliders: [["g", "Frequency", 0.1, 3, 0.1, 1, "GHz"], ["n", "Corrections made", 0, 6, 1, 1, ""]],
    curves: [["With these corrections", "stored", (x, p) => besselSum((2 * PI * p.g * x) / 29.979, p.n)], ["With all of them", "motion", (x, p) => bessel(0, (2 * PI * p.g * x) / 29.979)]],
    readout: (p) => [["The field is first zero at", `${f(11.474 / p.g, 1)} cm`]],
  },
  canswing: {
    x: ["Distance from the center, as a share of the can's radius", 0, 1], y: ["Field, compared with the strongest electric field", -1.1, 1.1],
    sliders: [["t", "Time", 0, 1, 0.05, 0, "cycles"]],
    curves: [["Electric field, floor to lid", "stored", (x, p) => bessel(0, 2.4048 * x) * cos(2 * PI * p.t)], ["Magnetic field in circles, times c", "motion", (x, p) => -bessel(1, 2.4048 * x) * sin(2 * PI * p.t)]],
    readout: (p) => [["Energy in the electric field", `${f(100 * cos(2 * PI * p.t) ** 2, 0)}%`], ["In the magnetic field", `${f(100 * sin(2 * PI * p.t) ** 2, 0)}%`]],
  },
  canmodes: {
    x: ["Height of the can, cm", 2, 30], y: ["Frequency, GHz", 0, 8],
    sliders: [["a", "Radius of the can", 3, 12, 0.5, 5, "cm"]],
    curves: [
      ["Upright field, strongest in the middle", "motion", (_x, p) => 11.474 / p.a],
      ["Upright field, up on one side and down on the other", "stored", (_x, p) => 18.282 / p.a],
      ["Field turned over between floor and lid", "ink", (x, p) => Math.hypot(11.474 / p.a, 14.99 / x)],
      ["Field straight across the can", "heat", (x, p) => Math.hypot(8.785 / p.a, 14.99 / x)],
    ],
    readout: (p) => [["Lowest upright mode", `${f(11.474 / p.a)} GHz`], ["The field across is lower still in cans taller than", `${f(2.0307 * p.a, 1)} cm`]],
  },
  lineend: {
    x: ["Distance from the end, in wavelengths", 0, 1.5], y: ["Swing of the voltage (arriving wave alone = 1)", 0, 2.1],
    sliders: [["r", "Resistor at the end", 0, 300, 5, 0, "Ω"]],
    curves: [["75 Ω cable", "motion", (x, p) => {
      const back = (p.r - 75) / (p.r + 75);
      return sqrt(Math.max(0, 1 + back * back + 2 * back * cos(4 * PI * x)));
    }]],
    readout: (p) => [["Energy sent back", `${f(100 * ((p.r - 75) / (p.r + 75)) ** 2, 0)}%`]],
  },
  guidewave: {
    x: ["Distance along the pipe, cm", 0, 30], y: ["Electric field at one moment", -1.1, 1.1],
    sliders: [["g", "Frequency", 2, 12, 0.25, 4, "GHz"], ["w", "Width of the pipe", 2, 6, 0.5, 3, "cm"]],
    curves: [["Field along the middle of the pipe", "motion", (x, p) => {
      const k2 = pipeK2(p.g, p.w);
      return k2 > 0 ? cos(sqrt(k2) * x) : exp(-sqrt(-k2) * x);
    }]],
    readout: (p) => {
      const k2 = pipeK2(p.g, p.w);
      return [["Limit", `${f(14.99 / p.w)} GHz`], ["Wave in the open", `${f(29.979 / p.g, 1)} cm`], k2 > 0 ? ["Crest to crest in the pipe", `${f((2 * PI) / sqrt(k2), 1)} cm`] : ["Falls to 37% in", `${f(1 / sqrt(-k2), 1)} cm`]];
    },
  },
  coupler: {
    x: ["Wavelength inside the pipes, cm", 2, 10], y: ["Wave in the second pipe, compared with the most possible", 0, 1.05],
    sliders: [["s", "Distance between the holes", 0.5, 2.5, 0.1, 1, "cm"]],
    curves: [["Running the same way", "motion", () => 1], ["Running back", "heat", (x, p) => abs(cos((2 * PI * p.s) / x))]],
    readout: (p) => [["Nothing runs back at", `${f(4 * p.s, 1)} cm`]],
  },
  impedance: {
    x: ["Frequency, Hz", 20, 2000], y: ["Volts needed for each ampere, Ω", 0, 100],
    sliders: [["l", "Coil", 1, 20, 1, 8, "mH"], ["c", "Capacitor", 5, 100, 5, 20, "µF"]],
    curves: [["Coil", "motion", (x, p) => 2 * PI * x * p.l * 1e-3], ["Capacitor", "stored", (x, p) => 1 / (2 * PI * x * p.c * 1e-6)], ["Both in a row", "heat", (x, p) => abs(2 * PI * x * p.l * 1e-3 - 1 / (2 * PI * x * p.c * 1e-6))]],
    readout: (p) => [["They cancel at", `${f(1 / (2 * PI * sqrt(p.l * 1e-3 * p.c * 1e-6)), 0)} Hz`]],
  },
  guide: {
    x: ["Frequency, GHz", 0, 20], y: ["Speed, as a share of light speed", 0, 3],
    sliders: [["w", "Width of the pipe", 1, 6, 0.5, 3, "cm"]],
    curves: [["Signal", "motion", (x, p) => (x > 15 / p.w ? sqrt(1 - (15 / p.w / x) ** 2) : 0)], ["Crests", "stored", (x, p) => (x > 15 / p.w ? 1 / sqrt(1 - (15 / p.w / x) ** 2) : Infinity)]],
    readout: (p) => [["Nothing passes below", `${f(15 / p.w, 1)} GHz`]],
  },
  flatten: {
    x: ["Direction, degrees from the motion", 0, 180], y: ["Electric field, compared with a charge at rest", 0, 4],
    sliders: [["v", "Speed", 0, 0.95, 0.05, 0.8, "c"]],
    curves: [["Moving charge", "motion", (x, p) => (1 - p.v ** 2) / (1 - (p.v * sin((x * PI) / 180)) ** 2) ** 1.5]],
    readout: (p) => [["Ahead", f(1 - p.v ** 2)], ["To the side", f(1 / sqrt(1 - p.v ** 2))]],
  },
  threshold: {
    x: ["Total energy of each beam proton, in proton masses", 1, 14], y: ["Energy free to make particles, in proton masses", 0, 8],
    sliders: [["n", "Mass you want at the end", 2, 5, 1, 4, "proton masses"]],
    curves: [["Beam on a proton at rest", "motion", (x) => sqrt(2 + 2 * x)], ["Two beams head on", "heat", (x) => 2 * x], ["Mass wanted", "ink", (_x, p) => p.n]],
    readout: (p) => [["Needed with a target at rest", f(p.n ** 2 / 2 - 1, 1)], ["Needed in each of two beams", f(p.n / 2, 1)]],
  },
  passpulse: {
    x: ["Place of the charge along its path, closest point = 0", -3, 3], y: ["Field where you stand, largest from a charge at rest = 1", -1, 3.5],
    sliders: [["v", "Speed", 0, 0.95, 0.05, 0.3, "c"]],
    // Distances in units of the closest approach. The field points away from the charge, so its part along the path changes sign as the charge passes.
    curves: [["Sideways, away from the path", "motion", (x, p) => (1 - p.v ** 2) / (x * x + 1 - p.v ** 2) ** 1.5], ["Along the path", "stored", (x, p) => (-x * (1 - p.v ** 2)) / (x * x + 1 - p.v ** 2) ** 1.5]],
    readout: (p) => [["Peak", f(1 / sqrt(1 - p.v ** 2))], ["Width at half the peak", f(2 * sqrt((2 ** (2 / 3) - 1) * (1 - p.v ** 2)))]],
  },
  fieldmix: {
    x: ["Your speed, share of light speed", -0.9, 0.9], y: ["Field across your path, in matching units", -4, 4],
    sliders: [["e", "E for someone at rest", 0, 2, 0.1, 1, ""], ["b", "B for someone at rest", 0, 2, 0.1, 2, ""]],
    curves: [["Electric field you find", "motion", (x, p) => (p.e - x * p.b) / sqrt(1 - x * x)], ["Magnetic field you find", "stored", (x, p) => (p.b - x * p.e) / sqrt(1 - x * x)]],
    readout: (p) => [["E² − B², at every speed", f(p.e ** 2 - p.b ** 2)], ["E is zero at", p.e < p.b ? `${f(p.e / p.b)} c` : "No speed"], ["B is zero at", p.b < p.e ? `${f(p.b / p.e)} c` : "No speed"]],
  },
  cableflow: {
    x: ["Distance from the middle of the cable, mm", 0, 10], y: ["Percent", 0, 105],
    sliders: [["a", "Radius of the inner wire", 0.5, 2, 0.1, 1, "mm"], ["b", "Inner radius of the outer tube", 3, 9, 0.5, 5, "mm"]],
    curves: [["Strength of the flow, 100 at the wire", "heat", (x, p) => (x < p.a || x > p.b ? 0 : 100 * (p.a / x) ** 2)], ["Share of the power flowing within this distance", "motion", (x, p) => (x < p.a ? 0 : x > p.b ? 100 : (100 * Math.log(x / p.a)) / Math.log(p.b / p.a))]],
    readout: (p) => [["Flowing inside the copper", "0%"], ["Half of the power flows within", `${f(sqrt(p.a * p.b), 1)} mm`]],
  },
  selfenergy: {
    x: ["Radius of the ball of charge", 0.1, 3], y: ["Energy in its field", 0, 10],
    sliders: [["q", "Charge", 0.5, 2, 0.1, 1, ""]],
    curves: [["Energy", "heat", (x, p) => (0.5 * p.q ** 2) / x]],
  },
  cyclotron: {
    x: ["Magnetic field, tesla", 0.1, 2], y: ["Radius of the circle, cm", 0, 100],
    sliders: [["v", "Speed of the proton", 1, 10, 0.5, 5, "million m/s"]],
    curves: [["Proton", "motion", (x, p) => (1.0436 * p.v) / x]],
    readout: () => [["Time around in 1 tesla", "65.6 ns, at any speed"]],
  },
  selfpush: {
    // A charged shell shaken slowly: the first three parts of its push on itself, as shares of the second.
    x: ["Radius of the ball ÷ distance light goes while the shaking advances by 1 radian", 0.05, 2], y: ["Size of each part, drag = 1", 0, 5],
    sliders: [["r", "Radius to read off", 0.05, 2, 0.05, 0.5, ""]],
    curves: [["Resists speeding up", "heat", (x) => 1 / x], ["Drag from giving off light", "ink", () => 1], ["The next part", "stored", (x) => (2 * x) / 3]],
    readout: (p) => [["Resists speeding up", f(1 / p.r)], ["Drag", "1.00"], ["The next part", f((2 * p.r) / 3)]],
  },
  yukawafield: {
    x: ["Distance, in units of 10⁻¹⁵ m", 0.2, 4], y: ["Strength φ, massless at distance 1 = 1", 0, 4],
    sliders: [["m", "Mass of the carrier", 0, 800, 20, 140, "MeV"]],
    curves: [["Carrier with this mass", "heat", (x, p) => exp((-p.m * x) / 197.33) / x], ["Carrier without mass, 1/r", "stored", (x) => 1 / x]],
    readout: (p) => [["Reach, 1/μ", p.m === 0 ? "endless" : `${f(197.33 / p.m)} × 10⁻¹⁵ m`], ["Left at distance 2, compared with massless", `${f(100 * exp((-2 * p.m) / 197.33), 1)}%`]],
  },
  halfturn: {
    x: ["Direction of the start, degrees away from straight ahead", -15, 15], y: ["Where it lands, cm from the slit", 94, 106],
    sliders: [["d", "Extra momentum of the second kind", 0, 5, 0.5, 2, "%"], ["a", "Half the opening of the beam", 1, 15, 1, 5, "°"]],
    curves: [["Chosen momentum", "motion", (x) => 100 * cos((x * PI) / 180)], ["A little more momentum", "heat", (x, p) => (100 + p.d) * cos((x * PI) / 180)]],
    readout: (p) => [["Width of each spot", `${f(100 * (1 - cos((p.a * PI) / 180)))} cm`], ["Distance between the spots", `${f(p.d)} cm`]],
  },
  lensblur: {
    // Both blurs as radii: 0.61 λ/angle, and a quarter of the lens error times the angle cubed. Together they add as squares.
    x: ["Half the opening angle of the lens, thousandths of a radian", 1, 30], y: ["Radius of the blur, nanometers", 0, 1],
    sliders: [["v", "Voltage of the electrons", 50, 300, 10, 200, "thousand volts"], ["c", "Lens error", 0.01, 3, 0.01, 1, "mm"]],
    curves: [
      ["Waves spreading", "stored", (x, p) => (0.61 * electronWave(p.v)) / x],
      ["Error of the lens", "heat", (x, p) => 2.5e-4 * p.c * x ** 3],
      ["Both together", "ink", (x, p) => Math.hypot((0.61 * electronWave(p.v)) / x, 2.5e-4 * p.c * x ** 3)],
    ],
    readout: (p) => {
      const a = 0.61 * electronWave(p.v), best = (a ** 2 / (3 * (2.5e-4 * p.c) ** 2)) ** (1 / 8);
      return [["Electron wavelength", `${f(electronWave(p.v))} thousandths of a nm`], ["Best opening", `${f(best, 1)} thousandths`], ["Smallest blur", `${f((a / best) * sqrt(4 / 3))} nm`]];
    },
  },
  guidefield: {
    x: ["n: how fast the field gets weaker outward", -0.5, 1.5], y: ["Push back to the ideal circle", -1, 2],
    sliders: [["n", "Value of n to read off", -0.5, 1.5, 0.05, 0.6, ""]],
    curves: [["In and out, 1 − n", "motion", (x) => 1 - x], ["Up and down, n", "heat", (x) => x]],
    readout: (p) => [["In and out", p.n < 1 ? `${f(sqrt(1 - p.n))} swings per turn` : "beam lost"], ["Up and down", p.n > 0 ? `${f(sqrt(p.n))} swings per turn` : "beam lost"]],
  },
  lenspair: {
    x: ["Distance along the beam, m (first magnet at 0)", -1, 12], y: ["Distance from the middle, cm", -3, 3],
    sliders: [["f", "Focal length of each magnet", 2, 5, 0.25, 4, "m"], ["d", "Distance between the magnets", 0.5, 2, 0.25, 2, "m"]],
    curves: [
      ["Sideways: squeezed, then spread", "motion", (x, p) => (x < 0 ? 1 : x < p.d ? 1 - x / p.f : 1 - p.d / p.f - (p.d * (x - p.d)) / p.f ** 2)],
      ["Up and down: spread, then squeezed", "heat", (x, p) => (x < 0 ? 1 : x < p.d ? 1 + x / p.f : 1 + p.d / p.f - (p.d * (x - p.d)) / p.f ** 2)],
      ["Up and down, first magnet only", "stored", (x, p) => (x < 0 ? 1 : 1 + x / p.f)],
    ],
    readout: (p) => [["Focal length of one magnet", `${f(p.f)} m`], ["Focal length of the pair", `${f(p.f ** 2 / p.d)} m`]],
  },
  crossdrift: {
    // An electron: it circles 27.99 times in a nanosecond for each tesla.
    x: ["Time, nanoseconds", 0, 60], y: ["Distance along the drift, cm", -0.3, 2.7],
    sliders: [["e", "Electric field", 200, 600, 50, 500, "V/m"], ["b", "Magnetic field", 1.5, 4, 0.5, 2, "millitesla"], ["v", "Speed at the start, along the drift", 0, 1000, 50, 0, "km/s"]],
    curves: [
      ["Electron", "motion", (x, p) => ((1e-4 * p.e) / p.b) * x + (1e-3 * p.v - p.e / p.b / 1000) * (100 / (175.88 * p.b)) * sin(0.17588 * p.b * x)],
      ["Steady drift at E/B", "stored", (x, p) => ((1e-4 * p.e) / p.b) * x],
    ],
    readout: (p) => [["Drift speed E/B", `${f(p.e / p.b, 0)} km/s`], ["Time for one loop", `${f((2 * PI) / (0.17588 * p.b), 1)} ns`]],
  },
  turncheck: {
    x: ["Angle of the turn, degrees", 0, 180], y: ["2 cos θ", -2.2, 2.2],
    sliders: [["n", "Turns that bring the pattern once around", 2, 12, 1, 5, ""]],
    curves: [["2 cos θ", "motion", (x) => 2 * cos((x * PI) / 180)], ["Value for your turn", "heat", (_x, p) => 2 * cos((2 * PI) / p.n)]],
    readout: (p) => {
      const value = 2 * cos((2 * PI) / p.n);
      return [["Angle of one turn", `${f(360 / p.n, 1)}°`], ["2 cos θ", f(value, 3)], ["Fits a pattern that repeats", abs(value - Math.round(value)) < 1e-9 ? "yes" : "no"]];
    },
  },
  slipforce: {
    x: ["How far the layer has slid, in steps of one atom", 0, 2], y: ["Stress needed to hold it there, billion N/m²", -35, 35],
    sliders: [["g", "Shear stiffness G of the metal", 10, 200, 2, 48, "billion N/m²"]],
    curves: [["Layer of atoms", "motion", (x, p) => (p.g / (2 * PI)) * sin(2 * PI * x)], ["If it stayed elastic", "stored", (x, p) => p.g * x]],
    readout: (p) => [["Greatest stress, G/2π", `${f(p.g / (2 * PI), 1)} billion N/m²`]],
  },
  wrinkle: {
    x: ["Atom number along the row", -10, 10], y: ["How far the atom has moved, in steps", 0, 1.05],
    sliders: [["c", "Place of the fault", -9, 9, 0.5, 0, ""], ["w", "Width of the fault", 0.3, 2, 0.1, 0.8, "atoms"]],
    curves: [["Upper row over lower row", "motion", (x, p) => 0.5 - Math.atan((x - p.c) / p.w) / PI]],
    // The share moved is between 0.1 and 0.9 within 3.08 widths on each side.
    readout: (p) => [["Atoms caught between two resting places, about", f(6.155 * p.w, 0)]],
  },
  skin: {
    x: ["Depth into copper, mm", 0, 20], y: ["Wave remaining", 0, 1.05],
    sliders: [["h", "Frequency", 50, 5000, 50, 50, "Hz"]],
    curves: [["Field", "motion", (x, p) => exp(-x / (66.1 / sqrt(p.h)))]],
    readout: (p) => [["Falls to a third in about", `${f(66.1 / sqrt(p.h), 1)} mm`]],
  },
  fresnel: {
    x: ["Angle of the light, degrees", 0, 90], y: ["Share reflected", 0, 1.05],
    sliders: [["n", "Refractive index", 1.1, 2.4, 0.05, 1.5, ""]],
    curves: [["Shaking level with the surface", "motion", (x, p) => {
      const a = (x * PI) / 180, c = cos(a), t = sqrt(1 - (sin(a) / p.n) ** 2);
      return ((c - p.n * t) / (c + p.n * t)) ** 2;
    }], ["The other way", "heat", (x, p) => {
      const a = (x * PI) / 180, c = cos(a), t = sqrt(1 - (sin(a) / p.n) ** 2);
      return ((p.n * c - t) / (p.n * c + t)) ** 2;
    }]],
    readout: (p) => [["No glare at", `${f((Math.atan(p.n) * 180) / PI, 0)}°`], ["Straight on", `${f(100 * ((p.n - 1) / (p.n + 1)) ** 2, 1)}% reflected`]],
  },
  crystallean: {
    x: ["Direction of the field, degrees from the easy line", 0, 90], y: ["Direction, degrees from the easy line", 0, 95],
    sliders: [["r", "Easy response ÷ hard response", 1, 6, 0.5, 2, ""], ["a", "Field direction to read off", 0, 90, 5, 45, "°"]],
    curves: [["The field", "stored", (x) => x], ["The answer", "motion", (x, p) => (Math.atan2(sin((x * PI) / 180), p.r * cos((x * PI) / 180)) * 180) / PI]],
    readout: (p) => {
      const answer = (Math.atan2(sin((p.a * PI) / 180), p.r * cos((p.a * PI) / 180)) * 180) / PI;
      return [["The answer points at", `${f(answer, 1)}°`], ["It leans away by", `${f(p.a - answer, 1)}°`]];
    },
  },
  turnedtable: {
    x: ["How far you turn your axes, degrees", 0, 180], y: ["Entry in the table", -1.9, 4.2],
    sliders: [["a", "Response along the easy line", 1, 4, 0.5, 3, ""], ["b", "Response across it", 0.5, 1, 0.1, 1, ""], ["t", "Turn to read off", 0, 180, 5, 30, "°"]],
    curves: [
      ["Push along x, answer along x", "motion", (x, p) => p.a * cos((x * PI) / 180) ** 2 + p.b * sin((x * PI) / 180) ** 2],
      ["Push along y, answer along y", "stored", (x, p) => p.a * sin((x * PI) / 180) ** 2 + p.b * cos((x * PI) / 180) ** 2],
      ["Push along one, answer along the other", "heat", (x, p) => (p.b - p.a) * sin((x * PI) / 180) * cos((x * PI) / 180)],
    ],
    readout: (p) => {
      const c = cos((p.t * PI) / 180), s = sin((p.t * PI) / 180), xx = p.a * c * c + p.b * s * s, yy = p.a * s * s + p.b * c * c;
      return [["Table, first row", `${f(xx)} and ${f((p.b - p.a) * s * c)}`], ["Second row", `${f((p.b - p.a) * s * c)} and ${f(yy)}`], ["First plus last entry", f(xx + yy)]];
    },
  },
  energyring: {
    x: ["Part of the field along x", -2.1, 2.1], y: ["Part of the field along y", -2.1, 2.1],
    // Fields with a u² + b v² = 2, where u and v are measured along and across the easy line. Each curve is half of the ring.
    sliders: [["a", "Response along the easy line", 1, 4, 0.5, 3, ""], ["b", "Response across it", 0.5, 1, 0.1, 1, ""], ["t", "Tilt of the easy line", 0, 90, 15, 30, "°"]],
    curves: ([1, -1] as const).map((side): [string, "motion", (x: number, p: P) => number] => [side > 0 ? "Fields that store one unit of energy" : "Other half of the ring", "motion", (x, p) => {
      const c = cos((p.t * PI) / 180), s = sin((p.t * PI) / 180), up = p.a * s * s + p.b * c * c, mix = (p.a - p.b) * c * s, left = 2 * up - p.a * p.b * x * x;
      return left < -0.03 * up ? Infinity : (side * sqrt(Math.max(0, left)) - mix * x) / up;
    }]),
    readout: (p) => [["Field needed along the easy line", f(sqrt(2 / p.a))], ["Field needed across it", f(sqrt(2 / p.b))]],
  },
  slantcut: {
    x: ["Slant of the cut, degrees", 0, 90], y: ["Force on each square mm of the cut, N", 0, 105],
    sliders: [["s", "Pull on each square mm of the bar", 10, 100, 5, 80, "N"], ["a", "Slant to read off", 0, 90, 5, 0, "°"]],
    curves: [["Pulling the faces apart", "stored", (x, p) => p.s * cos((x * PI) / 180) ** 2], ["Sliding them past each other", "motion", (x, p) => p.s * sin((x * PI) / 180) * cos((x * PI) / 180)]],
    readout: (p) => [["Pulling apart", `${f(p.s * cos((p.a * PI) / 180) ** 2, 1)} N`], ["Sliding", `${f(p.s * sin((p.a * PI) / 180) * cos((p.a * PI) / 180), 1)} N`]],
  },
  crowded: {
    x: ["Light's frequency ÷ natural frequency of a lone atom", 0, 2.5], y: ["The two parts of the index", 0, 4.2],
    sliders: [["s", "Crowding: N α for slow light", 0.1, 1.5, 0.1, 1, ""], ["g", "Drag on the electrons", 0.1, 0.5, 0.05, 0.2, ""]],
    curves: [["Slowing part", "motion", (x, p) => crowdedIndex(x, p.s, p.g)[0]], ["Fading part", "heat", (x, p) => crowdedIndex(x, p.s, p.g)[1]]],
    readout: (p) => [["Index for slow light", f(crowdedIndex(0, p.s, p.g)[0])], ["Resonance moved down to", `${f(sqrt(1 - p.s / 3))} × natural`]],
  },
  clearmetal: {
    x: ["Wavelength, nm", 50, 500], y: ["Strength of the wave at that depth, share of the start", 0, 1.05],
    sliders: [["n", "Free electrons in each cubic meter", 1, 20, 0.1, 2.5, "× 10²⁸"], ["d", "Depth in the metal", 10, 100, 10, 50, "nm"]],
    curves: [["Wave left", "motion", (x, p) => (x > clearBelow(p.n) ? exp(-2 * PI * p.d * sqrt(clearBelow(p.n) ** -2 - x ** -2)) : 1)]],
    readout: (p) => [["Clear for waves shorter than", `${f(clearBelow(p.n), 0)} nm`]],
  },
  insideglass: {
    x: ["Angle of the light inside, degrees", 0, 90], y: ["Share reflected back inside", 0, 1.05],
    sliders: [["n", "Refractive index", 1.1, 2.4, 0.05, 1.5, ""]],
    curves: [["Shaking level with the surface", "motion", (x, p) => {
      const a = (x * PI) / 180, c = cos(a), s = p.n * sin(a), t = sqrt(Math.max(0, 1 - s * s));
      return s >= 1 ? 1 : ((p.n * c - t) / (p.n * c + t)) ** 2;
    }], ["The other way", "heat", (x, p) => {
      const a = (x * PI) / 180, c = cos(a), s = p.n * sin(a), t = sqrt(Math.max(0, 1 - s * s));
      return s >= 1 ? 1 : ((c - p.n * t) / (c + p.n * t)) ** 2;
    }]],
    readout: (p) => [["All of it returns beyond", `${f((Math.asin(1 / p.n) * 180) / PI, 1)}°`]],
  },
  leapgap: {
    x: ["Distance from the glass, in wavelengths", 0, 1.5], y: ["Share of the start", 0, 1.05],
    sliders: [["a", "Angle of the light inside the glass", 43, 80, 1, 45, "°"], ["d", "Distance to read off", 0, 1.5, 0.05, 0.25, "wavelengths"]],
    curves: [["Field in the air, with one block", "stored", (x, p) => exp(-leakRate(p.a) * x)], ["Light that crosses to a second block this far away", "motion", (x, p) => crossesGap(x, p.a)]],
    readout: (p) => [["Field in the air there", `${f(100 * exp(-leakRate(p.a) * p.d), 0)}% of the start`], ["Light that crosses", `${f(100 * crossesGap(p.d, p.a), 1)}%`]],
  },
  fademirror: {
    x: ["Fading part of the index, n₂", 0, 8], y: ["Share reflected, straight on", 0, 1.05],
    sliders: [["n", "First part of the index, n₁", 0.1, 3, 0.1, 1.2, ""], ["k", "Fading part to read off", 0, 8, 0.1, 7.3, ""]],
    curves: [["Reflected", "motion", (x, p) => ((p.n - 1) ** 2 + x * x) / ((p.n + 1) ** 2 + x * x)]],
    readout: (p) => [["Sent back", `${f((100 * ((p.n - 1) ** 2 + p.k * p.k)) / ((p.n + 1) ** 2 + p.k * p.k), 1)}%`], ["Swallowed", `${f((400 * p.n) / ((p.n + 1) ** 2 + p.k * p.k), 1)}%`]],
  },
  dyemirror: {
    x: ["Light's frequency ÷ natural frequency of a lone molecule", 0, 2.5], y: ["Share reflected, and fading part of the index ÷ 4", 0, 1.05],
    sliders: [["s", "Strength of the dye, N α for slow light", 0.1, 1.5, 0.1, 1, ""], ["g", "Drag on the electrons", 0.1, 0.5, 0.05, 0.1, ""]],
    curves: [["Reflected, straight on", "motion", (x, p) => {
      const [n, k] = crowdedIndex(x, p.s, p.g);
      return ((n - 1) ** 2 + k * k) / ((n + 1) ** 2 + k * k);
    }], ["Fading part of the index ÷ 4", "heat", (x, p) => crowdedIndex(x, p.s, p.g)[1] / 4]],
    readout: (p) => {
      const [n, k] = crowdedIndex(1, p.s, p.g);
      return [["Reflected at the natural frequency", `${f((100 * ((n - 1) ** 2 + k * k)) / ((n + 1) ** 2 + k * k), 0)}%`], ["Reflected for slow light", `${f(100 * ((crowdedIndex(0, p.s, p.g)[0] - 1) / (crowdedIndex(0, p.s, p.g)[0] + 1)) ** 2, 0)}%`]];
    },
  },
  warmmagnet: {
    x: ["Temperature, K", 50, 400], y: ["Magnetic response, millionths. Below 0 it is pushed away", -30, 200],
    // A plain crystal at −12 millionths, mixed with copper sulfate: +168 millionths at 293 K, falling as 1/T.
    sliders: [["s", "Magnetic salt mixed in", 0, 20, 1, 5, "%"]],
    curves: [["The mixture", "motion", (x, p) => -12 + (1.68 * p.s * 293) / x], ["Plain crystal", "heat", () => -12]],
    readout: (p) => [["At room temperature, 293 K", `${f(1.68 * p.s - 12, 1)} millionths`], ["Push and pull cancel at", p.s === 0 ? "no temperature" : `${f((1.68 * p.s * 293) / 12, 0)} K`]],
  },
  magnetlevels: {
    x: ["Magnetic field, tesla", 0, 5], y: ["Energy, thousandths of an electronvolt", -1.3, 1.3],
    // g × 0.05788 meV per tesla × (j, j − 1, ... −j). Steps that do not exist for this j are left out.
    sliders: [["j", "The number j of the atom", 0, 2, 0.5, 0.5, ""], ["g", "Its g", 1, 2, 0.1, 2, ""], ["b", "Field to read off", 0, 5, 0.5, 1, "T"]],
    curves: (["motion", "stored", "heat", "ink", "motion"] as const).map((color, k): [string, typeof color, (x: number, p: P) => number] => [k === 0 ? "j" : `j − ${k}`, color, (x, p) => (k > 2 * p.j ? Infinity : 0.05788 * p.g * (p.j - k) * x)]),
    readout: (p) => [["Levels", f(2 * p.j + 1, 0)], ["One step", p.j === 0 ? "none" : `${f(0.05788 * p.g * p.b, 3)} thousandths of an eV`], ["Photon that climbs one step", p.j === 0 ? "none" : `${f(13.996 * p.g * p.b, 1)} GHz`]],
  },
  beamdip: {
    x: ["Frequency of the small field, MHz", 2, 15], y: ["Protons reaching the detector", 0, 1.05],
    // Rabi's formula for protons that stay just long enough for a full flip at resonance.
    sliders: [["b", "Steady field in the middle magnet", 0.1, 0.3, 0.01, 0.2, "T"], ["w", "Strength of the small field", 0.1, 1, 0.1, 0.4, "MHz of flipping"]],
    curves: [["Count", "motion", (x, p) => 1 - sin((PI / 2) * sqrt(1 + ((x - 42.577 * p.b) / p.w) ** 2)) ** 2 / (1 + ((x - 42.577 * p.b) / p.w) ** 2)]],
    readout: (p) => [["Deepest at", `${f(42.577 * p.b)} MHz`]],
  },
  spinalign: {
    x: ["Magnetic field, tesla", 0, 10], y: ["Magnetization, share of the most there can be", 0, 1.05],
    // One electron spin on each atom: x = μ B/(k T), and μ/k = 0.6717 K per tesla.
    sliders: [["t", "Temperature", 0.5, 20, 0.5, 2, "K"], ["b", "Field to read off", 0.5, 10, 0.5, 1, "T"]],
    curves: [["Salt", "motion", (x, p) => Math.tanh((0.6717 * x) / p.t)], ["Rule for weak fields", "heat", (x, p) => (0.6717 * x) / p.t]],
    readout: (p) => [["At this field", `${f(100 * Math.tanh((0.6717 * p.b) / p.t), 1)}%`], ["The weak-field rule says", `${f((67.17 * p.b) / p.t, 1)}%`], ["The same field at 300 K", `${f((67.17 * p.b) / 300, 2)}%`]],
  },
  magcool: {
    x: ["Temperature, K", 0, 2.5], y: ["Disorder of the magnets, share of the most there can be", 0, 1.05],
    // Entropy of two-way magnets, with x = μ B/(k T): x (1 − tanh x) + ln(1 + e^(−2x)), divided by ln 2.
    sliders: [["a", "Strong field at the start", 1, 4, 0.5, 2, "T"], ["b", "Weak field at the end", 0.05, 1, 0.05, 0.2, "T"], ["t", "Temperature at the start", 0.5, 2, 0.1, 1, "K"]],
    curves: (["a", "b"] as const).map((key): [string, "heat" | "motion", (x: number, p: P) => number] => [key === "a" ? "Strong field" : "Weak field", key === "a" ? "heat" : "motion", (t, p) => {
      const x = t < 1e-6 ? 1e6 : (0.6717 * p[key]) / t;
      return (x * (1 - Math.tanh(x)) + Math.log(1 + exp(-2 * x))) / Math.LN2;
    }]),
    readout: (p) => [["Temperature at the end", `${f((p.t * p.b) / p.a, 3)} K`]],
  },
  ironloop: {
    x: ["H, amperes per meter", -2000, 2000], y: ["B in the iron, tesla", -2, 2],
    // Two shifted tanh curves with 1.7 T at the top. The area between them is exactly 4 × 1.7 × c.
    sliders: [["c", "Backward H that brings B to zero", 10, 400, 10, 150, "A/m"], ["w", "How gently the curve bends", 50, 400, 10, 150, "A/m"]],
    curves: [["H going up", "motion", (x, p) => 1.7 * Math.tanh((x - p.c) / p.w)], ["H going down", "heat", (x, p) => 1.7 * Math.tanh((x + p.c) / p.w)]],
    readout: (p) => [["B left at H = 0", `${f(1.7 * Math.tanh(p.c / p.w))} T`], ["Heat in each trip around", `${f(6.8 * p.c, 0)} J per m³`]],
  },
  gapmagnet: {
    x: ["H in the iron, amperes per meter", 0, 4000], y: ["B, tesla", 0, 2.2],
    // Iron 1 m around with B = 1.7 tanh(H/300) + H/(ε₀ c²), and a gap where H = ε₀ c² B.
    sliders: [["n", "Turns times current", 4000, 20000, 500, 16000, "A"], ["g", "Width of the gap", 12, 50, 1, 20, "mm"]],
    curves: [["What the iron does", "stored", (x) => 1.7 * Math.tanh(x / 300) + 1.2566e-6 * x], ["What the coil and gap allow", "heat", (x, p) => (1.2566e-3 * (p.n - x)) / p.g]],
    readout: (p) => {
      let low = 0, high = p.n;
      for (let i = 0; i < 50; i++) {
        const h = (low + high) / 2;
        if (1.7 * Math.tanh(h / 300) + 1.2566e-6 * h < (1.2566e-3 * (p.n - h)) / p.g) low = h;
        else high = h;
      }
      return [["B in the gap", `${f((1.2566e-3 * (p.n - low)) / p.g)} T`], ["Share of the coil's effort spent in the gap", `${f(100 * (1 - low / p.n), 0)}%`]];
    },
  },
  selfalign: {
    x: ["Aligning energy ÷ heat energy", 0, 4], y: ["Magnetization, share of the most there can be", 0, 1.05],
    sliders: [["t", "Temperature ÷ Curie temperature", 0.4, 1.6, 0.05, 0.7, ""], ["b", "Outside field", 0, 0.3, 0.02, 0, ""]],
    curves: [["What heat allows", "motion", (x) => Math.tanh(x)], ["What the neighbors give", "heat", (x, p) => p.t * x - p.b]],
    readout: (p) => {
      let low = 1e-6, high = 1;
      for (let i = 0; i < 50; i++) {
        const m = (low + high) / 2;
        if (Math.tanh((m + p.b) / p.t) > m) low = m;
        else high = m;
      }
      return [["Where they cross", low < 1e-3 ? "only at zero" : `${f(100 * low, 0)}% lined up`]];
    },
  },
  curie: {
    x: ["Temperature ÷ Curie temperature", 0.02, 1.6], y: ["Magnetization", 0, 1.05],
    sliders: [["b", "Outside field", 0, 0.3, 0.02, 0, ""]],
    curves: [["Iron", "motion", (x, p) => {
      let m = 1;
      for (let i = 0; i < 300; i++) m = Math.tanh((m + p.b) / x);
      return m;
    }]],
  },
  spinheat: {
    x: ["Temperature, K", 20, 1400], y: ["Order, and extra heat for each spin (in units of k)", 0, 1.6],
    sliders: [["c", "Curie temperature", 290, 1390, 1, 1043, "K"], ["t", "Temperature to read off", 20, 1400, 10, 900, "K"]],
    curves: [["Share lined up", "motion", (x, p) => spinOrder(x / p.c)], ["Extra heat for one more degree", "heat", (x, p) => spinHeat(x / p.c)]],
    readout: (p) => [["Lined up", `${f(100 * spinOrder(p.t / p.c), 0)}%`], ["Extra heat", `${f(spinHeat(p.t / p.c))} k`]],
  },
  domainwidth: {
    x: ["Width of each stripe, µm", 0.5, 40], y: ["Cost, J for each square meter of slab", 0, 40],
    // Stripes in iron, M = 1.71e6 A/m: the outside field costs 0.1357 µ₀ M² × width on the two faces together.
    sliders: [["l", "Thickness of the slab", 1, 20, 1, 10, "mm"], ["w", "Cost of a wall", 1, 10, 1, 3, "mJ/m²"]],
    curves: [["Field outside", "stored", (x) => 0.4986 * x], ["Walls", "heat", (x, p) => (p.w * p.l) / x], ["Both together", "motion", (x, p) => 0.4986 * x + (p.w * p.l) / x]],
    readout: (p) => [["Best width", `${f(sqrt((p.w * p.l) / 0.4986), 1)} µm`]],
  },
  squash: {
    x: ["Poisson's ratio σ, thinning ÷ stretching", 0, 0.49], y: ["Stiffness ÷ stretching stiffness Y", 0, 4],
    sliders: [["s", "Ratio to read off", 0, 0.49, 0.01, 0.3, ""], ["y", "Stretching stiffness Y", 5, 400, 5, 200, "GPa"]],
    curves: [["Squeezed from all sides", "stored", (x) => 1 / (3 - 6 * x)], ["Sheared", "heat", (x) => 1 / (2 + 2 * x)], ["Stretched with its sides held", "motion", (x) => (1 - x) / ((1 + x) * (1 - 2 * x))]],
    readout: (p) => [["All sides, K", `${f(p.y / (3 - 6 * p.s), 0)} GPa`], ["Shear, μ", `${f(p.y / (2 + 2 * p.s), 0)} GPa`], ["Sides held", `${f((p.y * (1 - p.s)) / ((1 + p.s) * (1 - 2 * p.s)), 0)} GPa`]],
  },
  beam: {
    x: ["Length of the shelf, m", 0.2, 2], y: ["Sag, mm", 0, 40],
    sliders: [["h", "Thickness", 10, 40, 2, 18, "mm"], ["m", "Load in the middle", 5, 50, 5, 20, "kg"]],
    // Simply supported wooden board, 25 cm wide, E = 10 GPa.
    curves: [["Sag", "motion", (x, p) => (1000 * p.m * 9.8 * x ** 3) / (48 * 1e10 * ((0.25 * (p.h / 1000) ** 3) / 12))]],
    readout: (p) => [["Sag at 1 m", `${f((1000 * p.m * 9.8) / (48 * 1e10 * ((0.25 * (p.h / 1000) ** 3) / 12)), 1)} mm`]],
  },
  buckle: {
    x: ["Push on the ends, N", 0, 100], y: ["Bow in the middle, cm", 0, 22],
    // A steel ruler 25 mm wide, Y = 200 GPa, free to turn at its ends. Drawn until the two ends touch.
    sliders: [["l", "Length", 0.3, 0.5, 0.01, 0.4, "m"], ["h", "Thickness", 0.8, 1.2, 0.05, 1, "mm"]],
    curves: [["Ruler", "motion", (x, p) => 100 * p.l * strutBow((x * p.l ** 2) / (PI ** 2 * 0.41667 * p.h ** 3))]],
    readout: (p) => {
      const push = (PI ** 2 * 0.41667 * p.h ** 3) / p.l ** 2;
      return [["Buckles at", `${f(push, 1)} N`], ["Bow when pushed 2% harder", `${f(100 * p.l * strutBow(1.02), 1)} cm`]];
    },
  },
  cubestiff: {
    x: ["Direction of the pull, degrees from the cube's edge", 0, 90], y: ["Stretching stiffness Y, GPa", 0, 280],
    sliders: [["c", "C_xxxx", 50, 250, 1, 168, "GPa"], ["r", "C_xxyy ÷ C_xxxx", 0.2, 0.75, 0.01, 0.72, ""], ["s", "C_xyxy", 10, 120, 1, 75, "GPa"]],
    curves: [["Crystal", "motion", cubeStiffness]],
    readout: (p) => [["Along the edge", `${f(cubeStiffness(0, p), 0)} GPa`], ["Along the face diagonal", `${f(cubeStiffness(45, p), 0)} GPa`]],
  },
  quakeclock: {
    x: ["Distance to the earthquake, km", 0, 500], y: ["Time after the earthquake, s", 0, 210],
    sliders: [["v", "Speed of the squeeze", 5, 8, 0.1, 6, "km/s"], ["s", "Poisson's ratio of the rock", 0.2, 0.35, 0.01, 0.25, ""], ["d", "Distance to read off", 0, 500, 10, 200, "km"]],
    curves: [["Squeeze arrives", "motion", (x, p) => x / p.v], ["Shake arrives", "heat", (x, p) => x / (p.v * shakeRatio(p.s))]],
    readout: (p) => [["Speed of the shake", `${f(p.v * shakeRatio(p.s))} km/s`], ["Squeeze arrives after", `${f(p.d / p.v, 1)} s`], ["Shake comes later by", `${f((p.d / p.v) * (1 / shakeRatio(p.s) - 1), 1)} s`]],
  },
  pullcurve: {
    x: ["Stretch, percent", 0, 1], y: ["Pull on each square mm, N", 0, 600],
    sliders: [["m", "Greatest stretch", 0.05, 1, 0.05, 0.6, "%"], ["s", "Pull at which it starts to slip", 100, 400, 10, 250, "N"], ["h", "Hardening for each percent", 0, 200, 10, 100, "N"]],
    curves: [["Pulling", "motion", (x, p) => (x > p.m ? Infinity : steelPull(x, p))], ["Letting go", "heat", (x, p) => {
      const top = steelPull(p.m, p), y = top - 2000 * (p.m - x);
      return x > p.m || y < 0 ? Infinity : y;
    }]],
    readout: (p) => [["Greatest pull", `${f(steelPull(p.m, p), 0)} N`], ["Stretch that stays", `${f(Math.max(0, p.m - steelPull(p.m, p) / 2000))}%`]],
  },
  puttycreep: {
    x: ["Time, s (the pull lasts from 0 to 20)", -5, 60], y: ["Stretch, percent", 0, 15],
    sliders: [["e", "Springs at once", 0, 4, 0.5, 2, "%"], ["d", "Springs with a delay", 0, 4, 0.5, 3, "%"], ["f", "Flows each second", 0, 0.3, 0.02, 0.1, "%"]],
    curves: [["Soft plastic", "motion", puttyStretch]],
    readout: (p) => [["When you let go", `${f(puttyStretch(20, p), 1)}%`], ["Left forever", `${f(20 * p.f, 1)}%`]],
  },
  bernoulli: {
    x: ["Width of the narrow part, share of the pipe", 0.4, 1], y: ["Pressure in the narrow part, kPa", 0, 105],
    sliders: [["v", "Speed in the wide part", 0.5, 2, 0.1, 1, "m/s"]],
    curves: [["Water", "motion", (x, p) => 100 - 0.5 * p.v ** 2 * (1 / x ** 4 - 1)]],
    readout: (p) => [["Speed at half width", `${f(4 * p.v, 1)} m/s`], ["Pressure there", `${f(100 - 7.5 * p.v ** 2, 1)} kPa`]],
  },
  jetrange: {
    x: ["Depth of the hole below the water surface, m", 0, 2], y: ["Where the jet lands, m from the tank", 0, 2.1],
    sliders: [["h", "Water level above the ground", 0.5, 2, 0.1, 1.6, "m"], ["d", "Depth of your hole", 0, 2, 0.05, 0.4, "m"]],
    curves: [["Jet", "motion", (x, p) => (x > p.h ? Infinity : 2 * sqrt(x * (p.h - x)))]],
    readout: (p) => (p.d > p.h ? [["Your hole", "Below the ground"]] : [["Speed of the jet", `${f(sqrt(2 * 9.8 * p.d), 1)} m/s`], ["Lands", `${f(2 * sqrt(p.d * (p.h - p.d)))} m away`]]),
  },
  spinlift: {
    x: ["Way around the post: 0° front, 90° top, 180° back, 270° bottom", 0, 360], y: ["Pressure, far away = 0", -10, 1.5],
    // Frictionless flow past a cylinder with circulation. Pressure in units of half density times speed squared.
    sliders: [["s", "Extra speed from circling, share of the stream", 0, 1.2, 0.05, 0, "×"]],
    curves: [["Pressure on the surface", "motion", (x, p) => 1 - (2 * sin((x * PI) / 180) + p.s) ** 2]],
    readout: (p) => [["Speed over the top", `${f(2 + p.s)}× the stream`], ["Speed underneath", `${f(2 - p.s)}× the stream`], ["Push along the stream", "0"], ["Push upward", `${f(2 * PI * p.s, 1)} × ½ρV² × its width`]],
  },
  drainwhirl: {
    x: ["Distance from the middle, cm", -10, 10], y: ["Height of the surface, cm", -20, 2],
    sliders: [["v", "Speed of the water 10 cm out", 2, 20, 1, 10, "cm/s"]],
    // Speed goes as 1/r, and the surface sinks by v²/2g.
    curves: [["Water surface", "motion", (x, p) => Math.max(-25, -((p.v * 10) ** 2) / (Math.max(x * x, 1e-6) * 2 * 980))]],
    readout: (p) => [["Speed 1 cm out", `${f((10 * p.v) / 100, 1)} m/s`], ["Dent 2 cm out", `${f((5 * p.v) ** 2 / 1960)} cm`], ["Dent 1 cm out", `${f((10 * p.v) ** 2 / 1960)} cm`]],
  },
  pipe: {
    x: ["Position across the pipe, mm", -5, 5], y: ["Speed of the liquid", 0, 1.05],
    sliders: [["r", "Radius of the pipe", 1, 5, 0.25, 4, "mm"]],
    curves: [["Flow", "motion", (x, p) => (abs(x) < p.r ? (p.r ** 2 - x ** 2) / 25 : 0)]],
    readout: (p) => [["Amount delivered", `${f(100 * (p.r / 5) ** 4, 1)}% of a 5 mm pipe`]],
  },
  wallskin: {
    x: ["Distance from the plate, mm", 0, 30], y: ["Speed, share of the plate's", 0, 1.05],
    sliders: [["t", "Time since the plate started", 1, 60, 1, 5, "s"], ["n", "Stickiness ÷ density (water 1, air 15)", 1, 15, 1, 1, "mm²/s"]],
    // The rest of the bell curve, erfc(x / 2√(νt)), to about 0.001.
    curves: [["Fluid", "motion", (x, p) => {
      const z = x / (2 * sqrt(p.n * p.t));
      return (1 + 0.278393 * z + 0.230389 * z * z + 0.000972 * z ** 3 + 0.078108 * z ** 4) ** -4;
    }]],
    readout: (p) => [["Half the plate's speed at", `${f(0.954 * sqrt(p.n * p.t), 1)} mm`], ["After four times as long, at", `${f(1.908 * sqrt(p.n * p.t), 1)} mm`]],
  },
  postdrag: {
    x: ["Reynolds number, as a power of ten", -1, 7], y: ["Drag number C, as a power of ten", -1, 2],
    sliders: [["s", "Reynolds number: ten to the power of", -1, 7, 0.1, 2, ""]],
    curves: [["Smooth round post", "motion", postDrag]],
    readout: (p) => [
      ["Reynolds number", p.s < 1 ? f(10 ** p.s, 1) : Number((10 ** p.s).toPrecision(2)).toLocaleString("en-US")], ["Drag number C", f(10 ** postDrag(p.s), 1)],
      ["Behind the post", p.s < 0.7 ? "Closes smoothly" : p.s < 1.67 ? "Two whirls that stay" : p.s < 2.4 ? "A neat street of whirls" : p.s < 5.4 ? "A wide, ragged wake" : "A turbulent wake, narrower at first"],
    ],
  },
  gravclock: {
    x: ["Height above the ground, thousand km", 0, 36], y: ["Gained each day, microseconds", 0, 60],
    sliders: [["h", "Height to read off", 0, 36, 1, 20, "thousand km"]],
    curves: [["Clock held at that height", "motion", (x) => 60.1 * (1 - 6.371 / (6.371 + x))]],
    readout: (p) => [["Gains", `${f(60.1 * (1 - 6.371 / (6.371 + p.h)), 0)} µs a day`]],
  },
  bugcircle: {
    x: ["Radius the bug measures along the ground", 0, 20], y: ["Distance around the circle", 0, 130],
    sliders: [["b", "Radius of the ball", 4, 20, 0.5, 6.5, ""], ["r", "Radius of the bug's circle", 1, 20, 0.5, 5, ""]],
    curves: [["Table", "stored", (x) => 2 * PI * x], ["Ball", "motion", (x, p) => (x > PI * p.b ? Infinity : 2 * PI * p.b * sin(x / p.b))], ["Saddle", "heat", (x, p) => 2 * PI * p.b * Math.sinh(x / p.b)]],
    readout: (p) => [["Around ÷ radius on a table", "6.28"], ["On the ball", p.r > PI * p.b ? "Past the far side" : f((2 * PI * p.b * sin(p.r / p.b)) / p.r)], ["On the saddle", f((2 * PI * p.b * Math.sinh(p.r / p.b)) / p.r)]],
  },
  ownclock: {
    x: ["Height of the throw, m", 0, 20], y: ["Extra time on the ball's clock, units of 10⁻¹⁶ s", -14, 14],
    sliders: [["t", "Time until you catch it", 1, 3, 0.1, 2, "s"], ["h", "Height of your throw", 0, 20, 0.1, 2, "m"]],
    // Gained from height minus lost from speed, for a parabola of height h: T (2gh/3 − 8h²/3T²) / c².
    curves: [["Ball's clock, compared with yours", "motion", (x, p) => ownClock(x, p.t)]],
    readout: (p) => [["Your throw", `${f(ownClock(p.h, p.t), 1)}`], ["Most possible", `${f(ownClock((9.8 * p.t ** 2) / 8, p.t), 1)}`], ["At a height of", `${f((9.8 * p.t ** 2) / 8, 1)} m`]],
  },
  redlamp: {
    x: ["Place on the screen", -10, 10], y: ["Electrons arriving, most with one hole alone = 1", 0, 4.2],
    sliders: [["l", "Wavelength of the lamp", 0.5, 12, 0.5, 0.5, "× the distance between the holes"]],
    // Every electron meets one photon, which flies off in any direction equally: the stripes shrink by sin(kd)/(kd).
    curves: [["With the lamp", "motion", (x, p) => holeHill(x, -1) + holeHill(x, 1) + ((p.l * sin((2 * PI) / p.l)) / (2 * PI)) * holeMix(x)], ["In the dark", "stored", (x) => holeHill(x, -1) + holeHill(x, 1) + holeMix(x)]],
    readout: (p) => [["Flash looks about as wide as", `${f(p.l, 1)}× the distance between the holes`], ["Stripes left", `${f(100 * abs((p.l * sin((2 * PI) / p.l)) / (2 * PI)), 0)}%`]],
  },
  packetrun: {
    x: ["Position", -6, 30], y: ["Wave", -1.1, 1.1],
    sliders: [["t", "Time", 0, 6, 0.1, 0, ""], ["w", "Width at the start", 0.5, 3, 0.1, 1.5, ""]],
    // Free particle in units where ħ = m = 1, with average momentum 4. s = t / (2 w²) says how far it has spread.
    curves: [["Wave", "motion", (x, p) => {
      const s = p.t / (2 * p.w ** 2), u = (x - 4 * p.t) ** 2 / (4 * p.w ** 2 * (1 + s * s));
      return (1 + s * s) ** -0.25 * exp(-u) * cos(4 * x - 8 * p.t + s * u - Math.atan(s) / 2);
    }], ["Length of the arrow", "heat", (x, p) => {
      const s = p.t / (2 * p.w ** 2);
      return (1 + s * s) ** -0.25 * exp(-((x - 4 * p.t) ** 2) / (4 * p.w ** 2 * (1 + s * s)));
    }]],
    readout: (p) => [["Middle of the packet at", f(4 * p.t, 1)], ["Width now", f(p.w * sqrt(1 + (p.t / (2 * p.w ** 2)) ** 2), 1)], ["Spread in speed", f(1 / (2 * p.w))]],
  },
  flashcount: {
    x: ["Place on the screen", -10, 10], y: ["Electrons arriving, most with one hole alone = 1", 0, 4.2],
    sliders: [["s", "Flashes that reach the wrong detector", 0, 50, 1, 5, "%"]],
    // Amplitudes a and b for the light to reach the near and the far detector, in step, with a² + b² = 1.
    curves: [["Total", "ink", (x, p) => holeHill(x, -1) + holeHill(x, 1) + 2 * sqrt((p.s / 100) * (1 - p.s / 100)) * holeMix(x)], ["Flash in detector 1", "stored", (x, p) => (1 - p.s / 100) * holeHill(x, 1) + (p.s / 100) * holeHill(x, -1) + sqrt((p.s / 100) * (1 - p.s / 100)) * holeMix(x)], ["Flash in detector 2", "heat", (x, p) => (1 - p.s / 100) * holeHill(x, -1) + (p.s / 100) * holeHill(x, 1) + sqrt((p.s / 100) * (1 - p.s / 100)) * holeMix(x)]],
    readout: (p) => [["Amplitude a, near detector", f(sqrt(1 - p.s / 100))], ["Amplitude b, far detector", f(sqrt(p.s / 100))], ["Stripes left", `${f(200 * sqrt((p.s / 100) * (1 - p.s / 100)), 0)}%`]],
  },
  neutronglow: {
    x: ["Direction, degrees", -60, 60], y: ["Neutrons counted, all atoms in step = 1", 0, 1.05],
    sliders: [["s", "Neutrons that flip their spin", 0, 100, 5, 0, "%"], ["n", "Atoms in the row", 3, 30, 1, 10, ""]],
    // Atoms two wavelengths apart. No flip: amplitudes add, up to n². Flip: chances add, n.
    curves: [["All neutrons", "motion", (x, p) => (1 - p.s / 100) * slits(p.n, 4 * PI * sin((x * PI) / 180)) + p.s / 100 / p.n], ["Those that flipped", "heat", (_x, p) => p.s / 100 / p.n]],
    readout: (p) => [["In a beam, no flip", `${f((1 - p.s / 100) * p.n ** 2, 0)}× one atom`], ["Everywhere, flipped", `${f((p.s / 100) * p.n, 1)}× one atom`]],
  },
  twins: {
    x: ["Angle at which one of them comes out, degrees", 45, 135], y: ["Hits on the counter, one kind alone at 90° = 1", 0, 16.5],
    sliders: [["e", "Electric push, compared with the speed", 0, 3, 0.1, 0, ""], ["a", "Angle to read off", 45, 135, 5, 90, "°"]],
    // Coulomb scattering seen from the center of mass: two particles, either of which may hit the counter.
    curves: [["Two different kinds", "stored", (x) => twinHits(x, 0, 0)], ["Twins that add", "motion", (x, p) => twinHits(x, p.e, 1)], ["Twins that subtract", "heat", (x, p) => twinHits(x, p.e, -1)]],
    readout: (p) => [["Different kinds", f(twinHits(p.a, 0, 0))], ["Twins that add", f(twinHits(p.a, p.e, 1))], ["Twins that subtract", f(twinHits(p.a, p.e, -1))]],
  },
  arrows: {
    x: ["Difference between the two paths, degrees", 0, 720], y: ["Chance", 0, 4.2],
    sliders: [["b", "Strength of the second path", 0, 1, 0.1, 1, ""]],
    curves: [["Paths cannot be told apart", "motion", (x, p) => 1 + p.b ** 2 + 2 * p.b * cos((x * PI) / 180)], ["Paths can be told apart", "heat", (_x, p) => 1 + p.b ** 2]],
  },
  crowd: {
    x: ["Particles already in that state", 0, 20], y: ["How likely one more is to join", 0, 22],
    sliders: [["n", "Number to read off", 0, 20, 1, 5, ""]],
    curves: [["Bosons, such as photons", "motion", (x) => x + 1], ["Ordinary objects", "stored", () => 1]],
    readout: (p) => [["Bosons", `${p.n + 1}× as likely`], ["Electrons", p.n > 0 ? "Not at all" : "Free to enter"]],
  },
  photoncount: {
    x: ["Frequency, millions of millions per second", 0, 60], y: ["Photons in one state, on average", 0, 6],
    sliders: [["t", "Temperature", 100, 1500, 50, 300, "K"], ["v", "Frequency to read off", 1, 60, 1, 10, "millions of millions per second"]],
    // h f/k is 47.99 kelvin for each 10¹² per second.
    curves: [["Bosons, and measurement", "motion", (x, p) => 1 / (exp((47.99 * x) / p.t) - 1)], ["Old theory, kT for each state", "heat", (x, p) => p.t / (47.99 * x)]],
    readout: (p) => {
      const z = (47.99 * p.v) / p.t, n = 1 / (exp(z) - 1), show = (v: number) => (v < 0.001 ? "less than 0.001" : f(v, v < 0.1 ? 3 : 1));
      return [["Photons there", show(n)], ["Old theory", show(1 / z)], ["One photon costs", `${f(z, 1)} × kT`]];
    },
  },
  halfamp: {
    x: ["Tilt of the machine, degrees", 0, 720], y: ["Amplitude", -1.1, 1.1],
    sliders: [["a", "Tilt to read off", 0, 720, 15, 90, "°"]],
    curves: [["Amplitude for up", "motion", (x) => cos((x * PI) / 360)], ["Amplitude for down", "heat", (x) => -sin((x * PI) / 360)]],
    readout: (p) => [["Amplitude for up", f(cos((p.a * PI) / 360))], ["Chance of up", `${f(100 * cos((p.a * PI) / 360) ** 2, 0)}%`]],
  },
  fullturn: {
    x: ["Turn given to one half of the beam, degrees", 0, 1440], y: ["Neutrons counted, most possible = 1", 0, 1.05],
    sliders: [["s", "Neutrons that keep step", 10, 100, 5, 100, "%"], ["a", "Turn to read off", 0, 1440, 90, 360, "°"]],
    curves: [["Counter", "motion", (x, p) => (1 + (p.s / 100) * cos((x * PI) / 360)) / 2]],
    readout: (p) => [["Counted there", `${f(50 * (1 + (p.s / 100) * cos((p.a * PI) / 360)), 0)}%`]],
  },
  threebeams: {
    x: ["Tilt of the middle machine, degrees", 0, 180], y: ["Share of the atoms that end in the counter", 0, 1.05],
    sliders: [["u", "Upper beam (1 open, 0 shut)", 0, 1, 1, 1, ""], ["m", "Middle beam (1 open, 0 shut)", 0, 1, 1, 0, ""], ["d", "Lower beam (1 open, 0 shut)", 0, 1, 1, 0, ""], ["e", "Count at the end (1 up, 2 middle, 3 down)", 1, 3, 1, 2, ""]],
    curves: [["Nothing records the way", "motion", (x, p) => beamWays(x, p).reduce((a, b) => a + b) ** 2], ["Something records the way", "heat", (x, p) => beamWays(x, p).reduce((a, b) => a + b * b, 0)]],
    readout: (p) => [["At 90°, no record", `${f(100 * beamWays(90, p).reduce((a, b) => a + b) ** 2, 1)}%`], ["At 90°, with a record", `${f(100 * beamWays(90, p).reduce((a, b) => a + b * b, 0), 1)}%`]],
  },
  spinhalf: {
    x: ["Angle between the two magnets, degrees", 0, 360], y: ["Chance of coming out “up” again", 0, 1.05],
    sliders: [["a", "Angle to read off", 0, 360, 15, 90, "°"]],
    curves: [["Electron", "motion", (x) => cos((x * PI) / 360) ** 2]],
    readout: (p) => [["Up", `${f(100 * cos((p.a * PI) / 360) ** 2, 0)}%`], ["Down", `${f(100 * sin((p.a * PI) / 360) ** 2, 0)}%`]],
  },
  spinone: {
    x: ["Angle between the two magnets, degrees", 0, 180], y: ["Chance", 0, 1.05],
    sliders: [["a", "Angle to read off", 0, 180, 15, 90, "°"]],
    curves: [["Up again", "motion", (x) => ((1 + cos((x * PI) / 180)) / 2) ** 2], ["Middle", "stored", (x) => sin((x * PI) / 180) ** 2 / 2], ["Down", "heat", (x) => ((1 - cos((x * PI) / 180)) / 2) ** 2]],
    readout: (p) => {
      const c = cos((p.a * PI) / 180);
      return [["Up", `${f(25 * (1 + c) ** 2, 0)}%`], ["Middle", `${f(50 * (1 - c * c) + 1e-9, 0)}%`], ["Down", `${f(25 * (1 - c) ** 2, 0)}%`]];
    },
  },
  twohands: {
    x: ["Time, millionths of a billionth of a second", 0, 10], y: ["Chance of finding the even mixture", 0, 1.05],
    sliders: [["e", "Difference between the two energies", 0, 4, 0.1, 2, "eV"], ["s", "Share of the higher energy", 0, 100, 5, 50, "%"]],
    curves: [["Atom", "motion", (x, p) => 0.5 + sqrt((p.s / 100) * (1 - p.s / 100)) * cos((p.e * x) / 0.6582)]],
    readout: (p) => [["One full beat", p.e * p.s * (100 - p.s) === 0 ? "never, nothing changes" : `${f(4.1357 / p.e)} × 10⁻¹⁵ s`]],
  },
  hillstep: {
    // An electron with 2 eV meets a step at x = 0, thrown-back part included.
    x: ["Position, nanometers (the step is at 0)", -2, 2], y: ["Wave at one moment", -2.3, 2.3],
    sliders: [["v", "Height of the step", 0, 4, 0.1, 1, "eV"]],
    curves: [["Electron with 2 eV", "motion", (x, p) => {
      const k = 5.123 * sqrt(2), q = 5.123 * sqrt(abs(2 - p.v)), turn = Math.atan(q / k);
      if (p.v < 2) return ((2 * k) / (k + q)) * cos((x < 0 ? k : q) * x);
      return x < 0 ? 2 * cos(k * x + turn) : 2 * cos(turn) * exp(-q * x);
    }]],
    readout: (p) => {
      const q = 5.123 * sqrt(abs(2 - p.v));
      if (q < 1e-6) return [["Kinetic energy on top", "0.00 eV"], ["Wavelength on top", "endless"]];
      return p.v < 2 ? [["Kinetic energy on top", `${f(2 - p.v)} eV`], ["Wavelength on top", `${f((2 * PI) / q)} nm`]] : [["Short of the top by", `${f(p.v - 2)} eV`], ["Wave falls to 37% in", `${f(1 / q)} nm`]];
    },
  },
  muonturn: {
    // Muons live 2.197 microseconds and turn 135.54 million times a second per tesla. One third is a typical lopsidedness of the decay.
    x: ["Time since the muon stopped, millionths of a second", 0, 8], y: ["Clicks in the counter", 0, 1.4],
    sliders: [["b", "Magnetic field", 0, 10, 0.5, 5, "thousandths of a tesla"]],
    curves: [["Muons still left", "ink", (x) => exp(-x / 2.197)], ["Counter", "motion", (x, p) => exp(-x / 2.197) * (1 + cos(2 * PI * 0.13554 * p.b * x) / 3)]],
    readout: (p) => [["One full turn takes", p.b === 0 ? "forever" : `${f(1 / (0.13554 * p.b))} millionths of a second`]],
  },
  ammoniafield: {
    // Dipole moment 4.9e-30 C m, so 1 million V/m is worth 0.3058 ten-thousandths of an eV.
    x: ["Electric field, million volts per meter", 0, 5], y: ["Energy above E₀, ten-thousandths of an eV", -2.2, 2.2],
    sliders: [["g", "Rhythm of the flipping without a field", 0, 60, 2, 24, "GHz"], ["r", "Field to read off", 0, 5, 0.1, 1, "million V/m"]],
    curves: [["Stuck on the costly side", "stored", (x) => 0.3058 * x], ["Stuck on the cheap side", "ink", (x) => -0.3058 * x], ["State I", "heat", (x, p) => Math.hypot(0.020678 * p.g, 0.3058 * x)], ["State II", "motion", (x, p) => -Math.hypot(0.020678 * p.g, 0.3058 * x)]],
    readout: (p) => [["Gap between I and II there", `${f(2 * 24.18 * Math.hypot(0.020678 * p.g, 0.3058 * p.r), 1)} GHz`]],
  },
  boxtuning: {
    x: ["How far the box is out of tune, kHz", -25, 25], y: ["Chance to flip, compared with perfect tuning", 0, 1.05],
    sliders: [["t", "Time in the box", 0.04, 0.5, 0.02, 0.2, "thousandths of a second"]],
    curves: [["Molecules", "motion", (x, p) => (abs(x) < 1e-6 ? 1 : (sin(PI * x * p.t) / (PI * x * p.t)) ** 2)]],
    readout: (p) => [["First zero at", `${f(1 / p.t, 1)} kHz`], ["Compared with 24 GHz", `1 part in ${f(24 * p.t, 1)} million`]],
  },
  tunnel: {
    x: ["Thickness of the barrier, nanometers", 0, 1], y: ["Chance of getting through", 0, 1.05],
    sliders: [["h", "Height of barrier above the electron's energy", 0.2, 5, 0.2, 1, "eV"]],
    curves: [["Electron", "motion", (x, p) => exp(-2 * 5.123 * sqrt(p.h) * x)]],
    readout: (p) => [["Falls tenfold every", `${f(Math.LN10 / (2 * 5.123 * sqrt(p.h)), 3)} nm`]],
  },
  flip: {
    x: ["Time", 0, 10], y: ["Chance", 0, 1.05],
    sliders: [["a", "Strength of the link between the states", 0.1, 1, 0.1, 0.4, ""], ["d", "Difference in energy", 0, 2, 0.1, 0, ""]],
    curves: [["Still in state 1", "motion", (x, p) => 1 - (4 * p.a ** 2 / (4 * p.a ** 2 + p.d ** 2)) * sin((sqrt(4 * p.a ** 2 + p.d ** 2) * x) / 2) ** 2], ["Now in state 2", "heat", (x, p) => (4 * p.a ** 2 / (4 * p.a ** 2 + p.d ** 2)) * sin((sqrt(4 * p.a ** 2 + p.d ** 2) * x) / 2) ** 2]],
    readout: (p) => [["Most that ever changes over", `${f((400 * p.a ** 2) / (4 * p.a ** 2 + p.d ** 2), 0)}%`]],
  },
  levels: {
    x: ["Difference between the two states", -4, 4], y: ["Energy", -3, 3],
    sliders: [["a", "Strength of the link", 0, 1.5, 0.1, 0.6, ""]],
    curves: [["Upper level", "heat", (x, p) => sqrt((x / 2) ** 2 + p.a ** 2)], ["Lower level", "motion", (x, p) => -sqrt((x / 2) ** 2 + p.a ** 2)]],
    readout: (p) => [["Smallest gap", f(2 * p.a)]],
  },
  ionbond: {
    x: ["Distance between the two protons, nanometers", 0.05, 0.4], y: ["Energy, compared with a hydrogen atom and a far proton, eV", -4, 10],
    sliders: [["s", "Strength of the link, compared with the real one", 0, 100, 5, 100, "%"], ["r", "Distance to read off", 0.05, 0.4, 0.002, 0.106, "nm"]],
    curves: [["Subtracted mixture", "heat", (x, p) => ionAt(ION_MIDDLE, x) + (p.s / 100) * ionAt(ION_LINK, x)], ["Added mixture", "motion", (x, p) => ionAt(ION_MIDDLE, x) - (p.s / 100) * ionAt(ION_LINK, x)]],
    readout: (p) => [["Added mixture there", `${f(ionAt(ION_MIDDLE, p.r) - (p.s / 100) * ionAt(ION_LINK, p.r))} eV`], ["Subtracted mixture there", `${f(ionAt(ION_MIDDLE, p.r) + (p.s / 100) * ionAt(ION_LINK, p.r))} eV`]],
  },
  tiltfield: {
    // An electron turns 28.025 times in a billionth of a second per tesla.
    x: ["Time, billionths of a second", 0, 100], y: ["Chance", 0, 1.05],
    sliders: [["t", "Angle between the field and up", 0, 90, 5, 90, "°"], ["b", "Strength of the field", 0, 2, 0.1, 1, "thousandths of a tesla"]],
    curves: [["Found up", "motion", (x, p) => 1 - (sin((p.t * PI) / 180) * sin(PI * 0.028025 * p.b * x)) ** 2], ["Found down", "heat", (x, p) => (sin((p.t * PI) / 180) * sin(PI * 0.028025 * p.b * x)) ** 2]],
    readout: (p) => [["One full turn takes", p.b === 0 ? "forever" : `${f(1 / (0.028025 * p.b), 1)} billionths of a second`], ["Greatest chance of down", `${f(p.b === 0 ? 0 : 100 * sin((p.t * PI) / 180) ** 2, 0)}%`]],
  },
  kaonmix: {
    // The long-lived kind lives 571 times as long as the short-lived kind. Measured drift: 0.474 radians in one short lifetime.
    x: ["Time, in lifetimes of the short-lived kind", 0, 15], y: ["Chance", 0, 1.05],
    sliders: [["d", "Angle by which the two hands drift apart in one short lifetime", 0, 6, 0.01, 0.47, "radians"]],
    curves: [["Found as a K", "motion", (x, p) => (exp(-x) + exp(-x / 571) + 2 * exp((-x * (1 + 1 / 571)) / 2) * cos(p.d * x)) / 4], ["Found as an anti-K", "heat", (x, p) => (exp(-x) + exp(-x / 571) - 2 * exp((-x * (1 + 1 / 571)) / 2) * cos(p.d * x)) / 4], ["Not yet decayed", "ink", (x) => (exp(-x) + exp(-x / 571)) / 2]],
    readout: (p) => [["The two hands meet again after", p.d === 0 ? "never, they stay together" : `${f((2 * PI) / p.d, 1)} short lifetimes`]],
  },
  spinpair: {
    // Upper mixed level of hydrogen, x = B / 0.0507 T.
    x: ["Magnetic field, tesla", 0, 0.3], y: ["Chance in the upper mixed state", 0, 1.05],
    sliders: [["b", "Field to read off", 0, 0.3, 0.01, 0.05, "T"]],
    curves: [["Electron up, proton down", "motion", (x) => (1 + x / Math.hypot(x, 0.0507)) / 2], ["Electron down, proton up", "heat", (x) => (1 - x / Math.hypot(x, 0.0507)) / 2]],
    readout: (p) => [["Electron up, proton down", `${f(50 * (1 + p.b / Math.hypot(p.b, 0.0507)), 1)}%`], ["Electron down, proton up", `${f(50 * (1 - p.b / Math.hypot(p.b, 0.0507)), 1)}%`]],
  },
  zeeman: {
    x: ["Magnetic field, tesla", 0, 0.2], y: ["Energy, in units of the natural gap", -2.4, 2.4],
    sliders: [["b", "Field to read off", 0, 0.2, 0.01, 0.05, "T"]],
    // Breit-Rabi levels of hydrogen, x = B / 0.0507 T, small nuclear term left out.
    curves: [["Both up", "motion", (x) => 0.25 + x / 0.0507 / 2], ["Both down", "stored", (x) => 0.25 - x / 0.0507 / 2], ["Mixed, high", "heat", (x) => -0.25 + sqrt(1 + (x / 0.0507) ** 2) / 2], ["Mixed, low", "ink", (x) => -0.25 - sqrt(1 + (x / 0.0507) ** 2) / 2]],
    readout: (p) => [["Gap between the mixed pair", `${f(1420.4 * sqrt(1 + (p.b / 0.0507) ** 2), 0)} MHz`]],
  },
  band: {
    x: ["Wave number × spacing", -PI, PI], y: ["Energy", -2.2, 2.2],
    sliders: [["a", "Ease of hopping to the next atom", 0.1, 1, 0.1, 0.6, ""]],
    curves: [["Electron in a crystal", "motion", (x, p) => -2 * p.a * cos(x)]],
    readout: (p) => [["Width of the band", f(4 * p.a, 1)]],
  },
  hopspread: {
    // An electron let go at atom 0: the amplitude at atom n is a Bessel function of 2At/ħ.
    x: ["Atom", -12, 12], y: ["Chance of finding the electron there", 0, 1.05],
    sliders: [["t", "Time, in units of ħ/A", 0, 4.5, 0.1, 0, ""]],
    curves: [["Electron", "motion", (x, p) => bessel(abs(Math.round(x)), 2 * p.t) ** 2]],
    readout: (p) => [["Typical distance from the start", `${f(sqrt(2) * p.t, 1)} atoms`], ["Chance it is still at the start", `${f(100 * bessel(0, 2 * p.t) ** 2, 0)}%`]],
  },
  bandspeed: {
    // Atoms 0.3 nm apart. Speed 2Ab/ħ × sin kb, mass ħ²/(2Ab² cos kb).
    x: ["Wave number × spacing", -PI, PI], y: ["Energy in eV, speed in 1,000 km/s", -2.1, 2.1],
    sliders: [["a", "Link A to the next atom", 0.2, 1, 0.1, 1, "eV"], ["k", "Wave number × spacing to read off", -3.1, 3.1, 0.1, 0.3, ""]],
    curves: [["Energy above E₀", "motion", (x, p) => -2 * p.a * cos(x)], ["Speed", "heat", (x, p) => 0.9116 * p.a * sin(x)]],
    readout: (p) => [["Speed there", `${f(911.6 * p.a * sin(p.k), 0)} km/s`], ["It reacts to a push as if its mass were", `${f(0.4233 / (p.a * cos(p.k)), 1)} × a free electron's`]],
  },
  bandsmeet: {
    // A sketch: two atomic levels at −3 and +3 eV, with links that grow as the atoms come closer.
    x: ["Distance between the atoms, nm", 0.2, 0.9], y: ["Energy, eV", -7, 10],
    sliders: [["d", "Distance to read off", 0.2, 0.9, 0.01, 0.5, "nm"]],
    curves: [
      ["Upper band, top", "heat", (x) => 3 + 6 * exp((0.2 - x) / 0.12)], ["Upper band, bottom", "heat", (x) => 3 - 6 * exp((0.2 - x) / 0.12)],
      ["Lower band, top", "motion", (x) => -3 + 2 * exp((0.2 - x) / 0.12)], ["Lower band, bottom", "motion", (x) => -3 - 2 * exp((0.2 - x) / 0.12)],
    ],
    readout: (p) => {
      const gap = 6 - 8 * exp((0.2 - p.d) / 0.12);
      return [["Gap between the bands", gap > 0 ? `${f(gap, 1)} eV` : "none, they overlap"]];
    },
  },
  oddatom: {
    x: ["Wave number × spacing", 0, PI], y: ["Share of the electrons", 0, 1.05],
    sliders: [["f", "Oddness F of the atom, compared with the link A", 0.1, 5, 0.1, 1, ""], ["k", "Wave number × spacing to read off", 0.1, 3, 0.1, 1.5, ""]],
    curves: [["Go on", "motion", (x, p) => (2 * sin(x)) ** 2 / (p.f ** 2 + (2 * sin(x)) ** 2)], ["Thrown back", "heat", (x, p) => p.f ** 2 / (p.f ** 2 + (2 * sin(x)) ** 2)]],
    readout: (p) => {
      const back = (100 * p.f ** 2) / (p.f ** 2 + (2 * sin(p.k)) ** 2);
      return [["Thrown back there", `${f(back, 0)}%`], ["Go on there", `${f(100 - back, 0)}%`]];
    },
  },
  trapped: {
    // Bound state at an atom that is F lower. The amplitude falls by e^(−κb) at each atom, with sinh κb = F/2A.
    x: ["Atom (the odd one is 0)", -10, 10], y: ["Chance of finding the electron there", 0, 1.05],
    sliders: [["f", "How much lower the odd atom is, compared with the link A", 0.1, 5, 0.1, 1, ""]],
    curves: [["Electron", "motion", (x, p) => (p.f / Math.hypot(2, p.f)) * exp(-2 * abs(Math.round(x)) * Math.asinh(p.f / 2))]],
    readout: (p) => [["On the odd atom", `${f((100 * p.f) / Math.hypot(2, p.f), 0)}%`], ["Energy below the band", `${f(Math.hypot(2, p.f) - 2)} A`]],
  },
  carriers: {
    x: ["Temperature, °C", -50, 150], y: ["Free charges, compared with 150 °C", 0, 1.05],
    sliders: [["g", "Energy gap", 0.3, 1.5, 0.1, 1.1, "eV"]],
    curves: [["Pure crystal", "motion", (x, p) => ((x + 273) / 423) ** 1.5 * exp((-p.g / (2 * 8.617e-5)) * (1 / (x + 273) - 1 / 423))]],
  },
  diode: {
    x: ["Voltage, V", -0.3, 0.7], y: ["Current, mA", -10, 100],
    sliders: [["t", "Temperature", 250, 350, 10, 300, "K"]],
    curves: [["Diode", "motion", (x, p) => 1e-9 * (p.t / 300) ** 3 * exp((-1.12 / 8.617e-5) * (1 / p.t - 1 / 300)) * (exp(x / (8.617e-5 * p.t)) - 1)]],
    readout: () => [["Backward", "Almost nothing"]],
  },
  dopedpairs: {
    // Donors minus acceptors = x, and electrons × holes = p.i².
    x: ["Donor atoms added (below zero: acceptor atoms)", -10, 10], y: ["Free charges in the same volume", 0, 12],
    sliders: [["i", "Electrons in the pure crystal, set by warmth", 0.5, 4, 0.5, 1, ""], ["d", "Donors to read off", -10, 10, 0.5, 0, ""]],
    curves: [["Electrons", "motion", (x, p) => x / 2 + Math.hypot(x / 2, p.i)], ["Holes", "heat", (x, p) => -x / 2 + Math.hypot(x / 2, p.i)]],
    readout: (p) => [["Electrons", f(p.d / 2 + Math.hypot(p.d / 2, p.i))], ["Holes", f(-p.d / 2 + Math.hypot(p.d / 2, p.i))], ["Electrons × holes", f(p.i ** 2)]],
  },
  chargehill: {
    // A hill of 0.7 V at 300 K, sketched as a smooth step that gets wider as it gets higher.
    x: ["Place (p on the left, n on the right)", -5, 5], y: ["Energy of a hole, eV", -0.1, 1],
    sliders: [["v", "Voltage on the p side", -0.2, 0.2, 0.02, 0, "V"]],
    curves: [["Hole", "heat", (x, p) => ((0.7 - p.v) * (1 + Math.tanh(x / sqrt((0.7 - p.v) / 0.7)))) / 2]],
    readout: (p) => {
      const up = exp(p.v / 0.025852);
      return [["Height of the hill", `${f(0.7 - p.v)} eV`], ["Holes that get up, compared with 0 V", up < 1 ? f(up, 4) : f(up, 0)], ["Holes that roll down", "1, always"]];
    },
  },
  thinbase: {
    // Diffusion with loss across a base of thickness w: 1/cosh(w) arrives.
    x: ["Thickness of the base, compared with how far an electron wanders before it is lost", 0, 3], y: ["Electrons that get across, %", 0, 105],
    sliders: [["w", "Thickness to read off", 0.05, 2, 0.01, 1, ""]],
    curves: [["Electrons", "motion", (x) => 100 / Math.cosh(x)]],
    readout: (p) => {
      const gain = 1 / (Math.cosh(p.w) - 1);
      return [["Get across", `${f(100 / Math.cosh(p.w), 1)}%`], ["For each one lost, this many get across", f(gain, gain < 10 ? 1 : 0)]];
    },
  },
  spinripple: {
    x: ["Wave number × spacing", -PI, PI], y: ["Energy above the magnet with all spins up", 0, 4.2],
    sliders: [["a", "Strength A of the trading", 0.2, 1, 0.1, 1, ""], ["w", "Wavelength to read off", 2, 40, 1, 10, "atoms"]],
    curves: [["Turned spin", "motion", (x, p) => 2 * p.a * (1 - cos(x))], ["Free particle, for comparison", "stored", (x, p) => p.a * x * x]],
    readout: (p) => [["Energy at this wavelength", f(2 * p.a * (1 - cos((2 * PI) / p.w)), 3)], ["A turned spin held at one atom", f(2 * p.a, 1)]],
  },
  ringlevels: {
    // The levels of a ring are the heights of the corners of a polygon that stands on one corner, in a circle of radius 2A.
    x: ["Width of the drawing", -5, 5], y: ["Energy above E₀, in units of A", -2.3, 2.3],
    sliders: [["n", "Atoms in the ring", 3, 10, 1, 6, ""]],
    curves: [["Upper side of the ring", "heat", (x, p) => ringSide(p.n, x)[1]], ["Lower side of the ring", "motion", (x, p) => ringSide(p.n, x)[0]]],
    readout: (p) => {
      const all = Array.from({ length: p.n }, (_, s) => -2 * cos((2 * PI * s) / p.n)).sort((a, b) => a - b), pairs = Math.floor(p.n / 2);
      let total = 0;
      for (let i = 0; i < p.n; i++) total -= all[Math.floor(i / 2)];
      const top = all[Math.floor((p.n - 1) / 2)], places = 2 * all.filter((e) => abs(e - top) < 1e-6).length, below = 2 * all.filter((e) => e < top - 1e-6).length;
      return [["One electron for each atom lowers the energy by", `${f(total, 1)} A`], [`${pairs} separate double bond${pairs > 1 ? "s" : ""}`, `${2 * pairs} A`], ["Electrons in the highest level used", `${p.n - below} of ${places}`]];
    },
  },
  chainlevels: {
    x: ["Level, counted from the lowest", 0.5, 12.5], y: ["Energy above E₀, in units of A", -2.1, 2.1],
    sliders: [["n", "Carbon atoms in the chain", 2, 12, 2, 4, ""]],
    curves: [["Levels", "motion", (x, p) => (Math.round(x) > p.n ? Infinity : -2 * cos((PI * Math.max(1, Math.round(x))) / (p.n + 1)))]],
    readout: (p) => {
      const level = (s: number) => -2 * cos((PI * s) / (p.n + 1));
      let total = 0;
      for (let s = 1; s <= p.n / 2; s++) total -= 2 * level(s);
      return [["Filled levels", String(p.n / 2)], ["Gap up to the next level", `${f(-2 * level(p.n / 2))} A`], ["Gained over separate double bonds", `${f(total - p.n)} A`]];
    },
  },
  well: {
    x: ["Position in the box", 0, 1], y: ["Wave and chance", -1.1, 1.1],
    sliders: [["n", "State", 1, 6, 1, 1, ""]],
    curves: [["Wave", "motion", (x, p) => sin(p.n * PI * x)], ["Chance of finding it there", "heat", (x, p) => sin(p.n * PI * x) ** 2]],
    readout: (p) => [["Energy, compared with the lowest", `${p.n * p.n}×`]],
  },
  finegrid: {
    // Row of atoms with the hopping strength 1/b² in units of ħ²/2m, against free space.
    x: ["Wave number k, how fast the arrow turns along the line", 0, 4], y: ["Energy, in units of ħ²/2m", 0, 16],
    sliders: [["b", "Distance between neighbors", 0.05, 0.75, 0.05, 0.75, ""]],
    curves: [["Row of atoms", "motion", (x, p) => (2 / p.b ** 2) * (1 - cos(x * p.b))], ["No atoms, k²", "stored", (x) => x * x]],
    readout: (p) => [["Row, at k = 3", f((2 / p.b ** 2) * (1 - cos(3 * p.b)))], ["No atoms, at k = 3", "9.00"]],
  },
  twobells: {
    x: ["Place, or momentum, both measured from the average", -5, 5], y: ["Chance", 0, 1.7],
    sliders: [["w", "Spread in place", 0.3, 2, 0.1, 1, ""]],
    // Smoothest packet, in units where ħ = 1: the spread in momentum is 1/(2w).
    curves: [["Place", "motion", (x, p) => exp(-((x / p.w) ** 2) / 2) / (p.w * sqrt(2 * PI))], ["Momentum", "heat", (x, p) => ((2 * p.w) / sqrt(2 * PI)) * exp(-2 * (x * p.w) ** 2)]],
    readout: (p) => [["Spread in place", f(p.w)], ["Spread in momentum", f(1 / (2 * p.w))], ["Product", "0.50 ħ"]],
  },
  shootwell: {
    // An electron in a trap 0.91 nm wide and 3.6 eV deep, with levels at 0.300, 1.180 and 2.540 eV. The wave dies away on the left; inside it has height 1.
    x: ["Position, nanometers (the trap reaches from 0 to 0.91)", -0.4, 1.31], y: ["Wave", -2.2, 2.2],
    sliders: [["e", "Energy you try", 0.1, 3.4, 0.01, 0.2, "eV"]],
    curves: [["Wave", "motion", (x, p) => {
      const k = 5.1232 * sqrt(p.e), q = 5.1232 * sqrt(3.6 - p.e), size = sqrt(1 + (q / k) ** 2), end = Math.min(x, 0.91);
      if (x < 0) return exp(q * x) / size;
      const y = (cos(k * end) + (q / k) * sin(k * end)) / size, slope = (q * cos(k * end) - k * sin(k * end)) / size;
      return y * Math.cosh(q * (x - end)) + (slope / q) * Math.sinh(q * (x - end));
    }], ["Shape of the trap", "ink", (x) => (x < 0 || x > 0.91 ? -1.6 : -2.1)]],
    readout: (p) => {
      const k = 5.1232 * sqrt(p.e), q = 5.1232 * sqrt(3.6 - p.e), rest = 2 * cos(k * 0.91) + (q / k - k / q) * sin(k * 0.91);
      return [["On the right the wave", [0.3, 1.18, 2.54].some((level) => abs(level - p.e) < 0.005) ? "dies away: allowed" : rest > 0 ? "runs off upward" : "runs off downward"]];
    },
  },
  evenkeep: {
    x: ["Time", 0, 10], y: ["Chance", 0, 1.05],
    sliders: [["d", "Lopsidedness, extra energy at home 1", 0, 2, 0.1, 0, ""], ["a", "Strength of the link", 0.2, 1, 0.1, 0.5, ""]],
    curves: [["Still in the even state", "motion", (x, p) => 1 - (p.d ** 2 / (4 * p.a ** 2 + p.d ** 2)) * sin((sqrt(4 * p.a ** 2 + p.d ** 2) * x) / 2) ** 2], ["Found in home 1", "stored", (x, p) => 0.5 - ((2 * p.a * p.d) / (4 * p.a ** 2 + p.d ** 2)) * sin((sqrt(4 * p.a ** 2 + p.d ** 2) * x) / 2) ** 2]],
    readout: (p) => [["Least chance of still being even", `${f((400 * p.a ** 2) / (4 * p.a ** 2 + p.d ** 2), 0)}%`]],
  },
  lambdadecay: {
    x: ["Angle between the proton and the spin of the Λ, degrees", 0, 180], y: ["Protons counted, average = 1", 0, 2.1],
    sliders: [["s", "Share |a|² for flying off along the spin", 0, 100, 0.5, 50, "%"]],
    // 1 + α cos θ with α = |a|² − |b|². Measured α is about 0.75.
    curves: [["With your share", "motion", (x, p) => 1 + (p.s / 50 - 1) * cos((x * PI) / 180)], ["Measured", "heat", (x) => 1 + 0.75 * cos((x * PI) / 180)]],
    readout: (p) => [["Lopsidedness α = |a|² − |b|²", f(p.s / 50 - 1)], ["Off by", f(abs(p.s / 50 - 1.75))]],
  },
  photonangle: {
    x: ["Angle from the axis, degrees", 0, 180], y: ["Photons counted, most possible = 1", 0, 1.05],
    sliders: [["m", "Units of spin along the axis at the start, m", -1, 1, 1, 1, ""], ["a", "Angle to read off", 0, 180, 15, 60, "°"]],
    curves: [["All photons", "ink", (x, p) => photonShare(x, p.m, 1) + photonShare(x, p.m, -1)], ["Right-handed", "motion", (x, p) => photonShare(x, p.m, 1)], ["Left-handed", "heat", (x, p) => photonShare(x, p.m, -1)]],
    readout: (p) => [["Right-handed", f(photonShare(p.a, p.m, 1), 3)], ["Left-handed", f(photonShare(p.a, p.m, -1), 3)], ["Together", f(photonShare(p.a, p.m, 1) + photonShare(p.a, p.m, -1), 3)]],
  },
  photonpair: {
    x: ["Angle between the two filters, degrees", 0, 90], y: ["Pairs in which both photons do the same", 0, 1.05],
    sliders: [["a", "Angle to read off", 0, 90, 5, 30, "°"]],
    curves: [["Quantum mechanics, and experiment", "motion", (x) => sin((x * PI) / 180) ** 2], ["Simple lists of answers", "heat", (x) => x / 90]],
    readout: (p) => [["Quantum mechanics", `${f(100 * sin((p.a * PI) / 180) ** 2, 0)}%`], ["Lists", `${f(p.a / 0.9, 0)}%`]],
  },
  spinbeams: {
    x: ["Where the beam lies, m ÷ j (1 is up, −1 is down)", -1.05, 1.05], y: ["Share of the atoms, tallest beam = 1", 0, 1.05],
    sliders: [["n", "Number of halves in the atom, 2j", 1, 40, 1, 2, ""], ["a", "Tilt of the machine", 0, 180, 15, 90, "°"]],
    curves: [["Beams", "motion", (x, p) => {
      const at = ((x + 1) * p.n) / 2, r = Math.max(0, Math.min(p.n, Math.round(at)));
      if (abs(x - (2 * r) / p.n + 1) > Math.min(0.02, 0.6 / p.n)) return 0;
      const up = cos((p.a * PI) / 360) ** 2, share = (k: number) => {
        let ways = 1;
        for (let i = 1; i <= k; i++) ways *= (p.n - k + i) / i;
        return ways * up ** k * (1 - up) ** (p.n - k);
      };
      const top = Math.min(p.n, Math.floor((p.n + 1) * up));
      return share(r) / share(top);
    }]],
    readout: (p) => [["Beams, 2j + 1", `${p.n + 1}`], ["Average of m ÷ j", f(cos((p.a * PI) / 180))], ["Spread of m ÷ j", f(sin((p.a * PI) / 180) / sqrt(p.n))]],
  },
  hiddenspin: {
    x: ["Angle from the line of the beam, degrees", 0, 180], y: ["Pieces counted, along the line = 1", 0, 1.05],
    sliders: [["j", "Spin of the short-lived state, j", 0, 4, 1, 1, ""]],
    curves: [["Pieces", "motion", (x, p) => {
      const c = cos((x * PI) / 180);
      return [1, c, (3 * c * c - 1) / 2, (5 * c ** 3 - 3 * c) / 2, (35 * c ** 4 - 30 * c * c + 3) / 8][p.j] ** 2;
    }]],
    readout: (p) => [["Angles where nothing comes out", `${p.j}`]],
  },
  twoflashes: {
    // Two photons in a row, spin 0 to j to 0. For j = 1: 1 + cos² θ. For j = 2: 1 − 3 cos² θ + 4 cos⁴ θ.
    x: ["Angle between the two photons, degrees", 0, 180], y: ["Second photons counted, at 90 degrees = 1", 0, 2.1],
    sliders: [["j", "Spin of the state in between", 1, 2, 1, 1, ""], ["a", "Angle to read off", 0, 180, 1, 52, "°"]],
    curves: [["Second photon", "motion", (x, p) => twoFlashes(x, p.j)]],
    readout: (p) => [["Count at this angle", f(twoFlashes(p.a, p.j))]],
  },
  hydrogen: {
    x: ["Distance from the nucleus, in units of 0.053 nm", 0, 25], y: ["Chance of finding the electron at that distance", 0, 0.6],
    sliders: [["n", "Energy level", 1, 3, 1, 1, ""]],
    curves: [["Electron", "motion", (r, p) => r * r * (p.n === 1 ? 2 * exp(-r) : p.n === 2 ? (1 / sqrt(2)) * (1 - r / 2) * exp(-r / 2) : (2 / (3 * sqrt(3))) * (1 - (2 * r) / 3 + (2 * r * r) / 27) * exp(-r / 3)) ** 2]],
    readout: (p) => [["Energy", `${f(-13.6 / p.n ** 2)} eV`]],
  },
  fitwave: {
    x: ["Distance from the nucleus, in units of 0.053 nm", 0, 20], y: ["Distance × wave", -1.2, 1.2],
    sliders: [["e", "Energy you try", -16, -1, 0.1, -12, "eV"]],
    curves: [["The wave the equation draws", "motion", (r, p) => roundWave(r, p.e / 13.6)]],
    readout: (p) => [["√(13.6 ÷ size of the energy)", f(sqrt(-13.6 / p.e))]],
  },
  cloudshape: {
    x: ["Angle from the axis, degrees", 0, 180], y: ["Chance in that direction, average = 1", 0, 7.2],
    sliders: [["l", "Angular momentum l", 0, 3, 1, 1, ""], ["m", "Part along the axis, m (never above l)", 0, 3, 1, 0, ""]],
    curves: [["Electron", "motion", (x, p) => CLOUD_SHAPES[p.l][Math.min(p.l, p.m)](cos((x * PI) / 180), sin((x * PI) / 180))]],
    readout: (p) => [["You see", `l = ${p.l}, m = ${Math.min(p.l, p.m)}`], ["Along the axis", f(CLOUD_SHAPES[p.l][Math.min(p.l, p.m)](1, 0), 1)], ["Straight out to the side", f(CLOUD_SHAPES[p.l][Math.min(p.l, p.m)](0, 1), 1)]],
  },
  nearcore: {
    x: ["Distance from the nucleus, in units of 0.053 nm", 0, 25], y: ["Chance of finding the electron at that distance", 0, 0.12],
    sliders: [["r", "Look inside this distance", 0.2, 1.5, 0.1, 1, ""]],
    curves: [["3s", "heat", THIRD_SHELL[0]], ["3p", "motion", THIRD_SHELL[1]], ["3d", "stored", THIRD_SHELL[2]]],
    readout: (p) => ["3s", "3p", "3d"].map((name, l) => [`${name} found inside`, `${f(100 * thirdWithin(l, p.r), 3)}%`]),
  },
  takeone: {
    x: ["Number of the element", 1, 36], y: ["Energy to take away one electron, eV", 0, 26],
    sliders: [["z", "Element", 1, 36, 1, 3, ""]],
    curves: [["Measured", "motion", (x) => {
      const i = Math.min(34, Math.floor(x + 1e-9) - 1), s = x - 1 - i;
      return FIRST_ELEMENTS[i][1] * (1 - s) + FIRST_ELEMENTS[i + 1][1] * s;
    }]],
    readout: (p) => [["Element", FIRST_ELEMENTS[p.z - 1][0]], ["Energy", `${f(FIRST_ELEMENTS[p.z - 1][1], 1)} eV`], ["Filled last", FIRST_ELEMENTS[p.z - 1][2]]],
  },
  guesscloud: {
    // Average energy of hydrogen for clouds exp(−r/a) and exp(−b r²), both written with their average distance x.
    x: ["Average distance from the nucleus, in units of 0.053 nm", 0.5, 5], y: ["Average energy, eV", -15, 10],
    sliders: [["r", "Size of the cloud you try", 0.5, 5, 0.1, 3, ""]],
    curves: [["Pointed cloud", "motion", (x) => 13.6 * (2.25 / x ** 2 - 3 / x)], ["Bell-shaped cloud", "heat", (x) => 13.6 * (6 / x ** 2 - 8 / x) / PI], ["Measured", "ink", () => -13.6]],
    readout: (p) => [["Pointed", `${f(13.6 * (2.25 / p.r ** 2 - 3 / p.r), 1)} eV`], ["Bell-shaped", `${f((13.6 * (6 / p.r ** 2 - 8 / p.r)) / PI, 1)} eV`]],
  },
  widepacket: {
    // Hill of potential energy exp(−x²/2). Averaging over a packet of width s gives a hill of width √(1 + s²).
    x: ["Middle of the packet, in widths of the hill", -5, 5], y: ["Force", -0.7, 0.7],
    sliders: [["s", "Width of the packet, compared with the hill", 0, 3, 0.1, 1.5, ""]],
    curves: [["Force at the middle", "ink", (x) => x * exp((-x * x) / 2)], ["Average force on the packet", "motion", (x, p) => (x / (1 + p.s ** 2) ** 1.5) * exp((-x * x) / (2 * (1 + p.s ** 2)))]],
    readout: (p) => [["At 1 width from the top, force at the middle", f(exp(-0.5))], ["Average force there", f((1 / (1 + p.s ** 2) ** 1.5) * exp(-1 / (2 * (1 + p.s ** 2))))]],
  },
  fieldinside: {
    // Lead: 39 nm near absolute zero, resistance gone below 7.2 K, and the usual rule 1/√(1 − (T/7.2)⁴).
    x: ["Depth below the surface, nanometers", 0, 400], y: ["Magnetic field, outside = 1", 0, 1.05],
    sliders: [["t", "Temperature", 0, 7.1, 0.1, 1, "K"]],
    curves: [["Lead", "motion", (x, p) => exp((-x * sqrt(1 - (p.t / 7.2) ** 4)) / 39)]],
    readout: (p) => [["Field falls to 37% in", `${f(39 / sqrt(1 - (p.t / 7.2) ** 4), 0)} nm`]],
  },
  josephson: {
    x: ["Time, trillionths of a second", 0, 10], y: ["Current, largest possible = 1", -1.05, 1.05],
    sliders: [["v", "Voltage across the gap", 0, 1, 0.05, 0, "thousandths of a volt"], ["d", "Phase difference at the start", 0, 360, 15, 45, "°"]],
    curves: [["Pairs crossing", "motion", (x, p) => sin((p.d * PI) / 180 + 2 * PI * 0.4835979 * p.v * x)]],
    readout: (p) => [["Swings a second", p.v === 0 ? "none, the current is steady" : `${f(483.5979 * p.v, 0)} billion`]],
  },
  squid: {
    x: ["Magnetic field through the loop, in flux quanta", 0, 4], y: ["Largest current", 0, 1.05],
    sliders: [["s", "Field to read off", 0, 4, 0.05, 0.5, ""]],
    curves: [["Two junctions", "motion", (x) => abs(cos(PI * x))]],
    readout: (p) => [["Current allowed", `${f(100 * abs(cos(PI * p.s)), 0)}%`]],
  },
  scaling: {
    x: ["Size, compared with the original", 1, 5], y: ["Compared with the original", 0, 130],
    sliders: [["s", "Size to read off", 1, 5, 0.1, 1.5, "×"]],
    curves: [["Weight", "heat", (x) => x ** 3], ["Strength of a bone", "motion", (x) => x * x]],
    readout: (p) => [["Weight", `${f(p.s ** 3, 1)}×`], ["Strength", `${f(p.s ** 2, 1)}×`], ["Load on each piece of bone", `${f(p.s, 1)}×`], ["Leg thickness needed", `${f(p.s ** 1.5, 1)}×`]],
  },
  mirrortest: {
    x: ["Angle from the spin arrow, degrees", 0, 180], y: ["Electrons counted, average = 1", 0, 1.8],
    sliders: [["a", "How well the nuclei are lined up", 0, 100, 5, 0, "%"]],
    // Cobalt-60: 1 - (v/c) × line-up × cos(angle), for electrons with v = 0.6 c.
    curves: [["Our world", "motion", (x, p) => 1 - 0.006 * p.a * cos((PI * x) / 180)], ["Mirror image", "stored", (x, p) => 1 + 0.006 * p.a * cos((PI * x) / 180)]],
    readout: (p) => [["Along the arrow", f(1 - 0.006 * p.a)], ["Against the arrow", f(1 + 0.006 * p.a)], ["Against ÷ along", f((1 + 0.006 * p.a) / (1 - 0.006 * p.a))]],
  },
} satisfies Record<string, PlotSpec>;

export type PlotId = keyof typeof PLOTS;
