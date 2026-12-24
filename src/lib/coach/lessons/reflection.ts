import type { Random } from "../random";
import { fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, many, num, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "rhythm-changes", habit: "names", name: "Thought the rhythm changes at the border",
    thinking: "In water or glass the crests sit closer together, and in air a shorter wavelength means a bluer color and a higher frequency. So it seems that the frequency or the color must change too, when light goes in.",
    why: [
      "Stand at a gate where people walk in from a wide road to a narrow path. On the path they walk more slowly and closer together. But if 60 people pass the gate each minute, then 60 come in and 60 go on. Otherwise a crowd without end would grow at the gate.",
      "You know it from the pool. A red swimsuit is just as red under water, though the wavelength there is a quarter shorter. The eye goes by the rhythm, and that is the same.",
    ],
    fix: "Keep the frequency when a wave changes material. The speed changes, and the wavelength follows.",
    always: "Across a border the frequency stays. Speed and wavelength change.",
  },
  {
    id: "what-you-notice", habit: "everyday", name: "Took what you notice for what is there",
    thinking: "At one time you see the reflection clearly and at another time not at all. So the reflection itself seems to have changed, or something seems to have kept the light in. Usually we can trust our eyes that far.",
    why: [
      "Light a candle in a dark room, and the whole room glows. Light the same candle outdoors at noon, and nobody notices. The candle has not changed. What has changed is the rest.",
      "Hold a black cloth behind a window at noon, and there you are in the glass, as at night. The 8 percent were there all the time. They only drowned in the light that comes through.",
    ],
    fix: "Ask two questions: how much comes back, and how much other light arrives beside it? You notice the ratio.",
    always: "Seen or not seen: compare it with the light beside it.",
  },
  {
    id: "one-side-only", habit: "part", name: "Looked at one side only",
    thinking: "You went by one material alone, such as the glass or its index. That works in daily life, because on the other side there is nearly always air. So it seems as if shine were a property of the glass itself.",
    why: [
      "Pour water over pebbles from a beach and their gray gloss is gone, though the stones are the same. Put clear glass in oil of the same index and you cannot find it any more.",
      "The electrons on both sides send out waves. What comes back is what is left when the two do not match. Two equal sides leave nothing. So only the difference counts.",
    ],
    fix: "Write down both indexes, near side and far side, before you say anything about the surface.",
    always: "A border has two sides. Write down both indexes.",
  },
  {
    id: "rule-of-glass", habit: "limits", name: "Used the rule for clear, sharp glass",
    thinking: "Clear glass sends back 4 percent, in all colors alike, and the rule ((n − 1)/(n + 1))² gives just that. It has worked every time, so you used it here as well.",
    why: [
      "The rule was made for two things: a border that is sharp compared with a wave of light, and a material in which light does not fade. Take one of them away and it fails. A moth's eye has a soft border and sends back almost nothing. In aluminum light fades within a few nanometers, and 92 percent comes back.",
      "You can see it on a drop of thick blue ink. When it is dry, it shines reddish. No clear glass does that.",
    ],
    fix: "Check two things first. Is the border sharp? Is the material clear at this color? If not, another rule is needed.",
    always: "Sharp and clear? Only then the 4 percent rule holds.",
  },
  {
    id: "waves-as-numbers", habit: "adding", name: "Added waves like plain numbers",
    thinking: "Every layer sends a little back, so it seems enough to add it all up, and then many layers should send back a lot. With coins or drops of rain it is like that: many small amounts make a large one.",
    why: [
      "Waves can meet crest on trough, and then two of them make nothing. The many small waves from a soft border come from many depths, so they arrive with every possible delay. For each one there is another that cancels it.",
      "Look at a thin soap film just before it bursts. It has two surfaces, and both send light back. Yet the film looks black, because the two waves cancel.",
    ],
    fix: "Before you add up waves, ask whether they arrive in step. Only then do many small ones make a large one.",
    always: "Ask about the timing before you add waves.",
  },
  {
    id: "field-for-energy", habit: "names", name: "Mixed up the field and the light",
    thinking: "The formula, or the depth, gave a number, and it seemed to be the answer. But a wave has a field, and it has light, that is energy, and the one goes with the square of the other. Your number is about one of them and the question about the other. They are easy to confuse, because both are called reflected or left over.",
    why: [
      "For glass the field that comes back is 0.2 of the first. If 20 percent of the light came back, windows would be half mirrors. In truth it is 4 percent, and that is 0.2 times 0.2.",
      "The energy goes with the field squared. A tenth of the field carries only a hundredth of the energy, and a field that falls to 37 percent leaves 14 percent of the light.",
    ],
    fix: "Ask what the number is a share of. Fields are b and a. Light, brightness, energy and percent reflected are squares.",
    always: "Percent of the light? Then square the field.",
  },
  {
    id: "other-shaking", habit: "names", name: "Took the formula of the other shaking",
    thinking: "There are two formulas, they use the same letters, and only the place of n differs. At a glance they look alike, and nothing in the numbers warns you when you have the wrong one.",
    why: [
      "At 60° on glass one of them gives 17.7 percent and the other 0.2 percent. That is the difference between glare and no glare, and polarizing sunglasses make use of it.",
      "There is a test that costs nothing. Light that shakes level with the surface never vanishes. So its formula, cos i − n cos r, can never be zero for n above 1. The other one can, at Brewster's angle.",
    ],
    fix: "Level shaking: n stands with cos r. The other kind: n stands with cos i. Test it with Brewster's angle.",
    always: "Level shaking: n goes with the inside angle r.",
  },
  {
    id: "one-color", habit: "everyday", name: "Gave a thing one color only",
    thinking: "A tomato is red and a leaf is green: we give each thing its one look. So the shine of a dye should have the color of the dye, and what gets through should look like what comes back. And if a thing suddenly looks different, the stuff itself seems to have changed.",
    why: [
      "A leaf of beaten gold is yellow when you look at it and greenish when you look through it. Dry blue ink is blue on paper, and a thick drop of it has a reddish shine.",
      "Light has three ways to go: back at the surface, through, or lost inside. What is turned back at the surface is missing in the light that goes through. So the two colors tend to be opposites.",
    ],
    fix: "Ask first which light reaches your eye: the one that turned back at the surface, or the one that has been inside.",
    always: "Surface light or light that was inside? They can differ in color.",
  },
  {
    id: "left-one-out", habit: "part", name: "Left one part out",
    thinking: "One thing did not get its turn: the bending into the glass, the second surface, the size of the angle, the fading part n₂, or a factor such as 2π. The rest of the way was right, so the result looked finished.",
    why: [
      "Leave out n₂ for aluminum, and the formula gives less than 1 percent. Then an aluminum mirror would send back less light than a window pane.",
      "Or leave out the bending: the light inside glass runs at another angle than outside, and its share of the field along the surface changes with it. Every number in the question stands for something that nature does take into account.",
    ],
    fix: "Point at each number of the question and say where it went into your calculation.",
    always: "Check off every number and every surface before you answer.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is right and it is needed on the way. But it answers an earlier question: the sine instead of the angle, one surface instead of two, what is lost instead of what is left.",
    why: [
      "The size often tells. A sine of 0.75 is no angle, for angles here have degrees and go up to 90.",
      "And say the sentence with your number in it: \"0.75 degrees is the angle at which water traps light.\" Then every lamp in a pool would be invisible from above. It does not fit, so a step is missing.",
    ],
    fix: "Say what your number is, with its unit, and then read the last sentence of the question again.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "wrong-way-round", habit: "direction", name: "Put it the wrong way round",
    thinking: "You had the right rule and the right numbers, and two of them changed places: n on the wrong side, a ratio turned over, or a plus where a minus belongs. On paper both ways look equally good.",
    why: [
      "A drawing settles it. Going from air into water a beam of light turns toward the straight line through the surface. If your angle inside is larger than the one outside, the two sides are swapped.",
      "The same with limits. From water into air there is an angle beyond which nothing gets out. From air into water there is none. If you find one there, the ratio is turned over.",
    ],
    fix: "Say first in words which way it goes: toward the line or away from it, more or less. Then compare.",
    always: "On the slower side the beam is closer to the upright line.",
  },
  {
    id: "equal-amounts", habit: "scaling", name: "Took away equal amounts",
    thinking: "The last step took away a certain amount, so the next one should take as much again. So many things in daily life go down evenly: money in a purse, water in a tub, a candle.",
    why: [
      "If a mirror sends back 90 percent, ten mirrors in a row would leave nothing, if each took 10 points away. In truth 35 percent are left. The second mirror can only lose a share of what the first has sent on.",
      "The same with the field behind a surface. Each stretch leaves the same share: 37 percent, then 14, then 5. It gets tiny and never quite zero.",
    ],
    fix: "Multiply once for every step. Do not subtract the same amount again.",
    always: "Same share each time, not the same amount.",
  },
  {
    id: "nothing-there", habit: "picture", name: "Thought nothing is on the other side",
    thinking: "All the light comes back, so behind the surface there seems to be nothing at all. It is called total reflection, and a ray in a drawing ends exactly at the line.",
    why: [
      "Take two blocks of plastic and a beam of microwaves. The first block sends all of it back. Now bring the second one to within a centimeter, still without touching. A part of the wave turns up behind it. If nothing had been in the gap, nothing could have crossed it.",
      "The fields along the surface must be equal on both sides. In the glass there is a field, so outside there must be one too. It only cannot travel away. It fades within a fraction of a wavelength.",
    ],
    fix: "Picture a thin skin of field on the outside. Whatever comes into this skin can take light out.",
    always: "Total reflection has a thin skin of field on the outside.",
  },
  {
    id: "light-is-a-ball", habit: "picture", name: "Pictured light as a flying ball",
    thinking: "You pictured light as something that flies: it bounces off a wall, slips through what is thin or full of holes, and gets stuck in what stops it. For balls and bullets all of that is true.",
    why: [
      "A ball turns back before a wall only if something pushes it. A second glass block near the first pushes nothing away. The field finds a material again in which it can travel, and some light goes on.",
      "A bullet that is stopped stays in the wall. Light that is stopped by silver does not: nearly all of it comes back, and the mirror stays cool in the Sun. And for X-rays a meter of glass is no better mirror than a millimeter. What turns waves back is the jump at the surface, never the thickness behind it.",
    ],
    fix: "Ask what the electrons at the surface do and whether the waves can stay in step. Forget walls and bullets.",
    always: "Waves turn back at a jump, not at a thick wall. Stopped is not swallowed.",
  },
  {
    id: "angle-from-surface", habit: "viewpoint", name: "Measured the angle from the surface",
    thinking: "The angle between a beam and the surface is the one you can see and touch. But all these formulas count from the line that stands straight on the surface, and a question may give one or the other.",
    why: [
      "The two angles add up to 90°. For 45° they are the same, so an exercise with 45° never shows the difference. For a beam that skims the surface one is near 0 and the other near 90.",
      "Test the formula: straight on, nothing bends, and sin i must be 0. So i is 0 there, and it must be counted from the line that stands on the surface.",
    ],
    fix: "Draw the line that stands straight on the surface first. Take 90° minus the angle if it was given from the surface.",
    always: "Draw the upright line first and count the angle from it.",
  },
  {
    id: "size-lost", habit: "units", name: "Lost the size of a number",
    thinking: "The rule was right, and a factor got lost on the way: nanometers for micrometers, percent for a share, or a power of ten. Lengths like these cannot be seen or held, so nothing feels wrong.",
    why: [
      "A percent is a hundredth. A share of 0.04 is 4 percent, and a share of 0.4 is 40 percent. In one case it is a window, in the other nearly half a mirror.",
      "The field outside a glass surface reaches about as far as a fraction of the wavelength. If you find a millimeter for light, or an atom for a microwave, a unit has slipped.",
    ],
    fix: "Write the unit in every line, and compare the end with something known: visible light has 400 to 700 nm.",
    always: "Compare a length with the wavelength before you believe it.",
  },
];

type Maker = (r: Random) => Made | null;
const oneOf = (makers: Record<Level, Maker[]>) => (r: Random, level: Level): Made | null => r.pick(makers[level])(r);
/** Three digits, or four for a number like 1.355, so that the choices look alike. */
const short = (x: number) => num(round(x, x >= 0.1 && x < 10 ? 4 : 3)).replace(/^10(?=[⁻⁰¹²³⁴-⁹])/, "1 × 10");
const labels = (value: number, unit: string) => (value === 1 && unit === "times" ? "Just as much" : `${short(value)}${unit && !/^[%°]/.test(unit) ? " " : ""}${unit}`);

/** A situation whose right sentence is found again by a calculation. */
const told = (question: string, right: [text: string, why: string], wrong: [text: string, why: string, mistake: string][], solution: string[], sense: string, proof: Made["proof"]): Made => ({
  question, solution, sense, proof,
  right: { text: right[0], value: right[0], why: right[1] },
  wrong: wrong.map(([text, why, mistake]) => ({ text, value: text, why, mistake })),
});

interface Sum {
  question: string; value: number; unit: string; hint: string; why: string;
  wrong: [value: number, mistake: string, why: string, ...work: string[]][];
  solution: string[]; sense: string; proof: () => number;
}
/** A calculation. The answer is typed, or it is one of a few numbers. Very large and very small ones are always chosen. */
const calc = (r: Random, s: Sum, choose = false): Made => {
  const pick = choose || s.value < 0.001 || s.value >= 1e5 || r.chance(0.3), all = s.wrong.filter(([v]) => v >= 0 && Number.isFinite(v) && !(s.unit === "%" && v > 100));
  // Other wrong answers each time, some smaller and some larger, so that the right one does not always stand in the same place.
  const far = all.filter(([v]) => Math.abs(v - s.value) > 0.06 * Math.max(v, s.value)), low = r.shuffle(far.filter(([v]) => v < s.value)), high = r.shuffle(far.filter(([v]) => v > s.value));
  const count = Math.min(far.length, r.pick([2, 3, 3])), down = r.int(Math.max(0, count - high.length), Math.min(count, low.length));
  const some = pick ? [...low.slice(0, down), ...high.slice(0, count - down)] : all;
  return {
    question: s.question, solution: s.solution, sense: s.sense, proof: s.proof,
    right: { value: s.value, why: s.why, ...(pick && { text: labels(s.value, s.unit) }) },
    wrong: some.map(([value, mistake, why, ...work]) => ({ value, mistake, why, ...(work.length > 0 && { work }), ...(pick && { text: labels(value, s.unit) }) })),
    ...(!pick && { typed: { unit: s.unit, hint: s.hint } }),
  };
};

const DEG = Math.PI / 180, sin = (a: number) => Math.sin(a * DEG), cos = (a: number) => Math.cos(a * DEG), arcsin = (x: number) => Math.asin(x) / DEG;
/** The angle behind the border by Snell's law. */
const bend = (n: number, m: number, i: number) => arcsin((n * sin(i)) / m);
/** The same angle from the way of least time: the crossing point must be the best one between two places. */
const quickest = (n: number, m: number, i: number): number => {
  const x = Math.tan(i * DEG);
  return solve((s) => slope((y) => n * Math.hypot(1, y) + m * Math.hypot(1, x + Math.tan(s * DEG) - y), x), 0.001, 89.9);
};
/** Fields that come back for one unit, with n the index of the far side over the near side. */
const level = (n: number, i: number) => { const t = cos(bend(1, n, i)); return (cos(i) - n * t) / (cos(i) + n * t); };
const other = (n: number, i: number) => { const t = cos(bend(1, n, i)); return (n * cos(i) - t) / (n * cos(i) + t); };
const straight = (a: number, b: number) => ((a - b) / (a + b)) ** 2;
/** The share that comes back, found from the energy: what comes in must go back or on. `gain` is the energy of the wave going on for a field of 1. */
const byEnergy = (gain: number, turn = 1): number => solve((b) => (1 - b * b - gain * (turn * (1 + b)) ** 2) / (1 + b), -1 + 1e-9, 1) ** 2;
/** Fade of the field outside, for each unit of length, with the length of the arrow along the surface s = n sin i. */
const fadeRate = (s: number, wave: number) => ((2 * Math.PI) / wave) * Math.sqrt(s * s - 1);
/** Follows the curve of a fading field in small steps until 1/e is left. */
const reach = (rate: number): number => { const b = moving({ x: 1, vx: -1 }, (p) => [p.x, 0], (p) => p.x <= Math.exp(-1), 0.0005); return b.t / rate; };
/** Share that crosses a gap, by following field and slope step by step through it. `flip` is 1 for level shaking and n² for the other kind. */
const crossing = (n: number, i: number, d: number, flip = 1): number => {
  const k = 2 * Math.PI * Math.sqrt((n * sin(i)) ** 2 - 1), p = (2 * Math.PI * n * cos(i)) / flip, steps = 4000, h = d / steps;
  let [e, de, f, df] = [1, 0, 0, p];
  for (let s = 0; s < steps; s++) { de += k * k * e * h * 0.5; df += k * k * f * h * 0.5; e += de * h; f += df * h; de += k * k * e * h * 0.5; df += k * k * f * h * 0.5; }
  return 4 / ((e + df / p) ** 2 + (f - de / p) ** 2);
};

/** Share that crosses a wide gap, up to a fixed factor, from a field that fades step by step on its way over. */
const crossingWide = (rate: number, d: number): number => { let field = 1; for (let i = 0; i < 20000; i++) field *= 1 - (rate * d) / 20000; return field * field; };

const CLEAR = [["water", 1.33], ["ice", 1.31], ["window glass", 1.52], ["clear plastic", 1.49], ["quartz glass", 1.46], ["heavy glass", 1.7], ["sapphire", 1.77], ["diamond", 2.42], ["alcohol", 1.36], ["table salt", 1.54]] as const;

/** Something clear for which such an index is realistic. */
const clearThing = (r: Random, n: number): string => r.pick(n < 1.4 ? ["a clear liquid", "a soft, clear gel"] : n < 1.7 ? ["a clear plastic", "a kind of glass", "a clear oil"] : n < 2 ? ["a heavy kind of glass", "a clear crystal"] : ["a clear crystal", "a cut gem"]);

/** Metals and their two parts of the index for yellow light, rounded from measured values. */
const SHINY = [["silver", 0.13, 3.9], ["gold", 0.27, 2.9], ["copper", 0.45, 2.7], ["aluminum", 1.2, 7.3], ["chromium", 3.2, 3.3], ["iron", 2.9, 3.1], ["nickel", 1.9, 3.6], ["platinum", 2.3, 4.1], ["mercury", 1.6, 5.1], ["tungsten", 3.5, 2.7], ["rhodium", 2, 5], ["titanium", 2.5, 3.4], ["sodium", 0.05, 2.4]] as const;
const shine = (a: number, b: number) => ((a - 1) ** 2 + b * b) / ((a + 1) ** 2 + b * b);

const ideas: Idea[] = [
  {
    id: "in-step", name: "Waves stay in step along the border",
    spot: "Light or another wave goes from one material into another, and you want its angle, its wavelength or its color afterwards.",
    teach: [
      "A marching band walks across a field and comes on a slant to a muddy strip. Row after row reaches the mud. In the mud everyone takes shorter steps, but the drum beats the same for all. If a row is to stay unbroken, it has to turn a little where it enters. Nobody orders the turn. It follows from keeping the beat and keeping the rows whole.",
      "The beat is the frequency. It cannot change at a border, because each crest that arrives makes one crest go on. The shorter steps are the shorter wavelength, λ/n.",
      "Now stand on the border and watch the crests run past your feet. Your left foot stands in the air and counts the crests there, your right foot stands in the glass and counts those. They must be the same crests at the same places. Along the border they lie λ/sin i apart on the one side, and (λ/n)/sin r on the other. Set them equal and you have sin i = n sin r. Snell's law is nothing but this.",
      "The wave that goes back is on the same side as the first, so it has the same step length. In step and equally long steps means the same angle: the law of the mirror.",
    ],
    see: {
      demo: { module: "refraction", params: { angle: 60, index1: 1, index2: 1.5 }, sliders: ["angle", "index1", "index2"] },
      guess: "At 60° the beam goes on at 35.3° in the glass. Now make the top material 1.33, water, and leave the glass as it is. Will the beam bend more, less or as much as before? And what if both are 1.5?",
      saw: "Less: now it goes on at 50.2°, because water and glass are closer to each other than air and glass. With 1.5 on both sides it goes straight through, at 60°. Only the difference of the two sides bends light.",
    },
    plan: [
      "Keep the frequency: it is the same on both sides.",
      "Inside a material with index n the wavelength is the one in empty space divided by n.",
      "Draw the line that stands straight on the border and count both angles from it.",
      "Use n sin i on one side = n sin r on the other. Then check: closer to the line in the denser material.",
    ],
    say: {
      ask: "Why does light bend when it goes on a slant into water? Does the water pull it down?",
      points: ["Nothing pulls it", "In water the wave runs more slowly, so its crests lie closer together", "Along the surface the crests of both waves must fit together", "They only fit if the wave turns"],
      model: "Nothing pulls on the light. In water the wave is slower, so its crests are closer together. But along the surface each crest in the air must meet its own crest in the water, or the two waves would tear apart there. Closer crests can only meet the wider ones along the line if they lie at another slant. So the wave turns, and the direction of the light with it. A row of marching people that comes slantwise into mud turns for the same reason.",
    },
    step: "Keeping in step",
    before: { lesson: "least-time", what: "Snell's law, found there from the way that takes the least time" },
    make: oneOf({
      1: [
        (r) => {
          const [what, n] = r.pick(CLEAR), [color, l] = r.pick([["Violet", 410], ["Blue", 460], ["Green", 530], ["Yellow", 580], ["Orange", 610], ["Red", 650], ["Deep red", 700]] as const), f = round(299.8 / l * 1000, 3), ask = r.chance(0.4);
          return ask ? calc(r, {
            question: `${color} light shakes ${num(f)} million million times a second in air. How many million million times a second does it shake in ${what}, where n is ${n}?`,
            value: f, unit: "", hint: "How many crests go on from the border each second, if this many arrive?", why: "Each crest that arrives at the border makes one crest go on. So the rhythm stays.",
            wrong: [[f / n, "rhythm-changes", "The wave gets slower, not its rhythm. Otherwise crests would pile up at the border.", `${num(f)} ÷ ${n} = ${num(f / n)}`], [f * n, "rhythm-changes", "The crests lie closer together, but they also run more slowly. As many pass each second as before.", `${num(f)} × ${n} = ${num(f * n)}`], [l / n, "stopped-early", "That is its wavelength there, in nanometers. The question asks how often it shakes.", `${l} ÷ ${n} = ${num(l / n)} nm`]],
            solution: ["The electrons at the border are shaken by the incoming wave, and they shake exactly as fast.", "They make the wave that goes on. So it has the same rhythm.", `It stays at ${num(f)} million million each second.`],
            sense: `So the light keeps its color. Its wavelength does change, to ${num(l / n)} nm.`,
            proof: () => { const speed = 299.8 / n, wave = l / n; return (speed / wave) * 1000; },
          }) : calc(r, {
            question: `${color} light has a wavelength of ${l} nm in air. What is it in ${what}, where n is ${n}?`,
            value: l / n, unit: "nm", hint: "It shakes as fast as before but runs n times slower.", why: `The wave runs ${n} times slower at the same rhythm: ${l} ÷ ${n} = ${num(l / n)} nm.`,
            wrong: [[l * n, "wrong-way-round", "The wave gets slower, so in one swing it gets less far, not farther.", `${l} × ${n} = ${num(l * n)} nm`], [l, "rhythm-changes", "The rhythm stays, but the wavelength does not. The wave runs more slowly now."], [l / (n * n), "rhythm-changes", "You divided by n twice, as if the rhythm had changed as well as the speed. Only the speed has.", `${l} ÷ ${n} ÷ ${n} = ${num(l / n / n)} nm`]],
            solution: ["The rhythm is the same on both sides.", `In ${what} the crests run at c/${n}, so in one swing they get only 1/${n} as far.`, `${l} ÷ ${n} = ${num(l / n)} nm.`],
            sense: "Shorter than before, but the color stays, because the eye goes by the rhythm.",
            proof: () => { const swing = l / 299.8; return (299.8 / n) * swing; },
          });
        },
        (r) => {
          const a = r.pick([10, 15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75, 80]), [beam, mirror] = r.pick([["A laser beam", "a mirror"], ["Sunlight", "a calm lake"], ["The beam of a lighthouse", "the flat sea"], ["A flashlight beam", "a sheet of glass on a table"], ["A radar beam", "a flat metal roof"]] as const), i = 90 - a, turn = r.chance(0.5), v = turn ? 2 * a : 2 * i;
          return calc(r, {
            question: turn ? `${beam} hits ${mirror} and makes an angle of ${a}° with the surface. A part of it turns back there. By how many degrees has this part changed its direction?` : `${beam} hits ${mirror} and makes an angle of ${a}° with the surface. How large is the angle between the beam that comes in and the beam that goes back?`,
            value: v, unit: "°", hint: "It leaves with the same angle on the other side. Make a small drawing.", why: turn ? `Without the surface it would go on ${a}° below it. Now it goes off ${a}° above it: ${a} + ${a} = ${v}°.` : `From the upright line it is 90 − ${a} = ${i}° on each side, and ${i} + ${i} = ${v}°.`,
            wrong: [[180 - v, "angle-from-surface", turn ? "That is the angle between the two beams. The change of direction is what is missing to 180°." : `You used the ${a}° from the surface. Between the two beams lies twice the angle from the upright line.`, turn ? `2 × ${i} = ${2 * i}` : `2 × ${a} = ${2 * a}`], [v / 2, "stopped-early", "That is only one half of it. The beam has an angle coming in and the same angle going out.", `${num(v / 2)}°`], [turn ? 90 + a : i / 2, "wrong-way-round", "A drawing helps: put the surface level and the upright line on it, then enter both beams."]],
            solution: [`The beam that goes back must stay in step along the surface, and its wavelength is the same. So it leaves at the same angle: ${a}° from the surface, on the other side.`, turn ? `To go from ${a}° downward to ${a}° upward it turns by ${a} + ${a} = ${v}°.` : `Counted from the upright line, both beams stand at 90 − ${a} = ${i}°.`, ...(turn ? [] : [`They lie on different sides of it, so the angle between them is ${i} + ${i} = ${v}°.`])],
            sense: turn ? "Skimming the surface it would hardly turn, and straight on it would turn by 180°. This lies in between." : "Straight on, the two beams lie on top of each other. The more it skims, the farther they are apart.",
            proof: () => { const [x, y] = [cos(a), -sin(a)], [u, w] = [x, -y], between = Math.acos(x * u + y * w) / DEG; return turn ? between : 180 - between; },
          });
        },
      ],
      2: [
        (r) => {
          const [what, m] = r.pick(CLEAR), out = r.chance(0.35), limit = arcsin(1 / m), i = out ? 5 * r.int(2, Math.floor((limit - 3) / 5)) : 5 * r.int(5, 16), a = out ? m : 1, b = out ? 1 : m, v = bend(a, b, i), given = r.chance(0.35);
          if (!Number.isFinite(v)) return null;
          return calc(r, {
            question: `${r.pick(["A beam", "A thin beam", "A ray of light"])} goes ${out ? `from ${what} (n = ${m}) into air` : `from air into ${what} (n = ${m})`}. ${given ? `It makes ${90 - i}° with the surface. At what angle from the line that stands straight on the surface does it go on?` : `It makes ${i}° with the line that stands straight on the surface. At what angle from that line does it go on?`}`,
            value: v, unit: "°", hint: `n sin i is the same on both sides.${given ? " Count the angle from the upright line first: 90° minus the given one." : ""}`, why: `${num(a)} × sin ${i}° = ${num(b)} × sin r, so sin r = ${num(sin(v))} and r = ${num(v)}°.`,
            wrong: [[bend(b, a, i), "wrong-way-round", out ? "Going into air the beam bends away from the line. You bent it toward the line." : "Going into the denser material the beam bends toward the line. You bent it away.", `sin r = ${num(b / a)} × ${num(sin(i))} = ${num((b / a) * sin(i))}, so r = ${num(bend(b, a, i))}°`], [i, "left-one-out", "You left out the bending. The two sides have different indexes, and this beam is not straight on."], [90 - v, "angle-from-surface", "That is the angle from the surface. Count from the line that stands on it.", `90 − ${num(v)} = ${num(90 - v)}°`], [bend(a, b, 90 - i), "angle-from-surface", "You put the angle from the surface into the formula.", `sin r = ${num(a / b, 4)} × sin ${90 - i}° = ${num((a / b) * sin(90 - i))}, so r = ${num(bend(a, b, 90 - i))}°`]],
            solution: [...(given ? [`From the upright line the beam stands at 90 − ${90 - i} = ${i}°.`] : []), "Along the surface both waves must be in step, so n sin i is the same on both sides.", `Here ${num(a)} × sin ${i}° = ${num(a * sin(i))}.`, `So sin r = ${num(a * sin(i))} ÷ ${num(b)} = ${num(sin(v))}, and r = ${num(v)}°.`],
            sense: out ? `Farther from the line than the ${i}° inside, as it should be on the way into air.` : `Closer to the line than the ${i}° outside, as it should be in the denser material.`,
            proof: () => quickest(a, b, i),
          });
        },
        (r) => {
          const [what, n] = r.pick(CLEAR.filter((x) => x[1] < 1.8)), l = r.pick([450, 500, 520, 550, 600, 633, 650]), i = r.pick([20, 25, 30, 35, 40, 45, 50, 60, 70]), v = l / sin(i);
          return calc(r, {
            question: `Light with a wavelength of ${l} nm in air falls on ${what}, n = ${n}, at ${i}° from the upright line. Go along the surface just inside the ${what.split(" ").at(-1)}. How far apart are the crests you meet, in nanometers?`,
            value: v, unit: "nm", hint: "Along the surface both sides are in step. So work it out on the side where you know everything.", why: `Outside, the crests lie ${l} ÷ sin ${i}° = ${num(v)} nm apart along the surface, and inside they must meet the same ones.`,
            wrong: [[v / n, "rhythm-changes", "Inside, the wavelength is shorter, but the wave has also turned. Along the surface the crests lie exactly as far apart as outside.", `${num(v)} ÷ ${n} = ${num(v / n)} nm`], [l * sin(i), "wrong-way-round", "On a slant you meet the crests less often than straight across them, so they must be farther apart than the wavelength.", `${l} × ${num(sin(i))} = ${num(l * sin(i))} nm`], [l / n, "stopped-early", "That is the wavelength inside, straight across the crests. You are walking along the surface.", `${l} ÷ ${n} = ${num(l / n)} nm`], [l, "left-one-out", "That would be so if you walked straight across the crests. You walk on a slant."]],
            solution: ["The waves on both sides must be in step at every point of the surface. So the distance of the crests along it is the same.", `Outside, the part of the arrow k along the surface is k sin ${i}°, so the crests lie farther apart there: λ ÷ sin ${i}°.`, `${l} ÷ ${num(sin(i))} = ${num(v)} nm, outside and inside.`],
            sense: "More than the wavelength, as it must be on a slant. If the light came straight on, all of the surface would be one single crest.",
            proof: () => { const t = bend(1, n, i); return l / n / sin(t); },
          });
        },
      ],
      3: [
        (r) => {
          const [first, last, a, z] = r.pick([["a sheet of plastic, n = 1.59,", "water", 1.59, 1.33], ["the glass wall of an aquarium, n = 1.52,", "water", 1.52, 1.33], ["a layer of oil, n = 1.47,", "water", 1.47, 1.33], ["a film of water, n = 1.33,", "a pane of glass with n = 1.52", 1.33, 1.52], ["a coat of varnish, n = 1.5,", "a sapphire with n = 1.77", 1.5, 1.77], ["a thin layer of tears, n = 1.34,", "a contact lens with n = 1.42", 1.34, 1.42]] as const), i = r.pick([25, 30, 35, 40, 45, 50, 55, 60, 65, 70]), v = bend(1, z, i), mid = bend(1, a, i);
          return calc(r, {
            question: `Light in air meets ${first} at ${i}° from the upright line. It goes through and on into ${last === "water" ? "water, n = 1.33" : last}. All the surfaces are flat and lie one on top of the other. At what angle does it run in the last material?`,
            value: v, unit: "°", hint: "n sin i is the same in every layer. What does the layer in the middle change?", why: `n sin i stays ${num(sin(i))} in all three, so in the last one sin r = ${num(sin(i))} ÷ ${z} = ${num(sin(v))}.`,
            wrong: [[mid, "stopped-early", "That is the angle in the middle layer. The light goes on from there into the last one.", `sin r = ${num(sin(i))} ÷ ${a} = ${num(sin(mid))}, so r = ${num(mid)}°`], [arcsin(sin(i) / (a * z)), "one-side-only", "You divided by both indexes. At the second border the light no longer comes from air, but from the layer in the middle.", `sin r = ${num(sin(i))} ÷ ${a} ÷ ${z} = ${num(sin(i) / a / z)}, so r = ${num(arcsin(sin(i) / a / z))}°`], [arcsin((sin(i) * z) / a), "wrong-way-round", "At the second border the two indexes changed places.", `sin r = ${num(sin(i))} × ${z} ÷ ${a} = ${num((sin(i) * z) / a)}, so r = ${num(arcsin((sin(i) * z) / a))}°`], [i, "left-one-out", "The bending was left out. The last material is not air."]],
            solution: [`In air n sin i is 1 × sin ${i}° = ${num(sin(i))}.`, `In the middle layer it is the same: ${a} × sin r = ${num(sin(i))}, which gives ${num(mid)}°.`, `And in the last one again: ${z} × sin r = ${num(sin(i))}, so sin r = ${num(sin(v))}.`, `r = ${num(v)}°. The layer in the middle has dropped out.`],
            sense: "It is the same angle as without the middle layer. A flat layer shifts a beam a little to the side but does not turn it.",
            proof: () => quickest(a, z, quickest(1, a, i)),
          });
        },
        (r) => {
          const [story, v1, v2, i] = r.pick([["Sound in air, 340 m/s, meets the flat surface of a lake, where it runs at 1,480 m/s", 340, 1480, r.pick([4, 5, 6, 7, 8, 9, 10, 11, 12])], ["Ripples come from deep water, where they run at 30 cm/s, to a straight step where it gets shallow and they run at 20 cm/s", 30, 20, r.pick([20, 30, 40, 45, 50, 60, 70])], ["Ocean waves run at 12 m/s and reach the straight edge of a shelf, where they run at 7 m/s", 12, 7, r.pick([20, 30, 40, 45, 50, 60, 70])], ["The slow shaking of an earthquake goes up from hard rock, 5 km/s, into soft rock with 3 km/s", 5, 3, r.pick([20, 25, 30, 35, 40, 50, 60])], ["Sound in cold air, 330 m/s, goes up into a warm layer with 350 m/s", 330, 350, r.pick([20, 30, 40, 45, 50, 55, 60, 65])]] as const), v = arcsin((sin(i) * v2) / v1), one = /^(Sound|The slow)/.test(story);
          if (!Number.isFinite(v)) return null;
          return calc(r, {
            question: `${story}. ${one ? "It arrives" : "They arrive"} at ${i}° from the line that stands straight on the border. At what angle ${one ? "does it" : "do they"} go on?`,
            value: v, unit: "°", hint: "Any wave must stay in step along a border. Faster means longer waves, so sin r ÷ sin i is the ratio of the speeds.", why: `sin r = sin ${i}° × ${num(v2)} ÷ ${num(v1)} = ${num(sin(v))}, so r = ${num(v)}°.`,
            wrong: [[arcsin((sin(i) * v1) / v2), "wrong-way-round", v2 > v1 ? "Where the wave runs faster it bends away from the line. You bent it toward the line." : "Where the wave runs more slowly it bends toward the line. You bent it away.", `sin r = sin ${i}° × ${num(v1)} ÷ ${num(v2)} = ${num((sin(i) * v1) / v2)}, so r = ${num(arcsin((sin(i) * v1) / v2))}°`], [i, "left-one-out", "The speeds differ, so the wave must turn."], [90 - v, "angle-from-surface", "That is the angle from the border. Count from the line that stands on it.", `90 − ${num(v)} = ${num(90 - v)}°`]],
            solution: ["Nothing here is special about light. The waves on both sides must be in step along the border, and they have the same rhythm.", `The wavelength goes with the speed, so along the border sin r ÷ sin i = ${num(v2)} ÷ ${num(v1)} = ${num(v2 / v1)}.`, `sin r = ${num(sin(i))} × ${num(v2 / v1)} = ${num(sin(v))}, and r = ${num(v)}°.`],
            sense: v2 > v1 ? "Faster on the far side, so it bends away from the line, like light that leaves water." : "Slower on the far side, so it bends toward the line, like light that enters water. That is why ocean waves turn and come in almost straight onto a beach.",
            proof: () => quickest(1 / v1, 1 / v2, i),
          });
        },
        (r) => {
          const [what, n] = r.pick(CLEAR.filter((x) => x[1] < 1.8)), l = r.pick([400, 450, 500, 550, 600, 650]), i = r.pick([30, 40, 45, 50, 60, 70]), k0 = (2 * Math.PI * 1000) / l, v = k0 * Math.sqrt(n * n - sin(i) ** 2);
          return calc(r, {
            question: `Light with ${l} nm in air hits ${what}, n = ${n}, at ${i}° from the upright line. In air its arrow k is ${num(k0, 4)} radians per micrometer long. Inside, how many radians does the wave turn through for each micrometer straight inward?`,
            value: v, unit: "per µm", hint: "The arrow inside is n times as long. The part along the surface has not changed. Pythagoras gives the part straight inward.", why: `The arrow inside is ${num(n * k0, 4)} long, with ${num(k0 * sin(i), 4)} along the surface. √(${num(n * k0, 4)}² − ${num(k0 * sin(i), 4)}²) = ${num(v)}.`,
            wrong: [[n * k0, "stopped-early", "That is the whole arrow inside. Only a part of it points straight inward.", `${n} × ${num(k0, 4)} = ${num(n * k0)}`], [n * k0 * cos(i), "left-one-out", "You used the angle outside. The wave has turned toward the upright line.", `${num(n * k0)} × cos ${i}° = ${num(n * k0 * cos(i))}`], [k0 * cos(i), "one-side-only", "That is the part straight inward for the arrow in air.", `${num(k0)} × cos ${i}° = ${num(k0 * cos(i))}`], [Math.sqrt((n * k0) ** 2 + (k0 * sin(i)) ** 2), "wrong-way-round", "The two parts add up to the whole arrow, squared. So one part is the whole minus the other, not plus."]],
            solution: [`Along the surface the arrow has the part ${num(k0, 4)} × sin ${i}° = ${num(k0 * sin(i), 4)}, outside and inside.`, `Inside, the whole arrow is n times as long: ${n} × ${num(k0, 4)} = ${num(n * k0, 4)}.`, `Pythagoras: ${num(n * k0, 4)}² − ${num(k0 * sin(i), 4)}² = ${num(v * v, 4)}.`, `The root is ${num(v)} radians per micrometer.`],
            sense: `A little less than the whole arrow, ${num(n * k0)}, because the wave runs nearly straight inward now.`,
            proof: () => n * k0 * cos(quickest(1, n, i)),
          });
        },
      ],
    }),
  },
  {
    id: "jump", name: "The jump decides how much comes back",
    spot: "Light falls straight onto the border of two clear materials, and the question is how much is sent back or goes on.",
    teach: [
      "Send a jerk along a rope that is tied to a thicker rope. At the knot a part of it comes back. Tie on a rope of the same kind instead, and nothing comes back, as if there were no knot. Tie on a very heavy one, and nearly all returns, turned upside down. The knot itself does nothing. Only the difference of the two ropes counts.",
      "For light the two ropes are the two indexes. At the border the fields must fit together, and that leaves over a wave going back with the size (near − far)/(near + far). From air into glass that is (1 − 1.5)/(1 + 1.5) = −0.2. The minus says: upside down.",
      "That is the field. The light, that is the energy, goes with its square: 0.2 × 0.2 = 0.04, so 4 percent. Going out of the glass it is +0.2, and again 4 percent. So a pane has two such borders.",
      "Try the extremes. Two equal materials give zero: a glass rod in oil of the same index vanishes. A large jump, from air into diamond with 2.42, gives 17 percent: that is a part of its sparkle.",
    ],
    see: {
      demo: { plot: "fresnel" },
      guess: "Look at the left edge, where light comes straight on. For n = 1.5 the readout says 4.0 percent. The jump from 1 to 1.5 is 0.5. Make it twice as large, n = 2. Will 8 percent come back?",
      saw: "11.1 percent, almost three times as much. For small jumps the reflection grows with the square of the jump. At n = 2.4, near diamond, it is 17 percent, and at 1.1 only 0.2.",
    },
    plan: [
      "Write down the index on the near side and on the far side.",
      "Field that comes back: (near − far)/(near + far).",
      "Square it for the light. Times 100 is percent.",
      "Count the surfaces. Each one leaves its share of what reaches it.",
    ],
    say: {
      ask: "Why can you hardly see a clean glass under water in the sink, though you see it well on the table?",
      points: ["You see a clear thing by the light that its surface sends back or bends", "That depends on the difference of the two indexes", "Glass and air differ a lot, glass and water only a little", "So under water nearly nothing comes back"],
      model: "A clear glass has no color, so I only see it by the light that turns back or bends at its surface. How much turns back depends on how different the two sides are. Between air and glass the index jumps from 1 to 1.5, and 4 percent come back. Between water and glass it goes only from 1.33 to 1.5, and that is less than half a percent. So under water the glass almost disappears.",
    },
    step: "How much comes back",
    before: { lesson: "polarization", what: "the same 4 percent, found there by counting energy" },
    make: oneOf({
      1: [
        (r) => {
          const [what, n0] = r.pick(CLEAR), n = r.chance(0.4) ? n0 : round(1.3 + 0.02 * r.int(0, 68), 3), name = n === n0 ? what : clearThing(r, n), b = (n - 1) / (n + 1), v = 100 * b * b;
          return calc(r, {
            question: `Light falls straight from air onto ${name} with the index ${n}. What percent of it comes back from the surface?`,
            value: v, unit: "%", hint: "First (n − 1)/(n + 1). That is the field. Then square it.", why: `(${n} − 1) ÷ (${n} + 1) = ${num(b)}, and squared that is ${num(b * b)}.`,
            wrong: [[100 * b, "field-for-energy", "That is the share of the field. The light goes with its square.", `${num(n - 1)} ÷ ${num(n + 1)} = ${num(b)}`], [100 * (1 - b * b), "stopped-early", "That is what goes on into the material. The question asks for what comes back.", `100 − ${num(v)} = ${num(100 - v)}`], [100 * (n - 1) ** 2, "left-one-out", "What stands below the line was left out.", `(${n} − 1)² = ${num((n - 1) ** 2)}`], [v / 100, "size-lost", "That is the share. As a percentage it is a hundred times as large."]],
            solution: [`The field that comes back is (1 − ${n}) ÷ (1 + ${n}) = −${num(b)} of the first.`, `The light goes with the square: ${num(b)}² = ${num(b * b)}.`, `That is ${num(v)} percent. The minus sign says that the wave comes back upside down.`],
            sense: n > 2 ? "Much more than the 4 percent of glass. That is a part of the sparkle of diamonds and other stones with a large index." : n > 1.65 ? "More than the 4 percent of window glass, because the jump is larger." : "Window glass has about 4 percent, water 2. So this fits.",
            proof: () => 100 * byEnergy(n),
          });
        },
        (r) => {
          const [a, na, b, nb] = r.pick([["air", 1, "water", 1.33], ["water", 1.33, "air", 1], ["air", 1, "glass", 1.52], ["glass", 1.52, "air", 1], ["water", 1.33, "glass", 1.52], ["glass", 1.52, "water", 1.33], ["glass", 1.52, "diamond", 2.42], ["diamond", 2.42, "water", 1.33], ["oil", 1.47, "air", 1], ["ice", 1.31, "water", 1.33]] as const), flipped = "It comes back upside down", same = "It comes back the same way up", down = nb > na;
          return told(
            `A light wave in ${a}, n = ${na}, comes straight onto ${b}, n = ${nb}. Follow a crest of the electric field. How does it come back?`,
            down ? [flipped, `The far side has the larger index. (${na} − ${nb}) is below zero, and that turns the field over.`] : [same, `The far side has the smaller index. (${na} − ${nb}) is above zero, so a crest stays a crest.`],
            [down ? [same, "That is so when the far side has the smaller index. Here it has the larger one.", "wrong-way-round"] : [flipped, "That is so when the light meets the denser side. Here it comes from the denser side.", "wrong-way-round"], ["It does not come back at all, since both are clear", "Clear only means that nothing is swallowed. At every jump of the index a part turns back.", "one-side-only"]],
            [`The field that comes back is (near − far)/(near + far) = (${na} − ${nb}) ÷ (${na} + ${nb}).`, `The top is ${num(na - nb)}, which is ${down ? "below" : "above"} zero.`, down ? "So the field comes back turned over: a crest returns as a trough." : "So a crest returns as a crest."],
            "At the front of a soap film the wave is turned over and at its back it is not. That is why a very thin film looks black.",
            () => (solve((x) => 1 - x - (nb / na) * (1 + x), -0.999, 1) < 0 ? flipped : same),
          );
        },
      ],
      2: [
        (r) => {
          const [a, na, b, nb] = r.pick([["water", 1.33, "window glass", 1.52], ["water", 1.33, "diamond", 2.42], ["water", 1.33, "sapphire", 1.77], ["window glass", 1.52, "diamond", 2.42], ["oil", 1.47, "heavy glass", 1.8], ["oil", 1.47, "diamond", 2.42], ["heavy glass", 1.7, "water", 1.33], ["alcohol", 1.36, "ruby", 1.76], ["glue", 1.55, "heavy glass", 1.85], ["window glass", 1.52, "sapphire", 1.77], ["diamond", 2.42, "water", 1.33], ["water", 1.33, "clear plastic", 1.59]] as const), f = Math.abs(na - nb) / (na + nb), v = 100 * f * f, alone = 100 * straight(1, nb === 1.33 ? na : nb), power = r.pick([10, 20, 50, 100, 200, 500]), watts = r.chance(0.5);
          return calc(r, {
            question: `Light goes straight from ${a}, n = ${na}, onto ${b}, n = ${nb}. ${watts ? `The beam carries ${power} milliwatts. How many milliwatts come back?` : "What percent of it comes back?"}`,
            value: watts ? (v / 100) * power : v, unit: watts ? "mW" : "%", hint: "The index of one side against the other: (near − far)/(near + far), and then the square.", why: `(${num(Math.max(na, nb))} − ${num(Math.min(na, nb))}) ÷ (${na} + ${nb}) = ${num(f)}, squared ${num(f * f)}${watts ? `, times ${power} mW` : ""}.`,
            wrong: ([[alone, "one-side-only", `That is the reflection in air. Here the light comes from ${a}, and only the difference between the two counts.`], [100 * f, "field-for-energy", "That is the share of the field. Square it for the light.", `${num(Math.abs(na - nb))} ÷ ${num(na + nb)} = ${num(f)}`], [100 * (na - nb) ** 2, "left-one-out", "What stands below the line was left out.", `${num(Math.abs(na - nb))}² = ${num((na - nb) ** 2)}`], [100 - v, "stopped-early", "That is what goes on. The question asks for what comes back."], watts ? [(100 * v) / power, "stopped-early", "That is the share in percent. The question asks for milliwatts."] : [v / 100, "size-lost", "That is the share. As a percentage it is a hundred times as large."]] as [number, string, string, string?][]).map(([x, m, w, k]) => [watts ? (x / 100) * power : x, m, w, ...(k ? [k] : []), ...(k && watts ? [`${num(x / 100)} × ${power} = ${num((x / 100) * power)} mW`] : [])] as [number, string, string, ...string[]]),
            solution: [`Both sides count: ${num(Math.max(na, nb))} − ${num(Math.min(na, nb))} = ${num(Math.abs(na - nb))}, and ${na} + ${nb} = ${num(na + nb)}.`, `The field that comes back is ${num(Math.abs(na - nb))} ÷ ${num(na + nb)} = ${num(f)} of the first.`, `The light is the square of that: ${num(f * f)}, or ${num(v)} percent.`, ...(watts ? [`Of ${power} mW that is ${num((v / 100) * power)} mW.`] : [])],
            sense: `From air it would be ${num(alone)} percent. ${v < alone ? "Less now, because the two sides are more alike." : "The jump is larger here."}`,
            proof: () => byEnergy(nb / na) * (watts ? power : 100),
          });
        },
        (r) => {
          const [what, n, k, clear] = r.pick([["A window with two panes", 1.52, 4, "glass"], ["A window with three panes", 1.52, 6, "glass"], ["A camera lens made of 5 separate glass lenses", 1.6, 10, "glass"], ["An old telescope with 4 separate lenses", 1.55, 8, "glass"], ["A stack of 5 plastic sheets with air between them", 1.49, 10, "plastic"], ["A microscope with 6 separate lenses", 1.65, 12, "glass"], ["A pair of goggles over a pair of glasses", 1.55, 4, "plastic"], ["A showcase with a single pane", 1.52, 2, "glass"]] as const), R = straight(1, n), v = 100 * (1 - R) ** k, lost = r.chance(0.4);
          return calc(r, {
            question: `${what} has no coating. Its ${clear} has the index ${n} and swallows nothing. Light goes straight through ${k === 2 ? "both" : `all ${k}`} surfaces. Leave out the light that is sent to and fro between them. What percent ${lost ? "is missing at the end" : "gets through"}?`,
            value: lost ? 100 - v : v, unit: "%", hint: "Each surface passes on the same share of what reaches it.", why: `Each surface sends back ${num(100 * R)} percent and passes ${num(1 - R, 4)}. After ${k} of them ${num((1 - R) ** k)} is left.`,
            wrong: [[lost ? 100 - 100 * (1 - R) ** (k / 2) : 100 * (1 - R) ** (k / 2), "left-one-out", "Every pane or lens has two surfaces, a front and a back. You counted only one."], [lost ? 100 * k * R : 100 - 100 * k * R, "equal-amounts", "You took off the same amount each time. Each surface can only send back a share of what still reaches it.", `${k} × ${num(100 * R)} = ${num(100 * k * R)}`, ...(lost ? [] : [`100 − ${num(100 * k * R)} = ${num(100 - 100 * k * R)}`])], [lost ? 100 * R : 100 - 100 * R, "left-one-out", `That is one surface. The light meets ${k} of them.`], [lost ? 100 - 100 * (1 - Math.sqrt(R)) ** k : 100 * (1 - Math.sqrt(R)) ** k, "field-for-energy", "You used the share of the field for each surface. The light goes with its square."], [lost ? v : 100 - v, "stopped-early", lost ? "That is what gets through. The question asks for what is missing." : "That is what is missing. The question asks for what gets through."]],
            solution: [`One surface sends back ((${n} − 1) ÷ (${n} + 1))² = ${num(R)}, and passes ${num(1 - R, 4)}.`, `${k} surfaces in a row pass ${num(1 - R, 4)} multiplied ${k} times: ${num((1 - R) ** k)}.`, lost ? `So ${num(v)} percent get through and ${num(100 - v)} percent are missing.` : `That is ${num(v)} percent.`],
            sense: k > 7 ? "About a third or more would be lost. That is why lenses in good cameras are coated." : "About 4 or 5 percent at each surface. The way out costs as much as the way in.",
            proof: () => { let left = 1; for (let s = 0; s < k; s++) left -= left * byEnergy(s % 2 ? 1 / n : n); return lost ? 100 - 100 * left : 100 * left; },
          });
        },
      ],
      3: [
        (r) => {
          const n = r.pick([1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.9, 2, 2.1, 2.2, 2.42, 2.65]), R = round(100 * straight(1, n), 4), b = Math.sqrt(R / 100), thing = r.pick(["An unknown clear stone", "A gem found in an old ring", "A crystal from a laboratory", "A clear coating"]);
          return calc(r, {
            question: `${thing} sends back ${num(R, 4)} percent of the light that falls straight onto it from air. What is its index?`,
            value: n, unit: "", hint: "Go backward: from percent to a share, take the root, and then solve (n − 1)/(n + 1) = that number.", why: `The root of ${num(R / 100, 4)} is ${num(b, 4)}, and n = (1 + ${num(b, 4)}) ÷ (1 − ${num(b, 4)}) = ${num(n)}.`,
            wrong: [[(1 + R / 100) / (1 - R / 100), "field-for-energy", "The root is missing. Percent of the light is the square of what stands in the formula.", `(1 + ${num(R / 100, 4)}) ÷ (1 − ${num(R / 100, 4)}) = ${num((1 + R / 100) / (1 - R / 100))}`], [1 + b, "left-one-out", "You took the root for n − 1. But below the line there is n + 1 as well.", `1 + ${num(b, 4)} = ${num(1 + b)}`], [1 + 2 * b, "left-one-out", "You put 2 for the n + 1 below the line. That is nearly right only when n is close to 1.", `1 + 2 × ${num(b, 4)} = ${num(1 + 2 * b)}`], [1 / n, "wrong-way-round", "Turned over. An index below 1 would send back just as much, but no clear stone has one."]],
            solution: [`${num(R, 4)} percent is a share of ${num(R / 100, 4)}. The field that comes back is its root: ${num(b, 4)}.`, `So (n − 1)/(n + 1) = ${num(b, 4)}. Multiply out: n − 1 = ${num(b, 4)} n + ${num(b, 4)}.`, `Bring n to one side: n (1 − ${num(b, 4)}) = 1 + ${num(b, 4)}.`, `n = ${num(1 + b, 4)} ÷ ${num(1 - b, 4)} = ${num(n)}.`],
            sense: n === 2.42 ? "That is diamond. A jeweler's tester can work in just this way." : n > 2.5 ? "That is even higher than diamond. Moissanite, a rare clear crystal that is also grown for rings, lies up there." : "Between glass, 1.5, and diamond, 2.42, as one expects of a clear stone.",
            proof: () => solve((x) => byEnergy(x) - R / 100, 1.01, 10),
          });
        },
        (r) => {
          const [story, n1, n2] = r.pick([["A window is wet. The rain has left a layer of water, n = 1.33, on the glass, n = 1.52", 1.33, 1.52], ["A sapphire watch glass, n = 1.77, has a coat of plastic with n = 1.45", 1.45, 1.77], ["A lens of heavy glass, n = 1.8, has a thick coat with n = 1.38", 1.38, 1.8], ["A silicon cell, n = 3.5, lies under a sheet of glass with n = 1.5", 1.5, 3.5], ["A diamond, n = 2.42, lies under a layer of oil with n = 1.47", 1.47, 2.42], ["A germanium window for infrared light, n = 4, has a thick coat with n = 2.2", 2.2, 4]] as const), R1 = straight(1, n1), R2 = straight(n1, n2), bare = straight(1, n2), T = (1 - R1) * (1 - R2), v = 100 * (r.chance(0.5) ? T : 1 - T), through = v === 100 * T;
          return calc(r, {
            question: `${story}. Light falls straight on from air. The layer is thick, so the waves from its two sides do not keep in step, and their light just adds. Leave out what goes to and fro. What percent of the light ${through ? "gets into the lower material" : "does not get into the lower material"}?`,
            value: v, unit: "%", hint: "There are two jumps. Work out what each one passes on, then multiply.", why: `The first jump passes ${num(1 - R1, 4)}, the second ${num(1 - R2, 4)}. Together ${num(T, 4)}.`,
            wrong: [[100 * (through ? 1 - bare : bare), "left-one-out", "That is without the layer. Now the index goes up in two smaller steps.", `((${n2} − 1) ÷ (${n2} + 1))² = ${num(bare, 4)}`, ...(through ? [`1 − ${num(bare, 4)} = ${num(1 - bare, 4)}`] : [])], [100 * (through ? 1 - R1 : R1), "left-one-out", "You counted only the first surface. There is a second jump below the layer."], [100 * (through ? (1 - R1) * (1 - bare) : 1 - (1 - R1) * (1 - bare)), "one-side-only", "For the second surface you used the jump from air. The light comes there from the layer.", `((${n2} − 1) ÷ (${n2} + 1))² = ${num(bare, 4)}`, `${num(1 - R1, 4)} × ${num(1 - bare, 4)} = ${num((1 - R1) * (1 - bare), 4)}`, ...(through ? [] : [`1 − ${num((1 - R1) * (1 - bare), 4)} = ${num(1 - (1 - R1) * (1 - bare), 4)}`])], [100 * (through ? 1 - T : T), "stopped-early", "That is the other part of the light. Read the question once more."], [100 * (through ? 1 - (Math.sqrt(R1) + Math.sqrt(R2)) ** 2 : (Math.sqrt(R1) + Math.sqrt(R2)) ** 2), "waves-as-numbers", "You added the fields as if both waves came back in step. The layer is thick, so they do not."]],
            solution: [`First jump, from 1 to ${n1}: ((${n1} − 1) ÷ (${n1} + 1))² = ${num(R1)} comes back.`, `Second jump, from ${n1} to ${n2}: ((${n2} − ${n1}) ÷ (${n2} + ${n1}))² = ${num(R2)} of the rest comes back.`, `Both pass on ${num(1 - R1, 4)} × ${num(1 - R2, 4)} = ${num(T, 4)}.`, through ? `So ${num(v)} percent get in.` : `So ${num(v)} percent do not get in.`],
            sense: `Without the layer ${num(100 * bare)} percent would come back. Two small jumps send back less than one large one, and very many tiny ones send back almost nothing.`,
            proof: () => { let left = 1; for (const jump of [n1, n2 / n1]) left -= left * byEnergy(jump); return 100 * (through ? left : 1 - left); },
          });
        },
        (r) => {
          const [what, n] = r.pick([["window glass", 1.52], ["water", 1.33], ["diamond", 2.42], ["heavy glass", 1.8], ["clear plastic", 1.49], ["sapphire", 1.77], ["germanium", 4], ["silicon", 3.5]] as const), E = r.pick([600, 700, 800, 900, 1200, 2000]), a = 2 / (1 + n), v = a * E;
          return calc(r, {
            question: `A beam with an electric field of ${num(E)} volts per meter comes straight from air onto ${what}, n = ${n}. How strong is the field just inside?`,
            value: v, unit: "V/m", hint: "Just outside, the incoming field and the one going back add up, with their signs. Along the surface the field is the same on both sides.", why: `The field that comes back is −${num((n - 1) / (n + 1))} of the first, so 1 − ${num((n - 1) / (n + 1))} = ${num(a)} is left at the surface, on both sides.`,
            wrong: [[(1 + (n - 1) / (n + 1)) * E, "wrong-way-round", "The wave that goes back from a denser material is upside down. So it is taken away, not added.", `1 + ${num((n - 1) / (n + 1), 4)} = ${num(1 + (n - 1) / (n + 1), 4)}`, `${num(1 + (n - 1) / (n + 1), 4)} × ${num(E)} = ${num((1 + (n - 1) / (n + 1)) * E)} V/m`], [E / n, "left-one-out", `You divided by the index. That would be the speed or the wavelength. The field follows from the rule at the border.`, `${num(E)} ÷ ${n} = ${num(E / n)}`], [Math.sqrt(1 - straight(1, n)) * E, "field-for-energy", "You took the energy for the field. In the material the same field carries n times the energy, so less field is enough."], [E * (1 - straight(1, n)), "field-for-energy", "That is the share of the energy that goes on, not of the field."]],
            solution: [`The field going back is (1 − ${n}) ÷ (1 + ${n}) = −${num((n - 1) / (n + 1))} of the first.`, `Just outside, both together make 1 − ${num((n - 1) / (n + 1))} = ${num(a)}.`, "The field along the surface has no jump, so it is the same just inside.", `${num(a)} × ${num(E)} = ${num(v)} V/m.`],
            sense: `Check the energy: ${n} × ${num(a)}² = ${num(n * a * a)} goes on, and ${num(straight(1, n))} comes back. Together that is all of it.`,
            proof: () => E * Math.sqrt((1 - byEnergy(n)) / n),
          });
        },
      ],
    }),
  },
  {
    id: "surface-shows", name: "When a surface shows", concept: true,
    spot: "Something clear can be seen or not seen, shines or does not, looks white or black, and the question asks why.",
    teach: [
      "Take a clear marble and drop it into a glass of water. It gets hard to see. Roll it in syrup, and it is almost gone. Crush it to powder, and the same clear stuff is white as snow. The material was the same all the time. What changed is how many surfaces there are and how large the jump at each of them is.",
      "So there are three questions. Is there a jump of the index? Is it sharp, compared with a wave of light, or does the index slide up slowly? And how many such borders does the light meet? A slow slide sends back almost nothing, because the tiny waves from all its depths arrive out of step and cancel.",
      "Then there is a fourth one, about you. Eight percent from a window is not much. In front of a dark night it is all there is, and you see your face. In front of a sunny street it drowns. The window does the same thing both times.",
    ],
    plan: [
      "Ask which borders the light meets, and what is on both sides of each.",
      "Is the jump large, small or zero?",
      "Is it sharp, or does the index change slowly over many wavelengths?",
      "Then ask what else shines into the eye beside this light.",
    ],
    say: {
      ask: "Ice is clear. Why is snow white, though it is nothing but ice?",
      points: ["Every little crystal has surfaces", "Each surface sends back a few percent", "There are thousands of them in the way, so in the end nearly all light comes back", "Nothing is swallowed, and all colors come back alike, so it is white"],
      model: "A block of ice has only two surfaces, and each sends back about 2 percent, so nearly all the light goes through. Snow is a heap of tiny crystals with air in between. Light meets a new surface every fraction of a millimeter, and at each one a little turns back. After thousands of them nearly all the light has found its way out again. Ice swallows hardly any light and treats all colors alike. So what comes back is white.",
    },
    step: "How much comes back",
    make: fromCases({
      1: [
        (r) => {
          const [who, place, out] = r.pick([["A woman in a lit train", "the window", "the dark fields"], ["A man in a bright kitchen", "the window", "the dark garden"], ["A pilot with the cockpit lights on", "the windshield", "the night sky"], ["A guard in a lit booth", "the pane", "the dark yard"]] as const);
          return {
            question: `${who} looks through ${place} at ${out} and sees mostly a reflection. What should be done to see outside better?`,
            right: ["Turn off the light inside", "The glass always sends back about 8 percent of the light from inside. With less light inside there is less to send back, and the weak light from outside is no longer drowned."],
            wrong: [["Turn on more light inside, so that more gets out", "Then the reflection gets brighter too. The light that comes in from outside stays as weak as it was.", "what-you-notice"], ["Take thinner glass", "The light turns back at the two surfaces. The thickness between them does not matter.", "light-is-a-ball"]],
            solution: ["Two kinds of light reach the eye from the glass: the reflection of the room, and what comes in from outside.", "The glass always sends back the same share, about 8 percent.", "The outside is dark, so even 8 percent of the room is brighter. Make the room dark, and the outside wins."],
            sense: "Bus drivers do it every night: they keep the light near them switched off.",
            because: "Cup your hands around your eyes against the glass. You block the light from the room, and you see out, though the glass is the same.",
          };
        },
        (r) => {
          const [thing, n, liquid] = r.pick([["a clear quartz stone", "1.54", "a clear oil"], ["a small glass figure", "1.52", "cedar oil"], ["a clear jelly bead for plants, which is nearly all water,", "1.33", "water"], ["a glass rod", "1.47", "clear corn syrup"]] as const);
          return {
            question: `Somebody drops ${thing} into ${liquid}, and it seems to vanish. Both have the index ${n}. Why can it not be seen any more?`,
            right: ["Nothing turns back or bends where the index does not change", "A clear thing shows only by the light that its surface sends back or bends. With equal sides there is no jump, so the light runs straight on."],
            wrong: [["The liquid swallows the light that would come from it", "Both are clear and swallow nothing. The light goes straight through as if there were only the liquid.", "one-side-only"], ["The liquid makes it smoother, and smooth things are hard to see", "Polished glass in air is very smooth, and you see it well. What counts is the jump of the index.", "one-side-only"], ["It still sends back 4 percent, but under a liquid one does not notice", "The 4 percent belong to glass in air. Between equal indexes it is zero.", "rule-of-glass"]],
            solution: ["Ask what is on both sides of its surface: the same index.", "The part that comes back goes with the difference of the two, so it is zero.", "The bending goes with the difference too, so the light runs straight on. For the light there is no surface there."],
            sense: "Jewelers use this. A stone in a liquid of its own index disappears, and only its flaws can be seen.",
            because: "The electrons on both sides of the border answer the light in the same way, so their waves backward cancel there just as they do anywhere inside a clear material.",
          };
        },
        (r) => {
          const [glass, cover] = r.pick([["a frosted bathroom window", "a strip of clear tape is pressed onto it"], ["a frosted drinking glass", "a drop of water runs down it"], ["a scratched pane of clear plastic", "a little oil is rubbed into it"], ["a sheet of glass ground dull with sand", "it gets wet"]] as const);
          return {
            question: `You cannot see through ${glass}. Then ${cover}, and at that place you suddenly can. What has happened?`,
            right: ["The rough valleys have been filled up", "What fills them has nearly the same index as the material. At a rough surface each spot bends the light another way. Fill it up, and for the light the border is flat and nearly gone."],
            wrong: [["The rough layer has become thinner", "Nothing was taken away. When it is dry or the tape is off, the surface is dull again.", "light-is-a-ball"], ["The cover adds light of its own", "It has none. It only lets the light that comes from behind go straight on.", "one-side-only"], ["Shiny things let more light through", "Shine means that light turns back. What helps here is that the jump at the rough border gets small.", "one-side-only"]],
            solution: ["The material itself is clear. Only its surface is rough, full of little slopes.", "Each slope bends the light in its own direction, because there the index jumps between air and the material.", "Water, oil or glue has an index near that of glass and plastic. It fills the valleys, the jump there is nearly gone, and the new outer surface is flat."],
            sense: "The same trick works with a scratched watch or phone screen: a little oil hides the scratches for a while.",
            because: "The rough border is still there, but its jump has shrunk from about 0.5 to 0.2 or less, and both bending and reflection shrink with the jump.",
          };
        },
        (r) => {
          const [clear, white] = r.pick([["A block of ice", "Shaved ice"], ["A pane of glass", "Crushed glass"], ["A large salt crystal", "Table salt"], ["Clear sugar candy", "Powdered sugar"], ["The water in a glass", "Foam on the same water"]] as const);
          return {
            question: `${clear} is clear. ${white} is white. The stuff is the same. Where does the white come from?`,
            right: ["From very many small surfaces, each sending back a little of every color", "Every surface turns back a few percent. After hundreds of them nearly all the light has come back, and all colors alike."],
            wrong: [["Breaking it up changes the stuff and gives it a white color", "Let it become one piece again, and it is clear. The molecules never changed.", "one-color"], ["The small pieces swallow the other colors", "White means that all colors come back. If some were swallowed, it would look colored.", "one-color"], ["A surface sends back 4 percent, so it cannot be brighter than a window", "One surface does. But here the light meets a great many of them, one after the other.", "left-one-out"]],
            solution: ["Look at what light meets. One clear piece has only two surfaces, and nearly all of the light gets through.", "In the white heap there is a new surface at every little bit, with air in between.", "At each one a small share turns back, the same for all colors. In the end nearly all the light comes out again, in every direction. That is white."],
            sense: "Pour a liquid of the same index over it, and it turns clear again.",
            because: "The stuff swallows almost nothing, so all light that goes in must come out somewhere, and with so many surfaces turning it around, most of it comes out at the front.",
          };
        },
      ],
      2: [
        (r) => {
          const [thing, how] = r.pick([["The eye of a moth", "is covered with tiny cones, closer together than a wave of light is long"], ["A new kind of glass for showcases", "has a skin full of tiny pores that get rarer toward the inside"], ["The clear wing of a glasswing butterfly", "is covered with tiny pillars, much finer than a wave of light"], ["A plastic lens", "was pressed with a pattern of points far finer than a wave of light"]] as const);
          return {
            question: `${thing} ${how}. It sends back almost no light. Why?`,
            right: ["The index rises bit by bit, and the many small waves cancel", "With no single jump there is no strong wave back. The many weak ones start at different depths and arrive out of step."],
            wrong: [["It still goes from 1 to 1.5, so 4 percent must come back", "That holds for one sharp jump. Here the same rise is spread out over a depth, and that changes everything.", "rule-of-glass"], ["The light is caught between the points and swallowed", "Then less light would get through. In fact more gets through, for the 4 percent are not lost any more.", "light-is-a-ball"], ["Every layer sends back a little, so in fact more comes back", "Every layer does, but these waves come from different depths and cancel each other.", "waves-as-numbers"]],
            solution: ["The points are too fine for the light to see them one by one. It only meets a mix of air and material.", "At the tips it is nearly all air, at the bottom nearly all material. So the index slides from 1 up to that of the material.", "Think of many tiny jumps. Each sends back a tiny wave, but from a different depth, so with a different delay.", "Crests meet troughs, and almost nothing is left of all these waves."],
            sense: "For a moth it is a double gain: more light gets into its eye, and no gleam gives it away to a bird. People have copied the trick.",
            because: "Energy that does not come back has to go in. Measured with such surfaces, more than 99 percent of the light goes on into the material.",
          };
        },
        (r) => {
          const [what, wet] = r.pick([["A sheet of white paper", "a drop of oil falls on it"], ["A white cotton shirt", "it gets wet"], ["A paper bag", "a greasy cookie lies in it"]] as const);
          return {
            question: `${what} lets little light through. Then ${wet}. At that place it gets darker when you look at it, but brighter when you hold it against a lamp. Why?`,
            right: ["The liquid fills the gaps, so more light goes through", "Before, there was air between the fibers. Fibers and liquid have nearly the same index. The many jumps from air to fiber become small, and the light is no longer turned around."],
            wrong: [["The liquid swallows light, and that makes it darker", "Then it would be darker against the lamp too. But there it is brighter.", "one-side-only"], ["The liquid makes it thinner", "It has even become a little thicker. What changed is the jump at each fiber.", "light-is-a-ball"], ["The liquid shines, so more light should come back", "Its own surface sends back only 2 to 4 percent. Before, the thousands of dry fibers sent back most of the light.", "left-one-out"]],
            solution: ["Dry, the fibers are surrounded by air. At each border the index jumps by about 0.5, and with so many borders most of the light is turned back. So it looks white.", "Oil and water have an index of 1.3 to 1.5, near that of the fibers. The jump gets small.", "Now less light turns back, so the spot looks darker from the front. What does not turn back goes through, so it is brighter against the lamp."],
            sense: "Greasy paper was once used for windows, when glass was too expensive.",
            because: "No light is lost in either case, so what is missing on one side must turn up on the other, and it does.",
          };
        },
        (r) => {
          const [picture, trouble] = r.pick([["a painting behind glass", "the bright windows of the hall"], ["a watch in a showcase", "the lamps behind the photographer"], ["a fish in an aquarium", "the visitors behind the camera"]] as const);
          return {
            question: `A photographer wants a picture of ${picture}, but ${trouble} can be seen in the glass. Which simple thing helps most?`,
            right: ["Hold a black cloth behind the camera", "Then there is nothing bright for the glass to show. The glass sends back its 8 percent of whatever stands in front of it. Eight percent of black is nothing."],
            wrong: [["Put a brighter lamp beside the camera", "The glass will send back a part of this lamp as well. The reflection gets worse.", "what-you-notice"], ["Wait for the night, when glass reflects less", "Glass reflects as much at night as by day. At night only less light may come from outside.", "what-you-notice"], ["Clean the glass, since clean glass does not reflect", "Dirt adds a haze, but the 8 percent come from the clean glass itself.", "one-side-only"]],
            solution: ["The glass always sends back about 4 percent at each surface.", "That cannot be stopped easily. But one can choose what it sends back.", "With something black in the place that it mirrors, nothing bright is left to disturb. Only the light from behind the glass reaches the camera."],
            sense: "Museums do it the other way around: they keep the hall dim and light the paintings.",
            because: "The brightness of the reflection is a fixed share of what stands in front, and a fixed share of zero is zero.",
          };
        },
        () => ({
          question: "Steam from a kettle is clear close to the spout. A little farther away it turns into a white cloud. Both are water. What makes it white?",
          right: ["The surfaces of the tiny drops in the cloud", "At each surface the index jumps, and a little light is turned aside. In the clear part single molecules fly about, spread evenly, and there is no surface at all."],
          wrong: [["The steam gets thicker, and thick steam is white", "It even gets thinner as it spreads. What is new are the drops with their surfaces.", "light-is-a-ball"], ["Water has a white color when it is hot", "Hot water in a pot is as clear as cold water.", "one-color"], ["The drops swallow the light", "Then the cloud would be dark. It is bright, because light is turned back.", "light-is-a-ball"]],
          solution: ["Close to the spout the water is a gas. Its molecules are spread evenly, so there is no border anywhere, and the light runs through.", "Farther away it cools and gathers in tiny drops. At each drop the index jumps from 1 to 1.33 and back.", "Light meets a great many drops, and a little is turned aside at every one. In the end much of it comes back, all colors alike: white."],
          sense: "Clouds in the sky are the same thing, and that is why they are white on top and gray below, where less light arrives.",
          because: "Blow hot dry air from a hair dryer into the white cloud: the drops become a gas again, and the white is gone, though all the water is still there.",
        }),
      ],
      3: [
        (r) => {
          const [horn, use] = r.pick([["The bell of a trumpet opens wider and wider", "the sound out of the narrow tube into the room"], ["An old hearing trumpet narrows slowly", "the sound from the wide air into the narrow ear"], ["The horn of a loudspeaker opens slowly", "the sound from the small disk into the hall"]] as const);
          return {
            question: `${horn} instead of ending suddenly. This brings ${use}. What has it in common with the eye of a moth?`,
            right: ["A slow change instead of a jump sends back almost nothing", "Sound is a wave too. At a sudden end most of it would turn back. Along a slow change the small waves from all places cancel."],
            wrong: [["Nothing, since sound is not light", "The rule is about waves of any kind. A jump turns a part of them back, whatever they are made of.", "rule-of-glass"], ["Both are wide in front, so they catch more", "Catching more would not help if it turned back at the narrow end. The point is that it does not turn back.", "light-is-a-ball"], ["Each piece of the horn sends back a little, so it all adds up to an echo", "Each piece does, but these waves come from different places and cancel.", "waves-as-numbers"]],
            solution: ["In a narrow tube the air moves in another way than in the open. For sound that is like another material.", "At a sudden end, sound meets a jump, and a large part of it goes back into the tube.", "With a slowly opening horn the change is spread out over more than a wavelength. The small waves back come from different places, arrive out of step and cancel.", "So the sound gets out, or in, instead of turning back. The cones on a moth's eye do this for light."],
            sense: "Hold a cone of rolled paper to your mouth and speak through it. You sound louder, though you have not spoken louder.",
            because: "The slow notes, whose waves are longer than the horn, are not helped by it. For them the change is still a jump, and that is why small horns sound thin.",
          };
        },
        (r) => {
          const [room, who] = r.pick([["a room for questioning at a police station", "the witness"], ["a shop office above the sales room", "the manager"], ["a laboratory where children are watched while they play", "the observer"]] as const);
          return {
            question: `In ${room} there is a half silvered pane. It sends back as much light from the one side as from the other. Yet ${who} can look through it without being seen. How is this done?`,
            right: ["The room that is watched is bright, and the other one is dark", "The pane treats both sides alike. From the bright side its own reflection drowns the little light that comes from the dark side."],
            wrong: [["Light can pass the pane in one direction only", "No such pane exists. If one could see through it only one way, light would go only one way, and that cannot be done with a plain sheet of glass and metal.", "what-you-notice"], ["The silver is on one side only, so only that side reflects", "The thin layer sends back light from both sides equally. The story even says so.", "one-side-only"]],
            solution: ["Say the pane sends back a half and lets a half through, from either side.", "In the bright room there is a lot of light. A half of it comes back into the eyes there. Beside it, a half of the little light from the dark room is not noticed.", "In the dark room it is the other way around: much light comes through, and there is little to be sent back.", "So it works like a window at night. Only the lamps decide who sees whom."],
            sense: "Switch on the lamp in the dark room, and at once both can see each other.",
            because: "Give the two rooms the brightness 100 and 1. On the bright side the eye gets 50 from its own room and a half from the other. On the dark side it gets 50 from the other and a half from its own.",
          };
        },
        (r) => {
          const [pair, glue] = r.pick([["Two lenses in a good telescope", "a clear glue with an index of 1.55"], ["The two halves of a glass prism", "a clear oil with an index of 1.5"], ["The front glass and the display of a phone", "a clear gel with an index of 1.48"]] as const);
          return {
            question: `${pair} could be mounted with a little air between them. Instead the gap is filled with ${glue}. What is gained?`,
            right: ["The two jumps of the index get tiny, so less light is lost", "In the gap with air each of the two inner surfaces would send back about 4 percent. With the filling the jump is nearly gone."],
            wrong: [["The filling passes light better than air does", "Air passes light perfectly. The loss is not in the gap but at its two surfaces.", "one-side-only"], ["Nothing for the light, since there are still two surfaces", "There are, but what counts is how large the jump is at each of them.", "left-one-out"], ["One more layer sends back more light, but it holds better", "One more layer with an index like glass sends back less, not more.", "waves-as-numbers"]],
            solution: ["Count the borders. With air: glass to air and air to glass, each with a jump of about 0.5. Each sends back about 4 percent.", "With the filling there are two borders as well, but each has a jump of only a few hundredths.", "The light that comes back goes with the square of the jump. A tenth of the jump means a hundredth of the light.", "So about 8 percent more light gets through, and there is no gray haze on the picture."],
            sense: "Look at two sheets of glass lying on each other, and then with water between them. The second pair looks like one sheet.",
            because: "In the limit, a filling with exactly the index of the glass makes one single block of glass, and inside a block nothing turns back.",
          };
        },
        () => ({
          question: "The walls of a room for sound tests are covered with long wedges of soft foam, pointing inward. Flat foam of the same thickness swallows much less. Why do the wedges help?",
          right: ["The foam begins little by little, so the sound goes in", "Flat foam is a sudden jump for the wave, and a part of it turns back. With wedges the mix of air and foam changes slowly."],
          wrong: [["The wedges have more foam in them", "The question says it is no thicker, and wedges have even less foam. What changes is the way the wave gets in.", "light-is-a-ball"], ["The sound is thrown back and forth between the wedges until it gets lost by chance", "For long waves a wedge is too small for that. They meet only a mix of air and foam that gets denser and denser.", "light-is-a-ball"], ["Every bit of the wedge sends back some sound, so the echo should even get stronger", "Every bit does, but from different depths. These waves arrive out of step and cancel.", "waves-as-numbers"]],
          solution: ["Foam can only swallow sound that gets into it. At a flat, sudden border a part of the wave turns back before.", "At the tips of the wedges the wave meets nearly only air, deeper in more and more foam. The change is spread out.", "The small waves that turn back come from different depths and cancel. So nearly all the sound goes in, and there it is swallowed.", "It is the eye of the moth once more, only a million times larger."],
          sense: "The same wedges, filled with carbon, stand in rooms where radio antennas are tested.",
          because: "Low notes with waves much longer than the wedges do come back, because for them the change is sudden again. This is just what is measured in such rooms.",
        }),
      ],
    }),
  },
  {
    id: "slanted", name: "Two kinds of shaking on a slant",
    spot: "Light meets a surface at an angle, and the question names how it shakes, or asks about glare, sunglasses or Brewster's angle.",
    teach: [
      "Think of the electrons in the glass as tiny antennas. The beam inside shakes them, always across its own direction, and they send light back out. An antenna has one weak spot: along the line in which it shakes it sends nothing. That one fact explains the two kinds.",
      "If the field shakes level with the surface, the electrons shake level too, straight out of the sheet on which you draw the beams. No beam in this sheet ever runs along that line. So this kind always comes back, and more and more of it the flatter the light comes in.",
      "The other kind shakes the electrons within the sheet. Make the angle larger, and at some point the beam that should go back would run exactly along their shaking. There they send nothing. That is Brewster's angle, tan i = n: 53° for water, 56° for glass.",
      "For numbers there are two formulas that look alike. Level: ((cos i − n cos r)/(cos i + n cos r))². The other: ((n cos i − cos r)/(n cos i + cos r))². Straight on they agree, since then nobody can say which kind it is. A test tells them apart: only the second can be zero.",
    ],
    see: {
      demo: { plot: "fresnel" },
      guess: "Take water, n = 1.35. At 0° both curves lie at about 2 percent. Guess what each one shows at 53°, and what both do at the far right, where the light only skims the water.",
      saw: "Around 53° one curve touches zero while the other has already climbed to about 8 percent. That is why glare on a lake is almost all level shaking. At the far right both shoot up to 100 percent: every surface is a mirror for light that skims it.",
    },
    plan: [
      "Decide which kind it is: E level with the surface, or in the sheet of the two beams.",
      "Find the angle inside: sin r = sin i ÷ n, and then cos r = √(1 − sin² r).",
      "Level: n stands with cos r. The other kind: n stands with cos i.",
      "Top over bottom, then square. That is the share of the light.",
      "Check with Brewster's angle: below and near it the other kind must be small.",
    ],
    say: {
      ask: "How do sunglasses with a polarizing filter take the glare off a wet road, while you still see everything else?",
      points: ["Light from a flat wet road comes at a slant, near Brewster's angle", "There nearly only the level kind of shaking comes back", "The filter blocks level shaking", "Other light shakes in all directions, so half of it passes"],
      model: "Glare from a wet road is light that turned back at the water at a slant. Near one angle, about 53 degrees, only the light that shakes level with the road comes back. The other kind goes into the water completely. So the glare is almost all level shaking. The filter in the glasses lets only upright shaking through and stops the glare. The light from trees and cars shakes in all directions, so about half of it still gets to me.",
    },
    step: "The other kind of shaking",
    before: { lesson: "polarization", what: "what the direction of shaking is, and why one kind can vanish" },
    make: oneOf({
      1: [
        (r) => {
          const [what, n0] = r.pick(CLEAR), n = r.chance(0.5) ? n0 : round(1.3 + 0.02 * r.int(0, 60), 3), name = n === n0 ? what : clearThing(r, n), v = Math.atan(n) / DEG, inside = r.chance(0.25), w = inside ? 90 - v : v;
          return calc(r, {
            question: `Sunlight falls on ${name}, n = ${n}, at the angle at which the reflected light is all of one kind of shaking. ${inside ? `At what angle from the upright line does the light run inside the ${name.split(" ").at(-1)}?` : "How large is this angle, counted from the upright line?"}`,
            value: w, unit: "°", hint: inside ? "At this angle the reflected beam and the beam inside stand at a right angle to each other." : "The tangent of Brewster's angle is the index.", why: `tan i = ${n} gives i = ${num(v)}°${inside ? `, and i + r = 90°, so r = ${num(w)}°` : ""}.`,
            wrong: [[90 - w, inside ? "stopped-early" : "angle-from-surface", inside ? "That is the angle outside. The beam bends when it goes in." : "That is the angle from the surface, or the angle of the beam inside.", `90 − ${num(w)} = ${num(90 - w)}°`], [arcsin(1 / n), "wrong-way-round", "You used the sine and turned n over. That is the angle beyond which light from inside cannot get out.", `sin⁻¹(1 ÷ ${n}) = ${num(arcsin(1 / n))}°`], [w * DEG, "size-lost", "Your calculator gave radians. Set it to degrees.", `${num(w)}° = ${num(w * DEG)} radians`]],
            solution: ["For the kind that does not shake level, nothing comes back when cos r = n cos i. That happens when the reflected beam and the beam inside stand at 90° to each other.", `Then sin r = cos i, and Snell's law sin i = n sin r becomes tan i = n.`, `tan⁻¹(${n}) = ${num(v)}°.`, ...(inside ? [`Inside: r = 90 − ${num(v)} = ${num(w)}°.`] : [])],
            sense: "For water it is 53° outside, for glass about 56°, for diamond 68°. A larger index moves it farther from the upright line.",
            proof: () => { const i = solve((x) => other(n, x), 1, 89); return inside ? quickest(1, n, i) : i; },
          });
        },
        (r) => {
          const n = r.pick([1.33, 1.5, 1.6, 1.8, 2, 2.42]), i = r.pick([30, 40, 45, 50, 60, 70, 75, 80]), t = bend(1, n, i), flat = r.chance(0.6), b = flat ? level(n, i) : other(n, i), v = 100 * b * b, wrongKind = 100 * (flat ? other(n, i) : level(n, i)) ** 2;
          if (v < 0.5) return null;
          const top = flat ? `${num(cos(i))} − ${n} × ${num(cos(t))}` : `${n} × ${num(cos(i))} − ${num(cos(t))}`, bottom = top.replace("−", "+"), up = flat ? cos(i) - n * cos(t) : n * cos(i) - cos(t), down = flat ? cos(i) + n * cos(t) : n * cos(i) + cos(t);
          return calc(r, {
            question: `Light meets a clear material with n = ${n} at ${i}° from the upright line. Its electric field ${flat ? "shakes level with the surface" : "does not shake level, but in the sheet of the two beams, so its magnetic field is level"}. cos ${i}° is ${num(cos(i))}, and inside cos r is ${num(cos(t))}. What percent comes back?`,
            value: v, unit: "%", hint: flat ? "For level shaking n stands with cos r." : "For this kind n stands with cos i.", why: `(${top}) ÷ (${bottom}) = ${num(b)}, and squared that is ${num(b * b)}.`,
            wrong: [[wrongKind, "other-shaking", flat ? "That is the other kind. Here n stands with cos r." : "That is the level kind. Here n stands with cos i."], [100 * Math.abs(b), "field-for-energy", "That is the share of the field. Square it for the light.", `${num(up, 4)} ÷ ${num(down, 4)} = ${num(b)}`], [100 - v, "stopped-early", "That goes on into the material. The question asks for what comes back."], [100 * straight(1, n), "left-one-out", "That is the value for light that comes straight on. The angle was left out."]],
            solution: [flat ? "The field lies along the surface with its whole size, so the n of the magnetic field comes together with cos r." : "Here the magnetic field lies along the surface with its whole size, so n comes together with cos i.", `Top: ${top} = ${num(up, 4)}. Bottom: ${bottom} = ${num(down, 4)}.`, `${num(up, 4)} ÷ ${num(down, 4)} = ${num(b)}.`, `Squared: ${num(b * b)}, or ${num(v)} percent.`],
            sense: `Straight on it would be ${num(100 * straight(1, n))} percent for both kinds. ${flat ? "Level shaking comes back more strongly at every slant." : v < 100 * straight(1, n) ? "This kind first gets weaker on a slant." : "Beyond Brewster's angle this kind climbs steeply too."}`,
            proof: () => 100 * byEnergy(flat ? (n * cos(t)) / cos(i) : (n * cos(i)) / cos(t)),
          });
        },
      ],
      2: [
        (r) => {
          const [what, n] = r.pick(CLEAR), i = 5 * r.int(5, 17), t = bend(1, n, i), flat = r.chance(0.55), b = flat ? level(n, i) : other(n, i), v = 100 * b * b, wrongKind = 100 * (flat ? other(n, i) : level(n, i)) ** 2;
          if (v < 0.4) return null;
          const up = flat ? cos(i) - n * cos(t) : n * cos(i) - cos(t), down = flat ? cos(i) + n * cos(t) : n * cos(i) + cos(t), half = flat ? (cos(i) - cos(t) / n) / (cos(i) + cos(t) / n) : 0;
          return calc(r, {
            question: `A beam from air meets ${what}, n = ${n}, at ${i}° from the upright line. It shakes ${flat ? "level with the surface" : "the other way, with its magnetic field level"}. What percent comes back? You have to find the angle inside first.`,
            value: v, unit: "%", hint: `sin r = sin ${i}° ÷ ${n}, and cos r = √(1 − sin² r). ${flat ? "For level shaking n stands with cos r." : "For this kind n stands with cos i."}`, why: `sin r = ${num(sin(t))}, cos r = ${num(cos(t))}, and (${num(up, 4)} ÷ ${num(down, 4)})² = ${num(b * b)}.`,
            wrong: [[wrongKind, "other-shaking", "That is the formula of the other kind of shaking. Look where n stands."], [100 * Math.abs(b), "field-for-energy", "That is the share of the field. The light goes with its square.", `${num(up, 4)} ÷ ${num(down, 4)} = ${num(b)}`], [100 * straight(1, n), "left-one-out", "You used the same angle inside as outside. Then the cosines cancel, and the value for light straight on comes out."], ...(flat ? [[100 * half * half, "wrong-way-round", "You divided cos r by n instead of multiplying."] as [number, string, string]] : []), [100 - v, "stopped-early", "That goes on into the material."]],
            solution: [`Inside: sin r = ${num(sin(i))} ÷ ${n} = ${num(sin(t))}, so cos r = √(1 − ${num(sin(t) ** 2)}) = ${num(cos(t))}. And cos i = ${num(cos(i))}.`, flat ? `Level shaking: n goes with cos r, ${n} × ${num(cos(t))} = ${num(n * cos(t))}.` : `The other kind: n goes with cos i, ${n} × ${num(cos(i))} = ${num(n * cos(i))}.`, `Top over bottom: ${num(up, 4)} ÷ ${num(down, 4)} = ${num(b)}.`, `Squared: ${num(b * b)}, or ${num(v)} percent.`],
            sense: `Brewster's angle is ${num(Math.atan(n) / DEG)}° here. ${flat ? `The other kind would give ${num(wrongKind)} percent at this angle.` : Math.abs(i - Math.atan(n) / DEG) < 12 ? "We are close to it, so a small number is right." : `The level kind would give ${num(wrongKind)} percent at this angle.`}`,
            proof: () => 100 * byEnergy(flat ? (n * cos(quickest(1, n, i))) / cos(i) : (n * cos(i)) / cos(quickest(1, n, i))),
          });
        },
      ],
      3: [
        (r) => {
          const [what, n] = r.pick([["a calm lake", 1.33], ["a wet road", 1.33], ["a glass table", 1.52], ["a polished stone floor", 1.5], ["the windshield of a car", 1.52], ["an icy pond", 1.31]] as const), i = 5 * r.int(8, 17), R1 = level(n, i) ** 2, R2 = other(n, i) ** 2, filter = r.chance(0.5), v = filter ? 50 * R2 : 50 * (R1 + R2);
          if (v < 0.05) return null;
          return calc(r, {
            question: `Sunlight, half of it shaking level and half the other way, falls on ${what}, n = ${n}, at ${i}° from the upright line. ${filter ? "Your sunglasses stop all level shaking and pass all of the other kind. What percent of the light that fell on it reaches you through your glasses?" : "What percent of the light comes back?"}`,
            value: v, unit: "%", hint: filter ? "Work out how much of the other kind comes back. Only a half of the sunlight is of that kind." : "Work out both kinds, each with its own formula, and take each for one half of the light.", why: filter ? `Of the other kind ${num(100 * R2)} percent comes back, and that kind is one half of the light.` : `${num(100 * R1)} percent of one half and ${num(100 * R2)} percent of the other half: ${num(v)} percent in all.`,
            wrong: [[filter ? 100 * R2 : 100 * R1, filter ? "left-one-out" : "other-shaking", filter ? "That is the share of this kind alone. Only a half of the sunlight belongs to it." : "That is the level kind alone. The other half of the light comes back more weakly."], [filter ? 50 * R1 : 100 * R2, "other-shaking", filter ? "That is the level kind, which your glasses stop." : "That is only the other kind of shaking."], [100 * straight(1, n), "left-one-out", "That is for light straight on. The angle was left out."], [filter ? 50 * (R1 + R2) : 100 * (R1 + R2), "left-one-out", filter ? "That is without the glasses." : "Each kind is only one half of the light, so halve the sum."]],
            solution: [`Inside: sin r = ${num(sin(i))} ÷ ${n} = ${num(sin(i) / n)}, and cos r = ${num(cos(bend(1, n, i)), 4)}.`, `Level: ((${num(cos(i), 4)} − ${num(n * cos(bend(1, n, i)), 4)}) ÷ (${num(cos(i), 4)} + ${num(n * cos(bend(1, n, i)), 4)}))² = ${num(R1)}.`, `The other kind: ((${num(n * cos(i), 4)} − ${num(cos(bend(1, n, i)), 4)}) ÷ (${num(n * cos(i), 4)} + ${num(cos(bend(1, n, i)), 4)}))² = ${num(R2)}.`, filter ? `The glasses stop the first kind. Of the second only one half of the light can come: ${num(R2)} ÷ 2 = ${num(R2 / 2)}, or ${num(v)} percent.` : `Half and half: (${num(R1)} + ${num(R2)}) ÷ 2 = ${num((R1 + R2) / 2)}, or ${num(v)} percent.`],
            sense: filter ? `Without the glasses it would be ${num(50 * (R1 + R2))} percent, ${num((R1 + R2) / R2, 2)} times as much.` : `The level kind makes up ${R2 < 0.01 * R1 ? "practically all" : `${num((100 * R1) / (R1 + R2), 2)} percent`} of what comes back. That is the glare that polarizing glasses stop.`,
            proof: () => { const t = quickest(1, n, i), a = byEnergy((n * cos(t)) / cos(i)), b = byEnergy((n * cos(i)) / cos(t)); return filter ? 50 * b : 50 * (a + b); },
          });
        },
        (r) => {
          const n = r.pick([1.46, 1.5, 1.52, 1.6, 1.7, 1.8]), k = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), i = Math.atan(n) / DEG, R = level(n, i) ** 2, v = 100 * (1 - R) ** (2 * k);
          return calc(r, {
            question: `${k === 1 ? "A glass plate, n = " + n + ", stands" : `${k} glass plates, n = ${n}, stand one behind the other`} in a beam at Brewster's angle. The kind of light that does not shake level goes through without any loss. What percent of the level kind gets through ${k === 1 ? "both surfaces of the plate" : `all ${2 * k} surfaces`}? Leave out what goes to and fro.`,
            value: v, unit: "%", hint: `At Brewster's angle cos r = n cos i. Put that into the formula for level shaking: it becomes ((1 − n²)/(1 + n²))². Then count surfaces.`, why: `Each surface sends back ((${num(n * n)} − 1) ÷ (${num(n * n)} + 1))² = ${num(R)}, so ${num(1 - R, 4)} multiplied ${2 * k} times is left.`,
            wrong: [[100 * (1 - R) ** k, "left-one-out", "Each plate has two surfaces. You counted one for each."], [Math.max(0, 100 - 200 * k * R), "equal-amounts", "You took off the same amount at each surface. Each one only gets what the ones before have left.", `100 − ${2 * k} × ${num(100 * R, 4)} ${200 * k * R > 100 ? "is below zero, so nothing would be left" : `= ${num(100 - 200 * k * R)}`}`], [100 * (1 - straight(1, n)) ** (2 * k), "left-one-out", "You used the 4 percent for light straight on. On this slant the level kind comes back much more strongly."], [100 - v, "stopped-early", "That is what is sent back. The question asks for what gets through."]],
            solution: ["At Brewster's angle cos r = n cos i. In the formula for level shaking, cos i then cancels, and ((1 − n²)/(1 + n²))² is left.", `n² = ${num(n * n)}, so each surface sends back (${num(n * n - 1)} ÷ ${num(n * n + 1)})² = ${num(R)}. The way out has the same share.`, `Each surface passes ${num(1 - R, 4)}, and there are ${2 * k}: ${num((1 - R) ** (2 * k))}.`, `So ${num(v)} percent of the level kind gets through, and all of the other kind.`],
            sense: v < 12 ? "Hardly any of the level kind is left. A pile of plates is a good polarizer, and for infrared light it is really used." : v < 45 ? "The level kind is weakened a good deal, and the other kind not at all. More plates would sort them still better." : "So few plates sort the light only a little. With ten of them hardly any of the level kind would get through.",
            proof: () => { const b = solve((x) => other(n, x), 1, 89), t = quickest(1, n, b); let left = 1; for (let p = 0; p < k; p++) { left *= 1 - byEnergy((n * cos(t)) / cos(b)); left *= 1 - byEnergy(cos(b) / (n * cos(t))); } return 100 * left; },
          });
        },
      ],
    }),
  },
  {
    id: "metal-mirror", name: "Mirrors of metal: an index with two parts",
    spot: "The question gives n₁ and n₂ of a metal or a dye and asks how much light comes back, how much is lost, or what several mirrors leave.",
    teach: [
      "Try to push a swinging door that is locked. It gives way a finger's width and springs back, and all your effort comes back to you. You did no work on it, because it never let your push go anywhere. A metal treats light like that. The field gets in a few nanometers and is stopped, so the energy cannot travel on. What cannot go on goes back.",
      "The part n₂ says how strongly the wave is stopped, the part n₁ how much of the energy really gets in and turns to heat. So a good mirror needs a large n₂ and a small n₁. Silver has 4 and 0.1.",
      "In the formula you draw arrows. The index has one part along the line and one across it. 1 − n becomes an arrow with the parts n₁ − 1 and n₂, and 1 + n one with n₁ + 1 and n₂. The square of the length of an arrow is the sum of its two squares. So R = ((n₁ − 1)² + n₂²)/((n₁ + 1)² + n₂²).",
      "The two lengths differ only by the small part along the line. If n₂ is large, they are almost equal, and R is almost 1. If n₂ is zero, the old rule for glass comes back.",
    ],
    see: {
      demo: { plot: "fademirror" },
      guess: "The first part is 1.2, almost the same as air. With no fading less than 1 percent comes back. Now let the wave fade faster and faster inside. Will the surface get darker, because it swallows more, or brighter?",
      saw: "Brighter: 18 percent at a fading part of 1, half at 2.2, and 92 at 7.3. Set the first part to 3, and at 7.3 only 83 percent comes back. The share that is swallowed goes with the first part.",
    },
    plan: [
      "Write down the two parts, n₁ and n₂, and square n₂ once.",
      "Top: (n₁ − 1)² + n₂². Bottom: (n₁ + 1)² + n₂².",
      "Divide. That is already the share of the light. No further square.",
      "For several mirrors multiply the shares. What is lost is 1 minus the share.",
    ],
    say: {
      ask: "How can silver be the best mirror, if silver is also what light gets into least? Shouldn't a thing that stops light be black?",
      points: ["Stopping is not the same as swallowing", "The electrons stop the wave by sending out one of their own", "That wave goes back as the reflection", "Only a little energy turns into heat, because the electrons are seldom disturbed"],
      model: "Stopped light has two ways to go: into heat or back. In silver the free electrons shake with the light and send out waves. Forward these cancel the light, so nothing gets deep. Backward they are the reflection. The electrons are hardly disturbed while they swing, so very little energy turns into heat. About 97 percent goes back. A black thing is different: it lets the light in and then swallows it slowly.",
    },
    step: "Mirrors of metal",
    before: { lesson: "dense-materials", what: "what the two parts of an index mean, and why a wave fades in a metal" },
    make: oneOf({
      1: [
        (r) => {
          const alloy = r.chance(0.5), [what, a, b] = alloy ? [r.pick(["a new alloy", "a thin film", "a coating"]), r.int(3, 35) / 10, r.int(20, 65) / 10] as const : r.pick(SHINY), v = 100 * shine(a, b), lost = r.chance(0.35);
          return calc(r, {
            question: `For yellow light ${what} has ${alloy ? "" : "about "}n₁ = ${a} and n₂ = ${b}. Light falls straight on from air. What percent of it ${lost ? "is swallowed" : "comes back"}?`,
            value: lost ? 100 - v : v, unit: "%", hint: "Top: (n₁ − 1)² + n₂². Bottom: (n₁ + 1)² + n₂².", why: `${num((a - 1) ** 2 + b * b)} ÷ ${num((a + 1) ** 2 + b * b)} = ${num(v / 100)}${lost ? `, so ${num(100 - v)} percent is missing` : ""}.`,
            wrong: [[lost ? 100 - 100 * straight(1, a) : 100 * straight(1, a), "left-one-out", "You left out n₂. That would be a clear material, and a metal is not clear.", `((${a} − 1) ÷ (${a} + 1))² = ${num(straight(1, a))}`, ...(lost ? [`100 − ${num(100 * straight(1, a))} = ${num(100 - 100 * straight(1, a))}`] : [])], [lost ? 100 - v * (v / 100) : v * (v / 100), "field-for-energy", "You squared once more. This formula is already built from squares."], [lost ? 100 - 100 * Math.sqrt(v / 100) : 100 * Math.sqrt(v / 100), "field-for-energy", "You took the root. The formula already gives the share of the light."], [lost ? v : 100 - v, "stopped-early", lost ? "That is what comes back. The question asks for the rest." : "That is what is swallowed. The question asks for what comes back."], [lost ? 100 - 100 * shine(b, a) : 100 * shine(b, a), "wrong-way-round", "The two parts changed places. The 1 of the air goes together with n₁."]],
            solution: [`n₂² = ${num(b * b)}.`, `Top: (${a} − 1)² + ${num(b * b)} = ${num((a - 1) ** 2 + b * b)}. Bottom: (${a} + 1)² + ${num(b * b)} = ${num((a + 1) ** 2 + b * b)}.`, `${num((a - 1) ** 2 + b * b)} ÷ ${num((a + 1) ** 2 + b * b)} = ${num(v / 100)}, so ${num(v)} percent comes back.`, ...(lost ? [`The rest, ${num(100 - v)} percent, is swallowed close to the surface.`] : [])],
            sense: v > 85 ? "A good mirror. Silver, aluminum and gold are used for this reason." : v > 70 ? "Bright, but not good enough for a fine mirror." : "Gray rather than bright: a large part is swallowed.",
            proof: () => { const [re, im] = [2 * (1 + a), 2 * b].map((x) => x / ((1 + a) ** 2 + b * b)), into = a * (re * re + im * im); return lost ? 100 * into : 100 - 100 * into; },
          });
        },
      ],
      2: [
        (r) => {
          const [what, a, b] = r.pick(SHINY.filter(([m, x, y]) => shine(x, y) > 0.7 && m !== "sodium" && m !== "mercury")), R = shine(a, b), k = r.pick([2, 3, 4, 5, 6, 8]), v = 100 * R ** k, story = r.pick([`A beam is sent around corners by ${k} mirrors of ${what}`, `An instrument has ${k} mirrors of ${what} one after the other`, ...(/silver|aluminum/.test(what) ? [`In a hall of mirrors you see an image that has come back from ${k} mirrors of ${what}`] : [])]);
          return calc(r, {
            question: `${story}. For this light ${what} has n₁ = ${a} and n₂ = ${b}, and it falls nearly straight on each time. What percent is left after the last one?`,
            value: v, unit: "%", hint: "First one mirror. Then multiply its share once for each.", why: `One mirror sends back ${num(R)}. After ${k} of them ${num(R)} has been multiplied ${k} times: ${num(R ** k)}.`,
            wrong: [[100 - 100 * k * (1 - R), "equal-amounts", "You took off the same amount for each mirror. The later ones have less light to lose.", `100 − ${k} × ${num(100 * (1 - R), 4)} = ${num(100 - 100 * k * (1 - R))}`], [100 * R, "left-one-out", `That is after one mirror. There are ${k}.`], [100 * R ** (2 * k), "field-for-energy", "You squared each share. The formula already gives the share of the light."], [100 - v, "stopped-early", "That is what has been lost on the way."]],
            solution: [`One mirror: (${num((a - 1) ** 2)} + ${num(b * b)}) ÷ (${num((a + 1) ** 2)} + ${num(b * b)}) = ${num(R)}.`, "Each mirror sends on the same share of what reaches it.", `${num(R)} multiplied ${k} times is ${num(R ** k)}.`, `So ${num(v)} percent is left.`],
            sense: v < 50 ? "More than a half is gone. So good instruments have as few mirrors as possible, or special ones." : R > 0.9 ? "A clear loss, though each mirror alone looks nearly perfect." : "A large loss for so few mirrors. For this one takes silver or special coats.",
            proof: () => { let left = 100; for (let i = 0; i < k; i++) left -= (left * 4 * a) / ((a + 1) ** 2 + b * b); return left; },
          });
        },
        (r) => {
          const [what, one, two] = r.pick([["Gold", ["red", 0.16, 3.4], ["blue", 1.5, 1.9]], ["Gold", ["red", 0.16, 3.4], ["green", 0.95, 1.9]], ["Copper", ["red", 0.21, 3.6], ["blue", 1.2, 2.4]], ["Copper", ["red", 0.21, 3.6], ["green", 1, 2.6]], ["Silver", ["red", 0.14, 4.1], ["blue", 0.15, 2.5]], ["Brass", ["red", 0.45, 3.4], ["blue", 1.45, 1.9]]] as const), [ca, a1, b1] = one, [cb, a2, b2] = two, k = r.pick([1, 1, 2, 3]), Ra = shine(a1, b1), Rb = shine(a2, b2), v = (Ra / Rb) ** k;
          if (v < 1.03) return null;
          return calc(r, {
            question: `${what} has n₁ = ${a1} and n₂ = ${b1} for ${ca} light, and n₁ = ${a2} and n₂ = ${b2} for ${cb} light. Light with equal parts of both falls straight on${k > 1 ? ` and goes over ${k} such mirrors in a row` : ""}. How many times as much ${ca} as ${cb} light is in what ${k > 1 ? "leaves the last one" : "comes back"}?`,
            value: v, unit: "times", hint: `Work out the share that comes back for each color, then divide${k > 1 ? ". Every mirror does the same again" : ""}.`, why: `${capital(ca)}: ${num(Ra)}. ${capital(cb)}: ${num(Rb)}. ${num(Ra)} ÷ ${num(Rb)} = ${num(Ra / Rb)}${k > 1 ? `, and ${k} times in a row that makes ${num(v)}` : ""}.`,
            wrong: [[1 / v, "wrong-way-round", `Turned over. That is how much ${cb} there is for each part of ${ca}.`, `1 ÷ ${num(v)} = ${num(1 / v)}`], [b1 / b2, "left-one-out", "You compared only the fading parts. The whole formula counts.", `${b1} ÷ ${b2} = ${num(b1 / b2)}`], ...(k > 1 ? [[Ra / Rb, "left-one-out", `That is after one mirror. The light goes over ${k}.`] as [number, string, string], [k * (Ra / Rb), "equal-amounts", "Each mirror multiplies by the same factor again. You multiplied by the number of mirrors."] as [number, string, string]] : []), [straight(1, a1) / straight(1, a2), "left-one-out", "n₂ was left out. Without it this would be a clear material."], [1, "one-color", "A metal treats colors differently. Its two parts of the index change with the color."]],
            solution: [`${capital(ca)}: (${num((a1 - 1) ** 2)} + ${num(b1 * b1)}) ÷ (${num((a1 + 1) ** 2)} + ${num(b1 * b1)}) = ${num(Ra)}.`, `${capital(cb)}: (${num((a2 - 1) ** 2)} + ${num(b2 * b2)}) ÷ (${num((a2 + 1) ** 2)} + ${num(b2 * b2)}) = ${num(Rb)}.`, `Red against ${cb}: ${num(Ra)} ÷ ${num(Rb)} = ${num(Ra / Rb)}.`.replace("Red", capital(ca)), ...(k > 1 ? [`Each of the ${k} mirrors multiplies this again: ${num(v)}.`] : [])],
            sense: what === "Silver" ? "Silver treats all colors almost alike, so it looks white." : `That is why ${what.toLowerCase()} looks ${what === "Copper" ? "reddish" : "yellow"}. Look into a folded sheet of it, where light goes back and forth, and the color gets deeper.`,
            proof: () => { const back = (a: number, b: number) => { let left = 1; for (let i = 0; i < k; i++) left -= (left * 4 * a) / ((a + 1) ** 2 + b * b); return left; }; return back(a1, b1) / back(a2, b2); },
          });
        },
      ],
      3: [
        (r) => {
          const [what, a, b] = r.pick(SHINY.filter(([m]) => m !== "sodium" && m !== "mercury")), [cover, n] = r.pick([["glass, n = 1.52", 1.52], ["clear plastic, n = 1.49", 1.49], ["water, n = 1.33", 1.33], ["heavy glass, n = 1.8", 1.8], ["oil, n = 1.47", 1.47]] as const), v = (100 * ((a - n) ** 2 + b * b)) / ((a + n) ** 2 + b * b), air = 100 * shine(a, b);
          return calc(r, {
            question: `A coat of ${what}, n₁ = ${a} and n₂ = ${b}, lies behind ${cover}, and the light reaches the metal from there, straight on. What percent comes back from the metal itself?`,
            value: v, unit: "%", hint: "The 1 in the formula is the index of air. What stands in its place now?", why: `Now the near side has ${n}: ((${a} − ${n})² + ${num(b * b)}) ÷ ((${a} + ${n})² + ${num(b * b)}) = ${num(v / 100)}.`,
            wrong: [[air, "one-side-only", "That is the metal in air. The light now comes from a material with a larger index.", `(${num((a - 1) ** 2)} + ${num(b * b)}) ÷ (${num((a + 1) ** 2)} + ${num(b * b)}) = ${num(air / 100)}`], [100 * straight(n, a), "left-one-out", "n₂ was left out. That is the part that makes the metal a mirror."], [100 - v, "stopped-early", "That is what the metal swallows."], [v * (v / 100), "field-for-energy", "You squared once more. The formula already gives the share of the light."]],
            solution: [`The rule compares two sides. The near side is no longer air, so ${n} takes the place of the 1.`, `Top: (${a} − ${n})² + ${num(b * b)} = ${num((a - n) ** 2 + b * b)}.`, `Bottom: (${a} + ${n})² + ${num(b * b)} = ${num((a + n) ** 2 + b * b)}.`, `Divided: ${num(v / 100)}, or ${num(v)} percent.`],
            sense: `In air it is ${num(air)} percent. ${v < air ? "The cover makes the jump to the metal a little smaller, so a little less comes back. That is one more reason to put the metal on the front of the glass, as in a telescope." : "The jump has become larger here, so a little more comes back."}`,
            proof: () => { const m = a / n, w = b / n; return 100 - (400 * m) / ((m + 1) ** 2 + w * w); },
          });
        },
        (r) => {
          const a = r.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), p = r.pick([50, 60, 70, 75, 80, 85, 90, 95]), R = p / 100, v2 = (R * (a + 1) ** 2 - (a - 1) ** 2) / (1 - R), v = Math.sqrt(v2);
          if (!(v2 > 0.3)) return null;
          return calc(r, {
            question: `A coating has the first part n₁ = ${a} for a certain color. It should send back ${p} percent of the light that falls straight on. How large must its fading part n₂ be?`,
            value: v, unit: "", hint: "Call n₂² = x. Then (n₁ − 1)² + x is the wanted share of (n₁ + 1)² + x. Solve for x, and take the root.", why: `${num((a - 1) ** 2)} + x = ${R} × (${num((a + 1) ** 2)} + x) gives x = ${num(v2)}, and its root is ${num(v)}.`,
            wrong: [[v2, "stopped-early", "That is the square of n₂. Take the root."], [Math.sqrt((R * (a + 1) ** 2) / (1 - R)), "left-one-out", "The (n₁ − 1)² on top was left out.", `√(${num(R * (a + 1) ** 2)} ÷ ${num(1 - R)}) = ${num(Math.sqrt((R * (a + 1) ** 2) / (1 - R)))}`], [Math.sqrt((R * (a + 1) ** 2 + (a - 1) ** 2) / (1 - R)), "wrong-way-round", "The (n₁ − 1)² moves to the other side with a minus, not a plus."], [Math.sqrt(R / (1 - R)) * 2, "left-one-out", `You left out n₁. That way of solving it is right only for n₁ = 1, and here it is ${a}.`]],
            solution: [`Let x be n₂². The share is (${num((a - 1) ** 2)} + x) ÷ (${num((a + 1) ** 2)} + x) = ${R}.`, `Multiply out: ${num((a - 1) ** 2)} + x = ${num(R * (a + 1) ** 2)} + ${R} x.`, `So ${num(1 - R)} x = ${num(R * (a + 1) ** 2 - (a - 1) ** 2)}, and x = ${num(v2)}.`, `n₂ = √${num(v2)} = ${num(v)}.`],
            sense: `Light in such a layer is down to 37 percent of its field after 1/${num(2 * Math.PI * v)} of a wavelength. ${v > 3 ? "Real metals reach 3 to 8." : "Many metals and strong dyes reach that."}`,
            proof: () => solve((x) => 1 - (4 * a) / ((a + 1) ** 2 + x * x) - R, 0.01, 60),
          });
        },
      ],
    }),
  },
  {
    id: "own-color", name: "What it swallows most, it sends back most", concept: true,
    spot: "A dye, an ink or a metal shows one color in its shine and another one in the light that goes through.",
    teach: [
      "Put a drop of blue ink from a ballpoint pen on a white plate. Spread thin it is blue. Let a thick drop dry and tilt it, and it gleams reddish like copper. It is the same ink. So the shine of a thing and its usual color are two different stories.",
      "The usual color tells what is left. Light has gone into the thin layer, turned back at the white plate and come out again, and on the way the dye has taken its favorite color. The ink takes red and yellow light, so blue is left.",
      "The shine never went in. It turned back at the surface, and how much turns back depends on how strongly the wave is stopped inside. The color that the dye takes most strongly fades fastest, so its n₂ is largest, and the surface sends most of it back. For that one color the dye is almost a metal.",
      "So the two colors are nearly opposite. It needs a strong, tightly packed dye with a smooth surface. Thin it out and n₂ gets small. Then the shine is the plain white gloss of varnish.",
    ],
    see: {
      demo: { plot: "dyemirror" },
      guess: "Set the strength to 0.1, a thin solution. The peak shows how strongly light fades at each color. How much comes back at the peak: nearly nothing or a lot? Then push the strength to 1 and to 1.5.",
      saw: "At 0.1 it is only 5 percent at the natural frequency. At 1 it is 66 and at 1.5 it is 75 percent, almost like a metal, while slow light far to the left still gives only 5 and 11 percent. So the shine takes the color at which the dye swallows most.",
    },
    plan: [
      "Ask which light reaches the eye: turned back at the surface, or has it been inside?",
      "Light that has been inside lacks the color that is swallowed.",
      "Surface light from a strong dye is richest in just that color.",
      "Check that the dye is strong, packed and smooth. If it is thin or loose, the gloss is white or there is none.",
    ],
    say: {
      ask: "Gold is yellow. Why is the light that comes through a very thin gold leaf greenish?",
      points: ["Yellow and red turn back at the surface", "So they are missing in what goes in", "Blue is swallowed on the way", "Green is what gets through best"],
      model: "Gold sends yellow and red light back at its surface, and that is the color we see. What turned back cannot go through. So the light that gets into the leaf already lacks most of its red and yellow. The blue gets in but is swallowed by the gold on the way. What comes out behind is mostly green. So the leaf has two colors, one for the light it sends back and one for the light it lets through.",
    },
    step: "Gold, seen from both sides",
    make: fromCases({
      1: [
        (r) => {
          const [dye, solution, takes, shine] = r.pick([["Crystal violet", "a deep violet", "yellow and green", "a golden green"], ["Potassium permanganate, a dark salt,", "purple", "green", "a bronze green"], ["Magenta printer dye", "a purplish red", "green", "a greenish gold"], ["Rhodamine, a dye for cloth,", "a bright pink", "green", "a metallic green"], ["Methylene blue, a dye for looking at cells,", "a deep blue", "red", "a coppery red"]] as const);
          return {
            question: `${dye} colors water ${solution}, because it takes up ${takes} light very strongly. What color is the shine of its smooth, dry crystals?`,
            right: [`${capital(shine)}, gleaming like metal`, `The color it takes up most strongly is also the one its surface throws back most strongly, and that is ${takes}.`],
            wrong: [["The same as the water", "That color is what is left after the light has gone through the dye. The shine has never been inside.", "one-color"], ["White, like the gloss of glass", "Clear glass treats all colors alike. A strong dye does not: it is almost a metal for the color it swallows.", "rule-of-glass"], ["None, a crystal that dark swallows everything", "It swallows what gets in. A large part of the light that it stops so quickly never gets in.", "light-is-a-ball"]],
            solution: [`In water the light goes through, and the dye takes ${takes} out of it. What is left gives the color of the water.`, "The shine of a crystal is light that turned back at its surface.", `${capital(takes)} light fades fastest in the crystal, so its n₂ is largest, and the surface sends most of it back.`, `So the shine is ${shine}.`],
            sense: "The two colors are nearly opposite, as with dry blue ink and its reddish gleam.",
            because: `Crush the crystals to fine powder. The gleam is gone, and the powder takes on a color near that of the solution, because now the light runs through thin bits again.`,
          };
        },
        (r) => {
          const [thing, color] = r.pick([["A red car with a coat of clear varnish", "red"], ["A shiny green apple", "green"], ["A blue plate with a clear glaze", "blue"], ["A polished brown shoe", "brown"]] as const);
          return {
            question: `${thing} stands in the Sun. Where the Sun is mirrored in it, the bright spot is white and not ${color}. Why?`,
            right: ["The spot is light that turned back at the clear outer layer", `This layer treats all colors alike, for its index is nearly the same for all of them. The ${color} comes from light that has been deeper inside.`],
            wrong: [["The spot is so bright that the color is bleached away", "Take a photo of the spot with little light: it is still white. No color was ever in it.", "what-you-notice"], [`The surface sends back more of the ${color}, but mixed with sunlight`, `The outer layer is clear and has no favorite color. It sends back 4 percent of each.`, "one-color"], ["The coat swallows the color at this spot", "The coat is clear and swallows nothing. The spot is light that never got as far as the paint.", "light-is-a-ball"]],
            solution: ["Two kinds of light come from it. One turned back at once at the clear outer surface. The other went in, met the paint and came out again.", "The first has the color of the Sun, for the 4 percent are the same for all colors.", `The second lacks what the paint has swallowed. It gives the ${color}, but it goes off in all directions, so it is weaker in any one of them.`],
            sense: "Painters know it: they set a white point on an apple, never a bright green one.",
            because: "Look at the spot through a polarizing filter near 56° and turn it. The white goes away and the plain color of the paint is left.",
          };
        },
        (r) => {
          const metal = r.pick(["gold", "copper", "brass"]), [back, lost] = metal === "copper" ? ["red and orange", "blue and green"] : ["red and yellow", "blue"];
          return {
            question: `White light falls on polished ${metal}. The shine is ${metal === "copper" ? "reddish" : "yellow"}. What happens to the ${lost} part of the light?`,
            right: ["More of it gets in, and the metal swallows it", `For ${lost} light the metal stops the wave less sharply, so less of it turns back. What gets in ends as heat.`],
            wrong: [["It is changed into the color of the metal", "Light keeps its rhythm when it is turned back. Nothing is changed into another color, something is missing.", "one-color"], ["It goes through the metal", "A piece as thick as a coin lets nothing through. Only leaf thinner than a wave of light does that.", "light-is-a-ball"], ["It is sent back just as well, but our eyes do not notice it", "Then the shine would be white, as from silver. Measured, only about a half of it or less comes back.", "what-you-notice"]],
            solution: [`The surface sends back ${back} light almost completely, about 90 percent or more.`, `Of the ${lost} light it sends back much less, ${metal === "copper" ? "only a little more than a half" : "only about 40 percent"}.`, "The rest gets into the metal and fades within a few tens of nanometers. Its energy ends up as heat.", "So what comes back is white light with one part weakened, and that is the color."],
            sense: "Silver sends back nearly all colors alike. That is the whole difference between silver and gold for our eyes.",
            because: "In very thin leaf that part has not yet been swallowed completely, and there one can see that it does get in.",
          };
        },
        () => ({
          question: "On paper a blue ink is blue. A thick drop of the same ink, dried on glass, shines reddish. What is different?",
          right: ["On the drop we see light from its surface", "On paper the light goes through the thin ink and shows what is left over. The thick, smooth drop shows what its surface sends back."],
          wrong: [["The ink changes when it dries", "On paper it is dry as well. What differs is how thick and smooth it is.", "one-color"], ["The thick drop swallows the blue", "Then thin ink would have to look red as well. It is the red that this ink swallows.", "one-color"], ["It is the reflection of something red in the room", "Then it would be there on a black plate too. Try it: only the ink shines like this.", "what-you-notice"]],
          solution: ["On paper the ink is a thin layer. Light goes through it, turns back at the white fibers and comes through it again.", "On the way the ink swallows red and yellow. Blue is left.", "The thick drop lets nothing through. What reaches the eye is light from its smooth surface.", "And there the ink sends back most of what it stops most strongly: red."],
          sense: "Look at a page full of thick ballpoint writing at a slant, and you can see this gleam.",
          because: "Dissolve the drop in water again and it is blue once more, so the ink has not changed at all.",
        }),
      ],
      2: [
        (r) => {
          const [what, use] = r.pick([["the visor of an astronaut's helmet", "Sunlight should not blind or heat the face"], ["the windows of an office tower", "The rooms should stay cool"], ["the face shield of a firefighter", "The heat of the fire should stay out"]] as const);
          return {
            question: `A film of gold, much thinner than a wave of light, covers ${what}. ${use}. One can see through it. How can the same film send heat back and let light through?`,
            right: ["Gold is a better mirror for infrared than for green light", "Its two parts of the index depend on the color. In the infrared n₂ is very large, in the green it is small enough for a thin film to let some light through."],
            wrong: [["The film has holes, and light is small enough to go through them", "It is a closed film. Light gets through because the field has not faded away completely in so thin a layer.", "light-is-a-ball"], ["Gold is yellow, so it lets yellow through and nothing else", "It sends yellow back. What gets through is mostly green.", "one-color"], ["The film swallows the heat and keeps it", "Then it would get hot itself, and warm what is behind it. It sends the heat back.", "light-is-a-ball"]],
            solution: ["How much a metal sends back is set by n₁ and n₂, and both change with the color.", "In the infrared the electrons easily keep up with the wave. n₂ is large, and nearly everything goes back.", "For green light n₂ is only about 2. The film is so thin that a good part of the field is still there at its back side.", "So heat goes back, and enough light comes through to see. It has a greenish tint."],
            sense: "It is the gold leaf from the lesson, put to use.",
            because: "Hold such a visor against a lamp and it looks green. Look at it from outside and it is golden. What goes back is missing in what goes through.",
          };
        },
        (r) => {
          const [loose, solid] = r.pick([["Soot", "polished graphite"], ["Fine silver powder, freshly made,", "a silver coin"], ["Very fine gold powder", "a gold ring"], ["Very fine platinum powder", "a platinum ring"]] as const), black = loose === "Soot" ? "Both are carbon." : "Both are the same metal.";
          return {
            question: `${loose} is dull and dark, but ${solid} shines like a metal. ${black} Why does the loose one not shine?`,
            right: ["It has no sharp surface, so the light slips in between", "From air into a loose heap the index rises slowly. So little turns back, and what gets in meets one grain after another and is swallowed bit by bit."],
            wrong: [["The loose grains let the light through", "A thin layer already hides what is behind it. The light does not come out again.", "light-is-a-ball"], ["The grains have lost their electrons", "Press or melt them together, and the shine is back.", "one-color"], ["Each grain sends back light, so a heap should in truth be brighter", "Each one does send back some, but mostly deeper into the heap. There it is swallowed in the end.", "waves-as-numbers"]],
            solution: ["To send light back strongly, a thing needs a strong n₂ and also a sharp border.", "The solid piece has both: a flat surface where the index jumps at once.", "A heap of fine grains is mostly air. The light meets no sharp border and slips in.", "Then it is thrown from grain to grain, and each time a part is swallowed. Almost nothing finds its way out."],
            sense: "The blackest paints in the world work like this: a forest of thin carbon tubes with a lot of air in between.",
            because: "Rub the powder hard with a smooth stone: at the rubbed place it begins to shine. The stuff was right all the time, only the surface was missing.",
          };
        },
        (r) => {
          const n = r.pick([["a glass of water with a drop of it", "a purplish red"], ["a thin coat of paint with a little of it", "a purplish red"]] as const);
          return {
            question: `A dye that swallows green very strongly has crystals with a green gleam. Now look at ${n[0]}. Its color is ${n[1]}, but its surface has only a plain white gloss. Where has the green gleam gone?`,
            right: ["With so little dye the surface hardly sends back green", "The gleam needs a large n₂. With few dye molecules in each cubic meter n₂ is tiny, and the surface is hardly more than that of the clear liquid."],
            wrong: [["The water has washed the green out of the dye", "The dye was never green. Its molecules are the same, there are only fewer of them.", "one-color"], ["It is as strong as before, but the red hides it", "It would be easy to see, for the gleam comes back in one direction only. There is none.", "what-you-notice"], ["The surface now swallows the green instead of sending it back", "The surface swallows nothing. The green gets in and is swallowed slowly, deep inside.", "light-is-a-ball"]],
            solution: ["How strongly a surface sends light back goes with n₂ near a strong resonance.", "n₂ goes with the number of dye molecules in each cubic meter. In the crystal they sit side by side, in the solution they are thousands of times rarer.", "So n₂ is nearly zero, and what is left is the jump to the clear liquid. That sends back 2 percent of all colors alike.", "The green now goes in and is lost on the long way through."],
            sense: "Let the liquid dry up in a smooth dish, and the gleam comes back.",
            because: "In the graph of the lesson, weaken the dye from 1 to 0.1: the reflection at its color drops from two thirds to 5 percent.",
          };
        },
        () => ({
          question: "Some very thick blue jeans dyed with real indigo have a coppery sheen where they were beaten smooth. Indigo swallows orange and red. Why does beating bring out the sheen?",
          right: ["The dye gets a smooth, dense surface that can gleam", "Such a surface sends back most of the orange that the dye swallows so strongly. Loose fibers scatter the light through thin bits of dye, and that gives blue."],
          wrong: [["The blows change the dye into another one", "Wash and rub the cloth, and the plain blue is back. The dye is the same.", "one-color"], ["Smooth cloth reflects the orange light of the Sun", "White cloth beaten smooth shines white. The color comes from the dye.", "what-you-notice"], ["The dye gets so thin that orange shines through", "The dye swallows orange, so the light that goes through is blue, in thin and in thick layers.", "one-color"]],
          solution: ["Indigo swallows orange and red most strongly. For these colors its n₂ is large.", "In loose cloth the light goes in and out through many thin bits of dyed fiber. It has been inside, so it is blue.", "Beaten flat, the dye forms a smooth surface. Now a part of the light turns back there, and most of it is orange and red."],
          sense: "It is the reddish gleam of thick blue ink again, on cloth.",
          because: "The sheen can be seen only at a certain slant, like the image in a mirror. So it is light from a surface and not light that has been inside.",
        }),
      ],
      3: [
        (r) => {
          const [salt, wave] = r.pick([["Table salt", "50 µm"], ["Quartz", "9 µm"], ["Potassium bromide, a clear salt,", "80 µm"]] as const);
          return {
            question: `${salt} is clear for visible light. In the infrared its atoms swing strongly at a wavelength of about ${wave}. Infrared light with all wavelengths falls on a polished plate of it. What the plate sends back falls on a second plate, and so on, five times. What is left after the last one?`,
            right: [`Nearly only light around ${wave}`, "At this wavelength the crystal swallows most strongly, and so its surface sends back most of it. All other light goes into the first plate or two and is not sent on."],
            wrong: [[`Everything except light around ${wave}`, "That is what gets through a thin plate. Here the light turns back at the surfaces.", "one-color"], ["All wavelengths alike, about 4 percent at each plate", "That is the rule for a clear material. Near a strong resonance it does not hold.", "rule-of-glass"], ["Nothing, since the crystal swallows this light", "It swallows what gets in. But there its surface is almost like metal, and little gets in.", "light-is-a-ball"]],
            solution: [`At about ${wave} the light meets the resonance of the atoms. There n₂ is large.`, "A large n₂ means a strong reflection, here 80 percent or more at each plate.", "For other wavelengths the crystal is an ordinary clear thing and sends back only a few percent.", "After five plates 0.8 multiplied five times leaves a third of the one kind. Of the other, 0.04 multiplied five times leaves less than a millionth."],
            sense: "Before there were good filters, people really made pure infrared light in this way. They called it the light that is left over.",
            because: "It is the green gleam of a dye crystal, moved to the infrared. What swings here are whole atoms and not electrons.",
          };
        },
        () => ({
          question: "A very thin film of a strong red-swallowing dye lies on clear glass. You look at a white lamp first through it, then at the lamp's image in its surface. What do you see?",
          right: ["Bluish green through it, and a reddish image in its surface", "What goes through lacks the red. What turns back at the surface is rich in red."],
          wrong: [["Bluish green both times, the color of the dye", "That is the color of what is left after the light went through. The image comes from the surface.", "one-color"], ["Reddish both times, since the dye is made for red", "The dye swallows red, so none is left in the light that has gone through.", "one-color"], ["Bluish green through it, and a white image", "White would be right for clear glass. For the red light this dye has a large n₂.", "rule-of-glass"]],
          solution: ["Through the film: red is taken out of white, and bluish green is left.", "At the surface: for red light the wave is stopped quickly, n₂ is large, and more of it turns back than of the other colors.", "So the image of the lamp is reddish.", "Both together must fit: what turns back or is swallowed is missing in the light that goes through."],
          sense: "Gold is the best known example: yellow from the front, green against the light.",
          because: "Count the red light: a part turns back, a part is swallowed, nearly none goes through. For blue-green light nearly all goes through and little is left to turn back.",
        }),
        (r) => {
          const [a, b] = r.pick([["silver", "black velvet"], ["polished aluminum", "a chimney full of soot"], ["a tin can", "a black felt hat"]] as const);
          return {
            question: `Light fades to nothing in ${a} within a few tens of nanometers. In ${b} it takes many thousand times that. Which of the two swallows more of the light that falls on it?`,
            right: [`${capital(b)}`, "It stops the light so gently that all of it gets in first. In the metal the light is stopped so sharply that it turns back."],
            wrong: [[`${capital(a)}, because light fades faster in it`, "Fading fast means that the wave is stopped at once. Most of its energy then goes back and not into heat.", "light-is-a-ball"], ["Both alike, since nothing gets through either of them", "Nothing gets through, that is true. But it can go back or turn into heat, and there they differ.", "left-one-out"]],
            solution: ["No light gets through either of them. So each part of it goes back or turns into heat.", "In the metal n₂ is large. The field is stopped at once, the electrons send out a wave of their own, and nearly all goes back.", "The dark thing has no sharp border and only a weak n₂. Nothing turns back at the surface, and on its long way in all of the light is used up.", "So the one that stops the light more gently swallows more."],
            sense: "Feel them in the sunshine: the dark thing gets hot, the shiny one hardly.",
            because: "The energy books: what comes back and what is swallowed make 100 percent. The metal sends back 90 or more, so at most 10 are left for heat.",
          };
        },
        () => ({
          question: "A museum wants to show a large crystal of a strong dye so that its colored gleam can be seen. What matters most?",
          right: ["A smooth face, and a lamp and an eye at mirror angles to it", "The gleam is light from the surface. It leaves in one direction only, like the image in a mirror."],
          wrong: [["A strong lamp behind it, so that the light comes through", "What comes through has the other color, and in a thick crystal nothing comes through at all.", "one-color"], ["A coat of clear varnish, because varnish makes things shine", "The varnish adds its own white gloss and makes the jump to the dye smaller. The colored gleam gets weaker.", "rule-of-glass"], ["Fine sanding, so that the light comes from everywhere", "Sanding breaks the surface into slopes. The gleam is scattered and mixed with light from thin bits, and it is gone.", "light-is-a-ball"]],
          solution: ["The gleam is light that turned back at the surface.", "Such light obeys the law of the mirror: it leaves at the angle at which it came.", "So the face must be smooth, and lamp and eye must stand at equal angles to its upright line.", "From other places one sees only the dark body of the crystal."],
          sense: "You do the same when you tilt a page until the ballpoint ink gleams.",
          because: "Light that has been inside comes out in every direction. If the gleam were of this kind, it would not matter where you stand.",
        }),
      ],
    }),
  },
  {
    id: "trapped", name: "When nothing gets out",
    spot: "A wave runs from the side with the larger index toward the smaller one, and the question asks from which angle on all of it comes back.",
    teach: [
      "Lean a ladder against a wall and pull its foot away from the wall. It gets flatter and flatter, until it lies on the ground. Flatter than flat it cannot get. A beam that leaves water does the same. The more it slants inside, the flatter it runs outside. At 48.8° inside, the beam outside lies along the surface. For a beam that slants even more inside there is no direction left.",
      "The waves say why. Along the surface the crests inside and outside must be the same ones. Outside, crests along a line can never be closer together than one wavelength. Inside, where the waves are shorter, they can. When the crests inside follow each other more closely along the surface than any wave outside could, no wave outside fits.",
      "The number: outside sin r would have to be n sin i, and a sine ends at 1. So the limit is sin i = n outside ÷ n inside. For glass to air that is 1/1.5, or 41.8°, for diamond only 24°.",
      "It works in one direction only, from the larger index to the smaller. For X-rays air has the larger one, because metals are just below 1. So X-rays are trapped outside the metal: they skim along it and all come back.",
    ],
    see: {
      demo: { module: "refraction", params: { angle: 40, index1: 1.5, index2: 1 }, sliders: ["angle", "index1", "index2"] },
      guess: "At 40° in glass the beam gets out, very flat, at 74.6°. Now put water, 1.33, on the other side and leave the angle. Will it still get out? And at which angle do you think it gets trapped then?",
      saw: "It gets out easily, at 46.5°. With water outside the limit is 62.5° and no longer 41.8°. The closer the two indexes are, the harder it is to trap the light. And with the materials swapped nothing is trapped at any angle.",
    },
    plan: [
      "Check the direction: from the larger index to the smaller. Otherwise nothing is trapped.",
      "Limit: sin i = small index ÷ large index. Then use sin⁻¹.",
      "Compare the angle in the question with it, counted from the upright line.",
      "For questions with depth or width, draw the triangle: the tangent of the angle is width ÷ depth.",
    ],
    say: {
      ask: "Why does a diver see the whole world above the water inside one round, bright window?",
      points: ["Light from outside bends toward the upright line when it goes in", "Even light that skims the water comes in at only 48.8 degrees", "So all light from above arrives inside this cone", "Beyond it the diver sees the water surface as a mirror"],
      model: "All light from above has to go through the surface, and there it bends toward the upright line. Even light from the horizon, which only skims the water, goes on at 48.8 degrees. So everything above the water, from horizon to horizon, reaches the diver inside a cone of that angle. That is the bright window. If the diver looks more to the side, no light from outside can come from there. The surface is a mirror and shows the dark water below.",
    },
    step: "Coming near the limit",
    before: { lesson: "least-time", what: "how a beam bends at a surface, and the angle beyond which it cannot leave" },
    make: oneOf({
      1: [
        (r) => {
          const [what, n0] = r.pick(CLEAR), n = r.chance(0.4) ? n0 : round(1.3 + 0.02 * r.int(0, 70), 3), name = n === n0 ? what : clearThing(r, n), v = arcsin(1 / n);
          return calc(r, {
            question: `Light inside ${name}, n = ${n}, comes to the border with air. Beyond which angle from the upright line does none of it get out?`,
            value: v, unit: "°", hint: "At the limit the beam outside lies flat, and its sine is 1.", why: `${n} × sin i = 1, so sin i = ${num(1 / n)} and i = ${num(v)}°.`,
            wrong: [[90 - v, "angle-from-surface", "That is the angle from the surface. Count from the line that stands on it.", `90 − ${num(v)} = ${num(90 - v)}°`], [Math.atan(n) / DEG, "other-shaking", "That is Brewster's angle, where one kind of shaking does not come back. It uses the tangent, and light from outside."], [1 / n, "stopped-early", "That is the sine of the angle. The sin⁻¹ key turns it into degrees.", `1 ÷ ${n} = ${num(1 / n)}`], [v * DEG, "size-lost", "Your calculator gave radians. Set it to degrees."]],
            solution: ["Along the surface the waves must be in step: n sin i = sin r.", `Outside, a sine can be at most 1. So the limit is sin i = 1 ÷ ${n} = ${num(1 / n)}.`, `sin⁻¹(${num(1 / n)}) = ${num(v)}°.`],
            sense: n > 2 ? "Such a small angle means that most light bounces around inside before it finds a way out. That makes a stone sparkle." : "Water has 48.8° and glass about 42°. The larger the index, the smaller the angle.",
            proof: () => { let i = 0; while (n * sin(i) < 1) i += 0.01; return i; },
          });
        },
        (r) => {
          const [what, n] = r.pick(CLEAR.filter((x) => x[1] < 1.8)), limit = arcsin(1 / n), i = 5 * r.int(4, 16), inward = r.chance(0.25), a = inward ? 1 : n, b = inward ? n : 1, gone = (a * sin(i)) / b > 1, out = bend(a, b, i);
          if (Math.abs(i - limit) < 2.5) return null;
          const all = "All of it comes back, and none goes on", part = (angle: number) => `A part comes back, a part goes on at ${num(angle)}°`, none = (angle: number) => `None comes back, and all goes on at ${num(angle)}°`, some = part(out), turned = bend(1, n, i), side = inward ? `from air into ${what}, n = ${n}` : `from ${what}, n = ${n}, into air`;
          return told(
            `Light runs toward a flat border, ${side}, at ${i}° from the upright line. What happens there?`,
            gone ? [all, `${n} × sin ${i}° = ${num(n * sin(i))}. Outside that would have to be a sine, and no sine is larger than 1.`] : [some, `${num(a)} × sin ${i}° ÷ ${num(b)} = ${num((a * sin(i)) / b)}, and that is the sine of ${num(out)}°.`],
            gone ? [[part(turned), "You turned the rule over. Going out of the denser material the beam bends away from the upright line, not toward it.", "wrong-way-round"], [none(turned), "The rule is turned over. Going out of the denser material the beam bends away from the upright line, and here there is no angle left for it.", "wrong-way-round"], [part(i), "The two sides have different indexes, so the beam would have to bend. And here there is no angle left for it.", "left-one-out"]]
              : [[all, inward ? "Light is trapped only when it comes from the side with the larger index. Here it comes from air." : `That begins only beyond ${num(limit)}°. Here ${n} × sin ${i}° is still less than 1.`, inward ? "wrong-way-round" : "left-one-out"], [none(out), "The angle is right. But at every jump of the index a part comes back.", "one-side-only"], [part(i), "That is the angle at which it came. The two sides have different indexes, so the beam bends at the border.", "left-one-out"]],
            [`Going on, the light would need sin r = ${num(a)} × ${num(sin(i))} ÷ ${num(b)} = ${num((a * sin(i)) / b)}.`, gone ? "A sine is never larger than 1. So there is no direction in which it could go on." : `That is less than 1, so there is such a direction: ${num(out)}°.`, gone ? `All of it comes back. The limit is at ${num(limit)}°, and ${i}° is beyond it.` : inward ? "From the side with the smaller index light always finds a way in. A small part turns back at the jump." : `The limit lies at ${num(limit)}°, and ${i}° is still inside it. A part turns back at the jump, as always.`],
            gone ? "Fibers and good binoculars live from this." : inward ? "You can see the bottom of a pool even when you look at it at a flat slant from the side." : "The nearer to the limit, the larger the part that comes back.",
            // Crests along the border: inside they may lie closer together than any wave on the far side can have them.
            () => (1 / (a * sin(i)) < 1 / b ? all : some),
          );
        },
      ],
      2: [
        (r) => {
          const [story, a, b] = r.pick([["The core of a glass fiber has n = 1.48 and its coat n = 1.46", 1.48, 1.46], ["A plastic fiber has a core with n = 1.49 and a coat with n = 1.4", 1.49, 1.4], ["A diamond, n = 2.42, lies in water, n = 1.33", 2.42, 1.33], ["A glass prism, n = 1.52, is dipped into water, n = 1.33", 1.52, 1.33], ["A layer of oil, n = 1.47, floats on water, n = 1.33, and the light comes from the oil", 1.47, 1.33], ["A sapphire, n = 1.77, is held by a clear glue, n = 1.5, and the light comes from the sapphire", 1.77, 1.5], ["Heavy glass, n = 1.8, touches alcohol, n = 1.36, and the light comes from the glass", 1.8, 1.36], ["A clear plastic, n = 1.59, lies in ice, n = 1.31", 1.59, 1.31], ["A block of quartz glass, n = 1.46, stands in water, n = 1.33", 1.46, 1.33], ["A crystal of salt, n = 1.54, lies in oil, n = 1.47", 1.54, 1.47]] as const), v = arcsin(b / a), flat = r.chance(0.4), w = flat ? 90 - v : v;
          return calc(r, {
            question: `${story}. ${flat ? "How steep may the light run at most, counted from the border itself, so that all of it is still sent back?" : "Beyond which angle from the upright line is all of the light sent back at the border?"}`,
            value: w, unit: "°", hint: `What counts is one index against the other: sin i = ${b} ÷ ${a}.`, why: `sin i = ${b} ÷ ${a} = ${num(b / a)}, so i = ${num(v)}°${flat ? `, and from the border that is 90 − ${num(v)} = ${num(w)}°` : ""}.`,
            wrong: [[90 - w, "angle-from-surface", flat ? "That is counted from the upright line. The question counts from the border." : "That is counted from the border. The question counts from the upright line.", `90 − ${num(w)} = ${num(90 - w)}°`], [flat ? 90 - arcsin(1 / a) : arcsin(1 / a), "one-side-only", `That is the limit toward air. Here the other side has ${b}.`, `sin⁻¹(1 ÷ ${a}) = ${num(arcsin(1 / a))}°`, ...(flat ? [`90 − ${num(arcsin(1 / a))} = ${num(90 - arcsin(1 / a))}°`] : [])], [flat ? 90 - Math.atan(a / b) / DEG : Math.atan(b / a) / DEG, "other-shaking", "You used the tangent. That belongs to Brewster's angle."], [arcsin(1 / b), "one-side-only", `You used only the index ${b}. The material in which the light runs counts too.`]],
            solution: [`At the limit the beam on the other side would lie flat in the border: ${a} × sin i = ${b} × 1.`, `sin i = ${b} ÷ ${a} = ${num(b / a)}, so i = ${num(v)}°.`, flat ? `Counted from the border: 90 − ${num(v)} = ${num(w)}°. At this angle or flatter, all of it is sent back.` : "Any more slanted, and all of it is sent back."],
            sense: a / b < 1.12 ? "The two indexes are close, so only light that nearly skims the border is trapped. In a fiber the light runs like this." : "Toward air the limit would be smaller. A denser neighbor lets more light out.",
            proof: () => { const i = solve((x) => (a * sin(x)) / b - 1, 0, 90); return flat ? 90 - i : i; },
          });
        },
        (r) => {
          const [what, n] = r.pick([["a pool", 1.33], ["a clear lake", 1.33], ["the sea", 1.34], ["an aquarium", 1.33], ["a tank of alcohol", 1.36]] as const), deep = r.pick(what === "an aquarium" || what === "a tank of alcohol" ? [0.4, 0.5, 0.6, 0.8] : what === "a pool" ? [1, 1.2, 1.5, 1.8, 2, 2.5, 3, 4] : [1, 1.5, 2, 2.5, 3, 4, 5, 8, 10]), i = arcsin(1 / n), w = 2 * deep * Math.tan(i * DEG), lamp = r.chance(0.5);
          return calc(r, {
            question: lamp ? `A small lamp lies ${deep} m deep in ${what}, n = ${n}, and shines in all directions. On the surface you see a bright disk through which light comes out. How wide is it, in meters?` : `${r.pick(what === "a tank of alcohol" ? ["A small camera"] : what === "an aquarium" ? ["A fish", "A small camera"] : ["A diver", "A fish", "A small camera"])} looks up from a depth of ${deep} m in ${what}, n = ${n}. The whole world above is squeezed into a round window in the surface. How wide is this window, in meters?`,
            value: w, unit: "m", hint: "Find the angle of the limit. Then draw a triangle: the depth is one side, half the width the other.", why: `The limit is ${num(i)}°, and ${deep} × tan ${num(i)}° = ${num(w / 2)} m is half of the width.`,
            wrong: [[w / 2, "stopped-early", "That is from the middle to the edge. The whole width is twice as much.", `${deep} × ${num(Math.tan(i * DEG))} = ${num(w / 2)} m`], [2 * deep * sin(i), "wrong-way-round", "You used the sine. But the depth is not the slanted side of the triangle. Width and depth go with the tangent.", `2 × ${deep} × ${num(sin(i))} = ${num(2 * deep * sin(i))} m`], [2 * deep * n, "other-shaking", "You took n for the tangent of the angle. That is Brewster's angle. Here the sine counts, and it is 1 ÷ n.", `2 × ${deep} × ${n} = ${num(2 * deep * n)} m`], [(2 * deep) / Math.tan(i * DEG), "angle-from-surface", "You counted the angle from the surface. It stands at the upright line."]],
            solution: [`Light gets through only up to sin i = 1 ÷ ${n} = ${num(1 / n)}, which is ${num(i)}°.`, `From the lamp or the eye that angle opens to all sides, so it makes a circle. In the triangle, tan ${num(i)}° = half the width ÷ depth.`, `Half the width: ${deep} × ${num(Math.tan(i * DEG))} = ${num(w / 2)} m.`, `The whole width: ${num(w)} m.`],
            sense: `A little more than twice the depth. ${lamp ? "Outside this disk the surface looks dark from above." : "Around the window the surface is a mirror."}`,
            proof: () => { let x = 0; while (n * (x / Math.hypot(x, deep)) < 1) x += deep / 50000; return 2 * x; },
          });
        },
      ],
      3: [
        (r) => {
          const [name, d] = r.pick([["gold", 4.7e-5], ["glass", 7.6e-6], ["platinum", 5.2e-5], ["iridium", 5e-5], ["silicon", 7.6e-6], ["aluminum", 8.5e-6], ["beryllium", 5.3e-6], ["silver", 3e-5]] as const), wave = r.pick([0.07, 0.08, 0.1, 0.12, 0.15]), D = round(d * (wave / 0.154) ** 2, 2), v = Math.acos(1 - D) / DEG;
          return calc(r, {
            question: `For X-rays with a wavelength of ${wave} nm ${name} has an index that is smaller than 1 by ${num(D)}. Coming from air, these X-rays can be totally reflected on the outside, but only if they skim the surface. Up to how many degrees from the surface does this work? (For such small angles sin² of the angle is 2 times the ${num(D)}.)`,
            value: v, unit: "°", hint: "The limit is sin i = n, with i near 90°. The angle from the surface is the small rest. Its sine is the root of 2 × the difference.", why: `The sine of the small angle is √(2 × ${num(D)}) = ${num(Math.sqrt(2 * D))}, which is ${num(v)}°.`,
            wrong: [[90 - v, "angle-from-surface", "That is counted from the upright line. The question counts from the surface."], [Math.sqrt(2 * D), "size-lost", "That is the sine, or the angle in radians. For degrees use sin⁻¹, or multiply by 57.3."], [Math.asin(Math.min(1, Math.sqrt(D))) / DEG, "left-one-out", "The 2 was left out.", `√(${num(D)}) = ${num(Math.sqrt(D))}`, `sin⁻¹ ${num(Math.sqrt(D))} = ${num(Math.asin(Math.sqrt(D)) / DEG)}°`], [(2 * D) / DEG, "stopped-early", "You left out the root. 2 times the difference is the square of the sine."]],
            solution: [`Air has the index 1 and ${name} ${num(D)} less. So here air is the side with the larger index, and the rule for trapped light holds for X-rays in air.`, `At the limit sin i = 1 − ${num(D)}, counted from the upright line. That is almost 90°.`, `Counted from the surface, with the small angle g: cos g = 1 − ${num(D)}, and so sin² g is almost 2 × ${num(D)} = ${num(2 * D)}.`, `sin g = ${num(Math.sqrt(2 * D))}, and g = ${num(v)}°.`],
            sense: `So flat that a ray moves only ${num(100 * Math.tan(v * DEG), 2)} cm toward the mirror on each meter. Hence the long, nested tubes of X-ray telescopes.`,
            proof: () => 90 - solve((i) => sin(i) - (1 - D), 45, 90),
          });
        },
        (r) => {
          const [kind, a, b] = r.pick([["A glass fiber", 1.48, 1.46], ["A glass fiber", 1.5, 1.45], ["A plastic fiber", 1.49, 1.4], ["A plastic fiber", 1.49, 1.42], ["A light pipe for a doctor's lamp", 1.62, 1.52], ["A bare rod of clear silicone in air", 1.4, 1], ["A fiber for sensors", 1.55, 1.46], ["A fiber of quartz glass", 1.46, 1.44]] as const), water = b > 1 && r.chance(0.35), o = water ? 1.33 : 1, x = Math.sqrt(a * a - b * b) / o, v = arcsin(x), inside = 90 - arcsin(b / a);
          return calc(r, {
            question: `${kind} has ${b === 1 ? `the index ${a}` : `a core with n = ${a} and a coat with n = ${b}`}. Light enters through its flat end from ${water ? "water, n = 1.33" : "air"}. How large may the angle with the axis of the fiber be at most, before the light leaks out through the side?`,
            value: v, unit: "°", hint: "Start at the side wall: how flat must the light run there? Then follow it back through the flat end, where it bends.", why: `At the wall the limit is sin i = ${b} ÷ ${a}, so inside the light may lean by ${num(inside)}° from the axis. At the end ${num(o)} × sin of the angle outside = ${a} × sin ${num(inside)}°.`,
            wrong: [[inside, "stopped-early", "That is the angle inside the fiber. The light bends when it goes in through the end.", `90 − ${num(arcsin(b / a))} = ${num(inside)}°`], [arcsin(b / a), "angle-from-surface", "That is the angle at the side wall, counted from the line that stands on the wall. The question asks for the angle with the axis, outside."], [arcsin(Math.sqrt(a * a - b * b) / a / a), "wrong-way-round", "At the end you divided by the index. Going backward, out of the fiber, the angle gets larger."], ...(water ? [[arcsin(o * x), "one-side-only", "That is for a fiber in air. In water the light bends less at the end."] as [number, string, string]] : [])],
            solution: [`At the wall: all of the light is sent back if sin i is at least ${b} ÷ ${a} = ${num(b / a)}. That is ${num(arcsin(b / a))}° from the line that stands on the wall.`, `The axis runs along the wall. So from the axis the light may lean by at most 90 − ${num(arcsin(b / a))} = ${num(inside)}°.`, `At the flat end it bends: ${num(o)} × sin(outside) = ${a} × sin ${num(inside)}° = ${num(a * sin(inside))}.`, `sin(outside) = ${num(x)}, so the angle is ${num(v)}°.`],
            sense: v > 60 ? "Almost all light that meets the end is caught. The jump at the wall is large." : `Light has to come from a cone of ${num(2 * v)}° across. That is why a lens in front of a fiber must be placed with care.`,
            proof: () => { let g = 0; for (; g < 90; g += 0.005) { const t = bend(o, a, g); if (!(a * sin(90 - t) >= b)) break; } return g; },
          });
        },
      ],
    }),
  },
  {
    id: "leak", name: "The skin of field outside",
    spot: "All the light is sent back, and the question is what is on the other side: how far the field reaches, or how much crosses a narrow gap.",
    teach: [
      "Take a long rope that is held all along by rubber bands, each tied to the wall. Shake one end of it very slowly. The first band stretches, the next one less, and a little farther on nothing moves. No wave runs along the rope. But if somebody holds the rope one step away from you, they feel the shaking. The field behind a totally reflecting surface is like that: it is there, it swings, and it fades within a step.",
      "How long is the step? The arrow k outside has to have the part n sin i along the surface, in units of its own length. More than its whole length! Pythagoras then gives for the part outward 1 − n² sin² i, a negative number, and its root means fading. The field falls as e^(−κ x), with κ = (2π/λ) √(n² sin² i − 1).",
      "So the depth 1/κ is a fraction of the wavelength. Near the limit the root is close to zero and the field reaches far. On a flat slant it hugs the surface.",
      "Bring a second block into this skin of field, and light goes on in it. In a wide gap the light that crosses falls as e^(−2κ d), for the light goes with the field squared. Particles in quantum mechanics do the same at a thin wall.",
    ],
    see: {
      demo: { plot: "leapgap" },
      guess: "At 45° and a quarter of a wavelength about half of the light crosses: 51 percent. Leave the gap and change the angle to 60°. Will more or less get across? And at 45°, how much will be left when the gap is twice as wide?",
      saw: "At 60° only 25 percent crosses, because the field dies out faster on a flatter slant. At 45° and half a wavelength it is 16 percent, and at a whole wavelength 1.7. In the end each further quarter leaves a third of it.",
    },
    plan: [
      "Check that the light is trapped: n sin i must be more than 1.",
      "Work out √(n² sin² i − 1). The field reaches λ ÷ (2π × this root).",
      "Field or light? The light goes with the square, so it has twice the exponent.",
      "For a narrow gap use the whole formula 1/(1 + ¼ (q/κ + κ/q)² S²). Test it: with no gap all must cross.",
    ],
    say: {
      ask: "If all the light is reflected inside the glass, how can a second piece of glass, which does not touch, take some of it?",
      points: ["Behind the surface there is a field, though no wave runs away from it", "It fades within a fraction of a wavelength", "A second piece of glass inside this skin of field can carry a wave again", "So a part of the light goes on, and less comes back"],
      model: "All the light comes back, but the field does not end at the surface. The fields on both sides have to fit together there, so a little way out there is still a field. It cannot travel in air, it only fades. If I bring a second piece of glass so close that it reaches into this field, a wave can run again inside it. So a part of the light goes on through the gap, and that part is missing in the reflection. The farther away the glass is, the less gets across.",
    },
    step: "What is on the other side?",
    before: { lesson: "waveguides", what: "how a wave fades in a pipe that is too narrow for it" },
    make: oneOf({
      1: [
        (r) => {
          const wide = r.chance(0.3), l = wide ? r.pick([1.5, 2, 3, 6, 12]) : r.pick([450, 500, 550, 589, 600, 633, 650, 700]), q = r.pick([1.1, 1.2, 1.25, 1.3, 1.4, 1.5, 1.6, 1.69, 1.8, 2, 2.2, 2.5]), v = l / (2 * Math.PI * Math.sqrt(q - 1)), unit = wide ? "cm" : "nm", what = wide ? "Microwaves" : "Light";
          return calc(r, {
            question: `${what} with a wavelength of ${l} ${unit} in air ${wide ? "are" : "is"} totally reflected inside a block. There n² sin² i is ${q}. How many ${wide ? "centimeters" : "nanometers"} out into the air is the field down to 37 percent?`,
            value: v, unit, hint: "The depth is λ/(2π √(n² sin² i − 1)).", why: `√(${q} − 1) = ${num(Math.sqrt(q - 1), 4)}, and ${l} ÷ (6.283 × ${num(Math.sqrt(q - 1), 4)}) = ${num(v)} ${unit}.`,
            wrong: [[v / 2, "field-for-energy", "That is the depth for the light, the field squared. The question asks for the field."], [2 * Math.PI * v, "left-one-out", "The 2π was left out.", `${l} ÷ ${num(Math.sqrt(q - 1), 4)} = ${num(2 * Math.PI * v)}`], [l / (2 * Math.PI * (q - 1)), "stopped-early", "You did not take the root.", `${q} − 1 = ${num(q - 1, 4)}`, `${l} ÷ (6.283 × ${num(q - 1, 4)}) = ${num(l / (2 * Math.PI * (q - 1)))} ${unit}`], [l / (2 * Math.PI * Math.sqrt(q)), "left-one-out", "The 1 was left out. It stands for the arrow in air.", `√${q} = ${num(Math.sqrt(q))}`, `${l} ÷ (6.283 × ${num(Math.sqrt(q))}) = ${num(l / (2 * Math.PI * Math.sqrt(q)))} ${unit}`], [0, "nothing-there", "All the light comes back, but the field still reaches out a little."]],
            solution: [`The fading rate is κ = (2π/λ) √(n² sin² i − 1), and √(${q} − 1) = ${num(Math.sqrt(q - 1), 4)}.`, "The field is down to 37 percent at the depth 1/κ = λ/(2π × this root).", `${l} ÷ (6.283 × ${num(Math.sqrt(q - 1), 4)}) = ${num(v)} ${unit}.`],
            sense: `That is ${num(v / l, 2)} of a wavelength. ${wide ? "With such waves you can move a second block by hand and watch." : "Far thinner than a sheet of paper, which has about 100,000 nm."}`,
            proof: () => reach(fadeRate(Math.sqrt(q), l)),
          });
        },
        (r) => {
          const micro = r.chance(0.4), l = micro ? r.pick([3, 6, 12]) : r.pick([500, 550, 600, 650]), near = r.chance(0.4), part = near ? 0.02 : r.pick([0.2, 0.25, 0.3, 0.4]), gap = round(part * l, 3), unit = micro ? "cm" : "nm", wave = micro ? "Microwaves" : "Light";
          const most = "Nearly all of it goes on into the second block", some = "A part of it crosses, and the rest comes back";
          return told(
            `${wave} with a wavelength of ${l} ${unit} ${micro ? "are" : "is"} totally reflected inside a block of ${micro ? "plastic" : "glass"}, at 45°. Now a second block of the same kind is brought up until the gap is ${num(gap)} ${unit}. What happens to the wave?`,
            near ? [most, "The gap is only a fiftieth of a wavelength. The field has hardly faded there, and for the wave the two are almost one block."] : [some, `The gap is ${part} of a wavelength. The field has faded there, but it is not gone, and the second block takes some of it.`],
            [["Nothing changes, as long as the blocks do not touch", "The field reaches out into the gap. The second block feels it before it touches.", "nothing-there"], ["It turns back sooner, so that nothing gets into the gap at all", "Nothing pushes it back. The second block is a place where the wave can travel again.", "light-is-a-ball"], ...(near ? [] : [[most, "That would need a gap far smaller than the wavelength. On this way the field fades a good deal.", "size-lost"] as [string, string, string]])],
            ["All of the wave is sent back, but a skin of field reaches out behind the surface.", `At 45° in ${micro ? "plastic" : "glass"} with n = 1.5 this field is down to 37 percent after about 0.45 of a wavelength, here ${num(0.45 * l)} ${unit}.`, `The gap of ${num(gap)} ${unit} is ${near ? "far narrower than that" : "of about this size"}, so the second block stands ${near ? "deep" : "well"} within the field.`, `There the wave can run again, and ${near ? "nearly all" : "a part"} of it does.`],
            `The formula gives ${num(100 * crossing(1.5, 45, part), 2)} percent. ${near ? "Pressed together completely, it would be all of it." : "At a gap of several wavelengths it would be as good as nothing."}`,
            () => (crossing(1.5, 45, part) > 0.95 ? most : some),
          );
        },
        (r) => {
          const d = r.pick([80, 100, 120, 150, 200, 250, 300]), k = r.pick([1.5, 2, 2.5, 3, 4]), field = r.chance(0.5), v = 100 * Math.exp(-(field ? k : 2 * k));
          return calc(r, {
            question: `Behind a totally reflecting surface the field is down to 37 percent at a distance of ${d} nm. ${field ? `What percent of it is left at ${num(k * d)} nm?` : `The brightness goes with the square of the field. What percent of the brightness right at the surface is left at ${num(k * d)} nm?`}`,
            value: v, unit: "%", hint: `How many times does ${d} nm fit into ${num(k * d)} nm? ${field ? "Each time 37 percent is left." : "Find what is left of the field, then square it."}`, why: `${num(k * d)} nm is ${k} times ${d} nm, so e^(−${k}) = ${num(Math.exp(-k))} of the field is left${field ? "" : `, and its square is ${num(Math.exp(-2 * k))}`}.`,
            wrong: [[100 * Math.exp(-(field ? 2 * k : k)), "field-for-energy", field ? "That is what is left of the brightness. The question asks for the field." : "That is what is left of the field. The brightness is its square."], [37 / k, "equal-amounts", "The field does not go down evenly. Each stretch leaves 37 percent of what was there before.", `37 ÷ ${k} = ${num(37 / k)}`], [0, "nothing-there", "The field has no end. It only gets weaker and weaker."], [100 - v, "stopped-early", "That is what is gone. The question asks for what is left."]],
            solution: [`${num(k * d)} ÷ ${d} = ${k} depths.`, `The field falls as e^(−x), so ${num(Math.exp(-k))} of it is left.`, ...(field ? [] : [`The brightness goes with the square: ${num(Math.exp(-k))}² = ${num(Math.exp(-2 * k))}.`]), `That is ${num(v)} percent.`],
            sense: "Close to the surface there is something, and a wavelength away there is next to nothing.",
            proof: () => { let left = 1; for (let i = 0; i < 20000; i++) left *= 1 - k / 20000; return 100 * (field ? left : left * left); },
          });
        },
      ],
      2: [
        (r) => {
          const [what, n] = r.pick([["glass", 1.5], ["glass", 1.52], ["heavy glass", 1.7], ["sapphire", 1.77], ["water", 1.33], ["diamond", 2.42], ["clear plastic", 1.49]] as const), i = 5 * r.int(5, 16), l = r.pick([450, 500, 550, 600, 633, 650]), q = (n * sin(i)) ** 2, root = Math.sqrt(q - 1), v = l / (2 * Math.PI * root);
          if (!(q > 1.05)) return null;
          return calc(r, {
            question: `Light with a wavelength of ${l} nm in air runs inside ${what}, n = ${n}, and meets the border with air at ${i}° from the upright line. How many nanometers does the field reach out into the air until it is down to 37 percent?`,
            value: v, unit: "nm", hint: "First n sin i, and check that it is more than 1. Then its square, minus 1, and the root.", why: `n sin i = ${num(n * sin(i))}, squared ${num(q, 4)}, and √(${num(q, 4)} − 1) = ${num(root, 4)}. ${l} ÷ (6.283 × ${num(root, 4)}) = ${num(v)} nm.`,
            wrong: [[v / n, "one-side-only", `You used the wavelength inside the ${what}. The formula counts with the wavelength in air.`, `${l} ÷ ${n} = ${num(l / n)} nm`, `${num(l / n)} ÷ (6.283 × ${num(root, 4)}) = ${num(v / n)} nm`], [2 * Math.PI * v, "left-one-out", "The 2π was left out.", `${l} ÷ ${num(root, 4)} = ${num(2 * Math.PI * v)}`], [v / 2, "field-for-energy", "That is the depth for the brightness. The field reaches twice as far."], [n * cos(i) > 1 ? l / (2 * Math.PI * Math.sqrt((n * cos(i)) ** 2 - 1)) : NaN, "angle-from-surface", "You used the cosine. That would be right for an angle counted from the surface."], [l / (2 * Math.PI * (q - 1)), "stopped-early", "You did not take the root."]],
            solution: [`n sin i = ${n} × ${num(sin(i))} = ${num(n * sin(i))}. More than 1, so all the light comes back.`, `Squared: ${num(q, 4)}. Minus 1: ${num(q - 1, 4)}. The root: ${num(root, 4)}.`, `Depth = λ/(2π × ${num(root, 4)}) = ${l} ÷ ${num(2 * Math.PI * root, 4)} = ${num(v)} nm.`],
            sense: `The limit is at ${num(arcsin(1 / n))}°. ${i - arcsin(1 / n) < 8 ? "We are close to it, so the field reaches far out." : "We are well beyond it, so the field hugs the surface."}`,
            proof: () => reach(fadeRate(n * sin(i), l)),
          });
        },
        (r) => {
          const d = r.pick([60, 80, 100, 120, 150, 200]), k = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), unit = r.pick(["nm", "nm", "mm"]), v = 100 * Math.exp(-2 * k), wider = r.chance(0.7);
          const size = unit === "mm" ? d / 10 : d, step = k * size;
          return calc(r, {
            question: wider ? `Two blocks have a wide gap between them, and a little light still crosses it. The field in the gap falls to 37 percent over ${num(size)} ${unit}. Now the gap is made ${num(step)} ${unit} wider. What percent of the light that crossed before crosses now?` : `Two blocks have a wide gap between them. The field in it falls to 37 percent over ${num(size)} ${unit}. The gap is made ${num(step)} ${unit} narrower and is still wide. How many times as much light crosses now?`,
            value: wider ? v : 100 / v, unit: wider ? "%" : "times", hint: "Count how many depths the change is. The light goes with the square of the field, so it has twice the exponent.", why: `${num(step)} ${unit} is ${many(k, "depth")}. For the field that is e^(−${k}), for the light e^(−${2 * k}) = ${num(Math.exp(-2 * k))}${wider ? "" : `, and 1 ÷ ${num(Math.exp(-2 * k))} = ${num(100 / v)}`}.`,
            wrong: [[wider ? 100 * Math.exp(-k) : Math.exp(k), "field-for-energy", "That is how the field changes. The light goes with its square.", `e^(${wider ? "−" : ""}${k}) = ${num(wider ? Math.exp(-k) : Math.exp(k))}`], [wider ? Math.max(0, 100 - 86.5 * k) : 1 + 0.865 * k, "equal-amounts", "Each stretch takes the same share of what is left, not the same amount."], [wider ? 100 * Math.exp(-4 * k) : Math.exp(4 * k), "field-for-energy", "You squared twice. The factor 2 in the exponent goes in once."], [wider ? 0 : 1, "nothing-there", "However wide the gap is, the field never ends quite. A change of the gap always changes the light."]],
            solution: [`The change is ${num(step)} ÷ ${num(size)} = ${many(k, "depth")}.`, `The field at the second block changes by the factor e^(${wider ? "−" : ""}${k}) = ${num(Math.exp(wider ? -k : k))}.`, `The light goes with the square: ${num(Math.exp(wider ? -k : k))}² = ${num(Math.exp(wider ? -2 * k : 2 * k))}.`, wider ? `So ${num(v)} percent of it is left.` : `So ${num(100 / v)} times as much crosses.`],
            sense: unit === "mm" ? "With microwaves you can try it by hand: a few millimeters make a large difference." : "A gap that changes by far less than a hair changes the light a lot. That is why such pairs of prisms are used to measure tiny distances.",
            proof: () => { const rate = 1 / size, a = crossingWide(rate, 6 * size), b = crossingWide(rate, wider ? 6 * size + step : 6 * size - step); return wider ? (100 * b) / a : b / a; },
          });
        },
      ],
      3: [
        (r) => {
          const n = r.pick([1.5, 1.52, 1.6, 1.7, 1.49]), i = r.pick([43, 45, 50, 55, 60]), d = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), micro = r.chance(0.5), s = n * sin(i), root = Math.sqrt(s * s - 1), q = n * cos(i), ratio = q / root, x = 2 * Math.PI * d * root, S = (Math.exp(x) - Math.exp(-x)) / 2, front = ((ratio + 1 / ratio) / 2) ** 2, v = 100 / (1 + front * S * S);
          if (!(s > 1.03) || v < 0.5) return null;
          return calc(r, {
            question: `${micro ? `Microwaves of 12 cm` : "Light of 600 nm"} in a block with n = ${n} ${micro ? "meet" : "meets"} its flat face at ${i}° from the upright line. ${micro ? "They shake" : "It shakes"} level with the surface. A second block of the same kind stands ${micro ? `${num(12 * d)} cm` : `${num(600 * d)} nm`} behind it. What percent gets across?`,
            value: v, unit: "%", hint: "Share = 1/(1 + ¼ (q/κ + κ/q)² S²). Here q/κ = n cos i ÷ √(n² sin² i − 1), and S = ½ (e^(κd) − e^(−κd)).", why: `q/κ = ${num(ratio, 4)}, κd = ${num(x, 4)}, S = ${num(S, 4)}, so the share is 1 ÷ (1 + ${num(front, 4)} × ${num(S * S, 4)}) = ${num(v / 100)}.`,
            wrong: [[100 * Math.exp(-2 * x), "left-one-out", "That is only the last factor of the rule for a wide gap. The rest was left out, and in a narrow gap it counts.", `e^(−2 × ${num(x, 4)}) = ${num(Math.exp(-2 * x))}`], [100 * Math.exp(-x), "field-for-energy", "That is how far the field has faded behind one block alone. The light that crosses is another thing."], [100 / (1 + front * S), "field-for-energy", "S goes in squared."], [100 - v, "stopped-early", "That is what comes back. The question asks for what crosses."], [0, "nothing-there", "The blocks do not touch, but the second one stands within the skin of field of the first."]],
            solution: [`n sin i = ${num(s)}, so √(n² sin² i − 1) = ${num(root, 4)}. And n cos i = ${num(q, 4)}. So q/κ = ${num(q, 4)} ÷ ${num(root, 4)} = ${num(ratio, 4)}.`, `The gap is ${num(d)} wavelengths: κd = 6.283 × ${num(d)} × ${num(root, 4)} = ${num(x, 4)}.`, `S = ½ (e^${num(x, 4)} − e^(−${num(x, 4)})) = ${num(S, 4)}, and S² = ${num(S * S, 4)}.`, `The number in front: ¼ (${num(ratio, 4)} + ${num(1 / ratio, 4)})² = ${num(front, 4)}.`, `Share: 1 ÷ (1 + ${num(front, 4)} × ${num(S * S, 4)}) = ${num(v / 100)}, or ${num(v)} percent.`],
            sense: `With no gap S is zero and all of it crosses. ${v > 50 ? "This gap is narrow, so more than half gets over." : "This gap is wide enough to stop most of it."}`,
            proof: () => 100 * crossing(n, i, d),
          });
        },
        (r) => {
          const n = r.pick([1.5, 1.6, 1.7]), i = r.pick([45, 50, 55, 60]), l = r.pick([500, 550, 600, 650]), p = r.pick([1, 0.5, 0.1, 0.01]), s = n * sin(i), root = Math.sqrt(s * s - 1), q = n * cos(i), ratio = q / root, front = 16 / (ratio + 1 / ratio) ** 2, y = Math.log((front * 100) / p), v = (y / (4 * Math.PI * root)) * l;
          if (!(s > 1.03)) return null;
          return calc(r, {
            question: `A glass block, n = ${n}, reflects light of ${l} nm totally at ${i}° from the upright line. Dirt or another glass must stay so far away that at most ${p} percent of the light, shaking level, could cross to it. How wide must the gap be, in nanometers? For a wide gap the share is ${num(front, 4)} × e^(−2κd).`,
            value: v, unit: "nm", hint: "Set the share equal to the wanted one and solve for the exponent 2κd with the ln key. κ = (2π/λ) √(n² sin² i − 1).", why: `2κd = ln(${num(front, 4)} ÷ ${num(p / 100)}) = ${num(y, 4)}, and κ = 6.283 × ${num(root, 4)} ÷ ${l} = ${num((2 * Math.PI * root) / l, 4)} per nm.`,
            wrong: [[2 * v, "field-for-energy", "You used κd instead of 2κd. The light goes with the field squared and dies out twice as fast."], [(Math.log(100 / p) / (4 * Math.PI * root)) * l, "left-one-out", `The ${num(front, 4)} in front was left out.`, `ln(1 ÷ ${num(p / 100)}) = ${num(Math.log(100 / p))}`, `${num(Math.log(100 / p))} ÷ (2 × ${num((2 * Math.PI * root) / l, 4)}) = ${num((Math.log(100 / p) / (4 * Math.PI * root)) * l)} nm`], [l / (2 * Math.PI * root), "stopped-early", "That is where the field is down to 37 percent. Much more light than that would still cross.", `${l} ÷ (6.283 × ${num(root, 4)}) = ${num(l / (2 * Math.PI * root))} nm`], [v / n, "one-side-only", "You used the wavelength in the glass. The gap is air."]],
            solution: [`n sin i = ${num(s)}, so √(n² sin² i − 1) = ${num(root, 4)}, and κ = 6.283 × ${num(root, 4)} ÷ ${l} = ${num((2 * Math.PI * root) / l, 4)} for each nanometer.`, `Wanted: ${num(front, 4)} × e^(−2κd) = ${num(p / 100)}. So 2κd = ln(${num(front, 4)} ÷ ${num(p / 100)}) = ${num(y, 4)}.`, `d = ${num(y, 4)} ÷ (2 × ${num((2 * Math.PI * root) / l, 4)}) = ${num(v)} nm.`],
            sense: `In units of the wavelength that is ${num(v / l, 2)}. The clear coat of a glass fiber is far thicker than that, to be on the safe side.`,
            proof: () => solve((x) => p / 100 - crossing(n, i, x / l) , l * 0.2, l * 6),
          });
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "reflection", mistakes, ideas,
  questions: {
    // Why do you see yourself in a window at night but not by day?
    nfn3ey: {
      idea: "surface-shows", level: 1, options: [{ mistake: "what-you-notice" }, { mistake: "what-you-notice" }, null],
      solution: ["Two kinds of light come from the window to your eye: what turns back at the glass, and what comes in from outside.", "The glass always sends back the same share, about 4 percent at each of its two surfaces.", "By day bright light from outside comes on top. The weak reflection is there, but it drowns.", "At night nearly nothing comes from outside. Now the 8 percent are all there is, and you see yourself."],
      sense: "Try it at noon with a dark cloth behind the glass. There you are at once.",
    },
    // Red light goes from air into water. Does a diver see it as another color?
    "1pnzwci": {
      idea: "in-step", level: 1, options: [null, { mistake: "rhythm-changes" }, { mistake: "rhythm-changes" }],
      solution: ["At the surface the incoming wave shakes the electrons of the water. They shake just as fast as it does.", "They make the wave that goes on. So as many crests leave the surface each second as arrive there, and the frequency stays.", "In water the wave runs 1.33 times slower. At the same rhythm its crests lie closer together, and that is the shorter wavelength.", "The eye goes by the frequency. So red stays red."],
      sense: "A red swimsuit looks just as red to somebody whose head is under water close beside it.",
    },
    // Level shaking on glass at 60 degrees.
    ahvkm0: {
      idea: "slanted", level: 2,
      typed: [
        { value: 0.178, why: "That is what the other kind of shaking gives. For level shaking n stands with cos r. (If you mean the share 0.177, make percent of it: that is 17.7.)", mistake: "other-shaking", work: ["1.5 × 0.5 = 0.75", "(0.75 − 0.816) ÷ (0.75 + 0.816) = −0.042", "squared: 0.0018"] },
        { value: 42, why: "That is the share of the field. The light goes with its square.", mistake: "field-for-energy", work: ["0.725 ÷ 1.725 = 0.42"] },
        { value: 4, why: "4 percent comes back when the light falls straight on. The angle was left out.", mistake: "left-one-out", work: ["((1.5 − 1) ÷ (1.5 + 1))² = 0.04"] },
        { value: 82.3, why: "That is what goes into the glass. The question asks for what comes back.", mistake: "stopped-early", work: ["100 − 17.7 = 82.3"] },
      ],
      solution: ["The field lies level, so all of it lies along the surface. Of the magnetic field only the part with the cosine does, and in glass it is n times as large. So n goes together with cos r.", "n cos r = 1.5 × 0.816 = 1.225, and cos i = 0.5.", "Top: 0.5 − 1.225 = −0.725. Bottom: 0.5 + 1.225 = 1.725.", "−0.725 ÷ 1.725 = −0.42. That is the field that comes back.", "The light is its square: 0.177, or 17.7 percent."],
      sense: "Straight on it is 4 percent, and at a grazing angle nearly all. 17.7 lies well in between. The other kind gives only 0.2 here, close to its Brewster's angle of 56°.",
    },
    // The index rises smoothly from 1 to 1.5.
    q5hc25: {
      idea: "surface-shows", level: 2, options: [{ mistake: "rule-of-glass" }, null, { mistake: "waves-as-numbers" }],
      solution: ["Cut the slope into many thin steps. At each one the index jumps a tiny bit, and a tiny wave turns back.", "These waves start at different depths. The deeper ones have a longer way, so they arrive later.", "The slope is many wavelengths deep, so every possible delay is there. For each crest there is a trough that cancels it.", "Almost nothing is left, and the light goes in."],
      sense: "In the other extreme, if the slope is much shorter than a wavelength, all the waves come back in step. Then it is a jump, and 4 percent comes back.",
    },
    // A Pyrex rod in sunflower oil, both with an index of 1.47.
    "1ot7reh": {
      idea: "jump", level: 1, options: [{ mistake: "one-side-only" }, null, { mistake: "one-side-only" }],
      solution: ["You see a clear thing only by the light that turns back or bends at its surface.", "How much turns back goes with the difference of the two sides: (1.47 − 1.47)/(1.47 + 1.47) = 0.", "The bending follows n sin i on both sides. With equal n the angle stays, so nothing bends either.", "The light runs through as if there were only oil. The rod seems to vanish."],
      sense: "In air it is ((1.47 − 1) ÷ (1.47 + 1))² = 0.036, or 3.6 percent, and you see it easily. So the material beside the rod decides as much as the rod.",
    },
    // An aluminum mirror with n₁ = 1.2 and n₂ = 7.3.
    "1lq6pc6": {
      idea: "metal-mirror", level: 1,
      typed: [
        { value: 0.826, why: "You left out n₂. Then aluminum would be nearly as clear as air, and no mirror at all.", mistake: "left-one-out", work: ["(0.2 ÷ 2.2)² = 0.0083"] },
        { value: 8.3, why: "That is what the metal swallows. The question asks for what it sends back.", mistake: "stopped-early", work: ["100 − 91.7 = 8.3"] },
        { value: 84.2, why: "You squared once more. The formula is already built from squares, so it gives the light and not the field.", mistake: "field-for-energy", work: ["0.917² = 0.842"] },
        { value: 95.8, why: "You took the root. That is the share of the field. The question asks for the light.", mistake: "field-for-energy", work: ["√0.917 = 0.958"] },
      ],
      solution: ["For light straight on, R = ((n₁ − 1)² + n₂²)/((n₁ + 1)² + n₂²).", "n₂² = 7.3² = 53.29.", "Top: 0.2² + 53.29 = 53.33. Bottom: 2.2² + 53.29 = 58.13.", "53.33 ÷ 58.13 = 0.917, so 91.7 percent comes back."],
      sense: "An aluminum mirror looks a little gray beside a fresh coat of silver, which sends back about 97 percent. So this fits.",
    },
    // The shine of dry fuchsin crystals.
    f6bzwr: {
      idea: "own-color", level: 1, options: [null, { mistake: "one-color" }, { mistake: "rule-of-glass" }],
      solution: ["In the water the light goes through the dye. Green is swallowed, and red and blue are left: magenta.", "The shine of a crystal is another kind of light. It turned back at the surface and has never been inside.", "Green light fades fastest in the dye, so for green n₂ is very large. And a large n₂ means a strong reflection, as in a metal.", "So the surface sends back mostly green, with a gleam like metal."],
      sense: "The two colors are opposite, magenta and green, just as with thick blue ink and its reddish gleam. What turns back at the surface is missing inside.",
    },
    // Light in water comes up to the surface.
    "1mpzed5": {
      idea: "trapped", level: 1,
      typed: [
        { value: 41.2, why: "That is the angle from the surface. The question counts from straight up.", mistake: "angle-from-surface", work: ["90 − 48.8 = 41.2°"] },
        { value: 53.1, why: "You used the tangent. That is Brewster's angle, where one kind of shaking does not come back.", mistake: "other-shaking", work: ["tan⁻¹ 1.33 = 53.1°"] },
        { value: 0.752, why: "That is the sine of the angle. The sin⁻¹ key turns it into degrees.", mistake: "stopped-early", work: ["1 ÷ 1.33 = 0.752"] },
        { value: 0.851, why: "Your calculator gave radians. Set it to degrees.", mistake: "size-lost", work: ["0.851 × 57.3 = 48.8°"] },
      ],
      solution: ["Along the surface the waves inside and outside must be in step: 1.33 × sin i = sin r.", "The more the light slants inside, the flatter it runs outside. Flatter than the surface itself it cannot run, and there sin r = 1.", "So the limit is sin i = 1 ÷ 1.33 = 0.752.", "sin⁻¹ 0.752 = 48.8°. Beyond that all of it comes back."],
      sense: "For glass, with its larger index, it is 42°, and for diamond 24°. Water, with a smaller one, must lie above both.",
    },
    // How far the field reaches out at 60 degrees.
    z5r2ah: {
      idea: "leak", level: 1,
      typed: [
        { value: 57.5, why: "That is where the brightness is down to 37 percent. The field reaches twice as far.", mistake: "field-for-energy", work: ["115 ÷ 2 = 57.5 nm"] },
        { value: 722, why: "The 2π was left out.", mistake: "left-one-out", work: ["600 ÷ 0.8307 = 722 nm"] },
        { value: 138.4, why: "You did not take the root of 0.69.", mistake: "stopped-early", work: ["600 ÷ (6.283 × 0.69) = 138 nm"] },
        { value: 76.6, why: "You used the wavelength in the glass, 400 nm. The formula counts with the wavelength in air.", mistake: "one-side-only", work: ["600 ÷ 1.5 = 400 nm", "400 ÷ (6.283 × 0.8307) = 76.6 nm"] },
      ],
      solution: ["Outside, the arrow would need the part n sin i along the surface, and that is 1.3 times its whole length. So it cannot travel, it fades.", "How fast it fades: κ = (2π/λ) √(n² sin² i − 1) = (2π/λ) √0.69.", "√0.69 = 0.831. The field is down to 37 percent at 1/κ = λ ÷ (6.283 × 0.831).", "600 ÷ 5.22 = 115 nm."],
      sense: "About a fifth of the wavelength. That is the usual size, and that is why nothing outside may come nearer than about a wavelength.",
    },
    // A second glass block is brought very near.
    "40aee1": {
      idea: "leak", level: 1, options: [{ mistake: "nothing-there" }, null, { mistake: "light-is-a-ball" }],
      solution: ["The light is totally reflected, but the fields must fit together at the surface. So outside there is a field too.", "It cannot travel in air. It fades within a fraction of a wavelength.", "The second block, brought into this skin of field, is a material in which a wave can run again. The field shakes its electrons, and light goes on from there.", "This light is missing in the reflection. The narrower the gap, the more crosses."],
      sense: "Check the two ends. Touching, the two are one block, and all the light goes on. Far away, none does. So in between a part must cross.",
    },
    // A wide gap is made wider by one more depth.
    "1kgfuah": {
      idea: "leak", level: 2, options: [{ mistake: "field-for-energy" }, null, { mistake: "equal-amounts" }],
      solution: ["In a wide gap the field falls by the same share on each stretch. Over one more depth 1/κ it falls to 0.37 of what it was.", "The light that crosses is energy, and energy goes with the square of the field.", "0.37 × 0.37 = 0.14, so 14 percent of it is left.", "In the formula this is the factor e^(−2κd): the 2 comes from squaring."],
      sense: "One more depth would leave 14 percent of the 14, about 2 percent. Never the same amount, always the same share.",
    },
    // A mirror for X-rays.
    pd91va: {
      idea: "trapped", level: 3, options: [{ mistake: "light-is-a-ball" }, { mistake: "light-is-a-ball" }, null],
      solution: ["For X-rays the index of glass and metal is a little below 1. So air has the larger index, and the metal the smaller one.", "Light that comes from the larger index can be trapped: beyond sin i = n all of it comes back. Here that happens on the outside of the metal.", "n is so close to 1 that this angle is nearly 90° from the upright line. So the X-rays must skim the surface.", "In numbers: if n is less than 1 by 0.0002, the limit is √(2 × 0.0002) = 0.02, which is about 1° from the surface."],
      sense: "Straight on the jump is so tiny that almost nothing comes back, and thicker metal changes nothing about the jump. The slant is the only way.",
    },
  },
};
