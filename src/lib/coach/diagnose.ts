/** Finds out what a wrong answer says about the thinking behind it. No screen code here. */
import { isClose } from "@/lib/lessons/types";
import type { Question } from "@/lib/study/questions";
import type { About, Habit, Miss } from "./types";

export type Finding =
  /** A wrong answer we know: how it comes about. */
  | { found: "known"; miss: Miss; why: string }
  /** A number we did not expect, but its size gives it away. */
  | { found: "shape"; habit: Habit; text: string; sure?: true }
  /** Nothing to go on. Say so, and find the place together. */
  | { found: "unclear" };

interface Shape { habit: Habit; text: string; /** Hardly anything else leads to such a number. */ sure?: true }
const near = (a: number, b: number, by = 0.012) => Math.abs(a - b) <= by * Math.abs(b);

/** What a typed number has to do with the right one. The clearest reading comes first. */
export function shape(given: number, answer: number, unit = ""): Shape | null {
  if (answer === 0 || given === 0) return null;
  if (near(given, -answer)) return { habit: "direction", text: "Your number has the right size and the wrong sign. Which way counts as plus?", sure: true };
  const ratio = given / answer;
  if (ratio < 0) return null;
  const tens = Math.log10(ratio), power = Math.round(tens);
  if (power !== 0 && Math.abs(tens - power) < 0.005) {
    return { habit: "units", text: `Your digits are right and the size is off by a factor of ${ratio > 1 ? (10 ** power).toLocaleString("en-US") : (10 ** -power).toLocaleString("en-US")}. That is nearly always a unit, such as grams for kilograms or centimeters for meters, or a lost power of ten.`, sure: true };
  }
  const speed = /^(m\/s|km\/h)$/.test(unit), time = /^(s|min|h|seconds?|minutes?|hours?)$/.test(unit);
  if (near(ratio, 3.6) || near(ratio, 1 / 3.6)) return { habit: "units", text: "Your number is off by a factor of 3.6. That is the step between meters per second and kilometers per hour.", ...(speed && { sure: true as const }) };
  if (near(ratio, 60) || near(ratio, 1 / 60) || near(ratio, 3600) || near(ratio, 1 / 3600)) return { habit: "units", text: `Your number is off by a factor of ${ratio > 100 || ratio < 0.01 ? "3,600" : "60"}. Somewhere seconds, minutes and hours were mixed.`, ...(time && { sure: true as const }) };
  if (near(ratio, 9.8, 0.004) || near(ratio, 1 / 9.8, 0.004)) return { habit: "names", text: "Your number is off by a factor of 9.8. That is what lies between a mass in kilograms and its weight in newtons." };
  if (near(ratio, 2 * Math.PI, 0.004) || near(ratio, 1 / (2 * Math.PI), 0.004)) return { habit: "names", text: "Your number is off by a factor of 2π. That is the step between turns per second and radians per second, or between a radius and the way around." };
  if (near(ratio, 180 / Math.PI, 0.004) || near(ratio, Math.PI / 180, 0.004)) return { habit: "units", text: "Your number is off by a factor of 57.3. That is the step between degrees and radians. Look at the setting of your calculator." };
  if (answer > 0 && !near(answer, 1, 0.1)) {
    if (near(given, answer * answer)) return { habit: "scaling", text: "Your number is the square of the right one. A square root was left out, or something was squared that should not be.", sure: true };
    if (near(given * given, answer)) return { habit: "scaling", text: "Your number is the square root of the right one. A square was forgotten, or a root was taken that should not be.", sure: true };
    if (near(given, 1 / answer)) return { habit: "sums", text: "Your number is the right one turned upside down. You divided the wrong way around.", sure: true };
  }
  if (near(ratio, 2)) return { habit: "part", text: "Your number is twice the right one. Did something count twice, or was a half left out?" };
  if (near(ratio, 0.5)) return { habit: "part", text: "Your number is half the right one. Is there a second part that was not counted, or a half too many?" };
  if (near(ratio, 4) || near(ratio, 0.25)) return { habit: "scaling", text: "Your number is off by a factor of 4. Look for something doubled or halved that comes in with its square." };
  if (Math.abs(ratio - 1) < 0.1) return { habit: "sums", text: "You are very close. If you rounded on the way, keep more digits until the last step. If not, one small calculation is a little off." };
  return null;
}

/** `given` is the place of the option that was chosen, or the number that was typed. */
export function diagnose(step: Question, about: About | undefined, given: number): Finding {
  if (step.kind === "ask") {
    const miss = about && "options" in about ? about.options[given] : null, option = step.options[given];
    return miss && option ? { found: "known", miss, why: option.why } : { found: "unclear" };
  }
  if (isClose(given, step.answer, step.within)) return { found: "unclear" };
  const typed = about && "typed" in about ? about.typed : [];
  const known = typed.filter((t) => isClose(given, t.value, step.within)).sort((a, b) => Math.abs(a.value - given) - Math.abs(b.value - given))[0];
  if (known) return { found: "known", miss: { mistake: known.mistake, ...(known.work && { work: known.work }) }, why: known.why };
  const s = shape(given, step.answer, step.unit);
  return s ? { found: "shape", ...s } : { found: "unclear" };
}
