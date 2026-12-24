/** The formula collection: what each letter means, and how the list is searched. No screen code here. */
import { type Entry, FORMULAS } from "./formulas-data";

/** Letters that mean the same in many lessons. Behind the colon is which of its meanings a letter has. */
const LETTERS: Record<string, string> = {
  m: "mass|kg", v: "speed|m/s", a: "acceleration|m/s²", F: "force|N", g: "pull of gravity on each kilogram, 9.8 near the ground|m/s²", h: "height|m", G: "constant of gravity, 6.67 × 10⁻¹¹|N·m²/kg²",
  r: "distance|m", t: "time|s", c: "speed of light, 3 × 10⁸|m/s", q: "charge|C", B: "magnetic field|T", I: "current|A", ħ: "Planck's constant over 2π, 1.05 × 10⁻³⁴|J·s", "ε₀": "electric constant, 8.85 × 10⁻¹²|C²/(N·m²)",
  "h:planck": "Planck's constant, 6.63 × 10⁻³⁴|J·s", "k:spring": "stiffness of the spring|N/m", "k:boltz": "Boltzmann's constant, 1.38 × 10⁻²³|J/K", "k:wave": "how much the wave turns on each meter, 2π/λ|1/m",
  "p:momentum": "momentum|kg·m/s", "p:pressure": "pressure|Pa", "P:pressure": "pressure|Pa", "P:power": "power|W", "E:energy": "energy|J", "E:field": "electric field|V/m", "T:kelvin": "temperature, counted from absolute zero|K",
  "ω:turn": "how fast it turns|rad/s", "ω:swing": "how fast it swings, 2π times the frequency|rad/s", "ω₀": "the pace it has by itself|rad/s", "γ:drag": "drag, as the share of energy lost each second|1/s", "f:freq": "swings each second|Hz", "f:focus": "distance from the lens to the focus|m",
  "λ:wave": "length of one wave|m", "L:angular": "angular momentum|kg·m²/s", "I:inertia": "moment of inertia, mass times distance squared|kg·m²", "V:volume": "volume|m³", "V:volt": "voltage|V", "n:number": "how many there are in a cubic meter|1/m³", "n:index": "how much slower light is there|",
  "Q:charge": "charge|C", "C:farad": "capacitance|F", "L:henry": "inductance|H", "R:ohm": "resistance|Ω", "φ:volt": "potential|V", "ρ:charge": "charge in each cubic meter|C/m³", "ρ:density": "density|kg/m³", "D:spread": "how fast it spreads|m²/s",
  "κ:conduct": "how well it conducts heat|W/(m·K)", "K:conduct": "how well it conducts heat|W/(m·K)", "Y:young": "stiffness of the material|Pa", "η:sticky": "stickiness of the liquid|Pa·s",
};

export interface Letter { names: string[]; means: string; /** Empty for a plain number, "?" where it depends. */ unit: string }
export interface Formula { lesson: string; name: string; formula: string; letters: Letter[]; when: string; /** What it tells, in words. */ says: string }

export function lettersOf(text: string): Letter[] {
  return text.split(";").map((part) => part.trim()).filter(Boolean).map((part) => {
    const at = part.indexOf("="), own = at >= 0;
    const names = own ? part.slice(0, at).split(",").map((n) => n.trim()) : [part.split(":")[0]];
    const said = own ? part.slice(at + 1) : LETTERS[part];
    if (!said) throw new Error(`nobody has said what ${part} means`);
    const bar = said.lastIndexOf("|");
    return { names, means: said.slice(0, bar), unit: said.slice(bar + 1) };
  });
}
export const read = ([lesson, name, formula, letters, when, says]: Entry): Formula => ({ lesson, name, formula, letters: lettersOf(letters), when, says });
export const COLLECTION: readonly Formula[] = FORMULAS.map(read);

const plain = (text: string) => text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[−–]/g, "-").replace(/[²]/g, "2").replace(/\s+/g, " ").trim();
const squeezed = (text: string) => plain(text).replace(/ /g, "");
/** Whether a formula is meant by what was typed: words from its name, its letters or its lesson, or the formula itself, with or without spaces. */
export function matches(f: Formula, title: string, typed: string): boolean {
  const wanted = plain(typed);
  if (!wanted) return true;
  if (squeezed(f.formula).includes(squeezed(typed))) return true;
  const text = plain([f.name, title, f.when, f.says, ...f.letters.map((l) => l.means)].join(" "));
  return wanted.split(" ").every((word) => text.includes(word));
}
