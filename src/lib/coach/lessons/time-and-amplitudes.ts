/** The coach for "Amplitudes in time". See README.md in the folder above. */
import type { Random } from "../random";
import { area, type Case, fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "still-means-rest", habit: "names", name: "Took stationary to mean standing still",
    thinking: "“Stationary” sounds like at rest, or cold, or without energy. And if something inside is moving, you'd expect the chances to move along with it.",
    why: [
      "Look at the lowest state of hydrogen. It's as stationary as anything can be, and yet its electron has about 13.6 eV of kinetic energy, enough for some 2,000 kilometers a second. If it stood still in one place, it would break the uncertainty principle.",
      "A river does the same thing. The water rushes by, but the view from the bridge stays the same for hours. “Stationary” describes the view, not the water.",
    ],
    fix: "Ask about the chances. If none of them changes with time, the state is stationary, no matter how much is moving inside.",
    always: "Stationary means that no chance changes. It doesn't mean at rest.",
  },
  {
    id: "amplitude-is-chance", habit: "names", name: "Mixed up the amplitude and the chance",
    thinking: "The amplitude is what all the formulas are about, so it's natural to think that you see whatever the amplitude does. But what you count depends on the square of its length.",
    why: [
      "The hand of an atom at rest goes around some 10²⁵ times a second. If the chance did that too, the atom would keep vanishing and coming back. It just sits there, because an arrow that turns keeps its length.",
      "The square matters for the size as well. If an arrow shrinks to a half, the chance goes down to a quarter. In powers of e, squaring doubles the power, so e^(−1) for the arrow is e^(−2) for the chance.",
    ],
    fix: "First add up all the arrows and see how long the sum is. Then square that length. The direction drops out.",
    always: "All you can ever count is the length of the arrow, squared.",
  },
  {
    id: "not-the-difference", habit: "change", name: "Used the energy instead of the difference",
    thinking: "The energy sets how fast the hand turns, so you took an energy straight from the question. For a single hand that's right, but you can never see a single hand turn.",
    why: [
      "Two runners are going around a track. How often they're side by side depends only on how much faster one of them is. If both speed up by 5 km/h, they still meet just as often.",
      "You're also free to choose where energy is zero. Count from the lowest level or from a faraway electron, and every energy gets a different value. If a swing depended on one energy alone, your choice would change the experiment. The difference is the same whatever you choose.",
    ],
    fix: "Find the two hands that are being compared, and subtract one energy from the other. That difference goes into the formula.",
    always: "Only differences in energy show up, so subtract before you do anything else.",
  },
  {
    id: "h-or-hbar", habit: "names", name: "Mixed up h and ħ",
    thinking: "Both are called Planck's constant, and they look alike in every formula. They only differ by a factor of 2π, and nothing in the letters tells you which one goes with turns and which with angles.",
    why: [
      "A wheel that makes one turn a second goes through an angle of 2π, about 6.28 radians, in that second. So there are two honest answers to “how fast”, and one is 6.28 times the other.",
      "E/h counts whole turns per second, and E/ħ gives the angle per second. A full swing or a full wavelength is one turn, so it needs h. An angle, a blur or a wave that fades needs ħ.",
    ],
    fix: "Ask what the question is about. Whole turns, swings and wavelengths need h. An angle or a power of e needs ħ.",
    always: "Whole turns go with h. Angles and powers of e go with ħ.",
  },
  {
    id: "evenly", habit: "scaling", name: "Used the wrong power",
    thinking: "Double one thing and the other doubles too, or drops to half. That feels like a safe guess anywhere. And when there is a square or a root, it's easy to put it in the wrong place.",
    why: [
      "Stack some sunglasses. If one pair lets a tenth of the light through, two pairs let through a hundredth and three a thousandth, not a thirtieth. Each pair takes its fraction of what's left, so the fractions multiply.",
      "A wavelength goes as one over the square root of the kinetic energy. Four times the energy is only twice the speed and twice the momentum, so the wave is half as long, not a quarter.",
    ],
    fix: "Find out where the quantity sits: under a root, squared, or in a power of e. Then test it with a factor of two.",
    always: "Before you double anything, find the root or the power it sits in.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction upside down",
    thinking: "You had the right numbers but put them together the wrong way around. With small numbers and powers of ten nothing looks suspicious, so it's easy to miss.",
    why: [
      "Try an extreme case. If two energies are almost equal, their hands drift apart very slowly, so one swing has to take very long. That's what you get with the tiny difference on the bottom. With it on top, almost equal energies would swing in no time.",
      "The units agree. Divide eV s by eV and you're left with seconds. Upside down you'd get one over seconds, and that's a rate, not a time.",
    ],
    fix: "Say in words what should happen when one of the numbers gets very small or very large. Then see if your fraction does that.",
    always: "Make one number tiny and see if the answer moves the right way.",
  },
  {
    id: "wrong-energy", habit: "names", name: "Put in the wrong energy",
    thinking: "There are several energies in this story: the total, the height of the hill, what's left for moving, and what's missing. They're all in eV, so it's easy to grab one when you need another.",
    why: [
      "Throw a ball upward with enough energy to rise 4 m. As it passes a ledge 3 m up, it has 1 m worth of energy left. You wouldn't work out its speed there from the 3 m or from the 4 m.",
      "The momentum depends on the kinetic energy that's left, E − V. The fading inside a wall depends on what's missing, V − E. And how fast the hand turns in time depends on the total E. Those are three questions with three energies.",
    ],
    fix: "Write three short lines: the total energy E, the height V, and the difference. Then decide which one the formula wants.",
    always: "Name the energy first: total, height, left over or missing.",
  },
  {
    id: "borrowed-energy", habit: "picture", name: "Thought it had to go over the top",
    thinking: "A ball can only get past a hill by going over the top. So if something turns up on the other side, it seems it must have had enough energy for a moment, borrowed or lost again later.",
    why: [
      "Look at the energy that comes out. Every alpha from uranium-238 has about 4.2 MeV. If one had been on top of the hill, at nearly 30 MeV, the hill would have pushed it out with nearly 30. Nobody has ever caught one like that.",
      "The energy is the same everywhere, because the whole wave turns at one rate. What the wall does is make the arrow shorter with every bit of thickness, and it may not get all the way to zero.",
    ],
    fix: "Leave the energy alone. Ask how much shorter the arrow is after the wall.",
    always: "The energy stays the same, and only the arrow gets shorter in the wall.",
  },
  {
    id: "crest-is-particle", habit: "names", name: "Took the crest for the particle",
    thinking: "When you look at a wave you see the crests moving, so their speed seems to be the speed of the thing itself. For a sound pulse in air the two really are the same.",
    why: [
      "Sweep a searchlight across some faraway clouds. The bright spot can race over them faster than light, and yet nothing travels along the clouds. Each bit of cloud is just lit from below.",
      "The crests of an endless wave are like that spot. They only show where the hands happen to point the same way. The particle is where the lump is, and the lump moves at the slope of energy against momentum, which is v.",
    ],
    fix: "Ask what could arrive somewhere and be noticed. That's the lump, at speed v. The crests go at c²/v.",
    always: "The crests go at c²/v and the particle at v. Multiply them and you get c².",
  },
  {
    id: "tired-atom", habit: "everyday", name: "Thought that atoms grow old",
    thinking: "People, lamps and batteries last about as long as they should, and then they're worn out. So after one average life it seems that half of the atoms should be gone, or all of them, and an old one should be due soon.",
    why: [
      "Throw 100 dice every minute and take away the sixes. On average a die lasts 6 minutes, but after 6 minutes about 33 are still there, not 0 and not 50. And a die that has survived 20 throws is no closer to a six than a new one.",
      "Atoms do the same. Every moment takes the same fraction of the ones that are left. After one average life that leaves 1/e, or 37 percent, and after two it's 14 percent.",
    ],
    fix: "Count the time in average lives, and multiply by 0.37 for each one. How long an atom has already lasted doesn't matter.",
    always: "Every average life leaves 37 percent of what was there before it.",
  },
  {
    id: "power-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "Your digits are right. But somewhere between 10⁻¹⁶ and 10⁻⁸, or nanometers and meters, or millionths and billionths, a power of ten went the wrong way. There are a lot of them to keep track of here.",
    why: [
      "Dividing by a small number makes things bigger. 10⁻¹⁶ divided by 10⁻⁸ is 10⁻⁸, because −16 − (−8) = −8. You know this from money: a dollar has 1 ÷ 0.01 = 100 cents.",
      "Compare with something you know. One oscillation of visible light takes about 2 × 10⁻¹⁵ s, and the wave of a slow electron is about as long as an atom is wide. Next to that, a result that's a million times off sticks out.",
    ],
    fix: "Do the digits and the powers of ten in two separate steps. When you divide, subtract the powers.",
    always: "Digits first, then powers of ten, then compare with something you know.",
  },
  {
    id: "wrong-border", habit: "limits", name: "Looked for the border in the wrong place",
    thinking: "Some things act like waves and others like balls, so there has to be a border somewhere. It sounds sensible to look for it at high speeds, at tiny distances, or where h no longer counts.",
    why: [
      "The electrons in an old television tube are tiny, and yet they fly like well-aimed balls, because the field there changes over centimeters. Send the same electrons at a crystal, where the energy changes within the width of an atom, and they make stripes.",
      "So it isn't the size of the thing that decides, or its speed. You have to compare two lengths: the wavelength, and the distance over which the potential energy changes.",
    ],
    fix: "Write down both lengths. If the wave is much shorter, it moves like a ball. If it's about as long, or longer, expect reflections, spreading and tunneling.",
    always: "Compare the wavelength with the distance over which V changes.",
  },
  {
    id: "another-question", habit: "reading", name: "Answered the question next door",
    thinking: "Your number is a real part of this story. But it's a step along the way, or the answer to a question right next to this one.",
    why: [
      "An atom with two levels has a lot of true numbers: two energies, their difference, the time for one swing, the time to the first zero, which is half of that, and the number of swings a second. They're all right, but only one is asked for.",
      "The unit usually gives it away. A rate isn't a time, and an energy that's left over isn't a wavelength.",
    ],
    fix: "Put your number into a full sentence with its unit, and hold that sentence next to the last line of the question.",
    always: "Say your number as a sentence, then compare it with the question.",
  },
  {
    id: "hidden-is-nothing", habit: "limits", name: "Thought what's hidden does nothing",
    thinking: "Nobody can see the hand, and there's no force, so it seems to be only a way of writing things down. Then nothing in an experiment could depend on it.",
    why: [
      "In 1975 neutrons were sent along two paths, one a few centimeters above the other. On either path alone there was nothing to see. But where the two came together, the beam got brighter or dimmer with the height, because the upper hand had turned a little less.",
      "It's true that one hand alone never shows. But two hands show how far they've drifted apart, and that's behind stripes, swings, colors and spins that turn.",
    ],
    fix: "Look for a second arrow that ends up in the same place. If there is one, the angle between the two counts.",
    always: "One hand is hidden, but two hands show their difference.",
  },
  {
    id: "hand-for-spin", habit: "names", name: "Mixed up one hand and the angle between",
    thinking: "Several angles are growing at once here: how far each hand has turned, the angle between the two hands, and how far the spin has turned in the room. They only differ by a factor of two, so it's easy to grab the wrong one.",
    why: [
      "Two people walk around a round table in opposite directions, and each goes a quarter of the way. Now they're half a table apart. So the angle between them is twice what each one has walked.",
      "The two hands of a spin do the same. Each turns by μB t/ħ, in opposite directions, so the angle between them is 2μB t/ħ. That's how far the spin has turned in the room, and the chance of finding it in its first direction is the squared cosine of half of that.",
    ],
    fix: "Ask which angle you have. For a spin, the angle between the two hands is how far it has turned in the room, and the chance is the squared cosine of half of it.",
    always: "The angle between the two hands is twice what each one has turned.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Went the opposite way",
    thinking: "Higher up means more energy, and more energy means a shorter wave. That's a good chain of thought, but it takes the height for kinetic energy. The height has to be paid for out of the kinetic energy.",
    why: [
      "Roll a ball up a slope. The higher it gets, the slower it goes. A slow thing has little momentum, and little momentum means a long wave.",
      "The same goes for bending. On the side where V is high the wave is longer, so that end of the crest gets ahead, and the wave swings toward the side where V is low. A ball would go that way too.",
    ],
    fix: "Follow the chain one step at a time: V goes up, kinetic energy goes down, momentum goes down, the wave gets longer.",
    always: "Going uphill, a particle slows down, loses momentum and gets a longer wave.",
  },
];

/** Planck's constant in eV times 10⁻¹⁵ s, and divided by 2π, as the lesson gives them. */
const H = 4.14, HBAR = 0.658;
const TURN = 2 * Math.PI;
const cos = (deg: number) => { const c = Math.cos((deg * Math.PI) / 180); return Math.abs(c) < 1e-12 ? 0 : c; };
/** A number with at most `d` places behind the point. */
const dec = (x: number, d = 3): string => { const size = Number(Math.abs(x).toFixed(d)); return `${x < 0 && size !== 0 ? "−" : ""}${size}`; };
/** An angle in degrees, to a tenth. */
const ang = (deg: number) => (deg >= 1000 ? num(Math.round(deg)) : dec(deg, 1));
/** A share in percent: three digits, or four if it ends there. */
const pct = (share: number) => { const four = Number((100 * share).toPrecision(4)); return Math.abs(four - 100 * share) < 1e-9 ? num(four) : num(Number((100 * share).toPrecision(3))); };
/** A number with its unit, as a choice. */
const said = (v: number, unit: string) => (v === 1 && unit.startsWith("times") ? "No difference at all" : `${Number.isInteger(v) && v >= 1e6 && v < 1e10 ? v.toLocaleString("en-US") : num(v)}${unit === "%" ? " percent" : unit === "°" ? "°" : unit && ` ${unit}`}`);
/**
 * Half of the time the number is typed, and half of the time it is chosen among two or three others, now smaller and now larger ones.
 * A unit with a power of ten in it is always typed, and so is a number that would always stand at the same place.
 */
function either(r: Random, unit: string, hint: string, made: Omit<Made, "typed">): Made {
  const right = made.right.value as number, apart = made.wrong.filter((w) => (w.value as number) >= 1e-3 && Math.abs((w.value as number) - right) > 0.06 * Math.max(right, w.value as number));
  const below = apart.filter((w) => (w.value as number) < right), above = apart.filter((w) => (w.value as number) > right), mixes: [number, number][] = [];
  for (let l = 0; l <= Math.min(3, below.length); l++) for (let h = 0; h <= Math.min(3 - l, above.length); h++) if (l + h >= 2) mixes.push([l, h]);
  if (unit.startsWith("× 10") || r.chance(0.5) || new Set(mixes.map((m) => m[0])).size < 2) return { ...made, typed: { unit, hint } };
  const [l, h] = r.pick(mixes), wrong = [...below.slice(0, l), ...above.slice(0, h)];
  return { ...made, right: { ...made.right, text: said(right, unit) }, wrong: made.wrong.filter((w) => wrong.includes(w)).map((w) => ({ ...w, text: said(w.value as number, unit) })) };
}

/** "1 billionth of an ampere", "1 turn": one of something is never in the plural. */
const single = (text: string) => text.replace(/(?<![\d.,−])1 (billion|million|thousand)ths\b/g, "1 $1th").replace(/(?<![\d.,−])1 (turn|wave|meter)s\b/g, "1 $1");
/** The same maker, with that put right in every line. */
const inWords = (make: Idea["make"]): Idea["make"] => (r, level) => {
  const m = make(r, level), choice = <T extends { text?: string; why: string; work?: string[] }>(c: T): T => ({ ...c, why: single(c.why), ...(c.text && { text: single(c.text) }), ...(c.work && { work: c.work.map(single) }) });
  return m && { ...m, question: single(m.question), right: choice(m.right), wrong: m.wrong.map(choice), solution: m.solution.map(single), sense: single(m.sense) };
};

/** Two arrows that turn at their own rates, followed in small steps of time: how long is their sum? `a` and `b` are their lengths, the rates are turns per unit of time. */
function twoHands(a: number, b: number, fast: number, slow: number, time: number): number {
  let [x1, y1, x2, y2] = [a, 0, b, 0];
  const steps = 4000, turn = (x: number, y: number, by: number) => [x * Math.cos(by) - y * Math.sin(by), x * Math.sin(by) + y * Math.cos(by)];
  for (let i = 0; i < steps; i++) { [x1, y1] = turn(x1, y1, (-TURN * fast * time) / steps); [x2, y2] = turn(x2, y2, (-TURN * slow * time) / steps); }
  return Math.hypot(x1 + x2, y1 + y2);
}

const HANDS: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const atom = r.pick(["hydrogen", "helium", "neon", "sodium"]), place = r.pick(["in the left half of the atom", "within a tenth of a nanometer of the nucleus", "above the nucleus rather than below it"]), wait = r.pick(["the next hour", "the next second", "the next thousand years"]);
      return {
        question: `${capital(/^[aeiou]/.test(atom) ? "an" : "a")} ${atom} atom is in its lowest level, with one definite energy, and nobody disturbs it. How does the chance of finding an electron ${place} change over ${wait}?`,
        right: ["Not at all, because every arrow keeps its length", "Every amplitude in this state turns with the same hand and keeps its length, so no chance changes."],
        wrong: [["It goes up and down E/h times a second", "That's how fast the hand turns. But the chance is the square of its length, and the length doesn't change.", "amplitude-is-chance"], ["It changes, because the electron is moving around", "The electron does have kinetic energy. But the chances all stay the same, like the view of a river that flows steadily.", "still-means-rest"]],
        solution: ["One definite energy means one hand, turning at the rate E/ħ.", "The amplitude for finding the electron at some spot is this hand times a number that doesn't depend on time.", "So the arrow turns and keeps its length. The chance is that length squared, and it stays the same forever."],
        sense: "The atoms in a pebble have been doing this for billions of years, and it's still a pebble.",
        because: "If a chance did change, you could use the atom as a clock, and then its energy couldn't have exactly one value.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), what = r.pick(["the lowest state of hydrogen", "the lowest state of a helium atom", "the lowest state of an electron in a tiny trap"]);
      return {
        question: `${who} reads that ${what} is a “stationary state” and draws a conclusion from it. Which conclusion is right?`,
        right: ["None of its chances changes with time", "That's exactly what the word means, and it holds for anything you could measure. The hidden hand keeps turning."],
        wrong: [["The electron in it doesn't move", "It has plenty of kinetic energy. Holding it still would even break the uncertainty principle.", "still-means-rest"], ["Its amplitude is a fixed arrow that doesn't turn", "The arrow turns all the time, at the rate E/ħ. It's the length that stays fixed.", "amplitude-is-chance"]],
        solution: ["The amplitude of a state with a definite energy turns like the hand of a clock.", "Its length stays the same, and every chance is a length squared.", "So nothing you could measure changes, and that's what we call stationary."],
        sense: "The word describes what you see from outside. It says nothing about what's going on inside.",
        because: "The word was made for the chances: a state that gives off no light and never changes, even though its electron has kinetic energy.",
      };
    },
    (r) => {
      const [a, b] = r.shuffle(r.some(PEOPLE, 2)), shift = r.pick([13.6, 5.1, 10.4, 24.6]);
      return {
        question: `${a} counts the energies of an atom from its lowest level, and ${b} counts them from a faraway electron at rest. That makes all of ${b}'s energies ${shift} eV lower. Both work out the chances of finding the electron in different places. Who gets them right?`,
        right: ["Both do, and they get the same chances", "The shift turns every arrow by the same extra angle, so the sum turns too and keeps its length."],
        wrong: [[`Only ${b}, because there is one true zero of energy`, "Nobody has ever found one. Every experiment depends on differences, and those are the same for both.", "not-the-difference"], [`Both are right, but for ${a} everything happens faster`, "The hands do turn faster there. But nothing you can see depends on one hand alone.", "amplitude-is-chance"]],
        solution: [`Adding ${shift} eV to every energy gives every arrow the same extra factor of length 1.`, "You can pull that factor out of the sum. It turns the sum but doesn't stretch it.", "The chance is the length squared, so it's the same for both."],
        sense: "Heights work the same way. You can measure them from sea level or from the floor, and a fall takes just as long.",
        because: "Draw the arrows on a sheet of paper and turn the paper. Every length, and every angle between two arrows, stays as it was.",
      };
    },
    (r) => {
      const gap = r.pick([1.6, 1.9, 2.1, 2.5, 4.9]), more = num(round(gap / H, 3));
      return {
        question: `Two atoms of the same kind are at rest. One is in its lowest level, and the other has been lifted ${gap} eV higher. How do their hidden hands compare?`,
        right: [`The hand of the higher one makes about ${more} × 10¹⁵ more turns a second`, "The hand responds to all the energy, and the lifted atom has a little more of it."],
        wrong: [["Both turn alike, since both atoms are at rest", "Being at rest doesn't mean having no energy. All of it counts for the hand, including what's stored inside.", "still-means-rest"], [`The hand of the higher one makes about ${num(round(gap / HBAR, 3))} × 10¹⁵ more turns a second`, "That's the extra angle in radians, with 2π for each turn. To get turns, divide by h instead of ħ.", "h-or-hbar"]],
        solution: ["The hand goes around E/h times a second, where E is the total energy.", `The lifted atom has ${gap} eV more, so its hand makes ${gap} eV / h more turns a second.`, `With h = 4.14 × 10⁻¹⁵ eV s, that's ${more} × 10¹⁵ more turns.`],
        sense: "Both hands turn far faster than that, because m c² is so large. But only the difference will ever show up, as the frequency of the light between the two levels.",
        because: "The light that the lifted atom gives off on its way down oscillates exactly this often each second, and that's the difference between the two rates.",
      };
    },
    {
      question: "“An atom in a state of definite energy is doing nothing.” What's a fair answer to that?",
      right: ["Half right. Nothing shows, but its amplitude keeps turning", "Nothing you could measure changes. The turning stays hidden as long as there's only one hand."],
      wrong: [["That's right. Nothing at all happens until it's disturbed", "Then adding a second energy couldn't make anything swing. The swing comes from hands that were turning all along.", "hidden-is-nothing"], ["That's wrong. Its energy goes up and down around an average", "A definite energy means that every measurement gives the same value.", "still-means-rest"]],
      solution: ["The rule says that the amplitude is an arrow turning at the rate E/ħ.", "Its length stays the same, so nothing you can see changes.", "Bring in a second energy, and the angle between the two hands grows. Then the turning shows."],
      sense: "It's like a clock with one hand and no numbers, in a room without a window. It runs, but you can't tell the time by it.",
      because: "When two beams that went through different potentials are joined, the shift between them measures exactly how far each hand has turned.",
    },
  ],
  2: [
    (r) => {
      const middle = r.pick([2, 3, 4, 5]), off = r.pick([0.5, 1, 1.5]), [a, b] = r.shuffle(["A", "B"]);
      return {
        question: `Atom ${a} is in one level with ${middle} eV. Atom ${b} has equal amplitudes for two levels, with ${num(middle - off)} eV and ${num(middle + off)} eV. The average energy is ${middle} eV for both. In which atom can a chance change with time?`,
        right: [`Only in atom ${b}, because it has two energies`, "It has two hands that turn at different rates, so the angle between them grows."],
        wrong: [["In both, because both have energy", `Atom ${a} has a hand that turns, but nothing to compare it with. One hand never shows.`, "amplitude-is-chance"], ["In neither, because the average energy is conserved", "It is conserved, but the two hands still drift apart. The chance of finding the electron on one side swings.", "not-the-difference"]],
        solution: [`Atom ${a} has one energy, so it has one hand. Its length stays the same, and nothing changes.`, `Atom ${b} has two hands, with a difference of ${num(2 * off)} eV.`, "They point the same way, then opposite ways, then the same way again. Ask a question where both arrows count, and the chance swings.", `One swing takes h / ${num(2 * off)} eV, about ${num(H / (2 * off))} × 10⁻¹⁵ s.`],
        sense: "Whenever anything in the world changes, there are at least two different energies behind it.",
        because: `Count the energies from ${middle} eV. Then the hand of atom ${a} doesn't turn at all, while the two hands of atom ${b} still turn, in opposite directions.`,
      };
    },
    (r) => {
      const volts = r.pick([50, 200, 1000, 5000]), sign = r.pick(["negative", "positive"]);
      return {
        question: `An electron is flying around inside a hollow metal box. The box is slowly charged to ${num(volts)} volts, ${sign}. There's no electric field inside. What can the electron notice?`,
        right: ["Nothing, because all its hands get the same extra turn", "They turn at a different rate now, but all by the same amount. Extra turning that's the same for every arrow drops out of every chance."],
        wrong: [[`Its wave gets ${sign === "negative" ? "longer" : "shorter"}, because its potential energy has changed`, "Nothing pushed it, so its speed and its wavelength stayed the same. The total energy changed along with the potential energy.", "wrong-energy"], ["It gets pushed toward the wall", "A push needs a field, which means a place where the potential energy slopes. Inside the box it's level everywhere.", "wrong-energy"]],
        solution: ["The potential energy V is the same everywhere in the box, and level ground gives no force.", "The hand turns with the total energy, so every arrow gets the same extra factor e^(−iVt/ħ).", "A common factor of length 1 doesn't change any chance."],
        sense: "In 1836 Michael Faraday climbed into a big box covered with metal and had it charged until sparks flew off it. He tested everything inside with his most sensitive instruments and found nothing.",
        because: "Moving the zero of energy by the same amount for everything is just a choice we make, and our choice can't push an electron.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [e1, e2, add] = r.pick([[1, 3, 2], [2, 5, 3], [1, 4, 5], [2, 4, 4]] as const);
      return {
        question: `An atom is in a mixture of two levels, ${e1} eV and ${e2} eV. ${who} finds a field that raises only the upper level, by ${add} eV, and says, “We can put zero anywhere, so this makes no difference.” What happens to the swings?`,
        right: ["They get faster, because the difference has grown", `The difference goes from ${e2 - e1} eV to ${e2 - e1 + add} eV, and the swings speed up with it.`],
        wrong: [["Nothing. Adding energy never shows", "That's true if you add the same to every energy. Here only one of the two went up.", "hidden-is-nothing"], ["They get slower, because the levels are farther apart now", "Nothing has to travel between the levels. A bigger difference makes the two hands drift apart faster.", "upside-down"]],
        solution: ["You're only free to shift all the energies together.", `Here one hand turns faster than before and the other doesn't. The difference was ${e2} − ${e1} = ${e2 - e1} eV, and now it's ${e2 + add} − ${e1} = ${e2 - e1 + add} eV.`, `The chance swings (difference) ÷ h times a second, so it swings ${num((e2 - e1 + add) / (e2 - e1))} times as fast.`],
        sense: "This is how you can measure a weak magnetic field with atoms. The field moves two levels apart, and the swings tell you by how much.",
        because: "The color of the light between the two levels changes too, and light with a bigger energy difference has a higher frequency.",
      };
    },
    (r) => {
      const [what, ...pair] = r.pick([["electrons", "a hole in the wall between two metal rooms with different voltages", "the first room", "the second"], ["electrons", "the surface of a block of metal", "the space outside", "the metal"], ["neutrons with their spins lined up", "the edge of a strong magnetic field", "the space in front", "the field"], ["neutrons", "the surface of a block of metal", "the space outside", "the metal"]] as const);
      return {
        question: `A steady stream of ${what} goes through ${pair[0]}. The potential energy in ${pair[1]} is different from that in ${pair[2]}. What's the same on both sides?`,
        right: ["The rate at which the hands turn", "If the rates were different, neighbors at the border would drift out of step, and the chances there would change with time."],
        wrong: [["The distance from crest to crest", "That's the wavelength. It depends on the momentum, and that changes, because a different amount of kinetic energy is left.", "wrong-energy"], [`The speed of the ${what.split(" ")[0]}`, "Where the potential energy is higher, less kinetic energy is left. So the speed changes.", "wrong-energy"]],
        solution: ["Steady means that no chance changes with time, and that includes the border.", "So two hands on the two sides have to stay in step forever, which means they turn at the same rate.", "The rate is E/h, so the total energy is the same on both sides. That's conservation of energy.", "The kinetic energy is E − V, and that's different."],
        sense: "Light does this too. When a beam enters glass, its frequency stays the same and its wavelength changes.",
        because: "Every crest that arrives at the border sends one crest on. So as many leave each second as come in.",
      };
    },
    (r) => {
      const place = r.pick(["at the counter behind two slits", "at a crystal", "on a film"]), who = r.pick(PEOPLE);
      return {
        question: `${who} sends electrons one by one, all with the same energy. Bright and dark places appear ${place}. The hands turn some 10²⁰ times a second. Why doesn't the pattern flicker?`,
        right: ["The arrows at each place turn together", "They have the same energy, so they turn at the same rate, and their sum keeps its length. The angles between them come from the lengths of the paths and stay fixed."],
        wrong: [["It does flicker, only too fast for the eye", "Even the fastest counter wouldn't see it. The length of the sum doesn't change at all.", "amplitude-is-chance"], ["The hands stop when the electron lands", "Nothing has to stop. A turning arrow has the same length at every moment, and only the length counts.", "amplitude-is-chance"]],
        solution: ["Every path to a place brings an arrow, and they all turn at the same rate E/ħ.", "So they turn together, like arrows drawn on one sheet of paper that you turn.", "The angle between them depends only on the lengths of the paths. So the sum keeps its length, and the pattern stands still."],
        sense: "If you made each electron a mixture of two energies, the pattern really could shift with time.",
        because: "You can pull the common factor e^(−iEt/ħ) out of the sum, and its length is 1 at every moment.",
      };
    },
  ],
  3: [
    (r) => {
      const f = r.pick([0.1, 0.24, 0.5, 0.8, 1.5]), gap = num(round(H * f, 3)), [thing, side] = r.pick([["A molecule", "one of its electrons on the left"], ["An atom", "its electron on the left"], ["An electron in a tiny box", "it in the left half"]] as const);
      return {
        question: `${thing} is left alone. The chance of finding ${side} swings, ${num(f)} × 10¹⁵ times a second. What does that tell you?`,
        right: [`It has amplitudes for energies ${gap} eV apart`, "One energy alone gives chances that never change. The rate of the swing is the difference divided by h."],
        wrong: [[`It has one energy, and that is ${gap} eV`, "With one energy nothing would swing. The rate tells you the difference between two energies.", "not-the-difference"], ["Its energy goes up and down as the chance does", "Left alone, it keeps its energies and their shares. Only the angle between the two hands changes.", "still-means-rest"]],
        solution: ["A state with one definite energy is stationary, so nothing swings.", "Here something does swing, so there are at least two hands with different rates.", `(difference) ÷ h = ${num(f)} × 10¹⁵ a second. So the difference is 4.14 × 10⁻¹⁵ × ${num(f)} × 10¹⁵ = ${gap} eV.`, "The swing can't tell you the two energies themselves."],
        sense: "Chemists watch swings like this with very short flashes of light, and they read off how far apart the levels are.",
        because: "Measure the energy many times, on atoms prepared the same way, and you get one of two values, never anything in between.",
      };
    },
    (r) => {
      const thing = r.pick([["electrons", "charged hollow tubes", "electric"], ["electrons", "two long metal pipes", "electric"], ["neutrons", "two channels, one a little higher", "height"]] as const);
      const electric = thing[2] === "electric";
      return {
        question: `A beam of ${thing[0]} is split. The halves fly through ${thing[1]}${electric ? " with different voltages, switched on only while they're deep inside" : " than the other"}, and then they are joined. ${electric ? "No force acted on them anywhere along the way." : "The speeds are almost the same."} What happens to the stripes where they meet?`,
        right: ["They shift, because the hands turned differently", electric ? "The two hands turned with different energies, and the angle between them shows up when they're added." : "Higher up there's less kinetic energy, so that wave is a little longer, and over the same distance its hand turns less."],
        wrong: [[electric ? "Nothing, because no force has acted" : "Nothing, because the difference in height is too small to matter", "The hands don't care about forces. They respond to potential energy, and over many turns a tiny difference adds up.", "hidden-is-nothing"], ["Nothing, because you can never see a hand turn", "That's true of one hand alone. Here two are being compared.", "hidden-is-nothing"]],
        solution: [...(electric ? ["In each half the hand turns with the total energy, and the potential energy is part of that.", "The potential energies are different while the electrons are inside, so afterward there's an angle between the hands."] : ["The beam is steady, so the total energy is the same on both paths. On the upper one, m g h of it is potential energy, so there's less kinetic energy.", "That makes the wave a little longer up there. Over the same distance its hand turns less, and at the end there's an angle between the hands."]), "Where the halves meet, the arrows add, and that angle decides where it's bright.", "So the stripes move, by one stripe for every full turn of difference."],
        sense: electric ? "The hands only respond to energy. The force isn't on their list at all." : "This was done with neutrons in 1975. A few centimeters of height were enough for many turns.",
        because: "Slowly increase the difference in potential energy, and the stripes run past a counter one after another, so you can count them.",
      };
    },
    (r) => {
      const [atom, life] = r.pick([["sodium", "16 billionths of a second"], ["hydrogen", "1.6 billionths of a second"], ["mercury", "120 billionths of a second"]] as const);
      return {
        question: `An atom of ${atom} in an upper level lasts ${life} on average, and then it gives off light. Strictly speaking, is this upper level a stationary state?`,
        right: ["Not quite, because its arrow gets shorter", "The chance of finding it still up there falls, and its energy is a little blurred. Strictly speaking, only a state that lasts forever is stationary."],
        wrong: [["Yes. It sits there quietly until it gives off the light", "It does look quiet. But the chance of finding it still up there falls all the time, and stationary means that no chance changes.", "still-means-rest"], ["No, because the electron moves in it", "It moves in the lowest state too, and that one is stationary. The trouble here is that the state doesn't last.", "still-means-rest"]],
        solution: ["Stationary means that no chance ever changes.", "Here one does. The chance that the atom is still up falls as e^(−t/τ).", "So the arrow turns and shrinks, and its energy is blurred by about ħ/τ.", "The blur is tiny, less than a millionth of an eV, so for most purposes you can treat the level as stationary."],
        sense: "The lowest level has nowhere to fall. It lasts forever, so its energy is exact.",
        because: "You couldn't tell two exact energies closer together than ħ/τ apart before the atom is gone, so nobody can claim an exact value.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), when = r.pick(["while the electron is in the middle of the box", "just after the electron has gone in", "while the electron is bouncing around inside"]);
      return {
        question: `An electron is in a hollow metal box. ${capital(when)}, ${who} connects a battery, and the potential energy in the box goes up. Nobody touches the electron. What happens to its total energy?`,
        right: ["It goes up as well, and the battery supplies it", "The total energy only stays the same as long as V doesn't change with time."],
        wrong: [["It stays the same. Energy is always conserved", "For everything together, yes. But the electron isn't on its own while somebody is changing V.", "wrong-energy"], ["It stays the same, so the electron gets slower", "Inside the box V is level at every moment, so nothing pushes on the electron. It keeps its speed.", "wrong-energy"]],
        solution: ["At every moment V is the same everywhere inside the box. So no force acts, and the kinetic energy stays the same.", "The potential energy has grown, so the total energy has grown too, and the hand turns faster from now on.", "Putting more charge on the box takes more work while the electron is inside, and the battery does that work.", "You only get one steady rate in a steady situation."],
        sense: "Lift a table while a ball is rolling across it. The ball gains height, and your arms supplied the energy.",
        because: "Now open the box and let the electron out. The box pushes it away harder than before, so it comes out with more energy than it had when it went in.",
      };
    },
    (r) => {
      const [a, b, c] = r.pick([[0, 1, 3], [0, 2, 5], [1, 2, 4], [0, 1, 4]] as const);
      return {
        question: `A molecule has amplitudes for three energies, ${a}, ${b} and ${c} eV. Which frequencies can show up in the chances?`,
        right: [`The ones that belong to ${b - a}, ${c - b} and ${c - a} eV`, "Each pair of hands drifts apart at its own rate, which depends on the difference between the two."],
        wrong: [[`The ones that belong to ${a === 0 ? "" : `${a}, `}${b}${a === 0 ? " and" : " and"} ${c} eV`, "A single energy never shows. You need two hands together.", "not-the-difference"], ["Only one, that of the average energy", "You can't replace three hands that turn at different rates by one. And one hand alone would show nothing at all.", "not-the-difference"]],
        solution: ["What you can see is the angle between two hands, and there are three pairs.", `The differences are ${b} − ${a} = ${b - a}, ${c} − ${b} = ${c - b} and ${c} − ${a} = ${c - a} eV.`, "Each one gives its own swing, (difference) ÷ h times a second."],
        sense: `The light this molecule can give off has exactly these three energies. And ${b - a} + ${c - b} = ${c - a}. The frequencies of light from atoms fit together like that too, and people noticed it long before anybody knew why.`,
        because: "Add the same amount to all three energies. The three differences stay the same, and so does every chance, even though each single energy has changed.",
      };
    },
  ],
};

/** Atoms with the energy of a well-known upper level above the lowest one, in eV, and how long it lasts, in billionths of a second. */
const ATOMS = [["sodium", 2.1, 16], ["hydrogen", 10.2, 1.6], ["mercury", 4.89, 120], ["lithium", 1.85, 27], ["potassium", 1.61, 26], ["cesium", 1.46, 30], ["calcium", 2.93, 4.6], ["strontium", 2.69, 5], ["magnesium", 4.35, 2.1]] as const;
/** Things whose two lowest states lie very close together: how often the chance swings, in billions a second. */
const CLOSE = [["cesium atom", 9.19], ["rubidium atom", 6.83], ["hydrogen atom", 1.42], ["ammonia molecule", 23.9], ["sodium atom", 1.77], ["potassium atom", 0.462], ["lithium atom", 0.804]] as const;
/** Ends of the two arrows, whose squares add to 1. */
const SHARES = [[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0.5, Math.sqrt(0.75)], [Math.sqrt(0.75), 0.5], [0.352, 0.936], [0.936, 0.352]] as const;

const twoRhythms = (r: Random, level: Level): Made | null => {
  const low = r.pick([0.5, 0.8, 1.1, 1.4, 1.6, 2, 2.3, 3]), gap = r.pick([0.3, 0.4, 0.5, 0.8, 1.2, 1.5, 2.5, 3, 4]), high = round(low + gap, 3), T = H / gap, who = r.pick(["An atom", "A dye molecule", "An electron in a tiny trap"]);
  if (level === 1) {
    const rate = r.chance(0.35), v = rate ? gap / H : T, unit = rate ? "× 10¹⁵ a second" : "× 10⁻¹⁵ s";
    return either(r, unit, rate ? "It swings (energy difference) ÷ h times a second." : "Find the difference between the two energies first. The time for one swing is h ÷ (energy difference).", {
      question: `${who} has equal amplitudes for two levels, ${num(low)} eV and ${num(high)} eV. The chance of finding it in the mixture with both hands together swings. ${rate ? "How many times a second, in units of 10¹⁵" : "How long does one swing take, in units of 10⁻¹⁵ seconds"}? (h = 4.14 × 10⁻¹⁵ eV s)`,
      right: { value: v, why: `The difference is ${num(high)} − ${num(low)} = ${num(gap)} eV, and ${rate ? `${num(gap)} / 4.14` : `4.14 / ${num(gap)}`} = ${num(v)}.` },
      wrong: [
        { value: rate ? high / H : H / high, why: "You used the upper energy alone. What shows is the angle between the two hands, and that depends on the difference.", mistake: "not-the-difference", work: [rate ? `${num(high)} / 4.14 = ${num(high / H)}` : `4.14 / ${num(high)} = ${num(H / high)}`] },
        { value: rate ? gap / HBAR : HBAR / gap, why: "You used ħ, which gives the angle in radians. A full swing is a full turn, 2π, so it needs h.", mistake: "h-or-hbar", work: [rate ? `${num(gap)} / 0.658 = ${num(gap / HBAR)}` : `0.658 / ${num(gap)} = ${num(HBAR / gap)}`] },
        { value: 1 / v, why: rate ? "That's how long one swing takes. The question asks how many there are in a second." : "Your fraction is upside down. That's how many swings there are in 10⁻¹⁵ seconds.", mistake: rate ? "another-question" : "upside-down", work: [rate ? `4.14 / ${num(gap)} = ${num(1 / v)}` : `${num(gap)} / 4.14 = ${num(1 / v)}`] },
        { value: rate ? (low + high) / H : H / (low + high), why: "You added the two energies. But the hands turn in the same direction, so you need to subtract one from the other.", mistake: "not-the-difference", work: [`${num(low)} + ${num(high)} = ${num(low + high)} eV`, rate ? `${num(low + high)} / 4.14 = ${num((low + high) / H)}` : `4.14 / ${num(low + high)} = ${num(H / (low + high))}`] },
      ],
      solution: ["Each hand turns at its own rate, and what shows is how far one gets ahead of the other.", `So we need the difference: ${num(high)} − ${num(low)} = ${num(gap)} eV.`, rate ? `The chance swings (difference) ÷ h times a second: ${num(gap)} / (4.14 × 10⁻¹⁵) = ${num(v)} × 10¹⁵.` : `One swing is over when the faster hand is a full turn ahead: h ÷ ${num(gap)} eV = ${num(v)} × 10⁻¹⁵ s.`],
      sense: rate ? "Visible light oscillates about 0.5 × 10¹⁵ times a second, so we're in the right neighborhood." : "One oscillation of visible light takes about 2 × 10⁻¹⁵ s, so we're in the right neighborhood.",
      // Let the two hands turn in small steps of time, and wait until one is a whole turn ahead.
      proof: () => { let ahead = 0, t = 0; const dt = T / 5000; while (ahead < 1 - 1e-9) { ahead += (high * dt) / H - (low * dt) / H; t += dt; } return rate ? 1 / t : t; },
    });
  }
  if (level === 2) {
    if (r.chance(0.3)) {
      const [thing, f] = r.pick(CLOSE), v = H * f, back = r.chance(0.4), clock = r.pick(["equal mixture", "starting state"]);
      const G = num(round(v, 3)), gapShown = Number(round(v, 3)), value = back ? gapShown / H : v;
      return either(r, back ? "billion times a second" : "× 10⁻⁶ eV", "Energy difference = h × (swings per second). A billion is 10⁹.", {
        question: back
          ? `The two lowest states of ${/^[aeiou]/.test(thing) ? "an" : "a"} ${thing} are only ${G} × 10⁻⁶ eV apart. It's in a mixture of the two. How many billion times a second does the chance of finding it in the ${clock} swing? (h = 4.14 × 10⁻¹⁵ eV s)`
          : `${capital(/^[aeiou]/.test(thing) ? "an" : "a")} ${thing} is in a mixture of its two lowest states. The chance of finding it in the ${clock} swings ${num(f)} billion times a second. How far apart are the two energies, in units of 10⁻⁶ eV? (h = 4.14 × 10⁻¹⁵ eV s)`,
        right: { value, why: back ? `${G} × 10⁻⁶ / (4.14 × 10⁻¹⁵) = ${num(value)} × 10⁹.` : `4.14 × 10⁻¹⁵ × ${num(f)} × 10⁹ = ${num(v)} × 10⁻⁶ eV.` },
        wrong: [
          { value: back ? gapShown / HBAR : HBAR * f, why: "You used ħ. Full swings are full turns, and those go with h.", mistake: "h-or-hbar", work: [back ? `${G} / 0.658 = ${num(gapShown / HBAR)}` : `0.658 × ${num(f)} = ${num(HBAR * f)}`] },
          { value: back ? H / gapShown : f / H, why: "Your fraction is upside down. A bigger difference has to give faster swings.", mistake: "upside-down", work: [back ? `4.14 / ${G} = ${num(H / gapShown)}` : `${num(f)} / 4.14 = ${num(f / H)}`] },
          { value: value / 1000, why: "Your digits are right, but a power of ten got lost between 10⁻¹⁵ and 10⁹.", mistake: "power-of-ten", work: [back ? `${G} / 4.14 = ${num(value)}, read as thousandths` : `4.14 × ${num(f)} = ${num(v)}, read as thousandths`] },
        ],
        solution: ["The chance swings (difference) ÷ h times a second.", back ? `(difference) ÷ h = ${G} × 10⁻⁶ / (4.14 × 10⁻¹⁵).` : "Solve that for the difference: difference = h × (swings per second).", back ? `That's ${num(value)} × 10⁹, or ${num(value)} billion times a second.` : `4.14 × 10⁻¹⁵ × ${num(f)} × 10⁹ = ${num(v)} × 10⁻⁶ eV.`],
        sense: "With such a tiny gap the swings are slow enough for electronics to count. The best-known atomic clocks count the swings of cesium atoms.",
        proof: () => { const swings = (g: number) => { let n = 0; for (let i = 0; i < 1000; i++) n += (g * 1e-6 * 1e-12) / (H * 1e-15); return n; }; return back ? swings(gapShown) : solve((g) => swings(g) - f, 0, 1000); },
      });
    }
    const t = round(T * r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.6, 0.7, 0.8]), 2), deg = (360 * t) / T, value = 50 * (1 + cos(deg)), chance = (e: number, turn = H) => 50 * (1 + Math.cos((TURN * e * t) / turn));
    if (t === 1 || value < 4 || value > 96) return null;
    return either(r, "%", "How many degrees ahead is the faster hand? With two arrows of ½ and that angle between them, the chance is (1 + cos) / 2.", {
      question: `${who} has equal amplitudes for two levels, ${num(low)} eV and ${num(high)} eV, and both hands start out pointing the same way. What's the chance, in percent, of finding it in this same mixture ${num(t)} × 10⁻¹⁵ seconds later? (h = 4.14 × 10⁻¹⁵ eV s)`,
      right: { value, why: `With a difference of ${num(gap)} eV, one swing takes ${num(T)} × 10⁻¹⁵ s. After ${num(t)} the hands are ${ang(deg)}° apart, and (1 + cos ${ang(deg)}°) / 2 is ${num(value)} percent.` },
      wrong: [
        { value: 100 * cos(deg) ** 2, why: "You squared the cosine of the full angle between the hands. It should be half of that, which is how far each hand is from the middle.", mistake: "hand-for-spin", work: [`cos² ${ang(deg)}° is ${pct(cos(deg) ** 2)} percent`] },
        { value: chance(high), why: "You used the upper energy alone. The slower hand has turned too, so only the difference counts.", mistake: "not-the-difference", work: [`360° × ${num(high)} × ${num(t)} / 4.14 = ${ang((360 * high * t) / H)}°`] },
        { value: chance(gap, TURN * H), why: `You divided by h and took the result for radians. But ${num(gap)} × ${num(t)} / 4.14 counts full turns.`, mistake: "h-or-hbar", work: [`${num(gap)} × ${num(t)} / 4.14 = ${num(deg / 360)} radians`] },
        { value: 100 * Math.abs(cos(deg / 2)), why: "That's the length of the sum of the two arrows. The chance is its square.", mistake: "amplitude-is-chance", work: [`cos ${ang(deg / 2)}° = ${dec(cos(deg / 2))}`] },
        { value: 100 - value, why: "That's the chance of finding it in the opposite mixture.", mistake: "another-question" },
      ].filter((w) => w.value > 0.5),
      solution: [`The difference is ${num(high)} − ${num(low)} = ${num(gap)} eV, so one swing takes 4.14 / ${num(gap)} = ${num(T)}, in units of 10⁻¹⁵ s.`, `After ${num(t)} of these units the faster hand is ${num(t)} / ${num(T)} of a turn ahead, which is ${ang(deg)}°.`, `Each level brings an arrow of ½. With ${ang(deg)}° between the two, the square of their sum is (1 + cos ${ang(deg)}°) / 2.`, `That's ${num(value)} percent.`],
      sense: `After half a swing, ${num(T / 2)}, the chance would be zero, and after a full one it would be 100 percent.`,
      proof: () => 100 * twoHands(0.5, 0.5, high / H, low / H, t) ** 2,
    });
  }
  if (r.chance(0.5)) {
    const [a, b] = r.pick(SHARES), most = r.chance(0.4), S = most ? a + b : a - b, value = 50 * S * S, [e1, e2] = [low, high];
    return either(r, "%", "Each arrow gets multiplied by 1/√2. When do they add up the most, and when do they cancel as much as they can?", {
      question: `${who} has the amplitude ${dec(a)} for a level with ${num(e1)} eV and ${dec(b)} for one with ${num(e2)} eV. We ask for the chance of finding it in the mixture with equal shares and both hands together. That chance swings. What's its ${most ? "highest" : "lowest"} value, in percent?`,
      right: { value, why: `The arrows are ${dec(a)}/√2 and ${dec(b)}/√2 long. ${most ? "Together" : "Pointing opposite ways"} they make ${dec(Math.abs(S))}/√2, and squared that's ${dec(Math.abs(S))}² / 2, or ${num(value)} percent.` },
      wrong: [
        { value: most ? 100 : 0, why: `That's true for equal shares. Here one arrow is longer than the other, so ${most ? "the chance never gets all the way up to 1" : "they never cancel completely"}.`, mistake: "another-question", work: [most ? "Hands together, so it's certain" : "Hands opposite, so nothing is left"] },
        { value: 50, why: `That's the average over many swings. It's also what you'd get if something recorded the level. The question asks for the ${most ? "highest" : "lowest"} value.`, mistake: "another-question", work: [`${dec(a)}² / 2 + ${dec(b)}² / 2 = 0.5`] },
        { value: 100 * S * S, why: "You left out the 1/√2 that comes from the question. In the mixture we ask about, each level has only a half share.", mistake: "another-question", work: [`(${dec(a)} ${most ? "+" : "−"} ${dec(b)})² is ${pct(S * S)} percent`] },
        { value: 50 * (most ? a - b : a + b) ** 2, why: `That's the ${most ? "lowest" : "highest"} value.`, mistake: "another-question", work: [`(${dec(a)} ${most ? "−" : "+"} ${dec(b)})² / 2`] },
      ],
      solution: [`By way of the lower level: ${dec(a)} × 1/√2. By way of the upper one: ${dec(b)} × 1/√2.`, `The two hands turn at different rates. ${most ? "The chance is highest when they point the same way" : "The chance is lowest when they point opposite ways"}.`, `Then the sum is (${dec(a)} ${most ? "+" : "−"} ${dec(b)})/√2 = ${dec(S)}/√2.`, `Its square is ${dec(S * S, 4)} / 2, which is ${num(value)} percent.`],
      sense: `The energies, ${num(e1)} and ${num(e2)} eV, set how fast the chance swings. How far it swings depends only on the shares.`,
      proof: () => { let best = most ? 0 : 1; for (let i = 0; i <= 60; i++) { const c = twoHands(a * Math.SQRT1_2, b * Math.SQRT1_2, e2 / H, e1 / H, (T * i) / 60) ** 2; best = most ? Math.max(best, c) : Math.min(best, c); } return 100 * best; },
    });
  }
  const left = r.pick([10, 20, 25, 30, 40, 60, 70, 75, 80, 90]), deg = (Math.acos(left / 50 - 1) * 180) / Math.PI, value = (T * deg) / 360;
  return either(r, "× 10⁻¹⁵ s", "The chance is (1 + cos) / 2. Which angle between the hands gives this value, and how long do the hands need to get there?", {
    question: `${who} has equal amplitudes for two levels, ${num(low)} eV and ${num(high)} eV, and both hands start out pointing the same way. After what time, in units of 10⁻¹⁵ seconds, has the chance of finding it in this mixture first dropped to ${left} percent? (h = 4.14 × 10⁻¹⁵ eV s)`,
    right: { value, why: `(1 + cos) / 2 is ${left} percent when the hands are ${ang(deg)}° apart. A full turn takes ${num(T)}, so this takes ${num(T)} × ${ang(deg)} / 360 = ${num(value)}.` },
    wrong: [
      { value: ((1 - left / 100) * T) / 2, why: "You let the chance fall evenly from 100 percent to 0 over half a swing. But it follows a cosine, slow at first and fast in the middle.", mistake: "evenly", work: [`${num(T / 2)} × ${num(1 - left / 100)} = ${num(((1 - left / 100) * T) / 2)}`] },
      { value: (H / high) * (deg / 360), why: "You used the upper energy alone. The angle between the hands depends on the difference.", mistake: "not-the-difference", work: [`4.14 / ${num(high)} = ${num(H / high)}`, `${num(H / high)} × ${ang(deg)} / 360 = ${num((H / high) * (deg / 360))}`] },
      { value: value / 2, why: "By then the angle is only half of what we need. That's how far each arrow is from the middle, and the angle between them is twice as big.", mistake: "hand-for-spin", work: [`cos² ${ang(deg / 2)}° is ${left} percent`, `${num(T)} × ${ang(deg / 2)} / 360 = ${num(value / 2)}`] },
      { value: value / TURN, why: "You used ħ, but counted the angle in turns. For turns you need h.", mistake: "h-or-hbar", work: [`0.658 / ${num(gap)} = ${num(HBAR / gap)}`] },
    ],
    solution: [`With a difference of ${num(gap)} eV, one swing takes 4.14 / ${num(gap)} = ${num(T)}, in units of 10⁻¹⁵ s.`, `For two arrows of ½ with an angle between them, the chance is (1 + cos) / 2. It's ${left} percent when the cosine is ${dec(left / 50 - 1)}.`, `That's an angle of ${ang(deg)}°.`, `The angle grows steadily, 360° in one swing: ${num(T)} × ${ang(deg)} / 360 = ${num(value)}.`],
    sense: `After half a swing, ${num(T / 2)}, the chance is zero, so our time has to come before that.`,
    proof: () => solve((t) => 100 * twoHands(0.5, 0.5, high / H, low / H, t) ** 2 - left, 0, T / 2),
  });
};

/** Things that do not last: the average life and its unit. */
const FADING = [["sodium atoms in the upper level", 16, "billionths of a second"], ["hydrogen atoms in the second level", 1.6, "billionths of a second"], ["mercury atoms in the upper level", 120, "billionths of a second"], ["muons", 2.2, "millionths of a second"], ["pions", 26, "billionths of a second"], ["excited chromium atoms in a ruby", 3, "thousandths of a second"], ["free neutrons", 880, "seconds"]] as const;
/** Particles that fall apart almost at once: the width of their energy in MeV. */
const SHORT = [["rho meson", 149], ["Z particle", 2495], ["W particle", 2085], ["Delta particle", 117], ["top quark", 1420], ["K star meson", 51], ["omega meson", 8.7], ["phi meson", 4.25], ["Sigma star particle", 36], ["f-two meson", 187], ["heavy Upsilon particle", 20.5]] as const;

const fading = (r: Random, level: Level): Made | null => {
  const [what, life, unit] = r.pick(FADING), k = r.pick([0.2, 0.3, 0.4, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5]), t = round(k * life, 3), p = Math.exp(-t / life);
  /** Each short moment takes the same share of what is left. */
  const lost = (time: number, start = 1) => { let left = start; for (let i = 0; i < 20000; i++) left -= (left * time) / life / 20000; return left; };
  if (level === 1) return either(r, "%", "How many average lives is that? The fraction left is e^(−t/τ).", {
    question: `The average life of ${what} is ${num(life)} ${unit}. What percent of them are left after ${num(t)} ${unit}?`,
    right: { value: 100 * p, why: `That's ${num(t / life)} average ${t === life ? "life" : "lives"}, and e^(−${num(t / life)}) is ${pct(p)} percent.` },
    wrong: [
      { value: 100 * 2 ** (-t / life), why: "You took the average life for the time after which half are left. Half are gone sooner, after 0.69 of an average life.", mistake: "tired-atom", work: [`½ to the power ${num(t / life)} is ${pct(2 ** (-t / life))} percent`] },
      { value: 100 * (1 - t / life), why: "You let them disappear in equal numbers until none are left. But each moment takes a fraction of the ones still there.", mistake: "tired-atom", work: [`1 − ${num(t / life)} = ${num(1 - t / life)}`] },
      { value: 100 * Math.sqrt(p), why: "That's the length of the arrow, e^(−t/2τ). The chance is its square.", mistake: "amplitude-is-chance", work: [`e^(−${num(t / life / 2)}) is ${pct(Math.sqrt(p))} percent`] },
      { value: 100 * (1 - p), why: "That's how many are gone. The question asks how many are left.", mistake: "another-question", work: [`100 − ${pct(p)} = ${num(100 - 100 * p)} percent`] },
    ].filter((w) => w.value > 0.5),
    solution: [`Measured in average lives, the time is ${num(t)} / ${num(life)} = ${num(t / life)}.`, "After a time t the fraction left is e^(−t/τ), because every moment takes the same fraction of the ones still there.", `e^(−${num(t / life)}) = ${num(p)}, which is ${pct(p)} percent.`],
    sense: "After one average life, 37 percent are left. Compare your answer with that.",
    proof: () => 100 * lost(t),
  });
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [atom, , ns] = r.pick(ATOMS), v = 65.8 / ns;
      return either(r, "× 10⁻⁸ eV", `Divide 6.58 × 10⁻¹⁶ by ${num(ns)} × 10⁻⁹. Do the digits first, then the powers of ten.`, {
        question: `${capital(atom)} atoms stay in an upper level for about ${num(ns)} billionths of a second. How blurred is the energy of this level, ħ/τ, in units of 10⁻⁸ eV? (ħ = 6.58 × 10⁻¹⁶ eV s)`,
        right: { value: v, why: `6.58 × 10⁻¹⁶ / (${num(ns)} × 10⁻⁹) = ${num(v)} × 10⁻⁸ eV.` },
        wrong: [
          { value: v * TURN, why: "You used h. The blur comes from two hands drifting apart by an angle of about 1 radian, and angles go with ħ.", mistake: "h-or-hbar", work: [`4.14 × 10⁻¹⁵ / (${num(ns)} × 10⁻⁹) = ${num(v * TURN)} × 10⁻⁸`] },
          { value: v / 10, why: "Your digits are right, but a power of ten got lost.", mistake: "power-of-ten", work: [`6.58 / ${num(ns)} = ${num(6.58 / ns)}`, `Read as ${num(v / 10)} × 10⁻⁸`] },
          { value: ns / 6.58, why: "Your fraction is upside down. A shorter life has to give a bigger blur.", mistake: "upside-down", work: [`${num(ns)} / 6.58 = ${num(ns / 6.58)}`] },
          { value: 6.58 * ns, why: "You multiplied. A shorter life has to give a bigger blur, so the life belongs on the bottom.", mistake: "upside-down", work: [`6.58 × ${num(ns)} = ${num(6.58 * ns)}`] },
        ],
        solution: ["The arrow only lasts about as long as the atom does. So you can't tell energies apart if they're closer together than ħ/τ.", `Digits: 6.58 / ${num(ns)} = ${num(6.58 / ns)}.`, "Powers of ten: 10⁻¹⁶ / 10⁻⁹ = 10⁻⁷.", `Together that's ${num(6.58 / ns)} × 10⁻⁷, or ${num(v)} × 10⁻⁸ eV.`],
        sense: "The light from this level carries at least 1 eV, so the blur is a tiny part of it.",
        // Two hands with this difference in energy must have drifted one radian apart after one average life.
        proof: () => solve((e) => { let angle = 0; for (let i = 0; i < 1000; i++) angle += (e * 1e-8 * ns * 1e-9) / 6.58e-16 / 1000; return angle - 1; }, 0, 1e4),
      });
    }
    if (kind === 1) {
      const left = r.pick([5, 10, 20, 25, 30, 40, 60, 70, 80, 90]), v = -life * Math.log(left / 100);
      return either(r, unit, "Which power of e gives this fraction? That tells you how many average lives it takes.", {
        question: `The average life of ${what} is ${num(life)} ${unit}. After what time are ${left} percent of them left?`,
        right: { value: v, why: `e to the power −${num(v / life, 4)} is ${num(left / 100)}. So it takes ${num(v / life, 4)} average lives, and ${num(v / life, 4)} × ${num(life)} = ${num(v)}.` },
        wrong: [
          { value: (life * Math.log(100 / left)) / Math.LN2, why: "You worked with halves, as if half were left after one average life. It's actually 37 percent.", mistake: "tired-atom", work: [`${num(Math.log2(100 / left))} halvings of ${num(life)} each: ${num((life * Math.log(100 / left)) / Math.LN2)}`] },
          { value: life * (1 - left / 100), why: "You let them disappear evenly. But each moment takes a fraction of what's left, so it goes slower and slower.", mistake: "evenly", work: [`${num(life)} × ${num(1 - left / 100)} = ${num(life * (1 - left / 100))}`] },
          { value: 2 * v, why: "That's when the arrow has shrunk to this length. The chance is its square, so it gets there in half the time.", mistake: "amplitude-is-chance", work: [`e^(−t/2τ) = ${num(left / 100)}`] },
          { value: v / life, why: "That's the number of average lives. Now multiply it by the length of one.", mistake: "another-question", work: [`${num(v / life, 4)}`] },
        ],
        solution: [`The fraction left is e^(−t/τ), and we want it to be ${num(left / 100)}.`, `The power of e that gives ${num(left / 100)} is −${num(v / life, 4)}. (You can find it with the ln key on a calculator.)`, `So t is ${num(v / life, 4)} average lives: ${num(v / life, 4)} × ${num(life)} = ${num(v)} ${unit}.`],
        sense: left > 37 ? "More than 37 percent are left, so it has to be less than one average life." : "Less than 37 percent are left, so it has to be more than one average life.",
        proof: () => solve((x) => lost(x) - left / 100, 0, 6 * life),
      });
    }
    const past = r.pick([1, 2, 3, 5]), more = r.pick([0.25, 0.5, 0.75, 1, 1.5]), v = Math.exp(-more);
    return either(r, "%", "Does it matter how long one of them has already lasted?", {
      question: `The average life of ${what} is ${num(life)} ${unit}. Look only at the ones that are still there after ${num(past * life)} ${unit}. What percent of these are still there another ${num(more * life)} ${unit} later?`,
      right: { value: 100 * v, why: `They don't age, so for them the clock starts over, and ${num(more)} average ${more === 1 ? "life leaves" : "lives leave"} e^(−${num(more)}), or ${pct(v)} percent.` },
      wrong: [
        { value: 100 * Math.exp(-past - more), why: "That's the fraction of everything you had at the start. The question is only about the ones that made it through the first part.", mistake: "tired-atom", work: [`e^(−${num(past + more)}) is ${pct(Math.exp(-past - more))} percent`] },
        { value: 100 * 2 ** -more, why: "You took the average life for the time after which half are left.", mistake: "tired-atom", work: [`½ to the power ${num(more)} is ${pct(2 ** -more)} percent`] },
        { value: 100 * Math.sqrt(v), why: "That's the length of the arrow. The chance is its square.", mistake: "amplitude-is-chance", work: [`e^(−${num(more / 2)}) is ${pct(Math.sqrt(v))} percent`] },
        { value: 100 * (1 - more), why: "You let them disappear evenly. But each moment takes a fraction of the ones still there.", mistake: "evenly", work: [`1 − ${num(more)} = ${num(1 - more)}`] },
      ].filter((w) => w.value > 0.5),
      solution: ["One that has already lasted a long time is just as likely to go in the next moment as a new one.", `So for the ones still there, the first ${num(past * life)} don't matter.`, `The time ahead is ${num(more)} average ${more === 1 ? "life" : "lives"}, and e^(−${num(more)}) is ${pct(v)} percent.`],
      sense: "People are different. Somebody who's 90 doesn't have as many years ahead as a child. But atoms don't keep track of their age.",
      proof: () => (100 * lost((past + more) * life)) / lost(past * life),
    });
  }
  if (r.chance(0.5)) {
    const [thing, mev] = r.pick(SHORT), v = 658 / mev, back = r.chance(0.4), shown = Number(round(v, 3)), value = back ? 658 / shown : v;
    return either(r, back ? "MeV" : "× 10⁻²⁴ s", "The energy is blurred by ħ/τ. Solve for what's asked, and keep the digits and the powers of ten apart.", {
      question: back
        ? `${/^(?:omega|f-)/.test(thing) ? "An" : "A"} ${thing} lasts only ${num(shown)} × 10⁻²⁴ seconds on average. By how many MeV is its energy blurred? (ħ = 6.58 × 10⁻²² MeV s)`
        : `No clock is fast enough to time ${/^(?:omega|f-)/.test(thing) ? "an" : "a"} ${thing}. But if you measure its energy again and again, the values are spread over about ${num(mev)} MeV. How long does it last on average, in units of 10⁻²⁴ seconds? (ħ = 6.58 × 10⁻²² MeV s)`,
      right: { value, why: back ? `ħ/τ = 658 × 10⁻²⁴ / (${num(shown)} × 10⁻²⁴) = ${num(value)} MeV.` : `τ = ħ / ${num(mev)} MeV = 658 × 10⁻²⁴ / ${num(mev)} = ${num(value)} × 10⁻²⁴ s.` },
      wrong: [
        { value: value * TURN, why: "You used h. The blur goes with an angle of about 1 radian, so it needs ħ.", mistake: "h-or-hbar", work: [`${num(658 * TURN)} / ${back ? num(shown) : num(mev)} = ${num(value * TURN)}`] },
        { value: value / 100, why: "10⁻²² is 100 × 10⁻²⁴, and that factor of 100 got lost.", mistake: "power-of-ten", work: [`6.58 / ${back ? num(shown) : num(mev)} = ${num(value / 100)}`] },
        { value: 1 / value, why: "Your fraction is upside down. A shorter life has to give a bigger blur.", mistake: "upside-down", work: [`${back ? num(shown) : num(mev)} / 658 = ${num(1 / value)}`] },
      ],
      solution: ["If something doesn't last, it has no exact energy. The blur is about ħ/τ.", back ? "Here we know τ." : "Solving for the life gives τ = ħ / (blur). So the spread in energy works as a clock.", "Write ħ as 658 × 10⁻²⁴ MeV s, so that the powers of ten match.", `658 / ${back ? num(shown) : num(mev)} = ${num(value)}, so it's ${num(value)} ${back ? "MeV" : "× 10⁻²⁴ s"}.`],
      sense: `In this time light only gets ${num(0.2998 * (back ? shown : v))} fm, and an atom is about 100,000 fm wide. So one of these particles never makes it to a counter.`,
      proof: () => { const drift = (blur: number, tau: number) => { let angle = 0; for (let i = 0; i < 1000; i++) angle += (blur * tau) / 658 / 1000; return angle - 1; }; return back ? solve((e) => drift(e, shown), 0, 1e5) : solve((x) => drift(mev, x), 0, 1e4); },
    });
  }
  if (r.chance(0.3)) {
    const [atom, , ns] = r.pick(ATOMS), v = 1000 / (TURN * ns);
    return either(r, "million oscillations a second", "Light with energy E oscillates E/h times a second. So if the energy is blurred by ħ/τ, the frequency is blurred by ħ/(h τ). What is ħ/h?", {
      question: `${capital(atom)} atoms in an upper level last ${num(ns)} billionths of a second, so the light they give off has no exact frequency. How wide is the spread, in millions of oscillations a second? (Take ħ/τ for the blur of the energy, and E/h for the frequency.)`,
      right: { value: v, why: `The spread is (ħ/τ)/h = 1/(2π τ). With τ = ${num(ns)} × 10⁻⁹ s, that's ${num(v)} × 10⁶ oscillations a second.` },
      wrong: [
        { value: 1000 / ns, why: "You used h where ħ belongs, so the 2π got lost. The blur of the energy is ħ/τ, and h only comes in for the frequency.", mistake: "h-or-hbar", work: [`1 / (${num(ns)} × 10⁻⁹) = ${num(1e9 / ns)}`] },
        { value: v / 1000, why: "Your digits are right. But a billionth on the bottom is a billion on top, and that's a thousand million.", mistake: "power-of-ten", work: [`1 / (6.28 × ${num(ns)}) = ${num(v / 1000)}`] },
        { value: TURN * ns, why: "Your fraction is upside down. A shorter life has to give a bigger spread.", mistake: "upside-down", work: [`6.28 × ${num(ns)} = ${num(TURN * ns)}`] },
      ],
      solution: ["The energy of the level is blurred by ħ/τ.", "The light oscillates E/h times a second, so its frequency is spread by (ħ/τ)/h. And ħ/h is 1/(2π).", `So it's 1 / (6.28 × ${num(ns)} × 10⁻⁹ s) = ${num(v * 1e6)} a second.`, `That's ${num(v)} million.`],
      sense: "The light itself oscillates more than 10¹⁴ times a second, so this spread is tiny. Lasers can still measure it.",
      // The spread that makes two hands drift one radian apart in one average life.
      proof: () => solve((mhz) => { let angle = 0; for (let i = 0; i < 1000; i++) angle += (TURN * mhz * 1e6 * ns * 1e-9) / 1000; return angle - 1; }, 0, 1e5),
    });
  }
  const [atom, e, ns] = r.pick(ATOMS), turns = (e * ns) / H, part = r.chance(0.5), value = part ? turns * TURN : turns;
  return either(r, part ? "million" : "million turns", part ? "How big is ħ/τ, and how many times does it fit into the energy?" : "The hand of the light goes around E/h times a second. How many times is that in one average life?", {
    question: part
      ? `${capital(atom)} atoms in an upper level last ${num(ns)} billionths of a second and then give off light with ${num(e)} eV. The blur of this energy is 1 part in how many million? (ħ = 6.58 × 10⁻¹⁶ eV s)`
      : `${capital(atom)} atoms in an upper level last ${num(ns)} billionths of a second and then give off light with ${num(e)} eV. How many million times does the hand for this energy go around in one average life? (h = 4.14 × 10⁻¹⁵ eV s)`,
    right: { value, why: part ? `The blur is 6.58 × 10⁻¹⁶ / (${num(ns)} × 10⁻⁹) = ${num(6.58e-7 / ns)} eV, and ${num(e)} / (${num(6.58e-7 / ns)}) = ${num(value * 1e6)}.` : `${num(e)} / (4.14 × 10⁻¹⁵) = ${num(e / 4.14e-15)} turns a second, times ${num(ns)} × 10⁻⁹ s = ${num(value * 1e6)}.` },
    wrong: [
      { value: part ? turns : turns * TURN, why: part ? "You used h, which counts the turns in one life. The blur goes with ħ." : "You used ħ, which gives the angle in radians, 6.28 for each turn.", mistake: "h-or-hbar", work: [part ? `${num(e)} × ${num(ns)} / 4.14 = ${num(turns)}` : `${num(e)} × ${num(ns)} / 0.658 = ${num(turns * TURN)}`] },
      { value: value / 10, why: "Your digits are right, but a power of ten got lost.", mistake: "power-of-ten", work: [`${num(value)} million, read as ${num(value / 10)}`] },
      { value: ns / e / (part ? HBAR : H), why: "You divided by the energy. More energy means a faster hand, so the energy belongs on top.", mistake: "upside-down", work: [`${num(ns)} / (${num(e)} × ${part ? "0.658" : "4.14"}) = ${num(ns / e / (part ? HBAR : H))}`] },
    ],
    solution: part
      ? ["The blur is ħ/τ.", `6.58 × 10⁻¹⁶ / (${num(ns)} × 10⁻⁹) = ${num(6.58e-7 / ns)} eV.`, `Compare that with ${num(e)} eV: ${num(e)} / (${num(6.58e-7 / ns)}) = ${num(value * 1e6)}, so it's 1 part in ${num(value)} million.`]
      : ["The hand for an energy E goes around E/h times a second.", `${num(e)} / (4.14 × 10⁻¹⁵) = ${num(e / 4.14e-15)} times a second.`, `In ${num(ns)} × 10⁻⁹ s that makes ${num(value * 1e6)}, or ${num(value)} million turns.`],
    sense: "A note that lasts for millions of oscillations has a very clean pitch. That's why the colors of atoms are such sharp lines.",
    proof: () => { let angle = 0; for (let i = 0; i < 1000; i++) angle += ((e / 6.58e-16) * ns * 1e-9) / 1000; return part ? angle / 1e6 : angle / (4.14 / 0.658) / 1e6; },
  });
};

/** Mass in units of 10⁻²⁷ kg and speeds in m/s that beams of them have. */
const BEAMS = [["neutron", 1.675, [500, 800, 1000, 1500, 2200, 3000, 4000]], ["electron", 0.000911, [1e6, 2e6, 3e6, 4e6, 5e6, 8e6]], ["helium atom", 6.65, [200, 500, 1000, 1500, 2000]], ["proton", 1.673, [1e5, 2e5, 4e5, 1e6]], ["sodium atom", 38.2, [30, 100, 300, 600, 1000]], ["carbon-60 molecule", 1196, [100, 150, 200, 220]]] as const;
/** The electron at one percent of the speed of light, and at 1 eV: its wavelength in nm. */
const SLOW = 0.243, ONE_VOLT = 1.226;
const several = (x: number) => (x >= 1e6 ? `${num(x / 1e6)} million` : num(x));

const runningWave = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    if (r.chance(0.5)) {
      const n = r.pick([0.2, 0.25, 0.4, 0.5, 0.8, 2, 3, 4, 5, 6, 8, 10]), back = r.chance(0.4), L = SLOW / n, shown = Number(round(L, 3)), v = back ? SLOW / shown : L;
      return either(r, back ? "percent of the speed of light" : "nm", "λ = h/p, with the momentum on the bottom.", {
        question: back
          ? `An electron at one percent of the speed of light has a wavelength of 0.243 nanometers. Another slow electron has a wavelength of ${num(shown)} nanometers. How fast is it, in percent of the speed of light?`
          : `An electron at one percent of the speed of light has a wavelength of 0.243 nanometers. What's its wavelength at ${num(n)} percent?`,
        right: { value: v, why: back ? `The wave is ${num(shown / SLOW)} times as long, so the momentum and the speed are ${num(v)} times as big.` : `${num(n)} times the speed is ${num(n)} times the momentum, and that makes the wave ${n > 1 ? `${num(n)} times shorter` : `${num(1 / n)} times as long`}: 0.243 / ${num(n)} = ${num(L)} nm.` },
        wrong: [
          { value: back ? shown / SLOW : SLOW * n, why: "You let the wave get longer with more speed. But in h/p the momentum is on the bottom.", mistake: "upside-down", work: [back ? `${num(shown)} / 0.243 = ${num(shown / SLOW)}` : `0.243 × ${num(n)} = ${num(SLOW * n)}`] },
          { value: back ? v * v : SLOW / (n * n), why: "You squared the speed. That belongs to the energy. The wavelength depends on the momentum, m v.", mistake: "evenly", work: [back ? `${num(v)}² = ${num(v * v)}` : `0.243 / ${num(n)}² = ${num(SLOW / (n * n))}`] },
          { value: back ? Math.sqrt(v) : SLOW / Math.sqrt(n), why: "You took a square root. That's right when you're given the energy, but here it's the speed.", mistake: "evenly", work: [back ? `√${num(v)} = ${num(Math.sqrt(v))}` : `0.243 / √${num(n)} = ${num(SLOW / Math.sqrt(n))}`] },
        ],
        solution: ["The wavelength is λ = h/p, and for a slow electron p = m v.", back ? `p = h/λ, so the momentum is 0.243 / ${num(shown)} = ${num(v)} times what it is at one percent.` : `At ${num(n)} percent the momentum is ${num(n)} times what it is at one percent.`, back ? `For a slow electron the speed is proportional to the momentum, so it's ${num(v)} percent.` : `So the wave is ${n > 1 ? `${num(n)} times shorter` : `${num(1 / n)} times as long`}: 0.243 / ${num(n)} = ${num(L)} nm.`],
        sense: "Faster means a shorter wave. For comparison, an atom is about 0.2 to 0.3 nm wide.",
        proof: () => { const p = (percent: number) => (0.000911e-27 * 2.998e8 * percent) / 100, one = 6.626e-34 / p(1) / 1e-9; return back ? solve((x) => 6.626e-34 / p(x) / 1e-9 - (shown * one) / SLOW, 0.05, 50) : 6.626e-34 / p(n) / 1e-9; },
      });
    }
    const b = r.pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.65, 0.7, 0.75, 0.8]), who = r.pick(["electron", "neutron", "proton", "helium atom", "muon"]);
    return either(r, "× the speed of light", "Crest speed times particle speed is c².", {
      question: `${/^[aeiou]/.test(who) ? "An" : "A"} ${who} flies at ${b} times the speed of light. How fast do the crests of its wave go, in units of the speed of light?`,
      right: { value: 1 / b, why: `The crests go at E/p = c²/v. With v = ${b} c that's c / ${b} = ${num(1 / b)} c.` },
      wrong: [
        { value: b, why: "That's the speed of the particle, which is the speed of the lump. The crests inside it go faster.", mistake: "crest-is-particle", work: [`The wave flies along with it: ${b}`] },
        { value: 1, why: "Only for light do the crests go at c. For anything with mass they're faster.", mistake: "crest-is-particle", work: ["All waves of this kind go at c"] },
        { value: 1 / (b * b), why: "You divided by the speed twice. In c²/v there's only one v.", mistake: "evenly", work: [`1 / ${b}² = ${num(1 / (b * b))}`] },
      ],
      solution: ["On a crest E t − p x keeps its value. So in one second the crest moves by E/p.", "E/p = m c² / (m v) = c²/v. Both have the same root and the same mass, so those cancel.", `With v = ${b} c that's c / ${b} = ${num(1 / b)} times the speed of light.`],
      sense: "That's faster than light, but it doesn't break any rule. The crests carry no news, and the lump still moves at v.",
      // Follow the place where the hand points as at the start, with m = c = 1.
      proof: () => { const g = 1 / Math.sqrt(1 - b * b); return solve((x) => g * 1 - g * b * x, 0, 100); },
    });
  }
  if (level === 2) {
    if (r.chance(0.55)) {
      const [who, m, speeds] = r.pick(BEAMS), v = r.pick(speeds), L = (663 / (m * v)) * 1000 , kg = m === 0.000911 ? "9.11 × 10⁻³¹" : num(m * 1e-27);
      return either(r, "thousandths of a nanometer", "First p = m v, then λ = h/p. A thousandth of a nanometer is 10⁻¹² m.", {
        question: `In a beam, ${/^[aeiou]/.test(who) ? "an" : "a"} ${who} (${kg} kg) flies at ${several(v)} m/s. What's its wavelength, in thousandths of a nanometer? (h = 6.63 × 10⁻³⁴ J s)`,
        right: { value: L, why: `p = ${kg} × ${several(v)} = ${num(m * v * 1e-27)} kg m/s, and 6.63 × 10⁻³⁴ / (${num(m * v * 1e-27)}) = ${num(L * 1e-12)} m.` },
        wrong: [
          { value: L / TURN, why: "You used ħ. That gives the distance over which the hand turns by one radian. A full wavelength is a full turn.", mistake: "h-or-hbar", work: [`1.055 × 10⁻³⁴ / (${num(m * v * 1e-27)}) = ${num((L * 1e-12) / TURN)} m`] },
          { value: L / 1000, why: "That's the wavelength in nanometers. The question asks for thousandths of a nanometer.", mistake: "power-of-ten", work: [`${num(L * 1e-12)} m = ${num(L / 1000)} nm`] },
          { value: 2 * L, why: "Somewhere you used the kinetic energy, ½ m v². The wavelength needs the momentum, m v, without the ½.", mistake: "wrong-energy", work: ["h / (½ m v)"] },
        ],
        solution: [`The momentum is m v = ${kg} × ${several(v)} = ${num(m * v * 1e-27)} kg m/s.`, `λ = h/p = 6.63 × 10⁻³⁴ / (${num(m * v * 1e-27)}) = ${num(L * 1e-12)} m.`, `A thousandth of a nanometer is 10⁻¹² m, so this is ${num(L)} of them.`],
        sense: L > 50 ? "That's not far from the size of an atom, so a crystal can sort waves like this into beams." : "That's far smaller than an atom. It's hard to show waves this short, but it has been done, even with heavy molecules.",
        // Walk along the wave in small steps until the hand has made one full turn.
        proof: () => { const step = (L * 1e-12) / 997; let angle = 0, x = 0; while (angle < TURN) { angle += (m * 1e-27 * v * step) / 1.0546e-34; x += step; } return x / 1e-12; },
      });
    }
    const K = r.pick([4, 9, 10, 16, 25, 36, 50, 54, 64, 75, 81, 100, 150, 200, 400, 900, 1000]), L = ONE_VOLT / Math.sqrt(K);
    return either(r, "nm", "The momentum goes as the square root of the kinetic energy.", {
      question: `An electron with 1 eV of kinetic energy has a wavelength of 1.226 nanometers. An electron gun gives its electrons ${num(K)} eV. What's their wavelength, in nanometers?`,
      right: { value: L, why: `${num(K)} times the energy is √${num(K)} = ${num(Math.sqrt(K))} times the momentum, so the wave is ${num(Math.sqrt(K))} times shorter: ${num(L)} nm.` },
      wrong: [
        { value: ONE_VOLT / K, why: "You divided by the energy. But the momentum only goes as its square root.", mistake: "evenly", work: [`1.226 / ${num(K)} = ${num(ONE_VOLT / K)}`] },
        { value: ONE_VOLT * Math.sqrt(K), why: "More energy makes the wave shorter, not longer.", mistake: "upside-down", work: [`1.226 × ${num(Math.sqrt(K))} = ${num(ONE_VOLT * Math.sqrt(K))}`] },
        { value: L / TURN, why: "That's the distance over which the hand turns by one radian. A full wavelength is a full turn.", mistake: "h-or-hbar", work: [`${num(L)} / 6.28 = ${num(L / TURN)}`] },
      ],
      solution: ["The kinetic energy is p²/2m, so p goes as its square root.", `√${num(K)} = ${num(Math.sqrt(K))}, so the momentum is ${num(Math.sqrt(K))} times what it is at 1 eV.`, `λ = h/p, so the wave is ${num(Math.sqrt(K))} times shorter: 1.226 / ${num(Math.sqrt(K))} = ${num(L)} nm.`],
      sense: "Atoms in a crystal are about 0.2 nm apart. Electrons with 30 to 100 eV have wavelengths of about that size, and in 1927 a crystal sent them off in separate beams, some of the first proof that electrons act like waves.",
      // From the constants of nature: the speed first, then the momentum.
      proof: () => { const v = Math.sqrt((2 * K * 1.602e-19) / 9.109e-31); return 6.626e-34 / (9.109e-31 * v) / 1e-9; },
    });
  }
  const kind = r.int(0, 2), g = r.pick([1.05, 1.1, 1.2, 1.25, 1.4, 1.5, 1.6, 1.8, 2, 2.5, 3]), b = Math.sqrt(1 - 1 / (g * g)), who = r.pick(["proton", "electron", "neutron", "muon", "sodium atom"]), A = /^[aeiou]/.test(who) ? "An" : "A";
  if (kind === 0) return either(r, "× the speed of light", "First find v/c from E = m c² / √(1 − v²/c²). Then use c²/v for the crests.", {
    question: `${A} ${who} is so fast that its total energy is ${num(g)} times m c². How fast do the crests of its wave go, in units of the speed of light?`,
    right: { value: 1 / b, why: `1/√(1 − v²/c²) = ${num(g)} gives v = ${num(b)} c, and the crests go at c²/v = ${num(1 / b)} c.` },
    wrong: [
      { value: b, why: "That's the speed of the particle. For the crests, divide c by this number.", mistake: "crest-is-particle", work: [`v = √(1 − 1/${num(g)}²) c = ${num(b)} c`] },
      { value: g, why: `${num(g)} is the energy in units of m c². You still have to work out the speed from it.`, mistake: "wrong-energy", work: [`E / (m c²) = ${num(g)}`] },
      { value: 1 / (b * b), why: "You stopped at the square of the speed. Take the square root before you divide.", mistake: "evenly", work: [`v²/c² = ${num(b * b)}`, `1 / ${num(b * b)} = ${num(1 / (b * b))}`] },
    ],
    solution: ["The crests go at E/p, which is c²/v. So we need v.", `E = m c² / √(1 − v²/c²), so √(1 − v²/c²) = 1/${num(g)} = ${num(1 / g)}.`, `Then v²/c² = 1 − ${num(1 / (g * g))} = ${num(1 - 1 / (g * g))}, and v = ${num(b)} c.`, `So the crests go at c / ${num(b)} = ${num(1 / b)} times the speed of light.`],
    sense: "With more and more energy both speeds get closer to c, the particle's from below and the crests' from above.",
    proof: () => { const p = solve((q) => Math.hypot(q, 1) - g, 0, 10); return g / p; },
  });
  if (kind === 1) {
    const follow = r.chance(0.6), v = follow ? 1 / g : g;
    return either(r, "times", follow ? "The hand you're following is at x = v t. Put that into E t − p x." : "If you stay in one place, only E t changes.", {
      question: `${A} ${who} flies past with a total energy of ${num(g)} times m c². Compare it with one at rest, whose hand turns at the rate m c²/ħ. ${follow ? "You fly along beside it and keep your eyes on a single hand in the row. How many times as fast does that hand turn, by the clock of the people on the ground?" : "You stay in one place and watch the hands go by. How many times as fast does the direction of the hand in front of you change?"}`,
      right: { value: v, why: follow ? `With x = v t the angle E t − p x becomes m c² t × √(1 − v²/c²), and that root is 1/${num(g)} = ${num(1 / g)}.` : `If you stay in one place the angle grows as E t/ħ, and E is ${num(g)} times m c².` },
      wrong: [
        { value: 1 / v, why: follow ? "That's what you see if you stay in one place, where a new hand is in front of you at every moment. A hand that you follow runs slow." : "That's what you find when you follow a single hand. If you stay in one place, a new hand is in front of you at every moment.", mistake: "another-question", work: [follow ? `E / (m c²) = ${num(g)}` : `1 / ${num(g)} = ${num(1 / g)}`] },
        { value: 1, why: follow ? "That's true by a clock that flies along with you. The question asks about the clock of the people on the ground, and for them moving clocks run slow." : "That's what the particle's own clock says about its own hand. On the ground a whole row of hands flies past you, and each one points in a slightly different direction from the one before.", mistake: "another-question", work: ["It's the same particle, so the same rate"] },
        { value: b, why: "That's the speed as a fraction of c, not the rate of the hand.", mistake: "another-question", work: [`v/c = ${num(b)}`] },
      ],
      solution: follow
        ? ["The hand at the place x has turned by (E t − p x)/ħ.", "If you fly along, x = v t. Then E t − p x = (E − p v) t.", "With E = m c²/√ and p = m v/√ that's m c² t × √(1 − v²/c²), where √ is short for that same root.", `The root is 1/${num(g)} = ${num(1 / g)}. So this hand turns ${num(1 / g)} times as fast as one at rest.`]
        : ["The hand at the place x has turned by (E t − p x)/ħ.", "If you stay in one place, x doesn't change, so only E t grows.", `So the rate there is E/ħ, and E is ${num(g)} times m c².`, `The direction changes ${num(g)} times as fast as it does for one at rest.`],
      sense: follow ? "This is the old rule that moving clocks run slow, and here it turns up again." : "This doesn't break the rule that moving clocks run slow, because you never watch the same hand for more than a moment.",
      proof: () => { const E = g, p = g * b, angle = (t: number) => E * t - p * (follow ? b * t : 0); return slope(angle, 1); },
    });
  }
  const m = r.pick([0.511, 0.938, 1, 2, 3]), p = round(m * r.pick([0.5, 0.75, 1, 1.5, 2]), 3), E = Math.hypot(p, m), dp = round(p * 0.02, 2), E2 = Math.hypot(p + dp, m), v = (E2 - E) / dp, e1 = E.toFixed(5), e2 = E2.toFixed(5), shownSlope = (Number(e2) - Number(e1)) / dp;
  return either(r, "× the speed of light", "A lump moves at the slope of energy against momentum, so divide the growth of E by the growth of p.", {
    question: `A table gives the total energy of a particle with mass at two momenta close together. At p c = ${num(p)} GeV it's E = ${Number(e1)} GeV, and at p c = ${num(p + dp, 4)} GeV it's ${Number(e2)} GeV. How fast does a lump made of these waves move, in units of the speed of light?`,
    right: { value: v, why: `E grows by ${num(Number(e2) - Number(e1))} while p c grows by ${num(dp)}, so the slope is ${num(shownSlope)}.` },
    wrong: [
      { value: E / p, why: "You divided the energy itself by the momentum. That gives the speed of the crests. For the lump we need how much E grows.", mistake: "crest-is-particle", work: [`${Number(e1)} / ${num(p)} = ${num(E / p)}`] },
      { value: 1 / v, why: "Your fraction is upside down. The growth of E belongs on top, and the growth of p on the bottom.", mistake: "upside-down", work: [`${num(dp)} / ${num(Number(e2) - Number(e1))} = ${num(1 / v)}`] },
      { value: 1, why: "Only things without mass move at the speed of light.", mistake: "crest-is-particle" },
    ],
    solution: ["A lump is the place where waves of slightly different momentum are in step, and it moves at the slope of E against p.", `E grows by ${Number(e2)} − ${Number(e1)} = ${num(Number(e2) - Number(e1))}, and p c grows by ${num(dp)}.`, `The slope is ${num(Number(e2) - Number(e1))} / ${num(dp)} = ${num(shownSlope)}, in units of the speed of light.`],
    sense: `The crests go at E/p = ${num(E / p)}. Multiply that by the speed of the lump and you get 1, as you should.`,
    // The speed of a thing with this mass and momentum: p c² / E in the middle of the step.
    proof: () => (p + dp / 2) / Math.hypot(p + dp / 2, m),
  });
};

/** How much energy is left on each side, and how the wave changes. */
const step = (r: Random, level: Level): Made | null => {
  /** The distance in which the hand of an electron with this much energy of motion turns once around, found by walking. In nm. */
  const walk = (left: number) => { const p = Math.sqrt(2 * 9.109e-31 * left * 1.602e-19), dx = 1e-13; let angle = 0, x = 0; while (angle < TURN) { angle += (p * dx) / 1.0546e-34; x += dx; } return x / 1e-9; };
  const what = r.pick(["An electron", "A proton", "A muon"]);
  if (level === 1) {
    const [K0, V0] = r.pick([[4, 3], [9, 5], [9, 8], [16, 7], [16, 12], [25, 9], [25, 16], [5, 2], [6, 4], [8, 3], [10, 7], [3, 2], [12, 10], [7, 3]] as const), scale = r.pick([0.5, 1, 1, 2]), K = K0 * scale, V = V0 * scale, left = K - V, f = Math.sqrt(K / left);
    return either(r, "times", "How much kinetic energy is left? The momentum goes as its square root, and λ = h/p.", {
      question: `${what} with ${num(K)} eV of kinetic energy climbs a step of ${num(V)} eV. How many times as long is its wave on top?`,
      right: { value: f, why: `${num(K)} − ${num(V)} = ${num(left)} eV is left, so the wave is √(${num(K)}/${num(left)}) = ${num(f)} times as long.` },
      wrong: [
        { value: K / left, why: "You compared the energies. But the momentum goes as their square root, so the wavelength does too.", mistake: "evenly", work: [`${num(K)} / ${num(left)} = ${num(K / left)}`] },
        { value: Math.sqrt(K / V), why: `You used the ${num(V)} eV of the step. On top the particle moves with what's left, ${num(left)} eV.`, mistake: "wrong-energy", work: [`√(${num(K)}/${num(V)}) = ${num(Math.sqrt(K / V))}`] },
        { value: 1 / f, why: "That would be a shorter wave. On top the particle is slower, and slower means a longer wave.", mistake: "wrong-way", work: [`√(${num(left)}/${num(K)}) = ${num(1 / f)}`] },
        { value: K / V, why: "You compared the kinetic energy with the step. First take the step away, and then take the square root.", mistake: "wrong-energy", work: [`${num(K)} / ${num(V)} = ${num(K / V)}`] },
      ],
      solution: [`The total energy stays the same, so on top ${num(K)} − ${num(V)} = ${num(left)} eV of kinetic energy is left.`, `The kinetic energy is p²/2m, so p has shrunk by the factor √(${num(left)}/${num(K)}) = ${num(1 / f)}.`, `Since λ = h/p, the wave is longer by the factor 1 / ${num(1 / f)} = ${num(f)}.`],
      sense: "In time nothing has changed. The hand turns at the same rate on top as it did below.",
      proof: () => walk(left) / walk(K),
    });
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const K = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), V = round(K * r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9]), 3), left = K - V, L1 = ONE_VOLT / Math.sqrt(K), L2 = ONE_VOLT / Math.sqrt(left);
      return either(r, "nm", "Take away what the step costs, then compare the square roots.", {
        question: `An electron with ${num(K)} eV of kinetic energy has a wavelength of ${num(L1)} nm. It enters a region where its potential energy is ${num(V)} eV higher. What's its wavelength there, in nanometers?`,
        right: { value: L2, why: `${num(left)} eV is left. ${num(L1)} × √(${num(K)}/${num(left)}) = ${num(L1)} × ${num(Math.sqrt(K / left), 4)} = ${num(L2)} nm.` },
        wrong: [
          { value: (L1 * K) / left, why: "You compared the energies without the square root. The wavelength depends on the momentum.", mistake: "evenly", work: [`${num(L1)} × ${num(K)} / ${num(left)} = ${num((L1 * K) / left)}`] },
          { value: L1 * Math.sqrt(left / K), why: "The electron is slower there, so its wave has to be longer, not shorter.", mistake: "wrong-way", work: [`${num(L1)} × √(${num(left)}/${num(K)}) = ${num(L1 * Math.sqrt(left / K))}`] },
          { value: L1 * Math.sqrt(K / (K + V)), why: `You added the ${num(V)} eV. But the step has to be paid for out of the kinetic energy.`, mistake: "wrong-energy", work: [`${num(K)} + ${num(V)} = ${num(K + V)} eV`, `${num(L1)} × √(${num(K)}/${num(K + V)}) = ${num(L1 * Math.sqrt(K / (K + V)))}`] },
          { value: L1 * Math.sqrt(K / V), why: `You used the height of the step. What counts is what's left, ${num(left)} eV.`, mistake: "wrong-energy", work: [`${num(L1)} × √(${num(K)}/${num(V)}) = ${num(L1 * Math.sqrt(K / V))}`] },
        ],
        solution: [`The total energy is the same on both sides, so ${num(K)} − ${num(V)} = ${num(left)} eV of kinetic energy is left.`, `p goes as the square root, so it's √(${num(left)}/${num(K)}) = ${num(Math.sqrt(left / K))} of what it was.`, `That makes the wave longer by the factor 1 / ${num(Math.sqrt(left / K))} = ${num(Math.sqrt(K / left), 4)}.`, `${num(L1)} × ${num(Math.sqrt(K / left), 4)} = ${num(L2)} nm.`],
        sense: "Going uphill, a particle slows down, loses momentum and gets a longer wave.",
        proof: () => walk(left),
      });
    }
    if (kind === 1) {
      const K = r.pick([5, 10, 20, 30, 40, 54, 80, 100]), D = r.pick([4, 5, 8, 10, 12, 15]), inside = K + D, L1 = ONE_VOLT / Math.sqrt(K), L2 = ONE_VOLT / Math.sqrt(inside), metal = r.pick(["a metal", "a nickel crystal", "a block of copper"]);
      if (L2 / L1 > 0.96) return null;
      return either(r, "nm", "Inside, the potential energy is lower. Does that leave more kinetic energy, or less?", {
        question: `Electrons with ${num(K)} eV hit ${metal}. Outside, their wavelength is ${num(L1)} nm. Inside, their potential energy is ${D} eV lower. What's their wavelength inside, in nanometers?`,
        right: { value: L2, why: `Inside they have ${num(K)} + ${D} = ${num(inside)} eV of kinetic energy. ${num(L1)} × √(${num(K)}/${num(inside)}) = ${num(L2)} nm.` },
        wrong: [
          ...(K > D ? [{ value: ONE_VOLT / Math.sqrt(K - D), why: `You subtracted the ${D} eV. But V is lower inside, so there's more kinetic energy.`, mistake: "wrong-way", work: [`${num(K)} − ${D} = ${num(K - D)} eV`, `1.226 / √${num(K - D)} = ${num(ONE_VOLT / Math.sqrt(K - D))}`] }] : []),
          { value: (L1 * K) / inside, why: "You compared the energies without the square root.", mistake: "evenly", work: [`${num(L1)} × ${num(K)} / ${num(inside)} = ${num((L1 * K) / inside)}`] },
          { value: L1 * Math.sqrt(inside / K), why: "More kinetic energy makes the wave shorter, not longer.", mistake: "upside-down", work: [`${num(L1)} × √(${num(inside)}/${num(K)}) = ${num(L1 * Math.sqrt(inside / K))}`] },
        ],
        solution: [`The total energy stays the same. V is ${D} eV lower inside, so the kinetic energy is ${D} eV higher, which makes ${num(inside)} eV.`, `The momentum grows by the factor √(${num(inside)}/${num(K)}) = ${num(Math.sqrt(inside / K))}.`, `The wave gets shorter by the same factor: ${num(L1)} / ${num(Math.sqrt(inside / K))} = ${num(L2)} nm.`],
        sense: "People had to include this when they first sent electrons at a crystal. Without it the angles didn't quite fit.",
        proof: () => walk(inside),
      });
    }
    const K = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), n = r.pick([1.2, 1.25, 1.5, 2, 2.5, 3, 4]), V = K * (1 - 1 / (n * n));
    return either(r, "eV", "If the wave is n times as long, the momentum is n times smaller. What does that do to p²/2m?", {
      question: `${what} with ${num(K)} eV of kinetic energy climbs a step, and on top its wave is ${num(n)} times as long as before. How high is the step, in eV?`,
      right: { value: V, why: `The momentum is ${num(n)} times smaller, so the kinetic energy is ${num(n)}² = ${num(n * n)} times smaller, or ${num(K / (n * n), 4)} eV. The rest, ${num(V)} eV, went into the step.` },
      wrong: [
        { value: K / (n * n), why: "That's the kinetic energy left on top. The step is what's missing.", mistake: "wrong-energy", work: [`${num(K)} / ${num(n)}² = ${num(K / (n * n), 4)}`] },
        { value: K * (1 - 1 / n), why: "You let the energy shrink like the momentum. It goes as the square of the momentum.", mistake: "evenly", work: [`${num(K)} / ${num(n)} = ${num(K / n, 4)} eV left`, `${num(K)} − ${num(K / n, 4)} = ${num(K * (1 - 1 / n))}`] },
        { value: K * (n * n - 1), why: "You multiplied, but the energy has to shrink. A longer wave means less kinetic energy.", mistake: "wrong-way", work: [`${num(K)} × ${num(n)}² = ${num(K * n * n)} eV on top`] },
      ],
      solution: [`λ = h/p, so ${num(n)} times the wavelength is 1/${num(n)} of the momentum.`, `The kinetic energy goes as p², so ${num(K)} / ${num(n * n)} = ${num(K / (n * n), 4)} eV is left.`, `The total energy hasn't changed, so the step took ${num(K)} − ${num(K / (n * n), 4)} = ${num(V)} eV.`],
      sense: `The step has to be lower than ${num(K)} eV, or the wave would die away on top instead of running on.`,
      proof: () => solve((v) => walk(K - v) / walk(K) - n, 0, K * 0.98),
    });
  }
  if (r.chance(0.5)) {
    const cm = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), L = r.pick([5, 8, 10, 15, 20, 30]), v = r.pick([1000, 1500, 2000, 2200, 3000]), V = 1.675e-27 * 9.8 * cm * 0.01, t = (L * 0.01) / v, turns = (V * t) / 6.63e-34;
    return either(r, "turns", "The two hands differ by the energy m g h. Divide that by Planck's h to get turns per second. How long does the flight take?", {
      question: `A beam of neutrons (1.675 × 10⁻²⁷ kg) is split. One half flies ${num(cm)} cm higher than the other, and both fly ${L} cm at ${num(v)} m/s before they're joined. By how many turns are the two hands out of step then? (Planck's constant is 6.63 × 10⁻³⁴ J s, g = 9.8 m/s². The two speeds are practically the same.)`,
      right: { value: turns, why: `The extra height is worth ${num(V)} J. That makes ${num(V / 6.63e-34)} turns a second, and the flight lasts ${num(t)} s.` },
      wrong: [
        { value: turns * TURN, why: "You used ħ, which gives the angle in radians, 6.28 for each turn.", mistake: "h-or-hbar", work: [`${num(V)} × ${num(t)} / (1.055 × 10⁻³⁴) = ${num(turns * TURN)}`] },
        { value: turns * 100, why: `You put in the height as ${num(cm)} meters, but it's ${num(cm * 0.01)} meters.`, mistake: "power-of-ten", work: [`1.675 × 10⁻²⁷ × 9.8 × ${num(cm)} = ${num(V * 100)} J`] },
        { value: V / 6.63e-34, why: "That's how many turns they'd drift apart in a full second. The flight is much shorter.", mistake: "another-question", work: [`${num(V)} / (6.63 × 10⁻³⁴) = ${num(V / 6.63e-34)}`] },
      ],
      solution: [`The potential energy is higher up there by m g × height: 1.675 × 10⁻²⁷ × 9.8 × ${num(cm * 0.01)} = ${num(V)} J.`, "So there's less kinetic energy, and the hand turns less over the same distance. The missing angle is (energy difference) × time / ħ. To get turns, divide by h instead.", `The flight takes ${num(L * 0.01)} / ${num(v)} = ${num(t)} s.`, `${num(V)} × ${num(t)} / (6.63 × 10⁻³⁴) = ${num(turns)} turns.`],
      sense: "The energy is absurdly small, about a billionth of an eV for each centimeter. But Planck's constant is even smaller, so gravity shows up in the stripes.",
      // The other way: the wave on the upper path is a little longer. Count the waves that fit into the length on both paths.
      proof: () => { const slower = Math.sqrt(v * v - 2 * 9.8 * cm * 0.01); return (1.675e-27 * (v - slower) * L * 0.01) / 6.63e-34; },
    });
  }
  const K = r.pick([2, 3, 4, 5, 6, 8]), V = round(K * r.pick([0.3, 0.4, 0.5, 0.6, 0.75, 0.8]), 3), wide = r.pick([1, 1.5, 2, 3, 5]), left = K - V, k1 = Math.sqrt(K) / ONE_VOLT, k2 = Math.sqrt(left) / ONE_VOLT, lost = wide * (k1 - k2);
  return either(r, "waves", "How many waves fit into the plateau if V is 0 there? How many fit with only the kinetic energy that's left?", {
    question: `Two halves of an electron beam with ${num(K)} eV fly side by side. One crosses a plateau ${num(wide)} nm wide, where the potential energy is ${num(V)} eV. The other flies through empty space. How many waves behind is the first half after that? (At 1 eV an electron has a wavelength of 1.226 nm.)`,
    right: { value: lost, why: `In empty space ${num(wide * k1, 4)} waves fit into ${num(wide)} nm, but on the plateau only ${num(wide * k2, 4)} do. The difference is ${num(lost)}.` },
    wrong: [
      { value: wide * k2, why: "That's how many waves fit on the plateau. The question asks for the difference between the two halves.", mistake: "another-question", work: [`${num(wide)} / ${num(1 / k2, 4)} = ${num(wide * k2, 4)}`] },
      { value: (wide * Math.sqrt(V)) / ONE_VOLT, why: `You worked out the waves for ${num(V)} eV. But you have to take the square roots first, of ${num(K)} and of ${num(left)}, and then subtract.`, mistake: "wrong-energy", work: [`${num(wide)} × √${num(V)} / 1.226 = ${num((wide * Math.sqrt(V)) / ONE_VOLT)}`] },
      { value: lost * TURN, why: "That's the angle in radians. One wave is 6.28 radians.", mistake: "h-or-hbar", work: [`${num(lost)} × 6.28 = ${num(lost * TURN)}`] },
      { value: (wide * V) / ONE_VOLT, why: "You let the number of waves grow evenly with the energy. It goes as the square root.", mistake: "evenly", work: [`${num(wide)} × ${num(V)} / 1.226 = ${num((wide * V) / ONE_VOLT)}`] },
    ],
    solution: [`In empty space the wavelength is 1.226 / √${num(K)} = ${num(1 / k1, 4)} nm, so ${num(wide)} nm holds ${num(wide)} / ${num(1 / k1, 4)} = ${num(wide * k1, 4)} waves.`, `On the plateau ${num(K)} − ${num(V)} = ${num(left)} eV is left. The wavelength is 1.226 / √${num(left)} = ${num(1 / k2, 4)} nm, so it holds ${num(wide * k2, 4)} waves.`, `The first half is behind by ${num(wide * k1, 4)} − ${num(wide * k2, 4)} = ${num(lost)} waves.`],
    sense: "When the halves are joined, a whole number of waves would make no difference, and half a wave would make it dark. That's a way to measure a potential.",
    proof: () => wide / walk(K) - wide / walk(left),
  });
};

/** How fast the arrow of an electron fades when 1 eV is missing, for each nanometer, as in the lesson. */
const FADE = 5.1;
/** The arrow after some walls in a row, each with a missing energy and a width, shortened little by little. Squared. */
const through = (walls: readonly (readonly [number, number])[]) => { let a = 1; for (const [missing, wide] of walls) for (let i = 0; i < 4000; i++) a -= (a * FADE * Math.sqrt(missing) * wide) / 4000; return a * a; };
/** Alpha particles: the nucleus, their energy in MeV, and how many charges stay behind. */
const ALPHAS = [["uranium-238", 4.2, 90], ["thorium-232", 4.01, 88], ["radium-226", 4.78, 86], ["plutonium-239", 5.16, 92], ["americium-241", 5.49, 93], ["polonium-210", 5.3, 82], ["radon-222", 5.49, 84], ["polonium-214", 7.69, 82], ["uranium-235", 4.4, 90], ["polonium-212", 8.78, 82]] as const;

const throughTheWall = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    if (r.chance(0.5)) {
      const k = r.pick([3, 4, 5, 6, 7, 8, 10, 12, 20]), n = r.pick([2, 3, 4]), N = k ** n, layer = r.pick(["layer of atoms", "sheet of oxide", "film of oil"]), layers = layer.replace(" of", "s of");
      return either(r, "", `Each ${layer} lets through 1 in ${k} of the electrons that reach it.`, {
        question: `When electrons hit one ${layer}, 1 in ${k} gets through. How many have to hit ${["two", "three", "four"][n - 2]} ${layers}, one right behind the other, for one to get through?`,
        right: { text: `${num(N)}`, value: N, why: `Each one takes the same fraction of what's left: ${Array(n).fill(k).join(" × ")} = ${num(N)}.` },
        wrong: [
          { text: `${num(k * n)}`, value: k * n, why: "You added the losses. But fractions of what's left multiply.", mistake: "evenly", work: [`${n} × ${k} = ${num(k * n)}`] },
          { text: `${num(N * N)}`, value: N * N, why: `1 in ${k} is already a chance, so the square is in it. Don't square it again.`, mistake: "amplitude-is-chance", work: [`${num(N)}² = ${num(N * N)}`] },
          { text: `${num(k ** (n - 1))}`, value: k ** (n - 1), why: `That's for ${n === 2 ? "one of them" : ["", "", "", "two of them", "three of them"][n]}. The last one takes its fraction too.`, mistake: "another-question", ...(n > 2 && { work: [`${Array(n - 1).fill(k).join(" × ")} = ${num(k ** (n - 1))}`] }) },
        ],
        solution: [`One ${layer} lets 1 in ${k} through.`, `Of those, the next one lets 1 in ${k} through again, and so on.`, `${Array(n).fill(k).join(" × ")} = ${num(N)}, so 1 in ${num(N)}.`],
        sense: "This is how you recognize a power of e. Every extra bit of thickness takes its fraction of what's left.",
        proof: () => { let left = 1; for (let i = 0; i < n; i++) left -= left * (1 - 1 / k); return 1 / left; },
      });
    }
    const n = r.pick([1.5, 2, 2.5, 3, 4]), closer = r.chance(0.4), f = 10 ** n, start = r.pick([0.01, 0.1, 0.5, 1, 2]), v = closer ? start * f : start / f;
    if (v < 1e-3 || v > 200) return null;
    return either(r, "billionths of an ampere", "How many steps of 0.1 nm is that? Each one is a factor of 10.", {
      question: `In a tunneling microscope a current of ${num(start)} billionths of an ampere flows between the tip and the metal. It changes tenfold for every 0.1 nm of distance. The tip is moved ${num(n * 0.1)} nm ${closer ? "closer" : "farther away"}. How big is the current now, in billionths of an ampere?`,
      right: { value: v, why: `${num(n * 0.1)} nm is ${num(n)} steps of 0.1 nm. That's a factor of ${num(f)}: ${num(start)} ${closer ? "×" : "/"} ${num(f)} = ${num(v)}.` },
      wrong: [
        { value: closer ? start * 10 * n : start / (10 * n), why: "You added the factors. But every step multiplies or divides what's there by 10.", mistake: "evenly", work: [`${num(n)} × 10 = ${num(10 * n)}`, `${num(start)} ${closer ? "×" : "/"} ${num(10 * n)} = ${num(closer ? start * 10 * n : start / (10 * n))}`] },
        { value: closer ? start / f : start * f, why: closer ? "Closer means a thinner wall, so more gets through." : "Farther away means a thicker wall, so less gets through.", mistake: "upside-down", work: [`${num(start)} ${closer ? "/" : "×"} ${num(f)} = ${num(closer ? start / f : start * f)}`] },
        { value: closer ? start * f * f : start / (f * f), why: "The factor of ten is already for the current, which means for the chance. Don't square it again.", mistake: "amplitude-is-chance", work: [`${num(f)}² = ${num(f * f)}`, `${num(start)} ${closer ? "×" : "/"} ${num(f * f)} = ${num(closer ? start * f * f : start / (f * f))}`] },
      ].filter((w) => w.value > 1e-3),
      solution: [`${num(n * 0.1)} nm is ${num(n)} steps of 0.1 nm.`, `Each step is a factor of 10, so together they make 10 to the power ${num(n)}, which is ${num(f)}.`, `The gap is ${closer ? "thinner, so the current grows" : "thicker, so the current shrinks"}: ${num(start)} ${closer ? "×" : "/"} ${num(f)} = ${num(v)} billionths of an ampere.`],
      sense: "A bump one atom high, 0.2 to 0.3 nm, changes the current a hundredfold or more. That's why the microscope can see it.",
      proof: () => { let i = start; const s = 100000, share = Math.log(10) * n; for (let j = 0; j < s; j++) i += ((closer ? 1 : -1) * i * share) / s; return i; },
    });
  }
  if (level === 2) {
    const E = r.pick([1, 1.5, 2, 3, 4, 5]), M = r.pick([0.25, 0.5, 1, 1.5, 2, 3, 4, 4.5]), V = E + M, w = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]), G = 2 * FADE * Math.sqrt(M) * w, p = Math.exp(-G);
    if (r.chance(0.3)) {
      const share = r.pick([2, 4, 5, 9, 10, 12, 15, 16, 20, 25]) / 100, k = r.pick([2, 3, 1.5, 0.5]), v = share ** k;
      if (v < 0.001) return null;
      return either(r, "%", "The thickness is in the power of e. What happens to e^(−x) when you multiply x?", {
        question: `A thin wall lets ${num(100 * share)} percent of the electrons through. What percent would get through the same kind of wall if it were ${k === 0.5 ? "half" : `${num(k)} times`} as thick?`,
        right: { value: 100 * v, why: `The power of e is ${k === 0.5 ? "halved" : `multiplied by ${num(k)}`}, so the chance is ${num(share)} to the power ${num(k)}, or ${pct(v)} percent.` },
        wrong: [
          { value: (100 * share) / k, why: "You divided by the thickness. But every bit of thickness takes the same fraction of what's left.", mistake: "evenly", work: [`${num(100 * share)} / ${num(k)} = ${num((100 * share) / k)}`] },
          { value: 100 * share ** (2 * k), why: "The chance is already a square. Only the thickness changes the power now.", mistake: "amplitude-is-chance", work: [`${num(share)} to the power ${num(2 * k)}`] },
          { value: 100 * share, why: "That's the old chance. The thickness matters, and it matters a lot.", mistake: "another-question" },
        ],
        solution: ["The chance is e^(−2qw/ħ), with the thickness w in the power.", `${k === 0.5 ? "Half" : `${num(k)} times`} the thickness means ${k === 0.5 ? "half" : `${num(k)} times`} the power. And e^(−x × ${num(k)}) is e^(−x) to the power ${num(k)}.`, `${num(share)} to the power ${num(k)} is ${num(v)}, so ${pct(v)} percent${k === 0.5 ? ", the square root" : k === 2 ? `: ${num(share)} × ${num(share)}` : ""}.`],
        sense: k > 1 ? "A thicker wall lets less through, and the chance drops faster than the thickness grows." : "A thinner wall lets more through. Two of them in a row have to give the old chance again, and they do.",
        proof: () => 100 * through([[1, (k * solve((x) => -Math.log(through([[1, x]])) + Math.log(share), 0, 3))]]),
      });
    }
    if (p < 0.002 || G < 1.5) return null;
    return either(r, "%", "What's missing is V − E. Take its square root, times 5.1, times the thickness, times 2. That's the power of e.", {
      question: `An electron with ${num(E)} eV hits a wall ${num(V)} eV high and ${num(w)} nm thick. When 1 eV is missing, its arrow fades with q/ħ = 5.1 per nanometer, and q goes as the square root of the missing energy. Roughly what's the chance, in percent, that it gets through?`,
      right: { value: 100 * p, why: `${num(M)} eV is missing, so q/ħ = 5.1 × ${num(Math.sqrt(M))} = ${num(FADE * Math.sqrt(M))}. The power is 2 × ${num(FADE * Math.sqrt(M))} × ${num(w)} = ${num(G, 4)}, and e^(−${num(G, 4)}) is ${pct(p)} percent.` },
      wrong: [
        { value: 100 * Math.exp(-G / 2), why: "That's how much of the arrow is left. The chance is its square, which doubles the power.", mistake: "amplitude-is-chance", work: [`e^(−${num(G / 2, 4)}) is ${pct(Math.exp(-G / 2))} percent`] },
        { value: 100 * Math.exp(-2 * FADE * Math.sqrt(V) * w), why: `You used the full height of ${num(V)} eV. But the electron already has ${num(E)} eV, so only ${num(M)} eV is missing.`, mistake: "wrong-energy", work: [`5.1 × √${num(V)} = ${num(FADE * Math.sqrt(V))}`, `e^(−${num(2 * FADE * Math.sqrt(V) * w)})`] },
        { value: 100 * Math.exp(-2 * FADE * M * w), why: "You left out the square root. It's the square of q that's proportional to the missing energy.", mistake: "evenly", work: [`5.1 × ${num(M)} = ${num(FADE * M)}`, `e^(−${num(2 * FADE * M * w)})`] },
        { value: 100 * (E / V), why: "The chance isn't the fraction of the height it could climb. A thick wall of the same height would let almost nothing through.", mistake: "borrowed-energy", work: [`${num(E)} / ${num(V)} = ${num(E / V)}`] },
      ],
      solution: [`The energy missing in the wall is ${num(V)} − ${num(E)} = ${num(M)} eV.`, `q goes as its square root, so q/ħ = 5.1 × √${num(M)} = ${num(FADE * Math.sqrt(M))} per nanometer.`, `On the way through the wall the arrow shrinks to e^(−${num(FADE * Math.sqrt(M))} × ${num(w)}) = e^(−${num(G / 2, 4)}).`, `The chance is the square of that, and e^(−${num(G, 4)}) is ${pct(p)} percent.`],
      sense: "We say “roughly” because the exact formula has a number in front, never more than 4. The electron comes out with its full energy. Only the arrow got shorter in the wall.",
      proof: () => 100 * through([[M, w]]),
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [M1, M2] = r.some([0.5, 1, 1.5, 2, 3, 4], 2), w1 = r.pick([0.05, 0.1, 0.15, 0.2]), w2 = r.pick([0.05, 0.1, 0.15, 0.2]), g1 = 2 * FADE * Math.sqrt(M1) * w1, g2 = 2 * FADE * Math.sqrt(M2) * w2, p = Math.exp(-g1 - g2);
    if (p < 0.002 || g1 + g2 < 1.5) return null;
    return either(r, "%", "Cut the wall into its two slices. Each has its own power of e, and when you multiply powers of e, the powers add.", {
      question: `A wall has two slices. In the first, ${num(w1)} nm thick, an electron is missing ${num(M1)} eV. In the second, ${num(w2)} nm thick, it's missing ${num(M2)} eV. (With 1 eV missing, q/ħ is 5.1 per nanometer, and q goes as the square root of the missing energy.) Roughly what percent get through?`,
      right: { value: 100 * p, why: `The powers are ${num(g1, 4)} and ${num(g2, 4)}, together ${num(g1 + g2, 4)}, and e^(−${num(g1 + g2, 4)}) is ${pct(p)} percent.` },
      wrong: [
        { value: 100 * Math.exp(-(g1 + g2) / 2), why: "That's what's left of the arrow. The chance is its square.", mistake: "amplitude-is-chance", work: [`e^(−${num((g1 + g2) / 2, 4)}) is ${pct(Math.exp(-(g1 + g2) / 2))} percent`] },
        { value: 100 * Math.exp(-2 * FADE * (M1 * w1 + M2 * w2)), why: "You put in the missing energies without taking the square root.", mistake: "evenly", work: [`2 × 5.1 × (${num(M1)} × ${num(w1)} + ${num(M2)} × ${num(w2)}) = ${num(2 * FADE * (M1 * w1 + M2 * w2))}`] },
        { value: 100 * Math.exp(-Math.max(g1, g2)), why: "That's only the harder slice. The other one makes the arrow shorter too.", mistake: "another-question", work: [`e^(−${num(Math.max(g1, g2))})`] },
      ],
      solution: [`First slice: 2 × 5.1 × √${num(M1)} × ${num(w1)} = ${num(g1, 4)}.`, `Second slice: 2 × 5.1 × √${num(M2)} × ${num(w2)} = ${num(g2, 4)}.`, `The electron has to get through both, so the chances multiply and the powers add: ${num(g1, 4)} + ${num(g2, 4)} = ${num(g1 + g2, 4)}.`, `e^(−${num(g1 + g2, 4)}) is ${pct(p)} percent.`],
      sense: "With more and thinner slices you can work out a hill of any shape. That's how the lifetime of uranium was worked out.",
      proof: () => 100 * through([[M1, w1], [M2, w2]]),
    });
  }
  if (kind === 1) {
    const [nucleus, E, Z] = r.pick(ALPHAS), top = r.pick([26, 27, 28, 29, 30]), v = (2.88 * Z) / E;
    if (r.chance(0.5)) return either(r, "fm", "The forbidden stretch ends where the hill has come down to the alpha's own energy.", {
      question: `Outside ${nucleus} the hill for an alpha particle is 2.88 × ${Z} / r MeV high, with r in femtometers (fm). The alphas come out with ${num(E)} MeV. How far from the center, in fm, do they leave the forbidden stretch?`,
      right: { value: v, why: `The hill is ${num(2.88 * Z)} / r. It comes down to ${num(E)} MeV at r = ${num(2.88 * Z)} / ${num(E)} = ${num(v)} fm.` },
      wrong: [
        { value: (2.88 * Z) / top, why: `That's where the hill is ${top} MeV high, near its top. The alpha never has that much energy.`, mistake: "borrowed-energy", work: [`${num(2.88 * Z)} / ${top} = ${num((2.88 * Z) / top)}`] },
        { value: v - 9, why: "That's how thick the forbidden stretch is, since it begins at about 9 fm. The question asks for the distance from the center.", mistake: "another-question", work: [`${num(2.88 * Z)} / ${num(E)} = ${num(v)}`, `${num(v)} − 9 = ${num(v - 9)}`] },
      ],
      solution: [`2.88 × ${Z} = ${num(2.88 * Z)}, so the hill is ${num(2.88 * Z)} / r MeV high at a distance r.`, `The alpha is in the forbidden stretch wherever the hill is higher than ${num(E)} MeV.`, `That ends where the two are equal: r = ${num(2.88 * Z)} / ${num(E)} = ${num(v)} fm.`],
      sense: `The hill begins at about 9 fm. So the wall is some ${num(Math.round(v - 9))} fm thick, while the whole nucleus is about 18 fm across. With more energy the wall would be much thinner.`,
      proof: () => { let x = 9; while ((2 * Z * 1.602e-19 * 1.602e-19) / (4 * Math.PI * 8.854e-12 * x * 1e-15) / 1.602e-13 > E) x += 0.01; return x; },
    });
    const over = `About ${top} MeV`, tail = r.pick(["In a photographic film the length of the track shows the energy.", "A detector stops them and measures all their energy.", "Far away, the electric push of the nucleus is over."]);
    return {
      question: `The hill around ${nucleus} is about ${top} MeV high. Suppose an alpha really had climbed over the top, starting down from there with almost no speed. With what energy would it arrive far outside? ${tail}`,
      right: { text: over, value: top, why: `Rolling down the whole hill turns all of its height into kinetic energy. Real alphas come out with ${num(E)} MeV, so they were never on top.` },
      wrong: [
        { text: `${num(E)} MeV, as measured`, value: E, why: "That's what we find, and it shows that no alpha came over the top. From the top it would have more.", mistake: "borrowed-energy", work: [`It borrows ${num(top - E)} MeV and gives it back`] },
        { text: `${num(top - E)} MeV, the missing part`, value: top - E, why: "That's how far the top is above the alpha's energy. Rolling down from the top gives it the full height.", mistake: "wrong-energy", work: [`${top} − ${num(E)} = ${num(top - E)}`] },
        { text: "0 MeV, because it used up everything on the climb", value: 0, why: "On top it has almost no kinetic energy left. But then it rolls down the outside, and the hill gives it all back.", mistake: "borrowed-energy" },
      ],
      solution: [`On top, its total energy is the height of the hill, about ${top} MeV.`, "Outside, the electric push drives it away, and the potential energy turns into kinetic energy.", `Far away V is zero, so all ${top} MeV is kinetic energy.`, `But we measure ${num(E)} MeV. So the alphas took another way out, through the hill.`],
      sense: "The energy gives it away. It tells you at what level the alpha crossed.",
      // Follow it down the hill in small steps, adding up force times distance.
      proof: () => { const c = 2.88 * Z, start = c / top; return round(area((x) => c / (x * x), start, start * 60, 200000) + c / (start * 60), 2); },
    };
  }
  const G = r.int(34, 90), d = r.pick([2, 3, 4, 5, 6, 7, 8]), v = Math.exp(d), what = r.pick(["alpha particles", "protons"]);
  return either(r, "times", "The chance at each hit is a power of e. What's the ratio of two chances like that?", {
    question: `Two nuclei send out ${what}. Inside, the particles hit the wall equally often. The chance at each hit is e^(−${G + d}) for the first nucleus and e^(−${G}) for the second. How many times as long does the first one last?`,
    right: { value: v, why: `The ratio of the chances is e^(−${G}) / e^(−${G + d}) = e^${d === 2 ? "²" : d === 3 ? "³" : `(${d})`}, which is ${num(v)}.` },
    wrong: [
      { value: (G + d) / G, why: "You compared the powers. But the chances themselves are powers of e.", mistake: "evenly", work: [`${G + d} / ${G} = ${num((G + d) / G)}`] },
      { value: d, why: `${d} is the difference between the powers. It still has to go into the power of e.`, mistake: "another-question", work: [`${G + d} − ${G} = ${d}`] },
      { value: Math.exp(2 * d), why: "These are already chances. The square is in them, so don't square them again.", mistake: "amplitude-is-chance", work: [`e^(2 × ${d}) = ${num(Math.exp(2 * d))}`] },
      { value: 1 / v, why: "The one with the smaller chance needs more hits, so it lasts longer, not shorter.", mistake: "upside-down", work: [`e^(−${d}) = ${num(1 / v)}`] },
    ],
    solution: ["The average life is 1 / (hits a second × chance at each hit).", "The hits are the same for both, so the lives go as 1 / chance.", `e^(−${G}) / e^(−${G + d}) = e^(${G + d} − ${G}) = e^(${d}).`, `That's ${num(v)}.`],
    sense: `The powers for the two walls differ by only ${num((100 * d) / G, 2)} percent, but the lives differ by a factor of ${num(v)}. Only an exponential does that.`,
    proof: () => { let a = 1; for (let i = 0; i < 200000; i++) a *= 1 + d / 200000; return a; },
  });
};

/** Places where the potential energy changes, and over how many nanometers. Only charged things notice a voltage. */
const PLACES: Record<"charged" | "neutron" | "atom", readonly (readonly [string, number])[]> = {
  charged: [["passes between two plates of a picture tube, where the potential energy changes over 1 cm", 1e7], ["crosses a gap of 2 mm in which the potential energy falls evenly", 2e6], ["flies over a hill of potential energy that rises over a tenth of a millimeter", 1e5], ["comes to the edge of a metal, where the potential energy jumps within 0.1 nm", 0.1], ["meets a row of atoms, where the potential energy goes up and down every 0.2 nm", 0.2], ["meets a thin film, where the potential energy jumps up and down within 0.3 nm", 0.3]],
  neutron: [["flies through a magnet, where the potential energy changes over 5 cm", 5e7], ["climbs 1 cm against gravity", 1e7], ["meets a row of atoms, where the potential energy goes up and down every 0.2 nm", 0.2]],
  atom: [["flies past a charged plate, where the potential energy changes over 5 mm", 5e6], ["meets the surface of a crystal, where the potential energy goes up and down every 0.2 nm", 0.2]],
};

const wavesBend = (r: Random, level: Level): Made | null => {
  const K = r.pick([100, 200, 250, 400, 500, 800, 1000, 2000]), dV = round(K * r.pick([0.01, 0.02, 0.03, 0.04, 0.05]), 3), D = r.pick([0.5, 1, 1.5, 2, 2.5]), L = r.pick([1, 2, 3, 4, 5, 6]), angle = (dV * L) / (2 * K * D), mass = 9.109e-31, e = 1.602e-19, v0 = Math.sqrt((2 * K * e) / mass);
  if (level === 1) {
    if (r.chance(0.5)) {
      const k = r.pick([20, 40, 50, 100, 150, 300, 500]), up = round(k * r.pick([0.02, 0.04, 0.05, 0.08, 0.1, 0.12]), 3), v = 100 * (Math.sqrt(k / (k - up)) - 1);
      return either(r, "%", "What fraction of the kinetic energy is missing at the top? The momentum goes as the square root.", {
        question: `A wide beam of electrons with ${k} eV flies through a region where the potential energy at the top is ${num(up)} eV higher than at the bottom, where it's 0. By how many percent is the wave longer at the top than at the bottom?`,
        right: { value: v, why: `At the top ${num(k - up)} eV is left. √(${k}/${num(k - up)}) = ${num(Math.sqrt(k / (k - up)), 5)}, so the wave is ${num(v)} percent longer.` },
        wrong: [
          { value: (100 * up) / k, why: "That's the change in the energy. The momentum and the wavelength go as the square root, and for a small change that's about half as much.", mistake: "evenly", work: [`${num(up)} / ${k} = ${num((100 * up) / k)} percent`] },
          { value: 100 * Math.sqrt(up / k), why: `You took the square root of the ${num(up)} eV alone. First find what's left, then compare the square roots.`, mistake: "wrong-energy", work: [`√(${num(up)}/${k}) = ${num(Math.sqrt(up / k))}`] },
          { value: (200 * up) / k, why: "For a small change, taking a square root gives you about half of it, not twice as much.", mistake: "upside-down", work: [`2 × ${num((100 * up) / k)} = ${num((200 * up) / k)} percent`] },
        ],
        solution: [`E is the same at the top and at the bottom, so at the top ${k} − ${num(up)} = ${num(k - up)} eV of kinetic energy is left.`, "λ goes as 1 over the square root of the kinetic energy.", `√(${k} / ${num(k - up)}) = ${num(Math.sqrt(k / (k - up)), 5)}, which is ${num(v)} percent more than 1.`],
        sense: "It's a small difference. But over millions of waves the hand at the top falls far behind the one at the bottom, and the crests lean over.",
        proof: () => { const speed = (left: number) => Math.sqrt((2 * left * e) / mass); return 100 * (speed(k) / speed(k - up) - 1); },
      });
    }
    const [who, nm, kind] = r.pick([["An electron with a wavelength of 0.1 nm", 0.1, "charged"], ["An electron with a wavelength of 0.2 nm", 0.2, "charged"], ["An electron with a wavelength of 0.7 nm", 0.7, "charged"], ["An electron with a wavelength of 0.05 nm", 0.05, "charged"], ["A proton with a wavelength of 0.02 nm", 0.02, "charged"], ["A neutron with a wavelength of 0.18 nm", 0.18, "neutron"], ["A slow neutron with a wavelength of 1 nm", 1, "neutron"], ["A helium atom with a wavelength of 0.1 nm", 0.1, "atom"], ["A helium atom with a wavelength of 0.06 nm", 0.06, "atom"]] as const);
    const [where, change] = r.pick(PLACES[kind]);
    const ball = change / nm > 100, ratio = num(Number((change / nm).toPrecision(2)));
    if (!ball && change / nm > 4) return null;
    return {
      question: `${who} ${where}. What will it do there?`,
      right: { text: ball ? "Follow the path of a ball, as F = m a says" : "Act like a wave, with reflections and spreading", value: ball ? "ball" : "wave", why: ball ? `V changes over ${ratio} wavelengths. So from one crest to the next it's practically level, and the wave bends gently.` : `V changes within about ${ratio} ${ratio === "1" ? "wavelength" : "wavelengths"}. You can't talk about a path anymore.` },
      wrong: ball ? [
        { text: "Act like a wave and spread, as everything does", value: "wave, all", why: "Everything has a wavelength. But this one is far too short to show. What counts is how it compares with the distance over which V changes.", mistake: "wrong-border" },
        { text: "You can't tell without knowing how fast it is", value: "speed", why: "The speed is already in the wavelength. Comparing the two lengths is enough.", mistake: "wrong-border" },
      ] : [
        { text: "Follow the path of a ball, as F = m a says", value: "ball, all", why: "Newton's law holds when V hardly changes over one wavelength. Here V changes within a few wavelengths or less.", mistake: "wrong-border" },
        { text: "Follow the path of a ball, because the force is so big", value: "force", why: "The sudden change is exactly why the picture of a ball fails. Part of the wave is reflected even where a ball would get through.", mistake: "wrong-border" },
      ],
      solution: [`Compare two lengths. The wavelength is ${num(nm)} nm, and V changes over ${num(change)} nm.`, `Divide the second by the first, and you get ${ratio}.`, ball ? "Over one wavelength V is practically the same. So the wave runs on and turns a little, just as the force would turn a ball." : "V changes a lot within a few wavelengths or less. So part of the wave is reflected, and it spreads out."],
      sense: ball ? "That's why the engineers of old television tubes could use Newton's law and never had to think about waves." : "This is how crystals and thin films sort electrons and neutrons.",
      proof: () => { let x = 0, waves = 0; while (x < change && waves < 100) { x += nm; waves++; } return waves >= 100 ? "ball" : "wave"; },
    };
  }
  // The beam must not run into a plate.
  if (angle * L > 0.6 * D) return null;
  if (level === 2) {
    const v = 1000 * angle;
    return either(r, "thousandths of a radian", "The force is ΔV/D and the time is L/v. Multiply them for the sideways momentum and divide that by p. Remember that v × p is twice the kinetic energy.", {
      question: `Electrons with ${num(K)} eV fly ${L} cm between two plates ${num(D)} cm apart. The potential energy at the upper plate is ${num(dV)} eV higher than at the lower one. By what angle does the wave bend, in thousandths of a radian?`,
      right: { value: v, why: `The angle is ΔV L / (v p D), and v p = 2 × ${num(K)} eV. That gives ${num(dV)} × ${L} / (${num(2 * K)} × ${num(D)}) = ${num(angle)}.` },
      wrong: [
        { value: 2 * v, why: "You used the kinetic energy in place of v × p. But ½ m v² is only half of m v².", mistake: "wrong-energy", work: [`${num(dV)} × ${L} / (${num(K)} × ${num(D)}) = ${num(2 * angle)}`] },
        { value: (1000 * dV * D) / (2 * K * L), why: "You swapped the length and the height. A longer trip has to bend the wave more, and plates farther apart bend it less.", mistake: "upside-down", work: [`${num(dV)} × ${num(D)} / (${num(2 * K)} × ${L}) = ${num((dV * D) / (2 * K * L))}`] },
        { value: (1000 * dV) / (2 * K), why: "You left out the lengths. It matters how long the field acts and how steep it is.", mistake: "another-question", work: [`${num(dV)} / ${num(2 * K)} = ${num(dV / (2 * K))}`] },
      ],
      solution: ["Sideways momentum = force × time = (ΔV/D) × (L/v). Divide that by p to get the angle.", `So the angle is ΔV L / (v p D). And v p is m v², twice the kinetic energy, which makes ${num(2 * K)} eV.`, `${num(dV)} × ${L} / (${num(2 * K)} × ${num(D)}) = ${num(angle)} radians. The centimeters cancel, and so do the eV.`, `That's ${num(v)} thousandths of a radian, toward the lower plate.`],
      sense: `That's ${dec(angle * 57.3, 1)}°. There's no h left in the result, so a ball with the same energy would bend just as much.`,
      // The other way: let a small ball with the charge of an electron fly through the field.
      proof: () => { const t = (L * 0.01) / v0, b = moving({ vx: v0 }, () => [0, ((dV * e) / (D * 0.01)) / mass], (q) => q.t >= t * (1 - 1e-6), t / 2000); return (1000 * b.vy) / b.vx; },
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const S = r.pick([10, 15, 20, 25, 30]), v = angle * (S + L / 2);
    return either(r, "cm", "First find the angle, ΔV L / (2 K D), where K is the kinetic energy. After the plates the beam flies straight, as if it had bent all at once in the middle of the plates.", {
      question: `In a picture tube, electrons with ${num(K)} eV fly ${L} cm between two plates ${num(D)} cm apart. The potential energy differs by ${num(dV)} eV from plate to plate. The screen is ${S} cm past the end of the plates. How far does the spot move on the screen, in cm?`,
      right: { value: v, why: `The angle is ${num(dV)} × ${L} / (${num(2 * K)} × ${num(D)}) = ${num(angle)}. From the middle of the plates to the screen it's ${num(S + L / 2)} cm, and ${num(angle)} × ${num(S + L / 2)} = ${num(v)} cm.` },
      wrong: [
        { value: (angle * L) / 2, why: "That's how far off it is when it leaves the plates. From there it flies on at an angle.", mistake: "another-question", work: [`${num(angle)} × ${num(L / 2)} = ${num((angle * L) / 2)} cm`] },
        { value: 2 * v, why: "You used the kinetic energy in place of v × p. But ½ m v² is only half of m v².", mistake: "wrong-energy", work: [`Angle ${num(dV)} × ${L} / (${num(K)} × ${num(D)}) = ${num(2 * angle)}`] },
        { value: (dV * D * (S + L / 2)) / (2 * K * L), why: "You swapped the length and the height of the plates in the angle.", mistake: "upside-down", work: [`Angle ${num((dV * D) / (2 * K * L))}`] },
      ],
      solution: [`The angle is ΔV L / (2 K D) = ${num(dV)} × ${L} / (${num(2 * K)} × ${num(D)}) = ${num(angle)} radians.`, `Between the plates it bends evenly, so at the end it's ½ × ${num(angle)} × ${L} = ${num((angle * L) / 2)} cm off.`, `After that it flies straight for ${S} cm at this angle, which adds ${num(angle * S)} cm.`, `Together that's ${num((angle * L) / 2)} + ${num(angle * S)} = ${num(v)} cm.`],
      sense: "The wave picture and Newton's law give the same spot. That's why people who thought of electrons as little balls could invent television.",
      proof: () => { const t = (L * 0.01) / v0, b = moving({ vx: v0 }, () => [0, ((dV * e) / (D * 0.01)) / mass], (q) => q.t >= t * (1 - 1e-6), t / 2000); return 100 * (b.y + (b.vy / b.vx) * S * 0.01); },
    });
  }
  if (kind === 1) {
    const v = ((dV * e * L * 0.01) / v0 / 6.626e-34) / 1e6;
    return either(r, "million turns", "Energy difference ÷ h is the number of turns per second. How long does an electron take to cross this stretch?", {
      question: `Electrons with ${num(K)} eV fly at ${num(v0 / 1e6, 4)} million m/s. For ${L} cm the potential energy at the top of the beam is ${num(dV)} eV higher than at the bottom. After that, how many million turns behind is the hand at the top? (h = 4.14 × 10⁻¹⁵ eV s)`,
      right: { value: v, why: `The flight takes ${num((L * 0.01) / v0)} s, and the hand at the top loses ${num(dV)} / (4.14 × 10⁻¹⁵) = ${num(dV / 4.14e-15)} turns a second.` },
      wrong: [
        { value: v * TURN, why: "You used ħ, which gives the angle in radians.", mistake: "h-or-hbar", work: [`${num(dV)} / (6.58 × 10⁻¹⁶) = ${num(dV / 6.58e-16)}`] },
        { value: (v * K) / dV, why: `You used the full kinetic energy. But the hand only falls behind because of the difference of ${num(dV)} eV.`, mistake: "not-the-difference", work: [`${num(K)} / (4.14 × 10⁻¹⁵) = ${num(K / 4.14e-15)}`] },
        { value: v * 100, why: `You put in ${L} cm as ${L} m.`, mistake: "power-of-ten", work: [`${L} / (${num(v0 / 1e6, 4)} × 10⁶) = ${num(L / v0)} s`] },
      ],
      solution: [`The flight takes ${num(L * 0.01)} / (${num(v0 / 1e6, 4)} × 10⁶) = ${num((L * 0.01) / v0)} s.`, "At the top the kinetic energy is smaller by ΔV. Over the distance L the hand there turns by ΔV L/(v ħ) less. Counted in full turns, that's ΔV × time / h.", `${num(dV)} / (4.14 × 10⁻¹⁵) = ${num(dV / 4.14e-15)} turns a second.`, `Over ${num((L * 0.01) / v0)} s that makes ${num(v)} million turns.`],
      sense: "To make up for that, the top of a crest has to be this many wavelengths farther along. That's what makes the crests lean.",
      // Count the waves along the way at the bottom and at the top.
      proof: () => { const waves = (left: number) => (Math.sqrt(2 * mass * left * e) * L * 0.01) / 6.626e-34, small = 1e-3; return ((waves(K) - waves(K - dV * small)) / small) / 1e6; },
    });
  }
  const lambda = r.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2]), N = r.pick([2000, 5000, 8000, 10000, 20000, 50000]), wide = r.pick([0.2, 0.5, 1, 2]), v = (N * lambda * 1e-6) / wide;
  return either(r, "thousandths of a radian", "How far ahead does the top of a crest have to be to make up for these turns? A small angle is the sideways distance divided by the height.", {
    question: `A beam ${num(wide)} mm high has a wavelength of ${num(lambda)} nm. It passes through a region with a potential, and the hand at the top ends up with ${num(N)} fewer turns than the one at the bottom. By what angle has the beam bent, in thousandths of a radian?`,
    right: { value: 1000 * v, why: `The top of a crest is ${num(N)} × ${num(lambda)} = ${num(N * lambda)} nm ahead. Over ${num(wide)} mm that's an angle of ${num(v)}.` },
    wrong: [
      { value: (1000 * v) / TURN, why: "You counted the turns as radians. Every full turn is a full wavelength.", mistake: "h-or-hbar", work: [`${num(N * lambda)} / 6.28 = ${num((N * lambda) / TURN)} nm`] },
      { value: v, why: "That's the right angle in radians. The question asks for thousandths.", mistake: "power-of-ten", work: [`${num(N * lambda)} nm / ${num(wide)} mm = ${num(v)}`] },
      { value: 1 / v, why: "Your fraction is upside down. More turns have to give a bigger angle.", mistake: "upside-down", work: [`${num(wide * 1e6)} / ${num(N * lambda)} = ${num(1 / v)}`] },
      { value: N * lambda, why: "That's how many nanometers the top of a crest is ahead. To get the angle, divide by the height of the beam.", mistake: "another-question", work: [`${num(N)} × ${num(lambda)} = ${num(N * lambda)} nm`] },
    ],
    solution: [`Each missing turn is worth one wavelength. So the top of a crest has to be ${num(N)} × ${num(lambda)} = ${num(N * lambda)} nm farther along.`, `Over a height of ${num(wide)} mm = ${num(wide * 1e6)} nm, that makes the crest lean by ${num(N * lambda)} / ${wide >= 1 ? `(${num(wide * 1e6)})` : num(wide * 1e6)} = ${num(v)} radians.`, `The wave travels at right angles to its crests, so it turns by the same angle, ${num(1000 * v)} thousandths.`],
    sense: `The sideways momentum is p times this angle, which comes to h × ${num(N)} / height. So every turn the top falls behind adds a bit of sideways push.`,
    // Every turn is a sideways push of h over the height. Add them up and divide by the momentum h / λ.
    proof: () => { let push = 0; for (let i = 0; i < N; i++) push += 6.626e-34 / (wide * 1e-3); return (1000 * push) / (6.626e-34 / (lambda * 1e-9)); },
  });
};

/** Turns a second in a field of 1 tesla, in millions. */
const TOPS = [["muon", 135.5], ["electron", 28025], ["proton", 42.58], ["neutron", 29.16]] as const;
/** Fields in thousandths of a tesla that fit, so that some turns fall into a millionth of a second. */
const FIELDS: Record<(typeof TOPS)[number][0], readonly number[]> = { muon: [2, 3, 4, 5, 6, 8, 10, 12, 15, 20], electron: [0.02, 0.03, 0.05, 0.08, 0.1, 0.15], proton: [10, 20, 30, 50, 80, 100, 200, 500, 1500], neutron: [5, 10, 15, 20, 30, 50] };
/** The direction of a spin that turns, followed in small steps: how far it points along its first line, from 1 to −1. */
const along = (turns: number) => { let x = 1, y = 0; const by = (TURN * turns) / 5000; for (let i = 0; i < 5000; i++) [x, y] = [x * Math.cos(by) - y * Math.sin(by), x * Math.sin(by) + y * Math.cos(by)]; return x; };

const spinTurns = (r: Random, level: Level): Made | null => {
  const [who, rate] = r.pick(TOPS), B = r.pick(FIELDS[who]), f = (rate * B) / 1000, T = 1 / f, an = who === "electron" ? "an" : "a";
  if (level === 1) {
    if (r.chance(0.5)) {
      const gap = Number(round(T, 3)), v = 1000 / gap / rate;
      return either(r, "thousandths of a tesla", "How many turns a second is that? Then compare with the turns in 1 tesla.", {
        question: `In a field of 1 tesla the spin of ${an} ${who} goes around ${num(rate)} million times a second, and the rate is proportional to the field. A counter sees the spin come by every ${num(gap)} millionths of a second. How strong is the field, in thousandths of a tesla?`,
        right: { value: v, why: `1 / ${num(gap)} = ${num(1 / gap)} million turns a second. ${num(1 / gap)} / ${num(rate)} = ${num(v / 1000)} tesla.` },
        wrong: [
          { value: rate * gap, why: "You multiplied the two numbers. A longer time for one turn means a weaker field, so the time belongs on the bottom.", mistake: "upside-down", work: [`${num(rate)} × ${num(gap)} = ${num(rate * gap)}`] },
          { value: v * TURN, why: "You converted the turns to radians. But the rate is already given in turns.", mistake: "h-or-hbar", work: [`6.28 × ${num(1 / gap)} / ${num(rate)} = ${num((v * TURN) / 1000)} tesla`] },
          { value: v / 2, why: "You counted two turns of the spin each time it comes by, but one turn brings it back. The hands do need two, but nobody can see the hands.", mistake: "hand-for-spin", work: [`${num(1 / gap)} / 2 = ${num(1 / gap / 2)}`] },
        ],
        solution: [`One turn takes ${num(gap)} millionths of a second, so there are 1 / ${num(gap)} = ${num(1 / gap)} million turns in a second.`, `One tesla would give ${num(rate)} million.`, `So the field is ${num(1 / gap)} / ${num(rate)} = ${num(v / 1000)} tesla, or ${num(v)} thousandths.`],
        sense: "The Earth's field is about 0.05 thousandths of a tesla, and a strong magnet has 1,000 or more.",
        proof: () => solve((b) => { let n = 0; for (let i = 0; i < 1000; i++) n += (rate * (b / 1000) * gap) / 1000; return n - 1; }, 0, 1e5),
      });
    }
    const t = r.pick([0.2, 0.5, 1, 2, 3, 5, 10]), v = f * t;
    if (v < 0.2 || v > 2000) return null;
    return either(r, "turns", "Find the turns per second in this field, then multiply by the time.", {
      question: `In a field of 1 tesla the spin of ${an} ${who} goes around ${num(rate)} million times a second, and the rate is proportional to the field. How many turns does it make in ${num(t)} millionths of a second in a field of ${num(B)} thousandths of a tesla?`,
      right: { value: v, why: `${num(rate)} × ${num(B / 1000)} = ${num(f)} million turns a second, and over ${num(t)} millionths of a second that makes ${num(v)}.` },
      wrong: [
        { value: v / 2, why: "That's how many turns each hidden hand makes. The spin itself turns twice as far.", mistake: "hand-for-spin", work: [`${num(v)} / 2 = ${num(v / 2)}`] },
        { value: v * TURN, why: "That's the angle in radians. The rate is given in turns, and the question asks for turns.", mistake: "h-or-hbar", work: [`6.28 × ${num(v)} = ${num(v * TURN)}`] },
        { value: v * 1000, why: "You put in the thousandths of a tesla as whole teslas.", mistake: "power-of-ten", work: [`${num(rate)} × ${num(B)} × ${num(t)} = ${num(v * 1000)}`] },
      ],
      solution: [`In ${num(B)} thousandths of a tesla it makes ${num(rate)} × ${num(B / 1000)} = ${num(f)} million turns a second.`, `In a millionth of a second that's ${num(f)} turns.`, `In ${num(t)} millionths it's ${num(f)} × ${num(t)} = ${num(v)} turns.`],
      sense: who === "proton" ? "Hospitals use this to look inside the body, by turning the protons of the water in a strong field." : "The stronger the field, the bigger the energy difference, and the faster the spin turns.",
      proof: () => { let n = 0; for (let i = 0; i < 1000; i++) n += ((rate * 1e6 * B) / 1000) * ((t * 1e-6) / 1000); return n; },
    });
  }
  if (level === 2) {
    const share = r.pick([0.1, 0.15, 0.2, 0.3, 0.35, 0.4, 0.6, 0.65, 0.7, 0.8, 0.85, 1.1, 1.2, 1.3]), t = round(T * share, 3), turns = f * t, deg = 360 * turns, back = r.chance(0.35), p = cos(deg / 2) ** 2, value = 100 * (back ? 1 - p : p);
    if (value < 4 || value > 96) return null;
    return either(r, "%", "How far has the spin turned in the room? The chance is the squared cosine of half of that.", {
      question: `The spin of ${an} ${who} points sideways in a field of ${num(B)} thousandths of a tesla that points up. In 1 tesla it would go around ${num(rate)} million times a second. After ${num(t)} millionths of a second you measure the spin along its first direction. What's the chance, in percent, of finding it pointing ${back ? "exactly the other way" : "the way it started"}?`,
      right: { value, why: `It has made ${dec(turns)} turns, or ${ang(deg)}°. ${back ? "The squared sine" : "The squared cosine"} of half of that, ${ang(deg / 2)}°, is ${num(value)} percent.` },
      wrong: [
        { value: 100 * (back ? 1 - cos(deg) ** 2 : cos(deg) ** 2), why: `You used the full ${ang(deg)}°, which is how far the spin has turned in the room. Each hand has only turned half as far, and the chance goes with the hands.`, mistake: "hand-for-spin", work: [`${back ? "sin" : "cos"}² ${ang(deg)}° is ${num(100 * (back ? 1 - cos(deg) ** 2 : cos(deg) ** 2))} percent`] },
        { value: 100 - value, why: `That's the chance of finding it ${back ? "pointing the way it started" : "pointing the other way"}.`, mistake: "another-question" },
        { value: 100 * Math.abs(back ? Math.sqrt(1 - p) : Math.sqrt(p)), why: "That's the length of the sum of the two hands. The chance is its square.", mistake: "amplitude-is-chance", work: [`${back ? "sin" : "cos"} ${ang(deg / 2)}° has the size ${num(Math.sqrt(value / 100))}`] },
        { value: 50, why: "You get half and half after a quarter turn, and again after three quarters. Work out how far this spin has turned.", mistake: "another-question" },
      ],
      solution: [`In this field it makes ${num(rate)} × ${num(B / 1000)} = ${num(f)} million turns a second.`, `In ${num(t)} millionths of a second that's ${dec(turns)} turns, or ${ang(deg)}°.`, `Each hand has turned by half of that, ${ang(deg / 2)}°, in opposite directions. Their sum is cos ${ang(deg / 2)}°.`, `The chance of finding it the way it started is the square, ${pct(p)} percent${back ? `, and for the other way that leaves ${num(value)}` : ""}.`],
      sense: `After half a turn it's certain to point the other way, and after a full turn it's back. Here it's made ${dec(turns)} ${turns > 1 ? "turns" : "of a turn"}.`,
      proof: () => 50 * (1 + (back ? -1 : 1) * along(turns)),
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const field = r.pick([2, 3, 4, 5, 6, 8, 10]), t = r.pick([0.3, 0.5, 0.8, 1, 1.5, 2, 2.5, 3]), n = 0.1355 * field * t, deg = 360 * n, live = Math.exp(-t / 2.2), dir = 1 + cos(deg) / 3, value = (100 * live * dir * 3) / 4;
    return either(r, "%", "There are two factors: how many muons are left, and where their spins point. At the start the second one is 1 + 1/3.", {
      question: `Muons stop in a field of ${field} thousandths of a tesla, with their spins pointing at a counter. They live 2.2 millionths of a second on average, and in 1 tesla their spins go around 135.5 million times a second. The clicks go as e^(−t/τ) (1 + ⅓ cos θ), where θ is how far the spins have turned. After ${num(t)} millionths of a second, what percent of its starting rate does the counter show?`,
      right: { value, why: `${pct(live)} percent of the muons are left. The spins have turned by ${ang(deg)}°, so the bracket is ${num(dir, 4)} instead of 1.333. ${num(live, 4)} × ${num(dir, 4)} / 1.333 is ${num(value)} percent.` },
      wrong: [
        { value: 100 * live, why: "That's only the fraction of muons that are left. Their spins point somewhere else now, and the counter notices.", mistake: "hidden-is-nothing", work: [`e^(−${num(t / 2.2)}) = ${num(live, 4)}`] },
        { value: (100 * dir * 3) / 4, why: "That's only the turning of the spins. Some of the muons have died by now.", mistake: "another-question", work: [`${num(dir, 4)} / 1.333 = ${num((dir * 3) / 4)}`] },
        { value: 100 * live * dir, why: "At the start the bracket is 1.333, not 1. The question asks for a percentage of the starting rate.", mistake: "another-question", work: [`${num(live, 4)} × ${num(dir, 4)} = ${num(live * dir)}`] },
        { value: (75 * live * (1 + cos(deg / 2) / 3)), why: "You used the angle of the hidden hands. The positrons go where the spin points, and the spin has turned twice as far.", mistake: "hand-for-spin", work: [`cos ${ang(deg / 2)}° = ${dec(cos(deg / 2))}`] },
      ],
      solution: [`The fraction of muons left is e^(−${num(t)}/2.2) = ${num(live, 4)}.`, `The spins have made 135.5 × ${num(field / 1000)} × ${num(t)} = ${num(n)} turns. That's ${ang(deg)}°, and its cosine is ${dec(cos(deg))}.`, `The bracket is 1 ${cos(deg) < 0 ? "−" : "+"} ${dec(Math.abs(cos(deg) / 3))} = ${num(dir, 4)}. At the start it was 1.333.`, `${num(live, 4)} × ${num(dir, 4)} / 1.333 = ${num(value / 100)}, so ${num(value)} percent.`],
      sense: "It's like a lighthouse whose lamp is dying. The beam keeps sweeping past, and each time it's weaker.",
      proof: () => { let left = 1; for (let i = 0; i < 20000; i++) left -= (left * t) / 2.2 / 20000; return (100 * left * (1 + along(n) / 3)) / (4 / 3); },
    });
  }
  if (kind === 1) {
    const mT = r.pick([0.5, 1, 2, 5, 10, 20, 50, 100, 300]), gapE = (2 * 5.79e-5 * mT) / 1000, v = gapE / 4.14e-15 / 1e6;
    return either(r, "million turns a second", "The two energies are −μB and +μB. What's the difference, and how many times a second does that make it turn?", {
      question: `An electron is a small magnet with μ = 5.79 × 10⁻⁵ eV per tesla. In a field its energy is −μB or +μB. The field is ${num(mT)} thousandths of a tesla. How many million times a second does a sideways spin go around? (h = 4.14 × 10⁻¹⁵ eV s)`,
      right: { value: v, why: `The two energies are 2μB = ${num(gapE)} eV apart, and ${num(gapE)} / (4.14 × 10⁻¹⁵) = ${num(v * 1e6)} turns a second.` },
      wrong: [
        { value: v / 2, why: "You used μB, the energy of one hand. The turning depends on the difference between −μB and +μB, which is 2μB.", mistake: "not-the-difference", work: [`5.79 × 10⁻⁵ × ${num(mT / 1000)} = ${num(gapE / 2)} eV`] },
        { value: v * TURN, why: "You used ħ, which gives radians per second.", mistake: "h-or-hbar", work: [`${num(gapE)} / (6.58 × 10⁻¹⁶) = ${num(gapE / 6.58e-16)}`] },
        { value: v * 1000, why: "You put in the thousandths of a tesla as whole teslas.", mistake: "power-of-ten", work: [`2 × 5.79 × 10⁻⁵ × ${num(mT)} = ${num(gapE * 1000)} eV`] },
      ],
      solution: ["A sideways spin is an equal mixture of up and down, so there are two hands.", `Their energies differ by μB − (−μB) = 2μB = 2 × 5.79 × 10⁻⁵ × ${num(mT / 1000)} = ${num(gapE)} eV.`, "The hands are together again after a time h ÷ (difference), and in that time the spin goes around once.", `So it goes around ${num(gapE)} / (4.14 × 10⁻¹⁵) = ${num(v * 1e6)} times a second, or ${num(v)} million times.`],
      sense: "It's the same rule as for an atom with two energies, because a spin in a field has two energies too.",
      proof: () => { const one = (e: number) => { let a = 0; for (let i = 0; i < 1000; i++) a += (e * 1e-9) / 4.14e-15 / 1000; return a; }; return (one((5.79e-5 * mT) / 1000) - one((-5.79e-5 * mT) / 1000)) * 1000; },
    });
  }
  const out = r.pick([5, 6, 8, 10, 12, 15, 20]), extra = r.pick([-3, -2, -1.5, -1, 1, 1.5, 2, 3, 4]), inside = out + extra, gap = round(1000 / (135.5 * inside), 4), v = 1000 / (135.5 * gap) - out;
  return {
    question: `Muons are stopped inside a crystal that sits in a field of ${out} thousandths of a tesla. The humps in the counter come ${num(gap)} millionths of a second apart. In 1 tesla a muon's spin goes around 135.5 million times a second. How much does the crystal itself add to the field where the muons are, in thousandths of a tesla? A minus sign means that it weakens the field.`,
    right: { text: num(round(v, 2)), value: v, why: `The muons feel ${num(1 / gap)} / 135.5 = ${num(1 / gap / 135.5)} tesla, or ${num(out + v, 4)} thousandths. The magnet supplies ${out}, so the crystal adds ${num(round(v, 2))}.` },
    wrong: [
      { text: num(round(-v, 2)), value: -v, why: `You have the right size. But the muons feel ${v > 0 ? "more" : "less"} than the ${out} from outside.`, mistake: "upside-down", work: [`${out} − ${num(out + v, 4)} = ${num(round(-v, 2))}`] },
      { text: num(out + v), value: out + v, why: "That's the whole field where the muons are. The question asks what the crystal adds.", mistake: "another-question", work: [`${num(1 / gap)} / 135.5 = ${num((out + v) / 1000)} tesla`] },
      { text: num((out + v) / 2 - out), value: (out + v) / 2 - out, why: "You counted two turns of the spin for each hump. Every turn brings one hump.", mistake: "hand-for-spin", work: [`${num((out + v) / 2)} − ${out} = ${num((out + v) / 2 - out)}`] },
    ],
    solution: [`The spins make 1 / ${num(gap)} = ${num(1 / gap)} million turns a second.`, `That takes a field of ${num(1 / gap)} / 135.5 = ${num(1 / gap / 135.5)} tesla, or ${num(out + v, 4)} thousandths.`, `The magnet outside supplies ${out}.`, `So the crystal adds ${num(out + v, 4)} − ${out} = ${num(round(v, 2))} thousandths.`],
    sense: "This is how muons are used as tiny compasses, in places where no other instrument fits.",
    proof: () => solve((b) => along(0.1355 * b * gap * 0.25), inside * 0.7, inside * 1.3) - out,
  };
};

const ideas: Idea[] = [
  {
    id: "hidden-hand", name: "The hand nobody sees", concept: true,
    spot: "The question asks if something changes with time, what stationary means, or if adding energy makes a difference.",
    teach: [
      "Picture a top made of clear glass, perfectly round and polished, spinning on a table. You take a hundred photos, and they all look the same. It's turning, but nothing you can see changes. Then somebody puts a dot of ink on it, and right away you see it turn, because now there's something to compare with.",
      "An amplitude with one definite energy is like that top. It turns E/h times a second and keeps its length. Every chance is a length squared, so every chance stays the same, and we call that a stationary state. The electron inside doesn't have to be at rest at all.",
      "The dot of ink is a second amplitude. When two arrows end up in the same place, the angle between them counts. If they turn at different rates, that angle grows, and the chance changes.",
      "If you add the same energy to everything, both arrows turn a little faster by the same amount, and the angle between them is what it was before. So nobody can say where zero is, and only differences show.",
    ],
    see: {
      demo: { plot: "twohands" },
      guess: "Set the share of the higher energy to 0, so that there's only one energy left. The hand is still turning. What will the curve look like? Then try 50 percent.",
      saw: "With one energy the line is flat at 0.5, no matter what difference you set. With two equal shares it swings between 1 and 0. The hand was turning all along, but it takes a second one to show it.",
    },
    plan: [
      "Count the energies in the state. With only one, no chance changes.",
      "Look for a place where two arrows are added. Do their energies differ?",
      "If energy is added, does it go to all of them equally or only to one?",
      "Turning that's the same for all drops out. Only the angle between two hands counts.",
    ],
    say: {
      ask: "If nobody can ever see the hand turn, why do we say that it turns?",
      points: ["One hand alone shows nothing, because only its length counts", "Two hands with different energies drift apart", "Then the chance swings, and you can count the swings", "Beams that are joined again show it too, like neutrons at two heights"],
      model: "One hand alone never shows, because its length is all you can measure. But if you mix two energies, the two hands turn at different rates. At one moment they add up and a little later they cancel, so the chance swings, and the energy difference sets how fast. Atomic clocks count swings like that. If the hands didn't turn, nothing would swing.",
    },
    step: "Can you see the hand?",
    before: { lesson: "amplitudes", what: "that a chance is the length of an arrow squared, and that you add arrows before you square" },
    make: fromCases(HANDS),
  },
  {
    id: "two-rhythms", name: "Two energies make it swing",
    spot: "You're given two levels and asked for a time, a rate or a chance. Or you know how fast something swings and want the energies.",
    teach: [
      "Two cars are waiting at a red light with their turn signals on. One blinks 90 times a minute and the other 80. For a while they blink together, then they alternate, then they're together again. That happens ten times a minute, which is the difference. How fast each one blinks doesn't matter.",
      "Two energies in an atom work the same way. The hands turn E₁/h and E₂/h times a second, so they come together (E₂ − E₁)/h times a second, and one swing takes h ÷ (E₂ − E₁). With a difference of 2 eV that's 4.14 / 2 = 2.07, in units of 10⁻¹⁵ seconds.",
      "For the moments in between you need the angle. After a quarter of a swing the hands are 90 degrees apart, and after half a swing 180. With equal shares each level brings an arrow of ½, and the square of the sum is (1 + cos) / 2. That's 100 percent at first, 50 after a quarter and 0 after half a swing.",
      "With unequal shares one arrow is longer, so they never cancel completely. The chance swings between two values. For the highest you add the arrows, for the lowest you subtract them, and then you square.",
    ],
    see: {
      demo: { plot: "twohands" },
      guess: "With a difference of 2 eV one swing takes 2.07 × 10⁻¹⁵ s. Set the difference to 4 eV. Will it take longer or shorter? Then go back and set the share of the higher energy to 20 percent. What happens to the time, and to the height of the swing?",
      saw: "With 4 eV it takes 1.03, half as long. Changing the shares leaves the time at 2.07, but now the curve only swings between 0.9 and 0.1, because the arrows aren't equally long. So the difference sets how fast it swings, and the shares set how far.",
    },
    plan: [
      "Subtract one energy from the other.",
      "The time for one swing is h ÷ difference, and the swings per second are difference ÷ h.",
      "For a moment in between, find what fraction of a swing it is and multiply by 360 degrees.",
      "Add the two arrows with that angle between them, and square. For equal shares that's (1 + cos) / 2.",
    ],
    say: {
      ask: "Why does the light from an atom have the frequency of the difference between two levels, and not that of one of the levels?",
      points: ["An atom in one level is stationary, so nothing oscillates", "On the way down it's a mixture of two levels", "The two hands drift apart at a rate set by the difference", "The charge swings at that frequency, and so does the light"],
      model: "In a single level nothing about the atom changes, so no charge swings back and forth. But while it drops, the atom is a mixture of both levels. Then the chance of finding the electron on one side swings as the two hands drift apart, and that happens at a rate of the difference divided by h. A swinging charge gives off light at its own frequency, so the light carries the difference.",
    },
    step: "How the chance swings",
    before: { lesson: "beats", what: "how two frequencies that differ a little go in and out of step" },
    make: inWords(twoRhythms),
  },
  {
    id: "fading", name: "A hand that gets shorter",
    spot: "Something has an average life, and you're asked how much is left, how long it takes, or how exact the energy is.",
    teach: [
      "At a party everybody rolls a die once a minute and goes home on a six. In the first minute about a sixth of the guests leave, in the next minute a sixth of the ones who are left, and so on. The numbers get smaller, but the fraction is always the same. And somebody who's been there for an hour is no closer to a six than a guest who just came in.",
      "Atoms leave a high level the same way. The fraction left after a time t is e^(−t/τ), where τ is how long one of them stays on average. After one τ that's 37 percent, after two 14 percent, after three 5 percent.",
      "The length of the arrow is the square root of that, e^(−t/2τ). So the arrow turns and gets shorter.",
      "Now hit a bell and grab it right away. It goes “tock”, and you can't tell which note it was, because you'd need to hear it for longer. An arrow that fades has the same problem. If it's gone after about τ, you only know the energy to about ħ/τ, so a short life means a big blur. For the sodium in a street lamp that's 4 × 10⁻⁸ eV.",
    ],
    see: {
      demo: { plot: "muonturn" },
      guess: "Set the field to 0, so that the spins don't turn, and look at the curve of the muons that are left. A muon lives 2.2 millionths of a second on average. How many are left after 2.2, and how many after 4.4?",
      saw: "After 2.2 the curve is at 0.37, not at a half and not at zero. After 4.4 it's at about 0.14, and that's another factor of 0.37. So the second average life takes the same fraction as the first.",
    },
    plan: [
      "Measure the time in average lives, t/τ.",
      "The fraction left is e to the power −t/τ. For the arrow, use half that power.",
      "The blur is ħ/τ, with ħ and not h.",
      "Do the digits and the powers of ten separately.",
      "Check that a shorter life gives a bigger blur, and that one average life leaves 37 percent.",
    ],
    say: {
      ask: "If a level only lasts a short time, why can't its energy be exact?",
      points: ["You read the energy from how fast the hand turns", "To tell two rates apart, you have to wait until the hands have drifted apart", "If the hand fades before that, nobody can say which rate it had", "So the blur is about ħ/τ"],
      model: "The energy is how fast the hand turns. To tell it from a slightly different energy, I have to wait until the two hands have clearly drifted apart, and the closer the energies are, the longer that takes. But the atom doesn't last that long. So all energies closer together than about ħ divided by the average life fit equally well. That's the blur, and you can see it as a small spread in the color of the light.",
    },
    step: "Is there still one energy?",
    before: { lesson: "algebra", what: "what a power of e is, and why equal fractions in equal times lead to it" },
    make: inWords(fading),
  },
  {
    id: "running-wave", name: "The wave of a moving thing",
    spot: "You're given a speed, a momentum or a kinetic energy and asked for a wavelength, or for the speed of crests and lumps.",
    teach: [
      "In a full stadium people do the wave, each one standing up a moment after their neighbor. The wave can race around faster than anybody could run, and yet nobody leaves their seat. Nothing gets carried around. All that moves is the place where people are standing up.",
      "The hands along the path of a moving particle do the same. Each one is a little behind the one before, and after a certain distance the hand has gone around once. That distance is the wavelength, h/p. With more momentum the hand turns more on each meter, so the wave is shorter. An electron at one percent of the speed of light has a wavelength of 0.24 nm, and at two percent it's 0.12.",
      "If you have the kinetic energy K, take a square root first, because p²/2m = K. Four times the energy is twice the momentum and half the wavelength.",
      "The crests go at E/p = c²/v, faster than light, just as the stadium wave outruns the people. But the particle is found where the lump is. The lump moves at the slope of the energy, which is how much E grows divided by how much p grows, and that slope is v.",
    ],
    see: {
      demo: { plot: "ripplespeed" },
      guess: "In this graph the speed of light is 1. With mass 1 and momentum 0.5 the ripples go at 2.24 and the lump at 0.45. Now raise the momentum to 2. Will the ripples get faster or slower? Multiply the two speeds each time, too.",
      saw: "The ripples slow down to 1.12 and the lump speeds up to 0.89. Both get closer to the speed of light, one from above and one from below, and their product is always 1. If you set the mass to 0, both are 1, and that's light.",
    },
    plan: [
      "Find p from what you're given: speed, momentum or energy. From a kinetic energy you need a square root.",
      "The wavelength is h/p.",
      "The crests go at c²/v, and the lump goes at v.",
      "If you have a table of energies, the growth of E divided by the growth of p is the speed of the lump.",
      "Check that the faster one has the shorter wave.",
    ],
    say: {
      ask: "The crests go faster than light. Could you use them to send a message?",
      points: ["An endless even wave looks the same everywhere and all the time", "A message needs a change, like a beginning or a lump", "A lump is made of waves with slightly different momentum", "It moves at the speed of the particle, below that of light"],
      model: "No. An endless even wave has always been there, and every crest is like the next, so there's nothing in it to read. For a message I need some kind of mark, a place where the wave is bigger. I can only get that by adding waves with slightly different momentum. The lump they make moves at the slope of energy against momentum, which is the speed of the particle, and that's always below the speed of light.",
    },
    step: "The wave of a particle",
    before: { lesson: "beats", what: "why a lump of waves moves at a different speed than the crests in it" },
    make: inWords(runningWave),
  },
  {
    id: "up-a-step", name: "Same rate, different wavelength",
    spot: "A particle comes to a place where its potential energy is higher or lower. You're asked for its wave there, or how far two waves get out of step.",
    teach: [
      "Think of the total energy E as the money you have, and of a step V as a toll. Whatever is left, E − V, is what you can spend on moving. With 9 coins and a toll of 5, there are 4 left.",
      "Now for the wave. The momentum goes as the square root of what's left, so it drops from √9 to √4, or from 3 to 2. The wavelength is h/p, so it goes the other way, from ⅓ to ½, and the wave is 1.5 times as long. So you take off the toll, take the square root and turn it over.",
      "Why does E have to stay the same? The hand turns E/h times a second. If it turned faster on one side of the border, the hands there would drift out of step with their neighbors, and the chances at the border would change with time. In a steady stream they don't.",
      "If V gets lower, as it does for an electron going into a metal, you get money back. There's more kinetic energy, and the wave gets shorter. And if two halves of a beam have paid different tolls, their hands are out of step when they meet. With neutrons, a few centimeters of height are enough to show it.",
    ],
    see: {
      demo: { plot: "hillstep" },
      guess: "An electron has 2 eV. With a step of 1 eV its wave on top is 1.23 nm long. Now raise the step to 1.5 eV, which leaves only half as much kinetic energy as before. Will the wave be twice as long?",
      saw: "It's 1.73 nm, which is 1.41 times as long, not twice. Half the kinetic energy means the momentum drops by the square root of a half. Close to 2 eV the wave gets very long, because there's almost no kinetic energy left.",
    },
    plan: [
      "Write down the total energy. It's the same on both sides.",
      "Subtract V. What's left is the kinetic energy.",
      "For the momentum, compare the square roots of what's left.",
      "For the wavelength, turn that factor over.",
      "Check that the wave is longer uphill and shorter downhill.",
    ],
    say: {
      ask: "An electron climbs a step and gets slower. Why doesn't its hand turn more slowly in time?",
      points: ["The hand turns with the total energy, not with the kinetic energy", "On the step the kinetic energy goes down and the potential energy goes up", "The sum stays the same", "If the rates were different, the chances at the border would change with time"],
      model: "The hand responds to the total energy, kinetic and potential together. On the step there's less kinetic energy, but there's more potential energy by exactly the same amount, so the hand turns at the same rate. It has to be that way. If the hands on top turned at a different rate, they'd drift out of step with the ones below, and the chance at the border would go up and down even though the stream is steady. What changes is the wavelength.",
    },
    step: "Up a step",
    before: { lesson: "conservation-of-energy", what: "why the sum of kinetic and potential energy stays the same" },
    make: inWords(step),
  },
  {
    id: "through-the-wall", name: "Leaking through a wall",
    spot: "There isn't enough energy to get over a hill or a gap, but something comes through anyway. You're asked about thickness, missing energy, currents or lifetimes.",
    teach: [
      "Imagine diving in the sea where every 10 meters of water take away half of the light. After 10 meters you have a half left, after 20 a quarter, after 30 an eighth. It never gets completely dark. So if the sea is only 20 meters deep, a quarter of the light reaches the bottom.",
      "The wave of a particle does the same thing where V is higher than E. It can't run there, because p² would be negative, so it fades instead. Every bit of the wall takes the same fraction of the arrow. If the wall ends before the arrow is gone, the rest runs on behind it.",
      "How fast it fades depends on the square root of the missing energy, V − E. For an electron that's missing 1 eV it's e^(−5.1) for each nanometer, and for 4 eV it's e^(−10.2). The chance is the square, which doubles the power: e^(−2 × 5.1 × w). With 0.2 nm that's e^(−2), about one in seven.",
      "Because the thickness and the height are in the power, small changes do a lot. A tenth of a nanometer changes the current in a tunneling microscope tenfold. An alpha with twice the energy gets out 10²³ times sooner. And it comes out with the energy it always had, because it never was on top.",
    ],
    see: {
      demo: { plot: "tunnel" },
      guess: "With 1 eV missing, the chance drops tenfold for every 0.225 nm. Now set the missing energy to 4 eV, four times as much. Will a quarter of the thickness be enough for a tenfold drop?",
      saw: "It takes 0.112 nm, which is half and not a quarter, because the fading goes as the square root of the missing energy. The thickness goes into the power directly, so twice the thickness squares the chance.",
    },
    plan: [
      "Find what's missing. That's V − E, not V and not E.",
      "Take its square root, times 5.1 per nanometer. That's how fast an electron's arrow fades.",
      "Multiply by the thickness, and by 2 because of the square. That's the power of e.",
      "With several slices or layers, the powers add and the chances multiply.",
      "The energy behind the wall is the same as in front of it.",
    ],
    say: {
      ask: "Your friend says, “The alpha borrows some energy, jumps over the hill and gives it back.” What do you answer?",
      points: ["Anything that had been on top would come down with the full height of the hill", "Alphas from uranium come out with 4.2 MeV, not with nearly 30", "The energy is the same all the way, because the whole wave turns at one rate", "In the hill the arrow only gets shorter, and a little of it is left on the other side"],
      model: "If it had been on top, it would have rolled down the outside and come out with nearly 30 MeV, and nobody has ever seen that. It has 4.2 MeV inside, in the hill and outside. What the hill does is make its arrow shorter and shorter along the way. But the hill ends somewhere, so a tiny bit of the arrow is left there, and that gives a tiny chance of finding the alpha outside. That's why it takes so many tries.",
    },
    step: "Through the wall",
    before: { lesson: "algebra", what: "that when you multiply powers of e, the powers add" },
    make: inWords(throughTheWall),
  },
  {
    id: "waves-bend", name: "Force from leaning waves",
    spot: "A wave crosses a region where V changes slowly, and you're asked how much it bends, gets pushed or falls behind. Or you're asked if something moves like a ball or like a wave.",
    teach: [
      "Lay a paper cup on its side and give it a push. It doesn't roll straight. It curves toward its narrow end, because with every turn the wide end covers more ground than the narrow one. The wide end gets ahead, and the whole cup swings around.",
      "A wide wave between two plates is like that cup. One turn of the hand moves you one wavelength along. Where V is high there's less kinetic energy, so the wave is longer, and that's the wide end. It gets ahead, the crest leans over, and the wave swings toward the side where V is low. A ball would go that way too.",
      "How much does it bend? At the top p is smaller by ΔV/v. Over the distance L that adds up to the angle ΔV L / (v p D), where D is the height of the beam. Multiply by p and you get the sideways momentum, (ΔV/D) × (L/v). The first bracket is the force and the second is the time, so that's F = m a, and ħ has canceled.",
      "All of this needs a V that hardly changes from one crest to the next. If it jumps within a wavelength, there's no path anymore, and you get reflections and tunneling instead.",
    ],
    see: {
      demo: { module: "refraction", params: { angle: 45, index1: 1, index2: 1.33 }, sliders: ["angle", "index2"] },
      guess: "Light does this at a border, too. In water its wave is shorter than in air. Think of the paper cup. Which way will the beam bend when it goes from air into water? Then set the lower material back to 1, so that both waves are equally long.",
      saw: "It bends more steeply into the water, from 45° to about 32°, measured from the line at right angles to the surface. Waves swing toward the side where they're shorter, and for matter waves that's the side where V is low. When both materials are the same, nothing leans and the beam goes straight on.",
    },
    plan: [
      "Compare the wavelength with the distance over which V changes. If the wave is much shorter, it moves like a ball.",
      "Find where V is high. The wave is longer there, so that side gets ahead.",
      "The wave bends toward low V.",
      "The angle is ΔV L / (v p D), and v p is twice the kinetic energy.",
      "Check it with force × time: (ΔV/D) × (L/v).",
    ],
    say: {
      ask: "If everything is a wave, why does a thrown ball follow F = m a so exactly?",
      points: ["The wavelength of a ball is unimaginably short, some 10⁻³⁴ m", "Over one wavelength the potential energy hardly changes at all", "Then the wave bends gently, by exactly what force times time gives", "ħ cancels in the result"],
      model: "The wavelength of a ball is about 10⁻³⁴ meters. No hill changes over a distance like that, so from one crest to the next the ground is practically level. All that happens is that the crests lean over gently, because the side with more potential energy has the longer wave and gets ahead. If you work out how much the wave turns, you get force times time, and ħ cancels. So the ball shows no sign of being a wave.",
    },
    step: "Force comes out",
    before: { lesson: "least-time", what: "how light bends toward the material where its wave is shorter" },
    make: inWords(wavesBend),
  },
  {
    id: "spin-turns", name: "A spin that goes around",
    spot: "A small magnet with spin one half sits in a magnetic field. You're asked for turns, fields, energies, or the chance of finding it in its first direction.",
    teach: [
      "Open a pair of scissors. Each blade turns by 30 degrees, one to the left and one to the right, so the opening is 60 degrees. The two hands of a spin in a field work like those blades. Up and down have the energies −μB and +μB, so the hands turn in opposite directions.",
      "What you can see is the opening between them. It's 2μB t/ħ, so it grows twice as fast as each hand turns. And you know from the last lesson that the angle between the arrow of up and the arrow of down is the direction of the spin in the horizontal plane. So the spin goes around the field, once for every full turn of the opening.",
      "How often does that happen? In a field of 1 tesla it's 135.5 million times a second for a muon, 28 billion for an electron and 42.6 million for a proton. In a hundredth of a tesla it's a hundredth of that.",
      "The chance of finding it in its first direction depends on half the angle. After a quarter turn it's cos² 45°, which is one half. After half a turn it's zero, and after a full turn it's one again.",
    ],
    see: {
      demo: { plot: "muonturn" },
      guess: "In 5 thousandths of a tesla one full turn takes 1.48 millionths of a second. Set the field to 10. How long will a turn take now, and what will happen to the humps?",
      saw: "It takes 0.74 millionths of a second, half as long, and the humps are twice as close together. But the curve of all the muons that are left doesn't care about the field. The field turns the spins, and it doesn't make the muons live any longer or shorter.",
    },
    plan: [
      "Turns per second = (turns in 1 tesla) × field in tesla.",
      "Multiply by the time for the number of turns, and by 360 degrees for the angle of the spin.",
      "A counter sees the spin itself, so you get one hump for every turn.",
      "The chance along the first direction is the squared cosine of half the angle.",
      "If you have energies, the difference is 2μB, and difference ÷ h is the turns per second.",
    ],
    say: {
      ask: "Why does a spin that points along the field stay still, while a sideways one goes around?",
      points: ["Along the field it has one definite energy, so there's only one hand", "One hand alone shows nothing", "Sideways it's an equal mixture of up and down, with two energies", "The two hands drift apart, and the angle between them is its direction"],
      model: "Along the field the spin is in a single state with one energy. There's only one hand, and nobody can see it turn. A sideways spin is an equal mixture of up and down, and those have different energies. So there are two hands, and they drift apart. The angle between them tells you which sideways direction the spin points in. That angle grows steadily, so the spin goes around.",
    },
    step: "How fast does the spin turn?",
    before: { lesson: "spin-half", what: "that the angle between the two arrows is the direction of the spin, and where the half angle comes from" },
    make: inWords(spinTurns),
  },
];

export const coach: LessonCoach = {
  lesson: "time-and-amplitudes", mistakes, ideas,
  questions: {
    // What do we mean by a stationary state?
    "1bybs95": {
      idea: "hidden-hand", level: 1, options: [{ mistake: "still-means-rest" }, { mistake: "still-means-rest" }, null],
      solution: ["A state with one definite energy has an amplitude that turns at the rate E/ħ.", "Its length stays the same, and every chance is a length squared.", "So no chance of any kind changes with time, and that's what stationary means.", "The electron inside still has kinetic energy, and the state doesn't have to be the lowest one."],
      sense: "The word is about what you can measure from outside, not about what's moving inside.",
    },
    // Two states differ by 2 eV. How long is one swing?
    "6aocph": {
      idea: "two-rhythms", level: 1,
      typed: [
        { value: 0.483, why: "Your fraction is upside down. That's how many swings there are in 10⁻¹⁵ seconds.", mistake: "upside-down", work: ["2 / 4.14 = 0.483"] },
        { value: 8.28, why: "You multiplied. But a bigger difference makes the hands drift apart faster, so a swing has to take less time.", mistake: "upside-down", work: ["4.14 × 2 = 8.28"] },
        { value: 0.329, why: "You used ħ. In a full swing one hand gains a full turn on the other, and full turns go with h.", mistake: "h-or-hbar", work: ["0.658 / 2 = 0.329"] },
        { value: 1.035, why: "That's half a swing, from hands together to hands opposite. The swing is over when they're together again.", mistake: "another-question", work: ["2.07 / 2 = 1.035"] },
      ],
      solution: ["The two hands turn at different rates, and the angle between them grows as (E₂ − E₁) t/ħ.", "One swing is over when this angle is a full turn, 2π. That gives t = h ÷ (E₂ − E₁).", "4.14 × 10⁻¹⁵ eV s / 2 eV = 2.07 × 10⁻¹⁵ s."],
      sense: "Light with 2 eV is orange-red, and one oscillation of it takes exactly this long.",
    },
    // Sodium: 16 billionths of a second. How blurred is the energy?
    "1mgt29o": {
      idea: "fading", level: 2,
      typed: [
        { value: 25.9, why: "You used h. The blur comes from two hands drifting apart by an angle of about 1 radian, and that goes with ħ.", mistake: "h-or-hbar", work: ["4.14 × 10⁻¹⁵ / (1.6 × 10⁻⁸) = 25.9 × 10⁻⁸"] },
        { value: 0.411, why: "Your digits are right. But 16 billionths is 1.6 × 10⁻⁸, not 1.6 × 10⁻⁷.", mistake: "power-of-ten", work: ["6.58 / 1.6 = 4.11, read as 0.411"] },
        { value: 2.43, why: "Your fraction is upside down. A shorter life has to give a bigger blur, so the life belongs on the bottom.", mistake: "upside-down", work: ["16 / 6.58 = 2.43"] },
        { value: 105, why: "You multiplied. A shorter life has to give a bigger blur, so the life belongs on the bottom.", mistake: "upside-down", work: ["6.58 × 16 = 105"] },
      ],
      solution: ["The arrow fades within about τ, so you can't tell two energies apart if they're closer together than ħ/τ.", "16 billionths of a second is 1.6 × 10⁻⁸ s.", "Digits: 6.58 / 1.6 = 4.11. Powers of ten: 10⁻¹⁶ / 10⁻⁸ = 10⁻⁸.", "Together that's 4.11 × 10⁻⁸ eV."],
      sense: "That's nothing next to the 2.1 eV of the yellow light, only 1 part in 50 million.",
    },
    // The crests run faster than light. Why does that not break relativity?
    u8ac1r: {
      idea: "running-wave", level: 2, options: [{ mistake: "hidden-is-nothing" }, null, { mistake: "wrong-border" }],
      solution: ["The crests go at E/p = c²/v. When v is below c, that's more than c.", "But an endless even wave has no mark on it. Every crest is like the next, so nothing arrives with them.", "To say where the particle is, you need a lump, made of waves with slightly different momentum.", "The lump moves at the slope of E against p, and that's v, below the speed of light."],
      sense: "The spot of a searchlight sweeping across faraway clouds can go faster than light too, and nothing travels along the clouds.",
    },
    // 4 eV of kinetic energy, a step of 3 eV.
    fk4fc7: {
      idea: "up-a-step", level: 1,
      typed: [
        { value: 4, why: "You compared the energies, 4 to 1. But the momentum goes as their square root, so the wavelength does too.", mistake: "evenly", work: ["4 / 1 = 4"] },
        { value: 1.33, why: "You compared the 4 eV with the 3 eV of the step. What counts is the 1 eV that's left on top, and then you need the square root.", mistake: "wrong-energy", work: ["4 / 3 = 1.33"] },
        { value: 1.15, why: "You used the 3 eV of the step. On top the electron moves with what's left, 1 eV.", mistake: "wrong-energy", work: ["√(4/3) = 1.15"] },
        { value: 0.5, why: "That would be a shorter wave. On top the electron is slower, and slower means a longer wave.", mistake: "wrong-way", work: ["√(1/4) = 0.5"] },
      ],
      solution: ["The total energy stays the same. The step takes 3 of the 4 eV, so 1 eV of kinetic energy is left.", "The kinetic energy is p²/2m, so a quarter of the energy means half the momentum.", "λ = h/p, so half the momentum makes the wave twice as long."],
      sense: "In time nothing changes. The hand goes around E/h times a second on both sides.",
    },
    // The tip is pulled back by 0.3 nm, tenfold for each 0.1 nm.
    wsa60z: {
      idea: "through-the-wall", level: 1,
      typed: [
        { value: 30, why: "You added the factors, three times ten. But each step divides what's left by 10, so the factors multiply.", mistake: "evenly", work: ["3 × 10 = 30"] },
        { value: 3, why: "That would be right if the current were inversely proportional to the distance. But it drops tenfold with each step.", mistake: "evenly", work: ["0.3 / 0.1 = 3"] },
        { value: 0.001, why: "The current is a thousandth of what it was. But the question asks how many times smaller it is.", mistake: "another-question", work: ["0.1 × 0.1 × 0.1 = 0.001"] },
        { value: 1000000, why: "The factor of ten is already for the current, which goes with the chance. Don't square it again.", mistake: "amplitude-is-chance", work: ["1,000² = 1,000,000"] },
      ],
      solution: ["0.3 nm is three steps of 0.1 nm.", "Each step leaves a tenth of what was there, so you have a tenth, then a hundredth, then a thousandth.", "10 × 10 × 10 = 1,000. So the current is 1,000 times smaller."],
      sense: "That's what a power of e does. Three steps don't make the current 3 times smaller, or even 30 times.",
    },
    // Alphas leave uranium with 4.2 MeV through a hill of nearly 30.
    nziv0y: {
      idea: "through-the-wall", level: 2, options: [null, { mistake: "borrowed-energy", work: ["It borrows about 25 MeV on the way up and gives it back"] }, { mistake: "borrowed-energy", work: ["30 − 4.2 = 25.8 MeV of heat"] }],
      solution: ["An alpha on top of the hill would have nearly 30 MeV. Outside, the electric push would turn all of that into kinetic energy.", "But they all come out with 4.2 MeV, so none of them was ever on top.", "Inside the hill V is bigger than E. The wave can't run there, but it doesn't vanish either. It fades.", "Where the hill has come down to 4.2 MeV, a very short arrow is left, and it runs on. The particle has tunneled through."],
      sense: "It works about once in 10³⁸ tries. That's why uranium has lasted for billions of years.",
    },
    // When does a particle's wave behave like a ball obeying F = m a?
    "13cyueh": {
      idea: "waves-bend", level: 2, options: [{ mistake: "wrong-border", work: ["Quantum things are slow and small, so fast ones are ordinary"] }, null, { mistake: "wrong-border", work: ["Without h there are no waves"] }],
      solution: ["You have to compare two lengths, the wavelength and the distance over which V changes.", "If V hardly changes over one wavelength, each part of the crest runs as if on level ground. The crests only lean a little, and that gives force times time.", "If V jumps within one wavelength, part of the wave is reflected or tunnels through, and no ball does that.", "h is small but not zero. It only has to be small enough to make the wavelength short."],
      sense: "The same electron flies like a ball in a television tube and makes stripes behind a crystal.",
    },
    // Muons: 135.5 million turns a second for each tesla, humps 0.5 millionths apart.
    "1abkwev": {
      idea: "spin-turns", level: 1,
      typed: [
        { value: 67.75, why: "You multiplied the two numbers. A longer time between humps means a weaker field, so the time belongs on the bottom.", mistake: "upside-down", work: ["135.5 × 0.5 = 67.75"] },
        { value: 7.38, why: "You counted two turns for each hump. The hands do need two turns of the spin, but the counter sees the spin itself.", mistake: "hand-for-spin", work: ["1 million / 135.5 million = 0.00738"] },
        { value: 92.7, why: "You converted the turns to radians. But the rate is already given in turns.", mistake: "h-or-hbar", work: ["6.28 × 2 / 135.5 = 0.0927"] },
        { value: 3.69, why: "You divided the time by the rate. First turn the time over to get the number of humps per second.", mistake: "upside-down", work: ["0.5 / 135.5 = 0.00369"] },
      ],
      solution: ["A hump comes every time the spins point at the counter, once per turn. So one turn takes 0.5 millionths of a second.", "That's 1 / 0.0000005 = 2 million turns a second.", "One tesla would give 135.5 million. So the field is 2 / 135.5 = 0.01476 tesla.", "In thousandths of a tesla that's 14.76."],
      sense: "That's about 300 times the Earth's field, and a small coil can make it.",
    },
  },
};
