import type { Random } from "../random";
import { fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, many, num, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "rhythm-changes", habit: "names", name: "Thought the frequency changes at the surface",
    thinking: "In water or glass the crests are closer together, and in air a shorter wavelength means a bluer color and a higher frequency. So it's natural to expect the frequency or the color to change too when light goes in.",
    why: [
      "Think of a gate where people walk from a wide road onto a narrow path. On the path they're slower and closer together. But if 60 people a minute come through the gate, then 60 a minute walk away from it, or else a crowd would pile up there forever.",
      "You know this from the pool. A red swimsuit is just as red under water, even though the wavelength there is a quarter shorter. Your eye responds to the frequency, and that hasn't changed.",
    ],
    fix: "When a wave changes material, keep the frequency. The speed changes, and the wavelength changes along with it.",
    always: "Crossing a surface, the frequency stays. Speed and wavelength change.",
  },
  {
    id: "what-you-notice", habit: "everyday", name: "Took what you notice for what's there",
    thinking: "Sometimes you see the reflection clearly and sometimes not at all. So it seems the reflection itself must have changed, or that something kept the light in. Trusting your eyes like that usually works.",
    why: [
      "Light a candle in a dark room and the whole room glows. Light it outdoors at noon and nobody notices. The candle is the same, and only the light around it has changed.",
      "Hold a black cloth behind a window at noon and you'll see yourself in the glass, just as you do at night. The 8 percent was there all along, but it was drowned by the light coming through.",
    ],
    fix: "Ask two questions: how much comes back, and how much other light arrives along with it? What you notice is how the two compare.",
    always: "Can't see it? Compare it with the light around it.",
  },
  {
    id: "one-side-only", habit: "part", name: "Looked at only one side",
    thinking: "You went by one material alone, like the glass or its index. That works in daily life, because there's nearly always air on the other side. So shine seems to be something the glass has all by itself.",
    why: [
      "Pour water over pebbles from a beach and their gray gloss disappears, though the stones are the same. Put clear glass in oil with the same index and you can't find it anymore.",
      "The electrons on both sides send out waves, and what comes back is whatever is left when the two sides don't match. If they're equal, nothing is left. So only the difference counts.",
    ],
    fix: "Before you say anything about a surface, write down both indexes, the near side and the far side.",
    always: "Every surface has two sides. Write down both indexes.",
  },
  {
    id: "rule-of-glass", habit: "limits", name: "Used the rule for clear, sharp glass",
    thinking: "Clear glass sends back 4 percent of every color, and the rule ((n − 1)/(n + 1))² gives exactly that. It has worked every time, so it made sense to use it here too.",
    why: [
      "The rule needs two things: a surface that's sharp compared to a wave of light, and a material in which light doesn't fade. Without either one it fails. A moth's eye has a gradual surface and sends back almost nothing. In aluminum light fades within a few nanometers, and 92 percent comes back.",
      "You can see it on a thick drop of blue ink. When it dries, it has a reddish shine, and no clear glass does that.",
    ],
    fix: "Check two things first. Is the surface sharp? Is the material clear for this color? If not, you need a different rule.",
    always: "Sharp and clear? Only then does the 4 percent rule hold.",
  },
  {
    id: "waves-as-numbers", habit: "adding", name: "Added waves like plain numbers",
    thinking: "Every layer sends a little back, so it seems you can add it all up, and many layers should send back a lot. Coins and raindrops do work that way, because many small amounts make a big one.",
    why: [
      "When the crest of one wave meets the trough of another, the two can add up to nothing. The small waves from a gradual surface come from many depths, so they arrive with every possible delay, and for each one there's another that cancels it.",
      "Look at a very thin soap film just before it pops. It has two surfaces and both send light back, but the film looks black because the two waves cancel.",
    ],
    fix: "Before you add up waves, ask whether they arrive in step. Many small ones only make a big one if they do.",
    always: "Before you add waves, ask about their timing.",
  },
  {
    id: "field-for-energy", habit: "names", name: "Mixed up the field and the light",
    thinking: "You had a number, and it looked like the answer. But a wave has a field, and it also carries light, which is energy, and the energy goes as the square of the field. Your number belongs to one of them and the question asks about the other. It's an easy mix-up, since we talk about both in the same words.",
    why: [
      "For glass, the field that comes back is 0.2 of the incoming one. If 20 percent of the light came back, windows would be pretty good mirrors. It's really 4 percent, which is 0.2 times 0.2.",
      "Energy goes as the square of the field. A tenth of the field carries only a hundredth of the energy, and when the field is down to 37 percent, 14 percent of the light is left.",
    ],
    fix: "Ask what your number is a share of. The letters b and a are fields. Light, brightness, energy and percent reflected are squares.",
    always: "Percent of the light? Square the field.",
  },
  {
    id: "other-shaking", habit: "names", name: "Used the formula for the other kind of shaking",
    thinking: "There are two formulas with the same letters, and they differ only in where the n goes. At a glance they look alike, and nothing in the numbers warns you when you've picked the wrong one.",
    why: [
      "At 60° on glass, one gives 17.7 percent and the other 0.2 percent. That's the difference between glare and no glare, and polarizing sunglasses depend on it.",
      "Here's a quick test. Light that shakes level with the surface always reflects a little, so its formula, with cos i − n cos r on top, can never be zero for n above 1. The other one can, at Brewster's angle.",
    ],
    fix: "For the level kind, n goes with cos r. For the other kind, n goes with cos i. Use Brewster's angle to test it.",
    always: "Level shaking: n goes with the inside angle r.",
  },
  {
    id: "one-color", habit: "everyday", name: "Gave a thing only one color",
    thinking: "A tomato is red and a leaf is green, so we think of each thing as having one color. Then the shine of a dye should match the dye, and the light that gets through should match the light that comes back. And if a thing suddenly looks different, it seems the material itself must have changed.",
    why: [
      "Gold leaf is yellow when you look at it and greenish when you look through it. Dry blue ink is blue on paper, but a thick drop of it has a reddish shine.",
      "Light can do three things: reflect at the surface, go through, or get absorbed inside. Whatever reflects is missing from the light that goes through, so the two colors tend to be opposites.",
    ],
    fix: "First ask which light reaches your eye: the light that reflected at the surface, or the light that has been inside.",
    always: "Did the light bounce off, or has it been inside? The colors can differ.",
  },
  {
    id: "left-one-out", habit: "part", name: "Left something out",
    thinking: "One thing never got its turn: the bending into the glass, the second surface, the size of the angle, the fading part n₂, or a factor like 2π. The rest was fine, so the result looked finished.",
    why: [
      "Leave out n₂ for aluminum and the formula gives less than 1 percent. Then an aluminum mirror would send back less light than a windowpane.",
      "Or leave out the bending. Light in glass travels at a different angle than outside, so a different part of its field lies along the surface. Every number in the question is there because nature takes it into account.",
    ],
    fix: "Point at each number in the question and say where it went in your calculation.",
    always: "Before you answer, check off every number and every surface.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is right, and you need it along the way. But it answers an earlier question: the sine instead of the angle, one surface instead of two, or what's lost instead of what's left.",
    why: [
      "The size often gives it away. If a sine is 0.75, the angle isn't 0.75 degrees but nearly 49.",
      "Try saying a sentence with your number in it: \"Water traps light at any angle beyond 0.75 degrees.\" Then you could hardly ever see a lamp in a pool from above. That can't be right, so a step is missing.",
    ],
    fix: "Say what your number is, with its unit, and then read the last sentence of the question again.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "wrong-way-round", habit: "direction", name: "Got it the wrong way around",
    thinking: "You had the right rule and the right numbers, but two things traded places: n on the wrong side, a fraction upside down, or a plus where a minus belongs. On paper both ways look equally good.",
    why: [
      "A drawing settles it. When light goes from air into water, it bends toward the line straight out of the surface. If your angle inside is larger than the one outside, the two sides are swapped.",
      "Limits work the same way. From water into air, there's an angle beyond which nothing gets out. From air into water there isn't. If you find one there, your fraction is upside down.",
    ],
    fix: "Say in words first which way it should go: toward the line or away from it, more or less. Then compare.",
    always: "On the slower side, the beam is closer to straight on.",
  },
  {
    id: "equal-amounts", habit: "scaling", name: "Took away equal amounts",
    thinking: "The last step took away a certain amount, so it seems the next one should take the same amount again. Lots of things go down evenly like that: a burning candle, or money you spend each day.",
    why: [
      "Say a mirror sends back 90 percent. If each one took 10 points away, ten in a row would leave nothing. Really 35 percent is left, because the second mirror can only lose a share of what the first one sent on.",
      "The field behind a surface does the same. Every stretch leaves the same share: 37 percent, then 14, then 5. It gets tiny but never quite reaches zero.",
    ],
    fix: "Multiply once for every step. Don't subtract the same amount again.",
    always: "The same share each time, not the same amount.",
  },
  {
    id: "nothing-there", habit: "picture", name: "Thought there's nothing on the other side",
    thinking: "All the light comes back, so it seems there's nothing at all behind the surface. It's even called total reflection, and in a drawing the ray stops right at the line.",
    why: [
      "Take two blocks of plastic and a beam of microwaves. The first block sends the whole beam back. Now bring the second one within a centimeter, still not touching, and part of the wave shows up behind it. It couldn't have crossed the gap if there were nothing in the gap.",
      "The field along the surface has to be the same on both sides. There's a field in the glass, so there must be one outside too. It just can't travel away, and it fades within a fraction of a wavelength.",
    ],
    fix: "Picture a thin layer of field just outside the surface. Anything that reaches into it can take light out.",
    always: "Even in total reflection, a little field reaches outside.",
  },
  {
    id: "light-is-a-ball", habit: "picture", name: "Pictured light as a flying ball",
    thinking: "You pictured light as something that flies. It bounces off walls, slips through things that are thin or full of holes, and gets stuck in whatever stops it. That's all true for balls and bullets.",
    why: [
      "A ball only turns back early if something pushes it. A second glass block near the first doesn't push anything. It gives the field a material where it can travel again, so some light goes on.",
      "A bullet that's stopped stays in the wall. But nearly all the light that silver stops comes back, and the mirror stays cool in the Sun. And for X-rays, a meter of glass is no better as a mirror than a millimeter. What sends waves back is the jump at the surface, not the thickness behind it.",
    ],
    fix: "Ask what the electrons at the surface do and whether the waves can stay in step. Forget walls and bullets.",
    always: "Waves reflect at a jump, not at a thick wall. Stopped doesn't mean absorbed.",
  },
  {
    id: "angle-from-surface", habit: "viewpoint", name: "Measured the angle from the surface",
    thinking: "The angle between a beam and the surface is the one you can see, so it's natural to use it. But these formulas count from the line straight out of the surface, and a question may give you either one.",
    why: [
      "The two angles add up to 90°. At 45° they're the same, so a problem with 45° never shows you the difference. But for a beam that skims the surface, one is near 0 and the other near 90.",
      "Test it with Snell's law. Light that comes straight on doesn't bend, so sin i has to be 0 there. That only works if you count i from the line straight out of the surface.",
    ],
    fix: "First draw the line straight out of the surface. If the angle was given from the surface, take 90° minus that angle.",
    always: "Draw the line straight out of the surface, and count from it.",
  },
  {
    id: "size-lost", habit: "units", name: "Lost the size of a number",
    thinking: "Your rule was right, but a factor got lost on the way: nanometers for micrometers, radians for degrees, percent for a share, or a power of ten. You can't see or hold things this small, so nothing feels wrong.",
    why: [
      "A percent is a hundredth. A share of 0.04 is 4 percent, like a window, but a share of 0.4 is 40 percent, nearly half a mirror.",
      "The field outside a glass surface reaches a fraction of a wavelength. If you get a millimeter for light, or the size of an atom for a microwave, a unit has slipped.",
    ],
    fix: "Write the unit on every line and compare the result with something you know: visible light is 400 to 700 nm.",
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
    id: "in-step", name: "Waves stay in step along the surface",
    spot: "Light or some other wave goes from one material into another, and you want its angle, its wavelength or its color afterward.",
    teach: [
      "A marching band crosses a field and comes at a slant to a strip of mud. In the mud everyone takes shorter steps, but the drum keeps the same beat for all of them. So if a row is going to stay in one piece, it has to turn a little as it enters. Nobody gives an order to turn. It just follows from keeping the beat and keeping the rows together.",
      "The beat is the frequency. It can't change at a surface, because every crest that arrives sends one crest on. The shorter steps are the shorter wavelength, λ/n.",
      "Now stand on the surface and watch the crests run past your feet. Your left foot is in the air and your right foot is in the glass, and both have to meet the same crests at the same places. Along the surface, the crests are λ/sin i apart on one side and (λ/n)/sin r apart on the other. Set those equal and you get sin i = n sin r, which is Snell's law.",
      "The reflected wave is on the same side as the incoming one, so its wavelength is the same. If it also has to stay in step along the surface, its angle must be the same too, and that's the law of mirrors.",
    ],
    see: {
      demo: { module: "refraction", params: { angle: 60, index1: 1, index2: 1.5 }, sliders: ["angle", "index1", "index2"] },
      guess: "At 60° the beam goes on at 35.3° in the glass. Now change the top material to water, 1.33, and leave the glass as it is. Will the beam bend more, less, or the same? And what if both are 1.5?",
      saw: "It bends less, and goes on at 50.2°, because water and glass are more alike than air and glass. With 1.5 on both sides it goes straight through at 60°. Light only bends when the two sides are different.",
    },
    plan: [
      "Keep the frequency, because it's the same on both sides.",
      "In a material with index n, the wavelength is the one in empty space divided by n.",
      "Draw the line straight out of the surface and count both angles from it.",
      "Use n sin i on one side = n sin r on the other. Then check that the beam is closer to that line where the index is higher.",
    ],
    say: {
      ask: "Why does light bend when it enters water at a slant? Does the water pull it down?",
      points: ["Nothing pulls on it", "The wave is slower in water, so its crests are closer together", "Along the surface, the crests of both waves have to match up", "They only match if the wave turns"],
      model: "Nothing pulls on the light. The wave is slower in water, so its crests are closer together. But along the surface, every crest in the air has to meet its own crest in the water, or the two waves would come apart. Crests that are closer together can only line up with the wider ones if they lie at a different slant. So the wave turns, and the light goes in a new direction. A row of marchers walking into mud at a slant turns for the same reason.",
    },
    step: "Keeping in step",
    before: { lesson: "least-time", what: "Snell's law, found there from the path that takes the least time" },
    make: oneOf({
      1: [
        (r) => {
          const [what, n] = r.pick(CLEAR), [color, l] = r.pick([["Violet", 410], ["Blue", 460], ["Green", 530], ["Yellow", 580], ["Orange", 610], ["Red", 650], ["Deep red", 700]] as const), f = round(299.8 / l * 1000, 3), ask = r.chance(0.4);
          return ask ? calc(r, {
            question: `${color} light shakes ${num(f)} million million times a second in air. How many million million times a second does it shake in ${what}, where n is ${n}?`,
            value: f, unit: "", hint: "If this many crests arrive at the surface each second, how many go on?", why: "Every crest that arrives at the surface sends one crest on, so the frequency stays the same.",
            wrong: [[f / n, "rhythm-changes", "The wave gets slower, but its frequency doesn't change, or crests would pile up at the surface.", `${num(f)} ÷ ${n} = ${num(f / n)}`], [f * n, "rhythm-changes", "The crests are closer together, but they also move more slowly, so just as many pass each second.", `${num(f)} × ${n} = ${num(f * n)}`], [l / n, "stopped-early", "That's its wavelength there, in nanometers. The question asks how often it shakes.", `${l} ÷ ${n} = ${num(l / n)} nm`]],
            solution: ["The incoming wave shakes the electrons at the surface, and they shake exactly as fast as it does.", "Those electrons make the wave that goes on, so it has the same frequency.", `It stays at ${num(f)} million million times a second.`],
            sense: `So the light keeps its color. Its wavelength does change, to ${num(l / n)} nm.`,
            proof: () => { const speed = 299.8 / n, wave = l / n; return (speed / wave) * 1000; },
          }) : calc(r, {
            question: `${color} light has a wavelength of ${l} nm in air. What is its wavelength in ${what}, where n is ${n}?`,
            value: l / n, unit: "nm", hint: "It shakes as fast as before, but it moves n times slower.", why: `The wave is ${n} times slower but shakes just as fast, so ${l} ÷ ${n} = ${num(l / n)} nm.`,
            wrong: [[l * n, "wrong-way-round", "The wave gets slower, so it covers less distance in each cycle, not more.", `${l} × ${n} = ${num(l * n)} nm`], [l, "rhythm-changes", "The frequency stays the same, but the wavelength doesn't, because the wave is slower now."], [l / (n * n), "rhythm-changes", "You divided by n twice, as if the frequency had changed as well as the speed. Only the speed has.", `${l} ÷ ${n} ÷ ${n} = ${num(l / n / n)} nm`]],
            solution: ["The frequency is the same on both sides.", `In ${what} the crests move at c/${n}, so in one cycle they get only 1/${n} as far.`, `${l} ÷ ${n} = ${num(l / n)} nm.`],
            sense: "It's shorter than before, but the color stays the same, because your eye responds to the frequency.",
            proof: () => { const swing = l / 299.8; return (299.8 / n) * swing; },
          });
        },
        (r) => {
          const a = r.pick([10, 15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75, 80]), [beam, mirror] = r.pick([["A laser beam", "a mirror"], ["Sunlight", "a calm lake"], ["The beam of a lighthouse", "the flat sea"], ["A flashlight beam", "a sheet of glass on a table"], ["A radar beam", "a flat metal roof"]] as const), i = 90 - a, turn = r.chance(0.5), v = turn ? 2 * a : 2 * i;
          return calc(r, {
            question: turn ? `${beam} hits ${mirror} at an angle of ${a}° to the surface, and part of it is reflected. By how many degrees has the reflected part changed direction?` : `${beam} hits ${mirror} at an angle of ${a}° to the surface. How large is the angle between the incoming beam and the reflected beam?`,
            value: v, unit: "°", hint: "It leaves at the same angle on the other side. Make a small drawing.", why: turn ? `Without the surface it would keep going ${a}° downward. Now it goes ${a}° upward, so it has turned by ${a} + ${a} = ${v}°.` : `Measured from straight on, that's 90 − ${a} = ${i}° on each side, and ${i} + ${i} = ${v}°.`,
            wrong: [[180 - v, "angle-from-surface", turn ? "That's the angle between the two beams. The change of direction is 180° minus that." : `You used the ${a}° from the surface. The angle between the beams is twice the angle from straight on.`, turn ? `2 × ${i} = ${2 * i}` : `2 × ${a} = ${2 * a}`], [v / 2, "stopped-early", "That's only half of it. The beam comes in at an angle and leaves at the same angle on the other side.", `${num(v / 2)}°`], [turn ? 90 + a : i / 2, "wrong-way-round", "Make a drawing: put in the surface and the line straight out of it, then add both beams."]],
            solution: [`The reflected beam has to stay in step along the surface, and its wavelength is the same. So it leaves at the same angle, ${a}° from the surface, on the other side.`, turn ? `Going from ${a}° downward to ${a}° upward, it turns by ${a} + ${a} = ${v}°.` : `Measured from straight on, both beams are at 90 − ${a} = ${i}°.`, ...(turn ? [] : [`They're on opposite sides of that line, so the angle between them is ${i} + ${i} = ${v}°.`])],
            sense: turn ? "A beam that skims the surface hardly turns, and one that comes straight on turns by 180°. This is somewhere in between." : "Straight on, the two beams would lie on top of each other. The more the beam skims the surface, the farther apart they are.",
            proof: () => { const [x, y] = [cos(a), -sin(a)], [u, w] = [x, -y], between = Math.acos(x * u + y * w) / DEG; return turn ? between : 180 - between; },
          });
        },
      ],
      2: [
        (r) => {
          const [what, m] = r.pick(CLEAR), out = r.chance(0.35), limit = arcsin(1 / m), i = out ? 5 * r.int(2, Math.floor((limit - 3) / 5)) : 5 * r.int(5, 16), a = out ? m : 1, b = out ? 1 : m, v = bend(a, b, i), given = r.chance(0.35);
          if (!Number.isFinite(v)) return null;
          return calc(r, {
            question: `${r.pick(["A beam", "A thin beam", "A ray of light"])} goes ${out ? `from ${what} (n = ${m}) into air` : `from air into ${what} (n = ${m})`}. ${given ? `It makes an angle of ${90 - i}° with the surface. At what angle does it go on, measured from straight on?` : `It comes in at ${i}° from straight on. At what angle does it go on, measured the same way?`}`,
            value: v, unit: "°", hint: `n sin i is the same on both sides.${given ? " Start with the angle from straight on, which is 90° minus the one you were given." : ""}`, why: `${num(a)} × sin ${i}° = ${num(b)} × sin r, so sin r = ${num(sin(v))} and r = ${num(v)}°.`,
            wrong: [[bend(b, a, i), "wrong-way-round", out ? "Going into air, the beam bends away from the line straight out of the surface. You bent it toward the line." : "Where the index is higher, the beam bends toward the line straight out of the surface. You bent it away.", `sin r = ${num(b / a)} × ${num(sin(i))} = ${num((b / a) * sin(i))}, so r = ${num(bend(b, a, i))}°`], [i, "left-one-out", "You left out the bending. The two sides have different indexes, and this beam doesn't come straight on."], [90 - v, "angle-from-surface", "That's the angle from the surface. Count from the line straight out of it.", `90 − ${num(v)} = ${num(90 - v)}°`], [bend(a, b, 90 - i), "angle-from-surface", "You put the angle from the surface into the formula.", `sin r = ${num(a / b, 4)} × sin ${90 - i}° = ${num((a / b) * sin(90 - i))}, so r = ${num(bend(a, b, 90 - i))}°`]],
            solution: [...(given ? [`Measured from straight on, the beam is at 90 − ${90 - i} = ${i}°.`] : []), "Along the surface both waves have to stay in step, so n sin i is the same on both sides.", `Here ${num(a)} × sin ${i}° = ${num(a * sin(i))}.`, `So sin r = ${num(a * sin(i))} ÷ ${num(b)} = ${num(sin(v))}, and r = ${num(v)}°.`],
            sense: out ? `That's larger than the ${i}° inside, as it should be when light goes out into air.` : `That's smaller than the ${i}° outside, as it should be where the index is higher.`,
            proof: () => quickest(a, b, i),
          });
        },
        (r) => {
          const [what, n] = r.pick(CLEAR.filter((x) => x[1] < 1.8)), l = r.pick([450, 500, 520, 550, 600, 633, 650]), i = r.pick([20, 25, 30, 35, 40, 45, 50, 60, 70]), v = l / sin(i);
          return calc(r, {
            question: `Light with a wavelength of ${l} nm in air hits ${what}, n = ${n}, at ${i}° from straight on. Move along the surface, just inside the ${what.split(" ").at(-1)}. How far apart are the crests you meet, in nanometers?`,
            value: v, unit: "nm", hint: "Along the surface both sides are in step. So work it out on the side where you know everything.", why: `Outside, the crests are ${l} ÷ sin ${i}° = ${num(v)} nm apart along the surface, and inside they have to be the same ones.`,
            wrong: [[v / n, "rhythm-changes", "The wavelength is shorter inside, but the wave has also turned. Along the surface the crests are exactly as far apart as they are outside.", `${num(v)} ÷ ${n} = ${num(v / n)} nm`], [l * sin(i), "wrong-way-round", "Moving at a slant, you meet crests less often than going straight across them. So they have to be farther apart than the wavelength.", `${l} × ${num(sin(i))} = ${num(l * sin(i))} nm`], [l / n, "stopped-early", "That's the wavelength inside, going straight across the crests. But you're moving along the surface.", `${l} ÷ ${n} = ${num(l / n)} nm`], [l, "left-one-out", "That would be right if you went straight across the crests, but you're moving at a slant to them."]],
            solution: ["The waves on both sides have to stay in step at every point of the surface, so the crests are the same distance apart along it.", `Outside, the part of the arrow k along the surface is k sin ${i}°. That's shorter than k, so along the surface the crests are farther apart: λ ÷ sin ${i}°.`, `${l} ÷ ${num(sin(i))} = ${num(v)} nm, both outside and inside.`],
            sense: "It's more than the wavelength, as it has to be at a slant. If the light came straight on, a crest would hit the whole surface at once.",
            proof: () => { const t = bend(1, n, i); return l / n / sin(t); },
          });
        },
      ],
      3: [
        (r) => {
          const [first, last, a, z] = r.pick([["a sheet of plastic, n = 1.59,", "water", 1.59, 1.33], ["the glass wall of an aquarium, n = 1.52,", "water", 1.52, 1.33], ["a layer of oil, n = 1.47,", "water", 1.47, 1.33], ["a film of water, n = 1.33,", "a pane of glass with n = 1.52", 1.33, 1.52], ["a coat of varnish, n = 1.5,", "a sapphire with n = 1.77", 1.5, 1.77], ["a thin layer of tears, n = 1.34,", "a contact lens with n = 1.42", 1.34, 1.42]] as const), i = r.pick([25, 30, 35, 40, 45, 50, 55, 60, 65, 70]), v = bend(1, z, i), mid = bend(1, a, i);
          return calc(r, {
            question: `Light in air hits ${first} at ${i}° from straight on. It goes through and on into ${last === "water" ? "water, n = 1.33" : last}. All the surfaces are flat and parallel. At what angle does it travel in the last material?`,
            value: v, unit: "°", hint: "n sin i is the same in every layer. So what does the middle layer change?", why: `n sin i stays ${num(sin(i))} in all three materials, so in the last one sin r = ${num(sin(i))} ÷ ${z} = ${num(sin(v))}.`,
            wrong: [[mid, "stopped-early", "That's the angle in the middle layer. From there the light goes on into the last material.", `sin r = ${num(sin(i))} ÷ ${a} = ${num(sin(mid))}, so r = ${num(mid)}°`], [arcsin(sin(i) / (a * z)), "one-side-only", "You divided by both indexes. But at the second surface the light comes from the middle layer, not from air.", `sin r = ${num(sin(i))} ÷ ${a} ÷ ${z} = ${num(sin(i) / a / z)}, so r = ${num(arcsin(sin(i) / a / z))}°`], [arcsin((sin(i) * z) / a), "wrong-way-round", "At the second surface, the two indexes traded places.", `sin r = ${num(sin(i))} × ${z} ÷ ${a} = ${num((sin(i) * z) / a)}, so r = ${num(arcsin((sin(i) * z) / a))}°`], [i, "left-one-out", "You left out the bending. The last material isn't air."]],
            solution: [`In air, n sin i is 1 × sin ${i}° = ${num(sin(i))}.`, `In the middle layer it's the same: ${a} × sin r = ${num(sin(i))}, which gives ${num(mid)}°.`, `And it's the same again in the last material: ${z} × sin r = ${num(sin(i))}, so sin r = ${num(sin(v))}.`, `r = ${num(v)}°. The middle layer has dropped out.`],
            sense: "You'd get the same angle without the middle layer. A flat layer shifts a beam sideways a little, but it doesn't change where the beam ends up pointing.",
            proof: () => quickest(a, z, quickest(1, a, i)),
          });
        },
        (r) => {
          const [story, v1, v2, i] = r.pick([["Sound in air, at 340 m/s, hits the flat surface of a lake, where it travels at 1,480 m/s", 340, 1480, r.pick([4, 5, 6, 7, 8, 9, 10, 11, 12])], ["Ripples travel at 30 cm/s in deep water and come to a straight step, where it gets shallow and they slow down to 20 cm/s", 30, 20, r.pick([20, 30, 40, 45, 50, 60, 70])], ["Ocean waves travel at 12 m/s and reach the straight edge of a shelf, where they slow down to 7 m/s", 12, 7, r.pick([20, 30, 40, 45, 50, 60, 70])], ["The slower kind of earthquake wave travels up from hard rock, at 5 km/s, into soft rock, at 3 km/s", 5, 3, r.pick([20, 25, 30, 35, 40, 50, 60])], ["Sound in cold air, at 330 m/s, goes up into a warm layer, where it travels at 350 m/s", 330, 350, r.pick([20, 30, 40, 45, 50, 55, 60, 65])]] as const), v = arcsin((sin(i) * v2) / v1), one = /^(Sound|The slow)/.test(story);
          if (!Number.isFinite(v)) return null;
          return calc(r, {
            question: `${story}. ${one ? "It arrives" : "They arrive"} at ${i}° from straight on. At what angle ${one ? "does it" : "do they"} go on, measured the same way?`,
            value: v, unit: "°", hint: "Any wave has to stay in step along a surface. Faster means longer waves, so sin r ÷ sin i is the ratio of the speeds.", why: `sin r = sin ${i}° × ${num(v2)} ÷ ${num(v1)} = ${num(sin(v))}, so r = ${num(v)}°.`,
            wrong: [[arcsin((sin(i) * v1) / v2), "wrong-way-round", v2 > v1 ? "Where the wave is faster, it bends away from the line straight out of the surface. You bent it toward the line." : "Where the wave is slower, it bends toward the line straight out of the surface. You bent it away.", `sin r = sin ${i}° × ${num(v1)} ÷ ${num(v2)} = ${num((sin(i) * v1) / v2)}, so r = ${num(arcsin((sin(i) * v1) / v2))}°`], [i, "left-one-out", "The speeds are different, so the wave has to turn."], [90 - v, "angle-from-surface", "That's the angle from the surface. Count from the line straight out of it.", `90 − ${num(v)} = ${num(90 - v)}°`]],
            solution: ["Nothing here is special to light. The waves on both sides have to stay in step along the surface, and they have the same frequency.", `A faster wave has a longer wavelength in the same proportion, so sin r ÷ sin i = ${num(v2)} ÷ ${num(v1)} = ${num(v2 / v1)}.`, `sin r = ${num(sin(i))} × ${num(v2 / v1)} = ${num(sin(v))}, and r = ${num(v)}°.`],
            sense: v2 > v1 ? "It's faster on the far side, so it bends away from the line, like light coming out of water." : "It's slower on the far side, so it bends toward the line, like light going into water. That's why ocean waves turn and come in almost straight onto a beach.",
            proof: () => quickest(1 / v1, 1 / v2, i),
          });
        },
        (r) => {
          const [what, n] = r.pick(CLEAR.filter((x) => x[1] < 1.8)), l = r.pick([400, 450, 500, 550, 600, 650]), i = r.pick([30, 40, 45, 50, 60, 70]), k0 = (2 * Math.PI * 1000) / l, v = k0 * Math.sqrt(n * n - sin(i) ** 2);
          return calc(r, {
            question: `Light with a wavelength of ${l} nm in air hits ${what}, n = ${n}, at ${i}° from straight on. In air its arrow k is ${num(k0, 4)} radians per micrometer long. Inside, how many radians does the wave turn through for each micrometer straight inward?`,
            value: v, unit: "per µm", hint: "Inside, the arrow is n times as long, but its part along the surface hasn't changed. Pythagoras gives you the part straight inward.", why: `The arrow inside is ${num(n * k0, 4)} long, and ${num(k0 * sin(i), 4)} of that is along the surface. √(${num(n * k0, 4)}² − ${num(k0 * sin(i), 4)}²) = ${num(v)}.`,
            wrong: [[n * k0, "stopped-early", "That's the whole arrow inside. Only part of it points straight inward.", `${n} × ${num(k0, 4)} = ${num(n * k0)}`], [n * k0 * cos(i), "left-one-out", "You used the angle outside. Inside, the wave has turned closer to straight on.", `${num(n * k0)} × cos ${i}° = ${num(n * k0 * cos(i))}`], [k0 * cos(i), "one-side-only", "That's the inward part of the arrow in air.", `${num(k0)} × cos ${i}° = ${num(k0 * cos(i))}`], [Math.sqrt((n * k0) ** 2 + (k0 * sin(i)) ** 2), "wrong-way-round", "The squares of the two parts add up to the square of the whole arrow. So to get one part you subtract, not add."]],
            solution: [`The part of the arrow along the surface is ${num(k0, 4)} × sin ${i}° = ${num(k0 * sin(i), 4)}, both outside and inside.`, `Inside, the whole arrow is n times as long: ${n} × ${num(k0, 4)} = ${num(n * k0, 4)}.`, `Pythagoras: ${num(n * k0, 4)}² − ${num(k0 * sin(i), 4)}² = ${num(v * v, 4)}.`, `The square root is ${num(v)} radians per micrometer.`],
            sense: `It's a little less than the whole arrow, ${num(n * k0)}, because the wave now travels nearly straight inward.`,
            proof: () => n * k0 * cos(quickest(1, n, i)),
          });
        },
      ],
    }),
  },
  {
    id: "jump", name: "The jump decides how much comes back",
    spot: "Light falls straight onto the surface between two clear materials, and you want to know how much comes back or goes on.",
    teach: [
      "Tie a rope to a thicker one and give it a jerk. When the jerk reaches the knot, part of it comes back. If the second rope is just like the first, nothing comes back, as if there were no knot. If it's very heavy, nearly everything comes back, upside down. The knot itself doesn't do anything. All that counts is how different the two ropes are.",
      "For light, the two indexes play the part of the two ropes. The fields have to fit together at the surface, and that takes a reflected wave of size (near − far)/(near + far). From air into glass it's (1 − 1.5)/(1 + 1.5) = −0.2. The minus sign means it's upside down.",
      "That's the field. The light is energy, and energy goes as the square of the field: 0.2 × 0.2 = 0.04, or 4 percent. Going out of the glass, the field is +0.2, and again 4 percent comes back. So a windowpane reflects twice, once at each surface.",
      "Try the extremes. Between two equal materials you get zero, so a glass rod disappears in oil with the same index. From air into diamond, at 2.42, the jump is big and 17 percent comes back, which is part of why diamonds sparkle.",
    ],
    see: {
      demo: { plot: "fresnel" },
      guess: "Look at the left edge, where light comes straight on. For n = 1.5 it says 4.0 percent. There the jump is 0.5, from 1 to 1.5. Now make the jump twice as big, with n = 2. Will 8 percent come back?",
      saw: "It's 11.1 percent, almost three times as much. For small jumps the reflection grows as the square of the jump. At n = 2.4, close to diamond, it's 17 percent, and at 1.1 it's only 0.2.",
    },
    plan: [
      "Write down the index on the near side and on the far side.",
      "The field that comes back is (near − far)/(near + far).",
      "Square it to get the light, and multiply by 100 for percent.",
      "Count the surfaces. Each one takes its share of whatever reaches it.",
    ],
    say: {
      ask: "Why is a clean glass so hard to see under water in the sink, when you can see it easily on the table?",
      points: ["You see a clear thing by the light that its surface reflects or bends", "That depends on how different the two indexes are", "Glass and air are very different, but glass and water only a little", "So under water almost nothing comes back"],
      model: "A clear glass has no color, so I only see it by the light that its surface reflects or bends. How much that is depends on how different the two sides are. Between air and glass the index jumps from 1 to 1.5, and 4 percent comes back. Between water and glass it only goes from 1.33 to 1.5, and less than half a percent comes back. So under water the glass almost disappears.",
    },
    step: "How much comes back",
    before: { lesson: "polarization", what: "the same 4 percent, found there by counting energy" },
    make: oneOf({
      1: [
        (r) => {
          const [what, n0] = r.pick(CLEAR), n = r.chance(0.4) ? n0 : round(1.3 + 0.02 * r.int(0, 68), 3), name = n === n0 ? what : clearThing(r, n), b = (n - 1) / (n + 1), v = 100 * b * b;
          return calc(r, {
            question: `Light in air falls straight onto ${name} with an index of ${n}. What percent of it comes back from the surface?`,
            value: v, unit: "%", hint: "Work out (n − 1)/(n + 1) first. That's the field, so then square it.", why: `(${n} − 1) ÷ (${n} + 1) = ${num(b)}, and squared that's ${num(b * b)}.`,
            wrong: [[100 * b, "field-for-energy", "That's the share of the field. The light goes as its square.", `${num(n - 1)} ÷ ${num(n + 1)} = ${num(b)}`], [100 * (1 - b * b), "stopped-early", "That's what goes on into the material. The question asks for what comes back.", `100 − ${num(v)} = ${num(100 - v)}`], [100 * (n - 1) ** 2, "left-one-out", "You left out the bottom of the fraction.", `(${n} − 1)² = ${num((n - 1) ** 2)}`], [v / 100, "size-lost", "That's the share. As a percentage it's a hundred times as large."]],
            solution: [`The field that comes back is (1 − ${n}) ÷ (1 + ${n}) = −${num(b)} of the incoming one.`, `The light goes as the square of the field: ${num(b)}² = ${num(b * b)}.`, `That's ${num(v)} percent. The minus sign means the wave comes back upside down.`],
            sense: n > 2 ? "That's much more than the 4 percent of glass, and it's part of why diamonds and other stones with a large index sparkle." : n > 1.65 ? "It's more than the 4 percent of window glass, because the jump is bigger." : "Window glass sends back about 4 percent and water 2, so this fits.",
            proof: () => 100 * byEnergy(n),
          });
        },
        (r) => {
          const [a, na, b, nb] = r.pick([["air", 1, "water", 1.33], ["water", 1.33, "air", 1], ["air", 1, "glass", 1.52], ["glass", 1.52, "air", 1], ["water", 1.33, "glass", 1.52], ["glass", 1.52, "water", 1.33], ["glass", 1.52, "diamond", 2.42], ["diamond", 2.42, "water", 1.33], ["oil", 1.47, "air", 1], ["ice", 1.31, "water", 1.33]] as const), flipped = "It comes back upside down", same = "It comes back right side up", down = nb > na;
          return told(
            `A light wave in ${a}, n = ${na}, falls straight onto ${b}, n = ${nb}. Follow a crest of the electric field. How does it come back?`,
            down ? [flipped, `The far side has the larger index, so (${na} − ${nb}) is negative, and that flips the field.`] : [same, `The far side has the smaller index, so (${na} − ${nb}) is positive, and a crest stays a crest.`],
            [down ? [same, "That happens when the far side has the smaller index. Here it has the larger one.", "wrong-way-round"] : [flipped, "That happens when the light goes toward the larger index. Here it comes from the larger one.", "wrong-way-round"], ["It doesn't come back at all, since both are clear", "Clear only means that no light is absorbed. Part of it still reflects wherever the index jumps.", "one-side-only"]],
            [`The field that comes back is (near − far)/(near + far) = (${na} − ${nb}) ÷ (${na} + ${nb}).`, `The top is ${num(na - nb)}, which is ${down ? "below" : "above"} zero.`, down ? "So the field comes back flipped, and a crest returns as a trough." : "So a crest comes back as a crest."],
            "In a soap film, the wave that reflects from the front is flipped and the one from the back isn't. That's why a very thin film looks black.",
            () => (solve((x) => 1 - x - (nb / na) * (1 + x), -0.999, 1) < 0 ? flipped : same),
          );
        },
      ],
      2: [
        (r) => {
          const [a, na, b, nb] = r.pick([["water", 1.33, "window glass", 1.52], ["water", 1.33, "diamond", 2.42], ["water", 1.33, "sapphire", 1.77], ["window glass", 1.52, "diamond", 2.42], ["oil", 1.47, "heavy glass", 1.8], ["oil", 1.47, "diamond", 2.42], ["heavy glass", 1.7, "water", 1.33], ["alcohol", 1.36, "ruby", 1.76], ["glue", 1.55, "heavy glass", 1.85], ["window glass", 1.52, "sapphire", 1.77], ["diamond", 2.42, "water", 1.33], ["water", 1.33, "clear plastic", 1.59]] as const), f = Math.abs(na - nb) / (na + nb), v = 100 * f * f, alone = 100 * straight(1, nb === 1.33 ? na : nb), power = r.pick([10, 20, 50, 100, 200, 500]), watts = r.chance(0.5);
          return calc(r, {
            question: `Light in ${a}, n = ${na}, falls straight onto ${b}, n = ${nb}. ${watts ? `The beam carries ${power} milliwatts. How many milliwatts come back?` : "What percent of it comes back?"}`,
            value: watts ? (v / 100) * power : v, unit: watts ? "mW" : "%", hint: "Compare the index on one side with the other: (near − far)/(near + far). Then square it.", why: `(${num(Math.max(na, nb))} − ${num(Math.min(na, nb))}) ÷ (${na} + ${nb}) = ${num(f)}, and squared that's ${num(f * f)}${watts ? `, times ${power} mW` : ""}.`,
            wrong: ([[alone, "one-side-only", `That's the value with air in place of the ${nb === 1.33 ? b : a}. What counts is the difference between the two materials that really meet here.`], [100 * f, "field-for-energy", "That's the share of the field. Square it to get the light.", `${num(Math.abs(na - nb))} ÷ ${num(na + nb)} = ${num(f)}`], [100 * (na - nb) ** 2, "left-one-out", "You left out the bottom of the fraction.", `${num(Math.abs(na - nb))}² = ${num((na - nb) ** 2)}`], [100 - v, "stopped-early", "That's what goes on. The question asks for what comes back."], watts ? [(100 * v) / power, "stopped-early", "That's the share in percent. The question asks for milliwatts."] : [v / 100, "size-lost", "That's the share. As a percentage it's a hundred times as large."]] as [number, string, string, string?][]).map(([x, m, w, k]) => [watts ? (x / 100) * power : x, m, w, ...(k ? [k] : []), ...(k && watts ? [`${num(x / 100)} × ${power} = ${num((x / 100) * power)} mW`] : [])] as [number, string, string, ...string[]]),
            solution: [`Both sides count: ${num(Math.max(na, nb))} − ${num(Math.min(na, nb))} = ${num(Math.abs(na - nb))}, and ${na} + ${nb} = ${num(na + nb)}.`, `The field that comes back is ${num(Math.abs(na - nb))} ÷ ${num(na + nb)} = ${num(f)} of the incoming one.`, `The light is the square of that: ${num(f * f)}, or ${num(v)} percent.`, ...(watts ? [`Of ${power} mW, that's ${num((v / 100) * power)} mW.`] : [])],
            sense: `With air in place of the ${nb === 1.33 ? b : a}, it would be ${num(alone)} percent. ${v < alone ? "Here it's less, because the two sides are more alike." : "Here the jump is bigger."}`,
            proof: () => byEnergy(nb / na) * (watts ? power : 100),
          });
        },
        (r) => {
          const [what, n, k, clear] = r.pick([["A window with two panes", 1.52, 4, "glass"], ["A window with three panes", 1.52, 6, "glass"], ["A camera lens made of 5 separate glass lenses", 1.6, 10, "glass"], ["An old telescope with 4 separate lenses", 1.55, 8, "glass"], ["A stack of 5 plastic sheets with air between them", 1.49, 10, "plastic"], ["A microscope with 6 separate lenses", 1.65, 12, "glass"], ["A pair of goggles worn over a pair of glasses", 1.55, 4, "plastic"], ["A showcase with a single pane", 1.52, 2, "glass"]] as const), R = straight(1, n), v = 100 * (1 - R) ** k, lost = r.chance(0.4);
          return calc(r, {
            question: `${what} has no coating. Its ${clear} has an index of ${n} and absorbs nothing. Light comes in straight on and has to pass ${k === 2 ? "both" : `all ${k}`} surfaces. Ignore light that bounces back and forth between them. What percent ${lost ? "is missing at the end" : "gets through"}?`,
            value: lost ? 100 - v : v, unit: "%", hint: "Every surface passes on the same share of whatever reaches it.", why: `Each surface sends back ${num(100 * R)} percent and passes on ${num(1 - R, 4)}. After ${k} of them, ${num((1 - R) ** k)} is left.`,
            wrong: [[lost ? 100 - 100 * (1 - R) ** (k / 2) : 100 * (1 - R) ** (k / 2), "left-one-out", "Every pane or lens has two surfaces, a front and a back. You counted only one."], [lost ? 100 * k * R : 100 - 100 * k * R, "equal-amounts", "You took off the same amount each time. But a surface can only send back a share of the light that still reaches it.", `${k} × ${num(100 * R)} = ${num(100 * k * R)}`, ...(lost ? [] : [`100 − ${num(100 * k * R)} = ${num(100 - 100 * k * R)}`])], [lost ? 100 * R : 100 - 100 * R, "left-one-out", `That's for one surface, but the light meets ${k} of them.`], [lost ? 100 - 100 * (1 - Math.sqrt(R)) ** k : 100 * (1 - Math.sqrt(R)) ** k, "field-for-energy", "You used the share of the field at each surface. The light goes as its square."], [lost ? v : 100 - v, "stopped-early", lost ? "That's what gets through. The question asks for what's missing." : "That's what's missing. The question asks for what gets through."]],
            solution: [`One surface sends back ((${n} − 1) ÷ (${n} + 1))² = ${num(R)}, and passes on ${num(1 - R, 4)}.`, `For ${k} surfaces in a row, multiply ${num(1 - R, 4)} by itself, ${k} factors in all: ${num((1 - R) ** k)}.`, lost ? `So ${num(v)} percent gets through and ${num(100 - v)} percent is missing.` : `That's ${num(v)} percent.`],
            sense: k > 7 ? "At least about a third of the light is lost. That's why lenses in good cameras are coated." : "Each surface takes about 4 or 5 percent. Coming out of the glass costs as much as going in.",
            proof: () => { let left = 1; for (let s = 0; s < k; s++) left -= left * byEnergy(s % 2 ? 1 / n : n); return lost ? 100 - 100 * left : 100 * left; },
          });
        },
      ],
      3: [
        (r) => {
          const n = r.pick([1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.9, 2, 2.1, 2.2, 2.42, 2.65]), R = round(100 * straight(1, n), 4), b = Math.sqrt(R / 100), thing = r.pick(["An unknown clear stone", "A gem found in an old ring", "A crystal from a lab", "A clear coating"]);
          return calc(r, {
            question: `${thing} sends back ${num(R, 4)} percent of the light that falls straight onto it from air. What is its index?`,
            value: n, unit: "", hint: "Work backward: turn the percent into a share, take the square root, and then solve (n − 1)/(n + 1) = that number.", why: `The square root of ${num(R / 100, 4)} is ${num(b, 4)}, and n = (1 + ${num(b, 4)}) ÷ (1 − ${num(b, 4)}) = ${num(n)}.`,
            wrong: [[(1 + R / 100) / (1 - R / 100), "field-for-energy", "You forgot the square root. The percent of light is the square of what's in the formula.", `(1 + ${num(R / 100, 4)}) ÷ (1 − ${num(R / 100, 4)}) = ${num((1 + R / 100) / (1 - R / 100))}`], [1 + b, "left-one-out", "You took the square root for n − 1, but there's also n + 1 on the bottom.", `1 + ${num(b, 4)} = ${num(1 + b)}`], [1 + 2 * b, "left-one-out", "You used 2 in place of the n + 1 on the bottom. That's only close when n is near 1.", `1 + 2 × ${num(b, 4)} = ${num(1 + 2 * b)}`], [1 / n, "wrong-way-round", "That's upside down. An index below 1 could send back just as much, but no clear stone has one."]],
            solution: [`${num(R, 4)} percent is a share of ${num(R / 100, 4)}. The field that comes back is its square root: ${num(b, 4)}.`, `So (n − 1)/(n + 1) = ${num(b, 4)}. Multiply out: n − 1 = ${num(b, 4)} n + ${num(b, 4)}.`, `Get n on one side: n (1 − ${num(b, 4)}) = 1 + ${num(b, 4)}.`, `n = ${num(1 + b, 4)} ÷ ${num(1 - b, 4)} = ${num(n)}.`],
            sense: n === 2.42 ? "That's diamond. A jeweler's tester can work in just this way." : n > 2.5 ? "That's even higher than diamond. Moissanite, a rare clear crystal that's also grown for rings, is up there." : "It's between glass, 1.5, and diamond, 2.42, which is what you'd expect of a clear stone.",
            proof: () => solve((x) => byEnergy(x) - R / 100, 1.01, 10),
          });
        },
        (r) => {
          const [story, n1, n2] = r.pick([["A window is wet, and the rain has left a layer of water, n = 1.33, on the glass, n = 1.52", 1.33, 1.52], ["A watch has a sapphire glass, n = 1.77, coated with plastic, n = 1.45", 1.45, 1.77], ["A lens of heavy glass, n = 1.8, has a thick coat with n = 1.38", 1.38, 1.8], ["A silicon solar cell, n = 3.5, is covered by a sheet of glass with n = 1.5", 1.5, 3.5], ["A diamond, n = 2.42, is covered by a layer of oil with n = 1.47", 1.47, 2.42], ["A germanium window for infrared light, n = 4, has a thick coat with n = 2.2", 2.2, 4]] as const), R1 = straight(1, n1), R2 = straight(n1, n2), bare = straight(1, n2), T = (1 - R1) * (1 - R2), v = 100 * (r.chance(0.5) ? T : 1 - T), through = v === 100 * T;
          return calc(r, {
            question: `${story}. Light falls straight on from air. The layer is thick, so the waves from its two sides don't stay in step, and you can just add up their light. Ignore light that bounces back and forth. What percent of the light ${through ? "gets into the lower material" : "doesn't get into the lower material"}?`,
            value: v, unit: "%", hint: "There are two jumps. Work out how much each one passes on, then multiply.", why: `The first jump passes on ${num(1 - R1, 4)} and the second ${num(1 - R2, 4)}. Together that's ${num(T, 4)}.`,
            wrong: [[100 * (through ? 1 - bare : bare), "left-one-out", "That's without the layer. With it, the index goes up in two smaller steps.", `((${n2} − 1) ÷ (${n2} + 1))² = ${num(bare, 4)}`, ...(through ? [`1 − ${num(bare, 4)} = ${num(1 - bare, 4)}`] : [])], [100 * (through ? 1 - R1 : R1), "left-one-out", "You counted only the first surface. There's a second jump at the bottom of the layer."], [100 * (through ? (1 - R1) * (1 - bare) : 1 - (1 - R1) * (1 - bare)), "one-side-only", "For the second surface you used the jump from air, but there the light comes from the layer.", `((${n2} − 1) ÷ (${n2} + 1))² = ${num(bare, 4)}`, `${num(1 - R1, 4)} × ${num(1 - bare, 4)} = ${num((1 - R1) * (1 - bare), 4)}`, ...(through ? [] : [`1 − ${num((1 - R1) * (1 - bare), 4)} = ${num(1 - (1 - R1) * (1 - bare), 4)}`])], [100 * (through ? 1 - T : T), "stopped-early", "That's the other part of the light. Read the question once more."], [100 * (through ? 1 - (Math.sqrt(R1) + Math.sqrt(R2)) ** 2 : (Math.sqrt(R1) + Math.sqrt(R2)) ** 2), "waves-as-numbers", "You added the fields as if both waves came back in step. The layer is thick, so they don't."]],
            solution: [`First jump, from 1 to ${n1}: ((${n1} − 1) ÷ (${n1} + 1))² = ${num(R1)} comes back.`, `Second jump, from ${n1} to ${n2}: ((${n2} − ${n1}) ÷ (${n2} + ${n1}))² = ${num(R2)} of the rest comes back.`, `The two together pass on ${num(1 - R1, 4)} × ${num(1 - R2, 4)} = ${num(T, 4)}.`, through ? `So ${num(v)} percent gets in.` : `So ${num(v)} percent doesn't get in.`],
            sense: `Without the layer, ${num(100 * bare)} percent would come back. Two small jumps send back less than one big one, and a great many tiny ones send back almost nothing.`,
            proof: () => { let left = 1; for (const jump of [n1, n2 / n1]) left -= left * byEnergy(jump); return 100 * (through ? left : 1 - left); },
          });
        },
        (r) => {
          const [what, n] = r.pick([["window glass", 1.52], ["water", 1.33], ["diamond", 2.42], ["heavy glass", 1.8], ["clear plastic", 1.49], ["sapphire", 1.77], ["germanium", 4], ["silicon", 3.5]] as const), E = r.pick([600, 700, 800, 900, 1200, 2000]), a = 2 / (1 + n), v = a * E;
          return calc(r, {
            question: `A beam in air with an electric field of ${num(E)} volts per meter falls straight onto ${what}, n = ${n}. How strong is the field just inside?`,
            value: v, unit: "V/m", hint: "Just outside, add the incoming field and the reflected one, with their signs. The field along the surface is the same on both sides.", why: `The reflected field is −${num((n - 1) / (n + 1))} of the incoming one, so at the surface there's 1 − ${num((n - 1) / (n + 1))} = ${num(a)} of it, on both sides.`,
            wrong: [[(1 + (n - 1) / (n + 1)) * E, "wrong-way-round", "When the far side has the larger index, the reflected wave is upside down. So you subtract it instead of adding.", `1 + ${num((n - 1) / (n + 1), 4)} = ${num(1 + (n - 1) / (n + 1), 4)}`, `${num(1 + (n - 1) / (n + 1), 4)} × ${num(E)} = ${num((1 + (n - 1) / (n + 1)) * E)} V/m`], [E / n, "left-one-out", "You divided by the index. That works for the speed or the wavelength, but the field follows from the rule at the surface.", `${num(E)} ÷ ${n} = ${num(E / n)}`], [Math.sqrt(1 - straight(1, n)) * E, "field-for-energy", "You used the energy to get the field, but left out one thing: in the material, the same field carries n times the energy, so less field is enough."], [E * (1 - straight(1, n)), "field-for-energy", "That's the share of the energy that goes on, not of the field."]],
            solution: [`The reflected field is (1 − ${n}) ÷ (1 + ${n}) = −${num((n - 1) / (n + 1))} of the incoming one.`, `Just outside, the two add up to 1 − ${num((n - 1) / (n + 1))} = ${num(a)}.`, "The field along the surface doesn't jump, so it's the same just inside.", `${num(a)} × ${num(E)} = ${num(v)} V/m.`],
            sense: `Check the energy: ${n} × ${num(a)}² = ${num(n * a * a)} goes on, and ${num(straight(1, n))} comes back. Together that's all of it.`,
            proof: () => E * Math.sqrt((1 - byEnergy(n)) / n),
          });
        },
      ],
    }),
  },
  {
    id: "surface-shows", name: "When you can see a surface", concept: true,
    spot: "You can or can't see something clear, or it's shiny, or white, or black, and the question asks why.",
    teach: [
      "Drop a clear marble into a glass of water and it gets hard to see. Put it in syrup and it's almost gone. Crush it to powder, and the same clear glass is white as snow. The material never changed. What changed is how many surfaces there are, and how big the jump is at each one.",
      "So there are three questions to ask. Does the index jump? Is the jump sharp compared to a wave of light, or does the index change gradually? And how many surfaces like that does the light meet? A gradual change sends back almost nothing, because the tiny waves from all the different depths come back out of step and cancel.",
      "The fourth question is about you. Eight percent from a window isn't much, but in front of a dark night it's all there is, and you see your face. In front of a sunny street it's drowned. The window does the same thing both times.",
    ],
    plan: [
      "Find the surfaces that the light meets, and ask what's on each side.",
      "Is the jump big, small or zero?",
      "Is it sharp, or does the index change gradually over many wavelengths?",
      "Then ask what other light reaches your eye along with this.",
    ],
    say: {
      ask: "Ice is clear. So why is snow white, when it's nothing but ice?",
      points: ["Every little crystal has surfaces", "Each surface sends back a few percent", "The light meets thousands of them, so in the end nearly all of it comes back", "Nothing is absorbed and all colors come back equally, so it's white"],
      model: "A block of ice has only two surfaces, and each one sends back about 2 percent, so nearly all the light goes through. Snow is a heap of tiny crystals with air in between. Light meets a new surface every fraction of a millimeter, and a little reflects at each one. After thousands of them, nearly all the light has found its way back out. Ice absorbs hardly any of it and treats all colors the same, so what comes out is white.",
    },
    step: "How much comes back",
    make: fromCases({
      1: [
        (r) => {
          const [who, place, out] = r.pick([["A woman in a lit train", "the window", "the dark fields"], ["A man in a bright kitchen", "the window", "the dark garden"], ["A pilot with the cockpit lights on", "the windshield", "the night sky"], ["A guard in a lit booth", "the pane", "the dark yard"]] as const);
          return {
            question: `${who} looks through ${place} at ${out} and sees mostly a reflection. What would help to see outside better?`,
            right: ["Turn off the light inside", "The glass always sends back about 8 percent of the light from inside. With less light inside there's less to send back, and it no longer drowns the weak light from outside."],
            wrong: [["Turn on more light inside, so that more gets out", "Then the reflection gets brighter too, and the light coming in from outside is as weak as before.", "what-you-notice"], ["Use thinner glass", "The light reflects at the two surfaces. How much glass is between them doesn't matter.", "light-is-a-ball"]],
            solution: ["Two kinds of light reach the eye from the glass: the reflection of the room, and the light coming in from outside.", "The glass always sends back the same share, about 8 percent.", "It's so dark outside that even 8 percent of the room's light is brighter. Make the room dark, and the outside wins."],
            sense: "Bus drivers do this every night, when they keep the light near them switched off.",
            because: "Cup your hands around your eyes against the glass. That blocks the light from the room and you can see out, though the glass is the same.",
          };
        },
        (r) => {
          const [thing, n, liquid] = r.pick([["a clear quartz stone", "1.54", "a clear oil"], ["a small glass figure", "1.52", "cedar oil"], ["a clear jelly bead for plants, which is almost all water,", "1.33", "water"], ["a glass rod", "1.47", "clear corn syrup"]] as const);
          return {
            question: `Someone drops ${thing} into ${liquid}, and it seems to vanish. Both have an index of ${n}. Why can't you see it anymore?`,
            right: ["Nothing reflects or bends where the index stays the same", "You only see a clear thing by the light that its surface reflects or bends. With equal sides there's no jump, so the light goes straight on."],
            wrong: [["The liquid absorbs the light that would come from it", "Both are clear and absorb nothing. The light goes straight through as if there were only liquid.", "one-side-only"], ["The liquid makes it smoother, and smooth things are hard to see", "Polished glass is very smooth, and you can see it fine in air. What counts is the jump in the index.", "one-side-only"], ["It still sends back 4 percent, but you don't notice it in a liquid", "The 4 percent is for glass in air. Between equal indexes it's zero.", "rule-of-glass"]],
            solution: ["Ask what's on each side of its surface. It's the same index.", "How much comes back depends on the difference between the two, so nothing does.", "Bending depends on the difference too, so the light goes straight on. As far as the light can tell, there's no surface there."],
            sense: "Jewelers use this. Put a stone in a liquid with the same index and it disappears, so all you see is its flaws.",
            because: "The electrons on both sides respond to the light in the same way, so the waves they send backward cancel there, just as they do anywhere inside a clear material.",
          };
        },
        (r) => {
          const [glass, cover] = r.pick([["a frosted bathroom window", "you press a strip of clear tape onto it"], ["a frosted drinking glass", "a drop of water runs down it"], ["a scratched pane of clear plastic", "you rub a little oil into it"], ["a sheet of glass that was roughened with sand", "it gets wet"]] as const);
          return {
            question: `You can't see through ${glass}. Then ${cover}, and suddenly that spot is clear. What happened?`,
            right: ["The valleys in the rough surface were filled up", "The filling has nearly the same index as the material. A rough surface bends the light differently at every spot. Fill it up, and for the light that surface is almost gone."],
            wrong: [["The rough layer became thinner", "Nothing was taken away. Dry it or take off the cover, and the surface is dull again.", "light-is-a-ball"], ["The cover adds light of its own", "It doesn't have any. It just lets the light from behind go straight on.", "one-side-only"], ["Shiny things let more light through", "Shine is light that's reflected. What helps here is that the jump at the rough surface gets small.", "one-side-only"]],
            solution: ["The material itself is clear. Only its surface is rough, full of little slopes.", "The index jumps there between air and the material, so every slope bends the light in its own direction.", "Water, oil and glue have an index close to that of glass and plastic. They fill the valleys, so the jump there is nearly gone, and the new outer surface is flat."],
            sense: "The same trick works on a scratched watch or phone screen, where a little oil hides the scratches for a while.",
            because: "The rough surface is still there, but its jump has shrunk from about 0.5 to 0.2 or less, and both bending and reflection shrink along with the jump.",
          };
        },
        (r) => {
          const [clear, white] = r.pick([["A block of ice", "Shaved ice"], ["A pane of glass", "Crushed glass"], ["A large salt crystal", "Table salt"], ["Clear sugar candy", "Powdered sugar"], ["The water in a glass", "Foam on that same water"]] as const);
          return {
            question: `${clear} is clear. ${white} is white. It's the same material, so where does the white come from?`,
            right: ["From a great many small surfaces that each reflect a little", "Every surface reflects a few percent. After hundreds of them nearly all the light has come back, and every color equally."],
            wrong: [["Breaking it up changes the material and turns it white", "Join it back into one piece and it's clear again. The molecules never changed.", "one-color"], ["The small pieces absorb the other colors", "White means that all the colors come back. If some were absorbed, it would look colored.", "one-color"], ["It can't, since a surface sends back 4 percent, like a window", "That's one surface. Here the light meets a great many of them, one after another.", "left-one-out"]],
            solution: ["Follow the light. In one clear piece it meets only two surfaces, and nearly all of it gets through.", "In the white heap every little bit has its own surface, with air or water between them.", "At each one a small share reflects, the same for all colors. In the end nearly all the light comes out again, in every direction, and that's white."],
            sense: "If you could fill all the gaps with something of the same index, it would turn clear again.",
            because: "The material absorbs almost nothing, so all the light that goes in has to come out somewhere. With so many surfaces turning it around, most of it comes out the front.",
          };
        },
      ],
      2: [
        (r) => {
          const [thing, how] = r.pick([["The eye of a moth", "is covered with tiny cones, packed closer together than a wavelength of light"], ["A new kind of glass for display cases", "has a surface layer full of tiny pores that get rarer toward the inside"], ["The clear wing of a glasswing butterfly", "is covered with tiny pillars, much finer than a wavelength of light"], ["A plastic lens", "has a molded pattern of points far finer than a wavelength of light"]] as const);
          return {
            question: `${thing} ${how}. It sends back almost no light. Why?`,
            right: ["The index rises gradually, and the many small waves cancel", "There's no single jump, so there's no strong reflected wave. The many weak ones start at different depths and come back out of step."],
            wrong: [["It still goes from 1 to 1.5, so 4 percent must come back", "That's for one sharp jump. Here the same rise is spread out over some depth, and that changes everything.", "rule-of-glass"], ["The light gets caught in the tiny gaps and is absorbed", "Then less light would get through. Really more gets through, because the 4 percent is no longer lost.", "light-is-a-ball"], ["Every layer sends back a little, so really more comes back", "Every layer does, but these waves come from different depths and cancel each other.", "waves-as-numbers"]],
            solution: ["The structure is too fine for the light to see its details. All it meets is a mix of air and material.", "On the outside it's nearly all air, and farther in it's nearly all material. So the index rises gradually from close to 1 up to that of the material.", "Think of it as many tiny jumps. Each one sends back a tiny wave, but from a different depth, so with a different delay.", "Crests meet troughs, and almost nothing is left of all those waves."],
            sense: "A moth gains twice: more light gets into its eyes, and no gleam gives it away to a bird. People have copied the trick.",
            because: "Energy that doesn't come back has to go in. When you measure surfaces like this, more than 99 percent of the light can go on into the material.",
          };
        },
        (r) => {
          const [what, wet] = r.pick([["A sheet of white paper", "a drop of oil falls on it"], ["A white cotton shirt", "part of it gets wet"], ["A paper bag", "a greasy cookie sits in it"]] as const);
          return {
            question: `${what} doesn't let much light through. Then ${wet}. That spot looks darker when you look at it, but brighter when you hold it up to a lamp. Why?`,
            right: ["The liquid fills the gaps, so more light goes through", "Before, there was air between the fibers. The liquid has nearly the same index as they do, so the many jumps from air to fiber get small and send back much less light."],
            wrong: [["The liquid absorbs light, and that makes it darker", "Then it would be darker in front of the lamp too, but there it's brighter.", "one-side-only"], ["The liquid makes the material thinner", "If anything it's a little thicker. What changed is the jump at every fiber.", "light-is-a-ball"], ["The liquid is shiny, so more light should come back", "The liquid's own surface sends back only 2 to 4 percent. Before, thousands of dry fibers sent back most of the light.", "left-one-out"]],
            solution: ["When it's dry, there's air around the fibers. The index jumps by about 0.5 at every surface, and there are so many surfaces that most of the light comes back. So it looks white.", "Oil and water have an index of 1.3 to 1.5, close to that of the fibers, so the jump gets small.", "Now less light comes back, so the spot looks darker from the front. Whatever doesn't come back goes through, so it's brighter in front of the lamp."],
            sense: "People used to make windows out of greased paper, when glass was too expensive.",
            because: "Hardly any light is absorbed either way, so whatever is missing on one side has to show up on the other, and it does.",
          };
        },
        (r) => {
          const [picture, trouble] = r.pick([["a painting behind glass", "the bright windows of the room"], ["a watch in a display case", "the lamps behind the photographer"], ["a fish in an aquarium", "the visitors behind the camera"]] as const);
          return {
            question: `A photographer wants a picture of ${picture}, but ${trouble} show up in the glass. Which simple thing helps most?`,
            right: ["Hold a black cloth behind the camera", "Then there's nothing bright for the glass to reflect. It sends back 8 percent of whatever is in front of it, and 8 percent of black is nothing."],
            wrong: [["Put a brighter lamp next to the camera", "The glass will reflect part of that lamp as well, so the reflections get worse.", "what-you-notice"], ["Wait until night, when glass reflects less", "Glass reflects just as much at night as by day.", "what-you-notice"], ["Clean the glass, since clean glass doesn't reflect", "Dirt adds some haze, but the 8 percent comes from the clean glass itself.", "one-side-only"]],
            solution: ["The glass always sends back about 4 percent at each surface.", "That's hard to stop, but you can choose what it sends back.", "If whatever it reflects is black, nothing bright is left to get in the way, and only the light from behind the glass reaches the camera."],
            sense: "Museums go at it from the other side: they keep the room dim and light the paintings.",
            because: "The brightness of the reflection is a fixed share of what's in front of the glass, and a fixed share of zero is zero.",
          };
        },
        () => ({
          question: "Steam from a kettle is clear close to the spout. A little farther away it turns into a white cloud. Both are water, so what makes the cloud white?",
          right: ["The surfaces of the tiny drops in the cloud", "The index jumps at every surface, and a little light is turned aside. In the clear part there are only single molecules, spread evenly, so there's no surface at all."],
          wrong: [["The steam gets thicker, and thick steam is white", "It actually gets thinner as it spreads. What's new is the drops and their surfaces.", "light-is-a-ball"], ["Water turns white when it's hot", "Hot water in a pot is as clear as cold water.", "one-color"], ["The drops absorb the light", "Then the cloud would be dark. It's bright because the light is sent back.", "light-is-a-ball"]],
          solution: ["Close to the spout the water is a gas. Its molecules are spread evenly, so there's no surface anywhere, and the light goes right through.", "Farther away it cools and gathers into tiny drops. At each drop the index jumps from 1 to 1.33 and back.", "Light meets a great many drops, and a little is turned aside at each one. In the end much of it comes back, all colors equally, and that's white."],
          sense: "Clouds in the sky are the same thing. That's why they're white on top and gray below, where less light arrives.",
          because: "Blow hot, dry air from a hair dryer into the white cloud. The drops turn back into gas and the white is gone, though all the water is still there.",
        }),
      ],
      3: [
        (r) => {
          const [horn, use] = r.pick([["The bell of a trumpet opens wider and wider", "to get the sound out of the narrow tube into the room"], ["An old ear trumpet narrows gradually", "to get the sound from the open air into the narrow ear"], ["The horn of a loudspeaker opens gradually", "to get the sound from the small disk into the hall"]] as const);
          return {
            question: `${horn} instead of ending suddenly. That helps ${use}. What does it have in common with a moth's eye?`,
            right: ["A gradual change sends back almost nothing, but a jump does", "Sound is a wave too. At a sudden end, most of it would reflect. Along a gradual change, the small waves from all the different places cancel."],
            wrong: [["Nothing, because sound isn't light", "The rule is about waves of any kind. A jump reflects part of them, whatever they're made of.", "rule-of-glass"], ["Both are wide in front, so they catch more", "Catching more wouldn't help if the wave then turned back at the narrow end. The point is that it doesn't.", "light-is-a-ball"], ["Each piece sends back a little, and it adds up to an echo", "Each piece does, but these waves come from different places and cancel.", "waves-as-numbers"]],
            solution: ["Air moves differently in a narrow tube than it does in the open. For sound, that's like a different material.", "If the tube ended suddenly, the sound would meet a jump, and a large part of it would go back.", "With a gradual change of width, the change is spread out over a large part of a wavelength or more. The small reflected waves come from different places, arrive out of step and cancel.", "So the sound gets through instead of turning back. The cones on a moth's eye do the same for light."],
            sense: "Roll some paper into a cone and talk through it. You sound louder, even though you aren't speaking any louder.",
            because: "The horn doesn't help low notes whose waves are longer than the horn. For them the change is still a jump, and that's why small horns sound thin.",
          };
        },
        (r) => {
          const [room, who] = r.pick([["an interrogation room at a police station", "the witness"], ["a store office above the sales floor", "the manager"], ["a lab where children are watched while they play", "the observer"]] as const);
          return {
            question: `In ${room}, there's a half-silvered pane of glass. It reflects as much light from one side as from the other. Yet ${who} can look through it without being seen. How does that work?`,
            right: ["The room being watched is bright, and the other one is dark", "The pane treats both sides the same. But on the bright side, the reflection of the room drowns the little light that comes from the dark side."],
            wrong: [["Light can only go through the pane in one direction", "There's no pane like that. A plain sheet of glass and metal lets the same share of light through both ways.", "what-you-notice"], ["The silver is on one side, so only that side reflects", "The thin layer reflects light from both sides equally. The question even says so.", "one-side-only"]],
            solution: ["Say the pane reflects half the light and lets half through, from either side.", "In the bright room there's a lot of light, and half of it comes back to the eyes there. Next to that, nobody notices half of the little light from the dark room.", "In the dark room it's the other way around. Plenty of light comes through, and there's little to reflect.", "So it works like a window at night. Only the lamps decide who sees whom."],
            sense: "Turn on the lamp in the dark room, and right away both can see each other.",
            because: "Give the two rooms a brightness of 100 and 1. On the bright side, the eye gets 50 from its own room and one half from the other. On the dark side, it gets 50 from the other room and one half from its own.",
          };
        },
        (r) => {
          const [pair, glue] = r.pick([["Two lenses in a good telescope", "a clear glue with an index of 1.55"], ["The two halves of a glass prism", "a clear oil with an index of 1.5"], ["The front glass and the display of a phone", "a clear gel with an index of 1.48"]] as const);
          return {
            question: `${pair} could be mounted with a little air between them. Instead, the gap is filled with ${glue}. What's the advantage?`,
            right: ["Both jumps in the index become tiny, so less light is lost", "With air in the gap, each of the two inner surfaces would send back about 4 percent. With the filling, the jump is nearly gone."],
            wrong: [["Light goes through the filling better than through air", "Light goes through air perfectly well. It isn't lost in the gap but at the two surfaces.", "one-side-only"], ["None for the light, since there are still two surfaces", "There are, but what counts is how big the jump is at each of them.", "left-one-out"], ["It holds better, though one more layer reflects more light", "Filling the gap with something close to glass makes the jumps smaller, so less light is reflected, not more.", "waves-as-numbers"]],
            solution: ["Count the surfaces. With air there are two, glass to air and air to glass, each with a jump of about 0.5. Each one sends back about 4 percent.", "With the filling there are still two, but each has a jump of only a few hundredths.", "The light that comes back goes as the square of the jump, so a tenth of the jump means a hundredth of the light.", "So about 8 percent more light gets through, and there's no gray haze over the picture."],
            sense: "Look at two sheets of glass lying on top of each other, and then put water between them. Now they look almost like one sheet.",
            because: "If the filling had exactly the same index as the glass, you'd have one solid block, and nothing reflects inside a block.",
          };
        },
        () => ({
          question: "The walls of a room for sound tests are covered with long foam wedges that point inward. Flat foam of the same thickness absorbs much less. Why do the wedges help?",
          right: ["The foam begins gradually, so the sound goes in", "Flat foam is a sudden jump for the wave, and part of it reflects. With wedges, the mix of air and foam changes gradually."],
          wrong: [["The wedges have more foam in them", "They're no thicker, and wedges even contain less foam. What changes is how the wave gets in.", "light-is-a-ball"], ["The sound bounces around between the wedges until it's lost", "Long waves are too big for that. All they meet is a mix of air and foam that gradually gets denser.", "light-is-a-ball"], ["They don't, since every bit of a wedge sends back some sound", "Every bit does, but from a different depth. These waves arrive out of step and cancel.", "waves-as-numbers"]],
          solution: ["Foam can only absorb sound that gets into it. At a flat, sudden surface, part of the wave reflects before it gets that far.", "At the tips of the wedges the wave meets almost nothing but air, and farther in there's more and more foam. So the change is spread out.", "The small reflected waves come from different depths and cancel. So nearly all the sound goes in, and the foam absorbs it.", "It's the moth's eye all over again, only a million times larger."],
          sense: "Rooms for testing radio antennas have the same wedges, filled with carbon.",
          because: "Low notes, with waves much longer than the wedges, do come back, because for them the change is sudden again. You can measure that in rooms like this.",
        }),
      ],
    }),
  },
  {
    id: "slanted", name: "Two kinds of shaking at a slant",
    spot: "Light hits a surface at an angle, and the question says how it shakes, or asks about glare, sunglasses or Brewster's angle.",
    teach: [
      "Think of the electrons in the glass as tiny antennas. The beam in the glass shakes them, always at a right angle to its own direction, and they send light back out. But an antenna sends nothing along the line it shakes in, and that one fact explains the two kinds.",
      "Draw the beams on a sheet of paper. If the field shakes level with the surface, the electrons shake straight in and out of the paper. No beam on the paper ever runs along that line, so this kind always reflects, and the more the light skims the surface, the more of it comes back.",
      "The other kind shakes the electrons within the paper. As you make the angle larger, at some point the reflected beam would have to run exactly along the line they shake in, and they send nothing that way. That's Brewster's angle, tan i = n: 53° for water, 56° for glass.",
      "For numbers there are two formulas that look alike. The level kind is ((cos i − n cos r)/(cos i + n cos r))², and the other kind is ((n cos i − cos r)/(n cos i + cos r))². Straight on they agree, because then there's no difference between the two kinds. To tell them apart, remember that only the second can be zero.",
    ],
    see: {
      demo: { plot: "fresnel" },
      guess: "Take water, n = 1.35. At 0° both curves are at about 2 percent. Guess what each one shows at 53°, and what both do at the far right, where the light just skims the water.",
      saw: "Around 53°, one curve touches zero while the other has already climbed to about 8 percent. That's why glare on a lake is almost all the level kind. At the far right both shoot up to 100 percent, so every surface is a mirror for light that skims it.",
    },
    plan: [
      "Decide which kind it is: E level with the surface, or E in the same sheet of paper as the beams.",
      "Find the angle inside: sin r = sin i ÷ n, and then cos r = √(1 − sin² r).",
      "For the level kind, n goes with cos r. For the other kind, n goes with cos i.",
      "Divide the top by the bottom, then square. That's the share of the light.",
      "Check with Brewster's angle: near it, the other kind has to be small.",
    ],
    say: {
      ask: "How do polarizing sunglasses take the glare off a wet road, while you still see everything else?",
      points: ["Light reflects from a flat wet road at a slant, near Brewster's angle", "There, almost only the level kind comes back", "The filter blocks the level kind", "Other light shakes in all directions, so half of it gets through"],
      model: "Glare from a wet road is light that the water reflects at a slant. Near one angle, about 53 degrees, only the light that shakes level with the road comes back, and the other kind goes into the water completely. So the glare is almost all the level kind. The filter in the sunglasses only lets upright shaking through, so it stops the glare. Light from trees and cars shakes in all directions, so about half of it still gets to me.",
    },
    step: "The other kind of shaking",
    before: { lesson: "polarization", what: "what the direction of shaking is, and why one kind can disappear" },
    make: oneOf({
      1: [
        (r) => {
          const [what, n0] = r.pick(CLEAR), n = r.chance(0.5) ? n0 : round(1.3 + 0.02 * r.int(0, 60), 3), name = n === n0 ? what : clearThing(r, n), v = Math.atan(n) / DEG, inside = r.chance(0.25), w = inside ? 90 - v : v;
          return calc(r, {
            question: `Sunlight falls on ${name}, n = ${n}, at the angle where the reflected light is all one kind of shaking. ${inside ? `At what angle does the light travel inside the ${name.split(" ").at(-1)}, measured from straight on?` : "How large is this angle, measured from straight on?"}`,
            value: w, unit: "°", hint: inside ? "At this angle, the reflected beam and the beam inside are at a right angle to each other." : "The tangent of Brewster's angle is the index.", why: `tan i = ${n} gives i = ${num(v)}°${inside ? `, and i + r = 90°, so r = ${num(w)}°` : ""}.`,
            wrong: [[90 - w, inside ? "stopped-early" : "angle-from-surface", inside ? "That's the angle outside. The beam bends when it goes in." : "That's the angle from the surface, which is also the angle of the beam inside.", `90 − ${num(w)} = ${num(90 - w)}°`], [arcsin(1 / n), "wrong-way-round", "You used the sine and flipped n. That gives the angle beyond which light from inside can't get out.", `sin⁻¹(1 ÷ ${n}) = ${num(arcsin(1 / n))}°`], [w * DEG, "size-lost", "Your calculator gave you radians. Set it to degrees.", `${num(w)}° = ${num(w * DEG)} radians`]],
            solution: ["For the kind that doesn't shake level, nothing comes back when cos r = n cos i. That happens when the reflected beam and the beam inside are at 90° to each other.", `Then sin r = cos i, and Snell's law sin i = n sin r becomes tan i = n.`, `tan⁻¹(${n}) = ${num(v)}°.`, ...(inside ? [`Inside: r = 90 − ${num(v)} = ${num(w)}°.`] : [])],
            sense: "It's 53° outside for water, about 56° for glass and 68° for diamond. A larger index moves it farther from straight on.",
            proof: () => { const i = solve((x) => other(n, x), 1, 89); return inside ? quickest(1, n, i) : i; },
          });
        },
        (r) => {
          const n = r.pick([1.33, 1.5, 1.6, 1.8, 2, 2.42]), i = r.pick([30, 40, 45, 50, 60, 70, 75, 80]), t = bend(1, n, i), flat = r.chance(0.6), b = flat ? level(n, i) : other(n, i), v = 100 * b * b, wrongKind = 100 * (flat ? other(n, i) : level(n, i)) ** 2;
          if (v < 0.5) return null;
          const top = flat ? `${num(cos(i))} − ${n} × ${num(cos(t))}` : `${n} × ${num(cos(i))} − ${num(cos(t))}`, bottom = top.replace("−", "+"), up = flat ? cos(i) - n * cos(t) : n * cos(i) - cos(t), down = flat ? cos(i) + n * cos(t) : n * cos(i) + cos(t);
          return calc(r, {
            question: `Light hits a clear material with n = ${n} at ${i}° from straight on. Its electric field ${flat ? "shakes level with the surface" : "isn't level with the surface, but its magnetic field is"}. cos ${i}° is ${num(cos(i))}, and inside cos r is ${num(cos(t))}. What percent comes back?`,
            value: v, unit: "%", hint: flat ? "For light that shakes level with the surface, n goes with cos r." : "For this kind, n goes with cos i.", why: `(${top}) ÷ (${bottom}) = ${num(b)}, and squared that's ${num(b * b)}.`,
            wrong: [[wrongKind, "other-shaking", flat ? "That's the other kind. Here n goes with cos r." : "That's the level kind. Here n goes with cos i."], [100 * Math.abs(b), "field-for-energy", "That's the share of the field. Square it to get the light.", `${num(up, 4)} ÷ ${num(down, 4)} = ${num(b)}`], [100 - v, "stopped-early", "That goes on into the material. The question asks for what comes back."], [100 * straight(1, n), "left-one-out", "That's the value for light coming straight on. You left out the angle."]],
            solution: [flat ? "All of the electric field lies along the surface, but only part of the magnetic field does, so n goes together with cos r." : "Here all of the magnetic field lies along the surface, but only part of the electric field does, so n goes together with cos i.", `Top: ${top} = ${num(up, 4)}. Bottom: ${bottom} = ${num(down, 4)}.`, `${num(up, 4)} ÷ ${num(down, 4)} = ${num(b)}.`, `Squared: ${num(b * b)}, or ${num(v)} percent.`],
            sense: `Straight on it would be ${num(100 * straight(1, n))} percent for both kinds. ${flat ? "At a slant, more of the level kind always comes back than that." : v < 100 * straight(1, n) ? "As the angle grows, this kind gets weaker at first." : "Beyond Brewster's angle, this kind climbs steeply too."}`,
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
            question: `A beam in air hits ${what}, n = ${n}, at ${i}° from straight on. It shakes ${flat ? "level with the surface" : "the other way, with its magnetic field level"}. What percent comes back? You have to find the angle inside first.`,
            value: v, unit: "%", hint: `sin r = sin ${i}° ÷ ${n}, and cos r = √(1 − sin² r). ${flat ? "For the level kind, n goes with cos r." : "For this kind, n goes with cos i."}`, why: `sin r = ${num(sin(t))}, cos r = ${num(cos(t))}, and (${num(up, 4)} ÷ ${num(down, 4)})² = ${num(b * b)}.`,
            wrong: [[wrongKind, "other-shaking", "That's the formula for the other kind of shaking. Check where the n goes."], [100 * Math.abs(b), "field-for-energy", "That's the share of the field. The light goes as its square.", `${num(up, 4)} ÷ ${num(down, 4)} = ${num(b)}`], [100 * straight(1, n), "left-one-out", "You used the same angle inside as outside. Then the cosines cancel, and you get the value for light coming straight on."], ...(flat ? [[100 * half * half, "wrong-way-round", "You divided cos r by n instead of multiplying."] as [number, string, string]] : []), [100 - v, "stopped-early", "That's what goes on into the material."]],
            solution: [`Inside: sin r = ${num(sin(i))} ÷ ${n} = ${num(sin(t))}, so cos r = √(1 − ${num(sin(t) ** 2)}) = ${num(cos(t))}. And cos i = ${num(cos(i))}.`, flat ? `For the level kind, n goes with cos r: ${n} × ${num(cos(t))} = ${num(n * cos(t))}.` : `For the other kind, n goes with cos i: ${n} × ${num(cos(i))} = ${num(n * cos(i))}.`, `Top divided by bottom: ${num(up, 4)} ÷ ${num(down, 4)} = ${num(b)}.`, `Squared: ${num(b * b)}, or ${num(v)} percent.`],
            sense: `Here Brewster's angle is ${num(Math.atan(n) / DEG)}°. ${flat ? `At this angle, the other kind would give ${num(wrongKind)} percent.` : Math.abs(i - Math.atan(n) / DEG) < 12 ? "We're close to it, so a small number makes sense." : `At this angle, the level kind would give ${num(wrongKind)} percent.`}`,
            proof: () => 100 * byEnergy(flat ? (n * cos(quickest(1, n, i))) / cos(i) : (n * cos(i)) / cos(quickest(1, n, i))),
          });
        },
      ],
      3: [
        (r) => {
          const [what, n] = r.pick([["a calm lake", 1.33], ["a wet road", 1.33], ["a glass table", 1.52], ["a polished stone floor", 1.5], ["the windshield of a car", 1.52], ["an icy pond", 1.31]] as const), i = 5 * r.int(8, 17), R1 = level(n, i) ** 2, R2 = other(n, i) ** 2, filter = r.chance(0.5), v = filter ? 50 * R2 : 50 * (R1 + R2);
          if (v < 0.05) return null;
          return calc(r, {
            question: `Half of the sunlight shakes level and half the other way. It falls on ${what}, n = ${n}, at ${i}° from straight on. ${filter ? "Your sunglasses stop the level kind and let all of the other kind through. What percent of the light that fell on it reaches you through your sunglasses?" : "What percent of the light comes back?"}`,
            value: v, unit: "%", hint: filter ? "Work out how much of the other kind comes back. Only half of the sunlight is that kind." : "Work out both kinds, each with its own formula. Each one is half of the light.", why: filter ? `Of the other kind, ${num(100 * R2)} percent comes back, and that kind is half of the light.` : `${num(100 * R1)} percent of one half and ${num(100 * R2)} percent of the other half make ${num(v)} percent in all.`,
            wrong: [[filter ? 100 * R2 : 100 * R1, filter ? "left-one-out" : "other-shaking", filter ? "That's the share of this kind alone, but only half of the sunlight belongs to it." : "That's the level kind alone. Less of the other half of the light comes back."], [filter ? 50 * R1 : 100 * R2, "other-shaking", filter ? "That's the level kind, which your sunglasses stop." : "That's only the other kind of shaking."], [100 * straight(1, n), "left-one-out", "That's for light coming straight on. You left out the angle."], [filter ? 50 * (R1 + R2) : 100 * (R1 + R2), "left-one-out", filter ? "That's without the sunglasses." : "Each kind is only half of the light, so take half of the sum."]],
            solution: [`Inside: sin r = ${num(sin(i))} ÷ ${n} = ${num(sin(i) / n)}, and cos r = ${num(cos(bend(1, n, i)), 4)}.`, `Level: ((${num(cos(i), 4)} − ${num(n * cos(bend(1, n, i)), 4)}) ÷ (${num(cos(i), 4)} + ${num(n * cos(bend(1, n, i)), 4)}))² = ${num(R1)}.`, `The other kind: ((${num(n * cos(i), 4)} − ${num(cos(bend(1, n, i)), 4)}) ÷ (${num(n * cos(i), 4)} + ${num(cos(bend(1, n, i)), 4)}))² = ${num(R2)}.`, filter ? `The sunglasses stop the level kind, and the other kind is only half of the light: ${num(R2)} ÷ 2 = ${num(R2 / 2)}, or ${num(v)} percent.` : `Half and half: (${num(R1)} + ${num(R2)}) ÷ 2 = ${num((R1 + R2) / 2)}, or ${num(v)} percent.`],
            sense: filter ? `Without the sunglasses it would be ${num(50 * (R1 + R2))} percent, ${num((R1 + R2) / R2, 2)} times as much.` : `The level kind makes up ${R2 < 0.01 * R1 ? "practically all" : `${num((100 * R1) / (R1 + R2), 2)} percent`} of what comes back. That's the glare that polarizing sunglasses stop.`,
            proof: () => { const t = quickest(1, n, i), a = byEnergy((n * cos(t)) / cos(i)), b = byEnergy((n * cos(i)) / cos(t)); return filter ? 50 * b : 50 * (a + b); },
          });
        },
        (r) => {
          const n = r.pick([1.46, 1.5, 1.52, 1.6, 1.7, 1.8]), k = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), i = Math.atan(n) / DEG, R = level(n, i) ** 2, v = 100 * (1 - R) ** (2 * k);
          return calc(r, {
            question: `${k === 1 ? "A glass plate, n = " + n + ", stands" : `${k} glass plates, n = ${n}, stand one behind the other`} in a beam at Brewster's angle. The kind of light that doesn't shake level goes through without any loss. What percent of the level kind gets through ${k === 1 ? "both surfaces of the plate" : `all ${2 * k} surfaces`}? Ignore light that bounces back and forth.`,
            value: v, unit: "%", hint: "At Brewster's angle cos r = n cos i. Put that into the formula for the level kind, and it becomes ((1 − n²)/(1 + n²))². Then count the surfaces.", why: `Each surface sends back ((${num(n * n)} − 1) ÷ (${num(n * n)} + 1))² = ${num(R)}, so multiply ${num(1 - R, 4)} by itself, ${2 * k} factors in all.`,
            wrong: [[100 * (1 - R) ** k, "left-one-out", "Each plate has two surfaces, and you counted only one."], [Math.max(0, 100 - 200 * k * R), "equal-amounts", "You took off the same amount at each surface. But each one only gets what the ones before it have left.", `100 − ${2 * k} × ${num(100 * R, 4)} ${200 * k * R > 100 ? "is below zero, so nothing would be left" : `= ${num(100 - 200 * k * R)}`}`], [100 * (1 - straight(1, n)) ** (2 * k), "left-one-out", "You used the 4 percent or so for light coming straight on. At this slant much more of the level kind comes back."], [100 - v, "stopped-early", "That's what is sent back. The question asks for what gets through."]],
            solution: ["At Brewster's angle cos r = n cos i. Put that into the formula for the level kind, and cos i cancels. What's left is ((1 − n²)/(1 + n²))².", `n² = ${num(n * n)}, so each surface sends back (${num(n * n - 1)} ÷ ${num(n * n + 1)})² = ${num(R)}. The share is the same on the way out.`, `Each surface passes on ${num(1 - R, 4)}, and there are ${2 * k} of them: ${num((1 - R) ** (2 * k))}.`, `So ${num(v)} percent of the level kind gets through, and all of the other kind does.`],
            sense: v < 12 ? "Hardly any of the level kind is left. A stack of plates makes a good polarizer, and people really use them for infrared light." : v < 45 ? "The level kind is a good deal weaker, and the other kind hasn't lost anything. More plates would separate them even better." : "A few plates separate the two kinds only a little. With ten of them, very little of the level kind would get through.",
            proof: () => { const b = solve((x) => other(n, x), 1, 89), t = quickest(1, n, b); let left = 1; for (let p = 0; p < k; p++) { left *= 1 - byEnergy((n * cos(t)) / cos(b)); left *= 1 - byEnergy(cos(b) / (n * cos(t))); } return 100 * left; },
          });
        },
      ],
    }),
  },
  {
    id: "metal-mirror", name: "Mirrors of metal: an index with two parts",
    spot: "The question gives n₁ and n₂ for a metal or a dye and asks how much light comes back, how much is lost, or what's left after several mirrors.",
    teach: [
      "Push on a locked door. It gives a little and springs back, and you haven't done any work on it, because it never let your push get anywhere. A metal does the same with light. The field gets in a few nanometers and is stopped there, so the energy can't travel on, and nearly all of it goes back.",
      "The part n₂ tells you how sharply the wave is stopped, and with a large n₂, the part n₁ tells you how much of the energy really gets in and turns into heat. So a good mirror needs a large n₂ and a small n₁. For silver they're 4 and 0.1.",
      "In the formula we draw arrows, with one part of the index going along and the other across. So 1 − n becomes an arrow with the parts n₁ − 1 and n₂, and 1 + n an arrow with the parts n₁ + 1 and n₂. Pythagoras gives the square of each length, and that makes R = ((n₁ − 1)² + n₂²)/((n₁ + 1)² + n₂²).",
      "The two arrows only differ in the part that goes along. If n₂ is large, they're almost the same length, and R is almost 1. If n₂ is zero, you get the old rule for glass back.",
    ],
    see: {
      demo: { plot: "fademirror" },
      guess: "The first part is 1.2, almost the same as air, so with no fading less than 1 percent comes back. Now make the wave fade faster and faster inside. Will the surface get darker, because it absorbs more, or brighter?",
      saw: "It gets brighter: 18 percent when the fading part is 1, half at 2.2, and 92 at 7.3. Set the first part to 3, and at 7.3 only 83 percent comes back, because a larger first part means that more is absorbed.",
    },
    plan: [
      "Write down the two parts, n₁ and n₂, and work out n₂² once.",
      "Top: (n₁ − 1)² + n₂². Bottom: (n₁ + 1)² + n₂².",
      "Divide. That's already the share of the light, so don't square it again.",
      "For several mirrors, multiply the shares. What's lost is 1 minus the share.",
    ],
    say: {
      ask: "How can silver be the best mirror, when light hardly gets into it at all? Shouldn't something that stops light be black?",
      points: ["Stopping light isn't the same as absorbing it", "The electrons stop the wave by sending out one of their own", "Going backward, that wave is the reflection", "Only a little energy turns into heat, because the electrons are rarely disturbed"],
      model: "When light is stopped, its energy can turn into heat or go back. In silver, the free electrons shake with the light and send out waves of their own. Going forward, these cancel the light, so nothing gets deep. Going backward, they are the reflection. The electrons are hardly disturbed while they swing, so very little energy turns into heat, and about 97 percent goes back. Something black is different. It lets the light in and then absorbs it slowly.",
    },
    step: "Mirrors of metal",
    before: { lesson: "dense-materials", what: "what the two parts of an index mean, and why a wave fades in a metal" },
    make: oneOf({
      1: [
        (r) => {
          const alloy = r.chance(0.5), [what, a, b] = alloy ? [r.pick(["a new alloy", "a thin film", "a coating"]), r.int(3, 35) / 10, r.int(20, 65) / 10] as const : r.pick(SHINY), v = 100 * shine(a, b), lost = r.chance(0.35);
          return calc(r, {
            question: `For yellow light, ${what} has ${alloy ? "" : "about "}n₁ = ${a} and n₂ = ${b}. Light falls straight on from air. What percent of it ${lost ? "is absorbed" : "comes back"}?`,
            value: lost ? 100 - v : v, unit: "%", hint: "Top: (n₁ − 1)² + n₂². Bottom: (n₁ + 1)² + n₂².", why: `${num((a - 1) ** 2 + b * b)} ÷ ${num((a + 1) ** 2 + b * b)} = ${num(v / 100)}${lost ? `, so ${num(100 - v)} percent is absorbed` : ""}.`,
            wrong: [[lost ? 100 - 100 * straight(1, a) : 100 * straight(1, a), "left-one-out", "You left out n₂. That would make it a clear material, and it isn't one.", `((${a} − 1) ÷ (${a} + 1))² = ${num(straight(1, a))}`, ...(lost ? [`100 − ${num(100 * straight(1, a))} = ${num(100 - 100 * straight(1, a))}`] : [])], [lost ? 100 - v * (v / 100) : v * (v / 100), "field-for-energy", "You squared one time too many. This formula is already built from squares."], [lost ? 100 - 100 * Math.sqrt(v / 100) : 100 * Math.sqrt(v / 100), "field-for-energy", "You took a square root. The formula already gives the share of the light."], [lost ? v : 100 - v, "stopped-early", lost ? "That's what comes back. The question asks for the rest." : "That's what is absorbed. The question asks for what comes back."], [lost ? 100 - 100 * shine(b, a) : 100 * shine(b, a), "wrong-way-round", "The two parts traded places. The 1 for the air goes with n₁."]],
            solution: [`n₂² = ${num(b * b)}.`, `Top: (${a} − 1)² + ${num(b * b)} = ${num((a - 1) ** 2 + b * b)}. Bottom: (${a} + 1)² + ${num(b * b)} = ${num((a + 1) ** 2 + b * b)}.`, `${num((a - 1) ** 2 + b * b)} ÷ ${num((a + 1) ** 2 + b * b)} = ${num(v / 100)}, so ${num(v)} percent comes back.`, ...(lost ? [`The rest, ${num(100 - v)} percent, is absorbed close to the surface.`] : [])],
            sense: v > 85 ? "That's a good mirror. This is why we use silver, aluminum and gold." : v > 70 ? "It's bright, but not good enough for a fine mirror." : "It looks gray rather than bright, because a large part is absorbed.",
            proof: () => { const [re, im] = [2 * (1 + a), 2 * b].map((x) => x / ((1 + a) ** 2 + b * b)), into = a * (re * re + im * im); return lost ? 100 * into : 100 - 100 * into; },
          });
        },
      ],
      2: [
        (r) => {
          const [what, a, b] = r.pick(SHINY.filter(([m, x, y]) => shine(x, y) > 0.7 && m !== "sodium" && m !== "mercury")), R = shine(a, b), k = r.pick([2, 3, 4, 5, 6, 8]), v = 100 * R ** k, story = r.pick([`${k} mirrors of ${what} send a beam around corners`, `An instrument has ${k} mirrors of ${what}, one after the other`, ...(/silver|aluminum/.test(what) ? [`In a hall of mirrors you see an image that has reflected from ${k} mirrors of ${what}`] : [])]);
          return calc(r, {
            question: `${story}. For this light ${what} has n₁ = ${a} and n₂ = ${b}, and the light hits each mirror nearly straight on. What percent is left after the last one?`,
            value: v, unit: "%", hint: "Work out one mirror first. Then multiply its share once for each mirror.", why: `One mirror sends back ${num(R)}. After ${k} of them you multiply ${num(R)} by itself, ${k} factors in all: ${num(R ** k)}.`,
            wrong: [[100 - 100 * k * (1 - R), "equal-amounts", "You took off the same amount for each mirror. But the later ones get less light, so they lose less.", `100 − ${k} × ${num(100 * (1 - R), 4)} = ${num(100 - 100 * k * (1 - R))}`], [100 * R, "left-one-out", `That's after one mirror, and there are ${k}.`], [100 * R ** (2 * k), "field-for-energy", "You squared each share. The formula already gives the share of the light."], [100 - v, "stopped-early", "That's what has been lost along the way."]],
            solution: [`One mirror: (${num((a - 1) ** 2)} + ${num(b * b)}) ÷ (${num((a + 1) ** 2)} + ${num(b * b)}) = ${num(R)}.`, "Each mirror sends on the same share of whatever reaches it.", `Multiply ${num(R)} by itself, ${k} factors in all, and you get ${num(R ** k)}.`, `So ${num(v)} percent is left.`],
            sense: v < 50 ? "More than half is gone. That's why good instruments have as few mirrors as possible, or special ones." : R > 0.9 ? "You'd notice the loss, even though each mirror by itself looks nearly perfect." : "That's a big loss for so few mirrors. For a job like this, people use silver or special coatings.",
            proof: () => { let left = 100; for (let i = 0; i < k; i++) left -= (left * 4 * a) / ((a + 1) ** 2 + b * b); return left; },
          });
        },
        (r) => {
          const [what, one, two] = r.pick([["Gold", ["red", 0.16, 3.4], ["blue", 1.5, 1.9]], ["Gold", ["red", 0.16, 3.4], ["green", 0.95, 1.9]], ["Copper", ["red", 0.21, 3.6], ["blue", 1.2, 2.4]], ["Copper", ["red", 0.21, 3.6], ["green", 1, 2.6]], ["Silver", ["red", 0.14, 4.1], ["blue", 0.15, 2.5]], ["Brass", ["red", 0.45, 3.4], ["blue", 1.45, 1.9]]] as const), [ca, a1, b1] = one, [cb, a2, b2] = two, k = r.pick([1, 1, 2, 3]), Ra = shine(a1, b1), Rb = shine(a2, b2), v = (Ra / Rb) ** k;
          if (v < 1.03) return null;
          return calc(r, {
            question: `${what} has n₁ = ${a1} and n₂ = ${b1} for ${ca} light, and n₁ = ${a2} and n₂ = ${b2} for ${cb} light. Light with equal amounts of both falls straight on${k > 1 ? ` and reflects from ${k} such mirrors in a row` : ""}. How many times as much ${ca} light as ${cb} light ${k > 1 ? "leaves the last one" : "comes back"}?`,
            value: v, unit: "times", hint: `Work out the share that comes back for each color, then divide${k > 1 ? ". Every mirror does the same thing again" : ""}.`, why: `${capital(ca)}: ${num(Ra)}. ${capital(cb)}: ${num(Rb)}. ${num(Ra)} ÷ ${num(Rb)} = ${num(Ra / Rb)}${k > 1 ? `, and ${k} mirrors in a row make ${num(v)}` : ""}.`,
            wrong: [[1 / v, "wrong-way-round", `That's upside down. It's how much ${cb} light there is compared to ${ca}.`, `1 ÷ ${num(v)} = ${num(1 / v)}`], [b1 / b2, "left-one-out", "You compared only the fading parts, but the whole formula counts.", `${b1} ÷ ${b2} = ${num(b1 / b2)}`], ...(k > 1 ? [[Ra / Rb, "left-one-out", `That's after one mirror, but the light reflects from ${k}.`] as [number, string, string], [k * (Ra / Rb), "equal-amounts", "Each mirror multiplies by the same factor again. You multiplied by the number of mirrors."] as [number, string, string]] : []), [straight(1, a1) / straight(1, a2), "left-one-out", "You left out n₂. Without it this would be a clear material."], [1, "one-color", "A metal treats colors differently, because both parts of its index change with the color."]],
            solution: [`${capital(ca)}: (${num((a1 - 1) ** 2)} + ${num(b1 * b1)}) ÷ (${num((a1 + 1) ** 2)} + ${num(b1 * b1)}) = ${num(Ra)}.`, `${capital(cb)}: (${num((a2 - 1) ** 2)} + ${num(b2 * b2)}) ÷ (${num((a2 + 1) ** 2)} + ${num(b2 * b2)}) = ${num(Rb)}.`, `Red compared to ${cb}: ${num(Ra)} ÷ ${num(Rb)} = ${num(Ra / Rb)}.`.replace("Red", capital(ca)), ...(k > 1 ? [`Each of the ${k} mirrors multiplies by this again, and that makes ${num(v)}.`] : [])],
            sense: what === "Silver" ? "Silver treats all colors almost the same, so it looks white." : `That's why ${what.toLowerCase()} looks ${what === "Copper" ? "reddish" : "yellow"}. Look into a folded sheet of it, where the light bounces back and forth, and the color gets deeper.`,
            proof: () => { const back = (a: number, b: number) => { let left = 1; for (let i = 0; i < k; i++) left -= (left * 4 * a) / ((a + 1) ** 2 + b * b); return left; }; return back(a1, b1) / back(a2, b2); },
          });
        },
      ],
      3: [
        (r) => {
          const [what, a, b] = r.pick(SHINY.filter(([m]) => m !== "sodium" && m !== "mercury")), [cover, n] = r.pick([["glass, n = 1.52", 1.52], ["clear plastic, n = 1.49", 1.49], ["water, n = 1.33", 1.33], ["heavy glass, n = 1.8", 1.8], ["oil, n = 1.47", 1.47]] as const), v = (100 * ((a - n) ** 2 + b * b)) / ((a + n) ** 2 + b * b), air = 100 * shine(a, b);
          return calc(r, {
            question: `A layer of ${what}, n₁ = ${a} and n₂ = ${b}, is behind ${cover}, and the light comes from there, straight onto the metal. What percent comes back from the metal itself?`,
            value: v, unit: "%", hint: "The 1 in the formula is the index of air. What takes its place now?", why: `Now the near side has an index of ${n}: ((${a} − ${n})² + ${num(b * b)}) ÷ ((${a} + ${n})² + ${num(b * b)}) = ${num(v / 100)}.`,
            wrong: [[air, "one-side-only", "That's the metal in air. Here the light comes from a material with a larger index.", `(${num((a - 1) ** 2)} + ${num(b * b)}) ÷ (${num((a + 1) ** 2)} + ${num(b * b)}) = ${num(air / 100)}`], [100 * straight(n, a), "left-one-out", "You left out n₂, and that's the part that makes the metal a mirror."], [100 - v, "stopped-early", "That's what the metal absorbs."], [v * (v / 100), "field-for-energy", "You squared one time too many. The formula already gives the share of the light."]],
            solution: [`The rule compares two sides. The near side isn't air anymore, so ${n} takes the place of the 1.`, `Top: (${a} − ${n})² + ${num(b * b)} = ${num((a - n) ** 2 + b * b)}.`, `Bottom: (${a} + ${n})² + ${num(b * b)} = ${num((a + n) ** 2 + b * b)}.`, `Divide them: ${num(v / 100)}, or ${num(v)} percent.`],
            sense: `In air it would be ${num(air)} percent. ${v < air ? "The cover makes the jump to the metal a little smaller, so a little less comes back. That's one more reason to put the metal on the front of the glass, as in a telescope." : "Here the jump is bigger, so a little more comes back."}`,
            proof: () => { const m = a / n, w = b / n; return 100 - (400 * m) / ((m + 1) ** 2 + w * w); },
          });
        },
        (r) => {
          const a = r.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), p = r.pick([50, 60, 70, 75, 80, 85, 90, 95]), R = p / 100, v2 = (R * (a + 1) ** 2 - (a - 1) ** 2) / (1 - R), v = Math.sqrt(v2);
          if (!(v2 > 0.3)) return null;
          return calc(r, {
            question: `For a certain color, a coating has the first part n₁ = ${a}. It should send back ${p} percent of the light that falls straight on. How large does its fading part n₂ have to be?`,
            value: v, unit: "", hint: "Call n₂² = x. Then (n₁ − 1)² + x has to be the share you want of (n₁ + 1)² + x. Solve for x and take the square root.", why: `${num((a - 1) ** 2)} + x = ${R} × (${num((a + 1) ** 2)} + x) gives x = ${num(v2)}, and its square root is ${num(v)}.`,
            wrong: [[v2, "stopped-early", "That's the square of n₂. Take the square root."], [Math.sqrt((R * (a + 1) ** 2) / (1 - R)), "left-one-out", "You left out the (n₁ − 1)² on top.", `√(${num(R * (a + 1) ** 2)} ÷ ${num(1 - R)}) = ${num(Math.sqrt((R * (a + 1) ** 2) / (1 - R)))}`], [Math.sqrt((R * (a + 1) ** 2 + (a - 1) ** 2) / (1 - R)), "wrong-way-round", "When the (n₁ − 1)² moves to the other side, it gets a minus, not a plus."], [Math.sqrt(R / (1 - R)) * 2, "left-one-out", `You left out n₁. That shortcut only works for n₁ = 1, and here it's ${a}.`]],
            solution: [`Let x be n₂². The share is (${num((a - 1) ** 2)} + x) ÷ (${num((a + 1) ** 2)} + x) = ${R}.`, `Multiply out: ${num((a - 1) ** 2)} + x = ${num(R * (a + 1) ** 2)} + ${R} x.`, `So ${num(1 - R)} x = ${num(R * (a + 1) ** 2 - (a - 1) ** 2)}, and x = ${num(v2)}.`, `n₂ = √${num(v2)} = ${num(v)}.`],
            sense: `In a layer like this, the field is down to 37 percent after 1/${num(2 * Math.PI * v)} of a wavelength. ${v > 3 ? "Real metals reach 3 to 8." : "Many metals and strong dyes can do that."}`,
            proof: () => solve((x) => 1 - (4 * a) / ((a + 1) ** 2 + x * x) - R, 0.01, 60),
          });
        },
      ],
    }),
  },
  {
    id: "own-color", name: "What it absorbs most, it reflects most", concept: true,
    spot: "A dye, an ink or a metal shows one color in its shine and a different one in the light that goes through.",
    teach: [
      "Put a drop of blue ballpoint ink on a white plate. Spread out thin, it's blue. Let a thick drop dry and tilt it, and it gleams reddish, like copper. It's the same ink, so the shine of a thing and its usual color must come about in different ways.",
      "The usual color is what's left over. Light has gone into the thin layer, reflected from the white plate and come back out, and along the way the dye has absorbed some of it. This ink absorbs red and yellow light, so blue is left.",
      "The shine never went in. It reflected at the surface, and how much reflects depends on how quickly the wave dies out inside. The color that the dye absorbs most strongly fades fastest, so its n₂ is largest, and the surface sends much of it back. For that one color, the dye is almost a metal.",
      "So the two colors are nearly opposite. You only see this when the dye is strong, tightly packed and smooth. Thin it out and n₂ gets small, and all you have left is the plain white gloss of varnish.",
    ],
    see: {
      demo: { plot: "dyemirror" },
      guess: "Set the strength to 0.1, a thin solution. The peak shows how strongly light fades at each color. How much comes back near the peak, almost nothing or a lot? Then push the strength up to 1 and to 1.5.",
      saw: "At 0.1 only 5 percent comes back at the natural frequency. At 1 it's 66 and at 1.5 it's 75 percent, almost like a metal, while low frequencies far to the left still give only 5 and 11 percent. So the shine takes on the color that the dye absorbs most.",
    },
    plan: [
      "Ask which light reaches your eye. Did it reflect at the surface, or has it been inside?",
      "Light that has been inside is missing the color that was absorbed.",
      "Light from the surface of a strong dye has the most of exactly that color.",
      "Check that the dye is strong, packed and smooth. If it's thin or loose, the gloss is white, or there isn't any.",
    ],
    say: {
      ask: "Gold is yellow. So why is the light that comes through a very thin gold leaf greenish?",
      points: ["Yellow and red reflect at the surface", "So they're missing from the light that goes in", "Blue is absorbed on the way through", "Green gets through best"],
      model: "Gold reflects yellow and red light at its surface, and that's the color we see. Light that was reflected can't go through, so the light that gets into the leaf is already missing most of its red and yellow. The blue gets in, but the gold absorbs it on the way. What comes out the back is mostly green. So the leaf has two colors, one for the light it reflects and one for the light it lets through.",
    },
    step: "Gold, seen from both sides",
    make: fromCases({
      1: [
        (r) => {
          const [dye, solution, takes, shine] = r.pick([["Crystal violet", "a deep violet", "yellow and green", "a golden green"], ["Potassium permanganate, a dark salt,", "purple", "green", "a bronze green"], ["Magenta printer dye", "a purplish red", "green", "a greenish gold"], ["Rhodamine, a cloth dye,", "a bright pink", "green", "a bright green"], ["Methylene blue, a dye used to stain cells,", "a deep blue", "red", "a coppery red"]] as const);
          return {
            question: `${dye} colors water ${solution}, because it absorbs ${takes} light very strongly. What color is the shine of its smooth, dry crystals?`,
            right: [`${capital(shine)}, gleaming like metal`, `The color it absorbs most strongly is also the one its surface reflects most strongly, and that's ${takes}.`],
            wrong: [["The same as the water", "That color is what's left after the light has gone through the dye. The shine has never been inside.", "one-color"], ["White, like the gloss of glass", "Clear glass treats all colors the same. A strong dye doesn't, because it's almost a metal for the color it absorbs.", "rule-of-glass"], ["None, a crystal that dark absorbs everything", "It absorbs whatever gets in. But a large part of the light that it stops so quickly never gets in.", "light-is-a-ball"]],
            solution: [`In water the light goes through, and the dye takes out the ${takes}. What's left gives the water its color.`, "The shine of a crystal is light that reflected at its surface.", `${capital(takes)} light fades fastest in the crystal, so its n₂ is largest, and the surface reflects a lot of it.`, `So the shine is ${shine}.`],
            sense: "The two colors are nearly opposite, just like dry blue ink and its reddish gleam.",
            because: "Crush the crystals to a fine powder. The gleam is gone, and the powder's color is closer to that of the solution, because now the light goes through thin bits again.",
          };
        },
        (r) => {
          const [thing, color] = r.pick([["A red car with a coat of clear varnish", "red"], ["A shiny green apple", "green"], ["A blue plate with a clear glaze", "blue"], ["A polished brown shoe", "brown"]] as const);
          return {
            question: `${thing} sits in the sunshine. Where it reflects the Sun, the bright spot is white, not ${color}. Why?`,
            right: ["The spot is light that reflected at the clear outer layer", `This layer has nearly the same index for all colors, so it treats them all the same. The ${color} comes from light that has been deeper inside.`],
            wrong: [["The spot is so bright that it bleaches the color away", "Take a very dark photo of the spot, and it's still white. There was never any color in it.", "what-you-notice"], [`The surface reflects more of the ${color}, but mixed with sunlight`, "The outer layer is clear and doesn't favor any color. It reflects 4 percent of each.", "one-color"], ["The coat absorbs the color at this spot", "The coat is clear and absorbs nothing. The light in the spot never got as far as the color underneath.", "light-is-a-ball"]],
            solution: ["Two kinds of light come from it. One reflected right away at the clear outer surface. The other went in, met the color underneath and came back out.", "The first has the color of the Sun, because the 4 percent is the same for all colors.", `The second is missing whatever was absorbed inside. It gives the ${color}, but it goes off in all directions, so not much of it goes in any one direction.`],
            sense: "Painters know this. They put a white dot on an apple, never a bright green one.",
            because: "Look at the spot through a polarizing filter near 56° and turn the filter. The white goes away and the plain color underneath is left.",
          };
        },
        (r) => {
          const metal = r.pick(["gold", "copper", "brass"]), [back, lost] = metal === "copper" ? ["red and orange", "blue and green"] : ["red and yellow", "blue"];
          return {
            question: `White light falls on polished ${metal}, and the shine is ${metal === "copper" ? "reddish" : "yellow"}. What happens to the ${lost} part of the light?`,
            right: ["More of it gets in, and the metal absorbs it", `The metal doesn't stop ${lost} light as sharply, so less of it reflects. Whatever gets in ends up as heat.`],
            wrong: [["It's changed into the color of the metal", "Light keeps its frequency when it reflects. Nothing changes color here, some of the light is just missing.", "one-color"], ["It goes through the metal", "A piece as thick as a coin lets nothing through. Only a leaf thinner than a wavelength of light does that.", "light-is-a-ball"], ["It reflects just as well, but our eyes don't notice it", "Then the shine would be white, like silver's. If you measure it, only around half of it or less comes back.", "what-you-notice"]],
            solution: [`The surface reflects ${back} light very well, about 90 percent or more.`, `It reflects much less of the ${lost} light, ${metal === "copper" ? "only a little more than half" : "only about 40 percent"}.`, "The rest gets into the metal and fades within a few tens of nanometers. Its energy ends up as heat.", "So what comes back is white light with one part weakened, and that's where the color comes from."],
            sense: "Silver reflects nearly all colors equally. To our eyes, that's the whole difference between silver and gold.",
            because: "In a very thin leaf that light hasn't been completely absorbed yet, and there you can see that it does get in.",
          };
        },
        () => ({
          question: "On paper, a blue ink is blue. A thick drop of the same ink, dried on glass, has a reddish shine. What's different?",
          right: ["On the drop, we see light from its surface", "On paper the light goes through the thin ink, and we see what's left over. The thick, smooth drop shows us what its surface reflects."],
          wrong: [["The ink changes when it dries", "It's dry on paper too. The difference is how thick and smooth it is.", "one-color"], ["The thick drop absorbs the blue", "This ink absorbs red, not blue. If it absorbed blue, it wouldn't look blue on paper.", "one-color"], ["It's the reflection of something red in the room", "Then you'd see it on a black plate too. Try it, and only the ink shines like this.", "what-you-notice"]],
          solution: ["On paper the ink is a thin layer. Light goes through it, reflects from the white fibers and comes back through it.", "Along the way the ink absorbs red and yellow, and blue is left.", "The thick drop doesn't let anything through, so all you see is light from its smooth surface.", "And what the ink reflects most is what it stops most strongly, which is red."],
          sense: "Tilt a page full of heavy ballpoint writing, and you can see this gleam.",
          because: "Dissolve the drop again and it's blue once more, so the ink hasn't changed at all.",
        }),
      ],
      2: [
        (r) => {
          const [what, use] = r.pick([["the visor of an astronaut's helmet", "It should keep sunlight from blinding you or heating your face"], ["the windows of an office tower", "It should keep the rooms cool"], ["the face shield of a firefighter", "It should keep out the heat of the fire"]] as const);
          return {
            question: `A gold film, much thinner than a wavelength of light, covers ${what}. ${use}, but you can still see through it. How can the same film reflect heat and let light through?`,
            right: ["Gold is a better mirror for infrared than for green light", "Both parts of its index depend on the color. In the infrared n₂ is very large, but in the green it's small enough for a thin film to let some light through."],
            wrong: [["The film has holes, and light is small enough to go through", "The film has no holes. Light gets through because its field hasn't faded away completely in such a thin layer.", "light-is-a-ball"], ["Gold is yellow, so it lets only yellow through", "It reflects yellow. What gets through is mostly green.", "one-color"], ["The film absorbs the heat and keeps it", "Then it would get hot itself and warm whatever is behind it. It reflects the heat.", "light-is-a-ball"]],
            solution: ["How much a metal reflects depends on n₁ and n₂, and both change with the color.", "In the infrared the electrons easily keep up with the wave, so n₂ is large and nearly everything reflects.", "For green light n₂ is only about 2, and the film is so thin that a good part of the field is still there at the back.", "So the heat is reflected, and enough light comes through to see, with a greenish tint."],
            sense: "It's the gold leaf from the lesson, put to use.",
            because: "Look through a visor like this at a lamp and the light is greenish. Look at it from outside and it's golden. Whatever reflects is missing from the light that goes through.",
          };
        },
        (r) => {
          const [loose, solid] = r.pick([["Soot", "polished graphite"], ["Fresh, fine silver powder", "a silver coin"], ["Very fine gold powder", "a gold ring"], ["Very fine platinum powder", "a platinum ring"]] as const), black = loose === "Soot" ? "Both are carbon." : "Both are the same metal.";
          return {
            question: `${loose} is dull and dark, but ${solid} shines like a metal. ${black} Why doesn't the loose one shine?`,
            right: ["It has no sharp surface, so the light slips in between", "Going from air into a loose heap, the index rises gradually, so little reflects. The light that gets in meets one grain after another and is absorbed bit by bit."],
            wrong: [["The loose grains let the light through", "Even a thin layer hides what's behind it. The light goes in and doesn't come out again.", "light-is-a-ball"], ["The grains have lost their electrons", "Press or melt them together, and the shine comes back.", "one-color"], ["Each grain reflects light, so a heap should really be brighter", "Each one does reflect some, but mostly deeper into the heap, where it's absorbed in the end.", "waves-as-numbers"]],
            solution: ["To reflect strongly, a material needs a large n₂ and also a sharp surface.", "The solid piece has both, with a flat surface where the index jumps all at once.", "A heap of fine grains is mostly air, so the light doesn't meet a sharp surface and slips in.", "Then it bounces from grain to grain, and part of it is absorbed each time. Almost nothing finds its way out."],
            sense: "The blackest paints in the world work like this. They're a forest of thin carbon tubes with a lot of air in between.",
            because: "Rub the powder hard with a smooth stone, and it starts to shine where you rubbed. The material was fine all along, and only the surface was missing.",
          };
        },
        (r) => {
          const n = r.pick([["a glass of water with a drop of it", "a purplish red"], ["a thin coat of paint with a little of it", "a purplish red"]] as const);
          return {
            question: `A dye that absorbs green very strongly has crystals with a green gleam. Now look at ${n[0]}. Its color is ${n[1]}, but its surface has only a plain white gloss. Where did the green gleam go?`,
            right: ["With so little dye, the surface hardly reflects any extra green", "The gleam needs a large n₂. With few dye molecules in each cubic meter n₂ is tiny, so the surface acts almost like that of the clear liquid."],
            wrong: [["The water has washed the green out of the dye", "The dye was never green. Its molecules are the same, and there are just fewer of them.", "one-color"], ["It's as strong as before, but the red hides it", "It would be easy to see, because a gleam comes back in just one direction. It isn't there.", "what-you-notice"], ["Now the surface absorbs the green instead of reflecting it", "The surface absorbs nothing. The green gets in and is absorbed slowly, deeper inside.", "light-is-a-ball"]],
            solution: ["Near a strong resonance, how much a surface reflects depends on n₂.", "And n₂ depends on how many dye molecules there are in each cubic meter. In the crystal they're side by side, but here they're far apart.", "So n₂ is nearly zero, and all that's left is the jump to the clear liquid, which reflects a few percent of every color.", "The green now goes in and is absorbed inside."],
            sense: "Let the liquid dry up in a smooth dish, and if there's enough dye, the gleam comes back.",
            because: "In the lesson's graph, weaken the dye from 1 to 0.1, and the reflection at its color drops from two thirds to 5 percent.",
          };
        },
        () => ({
          question: "Some heavy blue jeans dyed with real indigo have a coppery sheen where the cloth was beaten smooth. Indigo absorbs orange and red. Why does beating bring out the sheen?",
          right: ["The dye gets a smooth, dense surface that can gleam", "A surface like that reflects a lot of the orange that the dye absorbs so strongly. In loose cloth, light goes through thin bits of dye, and that gives blue."],
          wrong: [["The beating turns the dye into a different one", "Wash and rub the cloth, and the plain blue comes back. It's the same dye.", "one-color"], ["Smooth cloth reflects the orange light of the Sun", "White cloth beaten smooth has a white shine. The color comes from the dye.", "what-you-notice"], ["The dye gets so thin that orange shines through", "The dye absorbs orange, so light that goes through it is blue, whether the layer is thin or thick.", "one-color"]],
          solution: ["Indigo absorbs orange and red most strongly, so for these colors its n₂ is large.", "In loose cloth, light goes in and out through many thin bits of dyed fiber. It has been inside, so it's blue.", "Beaten flat, the dye forms a smooth surface. Now part of the light reflects there, and that part is mostly orange and red."],
          sense: "It's the reddish gleam of thick blue ink again, but on cloth.",
          because: "You only see the sheen at a certain angle, like the image in a mirror. So it's light from a surface, not light that has been inside.",
        }),
      ],
      3: [
        (r) => {
          const [salt, wave] = r.pick([["Table salt", "50 µm"], ["Quartz", "9 µm"], ["Potassium bromide, a relative of table salt,", "80 µm"]] as const);
          return {
            question: `${salt} is clear for visible light. In the infrared, its atoms swing strongly at a wavelength of about ${wave}. Infrared light of all wavelengths falls on a polished plate of it. What the plate reflects falls on a second plate, and so on, five times. What's left after the last one?`,
            right: [`Almost only light around ${wave}`, "The crystal absorbs most strongly at this wavelength, so its surface reflects most of it. All the other light mostly goes into the first plate or two and isn't sent on."],
            wrong: [[`Everything except light around ${wave}`, "That's what gets through a thin plate. Here the light reflects from the surfaces.", "one-color"], ["All wavelengths equally, about 4 percent at each plate", "That's the rule for a clear material, and it doesn't hold near a strong resonance.", "rule-of-glass"], ["Nothing, since the crystal absorbs this light", "It absorbs whatever gets in. But at that wavelength its surface is almost like metal, so little gets in.", "light-is-a-ball"]],
            solution: [`At about ${wave} the light matches the resonance of the atoms, so n₂ is large there.`, "A large n₂ means a strong reflection, here about 80 percent or more at each plate.", "For most other wavelengths the crystal is an ordinary clear material and reflects only a few percent.", "After five plates, 0.8 multiplied five times leaves a third of the one kind. For the other kind, 0.04 multiplied five times leaves less than a millionth."],
            sense: "Before there were good filters, people really did make pure infrared light this way. They called it the light that's left over.",
            because: "It's the green gleam of a dye crystal, moved to the infrared. The only difference is that whole atoms swing here instead of electrons.",
          };
        },
        () => ({
          question: "A very thin film of a dye that strongly absorbs red lies on clear glass. You look at a white lamp first through the film, and then at the lamp's image in its surface. What do you see?",
          right: ["Bluish green through it, and a reddish image in its surface", "The light that goes through is missing the red. The light that reflects at the surface has extra red."],
          wrong: [["Bluish green both times, the color of the dye", "That's the color that's left after the light has gone through. The image comes from the surface.", "one-color"], ["Reddish both times, since the dye is made for red", "The dye absorbs red, so there's hardly any left in the light that has gone through.", "one-color"], ["Bluish green through it, and a white image in its surface", "White would be right for clear glass. But for red light this dye has a large n₂.", "rule-of-glass"]],
          solution: ["Through the film, red is taken out of the white, and bluish green is left.", "At the surface, the red wave is stopped quickly because its n₂ is large, so more red reflects than any other color.", "So the image of the lamp is reddish.", "The two fit together, because whatever reflects or gets absorbed is missing from the light that goes through."],
          sense: "Gold is the best-known example. It's yellow from the front, and greenish when you hold it up to the light.",
          because: "Follow the red light: part of it reflects, part is absorbed, and almost none goes through. Nearly all the blue-green light goes through, so little is left to reflect.",
        }),
        (r) => {
          const [a, b] = r.pick([["silver", "black velvet"], ["polished aluminum", "a chimney full of soot"], ["a tin can", "a black felt hat"]] as const);
          return {
            question: `Light dies out in ${a} within a few tens of nanometers. In ${b} it takes many thousands of times that. Which of the two absorbs more of the light that falls on it?`,
            right: [`${capital(b)}`, "It stops the light so gently that nearly all of it gets in first. The metal stops the light so sharply that it reflects."],
            wrong: [[`${capital(a)}, because light fades faster in it`, "Fading fast means the wave is stopped right away. Then most of its energy goes back instead of turning into heat.", "light-is-a-ball"], ["Both the same, since nothing gets through either of them", "It's true that nothing gets through. But light can either go back or turn into heat, and that's where they differ.", "left-one-out"]],
            solution: ["No light gets through either of them, so all of it either goes back or turns into heat.", "In the metal n₂ is large. The field is stopped right away, the electrons send out a wave of their own, and nearly all of the energy goes back.", "The dark material has no sharp surface and only a small n₂. Almost nothing reflects, and the light is used up on its long way in.", "So the one that stops the light more gently absorbs more."],
            sense: "Leave them in the sunshine and feel them. The dark one gets hot, but the shiny one hardly does.",
            because: "Check the energy: what comes back and what's absorbed have to make 100 percent. If a metal sends back 90, only 10 is left for heat.",
          };
        },
        () => ({
          question: "A museum wants to show a large crystal of a strong dye so that visitors can see its colored gleam. What matters most?",
          right: ["A smooth face, with lamp and eye at mirror angles to it", "The gleam is light from the surface, so it leaves in only one direction, like the image in a mirror."],
          wrong: [["A strong lamp behind it, so that light comes through", "Light that comes through has the other color, and in a thick crystal nothing gets through at all.", "one-color"], ["A coat of clear varnish, because varnish makes things shine", "Varnish adds its own white gloss and makes the jump to the dye smaller, so the colored gleam gets weaker.", "rule-of-glass"], ["Fine sanding, so that the light comes from everywhere", "Sanding breaks the surface up into slopes. The gleam is scattered and mixed with light from thin bits, and it's gone.", "light-is-a-ball"]],
          solution: ["The gleam is light that reflected at the surface.", "Light like that follows the law of mirrors, so it leaves at the same angle it came in at.", "So the face has to be smooth, and the lamp and the eye have to be at equal angles on opposite sides of the line straight out of it.", "From anywhere else, you only see the dark body of the crystal."],
          sense: "You do the same thing when you tilt a page until the ballpoint ink gleams.",
          because: "Light that has been inside comes out in every direction. If the gleam were that kind of light, it wouldn't matter where you stood.",
        }),
      ],
    }),
  },
  {
    id: "trapped", name: "When nothing gets out",
    spot: "A wave goes from the side with the larger index toward the smaller one, and you want to know the angle beyond which all of it comes back.",
    teach: [
      "Lean a ladder against a wall and pull its foot away. It gets flatter and flatter until it lies on the ground, and it can't get any flatter than that. A beam leaving water does the same. The more it slants inside, the flatter it goes outside. At 48.8° inside, the beam outside lies along the surface, and a beam that slants even more has nowhere left to go.",
      "The waves tell you why. The crests inside and outside have to match up along the surface. Outside, crests along a line can never be closer together than one wavelength. Inside, where the waves are shorter, they can. So if the crests inside are closer together along the surface than any wave outside could manage, no wave outside fits.",
      "Now the number. Outside, sin r would have to be n sin i, and a sine can't be more than 1. So the limit is sin i = outside n ÷ inside n. From glass into air that's 1/1.5, or 41.8°, and for diamond it's only 24°.",
      "It only works from the larger index to the smaller one. For X-rays, air has the larger one, because metals are just below 1. So X-rays that skim along the outside of a metal are totally reflected and stay out of it.",
    ],
    see: {
      demo: { module: "refraction", params: { angle: 40, index1: 1.5, index2: 1 }, sliders: ["angle", "index1", "index2"] },
      guess: "At 40° in glass the beam gets out, very flat, at 74.6°. Now put water, 1.33, on the other side and keep the angle. Will it still get out? And at what angle do you think it gets trapped now?",
      saw: "It gets out easily, at 46.5°. With water outside, the limit is 62.5° instead of 41.8°. The closer the two indexes are, the harder it is to trap the light. And if you swap the materials, nothing is trapped at any angle.",
    },
    plan: [
      "Check the direction. Light is only trapped going from the larger index to the smaller one.",
      "The limit is sin i = small index ÷ large index. Then use sin⁻¹.",
      "Compare it with the angle in the question, measured from straight on.",
      "If the question has a depth or a width, draw the triangle. The tangent of the angle is width ÷ depth.",
    ],
    say: {
      ask: "Why does a diver see the whole world above the water in one round, bright window?",
      points: ["Light from outside bends toward the vertical when it goes in", "Even light that skims the water goes in at only 48.8 degrees", "So all the light from above arrives inside this cone", "Beyond it, the diver sees the surface as a mirror"],
      model: "All the light from above has to go through the surface, and there it bends toward the vertical. Even light from the horizon, which just skims the water, goes in at 48.8 degrees. So everything above the water, from horizon to horizon, reaches the diver inside a cone with that angle, and that's the bright window. If the diver looks farther to the side, no light from outside can come from there. The surface is a mirror there and shows the dark water below.",
    },
    step: "Coming near the limit",
    before: { lesson: "least-time", what: "how a beam bends at a surface, and the angle beyond which it can't get out" },
    make: oneOf({
      1: [
        (r) => {
          const [what, n0] = r.pick(CLEAR), n = r.chance(0.4) ? n0 : round(1.3 + 0.02 * r.int(0, 70), 3), name = n === n0 ? what : clearThing(r, n), v = arcsin(1 / n);
          return calc(r, {
            question: `Light inside ${name}, n = ${n}, comes to the surface, with air outside. Beyond what angle from straight on does none of it get out?`,
            value: v, unit: "°", hint: "At the limit, the beam outside lies along the surface, and its sine is 1.", why: `${n} × sin i = 1, so sin i = ${num(1 / n)} and i = ${num(v)}°.`,
            wrong: [[90 - v, "angle-from-surface", "That's the angle from the surface. Count from the line straight out of it.", `90 − ${num(v)} = ${num(90 - v)}°`], [Math.atan(n) / DEG, "other-shaking", "That's Brewster's angle, where one kind of shaking doesn't come back. It uses the tangent, and here it's for light from outside."], [1 / n, "stopped-early", "That's the sine of the angle. The sin⁻¹ key turns it into degrees.", `1 ÷ ${n} = ${num(1 / n)}`], [v * DEG, "size-lost", "Your calculator gave you radians. Set it to degrees."]],
            solution: ["Along the surface the waves have to stay in step: n sin i = sin r.", `Outside, the sine can't be more than 1, so the limit is sin i = 1 ÷ ${n} = ${num(1 / n)}.`, `sin⁻¹(${num(1 / n)}) = ${num(v)}°.`],
            sense: n > 2 ? "With such a small angle, most of the light bounces around inside before it finds a way out. That helps make a stone sparkle." : "For water it's 48.8° and for glass about 42°. The larger the index, the smaller the angle.",
            proof: () => { let i = 0; while (n * sin(i) < 1) i += 0.01; return i; },
          });
        },
        (r) => {
          const [what, n] = r.pick(CLEAR.filter((x) => x[1] < 1.8)), limit = arcsin(1 / n), i = 5 * r.int(4, 16), inward = r.chance(0.25), a = inward ? 1 : n, b = inward ? n : 1, gone = (a * sin(i)) / b > 1, out = bend(a, b, i);
          if (Math.abs(i - limit) < 2.5) return null;
          const all = "All of it comes back, and none goes on", part = (angle: number) => `Part of it comes back, and part goes on at ${num(angle)}°`, none = (angle: number) => `None comes back, and all goes on at ${num(angle)}°`, some = part(out), turned = bend(1, n, i), side = inward ? `from air into ${what}, n = ${n}` : `from ${what}, n = ${n}, into air`;
          return told(
            `Light travels toward a flat surface, ${side}, at ${i}° from straight on. What happens there?`,
            gone ? [all, `${n} × sin ${i}° = ${num(n * sin(i))}. That would have to be the sine of the angle outside, but no sine is larger than 1.`] : [some, `${num(a)} × sin ${i}° ÷ ${num(b)} = ${num((a * sin(i)) / b)}, and that's the sine of ${num(out)}°.`],
            gone ? [[part(turned), "You used the rule the wrong way around. When the beam goes out into air it bends away from straight on, not toward it.", "wrong-way-round"], [none(turned), "You used the rule the wrong way around. When the beam goes out into air it bends away from straight on, and here there's no angle left for it.", "wrong-way-round"], [part(i), "The two sides have different indexes, so the beam would have to bend, and here there's no angle left for it.", "left-one-out"]]
              : [[all, inward ? "Light is only trapped when it comes from the side with the larger index. Here it comes from air." : `That only starts beyond ${num(limit)}°. Here ${n} × sin ${i}° is still less than 1.`, inward ? "wrong-way-round" : "left-one-out"], [none(out), "The angle is right. But part of the light reflects wherever the index jumps.", "one-side-only"], [part(i), "That's the angle it came in at. The two sides have different indexes, so the beam bends at the surface.", "left-one-out"]],
            [`To go on, the light would need sin r = ${num(a)} × ${num(sin(i))} ÷ ${num(b)} = ${num((a * sin(i)) / b)}.`, gone ? "A sine can't be larger than 1, so there's no direction in which it could go on." : `That's less than 1, so there is such a direction: ${num(out)}°.`, gone ? `All of it comes back. The limit is at ${num(limit)}°, and ${i}° is beyond it.` : inward ? "Light coming from the side with the smaller index always finds a way in. A small part reflects at the jump." : `The limit is at ${num(limit)}°, and ${i}° is still below it. Part of the light reflects at the jump, as always.`],
            gone ? "Glass fibers and good binoculars depend on this." : inward ? "That's why you can see into a pool even when you look at it from the side at a flat angle." : "Up close to the limit, the part that comes back grows very quickly.",
            // Crests along the border: inside they may lie closer together than any wave on the far side can have them.
            () => (1 / (a * sin(i)) < 1 / b ? all : some),
          );
        },
      ],
      2: [
        (r) => {
          const [story, a, b] = r.pick([["The core of a glass fiber has n = 1.48 and its coat n = 1.46", 1.48, 1.46], ["A plastic fiber has a core with n = 1.49 and a coat with n = 1.4", 1.49, 1.4], ["A diamond, n = 2.42, is in water, n = 1.33", 2.42, 1.33], ["A glass prism, n = 1.52, is under water, n = 1.33", 1.52, 1.33], ["A layer of oil, n = 1.47, floats on water, n = 1.33, and the light comes from the oil", 1.47, 1.33], ["A sapphire, n = 1.77, is held by clear glue, n = 1.5, and the light comes from the sapphire", 1.77, 1.5], ["Heavy glass, n = 1.8, touches alcohol, n = 1.36, and the light comes from the glass", 1.8, 1.36], ["A piece of clear plastic, n = 1.59, is frozen in ice, n = 1.31", 1.59, 1.31], ["A block of quartz glass, n = 1.46, is in water, n = 1.33", 1.46, 1.33], ["A salt crystal, n = 1.54, is in oil, n = 1.47", 1.54, 1.47]] as const), v = arcsin(b / a), flat = r.chance(0.4), w = flat ? 90 - v : v;
          return calc(r, {
            question: `${story}. ${flat ? "Measured from the surface itself, how steep can the light be at most and still be totally reflected?" : "Beyond what angle from straight on is all of the light reflected at the surface?"}`,
            value: w, unit: "°", hint: `Compare one index with the other: sin i = ${b} ÷ ${a}.`, why: `sin i = ${b} ÷ ${a} = ${num(b / a)}, so i = ${num(v)}°${flat ? `, and from the surface that's 90 − ${num(v)} = ${num(w)}°` : ""}.`,
            wrong: [[90 - w, "angle-from-surface", flat ? "That's measured from straight on. The question asks for the angle from the surface." : "That's measured from the surface. The question asks for the angle from straight on.", `90 − ${num(w)} = ${num(90 - w)}°`], [flat ? 90 - arcsin(1 / a) : arcsin(1 / a), "one-side-only", `That's the limit with air on the other side. Here the other side has an index of ${b}.`, `sin⁻¹(1 ÷ ${a}) = ${num(arcsin(1 / a))}°`, ...(flat ? [`90 − ${num(arcsin(1 / a))} = ${num(90 - arcsin(1 / a))}°`] : [])], [flat ? 90 - Math.atan(a / b) / DEG : Math.atan(b / a) / DEG, "other-shaking", "You used the tangent, which belongs to Brewster's angle."], [arcsin(1 / b), "one-side-only", `You used only the index ${b}. The material that the light comes from counts too.`]],
            solution: [`At the limit, the beam on the other side would lie along the surface: ${a} × sin i = ${b} × 1.`, `sin i = ${b} ÷ ${a} = ${num(b / a)}, so i = ${num(v)}°.`, flat ? `Measured from the surface, that's 90 − ${num(v)} = ${num(w)}°. At any flatter angle, all of the light is reflected.` : "At any larger angle, all of the light is reflected."],
            sense: a / b < 1.12 ? "The two indexes are close, so only light that nearly skims the surface is trapped. That's how light travels in a fiber." : "With air on the other side, the limit would be smaller. A neighbor with a higher index than air lets more light out.",
            proof: () => { const i = solve((x) => (a * sin(x)) / b - 1, 0, 90); return flat ? 90 - i : i; },
          });
        },
        (r) => {
          const [what, n] = r.pick([["a pool", 1.33], ["a clear lake", 1.33], ["the sea", 1.34], ["an aquarium", 1.33], ["a tank of alcohol", 1.36]] as const), deep = r.pick(what === "an aquarium" || what === "a tank of alcohol" ? [0.4, 0.5, 0.6, 0.8] : what === "a pool" ? [1, 1.2, 1.5, 1.8, 2, 2.5, 3, 4] : [1, 1.5, 2, 2.5, 3, 4, 5, 8, 10]), i = arcsin(1 / n), w = 2 * deep * Math.tan(i * DEG), lamp = r.chance(0.5);
          return calc(r, {
            question: lamp ? `A small lamp sits ${deep} m deep in ${what}, n = ${n}, and shines in all directions. At the surface, light only comes out through a bright disk. How wide is it, in meters?` : `${r.pick(what === "a tank of alcohol" ? ["A small camera"] : what === "an aquarium" ? ["A fish", "A small camera"] : ["A diver", "A fish", "A small camera"])} looks up from a depth of ${deep} m in ${what}, n = ${n}. The whole world above is squeezed into a round window in the surface. How wide is this window, in meters?`,
            value: w, unit: "m", hint: "Find the angle of the limit. Then draw a triangle with the depth as one side and half the width as the other.", why: `The limit is ${num(i)}°, and ${deep} × tan ${num(i)}° = ${num(w / 2)} m is half the width.`,
            wrong: [[w / 2, "stopped-early", "That's from the middle to the edge. The whole width is twice as much.", `${deep} × ${num(Math.tan(i * DEG))} = ${num(w / 2)} m`], [2 * deep * sin(i), "wrong-way-round", "You used the sine. But the depth isn't the slanted side of the triangle, so width and depth go with the tangent.", `2 × ${deep} × ${num(sin(i))} = ${num(2 * deep * sin(i))} m`], [2 * deep * n, "other-shaking", "You used n as the tangent of the angle, which gives Brewster's angle. Here it's the sine that counts, and it's 1 ÷ n.", `2 × ${deep} × ${n} = ${num(2 * deep * n)} m`], [(2 * deep) / Math.tan(i * DEG), "angle-from-surface", "You measured the angle from the surface. It belongs at the vertical line."]],
            solution: [`Light only gets through up to sin i = 1 ÷ ${n} = ${num(1 / n)}, which is ${num(i)}°.`, `That angle is the same on all sides, so it makes a circle at the surface. In the triangle, tan ${num(i)}° = half the width ÷ depth.`, `Half the width: ${deep} × ${num(Math.tan(i * DEG))} = ${num(w / 2)} m.`, `The whole width is ${num(w)} m.`],
            sense: `That's a little more than twice the depth. ${lamp ? "Outside this disk, none of the lamp's light comes straight out." : "Around the window the surface is a mirror."}`,
            proof: () => { let x = 0; while (n * (x / Math.hypot(x, deep)) < 1) x += deep / 50000; return 2 * x; },
          });
        },
      ],
      3: [
        (r) => {
          const [name, d] = r.pick([["gold", 4.7e-5], ["glass", 7.6e-6], ["platinum", 5.2e-5], ["iridium", 5e-5], ["silicon", 7.6e-6], ["aluminum", 8.5e-6], ["beryllium", 5.3e-6], ["silver", 3e-5]] as const), wave = r.pick([0.07, 0.08, 0.1, 0.12, 0.15]), D = round(d * (wave / 0.154) ** 2, 2), v = Math.acos(1 - D) / DEG;
          return calc(r, {
            question: `For X-rays with a wavelength of ${wave} nm, ${name} has an index that's smaller than 1 by ${num(D)}. So X-rays coming from air can be totally reflected on the outside, but only if they skim the surface. Up to how many degrees from the surface does this work? (For such small angles, sin² of the angle is 2 times the ${num(D)}.)`,
            value: v, unit: "°", hint: "The limit is sin i = n, with i near 90°. What you want is the small angle left over, and its sine is the square root of 2 × the difference.", why: `The sine of the small angle is √(2 × ${num(D)}) = ${num(Math.sqrt(2 * D))}, which is ${num(v)}°.`,
            wrong: [[90 - v, "angle-from-surface", "That's measured from straight on. The question asks for the angle from the surface."], [Math.sqrt(2 * D), "size-lost", "That's the sine, or the angle in radians. To get degrees, use sin⁻¹ or multiply by 57.3."], [Math.asin(Math.min(1, Math.sqrt(D))) / DEG, "left-one-out", "You left out the 2.", `√(${num(D)}) = ${num(Math.sqrt(D))}`, `sin⁻¹ ${num(Math.sqrt(D))} = ${num(Math.asin(Math.sqrt(D)) / DEG)}°`], [(2 * D) / DEG, "stopped-early", "You forgot the square root. 2 times the difference is the square of the sine."]],
            solution: [`Air has an index of 1, and ${name} has ${num(D)} less. So here air is the side with the larger index, and X-rays in air can be totally reflected.`, `At the limit sin i = 1 − ${num(D)}, measured from straight on. That's almost 90°.`, `Call the small angle from the surface g. Then cos g = 1 − ${num(D)}, so sin² g is almost 2 × ${num(D)} = ${num(2 * D)}.`, `sin g = ${num(Math.sqrt(2 * D))}, and g = ${num(v)}°.`],
            sense: `That's so flat that a ray gets only ${num(100 * Math.tan(v * DEG), 2)} cm closer to the mirror for each meter it travels. That's why X-ray telescopes have long, nested tubes.`,
            proof: () => 90 - solve((i) => sin(i) - (1 - D), 45, 90),
          });
        },
        (r) => {
          const [kind, a, b] = r.pick([["A glass fiber", 1.48, 1.46], ["A glass fiber", 1.5, 1.45], ["A plastic fiber", 1.49, 1.4], ["A plastic fiber", 1.49, 1.42], ["A light guide for a doctor's lamp", 1.62, 1.52], ["A bare rod of clear silicone in air", 1.4, 1], ["A sensor fiber", 1.55, 1.46], ["A quartz glass fiber", 1.46, 1.44]] as const), water = b > 1 && r.chance(0.35), o = water ? 1.33 : 1, x = Math.sqrt(a * a - b * b) / o, v = arcsin(x), inside = 90 - arcsin(b / a);
          return calc(r, {
            question: `${kind} has ${b === 1 ? `an index of ${a}` : `a core with n = ${a} and a coat with n = ${b}`}. Light enters through its flat end from ${water ? "water, n = 1.33" : "air"}. How large can its angle with the axis of the fiber be before light leaks out through the side?`,
            value: v, unit: "°", hint: "Start at the side wall and ask how flat the light has to be there. Then follow it back out through the flat end, where it bends.", why: `At the wall the limit is sin i = ${b} ÷ ${a}, so inside the light can be up to ${num(inside)}° from the axis. At the end, ${num(o)} × sin of the angle outside = ${a} × sin ${num(inside)}°.`,
            wrong: [[inside, "stopped-early", "That's the angle inside the fiber. The light bends when it goes in through the end.", `90 − ${num(arcsin(b / a))} = ${num(inside)}°`], [arcsin(b / a), "angle-from-surface", "That's the angle at the side wall, measured from the line straight out of the wall. The question asks for the angle with the axis, outside."], [arcsin(Math.sqrt(a * a - b * b) / a / a), "wrong-way-round", "At the end you divided by the index. But going backward, out of the fiber, the angle gets larger."], ...(water ? [[arcsin(o * x), "one-side-only", "That's for a fiber in air. In water the light bends less at the end."] as [number, string, string]] : [])],
            solution: [`At the wall, all of the light is reflected if sin i is at least ${b} ÷ ${a} = ${num(b / a)}. That's ${num(arcsin(b / a))}° from the line straight out of the wall.`, `The axis runs along the wall. So measured from the axis, the light can be at up to 90 − ${num(arcsin(b / a))} = ${num(inside)}°.`, `At the flat end it bends: ${num(o)} × sin(outside) = ${a} × sin ${num(inside)}° = ${num(a * sin(inside))}.`, `sin(outside) = ${num(x)}, so the angle is ${num(v)}°.`],
            sense: v > 60 ? "The jump at the wall is so big that the fiber catches almost all the light that reaches its end." : `The light has to come from a cone ${num(2 * v)}° across. That's why a lens in front of a fiber has to be placed with care.`,
            proof: () => { let g = 0; for (; g < 90; g += 0.005) { const t = bend(o, a, g); if (!(a * sin(90 - t) >= b)) break; } return g; },
          });
        },
      ],
    }),
  },
  {
    id: "leak", name: "The field just outside",
    spot: "All the light is reflected, and you want to know what's on the other side: how far the field reaches, or how much crosses a narrow gap.",
    teach: [
      "Picture a long rope that's held all along by rubber bands, each one tied to a wall. Shake one end very slowly. The first band stretches, the next one less, and a little farther on nothing moves. No wave travels along the rope, but someone holding it one step away from you would still feel the shaking. The field behind a totally reflecting surface is like that. It's there and it swings, but it fades within a step.",
      "How long is the step? Along the surface, the arrow k in the air needs a part that's n sin i times as long as the whole arrow, and past the limit that's longer than the arrow itself! So for the outward part Pythagoras gives 1 − n² sin² i, a negative number, and the square root of that means fading. The field falls as e^(−κ x), with κ = (2π/λ) √(n² sin² i − 1).",
      "So the depth 1/κ is usually a fraction of the wavelength. Near the limit the root is close to zero and the field reaches far out. The farther you go past the limit, the closer it stays to the surface.",
      "Bring a second block into this field, and light goes on inside it. In a wide gap, the light that crosses falls as e^(−2κ d), because the light goes as the square of the field. In quantum mechanics, particles do the same at a thin wall.",
    ],
    see: {
      demo: { plot: "leapgap" },
      guess: "At 45° and a quarter of a wavelength, about half of the light crosses, 51 percent. Keep the gap and change the angle to 60°. Will more or less get across? And at 45°, how much is left when the gap is twice as wide?",
      saw: "At 60° only 25 percent crosses, because the field dies out faster when the light is more slanted. At 45° it's 16 percent for half a wavelength, and 1.7 for a whole one. Once the gap is wide, each extra quarter leaves about a third of the light.",
    },
    plan: [
      "Check that the light is trapped, which means n sin i is more than 1.",
      "Work out √(n² sin² i − 1). The field reaches λ ÷ (2π × this root).",
      "Field or light? The light goes as the square, so its exponent is twice as large.",
      "For a narrow gap, use the whole formula 1/(1 + ¼ (q/κ + κ/q)² S²). To test it, set the gap to zero, and all the light should cross.",
    ],
    say: {
      ask: "If all the light is reflected inside the glass, how can a second piece of glass take some of it without touching?",
      points: ["There's a field behind the surface, even though no wave travels away from it", "It fades within a fraction of a wavelength", "In a second piece of glass that reaches into this field, a wave can travel again", "So part of the light goes on, and less comes back"],
      model: "All the light comes back, but the field doesn't end at the surface. The fields on both sides have to fit together there, so there's still a field a little way out. It can't travel in the air, so it just fades. But if I bring a second piece of glass close enough to reach into this field, a wave can travel again inside that glass. So part of the light crosses the gap, and that part is missing from the reflection. The farther away the glass is, the less gets across.",
    },
    step: "What is on the other side?",
    before: { lesson: "waveguides", what: "how a wave fades in a pipe that's too narrow for it" },
    make: oneOf({
      1: [
        (r) => {
          const wide = r.chance(0.3), l = wide ? r.pick([1.5, 2, 3, 6, 12]) : r.pick([450, 500, 550, 589, 600, 633, 650, 700]), q = r.pick([1.1, 1.2, 1.25, 1.3, 1.4, 1.5, 1.6, 1.69, 1.8, 2, 2.2, 2.5]), v = l / (2 * Math.PI * Math.sqrt(q - 1)), unit = wide ? "cm" : "nm", what = wide ? "Microwaves" : "Light";
          return calc(r, {
            question: `${what} with a wavelength of ${l} ${unit} in air ${wide ? "are" : "is"} totally reflected inside a block. There n² sin² i is ${q}. How many ${wide ? "centimeters" : "nanometers"} out into the air is the field down to 37 percent?`,
            value: v, unit, hint: "The depth is λ/(2π √(n² sin² i − 1)).", why: `√(${q} − 1) = ${num(Math.sqrt(q - 1), 4)}, and ${l} ÷ (6.283 × ${num(Math.sqrt(q - 1), 4)}) = ${num(v)} ${unit}.`,
            wrong: [[v / 2, "field-for-energy", "That's the depth for the light, which is the field squared. The question asks for the field."], [2 * Math.PI * v, "left-one-out", "You left out the 2π.", `${l} ÷ ${num(Math.sqrt(q - 1), 4)} = ${num(2 * Math.PI * v)}`], [l / (2 * Math.PI * (q - 1)), "stopped-early", "You forgot the square root.", `${q} − 1 = ${num(q - 1, 4)}`, `${l} ÷ (6.283 × ${num(q - 1, 4)}) = ${num(l / (2 * Math.PI * (q - 1)))} ${unit}`], [l / (2 * Math.PI * Math.sqrt(q)), "left-one-out", "You left out the 1. It stands for the arrow in air.", `√${q} = ${num(Math.sqrt(q))}`, `${l} ÷ (6.283 × ${num(Math.sqrt(q))}) = ${num(l / (2 * Math.PI * Math.sqrt(q)))} ${unit}`], [0, "nothing-there", "All the light comes back, but the field still reaches out a little way."]],
            solution: [`The fading rate is κ = (2π/λ) √(n² sin² i − 1), and √(${q} − 1) = ${num(Math.sqrt(q - 1), 4)}.`, "The field is down to 37 percent at the depth 1/κ = λ/(2π × this root).", `${l} ÷ (6.283 × ${num(Math.sqrt(q - 1), 4)}) = ${num(v)} ${unit}.`],
            sense: `That's ${num(v / l, 2)} of a wavelength. ${wide ? "With waves like these you can move a second block by hand and watch what happens." : "That's far thinner than a sheet of paper, which is about 100,000 nm."}`,
            proof: () => reach(fadeRate(Math.sqrt(q), l)),
          });
        },
        (r) => {
          const micro = r.chance(0.4), l = micro ? r.pick([3, 6, 12]) : r.pick([500, 550, 600, 650]), near = r.chance(0.4), part = near ? 0.02 : r.pick([0.2, 0.25, 0.3, 0.4]), gap = round(part * l, 3), unit = micro ? "cm" : "nm", wave = micro ? "Microwaves" : "Light";
          const most = "Nearly all of it goes on into the second block", some = "Part of it crosses, and the rest comes back";
          return told(
            `${wave} with a wavelength of ${l} ${unit} ${micro ? "are" : "is"} totally reflected inside a block of ${micro ? "plastic" : "glass"}, at 45°. Now you bring up a second block of the same kind until the gap is ${num(gap)} ${unit}. What happens to the wave?`,
            near ? [most, "The gap is only a fiftieth of a wavelength. The field has hardly faded over that distance, so for the wave the two are almost one block."] : [some, `The gap is ${part} of a wavelength. The field has faded over that distance but isn't gone, so the second block picks up some of it.`],
            [["Nothing changes, as long as the blocks don't touch", "The field reaches out into the gap, so the second block feels it before they touch.", "nothing-there"], ["It turns back sooner, so nothing gets into the gap", "Nothing pushes it back. The second block is a place where the wave can travel again.", "light-is-a-ball"], ...(near ? [] : [[most, "The gap would have to be far smaller than the wavelength for that. Over this distance the field fades quite a bit.", "size-lost"] as [string, string, string]])],
            ["With one block, all of the wave is reflected, but a field reaches a little way out behind the surface.", `At 45° in ${micro ? "plastic" : "glass"} with n = 1.5, this field is down to 37 percent after about 0.45 of a wavelength, which is ${num(0.45 * l)} ${unit} here.`, `The gap of ${num(gap)} ${unit} is ${near ? "far narrower than that" : "narrower than that"}, so the second block is ${near ? "deep" : "well"} within the field.`, `There the wave can travel again, and ${near ? "nearly all" : "part"} of it does.`],
            `The formula gives ${num(100 * crossing(1.5, 45, part), 2)} percent. ${near ? "If they were pressed together completely, it would be all of it." : "With a gap of several wavelengths, there would be practically nothing."}`,
            () => (crossing(1.5, 45, part) > 0.95 ? most : some),
          );
        },
        (r) => {
          const d = r.pick([80, 100, 120, 150, 200, 250, 300]), k = r.pick([1.5, 2, 2.5, 3, 4]), field = r.chance(0.5), v = 100 * Math.exp(-(field ? k : 2 * k));
          return calc(r, {
            question: `Behind a totally reflecting surface, the field is down to 37 percent at a distance of ${d} nm. ${field ? `What percent of it is left at ${num(k * d)} nm?` : `The brightness goes as the square of the field. What percent of the brightness at the surface is left at ${num(k * d)} nm?`}`,
            value: v, unit: "%", hint: `How many times does ${d} nm go into ${num(k * d)} nm? ${field ? "Each time, 37 percent is left." : "Find how much of the field is left, then square it."}`, why: `${num(k * d)} nm is ${k} times ${d} nm, so e^(−${k}) = ${num(Math.exp(-k))} of the field is left${field ? "" : `, and its square is ${num(Math.exp(-2 * k))}`}.`,
            wrong: [[100 * Math.exp(-(field ? 2 * k : k)), "field-for-energy", field ? "That's how much of the brightness is left. The question asks for the field." : "That's how much of the field is left. The brightness is its square."], [37 / k, "equal-amounts", "The field doesn't go down evenly. Each stretch leaves 37 percent of what was there before it.", `37 ÷ ${k} = ${num(37 / k)}`], [0, "nothing-there", "The field never quite ends. It just gets weaker and weaker."], [100 - v, "stopped-early", "That's what is gone. The question asks for what's left."]],
            solution: [`${num(k * d)} ÷ ${d} = ${k}, so that's how many depths you've gone out.`, `The field falls to e^(−1) with each depth, so ${num(Math.exp(-k))} of it is left.`, ...(field ? [] : [`The brightness goes as the square: ${num(Math.exp(-k))}² = ${num(Math.exp(-2 * k))}.`]), `That's ${num(v)} percent.`],
            sense: "Close to the surface there's something, but a wavelength or so away there's next to nothing.",
            proof: () => { let left = 1; for (let i = 0; i < 20000; i++) left *= 1 - k / 20000; return 100 * (field ? left : left * left); },
          });
        },
      ],
      2: [
        (r) => {
          const [what, n] = r.pick([["glass", 1.5], ["glass", 1.52], ["heavy glass", 1.7], ["sapphire", 1.77], ["water", 1.33], ["diamond", 2.42], ["clear plastic", 1.49]] as const), i = 5 * r.int(5, 16), l = r.pick([450, 500, 550, 600, 633, 650]), q = (n * sin(i)) ** 2, root = Math.sqrt(q - 1), v = l / (2 * Math.PI * root);
          if (!(q > 1.05)) return null;
          return calc(r, {
            question: `Light with a wavelength of ${l} nm in air travels inside ${what}, n = ${n}, and hits the surface, with air outside, at ${i}° from straight on. How many nanometers out into the air is the field down to 37 percent?`,
            value: v, unit: "nm", hint: "Work out n sin i first and check that it's more than 1. Then square it, subtract 1 and take the square root.", why: `n sin i = ${num(n * sin(i))}, squared that's ${num(q, 4)}, and √(${num(q, 4)} − 1) = ${num(root, 4)}. ${l} ÷ (6.283 × ${num(root, 4)}) = ${num(v)} nm.`,
            wrong: [[v / n, "one-side-only", `You used the wavelength inside the ${what}. The formula needs the wavelength in air.`, `${l} ÷ ${n} = ${num(l / n)} nm`, `${num(l / n)} ÷ (6.283 × ${num(root, 4)}) = ${num(v / n)} nm`], [2 * Math.PI * v, "left-one-out", "You left out the 2π.", `${l} ÷ ${num(root, 4)} = ${num(2 * Math.PI * v)}`], [v / 2, "field-for-energy", "That's the depth for the brightness. The field reaches twice as far."], [n * cos(i) > 1 ? l / (2 * Math.PI * Math.sqrt((n * cos(i)) ** 2 - 1)) : NaN, "angle-from-surface", "You used the cosine. That would be right if the angle were measured from the surface."], [l / (2 * Math.PI * (q - 1)), "stopped-early", "You forgot the square root."]],
            solution: [`n sin i = ${n} × ${num(sin(i))} = ${num(n * sin(i))}. That's more than 1, so all the light comes back.`, `Square it: ${num(q, 4)}. Subtract 1: ${num(q - 1, 4)}. Take the square root: ${num(root, 4)}.`, `Depth = λ/(2π × ${num(root, 4)}) = ${l} ÷ ${num(2 * Math.PI * root, 4)} = ${num(v)} nm.`],
            sense: `The limit is at ${num(arcsin(1 / n))}°. ${i - arcsin(1 / n) < 8 ? "We're close to it, so the field reaches farther out." : "We're well beyond it, so the field stays close to the surface."}`,
            proof: () => reach(fadeRate(n * sin(i), l)),
          });
        },
        (r) => {
          const d = r.pick([60, 80, 100, 120, 150, 200]), k = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), unit = r.pick(["nm", "nm", "mm"]), v = 100 * Math.exp(-2 * k), wider = r.chance(0.7);
          const size = unit === "mm" ? d / 10 : d, step = k * size;
          return calc(r, {
            question: wider ? `There's a wide gap between two blocks, and a little light still crosses it. The field in the gap falls to 37 percent over ${num(size)} ${unit}. Now the gap is made ${num(step)} ${unit} wider. What percent of the light that crossed before still crosses?` : `There's a wide gap between two blocks. The field in it falls to 37 percent over ${num(size)} ${unit}. The gap is made ${num(step)} ${unit} narrower, but it's still wide. How many times as much light crosses now?`,
            value: wider ? v : 100 / v, unit: wider ? "%" : "times", hint: "One depth is the distance over which the field falls to 37 percent. Count how many depths the gap changed by. The light goes as the square of the field, so its exponent is twice as large.", why: `${num(step)} ${unit} is ${many(k, "depth")}. For the field that's a factor of e^(−${k}), and for the light e^(−${2 * k}) = ${num(Math.exp(-2 * k))}${wider ? "" : `, and 1 ÷ ${num(Math.exp(-2 * k))} = ${num(100 / v)}`}.`,
            wrong: [[wider ? 100 * Math.exp(-k) : Math.exp(k), "field-for-energy", "That's how the field changes. The light goes as its square.", `e^(${wider ? "−" : ""}${k}) = ${num(wider ? Math.exp(-k) : Math.exp(k))}`], [wider ? Math.max(0, 100 - 86.5 * k) : 1 + 0.865 * k, "equal-amounts", "Each stretch takes the same share of what's left, not the same amount."], [wider ? 100 * Math.exp(-4 * k) : Math.exp(4 * k), "field-for-energy", "You squared twice. The factor 2 in the exponent only goes in once."], [wider ? 0 : 1, "nothing-there", "No matter how wide the gap is, the field never quite ends. So changing the gap always changes the light."]],
            solution: [`The gap changes by ${num(step)} ÷ ${num(size)} = ${many(k, "depth")}.`, `The field at the second block changes by a factor of e^(${wider ? "−" : ""}${k}) = ${num(Math.exp(wider ? -k : k))}.`, `The light goes as the square: ${num(Math.exp(wider ? -k : k))}² = ${num(Math.exp(wider ? -2 * k : 2 * k))}.`, wider ? `So ${num(v)} percent of it is left.` : `So ${num(100 / v)} times as much crosses.`],
            sense: unit === "mm" ? "You can try this by hand with microwaves, where a few millimeters make a big difference." : "A change in the gap far smaller than the width of a hair changes the light a lot. That's why pairs of prisms like this are used to measure tiny distances.",
            proof: () => { const rate = 1 / size, a = crossingWide(rate, 6 * size), b = crossingWide(rate, wider ? 6 * size + step : 6 * size - step); return wider ? (100 * b) / a : b / a; },
          });
        },
      ],
      3: [
        (r) => {
          const n = r.pick([1.5, 1.52, 1.6, 1.7, 1.49]), i = r.pick([43, 45, 50, 55, 60]), d = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), micro = r.chance(0.5), s = n * sin(i), root = Math.sqrt(s * s - 1), q = n * cos(i), ratio = q / root, x = 2 * Math.PI * d * root, S = (Math.exp(x) - Math.exp(-x)) / 2, front = ((ratio + 1 / ratio) / 2) ** 2, v = 100 / (1 + front * S * S);
          if (!(s > 1.03) || v < 0.5) return null;
          return calc(r, {
            question: `${micro ? "Microwaves (12 cm in air)" : "Light (600 nm in air)"} in a block with n = ${n} ${micro ? "meet" : "meets"} its flat face at ${i}° from straight on. ${micro ? "They shake" : "It shakes"} level with the surface. A second block of the same kind is ${micro ? `${num(12 * d)} cm` : `${num(600 * d)} nm`} behind it. What percent gets across?`,
            value: v, unit: "%", hint: "Share = 1/(1 + ¼ (q/κ + κ/q)² S²). Here q/κ = n cos i ÷ √(n² sin² i − 1), and S = ½ (e^(κd) − e^(−κd)).", why: `q/κ = ${num(ratio, 4)}, κd = ${num(x, 4)}, S = ${num(S, 4)}, so the share is 1 ÷ (1 + ${num(front, 4)} × ${num(S * S, 4)}) = ${num(v / 100)}.`,
            wrong: [[100 * Math.exp(-2 * x), "left-one-out", "That's only the last factor of the rule for a wide gap. You left out the rest, and in a narrow gap it matters.", `e^(−2 × ${num(x, 4)}) = ${num(Math.exp(-2 * x))}`], [100 * Math.exp(-x), "field-for-energy", "That's how far the field has faded behind one block alone. The light that crosses is something else."], [100 / (1 + front * S), "field-for-energy", "You forgot to square S."], [100 - v, "stopped-early", "That's what comes back. The question asks for what crosses."], [0, "nothing-there", "The blocks don't touch, but the second one is inside the field that reaches out of the first."]],
            solution: [`n sin i = ${num(s)}, so √(n² sin² i − 1) = ${num(root, 4)}. And n cos i = ${num(q, 4)}. So q/κ = ${num(q, 4)} ÷ ${num(root, 4)} = ${num(ratio, 4)}.`, `The gap is ${num(d)} of a wavelength, so κd = 6.283 × ${num(d)} × ${num(root, 4)} = ${num(x, 4)}.`, `S = ½ (e^${num(x, 4)} − e^(−${num(x, 4)})) = ${num(S, 4)}, and S² = ${num(S * S, 4)}.`, `The number in front: ¼ (${num(ratio, 4)} + ${num(1 / ratio, 4)})² = ${num(front, 4)}.`, `Share: 1 ÷ (1 + ${num(front, 4)} × ${num(S * S, 4)}) = ${num(v / 100)}, or ${num(v)} percent.`],
            sense: `With no gap, S is zero and all of the light crosses. ${v > 50 ? "This gap is narrow, so more than half gets across." : "This gap is wide enough to stop at least half of it."}`,
            proof: () => 100 * crossing(n, i, d),
          });
        },
        (r) => {
          const n = r.pick([1.5, 1.6, 1.7]), i = r.pick([45, 50, 55, 60]), l = r.pick([500, 550, 600, 650]), p = r.pick([1, 0.5, 0.1, 0.01]), s = n * sin(i), root = Math.sqrt(s * s - 1), q = n * cos(i), ratio = q / root, front = 16 / (ratio + 1 / ratio) ** 2, y = Math.log((front * 100) / p), v = (y / (4 * Math.PI * root)) * l;
          if (!(s > 1.03)) return null;
          return calc(r, {
            question: `A glass block, n = ${n}, totally reflects light of ${l} nm at ${i}° from straight on. The light shakes level with the surface. Dirt or other glass has to stay far enough away that at most ${p} percent of the light could cross to it. How wide does the gap have to be, in nanometers? For a wide gap, the share is ${num(front, 4)} × e^(−2κd).`,
            value: v, unit: "nm", hint: "Set the share equal to the one you want and solve for the exponent 2κd with the ln key. κ = (2π/λ) √(n² sin² i − 1).", why: `2κd = ln(${num(front, 4)} ÷ ${num(p / 100)}) = ${num(y, 4)}, and κ = 6.283 × ${num(root, 4)} ÷ ${l} = ${num((2 * Math.PI * root) / l, 4)} per nm.`,
            wrong: [[2 * v, "field-for-energy", "You used κd instead of 2κd. The light goes as the square of the field, so its exponent is twice as large."], [(Math.log(100 / p) / (4 * Math.PI * root)) * l, "left-one-out", `You left out the ${num(front, 4)} in front.`, `ln(1 ÷ ${num(p / 100)}) = ${num(Math.log(100 / p))}`, `${num(Math.log(100 / p))} ÷ (2 × ${num((2 * Math.PI * root) / l, 4)}) = ${num((Math.log(100 / p) / (4 * Math.PI * root)) * l)} nm`], [l / (2 * Math.PI * root), "stopped-early", "That's where the field is down to 37 percent. Much more light than you want would still cross.", `${l} ÷ (6.283 × ${num(root, 4)}) = ${num(l / (2 * Math.PI * root))} nm`], [v / n, "one-side-only", "You used the wavelength in the glass, but the gap is air."]],
            solution: [`n sin i = ${num(s)}, so √(n² sin² i − 1) = ${num(root, 4)}, and κ = 6.283 × ${num(root, 4)} ÷ ${l} = ${num((2 * Math.PI * root) / l, 4)} for each nanometer.`, `We want ${num(front, 4)} × e^(−2κd) = ${num(p / 100)}. So 2κd = ln(${num(front, 4)} ÷ ${num(p / 100)}) = ${num(y, 4)}.`, `d = ${num(y, 4)} ÷ (2 × ${num((2 * Math.PI * root) / l, 4)}) = ${num(v)} nm.`],
            sense: `The gap divided by the wavelength is ${num(v / l, 2)}. The clear coat of a glass fiber is much thicker than that, just to be safe.`,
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
      solution: ["Two kinds of light reach your eye from the window: the light that reflects from the glass, and the light coming in from outside.", "The glass always sends back the same share, about 4 percent at each of its two surfaces.", "By day, bright light from outside comes on top of that. The weak reflection is still there, but it's drowned.", "At night almost nothing comes in from outside. Now the 8 percent is all there is, and you see yourself."],
      sense: "Try it at noon with a dark cloth behind the glass, and there you are.",
    },
    // Red light goes from air into water. Does a diver see it as another color?
    "1pnzwci": {
      idea: "in-step", level: 1, options: [null, { mistake: "rhythm-changes" }, { mistake: "rhythm-changes" }],
      solution: ["At the surface, the incoming wave shakes the electrons in the water, and they shake just as fast as it does.", "Those electrons make the wave that goes on. So as many crests leave the surface each second as arrive there, and the frequency stays the same.", "In water the wave is 1.33 times slower. At the same frequency its crests are closer together, and that's the shorter wavelength.", "Your eye responds to the frequency, so red stays red."],
      sense: "A red swimsuit looks just as red to someone whose head is under water right next to it.",
    },
    // Level shaking on glass at 60 degrees.
    ahvkm0: {
      idea: "slanted", level: 2,
      typed: [
        { value: 0.178, why: "That's what the other kind of shaking gives. For the level kind, n goes with cos r. (If you meant the share 0.177, turn it into percent: 17.7.)", mistake: "other-shaking", work: ["1.5 × 0.5 = 0.75", "(0.75 − 0.816) ÷ (0.75 + 0.816) = −0.042", "squared: 0.0018"] },
        { value: 42, why: "That's the share of the field. The light goes as its square.", mistake: "field-for-energy", work: ["0.725 ÷ 1.725 = 0.42"] },
        { value: 4, why: "4 percent comes back when the light falls straight on. You left out the angle.", mistake: "left-one-out", work: ["((1.5 − 1) ÷ (1.5 + 1))² = 0.04"] },
        { value: 82.3, why: "That's what goes into the glass. The question asks for what comes back.", mistake: "stopped-early", work: ["100 − 17.7 = 82.3"] },
      ],
      solution: ["The electric field shakes level, so all of it lies along the surface. Only part of the magnetic field does, the part with the cosine, and in glass that field is n times as strong. So n goes together with cos r.", "n cos r = 1.5 × 0.816 = 1.225, and cos i = 0.5.", "Top: 0.5 − 1.225 = −0.725. Bottom: 0.5 + 1.225 = 1.725.", "−0.725 ÷ 1.725 = −0.42. That's the field that comes back.", "The light goes as its square: 0.177, or 17.7 percent."],
      sense: "Straight on it's 4 percent, and at a grazing angle nearly all of it, so 17.7 fits in between. The other kind gives only 0.2 here, close to its Brewster's angle of 56°.",
    },
    // The index rises smoothly from 1 to 1.5.
    q5hc25: {
      idea: "surface-shows", level: 2, options: [{ mistake: "rule-of-glass" }, null, { mistake: "waves-as-numbers" }],
      solution: ["Think of the gradual rise as many thin steps. At each one the index jumps a tiny bit, and a tiny wave is reflected.", "These waves start at different depths. The deeper ones have farther to go, so they arrive later.", "The rise is many wavelengths deep, so you get every possible delay, and for each crest there's a trough that cancels it.", "Almost nothing is left, so the light goes in."],
      sense: "Now take the other extreme. If the whole rise is much shorter than a wavelength, all the waves come back in step. Then it acts like a jump, and 4 percent comes back.",
    },
    // A Pyrex rod in sunflower oil, both with an index of 1.47.
    "1ot7reh": {
      idea: "jump", level: 1, options: [{ mistake: "one-side-only" }, null, { mistake: "one-side-only" }],
      solution: ["You only see a clear thing by the light that reflects or bends at its surface.", "How much reflects depends on the difference between the two sides: (1.47 − 1.47)/(1.47 + 1.47) = 0.", "For the bending, n sin i is the same on both sides. If n is equal too, the angle stays the same, so nothing bends either.", "The light goes through as if there were only oil, and the rod seems to vanish."],
      sense: "In air it's ((1.47 − 1) ÷ (1.47 + 1))² = 0.036, or 3.6 percent, and you can easily see the rod. So what's around the rod matters as much as the rod itself.",
    },
    // An aluminum mirror with n₁ = 1.2 and n₂ = 7.3.
    "1lq6pc6": {
      idea: "metal-mirror", level: 1,
      typed: [
        { value: 0.826, why: "You left out n₂. Then aluminum would act almost like air, and it wouldn't be a mirror at all.", mistake: "left-one-out", work: ["(0.2 ÷ 2.2)² = 0.0083"] },
        { value: 8.3, why: "That's what the metal absorbs. The question asks for what it sends back.", mistake: "stopped-early", work: ["100 − 91.7 = 8.3"] },
        { value: 84.2, why: "You squared one time too many. The formula is already built from squares, so it gives the light and not the field.", mistake: "field-for-energy", work: ["0.917² = 0.842"] },
        { value: 95.8, why: "You took the square root. That's the share of the field, but the question asks for the light.", mistake: "field-for-energy", work: ["√0.917 = 0.958"] },
      ],
      solution: ["For light straight on, R = ((n₁ − 1)² + n₂²)/((n₁ + 1)² + n₂²).", "n₂² = 7.3² = 53.29.", "Top: 0.2² + 53.29 = 53.33. Bottom: 2.2² + 53.29 = 58.13.", "53.33 ÷ 58.13 = 0.917, so 91.7 percent comes back."],
      sense: "Next to a fresh coat of silver, which sends back about 97 percent, an aluminum mirror looks a little gray. So this fits.",
    },
    // The shine of dry fuchsin crystals.
    f6bzwr: {
      idea: "own-color", level: 1, options: [null, { mistake: "one-color" }, { mistake: "rule-of-glass" }],
      solution: ["In the water, light goes through the dye. The green is absorbed, and red and blue are left, which makes magenta.", "The shine of a crystal is a different kind of light. It reflected at the surface and has never been inside.", "Green light fades fastest in the dye, so n₂ is very large for green. And a large n₂ means a strong reflection, as in a metal.", "So the surface reflects mostly green, with a gleam like metal."],
      sense: "The two colors are opposites, magenta and green, just like thick blue ink and its reddish gleam. Whatever reflects at the surface is missing inside.",
    },
    // Light in water comes up to the surface.
    "1mpzed5": {
      idea: "trapped", level: 1,
      typed: [
        { value: 41.2, why: "That's the angle from the surface. The question asks for the angle from straight up.", mistake: "angle-from-surface", work: ["90 − 48.8 = 41.2°"] },
        { value: 53.1, why: "You used the tangent. That gives Brewster's angle, where one kind of shaking doesn't come back.", mistake: "other-shaking", work: ["tan⁻¹ 1.33 = 53.1°"] },
        { value: 0.752, why: "That's the sine of the angle. The sin⁻¹ key turns it into degrees.", mistake: "stopped-early", work: ["1 ÷ 1.33 = 0.752"] },
        { value: 0.851, why: "Your calculator gave you radians. Set it to degrees.", mistake: "size-lost", work: ["0.851 × 57.3 = 48.8°"] },
      ],
      solution: ["Along the surface, the waves inside and outside have to stay in step: 1.33 × sin i = sin r.", "The more the light slants inside, the flatter it goes outside. It can't get any flatter than the surface itself, and there sin r = 1.", "So the limit is sin i = 1 ÷ 1.33 = 0.752.", "sin⁻¹ 0.752 = 48.8°. Beyond that, all of it comes back."],
      sense: "Glass has a larger index, and its angle is 42°. For diamond it's 24°. Water has a smaller index than both, so its angle has to be larger.",
    },
    // How far the field reaches out at 60 degrees.
    z5r2ah: {
      idea: "leak", level: 1,
      typed: [
        { value: 57.5, why: "That's where the brightness is down to 37 percent. The field reaches twice as far.", mistake: "field-for-energy", work: ["115 ÷ 2 = 57.5 nm"] },
        { value: 722, why: "You left out the 2π.", mistake: "left-one-out", work: ["600 ÷ 0.8307 = 722 nm"] },
        { value: 138.4, why: "You didn't take the square root of 0.69.", mistake: "stopped-early", work: ["600 ÷ (6.283 × 0.69) = 138 nm"] },
        { value: 76.6, why: "You used the wavelength in the glass, 400 nm. The formula needs the wavelength in air.", mistake: "one-side-only", work: ["600 ÷ 1.5 = 400 nm", "400 ÷ (6.283 × 0.8307) = 76.6 nm"] },
      ],
      solution: ["Outside, the arrow's part along the surface would have to be n sin i, which is 1.3 times its whole length. So the wave can't travel there, and it fades.", "Here's how fast it fades: κ = (2π/λ) √(n² sin² i − 1) = (2π/λ) √0.69.", "√0.69 = 0.831. The field is down to 37 percent at 1/κ = λ ÷ (6.283 × 0.831).", "600 ÷ 5.22 = 115 nm."],
      sense: "That's about a fifth of the wavelength, which is typical. It's why nothing outside should come closer than about a wavelength.",
    },
    // A second glass block is brought very near.
    "40aee1": {
      idea: "leak", level: 1, options: [{ mistake: "nothing-there" }, null, { mistake: "light-is-a-ball" }],
      solution: ["The light is totally reflected, but the fields have to fit together at the surface, so there's a field outside too.", "It can't travel in the air, and it fades within a fraction of a wavelength.", "In the second block a wave can travel again. When the block reaches into this field, the field shakes its electrons, and light goes on from there.", "That light is missing from the reflection. The narrower the gap, the more crosses."],
      sense: "Check the two extremes. If the blocks touch, they act as one, and all the light goes on. If they're far apart, none does. So in between, part of it has to cross.",
    },
    // A wide gap is made wider by one more depth.
    "1kgfuah": {
      idea: "leak", level: 2, options: [{ mistake: "field-for-energy" }, null, { mistake: "equal-amounts" }],
      solution: ["In a wide gap, the field falls by the same share over each stretch. Over one more depth 1/κ, it falls to 0.37 of what it was.", "The light that crosses is energy, and energy goes as the square of the field.", "0.37 × 0.37 = 0.14, so 14 percent of it is left.", "In the formula that's the factor e^(−2κd), and the 2 comes from squaring."],
      sense: "One more depth would leave 14 percent of the 14, which is about 2 percent. It's always the same share, never the same amount.",
    },
    // A mirror for X-rays.
    pd91va: {
      idea: "trapped", level: 3, options: [{ mistake: "light-is-a-ball" }, { mistake: "light-is-a-ball" }, null],
      solution: ["For X-rays, the index of glass and metal is just below 1. So air has the larger index and the metal the smaller one.", "Light coming from the larger index can be totally reflected, and beyond sin i = n all of it comes back. Here that happens on the outside of the metal.", "n is so close to 1 that this angle is nearly 90° from straight on. So the X-rays have to skim the surface.", "Put numbers in: if n is 0.0002 less than 1, the limit is √(2 × 0.0002) = 0.02, which is about 1° from the surface."],
      sense: "Straight on, the jump is so tiny that almost nothing comes back, and thicker metal doesn't change the jump. A grazing angle is the only way.",
    },
  },
};
