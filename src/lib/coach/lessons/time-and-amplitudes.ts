/** The coach for "Amplitudes in time". See README.md in the folder above. */
import type { Random } from "../random";
import { area, type Case, fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "still-means-rest", habit: "names", name: "Took stationary for standing still",
    thinking: "Stationary sounds like at rest, cold or without energy. And where something does move, it seems that the chances would have to move along with it.",
    why: [
      "Look at the lowest state of hydrogen. It is as stationary as anything can be. Yet its electron has about 13.6 eV of energy of motion, enough for some 2,000 kilometers a second. If it stood still at one place, the uncertainty principle would be broken.",
      "A river can show the same thing. Water rushes by, and the picture from the bridge stays the same for hours. Stationary is a word for the picture and not for the water.",
    ],
    fix: "Ask about the chances. If none of them changes with time, the state is stationary, however much moves inside.",
    always: "Stationary means that no chance changes. It does not mean at rest.",
  },
  {
    id: "amplitude-is-chance", habit: "names", name: "Took the amplitude for the chance",
    thinking: "The amplitude is what the formulas are about, so what the amplitude does seems to be what you see. But every count goes with the square of its length.",
    why: [
      "The hand of an atom at rest goes around some 10²⁵ times a second. If the chance did that too, the atom would vanish and come back all the time. It just sits there, because a turning arrow keeps its length.",
      "The square matters for the size as well. An arrow that has shrunk to a half leaves a chance of a quarter. In powers of e the square doubles the power: e^(−1) for the arrow is e^(−2) for the chance.",
    ],
    fix: "First ask how long the arrow is, all ways added. Then square that length. The direction of the arrow drops out.",
    always: "Length of the arrow, squared. That alone can be counted.",
  },
  {
    id: "not-the-difference", habit: "change", name: "Took the energy, not the difference",
    thinking: "The energy sets the rhythm of the hand, so you took an energy straight from the question. For one hand that is right. But one hand alone never shows.",
    why: [
      "Two runners go around a track. Whether they are side by side depends only on how much faster one of them is. If both run 5 km/h faster, they meet just as often as before.",
      "The zero of energy is free. You may count from the lowest level or from a far electron, and then every energy has another value. If a swing depended on one energy alone, your choice would change the experiment. The difference stays the same whatever you choose.",
    ],
    fix: "Find the two hands that are compared, and take one energy from the other. That difference goes into the formula.",
    always: "Only differences of energy show. Subtract before anything else.",
  },
  {
    id: "h-or-hbar", habit: "names", name: "Mixed up h and ħ",
    thinking: "Both are called Planck's constant, and they look alike in every formula. They differ only by 2π, and nothing in the letters tells you which one counts turns and which one counts angle.",
    why: [
      "A wheel that makes one turn a second goes through the angle 2π, about 6.28 radians, in that second. So there are two honest answers to “how fast”, and one is 6.28 times the other.",
      "E/h counts whole turns in a second, and E/ħ counts the angle. A whole swing or a whole wave is one turn, so it needs h. An angle, a blur and a slowly dying wave need ħ.",
    ],
    fix: "Ask whether the question is about whole turns, swings and wavelengths, or about an angle or a power of e. The first needs h, the second ħ.",
    always: "Whole turns: h. Angles and powers of e: ħ.",
  },
  {
    id: "evenly", habit: "scaling", name: "Took the wrong power",
    thinking: "Twice as much of one thing, twice or half as much of the other: that feels like a safe guess everywhere. And where a square or a root does come in, it is easily put in the wrong place.",
    why: [
      "Stack sunglasses. One pair lets a tenth of the light through, two pairs a hundredth, and three a thousandth, not a thirtieth. Each layer takes its share of what is left, so shares multiply.",
      "And a wavelength goes with one over the root of the kinetic energy. Four times the energy is only twice the speed and twice the momentum, so the wave is half as long and not a quarter.",
    ],
    fix: "Find out how the thing comes in: under a root, squared, or in the power of e. Then try it with a factor of two.",
    always: "Before you double anything, find the root or the power it sits in.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers and put them together the wrong way around. With small numbers and powers of ten nothing looks suspicious, so it is easy to miss.",
    why: [
      "Try an extreme. If two energies are almost equal, their hands drift apart very slowly, so one swing must take very long. A small number below the line does that. If it stands on top, almost equal energies would swing in no time.",
      "The units say the same. eV s divided by eV leaves seconds. Turned over it is one per second, and that is a rate and not a time.",
    ],
    fix: "Say in words what must happen if one number gets very small or very large. Then see whether your fraction does that.",
    always: "Make one number tiny and see if the answer moves the right way.",
  },
  {
    id: "wrong-energy", habit: "names", name: "Put in the wrong energy",
    thinking: "There are several energies in the story: the whole one, the height of the hill, what is left for the motion, or what is missing. All are in eV, so it is easy to use one in the place of another, or to say of one what is true of another.",
    why: [
      "Climb a stair of 3 m with enough push to get 4 m high. What is left on top is worth 1 m. It would be odd to work out your speed there from the 3 m or from the 4 m.",
      "The momentum lives on what is left for the motion, E − V. The fading in a wall lives on what is missing, V − E. The hand in time lives on the whole E. Three questions, three energies.",
    ],
    fix: "Write three short lines: whole energy E, height V, and the difference. Then decide which one the formula wants.",
    always: "Name the energy first: whole, height, left over, or missing.",
  },
  {
    id: "borrowed-energy", habit: "picture", name: "Thought it paid its way over the top",
    thinking: "A ball can get past a hill only over the top. So something that is found on the other side must have had the energy for a moment, borrowed or lost again later.",
    why: [
      "Look at the bill. Alphas come out of uranium with about 4.2 MeV, all of them. If one had stood on top of the hill at nearly 30 MeV, the hill would have pushed it out with nearly 30. Nobody has ever caught one with a single MeV more.",
      "The energy is the same everywhere, for it sets one rhythm for the whole wave. What the wall does is make the arrow shorter with every bit of its thickness. It does not have to bring it to zero.",
    ],
    fix: "Leave the energy alone. Ask instead how much shorter the arrow is after the wall.",
    always: "The energy stays. Only the arrow gets shorter in the wall.",
  },
  {
    id: "crest-is-particle", habit: "names", name: "Took the crest for the particle",
    thinking: "In a wave you see the crests move, so their speed seems to be the speed of the thing itself. For a sound pulse in air the two are the same.",
    why: [
      "Shine a lamp around in a circle on far clouds. The bright spot can race over them faster than light, and yet no lamp, no light and no message goes along the clouds. Each piece of cloud is lit from below.",
      "Crests of an endless wave are like that. They say only where the hands point alike just now. The particle is where a lump is, and a lump moves at the slope of energy against momentum, which is v.",
    ],
    fix: "Ask what can arrive somewhere and be noticed. That is the lump, at speed v. The crests run at c²/v.",
    always: "Crests: c²/v. Particle: v. Multiplied they make c².",
  },
  {
    id: "tired-atom", habit: "everyday", name: "Thought that atoms grow old",
    thinking: "People, lamps and batteries last about as long as they should, and then they are used up. So after one average life all or half of the atoms should be gone, and an old one should be due soon.",
    why: [
      "Throw 100 dice every minute and take away the sixes. On average a die stays for 6 minutes. After 6 minutes about 33 are still there, not 0 and not 50. And a die that has survived 20 throws is no closer to a six than a new one.",
      "Atoms do the same. Each moment takes the same share of those that are left. After one average life the share left is 1/e, which is 37 percent, after two of them 14 percent.",
    ],
    fix: "Count time in average lives. For each one multiply by 0.37. The past of an atom does not matter.",
    always: "Each average life leaves 37 percent of what was there before it.",
  },
  {
    id: "power-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "The digits are right. Between 10⁻¹⁶ and 10⁻⁸, between nanometers and meters, or between millionths and billionths, a power of ten went the wrong way.",
    why: [
      "Dividing by a small number makes things larger. 10⁻¹⁶ divided by 10⁻⁸ is 10⁻⁸, because −16 − (−8) = −8. Check it with money: how many cents are in a dollar? 1 divided by 0.01 is 100.",
      "Compare with something you know. One shake of visible light takes about 2 × 10⁻¹⁵ s, the wave of a slow electron is about as long as an atom is wide. A result a million times off sticks out.",
    ],
    fix: "Work with the digits and with the powers of ten in two separate steps. Divide: subtract the powers.",
    always: "Digits first, powers of ten second, and then compare with something known.",
  },
  {
    id: "wrong-border", habit: "limits", name: "Looked for the border in the wrong place",
    thinking: "Waves here and balls there: somewhere there must be a border. It sounds sensible to look for it at high speed, at tiny distances, or where h stops counting.",
    why: [
      "Electrons in an old television tube are tiny, and they fly like well-aimed balls, because the field changes over centimeters. The very same electrons make stripes behind a crystal, where the energy changes within an atom's width.",
      "So neither the size of the thing nor its speed decides. What decides is a comparison of two lengths: the wavelength, and the distance over which the potential energy changes.",
    ],
    fix: "Write down both lengths. Is the wave much shorter? Then it goes like a ball. Is it about as long, or longer? Then expect echoes, spreading and leaking.",
    always: "Compare the wavelength with the distance over which V changes.",
  },
  {
    id: "another-question", habit: "reading", name: "Answered a neighboring question",
    thinking: "Your number is true and belongs to the same story. But it is a step on the way, or the answer to the question next to this one.",
    why: [
      "An atom with two levels has many honest numbers: two energies, their difference, the time of a swing, the time to the first zero, which is half of that, and the number of swings in a second. All are right, and one is asked.",
      "The unit gives it away most of the time. A rate is not a time, and an energy that is left is not a wavelength.",
    ],
    fix: "Put your number into a full sentence with its unit, and lay that sentence next to the last line of the question.",
    always: "Say your number as a sentence, then compare it with the question.",
  },
  {
    id: "hidden-is-nothing", habit: "limits", name: "What nobody sees does nothing",
    thinking: "Nobody can see the hand, and no force acts, so it seems to be only a way of writing. Then nothing in an experiment can depend on it.",
    why: [
      "In 1975 neutrons were sent along two paths, one a few centimeters above the other. On each path alone there was nothing to see. Joined together they grew bright and dark, because the upper hand had turned a little less.",
      "One hand alone never shows, that is true. Two hands show how far they have drifted apart. Stripes, swings, colors and the turning of spins are all of this kind.",
    ],
    fix: "Look for the second arrow that comes to the same place. If there is one, the angle between the two counts.",
    always: "One hand hides. Two hands show their difference.",
  },
  {
    id: "hand-for-spin", habit: "names", name: "Took one hand for the angle between two",
    thinking: "Several angles grow at the same time: the turn of each hand, the angle between the two hands, and the turn of the spin in the room. They differ only by a factor of two.",
    why: [
      "Two people walk around a round table in opposite directions, each a quarter of the way. Then they are half of the table apart. So the angle between them is twice what each has walked.",
      "The two hands of a spin do the same: each turns by μB t/ħ, one ahead and one back. The angle between them is 2μB t/ħ, and that is how far the spin has turned in the room. The chance to find it in its first direction is the squared cosine of half of that.",
    ],
    fix: "Ask which angle it is. The angle between the two hands is what shows, and for a spin it is the turn in the room. The chance is the squared cosine of half of it.",
    always: "The angle between two hands is twice what each has turned from the middle.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Let it go the opposite way",
    thinking: "Higher up means more energy, and more energy means a shorter wave. That is a good chain, but it takes the height for the energy of motion. The height has to be paid out of it.",
    why: [
      "Throw a ball up a slope. The higher it gets, the slower it goes. A slow thing has little momentum, and little momentum means a long wave.",
      "It is the same with bending. The side where V is high has the longer wave, so that end of the crest gets ahead, and the wave swings over to the side where V is low. A ball rolls that way too.",
    ],
    fix: "Go through the chain step by step: V up, motion down, momentum down, wave longer.",
    always: "Uphill: slower, less momentum, longer wave.",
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
      const atom = r.pick(["hydrogen", "helium", "neon", "sodium"]), place = r.pick(["in the left half of the atom", "within a tenth of a nanometer of the nucleus", "above the nucleus and not below it"]), wait = r.pick(["the next hour", "the next second", "the next thousand years"]);
      return {
        question: `${capital(/^[aeiou]/.test(atom) ? "an" : "a")} ${atom} atom is in its lowest level, with one definite energy, and nobody disturbs it. How does the chance to find an electron ${place} change over ${wait}?`,
        right: ["Not at all, because every arrow keeps its length", "Every amplitude in this state turns with the same hand and keeps its length. So no chance changes."],
        wrong: [["It goes up and down E/h times a second", "That is how fast the hand turns. The chance is the square of its length, and the length stays.", "amplitude-is-chance"], ["It changes, because the electron moves about", "The electron does have energy of motion. Still, all the chances stay as they are, like the picture of a steadily flowing river.", "still-means-rest"]],
        solution: ["One definite energy means one hand, and it turns at the rate E/ħ.", "The amplitude to find the electron at some place is this hand times a number that does not depend on time.", "So the arrow turns and keeps its length. The chance is the length squared, and it stays the same for ever."],
        sense: "The atoms in a pebble have been doing this for billions of years, and it is still a pebble.",
        because: "If a chance did change, you could use the atom as a clock, and then its energy could not be exactly one value.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), what = r.pick(["the lowest state of hydrogen", "the lowest state of a helium atom", "the lowest state of an electron in a tiny trap"]);
      return {
        question: `${who} reads that ${what} is a “stationary state” and concludes something from it. Which conclusion is right?`,
        right: ["None of its chances changes with time", "That is just what the word means, and it holds for every kind of measurement. The hidden hand goes on turning."],
        wrong: [["The electron in it does not move", "It has plenty of energy of motion. Holding it still would even break the uncertainty principle.", "still-means-rest"], ["Its amplitude is a fixed arrow that does not turn", "The arrow turns all the time, at the rate E/ħ. What is fixed is its length.", "amplitude-is-chance"]],
        solution: ["The amplitude of a state with a definite energy turns like the hand of a clock.", "Its length stays, and every chance is a length squared.", "So nothing that can be measured changes. That is called stationary."],
        sense: "The word describes what you see from outside and says nothing about what is inside.",
        because: "The word was made for the chances: a state that sends out no light and never changes, though its electron has energy of motion.",
      };
    },
    (r) => {
      const [a, b] = r.shuffle(r.some(PEOPLE, 2)), shift = r.pick([13.6, 5.1, 10.4, 24.6]);
      return {
        question: `${a} counts the energies of an atom from its lowest level, and ${b} counts them from a far electron at rest. So all the energies of ${b} are ${shift} eV lower. Both work out when the atom will be found where. Who gets the right chances?`,
        right: ["Both, and they get the same ones", "The shift turns every arrow by the same extra angle, so the sum turns too and keeps its length."],
        wrong: [[`Only ${b}, because there is one true zero of energy`, "Nobody has ever found one. Every experiment depends on differences, and those are the same for both.", "not-the-difference"], [`Both are right, but in the work of ${a} everything happens faster`, "The hands do turn faster there. But nothing that happens is seen on one hand alone.", "amplitude-is-chance"]],
        solution: [`Adding ${shift} eV to every energy gives every arrow the same extra factor of length 1.`, "It can be taken out of the sum of all the ways. It turns the sum and does not stretch it.", "The chance is the squared length, so it is the same for both."],
        sense: "It is the same as with heights. You may count from the sea or from the floor, and a fall takes just as long.",
        because: "Turn a whole sheet of paper on which arrows are drawn: every length and every angle between two arrows stays as it was.",
      };
    },
    (r) => {
      const gap = r.pick([1.6, 1.9, 2.1, 2.5, 4.9]), more = num(round(gap / H, 3));
      return {
        question: `Two atoms of the same kind are at rest. One is in its lowest level, and the other has been raised by ${gap} eV. How do their hidden hands compare?`,
        right: [`The hand of the raised one makes about ${more} × 10¹⁵ more turns a second`, "The hand counts all the energy, and the raised atom has a little more of it."],
        wrong: [["Both turn alike, since both atoms are at rest", "At rest does not mean without energy. All of it counts for the hand, also what is stored inside.", "still-means-rest"], [`The hand of the raised one makes about ${num(round(gap / HBAR, 3))} × 10¹⁵ more turns a second`, "That is the extra angle in radians, 2π for each turn. For turns divide by h and not by ħ.", "h-or-hbar"]],
        solution: ["The hand goes around E/h times a second, with the whole energy E.", `The raised atom has ${gap} eV more. So its hand makes ${gap} eV / h more turns a second.`, `With h = 4.14 × 10⁻¹⁵ eV s that is ${more} × 10¹⁵ more turns.`],
        sense: "Both hands turn far faster than that, because m c² is so large. But only the difference will ever show, and it is the rhythm of the light between the two levels.",
        because: "The light that the raised atom sends out on its way down shakes just so often each second, and that is the difference of the two rhythms.",
      };
    },
    {
      question: "“An atom in a state of definite energy is doing nothing.” What is a fair answer to that?",
      right: ["That is half right. Nothing shows, but its amplitude turns", "Nothing that you could measure changes. The turning is hidden as long as there is only one hand."],
      wrong: [["That is right. Nothing at all happens until it is disturbed", "Then an added second energy could not make anything swing. The swing comes from hands that were turning all the time.", "hidden-is-nothing"], ["That is wrong. Its energy goes up and down around an average", "Definite energy means that every measurement gives the same value.", "still-means-rest"]],
      solution: ["The rule says: the amplitude is an arrow that turns at the rate E/ħ.", "Its length stays, so nothing visible changes.", "Put in a second energy, and the angle between two hands grows. Then the turning shows."],
      sense: "It is like a clock with one hand and no numbers in a room without a window. It runs, and you cannot tell the time by it.",
      because: "When two beams that went through different potentials are joined, the shift between them measures just how far each hand has turned.",
    },
  ],
  2: [
    (r) => {
      const middle = r.pick([2, 3, 4, 5]), off = r.pick([0.5, 1, 1.5]), [a, b] = r.shuffle(["A", "B"]);
      return {
        question: `Atom ${a} is in one level with ${middle} eV. Atom ${b} has equal amplitudes for two levels with ${num(middle - off)} eV and ${num(middle + off)} eV. For both the average energy is ${middle} eV. In which one can a chance change with time?`,
        right: [`Only in atom ${b}, for it has two energies`, "It has two hands that turn at different rates, and the angle between them grows."],
        wrong: [["In both, for both have energy", `Atom ${a} has a hand that turns, and nothing to compare it with. One hand never shows.`, "amplitude-is-chance"], ["In neither, because the average energy is conserved", "It is conserved, and still the two hands drift apart. The chance to find the electron on one side swings.", "not-the-difference"]],
        solution: [`Atom ${a}: one energy, one hand. Its length stays, so nothing changes.`, `Atom ${b}: two hands, with a difference of ${num(2 * off)} eV.`, "They are together, then opposite, then together again. A question in which both have a say gets a swinging answer.", `One swing takes h / ${num(2 * off)} eV, about ${num(H / (2 * off))} × 10⁻¹⁵ s.`],
        sense: "Everything that ever happens in the world is a mixture of at least two energies.",
        because: `Count the energies from ${middle} eV. Then the hand of atom ${a} does not turn at all, while the two of atom ${b} still turn, in opposite directions.`,
      };
    },
    (r) => {
      const volts = r.pick([50, 200, 1000, 5000]), sign = r.pick(["negative", "positive"]);
      return {
        question: `An electron flies about inside a hollow metal box. The box is slowly charged to ${num(volts)} volts, ${sign}. Inside there is no electric field. What can the electron notice?`,
        right: ["Nothing, because all its hands get the same extra turn", "They turn at another rate now, but all by the same amount. An extra turning that is the same for every arrow drops out of every chance."],
        wrong: [[`Its wave gets ${sign === "negative" ? "longer" : "shorter"}, because its potential energy has changed`, "Nothing pushed it, so its motion and its wavelength stayed as they were. The whole energy changed along with the potential energy.", "wrong-energy"], ["It is pushed toward the wall", "A push needs a field, a place where the potential energy is steep. Inside the box it is level everywhere.", "wrong-energy"]],
        solution: ["The potential energy V is the same everywhere in the box. Level ground gives no force.", "The hand turns with the whole energy, so every arrow gets the same extra factor e^(−iVt/ħ).", "One common factor of length 1 changes no chance."],
        sense: "In 1836 Michael Faraday climbed into a large box covered with metal, had it charged until sparks flew from it, and tested everything inside with his finest instruments. He found nothing.",
        because: "Moving the zero of energy by the same amount for everything is only a choice of ours, and a choice of ours cannot push an electron.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [e1, e2, add] = r.pick([[1, 3, 2], [2, 5, 3], [1, 4, 5], [2, 4, 4]] as const);
      return {
        question: `An atom is in a mixture of two levels, ${e1} eV and ${e2} eV. ${who} finds a field that raises the upper level alone by ${add} eV and says: “Zero is free, so this makes no difference.” What happens to the swings?`,
        right: ["They get faster, because the difference has grown", `The difference goes from ${e2 - e1} eV to ${e2 - e1 + add} eV, and the swings go with it.`],
        wrong: [["Nothing. Adding energy never shows", "Adding the same to every energy never shows. Here only one of the two was raised.", "hidden-is-nothing"], ["They get slower, because it is a longer way from one level to the other", "Nothing travels between the levels. A larger difference means that the two hands drift apart faster.", "upside-down"]],
        solution: ["Free is only a common shift of all energies.", `Here one hand turns faster than before and the other does not. The difference was ${e2} − ${e1} = ${e2 - e1} eV, and now it is ${e2 + add} − ${e1} = ${e2 - e1 + add} eV.`, `The chance swings (difference) ÷ h times a second, so it swings ${num((e2 - e1 + add) / (e2 - e1))} times as fast.`],
        sense: "This is how a weak magnetic field is measured with atoms. It moves two levels apart, and the swings tell by how much.",
        because: "The color of the light between the two levels changes too, and light with a larger energy difference shakes faster.",
      };
    },
    (r) => {
      const [what, ...pair] = r.pick([["electrons", "a hole in the wall between two metal rooms with different voltages", "the first room", "the second"], ["electrons", "the surface of a block of metal", "the space outside", "the metal"], ["neutrons with all spins alike", "the edge of a strong magnetic field", "the space in front", "the field"], ["neutrons", "the surface of a block of metal", "the space outside", "the metal"]] as const);
      return {
        question: `A steady stream of ${what} passes ${pair[0]}. The potential energy in ${pair[1]} differs from that in ${pair[2]}. What is the same on both sides?`,
        right: ["The rate at which the hands turn", "If the rates differed, neighbors at the border would drift out of step, and the chances there would change with time."],
        wrong: [["The distance from crest to crest", "That is the wavelength. It goes with the momentum, and that changes, because another part of the energy is left for the motion.", "wrong-energy"], [`The speed of the ${what.split(" ")[0]}`, "Where the potential energy is higher, less is left for the motion. The speed changes.", "wrong-energy"]],
        solution: ["Steady means that no chance changes with time, also not at the border.", "So two hands on the two sides must stay in step for ever. They turn at the same rate.", "The rate is E/h, so the whole energy is the same on both sides. That is conservation of energy.", "What is left for the motion is E − V, and that differs."],
        sense: "It is the same with light. A beam keeps its color in the glass and changes its wavelength.",
        because: "The border can only answer what arrives, one crest for one crest. As many must leave each second as come in.",
      };
    },
    (r) => {
      const place = r.pick(["at the counter behind two slits", "at a crystal", "on a film"]), who = r.pick(PEOPLE);
      return {
        question: `${who} sends electrons, all of the same energy, one by one. Bright and dark places appear ${place}. The hands turn some 10²⁰ times a second. Why does the pattern not flicker?`,
        right: ["The arrows at each place turn together", "They have the same energy, so they turn at the same rate, and their sum keeps its length. The angles between them come from the lengths of the ways and stay fixed."],
        wrong: [["It flickers, only too fast for the eye", "Even the fastest counter would see nothing of it. The length of the sum does not change at all.", "amplitude-is-chance"], ["The hands stop when the electron lands", "Nothing has to stop. A turning arrow has the same length at every moment, and only the length counts.", "amplitude-is-chance"]],
        solution: ["Every way to a place brings an arrow, and all of them turn with the same E/ħ.", "So they turn together, like arrows on one sheet of paper that is turned.", "The angle between them depends only on the lengths of the ways. The sum keeps its length, and the pattern stands still."],
        sense: "Take electrons of two energies, and the pattern would indeed run or fade.",
        because: "The common factor e^(−iEt/ħ) can be taken out of the sum, and its length is 1 at every moment.",
      };
    },
  ],
  3: [
    (r) => {
      const f = r.pick([0.1, 0.24, 0.5, 0.8, 1.5]), gap = num(round(H * f, 3)), [thing, side] = r.pick([["A molecule", "one of its electrons on the left"], ["An atom", "its electron on the left"], ["An electron in a tiny box", "it in the left half"]] as const);
      return {
        question: `${thing} is left alone. The chance to find ${side} swings, ${num(f)} × 10¹⁵ times a second. What does that tell you?`,
        right: [`It has amplitudes for energies ${gap} eV apart`, "One energy alone gives chances that never change. The rate of the swing is the difference divided by h."],
        wrong: [[`It has one energy, and that is ${gap} eV`, "With one energy nothing would swing. The rate gives a difference between two energies.", "not-the-difference"], ["Its energy goes up and down as the chance does", "Left alone it keeps its energies and their shares. Only the angle between the two hands changes.", "still-means-rest"]],
        solution: ["A state with one definite energy is stationary: nothing swings.", "Something swings, so there are at least two hands with different rates.", `(difference) ÷ h = ${num(f)} × 10¹⁵ a second. So the difference is 4.14 × 10⁻¹⁵ × ${num(f)} × 10¹⁵ = ${gap} eV.`, "The two energies themselves cannot be read from the swing."],
        sense: "Chemists watch such swings with very short flashes of light, and read off the distances between levels.",
        because: "Measure its energy many times on atoms prepared alike, and two values turn up, never one in between.",
      };
    },
    (r) => {
      const thing = r.pick([["electrons", "charged hollow tubes", "electric"], ["electrons", "two long metal pipes", "electric"], ["neutrons", "two channels, one a little higher", "height"]] as const);
      const electric = thing[2] === "electric";
      return {
        question: `A beam of ${thing[0]} is split. The halves fly through ${thing[1]}${electric ? " with different voltages, switched on only while they are deep inside" : " than the other"}, and then they are joined. ${electric ? "Nowhere on the way did a force act on them." : "The speeds hardly differ."} What happens to the stripes where they meet?`,
        right: ["They are shifted, because the hands turned differently", electric ? "The two hands have turned with different energies, and the angle between them shows when they are added." : "Higher up less is left for the motion, so that wave is a little longer, and over the same way its hand has turned less."],
        wrong: [[electric ? "Nothing, because no force has acted" : "Nothing, because the difference in height is too small to matter", "The hands do not ask about forces. They count potential energy, and many turns add up on the way.", "hidden-is-nothing"], ["Nothing, because the turning of a hand can never be seen", "Of one hand alone never. Here two are compared.", "hidden-is-nothing"]],
        solution: [...(electric ? ["In each half the hand turns with the whole energy, and the potential energy is a part of it.", "The potential energies differ while the electrons are inside, so afterwards the hands are at an angle."] : ["The beam is steady, so the whole energy is the same on both ways. On the upper one m g h of it is height, and less is left for the motion.", "There the wave is a little longer. Over the same way its hand turns less, and at the end the two hands are at an angle."]), "Where the halves meet, the arrows are added, and that angle decides where it is bright.", "So the stripes move, by one stripe for each full turn of difference."],
        sense: electric ? "The hands know only energies. The force is not on the list at all." : "This was done with neutrons in 1975. A few centimeters of height were enough for many turns.",
        because: "Make the difference in potential energy larger little by little, and the stripes run past a counter one after the other, which can be counted.",
      };
    },
    (r) => {
      const [atom, life] = r.pick([["sodium", "16 billionths of a second"], ["hydrogen", "1.6 billionths of a second"], ["mercury", "120 billionths of a second"]] as const);
      return {
        question: `An atom of ${atom} in an upper level lasts ${life} on average, and then it sends out light. Is this upper level a stationary state in the strict sense?`,
        right: ["Not quite, because its arrow gets shorter", "The chance to find it still there falls, and its energy is a little blurred. Strictly stationary is only a state that lasts for ever."],
        wrong: [["Yes. It sits there quietly until the light goes out", "It looks quiet, that is true. But the chance to find it still up there falls all the time, and stationary means that no chance changes.", "still-means-rest"], ["No, because the electron moves in it", "It moves in the lowest state too, and that one is stationary. The reason here is that it does not last.", "still-means-rest"]],
        solution: ["Stationary means that no chance ever changes.", "Here one does: the chance that the atom is still up falls as e^(−t/τ).", "So the arrow turns and shrinks. Its energy is blurred by about ħ/τ.", "The blur is tiny, less than a millionth of an eV, so for most purposes the level is as good as stationary."],
        sense: "The lowest level has nowhere to fall. It lasts for ever, and its energy is exact.",
        because: "Two exact energies closer together than ħ/τ could not be told apart before the atom is gone, so nobody can claim an exact value.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), when = r.pick(["while the electron is in the middle of the box", "just after the electron has entered", "while the electron bounces about inside"]);
      return {
        question: `An electron is in a hollow metal box. ${capital(when)}, ${who} connects a battery, and the potential energy in the box goes up. Nobody touches the electron. What about its whole energy?`,
        right: ["It goes up as well, and the battery has paid", "The rule that the whole energy stays the same holds only if V does not change with time."],
        wrong: [["It stays the same. Energy is always conserved", "In all together, yes. But the electron alone is no closed system while somebody changes V.", "wrong-energy"], ["It stays the same, so the electron gets slower", "Inside the box V is level at every moment, so nothing pushes. It keeps its speed.", "wrong-energy"]],
        solution: ["Inside the box V is the same everywhere at every moment. So no force acts, and the energy of motion stays.", "The potential energy has grown, so the whole energy has grown too. The hand turns faster from now on.", "Putting more charge on the box while the electron is inside takes more work, and the battery does it.", "One steady rhythm belongs only to a steady situation."],
        sense: "Lift a table while a ball rolls over it. The ball gains height, and your arms have paid.",
        because: "Open the box now and let the electron out: the box pushes it away harder than before, so it comes out with more energy than it had when it went in.",
      };
    },
    (r) => {
      const [a, b, c] = r.pick([[0, 1, 3], [0, 2, 5], [1, 2, 4], [0, 1, 4]] as const);
      return {
        question: `A molecule has amplitudes for three energies, ${a}, ${b} and ${c} eV. Which rhythms can turn up in the chances?`,
        right: [`Those that belong to ${b - a}, ${c - b} and ${c - a} eV`, "Each pair of hands drifts apart at its own rate, set by the difference of the two."],
        wrong: [[`Those that belong to ${a === 0 ? "" : `${a}, `}${b}${a === 0 ? " and" : " and"} ${c} eV`, "A single energy never shows. Only two hands together do.", "not-the-difference"], ["Only one, that of the average energy", "Three hands that turn at different rates cannot be replaced by one. One hand alone would show nothing at all.", "not-the-difference"]],
        solution: ["What can be seen is the angle between two hands. There are three pairs.", `The differences are ${b} − ${a} = ${b - a}, ${c} − ${b} = ${c - b} and ${c} − ${a} = ${c - a} eV.`, "Each of them gives a swing of its own, (difference) ÷ h times a second."],
        sense: `The light such a molecule can send out has just these three energies. And ${b - a} + ${c - b} = ${c - a}: the colors of atoms fit together like that, and it was noticed long before anybody knew why.`,
        because: "Add the same amount to all three energies: the three differences stay, and so does every chance, while each single energy has changed.",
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
  const low = r.pick([0.5, 0.8, 1.1, 1.4, 1.6, 2, 2.3, 3]), gap = r.pick([0.3, 0.4, 0.5, 0.8, 1.2, 1.5, 2.5, 3, 4]), high = round(low + gap, 3), T = H / gap, who = r.pick(["An atom", "A dye molecule", "An electron in a tiny box of atoms"]);
  if (level === 1) {
    const rate = r.chance(0.35), v = rate ? gap / H : T, unit = rate ? "× 10¹⁵ a second" : "× 10⁻¹⁵ s";
    return either(r, unit, rate ? "It swings (energy difference) ÷ h times a second." : "First the difference of the two energies. The time for one swing is h ÷ (energy difference).", {
      question: `${who} has equal amplitudes for two levels, ${num(low)} eV and ${num(high)} eV. The chance to find it in the mixture with both hands together swings. ${rate ? "How many times a second, in units of 10¹⁵" : "How long does one swing take, in units of 10⁻¹⁵ seconds"}? (h = 4.14 × 10⁻¹⁵ eV s)`,
      right: { value: v, why: `The difference is ${num(high)} − ${num(low)} = ${num(gap)} eV, and ${rate ? `${num(gap)} / 4.14` : `4.14 / ${num(gap)}`} = ${num(v)}.` },
      wrong: [
        { value: rate ? high / H : H / high, why: `You took the upper energy alone. What shows is the angle between the two hands, and that grows with the difference.`, mistake: "not-the-difference", work: [rate ? `${num(high)} / 4.14 = ${num(high / H)}` : `4.14 / ${num(high)} = ${num(H / high)}`] },
        { value: rate ? gap / HBAR : HBAR / gap, why: "You used ħ. That counts the angle in radians. A whole swing is a whole turn, 2π, and that needs h.", mistake: "h-or-hbar", work: [rate ? `${num(gap)} / 0.658 = ${num(gap / HBAR)}` : `0.658 / ${num(gap)} = ${num(HBAR / gap)}`] },
        { value: 1 / v, why: rate ? "That is how long one swing takes. The question asks how many there are in a second." : "The fraction is turned over. That is how many swings there are in 10⁻¹⁵ seconds.", mistake: rate ? "another-question" : "upside-down", work: [rate ? `4.14 / ${num(gap)} = ${num(1 / v)}` : `${num(gap)} / 4.14 = ${num(1 / v)}`] },
        { value: rate ? (low + high) / H : H / (low + high), why: "You added the two energies. The hands turn the same way around, so one has to be taken from the other.", mistake: "not-the-difference", work: [`${num(low)} + ${num(high)} = ${num(low + high)} eV`, rate ? `${num(low + high)} / 4.14 = ${num((low + high) / H)}` : `4.14 / ${num(low + high)} = ${num(H / (low + high))}`] },
      ],
      solution: ["Two hands turn at their own rates. What shows is how far one gets ahead of the other.", `So the difference counts: ${num(high)} − ${num(low)} = ${num(gap)} eV.`, rate ? `The chance swings (difference) ÷ h times a second: ${num(gap)} / (4.14 × 10⁻¹⁵) = ${num(v)} × 10¹⁵.` : `One swing is over when the faster hand is a whole turn ahead: h ÷ ${num(gap)} eV = ${num(v)} × 10⁻¹⁵ s.`],
      sense: rate ? "Visible light shakes about 0.5 × 10¹⁵ times a second, so this is the right neighborhood." : "One shake of visible light takes about 2 × 10⁻¹⁵ s, so this is the right neighborhood.",
      // Let the two hands turn in small steps of time, and wait until one is a whole turn ahead.
      proof: () => { let ahead = 0, t = 0; const dt = T / 5000; while (ahead < 1 - 1e-9) { ahead += (high * dt) / H - (low * dt) / H; t += dt; } return rate ? 1 / t : t; },
    });
  }
  if (level === 2) {
    if (r.chance(0.3)) {
      const [thing, f] = r.pick(CLOSE), v = H * f, back = r.chance(0.4), clock = r.pick(["even mixture", "starting state"]);
      const G = num(round(v, 3)), gapShown = Number(round(v, 3)), value = back ? gapShown / H : v;
      return either(r, back ? "billion times a second" : "× 10⁻⁶ eV", "Energy difference = h × (swings in a second). A billion is 10⁹.", {
        question: back
          ? `The two lowest states of ${/^[aeiou]/.test(thing) ? "an" : "a"} ${thing} lie only ${G} × 10⁻⁶ eV apart. It is in a mixture of the two. How many billion times a second does the chance of the ${clock} swing? (h = 4.14 × 10⁻¹⁵ eV s)`
          : `${capital(/^[aeiou]/.test(thing) ? "an" : "a")} ${thing} is in a mixture of its two lowest states. The chance of the ${clock} swings ${num(f)} billion times a second. How far apart are the two energies, in units of 10⁻⁶ eV? (h = 4.14 × 10⁻¹⁵ eV s)`,
        right: { value, why: back ? `${G} × 10⁻⁶ / (4.14 × 10⁻¹⁵) = ${num(value)} × 10⁹.` : `4.14 × 10⁻¹⁵ × ${num(f)} × 10⁹ = ${num(v)} × 10⁻⁶ eV.` },
        wrong: [
          { value: back ? gapShown / HBAR : HBAR * f, why: "You used ħ. Whole swings are whole turns, and they go with h.", mistake: "h-or-hbar", work: [back ? `${G} / 0.658 = ${num(gapShown / HBAR)}` : `0.658 × ${num(f)} = ${num(HBAR * f)}`] },
          { value: back ? H / gapShown : f / H, why: "The fraction is turned over. A larger difference must go with faster swings.", mistake: "upside-down", work: [back ? `4.14 / ${G} = ${num(H / gapShown)}` : `${num(f)} / 4.14 = ${num(f / H)}`] },
          { value: value / 1000, why: "The digits are right. A power of ten got lost between 10⁻¹⁵ and 10⁹.", mistake: "power-of-ten", work: [back ? `${G} / 4.14 = ${num(value)}, taken for thousandths` : `4.14 × ${num(f)} = ${num(v)}, taken for thousandths`] },
        ],
        solution: ["The chance swings (difference) ÷ h times a second.", back ? `(difference) ÷ h = ${G} × 10⁻⁶ / (4.14 × 10⁻¹⁵).` : "Turned around: difference = h × (swings in a second).", back ? `That is ${num(value)} × 10⁹, or ${num(value)} billion times a second.` : `4.14 × 10⁻¹⁵ × ${num(f)} × 10⁹ = ${num(v)} × 10⁻⁶ eV.`],
        sense: "Such a tiny gap swings slowly enough to be counted by electronics. The best clocks count the swings of cesium atoms.",
        proof: () => { const swings = (g: number) => { let n = 0; for (let i = 0; i < 1000; i++) n += (g * 1e-6 * 1e-12) / (H * 1e-15); return n; }; return back ? swings(gapShown) : solve((g) => swings(g) - f, 0, 1000); },
      });
    }
    const t = round(T * r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.6, 0.7, 0.8]), 2), deg = (360 * t) / T, value = 50 * (1 + cos(deg)), chance = (e: number, turn = H) => 50 * (1 + Math.cos((TURN * e * t) / turn));
    if (t === 1 || value < 4 || value > 96) return null;
    return either(r, "%", "How far has the faster hand got ahead, in degrees? For two arrows of ½ with that angle between them the chance is (1 + cos) / 2.", {
      question: `${who} has equal amplitudes for two levels, ${num(low)} eV and ${num(high)} eV, and at first both hands point the same way. What is the chance, in percent, to find it in this same mixture ${num(t)} × 10⁻¹⁵ seconds later? (h = 4.14 × 10⁻¹⁵ eV s)`,
      right: { value, why: `The difference of ${num(gap)} eV gives a swing of ${num(T)} × 10⁻¹⁵ s. After ${num(t)} the hands are ${ang(deg)}° apart, and (1 + cos ${ang(deg)}°) / 2 is ${num(value)} percent.` },
      wrong: [
        { value: 100 * cos(deg) ** 2, why: `You squared the cosine of the whole angle between the hands. Seen from the middle each hand is only half of it to one side.`, mistake: "hand-for-spin", work: [`cos² ${ang(deg)}° is ${pct(cos(deg) ** 2)} percent`] },
        { value: chance(high), why: "You took the upper energy alone. The slower hand has turned as well, and only the difference counts.", mistake: "not-the-difference", work: [`360° × ${num(high)} × ${num(t)} / 4.14 = ${ang((360 * high * t) / H)}°`] },
        { value: chance(gap, TURN * H), why: `You divided by h and took the result for radians. ${num(gap)} × ${num(t)} / 4.14 counts whole turns.`, mistake: "h-or-hbar", work: [`${num(gap)} × ${num(t)} / 4.14 = ${num(deg / 360)} radians`] },
        { value: 100 * Math.abs(cos(deg / 2)), why: "That is the length of the sum of the two arrows. Square it.", mistake: "amplitude-is-chance", work: [`cos ${ang(deg / 2)}° = ${dec(cos(deg / 2))}`] },
        { value: 100 - value, why: "That is the chance of the opposite mixture.", mistake: "another-question" },
      ].filter((w) => w.value > 0.5),
      solution: [`The difference is ${num(high)} − ${num(low)} = ${num(gap)} eV, so one swing takes 4.14 / ${num(gap)} = ${num(T)}, in units of 10⁻¹⁵ s.`, `After ${num(t)} of these units the faster hand is ${num(t)} / ${num(T)} of a turn ahead. That is ${ang(deg)}°.`, `Each way brings an arrow of ½. Two of them with ${ang(deg)}° between them: the square of the sum is (1 + cos ${ang(deg)}°) / 2.`, `That is ${num(value)} percent.`],
      sense: `Half a swing, ${num(T / 2)}, would give zero, and a whole one 100 percent.`,
      proof: () => 100 * twoHands(0.5, 0.5, high / H, low / H, t) ** 2,
    });
  }
  if (r.chance(0.5)) {
    const [a, b] = r.pick(SHARES), most = r.chance(0.4), S = most ? a + b : a - b, value = 50 * S * S, [e1, e2] = [low, high];
    return either(r, "%", "Each arrow is multiplied by 1/√2. When do they help each other most, and when do they cancel as far as they can?", {
      question: `${who} has the amplitude ${dec(a)} for a level with ${num(e1)} eV and ${dec(b)} for one with ${num(e2)} eV. Again and again it is asked: is it in the mixture with equal shares and both hands together? The chance swings. What is its ${most ? "highest" : "lowest"} value, in percent?`,
      right: { value, why: `The arrows are ${dec(a)}/√2 and ${dec(b)}/√2 long. ${most ? "Together" : "Opposite each other"} they make ${dec(Math.abs(S))}/√2, and squared that is ${dec(Math.abs(S))}² / 2, ${num(value)} percent.` },
      wrong: [
        { value: most ? 100 : 0, why: `That is so with equal shares. Here one arrow is longer than the other, so ${most ? "the mixture asked for is never fully reached" : "they never cancel fully"}.`, mistake: "another-question", work: [most ? "Hands together: a sure thing" : "Hands opposite: nothing left"] },
        { value: 50, why: `That is the average over many swings, or the answer if something recorded the level. The question asks for the ${most ? "highest" : "lowest"} value.`, mistake: "another-question", work: [`${dec(a)}² / 2 + ${dec(b)}² / 2 = 0.5`] },
        { value: 100 * S * S, why: "You left out the 1/√2 that the question brings along. Each level has only a half share in the mixture that is asked for.", mistake: "another-question", work: [`(${dec(a)} ${most ? "+" : "−"} ${dec(b)})² is ${pct(S * S)} percent`] },
        { value: 50 * (most ? a - b : a + b) ** 2, why: `That is the ${most ? "lowest" : "highest"} value.`, mistake: "another-question", work: [`(${dec(a)} ${most ? "−" : "+"} ${dec(b)})² / 2`] },
      ],
      solution: [`By the lower level: ${dec(a)} × 1/√2. By the upper one: ${dec(b)} × 1/√2.`, `The two hands turn at different rates. ${most ? "The chance is highest when they point the same way" : "The chance is lowest when they point opposite ways"}.`, `Then the sum is (${dec(a)} ${most ? "+" : "−"} ${dec(b)})/√2 = ${dec(S)}/√2.`, `Its square is ${dec(S * S, 4)} / 2, which is ${num(value)} percent.`],
      sense: `The energies of ${num(e1)} and ${num(e2)} eV set how fast it swings. How far it swings depends only on the shares.`,
      proof: () => { let best = most ? 0 : 1; for (let i = 0; i <= 60; i++) { const c = twoHands(a * Math.SQRT1_2, b * Math.SQRT1_2, e2 / H, e1 / H, (T * i) / 60) ** 2; best = most ? Math.max(best, c) : Math.min(best, c); } return 100 * best; },
    });
  }
  const left = r.pick([10, 20, 25, 30, 40, 60, 70, 75, 80, 90]), deg = (Math.acos(left / 50 - 1) * 180) / Math.PI, value = (T * deg) / 360;
  return either(r, "× 10⁻¹⁵ s", "Which angle between the hands gives this chance? (1 + cos) / 2 is the chance. Then ask how long the hands need for that angle.", {
    question: `${who} has equal amplitudes for two levels, ${num(low)} eV and ${num(high)} eV, and at first both hands point the same way. After what time, in units of 10⁻¹⁵ seconds, has the chance to find it in this mixture fallen to ${left} percent for the first time? (h = 4.14 × 10⁻¹⁵ eV s)`,
    right: { value, why: `(1 + cos) / 2 is ${left} percent when the hands are ${ang(deg)}° apart. A whole turn takes ${num(T)}, so this takes ${num(T)} × ${ang(deg)} / 360 = ${num(value)}.` },
    wrong: [
      { value: ((1 - left / 100) * T) / 2, why: "You let the chance fall evenly from 100 percent to 0 in half a swing. It follows a cosine, slow at first and fast in the middle.", mistake: "evenly", work: [`${num(T / 2)} × ${num(1 - left / 100)} = ${num(((1 - left / 100) * T) / 2)}`] },
      { value: (H / high) * (deg / 360), why: "You took the upper energy alone. The angle between the hands grows with the difference.", mistake: "not-the-difference", work: [`4.14 / ${num(high)} = ${num(H / high)}`, `${num(H / high)} × ${ang(deg)} / 360 = ${num((H / high) * (deg / 360))}`] },
      { value: value / 2, why: "That is the time in which the angle has grown to half of what is needed. Each arrow is that far from the middle, but the angle between them is twice as large.", mistake: "hand-for-spin", work: [`cos² ${ang(deg / 2)}° is ${left} percent`, `${num(T)} × ${ang(deg / 2)} / 360 = ${num(value / 2)}`] },
      { value: value / TURN, why: "You used ħ with an angle counted in turns. With h a whole turn is a whole turn.", mistake: "h-or-hbar", work: [`0.658 / ${num(gap)} = ${num(HBAR / gap)}`] },
    ],
    solution: [`The difference of ${num(gap)} eV gives one swing in 4.14 / ${num(gap)} = ${num(T)}, in units of 10⁻¹⁵ s.`, `For two arrows of ½ the chance is (1 + cos) / 2, with the angle between them. It is ${left} percent when the cosine is ${dec(left / 50 - 1)}.`, `That is an angle of ${ang(deg)}°.`, `The angle grows evenly, 360° in one swing: ${num(T)} × ${ang(deg)} / 360 = ${num(value)}.`],
    sense: `At half a swing, ${num(T / 2)}, the chance is zero. This must come before that.`,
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
  if (level === 1) return either(r, "%", "How many average lives are that? The share left is e^(−t/τ).", {
    question: `The average life of ${what} is ${num(life)} ${unit}. What percent of them are left after ${num(t)} ${unit}?`,
    right: { value: 100 * p, why: `That is ${num(t / life)} average ${t === life ? "life" : "lives"}, and e^(−${num(t / life)}) is ${pct(p)} percent.` },
    wrong: [
      { value: 100 * 2 ** (-t / life), why: "You took the average life for the time after which half are left. Half are gone earlier, after 0.69 of it.", mistake: "tired-atom", work: [`½ to the power ${num(t / life)} is ${pct(2 ** (-t / life))} percent`] },
      { value: 100 * (1 - t / life), why: "You let them disappear in equal numbers until none is left. Each moment takes a share of those that are still there.", mistake: "tired-atom", work: [`1 − ${num(t / life)} = ${num(1 - t / life)}`] },
      { value: 100 * Math.sqrt(p), why: "That is the length of the arrow, e^(−t/2τ). The chance is its square.", mistake: "amplitude-is-chance", work: [`e^(−${num(t / life / 2)}) is ${pct(Math.sqrt(p))} percent`] },
      { value: 100 * (1 - p), why: "So many are gone. The question asks for those that are left.", mistake: "another-question", work: [`100 − ${pct(p)} = ${num(100 - 100 * p)} percent`] },
    ].filter((w) => w.value > 0.5),
    solution: [`In average lives the time is ${num(t)} / ${num(life)} = ${num(t / life)}.`, "The share left after a time t is e^(−t/τ), since every moment takes the same share of what is there.", `e^(−${num(t / life)}) = ${num(p)}, which is ${pct(p)} percent.`],
    sense: "After one average life 37 percent are left. Compare with that.",
    proof: () => 100 * lost(t),
  });
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [atom, , ns] = r.pick(ATOMS), v = 65.8 / ns;
      return either(r, "× 10⁻⁸ eV", `Divide 6.58 × 10⁻¹⁶ by ${num(ns)} × 10⁻⁹. Digits first, then the powers of ten.`, {
        question: `${capital(atom)} atoms stay in an upper level for about ${num(ns)} billionths of a second. How blurred is the energy of this level, ħ/τ, in units of 10⁻⁸ eV? (ħ = 6.58 × 10⁻¹⁶ eV s)`,
        right: { value: v, why: `6.58 × 10⁻¹⁶ / (${num(ns)} × 10⁻⁹) = ${num(v)} × 10⁻⁸ eV.` },
        wrong: [
          { value: v * TURN, why: "You used h. The blur belongs to an angle of about 1 radian between two hands, and angles go with ħ.", mistake: "h-or-hbar", work: [`4.14 × 10⁻¹⁵ / (${num(ns)} × 10⁻⁹) = ${num(v * TURN)} × 10⁻⁸`] },
          { value: v / 10, why: "The digits are right, and one power of ten went astray.", mistake: "power-of-ten", work: [`6.58 / ${num(ns)} = ${num(6.58 / ns)}`, `Read as ${num(v / 10)} × 10⁻⁸`] },
          { value: ns / 6.58, why: "The fraction is turned over. A shorter life must give a larger blur.", mistake: "upside-down", work: [`${num(ns)} / 6.58 = ${num(ns / 6.58)}`] },
          { value: 6.58 * ns, why: "You multiplied. A shorter life must give a larger blur, so the life belongs below the line.", mistake: "upside-down", work: [`6.58 × ${num(ns)} = ${num(6.58 * ns)}`] },
        ],
        solution: ["The arrow lives only about as long as the atom. So energies closer together than ħ/τ cannot be told apart.", `Digits: 6.58 / ${num(ns)} = ${num(6.58 / ns)}.`, "Powers of ten: 10⁻¹⁶ / 10⁻⁹ = 10⁻⁷.", `Together ${num(6.58 / ns)} × 10⁻⁷, which is ${num(v)} × 10⁻⁸ eV.`],
        sense: "The light from this level carries a few eV, so the blur is a very small part of it.",
        // Two hands with this difference in energy must have drifted one radian apart after one average life.
        proof: () => solve((e) => { let angle = 0; for (let i = 0; i < 1000; i++) angle += (e * 1e-8 * ns * 1e-9) / 6.58e-16 / 1000; return angle - 1; }, 0, 1e4),
      });
    }
    if (kind === 1) {
      const left = r.pick([5, 10, 20, 25, 30, 40, 60, 70, 80, 90]), v = -life * Math.log(left / 100);
      return either(r, unit, "Which power of e gives this share? That is how many average lives it takes.", {
        question: `The average life of ${what} is ${num(life)} ${unit}. After what time are ${left} percent of them left?`,
        right: { value: v, why: `e to the power −${num(v / life, 4)} is ${num(left / 100)}. So it takes ${num(v / life, 4)} average lives, ${num(v / life, 4)} × ${num(life)} = ${num(v)}.` },
        wrong: [
          { value: (life * Math.log(100 / left)) / Math.LN2, why: "You worked with halves, as if half were left after one average life. After one average life it is 37 percent.", mistake: "tired-atom", work: [`${num(Math.log2(100 / left))} halvings of ${num(life)} each: ${num((life * Math.log(100 / left)) / Math.LN2)}`] },
          { value: life * (1 - left / 100), why: "You let them disappear evenly. Each moment takes a share of what is left, so it goes ever more slowly.", mistake: "evenly", work: [`${num(life)} × ${num(1 - left / 100)} = ${num(life * (1 - left / 100))}`] },
          { value: 2 * v, why: "That is when the arrow has shrunk to this length. The chance is its square, and it gets there in half the time.", mistake: "amplitude-is-chance", work: [`e^(−t/2τ) = ${num(left / 100)}`] },
          { value: v / life, why: "That is the number of average lives. Multiply it by the length of one.", mistake: "another-question", work: [`${num(v / life, 4)}`] },
        ],
        solution: [`The share left is e^(−t/τ), and it has to be ${num(left / 100)}.`, `The power of e that gives ${num(left / 100)} is −${num(v / life, 4)}. (The key ln on a calculator finds it.)`, `So t is ${num(v / life, 4)} average lives: ${num(v / life, 4)} × ${num(life)} = ${num(v)} ${unit}.`],
        sense: left > 37 ? "More than 37 percent are left, so it is less than one average life." : "Less than 37 percent are left, so it is more than one average life.",
        proof: () => solve((x) => lost(x) - left / 100, 0, 6 * life),
      });
    }
    const past = r.pick([1, 2, 3, 5]), more = r.pick([0.25, 0.5, 0.75, 1, 1.5]), v = Math.exp(-more);
    return either(r, "%", "Does it matter to one of them how long it has lasted already?", {
      question: `The average life of ${what} is ${num(life)} ${unit}. Look only at those that are still there after ${num(past * life)} ${unit}. What percent of these are still there another ${num(more * life)} ${unit} later?`,
      right: { value: 100 * v, why: `They do not age. For them the clock starts anew, and ${num(more)} average ${more === 1 ? "life leaves" : "lives leave"} e^(−${num(more)}), ${pct(v)} percent.` },
      wrong: [
        { value: 100 * Math.exp(-past - more), why: "That is the share of all that there were at the start. The question is about those that have already come through the first part.", mistake: "tired-atom", work: [`e^(−${num(past + more)}) is ${pct(Math.exp(-past - more))} percent`] },
        { value: 100 * 2 ** -more, why: "You took the average life for the time after which half are left.", mistake: "tired-atom", work: [`½ to the power ${num(more)} is ${pct(2 ** -more)} percent`] },
        { value: 100 * Math.sqrt(v), why: "That is the length of the arrow. The chance is its square.", mistake: "amplitude-is-chance", work: [`e^(−${num(more / 2)}) is ${pct(Math.sqrt(v))} percent`] },
        { value: 100 * (1 - more), why: "You let them disappear evenly. Each moment takes a share of those that are left.", mistake: "evenly", work: [`1 − ${num(more)} = ${num(1 - more)}`] },
      ].filter((w) => w.value > 0.5),
      solution: ["One that has lasted long is just as likely to go in the next moment as a new one.", `So the first ${num(past * life)} do not matter for those that are still there.`, `The time ahead is ${num(more)} average ${more === 1 ? "life" : "lives"}, and e^(−${num(more)}) is ${pct(v)} percent.`],
      sense: "With people it is different: somebody of 90 does not have the same time ahead as a child. Atoms carry no calendar.",
      proof: () => (100 * lost((past + more) * life)) / lost(past * life),
    });
  }
  if (r.chance(0.5)) {
    const [thing, mev] = r.pick(SHORT), v = 658 / mev, back = r.chance(0.4), shown = Number(round(v, 3)), value = back ? 658 / shown : v;
    return either(r, back ? "MeV" : "× 10⁻²⁴ s", "The blur of the energy is ħ/τ. Solve for what is asked, digits and powers of ten apart.", {
      question: back
        ? `${/^(?:omega|f-)/.test(thing) ? "An" : "A"} ${thing} lasts only ${num(shown)} × 10⁻²⁴ seconds on average. By how many MeV is its energy blurred? (ħ = 6.58 × 10⁻²² MeV s)`
        : `No clock is fast enough to time ${/^(?:omega|f-)/.test(thing) ? "an" : "a"} ${thing}. But its energy, measured again and again, is spread over about ${num(mev)} MeV. How long does it last on average, in units of 10⁻²⁴ seconds? (ħ = 6.58 × 10⁻²² MeV s)`,
      right: { value, why: back ? `ħ/τ = 658 × 10⁻²⁴ / (${num(shown)} × 10⁻²⁴) = ${num(value)} MeV.` : `τ = ħ / ${num(mev)} MeV = 658 × 10⁻²⁴ / ${num(mev)} = ${num(value)} × 10⁻²⁴ s.` },
      wrong: [
        { value: value * TURN, why: "You used h. A blur goes with an angle of about 1 radian, so it needs ħ.", mistake: "h-or-hbar", work: [`${num(658 * TURN)} / ${back ? num(shown) : num(mev)} = ${num(value * TURN)}`] },
        { value: value / 100, why: "10⁻²² is 100 × 10⁻²⁴. Those two powers of ten got lost.", mistake: "power-of-ten", work: [`6.58 / ${back ? num(shown) : num(mev)} = ${num(value / 100)}`] },
        { value: 1 / value, why: "The fraction is turned over. A shorter life must give a larger blur.", mistake: "upside-down", work: [`${back ? num(shown) : num(mev)} / 658 = ${num(1 / value)}`] },
      ],
      solution: ["What does not last has no exact energy: the blur is about ħ/τ.", back ? "Here τ is known." : "Turned around, the life is τ = ħ / (blur). The spread of the energy serves as a clock.", "Write ħ as 658 × 10⁻²⁴ MeV s, so that the powers of ten match.", `658 / ${back ? num(shown) : num(mev)} = ${num(value)}. So it is ${num(value)} ${back ? "MeV" : "× 10⁻²⁴ s"}.`],
      sense: `In this time light goes only ${num(0.2998 * (back ? shown : v))} fm, and an atom is about 100,000 fm wide. So no such particle ever reaches a counter itself.`,
      proof: () => { const drift = (blur: number, tau: number) => { let angle = 0; for (let i = 0; i < 1000; i++) angle += (blur * tau) / 658 / 1000; return angle - 1; }; return back ? solve((e) => drift(e, shown), 0, 1e5) : solve((x) => drift(mev, x), 0, 1e4); },
    });
  }
  if (r.chance(0.3)) {
    const [atom, , ns] = r.pick(ATOMS), v = 1000 / (TURN * ns);
    return either(r, "million shakes a second", "Light with the energy E shakes E/h times a second. So a blur of ħ/τ in the energy is ħ/(h τ) in the shakes a second. What is ħ/h?", {
      question: `${capital(atom)} atoms in an upper level last ${num(ns)} billionths of a second. So the light they send out has no exact rhythm. How wide is the spread of its shakes a second, in millions? (Take ħ/τ for the blur of the energy, and E/h for the shakes a second.)`,
      right: { value: v, why: `The blur is (ħ/τ)/h = 1/(2π τ). With τ = ${num(ns)} × 10⁻⁹ s that is ${num(v)} × 10⁶ shakes a second.` },
      wrong: [
        { value: 1000 / ns, why: "You took h for ħ, and so the 2π got lost. The blur of the energy is ħ/τ, and only the shakes are counted with h.", mistake: "h-or-hbar", work: [`1 / (${num(ns)} × 10⁻⁹) = ${num(1e9 / ns)}`] },
        { value: v / 1000, why: "The digits are right. A billionth below the line is a billion above it, which is a thousand millions.", mistake: "power-of-ten", work: [`1 / (6.28 × ${num(ns)}) = ${num(v / 1000)}`] },
        { value: TURN * ns, why: "The fraction is turned over. A shorter life must give a larger spread.", mistake: "upside-down", work: [`6.28 × ${num(ns)} = ${num(TURN * ns)}`] },
      ],
      solution: ["The energy of the level is blurred by ħ/τ.", "The light shakes E/h times a second, so the spread of the shakes is (ħ/τ)/h. And ħ/h is 1/(2π).", `So it is 1 / (6.28 × ${num(ns)} × 10⁻⁹ s) = ${num(v * 1e6)} a second.`, `That is ${num(v)} million.`],
      sense: "The light itself shakes some 5 × 10¹⁴ times a second. Laser light can show such a small spread, and it has been measured.",
      // The spread that makes two hands drift one radian apart in one average life.
      proof: () => solve((mhz) => { let angle = 0; for (let i = 0; i < 1000; i++) angle += (TURN * mhz * 1e6 * ns * 1e-9) / 1000; return angle - 1; }, 0, 1e5),
    });
  }
  const [atom, e, ns] = r.pick(ATOMS), turns = (e * ns) / H, part = r.chance(0.5), value = part ? turns * TURN : turns;
  return either(r, part ? "million" : "million turns", part ? "How large is ħ/τ, and how often does it fit into the energy?" : "The hand of the light goes around E/h times a second. How many times is that in one average life?", {
    question: part
      ? `${capital(atom)} atoms in an upper level last ${num(ns)} billionths of a second and then send out light with ${num(e)} eV. The blur of this energy is 1 part in how many million? (ħ = 6.58 × 10⁻¹⁶ eV s)`
      : `${capital(atom)} atoms in an upper level last ${num(ns)} billionths of a second and then send out light with ${num(e)} eV. How many million times has the hand of this energy gone around in one average life? (h = 4.14 × 10⁻¹⁵ eV s)`,
    right: { value, why: part ? `The blur is 6.58 × 10⁻¹⁶ / (${num(ns)} × 10⁻⁹) = ${num(6.58e-7 / ns)} eV, and ${num(e)} / (${num(6.58e-7 / ns)}) = ${num(value * 1e6)}.` : `${num(e)} / (4.14 × 10⁻¹⁵) = ${num(e / 4.14e-15)} turns a second, times ${num(ns)} × 10⁻⁹ s = ${num(value * 1e6)}.` },
    wrong: [
      { value: part ? turns : turns * TURN, why: part ? "You used h. That counts the turns in one life. The blur goes with ħ." : "You used ħ. That gives the angle in radians, 6.28 for each turn.", mistake: "h-or-hbar", work: [part ? `${num(e)} × ${num(ns)} / 4.14 = ${num(turns)}` : `${num(e)} × ${num(ns)} / 0.658 = ${num(turns * TURN)}`] },
      { value: value / 10, why: "The digits are right, and a power of ten went astray.", mistake: "power-of-ten", work: [`${num(value)} million, read as ${num(value / 10)}`] },
      { value: ns / e / (part ? HBAR : H), why: "You divided by the energy. More energy means a faster hand, so it belongs on top.", mistake: "upside-down", work: [`${num(ns)} / (${num(e)} × ${part ? "0.658" : "4.14"}) = ${num(ns / e / (part ? HBAR : H))}`] },
    ],
    solution: part
      ? ["The blur is ħ/τ.", `6.58 × 10⁻¹⁶ / (${num(ns)} × 10⁻⁹) = ${num(6.58e-7 / ns)} eV.`, `Compare it with ${num(e)} eV: ${num(e)} / (${num(6.58e-7 / ns)}) = ${num(value * 1e6)}, so 1 part in ${num(value)} million.`]
      : ["The hand of an energy E goes around E/h times a second.", `${num(e)} / (4.14 × 10⁻¹⁵) = ${num(e / 4.14e-15)} times a second.`, `In ${num(ns)} × 10⁻⁹ s that makes ${num(value * 1e6)}, or ${num(value)} million turns.`],
    sense: "A note that sounds for millions of swings has a very clean pitch. That is why the colors of atoms are such sharp lines.",
    proof: () => { let angle = 0; for (let i = 0; i < 1000; i++) angle += ((e / 6.58e-16) * ns * 1e-9) / 1000; return part ? angle / 1e6 : angle / (4.14 / 0.658) / 1e6; },
  });
};

/** Mass in units of 10⁻²⁷ kg and speeds in m/s that beams of them have. */
const BEAMS = [["neutron", 1.675, [500, 800, 1000, 1500, 2200, 3000, 4000]], ["electron", 0.000911, [1e6, 2e6, 3e6, 4e6, 5e6, 8e6]], ["helium atom", 6.65, [200, 500, 1000, 1500, 2000]], ["proton", 1.673, [1e5, 2e5, 4e5, 1e6]], ["sodium atom", 38.2, [30, 100, 300, 600, 1000]], ["football molecule of 60 carbon atoms", 1196, [100, 150, 200, 220]]] as const;
/** The electron at one percent of the speed of light, and at 1 eV: its wavelength in nm. */
const SLOW = 0.243, ONE_VOLT = 1.226;
const several = (x: number) => (x >= 1e6 ? `${num(x / 1e6)} million` : num(x));

const runningWave = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    if (r.chance(0.5)) {
      const n = r.pick([0.2, 0.25, 0.4, 0.5, 0.8, 2, 3, 4, 5, 6, 8, 10]), back = r.chance(0.4), L = SLOW / n, shown = Number(round(L, 3)), v = back ? SLOW / shown : L;
      return either(r, back ? "percent of the speed of light" : "nm", "λ = h/p. The momentum is below the line.", {
        question: back
          ? `An electron at one percent of the speed of light has a wave 0.243 nanometers long. Another slow electron has a wave of ${num(shown)} nanometers. How fast is it, in percent of the speed of light?`
          : `An electron at one percent of the speed of light has a wave 0.243 nanometers long. How long is the wave at ${num(n)} percent?`,
        right: { value: v, why: back ? `The wave is ${num(shown / SLOW)} times as long, so the momentum and the speed are ${num(v)} times as large.` : `${num(n)} times the speed is ${num(n)} times the momentum, and that makes the wave ${n > 1 ? `${num(n)} times shorter` : `${num(1 / n)} times as long`}: 0.243 / ${num(n)} = ${num(L)} nm.` },
        wrong: [
          { value: back ? shown / SLOW : SLOW * n, why: "You let the wave grow with the speed. The momentum stands below the line in h/p.", mistake: "upside-down", work: [back ? `${num(shown)} / 0.243 = ${num(shown / SLOW)}` : `0.243 × ${num(n)} = ${num(SLOW * n)}`] },
          { value: back ? v * v : SLOW / (n * n), why: "You brought in the square of the speed. That belongs to the energy. The wave asks for the momentum, m v.", mistake: "evenly", work: [back ? `${num(v)}² = ${num(v * v)}` : `0.243 / ${num(n)}² = ${num(SLOW / (n * n))}`] },
          { value: back ? Math.sqrt(v) : SLOW / Math.sqrt(n), why: "You took a root. That is right when the energy is given. Here it is the speed.", mistake: "evenly", work: [back ? `√${num(v)} = ${num(Math.sqrt(v))}` : `0.243 / √${num(n)} = ${num(SLOW / Math.sqrt(n))}`] },
        ],
        solution: ["The wavelength is λ = h/p, and for a slow electron p = m v.", back ? `p = h/λ, so the momentum is 0.243 / ${num(shown)} = ${num(v)} times that at one percent.` : `At ${num(n)} percent the momentum is ${num(n)} times as large as at one percent.`, back ? `The speed of a slow electron goes with the momentum, so it is ${num(v)} percent.` : `So the wave is ${n > 1 ? `${num(n)} times shorter` : `${num(1 / n)} times as long`}: 0.243 / ${num(n)} = ${num(L)} nm.`],
        sense: "Faster means shorter. An atom is about 0.2 to 0.3 nm wide.",
        proof: () => { const p = (percent: number) => (0.000911e-27 * 2.998e8 * percent) / 100, one = 6.626e-34 / p(1) / 1e-9; return back ? solve((x) => 6.626e-34 / p(x) / 1e-9 - (shown * one) / SLOW, 0.05, 50) : 6.626e-34 / p(n) / 1e-9; },
      });
    }
    const b = r.pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.65, 0.7, 0.75, 0.8]), who = r.pick(["electron", "neutron", "proton", "helium atom", "muon"]);
    return either(r, "× the speed of light", "Crest speed times particle speed is c².", {
      question: `${/^[aeiou]/.test(who) ? "An" : "A"} ${who} flies at ${b} times the speed of light. How fast do the crests of its wave run, counted in speeds of light?`,
      right: { value: 1 / b, why: `The crests run at E/p = c²/v. With v = ${b} c that is c / ${b} = ${num(1 / b)} c.` },
      wrong: [
        { value: b, why: "That is the speed of the particle, or of the lump. The crests of the wave inside it are faster.", mistake: "crest-is-particle", work: [`The wave flies along with it: ${b}`] },
        { value: 1, why: "Only for light do the crests run at c. For anything with mass they are faster.", mistake: "crest-is-particle", work: ["All waves of this kind run at c"] },
        { value: 1 / (b * b), why: "You divided by the speed twice. It is c²/v, with the v only once.", mistake: "evenly", work: [`1 / ${b}² = ${num(1 / (b * b))}`] },
      ],
      solution: ["On a crest E t − p x keeps its value. So in one second a crest moves on by E/p.", "E/p = m c² / (m v) = c²/v. The root and the mass cancel.", `With v = ${b} c this is c / ${b} = ${num(1 / b)} times the speed of light.`],
      sense: "It is more than the speed of light, and it breaks nothing. Crests carry no news, and the lump still flies at v.",
      // Follow the place where the hand points as at the start, with m = c = 1.
      proof: () => { const g = 1 / Math.sqrt(1 - b * b); return solve((x) => g * 1 - g * b * x, 0, 100); },
    });
  }
  if (level === 2) {
    if (r.chance(0.55)) {
      const [who, m, speeds] = r.pick(BEAMS), v = r.pick(speeds), L = (663 / (m * v)) * 1000 , kg = m === 0.000911 ? "9.11 × 10⁻³¹" : num(m * 1e-27);
      return either(r, "thousandths of a nanometer", "p = m v first, then λ = h/p. A thousandth of a nanometer is 10⁻¹² m.", {
        question: `In a beam ${/^[aeiou]/.test(who) ? "an" : "a"} ${who} (${kg} kg) flies at ${several(v)} m/s. How long is its wave, in thousandths of a nanometer? (h = 6.63 × 10⁻³⁴ J s)`,
        right: { value: L, why: `p = ${kg} × ${several(v)} = ${num(m * v * 1e-27)} kg m/s, and 6.63 × 10⁻³⁴ / (${num(m * v * 1e-27)}) = ${num(L * 1e-12)} m.` },
        wrong: [
          { value: L / TURN, why: "You used ħ. That is the distance in which the hand turns by one radian. A whole wave is a whole turn.", mistake: "h-or-hbar", work: [`1.055 × 10⁻³⁴ / (${num(m * v * 1e-27)}) = ${num((L * 1e-12) / TURN)} m`] },
          { value: L / 1000, why: `That is the length in nanometers. The question asks for thousandths of a nanometer.`, mistake: "power-of-ten", work: [`${num(L * 1e-12)} m = ${num(L / 1000)} nm`] },
          { value: 2 * L, why: "You used the energy of motion, ½ m v², somewhere on the way. The wave asks for the momentum, m v, without the ½.", mistake: "wrong-energy", work: ["h / (½ m v)"] },
        ],
        solution: [`The momentum is m v = ${kg} × ${several(v)} = ${num(m * v * 1e-27)} kg m/s.`, `λ = h/p = 6.63 × 10⁻³⁴ / (${num(m * v * 1e-27)}) = ${num(L * 1e-12)} m.`, `A thousandth of a nanometer is 10⁻¹² m, so this is ${num(L)} of them.`],
        sense: L > 50 ? "That is about the size of an atom or a good part of it, so a crystal can sort such waves into beams." : "That is far smaller than an atom. Waves so short are hard to show, and yet it has been done with heavy molecules.",
        // Walk along the wave in small steps until the hand has made one full turn.
        proof: () => { const step = (L * 1e-12) / 997; let angle = 0, x = 0; while (angle < TURN) { angle += (m * 1e-27 * v * step) / 1.0546e-34; x += step; } return x / 1e-12; },
      });
    }
    const K = r.pick([4, 9, 10, 16, 25, 36, 50, 54, 64, 75, 81, 100, 150, 200, 400, 900, 1000]), L = ONE_VOLT / Math.sqrt(K);
    return either(r, "nm", "The momentum goes with the root of the energy of motion.", {
      question: `An electron with 1 eV of energy of motion has a wave 1.226 nanometers long. A gun gives electrons ${num(K)} eV. How long is their wave, in nanometers?`,
      right: { value: L, why: `${num(K)} times the energy is √${num(K)} = ${num(Math.sqrt(K))} times the momentum, so the wave is ${num(Math.sqrt(K))} times shorter: ${num(L)} nm.` },
      wrong: [
        { value: ONE_VOLT / K, why: "You divided by the energy. The momentum goes only with its root.", mistake: "evenly", work: [`1.226 / ${num(K)} = ${num(ONE_VOLT / K)}`] },
        { value: ONE_VOLT * Math.sqrt(K), why: "More energy makes the wave shorter, not longer.", mistake: "upside-down", work: [`1.226 × ${num(Math.sqrt(K))} = ${num(ONE_VOLT * Math.sqrt(K))}`] },
        { value: L / TURN, why: "That is the length for one radian of the hand. A whole wave is a whole turn.", mistake: "h-or-hbar", work: [`${num(L)} / 6.28 = ${num(L / TURN)}`] },
      ],
      solution: ["The energy of motion is p²/2m, so p goes with its root.", `√${num(K)} = ${num(Math.sqrt(K))}, so the momentum is ${num(Math.sqrt(K))} times that at 1 eV.`, `λ = h/p, so the wave is ${num(Math.sqrt(K))} times shorter: 1.226 / ${num(Math.sqrt(K))} = ${num(L)} nm.`],
      sense: "Atoms in a crystal are about 0.2 nm apart. Electrons with 30 to 100 eV have waves of just that size, and in 1927 they gave the first beams from a crystal.",
      // From the constants of nature: the speed first, then the momentum.
      proof: () => { const v = Math.sqrt((2 * K * 1.602e-19) / 9.109e-31); return 6.626e-34 / (9.109e-31 * v) / 1e-9; },
    });
  }
  const kind = r.int(0, 2), g = r.pick([1.05, 1.1, 1.2, 1.25, 1.4, 1.5, 1.6, 1.8, 2, 2.5, 3]), b = Math.sqrt(1 - 1 / (g * g)), who = r.pick(["proton", "electron", "neutron", "muon", "sodium atom"]), A = /^[aeiou]/.test(who) ? "An" : "A";
  if (kind === 0) return either(r, "× the speed of light", "First find v/c from E = m c² / √(1 − v²/c²). Then the crests run at c²/v.", {
    question: `${A} ${who} is so fast that its whole energy is ${num(g)} times m c². How fast do the crests of its wave run, counted in speeds of light?`,
    right: { value: 1 / b, why: `1/√(1 − v²/c²) = ${num(g)} gives v = ${num(b)} c, and the crests run at c²/v = ${num(1 / b)} c.` },
    wrong: [
      { value: b, why: "That is the speed of the particle. The crests run at c divided by this number.", mistake: "crest-is-particle", work: [`v = √(1 − 1/${num(g)}²) c = ${num(b)} c`] },
      { value: g, why: `${num(g)} is the energy, counted in m c². The speed is still hidden in it.`, mistake: "wrong-energy", work: [`E / (m c²) = ${num(g)}`] },
      { value: 1 / (b * b), why: "You forgot the root on the way from the square of the speed to the speed.", mistake: "evenly", work: [`v²/c² = ${num(b * b)}`, `1 / ${num(b * b)} = ${num(1 / (b * b))}`] },
    ],
    solution: ["The crests run at E/p, which is c²/v. So we need v.", `E = m c² / √(1 − v²/c²), so √(1 − v²/c²) = 1/${num(g)} = ${num(1 / g)}.`, `Then v²/c² = 1 − ${num(1 / (g * g))} = ${num(1 - 1 / (g * g))}, and v = ${num(b)} c.`, `The crests: c / ${num(b)} = ${num(1 / b)} times the speed of light.`],
    sense: "The more energy, the closer both speeds come to c, the particle from below and the crests from above.",
    proof: () => { const p = solve((q) => Math.hypot(q, 1) - g, 0, 10); return g / p; },
  });
  if (kind === 1) {
    const follow = r.chance(0.6), v = follow ? 1 / g : g;
    return either(r, "times", follow ? "The hand that you follow is at x = v t. Put that into E t − p x." : "At a fixed place only E t counts.", {
      question: `${A} ${who} flies past with a whole energy of ${num(g)} times m c². Compare with one at rest, whose hand turns at the rate m c²/ħ. ${follow ? "You fly along beside it with your eyes on one single hand of the row. How many times as fast does that hand turn, by the clock of the people on the ground?" : "Stay at one place and watch the hands that come past. How many times as fast does the direction of the hand change there?"}`,
      right: { value: v, why: follow ? `On the way x = v t the angle E t − p x becomes m c² t × √(1 − v²/c²), and that root is 1/${num(g)} = ${num(1 / g)}.` : `At a fixed place the angle grows as E t/ħ, and E is ${num(g)} times m c².` },
      wrong: [
        { value: 1 / v, why: follow ? "That is what somebody sees who stays at one place, where a new hand comes by at every moment. Follow one of them, and it runs slow." : "That is what you find when you follow one single hand. At a fixed place another hand comes by at every moment.", mistake: "another-question", work: [follow ? `E / (m c²) = ${num(g)}` : `1 / ${num(g)} = ${num(1 / g)}`] },
        { value: 1, why: follow ? "By a clock that flies along with you that is true. The question asks for the clock of the people on the ground, and for them moving clocks run slow." : "That is what the particle's own clock says of its own hand. On the ground a whole row of hands flies past, and each one points a bit further on than the one before.", mistake: "another-question", work: ["It is the same particle, so the same rate"] },
        { value: b, why: "That is the speed as a share of c. It is not the rate of the hand.", mistake: "another-question", work: [`v/c = ${num(b)}`] },
      ],
      solution: follow
        ? ["The hand at the place x has turned by (E t − p x)/ħ.", "Fly along: x = v t. Then E t − p x = (E − p v) t.", `With E = m c²/√ and p = m v/√ this is m c² t × √(1 − v²/c²), where √ stands for that same root.`, `The root is 1/${num(g)} = ${num(1 / g)}. So this hand turns ${num(1 / g)} times as fast as one at rest.`]
        : ["The hand at the place x has turned by (E t − p x)/ħ.", "Stay at one place, and x does not change. Only E t grows.", `So the rate there is E/ħ, and E is ${num(g)} times m c².`, `The direction changes ${num(g)} times as fast as for one at rest.`],
      sense: follow ? "It is the old rule that moving clocks run slow, found once more." : "This does not break the rule that moving clocks run slow. You never watch the same hand for more than a moment.",
      proof: () => { const E = g, p = g * b, angle = (t: number) => E * t - p * (follow ? b * t : 0); return slope(angle, 1); },
    });
  }
  const m = r.pick([0.511, 0.938, 1, 2, 3]), p = round(m * r.pick([0.5, 0.75, 1, 1.5, 2]), 3), E = Math.hypot(p, m), dp = round(p * 0.02, 2), E2 = Math.hypot(p + dp, m), v = (E2 - E) / dp, e1 = E.toFixed(5), e2 = E2.toFixed(5), shownSlope = (Number(e2) - Number(e1)) / dp;
  return either(r, "× the speed of light", "A lump moves at the slope of the energy against the momentum: growth of E, divided by growth of p.", {
    question: `For a particle that has mass, a table gives the whole energy at two momenta close together. At p c = ${num(p)} GeV it is E = ${Number(e1)} GeV, and at p c = ${num(p + dp, 4)} GeV it is ${Number(e2)} GeV. How fast does a lump made of such waves move, counted in speeds of light?`,
    right: { value: v, why: `E grows by ${num(Number(e2) - Number(e1))} while p c grows by ${num(dp)}. The slope is ${num(shownSlope)}.` },
    wrong: [
      { value: E / p, why: "You divided the energy itself by the momentum. That gives the crests. The lump goes by how much E grows.", mistake: "crest-is-particle", work: [`${Number(e1)} / ${num(p)} = ${num(E / p)}`] },
      { value: 1 / v, why: "The fraction is turned over. Growth of E belongs on top, growth of p below.", mistake: "upside-down", work: [`${num(dp)} / ${num(Number(e2) - Number(e1))} = ${num(1 / v)}`] },
      { value: 1, why: "Only things without mass move at the speed of light.", mistake: "crest-is-particle" },
    ],
    solution: ["A lump is where waves of slightly different momentum stay in step. That place moves at the slope of E against p.", `Growth of E: ${Number(e2)} − ${Number(e1)} = ${num(Number(e2) - Number(e1))}. Growth of p c: ${num(dp)}.`, `The slope is ${num(Number(e2) - Number(e1))} / ${num(dp)} = ${num(shownSlope)}, in speeds of light.`],
    sense: `The crests run at E/p = ${num(E / p)}. Multiplied by the speed of the lump that gives 1, as it must.`,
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
    return either(r, "times", "How much is left for the motion? The momentum goes with its root, and λ = h/p.", {
      question: `${what} with ${num(K)} eV of energy of motion climbs a step of ${num(V)} eV. How many times as long is its wave on top?`,
      right: { value: f, why: `${num(K)} − ${num(V)} = ${num(left)} eV are left, and the wave is √(${num(K)}/${num(left)}) = ${num(f)} times as long.` },
      wrong: [
        { value: K / left, why: "You compared the energies. The momentum goes with their root, and so does the wave.", mistake: "evenly", work: [`${num(K)} / ${num(left)} = ${num(K / left)}`] },
        { value: Math.sqrt(K / V), why: `You used the ${num(V)} eV of the step. What moves the particle on top is what is left, ${num(left)} eV.`, mistake: "wrong-energy", work: [`√(${num(K)}/${num(V)}) = ${num(Math.sqrt(K / V))}`] },
        { value: 1 / f, why: "That would be a shorter wave. On top it is slower, and a slower thing has a longer wave.", mistake: "wrong-way", work: [`√(${num(left)}/${num(K)}) = ${num(1 / f)}`] },
        { value: K / V, why: `You compared the whole with the step. Take the step away first, and then the root.`, mistake: "wrong-energy", work: [`${num(K)} / ${num(V)} = ${num(K / V)}`] },
      ],
      solution: [`The whole energy stays the same. On top ${num(K)} − ${num(V)} = ${num(left)} eV are left for the motion.`, `The energy of motion is p²/2m. So p has shrunk by the factor √(${num(left)}/${num(K)}) = ${num(1 / f)}.`, `λ = h/p, so the wave is longer by 1 / ${num(1 / f)} = ${num(f)}.`],
      sense: "In time nothing has changed: the hand turns at the same rate below and on top.",
      proof: () => walk(left) / walk(K),
    });
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const K = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), V = round(K * r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9]), 3), left = K - V, L1 = ONE_VOLT / Math.sqrt(K), L2 = ONE_VOLT / Math.sqrt(left);
      return either(r, "nm", "Take away what the step costs, then compare the roots.", {
        question: `An electron with ${num(K)} eV of energy of motion has a wave of ${num(L1)} nm. It enters a region where its potential energy is ${num(V)} eV higher. How long is its wave there, in nanometers?`,
        right: { value: L2, why: `${num(left)} eV are left. ${num(L1)} × √(${num(K)}/${num(left)}) = ${num(L1)} × ${num(Math.sqrt(K / left), 4)} = ${num(L2)} nm.` },
        wrong: [
          { value: (L1 * K) / left, why: "You compared the energies without the root. The wave goes with the momentum.", mistake: "evenly", work: [`${num(L1)} × ${num(K)} / ${num(left)} = ${num((L1 * K) / left)}`] },
          { value: L1 * Math.sqrt(left / K), why: "There the electron is slower, so its wave must be longer and not shorter.", mistake: "wrong-way", work: [`${num(L1)} × √(${num(left)}/${num(K)}) = ${num(L1 * Math.sqrt(left / K))}`] },
          { value: L1 * Math.sqrt(K / (K + V)), why: `You added the ${num(V)} eV. The step has to be paid for out of the motion.`, mistake: "wrong-energy", work: [`${num(K)} + ${num(V)} = ${num(K + V)} eV`, `${num(L1)} × √(${num(K)}/${num(K + V)}) = ${num(L1 * Math.sqrt(K / (K + V)))}`] },
          { value: L1 * Math.sqrt(K / V), why: `You used the height of the step. What counts is what is left, ${num(left)} eV.`, mistake: "wrong-energy", work: [`${num(L1)} × √(${num(K)}/${num(V)}) = ${num(L1 * Math.sqrt(K / V))}`] },
        ],
        solution: [`The whole energy is the same on both sides. So ${num(K)} − ${num(V)} = ${num(left)} eV are left for the motion.`, `p goes with the root: it is √(${num(left)}/${num(K)}) = ${num(Math.sqrt(left / K))} of what it was.`, `The wave is longer by 1 / ${num(Math.sqrt(left / K))} = ${num(Math.sqrt(K / left), 4)}.`, `${num(L1)} × ${num(Math.sqrt(K / left), 4)} = ${num(L2)} nm.`],
        sense: "Uphill: slower, less momentum, longer wave.",
        proof: () => walk(left),
      });
    }
    if (kind === 1) {
      const K = r.pick([5, 10, 20, 30, 40, 54, 80, 100]), D = r.pick([4, 5, 8, 10, 12, 15]), inside = K + D, L1 = ONE_VOLT / Math.sqrt(K), L2 = ONE_VOLT / Math.sqrt(inside), metal = r.pick(["a metal", "a crystal of nickel", "a block of copper"]);
      if (L2 / L1 > 0.96) return null;
      return either(r, "nm", "Inside it falls into a deeper place. Is there more or less left for the motion?", {
        question: `Electrons with ${num(K)} eV hit ${metal}. Their wave outside is ${num(L1)} nm long. Inside, their potential energy is ${D} eV lower. How long is the wave inside, in nanometers?`,
        right: { value: L2, why: `Inside they have ${num(K)} + ${D} = ${num(inside)} eV for the motion. ${num(L1)} × √(${num(K)}/${num(inside)}) = ${num(L2)} nm.` },
        wrong: [
          ...(K > D ? [{ value: ONE_VOLT / Math.sqrt(K - D), why: `You took the ${D} eV away. But V is lower inside, so more is left for the motion.`, mistake: "wrong-way", work: [`${num(K)} − ${D} = ${num(K - D)} eV`, `1.226 / √${num(K - D)} = ${num(ONE_VOLT / Math.sqrt(K - D))}`] }] : []),
          { value: (L1 * K) / inside, why: "You compared the energies without the root.", mistake: "evenly", work: [`${num(L1)} × ${num(K)} / ${num(inside)} = ${num((L1 * K) / inside)}`] },
          { value: L1 * Math.sqrt(inside / K), why: "More energy of motion makes the wave shorter, not longer.", mistake: "upside-down", work: [`${num(L1)} × √(${num(inside)}/${num(K)}) = ${num(L1 * Math.sqrt(inside / K))}`] },
        ],
        solution: [`The whole energy stays the same. V is ${D} eV lower inside, so the energy of motion is ${D} eV higher: ${num(inside)} eV.`, `The momentum grows by √(${num(inside)}/${num(K)}) = ${num(Math.sqrt(inside / K))}.`, `The wave gets shorter by the same factor: ${num(L1)} / ${num(Math.sqrt(inside / K))} = ${num(L2)} nm.`],
        sense: "This had to be put in when electrons were first bent by a crystal. Without it the angles did not quite fit.",
        proof: () => walk(inside),
      });
    }
    const K = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), n = r.pick([1.2, 1.25, 1.5, 2, 2.5, 3, 4]), V = K * (1 - 1 / (n * n));
    return either(r, "eV", "A wave that is n times as long means a momentum n times smaller. What does that do to p²/2m?", {
      question: `${what} with ${num(K)} eV of energy of motion climbs a step, and on top its wave is ${num(n)} times as long as before. How high is the step, in eV?`,
      right: { value: V, why: `The momentum is ${num(n)} times smaller, so the energy of motion is ${num(n)}² = ${num(n * n)} times smaller: ${num(K / (n * n), 4)} eV. The rest, ${num(V)} eV, went into the step.` },
      wrong: [
        { value: K / (n * n), why: "That is what is left for the motion on top. The step is what is missing.", mistake: "wrong-energy", work: [`${num(K)} / ${num(n)}² = ${num(K / (n * n), 4)}`] },
        { value: K * (1 - 1 / n), why: "You let the energy go with the momentum. It goes with its square.", mistake: "evenly", work: [`${num(K)} / ${num(n)} = ${num(K / n, 4)} eV left`, `${num(K)} − ${num(K / n, 4)} = ${num(K * (1 - 1 / n))}`] },
        { value: K * (n * n - 1), why: "You multiplied where the energy has to shrink. A longer wave means less energy of motion.", mistake: "wrong-way", work: [`${num(K)} × ${num(n)}² = ${num(K * n * n)} eV on top`] },
      ],
      solution: [`λ = h/p. ${num(n)} times the wavelength is 1/${num(n)} of the momentum.`, `The energy of motion goes with p², so ${num(K)} / ${num(n * n)} = ${num(K / (n * n), 4)} eV are left.`, `The whole energy has not changed, so the step has taken ${num(K)} − ${num(K / (n * n), 4)} = ${num(V)} eV.`],
      sense: `The step must be lower than ${num(K)} eV, or there would be no running wave on top at all.`,
      proof: () => solve((v) => walk(K - v) / walk(K) - n, 0, K * 0.98),
    });
  }
  if (r.chance(0.5)) {
    const cm = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), L = r.pick([5, 8, 10, 15, 20, 30]), v = r.pick([1000, 1500, 2000, 2200, 3000]), V = 1.675e-27 * 9.8 * cm * 0.01, t = (L * 0.01) / v, turns = (V * t) / 6.63e-34;
    return either(r, "turns", "The energy m g h is the difference between the two hands. Difference ÷ h (Planck's) is turns per second. How long does the flight take?", {
      question: `A beam of neutrons (1.675 × 10⁻²⁷ kg) is split. One half flies ${num(cm)} cm higher than the other, and both fly ${L} cm at ${num(v)} m/s before they are joined. By how many turns are the two hands out of step then? (Planck's constant is 6.63 × 10⁻³⁴ J s, g = 9.8 m/s². The speeds are practically the same.)`,
      right: { value: turns, why: `The height is worth ${num(V)} J. That makes ${num(V / 6.63e-34)} turns a second, and the flight lasts ${num(t)} s.` },
      wrong: [
        { value: turns * TURN, why: "You used ħ. That gives the angle in radians, 6.28 for each turn.", mistake: "h-or-hbar", work: [`${num(V)} × ${num(t)} / (1.055 × 10⁻³⁴) = ${num(turns * TURN)}`] },
        { value: turns * 100, why: `The height went in as ${num(cm)} meters. It is ${num(cm * 0.01)} meters.`, mistake: "power-of-ten", work: [`1.675 × 10⁻²⁷ × 9.8 × ${num(cm)} = ${num(V * 100)} J`] },
        { value: V / 6.63e-34, why: "That is how many turns they would drift apart in a whole second. The flight is much shorter.", mistake: "another-question", work: [`${num(V)} / (6.63 × 10⁻³⁴) = ${num(V / 6.63e-34)}`] },
      ],
      solution: [`Up there the potential energy is larger by m g × height: 1.675 × 10⁻²⁷ × 9.8 × ${num(cm * 0.01)} = ${num(V)} J.`, `So less is left for the motion, and over the same distance the hand turns less. The angle that is missing is (energy difference) × time / ħ, or in turns, divided by h.`, `The flight takes ${num(L * 0.01)} / ${num(v)} = ${num(t)} s.`, `${num(V)} × ${num(t)} / (6.63 × 10⁻³⁴) = ${num(turns)} turns.`],
      sense: "The energy is absurdly small, about a billionth of an eV for each centimeter. Yet Planck's constant is smaller still, so gravity shows in the stripes.",
      // The other way: the wave on the upper path is a little longer. Count the waves that fit into the length on both paths.
      proof: () => { const slower = Math.sqrt(v * v - 2 * 9.8 * cm * 0.01); return (1.675e-27 * (v - slower) * L * 0.01) / 6.63e-34; },
    });
  }
  const K = r.pick([2, 3, 4, 5, 6, 8]), V = round(K * r.pick([0.3, 0.4, 0.5, 0.6, 0.75, 0.8]), 3), wide = r.pick([1, 1.5, 2, 3, 5]), left = K - V, k1 = Math.sqrt(K) / ONE_VOLT, k2 = Math.sqrt(left) / ONE_VOLT, lost = wide * (k1 - k2);
  return either(r, "waves", "How many waves fit into the plateau if V is 0 there? How many fit when only the rest of the energy is left?", {
    question: `Two halves of an electron beam with ${num(K)} eV fly side by side. One crosses a plateau ${num(wide)} nm wide, where the potential energy is ${num(V)} eV. The other flies through empty space. By how many waves is the first half behind after that? (At 1 eV the wave of an electron is 1.226 nm long.)`,
    right: { value: lost, why: `In empty space ${num(wide * k1, 4)} waves fit into ${num(wide)} nm, on the plateau only ${num(wide * k2, 4)}. The difference is ${num(lost)}.` },
    wrong: [
      { value: wide * k2, why: "That is how many waves fit on the plateau. The other half makes some too, and the difference is asked.", mistake: "another-question", work: [`${num(wide)} / ${num(1 / k2, 4)} = ${num(wide * k2, 4)}`] },
      { value: (wide * Math.sqrt(V)) / ONE_VOLT, why: `You worked out waves for ${num(V)} eV. But the roots have to be taken first, of ${num(K)} and of ${num(left)}, and only then the difference.`, mistake: "wrong-energy", work: [`${num(wide)} × √${num(V)} / 1.226 = ${num((wide * Math.sqrt(V)) / ONE_VOLT)}`] },
      { value: lost * TURN, why: "That is the angle in radians. One wave is 6.28 radians.", mistake: "h-or-hbar", work: [`${num(lost)} × 6.28 = ${num(lost * TURN)}`] },
      { value: (wide * V) / ONE_VOLT, why: "You let the number of waves grow evenly with the energy. It goes with the root.", mistake: "evenly", work: [`${num(wide)} × ${num(V)} / 1.226 = ${num((wide * V) / ONE_VOLT)}`] },
    ],
    solution: [`In empty space the wave is 1.226 / √${num(K)} = ${num(1 / k1, 4)} nm long. Into ${num(wide)} nm fit ${num(wide)} / ${num(1 / k1, 4)} = ${num(wide * k1, 4)} of them.`, `On the plateau ${num(K)} − ${num(V)} = ${num(left)} eV are left. The wave is 1.226 / √${num(left)} = ${num(1 / k2, 4)} nm long, and ${num(wide * k2, 4)} fit.`, `The first half has made ${num(wide * k1, 4)} − ${num(wide * k2, 4)} = ${num(lost)} waves fewer.`],
    sense: "When the halves are joined, a whole number would make no difference, and half a wave would make it dark. So one can measure a potential in this way.",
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
      return either(r, "", `Each ${layer} lets 1 in ${k} of the rest through.`, {
        question: `Of the electrons that hit one ${layer}, 1 in ${k} gets through. How many must hit ${["two", "three", "four"][n - 2]} ${layers}, one right behind the other, for one to get through?`,
        right: { text: `${num(N)}`, value: N, why: `Each one takes the same share of what is left: ${Array(n).fill(k).join(" × ")} = ${num(N)}.` },
        wrong: [
          { text: `${num(k * n)}`, value: k * n, why: "You let the losses add. But shares of what is left multiply.", mistake: "evenly", work: [`${n} × ${k} = ${num(k * n)}`] },
          { text: `${num(N * N)}`, value: N * N, why: `1 in ${k} is a chance already, so the square is in it. It must not be squared again.`, mistake: "amplitude-is-chance", work: [`${num(N)}² = ${num(N * N)}`] },
          { text: `${num(k ** (n - 1))}`, value: k ** (n - 1), why: `That is for ${n === 2 ? "one of them" : ["", "", "", "two of them", "three of them"][n]}. The last one takes its share as well.`, mistake: "another-question", ...(n > 2 && { work: [`${Array(n - 1).fill(k).join(" × ")} = ${num(k ** (n - 1))}`] }) },
        ],
        solution: [`One ${layer} lets 1 in ${k} through.`, `Of these, the next one again lets 1 in ${k} through, and so on.`, `${Array(n).fill(k).join(" × ")} = ${num(N)}, so 1 in ${num(N)}.`],
        sense: "This is the mark of a power of e: each bit of extra thickness takes its share of what is left.",
        proof: () => { let left = 1; for (let i = 0; i < n; i++) left -= left * (1 - 1 / k); return 1 / left; },
      });
    }
    const n = r.pick([1.5, 2, 2.5, 3, 4]), closer = r.chance(0.4), f = 10 ** n, start = r.pick([0.01, 0.1, 0.5, 1, 2]), v = closer ? start * f : start / f;
    if (v < 1e-3 || v > 200) return null;
    return either(r, "billionths of an ampere", "How many steps of 0.1 nm are that? Each one is a factor of 10.", {
      question: `In a tunneling microscope a current of ${num(start)} billionths of an ampere flows between the tip and the metal. It changes tenfold for every 0.1 nm of distance. The tip is moved ${num(n * 0.1)} nm ${closer ? "closer" : "farther away"}. How large is the current then, in billionths of an ampere?`,
      right: { value: v, why: `${num(n * 0.1)} nm are ${num(n)} steps of 0.1 nm. That is a factor of ${num(f)}: ${num(start)} ${closer ? "×" : "/"} ${num(f)} = ${num(v)}.` },
      wrong: [
        { value: closer ? start * 10 * n : start / (10 * n), why: "You added the factors. Every step multiplies what is there by the same number.", mistake: "evenly", work: [`${num(n)} × 10 = ${num(10 * n)}`, `${num(start)} ${closer ? "×" : "/"} ${num(10 * n)} = ${num(closer ? start * 10 * n : start / (10 * n))}`] },
        { value: closer ? start / f : start * f, why: closer ? "Closer means a thinner wall, so more gets through." : "Farther away means a thicker wall, so less gets through.", mistake: "upside-down", work: [`${num(start)} ${closer ? "/" : "×"} ${num(f)} = ${num(closer ? start / f : start * f)}`] },
        { value: closer ? start * f * f : start / (f * f), why: "The tenfold is already for the current, that is, for the chance. It must not be squared again.", mistake: "amplitude-is-chance", work: [`${num(f)}² = ${num(f * f)}`, `${num(start)} ${closer ? "×" : "/"} ${num(f * f)} = ${num(closer ? start * f * f : start / (f * f))}`] },
      ].filter((w) => w.value > 1e-3),
      solution: [`${num(n * 0.1)} nm are ${num(n)} steps of 0.1 nm.`, `Each step is a factor of 10, so together 10 to the power ${num(n)}, which is ${num(f)}.`, `The gap has become ${closer ? "thinner, so the current grows" : "thicker, so the current shrinks"}: ${num(start)} ${closer ? "×" : "/"} ${num(f)} = ${num(v)} billionths of an ampere.`],
      sense: "A step on the surface one atom high, 0.2 to 0.3 nm, changes the current a hundredfold or more. That is why one can see it.",
      proof: () => { let i = start; const s = 100000, share = Math.log(10) * n; for (let j = 0; j < s; j++) i += ((closer ? 1 : -1) * i * share) / s; return i; },
    });
  }
  if (level === 2) {
    const E = r.pick([1, 1.5, 2, 3, 4, 5]), M = r.pick([0.25, 0.5, 1, 1.5, 2, 3, 4, 4.5]), V = E + M, w = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]), G = 2 * FADE * Math.sqrt(M) * w, p = Math.exp(-G);
    if (r.chance(0.3)) {
      const share = r.pick([2, 4, 5, 9, 10, 12, 15, 16, 20, 25]) / 100, k = r.pick([2, 3, 1.5, 0.5]), v = share ** k;
      if (v < 0.001) return null;
      return either(r, "%", "The thickness stands in the power of e. What happens to e^(−x) when x is multiplied?", {
        question: `A thin wall lets ${num(100 * share)} percent of the electrons through. How many percent would get through the same kind of wall if it were ${k === 0.5 ? "half" : `${num(k)} times`} as thick?`,
        right: { value: 100 * v, why: `The power of e is ${k === 0.5 ? "halved" : `multiplied by ${num(k)}`}, so the chance is ${num(share)} to the power ${num(k)}, which is ${pct(v)} percent.` },
        wrong: [
          { value: (100 * share) / k, why: "You divided by the thickness. But each bit of thickness multiplies the chance by the same share.", mistake: "evenly", work: [`${num(100 * share)} / ${num(k)} = ${num((100 * share) / k)}`] },
          { value: 100 * share ** (2 * k), why: "The chance has been squared already. Only the thickness changes the power now.", mistake: "amplitude-is-chance", work: [`${num(share)} to the power ${num(2 * k)}`] },
          { value: 100 * share, why: "The thickness matters, and very much so.", mistake: "another-question" },
        ],
        solution: ["The chance is e^(−2qw/ħ), with the thickness w in the power.", `${k === 0.5 ? "Half" : `${num(k)} times`} the thickness is ${k === 0.5 ? "half" : `${num(k)} times`} the power. And e^(−x × ${num(k)}) is e^(−x) to the power ${num(k)}.`, `${num(share)} to the power ${num(k)} is ${num(v)}, so ${pct(v)} percent${k === 0.5 ? ". That is the root" : k === 2 ? `: ${num(share)} × ${num(share)}` : ""}.`],
        sense: k > 1 ? "A thicker wall lets less through, and by more than in proportion." : "A thinner wall lets more through. Two of them in a row must give the old share again, and they do.",
        proof: () => 100 * through([[1, (k * solve((x) => -Math.log(through([[1, x]])) + Math.log(share), 0, 3))]]),
      });
    }
    if (p < 0.002 || G < 1.5) return null;
    return either(r, "%", "What is missing is V − E. Take its root, times 5.1, times the thickness, times 2. That is the power of e.", {
      question: `An electron with ${num(E)} eV meets a wall ${num(V)} eV high and ${num(w)} nm thick. When 1 eV is missing, its arrow fades with q/ħ = 5.1 for each nanometer, and q goes with the root of the missing energy. Roughly what is the chance, in percent, that it gets through?`,
      right: { value: 100 * p, why: `${num(M)} eV are missing, so q/ħ = 5.1 × ${num(Math.sqrt(M))} = ${num(FADE * Math.sqrt(M))}. The power is 2 × ${num(FADE * Math.sqrt(M))} × ${num(w)} = ${num(G, 4)}, and e^(−${num(G, 4)}) is ${pct(p)} percent.` },
      wrong: [
        { value: 100 * Math.exp(-G / 2), why: "That is how much of the arrow is left. The chance is its square, and that doubles the power.", mistake: "amplitude-is-chance", work: [`e^(−${num(G / 2, 4)}) is ${pct(Math.exp(-G / 2))} percent`] },
        { value: 100 * Math.exp(-2 * FADE * Math.sqrt(V) * w), why: `You used the whole height of ${num(V)} eV. The electron has ${num(E)} of them. Only ${num(M)} are missing.`, mistake: "wrong-energy", work: [`5.1 × √${num(V)} = ${num(FADE * Math.sqrt(V))}`, `e^(−${num(2 * FADE * Math.sqrt(V) * w)})`] },
        { value: 100 * Math.exp(-2 * FADE * M * w), why: "You left out the root. The square of q goes with the missing energy.", mistake: "evenly", work: [`5.1 × ${num(M)} = ${num(FADE * M)}`, `e^(−${num(2 * FADE * M * w)})`] },
        { value: 100 * (E / V), why: "The chance is not the share of the height that it can climb. A thick wall of the same height would let practically nothing through.", mistake: "borrowed-energy", work: [`${num(E)} / ${num(V)} = ${num(E / V)}`] },
      ],
      solution: [`Missing in the wall: ${num(V)} − ${num(E)} = ${num(M)} eV.`, `q goes with its root: q/ħ = 5.1 × √${num(M)} = ${num(FADE * Math.sqrt(M))} for each nanometer.`, `Through the wall the arrow shrinks to e^(−${num(FADE * Math.sqrt(M))} × ${num(w)}) = e^(−${num(G / 2, 4)}).`, `The chance is the square: e^(−${num(G, 4)}) is ${pct(p)} percent.`],
      sense: "Roughly, because the exact formula has a number in front, never more than 4. It comes out with its full energy: nothing was paid in the wall, only the arrow has become shorter.",
      proof: () => 100 * through([[M, w]]),
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [M1, M2] = r.some([0.5, 1, 1.5, 2, 3, 4], 2), w1 = r.pick([0.05, 0.1, 0.15, 0.2]), w2 = r.pick([0.05, 0.1, 0.15, 0.2]), g1 = 2 * FADE * Math.sqrt(M1) * w1, g2 = 2 * FADE * Math.sqrt(M2) * w2, p = Math.exp(-g1 - g2);
    if (p < 0.002 || g1 + g2 < 1.5) return null;
    return either(r, "%", "Cut the wall into its two slices. Each has its own power of e, and when powers of e are multiplied, the powers add.", {
      question: `A wall has two slices. In the first, ${num(w1)} nm thick, an electron lacks ${num(M1)} eV. In the second, ${num(w2)} nm thick, it lacks ${num(M2)} eV. (With 1 eV missing, q/ħ is 5.1 for each nanometer. q goes with the root of the missing energy.) Roughly what percent get through?`,
      right: { value: 100 * p, why: `The powers are ${num(g1, 4)} and ${num(g2, 4)}, together ${num(g1 + g2, 4)}, and e^(−${num(g1 + g2, 4)}) is ${pct(p)} percent.` },
      wrong: [
        { value: 100 * Math.exp(-(g1 + g2) / 2), why: "That is what is left of the arrow. The chance is its square.", mistake: "amplitude-is-chance", work: [`e^(−${num((g1 + g2) / 2, 4)}) is ${pct(Math.exp(-(g1 + g2) / 2))} percent`] },
        { value: 100 * Math.exp(-2 * FADE * (M1 * w1 + M2 * w2)), why: "You put the missing energies in without the root.", mistake: "evenly", work: [`2 × 5.1 × (${num(M1)} × ${num(w1)} + ${num(M2)} × ${num(w2)}) = ${num(2 * FADE * (M1 * w1 + M2 * w2))}`] },
        { value: 100 * Math.exp(-Math.max(g1, g2)), why: "That is the harder slice alone. The other one shortens the arrow too.", mistake: "another-question", work: [`e^(−${num(Math.max(g1, g2))})`] },
      ],
      solution: [`First slice: 2 × 5.1 × √${num(M1)} × ${num(w1)} = ${num(g1, 4)}.`, `Second slice: 2 × 5.1 × √${num(M2)} × ${num(w2)} = ${num(g2, 4)}.`, `One after the other the chances multiply, so the powers add: ${num(g1, 4)} + ${num(g2, 4)} = ${num(g1 + g2, 4)}.`, `e^(−${num(g1 + g2, 4)}) is ${pct(p)} percent.`],
      sense: "With more and thinner slices you can do a hill of any shape. That is how the lifetime of uranium was worked out.",
      proof: () => 100 * through([[M1, w1], [M2, w2]]),
    });
  }
  if (kind === 1) {
    const [nucleus, E, Z] = r.pick(ALPHAS), top = r.pick([26, 27, 28, 29, 30]), v = (2.88 * Z) / E;
    if (r.chance(0.5)) return either(r, "fm", "The forbidden stretch ends where the hill has come down to the energy of the alpha.", {
      question: `Outside ${nucleus} the hill for an alpha particle is 2.88 × ${Z} / r MeV high, with r in femtometers (fm). The alphas come out with ${num(E)} MeV. At what distance from the center, in fm, do they leave the forbidden stretch?`,
      right: { value: v, why: `The hill is ${num(2.88 * Z)} / r. It has come down to ${num(E)} MeV at r = ${num(2.88 * Z)} / ${num(E)} = ${num(v)} fm.` },
      wrong: [
        { value: (2.88 * Z) / top, why: `That is where the hill is ${top} MeV high, near its top. The alpha never has so much energy.`, mistake: "borrowed-energy", work: [`${num(2.88 * Z)} / ${top} = ${num((2.88 * Z) / top)}`] },
        { value: v - 9, why: "That is how thick the forbidden stretch is, for it begins at about 9 fm. The question asks for the distance from the center.", mistake: "another-question", work: [`${num(2.88 * Z)} / ${num(E)} = ${num(v)}`, `${num(v)} − 9 = ${num(v - 9)}`] },
      ],
      solution: [`2.88 × ${Z} = ${num(2.88 * Z)}, so the hill is ${num(2.88 * Z)} / r MeV high at the distance r.`, `Forbidden is every place where the hill is higher than ${num(E)} MeV.`, `The end is where both are equal: r = ${num(2.88 * Z)} / ${num(E)} = ${num(v)} fm.`],
      sense: `The hill begins at about 9 fm. So the wall is some ${num(Math.round(v - 9))} fm thick, while the whole nucleus is about 18 fm across. A higher energy makes it much thinner.`,
      proof: () => { let x = 9; while ((2 * Z * 1.602e-19 * 1.602e-19) / (4 * Math.PI * 8.854e-12 * x * 1e-15) / 1.602e-13 > E) x += 0.01; return x; },
    });
    const over = `About ${top} MeV`, tail = r.pick(["In a photographic film the length of the track shows the energy.", "A detector stops them and measures all their energy.", "Far away the electric push of the nucleus is over."]);
    return {
      question: `The hill around ${nucleus} is about ${top} MeV high. Suppose an alpha had really climbed over the top, starting there with hardly any speed. With what energy would it arrive far outside? ${tail}`,
      right: { text: over, value: top, why: `Rolling down the whole hill turns all of its height into motion. Real alphas come with ${num(E)} MeV, so they have never been on top.` },
      wrong: [
        { text: `${num(E)} MeV, as measured`, value: E, why: `That is what is found, and it shows that no alpha came over the top. From the top it would have more.`, mistake: "borrowed-energy", work: [`It borrows ${num(top - E)} MeV and gives them back`] },
        { text: `${num(top - E)} MeV, the missing part`, value: top - E, why: "That is how far the top is above the energy of the alpha. Rolling down from the top starts with the whole height.", mistake: "wrong-energy", work: [`${top} − ${num(E)} = ${num(top - E)}`] },
        { text: "0 MeV, because it has used up everything for the climb", value: 0, why: "On top it has hardly any motion left. But then it rolls down on the outside, and the hill gives it all back.", mistake: "borrowed-energy" },
      ],
      solution: [`On top its whole energy is the height of the hill, about ${top} MeV.`, "Outside, the electric push drives it away, and the height turns into motion.", `Far away V is zero, so all ${top} MeV are energy of motion.`, `Measured are ${num(E)} MeV. So the alphas took another way: through the hill.`],
      sense: "The energy is a witness. It tells on which level the alpha crossed.",
      // Follow it down the hill in small steps, adding up force times distance.
      proof: () => { const c = 2.88 * Z, start = c / top; return round(area((x) => c / (x * x), start, start * 60, 200000) + c / (start * 60), 2); },
    };
  }
  const G = r.int(34, 90), d = r.pick([2, 3, 4, 5, 6, 7, 8]), v = Math.exp(d), what = r.pick(["alpha particles", "protons"]);
  return either(r, "times", "The chance at each hit is e to a power. What is the ratio of two such chances?", {
    question: `Two nuclei send out ${what}. Inside, the particles hit the wall equally often. The chance at each hit is e^(−${G + d}) for the first nucleus and e^(−${G}) for the second. How many times longer does the first one last?`,
    right: { value: v, why: `The ratio of the chances is e^(−${G}) / e^(−${G + d}) = e^${d === 2 ? "²" : d === 3 ? "³" : `(${d})`}, which is ${num(v)}.` },
    wrong: [
      { value: (G + d) / G, why: "You compared the powers. The chances themselves differ by a power of e.", mistake: "evenly", work: [`${G + d} / ${G} = ${num((G + d) / G)}`] },
      { value: d, why: `${d} is the difference of the powers. It still has to go into e.`, mistake: "another-question", work: [`${G + d} − ${G} = ${d}`] },
      { value: Math.exp(2 * d), why: "Those are the chances already. The square is in them, and it must not come in twice.", mistake: "amplitude-is-chance", work: [`e^(2 × ${d}) = ${num(Math.exp(2 * d))}`] },
      { value: 1 / v, why: "The one with the smaller chance needs more hits, so it lasts longer and not shorter.", mistake: "upside-down", work: [`e^(−${d}) = ${num(1 / v)}`] },
    ],
    solution: ["The average life is 1 / (hits a second × chance at each hit).", "The hits are the same, so the lives go as 1 / chance.", `e^(−${G}) / e^(−${G + d}) = e^(${G + d} − ${G}) = e^(${d}).`, `That is ${num(v)}.`],
    sense: `The two walls differ by only ${num((100 * d) / G, 2)} percent in the power, and the lives by a factor of ${num(v)}. Nothing but an exponential can do that.`,
    proof: () => { let a = 1; for (let i = 0; i < 200000; i++) a *= 1 + d / 200000; return a; },
  });
};

/** Places where the potential energy changes, and over how many nanometers. Only charged things notice a voltage. */
const PLACES: Record<"charged" | "neutron" | "atom", readonly (readonly [string, number])[]> = {
  charged: [["passes between two plates of a picture tube, where the potential energy changes over 1 cm", 1e7], ["crosses a gap of 2 mm in which the potential energy falls evenly", 2e6], ["flies over a hill of potential energy that rises over a tenth of a millimeter", 1e5], ["comes to the edge of a metal, where the potential energy jumps within 0.1 nm", 0.1], ["meets a row of atoms, where the potential energy goes up and down every 0.2 nm", 0.2], ["meets a thin film, where the potential energy jumps up and down within 0.3 nm", 0.3]],
  neutron: [["flies through a magnet, where the potential energy changes over 5 cm", 5e7], ["climbs 1 cm against its weight", 1e7], ["meets a row of atoms, where the potential energy goes up and down every 0.2 nm", 0.2]],
  atom: [["flies past a charged plate, where the potential energy changes over 5 mm", 5e6], ["meets the surface of a crystal, where the potential energy goes up and down every 0.2 nm", 0.2]],
};

const wavesBend = (r: Random, level: Level): Made | null => {
  const K = r.pick([100, 200, 250, 400, 500, 800, 1000, 2000]), dV = round(K * r.pick([0.01, 0.02, 0.03, 0.04, 0.05]), 3), D = r.pick([0.5, 1, 1.5, 2, 2.5]), L = r.pick([1, 2, 3, 4, 5, 6]), angle = (dV * L) / (2 * K * D), mass = 9.109e-31, e = 1.602e-19, v0 = Math.sqrt((2 * K * e) / mass);
  if (level === 1) {
    if (r.chance(0.5)) {
      const k = r.pick([20, 40, 50, 100, 150, 300, 500]), up = round(k * r.pick([0.02, 0.04, 0.05, 0.08, 0.1, 0.12]), 3), v = 100 * (Math.sqrt(k / (k - up)) - 1);
      return either(r, "%", "What share of the energy of motion is missing at the top? The momentum goes with the root.", {
        question: `A wide beam of electrons with ${k} eV flies through a region where the potential energy at the top is ${num(up)} eV higher than at the bottom, where it is 0. By how many percent is the wave at the top longer than at the bottom?`,
        right: { value: v, why: `At the top ${num(k - up)} eV are left. √(${k}/${num(k - up)}) = ${num(Math.sqrt(k / (k - up)), 5)}, so the wave is ${num(v)} percent longer.` },
        wrong: [
          { value: (100 * up) / k, why: "That is the share of the energy. The momentum and the wave go with the root, and for a small change that is half as much.", mistake: "evenly", work: [`${num(up)} / ${k} = ${num((100 * up) / k)} percent`] },
          { value: 100 * Math.sqrt(up / k), why: `You took the root of the ${num(up)} eV alone. First find what is left, then compare the roots.`, mistake: "wrong-energy", work: [`√(${num(up)}/${k}) = ${num(Math.sqrt(up / k))}`] },
          { value: (200 * up) / k, why: "For a small change a root gives half of it, not twice as much.", mistake: "upside-down", work: [`2 × ${num((100 * up) / k)} = ${num((200 * up) / k)} percent`] },
        ],
        solution: [`E is the same at the top and at the bottom. So at the top ${k} − ${num(up)} = ${num(k - up)} eV are left for the motion.`, "λ goes as 1 over the root of the energy of motion.", `√(${k} / ${num(k - up)}) = ${num(Math.sqrt(k / (k - up)), 5)}. That is ${num(v)} percent more than 1.`],
        sense: "A small difference, but over millions of waves the top falls far behind the bottom, and the crests lean over.",
        proof: () => { const speed = (left: number) => Math.sqrt((2 * left * e) / mass); return 100 * (speed(k) / speed(k - up) - 1); },
      });
    }
    const [who, nm, kind] = r.pick([["An electron with a wave of 0.1 nm", 0.1, "charged"], ["An electron with a wave of 0.2 nm", 0.2, "charged"], ["An electron with a wave of 0.7 nm", 0.7, "charged"], ["An electron with a wave of 0.05 nm", 0.05, "charged"], ["A proton with a wave of 0.02 nm", 0.02, "charged"], ["A neutron with a wave of 0.18 nm", 0.18, "neutron"], ["A slow neutron with a wave of 1 nm", 1, "neutron"], ["A helium atom with a wave of 0.1 nm", 0.1, "atom"], ["A helium atom with a wave of 0.06 nm", 0.06, "atom"]] as const);
    const [where, change] = r.pick(PLACES[kind]);
    const ball = change / nm > 100, ratio = num(Number((change / nm).toPrecision(2)));
    if (!ball && change / nm > 4) return null;
    return {
      question: `${who} ${where}. What will it do there?`,
      right: { text: ball ? "Follow the path of a ball, as F = m a says" : "Show itself as a wave, with echoes and bending", value: ball ? "ball" : "wave", why: ball ? `V changes over ${ratio} wavelengths. So next to each crest it is practically level, and the wave bends gently.` : `V changes within about ${ratio} ${ratio === "1" ? "wavelength" : "wavelengths"}. There the picture of a path does not hold.` },
      wrong: ball ? [
        { text: "Show itself as a wave, as everything does", value: "wave, all", why: "Everything has a wavelength. But this one is far too short to show. What counts is how it compares with the distance over which V changes.", mistake: "wrong-border" },
        { text: "Nobody can say without knowing how fast it is", value: "speed", why: "The speed is in the wavelength already. The comparison of the two lengths is enough.", mistake: "wrong-border" },
      ] : [
        { text: "Follow the path of a ball, as F = m a says", value: "ball, all", why: "Newton's law holds when V hardly changes over one wavelength. Here V changes within a wave or a few.", mistake: "wrong-border" },
        { text: "Follow the path of a ball, as the force is so large", value: "force", why: "It is the steep change that spoils the picture of a ball. Part of the wave is thrown back even where a ball would pass.", mistake: "wrong-border" },
      ],
      solution: [`Two lengths: the wave is ${num(nm)} nm long, and V changes over ${num(change)} nm.`, `Divide: ${ratio} wavelengths.`, ball ? "Over one wave V is practically the same. So the wave runs on and turns a little, just as the force would turn a ball." : "Within one wave V is different at every place. Then the wave is partly thrown back and spreads out."],
      sense: ball ? "That is why the engineers of old television tubes could use Newton's law and never thought of waves." : "In just this way crystals and thin films sort electrons and neutrons.",
      proof: () => { let x = 0, waves = 0; while (x < change && waves < 100) { x += nm; waves++; } return waves >= 100 ? "ball" : "wave"; },
    };
  }
  // The beam must not run into a plate.
  if (angle * L > 0.6 * D) return null;
  if (level === 2) {
    const v = 1000 * angle;
    return either(r, "thousandths of a radian", "The force is ΔV/D and the time is L/v. The sideways momentum is their product. Divide it by p, and remember that v × p is twice the energy of motion.", {
      question: `Electrons with ${num(K)} eV fly ${L} cm between two plates ${num(D)} cm apart. The potential energy at the upper plate is ${num(dV)} eV higher than at the lower one. By what angle does the wave bend, in thousandths of a radian?`,
      right: { value: v, why: `Angle = ΔV L / (v p D), and v p = 2 × ${num(K)} eV. That is ${num(dV)} × ${L} / (${num(2 * K)} × ${num(D)}) = ${num(angle)}.` },
      wrong: [
        { value: 2 * v, why: "You put the energy of motion in the place of v × p. But ½ m v² is only half of m v².", mistake: "wrong-energy", work: [`${num(dV)} × ${L} / (${num(K)} × ${num(D)}) = ${num(2 * angle)}`] },
        { value: (1000 * dV * D) / (2 * K * L), why: "Length and height changed places. A longer way must bend the wave more, and plates farther apart less.", mistake: "upside-down", work: [`${num(dV)} × ${num(D)} / (${num(2 * K)} × ${L}) = ${num((dV * D) / (2 * K * L))}`] },
        { value: (1000 * dV) / (2 * K), why: "The lengths are missing. How long the field acts, and how steep it is, both count.", mistake: "another-question", work: [`${num(dV)} / ${num(2 * K)} = ${num(dV / (2 * K))}`] },
      ],
      solution: ["Sideways momentum = force × time = (ΔV/D) × (L/v). The angle is that divided by p.", `So the angle is ΔV L / (v p D). And v p is m v², twice the energy of motion: ${num(2 * K)} eV.`, `${num(dV)} × ${L} / (${num(2 * K)} × ${num(D)}) = ${num(angle)} radians. The centimeters cancel, and so do the eV.`, `That is ${num(v)} thousandths of a radian, toward the lower plate.`],
      sense: `That is ${dec(angle * 57.3, 1)}°. No h is left in the result, so a ball of the same energy would bend just as much.`,
      // The other way: let a small ball with the charge of an electron fly through the field.
      proof: () => { const t = (L * 0.01) / v0, b = moving({ vx: v0 }, () => [0, ((dV * e) / (D * 0.01)) / mass], (q) => q.t >= t * (1 - 1e-6), t / 2000); return (1000 * b.vy) / b.vx; },
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const S = r.pick([10, 15, 20, 25, 30]), v = angle * (S + L / 2);
    return either(r, "cm", "First the angle, ΔV L / (2 K D). Then it flies straight on. Between the plates the path is as if it had bent in the middle.", {
      question: `In a picture tube electrons with ${num(K)} eV fly ${L} cm between two plates ${num(D)} cm apart. The potential energy differs by ${num(dV)} eV from plate to plate. The screen is ${S} cm behind the end of the plates. How far is the spot moved on the screen, in cm?`,
      right: { value: v, why: `The angle is ${num(dV)} × ${L} / (${num(2 * K)} × ${num(D)}) = ${num(angle)}. Counted from the middle of the plates the way to the screen is ${num(S + L / 2)} cm: ${num(angle)} × ${num(S + L / 2)} = ${num(v)} cm.` },
      wrong: [
        { value: (angle * L) / 2, why: "That is how far it is off when it leaves the plates. It flies on at the angle it has then.", mistake: "another-question", work: [`${num(angle)} × ${num(L / 2)} = ${num((angle * L) / 2)} cm`] },
        { value: 2 * v, why: "You put the energy of motion in the place of v × p. But ½ m v² is only half of m v².", mistake: "wrong-energy", work: [`Angle ${num(dV)} × ${L} / (${num(K)} × ${num(D)}) = ${num(2 * angle)}`] },
        { value: (dV * D * (S + L / 2)) / (2 * K * L), why: "Length and height of the plates changed places in the angle.", mistake: "upside-down", work: [`Angle ${num((dV * D) / (2 * K * L))}`] },
      ],
      solution: [`The angle: ΔV L / (2 K D) = ${num(dV)} × ${L} / (${num(2 * K)} × ${num(D)}) = ${num(angle)} radians.`, `Between the plates it bends evenly. At their end it is ½ × ${num(angle)} × ${L} = ${num((angle * L) / 2)} cm off.`, `After that it flies straight on, ${S} cm far at this angle: ${num(angle * S)} cm more.`, `Together ${num((angle * L) / 2)} + ${num(angle * S)} = ${num(v)} cm.`],
      sense: "The wave picture and Newton's law give the same spot. That is why television could be invented by people who thought of little balls.",
      proof: () => { const t = (L * 0.01) / v0, b = moving({ vx: v0 }, () => [0, ((dV * e) / (D * 0.01)) / mass], (q) => q.t >= t * (1 - 1e-6), t / 2000); return 100 * (b.y + (b.vy / b.vx) * S * 0.01); },
    });
  }
  if (kind === 1) {
    const v = ((dV * e * L * 0.01) / v0 / 6.626e-34) / 1e6;
    return either(r, "million turns", "Difference in energy ÷ h is the number of turns a second. How long does an electron need for this stretch?", {
      question: `Electrons with ${num(K)} eV fly at ${num(v0 / 1e6, 4)} million m/s. For ${L} cm the potential energy at the top of the beam is ${num(dV)} eV higher than at the bottom. By how many million turns is the hand at the top behind after that? (h = 4.14 × 10⁻¹⁵ eV s)`,
      right: { value: v, why: `The flight lasts ${num((L * 0.01) / v0)} s, and ${num(dV)} / (4.14 × 10⁻¹⁵) = ${num(dV / 4.14e-15)} turns a second are missing.` },
      wrong: [
        { value: v * TURN, why: "You used ħ. That gives the angle in radians.", mistake: "h-or-hbar", work: [`${num(dV)} / (6.58 × 10⁻¹⁶) = ${num(dV / 6.58e-16)}`] },
        { value: (v * K) / dV, why: `You took the whole energy of motion. Behind is only what comes from the difference of ${num(dV)} eV.`, mistake: "not-the-difference", work: [`${num(K)} / (4.14 × 10⁻¹⁵) = ${num(K / 4.14e-15)}`] },
        { value: v * 100, why: `${L} cm went in as ${L} m.`, mistake: "power-of-ten", work: [`${L} / (${num(v0 / 1e6, 4)} × 10⁶) = ${num(L / v0)} s`] },
      ],
      solution: [`Time of flight: ${num(L * 0.01)} / (${num(v0 / 1e6, 4)} × 10⁶) = ${num((L * 0.01) / v0)} s.`, "At the top the energy of motion is smaller by ΔV. Over the way L the hand there turns by ΔV L/(v ħ) less, in turns ΔV × time / h.", `${num(dV)} / (4.14 × 10⁻¹⁵) = ${num(dV / 4.14e-15)} turns a second.`, `Times ${num((L * 0.01) / v0)} s that makes ${num(v)} million turns.`],
      sense: "A crest at the top must run on by so many wavelengths to catch up. That is what makes the crests lean.",
      // Count the waves along the way at the bottom and at the top.
      proof: () => { const waves = (left: number) => (Math.sqrt(2 * mass * left * e) * L * 0.01) / 6.626e-34, small = 1e-3; return ((waves(K) - waves(K - dV * small)) / small) / 1e6; },
    });
  }
  const lambda = r.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2]), N = r.pick([2000, 5000, 8000, 10000, 20000, 50000]), wide = r.pick([0.2, 0.5, 1, 2]), v = (N * lambda * 1e-6) / wide;
  return either(r, "thousandths of a radian", "How far ahead must the upper end of a crest be, to make up for these turns? A small angle is the way over divided by the height.", {
    question: `A beam ${num(wide)} mm high has a wave of ${num(lambda)} nm. After a region with a potential the hand at the top has made ${num(N)} turns less than the one at the bottom. By what angle has the beam bent, in thousandths of a radian?`,
    right: { value: 1000 * v, why: `The top of a crest is ${num(N)} × ${num(lambda)} = ${num(N * lambda)} nm ahead. Over ${num(wide)} mm that is an angle of ${num(v)}.` },
    wrong: [
      { value: (1000 * v) / TURN, why: "You counted the turns as radians. Each whole turn is a whole wavelength.", mistake: "h-or-hbar", work: [`${num(N * lambda)} / 6.28 = ${num((N * lambda) / TURN)} nm`] },
      { value: v, why: "The angle is right in radians. The question asks for thousandths.", mistake: "power-of-ten", work: [`${num(N * lambda)} nm / ${num(wide)} mm = ${num(v)}`] },
      { value: 1 / v, why: "The fraction is turned over. More turns must give a larger angle.", mistake: "upside-down", work: [`${num(wide * 1e6)} / ${num(N * lambda)} = ${num(1 / v)}`] },
      { value: N * lambda, why: "That is how many nanometers the top of a crest is ahead. The angle is this way divided by the height of the beam.", mistake: "another-question", work: [`${num(N)} × ${num(lambda)} = ${num(N * lambda)} nm`] },
    ],
    solution: [`Each missing turn is worth one wavelength. So the top of a crest must sit ${num(N)} × ${num(lambda)} = ${num(N * lambda)} nm farther on.`, `In the height of ${num(wide)} mm = ${num(wide * 1e6)} nm that makes a lean of ${num(N * lambda)} / ${wide >= 1 ? `(${num(wide * 1e6)})` : num(wide * 1e6)} = ${num(v)} radians.`, `The wave runs at a right angle to its crests, so it turns by the same angle: ${num(1000 * v)} thousandths.`],
    sense: `The sideways momentum is p times this angle, h × ${num(N)} / height. In it you can see the force at work, turn by turn.`,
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
      return either(r, "thousandths of a tesla", "How many turns a second are that? Then compare with the turns in 1 tesla.", {
        question: `In a field of 1 tesla the spin of ${an} ${who} goes around ${num(rate)} million times a second, and in other fields in proportion. A counter sees it come by every ${num(gap)} millionths of a second. How strong is the field, in thousandths of a tesla?`,
        right: { value: v, why: `1 / ${num(gap)} = ${num(1 / gap)} million turns a second. ${num(1 / gap)} / ${num(rate)} = ${num(v / 1000)} tesla.` },
        wrong: [
          { value: rate * gap, why: "You multiplied the two numbers. A longer time for one turn means a weaker field, so the time belongs below the line.", mistake: "upside-down", work: [`${num(rate)} × ${num(gap)} = ${num(rate * gap)}`] },
          { value: v * TURN, why: "You turned the turns into radians. The rate is given in turns already.", mistake: "h-or-hbar", work: [`6.28 × ${num(1 / gap)} / ${num(rate)} = ${num((v * TURN) / 1000)} tesla`] },
          { value: v / 2, why: "One round of the spin brings it back to the counter. You counted two rounds. That is so for the hands, but nobody sees the hands.", mistake: "hand-for-spin", work: [`${num(1 / gap)} / 2 = ${num(1 / gap / 2)}`] },
        ],
        solution: [`One round takes ${num(gap)} millionths of a second. So there are 1 / ${num(gap)} = ${num(1 / gap)} million rounds in a second.`, `One tesla would give ${num(rate)} million.`, `So the field is ${num(1 / gap)} / ${num(rate)} = ${num(v / 1000)} tesla, or ${num(v)} thousandths.`],
        sense: "The field of the Earth is about 0.05 thousandths of a tesla, and a strong magnet has 1,000 or more.",
        proof: () => solve((b) => { let n = 0; for (let i = 0; i < 1000; i++) n += (rate * (b / 1000) * gap) / 1000; return n - 1; }, 0, 1e5),
      });
    }
    const t = r.pick([0.2, 0.5, 1, 2, 3, 5, 10]), v = f * t;
    if (v < 0.2 || v > 2000) return null;
    return either(r, "turns", "Turns a second in this field, times the time.", {
      question: `In a field of 1 tesla the spin of ${an} ${who} goes around ${num(rate)} million times a second, and in other fields in proportion. How many turns does it make in ${num(t)} millionths of a second in a field of ${num(B)} thousandths of a tesla?`,
      right: { value: v, why: `${num(rate)} × ${num(B / 1000)} = ${num(f)} million turns a second, times ${num(t)} millionths of a second makes ${num(v)}.` },
      wrong: [
        { value: v / 2, why: "That is how many turns each hidden hand makes. The spin itself turns twice as far.", mistake: "hand-for-spin", work: [`${num(v)} / 2 = ${num(v / 2)}`] },
        { value: v * TURN, why: "That is the angle in radians. The rate is given in turns, and turns are asked.", mistake: "h-or-hbar", work: [`6.28 × ${num(v)} = ${num(v * TURN)}`] },
        { value: v * 1000, why: "The thousandths of a tesla went in as whole ones.", mistake: "power-of-ten", work: [`${num(rate)} × ${num(B)} × ${num(t)} = ${num(v * 1000)}`] },
      ],
      solution: [`In ${num(B)} thousandths of a tesla it makes ${num(rate)} × ${num(B / 1000)} = ${num(f)} million turns a second.`, `In a millionth of a second that is ${num(f)} turns.`, `In ${num(t)} millionths it is ${num(f)} × ${num(t)} = ${num(v)} turns.`],
      sense: who === "proton" ? "Hospitals use just this to look into the body: the protons of the water in a strong field." : "The stronger the field, the larger the difference of the two energies, and the faster the turning.",
      proof: () => { let n = 0; for (let i = 0; i < 1000; i++) n += ((rate * 1e6 * B) / 1000) * ((t * 1e-6) / 1000); return n; },
    });
  }
  if (level === 2) {
    const share = r.pick([0.1, 0.15, 0.2, 0.3, 0.35, 0.4, 0.6, 0.65, 0.7, 0.8, 0.85, 1.1, 1.2, 1.3]), t = round(T * share, 3), turns = f * t, deg = 360 * turns, back = r.chance(0.35), p = cos(deg / 2) ** 2, value = 100 * (back ? 1 - p : p);
    if (value < 4 || value > 96) return null;
    return either(r, "%", "How far has the spin turned in the room? The chance is the squared cosine of half of that.", {
      question: `The spin of ${an} ${who} points sideways in a field of ${num(B)} thousandths of a tesla that points up. In 1 tesla it would go around ${num(rate)} million times a second. After ${num(t)} millionths of a second you measure along its first direction. What is the chance, in percent, to find it pointing ${back ? "exactly the other way" : "as at the start"}?`,
      right: { value, why: `It has made ${dec(turns)} turns, ${ang(deg)}°. ${back ? "The squared sine" : "The squared cosine"} of half of that, ${ang(deg / 2)}°, is ${num(value)} percent.` },
      wrong: [
        { value: 100 * (back ? 1 - cos(deg) ** 2 : cos(deg) ** 2), why: `You took the whole ${ang(deg)}°. That is how far the spin has turned in the room. Each hand has turned half as far, and the chance goes with the hands.`, mistake: "hand-for-spin", work: [`${back ? "sin" : "cos"}² ${ang(deg)}° is ${num(100 * (back ? 1 - cos(deg) ** 2 : cos(deg) ** 2))} percent`] },
        { value: 100 - value, why: `That is the chance to find it ${back ? "pointing as at the start" : "pointing the other way"}.`, mistake: "another-question" },
        { value: 100 * Math.abs(back ? Math.sqrt(1 - p) : Math.sqrt(p)), why: "That is the length of the sum of the two hands. The chance is its square.", mistake: "amplitude-is-chance", work: [`${back ? "sin" : "cos"} ${ang(deg / 2)}° has the size ${num(Math.sqrt(value / 100))}`] },
        { value: 50, why: "Half and half comes after a quarter of a turn, and again after three quarters. Work out how far the spin has got.", mistake: "another-question" },
      ],
      solution: [`Turns a second in this field: ${num(rate)} × ${num(B / 1000)} = ${num(f)} million.`, `In ${num(t)} millionths of a second that is ${dec(turns)} turns, or ${ang(deg)}°.`, `The two hands have turned by half of that, ${ang(deg / 2)}°, one ahead and one back. Their sum is cos ${ang(deg / 2)}°.`, `The chance to find it as at the start is the square, ${pct(p)} percent${back ? `, and the other way it is the remaining ${num(value)}` : ""}.`],
      sense: `After half a turn it points the other way for certain, and after a whole turn it is back. Here it is ${dec(turns)} ${turns > 1 ? "turns" : "of a turn"}.`,
      proof: () => 50 * (1 + (back ? -1 : 1) * along(turns)),
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const field = r.pick([2, 3, 4, 5, 6, 8, 10]), t = r.pick([0.3, 0.5, 0.8, 1, 1.5, 2, 2.5, 3]), n = 0.1355 * field * t, deg = 360 * n, live = Math.exp(-t / 2.2), dir = 1 + cos(deg) / 3, value = (100 * live * dir * 3) / 4;
    return either(r, "%", "Two factors: how many muons are left, and how the rest of them point. At the start the second one is 1 + 1/3.", {
      question: `Muons stop in a field of ${field} thousandths of a tesla, with their spins toward a counter. They live 2.2 millionths of a second on average, and in 1 tesla their spins go around 135.5 million times a second. The clicks go as e^(−t/τ) (1 + ⅓ cos θ), where θ is how far the spins have turned. How many percent of the first rate of clicks does the counter show after ${num(t)} millionths of a second?`,
      right: { value, why: `${pct(live)} percent of the muons are left. The spins have turned by ${ang(deg)}°, so the bracket is ${num(dir, 4)} instead of 1.333. ${num(live, 4)} × ${num(dir, 4)} / 1.333 is ${num(value)} percent.` },
      wrong: [
        { value: 100 * live, why: "That is only the share of muons that are left. Their spins point somewhere else now, and the counter notices that.", mistake: "hidden-is-nothing", work: [`e^(−${num(t / 2.2)}) = ${num(live, 4)}`] },
        { value: (100 * dir * 3) / 4, why: "That is only the turning of the spins. Many of the muons have died by now.", mistake: "another-question", work: [`${num(dir, 4)} / 1.333 = ${num((dir * 3) / 4)}`] },
        { value: 100 * live * dir, why: "At the start the bracket is 1.333 and not 1. The question asks for a share of the first rate.", mistake: "another-question", work: [`${num(live, 4)} × ${num(dir, 4)} = ${num(live * dir)}`] },
        { value: (75 * live * (1 + cos(deg / 2) / 3)), why: "You used the angle of the hidden hands. The positrons go where the spin points, and it has turned twice as far.", mistake: "hand-for-spin", work: [`cos ${ang(deg / 2)}° = ${dec(cos(deg / 2))}`] },
      ],
      solution: [`Muons left: e^(−${num(t)}/2.2) = ${num(live, 4)}.`, `Turns: 135.5 × ${num(field / 1000)} × ${num(t)} = ${num(n)}, which is ${ang(deg)}°, with the cosine ${dec(cos(deg))}.`, `The bracket is 1 ${cos(deg) < 0 ? "−" : "+"} ${dec(Math.abs(cos(deg) / 3))} = ${num(dir, 4)}. At the start it was 1.333.`, `${num(live, 4)} × ${num(dir, 4)} / 1.333 = ${num(value / 100)}, so ${num(value)} percent.`],
      sense: "A lighthouse with a dying lamp: the beam sweeps past, and each time it is weaker.",
      proof: () => { let left = 1; for (let i = 0; i < 20000; i++) left -= (left * t) / 2.2 / 20000; return (100 * left * (1 + along(n) / 3)) / (4 / 3); },
    });
  }
  if (kind === 1) {
    const mT = r.pick([0.5, 1, 2, 5, 10, 20, 50, 100, 300]), gapE = (2 * 5.79e-5 * mT) / 1000, v = gapE / 4.14e-15 / 1e6;
    return either(r, "million turns a second", "Two energies, −μB and +μB. What is their difference, and how often does h go into it?", {
      question: `An electron is a small magnet with μ = 5.79 × 10⁻⁵ eV for each tesla. In a field its energy is −μB or +μB. The field has ${num(mT)} thousandths of a tesla. How many million times a second does a sideways spin go around? (h = 4.14 × 10⁻¹⁵ eV s)`,
      right: { value: v, why: `The two energies are 2μB = ${num(gapE)} eV apart, and ${num(gapE)} / (4.14 × 10⁻¹⁵) = ${num(v * 1e6)} turns a second.` },
      wrong: [
        { value: v / 2, why: "You took μB, the energy of one hand. The turning goes with the difference between −μB and +μB, and that is 2μB.", mistake: "not-the-difference", work: [`5.79 × 10⁻⁵ × ${num(mT / 1000)} = ${num(gapE / 2)} eV`] },
        { value: v * TURN, why: "You used ħ. That gives radians a second.", mistake: "h-or-hbar", work: [`${num(gapE)} / (6.58 × 10⁻¹⁶) = ${num(gapE / 6.58e-16)}`] },
        { value: v * 1000, why: "The thousandths of a tesla went in as whole ones.", mistake: "power-of-ten", work: [`2 × 5.79 × 10⁻⁵ × ${num(mT)} = ${num(gapE * 1000)} eV`] },
      ],
      solution: ["A sideways spin is an even mixture of up and down, so there are two hands.", `Their energies differ by μB − (−μB) = 2μB = 2 × 5.79 × 10⁻⁵ × ${num(mT / 1000)} = ${num(gapE)} eV.`, "The hands are together again after h ÷ (difference). In that time the spin goes once around.", `So it goes around ${num(gapE)} / (4.14 × 10⁻¹⁵) = ${num(v * 1e6)} times a second, or ${num(v)} million times.`],
      sense: "It is the same rule as for an atom with two levels. A spin in a field is an atom with two levels.",
      proof: () => { const one = (e: number) => { let a = 0; for (let i = 0; i < 1000; i++) a += (e * 1e-9) / 4.14e-15 / 1000; return a; }; return (one((5.79e-5 * mT) / 1000) - one((-5.79e-5 * mT) / 1000)) * 1000; },
    });
  }
  const out = r.pick([5, 6, 8, 10, 12, 15, 20]), extra = r.pick([-3, -2, -1.5, -1, 1, 1.5, 2, 3, 4]), inside = out + extra, gap = round(1000 / (135.5 * inside), 4), v = 1000 / (135.5 * gap) - out;
  return {
    question: `Muons are stopped inside a crystal that sits in a field of ${out} thousandths of a tesla. The humps in the counter come ${num(gap)} millionths of a second apart. In 1 tesla a muon spin goes around 135.5 million times a second. What does the crystal itself add to the field at the place of the muons, in thousandths of a tesla? A minus sign means that it weakens the field.`,
    right: { text: num(round(v, 2)), value: v, why: `The muons feel ${num(1 / gap)} / 135.5 = ${num(1 / gap / 135.5)} tesla, ${num(out + v, 4)} thousandths. The magnet gives ${out}, so the crystal adds ${num(round(v, 2))}.` },
    wrong: [
      { text: num(round(-v, 2)), value: -v, why: `The size is right. But the muons feel ${v > 0 ? "more" : "less"} than the ${out} from outside.`, mistake: "upside-down", work: [`${out} − ${num(out + v, 4)} = ${num(round(-v, 2))}`] },
      { text: num(out + v), value: out + v, why: "That is the whole field at the place of the muons. The question asks what the crystal adds.", mistake: "another-question", work: [`${num(1 / gap)} / 135.5 = ${num((out + v) / 1000)} tesla`] },
      { text: num((out + v) / 2 - out), value: (out + v) / 2 - out, why: "You counted two rounds of the spin for each hump. Each round brings one hump.", mistake: "hand-for-spin", work: [`${num((out + v) / 2)} − ${out} = ${num((out + v) / 2 - out)}`] },
    ],
    solution: [`The spins make 1 / ${num(gap)} = ${num(1 / gap)} million turns a second.`, `That needs a field of ${num(1 / gap)} / 135.5 = ${num(1 / gap / 135.5)} tesla, or ${num(out + v, 4)} thousandths.`, `The magnet outside gives ${out}.`, `${num(out + v, 4)} − ${out} = ${num(round(v, 2))} thousandths come from the crystal.`],
    sense: "In this way muons are used as tiny compasses in places where no other instrument fits.",
    proof: () => solve((b) => along(0.1355 * b * gap * 0.25), inside * 0.7, inside * 1.3) - out,
  };
};

const ideas: Idea[] = [
  {
    id: "hidden-hand", name: "The hand nobody sees", concept: true,
    spot: "The question asks whether something changes with time, what stationary means, or whether an added energy makes a difference.",
    teach: [
      "Picture a top made of clean glass, perfectly round and polished, spinning on a table. You take a hundred photos, and all look the same. It turns, and nothing you can see changes. Then somebody puts a dot of ink on it. At once you see the turning, because now there is something to compare with.",
      "An amplitude with one definite energy is such a top. It turns E/h times a second and keeps its length. Every chance is a length squared, so every chance stays the same. That is a stationary state. The electron inside need not be at rest at all.",
      "The dot of ink is a second amplitude. Where two arrows come to the same place, the angle between them counts. If they turn at different rates, that angle grows, and the chance changes.",
      "Add the same energy to everything, and both arrows turn a little faster by the same amount. The angle between them is what it was. So nobody can say where zero is, and only differences show.",
    ],
    see: {
      demo: { plot: "twohands" },
      guess: "Set the share of the higher energy to 0, so that only one energy is left. The hand still turns. What will the curve look like? Then try 50 percent.",
      saw: "With one energy the line is flat at 0.5, whatever you do with the difference. With two equal shares it swings between 1 and 0. The turning was there all the time. It takes a second hand to show it.",
    },
    plan: [
      "Count the energies in the state. One alone: no chance changes.",
      "Is there a place where two arrows are added? Do their energies differ?",
      "If an energy is added: to all of them alike, or to one only?",
      "Common turning drops out. Only the angle between two hands counts.",
    ],
    say: {
      ask: "If nobody can ever see the hand turn, why do we say that it turns?",
      points: ["One hand alone shows nothing, because only its length counts", "Two hands with different energies drift apart", "The chance then swings, and the swings can be counted", "Joined beams show it too, as with neutrons at two heights"],
      model: "One hand alone never shows, because only its length can be counted. But mix two energies, and the two hands turn at different rates. Now they help each other, now they cancel, and the chance swings just as fast as the difference of the energies says. That is counted in every atomic clock. If the hands did not turn, nothing would swing.",
    },
    step: "Can you see the hand?",
    before: { lesson: "amplitudes", what: "that a chance is the length of an arrow squared, and that arrows are added first" },
    make: fromCases(HANDS),
  },
  {
    id: "two-rhythms", name: "Two energies make it swing",
    spot: "Two levels are given and a time, a rate or a chance is wanted. Or a rhythm is known and the energies are asked.",
    teach: [
      "Two cars wait at a red light, and both blink. One blinks 90 times a minute, the other 80 times. For a while they blink together, then in turn, then together again. How often do they come together? Ten times a minute, the difference. How fast each of them blinks does not matter.",
      "Two energies in an atom are two such blinkers. The hands turn E₁/h and E₂/h times a second. They are together (E₂ − E₁)/h times a second. So one swing takes h ÷ (E₂ − E₁). With 2 eV of difference that is 4.14 / 2 = 2.07, in units of 10⁻¹⁵ seconds.",
      "In between you need the angle. After a quarter of a swing the hands are 90 degrees apart, after half a swing 180. With equal shares each way brings an arrow of ½, and the square of the sum is (1 + cos) / 2: 100 percent at first, 50 at a quarter, 0 at half a swing.",
      "With unequal shares one arrow is longer. Then they can never cancel fully, and the chance swings between two values that you find by adding the arrows and by taking them from each other.",
    ],
    see: {
      demo: { plot: "twohands" },
      guess: "With a difference of 2 eV one beat takes 2.07 × 10⁻¹⁵ s. Set the difference to 4 eV. Will it take longer or shorter? Then go back and set the share of the higher energy to 20 percent. What happens to the time, and what to the height?",
      saw: "With 4 eV it takes 1.03, half as long. A changed share leaves the time alone: still 2.07. But the curve now swings only between 0.9 and 0.1, because the arrows are not equally long. Difference sets the pace, shares set the height.",
    },
    plan: [
      "Take one energy from the other.",
      "Time of a swing = h ÷ difference. Swings a second = difference ÷ h.",
      "For a moment in between: which part of a swing is it? Times 360 degrees.",
      "Add the two arrows with that angle, and square. For equal shares: (1 + cos) / 2.",
    ],
    say: {
      ask: "Why does the light from an atom have the rhythm of the difference of two levels, and not that of one of the levels?",
      points: ["An atom in one level is stationary, nothing shakes", "On the way down it is a mixture of two levels", "The two hands drift apart at the rate of the difference", "The charge swings with that rhythm, and so does the light"],
      model: "An atom in one single level does nothing that could shake a charge. While it goes down, it is a mixture of both levels. Then the chance to find the electron on one side swings, and it swings at the rate at which the two hands drift apart, the difference divided by h. A swinging charge sends out light with its own rhythm. So the light carries the difference.",
    },
    step: "How the chance swings",
    before: { lesson: "beats", what: "how two rhythms that differ a little go in and out of step" },
    make: inWords(twoRhythms),
  },
  {
    id: "fading", name: "A hand that gets shorter",
    spot: "Something has an average life. Asked is how much is left, how long it takes, or how exact the energy is.",
    teach: [
      "At a party everybody rolls a die once a minute and goes home on a six. In the first minute a sixth of the guests leaves, in the next one a sixth of those who are left, and so on. The numbers get smaller, but the share is always the same. And whoever has stayed for an hour is no closer to a six than a guest who has just come.",
      "Atoms in a high level leave like that. The share left after the time t is e^(−t/τ), and τ is how long one of them stays on average. After one τ it is 37 percent, after two 14 percent, after three 5 percent.",
      "The arrow is the square root of this in length, e^(−t/2τ). It turns and gets shorter.",
      "Now listen to a bell that you damp with your hand at once. It makes “tock”, and you cannot tell the note. To hear a note exactly you have to listen for a long time. The hand of an atom is the same: if it fades after τ, its energy is known only to about ħ/τ. Short life, large blur. For the sodium in a street lamp that is 4 × 10⁻⁸ eV.",
    ],
    see: {
      demo: { plot: "muonturn" },
      guess: "Set the field to 0, so that the spins do not turn, and look at the curve of the muons that are left. A muon lives 2.2 millionths of a second on average. How many are left after 2.2, and how many after 4.4?",
      saw: "After 2.2 the curve is at 0.37, and after 4.4 at about 0.14. That is neither a half nor zero. From 0.37 to 0.14 it is again the factor 0.37: the second life takes the same share as the first.",
    },
    plan: [
      "Count the time in average lives: t/τ.",
      "Share left: e to the power −t/τ. For the arrow it is half of that power.",
      "For the blur: ħ/τ, with ħ and not h.",
      "Digits and powers of ten apart.",
      "Check: shorter life, larger blur. One life, 37 percent.",
    ],
    say: {
      ask: "Why can the energy of a level that lasts only a short time not be exact?",
      points: ["The energy is read from the rhythm of the hand", "To tell two rhythms apart, you must wait until they have drifted apart", "If the hand has faded before that, nobody can say which one it was", "So the blur is about ħ/τ"],
      model: "The energy is the rhythm of the hand. To tell it from a slightly different energy, I must wait until the two hands have drifted apart noticeably, and the closer they are, the longer that takes. But the atom is gone after its short life. So all energies closer together than about ħ divided by the life fit equally well. That is the blur, and one sees it as the width of the color.",
    },
    step: "Is there still one energy?",
    before: { lesson: "algebra", what: "what a power of e is, and why equal shares in equal times lead to it" },
    make: inWords(fading),
  },
  {
    id: "running-wave", name: "The wave of a moving thing",
    spot: "A speed, a momentum or an energy of motion is given and a wavelength is asked, or the speed of crests and of lumps.",
    teach: [
      "In a full stadium people do the wave. Each one stands up a moment after the neighbor. The wave can race around faster than anybody could run, and yet no one leaves the seat. Nothing is carried around. What runs is only the place where people are just getting up.",
      "For a moving particle the hands along its way do the same. Each one is a little behind the one before. After a certain distance the hand has gone once around, and that is the wavelength, h/p. More momentum, more turning on each meter, shorter wave. An electron at one percent of the speed of light has 0.24 nm, at two percent 0.12.",
      "If the energy of motion is given, take its root first, because p²/2m = K. Four times the energy is twice the momentum and half the wave.",
      "The crests run at E/p = c²/v, faster than light, just like the wave in the stadium. Where the particle can be found is another matter. That is a lump of many waves, and it moves at the slope of the energy: how much E grows, divided by how much p grows. That slope is v.",
    ],
    see: {
      demo: { plot: "ripplespeed" },
      guess: "Here the speed of light is 1. With mass 1 and momentum 0.5 the ripples run at 2.24 and the lump at 0.45. Now raise the momentum to 2. Will the ripples run faster or slower? And multiply the two speeds each time.",
      saw: "The ripples get slower, 1.12, and the lump gets faster, 0.89. Both come closer to the speed of light, one from above and one from below, and the product is always 1. Set the mass to 0, and both are 1. That is light.",
    },
    plan: [
      "What is given: speed, momentum or energy? Find p. From an energy of motion take the root.",
      "Wavelength: h/p.",
      "Speed of the crests: c²/v. Speed of the lump: v.",
      "From a table of energies: growth of E divided by growth of p is the speed of the lump.",
      "Check: faster things have shorter waves.",
    ],
    say: {
      ask: "The crests run faster than light. Could one send a message with them?",
      points: ["An endless even wave is the same everywhere and at all times", "A message needs a change, a beginning or a lump", "A lump is made of waves of slightly different momentum", "It moves at the speed of the particle, below that of light"],
      model: "No. An endless even wave has always been there, and one crest is like the next, so there is nothing in it to read. For a message I need a mark, some place where the wave is larger. I get that only by adding waves with slightly different momentum, and the lump they make moves at the slope of the energy, which is the speed of the particle. That is always below the speed of light.",
    },
    step: "The wave of a particle",
    before: { lesson: "beats", what: "why a lump of waves moves at another speed than the crests in it" },
    make: inWords(runningWave),
  },
  {
    id: "up-a-step", name: "The same rhythm, another wavelength",
    spot: "A particle comes to a place where its potential energy is higher or lower, and its wave there is asked, or how far two waves get out of step.",
    teach: [
      "Think of a purse. The whole energy E is what you own, and it does not change on the way. A step V is a toll. What is left, E − V, is what you can spend on motion. With 9 coins and a toll of 5 there are 4 left.",
      "Now the wave. The momentum goes with the root of what is left: from √9 to √4, from 3 to 2. And the wavelength is h/p, so it goes the other way, from ⅓ to ½. The wave is 1.5 times as long. Three small steps: toll, root, turn over.",
      "Why must E stay the same? The hand turns E/h times a second. If it turned faster on one side of the border, the hands there would drift out of step with their neighbors, and the chances at the border would change with time. In a steady stream they do not.",
      "If V is lower, as for an electron that enters a metal, the toll is paid back. More is left for the motion, and the wave gets shorter. And if two halves of a beam have paid different tolls, their hands are out of step when they meet. For neutrons a few centimeters of height are toll enough to show.",
    ],
    see: {
      demo: { plot: "hillstep" },
      guess: "An electron has 2 eV. With a step of 1 eV its wave on top is 1.23 nm long. Now raise the step to 1.5 eV. Only half as much is left as before. Will the wave be twice as long?",
      saw: "It is 1.73 nm, which is 1.41 times as long and not twice. Half the energy is the root of a half in momentum. Close to 2 eV the wave gets very long, because hardly any motion is left.",
    },
    plan: [
      "Write down the whole energy. It is the same on both sides.",
      "Take V away. That is left for the motion.",
      "Momentum: compare the roots of what is left.",
      "Wavelength: turn that factor over.",
      "Check: uphill the wave is longer, downhill shorter.",
    ],
    say: {
      ask: "An electron climbs a step and gets slower. Why does its hand not turn more slowly in time?",
      points: ["The hand turns with the whole energy, not with the energy of motion", "The step takes from the motion and adds to the potential energy", "The sum stays the same", "If the rates differed, the chances at the border would change with time"],
      model: "The hand counts the whole energy, motion and height together. On the step the motion has become less, and the height has become more by just as much, so the sum and the rate are the same. It has to be so. If the hands on top turned at another rate, they would drift out of step with those below, and at the border the chance would go up and down although the stream is steady. What changes is the wavelength.",
    },
    step: "Up a step",
    before: { lesson: "conservation-of-energy", what: "why the sum of motion and height stays the same" },
    make: inWords(step),
  },
  {
    id: "through-the-wall", name: "Leaking through a wall",
    spot: "The energy is not enough for a hill or a gap, and something comes through all the same. Thickness, missing energy, currents or lifetimes are asked.",
    teach: [
      "Go down into the sea with a lamp above you. Suppose that every 10 meters of water take half of the light. After 10 meters one half is left, after 20 a quarter, after 30 an eighth. It never gets quite dark, and every 10 meters more cost another half. If somebody pulls the sea floor up to 20 meters, a quarter of the light falls on it.",
      "The wave of a particle does the same where V is higher than E. It cannot run there, because p² would be below zero. It fades. Each bit of the wall takes the same share of the arrow. If the wall ends before the arrow is gone, the rest runs on behind it.",
      "How fast does it fade? That depends on what is missing, V − E, and on its root. For an electron that lacks 1 eV it is e^(−5.1) for each nanometer, for 4 eV e^(−10.2). The chance is the square, so the power is doubled: e^(−2 × 5.1 × w). With 0.2 nm that is e^(−2), about one in seven.",
      "Because thickness and height stand in the power, small changes do a lot. A tenth of a nanometer changes the current in a tunneling microscope tenfold. Twice the energy makes an alpha come out 10²³ times sooner. And it comes out with the energy it always had. It never was on top.",
    ],
    see: {
      demo: { plot: "tunnel" },
      guess: "With 1 eV missing, the chance falls tenfold for every 0.225 nm. Now set the missing energy to 4 eV, four times as much. Will it take a quarter of the thickness to fall tenfold?",
      saw: "It takes 0.112 nm, half and not a quarter. The fading goes with the root of the missing energy. The thickness itself stands in the power directly: twice the thickness is the chance squared.",
    },
    plan: [
      "What is missing? V − E, not V and not E.",
      "Take the root of it, times 5.1 for each nanometer: so fast fades the arrow of an electron.",
      "Times the thickness, times 2 because of the square. That is the power of e.",
      "Several slices or layers: powers add, chances multiply.",
      "The energy behind the wall is the same as before it.",
    ],
    say: {
      ask: "Your friend says: “The alpha borrows some energy, jumps over the hill and gives it back.” What do you answer?",
      points: ["Whoever had been on top would come down with the whole height of the hill", "Alphas from uranium come with 4.2 MeV, not with nearly 30", "The energy is the same all the way, with one rhythm for the whole wave", "In the hill the arrow only gets shorter, and a little is left on the other side"],
      model: "If it had been on top, it would have rolled down the outside and come out with nearly 30 MeV, and nobody has ever seen that. It has 4.2 MeV inside, in the hill and outside. What the hill does is shorten its arrow, more and more with every bit of the way. Because the hill ends somewhere, a tiny bit of the arrow is left there, and that is a tiny chance to be found outside. So it takes very many tries.",
    },
    step: "Through the wall",
    before: { lesson: "algebra", what: "how powers of e add when they are multiplied" },
    make: inWords(throughTheWall),
  },
  {
    id: "waves-bend", name: "Force out of leaning waves",
    spot: "A wave crosses a region where V changes slowly, and a bend, a push or a lag is asked. Or: does it go like a ball or like a wave?",
    teach: [
      "Lay a paper cup on its side and give it a push. It does not roll straight. It rolls in a curve, toward its narrow end. With each turn the wide end covers more ground than the narrow one, so it gets ahead, and the whole cup swings around.",
      "A wide wave between two plates is such a cup. One turn of the hand is one wavelength of way. Where V is high, less is left for the motion, and the wave is longer: that is the wide end. It gets ahead of the other one, the crest leans, and the wave swings toward the side where V is low. A ball would roll there too.",
      "How much? At the top p is smaller by ΔV/v. Over the way L that adds up to the angle ΔV L / (v p D), with D the height of the beam. Multiply by p, and you get the sideways momentum (ΔV/D) × (L/v). The first bracket is the force, the second the time. That is F = m a, and ħ has dropped out.",
      "All this needs a gentle V, one that hardly changes from one crest to the next. If it jumps within a wavelength, there is no path any more. Then there are echoes and leaks.",
    ],
    see: {
      demo: { module: "refraction", params: { angle: 45, index1: 1, index2: 1.33 }, sliders: ["angle", "index2"] },
      guess: "Light does the same at a border. In water its wave is shorter than in air. Think of the paper cup: to which side will the beam bend when it goes from air into water? Then set the lower material back to 1, so that both waves are equally long.",
      saw: "It bends into the water, from 45° to about 32° against the upright line. Waves swing toward the side where they are shorter. For matter waves that is the side where V is low. With equal materials nothing leans, and the beam goes straight on.",
    },
    plan: [
      "Compare two lengths: the wave, and the distance over which V changes. Much shorter wave: like a ball.",
      "Where is V high? There the wave is longer, and that side gets ahead.",
      "It bends toward low V.",
      "Angle: ΔV L / (v p D), and v p is twice the energy of motion.",
      "Check it with force × time: (ΔV/D) × (L/v).",
    ],
    say: {
      ask: "If everything is a wave, why does a thrown ball follow F = m a so exactly?",
      points: ["The wave of a ball is unimaginably short, some 10⁻³⁴ m", "Over one wavelength the potential energy does not change noticeably", "Then the wave bends gently, and by just what force times time says", "ħ drops out of the result"],
      model: "The wave of a ball is about 10⁻³⁴ meters long. No hill changes over such a distance, so next to every crest the ground is as good as level. Then nothing happens but a gentle leaning of the crests: the side with more potential energy has the longer wave and gets ahead. If you work out how much the wave turns, you get force times time, and ħ drops out. So the ball shows nothing of the wave.",
    },
    step: "Force comes out",
    before: { lesson: "least-time", what: "how light bends toward the material in which its wave is shorter" },
    make: inWords(wavesBend),
  },
  {
    id: "spin-turns", name: "A spin that goes around",
    spot: "A small magnet with spin one half sits in a magnetic field. Turns, fields, energies or the chance to find it in its first direction are asked.",
    teach: [
      "Open a pair of scissors. Each blade turns by 30 degrees, one to the left and one to the right, and the opening is 60 degrees. The line in the middle has not moved. The two hands of a spin in a field are such blades: up and down have the energies −μB and +μB, so one hand turns ahead and the other back.",
      "The opening between them is what you see. It grows twice as fast as each hand turns, 2μB t/ħ. And as you know from the last lesson, the angle between the arrow of up and the arrow of down is the direction of the spin in the flat plane. So the spin goes around the field, once for each full opening.",
      "How often? That is measured in turns for each tesla: 135.5 million a second for a muon, 28 billion for an electron, 42.6 million for a proton. In a hundredth of a tesla it is a hundredth of that.",
      "The chance to find it in its first direction goes with the half angle: after a quarter turn cos² 45°, one half. After half a turn it is zero, and after a full turn it is one again.",
    ],
    see: {
      demo: { plot: "muonturn" },
      guess: "In 5 thousandths of a tesla one full turn takes 1.48 millionths of a second. Set the field to 10. How long will a turn take, and how will the humps change?",
      saw: "0.74 millionths of a second, half as long, and the humps stand twice as close. The curve of all the muons that are left does not care about the field. The field turns the spins and does not make them live any longer or shorter.",
    },
    plan: [
      "Turns a second = (turns for 1 tesla) × field in tesla.",
      "Times the time: number of turns. Times 360 degrees: the angle of the spin.",
      "A counter or a hump shows the spin itself, once for each turn.",
      "Chance along the first direction: squared cosine of half the angle.",
      "From energies: the difference is 2μB, and difference ÷ h is turns a second.",
    ],
    say: {
      ask: "Why does a spin that points along the field stay still, while a sideways one goes around?",
      points: ["Along the field it has one definite energy, so there is only one hand", "One hand alone shows nothing", "Sideways it is an even mixture of up and down, with two energies", "The two hands drift apart, and the angle between them is its direction"],
      model: "Along the field it is in one single state with one energy. There is one hand, and nobody can see it turn. A sideways spin is an equal mixture of up and down, and those have different energies. So there are two hands that drift apart. The angle between them is just what tells in which sideways direction the spin points. It grows steadily, so the spin goes around.",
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
      solution: ["A state with one definite energy has an amplitude that turns at the rate E/ħ.", "Its length stays the same, and every chance is a length squared.", "So no chance of any kind changes with time. That is what stationary means.", "The electron inside has energy of motion, and the state need not be the lowest one."],
      sense: "The word speaks about what you can measure from outside, not about what moves inside.",
    },
    // Two states differ by 2 eV. How long is one swing?
    "6aocph": {
      idea: "two-rhythms", level: 1,
      typed: [
        { value: 0.483, why: "The fraction is turned over. That is how many swings there are in 10⁻¹⁵ seconds.", mistake: "upside-down", work: ["2 / 4.14 = 0.483"] },
        { value: 8.28, why: "You multiplied. A larger difference makes the hands drift apart faster, so a swing must take less time.", mistake: "upside-down", work: ["4.14 × 2 = 8.28"] },
        { value: 0.329, why: "You used ħ. A whole swing is a whole turn of one hand past the other, and that goes with h.", mistake: "h-or-hbar", work: ["0.658 / 2 = 0.329"] },
        { value: 1.035, why: "That is half a swing, from hands together to hands opposite. The swing is over when they are together again.", mistake: "another-question", work: ["2.07 / 2 = 1.035"] },
      ],
      solution: ["The two hands turn at different rates. The angle between them grows as (E₂ − E₁) t/ħ.", "One swing is over when this angle is a whole turn, 2π. That gives t = h ÷ (E₂ − E₁).", "4.14 × 10⁻¹⁵ eV s / 2 eV = 2.07 × 10⁻¹⁵ s."],
      sense: "Light with 2 eV is orange-red, and one shake of it takes just as long.",
    },
    // Sodium: 16 billionths of a second. How blurred is the energy?
    "1mgt29o": {
      idea: "fading", level: 2,
      typed: [
        { value: 25.9, why: "You used h. The blur belongs to an angle of about 1 radian between two hands, and that goes with ħ.", mistake: "h-or-hbar", work: ["4.14 × 10⁻¹⁵ / (1.6 × 10⁻⁸) = 25.9 × 10⁻⁸"] },
        { value: 0.411, why: "The digits are right. 16 billionths are 1.6 × 10⁻⁸ and not 1.6 × 10⁻⁷.", mistake: "power-of-ten", work: ["6.58 / 1.6 = 4.11, read as 0.411"] },
        { value: 2.43, why: "The fraction is turned over. A shorter life must give a larger blur, so the life belongs below.", mistake: "upside-down", work: ["16 / 6.58 = 2.43"] },
        { value: 105, why: "You multiplied. A shorter life must give a larger blur, so the life belongs below the line.", mistake: "upside-down", work: ["6.58 × 16 = 105"] },
      ],
      solution: ["The arrow fades within about τ. So two energies closer together than ħ/τ cannot be told apart.", "16 billionths of a second are 1.6 × 10⁻⁸ s.", "Digits: 6.58 / 1.6 = 4.11. Powers of ten: 10⁻¹⁶ / 10⁻⁸ = 10⁻⁸.", "Together 4.11 × 10⁻⁸ eV."],
      sense: "Next to the 2.1 eV of the yellow light that is nothing: 1 part in 50 million.",
    },
    // The crests run faster than light. Why does that not break relativity?
    u8ac1r: {
      idea: "running-wave", level: 2, options: [{ mistake: "hidden-is-nothing" }, null, { mistake: "wrong-border" }],
      solution: ["The crests run at E/p = c²/v. For v below c that is more than c.", "But an endless even wave has no mark on it. One crest is like the next, so nothing arrives with them.", "To say where the particle is, one needs a lump, made of waves of slightly different momentum.", "The lump moves at the slope of E against p, and that is v, below the speed of light."],
      sense: "The spot of a lamp that sweeps over far clouds can also run faster than light. Nothing travels along the clouds.",
    },
    // 4 eV of kinetic energy, a step of 3 eV.
    fk4fc7: {
      idea: "up-a-step", level: 1,
      typed: [
        { value: 4, why: "You compared the energies, 4 to 1. The momentum goes with their root, and so does the wave.", mistake: "evenly", work: ["4 / 1 = 4"] },
        { value: 1.33, why: "You compared the 4 eV with the 3 eV of the step. What counts is what is left on top, 1 eV, and then the root.", mistake: "wrong-energy", work: ["4 / 3 = 1.33"] },
        { value: 1.15, why: "You used the 3 eV of the step. What moves the electron on top is what is left, 1 eV.", mistake: "wrong-energy", work: ["√(4/3) = 1.15"] },
        { value: 0.5, why: "That would be a shorter wave. On top the electron is slower, and slower means longer.", mistake: "wrong-way", work: ["√(1/4) = 0.5"] },
      ],
      solution: ["The whole energy stays the same. The step takes 3 of the 4 eV, so 1 eV is left for the motion.", "The energy of motion is p²/2m. A quarter of the energy is half of the momentum.", "λ = h/p, so half the momentum makes the wave twice as long."],
      sense: "In time nothing changes: the hand goes around E/h times a second on both sides.",
    },
    // The tip is pulled back by 0.3 nm, tenfold for each 0.1 nm.
    wsa60z: {
      idea: "through-the-wall", level: 1,
      typed: [
        { value: 30, why: "You added the factors, three times ten. Each step divides what is still there by 10, so they multiply.", mistake: "evenly", work: ["3 × 10 = 30"] },
        { value: 3, why: "That would be so if the current went evenly with the distance. It falls tenfold with each step.", mistake: "evenly", work: ["0.3 / 0.1 = 3"] },
        { value: 0.001, why: "The current is a thousandth of what it was. Asked is how many times smaller it is.", mistake: "another-question", work: ["0.1 × 0.1 × 0.1 = 0.001"] },
        { value: 1000000, why: "The tenfold is for the current already, and the current goes with the chance. It must not be squared again.", mistake: "amplitude-is-chance", work: ["1,000² = 1,000,000"] },
      ],
      solution: ["0.3 nm are three steps of 0.1 nm.", "Each step leaves a tenth of what was there: a tenth, a hundredth, a thousandth.", "10 × 10 × 10 = 1,000. So the current is 1,000 times smaller."],
      sense: "This is the power of e at work. Three times as far is not three times as little.",
    },
    // Alphas leave uranium with 4.2 MeV through a hill of nearly 30.
    nziv0y: {
      idea: "through-the-wall", level: 2, options: [null, { mistake: "borrowed-energy", work: ["It borrows about 25 MeV on the way up and gives them back"] }, { mistake: "borrowed-energy", work: ["30 − 4.2 = 25.8 MeV of heat"] }],
      solution: ["An alpha on top of the hill would have nearly 30 MeV. Outside, the electric push would turn all of that into motion.", "But all of them come with 4.2 MeV. So none was ever on top.", "Inside the hill V is larger than E. There the wave does not run, but it does not vanish either. It fades.", "Where the hill has come down to 4.2 MeV, a very short arrow is left, and it runs on. The particle has leaked through."],
      sense: "It succeeds about once in 10³⁸ tries. That is why uranium has lasted for billions of years.",
    },
    // When does a particle's wave behave like a ball obeying F = m a?
    "13cyueh": {
      idea: "waves-bend", level: 2, options: [{ mistake: "wrong-border", work: ["Quantum things are slow and small, so fast ones are ordinary"] }, null, { mistake: "wrong-border", work: ["Without h there are no waves"] }],
      solution: ["Two lengths have to be compared: the wavelength, and the distance over which V changes.", "If V hardly changes over one wave, each part of the crest runs as on level ground. The crests only lean a little, and that gives force times time.", "If V jumps within one wave, part of it is thrown back or leaks through. No ball does that.", "h is small but not zero. It only has to make the wave short enough."],
      sense: "One and the same electron flies like a ball in a television tube and makes stripes behind a crystal.",
    },
    // Muons: 135.5 million turns a second for each tesla, humps 0.5 millionths apart.
    "1abkwev": {
      idea: "spin-turns", level: 1,
      typed: [
        { value: 67.75, why: "You multiplied the two numbers. A longer time between the humps means a weaker field, so the time belongs below the line.", mistake: "upside-down", work: ["135.5 × 0.5 = 67.75"] },
        { value: 7.38, why: "You counted two rounds for each hump. The hands need two rounds of the spin, but the counter sees the spin itself.", mistake: "hand-for-spin", work: ["1 million / 135.5 million = 0.00738"] },
        { value: 92.7, why: "You turned the turns into radians. The rate is given in turns already.", mistake: "h-or-hbar", work: ["6.28 × 2 / 135.5 = 0.0927"] },
        { value: 3.69, why: "You divided the time by the rate. First turn the time over: how many humps are there in a second?", mistake: "upside-down", work: ["0.5 / 135.5 = 0.00369"] },
      ],
      solution: ["A hump comes each time the spins point at the counter, once for each turn. So one turn takes 0.5 millionths of a second.", "That is 1 / 0.0000005 = 2 million turns a second.", "One tesla would give 135.5 million. So the field is 2 / 135.5 = 0.01476 tesla.", "In thousandths of a tesla: 14.76."],
      sense: "That is about 300 times the field of the Earth, and a small coil can make it.",
    },
  },
};
