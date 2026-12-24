/** The coach for "The wave function". See README.md in the folder above. */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import type { Random } from "../random";
import { capital, many, num, PEOPLE, plus, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "height-is-chance", habit: "names", name: "Took the height for the chance",
    thinking: "The curve of |ψ|² is high where the electron is likely to be. So its height looks like the chance itself, and then you need not ask how wide the place is.",
    why: [
      "Spread 100 grams of butter evenly along a loaf 50 cm long. That is 2 grams for each centimeter. How much lies at exactly 20 cm from the end? Nothing that you could scrape off. A point has no width, so you must say how wide a slice you cut.",
      "Now push all the butter together onto the last millimeter. There it is 1,000 grams for each centimeter, though there are only 100 grams in all. An amount for each centimeter can be far larger than the whole amount.",
    ],
    fix: "Read |ψ|² as a chance for each nanometer. Multiply it by the width of the strip, and only then you have a chance.",
    always: "Height times width is the chance. The height alone is not.",
  },
  {
    id: "not-squared", habit: "adding", name: "Used the arrow as a chance",
    thinking: "The wave function says where the particle is, so its own height seems to be what counts. It is the number you had in your hand, and it does grow and shrink together with the chance.",
    why: [
      "The height of ψ can lie below the zero line, as in the second loop of a wave. A chance of less than nothing makes no sense. The square is never below zero.",
      "And they do not shrink alike. Where the arrow has fallen to a half, the chance has fallen to a quarter, for ½ × ½ is ¼. Where the arrow is a tenth, only one in a hundred is left.",
    ],
    fix: "Square the length of the arrow first. If the arrow has two parts, square both parts and add.",
    always: "First square the arrow, then multiply by the width.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the rule over",
    thinking: "You had the right numbers and put them together the other way around, multiplied where you should divide, or divided where you should multiply. A rule turns over easily when you do not say it in words first.",
    why: [
      "Make one number extreme and see. A strip ten times as wide must hold more of the chance, not less. An electron that has ten times as much room can be calmer, not wilder. If your way says the opposite, it is turned over.",
      "The units tell as well. So much for each nanometer, times nanometers, is a plain number. Divide instead, and you have something for each square nanometer, which nobody asked for.",
    ],
    fix: "Say it in words before you calculate: does more of this give more of that, or less?",
    always: "Make one number huge and see if the answer goes the right way.",
  },
  {
    id: "lost-square", habit: "scaling", name: "Lost a square",
    thinking: "Twice as much of this, twice as much of that. It is the first thing one tries, and for prices it is right. Or you knew that a square belongs somewhere, and on the way it got lost or landed in the wrong place.",
    why: [
      "Squeeze a box to half its length. The loop of the wave gets half as long, so the momentum doubles. But energy goes with the square of the momentum. You know that from a car: at twice the speed it needs four times the way to brake.",
      "Or look at the bend. Build an arch of the same height over half the gap. Each side is twice as steep, and it has to turn around in half the way. Two times two, so it bends four times as strongly.",
    ],
    fix: "Go the whole way once: length, then momentum, then the square. Or find in the formula what is squared before you scale anything.",
    always: "Double one thing in the formula and look for the square.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stands out, and you worked with that. The other one is mentioned only in passing, such as how far apart the points are, the stored energy, the second level, or what was already there at the start.",
    why: [
      "Take three heights, 0, 10 and 0 cm. Over a gap of 20 cm that is a bump that no car gets over. Over a gap of 20 meters you would not even notice it. The heights are the same. What differs is the distance between them, so it has to be in the calculation.",
      "With energy it is the same. A skier halfway down has speed and still some height. Ask only for the speed, and a part of the energy is missing.",
    ],
    fix: "Go through the numbers in the question and say what each one is for, before you calculate.",
    always: "Every number in the question has a job. Give each one its place.",
  },
  {
    id: "lost-minus", habit: "direction", name: "Lost a minus sign",
    thinking: "The size is right and the direction is not. In this law two minus signs meet, one in front and one from the bend, and it is easy to lose one of them, or to mix up toward the line and away from it.",
    why: [
      "Stand on top of a hill. Both neighbors are lower than you, so left + right − 2 × middle is below zero. In a valley both are higher, and it is above zero. That is all there is to the sign of the bend.",
      "Now the law. It has a minus in front. For a hill above the line the two minus signs make a positive energy of motion, and a wave that swings must have one. If the bend goes away from the line, only one minus is left, and the energy of motion comes out below zero. There a ball could never be.",
    ],
    fix: "Sketch the three points. Say \"hill\" or \"valley\", and \"above the line\" or \"below it\", before you write a sign.",
    always: "Hilltop: bend below zero. Valley: bend above zero.",
  },
  {
    id: "slope-for-bend", habit: "change", name: "Took the slope for the bend",
    thinking: "You looked at how steeply the wave rises or falls, or how far it is from one point to the next. A steep curve looks wild, so it seems to be the steepness that counts.",
    why: [
      "Drive up a long steep ramp. While the slope stays the same, you feel nothing special. The lift in your stomach comes where the slope changes, at the top of the hill and at the bottom.",
      "In numbers: the heights 3, 5 and 7 rise steeply, and yet 3 + 7 − 2 × 5 = 0. There is no bend at all. The heights 5, 6 and 5 bring you back to where you were, and the bend is there: 5 + 5 − 2 × 6 = −2.",
    ],
    fix: "Compare the middle with both neighbors together. One neighbor alone gives you a slope.",
    always: "Left plus right minus twice the middle. Never only one side.",
  },
  {
    id: "fades-like-heat", habit: "limits", name: "Let it fade like heat",
    thinking: "Ink in water, heat in a pan, waves on a pond: whatever is uneven around us dies away. So a quantum wave should level out too, the more so since its equation looks nearly like the one for heat.",
    why: [
      "Suppose that the ripple faded. All arrows would get shorter, and the chances with them. In the end the electron would be nowhere. But it has to be somewhere, today and in a thousand years, so the chances must go on adding up to 1.",
      "The i makes the difference. Push the tip of a clock hand straight toward the middle, and the hand gets shorter. Push it sideways, always sideways, and it goes around and keeps its length.",
    ],
    fix: "Look for the i. With it, a bend turns the arrow. Without it, a bend shrinks the hill.",
    always: "With the i it turns. Without the i it fades.",
  },
  {
    id: "little-ball", habit: "picture", name: "Pictured a tiny ball",
    thinking: "An electron is called a particle, so one thinks of a very small ball. A ball is always at one place, passes every point on its way, can lie still, and never gets where it lacks the energy to be.",
    why: [
      "A ball in a box can lie still with no energy at all. Helium shows that atoms cannot: cool it as far as you like, and at ordinary pressure it never freezes. The atoms keep too much motion to stay in their places.",
      "A ball never gets through a wall. But there is a microscope in which electrons cross a gap that they have not the energy to cross, half a nanometer wide. The current is measured every day, and it draws pictures of single atoms.",
    ],
    fix: "Ask what the wave does there. Where it swings, dies away or is zero says where the particle can be found.",
    always: "Ask the wave, not the ball.",
  },
  {
    id: "outside-cause", habit: "cause", name: "Looked for a cause outside",
    thinking: "When something never comes to rest, never dies out, or turns up where it should not be, something must be behind it: shaking walls, borrowed energy, a small weight, a disturbance from outside. In daily life there always is such a cause.",
    why: [
      "Test it by taking the cause away. Hold the walls perfectly still. Cool everything down as far as it goes. Take a particle a thousand times as heavy. The lowest energy gets smaller for the heavy one, but it never becomes zero, and its ripples do not fade either.",
      "What stays when all of that is gone is the equation. A wave that is zero at both walls has to bend in between. No one has to push it.",
    ],
    fix: "Remove the supposed cause in your mind. If the effect is still there, the reason is in the shape of the wave or in the law.",
    always: "Take the cause away. If the effect stays, it was not the cause.",
  },
  {
    id: "levels-everywhere", habit: "limits", name: "Expected steps everywhere",
    thinking: "Quantum physics is known for its steps: only this energy or that one, and nothing between. So you expected it of every electron. In an atom and in a box it is right.",
    why: [
      "Ask where the steps come from. On a guitar string only whole numbers of loops fit, because both ends are held. On a rope without an end you can send any wave you like. Nothing has to fit.",
      "Nature shows both. A hydrogen atom sends out light of a few sharp colors, for its electron is shut in. But knock the electron out, and it flies away with any speed at all.",
    ],
    fix: "Ask first whether the particle is shut in. Only then does the wave have to die away on both sides, and only then are there steps.",
    always: "Steps come from being shut in. No trap, no steps.",
  },
  {
    id: "fog-in-space", habit: "picture", name: "Took the wave for stuff in space",
    thinking: "In the pictures ψ looks like a cloud in a room or a lump on its way, something real that is spread out, with a bit of the particle in each place. Schrödinger himself thought so at first.",
    why: [
      "A fog can be divided. A detector in one corner would catch a little of it. But whenever a detector clicks for an electron, it has the whole one, with all its charge and all its mass. Otherwise it has nothing.",
      "And two electrons have one wave together. To name a point of it you need six numbers, three for this electron and three for that one. No room has such points.",
    ],
    fix: "Read ψ as a list of possibilities with an arrow for each. What is spread out is the chance, not the electron.",
    always: "The wave is about chances. The electron comes whole.",
  },
  {
    id: "own-wave-each", habit: "part", name: "Gave each one its own wave",
    thinking: "Two particles, so two waves, one for each, or numbers that you add up one after the other. For things that have never met this works, and it is much simpler.",
    why: [
      "Two friends always take the same train, half of the days at 8 and half at 9. Write a list for each alone, half and half. Both lists are right. But together they would say that on half of the days the two travel apart, and that never happens. What got lost is the link.",
      "So the list has to be made of pairs: both at 8, both at 9, one at 8 and the other at 9. With ten trains there are not 20 entries but 10 × 10 = 100.",
    ],
    fix: "Make one entry for each whole situation: where is this one, and where is that one at the same time?",
    always: "One entry for each pair of places, not one list for each particle.",
  },
  {
    id: "finished-law", habit: "cause", name: "Took the law for proved or final",
    thinking: "A basic law sounds like a theorem. Somebody must have derived it from something older, or read it off an instrument. Then it would hold everywhere and forever, or else be worth nothing, and nobody would have to ask where it stops.",
    why: [
      "If it followed from Newton's laws, it could say nothing that they do not say already. But it gives atoms their sharp energies, and Newton's laws do not. So something new had to come in, and that was a guess.",
      "It is not the last word either. It takes the energy of motion to be p²/2m. The innermost electrons of a gold atom move at more than half the speed of light. There the equation is clearly off, and even the color of gold comes out wrong without corrections.",
    ],
    fix: "Ask two questions about any basic law: which experiments speak for it, and where does it stop?",
    always: "A basic law is guessed, then tested, and it has its limits.",
  },
  {
    id: "lost-factor", habit: "names", name: "Took the neighbor for the thing itself",
    thinking: "Some things come in pairs that look nearly alike: half a wave and a whole wave, h and ħ, a full turn and half a turn, a percent and a share, energy of motion and stored energy. You took the other one of the pair, or left out the factor between them.",
    why: [
      "Swing a skipping rope. The one arch you see is half a wave. Up and down together make a whole one. So an arch that fills a box of 1 nm belongs to a wavelength of 2 nm. Take 1 nm, and the momentum comes out twice too large and the energy four times.",
      "And h is ħ times 2π, more than six times as large. A strip that you mark as one turn of the arrow is 6.28 radians. A slip between the two shows at once in the size of the answer.",
    ],
    fix: "Say aloud which of the two you mean, and write it beside the number.",
    always: "Half a wave or a whole one, h or ħ? Say it before you calculate.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "Put the unit behind it. A bend is so much for each square nanometer. A wave number is so much for each nanometer. Neither of them is an energy, for an energy is in eV.",
      "It is like finding out how many liters the trip will take when the question was what it costs. The liters are right, and you do need them. One step is left.",
    ],
    fix: "Say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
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
  ["an electron in a thin film of metal", "nm", [0.01, 0.02, 0.03, 0.04, 0.05, 0.08]],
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
        question: `For ${thing}, |ψ|² is ${H} for each ${unit} near some place. What is the chance, in percent, to find it in a strip ${w} ${unit} wide there?`,
        right: { value: P, why: `Chance for each ${unit}, times the width: ${H} × ${w} = ${num(H * w)}, which is ${num(P)} percent.` },
        wrong: [
          { value: 100 * H, why: `${H} is counted for a whole ${unit}. Your strip is only ${w} ${unit} wide.`, mistake: "height-is-chance", work: [`${H} is ${num(100 * H)} percent`] },
          { value: H * w, why: `${num(H * w)} is the share. In percent it is a hundred times that number.`, mistake: "lost-factor", work: [`${H} × ${w} = ${num(H * w)}`] },
          { value: H / w, why: "You divided by the width. Then a wider strip would hold less of the chance.", mistake: "upside-down", work: [`${H} / ${w} = ${num(H / w)}`] },
        ],
        typed: { unit: "%", hint: `|ψ|² says how much chance there is for each ${unit}. How many ${unit} wide is the strip?` },
        solution: [`|ψ|² = ${H} means: so much chance for each ${unit}.${H > 1 ? ` It cannot stay that high over a whole ${unit}, or the chances would add up to more than 1.` : ` A strip 1 ${unit} wide would hold the chance ${H}, if |ψ|² were just as high everywhere.`}`, `The strip is ${w} ${unit} wide, so it holds ${H} × ${w} = ${num(H * w)}.`, `As a percentage that is ${num(P)} percent.`],
        sense: "The strip is thin, so the chance has to be small.",
        proof: () => { let sum = 0; for (let i = 0; i < 200; i++) sum += (H * w) / 200; return 100 * sum; },
      };
    }
    if (kind === 1) {
      const a = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1.2, 1.5, 2]), P = 100 * a * a * w;
      return {
        question: `For ${thing}, the arrow ψ has the length ${a} at some place. (It is counted so that |ψ|² is the chance for each ${unit}.) What is the chance, in percent, to find it in a strip ${w} ${unit} wide there?`,
        right: { value: P, why: `First square the length, ${a}² = ${num(a * a)}. Then ${num(a * a)} × ${w} = ${num(a * a * w)}, which is ${num(P)} percent.` },
        wrong: [
          { value: 100 * a * w, why: "You used the length of the arrow itself. The chance goes with its square.", mistake: "not-squared", work: [`${a} × ${w} = ${num(a * w)}`] },
          { value: 100 * a * a, why: `That is the chance for a whole ${unit}. The strip is much thinner.`, mistake: "height-is-chance", work: [`${a}² = ${num(a * a)}, so ${num(100 * a * a)} percent`] },
          { value: a * a * w, why: `${num(a * a * w)} is the share. In percent it is a hundred times that number.`, mistake: "lost-factor", work: [`${num(a * a)} × ${w} = ${num(a * a * w)}`] },
        ],
        typed: { unit: "%", hint: "Two steps. What do you do with an arrow to get a chance? And how wide is the strip?" },
        solution: [`The square of the arrow's length is the chance for each ${unit}: ${a} × ${a} = ${num(a * a)}.`, `The strip is ${w} ${unit} wide: ${num(a * a)} × ${w} = ${num(a * a * w)}.`, `That is ${num(P)} percent.`],
        sense: a < 1 ? "Squaring a number below 1 makes it smaller, so the chance is less than the arrow suggests." : "Squaring a number above 1 makes it larger, so the chance is more than the arrow suggests.",
        proof: () => 100 * area(() => a * a, 0, w, 50),
      };
    }
    const P = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12]), H = P / 100 / w;
    if (H > 4) return null;
    return {
      question: `${capital(thing)} is found in a certain strip ${w} ${unit} wide with a chance of ${P} percent. How large is |ψ|² there, for each ${unit}?`,
      right: { value: H, why: `${P} percent is ${num(P / 100)}. Shared out over the width that is ${num(P / 100)} / ${w} = ${num(H)} for each ${unit}.` },
      wrong: [
        { value: P / 100, why: `That is the chance itself. |ψ|² is how much chance there would be on a whole ${unit}.`, mistake: "height-is-chance", work: [`${P} percent = ${num(P / 100)}`] },
        { value: P / w, why: `You used ${P} as if it were ${P} whole chances. ${P} percent is ${num(P / 100)}.`, mistake: "lost-factor", work: [`${P} / ${w} = ${num(P / w)}`] },
        { value: (P / 100) * w, why: "You multiplied by the width. That is the way from the height to the chance, and here you go back.", mistake: "upside-down", work: [`${num(P / 100)} × ${w} = ${num((P / 100) * w)}`] },
      ],
      typed: { unit: `for each ${unit}`, hint: "Height times width is the chance. Here the chance and the width are known." },
      solution: [`Height × width = chance, so height = chance / width.`, `${P} percent is ${num(P / 100)}, and the width is ${w} ${unit}.`, `${num(P / 100)} / ${w} = ${num(H)} for each ${unit}.`],
      sense: H > 1 ? "More than 1 is allowed here. It is a chance for each unit of length, and the strip is only a small part of that." : `If the wave stayed this high over a whole ${unit}, the chance there would be ${num(100 * H)} percent.`,
      proof: () => solve((h) => area(() => h, 0, w, 20) - P / 100, 0, 1000),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const P = r.pick([50, 60, 80, 90, 95]), w = r.pick(unit === "fm" ? [1.5, 2, 2.5, 4, 5] : [0.2, 0.25, 0.4, 0.5, 0.8, 2]), H = P / 100 / w;
      return {
        question: `${capital(thing)} is found with a chance of ${P} percent in a strip ${w} ${unit} wide, and it is equally likely everywhere in this strip. How long is the arrow ψ there? (Count it so that |ψ|² is the chance for each ${unit}.)`,
        right: { value: Math.sqrt(H), why: `|ψ|² = ${num(P / 100)} / ${w} = ${num(H)} for each ${unit}, and the arrow is the root of that, ${num(Math.sqrt(H))}.` },
        wrong: [
          { value: H, why: `${num(H)} is |ψ|², the square of the arrow's length. The root is still missing.`, mistake: "stopped-early", work: [`${num(P / 100)} / ${w} = ${num(H)}`] },
          { value: Math.sqrt(P / 100), why: "You took the root of the chance without asking how thin the strip is.", mistake: "height-is-chance", work: [`√${num(P / 100)} = ${num(Math.sqrt(P / 100))}`] },
          { value: Math.sqrt((P / 100) * w), why: "You multiplied by the width. A thinner strip needs a longer arrow, not a shorter one.", mistake: "upside-down", work: [`${num(P / 100)} × ${w} = ${num((P / 100) * w)}`, `√${num((P / 100) * w)} = ${num(Math.sqrt((P / 100) * w))}`] },
        ],
        typed: { unit: "", hint: "Height times width is the chance, and the height is the square of the arrow." },
        solution: [`The chance ${num(P / 100)} is spread evenly over ${w} ${unit}.`, `So |ψ|² = ${num(P / 100)} / ${w} = ${num(H)} for each ${unit}.`, `The length of the arrow is the root: √${num(H)} = ${num(Math.sqrt(H))}.`],
        sense: "Take a strip half as wide, and |ψ|² must double. The arrow then grows only by the root of 2.",
        proof: () => solve((a) => area(() => a * a, 0, w, 20) - P / 100, 0, 100),
      };
    }
    if (kind === 1) {
      const [a, b0] = r.pick(PARTS), b = b0 * r.sign(), H = round(a * a + b * b, 4), P = 100 * H * w;
      return {
        question: `For ${thing}, ψ at some place is the arrow ${a} ${plus(b)}i. (It is counted so that |ψ|² is the chance for each ${unit}.) What is the chance, in percent, to find it in a strip ${w} ${unit} wide there?`,
        right: { value: P, why: `|ψ|² = ${a}² + ${Math.abs(b)}² = ${num(H)}, and ${num(H)} × ${w} = ${num(H * w)}, which is ${num(P)} percent.` },
        wrong: [
          { value: 100 * (a + Math.abs(b)) ** 2 * w, why: "You added the two parts first. They stand at a right angle, so square each one and then add.", mistake: "not-squared", work: [`(${a} + ${Math.abs(b)})² = ${num((a + Math.abs(b)) ** 2)}`, `${num((a + Math.abs(b)) ** 2)} × ${w} = ${num((a + Math.abs(b)) ** 2 * w)}`] },
          { value: 100 * a * a * w, why: "You left out the part with the i. It belongs to the arrow just as much as the other one.", mistake: "one-part-only", work: [`${a}² × ${w} = ${num(a * a * w)}`] },
          { value: 100 * H, why: `That is the chance for a whole ${unit}. The strip is only ${w} ${unit} wide.`, mistake: "height-is-chance", work: [`${num(H)} is ${num(100 * H)} percent`] },
          { value: 100 * Math.sqrt(H) * w, why: "You used the length of the arrow. The chance goes with its square.", mistake: "not-squared", work: [`√${num(H)} = ${num(Math.sqrt(H))}`, `${num(Math.sqrt(H))} × ${w} = ${num(Math.sqrt(H) * w)}`] },
        ],
        typed: { unit: "%", hint: "Draw the arrow: so much across, so much up or down. How long is it? The square of that is what you need." },
        solution: [`The arrow goes ${a} across and ${Math.abs(b)} ${b < 0 ? "down" : "up"}. By Pythagoras the square of its length is ${a}² + ${Math.abs(b)}² = ${num(H)}.`, `That is the chance for each ${unit}.`, `The strip holds ${num(H)} × ${w} = ${num(H * w)}, or ${num(P)} percent.`],
        sense: b < 0 ? "The minus sign says which way the arrow points. For the chance it makes no difference." : "Turn the arrow, and its two parts change. Its length does not, and so the chance stays the same.",
        // Another way: turn the arrow until it lies along the first axis, then only one part is left.
        proof: () => { const t = Math.atan2(b, a), flat = a * Math.cos(t) + b * Math.sin(t); return 100 * flat * flat * w; },
      };
    }
    if (kind === 2) {
      const d = r.pick([0.1, 0.2, 0.25, 0.5]), all = 1 / d, h1 = round(all * r.pick([0.1, 0.15, 0.2, 0.25, 0.3]), 3), h2 = round(all * r.pick([0.2, 0.3, 0.35, 0.4, 0.45]), 3), rest = 1 - (h1 + h2) * d, h3 = rest / d;
      if (h3 < 0.05 * all || unit === "fm") return null;
      return {
        question: `${capital(thing)} is surely in one of three strips side by side, each ${d} ${unit} wide. In the first |ψ|² is about ${num(h1)} for each ${unit}, in the second about ${num(h2)}. How large is it in the third?`,
        right: { value: h3, why: `All strips together hold the chance 1. The first two hold ${num(h1 * d)} + ${num(h2 * d)} = ${num((h1 + h2) * d)}, so ${num(rest)} is left, and ${num(rest)} / ${d} = ${num(h3)}.` },
        wrong: [
          { value: rest, why: `${num(rest)} is the chance that is left for the third strip. Its height is that chance divided by the width.`, mistake: "stopped-early", work: [`1 − ${num((h1 + h2) * d)} = ${num(rest)}`] },
          { value: Math.abs(1 - h1 - h2), why: "You let the heights add up to 1. It is the chances that do, height times width.", mistake: "height-is-chance", work: [`1 and ${num(h1 + h2)} differ by ${num(Math.abs(1 - h1 - h2))}`] },
          { value: (h1 + h2) / 2, why: "You took the average of the first two. Nothing says that the wave must be like that. What is sure is that the chances add up to 1.", mistake: "one-part-only", work: [`(${num(h1)} + ${num(h2)}) / 2 = ${num((h1 + h2) / 2)}`] },
        ],
        typed: { unit: `for each ${unit}`, hint: "The particle must be somewhere. What do the three chances add up to, and what is the chance of one strip?" },
        solution: [`First strip: ${num(h1)} × ${d} = ${num(h1 * d)}. Second strip: ${num(h2)} × ${d} = ${num(h2 * d)}.`, `It must be somewhere, so the three chances add up to 1. What is left for the third is 1 − ${num(h1 * d)} − ${num(h2 * d)} = ${num(rest)}.`, `Its height is ${num(rest)} / ${d} = ${num(h3)} for each ${unit}.`],
        sense: `The three heights add up to ${num(all)}, not to 1, because each strip is only ${d} ${unit} wide.`,
        proof: () => solve((h) => area((x) => (x < d ? h1 : x < 2 * d ? h2 : h), 0, 3 * d, 300) - 1, 0, 100),
      };
    }
    const a = r.int(1, 6), c = r.int(1, 9), q = r.pick([1, 1, 2, 3, 0.5]), A = r.pick([1, 1, 2, 0.5]), f = q * a * a + c;
    const rule = `${q === 1 ? "" : num(q)} x² + ${c}`.trim();
    return {
      question: `A very thin spike stands at x = ${a}. Its area is ${A}. You multiply it at every place by f(x) = ${rule} and add up all the strips. What is the sum?`,
      right: { value: A * f, why: `Only at x = ${a} is the spike not zero. There f is ${num(f)}, and the area of the spike is ${A}: ${num(f)} × ${A} = ${num(A * f)}.` },
      wrong: [
        { value: A, why: "That is the area of the spike alone. You also multiplied it by f, which has a value where the spike stands.", mistake: "one-part-only", work: [`area of the spike = ${A}`] },
        { value: A * c, why: `You took f at x = 0. The spike stands at x = ${a}, so f(${a}) counts.`, mistake: "one-part-only", work: [`f(0) = ${c}`, `${c} × ${A} = ${num(A * c)}`] },
        { value: A * (q * a + c), why: `The square got lost. In f the ${a} has to be squared first.`, mistake: "lost-square", work: [`${q === 1 ? "" : `${num(q)} × `}${a} + ${c} = ${num(q * a + c)}`] },
        { value: a * A, why: `${a} is the place of the spike. What is asked is how large f is there, times the area.`, mistake: "stopped-early", work: [`${a} × ${A} = ${num(a * A)}`] },
      ],
      typed: { unit: "", hint: "Where the spike is zero, the strips give nothing. How large is f in the only place that is left?" },
      solution: ["In every strip away from the spike you add zero.", `In the spike x is as good as ${a}, so f is as good as f(${a}) = ${q === 1 ? "" : `${num(q)} × `}${a * a} + ${c} = ${num(f)}, the same for the whole spike.`, `Take that number out in front. What is left is the area of the spike, ${A}.`, `${num(f)} × ${A} = ${num(A * f)}.`],
      sense: "It does not matter how thin the spike is. Make it half as wide and twice as high, and the sum stays.",
      proof: () => area((x) => (A / 0.001) * (q * x * x + c), a - 0.0005, a + 0.0005, 100),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const L = r.pick(unit === "fm" ? [4, 5, 6, 8, 10, 12] : unit === "nm" ? [0.5, 0.8, 1.2, 1.5, 2, 2.5, 4, 5] : [1.2, 1.5, 2, 4, 5, 8, 10, 20]), at = r.pick([0.5, 0.5, 0.25, 0.7]), ask = r.chance(0.5), top = 3 / L;
    return {
      question: `A rough model: ψ of ${thing} is a triangle. It is zero at the left wall, rises in a straight line to its top ${at === 0.5 ? "in the middle" : at < 0.5 ? "a quarter of the way along" : "seven tenths of the way along"}, and falls in a straight line to zero at the right wall, ${L} ${unit} from the left one. ${ask ? `How high must |ψ|² be at the top, for each ${unit}` : `How long is the arrow ψ at the top, counted so that |ψ|² is the chance for each ${unit}`}? (Along a straight ramp up from zero, the average of the square is a third of the square at the top.)`,
      right: { value: ask ? top : Math.sqrt(top), why: `The average of |ψ|² is a third of the top, and average × ${L} must be 1. So the top is 3 / ${L} = ${num(top)}${ask ? "" : `, and the arrow is √${num(top)} = ${num(Math.sqrt(top))}`}.` },
      wrong: ask ? [
        { value: 1 / L, why: "That would be right if |ψ|² were just as high everywhere. Here it is low near the walls, so it must be higher at the top.", mistake: "one-part-only", work: [`1 / ${L} = ${num(1 / L)}`] },
        { value: 2 / L, why: "You let |ψ|² be the triangle. But ψ is the triangle, and its square falls off faster.", mistake: "not-squared", work: ["the average of a triangle is half of its top", `2 / ${L} = ${num(2 / L)}`] },
        { value: Math.sqrt(top), why: "That is the length of the arrow. |ψ|² is asked.", mistake: "stopped-early", work: [`√${num(top)} = ${num(Math.sqrt(top))}`] },
        { value: 3 * L, why: "You multiplied by the length. In a longer box the chance is spread out more, so the top is lower.", mistake: "upside-down", work: [`3 × ${L} = ${num(3 * L)}`] },
      ] : [
        { value: top, why: "That is |ψ|² at the top. The arrow is the root of it.", mistake: "stopped-early", work: [`3 / ${L} = ${num(top)}`] },
        { value: 2 / L, why: "You added up the arrows until they made 1. It is their squares that have to make 1.", mistake: "not-squared", work: ["the average of a triangle is half of its top", `2 / ${L} = ${num(2 / L)}`] },
        { value: Math.sqrt(1 / L), why: "That would be right if the wave were just as high everywhere. Here it is low near the walls, so it must be higher at the top.", mistake: "one-part-only", work: [`√(1 / ${L}) = ${num(Math.sqrt(1 / L))}`] },
      ],
      typed: { unit: ask ? `for each ${unit}` : "", hint: "All strips together must hold the chance 1. So the average of |ψ|², times the whole length, is 1." },
      solution: ["The particle must be somewhere: the average of |ψ|², times the length, is 1.", "On both ramps the average of the square is a third of the square at the top. It does not matter how steep a ramp is.", `So top / 3 × ${L} = 1, and |ψ|² at the top is 3 / ${L} = ${num(top)} for each ${unit}.`, ...(ask ? [] : [`The arrow there is √${num(top)} = ${num(Math.sqrt(top))}.`])],
      sense: `Spread evenly, |ψ|² would be ${num(1 / L)} for each ${unit}. The top of a hill has to be higher than that.`,
      proof: () => { const shape = (x: number) => (x < at * L ? x / (at * L) : (L - x) / (L - at * L)), sum = area((x) => shape(x) ** 2, 0, L, 1000); return ask ? 1 / sum : 1 / Math.sqrt(sum); },
    };
  }
  if (kind === 1) {
    const [word, f] = r.pick([["a half", 0.5], ["a third", 1 / 3], ["a quarter", 0.25], ["0.7 times its length", 0.7], ["0.6 times its length", 0.6]] as const), d = r.pick([0.05, 0.1, 0.2, 0.25]), k = f > 0.5 ? r.int(1, 3) : r.int(1, 2), P = r.pick([4, 5, 8, 10, 12, 16, 20]), beyond = P * f ** (2 * k);
    if (beyond < 0.01) return null;
    return {
      question: `Outside a trap the arrow ψ of an electron dies away: with every ${d} nm it falls to ${word}. The chance to find the electron outside, on this side, is ${P} percent. What is the chance to find it more than ${num(k * d)} nm outside, in percent?`,
      right: { value: beyond, why: `After ${num(k * d)} nm the arrow is ${num(f ** k, 4)} of what it was, and |ψ|² is ${num(f ** (2 * k), 4)} of what it was. All that lies farther out is the same picture, only that much lower: ${num(beyond)} percent.` },
      wrong: [
        { value: P * f ** k, why: "You let the chance shrink like the arrow. It shrinks like the square of the arrow.", mistake: "not-squared", work: [`${P} × ${num(f ** k, 4)} = ${num(P * f ** k)}`] },
        { value: P * (1 - f ** (2 * k)), why: "That is the chance to be nearer than that. The part farther out is asked.", mistake: "stopped-early", work: [`${P} × (1 − ${num(f ** (2 * k), 4)}) = ${num(P * (1 - f ** (2 * k)))}`] },
        ...(k > 1 ? [{ value: P * f * f, why: `You went only the first ${d} nm. The arrow has shrunk ${k === 2 ? "twice" : "three times"} by then.`, mistake: "one-part-only", work: [`${P} × ${num(f, 4)}² = ${num(P * f * f)}`] }] : [{ value: P / 2, why: "You took half of the chance, as if the wave were just as high everywhere outside. It is highest at the wall.", mistake: "one-part-only", work: [`${P} / 2 = ${num(P / 2)}`] }]),
      ],
      typed: { unit: "%", hint: `How much of |ψ|² is left after ${num(k * d)} nm? The rest of the tail looks just like the whole tail, only lower.` },
      solution: [`After ${num(k * d)} nm the arrow has been multiplied ${k === 1 ? "once" : k === 2 ? "twice" : "three times"} by ${num(f, 4)}. It is ${num(f ** k, 4)} of what it was at the wall.`, `|ψ|² is the square of that, ${num(f ** (2 * k), 4)} of what it was.`, `From there on it dies away just as it did from the wall. So every strip of the far part is ${num(f ** (2 * k), 4)} times a strip of the whole tail.`, `The same holds for the sum of the strips: ${P} × ${num(f ** (2 * k), 4)} = ${num(beyond)} percent.`],
      sense: "A tail like this is soon over. That is why the electron is mostly found close to the trap.",
      proof: () => { const tail = (x: number) => Math.exp((2 * Math.log(f) * x) / d), far = -12 * (d / Math.log(f)); return (P * area(tail, k * d, far, 4000)) / area(tail, 0, far, 4000); },
    };
  }
  const n = r.int(1, 5), L = r.pick([0.2, 0.4, 0.5, 0.8, 1.2, 1.6, 2, 2.5, 4]), wide = 0.01;
  // The strip must be thin next to a loop, or the top of the loop is not flat over it.
  if ((n * wide) / L > 0.09) return null;
  return {
    question: `An electron is in state ${n} of a box ${L} nm long with very high walls, so ψ has ${n === 1 ? "one loop" : `${n} equal loops`}. What is the chance, in percent, to find it in a strip ${wide} nm wide at the top of ${n === 1 ? "the loop" : "one of the loops"}? (Over whole loops the average of the square is half of the square at the top.)`,
    right: { value: (100 * 2 * wide) / L, why: `The average of |ψ|² must be 1 / ${L} = ${num(1 / L)}, and the top is twice that, ${num(2 / L)}. Times ${wide} nm this is ${num((200 * wide) / L)} percent.` },
    wrong: [
      { value: (100 * wide) / L, why: "That would be right if the electron were equally likely everywhere. At the top of a loop it is twice as likely as on average.", mistake: "one-part-only", work: [`${wide} / ${L} = ${num(wide / L)}`] },
      ...(n > 1 ? [{ value: (200 * wide * n) / L, why: `You gave the whole chance to one loop. There are ${n} loops, and the chance 1 is for all of them together.`, mistake: "one-part-only", work: [`2 / ${num(L / n)} = ${num((2 * n) / L)}`, `${num((2 * n) / L)} × ${wide} = ${num((2 * n * wide) / L)}`] }] : []),
      { value: 200 / L, why: `${num(2 / L)} is |ψ|² at the top, for each nanometer. The strip is only ${wide} nm wide.`, mistake: "height-is-chance", work: [`2 / ${L} = ${num(2 / L)}`] },
      { value: 100 * wide * Math.sqrt(2 / L), why: "You used the arrow at the top. The chance goes with its square.", mistake: "not-squared", work: [`√${num(2 / L)} = ${num(Math.sqrt(2 / L))}`, `${num(Math.sqrt(2 / L))} × ${wide} = ${num(wide * Math.sqrt(2 / L))}`] },
    ],
    typed: { unit: "%", hint: "First: how high must |ψ|² be on average, so that the whole box holds the chance 1? Then: how high is it at the top?" },
    solution: [`The whole box holds the chance 1. So the average of |ψ|² is 1 / ${L} = ${num(1 / L)} for each nm.`, `At the top of a loop it is twice the average: ${num(2 / L)} for each nm.${n > 1 ? " How many loops there are makes no difference." : ""}`, `The strip is ${wide} nm wide: ${num(2 / L)} × ${wide} = ${num((2 * wide) / L)}, or ${num((200 * wide) / L)} percent.`],
    sense: `A strip of ${wide} nm is ${num((100 * wide) / L)} percent of the box. At a top you find the electron more often than that.`,
    proof: () => { const wave = (x: number) => Math.sin((n * Math.PI * x) / L) ** 2, top = L / (2 * n); return (100 * area(wave, top - wide / 2, top + wide / 2, 50)) / area(wave, 0, L, 1000); },
  };
};

const chanceStrip: Idea = {
  id: "chance-strip", name: "A chance needs a width",
  spot: "|ψ|² or the arrow ψ is given at a place, and you want a chance. Or the other way: a chance and a width are given, and you want the height.",
  teach: [
    "A baker spreads 60 raisins along a loaf 30 cm long, and somebody asks: how many raisins are at 12 cm? There is no good answer. Ask how many there are between 12 and 13 cm, and there is one: about 2. So for something that is spread out along a line you never say how much is at a point. You say how much there is for each centimeter, and then how many centimeters you mean.",
    "|ψ|² is just that: so much chance for each nanometer. Take 0.4 for each nanometer and a strip 0.05 nm wide, and the chance is 0.4 × 0.05 = 0.02. Half the strip, half the chance.",
    "Now push all the raisins into the first half centimeter. There it is 120 raisins for each centimeter, though there are only 60. In the same way |ψ|² can be 10 or 1,000. That is no chance above 1. It says that the electron is held in a very small place.",
    "What is fixed is the sum. All strips together hold the chance 1, because the electron is somewhere. And do not forget the square: ψ itself is an arrow, and only the square of its length counts.",
  ],
  see: {
    demo: { plot: "twobells" },
    guess: "The curve for the place shows the chance for each unit of length. Make the lump narrow, with a spread of 0.3. Can the top of the curve rise above 1? And if it does, is something wrong with the chances?",
    saw: "At a spread of 0.3 the top stands at about 1.33. Nothing is wrong, because the curve is also narrow there, and the area under it is still 1. Set the spread to 2, and the top sinks to 0.2 while the curve gets wide. Height and width change, the area stays.",
  },
  plan: [
    "Is the number an arrow or already a square? An arrow has to be squared first.",
    "Say the unit aloud: so much chance for each nanometer.",
    "Multiply by the width of the strip. For several strips, or a changing height, add up strip by strip.",
    "If the height itself is asked, use that all strips together hold the chance 1.",
  ],
  say: {
    ask: "A friend sees a graph of |ψ|² that goes up to 5 and says: \"That must be wrong. A chance cannot be more than 1.\" What do you say?",
    points: ["The height is not a chance but a chance for each nanometer", "You have to multiply it by the width of a strip", "A narrow lump must be high so that the whole area is 1", "The area is what may never be more than 1"],
    model: "The height is not the chance. It is the chance for each nanometer, and to get a chance I must multiply it by a width. If the electron is held in a strip of 0.2 nm, then 5 for each nanometer times 0.2 nm makes exactly 1. A narrow lump has to be high. What can never be more than 1 is the area under the curve.",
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
        question: `No force acts on ${who}, and its energy is definite. At one place its wave has the height ${h}, and the curvature there is ${num(bend)} for each ${len}². For it ħ²/2m is ${k} ${unit} ${len}². What is its energy, in ${unit}?`,
        right: { value: E, why: `E = −(ħ²/2m) × curvature ÷ height. The two minus signs cancel: ${k} × ${num(-bend)} / ${h} = ${num(E)} ${unit}.` },
        wrong: [
          { value: -k * bend, why: `You left out the height. What counts is how strongly the wave bends for its height, and here the height is ${h}.`, mistake: "one-part-only", work: [`${k} × ${num(-bend)} = ${num(-k * bend)}`] },
          { value: -k * bend * h, why: "You multiplied by the height. A low wave with the same bend is bent more strongly for its height, so its energy is larger.", mistake: "upside-down", work: [`${k} × ${num(-bend)} × ${h} = ${num(-k * bend * h)}`] },
          { value: -bend / h, why: "That is the bend compared with the height. It becomes an energy only with ħ²/2m in front.", mistake: "stopped-early", work: [`${num(-bend)} / ${h} = ${num(-bend / h)}`] },
          { value: -E, why: "One minus sign got lost. The law has one in front, and the curvature of a hill brings the other.", mistake: "lost-minus", work: [`${k} × (${num(bend)}) / ${h} = ${num(-E)}`] },
        ],
        typed: { unit, hint: "Energy is −(ħ²/2m) × curvature ÷ height. Watch the two minus signs." },
        solution: [`In a state of definite energy E × height = −(ħ²/2m) × curvature.`, `The curvature is below zero, as on a hill, so the right side is ${k} × ${num(-bend)} = ${num(-k * bend)}, above zero.`, `Divide by the height: E = ${num(-k * bend)} / ${h} = ${num(E)} ${unit}.`],
        sense: "The energy of motion of a wave that swings must come out above zero. It does.",
        // Another way: a wave of this height and bend, h cos(q x), whose arrow turns q for each unit of length.
        proof: () => { const q = solve((x) => slope((y) => slope((z) => h * Math.cos(x * z), y, 1e-3), 0, 1e-3) - bend, 0, 50); return k * q * q; },
      };
    }
    const b = r.pick([0.1, 0.2, 0.25, 0.5, 2]), h = flipped(r.pick(NEIGHBORS), r.chance(0.35)), [l, m, rt] = r.chance(0.5) ? h : [h[2], h[1], h[0]] as const, bracket = round(l + rt - 2 * m, 5), bend = bracket / b ** 2;
    if (Math.abs(bend) < 0.005) return null;
    const near = round(rt - m, 5), hill = bend < 0, unit = r.pick(["nm", "nm", "cm"] as const), wire = r.chance(0.5);
    const story = unit === "nm" ? "A wave has" : wire ? "A bent wire lies on squared paper and has" : "Small ripples run over a pond. At one moment the water has";
    return {
      question: `${story} the heights ${num(l)}, ${num(m)} and ${num(rt)} at three points ${b} ${unit} apart. What is the curvature at the middle one, for each ${unit}²${unit === "nm" ? "" : ` (heights in ${unit} too)`}?`,
      right: { text: num(bend), value: bend, why: `Left plus right minus twice the middle is ${num(bracket)}. Divided by ${b}² = ${num(b * b)} that is ${num(bend)}.` },
      wrong: [
        { text: num(bracket), value: bracket, why: `That is the bracket alone. The points are ${b} ${unit} apart, and that decides how sharp the bend is.`, mistake: "one-part-only", work: [`${num(l)} + ${inBrackets(rt)} − 2 × ${inBrackets(m)} = ${num(bracket)}`] },
        { text: num(-bend), value: -bend, why: `The sign is turned around. The middle point is ${hill ? "higher" : "lower"} than the line between its neighbors, so this is ${hill ? "a hill, and the bend is below zero" : "a valley, and the bend is above zero"}.`, mistake: "lost-minus", work: [`2 × ${inBrackets(m)} − ${inBrackets(l)} − ${inBrackets(rt)} = ${num(-bracket)}`, `${num(-bracket)} / ${num(b * b)} = ${num(-bend)}`] },
        { text: num(bracket / b), value: bracket / b, why: "You divided by the distance only once. That is a change of slope, not yet how fast the slope changes along the line.", mistake: "lost-square", work: [`${num(bracket)} / ${b} = ${num(bracket / b)}`] },
        { text: num(near / b), value: near / b, why: "That is the slope on the right side. The bend is about how the slope changes from the left side to the right side.", mistake: "slope-for-bend", work: [`(${num(rt)} − ${inBrackets(m)}) / ${b} = ${num(near / b)}`] },
      ],
      solution: [
        `The bracket is left plus right minus twice the middle: ${num(l)} ${plus(rt)} ${plus(-2 * m)} = ${num(bracket)}.`,
        `The points are ${b} ${unit} apart. Divide by that distance twice: ${num(bracket)} / ${num(b * b)} = ${num(bend)}.`,
        `The sign is right: the middle lies ${hill ? "above" : "below"} the line between its neighbors, so it is ${hill ? "a hill" : "a valley"}.`,
      ],
      sense: `Halfway between the neighbors the height would be ${num((l + rt) / 2)}. The middle point is at ${num(m)}, ${hill ? "higher" : "lower"} than that.`,
      proof: () => parabolaBend(l, m, rt, b),
    };
  }
  if (level === 2) {
    if (r.chance(0.35)) {
      const [who, k, unit] = r.pick(BENDERS.filter((x) => x[1] < 1)), wave = r.pick(k > 0.5 ? [5, 8, 10, 12, 20] : [0.3, 0.4, 0.5, 0.8, 1, 1.2, 2]), q = (2 * Math.PI) / wave, E = k * q * q;
      return {
        question: `The wave of ${who} repeats every ${wave} nm. No force acts, and ħ²/2m is ${k} ${unit} nm² for it. What is its energy, in ${unit}?`,
        right: { value: E, why: `The arrow turns 2π / ${wave} = ${num(q, 4)} for each nm. The bend is −${num(q, 4)}² = −${num(q * q, 4)} times the height, so E = ${k} × ${num(q * q, 4)} = ${num(E)} ${unit}.` },
        wrong: [
          { value: k / wave ** 2, why: "You took 1 divided by the wavelength. That counts whole turns. The wave number counts radians, 2π for each turn.", mistake: "lost-factor", work: [`1 / ${wave} = ${num(1 / wave)}`, `${k} × ${num(1 / wave)}² = ${num(k / wave ** 2)}`] },
          { value: k * q, why: "The wave number has to be squared. The bend is the slope of the slope, and each of the two brings a factor k.", mistake: "lost-square", work: [`${k} × ${num(q, 4)} = ${num(k * q)}`] },
          { value: q * q, why: "That is k², the bend compared with the height. It becomes an energy with ħ²/2m in front.", mistake: "stopped-early", work: [`${num(q, 4)}² = ${num(q * q, 4)}`] },
          { value: k * (Math.PI / wave) ** 2, why: "You let the arrow make only half a turn in one wavelength. In a whole wave it turns once around, 2π.", mistake: "lost-factor", work: [`π / ${wave} = ${num(Math.PI / wave, 4)}`, `${k} × ${num(Math.PI / wave, 4)}² = ${num(k * (Math.PI / wave) ** 2)}`] },
        ],
        typed: { unit, hint: "How many radians does the arrow turn for each nm? The curvature of such a ripple is −k² times its height." },
        solution: [`In one wavelength the arrow turns once around, which is 2π radians. So k = 2π / ${wave} = ${num(q, 4)} for each nm.`, `The curvature of a ripple is −k² × height, and k² = ${num(q * q, 4)}.`, `E = −(ħ²/2m) × curvature ÷ height = ${k} × ${num(q * q, 4)} = ${num(E)} ${unit}.`],
        sense: "The height of the wave drops out. A strong wave and a weak one of the same length have the same energy.",
        proof: () => { const f = (x: number) => Math.cos((2 * Math.PI * x) / wave), b = wave / 1000; return onTheRow(f(-b), f(0), f(b), b, k); },
      };
    }
    const [who, k, unit, , gaps] = r.pick(BENDERS), h = flipped(r.pick(NEIGHBORS), r.chance(0.3)), [l, m, rt] = r.chance(0.5) ? h : [h[2], h[1], h[0]] as const, b = r.pick(gaps as readonly number[]), bracket = round(l + rt - 2 * m, 5), bend = bracket / b ** 2, E = (-k * bend) / m;
    return {
      question: `The energy of ${who} is definite, and no force acts on it. At three points ${b} nm apart its wave has the heights ${num(l)}, ${num(m)} and ${num(rt)}. ħ²/2m is ${k} ${unit} nm² for it. What is its energy, in ${unit}?`,
      right: { value: E, why: `The curvature is ${num(bracket)} / ${written(b * b)} = ${num(bend)}. Then E = −${k} × ${inBrackets(bend)} / ${inBrackets(m)} = ${num(E)} ${unit}.` },
      wrong: [
        { value: (-k * bracket) / m, why: `You left out the distance between the points. The same heights ${b} nm apart are ${b < 1 ? "a much sharper" : "another"} bend than at 1 nm.`, mistake: "one-part-only", work: [`bracket = ${num(bracket)}`, `${k} × ${num(Math.abs(bracket))} / ${num(Math.abs(m))} = ${num((-k * bracket) / m)}`] },
        { value: Math.abs(k * bend), why: `The height is missing. The bend has to be compared with the height ${num(m)} of the wave.`, mistake: "one-part-only", work: [`${k} × ${num(Math.abs(bend))} = ${num(Math.abs(k * bend))}`] },
        { value: (-k * bracket) / b / m, why: "You divided by the distance only once. It has to go in squared.", mistake: "lost-square", work: [`${num(bracket)} / ${b} = ${num(bracket / b)}`, `${k} × ${num(Math.abs(bracket / b))} / ${num(Math.abs(m))} = ${num((-k * bracket) / b / m)}`] },
        { value: -E, why: "One minus sign got lost. The law has one in front, and the bend toward the zero line brings the other.", mistake: "lost-minus", work: [`${k} × ${inBrackets(bend)} / ${inBrackets(m)} = ${num(-E)}`] },
      ],
      typed: { unit, hint: "First the bracket, left plus right minus twice the middle. Divide it by the distance squared, then by the height in the middle." },
      solution: [
        `Bracket: ${num(l)} ${plus(rt)} ${plus(-2 * m)} = ${num(bracket)}.`,
        `Curvature: ${num(bracket)} / ${b}² = ${num(bracket)} / ${written(b * b)} = ${num(bend)} for each nm².`,
        `Compared with the height: ${num(bend)} / ${inBrackets(m)} = ${num(bend / m, 4)}.`,
        `E = −(ħ²/2m) × that = ${k} × ${num(-bend / m, 4)} = ${num(E)} ${unit}.`,
      ],
      sense: m < 0 ? "The wave lies below the zero line here and bends up. Bend and height have opposite signs again, so the energy is above zero." : "The wave bends toward the zero line, as it must where there is energy of motion.",
      proof: () => onTheRow(l, m, rt, b, k),
    };
  }
  // Level 3: a potential energy comes in. Either the whole energy is asked, or the next height of the wave.
  if (r.chance(0.5)) {
    const b = r.pick([0.05, 0.1, 0.2]), away = r.chance(0.35), V = r.pick([-6, -5, -3, -2, -1.5, 1, 1.5, 2, 3, 4, 5, 8]);
    const [l, m, rt] = away ? r.pick([[0.32, 0.4, 0.52], [0.5, 0.4, 0.34], [0.23, 0.2, 0.22], [0.11, 0.1, 0.12], [0.64, 0.5, 0.42], [0.55, 0.6, 0.71]] as const) : r.pick(NEIGHBORS), bracket = round(l + rt - 2 * m, 5), bend = bracket / b ** 2, motion = (-K * bend) / m, E = V + motion;
    if (Math.abs(motion) > 12 || Math.abs(motion) < 0.05 || Math.abs(E) < 0.1) return null;
    return {
      question: `At a certain place an electron has the potential energy ${num(V)} eV. Around it, at three points ${b} nm apart, its wave has the heights ${num(l)}, ${num(m)} and ${num(rt)}. ħ²/2m is ${K} eV nm². What is its whole energy E?`,
      right: { text: `${num(E, 4)} eV`, value: E, why: `The bend gives ${num(motion, 4)} eV for the motion term, and the potential energy adds ${num(V)} eV. Together E = ${num(E, 4)} eV.` },
      wrong: [
        { text: `${num(motion, 4)} eV`, value: motion, why: `That is only the term from the bend. The electron also has the potential energy ${num(V)} eV here.`, mistake: "one-part-only", work: [`−${K} × ${inBrackets(bend)} / ${m} = ${num(motion, 4)}`] },
        { text: `${num(V - motion, 4)} eV`, value: V - motion, why: away ? "Here the wave bends away from the line. Bend and height have the same sign, so the term from the bend is below zero." : "The bend of a hill is below zero, and there is a minus in front. So the term comes out above zero and has to be added.", mistake: "lost-minus", work: [`${num(V)} ${plus(-motion, 4)} = ${num(V - motion, 4)}`] },
        { text: `${num(V - (K * bracket) / m, 4)} eV`, value: V - (K * bracket) / m, why: `You left out the distance of ${b} nm between the points. The bend is much stronger than the bracket alone says.`, mistake: "one-part-only", work: [`−${K} × ${inBrackets(bracket)} / ${m} = ${num((-K * bracket) / m, 4)}`, `${num(V)} ${plus((-K * bracket) / m, 4)} = ${num(V - (K * bracket) / m, 4)}`] },
      ],
      solution: [
        `The whole equation for a definite energy: E ψ = −(ħ²/2m) × curvature + V ψ. Divide by ψ: E = V − (ħ²/2m) × curvature ÷ height.`,
        `Curvature: (${l} + ${rt} − 2 × ${m}) / ${b}² = ${num(bracket)} / ${num(b * b)} = ${num(bend)} for each nm².`,
        `Term from the bend: −${K} × ${inBrackets(bend)} / ${m} = ${num(motion, 4)} eV.`,
        `E = ${num(V)} ${plus(motion, 4)} = ${num(E, 4)} eV.`,
      ],
      sense: away ? "The wave bends away from the zero line. So E must lie below V, and a ball could not be here at all. The result says the same." : "The wave bends toward the zero line, so E must lie above V. It does.",
      proof: () => V + onTheRow(l, m, rt, b, K),
    };
  }
  const b = r.pick([0.05, 0.1]), E = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), V = r.pick([0, 0, 0.5, 1, 4, 5, 6, 7]), m = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, -0.4, -0.5]), step = r.pick([0.02, 0.04, 0.05, 0.08, 0.1, -0.02, -0.04, -0.05, -0.08]);
  const l = round(m - step, 3), bend = (-(E - V) / K) * m, thousandths = (x: number) => Math.round(1000 * x) / 1000, change = thousandths(b * b * bend), straight = thousandths(2 * m - l), next = thousandths(straight + change);
  if (E === V || Math.abs(change) < 0.02 || Math.abs(next) < 0.06 || Math.abs(next) > 1.6 || Math.abs(change) > 0.7) return null;
  return {
    question: `You draw the wave of an electron with E = ${E} eV point by point, from left to right, at points ${b} nm apart. The last two heights are ${num(l)} and ${num(m)}. At the second of them V is ${V} eV. (ħ²/2m is ${K} eV nm².) How high is the next point?`,
    right: { text: num(next), value: next, why: `Straight on it would be ${num(straight)}. The rule bends the curve by ${b}² × ${bend < 0 ? `(${num(bend, 4)})` : num(bend, 4)} = ${num(change)}, which makes ${num(next)}.` },
    wrong: [
      { text: num(straight), value: straight, why: "You went straight on. That would be right only where E equals V, for there the curve does not bend.", mistake: "slope-for-bend", work: [`2 × ${inBrackets(m)} − ${inBrackets(l)} = ${num(straight)}`] },
      { text: num(straight - change), value: straight - change, why: E > V ? "The curve bent the wrong way. Where E is above V it bends toward the zero line." : "The curve bent the wrong way. Where E is below V it bends away from the zero line.", mistake: "lost-minus", work: [`${num(straight)} ${plus(-change)} = ${num(straight - change)}`] },
      { text: num(m + change), value: m + change, why: `You forgot that the curve was already ${step > 0 ? "rising" : "falling"}. From the first point to the second it went ${step > 0 ? "up" : "down"} by ${num(Math.abs(step))}, and it goes on with that.`, mistake: "one-part-only", work: [`${num(m)} ${plus(change)} = ${num(m + change)}`] },
    ],
    solution: [
      `The rule for drawing: curvature = −(2m/ħ²)(E − V) × height. Here E − V = ${num(E - V)} eV.`,
      `Curvature = −${inBrackets(E - V)} / ${K} × ${inBrackets(m)} = ${num(bend, 4)} for each nm².`,
      `The bracket, left + right − 2 × middle, is the curvature times ${b}²: ${num(bend, 4)} × ${num(b * b)} = ${num(change)}.`,
      `So the next height is 2 × ${inBrackets(m)} − ${inBrackets(l)} ${plus(change)} = ${num(next)}.`,
    ],
    sense: E > V ? `E is above V, so the curve must end up closer to the zero line than straight on, at ${num(straight)}. It does.` : `E is below V, so the curve must end up farther from the zero line than straight on, at ${num(straight)}. It does.`,
    proof: () => solve((y) => V + onTheRow(l, m, y, b, K) - E, -5, 5),
  };
};

const bendEnergy: Idea = {
  id: "bend-energy", name: "Energy from the bend",
  spot: "The heights of a wave at three neighboring points are given, or its curvature, or its wavelength, and an energy is asked. Or you draw the wave on, point by point.",
  teach: [
    "Compare yourself with the average of your two neighbors. They stand at 4 and 6, so the average is 5. If you are at 5 as well, all three are on one straight line, and there is no bend. If you are at 7, you stick out by 2. Left + right − 2 × middle is 10 − 14 = −4, just twice as much as you stick out, with a minus for sticking out upward.",
    "How sharp is the bend? That depends on how close the neighbors are. A bump of 7 between 4 and 6 is gentle if they stand a kilometer apart, and a spike if they stand a hand's width apart. So divide by the distance twice, once for the slopes and once more for how fast the slopes change.",
    "Schrödinger's equation reads the energy of motion off that number: E = −(ħ²/2m) × curvature ÷ height. Dividing by the height is only fair. A wave twice as high bends twice as much everywhere, and it is still the same wave with the same energy.",
    "If there is potential energy as well, add it: E = V − (ħ²/2m) × curvature ÷ height. Turned around, the same line becomes a rule for drawing. E and V tell you how much to bend, and so where the next point goes.",
  ],
  see: {
    demo: { plot: "finegrid" },
    guess: "Here the energy of a ripple is read off three neighboring points, in a row that can be coarse or fine. For k = 3 the true value is 9. Set the distance between neighbors to 0.75. Will the row say 9, more, or less?",
    saw: "It says 5.79. With neighbors that far apart you step right over the top of the hill and see too little of the bend. At 0.3 it is 8.41, and at 0.05 it is 8.98. So the three points must be close together compared with the wave, and then the row no longer matters.",
  },
  plan: [
    "Work out the bracket: left + right − 2 × middle.",
    "Divide by the distance between the points twice. That is the curvature.",
    "Divide by the height in the middle and multiply by −ħ²/2m.",
    "Add the potential energy V if there is any.",
    "Check the sign: bending toward the zero line means E is above V.",
  ],
  say: {
    ask: "Why does a wave with many short ripples have more energy than one with a few long ones?",
    points: ["Energy of motion is read off the bend", "A short ripple of the same height has to turn around more sharply", "Half the wavelength means four times the bend", "So it means four times the energy"],
    model: "The energy of motion is how strongly the wave bends for its height. A short ripple goes up and down on a much shorter way, so it must turn around more sharply. If the ripple is half as long, the slopes are twice as steep, and they change over half the way. That makes four times the bend, and four times the energy.",
  },
  step: "Read the energy off the bend",
  before: { lesson: "crystal-electrons", what: "the law for an electron that hops along a row of atoms" },
  make: bendProblems,
};

// ---------- Turned, not shrunk ----------

const arrowTurns: Idea = {
  id: "arrow-turns", name: "The i turns the arrows", concept: true,
  spot: "The question asks what time does to a quantum wave: whether it fades, spreads, stands still or swings, or how it differs from heat.",
  teach: [
    "Hold a pencil at its lower end and let somebody push its tip. A push along the pencil, toward your hand, tries to make it shorter. A push from the side does not. It turns the pencil. And if the push always comes from the side, however the pencil stands, the tip goes around in a circle.",
    "Heat is the first kind of push. A bump takes away a part of its own height, 1 becomes 0.9, then 0.81, then 0.73, and soon nothing is left. In Schrödinger's equation there is an i, and multiplying by i is a quarter turn. So the bump pushes its own arrow from the side. The arrow turns, and its length stays 1.",
    "It has to be so. The square of the length is a chance, and all chances together must stay 1. If ripples faded, electrons would slowly vanish from the world.",
    "Can anything change, then? Yes, when several ripples lie on top of each other. Short ripples turn faster than long ones, so they get out of step. Where they agreed before, they now cancel, and somewhere else they agree. That is how a lump moves, spreads or swings. No ripple in it has faded.",
  ],
  see: {
    demo: { plot: "packetrun" },
    guess: "Set the width at the start to 0.5 and look at the smooth curve over the wave, the length of the arrow. At time 0 its top stands at 1. Then set the time to 2. The top gets much lower. Has a part of the wave faded away?",
    saw: "The top falls from 1 to about 0.49, and the width grows from 0.5 to about 2.1. Now square the height, since that is the chance: about 0.24. Height squared times width was 1 × 0.5 at the start, and now it is 0.24 × 2.1, which is 0.5 again. Nothing has faded. It is only spread over more places.",
  },
  plan: [
    "Is it one even ripple, or one state of definite energy? Then all arrows turn together, and no chance changes.",
    "Is it a mixture? Then its parts turn at different rates, and the chances can move around.",
    "Each part keeps its length. Shorter ripples turn faster, with the square of k.",
    "Check that all the chances still add up to 1.",
  ],
  say: {
    ask: "A drop of ink in water spreads, and a lump of a quantum wave spreads too. Is it the same thing?",
    points: ["Both get wider and lower", "In the ink every ripple fades, and the fine ones go first", "In the quantum wave no ripple fades. They run at different speeds and get out of step", "The ink could never come together again, but the quantum wave could"],
    model: "It looks alike, but it is not the same. In the ink all bumps are leveled out, the small ones first, and what is gone is gone. In the quantum wave every ripple keeps its full strength. They only run at different speeds, so after a while they do not meet in one place any more. Turn all of them around, and the lump would come together again.",
  },
  step: "Like heat, with one letter changed",
  before: { lesson: "diffusion", what: "how a smell or heat spreads, and why bumps are leveled out" },
  make: fromCases({
    1: [
      (r) => {
        const minus = r.chance(0.5), times = minus ? "−i" : "i", way = minus ? "clockwise" : "counterclockwise", other = minus ? "counterclockwise" : "clockwise";
        return {
          question: `Again and again an arrow gets a very small change, and this change is always a tiny piece of the arrow itself, times ${times}. (Multiplying by i is a quarter turn counterclockwise.) What becomes of the arrow?`,
          right: [`It goes around ${way} and keeps its length`, `Times ${times} the change stands at a right angle to the arrow, whichever way the arrow points. Such a push only takes it around.`],
          wrong: [["It gets shorter and shorter and keeps its direction", "For that the change would have to point back along the arrow. That is times −1, without the i.", "fades-like-heat"], [`It goes around ${other} and keeps its length`, `It does go around, but the other way. Times ${times} is a quarter turn ${way}.`, "lost-minus"]],
          solution: ["Draw the arrow pointing to the right, and put the small change at its tip.", `Times ${times} the change points straight ${minus ? "down" : "up"}, at a right angle to the arrow. So the tip moves sideways.`, `Now the arrow points a little ${minus ? "down" : "up"}, and the next change is again at a right angle to it. Step by step the tip goes along a circle, ${way}.`],
          sense: minus ? "Schrödinger's equation turns the arrow of a state with energy above zero just this way." : "All points of a circle are equally far from the middle, so the length stays.",
          because: "Use Pythagoras: a side step d makes the square of the length larger by d² only. Cut the step into a thousand pieces, and the sum of those squares is a thousand times smaller. In the end nothing of it is left.",
        };
      },
      (r) => {
        const [what, wave] = r.pick([["An electron", "1 nm"], ["A neutron", "0.2 nm"], ["A helium atom", "0.1 nm"], ["An electron", "5 nm"]] as const), time = r.pick(["an hour", "a year", "a million years"]);
        return {
          question: `${what} in empty space has a wave that is one even ripple, with a wavelength of ${wave}, everywhere just as strong. Nothing touches it. What is left of the ripple after ${time}?`,
          right: ["All of it. Its arrows have only turned", "With the i in the law the bend turns each arrow and does not shorten it."],
          wrong: [["Less than at the start, because the hills sink and the valleys fill up", "That is what heat does. There the bend works along the height itself. Here the i makes it work sideways.", "fades-like-heat"], ["Less, unless something keeps on driving it", "No drive is needed. Nothing in the law takes anything away from an even ripple.", "outside-cause"]],
          solution: ["At each point the change is set by the bend, and for an even ripple the bend is −k² times the arrow itself.", "The i in the law turns that by a quarter, so the change stands at a right angle to the arrow.", "Each arrow turns, all at the same rate, and none gets shorter."],
          sense: "If it faded, the chance to find the particle anywhere would sink, and it would be gone.",
          because: "The energy of the ripple is definite and nobody takes any of it. A weaker or flatter ripple could not hold the same particle with the same energy.",
        };
      },
      (r) => {
        const [who, where] = r.pick([["An electron", "a long molecule"], ["A neutron", "a trap"], ["A cold atom", "a trap made of light"], ["An electron", "a box with high walls"]] as const), later = r.pick(["a minute", "a day", "a hundred years"]);
        return {
          question: `${who} is locked in ${where}, and nobody disturbs it. You add up |ψ|² × width over all strips, now and again ${later} later. What do you get?`,
          right: ["1 both times", "The particle is somewhere now, and it is somewhere later. The arrows turn, and none of the whole gets lost."],
          wrong: [["1 now, and a little less later", "Then the particle would have vanished in part. Waves on a pond lose energy to the water around them. This wave has nothing to lose.", "fades-like-heat"], ["It depends on how fast the particle runs around", "Running around moves chance from one strip to another. The sum over all strips does not notice.", "little-ball"]],
          solution: ["Each strip gives the chance to be found there.", "All strips together give the chance to be found anywhere, and that is 1 for something that exists.", `The law only turns arrows and moves chance from strip to strip, so ${later} later it is still 1.`],
          sense: "It is the first check that anybody makes of a computer program for quantum waves: does the sum stay 1?",
          because: "Whatever chance leaves one strip has to turn up in the strip beside it, for the law looks only at neighbors. Nothing can drop out in between.",
        };
      },
      (r) => {
        const n = r.pick(["the lowest", "the second", "the fifth"]), who = r.pick(PEOPLE);
        return {
          question: `An electron is in ${n} state of a box, a state with one definite energy. ${who} measures again and again, each time with a fresh box in the same state, one second old, two seconds old and so on. How does the chance to find it in the left tenth of the box change?`,
          right: ["It does not change at all", "All arrows of this state turn together at the same rate, and turning does not change any length."],
          wrong: [["It goes up and down as the electron runs to and fro", "A ball would do that. A state of definite energy has the same chances at all times.", "little-ball"], ["It gets closer and closer to a tenth, as the wave levels out", "A smell in a room levels out. Here the arrows turn and keep their lengths.", "fades-like-heat"]],
          solution: ["In a state of definite energy every arrow turns as e^(−iEt/ħ), with the same E everywhere.", "A chance is the square of a length, and turning changes no length.", "So the chance in every strip stays as it is, the left tenth included."],
          sense: "That is why such states are called stationary, which means standing still.",
          because: "If the chance did change, you could use it as a clock and read off how old the state is. But a single energy has nothing to be compared with, so there is no clock in it.",
        };
      },
    ],
    2: [
      (r) => {
        const k = r.pick([2, 3, 4, 5]), long = r.pick([2, 4, 6, 10]);
        return {
          question: `Two even ripples of an electron run in empty space. One has a wavelength of ${long * k} nm, the other one of ${long} nm. What is different as time goes on?`,
          right: [`The arrows of the short one turn ${k * k} times as fast, and both keep their length`, `Its bend is ${k} × ${k} times as strong, and the bend sets the rate of turning.`],
          wrong: [[`The short one fades ${k * k} times as fast`, `The factor ${k * k} is right for the bend. In a hot rod it would mean fading. With the i it means turning.`, "fades-like-heat"], [`The arrows of the short one turn ${k} times as fast, and both keep their length`, `The rate goes with the bend, and the bend goes with the square of k. So it is ${k} × ${k}.`, "lost-square"]],
          solution: [`The short ripple has ${k} times the wave number of the long one.`, `Curvature is −k² times the height, so it bends ${k * k} times as strongly.`, "The rate at which its arrows turn is ħk²/2m, which goes with the bend.", `So they turn ${k * k} times as fast. The lengths stay as they are.`],
          sense: "Faster turning means more energy, and a short wavelength does mean more momentum and energy.",
          because: `Count it with energy: ${k} times the momentum means ${k * k} times p²/2m, and energy is nothing but the rate of turning times ħ.`,
        };
      },
      (r) => {
        const [who, size] = r.pick([["An electron", "0.5 nm"], ["An electron", "2 nm"], ["A neutron", "10 nm"], ["A cold atom", "1 µm"]] as const);
        return {
          question: `${who} is let go as a lump about ${size} wide. After some time the lump is twice as wide, and |ψ|² at its middle is only half as high. Why did it get lower?`,
          right: ["Its ripples run at different speeds, so they no longer all agree in the middle", "A lump is high where all its ripples are in step. After a while they are not, though each one is as strong as before."],
          wrong: [["Each of its ripples has lost half of its strength", "None of them loses anything. If they did, all the chances together would no longer make 1.", "fades-like-heat"], ["The particle has been slowed down by what it met on its way", "It met nothing. A lump spreads in perfectly empty space as well.", "outside-cause"]],
          solution: ["A lump is made of many even ripples that agree in the middle and cancel outside.", "Ripples with a larger k run faster, so after some time they are no longer in step.", "In the middle they agree less well, and farther out they cancel less well.", "So the lump gets lower and wider, and all the strips together still hold the chance 1."],
          sense: "Twice as wide and half as high: height times width is the same as before.",
          because: "Its share of each momentum is the same before and after, for no force acted. A fading ripple would have changed those shares.",
        };
      },
      (r) => {
        const stuff = r.pick(["a copper rod", "a steel rod", "a glass rod"]), n = r.pick([2, 4, 10]);
        return {
          question: `Heat follows dT/dt = D d²T/dx². Schrödinger's equation has the same shape with an i in it. Suppose that somebody left the i out for an electron, so that its wave behaved like the heat in ${stuff}. What would the equation say about the electron after a long time, in a box with ${n} hills and valleys in its wave?`,
          right: ["That it is hardly anywhere any more", "All hills and valleys would level out to zero, and with them the chance to find it. So this cannot be the law."],
          wrong: [["That it comes to rest in the middle of the box", "A ball with friction would come to rest somewhere. Here the wave itself would sink to zero everywhere.", "little-ball"], ["The same as before, because one letter changes only the numbers", "It changes the whole behavior. With the i the arrows turn forever, without it everything dies away.", "lost-factor"]],
          solution: ["Without the i the change at each point goes along the height itself: hills sink, valleys rise.", "In the box the wave is zero at both walls, so everything levels out toward zero.", "Then |ψ|² goes to zero everywhere, and the chances add up to less and less.", "But an electron does not vanish. So the i has to be there."],
          sense: `${capital(stuff)} between two blocks of ice does just this: in the end it is as cold as the ice all along.`,
          because: "A law for a particle must keep the sum of all chances at 1, and leveling out toward zero cannot do that.",
        };
      },
    ],
    3: [
      (r) => {
        const n = r.int(1, 2), m = r.int(3, 6), who = r.pick(PEOPLE);
        return {
          question: `An electron in a box is half and half in state ${n} and state ${m}, so the chance for each is ½. It is left alone, and nothing can take energy from it. ${who} asks for its state after a very long time. What are the chances then?`,
          right: [`Still ½ for state ${n} and ½ for state ${m}`, "Each part of the mixture turns at its own rate and keeps its length. So each chance stays."],
          wrong: [[`Nearly 1 for state ${n}, because state ${m} dies away faster`, "In a hot rod it would be so, for there the finer ripple is gone first. Here no part dies away.", "fades-like-heat"], [`Nearly 1 for state ${n}, because it falls to the lower one, as a ball rolls to the bottom`, "To get lower it would have to give energy away, as light for example. It is left alone, so it cannot.", "little-ball"]],
          solution: [`Write the wave as the sum of its two parts, state ${n} and state ${m}.`, "Each part has a definite energy, so all its arrows turn together and keep their length.", "The chance for each state is the square of the length of its part, and that does not change.", "What does change is where you find the electron, because the two parts turn at different rates."],
          sense: `The average energy also stays as it was, halfway between the two levels. It must, since no energy went out.`,
          because: "Suppose that the chance for the lower state grew. Then the average energy would sink, though nothing took any energy away.",
        };
      },
      (r) => {
        const [a, b] = r.pick([["A drop of ink spreads in still water", "A lump of an electron wave spreads in empty space"], ["A warm spot spreads in a metal rod", "A lump of a neutron wave spreads in empty space"], ["A smell spreads in still air", "A lump of an atom wave spreads in empty space"]] as const);
        return {
          question: `You film two things. First film: ${a.charAt(0).toLowerCase()}${a.slice(1)}. Second film: ${b.charAt(0).toLowerCase()}${b.slice(1)}. Each follows its own equation. Then you run both films backward. Which of them still shows something that its equation allows?`,
          right: ["Only the second one", "Turn all ripples of the quantum wave around, and they run back and meet again in the middle. In the first film all fine detail has been leveled out, and nothing brings it back."],
          wrong: [["Neither of them, because spreading never goes back", "That holds for the first one. In the second one no ripple has faded, so all that is needed to rebuild the lump is still there.", "fades-like-heat"], ["Both of them, because the two equations have the same shape", "The i makes the difference. Without it, running back would mean that bumps grow by themselves out of a level surface.", "lost-factor"]],
          solution: ["In the first film bumps sink. Backward, small bumps would have to grow by themselves, and the law without i never does that.", "In the second film each ripple only runs along with its full strength.", "Backward, each ripple runs the other way, and the law with the i allows that just as well.", "So a lump that gets narrower is possible. You only have to start all its ripples in the right step."],
          sense: "It is hard to arrange for real, like a crowd that walks back into the stadium in step. But it is not against the law.",
          because: "Run time backward in the equation with i, and it goes over into itself if you also flip the sign of every i in the wave. The chances do not notice that flip. Without an i there is nothing to flip.",
        };
      },
      (r) => {
        const width = r.pick(["0.2 nm", "0.5 nm", "1 nm"]), side = r.pick(["left nor to the right", "north nor to the south"]);
        return {
          question: `A lump of an electron wave, ${width} wide, is on average not moving, neither to the ${side}. No force acts on it. It still gets wider and wider. What makes it do that?`,
          right: ["It holds ripples that run one way and ripples that run the other way, and they move apart", "An average of zero does not mean that every momentum is zero. A lump cannot be built from one ripple only."],
          wrong: [["Its parts push each other away, because they all have negative charge", "There are no parts. It is one electron, and a neutron without any charge spreads in just the same way.", "fog-in-space"], ["It levels out as heat does, until it is the same everywhere", "It looks like that. But no ripple in it fades, and at the same mass a narrow lump spreads faster only because its ripples differ more.", "fades-like-heat"]],
          solution: [`A lump ${width} wide is made of many ripples with different momenta, some to one side and some to the other.`, "On average they cancel, so the middle stays where it is.", "But each ripple runs at its own speed. After some time those to the right have come to the right, and those to the left have come to the left.", "So the lump gets wider on both sides."],
          sense: "It is like runners who start from one place in both directions at different speeds. Their average stays at the start, and the field gets wider.",
          because: "Think of one ripple alone, momentum exactly zero: it is flat and already spread over the whole line. So whatever is narrow must have other momenta in it.",
        };
      },
      (r) => {
        const [e1, e2] = r.pick([[0.4, 1.5], [1, 3], [0.5, 2.5], [2, 6]] as const), gap = round(e2 - e1, 3);
        return {
          question: `An electron in a box is in a mixture of two states with the energies ${e1} eV and ${e2} eV. Each of the two states alone has chances that never change. What do you see in the mixture?`,
          right: [`The chance swings to and fro, at a rate that goes with ${num(gap)} eV`, `The arrows of the two parts turn at different rates. Where they agree now, they cancel a moment later. Only the difference, ${num(gap)} eV, counts.`],
          wrong: [["Nothing changes, because neither of the two states changes", "Each part alone stands still. But you square the sum of the two arrows, and the angle between them changes.", "one-part-only"], [`It swings at first, and then it settles down at ${e1} eV`, "Nothing makes it settle. Left alone, it swings like that forever.", "fades-like-heat"]],
          solution: ["At every place there are two arrows, one from each state, and you add them before you square.", `One turns at a rate set by ${e1} eV, the other one at a rate set by ${e2} eV.`, `The angle between them grows evenly, at a rate set by the difference, ${num(gap)} eV.`, "Where they point the same way the chance is large, and half a turn later it is small. So the chance swings from one side of the box to the other."],
          sense: `One swing takes ${num(4.136 / gap)} millionths of a billionth of a second. Two musical notes that are not quite in tune beat in the same way.`,
          because: "Count energy from another zero, and both rates change by the same amount. What you can see must not depend on that, so it can only go with the difference.",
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
      question: `${capital(who)} is held in a place with a spread of ${dx} ${len}. For it ħ/m is ${C} ${len} × ${speed}. How large is its spread in speed at least, in ${speed}?`,
      right: { value: dv, why: `The spread in speed is at least ħ/(2 m Δx) = ${C} / (2 × ${dx}) = ${num(dv)} ${speed}.` },
      wrong: [
        { value: C / dx, why: "The 2 got lost. The spreads in place and momentum multiply to ħ/2, not to ħ.", mistake: "lost-factor", work: [`${C} / ${dx} = ${num(C / dx)}`] },
        { value: (C * dx) / 2, why: "You multiplied by the spread in place. Then a tighter place would make it calmer, and it is the other way around.", mistake: "upside-down", work: [`${C} × ${dx} / 2 = ${num((C * dx) / 2)}`] },
        { value: (C * 2) / dx, why: "You multiplied by 2 where you should divide by it.", mistake: "lost-factor", work: [`2 × ${C} / ${dx} = ${num((2 * C) / dx)}`] },
      ],
      typed: { unit: speed, hint: `Spread in place × spread in speed is at least half of ħ/m.` },
      solution: ["Spread in place × spread in momentum is at least ħ/2.", "Speed is momentum divided by m. So spread in place × spread in speed is at least half of ħ/m.", `Spread in speed = ${C} / (2 × ${dx}) = ${num(dv)} ${speed}.`],
      sense: who === "an electron" ? `An electron in an atom is held to about 0.05 nm and moves at about 2,000 km/s, so ${dv > 100 ? "such speeds are common for it" : "this is slow for an electron"}.` : `The heavier the particle, the smaller this speed. An electron in the same place would have ${who === "a muon" ? "207" : who === "a proton" ? "1,836" : who === "a helium atom" ? "7,300" : "158,000"} times as much.`,
      proof: () => { const bell = (u: number) => Math.exp((-u * u) / (4 * dx * dx)), tilt = (u: number) => (-u / (2 * dx * dx)) * bell(u); return C * Math.sqrt(area((u) => tilt(u) ** 2, -8 * dx, 8 * dx, 300) / area((u) => bell(u) ** 2, -8 * dx, 8 * dx, 300)); },
    };
    const v = round(dv, 2), need = C / (2 * v);
    return {
      question: `You want to have ${who} so quiet that its spread in speed is only ${num(v)} ${speed}. For it ħ/m is ${C} ${len} × ${speed}. How large must its spread in place be at least, in ${len}?`,
      right: { value: need, why: `Δx is at least ħ/(2 m × spread in speed) = ${C} / (2 × ${num(v)}) = ${num(need)} ${len}.` },
      wrong: [
        { value: C / v, why: "The 2 got lost. The two spreads multiply to half of ħ/m.", mistake: "lost-factor", work: [`${C} / ${num(v)} = ${num(C / v)}`] },
        { value: v / (2 * C), why: "The fraction is upside down. A quieter particle needs more room, not less.", mistake: "upside-down", work: [`${num(v)} / (2 × ${C}) = ${num(v / (2 * C))}`] },
        { value: (2 * C) / v, why: "You multiplied by 2 where you should divide by it.", mistake: "lost-factor", work: [`2 × ${C} / ${num(v)} = ${num((2 * C) / v)}`] },
      ],
      typed: { unit: len, hint: `Spread in place × spread in speed is at least half of ħ/m. One of the two is known.` },
      solution: ["Spread in place × spread in speed is at least half of ħ/m.", `Half of ħ/m is ${num(C / 2)} ${len} × ${speed}.`, `So the spread in place is at least ${num(C / 2)} / ${num(v)} = ${num(need)} ${len}.`],
      sense: "Ask for half the spread in speed, and it needs twice the room.",
      proof: () => solve((x) => { const bell = (u: number) => Math.exp((-u * u) / 4), tilt = (u: number) => (-u / 2) * bell(u); return (C / x) * Math.sqrt(area((u) => tilt(u) ** 2, -8, 8, 60) / area((u) => bell(u) ** 2, -8, 8, 60)) - v; }, need / 50, need * 50),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [what, k, unit, l, spreads] = r.pick([["an electron", K, "eV", "nm", [0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4]], ["a proton in a nucleus", 20.7, "MeV", "fm", [1, 1.2, 1.5, 2, 2.5, 3, 4]], ["an electron in a crystal of gallium arsenide", 0.57, "eV", "nm", [1, 1.5, 2, 2.5, 3, 4]]] as const), s = r.pick(spreads as readonly number[]), E = k / (4 * s * s);
      return {
        question: `${capital(what)} is held in a lump with a spread of ${s} ${l} and is on average at rest. Its momentum still has a spread of at least ħ/(2Δx). What energy of motion does that mean at least, in ${unit}? (For it ħ²/2m is ${k} ${unit} ${l}².)`,
        right: { value: E, why: `Energy of motion is p²/2m. With p = ħ/(2Δx) that is (ħ²/2m) / (4Δx²) = ${k} / (4 × ${num(s * s)}) = ${num(E)} ${unit}.` },
        wrong: [
          { value: k / (s * s), why: "The 2 in ħ/(2Δx) got lost. Squared it makes a 4 below the line.", mistake: "lost-factor", work: [`${k} / ${s}² = ${num(k / (s * s))}`] },
          { value: k / (2 * s * s), why: "The 2 in ħ/(2Δx) has to be squared along with the rest. It becomes a 4.", mistake: "lost-square", work: [`${k} / (2 × ${num(s * s)}) = ${num(k / (2 * s * s))}`] },
          { value: k / (4 * s), why: "Energy goes with the square of the momentum, so Δx has to be squared too.", mistake: "lost-square", work: [`${k} / (4 × ${s}) = ${num(k / (4 * s))}`] },
        ],
        typed: { unit, hint: "Put p = ħ/(2Δx) into p²/2m, and square everything in it." },
        solution: ["The average momentum is zero, but its spread is not. The average of p² is the square of the spread.", `The spread is at least ħ/(2Δx), so the average of p²/2m is at least ħ²/(2m) × 1/(4Δx²).`, `4Δx² = 4 × ${s}² = ${num(4 * s * s)} ${l}².`, `${k} / ${num(4 * s * s)} = ${num(E)} ${unit}.`],
        sense: unit === "MeV" ? "Protons in nuclei do have energies of some MeV. That is why holding them together takes such a strong force." : what === "an electron" ? "The energies in atoms are of this kind, a few eV for a size of about a tenth of a nanometer." : "In a crystal the electron acts as if it were light, so squeezing it costs more.",
        proof: () => { const bell = (u: number) => Math.exp((-u * u) / (4 * s * s)), tilt = (u: number) => (-u / (2 * s * s)) * bell(u); return (k * area((u) => tilt(u) ** 2, -8 * s, 8 * s, 400)) / area((u) => bell(u) ** 2, -8 * s, 8 * s, 400); },
      };
    }
    if (kind === 1) {
      const k1 = r.pick([10, 12, 15, 20, 25, 30, 40]), gap = r.pick([0.2, 0.5, 1.25, 1.5, 2, 2.5, 4, 5]), k2 = round(k1 + gap, 4), d = Math.PI / gap;
      return {
        question: `Two equally strong even waves have the wave numbers ${k1} and ${k2} for each nm. In one place they are exactly in step. How far from there do they cancel for the first time, in nm?`,
        right: { value: d, why: `One gets ahead of the other by ${num(gap)} radians in every nm. They cancel half a turn apart, at π, so after π / ${num(gap)} = ${num(d)} nm.` },
        wrong: [
          { value: 2 * d, why: "After that distance they are a whole turn apart, and then they are in step again. They cancel at half a turn.", mistake: "lost-factor", work: [`2π / ${num(gap)} = ${num(2 * d)}`] },
          { value: gap / Math.PI, why: "The fraction is upside down. Waves that differ more get out of step sooner.", mistake: "upside-down", work: [`${num(gap)} / π = ${num(gap / Math.PI)}`] },
          { value: Math.PI / k1, why: "That is half a wavelength of the first wave alone. What counts is how much the two differ.", mistake: "one-part-only", work: [`π / ${k1} = ${num(Math.PI / k1)}`] },
          { value: 1 / gap, why: "Half a turn is π radians, not 1.", mistake: "lost-factor", work: [`1 / ${num(gap)} = ${num(1 / gap)}`] },
        ],
        typed: { unit: "nm", hint: "By how many radians does one arrow get ahead of the other in each nm? At which angle between them do two equal arrows cancel?" },
        solution: [`In each nm the first arrow turns ${k1} radians and the second one ${k2}. So the second gets ahead by ${num(gap)} radians.`, "Two equal arrows cancel when they point opposite ways, half a turn apart. That is π = 3.14 radians.", `${num(gap)} × d = 3.14, so d = 3.14 / ${num(gap)} = ${num(d)} nm.`],
        sense: "For a lump half as wide, the two waves would have to differ twice as much.",
        // Another way: walk along the line and look for the first place where the two arrows together are shortest.
        proof: () => { const long = (x: number) => (Math.cos(k1 * x) + Math.cos(k2 * x)) ** 2 + (Math.sin(k1 * x) + Math.sin(k2 * x)) ** 2; let x = 0; while (long(x + 0.002) < long(x) + 1e-12) x += 0.002; return x; },
      };
    }
    const [heavy, M, unit] = r.pick([["a muon", 207, 1000], ["a proton", 1836, 1000], ["a hydrogen atom", 1837, 1000], ["a helium atom", 7294, 1000]] as const), size = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 1]), narrower = r.pick([1, 1, 2, 4, 5, 10]), v = 58 / size, w = (v * unit * narrower) / M, tight = narrower === 2 ? "half" : narrower === 4 ? "a quarter" : narrower === 5 ? "a fifth" : "a tenth", place = narrower === 1 ? "the same place" : `a place only ${tight} as wide`;
    return {
      question: `An electron held to a spread of ${size} nm has a spread in speed of at least ${num(v)} km/s. Now ${heavy}, which has ${num(M)} times the mass, is held in ${place}. How large is its spread in speed at least, in m/s?`,
      right: { value: w, why: `${narrower === 1 ? "The spread in momentum is the same" : `The spread in momentum is ${narrower} times as large`}, and the mass is ${num(M)} times as large: ${num(v * 1000)}${narrower === 1 ? "" : ` × ${narrower}`} / ${num(M)} = ${num(w)} m/s.` },
      wrong: [
        { value: v * 1000 * narrower, why: "You left out the mass. The spread in momentum is what the place decides. To get the speed you divide by the mass.", mistake: "one-part-only", work: [`${num(v)} km/s${narrower === 1 ? "" : ` × ${narrower}`} = ${num(v * 1000 * narrower)} m/s`] },
        ...(narrower > 1 ? [{ value: (v * 1000) / narrower / M, why: "A narrower place makes it wilder, not calmer. The factor belongs above the line.", mistake: "upside-down", work: [`${num(v * 1000)} / (${narrower} × ${num(M)}) = ${num((v * 1000) / narrower / M)}`] }, { value: (v * 1000) / M, why: `The place is only ${tight} as wide, and that counts as well.`, mistake: "one-part-only", work: [`${num(v * 1000)} / ${num(M)} = ${num((v * 1000) / M)}`] }] : []),
        { value: (v * 1000 * narrower) / Math.sqrt(M), why: "You took the root of the mass. That would be right for equal energies. Here the momenta are what the place decides.", mistake: "lost-square", work: [`√${num(M)} = ${num(Math.sqrt(M), 4)}`, `${num(v * 1000 * narrower)} / ${num(Math.sqrt(M), 4)} = ${num((v * 1000 * narrower) / Math.sqrt(M))}`] },
        { value: (v * narrower) / M, why: "The number is right in km/s. In m/s it is a thousand times as large.", mistake: "stopped-early", work: [`${num(v * narrower)} / ${num(M)} = ${num((v * narrower) / M)}`] },
      ],
      typed: { unit: "m/s", hint: "The place decides the spread in momentum. How do you get from momentum to speed?" },
      solution: [`The spread in momentum is at least ħ/(2Δx). It depends on the place and not on the particle.${narrower === 1 ? " So it is the same here." : ""}`, ...(narrower === 1 ? [] : [`The place is only ${tight} as wide, so the spread in momentum is ${narrower} times as large.`]), `Speed is momentum divided by mass, and the mass is ${num(M)} times as large.`, `${num(v * 1000)} m/s${narrower === 1 ? "" : ` × ${narrower}`} / ${num(M)} = ${num(w)} m/s.`],
      sense: "Heavy things are calmer. That is why nuclei sit nearly still in a molecule while the electrons fill the space around them.",
      proof: () => { const mass = 9.109e-31 * M, dxNew = (size * 1e-9) / narrower, bell = (u: number) => Math.exp((-u * u) / 4), tilt = (u: number) => (-u / 2) * bell(u); return ((1.0546e-34 / mass / dxNew) * Math.sqrt(area((u) => tilt(u) ** 2, -8, 8, 300) / area((u) => bell(u) ** 2, -8, 8, 300))) * (58 / 57.888); },
    };
  }
  const kind = r.int(0, 2), atom = r.chance(0.35), c = atom ? 0.731 : 116, s = atom ? r.pick([0.2, 0.3, 0.5, 0.8, 1]) : r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), v = c / (2 * s), l = atom ? "µm" : "nm", vu = atom ? "mm/s" : "km/s", tu = atom ? "thousandths of a second" : "fs", perStep = atom ? 1 : 0.001;
  const what = atom ? "a cold rubidium atom" : "an electron", fs = atom ? "" : " (1 fs is 10⁻¹⁵ s. At 1 km/s a thing gets 0.001 nm far in that time.)", ms = atom ? " (At 1 mm/s a thing gets 1 µm far in a thousandth of a second.)" : "";
  if (kind === 0) {
    const t = atom ? r.pick([0.2, 0.5, 1, 1.5, 2, 3]) : r.pick([0.1, 0.2, 0.3, 0.5, 1, 2, 3, 5]), run = v * t * perStep, later = Math.hypot(s, run);
    if (run / s < 0.35 || run / s > 4) return null;
    return {
      question: `${capital(what)} is let go as the smoothest lump, with a spread of ${s} ${l}. ħ/m is ${c} ${l} × ${vu} for it. How large is the spread in place after ${num(t)} ${tu}, in ${l}?${fs}${ms}`,
      right: { value: later, why: `Its spread in speed is ${c} / (2 × ${s}) = ${num(v)} ${vu}. In that time this makes ${num(run)} ${l}, and √(${s}² + ${num(run)}²) = ${num(later, 4)} ${l}.` },
      wrong: [
        { value: s + run, why: "You added the two spreads plainly. They have nothing to do with each other, so their squares add, as in a random walk.", mistake: "lost-square", work: [`${s} + ${num(run)} = ${num(s + run)}`] },
        { value: run, why: "That is only what the different speeds make of it. It also had a width at the start.", mistake: "one-part-only", work: [`${num(v)} ${vu} for ${num(t)} ${tu} is ${num(run)} ${l}`] },
        { value: Math.hypot(s, 2 * run), why: "The 2 in ħ/(2 m Δx) got lost, so the spread in speed came out twice as large.", mistake: "lost-factor", work: [`${c} / ${s} = ${num(2 * v)} ${vu}`, `√(${s}² + ${num(2 * run)}²) = ${num(Math.hypot(s, 2 * run))}`] },
        { value: s, why: "You left it as it was at the start. With no force the speeds stay, but they differ, and so the lump gets wider.", mistake: "one-part-only" },
      ],
      typed: { unit: l, hint: "Three steps: the spread in speed, how far that carries the parts in the time, and then add the two spreads by their squares." },
      solution: [`The smoothest lump has the least spread in speed that is allowed: ${c} / (2 × ${s}) = ${num(v)} ${vu}.`, `In ${num(t)} ${tu} this carries its parts apart by ${num(run)} ${l}.`, `It was already ${s} ${l} wide. Two spreads that have nothing to do with each other add by their squares.`, `√(${s}² + ${num(run)}²) = √(${num(s * s)} + ${num(run * run, 4)}) = ${num(later, 4)} ${l}.`],
      sense: run > s ? "By now it is mostly the spread in speed that makes the lump wide." : "It has not yet grown much, because the parts have not run far compared with the width at the start.",
      proof: () => laterSpread(s, c * t * perStep),
    };
  }
  if (kind === 1) {
    const times = r.pick([1.25, 1.5, 2, 3, 4, 5]), t = (s * Math.sqrt(times * times - 1)) / (v * perStep), root = Math.sqrt(times * times - 1);
    return {
      question: `${capital(what)} is let go as the smoothest lump, with a spread of ${s} ${l}. ħ/m is ${c} ${l} × ${vu} for it. After how many ${tu} is it ${times} times as wide?${fs}${ms}`,
      right: { value: t, why: `Its speeds must carry its parts √(${times}² − 1) = ${num(root, 4)} times ${s} ${l} apart, for the squares add. At ${num(v)} ${vu} that takes ${num(t)} ${tu}.` },
      wrong: [
        { value: (s * (times - 1)) / (v * perStep), why: `You let the motion bring just the missing ${num((times - 1) * s)} ${l}, as if spreads added plainly. It is the squares that add.`, mistake: "lost-square", work: [`${num(times - 1)} × ${s} = ${num((times - 1) * s)} ${l}`, `at ${num(v)} ${vu}: ${num((s * (times - 1)) / (v * perStep))}`] },
        { value: (s * times) / (v * perStep), why: "You forgot that it had a width at the start. The motion does not have to make the whole width.", mistake: "one-part-only", work: [`${times} × ${s} = ${num(times * s)} ${l}`, `at ${num(v)} ${vu}: ${num((s * times) / (v * perStep))}`] },
        { value: t / 2, why: "The 2 in ħ/(2 m Δx) got lost, so the speeds came out twice as large.", mistake: "lost-factor", work: [`${c} / ${s} = ${num(2 * v)} ${vu}`, `${num(root * s)} ${l} at that speed: ${num(t / 2)}`] },
      ],
      typed: { unit: tu, hint: `The new square is the old square plus the square of what the motion adds. How far must the parts run for ${times} times the width?` },
      solution: [`The spread in speed is ${c} / (2 × ${s}) = ${num(v)} ${vu}.`, `Spreads add by their squares: (${times} × ${s})² = ${s}² + run². So run = ${s} × √(${times}² − 1) = ${s} × ${num(root, 4)} = ${num(s * root, 4)} ${l}.`, `In each ${atom ? "thousandth of a second" : "fs"} the parts run ${num(v * perStep, 4)} ${l} apart.`, `${num(s * root, 4)} / ${num(v * perStep, 4)} = ${num(t)} ${tu}.`],
      sense: "Start twice as narrow, and it takes only a quarter of the time: half as far to go, at twice the speed.",
      // Another way: add up the ripples at one later moment, see how much the square of the width has grown, and scale with the square of the time.
      proof: () => { const d = 2 * s * s, grown = laterSpread(s, d) ** 2 - s * s; return ((d / c) * Math.sqrt((times * times * s * s - s * s) / grown)) / perStep; },
    };
  }
  const m = r.pick([1, 1.5, 2, 2.5, 3]), vAsk = round(m * v, 3), q = vAsk / v, chance = 100 * Math.exp((-q * q) / 2);
  return {
    question: `${capital(what)} is held in the smoothest lump, with a spread of ${s} ${l}, and is on average at rest. ħ/m is ${c} ${l} × ${vu} for it. How large is the chance for a speed near ${num(vAsk)} ${vu}, in percent of the chance for a speed near zero?`,
    right: { value: chance, why: `The spread in speed is ${num(v)} ${vu}, so this is ${num(q)} spreads from the average. A bell curve has fallen to e^(−${num(q)}²/2) = ${num(chance / 100)} there.` },
    wrong: [
      { value: 100 * Math.exp((-q * q) / 4), why: "That is how much smaller the amplitude is. The chance goes with its square.", mistake: "not-squared", work: [`e^(−${num(q)}²/4) = ${num(Math.exp((-q * q) / 4))}`] },
      { value: 100 * Math.exp((-q * q) / 8), why: "The 2 in ħ/(2 m Δx) got lost, so the spread in speed came out twice as large.", mistake: "lost-factor", work: [`${c} / ${s} = ${num(2 * v)} ${vu}`, `e^(−${num(q / 2)}²/2) = ${num(Math.exp((-q * q) / 8))}`] },
      { value: 100 * Math.exp(-q / 2), why: "In a bell curve the distance from the middle is squared.", mistake: "lost-square", work: [`e^(−${num(q)}/2) = ${num(Math.exp(-q / 2))}`] },
      { value: 100, why: "Only a spike without any width holds all momenta alike. This lump has a width, so large momenta are rare in it.", mistake: "one-part-only" },
    ],
    typed: { unit: "%", hint: "First find the spread in speed. How many spreads away from the average is this speed? For x spreads a bell curve has fallen to e^(−x²/2)." },
    solution: ["A bell in place gives a bell in momentum, and so in speed.", `Its spread is ${c} / (2 × ${s}) = ${num(v)} ${vu}.`, `${num(vAsk)} ${vu} is ${num(vAsk)} / ${num(v)} = ${num(q)} spreads from the average, which is zero.`, `A bell curve goes as e^(−x²/2), where x is counted in spreads: e^(−${num((q * q) / 2)}) = ${num(chance / 100)}, or ${num(chance)} percent.`],
    sense: m >= 2.5 ? "At so many spreads from the middle a bell curve is nearly gone." : "Hold it in half the space, and this speed would be much less unusual.",
    // Another way: hold an even wave next to the lump and add up, strip by strip, for both speeds.
    proof: () => { const amount = (k: number) => area((x) => Math.exp((-x * x) / (4 * s * s)) * Math.cos(k * x), -12 * s, 12 * s, 1200); return 100 * (amount(vAsk / c) / amount(0)) ** 2; },
  };
};

const narrowWide: Idea = {
  id: "narrow-wide", name: "Narrow in place, wide in momentum",
  spot: "A particle is held in a small place, and a speed, a momentum, an energy or a later width is asked. The words \"spread\" and \"at least\" are a good sign.",
  teach: [
    "Lay two combs on top of each other and hold them against the light. One has 10 teeth for each centimeter, the other one 11. At the left edge tooth lies on tooth, and light comes through. Half a centimeter on they are half a tooth apart, and the gaps are shut. If you want them shut after only a millimeter, the second comb must be very different, with 15 teeth for each centimeter.",
    "Waves are like that. A lump is a place where many even waves are in step, with canceling all around. A wide lump can be made of waves that are nearly alike. A narrow one needs very different waves, and that means very different momenta.",
    "The best that any shape can do is Δx × Δp = ħ/2. For an electron, spread in place times spread in speed is then 58 nm × km/s. Hold it to 1 nm, and its speeds differ by 58 km/s. Hold it to 0.1 nm, and it is 580 km/s.",
    "This has nothing to do with clumsy measuring. It is a fact about lumps. And it has consequences: a particle that is held can never be quite at rest, and a particle that is let go runs apart, the faster the tighter it was held.",
  ],
  see: {
    demo: { plot: "packet" },
    guess: "With a length of 4 you can count many ripples and say how long each one is. Now shorten the wave train to 0.5. Can you still say how long a ripple is? What will happen to the spread in momentum?",
    saw: "One hump is left, with a dip on each side and hardly anything after that. From so little nobody can say exactly how long a ripple is. The spread in momentum has gone from about 0.13 to 1. The train is eight times as short, and the spread is eight times as large. The product stays at one half.",
  },
  plan: [
    "Spread in place × spread in momentum is at least ħ/2. The place alone decides the momentum.",
    "For a speed divide by the mass, or use ħ/m. For an energy put the momentum into p²/2m.",
    "For a later width: how far do the different speeds carry the parts? Add that to the first width by squares.",
    "Check the direction: tighter in place must come out wilder in speed.",
  ],
  say: {
    ask: "Could a better microscope show an electron that is at rest in one exact spot?",
    points: ["A lump at one exact spot must be made of waves of all kinds", "Different waves mean different momenta", "So an electron in one spot has no definite speed, not even zero", "It is how waves add up, not a fault of the microscope"],
    model: "No, and it is not the fault of the microscope. To make a wave that is large in one spot only, I must add very many different waves, so that they cancel everywhere else. But different waves have different momenta. So an electron in an exact spot has no exact speed at all, and it cannot be at rest. There is nothing there to be seen better.",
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
  spot: "A particle is caught somewhere, or just not caught any more, and the question is which energies are possible, why the lowest one is not zero, or what the wave does outside.",
  teach: [
    "Picture a ball that you roll toward the top of a smooth hill, so that it comes to rest exactly on the top. A little too slow, and it turns around and rolls back. A little too fast, and it goes over and runs away on the other side. Of all the speeds you might give it, one single speed does it.",
    "A wave that comes out of a trap is in the same situation. Outside, where E is less than V, the rule for drawing bends the curve away from the zero line. If it arrives a little too high, it runs off upward. A little too low, and it runs off downward. Only if height and slope fit together exactly does it glide down to zero and stay there.",
    "Height and slope at the wall depend on how strongly the wave has bent inside, and that depends on the energy. So nearly every energy sends the wave off to infinity, which describes no trapped particle. A few energies hit the mark. Those are the levels.",
    "Two things follow. The lowest level is not zero, because a wave that has to come down on both sides must bend in between. And above the top of the trap there are no steps, because outside the wave now swings. Then there is no mark to hit.",
  ],
  see: {
    demo: { plot: "shootwell" },
    guess: "The first level lies at 0.30 eV and the second one at 1.18 eV. Watch the right end of the wave while you go from 0.2 up to 1.3 eV. Guess first: how often does it change between running off upward and running off downward?",
    saw: "Twice. Below 0.30 eV it runs off upward, between 0.30 and 1.18 eV downward, and above 1.18 eV upward again. Each time it changes over, there is one energy exactly between, at which it does neither. That is how computers find levels: they look for the place where the wave changes over.",
  },
  plan: [
    "Compare E with V, place by place. Where E is larger the wave swings, where it is smaller the wave dies away or runs off.",
    "Is there a region outside, on both sides, where E is below V? Then the particle is trapped, and there are steps.",
    "Count how often the wave crosses the zero line. The lowest state never does, and each further one does it once more.",
    "More bend means more energy. Ask what the change in the question does to the bend.",
  ],
  say: {
    ask: "Why does an atom send out light of a few sharp colors only?",
    points: ["The electron is held, so its wave must die away outside", "That works only for certain energies", "Light carries off the difference of two of them", "A free electron has no such steps"],
    model: "The electron in an atom is trapped, so its wave has to die away on all sides. If I try energies one after the other, the wave nearly always runs off instead. Only a few energies fit. When the electron goes from one of them to a lower one, the light takes the difference, and there are only a few such differences. So there are only a few colors.",
  },
  step: "A wave that stays in the trap",
  before: { lesson: "modes", what: "why a string that is held at both ends has only certain notes" },
  make: fromCases({
    1: [
      (r) => {
        const E = r.pick([1, 2, 3]), V = r.pick([0, 4, 5, 6]), above = r.chance(0.5), swing = E > V, up = swing ? !above : above, side = above ? "above" : "below";
        return {
          question: `At some place the potential energy is ${V} eV. The whole energy of an electron is ${E} eV, and its wave lies ${side} the zero line there. Which way does the wave bend?`,
          right: [`${up ? "Up" : "Down"}, ${swing ? "back toward the zero line" : "away from the zero line"}`, swing ? "E is more than V, so the bend has the opposite sign from the height." : "E is less than V, so the bend has the same sign as the height."],
          wrong: [[`${up ? "Down" : "Up"}, ${swing ? "away from the zero line" : "back toward the zero line"}`, `That would be right if E were ${swing ? "less" : "more"} than V. Here E − V is ${num(E - V)} eV.`, "lost-minus"], ["It depends on whether the wave is just rising or falling there", "That is the slope, and it says where the curve is heading now. The bend goes by E − V and by the height alone.", "slope-for-bend"]],
          solution: [`The rule for drawing: curvature = −(2m/ħ²)(E − V) × height.`, `Here E − V = ${E} − ${V} = ${num(E - V)} eV, so the number in front of the height is ${swing ? "below" : "above"} zero.`, `The height is ${above ? "above" : "below"} zero, so the curvature is ${up ? "above zero: it bends up, as in a valley" : "below zero: it bends down, as on a hill"}.`, `Seen from the zero line, that is ${swing ? "back toward it" : "away from it"}.`],
          sense: swing ? "Where a ball would have energy of motion, the wave always comes back to the line. That is what makes it swing." : "A ball could never be at such a place. The wave can, but it cannot swing there.",
          because: `Turn the picture upside down, and height and bend both change their sign. So the only question is toward or away, and that is decided by E − V alone, which is ${swing ? "above" : "below"} zero here.`,
        };
      },
      (r) => {
        const n = r.int(1, 7), what = r.pick(["a trap with one hollow in the middle", "a box with high walls", "a tiny crystal that holds a single electron"]);
        return {
          question: `An electron sits in ${what}. How often does the wave of the ${n === 1 ? "lowest state" : `${ORDINAL[n]} state, counted from the lowest,`} cross the zero line inside?`,
          right: [capital(TIMES[n - 1]), n === 1 ? "The lowest state is one single hill. Every crossing would mean more bend and more energy." : `The lowest state does not cross it at all, and each further state crosses it once more.`],
          wrong: [[capital(n < 7 ? TIMES[n] ?? "seven times" : "seven times"), n === 1 ? "A wave with a crossing has two loops. That is the second state." : `That is the number of loops. ${capital(["", "", "two", "three", "four", "five", "six", "seven"][n])} loops have ${n === 2 ? "one crossing" : `${["", "", "", "two", "three", "four", "five", "six"][n]} crossings`} between them.`, "lost-factor"], [n < 6 ? capital(TIMES[n + 1]) : n === 6 ? "Seven times" : "Eight times", "You also counted the walls. There the wave comes down to zero and does not cross.", "lost-factor"]],
          solution: ["The lowest energy goes with the least bend, and that is one hill without any crossing.", "The next wave that fits has one loop above the line and one below, with one crossing between them.", n === 1 ? "So the lowest state is the one with no crossing." : `Each further state has one loop more. State ${n} has ${n} loops, with ${n - 1} ${n === 2 ? "crossing" : "crossings"} between them.`],
          sense: n === 1 ? "It is like a skipping rope with a single arch." : `The more crossings, the shorter the loops, and the more energy of motion.`,
          because: "Raise the energy slowly from the bottom of the trap: the wave bends more, and one new crossing after the other comes in from the side. A level lies wherever the wave just manages to die away.",
        };
      },
      (r) => {
        const [who, top, more, trap] = r.pick([["the electron of a hydrogen atom", 13.6, 5, "hydrogen atom"], ["the outer electron of a sodium atom", 5.1, 2, "sodium atom"], ["the outer electron of a cesium atom", 3.9, 1.3, "cesium atom"], ["an electron in a trap 3.6 eV deep", 3.6, 0.7, "trap"], ["a neutron that is bound with 8 MeV in a nucleus", 8, 3, "nucleus"]] as const), unit = trap === "nucleus" ? "MeV" : "eV";
        return {
          question: `It takes at least ${top} ${unit} to free ${who}. Now it gets more than that. Which energies can it have once it is free?`,
          right: ["Any energy above the edge", "Outside the wave swings and never runs off, so no energy is ruled out."],
          wrong: [["Only certain ones, with steps as in the " + trap, "The steps came from having to die away outside. A free wave does not have to.", "levels-everywhere"], ["Zero only, since it has used up what it got", `If it gets ${num(top + more)} ${unit}, then ${top} ${unit} are used to free it, and ${more} ${unit} are left for the motion.`, "one-part-only"]],
          solution: [`While it is caught, E is below V far outside, and the wave must die away there. That gives separate levels.`, "Once it is free, E is above V everywhere far outside, and there the wave swings.", "A swinging wave never runs off, whatever the energy is. So nothing is ruled out."],
          sense: trap === "nucleus" ? "Shine on many such nuclei with gamma rays of all energies, and the free neutrons come out with all speeds." : `Shine on many such ${trap === "trap" ? "traps" : "atoms"} with ultraviolet light of all wavelengths, and the free electrons come out with all speeds.`,
          because: "Close the space in with walls very far away. Then there are levels again, but they lie so close together that nobody could tell them from no steps at all.",
        };
      },
      (r) => {
        const [who, where] = r.pick([["An electron", "a tiny crystal"], ["A neutron", "a nucleus"], ["A helium atom", "a narrow pore"], ["A proton", "a gap between two atoms"], ["An atom", "a trap made of light"]] as const);
        return {
          question: `${who} is caught in ${where}. You cool everything down as far as it can be cooled. Why does some energy of motion stay?`,
          right: ["Its wave has to come down on both sides, so it must bend, and bend is energy of motion", "The lowest state is the least bent wave that fits. It is not a flat one."],
          wrong: [["The walls still tremble a little and keep pushing it", "Think of walls that are perfectly still. The lowest state has its energy all the same.", "outside-cause"], ["It has not had enough time to lose the last bit", "Time does not help. There is no state with less energy into which it could go.", "outside-cause"], ["It cannot stay. Cold means that everything lies still", "That is true of balls. The wave of a particle at rest would be flat and endless, and so it would not be in the trap.", "little-ball"]],
          solution: ["To be caught means that the wave is as good as zero outside, on both sides.", "To be there at all means that it is not zero inside.", "So it goes up and comes down again. It has to bend.", "Bend means energy of motion. The least bend that does it gives the lowest level."],
          sense: "In a smaller trap the bend must be sharper, and the energy that stays is larger.",
          because: "With no energy of motion its momentum would be exactly zero, without any spread. Then it could not be in a small place, for spread in place times spread in momentum is never below ħ/2.",
        };
      },
    ],
    2: [
      (r) => {
        const [low, high, way1, way2, level] = r.pick([[0.28, 0.32, "upward", "downward", "0.30"], [1.15, 1.21, "downward", "upward", "1.18"], [2.5, 2.58, "upward", "downward", "2.54"]] as const);
        return {
          question: `You draw the wave in a trap from left to right. At ${low} eV its right end runs off ${way1}, and at ${high} eV it runs off ${way2}. What does this tell you?`,
          right: [`Somewhere between ${low} and ${high} eV lies an allowed energy`, "On the way from one to the other there must be an energy at which it runs off neither way. There it dies away."],
          wrong: [[`Every energy between ${low} and ${high} eV is allowed`, "For nearly all of them the wave still runs off, one way or the other. Only at one point it does neither.", "levels-everywhere"], ["Neither of the two is allowed, and more cannot be said", "More can be said. The end moves smoothly from one side to the other, so it must pass the middle.", "one-part-only"]],
          solution: ["A wave that runs off, up or down, does not describe a trapped electron. So neither of the two energies is a level.", "Raise the energy a little, and the drawn curve changes a little, without a jump.", `So on the way from ${low} to ${high} eV its end passes from one side to the other, and at one energy it runs off to neither side.`, `That energy is a level. Trying again and again in the middle, you find ${level} eV.`],
          sense: "It is like tuning: too low, too high, and the right place must be between.",
          because: "Halve the piece and look again: on one of the two halves the end still changes sides. Go on like that, and the piece shrinks to one single energy.",
        };
      },
      (r) => {
        const V = r.pick([4, 5, 8, 10]), E = r.pick([1, 2, 3]), what = r.pick(["just outside the wall of its trap", "inside a thin barrier", "in the gap between two metal tips"]);
        return {
          question: `An electron with an energy of ${E} eV is sometimes found ${what}, where V is ${V} eV. How can that be?`,
          right: ["Its wave dies away there step by step, and does not end at once", "Where E is below V the wave cannot swing, but it goes on for a short way. Its square is a small chance."],
          wrong: [[`It borrows the missing ${V - E} eV for a moment from the wall`, "Nobody lends anything. The energy is definite the whole time. The wave just does not stop at a sharp line.", "outside-cause"], ["It cannot be. The measurement must be wrong", "A ball could not be there. Electrons are found at such places all the time, and microscopes work with it.", "little-ball"]],
          solution: [`E − V is ${E} − ${V} = ${num(E - V)} eV, below zero. So the wave bends away from the zero line.`, "One curve that does so comes down ever more gently and never crosses. That is the one that fits.", "So behind the wall the wave is still there, smaller with every bit of distance.", "The square of its height is the chance to find the electron there, small but not zero."],
          sense: "The fall is quick. For an electron it takes a fraction of a nanometer, and that is why you never notice it with larger things.",
          because: "The wave may have neither a gap nor a corner at the wall. If it were zero right behind the wall, height and slope would both be zero there, and the rule would then give zero everywhere, inside too.",
        };
      },
      (r) => {
        const [light, k] = r.pick([["a particle twice as heavy", 2], ["a particle four times as heavy", 4], ["a particle nine times as heavy", 9]] as const);
        return {
          question: `You take the electron out of a trap and put ${light} into the same trap. What happens to the levels?`,
          right: ["They lie lower and closer together, and more of them fit in", "The heavy one bends more strongly for the same energy of motion, so it makes its loops with less energy."],
          wrong: [["They lie higher, because a heavier thing has more energy", "In such a trap it is the other way around. Energy of motion is p²/2m, and the mass stands below.", "upside-down"], ["They stay where they are, because the trap is the same", "The trap gives V. How strongly the wave bends for a given E − V also depends on the mass.", "one-part-only"]],
          solution: ["The rule for drawing: curvature = −(2m/ħ²)(E − V) × height.", `With ${k} times the mass the same E − V bends the wave ${k} times as strongly.`, "So the loops that have to fit into the trap are there at a smaller energy already.", "All levels move down, and at the top there is room for new ones."],
          sense: "Make it heavier and heavier, and the levels get so close that nobody sees steps any more. That is how a marble in a bowl comes out as you know it.",
          because: `In a box with very high walls the levels are n² h²/(8 m L²). Put in ${k} times the mass, and each of them is ${k} times lower.`,
        };
      },
    ],
    3: [
      (r) => {
        const who = r.pick(PEOPLE), depth = r.pick(["a tenth", "a hundredth", "a thousandth"]);
        return {
          question: `${who} makes the trap flatter and flatter, down to ${depth} of the first depth. Everything happens along one line, and V is the same on both sides. Can such a flat trap still hold an electron?`,
          right: ["Yes, there is always at least one level, just below the top", "Inside, the wave needs only a tiny bend, to go from rising very gently to falling very gently. Every hollow gives that much."],
          wrong: [["No, for the lowest level would lie above the top", "In a box with hard walls the wave must come down to zero at the walls, and that costs much. Here it may reach far out, and then it needs hardly any bend.", "one-part-only"], ["Yes, and it lies still at the bottom", "A wave that is caught has to bend, so it always has some energy of motion.", "little-ball"]],
          solution: ["Take an energy just below the top. Outside E − V is then tiny, and the wave dies away very slowly, almost flat.", "So on the left it comes in with a tiny slope upward, and on the right it must leave with a tiny slope downward.", "Between them it has to bend just a little, and inside E is above V, so it does bend the right way.", "The flatter the trap, the closer to the top you must go. But some energy always fits."],
          sense: "Such an electron is caught only loosely. Most of the time you would find it far outside the trap.",
          because: "Compare the averages for a very wide, very low hill of a wave. Its energy of motion goes down with the square of its width, but what it gains from the trap only goes down with the width itself. Make it wide enough, and the gain wins.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `The trap of the lesson has levels at 0.30, 1.18 and 2.54 eV. Now ${who} puts an endlessly high, very thin wall exactly in the middle. Which of these energies are still levels for an electron on one side?`,
          right: ["Only 1.18 eV", "At such a wall the wave must be zero. Of the three waves only the second one crosses the zero line just in the middle."],
          wrong: [["All three, because each half is still the same trap", "The wall forces the wave to zero in the middle. The first and the third wave are highest or lowest there, so they no longer fit.", "one-part-only"], ["None of them, because each half is only half as wide", "It is only half as wide, and most levels do move. But one of the old waves is zero in the middle anyway, and it does not notice the wall.", "one-part-only"]],
          solution: ["At an endlessly high wall the wave has to be zero.", "The first state never crosses the line. The third state crosses it twice, left and right of the middle. Both are far from zero in the middle.", "The second state crosses it once, and since the trap is the same on both sides, exactly in the middle.", "So this wave fits as it is, and 1.18 eV stays a level."],
          sense: "A finger laid lightly on the middle of a guitar string does the same: only the notes that are at rest there stay.",
          because: "One half is a narrower trap, so its lowest level must lie higher than 0.30 eV. And 1.18 eV with no crossing inside the half is just that lowest level.",
        };
      },
      (r) => {
        const [E, V1, V2] = r.pick([[2, 0, 1.5], [3, 1, 2.5], [2.5, 0.5, 2]] as const), near = round(E - V1, 2), far = round(E - V2, 2);
        return {
          question: `A box with high walls has a step in its floor: on the left V is ${V1} eV, on the right ${V2} eV. An electron is in a high state with E = ${E} eV. How does its wave look on the right, compared with the left?`,
          right: ["The loops are longer and higher", `On the right only ${num(far)} eV are left for the motion instead of ${num(near)} eV. So it bends less, and it is found there more often.`],
          wrong: [["The loops are shorter, because the electron stands higher there", "Higher V leaves less for the motion. Less motion means less bend, and so longer loops.", "upside-down"], ["The loops are the same, because the energy is the same everywhere", "The whole energy is the same. But the bend is set by E − V, and that differs.", "one-part-only"]],
          solution: [`On the left E − V = ${E} − ${V1} = ${num(near)} eV, on the right ${E} − ${V2} = ${num(far)} eV.`, "The bend for the height goes with E − V, so on the right it is weaker and the loops are longer.", "At the step the wave goes on without a gap and without a corner. A gentle loop that starts with the same slope climbs higher.", "So on the right the loops are longer and in general higher too."],
          sense: "A ball would be slow on the high part and spend more time there. For high states the chances of the wave come out the same way.",
          because: `De Broglie says the same: a momentum √(${num(near)} / ${num(far)}) = ${num(Math.sqrt(near / far))} times smaller means a wavelength ${num(Math.sqrt(near / far))} times longer.`,
        };
      },
      (r) => {
        const slopes = r.pick(["a neutron that hops on a mirror in the field of gravity", "an electron that is pressed against a wall by a steady electric field"]);
        return {
          question: `Think of ${slopes}. On one side there is a hard wall. On the other side V rises evenly without end. Are there steps in the energy?`,
          right: ["Yes, because at any energy E falls below V somewhere on both sides", "At the wall the wave is zero, and high up it must die away. So only certain energies fit, however large they are."],
          wrong: [["No, because there is only one wall", "The slope is a wall too, a slanted one. For every energy there is a height above which E is below V.", "one-part-only"], ["Only at low energies. High up it is free", "It would be free if V stopped rising. Here V grows without end, so it is always caught.", "levels-everywhere"]],
          solution: ["Steps come from being shut in: the wave must die away or be zero on both sides.", "On the one side is the hard wall. There the wave is zero.", "On the other side V rises evenly, so above some height E is less than V, and there the wave must die away.", "This is so for every energy, so all energies come in steps."],
          sense: r.chance(0.5) ? "For neutrons above a mirror these steps have been measured. The lowest one is about 14 millionths of a meter high." : "Physicists have seen it with very slow neutrons: they pass a slit above a mirror only if it is at least about 14 millionths of a meter high.",
          because: "Think of the ball: at any energy it goes up, turns around and comes back. A motion that always comes back is a trapped one, and a trapped wave has levels.",
        };
      },
    ],
  }),
};

// ---------- Loops in a box ----------

const BOXES = [
  ["An electron is shut in a tiny crystal", 0.1, 1.2], ["An electron is shut in a thin layer between two high walls", 0.05, 0.8], ["An electron is shut in a long molecule", 0.3, 2],
  ["A neutron is shut in a nucleus", 1, 8], ["An electron is shut in a short carbon tube", 0.1, 1],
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
        right: { value: E, why: `The energy goes with the square of the number of loops: ${n}² × ${num(E1)} = ${num(E)} ${unit}.` },
        wrong: [
          { value: n * E1, why: `You let the energy grow evenly with the number of loops. It grows with the square, so ${n} loops cost ${n * n} times as much.`, mistake: "lost-square", work: [`${n} × ${num(E1)} = ${num(n * E1)}`] },
          { value: (n - 1) ** 2 * E1, why: `You counted from zero. The lowest state is state 1 and has one loop, so state ${n} has ${n}.`, mistake: "lost-factor", work: [`${n - 1}² × ${num(E1)} = ${num((n - 1) ** 2 * E1)}`] },
          { value: E1 * (n * n - 1), why: "That is how far it lies above the lowest level. The energy itself is asked.", mistake: "stopped-early", work: [`${num(E)} − ${num(E1)} = ${num(E - E1)}`] },
          { value: E1 / (n * n), why: "You divided. More loops in the same box are bent more sharply, so the energy goes up.", mistake: "upside-down", work: [`${num(E1)} / ${n * n} = ${num(E1 / (n * n))}`] },
        ],
        typed: { unit, hint: `How many loops does state ${n} have? The bend goes with the square of that.` },
        solution: [`State ${n} has ${LOOPS(n)} in the same box, so each loop is ${n} times as short.`, `The momentum is ${n} times as large, and the energy, p²/2m, is ${n} × ${n} = ${n * n} times as large.`, `${n * n} × ${num(E1)} = ${num(E)} ${unit}.`],
        sense: "The steps get wider as you go up: 1, 4, 9, 16 times the lowest level.",
        proof: () => E1 * drawnLevel(n, 1, 1, 300) / drawnLevel(1, 1, 1, 300),
      };
    }
    if (kind === 1) {
      const f = r.pick([2, 3, 4, 5, 10]), shrink = r.chance(0.6), E = shrink ? E1 * f * f : E1 / (f * f), size = shrink ? (f === 2 ? "half" : `1/${f} of`) : `${f} times`;
      // No box is much smaller than an atom, or for a neutron than a proton.
      if (E > (unit === "eV" ? 20 : 80)) return null;
      return {
        question: `${story}. Treat it as a box with very high walls. The lowest level is ${num(E1)} ${unit}. Where would it be in a box with ${size} the length, in ${unit}?`,
        right: { value: E, why: `The length stands below the line, squared. ${shrink ? `So it is ${f}² = ${f * f} times as high` : `So it is ${f}² = ${f * f} times lower`}: ${num(E)} ${unit}.` },
        wrong: [
          { value: shrink ? E1 * f : E1 / f, why: "You let the energy change evenly with the length. The length stands squared in the formula.", mistake: "lost-square", work: [`${num(E1)} ${shrink ? "×" : "/"} ${f} = ${num(shrink ? E1 * f : E1 / f)}`] },
          { value: shrink ? E1 / (f * f) : E1 * f * f, why: `The wrong way around. ${shrink ? "In a smaller box the wave must turn around more sharply, and that costs more" : "In a longer box the wave can turn around more gently, and that costs less"}.`, mistake: "upside-down", work: [`${num(E1)} ${shrink ? "/" : "×"} ${f * f} = ${num(shrink ? E1 / (f * f) : E1 * f * f)}`] },
          { value: E1, why: "You left it where it was. The length of the box decides how sharply the wave has to bend.", mistake: "one-part-only" },
        ],
        typed: { unit, hint: "In E = n² h²/(8 m L²) the length L stands below, squared." },
        solution: [`One loop has to fill the box, so its wavelength is ${shrink ? `${f} times as short` : `${f} times as long`}.`, `The momentum is ${shrink ? `${f} times as large` : `${f} times as small`}, and the energy goes with its square: a factor of ${f * f}.`, `${num(E1)} ${shrink ? "×" : "/"} ${f * f} = ${num(E)} ${unit}.`],
        sense: shrink ? "Small boxes have high levels. That is why atoms have eV and nuclei, ten thousand times smaller, have MeV." : "The longer the box, the lower and closer its levels. In a box that you can see, nobody would notice the steps.",
        proof: () => E1 * drawnLevel(1, shrink ? 1 / f : f, 1, 300) / drawnLevel(1, 1, 1, 300),
      };
    }
    const n = r.int(2, 6), L = r.pick([0.6, 1.2, 1.8, 2.4, 3, 3.6, 6]), first = L / n;
    return {
      question: `An electron is in state ${n} of a box ${L} nm long with very high walls. How far from the left wall is the first place inside where it is never found, in nm?`,
      right: { value: first, why: `State ${n} has ${LOOPS(n)} of the same length, ${L} / ${n} = ${num(first)} nm. Between the first and the second the wave is zero.` },
      wrong: [
        { value: first / 2, why: "There the first loop has its top. That is where the electron is found most often.", mistake: "lost-factor", work: [`${L} / ${2 * n} = ${num(first / 2)}`] },
        { value: L / (n - 1), why: `You divided by the number of crossings. Between the walls there are ${LOOPS(n)}.`, mistake: "lost-factor", work: [`${L} / ${n - 1} = ${num(L / (n - 1))}`] },
        { value: 2 * first, why: "That is a whole wavelength, two loops. The wave is already zero after half of it.", mistake: "lost-factor", work: [`2 × ${L} / ${n} = ${num(2 * first)}`] },
      ],
      typed: { unit: "nm", hint: `Draw it: ${LOOPS(n)} fit between the walls. Where does the wave cross the line for the first time?` },
      solution: [`State ${n} has ${LOOPS(n)}, all of the same length.`, `So one loop is ${L} / ${n} = ${num(first)} nm long, and at its end the wave crosses the zero line.`, "Where ψ is zero, |ψ|² is zero, and the electron is never found."],
      sense: `And yet it is found on both sides of that place. It does not have to pass it like a ball.`,
      proof: () => { const E = drawnLevel(n, L, 1, 400), b = L / 4000; let before = 0, now = b, i = 1; for (; i < 4000; i++) { const after = 2 * now - before - b * b * E * now; if (after <= 0) break; before = now; now = after; } return i * b; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const n = r.int(1, 4), L = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.5, 3, 4]), E = (n * n * BOX) / L ** 2;
      if (E > 25) return null;
      return {
        question: `In a box of 1 nm with very high walls the lowest level of an electron is ${BOX} eV. How high is ${n === 1 ? "the lowest level" : `level ${n}`} in a box of ${L} nm, in eV?`,
        right: { value: E, why: `The energy goes with n² and with 1/L²: ${n === 1 ? "" : `${n * n} × `}${BOX} / ${num(L * L)} = ${num(E)} eV.` },
        wrong: [
          { value: (n * n * BOX) / L, why: "The length has to be squared too.", mistake: "lost-square", work: [`${n === 1 ? "" : `${n * n} × `}${BOX} / ${L} = ${num((n * n * BOX) / L)}`] },
          { value: n * n * BOX * L * L, why: L < 1 ? "You multiplied by the square of the length. A smaller box has higher levels." : "You multiplied by the square of the length. A larger box has lower levels.", mistake: "upside-down", work: [`${n === 1 ? "" : `${n * n} × `}${BOX} × ${num(L * L)} = ${num(n * n * BOX * L * L)}`] },
          ...(n > 1 ? [{ value: (n * BOX) / L ** 2, why: "The number of loops has to be squared too.", mistake: "lost-square", work: [`${n} × ${BOX} / ${num(L * L)} = ${num((n * BOX) / L ** 2)}`] }, { value: BOX / L ** 2, why: `That is the lowest level in this box. Level ${n} is asked.`, mistake: "stopped-early", work: [`${BOX} / ${num(L * L)} = ${num(BOX / L ** 2)}`] }] : []),
        ],
        typed: { unit: "eV", hint: "Two factors: one for the length of the box and one for the number of loops. Both are squared." },
        solution: [`In E = n² h²/(8 m L²) the length stands below, squared. For ${L} nm divide by ${L}² = ${num(L * L)}: ${BOX} / ${num(L * L)} = ${num(BOX / L ** 2)} eV is the lowest level there.`, n === 1 ? `One loop is asked, so nothing more is to be done with n.` : `Level ${n} has ${LOOPS(n)}, and that makes ${n}² = ${n * n} times as much.`, `So the energy is ${num(E)} eV.`],
        sense: L < 0.6 ? "Atoms are of about this size, and their energies are of this kind." : "Visible light has 1.7 to 3.1 eV, so such small boxes are the right size for making colors.",
        proof: () => drawnLevel(n, L, K, 400),
      };
    }
    if (kind === 1) {
      const [story, lo, hi] = r.pick(BOXES), unit = story.startsWith("A neutron") ? "MeV" : "eV", E1 = lowest(r, lo, hi), a = r.int(1, unit === "MeV" ? 2 : 4), c = a + (unit === "MeV" ? 1 : r.pick([1, 1, 3])), gap = (c * c - a * a) * E1;
      // In a box that is the same on both sides, a single photon is given off only between an even and an odd state.
      if (unit === "eV" && gap > 15) return null;
      return {
        question: `${story}. Treat it as a box with very high walls, with the lowest level at ${num(E1)} ${unit}. It goes from state ${c} down to state ${a} and gives off a photon. What energy does the photon carry, in ${unit}?`,
        right: { value: gap, why: `The photon carries the difference of the two levels: (${c}² − ${a}²) × ${num(E1)} = ${c * c - a * a} × ${num(E1)} = ${num(gap)} ${unit}.` },
        wrong: [
          { value: (c - a) ** 2 * E1, why: "You took the difference first and squared it then. Each level has its own square, and those two are compared.", mistake: "lost-square", work: [`(${c} − ${a})² × ${num(E1)} = ${num((c - a) ** 2 * E1)}`] },
          { value: (c - a) * E1, why: "You took the steps as equally high. In a box they get higher as you go up.", mistake: "lost-square", work: [`(${c} − ${a}) × ${num(E1)} = ${num((c - a) * E1)}`] },
          { value: c * c * E1, why: "That is all the energy it had above. It keeps the energy of the lower state.", mistake: "one-part-only", work: [`${c}² × ${num(E1)} = ${num(c * c * E1)}`] },
          { value: (c * c + a * a) * E1, why: "You added the two levels. The photon takes what is between them.", mistake: "upside-down", work: [`(${c * c} + ${a * a}) × ${num(E1)} = ${num((c * c + a * a) * E1)}`] },
        ],
        typed: { unit, hint: "Work out both levels. What is left over when it goes from one to the other?" },
        solution: [`State ${c}: ${c}² × ${num(E1)} = ${num(c * c * E1)} ${unit}.`, `State ${a}: ${a}² × ${num(E1)} = ${num(a * a * E1)} ${unit}.`, `Energy stays, so the photon carries the difference: ${num(c * c * E1)} − ${num(a * a * E1)} = ${num(gap)} ${unit}.`],
        sense: `The step from ${a} to ${a + 1} is ${2 * a + 1} times the lowest level, and each further step is 2 more.`,
        proof: () => { let sum = 0; for (let n = a; n < c; n++) sum += (2 * n + 1) * E1; return sum; },
      };
    }
    const n = r.int(1, 4), L = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5]), E = (n * n * 4 * BOX) / L ** 2;
    return {
      question: `An electron runs around a ring ${L} nm in circumference. Its wave must meet itself after one trip around. In a box of 1 nm with hard walls the lowest level is ${BOX} eV. What is the energy of the state on the ring with ${n === 1 ? "one whole wave" : `${n} whole waves`} around, in eV?`,
      right: { value: E, why: `Around the ring go whole waves, and each whole wave is two loops: ${2 * n} loops on ${L} nm. So ${4 * n * n} × ${BOX} / ${num(L * L)} = ${num(E)} eV.` },
      wrong: [
        { value: (n * n * BOX) / L ** 2, why: "You counted half waves, as in a box with walls. On a ring a half wave would meet itself upside down.", mistake: "lost-factor", work: [`${n * n} × ${BOX} / ${num(L * L)} = ${num((n * n * BOX) / L ** 2)}`] },
        { value: (2 * n * n * BOX) / L ** 2, why: "Twice as many loops cost four times as much, not twice as much.", mistake: "lost-square", work: [`2 × ${n * n} × ${BOX} / ${num(L * L)} = ${num((2 * n * n * BOX) / L ** 2)}`] },
        { value: (4 * n * n * BOX) / L, why: "The length has to be squared.", mistake: "lost-square", work: [`${4 * n * n} × ${BOX} / ${L} = ${num((4 * n * n * BOX) / L)}`] },
      ],
      typed: { unit: "eV", hint: "In a box half waves fit. Which waves fit on a ring? How many loops is that?" },
      solution: ["On the ring the wave must come back to the same height with the same slope. So a whole number of whole waves has to fit.", `${n === 1 ? "One whole wave is" : `${n} whole waves are`} ${2 * n} loops on a length of ${L} nm.`, `The energy goes with the square of the loops and with 1 over the square of the length: ${2 * n}² × ${BOX} / ${L}² = ${4 * n * n} × ${BOX} / ${num(L * L)} = ${num(E)} eV.`],
      sense: "Unlike a box, a ring also has a state with zero energy: a wave that is equally high all around. There are no walls that would force it down.",
      // Another way: from the momentum. The wavelength is the length divided by the number of waves, and the energy follows from the bend of such a wave.
      proof: () => { const wave = L / n, f = (x: number) => Math.cos((2 * Math.PI * x) / wave); return onTheRow(f(-wave / 500), 1, f(wave / 500), wave / 500, K); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const N = r.pick([4, 6, 8, 10, 12]), L = round(0.14 * N + r.pick([0, 0.07, 0.14, 0.21, 0.28]), 3), top = N / 2, full = top === 2 ? "levels 1 and 2" : `levels 1 to ${top}`, gap = ((2 * top + 1) * BOX) / L ** 2, wave = 1240 / gap;
    if (wave < 200 || wave > 1000) return null;
    return {
      question: `In a long molecule ${N} electrons can run along a chain ${L} nm long. Treat it as a box with very high walls, with room for two electrons in each level. (In a box of 1 nm the lowest level is ${BOX} eV.) What is the longest wavelength of light that it swallows, in nm? (Wavelength in nm = 1,240 / energy in eV.)`,
      right: { value: wave, why: `${capital(full)} are full. The smallest jump goes from ${top} to ${top + 1}: (${(top + 1) ** 2} − ${top * top}) × ${BOX} / ${num(L * L)} = ${num(gap, 4)} eV, and 1,240 / ${num(gap, 4)} = ${num(wave)} nm.` },
      wrong: [
        { value: 1240 / ((3 * BOX) / L ** 2), why: "You let an electron jump from level 1 to level 2. But level 2 is full, and so are all the others up to the last pair.", mistake: "one-part-only", work: [`3 × ${BOX} / ${num(L * L)} = ${num((3 * BOX) / L ** 2, 4)} eV`, `1,240 / ${num((3 * BOX) / L ** 2, 4)} = ${num(1240 / ((3 * BOX) / L ** 2))}`] },
        { value: 1240 / (((2 * N + 1) * BOX) / L ** 2), why: `You put one electron into each level. Two of them fit, so only ${top} levels are filled.`, mistake: "lost-factor", work: [`(${(N + 1) ** 2} − ${N * N}) × ${BOX} / ${num(L * L)} = ${num(((2 * N + 1) * BOX) / L ** 2)} eV`] },
        { value: 1240 / (((top + 1) ** 2 * BOX) / L ** 2), why: `That is the whole energy of level ${top + 1}. The electron already had the energy of level ${top}, so the light needs to bring only the difference.`, mistake: "one-part-only", work: [`${(top + 1) ** 2} × ${BOX} / ${num(L * L)} = ${num(((top + 1) ** 2 * BOX) / L ** 2)} eV`] },
        { value: gap, why: "That is the energy of the jump in eV. The wavelength is asked.", mistake: "stopped-early", work: [`${2 * top + 1} × ${BOX} / ${num(L * L)} = ${num(gap, 4)}`] },
      ],
      typed: { unit: "nm", hint: "Fill the levels from below, two electrons in each. Which is the smallest jump that is still possible? The longest wave belongs to the smallest energy." },
      solution: [`${N} electrons, two in each level: ${full} are full, and level ${top + 1} is the first empty one.`, `The smallest jump goes from ${top} to ${top + 1}. The squares differ by ${(top + 1) ** 2} − ${top * top} = ${2 * top + 1}.`, `One unit is ${BOX} / ${L}² = ${num(BOX / L ** 2, 4)} eV, so the jump takes ${2 * top + 1} × ${num(BOX / L ** 2, 4)} = ${num(gap, 4)} eV.`, `The wavelength is 1,240 / ${num(gap, 4)} = ${num(wave)} nm.`],
      sense: wave < 400 ? "That is ultraviolet, so the molecule looks colorless. Longer chains swallow visible light, as in carrots and tomatoes." : wave < 700 ? "That is visible light, so the substance has a color. Dyes are molecules of this kind." : "That is infrared. Longer chains swallow longer waves.",
      proof: () => 1240 / (drawnLevel(top + 1, L, K, 400) - drawnLevel(top, L, K, 400)),
    };
  }
  if (kind === 1) {
    const [who, k, unit, len, sizes] = r.pick([["A proton in a nucleus", 20.7, "MeV", "fm", [4, 5, 6, 8, 10, 12]], ["An electron in a thin layer of gallium arsenide", 0.57, "eV", "nm", [4, 5, 6, 8, 10, 12, 15]], ["An electron in a tiny crystal of indium antimonide", 2.72, "eV", "nm", [8, 10, 12, 15, 20]], ["A helium atom in a narrow pore", 0.00522, "meV", "nm", [0.1, 0.15, 0.2, 0.25]]] as const), L = r.pick(sizes as readonly number[]), n = r.int(1, 3), q = (n * Math.PI) / L, E = k * q * q;
    // No crystal holds an electron in a layer with more than about an electron volt.
    if (unit === "eV" && E > 1.5) return null;
    return {
      question: `${who} is shut in a length of ${L} ${len}, as in a box with high walls. For it ħ²/2m is ${k} ${unit} ${len}². What is its energy in ${n === 1 ? "the lowest state" : `state ${n}`}, in ${unit}?`,
      right: { value: E, why: `${n === 1 ? "One loop is" : `${n} loops are`} ${n === 1 ? "π" : `${n}π`} radians on ${L} ${len}, so k = ${num(q, 4)} for each ${len}. E = ${k} × ${num(q, 4)}² = ${num(E)} ${unit}.` },
      wrong: [
        { value: 4 * E, why: "You gave each loop a whole turn, 2π. A loop is half a wave, so its arrow turns only by π.", mistake: "lost-factor", work: [`k = ${2 * n}π / ${L} = ${num(2 * q, 4)}`, `${k} × ${num(2 * q, 4)}² = ${num(4 * E)}`] },
        { value: k * q, why: "The wave number has to be squared.", mistake: "lost-square", work: [`${k} × ${num(q, 4)} = ${num(k * q)}`] },
        { value: (k * n * n) / L ** 2, why: `The π got lost. ${n} divided by ${L} counts loops for each ${len}, and k counts radians.`, mistake: "lost-factor", work: [`${k} × (${n} / ${L})² = ${num((k * n * n) / L ** 2)}`] },
        { value: q, why: "That is the wave number, so many radians for each unit of length. One step is left.", mistake: "stopped-early", work: [`${n === 1 ? "" : `${n} × `}3.14 / ${L} = ${num(q, 4)}`] },
      ],
      typed: { unit, hint: "One loop is half a turn, π. How many radians is that for each unit of length? The energy is ħ²/2m times the square of it." },
      solution: [`${n === 1 ? "One loop fills" : `${n} loops fill`} the ${L} ${len}, and one loop is half a turn, π = 3.14 radians.`, `So the wave number is k = ${n === 1 ? "" : `${n} × `}3.14 / ${L} = ${num(q, 4)} for each ${len}.`, "Inside the box V is zero, so all energy is energy of motion, (ħ²/2m) k².", `E = ${k} × ${num(q * q, 4)} = ${num(E)} ${unit}.`],
      sense: unit === "MeV" ? "Nuclei have energies of just this kind, a million times those of atoms." : unit === "meV" ? "At room temperature the jostling is about 25 meV. In a pore this narrow and in the cold, the steps can be seen." : "In crystals the electron acts as if it were light, so even wide layers have steps. Lasers in every home are built on this.",
      proof: () => drawnLevel(n, L, k, 400),
    };
  }
  const a = r.int(1, 3), c = a + r.pick([1, 3]), wave = r.pick([400, 450, 500, 550, 600, 650, 800, 1000, 1200, 1500]), gap = 1240 / wave, L = Math.sqrt(((c * c - a * a) * BOX) / gap);
  return {
    question: `An electron in a box with very high walls goes from state ${c} down to state ${a} and gives off light of ${num(wave)} nm. How long is the box, in nm? (In a box of 1 nm the lowest level is ${BOX} eV. Energy in eV = 1,240 / wavelength in nm.)`,
    right: { value: L, why: `The photon has 1,240 / ${num(wave)} = ${num(gap, 4)} eV. In a box of 1 nm the jump would be ${c * c - a * a} × ${BOX} = ${num((c * c - a * a) * BOX)} eV. So L² = ${num((c * c - a * a) * BOX)} / ${num(gap, 4)} = ${num(L * L, 4)}, and L = ${num(L)} nm.` },
    wrong: [
      { value: L * L, why: "That is the square of the length. The root is still missing.", mistake: "stopped-early", work: [`${num((c * c - a * a) * BOX)} / ${num(gap, 4)} = ${num(L * L, 4)}`] },
      { value: Math.sqrt((c * c * BOX) / gap), why: `You used the whole energy of state ${c}. The photon carries only the difference to state ${a}.`, mistake: "one-part-only", work: [`√(${c * c} × ${BOX} / ${num(gap, 4)}) = ${num(Math.sqrt((c * c * BOX) / gap))}`] },
      { value: Math.sqrt(((c - a) ** 2 * BOX) / gap), why: "You took the difference of the two numbers and then squared it. Square each one, and then take the difference.", mistake: "lost-square", work: [`(${c} − ${a})² = ${(c - a) ** 2}`, `√(${(c - a) ** 2} × ${BOX} / ${num(gap, 4)}) = ${num(Math.sqrt(((c - a) ** 2 * BOX) / gap))}`] },
      { value: 1 / L, why: "The fraction is upside down. Then a wider box would send out light with more energy.", mistake: "upside-down", work: [`√(${num(gap, 4)} / ${num((c * c - a * a) * BOX)}) = ${num(1 / L)}`] },
    ],
    typed: { unit: "nm", hint: "First the energy of the photon. Then: how large would this jump be in a box of 1 nm, and what does the length do to it?" },
    solution: [`The photon carries 1,240 / ${num(wave)} = ${num(gap, 4)} eV.`, `In a box of 1 nm the jump from ${c} to ${a} is (${c * c} − ${a * a}) × ${BOX} = ${num((c * c - a * a) * BOX)} eV.`, `In a box of L nm it is that divided by L². So L² = ${num((c * c - a * a) * BOX)} / ${num(gap, 4)} = ${num(L * L, 4)}.`, `L = ${num(L)} nm.`],
    sense: `Carbon atoms in a chain stand about 0.14 nm apart, so this box is a chain of about ${Math.round(L / 0.14) + 1} atoms. Molecules like that do exist.`,
    proof: () => solve((x) => drawnLevel(c, x, K, 200) - drawnLevel(a, x, K, 200) - gap, L / 3, L * 3),
  };
};

const boxLevels: Idea = {
  id: "box-levels", name: "Loops in a box",
  spot: "A particle between hard walls: its levels, the light it sends out, the length of its box, or the places where it is never found.",
  teach: [
    "Two children swing a skipping rope. With one arch it swings slowly. If they swing it faster, it snaps into two arches, then into three. There are no two and a half arches, because both ends are held. In a box the wave is zero at both walls, and so there are only whole numbers of loops.",
    "What does a second loop cost? The box is as long as before, so each loop has only half the length. The same height over half the way means four times the bend. So the energy is four times as large. With three loops it is nine times, with ten loops a hundred times.",
    "What does a smaller box cost? The same thing for the same reason. Half the length means half as long a loop, and four times the energy. For an electron in 1 nm the lowest level is 0.376 eV. In 0.5 nm it is 1.5 eV, in 0.1 nm it is 37.6 eV.",
    "With these two squares you can work out everything about the box: n² above, L² below. A jump from one level to another gives light whose energy is the difference of two such numbers.",
  ],
  see: {
    demo: { plot: "well" },
    guess: "In state 1 the electron is most likely in the middle. Is it still so in state 2, in state 3 and in state 4? Guess for each one, then look at the chance in the middle of the box.",
    saw: "In states 1 and 3 there is a top in the middle, in states 2 and 4 there is zero. An odd number of loops has one in the middle, and an even number has a crossing there. Look at the energies too: 1, 4, 9 and 16 times the lowest.",
  },
  plan: [
    "Count the loops: state n has n loops, and each one is half a wave.",
    "Take a known level and scale it: times n², divided by the square of the length.",
    "For light, take the difference of two levels, each with its own square.",
    "With several electrons, fill the levels from below, two in each.",
    "Check: a smaller box and more loops must both give more energy.",
  ],
  say: {
    ask: "Tiny crystals of the same material shine blue when they are very small and red when they are a bit larger. Why?",
    points: ["The electron is shut in the crystal as in a box", "In a smaller box the wave must bend more sharply", "So the levels lie farther apart", "Larger steps give light with more energy, which is bluer"],
    model: "The electron in such a crystal is shut in, like a wave in a box. In a very small crystal its loops are short, so they bend sharply, and the levels lie far apart. When it goes down from one to the next, the light gets a lot of energy, and that is blue. In a larger crystal the steps are smaller, and the light is red. (The material sets a fixed part of the energy, and the squeezing adds the rest.)",
  },
  step: "The levels of a box",
  before: { lesson: "modes", what: "whole numbers of half waves on a string that is held at both ends" },
  make: boxProblems,
};

// ---------- A guess that nature confirmed ----------

const oneLaw: Idea = {
  id: "one-law", name: "A guess that nature confirmed", concept: true,
  spot: "The question is where Schrödinger's equation comes from, why we trust it, what its parts mean, or where it stops being right.",
  teach: [
    "You find an old lock and no key. You cannot derive the key from other keys. You look at the lock, file a key that seems right, and try. If it opens this lock and then a hundred others of the same maker, you trust it. That is how the basic laws of physics are found.",
    "What did Schrödinger look at? At de Broglie's rule, that a momentum p goes with a wave number p/ħ, and at the energy of motion, p²/2m. A wave whose bend gives k² and whose turning gives the energy has to follow an equation like his. We came to it another way, from an electron that hops along a row of atoms. Neither way is a proof. Empty space is not a crystal.",
    "Then he tried it on hydrogen, and all the known levels came out: 13.6 eV, a quarter of it, a ninth of it. Since then it has opened lock after lock, in chemistry, in metals, in lasers.",
    "Every key has locks that it does not fit. This one was filed for slow particles, with p²/2m. It knows nothing of spin or of magnetic fields unless you add them, and it cannot make or swallow a photon. Knowing where a law stops is a part of knowing the law.",
  ],
  see: {
    demo: { plot: "finegrid" },
    guess: "Leave the distance between neighbors at 0.75. A small k is a long wave, a large k a short one. Where will an electron on the row behave as in empty space: at the left, at the right, or nowhere? Guess, and then compare the two curves.",
    saw: "At the left they lie nearly on each other. At k = 1 a wave is 6.3 long, more than eight distances between neighbors, and the row gives 0.95 in place of 1. At k = 4 a wave is only about two distances long, and the row gives 7.1 in place of 16. So the equation holds for long waves, atoms or not. Short waves show where it stops.",
  },
  plan: [
    "Is the question about where the law comes from? Then: a guess, led by older hints and confirmed by experiment.",
    "Is it about what a term means? The bend is energy of motion, V ψ is stored energy, iħ dψ/dt is the turning.",
    "Is it about where it holds? Ask: is it slow, is the number of particles fixed, does spin matter?",
    "In a crystal ask: is the wave long compared with the distance of the atoms? Then the same law holds with another mass.",
  ],
  say: {
    ask: "If nobody ever proved Schrödinger's equation, why do we believe it?",
    points: ["Basic laws cannot be derived from older ones", "It was a guess with good reasons", "What it predicts has been measured again and again", "It is trusted where it was tested, and we know where it fails"],
    model: "Nobody can prove a basic law, for there is nothing deeper to derive it from. What one can do is work out what it predicts and measure it. It gave the levels of hydrogen, then those of molecules, how metals conduct, how lasers work, and the numbers were right every time. We also know where it goes wrong, for example close to the speed of light.",
  },
  step: "How it was found",
  before: { lesson: "crystal-electrons", what: "the law for an electron on a row of atoms, and what an effective mass is" },
  make: fromCases({
    1: [
      (r) => {
        const [found, what] = r.pick([["the energies of the hydrogen atom", "They were known to many digits from the colors of its light."], ["how strongly two hydrogen atoms hold together", "Chemists had measured it long before."], ["how often an electron gets through a thin barrier", "It is measured in every tunneling microscope."]] as const);
        return {
          question: `With Schrödinger's equation one can work out ${found}, and the result agrees with what is measured. What does this do for the equation?`,
          right: ["It is a reason to trust it. The more such tests it passes, the more", `${what} A law that was guessed has to earn trust in this way.`],
          wrong: [["It proves the equation, and now it holds everywhere", "One test speaks for it in this place. Near the speed of light it still fails.", "finished-law"], ["Nothing, since the equation was derived from Newton's laws anyway", "It was not. Newton's laws cannot give these numbers at all.", "finished-law"]],
          solution: ["The equation was a guess, so it has to be tested.", `Here is such a test: work out ${found}, then compare with what was measured.`, "It agrees. That makes the guess more trustworthy, for these things and for similar ones.", "It does not make it a theorem. Another test can still show where it stops."],
          sense: "It is like a map. You trust it after it has brought you home many times, and still it may have a wrong corner.",
          because: "A single number that did not fit would be enough to show that something is missing. A thousand that fit cannot rule out that one.",
        };
      },
      (r) => {
        const fine = r.shuffle(["an electron in a hydrogen molecule", "an electron in a tiny crystal", "a slow neutron that passes two slits", "a cold atom in a trap made of light"]).slice(0, 2);
        const [bad, reason, why] = r.pick([
          ["an electron at 99 percent of the speed of light", "It takes the energy of motion to be p²/2m. So fast a particle has another rule.", "At such a speed the true energy of motion is about twelve times as large as ½ m v²."],
          ["an atom that sends out a photon that was not there before", "The equation always keeps the same number of particles. It has no place for one that is made.", "A wave function for one electron stays a wave function for one electron, however long you wait."],
          ["two gamma photons that turn into an electron and a positron", "Particles are made and swallowed here, and the equation always keeps the same number.", "And photons move at the speed of light, while the equation was made for slow particles with a mass."],
        ] as const);
        return {
          question: "For which of these is Schrödinger's equation, as you learned it, not good enough?",
          right: [capital(bad), reason],
          wrong: [[capital(fine[0]), "This is slow, and the number of particles stays the same. That is just what the equation is for.", "finished-law"], [capital(fine[1]), "Here it works very well. It is slow, and nothing is made or swallowed.", "finished-law"]],
          solution: ["Ask two questions: is it slow compared with light, and does the number of particles stay the same?", `For ${fine[0]} and for ${fine[1]} both answers are yes.`, `For ${bad} at least one of them is no. ${reason}`],
          sense: "To know where a law ends is as useful as to know the law.",
          because: why,
        };
      },
      (r) => {
        const [term, right, w1, w2] = r.pick([
          ["−(ħ²/2m) ∂²ψ/∂x²", "The energy of motion, read off the bend of the wave", "The stored energy at each place", "How fast the arrow turns in time"],
          ["V(x) ψ", "The stored energy at each place", "The energy of motion, read off the bend of the wave", "How fast the arrow turns in time"],
          ["iħ ∂ψ/∂t", "How fast the arrow turns in time, which is the whole energy", "The energy of motion, read off the bend of the wave", "The stored energy at each place"],
        ] as const);
        return {
          question: `Schrödinger's equation is iħ ∂ψ/∂t = −(ħ²/2m) ∂²ψ/∂x² + V(x) ψ. What does the part ${term} stand for?`,
          right: [right, term.startsWith("i") ? "For a state of definite energy it is just E ψ, and it is the sum of the two terms on the right." : term.startsWith("V") ? "V is the potential energy a particle has at x, and it multiplies the arrow there." : "A wave that bends strongly for its height has a short wavelength, so a large momentum."],
          wrong: [[w1, term.startsWith("V") ? "For that you need the curvature. V(x) ψ contains only the height itself." : term.startsWith("i") ? "The energy of motion is the first term on the right. This one stands alone on the left and holds all of the energy." : "That is the other term. Here stands the second derivative, the curvature.", "lost-factor"], [w2, term.startsWith("i") ? "The stored energy is the last term on the right." : "That is the left side, with ∂t in it. This term has no time in it.", "lost-factor"]],
          solution: ["Look at what is done to ψ in each term.", "∂/∂t asks how the arrow changes in time. For a definite energy it turns at a rate set by E.", "∂²/∂x² asks how the wave bends along the line. That is the energy of motion.", "V(x) ψ is only the arrow times a number that belongs to the place. That is the stored energy."],
          sense: "In words: whole energy = energy of motion + stored energy. It is an old friend in a new coat.",
          because: "Test it with an even wave where V is zero: then the turning in time and the bend must give the same number, ħ²k²/2m, and that is p²/2m.",
        };
      },
      (r) => {
        const k = r.pick([2, 3, 4, 5, 10]), who = r.pick(PEOPLE);
        return {
          question: `${who} puts the atoms of a row ${k} times as close together. The electron is to move just as before, so that long waves have the same energy. What must happen to the strength A of the hops?`,
          right: [`It must become ${k * k} times as large`, `The bracket, neighbors minus twice me, gets ${k * k} times smaller for the same wave. A × bracket has to stay.`],
          wrong: [[`It must become ${k} times as large`, "The hops are shorter by that factor. But the bracket is a change of the slope over a short way, so the distance counts twice.", "lost-square"], ["It must stay as it is, since the electron is the same", "Then an electron with ever shorter hops would hardly get anywhere.", "one-part-only"], [`It must become ${k * k} times smaller`, "Then the change would be smaller twice over, once through the bracket and once through A.", "upside-down"]],
          solution: ["The change of an amplitude is −A × (left + right − 2 × middle).", `For the same smooth wave the bracket is b² × curvature. With b ${k} times smaller it is ${k * k} times smaller.`, `To give the same change, A must be ${k * k} times as large.`, "So A b² keeps its value, and we call that value ħ²/2m."],
          sense: `Half the distance, four times the strength. That is the rule from the lesson, here with a factor of ${k}.`,
          because: "Take the energy of a long wave on the row, A (k b)². It contains only A b², so the energy stays if that product stays.",
        };
      },
    ],
    2: [
      (r) => {
        const [crystal, b, m] = r.pick([["silicon", 0.5, "about a quarter"], ["gallium arsenide", 0.6, "about a fifteenth"], ["indium antimonide", 0.6, "about a seventieth"]] as const), wave = r.pick([20, 30, 50]);
        return {
          question: `In ${crystal} similar atoms lie about ${b} nm apart. An electron moves through it with a wavelength of ${wave} nm. What does Schrödinger's equation say about it?`,
          right: ["The same as for an electron in empty space, only with another mass", `Over ${b} nm so long a wave hardly changes, so it does not notice the single atoms. What they do goes into the number m*.`],
          wrong: [["Nothing, because a crystal is not empty space", "You looked at the atoms and not at the length of the wave. So long a wave does not notice them, and for it the law keeps its form.", "one-part-only"], ["The same as in empty space, with the same mass, because it is the same electron", `Hopping is easier or harder than flying. Here it moves as if it had ${m} of its mass.`, "one-part-only"]],
          solution: [`Compare the wavelength with the distance of the atoms: ${wave} / ${b} is ${num(wave / b)}, so many atoms lie within one wave.`, "From atom to atom the amplitude changes very little, so the bracket is as good as b² × curvature.", "Then the law for the row has the same form as in empty space.", "Only A b² has its own value there. We write it as ħ²/(2m*), and that is the effective mass."],
          sense: "That is how engineers calculate transistors and tiny lasers: as if the crystal were empty and the electron light.",
          because: `Look at the energy curve of the row, 2A (1 − cos kb). For k b = 2π × ${b} / ${wave} = ${num((2 * Math.PI * b) / wave)} it is as good as a parabola, as for a free particle.`,
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `${who} says: "We found the equation by letting the atoms of a crystal come together. So it has been proved for empty space." What is wrong with that?`,
          right: ["Empty space is not a crystal, and we chose A b² so that the right mass came out", "It is a way to make a good guess. Whether it is right is decided by experiments."],
          wrong: [["Nothing, it is a full proof", "A proof would have to start from something known about empty space. We started from hopping between atoms that are not there.", "finished-law"], ["The equation should have been derived from Newton's laws first", "That is not possible. They follow from it for large things, and not the other way around.", "finished-law"]],
          solution: ["Follow the steps: we began with an electron that hops from atom to atom.", "Then we took the atoms away in our minds and made the hops stronger, just so much that something was left.", "That number we set equal to ħ²/2m, because then the energy came out as p²/2m.", "So we put in what we wanted to have. That is honest guessing, and no proof."],
          sense: "Schrödinger's own way was different, and it was a guess as well. Both ways end at the same equation, and that is encouraging.",
          because: "Suppose that nature had another law for electrons in space, with a fourth derivative as well. Our way through the crystal would not have warned us.",
        };
      },
      (r) => {
        const thing = r.pick(["a marble in a bowl", "a planet on its way around the Sun", "a thrown ball"]);
        return {
          question: `What does Schrödinger's equation have to do with Newton's laws, say for ${thing}?`,
          right: ["For large things its answers turn into those of Newton's laws", "A lump of a wave for something so heavy stays tiny, and its middle moves as Newton's laws say."],
          wrong: [["It was derived from Newton's laws", "Then it could not say anything new. Sharp levels, for one thing, are not in Newton's laws.", "finished-law"], ["It has refuted them, so they must not be used for such things any more", "For large things they are as good as ever. The new law gives the same answers there, and it had to, or it would be wrong itself.", "finished-law"]],
          solution: ["A new law must also explain why the old one worked so well.", `For ${thing} the mass is enormous, so the waves are far shorter than anything we could see.`, "The lump of waves then hardly spreads, and its middle moves as the force tells it.", "So Newton's laws come out of the equation, for large things."],
          sense: "It is like geometry on the Earth: in your garden the ground may be taken as flat, though the Earth is round.",
          because: "If it gave anything else for large things, it would have been thrown away in 1926, for those have been measured for centuries.",
        };
      },
    ],
    3: [
      (r) => {
        const [what, off, how] = r.pick([["the energies of the hydrogen atom", "about 1 part in 100,000", "The electron of hydrogen moves at 1/137 of the speed of light, and a quarter of the square of that is 1.3 parts in 100,000"], ["the energies of the innermost electrons of gold", "about a tenth", "Those of gold move at 0.58 of it, and a quarter of the square is 8 percent"], ["the energies of the innermost electrons of lead", "about a tenth", "Those of lead move at 0.6 of it, and a quarter of the square is 9 percent"]] as const);
        return {
          question: `Very careful measurements of ${what} differ from Schrödinger's equation by ${off}. What do you conclude?`,
          right: ["The equation leaves something out here, such as fast motion and spin", "It was made with p²/2m and without spin. Dirac's equation has both in it and fits much better."],
          wrong: [["The equation has been refuted and must not be used any more", "It remains an excellent law for slow electrons. We only have learned where it stops.", "finished-law"], ["The measurements must be wrong, for the equation has been proved", "It was never proved. When a law and good measurements disagree, the law has to give way.", "finished-law"]],
          solution: ["A small difference that comes again and again is a hint, not a mistake.", "Ask what the equation left out: relativity, since it uses p²/2m, and the spin of the electron.", "Both matter more where electrons are fast, and near a heavy nucleus they are very fast.", "With Dirac's equation most of the difference is explained."],
          sense: "In the lightest atoms the electron moves at about a hundredth of the speed of light, and the difference is tiny. In gold it is over half the speed of light.",
          because: `What relativity changes goes with the square of the speed, counted in speeds of light. ${how}. That is the size of what was found, so it is no accident.`,
        };
      },
      (r) => {
        const [term, name] = r.pick([["a sum over all places y of H(x, y) ψ(y) Δy", "far hops"], ["an extra term with the fourth derivative of ψ", "a fourth derivative"]] as const);
        return {
          question: `Somebody proposes another law, in which the change of the arrow at x also has ${term}. How would you find out whether nature works like that?`,
          right: ["Work out what it would change, for example in the levels of hydrogen, and compare with measurements", "It would still be quantum mechanics. Only experiment can say which of the possible laws is the real one."],
          wrong: [["By asking whether it follows from Schrödinger's equation", "It does not have to. That equation was itself a guess, so it cannot be the judge.", "finished-law"], ["It must be wrong, since quantum mechanics allows only the second derivative", `The rules of amplitudes also allow ${name}. That slow particles do without is something we learned by measuring.`, "finished-law"]],
          solution: ["The general rules say only this: the change of one amplitude is a sum over all amplitudes, each with its number.", "Schrödinger's equation is one special choice of these numbers: the neighbors right beside x, and x itself.", "Another choice gives other energies, for example for short waves.", "So work them out and measure. So far the simplest choice fits slow particles very well."],
          sense: name === "far hops" ? "For electrons in a crystal such extra terms are needed, because the hops there really do have a length. In empty space no trace of far hops has been found." : "In empty space there really is a tiny term like this. Relativity brings it in, and it shows in very careful measurements of hydrogen. For slow particles it is far too small to matter.",
          because: "Two laws that never differ in any measurement would be one law in two ways of writing. So if they do differ, a measurement can choose between them.",
        };
      },
      (r) => {
        const b = r.pick([0.3, 0.4, 0.5]), few = r.pick([2, 2.5, 3]), wave = round(b * few);
        return {
          question: `Atoms stand ${b} nm apart in a row. The wave of an electron on it is only ${num(wave)} nm long. Can you use Schrödinger's equation with an effective mass?`,
          right: ["No, because the wave is so short that it notices every single atom", `Only ${few} atoms fit into one wave. The bracket is then no longer b² × curvature.`],
          wrong: [["Yes, because the law for the row always turns into that equation", "It does so only when the wave is much longer than the distance of the atoms.", "finished-law"], ["Yes, but with the mass of a free electron, since short waves have a lot of energy", "On the row the energy cannot rise above the top of the band, so nothing like a free electron comes out.", "one-part-only"]],
          solution: [`One wave holds ${wave} / ${b} = ${few} atoms. From one atom to the next the arrow turns by ${num(360 / few)}°.`, "The three points of the bracket are then far apart compared with the wave, so they do not give the curvature.", `The energy of the row is 2A (1 − cos kb), with kb = ${num(360 / few)}°. That is ${num(2 * (1 - Math.cos((2 * Math.PI) / few)))} A.`, `The rule with the effective mass would give A (kb)² = ${num(((2 * Math.PI) / few) ** 2)} A, much too much.`],
          sense: "The bend rule works for waves of twenty atoms and more. At two atoms for each wave the band ends, and there is nothing shorter.",
          because: "Draw it: with so few points for each wave, a still shorter wave goes through the very same heights. The row cannot tell the two apart, but in empty space they have very different energies.",
        };
      },
    ],
  }),
};

// ---------- One wave for all of them ----------

const sharedWave: Idea = {
  id: "shared-wave", name: "One wave for all of them", concept: true,
  spot: "Two or more particles are described together, or the question is what kind of thing the wave is: stuff in space, or possibilities.",
  teach: [
    "Two friends often go out for a coffee, and there are ten cafés. Where is Ana? A list of ten chances answers that. Where is Bo? Another list of ten. But now you hear that they always sit together. In which of your twenty numbers can you write that down? In none. You need a table with ten rows and ten columns, one entry for each pair: Ana here, Bo there.",
    "It is the same with two electrons, only with arrows instead of chances. The wave gives one amplitude for each pair of places: this one here and that one there at the same time. To name such a pair in space takes three numbers and three more, so six.",
    "So the wave cannot be a ripple of something in the room, for no room has six directions. It is a list of possibilities, and the square of each arrow is a chance. When you look, you always find whole electrons.",
    "The price is high. With ten points along each direction one electron needs 1,000 entries, two need a million, three a billion. Every further electron makes the list a thousand times longer. That is why large molecules cannot be worked out exactly.",
  ],
  plan: [
    "How many particles are there? Three numbers for each of them name one entry of the wave.",
    "Read one entry aloud: this one here and that one there, at the same time.",
    "Square it to get the chance of the whole situation.",
    "For one particle alone, add up all the entries that have it in this place.",
    "Never cut the electron into parts. Only the chance is spread out.",
  ],
  say: {
    ask: "Is the wave function a kind of cloud that fills the room?",
    points: ["For one electron it can look like that", "But a detector always finds the whole electron", "For two electrons the wave needs six numbers for one point", "It is a list of possibilities"],
    model: "For one electron you can draw it as a cloud, but the cloud is not made of electron. Whoever looks finds the whole electron in one place. And for two electrons there is one single wave that gives an arrow for each pair of places, so one point of it is named by six numbers. A cloud in a room cannot do that. It is a list of what is possible.",
  },
  step: "What is it a wave of?",
  before: { lesson: "identical-particles", what: "how two particles are described by one amplitude for both" },
  make: fromCases({
    1: [
      (r) => {
        const [what, n] = r.pick([["the two electrons of a helium atom", 2], ["the three electrons of a lithium atom", 3], ["the six electrons of a carbon atom", 6], ["the eight electrons of an oxygen atom", 8], ["the ten electrons of a water molecule", 10], ["the two electrons that hold a hydrogen molecule together", 2], ["the four electrons of a beryllium atom", 4]] as const);
        return {
          question: `You want to write down the wave function of ${what}. Leave the spin out. How many numbers do you need to name one point of it?`,
          right: [`${3 * n}`, `Three for the place of each electron, and there are ${n}: 3 × ${n} = ${3 * n}.`],
          wrong: [["3", "Three numbers name one place in a room. But the wave gives an arrow for all places together, one for each electron.", "fog-in-space"], [`${n}`, `One number for each electron is enough only if they sit on a line. In space each one needs three.`, "one-part-only"], [`${n + 3}`, `You added. Every one of the ${n} electrons needs its own three numbers.`, "own-wave-each"]],
          solution: ["One entry of the wave says: this electron here, that one there, and so on, all at the same time.", "To say where one electron is takes three numbers, x, y and z.", `For ${n} electrons that is 3 × ${n} = ${3 * n} numbers.`],
          sense: `So this wave lives in ${3 * n} dimensions. Nobody can draw it, but one can calculate with it.`,
          because: `Take one electron away, and the point is named by ${3 * n - 3} numbers. Each electron brings three more, whatever the others do.`,
        };
      },
      (r) => {
        const [what, how] = r.pick([["spread over a whole benzene ring", "a sharp needle that feels for it at one spot of the ring"], ["spread over a screen as a pattern of stripes", "a grid of a million tiny counters on the screen"], ["spread over a long molecule", "a flash of X-rays that knocks it out somewhere"]] as const), n = r.pick([10, 100, 1000]);
        return {
          question: `The wave of a single electron is ${what}. You look for it with ${how}. What do you find?`,
          right: ["A whole electron wherever it turns up, never a part of one", "What is spread out is the chance. The electron itself has never been found in parts."],
          wrong: [[`A little of its charge in each place, one ${n === 10 ? "tenth" : n === 100 ? "hundredth" : "thousandth"} here and one there`, "Charges like that have never been found on an electron. Each click is a whole one.", "fog-in-space"], ["Nothing at all, since a wave cannot be caught", "It is caught all the time. Each time one counter clicks, and the wave says how often it is this one.", "fog-in-space"]],
          solution: ["|ψ|² × size of the place is the chance to find the electron there.", "Chance means: if you do it many times, so often it is there.", "In a single try it is there or not. If it is there, it is all of it, with its whole charge and its whole mass."],
          sense: "Do it with a thousand electrons one by one, and the dots together draw the pattern of |ψ|².",
          because: "Send in one electron and count all the clicks of all the counters: one. If it came in parts, several counters would share it.",
        };
      },
      (r) => {
        const [a, b] = r.pick([["An electron", "a proton"], ["A neutron", "a proton"], ["An electron", "an atom"], ["Two electrons", ""]] as const), pair = b ? `${a} and ${b}` : a, place = r.pick(["fly apart after a collision", "bounce off each other and separate", "hit each other and move away from each other"]);
        return {
          question: `${pair} ${place}. Now they are far apart. How do you describe them?`,
          right: ["By one wave function for both of them together", "They have met, so where one of them is found says something about the other. The one wave has an arrow for each pair of places."],
          wrong: [["By a wave function for each, because they are far apart now", "Being far apart does not undo the link. Their momenta still have to add up to what they were.", "own-wave-each"], ["By one wave in the room that is the sum of both", "A sum in the room could not say that when one is on the left, the other one is on the right.", "fog-in-space"]],
          solution: ["Before they met, each could have its own wave.", "The collision links them. If one went to the left, the other one went to the right, since momentum is conserved.", "So possible pairs are: left and right, right and left. Not possible are left and left, right and right.", "Only an arrow for each pair can say that. That is one wave for both."],
          sense: "It would be like two dice that always show seven together. A list for each die alone cannot say so.",
          because: "Give each a wave of its own, half left and half right. Then both would be on the left in a quarter of all cases, and momentum would not be conserved.",
        };
      },
      (r) => {
        const x = r.pick([2, 3, 5]), y = r.pick([7, 8, 9]), d = r.pick(["0.01", "0.02", "0.1"]);
        return {
          question: `Two particles on a line have the wave function ψ(x₁, x₂). What is |ψ(${x}, ${y})|² × ${d} × ${d}, all in nm?`,
          right: [`The chance of the first near ${x} nm and the second near ${y} nm`, "Both at the same time: one entry stands for one pair of places. With the two widths it is a chance."],
          wrong: [[`The chance to find some particle near ${x} nm or near ${y} nm`, "It is not \"or\". One entry says where both of them are at the same time.", "own-wave-each"], [`How much of the particles is spread between ${x} and ${y} nm`, "The two numbers are not the ends of a piece. They are the places of the two particles.", "fog-in-space"]],
          solution: ["The first number is the place of the first particle, the second number the place of the second one.", `So ψ(${x}, ${y}) is the arrow for: first at ${x}, second at ${y}.`, `Its square is a chance for each nm of the first place and each nm of the second one. Times ${d} and times ${d} it is a chance.`],
          sense: "Add up all pairs of strips and you get 1, for both of them are somewhere.",
          because: `Turn the numbers around, ψ(${y}, ${x}), and you have another situation: the first near ${y}, the second near ${x}. For an "or" the order could not matter.`,
        };
      },
    ],
    2: [
      (r) => {
        const g = r.pick([10, 100]), n = r.pick([2, 3, 4, 5]), one = g === 10 ? 3 : 6;
        return {
          question: `You put ${g} points along each of the three directions. How many arrows do you need to store the wave function of ${n} electrons together?`,
          right: [`10${raised(one * n)}`, `One electron has ${g === 10 ? "10³" : "100³ = 10⁶"} places. For ${n} of them you need every combination: 10${raised(one)} multiplied ${n} times.`],
          wrong: [[`${n} × 10${raised(one)}`, "That is a list for each electron alone. It cannot say what one does when the other is here or there.", "own-wave-each"], [`10${raised(one)}`, "That is the number of points in the room. The wave has an arrow for each combination of places.", "fog-in-space"], [`10${raised(g === 10 ? n : 2 * n)}`, "You gave each electron only one direction. In space there are three.", "one-part-only"]],
          solution: [`In space there are ${g} × ${g} × ${g} = 10${raised(one)} places for one electron.`, `For each place of the first one the second one can be at any of 10${raised(one)} places, and so on.`, `So you multiply: 10${raised(one)}, ${n} times. That is 10${raised(one * n)}.`],
          sense: one * n <= 9 ? "A good computer can still do that." : one * n <= 12 ? "That is a trillion numbers or so, the limit for a large computer." : "No computer has room for so many numbers.",
          because: `Count the digits: each electron adds ${one} zeros to the number, so ${n} electrons make ${one * n} zeros.`,
        };
      },
      (r) => {
        const a = r.pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), b = r.pick([0.3, 0.4, 0.6, 0.7]), linked = r.chance(0.5), shift = r.pick([0.05, 0.1]), k = linked ? shift : 0, t = [a * b + k, a * (1 - b) - k, (1 - a) * b - k, (1 - a) * (1 - b) + k].map((x) => round(x * 100, 3));
        if (t.some((x) => x < 2)) return { question: "Two electrons are each found left or right. Both left happens in 50 percent of the tries, both right in 50 percent. Can each of them have a wave of its own?", right: ["No, the two are linked", "Each alone is half left and half right. With waves of their own they would be found on different sides half of the time."], wrong: [["Yes, each one is half left and half right", "That is true of each alone. But then left right would have to occur too, and it never does.", "own-wave-each"], ["Yes, since there are two electrons, there must be two waves", "The number of electrons says how many places you must name, and not how many waves there are.", "own-wave-each"]], solution: ["Each one alone is found left in 50 percent of the tries.", "If they had nothing to do with each other, both left would occur in 50 percent of 50 percent, so 25 percent.", "It occurs in 50 percent. So they are linked, and only one wave for both can say that."], sense: "It is like two friends who always take the same train.", because: "Left right never occurs. For separate waves one of the two factors would have to be zero, and then left left or right right could not occur either." };
        return {
          question: `Two particles are each found left or right. The chances for the pairs are: left left ${num(t[0])} percent, left right ${num(t[1])}, right left ${num(t[2])}, right right ${num(t[3])}. (The first word is for the first particle.) Do these chances fit two particles that each have their own wave and know nothing of each other?`,
          right: linked ? ["No, they are linked", `The first is left in ${num(100 * a)} percent, the second in ${num(100 * b)}. Without a link both would be left in ${num(100 * a * b)} percent, not in ${num(t[0])}.`] : ["Yes, every pair is just the product of the two single chances", `The first is left in ${num(100 * a)} percent, the second in ${num(100 * b)}, and ${num(a)} × ${num(b)} = ${num(a * b)}, just what the table says. The other three fit as well.`],
          wrong: linked ? [["Yes, because all four pairs occur", "That is not enough. They must also occur as often as the single chances, multiplied, say.", "own-wave-each"], ["Yes, because the four chances add up to 100 percent", "They always do, with a link or without.", "one-part-only"]] : [["No, because the four chances are different", "They may well differ. If the first is more often on one side, the pairs with that side are more frequent.", "one-part-only"], ["No, because two particles always share one wave that cannot be taken apart", "Things that have never met can each have a wave of their own. Then the wave for both is the product of the two.", "own-wave-each"]],
          solution: [`First alone: left in ${num(t[0])} + ${num(t[1])} = ${num(100 * a)} percent.`, `Second alone: left in ${num(t[0])} + ${num(t[2])} = ${num(100 * b)} percent.`, `Without a link the chances multiply: both left in ${num(a)} × ${num(b)} = ${num(a * b)}, so ${num(100 * a * b)} percent.`, linked ? `The table says ${num(t[0])} percent. So where one of them is says something about the other.` : `The table says ${num(t[0])} percent, and the other three pairs fit too. Knowing one tells you nothing about the other.`],
          sense: linked ? "With a link you need the whole table. Two short lists cannot replace it." : "Then two short lists are enough. That is why one likes to pretend that electrons do not notice each other.",
          because: linked ? `Look only at the tries with the first one left: the second is left in ${num(t[0])} of ${num(100 * a)}, a share of ${num(t[0] / (100 * a))}. In all tries its share is ${num(b)}. So the first one does tell something.` : `Look only at the tries with the first one left: the second is left in ${num(t[0])} of ${num(100 * a)}, a share of ${num(t[0] / (100 * a))}. In all tries its share is the same.`,
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `${who} thinks as Schrödinger did at first: the electron is really spread out like a fog, and |ψ|² says how thick the fog is. Which experience speaks against it most clearly?`,
          right: ["Every detector finds a whole electron or none, never a part of one", "A fog can be divided. An electron that is found has its whole charge in one place."],
          wrong: [["Electrons make a pattern of stripes behind two slits", "That fits a fog quite well, for a fog could go through both slits. What does not fit is that the pattern is made of single dots.", "fog-in-space"], ["The electron is too small for anyone to see the fog", "Being small says nothing about it. What counts is what a detector finds when it looks.", "fog-in-space"]],
          solution: ["Say what the fog picture predicts: each small detector catches a small part of the charge.", "Say what is found: one detector gets everything, the others get nothing.", "Which one it is changes from try to try, and |ψ|² says how often each of them has its turn.", "So |ψ|² is a chance and not an amount of stuff. That was Born's idea in 1926."],
          sense: "The fog picture is still handy for drawing atoms, as long as you read it as a map of chances.",
          because: "With two electrons the fog picture fails for another reason too: one entry of the wave belongs to two places at once, and a fog has a thickness at one place.",
        };
      },
    ],
    3: [
      (r) => {
        const [ll, lr, rl, rr] = r.pick([[30, 20, 10, 40], [10, 40, 30, 20], [45, 5, 15, 35], [20, 60, 10, 10], [15, 35, 45, 5], [40, 10, 20, 30], [5, 45, 25, 25]] as const), left = ll + lr;
        return {
          question: `Two linked particles are found in these pairs: left left ${ll} percent, left right ${lr}, right left ${rl}, right right ${rr}. (The first word is for the first particle.) In one try you find the first one on the left. What is now the chance that the second one is on the left too?`,
          right: [`${num((100 * ll) / left)} percent`, `Only the pairs with the first one left are still possible, ${ll} and ${lr}. Of these ${left}, ${ll} have the second one left.`],
          wrong: [...((100 * ll) / left !== ll ? [[`${ll} percent`, "That is the chance for both before you looked. You already know that the first one is left, so the other pairs are out.", "one-part-only"] as [string, string, string]] : []), ...(ll + rl !== ll && Math.abs(ll + rl - (100 * ll) / left) > 1 ? [[`${ll + rl} percent`, "That is how often the second one is left in all tries. But the two are linked, and you know something about the first.", "own-wave-each"] as [string, string, string]] : []), ["50 percent", "Left and right are two possibilities, but the table says that they are not equally likely.", "one-part-only"] as [string, string, string]].filter((w) => w[0] !== `${num((100 * ll) / left)} percent`),
          solution: [`Cross out the pairs with the first one right. Two pairs remain: left left with ${ll} percent, and left right with ${lr} percent.`, `Together that is ${left} percent. One of these two must be the case now.`, `So the chance for left left is ${ll} / ${left} = ${num(ll / left)}, or ${num((100 * ll) / left)} percent.`],
          sense: `Before you looked, the second one was left in ${ll + rl} percent. Finding the first one has changed what you may expect.`,
          because: `Think of 1,000 tries. In ${left * 10} of them the first one is left, and in ${ll * 10} of those the second one is left as well.`,
        };
      },
      (r) => {
        const atom = r.pick(["helium", "lithium", "carbon"]), who = r.pick(PEOPLE);
        return {
          question: `To save work, ${who} gives each electron in ${atom === "helium" ? "a helium atom" : `a ${atom} atom`} its own wave, in the average field of the others. The levels come out nearly right, but the energy is a little too high. What has been left out?`,
          right: ["That the electrons keep out of each other's way", "They push each other from moment to moment. When one is on the left, the other is more often on the right. Separate waves cannot say that."],
          wrong: [["That each electron is spread out like a fog and fills the atom", "The separate waves do contain that. What they miss is how the places go together.", "fog-in-space"], ["Nothing. One wave for each is exact, and the rest is rounding", "One wave for each is exact only without any link. But electrons push each other all the time.", "own-wave-each"]],
          solution: ["With a wave of its own, each electron only feels where the others are on average.", "In truth two electrons that come close push each other away.", "So pairs with both at the same place are rarer than the product of the single chances says.", "Only a wave for all of them together can say so. Keeping apart saves energy, and that is why the simple result is too high."],
          sense: "For helium the difference is about 1 eV out of 79. That sounds like little, but chemical bonds are only a few eV.",
          because: "Compare with two people in a small kitchen: a plan for each alone, made from averages, has them bump into each other far more often than they really do.",
        };
      },
      (r) => {
        const [who, whom] = r.some(PEOPLE, 2), far = r.pick(["in the next room", "in another city", "on the other side of the Earth"]);
        return {
          question: `Two particles share one wave: if the first is found with its momentum to the left, the second always has it to the right. ${who} finds the first one going left. ${whom}, ${far}, has the second one. What does ${whom} see that is new?`,
          right: [`Nothing from which one could tell what ${who} did`, "The second one goes right in this try. But over many tries it is half right and half left, as always. The link shows only when the two lists are laid side by side."],
          wrong: [["The second one changes its direction at that moment, and this can be seen", "There is nothing to be seen by looking at the second one alone. Its results are the same with or without the other measurement.", "outside-cause"], ["Half of the second one goes right and half goes left", "It is always found whole, going one way or the other.", "fog-in-space"]],
          solution: ["The wave holds two possibilities: first left with second right, and first right with second left.", `${who} finds the first one going left. So in this try the second one goes right.`, `But ${whom} does not know that. Over many tries ${whom} finds right as often as left.`, "Only when they compare their lists do they see that the results always fit together."],
          sense: "So no message can be sent in this way. The link is real, and yet it carries no news.",
          because: `Add up the pairs for the second one alone: right belongs to one of the two, left to the other, and both are equally likely. What ${who} does is nowhere in this sum.`,
        };
      },
    ],
  }),
};

export const coach: LessonCoach = {
  lesson: "wave-function", mistakes, ideas: [chanceStrip, bendEnergy, arrowTurns, narrowWide, trapLevels, boxLevels, oneLaw, sharedWave],
  questions: {
    // In a state with a definite energy E the change is simply iħ dψ/dt = E ψ.
    "1wll8so": {
      idea: "bend-energy", level: 2,
      typed: [
        { value: 0.00762, why: "You left out the distance between the points. The heights 0.90, 1.00 and 0.90 are a sharp bend only because the points are so close together.", mistake: "one-part-only", work: ["0.90 + 0.90 − 2.00 = −0.20", "0.0381 × 0.20 = 0.00762"] },
        { value: 0.0762, why: "You divided by the distance only once. It has to go in squared, 0.1 × 0.1 = 0.01.", mistake: "lost-square", work: ["−0.20 / 0.1 = −2", "0.0381 × 2 = 0.0762"] },
        { value: -0.762, why: "One minus sign got lost. The law has one in front, and the bend of a hill is below zero too. Together they make the energy positive.", mistake: "lost-minus", work: ["0.0381 × (−20) = −0.762"] },
        { value: 20, why: "20 is the size of the curvature compared with the height. To make an energy of it, multiply by ħ²/2m.", mistake: "stopped-early", work: ["−0.20 / 0.01 = −20"] },
        { value: 0.381, why: "You compared the middle with one neighbor only. That is a slope. For the bend you need both sides.", mistake: "slope-for-bend", work: ["(0.90 − 1.00) / 0.01 = −10", "0.0381 × 10 = 0.381"] },
      ],
      solution: [
        "The bracket is left plus right minus twice the middle: 0.90 + 0.90 − 2.00 = −0.20.",
        "Divide by the distance squared: −0.20 / (0.1 × 0.1) = −20 for each nm². That is the curvature. It is below zero, as on top of a hill.",
        "The height in the middle is 1.00, so curvature ÷ height is −20 as well.",
        "E = −0.0381 × (−20) = 0.762 eV.",
      ],
      sense: "A free electron with this energy has a wave of 1.4 nm, a few atoms long. That is an ordinary energy for an electron in a solid.",
    },
    // In a hot rod every ripple fades until all is smooth.
    "1on22x9": {
      idea: "arrow-turns", level: 1, options: [{ mistake: "outside-cause" }, null, { mistake: "outside-cause" }],
      solution: [
        "Both equations say: the change at a point goes with the bend at that point. For an even ripple the bend is −k² times the height.",
        "In the rod that is a change along the height itself, so hills sink and valleys rise.",
        "In Schrödinger's equation an i stands with it. Times i means a quarter turn, so the push comes from the side.",
        "A push from the side turns the arrow and leaves its length. So the ripple keeps its full strength.",
      ],
      sense: "It must be so. If the arrows got shorter, the chances would no longer add up to 1, and the electron would slowly vanish.",
    },
    // At some place |ψ|² is 0.3 for each nanometer.
    "1cqlilt": {
      idea: "chance-strip", level: 1,
      typed: [
        { value: 30, why: "0.3 is the chance for a strip as wide as a whole nanometer. This one is 0.02 nm wide, fifty times thinner.", mistake: "height-is-chance", work: ["0.3 is 30 percent"] },
        { value: 0.006, why: "0.006 is the share. The question asks for percent, and that is a hundred times the number.", mistake: "lost-factor", work: ["0.3 × 0.02 = 0.006"] },
        { value: 15, why: "You divided by the width. Then a thinner strip would hold more of the chance.", mistake: "upside-down", work: ["0.3 / 0.02 = 15"] },
        { value: 0.18, why: "You took |ψ|² for ψ and squared once more. It is the square already.", mistake: "lost-factor", work: ["0.3 × 0.3 × 0.02 = 0.0018, or 0.18 percent"] },
      ],
      solution: ["|ψ|² is so much chance for each nanometer: 0.3 for a strip 1 nm wide.", "This strip is 0.02 nm wide, so it holds 0.3 × 0.02 = 0.006.", "In percent that is 0.6."],
      sense: "A thin strip must hold a small chance. Fifty such strips side by side make 1 nm, and 50 × 0.6 = 30 percent.",
    },
    // An electron is caught in a place with a spread of 0.2 nm.
    tuoxvr: {
      idea: "narrow-wide", level: 1,
      typed: [
        { value: 580, why: "The 2 got lost. The two spreads multiply to ħ/2, not to ħ.", mistake: "lost-factor", work: ["116 / 0.2 = 580"] },
        { value: 11.6, why: "You multiplied by the spread in place. Then a tighter place would make the electron calmer.", mistake: "upside-down", work: ["116 × 0.2 / 2 = 11.6"] },
        { value: 23.2, why: "You multiplied by 0.2 instead of dividing. And the 2 got lost as well.", mistake: "upside-down", work: ["116 × 0.2 = 23.2"] },
        { value: 1160, why: "You multiplied by 2 where you should divide by it.", mistake: "lost-factor", work: ["2 × 116 / 0.2 = 1,160"] },
      ],
      solution: ["Spread in place × spread in momentum is at least ħ/2.", "Speed is momentum divided by mass, so spread in speed is at least ħ/(2 m Δx).", "ħ/m is 116 nm × km/s, and Δx is 0.2 nm: 116 / (2 × 0.2) = 116 / 0.4 = 290 km/s."],
      sense: "That is a million kilometers in an hour. And yet it is slow next to the electrons in atoms, which move at about 2,000 km/s.",
    },
    // You want to describe a particle that is almost surely in a strip a thousandth of a nanometer wide.
    "1s5koun": {
      idea: "chance-strip", level: 2, options: [{ mistake: "height-is-chance", work: ["The chance is about 1, so |ψ|² is about 1."] }, { mistake: "one-part-only", work: ["A particle at one place is a spike, and a spike is endlessly high."] }, null],
      solution: ["Height × width is the chance, and the chance here is about 1.", "The width is 0.001 nm. So height × 0.001 = 1.", "The height is 1 / 0.001 = 1,000 for each nanometer."],
      sense: "A height far above 1 is fine, because it is a chance for each nanometer and not a chance. Halve the strip, and the height doubles.",
    },
    // How was Schrödinger's equation found?
    zf2v1: {
      idea: "one-law", level: 1, options: [null, { mistake: "finished-law" }, { mistake: "finished-law" }],
      solution: ["A basic law cannot be derived from something deeper, or it would not be basic.", "Schrödinger had hints: de Broglie's waves, and the old likeness between light rays and moving particles. From them he guessed.", "Then he worked out the hydrogen atom, and the known levels came out.", "Since then every test on slow particles has agreed. That is why we trust it."],
      sense: "Newton's laws were found in the same way, and so were Maxwell's equations: a bold guess, and then many tests.",
    },
    // You give an electron more energy than the top of the trap.
    "1t1tn18": {
      idea: "trap-levels", level: 2, options: [{ mistake: "levels-everywhere" }, null, { mistake: "levels-everywhere" }],
      solution: ["Below the top, E is less than V outside. There the wave bends away from the line and must be made to die away on both sides. That works only for certain energies.", "Above the top, E is more than V everywhere, outside too.", "So the wave swings outside, forever, and it never runs off.", "Nothing has to fit any more, so every energy is allowed."],
      sense: "That is why an atom has sharp levels up to a certain energy, and no steps at all above it.",
    },
    // The lowest level of an electron in a box of 1 nm is 0.376 eV.
    vncky3: {
      idea: "box-levels", level: 1,
      typed: [
        { value: 0.752, why: "You let the energy grow evenly. The length stands below the line squared, so half the length means four times the energy.", mistake: "lost-square", work: ["2 × 0.376 = 0.752"] },
        { value: 0.094, why: "The wrong way around. In a smaller box the wave must turn around more sharply, and that costs more energy.", mistake: "upside-down", work: ["0.376 / 4 = 0.094"] },
        { value: 0.188, why: "Half the box does not mean half the energy. It costs more to be squeezed, and it goes with the square.", mistake: "upside-down", work: ["0.376 / 2 = 0.188"] },
        { value: 0.376, why: "You left it where it was. The length of the box decides how sharply the wave has to bend.", mistake: "one-part-only" },
      ],
      solution: ["In the lowest state one loop fills the box. In half the box the loop is half as long.", "Half the wavelength means twice the momentum.", "The energy goes with the square of the momentum, so it is 2 × 2 = 4 times as large.", "4 × 0.376 = 1.504 eV."],
      sense: "In a box as small as an atom, 0.2 nm, it is 25 times 0.376, about 9 eV. That is the size of energies in atoms.",
    },
    // Why can a trapped electron never have zero energy of motion?
    "1d6d7jg": {
      idea: "trap-levels", level: 1, options: [{ mistake: "outside-cause" }, { mistake: "outside-cause" }, null],
      solution: ["Zero energy of motion would mean no bend at all: a straight wave.", "Trapped means that the wave is zero at both walls.", "A straight line that is zero at both ends is zero everywhere, and then there is no electron.", "So the wave must go up and come down again. That is a bend, and a bend is energy of motion."],
      sense: "The uncertainty principle says the same: held in a place, it must have a spread of momentum, and so some motion.",
    },
    // In the lowest state in a box, the electron is most likely near the middle.
    "1edxlwc": {
      idea: "box-levels", level: 2,
      typed: [
        { value: 1, why: "That is what state 1 has in the middle, at the top of its one loop. State 2 has two loops, and they meet there.", mistake: "one-part-only", work: ["the top of a loop: the chance curve stands at 1"] },
        { value: 0.5, why: "The electron is half of the time on each side, but that does not put it in the middle. Right there the wave crosses the zero line.", mistake: "little-ball", work: ["left ½, right ½, so the middle must be ½"] },
        { value: 2, why: "You gave the value for the top of a loop in a box of 1 nm. In state 2 the tops are at a quarter and at three quarters.", mistake: "one-part-only", work: ["twice the average: 2 for each nm"] },
        { value: 4, why: "4 is the energy of state 2 compared with the lowest one. The chance in the middle was asked.", mistake: "stopped-early", work: ["2² = 4"] },
      ],
      solution: ["State 2 has two loops between the walls, one above the line and one below.", "They are equally long, so they meet exactly in the middle.", "There the wave crosses the zero line: ψ = 0.", "The chance per nanometer is |ψ|², and the square of zero is zero."],
      sense: "It is still found on both sides, half and half. Something that is a wave does not have to pass every point like a ball.",
    },
    // Two electrons fly apart after a collision.
    "23wp03": {
      idea: "shared-wave", level: 2, options: [null, { mistake: "own-wave-each" }, { mistake: "fog-in-space" }],
      solution: ["In the collision they pushed each other, so where one of them went has to do with where the other one went.", "What has to be written down is how likely each pair of places is: this one here and that one there.", "That needs an arrow for each pair, so one wave function that depends on both places.", "Two separate waves, or one wave in the room, could not hold this link."],
      sense: "Find one of them on the left, and you know something about the other one at once. Only a common wave can say that.",
    },
  },
};
