/** The coach for "The wave function". See README.md in the folder above. */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import type { Random } from "../random";
import { capital, many, num, PEOPLE, plus, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "height-is-chance", habit: "names", name: "Took the height for the chance",
    thinking: "The curve of |ψ|² is high where the electron is likely to be, so it's natural to read its height as the chance itself and not ask how wide the strip is.",
    why: [
      "Spread 100 grams of butter evenly over a loaf 50 cm long, and you have 2 grams per centimeter. How much butter is exactly 20 cm from the end? None that you could scrape off, because a point has no width. You have to say how wide a slice you're cutting.",
      "Now push all the butter onto the last millimeter. That's 1,000 grams per centimeter, even though you only have 100 grams. So an amount per centimeter can be much bigger than the whole amount.",
    ],
    fix: "Read |ψ|² as a chance per nanometer. It only becomes a chance when you multiply it by the width of the strip.",
    always: "Height times width is the chance. The height alone isn't.",
  },
  {
    id: "not-squared", habit: "adding", name: "Used the arrow as the chance",
    thinking: "The wave function tells you where the particle is likely to be, and it's large where the chance is large. So it's easy to take ψ itself for the chance and forget that there's one more step.",
    why: [
      "In the second loop of a wave, ψ is below the zero line, and a chance of less than nothing makes no sense. The square never goes below zero.",
      "The two don't shrink at the same rate either. Where the arrow is down to a half, the chance is down to a quarter, because ½ × ½ is ¼. At a tenth of the arrow, only a hundredth of the chance is left.",
    ],
    fix: "Square the length of the arrow first. If the arrow has two parts, square each of them and add.",
    always: "Square the arrow first, then multiply by the width.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the rule upside down",
    thinking: "You had the right numbers but combined them the other way around, multiplying where you should divide or dividing where you should multiply. That happens easily when you go straight to the numbers without saying the rule in words.",
    why: [
      "Try an extreme case. A strip ten times as wide has to hold more of the chance, not less. An electron with ten times as much room can be calmer, not wilder. If your version says the opposite, it's upside down.",
      "The units tell you too. A chance per nanometer times nanometers is a plain number, as a chance should be. Divide instead, and you get something per square nanometer, which nobody asked for.",
    ],
    fix: "Before you calculate, say it in words: if this gets bigger, should that get bigger or smaller?",
    always: "Make one number huge and see if the answer goes the right way.",
  },
  {
    id: "lost-square", habit: "scaling", name: "Lost a square",
    thinking: "If this doubles, that doubles too. It's the first thing anyone tries, and for prices it works. Or maybe you knew there was a square somewhere, and it got lost along the way or ended up in the wrong place.",
    why: [
      "Squeeze a box to half its length. The loop of the wave is half as long, so the momentum doubles. But energy goes as the square of the momentum. You know that from cars, which need four times the distance to brake at twice the speed.",
      "Or look at the bend. Build an arch of the same height over half the gap. Each side is twice as steep, and it has to turn around in half the distance. Two times two makes four times the bend.",
    ],
    fix: "Go step by step, from length to momentum to its square. Or check what's squared in the formula before you scale anything.",
    always: "Before you double anything, look for the square in the formula.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stands out, and you worked with that. The other one was easy to pass over, like the distance between the points, the potential energy, the second level, or the width it had at the start.",
    why: [
      "Take three heights, 0, 10 and 0 cm. Over 20 cm that's a bump no car would get over, and over 20 meters you wouldn't even notice it. The heights are the same in both cases, so the distance between them has to be part of the calculation.",
      "It's the same with energy. A skier halfway down the slope has speed but also some height left. If you only look at the speed, you miss part of the energy.",
    ],
    fix: "Before you calculate, go through the numbers in the question and say what each one is for.",
    always: "Every number in the question has a job. Find out what it is.",
  },
  {
    id: "lost-minus", habit: "direction", name: "Lost a minus sign",
    thinking: "You got the size right, but the direction is off. Two minus signs meet in this law, one in front and one from the bend, so it's easy to lose one of them or to mix up toward the line and away from it.",
    why: [
      "Stand on top of a hill. Both neighbors are lower than you, so left + right − 2 × middle is negative. In a valley they're both higher, and it's positive. That's all there is to the sign of the bend.",
      "The law has another minus sign in front. For a hill above the line, the two make a positive energy of motion, as they should for a wave that swings. If the wave bends away from the line, there's only one minus, and the energy of motion comes out negative. A ball could never be there.",
    ],
    fix: "Sketch the three points. Before you write a sign, say \"hill\" or \"valley\", and \"above the line\" or \"below it\".",
    always: "On a hilltop the bend is negative. In a valley it's positive.",
  },
  {
    id: "slope-for-bend", habit: "change", name: "Took the slope for the bend",
    thinking: "You looked at how steeply the wave rises or falls, or how far it is from one point to the next. A steep curve looks dramatic, so it seems as if steepness is what counts.",
    why: [
      "Drive up a long, steep ramp. As long as the slope stays the same, you feel nothing special. You feel it in your stomach where the slope changes, at the top and at the bottom.",
      "The numbers say the same. The heights 3, 5 and 7 rise steeply, but 3 + 7 − 2 × 5 = 0, so there's no bend at all. The heights 5, 6 and 5 end where they started, and there is one: 5 + 5 − 2 × 6 = −2.",
    ],
    fix: "Compare the middle with both neighbors together. With only one neighbor you get a slope.",
    always: "Left plus right minus twice the middle, never just one side.",
  },
  {
    id: "fades-like-heat", habit: "limits", name: "Let it fade like heat",
    thinking: "Ink spreads out in water, heat evens out in a pan, and waves on a pond die down. So it makes sense that a quantum wave would level out too, especially since its equation looks almost like the one for heat.",
    why: [
      "Suppose the ripple did fade. All its arrows would get shorter, and the chances would shrink with them, until the electron was nowhere. But it has to be somewhere, today and in a thousand years, so the chances must always add up to 1.",
      "The i makes the difference. If you push the tip of a clock hand straight toward the center, the hand gets shorter. If you always push it sideways, it goes around and keeps its length.",
    ],
    fix: "Look for the i. With it, the bend turns the arrow. Without it, the bend flattens the hill.",
    always: "With the i it turns. Without the i it fades.",
  },
  {
    id: "little-ball", habit: "picture", name: "Pictured a tiny ball",
    thinking: "We call an electron a particle, so of course you picture a tiny ball. A ball is always in one place, passes through every point on its way, can lie still, and never gets anywhere it doesn't have the energy to be.",
    why: [
      "A ball in a box can lie still with no energy at all. Helium shows that atoms can't. However cold you make it, at ordinary pressure it never freezes, because the atoms keep too much motion to settle into place.",
      "A ball never goes through a wall either. But there's a microscope in which electrons cross a gap half a nanometer wide without having the energy for it. People measure that current every day and use it to make pictures of single atoms.",
    ],
    fix: "Ask what the wave does there. Whether it swings, dies away or is zero tells you where the particle can be found.",
    always: "Ask the wave, not the ball.",
  },
  {
    id: "outside-cause", habit: "cause", name: "Looked for an outside cause",
    thinking: "When something never comes to rest, never dies out, or shows up where it shouldn't be, it seems something must be behind it, like shaking walls, borrowed energy or some disturbance. In daily life there usually is.",
    why: [
      "You can test that by taking the cause away. Hold the walls perfectly still. Cool everything as far as it will go. Use a particle a thousand times as heavy. Its lowest energy is smaller but still not zero, and its ripples don't fade either.",
      "What's left when all of that is gone is the equation. A wave that's zero at both walls has to bend in between, and nobody needs to push it.",
    ],
    fix: "Imagine the supposed cause is gone. If the effect is still there, the reason lies in the shape of the wave or in the law.",
    always: "Take the cause away. If the effect stays, that wasn't the cause.",
  },
  {
    id: "levels-everywhere", habit: "limits", name: "Expected steps everywhere",
    thinking: "Quantum physics is famous for its steps, where only this energy or that one is allowed and nothing in between. In an atom or a box that's right, so you expected it for every electron.",
    why: [
      "Where do the steps come from? On a guitar string only whole numbers of loops fit, because both ends are held. On a rope with no end you can send any wave you like, because nothing has to fit.",
      "You can see both in nature. A hydrogen atom gives off light in a few sharp colors, because its electron is trapped. But once you knock the electron out, it can fly away at any speed.",
    ],
    fix: "First ask whether the particle is trapped. Only then does the wave have to die away on both sides, and that's what makes the steps.",
    always: "Steps come from being trapped. No trap, no steps.",
  },
  {
    id: "fog-in-space", habit: "picture", name: "Took the wave for stuff in space",
    thinking: "In pictures, ψ looks like a cloud in a room or a lump moving along, something real that's spread out, with a bit of the particle everywhere. Schrödinger himself thought so at first.",
    why: [
      "You can divide a fog, so a detector in one corner would catch a little of it. But when a detector clicks for an electron, it has the whole thing, with all its charge and all its mass. Otherwise it has nothing.",
      "Besides, two electrons share one wave. To name a point of that wave you need six numbers, three for each electron, and no room has points like that.",
    ],
    fix: "Read ψ as a list of possibilities with an arrow for each one. It's the chance that's spread out, not the electron.",
    always: "The wave is about chances. The electron comes whole.",
  },
  {
    id: "own-wave-each", habit: "part", name: "Gave each one its own wave",
    thinking: "With two particles you expected two waves, or two sets of numbers to add up. That works for things that have never met, and it's a lot simpler.",
    why: [
      "Two friends always take the same train, half the time at 8 and half the time at 9. You could write a list for each friend, half and half, and both lists would be right. But together they'd suggest that the two travel separately half the time, which never happens. The link got lost.",
      "So the list has to be made of pairs: both at 8, both at 9, or one at 8 and the other at 9. With ten trains that isn't 20 entries but 10 × 10 = 100.",
    ],
    fix: "Make one entry for each complete situation: where is this one, and where is that one at the same time?",
    always: "One entry for each pair of places, not one list for each particle.",
  },
  {
    id: "finished-law", habit: "cause", name: "Took the law as proved or final",
    thinking: "A basic law sounds like a theorem, as if somebody must have derived it from something older or read it off an instrument. Then it ought to hold everywhere and forever, and if it fails once it should be thrown out.",
    why: [
      "If it followed from Newton's laws, it couldn't tell us anything they don't. But it gives atoms their sharp energies, and Newton's laws can't do that. Something new had to come in, and that was a guess.",
      "It isn't the last word either. It takes the energy of motion to be p²/2m, but the innermost electrons of a gold atom move at more than half the speed of light. The equation is clearly off there, and without corrections it even gets the color of gold wrong.",
    ],
    fix: "Ask two things about any basic law. Which experiments support it, and where does it stop working?",
    always: "A basic law is guessed, then tested, and it has its limits.",
  },
  {
    id: "lost-factor", habit: "names", name: "Mixed up two look-alikes",
    thinking: "Some things come in pairs that look almost the same, like half a wave and a whole wave, h and ħ, a percent and a fraction, or energy of motion and potential energy. You took the other one of the pair, or left out the factor between them.",
    why: [
      "Swing a jump rope, and the single arch you see is half a wave. It takes one up and one down to make a whole one. So an arch that fills a 1 nm box belongs to a wavelength of 2 nm. If you use 1 nm, the momentum comes out twice too big and the energy four times.",
      "And h is 2π times ħ, more than six times as big. One full turn of the arrow is 6.28 radians. If you mix those up, the size of your answer will be way off.",
    ],
    fix: "Say out loud which of the two you mean, and write it next to the number.",
    always: "Half a wave or a whole one, h or ħ? Say it before you calculate.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it. But it's a number from the middle of the calculation, and it feels like the answer because it took some work to get there.",
    why: [
      "Put the unit after it. A bend is something per square nanometer and a wave number is something per nanometer, so neither of them can be an energy. An energy is in eV.",
      "It's like working out how many gallons a trip will take when the question was what it costs. The gallons are right, and you need them, but there's one step left.",
    ],
    fix: "Say what your number is, with its unit. Then compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question again.",
  },
];

/** ħ²/2m for an electron, in eV nm², as in the lesson. */
const K = 0.0381;
/** The lowest level of an electron in a box of 1 nm, in eV, as in the lesson. */
const BOX = 0.376;

/** The same three heights on a row of atoms: the electron hops with the strength A = k/b², and its energy above the bottom is 2A (1 − cos), where the cosine says how the neighbors compare with me. */
const onTheRow = (left: number, middle: number, right: number, b: number, k: number) => ((2 * k) / b ** 2) * (1 - (left + right) / (2 * middle));
/** The bend at the middle of the parabola through three points, as the slope of its slope. */
const parabolaBend = (left: number, middle: number, right: number, b: number) => {
  const f = (x: number) => (left * x * (x - b)) / (2 * b * b) - (middle * (x + b) * (x - b)) / (b * b) + (right * x * (x + b)) / (2 * b * b);
  return slope((x) => slope(f, x, b / 10), 0, b / 10);
};
/**
 * The energy of state n between two hard walls, found by drawing. Starts at the left wall, draws the wave with the rule for the bend,
 * and looks for the energy at which it comes back to zero at the right wall for the n-th time.
 */
function drawnLevel(n: number, length: number, k: number, steps = 500): number {
  const b = length / steps;
  const zeros = (energy: number) => {
    let before = 0, now = b, count = 0;
    for (let i = 1; i < steps; i++) { const after = 2 * now - before - ((b * b * energy) / k) * now; if (after * now <= 0) count++; before = now; now = after; }
    return count;
  };
  let low = 0, high = k / length ** 2;
  while (zeros(high) < n) high *= 2;
  for (let i = 0; i < 40; i++) { const middle = (low + high) / 2; if (zeros(middle) >= n) high = middle; else low = middle; }
  return high;
}

// ---------- A chance needs a width ----------

/** Things that can be somewhere, with a unit of length that suits them, and widths to ask for. */
const PLACES = [
  ["an electron in a thin metal film", "nm", [0.01, 0.02, 0.03, 0.04, 0.05, 0.08]],
  ["an electron in a long molecule", "nm", [0.01, 0.02, 0.03, 0.05, 0.06]],
  ["a cold atom in a trap made of light", "µm", [0.01, 0.02, 0.04, 0.05, 0.08]],
  ["a slow neutron between two mirrors", "µm", [0.02, 0.03, 0.05, 0.06, 0.08]],
  ["a proton in a nucleus", "fm", [0.02, 0.04, 0.05, 0.08, 0.1]],
] as const;
/** Two parts of an arrow, with a square that comes out evenly. */
const PARTS = [[0.3, 0.4], [0.4, 0.3], [0.6, 0.8], [0.8, 0.6], [0.5, 1.2], [0.6, 0.2], [0.2, 0.4], [0.1, 0.7], [0.5, 0.5], [0.7, 0.1], [0.9, 0.3], [0.4, 0.8]] as const;

const chanceProblems = (r: Random, level: Level): Made | null => {
  const [thing, unit, widths] = r.pick(PLACES), w: number = r.pick(widths);
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const H = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.5, 3]), P = 100 * H * w;
      return {
        question: `For ${thing}, |ψ|² is ${H} per ${unit} near some place. What is the chance, in percent, of finding it in a strip ${w} ${unit} wide there?`,
        right: { value: P, why: `The chance per ${unit} times the width is ${H} × ${w} = ${num(H * w)}, or ${num(P)} percent.` },
        wrong: [
          { value: 100 * H, why: `${H} is the chance per whole ${unit}, and your strip is only ${w} ${unit} wide.`, mistake: "height-is-chance", work: [`${H} is ${num(100 * H)} percent`] },
          { value: H * w, why: `${num(H * w)} is the chance as a plain number. In percent it's a hundred times that.`, mistake: "lost-factor", work: [`${H} × ${w} = ${num(H * w)}`] },
          { value: H / w, why: "You divided by the width, which would mean that a wider strip holds less of the chance.", mistake: "upside-down", work: [`${H} / ${w} = ${num(H / w)}`] },
        ],
        typed: { unit: "%", hint: `|ψ|² tells you the chance per ${unit}. How much of a ${unit} does the strip cover?` },
        solution: [`|ψ|² = ${H} means a chance of ${H} per ${unit}.${H > 1 ? ` It can't stay that high over a whole ${unit}, or the chances would add up to more than 1.` : ` A strip 1 ${unit} wide would hold a chance of ${H}, if |ψ|² were that high all the way across.`}`, `The strip is ${w} ${unit} wide, so it holds ${H} × ${w} = ${num(H * w)}.`, `That's ${num(P)} percent.`],
        sense: "The strip is thin, so the chance should be small.",
        proof: () => { let sum = 0; for (let i = 0; i < 200; i++) sum += (H * w) / 200; return 100 * sum; },
      };
    }
    if (kind === 1) {
      const a = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1.2, 1.5, 2]), P = 100 * a * a * w;
      return {
        question: `For ${thing}, the arrow ψ has the length ${a} at some place, in units where |ψ|² is the chance per ${unit}. What is the chance, in percent, of finding it in a strip ${w} ${unit} wide there?`,
        right: { value: P, why: `Square the length first, ${a}² = ${num(a * a)}. Then ${num(a * a)} × ${w} = ${num(a * a * w)}, or ${num(P)} percent.` },
        wrong: [
          { value: 100 * a * w, why: "You used the length of the arrow itself, but the chance is its square.", mistake: "not-squared", work: [`${a} × ${w} = ${num(a * w)}`] },
          { value: 100 * a * a, why: `That's the chance per whole ${unit}, and the strip is much thinner than that.`, mistake: "height-is-chance", work: [`${a}² = ${num(a * a)}, so ${num(100 * a * a)} percent`] },
          { value: a * a * w, why: `${num(a * a * w)} is the chance as a plain number. In percent it's a hundred times that.`, mistake: "lost-factor", work: [`${num(a * a)} × ${w} = ${num(a * a * w)}`] },
        ],
        typed: { unit: "%", hint: "This takes two steps. How do you turn an arrow into a chance per length? And how wide is the strip?" },
        solution: [`The square of the arrow's length is the chance per ${unit}: ${a} × ${a} = ${num(a * a)}.`, `The strip is ${w} ${unit} wide, so it holds ${num(a * a)} × ${w} = ${num(a * a * w)}.`, `That's ${num(P)} percent.`],
        sense: a < 1 ? "Squaring a number below 1 makes it smaller, so the chance is less than the arrow suggests." : "Squaring a number above 1 makes it bigger, so the chance is more than the arrow suggests.",
        proof: () => 100 * area(() => a * a, 0, w, 50),
      };
    }
    const P = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12]), H = P / 100 / w;
    if (H > 4) return null;
    return {
      question: `The chance of finding ${thing} in a certain strip ${w} ${unit} wide is ${P} percent. How large is |ψ|² there, per ${unit}?`,
      right: { value: H, why: `${P} percent is ${num(P / 100)}. Divide that by the width and you get ${num(P / 100)} / ${w} = ${num(H)} per ${unit}.` },
      wrong: [
        { value: P / 100, why: `That's the chance itself. |ψ|² is the chance per whole ${unit}.`, mistake: "height-is-chance", work: [`${P} percent = ${num(P / 100)}`] },
        { value: P / w, why: `You used ${P} where you needed ${num(P / 100)}, which is what ${P} percent means.`, mistake: "lost-factor", work: [`${P} / ${w} = ${num(P / w)}`] },
        { value: (P / 100) * w, why: "You multiplied by the width. That takes you from the height to the chance, and here you're going the other way.", mistake: "upside-down", work: [`${num(P / 100)} × ${w} = ${num((P / 100) * w)}`] },
      ],
      typed: { unit: `per ${unit}`, hint: "Height times width is the chance. Here you know the chance and the width." },
      solution: [`Height × width = chance, so height = chance / width.`, `${P} percent is ${num(P / 100)}, and the width is ${w} ${unit}.`, `So the height is ${num(P / 100)} / ${w} = ${num(H)} per ${unit}.`],
      sense: H > 1 ? "It's fine for this to be more than 1. It's a chance per length, and the strip covers only a small part of that length." : `If the wave stayed this high over a whole ${unit}, the chance there would be as much as ${num(100 * H)} percent.`,
      proof: () => solve((h) => area(() => h, 0, w, 20) - P / 100, 0, 1000),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const P = r.pick([50, 60, 80, 90, 95]), w = r.pick(unit === "fm" ? [1.5, 2, 2.5, 4, 5] : [0.2, 0.25, 0.4, 0.5, 0.8, 2]), H = P / 100 / w;
      return {
        question: `The chance of finding ${thing} in a strip ${w} ${unit} wide is ${P} percent, and it's equally likely everywhere in the strip. How long is the arrow ψ there, in units where |ψ|² is the chance per ${unit}?`,
        right: { value: Math.sqrt(H), why: `|ψ|² = ${num(P / 100)} / ${w} = ${num(H)} per ${unit}, and the arrow is the square root of that, ${num(Math.sqrt(H))}.` },
        wrong: [
          { value: H, why: `${num(H)} is |ψ|², the square of the arrow's length. You still have to take the square root.`, mistake: "stopped-early", work: [`${num(P / 100)} / ${w} = ${num(H)}`] },
          { value: Math.sqrt(P / 100), why: "You took the square root of the chance and never asked how wide the strip is.", mistake: "height-is-chance", work: [`√${num(P / 100)} = ${num(Math.sqrt(P / 100))}`] },
          { value: Math.sqrt((P / 100) * w), why: "You multiplied by the width, but a thinner strip needs a longer arrow, not a shorter one.", mistake: "upside-down", work: [`${num(P / 100)} × ${w} = ${num((P / 100) * w)}`, `√${num((P / 100) * w)} = ${num(Math.sqrt((P / 100) * w))}`] },
        ],
        typed: { unit: "", hint: "Height times width is the chance, and the height is the square of the arrow." },
        solution: [`The chance ${num(P / 100)} is spread evenly over ${w} ${unit}.`, `So |ψ|² = ${num(P / 100)} / ${w} = ${num(H)} per ${unit}.`, `The length of the arrow is the square root of that, √${num(H)} = ${num(Math.sqrt(H))}.`],
        sense: "If the strip were half as wide, |ψ|² would have to double, but the arrow would only get √2 times as long.",
        proof: () => solve((a) => area(() => a * a, 0, w, 20) - P / 100, 0, 100),
      };
    }
    if (kind === 1) {
      const [a, b0] = r.pick(PARTS), b = b0 * r.sign(), H = round(a * a + b * b, 4), P = 100 * H * w;
      return {
        question: `For ${thing}, ψ at some place is the arrow ${a} ${plus(b)}i, in units where |ψ|² is the chance per ${unit}. What is the chance, in percent, of finding it in a strip ${w} ${unit} wide there?`,
        right: { value: P, why: `|ψ|² = ${a}² + ${Math.abs(b)}² = ${num(H)}, and ${num(H)} × ${w} = ${num(H * w)}, or ${num(P)} percent.` },
        wrong: [
          { value: 100 * (a + Math.abs(b)) ** 2 * w, why: "You added the two parts first. They're at a right angle to each other, so square each one and then add.", mistake: "not-squared", work: [`(${a} + ${Math.abs(b)})² = ${num((a + Math.abs(b)) ** 2)}`, `${num((a + Math.abs(b)) ** 2)} × ${w} = ${num((a + Math.abs(b)) ** 2 * w)}`] },
          { value: 100 * a * a * w, why: "You left out the part with the i. It belongs to the arrow just as much as the other part does.", mistake: "one-part-only", work: [`${a}² × ${w} = ${num(a * a * w)}`] },
          { value: 100 * H, why: `That's the chance per whole ${unit}, and the strip is only ${w} ${unit} wide.`, mistake: "height-is-chance", work: [`${num(H)} is ${num(100 * H)} percent`] },
          { value: 100 * Math.sqrt(H) * w, why: "You used the length of the arrow, but the chance is its square.", mistake: "not-squared", work: [`√${num(H)} = ${num(Math.sqrt(H))}`, `${num(Math.sqrt(H))} × ${w} = ${num(Math.sqrt(H) * w)}`] },
        ],
        typed: { unit: "%", hint: "Draw the arrow, with one part going across and the other up or down. How long is it? You need the square of that." },
        solution: [`The arrow goes ${a} across and ${Math.abs(b)} ${b < 0 ? "down" : "up"}. By the Pythagorean theorem, the square of its length is ${a}² + ${Math.abs(b)}² = ${num(H)}.`, `That's the chance per ${unit}.`, `The strip holds ${num(H)} × ${w} = ${num(H * w)}, or ${num(P)} percent.`],
        sense: b < 0 ? "The minus sign tells you which way the arrow points, and that makes no difference to the chance." : "If you turned the arrow, its two parts would change but its length wouldn't, so the chance would stay the same.",
        // Another way: turn the arrow until it lies along the first axis, then only one part is left.
        proof: () => { const t = Math.atan2(b, a), flat = a * Math.cos(t) + b * Math.sin(t); return 100 * flat * flat * w; },
      };
    }
    if (kind === 2) {
      const d = r.pick([0.1, 0.2, 0.25, 0.5]), all = 1 / d, h1 = round(all * r.pick([0.1, 0.15, 0.2, 0.25, 0.3]), 3), h2 = round(all * r.pick([0.2, 0.3, 0.35, 0.4, 0.45]), 3), rest = 1 - (h1 + h2) * d, h3 = rest / d;
      if (h3 < 0.05 * all || unit === "fm") return null;
      return {
        question: `Suppose ${thing} has to be in one of three strips side by side, each ${d} ${unit} wide. |ψ|² is about ${num(h1)} per ${unit} in the first and about ${num(h2)} in the second. How large is it in the third?`,
        right: { value: h3, why: `The chances in all three strips add up to 1. The first two hold ${num(h1 * d)} + ${num(h2 * d)} = ${num((h1 + h2) * d)}, so ${num(rest)} is left, and ${num(rest)} / ${d} = ${num(h3)}.` },
        wrong: [
          { value: rest, why: `${num(rest)} is the chance left for the third strip. To get the height, divide it by the width.`, mistake: "stopped-early", work: [`1 − ${num((h1 + h2) * d)} = ${num(rest)}`] },
          { value: Math.abs(1 - h1 - h2), why: "You made the heights add up to 1. It's the chances that do, and a chance is height times width.", mistake: "height-is-chance", work: [`1 and ${num(h1 + h2)} differ by ${num(Math.abs(1 - h1 - h2))}`] },
          { value: (h1 + h2) / 2, why: "You took the average of the first two, but nothing says the wave has to look like that. All we know for sure is that the chances add up to 1.", mistake: "one-part-only", work: [`(${num(h1)} + ${num(h2)}) / 2 = ${num((h1 + h2) / 2)}`] },
        ],
        typed: { unit: `per ${unit}`, hint: "The particle has to be somewhere. So what do the three chances add up to, and how do you get the chance for one strip?" },
        solution: [`The first strip holds ${num(h1)} × ${d} = ${num(h1 * d)}, and the second holds ${num(h2)} × ${d} = ${num(h2 * d)}.`, `The particle has to be somewhere, so the three chances add up to 1. That leaves 1 − ${num(h1 * d)} − ${num(h2 * d)} = ${num(rest)} for the third.`, `Its height is ${num(rest)} / ${d} = ${num(h3)} per ${unit}.`],
        sense: `The three heights add up to ${num(all)}, not to 1, because each strip is only ${d} ${unit} wide.`,
        proof: () => solve((h) => area((x) => (x < d ? h1 : x < 2 * d ? h2 : h), 0, 3 * d, 300) - 1, 0, 100),
      };
    }
    const a = r.int(1, 6), c = r.int(1, 9), q = r.pick([1, 1, 2, 3, 0.5]), A = r.pick([1, 1, 2, 0.5]), f = q * a * a + c;
    const rule = `${q === 1 ? "" : num(q)} x² + ${c}`.trim();
    return {
      question: `A very thin spike stands at x = ${a}, and its area is ${A}. You multiply it by f(x) = ${rule} at every place and add up all the strips. What is the sum?`,
      right: { value: A * f, why: `The spike is zero everywhere except at x = ${a}. There f is ${num(f)}, and the area of the spike is ${A}: ${num(f)} × ${A} = ${num(A * f)}.` },
      wrong: [
        { value: A, why: "That's the area of the spike alone. You also multiplied it by f, and f has a value where the spike stands.", mistake: "one-part-only", work: [`area of the spike = ${A}`] },
        { value: A * c, why: `You used f at x = 0, but the spike stands at x = ${a}, so you need f(${a}).`, mistake: "one-part-only", work: [`f(0) = ${c}`, `${c} × ${A} = ${num(A * c)}`] },
        { value: A * (q * a + c), why: `The square got lost. In f, the ${a} has to be squared first.`, mistake: "lost-square", work: [`${q === 1 ? "" : `${num(q)} × `}${a} + ${c} = ${num(q * a + c)}`] },
        { value: a * A, why: `${a} is where the spike stands. The question is how large f is there, times the area.`, mistake: "stopped-early", work: [`${a} × ${A} = ${num(a * A)}`] },
      ],
      typed: { unit: "", hint: "Wherever the spike is zero, the strips add nothing. How large is f in the one place that's left?" },
      solution: ["Every strip away from the spike adds zero.", `Inside the spike x is practically ${a}, so f is practically f(${a}) = ${q === 1 ? "" : `${num(q)} × `}${a * a} + ${c} = ${num(f)}, all the way across the spike.`, `That number is the same everywhere in the spike, so take it out in front. What's left is the area of the spike, ${A}.`, `${num(f)} × ${A} = ${num(A * f)}.`],
      sense: "It doesn't matter how thin the spike is. If you make it half as wide and twice as high, the sum is still the same.",
      proof: () => area((x) => (A / 0.001) * (q * x * x + c), a - 0.0005, a + 0.0005, 100),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const L = r.pick(unit === "fm" ? [4, 5, 6, 8, 10, 12] : unit === "nm" ? [0.5, 0.8, 1.2, 1.5, 2, 2.5, 4, 5] : [1.2, 1.5, 2, 4, 5, 8, 10, 20]), at = r.pick([0.5, 0.5, 0.25, 0.7]), ask = r.chance(0.5), top = 3 / L;
    return {
      question: `As a rough model, let ψ of ${thing} be a triangle. It's zero at the left wall, rises in a straight line to its top ${at === 0.5 ? "in the middle" : at < 0.5 ? "a quarter of the way along" : "seven tenths of the way along"}, and falls in a straight line to zero at the right wall, ${L} ${unit} away. ${ask ? `How high does |ψ|² have to be at the top, per ${unit}` : `How long is the arrow ψ at the top, in units where |ψ|² is the chance per ${unit}`}? (Along a straight ramp up from zero, the average of the square is a third of the square at the top.)`,
      right: { value: ask ? top : Math.sqrt(top), why: `The average of |ψ|² is a third of its value at the top, and the average times ${L} must be 1. So the top is 3 / ${L} = ${num(top)}${ask ? "" : `, and the arrow is √${num(top)} = ${num(Math.sqrt(top))}`}.` },
      wrong: ask ? [
        { value: 1 / L, why: "That would be right if |ψ|² were the same everywhere. Here it's low near the walls, so it has to be higher at the top.", mistake: "one-part-only", work: [`1 / ${L} = ${num(1 / L)}`] },
        { value: 2 / L, why: "You treated |ψ|² as the triangle. But ψ is the triangle, and its square falls off faster.", mistake: "not-squared", work: ["the average of a triangle is half of its top", `2 / ${L} = ${num(2 / L)}`] },
        { value: Math.sqrt(top), why: "That's the length of the arrow, and the question asks for |ψ|².", mistake: "stopped-early", work: [`√${num(top)} = ${num(Math.sqrt(top))}`] },
        { value: 3 * L, why: "You multiplied by the length. But in a longer box the chance is more spread out, so the top is lower.", mistake: "upside-down", work: [`3 × ${L} = ${num(3 * L)}`] },
      ] : [
        { value: top, why: "That's |ψ|² at the top. The arrow is its square root.", mistake: "stopped-early", work: [`3 / ${L} = ${num(top)}`] },
        { value: 2 / L, why: "You made the arrows add up to 1, but it's their squares that have to.", mistake: "not-squared", work: ["the average of a triangle is half of its top", `2 / ${L} = ${num(2 / L)}`] },
        { value: Math.sqrt(1 / L), why: "That would be right if the wave were the same height everywhere. Here it's low near the walls, so it has to be higher at the top.", mistake: "one-part-only", work: [`√(1 / ${L}) = ${num(Math.sqrt(1 / L))}`] },
      ],
      typed: { unit: ask ? `per ${unit}` : "", hint: "All the strips together must hold a chance of 1. So the average of |ψ|², times the whole length, is 1." },
      solution: ["The particle has to be somewhere, so the average of |ψ|² times the length is 1.", "On both ramps the average of the square is a third of the square at the top. It doesn't matter how steep the ramp is.", `So top / 3 × ${L} = 1, and |ψ|² at the top is 3 / ${L} = ${num(top)} per ${unit}.`, ...(ask ? [] : [`The arrow there is √${num(top)} = ${num(Math.sqrt(top))}.`])],
      sense: `If the chance were spread evenly, |ψ|² would be ${num(1 / L)} per ${unit}. The top of a hill has to be higher than that.`,
      proof: () => { const shape = (x: number) => (x < at * L ? x / (at * L) : (L - x) / (L - at * L)), sum = area((x) => shape(x) ** 2, 0, L, 1000); return ask ? 1 / sum : 1 / Math.sqrt(sum); },
    };
  }
  if (kind === 1) {
    const [word, f] = r.pick([["half its length", 0.5], ["a third of its length", 1 / 3], ["a quarter of its length", 0.25], ["0.7 times its length", 0.7], ["0.6 times its length", 0.6]] as const), d = r.pick([0.05, 0.1, 0.2, 0.25]), k = f > 0.5 ? r.int(1, 3) : r.int(1, 2), P = r.pick([4, 5, 8, 10, 12, 16, 20]), beyond = P * f ** (2 * k);
    if (beyond < 0.01) return null;
    return {
      question: `Outside a trap, the arrow ψ of an electron dies away. Every ${d} nm it shrinks to ${word}. The chance of finding the electron outside on this side is ${P} percent. What is the chance, in percent, of finding it more than ${num(k * d)} nm outside?`,
      right: { value: beyond, why: `After ${num(k * d)} nm the arrow is ${num(f ** k, 4)} of what it was at the wall, and |ψ|² is ${num(f ** (2 * k), 4)} of what it was. The part farther out is a copy of the whole tail, only that much lower, so it holds ${num(beyond)} percent.` },
      wrong: [
        { value: P * f ** k, why: "You let the chance shrink the way the arrow does. It shrinks as the square of the arrow.", mistake: "not-squared", work: [`${P} × ${num(f ** k, 4)} = ${num(P * f ** k)}`] },
        { value: P * (1 - f ** (2 * k)), why: "That's the chance of finding it closer than that. The question asks about the part farther out.", mistake: "stopped-early", work: [`${P} × (1 − ${num(f ** (2 * k), 4)}) = ${num(P * (1 - f ** (2 * k)))}`] },
        ...(k > 1 ? [{ value: P * f * f, why: `You only went the first ${d} nm. By this distance the arrow has shrunk ${k === 2 ? "twice" : "three times"}.`, mistake: "one-part-only", work: [`${P} × ${num(f, 4)}² = ${num(P * f * f)}`] }] : [{ value: P / 2, why: "You took half the chance, as if the wave were the same height everywhere outside. It's highest right at the wall.", mistake: "one-part-only", work: [`${P} / 2 = ${num(P / 2)}`] }]),
      ],
      typed: { unit: "%", hint: `How much of |ψ|² is left after ${num(k * d)} nm? From there on, the tail looks just like the whole tail, only lower.` },
      solution: [`After ${num(k * d)} nm the arrow has been multiplied ${k === 1 ? "once" : k === 2 ? "twice" : "three times"} by ${num(f, 4)}, so it's ${num(f ** k, 4)} of what it was at the wall.`, `|ψ|² goes as the square of that, so it's ${num(f ** (2 * k), 4)} of what it was.`, `From there it keeps dying away just as it did from the wall. So every strip of the far part is ${num(f ** (2 * k), 4)} times a strip of the whole tail.`, `That goes for the sum of the strips too: ${P} × ${num(f ** (2 * k), 4)} = ${num(beyond)} percent.`],
      sense: "A tail like this dies out quickly, so when the electron is outside, it's usually close to the trap.",
      proof: () => { const tail = (x: number) => Math.exp((2 * Math.log(f) * x) / d), far = -12 * (d / Math.log(f)); return (P * area(tail, k * d, far, 4000)) / area(tail, 0, far, 4000); },
    };
  }
  const n = r.int(1, 5), L = r.pick([0.2, 0.4, 0.5, 0.8, 1.2, 1.6, 2, 2.5, 4]), wide = 0.01;
  // The strip must be thin next to a loop, or the top of the loop is not flat over it.
  if ((n * wide) / L > 0.09) return null;
  return {
    question: `An electron is in state ${n} of a box ${L} nm long with very high walls, so ψ has ${n === 1 ? "one loop" : `${n} equal loops`}. What is the chance, in percent, of finding it in a strip ${wide} nm wide at the top of ${n === 1 ? "the loop" : "one of the loops"}? (Over a whole loop, the average of the square is half of the square at the top.)`,
    right: { value: (100 * 2 * wide) / L, why: `The average of |ψ|² has to be 1 / ${L} = ${num(1 / L)}, and the top is twice that, ${num(2 / L)}. Multiply by ${wide} nm and you get ${num((200 * wide) / L)} percent.` },
    wrong: [
      { value: (100 * wide) / L, why: "That would be right if the electron were equally likely everywhere. At the top of a loop it's twice as likely as on average.", mistake: "one-part-only", work: [`${wide} / ${L} = ${num(wide / L)}`] },
      ...(n > 1 ? [{ value: (200 * wide * n) / L, why: `You gave the whole chance to one loop, but the ${n} loops have to share it.`, mistake: "one-part-only", work: [`2 / ${num(L / n)} = ${num((2 * n) / L)}`, `${num((2 * n) / L)} × ${wide} = ${num((2 * n * wide) / L)}`] }] : []),
      { value: 200 / L, why: `${num(2 / L)} is |ψ|² at the top, per nanometer, and the strip is only ${wide} nm wide.`, mistake: "height-is-chance", work: [`2 / ${L} = ${num(2 / L)}`] },
      { value: 100 * wide * Math.sqrt(2 / L), why: "You used the arrow at the top, but the chance is its square.", mistake: "not-squared", work: [`√${num(2 / L)} = ${num(Math.sqrt(2 / L))}`, `${num(Math.sqrt(2 / L))} × ${wide} = ${num(wide * Math.sqrt(2 / L))}`] },
    ],
    typed: { unit: "%", hint: "How high does |ψ|² have to be on average, so that the whole box holds a chance of 1? And how much higher is it at the top?" },
    solution: [`The whole box holds a chance of 1, so the average of |ψ|² is 1 / ${L} = ${num(1 / L)} per nm.`, `At the top of a loop it's twice the average, ${num(2 / L)} per nm.${n > 1 ? " It doesn't matter how many loops there are." : ""}`, `The strip is ${wide} nm wide, so it holds ${num(2 / L)} × ${wide} = ${num((2 * wide) / L)}, or ${num((200 * wide) / L)} percent.`],
    sense: `A strip of ${wide} nm is ${num((100 * wide) / L)} percent of the box. At the top of a loop you should find the electron more often than that.`,
    proof: () => { const wave = (x: number) => Math.sin((n * Math.PI * x) / L) ** 2, top = L / (2 * n); return (100 * area(wave, top - wide / 2, top + wide / 2, 50)) / area(wave, 0, L, 1000); },
  };
};

const chanceStrip: Idea = {
  id: "chance-strip", name: "A chance needs a width",
  spot: "You know |ψ|² or the arrow ψ at some place, and you want a chance. Or it's the other way around: you know a chance and a width, and you want the height.",
  teach: [
    "A baker spreads 60 raisins evenly along a loaf 30 cm long, and somebody asks how many raisins are at 12 cm. There's no good answer to that. But if you ask how many there are between 12 and 13 cm, there is one: about 2. When something is spread out along a line, you can't say how much is at a point. You say how much there is per centimeter, and then how many centimeters you mean.",
    "|ψ|² works the same way. It's the chance per nanometer. If it's 0.4 per nanometer and your strip is 0.05 nm wide, the chance is 0.4 × 0.05 = 0.02. Half the strip holds half the chance.",
    "Now push all the raisins into the first half centimeter. That's 120 raisins per centimeter, though there are only 60 of them. In the same way |ψ|² can be 10 or 1,000. That isn't a chance above 1. It just means the electron is held in a very small place.",
    "What can't change is the total. All the strips together hold a chance of 1, because the electron has to be somewhere. And don't forget the square. ψ itself is an arrow, and it's the square of its length that counts.",
  ],
  see: {
    demo: { plot: "twobells" },
    guess: "The position curve shows the chance per length. Make the lump narrow, with a spread of 0.3. Can the top of the curve go above 1? And if it does, is something wrong with the chances?",
    saw: "At a spread of 0.3 the top is at about 1.33. Nothing is wrong, because the curve is also narrow there, and the area under it is still 1. Set the spread to 2, and the top sinks to 0.2 while the curve gets wide. Height and width change, but the area doesn't.",
  },
  plan: [
    "Is your number an arrow, or is it already squared? An arrow has to be squared first.",
    "Say the unit out loud: a chance per nanometer.",
    "Multiply by the width of the strip. If there are several strips, or the height changes, add them up strip by strip.",
    "If you need the height itself, remember that all the strips together hold a chance of 1.",
  ],
  say: {
    ask: "A friend sees a graph of |ψ|² that goes up to 5 and says, \"That must be wrong. A chance can't be more than 1.\" What do you say?",
    points: ["The height isn't a chance but a chance per nanometer", "You have to multiply it by the width of a strip", "A narrow lump has to be high for the whole area to be 1", "It's the area that can never be more than 1"],
    model: "The height isn't the chance. It's the chance per nanometer, and to get a chance I have to multiply it by a width. If the electron is held in a strip of 0.2 nm, then 5 per nanometer times 0.2 nm is exactly 1. A narrow lump has to be high. What can never be more than 1 is the area under the curve.",
  },
  step: "What ψ tells you",
  before: { lesson: "probability", what: "what a chance is, and the bell curve whose area is always 1" },
  make: chanceProblems,
};

// ---------- Energy from the bend ----------

/** Who bends here, and ħ²/2m for it, with the energy unit that suits it. */
const BENDERS = [
  ["an electron in empty space", 0.0381, "eV", "nm", [0.05, 0.1, 0.2]],
  ["an electron in a crystal of gallium arsenide", 0.57, "eV", "nm", [0.5, 1, 2]],
  ["an electron in a crystal of indium antimonide", 2.72, "eV", "nm", [1, 2, 4]],
  ["a neutron", 0.0207, "meV", "nm", [0.05, 0.1, 0.2]],
  ["a helium atom", 0.00522, "meV", "nm", [0.02, 0.05, 0.1]],
] as const;
const NEIGHBORS = [[0.9, 1, 0.9], [0.8, 0.9, 0.8], [0.4, 0.45, 0.4], [0.7, 0.8, 0.6], [0.5, 0.6, 0.5], [0.3, 0.5, 0.6], [0.6, 0.8, 0.9], [0.2, 0.3, 0.3], [0.8, 0.85, 0.75], [0.35, 0.4, 0.35], [0.75, 1, 0.95], [0.45, 0.5, 0.45], [0.9, 0.8, 0.5], [0.1, 0.2, 0.25]] as const;
/** A valley below the zero line is the mirror image of a hill above it. */
const flipped = (h: readonly [number, number, number], below: boolean) => h.map((x) => (below ? -x : x)) as [number, number, number];
const inBrackets = (x: number) => (x < 0 ? `(${num(x)})` : num(x));
/** A small square, written out: 0.0004 and not 4 × 10⁻⁴, so that nobody has to guess where a division ends. */
const written = (x: number) => (Math.abs(x) < 1e-3 ? String(round(x)) : num(x));

const bendProblems = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    if (r.chance(0.3)) {
      const [who, k, unit, len] = r.pick(BENDERS), bend = -r.pick([2, 4, 5, 8, 10, 12, 15, 20]) * (len === "nm" && k > 0.5 ? 0.02 : 1), h = r.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1]), E = (-k * bend) / h;
      return {
        question: `No force acts on ${who}, and its energy is definite. At one place its wave has the height ${h}, and the curvature there is ${num(bend)} per ${len}². For this particle ħ²/2m is ${k} ${unit} ${len}². What is its energy, in ${unit}?`,
        right: { value: E, why: `E = −(ħ²/2m) × curvature ÷ height. The two minus signs cancel, which leaves ${k} × ${num(-bend)} / ${h} = ${num(E)} ${unit}.` },
        wrong: [
          { value: -k * bend, why: `You left out the height. What counts is how strongly the wave bends for its height, which is ${h} here.`, mistake: "one-part-only", work: [`${k} × ${num(-bend)} = ${num(-k * bend)}`] },
          { value: -k * bend * h, why: "You multiplied by the height. But if a low wave has the same bend, it bends more strongly for its height, so its energy is higher.", mistake: "upside-down", work: [`${k} × ${num(-bend)} × ${h} = ${num(-k * bend * h)}`] },
          { value: -bend / h, why: "That's the bend compared with the height. To turn it into an energy, you multiply by ħ²/2m.", mistake: "stopped-early", work: [`${num(-bend)} / ${h} = ${num(-bend / h)}`] },
          { value: -E, why: "A minus sign got lost. The law has one in front, and the curvature of a hill brings another.", mistake: "lost-minus", work: [`${k} × (${num(bend)}) / ${h} = ${num(-E)}`] },
        ],
        typed: { unit, hint: "The energy is −(ħ²/2m) × curvature ÷ height. Watch the two minus signs." },
        solution: [`In a state of definite energy, E × height = −(ħ²/2m) × curvature.`, `The curvature is negative, as on a hill, so the right side is ${k} × ${num(-bend)} = ${num(-k * bend)}, which is positive.`, `Divide by the height to get E = ${num(-k * bend)} / ${h} = ${num(E)} ${unit}.`],
        sense: "A wave that swings has to have a positive energy of motion, and this one does.",
        // Another way: a wave of this height and bend, h cos(q x), whose arrow turns q for each unit of length.
        proof: () => { const q = solve((x) => slope((y) => slope((z) => h * Math.cos(x * z), y, 1e-3), 0, 1e-3) - bend, 0, 50); return k * q * q; },
      };
    }
    const b = r.pick([0.1, 0.2, 0.25, 0.5, 2]), h = flipped(r.pick(NEIGHBORS), r.chance(0.35)), [l, m, rt] = r.chance(0.5) ? h : [h[2], h[1], h[0]] as const, bracket = round(l + rt - 2 * m, 5), bend = bracket / b ** 2;
    if (Math.abs(bend) < 0.005) return null;
    const near = round(rt - m, 5), hill = bend < 0, unit = r.pick(["nm", "nm", "cm"] as const), wire = r.chance(0.5);
    const story = unit === "nm" ? "A wave has" : wire ? "A bent wire lies on graph paper and has" : "Small ripples are running across a pond. At one moment the water has";
    return {
      question: `${story} the heights ${num(l)}, ${num(m)} and ${num(rt)} at three points ${b} ${unit} apart. What is the curvature at the middle one, per ${unit}²${unit === "nm" ? "" : ` (heights in ${unit} too)`}?`,
      right: { text: num(bend), value: bend, why: `Left plus right minus twice the middle is ${num(bracket)}. Divide by ${b}² = ${num(b * b)} and you get ${num(bend)}.` },
      wrong: [
        { text: num(bracket), value: bracket, why: `That's just the bracket. The points are ${b} ${unit} apart, and that matters for how sharp the bend is.`, mistake: "one-part-only", work: [`${num(l)} + ${inBrackets(rt)} − 2 × ${inBrackets(m)} = ${num(bracket)}`] },
        { text: num(-bend), value: -bend, why: `The sign is the wrong way around. The middle point is ${hill ? "higher" : "lower"} than the line between its neighbors, so this is ${hill ? "a hill, and the bend is negative" : "a valley, and the bend is positive"}.`, mistake: "lost-minus", work: [`2 × ${inBrackets(m)} − ${inBrackets(l)} − ${inBrackets(rt)} = ${num(-bracket)}`, `${num(-bracket)} / ${num(b * b)} = ${num(-bend)}`] },
        { text: num(bracket / b), value: bracket / b, why: "You divided by the distance only once. That gives you the change in slope, but not how fast the slope changes along the line.", mistake: "lost-square", work: [`${num(bracket)} / ${b} = ${num(bracket / b)}`] },
        { text: num(near / b), value: near / b, why: "That's the slope on the right side. The bend is about how the slope changes from the left side to the right.", mistake: "slope-for-bend", work: [`(${num(rt)} − ${inBrackets(m)}) / ${b} = ${num(near / b)}`] },
      ],
      solution: [
        `The bracket is left plus right minus twice the middle, so ${num(l)} ${plus(rt)} ${plus(-2 * m)} = ${num(bracket)}.`,
        `The points are ${b} ${unit} apart. Divide by that distance twice, and you get ${num(bracket)} / ${num(b * b)} = ${num(bend)}.`,
        `The sign makes sense, because the middle is ${hill ? "above" : "below"} the line between its neighbors, so it's ${hill ? "a hill" : "a valley"}.`,
      ],
      sense: `On a straight line between the neighbors, the middle would be at ${num((l + rt) / 2)}. The middle point is at ${num(m)}, which is ${hill ? "higher" : "lower"}.`,
      proof: () => parabolaBend(l, m, rt, b),
    };
  }
  if (level === 2) {
    if (r.chance(0.35)) {
      const [who, k, unit] = r.pick(BENDERS.filter((x) => x[1] < 1)), wave = r.pick(k > 0.5 ? [5, 8, 10, 12, 20] : [0.3, 0.4, 0.5, 0.8, 1, 1.2, 2]), q = (2 * Math.PI) / wave, E = k * q * q;
      return {
        question: `The wave of ${who} repeats every ${wave} nm. No force acts on it, and its ħ²/2m is ${k} ${unit} nm². What is its energy, in ${unit}?`,
        right: { value: E, why: `The arrow turns 2π / ${wave} = ${num(q, 4)} radians per nm. The bend is −${num(q, 4)}² = −${num(q * q, 4)} times the height, so E = ${k} × ${num(q * q, 4)} = ${num(E)} ${unit}.` },
        wrong: [
          { value: k / wave ** 2, why: "You used 1 divided by the wavelength, which counts whole turns. The wave number counts radians, and there are 2π of them in a turn.", mistake: "lost-factor", work: [`1 / ${wave} = ${num(1 / wave)}`, `${k} × ${num(1 / wave)}² = ${num(k / wave ** 2)}`] },
          { value: k * q, why: "The wave number has to be squared. The bend is the slope of a slope, and each of those brings in a factor of k.", mistake: "lost-square", work: [`${k} × ${num(q, 4)} = ${num(k * q)}`] },
          { value: q * q, why: "That's k², the bend compared with the height. To turn it into an energy, you multiply by ħ²/2m.", mistake: "stopped-early", work: [`${num(q, 4)}² = ${num(q * q, 4)}`] },
          { value: k * (Math.PI / wave) ** 2, why: "You had the arrow make only half a turn in one wavelength. In a whole wave it goes all the way around, 2π.", mistake: "lost-factor", work: [`π / ${wave} = ${num(Math.PI / wave, 4)}`, `${k} × ${num(Math.PI / wave, 4)}² = ${num(k * (Math.PI / wave) ** 2)}`] },
        ],
        typed: { unit, hint: "How many radians does the arrow turn per nm? The curvature of a ripple like this is −k² times its height." },
        solution: [`In one wavelength the arrow goes around once, which is 2π radians. So k = 2π / ${wave} = ${num(q, 4)} per nm.`, `The curvature of a ripple is −k² × height, and k² = ${num(q * q, 4)}.`, `E = −(ħ²/2m) × curvature ÷ height = ${k} × ${num(q * q, 4)} = ${num(E)} ${unit}.`],
        sense: "The height of the wave drops out, so a strong wave and a weak one of the same length have the same energy.",
        proof: () => { const f = (x: number) => Math.cos((2 * Math.PI * x) / wave), b = wave / 1000; return onTheRow(f(-b), f(0), f(b), b, k); },
      };
    }
    const [who, k, unit, , gaps] = r.pick(BENDERS), h = flipped(r.pick(NEIGHBORS), r.chance(0.3)), [l, m, rt] = r.chance(0.5) ? h : [h[2], h[1], h[0]] as const, b = r.pick(gaps as readonly number[]), bracket = round(l + rt - 2 * m, 5), bend = bracket / b ** 2, E = (-k * bend) / m;
    return {
      question: `The energy of ${who} is definite, and no force acts on it. At three points ${b} nm apart, its wave has the heights ${num(l)}, ${num(m)} and ${num(rt)}. For this particle ħ²/2m is ${k} ${unit} nm². What is its energy, in ${unit}?`,
      right: { value: E, why: `The curvature is ${num(bracket)} / ${written(b * b)} = ${num(bend)}. Then E = −${k} × ${inBrackets(bend)} / ${inBrackets(m)} = ${num(E)} ${unit}.` },
      wrong: [
        { value: (-k * bracket) / m, why: `You left out the distance between the points. At ${b} nm apart, the same heights make ${b < 1 ? "a much sharper" : "a different"} bend than at 1 nm.`, mistake: "one-part-only", work: [`bracket = ${num(bracket)}`, `${k} × ${num(Math.abs(bracket))} / ${num(Math.abs(m))} = ${num((-k * bracket) / m)}`] },
        { value: Math.abs(k * bend), why: `The height is missing. You have to compare the bend with the height of the wave, ${num(m)}.`, mistake: "one-part-only", work: [`${k} × ${num(Math.abs(bend))} = ${num(Math.abs(k * bend))}`] },
        { value: (-k * bracket) / b / m, why: "You divided by the distance only once, but it has to be squared.", mistake: "lost-square", work: [`${num(bracket)} / ${b} = ${num(bracket / b)}`, `${k} × ${num(Math.abs(bracket / b))} / ${num(Math.abs(m))} = ${num((-k * bracket) / b / m)}`] },
        { value: -E, why: "A minus sign got lost. The law has one in front, and the bend toward the zero line brings another.", mistake: "lost-minus", work: [`${k} × ${inBrackets(bend)} / ${inBrackets(m)} = ${num(-E)}`] },
      ],
      typed: { unit, hint: "Start with the bracket, left plus right minus twice the middle. Divide it by the distance squared, and then by the height in the middle." },
      solution: [
        `The bracket is ${num(l)} ${plus(rt)} ${plus(-2 * m)} = ${num(bracket)}.`,
        `The curvature is ${num(bracket)} / ${b}² = ${num(bracket)} / ${written(b * b)} = ${num(bend)} per nm².`,
        `Compared with the height, that's ${num(bend)} / ${inBrackets(m)} = ${num(bend / m, 4)}.`,
        `E = −(ħ²/2m) × that number = ${k} × ${num(-bend / m, 4)} = ${num(E)} ${unit}.`,
      ],
      sense: m < 0 ? "The wave is below the zero line here and bends up. So bend and height have opposite signs again, and the energy is positive." : "The wave bends toward the zero line, as it has to wherever there's energy of motion.",
      proof: () => onTheRow(l, m, rt, b, k),
    };
  }
  // Level 3: a potential energy comes in. Either the whole energy is asked, or the next height of the wave.
  if (r.chance(0.5)) {
    const b = r.pick([0.05, 0.1, 0.2]), away = r.chance(0.35), V = r.pick([-6, -5, -3, -2, -1.5, 1, 1.5, 2, 3, 4, 5, 8]);
    const [l, m, rt] = away ? r.pick([[0.32, 0.4, 0.52], [0.5, 0.4, 0.34], [0.23, 0.2, 0.22], [0.11, 0.1, 0.12], [0.64, 0.5, 0.42], [0.55, 0.6, 0.71]] as const) : r.pick(NEIGHBORS), bracket = round(l + rt - 2 * m, 5), bend = bracket / b ** 2, motion = (-K * bend) / m, E = V + motion;
    if (Math.abs(motion) > 12 || Math.abs(motion) < 0.05 || Math.abs(E) < 0.1) return null;
    return {
      question: `At a certain place an electron has a potential energy of ${num(V)} eV. Around it, at three points ${b} nm apart, its wave has the heights ${num(l)}, ${num(m)} and ${num(rt)}. ħ²/2m is ${K} eV nm². What is its total energy E?`,
      right: { text: `${num(E, 4)} eV`, value: E, why: `The part from the bend is ${num(motion, 4)} eV, and the potential energy is ${num(V)} eV. Together that makes E = ${num(E, 4)} eV.` },
      wrong: [
        { text: `${num(motion, 4)} eV`, value: motion, why: `That's only the part from the bend. The electron also has a potential energy of ${num(V)} eV here.`, mistake: "one-part-only", work: [`−${K} × ${inBrackets(bend)} / ${m} = ${num(motion, 4)}`] },
        { text: `${num(V - motion, 4)} eV`, value: V - motion, why: away ? "Here the wave bends away from the line. Bend and height have the same sign, so the part from the bend is negative." : "The bend of a hill is negative, and there's a minus in front. So this part comes out positive and has to be added.", mistake: "lost-minus", work: [`${num(V)} ${plus(-motion, 4)} = ${num(V - motion, 4)}`] },
        { text: `${num(V - (K * bracket) / m, 4)} eV`, value: V - (K * bracket) / m, why: `You left out the distance of ${b} nm between the points. The bend is much stronger than the bracket alone suggests.`, mistake: "one-part-only", work: [`−${K} × ${inBrackets(bracket)} / ${m} = ${num((-K * bracket) / m, 4)}`, `${num(V)} ${plus((-K * bracket) / m, 4)} = ${num(V - (K * bracket) / m, 4)}`] },
      ],
      solution: [
        `The full equation for a definite energy is E ψ = −(ħ²/2m) × curvature + V ψ. Divide by ψ, and you get E = V − (ħ²/2m) × curvature ÷ height.`,
        `The curvature is (${l} + ${rt} − 2 × ${m}) / ${b}² = ${num(bracket)} / ${num(b * b)} = ${num(bend)} per nm².`,
        `The part from the bend is −${K} × ${inBrackets(bend)} / ${m} = ${num(motion, 4)} eV.`,
        `E = ${num(V)} ${plus(motion, 4)} = ${num(E, 4)} eV.`,
      ],
      sense: away ? "The wave bends away from the zero line, so E has to be below V, and it is. A ball could never be here." : "The wave bends toward the zero line, so E has to be above V. And it is.",
      proof: () => V + onTheRow(l, m, rt, b, K),
    };
  }
  const b = r.pick([0.05, 0.1]), E = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), V = r.pick([0, 0, 0.5, 1, 4, 5, 6, 7]), m = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, -0.4, -0.5]), step = r.pick([0.02, 0.04, 0.05, 0.08, 0.1, -0.02, -0.04, -0.05, -0.08]);
  const l = round(m - step, 3), bend = (-(E - V) / K) * m, thousandths = (x: number) => Math.round(1000 * x) / 1000, change = thousandths(b * b * bend), straight = thousandths(2 * m - l), next = thousandths(straight + change);
  if (E === V || Math.abs(change) < 0.02 || Math.abs(next) < 0.06 || Math.abs(next) > 1.6 || Math.abs(change) > 0.7) return null;
  return {
    question: `You're drawing the wave of an electron with E = ${E} eV from left to right, at points ${b} nm apart. The last two heights are ${num(l)} and ${num(m)}, and at the second of them V is ${V} eV. (ħ²/2m is ${K} eV nm².) How high is the next point?`,
    right: { text: num(next), value: next, why: `Straight on you'd get ${num(straight)}. The bend changes that by ${b}² × ${bend < 0 ? `(${num(bend, 4)})` : num(bend, 4)} = ${num(change)}, so the next point is at ${num(next)}.` },
    wrong: [
      { text: num(straight), value: straight, why: "You went straight on. That's right only where E equals V, because there the curve doesn't bend.", mistake: "slope-for-bend", work: [`2 × ${inBrackets(m)} − ${inBrackets(l)} = ${num(straight)}`] },
      { text: num(straight - change), value: straight - change, why: E > V ? "You bent the curve the wrong way. Where E is above V it bends toward the zero line." : "You bent the curve the wrong way. Where E is below V it bends away from the zero line.", mistake: "lost-minus", work: [`${num(straight)} ${plus(-change)} = ${num(straight - change)}`] },
      { text: num(m + change), value: m + change, why: `You forgot that the curve was already ${step > 0 ? "rising" : "falling"}. It went ${step > 0 ? "up" : "down"} by ${num(Math.abs(step))} from the first point to the second, and it keeps that up.`, mistake: "one-part-only", work: [`${num(m)} ${plus(change)} = ${num(m + change)}`] },
    ],
    solution: [
      `The rule for drawing is curvature = −(2m/ħ²)(E − V) × height. Here E − V = ${num(E - V)} eV.`,
      `Curvature = −${inBrackets(E - V)} / ${K} × ${inBrackets(m)} = ${num(bend, 4)} per nm².`,
      `The bracket, left + right − 2 × middle, is the curvature times ${b}², so it's ${num(bend, 4)} × ${num(b * b)} = ${num(change)}.`,
      `So the next height is 2 × ${inBrackets(m)} − ${inBrackets(l)} ${plus(change)} = ${num(next)}.`,
    ],
    sense: E > V ? `E is above V, so the curve bends toward the zero line, which here means ${m > 0 ? "lower" : "higher"} than going straight on to ${num(straight)}.` : `E is below V, so the curve bends away from the zero line, which here means ${m > 0 ? "higher" : "lower"} than going straight on to ${num(straight)}.`,
    proof: () => solve((y) => V + onTheRow(l, m, y, b, K) - E, -5, 5),
  };
};

const bendEnergy: Idea = {
  id: "bend-energy", name: "Energy from the bend",
  spot: "You know the heights of a wave at three neighboring points, or its curvature, or its wavelength, and you want an energy. Or you have to draw the wave point by point.",
  teach: [
    "Compare yourself with the average of your two neighbors. They stand at 4 and 6, so the average is 5. If you're at 5 too, all three of you are on a straight line and there's no bend. If you're at 7, you stick out by 2. Left + right − 2 × middle is 10 − 14 = −4, which is twice as much as you stick out, with a minus sign because you stick out upward.",
    "How sharp the bend is also depends on how close your neighbors are. A 7 between 4 and 6 is a gentle bump if they're a mile away and a spike if they're an inch away. So you divide by the distance twice, once to get the slopes and once more to see how fast the slopes change.",
    "Schrödinger's equation reads the energy of motion off that number: E = −(ħ²/2m) × curvature ÷ height. We divide by the height because a wave twice as high bends twice as much everywhere, but it's still the same wave with the same energy.",
    "If there's potential energy too, add it: E = V − (ħ²/2m) × curvature ÷ height. You can also turn this around and use it as a rule for drawing. E and V tell you how much to bend, and that tells you where the next point goes.",
  ],
  see: {
    demo: { plot: "finegrid" },
    guess: "Here the energy of a ripple is read off three neighboring points, in a row that can be coarse or fine. For k = 3 the true value is 9. Set the distance between neighbors to 0.75. Will the row say 9, or more, or less?",
    saw: "It says 5.79. When the neighbors are that far apart, you step right over the top of the hill and miss some of the bend. At 0.3 it's 8.41, and at 0.05 it's 8.98. So the three points have to be close together compared with the wave, and once they are, the row no longer matters.",
  },
  plan: [
    "Work out the bracket, left + right − 2 × middle.",
    "Divide by the distance between the points twice to get the curvature.",
    "Divide by the height in the middle and multiply by −ħ²/2m.",
    "If there's any potential energy V, add it.",
    "Check the sign. If the wave bends toward the zero line, E is above V.",
  ],
  say: {
    ask: "Why does a wave with many short ripples have more energy than one with a few long ones?",
    points: ["Energy of motion shows in the bend", "A short ripple of the same height has to turn around more sharply", "Half the wavelength means four times the bend", "That means four times the energy"],
    model: "The energy of motion is how strongly the wave bends for its height. A short ripple goes up and down over a shorter distance, so it has to turn around more sharply. If the ripple is half as long, the slopes are twice as steep, and they change over half the distance. That makes four times the bend and four times the energy.",
  },
  step: "Read the energy off the bend",
  before: { lesson: "crystal-electrons", what: "the law for an electron that hops along a row of atoms" },
  make: bendProblems,
};

// ---------- Turned, not shrunk ----------

const arrowTurns: Idea = {
  id: "arrow-turns", name: "The i turns the arrows", concept: true,
  spot: "The question is what time does to a quantum wave, whether it fades, spreads, stands still or swings, or how it's different from heat.",
  teach: [
    "Hold a pencil at the bottom and let somebody push on the tip. If they push along the pencil, toward your hand, they're trying to make it shorter. If they push from the side, the pencil turns. And if the push always comes from the side, whichever way the pencil points, the tip goes around in a circle.",
    "Heat is the first kind of push. A bump keeps losing part of its own height, so 1 becomes 0.9, then 0.81, then 0.73, and soon there's nothing left. But Schrödinger's equation has an i in it, and multiplying by i is a quarter turn. So the bump pushes its own arrow from the side, and the arrow turns while its length stays 1.",
    "It has to be this way. The square of the length is a chance, and all the chances together must stay 1. If ripples faded, electrons would slowly vanish from the world.",
    "So can anything change? Yes, when several ripples lie on top of each other. The arrows of short ripples turn faster than those of long ones, so they get out of step. They cancel where they used to agree, and agree somewhere else. That's how a lump moves, spreads or swings, without any of its ripples fading.",
  ],
  see: {
    demo: { plot: "packetrun" },
    guess: "Set the width at the start to 0.5 and look at the smooth curve over the wave, which shows the length of the arrow. At time 0 its top is at 1. Now set the time to 2, and the top gets much lower. Has part of the wave faded away?",
    saw: "The top falls from 1 to about 0.49, and the width grows from 0.5 to about 2.1. Now square the height, because that's what gives the chance: about 0.24. At the start, height squared times width was 1 × 0.5, and now it's 0.24 × 2.1, which is 0.5 again. Nothing has faded. It's just spread over more places.",
  },
  plan: [
    "Is it one even ripple, or one state of definite energy? Then all the arrows turn together and no chance changes.",
    "Is it a mixture? Then its parts turn at different rates, and the chances can move around.",
    "Each part keeps its length. Shorter ripples turn faster, as the square of k.",
    "Check that all the chances still add up to 1.",
  ],
  say: {
    ask: "A drop of ink spreads out in water, and a lump of a quantum wave spreads out too. Is that the same thing?",
    points: ["Both get wider and lower", "In the ink every ripple fades, the fine ones first", "In the quantum wave no ripple fades, but they run at different speeds and get out of step", "The ink won't gather again, but the quantum wave could"],
    model: "It looks the same, but it isn't. In the ink all the bumps get leveled out, the small ones first, and what's gone is gone. In the quantum wave every ripple keeps its full strength. They just run at different speeds, so after a while they no longer meet in one place. If you turned them all around, the lump would come back together.",
  },
  step: "Like heat, with one letter changed",
  before: { lesson: "diffusion", what: "how a smell or heat spreads, and why bumps are leveled out" },
  make: fromCases({
    1: [
      (r) => {
        const minus = r.chance(0.5), times = minus ? "−i" : "i", way = minus ? "clockwise" : "counterclockwise", other = minus ? "counterclockwise" : "clockwise";
        return {
          question: `An arrow keeps getting very small changes, and each change is a tiny piece of the arrow itself, times ${times}. (Multiplying by i is a quarter turn counterclockwise.) What happens to the arrow?`,
          right: [`It goes around ${way} and keeps its length`, `When you multiply by ${times}, the change is at a right angle to the arrow, whichever way the arrow points. A push like that only turns it.`],
          wrong: [["It gets shorter and shorter and keeps its direction", "For that, the change would have to point back along the arrow. That's what multiplying by −1 does, without the i.", "fades-like-heat"], [`It goes around ${other} and keeps its length`, `It does go around, but the other way. Multiplying by ${times} is a quarter turn ${way}.`, "lost-minus"]],
          solution: ["Draw the arrow pointing to the right, and put the small change at its tip.", `Multiplied by ${times}, the change points straight ${minus ? "down" : "up"}, at a right angle to the arrow, so the tip moves sideways.`, `Now the arrow points a little ${minus ? "down" : "up"}, and the next change is at a right angle to it again. Step by step the tip goes around a circle, ${way}.`],
          sense: minus ? "This is how Schrödinger's equation turns the arrow of a state with positive energy." : "All the points of a circle are equally far from the center, so the length stays the same.",
          because: "Use the Pythagorean theorem. A side step d adds only d² to the square of the length. If you cut the step into a thousand pieces, the sum of those squares is a thousand times smaller. In the end there's nothing left of it.",
        };
      },
      (r) => {
        const [what, wave] = r.pick([["An electron", "1 nm"], ["A neutron", "0.2 nm"], ["A helium atom", "0.1 nm"], ["An electron", "5 nm"]] as const), time = r.pick(["an hour", "a year", "a million years"]);
        return {
          question: `${what} in empty space has a wave that's one even ripple with a wavelength of ${wave}, equally strong everywhere. Nothing touches it. What's left of the ripple after ${time}?`,
          right: ["All of it, because its arrows have only turned", "With the i in the law, the bend turns each arrow and doesn't make it shorter."],
          wrong: [["Less than at the start, because the hills sink and the valleys fill up", "That's what heat does, because there the bend works along the height itself. Here the i makes it work sideways.", "fades-like-heat"], ["Less, unless something keeps driving it", "It doesn't need to be driven. Nothing in the law takes anything away from an even ripple.", "outside-cause"]],
          solution: ["At each point the change comes from the bend, and for an even ripple the bend is −k² times the arrow itself.", "The i in the law gives that a quarter turn, so the change is at a right angle to the arrow.", "Every arrow turns at the same rate, and none of them gets shorter."],
          sense: "If it faded, the chance of finding the particle anywhere would shrink, and in the end the particle would be gone.",
          because: "The ripple has a definite energy, and nobody takes any of it away. A flatter ripple couldn't be the same particle with the same energy.",
        };
      },
      (r) => {
        const [who, where] = r.pick([["An electron", "a long molecule"], ["A neutron", "a trap"], ["A cold atom", "a trap made of light"], ["An electron", "a box with high walls"]] as const), later = r.pick(["a minute", "a day", "a hundred years"]);
        return {
          question: `${who} is held in ${where}, and nobody disturbs it. You add up |ψ|² × width over all the strips, once now and once ${later} later. What do you get?`,
          right: ["1 both times", "The particle is somewhere now, and it'll be somewhere later. The arrows turn, but none of the total gets lost."],
          wrong: [["1 now, and a little less later", "Then part of the particle would have vanished. Waves on a pond lose energy to the water around them, but this wave has nothing to lose it to.", "fades-like-heat"], ["It depends on how fast the particle runs around", "Running around moves chance from one strip to another, but that doesn't change the total.", "little-ball"]],
          solution: ["Each strip gives the chance of finding the particle there.", "All the strips together give the chance of finding it anywhere, and that's 1 for something that exists.", `The law only turns arrows and moves chance from strip to strip, so ${later} later the total is still 1.`],
          sense: "If you write a computer program for quantum waves, this is the first thing to check. Does the sum stay 1?",
          because: "The law only involves neighbors, so any chance that leaves one strip has to show up in the strip next to it. Nothing can get lost in between.",
        };
      },
      (r) => {
        const n = r.pick(["the lowest", "the second", "the fifth"]), who = r.pick(PEOPLE);
        return {
          question: `An electron is in ${n} state of a box, a state with one definite energy. ${who} measures again and again, always with a fresh box in the same state, first one second old, then two seconds old and so on. How does the chance of finding it in the left tenth of the box change?`,
          right: ["It doesn't change at all", "All the arrows of this state turn together at the same rate, and turning doesn't change a length."],
          wrong: [["It goes up and down as the electron runs back and forth", "A ball would do that. But a state of definite energy has the same chances at all times.", "little-ball"], ["It gets closer and closer to a tenth, as the wave levels out", "A smell in a room levels out. Here the arrows turn and keep their lengths.", "fades-like-heat"]],
          solution: ["In a state of definite energy, every arrow turns as e^(−iEt/ħ), with the same E everywhere.", "A chance is the square of a length, and turning doesn't change a length.", "So the chance in every strip stays the same, including the left tenth."],
          sense: "That's why states like this are called stationary, which means standing still.",
          because: "If the chance did change, you could use it as a clock and tell how old the state is. But one energy alone has nothing to be compared with, so there's no clock in it.",
        };
      },
    ],
    2: [
      (r) => {
        const k = r.pick([2, 3, 4, 5]), long = r.pick([2, 4, 6, 10]);
        return {
          question: `Two even ripples of an electron run through empty space. One has a wavelength of ${long * k} nm and the other ${long} nm. How do they differ as time goes on?`,
          right: [`The arrows of the short one turn ${k * k} times as fast, and both keep their length`, `Its bend is ${k} × ${k} times as strong, and the bend sets how fast the arrows turn.`],
          wrong: [[`The short one fades ${k * k} times as fast`, `You got the ${k * k} for the bend right. In a hot rod it would mean faster fading, but with the i it means faster turning.`, "fades-like-heat"], [`The arrows of the short one turn ${k} times as fast, and both keep their length`, `The rate goes with the bend, and the bend goes as the square of k. So it's ${k} × ${k}.`, "lost-square"]],
          solution: [`The short ripple has ${k} times the wave number of the long one.`, `Curvature is −k² times the height, so the short one bends ${k * k} times as strongly.`, "Its arrows turn at the rate ħk²/2m, which goes with the bend.", `So they turn ${k * k} times as fast. The lengths stay the same.`],
          sense: "Turning faster means more energy, and a short wavelength does mean more momentum and so more energy.",
          because: `Check it with energy. With ${k} times the momentum, p²/2m is ${k * k} times as large, and energy is just ħ times the rate of turning.`,
        };
      },
      (r) => {
        const [who, size] = r.pick([["An electron", "0.5 nm"], ["An electron", "2 nm"], ["A neutron", "10 nm"], ["A cold atom", "1 µm"]] as const);
        return {
          question: `${who} is released as a lump about ${size} wide. After some time the lump is twice as wide, and |ψ|² in the middle is only half as high. Why did it get lower?`,
          right: ["Its ripples run at different speeds and get out of step", "A lump is high where all its ripples are in step. After a while they aren't anymore, though each one is as strong as before."],
          wrong: [["Each of its ripples has lost half of its strength", "None of them loses anything. If they did, the chances would no longer add up to 1.", "fades-like-heat"], ["The particle has been slowed down by things it met on its way", "It didn't meet anything. A lump spreads even in perfectly empty space.", "outside-cause"]],
          solution: ["A lump is made of many even ripples that agree in the middle and cancel outside.", "Ripples with a larger k run faster, so after some time they're out of step.", "They don't agree as well in the middle anymore, and they don't cancel as well farther out.", "So the lump gets lower and wider, and all the strips together still hold a chance of 1."],
          sense: "Twice as wide and half as high makes the same height times width as before.",
          because: "No force acted, so the chance for each momentum is the same as before. If ripples had faded, those chances would have changed.",
        };
      },
      (r) => {
        const stuff = r.pick(["a copper rod", "a steel rod", "a glass rod"]), n = r.pick([2, 4, 10]);
        return {
          question: `Heat follows dT/dt = D d²T/dx². Schrödinger's equation has the same shape, but with an i in it. Suppose somebody left out the i, so that the wave of an electron behaved like the heat in ${stuff}. The electron is in a box, and its wave has ${n} hills and valleys. What would the equation say about it after a long time?`,
          right: ["That it's hardly anywhere anymore", "All the hills and valleys would level out to zero, and so would the chance of finding it. So this can't be the law."],
          wrong: [["That it comes to rest in the middle of the box", "A ball with friction would come to rest somewhere. Here the wave itself would sink to zero everywhere.", "little-ball"], ["The same as before, because one letter changes only the numbers", "It changes everything about how the wave behaves. With the i the arrows turn forever, and without it everything dies away.", "lost-factor"]],
          solution: ["Without the i, the change at each point goes along the height itself, so hills sink and valleys rise.", "The wave is zero at both walls of the box, so everything levels out toward zero.", "Then |ψ|² goes to zero everywhere, and the chances add up to less and less.", "But an electron doesn't vanish, so the i has to be there."],
          sense: `${capital(stuff)} between two blocks of ice does exactly this. In the end it's as cold as the ice all the way along.`,
          because: "A law for a particle must keep the sum of all the chances at 1, and leveling out toward zero can't do that.",
        };
      },
    ],
    3: [
      (r) => {
        const n = r.int(1, 2), m = r.int(3, 6), who = r.pick(PEOPLE);
        return {
          question: `An electron in a box is half and half in state ${n} and state ${m}, so the chance for each is ½. It's left alone, and nothing can take energy from it. ${who} asks after a very long time which state it's in. What are the chances then?`,
          right: [`Still ½ for state ${n} and ½ for state ${m}`, "Each part of the mixture turns at its own rate and keeps its length, so each chance stays the same."],
          wrong: [[`Nearly 1 for state ${n}, because state ${m} dies away faster`, "In a hot rod that would be right, because the finer ripple goes first. Here neither part dies away.", "fades-like-heat"], [`Nearly 1 for state ${n}, because it falls to the lower state the way a ball rolls downhill`, "To get lower it would have to give away energy, as light for example. It's left alone, so it can't.", "little-ball"]],
          solution: [`Write the wave as the sum of its two parts, state ${n} and state ${m}.`, "Each part has a definite energy, so all its arrows turn together and keep their lengths.", "The chance for each state is the square of the length of its part, and that doesn't change.", "What can change is where you find the electron, because the two parts turn at different rates."],
          sense: `The average energy also stays where it was, halfway between the two levels. It has to, because no energy got out.`,
          because: "Suppose the chance for the lower state grew. Then the average energy would go down, even though nothing took any energy away.",
        };
      },
      (r) => {
        const [a, b] = r.pick([["A drop of ink spreads in still water", "A lump of an electron wave spreads in empty space"], ["A warm spot spreads in a metal rod", "A lump of a neutron wave spreads in empty space"], ["A smell spreads in still air", "A lump of an atom wave spreads in empty space"]] as const);
        return {
          question: `You film two things. In the first film, ${a.charAt(0).toLowerCase()}${a.slice(1)}. In the second, ${b.charAt(0).toLowerCase()}${b.slice(1)}. Each follows its own equation. Then you run both films backward. Which of them still shows something its equation allows?`,
          right: ["Only the second one", "If you turn all the ripples of the quantum wave around, they run back and meet in the middle again. In the first film the fine detail has been leveled out, and nothing brings it back."],
          wrong: [["Neither of them, because spreading never goes back", "That's true for the first film. In the second no ripple has faded, so everything you need to rebuild the lump is still there.", "fades-like-heat"], ["Both of them, because the two equations have the same shape", "The i makes the difference. Without it, running back would mean that bumps grow out of a level surface on their own.", "lost-factor"]],
          solution: ["In the first film bumps sink. Backward, small bumps would have to grow on their own, and the law without the i never does that.", "In the second film each ripple just runs along at full strength.", "Backward, each ripple runs the other way, and the law with the i allows that just as well.", "So a lump that gets narrower is possible. You only have to start all its ripples in the right step."],
          sense: "It would be hard to arrange, like getting a crowd to walk back into the stadium in step. But no law forbids it.",
          because: "Run time backward in the equation with the i, and you get the same equation again if you also flip the sign of every i in the wave. The chances don't notice that flip. Without an i there's nothing to flip.",
        };
      },
      (r) => {
        const width = r.pick(["0.2 nm", "0.5 nm", "1 nm"]), side = r.pick(["to the left or to the right", "to the north or to the south"]);
        return {
          question: `A lump of an electron wave, ${width} wide, isn't moving ${side} on average. No force acts on it, and still it gets wider and wider. Why?`,
          right: ["Some of its ripples run one way and some the other, and they move apart", "An average of zero doesn't mean that every momentum is zero. You can't build a lump from just one ripple."],
          wrong: [["Its parts push each other away, because they're all negatively charged", "There are no parts, just one electron. And a neutron, which has no charge at all, spreads in the same way.", "fog-in-space"], ["It levels out the way heat does, until it's the same everywhere", "It looks like that, but none of its ripples fades. They only run apart, and a narrow lump spreads faster because its ripples differ more.", "fades-like-heat"]],
          solution: [`A lump ${width} wide is made of many ripples with different momenta, some to one side and some to the other.`, "On average they cancel, so the middle stays where it is.", "But each ripple runs at its own speed, so some get ahead to one side and some to the other.", "That makes the lump wider on both sides."],
          sense: "Imagine runners who start from one spot and go both ways at different speeds. On average they're still at the start, but they're more and more spread out.",
          because: "A single ripple with a momentum of exactly zero is flat and already spread over the whole line. So anything narrow must have other momenta in it.",
        };
      },
      (r) => {
        const [e1, e2] = r.pick([[0.4, 1.5], [1, 3], [0.5, 2.5], [2, 6]] as const), gap = round(e2 - e1, 3);
        return {
          question: `An electron in a box is in a mixture of two states with the energies ${e1} eV and ${e2} eV. In each state alone, the chances never change. What do you see in the mixture?`,
          right: [`The chance swings back and forth, at a rate set by ${num(gap)} eV`, `The arrows of the two parts turn at different rates. Where they agree now, they cancel a moment later. Only the difference of ${num(gap)} eV matters.`],
          wrong: [["Nothing changes, because neither of the two states changes", "Each part alone stands still. But you square the sum of the two arrows, and the angle between them changes.", "one-part-only"], [`It swings at first and then settles down at ${e1} eV`, "Nothing makes it settle. If you leave it alone, it swings like that forever.", "fades-like-heat"]],
          solution: ["At every place there are two arrows, one from each state, and you add them before you square.", `One turns at a rate set by ${e1} eV, the other at a rate set by ${e2} eV.`, `The angle between them grows steadily, at a rate set by the difference, ${num(gap)} eV.`, "When they point the same way the chance is large, and half a turn later it's small. So the place where you're likely to find the electron moves back and forth."],
          sense: `One swing takes ${num(4.136 / gap)} millionths of a billionth of a second. Two musical notes that are slightly out of tune beat in the same way.`,
          because: "Count energy from a different zero, and both rates change by the same amount. What you see can't depend on that choice, so it can only depend on the difference.",
        };
      },
    ],
  }),
};

// ---------- A narrow lump needs many waves ----------

/** Particles with ħ/m, in units that suit them, and spreads in place that are realistic. */
const HELD = [
  ["an electron", 116, "nm", "km/s", [0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 2, 5]],
  ["a muon", 560, "nm", "m/s", [0.002, 0.005, 0.01, 0.02, 0.05]],
  ["a proton", 63, "nm", "m/s", [0.005, 0.01, 0.02, 0.05, 0.1]],
  ["a helium atom", 15.9, "nm", "m/s", [0.02, 0.05, 0.1, 0.2, 0.5]],
  ["a cold rubidium atom", 0.731, "µm", "mm/s", [0.1, 0.2, 0.5, 1, 2, 5]],
] as const;

/** Spread of a free lump after a while, from its ripples: each one turns at its own rate, they are added up at many places, and the chances give the spread. `d` is ħt/m. */
function laterSpread(s: number, d: number): number {
  const kMax = 4.5 / s, far = 6 * (s + d / (2 * s)), nk = 320, nx = 90;
  let all = 0, square = 0;
  for (let i = 0; i < nx; i++) {
    const x = -far + ((i + 0.5) * 2 * far) / nx;
    let a = 0, b = 0;
    for (let j = 0; j < nk; j++) { const k = -kMax + ((j + 0.5) * 2 * kMax) / nk, size = Math.exp(-s * s * k * k), turn = k * x - (d * k * k) / 2; a += size * Math.cos(turn); b += size * Math.sin(turn); }
    all += a * a + b * b; square += x * x * (a * a + b * b);
  }
  return Math.sqrt(square / all);
}

const spreadProblems = (r: Random, level: Level): Made | null => {
  const [who, C, len, speed, sizes] = r.pick(HELD), dx = r.pick(sizes as readonly number[]), dv = C / (2 * dx);
  if (level === 1) {
    if (r.chance(0.6)) return {
      question: `${capital(who)} is confined with a spread in position of ${dx} ${len}. Its ħ/m is ${C} ${len} × ${speed}. What is the smallest its spread in speed can be, in ${speed}?`,
      right: { value: dv, why: `The smallest spread in speed is ħ/(2 m Δx) = ${C} / (2 × ${dx}) = ${num(dv)} ${speed}.` },
      wrong: [
        { value: C / dx, why: "The 2 got lost. The spreads in position and momentum multiply to ħ/2, not to ħ.", mistake: "lost-factor", work: [`${C} / ${dx} = ${num(C / dx)}`] },
        { value: (C * dx) / 2, why: "You multiplied by the spread in position. That would make a particle calmer in a tighter place, and it's the other way around.", mistake: "upside-down", work: [`${C} × ${dx} / 2 = ${num((C * dx) / 2)}`] },
        { value: (C * 2) / dx, why: "You multiplied by 2 where you need to divide by it.", mistake: "lost-factor", work: [`2 × ${C} / ${dx} = ${num((2 * C) / dx)}`] },
      ],
      typed: { unit: speed, hint: `Spread in position × spread in speed is at least half of ħ/m.` },
      solution: ["Spread in position × spread in momentum is at least ħ/2.", "Speed is momentum divided by m, so spread in position × spread in speed is at least half of ħ/m.", `So the spread in speed is at least ${C} / (2 × ${dx}) = ${num(dv)} ${speed}.`],
      sense: who === "an electron" ? `An electron in an atom is confined to about 0.05 nm and moves at about 2,000 km/s, so ${dv > 100 ? "speeds like this are nothing unusual for it" : "this is slow for an electron"}.` : `The heavier the particle, the smaller this speed. For an electron in the same place it would be ${who === "a muon" ? "207" : who === "a proton" ? "1,836" : who === "a helium atom" ? "7,300" : "158,000"} times as large.`,
      proof: () => { const bell = (u: number) => Math.exp((-u * u) / (4 * dx * dx)), tilt = (u: number) => (-u / (2 * dx * dx)) * bell(u); return C * Math.sqrt(area((u) => tilt(u) ** 2, -8 * dx, 8 * dx, 300) / area((u) => bell(u) ** 2, -8 * dx, 8 * dx, 300)); },
    };
    const v = round(dv, 2), need = C / (2 * v);
    return {
      question: `You want ${who} to be so calm that its spread in speed is only ${num(v)} ${speed}. Its ħ/m is ${C} ${len} × ${speed}. What is the smallest its spread in position can be, in ${len}?`,
      right: { value: need, why: `The smallest Δx is ħ/(2 m × spread in speed) = ${C} / (2 × ${num(v)}) = ${num(need)} ${len}.` },
      wrong: [
        { value: C / v, why: "The 2 got lost. The two spreads multiply to half of ħ/m.", mistake: "lost-factor", work: [`${C} / ${num(v)} = ${num(C / v)}`] },
        { value: v / (2 * C), why: "The fraction is upside down. A calmer particle needs more room, not less.", mistake: "upside-down", work: [`${num(v)} / (2 × ${C}) = ${num(v / (2 * C))}`] },
        { value: (2 * C) / v, why: "You multiplied by 2 where you need to divide by it.", mistake: "lost-factor", work: [`2 × ${C} / ${num(v)} = ${num((2 * C) / v)}`] },
      ],
      typed: { unit: len, hint: `Spread in position × spread in speed is at least half of ħ/m, and you know one of the two.` },
      solution: ["Spread in position × spread in speed is at least half of ħ/m.", `Half of ħ/m is ${num(C / 2)} ${len} × ${speed}.`, `So the spread in position is at least ${num(C / 2)} / ${num(v)} = ${num(need)} ${len}.`],
      sense: "If you want half the spread in speed, you have to give it twice the room.",
      proof: () => solve((x) => { const bell = (u: number) => Math.exp((-u * u) / 4), tilt = (u: number) => (-u / 2) * bell(u); return (C / x) * Math.sqrt(area((u) => tilt(u) ** 2, -8, 8, 60) / area((u) => bell(u) ** 2, -8, 8, 60)) - v; }, need / 50, need * 50),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [what, k, unit, l, spreads] = r.pick([["an electron", K, "eV", "nm", [0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4]], ["a proton in a nucleus", 20.7, "MeV", "fm", [1, 1.2, 1.5, 2, 2.5, 3, 4]], ["an electron in a crystal of gallium arsenide", 0.57, "eV", "nm", [1, 1.5, 2, 2.5, 3, 4]]] as const), s = r.pick(spreads as readonly number[]), E = k / (4 * s * s);
      return {
        question: `${capital(what)} is confined to a lump with a spread of ${s} ${l}, and on average it's at rest. Its momentum still has a spread of at least ħ/(2Δx). What is the smallest its energy of motion can be, in ${unit}? (Its ħ²/2m is ${k} ${unit} ${l}².)`,
        right: { value: E, why: `The energy of motion is p²/2m. With p = ħ/(2Δx) that's (ħ²/2m) / (4Δx²) = ${k} / (4 × ${num(s * s)}) = ${num(E)} ${unit}.` },
        wrong: [
          { value: k / (s * s), why: "The 2 in ħ/(2Δx) got lost. When you square it, it becomes a 4 in the denominator.", mistake: "lost-factor", work: [`${k} / ${s}² = ${num(k / (s * s))}`] },
          { value: k / (2 * s * s), why: "The 2 in ħ/(2Δx) has to be squared along with everything else, so it becomes a 4.", mistake: "lost-square", work: [`${k} / (2 × ${num(s * s)}) = ${num(k / (2 * s * s))}`] },
          { value: k / (4 * s), why: "Energy goes as the square of the momentum, so Δx has to be squared too.", mistake: "lost-square", work: [`${k} / (4 × ${s}) = ${num(k / (4 * s))}`] },
        ],
        typed: { unit, hint: "Put p = ħ/(2Δx) into p²/2m, and square everything in it." },
        solution: ["The average momentum is zero, but its spread isn't. The average of p² is the square of the spread.", `The spread is at least ħ/(2Δx), so the average of p²/2m is at least ħ²/(2m) × 1/(4Δx²).`, `Here 4Δx² = 4 × ${s}² = ${num(4 * s * s)} ${l}².`, `So the energy is at least ${k} / ${num(4 * s * s)} = ${num(E)} ${unit}.`],
        sense: unit === "MeV" ? "Protons in nuclei really do have energies of some MeV, and that's why it takes such a strong force to hold them together." : what === "an electron" ? "Energies in atoms are like this too, a few eV for a size of about a tenth of a nanometer." : "In this crystal the electron acts as if it had very little mass, so confining it costs more.",
        proof: () => { const bell = (u: number) => Math.exp((-u * u) / (4 * s * s)), tilt = (u: number) => (-u / (2 * s * s)) * bell(u); return (k * area((u) => tilt(u) ** 2, -8 * s, 8 * s, 400)) / area((u) => bell(u) ** 2, -8 * s, 8 * s, 400); },
      };
    }
    if (kind === 1) {
      const k1 = r.pick([10, 12, 15, 20, 25, 30, 40]), gap = r.pick([0.2, 0.5, 1.25, 1.5, 2, 2.5, 4, 5]), k2 = round(k1 + gap, 4), d = Math.PI / gap;
      return {
        question: `Two equally strong even waves have the wave numbers ${k1} and ${k2} per nm. At one place they're exactly in step. How far from there do they first cancel, in nm?`,
        right: { value: d, why: `One gets ahead of the other by ${num(gap)} radians in every nm. They cancel when they're half a turn apart, at π, so that happens after π / ${num(gap)} = ${num(d)} nm.` },
        wrong: [
          { value: 2 * d, why: "At that distance they're a whole turn apart, so they're back in step. They cancel at half a turn.", mistake: "lost-factor", work: [`2π / ${num(gap)} = ${num(2 * d)}`] },
          { value: gap / Math.PI, why: "The fraction is upside down. Waves that differ more get out of step sooner.", mistake: "upside-down", work: [`${num(gap)} / π = ${num(gap / Math.PI)}`] },
          { value: Math.PI / k1, why: "That's half a wavelength of the first wave alone. What matters is how much the two differ.", mistake: "one-part-only", work: [`π / ${k1} = ${num(Math.PI / k1)}`] },
          { value: 1 / gap, why: "Half a turn is π radians, not 1.", mistake: "lost-factor", work: [`1 / ${num(gap)} = ${num(1 / gap)}`] },
        ],
        typed: { unit: "nm", hint: "How many radians does one arrow gain on the other in each nm? And at what angle between them do two equal arrows cancel?" },
        solution: [`In each nm the first arrow turns ${k1} radians and the second ${k2}, so the second one gains ${num(gap)} radians.`, "Two equal arrows cancel when they point in opposite directions, half a turn apart. That's π = 3.14 radians.", `${num(gap)} × d = 3.14, so d = 3.14 / ${num(gap)} = ${num(d)} nm.`],
        sense: "For a lump half as wide, the two waves would have to differ by twice as much.",
        // Another way: walk along the line and look for the first place where the two arrows together are shortest.
        proof: () => { const long = (x: number) => (Math.cos(k1 * x) + Math.cos(k2 * x)) ** 2 + (Math.sin(k1 * x) + Math.sin(k2 * x)) ** 2; let x = 0; while (long(x + 0.002) < long(x) + 1e-12) x += 0.002; return x; },
      };
    }
    const [heavy, M, unit] = r.pick([["a muon", 207, 1000], ["a proton", 1836, 1000], ["a hydrogen atom", 1837, 1000], ["a helium atom", 7294, 1000]] as const), size = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 1]), narrower = r.pick([1, 1, 2, 4, 5, 10]), v = 58 / size, w = (v * unit * narrower) / M, tight = narrower === 2 ? "half" : narrower === 4 ? "a quarter" : narrower === 5 ? "a fifth" : "a tenth", place = narrower === 1 ? "a place of the same size" : `a place only ${tight} as wide`;
    return {
      question: `An electron confined to a spread of ${size} nm has a spread in speed of at least ${num(v)} km/s. Now ${heavy}, which has ${num(M)} times the mass, is confined to ${place}. What is the smallest its spread in speed can be, in m/s?`,
      right: { value: w, why: `${narrower === 1 ? "The spread in momentum is the same" : `The spread in momentum is ${narrower} times as large`}, and the mass is ${num(M)} times as large. So the spread in speed is ${num(v * 1000)}${narrower === 1 ? "" : ` × ${narrower}`} / ${num(M)} = ${num(w)} m/s.` },
      wrong: [
        { value: v * 1000 * narrower, why: "You left out the mass. The size of the place sets the spread in momentum, and you have to divide by the mass to get the speed.", mistake: "one-part-only", work: [`${num(v)} km/s${narrower === 1 ? "" : ` × ${narrower}`} = ${num(v * 1000 * narrower)} m/s`] },
        ...(narrower > 1 ? [{ value: (v * 1000) / narrower / M, why: "A narrower place makes a particle wilder, not calmer, so you have to multiply by that factor.", mistake: "upside-down", work: [`${num(v * 1000)} / (${narrower} × ${num(M)}) = ${num((v * 1000) / narrower / M)}`] }, { value: (v * 1000) / M, why: `The place is only ${tight} as wide, and that matters too.`, mistake: "one-part-only", work: [`${num(v * 1000)} / ${num(M)} = ${num((v * 1000) / M)}`] }] : []),
        { value: (v * 1000 * narrower) / Math.sqrt(M), why: "You took the square root of the mass. That would be right for equal energies, but the size of the place sets the momentum.", mistake: "lost-square", work: [`√${num(M)} = ${num(Math.sqrt(M), 4)}`, `${num(v * 1000 * narrower)} / ${num(Math.sqrt(M), 4)} = ${num((v * 1000 * narrower) / Math.sqrt(M))}`] },
        { value: (v * narrower) / M, why: "That's the right number in km/s. In m/s it's a thousand times as large.", mistake: "stopped-early", work: [`${num(v * narrower)} / ${num(M)} = ${num((v * narrower) / M)}`] },
      ],
      typed: { unit: "m/s", hint: "The size of the place sets the spread in momentum. How do you get from momentum to speed?" },
      solution: [`The spread in momentum is at least ħ/(2Δx). It depends on the size of the place and not on the particle.${narrower === 1 ? " So it's the same here." : ""}`, ...(narrower === 1 ? [] : [`The place is only ${tight} as wide, so the spread in momentum is ${narrower} times as large.`]), `Speed is momentum divided by mass, and the mass is ${num(M)} times as large.`, `So the spread in speed is at least ${num(v * 1000)} m/s${narrower === 1 ? "" : ` × ${narrower}`} / ${num(M)} = ${num(w)} m/s.`],
      sense: "Heavy things are calmer. That's why the nuclei in a molecule sit nearly still while the electrons fill the space around them.",
      proof: () => { const mass = 9.109e-31 * M, dxNew = (size * 1e-9) / narrower, bell = (u: number) => Math.exp((-u * u) / 4), tilt = (u: number) => (-u / 2) * bell(u); return ((1.0546e-34 / mass / dxNew) * Math.sqrt(area((u) => tilt(u) ** 2, -8, 8, 300) / area((u) => bell(u) ** 2, -8, 8, 300))) * (58 / 57.888); },
    };
  }
  const kind = r.int(0, 2), atom = r.chance(0.35), c = atom ? 0.731 : 116, s = atom ? r.pick([0.2, 0.3, 0.5, 0.8, 1]) : r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), v = c / (2 * s), l = atom ? "µm" : "nm", vu = atom ? "mm/s" : "km/s", tu = atom ? "milliseconds" : "fs", perStep = atom ? 1 : 0.001;
  const what = atom ? "a cold rubidium atom" : "an electron", fs = atom ? "" : " (1 fs is 10⁻¹⁵ s. Something moving at 1 km/s covers 0.001 nm in that time.)", ms = atom ? " (Something moving at 1 mm/s covers 1 µm in a millisecond.)" : "";
  if (kind === 0) {
    const t = atom ? r.pick([0.2, 0.5, 1, 1.5, 2, 3]) : r.pick([0.1, 0.2, 0.3, 0.5, 1, 2, 3, 5]), run = v * t * perStep, later = Math.hypot(s, run);
    if (run / s < 0.35 || run / s > 4) return null;
    return {
      question: `${capital(what)} is released as a bell-shaped lump with a spread of ${s} ${l}. Its ħ/m is ${c} ${l} × ${vu}. How large is its spread in position after ${num(t)} ${tu}, in ${l}?${fs}${ms}`,
      right: { value: later, why: `Its spread in speed is ${c} / (2 × ${s}) = ${num(v)} ${vu}. In that time it adds a spread of ${num(run)} ${l}, and √(${s}² + ${num(run)}²) = ${num(later, 4)} ${l}.` },
      wrong: [
        { value: s + run, why: "You just added the two spreads. They have nothing to do with each other, so it's their squares that add, as in a random walk.", mistake: "lost-square", work: [`${s} + ${num(run)} = ${num(s + run)}`] },
        { value: run, why: "That's only the part that comes from the different speeds. The lump also had a width at the start.", mistake: "one-part-only", work: [`${num(v)} ${vu} for ${num(t)} ${tu} is ${num(run)} ${l}`] },
        { value: Math.hypot(s, 2 * run), why: "The 2 in ħ/(2 m Δx) got lost, so the spread in speed came out twice as large.", mistake: "lost-factor", work: [`${c} / ${s} = ${num(2 * v)} ${vu}`, `√(${s}² + ${num(2 * run)}²) = ${num(Math.hypot(s, 2 * run))}`] },
        { value: s, why: "You left it as it was at the start. With no force the speeds don't change, but they're different from each other, and that makes the lump wider.", mistake: "one-part-only" },
      ],
      typed: { unit: l, hint: "Take three steps. Find the spread in speed, then how far that carries the parts in this time, and then add the two spreads by their squares." },
      solution: [`A bell-shaped lump has the smallest spread in speed there can be, ${c} / (2 × ${s}) = ${num(v)} ${vu}.`, `In ${num(t)} ${tu} that adds a spread of ${num(run)} ${l}.`, `It already had a spread of ${s} ${l}. Two spreads that have nothing to do with each other add by their squares.`, `So the spread is √(${s}² + ${num(run)}²) = √(${num(s * s)} + ${num(run * run, 4)}) = ${num(later, 4)} ${l}.`],
      sense: run > s ? "By now most of the width comes from the spread in speed." : "It hasn't grown much yet, because its parts haven't moved far compared with the width at the start.",
      proof: () => laterSpread(s, c * t * perStep),
    };
  }
  if (kind === 1) {
    const times = r.pick([1.25, 1.5, 2, 3, 4, 5]), t = (s * Math.sqrt(times * times - 1)) / (v * perStep), root = Math.sqrt(times * times - 1);
    return {
      question: `${capital(what)} is released as a bell-shaped lump with a spread of ${s} ${l}. Its ħ/m is ${c} ${l} × ${vu}. After how many ${tu} is it ${times} times as wide?${fs}${ms}`,
      right: { value: t, why: `Squares add, so the different speeds have to bring a spread of √(${times}² − 1) = ${num(root, 4)} times ${s} ${l}. At ${num(v)} ${vu} that takes ${num(t)} ${tu}.` },
      wrong: [
        { value: (s * (times - 1)) / (v * perStep), why: `You had the motion supply only the missing ${num((times - 1) * s)} ${l}, as if the spreads just added up. It's their squares that add.`, mistake: "lost-square", work: [`${num(times - 1)} × ${s} = ${num((times - 1) * s)} ${l}`, `at ${num(v)} ${vu}: ${num((s * (times - 1)) / (v * perStep))}`] },
        { value: (s * times) / (v * perStep), why: "You forgot that it already had a width at the start. The motion doesn't have to supply all of it.", mistake: "one-part-only", work: [`${times} × ${s} = ${num(times * s)} ${l}`, `at ${num(v)} ${vu}: ${num((s * times) / (v * perStep))}`] },
        { value: t / 2, why: "The 2 in ħ/(2 m Δx) got lost, so the speeds came out twice as large.", mistake: "lost-factor", work: [`${c} / ${s} = ${num(2 * v)} ${vu}`, `${num(root * s)} ${l} at that speed: ${num(t / 2)}`] },
      ],
      typed: { unit: tu, hint: `Spreads add by their squares. How much must the motion add to make the lump ${times} times as wide?` },
      solution: [`The spread in speed is ${c} / (2 × ${s}) = ${num(v)} ${vu}.`, `Spreads add by their squares: (${times} × ${s})² = ${s}² + run². So the motion has to add run = ${s} × √(${times}² − 1) = ${s} × ${num(root, 4)} = ${num(s * root, 4)} ${l}.`, `The motion adds ${num(v * perStep, 4)} ${l} in each ${atom ? "millisecond" : "fs"}.`, `So the time is ${num(s * root, 4)} / ${num(v * perStep, 4)} = ${num(t)} ${tu}.`],
      sense: "If it started half as wide, it would take a quarter of the time, with half as far to go at twice the speed.",
      // Another way: add up the ripples at one later moment, see how much the square of the width has grown, and scale with the square of the time.
      proof: () => { const d = 2 * s * s, grown = laterSpread(s, d) ** 2 - s * s; return ((d / c) * Math.sqrt((times * times * s * s - s * s) / grown)) / perStep; },
    };
  }
  const m = r.pick([1, 1.5, 2, 2.5, 3]), vAsk = round(m * v, 3), q = vAsk / v, chance = 100 * Math.exp((-q * q) / 2);
  return {
    question: `${capital(what)} is confined to a bell-shaped lump with a spread of ${s} ${l}, and on average it's at rest. Its ħ/m is ${c} ${l} × ${vu}. How large is the chance of a speed near ${num(vAsk)} ${vu}, as a percentage of the chance of a speed near zero?`,
    right: { value: chance, why: `The spread in speed is ${num(v)} ${vu}, so this is ${num(q)} spreads from the average. There a bell curve is down to e^(−${num(q)}²/2) = ${num(chance / 100)}.` },
    wrong: [
      { value: 100 * Math.exp((-q * q) / 4), why: "That's how much smaller the amplitude is. The chance goes as its square.", mistake: "not-squared", work: [`e^(−${num(q)}²/4) = ${num(Math.exp((-q * q) / 4))}`] },
      { value: 100 * Math.exp((-q * q) / 8), why: "The 2 in ħ/(2 m Δx) got lost, so the spread in speed came out twice as large.", mistake: "lost-factor", work: [`${c} / ${s} = ${num(2 * v)} ${vu}`, `e^(−${num(q / 2)}²/2) = ${num(Math.exp((-q * q) / 8))}`] },
      { value: 100 * Math.exp(-q / 2), why: "In a bell curve, the distance from the middle has to be squared.", mistake: "lost-square", work: [`e^(−${num(q)}/2) = ${num(Math.exp(-q / 2))}`] },
      { value: 100, why: "Only a spike with no width contains all momenta equally. This lump has a width, so large momenta are rarer in it.", mistake: "one-part-only" },
    ],
    typed: { unit: "%", hint: "Find the spread in speed first. How many spreads away from the average is this speed? At x spreads, a bell curve is down to e^(−x²/2)." },
    solution: ["A bell in position gives a bell in momentum, and so in speed too.", `Its spread is ${c} / (2 × ${s}) = ${num(v)} ${vu}.`, `${num(vAsk)} ${vu} is ${num(vAsk)} / ${num(v)} = ${num(q)} spreads from the average, which is zero.`, `A bell curve goes as e^(−x²/2), where x is the number of spreads, so here it's e^(−${num((q * q) / 2)}) = ${num(chance / 100)}, or ${num(chance)} percent.`],
    sense: m >= 2.5 ? "This many spreads from the middle, there's almost nothing left of a bell curve." : "If you confined it to half the space, this speed would be much less unusual.",
    // Another way: hold an even wave next to the lump and add up, strip by strip, for both speeds.
    proof: () => { const amount = (k: number) => area((x) => Math.exp((-x * x) / (4 * s * s)) * Math.cos(k * x), -12 * s, 12 * s, 1200); return 100 * (amount(vAsk / c) / amount(0)) ** 2; },
  };
};

const narrowWide: Idea = {
  id: "narrow-wide", name: "Narrow in position, wide in momentum",
  spot: "A particle is confined to a small place, and you're asked for a speed, a momentum, an energy or how wide it gets later. The words \"spread\" and \"smallest\" are a good sign.",
  teach: [
    "Lay two combs on top of each other and hold them up to the light. One has 10 teeth per centimeter and the other 11. At the left edge the teeth line up, and light comes through. Half a centimeter along they're half a tooth apart, and the gaps are closed. If you want them closed after only a millimeter, the second comb has to be very different, with 15 teeth per centimeter.",
    "Waves work the same way. A lump is a place where many even waves are in step, while they cancel all around it. You can make a wide lump from waves that are almost alike. A narrow one needs very different waves, and that means very different momenta.",
    "The best any shape can do is Δx × Δp = ħ/2. For an electron, that makes the spread in position times the spread in speed 58 nm × km/s. Confine it to 1 nm, and its speeds are spread over 58 km/s. Confine it to 0.1 nm, and it's 580 km/s.",
    "This has nothing to do with clumsy measuring. It's a fact about lumps, and it has consequences. A particle that's confined can never be completely at rest, and one that's released spreads out, faster the tighter it was held.",
  ],
  see: {
    demo: { plot: "packet" },
    guess: "With a length of 4 you can count lots of ripples and say how long each one is. Now shorten the wave train to 0.5. Can you still say how long a ripple is? And what will happen to the spread in momentum?",
    saw: "There's one hump left, with a dip on each side and hardly anything beyond that. With so little to go on, nobody can say exactly how long a ripple is. The spread in momentum has gone from about 0.13 to 1. The train is an eighth as long and the spread is eight times as large, so the product is still one half.",
  },
  plan: [
    "Spread in position × spread in momentum is at least ħ/2. That's true for any particle, whatever its mass.",
    "For a speed, divide by the mass or use ħ/m. For an energy, put the momentum into p²/2m.",
    "For a later width, ask how much the different speeds add, and combine that with the first width by adding squares.",
    "Check the direction. Tighter in position must come out wilder in speed.",
  ],
  say: {
    ask: "Could a better microscope show an electron at rest in one exact spot?",
    points: ["A lump at one exact spot has to be made of all kinds of waves", "Different waves mean different momenta", "So an electron in one exact spot has no definite speed, not even zero", "That comes from how waves add up, not from the microscope"],
    model: "No, and it's not the microscope's fault. To make a wave that's large in only one spot, I have to add lots of very different waves so that they cancel everywhere else. But different waves have different momenta. So an electron in one exact spot has no exact speed at all, and it can't be at rest. There's nothing there for a better microscope to see.",
  },
  step: "Why a narrow lump needs many waves",
  before: { lesson: "size-of-things", what: "de Broglie's waves, and the first look at the uncertainty rule" },
  make: spreadProblems,
};

// ---------- Only certain energies stay in a trap ----------

const ORDINAL = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh"] as const;
const TIMES = ["never", "once", "twice", "three times", "four times", "five times", "six times"] as const;

const trapLevels: Idea = {
  id: "trap-levels", name: "Why trapped means steps", concept: true,
  spot: "A particle is trapped, or has just gotten free, and the question is which energies it can have, why the lowest one isn't zero, or what the wave does outside.",
  teach: [
    "Imagine rolling a ball up a smooth hill so that it comes to rest exactly at the top. If it's a little too slow, it turns around and rolls back. If it's a little too fast, it goes over and runs down the other side. Out of all the speeds you could give it, only one works.",
    "A wave coming out of a trap has the same problem. Outside, where E is less than V, the rule for drawing bends the curve away from the zero line. If it arrives a little too high, it runs off upward, and if it's a little too low, it runs off downward. It dies away to zero only if its height and slope fit together exactly.",
    "The height and slope at the wall depend on how strongly the wave has bent inside, and that depends on the energy. At almost every energy the wave runs off to infinity, which can't be a trapped particle. The few energies that are exactly right are the levels.",
    "Two things follow from this. The lowest level isn't zero, because a wave that has to come down on both sides must bend in between. And above the top of the trap there are no steps, because there the wave swings outside too, and nothing has to fit.",
  ],
  see: {
    demo: { plot: "shootwell" },
    guess: "The first level is at 0.30 eV and the second at 1.18 eV. You'll watch the right end of the wave while you raise the energy from 0.2 to 1.3 eV. Guess first how often it will switch between running off upward and running off downward.",
    saw: "Twice. Below 0.30 eV it runs off upward, between 0.30 and 1.18 eV downward, and above 1.18 eV upward again. At each switch there's one energy exactly in between where it does neither. That's how computers find levels. They look for the energy where the wave switches.",
  },
  plan: [
    "Compare E with V at each place. Where E is greater the wave swings, and where it's less the wave dies away or runs off.",
    "Is there a region on both sides where E is below V? Then the particle is trapped, and there are steps.",
    "Count how often the wave crosses the zero line. The lowest state never does, and each state above it crosses once more.",
    "More bend means more energy. So ask what the change in the question does to the bend.",
  ],
  say: {
    ask: "Why does an atom give off light in only a few sharp colors?",
    points: ["The electron is trapped, so its wave must die away outside", "That works only for certain energies", "The light carries off the difference between two of them", "A free electron has no steps like that"],
    model: "The electron in an atom is trapped, so its wave has to die away on all sides. If I try one energy after another, the wave almost always runs off instead, and only certain energies fit. When the electron drops from one of them to a lower one, the light carries off the difference. Only certain differences are possible, so you only get certain colors.",
  },
  step: "A wave that stays in the trap",
  before: { lesson: "modes", what: "why a string that is held at both ends has only certain notes" },
  make: fromCases({
    1: [
      (r) => {
        const E = r.pick([1, 2, 3]), V = r.pick([0, 4, 5, 6]), above = r.chance(0.5), swing = E > V, up = swing ? !above : above, side = above ? "above" : "below";
        return {
          question: `At some place the potential energy is ${V} eV. An electron has a total energy of ${E} eV, and its wave is ${side} the zero line there. Which way does the wave bend?`,
          right: [`${up ? "Up" : "Down"}, ${swing ? "back toward the zero line" : "away from the zero line"}`, swing ? "E is greater than V, so the bend has the opposite sign from the height." : "E is less than V, so the bend has the same sign as the height."],
          wrong: [[`${up ? "Down" : "Up"}, ${swing ? "away from the zero line" : "back toward the zero line"}`, `That would be right if E were ${swing ? "less" : "greater"} than V. Here E − V is ${num(E - V)} eV.`, "lost-minus"], ["It depends on whether the wave is rising or falling there", "That's the slope, which tells you where the curve is heading right now. The bend depends only on E − V and the height.", "slope-for-bend"]],
          solution: [`The rule for drawing is curvature = −(2m/ħ²)(E − V) × height.`, `Here E − V = ${E} − ${V} = ${num(E - V)} eV, so the number in front of the height is ${swing ? "negative" : "positive"}.`, `The height is ${above ? "above" : "below"} zero, so the curvature is ${up ? "positive and the wave bends up, as in a valley" : "negative and the wave bends down, as on a hill"}.`, `So relative to the zero line, the wave bends ${swing ? "back toward it" : "away from it"}.`],
          sense: swing ? "Where a ball would have energy to move, the wave always gets bent back to the line, and that's what makes it swing." : "A ball could never be at a place like this. The wave can, but it can't swing there.",
          because: `Turn the picture upside down, and the height and the bend both change sign. So the only question is toward or away, and that depends on E − V alone, which is ${swing ? "positive" : "negative"} here.`,
        };
      },
      (r) => {
        const n = r.int(1, 7), what = r.pick(["a trap with a single dip in the middle", "a box with high walls", "a tiny crystal inside another material"]);
        return {
          question: `An electron is held in ${what}. How often does the wave of the ${n === 1 ? "lowest state" : `${ORDINAL[n]} state, counted from the lowest,`} cross the zero line inside it?`,
          right: [capital(TIMES[n - 1]), n === 1 ? "The lowest state is a single hill. A crossing would mean more bend and more energy." : `The lowest state doesn't cross it at all, and each state above it crosses once more.`],
          wrong: [[capital(n < 7 ? TIMES[n] ?? "seven times" : "seven times"), n === 1 ? "A wave that crosses once has two loops, and that's the second state." : `That's the number of loops. ${capital(["", "", "two", "three", "four", "five", "six", "seven"][n])} loops have ${n === 2 ? "one crossing" : `${["", "", "", "two", "three", "four", "five", "six"][n]} crossings`} between them.`, "lost-factor"], [n < 6 ? capital(TIMES[n + 1]) : n === 6 ? "Seven times" : "Eight times", "You counted the walls too. The wave comes down to zero there, but it doesn't cross.", "lost-factor"]],
          solution: ["The lowest energy goes with the least bend, and that's one hill with no crossing.", "The next wave that fits has one loop above the line and one below, with one crossing in between.", n === 1 ? "So the lowest state is the one with no crossings." : `Each state after that has one more loop. State ${n} has ${n} loops, with ${n - 1} ${n === 2 ? "crossing" : "crossings"} between them.`],
          sense: n === 1 ? "It's like a jump rope with a single arch." : `The more crossings there are, the shorter the loops and the higher the energy of motion.`,
          because: "Raise the energy slowly from the bottom of the trap. The wave bends more and more, and new crossings come in from the side one at a time. There's a level wherever the wave just manages to die away.",
        };
      },
      (r) => {
        const [who, top, more, trap] = r.pick([["the electron of a hydrogen atom", 13.6, 5, "hydrogen atom"], ["the outer electron of a sodium atom", 5.1, 2, "sodium atom"], ["the outer electron of a cesium atom", 3.9, 1.3, "cesium atom"], ["an electron in a trap 3.6 eV deep", 3.6, 0.7, "trap"], ["a neutron that's bound by 8 MeV in a nucleus", 8, 3, "nucleus"]] as const), unit = trap === "nucleus" ? "MeV" : "eV";
        return {
          question: `It takes at least ${top} ${unit} to free ${who}. Now it gets more than that. Which energies can it have once it's free?`,
          right: ["Any energy above the edge", "Outside, the wave swings and never runs off, so no energy is ruled out."],
          wrong: [["Only certain ones, with steps as in the " + trap, "The steps came from having to die away outside, and a free wave doesn't have to.", "levels-everywhere"], ["Only zero, since it used up everything it got", `If it gets ${num(top + more)} ${unit}, it uses ${top} ${unit} to get free, and the other ${more} ${unit} are left for its motion.`, "one-part-only"]],
          solution: [`While it's trapped, E is below V far outside, and the wave has to die away there. That's what gives separate levels.`, "Once it's free, E is above V everywhere far outside, so the wave swings there.", "A wave that swings never runs off, whatever the energy is, so nothing is ruled out."],
          sense: trap === "nucleus" ? "If you shine gamma rays of all energies on lots of these nuclei, the freed neutrons come out at all speeds." : `If you shine ultraviolet light of all wavelengths on lots of these ${trap === "trap" ? "traps" : "atoms"}, the freed electrons come out at all speeds.`,
          because: "Put walls around the whole space, very far away. Then there are levels again, but they're so close together that nobody could tell them apart from no steps at all.",
        };
      },
      (r) => {
        const [who, where] = r.pick([["An electron", "a tiny crystal"], ["A neutron", "a nucleus"], ["A helium atom", "a narrow pore"], ["A proton", "a gap between two atoms"], ["An atom", "a trap made of light"]] as const);
        return {
          question: `${who} is held in ${where}. You cool everything down as far as it will go. Why does it still have some energy of motion?`,
          right: ["Its wave has to come down on both sides, and that takes a bend", "Bend is energy of motion. The lowest state is the least bent wave that fits, but it isn't flat."],
          wrong: [["The walls still tremble a little and keep pushing it", "Imagine walls that are perfectly still. The lowest state has the same energy anyway.", "outside-cause"], ["It hasn't had enough time to lose the last bit", "Time doesn't help. There's no state with less energy for it to go to.", "outside-cause"], ["It doesn't. When it's that cold, everything lies still", "That's true of balls. But the wave of a particle at rest would be flat and endless, so it wouldn't be in the trap.", "little-ball"]],
          solution: ["Being trapped means that the wave is practically zero outside, on both sides.", "Being there at all means that it isn't zero inside.", "So it goes up and comes down again, which means it has to bend.", "Bend means energy of motion, and the least bend that does the job gives the lowest level."],
          sense: "In a smaller trap the bend has to be sharper, so even more energy is left.",
          because: "With no energy of motion its momentum would be exactly zero, with no spread. Then it couldn't be in a small place, because spread in position times spread in momentum is never below ħ/2.",
        };
      },
    ],
    2: [
      (r) => {
        const [low, high, way1, way2, level] = r.pick([[0.28, 0.32, "upward", "downward", "0.30"], [1.15, 1.21, "downward", "upward", "1.18"], [2.5, 2.58, "upward", "downward", "2.54"]] as const);
        return {
          question: `You draw the wave in a trap from left to right. At ${low} eV its right end runs off ${way1}, and at ${high} eV it runs off ${way2}. What does that tell you?`,
          right: [`Somewhere between ${low} and ${high} eV there's an allowed energy`, "On the way from one to the other there must be an energy where it runs off neither way. There it dies away."],
          wrong: [[`Every energy between ${low} and ${high} eV is allowed`, "At almost all of them the wave still runs off one way or the other. It does neither at only one point.", "levels-everywhere"], ["Neither of the two is allowed, and that's all you can say", "You can say more. The end moves smoothly from one side to the other, so it has to pass through the middle.", "one-part-only"]],
          solution: ["A wave that runs off, up or down, can't be a trapped electron. So neither of these energies is a level.", "If you raise the energy a little, the curve changes a little, without any jumps.", `So on the way from ${low} to ${high} eV its end passes from one side to the other, and at one energy it runs off neither way.`, `That energy is a level. If you keep trying the middle, you end up at ${level} eV.`],
          sense: "It's like tuning a guitar. Between too low and too high there's a place that's right.",
          because: "Cut the range in half and look again. In one of the two halves the end still switches sides. Keep doing that, and the range shrinks to a single energy.",
        };
      },
      (r) => {
        const V = r.pick([4, 5, 8, 10]), E = r.pick([1, 2, 3]), what = r.pick(["just outside the wall of its trap", "inside a thin barrier", "in the gap between two metal tips"]);
        return {
          question: `An electron with an energy of ${E} eV is sometimes found ${what}, where V is ${V} eV. How is that possible?`,
          right: ["Its wave dies away gradually there and doesn't stop all at once", "Where E is below V the wave can't swing, but it still reaches in a little. Its square gives a small chance."],
          wrong: [[`It borrows the missing ${V - E} eV from the wall for a moment`, "Nobody lends it anything. Its energy is definite the whole time. The wave just doesn't stop at a sharp line.", "outside-cause"], ["It isn't possible, so the measurement must be wrong", "A ball couldn't be there. But electrons are found in places like this all the time, and some microscopes depend on it.", "little-ball"]],
          solution: [`E − V is ${E} − ${V} = ${num(E - V)} eV, which is negative. So the wave bends away from the zero line.`, "One curve that does this comes down more and more gently and never crosses the line. That's the one that fits.", "So the wave is still there past the edge, but it gets smaller the farther in you go.", "The square of its height gives the chance of finding the electron there, which is small but not zero."],
          sense: "It dies away fast. For an electron that takes a fraction of a nanometer, and for bigger things far less, so you never notice it.",
          because: "The wave can't have a gap or a corner at the edge. If it were zero right behind the edge, its height and slope would both be zero there, and then the rule would give zero everywhere, inside too.",
        };
      },
      (r) => {
        const [light, k] = r.pick([["a particle twice as heavy", 2], ["a particle four times as heavy", 4], ["a particle nine times as heavy", 9]] as const);
        return {
          question: `You take the electron out of a trap and put ${light} into the same trap. What happens to the levels?`,
          right: ["They move down and closer together, and more of them fit in", "The heavier particle bends more strongly for the same energy of motion, so it can make its loops with less energy."],
          wrong: [["They move up, because a heavier thing has more energy", "In a trap like this it's the other way around. Energy of motion is p²/2m, with the mass in the denominator.", "upside-down"], ["They stay where they are, because the trap is the same", "The trap sets V. But how strongly the wave bends for a given E − V also depends on the mass.", "one-part-only"]],
          solution: ["The rule for drawing is curvature = −(2m/ħ²)(E − V) × height.", `With ${k} times the mass the same E − V bends the wave ${k} times as strongly.`, "So the loops that fit into the trap are already there at a lower energy.", "All the levels move down, and that makes room for new ones at the top."],
          sense: "If you keep making it heavier, the levels get so close together that nobody can see the steps anymore. That's why you never notice any for a marble in a bowl.",
          because: `In a box with very high walls the levels are n² h²/(8 m L²). With ${k} times the mass, each of them is divided by ${k}.`,
        };
      },
    ],
    3: [
      (r) => {
        const who = r.pick(PEOPLE), depth = r.pick(["a tenth", "a hundredth", "a thousandth"]);
        return {
          question: `${who} makes a trap shallower and shallower, down to ${depth} of its original depth. Everything happens along one line, and V is the same on both sides. Can a trap that shallow still hold an electron?`,
          right: ["Yes, there's always at least one level, just below the top", "Inside, the wave only needs a tiny bend to go from rising very gently to falling very gently. Any trap can give it that much."],
          wrong: [["No, because the lowest level would be above the top", "In a box with hard walls the wave must come down to zero at the walls, and that takes a lot of energy. Here it can reach far outside, so it hardly needs any bend.", "one-part-only"], ["Yes, and the electron lies still at the bottom", "A trapped wave has to bend, so it always has some energy of motion.", "little-ball"]],
          solution: ["Take an energy just below the top. Outside, E − V is tiny, so the wave dies away very slowly and is almost flat.", "So it comes in from the left with a tiny upward slope, and it has to leave on the right with a tiny downward slope.", "In between it needs only a little bend, and since E is above V inside, it does bend the right way.", "The shallower the trap, the closer to the top you have to go, but there's always an energy that fits."],
          sense: "An electron like this is held only loosely. Most of the time you'd find it far outside the trap.",
          because: "Take a wave that's one low, very wide hill. If you make it wider, its energy of motion drops as 1 over the width squared, but what it gains from the trap drops only as 1 over the width. So make it wide enough, and the gain wins.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `The trap in the lesson has levels at 0.30, 1.18 and 2.54 eV. Now ${who} puts an infinitely high, very thin wall exactly in the middle. Which of these energies are still levels for an electron on one side?`,
          right: ["Only 1.18 eV", "The wave has to be zero at a wall like that. Of the three waves, only the second one crosses the zero line exactly in the middle."],
          wrong: [["All three, because each half is still the same trap", "The wall forces the wave to be zero in the middle. The first and third waves are at their highest or lowest there, so they no longer fit.", "one-part-only"], ["None of them, because each half is only half as wide", "Each half is narrower, and most levels do move. But one of the old waves is zero in the middle anyway, so it doesn't notice the wall.", "one-part-only"]],
          solution: ["At an infinitely high wall the wave has to be zero.", "The first state never crosses the line. The third crosses it twice, once on each side of the middle. So both are far from zero in the middle itself.", "The second state crosses it once, and since the trap is the same on both sides, that has to be exactly in the middle.", "So this wave fits just as it is, and 1.18 eV is still a level."],
          sense: "If you touch a guitar string lightly in the middle, the same thing happens. Only the notes that are at rest there survive.",
          because: "One half is a narrower trap, so its lowest level must be higher than 0.30 eV. At 1.18 eV the wave has no crossing inside the half, so that's its lowest level.",
        };
      },
      (r) => {
        const [E, V1, V2] = r.pick([[2, 0, 1.5], [3, 1, 2.5], [2.5, 0.5, 2]] as const), near = round(E - V1, 2), far = round(E - V2, 2);
        return {
          question: `A box with high walls has a step in its floor, so V is ${V1} eV on the left and ${V2} eV on the right. An electron is in a high state with E = ${E} eV. What does its wave look like on the right, compared with the left?`,
          right: ["The loops are longer and higher", `On the right only ${num(far)} eV are left for the motion, instead of ${num(near)} eV. So the wave bends less, and the electron is found there more often.`],
          wrong: [["The loops are shorter, because the electron is higher up there", "A higher V leaves less energy for the motion. Less of that means less bend, and so longer loops.", "upside-down"], ["The loops are the same, because the energy is the same everywhere", "The total energy is the same. But the bend depends on E − V, and that's different.", "one-part-only"]],
          solution: [`On the left E − V = ${E} − ${V1} = ${num(near)} eV, and on the right it's ${E} − ${V2} = ${num(far)} eV.`, "How strongly the wave bends for its height goes with E − V, so on the right it bends less and the loops are longer.", "At the step the wave continues with no gap and no corner. A gentle loop that starts with the same slope climbs higher.", "So on the right the loops are longer and usually higher too."],
          sense: "A ball would be slow on the high part and spend more time there. For high states, the chances from the wave come out the same way.",
          because: `De Broglie's rule agrees. A momentum √(${num(near)} / ${num(far)}) = ${num(Math.sqrt(near / far))} times smaller means a wavelength ${num(Math.sqrt(near / far))} times longer.`,
        };
      },
      (r) => {
        const slopes = r.pick(["a neutron that gravity makes bounce on a mirror", "an electron that a steady electric field pushes against a wall"]);
        return {
          question: `Think of ${slopes}. On one side there's a hard wall. On the other side V keeps rising steadily without end. Are there steps in the energy?`,
          right: ["Yes, because the particle is shut in at every energy", "At the wall the wave is zero, and far up the slope it has to die away. So only certain energies fit, however high they are."],
          wrong: [["No, because there is only one wall", "The slope is a wall too, just a slanted one. For every energy there's a point beyond which E is below V.", "one-part-only"], ["Only at low energies. High up it's free", "It would be free if V stopped rising. Here V rises without end, so the particle is always trapped.", "levels-everywhere"]],
          solution: ["Steps come from being trapped, when the wave has to die away or be zero on both sides.", "On one side there's the hard wall, where the wave is zero.", "On the other side V keeps rising, so beyond some point E is less than V, and the wave has to die away there.", "That's true for every energy, so all the energies come in steps."],
          sense: r.chance(0.5) ? "These steps have been measured for neutrons above a mirror. In the lowest one the neutron reaches a height of about 14 millionths of a meter." : "Physicists have seen this with very slow neutrons, which can pass through a slit above a mirror only if it's at least about 14 millionths of a meter high.",
          because: "Think of a ball. Whatever its energy, it goes out, turns around and comes back. A motion that always comes back is a trapped one, and a trapped wave has levels.",
        };
      },
    ],
  }),
};

// ---------- Loops in a box ----------

const BOXES = [
  ["An electron is trapped in a tiny crystal", 0.1, 1.2], ["An electron is trapped in a thin layer between two high walls", 0.05, 0.8], ["An electron is trapped in a long molecule", 0.3, 2],
  ["A neutron is trapped in a nucleus", 1, 8], ["An electron is trapped in a short carbon tube", 0.1, 1],
] as const;
/** A lowest level that suits the story, with two digits. */
const lowest = (r: Random, low: number, high: number) => round(low + ((high - low) * r.int(0, 20)) / 20, 2);
const LOOPS = (n: number) => many(n, "loop");

const boxProblems = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2), [story, lo, hi] = r.pick(BOXES), unit = story.startsWith("A neutron") ? "MeV" : "eV", E1 = lowest(r, lo, hi);
    if (kind === 0) {
      const n = r.int(2, unit === "MeV" ? 3 : 6), E = n * n * E1;
      if (unit === "eV" && E > 20) return null;
      return {
        question: `${story}. Treat it as a box with very high walls. The lowest level is ${num(E1)} ${unit}. What is the energy of state ${n}, in ${unit}?`,
        right: { value: E, why: `The energy goes as the square of the number of loops, so it's ${n}² × ${num(E1)} = ${num(E)} ${unit}.` },
        wrong: [
          { value: n * E1, why: `You had the energy grow in step with the number of loops. It grows as the square, so ${n} loops cost ${n * n} times as much.`, mistake: "lost-square", work: [`${n} × ${num(E1)} = ${num(n * E1)}`] },
          { value: (n - 1) ** 2 * E1, why: `You counted from zero. The lowest state is state 1 with one loop, so state ${n} has ${n}.`, mistake: "lost-factor", work: [`${n - 1}² × ${num(E1)} = ${num((n - 1) ** 2 * E1)}`] },
          { value: E1 * (n * n - 1), why: "That's how far it is above the lowest level. The question asks for the energy itself.", mistake: "stopped-early", work: [`${num(E)} − ${num(E1)} = ${num(E - E1)}`] },
          { value: E1 / (n * n), why: "You divided. But more loops in the same box bend more sharply, so the energy goes up.", mistake: "upside-down", work: [`${num(E1)} / ${n * n} = ${num(E1 / (n * n))}`] },
        ],
        typed: { unit, hint: `How many loops does state ${n} have? The bend goes as the square of that.` },
        solution: [`State ${n} has ${LOOPS(n)} in the same box, so each loop is 1/${n} as long.`, `The momentum is ${n} times as large, and the energy, p²/2m, is ${n} × ${n} = ${n * n} times as large.`, `So it's ${n * n} × ${num(E1)} = ${num(E)} ${unit}.`],
        sense: "The steps get bigger as you go up, from 1 to 4 to 9 to 16 times the lowest level.",
        proof: () => E1 * drawnLevel(n, 1, 1, 300) / drawnLevel(1, 1, 1, 300),
      };
    }
    if (kind === 1) {
      const f = r.pick([2, 3, 4, 5, 10]), shrink = r.chance(0.6), E = shrink ? E1 * f * f : E1 / (f * f), size = shrink ? (f === 2 ? "half" : `1/${f} of`) : `${f} times`;
      // No box is much smaller than an atom, or for a neutron than a proton.
      if (E > (unit === "eV" ? 20 : 80)) return null;
      return {
        question: `${story}. Treat it as a box with very high walls. The lowest level is ${num(E1)} ${unit}. What would it be in a box with ${size} the length, in ${unit}?`,
        right: { value: E, why: `The length is squared and in the denominator. ${shrink ? `So the level is ${f}² = ${f * f} times as high` : `So the level is divided by ${f}² = ${f * f}`}, which makes ${num(E)} ${unit}.` },
        wrong: [
          { value: shrink ? E1 * f : E1 / f, why: "You had the energy change in step with the length, but in the formula the length is squared.", mistake: "lost-square", work: [`${num(E1)} ${shrink ? "×" : "/"} ${f} = ${num(shrink ? E1 * f : E1 / f)}`] },
          { value: shrink ? E1 / (f * f) : E1 * f * f, why: `It's the other way around. ${shrink ? "In a smaller box the wave has to turn around more sharply, and that costs more" : "In a longer box the wave can turn around more gently, and that costs less"}.`, mistake: "upside-down", work: [`${num(E1)} ${shrink ? "/" : "×"} ${f * f} = ${num(shrink ? E1 / (f * f) : E1 * f * f)}`] },
          { value: E1, why: "You left it where it was, but the length of the box decides how sharply the wave has to bend.", mistake: "one-part-only" },
        ],
        typed: { unit, hint: "In E = n² h²/(8 m L²), the length L is squared and in the denominator." },
        solution: [`One loop has to fill the box, so its wavelength is ${shrink ? `1/${f} as long` : `${f} times as long`}.`, `The momentum is ${shrink ? `${f} times as large` : `1/${f} as large`}. The energy goes as its square, so that's a factor of ${f * f}.`, `The new level is ${num(E1)} ${shrink ? "×" : "/"} ${f * f} = ${num(E)} ${unit}.`],
        sense: shrink ? "Small boxes have high levels. That's why atoms have energies in eV, while nuclei, ten thousand times smaller, have MeV." : "The longer the box, the lower its levels and the closer together. In a box big enough to see, nobody would notice the steps.",
        proof: () => E1 * drawnLevel(1, shrink ? 1 / f : f, 1, 300) / drawnLevel(1, 1, 1, 300),
      };
    }
    const n = r.int(2, 6), L = r.pick([0.6, 1.2, 1.8, 2.4, 3, 3.6, 6]), first = L / n;
    return {
      question: `An electron is in state ${n} of a box ${L} nm long with very high walls. How far from the left wall is the first place inside the box where the electron is never found, in nm?`,
      right: { value: first, why: `State ${n} has ${LOOPS(n)} of the same length, ${L} / ${n} = ${num(first)} nm. The wave is zero where the first one ends.` },
      wrong: [
        { value: first / 2, why: "That's the top of the first loop, where the electron is found most often.", mistake: "lost-factor", work: [`${L} / ${2 * n} = ${num(first / 2)}`] },
        { value: L / (n - 1), why: `You divided by the number of crossings, but there are ${LOOPS(n)} between the walls.`, mistake: "lost-factor", work: [`${L} / ${n - 1} = ${num(L / (n - 1))}`] },
        { value: 2 * first, why: "That's a whole wavelength, or two loops. The wave is already zero after half of that.", mistake: "lost-factor", work: [`2 × ${L} / ${n} = ${num(2 * first)}`] },
      ],
      typed: { unit: "nm", hint: `Draw ${LOOPS(n)} between the walls. Where does the wave cross the line for the first time?` },
      solution: [`State ${n} has ${LOOPS(n)}, all of the same length.`, `So one loop is ${L} / ${n} = ${num(first)} nm long, and at its end the wave crosses the zero line.`, "Where ψ is zero, |ψ|² is zero, and the electron is never found."],
      sense: `The electron is still found on both sides of that place. It doesn't have to pass through it the way a ball would.`,
      proof: () => { const E = drawnLevel(n, L, 1, 400), b = L / 4000; let before = 0, now = b, i = 1; for (; i < 4000; i++) { const after = 2 * now - before - b * b * E * now; if (after <= 0) break; before = now; now = after; } return i * b; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const n = r.int(1, 4), L = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.5, 3, 4]), E = (n * n * BOX) / L ** 2;
      if (E > 25) return null;
      return {
        question: `In a 1 nm box with very high walls, the lowest level of an electron is ${BOX} eV. What is ${n === 1 ? "the lowest level" : `level ${n}`} in a box of ${L} nm, in eV?`,
        right: { value: E, why: `The energy goes as n² and as 1/L², so it's ${n === 1 ? "" : `${n * n} × `}${BOX} / ${num(L * L)} = ${num(E)} eV.` },
        wrong: [
          { value: (n * n * BOX) / L, why: "The length has to be squared too.", mistake: "lost-square", work: [`${n === 1 ? "" : `${n * n} × `}${BOX} / ${L} = ${num((n * n * BOX) / L)}`] },
          { value: n * n * BOX * L * L, why: L < 1 ? "You multiplied by the square of the length, but a smaller box has higher levels." : "You multiplied by the square of the length, but a larger box has lower levels.", mistake: "upside-down", work: [`${n === 1 ? "" : `${n * n} × `}${BOX} × ${num(L * L)} = ${num(n * n * BOX * L * L)}`] },
          ...(n > 1 ? [{ value: (n * BOX) / L ** 2, why: "The number of loops has to be squared too.", mistake: "lost-square", work: [`${n} × ${BOX} / ${num(L * L)} = ${num((n * BOX) / L ** 2)}`] }, { value: BOX / L ** 2, why: `That's the lowest level in this box. The question asks for level ${n}.`, mistake: "stopped-early", work: [`${BOX} / ${num(L * L)} = ${num(BOX / L ** 2)}`] }] : []),
        ],
        typed: { unit: "eV", hint: "There are two factors, one for the length of the box and one for the number of loops. Both are squared." },
        solution: [`In E = n² h²/(8 m L²) the length is squared and in the denominator. Divide by ${L}² = ${num(L * L)}, and ${BOX} / ${num(L * L)} = ${num(BOX / L ** 2)} eV is the lowest level there.`, n === 1 ? `The lowest level has one loop, so n² is 1 and changes nothing.` : `Level ${n} has ${LOOPS(n)}, and that makes it ${n}² = ${n * n} times as high.`, `So the energy is ${num(E)} eV.`],
        sense: L < 0.6 ? "Atoms are about this size, and their energies are in this range too." : "Visible light has 1.7 to 3.1 eV, so a box of about a nanometer is the right size for making colors.",
        proof: () => drawnLevel(n, L, K, 400),
      };
    }
    if (kind === 1) {
      const [story, lo, hi] = r.pick(BOXES), unit = story.startsWith("A neutron") ? "MeV" : "eV", E1 = lowest(r, lo, hi), a = r.int(1, unit === "MeV" ? 2 : 4), c = a + (unit === "MeV" ? 1 : r.pick([1, 1, 3])), gap = (c * c - a * a) * E1;
      // In a box that is the same on both sides, a single photon is given off only between an even and an odd state.
      if (unit === "eV" && gap > 15) return null;
      return {
        question: `${story}. Treat it as a box with very high walls and the lowest level at ${num(E1)} ${unit}. The particle drops from state ${c} to state ${a} and gives off a photon. What is the energy of the photon, in ${unit}?`,
        right: { value: gap, why: `The photon carries off the difference between the two levels, (${c}² − ${a}²) × ${num(E1)} = ${c * c - a * a} × ${num(E1)} = ${num(gap)} ${unit}.` },
        wrong: [
          { value: (c - a) ** 2 * E1, why: "You took the difference first and then squared it. Each level has its own square, and you need the difference between those.", mistake: "lost-square", work: [`(${c} − ${a})² × ${num(E1)} = ${num((c - a) ** 2 * E1)}`] },
          { value: (c - a) * E1, why: "You treated the steps as equally big. In a box they get bigger as you go up.", mistake: "lost-square", work: [`(${c} − ${a}) × ${num(E1)} = ${num((c - a) * E1)}`] },
          { value: c * c * E1, why: "That's all the energy it had in the upper state. It keeps the energy of the lower state.", mistake: "one-part-only", work: [`${c}² × ${num(E1)} = ${num(c * c * E1)}`] },
          { value: (c * c + a * a) * E1, why: "You added the two levels, but the photon carries off the difference.", mistake: "upside-down", work: [`(${c * c} + ${a * a}) × ${num(E1)} = ${num((c * c + a * a) * E1)}`] },
        ],
        typed: { unit, hint: "Work out both levels. How much is left over when the particle drops from one to the other?" },
        solution: [`State ${c} has ${c}² × ${num(E1)} = ${num(c * c * E1)} ${unit}.`, `State ${a} has ${a}² × ${num(E1)} = ${num(a * a * E1)} ${unit}.`, `Energy is conserved, so the photon carries off the difference, ${num(c * c * E1)} − ${num(a * a * E1)} = ${num(gap)} ${unit}.`],
        sense: `The step from ${a} to ${a + 1} is ${2 * a + 1} times the lowest level, and each step after that is 2 more.`,
        proof: () => { let sum = 0; for (let n = a; n < c; n++) sum += (2 * n + 1) * E1; return sum; },
      };
    }
    const n = r.int(1, 4), L = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5]), E = (n * n * 4 * BOX) / L ** 2;
    return {
      question: `An electron runs around a ring ${L} nm in circumference, and after one trip around, its wave must join up with itself. In a 1 nm box with hard walls the lowest level is ${BOX} eV. What is the energy of the state on the ring with ${n === 1 ? "one whole wave" : `${n} whole waves`} around, in eV?`,
      right: { value: E, why: `Only whole waves fit around the ring, and each one is two loops, so there are ${2 * n} loops on ${L} nm. So the energy is ${4 * n * n} × ${BOX} / ${num(L * L)} = ${num(E)} eV.` },
      wrong: [
        { value: (n * n * BOX) / L ** 2, why: "You counted half waves, as in a box with walls. On a ring, a half wave would come back to its start upside down.", mistake: "lost-factor", work: [`${n * n} × ${BOX} / ${num(L * L)} = ${num((n * n * BOX) / L ** 2)}`] },
        { value: (2 * n * n * BOX) / L ** 2, why: "Twice as many loops cost four times as much, not twice as much.", mistake: "lost-square", work: [`2 × ${n * n} × ${BOX} / ${num(L * L)} = ${num((2 * n * n * BOX) / L ** 2)}`] },
        { value: (4 * n * n * BOX) / L, why: "The length has to be squared.", mistake: "lost-square", work: [`${4 * n * n} × ${BOX} / ${L} = ${num((4 * n * n * BOX) / L)}`] },
      ],
      typed: { unit: "eV", hint: "In a box, half waves fit. Which waves fit on a ring, and how many loops is that?" },
      solution: ["On the ring the wave has to come back to the same height with the same slope, so only a whole number of whole waves fits.", `${n === 1 ? "One whole wave is" : `${n} whole waves are`} ${2 * n} loops on a length of ${L} nm.`, `The energy goes as the square of the number of loops and as 1 over the square of the length, so it's ${2 * n}² × ${BOX} / ${L}² = ${4 * n * n} × ${BOX} / ${num(L * L)} = ${num(E)} eV.`],
      sense: "Unlike a box, a ring also has a state with zero energy, a wave that's the same height all the way around. There are no walls to force it down.",
      // Another way: from the momentum. The wavelength is the length divided by the number of waves, and the energy follows from the bend of such a wave.
      proof: () => { const wave = L / n, f = (x: number) => Math.cos((2 * Math.PI * x) / wave); return onTheRow(f(-wave / 500), 1, f(wave / 500), wave / 500, K); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const N = r.pick([4, 6, 8, 10, 12]), L = round(0.14 * N + r.pick([0, 0.07, 0.14, 0.21, 0.28]), 3), top = N / 2, full = top === 2 ? "levels 1 and 2" : `levels 1 to ${top}`, gap = ((2 * top + 1) * BOX) / L ** 2, wave = 1240 / gap;
    if (wave < 200 || wave > 1000) return null;
    return {
      question: `In a long molecule ${N} electrons can move along a chain ${L} nm long. Treat it as a box with very high walls, with room for two electrons in each level. (In a 1 nm box the lowest level is ${BOX} eV.) What is the longest wavelength of light it can absorb, in nm? (Wavelength in nm = 1,240 / energy in eV.)`,
      right: { value: wave, why: `${capital(full)} are full. The smallest jump is from ${top} to ${top + 1}, which takes (${(top + 1) ** 2} − ${top * top}) × ${BOX} / ${num(L * L)} = ${num(gap, 4)} eV, and 1,240 / ${num(gap, 4)} = ${num(wave)} nm.` },
      wrong: [
        { value: 1240 / ((3 * BOX) / L ** 2), why: "You had an electron jump from level 1 to level 2. But level 2 is full, and so is every level up to the last pair.", mistake: "one-part-only", work: [`3 × ${BOX} / ${num(L * L)} = ${num((3 * BOX) / L ** 2, 4)} eV`, `1,240 / ${num((3 * BOX) / L ** 2, 4)} = ${num(1240 / ((3 * BOX) / L ** 2))}`] },
        { value: 1240 / (((2 * N + 1) * BOX) / L ** 2), why: `You put one electron in each level. Two fit, so only ${top} levels are filled.`, mistake: "lost-factor", work: [`(${(N + 1) ** 2} − ${N * N}) × ${BOX} / ${num(L * L)} = ${num(((2 * N + 1) * BOX) / L ** 2)} eV`] },
        { value: 1240 / (((top + 1) ** 2 * BOX) / L ** 2), why: `That's the whole energy of level ${top + 1}. The electron already had the energy of level ${top}, so the light only has to supply the difference.`, mistake: "one-part-only", work: [`${(top + 1) ** 2} × ${BOX} / ${num(L * L)} = ${num(((top + 1) ** 2 * BOX) / L ** 2)} eV`] },
        { value: gap, why: "That's the energy of the jump in eV. The question asks for the wavelength.", mistake: "stopped-early", work: [`${2 * top + 1} × ${BOX} / ${num(L * L)} = ${num(gap, 4)}`] },
      ],
      typed: { unit: "nm", hint: "Fill the levels from the bottom, two electrons in each. What's the smallest jump that's still possible? The longest wavelength goes with the smallest energy." },
      solution: [`With two of the ${N} electrons in each level, ${full} are full, and level ${top + 1} is the first empty one.`, `The smallest jump goes from ${top} to ${top + 1}. The squares n² differ by ${(top + 1) ** 2} − ${top * top} = ${2 * top + 1}.`, `The lowest level here is ${BOX} / ${L}² = ${num(BOX / L ** 2, 4)} eV, so the jump takes ${2 * top + 1} × ${num(BOX / L ** 2, 4)} = ${num(gap, 4)} eV.`, `So the wavelength is 1,240 / ${num(gap, 4)} = ${num(wave)} nm.`],
      sense: wave < 400 ? "That's ultraviolet, so the molecule looks colorless. Longer chains absorb visible light, like the ones in carrots and tomatoes." : wave < 700 ? "That's visible light, so the substance has a color. Many dyes are molecules like this." : "That's infrared. The longer the chain, the longer the waves it absorbs.",
      proof: () => 1240 / (drawnLevel(top + 1, L, K, 400) - drawnLevel(top, L, K, 400)),
    };
  }
  if (kind === 1) {
    const [who, k, unit, len, sizes] = r.pick([["A proton in a nucleus", 20.7, "MeV", "fm", [4, 5, 6, 8, 10, 12]], ["An electron in a thin layer of gallium arsenide", 0.57, "eV", "nm", [4, 5, 6, 8, 10, 12, 15]], ["An electron in a tiny crystal of indium antimonide", 2.72, "eV", "nm", [8, 10, 12, 15, 20]], ["A helium atom in a narrow pore", 0.00522, "meV", "nm", [0.1, 0.15, 0.2, 0.25]]] as const), L = r.pick(sizes as readonly number[]), n = r.int(1, 3), q = (n * Math.PI) / L, E = k * q * q;
    // No crystal holds an electron in a layer with more than about an electron volt.
    if (unit === "eV" && E > 1.5) return null;
    return {
      question: `${who} is trapped along a length of ${L} ${len}, as in a box with high walls. Its ħ²/2m is ${k} ${unit} ${len}². What is its energy in ${n === 1 ? "the lowest state" : `state ${n}`}, in ${unit}?`,
      right: { value: E, why: `${n === 1 ? "One loop is" : `${n} loops are`} ${n === 1 ? "π" : `${n}π`} radians on ${L} ${len}, so k = ${num(q, 4)} radians per ${len}. Then E = ${k} × ${num(q, 4)}² = ${num(E)} ${unit}.` },
      wrong: [
        { value: 4 * E, why: "You gave each loop a whole turn, 2π. A loop is only half a wave, so it's half a turn, π.", mistake: "lost-factor", work: [`k = ${2 * n}π / ${L} = ${num(2 * q, 4)}`, `${k} × ${num(2 * q, 4)}² = ${num(4 * E)}`] },
        { value: k * q, why: "The wave number has to be squared.", mistake: "lost-square", work: [`${k} × ${num(q, 4)} = ${num(k * q)}`] },
        { value: (k * n * n) / L ** 2, why: `The π got lost. ${n} divided by ${L} counts loops per ${len}, but k counts radians.`, mistake: "lost-factor", work: [`${k} × (${n} / ${L})² = ${num((k * n * n) / L ** 2)}`] },
        { value: q, why: "That's the wave number, the radians per unit of length. There's one step left.", mistake: "stopped-early", work: [`${n === 1 ? "" : `${n} × `}3.14 / ${L} = ${num(q, 4)}`] },
      ],
      typed: { unit, hint: "One loop is half a turn, π. How many radians is that per unit of length? The energy is ħ²/2m times the square of that." },
      solution: [`${n === 1 ? "One loop fills" : `${n} loops fill`} the ${L} ${len}, and one loop is half a turn, π = 3.14 radians.`, `So the wave number is k = ${n === 1 ? "" : `${n} × `}3.14 / ${L} = ${num(q, 4)} per ${len}.`, "Inside the box V is zero, so all the energy is energy of motion, (ħ²/2m) k².", `E = ${k} × ${num(q * q, 4)} = ${num(E)} ${unit}.`],
      sense: unit === "MeV" ? "Energies in nuclei really are in this range, about a million times those in atoms." : unit === "meV" ? "At room temperature the energy of the jiggling is about 25 meV, which blurs steps of this size, so you'd need the cold to see them." : "In this crystal the electron acts as if it had very little mass, so even wide layers have steps you can measure. Many lasers are built on this.",
      proof: () => drawnLevel(n, L, k, 400),
    };
  }
  const a = r.int(1, 3), c = a + r.pick([1, 3]), wave = r.pick([400, 450, 500, 550, 600, 650, 800, 1000, 1200, 1500]), gap = 1240 / wave, L = Math.sqrt(((c * c - a * a) * BOX) / gap);
  return {
    question: `An electron in a box with very high walls drops from state ${c} to state ${a} and gives off light of ${num(wave)} nm. How long is the box, in nm? (In a 1 nm box the lowest level is ${BOX} eV. Energy in eV = 1,240 / wavelength in nm.)`,
    right: { value: L, why: `The photon has 1,240 / ${num(wave)} = ${num(gap, 4)} eV. In a 1 nm box the jump would be ${c * c - a * a} × ${BOX} = ${num((c * c - a * a) * BOX)} eV. So L² = ${num((c * c - a * a) * BOX)} / ${num(gap, 4)} = ${num(L * L, 4)}, and L = ${num(L)} nm.` },
    wrong: [
      { value: L * L, why: "That's the square of the length. You still have to take the square root.", mistake: "stopped-early", work: [`${num((c * c - a * a) * BOX)} / ${num(gap, 4)} = ${num(L * L, 4)}`] },
      { value: Math.sqrt((c * c * BOX) / gap), why: `You used the whole energy of state ${c}. The photon only carries off the difference between it and state ${a}.`, mistake: "one-part-only", work: [`√(${c * c} × ${BOX} / ${num(gap, 4)}) = ${num(Math.sqrt((c * c * BOX) / gap))}`] },
      { value: Math.sqrt(((c - a) ** 2 * BOX) / gap), why: "You took the difference between the two numbers and then squared it. Square each one first, and then take the difference.", mistake: "lost-square", work: [`(${c} − ${a})² = ${(c - a) ** 2}`, `√(${(c - a) ** 2} × ${BOX} / ${num(gap, 4)}) = ${num(Math.sqrt(((c - a) ** 2 * BOX) / gap))}`] },
      { value: 1 / L, why: "The fraction is upside down. It would mean that a wider box gives off light with more energy.", mistake: "upside-down", work: [`√(${num(gap, 4)} / ${num((c * c - a * a) * BOX)}) = ${num(1 / L)}`] },
    ],
    typed: { unit: "nm", hint: "Start with the energy of the photon. How big would this jump be in a 1 nm box, and what does the length do to it?" },
    solution: [`The photon carries 1,240 / ${num(wave)} = ${num(gap, 4)} eV.`, `In a 1 nm box the jump from ${c} to ${a} is (${c * c} − ${a * a}) × ${BOX} = ${num((c * c - a * a) * BOX)} eV.`, `In a box of L nm, it's that divided by L². So L² = ${num((c * c - a * a) * BOX)} / ${num(gap, 4)} = ${num(L * L, 4)}.`, `The square root gives L = ${num(L)} nm.`],
    sense: `Carbon atoms in a chain are about 0.14 nm apart, so this box is a chain of about ${Math.round(L / 0.14) + 1} atoms. There really are molecules like that.`,
    proof: () => solve((x) => drawnLevel(c, x, K, 200) - drawnLevel(a, x, K, 200) - gap, L / 3, L * 3),
  };
};

const boxLevels: Idea = {
  id: "box-levels", name: "Loops in a box",
  spot: "A particle is between hard walls, and you're asked for its levels, the light it gives off, the length of its box, or the places where it's never found.",
  teach: [
    "Two children swing a jump rope. With one arch it swings slowly, and if they swing it faster it snaps into two arches, then three. You never see two and a half, because both ends are held. In a box the wave is zero at both walls, so there too you only get whole numbers of loops.",
    "What does a second loop cost? The box is as long as before, so each loop has only half the length. The same height over half the distance means four times the bend, and so four times the energy. Three loops cost nine times as much, and ten loops a hundred times.",
    "A smaller box costs more for the same reason. Half the length means loops half as long, and that takes four times the energy. For an electron in 1 nm the lowest level is 0.376 eV. In 0.5 nm it's 1.5 eV, and in 0.1 nm it's 37.6 eV.",
    "Those two squares are all you need for the box, n² in the numerator and L² in the denominator. When the particle drops to a lower level, the light carries off the difference between the two energies.",
  ],
  see: {
    demo: { plot: "well" },
    guess: "In state 1 the electron is most likely to be in the middle. Is that still true in states 2, 3 and 4? Guess for each one, and then look at the chance in the middle of the box.",
    saw: "In states 1 and 3 there's a top in the middle, and in states 2 and 4 it's zero there. An odd number of loops puts one in the middle, and an even number puts a crossing there. Look at the energies too. They're 1, 4, 9 and 16 times the lowest.",
  },
  plan: [
    "Count the loops. State n has n of them, and each one is half a wave.",
    "Take a level you know and scale it, multiplying by n² and dividing by the square of the length.",
    "For light, take the difference between two levels, each with its own square.",
    "If there are several electrons, fill the levels from the bottom, two in each.",
    "Check that a smaller box and more loops both give you more energy.",
  ],
  say: {
    ask: "Tiny crystals of the same material glow blue when they're very small and red when they're a bit bigger. Why?",
    points: ["The electron is trapped in the crystal as in a box", "In a smaller box the wave must bend more sharply", "So the levels are farther apart", "Bigger steps give light with more energy, which is bluer"],
    model: "The electron in the crystal is trapped, like a wave in a box. In a very small crystal its loops are short, so they bend sharply, and the levels are far apart. When it drops from one level to a lower one, the light gets a lot of energy, and that's blue. In a bigger crystal the steps are smaller, so the light is red. (The material itself sets part of the energy, and the squeezing adds the rest.)",
  },
  step: "The levels of a box",
  before: { lesson: "modes", what: "whole numbers of half waves on a string that's held at both ends" },
  make: boxProblems,
};

// ---------- A guess that nature confirmed ----------

const oneLaw: Idea = {
  id: "one-law", name: "A guess that nature confirmed", concept: true,
  spot: "The question is where Schrödinger's equation comes from, why we trust it, what its parts mean, or where it stops working.",
  teach: [
    "You find an old lock with no key, and you can't work out the key from other keys. So you look at the lock, file a key that seems right, and try it. If it opens this lock and then a hundred others by the same maker, you trust it. That's how the basic laws of physics are found.",
    "What did Schrödinger have to look at? He had de Broglie's rule that a momentum p goes with a wave number p/ħ, and he had the energy of motion, p²/2m. A wave whose bend gives k² and whose turning gives the energy has to follow an equation like his. We got there another way, from an electron that hops along a row of atoms. Neither way is a proof, because empty space isn't a crystal.",
    "Then he tried it on hydrogen, and out came the energies people already knew: 13.6 eV, a quarter of that, a ninth of that. Since then it has opened one lock after another, in chemistry, in metals and in lasers.",
    "Every key has locks it doesn't fit. This one was filed for slow particles, with p²/2m. It knows nothing about spin or magnetic fields unless you add them, and it can't create or absorb a photon. Knowing where a law stops is part of knowing the law.",
  ],
  see: {
    demo: { plot: "finegrid" },
    guess: "Leave the distance between neighbors at 0.75. A small k means a long wave and a large k a short one. Where will an electron on the row behave as it does in empty space, on the left, on the right, or nowhere? Guess, and then compare the two curves.",
    saw: "On the left they're almost on top of each other. At k = 1 a wave is 6.3 long, more than eight steps along the row, and the row gives 0.95 instead of 1. At k = 4 a wave is only about two steps long, and the row gives 7.1 instead of 16. So for long waves the equation holds, atoms or not, and for short waves you see where it stops.",
  },
  plan: [
    "Is the question about where the law comes from? It was a guess, guided by older hints and confirmed by experiment.",
    "Is it about what a term means? The bend is energy of motion, V ψ is potential energy, and iħ dψ/dt is the turning.",
    "Is it about where the law holds? Ask if the particle is slow, if the number of particles stays the same, and if spin matters.",
    "In a crystal, ask if the wave is long compared with the distance between atoms. If so, the same law holds with a different mass.",
  ],
  say: {
    ask: "If nobody ever proved Schrödinger's equation, why do we believe it?",
    points: ["Basic laws can't be derived from older ones", "It was a guess with good reasons behind it", "Its predictions have been measured again and again", "We trust it where it has been tested, and we know where it fails"],
    model: "Nobody can prove a basic law, because there's nothing deeper to derive it from. What you can do is work out what it predicts and measure that. It gave the levels of hydrogen, then those of molecules, then how metals conduct and how lasers work, and it kept agreeing with the measurements. We also know where it goes wrong, for example close to the speed of light.",
  },
  step: "How it was found",
  before: { lesson: "crystal-electrons", what: "the law for an electron on a row of atoms, and what an effective mass is" },
  make: fromCases({
    1: [
      (r) => {
        const [found, what] = r.pick([["the energies of the hydrogen atom", "Those were known to many digits from the colors of its light."], ["how strongly two hydrogen atoms hold together", "Chemists had already measured that."], ["how often an electron gets through a thin barrier", "Every tunneling microscope measures that."]] as const);
        return {
          question: `You can use Schrödinger's equation to work out ${found}, and the result agrees with what people measure. What does that do for the equation?`,
          right: ["It gives us a reason to trust it, and more so with every test it passes", `${what} A law that was guessed has to earn our trust this way.`],
          wrong: [["It proves the equation, and now it holds everywhere", "One test supports it in one place. Near the speed of light it still fails.", "finished-law"], ["Nothing, since the equation was derived from Newton's laws anyway", "It wasn't. Newton's laws can't give these numbers at all.", "finished-law"]],
          solution: ["The equation was a guess, so it has to be tested.", `This is one such test. You work out ${found} and compare the result with measurements.`, "They agree, so the guess is more trustworthy, both for this and for similar things.", "That doesn't make it a theorem. Another test could still show where it stops working."],
          sense: "It's like a map. After it has gotten you home many times you trust it, but one corner of it could still be wrong.",
          because: "One number that didn't fit would be enough to show that something is missing. A thousand that do fit can't rule that out.",
        };
      },
      (r) => {
        const fine = r.shuffle(["an electron in a hydrogen molecule", "an electron in a tiny crystal", "a slow neutron passing through two slits", "a cold atom in a trap made of light"]).slice(0, 2);
        const [bad, reason, why] = r.pick([
          ["an electron at 99 percent of the speed of light", "The equation takes the energy of motion to be p²/2m, and that's wrong for a particle this fast.", "At that speed the true energy of motion is about twelve times as large as ½ m v²."],
          ["an atom that gives off a photon that wasn't there before", "The equation always keeps the same number of particles, so it has no way to create one.", "A wave function for one electron stays a wave function for one electron, however long you wait."],
          ["two gamma photons that turn into an electron and a positron", "Particles are created and destroyed here, and the equation always keeps the same number.", "Besides, photons move at the speed of light, and the equation was made for slow particles with a mass."],
        ] as const);
        return {
          question: "For which of these is Schrödinger's equation, as you learned it, not good enough?",
          right: [capital(bad), reason],
          wrong: [[capital(fine[0]), "This is slow, and the number of particles stays the same. That's exactly what the equation is for.", "finished-law"], [capital(fine[1]), "The equation works very well here. It's slow, and nothing is created or destroyed.", "finished-law"]],
          solution: ["Ask two questions. Is it slow compared with light, and does the number of particles stay the same?", `For ${fine[0]} and for ${fine[1]}, the answer to both is yes.`, `For ${bad}, at least one answer is no. ${reason}`],
          sense: "Knowing where a law stops is as useful as knowing the law.",
          because: why,
        };
      },
      (r) => {
        const [term, right, w1, w2] = r.pick([
          ["−(ħ²/2m) ∂²ψ/∂x²", "The energy of motion, read off the bend of the wave", "The potential energy at each place", "How fast the arrow turns in time"],
          ["V(x) ψ", "The potential energy at each place", "The energy of motion, read off the bend of the wave", "How fast the arrow turns in time"],
          ["iħ ∂ψ/∂t", "How fast the arrow turns in time, which is the total energy", "The energy of motion, read off the bend of the wave", "The potential energy at each place"],
        ] as const);
        return {
          question: `Schrödinger's equation is iħ ∂ψ/∂t = −(ħ²/2m) ∂²ψ/∂x² + V(x) ψ. What does the term ${term} stand for?`,
          right: [right, term.startsWith("i") ? "For a state of definite energy it's just E ψ, and it equals the sum of the two terms on the right." : term.startsWith("V") ? "V is the potential energy the particle has at x, and it multiplies the arrow there." : "A wave that bends strongly for its height has a short wavelength, and so a large momentum."],
          wrong: [[w1, term.startsWith("V") ? "For that you need the curvature, and V(x) ψ contains only the height itself." : term.startsWith("i") ? "The energy of motion is the first term on the right. This one is alone on the left and stands for all of the energy." : "That's the other term on the right. This one contains the curvature.", "lost-factor"], [w2, term.startsWith("i") ? "The potential energy is the last term on the right." : "That's the left side, the one with ∂t in it. This term has no time in it.", "lost-factor"]],
          solution: ["Look at what each term does to ψ.", "∂/∂t asks how the arrow changes with time. For a definite energy, it turns at a rate set by E.", "∂²/∂x² asks how the wave bends along the line. That gives the energy of motion.", "V(x) ψ is just the arrow times a number that belongs to that place. That's the potential energy."],
          sense: "In words, it says that total energy is energy of motion plus potential energy, which you've known for a long time.",
          because: "Test it with an even wave where V is zero. Then the turning in time and the bend have to give the same number, ħ²k²/2m, which is p²/2m.",
        };
      },
      (r) => {
        const k = r.pick([2, 3, 4, 5, 10]), who = r.pick(PEOPLE);
        return {
          question: `${who} pushes the atoms of a row together until they're 1/${k} as far apart. The electron should still move as before, so long waves must keep the same energy. What has to happen to the strength A of the hops?`,
          right: [`It has to become ${k * k} times as large`, `The bracket, neighbors minus twice the middle, shrinks to 1/${k * k} for the same wave, and A × bracket has to stay the same.`],
          wrong: [[`It has to become ${k} times as large`, "The hops are shorter by that factor. But the bracket shrinks as the square of the distance, so the factor counts twice.", "lost-square"], ["It has to stay the same, since it's the same electron", "Then the electron would hop just as often but less far, and it would hardly get anywhere.", "one-part-only"], [`It has to shrink to 1/${k * k} of what it was`, "Then the change would shrink twice, once because of the bracket and once because of A.", "upside-down"]],
          solution: ["An amplitude changes by −A × (left + right − 2 × middle).", `For the same smooth wave the bracket is b² × curvature. If b shrinks to 1/${k}, the bracket shrinks to 1/${k * k}.`, `For the same change, A has to be ${k * k} times as large.`, "So A b² keeps its value, and that value is what we call ħ²/2m."],
          sense: `In the lesson, half the distance needed four times the strength. This is the same rule with a factor of ${k}.`,
          because: "The energy of a long wave on the row is A (k b)². It depends only on A b², so the energy stays the same if that product does.",
        };
      },
    ],
    2: [
      (r) => {
        const [crystal, b, m] = r.pick([["silicon", 0.5, "about a quarter"], ["gallium arsenide", 0.6, "about a fifteenth"], ["indium antimonide", 0.6, "about a seventieth"]] as const), wave = r.pick([20, 30, 50]);
        return {
          question: `In ${crystal}, similar atoms are about ${b} nm apart. An electron moves through the crystal with a wavelength of ${wave} nm. What does Schrödinger's equation say about it?`,
          right: ["The same as for an electron in empty space, only with a different mass", `A wave this long hardly changes over ${b} nm, so it doesn't notice the single atoms. Their whole effect goes into the number m*.`],
          wrong: [["Nothing, because a crystal isn't empty space", "You looked at the atoms but not at the length of the wave. A wave this long doesn't notice them, and for it the law keeps its form.", "one-part-only"], ["The same as in empty space, with the same mass, because it's the same electron", `Hopping isn't the same as flying freely. Here the electron moves as if it had ${m} of its mass.`, "one-part-only"]],
          solution: [`Compare the wavelength with the distance between atoms. ${wave} / ${b} is ${num(wave / b)}, so one wave covers a lot of atoms.`, "The amplitude changes very little from atom to atom, so the bracket is practically b² × curvature.", "Then the law for the row has the same form as in empty space.", "Only A b² has a different value there. We write it as ħ²/(2m*), and m* is the effective mass."],
          sense: "That's how engineers design transistors and tiny lasers. They treat the crystal as empty space and give the electron a smaller mass.",
          because: `The energy curve of the row is 2A (1 − cos kb). For k b = 2π × ${b} / ${wave} = ${num((2 * Math.PI * b) / wave)} it's practically a parabola, as for a free particle.`,
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `${who} says, "We found the equation by pushing the atoms of a crystal together. So it's been proved for empty space." What's wrong with that?`,
          right: ["Empty space isn't a crystal, and we chose A b² to make it fit", "We chose it so that the right mass came out. That's a way to make a good guess, but only experiments can decide whether it's right."],
          wrong: [["Nothing, it's a complete proof", "A proof would have to start from something we know about empty space. We started from hopping between atoms, and empty space doesn't have any.", "finished-law"], ["The equation should have been derived from Newton's laws first", "That's impossible. Newton's laws follow from it for large things, not the other way around.", "finished-law"]],
          solution: ["Look at the steps. We started with an electron that hops from atom to atom.", "Then we pushed the atoms together in our minds and made the hops stronger, by just enough to keep A b² the same.", "We set that number equal to ħ²/2m, because then the energy came out as p²/2m.", "So we put in what we wanted to get out. That's honest guessing, but it isn't a proof."],
          sense: "Schrödinger got there a different way, which was also a guess. Both ways lead to the same equation, and that's encouraging.",
          because: "Suppose nature had a different law for electrons in empty space, with a fourth derivative in it as well. Our route through the crystal wouldn't have warned us.",
        };
      },
      (r) => {
        const thing = r.pick(["a marble in a bowl", "a planet orbiting the Sun", "a thrown ball"]);
        return {
          question: `What does Schrödinger's equation have to do with Newton's laws, say for ${thing}?`,
          right: ["For large things its answers turn into those of Newton's laws", "For something that heavy, the lump of waves stays tiny, and its middle moves the way Newton's laws say."],
          wrong: [["It was derived from Newton's laws", "Then it couldn't tell us anything new. Sharp energy levels, for example, aren't in Newton's laws.", "finished-law"], ["It has proved them wrong, so you can't use them for things like this anymore", "For large things they're as good as ever. The new law gives the same answers there, and if it didn't, it would be the one that's wrong.", "finished-law"]],
          solution: ["A new law must also explain why the old one worked so well.", `For ${thing} the mass is enormous, so the waves are far too short for us to notice.`, "The lump of waves hardly spreads, and its middle moves the way the force tells it to.", "So for large things, Newton's laws come out of the equation."],
          sense: "It's like the shape of the Earth. In your backyard you can treat the ground as flat, even though the Earth is round.",
          because: "People had measured large things for centuries. If the equation had gotten them wrong, it would have been thrown out in 1926.",
        };
      },
    ],
    3: [
      (r) => {
        const [what, off, how] = r.pick([["the energies of the hydrogen atom", "about 1 part in 100,000", "The electron of hydrogen moves at 1/137 of the speed of light, and a quarter of the square of that is 1.3 parts in 100,000"], ["the energies of the innermost electrons of gold", "about a tenth", "Those of gold move at 0.58 of the speed of light, and a quarter of the square of that is 8 percent"], ["the energies of the innermost electrons of lead", "about a tenth", "Those of lead move at 0.6 of the speed of light, and a quarter of the square of that is 9 percent"]] as const);
        return {
          question: `Very careful measurements of ${what} differ from Schrödinger's equation by ${off}. What does that tell you?`,
          right: ["The equation leaves something out here, such as fast motion and spin", "It was made with p²/2m and without spin. Dirac's equation has both relativity and spin in it, and it fits much better."],
          wrong: [["The equation has been proved wrong, so nobody can use it anymore", "It's still an excellent law for slow electrons. We've just learned where it stops.", "finished-law"], ["The measurements must be wrong, because the equation has been proved", "It was never proved. When a law disagrees with good measurements, it's the law that has to give way.", "finished-law"]],
          solution: ["A small difference that shows up every time isn't a mistake. It's a hint.", "So ask what the equation left out. It uses p²/2m, which ignores relativity, and it ignores the electron's spin.", "Both matter more when electrons are fast, and near a heavy nucleus they're very fast.", "Dirac's equation includes them, and it explains most of the difference."],
          sense: "In hydrogen the electron moves at less than a hundredth of the speed of light, and the difference is tiny. In gold or lead the innermost ones move at more than half of it.",
          because: `The effect of relativity goes as the square of the speed, as a fraction of the speed of light. ${how}. That's about the size of the difference people found, so it's no accident.`,
        };
      },
      (r) => {
        const [term, name] = r.pick([["a sum over all places y of H(x, y) ψ(y) Δy", "far hops"], ["an extra term with the fourth derivative of ψ", "a fourth derivative"]] as const);
        return {
          question: `Somebody proposes a different law, in which the change of the arrow at x also has ${term}. How would you find out whether nature works that way?`,
          right: ["Work out what it changes, say in the levels of hydrogen, and measure", "It would still be quantum mechanics. Only experiments can tell us which of the possible laws is the real one."],
          wrong: [["Check whether it follows from Schrödinger's equation", "It doesn't have to. That equation was a guess too, so it can't be the judge.", "finished-law"], ["You don't need to, since quantum mechanics allows only the second derivative", `The rules of amplitudes allow ${name} too. We only know from measurements that slow particles do without it.`, "finished-law"]],
          solution: ["The general rules only say that the change of one amplitude is a sum over all the amplitudes, each multiplied by some number.", "Schrödinger's equation is one special choice of those numbers, where only x itself and the places right next to it count.", "A different choice gives different energies, for example for short waves.", "So you work them out and measure. So far the simplest choice fits slow particles very well."],
          sense: name === "far hops" ? "For electrons in a crystal you do need extra terms like this, because the hops there really do have a length. In empty space nobody has found any sign of far hops." : "In empty space there really is a tiny term like this. It comes from relativity, and it shows up in very careful measurements of hydrogen. For slow particles it's far too small to matter.",
          because: "If two laws never differed in any measurement, they'd be the same law written in two ways. So if they do differ, a measurement can choose between them.",
        };
      },
      (r) => {
        const b = r.pick([0.3, 0.4, 0.5]), few = r.pick([2, 2.5, 3]), wave = round(b * few);
        return {
          question: `Atoms are ${b} nm apart in a row. The wave of an electron on the row is only ${num(wave)} nm long. Can you use Schrödinger's equation with an effective mass?`,
          right: ["No, because a wave this short notices every single atom", `One wave is only ${few} atoms long, so the bracket is no longer b² × curvature.`],
          wrong: [["Yes, because the law for the row always turns into that equation", "It only does that when the wave is much longer than the distance between atoms.", "finished-law"], ["Yes, but with the mass of a free electron, since short waves have a lot of energy", "On the row the energy can't go above the top of the band, so you don't get anything like a free electron.", "one-part-only"]],
          solution: [`One wave is ${wave} / ${b} = ${few} atoms long, so from one atom to the next the arrow turns by ${num(360 / few)}°.`, "That puts the three points of the bracket far apart compared with the wave, so they don't give you the curvature.", `The energy of the row is 2A (1 − cos kb), with kb = ${num(360 / few)}°. That's ${num(2 * (1 - Math.cos((2 * Math.PI) / few)))} A.`, `The rule with the effective mass would give A (kb)² = ${num(((2 * Math.PI) / few) ** 2)} A, which is much too high.`],
          sense: "The equation works for waves about twenty atoms long or more. At two atoms per wave the band ends, and there's nothing shorter.",
          because: "Try drawing it. With so few points per wave, a wave that's even shorter goes through exactly the same heights. The row can't tell the two apart, but in empty space they have very different energies.",
        };
      },
    ],
  }),
};

// ---------- One wave for all of them ----------

const sharedWave: Idea = {
  id: "shared-wave", name: "One wave for all of them", concept: true,
  spot: "Two or more particles are described together, or the question is what the wave really is, stuff in space or a list of possibilities.",
  teach: [
    "Two friends often go out for coffee, and there are ten cafés. Where is Ana? A list of ten chances answers that, and another list of ten tells you about Bo. But now you hear that they always sit together. Which of your twenty numbers can tell you that? None of them. You need a table with ten rows and ten columns, with one entry for each pair of places, Ana here and Bo there.",
    "It's the same with two electrons, except with arrows instead of chances. The wave gives one amplitude for each pair of places, with this electron here and that one there at the same time. To name a pair like that you need three numbers for each electron, so six.",
    "So the wave can't be a ripple of something in the room, because no room has six directions. It's a list of possibilities, and the square of each arrow gives a chance. When you look, you always find whole electrons.",
    "This gets expensive fast. With ten points along each direction, one electron needs 1,000 entries, two need a million and three need a billion. Every extra electron makes the list a thousand times longer, and that's why nobody can calculate large molecules exactly.",
  ],
  plan: [
    "Count the particles. It takes three numbers for each of them to name one entry of the wave.",
    "Read one entry out loud: this one here and that one there, at the same time.",
    "Square it to get the chance of the whole situation.",
    "For one particle alone, add up the chances of all the entries that have it in that place.",
    "Never cut the electron into parts. It's only the chance that's spread out.",
  ],
  say: {
    ask: "Is the wave function a kind of cloud that fills the room?",
    points: ["For one electron it can look like that", "But a detector always finds the whole electron", "For two electrons it takes six numbers to name one point of the wave", "It's a list of possibilities"],
    model: "For one electron you can draw it as a cloud, but the cloud isn't made of electron. Whenever you look, you find the whole electron in one place. And two electrons share a single wave that gives an arrow for each pair of places, so it takes six numbers to name one point of it. A cloud in a room can't do that. It's a list of what's possible.",
  },
  step: "What is it a wave of?",
  before: { lesson: "identical-particles", what: "how two particles are described by one amplitude for both" },
  make: fromCases({
    1: [
      (r) => {
        const [what, n] = r.pick([["the two electrons of a helium atom", 2], ["the three electrons of a lithium atom", 3], ["the six electrons of a carbon atom", 6], ["the eight electrons of an oxygen atom", 8], ["the ten electrons of a water molecule", 10], ["the two electrons that hold a hydrogen molecule together", 2], ["the four electrons of a beryllium atom", 4]] as const);
        return {
          question: `You want to write down the wave function of ${what}, leaving out the spin. How many numbers does it take to name one point of it?`,
          right: [`${3 * n}`, `It takes three for the place of each electron, and there are ${n} electrons, so 3 × ${n} = ${3 * n}.`],
          wrong: [["3", "Three numbers name one place in a room. But the wave gives an arrow for a whole set of places, one for each electron.", "fog-in-space"], [`${n}`, `One number per electron is enough only if they're all on a line. In space each one needs three.`, "one-part-only"], [`${n + 3}`, `You added, but each of the ${n} electrons needs its own three numbers.`, "own-wave-each"]],
          solution: ["One entry of the wave says that this electron is here, that one is there, and so on, all at the same time.", "It takes three numbers, x, y and z, to say where one electron is.", `For ${n} electrons that's 3 × ${n} = ${3 * n} numbers.`],
          sense: `So this wave lives in ${3 * n} dimensions. Nobody can draw that, but you can still calculate with it.`,
          because: `Without one of the electrons, it would take only ${3 * n - 3} numbers. Each electron adds three more, whatever the others do.`,
        };
      },
      (r) => {
        const [what, how] = r.pick([["spread over a whole benzene ring", "a sharp needle that can find it at one spot on the ring"], ["spread over a screen as a pattern of stripes", "a grid of a million tiny counters on the screen"], ["spread over a long molecule", "a flash of X-rays that knocks it out somewhere"]] as const), n = r.pick([10, 100, 1000]);
        return {
          question: `The wave of a single electron is ${what}. You look for the electron with ${how}. What can you find?`,
          right: ["A whole electron or none, but never part of one", "It's the chance that's spread out. Nobody has ever found part of an electron."],
          wrong: [[`A little of its charge in each place, one ${n === 10 ? "tenth" : n === 100 ? "hundredth" : "thousandth"} here and one there`, "Nobody has ever found a fraction of an electron's charge like that. Each click is a whole electron.", "fog-in-space"], ["Nothing at all, since you can't catch a wave", "Detectors catch electrons all the time. Each electron is found in one place, and the wave tells you how likely each place is.", "fog-in-space"]],
          solution: ["|ψ|² times the size of the place is the chance of finding the electron there.", "A chance tells you how often you'll find it there if you try many times.", "In a single try it's either there or it isn't. If it's there, you get all of it, with its whole charge and its whole mass."],
          sense: "If you do this with a thousand electrons, one at a time, the dots together draw the pattern of |ψ|².",
          because: "Cover every place with counters and send in one electron, and you get exactly one click. If the electron came in parts, several counters would share it.",
        };
      },
      (r) => {
        const [a, b] = r.pick([["An electron", "a proton"], ["A neutron", "a proton"], ["An electron", "an atom"], ["Two electrons", ""]] as const), pair = b ? `${a} and ${b}` : a, place = r.pick(["fly apart after a collision", "bounce off each other and separate", "hit each other and move away from each other"]);
        return {
          question: `${pair} ${place}. Now they're far apart. How do you describe them?`,
          right: ["By one wave function for both of them together", "They've met, so where you find one of them tells you something about the other. The one wave has an arrow for each pair of places."],
          wrong: [["By a wave function for each, because they're far apart now", "Being far apart doesn't undo the link. Their momenta still have to add up to the same total as before.", "own-wave-each"], ["By one wave in the room that is the sum of both", "A sum in the room couldn't tell you that when one is on the left, the other is on the right.", "fog-in-space"]],
          solution: ["Before they met, each could have its own wave.", "The collision links them. If one went left, the other went right, because momentum is conserved.", "So left with right is possible, and right with left, but left with left and right with right aren't.", "Only an arrow for each pair can say that, and that means one wave for both."],
          sense: "Imagine two dice that always add up to seven. A separate list for each die couldn't tell you that.",
          because: "Suppose each had its own wave, half left and half right. Then both would be on the left a quarter of the time, and momentum wouldn't be conserved.",
        };
      },
      (r) => {
        const x = r.pick([2, 3, 5]), y = r.pick([7, 8, 9]), d = r.pick(["0.01", "0.02", "0.1"]);
        return {
          question: `Two particles on a line have the wave function ψ(x₁, x₂). What does |ψ(${x}, ${y})|² × ${d} × ${d} tell you? (All lengths are in nm.)`,
          right: [`The chance that the first is near ${x} nm and the second near ${y} nm`, "Both are true at the same time, because one entry stands for one pair of places. Multiplied by the two widths, it's a chance."],
          wrong: [[`The chance of finding some particle either near ${x} nm or near ${y} nm`, "It isn't \"or\". One entry says where both of them are at the same time.", "own-wave-each"], [`How much of the two particles is spread out between ${x} and ${y} nm`, "The two numbers aren't the ends of a piece of the line. They're the places of the two particles.", "fog-in-space"]],
          solution: ["The first number is the place of the first particle, and the second number is the place of the second.", `So ψ(${x}, ${y}) is the arrow for the first at ${x} and the second at ${y}.`, `Its square is a chance per nm of the first place and per nm of the second. Multiply by both widths, ${d} and ${d}, and you have a chance.`],
          sense: "Add up all the pairs of strips and you get 1, because both particles have to be somewhere.",
          because: `Swap the numbers to get ψ(${y}, ${x}), and it's a different situation, with the first near ${y} and the second near ${x}. For an "or" the order wouldn't matter.`,
        };
      },
    ],
    2: [
      (r) => {
        const g = r.pick([10, 100]), n = r.pick([2, 3, 4, 5]), one = g === 10 ? 3 : 6;
        return {
          question: `You use ${g} points along each of the three directions. How many arrows do you have to store for the wave function of ${n} electrons together?`,
          right: [`10${raised(one * n)}`, `One electron has ${g === 10 ? "10³" : "100³ = 10⁶"} possible places. With ${n} electrons you need every combination, so you multiply ${n} factors of 10${raised(one)}.`],
          wrong: [[`${n} × 10${raised(one)}`, "That's a separate list for each electron. It can't tell you what one does when the other is here or there.", "own-wave-each"], [`10${raised(one)}`, "That's the number of points in the room. The wave has an arrow for each combination of places.", "fog-in-space"], [`10${raised(g === 10 ? n : 2 * n)}`, "You gave each electron only one direction, but space has three.", "one-part-only"]],
          solution: [`In space there are ${g} × ${g} × ${g} = 10${raised(one)} places for one electron.`, `For each place of the first electron, the second can be at any of 10${raised(one)} places, and so on.`, `So you multiply ${n} factors of 10${raised(one)}, and that makes 10${raised(one * n)}.`],
          sense: one * n <= 9 ? "A good computer can still do that." : one * n <= 12 ? "That's a trillion numbers, about the limit for a large computer." : "No computer has room for that many numbers.",
          because: `Count the zeros. Each electron adds ${one} of them to the number, so ${n} electrons make ${one * n}.`,
        };
      },
      (r) => {
        const a = r.pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), b = r.pick([0.3, 0.4, 0.6, 0.7]), linked = r.chance(0.5), shift = r.pick([0.05, 0.1]), k = linked ? shift : 0, t = [a * b + k, a * (1 - b) - k, (1 - a) * b - k, (1 - a) * (1 - b) + k].map((x) => round(x * 100, 3));
        if (t.some((x) => x < 2)) return { question: "Two electrons are each found left or right. Both are left in 50 percent of the tries, and both are right in the other 50 percent. Can each of them have its own wave?", right: ["No, the two are linked", "Each one alone is half left and half right. With separate waves they'd be on different sides half of the time."], wrong: [["Yes, each one is half left and half right", "That's true of each one alone. But then they'd sometimes have to be on different sides, and they never are.", "own-wave-each"], ["Yes, since there are two electrons, there must be two waves", "The number of electrons tells you how many places you have to name, not how many waves there are.", "own-wave-each"]], solution: ["Each one alone is on the left in 50 percent of the tries.", "If they had nothing to do with each other, both would be left in 50 percent of 50 percent, which is 25 percent.", "But it happens in 50 percent. So they're linked, and only one wave for both can say that."], sense: "It's like two friends who always take the same train.", because: "Left with right never happens. With separate waves one of the two factors would have to be zero, and then left with left or right with right couldn't happen either." };
        return {
          question: `Two particles are each found left or right. The chances for the pairs are left left ${num(t[0])} percent, left right ${num(t[1])}, right left ${num(t[2])} and right right ${num(t[3])}. (The first word is for the first particle.) Do these chances fit two particles that each have their own wave and know nothing about each other?`,
          right: linked ? ["No, they're linked", `The first is left in ${num(100 * a)} percent, the second in ${num(100 * b)}. Without a link, both would be left in ${num(100 * a * b)} percent, not ${num(t[0])}.`] : ["Yes, every pair is just the product of the two single chances", `The first is left in ${num(100 * a)} percent, the second in ${num(100 * b)}, and ${num(a)} × ${num(b)} = ${num(a * b)}, which is exactly what we find. The other three pairs fit too.`],
          wrong: linked ? [["Yes, because all four pairs happen", "That's not enough. Each pair also has to happen as often as the product of the single chances says.", "own-wave-each"], ["Yes, because the four chances add up to 100 percent", "They always do, with or without a link.", "one-part-only"]] : [["No, because the four chances are different", "They're allowed to be. If the first is more often on one side, the pairs with that side happen more often.", "one-part-only"], ["No, because two particles always share one wave that you can't take apart", "Things that have never met can each have their own wave. Then the wave for both is just the product of the two.", "own-wave-each"]],
          solution: [`The first alone is left in ${num(t[0])} + ${num(t[1])} = ${num(100 * a)} percent.`, `The second alone is left in ${num(t[0])} + ${num(t[2])} = ${num(100 * b)} percent.`, `Without a link the chances multiply, so both would be left in ${num(a)} × ${num(b)} = ${num(a * b)}, or ${num(100 * a * b)} percent.`, linked ? `We find ${num(t[0])} percent. So where one of them is tells you something about the other.` : `We find ${num(t[0])} percent, and the other three pairs fit too. Knowing where one is tells you nothing about the other.`],
          sense: linked ? "With a link you need the whole table, because two short lists can't replace it." : "Without a link two short lists are enough. That's why it's so handy to pretend that electrons don't notice each other.",
          because: linked ? `Look only at the tries where the first one is left. The second is left in ${num(t[0])} out of ${num(100 * a)}, a share of ${num(t[0] / (100 * a))}. In all the tries its share is ${num(b)}. So the first one does tell you something.` : `Look only at the tries where the first one is left. The second is left in ${num(t[0])} out of ${num(100 * a)}, a share of ${num(t[0] / (100 * a))}. In all the tries its share is the same.`,
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `${who} thinks what Schrödinger thought at first, that the electron really is spread out like a fog, and |ψ|² says how thick the fog is. Which fact speaks against that most clearly?`,
          right: ["Every detector finds a whole electron or none, never a part of one", "You can divide a fog. But when you find an electron, its whole charge is in one place."],
          wrong: [["Electrons make a striped pattern behind two slits", "That fits a fog pretty well, because a fog could go through both slits. What doesn't fit is that the pattern is made of single dots.", "fog-in-space"], ["The electron is too small for anyone to see the fog", "Its size doesn't decide this. What matters is what a detector finds when it looks.", "fog-in-space"]],
          solution: ["If the electron were a fog, each small detector would catch a small part of the charge.", "What we actually find is that one detector gets everything and the others get nothing.", "Which one it is changes from try to try, and |ψ|² tells you how often each of them gets the electron.", "So |ψ|² is a chance and not an amount of stuff. That was Born's idea in 1926."],
          sense: "The fog picture is still handy for drawing atoms, as long as you read it as a map of chances.",
          because: "With two electrons the fog picture fails for another reason too. One entry of the wave belongs to two places at once, but the thickness of a fog belongs to one.",
        };
      },
    ],
    3: [
      (r) => {
        const [ll, lr, rl, rr] = r.pick([[30, 20, 10, 40], [10, 40, 30, 20], [45, 5, 15, 35], [20, 60, 10, 10], [15, 35, 45, 5], [40, 10, 20, 30], [5, 45, 25, 25]] as const), left = ll + lr;
        return {
          question: `Two linked particles are found left left in ${ll} percent of the tries, left right in ${lr}, right left in ${rl} and right right in ${rr}. (The first word is for the first particle.) In one try you find the first one on the left. What is the chance now that the second one is on the left too?`,
          right: [`${num((100 * ll) / left)} percent`, `Only the pairs with the first one left are still possible, with ${ll} and ${lr} percent. Together that's ${left}, and in ${ll} of those the second one is left too.`],
          wrong: [...((100 * ll) / left !== ll ? [[`${ll} percent`, "That's the chance for both before you looked. Now you know that the first one is left, so the other pairs are out.", "one-part-only"] as [string, string, string]] : []), ...(ll + rl !== ll && Math.abs(ll + rl - (100 * ll) / left) > 1 ? [[`${ll + rl} percent`, "That's how often the second one is left in all the tries. But the two are linked, and you know something about the first.", "own-wave-each"] as [string, string, string]] : []), ["50 percent", "There are two possibilities, but the numbers say they aren't equally likely.", "one-part-only"] as [string, string, string]].filter((w) => w[0] !== `${num((100 * ll) / left)} percent`),
          solution: [`Cross out the pairs with the first one right. That leaves left left with ${ll} percent and left right with ${lr} percent.`, `Together that's ${left} percent, and now it has to be one of these two.`, `So the chance for left left is ${ll} / ${left} = ${num(ll / left)}, or ${num((100 * ll) / left)} percent.`],
          sense: `Before you looked, the second one was left in ${ll + rl} percent of the tries. Finding the first one changed what you can expect.`,
          because: `Imagine 1,000 tries. The first one is left in ${left * 10} of them, and in ${ll * 10} of those the second one is left too.`,
        };
      },
      (r) => {
        const atom = r.pick(["helium", "lithium", "carbon"]), who = r.pick(PEOPLE);
        return {
          question: `To save work, ${who} gives each electron in ${atom === "helium" ? "a helium atom" : `a ${atom} atom`} its own wave, in the average field of the others. The levels come out almost right, but the energy is a little too high. What did ${who} leave out?`,
          right: ["That the electrons keep out of each other's way", "They push on each other from moment to moment, so when one is on the left, another is more often on the right. Separate waves can't say that."],
          wrong: [["That each electron is spread out like a fog and fills the atom", "The separate waves do include that. What they miss is how the places go together.", "fog-in-space"], ["Nothing. One wave for each is exact, and the rest is rounding", "One wave for each is exact only if nothing links them. But electrons push on each other all the time.", "own-wave-each"]],
          solution: ["With its own wave, each electron only feels where the others are on average.", "In reality, two electrons that come close push each other away.", "So it's rarer to find two of them in the same place than the product of the single chances says.", "Only one wave for all of them can say that. Staying apart saves energy, and that's why the simple result is too high."],
          sense: "For helium the difference is about 1 eV out of 79. That may not sound like much, but a chemical bond is only a few eV.",
          because: "Think of two people in a small kitchen. If you only knew where each of them is on average, you'd have them bumping into each other far more often than they really do.",
        };
      },
      (r) => {
        const [who, whom] = r.some(PEOPLE, 2), far = r.pick(["in the next room", "in another city", "on the other side of the Earth"]);
        return {
          question: `Two particles share one wave. If the first is found with its momentum to the left, the second always has it to the right. ${who} finds the first one going left. ${whom}, ${far}, has the second one. What new thing does ${whom} see?`,
          right: [`Nothing that would show what ${who} did`, "The second one goes right in this try. But over many tries it's half right and half left, as always. You only see the link when you put the two lists side by side."],
          wrong: [["The second one visibly changes its direction at that moment", "You can't see anything by looking at the second one alone. Its results are the same with or without the other measurement.", "outside-cause"], ["Half of the second one goes right and half goes left", "You always find it whole, going one way or the other.", "fog-in-space"]],
          solution: ["The wave holds two possibilities, first left with second right and first right with second left.", `${who} finds the first one going left. So the second one goes right in this try.`, `But ${whom} doesn't know that. Over many tries, ${whom} finds right as often as left.`, "They only find out that their results always match when they compare their lists."],
          sense: "So you can't use this to send a message. The link is real, but it doesn't carry any news.",
          because: `Add up the pairs for the second one alone. Right belongs to one of them and left to the other, and both are equally likely. Nothing in that sum depends on what ${who} does.`,
        };
      },
    ],
  }),
};

export const coach: LessonCoach = {
  lesson: "wave-function", mistakes, ideas: [chanceStrip, bendEnergy, arrowTurns, narrowWide, trapLevels, boxLevels, oneLaw, sharedWave],
  questions: {
    // In a state with a definite energy E the change is simply iħ dψ/dt = E ψ.
    "1ye4sln": {
      idea: "bend-energy", level: 2,
      typed: [
        { value: 0.00762, why: "You left out the distance between the points. The heights 0.90, 1.00 and 0.90 make a sharp bend only because the points are so close together.", mistake: "one-part-only", work: ["0.90 + 0.90 − 2.00 = −0.20", "0.0381 × 0.20 = 0.00762"] },
        { value: 0.0762, why: "You divided by the distance only once. It has to be squared, 0.1 × 0.1 = 0.01.", mistake: "lost-square", work: ["−0.20 / 0.1 = −2", "0.0381 × 2 = 0.0762"] },
        { value: -0.762, why: "A minus sign got lost. The law has one in front, and the bend of a hill is negative too. Together they make the energy positive.", mistake: "lost-minus", work: ["0.0381 × (−20) = −0.762"] },
        { value: 20, why: "20 is the size of the curvature compared with the height. To turn it into an energy, multiply by ħ²/2m.", mistake: "stopped-early", work: ["−0.20 / 0.01 = −20"] },
        { value: 0.381, why: "You compared the middle with only one neighbor, which gives you a slope. For the bend you need both sides.", mistake: "slope-for-bend", work: ["(0.90 − 1.00) / 0.01 = −10", "0.0381 × 10 = 0.381"] },
      ],
      solution: [
        "The bracket is left plus right minus twice the middle, so 0.90 + 0.90 − 2.00 = −0.20.",
        "Divide by the distance squared to get the curvature, −0.20 / (0.1 × 0.1) = −20 per nm². It's negative, as on top of a hill.",
        "The height in the middle is 1.00, so curvature ÷ height is −20 as well.",
        "So E = −0.0381 × (−20) = 0.762 eV.",
      ],
      sense: "A free electron with this energy has a wavelength of 1.4 nm, a few atoms long. That's an ordinary energy for an electron in a solid.",
    },
    // In a hot rod every ripple fades until all is smooth.
    "1tj3hyb": {
      idea: "arrow-turns", level: 1, options: [{ mistake: "outside-cause" }, null, { mistake: "outside-cause" }],
      solution: [
        "Both equations say that the change at a point goes with the bend there. For an even ripple the bend is −k² times the height.",
        "In the rod, that's a change along the height itself, so hills sink and valleys rise.",
        "In Schrödinger's equation there's an i with it, and multiplying by i is a quarter turn, so the push comes from the side.",
        "A push from the side turns the arrow without changing its length, so the ripple keeps its full strength.",
      ],
      sense: "It has to be this way. If the arrows got shorter, the chances would no longer add up to 1, and the electron would slowly vanish.",
    },
    // At some place |ψ|² is 0.3 for each nanometer.
    vvzgqm: {
      idea: "chance-strip", level: 1,
      typed: [
        { value: 30, why: "0.3 is the chance for a strip a whole nanometer wide. This one is 0.02 nm wide, fifty times thinner.", mistake: "height-is-chance", work: ["0.3 is 30 percent"] },
        { value: 0.006, why: "0.006 is the chance as a plain number. The question asks for percent, which is a hundred times that.", mistake: "lost-factor", work: ["0.3 × 0.02 = 0.006"] },
        { value: 15, why: "You divided by the width, which would mean that a thinner strip holds more of the chance.", mistake: "upside-down", work: ["0.3 / 0.02 = 15"] },
        { value: 0.18, why: "You took |ψ|² for ψ and squared it again. It's already the square.", mistake: "lost-factor", work: ["0.3 × 0.3 × 0.02 = 0.0018, or 0.18 percent"] },
      ],
      solution: ["|ψ|² is the chance per nanometer, so a strip 1 nm wide would hold a chance of 0.3.", "This strip is 0.02 nm wide, so it holds 0.3 × 0.02 = 0.006.", "That's 0.6 percent."],
      sense: "A thin strip should hold a small chance. Fifty of these strips side by side make 1 nm, and 50 × 0.6 = 30 percent.",
    },
    // An electron is caught in a place with a spread of 0.2 nm.
    tuoxvr: {
      idea: "narrow-wide", level: 1,
      typed: [
        { value: 580, why: "The 2 got lost. The spreads in position and momentum multiply to ħ/2, not to ħ.", mistake: "lost-factor", work: ["116 / 0.2 = 580"] },
        { value: 11.6, why: "You multiplied by the spread in position. That would make the electron calmer in a tighter place.", mistake: "upside-down", work: ["116 × 0.2 / 2 = 11.6"] },
        { value: 23.2, why: "You multiplied by 0.2 instead of dividing, and the 2 got lost as well.", mistake: "upside-down", work: ["116 × 0.2 = 23.2"] },
        { value: 1160, why: "You multiplied by 2 where you need to divide by it.", mistake: "lost-factor", work: ["2 × 116 / 0.2 = 1,160"] },
      ],
      solution: ["Spread in position × spread in momentum is at least ħ/2.", "Speed is momentum divided by mass, so the spread in speed is at least ħ/(2 m Δx).", "ħ/m is 116 nm × km/s and Δx is 0.2 nm, so that's 116 / (2 × 0.2) = 116 / 0.4 = 290 km/s."],
      sense: "That's a million kilometers an hour, but it's still slow next to the electrons in atoms, which move at about 2,000 km/s.",
    },
    // You want to describe a particle that is almost surely in a strip a thousandth of a nanometer wide.
    g9yzd7: {
      idea: "chance-strip", level: 2, options: [{ mistake: "height-is-chance", work: ["The chance is about 1, so |ψ|² is about 1."] }, { mistake: "one-part-only", work: ["A particle at one place is a spike, and a spike is infinitely high."] }, null],
      solution: ["Height × width is the chance, and here the chance is about 1.", "The width is 0.001 nm, so height × 0.001 = 1.", "That makes the height 1 / 0.001 = 1,000 per nanometer."],
      sense: "The height can be far above 1 because it's a chance per nanometer and not a chance. If you halve the strip, the height doubles.",
    },
    // How was Schrödinger's equation found?
    zf2v1: {
      idea: "one-law", level: 1, options: [null, { mistake: "finished-law" }, { mistake: "finished-law" }],
      solution: ["You can't derive a basic law from something deeper, or it wouldn't be basic.", "Schrödinger had hints. He knew de Broglie's waves and an old similarity between light rays and moving particles, and from there he guessed.", "Then he worked out the hydrogen atom, and the known levels came out.", "Every test on slow particles since then has agreed, and that's why we trust it."],
      sense: "Other basic laws, like Newton's and Maxwell's, also took a bold step and then had to pass many tests.",
    },
    // You give an electron more energy than the top of the trap.
    "1t1tn18": {
      idea: "trap-levels", level: 2, options: [{ mistake: "levels-everywhere" }, null, { mistake: "levels-everywhere" }],
      solution: ["Below the top, E is less than V outside. The wave bends away from the line there, and it has to die away on both sides. That works only for certain energies.", "Above the top, E is greater than V everywhere, including outside.", "So the wave swings outside too, and it never runs off.", "Nothing has to fit anymore, so every energy is allowed."],
      sense: "That's why an atom has sharp levels up to a certain energy, and no steps at all above it.",
    },
    // The lowest level of an electron in a box of 1 nm is 0.376 eV.
    vncky3: {
      idea: "box-levels", level: 1,
      typed: [
        { value: 0.752, why: "You just doubled the energy. But the length is squared and in the denominator, so half the length means four times the energy.", mistake: "lost-square", work: ["2 × 0.376 = 0.752"] },
        { value: 0.094, why: "It's the other way around. In a smaller box the wave has to turn around more sharply, and that costs more energy.", mistake: "upside-down", work: ["0.376 / 4 = 0.094"] },
        { value: 0.188, why: "Half the box doesn't mean half the energy. Squeezing costs energy, and it goes as the square.", mistake: "upside-down", work: ["0.376 / 2 = 0.188"] },
        { value: 0.376, why: "You left it where it was, but the length of the box decides how sharply the wave has to bend.", mistake: "one-part-only" },
      ],
      solution: ["In the lowest state one loop fills the box. In half the box the loop is half as long.", "Half the wavelength means twice the momentum.", "The energy goes as the square of the momentum, so it's 2 × 2 = 4 times as large.", "So it's 4 × 0.376 = 1.504 eV."],
      sense: "In a box as small as an atom, 0.2 nm, it's 25 times 0.376, or about 9 eV. Energies in atoms really are about that big.",
    },
    // Why can a trapped electron never have zero energy of motion?
    "1d6d7jg": {
      idea: "trap-levels", level: 1, options: [{ mistake: "outside-cause" }, { mistake: "outside-cause" }, null],
      solution: ["Zero energy of motion would mean no bend at all, so the wave would be a straight line.", "But a trapped wave has to be zero at both walls.", "A straight line that's zero at both ends is zero everywhere, and then there's no electron.", "So the wave has to go up and come down again. That's a bend, and bend is energy of motion."],
      sense: "The uncertainty principle says the same thing. If you confine a particle, its momentum has to be spread out, so it has some motion.",
    },
    // In the lowest state in a box, the electron is most likely near the middle.
    "1edxlwc": {
      idea: "box-levels", level: 2,
      typed: [
        { value: 1, why: "That's what state 1 has in the middle, at the top of its one loop. State 2 has two loops, and the middle is where they meet.", mistake: "one-part-only", work: ["the top of a loop: the chance curve stands at 1"] },
        { value: 0.5, why: "The electron is on each side half of the time, but that doesn't put it in the middle. Right there the wave crosses the zero line.", mistake: "little-ball", work: ["left ½, right ½, so the middle must be ½"] },
        { value: 2, why: "That's the value at the top of a loop in a 1 nm box. In state 2 the tops are a quarter and three quarters of the way across.", mistake: "one-part-only", work: ["twice the average: 2 per nm"] },
        { value: 4, why: "4 is the energy of state 2 compared with the lowest one. The question asks for the chance in the middle.", mistake: "stopped-early", work: ["2² = 4"] },
      ],
      solution: ["State 2 has two loops between the walls, one above the line and one below.", "They're the same length, so they meet exactly in the middle.", "The wave crosses the zero line there, so ψ = 0.", "The chance per nanometer is |ψ|², and the square of zero is zero."],
      sense: "You still find the electron on both sides, half and half. A wave doesn't have to pass through every point the way a ball does.",
    },
    // Two electrons fly apart after a collision.
    "23wp03": {
      idea: "shared-wave", level: 2, options: [null, { mistake: "own-wave-each" }, { mistake: "fog-in-space" }],
      solution: ["They pushed on each other in the collision, so where one of them went has to do with where the other went.", "So we need to say how likely each pair of places is, with this one here and that one there.", "That takes an arrow for each pair, which means one wave function that depends on both places.", "Two separate waves, or one wave in the room, couldn't hold this link."],
      sense: "If you find one of them on the left, you know something about the other right away. Only a shared wave can tell you that.",
    },
  },
};
