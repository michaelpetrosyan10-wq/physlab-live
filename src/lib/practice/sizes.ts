/** "How big is it?": the ladder of powers of ten, what stands on its rungs, and how good a guess is. No screen code here. */
import { num, raised, round } from "@/lib/coach/write";
import { parse, work, type Node, type Values } from "./calc";
import type { Size, SizeUnit } from "./sizes-data";

/** The first of the sizes are about sand, stars, chocolate and cars. Whoever has never been here begins with those. */
export const EASY_SIZES = 35;

const LETTERS = ["a", "b", "c", "d", "e"];
/** The estimate, worked out from its parts. */
export function estimate({ how, parts }: Pick<Size, "how" | "parts">): number {
  const values = Object.fromEntries([["π", Math.PI], ...parts.map(([, value], i) => [LETTERS[i], value])]);
  return work(parse(how, Object.keys(values)), values);
}
/** A part of the estimate with its number in it. */
export const partText = ([words, value]: Size["parts"][number]): string => words.replace("{}", num(value));
/** The same calculation with the numbers in the place of the letters: "(3 × 10⁸)² × 0.001". */
export function written({ how, parts }: Pick<Size, "how" | "parts">): string {
  return how.replace(/(?<!\p{L})[a-e](?!\p{L})/gu, (letter, at: number) => {
    const text = num(parts[LETTERS.indexOf(letter)][1]), before = how.slice(0, at).trimEnd().at(-1), after = how[at + 1];
    // What is one number has to stay one number under a power, a root or a slash.
    const inner = text.includes("×") && before === "/", bound = /[×⁻⁰¹²³⁴-⁹]/.test(text) && (before === "√" || /[⁰¹²³⁴-⁹^]/.test(after ?? ""));
    return inner || bound ? `(${text})` : text;
  });
}
/* ---- Doing it in the head ---- */

/** One line of a calculation, and why it may be done like this. */
export interface Line { do: string; why?: string }
interface Factor { value: number; /** How often it is multiplied: −1 is under the line, ½ is under a root. */ times: number; /** A number that was given, and not one like the ½ in ½ m v². */ given?: true }
function factors(node: Node, values: Values, times = 1): Factor[] {
  switch (node.is) {
    case "number": return [{ value: node.value, times }];
    case "name": return [{ value: values[node.name], times, given: true }];
    case "product": return node.parts.flatMap((p) => factors(p.node, values, p.over ? -times : times));
    case "power": return factors(node.base, values, times * work(node.to, {}));
    case "call": if (node.f === "√") return factors(node.of, values, times / 2);
  }
  throw new Error("an estimate has only products, powers and roots in it");
}
/** Numbers as people like to have them in front: 1,400 becomes 1.4 × 10³, and 70 stays 70. */
const split = (x: number): [front: number, tens: number] => { const p = Math.floor(Math.log10(x) + 1e-12); return x >= 1000 || x < 0.1 ? [x / 10 ** p, p] : [x, 0]; };
const short = (x: number) => num(round(x, 2), 2);
/** "=" where nothing was rounded away, and "≈" where something was. */
export const equals = (exact: number, shown: number): string => (Math.abs(exact - shown) <= 1e-9 * Math.abs(exact) ? "=" : "≈");
const minus = (n: number) => (n < 0 ? `−${-n}` : String(n));
const signed = (n: number, first: boolean) => (first ? minus(n) : n < 0 ? `− ${-n}` : `+ ${n}`);
const listed = (all: string[]) => (all.length < 2 ? (all[0] ?? "") : `${all.slice(0, -1).join(", ")} and ${all.at(-1)}`);
/** "2.6 × 10⁵", or the plain number where there are no tens. */
const joined = (front: number, tens: number) => (tens === 0 ? short(front) : `${round(front, 2) === 1 ? "" : `${short(front)} × `}10${raised(tens)}`);
/** The same as it is mostly written: one digit in front, and no power of ten where a plain number is easier to read. */
const usual = (front: number, tens: number) => { const p = Math.floor(Math.log10(front) + 1e-12); return tens + p >= -3 && tens + p <= 5 ? num(round(front * 10 ** tens, 2)) : joined(front / 10 ** p, tens + p); };

/** The numbers in front and the powers of ten, each for itself. */
function apart(all: Factor[], unit: string): Line & { front: number; tens: number } {
  const above: string[] = [], below: string[] = [], tens: number[] = [], turned: string[] = [];
  let front = 1, under = false;
  for (const { value, times, given } of all) {
    const [f, p] = split(value), shown = round(f, 3);
    if (p !== 0 && value >= 1e-3 && value < 1e6) turned.push(`${num(value)} as ${f === 1 ? "" : `${short(f)} × `}10${raised(p)}`);
    for (let i = 0; i < Math.abs(times); i++) {
      if (shown !== 1) (times > 0 ? above : below).push(value === 0.5 && !given ? "½" : num(shown));
      front *= shown ** Math.sign(times);
      if (p !== 0) { tens.push(times > 0 ? p : -p); if (times < 0) under = true; }
    }
  }
  const top = above.join(" × ") || "1", bottom = below.length > 1 ? ` / (${below.join(" × ")})` : below.length ? ` / ${below[0]}` : "";
  const sum = tens.reduce((a, b) => a + b, 0), calculated = above.length + below.length > 1, result = joined(front, sum), last = usual(round(front, 2), sum);
  return {
    front: round(front, 2), tens: sum,
    do: `${calculated ? `In front: ${top}${bottom} ${equals(front, round(front, 2))} ${short(front)}` : `In front: ${short(front)}`}. Powers of ten: ${tens.map((n, i) => signed(n, i === 0)).join(" ")}${tens.length > 1 ? ` = ${minus(sum)}` : ""}.`,
    why: [
      turned.length ? `Read ${listed([...new Set(turned)])}.` : "", tens.length > 1 ? "Powers of ten are only added." : "", under ? "Under the line a power of ten changes its sign." : "",
      `Together ${result}${last === result ? "" : `, and that is ${last}`}${unit ? ` ${unit}` : ""}.`,
    ].filter(Boolean).join(" "),
  };
}

const ROOTS: Record<number, [sign: (x: string) => string, name: string, share: string]> = { 2: [(x) => (/ /.test(x) ? `√(${x})` : `√${x}`), "root", "half"], 3: [(x) => `${/ /.test(x) ? `(${x})` : x}^(1/3)`, "third root", "a third"] };
/** Whether powers of ten help at all. 80 × 30 needs none. */
const needsTens = (all: Factor[]) => { const x = all.reduce((n, f) => n * f.value ** f.times, 1); return x < 0.01 || x >= 1e6 || all.some(({ value }) => value >= 1e4 || value < 0.01); };

/** How to work an estimate out without a calculator, line by line. Empty where the numbers are small and nobody needs help. */
export function inHead({ how, parts, unit }: Pick<Size, "how" | "parts" | "unit">): Line[] {
  const values = Object.fromEntries([["π", Math.PI], ...parts.map(([, value], i) => [LETTERS[i], value])]);
  const all = factors(parse(how, Object.keys(values)), values), rooted = all.filter(({ times }) => !Number.isInteger(times)), rest = all.filter(({ times }) => Number.isInteger(times));
  if (rooted.length === 0) return needsTens(rest) ? [apart(rest, unit)].map(({ do: d, why }) => ({ do: d, why })) : [];
  const n = Math.abs(rooted[0].times) === 1 / 2 ? 2 : 3, [sign, name, share] = ROOTS[n], inside = rooted.map(({ value, times }) => ({ value, times: Math.round(times * n) }));
  const lines: Line[] = [];
  // All of it stands under the root as it is read, so what divides the whole root is turned over there.
  const over = inside.every(({ times }) => times < 0), under = over ? inside.map((f) => ({ ...f, times: -f.times })) : inside;
  let front = under.reduce((x, f) => x * f.value ** f.times, 1), tens = 0;
  if (needsTens(under) || needsTens(rest)) {
    if (under.length > 1) {
      const line = apart(under, "");
      lines.push({ do: `Under the ${name}. ${line.do}`, why: line.why });
      [front, tens] = [line.front, line.tens];
    } else [front, tens] = split(front);
    // A root takes a share of the tens, so their number has to be one that can be shared.
    const size = Math.floor(Math.log10(front) + 1e-12), p = tens + size, spare = ((p % n) + n) % n;
    const before = joined(front, tens);
    [front, tens] = [(front / 10 ** size) * 10 ** spare, p - spare];
    const after = joined(front, tens), root = front ** (1 / n);
    if (tens === 0) lines.push({ do: `${sign(under.length === 1 ? num(under[0].value) : after)} ${equals(root, round(root, 2))} ${short(root)}${rest.length === 0 && unit ? ` ${unit}` : ""}` });
    else lines.push({
      do: `${sign(after)} ${equals(root, round(root, 2))} ${rest.length === 0 ? usual(root, tens / n) : joined(root, tens / n)}${rest.length === 0 && unit ? ` ${unit}` : ""}`,
      why: `${after !== before ? `Write ${before} as ${after}, so that the power of ten can be shared. ` : ""}The ${name} leaves ${share} of it: ${minus(tens)} becomes ${minus(tens / n)}.${round(front, 2) === 1 ? "" : ` And the ${name} of ${short(front)} is ${equals(root, round(root, 2)) === "=" ? "" : "about "}${short(root)}.`}`,
    });
    front = root; tens /= n;
  } else front **= 1 / n;
  const value = round(front, 2) * 10 ** tens, whole = [...rest, { value, times: over ? -1 : 1 }];
  if (rest.length > 0 && lines.length > 0) lines.push(needsTens(whole) ? (({ do: d, why }) => ({ do: d, why }))(apart(whole, unit)) : { do: `${over ? `${rest.map((f) => short(f.value)).join(" × ")} / ${short(value)}` : `${short(value)} ${rest.map((f) => `${f.times < 0 ? "/" : "×"} ${f.value === Math.PI ? "3.14" : num(f.value)}`).join(" ")}`} ${equals(estimate({ how, parts }), round(estimate({ how, parts }), 2))} ${roughly(estimate({ how, parts }), unit)}` });
  return lines;
}

/** An estimate deserves no more than two digits, and with fewer nobody could follow the calculation. */
export const roughly = (x: number, unit: string): string => `${num(round(x, 2), 2)}${unit ? ` ${unit}` : ""}`;
/** A measured value with two digits. */
export const measured = (x: number, unit: string): string => `${num(x, 2)}${unit ? ` ${unit}` : ""}`;

/* ---- The ladder ---- */

interface Ladder {
  low: number;
  high: number;
  /** Something that everybody knows on some of the rungs. */
  marks: Record<number, string>;
}
export const LADDERS: Record<SizeUnit, Ladder> = {
  m: { low: -36, high: 22, marks: { [-15]: "a proton", [-10]: "an atom", [-7]: "a virus", [-5]: "a red blood cell", [-3]: "a pin head", [-2]: "a finger's width", 0: "a big step", 2: "a soccer field", 4: "Mount Everest", 7: "the Earth", 9: "the Sun", 11: "from here to the Sun", 13: "all the planets' orbits", 16: "a light year", 21: "our galaxy" } },
  kg: { low: -32, high: 33, marks: { [-30]: "an electron", [-27]: "a proton", [-15]: "a bacterium", [-7]: "a grain of salt", [-3]: "a paper clip", 0: "a liter of water", 2: "a person", 3: "a small car", 5: "a blue whale", 8: "a large ship", 12: "all people together", 23: "the Moon" } },
  s: { low: -24, high: 19, marks: { [-15]: "one swing of light", [-9]: "a step of a computer", [-3]: "a camera flash", 0: "a heartbeat", 3: "a coffee break", 5: "a day", 7: "a season of the year", 11: "since the Iron Age began", 16: "since before the dinosaurs", 17: "since the first life on Earth" } },
  "m/s": { low: -10, high: 9, marks: { [-9]: "continents drifting", [-3]: "a snail", 0: "walking", 1: "running", 2: "a racing car", 3: "a rifle bullet", 4: "leaving the Earth for good", 8: "a third of the speed of light" } },
  N: { low: -12, high: 12, marks: { [-5]: "an ant's weight", 0: "an apple's weight", 2: "a baby's weight", 3: "a heavy person's weight", 4: "a car's weight", 7: "a thousand cars' weight" } },
  J: { low: -23, high: 32, marks: { [-19]: "a photon you can see", [-10]: "the mass of a proton, as energy", 0: "lifting an apple by a meter", 3: "lifting a person by 1.5 meters", 7: "a day's food", 9: "half a tank of gasoline", 14: "an atomic bomb", 18: "ten seconds of all sunlight here" } },
  W: { low: -7, high: 31, marks: { [-3]: "a laser pointer", 1: "a lamp", 3: "a heater", 5: "a car", 8: "a jumbo jet starting", 13: "all that people use", 17: "sunlight on the Earth" } },
  Pa: { low: -8, high: 14, marks: { [-5]: "the softest sound", 0: "a sheet of paper on a table", 3: "a hand resting on you", 5: "the air around us", 9: "steel tearing", 11: "the middle of the Earth" } },
  "V/m": { low: -3, high: 14, marks: { [-3]: "a radio far from its station", 0: "near an electric cable", 3: "a battery across a millimeter", 5: "hair stands on end", 9: "tears electrons out of metal" } },
  V: { low: -5, high: 10, marks: { [-3]: "a heartbeat, on the skin", 1: "a car battery", 2: "a wall socket", 4: "a spark from a sweater", 5: "a long power line", 8: "a thundercloud" } },
  A: { low: -9, high: 9, marks: { [-3]: "you begin to feel it", 0: "charging a phone", 1: "a heater", 2: "starting a car", 3: "a power line" } },
  C: { low: -14, high: 10, marks: { [-9]: "a pen rubbed on a sleeve", [-6]: "a spark from a sweater", 0: "a phone charging, each second", 1: "a flash of lightning", 4: "a phone battery" } },
  T: { low: -13, high: 9, marks: { [-10]: "what your heart makes", [-4]: "twice the Earth's field", [-2]: "a refrigerator magnet", 0: "a strong magnet", 1: "a strong hospital scanner", 8: "a neutron star" } },
  Hz: { low: -3, high: 20, marks: { 0: "a heart", 2: "a deep voice", 4: "almost too high to hear", 8: "FM radio", 9: "a phone", 18: "x-rays" } },
  K: { low: -3, high: 12, marks: { 0: "colder than liquid helium", 2: "a night on the Moon", 3: "a candle flame", 4: "twice the Sun's surface", 5: "three times a lightning flash" } },
  "": { low: 0, high: 30, marks: { 3: "words on two pages", 6: "people in a large city", 10: "people on the Earth, about", 11: "stars in our galaxy", 16: "ants on the Earth, about", 19: "grains of sand on all beaches", 22: "stars that telescopes can see" } },
};

/** What the unit of an answer means, for someone who meets it for the first time. Lengths, weights and times need no words. */
export const UNIT_SAYS: Partial<Record<SizeUnit, string>> = {
  "m/s": "The answer is in meters per second, m/s: how many meters it gets ahead in each second.",
  N: "The answer is in newtons, N. An apple in your hand presses on it with about one newton.",
  J: "The answer is in joules, J. Lifting an apple by one meter takes about one joule.",
  W: "The answer is in watts, W. One watt is one joule in every second.",
  Pa: "The answer is in pascals, Pa: how many newtons press on each square meter.",
  "V/m": "The answer is in volts per meter, V/m: by how many volts the voltage changes on each meter.",
  V: "The answer is in volts, V: how many joules each coulomb of charge can give.",
  A: "The answer is in amperes, A: how many coulombs of charge pass in each second.",
  C: "The answer is in coulombs, C. A current of one ampere brings one coulomb in every second.",
  T: "The answer is in teslas, T, the unit for the strength of a magnetic field.",
  Hz: "The answer is in hertz, Hz: how many swings there are in each second.",
  K: "The answer is in kelvins, K: degrees that are counted from absolute zero. Water freezes at 273 K.",
  "": "The answer is a plain number.",
};

const PREFIX: [power: number, name: string][] = [[-15, "femto"], [-12, "pico"], [-9, "nano"], [-6, "micro"], [-3, "milli"], [0, ""], [3, "kilo"], [6, "mega"], [9, "giga"], [12, "tera"]];
const NAMES: Partial<Record<SizeUnit, string>> = { m: "meter", kg: "gram", N: "newton", J: "joule", W: "watt", Pa: "pascal", V: "volt", A: "ampere", C: "coulomb", T: "tesla", Hz: "hertz", "V/m": "volt per meter" };
const COUNTS: [number, string][] = [[15, "million billion"], [12, "trillion"], [9, "billion"], [6, "million"], [3, "thousand"], [0, ""]];
const YEAR = 3.156e7;
const TIMES: [number, string][] = [[YEAR, "year"], [86400, "day"], [3600, "hour"], [60, "minute"], [1, "second"], [1e-3, "millisecond"], [1e-6, "microsecond"], [1e-9, "nanosecond"], [1e-12, "picosecond"], [1e-15, "femtosecond"]];
const plural = (n: number, one: string) => `${n.toLocaleString("en-US")} ${n === 1 ? one : one.endsWith("volt per meter") ? one.replace("volt per", "volts per") : one.endsWith("hertz") ? one : `${one}s`}`;
const counted = (power: number): string => {
  const [zeros, name] = COUNTS.find(([p]) => power >= p)!;
  return power > 18 ? "" : `${(10 ** (power - zeros)).toLocaleString("en-US")}${name ? ` ${name}` : ""}`;
};

/** A power of ten in words that say something: 10⁻⁶ kg is "1 milligram". Empty where there are none. */
export function inWords(power: number, unit: SizeUnit): string {
  if (unit === "") return power < 2 ? "" : counted(power);
  if (unit === "s") {
    const seconds = 10 ** power, [length, name] = TIMES.find(([t]) => seconds >= t * 0.99) ?? [0, ""];
    if (!length) return "";
    const n = seconds / length;
    const zeros = Math.floor(Math.log10(n) / 3) * 3;
    return n >= 1e6 ? `about ${round(n / 10 ** zeros, 1)} ${COUNTS.find(([p]) => p === zeros)![1]} ${name}s` : `${Math.abs(n - Math.round(n)) < 1e-6 ? "" : "about "}${plural(n < 10 ? Math.round(n) : round(n, 2), name)}`;
  }
  if (unit === "m/s") return power >= 3 ? `${plural(10 ** (power - 3), "kilometer")} a second` : power >= 0 ? plural(10 ** power, "meter").concat(" a second") : power >= -3 ? `${plural(10 ** (power + 3), "millimeter")} a second` : `${plural(round(10 ** (power + 3) * YEAR, 1), "millimeter")} a year`;
  const own = unit === "kg" ? power + 3 : power, name = NAMES[unit];
  if (unit === "kg" && power >= 3) return power > 21 ? "" : `${counted(power - 3)} ton${power === 3 ? "" : "s"}`;
  if (unit === "m" && power === -2) return "1 centimeter";
  if (unit === "m" && own >= 3 && own <= 18) return `${counted(own - 3)} kilometer${own === 3 ? "" : "s"}`;
  const found = PREFIX.findLast(([p]) => own >= p);
  if (!found || !name || own > found[0] + 2) return "";
  return plural(10 ** (own - found[0]), found[1] + name);
}
/** A measured value in everyday words: 2 × 10⁻⁷ kg is "0.2 milligrams". Empty where the number says enough, or where no word is left for it. */
export function plainly(x: number, unit: SizeUnit): string {
  const some = (n: number, name: string) => { const text = num(n, 2); return `${text} ${text === "1" ? name.replace(/s( |$)/, "$1") : name}`; };
  /** 65,000,000,000 is "65 billion". */
  const large = (n: number, name: string) => { const [zeros, word] = COUNTS.find(([p]) => p !== 3 && n >= 10 ** p * 0.9995) ?? [0, ""]; return n >= 1e18 ? "" : some(n / 10 ** zeros, [word, name].filter(Boolean).join(" ")); };
  const tiny = (n: number, name: string) => { const found = PREFIX.findLast(([p]) => n >= 10 ** p * (p > 0 ? 0.9995 : 0.1)); return found ? some(n / 10 ** found[0], `${found[1]}${name}s`) : ""; };
  if (x >= 0.01 && x < (unit === "s" ? 100 : unit === "m/s" || unit === "kg" ? 1000 : 1e4)) return "";
  switch (unit) {
    case "": return large(x, "");
    case "s": { const [length, name] = TIMES.find(([t]) => x >= t) ?? [0, ""]; return !length ? "" : x >= YEAR ? large(x / YEAR, "years") : some(x / length, `${name}s`); }
    case "m/s": return x >= 1000 ? large(x / 1000, "kilometers a second") : x >= 1e-6 ? some(x * 1000, "millimeters a second") : some(x * 1000 * YEAR, "millimeters a year");
    case "kg": return x >= 1000 ? large(x / 1000, "tons") : tiny(x * 1000, "gram");
    case "m": return x >= 1e4 ? large(x / 1000, "kilometers") : tiny(x, "meter");
    case "K": return large(x, "degrees");
    case "V/m": case "T": case "Pa": return "";
    default: return x >= 1e18 ? "" : tiny(x, NAMES[unit]!).replace("hertzs", "hertz");
  }
}
/** "10⁻⁶ kg" */
export const rungText = (power: number, unit: string): string => `${power === 0 ? "1" : power === 1 ? "10" : `10${raised(power)}`}${unit ? ` ${unit}` : ""}`;

/** The rungs of a ladder on which nothing gives the answer away. */
export const marksFor = ({ unit, range }: Size): Record<number, string> => {
  const near = (power: number) => power > Math.log10(range[0]) - 0.9 && power < Math.log10(range[1]) + 0.9;
  return Object.fromEntries(Object.entries(LADDERS[unit].marks).filter(([power]) => !near(Number(power))));
};

/** How far a guess is from the honest range, in powers of ten. 0 is inside it. */
export function off(power: number, [low, high]: Size["range"]): number {
  const [from, to] = [Math.log10(low), Math.log10(high)];
  return power < from ? from - power : power > to ? power - to : 0;
}
/** Half a rung is as close as a ladder can say. One rung is what a physicist calls good. */
export const verdict = (distance: number): "exact" | "good" | "near" | "far" => (distance <= 0.55 ? "exact" : distance <= 1.0001 ? "good" : distance <= 3 ? "near" : "far");
