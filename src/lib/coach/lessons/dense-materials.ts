import type { Random } from "../random";
import { area, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, CHARGE as q, ELECTRON as me, EPSILON as e0, LIGHT as c, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "charges-must-travel", habit: "limits", name: "Current needs charges that travel",
    thinking: "In a wire a current is charge on its way, in at one end and out at the other. Glass and plastic let no such current through. So it seems that nothing at all can move in them, or that something must first be torn loose.",
    why: [
      "Hang a row of lamps on short strings and let the wind blow. No lamp leaves its place, but each one swings. Somebody who watches one spot sees lamps pass it, to the right, to the left, to the right again.",
      "A current is counted in just this way: how much charge passes a spot in each second. It does not ask whether the charge comes back. An outlet even does the same in a copper wire. Its electrons only tremble to and fro, and the lamp still shines.",
    ],
    fix: "Ask whether charge is moving right now, not whether it gets anywhere. Charge that swings on a leash is a current back and forth.",
    always: "Moving charge is a current, also when it only swings back and forth.",
  },
  {
    id: "amount-for-change", habit: "change", name: "Took how much for how fast",
    thinking: "P tells how far the charges are shifted, and that seems to tell how much is going on. So a large P should mean a large current, and swings that are equally wide should mean the same current all the time.",
    why: [
      "Watch a child on a swing. At the highest point the child is farthest out and stands still for a moment. The speed is greatest in the middle, just where the distance is zero.",
      "The charges do the same. The current is how fast P changes. When P is at its largest, it turns around, and for that moment nothing flows. A P that stays large for hours gives no current at all.",
    ],
    fix: "Ask two separate questions: how far are the charges shifted, and how fast is that changing? Only the second one is the current.",
    always: "The current is how fast P changes, not how large P is.",
  },
  {
    id: "one-is-the-floor", habit: "limits", name: "The index cannot go below 1",
    thinking: "Every table shows an index above 1, and nothing is faster than light. If n were less than 1, the crests would outrun c. So it looks as if that could never happen, or as if a 1 had to be the lowest value.",
    why: [
      "Sweep a flashlight across a far wall. The bright spot can race along as fast as you like, because nothing travels along the wall. The crests of a steady wave are like that spot. They carry no news.",
      "And it is measured every day. For X-rays the index of glass is just below 1, and for radio waves in the high air it can be 0.8 or 0.5. A sudden signal in these places still never beats c.",
    ],
    fix: "Look at the sign of the answer. Charges that swing with the push raise n above 1. Charges that swing against it lower n below 1.",
    always: "Ask which way the charges swing before you say where n lies.",
  },
  {
    id: "gas-rule", habit: "limits", name: "Used the gas rule in a dense thing",
    thinking: "In a gas each molecule feels only the light, as if it were alone, and the rule n² = 1 + N α worked very well. A liquid or a solid has the same molecules. So it seems natural that each one goes on answering just as it did alone, and that you only have to count more of them.",
    why: [
      "Take liquid oxygen. The gas rule gives 1.197, and the instrument shows 1.22. That gap is no accident. It has the same sign for every liquid, and it grows the tighter the molecules sit.",
      "In a gas the neighbors are ten molecules away, in a liquid they touch. Each shaking neighbor adds its own push, and together they add P/(3 ε₀) to the field. So every molecule shakes harder than it would alone, and it also seems to have a softer spring.",
    ],
    fix: "First ask how close the molecules are. If N α is more than about a hundredth, divide it by 1 − N α/3, and expect the resonance at a lower frequency.",
    always: "Liquid or solid? Then the neighbors push too: divide by 1 − N α/3.",
  },
  {
    id: "left-one-out", habit: "part", name: "Left one part out",
    thinking: "One thing in the question did not get its turn: the density, the frequency, the share, the second kind of molecule, or a factor such as the 3. The rest of the way was right, and so the result looked finished.",
    why: [
      "A bag of fruit shows it. To know what it costs you need the price of a kilogram, but also how many kilograms there are, and the same for each kind of fruit. A price alone says nothing about the bag.",
      "So it is here. What one gram does is a price. How tightly the grams are packed, and which share each kind has, tell you how much of it the light really meets.",
    ],
    fix: "Point at each number in the question and say what it did in your calculation. One that did nothing is a warning.",
    always: "Check off every number in the question before you answer.",
  },
  {
    id: "standing-cause", habit: "cause", name: "Took the cause that stands out",
    thinking: "Something catches the eye: the thing is hard, cold, smooth, liquid, strong or tightly closed, or one number stands out. It is sensible to try that first as the reason, because it is what makes this thing different from others.",
    why: [
      "Test it by keeping that property and changing the rest. Glass is as hard and smooth as a mirror, and it sends back 4 percent of the light, not 95. Salt water at the same coldness as fresh water bends light more. So neither smoothness nor cold decides.",
      "Light only pushes on charges. What counts is how many there are in each cubic meter, how willingly they follow, and how fast they are shaken. A property matters only if it changes one of these three.",
    ],
    fix: "Ask how the property you noticed would reach the electrons. If it does not change their number, their springs or the rate of the shaking, look further.",
    always: "Ask what the electrons notice. Light knows nothing else about a thing.",
  },
  {
    id: "light-is-stuff", habit: "picture", name: "Pictured light as a kind of stuff",
    thinking: "You pictured light, or the wave, as a thing that flies: it bounces off like a ball, pushes its way in and turns around, brings something along, or has a weight. Nearly everything we handle does behave like that.",
    why: [
      "Put a mirror and a sheet of clean glass side by side. A ball bounces off both alike, and off the glass perhaps even better. Light does not. It comes back from the metal and goes through the glass. So bouncing cannot be the reason.",
      "A field has no weight, no charge and no surface that could hit something. It does one thing: it pushes on charges. They shake and send out waves of their own, and what you see is the sum of all these waves.",
    ],
    fix: "Tell the story with the charges in it: the field pushes them, they shake, their waves add to the first one.",
    always: "Light does not bounce or carry. It shakes charges, and they send out light.",
  },
  {
    id: "stopped-means-swallowed", habit: "cause", name: "What is stopped must be swallowed",
    thinking: "If something does not come through a wall, it seems to have gone into the wall. A sponge takes up water and a curtain takes up light, so a metal that lets no wave through should eat it up.",
    why: [
      "Then a silver mirror in the Sun would get as hot as a black plate. It stays cool, because nearly all the light goes back. And an empty metal box in a storm of radio waves does not warm up noticeably.",
      "The free electrons send out waves too. Going forward these cancel the wave, and going back they are the reflection. Stopping and swallowing are two different things. Only hits turn the shaking into heat.",
    ],
    fix: "Ask where the energy goes: through, back, or into heat. All three together must make 100 percent.",
    always: "Stopped can mean sent back. Follow the energy.",
  },
  {
    id: "wrong-yardstick", habit: "reading", name: "Compared with the wrong rate",
    thinking: "You asked whether the wave is fast, and that is the right question. But the answer came from comparing it with something that does not decide here, such as visible light, or with only one of the metal's two rates.",
    why: [
      "Is 30 km/h fast? For a walker yes, for a train no. Without a second number the word means nothing.",
      "An electron in copper is hit 4 × 10¹³ times a second. Infrared shakes more slowly than the light we see, but ten times faster than these hits, so for this electron it is fast. And whether a fast wave gets through depends on yet another rate, ω_p. The eye's idea of fast never comes in.",
    ],
    fix: "Compare twice, in this order: with the hits, 1/τ, and then with ω_p.",
    always: "Fast compared with what? First the hits, then ω_p.",
  },
  {
    id: "field-for-brightness", habit: "names", name: "Mixed up field and brightness",
    thinking: "The wave fades, and there seems to be one number for that. But a wave has a field and it has a brightness, and the formulas for the two look nearly alike. It is easy to take one where the other is meant.",
    why: [
      "Brightness is energy, and it goes with the field times itself. Where the field is down to a half, the brightness is down to a quarter. So the brightness always gets there first.",
      "In the exponent that is a factor of 2. The field falls as e^(−2 π n₂ z/λ), the brightness as e^(−4 π n₂ z/λ). The depth at which the brightness is down to 37 percent is only half the depth for the field.",
    ],
    fix: "Underline in the question which one is meant. An eye, a camera or \"how much light\" mean brightness. A skin depth means the field.",
    always: "Field or brightness? The brightness is the field squared and fades twice as fast.",
  },
  {
    id: "equal-bites", habit: "scaling", name: "Took away equal amounts",
    thinking: "The first layer took a certain amount, so the next one should take the same amount again. That is how a candle burns down, or how you pay back a loan. Then the light would be all gone after a few layers.",
    why: [
      "Hold two pairs of sunglasses in front of each other. If each lets a half through, two let a quarter through, and not nothing. The second pair cannot swallow light that the first has already taken.",
      "Each layer takes the same share of what reaches it. 100, 37, 14, 5: the bites get smaller and smaller, and the light never quite ends.",
    ],
    fix: "Multiply once for each layer. Never subtract the same amount again.",
    always: "Every layer takes the same share, not the same amount.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "A hundred times the frequency, so a hundredth of the depth. Twice as many molecules, so twice the index. Rules like that are so common that one does not ask for permission.",
    why: [
      "Copper shows it. At 50 hertz a wave goes 9.35 mm deep. At 5,000 hertz it goes 0.935 mm deep, which is a tenth and not a hundredth. The formula has a square root in it, and √100 is 10.",
      "The same with ω_p, which goes with the square root of the number of electrons. And an index cannot double when the density doubles. Empty space already has the index 1, and that 1 does not grow.",
    ],
    fix: "Write down the rule first and look for a root, a square or a 1 that stays. Only then scale.",
    always: "Look for the root and for the 1 before you scale anything.",
  },
  {
    id: "wrong-way-round", habit: "direction", name: "Put it together the wrong way round",
    thinking: "You had the right pieces, and one of them went in the other way: added where it is taken away, or on top of the line where it belongs below. Both ways look equally tidy on paper, so nothing warns you.",
    why: [
      "An extreme case tells them apart. Make the frequency of a wave on copper enormous. Its electrons are shaken harder than ever, so the wave must stop sooner. If your formula makes it go deeper, it is turned over.",
      "The same test for a sign: neighbors help each electron along, so they must make the answer larger and the resonance lower. A sum in which help makes things smaller has the wrong sign.",
    ],
    fix: "Say in words which way it should go, larger or smaller, and check the result against that.",
    always: "Predict larger or smaller first, then calculate, then compare.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right and it is needed. But it is a number from the middle of the way, such as n² where n is asked for, or the exponent where the share of the light is asked for.",
    why: [
      "The size often tells. An index of 2.25 for ordinary glass would make it bend light like diamond. Its root, 1.5, is the index.",
      "Or the exponent: a 3 does not mean that 3 percent are left, nor that a third is left. It says that the light has faded to 37 percent three times in a row, and that leaves 5 percent.",
    ],
    fix: "Before you answer, say aloud what your number is. Then read the last sentence of the question once more.",
    always: "Name your number. Is it n, or still n²?",
  },
  {
    id: "size-lost", habit: "units", name: "Lost the size of a number",
    thinking: "The rule was right, and a size got lost on the way: a power of ten, a unit such as µm, or the difference between a little and a thousand times. These numbers are far from daily life, so no feeling warns you when one is off.",
    why: [
      "On paper 10¹⁴ and 10¹⁶ look almost the same. In time they are as different as a second and a minute and a half. And \"thinner\" can mean 9 percent, as for ice, or a thousand times, as for steam.",
      "A micrometer is a thousandth of a millimeter, and a nanometer is a thousandth of that. If you mix them up, the skin of a wave in copper comes out as thick as a wall or thinner than an atom.",
    ],
    fix: "Write every length in meters and every power of ten in full. Then compare with something known: a hair is about 70 µm thick, an atom 0.1 nm.",
    always: "Count the zeros and hold the result next to a hair or an atom.",
  },
  {
    id: "hertz-or-radians", habit: "names", name: "Mixed up hertz and radians",
    thinking: "Both numbers are called frequency and both are \"per second\". A radio says 100 megahertz, the formula wants ω, and there is hardly a hint that these are not the same.",
    why: [
      "A wheel that turns once a second makes 1 turn and also runs through 6.28 radians. Hertz count the turns, ω counts the radians. So ω is always 2π times as large.",
      "The formulas of this lesson, with ω τ, ω_p and δ, are written with ω. If you put in hertz, you are off by a factor of 6, or by 2.5 under a square root.",
    ],
    fix: "Look at the unit. If it says hertz, multiply by 2π before it goes into a formula with ω.",
    always: "Hertz count turns. For ω multiply by 2π.",
  },
];

type Maker = (r: Random) => Made | null;
const oneOf = (makers: Record<Level, Maker[]>) => (r: Random, level: Level): Made | null => r.pick(makers[level])(r);
/** Three digits, or four for a number like 1.355, so that the choices look alike. */
const short = (x: number) => (x >= 1e-4 && x < 1e-3 ? dec(x) : num(round(x, x >= 0.1 && x < 10 ? 4 : 3)).replace(/^10(?=[⁻⁰¹²³⁴-⁹])/, "1 × 10"));
/** 0.000271 as the lesson writes it, and not as a power of ten. */
const dec = (x: number, digits = 3) => String(round(x, digits));
const labels = (value: number, unit: string) => (value === 1 && unit.startsWith("times") ? (unit === "times c" ? "Exactly c" : "Just as much") : `${short(value)}${unit && !/^[%°]/.test(unit) ? " " : ""}${unit}`);

/** Someone who types "÷ 4 × 10⁻⁵" multiplies by 10⁻⁵ at the end. So such a divisor gets brackets, as in the lesson. */
const tidy = (t: string): string => t.replace(/÷ (\d[\d.,]* × 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, "÷ ($1)");

/** A situation: the choices are sentences. Beside an argument in words the proof can also be a calculation that finds the right sentence. */
const told = (question: string, right: [text: string, why: string], wrong: [text: string, why: string, mistake: string][], solution: string[], sense: string, proof: Made["proof"]): Made => ({
  question, solution: solution.map(tidy), sense, proof,
  right: { text: right[0], value: right[0], why: tidy(right[1]) },
  wrong: wrong.map(([text, why, mistake]) => ({ text, value: text, why: tidy(why), mistake })),
});

interface Sum {
  question: string; value: number; unit: string; hint: string; why: string;
  wrong: [value: number, mistake: string, why: string, ...work: string[]][];
  solution: string[]; sense: string; proof: () => number;
}
/** A calculation. The answer is typed, or it is one of a few numbers. Very large and very small ones are always chosen. */
const calc = (r: Random, s: Sum, choose = false): Made => {
  const pick = choose || s.value < 0.001 || s.value >= 1e5 || r.chance(0.3), all = s.wrong.filter(([v]) => v >= 0 && Number.isFinite(v));
  // Other wrong answers each time, some smaller and some larger, so that the right one does not always stand in the same place.
  const far = all.filter(([v]) => Math.abs(v - s.value) > 0.06 * Math.max(v, s.value)), low = r.shuffle(far.filter(([v]) => v < s.value)), high = r.shuffle(far.filter(([v]) => v > s.value));
  const count = Math.min(far.length, r.pick([2, 3, 3])), down = r.int(Math.max(0, count - high.length), Math.min(count, low.length));
  const some = pick ? [...low.slice(0, down), ...high.slice(0, count - down)] : all;
  return {
    question: s.question, solution: s.solution.map(tidy), sense: s.sense, proof: s.proof,
    right: { value: s.value, why: tidy(s.why), ...(pick && { text: labels(s.value, s.unit) }) },
    wrong: some.map(([value, mistake, why, ...work]) => ({ value, mistake, why, ...(work.length > 0 && { work: work.map(tidy) }), ...(pick && { text: labels(value, s.unit) }) })),
    ...(!pick && { typed: { unit: s.unit, hint: s.hint } }),
  };
};

/** Neighbors push each other in rounds: the first answer adds to the field, that makes the answer larger, and so on. Gives P/(ε₀ E). */
const rounds = (a: number): number => { let p = 0; for (let i = 0; i < 4000; i++) p = a * (1 + p / 3); return p; };
const indexOf = (a: number): number => Math.sqrt(1 + rounds(a));
/** What stands on the left of the law: (n² − 1)/(n² + 2). */
const L = (n: number): number => (n * n - 1) / (n * n + 2);
const fromL = (l: number): number => Math.sqrt((1 + 2 * l) / (1 - l));

type Pair = [re: number, im: number];
const over = ([a, b]: Pair, [x, y]: Pair): Pair => { const d = x * x + y * y; return [(a * x + b * y) / d, (b * x - a * y) / d]; };
/** The two parts of the index, n₁ and n₂, from n² = a − i b. */
const parts = ([a, b]: Pair): Pair => { const s = Math.hypot(a, b); return [Math.sqrt((s + a) / 2), Math.sqrt((s - a) / 2)]; };
/** n² of a metal as a − i b, with nothing left out. */
const metal = (N: number, tau: number, w: number): Pair => { const [a, b] = over([(N * q * q) / (e0 * me), 0], [-w * w, w / tau]); return [1 + a, -b]; };
/** How deep the field goes until it is down to 1/e, from the whole index of the metal. */
const skin = (N: number, sigma: number, f: number): number => { const w = 2 * Math.PI * f; return c / (w * parts(metal(N, (sigma * me) / (N * q * q), w))[1]); };
/** Light that goes through many thin layers, each taking the same small share. */
const layers = (exponent: number, count = 20000): number => { let left = 1; for (let i = 0; i < count; i++) left *= 1 - exponent / count; return left; };

/** Clear things with a score P/(ε₀ E) whose root comes out even. */
const SCORES = [[0.21, 1.1], [0.44, 1.2], [0.69, 1.3], [0.96, 1.4], [1.25, 1.5], [1.56, 1.6], [1.89, 1.7], [2.24, 1.8], [2.61, 1.9], [4.76, 2.4]] as const;
/** Something clear for which such an index is realistic. */
const clearThing = (r: Random, n: number): string => r.pick(n < 1.25 ? ["a cold liquefied gas", "a very light, clear foam of glass"] : n < 1.45 ? ["a clear liquid", "a soft, clear gel"] : n < 1.75 ? ["a kind of glass", "a clear plastic", "a clear oil"] : ["a clear crystal", "a cut gem"]);
const AGAINST = [[0.19, 0.9], [0.36, 0.8], [0.51, 0.7], [0.64, 0.6], [0.75, 0.5]] as const;

/** Gases: density in kg/m³, n − 1, densities as a liquid or solid, what it is then, and a typical one of these densities. Measured values. */
const GASES = [
  ["argon", 1.784, 0.000281, [1396, 1300, 1200, 1100], "a cold liquid", 1396], ["nitrogen", 1.25, 0.000298, [807, 750, 700, 650], "a cold liquid", 807], ["methane", 0.717, 0.000444, [423, 400, 380, 350], "a cold liquid", 423],
  ["krypton", 3.75, 0.000427, [2413, 2300, 2100], "a cold liquid", 2413], ["xenon", 5.89, 0.000702, [2942, 2800, 2600], "a cold liquid", 2942], ["carbon dioxide", 1.98, 0.000449, [1101, 1032, 927], "a liquid under pressure", 1101],
  ["chlorine", 3.21, 0.000773, [1560, 1470, 1410], "a liquid", 1560], ["oxygen", 1.43, 0.000271, [1100, 1050, 1000], "a cold liquid", 1141], ["hydrogen", 0.0899, 0.000139, [70.8, 67, 63], "a cold liquid", 70.8], ["neon", 0.9, 0.000067, [1207, 1150, 1100], "a cold liquid", 1207],
] as const;

/** What one gram gives to (n² − 1)/(n² + 2). */
const PAIRS = [["water", 0.206, "glycerin", 0.223], ["water", 0.206, "alcohol", 0.28], ["water", 0.206, "salt", 0.158], ["water", 0.206, "acetone", 0.281], ["alcohol", 0.28, "glycerin", 0.223], ["water", 0.206, "antifreeze", 0.233], ["benzene", 0.336, "alcohol", 0.28]] as const;
/** Dissolved in water: what one gram gives, and the measured density for each share in percent. */
const DISSOLVED: [string, number, [number, number][], string][] = [
  ["alcohol", 0.28, [[10, 0.982], [20, 0.969], [30, 0.954], [40, 0.935], [50, 0.914], [60, 0.891], [70, 0.868]], "a clear spirit"], ["glycerin", 0.223, [[20, 1.047], [30, 1.073], [40, 1.099], [50, 1.126], [60, 1.154], [70, 1.181]], "a cough syrup"],
  ["glycol", 0.233, [[20, 1.024], [30, 1.038], [40, 1.051], [50, 1.064], [60, 1.077]], "the antifreeze for a car"], ["salt", 0.158, [[10, 1.071], [15, 1.109], [20, 1.148], [25, 1.189]], "a brine for pickles"],
];

/** Where the resonance of a crowded material lies, as a share of ω₀: the top of the fading curve, found by looking. */
const peak = (s: number): number => {
  const fades = (x: number) => { const a = over([s, 0], [1 - x * x, 0.002 * x]), [, b] = over(a, [1 - a[0] / 3, -a[1] / 3]); return -b; };
  let best = 0.2, wide = 0.2;
  for (; wide > 1e-6; wide /= 10) for (let x = best - 5 * wide, top = -1, from = best; x <= from + 5 * wide; x += wide / 20) if (x > 0.02 && fades(x) > top) { top = fades(x); best = x; }
  return best;
};

/** Metals: free electrons in 10²⁸ per cubic meter, and σ in 10⁷ of the usual units, at room temperature. */
const METALS = [["copper", 8.47, 5.8], ["silver", 5.86, 6.3], ["gold", 5.9, 4.4], ["aluminum", 18.1, 3.77], ["sodium", 2.54, 2.1], ["potassium", 1.33, 1.39], ["magnesium", 8.61, 2.3], ["zinc", 13.2, 1.7]] as const;
/** Those one would really make a sheet or a box of. */
const SHEETS = METALS.filter(([m]) => /copper|aluminum|magnesium|zinc/.test(m));
/** How often an electron is hit each second, and ω_p, both with two digits. */
const ratesOf = (N: number, sigma: number): Pair => [round((N * 1e28 * q * q) / (sigma * 1e7 * me), 2), round(Math.sqrt((N * 1e28 * q * q) / (e0 * me)), 2)];
const WAVES = [["a radio wave of one megahertz", 6.3e6], ["the wave from a microwave oven", 1.5e10], ["radar", 6.3e10], ["the wave of a body scanner", 1.9e11], ["the infrared light of a remote control", 2e15], ["infrared light from a glowing coal", 9.4e14], ["red light", 2.9e15], ["blue light", 4.1e15], ["very hard ultraviolet light", 1.9e17], ["a hospital X-ray", 8e19], ["a soft X-ray", 9.4e17]] as const;
const SLOW = "A slow one", MID = "A fast one, but below ω_p", HIGH = "A fast one, above ω_p", KINDS = [SLOW, MID, HIGH];
const WHAT: Record<string, string> = { [SLOW]: "It gets only skin deep and drives a current there", [MID]: "It cannot travel inside, and nearly all of it goes back", [HIGH]: "It goes through as through glass" };
/** Which kind it is, read off from n² of the metal with nothing left out. */
const kindOf = (N: number, tau: number, w: number): string => { const [a, b] = metal(N, tau, w); return b > Math.abs(a - 1) ? SLOW : a < 0 ? MID : HIGH; };
const whyKind = (k: number, up: number): Record<string, string> => ({
  [SLOW]: `For each radian of its swing an electron is hit ${num(1 / k, 2)} times. It drifts to and fro as with a battery, and the wave dies in a thin skin.`,
  [MID]: `It is ${num(k, 2)} times faster than the hits, so they hardly matter. But it is ${num(1 / up, 2)} times below ω_p, so the electrons cancel it and send it back.`,
  [HIGH]: `It is ${num(up, 2)} times faster than ω_p. The electrons come too late to cancel it, and it goes through.`,
});

/** The longest wave, in nm, that gets through a metal with 10²⁸ free electrons in each cubic meter. */
const EDGE = ((2 * Math.PI * c) / Math.sqrt((1e28 * q * q) / (e0 * me))) * 1e9;

const ideas: Idea[] = [
  {
    id: "shaking-charge", name: "Shaking charge joins the field", concept: true,
    spot: "The question asks what the charges in a clear thing do while light passes, or it gives P and E and asks for the index.",
    teach: [
      "Think of a full stadium. Everybody sits in a numbered seat, and nobody may leave. Now the whole crowd sways to the right, then to the left. Stretch a string across the stands: shoulders pass it, first one way, then the other. That is a current of people, though nobody goes anywhere. The electrons in glass are such a crowd, and light makes them sway.",
      "P tells how far the crowd has swayed, for all the charge in a cubic meter. The current is how fast that changes. A battery pushes the crowd to one side once, and there it stays: P is there, but no current. Light pushes to and fro some 500 million million times a second, and the current never rests.",
      "In the law for the magnetic field, this current stands right beside the change of E. So the wave does not go by E alone but by E + P/ε₀. Compare that with E, and you have the square of the index: n² = 1 + P/(ε₀ E).",
      "So P/(ε₀ E) is a score for how the material answers. In air it is 0.0006, in water 0.77, in window glass 1.25. If the charges swing against the push, the score is below zero, and so n is below 1. Always the same two moves: 1 plus the score, then the root.",
    ],
    see: {
      demo: { plot: "dispersion" },
      guess: "The curve \"index above 1\" tells how the electrons answer. Below 1 on the lower scale light shakes more slowly than their own rhythm, above 1 it shakes faster. Set the drag to 0.2. On which side do you expect the electrons to follow the push, and where will the curve lie on the other side?",
      saw: "Left of 1 the curve lies above zero: the electrons follow, and n is more than 1. Right of 1 it lies below zero: they swing against the push, and n is less than 1. Far to the right it creeps back toward zero, because the electrons can hardly follow at all.",
    },
    plan: [
      "Ask which charges can move, and whether something keeps shaking them.",
      "The current is how fast P changes. P standing still gives none.",
      "Find the sign: with the push the score P/(ε₀ E) is above zero, against it below.",
      "n² is 1 plus the score. Take the root at the very end.",
    ],
    say: {
      ask: "A friend says: \"Glass is an insulator, so light cannot do anything to its charges.\" What do you answer?",
      points: ["The electrons cannot leave, but they can shift", "Light shifts them back and forth all the time", "Moving charge is a current, wherever it goes", "This current changes the wave, and that is what the index is"],
      model: "The electrons in glass cannot leave their atoms, but they can be shifted a tiny bit. Light pushes them one way and then the other, again and again, so charge is moving all the time, and moving charge is a current. That current makes its own field and adds to the wave. If the light did nothing to the charges, glass would have an index of 1 and you could not see it at all.",
    },
    step: "The wave inside",
    before: { lesson: "refractive-index", what: "how the shaking electrons in glass send out waves that add up to a slower one" },
    make: oneOf({
      1: [
        (r) => {
          const filling = r.pick(["a sheet of plastic", "a slab of glass", "a layer of oil", "a thin disk of ceramic"]), it = `the ${filling.split(" ").at(-1)}`;
          return told(
            `Two metal plates have ${filling} between them. They are connected to an outlet, so the voltage swings back and forth 60 times a second. What happens in ${it}?`,
            ["Its charges shift back and forth, and that is a current", "Each electron stays with its molecule, but it moves, first one way and then the other. Moving charge is a current."],
            [["Nothing at all, because it is an insulator", "An insulator only keeps its charges from leaving. A field can still shift them a little.", "charges-must-travel"], ["Electrons run through it from one plate to the other", "Then it would be a conductor. Its electrons stay with their molecules and only sway.", "charges-must-travel"], ["The field carries charge across the gap", "A field has no charge that it could carry. It pushes on charge that is already there.", "light-is-stuff"]],
            [`The charges in ${it} are tied to their molecules, but the ties give way a little.`, "When the voltage swings one way, all of them shift one way. Then it swings back, and they shift back.", "So charge is moving all the time, and that is a current. It flows to and fro and never through."],
            "Every wall adapter and every touch screen works with currents of this kind.",
            "Put a sensitive meter into the wire: it shows a current that swings with the voltage, and more of it with the filling than with empty space between the plates.",
          );
        },
        (r) => {
          const thing = r.pick(["A slab of glass", "A piece of amber", "A plastic ruler", "A block of clear ice"]), time = r.pick(["an hour", "a day", "a week"]);
          return told(
            `${thing} has been lying between two charged metal plates for ${time}. Its charges are pushed apart a little, so P is large in it, and nothing changes any more. What about the current in it?`,
            ["There is none", "The current is how fast P changes. P is large, but it stands still."],
            [["It is large, because P is large", "How far the charges are shifted is one thing, how fast they move is another. These do not move.", "amount-for-change"], ["There never was one, since the charges of an insulator cannot move", "They did move, for a short moment, when the plates were charged. That was a current.", "charges-must-travel"]],
            ["When the plates were charged, the charges inside shifted. For that short moment there was a current.", "Since then they stay where they are. P has a size, but it does not change.", "The current is the rate of change of P, and that is zero."],
            "It is like a stretched rubber band. It is far from its rest, and nothing in it moves.",
            "If a current were still flowing, charge would go on piling up on the two faces, and P would still be growing. It is not.",
          );
        },
        (r) => {
          const [story, follows] = r.pick([
            ["Yellow light goes through water. The electrons there have their own rhythm in the ultraviolet, so they are fast enough to follow the push", true], ["Red light goes through a diamond, and its electrons swing along with the push", true], ["Infrared light runs through a glass fiber, and the electrons follow every push", true],
            ["X-rays go through a thin glass plate. They shake much faster than the electrons' own rhythm, so the electrons swing against the push", false], ["X-rays pass a sheet of aluminum, and the electrons lag so far that they move against the push", false], ["A radio wave of 20 megahertz crosses the high air. The free electrons there have no spring, and they swing against the push", false],
          ] as const);
          const above = "Above 1, so the crests run slower than c", below = "Below 1, so the crests run faster than c";
          return told(
            `${story}. Where does the index lie?`,
            follows ? [above, "The charges answer with the push, so P/(ε₀ E) is above zero and adds to the 1."] : [below, "The charges answer against the push, so P/(ε₀ E) is below zero and is taken away from the 1."],
            follows
              ? [[below, "That needs charges that swing against the push. These follow it.", "wrong-way-round"], ["Exactly 1, because no electron comes loose", "They need not come loose. Swaying in place is enough to change the wave.", "charges-must-travel"]]
              : [[above, "That is so when the charges follow the push. Here they swing against it, and that lowers n².", "one-is-the-floor"], ["Exactly 1, because nothing can be faster than light", "No signal can. The crests of a steady wave carry none, so they may outrun c.", "one-is-the-floor"]],
            [`The charges swing ${follows ? "with" : "against"} the push of the field, so P points ${follows ? "along" : "against"} E.`, `Then P/(ε₀ E) is ${follows ? "more" : "less"} than zero.`, `n² is 1 plus this number, so n is ${follows ? "above" : "below"} 1, and the crests, at c/n, run ${follows ? "slower" : "faster"} than c.`],
            follows ? "For light in water n is 1.33, in glass about 1.5, in diamond 2.4." : "For X-rays the index is below 1 by only a few millionths. For radio waves in the high air it can be far below.",
            follows ? "Seen as waves that add up: the reply of electrons that follow the push comes a quarter of a turn late, and the sum runs behind." : "Seen as waves that add up: the reply of electrons that swing against the push comes a quarter of a turn early, and the sum runs ahead.",
          );
        },
        (r) => {
          const [s, n] = r.pick(SCORES), thing = clearThing(r, n);
          return calc(r, {
            question: `In ${thing} the charges answer light so that P/(ε₀ E) is ${s}. What is its index?`,
            value: n, unit: "", hint: "Add the 1 for the field itself. That is n², so take the root.", why: `n² = 1 + ${s} = ${num(1 + s)}, and its root is ${n}.`,
            wrong: [[1 + s, "stopped-early", `${num(1 + s)} is n². The root is still missing.`, `1 + ${s} = ${num(1 + s)}`], [Math.sqrt(s), "left-one-out", "You left out the 1. It stands for the field of the light itself, which is there even in empty space.", `√${s} = ${num(Math.sqrt(s))}`], [1 + s / 2, "gas-rule", "Half the answer added to 1 is a short cut for gases, where the answer is tiny. Here it is not.", `1 + ${s} ÷ 2 = ${num(1 + s / 2)}`]],
            solution: [`The wave goes by E + P/ε₀. For each 1 of E there is ${s} more from the charges.`, `So n² = 1 + ${s} = ${num(1 + s)}.`, `The root of that is ${n}.`],
            sense: n > 2 ? "That is as high as in diamond, one of the highest there is among clear things." : `Clear liquids and solids lie between about 1.1 and 2.4, so ${n} fits.`,
            proof: () => solve((x) => x * x - (1 + s), 1, 4),
          });
        },
      ],
      2: [
        (r) => {
          const where = r.pick(["a window pane", "a glass of water", "a diamond", "a contact lens"]);
          return told(
            `Light makes P in ${where} swing like a pendulum: far to one side, through zero, far to the other side. At which moment is the current in it largest?`,
            ["When P passes through zero", "There P changes fastest, and the current is how fast P changes."],
            [["When P is largest", "Just there P turns around. For that moment it does not change, and the current is zero.", "amount-for-change"], ["It is always the same", "The charges speed up and slow down in every swing, so the current grows and shrinks with them.", "amount-for-change"], ["There is no current at any moment, since nothing gets through", "Charge that moves is a current, even if it comes back a moment later.", "charges-must-travel"]],
            ["The current is not P but how fast P changes.", "At the far ends P stops for a moment and turns around. There the current is zero.", "In the middle, where P is zero, the charges rush past fastest. There the current is largest."],
            "A child on a swing is fastest at the lowest point and stands still at the highest.",
            "Draw P as a wavy curve. It is steepest where it crosses the middle line and flat at its tops, and the current is the steepness.",
          );
        },
        (r) => {
          const block = r.pick(["a thick block of glass", "a deep tank of clear water", "a long glass fiber", "a large salt crystal"]);
          return told(
            `Light runs through ${block}. Its field pushes the charges sideways, across the way the light goes. Does charge pile up anywhere inside?`,
            ["No, each thin layer shifts sideways as a whole", "Along the direction of the push nothing differs from place to place. What leaves a spot on one side comes in on the other."],
            [["Yes, it gathers at the crests and runs along with them", "The charges stay with their atoms and only sway across the beam. The wave runs on, they do not.", "charges-must-travel"], ["Yes, the light pushes it toward the far end", "The push of a light wave is sideways, not forward. Light does not sweep charges along like a broom.", "light-is-stuff"]],
            ["Look at one small box inside. The field shifts charge out on its right side.", "At the same height in the beam the field is equally strong everywhere, so just as much comes in on the left side.", "The box stays neutral, and so does every other. All that the wave notices is the current."],
            "This is why the wave inside needs only one new term, the current, and not a charge as well.",
            "Charge gathers only where P grows or shrinks along its own direction. Here P points across the beam and changes only along the beam.",
          );
        },
        (r) => {
          const [a, la, b, lb] = r.pick([["red", 700, "violet", 400], ["infrared", 1000, "green", 500], ["yellow", 580, "ultraviolet", 290], ["red", 660, "blue", 440]] as const), k = la / lb;
          return calc(r, {
            question: `Two beams go through the same glass, one ${a}, ${num(la)} nm in air, and one ${b}, ${lb} nm. Suppose both shift the charges equally far, so P reaches the same size. How many times as large is the current that goes with the ${b} beam?`,
            value: k, unit: "times", hint: "The current is how fast P changes. Which beam shakes faster, and by how much?", why: `The ${b} beam shakes ${la} ÷ ${lb} = ${num(k)} times as fast, so P changes ${num(k)} times as fast.`,
            wrong: [[1, "amount-for-change", "P is the same, but the current is how fast P changes, and that is not the same."], [1 / k, "wrong-way-round", "A shorter wave shakes faster, not more slowly.", `${lb} ÷ ${la} = ${num(1 / k)}`], [2 * Math.PI * k, "hertz-or-radians", "A 2π is not needed here. It belongs to both beams, so in the comparison it cancels.", `6.283 × ${num(k)} = ${num(2 * Math.PI * k)}`]],
            solution: [`Both waves run at c in air, so the shorter one shakes faster: ${la} ÷ ${lb} = ${num(k)} times.`, "P makes equally large swings in both cases, but in the faster beam it has less time for each.", `So it changes ${num(k)} times as fast, and the current is ${num(k)} times as large.`],
            sense: "Walk the same room to and fro in half the time, and you must walk twice as fast.",
            proof: () => { const top = (l: number) => Math.max(...Array.from({ length: 4000 }, (_, i) => (Math.sin((2 * Math.PI * (i + 1) * 0.1) / l) - Math.sin((2 * Math.PI * i * 0.1) / l)) / 0.1)); return top(lb) / top(la); },
          });
        },
        (r) => {
          const [s, n] = r.pick(SCORES), what = capital(clearThing(r, n));
          return calc(r, {
            question: `${what} has the index ${n}. How large is P/(ε₀ E) in it, the answer of its charges?`,
            value: s, unit: "", hint: "Square the index first. Then take away the 1 that belongs to the field itself.", why: `${n}² = ${num(1 + s)}, and without the 1 of the field itself ${s} is left.`,
            wrong: [[n - 1, "stopped-early", "You took the 1 away from n. It belongs to n², so square first.", `${n} − 1 = ${num(n - 1)}`], [1 + s, "left-one-out", "That is n². It still has the 1 in it, which is the field of the light itself.", `${n}² = ${num(1 + s)}`], [2 * (n - 1), "gas-rule", "Twice n − 1 is the short cut for a gas. It leaves out a part that is no longer small.", `2 × ${num(n - 1)} = ${num(2 * (n - 1))}`]],
            solution: [`The law is n² = 1 + P/(ε₀ E). Here n² = ${n}² = ${num(1 + s)}.`, "The 1 is the field itself, which would be there in empty space too.", `What the charges add is ${num(1 + s)} − 1 = ${s}.`],
            sense: s > 1 ? "More than 1: the charges matter more to the wave than the field itself." : "Less than 1: the field itself still matters more to the wave than the charges.",
            proof: () => { let x = 0; while (Math.sqrt(1 + x) < n - 1e-9) x += 0.0005; return x; },
          });
        },
        (r) => {
          const [s, n] = r.pick(AGAINST), what = r.pick(["A short-wave signal goes up through the high air, where free electrons swing against the push", "A radio wave crosses a thin, hot cloud of free electrons near the Sun", "In a laboratory a microwave goes through a glowing gas full of free electrons"]);
          return calc(r, {
            question: `${what}. P/(ε₀ E) is −${s}. How fast do its crests run, compared with c?`,
            value: 1 / n, unit: "times c", hint: "First n² = 1 plus the answer, with its sign. The crests run at c/n.", why: `n² = 1 − ${s} = ${num(1 - s)}, so n = ${n}, and 1 ÷ ${n} = ${num(1 / n)}.`,
            wrong: [[n, "wrong-way-round", `${n} is the index. The crests run at c divided by it, which is more than c.`, `n = ${n}`], [1, "one-is-the-floor", "Only signals are held to c. The crests of a steady wave may run faster."], [1 / Math.sqrt(1 + s), "wrong-way-round", `The minus sign got lost. These charges swing against the push, so the ${s} is taken away.`, `1 + ${s} = ${num(1 + s)}`, `1 ÷ √${num(1 + s)} = ${num(1 / Math.sqrt(1 + s))}`]],
            solution: [`The charges swing against the push, so n² = 1 − ${s} = ${num(1 - s)}.`, `The root is n = ${n}, an index below 1.`, `The crests run at c/n: 1 ÷ ${n} = ${num(1 / n)} times c.`],
            sense: "More than c, and still nothing is wrong. The front of a new signal in this cloud comes in slower than c.",
            proof: () => 1 / solve((x) => x * x - 1 + s, 0, 1),
          });
        },
      ],
      3: [
        (r) => {
          const [s, n] = r.pick(SCORES.slice(2, 9)), minus = r.pick([0.15, 0.2, 0.25, 0.3, 0.4]), plusPart = round(s + minus, 4), all = Math.sqrt(1 + plusPart + minus);
          return calc(r, {
            question: `A clear crystal has two kinds of electrons. For a certain light the first kind follows the push and gives P/(ε₀ E) = ${plusPart}. The second kind has a slower rhythm of its own, swings against the push and gives −${minus}. What is the index?`,
            value: n, unit: "", hint: "Both kinds make up one P. Add them with their signs, then the 1, then the root.", why: `1 + ${plusPart} − ${minus} = ${num(1 + s)}, and its root is ${n}.`,
            wrong: [[all, "wrong-way-round", "You added the second kind. It swings against the push, so it takes something away.", `1 + ${plusPart} + ${minus} = ${num(1 + plusPart + minus)}`, `√${num(1 + plusPart + minus)} = ${num(all)}`], [1 + s, "stopped-early", "That is n². The root is still missing.", `1 + ${plusPart} − ${minus} = ${num(1 + s)}`], [Math.sqrt(1 + plusPart), "left-one-out", "The second kind of electron was left out.", `√${num(1 + plusPart)} = ${num(Math.sqrt(1 + plusPart))}`], [Math.sqrt(s), "left-one-out", "The 1 of the field itself was left out.", `√${s} = ${num(Math.sqrt(s))}`]],
            solution: ["All the charges together make one P, whoever they belong to.", `The two kinds pull opposite ways: ${plusPart} − ${minus} = ${s}.`, `So n² = 1 + ${s} = ${num(1 + s)}.`, `The root is ${n}.`],
            sense: "The second kind lowers the index a little, as it should. Real glass has both kinds: electrons with their rhythm in the ultraviolet, and whole atoms with theirs in the infrared.",
            proof: () => { let field = 1; for (const part of [plusPart, -minus]) field += part; return solve((x) => x * x - field, 0, 4); },
          });
        },
        (r) => {
          const metalName = r.pick(["silver", "aluminum", "sodium", "potassium"]), s = r.pick([3, 5, 8, 10]);
          return told(
            `Light falls on ${metalName}. Its free electrons swing against the push so strongly that P/(ε₀ E) is −${s}. What does that mean for the wave inside?`,
            ["It cannot travel, the field only fades", `n² is 1 − ${s} = −${s - 1}. No ordinary number has such a square, so there are no crests that move on.`],
            [[`It travels with an index of ${num(Math.sqrt(s - 1))}`, "You dropped the minus sign under the root. That sign is just what stops the wave.", "wrong-way-round"], ["This cannot happen, since n² is never below 1", "It can. With charges that swing against the push, n² can fall below 1 and even below zero.", "one-is-the-floor"], [`It travels with an index of ${num(Math.sqrt(1 + s))}`, "That would be right if the electrons followed the push. They swing against it.", "wrong-way-round"]],
            [`n² = 1 + P/(ε₀ E) = 1 − ${s} = −${s - 1}.`, "The root of a negative number has no ordinary part, only a part with i in it.", "The ordinary part would make crests that move on, and there is none. The part with i makes the field fade.", "So the field reaches in a little and dies out, and the light goes back."],
            "That is a mirror. Most of what makes metals shine is in this one minus sign.",
            "Look at the bend of the field from place to place. It is −n² times ω²/c² times E, and with n² below zero the curve bends away from the axis. That is the shape of something that fades, not of a wave.",
          );
        },
        (r) => {
          const [glass, s] = r.pick([["window glass", 1.25], ["water", 0.77], ["diamond", 4.76], ["clear plastic", 1.22]] as const), [light, w] = r.pick([["red", 2.9e15], ["green", 3.5e15], ["blue", 4.1e15], ["violet", 4.6e15]] as const), E = r.pick([600, 700, 800, 900]), P = s * e0 * E, j = w * P * 1e-6;
          return calc(r, {
            question: `Sunlight has a field of about ${E} volts per meter. In ${glass} P is ${s} ε₀ E, and ${light} light shakes with ω = ${num(w)}. With ε₀ = 8.854 × 10⁻¹², how large is the current when it is largest, in amperes through each square millimeter?`,
            value: j, unit: "A", hint: "For something that swings, the greatest rate of change is ω times its greatest size. A square millimeter is a millionth of a square meter.", why: `P = ${num(P)}, times ω gives ${num(w * P)} A through a square meter, and a millionth of that through a square millimeter.`,
            wrong: [[0, "charges-must-travel", `No current gets through ${glass}, that is true. But its charges sway, and that is a current to and fro.`], [j / (2 * Math.PI), "hertz-or-radians", "You used turns per second. The rate of change needs ω, in radians.", `${num(w)} ÷ 6.283 = ${num(w / 2 / Math.PI)}`, `${num(w / 2 / Math.PI)} × ${num(P)} = ${num((w * P) / 2 / Math.PI)}, and a millionth of that is ${num(j / 2 / Math.PI)} A`], [j * 1e6, "size-lost", "That is the current through a whole square meter.", `${num(w)} × ${num(P)} = ${num(w * P)}`]],
            solution: [`P = ${s} × 8.854 × 10⁻¹² × ${E} = ${num(P)} coulombs for each square meter.`, `A swing of size P that turns through ω radians each second changes at most by ω P: ${num(w)} × ${num(P)} = ${num(w * P)} each second.`, `That is the current through a square meter, in amperes. Through a square millimeter it is a millionth: ${num(j)} A.`],
            sense: `The wire of a lamp carries about 5 A through each square millimeter. In sunlight ${glass} carries more, and yet no charge gets farther than a tiny part of an atom.`,
            proof: () => { const dt = 1e-20; return ((P * Math.sin(w * dt) - P * Math.sin(-w * dt)) / (2 * dt)) * 1e-6; },
          });
        },
        (r) => {
          const [what, s, N, count] = r.pick([["water", 0.77, 2.7e29, "2.7 × 10²⁹"], ["window glass", 1.25, 4e29, "4 × 10²⁹"], ["diamond", 4.76, 7e29, "7 × 10²⁹"]] as const), [beam, E] = r.pick([["Sunlight", 800], ["The beam of a laser pointer", 1900], ["A laser that cuts steel", 3e6]] as const), x = (s * e0 * E) / (N * q);
          return calc(r, {
            question: `${beam} has a field of about ${num(E)} volts per meter. In ${what} it makes P = ${s} ε₀ E, and ${count} electrons in each cubic meter share in it. How far does each of them move from its place? ε₀ is 8.854 × 10⁻¹², and an electron has 1.602 × 10⁻¹⁹ coulombs.`,
            value: x, unit: "m", hint: "P is the number of electrons times their charge times how far they move.", why: `P = ${num(s * e0 * E)}, and N q = ${num(N * q)}. Dividing gives ${num(x)} m.`,
            wrong: [[(s * e0 * E) / N, "left-one-out", "The charge of an electron was left out. P counts charge times distance.", `${num(s * e0 * E)} ÷ ${num(N)} = ${num((s * e0 * E) / N)}`], [(e0 * E) / (N * q), "left-one-out", `The ${s} was left out. It says how strongly ${what} answers.`, `${num(e0 * E)} ÷ ${num(N * q)} = ${num((e0 * E) / (N * q))}`], [(N * q) / (s * e0 * E), "wrong-way-round", "You divided the other way around. More electrons must each move less for the same P.", `${num(N * q)} ÷ ${num(s * e0 * E)} = ${num((N * q) / (s * e0 * E))}`]],
            solution: ["P is all the charge in a cubic meter times how far it has moved: P = N q x.", `P = ${s} × 8.854 × 10⁻¹² × ${num(E)} = ${num(s * e0 * E)}.`, `N q = ${num(N)} × 1.602 × 10⁻¹⁹ = ${num(N * q)}.`, `So x = ${num(s * e0 * E)} ÷ ${num(N * q)} = ${num(x)} m.`],
            sense: `An atom is about 10⁻¹⁰ m wide, ${num(1e-10 / x, 1)} times as much. The swing is unbelievably small, and there are so many electrons that it still bends light.`,
            proof: () => solve((d) => Math.log((N * q * d) / (s * e0 * E)), 1e-25, 1e-9),
          }, true);
        },
        (r) => {
          const thing = r.pick(["glass", "clear plastic", "water"]);
          return told(
            `For visible light ${thing} has an index well above 1, for X-rays just below 1. The electrons are the same ones. What has changed?`,
            ["X-rays shake faster than the electrons' own rhythm, so these swing against the push", "Below their own rhythm electrons follow a push, above it they swing against it. The sign of P turns over, and with it the side of 1 on which n lies."],
            [["X-rays are so strong that they tear the electrons loose", "A few are knocked out, but that is not what makes the index. A weak X-ray beam has the same index as a strong one.", "charges-must-travel"], ["X-rays are small enough to slip between the electrons", "X-rays are no small things that slip through. They push on every electron on their way, only very fast.", "light-is-stuff"], ["Nothing, an index below 1 must be an error in the measurement", "It is real. X-ray telescopes are built on it.", "one-is-the-floor"]],
            ["The index comes from the sign and size of P/(ε₀ E).", "Visible light is slower than the electrons' own rhythm. They follow, P points along E, and n is above 1.", "X-rays are far above that rhythm. The electrons swing against the push, P points against E, and n is below 1.", "They also hardly get anywhere in so short a time, so n is below 1 by only a few millionths."],
            "Try it with a weight on a rubber band: move your hand slowly and the weight goes with it. Move it quickly and the weight goes the other way.",
            "In the formula for one electron, ω₀² − ω² stands below the line. It is above zero for slow shaking and below zero for fast shaking, whatever the material.",
          );
        },
      ],
    }),
  },
  {
    id: "neighbors", name: "Neighbors help: from gas to liquid",
    spot: "The same molecules sit closer together or farther apart: a gas becomes a liquid, a liquid warms up or freezes, and you want the new index.",
    teach: [
      "Stand alone on a trampoline and jump: you go up a little. Now let the friends around you jump in step with you. Everyone's push moves the sheet for everyone else, so all of you go higher, with no more effort. Molecules in light are like that. Each one shakes, and its shaking pushes its neighbors along.",
      "Follow it in rounds. Let N α be 0.6. In the first round the light alone makes an answer of 0.6. A third of that, 0.2, comes back as an extra push from the neighbors. That makes 0.12 more, of which a third comes back again, and so on. The rounds get smaller, and the sum is 0.6 ÷ (1 − 0.2) = 0.75. So the neighbors have turned 0.6 into 0.75.",
      "That is all there is in n² = 1 + N α/(1 − N α/3). The top is what each molecule would do alone. The bottom is the help. In a gas N α is less than a thousandth, and the help cannot be measured. In a liquid it decides.",
      "And N α itself is easy to carry over. The α belongs to one molecule and stays. N only counts molecules, so it goes with the density. A liquid 800 times as dense as its gas has 800 times the N α.",
    ],
    see: {
      demo: { plot: "neighbors" },
      guess: "The scale below is N α. One curve is what you get with the neighbors' help, the other without it. At N α = 0.5 they are close: 1.60 and 1.50. Make N α three times as large, 1.5. Will the gap also be three times as large?",
      saw: "At 1.5 it is 4.00 against 2.50. The gap has grown from 0.1 to 1.5, fifteen times. At 2.5 the helped curve is already at 16, and at 3 it has no end. (The height is κ, the square of the index for slow fields.)",
    },
    plan: [
      "Find N α for the thin gas: twice n − 1.",
      "Multiply by how many times denser the thing is. The molecule's own α stays.",
      "Divide by 1 − N α/3 for the help of the neighbors, and add 1. That is n².",
      "Take the root, and compare: a liquid or solid should come out between 1.1 and 1.7 or so.",
    ],
    say: {
      ask: "How can you find out how strongly water bends light when all you may touch is steam?",
      points: ["The molecules are the same in both", "Measure the index of the steam to get N α", "Scale it up with the density", "Then add the push of the neighbors"],
      model: "Steam and water have the same molecules, so each one answers light in the same way. I measure how strongly the steam bends light and get N α for the steam. Water is over a thousand times denser, so its N α is that many times larger. Then one more thing: in water the molecules touch, and each one is also pushed by its shaking neighbors. So I divide by 1 minus a third of N α, add 1 and take the root.",
    },
    step: "Now the neighbors",
    before: { lesson: "inside-dielectrics", what: "why the neighbors add P/(3 ε₀) to the field in a small round hole" },
    make: oneOf({
      1: [
        (r) => {
          const a = r.int(6, 26) * 0.05, A = round(a, 3), f = 1 / (1 - A / 3), what = r.pick(["a liquid", "a clear solid", "a cold liquid", "a clear crystal"]);
          return calc(r, {
            question: `In ${what} N α is ${num(A)}. The light alone pushes each molecule with the field E, and the shaking neighbors push too. How many times as large as E is the push that each molecule feels?`,
            value: f, unit: "times", hint: "The neighbors give back a third of the answer, round after round. That adds up to 1/(1 − N α/3).", why: `1 − ${num(A)} ÷ 3 = ${num(1 - A / 3)}, and 1 ÷ ${num(1 - A / 3)} = ${num(f)}.`,
            wrong: [[1, "gas-rule", "That is so in a gas, where the neighbors are far away. Here they touch."], [1 + A / 3, "stopped-early", "That is only the first round. The neighbors shake harder too, because they are helped as well.", `1 + ${num(A)} ÷ 3 = ${num(1 + A / 3)}`], [1 - A / 3, "wrong-way-round", "This would make the push weaker. The neighbors help, so it must be more than E.", `1 − ${num(A)} ÷ 3 = ${num(1 - A / 3)}`], [1 / (1 - A), "left-one-out", "The neighbors give back a third of the answer, not all of it.", `1 ÷ (1 − ${num(A)}) = ${num(1 / (1 - A))}`]],
            solution: [`The neighbors add P/(3 ε₀), a third of the whole answer of the ${what.split(" ").at(-1)}.`, `But that answer is itself made by the stronger push. If the push is F times E, then F = 1 + F × ${num(A)} ÷ 3.`, `Now F stands on both sides. Bring them together: F × (1 − ${num(A / 3)}) = 1.`, `So F = 1 ÷ ${num(1 - A / 3)} = ${num(f)}.`],
            sense: `A little more than 1 is right for a small N α. At N α = 3 the neighbors would hold each other up without any light.`,
            proof: () => 1 + rounds(A) / 3,
          });
        },
        (r) => {
          const [gas, d, m, dense] = r.pick(GASES), k = 10 * Math.round(r.pick(dense) / d / 10), v = 2 * m * k;
          return calc(r, {
            question: `Thin ${gas} has n − 1 = ${dec(m)}. As a liquid it is ${num(k)} times as dense. How large is N α in the liquid?`,
            value: v, unit: "", hint: "In a thin gas n − 1 is only half of N α. And N α goes with the density.", why: `In the gas N α is 2 × ${dec(m)} = ${dec(2 * m)}. The liquid has ${num(k)} times as many molecules in each cubic meter.`,
            wrong: [[m * k, "stopped-early", "You carried over n − 1. In a gas that is only half of N α.", `${dec(m)} × ${num(k)} = ${num(m * k)}`], [2 * m, "left-one-out", "That is N α of the gas. In the liquid there are many more molecules in each cubic meter.", `2 × ${dec(m)} = ${dec(2 * m)}`], [(m * k) / 2, "wrong-way-round", "You halved where you should double. N α is the larger one of the two.", `${dec(m)} × ${num(k)} ÷ 2 = ${num((m * k) / 2)}`]],
            solution: [`For a thin gas n = 1 + ½ N α, so N α = 2 × ${dec(m)} = ${dec(2 * m)}.`, "The molecules stay the same, so α stays. Only N, their number in each cubic meter, grows.", `It grows ${num(k)} times: ${dec(2 * m)} × ${num(k)} = ${num(v)}.`],
            sense: "For most liquids N α lies between about 0.1 and 1. This is no longer a tiny number, so the neighbors will matter.",
            proof: () => { let sum = 0; for (let i = 0; i < k; i++) sum += m + m; return sum; },
          });
        },
        (r) => {
          const [what, n, p, more] = r.pick([["Water freezes", 1.333, 9, true], ["Ice melts", 1.31, 8, false], ["Water is heated far above 100 °C in a strong, closed pot", 1.333, r.pick([6, 7, 8, 10, 12]), true], ["Benzene is warmed from a cold day to near its boiling point", 1.501, r.pick([7, 8]), true], ["Glycerin is heated", 1.473, r.pick([6, 7, 8]), true], ["Olive oil is heated in a pan", 1.467, r.pick([7, 8, 9, 10]), true], ["The wax of a candle melts", 1.44, r.pick([10, 11, 12, 13, 14]), true]] as const);
          const A = round(3 * L(n), 3), k = more ? 1 + p / 100 : 1 - p / 100, v = A / k, turned = A * k;
          return calc(r, {
            question: `${what} and takes up ${p} percent ${more ? "more" : "less"} room. Before, its N α was ${num(A)}. What is it afterwards?`,
            value: v, unit: "", hint: `The same molecules now have ${more ? "more" : "less"} room. How many of them are in one cubic meter now?`, why: `The same molecules fill ${num(k)} times the room, and ${num(A)} ÷ ${num(k)} = ${num(v)}.`,
            wrong: [[turned, "wrong-way-round", more ? "More room means fewer molecules in each cubic meter, so N α must fall." : "Less room means more molecules in each cubic meter, so N α must rise.", `${num(A)} × ${num(k)} = ${num(turned)}`], [A, "left-one-out", "That is the old value. The α of a molecule stays, but N counts the molecules in a cubic meter, and that has changed."], [more ? v / 100 : v * 100, "size-lost", `It gets ${more ? "thinner" : "denser"} by ${p} percent, not a hundred times. ${more ? "Steam is that thin, but not this." : "Only when steam turns to water does it change that much."}`], [n - 1, "stopped-early", "That is n − 1 from before the change, which is another quantity. Go by the number of molecules in a cubic meter."]],
            solution: ["Each molecule stays as it is, so α does not change.", `The same number of molecules now fills ${num(k)} times the room. So there are ${more ? "fewer" : "more"} in each cubic meter: divide by ${num(k)}.`, `N α = ${num(A)} ÷ ${num(k)} = ${num(v)}.`],
            sense: `A small change, as it should be. The index ${more ? "falls" : "rises"} a little too.`,
            proof: () => solve((x) => x * k - A, 0, 3),
          });
        },
      ],
      2: [
        (r) => {
          const [gas, d, m, dense, state] = r.pick(GASES), D = r.pick(dense), k = D / d, A = 2 * m * k, n = indexOf(A), plain = Math.sqrt(1 + A);
          return calc(r, {
            question: `${capital(gas)} gas with a density of ${num(d)} kg in each cubic meter has n − 1 = ${dec(m)}. As ${state} it has ${num(D)} kg in each cubic meter. How large is n − 1 then?`,
            value: n - 1, unit: "", hint: "Find N α of the gas, scale it with the density, divide by 1 − N α/3, add 1 and take the root. Take away the 1 at the end.", why: `N α = 2 × ${dec(m)} × ${num(k, 4)} = ${num(A)}. With the neighbors n² = ${num(n * n)}, and n = ${num(n, 4)}.`,
            wrong: [[plain - 1, "gas-rule", "The neighbors are missing. This is what the molecules would do if they did not feel each other.", `√(1 + ${num(A)}) − 1 = ${num(plain - 1)}`], [n * n - 1, "stopped-early", "That is n² − 1. The root still has to be taken before the 1 goes away.", `n² − 1 = ${num(n * n - 1)}`], [A / 2, "grows-evenly", "You let n − 1 grow evenly with the density. That works only as long as it is tiny.", `${dec(m)} × ${num(k, 4)} = ${num(A / 2)}`], [m, "left-one-out", "That is still the gas. The density of the dense stuff did not get its turn."]],
            solution: [`In the gas N α is twice n − 1: ${dec(2 * m)}.`, `The density grows ${num(D)} ÷ ${num(d)} = ${num(k, 4)} times, and N α with it: ${num(A, 4)}.`, `The neighbors help: ${num(A, 4)} ÷ (1 − ${num(A / 3, 4)}) = ${num(n * n - 1, 4)}.`, `So n² = ${num(n * n, 4)} and n = ${num(n, 4)}.`, `n − 1 = ${num(n - 1)}.`],
            sense: `Without the neighbors it would be only ${num(plain - 1)}. The true value for a substance like this is close to what we found, though we only looked at its gas.`,
            proof: () => { const gasA = solve((a) => indexOf(a) - 1 - m, 0, 0.1); return indexOf(gasA * k) - 1; },
          });
        },
        (r) => {
          const [liquid, n0, hot] = r.pick([["Water", 1.333, [6, 8, 9, 10, 12]], ["Benzene", 1.501, [6, 7, 8]], ["Alcohol", 1.361, [5, 6]], ["Olive oil", 1.467, [6, 8, 10, 12]], ["Glycerin", 1.473, [5, 6, 7, 8]], ["Melted wax", 1.44, [6, 8, 10]]] as const), swell = r.chance(0.6), p = r.pick(swell ? (hot as readonly number[]) : [5, 6, 8, 10, 12, 15]), k = swell ? 1 / (1 + p / 100) : 1 + p / 100, l = L(n0) * k, n = fromL(l);
          return calc(r, {
            question: swell ? `${liquid} has the index ${n0}. ${liquid !== "Water" ? "It is warmed until it" : p === 9 ? "It freezes and" : "It is heated far above 100 °C in a strong, closed pot, until it"} takes up ${p} percent more room. What is n − 1 now?` : `${liquid} has the index ${n0}. Under an enormous pressure it is squeezed until it is ${p} percent denser. What is n − 1 now?`,
            value: n - 1, unit: "", hint: "The number that goes with the density is (n² − 1)/(n² + 2). Work it out, scale it, and turn it back into n with n² = (1 + 2 L)/(1 − L).", why: `(n² − 1)/(n² + 2) goes from ${num(L(n0), 4)} to ${num(l, 4)}, and that belongs to n = ${num(n, 4)}.`,
            wrong: [[n0 * k - 1, "grows-evenly", "You scaled the whole index. Empty space already has 1, and that part does not change with the density.", `${n0} ${swell ? "÷" : "×"} ${num(1 + p / 100)} − 1 = ${num(n0 * k - 1)}`], [n0 - 1, "left-one-out", "That is the old value. The molecules are the same, but their number in each cubic meter has changed."], [fromL(L(n0) / k) - 1, "wrong-way-round", swell ? "More room means fewer molecules in each cubic meter, so the index must fall." : "Denser means more molecules in each cubic meter, so the index must rise.", `${num(L(n0), 4)} ${swell ? "×" : "÷"} ${num(1 + p / 100)} = ${num(L(n0) / k, 4)}`, `That L belongs to n = ${num(fromL(L(n0) / k), 4)}, so n − 1 = ${num(fromL(L(n0) / k) - 1)}`], [n * n - 1, "stopped-early", "That is n² − 1. Take the root first.", `${num(n * n, 4)} − 1 = ${num(n * n - 1, 4)}`]],
            solution: [`What goes with the density is L = (n² − 1)/(n² + 2). Before: n² = ${num(n0 * n0, 4)}, so L = ${num(n0 * n0 - 1, 4)} ÷ ${num(n0 * n0 + 2, 4)} = ${num(L(n0), 4)}.`, swell ? `The same molecules fill ${num(1 + p / 100)} times the room, so L falls to ${num(L(n0), 4)} ÷ ${num(1 + p / 100)} = ${num(l, 4)}.` : `There are ${num(1 + p / 100)} times as many molecules in each cubic meter, so L = ${num(L(n0), 4)} × ${num(1 + p / 100)} = ${num(l, 4)}.`, `Back to n: n² = (1 + 2 L)/(1 − L) = ${num(1 + 2 * l, 4)} ÷ ${num(1 - l, 4)} = ${num(n * n, 4)}.`, `n = ${num(n, 4)}, so n − 1 = ${num(n - 1)}.`],
            sense: `n − 1 ${swell ? "fell" : "rose"} by about ${num(100 * Math.abs(n - n0) / (n0 - 1), 1)} percent, much like the density. ${swell ? "The shimmering streaks in a hot pan of oil come from such changes." : "At the bottom of the deepest sea, water is squeezed by about 5 percent."}`,
            proof: () => { const a = solve((x) => indexOf(x) - n0, 0, 2); return indexOf(a * k) - 1; },
          });
        },
      ],
      3: [
        (r) => {
          const [name, n, k] = r.pick([["benzene", 1.5, 250], ["alcohol", 1.36, 380], ["carbon disulfide", 1.63, 370], ["water", 1.333, 1240], ["ether", 1.35, 210], ["acetone", 1.36, 300]] as const), times = r.pick([0.5, 1, 2]), K = k / times, m = (3 * L(n)) / (2 * K), simple = (n - 1) / K;
          return calc(r, {
            question: `Now go the other way. Liquid ${name} has the index ${n}. Its vapor in a bottle is ${num(K)} times thinner. How large is n − 1 for the vapor?`,
            value: m, unit: "", hint: "3 (n² − 1)/(n² + 2) is N α. Find it for the liquid, thin it out, and use n − 1 = ½ N α for the vapor.", why: `The liquid has N α = 3 × ${num(L(n), 4)} = ${num(3 * L(n), 4)}. The vapor has ${num(K)} times less, and n − 1 is half of that.`,
            wrong: [[2 * m, "stopped-early", "That is N α of the vapor. For a thin gas n − 1 is half of it.", `${num(3 * L(n), 4)} ÷ ${num(K)} = ${dec(2 * m)}`], [m / 3, "left-one-out", "The 3 in front of (n² − 1)/(n² + 2) was left out.", `${num(L(n), 4)} ÷ ${num(K)} ÷ 2 = ${dec(m / 3)}`], [(n * n - 1) / (2 * K), "gas-rule", "You took n² − 1 of the liquid for N α. But a part of it comes from the neighbors, and the vapor has none near.", `(${num(n * n, 4)} − 1) ÷ ${num(K)} ÷ 2 = ${dec((n * n - 1) / (2 * K))}`], [simple, "grows-evenly", "You thinned out n − 1 itself. It does not go evenly with the density all the way from the liquid.", `${num(n - 1)} ÷ ${num(K)} = ${dec(simple)}`]],
            solution: [`For the liquid n² = ${num(n * n, 4)}, so (n² − 1)/(n² + 2) = ${num(n * n - 1, 4)} ÷ ${num(n * n + 2, 4)} = ${num(L(n), 4)}.`, `Three times that is N α: ${num(3 * L(n), 4)}. This number counts molecules and nothing else.`, `The vapor has ${num(K)} times fewer: ${num(3 * L(n), 4)} ÷ ${num(K)} = ${dec(2 * m)}.`, `It is so thin that n − 1 is half of N α: ${dec(m)}.`],
            sense: name === "water" ? "For air it is about 0.0003. Steam is a thin gas too, so a number of this size is right." : "For air it is about 0.0003. These molecules are larger and hold more electrons, so a few times as much is a sound size.",
            proof: () => { const a = solve((x) => indexOf(x) - n, 0, 2); return indexOf(a / K) - 1; },
          }, true);
        },
        (r) => {
          const [gas, d, m, , , solid] = r.pick(GASES.filter((x) => x[2] > 0.0002 && x[0] !== "chlorine")), n = r.pick([1.1, 1.15, 1.2, 1.25, 1.3]), k = (3 * L(n)) / (2 * m), D = k * d;
          return calc(r, {
            question: `${capital(gas)} gas with ${num(d)} kg in each cubic meter has n − 1 = ${dec(m)}. It is squeezed until its index is ${n}. How many kilograms are in each cubic meter then?`,
            value: D, unit: "kg", hint: "Which N α belongs to the new index? 3 (n² − 1)/(n² + 2) tells you. Compare it with N α of the thin gas.", why: `For n = ${n} N α must be ${num(3 * L(n), 4)}, which is ${num(k, 4)} times as much as in the thin gas.`,
            wrong: [[((n - 1) / m) * d, "grows-evenly", "You let n − 1 grow evenly with the density. Up here the neighbors help, so less density is needed.", `${num(n - 1)} ÷ ${dec(m)} = ${num((n - 1) / m, 4)}`, `× ${num(d)} = ${num(((n - 1) / m) * d)} kg`], [((n * n - 1) / (2 * m)) * d, "gas-rule", "The neighbors are missing. They do a part of the work, so less gas is needed.", `(${num(n * n, 4)} − 1) ÷ ${dec(2 * m)} = ${num((n * n - 1) / (2 * m), 4)}`, `× ${num(d)} = ${num(((n * n - 1) / (2 * m)) * d)} kg`], [2 * D, "stopped-early", "You compared N α with n − 1 of the gas. The gas has twice n − 1 as its N α.", `${num(3 * L(n), 4)} ÷ ${dec(m)} × ${num(d)} = ${num(2 * D)} kg`], [k, "stopped-early", `${num(k, 4)} is how many times denser it must be. The question asks for kilograms.`]],
            solution: [`What n = ${n} asks for: n² = ${num(n * n, 5)}, and 3 × ${num(n * n - 1, 4)} ÷ ${num(n * n + 2, 5)} = ${num(3 * L(n), 4)}. That is N α.`, `What the thin gas has: 2 × ${dec(m)} = ${dec(2 * m)}.`, `So it must be ${num(3 * L(n), 4)} ÷ ${dec(2 * m)} = ${num(k, 4)} times as dense.`, `${num(k, 4)} × ${num(d)} = ${num(D)} kg.`],
            sense: D < solid ? `As a cold liquid ${gas} has about ${num(solid)} kg in each cubic meter, so this is still thinner than the liquid: a gas under a very high pressure.` : `That is denser than cold liquid ${gas}, with about ${num(solid)} kg. It takes an enormous pressure.`,
            proof: () => { const one = solve((a) => indexOf(a) - 1 - m, 0, 0.1); return solve((x) => indexOf((one * x) / d) - n, d, 5000); },
          });
        },
        (r) => {
          const [gas, d, m, , , solid] = r.pick(GASES.filter((x) => x[2] > 0.0001)), start = r.pick([1, 2, 5, 10]), D = (3 * d) / (2 * m);
          return calc(r, {
            question: `In thin ${gas}, with ${num(round(d * start, 4))} kg in each cubic meter, n − 1 is ${dec(round(m * start, 4))}. Squeeze it without end, and one day the neighbors push each other so hard that 1 − N α/3 is zero. Then the electrons need no push from outside any more: they are free, and it is a metal. At how many kilograms in each cubic meter should that be?`,
            value: D, unit: "kg", hint: "1 − N α/3 is zero when N α is 3. How many times denser than the thin gas is that?", why: `N α must become 3. In the gas it is ${dec(2 * m * start)}, so it must be ${num(3 / (2 * m * start), 4)} times as dense.`,
            wrong: [[D / 3, "left-one-out", "N α must reach 3, not 1. Each molecule gets only a third of the answer back.", `1 ÷ ${dec(2 * m * start, 4)} × ${num(d * start)} = ${num(D / 3)} kg`], [2 * D, "stopped-early", "You took n − 1 for N α. In a thin gas N α is twice that.", `3 ÷ ${dec(m * start, 4)} × ${num(d * start)} = ${num(2 * D)} kg`], [3 / (2 * m * start), "stopped-early", "That is how many times denser it must be. Multiply by the density of the thin gas."]],
            solution: ["The help of the neighbors has no end when 1 − N α/3 = 0, so N α = 3.", `In the thin gas N α is 2 × ${dec(m * start)} = ${dec(2 * m * start)}.`, `So it must become 3 ÷ ${dec(2 * m * start)} = ${num(3 / (2 * m * start), 4)} times as dense.`, `${num(3 / (2 * m * start), 4)} × ${num(d * start)} = ${num(D)} kg in each cubic meter.`],
            sense: gas === "xenon" ? "Solid xenon does turn into a metal, at more than a million times the pressure of the air. The measured density is about 12,300 kg. This little formula from a gas is right within a few percent!" : `As a cold liquid it has ${num(solid)} kg. Xenon has been squeezed this far, and it became a metal at about 12,300 kg, close to what this rule says for it.`,
            proof: () => { const one = solve((a) => indexOf(a) - 1 - m * start, 0, 0.1); return solve((x) => 1 - ((one * x) / (d * start)) * (1 / 3), d, 1e6); },
          });
        },
      ],
    }),
  },
  {
    id: "mixtures", name: "Every gram does its own job",
    spot: "Two things are mixed, such as sugar and water, or you know what one gram does and need the index, or the index has to tell what is in the bottle.",
    teach: [
      "Fill a shopping bag with 3 kg of apples and 2 kg of pears. What do you pay? The apples cost what apples cost, whether there are pears in the bag or not. You work out each fruit on its own and add. Molecules in light behave like that, once you use the right number.",
      "The right number is L = (n² − 1)/(n² + 2). The index itself does not add up, and neither does n². But in L the neighbors' help is already divided out, so L only counts molecules: twice as many, twice the L. Each gram brings a fixed piece of L: water 0.206, glycerin 0.223, alcohol 0.280.",
      "So the way from the bottle to the index has three moves. What does the average gram bring? Take the shares: 30 percent alcohol means 0.7 × 0.206 + 0.3 × 0.280. How many grams are in a cubic centimeter? Multiply by the density. Now you have L. Then turn it back into n with n² = (1 + 2 L)/(1 − L).",
      "The way back works too, and that is how it earns its money. Read off n, work out L, divide by the density, and you know what the average gram does. That tells you how much sugar or antifreeze is in it.",
    ],
    plan: [
      "Write down what one gram of each kind brings.",
      "Mix them by their shares to get what the average gram brings.",
      "Multiply by the density. The result is L = (n² − 1)/(n² + 2).",
      "For the index: n² = (1 + 2 L)/(1 − L), then the root. Backward: start from n and undo each step.",
    ],
    say: {
      ask: "How can a drop of grape juice in a small instrument tell a grower how sweet the grapes are?",
      points: ["Sugar makes the juice denser", "More molecules in each cubic centimeter bend light more", "A gram of sugar does as much as a gram of water", "So the index gives the density, and the density gives the sugar"],
      model: "The instrument reads off how much the juice bends light. Every gram in the juice adds its own fixed share to that, and it happens that a gram of sugar adds as much as a gram of water. So the only thing that counts is how many grams are packed into each cubic centimeter. Sugar makes the juice denser, so a higher index means a denser juice, and that means more sugar.",
    },
    step: "Mixtures",
    make: oneOf({
      1: [
        (r) => {
          const [what, low, high] = r.pick([["Orange juice", 104, 106], ["Grape juice", 105, 112], ["Maple syrup", 131, 134], ["Sugar syrup", 115, 134], ["Honey", 139, 143], ["Apple juice", 104, 107]] as const), D = r.int(low, high) / 100, l = 0.206 * D, n = fromL(l);
          return calc(r, {
            question: `${what} has a density of ${D} grams per cubic centimeter. Each gram gives 0.206, whether it is sugar or water. How far does its index lie above 1? Give n − 1.`,
            value: n - 1, unit: "", hint: "First L = 0.206 times the density. Then n² = (1 + 2 L)/(1 − L). Take the root, and take away the 1 at the very end.", why: `L = 0.206 × ${D} = ${num(l, 4)}, so n² = ${num(1 + 2 * l, 4)} ÷ ${num(1 - l, 4)} = ${num(n * n, 4)}, and n = ${num(n, 4)}.`,
            wrong: [[n * n - 1, "stopped-early", "That is n² − 1. The root comes first, and the 1 goes away after it.", `${num(1 + 2 * l, 4)} ÷ ${num(1 - l, 4)} = ${num(n * n, 4)}`, `${num(n * n, 4)} − 1 = ${num(n * n - 1, 4)}`], [fromL(0.206) - 1, "left-one-out", "You took the 0.206 of one gram and left out the density. This liquid has more than one gram in a cubic centimeter.", `n² = 1.412 ÷ 0.794 = ${num(fromL(0.206) ** 2, 4)}`, `√${num(fromL(0.206) ** 2, 4)} − 1 = ${num(fromL(0.206) - 1, 4)}`], [l, "stopped-early", "L is right, but it is not n − 1. It is (n² − 1)/(n² + 2), so it has to be turned back into n.", `0.206 × ${D} = ${num(l, 4)}`], [Math.sqrt((1 + 2 * l) / (1 + l)) - 1, "wrong-way-round", "Below the line L is taken away, not added.", `${num(1 + 2 * l, 4)} ÷ ${num(1 + l, 4)} = ${num((1 + 2 * l) / (1 + l), 4)}`, `√${num((1 + 2 * l) / (1 + l), 4)} − 1 = ${num(Math.sqrt((1 + 2 * l) / (1 + l)) - 1)}`], [n, "stopped-early", "That is the index itself. The question asks only for the part above 1."]],
            solution: [`One cubic centimeter holds ${D} grams, and each gives 0.206: L = ${num(l, 4)}.`, `n² = (1 + 2 L)/(1 − L) = ${num(1 + 2 * l, 4)} ÷ ${num(1 - l, 4)} = ${num(n * n, 4)}.`, `n = √${num(n * n, 4)} = ${num(n, 4)}, so n − 1 = ${num(n - 1)}.`],
            sense: `For water n − 1 is 0.333. ${what} is denser, so it bends light more.`,
            proof: () => indexOf(3 * l) - 1,
          });
        },
        (r) => {
          const [a, ca, b, cb] = r.pick(PAIRS), w = b === "salt" ? r.pick([5, 10, 15, 20, 25]) : r.int(2, 16) * 5, v = ((100 - w) * ca + w * cb) / 100, swapped = (w * ca + (100 - w) * cb) / 100;
          return calc(r, {
            question: `One gram of ${a} gives ${num(ca)} to (n² − 1)/(n² + 2), one gram of ${b} gives ${num(cb)}. How much does an average gram of a mix give that is by weight ${w} percent ${b} and the rest ${a}?`,
            value: v, unit: "", hint: `Of one gram of the mix, ${num(w / 100)} g is ${b}. Add what each part brings.`, why: `${num(1 - w / 100)} × ${num(ca)} + ${num(w / 100)} × ${num(cb)} = ${num(v, 4)}.`,
            wrong: [[ca + cb, "left-one-out", "You added a whole gram of each. There is only one gram, and the two share it.", `${num(ca)} + ${num(cb)} = ${num(ca + cb)}`], [swapped, "wrong-way-round", `The shares are swapped. ${capital(b)} makes up ${w} percent.`, `${num(w / 100)} × ${num(ca)} + ${num(1 - w / 100)} × ${num(cb)} = ${num(swapped, 4)}`], [(w / 100) * cb, "left-one-out", `Only the ${b} is counted. The ${a} does its job too.`, `${num(w / 100)} × ${num(cb)} = ${num((w / 100) * cb)}`]],
            solution: [`In one gram there are ${num(1 - w / 100)} g of ${a} and ${num(w / 100)} g of ${b}.`, `They bring ${num(1 - w / 100)} × ${num(ca)} = ${num((1 - w / 100) * ca, 4)} and ${num(w / 100)} × ${num(cb)} = ${num((w / 100) * cb, 4)}.`, `Together ${num(v, 4)}.`],
            sense: `It lies between ${num(ca)} and ${num(cb)}, as any mix of the two must.`,
            proof: () => { let sum = 0; for (let g = 1; g <= 1000; g++) sum += g <= w * 10 ? cb : ca; return sum / 1000; },
          });
        },
      ],
      2: [
        (r) => {
          const [b, cb, table, use] = r.pick(DISSOLVED), [w, D] = r.pick(table), avg = ((100 - w) * 0.206 + w * cb) / 100, l = avg * D, n = fromL(l), ask = r.chance(0.5);
          return calc(r, {
            question: `${capital(use)} is, by weight, ${w} percent ${b} and ${100 - w} percent water. Its density is ${D} g/cm³. A gram of water gives 0.206, a gram of ${b} ${num(cb)}. ${ask ? "How large is (n² − 1)/(n² + 2)?" : "How far does its index lie above 1? Give n − 1."}`,
            value: ask ? l : n - 1, unit: "", hint: `What does the average gram bring? Then ask how many grams are in a cubic centimeter.${ask ? "" : " That gives L, and n² = (1 + 2 L)/(1 − L). The 1 goes away at the very end."}`, why: `The average gram brings ${num(avg, 4)}. Times ${D} that is ${num(l, 4)}${ask ? "" : `, and it belongs to n = ${num(n, 4)}`}.`,
            wrong: ask
              ? [[(0.206 + cb) * D, "left-one-out", "You counted a whole gram of each. The shares are missing.", `(0.206 + ${num(cb)}) × ${D} = ${num((0.206 + cb) * D)}`], [avg / D, "wrong-way-round", "You divided by the density. A denser mix has more grams in each cubic centimeter.", `${num(avg, 4)} ÷ ${D} = ${num(avg / D)}`], [(w / 100) * cb * D, "left-one-out", "The water was left out. Its grams answer the light too.", `${num(w / 100)} × ${num(cb)} × ${D} = ${num((w / 100) * cb * D)}`], [avg, "left-one-out", "The density was left out. This is what one gram does, not one cubic centimeter."]]
              : [[n * n - 1, "stopped-early", "That is n² − 1. The root comes first, and the 1 goes away after it.", `${num(1 + 2 * l, 4)} ÷ ${num(1 - l, 4)} = ${num(n * n, 4)}`, `${num(n * n, 4)} − 1 = ${num(n * n - 1, 4)}`], [l, "stopped-early", "L is right, but it is not n − 1. Turn it back into n with n² = (1 + 2 L)/(1 − L).", `${num(avg, 4)} × ${D} = ${num(l, 4)}`], [Math.sqrt(1 + 3 * l) - 1, "gas-rule", "3 L is N α, but 1 + N α is n² only for a gas. In a liquid the neighbors help.", `√(1 + 3 × ${num(l, 4)}) − 1 = ${num(Math.sqrt(1 + 3 * l) - 1, 4)}`], [Math.sqrt((1 + 2 * l) / (1 + l)) - 1, "wrong-way-round", "Below the line L is taken away, not added.", `${num(1 + 2 * l, 4)} ÷ ${num(1 + l, 4)} = ${num((1 + 2 * l) / (1 + l), 4)}`, `√${num((1 + 2 * l) / (1 + l), 4)} − 1 = ${num(Math.sqrt((1 + 2 * l) / (1 + l)) - 1)}`], [n, "stopped-early", "That is the index itself. The question asks only for the part above 1."]],
            solution: [`An average gram brings ${num(1 - w / 100)} × 0.206 + ${num(w / 100)} × ${num(cb)} = ${num(avg, 4)}.`, `A cubic centimeter holds ${D} grams: L = ${num(avg, 4)} × ${D} = ${num(l, 4)}.`, ...(ask ? ["That is (n² − 1)/(n² + 2), the number that adds up."] : [`n² = (1 + 2 L)/(1 − L) = ${num(1 + 2 * l, 4)} ÷ ${num(1 - l, 4)} = ${num(n * n, 4)}.`, `n = ${num(n, 4)}, so n − 1 = ${num(n - 1)}.`])],
            sense: ask ? `For pure water it is 0.206. Such a number belongs to an index of ${num(n, 4)}.` : `For pure water n − 1 is 0.333. A liquid with this much ${b} bends light more, and the measured index agrees within a few thousandths.`,
            proof: () => { const all = ((100 - w) / 100) * D * 3 * 0.206 + (w / 100) * D * 3 * cb; return ask ? L(indexOf(all)) : indexOf(all) - 1; },
          });
        },
      ],
      3: [
        (r) => {
          const [b, cb, table, use] = r.pick(DISSOLVED.filter(([, x]) => Math.abs(x - 0.206) > 0.02)), [w, D] = r.pick(table), n = round(fromL((((100 - w) * 0.206 + w * cb) / 100) * D), 6), bottle = r.pick([200, 250, 400, 500, 750]), l = L(n), avg = l / D, share = (avg - 0.206) / (cb - 0.206), v = share * bottle;
          return calc(r, {
            question: `${capital(use)} is a mix of ${b} and water. You measure an index of ${num(n, 6)} and a density of ${D} g/cm³. A gram of water gives 0.206, a gram of ${b} ${num(cb)}. How many grams of ${b} are in a bottle with ${bottle} grams of it? Keep five digits on the way.`,
            value: v, unit: "g", hint: `Work out L = (n² − 1)/(n² + 2) and divide by the density. How far has this moved from the 0.206 of water toward the ${num(cb)} of ${b}?`, why: `An average gram gives ${num(l, 5)} ÷ ${D} = ${num(avg, 5)}. That is ${num(100 * share)} percent of the way from water to ${b}.`,
            wrong: [[(1 - share) * bottle, "wrong-way-round", `That is the water. The mix has moved ${num(100 * share)} percent of the way toward ${b}.`, `${bottle} − ${num(v)} = ${num((1 - share) * bottle)} g`], [Math.abs(((l - 0.206) / (cb - 0.206)) * bottle), "left-one-out", "The density was left out. L belongs to a cubic centimeter, not to a gram.", `(${num(l, 5)} − 0.206) ÷ (${num(cb)} − 0.206) = ${num((l - 0.206) / (cb - 0.206))}`, `${num(Math.abs((l - 0.206) / (cb - 0.206)))} × ${bottle} = ${num(Math.abs(((l - 0.206) / (cb - 0.206)) * bottle))} g`], [(avg / cb) * bottle, "left-one-out", `You gave the whole effect to the ${b}. The water does its part as well.`, `${num(avg, 5)} ÷ ${num(cb)} = ${num(avg / cb)}`, `${num(avg / cb)} × ${bottle} = ${num((avg / cb) * bottle)} g`], [100 * share, "stopped-early", `That is the share in percent. The bottle holds ${bottle} grams.`]],
            solution: [`n² = ${num(n * n, 5)}, so L = ${num(n * n - 1, 5)} ÷ ${num(n * n + 2, 5)} = ${num(l, 5)}.`, `Per gram that is ${num(l, 5)} ÷ ${D} = ${num(avg, 5)}.`, `Water alone gives 0.206. The step from there is ${num(avg - 0.206)}, and all the way to pure ${b} it would be ${num(cb - 0.206)}.`, `So the share is ${num(avg - 0.206)} ÷ ${num(cb - 0.206)} = ${num(share)}.`, `Of ${bottle} grams that is ${num(v)} g.`],
            sense: `So it is ${num(100 * share, 2)} percent ${b}. Garages, distilleries and factories test their liquids with one drop in this way.`,
            proof: () => solve((x) => (indexOf(3 * (0.206 + (x / bottle) * (cb - 0.206)) * D) - n) * (cb > 0.206 ? 1 : -1), 0, bottle),
          });
        },
        (r) => {
          const who = r.pick(PEOPLE), [fruit, low, high] = r.pick([["grapes", 1355, 1372], ["apples", 1347, 1356], ["sugar beets", 1354, 1366], ["oranges", 1346, 1353], ["melons", 1344, 1353]] as const), n = r.int(low, high) / 1000, l = L(n), D = l / 0.206, v = ((D - 0.998) / 0.385) * 1000;
          return calc(r, {
            question: `${who} squeezes a drop from ripe ${fruit} and reads an index of ${n}. Each gram gives 0.206, sugar or water. Water has 0.998 kg in a liter, and each gram of dissolved sugar makes a liter 0.385 grams heavier. How many grams of sugar are in a liter of the juice? Keep five digits on the way.`,
            value: v, unit: "g", hint: "From the index to L, from L to the density. Then ask how much heavier than water a liter is.", why: `L is ${num(l, 5)}, so a liter weighs ${num(1000 * D, 6)} g, which is ${num(1000 * D - 998, 4)} g more than water. Each 0.385 g of that stands for a gram of sugar.`,
            wrong: [[1000 * D - 998, "stopped-early", "That is how much heavier the liter is. Sugar also takes up room and pushes water out, so there is more sugar than that.", `${num(1000 * D, 6)} − 998 = ${num(1000 * D - 998, 4)}`], [(1000 * D - 998) * 0.385, "wrong-way-round", "You multiplied by 0.385. A gram of sugar adds less than a gram, so there must be more sugar than added weight.", `${num(1000 * D - 998, 4)} × 0.385 = ${num((1000 * D - 998) * 0.385)}`], [1000 * D, "stopped-early", "That is the weight of the whole liter, and most of it is water."]],
            solution: [`n² = ${num(n * n, 5)}, so L = ${num(n * n - 1, 5)} ÷ ${num(n * n + 2, 5)} = ${num(l, 5)}.`, `Each gram gives 0.206, so a cubic centimeter holds ${num(l, 5)} ÷ 0.206 = ${num(D, 6)} g, and a liter ${num(1000 * D, 6)} g.`, `Water alone would weigh 998 g. The rest, ${num(1000 * D - 998, 4)} g, comes from the sugar.`, `Each gram of sugar adds 0.385 g: ${num(1000 * D - 998, 4)} ÷ 0.385 = ${num(v)} g.`],
            sense: `A soft drink has about 110 grams in a liter. ${v > 180 ? "Juice for wine has 180 to 250." : "Fresh juice has around 100, ripe grapes twice as much."}`,
            proof: () => solve((x) => indexOf(3 * 0.206 * (0.998 + (0.385 * x) / 1000)) - n, 0, 1000),
          });
        },
      ],
    }),
  },
  {
    id: "fading", name: "An index with two parts",
    spot: "The question gives n₂, the second part of the index, or a thickness and a share of the light that is left.",
    teach: [
      "Dip a white plate into a lake with a little mud in it. Half a meter down it is dimmer, at one meter dimmer still, and at some depth you lose it. If the first half meter takes away 30 percent, the next one takes 30 percent of what is left, and so on. Each layer takes the same share. That is what fading means, and the number n₂ says how large the share is.",
      "Now count in the right steps. The wave turns through 2π radians on each wavelength, and on the same stretch its field fades by the factor e^(−2 π n₂). So with n₂ = 1 it would be almost gone after a single wavelength, and with n₂ = 0.001 it lives for a few hundred.",
      "What you see is the brightness, and that is the field squared. So its exponent is twice as large: the brightness falls as e^(−4 π n₂ z/λ). When this exponent has grown to 1, 37 percent is left. That happens at the depth λ/(4 π n₂). At twice that depth 14 percent is left, at three times 5 percent.",
      "Since λ is so tiny, even a small n₂ is a lot. For a meter of glass to look clear, n₂ must be about a hundred-millionth or less.",
    ],
    see: {
      demo: { plot: "skin" },
      guess: "Here a wave fades in copper. Set 450 hertz: the readout says that it falls to a third in about 3.1 mm. (More exactly that is 37 percent.) Now read off the curve at 3.1, 6.2 and 9.3 mm. Will it be 37 percent, then nothing, or something else?",
      saw: "About 37, then 14, then 5 percent. Every 3.1 mm takes the same share, never the same amount, and the curve comes close to zero but does not touch it. This graph shows the field. The brightness would be the square: 14, then 2 percent.",
    },
    plan: [
      "Decide: field or brightness? The exponent is 2 π n₂ z/λ for the field and 4 π n₂ z/λ for the brightness.",
      "Bring z and λ to the same unit, and use the λ in air.",
      "Work out the exponent x. The share left is e^(−x).",
      "If the share is given, go backward: x = −ln(share), and then solve for z or n₂.",
    ],
    say: {
      ask: "Why is a window clear, though the ocean is dark a few hundred meters down? Both are clear stuff, aren't they?",
      points: ["Each layer takes the same share of the light", "In clear things this share is tiny but not zero", "Many layers in a row multiply", "Thickness decides, not only the material"],
      model: "Nothing is perfectly clear. Every layer of water or glass takes a small share of the light that reaches it. A window is only a few millimeters thick, so no more than a percent or two is lost in the glass. In the ocean the light passes many thousand times as many layers, and the shares multiply. So the thickness decides as much as the material. What is 99 percent after one meter is only 37 percent after a hundred, and next to nothing after five hundred.",
    },
    step: "An index with two parts",
    before: { lesson: "refractive-index", what: "how light fades layer by layer, and what the i in the index has to do with it" },
    make: oneOf({
      1: [
        (r) => {
          const [what, l, m, e, unit, per] = r.pick([["A clear plastic", r.pick([450, 500, 550, 600, 650]), r.pick([5, 6, 8, 9]), -7, "cm", 100], ["A yellow filter glass", r.pick([400, 420, 440, 460]), r.pick([2, 3, 4, 5]), -5, "mm", 1000], ["A gray sunglass", r.pick([500, 550, 600]), r.pick([2, 2.5, 3, 4]), -5, "mm", 1000], ["Water", r.pick([950, 980, 1000]), r.pick([2.5, 3, 3.5]), -6, "cm", 100], ["The glass of a green bottle", r.pick([400, 650, 700]), r.pick([3, 4, 5, 6]), -6, "cm", 100]] as const);
          const k = m * 10 ** e, z = ((l * 1e-9) / (4 * Math.PI * k)) * per, field = r.chance(0.25), v = field ? 2 * z : z, f = field ? 2 : 4;
          return calc(r, {
            question: `${what} has n₂ = ${num(k)} for light with a wavelength of ${num(l)} nm in air. How many ${unit === "cm" ? "centimeters" : "millimeters"} deep is the ${field ? "field of the wave" : "brightness"} down to 37 percent?`,
            value: v, unit, hint: `The exponent ${f} π n₂ z/λ must be 1. Bring λ to meters first.`, why: `z = λ/(${f} π n₂) = ${num(l * 1e-9)} ÷ ${num(f * Math.PI * k)} = ${num(v / per)} m.`,
            wrong: [[field ? z : 2 * z, "field-for-brightness", field ? "That is for the brightness. The field fades only half as fast and reaches twice as far." : "That is for the field. The brightness is its square and gets there in half the depth.", `${num(l * 1e-9)} ÷ ${num(((f === 4 ? 2 : 4)) * Math.PI * k)} = ${num((field ? z : 2 * z) / per)} m`], [f * Math.PI * v, "left-one-out", `The ${f} π was left out.`, `${num(l * 1e-9)} ÷ ${num(k)} = ${num((f * Math.PI * v) / per)} m`], [v / 10, "size-lost", `A power of ten got lost on the way from nanometers to ${unit}.`]],
            solution: [`The ${field ? "field" : "brightness"} falls as e^(−${f} π n₂ z/λ). At 37 percent the exponent is 1.`, `So z = λ/(${f} π n₂). Here λ = ${num(l * 1e-9)} m, and ${f} π n₂ = ${num(f * Math.PI)} × ${num(k)} = ${num(f * Math.PI * k)}.`, `z = ${num(l * 1e-9)} ÷ ${num(f * Math.PI * k)} = ${num(v / per)} m, which is ${num(v)} ${unit}.`],
            sense: `That is ${num(v / per / (l * 1e-9), 2)} wavelengths. n₂ is tiny, and still the light does not get far.`,
            proof: () => { const step = v / per / 500; let left = 1, z0 = 0; while (left > Math.exp(-1)) { left *= (1 - (2 * Math.PI * k * step) / (l * 1e-9) / 20) ** (field ? 20 : 40); z0 += step; } return z0 * per; },
          });
        },
        (r) => {
          const [what, unit, d] = r.pick([["murky lake water", "meters", r.pick([1.5, 2, 3])], ["a tinted plastic", "millimeters", r.pick([2, 3, 4, 5])], ["clear ice from a glacier", "meters", r.pick([4, 5, 10])], ["a colored glass", "millimeters", r.pick([3, 6, 8])], ["very clear sea water", "meters", r.pick([20, 25, 40])]] as const), k = r.pick([2, 3, 4]), v = 100 * Math.exp(-k), who = r.pick(PEOPLE);
          return calc(r, {
            question: `In ${what} the brightness is down to 37 percent after ${d} ${unit}. ${who} measures at ${num(k * d)} ${unit}. What percent of the brightness is left there?`,
            value: v, unit: "%", hint: `How many times does ${d} fit into ${num(k * d)}? Each time 37 percent of what was there is left.`, why: `${num(k * d)} is ${k} times ${d}: ${Array(k).fill("0.368").join(" × ")} = ${num(v / 100)}.`,
            wrong: [[0, "equal-bites", `You took away 63 percent again. But the next layer can only take a share of the 37 that are left.`, `100 − ${k} × 63 is below zero`], [37 / k, "grows-evenly", `You divided by ${k}. The light does not fade evenly with the depth. It fades by the same factor each time.`, `37 ÷ ${k} = ${num(37 / k)}`], [100 * Math.exp(-k / 2), "field-for-brightness", "That is what is left of the field. The brightness fades twice as fast."], [100 * Math.exp(-2 * k), "field-for-brightness", "You squared once more. The 37 percent are already about brightness.", `${num(v)} percent, squared, is ${num(100 * Math.exp(-2 * k))} percent`]],
            solution: [`The first ${d} ${unit} leave 37 percent.`, `The next ${d} ${unit} leave 37 percent of that: 0.37 × 0.37 = 0.14.`, `In all there are ${k} such layers. With one more digit, ${Array(k).fill("0.368").join(" × ")} = ${num(v / 100)}, or ${num(v)} percent.`],
            sense: "Small, but not zero. A camera with a long exposure would still find something there.",
            proof: () => 100 * layers(k),
          });
        },
      ],
      2: [
        (r) => {
          const [what, l, k, zs, unit, per] = r.pick([["A stack of window panes", 600, 3e-7, [4, 8, 12, 20], "cm", 100], ["Sea water", 650, 2e-8, [1, 2, 3, 4, 5], "m", 1], ["A block of acrylic for an aquarium", 550, 2e-8, [30, 60, 90], "cm", 100], ["A brown bottle", 450, 6e-6, [3, 4, 5, 6], "mm", 1000], ["A film of silver", 600, 4, [10, 15, 20, 30], "nm", 1e9], ["A film of gold", 650, 3.3, [10, 15, 20, 30], "nm", 1e9], ["A sunglass", 550, 2.4e-5, [1.5, 2, 2.5, 3], "mm", 1000]] as const);
          const z = r.pick(zs as readonly number[]), L0 = r.pick([l - 20, l, l + 20]), x = (4 * Math.PI * k * z) / per / (L0 * 1e-9), v = 100 * Math.exp(-x);
          if (v < 1 || v > 85) return null;
          return calc(r, {
            question: `${what} has n₂ = ${num(k)} for light with a wavelength of ${L0} nm in air. What percent of the brightness that gets in is left after ${z} ${unit}?`,
            value: v, unit: "%", hint: "The exponent is 4 π n₂ z/λ, with both lengths in meters. Then use the e^x key with a minus sign.", why: `The exponent is ${num(x)}, and e^(−${num(x)}) = ${num(v / 100)}.`,
            wrong: [[100 * Math.exp(-x / 2), "field-for-brightness", "That is what is left of the field. The brightness is its square.", `2 π n₂ z/λ = ${num(x / 2)}`, `e^(−${num(x / 2)}) = ${num(Math.exp(-x / 2))}`], [100 * (1 - x), "equal-bites", "You took the exponent off as if the light faded evenly. Each layer takes a share of what is left.", `1 − ${num(x)} = ${num(1 - x)}`], [100 - v, "stopped-early", "That is the part that is swallowed. The question asks for what is left.", `100 − ${num(v)} = ${num(100 - v)}`], [100 * Math.exp(-x / Math.PI / 4), "left-one-out", "The 4 π was left out of the exponent.", `n₂ z/λ = ${num(x / Math.PI / 4)}`, `e^(−${num(x / Math.PI / 4)}) = ${num(Math.exp(-x / Math.PI / 4))}`]],
            solution: [`Both lengths in meters: z = ${num(z / per)} and λ = ${num(L0 * 1e-9)}.`, `The exponent is 4 π n₂ z/λ = 12.57 × ${num(k)} × ${num(z / per)} ÷ ${num(L0 * 1e-9)} = ${num(x)}.`, `The share left is e^(−${num(x)}) = ${num(v / 100)}, or ${num(v)} percent.`],
            sense: k > 1 ? "A few tens of nanometers of metal are enough to stop most of the light. That is thinner than a hair by thousands of times." : `37 percent would be left at ${num(z / x)} ${unit}. ${x < 1 ? "This is less deep, so more is left." : "This is deeper, so less is left."}`,
            proof: () => 100 * layers(x),
          });
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, s, k] = r.pick([["sheet of tinted plastic", 0.8, 3], ["sheet of tinted plastic", 0.7, 2], ["pane of smoked glass", 0.6, 2], ["gray camera filter", 0.5, 3], ["gray camera filter", 0.5, 4], ["pane of tinted glass", 0.75, 3], ["layer of welding glass", 0.1, 2], ["layer of welding glass", 0.2, 3], ["colored foil", 0.65, 3], ["colored foil", 0.85, 4]] as const), v = 100 * s ** k;
          return calc(r, {
            question: `Leave reflections aside. A ${thing} lets ${num(100 * s)} percent of the light through. ${who} lays ${k} of them on top of each other. What percent gets through ${k === 2 ? "both" : `all ${k}`}?`,
            value: v, unit: "%", hint: "Each layer takes the same share of what reaches it.", why: `${Array(k).fill(num(s)).join(" × ")} = ${num(v / 100)}.`,
            wrong: [[Math.max(0, 100 - k * (100 - 100 * s)), "equal-bites", `You took away ${num(100 - 100 * s)} percent each time. The second layer only gets what the first has left.`, `100 − ${k} × ${num(100 - 100 * s)} ${k * (1 - s) > 1 ? "is below zero, so nothing would be left" : `= ${num(100 - k * (100 - 100 * s))}`}`], [(100 * s) / k, "grows-evenly", `You divided by ${k}. But each layer multiplies the light by ${num(s)}.`, `${num(100 * s)} ÷ ${k} = ${num((100 * s) / k)}`], [100 - v, "stopped-early", "That is what is swallowed, not what gets through.", `100 − ${num(v)} = ${num(100 - v)}`], [100 * s ** (2 * k), "field-for-brightness", "You squared it once more. The percentage is already about brightness."]],
            solution: [`The first one lets ${num(s)} of the light through.`, `The second gets only that, and lets ${num(s)} of it through: ${num(s * s)}.`, ...(k > 2 ? [`After ${k} of them ${num(s)} has been multiplied ${k} times: ${num(v / 100)}.`] : []), `That is ${num(v)} percent.`],
            sense: "Less than one alone lets through, and never quite nothing.",
            proof: () => 100 * layers(-Math.log(s) * k),
          });
        },
      ],
      3: [
        (r) => {
          const [what, z, unit, per, l] = r.pick([["A block of plastic", r.pick([5, 10, 20]), "cm", 100, r.pick([500, 550, 600])], ["A glass rod", r.pick([20, 30, 50]), "cm", 100, r.pick([550, 600, 650])], ["A tube filled with pond water", r.pick([1, 2, 4]), "m", 1, r.pick([450, 550, 650])], ["A dyed glass", r.pick([2, 3, 5]), "mm", 1000, r.pick([450, 550, 650])], ["A glass fiber", r.pick([5, 10, 20]), "km", 0.001, r.pick([1300, 1550])]] as const), s = r.pick([20, 25, 30, 40, 50, 60, 70, 75, 80]), x = -Math.log(s / 100), k = (x * l * 1e-9) / (4 * Math.PI * (z / per));
          return calc(r, {
            question: `${what}, ${z} ${unit} ${unit === "mm" ? "thick" : "long"}, passes on ${s} percent of the light that gets in. The wavelength in air is ${num(l)} nm. How large is n₂?`,
            value: k, unit: "", hint: "First find the exponent: x = −ln(share). Then 4 π n₂ z/λ = x.", why: `−ln ${num(s / 100)} = ${num(x)}, and n₂ = ${num(x)} × λ/(4 π z).`,
            wrong: [[2 * k, "field-for-brightness", "You used the exponent of the field, 2 π n₂ z/λ. Percent of the light means brightness.", `${num(x, 4)} × ${num(l * 1e-9)} ÷ (6.283 × ${num(z / per)}) = ${num(2 * k)}`], [((1 - s / 100) / x) * k, "equal-bites", `You put in the ${100 - s} percent that are missing. The exponent is −ln of what is left.`, `${num(1 - s / 100)} × ${num(l * 1e-9)} ÷ (12.57 × ${num(z / per)}) = ${num(((1 - s / 100) / x) * k)}`], [k * 4 * Math.PI, "left-one-out", "The 4 π was left out.", `${num(x, 4)} × ${num(l * 1e-9)} ÷ ${num(z / per)} = ${num(k * 4 * Math.PI)}`], [k / 1000, "size-lost", "Three powers of ten got lost while turning the lengths into meters."]],
            solution: [`The share left is e^(−x) = ${num(s / 100)}, so x = −ln ${num(s / 100)} = ${num(x, 4)}.`, "That is the exponent 4 π n₂ z/λ, so n₂ = x λ/(4 π z).", `n₂ = ${num(x, 4)} × ${num(l * 1e-9)} ÷ (12.57 × ${num(z / per)}) = ${num(k)}.`],
            sense: k < 1e-10 ? "Unbelievably small, as it has to be. No other solid thing is as clear as such a fiber." : k < 1e-6 ? "Less than a millionth: you would call this clear when it is thin, and see its color when it is thick." : "More than a millionth: this is a tinted material.",
            proof: () => solve((t) => layers((4 * Math.PI * t * (z / per)) / (l * 1e-9), 3000) - s / 100, 0, (5 * l * 1e-9 * per) / z),
          }, true);
        },
        (r) => {
          const [[a, da], [b, db]] = r.pick([[["Red light", 3], ["blue", 50]], [["Red light", 3], ["green", 18]], [["Orange light", 4.5], ["blue", 50]], [["Deep red light", 1.6], ["green", 18]], [["Yellow light", 10], ["blue", 50]]] as const), z = r.pick([2, 3, 4, 5, 6, 8, 10]), x = z / da - z / db, v = Math.exp(x), place = r.pick(["beside a coral reef", "in a very clear lake", "in a deep pool", "along a sunken ship", "in a bay with very clear water"]);
          if (v > 400) return null;
          return calc(r, {
            question: `A diver goes ${z} meters down ${place}. ${a} is down to 37 percent after ${da} meters of this water, ${b} light only after ${db} meters. At the surface both were equally bright. How many times brighter than the ${a.toLowerCase()} is the ${b} light down there?`,
            value: v, unit: "times", hint: "Work out e^(−z/d) for each color, with its own d. Then divide.", why: `${b === "blue" ? "Blue" : "Green"} is down to e^(−${num(z / db)}) = ${num(Math.exp(-z / db))}, ${a.toLowerCase()} to e^(−${num(z / da)}) = ${num(Math.exp(-z / da))}.`,
            wrong: [[db / da, "grows-evenly", "That compares the two depths. How the brightness compares changes with every meter.", `${db} ÷ ${da} = ${num(db / da)}`], [x, "stopped-early", "That is the difference of the two exponents. It still has to go up into e^x.", `${num(z / da)} − ${num(z / db)} = ${num(x)}`], [Math.exp(x / 2), "field-for-brightness", "That is how the two fields compare. The brightness goes with their squares."], [1 / v, "wrong-way-round", `Turned over: this is how much of the ${b} the ${a.toLowerCase()} still has.`, `${num(Math.exp(-z / da))} ÷ ${num(Math.exp(-z / db))} = ${num(1 / v)}`]],
            solution: [`${a}: ${z} ÷ ${da} = ${num(z / da)}, so e^(−${num(z / da)}) = ${num(Math.exp(-z / da))} is left.`, `The ${b} light: ${z} ÷ ${db} = ${num(z / db)}, so e^(−${num(z / db)}) = ${num(Math.exp(-z / db))} is left.`, `${num(Math.exp(-z / db))} ÷ ${num(Math.exp(-z / da))} = ${num(v)}.`],
            sense: "That is why everything looks blue or green on pictures from a dive, and why divers bring a lamp to see the red.",
            proof: () => { let red = 1, blue = 1; const n = 40000; for (let i = 0; i < n; i++) { red *= 1 - z / da / n; blue *= 1 - z / db / n; } return blue / red; },
          });
        },
      ],
    }),
  },
  {
    id: "softer-spring", name: "Crowding softens the spring",
    spot: "The same substance absorbs one color as a gas and another as a liquid, or the question asks where the resonance goes when atoms are packed together.",
    teach: [
      "Hang a ball between two springs and push it 1 cm to the side. The springs pull it back with, say, 3 newtons. Now a friend stands beside it who always pushes the ball a little farther the way it has gone, with 1 newton for each centimeter. The pull back is only 2 newtons. For the ball it is as if the springs had become softer, and a softer spring swings more slowly.",
      "In a crowded material the neighbors are that friend. When light shifts all the electrons to the right, the shifted neighbors pull each electron still farther to the right. The more neighbors, the more help, the softer the spring, the lower the rhythm.",
      "In numbers: the square of the frequency drops from ω₀² to ω₀² − Q/3. Let S be N α for slow light, which is Q/ω₀². Then the new resonance lies at ω₀ √(1 − S/3). With S = 0.6 that is √0.8, about 0.89 of the old frequency. A lower frequency is a longer wavelength, so the absorbed color moves toward red.",
      "And why does a sharp line become a broad band? In a liquid no two molecules have quite the same neighbors, and the neighbors change all the time. Each molecule gets its own small shift, and all these lines melt into one wide band.",
    ],
    see: {
      demo: { plot: "crowded" },
      guess: "Set the crowding to 0.5 and the drag to 0.1. The peak of the fading curve shows the color that is absorbed. The scale is 1 where a lone atom has its rhythm. Will the peak lie left or right of 1? And where will it go when you crowd the atoms to 1.5?",
      saw: "Left of 1, at about 0.94, and at a crowding of 1.5 it has slid down to about 0.73. The peak also grows from 1.7 to 3.5 and gets broader. (The readout names the new rhythm itself, 0.91 and 0.71. With drag the top of the fading curve lies a little above it.) Far to the left there is hardly any fading: there the material is clear, as water is for visible light.",
    },
    plan: [
      "Find S, which is N α for slow light. It goes with the density.",
      "The new frequency is the old one times √(1 − S/3).",
      "For the wavelength turn it over: divide by √(1 − S/3), so it gets longer.",
      "Check the direction: more crowding, softer spring, slower rhythm, toward red.",
    ],
    say: {
      ask: "Why does a dye change its color a little when you go from a thin solution to a thick layer of the solid dye?",
      points: ["In the solid the molecules sit close together", "Shaking neighbors help each other along", "That works like a softer spring, so the resonance moves to a lower frequency", "Different neighbors give different shifts, so the line gets broad"],
      model: "In the thin solution each dye molecule shakes alone. In the solid it has neighbors that shake along and push it farther the way it is already going. That acts like a softer spring, so its own rhythm gets slower, and it absorbs light of a longer wavelength. The neighbors are not placed the same way everywhere, so each molecule is shifted a little differently, and the sharp line spreads into a band.",
    },
    step: "What crowding does to a resonance",
    before: { lesson: "resonance", what: "why a spring has its own rhythm, and what happens when you push near it" },
    make: oneOf({
      1: [
        (r) => {
          const S = round(r.int(6, 30) * 0.05, 3), v = Math.sqrt(1 - S / 3), what = r.pick(["a liquid", "a crystal", "a solid dye", "a frozen gas"]);
          return calc(r, {
            question: `A lone atom has the natural frequency ω₀. In ${what} made of these atoms N α is ${num(S)} for slow light. Where does the resonance lie now, as a share of ω₀?`,
            value: v, unit: "", hint: "ω₀² becomes ω₀² × (1 − N α/3). Do not forget the root.", why: `1 − ${num(S)} ÷ 3 = ${num(1 - S / 3)}, and its root is ${num(v)}.`,
            wrong: [[Math.sqrt(1 + S / 3), "wrong-way-round", "The neighbors help the electron along, so its spring gets softer and its rhythm slower, not faster.", `√(1 + ${num(S / 3)}) = ${num(Math.sqrt(1 + S / 3))}`], [1 - S / 3, "stopped-early", "That belongs to the square of the frequency. Take the root.", `1 − ${num(S / 3)} = ${num(1 - S / 3)}`], [S < 1 ? Math.sqrt(1 - S) : NaN, "left-one-out", "The neighbors give back only a third of the answer. The 3 was left out.", `√(1 − ${num(S)}) = ${num(Math.sqrt(Math.abs(1 - S)))}`], [1, "gas-rule", "That is so in a gas. Here the neighbors sit close and pull along."]],
            solution: ["The neighbors take away a part of the pull back: ω₀² becomes ω₀² − Q/3.", `For slow light N α is Q/ω₀², so the new square is ω₀² × (1 − ${num(S)} ÷ 3) = ${num(1 - S / 3)} ω₀².`, `The root of ${num(1 - S / 3)} is ${num(v)}. The resonance lies at ${num(v)} ω₀.`],
            sense: "Below 1, as it must be: help makes the spring softer.",
            proof: () => peak(S),
          });
        },
        (r) => {
          const S = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2]), l = 5 * r.int(18, 44), name = r.pick(["A gas", "The vapor of a clear liquid", "A thin vapor", "A gas in a glass tube"]);
          const longer = `At a wavelength longer than ${l} nm, and over a broad band`, shorter = `At a wavelength shorter than ${l} nm, and over a broad band`;
          return told(
            `${name} takes a narrow line out of ultraviolet light, at ${l} nm. It is pressed and cooled until it is a liquid with N α = ${num(S)} for slow light. Where does the liquid absorb most?`,
            [longer, `The neighbors soften the spring. The rhythm gets ${num(1 / Math.sqrt(1 - S / 3))} times slower, so the wavelength gets longer.`],
            [[shorter, "That would need a stiffer spring. But neighbors that shake along push each electron farther the way it goes.", "wrong-way-round"], [`Still at ${l} nm, since the molecules are the same`, "They are the same, but each one now feels its neighbors as well as the light.", "gas-rule"], ["Hardly anywhere, because a cold liquid absorbs less", "Cold does not stop the electrons. In a liquid there are far more of them in each centimeter.", "standing-cause"]],
            ["In a gas each molecule has only its own spring, so the line is sharp.", "In the liquid the shaking neighbors push along. That acts like a softer spring.", `The frequency drops to √(1 − ${num(S)} ÷ 3) = ${num(Math.sqrt(1 - S / 3))} of what it was, and a lower frequency means a longer wavelength.`, "Every molecule has slightly different neighbors, so the line spreads into a band."],
            `It should lie near ${num(l / Math.sqrt(1 - S / 3))} nm. That is still ultraviolet, which is why such a liquid looks clear.`,
            () => (l / peak(S) > l ? longer : shorter),
          );
        },
      ],
      2: [
        (r) => {
          const [name, low, high] = r.pick([["A gas", 16, 40], ["A vapor", 24, 56], ["A dye, thinned out in a clear liquid,", 84, 112], ["A gas of small molecules", 16, 30]] as const), S = round(r.int(6, low > 80 ? 14 : 26) * 0.05, 3), l = 5 * r.int(low, high), k = Math.sqrt(1 - S / 3), v = l / k;
          return calc(r, {
            question: `${name} absorbs most strongly at ${l} nm. Packed into a solid, its N α is ${num(S)} for slow light. At which wavelength does the solid absorb most?`,
            value: v, unit: "nm", hint: "The frequency falls to √(1 − N α/3) of what it was. What does the wavelength do then?", why: `The frequency falls to √${num(1 - S / 3)} = ${num(k)}, so the wavelength grows: ${l} ÷ ${num(k)} = ${num(v)} nm.`,
            wrong: [[l * k, "wrong-way-round", "The frequency falls, so the wavelength must grow. You made it shorter.", `${l} × ${num(k)} = ${num(l * k)} nm`], [l / (k * k), "stopped-early", "1 − N α/3 belongs to the square of the frequency. Take its root first.", `${l} ÷ ${num(k * k)} = ${num(l / (k * k))} nm`], [l, "gas-rule", "That is the lone molecule. In the solid the neighbors shake along and shift it."], [S < 0.95 ? l / Math.sqrt(1 - S) : NaN, "left-one-out", "Only a third of the answer comes back from the neighbors. The 3 was left out.", `${l} ÷ √(1 − ${num(S)}) = ${num(l / Math.sqrt(Math.abs(1 - S) + 1e-9))} nm`]],
            solution: [`The square of the frequency falls to 1 − ${num(S)} ÷ 3 = ${num(1 - S / 3)} of what it was.`, `The frequency falls to √${num(1 - S / 3)} = ${num(k)}.`, `Frequency times wavelength is always c, so the wavelength grows by the same factor: ${l} ÷ ${num(k)} = ${num(v)} nm.`],
            sense: `It moved toward red by ${num(v - l)} nm. ${v < 380 ? "That is still ultraviolet." : l > 380 ? "The solid dye has another color than the thin solution." : "That reaches into the light we see, so the solid looks colored."}`,
            proof: () => l / peak(S),
          });
        },
        (r) => {
          const S = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]), k = r.pick([2, 3, 4, 5, 6, 8]), v = Math.sqrt(1 - (S * k) / 3), what = r.pick(["A gas under high pressure", "A very dense gas", "A gas in a strong steel bottle"]);
          if (S * k > 1.3) return null;
          return calc(r, {
            question: `${what} has N α = ${num(S)} for slow light. It is squeezed to ${k} times the density. At which share of the lone molecule's frequency does it absorb then?`,
            value: v, unit: "", hint: `N α counts molecules, so it also grows ${k} times. Then use √(1 − N α/3).`, why: `N α becomes ${num(S * k)}, and √(1 − ${num(S * k)} ÷ 3) = ${num(v)}.`,
            wrong: [[Math.sqrt(1 + (S * k) / 3), "wrong-way-round", "More neighbors make the spring softer, not stiffer.", `√(1 + ${num((S * k) / 3)}) = ${num(Math.sqrt(1 + (S * k) / 3))}`], [Math.sqrt(1 - S / 3) / k, "grows-evenly", `You divided the frequency by ${k}. The frequency does not go evenly with the density. Only its square loses a piece.`, `${num(Math.sqrt(1 - S / 3))} ÷ ${k} = ${num(Math.sqrt(1 - S / 3) / k)}`], [Math.sqrt(1 - S / 3), "left-one-out", "That is before squeezing. N α has grown since then.", `√(1 − ${num(S / 3)}) = ${num(Math.sqrt(1 - S / 3))}`], [1 - (S * k) / 3, "stopped-early", "That belongs to the square of the frequency. Take the root."]],
            solution: [`${k} times as many molecules in each cubic meter: N α = ${k} × ${num(S)} = ${num(S * k)}.`, `The square of the frequency falls to 1 − ${num(S * k)} ÷ 3 = ${num(1 - (S * k) / 3)}.`, `The frequency falls to √${num(1 - (S * k) / 3)} = ${num(v)}.`],
            sense: "Farther down than before squeezing, but far from zero.",
            proof: () => peak(S * k),
          });
        },
      ],
      3: [
        (r) => {
          const n = r.pick([1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7]), l = 5 * r.int(18, 40), l0 = L(n), k = Math.sqrt(1 - l0), v = l / k;
          return calc(r, {
            question: `A gas absorbs in one narrow line, at ${l} nm. As a clear solid it has the index ${n} for slow light. Work out from this index alone at which wavelength the solid absorbs. Its atoms have only this one resonance.`,
            value: v, unit: "nm", hint: "3 (n² − 1)/(n² + 2) is N α for slow light. Put it into √(1 − N α/3) and see what cancels.", why: `N α/3 is (n² − 1)/(n² + 2) = ${num(l0)}. The frequency falls to √(1 − ${num(l0)}) = ${num(k)}, and ${l} ÷ ${num(k)} = ${num(v)} nm.`,
            wrong: [[l / Math.sqrt(1 - (n * n - 1) / 3), "gas-rule", "You took n² − 1 for N α. In a solid a part of it comes from the neighbors.", `N α = ${num(n * n - 1)}`, `${l} ÷ √(1 − ${num((n * n - 1) / 3)}) = ${num(l / Math.sqrt(1 - (n * n - 1) / 3))} nm`], [l * k, "wrong-way-round", "The rhythm gets slower, so the wavelength gets longer, not shorter.", `${l} × ${num(k)} = ${num(l * k)} nm`], [l, "gas-rule", "That is the lone atom. In the solid the neighbors shift it."], [l / (k * k), "stopped-early", "That uses the square of the frequency. The root is missing.", `${l} ÷ ${num(k * k)} = ${num(l / (k * k))} nm`], [n * l, "standing-cause", "The index says how the wave is slowed. What moves the resonance is the push of the neighbors.", `${n} × ${l} = ${num(n * l)} nm`]],
            solution: [`From the index: (n² − 1)/(n² + 2) = ${num(n * n - 1)} ÷ ${num(n * n + 2)} = ${num(l0)}. That is a third of N α.`, `The crowded resonance lies at √(1 − N α/3), so at √(1 − ${num(l0)}) = ${num(k)} of the old frequency.`, `The wavelength grows by the same factor: ${l} ÷ ${num(k)} = ${num(v)} nm.`],
            sense: "Two things that seem to have nothing to do with each other, how strongly a solid bends slow light and where it absorbs, come from the same crowding.",
            proof: () => l / peak(solve((a) => indexOf(a) - n, 0, 2.5)),
          });
        },
        (r) => {
          const S = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), x = r.pick([0.4, 0.5, 0.6, 0.7]), d = 1 - S / 3 - x * x, n2 = 1 + S / d, n = Math.sqrt(n2), alone = Math.sqrt(1 + S / (1 - x * x));
          if (d < 0.15 || n > 1.8 || alone > 0.94 * n) return null;
          return calc(r, {
            question: `In a clear liquid N α is ${num(S)} for slow light. A beam shakes at ${x} times the rhythm of a lone molecule, and drag plays no part there. What index does the beam meet?`,
            value: n, unit: "", hint: "n² = 1 + Q/(ω₀² − Q/3 − ω²). Count everything in units of ω₀²: then Q is N α for slow light, and ω² is the square of the given number.", why: `In units of ω₀² the bottom is 1 − ${num(S / 3)} − ${num(x * x)} = ${num(d)}, so n² = 1 + ${num(S)} ÷ ${num(d)} = ${num(n2, 4)}.`,
            wrong: [[alone, "gas-rule", "The neighbors are missing. They lower the resonance, so the beam is closer to it than you thought.", `1 + ${num(S)} ÷ ${num(1 - x * x)} = ${num(alone * alone, 4)}`, `√${num(alone * alone, 4)} = ${num(alone, 4)}`], [n2, "stopped-early", "That is n². The root is still missing."], [Math.sqrt(1 + S / (1 - S / 3)), "left-one-out", `That is the index for very slow light. This beam shakes at ${x} of the rhythm, and that makes the electrons answer more.`, `1 + ${num(S)} ÷ ${num(1 - S / 3)} = ${num(1 + S / (1 - S / 3), 4)}`, `√${num(1 + S / (1 - S / 3), 4)} = ${num(Math.sqrt(1 + S / (1 - S / 3)), 4)}`], [Math.sqrt(1 + S / (1 + S / 3 - x * x)), "wrong-way-round", "The third of the neighbors is taken away below the line, not added. They soften the spring.", `1 + ${num(S)} ÷ ${num(1 + S / 3 - x * x)} = ${num(1 + S / (1 + S / 3 - x * x), 4)}`, `√${num(1 + S / (1 + S / 3 - x * x), 4)} = ${num(Math.sqrt(1 + S / (1 + S / 3 - x * x)), 4)}`]],
            solution: ["Count all squares of frequencies in units of ω₀². Then Q is N α for slow light.", `The crowded spring is worth 1 − ${num(S)} ÷ 3 = ${num(1 - S / 3)}. The beam takes away ${x}² = ${num(x * x)}, so ${num(d)} is left below the line.`, `n² = 1 + ${num(S)} ÷ ${num(d)} = ${num(n2, 4)}.`, `n = ${num(n, 4)}.`],
            sense: `For very slow light it is ${num(Math.sqrt(1 + S / (1 - S / 3)), 4)}. Closer to the resonance the index is higher, which is why blue light bends more than red.`,
            proof: () => { let p = 0; for (let i = 0; i < 6000; i++) p = (S / (1 - x * x)) * (1 + p / 3); return Math.sqrt(1 + p); },
          });
        },
      ],
    }),
  },
  {
    id: "slow-or-fast", name: "Slow or fast, compared with what?",
    spot: "A wave meets a metal, and you have to say how the metal will treat it. The numbers of the question are rates: 1/τ, ω and ω_p.",
    teach: [
      "Imagine walking through a crowd while someone calls \"left\" and \"right\" in turn. If the calls come once a minute, you bump into fifty people between two calls. You never get going, and all your walking is a tired drift. If the calls come ten times a second, you hardly touch anyone between two calls. Then the crowd does not matter. Only your own weight decides how far you get.",
      "A free electron in a metal lives like that. The calls are the wave, ω. The bumps are the hits, 1/τ, about 40 million million each second in copper. If ω is much smaller, the electron drifts, the metal conducts as it does for a battery, and the wave gets only skin deep. If ω is much larger, the hits hardly count.",
      "For fast waves a second rate takes over. ω_p is how fast the cloud of electrons can move to cancel a field. Below ω_p it cancels the wave, and the light goes back: a mirror. Above ω_p it comes too late, and the wave goes through.",
      "So there are always two comparisons, and fast for the eye means nothing here. Radar, with ten thousand million swings a second, is slow for copper.",
    ],
    plan: [
      "Write down ω of the wave. From hertz multiply by 2π, from a wavelength use ω = 2π c/λ.",
      "Compare with the hits, 1/τ. Much smaller: slow, and only skin deep.",
      "Otherwise compare with ω_p. Below: it is turned back. Above: it goes through.",
      "Look at the powers of ten first. They usually decide it.",
    ],
    say: {
      ask: "Is a microwave fast or slow? A friend says it is very fast, thousands of millions of swings a second.",
      points: ["Fast means nothing without a second number", "For an electron in a metal the hits are the measure", "In copper there are thousands of hits during one swing", "So for the metal it is slow, though light is fast"],
      model: "It depends on what you compare it with. For our hands it is very fast. But an electron in copper is hit about forty million million times each second, so during one swing of a microwave it is hit thousands of times. It only drifts to and fro, as with a battery whose poles are swapped now and then. For copper a microwave is slow. Visible light, which swings many times between two hits, is fast.",
    },
    step: "Slow or fast, compared with what?",
    before: { lesson: "finding-fields", what: "the plasma frequency, at which a cloud of electrons sloshes by itself" },
    make: oneOf({
      1: [
        (r) => {
          const [name, N, sigma] = r.pick(METALS), [hits, wp] = ratesOf(N, sigma), [wave, w] = r.pick(WAVES), k = w / hits, up = w / wp;
          if ((k > 0.25 && k < 4) || (up > 0.4 && up < 3)) return null;
          const kind = kindOf(N * 1e28, 1 / hits, w), why = whyKind(k, up);
          return told(
            `${capital(wave)} shakes with ω = ${num(w)} each second and falls on ${name}. There an electron is hit ${num(hits)} times each second, and ω_p is ${num(wp)}. What kind of wave is it for ${name}?`,
            [kind, why[kind]], KINDS.filter((x) => x !== kind).map((x) => [x, x === SLOW ? (k > 4 ? `It swings more than once between two hits. Its ω is ${num(k, 2)} times the rate of the hits.` : "") : x === MID ? (k < 1 ? `An electron is hit ${num(1 / k, 2)} times while ω runs through one radian. For it this wave is slow, however fast it seems to us.` : `Faster than the hits is only the first comparison. It is ${num(up, 2)} times above ω_p as well.`) : `It is ${num(1 / up, 2)} times below ω_p, so the electrons easily keep up and cancel it.`, (x === MID ? "wrong-yardstick" : x === SLOW && k < 1000 ? "wrong-yardstick" : "size-lost")] as [string, string, string]),
            [`First the hits: ${num(w)} against ${num(hits)}. ${k > 1 ? "ω is larger, so the wave is fast, and the hits hardly matter." : "ω is far smaller, so an electron is hit many times during each swing."}`, ...(k > 1 ? [`Then ω_p: ${num(w)} against ${num(wp)}. ω is ${up < 1 ? "smaller, so the electrons can still cancel the wave." : "larger, so the electrons come too late."}`] : ["That already decides it. ω_p plays no part for so slow a wave."]), why[kind]],
            kind === SLOW ? "This is how a metal box keeps radio out." : kind === MID ? "This is why metals shine, for infrared just as for the light we see." : "X-ray pictures of a metal part work because of this.",
            () => kindOf(N * 1e28, 1 / hits, w),
          );
        },
        (r) => {
          const [name, N, sigma] = r.pick(METALS), t = round(1 / ratesOf(N, sigma)[0], 2), [wave, f, fast] = r.pick([["red light", 4.6e14, true], ["green light", 5.6e14, true], ["violet light", 7.5e14, true], ["infrared light from a remote control", 3.2e14, true], ["the wave in a microwave oven", 2.45e9, false], ["the radar of a car", 7.7e10, false], ["the signal of a phone", 1.8e9, false], ["the signal of an FM station", 1e8, false]] as const), v = fast ? f * t : 1 / (f * t);
          if (v < 1.2) return null;
          return calc(r, {
            question: fast ? `In ${name} an electron is hit once in ${num(t)} seconds on average. How many times does ${wave}, with ${num(f)} hertz, swing between two hits?` : `In ${name} an electron is hit once in ${num(t)} seconds on average. How many times is it hit during one swing of ${wave}, which has ${num(f)} hertz?`,
            value: v, unit: "times", hint: "Hertz count the swings in one second. How long does one swing take?", why: fast ? `${num(f)} swings each second, and ${num(t)} seconds: ${num(v)} swings.` : `One swing takes 1 ÷ ${num(f)} = ${num(1 / f)} s. That is ${num(v)} times ${num(t)} s.`,
            wrong: [[fast ? v * 2 * Math.PI : v / (2 * Math.PI), "hertz-or-radians", "You used ω. It counts radians, and one swing has 6.28 of them.", `${num(v)} ${fast ? "×" : "÷"} 6.283 = ${num(fast ? v * 2 * Math.PI : v / (2 * Math.PI))}`], [1 / v, "wrong-way-round", fast ? "Turned over. That is how many hits there are in one swing." : "Turned over. That is how many swings there are between two hits.", `1 ÷ ${num(v)} = ${num(1 / v)}`], [v / 1000, "size-lost", "Three powers of ten got lost."]],
            solution: fast ? [`In one second there are ${num(f)} swings.`, `In ${num(t)} seconds there are ${num(f)} × ${num(t)} = ${num(v)} of them.`] : [`One swing takes 1 ÷ ${num(f)} = ${num(1 / f)} seconds.`, `In that time there are ${num(1 / f)} ÷ ${num(t)} = ${num(v)} hits.`],
            sense: fast ? "More than one swing between two hits, so for this metal the wave is a fast one." : "So many hits in one swing: the electron only drifts. For this metal the wave is a slow one.",
            proof: () => { const steps = 1000; let turns = 0; for (let i = 0; i < steps; i++) turns += (2 * Math.PI * f * t) / steps; return fast ? turns / (2 * Math.PI) : (2 * Math.PI) / turns; },
          });
        },
      ],
      2: [
        (r) => {
          const [name, N, sigma] = r.pick(METALS), [hits, wp] = ratesOf(N, sigma), [wave, given, w, how] = r.pick([["A radio wave", "2 megahertz", 2 * Math.PI * 2e6, "2π × 2 × 10⁶"], ["Radar", "24 gigahertz", 2 * Math.PI * 2.4e10, "2π × 2.4 × 10¹⁰"], ["The wave of a scanner at an airport", "30 gigahertz", 2 * Math.PI * 3e10, "2π × 3 × 10¹⁰"], ["Infrared light from a hot stove", "a wavelength of 3,000 nm", (2 * Math.PI * c) / 3e-6, "2π c ÷ (3 × 10⁻⁶)"], ["Yellow light", "a wavelength of 580 nm", (2 * Math.PI * c) / 5.8e-7, "2π c ÷ (5.8 × 10⁻⁷)"], ["Violet light", "a wavelength of 410 nm", (2 * Math.PI * c) / 4.1e-7, "2π c ÷ (4.1 × 10⁻⁷)"], ["Hard ultraviolet light", "a wavelength of 10 nm", (2 * Math.PI * c) / 1e-8, "2π c ÷ (10⁻⁸)"], ["An X-ray", "a wavelength of 0.2 nm", (2 * Math.PI * c) / 2e-10, "2π c ÷ (2 × 10⁻¹⁰)"]] as const), k = w / hits, up = w / wp;
          if ((k > 0.2 && k < 4) || (up > 0.45 && up < 3)) return null;
          const kind = kindOf(N * 1e28, 1 / hits, w), why = whyKind(k, up);
          return told(
            `${wave} with ${given} falls on ${name}. The electrons there are hit ${num(hits)} times each second, and ω_p is ${num(wp)}. What does the metal do with the wave?`,
            [WHAT[kind], why[kind]], KINDS.filter((x) => x !== kind).map((x) => [WHAT[x], x === SLOW ? `That is for waves slower than the hits. This one has ω = ${num(w, 2)}, which is ${num(k, 2)} times faster.` : x === MID ? (k < 1 ? `That is for waves faster than the hits. This one has ω = ${num(w, 2)}, and there are ${num(1 / k, 2)} hits for each radian of its swing.` : `The first comparison is right, it is faster than the hits. But with ω = ${num(w, 2)} it is above ω_p too.`) : `For that it would have to be faster than ω_p. Its ω is ${num(w, 2)}, which is ${num(1 / up, 2)} times too slow.`, x === HIGH ? "size-lost" : "wrong-yardstick"] as [string, string, string]),
            [`First ω of the wave: ${how} = ${num(w, 2)} radians each second.`, `Compare with the hits, ${num(hits)}: ${k > 1 ? `it is ${num(k, 2)} times faster. So it is a fast wave.` : `it is ${num(1 / k, 2)} times slower. So it is a slow wave.`}`, ...(k > 1 ? [`Compare with ω_p, ${num(wp)}: it is ${up < 1 ? "below" : "above"}.`] : []), why[kind]],
            kind === SLOW ? "So a sheet of metal a millimeter thick is enough to keep it out." : kind === MID ? "So the metal is a mirror for it." : "That is what its free electrons do. The electrons bound deep in the atoms still swallow a part, and heavy metals such as gold swallow the most.",
            () => WHAT[kindOf(N * 1e28, 1 / hits, w)],
          );
        },
        (r) => {
          const [name, N, sigma] = r.pick(METALS), cold = r.pick([1, 1, 2, 3]), S = round(sigma * cold * 1e7, 3), t = (S * me) / (N * 1e28 * q * q);
          return calc(r, {
            question: `${capital(name)} has ${num(N)} × 10²⁸ free electrons in each cubic meter. ${cold > 1 ? `Cooled down it conducts ${cold} times as well as before, and its` : "Its"} conductivity σ is ${num(S)} in the usual units. How long is the average time between two hits of an electron? An electron has 9.109 × 10⁻³¹ kg and 1.602 × 10⁻¹⁹ coulombs.`,
            value: t, unit: "s", hint: "σ = N q² τ/m. Solve it for τ.", why: `τ = m σ/(N q²) = ${num(me * S)} ÷ ${num(N * 1e28 * q * q)} = ${num(t)} s.`,
            wrong: [[1 / t, "wrong-way-round", "That is how many hits there are in a second. The time between them is 1 divided by it.", `${num(N * 1e28 * q * q, 4)} ÷ ${num(me * S, 4)} = ${num(1 / t)}`], [t * q, "left-one-out", "The charge goes in squared: once for the push on the electron and once for the current it carries.", `${num(me * S)} ÷ ${num(N * 1e28 * q)} = ${num(t * q)}`], [t * 1000, "size-lost", "Three powers of ten got lost."], [t / 1000, "size-lost", "Three powers of ten too few. Count the exponents once more."]],
            solution: ["On average the last hit was the time τ ago. So the electrons drift at v = q E τ/m, and N of them carry the current N q v = (N q² τ/m) E. What stands in front of E is σ = N q² τ/m.", "Solved for the time: τ = m σ/(N q²).", `Top: 9.109 × 10⁻³¹ × ${num(S)} = ${num(me * S)}.`, `Bottom: ${num(N * 1e28)} × (1.602 × 10⁻¹⁹)² = ${num(N * 1e28 * q * q)}.`, `τ = ${num(t)} s.`],
            sense: `The electrons race along at about a million meters per second, so in this time they get about ${num(t * 1e6 * 1e9, 1)} nm far, past many atoms. They slip between these without being hit.`,
            proof: () => { const E = 1, speed = S * E / (N * 1e28 * q); return speed / ((q * E) / me); },
          }, true);
        },
      ],
      3: [
        (r) => {
          const [name, N, sigma] = r.pick(METALS), [hits, wp] = ratesOf(N, sigma), k = r.pick([50, 100, 200, 500]), w = round(hits / (r.pick([6, 8, 10, 12])), 2), then = hits / k;
          if (w / then < 4) return null;
          const both = (a: string, b: string) => `${a} at room temperature, ${b} in the cold`, say = (n2: string) => (n2 === SLOW ? "slow" : "fast"), right = capital(both("slow", "fast"));
          return told(
            `At room temperature an electron in ${name} is hit ${num(hits)} times a second. ω_p is ${num(wp)}. Cooled with liquid helium, the metal conducts ${k} times better. A far infrared wave has ω = ${num(w)}. Is it slow or fast for this metal?`,
            [right, `Conducting ${k} times better means ${k} times fewer hits: ${num(then)} each second. The wave has not changed, but the yardstick has.`],
            [[capital(both("slow", "still slow")), `The wave is the same, but the hits are ${k} times rarer now. ω is ${num(w / then, 2)} times their rate.`, "wrong-yardstick"], [capital(both("fast", "slow")), "Turned over. Better conducting means a longer time between hits, so the electron gets to swing freely in the cold.", "wrong-way-round"], ["Fast in both cases, since infrared is light", "What counts is not the name of the wave. At room temperature there are several hits for each radian of its swing.", "wrong-yardstick"]],
            [`At room temperature: ω = ${num(w)} against ${num(hits)} hits. The wave is ${num(hits / w, 2)} times slower, so it is a slow one.`, `σ = N q² τ/m. The number of electrons stays, so conducting ${k} times better means that τ is ${k} times longer.`, `In the cold there are ${num(hits)} ÷ ${k} = ${num(then)} hits each second.`, `Now ω is ${num(w / then, 2)} times larger than that. The same wave is a fast one.`, "It is still far below ω_p, so the cold metal is a nearly perfect mirror for it."],
            "Mirrors and boxes for far infrared and microwaves are cooled in some laboratories for just this reason: fewer hits, less heat.",
            () => capital(both(say(kindOf(N * 1e28, 1 / hits, w)), say(kindOf(N * 1e28, k / hits, w)))),
          );
        },
        (r) => {
          const [name, N, sigma] = r.pick(METALS), cold = r.pick([1, 2, 4, 5, 10]), S = sigma * cold * 1e7, t = round((S * me) / (N * 1e28 * q * q), 2), l = 2 * Math.PI * c * t * 1e6;
          return calc(r, {
            question: `In ${cold > 1 ? `cooled ${name}, which conducts ${cold} times as well as at room temperature,` : `${name} at room temperature`} the average time between hits is ${num(t)} s. The border between slow and fast waves lies where ω τ is 1. Which wavelength in air is that, in thousandths of a millimeter?`,
            value: l, unit: "µm", hint: "At the border ω is 1/τ. And the wavelength is 2π c/ω.", why: `ω = 1/τ = ${num(1 / t)}, and λ = 2π c τ = ${num(l * 1e-6)} m.`,
            wrong: [[l / (2 * Math.PI), "hertz-or-radians", "You took 1/τ for the hertz. It is ω, and that counts radians.", `2.998 × 10⁸ × ${num(t)} = ${num((l * 1e-6) / (2 * Math.PI))} m`], [l * 1000, "size-lost", "That is in nanometers."], [l * 2 * Math.PI, "hertz-or-radians", "The 2π went in twice."], [l / 1000, "size-lost", "That is in millimeters."]],
            solution: [`At the border ω τ = 1, so ω = 1 ÷ ${num(t)} = ${num(1 / t)} radians each second.`, "A wave turns through 2π radians on one wavelength and runs at c, so λ = 2π c/ω.", `λ = 6.283 × 2.998 × 10⁸ ÷ ${num(1 / t)} = ${num(l * 1e-6)} m, or ${num(l)} µm.`],
            sense: `Visible light has 0.4 to 0.7 µm, so for this metal it is ${l > 7 ? "far" : "a little"} on the fast side. Radio waves, meters long, are far on the slow side.`,
            proof: () => { const border = solve((w) => { const [a, b] = metal(N * 1e28, t, w); return b - (1 - a); }, 1e9, 1e18); return ((2 * Math.PI * c) / border) * 1e6; },
          });
        },
      ],
    }),
  },
  {
    id: "skin-depth", name: "Only skin deep",
    spot: "A slow wave, from the outlet up to microwaves, meets a metal, and the question asks how deep it gets or how thick the metal must be.",
    teach: [
      "Push your hand slowly into a crowd: people have time to step aside, and you get far in. Push fast and you are stopped at once. A wave in a metal has it like that. While it swings one way, the electrons drift and build up a field against it. The better they conduct and the faster the wave changes, the sooner it is canceled.",
      "How deep does it get? A layer cancels the wave by the current in it, and here its thickness counts twice. A thicker layer has more room for current. It also holds more of the changing magnetic field, and that drives the current harder. So the cancelling goes with σ, with the frequency, and with the thickness times itself. For twice the frequency the layer need only be √2 times thinner. That is where the root comes from: δ goes as 1/√(σ ω).",
      "So a hundred times the frequency means a tenth of the depth. Copper: 9.35 mm at 50 hertz, 0.935 mm at 5,000 hertz, 0.0935 mm at 500,000 hertz. Four times the conductivity halves the depth at the same frequency.",
      "And δ is not where the wave ends. It is where its field is down to 37 percent. Every further δ takes the same share: 14 percent after two, 5 after three, 1 after about four and a half.",
    ],
    see: {
      demo: { plot: "skin" },
      guess: "At 50 hertz the readout gives 9.3 mm. You want it to be 4.7 mm, half as much. Which frequency will do it: 100 hertz, 200 hertz or 400 hertz? Guess, then move the slider.",
      saw: "It takes 200 hertz, four times as much, because the depth goes as one over the root. At 5,000 hertz, a hundred times as much, it is 0.9 mm, a tenth.",
    },
    plan: [
      "Write down the depth you know, with its metal and its frequency.",
      "Find the factor in σ times the frequency. More of it means thinner.",
      "Divide the known depth by the root of that factor.",
      "If a thickness is asked for, count the skins: after k of them e^(−k) of the field is left.",
    ],
    say: {
      ask: "Why are the thick cables of a power plant hollow, or built from many strands, though the wires in a radio may have a steel core?",
      points: ["The current in a metal flows only in a skin", "At 50 hertz the skin of copper is about a centimeter", "So the middle of a thicker cable would do nothing", "At radio frequencies the skin is thinner than a hair, and the core does not matter at all"],
      model: "A changing current does not fill the whole wire. It flows in a skin at the outside, and further in it dies away. At 50 hertz this skin is about a centimeter in copper, so in a cable as thick as an arm the middle would carry almost nothing. One leaves it out. At radio frequencies the skin is only a few thousandths of a millimeter. Then a thin coat of copper is all the wave ever meets, and what is under it, steel for example, makes no difference.",
    },
    step: "Slow waves: skin deep",
    before: { lesson: "refractive-index", what: "how the i in the index splits a wave into a part that runs and a part that fades" },
    make: oneOf({
      1: [
        (r) => {
          const [name, N, sigma] = r.pick(METALS), f1 = r.pick([50, 60, 100, 400, 1000]), k = r.pick([4, 9, 16, 25, 100, 400, 1e4, 1e6]), d1 = round(1000 * skin(N * 1e28, sigma * 1e7, f1)), v = d1 / Math.sqrt(k);
          return calc(r, {
            question: `At ${num(f1)} hertz the skin depth of ${name} is ${num(d1)} mm. How many millimeters is it at ${num(f1 * k)} hertz?`,
            value: v, unit: "mm", hint: `The frequency is ${num(k)} times higher. The depth goes as one over its square root.`, why: `√${num(k)} = ${Math.sqrt(k)}, and ${num(d1)} ÷ ${num(Math.sqrt(k))} = ${num(v)} mm.`,
            wrong: [[d1 / k, "grows-evenly", "You divided by the whole factor. The rule has a square root in it.", `${num(d1)} ÷ ${num(k)} = ${num(d1 / k)} mm`], [d1 * Math.sqrt(k), "wrong-way-round", "A faster wave is canceled sooner, so it gets less deep, not deeper.", `${num(d1)} × ${num(Math.sqrt(k))} = ${num(d1 * Math.sqrt(k))} mm`], [v / 10, "size-lost", `A power of ten got lost. The root of ${num(k)} is ${num(Math.sqrt(k))}.`], [d1, "left-one-out", "You left out the new frequency. The metal is the same, but the wave is not, and how fast it shakes matters as much as what it meets."]],
            solution: [`The frequency grows ${num(f1 * k)} ÷ ${num(f1)} = ${num(k)} times.`, `δ = √(2 ε₀ c²/(σ ω)), so the depth shrinks by the root: √${num(k)} = ${num(Math.sqrt(k))}.`, `${num(d1)} ÷ ${num(Math.sqrt(k))} = ${num(v)} mm.`],
            sense: v < 0.05 ? "That is thinner than a hair, which has about 0.07 mm." : v < 1 ? "Less than a millimeter, so a plate of metal a centimeter thick is many skins thick." : "Thinner than before, as it should be for a faster wave.",
            proof: () => 1000 * skin(N * 1e28, sigma * 1e7, f1 * k),
          });
        },
        (r) => {
          const [name] = r.pick(SHEETS), d = r.pick([0.2, 0.3, 0.5, 0.8, 1.5, 2, 3, 5]), k = r.pick([1.5, 2, 2.5, 3, 4]), v = 100 * Math.exp(-k), use = r.pick(["cover", "plate", "wall of a box", "sheet"]);
          return calc(r, {
            question: `For a certain wave the skin depth of ${name} is ${d} mm. A ${use} of ${name} is ${num(d * k)} mm thick. What percent of the field that gets into the metal is left at its far side?`,
            value: v, unit: "%", hint: "Count how many skin depths thick it is. Each of them leaves 37 percent of what was there.", why: `${num(d * k)} mm is ${k} skin depths, and e^(−${k}) = ${num(v / 100)}.`,
            wrong: [[100 * Math.exp(-2 * k), "field-for-brightness", "That is what is left of the brightness. A skin depth speaks about the field.", `e^(−${2 * k}) = ${num(Math.exp(-2 * k))}`], [37 / k, "grows-evenly", "You shared out the 37 percent evenly. Each skin multiplies the field by 0.37 instead.", `37 ÷ ${k} = ${num(37 / k)}`], [0, "equal-bites", "The wave does not end after some depth. Each skin leaves 37 percent of what reached it."], [100 - v, "stopped-early", "That is what has been lost on the way. The question asks for what is left.", `100 − ${num(v)} = ${num(100 - v)}`]],
            solution: [`The ${use} is ${num(d * k)} ÷ ${d} = ${k} skin depths thick.`, `The field falls as e^(−z/δ), so e^(−${k}) = ${num(v / 100)} is left.`, `That is ${num(v)} percent.`],
            sense: `Two skins leave 14 percent and three leave 5, so ${num(v, 2)} percent is about right for ${k}.`,
            proof: () => 100 * layers(k),
          });
        },
      ],
      2: [
        (r) => {
          const [name, N, sigma] = r.pick(METALS), [f1, f2, story] = r.pick([[50, 400, "the 400 hertz used in airplanes"], [60, 400, "the 400 hertz used in airplanes"], [50, 25000, "the 25,000 hertz of an induction stove"], [60, 25000, "the 25,000 hertz of an induction stove"], [1000, 13.56e6, "the 13.56 million hertz of a bank card reader"], [1e6, 2.45e9, "the 2.45 thousand million hertz of a microwave oven"], [1e6, 1e8, "the 100 million hertz of FM radio"], [50, 16.7, "the 16.7 hertz of some railways"]] as const), small = f1 >= 1e6, unit = small ? "µm" : "mm", per = small ? 1e6 : 1000;
          const d1 = round(per * skin(N * 1e28, sigma * 1e7, f1)), k = f2 / f1, v = d1 / Math.sqrt(k);
          return calc(r, {
            question: `The skin depth of ${name} is ${num(d1)} ${unit} at ${num(f1)} hertz. How many ${small ? "thousandths of a millimeter (µm)" : "millimeters"} is it at ${story}?`,
            value: v, unit, hint: "How many times as high is the frequency? The depth changes with one over the root of that.", why: `The frequency is ${num(k)} times as high, √${num(k)} = ${num(Math.sqrt(k))}, and ${num(d1)} ÷ ${num(Math.sqrt(k))} = ${num(v)} ${unit}.`,
            wrong: [[d1 / k, "grows-evenly", "The root is missing. The depth goes with one over the root of the frequency, not with the frequency itself.", `${num(d1)} ÷ ${num(k)} = ${num(d1 / k)} ${unit}`], [d1 * Math.sqrt(k), "wrong-way-round", k > 1 ? "A faster wave gets less deep, not deeper." : "A slower wave gets deeper, not less deep.", `${num(d1)} × ${num(Math.sqrt(k))} = ${num(d1 * Math.sqrt(k))} ${unit}`], [v / Math.sqrt(2 * Math.PI), "hertz-or-radians", "A 2π is not needed here. Both frequencies are in hertz, and in their ratio it cancels."], [d1, "left-one-out", "You left out the new frequency. The metal is the same, but the wave is not."]],
            solution: [`The frequency changes by the factor ${num(f2)} ÷ ${num(f1)} = ${num(k)}.`, `δ goes as 1/√ω, and hertz or radians make no difference in a ratio: √${num(k)} = ${num(Math.sqrt(k))}.`, `${num(d1)} ÷ ${num(Math.sqrt(k))} = ${num(v)} ${unit}.`],
            sense: small ? `Kitchen foil is about 15 µm thick. ${v < 4 ? "So it is several skins thick for such a wave." : "That is only a skin or two for such a wave, so a little of the field still reaches its far side."}` : v > d1 ? "The slower wave gets deeper, as it should." : "The faster wave gets less deep, as it should.",
            proof: () => per * skin(N * 1e28, sigma * 1e7, f2),
          });
        },
        (r) => {
          const [name, N, sigma] = r.pick(METALS), [target, unit, per] = r.pick([[r.pick([0.1, 0.2, 0.5, 1, 2]), "mm", 1000], [r.pick([5, 10, 20, 50]), "µm", 1e6]] as const), d1 = round(1000 * skin(N * 1e28, sigma * 1e7, 50)), k = (d1 / ((target / per) * 1000)) ** 2, v = 50 * k;
          return calc(r, {
            question: `The skin depth of ${name} at 50 hertz is ${num(d1)} mm. A wave should get only ${target} ${unit} deep into it before its field is down to 37 percent. Which frequency does it need?`,
            value: v, unit: "Hz", hint: "How many times thinner is the skin to become? The frequency must grow by the square of that.", why: `The skin must become ${num(Math.sqrt(k))} times thinner, so the frequency ${num(Math.sqrt(k))}² = ${num(k)} times higher.`,
            wrong: [[50 * Math.sqrt(k), "grows-evenly", "You let the frequency grow just as much as the depth shrinks. The depth goes with a root, so the frequency needs the square.", `50 × ${num(Math.sqrt(k))} = ${num(50 * Math.sqrt(k))} Hz`], [50 * Math.sqrt(Math.sqrt(k)), "wrong-way-round", "You took the root of the factor. The root turns the frequency into the depth. On the way back you need the square."], [2 * Math.PI * v, "hertz-or-radians", "That is ω, in radians. The question gives and asks for hertz.", `6.283 × ${num(v)} = ${num(2 * Math.PI * v)}`], [v * 1000, "size-lost", "Three powers of ten too many. Bring both depths to the same unit first."]],
            solution: [`Both depths in the same unit: ${num(d1)} mm and ${num((target / per) * 1000)} mm. The new one is ${num(Math.sqrt(k))} times thinner.`, "The depth goes as one over the root of the frequency. So the frequency must grow by the square.", `${num(Math.sqrt(k))}² = ${num(k)}, and 50 × ${num(k)} = ${num(v)} Hz.`],
            sense: v > 1e8 ? "That is in the range of television and phones." : v > 1e5 ? "That is in the range of radio." : v > 20000 ? "That is above what we can hear." : "That is in the range of sound, as a frequency.",
            proof: () => solve((x) => (target / per) - skin(N * 1e28, sigma * 1e7, x), 1, 1e11),
          });
        },
        (r) => {
          const [a, Na, sa] = METALS[0], [b, Nb, sb] = r.pick(METALS.slice(1)), f = r.pick([50, 60, 1000, 10000, 1e5, 1e6]), small = f >= 1e5, unit = small ? "µm" : "mm", per = small ? 1e6 : 1000, d1 = round(per * skin(Na * 1e28, sa * 1e7, f)), k = sb / sa, v = d1 / Math.sqrt(k);
          return calc(r, {
            question: `At ${num(f)} hertz the skin depth of ${a} is ${num(d1)} ${unit}. ${capital(b)} conducts ${num(k)} times as well as ${a}. What is its skin depth at the same frequency?`,
            value: v, unit, hint: "δ goes as one over the root of σ. A poorer conductor lets the wave in deeper.", why: `${num(d1)} ÷ √${num(k)} = ${num(v)} ${unit}.`,
            wrong: [[d1 / k, "grows-evenly", "The root is missing.", `${num(d1)} ÷ ${num(k)} = ${num(d1 / k)} ${unit}`], [d1 * Math.sqrt(k), "wrong-way-round", k < 1 ? "A poorer conductor cancels the wave more slowly, so it gets deeper." : "A better conductor cancels the wave sooner, so it gets less deep.", `${num(d1)} × ${num(Math.sqrt(k))} = ${num(d1 * Math.sqrt(k))} ${unit}`], [d1, "left-one-out", "The conductivity was left out. The frequency is the same, but the metal is not."], [d1 * k, "wrong-way-round", "A larger σ makes the skin thinner, and it goes in with a root."]],
            solution: ["δ = √(2 ε₀ c²/(σ ω)). The wave is the same, so only σ changes.", `σ is ${num(k)} times as large, and its root is ${num(Math.sqrt(k))}.`, `${num(d1)} ÷ ${num(Math.sqrt(k))} = ${num(v)} ${unit}.`],
            sense: k < 1 ? `${capital(b)} conducts less well than copper, so the wave gets deeper.` : "Silver is the best conductor of all metals, so its skin is the thinnest, but only by a little.",
            proof: () => per * skin(Nb * 1e28, sb * 1e7, f),
          });
        },
      ],
      3: [
        (r) => {
          const [name, N, sigma] = r.pick(SHEETS), f = r.pick([150, 400, 2000, 10000, 25000, 125000]), p = r.pick([1, 2, 5, 10, 0.1]), d1 = round(1000 * skin(N * 1e28, sigma * 1e7, 50)), d = d1 / Math.sqrt(f / 50), k = Math.log(100 / p), v = k * d;
          return calc(r, {
            question: `A sensitive instrument sits in a box of ${name}. Of the field of a ${num(f)} hertz wave that gets into the metal, only ${p} percent may be left at the inside. At 50 hertz the skin depth of ${name} is ${num(d1)} mm. How many millimeters thick must the wall be?`,
            value: v, unit: "mm", hint: `First the skin depth at ${num(f)} hertz. Then ask how many skins leave ${p} percent: e^(−k) = ${num(p / 100)}.`, why: `The skin depth is ${num(d)} mm at ${num(f)} hertz, and e^(−k) = ${num(p / 100)} needs k = ${num(k)} skins.`,
            wrong: [[d, "stopped-early", `That is one skin depth, and one leaves 37 percent, not ${p}.`, `${num(d1)} ÷ √${num(f / 50)} = ${num(d)} mm`], [k * d1, "left-one-out", `You used the skin depth for 50 hertz. At ${num(f)} hertz it is thinner.`, `${num(k)} × ${num(d1)} = ${num(k * d1)} mm`], [(k / 2) * d, "field-for-brightness", "That would be enough for the brightness. The field needs twice as many skins.", `${num(k / 2)} × ${num(d)} = ${num((k * d) / 2)} mm`], [k * (d1 / (f / 50)), "grows-evenly", "The skin depth falls with the root of the frequency, not evenly.", `${num(d1)} ÷ ${num(f / 50)} = ${num(d1 / (f / 50))} mm`, `${num(k)} × ${num(d1 / (f / 50))} = ${num((k * d1) / (f / 50))} mm`]],
            solution: [`The frequency is ${num(f / 50)} times 50 hertz, so the skin is √${num(f / 50)} = ${num(Math.sqrt(f / 50))} times thinner: ${num(d)} mm.`, `After k skins e^(−k) is left. For ${num(p / 100)} that needs k = ln ${num(100 / p)} = ${num(k)}.`, `${num(k)} × ${num(d)} = ${num(v)} mm.`],
            sense: v > 10 ? "Centimeters of solid metal: that is why slow fields, such as those of power lines, are so hard to keep out." : v > 3 ? "That is already a heavy wall. The slower the field, the harder it is to keep out." : "A sheet of this thickness is easy to get. Fast fields are easy to keep out, slow ones are not.",
            proof: () => { const step = v / 2000, dd = 1000 * skin(N * 1e28, sigma * 1e7, f); let left = 1, z = 0; while (left > p / 100) { left *= (1 - step / dd / 20) ** 20; z += step; } return z; },
          });
        },
        (r) => {
          const [name, N, sigma] = r.pick(METALS.filter(([m]) => /copper|silver|aluminum/.test(m))), D = r.pick([0.5, 1, 1.5, 2, 3]), f = r.pick([1e5, 2e5, 5e5, 1e6, 2e6]), d = round(1000 * skin(N * 1e28, sigma * 1e7, f)), R = D / 2, share = 1 - ((R - d) / R) ** 2, v = 1 / share;
          if (d > R / 3) return null;
          return calc(r, {
            question: `A round wire of ${name} is ${D} mm thick. A current of ${num(f)} hertz flows in it, and there the skin depth is ${num(d)} mm. Take it that all the current runs in a ring one skin depth wide at the outside. How many times as large is the resistance as for a battery, whose current fills the wire?`,
            value: v, unit: "times", hint: "The resistance goes as one over the area the current uses. Compare the area of the ring with that of the full circle.", why: `The ring has ${num(100 * share)} percent of the area of the wire, and 1 ÷ ${num(share)} = ${num(v)}.`,
            wrong: [[R / d, "grows-evenly", "You compared the widths. The ring lies at the outside, where the circle is largest, so it has more area than that.", `${num(R)} ÷ ${num(d)} = ${num(R / d)}`], [1 / (1 - share), "wrong-way-round", "You used the area of the empty middle. The current runs in the ring around it.", `1 ÷ ${num(1 - share)} = ${num(1 / (1 - share))}`], [(R / d) ** 2, "wrong-way-round", "That compares the wire with a thin wire in its middle, as thick as the skin. But the current runs at the outside.", `(${num(R)} ÷ ${num(d)})² = ${num((R / d) ** 2)}`], [share, "wrong-way-round", "That is the share of the area. Less area means more resistance, so turn it over."]],
            solution: [`The wire has a radius of ${num(R)} mm. The middle without current has ${num(R)} − ${num(d)} = ${num(R - d)} mm.`, `The empty middle takes (${num(R - d)} ÷ ${num(R)})² = ${num(1 - share)} of the area, so the ring has ${num(share)} of it.`, `The resistance goes as one over the area: 1 ÷ ${num(share)} = ${num(v)} times.`],
            sense: "This is why coils for radio are wound from many thin strands or from hollow tube.",
            proof: () => area((x) => 2 * Math.PI * x, 0, R) / area((x) => 2 * Math.PI * x, R - d, R),
          });
        },
        (r) => {
          const sigma = r.pick([[3.5, "2.69"], [4.4, "2.4"], [5.3, "2.19"]] as const), d1 = Number(sigma[1]), depth = r.pick([10, 15, 20, 25, 30, 40]), p = r.pick([1, 2, 5, 10]), k = Math.log(100 / p), v = 1e4 * ((d1 * k) / depth) ** 2, sea = sigma[0] < 4 ? "In the cold sea" : sigma[0] > 5 ? "In a warm, salty sea" : "In the open sea";
          if (depth / k < 1.15 * d1) return null;
          return calc(r, {
            question: `${sea} the skin depth of the water is ${d1} m at 10,000 hertz. A submarine lies ${depth} m deep. At least ${p} percent of the field at the surface should reach it. How high may the frequency be at most?`,
            value: v, unit: "Hz", hint: `How many skin depths may lie above it so that ${p} percent is left? That gives the skin depth you need, and then the frequency.`, why: `To come down to ${p} percent takes ${num(k)} skins, so the skin must be ${num(depth / k)} m deep, ${num(depth / k / d1)} times as much as at 10,000 hertz.`,
            wrong: [[1e4 * ((d1 * k) / depth), "grows-evenly", "The depth goes with one over the root of the frequency, so the frequency needs the square.", `10,000 × ${num(d1)} ÷ ${num(depth / k)} = ${num(1e4 * ((d1 * k) / depth))}`], [1e4 * (d1 / depth) ** 2, "stopped-early", `That brings the skin depth to ${depth} m. Then 37 percent would arrive, more than needed.`, `(${num(d1)} ÷ ${depth})² × 10,000 = ${num(1e4 * (d1 / depth) ** 2)}`], [1e4 * (depth / (d1 * k)) ** 2, "wrong-way-round", "To get deeper the wave must be slower, not faster.", `${num(depth / k / d1, 4)}² × 10,000 = ${num(1e4 * (depth / (d1 * k)) ** 2)}`], [2 * Math.PI * v, "hertz-or-radians", "That is ω. The question speaks of hertz."]],
            solution: [`e^(−k) = ${num(p / 100)} needs k = ${num(k)} skin depths.`, `So one skin must be at least ${depth} ÷ ${num(k)} = ${num(depth / k)} m deep.`, `That is ${num(depth / k / d1, 4)} times the ${d1} m at 10,000 hertz.`, `The depth goes as 1/√ω, so the frequency must be ${num(depth / k / d1, 4)}² = ${num((depth / k / d1) ** 2)} times lower: ${num(v)} Hz.`],
            sense: `The wave in air is then ${num(c / v / 1000, 2)} km long. Real submarines listen to such waves with a long wire behind them, and the slower the wave, the longer a message takes.`,
            proof: () => solve((f) => p / 100 - Math.exp(-depth / (d1 * Math.sqrt(1e4 / f))), 0.01, 1e7),
          });
        },
      ],
    }),
  },
  {
    id: "plasma-edge", name: "Below the edge a mirror, above it clear",
    spot: "Free electrons and a fast wave: light on a metal, radio in the high air. The question asks whether it comes back or goes through, and where the border lies.",
    teach: [
      "Take a bowl of water and tip it quickly to one side. The water sloshes back, over, and back again, in a rhythm of its own. A cloud of free electrons does that too when a field shifts it. Its rhythm is ω_p. The more electrons, the stronger the pull back, and the faster it sloshes.",
      "Now a wave comes and pushes. If it swings more slowly than that rhythm, the cloud always gets into place in time and cancels it. Inside nothing moves on, and the wave goes back. If it swings faster, the electrons have hardly started when the push has turned around. They cancel only a little, and the wave runs through.",
      "The formula says the same: n² = 1 − ω_p²/ω². Take ω at half of ω_p: n² = 1 − 4 = −3, no wave inside. Take ω at twice ω_p: n² = 1 − ¼ = ¾, so n = 0.87 and the thing is clear.",
      "Where the edge lies is a matter of counting. ω_p² goes with N. For a metal, with 10²⁸ or 10²⁹ electrons in each cubic meter, the edge lies in the ultraviolet. In the high air, with 10¹², it lies near 9 megahertz. Same law, and a square root of ten thousand million million in between.",
    ],
    see: {
      demo: { plot: "clearmetal" },
      guess: "With 2.5 × 10²⁸ electrons in each cubic meter, as in sodium, the metal is clear for waves shorter than 211 nm. Now give it four times as many, 10 × 10²⁸. Will the edge move to 844 nm, to 106 nm or to 53 nm?",
      saw: "To 106 nm, half of what it was. More electrons slosh faster, so only shorter waves get through, and the 4 goes in with its root. At 400 nm the wave is now stopped more strongly: 50 nm deep only 6 percent of the field is left, where it was 28.",
    },
    plan: [
      "Find the edge. Hertz: 9 √N. Radians: ω_p = √(N q²/(ε₀ m)). Wavelength: 2π c/ω_p.",
      "Compare the wave with it. In frequency, below the edge means a mirror. In wavelength it is the longer waves that come back.",
      "To scale: four times the electrons, twice the edge frequency, half the edge wavelength.",
      "For numbers inside use n² = 1 − ω_p²/ω², with its sign.",
    ],
    say: {
      ask: "Why is a metal shiny for light but clear for hard ultraviolet? It is the same metal.",
      points: ["Its free electrons can cancel a wave if they are quick enough", "How quick they are is set by their number", "Visible light is slower than that, so it is canceled inside and sent back", "Hard ultraviolet is faster, and the electrons come too late"],
      model: "In a metal the free electrons move against the field of the wave and cancel it. For visible light they are quick enough. Inside the light dies out within a few tens of nanometers, and what the electrons send out comes back as the reflection. That is the shine. How quick they are is set by how many of them there are in each cubic meter, and there is a limit. Hard ultraviolet shakes faster than this cloud of electrons can slosh. They have hardly started to move when the push turns around, so they cancel almost nothing, and the wave goes through.",
    },
    step: "Fast waves: going clear",
    before: { lesson: "finding-fields", what: "how a cloud of electrons sloshes at the plasma frequency" },
    make: oneOf({
      1: [
        (r) => {
          const [place, root, power, unit, per, end] = r.pick([["At night, high above the ground,", r.pick([2, 2.5, 3, 3.5, 4]), 5, "MHz", 1e6, "a radio wave sent straight up"], ["On a summer day, high above the ground,", r.pick([0.8, 0.9, 1.1, 1.2, 1.3, 1.4, 1.5]), 6, "MHz", 1e6, "a radio wave sent straight up"], ["Around a capsule that falls back through the air", r.pick([0.6, 0.8, 1, 1.2, 2]), 9, "GHz", 1e9, "a radio signal of the crew"], ["In a machine for nuclear fusion", r.pick([0.7, 0.8, 1, 1.2]), 10, "GHz", 1e9, "a microwave beam"]] as const), x = root * 10 ** power, N = x * x, v = (9 * x) / per;
          return calc(r, {
            question: `${place} there are ${num(N)} free electrons in each cubic meter. The edge lies at 9 √N hertz. Above which frequency, in ${unit === "MHz" ? "millions of hertz" : "thousands of millions of hertz"}, does ${end} get through?`,
            value: v, unit, hint: `Take the root of ${num(N)} first. A power of ten is halved by the root.`, why: `√(${num(N)}) = ${num(x)}, times 9 is ${num(9 * x)} hertz.`,
            wrong: [[x / per, "left-one-out", "The 9 in front of the root was left out.", `√(${num(N)}) = ${num(x)}, which is ${num(x / per)} ${unit}`], [v * 2 * Math.PI, "hertz-or-radians", "That is ω, in radians. 9 √N already gives hertz.", `6.283 × ${num(9 * x)} = ${num(18 * Math.PI * x)}`], [v * 1000, "size-lost", "Three powers of ten too many. Count the zeros once more."], [(9 * x) / 10 / per, "size-lost", "A power of ten got lost while taking the root."]],
            solution: [`The root halves a power of ten: √10${raised(power * 2)} = 10${raised(power)}.${root === 1 ? "" : ` And ${num(N)} is ${num(root * root)} × 10${raised(power * 2)}, so its root is ${root} × 10${raised(power)}.`}`, `Times 9 that is ${num(9 * x)} hertz.`, `That is ${num(v)} ${unit}. Slower waves are sent back, faster ones go through.`],
            sense: unit === "MHz" ? "Short-wave radio lies around here, and FM radio at 100 MHz is far above." : "Phones and satellite links lie around here or below, so such a cloud can cut them off.",
            proof: () => Math.sqrt((N * q * q) / (e0 * me)) / (2 * Math.PI) / per / (Math.sqrt((q * q) / (e0 * me)) / (2 * Math.PI) / 9),
          });
        },
        (r) => {
          const [name, N] = r.pick([["sodium", 2.54], ["potassium", 1.33], ["aluminum", 18.1], ["magnesium", 8.61], ["rubidium", 1.08]] as const), edge = EDGE / Math.sqrt(N), l = r.pick([30, 50, 60, 90, 120, 150, 180, 250, 280, 350, 400, 450, 550, 650]), through = l < edge;
          // Shorter still, and the electrons bound in the atoms swallow the light: rubidium and potassium below about 85 nm, sodium below 45.
          if (Math.abs(l - edge) < 0.15 * edge || l < (/rub|pot/.test(name) ? 90 : name === "sodium" ? 50 : 30)) return null;
          const passes = "It goes through", back = "It is sent back at the surface";
          return told(
            `Counting its free electrons puts the edge of ${name} at a wavelength of ${num(edge)} nm. What does this picture say about light of ${l} nm that falls on a thin, clean sheet of it?`,
            through ? [passes, `A shorter wave shakes faster. ${l} nm is on the fast side of the edge, and the electrons come too late to cancel it.`] : [back, `A longer wave shakes more slowly. ${l} nm is on the slow side of the edge, so the electrons cancel it inside, and it goes back.`],
            [through ? [back, "That is so for waves longer than the edge. This one is shorter, so it shakes faster.", "wrong-way-round"] : [passes, `Only waves shorter than the edge get through. ${l} nm is longer, so it shakes more slowly.`, "wrong-way-round"], ["It is swallowed and warms the metal", "For so fast a wave there are hardly any hits during a swing, so little turns into heat.", "stopped-means-swallowed"]],
            [`Shorter waves shake faster. Faster than the edge means shorter than ${num(edge)} nm.`, `${l} nm is ${through ? "shorter" : "longer"}, so the wave is ${through ? "faster" : "slower"} than the electron cloud can slosh.`, through ? "They come too late to cancel it. n² is above zero, and the metal is clear." : "They cancel it inside. n² is below zero, the field only fades, and the light goes back."],
            through ? "The same metal shines like silver in visible light." : l > 380 ? "That is visible light, and metals do shine in it." : "That is ultraviolet, but not hard enough to get through.",
            () => (metal(N * 1e28, 1e3, (2 * Math.PI * c) / (l * 1e-9))[0] > 0 ? passes : back),
          );
        },
      ],
      2: [
        (r) => {
          const N = r.pick([0.8, 0.91, 1.08, 1.33, 1.5, 2, 2.54, 3, 4.6, 5, 5.86, 7, 8.61, 10, 13.2, 15, 18.1]), wp = Math.sqrt((N * 1e28 * q * q) / (e0 * me)), v = ((2 * Math.PI * c) / wp) * 1e9, what = r.pick(["A metal", "A soft metal", "A new alloy", "A light metal"]);
          return calc(r, {
            question: `${what} has ${num(N)} × 10²⁸ free electrons in each cubic meter. For them N q²/(ε₀ m) is ${num(wp * wp)}, in units of 1/s². Below which wavelength, in nanometers, does it become clear?`,
            value: v, unit: "nm", hint: "The root of that number is ω_p. A wave turns through 2π radians in one swing and runs at c.", why: `ω_p = √(${num(wp * wp)}) = ${num(wp)}, and 2π c/ω_p = ${num(v * 1e-9)} m.`,
            wrong: [[v / (2 * Math.PI), "hertz-or-radians", "You used ω_p as if it were hertz. It counts radians.", `2.998 × 10⁸ ÷ ${num(wp)} = ${num((v / 2 / Math.PI) * 1e-9)} m`], [v / 10, "size-lost", "A power of ten got lost. The root halves the exponent of ten."], [v * 2 * Math.PI, "hertz-or-radians", "The 2π went in twice."], [v * 10, "size-lost", "One power of ten too many."]],
            solution: [`ω_p is the root of ${num(wp * wp)}: ${num(wp)} radians each second.`, `The wave with this ω has the length 2π c/ω = 6.283 × 2.998 × 10⁸ ÷ ${num(wp)} = ${num(v * 1e-9)} m.`, `That is ${num(v)} nm. Shorter waves shake faster and get through.`],
            sense: v > 380 ? "That reaches into violet light." : "That is ultraviolet, so in visible light the metal shines.",
            proof: () => solve((l) => -metal(N * 1e28, 1e6, (2 * Math.PI * c) / (l * 1e-9))[0], 5, 3000),
          });
        },
        (r) => {
          const inAir = r.chance(0.5), k = r.pick(inAir ? [2, 3, 4, 5, 9, 0.5, 0.25, 0.1] : [2, 3, 4, 0.5, 0.7, 1.5]), base = inAir ? r.pick([3, 4, 5, 6, 8]) : r.pick([120, 150, 210, 240, 290]), v = inAir ? base * Math.sqrt(k) : base / Math.sqrt(k), unit = inAir ? "MHz" : "nm";
          if (inAir && (v > 14 || v < 1)) return null;
          return calc(r, {
            question: inAir ? `Up to ${base} megahertz, radio waves sent straight up come back from the high air. ${k > 1 ? "Then the Sun rises" : "Then night falls"}, and the number of free electrons in each cubic meter becomes ${k} times what it was. Up to how many megahertz do the waves come back now?` : `A metal lets through waves shorter than ${base} nm. Another metal has ${k} times as many free electrons in each cubic meter. Below which wavelength is that one clear?`,
            value: v, unit, hint: inAir ? "The edge frequency goes with the root of the number of electrons." : "The edge frequency goes with the root of the number, and the wavelength goes the other way.", why: inAir ? `${base} × √${k} = ${num(v)} MHz.` : `The edge frequency changes by √${k} = ${num(Math.sqrt(k), 4)}, so the wavelength is ${base} ÷ ${num(Math.sqrt(k), 4)} = ${num(v)} nm.`,
            wrong: [[inAir ? base * k : base / k, "grows-evenly", "The root is missing. ω_p squared goes with the number of electrons, not ω_p itself.", inAir ? `${base} × ${k} = ${num(base * k)}` : `${base} ÷ ${k} = ${num(base / k)}`], [inAir ? base / Math.sqrt(k) : base * Math.sqrt(k), "wrong-way-round", inAir ? "More electrons slosh faster, so the edge frequency rises with their number." : "More electrons slosh faster. A higher frequency is a shorter wavelength."], [base, "left-one-out", "The number of electrons has changed, and the edge depends on it."]],
            solution: [`ω_p² goes with N, so the edge frequency changes by √${k} = ${num(Math.sqrt(k), 4)}.`, inAir ? `${base} MHz × ${num(Math.sqrt(k), 4)} = ${num(v)} MHz.` : "Frequency times wavelength is always c, so the wavelength changes by the same factor the other way.", inAir ? "Everything slower than that comes back." : `${base} ÷ ${num(Math.sqrt(k), 4)} = ${num(v)} nm.`],
            sense: inAir ? (k > 1 ? "By day the mirror works for higher frequencies. That is why radio amateurs change bands between day and night." : "At night the mirror gets weaker, and stations must use lower frequencies.") : k > 1 ? "More electrons make it a mirror for more of the ultraviolet." : "With fewer electrons it turns clear sooner.",
            proof: () => { const N0 = inAir ? ((base * 1e6 * 2 * Math.PI) ** 2 * e0 * me) / (q * q) : (((2 * Math.PI * c) / (base * 1e-9)) ** 2 * e0 * me) / (q * q), w = solve((x) => metal(N0 * k, 1e9, x)[0], 1e5, 1e18); return inAir ? w / (2 * Math.PI) / 1e6 : ((2 * Math.PI * c) / w) * 1e9; },
          });
        },
      ],
      3: [
        (r) => {
          const [name, rho, A, z, found] = r.pick([["Sodium", 0.971, 22.99, 1, 210], ["Potassium", 0.862, 39.1, 1, 315], ["Rubidium", 1.532, 85.47, 1, 340], ["Lithium", 0.534, 6.94, 1, 0], ["Magnesium", 1.738, 24.31, 2, 117], ["Aluminum", 2.7, 26.98, 3, 82], ["Cesium", 1.93, 132.9, 1, 0]] as const), per = r.pick(["cm³", "liter", "m³"]), mass = per === "cm³" ? rho : rho * 1000, N = ((rho * 6.022e23) / A) * z * 1e6, v = EDGE / Math.sqrt(N / 1e28);
          return calc(r, {
            question: `Work it out from scratch. ${name} weighs ${num(mass)} ${per === "m³" ? "kg per cubic meter" : per === "liter" ? "grams per liter" : "grams per cubic centimeter"}. 6.022 × 10²³ of its atoms weigh ${A} grams, and each gives ${z === 1 ? "one free electron" : `${z} free electrons`}. With N × 10²⁸ electrons in each cubic meter the edge lies at 334 nm divided by √N. Where should ${name.toLowerCase()} turn clear?`,
            value: v, unit: "nm", hint: "How many atoms are in a cubic meter? Then count the electrons, write them as N × 10²⁸, and take the root.", why: `There are ${num(N)} free electrons in each cubic meter, and 334 ÷ √${num(N / 1e28)} = ${num(v)} nm.`,
            wrong: [...(z > 1 ? [[v * Math.sqrt(z), "left-one-out", `You counted one electron for each atom. Here each gives ${z}.`, `334 ÷ √${num(N / 1e28 / z)} = ${num(v * Math.sqrt(z))} nm`] as [number, string, string, string]] : []), [EDGE / (N / 1e28), "grows-evenly", "The root is missing.", `334 ÷ ${num(N / 1e28)} = ${num(EDGE / (N / 1e28))} nm`], [EDGE * Math.sqrt(N / 1e28), "wrong-way-round", "More electrons move the edge to shorter waves, so divide by the root.", `334 × √${num(N / 1e28)} = ${num(EDGE * Math.sqrt(N / 1e28))} nm`], [v / Math.sqrt(10), "size-lost", "One power of ten too many in the number of electrons."]],
            solution: [`A cubic meter holds ${num(rho * 1000)} kg, or ${num(rho * 1e6)} grams.`, `That is ${num(rho * 1e6)} ÷ ${A} × 6.022 × 10²³ = ${num(N / z)} atoms${z > 1 ? `, and ${z} times as many free electrons: ${num(N)}` : ", and as many free electrons"}.`, `So N = ${num(N / 1e28)} in units of 10²⁸, and its root is ${num(Math.sqrt(N / 1e28))}.`, `334 ÷ ${num(Math.sqrt(N / 1e28))} = ${num(v)} nm.`],
            sense: found ? `Measured: about ${found} nm. For a count of electrons and nothing else that is ${Math.abs(found / v - 1) < 0.06 ? "wonderful" : "good"}. The electrons still bound to the atoms make the difference.` : "In the real metal the electrons still bound to the atoms shift the edge somewhat. The free ones alone give this.",
            proof: () => solve((l) => -metal(N, 1e6, (2 * Math.PI * c) / (l * 1e-9))[0], 5, 3000),
          });
        },
        (r) => {
          const [name, edge] = r.pick([["sodium", 210], ["potassium", 290], ["aluminum", 79], ["magnesium", 114], ["a new alloy", 250], ["a new alloy", 160]] as const), l = r.pick([350, 400, 450, 500, 550, 600, 650]), v = 1 / (2 * Math.PI * Math.sqrt(1 / edge ** 2 - 1 / l ** 2));
          return calc(r, {
            question: `In ${name} the edge lies at ${edge} nm. Light with a wavelength of ${l} nm in air falls on it, longer than the edge, so n² = 1 − (${l} ÷ ${edge})². How many nanometers deep is the field down to 37 percent?`,
            value: v, unit: "nm", hint: "n² is below zero, so n is only a fading part: n₂ = √(−n²). The field falls as e^(−2 π n₂ z/λ).", why: `n₂ = √((${l} ÷ ${edge})² − 1) = ${num(l / (2 * Math.PI * v))}, and λ/(2π n₂) = ${num(v)} nm.`,
            wrong: [[v / 2, "field-for-brightness", "That is the depth for the brightness. The field reaches twice as far."], [2 * Math.PI * v, "hertz-or-radians", "The 2π is missing. On one wavelength the wave runs through 2π radians, and fades by that much.", `${l} ÷ ${num(l / (2 * Math.PI * v))} = ${num(2 * Math.PI * v)} nm`], [edge / (2 * Math.PI) / Math.sqrt(1 + (edge / l) ** 2), "wrong-way-round", "The sign got lost. The two squares are taken away from each other, not added."], [l / (2 * Math.PI * ((l / edge) ** 2 - 1)), "stopped-early", "You used −n² for n₂. The root is missing.", `(${l} ÷ ${edge})² − 1 = ${num((l / edge) ** 2 - 1)}`, `${l} ÷ (6.283 × ${num((l / edge) ** 2 - 1)}) = ${num(l / (2 * Math.PI * ((l / edge) ** 2 - 1)))} nm`]],
            solution: [`(${l} ÷ ${edge})² = ${num((l / edge) ** 2)}, so n² = −${num((l / edge) ** 2 - 1)}.`, `The root of a negative number is only a fading part: n₂ = √${num((l / edge) ** 2 - 1)} = ${num(Math.sqrt((l / edge) ** 2 - 1))}.`, `The field falls as e^(−2 π n₂ z/λ). At 37 percent the exponent is 1: z = λ/(2π n₂).`, `z = ${l} ÷ (6.283 × ${num(Math.sqrt((l / edge) ** 2 - 1))}) = ${num(v)} nm.`],
            sense: `That is about ${num(v / 0.25, 1)} layers of atoms. So a film thinner than a soap bubble is already a mirror.`,
            proof: () => { const w = (2 * Math.PI * c) / (l * 1e-9), wp = (2 * Math.PI * c) / (edge * 1e-9), N = (wp * wp * e0 * me) / (q * q); return (c / (w * parts(metal(N, 1, w))[1])) * 1e9; },
          });
        },
        (r) => {
          const [a, b, h] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [12, 5, 13], [15, 8, 17], [20, 21, 29], [21, 20, 29]] as const), s = r.pick([0.5, 1, 1.5, 2]), fp = a * s, f = h * s, n = b / h;
          if (fp < 2 || fp > 13) return null;
          return calc(r, {
            question: `The high air sends back waves up to ${num(fp)} megahertz. A signal of ${num(f)} megahertz goes straight up and gets through. What is the index for it in the densest part?`,
            value: n, unit: "", hint: "n² = 1 − ω_p²/ω². In the ratio it does not matter whether you use hertz or radians.", why: `(${num(fp)} ÷ ${num(f)})² = ${num((fp / f) ** 2)}, and √(1 − ${num((fp / f) ** 2)}) = ${num(n)}.`,
            wrong: [[Math.sqrt(1 + (fp / f) ** 2), "wrong-way-round", "The electrons swing against the push, so the square is taken away, not added.", `√(1 + ${num((fp / f) ** 2)}) = ${num(Math.sqrt(1 + (fp / f) ** 2))}`], [1 - (fp / f) ** 2, "stopped-early", "That is n². The root is still missing.", `1 − ${num((fp / f) ** 2)} = ${num(1 - (fp / f) ** 2)}`], [1 - fp / f, "left-one-out", "The two frequencies go in squared.", `1 − ${num(fp / f)} = ${num(1 - fp / f)}`], [1, "one-is-the-floor", "For free electrons n lies below 1. The crests run faster than c there."]],
            solution: [`The ratio of the frequencies is ${num(fp)} ÷ ${num(f)} = ${num(fp / f)}, and its square is ${num((fp / f) ** 2)}.`, `n² = 1 − ${num((fp / f) ** 2)} = ${num(n * n)}.`, `The root is ${num(n)}.`],
            sense: `Below 1, as for all free electrons. For a satellite signal of 1,500 megahertz it would be almost exactly 1.`,
            proof: () => { const w = 2 * Math.PI * f * 1e6, N = ((2 * Math.PI * fp * 1e6) ** 2 * e0 * me) / (q * q); return parts(metal(N, 1e6, w))[0]; },
          });
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "dense-materials", mistakes, ideas,
  questions: {
    // Glass lets no current through from a battery. Yet light makes a current in it.
    txn272: {
      idea: "shaking-charge", level: 1, options: [null, { mistake: "charges-must-travel" }, { mistake: "light-is-stuff" }],
      solution: ["A current is charge that moves. Nobody asks whether it comes back.", "The electrons in glass are tied to their atoms, but the ties give way a little. A field can shift them.", "A battery shifts them once. After that they stand still, and the current is zero.", "Light pushes them one way and then the other, hundreds of million million times a second. They never come to rest, so there is a current all the time, back and forth."],
      sense: "In sunlight tens of amperes go to and fro through every square millimeter of a window pane, more than in the wire of a lamp. But each electron moves by far less than the width of an atom.",
    },
    // Light shakes faster than the electrons' own rhythm, so P points against E.
    "1ad3lbo": {
      idea: "shaking-charge", level: 2, options: [null, { mistake: "one-is-the-floor" }, { mistake: "one-is-the-floor" }],
      solution: ["The formula is n² = 1 + P/(ε₀ E). The 1 is the light's own field, the rest is the answer of the charges.", "Here P points against E, so P/(ε₀ E) is a negative number, for example −0.19.", "Then n² = 1 − 0.19 = 0.81, and n = 0.9. The index is less than 1.", "The crests run at c/n, which is 1.11 c. They are only the pattern of a steady wave and carry no message, so nothing is wrong."],
      sense: "Try the other sign: if P points along E, n comes out above 1, as in water and glass. So the formula knows both cases.",
    },
    // Water vapor at 0.804 kg per cubic meter, and water 1,244 times as dense.
    ggohux: {
      idea: "neighbors", level: 2,
      typed: [
        { value: 1.2794, why: "You used 1 + N α, the rule for a gas. In water the neighbors push along, and that is the bottom, 1 − N α/3.", mistake: "gas-rule", work: ["1 + 0.637 = 1.637", "√1.637 = 1.28"] },
        { value: 1.809, why: "1.809 is n². The root is still missing.", mistake: "stopped-early", work: ["0.637 ÷ 0.788 = 0.809", "1 + 0.809 = 1.809"] },
        { value: 1.637, why: "This is 1 + N α. The help of the neighbors and the root are both missing.", mistake: "gas-rule", work: ["1 + 0.637 = 1.637"] },
        { value: 0.809, why: "0.809 is what the molecules add to n². The 1 of the light itself and the root are still to come.", mistake: "stopped-early", work: ["1 − 0.637 ÷ 3 = 0.788", "0.637 ÷ 0.788 = 0.809"] },
      ],
      solution: ["The molecules of steam and water are the same, so each one answers light in the same way. There are only 1,244 times as many in each cubic meter: 0.000512 × 1,244 = 0.637. That is N α of water.", "In water the molecules touch. The neighbors shake along and add a third of the whole answer to the push, and that puts 1 − 0.637 ÷ 3 = 0.788 below the line.", "0.637 ÷ 0.788 = 0.809.", "n² = 1 + 0.809 = 1.809, and n = √1.809 = 1.345."],
      sense: "Measured: 1.333. Without the neighbors it would have been 1.28, clearly too low. So we get water right to one percent, and we only looked at steam.",
    },
    // When water freezes it takes up about 9 percent more room.
    "1gckjjn": {
      idea: "neighbors", level: 1, options: [{ mistake: "standing-cause" }, null, { mistake: "size-lost" }],
      solution: ["Light notices the electrons, and those sit in the molecules. The molecules stay as they are, so α stays.", "The same molecules now take up 1.09 times the room. So there are 1.09 times fewer in each cubic meter, and N α falls from 0.62 to about 0.57.", "A smaller N α means a smaller index. In numbers: 0.57 ÷ (1 − 0.19) = 0.70, and √1.70 is about 1.30.", "So it falls a little, from 1.33 to about 1.3."],
      sense: "Measured: 1.31. It fits what you see in a glass of water with ice: the cubes are hard to make out, because the two indexes are nearly equal.",
    },
    // Fruit juice with 1.10 grams per cubic centimeter.
    "7uxsk5": {
      idea: "mixtures", level: 1,
      typed: [
        { value: 1.879, why: "1.879 is n². Take the root.", mistake: "stopped-early", work: ["1.4532 ÷ 0.7734 = 1.879"] },
        { value: 1.2961, why: "Three times 0.2266 is N α, but 1 + N α is n² only in a gas. In juice the neighbors help.", mistake: "gas-rule", work: ["1 + 3 × 0.2266 = 1.6798", "√1.6798 = 1.296"] },
        { value: 1.0885, why: "You added 0.2266 below the line. It has to be taken away there.", mistake: "wrong-way-round", work: ["1.4532 ÷ 1.2266 = 1.1847", "√1.1847 = 1.088"] },
        { value: 1.4532, why: "That is only what stands above the line, 1 + 2 L. Divide it by 1 − L and take the root.", mistake: "stopped-early", work: ["1 + 2 × 0.2266 = 1.4532"] },
      ],
      solution: ["Every gram gives 0.206, and 1.10 grams sit in a cubic centimeter: 1.10 × 0.206 = 0.2266. That is L = (n² − 1)/(n² + 2).", "Turn it back into n. Multiply by the bottom: n² − 1 = L n² + 2 L. Bring n² to one side: n² (1 − L) = 1 + 2 L.", "So n² = (1 + 2 L)/(1 − L) = 1.4532 ÷ 0.7734 = 1.879.", "n = √1.879 = 1.371."],
      sense: "A little more than water, 1.333, as it should be, for the juice is denser. Pure sugar would be about 1.56.",
    },
    // A clear plastic with n₂ of one millionth, 600 nm.
    "38hd71": {
      idea: "fading", level: 1,
      typed: [
        { value: 9.549, why: "That is the depth for the field. Brightness is the field squared, so it is down to 37 percent already at half that depth.", mistake: "field-for-brightness", work: ["6 × 10⁻⁵ ÷ (2 π × 10⁻⁶) = 9.55 cm"] },
        { value: 60, why: "You left out the 4 π.", mistake: "left-one-out", work: ["6 × 10⁻⁵ ÷ 10⁻⁶ = 60 cm"] },
        { value: 0.0477, why: "That is the answer in meters. The box asks for centimeters.", mistake: "size-lost", work: ["6 × 10⁻⁷ ÷ (12.57 × 10⁻⁶) = 0.0477 m"] },
        { value: 47.7, why: "A power of ten got lost, or this is in millimeters. 600 nm is 6 × 10⁻⁵ cm.", mistake: "size-lost" },
      ],
      solution: ["Brightness falls as e^(−4 π n₂ z/λ). It is down to 1/e, 37 percent, when the exponent is 1.", "So 4 π n₂ z/λ = 1, and z = λ/(4 π n₂).", "In centimeters: λ = 600 nm = 6 × 10⁻⁵ cm, and 4 π n₂ = 12.57 × 10⁻⁶.", "z = 6 × 10⁻⁵ ÷ (12.57 × 10⁻⁶) = 4.77 cm."],
      sense: "That is 80,000 wavelengths. Each one takes only a hundred-thousandth, and still it adds up within the width of a hand.",
    },
    // A thin gas takes out narrow dark lines, the liquid broad bands somewhere else.
    "18wtr8g": {
      idea: "softer-spring", level: 1, options: [{ mistake: "standing-cause" }, { mistake: "standing-cause" }, null],
      solution: ["In the thin gas each atom is alone. It has one spring, one rhythm, and takes out one narrow line.", "In the liquid the neighbors shake along and push each electron farther the way it already goes. That acts like a softer spring, so the rhythm gets slower. The line moves.", "No two atoms have quite the same neighbors, and they change all the time. Each one is shifted a little differently, and the many lines melt into a broad band."],
      sense: "Boil the liquid, and the narrow lines come back at their old places. So the atoms themselves have not changed, only their company.",
    },
    // A hot stove plate sends infrared light onto a copper pan.
    us8uh8: {
      idea: "slow-or-fast", level: 1, options: [{ mistake: "wrong-yardstick" }, { mistake: "size-lost" }, null],
      solution: ["Slow or fast is decided by the electrons in the copper, not by our eyes.", "First the hits: 4 × 10¹³ each second. The wave has 4 × 10¹⁴, ten times as much. So it swings more than once between two hits, and it is a fast wave.", "Then ω_p, which is 1.6 × 10¹⁶ for copper. The wave is 40 times slower than that, so the electrons can cancel it.", "Fast, but below ω_p: it cannot travel inside, and nearly all of it goes back."],
      sense: "It fits what a cook sees: a shiny copper pan stays cooler in the glow of a stove than a black one, because it sends the infrared back.",
    },
    // The skin depth of copper at 500,000 hertz.
    "1a0pdor": {
      idea: "skin-depth", level: 1,
      typed: [
        { value: 0.935, why: "You divided by 10,000. The depth goes with the root of the frequency, so divide by 100.", mistake: "grows-evenly", work: ["9.35 mm ÷ 10,000 = 0.000935 mm", "= 0.935 µm"] },
        { value: 0.0935, why: "That is right in millimeters. The question asks for thousandths of a millimeter.", mistake: "size-lost", work: ["9.35 ÷ 100 = 0.0935 mm"] },
        { value: 935000, why: "You multiplied by 100. A faster wave is canceled sooner, so it gets less deep.", mistake: "wrong-way-round", work: ["9.35 mm × 100 = 935 mm = 935,000 µm"] },
        { value: 9.35, why: "That number belongs to 50 hertz, and to millimeters. The new frequency was left out: the wave is 10,000 times faster now.", mistake: "left-one-out" },
      ],
      solution: ["The skin depth is δ = √(2 ε₀ c²/(σ ω)). The copper is the same, so only ω changes.", "500,000 ÷ 50 = 10,000 times the frequency.", "The depth goes as one over the root: √10,000 = 100, so it is 100 times thinner.", "9.35 mm ÷ 100 = 0.0935 mm, and a millimeter has 1,000 µm: 93.5 µm."],
      sense: "A little more than the thickness of a hair. So for radio waves an ordinary sheet of metal is many skins thick.",
    },
    // Why does a phone lose its signal in a closed metal box?
    "1a6b11x": {
      idea: "skin-depth", level: 1, options: [{ mistake: "stopped-means-swallowed" }, null, { mistake: "standing-cause" }],
      solution: ["A phone talks with radio waves of about a thousand million hertz. They need no air and no wire, only a way through.", "For so fast a wave the skin depth of a metal is one or two thousandths of a millimeter.", "The wall of the box is hundreds of skins thick. After each skin only 37 percent of the field is left, so nothing arrives.", "The wave is not eaten. The electrons in the skin send out waves of their own, and these go back as the reflection."],
      sense: "Try it: call a phone that is wrapped tightly in kitchen foil. An elevator with metal walls does the same.",
    },
    // You look into a silver mirror. Where does the light come from?
    "1strlb0": {
      idea: "plasma-edge", level: 1, options: [{ mistake: "light-is-stuff" }, null, { mistake: "light-is-stuff" }],
      solution: ["The light shakes the free electrons at the front of the silver.", "Visible light is slower than their plasma frequency, so the electrons keep up and move against the field. Shaking charges send out light.", "Going forward, their light and the first light cancel. So nothing gets deeper than a few tens of nanometers.", "Going back, nothing cancels it. That is the light that reaches your eye."],
      sense: "It explains why a coat of silver a ten-thousandth of a millimeter thick is enough for a good mirror, and why glass, which has no free electrons, sends back only 4 percent.",
    },
    // The edge at 9 √N hertz for the high air at noon.
    "1glvioj": {
      idea: "plasma-edge", level: 1,
      typed: [
        { value: 9000000, why: "That is in hertz. The box asks for millions of hertz.", mistake: "size-lost", work: ["9 × 10⁶ hertz"] },
        { value: 1, why: "You took the root and left out the 9 in front of it.", mistake: "left-one-out", work: ["√10¹² = 10⁶, which is a million"] },
        { value: 56.5, why: "You multiplied by 2π. That would give ω in radians. The rule with the 9 already gives hertz.", mistake: "hertz-or-radians", work: ["9 × 6.283 = 56.5"] },
        { value: 90, why: "A power of ten got lost. The root of 10¹² is 10⁶, for half of 12 is 6.", mistake: "size-lost" },
      ],
      solution: ["The edge lies at 9 √N hertz, and N is 10¹².", "The root halves the exponent: √10¹² = 10⁶.", "9 × 10⁶ hertz is 9 million hertz, or 9 MHz.", "Waves below that are too slow for the electrons up there. They cancel them and send them back."],
      sense: "Short-wave stations send at 3 to 30 MHz, right around this edge. FM radio at 100 MHz and satellites at thousands of MHz get through.",
    },
    // Why can short-wave radio be heard around the world?
    "1lrst8i": {
      idea: "plasma-edge", level: 1, options: [null, { mistake: "standing-cause" }, { mistake: "light-is-stuff" }],
      solution: ["High up, sunlight frees electrons. Such a cloud has an edge at a few megahertz.", "Short-wave radio is near or below it. The electrons keep up with the wave and send it back down, the ground sends it up again, and so it gets around the Earth.", "Satellite signals shake hundreds of times faster. The electrons have hardly started when the push turns around, so the wave goes through.", "It is the same law that makes a metal shine in visible light and turn clear in hard ultraviolet."],
      sense: "At night there are fewer electrons, the edge sinks, and far stations fade or change. Radio listeners know this well.",
    },
  },
};
