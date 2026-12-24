/** Helpers that write numbers and formulas the way the lessons do. */

const RAISED: Record<string, string> = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
/** 12 becomes ¹². */
export const raised = (n: number): string => [...String(n)].map((c) => RAISED[c]).join("");

/** Rounds to a number of digits that count: 0.012345 with 3 is 0.0123. */
export function round(x: number, digits = 3): number {
  return x === 0 || !Number.isFinite(x) ? x : Number(x.toPrecision(digits));
}

/**
 * A number as the lessons write it: 1,200 and −0.045 and 3 × 10⁸. Whole numbers below a million keep all their digits, and
 * so does a number that ends by itself after four or five, such as 112.5: a sum in which it stands must come out right.
 * Everything else is rounded to `digits` that count.
 */
export function num(x: number, digits = 3): string {
  if (x === 0) return "0";
  const exact = Number.isInteger(x) && Math.abs(x) < 1e6, short = digits > 2 && Math.abs(round(x, 5) - x) <= 1e-10 * Math.abs(x);
  const value = exact ? x : round(x, short ? 5 : digits), size = Math.abs(value), sign = value < 0 ? "−" : "";
  if (size >= 1e6 || size < 1e-3) {
    const power = Math.floor(Math.log10(size) + 1e-12), front = round(size / 10 ** power, short ? 5 : digits);
    return `${sign}${front === 1 ? "" : `${front} × `}10${raised(power)}`;
  }
  const [whole, rest] = String(size).split(".");
  return sign + whole.replace(/\B(?=(\d{3})+$)/g, ",") + (rest ? `.${rest}` : "");
}

/** "1 second", "2.5 seconds". */
export const many = (n: number, word: string, words = `${word}s`): string => `${num(n)} ${n === 1 ? word : words}`;

/** "+ 5" or "− 5", for the middle of a line. */
export const plus = (n: number, digits = 3): string => `${n < 0 ? "−" : "+"} ${num(Math.abs(n), digits)}`;

/** The article goes by the sound: "an 8", "an 80 kg box", "an 11", "an 18", "a 12", "a 1,800". */
export const an = (what: string | number): string => `${/^(?:[aeio]|8|11(?![\d,])|18(?![\d,]))/i.test(typeof what === "number" ? num(what) : what) ? "an" : "a"} ${typeof what === "number" ? num(what) : what}`;

/** A sentence begins with a capital. */
export const capital = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

/** Names from many places, for stories. Use the name again instead of "he" or "she". */
export const PEOPLE = ["Amara", "Ben", "Chiara", "Dao", "Elif", "Farid", "Gita", "Hugo", "Inés", "Jun", "Kofi", "Lena", "Mateo", "Noor", "Omar", "Priya", "Quinn", "Rosa", "Sven", "Tala", "Uma", "Viktor", "Wen", "Yara", "Zoe"] as const;

/** Constants, all in meters, kilograms, seconds, coulombs and kelvins, as the lessons use them. */
export const G_EARTH = 9.8;
export const LIGHT = 2.998e8;
export const PLANCK = 6.626e-34;
export const HBAR = 1.0546e-34;
export const CHARGE = 1.602e-19;
export const ELECTRON = 9.109e-31;
export const PROTON = 1.673e-27;
export const BOLTZMANN = 1.381e-23;
export const EPSILON = 8.854e-12;
export const GRAVITY = 6.674e-11;
export const AVOGADRO = 6.022e23;
