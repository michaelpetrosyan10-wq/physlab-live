const SMALL = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const LARGE = "0123456789";

/** Powers of ten as people write them: "3 × 10⁸", "3*10^8" and "3x10^-8" become "3e8" and "3e-8", and "10^-4" alone becomes "1e-4". */
const power = (text: string) =>
  text.replace(/^([+-]?)10(?=\s*[\^⁺⁻⁰¹²³⁴-⁹])/, (_, sign: string) => `${sign}1 × 10`).replace(/\s*[×x*·]\s*10\s*(?:\^\s*([+-]?\d+)|([⁺⁻]?[⁰¹²³⁴-⁹]+))$/i, (_, plain: string | undefined, small = "") =>
    `e${plain ?? small.replace("⁻", "-").replace("⁺", "").replace(/[⁰¹²³⁴-⁹]/g, (d: string) => LARGE[SMALL.indexOf(d)])}`);

/**
 * A number as people type it: "11,400" and "11 400" are eleven thousand, "0,5"
 * is a half, and so is "1/2". The unit that stands beside the box may be typed
 * too. Null when it cannot be read.
 */
export function readNumber(text: string, unit = ""): number | null {
  let plain = text.trim().replace(/−/g, "-");
  if (unit && plain.endsWith(unit)) plain = plain.slice(0, -unit.length).trim();
  // "0,125" can only be a small number, while "1,250" is more than a thousand.
  plain = power(plain).replace(/^(-?0?),/, "$1.").replace(/(?<=\d)[ \u00a0\u202f,](?=\d{3}(\D|$))/g, "").replace(",", ".");
  const [, above, below] = /^(-?[\d.]+) ?\/ ?([\d.]+)$/.exec(plain) ?? [];
  const value = below ? Number(above) / Number(below) : Number(plain);
  return plain === "" || !Number.isFinite(value) ? null : value;
}
