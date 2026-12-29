/** What stands behind the lesson "Why the sky is blue". See README.md in the folder above. */
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, CHARGE, ELECTRON, EPSILON, LIGHT, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it grows evenly",
    thinking: "You figured that twice as much of one thing gives twice as much of the other. That works for prices, and for distance at a steady speed, so you passed the factor along unchanged.",
    why: [
      "Blue light has only about one and a half times the frequency of red. If scattering grew evenly with frequency, the sky would hold blue and red in a ratio of about 3 to 2, and it would look nearly white. The real ratio is about 5 to 1.",
      "Or hold a page under a lamp and move it twice as far away. The light now covers an area twice as wide and twice as high, so the page gets a quarter of the light instead of half.",
    ],
    fix: "Find the power in the rule first, then use your factor that many times.",
    always: "Before you pass a factor along, ask which power it goes with.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Used the wrong power",
    thinking: "You knew there was a power in the rule, but a different one came out: a square for a fourth power, a root too many or too few, a half or a ten where e belongs, or just \"4 times\". This lesson uses all of them side by side, so they're easy to mix up.",
    why: [
      "Build it up from the start. A charge that swings twice as often over the same distance moves twice as fast, and it has half the time to turn around. So its acceleration is 4 times as large, and the light goes as the square of that: 4 × 4 = 16.",
      "A charge that swings twice as far, just as often, only moves twice as fast. Its acceleration doubles, and the light goes up 2 × 2 = 4 times. So frequency counts four times over, and distance only twice.",
    ],
    fix: "Find the factor for the acceleration or the wave height first, then square it once to get the light. When light fades away, the number is always e, which means 0.37 is left each time.",
    always: "Frequency goes to the fourth power. Distance, charge and wave height get squared.",
  },
  {
    id: "field-for-brightness", habit: "names", name: "Mixed up the field and its energy",
    thinking: "We talk about a strong field and about strong light, and when one grows, so does the other. So they sound like the same thing, and it's easy to give one when the other was asked for, or to leave out the square between them.",
    why: [
      "Let two equal waves meet in step, and the field there is twice as large. But the energy arriving at that spot is 4 times as much, which you can check with two radio masts.",
      "A playground swing does the same thing: pull it back twice as far, and it holds 4 times the energy. Light is a swinging field, and your eye, a sunburn and a solar panel all respond to its energy.",
    ],
    fix: "Work with fields first, then square at the end. Brightness, power and radiation resistance all go as the square of the field.",
    always: "Field first, then square it to get the energy.",
  },
  {
    id: "runs-out", habit: "everyday", name: "Thought light runs out",
    thinking: "A lamp far away looks dim, and from very far away you can't see it at all. So it seems like light gets used up as it travels, the way a rolling ball slows to a stop.",
    why: [
      "Telescopes catch light from galaxies that has been traveling for billions of years. Nothing took it away in all that time, because empty space has nothing in it that could.",
      "Light gets dim because it spreads out. Twice as far away, the same light covers four times the area, but the whole sphere still gets the same total power. And when light does leave a beam, it goes somewhere: it gets turned aside, or it warms something up.",
    ],
    fix: "Keep two questions apart: how much reaches one square meter, and how much there is in total. If some is missing, ask where it went.",
    always: "Light never gets tired, so ask where it went.",
  },
  {
    id: "along-the-shake", habit: "direction", name: "Looked along the shaking",
    thinking: "A ball goes the way you throw it, and a loudspeaker is loudest in front, where its cone moves toward you. So it seems natural that a charge would send its light along the line it moves on.",
    why: [
      "Have a friend move a glowing stick up and down in the dark. From the side you see a long bright line. But lie on the floor right under it, and the same motion shrinks to a point that stands still.",
      "The field that reaches you copies only the motion you see as sideways. From the side that's all of it, and from straight above or below it's nothing. Sound is different, because there the air itself gets pushed toward you.",
    ],
    fix: "Imagine you're standing where the viewer is, and ask how far the charge seems to move sideways from there.",
    always: "Look from where the viewer is. Only sideways motion sends light there.",
  },
  {
    id: "wave-or-frequency", habit: "names", name: "Mixed up long waves and fast ones",
    thinking: "A longer wave seems bigger, and bigger things seem to do more, like shine more or get scattered more. But a longer wave means slower shaking, and slow shaking does less.",
    why: [
      "Picture long trucks and small cars, each kind lined up bumper to bumper and moving at the same speed. Fewer trucks pass you in a minute, because each one is longer. All light travels at one speed too, so twice the wavelength means half as many waves per second.",
      "And you can check it by looking up. If long waves were scattered most, the sky would be red and the setting Sun would be blue.",
    ],
    fix: "Turn the wavelength into a frequency in your head first. Longer means slower shaking, and that means less scattering.",
    always: "Longer wave, slower shaking, less scattering.",
  },
  {
    id: "lamps-just-add", habit: "adding", name: "Only counted the atoms",
    thinking: "Each atom gives its share of light, so the total should be the number of atoms times one share. That's exactly right for the lamps in your room, because their waves have nothing to do with each other.",
    why: [
      "Two waves of height 1 that arrive in step make a wave of height 2, with a brightness of 4. Two that arrive half a cycle apart make nothing at all. There are two sources both times.",
      "Or look at a cloud. All its water was there before, as vapor in perfectly clear air. Nobody added a single molecule, and now it's bright. So the number can't decide it alone; it also matters how the molecules are placed.",
    ],
    fix: "First ask whether the waves stay in step. If they do, add their heights and then square. If they arrive at random, add the brightnesses.",
    always: "Before you add, ask: in step, or at random?",
  },
  {
    id: "always-in-step", habit: "adding", name: "Put everything in step",
    thinking: "Things that work together do more than things that work alone, so you let all the waves add up. In a tiny clump, or straight ahead in a beam, that's really what happens.",
    why: [
      "Shine a laser pointer through a thick piece of clear glass. The same beam shakes all its atoms, and still you see hardly anything from the side. Waves that are in step in one direction are out of step in another, because half a wave farther along there's an atom that cancels the first.",
      "And the atoms in a lamp aren't in step at all, because each one starts its flash at a random moment. Two waves help each other as often as they cancel, so on average you gain nothing.",
    ],
    fix: "Stand where the viewer is and ask whether the waves arrive there together. From a clump smaller than a wave they do. From the side of a large, even piece they don't, and from separate atoms it's random.",
    always: "In step for whom? Check it from where the viewer is.",
  },
  {
    id: "colored-things", habit: "cause", name: "Looked for something colored",
    thinking: "Color usually comes from colored things, like paint, dye, or a red wall that throws red light on your hand. So it seems like something blue, white or red must be giving the light its color, or taking a color away.",
    why: [
      "Stir a few drops of milk into a glass of water and shine a white lamp through it in the dark. From the side it looks bluish, and the lamp seen through it looks orange. Nothing in the glass is blue or orange. Both colors were in the white light all along.",
      "Or crush a clear ice cube, and you get something white without adding anything white. The many small faces turn the light aside, and they do it to every color alike.",
    ],
    fix: "Start with white light and ask what happens to it here. Which part gets turned aside, and which part keeps going?",
    always: "White light holds every color, so ask which part gets turned aside.",
  },
  {
    id: "trusted-the-eye", habit: "everyday", name: "Trusted your eyes too far",
    thinking: "Seeing feels like looking through a window at what's really there. If you don't see something, it seems not to be there, and the one color you do see seems to be all the light there is.",
    why: [
      "A rainbow is made of nothing but sunlight, and it ends in violet. So violet is in there, even though nobody calls the Sun violet. Hold a CD under the blue sky, away from the Sun, and you'll find every color in it, from violet to red.",
      "Your eye only reports light that goes into it, so a beam passing by stays dark until something turns part of it toward you. And it blends all the colors that arrive into a single one, in which violet counts for very little.",
    ],
    fix: "Ask two things: which light actually gets into the eye, and how well does the eye see each part of it?",
    always: "Not seeing it doesn't mean it isn't there.",
  },
  {
    id: "sky-or-beam", habit: "names", name: "Mixed up the sky and the beam",
    thinking: "The blue sky and the red evening Sun are both sunlight that went through the same air. So it seems like a color that's strong in one should be strong in the other too.",
    why: [
      "Let's count. Send 100 blue rays and 100 red ones into the air, and let it turn aside 80 of the blue and 27 of the red. The sky gets 80 blue and 27 red, and the beam that's left has 20 blue and 73 red.",
      "So each one has what the other is missing. While you watch a red sunset, people farther west have a blue sky overhead, lit by the blue that's missing from your Sun.",
    ],
    fix: "First decide which light reaches the eye: the part that got turned aside, or the part still left in the beam.",
    always: "Turned aside or left over? Each has what the other is missing.",
  },
  {
    id: "lost-units", habit: "units", name: "Lost a unit along the way",
    thinking: "Your method was right, so the work felt finished. But the numbers here run from billionths of a second to many kilometers, and somewhere a power of ten, or the step from cycles to radians, slipped away.",
    why: [
      "Compare your result with something you know. Light goes 30 cm in a billionth of a second, so a flash that lasts ten of them is about 3 m long. It can't reach to the Moon, and it can't be as thin as a hair.",
      "One cycle is 2π radians, a little more than 6, so if you count one and write down the other, you're off by that much. Mix up meters and kilometers, and you're off by 1,000.",
    ],
    fix: "Write the unit after every number. Turn everything into meters and seconds first, and switch to the unit you were asked for only at the end.",
    always: "Carry the unit through every line, and convert at the end.",
  },
  {
    id: "upside-down", habit: "sums", name: "Flipped the fraction",
    thinking: "You had the right numbers, and then divided the wrong way around, or multiplied where you should have divided. That happens easily when there are this many powers of ten around.",
    why: [
      "Try an extreme case. Twice as many molecules have to stop the light sooner, so the distance should get shorter. If your formula makes it longer, it's upside down.",
      "It works for time too. An atom that shines longer has to send out a longer train of waves. If yours gets shorter, something in the bottom of the fraction belongs on top.",
    ],
    fix: "Before you trust a fraction, say it in words: does more of this give more of that, or less?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "all-gone", habit: "scaling", name: "Took away the same amount each time",
    thinking: "If 1 km of air takes a tenth of the light, it seems like 10 km should take all of it. Money works that way: spend 10 dollars ten times, and your 100 dollars are gone.",
    why: [
      "Each kilometer takes a tenth of what reaches it, and that keeps getting smaller. From 100 parts you have 90 left, then 81, then 73. It gets less and less, but there's always some left.",
      "You can see it on any clear evening. When the Sun is at the horizon, its light has crossed the equivalent of about 300 km of air as dense as down here, which is more than the typical distance even for red. If the light ended there, you could never watch a sunset.",
    ],
    fix: "Count how many typical distances the light travels, and multiply by 0.37 for each one. Never subtract.",
    always: "It's the same fraction each time, not the same amount, so multiply.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left out one part",
    thinking: "More than one thing matters here, and you followed the one that stands out. The other is easy to miss, because it comes later in the text or hides in a small factor.",
    why: [
      "Let a charge swing twice as often, but only half as far. The first change alone gives 16 times the light, and the second alone leaves a quarter, so together they make 4 times. Forget either one and you're far off.",
      "Or take all the light from an antenna. Right above it you get nothing. So if you multiply the strength beside it by the whole sphere, you've counted light that was never sent. Only two thirds of it is real.",
    ],
    fix: "List everything that's different and everything that's in the rule. Give each one its own factor, then multiply them all.",
    always: "Count the changes, then count your factors. They should match.",
  },
  {
    id: "next-door", habit: "reading", name: "True, but not what was asked",
    thinking: "What you gave is true, so it feels like the answer. But it answers a different question: it's a number from the middle of the calculation, a comparison with something else, or a fact that doesn't settle anything here.",
    why: [
      "Ten atoms in step are 100 times as bright as one atom, and 10 times as bright as ten atoms at random. Both are true, but only the second tells you what you gain by putting them in step.",
      "It's the same with facts. \"The air in a room looks clear\" is true if air is a very thin ink, and it's also true if air scatters light. A fact that fits both stories can't tell you which one is right.",
    ],
    fix: "Read the last sentence again. Compared with what? In which unit? And would this fact be any different if the other story were true?",
    always: "Ask: compared with what, and in which unit?",
  },
];

const DEG = Math.PI / 180;
/** The classical radius of the electron, as the lesson uses it. */
const R0 = 2.8e-15;

/**
 * The power that a swinging charge sends out, added up over the rings of a sphere and over the moments of one swing.
 * The acceleration comes from the positions alone, so nothing here knows of a fourth power or of two thirds.
 */
function sent(q: number, x0: number, w: number): number {
  const r = 1000, h = 1e-3 / w, at = (t: number) => x0 * Math.cos(w * t);
  let sum = 0;
  for (let i = 0; i < 40; i++) {
    const t = ((i + 0.5) * 2 * Math.PI) / (40 * w), a = (at(t + h) - 2 * at(t) + at(t - h)) / (h * h);
    for (let j = 0; j < 40; j++) {
      const angle = ((j + 0.5) * Math.PI) / 40, field = (q * a * Math.sin(angle)) / (4 * Math.PI * EPSILON * LIGHT ** 2 * r);
      sum += (EPSILON * LIGHT * field * field * 2 * Math.PI * r * r * Math.sin(angle) * (Math.PI / 40)) / 40;
    }
  }
  return sum;
}
/** Radians a second for light of so many nanometers. */
const pace = (nm: number) => (2 * Math.PI * LIGHT) / (nm * 1e-9);
/** The target of an electron on a spring: let light shake it, add up what it sends out, and divide by what falls on a square meter. */
function target(w: number, w0: number): number {
  const field = 1000, push = (CHARGE * field) / ELECTRON;
  // At the turning point the light and the spring together must give the acceleration −w² x.
  const x0 = push / (w0 * w0 - w * w);
  return sent(CHARGE, x0, w) / (0.5 * EPSILON * LIGHT * field * field);
}
/** How long the energy of a swinging electron takes to fall to 37 percent, leaking away in small steps. In billionths of a second. */
function fading(nm: number): number {
  const w = pace(nm), x = 1e-12, rate = sent(CHARGE, x, w) / (0.5 * ELECTRON * w * w * x * x), dt = 0.001 / rate;
  let e = 1, t = 0;
  while (e > 1 / Math.E) { e -= e * rate * dt; t += dt; }
  return t * 1e9;
}
/** The share of the motion that you see as sideways, squared: the arrow of the shaking less its part along your line of sight. */
function seenSquared(degrees: number): number {
  const n = [Math.sin(degrees * DEG), Math.cos(degrees * DEG)], along = n[1];
  return (0 - along * n[0]) ** 2 + (1 - along * n[1]) ** 2;
}
/** Adds waves one after another, each with every possible delay, and takes the average brightness. */
function byChance(heights: number[]): number {
  let bright = 0;
  for (const h of heights) { let sum = 0; for (let k = 0; k < 12; k++) sum += (Math.sqrt(bright) + h * Math.cos((k * Math.PI) / 6)) ** 2 + (h * Math.sin((k * Math.PI) / 6)) ** 2; bright = sum / 12; }
  return bright;
}
const ones = (n: number): number[] => Array.from({ length: n }, () => 1);
/** Lays waves that arrive together on top of each other, and squares the height. */
const together = (heights: number[]): number => { let height = 0; for (const h of heights) height += h; return height * height; };
/** What is left of a beam after a way of so many typical distances, layer by layer. */
function throughLayers(distances: number): number { let left = 1; for (let i = 0; i < 2000; i++) left *= 1 - distances / 2000; return left; }
const times = (k: number): string => `${num(k)} times`;
/** Three digits that count, and four for a number above a thousand, so that a sum comes out as it is written. */
const show = (x: number): string => num(x, Math.abs(x) >= 1000 ? 4 : 3);
/** A number with a power of ten needs brackets below a line. */
const brackets = (written: string): string => (written.includes(" × ") ? `(${written})` : written);

const ideas: Idea[] = [
  {
    id: "shaking-shines", name: "How much light a shaking charge gives off",
    spot: "Something shakes faster, farther, or with more charge or current, and you have to find the light, the power or the radiation resistance.",
    teach: [
      "Hold one end of a long rope. If you move your hand up and down slowly, the rope near you just follows along. But jerk it, and a kink races off to the far end. What sends something away isn't how fast your hand moves, but how suddenly its motion changes. For a charge, that's the acceleration.",
      "Let a charge swing twice as often over the same distance. It moves twice as fast, and it also has to turn around in half the time, so its acceleration is 4 times as large. The field follows the acceleration, and the energy goes as the square of the field: 4 × 4 = 16.",
      "Now let it swing twice as far, just as often. It only moves twice as fast, so the acceleration and the field double, and you get 2 × 2 = 4 times the light. Twice the charge does the same, and so does twice the current or twice the length of wire.",
      "To go backward, take roots. If you want 81 times the light and can only change the frequency, the acceleration has to be √81 = 9 times as large, so the frequency has to be √9 = 3 times as high.",
    ],
    see: {
      demo: { plot: "shmrates" },
      guess: "At ω = 1 the greatest acceleration is the same number as the greatest distance. Now set ω to 1.5. Will the greatest acceleration be 1.5 times as large? And if this were a charge, how much more light would it give off?",
      saw: "The greatest acceleration goes up to 2.25, which is 1.5 × 1.5, even though the swing is just as wide. The light goes as the square of that, and 2.25 × 2.25 is about 5. So swinging half again as fast gives five times the light.",
    },
    plan: [
      "List what changes: how often it swings, how far, how much charge or current, how long the wire is.",
      "Find the factor for the field. The frequency counts twice and everything else once. (With a current, the frequency counts only once too, because a current is already charge times speed.)",
      "Square that factor, and you have the light, the power or the resistance.",
      "Going backward, take the root to get the field first. If only the frequency of a swing changed, take the root again.",
    ],
    say: {
      ask: "Why does a charge that shakes twice as often give off 16 times as much light, and not just twice as much?",
      points: ["It moves twice as fast", "It also has half the time to turn around, so its acceleration is 4 times as large", "The field it makes follows the acceleration", "The energy goes as the square of the field, 4 × 4 = 16"],
      model: "If it goes back and forth twice as often over the same distance, it has to move twice as fast, and it has only half the time to turn that speed around. Together that makes its acceleration four times as large, so the field it sends out is four times as strong. But the energy in light goes as the square of the field, and four times four is sixteen.",
    },
    step: "Faster shaking, far more light",
    before: { lesson: "harmonic-oscillator", what: "why the greatest acceleration of a swing is ω² times its size" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.pick(["often", "often", "far", "charge", "current"] as const), k = kind === "charge" ? r.pick([2, 3, 4, 5, 6, 8]) : r.pick([1.2, 1.3, 1.5, 1.6, 2, 2.5, 3, 4, 5, 6, 10]), power = kind === "often" ? 4 : 2, F = k ** power;
        const story = {
          often: r.pick([`Two ions are held in two traps and swing equally far. One of them swings ${times(k)} as often as the other. How many times as much light does it give off?`, `Magnets shake an electron in a beam. Then they shake it ${times(k)} as often, just as far to each side. How many times as much light does it give off now?`, `In two antennas the electrons swing over the same distance, but in the first one they swing ${times(k)} as often. How many times as much power does the first antenna send out?`]),
          far: r.pick([`An ion swinging in a trap gives off light. A push makes it swing ${times(k)} as far to each side, just as often as before. How many times as much light does it give off now?`, `Strong light makes the electrons in an atom swing ${times(k)} as far as weak light of the same color does. How many times as much light do they give off?`]),
          charge: r.pick([`Two charged specks of dust swing equally far and equally often. One carries ${times(k)} the charge of the other. How many times as much power does it send out?`, `Two ions swing side by side, equally far and equally often. One carries ${times(k)} the charge of the other. How many times as much light does it give off?`]),
          current: r.pick([`A radio station raises the current in its antenna to ${times(k)} its old size, at the same frequency. How many times as much power goes out?`, `The current in a small radio antenna is made ${times(k)} as large, while the frequency stays the same. How many times as much power goes out?`]),
        }[kind];
        const fast = kind === "often", what = { far: "distance", charge: "charge", current: "current", often: "frequency" }[kind];
        return {
          question: story,
          right: { value: F, why: fast ? `The acceleration goes as the square of the frequency, and the light as the square of that. So use ${num(k)} as a factor four times, which gives ${num(F)}.` : `${capital(times(k))} the ${what} gives ${times(k)} the field, and the energy goes as its square: ${num(k)} × ${num(k)} = ${num(F)}.` },
          wrong: fast ? [
            { value: k * k, why: `${num(k * k)} is the factor for the acceleration, and for the field. The light goes as the square of that.`, mistake: "wrong-power", work: [`${num(k)} × ${num(k)} = ${num(k * k)}`] },
            { value: k, why: "You let the light grow evenly with the frequency, but it grows as the fourth power.", mistake: "grows-evenly", work: [`${times(k)} as often, ${times(k)} the light`] },
            { value: 4 * k, why: `You multiplied by 4, but the 4 is a power. It means you use ${num(k)} as a factor four times.`, mistake: "wrong-power", work: [`4 × ${num(k)} = ${num(4 * k)}`] },
          ] : [
            { value: k, why: `${num(k)} is the factor for the field, and the energy goes as its square.`, mistake: "field-for-brightness", work: [`${times(k)} the ${what}, ${times(k)} the power`] },
            { value: k ** 4, why: `The fourth power belongs to the frequency, and the frequency hasn't changed. The ${what} only gets squared.`, mistake: "wrong-power", work: [`${num(k)}⁴ = ${num(k ** 4)}`] },
            { value: 2 * k, why: `You doubled the factor. Squaring means ${num(k)} times itself.`, mistake: "wrong-power", work: [`2 × ${num(k)} = ${num(2 * k)}`] },
          ],
          typed: { unit: "times", hint: fast ? "Find the factor for the acceleration first, then square it." : `The field goes as the ${what}. What about the energy?` },
          solution: fast ? [`It swings ${times(k)} as often over the same distance, so its acceleration is ${num(k)} × ${num(k)} = ${num(k * k)} times as large.`, `The field follows the acceleration, and the energy goes as the square of the field, so we square that.`, `${num(k * k)} × ${num(k * k)} = ${num(F)} times.`] : [`The frequency is the same, so ${times(k)} the ${what} gives ${times(k)} the field.`, `The energy goes as the square of the field, so we get ${num(k)} × ${num(k)} = ${num(F)} times.`],
          sense: fast ? `Even a small gain in frequency counts four times over. That's why air treats blue light so differently from red.` : `It has to be more than ${times(k)}, because the energy grows faster than the field. But it's nothing like the fourth power you get from the frequency.`,
          proof: () => sent(kind === "charge" || kind === "current" ? k : 1, kind === "far" ? k : 1, fast ? k : 1) / sent(1, 1, 1),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const f1 = r.pick([20, 30, 40, 50, 60, 80, 100, 150, 200]), k = r.pick([1.25, 1.5, 1.75, 2.25, 2.5, 3, 3.5]), f2 = f1 * k, F = k ** 4, who = r.pick(PEOPLE);
          return {
            question: `${who} makes the electrons in a test antenna swing ${num(f1)} million times a second, and then ${num(f2)} million times a second, just as far both times. How many times as much power goes out the second time?`,
            right: { value: F, why: `${num(f2)}/${num(f1)} = ${num(k)}, and the power goes as the fourth power of the frequency: ${num(k)}⁴ = ${num(F)}.` },
            wrong: [
              { value: k * k, why: `${num(k * k)} is the factor for the acceleration. The power goes as the square of that.`, mistake: "wrong-power", work: [`${num(k)}² = ${num(k * k)}`] },
              { value: k, why: "That's how many times the frequency has grown. The power grows much faster.", mistake: "grows-evenly", work: [`${num(f2)}/${num(f1)} = ${num(k)}`] },
              { value: 4 * k, why: `The 4 is a power, not a factor. Square ${num(k)}, then square the result.`, mistake: "wrong-power", work: [`4 × ${num(k)} = ${num(4 * k)}`] },
            ],
            typed: { unit: "times", hint: "How many times as high is the frequency now? Square that, and square it again." },
            solution: [`The frequency is ${num(f2)}/${num(f1)} = ${num(k)} times as high.`, `The swing is just as wide, so the acceleration is ${num(k)}² = ${num(k * k, 4)} times as large.`, `The power goes as the square of the acceleration: ${num(k * k, 4)}² = ${num(F)} times.`],
            sense: `The electrons don't have to swing any farther for this. They just have to do it ${times(k)} as often.`,
            proof: () => sent(1, 1, f2) / sent(1, 1, f1),
          };
        }
        if (kind === 1) {
          const F = r.pick([2, 3, 5, 10, 16, 20, 30, 50, 81, 100, 200, 256, 500, 625, 1000]), k = F ** 0.25;
          const story = r.pick([`An electron is shaken back and forth over the same small distance. How many times as often does it have to shake to give off ${times(F)} as much light?`, `You want an ion in a trap to give off ${times(F)} as much light, but it can't swing any farther. How many times as often does it have to swing?`, `Two charges swing equally far, and one gives off ${times(F)} as much light as the other. How many times as often does it swing?`]);
          return {
            question: story,
            right: { value: k, why: `The light goes as the fourth power of the frequency, so take the root of ${num(F)}, and then the root of that: ${num(k)}.` },
            wrong: [
              { value: Math.sqrt(F), why: `The root of ${num(F)} is the factor for the acceleration. That goes as the square of the frequency, so take the root once more.`, mistake: "wrong-power", work: [`√${num(F)} = ${num(Math.sqrt(F))}`] },
              { value: F, why: "You let the frequency grow as much as the light. A far smaller increase is enough.", mistake: "grows-evenly", work: [`${times(F)} the light, ${times(F)} the frequency`] },
              { value: F / 4, why: "You divided by 4, but the 4 is a power, so you need roots to undo it.", mistake: "wrong-power", work: [`${num(F)}/4 = ${num(F / 4)}`] },
            ],
            typed: { unit: "times", hint: "Which number, used as a factor four times, gives this? Take a root twice." },
            solution: [`The light goes as the square of the acceleration, so the acceleration has to be √${num(F)} = ${num(Math.sqrt(F), 4)} times as large.`, "When the swing stays the same width, the acceleration goes as the square of the frequency.", `So the frequency has to be √${num(Math.sqrt(F), 4)} = ${num(k)} times as high.`],
            sense: `Check it forward: ${num(k)} × ${num(k)} × ${num(k)} × ${num(k)} gets you back to about ${num(F)}.`,
            proof: () => solve((q) => sent(1, 1, q) / sent(1, 1, 1) - F, 0.5, 10),
          };
        }
        // Hand-held and on a car it is a few watts, for a radio amateur some hundred, for a station many thousand.
        const [rod, R, most] = r.pick([["The antenna of a small transmitter, half a wave long,", 73, 1], ["An upright rod a quarter of a wave long, on the metal roof of a van,", 36.5, 2], ["The antenna of a radio amateur, half a wave long,", 73, 5], ["The antenna of a ship, half a wave long,", 73, 6], ["The antenna of a radio station, half a wave long,", 73, 40], ["The mast of a radio station, a quarter of a wave high, standing on the ground,", 36.5, 40]] as const);
        const amps = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]), P = 0.5 * amps * amps * R;
        if (amps > most || (most > 6 && amps < 3)) return null;
        return {
          question: `${rod} has a radiation resistance of ${R} ohms. The current in it swings back and forth, and at its greatest it is ${num(amps)} A. How much power goes out as radio waves, on average?`,
          right: { value: P, why: `The average power is ½ I₀² R: ½ × ${num(amps)}² × ${R} = ${num(P, 4)} watts.` },
          wrong: [
            { value: 2 * P, why: "That's the power at the moment when the current is greatest. The current swings, and the average of its square is half the greatest square.", mistake: "one-part-only", work: [`${num(amps)}² × ${R} = ${num(2 * P, 4)} W`] },
            { value: 0.5 * amps * R, why: "You didn't square the current. A larger current needs a larger voltage too, so it counts twice.", mistake: "field-for-brightness", work: [`½ × ${num(amps)} × ${R} = ${num(0.5 * amps * R)}`] },
            { value: amps * R, why: "Current times resistance is the voltage. To get the power, multiply by the current again, and then take the average.", mistake: "next-door", work: [`${num(amps)} × ${R} = ${num(amps * R)} volts`] },
          ],
          typed: { unit: "W", hint: "Power is I² R. Since the current swings, what's the average of its square?" },
          solution: ["The power in a resistor is I² R, and an antenna acts like a resistor, except that the power leaves as waves instead of heat.", `At its greatest, the current squared is ${num(amps)}² = ${num(amps * amps)}. On average the square is half of that, ${num((amps * amps) / 2)}.`, `${num((amps * amps) / 2)} × ${R} = ${num(P, 4)} W.`],
          sense: P < 10 ? "That's like a walkie-talkie, which sends out a few watts at most." : P < 1500 ? "That's like the light bulbs or the kettle in your home, and it's enough for a radio amateur to be heard in other countries." : "Big stations send out thousands or tens of thousands of watts, so this fits.",
          // Another way: the energy that voltage times current hands over, moment by moment, through one cycle.
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) { const now = amps * Math.cos((2 * Math.PI * i) / 1000); sum += now * (R * now); } return sum / 1000; },
        };
      }
      if (r.chance(0.4)) {
        const often = r.pick([1.5, 2, 3, 4]), far = r.pick([2, 3, 4, 5, 6]), F = often ** 4 / far ** 2, share = { 2: "half", 3: "a third", 4: "a quarter", 5: "a fifth", 6: "a sixth" }[far], thing = r.pick(["An ion in a trap", "An electron between two plates", "An electron in an atom"]);
        if (r.chance(0.5)) return often ** 2 === far ? null : {
          question: `${thing} swings and gives off light. Now it's made to swing ${times(often)} as often, but only ${share} as far. How many times as much light does it give off as before?`,
          right: { value: F, why: `The frequency alone gives ${num(often)}⁴ = ${num(often ** 4)}. The smaller swing divides that by ${far}² = ${far * far}, which leaves ${num(F)}.` },
          wrong: [
            { value: often ** 4, why: `That would be right if it swung just as far as before, but it only swings ${share} as far.`, mistake: "one-part-only", work: [`${num(often)}⁴ = ${num(often ** 4)}`] },
            { value: often ** 4 / far, why: `The width of the swing gets squared too, so divide by ${far * far}, not by ${far}.`, mistake: "field-for-brightness", work: [`${num(often ** 4)}/${far} = ${num(often ** 4 / far)}`] },
            { value: (often / far) ** 2, why: "You squared both. But the frequency goes to the fourth power, because it's already squared in the acceleration.", mistake: "wrong-power", work: [`(${num(often)}/${far})² = ${num((often / far) ** 2)}`] },
            { value: often / far, why: "You let the light grow evenly with both. It goes as the fourth power of the frequency and the square of the width.", mistake: "grows-evenly", work: [`${num(often)}/${far} = ${num(often / far)}`] },
          ],
          typed: { unit: "times", hint: "Find the factor for the acceleration first. The frequency goes in twice and the width once. Then square it." },
          solution: [`The acceleration goes as the frequency squared times the width: ${num(often)}² / ${far} = ${num(often ** 2 / far)} times as large.`, "The light goes as the square of the acceleration, so we square that.", `That makes ${num(often)}⁴ / ${far}² = ${num(often ** 4)}/${far * far} = ${num(F)} times as much.`],
          sense: F > 1 ? "It's still more than before, even though the swing is smaller, because frequency counts for more than width." : "It's less than before, because here the smaller swing costs more than the faster shaking gains.",
          proof: () => sent(1, 1 / far, often) / sent(1, 1, 1),
        };
        const slower = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 10]);
        return {
          question: `${thing} swings and gives off light. Then it's slowed down, so one swing takes as long as ${num(slower)} swings did before. How many times as far does it have to swing to give off just as much light?`,
          right: { value: slower ** 2, why: `The light stays the same if the acceleration does. That goes as the square of the frequency, so the width has to make up for ${num(slower)}² = ${num(slower ** 2)}.` },
          wrong: [
            { value: slower, why: "That keeps the speed the same, but not the acceleration. It also has more time to turn around now.", mistake: "grows-evenly", work: [`${times(slower)} slower, ${times(slower)} as far`] },
            { value: slower ** 4, why: `${num(slower ** 4)} is the factor by which the light drops. The width gets squared in the light, so the root of that is enough.`, mistake: "wrong-power", work: [`${num(slower)}⁴ = ${num(slower ** 4)}`] },
            { value: Math.sqrt(slower), why: "The powers got swapped. The frequency goes to the fourth power and the width only to the second, so the width has to change more.", mistake: "upside-down", work: [`√${num(slower)} = ${num(Math.sqrt(slower))}`] },
          ],
          typed: { unit: "times", hint: "What has to stay the same if the light does? How does it depend on the frequency, and on the width?" },
          solution: ["The light goes as the square of the acceleration, so the acceleration has to stay the same.", `The acceleration goes as the square of the frequency. One swing takes ${times(slower)} as long, so that alone makes the acceleration ${times(slower ** 2)} smaller.`, `The acceleration grows evenly with the width, so the swing has to be ${times(slower ** 2)} as wide.`],
          sense: "This is why an antenna for long radio waves needs so much more current, or a much longer rod, than one for short waves.",
          proof: () => solve((x) => sent(1, x, 1 / slower) / sent(1, 1, 1) - 1, 0.5, 200),
        };
      }
      const wave = r.pick([10, 15, 20, 30, 40, 60, 100, 150, 200, 300, 400, 500]), share = r.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05, 0.06, 0.08, 0.1]), long = wave * share, R = 80 * (Math.PI * share) ** 2, askPower = r.chance(0.5), amps = r.pick([2, 4, 5, 10, 20]), P = 0.5 * amps * amps * R;
      const scale = askPower ? 0.5 * amps * amps : 1, unit = askPower ? "W" : "ohms", last = (x: number) => (askPower ? [`½ × ${amps}² × ${num(x, 4)} = ${show(x * scale)} W`] : []);
      if (long < 0.2 || long > 25) return null;
      const place = r.pick(long < 1.5 ? ["on a car", "on a truck", "on a small boat", "on the roof of a house"] : long < 5 ? ["on the roof of a house", "in a tent camp", "on a fishing boat", "on a lighthouse"] : ["on a large ship", "at a coast station", "at an airfield"]);
      return {
        question: `A short rod ${place} sends out radio waves ${num(wave)} m long. It acts like a full current along ${num(long)} m. A half-wave rod acts like a full current along λ/π, and its resistance comes out as 80 ohms. ${askPower ? `How much power does the short rod send out, on average, when its current swings with a greatest value of ${amps} A?` : "How large is the radiation resistance of the short rod?"}`,
        right: { value: R * scale, why: `λ/π is ${num(wave / Math.PI, 4)} m. The short rod has ${num(long)}/${num(wave / Math.PI, 4)} = ${num(Math.PI * share, 4)} of that length, and the resistance goes as the square: 80 × ${num(Math.PI * share, 4)}² = ${num(R)} ohms.${askPower ? ` Then ½ I₀² R gives ${show(P)} W.` : ""}` },
        wrong: [
          { value: 80 * Math.PI * share * scale, why: "The fraction of the length is also the fraction of the field. Power and resistance go as its square.", mistake: "field-for-brightness", work: [`80 × ${num(Math.PI * share, 4)} = ${num(80 * Math.PI * share)} ohms`, ...last(80 * Math.PI * share)] },
          { value: 80 * share ** 2 * scale, why: `You compared the rod with the whole wave of ${num(wave)} m. But the 80 ohms belong to a length of λ/π, which is ${num(wave / Math.PI)} m.`, mistake: "one-part-only", work: [`${num(long)}/${num(wave)} = ${num(share)}`, `80 × ${num(share)}² = ${num(80 * share ** 2)} ohms`, ...last(80 * share ** 2)] },
          { value: askPower ? 2 * P : 80 / (Math.PI * share) ** 2, why: askPower ? "That's I₀² R, the power at the greatest current. The average is half of it." : "That's upside down. A shorter rod sends out less, so its radiation resistance is smaller, not larger.", mistake: askPower ? "one-part-only" : "upside-down", work: askPower ? [`${amps}² × ${num(R, 4)} = ${show(2 * P)} W`] : [`80/${num(Math.PI * share, 4)}² = ${show(80 / (Math.PI * share) ** 2)} ohms`] },
        ],
        typed: { unit, hint: "What fraction of λ/π does this rod act like? The field goes as that fraction. What about the resistance?" },
        solution: [
          `The 80 ohms belong to a full current along λ/π = ${num(wave)}/3.1416 = ${num(wave / Math.PI, 4)} m.`,
          `The short rod acts like ${num(long)} m, which is ${num(long)}/${num(wave / Math.PI, 4)} = ${num(Math.PI * share, 4)} of that length.`,
          "At the same current the field goes as the length, and the power as the square of the field. So the resistance goes as the square of this fraction.",
          `80 × ${num(Math.PI * share, 4)}² = ${num(R, 4)} ohms.`,
          ...(askPower ? [`The average power is ½ I₀² R = ½ × ${amps}² × ${num(R, 4)} = ${show(P)} W.`] : []),
        ],
        sense: R < 0.7 ? "That's very little. The metal of the rod and its coil often have more resistance than this, and then most of the power just warms them." : "It's much less than the 73 ohms of a half-wave rod, as it should be for such a short one.",
        // Another way: let a charge of 1 swing so that it carries the same current times length, and add up what crosses a sphere.
        proof: () => { const w = (2 * Math.PI * LIGHT) / wave, current = 3; return ((2 * sent(1, (current * long) / w, w)) / current ** 2) * scale; },
      };
    },
  },
  {
    id: "where-it-goes", name: "Where the light goes",
    spot: "You have to find how strong the light is in one direction or at one distance, or how much goes out in all directions together.",
    teach: [
      "Have a friend swing a glowing stick up and down in the dark. From the side you see the whole length of the motion. Climb a ladder and look down at a slant, and the line gets shorter. Look from straight above, and it's only a point. The field a shaking charge sends you copies exactly what you see, which is only the sideways part of the motion.",
      "Let's call the angle between your line of sight and the line of shaking θ. At 90° you get all of the field, at 30° you get half, and at 0° nothing. That fraction is sin θ. The energy goes as the square, so you get all of it, a quarter, or nothing.",
      "Now move farther away. The field falls as 1/r, so the energy on each square meter falls as 1/r². None of the light is lost. It's just spread over a larger sphere, the way butter gets thinner on a bigger slice of bread.",
      "For the total, take a sphere, which has 4π r² square meters. If every square meter got as much as the best ones, level with the charge, you could just multiply by that. But the places above and below get less, and on average a square meter gets two thirds of the best.",
    ],
    see: {
      demo: { plot: "aerial" },
      guess: "The angle is measured from the rod, and at 90° you get everything. How much of the energy is left at 45°: more than half, half, or less? What about 30°? Move the slider and read off the energy.",
      saw: "At 45° the field is 0.71 and the energy is exactly half, 0.50. At 30° the field is half, but the energy is only a quarter. And at 0° there's nothing at all, because the rod sends no waves along its own line.",
    },
    plan: [
      "Mark the line of shaking and the angle θ between it and the line to the viewer.",
      "The fraction of the field is sin θ. Square it to get the energy.",
      "For distance, the field goes as 1/r and the energy on each square meter as 1/r².",
      "For the power in all directions, take 2/3 × the energy level with the charge × 4π r².",
    ],
    say: {
      ask: "An airplane flies right over a radio mast. Why does its radio go silent there, when it's closer than ever?",
      points: ["The charges in the mast move up and down", "The airplane is looking along that line", "From there the motion has no sideways part", "Only sideways motion sends a field to the viewer"],
      model: "The electrons in the mast run up and down. You only get a field from the part of the motion that looks sideways from where you are. From straight above, they just move toward you and away from you, and none of that is sideways. So nothing gets sent there, and being close doesn't help. Fly a bit to the side, and the signal comes back.",
    },
    step: "Not the same in all directions",
    before: { lesson: "electromagnetic-radiation", what: "why only the sideways part of the motion counts, and why the field falls as 1/r" },
    make: (r, level): Made | null => {
      const sin = (d: number) => Math.sin(d * DEG), cos = (d: number) => Math.cos(d * DEG);
      if (level === 1) {
        if (r.chance(0.5)) {
          const angle = 5 * r.int(2, 16), share = sin(angle) ** 2 * 100;
          const story = r.pick([
            `A radio mast stands upright. A drone and a car are equally far from it. The car is level with the mast, and the line from the mast to the drone makes an angle of ${angle}° with the mast.`,
            `A short antenna rod hangs upright under a balloon. A second balloon is level with it. A third one is just as far away, but the line to it makes an angle of ${angle}° with the rod.`,
            `An electron shakes up and down. One detector is level with it. A second one is just as far away, but the line to it makes an angle of ${angle}° with the line of shaking.`,
          ]), whom = story.startsWith("A radio") ? ["the drone", "the car"] : story.startsWith("A short") ? ["the third balloon", "the second"] : ["the second detector", "the first"];
          return {
            question: `${story} How much energy reaches each square meter at ${whom[0]}, as a percentage of what ${whom[1]} gets?`,
            right: { value: share, why: `From there you see the fraction sin ${angle}° = ${num(sin(angle))} of the motion as sideways. That's the field, and the energy goes as its square: ${num(share)} percent.` },
            wrong: [
              { value: sin(angle) * 100, why: `That's the fraction of the field. The energy goes as its square: ${num(sin(angle))} × ${num(sin(angle))}.`, mistake: "field-for-brightness", work: [`sin ${angle}° = ${num(sin(angle))}`] },
              { value: cos(angle) ** 2 * 100, why: "You took the cosine. That's the part of the motion along your line of sight, and it sends you nothing.", mistake: "along-the-shake", work: [`cos ${angle}° = ${num(cos(angle), 4)}`, `${num(cos(angle), 4)}² = ${num(cos(angle) ** 2)}`] },
              { value: (angle / 90) * 100, why: "The energy doesn't grow evenly with the angle. It goes as the square of the sine.", mistake: "grows-evenly", work: [`${angle}/90 = ${num(angle / 90)}`] },
            ],
            typed: { unit: "%", hint: `What fraction of the up and down motion looks sideways from there? Then square it.` },
            solution: [`Only motion that looks sideways from the viewer's place counts. At ${angle}° from the line of shaking, that fraction is sin ${angle}° = ${num(sin(angle), 4)}.`, `So the field is ${num(sin(angle), 4)} times as strong as level with it.`, `The energy goes as the square: ${num(sin(angle), 4)}² = ${num(share / 100)}, or ${num(share)} percent.`],
            sense: angle < 45 ? "This is closer to the line of shaking than to the best place, so less than half arrives. On the line itself you'd get nothing." : angle === 45 ? "Halfway between the best place and the dark one, you get exactly half the energy." : "This is closer to the best place, level with the charge, than to the line of shaking, so more than half arrives.",
            proof: () => 100 * seenSquared(angle),
          };
        }
        const near = r.pick([1, 2, 3, 4, 5, 8, 10, 20]), k = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 10]), field = r.chance(0.35), here = r.pick([12, 20, 30, 36, 45, 60, 80, 90, 120]), there = field ? here / k : here / k ** 2, unit = field ? "millivolts per meter" : "microwatts to each square meter", short = field ? "mV/m" : "µW/m²";
        return {
          question: `${field ? "The radio waves of a transmitter have" : "A transmitter delivers"} ${field ? "a field of " : ""}${here} ${unit} at a distance of ${near} km. ${field ? "How strong is the field" : "How much is it"} at ${num(near * k)} km, in the same direction?`,
          right: { value: there, why: field ? `The field goes as 1/r, so at ${times(k)} the distance it is ${here}/${num(k)} = ${num(there)} mV/m.` : `The energy on each square meter goes as 1/r², so at ${times(k)} the distance it is ${here}/${num(k * k)} = ${num(there)} µW/m².` },
          wrong: [
            field ? { value: here / k ** 2, why: "That's how the energy falls. The question asks for the field, which only falls as 1/r.", mistake: "field-for-brightness", work: [`${here}/${num(k)}² = ${num(here / k ** 2)}`] }
              : { value: here / k, why: "The field falls as 1/r. The energy goes as the square of the field, so it falls as 1/r².", mistake: "field-for-brightness", work: [`${here}/${num(k)} = ${num(here / k)}`] },
            { value: here, why: "It's the power through the whole sphere that stays the same. Each square meter gets less, because the sphere has grown.", mistake: "next-door", work: ["The power is the same at every distance."] },
            { value: field ? here * k : here * k * k, why: "It gets weaker with distance, not stronger.", mistake: "upside-down", work: [field ? `${here} × ${num(k)} = ${num(here * k)}` : `${here} × ${num(k * k)} = ${num(here * k * k)}`] },
          ],
          typed: { unit: short, hint: field ? "The field of a shaking charge goes as 1/r." : "Go twice as far, and the same light has to cover four times the area." },
          solution: [`${num(near * k)} km is ${times(k)} as far as ${near} km.`, field ? `The field goes as 1/r: ${here}/${num(k)} = ${num(there)} mV/m.` : `The same power now crosses a sphere with ${num(k)}² = ${num(k * k)} times the area.`, ...(field ? [] : [`So each square meter gets ${here}/${num(k * k)} = ${num(there)} µW.`])],
          sense: field ? "The energy would have dropped much more, by the square of this factor." : "Nothing gets lost on the way. The light is just spread thinner.",
          // Another way: keep the power through the whole sphere the same, and share it out over the square meters.
          proof: () => { const power = here ** (field ? 2 : 1) * 4 * Math.PI * near ** 2, each = power / (4 * Math.PI * (near * k) ** 2); return field ? Math.sqrt(each) : each; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const near = r.pick([1, 2, 3, 4, 5]), k = r.pick([1.5, 2, 2.5, 3, 4]), angle = 5 * r.int(3, 15), here = r.pick([5, 8, 10, 15, 20, 30, 40, 60, 80, 90, 120, 160, 200]), there = (here * sin(angle) ** 2) / k ** 2;
          // A small sender on a balloon or a drone has some tenths of a watt up to a few watts.
          const watts = (2 / 3) * 4 * Math.PI * (near * 1000) ** 2 * here * 1e-9;
          if (watts < 0.1 || watts > 6) return null;
          const [what, plane] = r.pick([["A weather balloon carries a short upright antenna", "a second balloon"], ["A drone carries a short upright antenna", "a second drone"], ["A small beacon with a short upright antenna stands on a rock in the sea", "an airplane"], ["A glider carries a short upright antenna", "a helicopter"]] as const);
          return {
            question: `${what}. Level with it, ${near} km away, each square meter gets ${here} nanowatts. How much does a square meter get at ${plane}, ${num(near * k)} km away, if the line to it makes an angle of ${angle}° with the antenna?`,
            right: { value: there, why: `The distance alone leaves ${here}/${num(k * k)} = ${num(here / k ** 2, 4)}. The direction leaves the fraction sin² ${angle}° = ${num(sin(angle) ** 2)} of that, which is ${num(there)} nW/m².` },
            wrong: [
              { value: here / k ** 2, why: `That only counts the distance. The shaking also looks shorter from there, because of the ${angle}°.`, mistake: "one-part-only", work: [`${here}/${num(k)}² = ${num(here / k ** 2)}`] },
              { value: here * sin(angle) ** 2, why: `That only counts the direction. ${plane.replace(/^an? /, "The ")} is also ${times(k)} as far away.`, mistake: "one-part-only", work: [`${here} × ${num(sin(angle) ** 2, 4)} = ${num(here * sin(angle) ** 2)}`] },
              { value: (here * sin(angle)) / k, why: "Those are the factors for the field. The energy goes as its square, so both have to be squared.", mistake: "field-for-brightness", work: [`${here} × ${num(sin(angle), 4)}/${num(k)} = ${num((here * sin(angle)) / k)}`] },
              { value: (here * cos(angle) ** 2) / k ** 2, why: "You took the cosine. That's the part of the motion along the line of sight, and it sends nothing.", mistake: "along-the-shake", work: [`cos² ${angle}° = ${num(cos(angle) ** 2, 4)}`, `${num(here / k ** 2, 4)} × ${num(cos(angle) ** 2, 4)} = ${num((here * cos(angle) ** 2) / k ** 2)}`] },
            ],
            typed: { unit: "nW/m²", hint: "Two things are different, the distance and the direction. Each has its own factor, and both get squared." },
            solution: [`First the distance: ${num(near * k)} km is ${times(k)} as far, so level with the antenna you'd have ${here}/${num(k)}² = ${num(here / k ** 2, 4)} nW left.`, `Then the direction: from there you see the fraction sin ${angle}° = ${num(sin(angle), 4)} of the shaking as sideways.`, `The energy goes as the square of that fraction: ${num(sin(angle) ** 2, 4)}.`, `${num(here / k ** 2, 4)} × ${num(sin(angle) ** 2, 4)} = ${num(there)} nW on each square meter.`],
            sense: `It has to be less than the ${num(here / k ** 2)} nW you'd get at the same distance level with the antenna.`,
            proof: () => (here * seenSquared(angle) * near ** 2) / (near * k) ** 2,
          };
        }
        const p = r.pick([5, 10, 15, 20, 25, 30, 40, 60, 70, 75, 80, 90]), angle = Math.asin(Math.sqrt(p / 100)) / DEG;
        const story = r.pick([`A radio mast stands upright. You fly around it at a constant distance, from level with the mast up toward the point right above it.`, `An electron shakes up and down. You carry a detector around it on a circle, from level with the electron up to the top.`, `An antenna rod points straight up. A drone climbs along a circle around it, from level with the rod toward the point above it.`, `A charged speck swings up and down. A sensor moves around it on a circle, starting level with the speck and going up.`]);
        return {
          question: `${story} At what angle from the line of shaking does each square meter still get ${p} percent of the energy it gets level with ${story.includes("mast") ? "the mast" : story.includes("rod") ? "the rod" : story.includes("electron") ? "the electron" : "the speck"}?`,
          right: { value: angle, why: `The energy goes as sin² θ, so sin θ = √${num(p / 100)} = ${num(Math.sqrt(p / 100))}, which makes θ ${num(angle)}°.` },
          wrong: [
            { value: Math.asin(p / 100) / DEG, why: `That's where the field has dropped to ${p} percent. The energy goes as its square, so take the root of ${num(p / 100)} first.`, mistake: "field-for-brightness", work: [`sin θ = ${num(p / 100)}`, `θ = ${num(Math.asin(p / 100) / DEG)}°`] },
            { value: 90 - angle, why: "You took the cosine, which is the part of the motion along your line of sight. That gives the angle up from the level, but the question measures from the line of shaking.", mistake: "along-the-shake", work: [`cos θ = ${num(Math.sqrt(p / 100))}`, `θ = ${num(90 - angle)}°`] },
            { value: 0.9 * p, why: "The energy doesn't grow evenly with the angle. It goes as the square of the sine.", mistake: "grows-evenly", work: [`${num(p / 100)} × 90° = ${num(0.9 * p)}°`] },
          ],
          typed: { unit: "°", hint: "What fraction of the field gives this fraction of the energy? And which angle has that sine?" },
          solution: [`The energy goes as the square of the field, so the field has to be √${num(p / 100)} = ${num(Math.sqrt(p / 100), 4)} of its full strength.`, "That fraction is the sideways part of the motion, sin θ, with θ measured from the line of shaking.", `The angle whose sine is ${num(Math.sqrt(p / 100), 4)} is ${num(angle)}°.`],
          sense: p > 50 ? "More than half is still there, so the angle has to be closer to 90°, level with the source, than to the line of shaking." : p < 50 ? "Less than half is left, so the angle has to be smaller than 45°." : "Half is left exactly in the middle.",
          proof: () => { let a = 90; while (seenSquared(a) > p / 100) a -= 0.01; return a; },
        };
      }
      const km = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), sphere = 4 * Math.PI * (km * 1000) ** 2, kind = r.int(0, 2);
      /** Who sends with so many watts: a balloon has less than one, a beacon a few, a satellite more. */
      const carrierOf = (watts: number) => r.pick(watts < 0.6 ? ["A weather balloon high above the ground", "A very small satellite"] : watts < 6 ? ["A small satellite", "A rescue beacon under a parachute, high in the air,"] : ["A satellite", "A probe far from any planet"]);
      const nanowatts = (x: number) => `${num(x)} ${x === 1 ? "nanowatt" : "nanowatts"}`;
      /** The power through a whole sphere, for a given flow level with the rod, ring by ring. */
      const around = (level: number) => { let sum = 0; for (let i = 0; i < 900; i++) { const a = (i + 0.5) / 5; sum += level * seenSquared(a) * 2 * Math.PI * (km * 1000) ** 2 * sin(a) * 0.2 * DEG; } return sum; };
      if (kind === 0) {
        const flow = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), P = (2 / 3) * sphere * flow * 1e-9;
        if (P < 0.05 || P > 100) return null;
        return {
          question: `${carrierOf(P)} sends out radio waves from a short rod. Level with the rod, ${km} km away, ${nanowatts(flow)} (10⁻⁹ W) ${flow === 1 ? "reaches" : "reach"} each square meter. How much power does the rod send out in all directions together?`,
          right: { value: P, why: `A sphere with a radius of ${km} km has ${num(sphere)} square meters, and on average each one gets two thirds of ${num(flow)} nW. Together that's ${num(P)} W.` },
          wrong: [
            { value: P * 1.5, why: "You gave every square meter of the sphere as much as the best ones get. Above and below the rod they get much less, and the average is two thirds.", mistake: "one-part-only", work: [`${num(sphere, 4)} × ${num(flow)} × 10⁻⁹ = ${num(P * 1.5)} W`] },
            { value: P / 4, why: "You used the area of a circle, π r². A whole sphere has four times that, 4π r².", mistake: "one-part-only", work: [`2/3 × ${num(sphere / 4, 4)} × ${num(flow)} × 10⁻⁹ = ${num(P / 4)} W`] },
            { value: P * 2.25, why: "You divided by two thirds. But the average is less than the best place, so the total has to get smaller.", mistake: "upside-down", work: [`${num(P * 1.5, 4)}/(2/3) = ${num(P * 2.25)} W`] },
          ],
          typed: { unit: "W", hint: "How many square meters does the sphere have? And does each one get as much as those level with the rod?" },
          solution: [`Imagine a sphere with a radius of ${km} km = ${num(km * 1000)} m around the rod. Its area is 4π r² = ${num(sphere, 4)} m².`, `If each square meter got ${num(flow)} nW, that would be ${num(sphere * flow * 1e-9, 4)} W.`, "But the energy goes as sin² θ, and over a whole sphere that averages 2/3.", `So the power is 2/3 × ${num(sphere * flow * 1e-9, 4)} = ${num(P)} W.`],
          sense: P < 1 ? "That's less than a watt, and yet a radio can pick it up many kilometers away. Real weather balloons send out about a tenth of a watt." : P < 12 ? "That's like a walkie-talkie, or a satellite the size of a shoe box." : "Large satellites send out some tens of watts, so this fits.",
          proof: () => around(flow * 1e-9),
        };
      }
      const P = r.pick([0.1, 0.2, 0.5, 1, 2, 3, 5, 8, 10, 15, 20]);
      if (kind === 1) {
        const angle = 5 * r.int(4, 18), best = ((1.5 * P) / sphere) * 1e9, there = best * sin(angle) ** 2;
        if (there < 0.05 || there > 900) return null;
        return {
          question: `${carrierOf(P)} sends out ${num(P)} W of radio waves from a short rod. How much of that reaches each square meter ${km} km away, ${angle === 90 ? "level with the rod" : `where the line of sight makes an angle of ${angle}° with the rod`}? Answer in nanowatts (10⁻⁹ W).`,
          right: { value: there, why: `Spread evenly, it would be ${num(best / 1.5)} nW on each square meter. Level with the rod it's 3/2 of that, ${num(best)}${angle === 90 ? "" : `. At ${angle}° you get the fraction sin² ${angle}° = ${num(sin(angle) ** 2)} of it, ${num(there)} nW`}.` },
          wrong: [
            { value: best / 1.5, why: "You spread the power evenly over the sphere. But a rod sends most of it to the side and none along its own line.", mistake: "one-part-only", work: [`${num(P)}/(${num(sphere, 4)}) = ${num(P / sphere)} W`] },
            { value: (there * 4) / 9, why: "You multiplied by 2/3. But two thirds is the average compared with the best place, so the best place gets 3/2 of the average.", mistake: "upside-down", work: [`${num(best / 1.5, 4)} × 2/3 = ${num((best * 4) / 9, 4)} nW`, ...(angle === 90 ? [] : [`${num((best * 4) / 9, 4)} × ${num(sin(angle) ** 2, 4)} = ${num((there * 4) / 9)} nW`])] },
            { value: angle === 90 ? 4 * there : best * sin(angle), why: angle === 90 ? "You used the area of a circle, π r². The power goes out over a whole sphere, 4π r²." : `sin ${angle}° is the fraction of the field. The energy goes as its square.`, mistake: angle === 90 ? "one-part-only" : "field-for-brightness", work: [angle === 90 ? `3/2 × ${num(P)}/(${num(sphere / 4, 4)}) = ${num((4 * there) / 1e9)} W` : `${num(best, 4)} × ${num(sin(angle), 4)} = ${num(best * sin(angle))} nW`] },
          ],
          typed: { unit: "nW/m²", hint: "First spread the power evenly over the sphere. Level with the rod you get 3/2 of that. Then take the direction into account." },
          solution: [`The sphere has 4π r² = 4π × ${num(km * 1000)}² = ${num(sphere, 4)} m². If the power were spread evenly, each one would get ${num(best / 1.5, 4)} nW.`, "That's the average, and we know the average is 2/3 of the best place. So the best place, level with the rod, gets 3/2 of it.", `3/2 × ${num(best / 1.5, 4)} = ${num(best, 4)} nW.`, angle === 90 ? "And this is the best place, because sin 90° is 1." : `At ${angle}° you get the fraction sin² ${angle}° = ${num(sin(angle) ** 2, 4)} of that: ${num(there)} nW.`],
          sense: "Navigation satellites deliver less than a ten-thousandth of a nanowatt to each square meter, and your phone can still use it. So this is plenty.",
          proof: () => (P / around(1)) * seenSquared(angle) * 1e9,
        };
      }
      const least = r.pick([0.1, 0.2, 0.5, 1, 2, 5, 10]), far = Math.sqrt((1.5 * P) / (4 * Math.PI * least * 1e-9)) / 1000, all = Math.sqrt(P / (4 * Math.PI * least * 1e-9)) / 1000;
      if (far < 1 || far > 300) return null;
      return {
        question: `${carrierOf(P)} sends out ${num(P)} W of radio waves from a short rod. A receiver needs ${nanowatts(least)} (10⁻⁹ W) on each square meter. How far away can it be, in the best direction? Answer in km.`,
        right: { value: far, why: `In the best direction each square meter gets 3/2 of the average, which is 3 P/(8π r²). That drops to ${num(least)} nW at ${num(far)} km.` },
        wrong: [
          { value: all, why: "You spread the power evenly over the sphere. The best direction gets half again as much, so the signal reaches farther there.", mistake: "one-part-only", work: [`4π r² = ${num(P)}/(${num(least)} × 10⁻⁹) = ${num(P / (least * 1e-9))} m²`, `r = ${num(all)} km`] },
          { value: far * 2, why: "You used the area of a circle, π r². The power goes out over a sphere, 4π r².", mistake: "one-part-only", work: [`π r² = ${num((1.5 * P) / (least * 1e-9))} m²`, `r = ${num(2 * far)} km`] },
          { value: far * 1000, why: "That's in meters. The question asks for kilometers.", mistake: "lost-units", work: [`r = ${num(far * 1000)} m`] },
          { value: (far * 2) / 3, why: "You took 2/3 for the best direction. But it gets more than the average, not less, so the factor is 3/2.", mistake: "upside-down", work: [`4π r² = 2/3 × ${num(P / (least * 1e-9))} m²`, `r = ${num((far * 2) / 3)} km`] },
        ],
        typed: { unit: "km", hint: "In the best direction the flow is 3/2 of the power divided by 4π r². At which r is that just what the receiver needs?" },
        solution: ["The best direction is level with the rod. There each square meter gets 3/2 of the average, P/(4π r²).", `So 4π r² = 3/2 × ${num(P)}/(${num(least)} × 10⁻⁹) = ${num((1.5 * P) / (least * 1e-9), 4)} m².`, `r² = ${num((1.5 * P) / (least * 1e-9) / 4 / Math.PI, 4)} m², and the root of that is ${num(far * 1000)} m = ${num(far)} km.`],
        sense: "To reach twice as far, the rod would need four times the power.",
        proof: () => solve((x) => (P / around(1)) * (km / x) ** 2 - least * 1e-9, 0.5, 1000),
      };
    },
  },
  {
    id: "atom-fades", name: "How long an atom shines",
    spot: "The question is about an atom, a flash or a train of waves: how long it lasts, how many waves are in it, how wide its spectral line is, or its Q.",
    teach: [
      "Tap a glass with a spoon and it rings. The sound carries energy away, a small fraction of it with every swing, so the ringing fades. An atom does the same with light: its electron swings, gives off light, and has a bit less energy left each time.",
      "Q tells you how small that fraction is. Say you spend a hundredth of the money in your wallet every day. After 100 days you still have about 37 percent of it, because each day you only spend a fraction of what's still there. An atom spends 1/Q of its energy in each radian of its swing, so after Q radians 37 percent is left. The time that takes is Q divided by ω, the number of radians per second.",
      "For an atom Q is about 50 million. That sounds like it should last long, but ω is about 3 × 10¹⁵ per second, so it's over in about a hundred-millionth of a second. Light travels a few meters in that time, and that's how long the train of waves is.",
      "A short train can't have one exact frequency. Its spread, divided by the frequency, is 1/Q. So if you measure how wide a line is, you know how long the atom shines, and the other way around.",
    ],
    see: {
      demo: { plot: "atomglow" },
      guess: "At 600 nm the light drops to 37 percent in about 16 billionths of a second. Set the wavelength to 300 nm. Will it take half as long?",
      saw: "It takes only a quarter as long, about 4 billionths of a second. Light with half the wavelength has half the Q, and it also needs only half the time for each radian. Half of a half is a quarter.",
    },
    plan: [
      "Decide which of the three you have: a time, a number of waves, or a width in frequency.",
      "Time and length are linked by the speed of light, 0.3 m in each billionth of a second.",
      "The number of waves is the length of the train divided by the wavelength, both in meters.",
      "For width and time, Q = frequency ÷ width, and the time is Q ÷ ω, with ω = 2π × the frequency.",
      "To find what's left after a while, multiply by 0.37 for each fading time that has passed.",
    ],
    say: {
      ask: "Why can the light from an atom never have one perfectly exact color?",
      points: ["The atom loses energy by shining, so its light has to end", "A train of waves that ends has only a certain number of waves in it", "Over such a short time, two very close frequencies look the same", "So a short train fits a small range of frequencies"],
      model: "An atom loses energy by shining, so its light is over after about a hundred-millionth of a second. To tell apart two frequencies that are almost the same, you have to watch until one has gained a full wave on the other. If the light ends before that, both fit equally well. So the light has a small range of frequencies, and the sooner the atom fades, the wider that range is.",
    },
    step: "Sixteen billionths of a second",
    before: { lesson: "transients", what: "how a swing loses the same fraction of its energy in every cycle, and what Q means" },
    make: (r, level): Made | null => {
      const [name, nm, ns] = r.pick([["sodium", 589, 16.2], ["rubidium", 780, 26.2], ["cesium", 852, 30.4], ["calcium", 423, 4.6], ["strontium", 461, 5], ["lithium", 671, 27.1], ["potassium", 767, 26.4], ["magnesium", 285, 2.1], ["ytterbium", 399, 5.5], ["barium", 553, 8.4], ["hydrogen", 122, 1.6]] as const);
      const atom = `${an(name)} atom`, GO = 0.3;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const t = r.chance(0.6) ? ns : r.pick([0.5, 2, 3, 6, 8, 10, 12, 20, 25, 40, 50]), long = GO * t, thing = t === ns ? `${capital(atom)} shines` : r.pick(["The flash of a fast LED lasts", "A laser pulse lasts", "The light from a certain atom lasts"]);
          return {
            question: `${thing} for about ${num(t)} billionths of a second. How long is the train of waves, in meters? Light goes 0.3 m in a billionth of a second.`,
            right: { value: long, why: `When the last wave leaves, the front of the light is already ${num(t)} × 0.3 = ${num(long)} m ahead.` },
            wrong: [
              { value: t / GO, why: "You divided by 0.3. But light goes less than a meter in a billionth of a second, so the number has to get smaller.", mistake: "upside-down", work: [`${num(t)}/0.3 = ${num(t / GO)}`] },
              { value: GO, why: "That's how far light gets in one billionth of a second. This light doesn't last exactly that long.", mistake: "next-door", work: ["1 × 0.3 = 0.3 m"] },
              { value: long * 1e9, why: "You used 3 × 10⁸ m, which is how far light goes in a whole second, but left the time in billionths.", mistake: "lost-units", work: [`3 × 10⁸ × ${num(t)} = ${num(long * 1e9)}`] },
            ],
            typed: { unit: "m", hint: "Distance is speed times time." },
            solution: ["Follow the front of the light. It keeps going while the source is still shining.", `In ${num(t)} billionths of a second it gets ${num(t)} × 0.3 = ${num(long)} m ahead.`, "The rest of the light fills the space behind it, back to the source, so that's the length of the train."],
            sense: long < 1 ? "You could hold a flash that long between your hands." : long < 4 ? "That's no longer than a car." : "That's a few meters or more, and all of it is a single flash.",
            // Another way: watch the front move on in small steps until the source goes dark.
            proof: () => { let front = 0; for (let i = 0; i < 1000; i++) front += (LIGHT * t * 1e-9) / 1000; return front; },
          };
        }
        if (kind === 1) {
          const cm = r.pick([1, 3, 6, 15, 30, 45, 60, 90, 120, 150, 240, 300, 450, 600]), t = cm / 30, thing = r.pick(["A flash of laser light", "A radar pulse", "The train of waves from an atom", "A light pulse in empty space"]);
          return {
            question: `${thing} is ${cm < 100 ? `${cm} cm` : `${num(cm / 100)} m`} long. How long does it last, in billionths of a second? Light goes 0.3 m in one of them.`,
            right: { value: t, why: `Light goes 0.3 m in each billionth of a second, and ${num(cm / 100)} m divided by 0.3 m is ${num(t)}.` },
            wrong: [
              { value: (cm / 100) * GO, why: "You multiplied by 0.3. Ask instead how many times 0.3 m fits into the length.", mistake: "upside-down", work: [`${num(cm / 100)} × 0.3 = ${num((cm / 100) * GO)}`] },
              { value: cm < 100 ? cm / GO : t * 1000, why: cm < 100 ? "The length is in centimeters, but the 0.3 is in meters." : "The digits are right, but light already goes 0.3 m in a single billionth of a second.", mistake: "lost-units", work: [cm < 100 ? `${cm}/0.3 = ${num(cm / GO)}` : `${num(cm / 100)}/0.3 = ${num(t)}, taken a thousand times too large`] },
              { value: cm / 100, why: "That's the length in meters. To get the time, divide it by the speed.", mistake: "next-door", work: [`${num(cm / 100)} m`] },
            ],
            typed: { unit: "billionths of a second", hint: "How many times does 0.3 m fit into the length?" },
            solution: [`The length is ${num(cm / 100)} m.`, "Light takes one billionth of a second for each 0.3 m.", `In billionths of a second, that's ${num(cm / 100)}/0.3 = ${num(t)}.`],
            sense: "Light is so fast that even a pulse as long as a room is over in a few billionths of a second.",
            proof: () => { let at = 0, ticks = 0; while (at < cm / 100) { at += LIGHT * 1e-13; ticks++; } return ticks / 10000; },
          };
        }
        const long = r.pick([1.2, 1.5, 2.4, 3, 4.5, 4.8, 6, 7.5, 9]), wave = r.pick([400, 450, 500, 589, 600, 640, 750, 800]), n = (long * 1000) / wave;
        return {
          question: `An atom sends out a train of waves ${num(long)} m long, with a wavelength of ${wave} nm. How many million waves are in it?`,
          right: { value: n, why: `One wave is ${wave} × 10⁻⁹ m long, and ${num(long)} m divided by that is ${num(n)} million.` },
          wrong: [
            { value: long / wave, why: "The length is in meters and the wave in nanometers. Turn both into meters before you divide.", mistake: "lost-units", work: [`${num(long)}/${wave} = ${num(long / wave)}`] },
            { value: wave / long, why: "That's upside down. Ask how many times the short wave fits into the long train.", mistake: "upside-down", work: [`${wave}/${num(long)} = ${num(wave / long)}`] },
            { value: n * 1000, why: "The digits are right, but the size isn't. A nanometer is a billionth of a meter, and the question asks for millions.", mistake: "lost-units", work: [`${num(long)}/(${wave} × 10⁻⁹) = ${num(n * 1e6)}, read as ${num(n * 1000)} million`] },
          ],
          typed: { unit: "million", hint: "How many times does one wave fit into the train? A nanometer is 10⁻⁹ m." },
          solution: [`One wave is ${num(wave * 1e-9)} m long.`, `It fits ${num(long)}/(${num(wave * 1e-9)}) = ${num(n * 1e6)} times into the train.`, `That's ${num(n)} million waves.`],
          sense: "There are millions of waves in a single flash, and that's why the color of an atom is so sharp.",
          // Another way: count the swings in the time that the train takes to pass.
          proof: () => ((LIGHT / (wave * 1e-9)) * (long / LIGHT)) / 1e6,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const n = (GO * ns * 1000) / nm;
          return {
            question: `${capital(atom)} shines for about ${num(ns)} billionths of a second, at a wavelength of ${nm} nm. How many million times does it swing in that time?`,
            right: { value: n, why: `Its train of waves is ${num(ns)} × 0.3 = ${num(GO * ns)} m long, and ${num(n)} million waves of ${nm} nm fit into ${num(GO * ns)} m.` },
            wrong: [
              { value: GO * ns, why: "That's the length of the train in meters. Now count how many waves fit into it.", mistake: "next-door", work: [`${num(ns)} × 0.3 = ${num(GO * ns)}`] },
              { value: (GO * ns) / nm, why: "The train is in meters and the wave in nanometers. Turn both into meters.", mistake: "lost-units", work: [`${num(GO * ns)}/${nm} = ${num((GO * ns) / nm)}`] },
              { value: 2 * Math.PI * n, why: "Those are radians, and one full swing has 2π of them.", mistake: "lost-units", work: [`${num(n)} × 2π = ${num(2 * Math.PI * n)}`] },
              { value: nm / (GO * ns), why: "That's upside down. A shorter wave should give more swings, not fewer.", mistake: "upside-down", work: [`${nm}/${num(GO * ns)} = ${num(nm / (GO * ns))}`] },
            ],
            typed: { unit: "million", hint: "Light goes 0.3 m in a billionth of a second. How long is the train, and how many waves fit into it?" },
            solution: [`Light goes 0.3 m in a billionth of a second, so the train is ${num(ns)} × 0.3 = ${num(GO * ns)} m long.`, `One wave is ${nm} × 10⁻⁹ m long.`, `${num(GO * ns)}/(${nm} × 10⁻⁹) = ${num(n * 1e6)}, which is ${num(n)} million waves, one for each swing.`],
            sense: "The metal of a large bell swings some ten thousand times before you can't hear it anymore. The atom beats that by far.",
            proof: () => (ns * 1e-9 * pace(nm)) / (2 * Math.PI) / 1e6,
          };
        }
        if (kind === 1) {
          const wave = r.pick([200, 250, 300, 350, 400, 450, 500, 700, 750, 800, 900, 1000, 1200]), t = 16 * (wave / 600) ** 2;
          return {
            question: `An electron swings, and the only thing that slows it down is the light it gives off. When that light has a wavelength of 600 nm, 37 percent of the energy is left after 16 billionths of a second. How long does that take at a wavelength of ${num(wave)} nm?`,
            right: { value: t, why: `The time goes as the square of the wavelength: ${num(wave)}/600 = ${num(wave / 600, 4)}, and 16 × ${num(wave / 600, 4)}² = ${num(t)}.` },
            wrong: [
              { value: (16 * wave) / 600, why: "You let the time grow evenly with the wavelength. Q does that, but each radian takes longer too, so the wavelength counts twice.", mistake: "grows-evenly", work: [`16 × ${num(wave / 600, 4)} = ${num((16 * wave) / 600)}`] },
              { value: 16 * (600 / wave) ** 2, why: `${wave < 600 ? "Shorter waves mean faster shaking and more light, so the energy runs out sooner" : "Longer waves mean slower shaking and less light, so the energy lasts longer"}. Yours goes the other way.`, mistake: "wave-or-frequency", work: [`600/${num(wave)} = ${num(600 / wave, 4)}`, `16 × ${num(600 / wave, 4)}² = ${num(16 * (600 / wave) ** 2)}`] },
              { value: 16 * (wave / 600) ** 4, why: "The fourth power is for the light given off at the same width of swing. The stored energy goes as the square of the frequency, so only two of the four are left.", mistake: "wrong-power", work: [`16 × ${num(wave / 600, 4)}⁴ = ${num(16 * (wave / 600) ** 4)}`] },
            ],
            typed: { unit: "billionths of a second", hint: "The time is Q/ω. How does Q go with the wavelength, and how does 1/ω?" },
            solution: ["The time is Q/ω, and Q goes as the wavelength.", "A longer wave also means a slower swing, so 1/ω goes as the wavelength too.", `Together, the time goes as the square of the wavelength: (${num(wave)}/600)² = ${num((wave / 600) ** 2, 4)}.`, `16 × ${num((wave / 600) ** 2, 4)} = ${num(t)} billionths of a second.`],
            sense: wave < 600 ? "A shorter wave means faster shaking and more light, so it's over sooner." : "A longer wave means slower shaking and less light, so it lasts longer.",
            // Another way: let the energy leak away in small steps, with the power added up over a sphere.
            proof: () => (16 * fading(wave)) / fading(600),
          };
        }
        if (kind === 2) {
          const k = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5]), t = ns * k, left = 100 * Math.exp(-k);
          return {
            question: `The light from ${atom} drops to 37 percent in ${num(ns)} billionths of a second. What percentage is left after ${num(t, 4)} billionths?`,
            right: { value: left, why: `${num(t, 4)} billionths is ${num(k)} times the fading time, and e to the power −${num(k)} is ${num(left / 100)}.` },
            wrong: [
              ...(k < 1.55 ? [{ value: 100 - 63.2 * k, why: "You took away the same amount each time. But the atom always loses a fraction of what's still left.", mistake: "all-gone", work: [`100 − ${num(k)} × 63.2 = ${num(100 - 63.2 * k)}`] }] : []),
              { value: 36.8 / k, why: `You divided 36.8 by ${num(k)}. But every fading time multiplies by 0.368 again.`, mistake: "all-gone", work: [`36.8/${num(k)} = ${num(36.8 / k)}`] },
              { value: 100 - left, why: "That's the part that's gone. The question asks for what's left.", mistake: "next-door", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
              { value: 100 * 0.5 ** k, why: "You halved it each time. But in this time the light drops to 37 percent, not to half.", mistake: "wrong-power", work: [`0.5 to the power ${num(k)} is ${num(0.5 ** k)}`] },
            ],
            typed: { unit: "%", hint: "How many fading times have passed? Each one multiplies by 0.368." },
            solution: [`The time is ${num(t, 4)}/${num(ns)} = ${num(k)} times the fading time.`, "In each fading time the light drops to 0.368 of what it was at the start of it.", `0.3679 to the power ${num(k)} is ${num(left / 100)}, so ${num(left)} percent is left.`],
            sense: k <= 1 ? "Less than one fading time has passed, so there should be more than 37 percent left." : "It never gets to zero. It just gets smaller and smaller.",
            proof: () => 100 * throughLayers(t / ns),
          };
        }
        const wave = r.pick([nm, 300, 350, 450, 500, 550, 650, 700, 900, 1000]), q = (3 * wave * 1e-9) / (4 * Math.PI * R0) / 1e6;
        return {
          question: `An electron swings, and only its own light slows it down. The wavelength is ${num(wave)} nm. Its Q is 3 λ/(4π r₀), with r₀ = 2.8 × 10⁻¹⁵ m. How large is Q, in millions?`,
          right: { value: q, why: `3 × ${num(wave)} × 10⁻⁹ divided by 4π × 2.8 × 10⁻¹⁵ = ${num(4 * Math.PI * R0)} is ${num(q)} million.` },
          wrong: [
            { value: q / 3, why: "You left out the 3 on top.", mistake: "one-part-only", work: [`${num(wave)} × 10⁻⁹/(4π × 2.8 × 10⁻¹⁵) = ${num(q / 3)} million`] },
            { value: q * Math.PI, why: "You left out the π in the bottom.", mistake: "one-part-only", work: [`3 × ${num(wave)} × 10⁻⁹/(4 × 2.8 × 10⁻¹⁵) = ${num(q * Math.PI)} million`] },
            { value: q / 1000, why: "The digits are right, but a nanometer is 10⁻⁹ m, and you lost three powers of ten.", mistake: "lost-units", work: [`${num(q / 1000)} million`] },
          ],
          typed: { unit: "million", hint: "Work out the top and the bottom separately, both in meters. Then divide." },
          solution: [`The top is 3 × ${num(wave)} × 10⁻⁹ = ${num(3 * wave * 1e-9, 4)} m.`, `The bottom is 4 × 3.142 × 2.8 × 10⁻¹⁵ = ${num(4 * Math.PI * R0, 4)} m.`, `Divide them, and you get ${num(q * 1e6)}, or ${num(q)} million.`],
          sense: "So in each radian the electron loses only one part in tens of millions of its energy.",
          // Another way: what it holds, divided by what crosses a sphere around it in one radian.
          proof: () => { const w = pace(wave), x = 1e-12; return (0.5 * ELECTRON * w * w * x * x) / (sent(CHARGE, x, w) / w) / 1e6; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const width = round(1000 / (2 * Math.PI * ns), 3), f = LIGHT / (nm * 1e-9), t = 1000 / (2 * Math.PI * width), q = (f / width) * 1e-12;
        const story = nm > 380 ? `The line of ${name} at ${nm} nm has a frequency of ${num(f)} cycles per second` : `A line of ${name} in the ultraviolet, at ${nm} nm, has a frequency of ${num(f)} cycles per second`;
        return {
          question: `${story}. In very cold gas its measured width is ${num(width)} million cycles per second. How long does it take for the light of such an atom to drop to 37 percent, in billionths of a second?`,
          right: { value: t, why: `Q is the frequency divided by the width, ${num(q)} million. The time is Q/ω, and with ω = 2π × the frequency that's 1/(2π × width) = ${num(t)} billionths of a second.` },
          wrong: [
            { value: 1000 / width, why: "You divided one by the width, but that counts cycles. The time is Q divided by the radians per second, and there are 2π of them in each cycle.", mistake: "lost-units", work: [`1/(${num(width)} × 10⁶) = ${num(1000 / width)} × 10⁻⁹ s`] },
            { value: q, why: "That's Q in millions, the number of radians until the light has faded. How long do that many radians take?", mistake: "next-door", work: [`${num(f)}/(${num(width)} × 10⁶) = ${num(q * 1e6)}`] },
            { value: width, why: "That's the width of the line. The wider a line is, the shorter the flash, so it can't be the time.", mistake: "next-door", work: [`${num(width)}`] },
            { value: (2 * Math.PI * 1000) / width, why: "You multiplied by 2π where you should have divided. More radians per second make the time shorter.", mistake: "upside-down", work: [`2π/(${num(width)} × 10⁶) = ${num((2 * Math.PI * 1000) / width)} × 10⁻⁹ s`] },
          ],
          typed: { unit: "billionths of a second", hint: "First find Q = frequency ÷ width. It takes that many radians to drop to 37 percent. How many radians go by each second?" },
          solution: [`The width of a line, compared with its frequency, is 1/Q, so Q = ${num(f)}/(${num(width)} × 10⁶) = ${num(q * 1e6, 4)}.`, "After Q radians the light has dropped to 37 percent.", `Each second the swing goes through ω = 2π × ${num(f)} = ${num(2 * Math.PI * f, 4)} radians.`, `The time is ${num(q * 1e6, 4)}/(${num(2 * Math.PI * f, 4)}) = ${num(t * 1e-9)} s, or ${num(t)} billionths of a second.`],
          sense: "The frequency drops out. A narrow line means a long flash, whatever its color.",
          // Another way: lose the share width/frequency in each radian, in small steps, and read the clock.
          proof: () => { let e = 1, radians = 0; const Qn = f / (width * 1e6), step = Qn / 1000; while (e > 1 / Math.E) { e -= (e * step) / Qn; radians += step; } return (radians / (2 * Math.PI * f)) * 1e9; },
        };
      }
      if (kind === 1) {
        const k = r.pick([5, 8, 10, 20, 25, 40, 50, 80, 100]), long = (GO * ns * 100) / k, lamp = r.pick(["In a hot lamp", "In a dense gas", "In a lamp under high pressure"]);
        return {
          question: `Left alone, ${atom} shines for ${num(ns)} billionths of a second. ${lamp} the atoms bump into each other, which cuts the flashes short and makes the line ${k} times as wide as the natural one. About how long is each train of waves there, in centimeters?`,
          right: { value: long, why: `A line ${k} times as wide means flashes only 1/${k} as long, ${num(ns / k, 4)} billionths of a second. Light goes ${num(long)} cm in that time.` },
          wrong: [
            { value: GO * ns * 100, why: "That's the train from an atom that's left alone. Here the flashes are cut short.", mistake: "one-part-only", work: [`${num(ns)} × 30 = ${num(GO * ns * 100)} cm`] },
            { value: GO * ns * 100 * k, why: "A wider line means a shorter train, not a longer one.", mistake: "upside-down", work: [`${num(ns)} × 30 × ${k} = ${num(GO * ns * 100 * k)} cm`] },
            { value: long / 100, why: "That's in meters. The question asks for centimeters.", mistake: "lost-units", work: [`${num(ns / k, 4)} × 0.3 = ${num(long / 100)} m`] },
            { value: (GO * ns * 100) / Math.sqrt(k), why: "You took a root. But when the width goes up, the time goes down by the very same factor.", mistake: "wrong-power", work: [`√${k} = ${num(Math.sqrt(k), 4)}`, `${num(GO * ns * 100)}/${num(Math.sqrt(k), 4)} = ${num((GO * ns * 100) / Math.sqrt(k))} cm`] },
          ],
          typed: { unit: "cm", hint: "How does the spread in frequency go with the length of the flash? If one grows ten times, what does the other do?" },
          solution: ["To tell two frequencies apart, you have to watch until one is a full wave ahead. With half the time, you can only separate frequencies that are twice as far apart.", `So a line ${k} times as wide means flashes 1/${k} as long: ${num(ns)}/${k} = ${num(ns / k, 4)} billionths of a second.`, `Light goes 30 cm in a billionth of a second: ${num(ns / k, 4)} × 30 = ${num(long)} cm.`],
          sense: `If the atom were left alone, the train would be ${num(GO * ns)} m long.`,
          // Another way: count the waves. A line k times as wide needs k times fewer of them to blur, and each is one wavelength long.
          proof: () => { const natural = (LIGHT * ns * 1e-9) / (nm * 1e-9), count = 1 / ((1 / natural) * k); return count * nm * 1e-9 * 100; },
        };
      }
      const p = r.pick([1, 2, 5, 10, 20, 25, 50, 0.1]), t = ns * Math.log(100 / p);
      return {
        question: `The light from ${atom} drops to 37 percent in ${num(ns)} billionths of a second. How long does it take until only ${num(p)} percent is left, in billionths of a second?`,
        right: { value: t, why: `We need e to the power −t/${num(ns)} to be ${num(p / 100)}. So t/${num(ns)} is the natural logarithm of ${num(100 / p)}, which is ${num(Math.log(100 / p))}, and t = ${num(t)}.` },
        wrong: [
          { value: (ns * (100 - p)) / 63.2, why: "You took away the same 63 percent of the starting light every time. But the less there is left, the less goes away.", mistake: "all-gone", work: [`(100 − ${num(p)})/63.2 = ${num((100 - p) / 63.2, 4)}`, `${num((100 - p) / 63.2, 4)} × ${num(ns)} = ${num((ns * (100 - p)) / 63.2)}`] },
          { value: Math.log(100 / p), why: "That's the number of fading times. Multiply it by the length of one.", mistake: "next-door", work: [`ln ${num(100 / p)} = ${num(Math.log(100 / p))}`] },
          { value: ns * Math.log10(100 / p), why: "That's the logarithm to base 10. The light drops by factors of e, so you need the natural logarithm.", mistake: "wrong-power", work: [`log ${num(100 / p)} = ${num(Math.log10(100 / p), 4)}`, `${num(ns)} × ${num(Math.log10(100 / p), 4)} = ${num(ns * Math.log10(100 / p))}`] },
        ],
        typed: { unit: "billionths of a second", hint: "Each fading time multiplies by 1/e. How many of them do you need? The ln key tells you." },
        solution: [`After a time t, the fraction e^(−t/${num(ns)}) is left.`, `We want that to be ${num(p / 100)}, or 1/${num(100 / p)}, so e to the power t/${num(ns)} has to be ${num(100 / p)}.`, `Which power of e is ${num(100 / p)}? The natural logarithm tells us: ${num(Math.log(100 / p), 4)}.`, `t = ${num(Math.log(100 / p), 4)} × ${num(ns)} = ${num(t)} billionths of a second.`],
        sense: p < 36 ? "Less than 37 percent is left, so it has to take longer than one fading time." : "More than 37 percent is left, so it takes less than one fading time.",
        proof: () => { let e = 1, now = 0; const dt = ns / 20000; while (e > p / 100) { e -= (e * dt) / ns; now += dt; } return now; },
      };
    },
  },
  {
    id: "crowd-or-choir", name: "Many together: N times or N² times",
    spot: "Several atoms, drops, molecules or antennas send out light or radio waves at once, and you have to find how bright they are together.",
    teach: [
      "Stand on a line and toss a coin 100 times. Step right for heads and left for tails. You'll usually end up only about 10 steps from where you started, because most steps undo each other. But take all 100 steps to the right, and you're 100 steps away. Waves add up the same way: with random timing they mostly undo each other, and in step they all count.",
      "In step it's easy. 100 waves of height 1 make one wave of height 100, and brightness is the square, so you get 10,000 times the light of one atom.",
      "At random there's something left over too, just like with the coin. The height is typically √100 = 10, and the brightness is 10² = 100. So for random atoms the brightnesses add, as if each one shone alone.",
      "So which is it? Separate atoms in a lamp are random. The molecules in a clump much smaller than a wave are in step, because the same light shakes them all at the same moment. Gather single molecules into clumps of N, and each clump gives N² times the light of one molecule, but there are N times fewer clumps than molecules. So the same water scatters N times as much.",
    ],
    see: {
      demo: { plot: "masts" },
      guess: "One mast alone gives a strength of 1. Leave the delay at 0 and read off \"Across the line, 0°\". Will two masts give 2, or more? Then slowly change the delay all the way around, and think about the average.",
      saw: "In step they give 4. At a delay of 180° they give 0, and at 90° exactly 2. Averaged evenly over all delays, it's 2. That's what separate atoms give you, because their delay keeps jumping around at random.",
    },
    plan: [
      "Ask whether the waves arrive in step or at random.",
      "In step, add the heights first, then square the sum.",
      "At random, square each height first, then add the squares.",
      "Check what you're comparing with: one atom alone, or the same atoms spread out.",
    ],
    say: {
      ask: "How can the same water scatter far more light once it gathers into tiny drops?",
      points: ["Spread out, the molecules have random timing, so their brightnesses add", "In a tiny drop all the molecules are shaken in step", "Their waves add first, and the sum is squared", "So N molecules give N² instead of N"],
      model: "Spread out in the air, the molecules send out waves with random timing, so a thousand of them give a thousand times the light of one. In a drop much smaller than a wave of light, all thousand are shaken at the same moment. Their waves add up to one that's a thousand times as high, and squared that's a million. So the same water scatters a thousand times more, just because its molecules are together.",
    },
    step: "N times or N² times",
    before: { lesson: "interference", what: "how two waves add, and why the brightness goes as the square of the height" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 2) {
          const [a, b] = r.some([1, 2, 3, 4, 5, 6, 7, 8], 2), how = r.pick(["in step", "half a cycle apart", "chance"] as const);
          const F = how === "in step" ? (a + b) ** 2 : how === "chance" ? a * a + b * b : (a - b) ** 2;
          const places = r.pick([["Two radio masts send out waves of the same length.", "At your house"], ["Two loudspeakers hum the same note.", "At your ear"], ["Two beams split from one laser meet on a wall.", "At one spot"]]);
          const lamps = r.pick(["Two atoms shine independently of each other.", "Two lamps of the same color shine on a wall.", "Two stars shine into one telescope, too close together to tell apart."]);
          return {
            question: how === "chance" ? `${lamps} Alone, one would give a wave of height ${a} and the other a wave of height ${b}. The delay between them keeps jumping at random. How bright are they together, on average? (Brightness is the height squared.)` : `${places[0]} ${places[1]} one wave has height ${a} and the other height ${b}, and they arrive ${how}. How strong are they together? (Strength is the height squared.)`,
            right: { value: F, why: how === "chance" ? `With random timing the brightnesses add: ${a}² + ${b}² = ${a * a + b * b}.` : how === "in step" ? `In step the heights add: ${a} + ${b} = ${a + b}. Squared, that's ${F}.` : `Half a cycle apart, one is up when the other is down: ${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}. Squared, that's ${F}.` },
            wrong: [
              ...(how === "chance" ? [{ value: (a + b) ** 2, why: "That would be right if the two stayed in step. Here the timing jumps around, and they cancel as often as they help.", mistake: "always-in-step", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] }] : [{ value: a * a + b * b, why: `That's the rule for separate lamps, whose timing is random. These two keep a fixed timing, so add the waves first.`, mistake: "lamps-just-add", work: [`${a}² + ${b}² = ${a * a + b * b}`] }]),
              ...(how === "half a cycle apart" ? [{ value: (a + b) ** 2, why: "That's for two waves in step. Half a cycle apart, one pulls down while the other pushes up.", mistake: "always-in-step", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] }] : []),
              { value: how === "half a cycle apart" ? Math.abs(a - b) : a + b, why: "That's a height. You still have to square it.", mistake: "field-for-brightness", work: [how === "half a cycle apart" ? `${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}` : `${a} + ${b} = ${a + b}`] },
            ],
            typed: { unit: "", hint: how === "chance" ? "There's no fixed timing. So do you square first, or add first?" : "They keep a fixed timing, so add the waves first, and then square." },
            solution: how === "chance" ? ["The timing jumps at random, so the term that depends on it averages to zero.", "What's left is the sum of the two brightnesses.", `${a}² + ${b}² = ${a * a} + ${b * b} = ${F}.`] : [how === "in step" ? `The crests arrive together, so the heights add: ${a} + ${b} = ${a + b}.` : `One is at its highest when the other is at its lowest, so we subtract the heights: ${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}.`, `The strength is the square: ${Math.abs(how === "in step" ? a + b : a - b)}² = ${F}.`],
            sense: how === "chance" ? `It's between the ${(a - b) ** 2} they'd give half a cycle apart and the ${(a + b) ** 2} they'd give in step.` : how === "in step" ? `That's more than the ${a * a + b * b} you'd get with random timing. In other places there's less.` : `That's less than the ${a * a + b * b} you'd get with random timing, because here the waves work against each other.`,
            proof: () => { if (how === "chance") return byChance([a, b]); let sum = 0; for (let i = 0; i < 360; i++) sum += 2 * (a * Math.cos(i * DEG) + b * Math.cos((i + (how === "in step" ? 0 : 180)) * DEG)) ** 2; return sum / 360; },
          };
        }
        const n = r.pick([3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 16, 20, 25, 30, 40, 50, 100]), step = kind === 0, F = step ? n * n : n;
        const story = step ? r.pick([`${n} equal radio masts send in step. Straight ahead, all their waves arrive together. How many times as much energy arrives there as from one mast alone?`, `${n} atoms are made to flash in step toward you. How many times as bright are they as one of them alone?`, `A tiny grain holds ${n} equal molecules and is much smaller than a wave of light. How many times as much light does it scatter as a single molecule?`]) : r.pick([`${n} equal atoms shine, and each one starts its flashes at random. How many times as bright are they as one of them alone?`, `${n} equal molecules fly around at random, far apart, in a beam of light. How many times as much light do they send sideways as one of them?`, `${n} equal lamps shine on a wall. How many times as bright is the wall as with one lamp?`]);
        return {
          question: story,
          right: { value: F, why: step ? `In step the heights add up to ${n}, and brightness is the square: ${n}² = ${num(F)}.` : `With random timing the brightnesses add, so ${n} of them give ${n} times as much.` },
          wrong: step ? [
            { value: n, why: "That's the rule for sources with random timing. Here the waves add first.", mistake: "lamps-just-add", work: [`${n} × 1 = ${n}`] },
            { value: 2 * n, why: `Squared means ${n} times ${n}, not two times ${n}.`, mistake: "wrong-power", work: [`2 × ${n} = ${2 * n}`] },
          ] : [
            { value: n * n, why: "That's for waves in step. These have random timing, so they cancel as often as they help.", mistake: "always-in-step", work: [`${n}² = ${num(n * n)}`] },
            { value: Math.sqrt(n), why: `√${n} is the typical height you get at random. The brightness is the square of that.`, mistake: "field-for-brightness", work: [`√${n} = ${num(Math.sqrt(n))}`] },
          ],
          typed: { unit: "times", hint: step ? "How high is the sum of all the waves? What does that make the brightness?" : "Do these waves stay in step?" },
          solution: step ? [`The waves arrive together, so their heights add: ${n} waves of height 1 make one of height ${n}.`, `Brightness goes as the square: ${n} × ${n} = ${num(F)}.`] : ["There's no fixed timing between them, so the part that depends on the timing averages to zero.", `So each one just adds its own brightness: ${n} × 1 = ${n}.`],
          sense: step ? "That's more than you'd get with random timing, because here all the waves help each other." : "This is what you'd expect from lamps, and here it's right.",
          proof: () => (step ? together(ones(n)) : byChance(ones(n))),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), n = r.pick([5, 8, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 150, 200, 250, 300, 400, 500, 800]);
        if (kind === 0) {
          const [who, what] = r.pick([["atoms", "flash"], ["molecules", "shine"], ["small antennas", "send"]] as const);
          return {
            question: `Take ${n} equal ${who}. First they ${what} with random timing. Then someone makes them all ${what} in step toward you. How many times as strong is what you receive now, compared with before?`,
            right: { value: n, why: `At random they give ${n} times as much as one of them, and in step ${n}² = ${num(n * n)} times as much. That's a gain of ${n} times.` },
            wrong: [
              { value: n * n, why: `That's how they compare with a single one. But the random crowd already gives ${n} times as much as one.`, mistake: "next-door", work: [`${n}² = ${num(n * n)}`] },
              { value: 1, why: "Each one does send as much as before. But when the waves arrive together they add first, and the square of a sum is more than the sum of the squares.", mistake: "lamps-just-add", work: [`${n} before, ${n} now`] },
              { value: Math.sqrt(n), why: "That's how much the height grows, from about the root of the number to the number itself. The strength goes as the square.", mistake: "field-for-brightness", work: [`${n}/√${n} = ${num(Math.sqrt(n))}`] },
            ],
            typed: { unit: "times", hint: "Compare both cases with a single one. Then divide." },
            solution: [`With random timing the brightnesses add, so you get ${n} times as much as from one of them.`, `In step the heights add up to ${n}, and squared that's ${num(n * n)} times as much as from one.`, `${num(n * n)}/${n} = ${n} times as strong as before.`],
            sense: "You only get this in directions where they arrive in step. Elsewhere it gets darker.",
            proof: () => together(ones(n)) / byChance(ones(n)),
          };
        }
        const [stuff, place] = r.pick([["Water vapor", "clumps"], ["The vapor above a hot kettle", "tiny clumps"], ["Soap in water", "tiny clumps"], ["Sulfur in a beaker", "fine grains"], ["The hot gas above a small fire", "tiny specks"], ["Dissolved silica in a hot spring", "tiny grains"]] as const);
        if (kind === 1) return {
          question: `${stuff} gathers into ${place} of about ${n} molecules each, still much smaller than a wave of light. How many times as much light does it scatter now as when the molecules were spread out?`,
          right: { value: n, why: `One clump gives ${n}² = ${num(n * n)} units, and the same ${n} molecules gave ${n} when they were single. That's ${n} times as much from the same stuff.` },
          wrong: [
            { value: n * n, why: "That compares one clump with one single molecule. But there are fewer clumps now than there were molecules.", mistake: "next-door", work: [`${n} × ${n} = ${num(n * n)}`] },
            { value: 1, why: "The number of molecules is the same. But in a clump their waves are in step, so they add before they're squared.", mistake: "lamps-just-add", work: ["The same molecules, the same light"] },
            { value: Math.sqrt(n), why: "The root is what's left over when the timing is random. In a clump all the molecules are shaken at the same moment.", mistake: "wrong-power", work: [`√${n} = ${num(Math.sqrt(n))}`] },
          ],
          typed: { unit: "times", hint: "Follow one clump. How much light does it give, and how much did the same molecules give before?" },
          solution: [`Follow the ${n} molecules of one clump.`, `Spread out, they scatter at random and give ${n} units of light.`, `In the clump they're shaken in step, so the waves add up to a height of ${n}, which gives ${num(n * n)} units.`, `${num(n * n)}/${n} = ${n} times as much.`],
          sense: "Nothing was added, and still it got so much brighter. That's why something clear turns milky when grains start to grow in it.",
          proof: () => together(ones(n)) / byChance(ones(n)),
        };
        const root = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20]), F = root * root;
        const [things, one] = r.pick([["equal radio masts, all in step,", "mast"], ["equal small dishes, all in step,", "dish"], ["equal molecules in one tiny clump", "molecule"], ["equal loudspeakers, all in step,", "loudspeaker"]] as const);
        return {
          question: `How many ${things} do you need to get ${num(F)} times the strength of a single ${one}, at a place where all their waves arrive together?`,
          right: { value: root, why: `In step the strength goes as the square of the number, and ${root}² = ${num(F)}.` },
          wrong: [
            { value: F, why: "That's how many you'd need with random timing. In step, far fewer will do.", mistake: "lamps-just-add", work: [`${num(F)} × 1 = ${num(F)}`] },
            { value: F / 2, why: "You halved it. But the number gets squared, so take the root.", mistake: "wrong-power", work: [`${num(F)}/2 = ${num(F / 2)}`] },
            { value: F * F, why: "That's upside down. The strength is the square of the number, so the number is the root.", mistake: "upside-down", work: [`${num(F)}² = ${num(F * F)}`] },
          ],
          typed: { unit: "", hint: "In step, the strength is the square of the number." },
          solution: [`In step the heights add, so N of them give a wave of height N.`, "The strength is the square, N².", `N² = ${num(F)}, so N = ${root}.`],
          sense: "This is why astronomers and radio stations get many small antennas to work together.",
          proof: () => { let count = 0; while (together(ones(count)) < F) count++; return count; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.pick([1.2, 1.25, 1.5, 1.6, 2, 2.5, 3, 4, 5]), start = r.pick([5, 8, 10, 12, 15, 20]), n = k ** 3, stuff = r.pick(["Water drops in rising steam", "Very fine oil drops in water", "Sulfur grains in a beaker", "Droplets in a fog that's just forming"]);
        // Above a radius of 30 nm the front and the back of a drop begin to get out of step for blue light.
        if (start * k > 30) return null;
        return {
          question: `${stuff} have a radius of ${start} nm. Small ones join into larger ones until the radius is ${num(start * k)} nm. That's still far smaller than a wave of light, and the total amount of stuff hasn't changed. How many times as much light gets scattered now?`,
          right: { value: n, why: `${stuff.startsWith("Sulfur") ? "A grain" : "A drop"} now holds ${num(k)}³ = ${num(n)} times as many molecules, so it scatters ${num(n)}² times as much. But there are ${num(n)} times fewer of them, so the total is ${num(n)} times as much.` },
          wrong: [
            { value: n * n, why: "That compares one new one with one old one. But there are fewer of them now, by the same factor that each one has grown.", mistake: "next-door", work: [`(${num(k)}³)² = ${num(n * n)}`] },
            { value: k * k, why: "You went by the area. But something this small doesn't catch light like a disk. All its molecules work together, and their number goes as the volume.", mistake: "wrong-power", work: [`${num(k)}² = ${num(k * k)}`] },
            { value: k, why: "You passed the factor for the radius along unchanged. But the number of molecules goes as the volume, which is the cube of the radius.", mistake: "grows-evenly", work: [`${num(start * k)}/${start} = ${num(k)}`] },
          ],
          typed: { unit: "times", hint: "How many times as many molecules are in each one now? What does that do to its light, and how many of them are left?" },
          solution: [`The radius is ${times(k)} as large, so each one has ${num(k)}³ = ${num(n, 4)} times the volume and the molecules.`, `Those are shaken in step, so one ${stuff.startsWith("Sulfur") ? "grain" : "drop"} scatters ${num(n, 4)}² = ${num(n * n)} times as much as an old one.`, `The amount of stuff is the same, so there are ${num(n, 4)} times fewer of them.`, `${num(n, 4)}²/${num(n, 4)} = ${num(n)} times as much light in all.`],
          sense: "This can't go on forever. When they get as large as a wave, front and back are out of step, and blue is the first to stop gaining.",
          // Another way: let an old drop hold 200 molecules, the whole stuff a million, and add up all the drops.
          proof: () => { const old = 200, now = old * n, drops = (hold: number) => (1e6 / hold) * together([hold]); return drops(now) / drops(old); },
        };
      }
      if (kind === 1) {
        const n = r.pick([5, 8, 10, 12, 15, 20, 30, 40, 50]), p = r.pick([10, 20, 25, 30, 40, 50, 60]), F = (p / 100) * n + 1 - p / 100;
        const what = r.pick(["water vapor", "a clear vapor", "dissolved sulfur", "a dissolved dye"]);
        return {
          question: `In ${what}, ${p} percent of the molecules gather into clumps of ${n}, much smaller than a wave of light. The others stay single. How many times as much light gets scattered now as before?`,
          right: { value: F, why: `The ${p} percent scatter ${n} times as well, which gives ${num((p / 100) * n)}. The single ones still give ${num(1 - p / 100)}, so together it's ${num(F)}.` },
          wrong: [
            { value: n, why: `That would be right if all of them had gathered, but only ${p} percent have.`, mistake: "one-part-only", work: [`${n}²/${n} = ${n}`] },
            { value: (p / 100) * n, why: "You left out the molecules that stay single. They keep scattering as before.", mistake: "one-part-only", work: [`${num(p / 100)} × ${n} = ${num((p / 100) * n)}`] },
            { value: (p / 100) * n * n + 1 - p / 100, why: `${n}² is what one clump gives, compared with one molecule. But each clump uses up ${n} molecules.`, mistake: "next-door", work: [`${num(p / 100)} × ${num(n * n)} + ${num(1 - p / 100)} = ${num((p / 100) * n * n + 1 - p / 100)}`] },
          ],
          typed: { unit: "times", hint: "Split the molecules into two groups. What does each group give now, compared with all of them before?" },
          solution: [`Take 100 molecules. Before, they gave 100 units of light.`, `Now ${p} of them are in clumps. A clump gives ${n}²/${n} = ${n} units per molecule, so these give ${p} × ${n} = ${num(p * n)}.`, `The other ${100 - p} still give ${100 - p}.`, `Together that's ${num(p * n + 100 - p)} units instead of 100, or ${num(F)} times as much.`],
          sense: `The ${p} percent in clumps give ${num(p * n)} of the ${num(p * n + 100 - p)} units, just because they're together.`,
          proof: () => { const groups = p, single = ((100 - p) / p) * n * p; return (groups * together(ones(n)) + single) / (groups * n + single); },
        };
      }
      const m = r.pick([2, 3, 4, 5, 6, 8, 10]), k = r.pick([1.5, 2, 2.5, 3, 4, 5]), far = r.pick([20, 30, 40, 50, 60, 80, 100, 150, 200]), M = m * k;
      if (!Number.isInteger(M)) return null;
      const [user, unit] = r.pick([["A probe in space can just hear them at", "million km"], ["A ship can just hear the signal at", "km"], ["The signal is just strong enough for a receiver at", "km"], ["An airplane can just receive them at", "km"]] as const);
      return {
        question: `${m} equal antennas in a row send in step. ${user} a distance of ${far} ${unit}, straight ahead. How far away could it be with ${M} of these antennas, each as strong as before? Answer in ${unit}.`,
        right: { value: far * k, why: `${times(k)} the antennas give ${times(k)} the field. The field falls as 1/r, so you get the same field ${times(k)} as far out, at ${num(far * k)} ${unit}.` },
        wrong: [
          { value: far * Math.sqrt(k), why: "You let the energy grow like the number of antennas. In step it grows like the square of the number.", mistake: "lamps-just-add", work: [`√${num(k)} = ${num(Math.sqrt(k), 4)}`, `${far} × ${num(Math.sqrt(k), 4)} = ${num(far * Math.sqrt(k))}`] },
          { value: far * k * k, why: "The energy straight ahead does grow as the square. But it also falls as the square of the distance, so the two squares undo each other.", mistake: "field-for-brightness", work: [`${far} × ${num(k)}² = ${num(far * k * k)}`] },
          { value: far, why: "More antennas in step do make the signal stronger, so it reaches farther.", mistake: "next-door", work: ["The same strength for each antenna, the same distance"] },
        ],
        typed: { unit, hint: "How does the energy straight ahead go with the number of antennas? And how does it go with the distance?" },
        solution: [`In step the energy goes as the square of the number: (${M}/${m})² = ${num(k * k)} times as much at the same place.`, "As you move away, the energy falls as 1/r².", `So it's back to the old value where r² is ${num(k * k)} times as large, which makes r ${times(k)} as large.`, `${far} × ${num(k)} = ${num(far * k)} ${unit}.`],
        sense: "The total power has only grown as the number of antennas. The rest comes from sending more of it straight ahead and less elsewhere.",
        proof: () => solve((d) => together(ones(M)) / (d * d) - together(ones(m)) / (far * far), far / 2, far * 20),
      };
    },
  },
  {
    id: "order-and-chance", name: "Why clear things stay dark from the side", concept: true,
    spot: "One beam shakes many atoms, and the question is whether you see light from the side. It could be a window, still water, a crystal, a dusty room or the open air.",
    teach: [
      "Sit beside a long row of drummers who all play the same beat, but each one starts a little later than the one before. Somewhere down the row there's one who hits just when the first one lifts the stick, and together they fill each other's gaps. Every drummer in the row has a partner like that, so you don't hear any beat at all.",
      "In glass, the light runs along the row and shakes each atom a bit later than the one before. Half a wave farther along, the shaking is exactly opposite, so seen from the side, that atom cancels the first. This only works if there's an atom in the right place. In glass and water there always is, because the atoms are packed so closely.",
      "Straight ahead it's different. An atom farther along is shaken later, but its light also has less far to go. The two make up for each other, so all the waves arrive in step there, and the beam goes on.",
      "Air isn't even. One small box might happen to hold 110 molecules and its partner box 95. The extra ones have no partner, so their light does come out the side. Those extras are what gives us the blue sky.",
    ],
    see: {
      demo: { plot: "array" },
      guess: "These antennas are half a wave apart in an even row, all in step. With 2 of them, some of the energy goes off at a slant of 45°. What happens there with 40 of them? Is there more, because there are more antennas, or less?",
      saw: "With 2 antennas, about a fifth of the full strength goes off at 45°. With 40 there's hardly anything left there, and nearly all of it goes straight across the row. The longer the even row, the better the canceling at a slant.",
    },
    plan: [
      "Ask what gets any light to the viewer at all. Something has to turn it aside.",
      "Look for the partner. Is there an atom half a wave farther along the beam whose light cancels the first?",
      "If the atoms are even and close together, the light to the side cancels, and only straight ahead is left.",
      "If some places happen to be fuller than others, the extra ones are left over. And if the whole piece is smaller than half a wave, there are no partners at all.",
    ],
    say: {
      ask: "Light shakes all the atoms in a window, and shaken atoms shine in all directions. So why doesn't the window glow from the side?",
      points: ["Each atom does send light to the side", "Half a wave farther along the beam another atom shakes the opposite way", "Seen from the side, the two cancel", "The atoms are so close and so even that each one has a partner like that"],
      model: "Every one of the atoms does send light sideways. But the beam reaches the atoms farther along a little later, and half a wave farther there's one that shakes exactly the opposite way. Seen from the side, its light cancels the light of the first. The atoms in glass are so close and so even that there's always a partner like that. Only straight ahead do all the waves arrive in step.",
    },
    step: "Why a window does not glow",
    before: { lesson: "refractive-index", what: "how light shakes the electrons in glass, and how their waves add to the beam" },
    make: fromCases({
      1: [
        (r) => {
          const [beam, stuff] = r.pick([["A sunbeam falls through a window into a room", "dust"], ["A laser pointer makes a dot on the wall", "chalk dust"], ["The light of a movie projector goes over your head to the screen", "smoke"], ["A lighthouse sends its beam over the sea at night", "mist"], ["The headlights of a car shine over an empty road", "fog"]] as const);
          return {
            question: `${beam}. When there's ${stuff} in the air, you can see the beam from the side. When the air is very clean, you hardly can. What does the ${stuff} do?`,
            right: ["It turns part of the light toward you", "Light that just passes by never gets into your eye. Something has to send it to you."],
            wrong: [["It gives color to the light, which had none before", "The light already has all its colors. What's missing is something to send it into your eye.", "colored-things"], ["It holds the light together, so that it doesn't run out along the way", "Light doesn't run out. With nothing in its way, the beam travels even better.", "runs-out"], ["Nothing. The beam is there to see either way, and you just don't always notice it", "You only see what goes into your eye. A beam that passes by in clean air stays dark for you.", "trusted-the-eye"]],
            solution: ["You only see something when light from it goes into your eye.", "The light in the beam is headed somewhere else, and in clean air it just keeps going.", `The ${stuff} scatters some of it in all directions, and part of that comes to you.`],
            sense: "In photographs from space, the sky beside the Sun is black, even though sunlight is passing through there.",
            because: `The spot where the beam lands gets a little darker when there's ${stuff} in the air. So the light you see from the side was taken out of the beam.`,
          };
        },
        (r) => {
          const [thing, name] = r.pick([["a window pane", "glass"], ["the wall of an aquarium", "glass"], ["a block of clear ice", "ice"], ["a glass of very clean, still water", "water"], ["a large clear crystal of salt", "salt"]] as const);
          return {
            question: `Light goes through ${thing} and shakes the electrons of every atom in it. Shaken electrons send out light in all directions. So why do you see hardly any from the side?`,
            right: ["Each atom's light is canceled by a partner half a wave farther along", "The atoms are so close together that there's always a partner. Only straight ahead do all the waves arrive in step."],
            wrong: [[`The light to the side gets used up in the ${name} before it gets out`, `Clear ${name} takes away hardly any light, or you couldn't see through it. The light to the side never forms.`, "runs-out"], ["There's no light to see, so the electrons aren't being shaken at all", "They are. If they weren't, light would go through as fast as through empty space, and it wouldn't bend.", "trusted-the-eye"]],
            solution: ["Every atom does send light to the side.", "The beam reaches atoms farther along a little later. Half a wave farther, the atom shakes exactly the opposite way.", "If you look from the side, both are equally far away, so their waves cancel.", "The atoms are close together and evenly spread, so every one of them has a partner like that."],
            sense: "Dust on the surface or a scratch does light up, because the even order ends there.",
            because: "If the light were turned aside, it would be missing from the beam. But the beam comes out almost as bright as it went in, apart from what the two surfaces reflect.",
          };
        },
        (r) => {
          const wave = r.pick([400, 420, 480, 500, 520, 600]), who = r.pick(PEOPLE);
          return {
            question: `A beam with a wavelength of ${wave} nm runs through a row of equal atoms. ${who} looks at the row from the side, from far away, and picks out two atoms that are ${wave / 2} nm apart along the beam. What does ${who} get from the two of them together?`,
            right: ["Nothing. Their waves cancel", `${wave / 2} nm is half a wave. The second atom is shaken half a cycle later, so it pushes down when the first one pushes up.`],
            wrong: [["Twice the light of one atom", "That would be right if their timing were random. But one beam shakes them both, with a fixed delay between them.", "lamps-just-add"], ["Four times the light of one atom", "That would be right if they were shaken at the same moment. The beam gets to the second one half a cycle later.", "always-in-step"]],
            solution: [`The beam takes half a cycle to go ${wave / 2} nm, because that's half of ${wave} nm.`, "So the second atom always shakes the opposite way.", `Both are equally far from ${who}, so the opposite waves arrive together and cancel.`],
            sense: `Two atoms a whole wave apart, ${wave} nm, would be in step again. But for each of them there's one in between that cancels it.`,
            because: `Freeze everything at one moment. The field of the beam points up at the first atom and down at the second, half a wave along. Equal pushes in opposite directions add up to nothing at the side.`,
          };
        },
        (r) => {
          const [clear, milky, bits] = r.pick([["a glass of clean water", "someone stirs in a few drops of milk", "tiny drops of fat"], ["the air over a lake in the evening", "fog forms", "small drops of water"], ["a clear soup", "someone stirs in some cream", "tiny drops of fat"], ["clean water in a tank", "fine clay is stirred up from the bottom", "small grains of clay"]] as const);
          return {
            question: `You shine a flashlight through ${clear} and look from the side. You can hardly see anything. Then ${milky}, and the beam lights up. What changed?`,
            right: [`There are ${bits} in it now, and nothing cancels their light`, "They're at random places, so their light to the side doesn't cancel the way it does in an even liquid."],
            wrong: [["There are far more molecules now, and each one gives its share", `There are hardly more than before. What matters is that some of them are now together in ${bits}.`, "lamps-just-add"], ["There's something white in it now, and it makes the light white", "The light was white before. Now it just gets turned aside.", "colored-things"]],
            solution: ["Before, the light to the side canceled almost everywhere, or there was very little of it.", `Now there are ${bits}, at random places.`, "They turn light aside, and nothing cancels it."],
            sense: "It doesn't take much, because molecules that are close together scatter in step.",
            because: "The beam gets weaker at the far end at the same moment. The light that goes off to the sides is exactly what the beam has lost.",
          };
        },
      ],
      2: [
        (r) => {
          const [gas, what] = r.pick([["the air of a whole room", "the faint blue light that it scatters"], ["a tall column of clear gas", "the light that it sends to the side"], ["a cubic kilometer of air", "its share of the blue of the sky"], ["the gas in a long glass tube", "the light that you see from the side"]] as const);
          return {
            question: `Imagine you could set out every molecule in ${gas} in perfectly even rows, far closer together than a wave of light is long. What happens to ${what}?`,
            right: ["It nearly vanishes", "Now every molecule has a partner half a wave farther along that cancels its light to the side. With random places, some had none."],
            wrong: [["It gets much stronger, because now they all work together", "They work together straight ahead. To the side, that same even order makes them cancel.", "always-in-step"], ["It stays the same, because there are as many molecules as before", "The number hasn't changed, but the places have. The light to the side came only from the unevenness.", "lamps-just-add"]],
            solution: ["Light goes to the side only from molecules that have no partner half a wave farther along.", "When the places are random, some spots are fuller than others, and the extra molecules have no partner.", "In even rows there aren't any extras, so to the side nearly everything cancels."],
            sense: "A clear crystal is exactly this case, and it's dark from the side.",
            because: "The beam would come out a little brighter at the far end than before, and if less is missing there, less went off to the side.",
          };
        },
        (r) => {
          const thing = r.pick(["a long tank of clean water", "a thick block of glass", "a long glass fiber", "a deep clear crystal"]);
          return {
            question: `A beam runs through ${thing}. The first atoms are shaken a little earlier than the last ones. So why do all their waves still arrive in step straight ahead?`,
            right: ["An atom farther along is shaken later, but its wave has less far to go", "The two make up for each other. The wave from the first atom travels side by side with the light that's on its way to shake the second."],
            wrong: [["The beam shakes all of them at the same moment", "It doesn't. The beam needs time to get from one atom to the next, and that's why they cancel to the side.", "always-in-step"], ["They don't. Ahead, their brightnesses add as if the timing were random", "Then light wouldn't bend or slow down in there. In fact, all the waves going straight ahead keep a fixed timing.", "lamps-just-add"]],
            solution: ["Take two atoms, one a bit farther along the beam.", "The light from the first one has to cover the distance between them. So does the beam, before it can shake the second.", "So both waves set out from the second atom at the same moment, and they travel on side by side."],
            sense: "This is why a beam comes out the far side of a thick piece of glass, instead of light going off in every direction.",
            because: "Picture two runners at the same speed. One starts later, but closer to the finish by exactly the distance the other has run by then, so they arrive together. That works for any distance between them.",
          };
        },
        (r) => {
          const root = r.pick([10, 20, 30, 50, 100]), n = root * root;
          return {
            question: `Gas molecules fly around at random, and a small box of the gas holds ${num(n)} of them on average. A partner box half a wave farther along cancels whatever is equal in both. How much light does the box send to the side, compared with a single molecule?`,
            right: [`About ${num(n)} times as much, from about ${root} extra molecules`, `The number is typically off by about √${num(n)} = ${root}. Those are in step, so their light is ${root}² = ${num(n)}.`],
            wrong: [[`About ${root} times as much, from about ${root} extra molecules`, "You have the right number of extras. But they're close together and shaken in step, so you still have to square the height.", "field-for-brightness"], [`About ${num(n * n)} times as much, because all of them are in step`, "They are, but the partner box cancels nearly all of that light. Only the extras count.", "always-in-step"]],
            solution: ["If both boxes held exactly the same number, nothing would be left over.", `But the numbers are random. With ${num(n)} on average, a box typically has about √${num(n)} = ${root} too many or too few.`, `Those extras are all in one small box, so they shine in step. Their wave is ${root} high, and its brightness is ${root}² = ${num(n)}.`],
            sense: `That's exactly what ${num(n)} separate molecules would give if each one shone by itself.`,
            because: `Try it with coins. Toss ${num(n)} of them many times, and the square of the difference between heads and tails is ${num(n)} on average.`,
          };
        },
        (r) => {
          const [where, how] = r.pick([["An undersea cable", "after a hundred kilometers"], ["A cable between two cities", "after a few dozen kilometers"], ["The link between two data centers", "after a few dozen kilometers"]] as const);
          return {
            question: `${where} carries light through fibers of the purest glass. There's no dirt in it, and it absorbs hardly any light. Still, the light is noticeably weaker ${how}. Why?`,
            right: ["The glass is slightly uneven, so the canceling isn't perfect", "Where the glass happens to be a bit denser or thinner, the partner doesn't quite match, and some light leaves the fiber."],
            wrong: [["Light gets tired and runs out after going that far", "Light crosses empty space for billions of years. Here, something turns part of it aside.", "runs-out"], ["Glass is a little green, and the color takes the light away", "That's true for window glass, which has iron in it. This glass is pure, so what's left is scattering.", "colored-things"]],
            solution: ["In perfectly even glass, all the light to the side would cancel.", "But glass was once a liquid, and when it became solid, small differences from place to place were frozen in.", "At those places a bit of light is left over to the side and leaves the fiber. Over many kilometers that adds up."],
            sense: "That's why these fibers use infrared light. This scattering goes as the fourth power of the frequency, so lower frequencies lose less.",
            because: "Send blue light through the same fiber, and it fades much sooner than red. That's the sign of scattering by things smaller than a wave.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 4, 5]);
          return {
            question: `You pump more of the same gas into a bottle of thin gas, until it holds ${num(k)} times as many molecules as before. They still fly around at random. How much light does the gas scatter to the side now, compared with before?`,
            right: [`${num(k)} times as much`, "The random extras give as much light as if every molecule shone by itself. So the light grows evenly with the number."],
            wrong: [[`${k * k} times as much, because they shine together`, "They would if they were in one clump much smaller than a wave. In a bottle most of the light cancels, and only the random extras are left.", "always-in-step"], [`${num(Math.sqrt(k))} times as much, because the extras grow as the root`, "The extras do grow as the root. But they shine in step, so you have to square that, which brings the number back.", "field-for-brightness"]],
            solution: [`A small box now holds ${num(k)} times as many molecules on average.`, `The random extras go as the root of the number, so there are √${k} times as many.`, `The extras shine in step, so their light goes as the square: ${num(k)} times as much.`],
            sense: "This is why the sky looks darker from a high mountain, where the air above you is thinner.",
            because: `Think of ${num(k)} bottles like the first one. Each one scatters its own share, and nothing connects their molecules.`,
          };
        },
      ],
      3: [
        (r) => {
          const fluid = r.pick(["carbon dioxide", "xenon", "ethane"]);
          return {
            question: `A closed glass tube holds ${fluid}, as clear as water. At one special temperature it suddenly turns milky, and a degree warmer it's clear again. Nothing was added. What happens at that temperature?`,
            right: ["Crowds and gaps as large as a wave form, so partners no longer match", "Where a dense crowd is half a wave from a gap, the two can't cancel, and a lot of light goes to the side."],
            wrong: [["More molecules come into the tube and scatter more light", "The tube is closed, so the number is the same. The molecules just crowd together differently.", "lamps-just-add"], ["A white substance forms and dissolves again", "You don't need a new substance. Uneven places in something clear are enough to make it look white.", "colored-things"]],
            solution: ["Normally the random crowds are tiny, and most of the light to the side cancels.", "Near this special point, it takes hardly anything to make the fluid denser or thinner, so large regions drift one way or the other.", "When those regions are as large as a wave, a place and its partner half a wave farther along are very different, and light to the side is left over."],
            sense: "It's milky instead of blue, because regions as large as a wave scatter all colors.",
            because: "Shake the tube or let it sit, and the milkiness still depends only on the temperature. So it comes from how the same molecules arrange themselves, not from anything new.",
          };
        },
        (r) => {
          const [crystal, wave] = r.pick([["salt", "0.15"], ["quartz", "0.15"], ["copper", "0.15"], ["diamond", "0.07"]] as const);
          return {
            question: `Visible light goes through a perfect crystal, and none comes out the side. But send X-rays with waves of ${wave} nm into a crystal of ${crystal}, whose layers of atoms are a few tenths of a nanometer apart, and they come off in a few sharp beams. Why doesn't visible light do that?`,
            right: ["The waves are so short that in some directions all layers are in step", "The path from one layer to the next can be a whole wave longer. A wave of light is a thousand times too long for that, so there's always a partner that cancels."],
            wrong: [["Each atom scatters X-rays by itself, so only the number of atoms counts", "Then the X-rays would come off in all directions alike. You only get sharp beams from waves in step.", "lamps-just-add"], ["X-rays shake all atoms in step, in every direction", "Then they'd come off everywhere, very strongly. They're only in step in a few directions, and in all the others they cancel.", "always-in-step"]],
            solution: ["Light going off to the side from one layer is canceled by another layer whose light arrives half a wave later. With waves of 500 nm there's always a layer like that.", "With X-rays, the distance from one layer to the next is about as large as the wave itself.", "So in a few directions the path gets longer by exactly one whole wave, or two. There all the layers are in step, and a beam comes off."],
            sense: "These beams show how the atoms are arranged. You met them in the lesson on diffraction.",
            because: "Try longer and longer waves. The angles of the beams get larger, until one wave is longer than twice the distance between the layers. Then there's no direction left for a beam.",
          };
        },
        (r) => {
          const where = r.pick(["In a very clear lake", "In the clear ocean far from any coast", "In a tank of the purest water"]);
          return {
            question: `${where}, a cubic meter holds about 1,300 times as many molecules as a cubic meter of air. Yet it scatters only about 200 times as much blue light. How can that be?`,
            right: ["The molecules are packed more evenly, so more of their light cancels", "When there's hardly any free space, there are fewer random extras."],
            wrong: [["It can't be. 1,300 times the molecules must give 1,300 times the light", "That works for a thin gas, where the molecules are at completely random places. In a liquid they're packed, and crowds and gaps are much smaller.", "lamps-just-add"], ["The light runs out in water before it can be scattered", "We're asking what one cubic meter does with the light that gets there. And light that's gone has to have gone somewhere.", "runs-out"]],
            solution: ["Only unevenness sends light to the side.", "In a gas, the number in a small box is typically off by the root of the number.", "A liquid is nearly full, so no box can hold many more or many fewer molecules than its neighbor.", "So there are fewer extras than in a gas with that many molecules, and each molecule scatters less."],
            sense: "Go one step further, to the even rows of a perfect crystal, and the light to the side nearly vanishes.",
            because: "Compare a half-empty bus with a full one. In the half-empty bus, there can be far more people on the left than on the right. In the full one there can't.",
          };
        },
        (r) => {
          const size = r.pick([10, 15, 20, 30]), stuff = r.pick(["glass", "quartz", "plastic"]);
          return {
            question: `A large block of clear ${stuff} sends almost no light to the side. What about a tiny bead of the same ${stuff}, only ${size} nm across, in light of 500 nm?`,
            right: ["It does send light to the side, with all its atoms in step", "A partner would have to be about half a wave away, and the bead ends long before that. So nothing in it cancels."],
            wrong: [["It sends none, because clear stuff turns no light aside, as the block shows", "In the block the light to the side cancels. That takes a partner half a wave farther along, and the bead is too small to hold one.", "trusted-the-eye"], ["It sends some, but only as much as its atoms would one by one", "They're all shaken at the same moment, so their waves add first. That gives far more than one by one.", "lamps-just-add"]],
            solution: ["In the block, every atom has a partner half a wave farther along. That's 250 nm away, or a bit less inside the material.", `The bead is only ${size} nm across, so no atom in it has a partner.`, "All its atoms are shaken at nearly the same moment, so their waves add first and get squared afterward."],
            sense: "This is why very fine clear powder in water looks bluish or white, while you see right through a clear block of the same stuff.",
            because: "Imagine the bead growing atom by atom. At first each new atom only adds to the others. The canceling doesn't start until the bead is about half a wave long.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} says, \"The light that the atoms in glass send to the side cancels, so energy gets destroyed there.\" What's wrong with that?`,
            right: ["That energy never leaves the beam. It all keeps going straight ahead", "The light to the side isn't made and then destroyed. The waves add up so that all the energy goes forward."],
            wrong: [["Nothing. In glass, some light always gets used up this way", "Clear glass lets nearly all of it through. Canceling to the side doesn't use anything up.", "runs-out"], ["Each atom sends its share to the side, so the energy is there. It's just too weak to see", "The shares don't add up the way they do for separate lamps. Where the waves cancel, no energy arrives, and no instrument would find any.", "lamps-just-add"]],
            solution: ["Waves that cancel in one direction add up in another.", "To the side, the atoms in glass are out of step, and no energy goes there.", "Straight ahead they're in step with the beam, and that's where all the energy goes."],
            sense: "Two radio masts do the same thing: silence in one direction, and four times the strength of one mast in another.",
            because: "Measure the beam before and after a clear block, and allow for what the two surfaces reflect. Nothing is missing, so nothing was destroyed.",
          };
        },
      ],
    }),
  },
  {
    id: "blue-over-red", name: "How strongly each color gets scattered",
    spot: "You compare two colors, wavelengths or frequencies, or you compare the frequency of the light with the natural frequency of the electrons it shakes.",
    teach: [
      "Take a child on a swing and push much too fast, ten little pushes in the time of one swing, and the swing hardly moves. Push very slowly, and it just follows your hand, a bit to one side and then a bit to the other. How far it goes depends on how hard you push, not on how slowly. Air is the second case. Its electrons have a very high natural frequency, in the ultraviolet, so visible light is a slow push for them, and blue and red light move them about equally far.",
      "But moving equally far doesn't mean giving off equal light. A swing that's just as wide and 1.5 times as fast gives 1.5 × 1.5 × 1.5 × 1.5 = 5 times as much. That's why blue beats red.",
      "With wavelengths, flip the fraction, because a longer wave means a lower frequency. Take 450 nm and 675 nm. The red wave is 1.5 times as long, so the blue one is scattered 5 times as strongly.",
      "This rule only works far below the electrons' natural frequency. At that frequency they swing wildly, and the target becomes huge. Far above it, as with X-rays, the spring no longer matters, and each electron is the same small target for every color.",
    ],
    see: {
      demo: { plot: "scattertarget" },
      guess: "Read off the target at 0.2 of the natural frequency, then double that to 0.4. How many times as large will the target be: 2, 4 or 16 times? Then look at 1 and at 3.",
      saw: "It goes from 0.0017 to 0.035, about 20 times as much. The fourth power alone would give 16, and the rest is there because 0.4 is already a bit closer to the electron's natural frequency. At 1 there's a high peak, 6.25 times as large as for a free electron. At 3 the curve is down to about 1.24, on its way to 1, the value for a free electron.",
    },
    plan: [
      "Compare the light with the electrons' natural frequency. If it's much lower, use the fourth power. If it's much higher, all colors are the same. If they're equal, the target is huge.",
      "For the fourth power, find how many times as high the frequency is. With wavelengths, that's long ÷ short.",
      "Square that factor, and then square the result.",
      "Check the direction. The shorter wave has to come out stronger.",
    ],
    say: {
      ask: "Blue light has only about one and a half times the frequency of red. So why is it scattered about five times as strongly?",
      points: ["Both colors move the electrons in air about equally far", "Blue does it 1.5 times as often", "The acceleration goes as the square of that, 2.25", "The light goes as the square of the acceleration, about 5"],
      model: "The electrons in air have a much higher natural frequency, so blue and red light push them about equally far. But blue pushes them back and forth one and a half times as often. The frequency counts twice in the acceleration, so that's more than twice as large. And the light they give off goes as the square of the acceleration, which makes it about five times as much.",
    },
    step: "The blue sky",
    before: { lesson: "refractive-index", what: "how far an electron on a spring swings when light pushes it" },
    make: (r, level): Made | null => {
      const FAR = pace(5);
      if (level === 1) {
        const k = r.pick([1.1, 1.2, 1.25, 1.3, 1.4, 1.5, 1.6, 1.7, 1.75, 1.8, 2, 2.5, 3]), F = k ** 4, kind = r.int(0, 3), down = r.chance(0.35);
        const [text, longer] = ([
          [`Light of one color has ${times(k)} the frequency of light of another color. Both shine into clean air with the same strength.`, false],
          [`Two lamps of equal strength shine into clean air. The waves of the second one are ${times(k)} as long.`, true],
          [`Two radar beams of equal strength hit a rain shower. The drops are much smaller than either wave. The waves of the second radar are ${times(k)} as long.`, true],
          [`The grains in thin smoke are far smaller than a wave of light. Red light and infrared light of the same strength shine into it, and the infrared waves are ${times(k)} as long as the red ones.`, true],
        ] as const)[kind];
        const fast = ["the light with the higher frequency", "the light of the first lamp", "the first radar beam", "the red light"][kind], slow = ["the other light", "the light of the second lamp", "the second beam", "the infrared light"][kind];
        return {
          question: `${text} ${down ? `How many times less strongly is ${slow} scattered than ${fast}?` : `How many times as strongly is ${fast} scattered as ${slow}?`}`,
          right: { value: F, why: `Scattering goes as the fourth power of the frequency: ${num(k)}⁴ = ${num(F)}.${longer ? " The shorter wave has the higher frequency." : ""}` },
          wrong: [
            { value: k, why: "You let the scattering grow evenly with the frequency, but it grows as the fourth power.", mistake: "grows-evenly", work: [`${times(k)} the frequency, ${times(k)} the light`] },
            { value: k * k, why: "That's the factor for the acceleration of the electrons. The light goes as the square of that.", mistake: "wrong-power", work: [`${num(k)}² = ${num(k * k)}`] },
            { value: 1 / F, why: `That's upside down. The ${longer ? "shorter wave has the higher frequency, so it" : "light with the higher frequency"} is scattered more, not less.`, mistake: "wave-or-frequency", work: [`1/${num(k)}⁴ = ${num(1 / F)}`] },
            { value: 4 * k, why: `You multiplied by 4. The fourth power means you use ${num(k)} as a factor four times.`, mistake: "wrong-power", work: [`4 × ${num(k)} = ${num(4 * k)}`] },
          ],
          typed: { unit: "times", hint: "For the fourth power, square the factor, and then square the result." },
          solution: [longer ? `Both travel at the speed of light, so waves ${times(k)} as long mean a frequency ${times(k)} smaller.` : `One light has ${times(k)} the frequency of the other, and both are far below the natural frequency of the electrons in air.`, `${kind < 2 ? "The molecules are" : kind === 2 ? "The drops are" : "The grains are"} much smaller than a wave, so scattering goes as the fourth power of the frequency.`, `${num(k)}² = ${num(k * k, 4)}, and ${num(k * k, 4)}² = ${num(F)}.`],
          sense: kind === 2 ? "So a weather radar with short waves picks up even light rain, while one with long waves sees through it to the heavy rain behind." : kind === 3 ? "That's why infrared cameras can see through thin smoke and haze." : "A small difference in color becomes a big difference in scattering.",
          // Another way: drive an electron on a stiff spring with both and add up what it sends out.
          proof: () => target(FAR * 0.01 * k, FAR) / target(FAR * 0.01, FAR),
        };
      }
      if (level === 2) {
        const colors = [["violet", 400], ["violet", 410], ["violet", 420], ["blue", 440], ["blue", 450], ["blue", 460], ["blue", 470], ["green", 520], ["green", 530], ["green", 550], ["yellow", 580], ["orange", 600], ["orange", 610], ["red", 650], ["red", 660], ["red", 680], ["red", 700], ["infrared", 850], ["infrared", 1000]] as const;
        const i = r.int(0, colors.length - 2), j = r.int(i + 1, colors.length - 1), [a, wa] = colors[i], [b, wb] = colors[j], k = wb / wa, F = k ** 4;
        if (a === b || k < 1.12) return null;
        const percent = r.chance(0.4), V = percent ? 100 / F : F;
        return {
          question: percent ? `Equal amounts of ${a} light (${wa} nm) and ${b} light (${num(wb)} nm) shine into clean air. If 100 units of the ${a} light are scattered, how many units of the ${b} light are?` : `Equal amounts of ${a} light (${wa} nm) and ${b} light (${num(wb)} nm) shine into clean air. How many times as strongly is the ${a} light scattered?`,
          right: { value: V, why: `The ${b} wave is ${num(wb)}/${wa} = ${num(k, 4)} times as long, so ${a} is scattered (${num(wb)}/${wa})⁴ = ${num(F, 4)} times as strongly${percent ? `. That leaves 100/${num(F, 4)} = ${num(V)} units of ${b}` : ""}.` },
          wrong: percent ? [
            { value: 100 / k, why: "You let it go evenly with the wavelength, but it goes as the fourth power.", mistake: "grows-evenly", work: [`100 × ${wa}/${num(wb)} = ${num(100 / k)}`] },
            { value: 100 / k ** 2, why: "That's only the square. You already need that for the acceleration, and the light squares it again.", mistake: "wrong-power", work: [`100 × (${wa}/${num(wb)})² = ${num(100 / k ** 2)}`] },
            { value: 100 * F, why: `The longer wave has the lower frequency, so it's scattered less. Your answer makes ${b} stronger than ${a}.`, mistake: "wave-or-frequency", work: [`100 × ${num(F, 4)} = ${num(100 * F, 4)}`] },
          ] : [
            { value: k, why: "That's how many times as long the wave is. Scattering goes as the fourth power of that.", mistake: "grows-evenly", work: [`${num(wb)}/${wa} = ${num(k)}`] },
            { value: k * k, why: "That's the factor for the acceleration. The light goes as its square.", mistake: "wrong-power", work: [`(${num(wb)}/${wa})² = ${num(k * k)}`] },
            { value: 1 / F, why: `That's upside down. It tells you how strongly ${b} is scattered compared with ${a}.`, mistake: "wave-or-frequency", work: [`(${wa}/${num(wb)})⁴ = ${num(1 / F)}`] },
            { value: 4 * k, why: "The 4 is a power, not a factor.", mistake: "wrong-power", work: [`4 × ${num(k, 4)} = ${num(4 * k)}`] },
          ],
          typed: { unit: percent ? "units" : "times", hint: "Which one has the higher frequency, and by what factor? Then take the fourth power." },
          solution: [`All light travels at the same speed, so the frequency of ${a} is ${num(wb)}/${wa} = ${num(k, 4)} times that of ${b}.`, "The electrons in air have a much higher natural frequency, so scattering goes as the fourth power of the frequency.", `${num(k, 4)}² = ${num(k * k, 4)}, and ${num(k * k, 4)}² = ${num(F, 4)}.`, ...(percent ? [`So for 100 units of ${a} there are 100/${num(F, 4)} = ${num(V)} units of ${b}.`] : [])],
          sense: percent ? `It should be less than 100, because ${b} has the longer wave.` : `It should be more than 1, because ${a} has the shorter wave. The real sky also depends on how much of each color the Sun sends.`,
          proof: () => { const ratio = target(pace(wa), FAR) / target(pace(wb), FAR); return percent ? 100 / ratio : ratio; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const from = r.pick([400, 420, 450, 470, 500, 550, 589]), f = r.pick([2, 3, 4, 5, 6, 8, 10, 16, 20]), wave = from * f ** 0.25, half = f === 2 ? "half" : `only ${{ 3: "a third", 4: "a quarter", 5: "a fifth", 6: "a sixth", 8: "an eighth", 10: "a tenth", 16: "a sixteenth", 20: "a twentieth" }[f]}`;
        return {
          question: `Clean air scatters light of ${from} nm with a certain strength. Which wavelength does it scatter ${half} as strongly, in nanometers?`,
          right: { value: wave, why: `The wavelength has to grow by the fourth root of ${f}, which is ${num(f ** 0.25, 4)}: ${from} × ${num(f ** 0.25, 4)} = ${num(wave, 4)} nm.` },
          wrong: [
            { value: from * f, why: "You made the wave longer by the whole factor. That would cut the scattering far too much, because it goes as the fourth power.", mistake: "grows-evenly", work: [`${from} × ${f} = ${num(from * f)} nm`] },
            { value: from * Math.sqrt(f), why: `One square root only undoes a square. For a fourth power, take the root again.`, mistake: "wrong-power", work: [`${from} × √${f} = ${num(from * Math.sqrt(f), 4)} nm`] },
            { value: from / f ** 0.25, why: "You went to a shorter wave, which is scattered more, not less.", mistake: "wave-or-frequency", work: [`${from}/${num(f ** 0.25, 4)} = ${num(from / f ** 0.25)} nm`] },
          ],
          typed: { unit: "nm", hint: "Should it be longer or shorter? And which factor, to the fourth power, gives this ratio?" },
          solution: ["Less scattering means slower shaking, so we need a longer wave.", `The factor k has to satisfy k⁴ = ${f}, so take the root twice: √${f} = ${num(Math.sqrt(f), 4)}, and √${num(Math.sqrt(f), 4)} = ${num(f ** 0.25, 4)}.`, `${from} × ${num(f ** 0.25, 4)} = ${num(wave, 4)} nm.`],
          sense: `Check it: (${num(wave, 4)}/${from})⁴ is about ${f}.`,
          proof: () => solve((w) => target(pace(w), pace(5)) * f - target(pace(from), pace(5)), from, from * 3),
        };
      }
      if (kind === 1) {
        const own = r.pick([60, 70, 80, 90, 100, 110, 120, 130, 150]), k = r.pick([2, 2.5, 3, 4, 5, 6]), wave = own * k, F = (k * k - 1) ** 2;
        return {
          question: `The natural frequency of an electron in a molecule corresponds to a wavelength of ${own} nm. Light of ${num(wave)} nm shines on it. How many times smaller is its target than that of a free electron?`,
          right: { value: F, why: `The factor is ω⁴/(ω₀² − ω²)². The electron's natural frequency is ${times(k)} that of the light, so the factor is 1/(${num(k)}² − 1)² = 1/${num(F)}.` },
          wrong: [
            { value: k ** 4, why: "That's the plain fourth power, which only works far below the natural frequency. Here the light is close enough that the 1 in the bracket matters.", mistake: "one-part-only", work: [`${num(k)}⁴ = ${num(k ** 4)}`] },
            { value: k * k - 1, why: "That's the factor for the swing. The light goes as the square of it.", mistake: "field-for-brightness", work: [`${num(k)}² − 1 = ${num(k * k - 1)}`] },
            { value: k, why: "You compared the wavelengths and stopped there. The target changes much faster than that.", mistake: "grows-evenly", work: [`${num(wave)}/${own} = ${num(k)}`] },
          ],
          typed: { unit: "times", hint: "The factor is ω⁴/(ω₀² − ω²)². If you take ω = 1, how large is ω₀?" },
          solution: [`Let's measure frequencies in units of the light, so ω = 1. The electron's own wavelength is ${times(k)} shorter, so ω₀ = ${num(k)}.`, `The factor ω⁴/(ω₀² − ω²)² becomes 1/(${num(k)}² − 1)² = 1/${num(k * k - 1)}².`, `That's 1/${num(F)}. A free electron has the factor 1, so this target is ${num(F)} times smaller.`],
          sense: "The spring holds the electron back. A free electron has nothing holding it, so it swings farther.",
          proof: () => target(pace(1), pace(10000)) / target(pace(wave), pace(own)),
        };
      }
      const [name, nm] = r.pick([["sodium", 589], ["rubidium", 780], ["cesium", 852], ["calcium", 423], ["strontium", 461], ["lithium", 671], ["potassium", 767], ["ytterbium", 399], ["barium", 553], ["magnesium", 285], ["mercury", 254], ["indium", 410], ["chromium", 425], ["aluminum", 396], ["silver", 328]] as const), side = r.chance(0.5), um = nm / 1000, S = (3 * um * um) / (2 * Math.PI), V = side ? Math.sqrt(S) * 1000 : S;
      return {
        question: `Light of ${nm} nm falls on an atom of ${name}, exactly at its natural frequency. Only its own light slows the electron down, so its target is 3 λ²/(2π). ${side ? "If you draw this target as a square, how long is each side, in nanometers?" : "How large is that in square micrometers (thousandths of a millimeter, squared)?"}`,
        right: { value: V, why: side ? `3 × ${nm}²/(2π) is ${num(S * 1e6, 4)} square nanometers, and the root of that is ${num(V)} nm.` : `λ is ${num(um)} micrometers: 3 × ${num(um)}²/(2π) = ${num(S)}.` },
        wrong: side ? [
          { value: (3 * nm) / (2 * Math.PI), why: "You only took the root of λ². The 3 and the 2π are under the root too.", mistake: "one-part-only", work: [`3 × ${nm}/(2π) = ${num((3 * nm) / (2 * Math.PI))}`] },
          { value: S * 1e6, why: "That's the area. The side of the square is its root.", mistake: "next-door", work: [`3 × ${nm}²/(2π) = ${num(S * 1e6, 4)}`] },
          { value: 0.3, why: "That's about the size of the atom itself. The target tells you how much light it scatters, and at its natural frequency that's far more.", mistake: "next-door", work: ["The atom is about 0.3 nm across."] },
        ] : [
          { value: um * um, why: "You left out the factor 3/(2π).", mistake: "one-part-only", work: [`${num(um)}² = ${num(um * um)}`] },
          { value: (3 * um) / (2 * Math.PI), why: "The wavelength has to be squared, or the result isn't an area.", mistake: "grows-evenly", work: [`3 × ${num(um)}/(2π) = ${num((3 * um) / (2 * Math.PI))}`] },
          { value: (3 * um * um) / 2, why: "You left out the π in the bottom.", mistake: "one-part-only", work: [`3 × ${num(um)}²/2 = ${num((3 * um * um) / 2)}`] },
        ],
        typed: { unit: side ? "nm" : "square micrometers", hint: side ? "Find the area first. The side of a square is the root of its area." : "Turn the wavelength into micrometers first. One micrometer is 1,000 nm." },
        solution: side ? [`λ² = ${nm}² = ${num(nm * nm)} square nanometers.`, `3 × ${num(nm * nm)}/(2π) = ${num(S * 1e6, 4)} square nanometers, and that's the target.`, `A square with this area has a side of √${num(S * 1e6, 4)} = ${num(V)} nm.`] : [`${nm} nm is ${num(um)} micrometers, and squared that's ${num(um * um, 4)}.`, `3 × ${num(um * um, 4)} = ${num(3 * um * um, 4)}.`, `Divide by 2π = 6.283, and you get ${num(S)} square micrometers.`],
        sense: "The atom itself is only a few tenths of a nanometer across. At its natural frequency it catches light from an area hundreds of thousands of times its own size, or even more.",
        // Another way: an electron at its own rhythm swings until the push brings in just what its light takes away.
        proof: () => {
          const w = pace(nm), x = 1e-12, drag = sent(CHARGE, x, w) / (0.5 * ELECTRON * w * w * x * x), field = 1, x0 = (CHARGE * field) / (ELECTRON * drag * w);
          const area = (sent(CHARGE, x0, w) / (0.5 * EPSILON * LIGHT * field * field)) * 1e12;
          return side ? Math.sqrt(area) * 1000 : area;
        },
      };
    },
  },
  {
    id: "how-far", name: "Targets, and how far light gets",
    spot: "The question gives you molecules per cubic meter, a cross section σ or a typical distance L, or asks what's left of a beam after some distance through air or fog.",
    teach: [
      "Imagine walking through the woods with your eyes shut. How far do you get before you bump into a tree? That depends on how many trees there are on each square meter, and on how thick they are. With twice as many trees you only get half as far, and if they're also twice as thick, a quarter as far.",
      "For light, the molecules are the trees, and their thickness is the target σ, an area. Look into a box of air one meter long, with an opening of one square meter. It holds N molecules, and their targets together cover N σ. If that's 0.01 square meters, a hundredth of the light gets hit in each meter, so the typical distance is 100 m: L = 1/(N σ).",
      "Not all the light is gone after that, because the targets are at random places and some hide behind others. Each meter takes a hundredth of what reaches it. After 100 m you've multiplied by 0.99 a hundred times, which leaves 0.37. After 200 m it's 0.37 × 0.37 = 0.14.",
      "Every color has its own L, because σ goes as the fourth power of the frequency. In clean air it's about 40 km for blue light and more than 200 km for red.",
    ],
    see: {
      demo: { plot: "scatter" },
      guess: "Here the thickness is measured in typical distances for light at 400 nm. Set it to 1. How much of that light is left in the direct beam: nothing, or some? Then set it to 2.",
      saw: "At a thickness of 1, the curve for the beam is still at 0.37 at 400 nm. At 2 it's at 0.14, which is 0.37 × 0.37, and it never reaches zero. Meanwhile at the red end, at 700 nm, 81 percent of the beam is still there.",
    },
    plan: [
      "Find N σ, the targets in a cubic meter times the size of each. That's the fraction of the light that gets hit in each meter.",
      "The typical distance is L = 1/(N σ), in meters.",
      "If it's another color, change σ or L with the fourth power first.",
      "After a distance x, the fraction left is e^(−x/L). That's a factor of 0.37 for each L.",
    ],
    say: {
      ask: "Air lets blue light go about 40 km before most of it is scattered. So is all of it gone after 40 km?",
      points: ["No, 37 percent is still left", "The molecules are at random places and leave gaps", "Each layer takes the same fraction of what reaches it", "After another 40 km, 37 percent of that is left"],
      model: "No. The 40 km is how far you'd have to go until all the targets together had the same area as the whole opening. But they're at random places, some behind others, so there are gaps. Each layer only takes a small fraction of what still reaches it. After 40 km a bit more than a third of the beam is left, after 80 km about a seventh, and it never gets to zero.",
    },
    step: "How far does light get?",
    before: { lesson: "transients", what: "how something fades when it loses the same fraction in every step, and where 1/e or 37 percent comes from" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const flow = r.pick([50, 100, 200, 250, 400, 500, 800, 1000]), out = r.pick([0.2, 0.5, 1, 2, 4, 5, 10, 20]), area = (out / flow) * 1e4;
          if (area < 1 || area > 1500) return null;
          const thing = r.pick(["A small cloud of dust", "A puff of smoke", ...(area <= 60 ? ["A glass of water with a little milk in it"] : ["A swarm of tiny flies", "A small patch of fog"])]);
          return {
            question: `Light delivers ${num(flow)} W to each square meter. ${thing} scatters ${num(out)} W of it in all directions. How large a target is that, in square centimeters?`,
            right: { value: area, why: `${num(out)}/${num(flow)} = ${num(out / flow)} square meters, and there are 10,000 square centimeters in a square meter.` },
            wrong: [
              { value: out / flow, why: "That's in square meters. The question asks for square centimeters.", mistake: "lost-units", work: [`${num(out)}/${num(flow)} = ${num(out / flow)}`] },
              { value: flow / out, why: "That's upside down. Something that scatters more light has to be a larger target.", mistake: "upside-down", work: [`${num(flow)}/${num(out)} = ${num(flow / out)}`] },
              { value: (out / flow) * 100, why: "A square meter is 100 cm wide and 100 cm high, so it has 100 × 100 square centimeters.", mistake: "lost-units", work: [`${num(out / flow)} × 100 = ${num((out / flow) * 100)}`] },
            ],
            typed: { unit: "cm²", hint: "How much of a square meter would have to catch the light to collect this power?" },
            solution: ["The target is the area that would collect exactly this much light if it caught everything that falls on it.", `${num(out)} W is ${num(out)}/${num(flow)} = ${num(out / flow)} of what one square meter gets, so the target is ${num(out / flow)} m².`, `Multiply by 10,000, and that's ${num(area)} cm².`],
            sense: "This tells you how much light the thing scatters. The thing itself may be larger or smaller.",
            // Another way: cover the opening with small squares of 1 cm² until they have caught enough.
            proof: () => { let caught = 0, squares = 0; while (caught < out - 1e-9) { caught += (flow / 1e4) * 0.01; squares += 0.01; } return squares; },
          };
        }
        const [place, per, size, n] = kind === 1
          ? r.pick([["a light fog", "drops", r.pick([1.5, 2, 2.5, 3, 4]), r.pick([2, 3, 4, 5, 6, 8, 10])], ["a thick fog", "drops", r.pick([1.5, 2, 2.5, 3, 4]), r.pick([25, 30, 40, 50, 60, 80, 100])]] as const)
          : (["thin smoke", "grains", r.pick([0.5, 0.8, 1, 2, 4]), r.pick([1000, 2000, 2500, 4000, 5000, 8000, 10000])] as const);
        // Fog: ten millions of drops or more in a cubic meter, each a target of some 10⁻¹⁰ m². Smoke: many more grains, each far smaller.
        const N = n * 1e7, sigma = size * (kind === 1 ? 1e-10 : 1e-13), L = 1 / (N * sigma), each = num(N), small = num(sigma);
        return {
          question: `A cubic meter of ${place} holds ${each} ${per}. To light, each one is a target of ${small} m². What is the typical distance L that light gets, in meters?`,
          right: { value: L, why: `In each meter the targets cover N σ = ${num(N * sigma)} of the opening, so L = 1/${brackets(num(N * sigma))} = ${num(L)} m.` },
          wrong: [
            { value: N * sigma, why: "That's the fraction that gets hit in each meter. The distance is one divided by it.", mistake: "next-door", work: [`${each} × ${small} = ${num(N * sigma)}`] },
            { value: L * 10, why: "Your method is right, but a power of ten got lost. Add up the powers again.", mistake: "lost-units", work: [`1/${brackets(num((N * sigma) / 10))} = ${num(L * 10)} m`] },
            { value: N / sigma, why: "You divided one by the other. But a larger target has to make the distance shorter too, so both belong in the bottom.", mistake: "upside-down", work: [`${brackets(each)}/${brackets(small)} = ${num(N / sigma)}`] },
          ],
          typed: { unit: "m", hint: "What part of the opening do the targets in one meter cover? After how many meters would that be all of it?" },
          solution: [`Look through an opening of one square meter. In each meter behind it there are ${each} ${per}.`, `Together they cover ${each} × ${small} = ${num(N * sigma)} m² of the opening.`, `L is the length at which they'd cover all of it: 1/${brackets(num(N * sigma))} = ${num(L)} m.`],
          sense: L < 100 ? (kind === 1 ? "In fog like that you only see the nearest cars, so drive slowly." : "So the smoke isn't all that thin. Within a hundred meters, most of the light is gone from the beam.") : L < 1500 ? "You can still see the houses at the end of the street, but not the hills." : "The air still looks nearly clear, but distant things look pale.",
          // Another way: go meter by meter and add up the targets until they would cover the opening.
          proof: () => { let covered = 0, way = 0; const step = L / 1000; while (covered < 1) { covered += N * step * sigma; way += step; } return way; },
        };
      }
      const gases = [["clean air", 1.0, "blue light"], ["nitrogen", 0.51, "green light"], ["argon", 0.45, "green light"], ["carbon dioxide", 1.24, "green light"], ["methane", 1.25, "green light"]] as const;
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind < 2) {
          const [gas, size, color] = r.pick(gases), high = kind === 1, n = high ? r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]) : r.pick([2.4, 2.5, 2.7]), N = n * 1e25, km = 1 / (N * size * 1e-30) / 1000;
          // 2 × 10²⁵ is the air at 2 km, 10²⁵ at 9 km and 0.5 × 10²⁵ at 13 km.
          const where = high ? (gas === "clean air" ? (n < 1 ? r.pick(["High up, where airplanes fly", "Far above all mountains"]) : n < 1.4 ? r.pick(["On one of the highest mountains", "High up in the air"]) : r.pick(["On a high mountain", "A few kilometers above the ground"])) : "In a long tube at low pressure") : gas === "clean air" ? "Near the ground" : "In a long tube at normal air pressure";
          return {
            question: `${where}, a cubic meter of ${gas} holds ${num(n)} × 10²⁵ molecules. For ${color} each one is a target of ${num(size)} × 10⁻³⁰ m². What is the typical distance L that this light gets, in kilometers?`,
            right: { value: km, why: `In each meter N σ = ${num(n * size)} × 10⁻⁵ of the light gets hit, so L = 1/(${num(n * size, 4)} × 10⁻⁵) = ${num(km * 1000, 4)} m, or ${num(km)} km.` },
            wrong: [
              { value: km * 1000, why: "That's in meters. The question asks for kilometers.", mistake: "lost-units", work: [`L = ${num(km * 1000, 4)} m`] },
              { value: N * size * 1e-30, why: "You multiplied and stopped there. N σ tells you what fraction of the light gets hit in each meter. The distance is one divided by it.", mistake: "next-door", work: [`${num(n)} × 10²⁵ × ${num(size)} × 10⁻³⁰ = ${num(n * size)} × 10⁻⁵`] },
              { value: km / 10, why: "The digits are right, but a power of ten got lost. 25 − 30 is −5.", mistake: "lost-units", work: [`1/(${num(n * size, 4)} × 10⁻⁴) = ${num(km * 100, 4)} m`] },
            ],
            typed: { unit: "km", hint: "Multiply the two numbers. Then divide 1 by the result, and turn meters into kilometers." },
            solution: [`In each meter the targets cover N σ = ${num(n)} × 10²⁵ × ${num(size)} × 10⁻³⁰ = ${num(n * size, 4)} × 10⁻⁵ of the opening.`, `L = 1/(${num(n * size, 4)} × 10⁻⁵) = ${num(km * 1000, 4)} m.`, `That's ${num(km)} km.`],
            sense: high ? "There are fewer molecules, so the light gets farther than it would at normal pressure, where it's some tens of kilometers." : "It takes tens of kilometers of gas to scatter most of the light, so the gas in a single room does almost nothing.",
            proof: () => { let left = 1, way = 0; const step = km / 2000; while (left > 1 / Math.E) { left -= left * N * size * 1e-30 * step * 1000; way += step; } return way; },
          };
        }
        const L = r.pick([10, 20, 24, 25, 30, 40, 50, 80, 100, 200]), k = r.pick([0.25, 0.5, 1.5, 2, 2.5, 3]), x = L * k, left = 100 * Math.exp(-k), where = r.pick(x <= 40 ? ["through clean air", "across a valley", "over a plain on a clear day", "over the sea in clean air"] : ["through clean air", "through air as clean and dense as at the ground"]);
        if (x > 400) return null;
        return {
          question: `For light of a certain color, the typical distance in clean air is ${L} km. A beam travels ${num(x)} km ${where}. What percentage of it is left?`,
          right: { value: left, why: `${num(x)} km is ${num(k)} times the typical distance, and e to the power −${num(k)} is ${num(left / 100)}.` },
          wrong: [
            ...(k < 1 ? [{ value: 100 * (1 - k), why: "You took away the same amount for each kilometer. But each layer takes a fraction of what still reaches it, and that keeps shrinking.", mistake: "all-gone", work: [`${num(x)}/${L} = ${num(k)}`, `100 × (1 − ${num(k)}) = ${num(100 * (1 - k))}`] }] : [{ value: 36.8 / k, why: `You divided 36.8 by ${num(k)}. But each typical distance multiplies by 0.368 again.`, mistake: "all-gone", work: [`36.8/${num(k)} = ${num(36.8 / k)}`] }]),
            { value: 100 - left, why: "That's the part that got turned aside. The question asks for what's left in the beam.", mistake: "sky-or-beam", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
            { value: 36.8, why: `37 percent is left after one typical distance. This beam travels ${num(k)} times that.`, mistake: "next-door", work: ["e⁻¹ = 0.37"] },
          ],
          typed: { unit: "%", hint: "How many typical distances does the beam travel? Each one leaves a factor of 1/e." },
          solution: [`${num(x)}/${L} = ${num(k)}, so the beam travels ${num(k)} times the typical distance.`, "Every layer takes the same fraction of what reaches it, so what's left is e^(−x/L).", `e to the power −${num(k)} is ${num(left / 100)}, which is ${num(left)} percent.`],
          sense: k > 1 ? "It's farther than one typical distance, so less than 37 percent is left, but there's still some." : "It's less than one typical distance, so more than 37 percent is left.",
          proof: () => 100 * throughLayers(k),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const wave = r.pick([450, 480, 500, 550, 580, 600, 650, 700]), x = r.pick([24, 30, 40, 48, 60, 80, 100, 120, 150, 200, 300]), k4 = (wave / 400) ** 4, L = 24 * k4, left = 100 * Math.exp(-x / L), wrongL = 24 * (wave / 400);
        if (left < 2 || left > 93) return null;
        const story = r.pick([`Light from the low Sun crosses the equivalent of ${x} km of air as dense as at the ground.`, ...(x <= 80 ? [`A lamp shines on a mountain ${x} km away, and the air is clean.`, `A beam goes from one hilltop to another, ${x} km away, through clean air.`] : [])]);
        return {
          question: `${story} For light of 400 nm the typical distance L is 24 km. What percentage of the ${wave} nm light is left in the beam?`,
          right: { value: left, why: `The wave is ${num(wave / 400)} times as long, so L is ${num(wave / 400)}⁴ = ${num(k4, 4)} times as long: ${num(L, 4)} km. Then e to the power −${x}/${num(L, 4)} is ${num(left / 100)}.` },
          wrong: [
            { value: 100 * Math.exp(-x / 24), why: "That's what's left of the 400 nm light. A longer wave gets much farther.", mistake: "one-part-only", work: [`e^(−${x}/24) = ${num(Math.exp(-x / 24))}`] },
            { value: 100 * Math.exp(-x / wrongL), why: "You let the distance grow evenly with the wavelength, but it grows as the fourth power.", mistake: "grows-evenly", work: [`L = 24 × ${num(wave / 400)} = ${num(wrongL, 4)} km`, `e^(−${x}/${num(wrongL, 4)}) = ${num(Math.exp(-x / wrongL))}`] },
            { value: 100 - left, why: "That's the part that got turned aside, and it lights the sky for somebody else.", mistake: "sky-or-beam", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
            ...(x < L ? [{ value: 100 * (1 - x / L), why: "You took away the same amount for each kilometer. But each layer takes a fraction of what still reaches it.", mistake: "all-gone", work: [`100 × (1 − ${x}/${num(L, 4)}) = ${num(100 * (1 - x / L))}`] }] : []),
          ],
          typed: { unit: "%", hint: "First find the typical distance for this color, using the fourth power. Then use e^(−x/L)." },
          solution: [`σ goes as the fourth power of the frequency, so L goes as the fourth power of the wavelength.`, `(${wave}/400)⁴ = ${num(wave / 400)}⁴ = ${num(k4, 4)}, and L = 24 × ${num(k4, 4)} = ${num(L, 4)} km.`, `The light travels ${x}/${num(L, 4)} = ${num(x / L, 4)} times the typical distance.`, `e to the power −${num(x / L, 4)} is ${num(left / 100)}, so ${num(left)} percent is left.`],
          sense: `Of the 400 nm light, only ${num(100 * Math.exp(-x / 24), 2)} percent is left after the same distance, so the beam has turned redder.`,
          // Another way: layer by layer, with a target that comes from driving the electrons at this color.
          proof: () => 100 * throughLayers((x / 24) * (target(pace(wave), pace(5)) / target(pace(400), pace(5)))),
        };
      }
      if (kind === 1) {
        const nu = r.pick([2.6, 2.7, 2.8, 2.9, 3, 4.2, 4.4, 4.5]), gas = nu > 4 ? r.pick(["carbon dioxide", "a heavy, clear gas"]) : r.pick(["clean air", "nitrogen", "argon"]), wave = r.pick([450, 500, 530, 550, 600]), real = r.pick([2.2, 2.4, 2.5, 2.6, 2.7]) * 1e25;
        const L = round((3 * (wave * 1e-9) ** 4 * real) / (32 * Math.PI ** 3 * (nu * 1e-4) ** 2) / 1000, 2) * 1000, N = (32 * Math.PI ** 3 * (nu * 1e-4) ** 2 * L) / (3 * (wave * 1e-9) ** 4), V = N / 1e25;
        const top = 32 * Math.PI ** 3 * (nu * 1e-4) ** 2 * L, low = 3 * (wave * 1e-9) ** 4;
        return {
          question: `In ${gas}, light of ${wave} nm has a typical distance of ${num(L / 1000)} km, and the index n is ${num(nu * 1e-4)} above 1. How many molecules are in each cubic meter? Use N = 32π³ (n − 1)² L/(3 λ⁴), and answer in units of 10²⁵.`,
          right: { value: V, why: `The top is ${num(top)} and the bottom is ${num(low)}. Divide them, and you get ${num(N)} molecules in each cubic meter.` },
          wrong: [
            { value: V / (nu * 1e-4), why: `You didn't square the n − 1. Scattering goes as the square of a molecule's response.`, mistake: "field-for-brightness", work: [`32π³ × ${num(nu * 1e-4)} × ${num(L)}/(${num(low)}) = ${num(N / (nu * 1e-4))}`] },
            { value: V / 1000, why: "You put L in as kilometers. Everything here has to be in meters.", mistake: "lost-units", work: [`L = ${num(L / 1000)}, and N = ${num(N / 1000)}`] },
            { value: V * 3, why: "You left out the 3 in the bottom.", mistake: "one-part-only", work: [`${num(top)}/(${num(low / 3)}) = ${num(N * 3)}`] },
          ],
          typed: { unit: "× 10²⁵", hint: "Put everything in meters. Work out the top and the bottom separately, and then divide." },
          solution: [`(n − 1)² = (${num(nu * 1e-4)})² = ${num((nu * 1e-4) ** 2, 4)}, and 32π³ = 992.`, `The top is 992 × ${num((nu * 1e-4) ** 2, 4)} × ${num(L)} = ${num(top, 4)}.`, `In the bottom, λ⁴ = (${num(wave * 1e-9)})⁴ = ${num((wave * 1e-9) ** 4, 4)}, and three times that is ${num(low, 4)}.`, `N = ${num(top, 4)}/(${num(low, 4)}) = ${num(N)} in each cubic meter.`],
          sense: "Any gas at normal air pressure and room temperature has about 2.5 × 10²⁵ molecules in a cubic meter, so this fits.",
          // Another way: guess a number, let one such molecule shine, and see how far light would get.
          proof: () => {
            const far = (count: number) => { const alpha = (2 * nu * 1e-4) / count, field = 1000, w = pace(wave); return 1 / (count * (sent(1, alpha * EPSILON * field, w) / (0.5 * EPSILON * LIGHT * field * field))); };
            return solve((c) => far(c * 1e25) - L, 0.1, 100);
          },
        };
      }
      const L = r.pick([24, 30, 40, 50, 60, 80, 100, 150, 200]), p = r.pick([5, 10, 20, 25, 50, 60, 70, 75, 80, 90]), x = L * Math.log(100 / p), what = r.pick(["A beam travels through clean air.", "Light of one color travels through clean air.", ...(x <= 80 ? ["A lighthouse on a high cliff shines through clean air.", "A laser beam goes from a mountain out over a plain, through clean air."] : [])]);
      if (x > 400) return null;
      return {
        question: `${what} For this color, the typical distance is ${L} km. How far does the light get before only ${p} percent of it is left in the beam, in kilometers?`,
        right: { value: x, why: `e^(−x/${L}) has to be ${num(p / 100)}. So x/${L} is the natural logarithm of ${num(100 / p)}, which is ${num(Math.log(100 / p))}, and x = ${num(x)} km.` },
        wrong: [
          { value: L * (1 - p / 100), why: `You took away the same amount for each kilometer, as if the beam ended after ${L} km. But each kilometer takes a fraction of what's left.`, mistake: "all-gone", work: [`${L} × ${num(1 - p / 100)} = ${num(L * (1 - p / 100))} km`] },
          { value: L * Math.log10(100 / p), why: "That's the logarithm to base 10. The beam drops by factors of e, so use the natural one.", mistake: "wrong-power", work: [`log ${num(100 / p, 4)} = ${num(Math.log10(100 / p), 4)}`, `${L} × ${num(Math.log10(100 / p), 4)} = ${num(L * Math.log10(100 / p))} km`] },
          { value: L * Math.log(100 / (100 - p)), why: `That's where ${p} percent has been turned aside. The question asks where ${p} percent is left.`, mistake: "sky-or-beam", work: [`${L} × ln(100/${100 - p}) = ${num(L * Math.log(100 / (100 - p)))} km`] },
        ],
        typed: { unit: "km", hint: "Which power of e gives this fraction? The ln key tells you how many typical distances that is." },
        solution: [`After a distance x, the fraction e^(−x/${L}) is left.`, `We want that to be ${num(p / 100)}, or 1/${num(100 / p, 4)}, so e to the power x/${L} is ${num(100 / p, 4)}.`, `The natural logarithm of ${num(100 / p, 4)} is ${num(Math.log(100 / p), 4)}, and that's how many typical distances the light travels.`, `x = ${num(Math.log(100 / p), 4)} × ${L} = ${num(x)} km.`],
        sense: p < 37 ? "Less than 37 percent is left, so it has to be more than one typical distance." : "More than 37 percent is left, so it has to be less than one typical distance.",
        proof: () => { let left = 1, way = 0; const step = L / 20000; while (left > p / 100) { left -= (left * step) / L; way += step; } return way; },
      };
    },
  },
  {
    id: "colors-of-the-sky", name: "Blue skies, red suns, white clouds", concept: true,
    spot: "The question asks why something outdoors looks blue, red, white or dark, like the sky, the Sun, hills, smoke or clouds, or why milky water does.",
    teach: [
      "Pour mixed sand through a sieve. The fine grains fall through into one heap, and the coarse ones stay on top as another. The two heaps look quite different, yet nobody colored a single grain. Air sorts sunlight the same way: it turns aside mostly blue, and mostly red goes straight on.",
      "So there are always two kinds of light to look at. Look away from the lamp or the Sun, and you see the light that was turned aside, which is bluish. Look straight at it through a lot of air, and you see what's left: yellow, then orange, and finally red. Whatever is missing from one is in the other.",
      "Only things much smaller than a wave of light sort it like this, such as single molecules or very fine grains. As grains grow, blue reaches its limit first, because its waves are shorter, and then red catches up. Cloud drops are many waves across, so they turn all colors aside about equally, and that looks white.",
      "And then there's your eye. It doesn't list the colors that arrive. It blends them all into one, and it sees violet only weakly.",
    ],
    see: {
      demo: { plot: "scatter" },
      guess: "On this scale, the air the light crosses has a thickness of 0.4 when the Sun is overhead, and about 14 when it's at the horizon. For both, guess how much of the light at 450 nm (blue) and at 700 nm (red) is left in the beam. Then move the slider.",
      saw: "At 0.4 about 78 percent of the blue and 96 percent of the red get through, so the Sun looks nearly white. At 14 there's practically no blue left, but still about 22 percent of the red. That's why the setting Sun is red.",
    },
    plan: [
      "Which light goes into the eye: the part that got turned aside, or the part still left in the beam?",
      "How large are the grains? If they're far smaller than a wave, blue gets turned aside most. If they're many waves across, all colors do about equally.",
      "How much air or haze has the light crossed? The more it is, the redder the light that's left.",
      "What light came in to begin with? If it has already lost its blue, there's no blue to scatter.",
    ],
    say: {
      ask: "Why is the sky blue and the setting Sun red, if both are sunlight?",
      points: ["Air turns blue light aside much more than red", "In the sky you see the light that was turned aside", "In the setting Sun you see what's left after a long trip through the air", "So each one has what the other is missing"],
      model: "Sunlight has every color in it, and the molecules in the air turn blue aside about five times as strongly as red. When I look at the sky away from the Sun, I only see light that was turned aside, so it's mostly blue. When I look at the low Sun, its light has come straight through the equivalent of hundreds of kilometers of air at ground density. Most of the blue got taken out along the way, so what's left is red.",
    },
    step: "Why clouds are white",
    make: fromCases({
      1: [
        (r) => {
          const [where, who] = r.pick([["On the Moon", "an astronaut who"], ["On Mercury, which has no air", "a robot that"], ["Outside a space station", "an astronaut who"], ["On a small asteroid", "the camera of a probe that"]] as const);
          return {
            question: `${where}, the Sun is shining brightly. What does the sky look like to ${who} looks away from the Sun?`,
            right: ["Black", "Light from there would have to be sunlight that something turned aside, and there's no air to do that."],
            wrong: [["Blue, just like here", "Space itself isn't blue. The blue is sunlight that air has turned aside, and there's no air here.", "colored-things"], ["White, because sunlight reflects up off the ground", "The ground does send light up. But nothing up there sends it back down to the eye.", "colored-things"], ["Blue, but too faint to notice", "There isn't even a faint blue. The sunlight just flies past, and nothing turns any of it toward the eye.", "colored-things"]],
            solution: ["Light only comes to your eye from places where something sends it to you.", "Away from the Sun there's no lamp. On Earth, it's the air that turns sunlight toward us.", "Without air, nothing does that, so the sky is black right next to a bright Sun."],
            sense: "The photographs astronauts took on the Moon in full daylight show a black sky.",
            because: "Climb high up on Earth, and the sky gets darker and darker as there's less air above you. With no air at all, you just get to the end of that.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), color = r.pick(["deep red", "orange", "dark red"]);
          return {
            question: `${who} watches the Sun go down, and it looks ${color}. At noon its light had plenty of blue. Where is that blue now?`,
            right: ["It got turned aside along the way, and it lights the sky for people farther west", "Light from the low Sun goes through nearly 40 times as much air as at noon, and the blue leaves the beam along the way."],
            wrong: [["It got used up, because blue light tires sooner", "Light doesn't get tired. Clear air turns the blue aside, and it goes on in other directions.", "runs-out"], ["There isn't any, because the Sun itself gets redder and cooler in the evening", "The Sun shines the same all day. Right at this moment it's high and white for people farther west.", "trusted-the-eye"]],
            solution: ["Light from the low Sun comes in along the ground, through the equivalent of hundreds of kilometers of dense air.", "Air turns blue aside about five times as strongly as red, so after all that air, nearly all the blue has left the beam.", "It hasn't disappeared. It's scattered light now, part of the blue sky over places farther west."],
            sense: "What you see when you look at the Sun is what's left over.",
            because: "If you could fly west after the Sun fast enough, you'd see it turn white again. So what changes is the path through the air, not the Sun.",
          };
        },
        (r) => {
          const [thing, much] = r.pick([["A cloud", "a cloud"], ["Fog", "fog"], ["The spray of a waterfall", "the spray"], ["The mist above a hot spring", "the mist"], ["The white plume above a cooling tower", "the plume"]] as const);
          return {
            question: `${thing} is made of water drops, and water is clear. Why does ${much} look white?`,
            right: ["The drops are many waves of light across, so they scatter all colors about equally", "Only grains much smaller than a wave favor blue. For large drops red has caught up, and white light stays white."],
            wrong: [["Water turns white when it cools down in the air", "Cold water is as clear as warm water, and so is a clear ice cube. It's the size of the drops that makes it white.", "colored-things"], ["There are so many molecules in it that every color comes out in large amounts", "The number doesn't decide it. The same molecules spread out as vapor would leave the air clear. What matters is the size of the drops.", "lamps-just-add"]],
            solution: ["Drops turn light aside, whatever they are made of.", "Tiny clumps would favor blue. But these drops are about a hundredth of a millimeter across or larger, which is at least some 20 waves of light.", "At that size, all colors get turned aside about equally, so white light goes in and white light comes out."],
            sense: "Snow, foam and crushed ice are white for a similar reason. They're made of many clear pieces, much larger than a wave.",
            because: "Shine red light on it, and it looks red. Shine blue light on it, and it looks blue. So it has no color of its own, and just passes on what it gets.",
          };
        },
        (r) => {
          const [hills, far] = r.pick([["Wooded hills", "40 km"], ["Dark mountains", "60 km"], ["The cliffs of an island", "30 km"], ["Brown rocky mountains", "70 km"]] as const);
          return {
            question: `${hills} ${far} away look blue on a clear day. When you get there, nothing on them is blue. So where does the blue come from?`,
            right: ["From the sunlit air between you and them", "The Sun shines on that air too, and it turns blue light toward you, just like the sky does."],
            wrong: [["The red gets taken out over that long distance, and blue is left", "It's the other way around. Over a long distance, blue gets turned aside, and red is left.", "sky-or-beam"], ["The leaves and rocks do have some blue in them that only shows from far away", "Then you'd see it better up close. What you're seeing is the sunlit air between you and them.", "colored-things"]],
            solution: ["Dark hills send you very little light of their own.", "Between you and them there are many kilometers of sunlit air.", "That air scatters blue light toward you, so you're seeing a piece of sky in front of the hills."],
            sense: "The farther away they are, the more air there is in between, and the paler and bluer they get. Painters use this to show distance.",
            because: "Put a black board out there instead of the hills. It sends no light at all, and it would still look bluish. So the light has to come from in between.",
          };
        },
        (r) => {
          const [when, dark] = r.pick([["at noon", "nearly white"], ["high above the desert at midday", "nearly white"], ["seen from an airplane at noon", "white"]] as const);
          return {
            question: `The Sun ${when} looks ${dark}, but in the evening it looks red. What's different in the evening?`,
            right: ["Its light crosses far more air, which turns the blue aside", "Near the horizon, the light comes in along the ground and goes through nearly 40 times as much air."],
            wrong: [["Air turns red light aside the most, so we see more red", "What gets turned aside is missing from the beam. If that were red, the setting Sun would look blue.", "sky-or-beam"], ["The Sun is farther away in the evening, and the blue doesn't get that far", "It's as far away as before, and blue light travels through empty space just as well as red. It's the air that matters.", "runs-out"]],
            solution: ["The Sun sends the same light all day.", "When the Sun is overhead, the light takes the shortest path through the air. At the horizon it crosses nearly 40 times as much.", "Almost all the blue gets turned aside along that path. The red goes on, and that's what reaches you."],
            sense: "The rising Sun is red for the same reason, and so are the Moon and bright stars when they're low.",
            because: "Someone on a high mountain sees the Sun less red at that same moment, because there's less air in the way.",
          };
        },
      ],
      2: [
        (r) => {
          const [claim, right, why, no1, no2] = r.pick([
            ["the sky is blue because it reflects the sea", "The sky is just as blue in the middle of a large continent", "There's no sea there to reflect, so the story fails.", ["The sea looks blue on a clear day", "That fits this story, but it also fits the opposite one, where the sea reflects the sky."], ["Most of the Earth is covered with water", "True, but it would be true either way, so this fact doesn't settle anything."]],
            ["air is blue, like a very thin blue ink", "The Sun looks red when its light has crossed the most air", "Ink lets blue through, so more of it would make the light bluer. Air does the opposite.", ["You can't see any blue in a glass of air", "Very thin ink in a glass looks clear too, so this fits both stories."], ["The sky is blue on all continents", "It would be if air were ink, and also if air scatters light, so this doesn't settle anything."]],
            ["the red of the evening Sun comes from red dust in the air", "The Sun also turns orange and red over the open sea, far from any land", "There's no red dust out there, and you still get the color.", ["There is more dust near the ground", "True, but clean air is also densest near the ground, so this fits both stories."], ["Deserts often have fine red sunsets", "They do, but so do places without dust, so this can't settle it."]],
          ] as const);
          const who = r.pick(PEOPLE);
          return {
            question: `${who} says that ${claim}. Which fact shows that this can't be right?`,
            right: [right, why],
            wrong: [[no1[0], no1[1], "next-door"], [no2[0], no2[1], "next-door"]],
            solution: [`Take ${who}'s story seriously and ask what would follow from it.`, "Then look for a fact that would have to be different if the story were true. A fact that fits both stories doesn't help.", `${right}. ${why}`],
            sense: "This is how you test an idea. You don't collect facts that fit it, you look for one that wouldn't.",
            because: "Go through the facts one by one and imagine the story were true. Two of them would be just the way they are. Only this one would have to be different.",
          };
        },
        (r) => {
          const place = r.pick(["in the shade of a house, under a clear blue sky", "under a beach umbrella with open sky all around", "in the shade of a single tree on a mountain meadow"]);
          return {
            question: `Ultraviolet light has shorter waves than blue, and our eyes don't see it. Someone is sitting ${place}. Does ultraviolet light from the Sun still reach their skin?`,
            right: ["Yes, a lot of it, from the whole sky", "Air turns ultraviolet aside even more than blue, so the sky shines with it, though nobody can see it."],
            wrong: [["No, or the sky would look violet there", "The eye doesn't see it, but that tells you nothing about whether it's there.", "trusted-the-eye"], ["No, because it all comes straight from the Sun, and they're in the shade", "That's true for light that's still in the beam. But much of the ultraviolet got turned aside and comes from all over the sky.", "sky-or-beam"]],
            solution: ["Shorter waves get turned aside more, by the fourth power again.", "So a large part of the ultraviolet comes from the whole sky instead of directly from the Sun.", "The shade only blocks the direct beam. The open sky still shines on the skin."],
            sense: "You can get a sunburn in the shade. It just takes longer.",
            because: "Think of blue light. In the shade under a blue sky it's far from dark. What's true for blue is even more true for shorter waves.",
          };
        },
        (r) => {
          const what = r.pick(["white clouds stand out", "the white sails of a boat stand out", "a white church tower stands out", "snowy mountains stand out"]);
          return {
            question: `A photographer takes a black-and-white picture through red glass, which only lets red light through. In the picture ${what} against the sky. How does the blue sky look?`,
            right: ["Dark, nearly black", "There's little red in the light of the sky. White things send out red along with every other color."],
            wrong: [["Bright, because red light gets through the air best", "It does, and that's why so little of it gets turned aside to the camera. The red is in the beam, not in the sky.", "sky-or-beam"], ["Just as bright as without the glass, because the picture has no colors", "The picture has no colors, but the glass still stops most of the light from the sky, so the sky is dark.", "trusted-the-eye"]],
            solution: ["The camera only gets the red part of the light.", "The sky sends light that got turned aside, which is mostly blue. Red is only a small part of it.", "White things send out every color, including red. So they stay bright while the sky goes dark."],
            sense: "Photographers used this trick for dramatic skies long before color film was common.",
            because: "With blue glass it goes the other way. The sky gets nearly as bright as the clouds, and you can hardly tell them apart.",
          };
        },
        (r) => {
          const [smoke, dark, light] = r.pick([["the thin smoke of a wood fire", "a dark forest", "the bright sky"], ["the thin smoke of an incense stick", "a black curtain", "a bright window"], ["the thin haze behind an old engine", "a dark wall", "a white wall in the sun"]] as const);
          return {
            question: `${smoke.charAt(0).toUpperCase()}${smoke.slice(1)} looks blue in front of ${dark}, but brownish in front of ${light}. How can that be?`,
            right: ["Against the dark you see light it turns aside, and against the bright what it lets through", "Its grains are far smaller than a wave, so they turn blue aside, and the light that goes straight on has lost some blue."],
            wrong: [["The smoke changes color as it drifts away and cools", "Watch the same bit of smoke as the background changes. Its color changes with the background, not with time.", "colored-things"], ["You see light that it turns aside both times, and there's just more of it in front of the bright background", "Then both would be blue. In front of something bright, you mostly see light that came straight through.", "sky-or-beam"]],
            solution: ["Ask where the light in your eye comes from.", `In front of ${dark}, hardly any light comes from behind. You see light from the side that the smoke turned toward you, and that's mostly blue.`, `In front of ${light}, most of the light comes from behind and goes straight through. Some of its blue got turned aside, so it looks yellow or brown.`],
            sense: "It's a small sky and a small sunset in the same smoke.",
            because: "Smoke with large grains or drops looks white in front of something dark and gray in front of something bright, with no blue or brown. So it has to be the small size of the grains.",
          };
        },
        (r) => {
          const [liquid, name] = r.pick([["a glass of water with a few drops of milk", "milk"], ["a glass of water with a little soap stirred in", "soap"], ["a tank of water with very little fine white paint", "paint"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} shines a white flashlight through ${liquid} onto a white card behind it. The glass looks bluish from the side. What color is the spot on the card?`.replace("The glass looks", liquid.startsWith("a tank") ? "The tank looks" : "The glass looks"),
            right: ["Yellowish or orange", "The card gets the light that's left in the beam, and some of its blue got turned aside."],
            wrong: [["Bluish too, because the light went through something bluish", "The blue is what left the beam. It goes off to the sides, and the card gets the rest.", "sky-or-beam"], [`White, because ${name} is white`, `A lot of ${name} looks white. But this little bit has only very small grains far apart, and they sort the colors.`, "colored-things"]],
            solution: ["White light goes in, with every color in it.", "The very small grains mostly turn blue aside, and that's what you see from the side.", "The light that gets to the card has less blue than before, and white without some of its blue looks yellowish."],
            sense: `Add a lot more ${name}, and everything turns white, because then the light gets scattered many times before it comes out.`,
            because: "Put the light from the side and the light on the card back together, and you have white. If one is bluish, the other has to be the opposite.",
          };
        },
        (r) => {
          const star = r.pick(["the Moon", "a bright white star", "the planet Venus"]);
          return {
            question: `High in the sky ${star} looks white. Just above the horizon ${star === "a bright white star" ? "the same star" : "it"} looks yellow or orange. Someone says, "Then the night sky near the horizon must be orange too." What's wrong with that?`,
            right: ["Air turns blue aside, so the beam gets orange, but the light turned aside is bluish", "The two are opposites. Whatever is missing from one is in the other."],
            wrong: [["Nothing. The air there turns orange light toward us, so both look orange", "If orange were turned aside, it would be missing from the beam, and the beam would look blue.", "sky-or-beam"], ["There's no light in the night sky at all, or we would see it", "There's a little, and photographs with a long exposure show it. In moonlight the sky is even blue.", "trusted-the-eye"]],
            solution: ["Near the horizon the light crosses much more air.", "Along the way, blue gets turned aside, so the beam that's left looks yellow or orange.", "The sky gets the light that was turned aside, and that's bluish."],
            sense: "In long-exposure photographs taken under a full Moon, the sky looks blue, just as it does by day.",
            because: "Moonlight is sunlight reflected by the Moon. Air does the same thing to it at night that it does to sunlight by day, only everything is much fainter.",
          };
        },
      ],
      3: [
        (r) => {
          const when = r.pick(["The full Moon moves into the Earth's shadow", "During a total lunar eclipse, the Moon is inside the Earth's shadow", "In the middle of a lunar eclipse, no sunlight reaches the Moon directly"]);
          return {
            question: `${when}. But it doesn't turn black. It glows a dark copper red. Where does that light come from?`,
            right: ["From sunlight that lost its blue in the air around the Earth's edge", "The air bends it a little inward, into the shadow. Along that path, nearly all the blue gets turned aside."],
            wrong: [["From red light, which the air turns aside most strongly", "Air turns red aside the least. That's why red is what stays in the beam.", "wave-or-frequency"], ["From the Moon itself, which glows because it's still hot from the sunlight", "Its ground hardly gets hotter than boiling water, and even iron has to be above 500 °C to glow red.", "colored-things"]],
            solution: ["The Earth has a thin shell of air. Sunlight that skims through it crosses even more air than at sunset.", "The blue gets turned aside there, and the red goes on. The air also bends the light a little, so it falls into the shadow.", "That red light falls on the Moon, and the Moon reflects it back to us."],
            sense: "From the Moon you'd see a dark Earth with a thin red ring around it, made of all the sunrises and sunsets in the world at once.",
            because: "After large volcanic eruptions, when the upper air is full of dust, the eclipsed Moon is almost black. So the light must come through our air.",
          };
        },
        (r) => {
          const k = r.pick([10, 15, 20, 30]);
          return {
            question: `Imagine a planet with a Sun like ours and the same kind of clean air, but with ${k} times as much of it above each square meter. What does its Sun look like at noon?`,
            right: ["Yellow, orange or even red, the way ours does when it's low", "What matters is how much air the light crosses. There, even the shortest path goes through a lot of it."],
            wrong: [["Bluer than ours, because there's more blue air in front of it", "Air doesn't add blue to the beam. It takes blue out of it.", "sky-or-beam"], ["White like ours, because it's the same kind of Sun and the same kind of air", "The kind is the same, but not the amount. Our own Sun is white overhead and red at the horizon only because there's more air in the way.", "one-part-only"]],
            solution: ["When the Sun is overhead, our air counts as about 0.4 of the typical distance for the shortest waves.", `There it counts as ${num(0.4 * k)}. For us, that much air is only in the way when the Sun is low.`, "So most of the blue gets turned aside, and what reaches the ground is yellow to red."],
            sense: "Its sky would be very bright and rather whitish, because the light gets scattered several times on its way down.",
            because: "Climb a high mountain here, and you go the other way. There's less air above you, the Sun is whiter and the sky is darker.",
          };
        },
        (r) => {
          const [grains, where] = r.pick([["Fine grains of sulfur", "in a clear beaker"], ["Tiny crystals", "in a cooling solution"], ["Fine drops of oil", "in a glass of water with alcohol"]] as const);
          return {
            question: `${grains} grow slowly ${where}, from the size of molecules to many waves of light across, while a white lamp shines through. What does the light from the side look like as time goes on?`,
            right: ["First bluish, then white", "Small grains favor blue. As they get to the size of a wave, blue stops gaining first, and red catches up."],
            wrong: [["First yellow, then orange, then red", "That's what happens to the light that goes straight through. The side gets what the beam loses.", "sky-or-beam"], ["Blue, and then deeper and deeper blue, because each grain scatters more and more", "That only works while all the molecules in a grain are in step. In a grain as large as a wave they aren't, and it affects blue first.", "always-in-step"], ["First white, then blue, because larger grains favor the shorter waves", "It's the small grains that favor short waves. Grains many waves across treat all colors alike.", "wave-or-frequency"]],
            solution: ["At first the grains are much smaller than a wave, so blue gets turned aside most.", "As they grow, everything gets brighter, because the molecules in a grain are in step.", "When a grain is as large as a wave of blue, its front and back are out of step for blue, but not yet for red.", "So red catches up, and in the end all colors come out about equally, which looks white."],
            sense: "Meanwhile the beam that goes straight through turns yellow, orange and red, like a sunset on a table.",
            because: "We know the start and the end. Single molecules make the blue sky, and drops much larger than a wave make white clouds. The growing grains go from one to the other.",
          };
        },
        (r) => {
          const [thing, col] = r.pick([["The clouds", "pink and orange"], ["Snowy mountain tops", "pink"], ["The white sails of a ship", "orange"], ["The white trails behind airplanes", "pink and orange"]] as const);
          return {
            question: `At noon ${thing.charAt(0).toLowerCase()}${thing.slice(1)} are white, because they scatter all colors alike. At sunset they're ${col}. Do they treat red differently in the evening?`,
            right: ["No. The light reaching them has already lost its blue in the air", "They still scatter every color alike. They pass on what they get, and in the evening that's mostly red and orange."],
            wrong: [["Yes. The Sun is low in the evening, and then long waves are scattered more strongly", "How strongly a color gets scattered doesn't depend on the time of day. And air scatters long waves less, not more.", "wave-or-frequency"], ["Yes. They cool down in the evening, and that gives them a color", "Being cooler doesn't give them a color. The only thing that's changed is the light falling on them.", "colored-things"]],
            solution: ["What you see is the light that falls on them, turned toward you.", "At noon they get nearly white light, so they look white.", "In the evening, that light has crossed the equivalent of hundreds of kilometers of dense air. Its blue is gone, and they pass on the rest."],
            sense: "A white wall in the light of a red lamp looks red too.",
            because: "High clouds stay white longer than low ones, even though both are white by day. Their light crosses less of the dense air near the ground.",
          };
        },
        (r) => {
          const [smoke, wind] = r.pick([["Fine smoke looks bluish right above a chimney. A hundred meters on", "drifts with the damp wind"], ["The thin smoke near a small grass fire looks bluish. Farther on", "drifts over a cold lake"], ["The haze right behind an old truck looks bluish. In the cold, damp air", "spreads and lingers"]] as const);
          return {
            question: `${smoke}, where it ${wind}, it looks white. What happened to its grains?`,
            right: ["Water collected on them and made them far larger", "Tiny grains favor blue. Grains at least as large as a wave of light scatter all colors about alike."],
            wrong: [["Many more grains joined them, and that much blue looks white", "More grains of the same size make a stronger blue, not white. It's the size that changed, not the number.", "lamps-just-add"], ["A blue substance in them burned away or got washed out", "There never was one. The blue came from the small size of the grains.", "colored-things"]],
            solution: ["Bluish light from the side is a sign of grains much smaller than a wave.", "White means that all colors are scattered alike, and that takes grains about as large as a wave or larger.", "In damp air, water collects on the grains, so they grow."],
            sense: "Clouds begin the same way. Each drop grows on a tiny grain of dust or salt.",
            because: "Look at it from the other side, against the Sun. The bluish smoke colors the Sun brown, but the white smoke only dims it, so it no longer sorts the colors.",
          };
        },
        (r) => {
          const peak = r.pick(["100 km", "120 km", "150 km"]);
          return {
            question: `On a very clear day, a dark forest far away looks blue. A snowy peak ${peak} away, lit by the Sun, looks slightly yellow. Why isn't it blue too?`,
            right: ["Bright snow sends you a lot of light, which loses blue on its way", "With the dark forest, you see hardly anything but the sunlit air. With the bright snow, you mostly see light that came straight through."],
            wrong: [["The air above snow is yellowish, and the air above a forest is bluish", "It's the same clean air. The difference is what's behind it, something bright or something dark.", "colored-things"], ["Over a distance that long, air turns yellow light aside more than blue", "Shorter waves always get turned aside more, over a short distance or a long one.", "wave-or-frequency"]],
            solution: ["You get two kinds of light from each of them: its own, which came through the air, and the light of the sunlit air in front.", "The forest is dark, so the blue light of the air wins.", "The snow is so bright that it outshines the air. Its light lost some blue along the way, so the peak looks slightly yellow."],
            sense: "You're seeing the sky and the sunset at once, side by side.",
            because: "When a cloud puts the peak in the shade, its own light drops, and then it looks bluish like the forest. So it depends on how bright the thing behind the air is.",
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "scattering", mistakes, ideas,
  questions: {
    // A charge shakes up and down. Where should you stand to see no light from it at all?
    "150oeiv": {
      idea: "where-it-goes", level: 1, options: [{ mistake: "along-the-shake", work: ["It moves up and down, so its light goes up and down, and none goes to the side."] }, { mistake: "runs-out", work: ["If you're far enough away, all the light is used up."] }, null],
      solution: ["You only get light from the motion that looks sideways from where you are.", "From the side, level with the charge, you see all of the up and down motion, so that's the brightest place.", "From straight above or below, the charge just moves toward you and away from you. None of that is sideways, since sin 0° is 0.", "Going far away makes the light on each square meter weaker, but never zero."],
      sense: "This is why a radio goes silent when an airplane flies right over the station's mast.",
    },
    // Two charges swing over the same distance. Charge A has twice the frequency of charge B.
    tl2stm: {
      idea: "shaking-shines", level: 1,
      typed: [
        { value: 4, why: "4 is the factor for the acceleration, and for the field. The light goes as the square of that.", mistake: "wrong-power", work: ["2 × 2 = 4"] },
        { value: 2, why: "You let the light grow evenly with the frequency. But a faster swing needs more speed, and it also has less time to turn around.", mistake: "grows-evenly", work: ["Twice the frequency, twice the light"] },
        { value: 8, why: "That's 2 × 4, or three factors of 2. The fourth power has four of them.", mistake: "wrong-power", work: ["2 × 2 × 2 = 8"] },
      ],
      solution: ["A swings twice as often over the same distance, so it moves twice as fast.", "It also has half the time to turn that speed around, so its acceleration is 2 × 2 = 4 times as large.", "The field follows the acceleration, and the energy goes as the square of the field, so we square that.", "That makes 4 × 4 = 16 times as much light."],
      sense: "It's the same rule that makes the sky blue. Blue has about 1.5 times the frequency of red, and 1.5 to the fourth power is about 5.",
    },
    // For those who went deeper: a short rod on a car
    "9qkiis": {
      idea: "shaking-shines", level: 3,
      typed: [
        { value: 8, why: "A tenth of the length gives a tenth of the field. But resistance goes with power, which is the square of the field.", mistake: "field-for-brightness", work: ["80/10 = 8 ohms"] },
        { value: 0.01, why: "A hundredth is the fraction. The question asks for ohms, so you still need a hundredth of 80.", mistake: "next-door", work: ["0.1 × 0.1 = 0.01"] },
        { value: 8000, why: "That's upside down. A shorter rod sends out less, so it acts like a smaller resistor, not a larger one.", mistake: "upside-down", work: ["80 × 100 = 8,000 ohms"] },
      ],
      solution: ["The field goes as current times length, so at the same current a tenth of the length gives a tenth of the field.", "The power goes as the square of the field: 0.1 × 0.1 = 0.01.", "The power is ½ I₀² R, and the current is the same, so R drops to a hundredth too.", "That leaves 80/100 = 0.8 ohms."],
      sense: "It should be much less than the 80 ohms of the long rod. The metal itself may have more resistance than that, so short rods waste much of the power as heat.",
    },
    // An atom shines for about 16 billionths of a second.
    "1xmcl1x": {
      idea: "atom-fades", level: 1,
      typed: [
        { value: 53.3, why: "You divided by 0.3. But light goes less than a meter in each billionth of a second, so the number of meters has to be smaller than 16.", mistake: "upside-down", work: ["16/0.3 = 53.3"] },
        { value: 4.8e9, why: "You took the 3 × 10⁸ m from a whole second, but left the time in billionths.", mistake: "lost-units", work: ["3 × 10⁸ × 16 = 4.8 × 10⁹"] },
        { value: 0.3, why: "That's how far light gets in one billionth of a second. The atom shines for 16 of them.", mistake: "next-door", work: ["1 × 0.3 = 0.3 m"] },
      ],
      solution: ["Follow the front of the light. It leaves the atom first and keeps going while the atom is still shining.", "In each billionth of a second it gets 0.3 m farther.", "When the atom stops, the front is 16 × 0.3 = 4.8 m away. The waves fill all the space in between."],
      sense: "With waves of 600 nm, there are 8 million crests in that train.",
    },
    // Take 100 equal atoms. Someone makes them all shine in step toward you.
    "5l5f9m": {
      idea: "crowd-or-choir", level: 2, options: [{ mistake: "lamps-just-add", work: ["100 atoms before, 100 atoms now"] }, null, { mistake: "next-door", work: ["100² = 10,000, compared with one atom"] }],
      solution: ["At random the brightnesses add: 100 atoms give 100 times one atom.", "In step the waves add first. 100 waves of height 1 make one of height 100, and squared that's 10,000 times one atom.", "The question asks you to compare those two: 10,000/100 = 100 times as bright."],
      sense: "In other directions the waves are out of step and it's darker, so you don't get energy for free.",
    },
    // Imagine that you could stop every molecule of the air and set them all out in perfectly even rows
    jpvj7r: {
      idea: "order-and-chance", level: 2, options: [{ mistake: "always-in-step", work: ["In even rows they all help each other, in every direction."] }, null, { mistake: "lamps-just-add", work: ["The same number of molecules, the same light"] }],
      solution: ["Light goes to the side only from molecules that have no partner half a wave farther along.", "In real air, some places happen to be fuller than others. The extra molecules have no partner, and their light is the light of the sky.", "In perfectly even rows, much closer than a wave, every molecule has a partner, and to the side everything cancels.", "So the blue nearly vanishes, and the beam goes straight on, as in a clear crystal."],
      sense: "A block of clear ice has far more molecules in it than the same volume of air, and you can see right through it.",
    },
    // Before we put it together: a friend says that air is simply a blue gas, like very thin blue ink.
    m12i0t: {
      idea: "colors-of-the-sky", level: 2, options: [{ mistake: "next-door", work: ["That's true for thin ink too."] }, { mistake: "next-door", work: ["That rules out a reflection of the sea, but not ink."] }, null],
      solution: ["Take the ink seriously. It lets blue through and absorbs the rest, so more of it should make the light bluer.", "Light from the setting Sun has crossed the most air of all. If air were ink, that Sun would be the bluest.", "But it's red. So air isn't letting the blue through. It's turning it aside, out of the beam.", "The other two facts would be the same for ink and for scattering, so they can't settle it."],
      sense: "A good test is a fact that would have to be different if the story were true.",
    },
    // A red wave is 1.6 times as long as a blue one, so blue has 1.6 times the frequency.
    c9g2mx: {
      idea: "blue-over-red", level: 1,
      typed: [
        { value: 2.56, why: "That's 1.6 squared, the factor for the acceleration. The light goes as the square of that.", mistake: "wrong-power", work: ["1.6 × 1.6 = 2.56"] },
        { value: 1.6, why: "You let the scattering grow evenly with the frequency, but it goes as the fourth power.", mistake: "grows-evenly", work: ["1.6 times the frequency, 1.6 times the light"] },
        { value: 4.096, why: "You're one factor of 1.6 short. The fourth power has four of them.", mistake: "wrong-power", work: ["1.6 × 1.6 × 1.6 = 4.1"] },
        { value: 0.153, why: "That's upside down. Blue has the higher frequency, so it's scattered more, not less.", mistake: "wave-or-frequency", work: ["1/6.55 = 0.153"] },
      ],
      solution: ["Visible light is far below the natural frequency of the electrons in air, so scattering goes as the fourth power of the frequency.", "Blue has 1.6 times the frequency of red.", "1.6² = 2.56, and 2.56² = 6.55."],
      sense: "So the light of the sky comes mostly from the blue end, and that's what you see.",
    },
    // Air at the ground has 2.5 × 10²⁵ molecules in each cubic meter.
    "1s81b4p": {
      idea: "how-far", level: 2,
      typed: [
        { value: 40000, why: "That's right in meters, but the question asks for kilometers.", mistake: "lost-units", work: ["1/(2.5 × 10⁻⁵) = 40,000 m"] },
        { value: 2.5e-5, why: "That's the fraction of the light that gets hit in each meter. The distance is one divided by it.", mistake: "next-door", work: ["2.5 × 10²⁵ × 1.0 × 10⁻³⁰ = 2.5 × 10⁻⁵"] },
        { value: 2.5e55, why: "You divided N by σ. But a larger target has to make the distance shorter, so both belong in the bottom.", mistake: "upside-down", work: ["2.5 × 10²⁵/(1.0 × 10⁻³⁰) = 2.5 × 10⁵⁵"] },
      ],
      solution: ["Look into a tube of air with an opening of one square meter. Each meter of it holds 2.5 × 10²⁵ molecules.", "Their targets together cover 2.5 × 10²⁵ × 1.0 × 10⁻³⁰ = 2.5 × 10⁻⁵ of the opening.", "The typical distance is the length at which they'd cover all of it: 1/(2.5 × 10⁻⁵) = 40,000 m.", "That's 40 km."],
      sense: "On clear days you can see mountains 100 km away. That's more than two of these distances, and it's why they look pale and blue.",
    },
    // Violet is scattered even more than blue. Why doesn't the sky look violet?
    "1txf56b": {
      idea: "colors-of-the-sky", level: 2, options: [{ mistake: "trusted-the-eye", work: ["Nobody sees violet, so there isn't any."] }, { mistake: "colored-things", work: ["Something must have taken the violet away."] }, null],
      solution: ["Two things decide what you see: how much of each color arrives, and how well the eye sees it.", "The Sun sends out less violet than blue, and on the way down more of the violet gets turned aside again, some of it back into space. So less arrives than the fourth power alone would tell you.", "The eye is much less sensitive to violet than to blue, and it blends the whole mix into one color.", "To us, every color together with extra from the blue end looks pale blue."],
      sense: "A bee can see ultraviolet, so the sky must look quite different to it.",
    },
    // Water vapor gathers into tiny clumps of 1,000 molecules
    "1ulm1jr": {
      idea: "crowd-or-choir", level: 2,
      typed: [
        { value: 1000000, why: "That compares one clump with one single molecule. But the clump uses up 1,000 molecules, and spread out they already gave 1,000 units.", mistake: "next-door", work: ["1,000 × 1,000 = 1,000,000"] },
        { value: 1, why: "The number of molecules is the same. But in a clump they're shaken in step, so their waves add before they're squared.", mistake: "lamps-just-add", work: ["The same water, the same light"] },
        { value: 31.6, why: "The root is what's left over when the timing is random. In a clump all the molecules are shaken in step.", mistake: "wrong-power", work: ["√1,000 = 31.6"] },
      ],
      solution: ["Follow the 1,000 molecules of one clump.", "Spread out at random, they gave 1,000 units of light, one each.", "In the clump they're all shaken in step, so the waves add up to a height of 1,000, and squared that's 1,000,000 units.", "1,000,000/1,000 = 1,000 times as much."],
      sense: "Nobody added any water. That's why clear, damp air can turn into bright haze within minutes.",
    },
    // Clouds are made of water, and water is clear. Why are clouds white?
    "113chjx": {
      idea: "colors-of-the-sky", level: 1, options: [null, { mistake: "colored-things", work: ["Something white has to be making it white."] }, { mistake: "colored-things", work: ["The white must come from something white."] }],
      solution: ["Water drops turn light aside, even though water itself is clear.", "Clumps much smaller than a wave turn blue aside most. But a cloud drop is about 10,000 nm across, which is some 20 waves of green light.", "At that size, front and back are out of step for every color, so all colors get turned aside about equally.", "White light comes in, and white light goes out."],
      sense: "The same clouds turn pink at sunset, because by then the light that reaches them has lost its blue.",
    },
  },
};
