/** The coach for "From circuits to cavities". Read README.md in the folder above first. */
import { usable } from "../build";
import type { Random } from "../random";
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake, Value } from "../types";
import { num, PEOPLE, round } from "../write";

const { PI, abs, cos, hypot, max, min, sin, sqrt } = Math;

const mistakes: Mistake[] = [
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other. That is true for prices and for distances at a steady speed, so it feels like the natural first guess.",
    why: [
      "Follow the steps between the plates. At twice the frequency E changes twice as fast, so it makes twice as much B. This B also changes twice as fast, so it takes away twice as much again. Two times two is four.",
      "With roots it goes the other way. Four times the inductance makes L C four times as large, and the root of that only twice. The note is half as high, and not a quarter.",
    ],
    fix: "Find the power in the rule first: a square, a root, or one over something. Then work out by what factor it changes.",
    always: "Ask which power it goes with before you double anything.",
  },
  {
    id: "swings-radians", habit: "units", name: "Mixed up whole swings and radians",
    thinking: "Both count how fast or how long something swings, and both are often called the frequency. So one number went into a place where the other belongs.",
    why: [
      "Walk once around a round table of 1 meter radius. You have gone around one time, and you have walked 6.28 meters. A radian is such a meter on a circle of radius 1. So one full swing is 6.28 radians.",
      "That is why f and ω differ by more than six times. A can with a Q of 18,000 rings for 18,000 radians, but for only about 3,000 swings.",
    ],
    fix: "Look at what the rule speaks of. ω, x = ω r/c and Q all count radians. Hertz and gigahertz count whole swings.",
    always: "One swing is 6.283 radians. Ask which of the two is meant.",
  },
  {
    id: "ideal-part", habit: "limits", name: "Trusted the label of the part",
    thinking: "In the last lesson a coil was a coil and a capacitor was a capacitor. Each had one rule that always held, and at resonance the two canceled. So why should it be otherwise here?",
    why: [
      "Hold two spoons close to each other, without touching. Between them there is a tiny capacitance, whatever you call them. So there is one between any two turns of a coil. Nobody put it there, and nobody can take it out.",
      "At low frequency hardly any current takes this way. But its ohms fall as the frequency climbs, and those of the coil grow. In the end the tiny way across is the easier one, and the coil acts as a capacitor.",
    ],
    fix: "Ask how fast it goes. Far below the peak you may trust the label. Near the peak and above it, count what the label does not tell.",
    always: "The rule on the label holds only far below the peak.",
  },
  {
    id: "forgot-the-wave", habit: "part", name: "Forgot to compare it with the wave",
    thinking: "You looked at the thing alone, at its size or its shape. When we judge a pot or a table, nothing else is needed.",
    why: [
      "Lay a hand on the water of a pond. Long slow waves lift it all at once. Short ripples have several crests under the same hand. The hand has not changed. What has changed is how it compares with the wave.",
      "So a pair of plates 20 cm wide is a plain capacitor for a wave of 6 km. For a wave of 30 cm it is something else. And a can that is twice as large holds waves that are twice as long.",
    ],
    fix: "Work out the length of the wave, 30 cm divided by the frequency in GHz. Then set the thing beside it.",
    always: "Never ask how large it is. Ask how many waves large.",
  },
  {
    id: "metal-rule", habit: "everyday", name: "Forgot what metal asks for",
    thinking: "What a field does to metal cannot be seen. So metal seems either to spoil every field near it, or to be too thin and too lifeless to do anything.",
    why: [
      "Metal is full of electrons that are free to run. A field along the metal makes them run, and they do not stop until this field is gone. At high frequency that takes only a skin much thinner than a hair. So even kitchen foil, wrapped all around a phone, can silence it.",
      "But where there is no field along the metal in the first place, nothing runs. Then metal can stand there and change nothing at all.",
    ],
    fix: "Ask one question only: is there an electric field along the surface? If not, the metal is content.",
    always: "Metal asks for one thing: no electric field along it.",
  },
  {
    id: "height-counts", habit: "everyday", name: "Let the height count too",
    thinking: "A big bell sounds lower than a small one, and a tall organ pipe lower than a short one. So every length seems to have a say in the note, and the height as well.",
    why: [
      "In the lowest swing the field stands upright, straight from the floor to the lid, and it is the same at every height. So nothing has to fit in between floor and lid. What has to fit is the way from the middle to the wall.",
      "The work with the upright loop shows it as well. A loop of twice the height has twice the flux, but this has to be shared along twice the height. So h drops out in every round.",
    ],
    fix: "Ask in which direction the field changes. Only the lengths along these directions count for the note.",
    always: "Upright field, same at every height: only the radius counts.",
  },
  {
    id: "lost-l-and-c", habit: "names", name: "Lost sight of what makes L and C",
    thinking: "Lid, floor and wall are one piece of metal, and in 1/√(L C) the two letters stand side by side as equals. So it is easy to lose which part makes which, and which way each of them changes.",
    why: [
      "C is about how close the plates are. Hold two sheets of metal close together, and the charges on them pull on each other and make room for more. Move them apart, and they hold less for each volt.",
      "L is about how much room the magnetic field has. A longer coil, a taller can or a wider loop holds more flux for the same current. Squeeze the room, and L gets smaller.",
    ],
    fix: "Point at the two metal faces with charge on them. They are C, and closer means more. Then point at the room with the magnetic lines. That is L, and more room means more.",
    always: "Closer plates, more C. More room for the magnetic lines, more L.",
  },
  {
    id: "lines-slide-past", habit: "direction", name: "Let the lines slide past",
    thinking: "You put it where the field is strong, and that is half of the matter. The direction is easy to forget, because a field that is strong seems to be strong for everything.",
    why: [
      "Hold a hoop in a stream so that you look through it along the flow. Water runs through it. Turn it by a quarter circle, and the water slides along it, and nothing goes through, though the stream is as strong as before.",
      "It is the same with a wire in an electric field. Along the field its charges are pushed from end to end. Across the field they are pushed only against the side of the thin wire, and they have nowhere to go.",
    ],
    fix: "First find the place, then turn the thing. A loop wants the magnetic lines to go through it. A wire wants to lie along the electric field.",
    always: "Right place, then right direction: through the loop, along the wire.",
  },
  {
    id: "fields-swapped", habit: "picture", name: "Took one field for the other",
    thinking: "Electric and magnetic field always turn up together, and in a light wave they are strong at the same places and moments. So it seems that they should be strong together in the can too.",
    why: [
      "In the can they share the work, as the spring and the block do in a swing. When the spring is pressed or stretched most, the block stands still. When the block is fastest, the spring is neither pressed nor stretched.",
      "In space it is similar. A magnetic circle around the axis needs a changing electric field inside it. Close to the axis the circle is tiny and catches nothing. So the electric field is strongest in the middle, and there the magnetic field is zero.",
    ],
    fix: "For the upright swing remember: electric in the middle, magnetic toward the wall, and a quarter cycle apart in time.",
    always: "Electric in the middle, magnetic near the wall, never at their tops together.",
  },
  {
    id: "whole-multiples", habit: "limits", name: "Expected whole multiples",
    thinking: "On a string everything comes out in whole numbers: half a wave or a whole one between the ends, and notes at 1, 2 and 3 times the lowest. That is what makes it musical. So a can should do the same.",
    why: [
      "Strike a drum and then pluck a guitar string. The string has a clear note that you can sing. The drum gives more of a thud, because its higher notes do not fit the lowest one. Round things have this habit, and a can is round.",
      "On a string all loops are equally long. In a round can the curve crosses zero at 2.405 and 5.520, and the second crossing is not twice as far out as the first.",
    ],
    fix: "For round things take the numbers of the wavy curve: 1.841, 2.405, 3.832, 5.520. The notes stand to each other as these numbers do.",
    always: "Strings count 1, 2, 3. Round cans take their numbers from the curve.",
  },
  {
    id: "adds-plain", habit: "adding", name: "Added two parts as plain numbers",
    thinking: "The flat pattern costs so many GHz and the height costs so many more. So the two together should cost the sum.",
    why: [
      "Climb a hillside that rises 3 m for every step to the east and 4 m for every step to the north. The steepest way up is not 7 m for a step. It is 5, for the two slopes stand at a right angle.",
      "The waves in the can bend in three directions, and the rule adds up the bends. A bend goes with the square of the frequency. So the squares add, and the root comes at the end.",
    ],
    fix: "Square each part, add the squares, and take the root.",
    always: "Directions at a right angle: square, add, take the root.",
  },
  {
    id: "neighbor-number", habit: "names", name: "Took the number next to the right one",
    thinking: "Many things here stand close together and sound alike: radius and diameter, width and half width, what is left and what is missing, centimeters and millimeters, 1.841 and 2.405. Your way was right, and a neighbor slipped into it.",
    why: [
      "A can that is 10 cm across has a radius of 5 cm. With 10 in the place of the radius you work out the note of a can twice as wide, and it comes out half as high.",
      "The numbers of the curve belong to different patterns. 1.841 is the steepest place, 2.405 the first zero and 3.832 the first low point. Each pattern puts its wall at one of them.",
    ],
    fix: "Write the name beside every number before you put it in: radius or diameter, which width, which pattern.",
    always: "Give every number its full name before you use it.",
  },
  {
    id: "half-or-whole", habit: "reading", name: "Mixed up half a wave and a whole one",
    thinking: "A wave has crests, and from crest to crest is one wavelength. So it seems that the hot spots of an oven must be one wavelength apart too.",
    why: [
      "Watch a jump rope that two people swing in two loops. Between the hands there is one still point in the middle. One loop goes up while the other goes down, and only both together are a whole wave.",
      "For the food up and down are the same, for both make it hot. So there is a hot spot in every loop, and a loop is half a wave long.",
    ],
    fix: "Count loops. From one hot spot to the next is one loop, and that is half a wavelength.",
    always: "One loop is half a wave. Two loops make a whole one.",
  },
  {
    id: "stream-not-pattern", habit: "picture", name: "Thought of a stream, not a pattern",
    thinking: "A grill heats from one side, and warm air in a room can be stirred. So it seems natural to think of microwaves as something that streams in from one place and spreads out.",
    why: [
      "Metal walls throw the waves back, again and again. After a few billionths of a second they run in all directions at once, and what you have is a standing pattern, as on a plucked string. It stays where it is.",
      "You can see it. Take out the turning plate and put in a flat dish with grated cheese. It melts in spots a few centimeters apart, and between them it stays cold, on every side alike.",
    ],
    fix: "Picture a drum skin with places that swing and places that never do. Then ask where the food is.",
    always: "Between metal walls there is a pattern that stands still.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you need it. But it is a number from the middle of the way, and after all that work it feels like the answer.",
    why: [
      "The name of the number often shows it. A root of L C is a time and not yet a frequency. A square of a frequency is not yet a frequency either.",
      "Or the question asks for percent, and 0.04 stands on your paper. It is the same thing, but it has not been said in the words of the question.",
    ],
    fix: "Say what your number is, and in which unit. Then read the last sentence of the question once more.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the division over",
    thinking: "You had the right numbers and the right idea, and they went into the fraction the wrong way around. That happens above all with ratios, where both ways look equally good.",
    why: [
      "Test it with an extreme. A can as large as a house must ring slowly, for a wave has far to go in it. If your way gives a huge frequency for a huge can, the fraction is upside down.",
      "It works for time as well. With a larger Q the ringing must last longer. If yours gets shorter, turn the fraction over.",
    ],
    fix: "Before you trust the fraction, ask in words: more of this gives more or less of that?",
    always: "Make one number huge and see which way the answer moves.",
  },
];

type Plain = Omit<Made, "typed">;
/** Answers within 3 percent count as right. */
const same = (a: Value, b: Value): boolean => typeof a === "number" && typeof b === "number" && abs(a - b) <= 0.03 * abs(b);
/**
 * A problem whose answers are all numbers in one unit. Sometimes it is typed, and sometimes the same numbers stand there as choices.
 * Null when one of the wrong ways happens to give the right number: such a problem would praise the mistake.
 */
const asked = (r: Random, unit: string, hint: string, made: Plain, typed = 0.65): Made | null => {
  if (made.wrong.some((w) => same(w.value, made.right.value))) return null;
  if (r.chance(typed)) return { ...made, typed: { unit, hint } };
  const text = (v: Value) => `${num(v as number)}${unit === "%" || !unit ? "" : " "}${unit}`;
  // The choices stand in order of size. With more than three wrong ones, take some from below and some from above, so that the place gives nothing away.
  const kept = usable(made), low = kept.filter((w) => w.value < made.right.value), high = kept.filter((w) => w.value > made.right.value);
  const below = r.int(max(0, 3 - high.length), min(3, low.length)), chosen = [...low.slice(0, below), ...high.slice(0, 3 - below)];
  return { ...made, right: { ...made.right, text: text(made.right.value) }, wrong: kept.filter((w) => chosen.includes(w)).map((w) => ({ ...w, text: text(w.value) })) };
};
/** An inductance given in billionths of a henry. */
const nano = (l: number): string => `${num(l)} billionth${l === 1 ? "" : "s"} of a henry`;
/** A number to divide by: 2 × 10⁻⁵ goes into brackets there. */
const under = (x: number, digits?: number) => { const text = num(x, digits); return text.includes("×") ? `(${text})` : text; };
const partOf = (k: number) => (({ 2: "Half", 3: "A third of", 4: "A quarter of", 5: "A fifth of" }) as Record<number, string>)[k];
const times = (k: number) => (k === 2 ? "twice" : `${num(k)} times`);
const pick = <T,>(r: Random, ...list: T[]): T => r.pick(list);

// Other ways to find the same answers. They follow the fields and the charges from place to place or from moment to moment.
/** Light in centimeters for each billionth of a second. */
const C0 = 29.979;
/** Steps out from the middle of the plates. The flux of E so far makes B, and B takes away from E. Works out both fields at x = ω r/c, compared with the middle. */
const outward = (x: number, steps = 4000): { E: number; B: number } => {
  const d = x / steps;
  let [E, flux, B] = [1, 0, 0];
  for (let i = 0; i < steps; i++) { const at = (i + 0.5) * d, mid = E - (B * d) / 2; flux += mid * at * d; B = flux / (at + d / 2); E -= (flux / at) * d; }
  return { E, B };
};
/** The wavy curves of round things, J₀ and J₁, as an average over a circle. */
const wavy = (n: 0 | 1, x: number): number => { let sum = 0; for (let i = 0; i < 64; i++) { const t = ((i + 0.5) * PI) / 64; sum += cos(n * t - x * sin(t)); } return sum / 64; };
/** Hertz of a swing whose pull is k times the distance: let it go, and wait for a quarter of a cycle. */
const letGo = (k: number): number => 1 / (4 * moving({ x: 1 }, (b) => [-k * b.x, 0], (b) => b.x <= 0, 1 / (4000 * sqrt(k))).t);
/** Gigahertz of a pattern, from how strongly it bends in the three directions at one place (lengths in centimeters). */
const fromBends = (F: (x: number, y: number, z: number) => number, x: number, y: number, z: number): number => {
  const h = 0.002, here = F(x, y, z), bends = F(x + h, y, z) + F(x - h, y, z) + F(x, y + h, z) + F(x, y - h, z) + F(x, y, z + h) + F(x, y, z - h) - 6 * here;
  return (C0 / (2 * PI)) * sqrt(-bends / (h * h) / here);
};

// ---------------------------------------------------------------- 1. Every part is a bit of every other

const realParts: Idea = {
  id: "real-parts", name: "Every part is a bit of every other",
  spot: "A coil, a capacitor or a wire is driven faster and faster, and it no longer does what its label says. Or a peak of the impedance is asked for.",
  teach: [
    "Two people live side by side in a hallway, and visitors may go through one door or the other. One door is wide in the morning and gets narrower all day. The other begins as a crack and gets wider all day. In the morning everybody takes the first door, and in the evening everybody takes the second. The day is the frequency, the first door is the wire of the coil, and the second is the tiny capacitance between its turns.",
    "Around noon something odd happens. The current through the coil runs a quarter cycle late and the one through the gap a quarter cycle early. So the two always run opposite ways. When they are equally strong, the current only goes around in a ring, down through the one and up through the other. From outside hardly anything has to come. So it takes many volts to get one ampere in, and that is the peak.",
    "In numbers: 100 millionths of a henry with 1 million-millionth of a farad. L C is 10⁻⁴ × 10⁻¹² = 10⁻¹⁶, and its root is 10⁻⁸. So ω is 10⁸, and f is 10⁸ ÷ 6.283 = 16 million a second. Below 16 MHz this is a coil. Above it, it is a capacitor, whatever the label says.",
  ],
  see: {
    demo: { plot: "realcoil" },
    guess: "The graph begins with 10 µH and 4 pF, and the peak is at 25.2 MHz. Where will the peak be with 40 µH, four times as much? At a quarter, at half, or hardly changed? Guess, then move the slider.",
    saw: "It moves to 12.6 MHz, half as high as before. Four times the inductance makes L C four times as large, and the frequency goes with one over the root of it. A larger coil gives up sooner.",
  },
  plan: [
    "Ask which second part hides in this one, and whether it stands beside it or in a row.",
    "Bring the parts to henries and farads. A million-millionth is 10⁻¹².",
    "The peak is at ω = 1/√(L C). Hertz are ω ÷ 6.283.",
    "Below the peak trust the label. Above it the hidden part has taken over.",
  ],
  say: {
    ask: "In the last lesson a coil and a capacitor together let the current through freely at resonance. Why does a real coil block it at its resonance?",
    points: ["In a row the same current goes through both, and their voltages cancel", "Here they stand side by side, with the same voltage", "Their currents run opposite ways and cancel outside", "So many volts and hardly any current: a huge impedance"],
    model: "It depends on how the two are joined. In a row they share the current, and their voltages cancel. So the current needs no voltage at all. In a real coil the turns and the gaps between them lie side by side. They share the voltage, and it is their currents that cancel. The current runs around in a ring between them, and from outside almost nothing flows, however hard I push. So the same rhythm gives the easiest case in a row and the hardest side by side.",
  },
  step: "Why a peak this time?",
  before: { lesson: "ac-circuits", what: "the ohms of a coil and a capacitor, and how they go with the frequency" },
  make: (r, level): Made | null => (level === 1 ? realParts1(r) : level === 2 ? realParts2(r) : realParts3(r)),
};

/** The largest current through a coil and through a capacitor for a swing of 1 volt, from what the voltage does in a quarter of a cycle. */
const coilAmps = (L: number, f: number): number => area((t) => cos(2 * PI * f * t) / L, 0, 1 / (4 * f), 400);
const capAmps = (C: number, f: number): number => { const h = 1e-5 / f; return (C * (sin(2 * PI * f * h) - sin(-2 * PI * f * h))) / (2 * h); };

function realParts1(r: Random): Made | null {
  if (r.chance(0.45)) {
    const [thing, peakAt, coil] = r.pick([["A coil for a radio", pick(r, 8, 12, 16, 25), true], ["A small coil on a circuit board", pick(r, 40, 60, 90), true], ["A coil that is to keep noise out of a cable", pick(r, 5, 10, 20), true], ["A little capacitor with leads", pick(r, 30, 50, 80), false], ["A capacitor beside a computer chip", pick(r, 15, 20, 35), false]] as const), above = r.chance(0.6), f = above ? peakAt * pick(r, 2, 3, 4) : peakAt / pick(r, 4, 5, 10);
    const right = coil === above ? "capacitor" : "coil";
    const says = { coil: "Like a coil: more volts for each ampere when it goes faster", capacitor: "Like a capacitor: fewer volts for each ampere when it goes faster", both: "Like a plain resistor, for coil and capacitance cancel each other" } as const;
    const label = coil ? "coil" : "capacitor", hidden = coil ? "the capacitance between its turns" : "the inductance of its leads";
    return {
      question: `${thing} is in resonance with ${hidden} at ${peakAt} MHz. How does it act at ${num(f)} MHz?`,
      right: { text: says[right], value: right, why: above ? `${num(f)} MHz is above its resonance. There the hidden part has taken over.` : `${num(f)} MHz is far below its resonance. There it still does what its label says.` },
      wrong: [
        { text: says[label === right ? (coil ? "capacitor" : "coil") : label], value: label === right ? (coil ? "capacitor" : "coil") : label, why: above ? `That is what the label says. But at ${num(f)} MHz ${hidden} counts for more.` : `${hidden[0].toUpperCase()}${hidden.slice(1)} is there, but so far below the resonance it hardly counts yet.`, mistake: above ? "ideal-part" : "upside-down" },
        { text: says.both, value: "both", why: `They cancel only at the resonance itself, at ${peakAt} MHz. ${above ? "Above it" : "Far below it"} one of the two is much the stronger.`, mistake: "ideal-part" },
      ],
      solution: coil ? ["The current has two ways: around through the wire, or across from turn to turn.", "The wire gets harder with the frequency, the way across gets easier. At the resonance both are equal.", above ? `At ${num(f)} MHz we are above it. The way across is the easier one, so the coil acts as a capacitor.` : `At ${num(f)} MHz we are far below it. Nearly all the current goes through the wire, so it is still a coil.`] : ["Here the current must go through the leads and through the plates, one after the other. The leads have a little inductance.", "The plates need fewer volts the faster it goes, and the leads more. At the resonance both are equal.", above ? `At ${num(f)} MHz we are above it. The leads need more than the plates, so the capacitor acts as a coil.` : `At ${num(f)} MHz we are far below it. The leads hardly matter, so it is still a capacitor.`],
      sense: "Engineers look up this resonance before they buy a part. Above it, the label is of no use.",
      // Small steps in time with real sizes: which of the two parts carries more current, or needs more voltage?
      proof: () => { const L = 1e-6, w0 = 2 * PI * peakAt * 1e6, C = 1 / (w0 * w0 * L), wire = coilAmps(L, f * 1e6), gap = capAmps(C, f * 1e6); return coil ? (wire > gap ? "coil" : "capacitor") : wire > gap ? "capacitor" : "coil"; },
    };
  }
  const f1 = pick(r, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50, 60, 80), k = pick(r, 4, 9, 16, 25), what = r.chance(0.6), larger = r.chance(0.7), q = sqrt(k), f2 = larger ? f1 / q : f1 * q;
  return asked(r, "MHz", "The peak is where ω = 1/√(L C). How does the root change?", {
    question: `The impedance of a coil has its peak at ${f1} MHz. ${what ? `You wind another one with ${larger ? `${k} times` : `1/${k} of`} the inductance and just the same capacitance between its turns` : `You wind another one with the same inductance, but in such a way that the capacitance between its turns is ${larger ? `${k} times as large` : `only 1/${k} of that`}`}. Where is its peak?`,
    right: { value: f2, why: `L C is ${larger ? `${k} times as large` : `1/${k} as large`}, and the root of that changes by ${q}. So the frequency is ${larger ? "divided" : "multiplied"} by ${q}.` },
    wrong: [
      { value: larger ? f1 / k : f1 * k, why: `You let the frequency change by ${k}. But it goes with one over the root, and the root of ${k} is ${q}.`, mistake: "grows-evenly", work: [`${f1} ${larger ? "÷" : "×"} ${k} = ${num(larger ? f1 / k : f1 * k)} MHz`] },
      { value: larger ? f1 * q : f1 / q, why: `The root is right, but it stands below the line. ${larger ? "More inductance or capacitance makes the swing slower" : "Less inductance or capacitance makes the swing faster"}.`, mistake: "upside-down", work: [`${f1} ${larger ? "×" : "÷"} ${q} = ${num(larger ? f1 * q : f1 / q)} MHz`] },
      { value: f1, why: what ? "You kept the old peak. But the inductance is one of the two things that make it." : "You kept the old peak, as if only the inductance on the label counted. The capacitance between the turns is just as important.", mistake: "ideal-part" },
    ],
    solution: ["At the peak ω = 1/√(L C).", `L C becomes ${larger ? `${k} times as large` : `1/${k} as large`}, so its root becomes ${larger ? times(q) : `1/${q}`} ${larger ? "as large" : "of what it was"}.`, `The frequency goes the other way: ${f1} ${larger ? "÷" : "×"} ${q} = ${num(f2)} MHz.`],
    sense: larger ? "Heavier and softer things swing more slowly. It is the same here." : "A small coil with little capacitance stays a coil up to higher frequencies.",
    proof: () => (f1 * letGo(larger ? 1 / k : k)) / letGo(1),
  });
}

function realParts2(r: Random): Made | null {
  const L = pick(r, 1, 2, 5, 10, 20, 40, 50, 100, 200, 400), C = pick(r, 0.5, 1, 2, 3, 4, 5, 8, 10), LC = L * C * 1e-18, root = sqrt(LC), w = 1 / root, f = w / (2 * PI) / 1e6;
  if (f < 3 || f > 200) return null;
  const pF = C === 1 ? "a million-millionth of a farad" : `${num(C)} million-millionths of a farad`, uH = L === 1 ? "a millionth of a henry" : `${L} millionths of a henry`;
  const [story, end] = pick(r, [`A coil has ${uH}, and ${pF} between its turns`, "At what frequency is the peak of its impedance, in MHz?"], [`A choke in a radio transmitter has ${uH}. All the gaps between its turns act like one capacitor of ${pF}`, "Up to about what frequency, in MHz, can it be trusted to act as a coil?"], [`On a circuit board lies a coil of ${uH}. Its turns and its two ends make a capacitance of ${pF}`, "At what frequency does the least current flow through it, for the same voltage? Give it in MHz."]);
  return asked(r, "MHz", "f = 1/(2π √(L C)). First multiply L by C, then take the root.", {
    question: `${story}. ${end}`,
    right: { value: f, why: `√(L C) = ${num(root, 4)}, so f = 1 ÷ (6.283 × ${num(root, 4)}) = ${num(f)} million a second.` },
    wrong: [
      { value: 2 * PI * f, why: "That is ω, in millions of radians a second. A whole swing has 6.283 of them.", mistake: "swings-radians", work: [`1 ÷ ${under(root, 4)} = ${num(w)}`, `${num(w)} radians a second are ${num(w / 1e6)} million`] },
      { value: 2 * f, why: "You used 2/√(L C). That is the limit of the endless ladder in the last lesson. Here one coil and one capacitor meet, and the 2 is not there.", mistake: "neighbor-number", work: [`2 ÷ (6.283 × ${num(root, 4)}) = ${num(2 * f * 1e6)}, or ${num(2 * f)} MHz`] },
      { value: f / 2, why: "You divided by 12.57. The rule has 2π below the line, and that is 6.283.", mistake: "neighbor-number", work: [`${num(w, 4)} ÷ 12.57 = ${num(w / (4 * PI))}, or ${num(f / 2)} MHz`] },
      { value: f / (2 * PI), why: "You divided by 6.283 twice. Once is enough to get from radians to swings.", mistake: "swings-radians", work: [`${num(w, 4)} ÷ 6.283 ÷ 6.283 = ${num(w / (4 * PI * PI))}, or ${num(f / (2 * PI))} MHz`] },
    ],
    solution: [`The peak is where the coil and the capacitance between its turns need equally many volts: ω L = 1/(ω C). So ω = 1/√(L C).`, `L C = ${num(L * 1e-6)} × ${num(C * 1e-12)} = ${num(LC)}.`, `The root of that is ${num(root, 4)}, so ω = 1 ÷ ${under(root, 4)} = ${num(w)} radians a second.`, `One swing has 6.283 radians. So f = ${num(w)} ÷ 6.283 = ${num(f * 1e6)} a second, which is ${num(f)} MHz.`],
    sense: f > 100 ? "That is as high as FM radio, or higher. So small a coil may be trusted for a long way." : f < 10 ? "That is not even high. A big coil with many turns gives up early." : "Below this it is a coil. Above it, it is a capacitor.",
    // The frequency at which the wire and the gap carry the same current for the same voltage.
    proof: () => solve((x) => capAmps(C * 1e-12, x * 1e6) - coilAmps(L * 1e-6, x * 1e6), 0.1, 2000),
  });
}

function realParts3(r: Random): Made | null {
  if (r.chance(0.5)) {
    const X = pick(r, 60, 90, 120, 150, 180, 240, 300, 600, 900, 1200), [a, b] = pick(r, [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [4, 5], [3, 5]), u = a / b, f0 = b * pick(r, 5, 10, 15, 20), f = f0 * u, share = u * u, Z = X / (1 - share);
    return asked(r, "Ω", "For 1 volt: how much current goes through the wire, and how much the other way through the gaps?", {
      question: `The impedance of a real coil has its peak at ${num(f0)} MHz. At ${num(f)} MHz the inductance on its label would give ${num(X)} Ω. How many ohms does it really have there? Leave out the resistance of its wire.`,
      right: { value: Z, why: `Through the gaps ${num(share)} of the coil's current runs the other way. So only ${num(1 - share)} of it comes from outside, and the same volts drive less current: ${num(X)} ÷ ${num(1 - share)} = ${num(Z)} Ω.` },
      wrong: [
        { value: X, why: "That is what the label promises. But the gaps between the turns carry a current as well, and it runs opposite to the one in the wire.", mistake: "ideal-part" },
        { value: X * (1 - share), why: "You took the share away from the ohms. It has to be taken away from the current. With less current for the same volts there are more ohms.", mistake: "upside-down", work: [`${num(X)} × ${num(1 - share)} = ${num(X * (1 - share))} Ω`] },
        { value: X / (1 - u), why: `You compared the frequencies, ${a}/${b}, and not their squares. The current in the gaps grows with the frequency, and the one in the wire shrinks. So their ratio goes with the square.`, mistake: "grows-evenly", work: [`${num(X)} ÷ (1 − ${num(u)}) = ${num(X / (1 - u))} Ω`] },
      ],
      solution: ["Coil and gaps have the same voltage. For each volt the wire carries 1/(ω L), and the gaps carry ω C the other way.", `The ratio of the two is ω² L C. It is 1 at the peak and goes with the square of the frequency. Here it is (${a}/${b})² = ${num(share)}.`, `So from outside comes only 1 − ${num(share)} = ${num(1 - share)} of the current in the wire.`, `Less current for the same volts means more ohms: ${num(X)} ÷ ${num(1 - share)} = ${num(Z)} Ω.`],
      sense: `On the way to the peak a real coil always has more ohms than its label says. ${u > 0.7 ? "So close to the peak it is a good deal more." : "Farther down the difference gets small."}`,
      proof: () => { const F = f * 1e6, L = X / (2 * PI * F), C = 1 / ((2 * PI * f0 * 1e6) ** 2 * L); return 1 / (coilAmps(L, F) - capAmps(C, F)); },
    }, 1);
  }
  const [n, m] = pick(r, [2, 1], [3, 1], [3, 2], [4, 3], [5, 4], [5, 3], [4, 1], [5, 2]), f2 = m * pick(r, 2, 3, 4, 5, 6, 8), f1 = (f2 * n) / m, C2 = pick(r, 4, 5, 8, 9, 10, 12, 16, 18, 20, 24, 27, 30, 40, 45), q = (n / m) ** 2, C = C2 / (q - 1);
  if (C < 0.8 || C > 25) return null;
  return asked(r, "million-millionths of a farad", "The square of the ratio of the two frequencies tells how many times the capacitance has grown.", {
    question: `You want to know the hidden capacitance between the turns of a coil. Alone, the coil has its peak at ${num(f1)} MHz. Then you join a small capacitor of ${C2} million-millionths of a farad to its two ends, and the peak moves down to ${num(f2)} MHz. How large is the hidden capacitance, in the same unit?`,
    right: { value: C, why: `The frequency has fallen by a factor of ${num(n / m)}, so the capacitance has grown ${num(q)} times. The ${C2} are the ${num(q - 1)} parts that were added, and one part is ${num(C)}.` },
    wrong: [
      { value: C2 / (n / m - 1), why: `You let the capacitance grow by a factor of ${num(n / m)}, as much as the frequency fell. But the frequency goes with one over the root, so the capacitance grew by the square.`, mistake: "grows-evenly", work: [`${C2} ÷ (${n}/${m} − 1) = ${num(C2 / (n / m - 1))}`] },
      { value: C2 / q, why: `You divided by ${num(q)}. That many parts are the old and the new capacitance together. The ${C2} that you added are only ${num(q - 1)} of them.`, mistake: "stopped-early", work: [`${C2} ÷ ${num(q)} = ${num(C2 / q)}`] },
      { value: C2, why: "That is what you added. The coil had some of its own before.", mistake: "ideal-part" },
      { value: C2 * (q - 1), why: `You multiplied by ${num(q - 1)}. But the ${C2} that you added are all of these ${num(q - 1)} parts together. To find a single one, divide.`, mistake: "upside-down", work: [`${C2} × ${num(q - 1)} = ${num(C2 * (q - 1))}`] },
    ],
    solution: ["Side by side the capacitances add. So at first there is C, and then C and your capacitor together.", "The peak goes with 1/√(L C), and the coil has not changed. So the capacitance goes with one over the square of the frequency.", `(${num(f1)} ÷ ${num(f2)})² = ${num(q)}. So C + ${C2} is ${num(q)} times C.`, `Then ${num(q - 1)} times C is ${C2}, and C = ${C2} ÷ ${num(q - 1)} = ${num(C)}.`],
    sense: "You cannot put a meter between the turns, for the capacitance is spread over all of them. But two tones tell you how large it is.",
    proof: () => { const L = 1e-5, need = (f: number) => solve((c) => capAmps(c * 1e-12, f * 1e6) - coilAmps(L, f * 1e6), 0.001, 1e6), both = need(f2), alone = need(f1); return (C2 * alone) / (both - alone); },
  });
}

// ---------------------------------------------------------------- 2. E makes B, and B makes E

const roundAndRound: Idea = {
  id: "round-and-round", name: "E makes B, and B works against E",
  spot: "You look between the plates of a fast capacitor and ask how much weaker the field is away from the middle, how strong the magnetic field is, or how large the plates may be.",
  teach: [
    "A big crowd stands on a round field and sways together. The ones in the middle set the rhythm, and everybody goes by the neighbor on the inside. If the swaying is slow, the whole field moves as one. If it is quick, the ones farther out cannot keep up, and they do not reach as far as the ones in the middle. So the question is never how large the field is. It is how far the news gets while one sway lasts.",
    "Between the plates the news is carried by the fields. The swinging E makes circles of B, and the swinging B takes something away from E. Each of the two steps brings one factor of the frequency and one of the distance. So the share that is missing goes with the square of both: x²/4, with x = ω r/c.",
    "x is easy to picture. It is the way around the circle at this distance, counted in wavelengths. With 200 MHz the wave is 150 cm long. At 10 cm from the middle the way around is 63 cm. So x is 0.42, and 0.42² ÷ 4 is about 4%.",
    "When x is near 1 or larger, one correction is not enough. What is taken away was itself worked out from a field that was too strong. So a bit comes back, x⁴/64, and then a little goes away again, x⁶/2304. If you let this go on, the field falls to zero at x = 2.405 and then turns around.",
  ],
  see: {
    demo: { plot: "canfield" },
    guess: "Leave the frequency at 1 GHz, with one correction. At which distance does this first curve cross zero, and where does the true one cross? Guess whether one correction takes away too much or too little. Then add corrections until the two agree up to 15 cm.",
    saw: "One correction takes away too much. Its curve crosses zero at 9.5 cm, and the true one at 11.5. The second correction gives something back, the third takes a little away. With four of them the two curves can hardly be told apart up to 15 cm.",
  },
  plan: [
    "Find the wavelength: 30 cm ÷ the frequency in GHz, or 300 m ÷ the frequency in MHz.",
    "x = 6.283 × r ÷ wavelength. It has no unit.",
    "For small x the field is weaker by the share x²/4. The magnetic field, as c B, is x/2 of the field in the middle.",
    "For x near 1 or more take the sum: 1 − x²/4 + x⁴/64 − x⁶/2304.",
  ],
  say: {
    ask: "Why does the missing share go with the square of the frequency, and not with the frequency itself?",
    points: ["Two steps lead from E back to E", "A faster swing makes E change faster, so it makes more B", "The B also changes faster, so it takes away more E", "Twice in each step is four times in all"],
    model: "Because the frequency comes in twice. First the electric field changes and makes a magnetic field. At twice the frequency it changes twice as fast, so there is twice as much magnetic field. Then this magnetic field changes and takes something away from the electric field. It changes twice as fast as well, so it takes away twice as much again. Two and two make four. The distance comes in twice in the same way, once for each loop I walk around.",
  },
  step: "How much flux, and how fast?",
  before: { lesson: "maxwells-equations", what: "how a changing electric field makes a magnetic one" },
  make: (r, level): Made | null => (level === 1 ? round1(r) : level === 2 ? round2(r) : round3(r)),
};

/** The first correction, added up from thin strips of the upright loop: the magnetic field at each place is x/2. */
const firstCorrection = (x: number): number => area((s) => s / 2, 0, x, 200);

function round1(r: Random): Made | null {
  if (r.chance(0.5)) {
    const x = r.int(8, 60) / 100, share = (100 * x * x) / 4, field = r.chance(0.35);
    if (share < 0.3) return null;
    if (field) return asked(r, "%", "The first round, once around the circle, gives half of x.", {
      question: `At some frequency the edge of two round plates has x = ω r/c = ${num(x)}. How strong does the magnetic field get there, as c B, compared with the electric field in the middle? The first round is enough. Give it in percent.`,
      right: { value: 50 * x, why: `c B is ω r/(2c) of the field in the middle, and that is x/2 = ${num(x / 2)}, or ${num(50 * x)}%.` },
      wrong: [
        { value: 100 * x, why: "You left out the 2. The circle has the area π r² and the way around 2π r. When you divide, half of r is left.", mistake: "stopped-early", work: [`x = ${num(x)}, which is ${num(100 * x)}%`] },
        { value: share, why: "That is how much weaker the electric field is there. It takes a second round, from B back to E.", mistake: "fields-swapped", work: [`${num(x)}² ÷ 4 = ${num(share / 100)}, or ${num(share)}%`] },
        { value: x / 2, why: `${num(x / 2)} is the share. In percent it is a hundred times as much.`, mistake: "stopped-early", work: [`${num(x)} ÷ 2 = ${num(x / 2)}`] },
      ],
      solution: ["The changing E makes circles of B. Once around at the distance r gives B = (r/2c²) × (how fast E changes).", "E changes at most at the rate ω E₀. So c B gets as large as ω r/(2c) times E₀.", `ω r/c is x = ${num(x)}, and half of it is ${num(x / 2)}, or ${num(50 * x)}%.`],
      sense: "In a light wave c B would be 100%. Here the plates are small compared with the wave, so it is less.",
      proof: () => 100 * area((s) => s, 0, x, 200) / x,
    });
    return asked(r, "%", "x²/4 is the share that is missing.", {
      question: `${pick(r, "At some frequency the edge of two round plates has", "Between two round plates a certain place has", "A capacitor is driven so fast that at its edge")} x = ω r/c = ${num(x)}. By what percent is the electric field weaker there than in the middle? The first correction is enough.`,
      right: { value: share, why: `x²/4 = ${num(x * x)} ÷ 4 = ${num(share / 100)}, or ${num(share)}%.` },
      wrong: [
        { value: 400 * share / 100, why: "You left out the 4. It comes from two sums, and each of them brings a 2.", mistake: "stopped-early", work: [`${num(x)}² = ${num(x * x)}, which is ${num(4 * share)}%`] },
        { value: 25 * x, why: "You divided x by 4 and did not square it. The frequency and the distance both come in twice, once from E to B and once from B to E.", mistake: "grows-evenly", work: [`${num(x)} ÷ 4 = ${num(x / 4)}, or ${num(25 * x)}%`] },
        { value: 100 - share, why: "That is what is left of the field. The question asks how much is missing.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}`] },
        { value: share / 100, why: `${num(share / 100)} is the share. In percent it is a hundred times as much.`, mistake: "stopped-early", work: [`${num(x * x)} ÷ 4 = ${num(share / 100)}`] },
      ],
      solution: ["The first correction takes away the share x²/4 of the field in the middle.", `x² = ${num(x)} × ${num(x)} = ${num(x * x)}, and a quarter of that is ${num(share / 100)}.`, `In percent that is ${num(share)}%.`],
      sense: `The next correction would be x⁴/64 = ${num(x ** 4 / 64)}. That is too little to matter here.`,
      proof: () => 100 * firstCorrection(x),
    });
  }
  const p = pick(r, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 1), k = pick(r, 2, 3, 4, 5), what = r.pick(["f", "r"] as const), back = r.chance(0.3), right = back ? p : p * k * k, given = back ? p * k * k : p;
  if (right > 12 || given > 12) return null;
  const f = pick(r, 40, 50, 60, 80, 100), R = pick(r, 3, 4, 5, 8, 10);
  const text = what === "f" ? `At ${f * (back ? k : 1)} MHz the electric field at the edge of two round plates is ${num(given)}% weaker than in the middle. About how much weaker is it at ${f * (back ? 1 : k)} MHz?` : `Two round plates are driven at a high frequency. At ${R * (back ? k : 1)} cm from the middle the electric field is ${num(given)}% weaker than in the middle. About how much weaker is it at ${R * (back ? 1 : k)} cm?`;
  return asked(r, "%", "E makes B, and B takes away from E. How often does the frequency come in, and how often the distance?", {
    question: text,
    right: { value: right, why: `The share goes with the square of ω r/c. ${back ? partOf(k) : k === 2 ? "Twice" : `${k} times`} the ${what === "f" ? "frequency" : "distance"} gives ${back ? `1/${k * k} of` : `${k * k} times`} the share.` },
    wrong: [
      { value: back ? given / k : given * k, why: `You let it change by ${k}. But the ${what === "f" ? "frequency" : "distance"} comes in twice: once when E makes B, and once more when B takes away from E.`, mistake: "grows-evenly", work: [`${num(given)} ${back ? "÷" : "×"} ${k} = ${num(back ? given / k : given * k)}%`] },
      { value: given, why: what === "f" ? "The plates are the same, that is true. What counts is how they compare with the wave, and the wave has another length now." : "The frequency is the same, that is true. But farther out the way around the circle is longer, and it catches more of the changing field.", mistake: "forgot-the-wave" },
      { value: back ? given * k * k : given / (k * k), why: "You went the wrong way. The slower the swing and the smaller the circle, the more even is the field.", mistake: "upside-down", work: [`${num(given)} ${back ? "×" : "÷"} ${k * k} = ${num(back ? given * k * k : given / (k * k))}%`] },
    ],
    solution: ["One round goes from E to B and back to E.", `${what === "f" ? "A faster swing makes E change faster, and that gives more B. This B changes faster as well." : "A wider circle catches more changing E, and that gives more B. The upright loop out to there is wider as well."} So the share goes with the square.`, `${k} × ${k} = ${k * k}, and ${num(given)} ${back ? "÷" : "×"} ${k * k} = ${num(right)}%.`],
    sense: "This holds as long as the share is small. Later the next corrections come in.",
    proof: () => (given * firstCorrection(back ? 0.2 / k : 0.2 * k)) / firstCorrection(0.2),
  });
}

function round2(r: Random): Made | null {
  if (r.chance(0.6)) {
    const [thing, R, f] = r.pick([["A machine that etches computer chips has two round plates", pick(r, 15, 20, 25), pick(r, 13.56, 27.12, 40, 60, 100)], ["A capacitor in a radio transmitter has round plates", pick(r, 4, 5, 6, 8, 10), pick(r, 80, 100, 150, 200, 250)], ["Two round metal plates face each other in a laboratory", pick(r, 5, 8, 10, 12, 15), pick(r, 50, 75, 100, 150)]] as const);
    const wave = 30000 / f, x = (2 * PI * R) / wave, share = 25 * x * x;
    if (x > 0.62 || share < 0.25) return null;
    return asked(r, "%", "First the length of the wave: 300 m ÷ the frequency in MHz. Then x = 6.283 × r ÷ wavelength.", {
      question: `${thing} with a radius of ${R} cm. They are driven at ${f} MHz. By what percent is the electric field at the edge weaker than in the middle? The first correction is enough.`,
      right: { value: share, why: `The wave is ${num(wave)} cm long, so x = 6.283 × ${R} ÷ ${num(wave)} = ${num(x, 4)}, and x²/4 = ${num(share / 100)}, or ${num(share)}%.` },
      wrong: [
        { value: share / (4 * PI * PI), why: `You compared the radius with the wavelength and left out the 2π. x is the whole way around the circle, counted in wavelengths.`, mistake: "swings-radians", work: [`${R} ÷ ${num(wave)} = ${num(R / wave)}`, `${num(R / wave)}² ÷ 4 = ${num(share / (400 * PI * PI))}, or ${num(share / (4 * PI * PI))}%`] },
        { value: 25 * x, why: "You divided x by 4 and did not square it. Frequency and distance come in twice, once from E to B and once from B to E.", mistake: "grows-evenly", work: [`${num(x, 4)} ÷ 4 = ${num(x / 4)}, or ${num(25 * x)}%`] },
        { value: 4 * share, why: "You put in the way across the plates. Everything is counted from the middle, so it is the radius that belongs there.", mistake: "neighbor-number", work: [`6.283 × ${2 * R} ÷ ${num(wave)} = ${num(2 * x, 4)}`, `${num(2 * x, 4)}² ÷ 4 = ${num(share / 25)}, or ${num(4 * share)}%`] },
        { value: 100 * x, why: "That is x itself. The share that is missing is x²/4.", mistake: "stopped-early", work: [`x = ${num(x, 4)}, or ${num(100 * x)}%`] },
      ],
      solution: [`Light goes 300 m in a millionth of a second. At ${f} MHz the wave has 300 ÷ ${f} = ${num(wave / 100)} m, or ${num(wave)} cm.`, `x is the way around the edge in wavelengths: 6.283 × ${R} ÷ ${num(wave)} = ${num(x, 4)}.`, `The field at the edge is weaker by x²/4 = ${num(x, 4)}² ÷ 4 = ${num(share / 100)}.`, `That is ${num(share)}%.`],
      sense: `The next correction, x⁴/64, would be ${num(x ** 4 / 64)}. ${share > 5 ? "In a machine that has to work evenly such a difference is a real problem." : "So one round is enough."}`,
      proof: () => 100 * firstCorrection((2 * PI * R * f * 1e6) / (C0 * 1e9)),
    });
  }
  const p = pick(r, 0.5, 1, 2, 4, 5), turn = r.chance(0.5), x = sqrt(0.04 * p), f = pick(r, 30, 50, 60, 100, 150, 200, 300), R = pick(r, 4, 5, 8, 10, 12, 15), rMax = (x * 30000) / (2 * PI * f), fMax = (x * 30000) / (2 * PI * R), right = turn ? rMax : fMax;
  if (turn ? rMax > 60 || rMax < 2 : fMax > 900) return null;
  return asked(r, turn ? "cm" : "MHz", `Turn x²/4 = ${num(p / 100)} around to find x. Then x is 6.283 × r ÷ wavelength.`, {
    question: turn ? `At ${f} MHz the electric field between two round plates is to be even: at the edge it may be ${p}% weaker than in the middle, and not more. How large may the radius of the plates be, in cm?` : `Two round plates have a radius of ${R} cm. Up to what frequency, in MHz, is the electric field at the edge no more than ${p}% weaker than in the middle?`,
    right: { value: right, why: `x²/4 = ${num(p / 100)} gives x = ${num(x, 4)}. ${turn ? `The wave is ${num(30000 / f)} cm long, and r = ${num(x, 4)} × ${num(30000 / f)} ÷ 6.283 = ${num(rMax)} cm.` : `The wavelength must be 6.283 × ${R} ÷ ${num(x, 4)} = ${num(30000 / fMax)} cm, and that is ${num(fMax)} MHz.`}` },
    wrong: [
      { value: right * (p / 25 / x), why: "You did not take the root. The share goes with the square of x.", mistake: "stopped-early", work: [`4 × ${num(p / 100)} = ${num(p / 25)}`, turn ? `${num(p / 25)} × ${num(30000 / f)} ÷ 6.283 = ${num(right * (p / 25 / x))} cm` : `30,000 × ${num(p / 25)} ÷ (6.283 × ${R}) = ${num(right * (p / 25 / x))} MHz`] },
      { value: right / 2, why: "You left out the 4. The share is x²/4, so x² is four times the share.", mistake: "stopped-early", work: [`√${num(p / 100)} = ${num(x / 2, 4)}`, turn ? `${num(x / 2, 4)} × ${num(30000 / f)} ÷ 6.283 = ${num(right / 2)} cm` : `30,000 × ${num(x / 2, 4)} ÷ (6.283 × ${R}) = ${num(right / 2)} MHz`] },
      { value: right * 2 * PI, why: "The 6.283 is missing. x is the way around the circle in wavelengths, and not the radius in wavelengths.", mistake: "swings-radians", work: [turn ? `${num(x, 4)} × ${num(30000 / f)} = ${num(rMax * 2 * PI)} cm` : `30,000 × ${num(x, 4)} ÷ ${R} = ${num(fMax * 2 * PI)}`] },
      ...(turn ? [{ value: 2 * right, why: "That is how wide the plates may be, from edge to edge. The question asks for the radius.", mistake: "neighbor-number", work: [`2 × ${num(rMax)} = ${num(2 * rMax)} cm`] }] : []),
    ],
    solution: [`The share that is missing is x²/4, and it may be ${num(p / 100)}. So x² = ${num(p / 25)}, and x = ${num(x, 4)}.`, "x is the way around the edge, counted in wavelengths: x = 6.283 × r ÷ wavelength.", ...(turn ? [`At ${f} MHz the wavelength is 30,000 ÷ ${f} = ${num(30000 / f)} cm.`, `r = ${num(x, 4)} × ${num(30000 / f)} ÷ 6.283 = ${num(rMax)} cm.`] : [`So the wavelength must be at least 6.283 × ${R} ÷ ${num(x, 4)} = ${num(30000 / fMax)} cm.`, `The frequency is 30,000 ÷ ${num(30000 / fMax)} = ${num(fMax)} MHz.`])],
    sense: turn ? "At half the frequency the plates could be twice as large. Only the two together count." : "With plates half as large you could go twice as high. Only the two together count.",
    proof: () => solve((q) => firstCorrection((2 * PI * (turn ? q * f : R * q) * 1e6) / (C0 * 1e9)) - p / 100, 0.1, 3000),
  });
}

function round3(r: Random): Made | null {
  if (r.chance(0.6)) {
    const x = r.int(10, 23) / 10, a = (x * x) / 4, b = x ** 4 / 64, c = x ** 6 / 2304, E = 1 - a + b - c, left = 100 * E;
    if (left < 6) return null;
    const R = pick(r, 6, 8, 10, 12, 15), f = (x * C0) / (2 * PI * R), given = r.chance(0.5);
    return asked(r, "%", "Work out x²/4, x⁴/64 and x⁶/2304. The signs take turns.", {
      question: `${given ? `At the edge of two round plates x = ω r/c is ${num(x)}` : `Two round plates have a radius of ${R} cm. At ${num(f)} GHz the way around the edge is ${num(x)} wavelengths, so x = ω r/c is ${num(x)} there`}. One correction is no longer enough. How strong is the electric field at the edge, in percent of the field in the middle? Use three corrections.`,
      right: { value: left, why: `1 − ${num(a)} + ${num(b, 4)} − ${num(c, 4)} = ${num(E)}, or ${num(left)}%.` },
      wrong: [
        { value: 100 * (1 - a), why: "You stopped after the first correction. It was worked out from a field that is too strong, so it takes away too much.", mistake: "stopped-early", work: [`1 − ${num(a)} = ${num(1 - a)}, or ${num(100 * (1 - a))}%`] },
        { value: 100 * (1 - a - b - c), why: "You took away every correction. But each round turns the sign around, for two rates of change turn a swing into minus itself.", mistake: "upside-down", work: [`1 − ${num(a)} − ${num(b, 4)} − ${num(c, 4)} = ${num(1 - a - b - c)}, or ${num(100 * (1 - a - b - c))}%`] },
        { value: 100 * (1 - a + b), why: "Two corrections are not quite enough here. The third one still changes the result.", mistake: "stopped-early", work: [`1 − ${num(a)} + ${num(b, 4)} = ${num(1 - a + b)}, or ${num(100 * (1 - a + b))}%`] },
        { value: 100 * (1 - E), why: "That is how much is missing. The question asks how much is there.", mistake: "neighbor-number", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
      ].filter((w) => w.value > 0 && !same(w.value, left)),
      solution: ["Each round corrects the one before, and the signs take turns: 1 − x²/4 + x⁴/64 − x⁶/2304.", `x² = ${num(x * x)}, and a quarter of it is ${num(a)}.`, `x⁴ is the square of that, ${num(x ** 4)}, and divided by 64 it is ${num(b, 4)}.`, `x⁶ is ${num(x ** 6)}, and divided by 2304 it is ${num(c, 4)}.`, `1 − ${num(a)} + ${num(b, 4)} − ${num(c, 4)} = ${num(E)}, or ${num(left)}%.`],
      sense: `The next term, x⁸/147,456, is only ${num(x ** 8 / 147456)}. ${x > 1.9 ? "The wall of a can would stand not far outside, at x = 2.405." : "The field falls to zero at x = 2.405."}`,
      // One march outward that corrects both fields at every step. It misses the small terms of the sum that were left out.
      proof: () => 100 * (outward(x).E - x ** 8 / 147456 + x ** 10 / 14745600),
    });
  }
  const R = pick(r, 10, 15, 20, 25), f = pick(r, 27.12, 40, 60, 80, 100), n = pick(r, 1, 1.5, 2), wave = 30000 / f / n, x = (2 * PI * R) / wave, s = (x * x) / 4, slower = 100 * (1 - (1 - s) ** 2);
  if (s > 0.11 || s < 0.01) return null;
  return asked(r, "%", "First the share that is missing in the field. Then the square of what is left.", {
    question: `A machine etches a round disk between two plates at ${f} MHz. The etching goes with the square of the electric field. The edge of the disk is ${R} cm from the middle. ${n === 1 ? "" : `The glowing gas between them makes the waves run ${n} times slower than in empty space, so they are ${n} times shorter. `}By how many percent is the etching slower at the edge than in the middle? Use the first correction.`,
    right: { value: slower, why: `The wave is ${num(wave)} cm long, so x = ${num(x, 4)}, and the field is weaker by x²/4 = ${num(s)}. Then ${num(1 - s)}² = ${num((1 - s) ** 2)}, so the etching is ${num(slower)}% slower.` },
    wrong: [
      { value: 100 * s, why: "That is how much weaker the field is. The etching goes with its square, and that suffers about twice as much.", mistake: "stopped-early", work: [`${num(x, 4)}² ÷ 4 = ${num(s)}, or ${num(100 * s)}%`] },
      { value: 100 * (1 - s) ** 2, why: "That is how fast it still goes at the edge. The question asks how much slower it is.", mistake: "neighbor-number", work: [`${num(1 - s)}² = ${num((1 - s) ** 2)}, or ${num(100 * (1 - s) ** 2)}%`] },
      ...(n > 1 ? [{ value: 100 * (1 - (1 - s / (n * n)) ** 2), why: "You took the wave of empty space. In the gap it is shorter, and what counts is how many waves fit.", mistake: "forgot-the-wave", work: [`30,000 ÷ ${f} = ${num(30000 / f, 4)} cm`, `6.283 × ${R} ÷ ${num(30000 / f, 4)} = ${num(x / n, 4)}`, `1 − (1 − ${num(x / n, 4)}² ÷ 4)² = ${num(1 - (1 - s / (n * n)) ** 2)}, or ${num(100 * (1 - (1 - s / (n * n)) ** 2))}%`] }] : []),
      { value: 100 * (1 - (1 - x / 4) ** 2), why: "You divided x by 4 and did not square it. Frequency and distance come in twice.", mistake: "grows-evenly", work: [`${num(x, 4)} ÷ 4 = ${num(x / 4)}`, `1 − (1 − ${num(x / 4)})² = ${num(1 - (1 - x / 4) ** 2)}, or ${num(100 * (1 - (1 - x / 4) ** 2))}%`] },
    ],
    solution: [`In empty space the wave has 30,000 ÷ ${f} = ${num(30000 / f)} cm.${n === 1 ? "" : ` In the gap it is ${n} times shorter: ${num(wave)} cm.`}`, `x = 6.283 × ${R} ÷ ${num(wave)} = ${num(x, 4)}.`, `The field at the edge is weaker by ${num(x, 4)}² ÷ 4 = ${num(s)}. So ${num(1 - s)} of it is left.`, `Its square is ${num((1 - s) ** 2)}. So the etching is slower by ${num(slower)}%.`],
    sense: "That is why makers of chips do not like to go to higher frequencies with large disks, though it would etch faster.",
    proof: () => { const e = 1 - firstCorrection(((2 * PI * R * f * 1e6) / (C0 * 1e9)) * n); return 100 * (1 + e) * (1 - e); },
  });
}

// ---------------------------------------------------------------- 3. The wall at the zero

const canNote: Idea = {
  id: "can-note", name: "The wall at the zero makes the note",
  spot: "A round metal can rings with an upright field, and you look for its lowest note, its size, or what changes when it is made larger or filled.",
  teach: [
    "Take a jump rope and swing it so that one point in the middle stands still. Now let a friend grab the rope just at this point. Nothing happens. The rope goes on swinging, for a point that stands still does not mind being held. If your friend grabs it anywhere else, the swing is broken.",
    "A metal wall does to a field what the hand does to the rope. It holds the field along itself at zero. Put it where the field is zero anyway, and nothing changes. Between two round plates this place is at x = 2.405, on a circle all around. A wall there closes the can, and the fields inside go on without any wire.",
    "So the size of the can and the length of the wave are tied together. The way around the can must be 2.405 wavelengths. In a can with a radius of 10 cm the way around is 62.8 cm, so the wave has 26.1 cm. Light makes 30 ÷ 26.1 = 1.15 such waves in a billionth of a second: 1.15 GHz. In short, f = 11.5 ÷ the radius in centimeters.",
    "The height is not in there. The field stands upright and is the same from floor to lid, so nothing has to fit in that direction.",
  ],
  see: {
    demo: { plot: "canmodes" },
    guess: "Look at the line of the upright field that is strongest in the middle. Now make the can taller by going to the right. Will the line fall? Then double the radius from 5 to 10 cm. By how much will it fall now?",
    saw: "Going to the right the line stays level: the height does not matter to this pattern. With twice the radius it drops from 2.3 to 1.15 GHz, half as high. The two lines that fall with the height belong to other patterns.",
  },
  plan: [
    "Is the field upright and the same from floor to lid? Then forget the height.",
    "Find the radius, half of the way across. Bring it to centimeters.",
    "f in GHz = 11.5 ÷ radius. For the size turn it around: radius = 11.5 ÷ f.",
    "If the inside is filled and the waves run slower, the note falls by the same factor.",
  ],
  say: {
    ask: "How can you take away the wires, close the capacitor with a wall, and still have the same fields inside?",
    points: ["At one distance the electric field is always zero", "Metal only asks that the field along it be zero", "So a wall there changes nothing", "E makes B and B makes E, so inside they keep each other going"],
    model: "At a certain distance from the middle the electric field is zero all the time. Metal asks for just that: no electric field along its surface. So if I put a wall exactly there, it has nothing to change. The fields inside do not even notice it. And they do not need the wires either, because the changing electric field makes the magnetic one, and the changing magnetic field makes the electric one again. So the closed can goes on ringing by itself.",
  },
  step: "The note of the can",
  before: { lesson: "modes", what: "why only certain waves fit between two fixed ends" },
  make: (r, level): Made | null => (level === 1 ? note1(r) : level === 2 ? note2(r) : note3(r)),
};

/** The radius at which the upright field first falls to zero, found by walking outward from the middle. */
const firstZero = (() => { let found = 0; return () => (found ||= solve((x) => outward(x, 1500).E, 2, 3)); })();
const lowest = (radius: number): number => (firstZero() * C0) / (2 * PI * radius);

function note1(r: Random): Made | null {
  if (r.chance(0.55)) {
    const [thing, sizes] = r.pick([["An empty metal can", [3, 4, 5, 6, 8]], ["A round copper cavity", [3, 4, 5, 6, 8, 10, 12, 15, 20, 25]], ["A closed cake tin", [8, 10, 12, 15]], ["A cavity in a radar set", [2, 2.5, 3, 4]]] as const), a = r.pick(sizes), across = r.chance(0.5), f = 11.5 / a;
    return asked(r, "GHz", "11.5 divided by the radius in centimeters.", {
      question: `${thing} ${across ? `is ${2 * a} cm across` : `has a radius of ${a} cm`}. What is the frequency of its lowest upright swing, in GHz?`,
      right: { value: f, why: `${across ? `Its radius is ${a} cm, and ` : ""}11.5 ÷ ${a} = ${num(f)} GHz.` },
      wrong: [
        across ? { value: f / 2, why: "You put in the way across. The rule counts from the middle, so it wants the radius, which is half of that.", mistake: "neighbor-number", work: [`11.5 ÷ ${2 * a} = ${num(f / 2)} GHz`] } : { value: f * 2, why: "You halved the radius. But it is already the way from the middle to the wall.", mistake: "neighbor-number", work: [`11.5 ÷ ${num(a / 2)} = ${num(f * 2)} GHz`] },
        { value: a / 11.5, why: "The fraction is turned over. This way a huge can would have the highest note.", mistake: "upside-down", work: [`${a} ÷ 11.5 = ${num(a / 11.5)}`] },
        { value: 2.405 * 30 / a, why: "That is ω, in billions of radians a second. For whole swings divide by 6.283.", mistake: "swings-radians", work: [`2.405 × 30 ÷ ${a} = ${num((2.405 * 30) / a)}`] },
      ],
      solution: [...(across ? [`Everything is counted from the middle, so take the radius: ${2 * a} ÷ 2 = ${a} cm.`] : ["The wall must stand where the electric field is zero: ω a/c = 2.405."]), `In handy units that is f = 11.5 ÷ radius, in GHz and centimeters.`, `11.5 ÷ ${a} = ${num(f)} GHz.`],
      sense: `The wave is then 30 ÷ ${num(f, 4)} = ${num(30 / f)} cm long, somewhat more than the can is wide.`,
      proof: () => lowest(a),
    });
  }
  const f1 = pick(r, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.4, 3, 6), k = pick(r, 2, 3, 4, 5), larger = r.chance(0.6), kind = r.int(0, 2), f2 = kind === 1 ? f1 : larger ? f1 / k : f1 * k;
  const change = [`${larger ? `${times(k)} as large` : `${k} times smaller`} in every direction`, `${larger ? `${times(k)} as high` : `only 1/${k} as high`}, with the same radius`, `${larger ? `${times(k)} as wide` : `only 1/${k} as wide`}, with the same height`][kind];
  const other = kind === 1 ? (larger ? f1 / k : f1 * k) : f1;
  return asked(r, "GHz", "In which direction does the upright field change, and in which is it the same everywhere?", {
    question: `The lowest upright swing of a round can is at ${num(f1)} GHz. You build another can that is ${change}. Where is its lowest upright swing?`,
    right: { value: f2, why: kind === 1 ? "The upright field is the same from floor to lid, so the height does not matter." : `What counts is the radius, and it is ${larger ? `${times(k)} as large` : `1/${k} of the old one`}. The waves ${larger ? "get longer" : "get shorter"} by the same factor.` },
    wrong: [
      kind === 1 ? { value: other, why: "You let the height count. But the field stands upright and is the same at every height, so nothing has to fit between floor and lid.", mistake: "height-counts", work: [`${num(f1)} ${larger ? "÷" : "×"} ${k} = ${num(other)} GHz`] } : { value: other, why: "You kept the note, since it is the same kind of can. But the wave that fits into it has another length now.", mistake: "forgot-the-wave" },
      { value: larger ? f1 / (k * k) : f1 * k * k, why: "You let the size count twice. The wave gets longer in proportion to the radius, once and not squared.", mistake: "grows-evenly", work: [`${num(f1)} ${larger ? "÷" : "×"} ${k * k} = ${num(larger ? f1 / (k * k) : f1 * k * k)} GHz`] },
      { value: larger ? f1 * k : f1 / k, why: `${larger ? "A larger can has a slower swing, not a faster one" : "A smaller can has a faster swing, not a slower one"}.`, mistake: "upside-down", work: [`${num(f1)} ${larger ? "×" : "÷"} ${k} = ${num(larger ? f1 * k : f1 / k)} GHz`] },
    ],
    solution: ["The upright field falls from the middle to the wall, and there it must be zero. From floor to lid it is the same everywhere.", kind === 1 ? "So only the radius counts, and it has not changed." : `So only the radius counts. It is ${larger ? `${times(k)} as large` : `1/${k} of the old one`}, and so is the wave.`, kind === 1 ? `The note stays at ${num(f1)} GHz.` : `Light keeps its speed, so ${larger ? "longer" : "shorter"} waves mean a ${larger ? "lower" : "higher"} frequency: ${num(f1)} ${larger ? "÷" : "×"} ${k} = ${num(f2)} GHz.`],
    sense: kind === 1 ? "Think of the coil and the capacitor: a taller can has less capacitance and more inductance, by the same factor." : "It is the same with drums: twice as wide, one octave lower.",
    proof: () => { const a = (firstZero() * C0) / (2 * PI * f1); return lowest(kind === 1 ? a : larger ? a * k : a / k); },
  });
}

function note2(r: Random): Made | null {
  if (r.chance(0.55)) {
    const [thing, mhz] = r.pick([["A cavity for a storage ring for electrons is to ring", pick(r, 352, 500)], ["A cavity that pushes the particles of an accelerator along is to ring", pick(r, 650, 805, 1300)], ["A laboratory needs a round cavity that rings", pick(r, 900, 1420, 2450, 3000)], ["For a radar set a round cavity must ring", pick(r, 2800, 5600, 9400)]] as const), a = 11500 / mhz, h = Number((a * pick(r, 0.5, 0.8, 1, 1.2, 1.5)).toPrecision(2));
    return asked(r, "cm", "Turn the rule around: radius = 11.5 ÷ frequency in GHz. Then look what was asked for.", {
      question: `${thing} at ${num(mhz)} MHz in its lowest upright swing. It is to be ${num(h)} cm high. How wide must it be inside, from wall to wall, in cm?`,
      right: { value: 2 * a, why: `${num(mhz)} MHz are ${num(mhz / 1000)} GHz. The radius is 11.5 ÷ ${num(mhz / 1000)} = ${num(a)} cm, so it is ${num(2 * a)} cm wide.` },
      wrong: [
        { value: a, why: "That is the radius, from the middle to the wall. The question asks for the way across.", mistake: "neighbor-number", work: [`11.5 ÷ ${num(mhz / 1000)} = ${num(a)} cm`] },
        { value: 30000 / mhz, why: "You made the can one wavelength wide. But the wavy curve of a round can has its first zero at 2.405, and that makes the can a bit narrower than a wave.", mistake: "whole-multiples", work: [`30 ÷ ${num(mhz / 1000)} = ${num(30000 / mhz)} cm`] },
        { value: (23 * mhz) / 1000, why: "You multiplied. But a high note needs a small can, so the frequency belongs below the line.", mistake: "upside-down", work: [`2 × 11.5 × ${num(mhz / 1000)} = ${num((23 * mhz) / 1000)}`] },
        { value: 15000 / mhz, why: "You made the can half a wavelength wide, as if it were a string with fixed ends. In a round can the curve is another one, and it needs more room.", mistake: "whole-multiples", work: [`15 ÷ ${num(mhz / 1000)} = ${num(15000 / mhz)} cm`] },
      ],
      solution: ["The field is upright, so the height does not count. Forget it.", `${num(mhz)} MHz are ${num(mhz / 1000)} GHz.`, `From f = 11.5 ÷ radius comes radius = 11.5 ÷ ${num(mhz / 1000)} = ${num(a)} cm.`, `From wall to wall that is 2 × ${num(a)} = ${num(2 * a)} cm.`],
      sense: `The wave has ${num(30000 / mhz)} cm. A cavity is always about as large as the wave that lives in it.`,
      proof: () => 2 * solve((x) => lowest(x) - mhz / 1000, 0.1, 100),
    });
  }
  const y = pick(r, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75), a = pick(r, 4, 5, 8, 10, 12, 20), x = 2.405 * y, s1 = (x * x) / 4, s2 = x ** 4 / 64, s3 = x ** 6 / 2304, E = 1 - s1 + s2 - s3, left = 100 * E;
  return asked(r, "%", "At the wall x is 2.405. How large is x at this place? Then use the sum 1 − x²/4 + x⁴/64 − x⁶/2304.", {
    question: `A round can with a radius of ${a} cm rings in its lowest upright swing. How strong is the electric field ${num(a * y)} cm from the middle, in percent of the field in the middle?`,
    right: { value: left, why: `There x = 2.405 × ${num(a * y)} ÷ ${a} = ${num(x)}, and the sum gives 1 − ${num(s1)} + ${num(s2)} − ${num(s3)} = ${num(E)}.` },
    wrong: [
      { value: 100 * (1 - y), why: "You let the field fall evenly from the middle to the wall. But it is level in the middle and gets steep only farther out.", mistake: "grows-evenly", work: [`1 − ${num(a * y)}/${a} = ${num(1 - y)}, or ${num(100 * (1 - y))}%`] },
      { value: 100 * (1 - s1), why: "One correction is not enough here. It takes away too much.", mistake: "stopped-early", work: [`1 − ${num(s1)} = ${num(1 - s1)}, or ${num(100 * (1 - s1))}%`] },
      { value: 100 * (1 - (y * y) / 4), why: "You put in the share of the radius for x. But at the wall x is 2.405 and not 1.", mistake: "neighbor-number", work: [`1 − ${num(y)}² ÷ 4 = ${num(1 - (y * y) / 4)}, or ${num(100 * (1 - (y * y) / 4))}%`] },
    ].filter((w) => !same(w.value, left)),
    solution: ["The curve is the one between the plates, with its zero at the wall. So x is 2.405 there, and in between it grows evenly with the distance.", `At ${num(a * y)} cm it is 2.405 × ${num(a * y)} ÷ ${a} = ${num(x)}.`, `Now the sum: x²/4 = ${num(s1)}, x⁴/64 = ${num(s2)}, x⁶/2304 = ${num(s3)}.`, `1 − ${num(s1)} + ${num(s2)} − ${num(s3)} = ${num(E)}, or ${num(left)}%.`],
    sense: "The radius of the can does not matter, only the share of the way to the wall.",
    proof: () => 100 * outward(firstZero() * y).E,
  });
}

function note3(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const a = pick(r, 2, 3, 4, 5, 6, 8, 10, 12), [stuff, n] = pick(r, ["oil", 1.5], ["a plastic", 1.45], ["a ceramic", 3], ["paraffin", 1.5], ["a ceramic", 6], ["a plastic foam", 1.1]), f = 11.5 / a / n, h = pick(r, 2, 3, 5, 10);
    return asked(r, "GHz", "The wave that fits has the same length as before. What does it mean for the frequency that it runs slower?", {
      question: `A round can with a radius of ${a} cm and a height of ${h} cm is filled with ${stuff}, in which waves run ${n} times slower than in empty space. What is the frequency of its lowest upright swing, in GHz?`,
      right: { value: f, why: `Empty it would be 11.5 ÷ ${a} = ${num(11.5 / a)} GHz. The same wave fits, but it runs ${n} times slower, so the note is ${n} times lower.` },
      wrong: [
        { value: 11.5 / a, why: "That is the empty can. The filling does not change the length of the wave that fits, but it does change how fast the wave runs.", mistake: "stopped-early", work: [`11.5 ÷ ${a} = ${num(11.5 / a)} GHz`] },
        { value: (11.5 / a) * n, why: "You went the wrong way. Slower waves make fewer swings in a second.", mistake: "upside-down", work: [`${num(11.5 / a)} × ${n} = ${num((11.5 / a) * n)} GHz`] },
        { value: 11.5 / a / (n * n), why: "You divided twice. The capacitance does grow with the square of this number, but the frequency goes with one over the root of it.", mistake: "grows-evenly", work: [`${num(11.5 / a)} ÷ ${num(n * n)} = ${num(11.5 / a / (n * n))} GHz`] },
      ],
      solution: ["The wall still asks for zero field. So the pattern has the same shape as before, and the wave has the same length.", `In empty space that is 11.5 ÷ ${a} = ${num(11.5 / a)} GHz. The height does not count.`, `In ${stuff.replace(/^a /, "the ")} the wave runs ${n} times slower, so it makes ${n} times fewer swings a second.`, `${num(11.5 / a)} ÷ ${n} = ${num(f)} GHz.`],
      sense: "The antenna masts of telephone companies use small ceramic blocks for this. A wave that runs slowly fits into a small part.",
      proof: () => solve((g) => outward((2 * PI * a * g * n) / C0, 1500).E * -1, (0.8 * 11.5) / a / n, (1.3 * 11.5) / a / n),
    });
  }
  if (kind === 1) {
    const [metal, per] = pick(r, ["copper", 17], ["aluminum", 23], ["brass", 19]), warm = pick(r, 2, 5, 10, 15, 20), f = pick(r, 0.5, 1.3, 2.3, 3, 5, 9.4), shift = f * 1e6 * per * 1e-6 * warm, both = f * 1e6 * 3 * per * 1e-6 * warm;
    return asked(r, "kHz", "By which share does the radius grow? The frequency changes by the same share.", {
      question: `A round ${metal} cavity rings at ${num(f)} GHz. Then it gets ${warm} degrees warmer. For each degree every length in it grows by ${per} millionths. By how many kHz does the note fall?`,
      right: { value: shift, why: `The radius grows by ${warm} × ${per} = ${warm * per} millionths, and the frequency falls by the same share: ${num(f)} GHz × ${warm * per} millionths = ${num(shift)} kHz.` },
      wrong: [
        { value: both, why: "You let the radius, the height and the width all count. The upright field asks only for the radius.", mistake: "height-counts", work: [`3 × ${warm * per} = ${num(3 * warm * per)} millionths`, `${num(f * 1e6)} kHz × ${num(3 * warm * per * 1e-6)} = ${num(both)} kHz`] },
        { value: shift / warm, why: `That is for one degree. It got ${warm} degrees warmer.`, mistake: "stopped-early", work: [`${num(f * 1e6)} kHz × ${per} millionths = ${num(shift / warm)} kHz`] },
        { value: shift / 2, why: "You let the frequency go with the root of the radius. It goes with one over the radius itself.", mistake: "grows-evenly", work: [`${num(shift)} ÷ 2 = ${num(shift / 2)} kHz`] },
      ],
      solution: [`Every length grows by the same share: ${warm} × ${per} = ${warm * per} millionths.`, "The frequency goes with one over the radius. For so small a change that means: as large a share up here, as large a share down there.", `${num(f)} GHz are ${num(f * 1e6)} kHz.`, `${num(f * 1e6)} × ${num(warm * per * 1e-6)} = ${num(shift)} kHz.`],
      sense: `The peak of a cavity with a Q of 18,000 would be about ${num((f * 1e6) / 18000)} kHz wide. ${shift > (f * 1e6) / 18000 ? "So the note walks right off its peak. That is why such cavities are kept at a steady temperature." : "So the note moves by a part of its width. In accelerators even that is too much, and the temperature is held steady."}`,
      proof: () => { const a = (firstZero() * C0) / (2 * PI * f); return (lowest(a) - lowest(a * (1 + per * 1e-6 * warm))) * 1e6; },
    });
  }
  const a = pick(r, 2, 3, 4, 5, 6, 8, 10), k = pick(r, 1.5, 2, 2.5, 3), f = 11.5 / a, b = a * k, wide = r.chance(0.5), x = 2.405 / k, E = outward(x, 400).E;
  return asked(r, "GHz", "Look at the wave between the plates. Where is its first zero, and where is the wall?", {
    question: `Between two very wide round plates the electric field swings, strongest in the middle. Its first zero lies ${a} cm from the middle. A round wall is to be put up ${num(b)} cm from the middle, and just there the field is to be zero for the first time. ${wide ? "The distance between the plates stays the same. " : ""}To what frequency must you go, in GHz?`,
    right: { value: f / k, why: `Now the first zero must lie ${num(b)} cm out. So f = 11.5 ÷ ${num(b)} = ${num(f / k)} GHz.` },
    wrong: [
      { value: f, why: `That is the frequency you have now. With it the field is zero at ${a} cm and not at ${num(b)} cm. At the place of the wall it is not zero, and the metal would not accept that.`, mistake: "metal-rule", work: [`11.5 ÷ ${a} = ${num(f)} GHz`] },
      { value: f * k, why: "You went the wrong way. To bring the zero farther out the wave has to get longer, and that means a lower frequency.", mistake: "upside-down", work: [`${num(f)} × ${num(k)} = ${num(f * k)} GHz`] },
      { value: 11.5 / (b - a), why: `You counted from the old zero to the wall. But the curve starts in the middle, and there x is zero.`, mistake: "neighbor-number", work: [`${num(b)} − ${a} = ${num(b - a)} cm`, `11.5 ÷ ${num(b - a)} = ${num(11.5 / (b - a))} GHz`] },
    ],
    solution: ["The field between the plates is a function of x = ω r/c alone, and its first zero is at x = 2.405.", `To have this zero ${num(b)} cm from the middle, the frequency must be 11.5 ÷ ${num(b)} = ${num(f / k)} GHz.`, "Then the wall stands where there is no field along it. It changes nothing, and you may cut off everything outside."],
    sense: `At the old frequency of ${num(f)} GHz the field would have been zero at ${a} cm already. At this new one it still has ${num(100 * E)}% of its strength there.`,
    proof: () => solve((g) => -outward((2 * PI * b * g) / C0, 1500).E, (0.7 * f) / k, (1.4 * f) / k),
  });
}

// ---------------------------------------------------------------- 4. It is still a coil and a capacitor

const stillCircuit: Idea = {
  id: "still-a-circuit", name: "Lid and floor, wall and room",
  spot: "Something about a cavity is changed: a gap is narrowed, a wall is moved, loops are added. You ask what it does to C, to L and to the note.",
  teach: [
    "Shake a bottle half full of water back and forth. It has a rhythm of its own, from two things: how much there is to move, and how strongly it is pushed back. Every thing that swings has these two. In the can they are easy to point at, though they are one piece of metal.",
    "Lid and floor face each other and hold the charge. They are the capacitor. Bring them closer, and the charges on the two faces pull on each other and make room for more. So half the distance means twice the capacitance. Twice the area does the same.",
    "The current runs down the wall, and the room inside is full of its magnetic lines. That is the coil. More room for the lines means more flux for the same current, and that is more inductance. Two loops side by side share the work. For the same voltage each makes its own change of current, so together they act like a coil with half the inductance.",
    "Then there is one rule for the note, f = 1/(2π √(L C)). Four times the capacitance makes the root twice as large, and the note half as high.",
  ],
  see: {
    demo: { plot: "impedance" },
    guess: "Let this coil and this capacitor stand for a can: the wall is the coil, and lid and floor are the capacitor. They cancel at 398 Hz: that is their note. Now make the can twice as tall, with half the capacitance, 10 µF, and twice the inductance, 16 mH. Then go back and make it twice as wide: four times the capacitance, 80 µF, and still 8 mH. Guess both notes first.",
    saw: "With 10 µF and 16 mH the note is 398 Hz as before, for a half times two is one. With 80 µF and 8 mH it is 199 Hz. L C is four times as large, so the note is half as high. A can does just this with height and radius, only some million times faster.",
  },
  plan: [
    "Point at the two faces with charge. Did they get closer, or larger? Then C grows.",
    "Point at the room with the magnetic lines. Did it get larger? Then L grows. Loops side by side make L smaller.",
    "Multiply the two changes. That is the change of L C.",
    "The note goes with one over the root of it.",
  ],
  say: {
    ask: "A klystron is tuned with a screw that presses the lid of its cavity a little closer to the floor in the middle. Why does the note fall?",
    points: ["In the middle the electric field is strong, so there the lid and the floor are the capacitor", "Closer faces hold more charge for each volt", "The room for the magnetic lines, near the wall, hardly changes", "More C and the same L make a slower swing"],
    model: "In the middle of the can lid and floor work as a capacitor, and there the electric field is strongest. If I press them closer together, they hold more charge for each volt. So the capacitance grows. The magnetic lines run mostly farther out, near the wall, and there nothing has changed, so the inductance stays about the same. With a larger C it takes longer to empty and fill the plates at each swing. So the note gets lower.",
  },
  step: "It is still a circuit",
  before: { lesson: "resonance", what: "why a coil and a capacitor swing together, and at which rhythm" },
  make: (r, level): Made | null => (level === 1 ? circuit1(r) : level === 2 ? circuit2(r) : circuit3(r)),
};

function circuit1(r: Random): Made | null {
  if (r.chance(0.35)) {
    const [what, C, L] = r.pick([
      ["A screw presses the lid a little closer to the floor, just in the middle where the beam goes through", 1.2, 1], ["The two small plates in the middle of a pumpkin cavity are pulled a little farther apart", 0.8, 1], ["Oil is filled into the gap between the two plates in the middle. With it they hold twice as much charge for each volt", 2, 1],
      ["The outer wall of a pumpkin cavity is bulged outward, so that there is more room for the magnetic lines. The plates in the middle stay as they are", 1, 1.3], ["The outer wall of a pumpkin cavity is pressed inward, so that there is less room for the magnetic lines. The plates in the middle stay as they are", 1, 0.8], ["The two plates in the middle of a cavity are replaced by smaller ones, at the same distance", 0.6, 1],
    ] as const), down = L * C > 1, who = r.pick(PEOPLE);
    const texts = { down: "It falls", up: "It rises", same: "It stays where it was" } as const, right = down ? "down" : "up";
    const cause = C === 1 ? (L > 1 ? "More room for the magnetic lines means more inductance" : "Less room for the magnetic lines means less inductance") : C > 1 ? "The plates now hold more charge for each volt, so C is larger" : "The plates now hold less charge for each volt, so C is smaller";
    return {
      question: `${what}. ${who} listens to the lowest note of the cavity. What happens to it?`,
      right: { text: texts[right], value: right, why: `${cause}, and the note goes with 1/√(L C).` },
      wrong: [
        { text: texts[down ? "up" : "down"], value: down ? "up" : "down", why: `${cause}. A ${down ? "larger L C makes the swing slower and not faster" : "smaller L C makes the swing faster and not slower"}.`, mistake: "lost-l-and-c" },
        { text: texts.same, value: "same", why: "The metal is the same, but one of the two things that make the rhythm has changed.", mistake: "lost-l-and-c" },
      ],
      solution: ["Ask what the change does to C and what it does to L. C is about the two faces with charge, L is about the room for the magnetic lines.", `${cause}. The other one stays about as it was.`, `The rhythm is ω = 1/√(L C). So the note ${down ? "falls" : "rises"}.`],
      sense: "It is like a weight on a spring: more weight or a softer spring makes it slower.",
      proof: () => { const ratio = letGo(1 / (L * C)) / letGo(1); return ratio < 0.999 ? "down" : ratio > 1.001 ? "up" : "same"; },
    };
  }
  const q = pick(r, 2, 3, 4, 5), k = q * q, f = pick(r, 120, 200, 300, 400, 600, 900, 1200, 1500, 2400, 3000), more = r.chance(0.6), what = r.int(0, 2), f2 = more ? f / q : f * q;
  const cause = [`the gap between the two plates in its middle is made ${more ? `${k} times narrower` : `${k} times wider`}`, `the plates in its middle get ${more ? `${k} times` : `1/${k} of`} the area, at the same distance`, `the room for the magnetic lines is changed so that the inductance is ${more ? `${k} times as large` : `1/${k} of the old one`}`][what];
  return asked(r, "MHz", what === 2 ? "How does the frequency go with L?" : "First: by what factor does the capacitance change? Then: how does the frequency go with C?", {
    question: `A cavity shaped like a pumpkin rings at ${num(f)} MHz. Then ${cause}. Everything else stays the same. At what frequency does it ring now?`,
    right: { value: f2, why: `${what === 2 ? "L" : "C"} is ${more ? `${k} times as large` : `1/${k} of the old one`}. The root of ${k} is ${q}, so the frequency is ${more ? "divided" : "multiplied"} by ${q}.` },
    wrong: [
      { value: more ? f / k : f * k, why: `You let the frequency change by ${k}. It goes with one over the root of L C, and the root of ${k} is ${q}.`, mistake: "grows-evenly", work: [`${num(f)} ${more ? "÷" : "×"} ${k} = ${num(more ? f / k : f * k)} MHz`] },
      { value: more ? f * q : f / q, why: what === 0 ? `You turned the capacitance around. ${more ? "Closer plates hold more charge for each volt" : "Plates that are farther apart hold less charge for each volt"}.` : `${more ? "A larger L C makes the swing slower" : "A smaller L C makes the swing faster"}.`, mistake: "lost-l-and-c", work: [`${num(f)} ${more ? "×" : "÷"} ${q} = ${num(more ? f * q : f / q)} MHz`] },
      { value: f, why: "You kept the note, as for a can that gets taller. There L and C change in opposite ways and cancel. Here only one of them changes.", mistake: "lost-l-and-c" },
    ],
    solution: [what === 0 ? `Plates that are ${k} times ${more ? "closer" : "farther apart"} hold ${more ? `${k} times as much` : `1/${k} of the`} charge for each volt. So C is ${more ? `${k} times as large` : `1/${k} of the old one`}.` : what === 1 ? `The capacitance goes with the area. So C is ${more ? `${k} times as large` : `1/${k} of the old one`}.` : `L is ${more ? `${k} times as large` : `1/${k} of the old one`}, and C has not changed.`, `The frequency goes with 1/√(L C), and √${k} = ${q}.`, `${num(f)} ${more ? "÷" : "×"} ${q} = ${num(f2)} MHz.`],
    sense: "To change the note by a factor of 2 you need a factor of 4 in C or L. The root makes tuning hard work.",
    proof: () => (f * letGo(more ? 1 / k : k)) / letGo(1),
  });
}

function circuit2(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [n, q] = pick(r, [4, 2], [9, 3], [16, 4], [25, 5], [36, 6], [64, 8], [8, sqrt(8)], [12, sqrt(12)], [20, sqrt(20)]), f = pick(r, 60, 80, 100, 120, 150, 200, 250, 300);
    return asked(r, "MHz", "What does a second loop beside the first do to the inductance?", {
      question: `Two small plates and one loop of wire ring at ${f} MHz. Now you join more equal loops to the same plates, all the way around like the ribs of a pumpkin, until there are ${n} of them. Take it that they do not feel each other. At what frequency does it ring then?`,
      right: { value: f * q, why: `${n} loops side by side have 1/${n} of the inductance. So the note is √${n} = ${num(q, 4)} times as high: ${num(f * q)} MHz.` },
      wrong: [
        { value: f / q, why: "You let the inductance grow with the number of loops, as in a row. Side by side each loop adds a current of its own, so for the same voltage the whole current changes faster.", mistake: "lost-l-and-c", work: [`${f} ÷ ${num(q, 4)} = ${num(f / q)} MHz`] },
        { value: f * n, why: `You left out the root. The inductance is 1/${n}, but the frequency goes with one over the root of it.`, mistake: "grows-evenly", work: [`${f} × ${n} = ${num(f * n)} MHz`] },
        { value: f, why: "You kept the note. But each new loop is one more way for the current, and that makes the turning around quicker.", mistake: "lost-l-and-c" },
      ],
      solution: ["All loops have the same voltage, the one of the plates. In each of them it drives a current that changes at the same rate.", `So all together the current changes ${n} times as fast. That is what 1/${n} of the inductance means.`, `The frequency goes with 1/√(L C). So it grows by √${n} = ${num(q, 4)}.`, `${f} × ${num(q, 4)} = ${num(f * q)} MHz.`],
      sense: "When the ribs touch, there is a closed wall, and nothing can leak out any more.",
      proof: () => { let [v, i, t] = [1, 0, 0]; const dt = 2e-4; while (v > 0) { v -= n * i * dt; i += v * dt; t += dt; } return (f * (PI / 2)) / t; },
    });
  }
  if (kind === 1) {
    const [taller, wider] = pick(r, [2, 1], [3, 1], [1, 2], [1, 3], [0.5, 1], [2, 2], [3, 2], [2, 3], [1, 0.5], [0.5, 2], [4, 2]), C = (wider * wider) / taller, L = taller, f = pick(r, 0.9, 1.2, 1.5, 1.8, 2.4, 3, 3.6, 4.8), f2 = f / wider;
    const size = (x: number) => (x === 1 ? "the same" : x === 0.5 ? "half the" : `${times(x)} the`), word = (x: number) => (x === 1 ? "as large as before" : x === 0.5 ? "half as large" : x < 1 ? `${num(x)} times as large` : `${times(x)} as large`);
    return asked(r, "GHz", "C goes with the area of the lid divided by the height. L goes with the height.", {
      question: `A closed round can rings at ${num(f)} GHz. Another one has ${size(taller)} height and ${size(wider)} radius. Its inductance goes with the height alone, and its capacitance goes with the area of the lid divided by the height. At what frequency does it ring?`,
      right: { value: f2, why: `C is ${word(C)} and L is ${word(L)}. So L C changes by ${num(L * C)}, and the note goes with one over the root of that: ${num(f2)} GHz.` },
      wrong: [
        { value: f / sqrt(C), why: "You counted the capacitance alone. The magnetic lines fill the height, so the inductance has changed with it.", mistake: "stopped-early", work: [`C changes by ${num(C)}`, `${num(f)} ÷ ${num(sqrt(C), 4)} = ${num(f / sqrt(C))} GHz`] },
        { value: f / (L * C), why: "You left out the root. The note goes with 1/√(L C).", mistake: "grows-evenly", work: [`${num(f)} ÷ ${num(L * C)} = ${num(f / (L * C))} GHz`] },
        { value: f / sqrt(wider * wider * taller * taller), why: "You let the capacitance grow with the height. Lid and floor that are farther apart hold less charge for each volt.", mistake: "lost-l-and-c", work: [`C changes by ${num(wider * wider)} × ${num(taller)}`, `L changes by ${num(taller)}`, `${num(f)} ÷ ${num(wider * taller)} = ${num(f / (wider * taller))} GHz`] },
        { value: f * wider, why: "You turned the root around. A larger L C makes the swing slower.", mistake: "upside-down", work: [`${num(f)} × ${num(wider)} = ${num(f * wider)} GHz`] },
      ].filter((w) => !same(w.value, f2)),
      solution: [`The area of the lid goes with the square of the radius, so it is ${word(wider * wider)}. Divided by the height: C is ${word(C)}.`, `The magnetic lines fill the height, so L is ${word(L)}.`, `L C changes by ${num(C)} × ${num(L)} = ${num(L * C)}, and its root by ${num(wider)}.`, `${num(f)} ÷ ${num(wider)} = ${num(f2)} GHz.`],
      sense: "The height drops out, and the radius stays. That is just what the wavy curve told us: 11.5 divided by the radius.",
      proof: () => { const a = (firstZero() * C0) / (2 * PI * f); return lowest(a * wider); },
    });
  }
  const gap = pick(r, 1, 2, 2.5, 4, 5, 6), to = gap * pick(r, 0.5, 0.64, 0.81, 0.8, 0.9, 1.44, 1.21), f = pick(r, 1000, 1300, 2000, 2400, 2800, 3000), q = sqrt(to / gap), f2 = f * q;
  return asked(r, "MHz", "The capacitance goes with one over the distance of the plates.", {
    question: `In the middle of a klystron cavity two flat faces stand ${num(gap)} mm apart, with a hole for the beam. Take it that they make nearly the whole capacitance. The cavity rings at ${num(f)} MHz. Then the gap is set to ${num(to)} mm. At what frequency does it ring now?`,
    right: { value: f2, why: `The capacitance changes by ${num(gap)} ÷ ${num(to)} = ${num(gap / to)}, and the note by one over the root of that, ${num(q)}.` },
    wrong: [
      { value: f / q, why: `You turned the capacitance around. Plates that are ${to < gap ? "closer hold more charge for each volt, and that makes the note lower" : "farther apart hold less charge for each volt, and that makes the note higher"}.`, mistake: "lost-l-and-c", work: [`${num(f)} ÷ ${num(q)} = ${num(f / q)} MHz`] },
      { value: (f * to) / gap, why: "You left out the root. The note goes with 1/√(L C), and only C has changed.", mistake: "grows-evenly", work: [`${num(f)} × ${num(to)} ÷ ${num(gap)} = ${num((f * to) / gap)} MHz`] },
      { value: f, why: "You kept the note, as for a can that gets lower everywhere. There the inductance changes too and makes up for it. Here only the middle is changed.", mistake: "lost-l-and-c" },
    ],
    solution: [`The capacitance goes with one over the distance. It becomes ${num(gap)} ÷ ${num(to)} = ${num(gap / to)} times as large.`, "The magnetic lines run farther out, so L stays as it is.", `The note goes with 1/√(L C). It changes by 1 ÷ √${num(gap / to)} = ${num(q)}.`, `${num(f)} × ${num(q)} = ${num(f2)} MHz.`],
    sense: "A tenth of a millimeter already moves the note by many MHz. That is why these screws have a very fine thread.",
    proof: () => (f * letGo(to / gap)) / letGo(1),
  });
}

function circuit3(r: Random): Made | null {
  if (r.chance(0.5)) {
    const R = pick(r, 4, 5, 6, 8, 10), d = pick(r, 0.5, 1, 1.5, 2), L = pick(r, 2, 3, 4, 5, 8, 10), C = (8.854e-12 * PI * (R * 1e-3) ** 2) / (d * 1e-3), w = 1 / sqrt(L * 1e-9 * C), f = w / (2 * PI) / 1e6, n = pick(r, 1, 1, 2, 4), f2 = f * sqrt(n);
    if (f2 < 300 || f2 > 6000) return null;
    return asked(r, "MHz", "First C = ε₀ × area ÷ distance, all in meters. Then f = 1/(2π √(L C)).", {
      question: `Two round plates with a radius of ${R} mm stand ${num(d)} mm apart. ${n === 1 ? `A single loop of wire with ${L} billionths of a henry joins them.` : `${n === 2 ? "Two" : "Four"} equal loops of wire join them side by side. Each has ${L} billionths of a henry, and they do not feel each other.`} At what frequency does this ring, in MHz? ε₀ is 8.85 × 10⁻¹².`,
      right: { value: f2, why: `C is ${num(C * 1e12)} million-millionths of a farad${n === 1 ? "" : `, and the loops together have ${nano(L / n)}`}. The root of L C is ${num(1 / (w * sqrt(n)), 4)}, so f = ${num(f2)} MHz.` },
      wrong: [
        { value: f2 * 2 * PI, why: "That is ω, in millions of radians a second. A whole swing has 6.283 of them.", mistake: "swings-radians", work: [`1 ÷ ${under(1 / (w * sqrt(n)), 4)} = ${num(w * sqrt(n))}`, `${num(w * sqrt(n))} a second are ${num(f2 * 2 * PI)} million`] },
        ...(n > 1 ? [{ value: f / sqrt(n), why: `You added the inductances, as for coils in a row. Side by side the current has ${n} ways, so ${n} loops have less inductance than one.`, mistake: "lost-l-and-c", work: [`${n} × ${L} = ${n * L} billionths of a henry`, `f = ${num(f / sqrt(n))} MHz`] }] : []),
        { value: f2 / 2, why: "You put in the way across the plates for their radius. The area is then four times too large.", mistake: "neighbor-number", work: [`3.142 × ${num(2 * R * 1e-3)}² = ${num(PI * (2 * R * 1e-3) ** 2)} m²`, `f = ${num(f2 / 2)} MHz`] },
        ...(n > 1 ? [{ value: f, why: "That is with one loop. The others give the current more ways, and that makes it quicker.", mistake: "stopped-early", work: [`f = ${num(f)} MHz with ${L} billionths of a henry`] }] : []),
      ],
      solution: [`The area of a plate is 3.142 × ${num(R * 1e-3)}² = ${num(PI * (R * 1e-3) ** 2)} m².`, `C = 8.85 × 10⁻¹² × ${num(PI * (R * 1e-3) ** 2)} ÷ ${under(d * 1e-3)} = ${num(C)} F.`, ...(n === 1 ? [] : [`${n === 2 ? "Two" : "Four"} equal loops side by side have ${L} ÷ ${n} = ${nano(L / n)}.`]), `L C = ${num((L / n) * 1e-9)} × ${num(C)} = ${num(((L / n) * 1e-9) * C)}, and its root is ${num(1 / (w * sqrt(n)), 4)}.`, `f = 1 ÷ (6.283 × ${num(1 / (w * sqrt(n)), 4)}) = ${num(f2 * 1e6)} a second, or ${num(f2)} MHz.`],
      sense: "Things of a few millimeters with a single loop already ring in the range of telephones and radar.",
      // Let the charged plates empty themselves through the loops, in small steps.
      proof: () => { const dt = 1 / (f2 * 1e6 * 40000); let [q, i, t] = [1, 0, 0]; while (q > 0) { i += ((n * q) / (C * L * 1e-9)) * dt; q -= i * dt; t += dt; } return 1 / (4 * t) / 1e6; },
    });
  }
  const gap = pick(r, 1, 2, 3, 4, 5, 6, 8), p = pick(r, 7, 8, 10, 12, 15), up = r.chance(0.5), q = 1 + (up ? p : -p) / 100, to = gap * q * q, f = pick(r, 1300, 2000, 2450, 2800, 3000);
  return asked(r, "mm", "By what factor must the note change? Then by what factor the capacitance?", {
    question: `A cavity rings at ${num(f)} MHz. Nearly all its capacitance is in a narrow gap of ${gap} mm in the middle. You want the note ${p}% ${up ? "higher" : "lower"}. How wide must the gap be?`,
    right: { value: to, why: `The note must be ${num(q)} times as high, so C must be ${num(1 / (q * q))} times as large. The gap goes with one over C: ${gap} × ${num(q)}² = ${num(to)} mm.` },
    wrong: [
      { value: gap * q, why: `You changed the gap by ${p}% as well. But the note goes with the root of the gap. So the gap has to change by about twice as much.`, mistake: "grows-evenly", work: [`${gap} × ${num(q)} = ${num(gap * q)} mm`] },
      { value: gap / (q * q), why: `You went the wrong way. ${up ? "A wider gap means less capacitance, and that raises the note" : "A narrower gap means more capacitance, and that lowers the note"}.`, mistake: "lost-l-and-c", work: [`${gap} ÷ ${num(q)}² = ${num(gap / (q * q))} mm`] },
      { value: abs(to - gap), why: "That is by how much the gap has to change. The question asks how wide it must be then.", mistake: "stopped-early", work: [`${num(max(to, gap))} − ${num(min(to, gap))} = ${num(abs(to - gap))} mm`] },
    ],
    solution: [`The note must become ${num(q)} times as high.`, "Only C changes, and the note goes with 1/√C. A gap that is twice as wide has half the capacitance. So the note goes with the root of the gap.", `The gap must change by ${num(q)} × ${num(q)} = ${num(q * q, 4)}.`, `${gap} × ${num(q * q, 4)} = ${num(to)} mm.`],
    sense: `That is ${num(abs(to - gap))} mm ${up ? "more" : "less"} than before. To move the note by ${p}%, the gap has to change by about twice as many percent.`,
    proof: () => solve((x) => letGo(x / gap) / letGo(1) - q, gap * 0.3, gap * 3),
  });
}

// ---------------------------------------------------------------- 5. Where the fields are

const whereFields: Idea = {
  id: "where-the-fields-are", name: "Where the fields are, and which way they point", concept: true,
  spot: "Something is put into the can or cut into it: a loop, a wire, a bead, a hole, a beam. Or the question asks where and when a field is strong.",
  teach: [
    "Think of a merry-go-round that turns to and fro. In the middle hardly anything moves, and at the edge everything rushes. The magnetic field of the upright swing is like that: circles around the axis, nothing in the middle, strong toward the wall. The electric field is the other way around: upright like a pole, strongest in the middle, zero at the wall.",
    "In time they take turns as well. When the electric field is at its top, the magnetic one is zero. A quarter of a cycle later it is the other way around. So the energy goes to and fro between the middle and the outer part of the can.",
    "Whoever wants to talk to a field must go where it is strong, and must face it the right way. A loop talks to the magnetic field, and the lines have to pass through it. A straight wire talks to the electric field, and it has to lie along it.",
    "A small lump of metal tells on both. In the electric field it is like bringing the plates closer: the note falls. In the magnetic field it takes room away from the lines: the note rises.",
  ],
  see: {
    demo: { plot: "canswing" },
    guess: "At time 0 the electric field is at its top. Guess where the magnetic field is strongest a quarter of a cycle later: in the middle, at the wall, or somewhere before the wall? Then move the time to 0.25 and look.",
    saw: "It is strongest at about three quarters of the way out, and from there it falls a little toward the wall. In the middle it is always zero. At time 0.25 the electric field is gone everywhere, and all the energy is in the magnetic one. At 0.1 the electric field still holds 65% of the energy, and at 0.15 only 35%.",
  },
  plan: [
    "Which field does the thing feel: electric for wires, beams and gaps, magnetic for loops?",
    "Where is this field strong? Electric in the middle, magnetic toward the wall.",
    "Which way does it point there? Electric upright, magnetic in flat circles around the axis.",
    "Turn the thing: the loop so that the lines go through it, the wire along the field.",
  ],
  say: {
    ask: "You pull a small metal bead through the can and only listen to the note. How can that tell you where the electric field is?",
    points: ["A bead in the electric field acts like closer plates, so C grows and the note falls", "A bead in the magnetic field takes room from the lines, so L shrinks and the note rises", "The more the note falls, the stronger the electric field is there", "So the note at each place draws a map"],
    model: "The bead changes the can a little, and how it does so depends on the field at its place. Where the electric field is strong, it is as if the plates came closer: more capacitance, and the note falls. Where the magnetic field is strong, the bead pushes the lines aside and leaves them less room: less inductance, and the note rises. So I write down the note for each place of the bead. Where it falls most, the electric field is strongest.",
  },
  step: "A bead on a thread",
  before: { lesson: "maxwells-equations", what: "how changing electric and magnetic fields circle around each other" },
  make: fromCases({
    1: [
      (r) => { const who = r.pick(PEOPLE); return {
        question: `${who} could look into a can while it rings in its lowest upright swing. Where would ${who} find the electric field strongest?`,
        right: ["In the middle, on the line from floor to lid", "The field falls from the middle outward and is zero at the wall."],
        wrong: [["At the wall, where the currents run", "At the wall it is zero all the time. Metal does not allow a field along itself. The currents there go with the magnetic field.", "fields-swapped"], ["Equally strong everywhere, as in a slow capacitor", "That is so when the plates are small compared with the wave. Here the wave just fits into the can, and the field has fallen to zero at the wall.", "forgot-the-wave"]],
        solution: ["The wall stands where the wavy curve has its first zero.", "The curve begins at its top in the middle and falls all the way out.", "So the electric field is strongest in the middle and zero at the wall."],
        sense: "That is also why the hole for a beam of particles is always in the middle.",
        because: "If the field were strong at the wall, it would drive currents along the metal until it was gone.",
      }; },
      (r) => { const f = r.pick([1, 2, 2.5, 5]); return {
        question: `A can rings at ${num(f)} GHz. At one moment the electric field is at its top everywhere. What is the magnetic field like at this moment?`,
        right: ["Zero everywhere", "At its top the electric field does not change for an instant, and only a changing one makes a magnetic field."],
        wrong: [["At its top as well, for the two go together", "In a wave that runs freely they do. In a closed can they take turns: when the one is at its top, the other passes zero.", "fields-swapped"], ["Half as strong as it ever gets", "It is half as strong at other moments. Just now all the energy is in the electric field, and nothing is left for the magnetic one.", "fields-swapped"]],
        solution: ["The magnetic field is made by the change of the electric one.", "At its top the electric field has stopped growing and has not begun to fall. It does not change.", `So the magnetic field is zero. A quarter of a cycle later, after ${num(0.25 / f)} billionths of a second, it is at its top.`],
        sense: "A child on a swing stands still for a moment at the highest point, too.",
        because: "The energy of the can is always the same. When the electric field holds as much as it ever does, nothing can be left over.",
      }; },
      (r) => { const thing = r.pick(["a ringing copper can on a laboratory table", "a ringing cavity of an accelerator", "the closed cavity of a radar set"]); return {
        question: `Inside ${thing} the radio waves are strong. Outside a sensitive meter finds none, though the metal is only a few millimeters thick. What is the reason?`,
        right: ["Electrons in a thin skin of the metal move until the field behind them is gone", "The currents in the skin make a field of their own, and behind the skin the two cancel."],
        wrong: [["Metal is too heavy for the waves to push through", "Weight has nothing to do with it. Kitchen foil weighs almost nothing and does the same. What counts is that its electrons can run.", "metal-rule"], ["The waves do get through, but outside they spread out too fast to be found", "They do not even get through the metal. A few thousandths of a millimeter deep in it hardly anything is left of them. They could leave only by holes and gaps.", "metal-rule"]],
        solution: ["A field that comes to the wall pushes the free electrons in the metal.", "They run, and their currents make a field that works against the one that came.", "This happens in a skin much thinner than a hair. Behind it the two fields cancel."],
        sense: "The window of an oven door has a metal sheet with small holes in it. Light gets through, and the much longer microwaves do not.",
        because: "Take a sheet with no free electrons, such as glass or plastic, and the waves do go through, even if it is much thicker.",
      }; },
      (r) => { const place = r.pick(["halfway between the middle and the wall", "close to the wall"]); return {
        question: `Think of the lowest upright swing of a round can. Which way do the magnetic lines run ${place}?`,
        right: ["In flat circles around the axis", "They circle around the changing electric field, and this one stands upright."],
        wrong: [["Upright, from floor to lid", "That is the electric field. The magnetic lines circle around it, at a right angle.", "fields-swapped"], ["Straight out from the middle to the wall", "Then they would have to begin in the middle. Magnetic lines have no beginning. They close on themselves.", "fields-swapped"]],
        solution: ["The electric field stands upright and changes.", "A changing electric field has magnetic lines around it, as a current has.", "So the lines are circles, lying flat, with the axis of the can in the middle."],
        sense: "A long coil has it just the other way around: there the magnetic field is straight, and the electric one circles.",
        because: "The can looks the same from every side. Flat circles are the only closed lines that look the same from every side too.",
      }; },
      (r) => { const at = r.pick([["a quarter of a cycle", "all of it is in the magnetic field"], ["half a cycle", "all of it is in the electric field again"], ["three quarters of a cycle", "all of it is in the magnetic field"]] as const); return {
        question: `At the start all the energy of a ringing can is in the electric field. Where is it ${at[0]} later?`,
        right: [`${at[1].charAt(0).toUpperCase()}${at[1].slice(1)}`, "The energy goes over from one field to the other twice in each cycle, there and back."],
        wrong: [[at[0] === "half a cycle" ? "All of it is in the magnetic field" : "All of it is in the electric field again", `That is so at another moment. The energy needs a quarter of a cycle to go over, and another quarter to come back.`, "fields-swapped"], ["Half of it is in each field", "That is so an eighth of a cycle after the start, and then every quarter of a cycle.", "fields-swapped"]],
        solution: ["The electric field goes as cos ωt and the magnetic one as sin ωt. The energy goes with the square.", `After ${at[0]} the ${at[0] === "half a cycle" ? "cosine is −1 and the sine is 0" : "cosine is 0 and the sine is 1 or −1"}.`, `So ${at[1]}. The sign does not matter for the energy.`],
        sense: "A swing does the same: twice in each round trip it is fastest, and twice it is highest.",
        because: "A quarter of a cycle takes the energy over, a half brings it back. So it is electric after 0, ½ and 1 cycles, and magnetic after ¼ and ¾.",
      }; },
    ],
    2: [
      (r) => { const who = r.pick(PEOPLE); return {
        question: `${who} wants to feed the lowest upright swing of a can through a hole in the side wall, with a small loop of wire. How should the loop stand?`,
        right: ["Close to the wall and upright, with its flat side facing along the circles around the axis", "Then the magnetic lines pass right through it, and they are strong there."],
        wrong: [["Close to the wall and lying flat, like a coin on the floor", "The place is good. But the lines run in flat circles too, so they slide along the loop and none goes through.", "lines-slide-past"], ["Upright, but in the very middle of the can", "The direction would do. But in the middle the magnetic field is zero.", "fields-swapped"], ["Close to the wall and upright, but with its flat side toward the wall", "Then the lines run along the face of the loop. It has to be turned by a quarter circle.", "lines-slide-past"]],
        solution: ["A loop feels the change of the magnetic flux through it.", "The magnetic lines are flat circles around the axis, strong toward the wall and zero in the middle. So it belongs near the wall.", "Stand there and look along such a circle. The loop must be seen from the front, like a hoop that the line jumps through."],
        sense: "Turned by a quarter circle, the same loop catches nothing. In this way one can also set how strongly it couples.",
        because: "Swap the parts: a current in this loop makes lines that go through it along the circle, and those are the very lines of the swing.",
      }; },
      (r) => { const len = r.pick([3, 4, 5]); return {
        question: `You have only a straight piece of wire, ${len} mm long, at the end of a cable. How do you wake the lowest upright swing of a can with it?`,
        right: ["Through the middle of the lid, pointing straight down", "In the middle the electric field is strongest, and there the wire lies along it."],
        wrong: [["Through the side wall, pointing toward the middle", "The field stands upright, so it would push the charges across this wire. And at the wall it is zero anyway.", "lines-slide-past"], ["Through the lid close to the wall, pointing straight down", "The direction is right. But close to the wall the electric field is almost zero. The strong field there is the magnetic one.", "fields-swapped"]],
        solution: ["A straight wire works with the electric field: charges run up and down in it.", "So it must be where the electric field is strong. That is in the middle.", "And it must lie along the field. That is upright."],
        sense: "The wire acts as a tiny aerial that stands inside the can.",
        because: "The other way around it is easy to see: a strong upright field in the middle pushes the charges in this wire from end to end, so it would feel the swing best of all.",
      }; },
      (r) => { const mid = r.chance(0.5), size = r.pick(["2 mm", "3 mm"]); return {
        question: `A metal bead of ${size} hangs on a thread ${mid ? "in the very middle of a can" : "at the place in a can where the magnetic field is strongest and the electric one weak"}. The can rings in its lowest upright swing. What does the bead do to the note?`,
        right: mid ? ["It makes it a little lower", "In the strong electric field the bead acts like plates that come closer. C grows."] : ["It makes it a little higher", "The bead keeps the changing magnetic lines out and leaves them less room. L shrinks."],
        wrong: [mid ? ["It makes it a little higher", "That is what it does in a strong magnetic field. In the middle there is only the electric one.", "fields-swapped"] : ["It makes it a little lower", "That is what it does in a strong electric field. Here the magnetic one is strong.", "fields-swapped"], ["Nothing, since the bead touches neither the floor nor the lid", "It need not touch anything. Charges and currents in its skin change the field around it, and with it C or L.", "metal-rule"]],
        solution: [`First ask which field is strong at this place. Here it is the ${mid ? "electric" : "magnetic"} one.`, mid ? "Charges in the bead move until there is no field inside it. The field lines have a shorter way between floor and lid, as if the plates were closer." : "Currents in the skin of the bead keep the changing magnetic field out of it. The lines have less room than before.", mid ? "That means more capacitance, and 1/√(L C) gets smaller." : "That means less inductance, and 1/√(L C) gets larger."],
        sense: "The change is tiny. But the peak of a cavity is so sharp that you notice even that.",
        because: mid ? "Make the bead larger and larger, until it almost reaches from floor to lid. Then it is a capacitor with a very narrow gap, and such a cavity has a low note." : "Make the bead larger and larger, until it fills the outer part of the can. Then you have a narrower can, and such a can has a higher note.",
      }; },
      (r) => { const what = r.pick(["a beam of electrons", "a bunch of protons"]); return {
        question: `In a cavity ${what} is to get as much energy as possible from the lowest upright swing. Which way should it fly?`,
        right: ["Along the axis through the middle, while the field pushes it forward", "There the electric field is strongest, and it points along the way of the beam."],
        wrong: [["Along the wall, where the strong magnetic field pulls it on", "A magnetic field pushes only sideways. It can bend the way of the beam, but it gives it no energy.", "fields-swapped"], ["Straight across the can from wall to wall, through the middle", "In the middle the field is strong, but it stands at a right angle to this way. It would push the beam to the side.", "lines-slide-past"]],
        solution: ["Energy comes from a force along the way. Only the electric field can give that.", "It is strongest in the middle, and it stands upright, along the axis.", "So the beam goes through small holes in the middle of floor and lid. It must be out again before the field turns around."],
        sense: "Accelerators have hundreds of such cavities in a row, like beads on a string.",
        because: "On the axis the magnetic field is zero, so nothing there even tries to push the beam off its way.",
      }; },
      (r) => { const along = r.chance(0.5); return {
        question: `You hold a bit of very thin metal wire into the middle of a ringing can, on a thread of silk. The wire ${along ? "stands upright" : "lies level"}. What does the peak of the can do?`,
        right: along ? ["It gets lower and broader, because the wire eats energy", "The strong upright field drives a current back and forth along the wire."] : ["Hardly anything", "The field stands upright and can move the charges only across the thin wire, and there is nowhere to go."],
        wrong: [along ? ["Hardly anything, since so thin a wire has almost no metal in it", "It is not the amount of metal that counts. The wire lies along the field, so charges run from end to end, and that current heats it.", "metal-rule"] : ["It gets lower and broader, because metal always eats energy", "Only when a current can run in it. The field stands across the wire here, and the charges have no way to go.", "lines-slide-past"], ["It moves to twice the frequency, because the wire cuts the can in half", "A thin wire is no wall. The pattern of the can stays as it is.", "metal-rule"]],
        solution: ["In the middle the electric field is strong, and it stands upright.", along ? "The wire lies along it. So the field pushes charges from the one end to the other and back." : "The wire lies across it. So the field pushes the charges only toward the side of the wire, a tiny way.", along ? "This current meets resistance and turns energy into heat. A can that loses more energy has a lower and broader peak." : "Hardly any current runs, so hardly any energy is lost."],
        sense: "By turning the wire you can find out which way the field points.",
        because: "Turn the wire slowly by a quarter circle. The effect goes from its largest value down to nothing, so it must depend on the angle to the field.",
      }; },
    ],
    3: [
      (r) => { const who = r.pick(PEOPLE); return {
        question: `${who} needs a small hole in a can, to look inside, and it should disturb the lowest upright swing as little as possible. A narrow slit would do too. Where should it go?`,
        right: ["A slit in the side wall that runs from top to bottom", "The currents run down the wall, so they pass beside this slit and are not cut."],
        wrong: [["A slit in the side wall that runs around the can", "It cuts across all the currents that run down the wall. They would have to jump, and waves would leak out there.", "lines-slide-past"], ["The place does not matter, for a hole is no metal and does nothing", "It is just there that metal is missing. If currents had to run at that place, they are disturbed.", "metal-rule"]],
        solution: ["Metal is needed where currents run. So ask first how they run in this swing.", "Lid and floor are charged in turn, plus and minus. The charge goes over by the side wall, straight up and down.", "A slit along this direction hardly gets in their way. A slit across it cuts them."],
        sense: "The doors of real cavities and waveguides are cut in the same way: along the current and never across it.",
        because: "The magnetic lines at the wall are flat circles, and the current in the wall always runs at a right angle to them. That is up and down.",
      }; },
      (r) => { const turn = r.pick([[30, "a bit less than nine tenths", 0.87], [45, "seven tenths", 0.71], [60, "a half", 0.5]] as const); return {
        question: `A loop near the wall of a can stands just right, and the magnetic lines go straight through it. Now you turn it by ${turn[0]}° around its upright axis. How much of its voltage is left?`,
        right: [turn[0] === 30 ? "A bit less than nine tenths" : `About ${turn[1]}`, `The lines now meet it at a slant, and the flux through it goes with the cosine of ${turn[0]}°, which is ${turn[2]}.`],
        wrong: [["All of it, for the field is as strong as before", "The field is. But the loop now shows the lines a narrower opening, so fewer of them go through.", "lines-slide-past"], ["None, because it does not stand right any more", "It takes a full quarter turn, 90°, until no line goes through.", "lines-slide-past"]],
        solution: ["The voltage of a loop comes from the flux through it, and the flux counts the lines that pass through its opening.", "Seen along the lines, the opening of a turned loop is narrower.", `It is narrower by the cosine of the angle: cos ${turn[0]}° = ${turn[2]}. So ${turn[1]} of the voltage is left.`],
        sense: "At 0° everything is left, at 90° nothing. In this way a loop can be set so that it couples just as much as wanted.",
        because: `Hold a ring in front of a lamp and turn it by ${turn[0]}°. Its shadow gets narrower by the same factor.`,
      }; },
      (r) => { const step = r.pick(["1 cm", "half a centimeter"]); return {
        question: `You move a metal bead from the middle of a can toward the wall, ${step} at a time, and write down the note. At first it is lower than without the bead. Then the difference gets smaller, and at one place it is zero. What is true at this place?`,
        right: ["Both fields are there, and what the one does to the note the other undoes", "The electric field makes C larger, the magnetic field makes L smaller, and here the two are equally strong for the bead."],
        wrong: [["Neither of the two fields is there", "There is no such place in this swing. Where the electric field gets weaker, the magnetic one is already strong.", "fields-swapped"], ["The electric field is zero at this place", "It is zero only at the wall. Here it still pulls the note down, but the magnetic field pushes it up by as much.", "fields-swapped"]],
        solution: ["In the middle there is only the electric field, and the bead lowers the note.", "Toward the wall the electric field gets weaker and the magnetic one stronger. The magnetic one raises the note.", "So in between there is a place where the two cancel. Farther out the bead even raises the note."],
        sense: "If you find no change, you cannot say that there is no field. Two effects may cancel.",
        because: "Go one step farther out, and the note is higher than without the bead. A place without any field could not lie between falling and rising.",
      }; },
      (r) => { const f = r.pick([2.3, 1.15, 3]), g = Number((f * 2.2952).toPrecision(3)); return {
        question: `A flat can has peaks at ${num(f)} and ${num(g)} GHz. You move a bead from the middle to the wall. At the higher peak the bead lowers the note most in the middle. Farther out the note goes up again. About two thirds of the way to the wall it is lower once more, and then it goes up again. What does the electric field of this swing look like?`,
        right: ["Strong in the middle, zero on a circle around it, and strong again farther out", "Where the bead lowers the note, the electric field is strong, and here there are two such places."],
        wrong: [["Strong in the middle and weaker all the way to the wall", "That is the lowest swing. With it the bead would lower the note only in the middle and around it.", "stopped-early"], ["Zero in the middle and strong at two places on both sides", "Then the bead would not have lowered the note in the middle. But there it lowered it most.", "fields-swapped"]],
        solution: ["The bead lowers the note where the electric field is strong.", "It did so in the middle and once more farther out. In between it did not.", "So the field crosses zero between them. That is the curve with its second zero at the wall, x = 5.520."],
        sense: `The ratio fits as well: ${num(g)} ÷ ${num(f)} is ${num(g / f)}, the same as 5.520 ÷ 2.405.`,
        because: "The wavy curve starts at its top, crosses zero at 2.405, has a low point, and comes back to zero at 5.520. The bead does not notice the sign, only the strength. So it finds two strong places.",
      }; },
      (r) => { const who = r.pick(PEOPLE); return {
        question: `${who} puts a loop near the wall of a can, and it wakes the lowest upright swing well. ${who} now wants to feed as much energy with a straight wire, at the very same place near the wall. Why does this not work?`,
        right: ["Near the wall the electric field is weak, and a straight wire needs a strong one", "Loop and wire talk to different fields, and these are strong at different places."],
        wrong: [["A straight wire has no inductance, so no current can run in it", "Charges can run up and down in it. But there must be an electric field along it, and near the wall there is almost none.", "ideal-part"], ["It does work, as long as the wire is as long as the loop", "The length is not the point. The wire feels only the electric field, and that is close to zero there.", "fields-swapped"]],
        solution: ["The loop works with the changing magnetic field. That is strong near the wall.", "The straight wire works with the electric field, which pushes charges along it.", "At the wall the electric field is zero, for metal allows none along itself. So the wire belongs in the middle and not near the wall."],
        sense: "For a loop in the middle it is just the same: there it catches nothing.",
        because: "Move the wire slowly from the wall to the middle, and the can answers more and more strongly, while a loop on the same way gets weaker and weaker.",
      }; },
    ],
  }),
};

// ---------------------------------------------------------------- 6. How long it rings and how sharp it is

const ringing: Idea = {
  id: "ringing", name: "Q: how long it rings and how sharp it is",
  spot: "Q is given or asked for: how long a cavity rings, how many swings it makes, how wide its peak is, or how much is lost when you miss the note.",
  teach: [
    "Strike a glass and then a plastic cup. The glass sings for seconds, the cup says “tock”. Both swing, but the cup turns its swing into heat at once. Q tells you how good the glass is. In each radian of the swing 1 part in Q of the energy is lost.",
    "Take Q = 100. After the first radian 99% is left, after the second 98%, and after 100 radians it is not zero but 37%, because the loss gets smaller along with the energy. So Q counts radians until 37% is left. One swing has 6.283 of them.",
    "Time comes in through ω, the radians of each second. So the time is Q ÷ ω. A cavity at 1 GHz does 6.28 billion radians in a second. With Q = 10,000 it rings for 10,000 ÷ 6.28 billion seconds, or 1.6 millionths of a second.",
    "A thing that rings for a long time is also very picky about the note. If you drive it a little beside its own rhythm, your push slowly slips out of step, and over a thousand swings this adds up. So the peak is only f ÷ Q wide. A large Q means a long ringing and a narrow peak. These are two views of one thing.",
  ],
  see: {
    demo: { plot: "tuning" },
    guess: "This is the peak of a circuit with a coil. With 20 Ω its width at half height is 16 kHz, at a frequency of 796 kHz. So its Q is 50. What will the width be with 5 Ω, a quarter of the losses? And what is Q then?",
    saw: "The width shrinks to 4 kHz, and Q is 796 ÷ 4, about 200. A quarter of the loss gives four times the Q and a quarter of the width. For a cavity with a Q of 18,000 the peak would be too narrow to be seen on this graph.",
  },
  plan: [
    "Q counts radians until 37% of the energy is left.",
    "In swings: Q ÷ 6.283. In seconds: Q ÷ ω, with ω = 6.283 × f.",
    "The width of the peak at half its height is f ÷ Q.",
    "To see how much a miss costs, count it in half widths: n. Then 1/(1 + n²) of the energy is left.",
  ],
  say: {
    ask: "Why does a thing that rings for a long time have a sharp note, and a thing that dies quickly a blurred one?",
    points: ["A long ringing means that many swings are remembered", "A push a little beside the note slips out of step over these swings", "So it works against the ringing in the end", "A thing that forgets quickly never notices the small difference"],
    model: "A thing with a large Q still carries the energy of thousands of swings from before. If I push it at a slightly wrong rhythm, my push slips out of step a little more with every swing. After some hundreds of swings I am pushing against it, and I take away what I gave before. So it accepts only a very exact rhythm. A thing with a small Q has forgotten the old swings long before my push gets out of step. It does not notice the difference, so its peak is wide.",
  },
  step: "How long is that?",
  before: { lesson: "transients", what: "Q, and how a swing dies away by the same share again and again" },
  make: (r, level): Made | null => (level === 1 ? ringing1(r) : level === 2 ? ringing2(r) : ringing3(r)),
};

/** Cavities: what they are, gigahertz, and values of Q that they reach. */
const RINGERS = [
  ["A copper can", [1.2, 1.5, 2, 2.3, 3, 4], [8000, 10000, 12000, 15000, 18000, 20000]], ["A brass cavity", [2, 2.5, 3, 5], [3000, 4000, 5000, 6000]], ["A cavity in a radar set", [2.8, 3, 9, 10], [5000, 6000, 8000]],
  ["A very cold superconducting cavity", [1.3, 1.5, 3], [2e8, 5e8, 2e9, 5e9, 1.5e10]], ["A large copper cavity of an accelerator", [0.35, 0.5, 0.8], [30000, 35000, 40000]],
] as const;
/** Radians until 37% is left, counted by taking away 1 part in Q again and again. Large steps for a large Q. */
const radians = (Q: number, leave = Math.exp(-1)): number => { const steps = 20000; let e = 1, n = 0; const loss = 8 / steps; while (e > leave) { e -= e * loss * (1 - loss / 2); n += loss * Q; } return n; };

function ringing1(r: Random): Made | null {
  const [thing, fs, qs] = r.pick(RINGERS), f = r.pick(fs), Q = r.pick(qs);
  if (r.chance(0.5)) {
    const N = Q / (2 * PI);
    return asked(r, "swings", "Q counts radians. How many radians has one swing?", {
      question: `${thing} has a Q of ${num(Q)}${r.chance(0.5) ? ` at ${num(f)} GHz` : ""}. It is set ringing and then left alone. How many full swings does it make until its energy is down to 37 percent?`,
      right: { value: N, why: `Q counts radians, and a full swing has 6.283 of them: ${num(Q)} ÷ 6.283 = ${num(N)}.` },
      wrong: [
        { value: Q, why: "That is the number of radians. A full swing has more than six of them.", mistake: "swings-radians" },
        { value: Q * 2 * PI, why: "You multiplied by 6.283. There are fewer swings than radians, not more.", mistake: "swings-radians", work: [`${num(Q)} × 6.283 = ${num(Q * 2 * PI)}`] },
        { value: N / 2, why: "You divided by 12.57. A full swing is one turn, and that has 6.283 radians.", mistake: "neighbor-number", work: [`${num(Q)} ÷ 12.57 = ${num(N / 2)}`] },
        { value: N / (2 * PI), why: "You divided by 6.283 twice. Once is enough to get from radians to swings.", mistake: "swings-radians", work: [`${num(Q)} ÷ 6.283 ÷ 6.283 = ${num(N / (2 * PI))}`] },
      ],
      solution: ["In each radian 1 part in Q of the energy is lost. So after Q radians 37% is left.", `A full swing has 6.283 radians. So there are ${num(Q)} ÷ 6.283 = ${num(N)} swings.`],
      sense: Q > 1e7 ? "With almost no loss it goes on for many millions of swings." : "A good circuit with a coil and a capacitor manages about 50.",
      proof: () => radians(Q) / (2 * PI),
    });
  }
  const big = Q > 1e7, unit = big ? "Hz" : "kHz", scale = big ? 1e9 : 1e6, W = (f * scale) / Q;
  return asked(r, unit, "The width is the frequency divided by Q.", {
    question: `${thing} rings at ${num(f)} GHz with a Q of ${num(Q)}. How wide is its peak at half its height, in ${unit}?`,
    right: { value: W, why: `The width is f ÷ Q: ${num(f * scale)} ${unit} ÷ ${under(Q)} = ${num(W)} ${unit}.` },
    wrong: [
      { value: W / 2, why: "That is half the width, from the top to one side. The question asks for the whole width, from side to side.", mistake: "neighbor-number", work: [`${num(W)} ÷ 2 = ${num(W / 2)} ${unit}`] },
      { value: W * 2 * PI, why: "You used ω in the place of f. For a width in hertz both have to be in hertz.", mistake: "swings-radians", work: [`6.283 × ${num(f * scale)} ÷ ${under(Q)} = ${num(W * 2 * PI)}`] },
      { value: W / (2 * PI), why: "You divided by 6.283 as well. The frequency and the width are both in hertz, so no 2π comes in.", mistake: "swings-radians", work: [`${num(W)} ÷ 6.283 = ${num(W / (2 * PI))} ${unit}`] },
      { value: f * Q, why: "You multiplied. A larger Q means a sharper note, so the width must get smaller.", mistake: "upside-down", work: [`${num(f)} × ${num(Q)} = ${num(f * Q)}`] },
    ],
    solution: ["A larger Q means a sharper note. The width is the frequency divided by Q.", `${num(f)} GHz are ${num(f * scale)} ${unit}.`, `${num(f * scale)} ÷ ${under(Q)} = ${num(W)} ${unit}.`],
    sense: `So you have to set the frequency to about 1 part in ${num(Q)} to hit it.`,
    // Drive it on both sides of its note and find where it takes up half of the most.
    proof: () => { const takes = (d: number) => 1 / ((d * Q) ** 2 + 0.25), side = solve((d) => takes(d) - takes(0) / 2, 0, 5 / Q); return 2 * side * f * scale; },
  });
}

function ringing2(r: Random): Made | null {
  const [thing, fs, qs] = r.pick(RINGERS.filter((c) => c[2][0] < 1e7)), f = r.pick(fs), Q = r.pick(qs), w = 2 * PI * f * 1e9, t = (Q / w) * 1e6, W = (f * 1e6) / Q;
  if (r.chance(0.55)) {
    const back = r.chance(0.35);
    if (back) return asked(r, "", "The time is Q ÷ ω. Turn it around.", {
      question: `${thing} rings at ${num(f)} GHz. After ${num(t, 4)} millionths of a second its energy is down to 37%. How large is its Q?`,
      right: { value: Q, why: `Q is the number of radians in this time: 6.283 × ${num(f)} × 10⁹ × ${num(t, 4)} × 10⁻⁶ = ${num(Q)}.` },
      wrong: [
        { value: Q / (2 * PI), why: "That is the number of full swings. Q counts radians, and each swing has 6.283 of them.", mistake: "swings-radians", work: [`${num(f)} × 10⁹ × ${num(t, 4)} × 10⁻⁶ = ${num(Q / (2 * PI))}`] },
        { value: 2 * Q, why: "You counted twice the time. That would be right if the size of the swing were down to 37%. The energy goes with its square and is down to 37% earlier.", mistake: "neighbor-number", work: [`2 × ${num(Q)} = ${num(2 * Q)}`] },
      ],
      solution: ["Q counts the radians until 37% of the energy is left.", `In each second there are ω = 6.283 × ${num(f)} × 10⁹ = ${num(w, 4)} radians.`, `In ${num(t, 4)} millionths of a second there are ${num(w, 4)} × ${num(t * 1e-6, 4)} = ${num(Q)}.`],
      sense: "This is how Q is measured for the very best cavities: fill them, switch off, and wait.",
      proof: () => (t * 1e-6 * w * Q) / radians(Q),
    });
    return asked(r, "millionths of a second", "The time is Q/ω, with ω = 6.283 × f.", {
      question: `${thing} rings at ${num(f)} GHz with a Q of ${num(Q)}. After how many millionths of a second is its energy down to 37%?`,
      right: { value: t, why: `ω is 6.283 × ${num(f)} × 10⁹ = ${num(w, 4)} radians a second, and ${num(Q)} ÷ ${under(w, 4)} = ${num(t * 1e-6, 4)} s.` },
      wrong: [
        { value: t * 2 * PI, why: "You divided by f in the place of ω. Then you count Q as swings, but it counts radians.", mistake: "swings-radians", work: [`${num(Q)} ÷ (${num(f)} × 10⁹) = ${num(t * 2 * PI * 1e-6)} s, or ${num(t * 2 * PI)} millionths`] },
        { value: Q / (2 * PI) / 1000, why: `You found the number of swings and gave a billionth of a second to each. That would be right at 1 GHz. Here ${num(f)} billion of them fit into a second.`, mistake: "stopped-early", work: [`${num(Q)} ÷ 6.283 = ${num(Q / (2 * PI))} swings`, `${num(Q / (2 * PI))} × 10⁻⁹ s are ${num(Q / (2 * PI) / 1000)} millionths of a second`] },
        { value: (w / Q) * 1e-6, why: "The fraction is turned over. A larger Q must make it ring longer.", mistake: "upside-down", work: [`${num(w, 4)} ÷ ${num(Q)} = ${num(w / Q)}, or ${num((w / Q) * 1e-6)} million`] },
      ],
      solution: ["Q counts the radians until 37% of the energy is left.", `In each second there are ω = 6.283 × ${num(f)} × 10⁹ = ${num(w, 4)} radians.`, `So it takes ${num(Q)} ÷ ${under(w, 4)} = ${num(t * 1e-6, 4)} seconds, which is ${num(t)} millionths.`],
      sense: `In this time it makes ${num(Q / (2 * PI))} full swings. It sounds short only because the swings are so quick.`,
      proof: () => (radians(Q) / w) * 1e6,
    });
  }
  const shown = Number(W.toPrecision(3)), exact = (f * 1e6) / shown;
  return asked(r, "", "At which two frequencies does it take up half of the most? The peak is as wide as these two are apart.", {
    question: `You sweep the frequency and listen to a cavity. The peak is at ${num(f)} GHz. At ${num(shown / 2)} kHz below it and at ${num(shown / 2)} kHz above it the cavity takes up half as much energy as at the top. How large is its Q?`,
    right: { value: exact, why: `From side to side the peak is ${num(shown)} kHz wide, and Q is ${num(f * 1e6)} ÷ ${num(shown)} = ${num(exact)}.` },
    wrong: [
      { value: 2 * exact, why: `You took ${num(shown / 2)} kHz for the width. That is only from the top to one side.`, mistake: "neighbor-number", work: [`${num(f * 1e6)} ÷ ${num(shown / 2)} = ${num(2 * exact)}`] },
      { value: exact * 2 * PI, why: "You used ω with a width in hertz. Take both in hertz, or both in radians a second.", mistake: "swings-radians", work: [`6.283 × ${num(f * 1e6)} ÷ ${num(shown)} = ${num(exact * 2 * PI)}`] },
      { value: exact / (2 * PI), why: "That is the number of swings until 37% of the energy is left. Q counts radians.", mistake: "swings-radians", work: [`${num(exact)} ÷ 6.283 = ${num(exact / (2 * PI))}`] },
    ],
    solution: [`The width at half the height goes from the one side to the other: 2 × ${num(shown / 2)} = ${num(shown)} kHz.`, `${num(f)} GHz are ${num(f * 1e6)} kHz.`, `Q = f ÷ width = ${num(f * 1e6)} ÷ ${num(shown)} = ${num(exact)}.`],
    sense: "You get the ringing time without a clock. A narrow peak and a long ringing are the same thing.",
    proof: () => solve((q) => { const takes = (d: number) => 1 / ((d * q) ** 2 + 0.25); return takes(0) / 2 - takes(shown / 2 / (f * 1e6)); }, 10, 1e6),
  });
}

function ringing3(r: Random): Made | null {
  const kind = r.int(0, 2), [thing, fs, qs] = r.pick(RINGERS.filter((c) => c[2][0] < 1e7)), f = r.pick(fs), Q = r.pick(qs);
  if (kind === 0) {
    const parts = pick(r, 10, 20, 50, 100, 200), miss = (f * 1e6 * parts) / 1e6, half = (f * 1e6) / Q / 2, n = miss / half, left = 1 / (1 + n * n);
    if (n < 0.35 || n > 6) return null;
    return asked(r, "%", "How many half widths are you beside the peak? With n of them 1/(1 + n²) is left.", {
      question: `${thing} rings at ${num(f)} GHz with a Q of ${num(Q)}. Your source is off by ${parts} millionths of the frequency. How much energy does the cavity take up, in percent of what it takes at the peak?`,
      right: { value: 100 * left, why: `You are ${num(miss)} kHz off, and half the width is ${num(half)} kHz. So n = ${num(n)}, and 1 ÷ (1 + ${num(n)}²) = ${num(left)}.` },
      wrong: [
        { value: 100 / (1 + (n / 2) ** 2), why: "You counted in whole widths. The curve falls to half its height at half a width from the top, so half a width is the step.", mistake: "neighbor-number", work: [`${num(miss)} ÷ ${num(2 * half)} = ${num(n / 2)}`, `1 ÷ (1 + ${num(n / 2)}²) = ${num(1 / (1 + (n / 2) ** 2))}, or ${num(100 / (1 + (n / 2) ** 2))}%`] },
        { value: 100 / (1 + n), why: "You did not square n. The energy goes with the square of the swing.", mistake: "grows-evenly", work: [`1 ÷ (1 + ${num(n)}) = ${num(1 / (1 + n))}, or ${num(100 / (1 + n))}%`] },
        { value: 100 * (1 - left), why: "That is how much is missing. The question asks how much it still takes up.", mistake: "neighbor-number", work: [`100 − ${num(100 * left)} = ${num(100 * (1 - left))}`] },
      ],
      solution: [`${parts} millionths of ${num(f)} GHz are ${num(miss)} kHz.`, `The width of the peak is ${num(f * 1e6)} ÷ ${num(Q)} = ${num(2 * half)} kHz, and half of it is ${num(half)} kHz.`, `So you are ${num(miss)} ÷ ${num(half)} = ${num(n)} half widths off.`, `1 ÷ (1 + n²) = 1 ÷ (1 + ${num(n * n)}) = ${num(left)}, or ${num(100 * left)}%.`],
      sense: n > 1.5 ? "So small a miss, and most of it is lost. That is why sources for cavities are steered by the cavity itself." : "At one half width it would be 50%.",
      proof: () => 100 * (0.25 / ((parts * 1e-6 * Q) ** 2 + 0.25)),
    });
  }
  if (kind === 1) {
    const [times, left] = pick(r, [2, 13.5], [3, 4.98], [4.605, 1], [2.303, 10], [0.693, 50]), one = (Q / (2 * PI * f * 1e9)) * 1e6, t = one * times, whole = Number.isInteger(times);
    return asked(r, whole ? "%" : "millionths of a second", whole ? "In each such time the energy falls to 37% of what was there." : "Q/ω is the time until 37% is left. How many such times do you need?", {
      question: whole ? `${thing} rings at ${num(f)} GHz with a Q of ${num(Q)}. It is filled with energy, and then the source is switched off. What percent of the energy is left after ${num(t)} millionths of a second?` : `${thing} rings at ${num(f)} GHz with a Q of ${num(Q)}. It is filled with energy, and then the source is switched off. After how many millionths of a second is only ${left}% of the energy left? (To get down to ${left}% takes ${num(times, 4)} times as long as to 37%.)`,
      right: whole ? { value: 100 * Math.exp(-times), why: `Q/ω is ${num(one)} millionths of a second. That fits ${times === 2 ? "twice" : "three times"}, and ${Array(times).fill("0.368").join(" × ")} = ${num(Math.exp(-times))}.` } : { value: t, why: `Q/ω is ${num(one)} millionths of a second, and ${num(times, 4)} times that is ${num(t)}.` },
      wrong: whole ? [
        { value: 100 * Math.exp(-1) / times, why: `You divided 37% by ${times}. But in each such time the energy falls to 37% of what is still there, so the factors multiply.`, mistake: "grows-evenly", work: [`36.8 ÷ ${times} = ${num(100 * Math.exp(-1) / times)}`] },
        { value: 100 * Math.exp(-1), why: "That is after the first of these times.", mistake: "stopped-early", work: [`After ${num(one)} millionths of a second 36.8% are left`] },
        { value: 100 * Math.exp(-times / 2), why: "That is how much of the size of the swing is left. The energy goes with its square.", mistake: "neighbor-number", work: [`√${num(Math.exp(-times))} = ${num(Math.exp(-times / 2))}, or ${num(100 * Math.exp(-times / 2))}%`] },
      ] : [
        { value: one, why: "That is the time until 37% is left.", mistake: "stopped-early", work: [`${num(Q)} ÷ ${under(2 * PI * f * 1e9, 4)} = ${num(one * 1e-6, 4)} s, or ${num(one)} millionths`] },
        { value: t * 2 * PI, why: "You divided by f in the place of ω. Q counts radians, not swings.", mistake: "swings-radians", work: [`${num(Q)} ÷ (${num(f)} × 10⁹) = ${num(one * 2 * PI * 1e-6)} s`, `${num(times, 4)} × ${num(one * 2 * PI)} = ${num(t * 2 * PI)} millionths`] },
        { value: one * (100 - left) / (100 - 36.8), why: "You let the energy fall evenly. But it loses less and less, because less and less is there.", mistake: "grows-evenly", work: [`63% are lost in ${num(one)}, so ${num(100 - left)}% in ${num(one * (100 - left) / (100 - 36.8))}`] },
      ],
      solution: [`ω = 6.283 × ${num(f)} × 10⁹ = ${num(2 * PI * f * 1e9, 4)} radians a second.`, `Q/ω = ${num(Q)} ÷ ${under(2 * PI * f * 1e9, 4)} = ${num(one * 1e-6, 4)} s, or ${num(one, 4)} millionths of a second. After this time 37% is left.`, ...(whole ? [`${num(t)} is ${times === 2 ? "twice" : "three times"} as long.`, `${Array(times).fill("0.368").join(" × ")} = ${num(Math.exp(-times))}, or ${num(100 * Math.exp(-times))}%.`] : [`To get down to ${left}% takes ${num(times, 4)} times as long: ${num(times, 4)} × ${num(one, 4)} = ${num(t)} millionths of a second.`])],
      sense: whole ? "It never gets to zero, but it soon is too little to notice." : left === 50 ? "Half of the energy goes in less time than Q/ω, for at the start the loss is largest." : "The last bits take the longest, because the loss shrinks along with the energy.",
      proof: () => (whole ? 100 * solve((e) => radians(Q, e) - t * 1e-6 * 2 * PI * f * 1e9, 0.001, 0.9) : (radians(Q, left / 100) / (2 * PI * f * 1e9)) * 1e6),
    });
  }
  const a = pick(r, 3, 4, 5, 6, 8, 10, 12), shape = pick(r, 0.5, 1, 2), h = a * shape, g = 11.5 / a, [metal, at1] = pick(r, ["copper", 2.09], ["silver", 2.03], ["aluminum", 2.62]), skin = Number(((at1 / sqrt(g)) * 1).toPrecision(3)), V = PI * a * a * h, S = 2 * PI * a * a + 2 * PI * a * h, big = 2 * V / (S * skin * 1e-4), room = S * skin * 1e-4;
  return asked(r, "", "Volume of the can, volume of the skin, and then twice the ratio of the two.", {
    question: `A clean ${metal} can has a radius of ${a} cm and a height of ${num(h)} cm. At its note of ${num(g)} GHz the currents run in a skin ${num(skin * 1e-4)} cm deep. Q is twice the volume of the can divided by the volume of this skin. How large is it?`,
    right: { value: big, why: `The can has ${num(V, 4)} cm³ and the skin ${num(S, 4)} × ${num(skin * 1e-4)} = ${num(room, 4)} cm³. Twice the ratio is ${num(big)}.` },
    wrong: [
      { value: big / 2, why: "That is the ratio of the two volumes. The currents and fields are not even, and the full calculation makes it twice as much.", mistake: "stopped-early", work: [`${num(V, 4)} ÷ ${num(room, 4)} = ${num(big / 2)}`] },
      { value: 2 * V / (2 * PI * a * h * skin * 1e-4), why: "You counted the side wall alone. The currents also run in the floor and in the lid.", mistake: "stopped-early", work: [`2 × 3.142 × ${a} × ${num(h)} = ${num(2 * PI * a * h)} cm²`, `2 × ${num(V, 4)} ÷ (${num(2 * PI * a * h)} × ${num(skin * 1e-4)}) = ${num(2 * V / (2 * PI * a * h * skin * 1e-4))}`] },
      { value: 2 * V / ((PI * a * a + 2 * PI * a * h) * skin * 1e-4), why: "You counted the floor and forgot the lid. There are two round faces.", mistake: "stopped-early", work: [`${num(PI * a * a, 4)} + ${num(2 * PI * a * h, 4)} = ${num(PI * a * a + 2 * PI * a * h, 4)} cm²`, `2 × ${num(V, 4)} ÷ (${num(PI * a * a + 2 * PI * a * h, 4)} × ${num(skin * 1e-4)}) = ${num(2 * V / ((PI * a * a + 2 * PI * a * h) * skin * 1e-4))}`] },
    ],
    solution: [`Volume of the can: 3.142 × ${a}² × ${num(h)} = ${num(V, 4)} cm³.`, `Inner surface: floor and lid 2 × 3.142 × ${a}² = ${num(2 * PI * a * a, 4)} cm², wall 2 × 3.142 × ${a} × ${num(h)} = ${num(2 * PI * a * h, 4)} cm², together ${num(S, 4)} cm².`, `Volume of the skin: ${num(S, 4)} × ${num(skin * 1e-4)} = ${num(room, 4)} cm³.`, `Q = 2 × ${num(V, 4)} ÷ ${num(room, 4)} = ${num(big)}.`],
    sense: "A larger can has more room for each bit of skin. So large cavities at low notes ring for the most swings.",
    // Add up the magnetic field itself: its square over the room inside, and its square along all the walls.
    proof: () => { const B = (x: number) => wavy(1, (firstZero() * x) / a) ** 2, disk = area((x) => B(x) * 2 * PI * x, 0, a, 300); return (2 * disk * h) / (skin * 1e-4 * (2 * disk + B(a) * 2 * PI * a * h)); },
  });
}

// ---------------------------------------------------------------- 7. Other patterns, other notes

const otherPatterns: Idea = {
  id: "other-patterns", name: "Other patterns, other notes",
  spot: "A can has more than one peak. You look for the note of a certain pattern, or you want to know which pattern a peak belongs to, or which one is the lowest.",
  teach: [
    "Sprinkle sand on a drum and make it sound. At the lowest note the whole skin goes up and down. At the next one a line stays still in the middle, and one half goes up while the other goes down. Then come rings that stay still. Every pattern has its own note, and the notes are not 1, 2, 3 times the first.",
    "For a can it is the same, and one curve gives all the numbers. Upright and strongest in the middle: the wall is at the first zero, 2.405. With a ring that points the other way: at the second zero, 5.520. Up on one side and down on the other: where the curve is level, 3.832. And a field that lies straight across: where the curve is steepest, 1.841.",
    "Each of these numbers makes a flat part of the note, 4.77 × number ÷ radius. (That is c/(2π) in handy units, with GHz and centimeters.) For the field across that is 8.78 ÷ radius.",
    "Some patterns must also fit between floor and lid. A half wave in the height h costs 15 ÷ h. The two parts stand at a right angle, so the squares add. With 8.78 ÷ 4 = 2.2 and 15 ÷ 10 = 1.5 that is √(4.82 + 2.25) = 2.66 GHz.",
  ],
  see: {
    demo: { plot: "canmodes" },
    guess: "The can has a radius of 5 cm. Two of the lines are level and two fall. At which height does the field straight across become the lowest of all? Guess whether the can is then flat, as high as it is wide, or taller. Then move along the graph.",
    saw: "The two lines cross at 10.2 cm. Then the can is just about as high as it is wide. In a flatter can the upright field has the lowest note, in a taller one the field across. The two level lines never cross: their notes stand to each other as 2.405 to 3.832 in every can.",
  },
  plan: [
    "Name the pattern and take its number: 1.841 across, 2.405 upright, 3.832 up and down, 5.520 with a ring.",
    "The flat part is 4.77 × number ÷ radius, in GHz and centimeters.",
    "Is the field the same from floor to lid? Then this is all. If not, each half wave in the height gives 15 ÷ h.",
    "Square both parts, add them and take the root.",
  ],
  say: {
    ask: "Why does a flat can have the upright field as its lowest note, and a long pipe-like can the field across?",
    points: ["The upright field needs nothing in the height, so its note depends only on the radius", "The field across must vanish at floor and lid, so half a wave has to fit there", "In a flat can this half wave is short, and that costs a high frequency", "In a tall can it costs almost nothing, and the flat part of the field across is the smaller one"],
    model: "The upright field is the same from floor to lid, so it needs nothing from the height. The field across runs along floor and lid, and there metal forces it to zero. So half a wave has to fit between them. In a flat can that is a very short wave, and it costs a high frequency. In a tall can it costs nearly nothing. And then the field across wins, because it needs only 1.841 for the way to the wall, and the upright one needs 2.405.",
  },
  step: "Going deeper: in handy units",
  before: { lesson: "modes", what: "patterns that keep their shape, each with its own note, on strings and drums" },
  make: (r, level): Made | null => (level === 1 ? patterns1(r) : level === 2 ? patterns2(r) : patterns3(r)),
};

/** The patterns: name, number of the curve, and half waves in the height. */
const PATTERNS = {
  up: ["the upright field that is strongest in the middle", 2.405], side: ["the upright field that is up on one side and down on the other", 3.832], ring: ["the upright field with a ring of opposite field around the middle", 5.52], across: ["the field that lies straight across", 1.841],
} as const;
type Pattern = keyof typeof PATTERNS;
/** GHz of a pattern in a can (radius and height in centimeters), from its bends at some place. */
const rhythm = (p: Pattern, a: number, h: number, halves: number): number => {
  const k = PATTERNS[p][1] / a, along = (z: number) => (halves ? (p === "across" ? sin((halves * PI * z) / h) : cos((halves * PI * z) / h)) : 1);
  return fromBends((x, y, z) => { const d = hypot(x, y); return (p === "up" || p === "ring" ? wavy(0, k * d) : (wavy(1, k * d) * x) / d) * along(z); }, 0.21 * a, 0.17 * a, halves ? h / (halves * 3.3) : h / 3);
};

function patterns1(r: Random): Made | null {
  const to = r.pick(["side", "ring", "up"] as const), from = to === "up" ? r.pick(["side", "ring"] as const) : "up", f = pick(r, 0.6, 0.8, 0.9, 1, 1.2, 1.4, 1.5, 1.8, 2, 2.2, 2.4, 2.5, 3, 3.5, 4, 5), [toName, toN] = PATTERNS[to], [fromName, fromN] = PATTERNS[from], g = (f * toN) / fromN;
  const third = to === "side" ? "ring" : to === "ring" ? "side" : from === "side" ? "ring" : "side";
  return asked(r, "GHz", `The numbers are ${num(fromN, 4)} and ${num(toN, 4)}, and the can is the same.`, {
    question: `In a round can the note of ${fromName} is ${num(f)} GHz. Where is ${toName}? The walls stand at x = 2.405 for the one that is strongest in the middle, at 3.832 for the one that is up on one side and down on the other, and at 5.520 for the one with a ring.`,
    right: { value: g, why: `The notes stand to each other as the numbers: ${num(f)} × ${num(toN, 4)} ÷ ${num(fromN, 4)} = ${num(g)} GHz.` },
    wrong: [
      to === "up" ? { value: f / 2, why: "You halved it, as on a string, where the second note is twice the first. A can is round, and its numbers are not whole multiples.", mistake: "whole-multiples", work: [`${num(f)} ÷ 2 = ${num(f / 2)} GHz`] } : { value: to === "side" ? 2 * f : 3 * f, why: `You took ${to === "side" ? "twice" : "three times"} the lowest note, as on a string. A can is round, and its numbers are not whole multiples.`, mistake: "whole-multiples", work: [`${to === "side" ? 2 : 3} × ${num(f)} = ${num(to === "side" ? 2 * f : 3 * f)} GHz`] },
      { value: (f * fromN) / toN, why: "The fraction is turned over. The pattern with the larger number needs the shorter wave, and so it has the higher note.", mistake: "upside-down", work: [`${num(f)} × ${num(fromN, 4)} ÷ ${num(toN, 4)} = ${num((f * fromN) / toN)} GHz`] },
      { value: (f * PATTERNS[third][1]) / fromN, why: `You took ${num(PATTERNS[third][1], 4)}. That is the number of another pattern, ${PATTERNS[third][0]}.`, mistake: "neighbor-number", work: [`${num(f)} × ${num(PATTERNS[third][1], 4)} ÷ ${num(fromN, 4)} = ${num((f * PATTERNS[third][1]) / fromN)} GHz`] },
    ],
    solution: ["At the wall x = ω a/c has the number of the pattern. The can and its radius are the same for both.", `So the frequencies stand to each other as ${num(toN, 4)} to ${num(fromN, 4)}.`, `${num(f)} × ${num(toN, 4)} ÷ ${num(fromN, 4)} = ${num(g)} GHz.`],
    sense: `The new note is ${num(toN / fromN)} times the one given. ${to === "side" ? "The second note of a round drum stands to its first in just this way." : "Neither this nor its inverse is a whole number, as it would be on a string."}`,
    proof: () => { const a = solve((x) => f - rhythm(from, x, 5, 0), 0.5, 80); return rhythm(to, a, 5, 0); },
  });
}

function patterns2(r: Random): Made | null {
  const a = pick(r, 2.5, 3, 4, 5, 6, 8, 10), h = pick(r, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25), across = r.chance(0.6), p: Pattern = across ? "across" : "up", K = across ? 8.78 : 11.47, one = K / a, two = 15 / h, f = hypot(one, two), other = across ? 11.47 / a : 8.78 / a;
  if (h / a > 5 || h / a < 0.6 || two < 0.3 * one) return null;
  return asked(r, "GHz", `f² = (${K}/a)² + (15/h)², with a and h in centimeters.`, {
    question: `A round can has a radius of ${num(a)} cm and a height of ${h} cm. ${across ? "What is the note of the field that lies straight across, from wall to wall, and fades to zero at floor and lid?" : "What is the note of the upright field that is strongest in the middle but turns over once between floor and lid, up in the lower half and down in the upper half?"} ${across ? "Its flat part is 8.78 ÷ radius" : "Its flat part is 11.47 ÷ radius"}, in GHz and centimeters.`,
    right: { value: f, why: `The flat part is ${num(one)} and the height gives 15 ÷ ${h} = ${num(two)}. The squares add: √(${num(one * one, 4)} + ${num(two * two, 4)}) = ${num(f)} GHz.` },
    wrong: [
      { value: one + two, why: "You added the two parts as plain numbers. The rule adds the bends, and they go with the squares of the frequencies.", mistake: "adds-plain", work: [`${num(one)} + ${num(two)} = ${num(one + two)} GHz`] },
      { value: one, why: `You left out the height. ${across ? "This field runs along floor and lid, and there it must be zero. So half a wave has to fit in between" : "This field turns over between floor and lid, so half a wave has to fit in between"}.`, mistake: "stopped-early", work: [`${K} ÷ ${num(a)} = ${num(one)} GHz`] },
      { value: hypot(other, two), why: `You took ${across ? "11.47, the number of the upright field" : "8.78, the number of the field across"}. Each pattern has its own.`, mistake: "neighbor-number", work: [`${across ? "11.47" : "8.78"} ÷ ${num(a)} = ${num(other)}`, `√(${num(other * other, 4)} + ${num(two * two, 4)}) = ${num(hypot(other, two))} GHz`] },
      { value: hypot(one, 30 / h), why: "You fitted a whole wave into the height. One loop from floor to lid is half a wave, and that gives 15 ÷ h.", mistake: "half-or-whole", work: [`30 ÷ ${h} = ${num(30 / h)}`, `√(${num(one * one, 4)} + ${num((30 / h) ** 2, 4)}) = ${num(hypot(one, 30 / h))} GHz`] },
    ],
    solution: [`The flat pattern alone would need ${K} ÷ ${num(a)} = ${num(one)} GHz.`, `Half a wave between floor and lid alone would need 15 ÷ ${h} = ${num(two)} GHz.`, `The bends in the different directions add up, and a bend goes with the square: f² = ${num(one * one, 4)} + ${num(two * two, 4)} = ${num(f * f, 4)}.`, `The root of that is ${num(f)} GHz.`],
    sense: across ? `The upright field that is the same from floor to lid is at 11.47 ÷ ${num(a)} = ${num(11.47 / a)} GHz. So here ${f < 11.47 / a ? "the field across has the lowest note" : "the upright field has the lowest note"}.` : `It must lie above ${num(one)} GHz, the note of the same field without the turning over.`,
    proof: () => rhythm(p, a, h, 1),
  });
}

function patterns3(r: Random): Made | null {
  if (r.chance(0.5)) {
    const place = r.pick([0, 1] as const), a = pick(r, 2, 2.5, 3, 4, 5, 6, 8), ratio = pick(r, 0.5, 0.8, 1, 1.2, 1.5, 1.8, 2.3, 2.5, 3, 4, 5), h = Number((a * ratio).toFixed(1)), notes = { up: 11.47 / a, side: 18.28 / a, across: hypot(8.78 / a, 15 / h), turned: hypot(11.47 / a, 15 / h) };
    // In a very tall can the field across with two half waves in the height comes in second, and it is not among these four.
    if (place && ratio > 3) return null;
    const kinds = ["up", "side", "across", "turned"] as const, order = [...kinds].sort((x, y) => notes[x] - notes[y]), right = order[place];
    const gaps = order.slice(1).map((k, i) => notes[k] / notes[order[i]]);
    if (gaps[0] < 1.03 || gaps[1] < 1.03) return null;
    const name = { up: "Upright, strongest in the middle, the same from floor to lid", side: "Upright, up on one side and down on the other", across: "Straight across, from wall to wall", turned: "Upright, strongest in the middle, turned over between floor and lid" } as const;
    const rule = { up: `11.47 ÷ ${num(a)}`, side: `18.28 ÷ ${num(a)}`, across: `√((8.78 ÷ ${num(a)})² + (15 ÷ ${num(h)})²)`, turned: `√((11.47 ÷ ${num(a)})² + (15 ÷ ${num(h)})²)` } as const;
    return {
      question: `A round can has a radius of ${num(a)} cm and a height of ${num(h)} cm. You raise the frequency from zero. Which pattern belongs to the ${place ? "second" : "first"} peak that you meet? The flat parts are 8.78, 11.47 and 18.28 ÷ radius, and half a wave in the height gives 15 ÷ height.`,
      right: { text: name[right], value: right, why: `It has ${rule[right]} = ${num(notes[right])} GHz, and ${place ? `only one note is lower, ${num(notes[order[0]])} GHz` : `the next one comes only at ${num(notes[order[1]])} GHz`}.` },
      wrong: order.filter((k) => k !== right).map((k) => ({
        text: name[k], value: k, why: `That one is at ${rule[k]} = ${num(notes[k])} GHz. ${place && k === order[0] ? "It is the lowest of all, and so it is the first peak." : `The one you look for is at ${num(notes[right])} GHz.`}`,
        mistake: place && k === order[0] ? "stopped-early" : k === "across" ? "stopped-early" : k === "up" ? "forgot-the-wave" : "neighbor-number",
        ...(k === "across" && !(place && k === order[0]) && { work: [`8.78 ÷ ${num(a)} = ${num(8.78 / a)} GHz`, "The part of the height was left out."] }),
      })).slice(0, 3),
      solution: [`The upright field that is the same everywhere from floor to lid: 11.47 ÷ ${num(a)} = ${num(notes.up)} GHz. Up on one side and down on the other: 18.28 ÷ ${num(a)} = ${num(notes.side)} GHz.`, `Half a wave in the height gives 15 ÷ ${num(h)} = ${num(15 / h)}. Straight across: √(${num((8.78 / a) ** 2, 4)} + ${num((15 / h) ** 2, 4)}) = ${num(notes.across)} GHz.`, `Upright and turned over: √(${num((11.47 / a) ** 2, 4)} + ${num((15 / h) ** 2, 4)}) = ${num(notes.turned)} GHz.`, `In order: ${order.map((k) => num(notes[k])).join(", ")} GHz. So the ${place ? "second" : "first"} one is ${name[right].charAt(0).toLowerCase()}${name[right].slice(1)}.`],
      sense: `The height is ${ratio === 1 ? "equal to" : `${num(ratio)} times`} the radius. ${ratio > 2.03 ? "Above 2.03 times, the field across is the lowest of all." : "Below 2.03 times, the plain upright field is the lowest of all."}`,
      proof: () => [...kinds].map((k) => [k, k === "turned" ? rhythm("up", a, h, 1) : rhythm(k, a, h, k === "across" ? 1 : 0)] as const).sort((x, y) => x[1] - y[1])[place][0],
    };
  }
  const a = pick(r, 3, 4, 5, 6, 8), h = pick(r, 4, 5, 6, 8, 10, 12, 15), f1 = Number((11.47 / a).toPrecision(4)), f2 = Number(hypot(11.47 / a, 15 / h).toPrecision(4)), right = 15 / sqrt(f2 * f2 - f1 * f1);
  if (h / a > 3 || h / a < 0.7) return null;
  return asked(r, "cm", "The same flat pattern is in both notes. What does the turning over add, and how do the two parts add up?", {
    question: `You cannot open a round can, but you can listen to it. A bead on a thread tells you which pattern is which. The upright field that is the same from floor to lid rings at ${num(f1, 4)} GHz. The same field, but turned over once between floor and lid, rings at ${num(f2, 4)} GHz. How high is the can inside, in cm?`,
    right: { value: right, why: `The squares add. So 15 ÷ h = √(${num(f2, 4)}² − ${num(f1, 4)}²) = ${num(15 / right)}, and h = ${num(right)} cm.` },
    wrong: [
      { value: 15 / (f2 - f1), why: "You took the difference of the two notes. But it is the squares that add, so it is the squares that you have to subtract.", mistake: "adds-plain", work: [`${num(f2, 4)} − ${num(f1, 4)} = ${num(f2 - f1)}`, `15 ÷ ${num(f2 - f1)} = ${num(15 / (f2 - f1))} cm`] },
      { value: 11.47 / f1, why: "That is the radius. The first note gives it alone, and the second one then gives the height.", mistake: "stopped-early", work: [`11.47 ÷ ${num(f1, 4)} = ${num(11.47 / f1)} cm`] },
      { value: 2 * right, why: "You fitted a whole wave into the height. Turned over once means that only half a wave lies between floor and lid.", mistake: "half-or-whole", work: [`30 ÷ ${num(15 / right)} = ${num(2 * right)} cm`] },
      { value: 15 / f2, why: "You put the whole second note on the height. A part of it belongs to the way from the middle to the wall.", mistake: "stopped-early", work: [`15 ÷ ${num(f2, 4)} = ${num(15 / f2)} cm`] },
    ],
    solution: ["Both notes have the same flat part. In the second one half a wave in the height comes on top, and the squares add.", `So (15/h)² = ${num(f2 * f2, 4)} − ${num(f1 * f1, 4)} = ${num(f2 * f2 - f1 * f1)}.`, `The root of that is ${num(15 / right)}, and that is 15/h.`, `h = 15 ÷ ${num(15 / right)} = ${num(right)} cm.`],
    sense: `And the first note gives the radius: 11.47 ÷ ${num(f1, 4)} = ${num(11.47 / f1)} cm. You have measured the inside of a closed can with two tones.`,
    proof: () => { const R = solve((x) => f1 - rhythm("up", x, 5, 0), 1, 20); return solve((x) => f2 - rhythm("up", R, x, 1), 2, 40); },
  });
}

// ---------------------------------------------------------------- 8. Half waves between the walls

const halfWaves: Idea = {
  id: "half-waves", name: "Half waves between the walls",
  spot: "Waves run to and fro between walls or mirrors: hot and cold spots in an oven, the patterns of a box, the colors that a laser can have.",
  teach: [
    "Two people swing a long jump rope. They can make one loop, or two, or three, but never two and a half, for both ends are held. Each loop goes up and down, and between the loops there is a point that stands still. Up and down together are one whole wave, so one loop is half a wave.",
    "In an oven the walls are the hands. Microwaves of 2.45 GHz are 30 ÷ 2.45 = 12.2 cm long. So a loop is 6.1 cm long, and in the middle of each loop the food gets hot. From one hot spot to the next it is one loop, 6.1 cm. In between there is a place where the field never swings, and there the food stays cold.",
    "In a box a wave has to fit in all three directions at once: m loops along the first side, n along the second and p along the third. Each direction has its own share of the frequency, 15 × loops ÷ length. The three shares stand at right angles, so the squares add.",
    "The longer the box compared with the wave, the closer the notes lie. Between the mirrors of a laser, 30 cm apart, there are about a million loops. One loop more or less changes the frequency only by a millionth.",
  ],
  see: {
    demo: { module: "waves", params: { harmonic: 3, length: 1.2 }, sliders: ["harmonic", "length"] },
    guess: "A string of 1.2 m swings in three loops. How long is a wave on it: 0.4, 0.8 or 1.2 m? And how many points between the ends stand still? Look at the string first, then at the wavelength.",
    saw: "The wavelength is 0.8 m, two loops of 0.4 m each. Two points between the ends stand still. If you make the string longer with the same three loops, each loop gets longer, and the frequency falls.",
  },
  plan: [
    "Find the wavelength: 30 ÷ the frequency in GHz gives centimeters.",
    "One loop is half of it. From hot spot to hot spot is one loop.",
    "In a box count the loops along each side: each side gives 15 × loops ÷ length, in GHz and centimeters.",
    "Square them, add them, take the root.",
  ],
  say: {
    ask: "The oven sends in waves all the time. Why do they not heat all places of the food in the same way?",
    points: ["The metal walls throw the waves back", "Waves that run to and fro make a pattern that stands still", "In it there are places with a strong swing and places with none", "The turning plate carries the food through both"],
    model: "The waves do not stream through the oven once and leave. The metal walls throw them back again and again, and all these waves together make a standing pattern, like the loops on a string. At some places the field swings strongly, and there the food gets hot. At others it never swings, and there the food stays cold. The pattern itself stays where it is. So the plate turns and carries the food through the hot and the cold places.",
  },
  step: "Cavities at work",
  before: { lesson: "modes", what: "why a string only swings in whole loops" },
  make: (r, level): Made | null => (level === 1 ? half1(r) : level === 2 ? half2(r) : half3(r)),
};

function half1(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [thing, f, stuffs] = r.pick([["A kitchen oven works at", 2.45, ["cheese", "chocolate", "butter"]], ["Big ovens in factories work at", 0.915, ["wax", "butter", "wet cloth that turns dry"]], ["A drying machine works at", 5.8, ["wet paper that turns dry", "wet cloth that turns dry"]], ["A laboratory oven works at", pick(r, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6), ["wax", "chocolate", "wet paper that turns dry"]]] as const), wave = 30 / f, what = r.pick(stuffs);
    const given = r.chance(0.6);
    return asked(r, "cm", given ? "From hot spot to hot spot is one loop." : "First the wavelength: 30 cm ÷ the frequency in GHz.", {
      question: `${thing} ${num(f)} GHz. ${given ? `The waves are ${num(wave, 4)} cm long. ` : ""}Nothing turns inside. A flat layer of ${what} shows hot spots. About how far is it from one hot spot to the next?`,
      right: { value: wave / 2, why: `${given ? "" : `The wave is 30 ÷ ${num(f)} = ${num(wave, 4)} cm long. `}The hot spots are half a wave apart: ${num(wave, 4)} ÷ 2 = ${num(wave / 2)} cm.` },
      wrong: [
        { value: wave, why: "That is a whole wave, from crest to crest. But the trough heats as well as the crest, so there are two hot spots in each wave.", mistake: "half-or-whole" },
        { value: wave / 4, why: "That is from a hot spot to the cold place beside it. To the next hot spot it is twice as far.", mistake: "half-or-whole", work: [`${num(wave, 4)} ÷ 4 = ${num(wave / 4)} cm`] },
        { value: 2 * wave, why: "You doubled the wave in place of halving it. A wave has two loops, and in each of them there is a hot spot.", mistake: "upside-down", work: [`2 × ${num(wave, 4)} = ${num(2 * wave)} cm`] },
      ],
      solution: [...(given ? ["The walls throw the waves back, and a standing pattern of loops is made."] : [`The waves are 30 ÷ ${num(f)} = ${num(wave, 4)} cm long.`]), "Each loop is half a wave long, and in its middle the field swings most.", `So from one hot spot to the next there are ${num(wave, 4)} ÷ 2 = ${num(wave / 2)} cm.`],
      sense: "In a real oven waves run in many directions, so the spots are a bit irregular. But this is about their distance.",
      proof: () => { const heat = (x: number) => sin((2 * PI * x) / wave) ** 2, tops: number[] = [], d = wave / 4000; for (let x = d; tops.length < 2; x += d) if (heat(x) >= heat(x - d) && heat(x) > heat(x + d)) tops.push(x); return tops[1] - tops[0]; },
    });
  }
  if (kind === 1) {
    const f = 2.45, d = r.int(56, 65) / 10, speed = 2 * d * f / 100, who = r.pick(PEOPLE);
    return asked(r, "hundred million m/s", "The wave is twice as long as the distance of the spots. Its length times the frequency is its speed.", {
      question: `${who} takes the turning plate out of an oven and melts chocolate in it. The melted spots are ${num(d)} cm apart. On the back of the oven it says ${num(f)} GHz. What speed of light does ${who} get from that, in hundred millions of meters a second?`,
      right: { value: speed * 10, why: `The wave is 2 × ${num(d)} = ${num(2 * d)} cm long. Times ${num(f)} billion a second that is ${num(round(speed * 10))} hundred million meters a second.` },
      wrong: [
        { value: speed * 5, why: "You took the distance of the spots for the wavelength. It is only half of it.", mistake: "half-or-whole", work: [`${num(d / 100)} m × ${num(f)} × 10⁹ = ${num((d / 100) * f * 1e9)} m/s, or ${num(speed * 5)} hundred million`] },
        { value: speed * 20, why: "You doubled the distance twice. From spot to spot is one loop, and two loops make a wave.", mistake: "half-or-whole", work: [`4 × ${num(d)} = ${num(4 * d)} cm`, `${num((4 * d) / 100)} m × ${num(f)} × 10⁹ = ${num((4 * d) / 100 * f * 1e9)} m/s, or ${num(speed * 20)} hundred million`] },
        { value: speed, why: "The digits are right, but the power of ten slipped. A billion is 10⁹, and a centimeter is 0.01 m.", mistake: "neighbor-number", work: [`${num((2 * d) / 100)} × ${num(f)} = ${num(round(speed))}`] },
      ],
      solution: [`From spot to spot is one loop, half a wave. So the wave has 2 × ${num(d)} = ${num(2 * d)} cm, or ${num((2 * d) / 100)} m.`, `In each second ${num(f)} × 10⁹ of them go by.`, `The speed is ${num((2 * d) / 100)} × ${num(f)} × 10⁹ = ${num(round(speed * 1e9))} m/s, and that is ${num(round(speed * 10))} hundred million meters a second.`],
      sense: `The true value is 2.998. ${abs(speed * 10 - 2.998) < 0.1 ? "Not bad for a bar of chocolate." : "With chocolate one cannot measure the spots more exactly than to a few millimeters."}`,
      proof: () => { let way = 0; const swings = 1000; for (let i = 0; i < swings; i++) way += (2 * d) / 100; return way / (swings / (f * 1e9)) / 1e8; },
    });
  }
  const f = pick(r, 2.45, 2.45, 0.915, 5.8, 3), wave = 30 / f, q = pick(r, 1, 2, 3, 4, 5, 6), d = (q * wave) / 4, hot = q % 2 === 1, thing = r.pick(["pea", "marshmallow", "raisin", "piece of cheese", "drop of water"]);
  return {
    question: `Waves of ${num(f)} GHz run straight at a metal wall and are thrown back, so that they stand in front of it. They are ${num(wave, 4)} cm long. At the wall itself the electric field is zero. A ${thing} is held ${num(d)} cm in front of the wall. What happens to it?`,
    right: { text: hot ? "It gets hot, for the field swings most there" : "It stays cold, for the field never swings there", value: hot ? "hot" : "cold", why: `${num(d)} cm is ${q === 1 ? "a quarter" : `${q} quarters`} of a wave. Counted from the wall, the ${hot ? "odd quarters are in the middle of a loop" : "even quarters are between two loops"}.` },
    wrong: [
      { text: hot ? "It stays cold, for the field never swings there" : "It gets hot, for the field swings most there", value: hot ? "cold" : "hot", why: hot ? "The still places are whole loops away from the wall, and this one lies in the middle of a loop." : "The hot places lie in the middle of the loops. This one is a whole number of loops away from the wall, where nothing swings.", mistake: "half-or-whole" },
      { text: "It gets warm, just as at any other place in front of the wall", value: "even", why: "The wave that comes and the one that goes back make a pattern that stands still. In it some places swing strongly, and others not at all.", mistake: "stream-not-pattern" },
    ],
    solution: ["The wave that comes and the one that is thrown back add up to loops that stand still. At the wall there is no swing, for the metal does not allow any.", `Each loop is ${num(wave, 4)} ÷ 2 = ${num(wave / 2)} cm long. So the still places are at 0, ${num(wave / 2)}, ${num(wave, 4)} cm and so on, and the middles of the loops at ${num(wave / 4)}, ${num((3 * wave) / 4)} cm and so on.`, `${num(d)} cm is ${hot ? "in the middle of a loop" : "one of the still places"}.`],
    sense: "Close to the metal wall of an oven food always stays rather cold. That is one reason for the glass plate under it.",
    proof: () => { const swing = peakAt((t) => cos(t) - cos(t + (4 * PI * d) / wave)); return swing > 1.9 ? "hot" : swing < 0.1 ? "cold" : "even"; },
  };
}
/** The largest value in one cycle. */
const peakAt = (f: (angle: number) => number): number => { let most = 0; for (let i = 0; i < 720; i++) most = max(most, abs(f((i * PI) / 360))); return most; };

/** GHz of a pattern in a box, found from its bends. A side without loops is even. */
const boxRhythm = (sides: readonly number[], loops: readonly number[]): number => fromBends((x, y, z) => [x, y, z].reduce((all, at, i) => all * (loops[i] ? sin((loops[i] * PI * at) / sides[i]) : 1), 1), sides[0] / (3.3 * max(1, loops[0])), sides[1] / (2.7 * max(1, loops[1])), sides[2] / (3.1 * max(1, loops[2])));

function half2(r: Random): Made | null {
  if (r.chance(0.55)) {
    const sides = r.pick([[33, 32, 21], [30, 30, 20], [36, 34, 22], [29, 29, 19], [40, 35, 25], [35, 33, 20]] as const), loops = [r.int(0, 5), r.int(0, 4), r.int(0, 3)], parts = loops.map((m, i) => (15 * m) / sides[i]), f = hypot(...parts), used = parts.filter((p) => p > 0);
    if (used.length < 2 || f < 1.5 || f > 4) return null;
    const words = ["no", "one", "two", "three", "four", "five"], say = (m: number) => `${words[m]} loop${m === 1 ? "" : "s"}`;
    return asked(r, "GHz", "Each side gives 15 × loops ÷ length. Then square, add, and take the root.", {
      question: `${pick(r, "The inside of an oven", "A metal box", "The inside of a microwave oven")} is ${sides[0]} by ${sides[1]} by ${sides[2]} cm. One of its patterns has ${say(loops[0])} along the first side, ${say(loops[1])} along the second and ${say(loops[2])} along the third. What is its frequency, in GHz?`,
      right: { value: f, why: `The sides give ${parts.map((p) => num(p)).join(", ")}. The squares add to ${num(f * f, 4)}, and the root is ${num(f)} GHz.` },
      wrong: [
        { value: parts.reduce((x, y) => x + y, 0), why: "You added the three shares as plain numbers. The sides stand at right angles, so the squares add.", mistake: "adds-plain", work: [`${used.map((p) => num(p)).join(" + ")} = ${num(parts.reduce((x, y) => x + y, 0))} GHz`] },
        { value: 2 * f, why: "You counted each loop as a whole wave. It is half a wave, and that gives 15 in place of 30.", mistake: "half-or-whole", work: [`30 in place of 15 gives ${used.map((p) => num(2 * p)).join(", ")}`, `√(${used.map((p) => num(4 * p * p, 4)).join(" + ")}) = ${num(2 * f)} GHz`] },
        { value: f * f, why: "That is the sum of the squares. The root is still missing.", mistake: "stopped-early", work: [`${used.map((p) => num(p * p, 4)).join(" + ")} = ${num(f * f, 4)}`] },
        { value: max(...parts), why: "That is one side alone. The wave has to fit along the other sides at the same time.", mistake: "stopped-early" },
      ],
      solution: [`Along the first side: 15 × ${loops[0]} ÷ ${sides[0]} = ${num(parts[0])}.`, `Along the second: 15 × ${loops[1]} ÷ ${sides[1]} = ${num(parts[1])}. Along the third: 15 × ${loops[2]} ÷ ${sides[2]} = ${num(parts[2])}.`, `The bends in the three directions add up, and they go with the squares: ${used.map((p) => num(p * p, 4)).join(" + ")} = ${num(f * f, 4)}.`, `The root of that is ${num(f)} GHz.`],
      sense: abs(f - 2.45) < 0.06 ? "That is close to the 2.45 GHz of the tube, so the tube of an oven can wake this pattern." : "The tube of an oven sends close to 2.45 GHz, so this pattern will hardly be woken.",
      proof: () => boxRhythm(sides, loops),
    });
  }
  const [thing, L, lambda] = r.pick([["The two mirrors of a red laser", pick(r, 15, 20, 30, 40), 633], ["The two mirrors of a green laser", pick(r, 10, 20, 25, 50), 532], ["The ends of a small crystal laser", pick(r, 0.5, 0.8, 1), 1064], ["The two mirrors of a big carbon dioxide laser", pick(r, 100, 150, 200), 10600]] as const), N = (2 * L * 1e7) / lambda;
  return asked(r, "loops", "One loop is half a wavelength. A millionth of a millimeter is 10⁻⁷ cm.", {
    question: `${thing} are ${num(L)} cm apart. The light in between has a wavelength of ${num(lambda)} millionths of a millimeter. About how many loops of the standing wave fit between them?`,
    right: { value: N, why: `A loop is ${num(lambda / 2)} millionths of a millimeter long, and ${num(L)} cm ÷ (${num(lambda / 2)} × 10⁻⁷ cm) = ${num(N)}.` },
    wrong: [
      { value: N / 2, why: "That is how many whole waves fit. Each of them has two loops.", mistake: "half-or-whole", work: [`${num(L)} ÷ (${num(lambda)} × 10⁻⁷) = ${num(N / 2)}`] },
      { value: 2 * N, why: "You halved the loop once more. A loop is half a wavelength, and not a quarter.", mistake: "half-or-whole", work: [`${num(L)} ÷ (${num(lambda / 4)} × 10⁻⁷) = ${num(2 * N)}`] },
      { value: N / 1000, why: "The digits are right, but the power of ten slipped. A millionth of a millimeter is 10⁻⁶ mm, and that is 10⁻⁷ cm.", mistake: "neighbor-number", work: [`${num(N / 1000)} would be right for mirrors a thousand times closer`] },
    ],
    solution: [`A loop is half a wave: ${num(lambda)} ÷ 2 = ${num(lambda / 2)} millionths of a millimeter.`, `In centimeters that is ${num((lambda / 2) * 1e-7)}.`, `${num(L)} ÷ (${num((lambda / 2) * 1e-7)}) = ${num(N)} loops.`],
    sense: "In a kitchen oven there are three to five loops along a side. For light a box of the same size is enormous.",
    proof: () => { let n = 0, at = 0; const loop = (lambda / 2) * 1e-7, jump = 1000 * loop; while (at + jump <= L) { at += jump; n += 1000; } return n + (L - at) / loop; },
  });
}

function half3(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const L = pick(r, 10, 15, 20, 25, 30, 50, 60, 75, 100), step = 15000 / L, wide = pick(r, 900, 1500, 2000, 3000, 5000), count = wide / step;
    if (count < 1.6 || count > 30) return null;
    const twice = r.chance(0.5);
    if (twice) return asked(r, "MHz", "One loop more between the mirrors. By how much does the frequency change?", {
      question: `The mirrors of a laser are ${L} cm apart. Between them only light with a whole number of loops can build up. How far apart are two neighboring frequencies that fit, in MHz?`,
      right: { value: step, why: `N loops need the frequency N × c ÷ (2 × length). One loop more adds c ÷ (2 × length) = 30,000 ÷ ${2 * L} = ${num(step)} MHz, for light goes 30,000 cm in a millionth of a second.` },
      wrong: [
        { value: 2 * step, why: "You counted a whole wave more. One loop more is only half a wave.", mistake: "half-or-whole", work: [`30,000 ÷ ${L} = ${num(2 * step)} MHz`] },
        { value: step * 2 * PI, why: "That is the step in ω, in millions of radians a second. In hertz it is 6.283 times less.", mistake: "swings-radians", work: [`6.283 × ${num(step)} = ${num(step * 2 * PI)}`] },
        { value: step / 2, why: "You divided by 2 twice. A loop is half a wave, and not a quarter.", mistake: "half-or-whole", work: [`30,000 ÷ ${4 * L} = ${num(step / 2)} MHz`] },
      ],
      solution: [`With N loops the wave is 2 × ${L} ÷ N cm long.`, `Its frequency is c divided by that: N × 30,000 ÷ ${2 * L} MHz, for light goes 30,000 cm in a millionth of a second.`, `So each loop more adds 30,000 ÷ ${2 * L} = ${num(step)} MHz.`],
      sense: `Red light has 474 million MHz. So the notes of a laser lie very close together, compared with the light itself.`,
      proof: () => { const at = (N: number) => (C0 * 1000) / ((2 * L) / N); return at(100001) - at(100000); },
    });
    return asked(r, "", "First the step from one frequency to the next. How many such steps fit into the width?", {
      question: `The mirrors of a laser are ${L} cm apart. The gas between them can make light stronger in a band ${num(wide)} MHz wide. Only light with a whole number of loops between the mirrors can build up. How many steps from one such frequency to the next fit into the band?`,
      right: { value: count, why: `The step is 30,000 ÷ ${2 * L} = ${num(step)} MHz, and ${num(wide)} ÷ ${num(step)} = ${num(count)}.` },
      wrong: [
        { value: count / 2, why: "You took whole waves for the step. One loop more is half a wave more.", mistake: "half-or-whole", work: [`30,000 ÷ ${L} = ${num(2 * step)} MHz`, `${num(wide)} ÷ ${num(2 * step)} = ${num(count / 2)}`] },
        { value: step / wide, why: "The fraction is turned over. Count how many small steps fit into the wide band.", mistake: "upside-down", work: [`${num(step)} ÷ ${num(wide)} = ${num(step / wide)}`] },
        { value: count * 2, why: "You took a quarter of a wave for a loop. A loop is half a wave.", mistake: "half-or-whole", work: [`30,000 ÷ ${4 * L} = ${num(step / 2)} MHz`, `${num(wide)} ÷ ${num(step / 2)} = ${num(2 * count)}`] },
      ],
      solution: [`With N loops the wave is 2 × ${L} ÷ N cm long, so its frequency is N × 30,000 ÷ ${2 * L} MHz.`, `One loop more adds ${num(step)} MHz.`, `Into the band fit ${num(wide)} ÷ ${num(step)} = ${num(count)} steps.`],
      sense: count > 5 ? "So such a laser sends several colors at once, though they are far too close for the eye. For a single one the mirrors must stand closer together." : "With mirrors still closer together only one frequency would be left.",
      proof: () => { const lam = (N: number) => (2 * L) / N, f0 = 474e6; let N = Math.floor(f0 / ((C0 * 1000) / (2 * L))), steps = 0, last = (C0 * 1000) / lam(N); const from = last; while (last < from + wide) { N++; const next = (C0 * 1000) / lam(N); steps += min(1, (from + wide - last) / (next - last)); last = next; } return steps; },
    });
  }
  if (kind === 1) {
    const [side, m] = r.pick([[33, 5], [33, 4], [32, 4], [36, 5], [40, 6], [40, 5], [29, 4], [30, 4]] as const), f = 2.45, wave = 30 / f, across = 1 / sqrt(max(1e-9, (1 / wave) ** 2 - (m / (2 * side)) ** 2));
    if (!(across > 0) || (1 / wave) ** 2 <= (m / (2 * side)) ** 2) return null;
    return asked(r, "cm", "In this pattern the loops along one side fill the side exactly. How long is one of them?", {
      question: `In an oven ${side} cm wide you find ${m} rows of hot spots from the left wall to the right wall, all equally far apart. The waves in it have ${f} GHz, so in the open they would be ${num(wave, 4)} cm long. How far apart are the rows?`,
      right: { value: side / m, why: `${m} loops fill the ${side} cm from wall to wall. So one loop is ${side} ÷ ${m} = ${num(side / m)} cm long.` },
      wrong: [
        { value: wave / 2, why: "That is half a wave in the open. It would be right if the waves ran straight from left to right. But they also run up and down and back and forth, and seen along one side the loops are then longer.", mistake: "neighbor-number", work: [`${num(wave, 4)} ÷ 2 = ${num(wave / 2)} cm`] },
        { value: (2 * side) / m, why: "That is a whole wave along this side. Two rows of hot spots lie in it.", mistake: "half-or-whole", work: [`2 × ${side} ÷ ${m} = ${num((2 * side) / m)} cm`] },
        { value: side / (m + 1), why: `You put a gap at each wall as large as those between the rows. But at the wall the field is zero, and from there to the first row it is only half a loop.`, mistake: "neighbor-number", work: [`${side} ÷ ${m + 1} = ${num(side / (m + 1))} cm`] },
      ],
      solution: ["At both walls the field is zero. In between lie whole loops, each with one row of hot spots in its middle.", `${m} rows mean ${m} loops, and together they are ${side} cm long.`, `So each loop is ${side} ÷ ${m} = ${num(side / m)} cm long, and so far apart are the rows.`],
      sense: `That is more than the ${num(wave / 2)} cm of half a wave in the open. The missing part of the frequency, √(${f}² − ${num((15 * m) / side, 4)}²) = ${num(sqrt(f * f - ((15 * m) / side) ** 2))} GHz, comes from the loops in the other two directions.`,
      proof: () => { const heat = (x: number) => sin((m * PI * x) / side) ** 2, tops: number[] = [], d = side / 20000; for (let x = d; x < side; x += d) if (heat(x) >= heat(x - d) && heat(x) > heat(x + d)) tops.push(x); return (tops[tops.length - 1] - tops[0]) / (tops.length - 1); },
    });
  }
  const sides = r.pick([[33, 32, 21], [30, 25, 20], [40, 30, 20], [50, 40, 10], [24, 18, 10], [12, 9, 5], [300, 250, 200], [10, 8, 6], [60, 45, 40]] as const), [a, b, c] = r.shuffle(sides), [long, mid, short] = sides, f = hypot(15 / long, 15 / mid);
  return asked(r, "GHz", "One loop along two of the sides, none along the third. Along which two?", {
    question: `A closed metal ${long > 100 ? "container" : "box"} is ${a} by ${b} by ${c} cm. In a box a pattern needs loops along at least two of the sides, and along the third the field may be even. What is the lowest frequency that rings in it, in GHz?`,
    right: { value: f, why: `The lowest note has one loop along each of the two longest sides, and none along the shortest: √((15/${long})² + (15/${mid})²) = ${num(f)} GHz.` },
    wrong: [
      { value: hypot(15 / long, 15 / mid, 15 / short), why: "You put a loop along each of the three sides. But one of them may do without, and a loop along the shortest side costs the most.", mistake: "height-counts", work: [`√(${num((15 / long) ** 2)} + ${num((15 / mid) ** 2)} + ${num((15 / short) ** 2)}) = ${num(hypot(15 / long, 15 / mid, 15 / short))} GHz`] },
      { value: 15 / long, why: "You put a loop along the longest side alone. But a field that swings only along one side would have to run along some of the walls, and metal does not allow that.", mistake: "metal-rule", work: [`15 ÷ ${long} = ${num(15 / long)} GHz`] },
      { value: 15 / long + 15 / mid, why: "You added the two shares as plain numbers. The sides stand at a right angle, so the squares add.", mistake: "adds-plain", work: [`${num(15 / long)} + ${num(15 / mid)} = ${num(15 / long + 15 / mid)} GHz`] },
      { value: 2 * f, why: "You counted whole waves. One loop is half a wave.", mistake: "half-or-whole", work: [`√((30/${long})² + (30/${mid})²) = ${num(2 * f)} GHz`] },
    ],
    solution: ["Every loop costs frequency: 15 ÷ length for one loop along a side.", "Two sides need at least one loop each, for the field must be zero along the walls beside it. Along the third the field can be even.", `The cheapest are the two longest sides, ${long} and ${mid} cm. The field then points along the shortest side.`, `√(${num((15 / long) ** 2)} + ${num((15 / mid) ** 2)}) = ${num(f)} GHz.`],
    sense: `The wave is then ${num(30 / f)} cm long. ${long > 100 ? "Radio waves of a lower frequency cannot stand in such a container at all." : "Below this note nothing can ring in the box."}`,
    proof: () => min(boxRhythm(sides, [1, 1, 0]), boxRhythm(sides, [1, 0, 1]), boxRhythm(sides, [0, 1, 1])),
  });
}

export const coach: LessonCoach = {
  lesson: "cavities",
  mistakes,
  ideas: [realParts, roundAndRound, canNote, stillCircuit, whereFields, ringing, otherPatterns, halfWaves],
  questions: {
    // A coil of 10 millionths of a henry has 4 million-millionths of a farad between its turns.
    "189xtrd": {
      idea: "real-parts", level: 2,
      typed: [
        { value: 1e3 / 6.3246, why: "That is ω, 158 million radians a second. A whole swing has 6.283 radians, so divide once more.", mistake: "swings-radians", work: ["1 ÷ (6.32 × 10⁻⁹) = 1.58 × 10⁸, or 158 million"] },
        { value: 50.33, why: "You used 2/√(L C). That is the limit of the endless ladder in the last lesson. Here one coil and one capacitor meet, and the 2 is not there.", mistake: "neighbor-number", work: ["2 ÷ (6.283 × 6.32 × 10⁻⁹) = 5.04 × 10⁷, or about 50.3 MHz"] },
        { value: 993, why: "You multiplied by 6.283 in place of dividing. There are fewer whole swings than radians.", mistake: "swings-radians", work: ["1.58 × 10⁸ × 6.283 = 9.93 × 10⁸, or 993 million"] },
        { value: 12.58, why: "You divided by 12.57. The rule has 2π below the line, and that is 6.283.", mistake: "neighbor-number", work: ["1.58 × 10⁸ ÷ 12.57 = 1.26 × 10⁷, or 12.6 MHz"] },
      ],
      solution: ["At the peak the current through the wire and the one between the turns are equally large: ω L = 1/(ω C). So ω = 1/√(L C).", "L C = 10⁻⁵ × 4 × 10⁻¹² = 4 × 10⁻¹⁷. The root of that is 6.32 × 10⁻⁹.", "ω = 1 ÷ (6.32 × 10⁻⁹) = 1.58 × 10⁸ radians a second.", "One swing has 6.283 radians: 1.58 × 10⁸ ÷ 6.283 = 2.52 × 10⁷ a second, or 25.2 MHz."],
      sense: "Below 25 MHz this is a coil. FM stations are at 100 MHz. For them it is a capacitor, whatever is printed on it.",
    },
    // At 100 MHz the field at the edge of these plates is about 1% weaker than in the center. At 200 MHz?
    eqytx1: {
      idea: "round-and-round", level: 1, options: [{ mistake: "grows-evenly", work: ["Twice the frequency, twice the effect: 2 × 1% = 2%"] }, null, { mistake: "forgot-the-wave" }],
      solution: ["At twice the frequency E changes twice as fast. So it makes twice as much B.", "This B also changes twice as fast. So it takes away twice as much from E, for each bit of B.", "Two times two is four: the share goes with ω². So it is about 4%."],
      sense: "In the formula it is the square in ω² r²/(4c²). At twice the distance from the center the share would also be four times as large.",
    },
    // At some frequency the edge of the plates has x = ω r/c = 0.4.
    "1g5yu39": {
      idea: "round-and-round", level: 1,
      typed: [
        { value: 16, why: "You squared x and left out the 4. It comes from two sums, and each of them brings a 2 below the line.", mistake: "stopped-early", work: ["0.4² = 0.16, or 16%"] },
        { value: 10, why: "You divided x by 4 and did not square it. The frequency comes in twice, once from E to B and once from B back to E.", mistake: "grows-evenly", work: ["0.4 ÷ 4 = 0.1, or 10%"] },
        { value: 0.04, why: "0.04 is the share. In percent it is a hundred times as much.", mistake: "stopped-early", work: ["0.16 ÷ 4 = 0.04"] },
        { value: 96, why: "That is what is left of the field. The question asks how much weaker it is.", mistake: "stopped-early", work: ["100 − 4 = 96"] },
      ],
      solution: ["The first correction takes away the share x²/4.", "x² = 0.4 × 0.4 = 0.16, and a quarter of it is 0.04.", "In percent that is 4%."],
      sense: "The next correction would give back x⁴/64 = 0.0004. That is a hundred times smaller, so one round is enough.",
    },
    // Why can you put a metal wall where the electric field is zero, without changing anything?
    gnebx6: {
      idea: "can-note", level: 1, options: [null, { mistake: "metal-rule" }, { mistake: "metal-rule" }],
      solution: ["Metal is full of electrons that can run. An electric field along its surface would make them run, and their charges would change the whole field.", "So metal asks for one thing: no electric field along it.", "At this distance the field is zero at every moment. There is nothing that could make the electrons run, so the wall changes nothing."],
      sense: "It is like holding a jump rope at a point that stands still anyway. Hold it anywhere else, and the swing is broken.",
    },
    // A can has a radius of 5 cm. What is the frequency of its lowest upright swing, in GHz?
    mve707: {
      idea: "can-note", level: 1,
      typed: [
        { value: 1.15, why: "You put in the way across, 10 cm. The rule counts from the middle to the wall, and that is 5 cm.", mistake: "neighbor-number", work: ["11.5 ÷ 10 = 1.15 GHz"] },
        { value: 5 / 11.5, why: "The fraction is turned over. This way a larger can would have a higher note.", mistake: "upside-down", work: ["5 ÷ 11.5 = 0.435"] },
        { value: 14.43, why: "That is ω, in billions of radians a second. For whole swings divide by 6.283.", mistake: "swings-radians", work: ["2.405 × 30 ÷ 5 = 14.4"] },
        { value: 57.5, why: "You multiplied. But a larger can has a slower swing, so the radius belongs below the line.", mistake: "upside-down", work: ["11.5 × 5 = 57.5"] },
      ],
      solution: ["The wall must stand where the wavy curve has its first zero: ω a/c = 2.405.", "With GHz and centimeters that becomes f = 2.405 × 30 ÷ (6.283 × a) = 11.5 ÷ a.", "11.5 ÷ 5 = 2.3 GHz."],
      sense: "The wave is then 30 ÷ 2.3 = 13 cm long, and the can is 10 cm across. A cavity is always about as large as its wave.",
    },
    // Make the can twice as tall and keep its radius. How does the picture of a coil and a capacitor explain that the note stays?
    "1w6cj9r": {
      idea: "still-a-circuit", level: 2, options: [{ mistake: "lost-l-and-c", work: ["The note is the same, so nothing in it can have changed."] }, { mistake: "lost-l-and-c", work: ["Twice as high is twice as large, so C doubles."] }, null],
      solution: ["C belongs to lid and floor. They are now twice as far apart, so the same charge makes twice the voltage. That is half the capacitance.", "L belongs to the wall and the room with the magnetic lines. The same current now fills twice the height with them, so there is twice the flux. That is twice the inductance.", "½ × 2 = 1. So L C is as before, and ω = 1/√(L C) is as well."],
      sense: "Stack two equal cans on top of each other and take out the metal between them. Both rang in the same rhythm, and the tall can still does.",
    },
    // You want to start the upright swing in a can with a small loop of wire. Where do you put it?
    "1wgtlbb": {
      idea: "where-the-fields-are", level: 2, options: [{ mistake: "fields-swapped" }, { mistake: "lines-slide-past" }, null],
      solution: ["A loop works with the magnetic field: its lines have to pass through it.", "In the upright swing these lines are flat circles around the axis. In the middle there are none, and toward the wall they are strong. So the loop belongs near the wall.", "A loop that lies flat is only touched by the flat circles along its edge. Standing upright, with its flat side facing along the circles, it lets them through."],
      sense: "With a straight wire it would be the other way around: in the middle, and upright along the electric field.",
    },
    // A cavity rings at 3 GHz with a Q of 15,000. After how many microseconds is its energy down to 37%?
    ps4by2: {
      idea: "ringing", level: 2,
      typed: [
        { value: 5, why: "You divided by f in the place of ω. Then you count Q as swings, but it counts radians, and each swing has 6.283 of them.", mistake: "swings-radians", work: ["15,000 ÷ (3 × 10⁹) = 5 × 10⁻⁶ s, or 5 microseconds"] },
        { value: 2387, why: "That is the number of full swings until then. Now find how long they take.", mistake: "stopped-early", work: ["15,000 ÷ 6.283 = 2,390 swings"] },
        { value: 1.257, why: "The fraction is turned over. A larger Q must make it ring longer, not shorter.", mistake: "upside-down", work: ["1.885 × 10¹⁰ ÷ 15,000 = 1.257 × 10⁶, or 1.257 million"] },
        { value: 1.592, why: "That is when the size of the swing is down to 37%. The energy goes with its square, so it gets there in half the time.", mistake: "neighbor-number", work: ["2 × 15,000 ÷ (1.885 × 10¹⁰) = 1.592 × 10⁻⁶ s, or 1.592 microseconds"] },
      ],
      solution: ["Q is the number of radians until 37% of the energy is left.", "ω = 6.283 × 3 × 10⁹ = 1.885 × 10¹⁰ radians in each second.", "So it takes 15,000 ÷ (1.885 × 10¹⁰) = 7.96 × 10⁻⁷ s.", "That is 0.796 microseconds, millionths of a second."],
      sense: "Less than a millionth of a second, and yet it has swung to and fro 2,390 times.",
    },
    // The lowest upright mode of a flat can is at 2 GHz. Where is the one with a ring of opposite field around the middle?
    "14kqxma": {
      idea: "other-patterns", level: 1,
      typed: [
        { value: 4, why: "You doubled the first note, as on a string. A can is round, and its zeros are at 2.405 and 5.520. The second is more than twice as far out.", mistake: "whole-multiples", work: ["2 × 2 = 4 GHz"] },
        { value: (2 * 2.405) / 5.52, why: "The fraction is turned over. The pattern with more wiggles needs a shorter wave, and so its note is higher.", mistake: "upside-down", work: ["2 × 2.405 ÷ 5.520 = 0.871 GHz"] },
        { value: 2.295, why: "That is how many times higher the note is. Now multiply it by the 2 GHz.", mistake: "stopped-early", work: ["5.520 ÷ 2.405 = 2.295"] },
        { value: (2 * 3.832) / 2.405, why: "3.832 is where the curve is level. That is the wall for the field that is up on one side and down on the other.", mistake: "neighbor-number", work: ["2 × 3.832 ÷ 2.405 = 3.19 GHz"] },
      ],
      solution: ["For the lowest upright mode the wall is at the first zero of the curve, x = 2.405.", "For the one with a ring it is at the second zero, x = 5.520. The can is the same, so ω a/c must be larger by just this factor.", "5.520 ÷ 2.405 = 2.295, and 2 × 2.295 = 4.59 GHz."],
      sense: "On a string the second note would be at 4 GHz. In a round can the outer parts have more room, so the zeros do not lie at even steps from the middle.",
    },
    // A can has a radius of 4 cm and a height of 10 cm. What is the frequency of the field that lies straight across?
    b0m9v9: {
      idea: "other-patterns", level: 2,
      typed: [
        { value: 3.695, why: "You added the two parts as plain numbers. The bends add up, and they go with the squares of the frequencies.", mistake: "adds-plain", work: ["2.195 + 1.5 = 3.695 GHz"] },
        { value: 2.195, why: "You left out the height. This field runs along floor and lid, and there it must be zero. So half a wave has to fit in between.", mistake: "stopped-early", work: ["8.78 ÷ 4 = 2.195 GHz"] },
        { value: 2.87, why: "That is the lowest upright field. The one straight across has another number, 8.78, and it also needs the height.", mistake: "neighbor-number", work: ["11.47 ÷ 4 = 2.87 GHz"] },
        { value: 7.07, why: "That is the sum of the squares. The root is still missing.", mistake: "stopped-early", work: ["4.82 + 2.25 = 7.07"] },
      ],
      solution: ["The flat pattern alone needs 8.78 ÷ 4 = 2.195 GHz.", "Half a wave between floor and lid alone needs 15 ÷ 10 = 1.5 GHz.", "The bends in the different directions add up, and they go with the squares: 4.82 + 2.25 = 7.07.", "The root of that is 2.66 GHz."],
      sense: "The can is 2.5 times as high as its radius. That is more than 2.03, so this field has the lowest note of all, below the 2.87 GHz of the upright one.",
    },
    // You build a copy of a can, twice as large in every direction. What happens to its notes?
    "1pcjs1y": {
      idea: "can-note", level: 1, options: [{ mistake: "forgot-the-wave" }, null, { mistake: "forgot-the-wave" }],
      solution: ["In the larger can every pattern is stretched by two, and it still fits the walls.", "So every wave is twice as long.", "Light has the same speed as before. With waves twice as long only half as many go by in a second. So every note is half as high."],
      sense: "It is the same with a drum or a flute: all notes go down by an octave together, and the sound keeps its character.",
    },
    // Why do microwave ovens have a turning plate?
    "8t49qt": {
      idea: "half-waves", level: 1, options: [{ mistake: "stream-not-pattern" }, null, { mistake: "stream-not-pattern" }],
      solution: ["The metal walls throw the waves back again and again, so they run in all directions at once.", "Waves that run to and fro add up to a standing pattern. In it there are places where the field swings strongly, and others where it hardly swings at all.", "The pattern stays where it is. So the food has to move through it."],
      sense: "Without the plate one half of a pizza can be hot and the other half cold, only a few centimeters away.",
    },
    // Melted spots in an oven are roughly half a wavelength apart. At 2.45 GHz the waves are 12.2 cm.
    "1wxtxij": {
      idea: "half-waves", level: 1,
      typed: [
        { value: 12.2, why: "That is the whole wave. Crest and trough both make heat, so there are two spots in each wave.", mistake: "half-or-whole" },
        { value: 3.05, why: "That is a quarter of a wave, from a hot spot to the cold place beside it.", mistake: "half-or-whole", work: ["12.2 ÷ 4 = 3.05 cm"] },
        { value: 24.4, why: "You doubled the wave in place of halving it.", mistake: "upside-down", work: ["12.2 × 2 = 24.4 cm"] },
      ],
      solution: ["The waves in the oven stand still as a pattern of loops, and each loop is half a wave long.", "In the middle of each loop the field swings most, and there the chocolate melts.", "So the spots are 12.2 ÷ 2 = 6.1 cm apart."],
      sense: "You can use it to measure the speed of light: 2 × 0.061 m × 2.45 × 10⁹ = 3 × 10⁸ m/s.",
    },
  },
};
