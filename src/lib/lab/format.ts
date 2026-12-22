const MINUS = "\u2212";

/** Fixed decimals with a true minus sign, and never "-0.00". */
export function fixed(value: number, digits = 2): string {
  const text = Math.abs(value).toFixed(digits);
  return value < 0 && Number(text) !== 0 ? MINUS + text : text;
}

/** About three significant figures, without scientific notation. */
export function compact(value: number): string {
  const size = Math.abs(value);
  return fixed(value, size >= 100 ? 0 : size >= 10 ? 1 : 2);
}

/** A slider value, with only as many decimals as its step needs. */
export function bySteps(value: number, step: number): string {
  const decimals = (String(step).split(".")[1] ?? "").length;
  return fixed(value, decimals);
}

export const withUnit = (text: string, unit: string): string =>
  unit === "" ? text : unit === "°" ? `${text}°` : `${text} ${unit}`;

export const percent = (value: number): string =>
  value >= 1000 ? ">999%" : `${value.toFixed(value < 10 ? 1 : 0)}%`;
