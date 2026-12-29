/** The coach for "From circuits to cavities". Read README.md in the folder above first. */
import { usable } from "../build";
import type { Random } from "../random";
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake, Value } from "../types";
import { num, PEOPLE, round } from "../write";

const { PI, abs, cos, hypot, max, min, sin, sqrt } = Math;

const mistakes: Mistake[] = [
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow in step",
    thinking: "Twice as much of one thing, so twice as much of the other. That works for prices, and for distances at a steady speed, so it's the natural first guess.",
    why: [
      "Follow the steps between the plates. At twice the frequency E changes twice as fast, so it makes twice as much B. But that B also changes twice as fast, so it takes away twice as much again, and two times two is four.",
      "With a square root you get less than you'd expect. Four times the inductance makes L C four times as large, but its square root only doubles. So the frequency drops to half, not to a quarter.",
    ],
    fix: "First find the power in the rule: a square, a square root, or one over something. Then work out the factor it changes by.",
    always: "Before you double anything, ask which power it goes with.",
  },
  {
    id: "swings-radians", habit: "units", name: "Mixed up full swings and radians",
    thinking: "Both of them count swinging, and people call both of them the frequency. So it's easy to put one number where the other belongs.",
    why: [
      "Walk once around a round table with a radius of 1 meter. You've gone around one time, but you've walked 6.28 meters. Radians work like those meters, so one full swing is 6.28 radians.",
      "That's why ω is more than six times as large as f. A can with a Q of 18,000 rings for 18,000 radians, but that's only about 3,000 full swings.",
    ],
    fix: "Check what the rule counts. ω, x = ω r/c and Q all go by radians, while hertz and gigahertz go by full swings.",
    always: "A full swing is 6.283 radians, so ask which one the rule means.",
  },
  {
    id: "ideal-part", habit: "limits", name: "Trusted the label on the part",
    thinking: "In the last lesson a coil was a coil and a capacitor was a capacitor. Each one had its own rule, and the rule always worked, so why would it stop working here?",
    why: [
      "Hold two spoons close together without letting them touch. There's a tiny capacitance between them, whatever you call them. The same goes for any two neighboring turns of a coil. Nobody put it there, and nobody can take it out.",
      "At low frequency hardly any current takes that shortcut. But as the frequency climbs, the shortcut's impedance falls while the coil's grows. In the end the shortcut is easier, and the coil acts like a capacitor.",
    ],
    fix: "Ask how high the frequency is. Far below the peak you can trust the label, but near it or above it you have to count the hidden part too.",
    always: "The label only holds far below the peak.",
  },
  {
    id: "forgot-the-wave", habit: "part", name: "Forgot to compare it with the wave",
    thinking: "You looked at the thing by itself, at its size or its shape. For a pot or a table that's all you'd ever need.",
    why: [
      "Rest your hand on the water of a pond. A long, slow wave lifts all of it at once, but short ripples have several crests under it at the same time. Your hand is the same, and only its size compared with the wave has changed.",
      "So a pair of plates 20 cm wide is a plain capacitor for a wave of 6 km, and something else entirely for a wave of 30 cm. And a can that's twice as large holds waves that are twice as long.",
    ],
    fix: "Work out the wavelength, which is 30 cm divided by the frequency in GHz. Then compare the thing with it.",
    always: "Don't ask how big it is. Ask how many wavelengths big.",
  },
  {
    id: "metal-rule", habit: "everyday", name: "Forgot what metal demands",
    thinking: "You can't see what a field does to metal. So it's easy to think that metal ruins every field near it, or that it's too thin and too lifeless to do anything.",
    why: [
      "Metal is full of electrons that are free to move. A field along the metal pushes them around, and they don't stop until that field is gone. At high frequency all of this happens in a skin much thinner than a hair, so even kitchen foil wrapped around a phone can cut it off.",
      "But if there's no field along the metal in the first place, nothing has to move. Then the metal can sit there and change nothing at all.",
    ],
    fix: "Ask just one question: is there an electric field along the surface? If there isn't, the metal has what it wants.",
    always: "Metal demands only one thing: no electric field along it.",
  },
  {
    id: "height-counts", habit: "everyday", name: "Let the height count too",
    thinking: "A big bell sounds lower than a small one, and a tall organ pipe sounds lower than a short one. So it seems that every length should matter, including the height.",
    why: [
      "In the lowest upright mode the field points straight from floor to lid, and it's the same at every height. So nothing has to fit between the floor and the lid. What has to fit is the distance from the center to the wall.",
      "The upright loop between the plates shows it too. A loop twice as high catches twice the flux, but then you divide by twice the height. So h cancels in every round.",
    ],
    fix: "Ask in which directions the field changes. Only the lengths in those directions affect the frequency.",
    always: "If the field is upright and the same at every height, only the radius counts.",
  },
  {
    id: "lost-l-and-c", habit: "names", name: "Lost sight of what makes L and C",
    thinking: "The lid, the floor and the wall are all one piece of metal, and L and C look like equals in 1/√(L C). So it's easy to lose track of which part makes which, and which way each one changes.",
    why: [
      "C is about how close the plates are. If you hold two sheets of metal close together, the opposite charges on them attract each other, and that makes room for more. Farther apart, they hold less charge per volt.",
      "L is about how much room the magnetic field has. A longer coil, a taller can or a wider loop holds more flux for the same current, and if you squeeze that room, L gets smaller.",
    ],
    fix: "Point at the two metal faces that hold the charge. They make C, and closer means more. Then point at the space the magnetic field fills. That makes L, and more room means more.",
    always: "Closer plates, more C. More room for the magnetic field, more L.",
  },
  {
    id: "lines-slide-past", habit: "direction", name: "Let the field lines slide past",
    thinking: "You were thinking about where the field is strong, and that's half of the job. The direction is easy to forget, because it seems a strong field should be strong for everything.",
    why: [
      "Hold a hoop in a stream so that the water runs through it. Now turn it a quarter circle. The water slides along it and nothing goes through, even though the stream is just as strong.",
      "A wire in an electric field is like that too. If it lies along the field, its charges get pushed from end to end. If it lies across the field, they're only pushed against the side of a thin wire, and they have nowhere to go.",
    ],
    fix: "First find the right place, then turn the thing. A loop needs the magnetic field to go through it, and a wire needs to lie along the electric field.",
    always: "Get the place right, then the direction: through the loop, along the wire.",
  },
  {
    id: "fields-swapped", habit: "picture", name: "Took one field for the other",
    thinking: "Electric and magnetic fields always come together, and in a light wave they're strong at the same places and the same moments. So you'd expect them to be strong together in the can too.",
    why: [
      "In the can they take turns, like the spring and the block in an oscillator. When the spring is stretched the most, the block stands still. When the block is fastest, the spring isn't stretched at all.",
      "They're separated in space too. A magnetic circle around the axis needs a changing electric field inside it, and close to the axis the circle is so tiny that it catches almost nothing. So at the center, where the electric field is strongest, the magnetic field is zero.",
    ],
    fix: "For the lowest upright mode, remember: electric at the center, magnetic toward the wall, and a quarter cycle apart in time.",
    always: "Electric at the center, magnetic near the wall, and never at their peaks together.",
  },
  {
    id: "whole-multiples", habit: "limits", name: "Expected whole multiples",
    thinking: "On a string everything comes out in whole numbers. One, two or three loops fit between the ends, and the frequencies are 1, 2 and 3 times the lowest. So you'd expect a can to do the same.",
    why: [
      "Pluck a guitar string and then hit a drum. The string has a clear note you can sing, but the drum gives more of a thud, because its higher frequencies aren't whole multiples of the lowest. That's how round things behave, and a can is round.",
      "On a string all the loops are the same length. In a round can the curve crosses zero at 2.405 and 5.520, and the second one isn't twice as far out as the first.",
    ],
    fix: "For round things use the numbers of the wavy curve: 1.841, 2.405, 3.832 and 5.520. The frequencies have the same ratios as these numbers.",
    always: "Strings count 1, 2, 3. Round cans get their numbers from the curve.",
  },
  {
    id: "adds-plain", habit: "adding", name: "Added two parts as plain numbers",
    thinking: "The pattern across the can takes so many GHz and the height takes so many more. So it seems that together they should take the sum.",
    why: [
      "Picture a hillside that rises 3 cm for every step you take east and 4 cm for every step north. A step straight up the slope doesn't lift you 7 cm, only 5, because the two directions are at right angles.",
      "A mode in the can bends in three directions, and the wave equation adds up the bends. Each bend goes as the square of the frequency, so it's the squares that add, and you take the square root at the end.",
    ],
    fix: "Square each part, add the squares, and take the square root.",
    always: "For directions at right angles: square, add, take the root.",
  },
  {
    id: "neighbor-number", habit: "names", name: "Took a neighbor of the right number",
    thinking: "A lot of things here sit close together and sound alike: radius and diameter, half a width and a whole one, 1.841 and 2.405. Your method can be fine and still end up with a neighbor of the number you wanted.",
    why: [
      "A can that's 10 cm across has a radius of 5 cm. If you put in 10 for the radius, you get the frequency of a can twice as wide, and that's only half as high.",
      "Each number of the curve belongs to its own pattern. At 1.841 the curve is steepest, at 2.405 it has its first zero, and at 3.832 its first low point. Each pattern puts its wall at one of these.",
    ],
    fix: "Write a name next to every number before you use it: radius or diameter, half width or full width, and which pattern.",
    always: "Give every number its full name before you use it.",
  },
  {
    id: "half-or-whole", habit: "reading", name: "Mixed up half a wave and a whole one",
    thinking: "A wavelength goes from crest to crest. So it seems that the hot spots in an oven should be a whole wavelength apart too.",
    why: [
      "Watch two people swing a jump rope in two loops. There's one still point in the middle, and one loop goes up while the other goes down. It takes both of them to make a whole wave.",
      "For the food it doesn't matter whether the field points up or down, because both heat it. So there's a hot spot in every loop, and a loop is half a wavelength long.",
    ],
    fix: "Count loops. From one hot spot to the next is one loop, which is half a wavelength.",
    always: "One loop is half a wave, and it takes two to make a whole one.",
  },
  {
    id: "stream-not-pattern", habit: "picture", name: "Thought of a stream, not a pattern",
    thinking: "A grill heats from one side, and you can stir the warm air in a room. So it's natural to think of microwaves as something that streams in from one place and spreads out.",
    why: [
      "But metal walls bounce the waves back, again and again. After a few billionths of a second they're running in all directions at once, and they add up to a standing pattern, like the loops on a plucked string. It stays where it is.",
      "You can see it for yourself. Take out the turntable and put in a flat dish of grated cheese. It melts in spots a few centimeters apart and stays cold in between, no matter which side it faces.",
    ],
    fix: "Picture a drum skin, with places that swing and places that never do. Then ask where the food is.",
    always: "Between metal walls, the waves make a pattern that stands still.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you do need it. But it's a number from halfway through, and after all that work it feels like the answer.",
    why: [
      "The name of the number often gives it away. The square root of L C is a time, so it can't be a frequency yet, and neither can the square of a frequency.",
      "Or the question asks for a percentage and you have 0.04 on your paper. It means the same thing, but it isn't yet what the question asked for.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Flipped the fraction",
    thinking: "You had the right numbers and the right idea, but they went into the fraction upside down. It happens easily with ratios, because both ways look equally good.",
    why: [
      "Try an extreme case. A can as big as a house has to ring slowly, because the wave has so far to go. If your formula gives a huge can a huge frequency, the fraction is upside down.",
      "The same test works for time. A larger Q means longer ringing, so if yours gets shorter, flip the fraction.",
    ],
    fix: "Before you trust a fraction, say it in words: if this gets bigger, does the answer get bigger or smaller?",
    always: "Make one number huge and see which way the answer goes.",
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
  spot: "You drive a coil, a capacitor or a wire faster and faster, and it stops doing what its label says. Or you're looking for the peak of the impedance.",
  teach: [
    "A building has two doors. The first is wide open in the morning and slowly closes during the day. The second starts as a crack and slowly opens. In the morning everybody uses the first door, and by evening everybody uses the second. Think of the time of day as the frequency, the first door as the wire of a coil, and the second as the tiny capacitance between its turns.",
    "Around noon something strange happens. The current through the wire is a quarter cycle late and the current across the gaps is a quarter cycle early, so they always run opposite ways. When they're the same size, the current just goes around in a ring, down through one and back up through the other. Hardly any has to come from outside. So it takes a lot of volts to push one ampere in, and that's the peak.",
    "Take 100 µH and 1 pF, so L C is 10⁻⁴ × 10⁻¹² = 10⁻¹⁶, and its square root is 10⁻⁸. Then ω is 10⁸, and f is 10⁸ ÷ 6.283, or 16 million swings per second. Below 16 MHz this thing is a coil, and above it, it's a capacitor, whatever the label says.",
  ],
  see: {
    demo: { plot: "realcoil" },
    guess: "The graph starts with 10 µH and 4 pF, and the peak is at 25.2 MHz. Where will it be with 40 µH, four times as much? At a quarter of that, at half, or almost where it was? Guess, then move the slider.",
    saw: "It moves to 12.6 MHz, half of what it was. Four times the inductance makes L C four times as large, and the frequency goes as one over the square root of that. So a bigger coil gives up sooner.",
  },
  plan: [
    "Ask which second part is hiding in this one, and whether it's in parallel or in series.",
    "Convert to henries and farads. 1 µH is 10⁻⁶ H and 1 pF is 10⁻¹² F.",
    "The peak is at ω = 1/√(L C). Divide ω by 6.283 to get hertz.",
    "Well below the peak, trust the label. Above it, the hidden part has taken over.",
  ],
  say: {
    ask: "In the last lesson, a coil and a capacitor let the current through easily at resonance. Why does a real coil block it at its own resonance?",
    points: ["In series they carry the same current, and their voltages cancel", "Here they're in parallel, with the same voltage", "Their currents run opposite ways, so they cancel outside", "A lot of volts and hardly any current means a huge impedance"],
    model: "It depends on how the two are connected. In series they carry the same current and their voltages cancel, so the current needs almost no voltage from outside. In a real coil the wire and the gaps between its turns are in parallel. They share the voltage, and this time it's the currents that cancel. The current runs around in a ring between them, and almost nothing flows in from outside, however hard I push. So the same frequency is the easiest one in series and the hardest one in parallel.",
  },
  step: "Why a peak this time?",
  before: { lesson: "ac-circuits", what: "the impedance of a coil and of a capacitor, and how each depends on the frequency" },
  make: (r, level): Made | null => (level === 1 ? realParts1(r) : level === 2 ? realParts2(r) : realParts3(r)),
};

/** The largest current through a coil and through a capacitor for a swing of 1 volt, from what the voltage does in a quarter of a cycle. */
const coilAmps = (L: number, f: number): number => area((t) => cos(2 * PI * f * t) / L, 0, 1 / (4 * f), 400);
const capAmps = (C: number, f: number): number => { const h = 1e-5 / f; return (C * (sin(2 * PI * f * h) - sin(-2 * PI * f * h))) / (2 * h); };

function realParts1(r: Random): Made | null {
  if (r.chance(0.45)) {
    const [thing, peakAt, coil] = r.pick([["A coil for a radio", pick(r, 8, 12, 16, 25), true], ["A small coil on a circuit board", pick(r, 40, 60, 90), true], ["A coil meant to keep noise out of a cable", pick(r, 5, 10, 20), true], ["A small capacitor with leads", pick(r, 30, 50, 80), false], ["A capacitor next to a computer chip", pick(r, 15, 20, 35), false]] as const), above = r.chance(0.6), f = above ? peakAt * pick(r, 2, 3, 4) : peakAt / pick(r, 4, 5, 10);
    const right = coil === above ? "capacitor" : "coil";
    const says = { coil: "Like a coil, so its impedance rises with the frequency", capacitor: "Like a capacitor, so its impedance falls with the frequency", both: "Like a resistor, because the coil and the capacitance cancel out" } as const;
    const label = coil ? "coil" : "capacitor", hidden = coil ? "the capacitance between its turns" : "the inductance of its leads";
    return {
      question: `${thing} resonates with ${hidden} at ${peakAt} MHz. How does it behave at ${num(f)} MHz?`,
      right: { text: says[right], value: right, why: above ? `${num(f)} MHz is above its resonance, so the hidden part has taken over.` : `${num(f)} MHz is far below its resonance, so it still does what its label says.` },
      wrong: [
        { text: says[label === right ? (coil ? "capacitor" : "coil") : label], value: label === right ? (coil ? "capacitor" : "coil") : label, why: above ? `That's what the label says. But at ${num(f)} MHz ${hidden} matters more.` : `${hidden[0].toUpperCase()}${hidden.slice(1)} is there, but this far below the resonance it hardly matters yet.`, mistake: above ? "ideal-part" : "upside-down" },
        { text: says.both, value: "both", why: `They only cancel right at the resonance, ${peakAt} MHz. ${above ? "Above it" : "Far below it"} one of the two wins.`, mistake: "ideal-part" },
      ],
      solution: coil ? ["The current has two ways through: around the wire, or straight across from turn to turn.", "As the frequency goes up, the wire gets harder and the shortcut gets easier. At the resonance they're equal.", above ? `At ${num(f)} MHz we're above it. The shortcut is easier now, so the coil acts like a capacitor.` : `At ${num(f)} MHz we're far below it. Nearly all the current goes through the wire, so it's still a coil.`] : ["Here the current has to go through the leads and then the plates, one after the other, and the leads have a little inductance.", "As the frequency goes up, the plates need fewer volts per ampere and the leads need more. At the resonance they're equal.", above ? `At ${num(f)} MHz we're above it. The leads need more volts than the plates, so the capacitor acts like a coil.` : `At ${num(f)} MHz we're far below it. The leads hardly matter, so it's still a capacitor.`],
      sense: "Engineers look up this resonance before they buy a part, because above it the label is no use.",
      // Small steps in time with real sizes: which of the two parts carries more current, or needs more voltage?
      proof: () => { const L = 1e-6, w0 = 2 * PI * peakAt * 1e6, C = 1 / (w0 * w0 * L), wire = coilAmps(L, f * 1e6), gap = capAmps(C, f * 1e6); return coil ? (wire > gap ? "coil" : "capacitor") : wire > gap ? "capacitor" : "coil"; },
    };
  }
  const f1 = pick(r, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50, 60, 80), k = pick(r, 4, 9, 16, 25), what = r.chance(0.6), larger = r.chance(0.7), q = sqrt(k), f2 = larger ? f1 / q : f1 * q;
  return asked(r, "MHz", "The peak is at ω = 1/√(L C). What happens to the square root?", {
    question: `The impedance of a coil peaks at ${f1} MHz. ${what ? `You wind another one with ${larger ? `${k} times` : `1/${k} of`} the inductance and the same capacitance between its turns` : `You wind another one with the same inductance, but the capacitance between its turns is ${larger ? `${k} times as large` : `only 1/${k} as large`}`}. Where is its peak?`,
    right: { value: f2, why: `L C is ${larger ? `${k} times as large` : `1/${k} as large`}, so its square root changes by a factor of ${q}, and the frequency is ${larger ? "divided" : "multiplied"} by ${q}.` },
    wrong: [
      { value: larger ? f1 / k : f1 * k, why: `You changed the frequency by a factor of ${k}. But it goes as one over the square root, and the root of ${k} is ${q}.`, mistake: "grows-evenly", work: [`${f1} ${larger ? "÷" : "×"} ${k} = ${num(larger ? f1 / k : f1 * k)} MHz`] },
      { value: larger ? f1 * q : f1 / q, why: `You have the right root, but it belongs under the fraction bar. ${larger ? "With more inductance or capacitance the swing gets slower" : "With less inductance or capacitance the swing gets faster"}.`, mistake: "upside-down", work: [`${f1} ${larger ? "×" : "÷"} ${q} = ${num(larger ? f1 * q : f1 / q)} MHz`] },
      { value: f1, why: what ? "You kept the old peak, but the inductance is one of the two things that set it." : "You kept the old peak, as if only the inductance on the label mattered. The capacitance between the turns matters just as much.", mistake: "ideal-part" },
    ],
    solution: ["The peak is at ω = 1/√(L C).", `L C becomes ${larger ? `${k} times as large` : `1/${k} as large`}, so its square root becomes ${larger ? times(q) : `1/${q}`} ${larger ? "as large" : "of what it was"}.`, `The frequency goes the opposite way: ${f1} ${larger ? "÷" : "×"} ${q} = ${num(f2)} MHz.`],
    sense: larger ? "A heavier weight on a softer spring swings more slowly too." : "A small coil with little capacitance stays a coil up to higher frequencies.",
    proof: () => (f1 * letGo(larger ? 1 / k : k)) / letGo(1),
  });
}

function realParts2(r: Random): Made | null {
  const L = pick(r, 1, 2, 5, 10, 20, 40, 50, 100, 200, 400), C = pick(r, 0.5, 1, 2, 3, 4, 5, 8, 10), LC = L * C * 1e-18, root = sqrt(LC), w = 1 / root, f = w / (2 * PI) / 1e6;
  if (f < 3 || f > 200) return null;
  const pF = C === 1 ? "1 pF" : `${num(C)} pF`, uH = L === 1 ? "1 µH" : `${L} µH`;
  const [story, end] = pick(r, [`A coil has an inductance of ${uH}, with ${pF} of capacitance between its turns`, "At what frequency does its impedance peak, in MHz?"], [`A choke in a radio transmitter has an inductance of ${uH}. Together, the gaps between its turns act like one capacitor of ${pF}`, "Up to about what frequency, in MHz, can you expect it to act like a coil?"], [`A coil of ${uH} sits on a circuit board. Its turns and its two ends make a capacitance of ${pF}`, "For the same voltage, at what frequency does the least current flow through it, in MHz?"]);
  return asked(r, "MHz", "f = 1/(2π √(L C)). 1 µH is 10⁻⁶ H and 1 pF is 10⁻¹² F.", {
    question: `${story}. ${end}`,
    right: { value: f, why: `√(L C) = ${num(root, 4)}, so f = 1 ÷ (6.283 × ${num(root, 4)}) = ${num(f)} million swings per second.` },
    wrong: [
      { value: 2 * PI * f, why: "That's ω, in millions of radians per second. A full swing is 6.283 radians, so there are fewer swings.", mistake: "swings-radians", work: [`1 ÷ ${under(root, 4)} = ${num(w)}`, `${num(w)} radians per second is ${num(w / 1e6)} million`] },
      { value: 2 * f, why: "You used 2/√(L C), which is the limit of the endless ladder in the last lesson. Here you have just one coil and one capacitor, so there's no 2.", mistake: "neighbor-number", work: [`2 ÷ (6.283 × ${num(root, 4)}) = ${num(2 * f * 1e6)}, or ${num(2 * f)} MHz`] },
      { value: f / 2, why: "You divided by 12.57, but the rule has 2π under the fraction bar, and that's 6.283.", mistake: "neighbor-number", work: [`${num(w, 4)} ÷ 12.57 = ${num(w / (4 * PI))}, or ${num(f / 2)} MHz`] },
      { value: f / (2 * PI), why: "You divided by 6.283 twice. Once is enough to get from radians to full swings.", mistake: "swings-radians", work: [`${num(w, 4)} ÷ 6.283 ÷ 6.283 = ${num(w / (4 * PI * PI))}, or ${num(f / (2 * PI))} MHz`] },
    ],
    solution: [`At the peak the coil and the capacitance between its turns have the same impedance: ω L = 1/(ω C). So ω = 1/√(L C).`, `L C = ${num(L * 1e-6)} × ${num(C * 1e-12)} = ${num(LC)}.`, `The square root of that is ${num(root, 4)}, so ω = 1 ÷ ${under(root, 4)} = ${num(w)} radians per second.`, `A full swing is 6.283 radians, so f = ${num(w)} ÷ 6.283 = ${num(f * 1e6)} swings per second, or ${num(f)} MHz.`],
    sense: f > 100 ? "That's as high as FM radio or higher, so you can trust this small coil for a long way." : f < 10 ? "That isn't even very high. A big coil with many turns gives up early." : "Well below this it's a coil, and above it, it's a capacitor.",
    // The frequency at which the wire and the gap carry the same current for the same voltage.
    proof: () => solve((x) => capAmps(C * 1e-12, x * 1e6) - coilAmps(L * 1e-6, x * 1e6), 0.1, 2000),
  });
}

function realParts3(r: Random): Made | null {
  if (r.chance(0.5)) {
    const X = pick(r, 60, 90, 120, 150, 180, 240, 300, 600, 900, 1200), [a, b] = pick(r, [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [4, 5], [3, 5]), u = a / b, f0 = b * pick(r, 5, 10, 15, 20), f = f0 * u, share = u * u, Z = X / (1 - share);
    return asked(r, "Ω", "Take 1 volt. How much current goes through the wire, and how much goes the other way through the gaps?", {
      question: `The impedance of a real coil peaks at ${num(f0)} MHz. At ${num(f)} MHz the inductance on its label would give an impedance of ${num(X)} Ω. How large is it really? Ignore the resistance of the wire.`,
      right: { value: Z, why: `The gaps carry ${num(share)} times the coil's current, the opposite way. So only ${num(1 - share)} of it comes from outside, and less current for the same volts means more impedance: ${num(X)} ÷ ${num(1 - share)} = ${num(Z)} Ω.` },
      wrong: [
        { value: X, why: "That's what the label promises. But the gaps between the turns carry current too, and it runs opposite to the current in the wire.", mistake: "ideal-part" },
        { value: X * (1 - share), why: "You took the share away from the ohms, but it has to come off the current. Less current for the same volts means more ohms.", mistake: "upside-down", work: [`${num(X)} × ${num(1 - share)} = ${num(X * (1 - share))} Ω`] },
        { value: X / (1 - u), why: `You compared the frequencies, ${a}/${b}, instead of their squares. As the frequency rises, the current in the gaps grows and the current in the wire shrinks, so their ratio goes as the square.`, mistake: "grows-evenly", work: [`${num(X)} ÷ (1 − ${num(u)}) = ${num(X / (1 - u))} Ω`] },
      ],
      solution: ["The wire and the gaps have the same voltage. For each volt the wire carries 1/(ω L), and the gaps carry ω C the other way.", `The ratio of the two is ω² L C. It's 1 at the peak and goes as the square of the frequency, so here it's (${a}/${b})² = ${num(share)}.`, `So only 1 − ${num(share)} = ${num(1 - share)} of the wire's current has to come from outside.`, `Less current for the same volts means more ohms: ${num(X)} ÷ ${num(1 - share)} = ${num(Z)} Ω.`],
      sense: `On the way up to the peak, a real coil always has more impedance than its label says. ${u > 0.7 ? "This close to the peak, it's a lot more." : "Farther below the peak, the difference gets small."}`,
      proof: () => { const F = f * 1e6, L = X / (2 * PI * F), C = 1 / ((2 * PI * f0 * 1e6) ** 2 * L); return 1 / (coilAmps(L, F) - capAmps(C, F)); },
    }, 1);
  }
  const [n, m] = pick(r, [2, 1], [3, 1], [3, 2], [4, 3], [5, 4], [5, 3], [4, 1], [5, 2]), f2 = m * pick(r, 2, 3, 4, 5, 6, 8), f1 = (f2 * n) / m, C2 = pick(r, 4, 5, 8, 9, 10, 12, 16, 18, 20, 24, 27, 30, 40, 45), q = (n / m) ** 2, C = C2 / (q - 1);
  if (C < 0.8 || C > 25) return null;
  return asked(r, "pF", "Square the ratio of the two frequencies, and you know how many times larger the capacitance got.", {
    question: `You want to know the hidden capacitance between the turns of a coil. By itself, the coil has its peak at ${num(f1)} MHz. Then you connect a small ${C2} pF capacitor across its two ends, and the peak drops to ${num(f2)} MHz. How large is the hidden capacitance, in pF?`,
    right: { value: C, why: `The frequency dropped by a factor of ${num(n / m)}, so the capacitance is now ${num(q)} times as large. The ${C2} pF you added must be ${num(q - 1)} times the hidden capacitance, which makes that ${num(C)} pF.` },
    wrong: [
      { value: C2 / (n / m - 1), why: `You let the capacitance grow by a factor of ${num(n / m)}, as much as the frequency dropped. But the frequency goes as one over the square root, so the capacitance grew by the square of that.`, mistake: "grows-evenly", work: [`${C2} ÷ (${n}/${m} − 1) = ${num(C2 / (n / m - 1))}`] },
      { value: C2 / q, why: `You divided by ${num(q)}, but that's how many times larger the total is, hidden and added together. The ${C2} pF you added is only ${num(q - 1)} times the hidden capacitance.`, mistake: "stopped-early", work: [`${C2} ÷ ${num(q)} = ${num(C2 / q)}`] },
      { value: C2, why: "That's what you added. The coil already had some of its own.", mistake: "ideal-part" },
      { value: C2 * (q - 1), why: `You multiplied by ${num(q - 1)}. But the ${C2} pF you added is already ${num(q - 1)} times the hidden capacitance, so you have to divide.`, mistake: "upside-down", work: [`${C2} × ${num(q - 1)} = ${num(C2 * (q - 1))}`] },
    ],
    solution: ["In parallel, capacitances add. So at first there's C, and afterward there's C plus what you added.", "The peak goes as 1/√(L C) and the coil hasn't changed, so the capacitance goes as one over the square of the frequency.", `(${num(f1)} ÷ ${num(f2)})² = ${num(q)}, so C + ${C2} is ${num(q)} times C.`, `That means ${num(q - 1)} times C is ${C2}, and C = ${C2} ÷ ${num(q - 1)} = ${num(C)} pF.`],
    sense: "You can't put a meter between the turns, because the capacitance is spread over all of them. But two frequencies tell you how large it is.",
    proof: () => { const L = 1e-5, need = (f: number) => solve((c) => capAmps(c * 1e-12, f * 1e6) - coilAmps(L, f * 1e6), 0.001, 1e6), both = need(f2), alone = need(f1); return (C2 * alone) / (both - alone); },
  });
}

// ---------------------------------------------------------------- 2. E makes B, and B makes E

const roundAndRound: Idea = {
  id: "round-and-round", name: "E makes B, and B works against E",
  spot: "You look between the plates of a capacitor at high frequency. How much weaker is E away from the center, how strong is B, or how large can the plates be?",
  teach: [
    "A big crowd stands on a round field and sways together. The people in the center set the rhythm, and everyone else follows the neighbor on the inside. If they sway slowly, the whole field moves as one. If they sway fast, the people farther out can't keep up, and they don't move as far. So it isn't the size of the field that matters, but how far the news gets during one sway.",
    "Between the plates, the fields carry the news. The changing E makes circles of B, and the changing B takes something away from E. Each of those two steps brings in one factor of the frequency and one of the distance. So the fraction that's missing goes as the square of both. It's x²/4, with x = ω r/c.",
    "You can picture x as the circumference of the circle at that distance, measured in wavelengths. At 200 MHz the wave is 150 cm long, and 10 cm from the center the circumference is 63 cm. So x is 0.42, and 0.42² ÷ 4 is about 4%.",
    "When x is near 1 or larger, one correction isn't enough, because we worked it out from a field that was too strong. So a bit comes back, x⁴/64, and then a little goes away again, x⁶/2304. Keep going, and the field falls to zero at x = 2.405 and then points the other way.",
  ],
  see: {
    demo: { plot: "canfield" },
    guess: "Leave the frequency at 1 GHz, with one correction. Where does this curve first cross zero, and where does the true one? Guess whether one correction takes away too much or too little. Then add corrections until the two curves agree out to 15 cm.",
    saw: "One correction takes away too much. Its curve crosses zero at 9.5 cm, and the true one at 11.5. The second correction gives something back and the third takes a little away. With four of them you can hardly tell the two curves apart out to 15 cm.",
  },
  plan: [
    "Find the wavelength: 30 cm ÷ the frequency in GHz, or 300 m ÷ the frequency in MHz.",
    "x = 6.283 × r ÷ wavelength. It's a plain number with no unit.",
    "For small x, the field is weaker by the fraction x²/4. The magnetic field, as c B, is x/2 of the field at the center.",
    "For x near 1 or larger, use the sum 1 − x²/4 + x⁴/64 − x⁶/2304.",
  ],
  say: {
    ask: "Why does the missing part of the field go as the square of the frequency, and not as the frequency itself?",
    points: ["It takes two steps to get from E back to E", "When E changes faster, it makes more B", "That B also changes faster, so it takes away more E", "Twice as much in each step is four times as much in all"],
    model: "Because the frequency comes in twice. First the electric field changes and makes a magnetic field. At twice the frequency it changes twice as fast, so I get twice as much magnetic field. Then that magnetic field changes and takes something away from the electric field. It's twice as strong, and it's also changing twice as fast, so it takes away four times as much. The distance comes in twice in the same way, once for each loop I go around.",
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
    if (field) return asked(r, "%", "Go once around the level circle. The first round gives half of x.", {
      question: `At some frequency, x = ω r/c is ${num(x)} at the edge of two round plates. How strong does the magnetic field get there, measured as c B, as a percentage of the electric field at the center? The first round is enough.`,
      right: { value: 50 * x, why: `c B is ω r/(2c) times the field at the center. That's x/2 = ${num(x / 2)}, or ${num(50 * x)}%.` },
      wrong: [
        { value: 100 * x, why: "You left out the 2. The circle's area is π r² and its circumference is 2π r, so when you divide, you get half of r.", mistake: "stopped-early", work: [`x = ${num(x)}, which is ${num(100 * x)}%`] },
        { value: share, why: "That's how much weaker the electric field is there. It takes a second round, from B back to E.", mistake: "fields-swapped", work: [`${num(x)}² ÷ 4 = ${num(share / 100)}, or ${num(share)}%`] },
        { value: x / 2, why: `${num(x / 2)} is the fraction. As a percentage, it's a hundred times that.`, mistake: "stopped-early", work: [`${num(x)} ÷ 2 = ${num(x / 2)}`] },
      ],
      solution: ["The changing E makes circles of B. Going once around at the distance r gives B = (r/2c²) × (how fast E changes).", "E never changes faster than ω E₀, so c B gets as large as ω r/(2c) times E₀.", `ω r/c is x = ${num(x)}, and half of it is ${num(x / 2)}, or ${num(50 * x)}%.`],
      sense: "In a light wave c B would be 100%. These plates are small compared with the wave, so it's less.",
      proof: () => 100 * area((s) => s, 0, x, 200) / x,
    });
    return asked(r, "%", "x²/4 is the fraction that's missing.", {
      question: `${pick(r, "At some frequency, the edge of two round plates has", "A certain place between two round plates has", "A capacitor is driven so fast that its edge has")} x = ω r/c = ${num(x)}. By what percent is the electric field weaker there than at the center? The first correction is enough.`,
      right: { value: share, why: `x²/4 = ${num(x * x)} ÷ 4 = ${num(share / 100)}, or ${num(share)}%.` },
      wrong: [
        { value: 400 * share / 100, why: "You left out the 4. It takes two sums to get from E back to E, and each one brings a 2.", mistake: "stopped-early", work: [`${num(x)}² = ${num(x * x)}, which is ${num(4 * share)}%`] },
        { value: 25 * x, why: "You divided x by 4 but didn't square it. The frequency and the distance both come in twice, once from E to B and once from B to E.", mistake: "grows-evenly", work: [`${num(x)} ÷ 4 = ${num(x / 4)}, or ${num(25 * x)}%`] },
        { value: 100 - share, why: "That's what is left of the field. The question asks how much is missing.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}`] },
        { value: share / 100, why: `${num(share / 100)} is the fraction. As a percentage, it's a hundred times that.`, mistake: "stopped-early", work: [`${num(x * x)} ÷ 4 = ${num(share / 100)}`] },
      ],
      solution: ["The first correction takes away the fraction x²/4 of the field at the center.", `x² = ${num(x)} × ${num(x)} = ${num(x * x)}, and a quarter of that is ${num(share / 100)}.`, `As a percentage, that's ${num(share)}%.`],
      sense: `The next correction would be x⁴/64 = ${num(x ** 4 / 64)}. That's too small to matter here.`,
      proof: () => 100 * firstCorrection(x),
    });
  }
  const p = pick(r, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 1), k = pick(r, 2, 3, 4, 5), what = r.pick(["f", "r"] as const), back = r.chance(0.3), right = back ? p : p * k * k, given = back ? p * k * k : p;
  if (right > 12 || given > 12) return null;
  const f = pick(r, 40, 50, 60, 80, 100), R = pick(r, 3, 4, 5, 8, 10);
  const text = what === "f" ? `At ${f * (back ? k : 1)} MHz the electric field at the edge of two round plates is ${num(given)}% weaker than at the center. About how much weaker is it at ${f * (back ? 1 : k)} MHz?` : `Between two round plates at high frequency, the electric field ${R * (back ? k : 1)} cm from the center is ${num(given)}% weaker than at the center. About how much weaker is it at ${R * (back ? 1 : k)} cm?`;
  return asked(r, "%", "E makes B, and B takes away from E. How many times does the frequency come in? And the distance?", {
    question: text,
    right: { value: right, why: `The missing part goes as the square of ω r/c. ${back ? partOf(k) : k === 2 ? "Twice" : `${k} times`} the ${what === "f" ? "frequency" : "distance"} gives ${back ? `1/${k * k} of` : `${k * k} times`} the effect.` },
    wrong: [
      { value: back ? given / k : given * k, why: `You changed it by a factor of ${k}. But the ${what === "f" ? "frequency" : "distance"} comes in twice: once when E makes B, and once more when B takes away from E.`, mistake: "grows-evenly", work: [`${num(given)} ${back ? "÷" : "×"} ${k} = ${num(back ? given / k : given * k)}%`] },
      { value: given, why: what === "f" ? "The plates are the same, but what matters is their size compared with the wave, and the wave has a different length now." : "The frequency is the same, but farther out the circle is longer and catches more of the changing field.", mistake: "forgot-the-wave" },
      { value: back ? given * k * k : given / (k * k), why: "You went the wrong way. The slower the swing and the smaller the circle, the more even the field is.", mistake: "upside-down", work: [`${num(given)} ${back ? "×" : "÷"} ${k * k} = ${num(back ? given * k * k : given / (k * k))}%`] },
    ],
    solution: ["One round goes from E to B and back to E.", `${what === "f" ? "A faster swing makes E change faster, which gives more B, and that B changes faster too." : "A wider circle catches more of the changing E, which gives more B, and the upright loop out to there is wider too."} So the effect goes as the square.`, `${k} × ${k} = ${k * k}, and ${num(given)} ${back ? "÷" : "×"} ${k * k} = ${num(right)}%.`],
    sense: "This works as long as the effect is small. After that the next corrections come in.",
    proof: () => (given * firstCorrection(back ? 0.2 / k : 0.2 * k)) / firstCorrection(0.2),
  });
}

function round2(r: Random): Made | null {
  if (r.chance(0.6)) {
    const [thing, R, f] = r.pick([["A machine that etches computer chips has two round plates", pick(r, 15, 20, 25), pick(r, 13.56, 27.12, 40, 60, 100)], ["A capacitor in a radio transmitter has round plates", pick(r, 4, 5, 6, 8, 10), pick(r, 80, 100, 150, 200, 250)], ["Two round metal plates face each other in a laboratory", pick(r, 5, 8, 10, 12, 15), pick(r, 50, 75, 100, 150)]] as const);
    const wave = 30000 / f, x = (2 * PI * R) / wave, share = 25 * x * x;
    if (x > 0.62 || share < 0.25) return null;
    return asked(r, "%", "First find the wavelength, 300 m ÷ the frequency in MHz. Then x = 6.283 × r ÷ wavelength.", {
      question: `${thing} with a radius of ${R} cm. They are driven at ${f} MHz. By what percent is the electric field weaker at the edge than at the center? The first correction is enough.`,
      right: { value: share, why: `The wave is ${num(wave)} cm long, so x = 6.283 × ${R} ÷ ${num(wave)} = ${num(x, 4)}, and x²/4 = ${num(share / 100)}, or ${num(share)}%.` },
      wrong: [
        { value: share / (4 * PI * PI), why: `You compared the radius with the wavelength and left out the 2π. x is the whole circumference, measured in wavelengths.`, mistake: "swings-radians", work: [`${R} ÷ ${num(wave)} = ${num(R / wave)}`, `${num(R / wave)}² ÷ 4 = ${num(share / (400 * PI * PI))}, or ${num(share / (4 * PI * PI))}%`] },
        { value: 25 * x, why: "You divided x by 4 but didn't square it. Frequency and distance both come in twice, once from E to B and once from B to E.", mistake: "grows-evenly", work: [`${num(x, 4)} ÷ 4 = ${num(x / 4)}, or ${num(25 * x)}%`] },
        { value: 4 * share, why: "You put in the diameter of the plates. Everything is measured from the center, so you need the radius.", mistake: "neighbor-number", work: [`6.283 × ${2 * R} ÷ ${num(wave)} = ${num(2 * x, 4)}`, `${num(2 * x, 4)}² ÷ 4 = ${num(share / 25)}, or ${num(4 * share)}%`] },
        { value: 100 * x, why: "That's x itself. The fraction that's missing is x²/4.", mistake: "stopped-early", work: [`x = ${num(x, 4)}, or ${num(100 * x)}%`] },
      ],
      solution: [`Light goes 300 m in a millionth of a second. At ${f} MHz the wavelength is 300 ÷ ${f} = ${num(wave / 100)} m, or ${num(wave)} cm.`, `x is the circumference in wavelengths: 6.283 × ${R} ÷ ${num(wave)} = ${num(x, 4)}.`, `The field at the edge is weaker by x²/4 = ${num(x, 4)}² ÷ 4 = ${num(share / 100)}.`, `That's ${num(share)}%.`],
      sense: `The next correction, x⁴/64, would be ${num(x ** 4 / 64)}. ${share > 5 ? "A machine that has to work evenly can't ignore a difference like that." : "So the first one is enough."}`,
      proof: () => 100 * firstCorrection((2 * PI * R * f * 1e6) / (C0 * 1e9)),
    });
  }
  const p = pick(r, 0.5, 1, 2, 4, 5), turn = r.chance(0.5), x = sqrt(0.04 * p), f = pick(r, 30, 50, 60, 100, 150, 200, 300), R = pick(r, 4, 5, 8, 10, 12, 15), rMax = (x * 30000) / (2 * PI * f), fMax = (x * 30000) / (2 * PI * R), right = turn ? rMax : fMax;
  if (turn ? rMax > 60 || rMax < 2 : fMax > 900) return null;
  return asked(r, turn ? "cm" : "MHz", `Solve x²/4 = ${num(p / 100)} for x. Then x is 6.283 × r ÷ wavelength.`, {
    question: turn ? `At ${f} MHz, you want the electric field between two round plates to be nearly even, no more than ${p}% weaker at the edge than at the center. How large can the radius of the plates be, in cm?` : `Two round plates have a radius of ${R} cm. Up to what frequency, in MHz, is the electric field at the edge no more than ${p}% weaker than at the center?`,
    right: { value: right, why: `x²/4 = ${num(p / 100)} gives x = ${num(x, 4)}. ${turn ? `The wave is ${num(30000 / f)} cm long, and r = ${num(x, 4)} × ${num(30000 / f)} ÷ 6.283 = ${num(rMax)} cm.` : `The wavelength has to be 6.283 × ${R} ÷ ${num(x, 4)} = ${num(30000 / fMax)} cm, which means ${num(fMax)} MHz.`}` },
    wrong: [
      { value: right * (p / 25 / x), why: "You didn't take the square root. The missing fraction goes as the square of x.", mistake: "stopped-early", work: [`4 × ${num(p / 100)} = ${num(p / 25)}`, turn ? `${num(p / 25)} × ${num(30000 / f)} ÷ 6.283 = ${num(right * (p / 25 / x))} cm` : `30,000 × ${num(p / 25)} ÷ (6.283 × ${R}) = ${num(right * (p / 25 / x))} MHz`] },
      { value: right / 2, why: "You left out the 4. The missing fraction is x²/4, so x² is four times that fraction.", mistake: "stopped-early", work: [`√${num(p / 100)} = ${num(x / 2, 4)}`, turn ? `${num(x / 2, 4)} × ${num(30000 / f)} ÷ 6.283 = ${num(right / 2)} cm` : `30,000 × ${num(x / 2, 4)} ÷ (6.283 × ${R}) = ${num(right / 2)} MHz`] },
      { value: right * 2 * PI, why: "You left out the 6.283. x is the circumference in wavelengths, not the radius in wavelengths.", mistake: "swings-radians", work: [turn ? `${num(x, 4)} × ${num(30000 / f)} = ${num(rMax * 2 * PI)} cm` : `30,000 × ${num(x, 4)} ÷ ${R} = ${num(fMax * 2 * PI)}`] },
      ...(turn ? [{ value: 2 * right, why: "That's the diameter of the plates. The question asks for the radius.", mistake: "neighbor-number", work: [`2 × ${num(rMax)} = ${num(2 * rMax)} cm`] }] : []),
    ],
    solution: [`The missing fraction is x²/4, and it can be up to ${num(p / 100)}. So x² = ${num(p / 25)}, and x = ${num(x, 4)}.`, "x is the circumference of the plates in wavelengths: x = 6.283 × r ÷ wavelength.", ...(turn ? [`At ${f} MHz the wavelength is 30,000 ÷ ${f} = ${num(30000 / f)} cm.`, `r = ${num(x, 4)} × ${num(30000 / f)} ÷ 6.283 = ${num(rMax)} cm.`] : [`So the wavelength has to be at least 6.283 × ${R} ÷ ${num(x, 4)} = ${num(30000 / fMax)} cm.`, `The frequency is 30,000 ÷ ${num(30000 / fMax)} = ${num(fMax)} MHz.`])],
    sense: turn ? "At half the frequency the plates could be twice as large. Only the product of the two matters." : "With plates half as large you could go twice as high. Only the product of the two matters.",
    proof: () => solve((q) => firstCorrection((2 * PI * (turn ? q * f : R * q) * 1e6) / (C0 * 1e9)) - p / 100, 0.1, 3000),
  });
}

function round3(r: Random): Made | null {
  if (r.chance(0.6)) {
    const x = r.int(10, 23) / 10, a = (x * x) / 4, b = x ** 4 / 64, c = x ** 6 / 2304, E = 1 - a + b - c, left = 100 * E;
    if (left < 6) return null;
    const R = pick(r, 6, 8, 10, 12, 15), f = (x * C0) / (2 * PI * R), given = r.chance(0.5);
    return asked(r, "%", "Work out x²/4, x⁴/64 and x⁶/2304. The signs alternate.", {
      question: `${given ? `At the edge of two round plates, x = ω r/c is ${num(x)}` : `Two round plates have a radius of ${R} cm. At ${num(f)} GHz the circumference is ${num(x)} wavelengths, so x = ω r/c is ${num(x)} at the edge`}. One correction isn't enough anymore. How strong is the electric field at the edge, as a percentage of the field at the center? Use three corrections.`,
      right: { value: left, why: `1 − ${num(a)} + ${num(b, 4)} − ${num(c, 4)} = ${num(E)}, or ${num(left)}%.` },
      wrong: [
        { value: 100 * (1 - a), why: "You stopped after the first correction. We work that one out from a field that's too strong, so it takes away too much.", mistake: "stopped-early", work: [`1 − ${num(a)} = ${num(1 - a)}, or ${num(100 * (1 - a))}%`] },
        { value: 100 * (1 - a - b - c), why: "You subtracted every correction. But each round takes two rates of change, and that flips the sign.", mistake: "upside-down", work: [`1 − ${num(a)} − ${num(b, 4)} − ${num(c, 4)} = ${num(1 - a - b - c)}, or ${num(100 * (1 - a - b - c))}%`] },
        { value: 100 * (1 - a + b), why: "Two corrections aren't quite enough here, because the third one still changes the result.", mistake: "stopped-early", work: [`1 − ${num(a)} + ${num(b, 4)} = ${num(1 - a + b)}, or ${num(100 * (1 - a + b))}%`] },
        { value: 100 * (1 - E), why: "That's how much is missing. The question asks how much is left.", mistake: "neighbor-number", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
      ].filter((w) => w.value > 0 && !same(w.value, left)),
      solution: ["Each round corrects the one before, and the signs alternate: 1 − x²/4 + x⁴/64 − x⁶/2304.", `x² = ${num(x * x)}, and a quarter of it is ${num(a)}.`, `x⁴ is the square of that, ${num(x ** 4)}, and divided by 64 it is ${num(b, 4)}.`, `x⁶ is ${num(x ** 6)}, and divided by 2304 it is ${num(c, 4)}.`, `1 − ${num(a)} + ${num(b, 4)} − ${num(c, 4)} = ${num(E)}, or ${num(left)}%.`],
      sense: `The next term, x⁸/147,456, is only ${num(x ** 8 / 147456)}. ${x > 1.9 ? "The wall of a can would stand just a little farther out, at x = 2.405." : "The field falls to zero at x = 2.405."}`,
      // One march outward that corrects both fields at every step. It misses the small terms of the sum that were left out.
      proof: () => 100 * (outward(x).E - x ** 8 / 147456 + x ** 10 / 14745600),
    });
  }
  const R = pick(r, 10, 15, 20, 25), f = pick(r, 27.12, 40, 60, 80, 100), n = pick(r, 1, 1.5, 2), wave = 30000 / f / n, x = (2 * PI * R) / wave, s = (x * x) / 4, slower = 100 * (1 - (1 - s) ** 2);
  if (s > 0.11 || s < 0.01) return null;
  return asked(r, "%", "First find how much weaker the field is. Then square what's left.", {
    question: `A machine etches a round disk between two plates at ${f} MHz. The speed of the etching goes as the square of the electric field. The edge of the disk is ${R} cm from the center. ${n === 1 ? "" : `In the glowing gas between the plates, waves run ${n} times slower than in empty space, so they're ${n} times shorter. `}By what percent is the etching slower at the edge than at the center? Use the first correction.`,
    right: { value: slower, why: `The wave is ${num(wave)} cm long, so x = ${num(x, 4)}, and the field is weaker by x²/4 = ${num(s)}. Then ${num(1 - s)}² = ${num((1 - s) ** 2)}, so the etching is ${num(slower)}% slower.` },
    wrong: [
      { value: 100 * s, why: "That's how much weaker the field is. The etching goes as its square, so it drops by about twice as much.", mistake: "stopped-early", work: [`${num(x, 4)}² ÷ 4 = ${num(s)}, or ${num(100 * s)}%`] },
      { value: 100 * (1 - s) ** 2, why: "That's how fast it still goes at the edge. The question asks how much slower it is.", mistake: "neighbor-number", work: [`${num(1 - s)}² = ${num((1 - s) ** 2)}, or ${num(100 * (1 - s) ** 2)}%`] },
      ...(n > 1 ? [{ value: 100 * (1 - (1 - s / (n * n)) ** 2), why: "You used the wavelength in empty space. It's shorter in the gas, and what matters is how many waves fit.", mistake: "forgot-the-wave", work: [`30,000 ÷ ${f} = ${num(30000 / f, 4)} cm`, `6.283 × ${R} ÷ ${num(30000 / f, 4)} = ${num(x / n, 4)}`, `1 − (1 − ${num(x / n, 4)}² ÷ 4)² = ${num(1 - (1 - s / (n * n)) ** 2)}, or ${num(100 * (1 - (1 - s / (n * n)) ** 2))}%`] }] : []),
      { value: 100 * (1 - (1 - x / 4) ** 2), why: "You divided x by 4 but didn't square it. Frequency and distance both come in twice.", mistake: "grows-evenly", work: [`${num(x, 4)} ÷ 4 = ${num(x / 4)}`, `1 − (1 − ${num(x / 4)})² = ${num(1 - (1 - x / 4) ** 2)}, or ${num(100 * (1 - (1 - x / 4) ** 2))}%`] },
    ],
    solution: [`In empty space the wavelength is 30,000 ÷ ${f} = ${num(30000 / f)} cm.${n === 1 ? "" : ` In the gas it's ${n} times shorter: ${num(wave)} cm.`}`, `x = 6.283 × ${R} ÷ ${num(wave)} = ${num(x, 4)}.`, `The field at the edge is weaker by ${num(x, 4)}² ÷ 4 = ${num(s)}. So ${num(1 - s)} of it is left.`, `Square that and you get ${num((1 - s) ** 2)}, so the etching is ${num(slower)}% slower.`],
    sense: "That's why chip makers don't like high frequencies for large disks, even though the etching would go faster.",
    proof: () => { const e = 1 - firstCorrection(((2 * PI * R * f * 1e6) / (C0 * 1e9)) * n); return 100 * (1 + e) * (1 - e); },
  });
}

// ---------------------------------------------------------------- 3. The wall at the zero

const canNote: Idea = {
  id: "can-note", name: "The wall at the zero sets the note",
  spot: "A round metal can rings with an upright field. You want its lowest frequency, its size, or what happens when it gets bigger or you fill it.",
  teach: [
    "Swing a jump rope in two loops, so that one point in the middle stands still. Now let a friend grab the rope at exactly that point. Nothing happens. The rope goes on swinging, because a point that isn't moving doesn't mind being held. If your friend grabs it anywhere else, the swing is ruined.",
    "A metal wall does to a field what the hand does to the rope. It holds the field along its surface at zero. If the field is zero there anyway, nothing changes. Between two round plates that's true on a circle all the way around, at x = 2.405. A wall there closes the can, and the fields inside go on without any wires.",
    "So the size of the can and the length of the wave are tied together: the circumference has to be 2.405 wavelengths. A can with a radius of 10 cm has a circumference of 62.8 cm, so the wavelength is 26.1 cm. Light goes 30 cm in a billionth of a second, so the frequency is 30 ÷ 26.1 = 1.15 GHz. In short, f is 11.5 divided by the radius in centimeters.",
    "The height isn't in there. The field is upright and the same from floor to lid, so nothing has to fit in that direction.",
  ],
  see: {
    demo: { plot: "canmodes" },
    guess: "Look at the line for the upright field that's strongest at the center. Now go to the right, which makes the can taller. Will the line fall? Then double the radius from 5 to 10 cm. How far will it fall now?",
    saw: "Going to the right, the line stays level, because the height doesn't matter for this pattern. With twice the radius it drops from 2.3 to 1.15 GHz, half of what it was. The two lines that fall with the height belong to other patterns.",
  },
  plan: [
    "Is the field upright and the same from floor to lid? Then forget the height.",
    "Find the radius in centimeters. It's half of the diameter.",
    "f in GHz = 11.5 ÷ radius. To find the size, use radius = 11.5 ÷ f.",
    "If the can is filled and waves run slower inside, the frequency drops by the same factor.",
  ],
  say: {
    ask: "How can you take away the wires, close the capacitor off with a metal wall, and still have the same fields inside?",
    points: ["At a certain distance the electric field is always zero", "Metal only requires zero electric field along it", "So a wall there changes nothing", "E makes B and B makes E, so inside they keep each other going"],
    model: "At a certain distance from the center, the electric field is zero all the time. That's all metal asks for, no electric field along its surface. So if I put a wall exactly there, it has nothing to change, and the fields inside go on as before. They don't need the wires either, because the changing electric field makes the magnetic one, and the changing magnetic field makes the electric one again. So the closed can goes on ringing by itself.",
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
    return asked(r, "GHz", "Divide 11.5 by the radius in centimeters.", {
      question: `${thing} ${across ? `is ${2 * a} cm wide` : `has a radius of ${a} cm`}. What is the frequency of its lowest upright mode, in GHz?`,
      right: { value: f, why: `${across ? `The radius is ${a} cm, and ` : ""}11.5 ÷ ${a} = ${num(f)} GHz.` },
      wrong: [
        across ? { value: f / 2, why: "You put in the diameter. The rule measures from the center to the wall, so it needs the radius, which is half of that.", mistake: "neighbor-number", work: [`11.5 ÷ ${2 * a} = ${num(f / 2)} GHz`] } : { value: f * 2, why: "You halved the radius, but it's already the distance from the center to the wall.", mistake: "neighbor-number", work: [`11.5 ÷ ${num(a / 2)} = ${num(f * 2)} GHz`] },
        { value: a / 11.5, why: "Your fraction is upside down. That way, a huge can would have the highest frequency.", mistake: "upside-down", work: [`${a} ÷ 11.5 = ${num(a / 11.5)}`] },
        { value: 2.405 * 30 / a, why: "That's ω, in billions of radians per second. Divide by 6.283 to get full swings.", mistake: "swings-radians", work: [`2.405 × 30 ÷ ${a} = ${num((2.405 * 30) / a)}`] },
      ],
      solution: [...(across ? [`We measure from the center, so take the radius: ${2 * a} ÷ 2 = ${a} cm.`] : ["The wall has to stand where the electric field is zero: ω a/c = 2.405."]), `In GHz and centimeters, that means f = 11.5 ÷ radius.`, `11.5 ÷ ${a} = ${num(f)} GHz.`],
      sense: `The wave is then 30 ÷ ${num(f, 4)} = ${num(30 / f)} cm long, a little more than the can is wide.`,
      proof: () => lowest(a),
    });
  }
  const f1 = pick(r, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.4, 3, 6), k = pick(r, 2, 3, 4, 5), larger = r.chance(0.6), kind = r.int(0, 2), f2 = kind === 1 ? f1 : larger ? f1 / k : f1 * k;
  const change = [`${larger ? `${times(k)} as large` : `1/${k} as large`} in every direction`, `${larger ? `${times(k)} as high` : `only 1/${k} as high`}, with the same radius`, `${larger ? `${times(k)} as wide` : `only 1/${k} as wide`}, with the same height`][kind];
  const other = kind === 1 ? (larger ? f1 / k : f1 * k) : f1;
  return asked(r, "GHz", "In which direction does the upright field change, and in which is it the same everywhere?", {
    question: `The lowest upright mode of a round can is at ${num(f1)} GHz. You build another can that is ${change}. What is the frequency of its lowest upright mode?`,
    right: { value: f2, why: kind === 1 ? "The upright field is the same from floor to lid, so the height doesn't matter." : `Only the radius matters, and it's ${larger ? `${times(k)} as large` : `1/${k} of the old one`}. The waves ${larger ? "get longer" : "get shorter"} by the same factor.` },
    wrong: [
      kind === 1 ? { value: other, why: "You let the height count. But the field is upright and the same at every height, so nothing has to fit between floor and lid.", mistake: "height-counts", work: [`${num(f1)} ${larger ? "÷" : "×"} ${k} = ${num(other)} GHz`] } : { value: other, why: "You kept the same frequency because it's the same kind of can. But the wave that fits into it has a different length now.", mistake: "forgot-the-wave" },
      { value: larger ? f1 / (k * k) : f1 * k * k, why: "You let the size count twice. The wavelength goes as the radius, not as its square.", mistake: "grows-evenly", work: [`${num(f1)} ${larger ? "÷" : "×"} ${k * k} = ${num(larger ? f1 / (k * k) : f1 * k * k)} GHz`] },
      { value: larger ? f1 * k : f1 / k, why: `${larger ? "A larger can swings more slowly, not faster" : "A smaller can swings faster, not more slowly"}.`, mistake: "upside-down", work: [`${num(f1)} ${larger ? "×" : "÷"} ${k} = ${num(larger ? f1 * k : f1 / k)} GHz`] },
    ],
    solution: ["The upright field falls off from the center and has to be zero at the wall. From floor to lid it's the same everywhere.", kind === 1 ? "So only the radius counts, and that hasn't changed." : `So only the radius counts. It's ${larger ? `${times(k)} as large` : `1/${k} of the old one`}, and the wavelength changes by the same factor.`, kind === 1 ? `The frequency stays at ${num(f1)} GHz.` : `Light keeps its speed, so ${larger ? "longer" : "shorter"} waves mean a ${larger ? "lower" : "higher"} frequency: ${num(f1)} ${larger ? "÷" : "×"} ${k} = ${num(f2)} GHz.`],
    sense: kind === 1 ? "Think of the coil and the capacitor. A taller can has less capacitance but more inductance, by the same factor." : "It's the same with drums. One that's twice as wide sounds an octave lower.",
    proof: () => { const a = (firstZero() * C0) / (2 * PI * f1); return lowest(kind === 1 ? a : larger ? a * k : a / k); },
  });
}

function note2(r: Random): Made | null {
  if (r.chance(0.55)) {
    const [thing, mhz] = r.pick([["A cavity for an electron storage ring has to ring", pick(r, 352, 500)], ["A cavity that pushes particles along in an accelerator has to ring", pick(r, 650, 805, 1300)], ["A laboratory needs a round cavity that rings", pick(r, 900, 1420, 2450, 3000)], ["A round cavity for a radar set has to ring", pick(r, 2800, 5600, 9400)]] as const), a = 11500 / mhz, h = Number((a * pick(r, 0.5, 0.8, 1, 1.2, 1.5)).toPrecision(2));
    return asked(r, "cm", "Solve the rule for the radius: 11.5 ÷ frequency in GHz. Then check what the question asks for.", {
      question: `${thing} at ${num(mhz)} MHz in its lowest upright mode. It will be ${num(h)} cm high. How wide does it have to be inside, from wall to wall, in cm?`,
      right: { value: 2 * a, why: `${num(mhz)} MHz is ${num(mhz / 1000)} GHz. The radius is 11.5 ÷ ${num(mhz / 1000)} = ${num(a)} cm, so the cavity is ${num(2 * a)} cm wide.` },
      wrong: [
        { value: a, why: "That's the radius, from the center to the wall. The question asks for the full width.", mistake: "neighbor-number", work: [`11.5 ÷ ${num(mhz / 1000)} = ${num(a)} cm`] },
        { value: 30000 / mhz, why: "You made the cavity one wavelength wide. But in a round can the curve reaches zero at x = 2.405, and that makes the can a bit narrower than a wavelength.", mistake: "whole-multiples", work: [`30 ÷ ${num(mhz / 1000)} = ${num(30000 / mhz)} cm`] },
        { value: (23 * mhz) / 1000, why: "You multiplied. But a high frequency needs a small cavity, so you have to divide by the frequency.", mistake: "upside-down", work: [`2 × 11.5 × ${num(mhz / 1000)} = ${num((23 * mhz) / 1000)}`] },
        { value: 15000 / mhz, why: "You made the cavity half a wavelength wide, like a string with fixed ends. A round can has a different curve, and it needs more room.", mistake: "whole-multiples", work: [`15 ÷ ${num(mhz / 1000)} = ${num(15000 / mhz)} cm`] },
      ],
      solution: ["The field is upright, so forget the height.", `${num(mhz)} MHz is ${num(mhz / 1000)} GHz.`, `Since f = 11.5 ÷ radius, the radius is 11.5 ÷ ${num(mhz / 1000)} = ${num(a)} cm.`, `From wall to wall, that's 2 × ${num(a)} = ${num(2 * a)} cm.`],
      sense: `The wavelength is ${num(30000 / mhz)} cm. A cavity is always about as large as the wave inside it.`,
      proof: () => 2 * solve((x) => lowest(x) - mhz / 1000, 0.1, 100),
    });
  }
  const y = pick(r, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75), a = pick(r, 4, 5, 8, 10, 12, 20), x = 2.405 * y, s1 = (x * x) / 4, s2 = x ** 4 / 64, s3 = x ** 6 / 2304, E = 1 - s1 + s2 - s3, left = 100 * E;
  return asked(r, "%", "At the wall x is 2.405. How large is it here? Then use the sum 1 − x²/4 + x⁴/64 − x⁶/2304.", {
    question: `A round can with a radius of ${a} cm rings in its lowest upright mode. How strong is the electric field ${num(a * y)} cm from the center, as a percentage of the field at the center?`,
    right: { value: left, why: `Here x = 2.405 × ${num(a * y)} ÷ ${a} = ${num(x)}, and the sum gives 1 − ${num(s1)} + ${num(s2)} − ${num(s3)} = ${num(E)}.` },
    wrong: [
      { value: 100 * (1 - y), why: "You let the field fall evenly from the center to the wall. But the curve is level at the center and only gets steep farther out.", mistake: "grows-evenly", work: [`1 − ${num(a * y)}/${a} = ${num(1 - y)}, or ${num(100 * (1 - y))}%`] },
      { value: 100 * (1 - s1), why: "One correction isn't enough here. It takes away too much.", mistake: "stopped-early", work: [`1 − ${num(s1)} = ${num(1 - s1)}, or ${num(100 * (1 - s1))}%`] },
      { value: 100 * (1 - (y * y) / 4), why: "You used the fraction of the radius as x. But at the wall x is 2.405, not 1.", mistake: "neighbor-number", work: [`1 − ${num(y)}² ÷ 4 = ${num(1 - (y * y) / 4)}, or ${num(100 * (1 - (y * y) / 4))}%`] },
    ].filter((w) => !same(w.value, left)),
    solution: ["It's the same curve as between the plates, with its zero at the wall. So x is 2.405 there, and it grows evenly with the distance from the center.", `At ${num(a * y)} cm it's 2.405 × ${num(a * y)} ÷ ${a} = ${num(x)}.`, `Now work out the terms: x²/4 = ${num(s1)}, x⁴/64 = ${num(s2)}, x⁶/2304 = ${num(s3)}.`, `1 − ${num(s1)} + ${num(s2)} − ${num(s3)} = ${num(E)}, or ${num(left)}%.`],
    sense: "The size of the can doesn't matter here, only how far along you are on the way to the wall.",
    proof: () => 100 * outward(firstZero() * y).E,
  });
}

function note3(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const a = pick(r, 2, 3, 4, 5, 6, 8, 10, 12), [stuff, n] = pick(r, ["oil", 1.5], ["a plastic", 1.45], ["a ceramic", 3], ["paraffin", 1.5], ["a ceramic", 6], ["a plastic foam", 1.1]), f = 11.5 / a / n, h = pick(r, 2, 3, 5, 10);
    return asked(r, "GHz", "The wave that fits has the same length as before. If it runs slower, what happens to the frequency?", {
      question: `A round can with a radius of ${a} cm and a height of ${h} cm is filled with ${stuff}, where waves run ${n} times slower than in empty space. What is the frequency of its lowest upright mode, in GHz?`,
      right: { value: f, why: `Empty, it would ring at 11.5 ÷ ${a} = ${num(11.5 / a)} GHz. The same wave fits, but it runs ${n} times slower, so the frequency is ${n} times lower.` },
      wrong: [
        { value: 11.5 / a, why: "That's the empty can. The filling doesn't change the length of the wave that fits, but it does slow the wave down.", mistake: "stopped-early", work: [`11.5 ÷ ${a} = ${num(11.5 / a)} GHz`] },
        { value: (11.5 / a) * n, why: "You went the wrong way. Slower waves make fewer swings per second.", mistake: "upside-down", work: [`${num(11.5 / a)} × ${n} = ${num((11.5 / a) * n)} GHz`] },
        { value: 11.5 / a / (n * n), why: "You divided twice. The capacitance does grow as the square of this number, but the frequency goes as one over its square root.", mistake: "grows-evenly", work: [`${num(11.5 / a)} ÷ ${num(n * n)} = ${num(11.5 / a / (n * n))} GHz`] },
      ],
      solution: ["The field still has to be zero at the wall, so the pattern has the same shape and the wave has the same length as before.", `In empty space, that means 11.5 ÷ ${a} = ${num(11.5 / a)} GHz. The height doesn't matter.`, `In ${stuff.replace(/^a /, "the ")} the wave runs ${n} times slower, so there are ${n} times fewer swings per second.`, `${num(11.5 / a)} ÷ ${n} = ${num(f)} GHz.`],
      sense: "Cell towers use small ceramic blocks this way. A wave that runs slowly fits into a small part.",
      proof: () => solve((g) => outward((2 * PI * a * g * n) / C0, 1500).E * -1, (0.8 * 11.5) / a / n, (1.3 * 11.5) / a / n),
    });
  }
  if (kind === 1) {
    const [metal, per] = pick(r, ["copper", 17], ["aluminum", 23], ["brass", 19]), warm = pick(r, 2, 5, 10, 15, 20), f = pick(r, 0.5, 1.3, 2.3, 3, 5, 9.4), shift = f * 1e6 * per * 1e-6 * warm, both = f * 1e6 * 3 * per * 1e-6 * warm;
    return asked(r, "kHz", "By what fraction does the radius grow? The frequency changes by the same fraction.", {
      question: `A round ${metal} cavity rings at ${num(f)} GHz. Then it gets ${warm} degrees warmer, and for each degree every length in it grows by ${per} millionths. By how many kHz does the frequency drop?`,
      right: { value: shift, why: `The radius grows by ${warm} × ${per} = ${warm * per} millionths, and the frequency drops by the same fraction: ${num(f)} GHz × ${warm * per} millionths = ${num(shift)} kHz.` },
      wrong: [
        { value: both, why: "You counted the length, the width and the height. For the upright field only the radius matters.", mistake: "height-counts", work: [`3 × ${warm * per} = ${num(3 * warm * per)} millionths`, `${num(f * 1e6)} kHz × ${num(3 * warm * per * 1e-6)} = ${num(both)} kHz`] },
        { value: shift / warm, why: `That's for one degree, but it got ${warm} degrees warmer.`, mistake: "stopped-early", work: [`${num(f * 1e6)} kHz × ${per} millionths = ${num(shift / warm)} kHz`] },
        { value: shift / 2, why: "You let the frequency go as the square root of the radius. It goes as one over the radius itself.", mistake: "grows-evenly", work: [`${num(shift)} ÷ 2 = ${num(shift / 2)} kHz`] },
      ],
      solution: [`Every length grows by the same fraction: ${warm} × ${per} = ${warm * per} millionths.`, "The frequency goes as one over the radius. For a change this small, it drops by the same fraction that the radius grows.", `${num(f)} GHz is ${num(f * 1e6)} kHz.`, `${num(f * 1e6)} × ${num(warm * per * 1e-6)} = ${num(shift)} kHz.`],
      sense: `The peak of a cavity with a Q of 18,000 would be about ${num((f * 1e6) / 18000)} kHz wide. ${shift > (f * 1e6) / 18000 ? "So the frequency moves right off its peak. That's why such cavities are kept at a steady temperature." : "So the frequency only moves by part of that width. In an accelerator even that is too much, and the temperature is kept steady."}`,
      proof: () => { const a = (firstZero() * C0) / (2 * PI * f); return (lowest(a) - lowest(a * (1 + per * 1e-6 * warm))) * 1e6; },
    });
  }
  const a = pick(r, 2, 3, 4, 5, 6, 8, 10), k = pick(r, 1.5, 2, 2.5, 3), f = 11.5 / a, b = a * k, wide = r.chance(0.5), x = 2.405 / k, E = outward(x, 400).E;
  return asked(r, "GHz", "Look at the curve between the plates. Where is its first zero, and where is the wall?", {
    question: `Between two very wide round plates, the electric field is strongest at the center and first reaches zero ${a} cm out. You want to put a round metal wall ${num(b)} cm from the center, and that's where the first zero should be. ${wide ? "The distance between the plates stays the same. " : ""}What frequency do you need, in GHz?`,
    right: { value: f / k, why: `Now the first zero has to be ${num(b)} cm out. So f = 11.5 ÷ ${num(b)} = ${num(f / k)} GHz.` },
    wrong: [
      { value: f, why: `That's the frequency you have now, with the zero at ${a} cm instead of ${num(b)} cm. At the wall the field wouldn't be zero, and metal doesn't allow that.`, mistake: "metal-rule", work: [`11.5 ÷ ${a} = ${num(f)} GHz`] },
      { value: f * k, why: "You went the wrong way. To move the zero farther out you need a longer wave, and that means a lower frequency.", mistake: "upside-down", work: [`${num(f)} × ${num(k)} = ${num(f * k)} GHz`] },
      { value: 11.5 / (b - a), why: `You measured from the old zero to the wall. But the curve starts at the center, where x is zero.`, mistake: "neighbor-number", work: [`${num(b)} − ${a} = ${num(b - a)} cm`, `11.5 ÷ ${num(b - a)} = ${num(11.5 / (b - a))} GHz`] },
    ],
    solution: ["The field between the plates depends only on x = ω r/c, and its first zero is at x = 2.405.", `To get that zero ${num(b)} cm from the center, the frequency has to be 11.5 ÷ ${num(b)} = ${num(f / k)} GHz.`, "Then the wall stands where there's no field along it. It changes nothing, and you can throw away everything outside."],
    sense: `At the old frequency of ${num(f)} GHz, the field was already zero ${a} cm out. At the new one it's still ${num(100 * E)}% as strong there as at the center.`,
    proof: () => solve((g) => -outward((2 * PI * b * g) / C0, 1500).E, (0.7 * f) / k, (1.4 * f) / k),
  });
}

// ---------------------------------------------------------------- 4. It is still a coil and a capacitor

const stillCircuit: Idea = {
  id: "still-a-circuit", name: "The capacitor and the coil in a can",
  spot: "Something about a cavity changes: a gap gets narrower, a wall moves, or loops are added. You want to know what that does to C, to L and to the frequency.",
  teach: [
    "Slosh a half-full bottle of water back and forth and you'll feel it has a rhythm of its own. It depends on how much there is to move and how strongly it gets pushed back. Everything that swings has those two things. In the can they're easy to point at, even though it's all one piece of metal.",
    "The lid and the floor face each other and hold the charge, so they're the capacitor. Bring them closer, and the opposite charges attract each other and make room for more. So half the distance means twice the capacitance, and so does twice the area.",
    "The current runs down the wall, and the magnetic field it makes fills the space inside. That's the coil. More room for the field means more flux for the same current, and that's more inductance. Two loops side by side share the job. At the same voltage each one gets its own change of current, so together they act like a coil with half the inductance.",
    "After that there's one rule for the frequency, f = 1/(2π √(L C)). If C becomes four times as large, the square root doubles and the frequency drops to half.",
  ],
  see: {
    demo: { plot: "impedance" },
    guess: "Let this circuit stand for a can, with the wall as the coil and the lid and floor as the capacitor. The two cancel at 398 Hz, and that's its resonance. Now make the can twice as tall: half the capacitance, 10 µF, and twice the inductance, 16 mH. Then go back and make it twice as wide instead: four times the capacitance, 80 µF, and still 8 mH. Guess both frequencies first.",
    saw: "With 10 µF and 16 mH it's still 398 Hz, because half times two is one. With 80 µF and 8 mH it's 199 Hz: L C is four times as large, so the frequency is half. A can does exactly the same with its height and radius, only millions of times faster.",
  },
  plan: [
    "Point at the two faces that hold the charge. Did they get closer, or larger? Then C goes up.",
    "Point at the space the magnetic field fills. Did it get larger? Then L goes up. Loops side by side make L smaller.",
    "Multiply the two changes to get the change in L C.",
    "The frequency goes as one over the square root of that.",
  ],
  say: {
    ask: "You tune a klystron with a screw that pushes the lid of its cavity a little closer to the floor in the middle. Why does the frequency drop?",
    points: ["The electric field is strong in the middle, so there the lid and floor are the capacitor", "Faces that are closer hold more charge per volt", "The magnetic field is mostly near the wall, and its room hardly changes", "More C with the same L makes a slower swing"],
    model: "In the middle of the can the lid and the floor work as a capacitor, and that's where the electric field is strongest. If I push them closer together, they hold more charge per volt, so the capacitance goes up. The magnetic field is mostly farther out, near the wall. Nothing has changed there, so the inductance stays about the same. With a larger C it takes longer to empty and refill the plates on each swing, so the frequency drops.",
  },
  step: "It is still a circuit",
  before: { lesson: "resonance", what: "why a coil and a capacitor swing together, and at what frequency" },
  make: (r, level): Made | null => (level === 1 ? circuit1(r) : level === 2 ? circuit2(r) : circuit3(r)),
};

function circuit1(r: Random): Made | null {
  if (r.chance(0.35)) {
    const [what, C, L] = r.pick([
      ["A screw pushes the lid a little closer to the floor, right in the middle where the beam goes through", 1.2, 1], ["The two small plates in the middle of a pumpkin-shaped cavity are pulled a little farther apart", 0.8, 1], ["The gap between the two plates in the middle is filled with oil, so they hold twice as much charge per volt", 2, 1],
      ["The outer wall of a pumpkin-shaped cavity is bulged outward, so the magnetic field has more room. The plates in the middle stay the same", 1, 1.3], ["The outer wall of a pumpkin-shaped cavity is pushed inward, so the magnetic field has less room. The plates in the middle stay the same", 1, 0.8], ["The two plates in the middle of a cavity are replaced by smaller ones the same distance apart", 0.6, 1],
    ] as const), down = L * C > 1, who = r.pick(PEOPLE);
    const texts = { down: "It goes down", up: "It goes up", same: "It stays the same" } as const, right = down ? "down" : "up";
    const cause = C === 1 ? (L > 1 ? "More room for the magnetic field means more inductance" : "Less room for the magnetic field means less inductance") : C > 1 ? "The plates now hold more charge per volt, so C is larger" : "The plates now hold less charge per volt, so C is smaller";
    return {
      question: `${what}. ${who} measures the lowest frequency of the cavity. What happens to it?`,
      right: { text: texts[right], value: right, why: `${cause}, and the frequency goes as 1/√(L C).` },
      wrong: [
        { text: texts[down ? "up" : "down"], value: down ? "up" : "down", why: `${cause}. A ${down ? "larger L C makes the swing slower, not faster" : "smaller L C makes the swing faster, not slower"}.`, mistake: "lost-l-and-c" },
        { text: texts.same, value: "same", why: "It's still the same cavity, but one of the two things that set the frequency has changed.", mistake: "lost-l-and-c" },
      ],
      solution: ["Ask what the change does to C and to L. C is about the two faces that hold the charge, and L is about the room for the magnetic field.", `${cause}. The other one stays about the same.`, `Since ω = 1/√(L C), the frequency goes ${down ? "down" : "up"}.`],
      sense: "It's like a weight on a spring. More weight or a softer spring makes it slower.",
      proof: () => { const ratio = letGo(1 / (L * C)) / letGo(1); return ratio < 0.999 ? "down" : ratio > 1.001 ? "up" : "same"; },
    };
  }
  const q = pick(r, 2, 3, 4, 5), k = q * q, f = pick(r, 120, 200, 300, 400, 600, 900, 1200, 1500, 2400, 3000), more = r.chance(0.6), what = r.int(0, 2), f2 = more ? f / q : f * q;
  const cause = [`the gap between the two plates in its middle is made ${more ? `1/${k} as wide` : `${k} times as wide`}`, `the plates in its middle get ${more ? `${k} times` : `1/${k} of`} the area, the same distance apart`, `the room for the magnetic field is changed so that the inductance is ${more ? `${k} times as large` : `1/${k} of the old one`}`][what];
  return asked(r, "MHz", what === 2 ? "How does the frequency depend on L?" : "First, by what factor does the capacitance change? Then, how does the frequency depend on C?", {
    question: `A cavity shaped like a pumpkin rings at ${num(f)} MHz. Then ${cause}. Everything else stays the same. What is its frequency now?`,
    right: { value: f2, why: `${what === 2 ? "L" : "C"} is ${more ? `${k} times as large` : `1/${k} of the old one`}. The square root of ${k} is ${q}, so the frequency is ${more ? "divided" : "multiplied"} by ${q}.` },
    wrong: [
      { value: more ? f / k : f * k, why: `You changed the frequency by a factor of ${k}. It goes as one over the square root of L C, and the root of ${k} is ${q}.`, mistake: "grows-evenly", work: [`${num(f)} ${more ? "÷" : "×"} ${k} = ${num(more ? f / k : f * k)} MHz`] },
      { value: more ? f * q : f / q, why: what === 0 ? `You have the capacitance backward. ${more ? "Plates that are closer hold more charge per volt" : "Plates that are farther apart hold less charge per volt"}.` : `${more ? "A larger L C makes the swing slower" : "A smaller L C makes the swing faster"}.`, mistake: "lost-l-and-c", work: [`${num(f)} ${more ? "×" : "÷"} ${q} = ${num(more ? f * q : f / q)} MHz`] },
      { value: f, why: "You kept the frequency, which would be right for a can that gets taller. There L and C change in opposite ways and cancel, but here only one of them changes.", mistake: "lost-l-and-c" },
    ],
    solution: [what === 0 ? `With the plates ${k} times ${more ? "closer" : "farther apart"}, you get ${more ? `${k} times as much` : `1/${k} of the`} charge per volt. So C is ${more ? `${k} times as large` : `1/${k} of the old one`}.` : what === 1 ? `The capacitance goes as the area, so C is ${more ? `${k} times as large` : `1/${k} of the old one`}.` : `L is ${more ? `${k} times as large` : `1/${k} of the old one`}, and C hasn't changed.`, `The frequency goes as 1/√(L C), and √${k} = ${q}.`, `${num(f)} ${more ? "÷" : "×"} ${q} = ${num(f2)} MHz.`],
    sense: "To change the frequency by a factor of 2, you have to change C or L by a factor of 4. The square root makes tuning hard work.",
    proof: () => (f * letGo(more ? 1 / k : k)) / letGo(1),
  });
}

function circuit2(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [n, q] = pick(r, [4, 2], [9, 3], [16, 4], [25, 5], [36, 6], [64, 8], [8, sqrt(8)], [12, sqrt(12)], [20, sqrt(20)]), f = pick(r, 60, 80, 100, 120, 150, 200, 250, 300);
    return asked(r, "MHz", "What does a second loop next to the first do to the inductance?", {
      question: `Two small plates and one loop of wire ring at ${f} MHz. Now you connect more loops just like it to the same plates, all the way around like the ribs of a pumpkin, until there are ${n} of them. Assume the loops don't affect one another. What is the frequency then?`,
      right: { value: f * q, why: `${n} loops side by side have 1/${n} of the inductance. So the frequency is √${n} = ${num(q, 4)} times as high: ${num(f * q)} MHz.` },
      wrong: [
        { value: f / q, why: "You let the inductance grow with the number of loops, as it does for coils in series. In parallel each loop adds its own current, so for the same voltage the total current changes faster.", mistake: "lost-l-and-c", work: [`${f} ÷ ${num(q, 4)} = ${num(f / q)} MHz`] },
        { value: f * n, why: `You left out the square root. The inductance is 1/${n} of what it was, but the frequency goes as one over the square root of it.`, mistake: "grows-evenly", work: [`${f} × ${n} = ${num(f * n)} MHz`] },
        { value: f, why: "You kept the same frequency. But each new loop gives the current another way through, so the charge gets across faster.", mistake: "lost-l-and-c" },
      ],
      solution: ["All the loops have the same voltage, the one across the plates, so the current in each of them changes at the same rate.", `So the total current changes ${n} times as fast. That's what 1/${n} of the inductance means.`, `The frequency goes as 1/√(L C), so it goes up by a factor of √${n} = ${num(q, 4)}.`, `${f} × ${num(q, 4)} = ${num(f * q)} MHz.`],
      sense: "Once the ribs touch, you have a closed wall, and the fields can't leak out anymore.",
      proof: () => { let [v, i, t] = [1, 0, 0]; const dt = 2e-4; while (v > 0) { v -= n * i * dt; i += v * dt; t += dt; } return (f * (PI / 2)) / t; },
    });
  }
  if (kind === 1) {
    const [taller, wider] = pick(r, [2, 1], [3, 1], [1, 2], [1, 3], [0.5, 1], [2, 2], [3, 2], [2, 3], [1, 0.5], [0.5, 2], [4, 2]), C = (wider * wider) / taller, L = taller, f = pick(r, 0.9, 1.2, 1.5, 1.8, 2.4, 3, 3.6, 4.8), f2 = f / wider;
    const size = (x: number) => (x === 1 ? "the same" : x === 0.5 ? "half the" : `${times(x)} the`), word = (x: number) => (x === 1 ? "as large as before" : x === 0.5 ? "half as large" : x < 1 ? `${num(x)} times as large` : `${times(x)} as large`);
    return asked(r, "GHz", "C goes as the area of the lid divided by the height. L goes as the height.", {
      question: `A closed round can rings at ${num(f)} GHz. Another one has ${size(taller)} height and ${size(wider)} radius. The inductance of a can goes as its height alone, and its capacitance goes as the area of the lid divided by the height. What is the frequency of the second can?`,
      right: { value: f2, why: `C is ${word(C)} and L is ${word(L)}. So L C changes by a factor of ${num(L * C)}, and the frequency goes as one over the square root of that: ${num(f2)} GHz.` },
      wrong: [
        { value: f / sqrt(C), why: "You only counted the capacitance. The magnetic field fills the whole height, so the inductance changes too.", mistake: "stopped-early", work: [`C changes by a factor of ${num(C)}`, `${num(f)} ÷ ${num(sqrt(C), 4)} = ${num(f / sqrt(C))} GHz`] },
        { value: f / (L * C), why: "You left out the square root. The frequency goes as 1/√(L C).", mistake: "grows-evenly", work: [`${num(f)} ÷ ${num(L * C)} = ${num(f / (L * C))} GHz`] },
        { value: f / sqrt(wider * wider * taller * taller), why: "You let the capacitance grow with the height. When the lid and floor are farther apart, they hold less charge per volt.", mistake: "lost-l-and-c", work: [`C changes by a factor of ${num(wider * wider)} × ${num(taller)}`, `L changes by a factor of ${num(taller)}`, `${num(f)} ÷ ${num(wider * taller)} = ${num(f / (wider * taller))} GHz`] },
        { value: f * wider, why: "Your square root is upside down. A larger L C makes the swing slower.", mistake: "upside-down", work: [`${num(f)} × ${num(wider)} = ${num(f * wider)} GHz`] },
      ].filter((w) => !same(w.value, f2)),
      solution: [`The area of the lid goes as the square of the radius, so it's ${word(wider * wider)}. Divide by the height, and C is ${word(C)}.`, `The magnetic field fills the whole height, so L is ${word(L)}.`, `L C changes by a factor of ${num(C)} × ${num(L)} = ${num(L * C)}, and its square root by ${num(wider)}.`, `${num(f)} ÷ ${num(wider)} = ${num(f2)} GHz.`],
      sense: "The height cancels and only the radius is left. The wavy curve told us the same thing: 11.5 divided by the radius.",
      proof: () => { const a = (firstZero() * C0) / (2 * PI * f); return lowest(a * wider); },
    });
  }
  const gap = pick(r, 1, 2, 2.5, 4, 5, 6), to = gap * pick(r, 0.5, 0.64, 0.81, 0.8, 0.9, 1.44, 1.21), f = pick(r, 1000, 1300, 2000, 2400, 2800, 3000), q = sqrt(to / gap), f2 = f * q;
  return asked(r, "MHz", "The capacitance goes as one over the distance between the plates.", {
    question: `In the middle of a klystron cavity two flat faces are ${num(gap)} mm apart, with a hole for the beam. Assume they make nearly all of the capacitance. The cavity rings at ${num(f)} MHz. Then you set the gap to ${num(to)} mm. What is the frequency now?`,
    right: { value: f2, why: `The capacitance changes by a factor of ${num(gap)} ÷ ${num(to)} = ${num(gap / to)}, and the frequency by one over the square root of that, ${num(q)}.` },
    wrong: [
      { value: f / q, why: `You have the capacitance backward. Plates that are ${to < gap ? "closer hold more charge per volt, and that lowers the frequency" : "farther apart hold less charge per volt, and that raises the frequency"}.`, mistake: "lost-l-and-c", work: [`${num(f)} ÷ ${num(q)} = ${num(f / q)} MHz`] },
      { value: (f * to) / gap, why: "You left out the square root. The frequency goes as 1/√(L C), and only C has changed.", mistake: "grows-evenly", work: [`${num(f)} × ${num(to)} ÷ ${num(gap)} = ${num((f * to) / gap)} MHz`] },
      { value: f, why: "You kept the frequency, which would be right if the whole can changed its height. Then the inductance changes too and makes up for it. Here only the middle changes.", mistake: "lost-l-and-c" },
    ],
    solution: [`The capacitance goes as one over the distance, so it becomes ${num(gap)} ÷ ${num(to)} = ${num(gap / to)} times as large.`, "The magnetic field is mostly farther out, so L stays the same.", `The frequency goes as 1/√(L C), so it changes by a factor of 1 ÷ √${num(gap / to)} = ${num(q)}.`, `${num(f)} × ${num(q)} = ${num(f2)} MHz.`],
    sense: "Even a tenth of a millimeter moves the frequency by many MHz. That's why these screws have a very fine thread.",
    proof: () => (f * letGo(to / gap)) / letGo(1),
  });
}

function circuit3(r: Random): Made | null {
  if (r.chance(0.5)) {
    const R = pick(r, 4, 5, 6, 8, 10), d = pick(r, 0.5, 1, 1.5, 2), L = pick(r, 2, 3, 4, 5, 8, 10), C = (8.854e-12 * PI * (R * 1e-3) ** 2) / (d * 1e-3), w = 1 / sqrt(L * 1e-9 * C), f = w / (2 * PI) / 1e6, n = pick(r, 1, 1, 2, 4), f2 = f * sqrt(n);
    if (f2 < 300 || f2 > 6000) return null;
    return asked(r, "MHz", "First C = ε₀ × area ÷ distance, all in meters. Then f = 1/(2π √(L C)).", {
      question: `Two round plates with a radius of ${R} mm are ${num(d)} mm apart. ${n === 1 ? `A single loop of wire with an inductance of ${L} billionths of a henry connects them.` : `${n === 2 ? "Two" : "Four"} equal loops of wire connect them, side by side. Each has ${L} billionths of a henry, and the loops don't affect one another.`} What is the resonant frequency, in MHz? ε₀ is 8.85 × 10⁻¹².`,
      right: { value: f2, why: `C is ${num(C * 1e12)} pF${n === 1 ? "" : `, and the loops together have ${nano(L / n)}`}. The square root of L C is ${num(1 / (w * sqrt(n)), 4)}, so f = ${num(f2)} MHz.` },
      wrong: [
        { value: f2 * 2 * PI, why: "That's ω, in millions of radians per second. A full swing is 6.283 radians, so there are fewer swings.", mistake: "swings-radians", work: [`1 ÷ ${under(1 / (w * sqrt(n)), 4)} = ${num(w * sqrt(n))}`, `${num(w * sqrt(n))} per second is ${num(f2 * 2 * PI)} million`] },
        ...(n > 1 ? [{ value: f / sqrt(n), why: `You added the inductances, as you would for coils in series. In parallel the current has ${n} ways through, so ${n} loops have less inductance than one.`, mistake: "lost-l-and-c", work: [`${n} × ${L} = ${n * L} billionths of a henry`, `f = ${num(f / sqrt(n))} MHz`] }] : []),
        { value: f2 / 2, why: "You used the diameter of the plates as their radius, and that makes the area four times too large.", mistake: "neighbor-number", work: [`3.142 × ${num(2 * R * 1e-3)}² = ${num(PI * (2 * R * 1e-3) ** 2)} m²`, `f = ${num(f2 / 2)} MHz`] },
        ...(n > 1 ? [{ value: f, why: "That's with one loop. The others give the current more ways through, and that makes the swing faster.", mistake: "stopped-early", work: [`f = ${num(f)} MHz with ${L} billionths of a henry`] }] : []),
      ],
      solution: [`The area of a plate is 3.142 × ${num(R * 1e-3)}² = ${num(PI * (R * 1e-3) ** 2)} m².`, `C = 8.85 × 10⁻¹² × ${num(PI * (R * 1e-3) ** 2)} ÷ ${under(d * 1e-3)} = ${num(C)} F.`, ...(n === 1 ? [] : [`${n === 2 ? "Two" : "Four"} equal loops side by side have an inductance of ${L} ÷ ${n} = ${nano(L / n)}.`]), `L C = ${num((L / n) * 1e-9)} × ${num(C)} = ${num(((L / n) * 1e-9) * C)}, and its square root is ${num(1 / (w * sqrt(n)), 4)}.`, `f = 1 ÷ (6.283 × ${num(1 / (w * sqrt(n)), 4)}) = ${num(f2 * 1e6)} swings per second, or ${num(f2)} MHz.`],
      sense: "So plates a few millimeters across, joined by a bit of wire, already ring at the frequencies of phones and radar.",
      // Let the charged plates empty themselves through the loops, in small steps.
      proof: () => { const dt = 1 / (f2 * 1e6 * 40000); let [q, i, t] = [1, 0, 0]; while (q > 0) { i += ((n * q) / (C * L * 1e-9)) * dt; q -= i * dt; t += dt; } return 1 / (4 * t) / 1e6; },
    });
  }
  const gap = pick(r, 1, 2, 3, 4, 5, 6, 8), p = pick(r, 7, 8, 10, 12, 15), up = r.chance(0.5), q = 1 + (up ? p : -p) / 100, to = gap * q * q, f = pick(r, 1300, 2000, 2450, 2800, 3000);
  return asked(r, "mm", "By what factor does the frequency have to change? Then by what factor does the capacitance?", {
    question: `A cavity rings at ${num(f)} MHz. Nearly all its capacitance is in a narrow gap of ${gap} mm in the middle. You want the frequency to be ${p}% ${up ? "higher" : "lower"}. How wide does the gap have to be?`,
    right: { value: to, why: `The frequency has to be ${num(q)} times as high, so C has to be ${num(1 / (q * q))} times as large. The gap goes as one over C: ${gap} × ${num(q)}² = ${num(to)} mm.` },
    wrong: [
      { value: gap * q, why: `You changed the gap by ${p}% too. But the frequency goes as the square root of the gap, so the gap has to change by about twice as much.`, mistake: "grows-evenly", work: [`${gap} × ${num(q)} = ${num(gap * q)} mm`] },
      { value: gap / (q * q), why: `You went the wrong way. ${up ? "A wider gap means less capacitance, and that raises the frequency" : "A narrower gap means more capacitance, and that lowers the frequency"}.`, mistake: "lost-l-and-c", work: [`${gap} ÷ ${num(q)}² = ${num(gap / (q * q))} mm`] },
      { value: abs(to - gap), why: "That's how much the gap has to change. The question asks how wide it has to be.", mistake: "stopped-early", work: [`${num(max(to, gap))} − ${num(min(to, gap))} = ${num(abs(to - gap))} mm`] },
    ],
    solution: [`The frequency has to become ${num(q)} times as high.`, "Only C changes, and the frequency goes as 1/√C. A gap twice as wide has half the capacitance, so the frequency goes as the square root of the gap.", `The gap has to change by a factor of ${num(q)} × ${num(q)} = ${num(q * q, 4)}.`, `${gap} × ${num(q * q, 4)} = ${num(to)} mm.`],
    sense: `That's ${num(abs(to - gap))} mm ${up ? "more" : "less"} than before. To move the frequency by ${p}%, you have to change the gap by about twice that percentage.`,
    proof: () => solve((x) => letGo(x / gap) / letGo(1) - q, gap * 0.3, gap * 3),
  });
}

// ---------------------------------------------------------------- 5. Where the fields are

const whereFields: Idea = {
  id: "where-the-fields-are", name: "Where the fields are, and which way they point", concept: true,
  spot: "You put something into the can or cut into it: a loop, a wire, a bead, a hole, a beam. Or you need to know where and when a field is strong.",
  teach: [
    "Think of a merry-go-round that turns back and forth. In the middle hardly anything moves, and at the edge everything rushes. The magnetic field of the lowest upright mode is like that. It runs in circles around the axis, with nothing at the center and a lot toward the wall. The electric field does the opposite. It's upright like a pole, strongest at the center and zero at the wall.",
    "They take turns in time too. When the electric field is at its peak, the magnetic field is zero, and a quarter cycle later it's the other way around. So the energy goes back and forth between the center and the outer part of the can.",
    "To couple to a field, you have to go where it's strong and point the right way. A loop couples to the magnetic field, which has to pass through it. A straight wire couples to the electric field, and it has to lie along it.",
    "A small metal bead shows you both. In the electric field it acts like plates that move closer, so the frequency goes down. In the magnetic field it takes away some of the field's room, so the frequency goes up.",
  ],
  see: {
    demo: { plot: "canswing" },
    guess: "At time 0 the electric field is at its peak. Guess where the magnetic field is strongest a quarter cycle later: at the center, at the wall, or somewhere in between? Then move the time to 0.25 and look.",
    saw: "It's strongest about three quarters of the way out, and from there it drops a little toward the wall. At the center it's always zero. At time 0.25 the electric field is gone everywhere and all the energy is in the magnetic field. At 0.1 the electric field still holds 65% of the energy, and at 0.15 only 35%.",
  },
  plan: [
    "Which field does the thing respond to? Wires, beams and gaps go with the electric field, loops with the magnetic one.",
    "Where is that field strong? Electric at the center, magnetic toward the wall.",
    "Which way does it point there? Electric is upright, and magnetic runs in level circles around the axis.",
    "Turn the loop so the magnetic field goes through it, or the wire so it lies along the electric field.",
  ],
  say: {
    ask: "You pull a small metal bead through the can and only watch the frequency. How can that tell you where the electric field is?",
    points: ["In the electric field, a bead acts like closer plates, so C goes up and the frequency goes down", "In the magnetic field, a bead takes away room, so L goes down and the frequency goes up", "The more the frequency drops, the stronger the electric field is there", "So the frequency at each place gives you a map"],
    model: "The bead changes the can a little, and how it does that depends on the field around it. Where the electric field is strong, it's as if the plates moved closer. There's more capacitance, and the frequency goes down. Where the magnetic field is strong, the bead pushes the field aside and leaves it less room. There's less inductance, and the frequency goes up. So I write down the frequency for each position of the bead, and where it drops the most, the electric field is strongest.",
  },
  step: "A bead on a thread",
  before: { lesson: "maxwells-equations", what: "how changing electric and magnetic fields circle around each other" },
  make: fromCases({
    1: [
      (r) => { const who = r.pick(PEOPLE); return {
        question: `${who} could look inside a can while it rings in its lowest upright mode. Where would ${who} find the strongest electric field?`,
        right: ["At the center, on the line from floor to lid", "The field gets weaker from the center outward and is zero at the wall."],
        wrong: [["At the wall, where the currents run", "At the wall it's always zero, because metal doesn't allow a field along it. The currents there go with the magnetic field.", "fields-swapped"], ["The same everywhere, as in a slow capacitor", "That's true when the plates are small compared with the wave. Here the wave only just fits into the can, and the field drops to zero at the wall.", "forgot-the-wave"]],
        solution: ["The wall stands at the first zero of the wavy curve.", "The curve starts at its peak at the center and falls all the way out to there.", "So the electric field is strongest at the center and zero at the wall."],
        sense: "That's also why the hole for a particle beam is always at the center.",
        because: "If the field were strong at the wall, it would drive currents along the metal until it was gone.",
      }; },
      (r) => { const f = r.pick([1, 2, 2.5, 5]); return {
        question: `A can rings at ${num(f)} GHz. At one moment the electric field is at its peak everywhere. What is the magnetic field doing at that moment?`,
        right: ["It's zero everywhere", "At its peak the electric field isn't changing for an instant, and only a changing one makes a magnetic field."],
        wrong: [["It's at its peak too, because they go together", "In a wave that runs freely they do. In a closed can they take turns, and when one is at its peak, the other is passing through zero.", "fields-swapped"], ["It's half as strong as it ever gets", "That happens at other moments. Right now all the energy is in the electric field, and there's nothing left for the magnetic one.", "fields-swapped"]],
        solution: ["The magnetic field in the can comes from the change in the electric field.", "At its peak the electric field has stopped growing and hasn't started to fall, so for that instant it isn't changing.", `So the magnetic field is zero. It reaches its own peak a quarter cycle later, after ${num(0.25 / f)} billionths of a second.`],
        sense: "A child on a swing stops for an instant at the highest point too.",
        because: "The total energy in the can stays the same. When the electric field holds as much as it ever does, there's nothing left over.",
      }; },
      (r) => { const thing = r.pick(["a ringing copper can on a lab table", "a ringing accelerator cavity", "the closed cavity of a radar set"]); return {
        question: `Inside ${thing} the radio waves are strong. Outside, a sensitive meter finds none, even though the metal is only a few millimeters thick. Why?`,
        right: ["Electrons in a thin skin of the metal move and cancel the field behind them", "The currents in the skin make a field of their own, and behind the skin the two cancel."],
        wrong: [["Metal is so heavy and dense that the waves can't push their way through it", "Weight has nothing to do with it. Kitchen foil weighs almost nothing and does the same. What matters is that its electrons can move.", "metal-rule"], ["The waves do get through, but outside they spread out too fast to be found", "They don't even get through the metal. A few thousandths of a millimeter in, there's hardly anything left of them. They could only get out through holes and gaps.", "metal-rule"]],
        solution: ["A field that reaches the wall pushes on the free electrons in the metal.", "The electrons move, and their currents make a field that works against the one coming in.", "All of this happens in a skin much thinner than a hair. Behind it, the two fields cancel."],
        sense: "The window of an oven door has a metal sheet with small holes in it. Light gets through them, but the microwaves are much too long.",
        because: "If you use a sheet without free electrons, such as glass or plastic, the waves do go through, even if it's much thicker.",
      }; },
      (r) => { const place = r.pick(["halfway between the center and the wall", "close to the wall"]); return {
        question: `A round can rings in its lowest upright mode. Which way do the magnetic field lines run ${place}?`,
        right: ["In level circles around the axis", "They circle around the changing electric field, which is upright."],
        wrong: [["Upright, from floor to lid", "That's the electric field. The magnetic field circles around it, at right angles to it.", "fields-swapped"], ["Straight out from the center to the wall", "Then they'd have to begin at the center, but magnetic field lines have no beginning. They close on themselves.", "fields-swapped"]],
        solution: ["The electric field is upright, and it's changing.", "A changing electric field has a magnetic field circling around it, just as a current does.", "So the lines are level circles with the axis of the can in the middle."],
        sense: "In a long coil it's the other way around. There the magnetic field is straight and the electric field circles.",
        because: "The can looks the same from every side, so the field has to as well. The only closed lines that do are level circles around the axis.",
      }; },
      (r) => { const at = r.pick([["a quarter of a cycle", "all of it is in the magnetic field"], ["half a cycle", "all of it is in the electric field again"], ["three quarters of a cycle", "all of it is in the magnetic field"]] as const); return {
        question: `At the start all the energy of a ringing can is in the electric field. Where is it ${at[0]} later?`,
        right: [`${at[1].charAt(0).toUpperCase()}${at[1].slice(1)}`, "The energy goes over to the other field and back again twice in each cycle."],
        wrong: [[at[0] === "half a cycle" ? "All of it is in the magnetic field" : "All of it is in the electric field again", `That's true at another moment. The energy takes a quarter cycle to go over and another quarter to come back.`, "fields-swapped"], ["Half of it is in each field", "That's true an eighth of a cycle after the start, and then again every quarter cycle.", "fields-swapped"]],
        solution: ["The electric field goes as cos ωt and the magnetic field as sin ωt. The energy goes as the square.", `After ${at[0]} the ${at[0] === "half a cycle" ? "cosine is −1 and the sine is 0" : "cosine is 0 and the sine is 1 or −1"}.`, `So ${at[1]}. The sign doesn't matter for the energy.`],
        sense: "A child's swing does the same. In each round trip it's fastest twice and highest twice.",
        because: "A quarter cycle takes the energy over, and another quarter brings it back. So it's electric after 0, ½ and 1 cycles, and magnetic after ¼ and ¾.",
      }; },
    ],
    2: [
      (r) => { const who = r.pick(PEOPLE); return {
        question: `${who} wants to drive the lowest upright mode of a can with a small loop of wire, put in through a hole in the wall. How should the loop be placed?`,
        right: ["Near the wall, standing on edge, so that the circles around the axis go through it", "The magnetic field is strong there, and it passes right through the loop."],
        wrong: [["Near the wall, lying flat like a coin on the floor, level with the circles around the axis", "That's a good spot. But the field runs in level circles too, so it slides along the loop and never goes through it.", "lines-slide-past"], ["At the very center of the can, standing on edge", "The magnetic field is zero at the center, so there's nothing to go through the loop.", "fields-swapped"], ["Near the wall, standing on edge, but with its flat side facing the wall", "Then the magnetic field runs along the face of the loop. You have to turn it a quarter circle.", "lines-slide-past"]],
        solution: ["A loop responds to the changing magnetic flux through it.", "The magnetic field runs in level circles around the axis, strong toward the wall and zero at the center. So the loop belongs near the wall.", "Now picture following one of those circles. The loop has to face you like a hoop you could jump through."],
        sense: "If you turn it a quarter circle, the same loop catches nothing. That's also how you can adjust how strongly it couples.",
        because: "Think of it in reverse. A current in this loop makes a magnetic field that goes through it along the circle, and that's exactly the field this mode has.",
      }; },
      (r) => { const len = r.pick([3, 4, 5]); return {
        question: `All you have is a straight piece of wire, ${len} mm long, at the end of a cable. How do you use it to get the lowest upright mode of a can going?`,
        right: ["Put it through the center of the lid, pointing straight down", "The electric field is strongest at the center, and there the wire lies along it."],
        wrong: [["Put it through the side wall, pointing toward the center", "The field is upright, so it would push the charges across this wire. And at the wall it's zero anyway.", "lines-slide-past"], ["Put it through the lid near the wall, pointing straight down", "The direction is right, but near the wall the electric field is almost zero. The strong field there is the magnetic one.", "fields-swapped"]],
        solution: ["A straight wire works with the electric field, which makes charges run back and forth in it.", "So it has to be where the electric field is strong, and that's at the center.", "It also has to lie along the field, and that means upright."],
        sense: "The wire acts like a tiny antenna inside the can.",
        because: "Think of it in reverse. The strong upright field at the center would push the charges in this wire from end to end, so that's where the wire would pick up the most.",
      }; },
      (r) => { const mid = r.chance(0.5), size = r.pick(["2 mm", "3 mm"]); return {
        question: `A metal bead of ${size} hangs on a thread ${mid ? "at the very center of a can" : "in a can, where the magnetic field is strongest and the electric field is weak"}. The can rings in its lowest upright mode. What does the bead do to the frequency?`,
        right: mid ? ["It lowers it a little", "In the strong electric field, the bead acts like plates moving closer together, so C goes up."] : ["It raises it a little", "The bead keeps the changing magnetic field out and leaves it less room, so L goes down."],
        wrong: [mid ? ["It raises it a little", "That's what it does in a strong magnetic field. At the center there's only the electric one.", "fields-swapped"] : ["It lowers it a little", "That's what it does in a strong electric field. Here it's the magnetic field that's strong.", "fields-swapped"], ["Nothing, because it touches neither floor nor lid", "It doesn't have to touch anything. The charges and currents in its skin change the field around it, and that changes C or L.", "metal-rule"]],
        solution: [`First ask which field is strong here. It's the ${mid ? "electric" : "magnetic"} one.`, mid ? "Charges in the bead move until there's no field inside it. That leaves a shorter gap between floor and lid, as if the plates were closer." : "Currents in the bead's skin keep the changing magnetic field out of it, so the field has less room than before.", mid ? "That means more capacitance, so 1/√(L C) goes down." : "That means less inductance, so 1/√(L C) goes up."],
        sense: "The change is tiny, but the peak of a cavity is so sharp that you can still see it.",
        because: mid ? "Imagine the bead growing until it almost reaches from floor to lid. Then it's a capacitor with a very narrow gap, and a cavity like that has a low frequency." : "Imagine the bead growing until it fills the outer part of the can. Then you have a narrower can, and a narrower can has a higher frequency.",
      }; },
      (r) => { const what = r.pick(["a beam of electrons", "a bunch of protons"]); return {
        question: `In a cavity, ${what} should get as much energy as possible from the lowest upright mode. Which way should it fly?`,
        right: ["Along the axis through the center, while the field pushes it forward", "The electric field is strongest there, and it points along the beam's path."],
        wrong: [["Along the wall, where the strong magnetic field pulls it on", "A magnetic field only pushes sideways. It can bend the beam, but it gives it no energy.", "fields-swapped"], ["Straight across the can from wall to wall, through the center", "The field is strong at the center, but it's at right angles to this path, so it would push the beam to the side.", "lines-slide-past"]],
        solution: ["To gain energy, the beam needs a force along its path, and only the electric field can give it one.", "That field is strongest at the center, and it points along the axis.", "So the beam goes through small holes in the center of the floor and the lid. It has to be out again before the field turns around."],
        sense: "A large accelerator has hundreds of these cavities in a row, like beads on a string.",
        because: "On the axis the magnetic field is zero, so nothing there pushes the beam off its path.",
      }; },
      (r) => { const along = r.chance(0.5); return {
        question: `You hang a bit of very thin metal wire on a silk thread at the center of a can that rings in its lowest upright mode. The wire ${along ? "is upright" : "is level"}. What happens to the can's peak?`,
        right: along ? ["It gets lower and broader, because the wire uses up energy", "The strong upright field drives a current back and forth along the wire."] : ["Hardly anything", "The field is upright, so it can only push the charges across the thin wire, and they have nowhere to go."],
        wrong: [along ? ["Hardly anything, because such a thin wire has almost no metal in it", "The amount of metal isn't what matters. The wire lies along the field, so charges run from end to end, and that current heats it.", "metal-rule"] : ["It gets lower and broader, because metal always uses up energy", "Metal only does that when a current can run in it. This wire lies across the field, so the charges have nowhere to go.", "lines-slide-past"], ["It moves to twice the frequency, because the wire cuts the can in half", "A thin wire isn't a wall. The pattern in the can stays the way it is.", "metal-rule"]],
        solution: ["At the center the electric field is strong, and it's upright.", along ? "The wire lies along it, so the field pushes charges from one end to the other and back." : "The wire lies across it, so the field only pushes the charges toward the side of the wire, a tiny distance.", along ? "The wire resists that current and turns energy into heat. A can that loses more energy has a lower and broader peak." : "Hardly any current runs, so hardly any energy is lost."],
        sense: "So by turning the wire you can find out which way the field points.",
        because: "Turn the wire slowly through a quarter circle. The effect goes from its largest value down to nothing, so it has to depend on the angle to the field.",
      }; },
    ],
    3: [
      (r) => { const who = r.pick(PEOPLE); return {
        question: `${who} wants to cut a narrow slit in a can to look inside, and it should disturb the lowest upright mode as little as possible. Where should it go?`,
        right: ["In the side wall, running from top to bottom", "The currents run straight up and down the wall, so they pass beside this slit and it doesn't cut them."],
        wrong: [["In the side wall, running around the can", "That cuts across all the currents running down the wall, and waves would leak out there.", "lines-slide-past"], ["Anywhere, because a slit isn't metal and does nothing", "The missing metal is the problem. If currents have to run in that place, the slit disturbs them.", "metal-rule"]],
        solution: ["Metal is needed where currents run, so first ask how they run in this mode.", "The lid and the floor take turns being plus and minus. The charge gets from one to the other through the side wall, straight up and down.", "A slit in that direction hardly gets in the way, but a slit across it cuts the currents."],
        sense: "Engineers cut slots in real cavities and waveguides the same way, along the current whenever nothing should leak out.",
        because: "The magnetic field at the wall runs in level circles, and the current in the wall is always at right angles to it. That makes it up and down.",
      }; },
      (r) => { const turn = r.pick([[30, "a bit less than nine tenths", 0.87], [45, "seven tenths", 0.71], [60, "a half", 0.5]] as const); return {
        question: `A loop near the wall of a can is placed just right, so the magnetic field goes straight through it. Now you turn it by ${turn[0]}° around a vertical line. How much of its voltage is left?`,
        right: [turn[0] === 30 ? "A bit less than nine tenths" : `About ${turn[1]}`, `The field now meets the loop at a slant, and the flux through it goes as the cosine of ${turn[0]}°, which is ${turn[2]}.`],
        wrong: [["All of it, because the field is as strong as before", "The field is, but the loop now has a narrower opening facing it, so less flux goes through.", "lines-slide-past"], ["None, because it isn't lined up anymore", "It takes a full quarter turn, 90°, before nothing goes through.", "lines-slide-past"]],
        solution: ["The loop's voltage comes from the changing flux through it, and that depends on how wide its opening looks to the field.", "Seen along the field, a loop that's been turned has a narrower opening.", `It's narrower by the cosine of the angle: cos ${turn[0]}° = ${turn[2]}. So ${turn[1]} of the voltage is left.`],
        sense: "At 0° you have all of it, and at 90° nothing. So by turning the loop you can set how strongly it couples.",
        because: `Hold a ring in front of a lamp and turn it by ${turn[0]}°. Its shadow gets narrower by the same factor.`,
      }; },
      (r) => { const step = r.pick(["1 cm", "half a centimeter"]); return {
        question: `You move a metal bead from the center of a can toward the wall, ${step} at a time, and write down the frequency. At first it's lower than without the bead. Then the difference gets smaller, and at one place it's zero. What is true at that place?`,
        right: ["Both fields are there, and their effects on the frequency cancel", "The electric field makes C larger and the magnetic field makes L smaller, and here the two effects are equally strong."],
        wrong: [["Neither the electric nor the magnetic field is there", "This mode has no such place. Where the electric field gets weak, the magnetic one is already strong.", "fields-swapped"], ["The electric field is zero there, so C can't change", "It's only zero at the wall. Here it still pulls the frequency down, but the magnetic field pushes it up just as much.", "fields-swapped"]],
        solution: ["At the center there's only the electric field, and the bead lowers the frequency.", "Toward the wall the electric field gets weaker and the magnetic field gets stronger, and that one raises the frequency.", "So somewhere in between the two cancel, and farther out the bead even raises the frequency."],
        sense: "So if you see no change, you can't say there's no field. Two effects may be canceling.",
        because: "Go one step farther, and the frequency is higher than without the bead. So this is just the place where a drop turns into a rise, and both fields are at work on either side of it.",
      }; },
      (r) => { const f = r.pick([2.3, 1.15, 3]), g = Number((f * 2.2952).toPrecision(3)); return {
        question: `A flat can has peaks at ${num(f)} and ${num(g)} GHz. You move a bead from the center to the wall and watch the higher one. The bead lowers it the most at the center. Farther out it goes up again, about two thirds of the way to the wall it's lower once more, and then it goes up again. What does the electric field of this mode look like?`,
        right: ["Strong at the center, zero on a circle around it, and strong again farther out", "Where the bead lowers the frequency, the electric field is strong, and here there are two such places."],
        wrong: [["Strong at the center and weaker and weaker all the way out to the wall", "That's the lowest mode. There the bead would only lower the frequency at the center and around it.", "stopped-early"], ["Zero at the center and strong at two places, one on each side of it", "Then the bead wouldn't have lowered the frequency at the center. But that's where it lowered it the most.", "fields-swapped"]],
        solution: ["The bead lowers the frequency where the electric field is strong.", "It did that at the center and once more farther out, but not in between.", "So the field crosses zero between them. That's the curve with its second zero at the wall, x = 5.520."],
        sense: `The ratio fits too: ${num(g)} ÷ ${num(f)} is ${num(g / f)}, the same as 5.520 ÷ 2.405.`,
        because: "The wavy curve starts at its peak, crosses zero at 2.405, has a low point, and comes back to zero at 5.520. The bead only responds to the strength of the field, not its sign, so it finds two strong places.",
      }; },
      (r) => { const who = r.pick(PEOPLE); return {
        question: `${who} puts a loop near the wall of a can, and it drives the lowest upright mode well. Now ${who} tries a straight wire at the very same place. Why doesn't that work?`,
        right: ["The electric field is weak near the wall, and a straight wire needs a strong one", "The loop and the wire couple to different fields, and those are strong in different places."],
        wrong: [["A straight wire has no inductance, so no current can run back and forth in it", "Charges can run back and forth in it. But that takes an electric field along it, and near the wall there's almost none.", "ideal-part"], ["It does work, as long as the straight wire is as long as the wire in the loop", "The length isn't the problem. The wire only responds to the electric field, and that's close to zero there.", "fields-swapped"]],
        solution: ["The loop works with the changing magnetic field, which is strong near the wall.", "The straight wire works with the electric field, which pushes charges along it.", "At the wall the electric field is zero, because metal allows none along it. So the wire belongs at the center."],
        sense: "A loop at the center has the same problem. It catches nothing there.",
        because: "Move the wire slowly from the wall to the center, and the can responds more and more strongly. Do the same with a loop, and the response gets weaker and weaker.",
      }; },
    ],
  }),
};

// ---------------------------------------------------------------- 6. How long it rings and how sharp it is

const ringing: Idea = {
  id: "ringing", name: "Q: how long it rings and how sharp it is",
  spot: "The question gives you Q or asks for it: how long a cavity rings, how many swings it makes, how wide its peak is, or how much you lose by missing the frequency.",
  teach: [
    "Tap a wine glass and then a plastic cup. The glass sings for seconds, and the cup just goes “tock”. Both of them swing, but the cup turns its energy into heat almost at once. Q tells you how good the glass is. In each radian of the swing it loses 1 part in Q of its energy.",
    "Take Q = 100. After the first radian 99% of the energy is left, and after the second 98%. After 100 radians it isn't zero but 37%, because as the energy shrinks, so does the loss. So Q counts the radians until 37% is left, and a full swing is 6.283 of them.",
    "To get a time, use ω, the number of radians per second. The time is Q ÷ ω. A cavity at 1 GHz goes through 6.28 billion radians in a second, so with Q = 10,000 it rings for 10,000 ÷ 6.28 billion seconds, or 1.6 millionths of a second.",
    "Something that rings for a long time is also very picky about frequency. If you drive it a little off its own frequency, your push slowly slips out of step, and over a thousand swings that adds up. So the peak is only f ÷ Q wide. Long ringing and a narrow peak are two sides of the same thing, and both come from a large Q.",
  ],
  see: {
    demo: { plot: "tuning" },
    guess: "This is the peak of a circuit with a coil. With 20 Ω it's 16 kHz wide at half its height, at a frequency of 796 kHz, so its Q is 50. How wide will it be with 5 Ω, a quarter of the losses? And what is Q then?",
    saw: "The width shrinks to 4 kHz, and Q is 796 ÷ 4, about 200. A quarter of the loss gives four times the Q and a quarter of the width. For a cavity with a Q of 18,000, the peak would be too narrow to see on this graph.",
  },
  plan: [
    "Q counts the radians until 37% of the energy is left.",
    "In full swings that's Q ÷ 6.283. In seconds it's Q ÷ ω, with ω = 6.283 × f.",
    "The width of the peak at half its height is f ÷ Q.",
    "If you miss the peak, count how many half widths you're off and call it n. The cavity then takes in 1/(1 + n²) of the energy.",
  ],
  say: {
    ask: "Why does something that rings for a long time have a sharp peak, and something that dies out quickly a broad one?",
    points: ["Long ringing means it still carries energy from many swings ago", "A push that's a little off in frequency slips out of step over those swings", "In the end that push works against the ringing", "Something that dies out quickly never notices the small difference"],
    model: "With a large Q, it still carries energy from thousands of swings ago. If I push it at a slightly wrong frequency, my push gets a little more out of step with every swing. After enough of them I'm pushing against the motion and taking back the energy I gave it before. So it only responds to a very exact frequency. With a small Q, the old swings are gone long before my push gets out of step. It doesn't notice the difference, so its peak is wide.",
  },
  step: "How long is that?",
  before: { lesson: "transients", what: "Q, and how a swing loses the same fraction of its energy again and again" },
  make: (r, level): Made | null => (level === 1 ? ringing1(r) : level === 2 ? ringing2(r) : ringing3(r)),
};

/** Cavities: what they are, gigahertz, and values of Q that they reach. */
const RINGERS = [
  ["A copper can", [1.2, 1.5, 2, 2.3, 3, 4], [8000, 10000, 12000, 15000, 18000, 20000]], ["A brass cavity", [2, 2.5, 3, 5], [3000, 4000, 5000, 6000]], ["A cavity in a radar set", [2.8, 3, 9, 10], [5000, 6000, 8000]],
  ["A very cold superconducting cavity", [1.3, 1.5, 3], [2e8, 5e8, 2e9, 5e9, 1.5e10]], ["A large copper accelerator cavity", [0.35, 0.5, 0.8], [30000, 35000, 40000]],
] as const;
/** Radians until 37% is left, counted by taking away 1 part in Q again and again. Large steps for a large Q. */
const radians = (Q: number, leave = Math.exp(-1)): number => { const steps = 20000; let e = 1, n = 0; const loss = 8 / steps; while (e > leave) { e -= e * loss * (1 - loss / 2); n += loss * Q; } return n; };

function ringing1(r: Random): Made | null {
  const [thing, fs, qs] = r.pick(RINGERS), f = r.pick(fs), Q = r.pick(qs);
  if (r.chance(0.5)) {
    const N = Q / (2 * PI);
    return asked(r, "swings", "Q counts radians. How many radians are in one swing?", {
      question: `${thing} has a Q of ${num(Q)}${r.chance(0.5) ? ` at ${num(f)} GHz` : ""}. You start it ringing and then leave it alone. How many full swings does it make before its energy is down to 37 percent?`,
      right: { value: N, why: `Q counts radians, and a full swing is 6.283 of them: ${num(Q)} ÷ 6.283 = ${num(N)}.` },
      wrong: [
        { value: Q, why: "That's the number of radians. A full swing is more than six of them.", mistake: "swings-radians" },
        { value: Q * 2 * PI, why: "You multiplied by 6.283, but there are fewer swings than radians, not more.", mistake: "swings-radians", work: [`${num(Q)} × 6.283 = ${num(Q * 2 * PI)}`] },
        { value: N / 2, why: "You divided by 12.57. A full swing is one turn, and that's 6.283 radians.", mistake: "neighbor-number", work: [`${num(Q)} ÷ 12.57 = ${num(N / 2)}`] },
        { value: N / (2 * PI), why: "You divided by 6.283 twice. Once is enough to get from radians to swings.", mistake: "swings-radians", work: [`${num(Q)} ÷ 6.283 ÷ 6.283 = ${num(N / (2 * PI))}`] },
      ],
      solution: ["It loses 1 part in Q of its energy in each radian, so after Q radians 37% is left.", `A full swing is 6.283 radians, so that makes ${num(Q)} ÷ 6.283 = ${num(N)} swings.`],
      sense: Q > 1e7 ? "With almost no loss, it goes on for many millions of swings." : "A good circuit with a coil and a capacitor only manages about 50.",
      proof: () => radians(Q) / (2 * PI),
    });
  }
  const big = Q > 1e7, unit = big ? "Hz" : "kHz", scale = big ? 1e9 : 1e6, W = (f * scale) / Q;
  return asked(r, unit, "The width is the frequency divided by Q.", {
    question: `${thing} rings at ${num(f)} GHz with a Q of ${num(Q)}. How wide is its peak at half its height, in ${unit}?`,
    right: { value: W, why: `The width is f ÷ Q: ${num(f * scale)} ${unit} ÷ ${under(Q)} = ${num(W)} ${unit}.` },
    wrong: [
      { value: W / 2, why: "That's half the width, from the peak to one side. The question asks for the full width, from side to side.", mistake: "neighbor-number", work: [`${num(W)} ÷ 2 = ${num(W / 2)} ${unit}`] },
      { value: W * 2 * PI, why: "You used ω instead of f. To get a width in hertz, the frequency has to be in hertz too.", mistake: "swings-radians", work: [`6.283 × ${num(f * scale)} ÷ ${under(Q)} = ${num(W * 2 * PI)}`] },
      { value: W / (2 * PI), why: "You also divided by 6.283. The frequency and the width are both in hertz, so there's no 2π here.", mistake: "swings-radians", work: [`${num(W)} ÷ 6.283 = ${num(W / (2 * PI))} ${unit}`] },
      { value: f * Q, why: "You multiplied, but a larger Q means a sharper peak, so the width has to get smaller.", mistake: "upside-down", work: [`${num(f)} × ${num(Q)} = ${num(f * Q)}`] },
    ],
    solution: ["A larger Q means a sharper peak, and the width is the frequency divided by Q.", `${num(f)} GHz is ${num(f * scale)} ${unit}.`, `${num(f * scale)} ÷ ${under(Q)} = ${num(W)} ${unit}.`],
    sense: `So you have to get the frequency right to about 1 part in ${num(Q)}.`,
    // Drive it on both sides of its note and find where it takes up half of the most.
    proof: () => { const takes = (d: number) => 1 / ((d * Q) ** 2 + 0.25), side = solve((d) => takes(d) - takes(0) / 2, 0, 5 / Q); return 2 * side * f * scale; },
  });
}

function ringing2(r: Random): Made | null {
  const [thing, fs, qs] = r.pick(RINGERS.filter((c) => c[2][0] < 1e7)), f = r.pick(fs), Q = r.pick(qs), w = 2 * PI * f * 1e9, t = (Q / w) * 1e6, W = (f * 1e6) / Q;
  if (r.chance(0.55)) {
    const back = r.chance(0.35);
    if (back) return asked(r, "", "The time is Q ÷ ω, so solve that for Q.", {
      question: `${thing} rings at ${num(f)} GHz. After ${num(t, 4)} microseconds (millionths of a second) its energy is down to 37%. How large is its Q?`,
      right: { value: Q, why: `Q is the number of radians in that time: 6.283 × ${num(f)} × 10⁹ × ${num(t, 4)} × 10⁻⁶ = ${num(Q)}.` },
      wrong: [
        { value: Q / (2 * PI), why: "That's the number of full swings. Q counts radians, and each swing is 6.283 of them.", mistake: "swings-radians", work: [`${num(f)} × 10⁹ × ${num(t, 4)} × 10⁻⁶ = ${num(Q / (2 * PI))}`] },
        { value: 2 * Q, why: "You doubled the time. That would be right if the size of the swing were down to 37%, but the energy goes as its square and gets there sooner.", mistake: "neighbor-number", work: [`2 × ${num(Q)} = ${num(2 * Q)}`] },
      ],
      solution: ["Q counts the radians until 37% of the energy is left.", `There are ω = 6.283 × ${num(f)} × 10⁹ = ${num(w, 4)} radians in each second.`, `So in ${num(t, 4)} microseconds there are ${num(w, 4)} × ${num(t * 1e-6, 4)} = ${num(Q)}.`],
      sense: "That's how people measure Q for the very best cavities. They fill them with energy, switch off, and wait.",
      proof: () => (t * 1e-6 * w * Q) / radians(Q),
    });
    return asked(r, "microseconds", "The time is Q/ω, with ω = 6.283 × f.", {
      question: `${thing} rings at ${num(f)} GHz with a Q of ${num(Q)}. After how many microseconds (millionths of a second) is its energy down to 37%?`,
      right: { value: t, why: `ω is 6.283 × ${num(f)} × 10⁹ = ${num(w, 4)} radians per second, and ${num(Q)} ÷ ${under(w, 4)} = ${num(t * 1e-6, 4)} s.` },
      wrong: [
        { value: t * 2 * PI, why: "You divided by f instead of ω. That treats Q as a number of swings, but it counts radians.", mistake: "swings-radians", work: [`${num(Q)} ÷ (${num(f)} × 10⁹) = ${num(t * 2 * PI * 1e-6)} s, or ${num(t * 2 * PI)} microseconds`] },
        { value: Q / (2 * PI) / 1000, why: `You found the number of swings and gave each one a billionth of a second. That would be right at 1 GHz, but here ${num(f)} billion of them fit into a second.`, mistake: "stopped-early", work: [`${num(Q)} ÷ 6.283 = ${num(Q / (2 * PI))} swings`, `${num(Q / (2 * PI))} × 10⁻⁹ s is ${num(Q / (2 * PI) / 1000)} microseconds`] },
        { value: (w / Q) * 1e-6, why: "Your fraction is upside down. A larger Q has to make it ring longer.", mistake: "upside-down", work: [`${num(w, 4)} ÷ ${num(Q)} = ${num(w / Q)}, or ${num((w / Q) * 1e-6)} million`] },
      ],
      solution: ["Q counts the radians until 37% of the energy is left.", `There are ω = 6.283 × ${num(f)} × 10⁹ = ${num(w, 4)} radians in each second.`, `So it takes ${num(Q)} ÷ ${under(w, 4)} = ${num(t * 1e-6, 4)} seconds, or ${num(t)} microseconds.`],
      sense: `It makes ${num(Q / (2 * PI))} full swings in that time. It only sounds short because the swings are so fast.`,
      proof: () => (radians(Q) / w) * 1e6,
    });
  }
  const shown = Number(W.toPrecision(3)), exact = (f * 1e6) / shown;
  return asked(r, "", "At which two frequencies does it take in half as much as at the peak? The distance between them is the width.", {
    question: `You sweep the frequency and watch how much energy a cavity takes in. The peak is at ${num(f)} GHz. At ${num(shown / 2)} kHz below it and ${num(shown / 2)} kHz above it, the cavity takes in half as much as at the peak. How large is its Q?`,
    right: { value: exact, why: `From side to side the peak is ${num(shown)} kHz wide, and Q is ${num(f * 1e6)} ÷ ${num(shown)} = ${num(exact)}.` },
    wrong: [
      { value: 2 * exact, why: `You used ${num(shown / 2)} kHz as the width, but that's only from the peak to one side.`, mistake: "neighbor-number", work: [`${num(f * 1e6)} ÷ ${num(shown / 2)} = ${num(2 * exact)}`] },
      { value: exact * 2 * PI, why: "You used ω with a width in hertz. Use hertz for both, or radians per second for both.", mistake: "swings-radians", work: [`6.283 × ${num(f * 1e6)} ÷ ${num(shown)} = ${num(exact * 2 * PI)}`] },
      { value: exact / (2 * PI), why: "That's the number of swings until 37% of the energy is left. Q counts radians.", mistake: "swings-radians", work: [`${num(exact)} ÷ 6.283 = ${num(exact / (2 * PI))}`] },
    ],
    solution: [`The width at half the height goes from one side to the other: 2 × ${num(shown / 2)} = ${num(shown)} kHz.`, `${num(f)} GHz is ${num(f * 1e6)} kHz.`, `Q = f ÷ width = ${num(f * 1e6)} ÷ ${num(shown)} = ${num(exact)}.`],
    sense: "So you can find the ringing time without a clock, because a narrow peak means long ringing.",
    proof: () => solve((q) => { const takes = (d: number) => 1 / ((d * q) ** 2 + 0.25); return takes(0) / 2 - takes(shown / 2 / (f * 1e6)); }, 10, 1e6),
  });
}

function ringing3(r: Random): Made | null {
  const kind = r.int(0, 2), [thing, fs, qs] = r.pick(RINGERS.filter((c) => c[2][0] < 1e7)), f = r.pick(fs), Q = r.pick(qs);
  if (kind === 0) {
    const parts = pick(r, 10, 20, 50, 100, 200), miss = (f * 1e6 * parts) / 1e6, half = (f * 1e6) / Q / 2, n = miss / half, left = 1 / (1 + n * n);
    if (n < 0.35 || n > 6) return null;
    return asked(r, "%", "How many half widths are you from the peak? If it's n, the cavity takes in 1/(1 + n²) of the energy.", {
      question: `${thing} rings at ${num(f)} GHz with a Q of ${num(Q)}. Your source is off by ${parts} millionths of that frequency. How much energy does the cavity take in, as a percentage of what it takes in at the peak?`,
      right: { value: 100 * left, why: `You're ${num(miss)} kHz off, and half the width is ${num(half)} kHz. So n = ${num(n)}, and 1 ÷ (1 + ${num(n)}²) = ${num(left)}.` },
      wrong: [
        { value: 100 / (1 + (n / 2) ** 2), why: "You counted in full widths. But the energy drops to half when you're half a width from the peak, so count in half widths.", mistake: "neighbor-number", work: [`${num(miss)} ÷ ${num(2 * half)} = ${num(n / 2)}`, `1 ÷ (1 + ${num(n / 2)}²) = ${num(1 / (1 + (n / 2) ** 2))}, or ${num(100 / (1 + (n / 2) ** 2))}%`] },
        { value: 100 / (1 + n), why: "You didn't square n. The energy goes as 1/(1 + n²).", mistake: "grows-evenly", work: [`1 ÷ (1 + ${num(n)}) = ${num(1 / (1 + n))}, or ${num(100 / (1 + n))}%`] },
        { value: 100 * (1 - left), why: "That's how much is missing. The question asks how much it still takes in.", mistake: "neighbor-number", work: [`100 − ${num(100 * left)} = ${num(100 * (1 - left))}`] },
      ],
      solution: [`${parts} millionths of ${num(f)} GHz is ${num(miss)} kHz.`, `The width of the peak is ${num(f * 1e6)} ÷ ${num(Q)} = ${num(2 * half)} kHz, and half of it is ${num(half)} kHz.`, `So you're ${num(miss)} ÷ ${num(half)} = ${num(n)} half widths off.`, `1 ÷ (1 + n²) = 1 ÷ (1 + ${num(n * n)}) = ${num(left)}, or ${num(100 * left)}%.`],
      sense: n > 1.5 ? "Such a small miss, and you lose most of the energy. That's why people often let the cavity itself steer the source." : "At exactly one half width it would be 50%.",
      proof: () => 100 * (0.25 / ((parts * 1e-6 * Q) ** 2 + 0.25)),
    });
  }
  if (kind === 1) {
    const [times, left] = pick(r, [2, 13.5], [3, 4.98], [4.605, 1], [2.303, 10], [0.693, 50]), one = (Q / (2 * PI * f * 1e9)) * 1e6, t = one * times, whole = Number.isInteger(times);
    return asked(r, whole ? "%" : "microseconds", whole ? "In each stretch of Q/ω, the energy falls to 37% of what was there." : "Q/ω is the time until 37% is left. How many times that long do you need?", {
      question: whole ? `${thing} rings at ${num(f)} GHz with a Q of ${num(Q)}. You fill it with energy and then switch off the source. What percent of the energy is left after ${num(t)} microseconds (millionths of a second)?` : `${thing} rings at ${num(f)} GHz with a Q of ${num(Q)}. You fill it with energy and then switch off the source. After how many microseconds (millionths of a second) is only ${left}% of the energy left? (Getting down to ${left}% takes ${num(times, 4)} times as long as getting down to 37%.)`,
      right: whole ? { value: 100 * Math.exp(-times), why: `Q/ω is ${num(one)} microseconds, and the time here is ${times === 2 ? "twice" : "three times"} that. So what's left is ${Array(times).fill("0.368").join(" × ")} = ${num(Math.exp(-times))}.` } : { value: t, why: `Q/ω is ${num(one)} microseconds, and ${num(times, 4)} times that is ${num(t)}.` },
      wrong: whole ? [
        { value: 100 * Math.exp(-1) / times, why: `You divided 37% by ${times}. But each time the energy falls to 37% of what is still there, so the factors multiply.`, mistake: "grows-evenly", work: [`36.8 ÷ ${times} = ${num(100 * Math.exp(-1) / times)}`] },
        { value: 100 * Math.exp(-1), why: "That's what is left after just one stretch of Q/ω. You need to go further.", mistake: "stopped-early", work: [`After ${num(one)} microseconds, 36.8% is left`] },
        { value: 100 * Math.exp(-times / 2), why: "That's how much of the size of the swing is left. The energy goes as its square.", mistake: "neighbor-number", work: [`√${num(Math.exp(-times))} = ${num(Math.exp(-times / 2))}, or ${num(100 * Math.exp(-times / 2))}%`] },
      ] : [
        { value: one, why: "That's the time until 37% is left.", mistake: "stopped-early", work: [`${num(Q)} ÷ ${under(2 * PI * f * 1e9, 4)} = ${num(one * 1e-6, 4)} s, or ${num(one)} microseconds`] },
        { value: t * 2 * PI, why: "You divided by f instead of ω. Q counts radians, not swings.", mistake: "swings-radians", work: [`${num(Q)} ÷ (${num(f)} × 10⁹) = ${num(one * 2 * PI * 1e-6)} s`, `${num(times, 4)} × ${num(one * 2 * PI)} = ${num(t * 2 * PI)} microseconds`] },
        { value: one * (100 - left) / (100 - 36.8), why: "You let the energy fall evenly. But the less there is, the less it loses, so it goes more and more slowly.", mistake: "grows-evenly", work: [`63% is lost in ${num(one)} microseconds, so ${num(100 - left)}% in ${num(one * (100 - left) / (100 - 36.8))}`] },
      ],
      solution: [`ω = 6.283 × ${num(f)} × 10⁹ = ${num(2 * PI * f * 1e9, 4)} radians per second.`, `Q/ω = ${num(Q)} ÷ ${under(2 * PI * f * 1e9, 4)} = ${num(one * 1e-6, 4)} s, or ${num(one, 4)} microseconds. After that time 37% is left.`, ...(whole ? [`${num(t)} microseconds is ${times === 2 ? "twice" : "three times"} as long.`, `${Array(times).fill("0.368").join(" × ")} = ${num(Math.exp(-times))}, or ${num(100 * Math.exp(-times))}%.`] : [`Getting down to ${left}% takes ${num(times, 4)} times as long: ${num(times, 4)} × ${num(one, 4)} = ${num(t)} microseconds.`])],
      sense: whole ? "It never quite gets to zero, but soon there's too little left to notice." : left === 50 ? "The first half of the energy goes in less time than Q/ω, because the loss is largest at the start." : "The last bits take the longest, because the loss shrinks along with the energy.",
      proof: () => (whole ? 100 * solve((e) => radians(Q, e) - t * 1e-6 * 2 * PI * f * 1e9, 0.001, 0.9) : (radians(Q, left / 100) / (2 * PI * f * 1e9)) * 1e6),
    });
  }
  const a = pick(r, 3, 4, 5, 6, 8, 10, 12), shape = pick(r, 0.5, 1, 2), h = a * shape, g = 11.5 / a, [metal, at1] = pick(r, ["copper", 2.09], ["silver", 2.03], ["aluminum", 2.62]), skin = Number(((at1 / sqrt(g)) * 1).toPrecision(3)), V = PI * a * a * h, S = 2 * PI * a * a + 2 * PI * a * h, big = 2 * V / (S * skin * 1e-4), room = S * skin * 1e-4;
  return asked(r, "", "Find the volume of the can and the volume of the skin. Q is twice their ratio.", {
    question: `A clean ${metal} can has a radius of ${a} cm and a height of ${num(h)} cm. When it rings at ${num(g)} GHz, the currents run in a skin ${num(skin * 1e-4)} cm deep. Q is twice the volume of the can divided by the volume of that skin. How large is it?`,
    right: { value: big, why: `The can's volume is ${num(V, 4)} cm³ and the skin's is ${num(S, 4)} × ${num(skin * 1e-4)} = ${num(room, 4)} cm³. Twice the ratio is ${num(big)}.` },
    wrong: [
      { value: big / 2, why: "That's just the ratio of the two volumes. The full calculation adds up the heating all over the walls, and it gives twice as much.", mistake: "stopped-early", work: [`${num(V, 4)} ÷ ${num(room, 4)} = ${num(big / 2)}`] },
      { value: 2 * V / (2 * PI * a * h * skin * 1e-4), why: "You only counted the side wall. The currents run in the floor and the lid too.", mistake: "stopped-early", work: [`2 × 3.142 × ${a} × ${num(h)} = ${num(2 * PI * a * h)} cm²`, `2 × ${num(V, 4)} ÷ (${num(2 * PI * a * h)} × ${num(skin * 1e-4)}) = ${num(2 * V / (2 * PI * a * h * skin * 1e-4))}`] },
      { value: 2 * V / ((PI * a * a + 2 * PI * a * h) * skin * 1e-4), why: "You counted the floor but not the lid. There are two round faces.", mistake: "stopped-early", work: [`${num(PI * a * a, 4)} + ${num(2 * PI * a * h, 4)} = ${num(PI * a * a + 2 * PI * a * h, 4)} cm²`, `2 × ${num(V, 4)} ÷ (${num(PI * a * a + 2 * PI * a * h, 4)} × ${num(skin * 1e-4)}) = ${num(2 * V / ((PI * a * a + 2 * PI * a * h) * skin * 1e-4))}`] },
    ],
    solution: [`Volume of the can: 3.142 × ${a}² × ${num(h)} = ${num(V, 4)} cm³.`, `Inner surface: the floor and lid have 2 × 3.142 × ${a}² = ${num(2 * PI * a * a, 4)} cm² and the wall has 2 × 3.142 × ${a} × ${num(h)} = ${num(2 * PI * a * h, 4)} cm², so together it's ${num(S, 4)} cm².`, `Volume of the skin: ${num(S, 4)} × ${num(skin * 1e-4)} = ${num(room, 4)} cm³.`, `Q = 2 × ${num(V, 4)} ÷ ${num(room, 4)} = ${num(big)}.`],
    sense: "A bigger can has more room for each bit of skin, so big cavities with low frequencies ring for the most swings.",
    // Add up the magnetic field itself: its square over the room inside, and its square along all the walls.
    proof: () => { const B = (x: number) => wavy(1, (firstZero() * x) / a) ** 2, disk = area((x) => B(x) * 2 * PI * x, 0, a, 300); return (2 * disk * h) / (skin * 1e-4 * (2 * disk + B(a) * 2 * PI * a * h)); },
  });
}

// ---------------------------------------------------------------- 7. Other patterns, other notes

const otherPatterns: Idea = {
  id: "other-patterns", name: "Other patterns, other frequencies",
  spot: "A can has more than one peak. You want the frequency of a certain pattern, or which pattern a peak belongs to, or which one is the lowest.",
  teach: [
    "Sprinkle sand on a drum and make it sound. At the lowest frequency the whole skin goes up and down together. At the next one a line across the middle stays still, and one half goes up while the other goes down. Then there are patterns with rings that stay still. Each one has its own frequency, and they aren't 1, 2 and 3 times the first.",
    "A can works the same way, and one curve gives all the numbers. For the upright field that's strongest at the center, the wall is at the first zero, 2.405. With a ring of opposite field, it's at the second zero, 5.520. For up on one side and down on the other, it's where the curve is level, 3.832. And for the field that runs straight across, it's where the curve is steepest, 1.841.",
    "Each number gives the flat part of the frequency, 4.77 × number ÷ radius. (That's c/(2π), with GHz and centimeters.) For the field across, it comes to 8.78 ÷ radius.",
    "Some patterns also have to fit between floor and lid. Half a wave in the height h takes 15 ÷ h. The two directions are at right angles, so the squares add. With 8.78 ÷ 4 = 2.2 and 15 ÷ 10 = 1.5, that's √(4.82 + 2.25) = 2.66 GHz.",
  ],
  see: {
    demo: { plot: "canmodes" },
    guess: "The can has a radius of 5 cm. Two of the lines are level and two of them fall. At what height does the field straight across become the lowest of all? Guess whether the can is then flat, as high as it is wide, or taller. Then move along the graph.",
    saw: "The lines cross at 10.2 cm, where the can is just about as high as it is wide. In a flatter can the upright field has the lowest frequency, and in a taller one the field across does. The two horizontal lines never cross, because their frequencies have the ratio 2.405 to 3.832 in every can.",
  },
  plan: [
    "Find the pattern's number: 1.841 across, 2.405 upright, 3.832 up on one side and down on the other, 5.520 with a ring.",
    "The flat part is 4.77 × number ÷ radius, in GHz and centimeters.",
    "Is the field the same from floor to lid? Then you're done. If not, each half wave in the height adds a part of 15 ÷ h.",
    "Square both parts, add them, and take the square root.",
  ],
  say: {
    ask: "Why is the upright field the lowest mode of a flat can, while in a long can like a pipe it's the field across?",
    points: ["The upright field doesn't have to fit the height, so its frequency depends only on the radius", "The field across has to be zero at floor and lid, so half a wave has to fit in between", "In a flat can that half wave is short, and that takes a high frequency", "In a tall can it takes almost nothing, and the flat part of the field across is the smaller one"],
    model: "The upright field is the same from floor to lid, so the height doesn't matter to it. The field across runs along the floor and the lid, and metal forces it to zero there. So half a wave has to fit in between. In a flat can that's a very short wave, and it takes a high frequency. In a tall can it takes almost nothing, and then the field across wins, because its number for the distance to the wall is only 1.841, while the upright field's is 2.405.",
  },
  step: "Going deeper: in handy units",
  before: { lesson: "modes", what: "patterns that keep their shape, each with its own frequency, on strings and drums" },
  make: (r, level): Made | null => (level === 1 ? patterns1(r) : level === 2 ? patterns2(r) : patterns3(r)),
};

/** The patterns: name, number of the curve, and half waves in the height. */
const PATTERNS = {
  up: ["the upright field that's strongest at the center", 2.405], side: ["the upright field that's up on one side and down on the other", 3.832], ring: ["the upright field with a ring of opposite field around the center", 5.52], across: ["the field that runs straight across", 1.841],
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
    question: `In a round can, ${fromName} has a frequency of ${num(f)} GHz. What is the frequency of ${toName}, in GHz? The wall is at x = 2.405 for the field that's strongest at the center, at 3.832 for the one that's up on one side and down on the other, and at 5.520 for the one with a ring.`,
    right: { value: g, why: `The frequencies have the same ratio as the numbers: ${num(f)} × ${num(toN, 4)} ÷ ${num(fromN, 4)} = ${num(g)} GHz.` },
    wrong: [
      to === "up" ? { value: f / 2, why: "You halved it, as on a string, where the second frequency is twice the first. A can is round, and its numbers aren't whole multiples.", mistake: "whole-multiples", work: [`${num(f)} ÷ 2 = ${num(f / 2)} GHz`] } : { value: to === "side" ? 2 * f : 3 * f, why: `You took ${to === "side" ? "twice" : "three times"} the lowest frequency, as on a string. A can is round, and its numbers aren't whole multiples.`, mistake: "whole-multiples", work: [`${to === "side" ? 2 : 3} × ${num(f)} = ${num(to === "side" ? 2 * f : 3 * f)} GHz`] },
      { value: (f * fromN) / toN, why: "Your fraction is upside down. The pattern with the larger number needs a shorter wave, so it has the higher frequency.", mistake: "upside-down", work: [`${num(f)} × ${num(fromN, 4)} ÷ ${num(toN, 4)} = ${num((f * fromN) / toN)} GHz`] },
      { value: (f * PATTERNS[third][1]) / fromN, why: `You used ${num(PATTERNS[third][1], 4)}. That number belongs to another pattern, ${PATTERNS[third][0]}.`, mistake: "neighbor-number", work: [`${num(f)} × ${num(PATTERNS[third][1], 4)} ÷ ${num(fromN, 4)} = ${num((f * PATTERNS[third][1]) / fromN)} GHz`] },
    ],
    solution: ["At the wall, x = ω a/c is the pattern's number. It's the same can for both, so the radius is the same.", `So the frequencies have the ratio ${num(toN, 4)} to ${num(fromN, 4)}.`, `${num(f)} × ${num(toN, 4)} ÷ ${num(fromN, 4)} = ${num(g)} GHz.`],
    sense: `The new frequency is ${num(toN / fromN)} times the one you were given. ${to === "side" ? "The second frequency of a round drum has the same ratio to its first." : "On a string it would be a whole number, or one over a whole number."}`,
    proof: () => { const a = solve((x) => f - rhythm(from, x, 5, 0), 0.5, 80); return rhythm(to, a, 5, 0); },
  });
}

function patterns2(r: Random): Made | null {
  const a = pick(r, 2.5, 3, 4, 5, 6, 8, 10), h = pick(r, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25), across = r.chance(0.6), p: Pattern = across ? "across" : "up", K = across ? 8.78 : 11.47, one = K / a, two = 15 / h, f = hypot(one, two), other = across ? 11.47 / a : 8.78 / a;
  if (h / a > 5 || h / a < 0.6 || two < 0.3 * one) return null;
  return asked(r, "GHz", `f² = (${K}/a)² + (15/h)², with a and h in centimeters.`, {
    question: `A round can has a radius of ${num(a)} cm and a height of ${h} cm. ${across ? "What is the frequency of the field that runs straight across, from wall to wall, and fades to zero at the floor and the lid?" : "What is the frequency of the upright field that's strongest at the center but flips once between floor and lid, pointing up in the lower half and down in the upper half?"} ${across ? "Its flat part is 8.78 ÷ radius" : "Its flat part is 11.47 ÷ radius"}, in GHz and centimeters.`,
    right: { value: f, why: `The flat part is ${num(one)}, and the height gives 15 ÷ ${h} = ${num(two)}. The squares add: √(${num(one * one, 4)} + ${num(two * two, 4)}) = ${num(f)} GHz.` },
    wrong: [
      { value: one + two, why: "You added the two parts as plain numbers. But it's the bends that add, and they go as the squares of the frequencies.", mistake: "adds-plain", work: [`${num(one)} + ${num(two)} = ${num(one + two)} GHz`] },
      { value: one, why: `You left out the height. ${across ? "This field runs along the floor and the lid, where it has to be zero, so half a wave has to fit in between" : "This field flips between floor and lid, so half a wave has to fit in between"}.`, mistake: "stopped-early", work: [`${K} ÷ ${num(a)} = ${num(one)} GHz`] },
      { value: hypot(other, two), why: `You used ${across ? "11.47, the number for the upright field" : "8.78, the number for the field across"}. Each pattern has its own.`, mistake: "neighbor-number", work: [`${across ? "11.47" : "8.78"} ÷ ${num(a)} = ${num(other)}`, `√(${num(other * other, 4)} + ${num(two * two, 4)}) = ${num(hypot(other, two))} GHz`] },
      { value: hypot(one, 30 / h), why: "You fitted a whole wave into the height. From floor to lid there's only half a wave, and that gives 15 ÷ h.", mistake: "half-or-whole", work: [`30 ÷ ${h} = ${num(30 / h)}`, `√(${num(one * one, 4)} + ${num((30 / h) ** 2, 4)}) = ${num(hypot(one, 30 / h))} GHz`] },
    ],
    solution: [`By itself, the flat pattern would take ${K} ÷ ${num(a)} = ${num(one)} GHz.`, `By itself, half a wave between floor and lid would take 15 ÷ ${h} = ${num(two)} GHz.`, `The bends in the different directions add up, and each one goes as the square of a frequency: f² = ${num(one * one, 4)} + ${num(two * two, 4)} = ${num(f * f, 4)}.`, `The square root of that is ${num(f)} GHz.`],
    sense: across ? `The upright field that's the same from floor to lid is at 11.47 ÷ ${num(a)} = ${num(11.47 / a)} GHz. So here ${f < 11.47 / a ? "the field across has the lower frequency" : "that upright field has the lower frequency"}.` : `It has to be above ${num(one)} GHz, the frequency of the same field without the flip.`,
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
    const name = { up: "Upright, strongest at the center, the same from floor to lid", side: "Upright, up on one side and down on the other", across: "Straight across, from wall to wall", turned: "Upright, strongest at the center, flipped between floor and lid" } as const;
    const rule = { up: `11.47 ÷ ${num(a)}`, side: `18.28 ÷ ${num(a)}`, across: `√((8.78 ÷ ${num(a)})² + (15 ÷ ${num(h)})²)`, turned: `√((11.47 ÷ ${num(a)})² + (15 ÷ ${num(h)})²)` } as const;
    return {
      question: `A round can has a radius of ${num(a)} cm and a height of ${num(h)} cm. You raise the frequency from zero. Which pattern belongs to the ${place ? "second" : "first"} peak you find? The flat parts are 8.78, 11.47 and 18.28 ÷ radius, and half a wave in the height gives 15 ÷ height.`,
      right: { text: name[right], value: right, why: `It's at ${rule[right]} = ${num(notes[right])} GHz, and ${place ? `only one frequency is lower, ${num(notes[order[0]])} GHz` : `the next one is at ${num(notes[order[1]])} GHz`}.` },
      wrong: order.filter((k) => k !== right).map((k) => ({
        text: name[k], value: k, why: `That one's at ${rule[k]} = ${num(notes[k])} GHz. ${place && k === order[0] ? "It's the lowest of all, so it's the first peak." : `The one you want is at ${num(notes[right])} GHz.`}`,
        mistake: place && k === order[0] ? "stopped-early" : k === "across" ? "stopped-early" : k === "up" ? "forgot-the-wave" : "neighbor-number",
        ...(k === "across" && !(place && k === order[0]) && { work: [`8.78 ÷ ${num(a)} = ${num(8.78 / a)} GHz`, "That leaves out the height."] }),
      })).slice(0, 3),
      solution: [`The upright field that's the same from floor to lid: 11.47 ÷ ${num(a)} = ${num(notes.up)} GHz. Up on one side and down on the other: 18.28 ÷ ${num(a)} = ${num(notes.side)} GHz.`, `Half a wave in the height gives 15 ÷ ${num(h)} = ${num(15 / h)}. Straight across: √(${num((8.78 / a) ** 2, 4)} + ${num((15 / h) ** 2, 4)}) = ${num(notes.across)} GHz.`, `Upright, but flipped between floor and lid: √(${num((11.47 / a) ** 2, 4)} + ${num((15 / h) ** 2, 4)}) = ${num(notes.turned)} GHz.`, `In order: ${order.map((k) => num(notes[k])).join(", ")} GHz. So the ${place ? "second" : "first"} one is ${name[right].charAt(0).toLowerCase()}${name[right].slice(1)}.`],
      sense: `The height is ${ratio === 1 ? "equal to" : `${num(ratio)} times`} the radius. ${ratio > 2.03 ? "Above 2.03 times, the field across is the lowest of all." : "Below 2.03 times, the lowest of all is the upright field that's the same from floor to lid."}`,
      proof: () => [...kinds].map((k) => [k, k === "turned" ? rhythm("up", a, h, 1) : rhythm(k, a, h, k === "across" ? 1 : 0)] as const).sort((x, y) => x[1] - y[1])[place][0],
    };
  }
  const a = pick(r, 3, 4, 5, 6, 8), h = pick(r, 4, 5, 6, 8, 10, 12, 15), f1 = Number((11.47 / a).toPrecision(4)), f2 = Number(hypot(11.47 / a, 15 / h).toPrecision(4)), right = 15 / sqrt(f2 * f2 - f1 * f1);
  if (h / a > 3 || h / a < 0.7) return null;
  return asked(r, "cm", "Both frequencies have the same flat part. What does the flip add, and how do the two parts add up?", {
    question: `You can't open a round can, but you can measure its frequencies, and a bead on a thread tells you which pattern is which. The upright field that's the same from floor to lid rings at ${num(f1, 4)} GHz. The same field with one flip between floor and lid rings at ${num(f2, 4)} GHz. How high is the can inside, in cm?`,
    right: { value: right, why: `The squares add. So 15 ÷ h = √(${num(f2, 4)}² − ${num(f1, 4)}²) = ${num(15 / right)}, and h = ${num(right)} cm.` },
    wrong: [
      { value: 15 / (f2 - f1), why: "You subtracted the two frequencies. But it's their squares that add, so you have to subtract the squares.", mistake: "adds-plain", work: [`${num(f2, 4)} − ${num(f1, 4)} = ${num(f2 - f1)}`, `15 ÷ ${num(f2 - f1)} = ${num(15 / (f2 - f1))} cm`] },
      { value: 11.47 / f1, why: "That's the radius, which the first frequency gives you by itself. The second one gives you the height.", mistake: "stopped-early", work: [`11.47 ÷ ${num(f1, 4)} = ${num(11.47 / f1)} cm`] },
      { value: 2 * right, why: "You fitted a whole wave into the height. One flip means there's only half a wave between floor and lid.", mistake: "half-or-whole", work: [`30 ÷ ${num(15 / right)} = ${num(2 * right)} cm`] },
      { value: 15 / f2, why: "You used all of the second frequency for the height. Part of it belongs to the distance from the center to the wall.", mistake: "stopped-early", work: [`15 ÷ ${num(f2, 4)} = ${num(15 / f2)} cm`] },
    ],
    solution: ["Both frequencies have the same flat part. The second one also has half a wave in the height, and the squares add.", `So (15/h)² = ${num(f2 * f2, 4)} − ${num(f1 * f1, 4)} = ${num(f2 * f2 - f1 * f1)}.`, `The square root of that is ${num(15 / right)}, and that's 15/h.`, `h = 15 ÷ ${num(15 / right)} = ${num(right)} cm.`],
    sense: `And the first frequency gives you the radius: 11.47 ÷ ${num(f1, 4)} = ${num(11.47 / f1)} cm. So you've measured the inside of a closed can with just two frequencies.`,
    proof: () => { const R = solve((x) => f1 - rhythm("up", x, 5, 0), 1, 20); return solve((x) => f2 - rhythm("up", R, x, 1), 2, 40); },
  });
}

// ---------------------------------------------------------------- 8. Half waves between the walls

const halfWaves: Idea = {
  id: "half-waves", name: "Half waves between the walls",
  spot: "Waves run back and forth between walls or mirrors: hot and cold spots in an oven, the patterns in a box, or the frequencies a laser can have.",
  teach: [
    "Two people swing a long jump rope. They can make one loop, or two, or three, but never two and a half, because both ends are held. The rope swings up and down in each loop, and between two loops there's a point that stands still. An up loop and a down loop together make one whole wave, so one loop is half a wave.",
    "In an oven, the walls are the hands. Microwaves of 2.45 GHz are 30 ÷ 2.45 = 12.2 cm long, so a loop is 6.1 cm long, and the food gets hot in the middle of each one. From one hot spot to the next is one loop, 6.1 cm. In between there's a place where the field never swings, and the food there stays cold.",
    "In a box, the wave has to fit in all three directions at once, with m loops along the first side, n along the second and p along the third. Each direction has its own part of the frequency, 15 × loops ÷ length. The three directions are at right angles, so the squares add.",
    "The longer the box is compared with the wave, the closer together the frequencies are. Between the mirrors of a laser, 30 cm apart, there are about a million loops. One loop more or less only changes the frequency by a millionth.",
  ],
  see: {
    demo: { module: "waves", params: { harmonic: 3, length: 1.2 }, sliders: ["harmonic", "length"] },
    guess: "A string of 1.2 m swings in three loops. How long is a wave on it: 0.4, 0.8 or 1.2 m? And how many points between the ends stand still? Look at the string first, then at the wavelength.",
    saw: "The wavelength is 0.8 m, two loops of 0.4 m each, and two points between the ends stand still. If you make the string longer and keep the three loops, each loop gets longer and the frequency drops.",
  },
  plan: [
    "Find the wavelength in centimeters: 30 ÷ the frequency in GHz.",
    "One loop is half of that, and it's one loop from hot spot to hot spot.",
    "In a box, count the loops along each side. Each side gives 15 × loops ÷ length, in GHz and centimeters.",
    "Square them, add them, and take the square root.",
  ],
  say: {
    ask: "The oven sends in waves the whole time. Why don't they heat every part of the food equally?",
    points: ["The metal walls bounce the waves back", "Waves that run back and forth make a pattern that stands still", "In some places it swings strongly, and in others not at all", "The turntable carries the food through both"],
    model: "The waves don't just stream through the oven once and leave. The metal walls bounce them back again and again, and all of them together make a standing pattern, like the loops on a string. In some places the field swings strongly, and the food there gets hot. In others it never swings, and the food there stays cold. The pattern itself stays where it is, so the turntable carries the food through the hot and the cold places.",
  },
  step: "Cavities at work",
  before: { lesson: "modes", what: "why a string only swings in whole loops" },
  make: (r, level): Made | null => (level === 1 ? half1(r) : level === 2 ? half2(r) : half3(r)),
};

function half1(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [thing, f, stuffs] = r.pick([["A kitchen oven works at", 2.45, ["cheese", "chocolate", "butter"]], ["Big factory ovens work at", 0.915, ["wax", "butter", "wet cloth"]], ["A drying machine works at", 5.8, ["wet paper", "wet cloth"]], ["A lab oven works at", pick(r, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6), ["wax", "chocolate", "wet paper"]]] as const), wave = 30 / f, what = r.pick(stuffs);
    const given = r.chance(0.6);
    return asked(r, "cm", given ? "It's one loop from hot spot to hot spot." : "First find the wavelength, 30 cm ÷ the frequency in GHz.", {
      question: `${thing} ${num(f)} GHz. ${given ? `The waves are ${num(wave, 4)} cm long. ` : ""}There's no turntable, and a flat layer of ${what} shows hot spots. About how far apart are they?`,
      right: { value: wave / 2, why: `${given ? "" : `The wavelength is 30 ÷ ${num(f)} = ${num(wave, 4)} cm. `}The hot spots are half a wavelength apart: ${num(wave, 4)} ÷ 2 = ${num(wave / 2)} cm.` },
      wrong: [
        { value: wave, why: "That's a whole wavelength, from crest to crest. But a trough heats as well as a crest, so there are two hot spots in each wave.", mistake: "half-or-whole" },
        { value: wave / 4, why: "That's from a hot spot to the cold place next to it. The next hot spot is twice as far.", mistake: "half-or-whole", work: [`${num(wave, 4)} ÷ 4 = ${num(wave / 4)} cm`] },
        { value: 2 * wave, why: "You doubled the wavelength instead of halving it. Each wave has two loops, with a hot spot in each.", mistake: "upside-down", work: [`2 × ${num(wave, 4)} = ${num(2 * wave)} cm`] },
      ],
      solution: [...(given ? ["The walls bounce the waves back, and that makes a standing pattern of loops."] : [`The wavelength is 30 ÷ ${num(f)} = ${num(wave, 4)} cm.`]), "Each loop is half a wavelength long, and the field swings the most in the middle of it.", `So from one hot spot to the next, it's ${num(wave, 4)} ÷ 2 = ${num(wave / 2)} cm.`],
      sense: "In a real oven the waves run in many directions, so the spots are a bit irregular. But they're about this far apart.",
      proof: () => { const heat = (x: number) => sin((2 * PI * x) / wave) ** 2, tops: number[] = [], d = wave / 4000; for (let x = d; tops.length < 2; x += d) if (heat(x) >= heat(x - d) && heat(x) > heat(x + d)) tops.push(x); return tops[1] - tops[0]; },
    });
  }
  if (kind === 1) {
    const f = 2.45, d = r.int(56, 65) / 10, speed = 2 * d * f / 100, who = r.pick(PEOPLE);
    return asked(r, "hundred million m/s", "The wavelength is twice the distance between the spots. Multiply it by the frequency and you get the speed.", {
      question: `${who} takes the turntable out of a microwave oven and melts chocolate in it. The melted spots are ${num(d)} cm apart, and the label on the back says ${num(f)} GHz. What speed of light does ${who} get from that, in hundreds of millions of meters per second?`,
      right: { value: speed * 10, why: `The wavelength is 2 × ${num(d)} = ${num(2 * d)} cm. Multiply by ${num(f)} billion per second, and you get ${num(round(speed * 10))} hundred million meters per second.` },
      wrong: [
        { value: speed * 5, why: "You used the distance between the spots as the wavelength, but it's only half of it.", mistake: "half-or-whole", work: [`${num(d / 100)} m × ${num(f)} × 10⁹ = ${num((d / 100) * f * 1e9)} m/s, or ${num(speed * 5)} hundred million`] },
        { value: speed * 20, why: "You doubled the distance twice. From spot to spot is one loop, and two loops make a wave.", mistake: "half-or-whole", work: [`4 × ${num(d)} = ${num(4 * d)} cm`, `${num((4 * d) / 100)} m × ${num(f)} × 10⁹ = ${num((4 * d) / 100 * f * 1e9)} m/s, or ${num(speed * 20)} hundred million`] },
        { value: speed, why: "The digits are right, but the power of ten slipped. A billion is 10⁹, and a centimeter is 0.01 m.", mistake: "neighbor-number", work: [`${num((2 * d) / 100)} × ${num(f)} = ${num(round(speed))}`] },
      ],
      solution: [`From spot to spot is one loop, half a wave. So the wavelength is 2 × ${num(d)} = ${num(2 * d)} cm, or ${num((2 * d) / 100)} m.`, `Every second, ${num(f)} × 10⁹ of these waves go by.`, `The speed is ${num((2 * d) / 100)} × ${num(f)} × 10⁹ = ${num(round(speed * 1e9))} m/s, or ${num(round(speed * 10))} hundred million meters per second.`],
      sense: `The true value is 2.998. ${abs(speed * 10 - 2.998) < 0.1 ? "Not bad for a bar of chocolate." : "With chocolate you can't measure the spots any better than to a few millimeters."}`,
      proof: () => { let way = 0; const swings = 1000; for (let i = 0; i < swings; i++) way += (2 * d) / 100; return way / (swings / (f * 1e9)) / 1e8; },
    });
  }
  const f = pick(r, 2.45, 2.45, 0.915, 5.8, 3), wave = 30 / f, q = pick(r, 1, 2, 3, 4, 5, 6), d = (q * wave) / 4, hot = q % 2 === 1, thing = r.pick(["pea", "marshmallow", "raisin", "piece of cheese", "drop of water"]);
  return {
    question: `Waves of ${num(f)} GHz run straight at a metal wall and bounce back, which makes a standing wave in front of it. They're ${num(wave, 4)} cm long, and right at the wall the electric field is zero. You hold a ${thing} ${num(d)} cm in front of the wall. What happens to it?`,
    right: { text: hot ? "It gets hot, because the field swings the most there" : "It stays cold, because the field never swings there", value: hot ? "hot" : "cold", why: `${num(d)} cm is ${q === 1 ? "a quarter" : `${q} quarters`} of a wave. Counting from the wall, the ${hot ? "odd quarters are in the middle of a loop" : "even quarters are between two loops"}.` },
    wrong: [
      { text: hot ? "It stays cold, because the field never swings there" : "It gets hot, because the field swings the most there", value: hot ? "cold" : "hot", why: hot ? "The still places are whole loops away from the wall, and this one is in the middle of a loop." : "The hot places are in the middle of the loops. This one is a whole number of loops from the wall, where nothing swings.", mistake: "half-or-whole" },
      { text: "It gets warm, just as it would anywhere in front of the wall", value: "even", why: "The wave coming in and the one going back make a pattern that stands still. It swings strongly in some places and not at all in others.", mistake: "stream-not-pattern" },
    ],
    solution: ["The wave coming in and the one bouncing back add up to loops that stand still. Right at the wall there's no swing, because the metal doesn't allow any.", `Each loop is ${num(wave, 4)} ÷ 2 = ${num(wave / 2)} cm long. So the still places are at 0, ${num(wave / 2)}, ${num(wave, 4)} cm and so on, and the middles of the loops are at ${num(wave / 4)}, ${num((3 * wave) / 4)} cm and so on.`, `${num(d)} cm is ${hot ? "in the middle of a loop" : "one of the still places"}.`],
    sense: "Food right next to the metal wall of an oven never gets very hot. That's one reason for the glass plate under it.",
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
    return asked(r, "GHz", "Each side gives 15 × loops ÷ length. Then square, add, and take the square root.", {
      question: `${pick(r, "The inside of an oven", "A metal box", "The inside of a microwave oven")} is ${sides[0]} by ${sides[1]} by ${sides[2]} cm. One of its patterns has ${say(loops[0])} along the first side, ${say(loops[1])} along the second and ${say(loops[2])} along the third. What is its frequency, in GHz?`,
      right: { value: f, why: `The sides give ${parts.map((p) => num(p)).join(", ")}. The squares add up to ${num(f * f, 4)}, and the square root is ${num(f)} GHz.` },
      wrong: [
        { value: parts.reduce((x, y) => x + y, 0), why: "You added the three parts as plain numbers. The sides are at right angles, so it's the squares that add.", mistake: "adds-plain", work: [`${used.map((p) => num(p)).join(" + ")} = ${num(parts.reduce((x, y) => x + y, 0))} GHz`] },
        { value: 2 * f, why: "You counted each loop as a whole wave. It's only half a wave, which gives 15 instead of 30.", mistake: "half-or-whole", work: [`30 instead of 15 gives ${used.map((p) => num(2 * p)).join(", ")}`, `√(${used.map((p) => num(4 * p * p, 4)).join(" + ")}) = ${num(2 * f)} GHz`] },
        { value: f * f, why: "That's the sum of the squares. You still have to take the square root.", mistake: "stopped-early", work: [`${used.map((p) => num(p * p, 4)).join(" + ")} = ${num(f * f, 4)}`] },
        { value: max(...parts), why: "That's just one side. The wave has to fit along the other sides at the same time.", mistake: "stopped-early" },
      ],
      solution: [`Along the first side: 15 × ${loops[0]} ÷ ${sides[0]} = ${num(parts[0])}.`, `Along the second: 15 × ${loops[1]} ÷ ${sides[1]} = ${num(parts[1])}. Along the third: 15 × ${loops[2]} ÷ ${sides[2]} = ${num(parts[2])}.`, `The bends in the three directions add up, and they go as the squares: ${used.map((p) => num(p * p, 4)).join(" + ")} = ${num(f * f, 4)}.`, `The square root of that is ${num(f)} GHz.`],
      sense: abs(f - 2.45) < 0.06 ? "That's close to the 2.45 GHz of the oven's magnetron, so it can set this pattern ringing." : "An oven's magnetron runs close to 2.45 GHz, so it will hardly set this pattern ringing.",
      proof: () => boxRhythm(sides, loops),
    });
  }
  const [thing, L, lambda] = r.pick([["The two mirrors of a red laser", pick(r, 15, 20, 30, 40), 633], ["The two mirrors of a green laser", pick(r, 10, 20, 25, 50), 532], ["The two ends of a small crystal laser", pick(r, 0.5, 0.8, 1), 1064], ["The two mirrors of a big carbon dioxide laser", pick(r, 100, 150, 200), 10600]] as const), N = (2 * L * 1e7) / lambda;
  return asked(r, "loops", "One loop is half a wavelength. A millionth of a millimeter is 10⁻⁷ cm.", {
    question: `${thing} are ${num(L)} cm apart. The light between them has a wavelength of ${num(lambda)} millionths of a millimeter. About how many loops of the standing wave fit between them?`,
    right: { value: N, why: `A loop is ${num(lambda / 2)} millionths of a millimeter long, and ${num(L)} cm ÷ (${num(lambda / 2)} × 10⁻⁷ cm) = ${num(N)}.` },
    wrong: [
      { value: N / 2, why: "That's how many whole waves fit. Each of them has two loops.", mistake: "half-or-whole", work: [`${num(L)} ÷ (${num(lambda)} × 10⁻⁷) = ${num(N / 2)}`] },
      { value: 2 * N, why: "You halved the loop once more. A loop is half a wavelength, not a quarter.", mistake: "half-or-whole", work: [`${num(L)} ÷ (${num(lambda / 4)} × 10⁻⁷) = ${num(2 * N)}`] },
      { value: N / 1000, why: "The digits are right, but the power of ten slipped. A millionth of a millimeter is 10⁻⁶ mm, and that's 10⁻⁷ cm.", mistake: "neighbor-number", work: [`${num(N / 1000)} would be right for mirrors a thousand times closer`] },
    ],
    solution: [`A loop is half a wavelength: ${num(lambda)} ÷ 2 = ${num(lambda / 2)} millionths of a millimeter.`, `In centimeters, that's ${num((lambda / 2) * 1e-7)}.`, `${num(L)} ÷ (${num((lambda / 2) * 1e-7)}) = ${num(N)} loops.`],
    sense: "A kitchen oven has only three to five loops along a side. For light, even a small gap is enormous.",
    proof: () => { let n = 0, at = 0; const loop = (lambda / 2) * 1e-7, jump = 1000 * loop; while (at + jump <= L) { at += jump; n += 1000; } return n + (L - at) / loop; },
  });
}

function half3(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const L = pick(r, 10, 15, 20, 25, 30, 50, 60, 75, 100), step = 15000 / L, wide = pick(r, 900, 1500, 2000, 3000, 5000), count = wide / step;
    if (count < 1.6 || count > 30) return null;
    const twice = r.chance(0.5);
    if (twice) return asked(r, "MHz", "Add one more loop between the mirrors. How much does the frequency change?", {
      question: `The mirrors of a laser are ${L} cm apart. Only light with a whole number of loops between them can build up. How far apart are two neighboring frequencies that fit, in MHz?`,
      right: { value: step, why: `N loops need the frequency N × c ÷ (2 × length). One more loop adds c ÷ (2 × length) = 30,000 ÷ ${2 * L} = ${num(step)} MHz, because light goes 30,000 cm in a millionth of a second.` },
      wrong: [
        { value: 2 * step, why: "You added a whole wave, but one more loop is only half a wave.", mistake: "half-or-whole", work: [`30,000 ÷ ${L} = ${num(2 * step)} MHz`] },
        { value: step * 2 * PI, why: "That's the step in ω, in millions of radians per second. In hertz it's 6.283 times less.", mistake: "swings-radians", work: [`6.283 × ${num(step)} = ${num(step * 2 * PI)}`] },
        { value: step / 2, why: "You divided by 2 twice. A loop is half a wave, not a quarter.", mistake: "half-or-whole", work: [`30,000 ÷ ${4 * L} = ${num(step / 2)} MHz`] },
      ],
      solution: [`With N loops, the wavelength is 2 × ${L} ÷ N cm.`, `The frequency is c divided by that, or N × 30,000 ÷ ${2 * L} MHz, because light goes 30,000 cm in a millionth of a second.`, `So each extra loop adds 30,000 ÷ ${2 * L} = ${num(step)} MHz.`],
      sense: `Red light is at 474 million MHz, so a laser's frequencies are very close together compared with the frequency of the light itself.`,
      proof: () => { const at = (N: number) => (C0 * 1000) / ((2 * L) / N); return at(100001) - at(100000); },
    });
    return asked(r, "", "First find the step from one frequency to the next. How many of those steps fit into the band?", {
      question: `The mirrors of a laser are ${L} cm apart. The gas between them can amplify light in a band ${num(wide)} MHz wide, but only light with a whole number of loops between the mirrors can build up. How many steps from one such frequency to the next fit into the band?`,
      right: { value: count, why: `The step is 30,000 ÷ ${2 * L} = ${num(step)} MHz, and ${num(wide)} ÷ ${num(step)} = ${num(count)}.` },
      wrong: [
        { value: count / 2, why: "You used whole waves for the step. One more loop is only half a wave more.", mistake: "half-or-whole", work: [`30,000 ÷ ${L} = ${num(2 * step)} MHz`, `${num(wide)} ÷ ${num(2 * step)} = ${num(count / 2)}`] },
        { value: step / wide, why: "Your fraction is upside down. You want to know how many small steps fit into the wide band.", mistake: "upside-down", work: [`${num(step)} ÷ ${num(wide)} = ${num(step / wide)}`] },
        { value: count * 2, why: "You used a quarter of a wave for a loop. A loop is half a wave.", mistake: "half-or-whole", work: [`30,000 ÷ ${4 * L} = ${num(step / 2)} MHz`, `${num(wide)} ÷ ${num(step / 2)} = ${num(2 * count)}`] },
      ],
      solution: [`With N loops, the wavelength is 2 × ${L} ÷ N cm, so the frequency is N × 30,000 ÷ ${2 * L} MHz.`, `One more loop adds ${num(step)} MHz.`, `So ${num(wide)} ÷ ${num(step)} = ${num(count)} steps fit into the band.`],
      sense: count > 5 ? "So this laser sends out several frequencies at once, much too close together for your eye to tell apart. To get just one, you'd move the mirrors closer together." : "If you moved the mirrors even closer together, only one frequency would be left.",
      proof: () => { const lam = (N: number) => (2 * L) / N, f0 = 474e6; let N = Math.floor(f0 / ((C0 * 1000) / (2 * L))), steps = 0, last = (C0 * 1000) / lam(N); const from = last; while (last < from + wide) { N++; const next = (C0 * 1000) / lam(N); steps += min(1, (from + wide - last) / (next - last)); last = next; } return steps; },
    });
  }
  if (kind === 1) {
    const [side, m] = r.pick([[33, 5], [33, 4], [32, 4], [36, 5], [40, 6], [40, 5], [29, 4], [30, 4]] as const), f = 2.45, wave = 30 / f, across = 1 / sqrt(max(1e-9, (1 / wave) ** 2 - (m / (2 * side)) ** 2));
    if (!(across > 0) || (1 / wave) ** 2 <= (m / (2 * side)) ** 2) return null;
    return asked(r, "cm", "The loops along one side fill that side exactly. How long is one of them?", {
      question: `In an oven ${side} cm wide you find ${m} rows of hot spots from the left wall to the right wall, all equally far apart. The waves are at ${f} GHz, so out in the open they'd be ${num(wave, 4)} cm long. How far apart are the rows?`,
      right: { value: side / m, why: `${m} loops fill the ${side} cm from wall to wall. So each loop is ${side} ÷ ${m} = ${num(side / m)} cm long.` },
      wrong: [
        { value: wave / 2, why: "That's half a wavelength out in the open. It would be right if the waves only ran straight from left to right. But they also run up and down and back and forth, and that makes the loops along one side longer.", mistake: "neighbor-number", work: [`${num(wave, 4)} ÷ 2 = ${num(wave / 2)} cm`] },
        { value: (2 * side) / m, why: "That's a whole wave along this side, and it has two rows of hot spots in it.", mistake: "half-or-whole", work: [`2 × ${side} ÷ ${m} = ${num((2 * side) / m)} cm`] },
        { value: side / (m + 1), why: `You left as much room at each wall as between the rows. But the field is zero at the wall, so from there to the first row it's only half a loop.`, mistake: "neighbor-number", work: [`${side} ÷ ${m + 1} = ${num(side / (m + 1))} cm`] },
      ],
      solution: ["The field is zero at both walls. In between there are whole loops, each with one row of hot spots in its middle.", `With ${m} rows there are ${m} loops, and together they're ${side} cm long.`, `So each loop is ${side} ÷ ${m} = ${num(side / m)} cm long, and that's how far apart the rows are.`],
      sense: `That's more than half a wavelength out in the open, ${num(wave / 2)} cm. The rest of the frequency, √(${f}² − ${num((15 * m) / side, 4)}²) = ${num(sqrt(f * f - ((15 * m) / side) ** 2))} GHz, comes from the loops in the other two directions.`,
      proof: () => { const heat = (x: number) => sin((m * PI * x) / side) ** 2, tops: number[] = [], d = side / 20000; for (let x = d; x < side; x += d) if (heat(x) >= heat(x - d) && heat(x) > heat(x + d)) tops.push(x); return (tops[tops.length - 1] - tops[0]) / (tops.length - 1); },
    });
  }
  const sides = r.pick([[33, 32, 21], [30, 25, 20], [40, 30, 20], [50, 40, 10], [24, 18, 10], [12, 9, 5], [300, 250, 200], [10, 8, 6], [60, 45, 40]] as const), [a, b, c] = r.shuffle(sides), [long, mid, short] = sides, f = hypot(15 / long, 15 / mid);
  return asked(r, "GHz", "You need one loop along two of the sides and none along the third. Which two?", {
    question: `A closed metal ${long > 100 ? "container" : "box"} is ${a} by ${b} by ${c} cm. A pattern in a box needs loops along at least two of the sides, but along the third the field can be even. What is the lowest frequency that can ring in it, in GHz?`,
    right: { value: f, why: `The lowest mode has one loop along each of the two longest sides and none along the shortest: √((15/${long})² + (15/${mid})²) = ${num(f)} GHz.` },
    wrong: [
      { value: hypot(15 / long, 15 / mid, 15 / short), why: "You put a loop along all three sides. But one of them doesn't need any, and a loop along the shortest side adds the most.", mistake: "height-counts", work: [`√(${num((15 / long) ** 2)} + ${num((15 / mid) ** 2)} + ${num((15 / short) ** 2)}) = ${num(hypot(15 / long, 15 / mid, 15 / short))} GHz`] },
      { value: 15 / long, why: "You only put a loop along the longest side. But then the field would have to run along some of the walls, and metal doesn't allow that.", mistake: "metal-rule", work: [`15 ÷ ${long} = ${num(15 / long)} GHz`] },
      { value: 15 / long + 15 / mid, why: "You added the two parts as plain numbers. The sides are at right angles, so it's the squares that add.", mistake: "adds-plain", work: [`${num(15 / long)} + ${num(15 / mid)} = ${num(15 / long + 15 / mid)} GHz`] },
      { value: 2 * f, why: "You counted whole waves, but one loop is only half a wave.", mistake: "half-or-whole", work: [`√((30/${long})² + (30/${mid})²) = ${num(2 * f)} GHz`] },
    ],
    solution: ["Every loop raises the frequency. One loop along a side gives 15 ÷ length.", "Two of the sides need at least one loop each, because the field has to be zero at the walls it runs along. Along the third side the field can be even.", `The two longest sides, ${long} and ${mid} cm, add the least. The field then points along the shortest side.`, `√(${num((15 / long) ** 2)} + ${num((15 / mid) ** 2)}) = ${num(f)} GHz.`],
    sense: `The wave is then ${num(30 / f)} cm long. ${long > 100 ? "Radio waves of a lower frequency can't ring in a container like this at all." : "Below this frequency nothing can ring in the box."}`,
    proof: () => min(boxRhythm(sides, [1, 1, 0]), boxRhythm(sides, [1, 0, 1]), boxRhythm(sides, [0, 1, 1])),
  });
}

export const coach: LessonCoach = {
  lesson: "cavities",
  mistakes,
  ideas: [realParts, roundAndRound, canNote, stillCircuit, whereFields, ringing, otherPatterns, halfWaves],
  questions: {
    // A coil of 10 millionths of a henry has 4 million-millionths of a farad between its turns.
    "1sp6p34": {
      idea: "real-parts", level: 2,
      typed: [
        { value: 1e3 / 6.3246, why: "That's ω, 158 million radians per second. A full swing is 6.283 radians, so you still have to divide by that.", mistake: "swings-radians", work: ["1 ÷ (6.32 × 10⁻⁹) = 1.58 × 10⁸, or 158 million"] },
        { value: 50.33, why: "You used 2/√(L C), which is the limit of the endless ladder in the last lesson. Here you have just one coil and one capacitor, so there's no 2.", mistake: "neighbor-number", work: ["2 ÷ (6.283 × 6.32 × 10⁻⁹) = 5.04 × 10⁷, or about 50.3 MHz"] },
        { value: 993, why: "You multiplied by 6.283 instead of dividing. There are fewer full swings than radians.", mistake: "swings-radians", work: ["1.58 × 10⁸ × 6.283 = 9.93 × 10⁸, or 993 million"] },
        { value: 12.58, why: "You divided by 12.57, but the rule has 2π under the fraction bar, and that's 6.283.", mistake: "neighbor-number", work: ["1.58 × 10⁸ ÷ 12.57 = 1.26 × 10⁷, or 12.6 MHz"] },
      ],
      solution: ["At the peak, the current through the wire and the current across the gaps are the same size: ω L = 1/(ω C). So ω = 1/√(L C).", "L C = 10⁻⁵ × 4 × 10⁻¹² = 4 × 10⁻¹⁷, and the square root of that is 6.32 × 10⁻⁹.", "ω = 1 ÷ (6.32 × 10⁻⁹) = 1.58 × 10⁸ radians per second.", "A full swing is 6.283 radians, so f is 1.58 × 10⁸ ÷ 6.283 = 2.52 × 10⁷ swings per second, or 25.2 MHz."],
      sense: "Well below 25 MHz this is a coil. FM stations are around 100 MHz, and up there it's a capacitor, whatever the label says.",
    },
    // At 100 MHz the field at the edge of these plates is about 1% weaker than in the center. At 200 MHz?
    "17gaixj": {
      idea: "round-and-round", level: 1, options: [{ mistake: "grows-evenly", work: ["Twice the frequency, twice the effect: 2 × 1% = 2%"] }, null, { mistake: "forgot-the-wave" }],
      solution: ["At twice the frequency, E changes twice as fast, so it makes twice as much B.", "That B also changes twice as fast, so each bit of it takes away twice as much from E.", "Two times two is four. The effect goes as ω², so it's about 4%."],
      sense: "The formula has the square in it: ω² r²/(4c²). The distance is squared too, so twice as far out the effect would also be four times as large.",
    },
    // At some frequency the edge of the plates has x = ω r/c = 0.4.
    "1y16vh": {
      idea: "round-and-round", level: 1,
      typed: [
        { value: 16, why: "You squared x but left out the 4. It takes two sums to get from E back to E, and each one brings a 2 under the fraction bar.", mistake: "stopped-early", work: ["0.4² = 0.16, or 16%"] },
        { value: 10, why: "You divided x by 4 but didn't square it. The frequency comes in twice, once from E to B and once from B back to E.", mistake: "grows-evenly", work: ["0.4 ÷ 4 = 0.1, or 10%"] },
        { value: 0.04, why: "0.04 is the fraction. As a percentage, it's a hundred times that.", mistake: "stopped-early", work: ["0.16 ÷ 4 = 0.04"] },
        { value: 96, why: "That's what is left of the field. The question asks how much weaker it is.", mistake: "stopped-early", work: ["100 − 4 = 96"] },
      ],
      solution: ["The first correction takes away the fraction x²/4.", "x² = 0.4 × 0.4 = 0.16, and a quarter of that is 0.04.", "As a percentage, that's 4%."],
      sense: "The next correction would give back x⁴/64 = 0.0004. That's a hundred times smaller, so the first one is enough.",
    },
    // Why can you put a metal wall where the electric field is zero, without changing anything?
    gnebx6: {
      idea: "can-note", level: 1, options: [null, { mistake: "metal-rule" }, { mistake: "metal-rule" }],
      solution: ["Metal is full of electrons that can move. An electric field along its surface would push them around, and their charges would change the whole field.", "So metal demands one thing: no electric field along it.", "At this distance the field is zero at every moment. Nothing pushes the electrons along the wall, so the wall changes nothing."],
      sense: "It's like holding a jump rope at a point that stands still anyway. Hold it anywhere else, and you ruin the swing.",
    },
    // A can has a radius of 5 cm. What is the frequency of its lowest upright swing, in GHz?
    "1k2mum4": {
      idea: "can-note", level: 1,
      typed: [
        { value: 1.15, why: "You put in the diameter, 10 cm. The rule measures from the center to the wall, and that's 5 cm.", mistake: "neighbor-number", work: ["11.5 ÷ 10 = 1.15 GHz"] },
        { value: 5 / 11.5, why: "Your fraction is upside down. That way, a larger can would have a higher frequency.", mistake: "upside-down", work: ["5 ÷ 11.5 = 0.435"] },
        { value: 14.43, why: "That's ω, in billions of radians per second. Divide by 6.283 to get full swings.", mistake: "swings-radians", work: ["2.405 × 30 ÷ 5 = 14.4"] },
        { value: 57.5, why: "You multiplied, but a larger can swings more slowly, so you have to divide by the radius.", mistake: "upside-down", work: ["11.5 × 5 = 57.5"] },
      ],
      solution: ["The wall has to stand at the first zero of the wavy curve: ω a/c = 2.405.", "In GHz and centimeters that becomes f = 2.405 × 30 ÷ (6.283 × a) = 11.5 ÷ a.", "11.5 ÷ 5 = 2.3 GHz."],
      sense: "The wave is then 30 ÷ 2.3 = 13 cm long, and the can is 10 cm wide. A cavity is always about as large as its wave.",
    },
    // Make the can twice as tall and keep its radius. How does the picture of a coil and a capacitor explain that the note stays?
    "1w6cj9r": {
      idea: "still-a-circuit", level: 2, options: [{ mistake: "lost-l-and-c", work: ["The frequency is the same, so nothing that sets it can have changed."] }, { mistake: "lost-l-and-c", work: ["Twice as tall is twice as large, so C doubles."] }, null],
      solution: ["The lid and the floor make C. They're now twice as far apart, so the same charge makes twice the voltage. That's half the capacitance.", "The wall and the space inside make L. The same current now fills twice the height with magnetic field, so there's twice the flux. That's twice the inductance.", "½ × 2 = 1, so L C is the same as before, and so is ω = 1/√(L C)."],
      sense: "Stack two equal cans and take out the metal between them. Both were ringing at the same frequency, and the tall can still does.",
    },
    // You want to start the upright swing in a can with a small loop of wire. Where do you put it?
    kjhbnf: {
      idea: "where-the-fields-are", level: 2, options: [{ mistake: "fields-swapped" }, { mistake: "lines-slide-past" }, null],
      solution: ["A loop works with the magnetic field, which has to pass through it.", "In this mode the magnetic field runs in level circles around the axis. It's zero at the center and strong toward the wall, so the loop belongs near the wall.", "If the loop lies flat, the level circles only slide along it. Stand it on edge, facing along the circles, and the field goes through."],
      sense: "For a straight wire it's the other way around. It belongs at the center, upright along the electric field.",
    },
    // A cavity rings at 3 GHz with a Q of 15,000. After how many microseconds is its energy down to 37%?
    ps4by2: {
      idea: "ringing", level: 2,
      typed: [
        { value: 5, why: "You divided by f instead of ω. That treats Q as a number of swings, but it counts radians, and each swing is 6.283 of them.", mistake: "swings-radians", work: ["15,000 ÷ (3 × 10⁹) = 5 × 10⁻⁶ s, or 5 microseconds"] },
        { value: 2387, why: "That's the number of full swings it makes in that time. Now find out how long they take.", mistake: "stopped-early", work: ["15,000 ÷ 6.283 = 2,390 swings"] },
        { value: 1.257, why: "Your fraction is upside down. A larger Q has to make it ring longer, not shorter.", mistake: "upside-down", work: ["1.885 × 10¹⁰ ÷ 15,000 = 1.257 × 10⁶, or 1.257 million"] },
        { value: 1.592, why: "That's when the size of the swing is down to 37%. The energy goes as its square, so it gets there in half the time.", mistake: "neighbor-number", work: ["2 × 15,000 ÷ (1.885 × 10¹⁰) = 1.592 × 10⁻⁶ s, or 1.592 microseconds"] },
      ],
      solution: ["Q is the number of radians until 37% of the energy is left.", "There are ω = 6.283 × 3 × 10⁹ = 1.885 × 10¹⁰ radians in each second.", "So it takes 15,000 ÷ (1.885 × 10¹⁰) = 7.96 × 10⁻⁷ s.", "That's 0.796 microseconds (millionths of a second)."],
      sense: "That's less than a millionth of a second, and still it has swung back and forth 2,390 times.",
    },
    // The lowest upright mode of a flat can is at 2 GHz. Where is the one with a ring of opposite field around the middle?
    kekvep: {
      idea: "other-patterns", level: 1,
      typed: [
        { value: 4, why: "You doubled the lowest frequency, as on a string. A can is round, and its zeros are at 2.405 and 5.520. The second is more than twice as far out.", mistake: "whole-multiples", work: ["2 × 2 = 4 GHz"] },
        { value: (2 * 2.405) / 5.52, why: "Your fraction is upside down. The pattern with more wiggles needs a shorter wave, so its frequency is higher.", mistake: "upside-down", work: ["2 × 2.405 ÷ 5.520 = 0.871 GHz"] },
        { value: 2.295, why: "That's how many times higher the frequency is. Now multiply it by the 2 GHz.", mistake: "stopped-early", work: ["5.520 ÷ 2.405 = 2.295"] },
        { value: (2 * 3.832) / 2.405, why: "3.832 is where the curve is level. That's the wall for the field that's up on one side and down on the other.", mistake: "neighbor-number", work: ["2 × 3.832 ÷ 2.405 = 3.19 GHz"] },
      ],
      solution: ["For the lowest upright mode, the wall is at the first zero of the curve, x = 2.405.", "For the one with a ring, it's at the second zero, x = 5.520. The can is the same, so ω has to be larger by just that factor.", "5.520 ÷ 2.405 = 2.295, and 2 × 2.295 = 4.59 GHz."],
      sense: "On a string the second frequency would be 4 GHz. In a round can the zeros aren't at even steps from the center, so it comes out higher.",
    },
    // A can has a radius of 4 cm and a height of 10 cm. What is the frequency of the field that lies straight across?
    b0m9v9: {
      idea: "other-patterns", level: 2,
      typed: [
        { value: 3.695, why: "You added the two parts as plain numbers. But it's the bends that add, and they go as the squares of the frequencies.", mistake: "adds-plain", work: ["2.195 + 1.5 = 3.695 GHz"] },
        { value: 2.195, why: "You left out the height. This field runs along the floor and the lid, where it has to be zero, so half a wave has to fit in between.", mistake: "stopped-early", work: ["8.78 ÷ 4 = 2.195 GHz"] },
        { value: 2.87, why: "That's the lowest upright field. The one straight across has its own number, 8.78, and it needs the height too.", mistake: "neighbor-number", work: ["11.47 ÷ 4 = 2.87 GHz"] },
        { value: 7.07, why: "That's the sum of the squares. You still have to take the square root.", mistake: "stopped-early", work: ["4.82 + 2.25 = 7.07"] },
      ],
      solution: ["By itself, the flat pattern would take 8.78 ÷ 4 = 2.195 GHz.", "By itself, half a wave between floor and lid would take 15 ÷ 10 = 1.5 GHz.", "The bends in the different directions add up, and they go as the squares: 4.82 + 2.25 = 7.07.", "The square root of that is 2.66 GHz."],
      sense: "The can's height is 2.5 times its radius. That's more than 2.03, so this field has the lowest frequency of all, below the 2.87 GHz of the upright one.",
    },
    // You build a copy of a can, twice as large in every direction. What happens to its notes?
    "1pcjs1y": {
      idea: "can-note", level: 1, options: [{ mistake: "forgot-the-wave" }, null, { mistake: "forgot-the-wave" }],
      solution: ["In the larger can every pattern is stretched by two, and it still fits the walls.", "So every wave is twice as long.", "Light still travels at the same speed, so with waves twice as long, only half as many go by in a second. Every frequency drops to half."],
      sense: "Drums and flutes do the same. In a copy twice the size, all the notes go down by an octave together.",
    },
    // Why do microwave ovens have a turning plate?
    "11j65o1": {
      idea: "half-waves", level: 1, options: [{ mistake: "stream-not-pattern" }, null, { mistake: "stream-not-pattern" }],
      solution: ["The metal walls bounce the waves back again and again, so they run in all directions at once.", "Waves that run back and forth add up to a standing pattern. In some places the field swings strongly, and in others it hardly swings at all.", "The pattern stays where it is, so the food has to move through it."],
      sense: "Without the turntable, one bite of a pizza can be hot and another, only a few centimeters away, still cold.",
    },
    // Melted spots in an oven are roughly half a wavelength apart. At 2.45 GHz the waves are 12.2 cm.
    vweujp: {
      idea: "half-waves", level: 1,
      typed: [
        { value: 12.2, why: "That's the whole wavelength. Crests and troughs both make heat, so there are two spots in each wave.", mistake: "half-or-whole" },
        { value: 3.05, why: "That's a quarter of a wavelength, from a hot spot to the cold place next to it.", mistake: "half-or-whole", work: ["12.2 ÷ 4 = 3.05 cm"] },
        { value: 24.4, why: "You doubled the wavelength instead of halving it.", mistake: "upside-down", work: ["12.2 × 2 = 24.4 cm"] },
      ],
      solution: ["The waves in the oven make a standing pattern of loops, and each loop is half a wavelength long.", "The field swings the most in the middle of each loop, and that's where the chocolate melts.", "So the spots are 12.2 ÷ 2 = 6.1 cm apart."],
      sense: "You can even measure the speed of light this way: 2 × 0.061 m × 2.45 × 10⁹ = 3 × 10⁸ m/s.",
    },
  },
};
