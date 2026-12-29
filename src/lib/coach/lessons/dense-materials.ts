import type { Random } from "../random";
import { area, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, CHARGE as q, ELECTRON as me, EPSILON as e0, LIGHT as c, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "charges-must-travel", habit: "limits", name: "A current needs charges that travel",
    thinking: "In a wire, a current is charge on its way from one end to the other, and glass and plastic won't let that happen. So it seems that nothing in them can move at all, or that something has to be torn loose first.",
    why: [
      "Hang a row of lamps on short cords and let the wind blow. No lamp goes anywhere, but every one of them swings. If you watch a single spot, you'll see lamps pass it to the right, then to the left, then to the right again.",
      "A current is counted the same way: how much charge passes a spot each second. It doesn't matter whether the charge comes back. Even in a copper wire plugged into an outlet, the electrons only jiggle back and forth, and the lamp still lights up.",
    ],
    fix: "Ask whether charge is moving right now, not whether it ever gets anywhere. Charge that swings on a leash is a current that goes back and forth.",
    always: "Moving charge is a current, even if it only swings back and forth.",
  },
  {
    id: "amount-for-change", habit: "change", name: "Mixed up how much with how fast",
    thinking: "P tells you how far the charges are shifted, and that sounds like a measure of how much is going on. So it's natural to think that a large P means a large current, or that swings of the same size always mean the same current.",
    why: [
      "Watch a child on a swing. At the highest point the child is as far out as possible, and for a moment isn't moving at all. The speed is greatest in the middle, right where the distance is zero.",
      "The charges do the same thing. The current is how fast P changes, and when P is at its largest it's just turning around, so for that moment nothing flows. A P that stays large for hours gives no current at all.",
    ],
    fix: "Ask two separate questions: how far are the charges shifted, and how fast is that changing? Only the second one is the current.",
    always: "The current is how fast P changes, not how large P is.",
  },
  {
    id: "one-is-the-floor", habit: "limits", name: "The index can't go below 1",
    thinking: "Every table you've seen lists an index above 1, and nothing is faster than light. If n were less than 1, the crests would outrun c. So it looks as if that can't happen, or as if 1 has to be the lowest possible value.",
    why: [
      "Sweep a flashlight across a faraway wall. The bright spot can race along as fast as you like, because nothing is actually traveling along the wall. The crests of a steady wave are like that spot: they don't carry any message.",
      "And we can measure it. For X-rays the index of glass is just below 1, and for radio waves in the upper air it can be 0.8 or 0.5. Even there, a sudden signal never beats c.",
    ],
    fix: "Look at the sign of the response. Charges that swing with the push raise n above 1, and charges that swing against it lower n below 1.",
    always: "Ask which way the charges swing before you say where n is.",
  },
  {
    id: "gas-rule", habit: "limits", name: "Used the gas formula in dense matter",
    thinking: "In a gas each molecule feels only the light, as if it were alone, and n² = 1 + N α works beautifully. A liquid has the same molecules, so it seems natural that each one responds just as it did before and you only have to count more of them.",
    why: [
      "Take liquid oxygen. The gas formula gives 1.197, but the measured index is 1.22. That gap is no accident: liquids come out too low this way, and the tighter the molecules are packed, the bigger the gap.",
      "In a gas the neighbors are about ten molecules away, but in a liquid they touch. Each shaking neighbor adds its own push, and together they add P/(3 ε₀) to the field. So every molecule shakes harder than it would alone, as if its spring had become softer.",
    ],
    fix: "First ask how close together the molecules are. If N α is more than about a hundredth, divide it by 1 − N α/3, and expect the resonance at a lower frequency.",
    always: "Liquid or solid? Then the neighbors push too, so divide by 1 − N α/3.",
  },
  {
    id: "left-one-out", habit: "part", name: "Left one part out",
    thinking: "Something in the question never got used: the density, the frequency, the fraction, the second kind of molecule, or a factor like the 3. Everything else was right, so the result looked finished.",
    why: [
      "Think of buying a bag of fruit. To know what it costs you need the price per kilogram, but also how many kilograms there are, and you need both for each kind of fruit. A price alone doesn't tell you what the bag costs.",
      "It's the same here. What one gram contributes is like a price. The density and the fractions tell you how much of each thing the light actually meets.",
    ],
    fix: "Point at each number in the question and say what it did in your calculation. If one of them did nothing, find out why.",
    always: "Check off every number in the question before you answer.",
  },
  {
    id: "standing-cause", habit: "cause", name: "Picked the cause that stands out",
    thinking: "Something catches your eye: the thing is hard, cold, smooth, liquid, strong or tightly closed, or one number stands out. It makes sense to try that first, because it's what makes this thing different from the others.",
    why: [
      "You can test an idea like that by keeping the property and changing the rest. Glass is as hard and smooth as a mirror, but it reflects 4 percent of the light, not 95. Salt water bends light more than fresh water at the same temperature. So it isn't smoothness or cold that decides.",
      "All light can do is push on charges. What counts is how many there are in each cubic meter, how easily they move, and how fast they're being shaken. A property matters only if it changes one of those three.",
    ],
    fix: "Ask how the property you noticed could affect the electrons. If it doesn't change their number, their springs or how fast they're shaken, look for something else.",
    always: "Ask what the electrons notice, because that's all the light can respond to.",
  },
  {
    id: "light-is-stuff", habit: "picture", name: "Pictured light as a kind of stuff",
    thinking: "You pictured light as a thing that flies: it bounces off like a ball, pushes its way in and turns around, brings something along, or has weight. That's natural, because nearly everything we handle does behave like that.",
    why: [
      "Put a mirror next to a sheet of clean glass. A ball bounces off both of them equally well. Light doesn't: it comes back from the mirror and goes through the glass. So bouncing can't be the reason.",
      "Light is a field. It carries no charge, and it has no hard surface that could hit something. What it does is push on charges. They shake and send out waves of their own, and what you see is the sum of all those waves.",
    ],
    fix: "Tell the story with the charges in it: the field pushes them, they shake, and their waves add to the original one.",
    always: "Light doesn't bounce like a ball. It shakes charges, and they send out light.",
  },
  {
    id: "stopped-means-swallowed", habit: "cause", name: "What gets stopped must be absorbed",
    thinking: "If something doesn't come out the other side of a wall, it seems it must have stayed in the wall. A sponge soaks up water and a curtain soaks up light, so a metal that lets no wave through ought to soak it up too.",
    why: [
      "If that were true, a silver mirror in the Sun would get as hot as a black plate. It stays much cooler, because nearly all the light goes back. And a metal box surrounded by radio waves doesn't noticeably warm up.",
      "The free electrons send out waves too. Going forward, those waves cancel the incoming one, and going backward they're the reflection. So stopping a wave isn't the same as absorbing it. Only the hits turn the shaking into heat.",
    ],
    fix: "Ask where the energy goes: through, back, or into heat. The three together have to make 100 percent.",
    always: "Stopped can mean sent back, so follow the energy.",
  },
  {
    id: "wrong-yardstick", habit: "reading", name: "Compared with the wrong rate",
    thinking: "You asked whether the wave is fast, and that's the right question. But you compared it with something that doesn't decide it here, like visible light, or with only one of the metal's two rates.",
    why: [
      "Is 30 km/h fast? For someone walking it is, and for a train it isn't. Without a second number, the word doesn't mean anything.",
      "An electron in copper gets hit 4 × 10¹³ times a second. Infrared oscillates more slowly than visible light, but ten times faster than those hits, so for this electron it's fast. Whether a fast wave gets through depends on yet another rate, ω_p. What seems fast to us never comes into it.",
    ],
    fix: "Compare twice, in this order: first with the rate of hits, 1/τ, and then with ω_p.",
    always: "Fast compared with what? First the hits, then ω_p.",
  },
  {
    id: "field-for-brightness", habit: "names", name: "Mixed up field and brightness",
    thinking: "The wave fades, so it seems there should be one number for that. But a wave has a field and it also has a brightness, and the formulas for the two look almost the same. It's easy to use one where the other is meant.",
    why: [
      "Brightness goes as the square of the field. Where the field is down to a half, the brightness is down to a quarter, so the brightness always fades first.",
      "In the exponent, that's a factor of 2. The field falls as e^(−2 π n₂ z/λ) and the brightness as e^(−4 π n₂ z/λ). So the brightness is down to 37 percent at only half the depth where the field is.",
    ],
    fix: "Underline which one the question means. An eye, a camera or \"how much light\" is about brightness. A skin depth is about the field.",
    always: "Field or brightness? Brightness is the field squared, so its exponent is twice as big.",
  },
  {
    id: "equal-bites", habit: "scaling", name: "Took away equal amounts",
    thinking: "The first layer took away a certain amount, so it seems the next one should take the same amount again. That's how a candle burns down or a loan gets paid off. Then the light would be all gone after a few layers.",
    why: [
      "Hold two pairs of sunglasses one behind the other. If each lets half the light through, the two together let a quarter through, not nothing. The second pair can't absorb light that the first one has already taken.",
      "Each layer takes the same fraction of what reaches it. 100, 37, 14, 5: each bite is smaller than the last, and the light never quite runs out.",
    ],
    fix: "Multiply once for each layer. Never subtract the same amount again.",
    always: "Every layer takes the same fraction, not the same amount.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Scaled everything in proportion",
    thinking: "A hundred times the frequency, so a hundredth of the depth. Twice as many molecules, so twice the index. So many things work like that that you hardly stop to check.",
    why: [
      "Look at copper. At 50 hertz a wave gets 9.35 mm deep, and at 5,000 hertz it gets 0.935 mm deep. That's a tenth, not a hundredth, because the formula has a square root in it, and √100 is 10.",
      "It's the same with ω_p, which goes as the square root of the number of electrons. And the index can't double just because the density does, since empty space already has an index of 1, and that 1 doesn't grow.",
    ],
    fix: "Write down the formula first and look for a square root, a square, or a 1 that stays put. Then scale.",
    always: "Look for the square root and for the 1 before you scale anything.",
  },
  {
    id: "wrong-way-round", habit: "direction", name: "Put it together the wrong way around",
    thinking: "You had the right pieces, but one of them went in backward: added instead of subtracted, or on top when it belongs in the denominator. On paper both versions look equally good, so nothing warns you.",
    why: [
      "An extreme case will tell them apart. Make the frequency of a wave in copper enormous. A faster wave gets canceled sooner, so it can't get as deep. If your formula says it goes deeper, something is upside down.",
      "You can check a sign the same way. The neighbors help each electron along, so they have to make the response larger and the resonance lower. If including them makes the response smaller, the sign is wrong.",
    ],
    fix: "Say in words whether the answer should get larger or smaller, and check your result against that.",
    always: "Predict larger or smaller first, then calculate, then compare.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is correct, and you need it. But it's a number from partway through, like n² when the question asks for n, or the exponent when it asks how much light is left.",
    why: [
      "The size often gives it away. An index of 2.25 for ordinary glass would make it bend light almost like diamond. The square root, 1.5, is the index.",
      "It's the same with an exponent. A 3 doesn't mean that 3 percent is left, or a third. It means the light has dropped to 37 percent three times in a row, which leaves 5 percent.",
    ],
    fix: "Before you answer, say out loud what your number is. Then read the last sentence of the question again.",
    always: "Name your number. Is it n, or still n²?",
  },
  {
    id: "size-lost", habit: "units", name: "Lost track of the size",
    thinking: "Your method was right, but a size got lost along the way: a power of ten, a unit like µm, or the difference between a little and a thousand times. These numbers are so far from daily life that nothing feels wrong when one is off.",
    why: [
      "On paper 10¹⁴ and 10¹⁶ look almost the same, but one is a hundred times the other, like a minute and a half next to a second. And \"less dense\" can mean 8 percent, as for ice, or a thousand times, as for steam.",
      "A micrometer is a thousandth of a millimeter, and a nanometer is a thousandth of that. Mix them up, and the skin of a wave in copper comes out as thick as a wall or thinner than an atom.",
    ],
    fix: "Write every length in meters and write out every power of ten. Then compare with something you know: a hair is about 70 µm thick, and an atom is about 0.1 nm.",
    always: "Count the zeros, and compare your result with a hair or an atom.",
  },
  {
    id: "hertz-or-radians", habit: "names", name: "Mixed up hertz and radians",
    thinking: "Both numbers are called frequency, and both are \"per second\". A radio station says 100 megahertz and the formula wants ω, and nothing tells you that they aren't the same.",
    why: [
      "A wheel that turns once a second makes 1 turn, and it also goes through 6.28 radians. Hertz count the turns and ω counts the radians, so ω is always 2π times as large.",
      "The formulas in this lesson, with ω τ, ω_p and δ, are written with ω. If you put in hertz, you'll be off by a factor of 6, or by 2.5 under a square root.",
    ],
    fix: "Look at the unit. If it says hertz, multiply by 2π before you put it into a formula with ω.",
    always: "Hertz count turns. To get ω, multiply by 2π.",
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
const clearThing = (r: Random, n: number): string => r.pick(n < 1.25 ? ["a cold liquefied gas", "a very light, clear glass foam"] : n < 1.45 ? ["a clear liquid", "a soft, clear gel"] : n < 1.75 ? ["a kind of glass", "a clear plastic", "a clear oil"] : ["a clear crystal", "a cut gem"]);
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
  ["glycol", 0.233, [[20, 1.024], [30, 1.038], [40, 1.051], [50, 1.064], [60, 1.077]], "an antifreeze for cars"], ["salt", 0.158, [[10, 1.071], [15, 1.109], [20, 1.148], [25, 1.189]], "a brine for pickles"],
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
const WAVES = [["a radio wave of one million hertz", 6.3e6], ["the wave in a microwave oven", 1.5e10], ["radar", 6.3e10], ["the wave of a body scanner", 1.9e11], ["the infrared light of a remote control", 2e15], ["infrared light from a glowing coal", 9.4e14], ["red light", 2.9e15], ["blue light", 4.1e15], ["very hard ultraviolet light", 1.9e17], ["a hospital X-ray", 8e19], ["a soft X-ray", 9.4e17]] as const;
const SLOW = "A slow one", MID = "A fast one, but below ω_p", HIGH = "A fast one, above ω_p", KINDS = [SLOW, MID, HIGH];
const WHAT: Record<string, string> = { [SLOW]: "It gets only skin deep and drives a current there", [MID]: "It can't travel inside, and nearly all of it goes back", [HIGH]: "It goes through, as if the metal were glass" };
/** Which kind it is, read off from n² of the metal with nothing left out. */
const kindOf = (N: number, tau: number, w: number): string => { const [a, b] = metal(N, tau, w); return b > Math.abs(a - 1) ? SLOW : a < 0 ? MID : HIGH; };
const whyKind = (k: number, up: number): Record<string, string> => ({
  [SLOW]: `An electron gets hit ${num(1 / k, 2)} times for each radian of the wave's swing. So it just drifts along with the field, as it would with a battery, and the wave dies out in a thin skin.`,
  [MID]: `It's ${num(k, 2)} times faster than the hits, so they hardly matter. But it's ${num(1 / up, 2)} times below ω_p, so the electrons can cancel it and send it back.`,
  [HIGH]: `It's ${num(up, 2)} times faster than ω_p, so the electrons can't keep up and cancel it. It goes through.`,
});

/** The longest wave, in nm, that gets through a metal with 10²⁸ free electrons in each cubic meter. */
const EDGE = ((2 * Math.PI * c) / Math.sqrt((1e28 * q * q) / (e0 * me))) * 1e9;

const ideas: Idea[] = [
  {
    id: "shaking-charge", name: "Shaking charge adds to the field", concept: true,
    spot: "The question asks what the charges in something clear do while light passes, or it gives you P and E and asks for the index.",
    teach: [
      "Think of a full stadium where everybody has a seat and nobody may leave. The whole crowd sways to the right, then to the left. If you stretched a string across the stands, shoulders would keep passing it, first one way and then the other. That's a current of people, though nobody goes anywhere. The electrons in glass are like that crowd, and light makes them sway.",
      "P tells you how far the crowd has swayed, added up over all the charge in a cubic meter. The current is how fast P is changing. A battery pushes the crowd to one side and it stays there, so there's a P but no current. Light pushes back and forth some 500 trillion times a second, so the current never stops.",
      "In Maxwell's equations, this current sits right next to the change of E. So what counts for the wave is no longer E alone, but E + P/ε₀. Divide that by E and you have the square of the index: n² = 1 + P/(ε₀ E).",
      "So P/(ε₀ E) tells you how strongly the material responds. In air it's 0.0006, in water 0.77, in window glass 1.25. If the charges swing against the push, it's negative, and n is below 1. Either way, add 1 to the response and take the square root.",
    ],
    see: {
      demo: { plot: "dispersion" },
      guess: "The curve \"index above 1\" shows how the electrons respond. Below 1 on the bottom scale the light oscillates more slowly than their natural frequency, and above 1 it's faster. Set the drag to 0.2. On which side do you expect the electrons to follow the push, and where will the curve be on the other side?",
      saw: "To the left of 1 the curve is above zero: the electrons follow, and n is more than 1. To the right it's below zero: they swing against the push, and n is less than 1. Far to the right it creeps back toward zero, because the electrons hardly have time to move at all.",
    },
    plan: [
      "Ask which charges can move, and whether something keeps shaking them.",
      "The current is how fast P changes. If P stands still, there's no current.",
      "Find the sign: if the charges move with the push, P/(ε₀ E) is positive, and if they move against it, it's negative.",
      "Add 1 to P/(ε₀ E) to get n², and take the square root at the very end.",
    ],
    say: {
      ask: "A friend says, \"Glass is an insulator, so light can't do anything to its charges.\" What do you say?",
      points: ["The electrons can't leave, but they can shift", "Light keeps shifting them back and forth", "Moving charge is a current, even if it goes nowhere", "That current changes the wave, and that's where the index comes from"],
      model: "The electrons in glass can't leave their atoms, but they can be shifted a tiny bit. Light pushes them one way and then the other, over and over, so there's always charge moving, and moving charge is a current. That current makes a field of its own, which adds to the wave. If light did nothing to the charges, glass would have an index of 1, and you couldn't see it at all.",
    },
    step: "The wave inside",
    before: { lesson: "refractive-index", what: "how the shaking electrons in glass send out waves that add up to a slower one" },
    make: oneOf({
      1: [
        (r) => {
          const filling = r.pick(["a sheet of plastic", "a slab of glass", "a layer of oil", "a thin disk of ceramic"]), it = `the ${filling.split(" ").at(-1)}`;
          return told(
            `Two metal plates with ${filling} between them are connected to an outlet, so the voltage swings back and forth 60 times a second. What happens in ${it}?`,
            ["Its charges shift back and forth, and that is a current", "Each electron stays with its molecule, but it moves, first one way and then the other. Moving charge is a current."],
            [["Nothing at all, because it is an insulator", "An insulator only keeps its charges from leaving. A field can still shift them a little.", "charges-must-travel"], ["Electrons run through it from one plate to the other", "Then it would be a conductor. Its electrons stay with their molecules and only sway.", "charges-must-travel"], ["The field carries charge across the gap", "A field has no charge to carry. It pushes on the charge that's already there.", "light-is-stuff"]],
            [`The charges in ${it} are held by their molecules, but they can shift a little.`, "When the voltage swings one way, they all shift that way, and when it swings back, so do they.", "So charge is always moving, and that's a current. It goes back and forth and never through."],
            "This kind of current is at work in every touch screen.",
            "Put a sensitive meter in the wire. It shows a current that swings with the voltage, and with the filling it's larger than with empty space between the plates.",
          );
        },
        (r) => {
          const thing = r.pick(["A slab of glass", "A piece of amber", "A plastic ruler", "A block of clear ice"]), time = r.pick(["an hour", "a day", "a week"]);
          return told(
            `${thing} has been sitting between two charged metal plates for ${time}. Its charges are pulled apart a little, so P is large, but nothing is changing anymore. How large is the current in it?`,
            ["There isn't any", "The current is how fast P changes. P is large, but it isn't changing."],
            [["It's large, because P is large", "How far the charges are shifted is one thing and how fast they move is another. These aren't moving.", "amount-for-change"], ["There never was any, since charges in an insulator can't move", "They did move for a short moment, when the plates were being charged. That was a current.", "charges-must-travel"]],
            ["When the plates were charged, the charges inside shifted, and for that short moment there was a current.", "Since then they've stayed where they are. P is still there, but it isn't changing.", "The current is the rate of change of P, and that's zero."],
            "It's like a stretched rubber band that you hold still. It's stretched, but nothing in it is moving.",
            "If a current were still flowing, charge would keep piling up on the two faces and P would still be growing, and it isn't.",
          );
        },
        (r) => {
          const [story, follows] = r.pick([
            ["Yellow light goes through water. The electrons there have their natural frequency in the ultraviolet, so they easily follow the push", true], ["Red light goes through a diamond, and its electrons swing along with the push", true], ["Infrared light travels through a glass fiber, and the electrons follow every push", true],
            ["X-rays go through a thin glass plate. They oscillate much faster than the electrons' natural frequency, so the electrons swing against the push", false], ["X-rays pass through a sheet of aluminum, and they oscillate so fast that the electrons end up moving against the push", false], ["A radio wave of 20 megahertz crosses the upper air. The free electrons there have no spring, and they swing against the push", false],
          ] as const);
          const above = "Above 1, so the crests go slower than c", below = "Below 1, so the crests go faster than c";
          return told(
            `${story}. What can you say about the index?`,
            follows ? [above, "The charges move with the push, so P/(ε₀ E) is positive and adds to the 1."] : [below, "The charges move against the push, so P/(ε₀ E) is negative and pulls n² below 1."],
            follows
              ? [[below, "For that the charges would have to swing against the push, and these follow it.", "wrong-way-round"], ["Exactly 1, because no electron comes loose", "They don't have to come loose. Swaying in place is enough to change the wave.", "charges-must-travel"]]
              : [[above, "That's true when the charges follow the push. Here they swing against it, and that lowers n².", "one-is-the-floor"], ["Exactly 1, because nothing can be faster than light", "No signal can. But the crests of a steady wave don't carry one, so they may outrun c.", "one-is-the-floor"]],
            [`The charges swing ${follows ? "with" : "against"} the push of the field, so P points ${follows ? "along" : "against"} E.`, `That makes P/(ε₀ E) ${follows ? "positive" : "negative"}.`, `n² is 1 plus this number, so n is ${follows ? "above" : "below"} 1, and the crests, which move at c/n, go ${follows ? "slower" : "faster"} than c.`],
            follows ? "For light, n is 1.33 in water, about 1.5 in glass and 2.4 in diamond." : "For X-rays the index is only a few millionths below 1. For radio waves in the upper air it can be much lower.",
            follows ? "You can also add up the waves. Electrons that follow the push send out a wave that's a quarter of a cycle late, so the sum lags behind." : "You can also add up the waves. Electrons that swing against the push send out a wave that's a quarter of a cycle early, so the sum runs ahead.",
          );
        },
        (r) => {
          const [s, n] = r.pick(SCORES), thing = clearThing(r, n);
          return calc(r, {
            question: `In ${thing} the charges respond to light so that P/(ε₀ E) is ${s}. What is its index?`,
            value: n, unit: "", hint: "Add 1 for the field itself. That gives you n², so take the square root.", why: `n² = 1 + ${s} = ${num(1 + s)}, and the square root of that is ${n}.`,
            wrong: [[1 + s, "stopped-early", `${num(1 + s)} is n². You still have to take the square root.`, `1 + ${s} = ${num(1 + s)}`], [Math.sqrt(s), "left-one-out", "You left out the 1. It stands for the field of the light itself, which would be there even in empty space.", `√${s} = ${num(Math.sqrt(s))}`], [1 + s / 2, "gas-rule", "Adding half the response to 1 is a shortcut for gases, where the response is tiny. Here it isn't.", `1 + ${s} ÷ 2 = ${num(1 + s / 2)}`]],
            solution: [`What counts for the wave is E + P/ε₀. For each 1 of E, the charges add ${s}.`, `So n² = 1 + ${s} = ${num(1 + s)}.`, `The square root of that is ${n}.`],
            sense: n > 2 ? "That's as high as in diamond, one of the highest you'll find in anything clear." : `Clear liquids and solids are between about 1.1 and 2.4, so ${n} fits.`,
            proof: () => solve((x) => x * x - (1 + s), 1, 4),
          });
        },
      ],
      2: [
        (r) => {
          const where = r.pick(["a window pane", "a glass of water", "a diamond", "a contact lens"]);
          return told(
            `Light makes P in ${where} swing like a pendulum: far to one side, through zero, far to the other side. When is the current largest?`,
            ["When P passes through zero", "That's where P changes fastest, and the current is how fast P changes."],
            [["When P is largest", "That's where P turns around. For a moment it isn't changing, so the current is zero.", "amount-for-change"], ["It's always the same", "The charges speed up and slow down in every swing, so the current grows and shrinks with them.", "amount-for-change"], ["There's never any current, since nothing gets through", "Charge that moves is a current, even if it comes back a moment later.", "charges-must-travel"]],
            ["The current isn't P itself, but how fast P changes.", "At either end of its swing P stops for a moment and turns around, so there the current is zero.", "In the middle, where P is zero, the charges move fastest, so there the current is largest."],
            "A child on a swing is fastest at the lowest point and stands still for a moment at the highest.",
            "Draw P as a wavy curve. It's steepest where it crosses the middle line and flat at its tops, and the current is how steep it is.",
          );
        },
        (r) => {
          const block = r.pick(["a thick block of glass", "a deep tank of clear water", "a long glass fiber", "a large salt crystal"]);
          return told(
            `Light travels through ${block}. Its field pushes the charges sideways, at right angles to the beam. Does charge pile up anywhere inside?`,
            ["No, each thin layer shifts sideways as a whole", "If you move along the direction of the push, nothing changes. So whatever leaves a spot on one side is replaced from the other."],
            [["Yes, it gathers at the crests and moves along with them", "The charges stay with their atoms and only sway across the beam. The wave moves on, but they don't.", "charges-must-travel"], ["Yes, the light pushes it toward the far end", "The field of a light wave pushes sideways, not forward, so it doesn't sweep the charges along like a broom.", "light-is-stuff"]],
            ["Picture one small box inside. The field shifts some charge out through its right side.", "But the field is just as strong next door, so the same amount comes in through the left side.", "The box stays neutral, and so does every other box. All the wave notices is the current."],
            "That's why the wave needs only one new term inside the material, for the current, and none for charge.",
            "Charge gathers only where P grows or shrinks along its own direction. Here P points across the beam and changes only along the beam.",
          );
        },
        (r) => {
          const [a, la, b, lb] = r.pick([["red", 700, "violet", 400], ["infrared", 1000, "green", 500], ["yellow", 580, "ultraviolet", 290], ["red", 660, "blue", 440]] as const), k = la / lb;
          return calc(r, {
            question: `Two beams go through the same glass. One is ${a}, with a wavelength of ${num(la)} nm in air, and the other is ${b}, with ${lb} nm. Suppose both shift the charges equally far, so P gets equally large. How many times as large is the current for the ${b} beam?`,
            value: k, unit: "times", hint: "The current is how fast P changes. Which beam oscillates faster, and by how much?", why: `The ${b} beam oscillates ${la} ÷ ${lb} = ${num(k)} times as fast, so P changes ${num(k)} times as fast.`,
            wrong: [[1, "amount-for-change", "P is the same, but the current is how fast P changes, and that's not the same."], [1 / k, "wrong-way-round", "A shorter wave oscillates faster, not more slowly.", `${lb} ÷ ${la} = ${num(1 / k)}`], [2 * Math.PI * k, "hertz-or-radians", "You don't need a 2π here. Both beams have it, so it cancels when you compare them.", `6.283 × ${num(k)} = ${num(2 * Math.PI * k)}`]],
            solution: [`Both waves move at c in air, so the shorter one oscillates faster, by ${la} ÷ ${lb} = ${num(k)} times.`, "P swings equally far in both cases, but in the faster beam it has less time for each swing.", `So it changes ${num(k)} times as fast, and the current is ${num(k)} times as large.`],
            sense: "If you pace back and forth across a room in half the time, you have to walk twice as fast.",
            proof: () => { const top = (l: number) => Math.max(...Array.from({ length: 4000 }, (_, i) => (Math.sin((2 * Math.PI * (i + 1) * 0.1) / l) - Math.sin((2 * Math.PI * i * 0.1) / l)) / 0.1)); return top(lb) / top(la); },
          });
        },
        (r) => {
          const [s, n] = r.pick(SCORES), what = capital(clearThing(r, n));
          return calc(r, {
            question: `${what} has an index of ${n}. How large is the response of its charges, P/(ε₀ E)?`,
            value: s, unit: "", hint: "Square the index first. Then subtract the 1 that belongs to the field itself.", why: `${n}² = ${num(1 + s)}, and subtracting the 1 for the field itself leaves ${s}.`,
            wrong: [[n - 1, "stopped-early", "You subtracted the 1 from n. It belongs to n², so square first.", `${n} − 1 = ${num(n - 1)}`], [1 + s, "left-one-out", "That's n². It still includes the 1, which is the field of the light itself.", `${n}² = ${num(1 + s)}`], [2 * (n - 1), "gas-rule", "Taking twice n − 1 is the shortcut for a gas. It leaves out a part that isn't small here.", `2 × ${num(n - 1)} = ${num(2 * (n - 1))}`]],
            solution: [`The formula is n² = 1 + P/(ε₀ E). Here n² = ${n}² = ${num(1 + s)}.`, "The 1 is the field itself, which would be there in empty space too.", `So the charges add ${num(1 + s)} − 1 = ${s}.`],
            sense: s > 1 ? "It's more than 1, so the charges matter more to the wave than the field itself does." : "It's less than 1, so the field itself still matters more to the wave than the charges do.",
            proof: () => { let x = 0; while (Math.sqrt(1 + x) < n - 1e-9) x += 0.0005; return x; },
          });
        },
        (r) => {
          const [s, n] = r.pick(AGAINST), what = r.pick(["A short-wave signal goes up through the upper air, where free electrons swing against the push", "A radio wave crosses a thin, hot cloud of free electrons near the Sun", "In a laboratory, a microwave goes through a glowing gas full of free electrons"]);
          return calc(r, {
            question: `${what}. P/(ε₀ E) is −${s}. How fast do the crests move, compared with c?`,
            value: 1 / n, unit: "times c", hint: "First find n², which is 1 plus P/(ε₀ E) with its sign. The crests move at c/n.", why: `n² = 1 − ${s} = ${num(1 - s)}, so n = ${n}, and 1 ÷ ${n} = ${num(1 / n)}.`,
            wrong: [[n, "wrong-way-round", `${n} is the index. The crests move at c divided by it, which is more than c.`, `n = ${n}`], [1, "one-is-the-floor", "Only signals can't go faster than c. The crests of a steady wave can."], [1 / Math.sqrt(1 + s), "wrong-way-round", `The minus sign got lost. These charges swing against the push, so the ${s} has to be subtracted.`, `1 + ${s} = ${num(1 + s)}`, `1 ÷ √${num(1 + s)} = ${num(1 / Math.sqrt(1 + s))}`]],
            solution: [`The charges swing against the push, so n² = 1 − ${s} = ${num(1 - s)}.`, `The square root is n = ${n}, an index below 1.`, `The crests move at c/n, and 1 ÷ ${n} = ${num(1 / n)}, so that's ${num(1 / n)} times c.`],
            sense: "It's more than c, and that's all right. The front of a new signal still goes through this cloud no faster than c.",
            proof: () => 1 / solve((x) => x * x - 1 + s, 0, 1),
          });
        },
      ],
      3: [
        (r) => {
          const [s, n] = r.pick(SCORES.slice(2, 9)), minus = r.pick([0.15, 0.2, 0.25, 0.3, 0.4]), plusPart = round(s + minus, 4), all = Math.sqrt(1 + plusPart + minus);
          return calc(r, {
            question: `A clear crystal has two kinds of electrons. For a certain light, the first kind follows the push and gives P/(ε₀ E) = ${plusPart}. The second kind has a lower natural frequency, swings against the push and gives −${minus}. What is the index?`,
            value: n, unit: "", hint: "Both kinds contribute to the same P. Add them with their signs, add the 1, then take the square root.", why: `1 + ${plusPart} − ${minus} = ${num(1 + s)}, and the square root of that is ${n}.`,
            wrong: [[all, "wrong-way-round", "You added the second kind. It swings against the push, so it has to be subtracted.", `1 + ${plusPart} + ${minus} = ${num(1 + plusPart + minus)}`, `√${num(1 + plusPart + minus)} = ${num(all)}`], [1 + s, "stopped-early", "That's n². You still have to take the square root.", `1 + ${plusPart} − ${minus} = ${num(1 + s)}`], [Math.sqrt(1 + plusPart), "left-one-out", "You left out the second kind of electron.", `√${num(1 + plusPart)} = ${num(Math.sqrt(1 + plusPart))}`], [Math.sqrt(s), "left-one-out", "You left out the 1 for the field itself.", `√${s} = ${num(Math.sqrt(s))}`]],
            solution: ["There's only one P, and all the charges contribute to it.", `The two kinds pull in opposite directions: ${plusPart} − ${minus} = ${s}.`, `So n² = 1 + ${s} = ${num(1 + s)}.`, `The square root is ${n}.`],
            sense: "The second kind lowers the index a little, as it should. Real glass has both kinds: electrons with natural frequencies in the ultraviolet, and whole atoms with theirs in the infrared.",
            proof: () => { let field = 1; for (const part of [plusPart, -minus]) field += part; return solve((x) => x * x - field, 0, 4); },
          });
        },
        (r) => {
          const metalName = r.pick(["silver", "aluminum", "sodium", "potassium"]), s = r.pick([3, 5, 8, 10]);
          return told(
            `Light falls on ${metalName}. Its free electrons swing against the push so strongly that P/(ε₀ E) is −${s}. What does that mean for the wave inside?`,
            ["It can't travel, and the field just fades", `n² is 1 − ${s} = −${s - 1}. No ordinary number has a square like that, so there are no crests moving along.`],
            [[`It travels with an index of ${num(Math.sqrt(s - 1))}`, "You dropped the minus sign under the square root, and that sign is exactly what stops the wave.", "wrong-way-round"], ["That can't happen, since n² is never below 1", "It can. If the charges swing against the push, n² can fall below 1 and even below zero.", "one-is-the-floor"], [`It travels with an index of ${num(Math.sqrt(1 + s))}`, "That would be right if the electrons followed the push, but they swing against it.", "wrong-way-round"]],
            [`n² = 1 + P/(ε₀ E) = 1 − ${s} = −${s - 1}.`, "The square root of a negative number has no ordinary part, only a part with an i in it.", "The ordinary part is what makes crests move along, and there isn't one. The part with the i makes the field fade.", "So the field reaches in a little way and dies out, and the light goes back."],
            "That's a mirror. This one minus sign is most of the reason why metals shine.",
            "Look at the bend of the field along the path. It's −n² times ω²/c² times E, and with n² negative, the curve bends away from the axis. That's what something fading looks like, not a wave.",
          );
        },
        (r) => {
          const [glass, s] = r.pick([["window glass", 1.25], ["water", 0.77], ["diamond", 4.76], ["clear plastic", 1.22]] as const), [light, w] = r.pick([["red", 2.9e15], ["green", 3.5e15], ["blue", 4.1e15], ["violet", 4.6e15]] as const), E = r.pick([600, 700, 800, 900]), P = s * e0 * E, j = w * P * 1e-6;
          return calc(r, {
            question: `Sunlight has a field of about ${E} volts per meter. In ${glass}, P is ${s} ε₀ E, and ${light} light oscillates with ω = ${num(w)}. With ε₀ = 8.854 × 10⁻¹², how large does the current get at its peak, in amperes through each square millimeter?`,
            value: j, unit: "A", hint: "When something swings, its greatest rate of change is ω times its greatest size. A square millimeter is a millionth of a square meter.", why: `P = ${num(P)}, and times ω that's ${num(w * P)} A through a square meter. A square millimeter gets a millionth of that.`,
            wrong: [[0, "charges-must-travel", `It's true that no current gets through ${glass}. But its charges sway, and that's a current back and forth.`], [j / (2 * Math.PI), "hertz-or-radians", "You used cycles per second. The rate of change needs ω, in radians.", `${num(w)} ÷ 6.283 = ${num(w / 2 / Math.PI)}`, `${num(w / 2 / Math.PI)} × ${num(P)} = ${num((w * P) / 2 / Math.PI)}, and a millionth of that is ${num(j / 2 / Math.PI)} A`], [j * 1e6, "size-lost", "That's the current through a whole square meter.", `${num(w)} × ${num(P)} = ${num(w * P)}`]],
            solution: [`P = ${s} × 8.854 × 10⁻¹² × ${E} = ${num(P)} coulombs per square meter.`, `If P swings with frequency ω, it changes at most at the rate ω P: ${num(w)} × ${num(P)} = ${num(w * P)} per second.`, `That's the current through a square meter, in amperes. Through a square millimeter it's a millionth of that, ${num(j)} A.`],
            sense: `The wire of a lamp carries about 5 A through each square millimeter. In sunlight ${glass} carries more than that, and yet no charge moves farther than a tiny fraction of an atom.`,
            proof: () => { const dt = 1e-20; return ((P * Math.sin(w * dt) - P * Math.sin(-w * dt)) / (2 * dt)) * 1e-6; },
          });
        },
        (r) => {
          const [what, s, N, count] = r.pick([["water", 0.77, 2.7e29, "2.7 × 10²⁹"], ["window glass", 1.25, 4e29, "4 × 10²⁹"], ["diamond", 4.76, 7e29, "7 × 10²⁹"]] as const), [beam, E] = r.pick([["Sunlight", 800], ["The beam of a laser pointer", 1900], ["A laser that cuts steel", 3e6]] as const), x = (s * e0 * E) / (N * q);
          return calc(r, {
            question: `${beam} has a field of about ${num(E)} volts per meter. In ${what} it makes P = ${s} ε₀ E, and ${count} electrons in each cubic meter contribute to it. How far does each of them move from its place? ε₀ is 8.854 × 10⁻¹², and an electron has a charge of 1.602 × 10⁻¹⁹ coulombs.`,
            value: x, unit: "m", hint: "P is the number of electrons, times the charge of each, times how far they move.", why: `P = ${num(s * e0 * E)}, and N q = ${num(N * q)}. Dividing gives ${num(x)} m.`,
            wrong: [[(s * e0 * E) / N, "left-one-out", "You left out the charge of the electron. P is charge times distance.", `${num(s * e0 * E)} ÷ ${num(N)} = ${num((s * e0 * E) / N)}`], [(e0 * E) / (N * q), "left-one-out", `You left out the ${s}, which says how strongly ${what} responds.`, `${num(e0 * E)} ÷ ${num(N * q)} = ${num((e0 * E) / (N * q))}`], [(N * q) / (s * e0 * E), "wrong-way-round", "You divided the wrong way around. The more electrons there are, the less each one has to move for the same P.", `${num(N * q)} ÷ ${num(s * e0 * E)} = ${num((N * q) / (s * e0 * E))}`]],
            solution: ["P is all the charge in a cubic meter times how far it has moved: P = N q x.", `P = ${s} × 8.854 × 10⁻¹² × ${num(E)} = ${num(s * e0 * E)}.`, `N q = ${num(N)} × 1.602 × 10⁻¹⁹ = ${num(N * q)}.`, `So x = ${num(s * e0 * E)} ÷ ${num(N * q)} = ${num(x)} m.`],
            sense: `An atom is about 10⁻¹⁰ m wide, which is ${num(1e-10 / x, 1)} times as far. Each electron hardly moves at all, but there are so many of them that they still bend the light.`,
            proof: () => solve((d) => Math.log((N * q * d) / (s * e0 * E)), 1e-25, 1e-9),
          }, true);
        },
        (r) => {
          const thing = r.pick(["glass", "clear plastic", "water"]);
          return told(
            `For visible light ${thing} has an index well above 1, and for X-rays it's just below 1. The electrons are the same ones. What's different?`,
            ["The electrons can't follow X-rays, so they swing against the push", "Below their natural frequency electrons follow a push, and above it they swing against it. That flips the sign of P, and n goes from above 1 to below 1."],
            [["X-rays are so strong that they tear the electrons loose", "A few do get knocked out, but the index doesn't come from that. A weak X-ray beam has the same index as a strong one.", "charges-must-travel"], ["X-rays are small enough to slip between the electrons", "X-rays aren't little things that slip through. They push on every electron along the way, only very fast.", "light-is-stuff"], ["Nothing, an index below 1 must be an error in the measurement", "It's real. X-ray telescopes are built on it.", "one-is-the-floor"]],
            ["The index comes from the sign and size of P/(ε₀ E).", "Visible light oscillates more slowly than the electrons' natural frequency. They follow, P points along E, and n is above 1.", "X-rays are far above that frequency. The electrons swing against the push, P points against E, and n is below 1.", "They also hardly get anywhere in so short a time, so n is only a few millionths below 1."],
            "Try it with a weight on a rubber band. Move your hand slowly and the weight goes along with it. Move it quickly and the weight goes the opposite way.",
            "The formula for one electron has ω₀² − ω² in the denominator. That's positive for slow shaking and negative for fast shaking, whatever the material.",
          );
        },
      ],
    }),
  },
  {
    id: "neighbors", name: "Neighbors help: from gas to liquid",
    spot: "The same molecules get closer together or farther apart: a gas becomes a liquid, or a liquid warms up or freezes, and you want the new index.",
    teach: [
      "If you jump on a trampoline by yourself, you go up a little. If your friends around you jump in step with you, everyone's push moves the sheet for everyone else, and you all go higher with no extra effort. Molecules in light are like that. Each one shakes, and its shaking pushes its neighbors along.",
      "Let's follow it in rounds, with N α = 0.6. In the first round the light alone makes a response of 0.6. A third of that, 0.2, comes back as an extra push from the neighbors, and that adds 0.12 to the response. A third of the 0.12 comes back too, and so on. Each round is smaller, and they all add up to 0.6 ÷ (1 − 0.2) = 0.75. So the neighbors have turned 0.6 into 0.75.",
      "That's all there is to n² = 1 + N α/(1 − N α/3). The numerator is what the molecules would do alone, and the denominator is the help. In a gas N α is less than a thousandth or so, and you'd never notice the help. In a liquid it matters a lot.",
      "And N α is easy to carry over from the gas. The α belongs to a single molecule, so it stays the same. N just counts molecules, so it goes up with the density. A liquid 800 times as dense as its gas has 800 times the N α.",
    ],
    see: {
      demo: { plot: "neighbors" },
      guess: "The scale at the bottom is N α. One curve includes the neighbors' help and the other leaves it out. At N α = 0.5 they're close: 1.60 and 1.50. Now make N α three times as large, 1.5. Will the gap be three times as large too?",
      saw: "At 1.5 it's 4.00 against 2.50, so the gap has grown from 0.1 to 1.5, fifteen times as much. At 2.5 the curve with the help is already at 16, and near 3 it shoots up without limit. (The height is κ, the square of the index for slow fields.)",
    },
    plan: [
      "Find N α for the thin gas, which is twice n − 1.",
      "Multiply by how many times denser the material is. The α of each molecule stays the same.",
      "Divide by 1 − N α/3 to include the neighbors, and add 1. That's n².",
      "Take the square root and check it: most liquids and solids come out between 1.1 and 1.7 or so.",
    ],
    say: {
      ask: "How could you find out how strongly water bends light if you were only allowed to touch steam?",
      points: ["The molecules are the same in both", "Measure the index of the steam to get N α", "Scale it up with the density", "Then include the push of the neighbors"],
      model: "Steam and water have the same molecules, so each one responds to light in the same way. I'd measure how strongly the steam bends light, and that gives me N α for the steam. Water is over a thousand times denser, so its N α is that many times larger. But in water the molecules touch, so each one is also pushed by its shaking neighbors. To include that, I divide by 1 minus a third of N α. Then I add 1 and take the square root.",
    },
    step: "Now the neighbors",
    before: { lesson: "inside-dielectrics", what: "why the neighbors add P/(3 ε₀) to the field in a small round hole" },
    make: oneOf({
      1: [
        (r) => {
          const a = r.int(6, 26) * 0.05, A = round(a, 3), f = 1 / (1 - A / 3), what = r.pick(["a liquid", "a clear solid", "a cold liquid", "a clear crystal"]);
          return calc(r, {
            question: `In ${what} N α is ${num(A)}. The light alone pushes each molecule with the field E, but the shaking neighbors push too. How many times as large as E is the field that each molecule feels?`,
            value: f, unit: "times", hint: "The neighbors give back a third of the response, round after round. It all adds up to 1/(1 − N α/3).", why: `1 − ${num(A)} ÷ 3 = ${num(1 - A / 3)}, and 1 ÷ ${num(1 - A / 3)} = ${num(f)}.`,
            wrong: [[1, "gas-rule", "That's true in a gas, where the neighbors are far away. Here they touch."], [1 + A / 3, "stopped-early", "That's only the first round. The neighbors get helped as well, so they shake harder too.", `1 + ${num(A)} ÷ 3 = ${num(1 + A / 3)}`], [1 - A / 3, "wrong-way-round", "That would make the push weaker. The neighbors help, so it has to be more than E.", `1 − ${num(A)} ÷ 3 = ${num(1 - A / 3)}`], [1 / (1 - A), "left-one-out", "The neighbors give back a third of the response, not all of it.", `1 ÷ (1 − ${num(A)}) = ${num(1 / (1 - A))}`]],
            solution: [`The neighbors add P/(3 ε₀), which is a third of the whole response of the ${what.split(" ").at(-1)}.`, `But that response is itself made by the stronger push. If the push is F times E, then F = 1 + F × ${num(A)} ÷ 3.`, `Now F is on both sides, so bring the two together: F × (1 − ${num(A / 3)}) = 1.`, `So F = 1 ÷ ${num(1 - A / 3)} = ${num(f)}.`],
            sense: "For a small N α it should be a little more than 1, and it is. At N α = 3 the neighbors would keep each other going without any light.",
            proof: () => 1 + rounds(A) / 3,
          });
        },
        (r) => {
          const [gas, d, m, dense] = r.pick(GASES), k = 10 * Math.round(r.pick(dense) / d / 10), v = 2 * m * k;
          return calc(r, {
            question: `Thin ${gas} has n − 1 = ${dec(m)}. As a liquid it's ${num(k)} times as dense. How large is N α in the liquid?`,
            value: v, unit: "", hint: "In a thin gas n − 1 is only half of N α. And N α goes up with the density.", why: `In the gas N α is 2 × ${dec(m)} = ${dec(2 * m)}. The liquid has ${num(k)} times as many molecules in each cubic meter.`,
            wrong: [[m * k, "stopped-early", "You carried over n − 1. In a gas that's only half of N α.", `${dec(m)} × ${num(k)} = ${num(m * k)}`], [2 * m, "left-one-out", "That's N α of the gas. The liquid has many more molecules in each cubic meter.", `2 × ${dec(m)} = ${dec(2 * m)}`], [(m * k) / 2, "wrong-way-round", "You halved where you should have doubled. N α is the larger of the two.", `${dec(m)} × ${num(k)} ÷ 2 = ${num((m * k) / 2)}`]],
            solution: [`For a thin gas n = 1 + ½ N α, so N α = 2 × ${dec(m)} = ${dec(2 * m)}.`, "The molecules are the same, so α stays the same. Only N, their number in each cubic meter, goes up.", `It goes up ${num(k)} times: ${dec(2 * m)} × ${num(k)} = ${num(v)}.`],
            sense: "For most liquids N α is between about 0.1 and 1. That's no longer tiny, so the neighbors are going to matter.",
            proof: () => { let sum = 0; for (let i = 0; i < k; i++) sum += m + m; return sum; },
          });
        },
        (r) => {
          const [what, n, p, more] = r.pick([["Water freezes", 1.333, 9, true], ["Ice melts", 1.31, 8, false], ["Water is heated far above 100 °C in a strong, closed pot", 1.333, r.pick([6, 7, 8, 10, 12]), true], ["Benzene is warmed from a cold day's temperature to near its boiling point", 1.501, r.pick([7, 8]), true], ["Glycerin is heated", 1.473, r.pick([6, 7, 8]), true], ["Olive oil is heated in a pan", 1.467, r.pick([7, 8, 9, 10]), true], ["The wax of a candle melts", 1.44, r.pick([10, 11, 12, 13, 14]), true]] as const);
          const A = round(3 * L(n), 3), k = more ? 1 + p / 100 : 1 - p / 100, v = A / k, turned = A * k;
          return calc(r, {
            question: `${what} and takes up ${p} percent ${more ? "more" : "less"} room. Before, its N α was ${num(A)}. What is it now?`,
            value: v, unit: "", hint: `The same molecules now have ${more ? "more" : "less"} room. So how many of them are in one cubic meter?`, why: `The same molecules fill ${num(k)} times the room, and ${num(A)} ÷ ${num(k)} = ${num(v)}.`,
            wrong: [[turned, "wrong-way-round", more ? "More room means fewer molecules in each cubic meter, so N α has to go down." : "Less room means more molecules in each cubic meter, so N α has to go up.", `${num(A)} × ${num(k)} = ${num(turned)}`], [A, "left-one-out", "That's the old value. The α of a molecule stays the same, but N counts the molecules in a cubic meter, and that has changed."], [more ? v / 100 : v * 100, "size-lost", `It gets ${more ? "less dense" : "denser"} by ${p} percent, not by a hundred times. ${more ? "Steam expands far more than that, but this isn't steam." : "Only turning from steam to water changes it by anything like that much."}`], [n - 1, "stopped-early", "That's n − 1 from before the change, which is a different quantity. Go by the number of molecules in a cubic meter."]],
            solution: ["The molecules themselves don't change, so α stays the same.", `The same number of molecules now fills ${num(k)} times the room. That leaves ${more ? "fewer" : "more"} in each cubic meter, so divide by ${num(k)}.`, `N α = ${num(A)} ÷ ${num(k)} = ${num(v)}.`],
            sense: `It's a small change, as it should be. The index ${more ? "falls" : "rises"} a little too.`,
            proof: () => solve((x) => x * k - A, 0, 3),
          });
        },
      ],
      2: [
        (r) => {
          const [gas, d, m, dense, state] = r.pick(GASES), D = r.pick(dense), k = D / d, A = 2 * m * k, n = indexOf(A), plain = Math.sqrt(1 + A);
          return calc(r, {
            question: `${capital(gas)} gas with a density of ${num(d)} kg per cubic meter has n − 1 = ${dec(m)}. As ${state} it has ${num(D)} kg in each cubic meter. How large is n − 1 then?`,
            value: n - 1, unit: "", hint: "Find N α of the gas, scale it with the density, divide by 1 − N α/3, add 1 and take the square root. Subtract the 1 at the end.", why: `N α = 2 × ${dec(m)} × ${num(k, 4)} = ${num(A)}. With the neighbors n² = ${num(n * n)}, so n = ${num(n, 4)}.`,
            wrong: [[plain - 1, "gas-rule", "The neighbors are missing. This is what you'd get if the molecules didn't feel each other.", `√(1 + ${num(A)}) − 1 = ${num(plain - 1)}`], [n * n - 1, "stopped-early", "That's n² − 1. You have to take the square root before you subtract the 1.", `n² − 1 = ${num(n * n - 1)}`], [A / 2, "grows-evenly", "You scaled n − 1 in proportion to the density. That works only as long as it's tiny.", `${dec(m)} × ${num(k, 4)} = ${num(A / 2)}`], [m, "left-one-out", "That's still the gas. You haven't used the density of the dense material yet."]],
            solution: [`In the gas N α is twice n − 1: ${dec(2 * m)}.`, `The density goes up ${num(D)} ÷ ${num(d)} = ${num(k, 4)} times, and N α goes up with it, to ${num(A, 4)}.`, `Now include the neighbors: ${num(A, 4)} ÷ (1 − ${num(A / 3, 4)}) = ${num(n * n - 1, 4)}.`, `So n² = ${num(n * n, 4)} and n = ${num(n, 4)}.`, `n − 1 = ${num(n - 1)}.`],
            sense: `Without the neighbors it would be only ${num(plain - 1)}. The real value for a substance like this is close to what we found, though we only looked at the gas.`,
            proof: () => { const gasA = solve((a) => indexOf(a) - 1 - m, 0, 0.1); return indexOf(gasA * k) - 1; },
          });
        },
        (r) => {
          const [liquid, n0, hot] = r.pick([["Water", 1.333, [6, 8, 9, 10, 12]], ["Benzene", 1.501, [6, 7, 8]], ["Alcohol", 1.361, [5, 6]], ["Olive oil", 1.467, [6, 8, 10, 12]], ["Glycerin", 1.473, [5, 6, 7, 8]], ["Melted wax", 1.44, [6, 8, 10]]] as const), swell = r.chance(0.6), p = r.pick(swell ? (hot as readonly number[]) : [5, 6, 8, 10, 12, 15]), k = swell ? 1 / (1 + p / 100) : 1 + p / 100, l = L(n0) * k, n = fromL(l);
          return calc(r, {
            question: swell ? `${liquid} has an index of ${n0}. ${liquid !== "Water" ? "It's warmed until it" : p === 9 ? "It freezes and" : "It's heated far above 100 °C in a strong, closed pot, until it"} takes up ${p} percent more room. What is n − 1 now?` : `${liquid} has an index of ${n0}. Under enormous pressure it's squeezed until it is ${p} percent denser. What is n − 1 now?`,
            value: n - 1, unit: "", hint: "The number that goes with the density is L = (n² − 1)/(n² + 2). Work it out, scale it, and turn it back into n with n² = (1 + 2 L)/(1 − L).", why: `(n² − 1)/(n² + 2) goes from ${num(L(n0), 4)} to ${num(l, 4)}, and that corresponds to n = ${num(n, 4)}.`,
            wrong: [[n0 * k - 1, "grows-evenly", "You scaled the whole index. But 1 of it belongs to empty space, and that part doesn't change with the density.", `${n0} ${swell ? "÷" : "×"} ${num(1 + p / 100)} − 1 = ${num(n0 * k - 1)}`], [n0 - 1, "left-one-out", "That's the old value. The molecules are the same, but the number in each cubic meter has changed."], [fromL(L(n0) / k) - 1, "wrong-way-round", swell ? "More room means fewer molecules in each cubic meter, so the index has to go down." : "Denser means more molecules in each cubic meter, so the index has to go up.", `${num(L(n0), 4)} ${swell ? "×" : "÷"} ${num(1 + p / 100)} = ${num(L(n0) / k, 4)}`, `That L corresponds to n = ${num(fromL(L(n0) / k), 4)}, so n − 1 = ${num(fromL(L(n0) / k) - 1)}`], [n * n - 1, "stopped-early", "That's n² − 1. Take the square root first.", `${num(n * n, 4)} − 1 = ${num(n * n - 1, 4)}`]],
            solution: [`What goes with the density is L = (n² − 1)/(n² + 2). Before, n² = ${num(n0 * n0, 4)}, so L = ${num(n0 * n0 - 1, 4)} ÷ ${num(n0 * n0 + 2, 4)} = ${num(L(n0), 4)}.`, swell ? `The same molecules fill ${num(1 + p / 100)} times the room, so L drops to ${num(L(n0), 4)} ÷ ${num(1 + p / 100)} = ${num(l, 4)}.` : `There are ${num(1 + p / 100)} times as many molecules in each cubic meter, so L = ${num(L(n0), 4)} × ${num(1 + p / 100)} = ${num(l, 4)}.`, `Now back to n: n² = (1 + 2 L)/(1 − L) = ${num(1 + 2 * l, 4)} ÷ ${num(1 - l, 4)} = ${num(n * n, 4)}.`, `n = ${num(n, 4)}, so n − 1 = ${num(n - 1)}.`],
            sense: `n − 1 ${swell ? "fell" : "rose"} by about ${num(100 * Math.abs(n - n0) / (n0 - 1), 1)} percent, much like the density. ${swell ? "The shimmering streaks in a hot pan of oil come from changes like this." : "At the bottom of the deepest ocean, water is squeezed by about 5 percent."}`,
            proof: () => { const a = solve((x) => indexOf(x) - n0, 0, 2); return indexOf(a * k) - 1; },
          });
        },
      ],
      3: [
        (r) => {
          const [name, n, k] = r.pick([["benzene", 1.5, 250], ["alcohol", 1.36, 380], ["carbon disulfide", 1.63, 370], ["water", 1.333, 1240], ["ether", 1.35, 210], ["acetone", 1.36, 300]] as const), times = r.pick([0.5, 1, 2]), K = k / times, m = (3 * L(n)) / (2 * K), simple = (n - 1) / K;
          return calc(r, {
            question: `Now go the other way. Liquid ${name} has an index of ${n}, and its vapor in a bottle is ${num(K)} times less dense. How large is n − 1 for the vapor?`,
            value: m, unit: "", hint: "3 (n² − 1)/(n² + 2) is N α. Find it for the liquid, scale it down, and use n − 1 = ½ N α for the vapor.", why: `The liquid has N α = 3 × ${num(L(n), 4)} = ${num(3 * L(n), 4)}. For the vapor divide that by ${num(K)}, and n − 1 is half of the result.`,
            wrong: [[2 * m, "stopped-early", "That's N α of the vapor. For a thin gas n − 1 is half of it.", `${num(3 * L(n), 4)} ÷ ${num(K)} = ${dec(2 * m)}`], [m / 3, "left-one-out", "You left out the 3 in front of (n² − 1)/(n² + 2).", `${num(L(n), 4)} ÷ ${num(K)} ÷ 2 = ${dec(m / 3)}`], [(n * n - 1) / (2 * K), "gas-rule", "You used n² − 1 of the liquid as N α. But part of it comes from the neighbors, and in the vapor there aren't any nearby.", `(${num(n * n, 4)} − 1) ÷ ${num(K)} ÷ 2 = ${dec((n * n - 1) / (2 * K))}`], [simple, "grows-evenly", "You scaled down n − 1 itself. All the way from liquid to vapor, it doesn't stay in proportion to the density.", `${num(n - 1)} ÷ ${num(K)} = ${dec(simple)}`]],
            solution: [`For the liquid n² = ${num(n * n, 4)}, so (n² − 1)/(n² + 2) = ${num(n * n - 1, 4)} ÷ ${num(n * n + 2, 4)} = ${num(L(n), 4)}.`, `Three times that is N α: ${num(3 * L(n), 4)}. This is the number that goes with the density.`, `The vapor has ${num(K)} times fewer molecules in each cubic meter: ${num(3 * L(n), 4)} ÷ ${num(K)} = ${dec(2 * m)}.`, `It's so thin that n − 1 is just half of N α: ${dec(m)}.`],
            sense: name === "water" ? "For air it's about 0.0003. Steam is a thin gas too, so a number of this size makes sense." : "For air it's about 0.0003. These molecules are bigger and have more electrons, so a few times that makes sense.",
            proof: () => { const a = solve((x) => indexOf(x) - n, 0, 2); return indexOf(a / K) - 1; },
          }, true);
        },
        (r) => {
          const [gas, d, m, , , solid] = r.pick(GASES.filter((x) => x[2] > 0.0002 && x[0] !== "chlorine")), n = r.pick([1.1, 1.15, 1.2, 1.25, 1.3]), k = (3 * L(n)) / (2 * m), D = k * d;
          return calc(r, {
            question: `${capital(gas)} gas with ${num(d)} kg in each cubic meter has n − 1 = ${dec(m)}. It's squeezed until its index is ${n}. How many kilograms are in each cubic meter then?`,
            value: D, unit: "kg", hint: "Which N α goes with the new index? 3 (n² − 1)/(n² + 2) tells you. Compare it with N α of the thin gas.", why: `For n = ${n}, N α has to be ${num(3 * L(n), 4)}, which is ${num(k, 4)} times as much as in the thin gas.`,
            wrong: [[((n - 1) / m) * d, "grows-evenly", "You scaled n − 1 in proportion to the density. At this density the neighbors help, so you need less gas than that.", `${num(n - 1)} ÷ ${dec(m)} = ${num((n - 1) / m, 4)}`, `× ${num(d)} = ${num(((n - 1) / m) * d)} kg`], [((n * n - 1) / (2 * m)) * d, "gas-rule", "The neighbors are missing. They do part of the work, so you need less gas.", `(${num(n * n, 4)} − 1) ÷ ${dec(2 * m)} = ${num((n * n - 1) / (2 * m), 4)}`, `× ${num(d)} = ${num(((n * n - 1) / (2 * m)) * d)} kg`], [2 * D, "stopped-early", "You compared N α with n − 1 of the gas. The N α of the gas is twice its n − 1.", `${num(3 * L(n), 4)} ÷ ${dec(m)} × ${num(d)} = ${num(2 * D)} kg`], [k, "stopped-early", `${num(k, 4)} is how many times denser it has to be. The question asks for kilograms.`]],
            solution: [`For n = ${n}, n² = ${num(n * n, 5)}, so N α has to be 3 × ${num(n * n - 1, 4)} ÷ ${num(n * n + 2, 5)} = ${num(3 * L(n), 4)}.`, `The thin gas has 2 × ${dec(m)} = ${dec(2 * m)}.`, `So it has to be ${num(3 * L(n), 4)} ÷ ${dec(2 * m)} = ${num(k, 4)} times as dense.`, `${num(k, 4)} × ${num(d)} = ${num(D)} kg.`],
            sense: D < solid ? `As a cold liquid ${gas} has about ${num(solid)} kg in each cubic meter, so this is less dense than the liquid. It's a gas under very high pressure.` : `That's denser than cold liquid ${gas}, which has about ${num(solid)} kg. It would take enormous pressure.`,
            proof: () => { const one = solve((a) => indexOf(a) - 1 - m, 0, 0.1); return solve((x) => indexOf((one * x) / d) - n, d, 5000); },
          });
        },
        (r) => {
          const [gas, d, m, , , solid] = r.pick(GASES.filter((x) => x[2] > 0.0001)), start = r.pick([1, 2, 5, 10]), D = (3 * d) / (2 * m);
          return calc(r, {
            question: `Thin ${gas} with ${num(round(d * start, 4))} kg in each cubic meter has n − 1 = ${dec(round(m * start, 4))}. If you kept squeezing it, the neighbors would eventually push each other so hard that 1 − N α/3 is zero. Then the electrons no longer need a push from outside: they're free, and you have a metal. At how many kilograms per cubic meter should that happen?`,
            value: D, unit: "kg", hint: "1 − N α/3 is zero when N α is 3. How many times denser than the thin gas is that?", why: `N α has to reach 3. In the gas it's ${dec(2 * m * start)}, so it has to be ${num(3 / (2 * m * start), 4)} times as dense.`,
            wrong: [[D / 3, "left-one-out", "N α has to reach 3, not 1. Each molecule gets only a third of the response back.", `1 ÷ ${dec(2 * m * start, 4)} × ${num(d * start)} = ${num(D / 3)} kg`], [2 * D, "stopped-early", "You used n − 1 as N α. In a thin gas N α is twice that.", `3 ÷ ${dec(m * start, 4)} × ${num(d * start)} = ${num(2 * D)} kg`], [3 / (2 * m * start), "stopped-early", "That's how many times denser it has to be. Multiply by the density of the thin gas."]],
            solution: ["The neighbors' help grows without limit when 1 − N α/3 = 0, so N α = 3.", `In the thin gas N α is 2 × ${dec(m * start)} = ${dec(2 * m * start)}.`, `So it has to become 3 ÷ ${dec(2 * m * start)} = ${num(3 / (2 * m * start), 4)} times as dense.`, `${num(3 / (2 * m * start), 4)} × ${num(d * start)} = ${num(D)} kg in each cubic meter.`],
            sense: gas === "xenon" ? "Solid xenon really does turn into a metal, at more than a million times the pressure of the air. The measured density is about 12,300 kg, so this little formula for a gas gets it right within a few percent!" : `As a cold liquid it has ${num(solid)} kg. Xenon has actually been squeezed this far. It became a metal at about 12,300 kg, close to what this formula predicts for it.`,
            proof: () => { const one = solve((a) => indexOf(a) - 1 - m * start, 0, 0.1); return solve((x) => 1 - ((one * x) / (d * start)) * (1 / 3), d, 1e6); },
          });
        },
      ],
    }),
  },
  {
    id: "mixtures", name: "Every gram does its own job",
    spot: "Two things are mixed, such as sugar and water. Or you know what one gram contributes and need the index, or you know the index and want to find out what's in the bottle.",
    teach: [
      "Suppose you buy 3 kg of apples and 2 kg of pears. What do you pay? The apples cost the same whether or not there are pears in the bag, so you work out each fruit separately and add. Molecules in light work like that too, as long as you use the right number.",
      "The right number is L = (n² − 1)/(n² + 2). You can't just add up indexes, or values of n². But L is a third of N α, with the neighbors' help already taken care of, so twice as many molecules give twice the L. Each gram contributes a fixed amount: water 0.206, glycerin 0.223, alcohol 0.280.",
      "So it takes three steps to get from the bottle to the index. First, what does an average gram contribute? With 30 percent alcohol it's 0.7 × 0.206 + 0.3 × 0.280. Next, how many grams are in a cubic centimeter? Multiply by the density and you have L. Then turn L back into n with n² = (1 + 2 L)/(1 − L).",
      "It works backward too, and that's the really useful part. Measure n, work out L, divide by the density, and you know what an average gram contributes. That tells you how much sugar or antifreeze is in there.",
    ],
    plan: [
      "Write down what one gram of each kind contributes.",
      "Combine them by their fractions to get what an average gram contributes.",
      "Multiply by the density. The result is L = (n² − 1)/(n² + 2).",
      "For the index, use n² = (1 + 2 L)/(1 − L) and take the square root. To go backward, start from n and undo each step.",
    ],
    say: {
      ask: "How can a drop of grape juice in a small instrument tell a grower how sweet the grapes are?",
      points: ["Sugar makes the juice denser", "More molecules in each cubic centimeter bend light more", "A gram of sugar contributes as much as a gram of water", "So the index gives the density, and the density gives the sugar"],
      model: "The instrument measures how much the juice bends light. Every gram in the juice makes its own fixed contribution to that, and a gram of sugar happens to contribute as much as a gram of water. So all that counts is how many grams are packed into each cubic centimeter. Sugar makes the juice denser. That means a higher index tells you the juice is denser, and denser juice has more sugar in it.",
    },
    step: "Mixtures",
    make: oneOf({
      1: [
        (r) => {
          const [what, low, high] = r.pick([["Orange juice", 104, 106], ["Grape juice", 105, 112], ["Maple syrup", 131, 134], ["Sugar syrup", 115, 134], ["Honey", 139, 143], ["Apple juice", 104, 107]] as const), D = r.int(low, high) / 100, l = 0.206 * D, n = fromL(l);
          return calc(r, {
            question: `${what} has a density of ${D} grams per cubic centimeter. Each gram contributes 0.206, whether it's sugar or water. How far above 1 is its index? Give n − 1.`,
            value: n - 1, unit: "", hint: "First L = 0.206 times the density. Then n² = (1 + 2 L)/(1 − L). Take the square root, and subtract the 1 at the very end.", why: `L = 0.206 × ${D} = ${num(l, 4)}, so n² = ${num(1 + 2 * l, 4)} ÷ ${num(1 - l, 4)} = ${num(n * n, 4)}, and n = ${num(n, 4)}.`,
            wrong: [[n * n - 1, "stopped-early", "That's n² − 1. Take the square root first, and then subtract the 1.", `${num(1 + 2 * l, 4)} ÷ ${num(1 - l, 4)} = ${num(n * n, 4)}`, `${num(n * n, 4)} − 1 = ${num(n * n - 1, 4)}`], [fromL(0.206) - 1, "left-one-out", "You used the 0.206 of one gram and left out the density. This liquid has more than one gram in a cubic centimeter.", `n² = 1.412 ÷ 0.794 = ${num(fromL(0.206) ** 2, 4)}`, `√${num(fromL(0.206) ** 2, 4)} − 1 = ${num(fromL(0.206) - 1, 4)}`], [l, "stopped-early", "L is right, but it isn't n − 1. It's (n² − 1)/(n² + 2), so you still have to turn it back into n.", `0.206 × ${D} = ${num(l, 4)}`], [Math.sqrt((1 + 2 * l) / (1 + l)) - 1, "wrong-way-round", "In the denominator L is subtracted, not added.", `${num(1 + 2 * l, 4)} ÷ ${num(1 + l, 4)} = ${num((1 + 2 * l) / (1 + l), 4)}`, `√${num((1 + 2 * l) / (1 + l), 4)} − 1 = ${num(Math.sqrt((1 + 2 * l) / (1 + l)) - 1)}`], [n, "stopped-early", "That's the index itself. The question asks only for the part above 1."]],
            solution: [`One cubic centimeter holds ${D} grams, and each contributes 0.206, so L = ${num(l, 4)}.`, `n² = (1 + 2 L)/(1 − L) = ${num(1 + 2 * l, 4)} ÷ ${num(1 - l, 4)} = ${num(n * n, 4)}.`, `n = √${num(n * n, 4)} = ${num(n, 4)}, so n − 1 = ${num(n - 1)}.`],
            sense: `For water n − 1 is 0.333. ${what} is denser, so it bends light more.`,
            proof: () => indexOf(3 * l) - 1,
          });
        },
        (r) => {
          const [a, ca, b, cb] = r.pick(PAIRS), w = b === "salt" ? r.pick([5, 10, 15, 20, 25]) : r.int(2, 16) * 5, v = ((100 - w) * ca + w * cb) / 100, swapped = (w * ca + (100 - w) * cb) / 100;
          return calc(r, {
            question: `One gram of ${a} contributes ${num(ca)} to (n² − 1)/(n² + 2), and one gram of ${b} contributes ${num(cb)}. A mixture is ${w} percent ${b} by weight, and the rest is ${a}. How much does an average gram of it contribute?`,
            value: v, unit: "", hint: `In one gram of the mixture, ${num(w / 100)} g is ${b}. Add up what each part contributes.`, why: `${num(1 - w / 100)} × ${num(ca)} + ${num(w / 100)} × ${num(cb)} = ${num(v, 4)}.`,
            wrong: [[ca + cb, "left-one-out", "You added a whole gram of each. There's only one gram, and the two share it.", `${num(ca)} + ${num(cb)} = ${num(ca + cb)}`], [swapped, "wrong-way-round", `The fractions are swapped. ${capital(b)} makes up ${w} percent.`, `${num(w / 100)} × ${num(ca)} + ${num(1 - w / 100)} × ${num(cb)} = ${num(swapped, 4)}`], [(w / 100) * cb, "left-one-out", `You counted only the ${b}. The ${a} contributes too.`, `${num(w / 100)} × ${num(cb)} = ${num((w / 100) * cb)}`]],
            solution: [`One gram of the mixture has ${num(1 - w / 100)} g of ${a} and ${num(w / 100)} g of ${b}.`, `They contribute ${num(1 - w / 100)} × ${num(ca)} = ${num((1 - w / 100) * ca, 4)} and ${num(w / 100)} × ${num(cb)} = ${num((w / 100) * cb, 4)}.`, `Together that's ${num(v, 4)}.`],
            sense: `It's between ${num(ca)} and ${num(cb)}, as it has to be for any mixture of the two.`,
            proof: () => { let sum = 0; for (let g = 1; g <= 1000; g++) sum += g <= w * 10 ? cb : ca; return sum / 1000; },
          });
        },
      ],
      2: [
        (r) => {
          const [b, cb, table, use] = r.pick(DISSOLVED), [w, D] = r.pick(table), avg = ((100 - w) * 0.206 + w * cb) / 100, l = avg * D, n = fromL(l), ask = r.chance(0.5);
          return calc(r, {
            question: `${capital(use)} is ${w} percent ${b} and ${100 - w} percent water by weight. Its density is ${D} g/cm³. A gram of water contributes 0.206 and a gram of ${b} contributes ${num(cb)}. ${ask ? "How large is (n² − 1)/(n² + 2)?" : "How far above 1 is its index? Give n − 1."}`,
            value: ask ? l : n - 1, unit: "", hint: `What does an average gram contribute? And how many grams are in a cubic centimeter?${ask ? "" : " That gives you L, and n² = (1 + 2 L)/(1 − L). Subtract the 1 at the very end."}`, why: `An average gram contributes ${num(avg, 4)}. Times ${D} that's ${num(l, 4)}${ask ? "" : `, which corresponds to n = ${num(n, 4)}`}.`,
            wrong: ask
              ? [[(0.206 + cb) * D, "left-one-out", "You counted a whole gram of each. The fractions are missing.", `(0.206 + ${num(cb)}) × ${D} = ${num((0.206 + cb) * D)}`], [avg / D, "wrong-way-round", "You divided by the density. A denser mixture has more grams in each cubic centimeter, so multiply.", `${num(avg, 4)} ÷ ${D} = ${num(avg / D)}`], [(w / 100) * cb * D, "left-one-out", "You left out the water. Its grams respond to the light too.", `${num(w / 100)} × ${num(cb)} × ${D} = ${num((w / 100) * cb * D)}`], [avg, "left-one-out", "You left out the density. This is what one gram contributes, not one cubic centimeter."]]
              : [[n * n - 1, "stopped-early", "That's n² − 1. Take the square root first, and then subtract the 1.", `${num(1 + 2 * l, 4)} ÷ ${num(1 - l, 4)} = ${num(n * n, 4)}`, `${num(n * n, 4)} − 1 = ${num(n * n - 1, 4)}`], [l, "stopped-early", "L is right, but it isn't n − 1. Turn it back into n with n² = (1 + 2 L)/(1 − L).", `${num(avg, 4)} × ${D} = ${num(l, 4)}`], [Math.sqrt(1 + 3 * l) - 1, "gas-rule", "3 L is N α, but n² is 1 + N α only in a gas. In a liquid the neighbors help.", `√(1 + 3 × ${num(l, 4)}) − 1 = ${num(Math.sqrt(1 + 3 * l) - 1, 4)}`], [Math.sqrt((1 + 2 * l) / (1 + l)) - 1, "wrong-way-round", "In the denominator L is subtracted, not added.", `${num(1 + 2 * l, 4)} ÷ ${num(1 + l, 4)} = ${num((1 + 2 * l) / (1 + l), 4)}`, `√${num((1 + 2 * l) / (1 + l), 4)} − 1 = ${num(Math.sqrt((1 + 2 * l) / (1 + l)) - 1)}`], [n, "stopped-early", "That's the index itself. The question asks only for the part above 1."]],
            solution: [`An average gram contributes ${num(1 - w / 100)} × 0.206 + ${num(w / 100)} × ${num(cb)} = ${num(avg, 4)}.`, `A cubic centimeter holds ${D} grams, so L = ${num(avg, 4)} × ${D} = ${num(l, 4)}.`, ...(ask ? ["That's (n² − 1)/(n² + 2), the quantity where contributions add up."] : [`n² = (1 + 2 L)/(1 − L) = ${num(1 + 2 * l, 4)} ÷ ${num(1 - l, 4)} = ${num(n * n, 4)}.`, `n = ${num(n, 4)}, so n − 1 = ${num(n - 1)}.`])],
            sense: ask ? `For pure water it's 0.206. This value corresponds to an index of ${num(n, 4)}.` : `For pure water n − 1 is 0.333. With this much ${b} the liquid bends light more, and the measured index agrees within a few thousandths.`,
            proof: () => { const all = ((100 - w) / 100) * D * 3 * 0.206 + (w / 100) * D * 3 * cb; return ask ? L(indexOf(all)) : indexOf(all) - 1; },
          });
        },
      ],
      3: [
        (r) => {
          const [b, cb, table, use] = r.pick(DISSOLVED.filter(([, x]) => Math.abs(x - 0.206) > 0.02)), [w, D] = r.pick(table), n = round(fromL((((100 - w) * 0.206 + w * cb) / 100) * D), 6), bottle = r.pick([200, 250, 400, 500, 750]), l = L(n), avg = l / D, share = (avg - 0.206) / (cb - 0.206), v = share * bottle;
          return calc(r, {
            question: `${capital(use)} is a mixture of ${b} and water. You measure an index of ${num(n, 6)} and a density of ${D} g/cm³. A gram of water contributes 0.206 and a gram of ${b} contributes ${num(cb)}. How many grams of ${b} are in a bottle that holds ${bottle} grams of it? Keep five digits along the way.`,
            value: v, unit: "g", hint: `Work out L = (n² − 1)/(n² + 2) and divide by the density. How far has that moved from water's 0.206 toward the ${num(cb)} of ${b}?`, why: `An average gram contributes ${num(l, 5)} ÷ ${D} = ${num(avg, 5)}. That's ${num(100 * share)} percent of the way from water to ${b}.`,
            wrong: [[(1 - share) * bottle, "wrong-way-round", `That's the water. The mixture is ${num(100 * share)} percent of the way toward ${b}.`, `${bottle} − ${num(v)} = ${num((1 - share) * bottle)} g`], [Math.abs(((l - 0.206) / (cb - 0.206)) * bottle), "left-one-out", "You left out the density. L belongs to a cubic centimeter, not to a gram.", `(${num(l, 5)} − 0.206) ÷ (${num(cb)} − 0.206) = ${num((l - 0.206) / (cb - 0.206))}`, `${num(Math.abs((l - 0.206) / (cb - 0.206)))} × ${bottle} = ${num(Math.abs(((l - 0.206) / (cb - 0.206)) * bottle))} g`], [(avg / cb) * bottle, "left-one-out", `You gave the ${b} credit for everything. The water contributes too.`, `${num(avg, 5)} ÷ ${num(cb)} = ${num(avg / cb)}`, `${num(avg / cb)} × ${bottle} = ${num((avg / cb) * bottle)} g`], [100 * share, "stopped-early", `That's the percentage. The bottle holds ${bottle} grams.`]],
            solution: [`n² = ${num(n * n, 5)}, so L = ${num(n * n - 1, 5)} ÷ ${num(n * n + 2, 5)} = ${num(l, 5)}.`, `Per gram that's ${num(l, 5)} ÷ ${D} = ${num(avg, 5)}.`, `Water alone contributes 0.206. The step from there to the mixture is ${num(avg - 0.206)}, and all the way to pure ${b} it would be ${num(cb - 0.206)}.`, `So the fraction is ${num(avg - 0.206)} ÷ ${num(cb - 0.206)} = ${num(share)}.`, `Out of ${bottle} grams, that's ${num(v)} g.`],
            sense: `So it's ${num(100 * share, 2)} percent ${b}. Garages, distilleries and factories test their liquids this way, with a single drop.`,
            proof: () => solve((x) => (indexOf(3 * (0.206 + (x / bottle) * (cb - 0.206)) * D) - n) * (cb > 0.206 ? 1 : -1), 0, bottle),
          });
        },
        (r) => {
          const who = r.pick(PEOPLE), [fruit, low, high] = r.pick([["grapes", 1355, 1372], ["apples", 1347, 1356], ["sugar beets", 1354, 1366], ["oranges", 1346, 1353], ["melons", 1344, 1353]] as const), n = r.int(low, high) / 1000, l = L(n), D = l / 0.206, v = ((D - 0.998) / 0.385) * 1000;
          return calc(r, {
            question: `${who} squeezes a drop of juice from ripe ${fruit} and reads an index of ${n}. Each gram contributes 0.206, sugar or water. A liter of water has a mass of 0.998 kg, and each gram of dissolved sugar makes a liter 0.385 grams heavier. How many grams of sugar are in a liter of the juice? Keep five digits along the way.`,
            value: v, unit: "g", hint: "Go from the index to L, and from L to the density. Then ask how much heavier a liter is than a liter of water.", why: `L is ${num(l, 5)}, so a liter has a mass of ${num(1000 * D, 6)} g, which is ${num(1000 * D - 998, 4)} g more than water. Each 0.385 g of that stands for a gram of sugar.`,
            wrong: [[1000 * D - 998, "stopped-early", "That's how much heavier the liter is. But sugar takes up room and pushes water out, so there's more sugar than that.", `${num(1000 * D, 6)} − 998 = ${num(1000 * D - 998, 4)}`], [(1000 * D - 998) * 0.385, "wrong-way-round", "You multiplied by 0.385. Each gram of sugar adds less than a gram, so there has to be more sugar than added mass.", `${num(1000 * D - 998, 4)} × 0.385 = ${num((1000 * D - 998) * 0.385)}`], [1000 * D, "stopped-early", "That's the mass of the whole liter, and most of it is water."]],
            solution: [`n² = ${num(n * n, 5)}, so L = ${num(n * n - 1, 5)} ÷ ${num(n * n + 2, 5)} = ${num(l, 5)}.`, `Each gram contributes 0.206, so a cubic centimeter holds ${num(l, 5)} ÷ 0.206 = ${num(D, 6)} g, and a liter holds ${num(1000 * D, 6)} g.`, `Water alone would be 998 g. The other ${num(1000 * D - 998, 4)} g come from the sugar.`, `Each gram of sugar adds 0.385 g, so there are ${num(1000 * D - 998, 4)} ÷ 0.385 = ${num(v)} g of it.`],
            sense: `A soft drink has about 110 grams per liter. ${v > 180 ? "Juice for making wine has 180 to 250." : "Fresh juice has around 100, and the juice of ripe grapes has twice as much."}`,
            proof: () => solve((x) => indexOf(3 * 0.206 * (0.998 + (0.385 * x) / 1000)) - n, 0, 1000),
          });
        },
      ],
    }),
  },
  {
    id: "fading", name: "An index with two parts",
    spot: "The question gives n₂, the second part of the index, or a thickness and the fraction of the light that's left.",
    teach: [
      "Lower a white plate into a slightly muddy lake. Half a meter down it's dimmer, at one meter it's dimmer still, and at some depth you can't see it anymore. If the first half meter takes away 30 percent of the light, the next one takes 30 percent of what's left, and so on. Each layer takes the same fraction, and n₂ tells you how large that fraction is.",
      "Let's measure depth in wavelengths. In each wavelength (as measured in air) the field fades by the factor e^(−2 π n₂). So with n₂ = 1 the wave is almost gone after a single wavelength, while with n₂ = 0.001 it lasts for a few hundred.",
      "What you see is the brightness, which is the field squared, so its exponent is twice as large: the brightness falls as e^(−4 π n₂ z/λ). When that exponent gets to 1, 37 percent is left, and that happens at the depth λ/(4 π n₂). At twice that depth 14 percent is left, and at three times it's 5 percent.",
      "Since λ is so tiny, even a small n₂ is a lot. For a meter of glass to look clear, n₂ has to be about a hundred-millionth or less.",
    ],
    see: {
      demo: { plot: "skin" },
      guess: "This shows a wave fading in copper. Set it to 450 hertz, and the readout says that it falls to a third in about 3.1 mm. (More exactly, that's 37 percent.) Now read the curve at 3.1, 6.2 and 9.3 mm. Will it be 37 percent and then nothing, or something else?",
      saw: "It's about 37, then 14, then 5 percent. Every 3.1 mm takes away the same fraction, never the same amount, and the curve gets close to zero without touching it. This graph shows the field. The brightness would be its square: 14 percent, then 2.",
    },
    plan: [
      "Decide whether it's about the field or the brightness. The exponent is 2 π n₂ z/λ for the field and 4 π n₂ z/λ for the brightness.",
      "Put z and λ in the same unit, and use the λ in air.",
      "Work out the exponent x. The fraction left is e^(−x).",
      "If you're given the fraction, go backward: x = −ln(fraction), and then solve for z or n₂.",
    ],
    say: {
      ask: "Why is a window clear when the ocean is dark a few hundred meters down? Water and glass are both clear, aren't they?",
      points: ["Each layer takes the same fraction of the light", "In clear things that fraction is tiny, but it isn't zero", "With many layers in a row, the fractions multiply", "So the thickness matters, not only the material"],
      model: "Nothing is perfectly clear. Every layer of water or glass takes a small fraction of the light that reaches it. A window is only a few millimeters thick, so the glass absorbs just a few percent. In the ocean the light goes through tens of thousands of times as much material, and what each layer lets through gets multiplied again and again. If 99 percent is left after one meter, only 37 percent is left after a hundred, and next to nothing after five hundred. So the thickness matters as much as the material.",
    },
    step: "An index with two parts",
    before: { lesson: "refractive-index", what: "how light fades layer by layer, and what the i in the index has to do with it" },
    make: oneOf({
      1: [
        (r) => {
          const [what, l, m, e, unit, per] = r.pick([["A clear plastic", r.pick([450, 500, 550, 600, 650]), r.pick([5, 6, 8, 9]), -7, "cm", 100], ["A yellow filter glass", r.pick([400, 420, 440, 460]), r.pick([2, 3, 4, 5]), -5, "mm", 1000], ["A gray sunglass lens", r.pick([500, 550, 600]), r.pick([2, 2.5, 3, 4]), -5, "mm", 1000], ["Water", r.pick([950, 980, 1000]), r.pick([2.5, 3, 3.5]), -6, "cm", 100], ["The glass of a green bottle", r.pick([400, 650, 700]), r.pick([3, 4, 5, 6]), -6, "cm", 100]] as const);
          const k = m * 10 ** e, z = ((l * 1e-9) / (4 * Math.PI * k)) * per, field = r.chance(0.25), v = field ? 2 * z : z, f = field ? 2 : 4;
          return calc(r, {
            question: `${what} has n₂ = ${num(k)} for light with a wavelength of ${num(l)} nm in air. At what depth, in ${unit === "cm" ? "centimeters" : "millimeters"}, has the ${field ? "field of the wave" : "brightness"} dropped to 37 percent?`,
            value: v, unit, hint: `The exponent ${f} π n₂ z/λ has to be 1. Convert λ to meters first.`, why: `z = λ/(${f} π n₂) = ${num(l * 1e-9)} ÷ ${num(f * Math.PI * k)} = ${num(v / per)} m.`,
            wrong: [[field ? z : 2 * z, "field-for-brightness", field ? "That's for the brightness. The exponent of the field is only half as big, so the field reaches twice as far." : "That's for the field. The brightness is its square, so it gets there at half the depth.", `${num(l * 1e-9)} ÷ ${num(((f === 4 ? 2 : 4)) * Math.PI * k)} = ${num((field ? z : 2 * z) / per)} m`], [f * Math.PI * v, "left-one-out", `You left out the ${f} π.`, `${num(l * 1e-9)} ÷ ${num(k)} = ${num((f * Math.PI * v) / per)} m`], [v / 10, "size-lost", `You lost a power of ten between nanometers and ${unit}.`]],
            solution: [`The ${field ? "field" : "brightness"} falls as e^(−${f} π n₂ z/λ). At 37 percent the exponent is 1.`, `So z = λ/(${f} π n₂). Here λ = ${num(l * 1e-9)} m, and ${f} π n₂ = ${num(f * Math.PI)} × ${num(k)} = ${num(f * Math.PI * k)}.`, `z = ${num(l * 1e-9)} ÷ ${num(f * Math.PI * k)} = ${num(v / per)} m, which is ${num(v)} ${unit}.`],
            sense: `That's ${num(v / per / (l * 1e-9), 2)} wavelengths. Even with such a tiny n₂, the light doesn't get far.`,
            proof: () => { const step = v / per / 500; let left = 1, z0 = 0; while (left > Math.exp(-1)) { left *= (1 - (2 * Math.PI * k * step) / (l * 1e-9) / 20) ** (field ? 20 : 40); z0 += step; } return z0 * per; },
          });
        },
        (r) => {
          const [what, unit, d] = r.pick([["murky lake water", "meters", r.pick([1.5, 2, 3])], ["a tinted plastic", "millimeters", r.pick([2, 3, 4, 5])], ["clear ice from a glacier", "meters", r.pick([4, 5, 10])], ["a colored glass", "millimeters", r.pick([3, 6, 8])], ["very clear sea water", "meters", r.pick([20, 25, 40])]] as const), k = r.pick([2, 3, 4]), v = 100 * Math.exp(-k), who = r.pick(PEOPLE);
          return calc(r, {
            question: `In ${what} the brightness drops to 37 percent after ${d} ${unit}. ${who} measures it at ${num(k * d)} ${unit}. What percent of the brightness is left there?`,
            value: v, unit: "%", hint: `How many times does ${d} go into ${num(k * d)}? Each time, 37 percent of what was there is left.`, why: `${num(k * d)} is ${k} times ${d}: ${Array(k).fill("0.368").join(" × ")} = ${num(v / 100)}.`,
            wrong: [[0, "equal-bites", "You took away 63 percent again. But the next layer can only take a fraction of the 37 percent that's left.", `100 − ${k} × 63 is below zero`], [37 / k, "grows-evenly", `You divided by ${k}. But light doesn't fade in proportion to the depth. It fades by the same factor each time.`, `37 ÷ ${k} = ${num(37 / k)}`], [100 * Math.exp(-k / 2), "field-for-brightness", "That's what is left of the field. The exponent of the brightness is twice as big."], [100 * Math.exp(-2 * k), "field-for-brightness", "You squared it once more. The 37 percent is already about brightness.", `${num(v)} percent, squared, is ${num(100 * Math.exp(-2 * k))} percent`]],
            solution: [`The first ${d} ${unit} leave 37 percent.`, `The next ${d} ${unit} leave 37 percent of that: 0.37 × 0.37 = 0.14.`, `There are ${k} layers like that. With one more digit, ${Array(k).fill("0.368").join(" × ")} = ${num(v / 100)}, or ${num(v)} percent.`],
            sense: "It's small, but it isn't zero. A camera with a long exposure would still pick something up there.",
            proof: () => 100 * layers(k),
          });
        },
      ],
      2: [
        (r) => {
          const [what, l, k, zs, unit, per] = r.pick([["A stack of window panes", 600, 3e-7, [4, 8, 12, 20], "cm", 100], ["Sea water", 650, 2e-8, [1, 2, 3, 4, 5], "m", 1], ["A block of acrylic for an aquarium", 550, 2e-8, [30, 60, 90], "cm", 100], ["A brown bottle", 450, 6e-6, [3, 4, 5, 6], "mm", 1000], ["A film of silver", 600, 4, [10, 15, 20, 30], "nm", 1e9], ["A film of gold", 650, 3.3, [10, 15, 20, 30], "nm", 1e9], ["A sunglass lens", 550, 2.4e-5, [1.5, 2, 2.5, 3], "mm", 1000]] as const);
          const z = r.pick(zs as readonly number[]), L0 = r.pick([l - 20, l, l + 20]), x = (4 * Math.PI * k * z) / per / (L0 * 1e-9), v = 100 * Math.exp(-x);
          if (v < 1 || v > 85) return null;
          return calc(r, {
            question: `${what} has n₂ = ${num(k)} for light with a wavelength of ${L0} nm in air. Of the brightness that gets in, what percent is left after ${z} ${unit}?`,
            value: v, unit: "%", hint: "The exponent is 4 π n₂ z/λ, with both lengths in meters. Then use the e^x key with a minus sign.", why: `The exponent is ${num(x)}, and e^(−${num(x)}) = ${num(v / 100)}.`,
            wrong: [[100 * Math.exp(-x / 2), "field-for-brightness", "That's what is left of the field. The brightness is its square.", `2 π n₂ z/λ = ${num(x / 2)}`, `e^(−${num(x / 2)}) = ${num(Math.exp(-x / 2))}`], [100 * (1 - x), "equal-bites", "You subtracted the exponent, as if the light faded in equal steps. Each layer takes a fraction of what's left.", `1 − ${num(x)} = ${num(1 - x)}`], [100 - v, "stopped-early", "That's the part that gets absorbed. The question asks for what's left.", `100 − ${num(v)} = ${num(100 - v)}`], [100 * Math.exp(-x / Math.PI / 4), "left-one-out", "You left out the 4 π in the exponent.", `n₂ z/λ = ${num(x / Math.PI / 4)}`, `e^(−${num(x / Math.PI / 4)}) = ${num(Math.exp(-x / Math.PI / 4))}`]],
            solution: [`Put both lengths in meters: z = ${num(z / per)} and λ = ${num(L0 * 1e-9)}.`, `The exponent is 4 π n₂ z/λ = 12.57 × ${num(k)} × ${num(z / per)} ÷ ${num(L0 * 1e-9)} = ${num(x)}.`, `The fraction left is e^(−${num(x)}) = ${num(v / 100)}, or ${num(v)} percent.`],
            sense: k > 1 ? "A few tens of nanometers of metal are enough to stop most of the light. That's thousands of times thinner than a hair." : `At ${num(z / x)} ${unit}, 37 percent would be left. ${x < 1 ? "We're not that deep, so there's more left." : "We're deeper than that, so there's less left."}`,
            proof: () => 100 * layers(x),
          });
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, s, k] = r.pick([["sheet of tinted plastic", 0.8, 3], ["sheet of tinted plastic", 0.7, 2], ["pane of smoked glass", 0.6, 2], ["gray camera filter", 0.5, 3], ["gray camera filter", 0.5, 4], ["pane of tinted glass", 0.75, 3], ["sheet of welding glass", 0.1, 2], ["sheet of welding glass", 0.2, 3], ["sheet of colored foil", 0.65, 3], ["sheet of colored foil", 0.85, 4]] as const), v = 100 * s ** k;
          return calc(r, {
            question: `Ignore reflections. A ${thing} lets ${num(100 * s)} percent of the light through, and ${who} stacks ${k} of them. What percent gets through ${k === 2 ? "both" : `all ${k}`}?`,
            value: v, unit: "%", hint: "Each layer takes the same fraction of what reaches it.", why: `${Array(k).fill(num(s)).join(" × ")} = ${num(v / 100)}.`,
            wrong: [[Math.max(0, 100 - k * (100 - 100 * s)), "equal-bites", `You took away ${num(100 - 100 * s)} percent each time. But the second layer only gets what the first one has left.`, `100 − ${k} × ${num(100 - 100 * s)} ${k * (1 - s) > 1 ? "is below zero, so nothing would be left" : `= ${num(100 - k * (100 - 100 * s))}`}`], [(100 * s) / k, "grows-evenly", `You divided by ${k}. But each layer multiplies the light by ${num(s)}.`, `${num(100 * s)} ÷ ${k} = ${num((100 * s) / k)}`], [100 - v, "stopped-early", "That's what gets absorbed, not what gets through.", `100 − ${num(v)} = ${num(100 - v)}`], [100 * s ** (2 * k), "field-for-brightness", "You squared it once more. The percentage is already about brightness."]],
            solution: [`The first one lets ${num(s)} of the light through.`, `The second one gets only that much, and lets ${num(s)} of it through, which is ${num(s * s)}.`, ...(k > 2 ? [`After ${k} of them, we've multiplied by ${num(s)} a total of ${k} times: ${num(v / 100)}.`] : []), `That's ${num(v)} percent.`],
            sense: "It's less than one alone lets through, and it never quite gets to nothing.",
            proof: () => 100 * layers(-Math.log(s) * k),
          });
        },
      ],
      3: [
        (r) => {
          const [what, z, unit, per, l] = r.pick([["A block of plastic", r.pick([5, 10, 20]), "cm", 100, r.pick([500, 550, 600])], ["A glass rod", r.pick([20, 30, 50]), "cm", 100, r.pick([550, 600, 650])], ["A tube filled with pond water", r.pick([1, 2, 4]), "m", 1, r.pick([450, 550, 650])], ["A piece of dyed glass", r.pick([2, 3, 5]), "mm", 1000, r.pick([450, 550, 650])], ["A glass fiber", r.pick([5, 10, 20]), "km", 0.001, r.pick([1300, 1550])]] as const), s = r.pick([20, 25, 30, 40, 50, 60, 70, 75, 80]), x = -Math.log(s / 100), k = (x * l * 1e-9) / (4 * Math.PI * (z / per));
          return calc(r, {
            question: `${what}, ${z} ${unit} ${unit === "mm" ? "thick" : "long"}, lets through ${s} percent of the light that gets in. The wavelength in air is ${num(l)} nm. How large is n₂?`,
            value: k, unit: "", hint: "First find the exponent: x = −ln(fraction left). Then 4 π n₂ z/λ = x.", why: `−ln ${num(s / 100)} = ${num(x)}, and n₂ = ${num(x)} × λ/(4 π z).`,
            wrong: [[2 * k, "field-for-brightness", "You used the exponent of the field, 2 π n₂ z/λ. A percentage of the light is about brightness.", `${num(x, 4)} × ${num(l * 1e-9)} ÷ (6.283 × ${num(z / per)}) = ${num(2 * k)}`], [((1 - s / 100) / x) * k, "equal-bites", `You put in the ${100 - s} percent that's missing. The exponent is −ln of what's left.`, `${num(1 - s / 100)} × ${num(l * 1e-9)} ÷ (12.57 × ${num(z / per)}) = ${num(((1 - s / 100) / x) * k)}`], [k * 4 * Math.PI, "left-one-out", "You left out the 4 π.", `${num(x, 4)} × ${num(l * 1e-9)} ÷ ${num(z / per)} = ${num(k * 4 * Math.PI)}`], [k / 1000, "size-lost", "You lost three powers of ten when you converted the lengths to meters."]],
            solution: [`The fraction left is e^(−x) = ${num(s / 100)}, so x = −ln ${num(s / 100)} = ${num(x, 4)}.`, "That's the exponent 4 π n₂ z/λ, so n₂ = x λ/(4 π z).", `n₂ = ${num(x, 4)} × ${num(l * 1e-9)} ÷ (12.57 × ${num(z / per)}) = ${num(k)}.`],
            sense: k < 1e-10 ? "It's incredibly small, as it has to be. No other solid is as clear as the glass in these fibers." : k < 1e-6 ? "That's less than a millionth. You'd call this clear when it's thin, and see its color when it's thick." : "That's more than a millionth, so this is a tinted material.",
            proof: () => solve((t) => layers((4 * Math.PI * t * (z / per)) / (l * 1e-9), 3000) - s / 100, 0, (5 * l * 1e-9 * per) / z),
          }, true);
        },
        (r) => {
          const [[a, da], [b, db]] = r.pick([[["Red light", 3], ["blue", 50]], [["Red light", 3], ["green", 18]], [["Orange light", 4.5], ["blue", 50]], [["Deep red light", 1.6], ["green", 18]], [["Yellow light", 10], ["blue", 50]]] as const), z = r.pick([2, 3, 4, 5, 6, 8, 10]), x = z / da - z / db, v = Math.exp(x), place = r.pick(["beside a coral reef", "in a very clear lake", "in a deep pool", "next to a sunken ship", "in a bay with very clear water"]);
          if (v > 400) return null;
          return calc(r, {
            question: `A diver is ${z} meters down ${place}. In this water ${a.toLowerCase()} drops to 37 percent after ${da} meters, but ${b} light only after ${db} meters. At the surface both were equally bright. How many times brighter than the ${a.toLowerCase()} is the ${b} light down there?`,
            value: v, unit: "times", hint: "Work out e^(−z/d) for each color, with its own d. Then divide.", why: `${b === "blue" ? "Blue" : "Green"} light is down to e^(−${num(z / db)}) = ${num(Math.exp(-z / db))}, and ${a.toLowerCase()} is down to e^(−${num(z / da)}) = ${num(Math.exp(-z / da))}.`,
            wrong: [[db / da, "grows-evenly", "That compares the two depths. But the ratio of the brightnesses changes with every meter.", `${db} ÷ ${da} = ${num(db / da)}`], [x, "stopped-early", "That's the difference between the two exponents. You still have to put it into e^x.", `${num(z / da)} − ${num(z / db)} = ${num(x)}`], [Math.exp(x / 2), "field-for-brightness", "That's the ratio of the two fields. The brightness goes as their squares."], [1 / v, "wrong-way-round", `That's upside down. It says how bright the ${a.toLowerCase()} is compared with the ${b}.`, `${num(Math.exp(-z / da))} ÷ ${num(Math.exp(-z / db))} = ${num(1 / v)}`]],
            solution: [`${a}: ${z} ÷ ${da} = ${num(z / da)}, so e^(−${num(z / da)}) = ${num(Math.exp(-z / da))} is left.`, `The ${b} light: ${z} ÷ ${db} = ${num(z / db)}, so e^(−${num(z / db)}) = ${num(Math.exp(-z / db))} is left.`, `${num(Math.exp(-z / db))} ÷ ${num(Math.exp(-z / da))} = ${num(v)}.`],
            sense: "That's why everything looks blue or green in underwater photos, and why divers bring a lamp to see the reds.",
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
      "Hold a ball between two springs and pull it 1 cm to the side. The springs pull it back with, say, 3 newtons. Now a friend always pushes the ball farther in the direction it has gone, with 1 newton for each centimeter. That leaves only 2 newtons pulling it back. To the ball it's as if the springs had become softer, and on a softer spring it swings more slowly.",
      "In a crowded material the neighbors are that friend. When light shifts all the electrons to the right, the shifted neighbors pull each electron even farther to the right. The more crowded it is, the more help there is, and the lower the natural frequency gets.",
      "In numbers, the square of the frequency drops from ω₀² to ω₀² − Q/3. Let S be N α for slow light, which is Q/ω₀². Then the new resonance is at ω₀ √(1 − S/3). With S = 0.6 that's √0.8, about 0.89 of the old frequency. A lower frequency means a longer wavelength, so the absorbed color moves toward the red.",
      "And why does a sharp line turn into a broad band? In a liquid no two molecules have quite the same neighbors, and the neighbors keep changing. So each molecule is shifted by a slightly different amount, and all those lines blur into one wide band.",
    ],
    see: {
      demo: { plot: "crowded" },
      guess: "Set the crowding to 0.5 and the drag to 0.1. The peak of the fading curve shows which frequency gets absorbed, and 1 on the scale is the natural frequency of a lone atom. Will the peak be to the left or the right of 1? And where will it go when you raise the crowding to 1.5?",
      saw: "It's to the left of 1, at about 0.94, and at a crowding of 1.5 it has slid down to about 0.73. The peak also grows from 1.7 to 3.5 and gets broader. (The readout gives the new natural frequency itself, 0.91 and 0.71. With drag, the top of the fading curve is a little above it.) Far to the left hardly anything fades, so there the material is clear, as water is for visible light.",
    },
    plan: [
      "Find S, which is N α for slow light. It goes up with the density.",
      "The new frequency is the old one times √(1 − S/3).",
      "For the wavelength it's the other way around: divide by √(1 − S/3), so it gets longer.",
      "Check the direction: more crowding, softer spring, lower frequency, toward the red.",
    ],
    say: {
      ask: "Why does a dye change color a little when you go from a thin solution to a thick layer of the solid dye?",
      points: ["In the solid the molecules are close together", "Shaking neighbors help each other along", "That acts like a softer spring, so the resonance moves to a lower frequency", "Different neighbors give different shifts, so the line gets broader"],
      model: "In the thin solution each dye molecule shakes alone. In the solid it has neighbors that shake too, and they push it farther in the direction it's already going. That acts like a softer spring, so its natural frequency goes down and it absorbs light of a longer wavelength. And since the neighbors aren't arranged the same way everywhere, each molecule is shifted by a slightly different amount, so the sharp line spreads into a band.",
    },
    step: "What crowding does to a resonance",
    before: { lesson: "resonance", what: "why a weight on a spring has a natural frequency, and what happens when you push near it" },
    make: oneOf({
      1: [
        (r) => {
          const S = round(r.int(6, 30) * 0.05, 3), v = Math.sqrt(1 - S / 3), what = r.pick(["a liquid", "a crystal", "a solid dye", "a frozen gas"]);
          return calc(r, {
            question: `A lone atom has the natural frequency ω₀. In ${what} made of these atoms, N α is ${num(S)} for slow light. Where is the resonance now, as a fraction of ω₀?`,
            value: v, unit: "", hint: "ω₀² becomes ω₀² × (1 − N α/3). Don't forget the square root.", why: `1 − ${num(S)} ÷ 3 = ${num(1 - S / 3)}, and the square root of that is ${num(v)}.`,
            wrong: [[Math.sqrt(1 + S / 3), "wrong-way-round", "The neighbors help the electron along. That makes its spring softer, so its natural frequency goes down, not up.", `√(1 + ${num(S / 3)}) = ${num(Math.sqrt(1 + S / 3))}`], [1 - S / 3, "stopped-early", "That's for the square of the frequency. Take the square root.", `1 − ${num(S / 3)} = ${num(1 - S / 3)}`], [S < 1 ? Math.sqrt(1 - S) : NaN, "left-one-out", "You left out the 3. The neighbors give back only a third of the response.", `√(1 − ${num(S)}) = ${num(Math.sqrt(Math.abs(1 - S)))}`], [1, "gas-rule", "That's true in a gas. Here the neighbors are close and pull along."]],
            solution: ["The neighbors cancel part of the pull back to the center, so ω₀² becomes ω₀² − Q/3.", `For slow light N α is Q/ω₀², so the new square is ω₀² × (1 − ${num(S)} ÷ 3) = ${num(1 - S / 3)} ω₀².`, `The square root of ${num(1 - S / 3)} is ${num(v)}, so the resonance is at ${num(v)} ω₀.`],
            sense: "It's below 1, as it has to be, because the help makes the spring softer.",
            proof: () => peak(S),
          });
        },
        (r) => {
          const S = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2]), l = 5 * r.int(18, 44), name = r.pick(["A gas", "The vapor of a clear liquid", "A thin vapor", "A gas in a glass tube"]);
          const longer = `At a wavelength longer than ${l} nm, and over a broad band`, shorter = `At a wavelength shorter than ${l} nm, and over a broad band`;
          return told(
            `${name} absorbs a narrow line of ultraviolet light at ${l} nm. It's compressed and cooled until it's a liquid with N α = ${num(S)} for slow light. Where does the liquid absorb most?`,
            [longer, `The neighbors soften the spring. The natural frequency gets ${num(1 / Math.sqrt(1 - S / 3))} times lower, so the wavelength gets longer.`],
            [[shorter, "That would take a stiffer spring. But the shaking neighbors push each electron farther in the direction it's going.", "wrong-way-round"], [`Still at ${l} nm, since the molecules are the same`, "They are the same, but now each one feels its neighbors as well as the light.", "gas-rule"], ["Hardly anywhere, because a cold liquid absorbs less", "Cold doesn't stop the electrons, and in a liquid there are far more of them in each centimeter.", "standing-cause"]],
            ["In a gas each molecule has only its own spring, so the line is sharp.", "In the liquid the shaking neighbors push along, and that acts like a softer spring.", `The frequency drops to √(1 − ${num(S)} ÷ 3) = ${num(Math.sqrt(1 - S / 3))} of what it was, and a lower frequency means a longer wavelength.`, "Every molecule has slightly different neighbors, so the line spreads into a band."],
            `It should be near ${num(l / Math.sqrt(1 - S / 3))} nm. That's still ultraviolet, which is why a liquid like this looks clear.`,
            () => (l / peak(S) > l ? longer : shorter),
          );
        },
      ],
      2: [
        (r) => {
          const [name, low, high] = r.pick([["A gas", 16, 40], ["A vapor", 24, 56], ["A dye, diluted in a clear liquid,", 84, 112], ["A gas of small molecules", 16, 30]] as const), S = round(r.int(6, low > 80 ? 14 : 26) * 0.05, 3), l = 5 * r.int(low, high), k = Math.sqrt(1 - S / 3), v = l / k;
          return calc(r, {
            question: `${name} absorbs most strongly at ${l} nm. As a solid it has N α = ${num(S)} for slow light. At which wavelength does the solid absorb most?`,
            value: v, unit: "nm", hint: "The frequency drops to √(1 − N α/3) of what it was. What does that do to the wavelength?", why: `The frequency drops to √${num(1 - S / 3)} = ${num(k)} of what it was, so the wavelength grows: ${l} ÷ ${num(k)} = ${num(v)} nm.`,
            wrong: [[l * k, "wrong-way-round", "The frequency goes down, so the wavelength has to go up. You made it shorter.", `${l} × ${num(k)} = ${num(l * k)} nm`], [l / (k * k), "stopped-early", "1 − N α/3 is for the square of the frequency. Take the square root first.", `${l} ÷ ${num(k * k)} = ${num(l / (k * k))} nm`], [l, "gas-rule", "That's the lone molecule. In the solid the neighbors shake too, and that shifts it."], [S < 0.95 ? l / Math.sqrt(1 - S) : NaN, "left-one-out", "You left out the 3. Only a third of the response comes back from the neighbors.", `${l} ÷ √(1 − ${num(S)}) = ${num(l / Math.sqrt(Math.abs(1 - S) + 1e-9))} nm`]],
            solution: [`The square of the frequency drops to 1 − ${num(S)} ÷ 3 = ${num(1 - S / 3)} of what it was.`, `So the frequency drops to √${num(1 - S / 3)} = ${num(k)} of what it was.`, `Frequency times wavelength is always c, so the wavelength grows by the same factor: ${l} ÷ ${num(k)} = ${num(v)} nm.`],
            sense: `It moved toward the red by ${num(v - l)} nm. ${v < 380 ? "That's still ultraviolet." : l > 380 ? "So the solid dye has a different color from the thin solution." : "That's in the visible range now, so the solid looks colored."}`,
            proof: () => l / peak(S),
          });
        },
        (r) => {
          const S = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]), k = r.pick([2, 3, 4, 5, 6, 8]), v = Math.sqrt(1 - (S * k) / 3), what = r.pick(["A gas under high pressure", "A very dense gas", "A gas in a strong steel bottle"]);
          if (S * k > 1.3) return null;
          return calc(r, {
            question: `${what} has N α = ${num(S)} for slow light. It's squeezed to ${k} times the density. At what fraction of the lone molecule's frequency does it absorb now?`,
            value: v, unit: "", hint: `N α counts molecules, so it also goes up ${k} times. Then use √(1 − N α/3).`, why: `N α becomes ${num(S * k)}, and √(1 − ${num(S * k)} ÷ 3) = ${num(v)}.`,
            wrong: [[Math.sqrt(1 + (S * k) / 3), "wrong-way-round", "More neighbors make the spring softer, not stiffer.", `√(1 + ${num((S * k) / 3)}) = ${num(Math.sqrt(1 + (S * k) / 3))}`], [Math.sqrt(1 - S / 3) / k, "grows-evenly", `You divided the frequency by ${k}. But it doesn't change in proportion to the density. Only its square drops, to 1 − N α/3.`, `${num(Math.sqrt(1 - S / 3))} ÷ ${k} = ${num(Math.sqrt(1 - S / 3) / k)}`], [Math.sqrt(1 - S / 3), "left-one-out", "That's before the squeezing. N α has gone up since then.", `√(1 − ${num(S / 3)}) = ${num(Math.sqrt(1 - S / 3))}`], [1 - (S * k) / 3, "stopped-early", "That's for the square of the frequency. Take the square root."]],
            solution: [`There are ${k} times as many molecules in each cubic meter, so N α = ${k} × ${num(S)} = ${num(S * k)}.`, `The square of the frequency drops to 1 − ${num(S * k)} ÷ 3 = ${num(1 - (S * k) / 3)} of the lone molecule's.`, `So the frequency drops to √${num(1 - (S * k) / 3)} = ${num(v)}.`],
            sense: "It's lower than before the squeezing, but still far from zero.",
            proof: () => peak(S * k),
          });
        },
      ],
      3: [
        (r) => {
          const n = r.pick([1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7]), l = 5 * r.int(18, 40), l0 = L(n), k = Math.sqrt(1 - l0), v = l / k;
          return calc(r, {
            question: `A gas absorbs one narrow line, at ${l} nm. As a clear solid it has an index of ${n} for slow light, and its atoms have only this one resonance. Using nothing but the index, find the wavelength where the solid absorbs.`,
            value: v, unit: "nm", hint: "3 (n² − 1)/(n² + 2) is N α for slow light. Put it into √(1 − N α/3) and see what cancels.", why: `N α/3 is (n² − 1)/(n² + 2) = ${num(l0)}. The frequency drops to √(1 − ${num(l0)}) = ${num(k)} of what it was, and ${l} ÷ ${num(k)} = ${num(v)} nm.`,
            wrong: [[l / Math.sqrt(1 - (n * n - 1) / 3), "gas-rule", "You used n² − 1 as N α. In a solid part of it comes from the neighbors.", `N α = ${num(n * n - 1)}`, `${l} ÷ √(1 − ${num((n * n - 1) / 3)}) = ${num(l / Math.sqrt(1 - (n * n - 1) / 3))} nm`], [l * k, "wrong-way-round", "The frequency goes down, so the wavelength gets longer, not shorter.", `${l} × ${num(k)} = ${num(l * k)} nm`], [l, "gas-rule", "That's the lone atom. In the solid the neighbors shift it."], [l / (k * k), "stopped-early", "You used the square of the frequency. Take the square root first.", `${l} ÷ ${num(k * k)} = ${num(l / (k * k))} nm`], [n * l, "standing-cause", "The index tells you how much the wave is slowed. What moves the resonance is the push of the neighbors.", `${n} × ${l} = ${num(n * l)} nm`]],
            solution: [`From the index, (n² − 1)/(n² + 2) = ${num(n * n - 1)} ÷ ${num(n * n + 2)} = ${num(l0)}. That's a third of N α.`, `With crowding, the resonance is at √(1 − N α/3), so at √(1 − ${num(l0)}) = ${num(k)} of the old frequency.`, `The wavelength grows by the same factor: ${l} ÷ ${num(k)} = ${num(v)} nm.`],
            sense: "How strongly a solid bends slow light and how far its absorption has shifted don't seem to have anything to do with each other. But both come from the same crowding.",
            proof: () => l / peak(solve((a) => indexOf(a) - n, 0, 2.5)),
          });
        },
        (r) => {
          const S = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), x = r.pick([0.4, 0.5, 0.6, 0.7]), d = 1 - S / 3 - x * x, n2 = 1 + S / d, n = Math.sqrt(n2), alone = Math.sqrt(1 + S / (1 - x * x));
          if (d < 0.15 || n > 1.8 || alone > 0.94 * n) return null;
          return calc(r, {
            question: `In a clear liquid N α is ${num(S)} for slow light. A beam oscillates at ${x} times the natural frequency of a lone molecule, and drag doesn't matter there. What index does the beam see?`,
            value: n, unit: "", hint: "n² = 1 + Q/(ω₀² − Q/3 − ω²). Measure everything in units of ω₀². Then Q is N α for slow light, and ω² is the square of the number you're given.", why: `In units of ω₀² the denominator is 1 − ${num(S / 3)} − ${num(x * x)} = ${num(d)}, so n² = 1 + ${num(S)} ÷ ${num(d)} = ${num(n2, 4)}.`,
            wrong: [[alone, "gas-rule", "The neighbors are missing. They lower the resonance, so the beam is closer to it than you thought.", `1 + ${num(S)} ÷ ${num(1 - x * x)} = ${num(alone * alone, 4)}`, `√${num(alone * alone, 4)} = ${num(alone, 4)}`], [n2, "stopped-early", "That's n². You still have to take the square root."], [Math.sqrt(1 + S / (1 - S / 3)), "left-one-out", `That's the index for very slow light. This beam is at ${x} of the natural frequency, which makes the electrons respond more.`, `1 + ${num(S)} ÷ ${num(1 - S / 3)} = ${num(1 + S / (1 - S / 3), 4)}`, `√${num(1 + S / (1 - S / 3), 4)} = ${num(Math.sqrt(1 + S / (1 - S / 3)), 4)}`], [Math.sqrt(1 + S / (1 + S / 3 - x * x)), "wrong-way-round", "The neighbors' third is subtracted in the denominator, not added, because they soften the spring.", `1 + ${num(S)} ÷ ${num(1 + S / 3 - x * x)} = ${num(1 + S / (1 + S / 3 - x * x), 4)}`, `√${num(1 + S / (1 + S / 3 - x * x), 4)} = ${num(Math.sqrt(1 + S / (1 + S / 3 - x * x)), 4)}`]],
            solution: ["Measure all the squares of frequencies in units of ω₀². Then Q is N α for slow light.", `With the neighbors, ω₀² turns into 1 − ${num(S)} ÷ 3 = ${num(1 - S / 3)}. The beam takes away ${x}² = ${num(x * x)}, which leaves ${num(d)} in the denominator.`, `n² = 1 + ${num(S)} ÷ ${num(d)} = ${num(n2, 4)}.`, `n = ${num(n, 4)}.`],
            sense: `For very slow light it's ${num(Math.sqrt(1 + S / (1 - S / 3)), 4)}. Closer to the resonance the index is higher, and that's why blue light bends more than red.`,
            proof: () => { let p = 0; for (let i = 0; i < 6000; i++) p = (S / (1 - x * x)) * (1 + p / 3); return Math.sqrt(1 + p); },
          });
        },
      ],
    }),
  },
  {
    id: "slow-or-fast", name: "Slow or fast, compared with what?",
    spot: "A wave meets a metal, and you have to say what the metal does with it. The numbers in the question are rates: 1/τ, ω and ω_p.",
    teach: [
      "Imagine walking through a crowd while someone calls \"left\" and \"right\" in turn. If the calls come once a minute, you bump into fifty people between two calls, so you never really get going and just drift along. If the calls come ten times a second, you hardly touch anyone between them. Then the crowd doesn't matter, and only your own weight decides how far you get.",
      "That's life for a free electron in a metal. The calls are the wave, ω, and the bumps are the hits, 1/τ, about 40 trillion a second in copper. If ω is much smaller than that, the electron drifts, the metal conducts as it does for a battery, and the wave gets only skin deep. If ω is much larger, the hits hardly count.",
      "For fast waves a second rate takes over. ω_p tells you how fast the cloud of electrons can move to cancel a field. Below ω_p it cancels the wave and the light goes back, so the metal is a mirror. Above ω_p the electrons can't keep up, and the wave goes through.",
      "So there are always two comparisons to make, and what seems fast to us doesn't matter. Radar, at 10 billion cycles a second, is slow for copper.",
    ],
    plan: [
      "Write down ω of the wave. If you have hertz, multiply by 2π. If you have a wavelength, use ω = 2π c/λ.",
      "Compare it with the hits, 1/τ. If it's much smaller, the wave is slow and gets only skin deep.",
      "If it's larger, compare it with ω_p. Below that it's sent back, and above it goes through.",
      "Look at the powers of ten first, because they usually settle it.",
    ],
    say: {
      ask: "Is a microwave fast or slow? A friend says it's very fast, with billions of cycles a second.",
      points: ["Fast doesn't mean anything without a second number", "For an electron in a metal, compare with the hits", "In copper there are thousands of hits during one cycle", "So for the metal it's slow, while visible light is fast"],
      model: "It depends on what you compare it with. For us it's very fast. But an electron in copper gets hit about 40 trillion times a second, so it's hit thousands of times during one cycle of a microwave. All it does is drift back and forth, as if you kept switching the poles of a battery. So for copper a microwave is slow. Visible light goes through many cycles between two hits, so it's fast.",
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
            `${capital(wave)} has ω = ${num(w)} radians per second and falls on a piece of ${name}. An electron in there gets hit ${num(hits)} times a second, and ω_p is ${num(wp)}. What kind of wave is it for ${name}?`,
            [kind, why[kind]], KINDS.filter((x) => x !== kind).map((x) => [x, x === SLOW ? (k > 4 ? `An electron gets to swing freely between hits, because ω is ${num(k, 2)} times their rate.` : "") : x === MID ? (k < 1 ? `An electron gets hit ${num(1 / k, 2)} times while the wave goes through one radian. So for the electron this wave is slow, however fast it seems to us.` : `Being faster than the hits is only the first comparison. It's also ${num(up, 2)} times above ω_p.`) : `It's ${num(1 / up, 2)} times below ω_p, so the electrons easily keep up and cancel it.`, (x === MID ? "wrong-yardstick" : x === SLOW && k < 1000 ? "wrong-yardstick" : "size-lost")] as [string, string, string]),
            [`First the hits: compare ${num(w)} with ${num(hits)}. ${k > 1 ? "ω is larger, so the wave is fast, and the hits hardly matter." : "ω is far smaller, so an electron gets hit many times during each swing."}`, ...(k > 1 ? [`Then ω_p: compare ${num(w)} with ${num(wp)}. ω is ${up < 1 ? "smaller, so the electrons can still cancel the wave." : "larger, so the electrons can't keep up."}`] : ["That already settles it. For a wave this slow, ω_p doesn't matter."]), why[kind]],
            kind === SLOW ? "This is how a metal box keeps radio waves out." : kind === MID ? "This is why metals shine, in infrared just as in visible light." : "This is why you can take X-ray pictures of metal parts.",
            () => kindOf(N * 1e28, 1 / hits, w),
          );
        },
        (r) => {
          const [name, N, sigma] = r.pick(METALS), t = round(1 / ratesOf(N, sigma)[0], 2), [wave, f, fast] = r.pick([["red light", 4.6e14, true], ["green light", 5.6e14, true], ["violet light", 7.5e14, true], ["infrared light from a remote control", 3.2e14, true], ["the wave in a microwave oven", 2.45e9, false], ["the radar of a car", 7.7e10, false], ["the signal of a phone", 1.8e9, false], ["the signal of an FM station", 1e8, false]] as const), v = fast ? f * t : 1 / (f * t);
          if (v < 1.2) return null;
          return calc(r, {
            question: fast ? `In ${name} an electron gets hit once every ${num(t)} seconds on average. How many times does ${wave}, at ${num(f)} hertz, swing between two hits?` : `In ${name} an electron gets hit once every ${num(t)} seconds on average. How many times is it hit during one swing of ${wave}, at ${num(f)} hertz?`,
            value: v, unit: "times", hint: "Hertz count the swings in one second. How long does one swing take?", why: fast ? `There are ${num(f)} swings each second, so in ${num(t)} seconds there are ${num(v)}.` : `One swing takes 1 ÷ ${num(f)} = ${num(1 / f)} s. That's ${num(v)} times ${num(t)} s.`,
            wrong: [[fast ? v * 2 * Math.PI : v / (2 * Math.PI), "hertz-or-radians", "You used ω, which counts radians. One swing is 6.28 of them.", `${num(v)} ${fast ? "×" : "÷"} 6.283 = ${num(fast ? v * 2 * Math.PI : v / (2 * Math.PI))}`], [1 / v, "wrong-way-round", fast ? "That's upside down. It's the number of hits in one swing." : "That's upside down. It's the number of swings between two hits.", `1 ÷ ${num(v)} = ${num(1 / v)}`], [v / 1000, "size-lost", "You lost three powers of ten."]],
            solution: fast ? [`In one second there are ${num(f)} swings.`, `In ${num(t)} seconds there are ${num(f)} × ${num(t)} = ${num(v)} of them.`] : [`One swing takes 1 ÷ ${num(f)} = ${num(1 / f)} seconds.`, `In that time there are ${num(1 / f)} ÷ ${num(t)} = ${num(v)} hits.`],
            sense: fast ? "There's more than one swing between two hits, so for this metal the wave is fast." : "With that many hits in one swing, the electron just drifts. For this metal the wave is slow.",
            proof: () => { const steps = 1000; let turns = 0; for (let i = 0; i < steps; i++) turns += (2 * Math.PI * f * t) / steps; return fast ? turns / (2 * Math.PI) : (2 * Math.PI) / turns; },
          });
        },
      ],
      2: [
        (r) => {
          const [name, N, sigma] = r.pick(METALS), [hits, wp] = ratesOf(N, sigma), [wave, given, w, how] = r.pick([["A radio wave", "2 megahertz", 2 * Math.PI * 2e6, "2π × 2 × 10⁶"], ["Radar", "24 gigahertz", 2 * Math.PI * 2.4e10, "2π × 2.4 × 10¹⁰"], ["The wave of an airport scanner", "30 gigahertz", 2 * Math.PI * 3e10, "2π × 3 × 10¹⁰"], ["Infrared light from a hot stove", "a wavelength of 3,000 nm", (2 * Math.PI * c) / 3e-6, "2π c ÷ (3 × 10⁻⁶)"], ["Yellow light", "a wavelength of 580 nm", (2 * Math.PI * c) / 5.8e-7, "2π c ÷ (5.8 × 10⁻⁷)"], ["Violet light", "a wavelength of 410 nm", (2 * Math.PI * c) / 4.1e-7, "2π c ÷ (4.1 × 10⁻⁷)"], ["Hard ultraviolet light", "a wavelength of 10 nm", (2 * Math.PI * c) / 1e-8, "2π c ÷ (10⁻⁸)"], ["An X-ray", "a wavelength of 0.2 nm", (2 * Math.PI * c) / 2e-10, "2π c ÷ (2 × 10⁻¹⁰)"]] as const), k = w / hits, up = w / wp;
          if ((k > 0.2 && k < 4) || (up > 0.45 && up < 3)) return null;
          const kind = kindOf(N * 1e28, 1 / hits, w), why = whyKind(k, up);
          return told(
            `${wave} with ${given} falls on a piece of ${name}. The electrons there get hit ${num(hits)} times a second, and ω_p is ${num(wp)}. What does the metal do with the wave?`,
            [WHAT[kind], why[kind]], KINDS.filter((x) => x !== kind).map((x) => [WHAT[x], x === SLOW ? `That's for waves slower than the hits. This one has ω = ${num(w, 2)}, which is ${num(k, 2)} times faster.` : x === MID ? (k < 1 ? `That's for waves faster than the hits. This one has ω = ${num(w, 2)}, and there are ${num(1 / k, 2)} hits for each radian of its swing.` : `You're right that it's faster than the hits. But with ω = ${num(w, 2)} it's above ω_p too.`) : `For that it would have to be faster than ω_p. Its ω is ${num(w, 2)}, which is ${num(1 / up, 2)} times too slow.`, x === HIGH ? "size-lost" : "wrong-yardstick"] as [string, string, string]),
            [`First find ω of the wave: ${how} = ${num(w, 2)} radians per second.`, `Compare it with the hits, ${num(hits)}. ${k > 1 ? `It's ${num(k, 2)} times faster, so it's a fast wave.` : `It's ${num(1 / k, 2)} times slower, so it's a slow wave.`}`, ...(k > 1 ? [`Compare it with ω_p, ${num(wp)}. It's ${up < 1 ? "below" : "above"} that.`] : []), why[kind]],
            kind === SLOW ? "So a sheet of metal a millimeter thick is enough to keep it out." : kind === MID ? "So for this wave the metal is a mirror." : "That's what the free electrons do. The ones bound deep in the atoms still absorb some of it, and heavy metals like gold absorb the most.",
            () => WHAT[kindOf(N * 1e28, 1 / hits, w)],
          );
        },
        (r) => {
          const [name, N, sigma] = r.pick(METALS), cold = r.pick([1, 1, 2, 3]), S = round(sigma * cold * 1e7, 3), t = (S * me) / (N * 1e28 * q * q);
          return calc(r, {
            question: `${capital(name)} has ${num(N)} × 10²⁸ free electrons in each cubic meter. ${cold > 1 ? `When it's cooled it conducts ${cold} times as well as before, and its` : "Its"} conductivity σ is ${num(S)} in standard units. What is the average time between two hits of an electron? An electron has a mass of 9.109 × 10⁻³¹ kg and a charge of 1.602 × 10⁻¹⁹ coulombs.`,
            value: t, unit: "s", hint: "σ = N q² τ/m. Solve it for τ.", why: `τ = m σ/(N q²) = ${num(me * S)} ÷ ${num(N * 1e28 * q * q)} = ${num(t)} s.`,
            wrong: [[1 / t, "wrong-way-round", "That's how many hits there are in a second. The time between them is 1 divided by it.", `${num(N * 1e28 * q * q, 4)} ÷ ${num(me * S, 4)} = ${num(1 / t)}`], [t * q, "left-one-out", "The charge has to be squared. It comes in once for the push on the electron, and again for the current it carries.", `${num(me * S)} ÷ ${num(N * 1e28 * q)} = ${num(t * q)}`], [t * 1000, "size-lost", "You lost three powers of ten."], [t / 1000, "size-lost", "You're three powers of ten too low. Count the exponents again."]],
            solution: ["On average the last hit was a time τ ago, so the electrons drift at v = q E τ/m. With N of them, the current is N q v = (N q² τ/m) E, and the number in front of E is σ = N q² τ/m.", "Solve that for the time: τ = m σ/(N q²).", `The numerator is 9.109 × 10⁻³¹ × ${num(S)} = ${num(me * S)}.`, `The denominator is ${num(N * 1e28)} × (1.602 × 10⁻¹⁹)² = ${num(N * 1e28 * q * q)}.`, `τ = ${num(t)} s.`],
            sense: `The electrons race around at about a million meters per second, so in this time they get about ${num(t * 1e6 * 1e9, 1)} nm, past many atoms. They slip right by those without being hit.`,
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
            `At room temperature an electron in ${name} gets hit ${num(hits)} times a second, and ω_p is ${num(wp)}. When it's cooled with liquid helium, the metal conducts ${k} times better. A far infrared wave has ω = ${num(w)}. Is it slow or fast for this metal?`,
            [right, `If it conducts ${k} times better, there are ${k} times fewer hits, ${num(then)} per second. The wave is the same, but what we compare it with has changed.`],
            [[capital(both("slow", "still slow")), `The wave is the same, but now there are ${k} times fewer hits, and ω is ${num(w / then, 2)} times their rate.`, "wrong-yardstick"], [capital(both("fast", "slow")), "That's backward. Conducting better means more time between hits, so it's in the cold that the electron gets to swing freely.", "wrong-way-round"], ["Fast in both cases, since infrared is light", "What we call the wave doesn't matter. At room temperature there are several hits for each radian of its swing.", "wrong-yardstick"]],
            [`At room temperature we compare ω = ${num(w)} with ${num(hits)} hits per second. The wave is ${num(hits / w, 2)} times slower, so it's a slow one.`, `σ = N q² τ/m, and the number of electrons stays the same. So if it conducts ${k} times better, τ is ${k} times longer.`, `In the cold there are ${num(hits)} ÷ ${k} = ${num(then)} hits per second.`, `Now ω is ${num(w / then, 2)} times larger than that, so the same wave is a fast one.`, "It's still far below ω_p, so the cold metal is a nearly perfect mirror for it."],
            "Some laboratories cool their mirrors and metal boxes for far infrared and microwaves for just this reason: fewer hits mean less heat.",
            () => capital(both(say(kindOf(N * 1e28, 1 / hits, w)), say(kindOf(N * 1e28, k / hits, w)))),
          );
        },
        (r) => {
          const [name, N, sigma] = r.pick(METALS), cold = r.pick([1, 2, 4, 5, 10]), S = sigma * cold * 1e7, t = round((S * me) / (N * 1e28 * q * q), 2), l = 2 * Math.PI * c * t * 1e6;
          return calc(r, {
            question: `In ${cold > 1 ? `cooled ${name}, which conducts ${cold} times as well as at room temperature,` : `${name} at room temperature`} the average time between hits is ${num(t)} s. The border between slow and fast waves is where ω τ = 1. What wavelength in air is that, in thousandths of a millimeter?`,
            value: l, unit: "µm", hint: "At the border ω is 1/τ, and the wavelength is 2π c/ω.", why: `ω = 1/τ = ${num(1 / t)}, and λ = 2π c τ = ${num(l * 1e-6)} m.`,
            wrong: [[l / (2 * Math.PI), "hertz-or-radians", "You used 1/τ as the hertz. It's ω, and that counts radians.", `2.998 × 10⁸ × ${num(t)} = ${num((l * 1e-6) / (2 * Math.PI))} m`], [l * 1000, "size-lost", "That's in nanometers."], [l * 2 * Math.PI, "hertz-or-radians", "You put in the 2π twice."], [l / 1000, "size-lost", "That's in millimeters."]],
            solution: [`At the border ω τ = 1, so ω = 1 ÷ ${num(t)} = ${num(1 / t)} radians per second.`, "A wave turns through 2π radians in one wavelength and moves at c, so λ = 2π c/ω.", `λ = 6.283 × 2.998 × 10⁸ ÷ ${num(1 / t)} = ${num(l * 1e-6)} m, or ${num(l)} µm.`],
            sense: `Visible light is at 0.4 to 0.7 µm, so for this metal it's ${l > 7 ? "far" : "a little"} on the fast side. Radio waves are meters long, so they're far on the slow side.`,
            proof: () => { const border = solve((w) => { const [a, b] = metal(N * 1e28, t, w); return b - (1 - a); }, 1e9, 1e18); return ((2 * Math.PI * c) / border) * 1e6; },
          });
        },
      ],
    }),
  },
  {
    id: "skin-depth", name: "Only skin deep",
    spot: "A slow wave, anything from an outlet's 50 or 60 hertz up to microwaves, meets a metal. The question asks how deep it gets or how thick the metal has to be.",
    teach: [
      "If you push your hand slowly into a crowd, people have time to step aside and you get far in. If you push fast, you're stopped right away. It's like that for a wave in a metal. While the field points one way, the electrons drift and build up a field against it. The better they conduct and the faster the wave changes, the sooner it's canceled.",
      "How deep does it get? A layer cancels the wave with the current in it, and its thickness counts twice. A thicker layer has more room for current, and it also holds more of the changing magnetic field, which drives the current harder. So the canceling goes as σ, times the frequency, times the thickness squared. At twice the frequency a layer √2 times thinner does the same job, and that's where the square root comes from: δ goes as 1/√(σ ω).",
      "So a hundred times the frequency gives you a tenth of the depth. For copper it's 9.35 mm at 50 hertz, 0.935 mm at 5,000 hertz and 0.0935 mm at 500,000 hertz. At the same frequency, four times the conductivity halves the depth.",
      "The wave doesn't end at δ. That's just where its field is down to 37 percent. Every further δ takes away the same fraction, so 14 percent is left after two, 5 after three, and 1 after about four and a half.",
    ],
    see: {
      demo: { plot: "skin" },
      guess: "At 50 hertz the readout says 9.3 mm. Suppose you want half of that, 4.7 mm. Which frequency will do it: 100, 200 or 400 hertz? Guess first, then move the slider.",
      saw: "It takes 200 hertz, four times as much, because the depth goes as one over the square root of the frequency. At 5,000 hertz, a hundred times as much, it's 0.9 mm, a tenth.",
    },
    plan: [
      "Write down the depth you know, along with its metal and its frequency.",
      "Find the factor by which σ times the frequency changes. If that goes up, the skin gets thinner.",
      "Divide the known depth by the square root of that factor.",
      "If you need a thickness, count skin depths: after k of them, e^(−k) of the field is left.",
    ],
    say: {
      ask: "Why are the thick cables in a power plant hollow or made of many strands, while the wire inside a TV cable can have a steel core?",
      points: ["A changing current in a metal flows only in a skin", "At 50 hertz the skin of copper is about a centimeter", "So the middle of a thicker cable would do nothing", "At TV frequencies the skin is far thinner than a hair, so the core doesn't matter at all"],
      model: "A changing current doesn't fill the whole wire. It flows in a skin on the outside and dies away farther in. At 50 hertz this skin is about a centimeter in copper, so in a cable as thick as your arm the middle would carry almost nothing, and you might as well leave it out. At TV frequencies the skin is only a few thousandths of a millimeter. Then a thin coat of copper is all the wave ever sees, and it makes no difference if there's steel underneath.",
    },
    step: "Slow waves: skin deep",
    before: { lesson: "refractive-index", what: "how the i in the index splits a wave into a part that travels and a part that fades" },
    make: oneOf({
      1: [
        (r) => {
          const [name, N, sigma] = r.pick(METALS), f1 = r.pick([50, 60, 100, 400, 1000]), k = r.pick([4, 9, 16, 25, 100, 400, 1e4, 1e6]), d1 = round(1000 * skin(N * 1e28, sigma * 1e7, f1)), v = d1 / Math.sqrt(k);
          return calc(r, {
            question: `At ${num(f1)} hertz the skin depth of ${name} is ${num(d1)} mm. How many millimeters is it at ${num(f1 * k)} hertz?`,
            value: v, unit: "mm", hint: `The frequency is ${num(k)} times higher, and the depth goes as one over its square root.`, why: `√${num(k)} = ${Math.sqrt(k)}, and ${num(d1)} ÷ ${num(Math.sqrt(k))} = ${num(v)} mm.`,
            wrong: [[d1 / k, "grows-evenly", "You divided by the whole factor. The formula has a square root in it.", `${num(d1)} ÷ ${num(k)} = ${num(d1 / k)} mm`], [d1 * Math.sqrt(k), "wrong-way-round", "A faster wave gets canceled sooner, so it can't get as deep.", `${num(d1)} × ${num(Math.sqrt(k))} = ${num(d1 * Math.sqrt(k))} mm`], [v / 10, "size-lost", `You lost a power of ten. The square root of ${num(k)} is ${num(Math.sqrt(k))}.`], [d1, "left-one-out", "You left out the new frequency. The metal is the same, but the wave isn't, and how fast it oscillates matters as much as the metal does."]],
            solution: [`The frequency goes up ${num(f1 * k)} ÷ ${num(f1)} = ${num(k)} times.`, `δ = √(2 ε₀ c²/(σ ω)), so the depth shrinks by the square root of that: √${num(k)} = ${num(Math.sqrt(k))}.`, `${num(d1)} ÷ ${num(Math.sqrt(k))} = ${num(v)} mm.`],
            sense: v < 0.05 ? "That's thinner than a hair, which is about 0.07 mm thick." : v < 1 ? "That's less than a millimeter, so a metal plate a centimeter thick is many skin depths thick." : "It's thinner than before, as it should be for a faster wave.",
            proof: () => 1000 * skin(N * 1e28, sigma * 1e7, f1 * k),
          });
        },
        (r) => {
          const [name] = r.pick(SHEETS), d = r.pick([0.2, 0.3, 0.5, 0.8, 1.5, 2, 3, 5]), k = r.pick([1.5, 2, 2.5, 3, 4]), v = 100 * Math.exp(-k), use = r.pick(["cover", "plate", "wall of a box", "sheet"]);
          return calc(r, {
            question: `For a certain wave the skin depth of ${name} is ${d} mm. A ${use} made of ${name} is ${num(d * k)} mm thick. Of the field that gets into the metal, what percent is left at the far side?`,
            value: v, unit: "%", hint: "Count how many skin depths thick it is. Each one leaves 37 percent of what was there.", why: `${num(d * k)} mm is ${k} skin depths, and e^(−${k}) = ${num(v / 100)}.`,
            wrong: [[100 * Math.exp(-2 * k), "field-for-brightness", "That's what is left of the brightness. A skin depth is about the field.", `e^(−${2 * k}) = ${num(Math.exp(-2 * k))}`], [37 / k, "grows-evenly", "You divided up the 37 percent evenly. But each skin depth multiplies the field by 0.37.", `37 ÷ ${k} = ${num(37 / k)}`], [0, "equal-bites", "The wave doesn't just end at some depth. Each skin depth leaves 37 percent of what reached it."], [100 - v, "stopped-early", "That's what got lost along the way. The question asks for what's left.", `100 − ${num(v)} = ${num(100 - v)}`]],
            solution: [`The ${use} is ${num(d * k)} ÷ ${d} = ${k} skin depths thick.`, `The field falls as e^(−z/δ), so e^(−${k}) = ${num(v / 100)} of it is left.`, `That's ${num(v)} percent.`],
            sense: `Two skin depths leave 14 percent and three leave 5, so ${num(v, 2)} percent for ${k} fits in.`,
            proof: () => 100 * layers(k),
          });
        },
      ],
      2: [
        (r) => {
          const [name, N, sigma] = r.pick(METALS), [f1, f2, story] = r.pick([[50, 400, "the 400 hertz used in airplanes"], [60, 400, "the 400 hertz used in airplanes"], [50, 25000, "the 25,000 hertz of an induction stove"], [60, 25000, "the 25,000 hertz of an induction stove"], [1000, 13.56e6, "the 13.56 million hertz of a bank card reader"], [1e6, 2.45e9, "the 2.45 billion hertz of a microwave oven"], [1e6, 1e8, "the 100 million hertz of FM radio"], [50, 16.7, "the 16.7 hertz of some railways"]] as const), small = f1 >= 1e6, unit = small ? "µm" : "mm", per = small ? 1e6 : 1000;
          const d1 = round(per * skin(N * 1e28, sigma * 1e7, f1)), k = f2 / f1, v = d1 / Math.sqrt(k);
          return calc(r, {
            question: `The skin depth of ${name} is ${num(d1)} ${unit} at ${num(f1)} hertz. How many ${small ? "thousandths of a millimeter (µm)" : "millimeters"} is it at ${story}?`,
            value: v, unit, hint: "How many times as high is the frequency? The depth goes as one over the square root of that.", why: `The frequency is ${num(k)} times as high, √${num(k)} = ${num(Math.sqrt(k))}, and ${num(d1)} ÷ ${num(Math.sqrt(k))} = ${num(v)} ${unit}.`,
            wrong: [[d1 / k, "grows-evenly", "The square root is missing. The depth goes as one over the square root of the frequency, not of the frequency itself.", `${num(d1)} ÷ ${num(k)} = ${num(d1 / k)} ${unit}`], [d1 * Math.sqrt(k), "wrong-way-round", k > 1 ? "A faster wave doesn't get as deep." : "A slower wave gets deeper.", `${num(d1)} × ${num(Math.sqrt(k))} = ${num(d1 * Math.sqrt(k))} ${unit}`], [v / Math.sqrt(2 * Math.PI), "hertz-or-radians", "You don't need a 2π here. Both frequencies are in hertz, so it cancels in their ratio."], [d1, "left-one-out", "You left out the new frequency. The metal is the same, but the wave isn't."]],
            solution: [`The frequency changes by a factor of ${num(f2)} ÷ ${num(f1)} = ${num(k)}.`, `δ goes as 1/√ω, and in a ratio it doesn't matter whether you use hertz or radians: √${num(k)} = ${num(Math.sqrt(k))}.`, `${num(d1)} ÷ ${num(Math.sqrt(k))} = ${num(v)} ${unit}.`],
            sense: small ? `Kitchen foil is about 15 µm thick. ${v < 4 ? "For this wave, that's several skin depths." : "For this wave, that's only a skin depth or two, so some of the field still reaches the far side."}` : v > d1 ? "The slower wave gets deeper, as it should." : "The faster wave doesn't get as deep, as you'd expect.",
            proof: () => per * skin(N * 1e28, sigma * 1e7, f2),
          });
        },
        (r) => {
          const [name, N, sigma] = r.pick(METALS), [target, unit, per] = r.pick([[r.pick([0.1, 0.2, 0.5, 1, 2]), "mm", 1000], [r.pick([5, 10, 20, 50]), "µm", 1e6]] as const), d1 = round(1000 * skin(N * 1e28, sigma * 1e7, 50)), k = (d1 / ((target / per) * 1000)) ** 2, v = 50 * k;
          return calc(r, {
            question: `The skin depth of ${name} at 50 hertz is ${num(d1)} mm. You want a wave whose field is down to 37 percent only ${target} ${unit} into the metal. What frequency does it need?`,
            value: v, unit: "Hz", hint: "How many times thinner does the skin have to be? The frequency has to go up by the square of that.", why: `The skin has to be ${num(Math.sqrt(k))} times thinner, so the frequency has to be ${num(Math.sqrt(k))}² = ${num(k)} times higher.`,
            wrong: [[50 * Math.sqrt(k), "grows-evenly", "You raised the frequency by the same factor that the depth shrinks. The depth goes with a square root, so the frequency needs the square.", `50 × ${num(Math.sqrt(k))} = ${num(50 * Math.sqrt(k))} Hz`], [50 * Math.sqrt(Math.sqrt(k)), "wrong-way-round", "You took the square root of the factor. That's how you get from frequency to depth. Going back, you need the square."], [2 * Math.PI * v, "hertz-or-radians", "That's ω, in radians. The question asks for hertz.", `6.283 × ${num(v)} = ${num(2 * Math.PI * v)}`], [v * 1000, "size-lost", "You have three powers of ten too many. Put both depths in the same unit first."]],
            solution: [`Put both depths in the same unit: ${num(d1)} mm and ${num((target / per) * 1000)} mm. The new one is ${num(Math.sqrt(k))} times thinner.`, "The depth goes as one over the square root of the frequency, so the frequency has to go up by the square.", `${num(Math.sqrt(k))}² = ${num(k)}, and 50 × ${num(k)} = ${num(v)} Hz.`],
            sense: v > 1e8 ? "That's in the range of television and phones." : v > 1e5 ? "That's in the range of radio." : v > 20000 ? "As a sound, that would be too high for us to hear." : "As a sound, that would be a frequency we can hear.",
            proof: () => solve((x) => (target / per) - skin(N * 1e28, sigma * 1e7, x), 1, 1e11),
          });
        },
        (r) => {
          const [a, Na, sa] = METALS[0], [b, Nb, sb] = r.pick(METALS.slice(1)), f = r.pick([50, 60, 1000, 10000, 1e5, 1e6]), small = f >= 1e5, unit = small ? "µm" : "mm", per = small ? 1e6 : 1000, d1 = round(per * skin(Na * 1e28, sa * 1e7, f)), k = sb / sa, v = d1 / Math.sqrt(k);
          return calc(r, {
            question: `At ${num(f)} hertz the skin depth of ${a} is ${num(d1)} ${unit}. ${capital(b)} conducts ${num(k)} times as well as ${a}. What is its skin depth at the same frequency?`,
            value: v, unit, hint: "δ goes as one over the square root of σ. A poorer conductor lets the wave in deeper.", why: `${num(d1)} ÷ √${num(k)} = ${num(v)} ${unit}.`,
            wrong: [[d1 / k, "grows-evenly", "The square root is missing.", `${num(d1)} ÷ ${num(k)} = ${num(d1 / k)} ${unit}`], [d1 * Math.sqrt(k), "wrong-way-round", k < 1 ? "A poorer conductor doesn't cancel the wave as quickly, so it gets deeper." : "A better conductor cancels the wave sooner, so it can't get as deep.", `${num(d1)} × ${num(Math.sqrt(k))} = ${num(d1 * Math.sqrt(k))} ${unit}`], [d1, "left-one-out", "You left out the conductivity. The frequency is the same, but the metal isn't."], [d1 * k, "wrong-way-round", "A larger σ makes the skin thinner, and it comes in with a square root."]],
            solution: ["δ = √(2 ε₀ c²/(σ ω)). The wave is the same, so only σ changes.", `σ is ${num(k)} times as large, and the square root of that is ${num(Math.sqrt(k))}.`, `${num(d1)} ÷ ${num(Math.sqrt(k))} = ${num(v)} ${unit}.`],
            sense: k < 1 ? `${capital(b)} doesn't conduct as well as copper, so the wave gets deeper.` : "Silver is the best conductor of all the metals, so its skin is the thinnest, but only by a little.",
            proof: () => per * skin(Nb * 1e28, sb * 1e7, f),
          });
        },
      ],
      3: [
        (r) => {
          const [name, N, sigma] = r.pick(SHEETS), f = r.pick([150, 400, 2000, 10000, 25000, 125000]), p = r.pick([1, 2, 5, 10, 0.1]), d1 = round(1000 * skin(N * 1e28, sigma * 1e7, 50)), d = d1 / Math.sqrt(f / 50), k = Math.log(100 / p), v = k * d;
          return calc(r, {
            question: `A sensitive instrument sits in a box made of ${name}. A wave of ${num(f)} hertz gets into the metal, and only ${p} percent of its field may be left at the inside. At 50 hertz the skin depth of ${name} is ${num(d1)} mm. How many millimeters thick does the wall have to be?`,
            value: v, unit: "mm", hint: `First find the skin depth at ${num(f)} hertz. Then ask how many of them leave ${p} percent: e^(−k) = ${num(p / 100)}.`, why: `The skin depth is ${num(d)} mm at ${num(f)} hertz, and for e^(−k) = ${num(p / 100)} you need k = ${num(k)} of them.`,
            wrong: [[d, "stopped-early", `That's one skin depth, which leaves 37 percent, not ${p}.`, `${num(d1)} ÷ √${num(f / 50)} = ${num(d)} mm`], [k * d1, "left-one-out", `You used the skin depth for 50 hertz. At ${num(f)} hertz it's thinner.`, `${num(k)} × ${num(d1)} = ${num(k * d1)} mm`], [(k / 2) * d, "field-for-brightness", "That would be enough for the brightness. The field needs twice as many skin depths.", `${num(k / 2)} × ${num(d)} = ${num((k * d) / 2)} mm`], [k * (d1 / (f / 50)), "grows-evenly", "The skin depth goes as one over the square root of the frequency, not of the frequency itself.", `${num(d1)} ÷ ${num(f / 50)} = ${num(d1 / (f / 50))} mm`, `${num(k)} × ${num(d1 / (f / 50))} = ${num((k * d1) / (f / 50))} mm`]],
            solution: [`The frequency is ${num(f / 50)} times 50 hertz, so the skin is √${num(f / 50)} = ${num(Math.sqrt(f / 50))} times thinner: ${num(d)} mm.`, `After k skin depths e^(−k) is left. For that to be ${num(p / 100)}, you need k = ln ${num(100 / p)} = ${num(k)}.`, `${num(k)} × ${num(d)} = ${num(v)} mm.`],
            sense: v > 10 ? "That's more than a centimeter of solid metal, which is why slow fields, like the ones from power lines, are so hard to keep out." : v > 3 ? "That's already a heavy wall. The slower the field, the harder it is to keep out." : "A sheet that thick is easy to get. Fast fields are easy to keep out, and slow ones aren't.",
            proof: () => { const step = v / 2000, dd = 1000 * skin(N * 1e28, sigma * 1e7, f); let left = 1, z = 0; while (left > p / 100) { left *= (1 - step / dd / 20) ** 20; z += step; } return z; },
          });
        },
        (r) => {
          const [name, N, sigma] = r.pick(METALS.filter(([m]) => /copper|silver|aluminum/.test(m))), D = r.pick([0.5, 1, 1.5, 2, 3]), f = r.pick([1e5, 2e5, 5e5, 1e6, 2e6]), d = round(1000 * skin(N * 1e28, sigma * 1e7, f)), R = D / 2, share = 1 - ((R - d) / R) ** 2, v = 1 / share;
          if (d > R / 3) return null;
          return calc(r, {
            question: `A round wire of ${name} is ${D} mm thick. It carries a current of ${num(f)} hertz, and the skin depth at that frequency is ${num(d)} mm. Assume that all the current flows in a ring one skin depth wide at the outside. How many times as large is the resistance as it would be with a battery, where the current fills the whole wire?`,
            value: v, unit: "times", hint: "The resistance goes as one over the area that the current uses. Compare the area of the ring with the area of the full circle.", why: `The ring is ${num(100 * share)} percent of the area of the wire, and 1 ÷ ${num(share)} = ${num(v)}.`,
            wrong: [[R / d, "grows-evenly", "You compared the widths. But the ring is on the outside, where the circle is biggest, so its fraction of the area is larger than that.", `${num(R)} ÷ ${num(d)} = ${num(R / d)}`], [1 / (1 - share), "wrong-way-round", "You used the area of the empty middle. The current is in the ring around it.", `1 ÷ ${num(1 - share)} = ${num(1 / (1 - share))}`], [(R / d) ** 2, "wrong-way-round", "That's for current in a thin core as wide as two skin depths. But the current flows on the outside.", `(${num(R)} ÷ ${num(d)})² = ${num((R / d) ** 2)}`], [share, "wrong-way-round", "That's the fraction of the area. Less area means more resistance, so take 1 divided by it."]],
            solution: [`The wire has a radius of ${num(R)} mm. The middle, with no current, has a radius of ${num(R)} − ${num(d)} = ${num(R - d)} mm.`, `The empty middle takes up (${num(R - d)} ÷ ${num(R)})² = ${num(1 - share)} of the area, which leaves ${num(share)} for the ring.`, `The resistance goes as one over the area, so it's 1 ÷ ${num(share)} = ${num(v)} times as large.`],
            sense: "This is why coils for radio are wound from many thin strands or from hollow tubing.",
            proof: () => area((x) => 2 * Math.PI * x, 0, R) / area((x) => 2 * Math.PI * x, R - d, R),
          });
        },
        (r) => {
          const sigma = r.pick([[3.5, "2.69"], [4.4, "2.4"], [5.3, "2.19"]] as const), d1 = Number(sigma[1]), depth = r.pick([10, 15, 20, 25, 30, 40]), p = r.pick([1, 2, 5, 10]), k = Math.log(100 / p), v = 1e4 * ((d1 * k) / depth) ** 2, sea = sigma[0] < 4 ? "In the cold sea" : sigma[0] > 5 ? "In a warm, salty sea" : "In the open sea";
          if (depth / k < 1.15 * d1) return null;
          return calc(r, {
            question: `${sea} the skin depth of the water is ${d1} m at 10,000 hertz. A submarine is ${depth} m down, and at least ${p} percent of the field at the surface should reach it. What is the highest frequency you can use?`,
            value: v, unit: "Hz", hint: `How many skin depths of water leave ${p} percent? That tells you how large the skin depth has to be, and that gives you the frequency.`, why: `It takes ${num(k)} skin depths to get down to ${p} percent, so each has to be ${num(depth / k)} m, which is ${num(depth / k / d1)} times as much as at 10,000 hertz.`,
            wrong: [[1e4 * ((d1 * k) / depth), "grows-evenly", "The depth goes as one over the square root of the frequency, so the frequency needs the square.", `10,000 × ${num(d1)} ÷ ${num(depth / k)} = ${num(1e4 * ((d1 * k) / depth))}`], [1e4 * (d1 / depth) ** 2, "stopped-early", `That makes the skin depth ${depth} m. Then 37 percent would get there, more than you need.`, `(${num(d1)} ÷ ${depth})² × 10,000 = ${num(1e4 * (d1 / depth) ** 2)}`], [1e4 * (depth / (d1 * k)) ** 2, "wrong-way-round", "To get deeper the wave has to be slower, not faster.", `${num(depth / k / d1, 4)}² × 10,000 = ${num(1e4 * (depth / (d1 * k)) ** 2)}`], [2 * Math.PI * v, "hertz-or-radians", "That's ω. The question asks for hertz."]],
            solution: [`For e^(−k) = ${num(p / 100)} you need k = ${num(k)} skin depths.`, `So one skin depth has to be at least ${depth} ÷ ${num(k)} = ${num(depth / k)} m.`, `That's ${num(depth / k / d1, 4)} times the ${d1} m at 10,000 hertz.`, `The depth goes as 1/√ω, so the frequency has to be ${num(depth / k / d1, 4)}² = ${num((depth / k / d1) ** 2)} times lower, which is ${num(v)} Hz.`],
            sense: `In air this wave would be ${num(c / v / 1000, 2)} km long. Real submarines pick up waves like this with a long wire trailing behind them, and the slower the wave, the longer it takes to send a message.`,
            proof: () => solve((f) => p / 100 - Math.exp(-depth / (d1 * Math.sqrt(1e4 / f))), 0.01, 1e7),
          });
        },
      ],
    }),
  },
  {
    id: "plasma-edge", name: "Below the edge a mirror, above it clear",
    spot: "Free electrons meet a fast wave: light on a metal, or radio in the upper air. The question asks whether the wave comes back or goes through, or where the border is.",
    teach: [
      "Take a bowl of water and tip it quickly to one side. The water sloshes back, over, and back again, at a frequency of its own. A cloud of free electrons does that too when a field shifts it, and its frequency is ω_p. The more electrons there are, the stronger the pull back, and the faster the cloud sloshes.",
      "Now a wave comes along and pushes. If it oscillates more slowly than that, the cloud always has time to get into place and cancel it. Nothing travels inside, and the wave goes back. If it oscillates faster, the push reverses before the electrons have moved very far. They cancel only a little of the wave, and it goes on through.",
      "The formula says the same thing: n² = 1 − ω_p²/ω². If ω is half of ω_p, n² = 1 − 4 = −3, and there's no wave inside. If ω is twice ω_p, n² = 1 − ¼ = ¾, so n = 0.87 and the metal is clear.",
      "Where the edge is depends on how many electrons there are, because ω_p² goes as N. In a metal, with 10²⁸ or 10²⁹ electrons in each cubic meter, it's in the ultraviolet. In the upper air there are only about 10¹², and the edge is near 9 megahertz. It's the same law in both places.",
    ],
    see: {
      demo: { plot: "clearmetal" },
      guess: "With 2.5 × 10²⁸ electrons in each cubic meter, as in sodium, the metal is clear for waves shorter than 211 nm. Now give it four times as many, 10 × 10²⁸. Will the edge move to 844 nm, to 106 nm or to 53 nm?",
      saw: "It moves to 106 nm, half of what it was. More electrons slosh faster, so only shorter waves get through, and four times as many means a factor of √4. At 400 nm the wave is now stopped more strongly: 50 nm into the metal only 6 percent of the field is left, where it used to be 28.",
    },
    plan: [
      "Find the edge. In hertz it's 9 √N, in radians ω_p = √(N q²/(ε₀ m)), and as a wavelength 2π c/ω_p.",
      "Compare the wave with it. Frequencies below the edge are reflected. For wavelengths, it's the longer ones that come back.",
      "To scale it: four times the electrons means twice the edge frequency and half the edge wavelength.",
      "For what happens inside, use n² = 1 − ω_p²/ω², and keep the sign.",
    ],
    say: {
      ask: "Why does a metal shine in visible light but turn clear in hard ultraviolet? It's the same metal.",
      points: ["Its free electrons can cancel a wave if they're quick enough", "How quick they are depends on how many there are", "Visible light is slow enough to be canceled inside and sent back", "Hard ultraviolet is too fast for the electrons to keep up"],
      model: "In a metal the free electrons move against the field of the wave and cancel it, and for visible light they're quick enough to do that. The light dies out within a few tens of nanometers, and the waves the electrons send out come back as the reflection. That's the shine. But there's a limit to how quick they are, and it depends on how many there are in each cubic meter. Hard ultraviolet oscillates faster than this cloud of electrons can slosh. The push reverses before they've moved very far, so they cancel almost nothing, and the wave goes through.",
    },
    step: "Fast waves: going clear",
    before: { lesson: "finding-fields", what: "how a cloud of electrons sloshes at the plasma frequency" },
    make: oneOf({
      1: [
        (r) => {
          const [place, root, power, unit, per, end] = r.pick([["At night, high above the ground,", r.pick([2, 2.5, 3, 3.5, 4]), 5, "MHz", 1e6, "a radio wave sent straight up"], ["On a summer day, high above the ground,", r.pick([0.8, 0.9, 1.1, 1.2, 1.3, 1.4, 1.5]), 6, "MHz", 1e6, "a radio wave sent straight up"], ["Around a capsule falling back through the air", r.pick([0.6, 0.8, 1, 1.2, 2]), 9, "GHz", 1e9, "a radio signal from the crew"], ["In a machine for nuclear fusion", r.pick([0.7, 0.8, 1, 1.2]), 10, "GHz", 1e9, "a microwave beam"]] as const), x = root * 10 ** power, N = x * x, v = (9 * x) / per;
          return calc(r, {
            question: `${place} there are ${num(N)} free electrons in each cubic meter. The edge is at 9 √N hertz. Above what frequency, in ${unit === "MHz" ? "millions of hertz" : "billions of hertz"}, does ${end} get through?`,
            value: v, unit, hint: `Take the square root of ${num(N)} first. The square root cuts the exponent of ten in half.`, why: `√(${num(N)}) = ${num(x)}, and times 9 that's ${num(9 * x)} hertz.`,
            wrong: [[x / per, "left-one-out", "You left out the 9 in front of the square root.", `√(${num(N)}) = ${num(x)}, which is ${num(x / per)} ${unit}`], [v * 2 * Math.PI, "hertz-or-radians", "That's ω, in radians. 9 √N already gives you hertz.", `6.283 × ${num(9 * x)} = ${num(18 * Math.PI * x)}`], [v * 1000, "size-lost", "You have three powers of ten too many. Count the zeros again."], [(9 * x) / 10 / per, "size-lost", "You lost a power of ten when you took the square root."]],
            solution: [`The square root cuts the exponent in half: √10${raised(power * 2)} = 10${raised(power)}.${root === 1 ? "" : ` And ${num(N)} is ${root} × ${root} × 10${raised(power * 2)}, so its square root is ${root} × 10${raised(power)}.`}`, `Times 9 that's ${num(9 * x)} hertz.`, `That's ${num(v)} ${unit}. Slower waves are sent back, and faster ones go through.`],
            sense: unit === "MHz" ? "Short-wave radio is around here, and FM radio, at 100 MHz, is far above it." : "Phones and satellite links are around here or below, so a cloud like this can cut them off.",
            proof: () => Math.sqrt((N * q * q) / (e0 * me)) / (2 * Math.PI) / per / (Math.sqrt((q * q) / (e0 * me)) / (2 * Math.PI) / 9),
          });
        },
        (r) => {
          const [name, N] = r.pick([["sodium", 2.54], ["potassium", 1.33], ["aluminum", 18.1], ["magnesium", 8.61], ["rubidium", 1.08]] as const), edge = EDGE / Math.sqrt(N), l = r.pick([30, 50, 60, 90, 120, 150, 180, 250, 280, 350, 400, 450, 550, 650]), through = l < edge;
          // Shorter still, and the electrons bound in the atoms swallow the light: rubidium and potassium below about 85 nm, sodium below 45.
          if (Math.abs(l - edge) < 0.15 * edge || l < (/rub|pot/.test(name) ? 90 : name === "sodium" ? 50 : 30)) return null;
          const passes = "It goes through", back = "It's sent back at the surface";
          return told(
            `If you count the free electrons in ${name}, the edge comes out at a wavelength of ${num(edge)} nm. According to this picture, what happens to light of ${l} nm that falls on a thin, clean sheet of it?`,
            through ? [passes, `A shorter wave oscillates faster. ${l} nm is on the fast side of the edge, so the electrons can't keep up and cancel it.`] : [back, `A longer wave oscillates more slowly. ${l} nm is on the slow side of the edge, so the electrons cancel it inside, and it goes back.`],
            [through ? [back, "That's true for waves longer than the edge. This one is shorter, so it oscillates faster.", "wrong-way-round"] : [passes, `Only waves shorter than the edge get through. ${l} nm is longer, so it oscillates more slowly.`, "wrong-way-round"], ["It's absorbed and warms the metal", "For a wave this fast there are hardly any hits during a swing, so very little of it turns into heat.", "stopped-means-swallowed"]],
            [`Shorter waves oscillate faster, so being faster than the edge means being shorter than ${num(edge)} nm.`, `${l} nm is ${through ? "shorter" : "longer"}, so the wave is ${through ? "faster" : "slower"} than the electron cloud can slosh.`, through ? "The electrons can't keep up and cancel it. n² is positive, and the metal is clear." : "The electrons cancel it inside. n² is negative, the field just fades, and the light goes back."],
            through ? "In visible light the same metal shines like silver." : l > 380 ? "That's visible light, and metals do shine in it." : "That's ultraviolet, but its wavelength isn't short enough to get through.",
            () => (metal(N * 1e28, 1e3, (2 * Math.PI * c) / (l * 1e-9))[0] > 0 ? passes : back),
          );
        },
      ],
      2: [
        (r) => {
          const N = r.pick([0.8, 0.91, 1.08, 1.33, 1.5, 2, 2.54, 3, 4.6, 5, 5.86, 7, 8.61, 10, 13.2, 15, 18.1]), wp = Math.sqrt((N * 1e28 * q * q) / (e0 * me)), v = ((2 * Math.PI * c) / wp) * 1e9, what = r.pick(["A metal", "A soft metal", "A new alloy", "A light metal"]);
          return calc(r, {
            question: `${what} has ${num(N)} × 10²⁸ free electrons in each cubic meter, which makes N q²/(ε₀ m) equal to ${num(wp * wp)}, in units of 1/s². Below which wavelength, in nanometers, does it turn clear?`,
            value: v, unit: "nm", hint: "The square root of that number is ω_p. A wave turns through 2π radians in one cycle and moves at c.", why: `ω_p = √(${num(wp * wp)}) = ${num(wp)}, and 2π c/ω_p = ${num(v * 1e-9)} m.`,
            wrong: [[v / (2 * Math.PI), "hertz-or-radians", "You used ω_p as if it were hertz, but it counts radians.", `2.998 × 10⁸ ÷ ${num(wp)} = ${num((v / 2 / Math.PI) * 1e-9)} m`], [v / 10, "size-lost", "You lost a power of ten. The square root cuts the exponent of ten in half."], [v * 2 * Math.PI, "hertz-or-radians", "You put in the 2π twice."], [v * 10, "size-lost", "You have one power of ten too many."]],
            solution: [`ω_p is the square root of ${num(wp * wp)}, which is ${num(wp)} radians per second.`, `A wave with this ω has a wavelength of 2π c/ω = 6.283 × 2.998 × 10⁸ ÷ ${num(wp)} = ${num(v * 1e-9)} m.`, `That's ${num(v)} nm. Shorter waves oscillate faster and get through.`],
            sense: v > 380 ? "So some violet light gets through too." : "That's in the ultraviolet, so in visible light the metal shines.",
            proof: () => solve((l) => -metal(N * 1e28, 1e6, (2 * Math.PI * c) / (l * 1e-9))[0], 5, 3000),
          });
        },
        (r) => {
          const inAir = r.chance(0.5), k = r.pick(inAir ? [2, 3, 4, 5, 9, 0.5, 0.25, 0.1] : [2, 3, 4, 0.5, 0.7, 1.5]), base = inAir ? r.pick([3, 4, 5, 6, 8]) : r.pick([120, 150, 210, 240, 290]), v = inAir ? base * Math.sqrt(k) : base / Math.sqrt(k), unit = inAir ? "MHz" : "nm";
          if (inAir && (v > 14 || v < 1)) return null;
          return calc(r, {
            question: inAir ? `Up to ${base} megahertz, radio waves sent straight up come back from the upper air. ${k > 1 ? "Then the Sun rises" : "Then night falls"}, and the number of free electrons in each cubic meter becomes ${k} times what it was. Up to how many megahertz do waves come back now?` : `One metal lets through waves shorter than ${base} nm. Another metal has ${k} times as many free electrons in each cubic meter. Below which wavelength is that one clear?`,
            value: v, unit, hint: inAir ? "The edge frequency goes as the square root of the number of electrons." : "The edge frequency goes as the square root of the number of electrons, and the wavelength goes the other way.", why: inAir ? `${base} × √${k} = ${num(v)} MHz.` : `The edge frequency changes by a factor of √${k} = ${num(Math.sqrt(k), 4)}, so the wavelength is ${base} ÷ ${num(Math.sqrt(k), 4)} = ${num(v)} nm.`,
            wrong: [[inAir ? base * k : base / k, "grows-evenly", "The square root is missing. It's ω_p squared that goes as the number of electrons, not ω_p itself.", inAir ? `${base} × ${k} = ${num(base * k)}` : `${base} ÷ ${k} = ${num(base / k)}`], [inAir ? base / Math.sqrt(k) : base * Math.sqrt(k), "wrong-way-round", inAir ? "More electrons slosh faster, so the edge frequency goes up with their number." : "More electrons slosh faster, and a higher frequency means a shorter wavelength."], [base, "left-one-out", "The number of electrons has changed, and the edge depends on it."]],
            solution: [`ω_p² goes as N, so the edge frequency changes by a factor of √${k} = ${num(Math.sqrt(k), 4)}.`, inAir ? `${base} MHz × ${num(Math.sqrt(k), 4)} = ${num(v)} MHz.` : "Frequency times wavelength is always c, so the wavelength changes by the same factor the other way.", inAir ? "Anything slower than that comes back." : `${base} ÷ ${num(Math.sqrt(k), 4)} = ${num(v)} nm.`],
            sense: inAir ? (k > 1 ? "By day the mirror works up to higher frequencies. That's why ham radio operators switch bands between day and night." : "At night the mirror gets weaker, so stations have to use lower frequencies.") : k > 1 ? "With more electrons it's a mirror for more of the ultraviolet." : "With fewer electrons it turns clear at a longer wavelength.",
            proof: () => { const N0 = inAir ? ((base * 1e6 * 2 * Math.PI) ** 2 * e0 * me) / (q * q) : (((2 * Math.PI * c) / (base * 1e-9)) ** 2 * e0 * me) / (q * q), w = solve((x) => metal(N0 * k, 1e9, x)[0], 1e5, 1e18); return inAir ? w / (2 * Math.PI) / 1e6 : ((2 * Math.PI * c) / w) * 1e9; },
          });
        },
      ],
      3: [
        (r) => {
          const [name, rho, A, z, found] = r.pick([["Sodium", 0.971, 22.99, 1, 210], ["Potassium", 0.862, 39.1, 1, 315], ["Rubidium", 1.532, 85.47, 1, 340], ["Lithium", 0.534, 6.94, 1, 0], ["Magnesium", 1.738, 24.31, 2, 117], ["Aluminum", 2.7, 26.98, 3, 82], ["Cesium", 1.93, 132.9, 1, 0]] as const), per = r.pick(["cm³", "liter", "m³"]), mass = per === "cm³" ? rho : rho * 1000, N = ((rho * 6.022e23) / A) * z * 1e6, v = EDGE / Math.sqrt(N / 1e28);
          return calc(r, {
            question: `Let's work it out from scratch. ${name} has a density of ${num(mass)} ${per === "m³" ? "kg per cubic meter" : per === "liter" ? "grams per liter" : "grams per cubic centimeter"}. 6.022 × 10²³ of its atoms have a mass of ${A} grams, and each gives up ${z === 1 ? "one free electron" : `${z} free electrons`}. With N × 10²⁸ electrons in each cubic meter, the edge is at 334 nm divided by √N. Where should ${name.toLowerCase()} turn clear?`,
            value: v, unit: "nm", hint: "How many atoms are in a cubic meter? Then count the electrons, write them as N × 10²⁸, and take the square root of N.", why: `There are ${num(N)} free electrons in each cubic meter, and 334 ÷ √${num(N / 1e28)} = ${num(v)} nm.`,
            wrong: [...(z > 1 ? [[v * Math.sqrt(z), "left-one-out", `You counted one electron per atom, but here each atom gives ${z}.`, `334 ÷ √${num(N / 1e28 / z)} = ${num(v * Math.sqrt(z))} nm`] as [number, string, string, string]] : []), [EDGE / (N / 1e28), "grows-evenly", "The square root is missing.", `334 ÷ ${num(N / 1e28)} = ${num(EDGE / (N / 1e28))} nm`], [EDGE * Math.sqrt(N / 1e28), "wrong-way-round", "More electrons move the edge to shorter wavelengths, so divide by the square root.", `334 × √${num(N / 1e28)} = ${num(EDGE * Math.sqrt(N / 1e28))} nm`], [v / Math.sqrt(10), "size-lost", "You have one power of ten too many in the number of electrons."]],
            solution: [`A cubic meter holds ${num(rho * 1000)} kg, or ${num(rho * 1e6)} grams.`, `That's ${num(rho * 1e6)} ÷ ${A} × 6.022 × 10²³ = ${num(N / z)} atoms${z > 1 ? `, and ${z} times as many free electrons: ${num(N)}` : ", and the same number of free electrons"}.`, `So N = ${num(N / 1e28)} in units of 10²⁸, and its square root is ${num(Math.sqrt(N / 1e28))}.`, `334 ÷ ${num(Math.sqrt(N / 1e28))} = ${num(v)} nm.`],
            sense: found ? `The measured value is about ${found} nm. For a prediction made just by counting electrons, that's ${Math.abs(found / v - 1) < 0.06 ? "remarkably" : "pretty"} good. The difference comes from the electrons that are still bound to the atoms.` : "This is what the free electrons do by themselves. In the real metal, the electrons still bound to the atoms shift the edge somewhat.",
            proof: () => solve((l) => -metal(N, 1e6, (2 * Math.PI * c) / (l * 1e-9))[0], 5, 3000),
          });
        },
        (r) => {
          const [name, edge] = r.pick([["sodium", 210], ["potassium", 290], ["aluminum", 79], ["magnesium", 114], ["a new alloy", 250], ["a new alloy", 160]] as const), l = r.pick([350, 400, 450, 500, 550, 600, 650]), v = 1 / (2 * Math.PI * Math.sqrt(1 / edge ** 2 - 1 / l ** 2));
          return calc(r, {
            question: `In ${name} the edge is at ${edge} nm. Light with a wavelength of ${l} nm in air falls on it. That's longer than the edge, so n² = 1 − (${l} ÷ ${edge})² is negative. How many nanometers into the metal is the field down to 37 percent?`,
            value: v, unit: "nm", hint: "n² is negative, so n has only the part that fades: n₂ = √(−n²). The field falls as e^(−2 π n₂ z/λ).", why: `n₂ = √((${l} ÷ ${edge})² − 1) = ${num(l / (2 * Math.PI * v))}, and λ/(2π n₂) = ${num(v)} nm.`,
            wrong: [[v / 2, "field-for-brightness", "That's the depth for the brightness. The field reaches twice as far."], [2 * Math.PI * v, "hertz-or-radians", "You left out the 2π. In each wavelength the wave goes through 2π radians, and that's how the exponent of the field counts.", `${l} ÷ ${num(l / (2 * Math.PI * v))} = ${num(2 * Math.PI * v)} nm`], [edge / (2 * Math.PI) / Math.sqrt(1 + (edge / l) ** 2), "wrong-way-round", "The sign got lost. You have to subtract the two squares, not add them."], [l / (2 * Math.PI * ((l / edge) ** 2 - 1)), "stopped-early", "You used −n² as n₂. The square root is missing.", `(${l} ÷ ${edge})² − 1 = ${num((l / edge) ** 2 - 1)}`, `${l} ÷ (6.283 × ${num((l / edge) ** 2 - 1)}) = ${num(l / (2 * Math.PI * ((l / edge) ** 2 - 1)))} nm`]],
            solution: [`(${l} ÷ ${edge})² = ${num((l / edge) ** 2)}, so n² = −${num((l / edge) ** 2 - 1)}.`, `The square root of a negative number has only the part that fades: n₂ = √${num((l / edge) ** 2 - 1)} = ${num(Math.sqrt((l / edge) ** 2 - 1))}.`, "The field falls as e^(−2 π n₂ z/λ). At 37 percent the exponent is 1, so z = λ/(2π n₂).", `z = ${l} ÷ (6.283 × ${num(Math.sqrt((l / edge) ** 2 - 1))}) = ${num(v)} nm.`],
            sense: `That's about ${num(v / 0.25, 1)} layers of atoms. So a film of metal thinner than the skin of a soap bubble is already a mirror.`,
            proof: () => { const w = (2 * Math.PI * c) / (l * 1e-9), wp = (2 * Math.PI * c) / (edge * 1e-9), N = (wp * wp * e0 * me) / (q * q); return (c / (w * parts(metal(N, 1, w))[1])) * 1e9; },
          });
        },
        (r) => {
          const [a, b, h] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [12, 5, 13], [15, 8, 17], [20, 21, 29], [21, 20, 29]] as const), s = r.pick([0.5, 1, 1.5, 2]), fp = a * s, f = h * s, n = b / h;
          if (fp < 2 || fp > 13) return null;
          return calc(r, {
            question: `The upper air sends back waves up to ${num(fp)} megahertz. A signal of ${num(f)} megahertz goes straight up and gets through. What is its index in the densest part?`,
            value: n, unit: "", hint: "n² = 1 − ω_p²/ω². It's a ratio, so it doesn't matter whether you use hertz or radians.", why: `(${num(fp)} ÷ ${num(f)})² = ${num((fp / f) ** 2)}, and √(1 − ${num((fp / f) ** 2)}) = ${num(n)}.`,
            wrong: [[Math.sqrt(1 + (fp / f) ** 2), "wrong-way-round", "The electrons swing against the push, so the square is subtracted, not added.", `√(1 + ${num((fp / f) ** 2)}) = ${num(Math.sqrt(1 + (fp / f) ** 2))}`], [1 - (fp / f) ** 2, "stopped-early", "That's n². You still have to take the square root.", `1 − ${num((fp / f) ** 2)} = ${num(1 - (fp / f) ** 2)}`], [1 - fp / f, "left-one-out", "You have to square the two frequencies.", `1 − ${num(fp / f)} = ${num(1 - fp / f)}`], [1, "one-is-the-floor", "For free electrons n is below 1, and the crests go faster than c."]],
            solution: [`The ratio of the frequencies is ${num(fp)} ÷ ${num(f)} = ${num(fp / f)}, and its square is ${num((fp / f) ** 2)}.`, `n² = 1 − ${num((fp / f) ** 2)} = ${num(n * n)}.`, `The square root is ${num(n)}.`],
            sense: "It's below 1, as it is for free electrons. For a satellite signal at 1,500 megahertz it would be almost exactly 1.",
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
      solution: ["A current is charge that moves, and it doesn't matter whether it comes back.", "The electrons in glass are held by their atoms, but a field can still shift them a little.", "A battery shifts them once. After that they stay put, and the current is zero.", "Light pushes them one way and then the other, hundreds of trillions of times a second. They never come to rest, so there's always a current, back and forth."],
      sense: "In sunlight, tens of amperes go back and forth through every square millimeter of a window pane, more than in the wire of a lamp. But each electron moves by far less than the width of an atom.",
    },
    // Light shakes faster than the electrons' own rhythm, so P points against E.
    "1ad3lbo": {
      idea: "shaking-charge", level: 2, options: [null, { mistake: "one-is-the-floor" }, { mistake: "one-is-the-floor" }],
      solution: ["The formula is n² = 1 + P/(ε₀ E). The 1 is the light's own field, and the rest is the response of the charges.", "Here P points against E, so P/(ε₀ E) is a negative number, for example −0.19.", "Then n² = 1 − 0.19 = 0.81, and n = 0.9, which is less than 1.", "The crests move at c/n, which is 1.11 c. They're only the pattern of a steady wave and carry no message, so that's allowed."],
      sense: "Try the other sign. If P points along E, n comes out above 1, as in water and glass. So the formula covers both cases.",
    },
    // Water vapor at 0.804 kg per cubic meter, and water 1,244 times as dense.
    ggohux: {
      idea: "neighbors", level: 2,
      typed: [
        { value: 1.2794, why: "You used 1 + N α, the formula for a gas. In water the neighbors push too, so you have to divide by 1 − N α/3.", mistake: "gas-rule", work: ["1 + 0.637 = 1.637", "√1.637 = 1.28"] },
        { value: 1.809, why: "1.809 is n². You still have to take the square root.", mistake: "stopped-early", work: ["0.637 ÷ 0.788 = 0.809", "1 + 0.809 = 1.809"] },
        { value: 1.637, why: "This is 1 + N α. The help of the neighbors and the square root are both missing.", mistake: "gas-rule", work: ["1 + 0.637 = 1.637"] },
        { value: 0.809, why: "0.809 is what the molecules add to n². You still have to add the 1 for the light itself and take the square root.", mistake: "stopped-early", work: ["1 − 0.637 ÷ 3 = 0.788", "0.637 ÷ 0.788 = 0.809"] },
      ],
      solution: ["Steam and water have the same molecules, so each one responds to light in the same way. There are just 1,244 times as many in each cubic meter, so N α of water is 0.000512 × 1,244 = 0.637.", "In water the molecules touch. The neighbors shake too and add a third of the whole response to the push, and that makes the denominator 1 − 0.637 ÷ 3 = 0.788.", "0.637 ÷ 0.788 = 0.809.", "n² = 1 + 0.809 = 1.809, and n = √1.809 = 1.345."],
      sense: "The measured value is 1.333. Without the neighbors we'd have 1.28, which is clearly too low. So we got water right to one percent, just by looking at steam.",
    },
    // When water freezes it takes up about 9 percent more room.
    "1gckjjn": {
      idea: "neighbors", level: 1, options: [{ mistake: "standing-cause" }, null, { mistake: "size-lost" }],
      solution: ["What light notices is the electrons, and they're in the molecules. The molecules don't change, so α stays the same.", "The same molecules now take up 1.09 times the room. That means 1.09 times fewer in each cubic meter, so N α drops from 0.62 to about 0.57.", "A smaller N α means a smaller index. In numbers, 0.57 ÷ (1 − 0.19) = 0.70, and √1.70 is about 1.30.", "So it falls a little, from 1.33 to about 1.3."],
      sense: "The measured value is 1.31. You can see it in a glass of ice water: clear cubes are hard to make out, because the two indexes are nearly equal.",
    },
    // Fruit juice with 1.10 grams per cubic centimeter.
    "7uxsk5": {
      idea: "mixtures", level: 1,
      typed: [
        { value: 1.879, why: "1.879 is n². Take the square root.", mistake: "stopped-early", work: ["1.4532 ÷ 0.7734 = 1.879"] },
        { value: 1.2961, why: "Three times 0.2266 is N α, but n² is 1 + N α only in a gas. In juice the neighbors help.", mistake: "gas-rule", work: ["1 + 3 × 0.2266 = 1.6798", "√1.6798 = 1.296"] },
        { value: 1.0885, why: "You added 0.2266 in the denominator. It has to be subtracted there.", mistake: "wrong-way-round", work: ["1.4532 ÷ 1.2266 = 1.1847", "√1.1847 = 1.088"] },
        { value: 1.4532, why: "That's only the numerator, 1 + 2 L. Divide it by 1 − L and take the square root.", mistake: "stopped-early", work: ["1 + 2 × 0.2266 = 1.4532"] },
      ],
      solution: ["Every gram contributes 0.206, and there are 1.10 grams in a cubic centimeter: 1.10 × 0.206 = 0.2266. That's L = (n² − 1)/(n² + 2).", "Now turn it back into n. Multiply by the denominator, which gives n² − 1 = L n² + 2 L, and bring n² to one side: n² (1 − L) = 1 + 2 L.", "So n² = (1 + 2 L)/(1 − L) = 1.4532 ÷ 0.7734 = 1.879.", "n = √1.879 = 1.371."],
      sense: "That's a little more than water's 1.333, as it should be, because the juice is denser. Pure sugar would be about 1.56.",
    },
    // A clear plastic with n₂ of one millionth, 600 nm.
    "38hd71": {
      idea: "fading", level: 1,
      typed: [
        { value: 9.549, why: "That's the depth for the field. Brightness is the field squared, so it's down to 37 percent at half that depth.", mistake: "field-for-brightness", work: ["6 × 10⁻⁵ ÷ (2 π × 10⁻⁶) = 9.55 cm"] },
        { value: 60, why: "You left out the 4 π.", mistake: "left-one-out", work: ["6 × 10⁻⁵ ÷ 10⁻⁶ = 60 cm"] },
        { value: 0.0477, why: "That's the answer in meters. The question asks for centimeters.", mistake: "size-lost", work: ["6 × 10⁻⁷ ÷ (12.57 × 10⁻⁶) = 0.0477 m"] },
        { value: 47.7, why: "You lost a power of ten, or this is in millimeters. 600 nm is 6 × 10⁻⁵ cm.", mistake: "size-lost" },
      ],
      solution: ["Brightness falls as e^(−4 π n₂ z/λ). It's down to 1/e, or 37 percent, when the exponent is 1.", "So 4 π n₂ z/λ = 1, and z = λ/(4 π n₂).", "In centimeters: λ = 600 nm = 6 × 10⁻⁵ cm, and 4 π n₂ = 12.57 × 10⁻⁶.", "z = 6 × 10⁻⁵ ÷ (12.57 × 10⁻⁶) = 4.77 cm."],
      sense: "That's 80,000 wavelengths. Each one takes only about a hundred-thousandth, but over a few centimeters it adds up.",
    },
    // A thin gas takes out narrow dark lines, the liquid broad bands somewhere else.
    "18wtr8g": {
      idea: "softer-spring", level: 1, options: [{ mistake: "standing-cause" }, { mistake: "standing-cause" }, null],
      solution: ["In the thin gas each atom is alone. It has one spring and one natural frequency, so it takes out one narrow line.", "In the liquid the neighbors shake too, and they push each electron farther in the direction it's already going. That acts like a softer spring, so the natural frequency goes down and the line moves.", "No two atoms have quite the same neighbors, and the neighbors keep changing. So each atom is shifted by a slightly different amount, and all the lines blur into a broad band."],
      sense: "Boil the liquid, and the narrow lines come back where they were. So the atoms themselves haven't changed, only what's around them.",
    },
    // A hot stove plate sends infrared light onto a copper pan.
    us8uh8: {
      idea: "slow-or-fast", level: 1, options: [{ mistake: "wrong-yardstick" }, { mistake: "size-lost" }, null],
      solution: ["It's the electrons in the copper that decide what's slow or fast, not our eyes.", "First compare with the hits, 4 × 10¹³ per second. The wave has 4 × 10¹⁴, ten times as much. So it swings more than once between two hits, and it's a fast wave.", "Then compare with ω_p, which is 1.6 × 10¹⁶ for copper. The wave is 40 times slower than that, so the electrons can cancel it.", "So it's fast but below ω_p. It can't travel inside, and nearly all of it goes back."],
      sense: "You can notice this in a kitchen. Next to a glowing stove a shiny copper pan stays cooler than a black one, because it sends the infrared back.",
    },
    // The skin depth of copper at 500,000 hertz.
    "1a0pdor": {
      idea: "skin-depth", level: 1,
      typed: [
        { value: 0.935, why: "You divided by 10,000. The depth goes as one over the square root of the frequency, so divide by 100.", mistake: "grows-evenly", work: ["9.35 mm ÷ 10,000 = 0.000935 mm", "= 0.935 µm"] },
        { value: 0.0935, why: "That's right in millimeters. The question asks for thousandths of a millimeter.", mistake: "size-lost", work: ["9.35 ÷ 100 = 0.0935 mm"] },
        { value: 935000, why: "You multiplied by 100. A faster wave gets canceled sooner, so it can't get as deep.", mistake: "wrong-way-round", work: ["9.35 mm × 100 = 935 mm = 935,000 µm"] },
        { value: 9.35, why: "That's the depth at 50 hertz, and it's in millimeters. You left out the new frequency, which is 10,000 times higher.", mistake: "left-one-out" },
      ],
      solution: ["The skin depth is δ = √(2 ε₀ c²/(σ ω)). The copper is the same, so only ω changes.", "The frequency is 500,000 ÷ 50 = 10,000 times higher.", "The depth goes as one over the square root of that. √10,000 = 100, so it's 100 times thinner.", "9.35 mm ÷ 100 = 0.0935 mm, and since a millimeter is 1,000 µm, that's 93.5 µm."],
      sense: "That's a little more than the thickness of a hair. So for radio waves, an ordinary sheet of metal is many skin depths thick.",
    },
    // Why does a phone lose its signal in a closed metal box?
    "1a6b11x": {
      idea: "skin-depth", level: 1, options: [{ mistake: "stopped-means-swallowed" }, null, { mistake: "standing-cause" }],
      solution: ["A phone uses radio waves of about a billion hertz. They don't need air or a wire, only a way through.", "For a wave that fast, the skin depth of a metal is one or two thousandths of a millimeter.", "The wall of the box is hundreds of skin depths thick. Each one leaves only 37 percent of the field, so nothing gets through.", "The metal absorbs very little of the wave. The electrons in the skin send out waves of their own, and those go back as the reflection."],
      sense: "Try calling a phone that's wrapped tightly in kitchen foil. An elevator with metal walls does the same thing.",
    },
    // You look into a silver mirror. Where does the light come from?
    "1strlb0": {
      idea: "plasma-edge", level: 1, options: [{ mistake: "light-is-stuff" }, null, { mistake: "light-is-stuff" }],
      solution: ["The light shakes the free electrons at the front of the silver.", "Visible light is slower than their plasma frequency, so the electrons keep up and move against the field. And shaking charges send out light.", "Going forward, their light cancels the incoming light, so nothing gets deeper than a few tens of nanometers.", "Going back, there's nothing to cancel it. That's the light that reaches your eye."],
      sense: "That's why a coat of silver a ten-thousandth of a millimeter thick makes a good mirror, while glass, which has no free electrons, reflects only 4 percent.",
    },
    // The edge at 9 √N hertz for the high air at noon.
    "1glvioj": {
      idea: "plasma-edge", level: 1,
      typed: [
        { value: 9000000, why: "That's in hertz. The question asks for millions of hertz.", mistake: "size-lost", work: ["9 × 10⁶ hertz"] },
        { value: 1, why: "You took the square root but left out the 9 in front of it.", mistake: "left-one-out", work: ["√10¹² = 10⁶, which is a million"] },
        { value: 56.5, why: "You multiplied by 2π. That would give you ω in radians, but the formula with the 9 already gives hertz.", mistake: "hertz-or-radians", work: ["9 × 6.283 = 56.5"] },
        { value: 90, why: "You lost a power of ten. The square root of 10¹² is 10⁶, because half of 12 is 6.", mistake: "size-lost" },
      ],
      solution: ["The edge is at 9 √N hertz, and N is 10¹².", "The square root cuts the exponent in half: √10¹² = 10⁶.", "9 × 10⁶ hertz is 9 million hertz, or 9 MHz.", "Waves below that are slow enough for the electrons up there to cancel them and send them back."],
      sense: "Short-wave stations broadcast at 3 to 30 MHz, right around this edge. FM radio at 100 MHz and satellites at thousands of MHz get through.",
    },
    // Why can short-wave radio be heard around the world?
    "1lrst8i": {
      idea: "plasma-edge", level: 1, options: [null, { mistake: "standing-cause" }, { mistake: "light-is-stuff" }],
      solution: ["High up in the air, sunlight knocks electrons free. A cloud like that has an edge at a few megahertz.", "Short-wave radio is close to that edge or below it. The electrons keep up with the wave and send it back down, the ground sends it up again, and so it gets around the Earth.", "Satellite signals oscillate hundreds of times faster. The push reverses before the electrons have moved very far, so the wave goes through.", "It's the same law that makes a metal shine in visible light and turn clear in hard ultraviolet."],
      sense: "At night there are fewer electrons, so the edge moves down, and distant stations fade or change. Radio listeners know this well.",
    },
  },
};
