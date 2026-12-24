/** What stands behind the lesson "Why the sky is blue". See README.md in the folder above. */
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, CHARGE, ELECTRON, EPSILON, LIGHT, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other. That is right for prices and for distances at a steady speed, so you passed the factor on just as it was.",
    why: [
      "Look at the sky. Blue light has only about one and a half times the frequency of red. If scattering grew evenly, the sky would hold blue and red like 3 to 2, and it would be nearly white. The true share is about 5 to 1.",
      "Or hold a page under a lamp and move it twice as far away. The light now spreads over an area twice as wide and twice as high. So the page gets a quarter of the light, not half.",
    ],
    fix: "Find the power in the rule first. Then use your factor that many times.",
    always: "Ask which power it goes with before you pass a factor on.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Took the wrong power",
    thinking: "You knew that a power is at work, but another one came out: a square for a fourth power, a root too many or too few, a half or a ten where e belongs, or a plain \"4 times\". In this lesson they all stand side by side, so they are easily swapped.",
    why: [
      "Build it up from the beginning. A charge that swings twice as often, just as far, moves twice as fast. It also has to turn around twice as soon. So its acceleration is 4 times as large, and the light goes as the square of that: 4 × 4 = 16.",
      "A charge that swings twice as far, just as often, only moves twice as fast. Its acceleration doubles, and 2 × 2 = 4. So the frequency counts four times over, and the distance twice.",
    ],
    fix: "First find the factor for the acceleration, or for the height of the wave. Then square it once to get the light. For light that fades, the number is always e: 0.37 is left each time.",
    always: "Frequency goes to the fourth power. Distance, charge and wave height are squared.",
  },
  {
    id: "field-for-brightness", habit: "names", name: "Took the field for its energy",
    thinking: "We speak of a strong field and of strong light, so it sounds like one thing. And when one grows, so does the other. So you gave the one where the other was asked, or left out the square that lies between them.",
    why: [
      "Let two equal waves meet in step. The field is twice as large there. But the energy on that spot is 4 times as much, not twice. You can measure it with two radio masts.",
      "A playground swing does the same. Pull it back twice as far, and it holds 4 times the energy. Light is a swinging field, and your eye, a sunburn and a solar panel all go by its energy.",
    ],
    fix: "Work with fields first. At the end, square: brightness, power and radiation resistance all go as the square of the field.",
    always: "Field first, then square. Only the square is energy.",
  },
  {
    id: "runs-out", habit: "everyday", name: "Thought that light runs out",
    thinking: "A lamp far away looks dim, and very far away you cannot see it at all. So it seems that light gets used up on its way, like a ball that rolls to a stop.",
    why: [
      "Telescopes catch the light of galaxies that has been under way for billions of years. In all that time nothing took it away, because empty space has nothing that could.",
      "Light gets dim because it spreads. Twice as far out, the same light covers four times the area. Add up the whole sphere, and it is the same power as close by. When light does leave a beam, it goes somewhere: it is turned aside, or it warms something.",
    ],
    fix: "Ask two separate questions: how much reaches one square meter, and how much there is in all. And if some is missing, ask where it went.",
    always: "Light never tires. Ask where it went.",
  },
  {
    id: "along-the-shake", habit: "direction", name: "Looked along the shaking",
    thinking: "A ball flies the way you throw it, and a loudspeaker is loudest in front, where its cone moves toward you. So the line on which the charge moves looked like the direction of its light.",
    why: [
      "Let a friend move a glowing stick up and down in the dark. From the side you see a long bright line. Now lie down on the floor right under it. The same motion has shrunk to a point that stands still.",
      "The field that reaches you copies only the motion that you see as sideways. From the side that is all of it. From straight above or below it is nothing. Sound is different: there the air itself is pushed toward you.",
    ],
    fix: "Go to the place of the viewer in your mind, and ask how far the charge seems to move sideways from there.",
    always: "Look from the viewer's place. Only sideways motion sends light there.",
  },
  {
    id: "wave-or-frequency", habit: "names", name: "Swapped long waves and fast ones",
    thinking: "A longer wave seems bigger, and bigger things seem to do more: shine more, or be scattered more. But a long wave is a slow one, and slow shaking does less.",
    why: [
      "Think of long trucks and small cars, bumper to bumper, all at the same speed. In a minute fewer trucks pass you, because each one is longer. All light runs at one speed too. Twice the wavelength means half as many waves in each second.",
      "And now look up. If long waves were scattered most, the sky would be red and the setting Sun blue. You have seen that it is the other way around.",
    ],
    fix: "Turn a wavelength into a frequency in your mind first. Longer is slower, and slower is scattered less.",
    always: "Longer wave, slower shaking, less scattering.",
  },
  {
    id: "lamps-just-add", habit: "adding", name: "Counted heads and nothing else",
    thinking: "Each atom gives its share of light, so the total seems to be the number of atoms times one share. For the lamps in your room that is just right, because they know nothing of each other.",
    why: [
      "Two waves of height 1 that arrive in step make a wave of height 2, and its brightness is 4. Two that arrive half a cycle apart make nothing at all. Both times there are two sources.",
      "Look at a cloud. All its water was there before, as vapor in air that looked perfectly clear. Not one molecule has been added, and now it is bright. So the number alone cannot decide it. What counts is how the molecules stand to each other.",
    ],
    fix: "Ask first whether the waves keep step. If they do, add their heights and then square. If they come by chance, add the brightnesses.",
    always: "First ask: in step, or by chance? Only then add.",
  },
  {
    id: "always-in-step", habit: "adding", name: "Put everything in step",
    thinking: "Many that work together do more than many that work alone. So you let all the waves add up. In a tiny clump, or straight ahead in a beam, they really do.",
    why: [
      "Shine a laser pointer through a thick piece of clear glass. All its atoms are shaken by one and the same beam, and still you see hardly anything from the side. In step in one direction means out of step in another: half a wave farther on there is an atom that cancels the first.",
      "And the atoms of a lamp are not in step at all. Each one starts its flash by chance. Two waves help each other as often as they cancel, and on average nothing is gained.",
    ],
    fix: "Ask it for the place of the viewer: do the waves arrive there together? In a clump smaller than a wave, yes. In a large even piece, seen from the side, no. From separate atoms, only by chance.",
    always: "In step for whom? Check it from the place of the viewer.",
  },
  {
    id: "colored-things", habit: "cause", name: "Looked for something colored",
    thinking: "Color mostly comes from colored things: paint, dye, a red wall that throws red light on your hand. So there seems to be something blue, white or red here that gives its color to the light, or takes a color away.",
    why: [
      "Stir a few drops of milk into a glass of water and shine a white lamp through it in the dark. From the side it looks bluish, and the lamp seen through it looks orange. There is nothing blue in the glass and nothing orange. Both colors were in the white light.",
      "Crush a clear ice cube, and you get something white. Nothing white was added. The many small faces turn the light aside, all colors alike.",
    ],
    fix: "Start from white light and ask what happens to it here. Which part is turned aside, and which part goes on?",
    always: "White light holds all colors. Ask which part is turned aside.",
  },
  {
    id: "trusted-the-eye", habit: "everyday", name: "Trusted the eye too far",
    thinking: "Seeing feels like looking through a window at what is there. What you do not see seems not to be there, and the one color that you see seems to be all of the light.",
    why: [
      "A rainbow is made of sunlight and nothing else, and it ends in violet. So violet is in the light, though nobody calls the Sun violet. Hold a CD under the blue sky, away from the Sun, and it shows every color in it, from violet to red.",
      "Your eye reports only light that goes into it. A beam that passes by stays dark until something turns a part of it toward you. And out of all the colors that arrive, the eye makes a single one, with little weight for violet.",
    ],
    fix: "Ask two things: which light really goes into the eye, and how well does the eye see each part of it?",
    always: "Not seen does not mean not there.",
  },
  {
    id: "sky-or-beam", habit: "names", name: "Mixed up the sky and the beam",
    thinking: "The blue sky and the red Sun at evening are both sunlight that has met the same air. So it seems that a color which is strong in the one should be strong in the other as well.",
    why: [
      "Count it out. Send 100 blue rays and 100 red ones into the air, and let it turn aside 80 of the blue and 27 of the red. In the sky you find 80 blue and 27 red. In the beam that is left there are 20 blue and 73 red.",
      "So each of the two has what the other one lacks. While you watch a red sunset, people farther west have a blue sky over them. It is lit with the blue that is missing from your Sun.",
    ],
    fix: "Decide first which light reaches the eye: the part that was turned aside, or the part that is left in the beam.",
    always: "Turned aside or left over? One has what the other lacks.",
  },
  {
    id: "lost-units", habit: "units", name: "Lost a unit on the way",
    thinking: "Your way was right, and so the work felt finished. But the numbers here run from billionths of a second to many kilometers. Somewhere a power of ten, or the step from cycles to radians, slipped away.",
    why: [
      "Hold the result against something you know. Light goes 30 cm in a billionth of a second. So a flash that lasts ten of them is about 3 m long. It is not as long as the way to the Moon, and not as thin as a hair.",
      "One cycle is 2π radians, a little more than 6. Whoever counts one and writes down the other is off by that much. With meters and kilometers it is a factor of 1,000.",
    ],
    fix: "Write the unit behind every number. Turn everything into meters and seconds first, and change to the unit that is asked only at the end.",
    always: "Carry the unit through every line, and change it only once.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers, and then divided the wrong way around, or multiplied where you should divide. That happens easily when many powers of ten are in play.",
    why: [
      "Try an extreme. Twice as many molecules must stop the light sooner, so the distance has to get shorter. If your way makes it longer, it is turned over.",
      "The same with time. An atom that shines longer must send a longer train of waves. If yours gets shorter, something stands below the line that belongs above it.",
    ],
    fix: "Before you trust a fraction, say in words: more of this gives more of that, or less?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "all-gone", habit: "scaling", name: "Took the same amount each time",
    thinking: "If 1 km of air takes a tenth of the light, then 10 km seem to take all of it. With money it goes like that: spend 10 dollars ten times, and the 100 are gone.",
    why: [
      "Each kilometer takes a tenth of what reaches it, not a tenth of what there was at the start. From 100 parts 90 are left, then 81, then 73. It gets less and less, but some is always left.",
      "You see the proof every clear evening. At the horizon the light of the Sun crosses about 300 km of air as dense as down here. That is more than the typical distance even for red. If the light ended there, you could never watch the Sun go down.",
    ],
    fix: "Count how many typical distances long the way is. For each one multiply by 0.37, and never subtract.",
    always: "The same share each time, not the same amount. Multiply.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left one part out",
    thinking: "More than one thing matters here, and you followed the one that stands out. The other is easy to lose, because it comes later in the text or hides in a small factor.",
    why: [
      "Let a charge swing twice as often, but only half as far. The first change alone gives 16 times the light. The second alone leaves a quarter. Together that is 4 times. Forget one of them, and you are far off.",
      "Or take all the light of an aerial. Right above it nobody gets anything. Whoever multiplies the strength beside it by the whole sphere has counted light that was never sent. Only two thirds of it are real.",
    ],
    fix: "List everything that differs, and everything that stands in the rule. Give each its own factor, and then multiply them all.",
    always: "Count the changes, then count your factors. The two must agree.",
  },
  {
    id: "next-door", habit: "reading", name: "True, but not what was asked",
    thinking: "What you gave is true, and so it feels like the answer. But it answers the question next door: a number from the middle of the way, a comparison with something else, or a fact that settles nothing here.",
    why: [
      "Ten atoms in step are 100 times as bright as one atom. They are also 10 times as bright as ten atoms at random. Both sentences are true. Only the second one tells you what you gain by putting them in step.",
      "With facts it is the same. \"The air in a room looks clear\" is true if air is a very thin ink, and it is also true if air scatters. A fact that fits both stories cannot tell you which one is right.",
    ],
    fix: "Read the last sentence once more. Compared with what? In which unit? And would this fact be any different if the other story were true?",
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
    id: "shaking-shines", name: "How much light a shaking charge sends",
    spot: "Something shakes faster, farther, or with more charge or current, and you are asked for the light, the power or the radiation resistance.",
    teach: [
      "Hold one end of a long rope. Move your hand up and down slowly, and the rope near you follows. Hardly anything runs away. Now jerk it, and a kink races off to the far end. What sends something away is not how fast your hand moves, but how suddenly its motion changes. For a charge that is the acceleration.",
      "Let a charge swing twice as often, just as far. It covers the same way in half the time, so it moves twice as fast. It also has to turn around twice as soon. Twice the speed, lost in half the time, is 4 times the acceleration. The field follows the acceleration, and the energy goes as the square of the field: 4 × 4 = 16.",
      "Now let it swing twice as far, just as often. It only moves twice as fast, so the acceleration and the field double, and the light becomes 2 × 2 = 4 times as much. A charge twice as large does the same. So does twice the current, or twice the length of wire.",
      "To go backward, take roots. For 81 times the light by frequency alone, the acceleration must be √81 = 9 times as large, and the frequency √9 = 3 times.",
    ],
    see: {
      demo: { plot: "shmrates" },
      guess: "At ω = 1 the greatest acceleration is as large as the greatest distance. Now set ω to 1.5. Will the greatest acceleration be 1.5 times as large? And if this were a charge, how much more light would it send?",
      saw: "The greatest acceleration grows to 2.25, which is 1.5 × 1.5, though the swing is just as wide. The light goes as the square of that: 2.25 × 2.25 is about 5. Half as fast again, and five times the light.",
    },
    plan: [
      "List what changes: how often it swings, how far, how much charge or current, how long the wire.",
      "Find the factor for the field. The frequency counts twice, everything else once. (For a current it counts once, because a current already is charge times speed.)",
      "Square that factor. This is the light, the power, or the resistance.",
      "Backward: take the root for the field first. If only the frequency of a swing changed, take the root again.",
    ],
    say: {
      ask: "Why does a charge that shakes twice as fast send out 16 times as much light, and not just twice as much?",
      points: ["It moves twice as fast", "It also has to turn around in half the time, so its acceleration is 4 times as large", "The field it sends follows the acceleration", "The energy goes as the square of the field, 4 × 4 = 16"],
      model: "If it goes back and forth twice as often over the same distance, it has to move twice as fast. And it has only half the time to turn that speed around. Both together make the acceleration four times as large, and so the field it sends out is four times as strong. Light is energy, and energy goes as the square of the field. Four times four is sixteen.",
    },
    step: "Faster shaking, far more light",
    before: { lesson: "harmonic-oscillator", what: "why the greatest acceleration of a swing is ω² times its size" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.pick(["often", "often", "far", "charge", "current"] as const), k = kind === "charge" ? r.pick([2, 3, 4, 5, 6, 8]) : r.pick([1.2, 1.3, 1.5, 1.6, 2, 2.5, 3, 4, 5, 6, 10]), power = kind === "often" ? 4 : 2, F = k ** power;
        const story = {
          often: r.pick([`Two ions are held in two traps and swing equally far. One of them swings ${times(k)} as often in each second. How many times as much light does it send out?`, `An electron in a beam is shaken by magnets. Then it is shaken ${times(k)} as often in each second, just as far to each side. How many times as much light does it send out now?`, `In two aerials the electrons swing over the same distance. In the first one they swing ${times(k)} as often. How many times as much power does the first aerial send out?`]),
          far: r.pick([`An ion swings in a trap and shines. A push makes it swing ${times(k)} as far to each side, just as often as before. How many times as much light does it send out?`, `Strong light makes the electrons of an atom swing ${times(k)} as far as weak light of the same color does. How many times as much light do they send out?`]),
          charge: r.pick([`Two charged specks of dust swing in the same way, equally far and equally often. One carries ${times(k)} the charge of the other. How many times as much power does it send out?`, `Two ions swing side by side, equally far and equally often. One carries ${times(k)} the charge. How many times as much light does it send out?`]),
          current: r.pick([`A radio station raises the current in its aerial to ${times(k)} its old size, at the same frequency. How many times as much power goes out?`, `The current in a small radio aerial is made ${times(k)} as large. The frequency stays the same. How many times as much power goes out?`]),
        }[kind];
        const fast = kind === "often", what = { far: "distance", charge: "charge", current: "current", often: "frequency" }[kind];
        return {
          question: story,
          right: { value: F, why: fast ? `The acceleration goes as the square of the frequency, and the light as the square of that. So multiply ${num(k)} by itself four times over: ${num(F)}.` : `${capital(times(k))} the ${what} gives ${times(k)} the field. The energy goes as its square: ${num(k)} × ${num(k)} = ${num(F)}.` },
          wrong: fast ? [
            { value: k * k, why: `${num(k * k)} is the factor for the acceleration, and for the field. The light goes as the square of that.`, mistake: "wrong-power", work: [`${num(k)} × ${num(k)} = ${num(k * k)}`] },
            { value: k, why: "You let the light grow evenly with the frequency. But it grows with the fourth power of it.", mistake: "grows-evenly", work: [`${times(k)} as often, ${times(k)} the light`] },
            { value: 4 * k, why: `You multiplied by 4. The 4 is a power: ${num(k)} has to stand there four times as a factor.`, mistake: "wrong-power", work: [`4 × ${num(k)} = ${num(4 * k)}`] },
          ] : [
            { value: k, why: `${num(k)} is the factor for the field. The energy goes as its square.`, mistake: "field-for-brightness", work: [`${times(k)} the ${what}, ${times(k)} the power`] },
            { value: k ** 4, why: `The fourth power belongs to the frequency, and the frequency has not changed. The ${what} comes in squared.`, mistake: "wrong-power", work: [`${num(k)}⁴ = ${num(k ** 4)}`] },
            { value: 2 * k, why: `You doubled the factor. Squared means ${num(k)} times itself.`, mistake: "wrong-power", work: [`2 × ${num(k)} = ${num(2 * k)}`] },
          ],
          typed: { unit: "times", hint: fast ? "First the factor for the acceleration. Then square it." : `The field goes as the ${what}. And the energy?` },
          solution: fast ? [`It swings ${times(k)} as often over the same distance, so its acceleration is ${num(k)} × ${num(k)} = ${num(k * k)} times as large.`, `The field follows the acceleration, and the energy goes as the square of the field.`, `${num(k * k)} × ${num(k * k)} = ${num(F)} times.`] : [`The frequency is the same, so ${times(k)} the ${what} gives ${times(k)} the field.`, `The energy goes as the square of the field: ${num(k)} × ${num(k)} = ${num(F)} times.`],
          sense: fast ? `Even a small gain counts four times over. That is why blue light and red light fare so differently in the air.` : `More than ${times(k)}, because the energy grows faster than the field. But it is nothing like the fourth power that the frequency brings.`,
          proof: () => sent(kind === "charge" || kind === "current" ? k : 1, kind === "far" ? k : 1, fast ? k : 1) / sent(1, 1, 1),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const f1 = r.pick([20, 30, 40, 50, 60, 80, 100, 150, 200]), k = r.pick([1.25, 1.5, 1.75, 2.25, 2.5, 3, 3.5]), f2 = f1 * k, F = k ** 4, who = r.pick(PEOPLE);
          return {
            question: `${who} lets the electrons in a test aerial swing at ${num(f1)} million swings a second, and then at ${num(f2)} million. They swing just as far both times. How many times as much power goes out the second time?`,
            right: { value: F, why: `${num(f2)}/${num(f1)} = ${num(k)}, and the power goes as the fourth power of the frequency: ${num(k)}⁴ = ${num(F)}.` },
            wrong: [
              { value: k * k, why: `${num(k * k)} is the factor for the acceleration. The power goes as the square of that.`, mistake: "wrong-power", work: [`${num(k)}² = ${num(k * k)}`] },
              { value: k, why: "That is how many times the frequency has grown. The power grows much faster.", mistake: "grows-evenly", work: [`${num(f2)}/${num(f1)} = ${num(k)}`] },
              { value: 4 * k, why: `The 4 is a power, not a factor: ${num(k)} times itself, and that times itself.`, mistake: "wrong-power", work: [`4 × ${num(k)} = ${num(4 * k)}`] },
            ],
            typed: { unit: "times", hint: "How many times has the frequency grown? Square that, and square it again." },
            solution: [`The frequency has grown by the factor ${num(f2)}/${num(f1)} = ${num(k)}.`, `The swing is just as wide, so the acceleration has grown by ${num(k)}² = ${num(k * k, 4)}.`, `The power goes as the acceleration squared: ${num(k * k, 4)}² = ${num(F)} times.`],
            sense: `The electrons need not swing any farther for this. They only have to do it ${times(k)} as often.`,
            proof: () => sent(1, 1, f2) / sent(1, 1, f1),
          };
        }
        if (kind === 1) {
          const F = r.pick([2, 3, 5, 10, 16, 20, 30, 50, 81, 100, 200, 256, 500, 625, 1000]), k = F ** 0.25;
          const story = r.pick([`An electron is shaken back and forth over the same small distance. How many times as often must it shake to send out ${times(F)} as much light?`, `An ion swings in a trap. You want it to send out ${times(F)} as much light, and it cannot swing any farther. How many times as often must it swing?`, `Two charges swing equally far, and one sends out ${times(F)} as much light as the other. How many times as often does it swing?`]);
          return {
            question: story,
            right: { value: k, why: `The light goes as the fourth power of the frequency. So take the root of ${num(F)} and then the root of that: ${num(k)}.` },
            wrong: [
              { value: Math.sqrt(F), why: `The root of ${num(F)} is the factor for the acceleration. The acceleration goes as the square of the frequency, so take the root once more.`, mistake: "wrong-power", work: [`√${num(F)} = ${num(Math.sqrt(F))}`] },
              { value: F, why: "You let the frequency grow just as much as the light. A far smaller gain is enough.", mistake: "grows-evenly", work: [`${times(F)} the light, ${times(F)} the frequency`] },
              { value: F / 4, why: "You divided by 4. But the 4 is a power, so it takes roots to undo it.", mistake: "wrong-power", work: [`${num(F)}/4 = ${num(F / 4)}`] },
            ],
            typed: { unit: "times", hint: "Which number, multiplied by itself four times over, gives this factor? Take a root twice." },
            solution: [`The light goes as the acceleration squared. So the acceleration must be √${num(F)} = ${num(Math.sqrt(F), 4)} times as large.`, "For the same width of swing, the acceleration goes as the frequency squared.", `So the frequency must be √${num(Math.sqrt(F), 4)} = ${num(k)} times as large.`],
            sense: `Check it forward: ${num(k)} × ${num(k)} × ${num(k)} × ${num(k)} brings you back to about ${num(F)}.`,
            proof: () => solve((q) => sent(1, 1, q) / sent(1, 1, 1) - F, 0.5, 10),
          };
        }
        // Hand-held and on a car it is a few watts, for a radio amateur some hundred, for a station many thousand.
        const [rod, R, most] = r.pick([["The rod of a small transmitter, half a wave long,", 73, 1], ["An upright rod a quarter of a wave long, on the metal roof of a van,", 36.5, 2], ["The aerial of a radio amateur, half a wave long,", 73, 5], ["The aerial of a ship, half a wave long,", 73, 6], ["The aerial of a radio station, half a wave long,", 73, 40], ["The mast of a radio station, a quarter of a wave high, standing on the ground,", 36.5, 40]] as const);
        const amps = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]), P = 0.5 * amps * amps * R;
        if (amps > most || (most > 6 && amps < 3)) return null;
        return {
          question: `${rod} has a radiation resistance of ${R} ohms. The current in it swings with a greatest size of ${num(amps)} amperes. How much power goes out as radio waves, on average?`,
          right: { value: P, why: `The average power is ½ I₀² R: ½ × ${num(amps)}² × ${R} = ${num(P, 4)} watts.` },
          wrong: [
            { value: 2 * P, why: "That is the power at the moment when the current is greatest. The current swings, and the average of its square is half of the greatest square.", mistake: "one-part-only", work: [`${num(amps)}² × ${R} = ${num(2 * P, 4)} W`] },
            { value: 0.5 * amps * R, why: "The current was not squared. A larger current needs a larger voltage too, so it counts twice.", mistake: "field-for-brightness", work: [`½ × ${num(amps)} × ${R} = ${num(0.5 * amps * R)}`] },
            { value: amps * R, why: "Current times resistance is the voltage. The power is that times the current again, and then the average.", mistake: "next-door", work: [`${num(amps)} × ${R} = ${num(amps * R)} volts`] },
          ],
          typed: { unit: "W", hint: "Power is I² R. The current swings, so what is the average of its square?" },
          solution: ["The power in a resistor is I² R, and an aerial acts like one. The power goes out as waves here, not as heat.", `At its greatest the current squared is ${num(amps)}² = ${num(amps * amps)}. The average of the square is half of that, ${num((amps * amps) / 2)}.`, `${num((amps * amps) / 2)} × ${R} = ${num(P, 4)} W.`],
          sense: P < 10 ? "That is like a walkie-talkie, which sends with a watt or a few." : P < 1500 ? "That is like the light bulbs or the kettle in a home, and it is enough for a radio amateur to be heard in other countries." : "Big stations send with thousands or tens of thousands of watts, so this fits.",
          // Another way: the energy that voltage times current hands over, moment by moment, through one cycle.
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) { const now = amps * Math.cos((2 * Math.PI * i) / 1000); sum += now * (R * now); } return sum / 1000; },
        };
      }
      if (r.chance(0.4)) {
        const often = r.pick([1.5, 2, 3, 4]), far = r.pick([2, 3, 4, 5, 6]), F = often ** 4 / far ** 2, share = { 2: "half", 3: "a third", 4: "a quarter", 5: "a fifth", 6: "a sixth" }[far], thing = r.pick(["An ion in a trap", "An electron between two plates", "The electron of an atom"]);
        if (r.chance(0.5)) return often ** 2 === far ? null : {
          question: `${thing} swings and shines. Now it is made to swing ${times(often)} as often, but only ${share} as far. How many times as much light does it send out as before?`,
          right: { value: F, why: `The frequency alone gives ${num(often)}⁴ = ${num(often ** 4)}. The smaller swing divides by ${far}² = ${far * far}. Together that is ${num(F)}.` },
          wrong: [
            { value: often ** 4, why: `That would be right if it swung just as far as before. It swings only ${share} as far.`, mistake: "one-part-only", work: [`${num(often)}⁴ = ${num(often ** 4)}`] },
            { value: often ** 4 / far, why: `The width of the swing comes in squared too. So divide by ${far * far}, not by ${far}.`, mistake: "field-for-brightness", work: [`${num(often ** 4)}/${far} = ${num(often ** 4 / far)}`] },
            { value: (often / far) ** 2, why: "Both were squared. But the frequency goes to the fourth power, because the acceleration already has its square.", mistake: "wrong-power", work: [`(${num(often)}/${far})² = ${num((often / far) ** 2)}`] },
            { value: often / far, why: "You let the light go evenly with both. It goes as the fourth power of the one and the square of the other.", mistake: "grows-evenly", work: [`${num(often)}/${far} = ${num(often / far)}`] },
          ],
          typed: { unit: "times", hint: "Work out the factor for the acceleration first: twice the frequency factor, once the width. Then square." },
          solution: [`The acceleration goes as the frequency squared times the width: ${num(often)}² / ${far} = ${num(often ** 2 / far)} times as large.`, "The light goes as the square of the acceleration.", `So it is ${num(often)}⁴ / ${far}² = ${num(often ** 4)}/${far * far} = ${num(F)} times as much.`],
          sense: F > 1 ? "It is still more than before, though the swing is smaller. Frequency is worth more than width." : "It is less than before. Here the smaller swing costs more than the faster shaking brings.",
          proof: () => sent(1, 1 / far, often) / sent(1, 1, 1),
        };
        const slower = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 10]);
        return {
          question: `${thing} swings and shines. Now it is made to swing only once in the time in which it swung ${times(slower)} before. How many times as far must it swing to send out just as much light?`,
          right: { value: slower ** 2, why: `The light stays the same if the acceleration does. The acceleration goes as the frequency squared, so the width must make up for ${num(slower)}² = ${num(slower ** 2)}.` },
          wrong: [
            { value: slower, why: "That keeps the speed the same, not the acceleration. It also has more time to turn around now.", mistake: "grows-evenly", work: [`${times(slower)} slower, ${times(slower)} as far`] },
            { value: slower ** 4, why: `${num(slower ** 4)} is what the light loses. The width comes in squared, so its root is enough.`, mistake: "wrong-power", work: [`${num(slower)}⁴ = ${num(slower ** 4)}`] },
            { value: Math.sqrt(slower), why: "The powers changed places. The frequency goes to the fourth power and the width only to the second, so the width has more to do.", mistake: "upside-down", work: [`√${num(slower)} = ${num(Math.sqrt(slower))}`] },
          ],
          typed: { unit: "times", hint: "What must stay the same for the same light? How does it depend on the frequency, and on the width?" },
          solution: ["The light goes as the square of the acceleration. So the acceleration has to stay the same.", `The frequency is ${times(slower)} smaller, and the acceleration goes as its square. That alone makes the acceleration ${times(slower ** 2)} smaller.`, `The acceleration goes evenly with the width. So the width must be ${times(slower ** 2)} as large.`],
          sense: "This is why an aerial for long radio waves needs so much more current, or a much longer rod, than one for short waves.",
          proof: () => solve((x) => sent(1, x, 1 / slower) / sent(1, 1, 1) - 1, 0.5, 200),
        };
      }
      const wave = r.pick([10, 15, 20, 30, 40, 60, 100, 150, 200, 300, 400, 500]), share = r.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05, 0.06, 0.08, 0.1]), long = wave * share, R = 80 * (Math.PI * share) ** 2, askPower = r.chance(0.5), amps = r.pick([2, 4, 5, 10, 20]), P = 0.5 * amps * amps * R;
      const scale = askPower ? 0.5 * amps * amps : 1, unit = askPower ? "W" : "ohms", last = (x: number) => (askPower ? [`½ × ${amps}² × ${num(x, 4)} = ${show(x * scale)} W`] : []);
      if (long < 0.2 || long > 25) return null;
      const place = r.pick(long < 1.5 ? ["on a car", "on a truck", "on a small boat", "on the roof of a house"] : long < 5 ? ["on the roof of a house", "in a tent camp", "on a fishing boat", "on a lighthouse"] : ["on a large ship", "at a coast station", "at an airfield"]);
      return {
        question: `A short rod ${place} sends radio waves ${num(wave)} m long. It acts like a full current along ${num(long)} m. A half-wave rod acts like a full current along λ/π, and its resistance comes out as 80 ohms. ${askPower ? `How much power does the short rod send out, on average, when its current swings with a greatest size of ${amps} amperes?` : "How large is the radiation resistance of the short rod?"}`,
        right: { value: R * scale, why: `λ/π is ${num(wave / Math.PI, 4)} m. The rod counts for ${num(long)}/${num(wave / Math.PI, 4)} = ${num(Math.PI * share, 4)} of that, and the resistance goes as the square: 80 × ${num(Math.PI * share, 4)}² = ${num(R)} ohms.${askPower ? ` With ½ I₀² R that makes ${show(P)} W.` : ""}` },
        wrong: [
          { value: 80 * Math.PI * share * scale, why: "The share of the length is the share of the field. Power and resistance go as its square.", mistake: "field-for-brightness", work: [`80 × ${num(Math.PI * share, 4)} = ${num(80 * Math.PI * share)} ohms`, ...last(80 * Math.PI * share)] },
          { value: 80 * share ** 2 * scale, why: `You compared the rod with the whole wave of ${num(wave)} m. The 80 ohms belong to a length of λ/π, which is ${num(wave / Math.PI)} m.`, mistake: "one-part-only", work: [`${num(long)}/${num(wave)} = ${num(share)}`, `80 × ${num(share)}² = ${num(80 * share ** 2)} ohms`, ...last(80 * share ** 2)] },
          { value: askPower ? 2 * P : 80 / (Math.PI * share) ** 2, why: askPower ? "That is I₀² R, the power at the greatest current. The average is half of it." : "Turned over. A shorter rod sends less, so its radiation resistance is smaller, not larger.", mistake: askPower ? "one-part-only" : "upside-down", work: askPower ? [`${amps}² × ${num(R, 4)} = ${show(2 * P)} W`] : [`80/${num(Math.PI * share, 4)}² = ${show(80 / (Math.PI * share) ** 2)} ohms`] },
        ],
        typed: { unit, hint: "Which share of λ/π does this rod count for? The field goes as that share. And the resistance?" },
        solution: [
          `The 80 ohms belong to a full current along λ/π = ${num(wave)}/3.1416 = ${num(wave / Math.PI, 4)} m.`,
          `The short rod counts for ${num(long)} m, and that is the share ${num(long)}/${num(wave / Math.PI, 4)} = ${num(Math.PI * share, 4)}.`,
          "At the same current the field goes as the length, and the power as the square of the field. So the resistance goes as the square of this share.",
          `80 × ${num(Math.PI * share, 4)}² = ${num(R, 4)} ohms.`,
          ...(askPower ? [`The average power is ½ I₀² R = ½ × ${amps}² × ${num(R, 4)} = ${show(P)} W.`] : []),
        ],
        sense: R < 0.7 ? "That is very little. The metal of the rod and its coil often have more resistance than this, and then most of the power only warms them." : "It is much less than the 73 ohms of a rod half a wave long, as it must be for so short a rod.",
        // Another way: let a charge of 1 swing so that it carries the same current times length, and add up what crosses a sphere.
        proof: () => { const w = (2 * Math.PI * LIGHT) / wave, current = 3; return ((2 * sent(1, (current * long) / w, w)) / current ** 2) * scale; },
      };
    },
  },
  {
    id: "where-it-goes", name: "Where the light goes",
    spot: "You are asked how strong the light is in one direction or at one distance, or how much goes out in all directions together.",
    teach: [
      "Let a friend swing a glowing stick up and down in the dark. Stand to the side, and you see the whole length of the motion. Climb a ladder and look down on it at a slant, and the line gets shorter. Look from straight above, and it is only a point. The field that a shaking charge sends to you copies exactly what you see: only the sideways part of the motion.",
      "So call the angle between your line of sight and the line of shaking θ. At 90° you get all of the field, at 30° half of it, at 0° nothing. That share is sin θ. The energy goes as the square: all of it, a quarter, nothing.",
      "Now go farther away. The field falls as 1/r, so the energy on each square meter falls as 1/r². Nothing is lost by that. The same light is only spread over a larger sphere, as butter gets thinner on a larger slice of bread.",
      "For the total, take the sphere of 4π r² square meters. If every square meter got as much as the best ones, level with the charge, you would multiply by that. But the places above and below get less. On average a square meter gets two thirds of the best.",
    ],
    see: {
      demo: { plot: "aerial" },
      guess: "The angle is counted from the rod. At 90° you get everything. How much of the energy is left at 45°: more than half, half, or less? And at 30°? Move the slider and read off the energy.",
      saw: "At 45° the field is 0.71 and the energy just half, 0.50. At 30° the field is half, but the energy only a quarter. At 0° there is nothing at all: the rod sends no waves along its own line.",
    },
    plan: [
      "Mark the line of shaking, and the angle θ between it and the line to the viewer.",
      "The share of the field is sin θ. Square it for the energy.",
      "For the distance: the field goes as 1/r, the energy on each square meter as 1/r².",
      "For the power in all directions: 2/3 × the energy level with the charge × 4π r².",
    ],
    say: {
      ask: "An airplane flies exactly over a radio mast. Why does its radio go silent there, though it is closer than ever?",
      points: ["The charges in the mast move up and down", "The airplane looks at them along that line", "From there their motion has no sideways part", "Only sideways motion sends a field to the viewer"],
      model: "The electrons in the mast run up and down. A field reaches you only from the part of the motion that looks sideways from where you are. From straight above they only come nearer and go away again, and nothing of it is sideways. So nothing is sent there, and being close does not help. A bit to the side the signal comes back.",
    },
    step: "Not the same in all directions",
    before: { lesson: "electromagnetic-radiation", what: "why only the sideways part of the motion counts, and why the field falls as 1/r" },
    make: (r, level): Made | null => {
      const sin = (d: number) => Math.sin(d * DEG), cos = (d: number) => Math.cos(d * DEG);
      if (level === 1) {
        if (r.chance(0.5)) {
          const angle = 5 * r.int(2, 16), share = sin(angle) ** 2 * 100;
          const story = r.pick([
            `A radio mast stands upright. A drone and a car are equally far from it. The car is level with the mast. The line from the mast to the drone makes an angle of ${angle}° with the mast.`,
            `A short aerial rod hangs upright under a balloon. A second balloon is level with it. A third one is just as far away, but the line to it makes an angle of ${angle}° with the rod.`,
            `An electron shakes up and down. One detector stands level with it. Another one is just as far away, but the line to it makes an angle of ${angle}° with the line of shaking.`,
          ]), whom = story.startsWith("A radio") ? ["the drone", "the car"] : story.startsWith("A short") ? ["the third balloon", "the second one"] : ["the second detector", "the first"];
          return {
            question: `${story} How much energy reaches each square meter at ${whom[0]}, in percent of what ${whom[1]} gets?`,
            right: { value: share, why: `Seen from there, the share sin ${angle}° = ${num(sin(angle))} of the motion is sideways. That is the field. The energy goes as its square: ${num(share)} percent.` },
            wrong: [
              { value: sin(angle) * 100, why: `That is the share of the field. Energy goes as its square: ${num(sin(angle))} × ${num(sin(angle))}.`, mistake: "field-for-brightness", work: [`sin ${angle}° = ${num(sin(angle))}`] },
              { value: cos(angle) ** 2 * 100, why: "You took the cosine. That is the part of the motion along your line of sight, and that part sends you nothing.", mistake: "along-the-shake", work: [`cos ${angle}° = ${num(cos(angle), 4)}`, `${num(cos(angle), 4)}² = ${num(cos(angle) ** 2)}`] },
              { value: (angle / 90) * 100, why: "The share does not grow evenly with the angle. It goes as the sine, and then the square.", mistake: "grows-evenly", work: [`${angle}/90 = ${num(angle / 90)}`] },
            ],
            typed: { unit: "%", hint: `Which share of the up and down motion looks sideways from there? Then square it.` },
            solution: [`Only motion that looks sideways from the viewer's place counts. At ${angle}° from the line of shaking that is the share sin ${angle}° = ${num(sin(angle), 4)}.`, `So the field is ${num(sin(angle), 4)} times as strong as level with it.`, `The energy goes as the square: ${num(sin(angle), 4)}² = ${num(share / 100)}, or ${num(share)} percent.`],
            sense: angle < 45 ? "This is nearer to the line of shaking than to the best place, so less than half arrives. On the line itself it would be nothing." : angle === 45 ? "Halfway between the best place and the dark one, the energy is just half." : "This is nearer to the best place, level with the charge, than to the line of shaking. So more than half arrives.",
            proof: () => 100 * seenSquared(angle),
          };
        }
        const near = r.pick([1, 2, 3, 4, 5, 8, 10, 20]), k = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 10]), field = r.chance(0.35), here = r.pick([12, 20, 30, 36, 45, 60, 80, 90, 120]), there = field ? here / k : here / k ** 2, unit = field ? "millivolts per meter" : "microwatts to each square meter", short = field ? "mV/m" : "µW/m²";
        return {
          question: `${field ? "The radio waves of a transmitter have" : "A transmitter brings"} ${field ? "a field of " : ""}${here} ${unit} at a distance of ${near} km. ${field ? "How strong is the field" : "How much is it"} at ${num(near * k)} km, in the same direction?`,
          right: { value: there, why: field ? `The field goes as 1/r. At ${times(k)} the distance it is ${here}/${num(k)} = ${num(there)} mV/m.` : `The energy on each square meter goes as 1/r². At ${times(k)} the distance it is ${here}/${num(k * k)} = ${num(there)} µW/m².` },
          wrong: [
            field ? { value: here / k ** 2, why: "That is how the energy falls. The question asks for the field, and it falls only as 1/r.", mistake: "field-for-brightness", work: [`${here}/${num(k)}² = ${num(here / k ** 2)}`] }
              : { value: here / k, why: "The field falls as 1/r. The energy goes as the square of the field, so it falls as 1/r².", mistake: "field-for-brightness", work: [`${here}/${num(k)} = ${num(here / k)}`] },
            { value: here, why: "What stays the same is the power through the whole sphere. Each square meter gets less, because the sphere has grown.", mistake: "next-door", work: ["The power is the same at every distance."] },
            { value: field ? here * k : here * k * k, why: "It gets weaker with distance, not stronger.", mistake: "upside-down", work: [field ? `${here} × ${num(k)} = ${num(here * k)}` : `${here} × ${num(k * k)} = ${num(here * k * k)}`] },
          ],
          typed: { unit: short, hint: field ? "The field of a shaking charge goes as 1/r." : "Four times the area must share the same light when you go twice as far." },
          solution: [`${num(near * k)} km is ${times(k)} as far as ${near} km.`, field ? `The field goes as 1/r: ${here}/${num(k)} = ${num(there)} mV/m.` : `The same power now crosses a sphere with ${num(k)}² = ${num(k * k)} times the area.`, ...(field ? [] : [`So each square meter gets ${here}/${num(k * k)} = ${num(there)} µW.`])],
          sense: field ? "The energy would have fallen much more, by the square of this factor." : "Nothing is lost on the way. The light is only spread thinner.",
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
          const [what, plane] = r.pick([["A weather balloon carries a short upright aerial rod", "a second balloon"], ["A drone carries a short upright aerial rod", "a second drone"], ["A small beacon with an upright aerial rod stands on a rock in the sea", "an airplane"], ["A glider carries a short upright aerial rod", "a helicopter"]] as const);
          return {
            question: `${what}. Level with it, ${near} km away, each square meter gets ${here} nanowatts. How much does it get at ${plane}, ${num(near * k)} km away, if the line to it makes an angle of ${angle}° with the rod?`,
            right: { value: there, why: `The distance alone leaves ${here}/${num(k * k)} = ${num(here / k ** 2, 4)}. The direction leaves the share sin² ${angle}° = ${num(sin(angle) ** 2)} of that: ${num(there)} nW/m².` },
            wrong: [
              { value: here / k ** 2, why: `That counts only the distance. From there the shaking also looks shorter, because of the ${angle}°.`, mistake: "one-part-only", work: [`${here}/${num(k)}² = ${num(here / k ** 2)}`] },
              { value: here * sin(angle) ** 2, why: `That counts only the direction. ${plane.replace(/^an? /, "The ")} is also ${times(k)} as far away.`, mistake: "one-part-only", work: [`${here} × ${num(sin(angle) ** 2, 4)} = ${num(here * sin(angle) ** 2)}`] },
              { value: (here * sin(angle)) / k, why: "Those are the factors for the field. The energy goes as the square of the field, so both have to be squared.", mistake: "field-for-brightness", work: [`${here} × ${num(sin(angle), 4)}/${num(k)} = ${num((here * sin(angle)) / k)}`] },
              { value: (here * cos(angle) ** 2) / k ** 2, why: "You took the cosine. That is the part of the motion along the line of sight, and it sends nothing.", mistake: "along-the-shake", work: [`cos² ${angle}° = ${num(cos(angle) ** 2, 4)}`, `${num(here / k ** 2, 4)} × ${num(cos(angle) ** 2, 4)} = ${num((here * cos(angle) ** 2) / k ** 2)}`] },
            ],
            typed: { unit: "nW/m²", hint: "Two things differ, the distance and the direction. Each has its own factor, and both go in squared." },
            solution: [`Distance: ${num(near * k)} km is ${times(k)} as far, so ${here}/${num(k)}² = ${num(here / k ** 2, 4)} nW would be left level with the rod.`, `Direction: the share sin ${angle}° = ${num(sin(angle), 4)} of the shaking looks sideways from there.`, `The energy goes as the square of that share: ${num(sin(angle) ** 2, 4)}.`, `${num(here / k ** 2, 4)} × ${num(sin(angle) ** 2, 4)} = ${num(there)} nW on each square meter.`],
            sense: `It must be less than the ${num(here / k ** 2)} that arrive at the same distance level with the rod.`,
            proof: () => (here * seenSquared(angle) * near ** 2) / (near * k) ** 2,
          };
        }
        const p = r.pick([5, 10, 15, 20, 25, 30, 40, 60, 70, 75, 80, 90]), angle = Math.asin(Math.sqrt(p / 100)) / DEG;
        const story = r.pick([`A radio mast stands upright. You fly around it at the same distance, from the level of the mast up toward the place right above it.`, `An electron shakes up and down. You carry a detector around it on a circle, from the level of the electron up to the top.`, `An aerial rod points straight up. A drone climbs along a circle around it, from the level of the rod toward the point above it.`, `A charged speck swings up and down. A sensor moves around it on a circle, starting level with the speck and going up.`]);
        return {
          question: `${story} At what angle from the line of shaking does each square meter still get ${p} percent of the energy that it gets at the level of ${story.includes("mast") ? "the mast" : story.includes("rod") ? "the rod" : story.includes("electron") ? "the electron" : "the speck"}?`,
          right: { value: angle, why: `The energy goes as sin² θ. So sin θ = √${num(p / 100)} = ${num(Math.sqrt(p / 100))}, and that sine belongs to ${num(angle)}°.` },
          wrong: [
            { value: Math.asin(p / 100) / DEG, why: `There the field has fallen to ${p} percent. The energy goes as its square, so the root of ${num(p / 100)} comes first.`, mistake: "field-for-brightness", work: [`sin θ = ${num(p / 100)}`, `θ = ${num(Math.asin(p / 100) / DEG)}°`] },
            { value: 90 - angle, why: "You took the cosine, the part of the motion along your line of sight. So this is the angle from the level, and the question counts from the line of shaking.", mistake: "along-the-shake", work: [`cos θ = ${num(Math.sqrt(p / 100))}`, `θ = ${num(90 - angle)}°`] },
            { value: 0.9 * p, why: "The energy does not grow evenly with the angle. It goes as the square of the sine.", mistake: "grows-evenly", work: [`${num(p / 100)} × 90° = ${num(0.9 * p)}°`] },
          ],
          typed: { unit: "°", hint: "Which share of the field gives this share of the energy? And which angle has that sine?" },
          solution: [`The energy goes as the square of the field, so the field must be √${num(p / 100)} = ${num(Math.sqrt(p / 100), 4)} of the full one.`, "That share is the sideways part of the motion, sin θ, with θ counted from the line of shaking.", `The angle whose sine is ${num(Math.sqrt(p / 100), 4)} is ${num(angle)}°.`],
          sense: p > 50 ? "More than half is still there, so this has to be nearer to the level, where θ is 90°, than to the line of shaking." : p < 50 ? "Less than half is left, so this has to be closer to the line of shaking than 45°." : "Half is left just in the middle.",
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
          question: `${carrierOf(P)} sends radio waves with a short rod. Level with the rod, ${km} km away, ${nanowatts(flow)} (10⁻⁹ W) ${flow === 1 ? "reaches" : "reach"} each square meter. How much power does the rod send out in all directions together?`,
          right: { value: P, why: `A sphere with a radius of ${km} km has ${num(sphere)} square meters. On average each gets two thirds of ${num(flow)} nW. Together that is ${num(P)} W.` },
          wrong: [
            { value: P * 1.5, why: "You gave every square meter of the sphere as much as the best ones get. Above and below the rod they get much less. On average it is two thirds.", mistake: "one-part-only", work: [`${num(sphere, 4)} × ${num(flow)} × 10⁻⁹ = ${num(P * 1.5)} W`] },
            { value: P / 4, why: "You used the area of a circle, π r². A whole sphere has four times as much, 4π r².", mistake: "one-part-only", work: [`2/3 × ${num(sphere / 4, 4)} × ${num(flow)} × 10⁻⁹ = ${num(P / 4)} W`] },
            { value: P * 2.25, why: "You divided by two thirds. But the average is less than the best place, so the total gets smaller.", mistake: "upside-down", work: [`${num(P * 1.5, 4)}/(2/3) = ${num(P * 2.25)} W`] },
          ],
          typed: { unit: "W", hint: "How many square meters does the sphere have? And does each of them get as much as those level with the rod?" },
          solution: [`Put a sphere with a radius of ${km} km = ${num(km * 1000)} m around the rod. Its area is 4π r² = ${num(sphere, 4)} m².`, `If each square meter got ${num(flow)} nW, that would be ${num(sphere * flow * 1e-9, 4)} W.`, "But the energy goes as sin² θ, and over a whole sphere that averages 2/3.", `So the power is 2/3 × ${num(sphere * flow * 1e-9, 4)} = ${num(P)} W.`],
          sense: P < 1 ? "Less than a watt, and yet it can be heard over many kilometers. Real weather balloons send with about a tenth of a watt." : P < 12 ? "That is like a walkie-talkie or a satellite of the size of a shoe box." : "Large satellites send with some tens of watts, so this fits.",
          proof: () => around(flow * 1e-9),
        };
      }
      const P = r.pick([0.1, 0.2, 0.5, 1, 2, 3, 5, 8, 10, 15, 20]);
      if (kind === 1) {
        const angle = 5 * r.int(4, 18), best = ((1.5 * P) / sphere) * 1e9, there = best * sin(angle) ** 2;
        if (there < 0.05 || there > 900) return null;
        return {
          question: `${carrierOf(P)} sends out ${num(P)} W of radio waves with a short rod. How much of it reaches each square meter ${km} km away, ${angle === 90 ? "level with the rod" : `where the line of sight makes an angle of ${angle}° with the rod`}? Answer in nanowatts (10⁻⁹ W).`,
          right: { value: there, why: `Spread evenly it would be ${num(best / 1.5)} nW on each square meter. Level with the rod it is 3/2 of that, ${num(best)}${angle === 90 ? "" : `, and at ${angle}° the share sin² ${angle}° = ${num(sin(angle) ** 2)} of it, ${num(there)} nW`}.` },
          wrong: [
            { value: best / 1.5, why: "You spread the power evenly over the sphere. A rod sends most of its light to the side and none along its own line.", mistake: "one-part-only", work: [`${num(P)}/(${num(sphere, 4)}) = ${num(P / sphere)} W`] },
            { value: (there * 4) / 9, why: "You multiplied by 2/3. But two thirds is the average, compared with the best place. So the best place gets 3/2 of the average.", mistake: "upside-down", work: [`${num(best / 1.5, 4)} × 2/3 = ${num((best * 4) / 9, 4)} nW`, ...(angle === 90 ? [] : [`${num((best * 4) / 9, 4)} × ${num(sin(angle) ** 2, 4)} = ${num((there * 4) / 9)} nW`])] },
            { value: angle === 90 ? 4 * there : best * sin(angle), why: angle === 90 ? "You used the area of a circle, π r². The power goes out in all directions, over the whole sphere of 4π r²." : `sin ${angle}° is the share of the field. The energy takes its square.`, mistake: angle === 90 ? "one-part-only" : "field-for-brightness", work: [angle === 90 ? `3/2 × ${num(P)}/(${num(sphere / 4, 4)}) = ${num((4 * there) / 1e9)} W` : `${num(best, 4)} × ${num(sin(angle), 4)} = ${num(best * sin(angle))} nW`] },
          ],
          typed: { unit: "nW/m²", hint: "Spread the power evenly over the sphere first. The place level with the rod gets 3/2 of that. Then take the direction." },
          solution: [`The sphere has 4π r² = 4π × ${num(km * 1000)}² = ${num(sphere, 4)} m². Spread evenly, each would get ${num(best / 1.5, 4)} nW.`, "That even share is the average. The average is 2/3 of the best place, so the best place, level with the rod, gets 3/2 of it.", `3/2 × ${num(best / 1.5, 4)} = ${num(best, 4)} nW.`, angle === 90 ? "And this is the best place, because sin 90° is 1." : `At ${angle}° it is the share sin² ${angle}° = ${num(sin(angle) ** 2, 4)} of that: ${num(there)} nW.`],
          sense: "Navigation satellites bring less than a ten-thousandth of a nanowatt to each square meter, and a phone can still use it. So this is plenty.",
          proof: () => (P / around(1)) * seenSquared(angle) * 1e9,
        };
      }
      const least = r.pick([0.1, 0.2, 0.5, 1, 2, 5, 10]), far = Math.sqrt((1.5 * P) / (4 * Math.PI * least * 1e-9)) / 1000, all = Math.sqrt(P / (4 * Math.PI * least * 1e-9)) / 1000;
      if (far < 1 || far > 300) return null;
      return {
        question: `${carrierOf(P)} sends out ${num(P)} W of radio waves with a short rod. A receiver needs ${nanowatts(least)} (10⁻⁹ W) on each square meter. How far away can it be, in the best direction? Answer in km.`,
        right: { value: far, why: `In the best direction each square meter gets 3/2 of the even share, 3 P/(8π r²). That falls to ${num(least)} nW at ${num(far)} km.` },
        wrong: [
          { value: all, why: "You spread the power evenly over the sphere. In the best direction there is half as much again, so it reaches farther.", mistake: "one-part-only", work: [`4π r² = ${num(P)}/(${num(least)} × 10⁻⁹) = ${num(P / (least * 1e-9))} m²`, `r = ${num(all)} km`] },
          { value: far * 2, why: "You used the area of a circle, π r². The power goes out over a sphere, 4π r².", mistake: "one-part-only", work: [`π r² = ${num((1.5 * P) / (least * 1e-9))} m²`, `r = ${num(2 * far)} km`] },
          { value: far * 1000, why: "That is in meters. The question asks for kilometers.", mistake: "lost-units", work: [`r = ${num(far * 1000)} m`] },
          { value: (far * 2) / 3, why: "You took 2/3 for the best direction. But it gets more than the average, not less, and that is the factor 3/2.", mistake: "upside-down", work: [`4π r² = 2/3 × ${num(P / (least * 1e-9))} m²`, `r = ${num((far * 2) / 3)} km`] },
        ],
        typed: { unit: "km", hint: "In the best direction the flow is 3/2 of the power divided by 4π r². For which r is that what the receiver needs?" },
        solution: ["Level with the rod is the best direction. There each square meter gets 3/2 of the even share P/(4π r²).", `So 4π r² = 3/2 × ${num(P)}/(${num(least)} × 10⁻⁹) = ${num((1.5 * P) / (least * 1e-9), 4)} m².`, `r² = ${num((1.5 * P) / (least * 1e-9) / 4 / Math.PI, 4)} m², and the root is ${num(far * 1000)} m = ${num(far)} km.`],
        sense: "To reach twice as far, the rod would need four times the power.",
        proof: () => solve((x) => (P / around(1)) * (km / x) ** 2 - least * 1e-9, 0.5, 1000),
      };
    },
  },
  {
    id: "atom-fades", name: "How long an atom shines",
    spot: "An atom, a flash or a wave train is in the question: how long it lasts, how many waves are in it, how wide its spectral line is, or its Q.",
    teach: [
      "Strike a glass with a spoon and it rings. The sound carries its energy away, a small share in every swing, and so it fades. An atom does the same with light. Its electron swings, sends out light, and has a bit less energy left after every swing.",
      "Q says how small that share is. Think of a purse from which you spend one part in a hundred each day. After 100 days not everything is gone. About 37 percent is left, because you always spend a share of what is still there. An atom spends the share 1/Q while its swing goes on by one radian. So after Q radians 37 percent of its energy is left. The time is Q divided by ω, the radians in a second.",
      "For an atom Q is about 50 million. That sounds long, but ω is about 3 × 10¹⁵ a second. So the time is only some hundred-millionths of a second. In that time light goes a few meters, and so long is the train of waves.",
      "A short train cannot have one exact frequency. Its spread, divided by the frequency, is 1/Q. So whoever measures how wide a line is knows how long the atom shines, and the other way around.",
    ],
    see: {
      demo: { plot: "atomglow" },
      guess: "At 600 nm the light falls to 37 percent in about 16 billionths of a second. Set the wavelength to 300 nm. Will the time be half as long?",
      saw: "It is only a quarter as long, about 4 billionths of a second. Light with half the wavelength has half the Q, and it also needs only half the time for each radian. Half of a half is a quarter.",
    },
    plan: [
      "Say which of the three you have: a time, a number of waves, or a width in frequency.",
      "Time and length belong together through the speed of light: 0.3 m in each billionth of a second.",
      "Number of waves = length of the train divided by one wavelength, both in meters.",
      "Width and time: Q = frequency ÷ width, and the time is Q ÷ ω, with ω = 2π × the frequency.",
      "What is left after a while: a factor of 0.37 for each fading time that has passed.",
    ],
    say: {
      ask: "Why can the light of an atom never have one perfectly exact color?",
      points: ["The atom loses energy by shining, so its light must end", "A train of waves that ends has only a certain number of waves in it", "Two frequencies that are very close look the same over so short a time", "So a short train fits a small range of frequencies"],
      model: "Because it shines, the atom loses energy, and after some hundred-millionths of a second its light is over. To tell apart two frequencies that are almost the same, you have to watch until one is a full wave ahead of the other. If the light ends before that, both fit equally well. So the light has a small range of frequencies, and it is wider the sooner the atom fades.",
    },
    step: "Sixteen billionths of a second",
    before: { lesson: "transients", what: "how a swing fades by the same share in every cycle, and what Q means" },
    make: (r, level): Made | null => {
      const [name, nm, ns] = r.pick([["sodium", 589, 16.2], ["rubidium", 780, 26.2], ["cesium", 852, 30.4], ["calcium", 423, 4.6], ["strontium", 461, 5], ["lithium", 671, 27.1], ["potassium", 767, 26.4], ["magnesium", 285, 2.1], ["ytterbium", 399, 5.5], ["barium", 553, 8.4], ["hydrogen", 122, 1.6]] as const);
      const atom = `${an(name)} atom`, GO = 0.3;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const t = r.chance(0.6) ? ns : r.pick([0.5, 2, 3, 6, 8, 10, 12, 20, 25, 40, 50]), long = GO * t, thing = t === ns ? `${capital(atom)} shines` : r.pick(["The flash of a fast LED lasts", "A laser pulse lasts", "The light of a certain atom lasts"]);
          return {
            question: `${thing} for about ${num(t)} billionths of a second. How long is the train of waves, in meters? Light goes 0.3 m in a billionth of a second.`,
            right: { value: long, why: `The front of the light is ${num(t)} × 0.3 = ${num(long)} m ahead when the last wave leaves.` },
            wrong: [
              { value: t / GO, why: "You divided by 0.3. But light goes less than a meter in a billionth of a second, so the number must get smaller.", mistake: "upside-down", work: [`${num(t)}/0.3 = ${num(t / GO)}`] },
              { value: GO, why: "That is how far light gets in one billionth of a second. This light lasts longer or shorter than that.", mistake: "next-door", work: ["1 × 0.3 = 0.3 m"] },
              { value: long * 1e9, why: "You used 3 × 10⁸ m, which is the way of a whole second, but left the time in billionths.", mistake: "lost-units", work: [`3 × 10⁸ × ${num(t)} = ${num(long * 1e9)}`] },
            ],
            typed: { unit: "m", hint: "Distance is speed times time." },
            solution: ["Follow the front of the light. It runs on while the source still shines.", `In ${num(t)} billionths of a second it gets ${num(t)} × 0.3 = ${num(long)} m ahead.`, "The rest of the light fills the way behind it, back to the source. So that is the length of the train."],
            sense: long < 1 ? "A flash that would fit into your arms." : long < 4 ? "About as long as a car." : "Longer than a car, and all of it is a single flash.",
            // Another way: watch the front move on in small steps until the source goes dark.
            proof: () => { let front = 0; for (let i = 0; i < 1000; i++) front += (LIGHT * t * 1e-9) / 1000; return front; },
          };
        }
        if (kind === 1) {
          const cm = r.pick([1, 3, 6, 15, 30, 45, 60, 90, 120, 150, 240, 300, 450, 600]), t = cm / 30, thing = r.pick(["A flash of laser light", "A radar pulse", "The wave train of an atom", "A light pulse in empty space"]);
          return {
            question: `${thing} is ${cm < 100 ? `${cm} cm` : `${num(cm / 100)} m`} long. How long does it last? Answer in billionths of a second. Light goes 0.3 m in one of them.`,
            right: { value: t, why: `${num(cm / 100)} m divided by 0.3 m for each billionth of a second is ${num(t)}.` },
            wrong: [
              { value: (cm / 100) * GO, why: "You multiplied by 0.3. Ask how many times 0.3 m fits into the length.", mistake: "upside-down", work: [`${num(cm / 100)} × 0.3 = ${num((cm / 100) * GO)}`] },
              { value: cm < 100 ? cm / GO : t * 1000, why: cm < 100 ? "The length is in centimeters, and the 0.3 is in meters." : "The digits are right. But one billionth of a second already carries light 0.3 m far.", mistake: "lost-units", work: [cm < 100 ? `${cm}/0.3 = ${num(cm / GO)}` : `${num(cm / 100)}/0.3 = ${num(t)}, taken a thousand times too large`] },
              { value: cm / 100, why: "That is the length in meters. The time is that length divided by the speed.", mistake: "next-door", work: [`${num(cm / 100)} m`] },
            ],
            typed: { unit: "billionths of a second", hint: "How many times does 0.3 m fit into the length?" },
            solution: [`The length is ${num(cm / 100)} m.`, "Light needs one billionth of a second for each 0.3 m.", `${num(cm / 100)}/0.3 = ${num(t)} billionths of a second.`],
            sense: "Light is so fast that even a pulse as long as a room is over in some billionths of a second.",
            proof: () => { let at = 0, ticks = 0; while (at < cm / 100) { at += LIGHT * 1e-13; ticks++; } return ticks / 10000; },
          };
        }
        const long = r.pick([1.2, 1.5, 2.4, 3, 4.5, 4.8, 6, 7.5, 9]), wave = r.pick([400, 450, 500, 589, 600, 640, 750, 800]), n = (long * 1000) / wave;
        return {
          question: `An atom sends out a train of waves ${num(long)} m long, with a wavelength of ${wave} nm. How many waves are in it? Answer in millions.`,
          right: { value: n, why: `One wave is ${wave} × 10⁻⁹ m long. ${num(long)} m divided by that is ${num(n)} million.` },
          wrong: [
            { value: long / wave, why: "The length is in meters and the wave in nanometers. Bring both to meters before you divide.", mistake: "lost-units", work: [`${num(long)}/${wave} = ${num(long / wave)}`] },
            { value: wave / long, why: "Turned over. Ask how many times the short wave fits into the long train.", mistake: "upside-down", work: [`${wave}/${num(long)} = ${num(wave / long)}`] },
            { value: n * 1000, why: "The digits are right, but the size is not. A nanometer is a billionth of a meter, and a million is asked.", mistake: "lost-units", work: [`${num(long)}/(${wave} × 10⁻⁹) = ${num(n * 1e6)}, read as ${num(n * 1000)} million`] },
          ],
          typed: { unit: "million", hint: "How many times does one wave fit into the train? A nanometer is 10⁻⁹ m." },
          solution: [`One wave is ${num(wave * 1e-9)} m long.`, `It fits ${num(long)}/(${num(wave * 1e-9)}) = ${num(n * 1e6)} times into the train.`, `That is ${num(n)} million waves.`],
          sense: "Millions of waves in a single flash: that is why the color of an atom is so sharp.",
          // Another way: count the swings in the time that the train takes to pass.
          proof: () => ((LIGHT / (wave * 1e-9)) * (long / LIGHT)) / 1e6,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const n = (GO * ns * 1000) / nm;
          return {
            question: `${capital(atom)} shines for about ${num(ns)} billionths of a second, at a wavelength of ${nm} nm. How many times does it swing in this time? Answer in millions.`,
            right: { value: n, why: `Its train of waves is ${num(ns)} × 0.3 = ${num(GO * ns)} m long, and ${num(GO * ns)} m hold ${num(n)} million waves of ${nm} nm.` },
            wrong: [
              { value: GO * ns, why: "That is the length of the train in meters. Now count how many waves fit into it.", mistake: "next-door", work: [`${num(ns)} × 0.3 = ${num(GO * ns)}`] },
              { value: (GO * ns) / nm, why: "The train is in meters and the wave in nanometers. Bring both to meters.", mistake: "lost-units", work: [`${num(GO * ns)}/${nm} = ${num((GO * ns) / nm)}`] },
              { value: 2 * Math.PI * n, why: "Those are the radians. One full swing has 2π of them.", mistake: "lost-units", work: [`${num(n)} × 2π = ${num(2 * Math.PI * n)}`] },
              { value: nm / (GO * ns), why: "Turned over. A shorter wave must give more swings, not fewer.", mistake: "upside-down", work: [`${nm}/${num(GO * ns)} = ${num(nm / (GO * ns))}`] },
            ],
            typed: { unit: "million", hint: "Light goes 0.3 m in a billionth of a second. How long is the train, and how many waves fit into it?" },
            solution: [`Light goes 0.3 m in a billionth of a second, so the train is ${num(ns)} × 0.3 = ${num(GO * ns)} m long.`, `One wave is ${nm} × 10⁻⁹ m long.`, `${num(GO * ns)}/(${nm} × 10⁻⁹) = ${num(n * 1e6)}, which is ${num(n)} million waves, one for each swing.`],
            sense: "The metal of a large bell swings some ten thousand times before you cannot hear it any more. The atom beats it by far.",
            proof: () => (ns * 1e-9 * pace(nm)) / (2 * Math.PI) / 1e6,
          };
        }
        if (kind === 1) {
          const wave = r.pick([200, 250, 300, 350, 400, 450, 500, 700, 750, 800, 900, 1000, 1200]), t = 16 * (wave / 600) ** 2;
          return {
            question: `An electron swings and is braked only by the light that it sends out. When that light has a wavelength of 600 nm, 37 percent of the energy is left after 16 billionths of a second. How long does it take with a wavelength of ${num(wave)} nm?`,
            right: { value: t, why: `The time goes as the wavelength squared: ${num(wave)}/600 = ${num(wave / 600, 4)}, and 16 × ${num(wave / 600, 4)}² = ${num(t)}.` },
            wrong: [
              { value: (16 * wave) / 600, why: "You let the time grow evenly with the wavelength. Q does that. But each radian also takes longer, so it counts twice.", mistake: "grows-evenly", work: [`16 × ${num(wave / 600, 4)} = ${num((16 * wave) / 600)}`] },
              { value: 16 * (600 / wave) ** 2, why: `${wave < 600 ? "Shorter waves shake faster and send more light, so they fade sooner" : "Longer waves shake more slowly and send less light, so they last longer"}. Yours goes the other way.`, mistake: "wave-or-frequency", work: [`600/${num(wave)} = ${num(600 / wave, 4)}`, `16 × ${num(600 / wave, 4)}² = ${num(16 * (600 / wave) ** 2)}`] },
              { value: 16 * (wave / 600) ** 4, why: "The fourth power belongs to the light sent out at the same width of swing. The energy stored goes as the frequency squared, so two of the four are left.", mistake: "wrong-power", work: [`16 × ${num(wave / 600, 4)}⁴ = ${num(16 * (wave / 600) ** 4)}`] },
            ],
            typed: { unit: "billionths of a second", hint: "The time is Q/ω. How does Q go with the wavelength, and how does 1/ω?" },
            solution: ["The time is Q/ω. Q goes as the wavelength.", "A longer wave also means a slower swing, so 1/ω goes as the wavelength too.", `Together the time goes as the wavelength squared: (${num(wave)}/600)² = ${num((wave / 600) ** 2, 4)}.`, `16 × ${num((wave / 600) ** 2, 4)} = ${num(t)} billionths of a second.`],
            sense: wave < 600 ? "Shorter waves, faster shaking, more light: it is over sooner." : "Longer waves, slower shaking, less light: it lasts longer.",
            // Another way: let the energy leak away in small steps, with the power added up over a sphere.
            proof: () => (16 * fading(wave)) / fading(600),
          };
        }
        if (kind === 2) {
          const k = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5]), t = ns * k, left = 100 * Math.exp(-k);
          return {
            question: `The light of ${atom} falls to 37 percent in ${num(ns)} billionths of a second. How many percent are left after ${num(t, 4)} billionths?`,
            right: { value: left, why: `That is ${num(k)} fading times, and e to the power −${num(k)} is ${num(left / 100)}.` },
            wrong: [
              ...(k < 1.55 ? [{ value: 100 - 63.2 * k, why: "You took away the same amount each time. But the atom always loses a share of what is still left.", mistake: "all-gone", work: [`100 − ${num(k)} × 63.2 = ${num(100 - 63.2 * k)}`] }] : []),
              { value: 36.8 / k, why: `You divided 36.8 by ${num(k)}. But every fading time multiplies by 0.368 again.`, mistake: "all-gone", work: [`36.8/${num(k)} = ${num(36.8 / k)}`] },
              { value: 100 - left, why: "That is the part that has gone. The question asks for what is left.", mistake: "next-door", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
              { value: 100 * 0.5 ** k, why: "You halved it each time. This time is the one for a fall to 37 percent, not to a half.", mistake: "wrong-power", work: [`0.5 to the power ${num(k)} is ${num(0.5 ** k)}`] },
            ],
            typed: { unit: "%", hint: "How many fading times have passed? Each one multiplies by 0.368." },
            solution: [`${num(t, 4)}/${num(ns)} = ${num(k)} fading times have passed.`, "In each of them the light falls to 0.368 of what it was at the beginning of it.", `0.3679 to the power ${num(k)} is ${num(left / 100)}, so ${num(left)} percent are left.`],
            sense: k <= 1 ? "Less than one fading time has passed, so more than 37 percent must be left." : "It never reaches zero. It only gets smaller and smaller.",
            proof: () => 100 * throughLayers(t / ns),
          };
        }
        const wave = r.pick([nm, 300, 350, 450, 500, 550, 650, 700, 900, 1000]), q = (3 * wave * 1e-9) / (4 * Math.PI * R0) / 1e6;
        return {
          question: `An electron swings and is braked only by its own light, of wavelength ${num(wave)} nm. Its Q is 3 λ/(4π r₀), with r₀ = 2.8 × 10⁻¹⁵ m. How large is Q? Answer in millions.`,
          right: { value: q, why: `3 × ${num(wave)} × 10⁻⁹ divided by 4π × 2.8 × 10⁻¹⁵ = ${num(4 * Math.PI * R0)} is ${num(q)} million.` },
          wrong: [
            { value: q / 3, why: "The 3 above the line was left out.", mistake: "one-part-only", work: [`${num(wave)} × 10⁻⁹/(4π × 2.8 × 10⁻¹⁵) = ${num(q / 3)} million`] },
            { value: q * Math.PI, why: "The π below the line was left out.", mistake: "one-part-only", work: [`3 × ${num(wave)} × 10⁻⁹/(4 × 2.8 × 10⁻¹⁵) = ${num(q * Math.PI)} million`] },
            { value: q / 1000, why: "The digits are right. But a nanometer is 10⁻⁹ m, and you lost three powers of ten.", mistake: "lost-units", work: [`${num(q / 1000)} million`] },
          ],
          typed: { unit: "million", hint: "Work out the top and the bottom by themselves, both in meters. Then divide." },
          solution: [`Above the line: 3 × ${num(wave)} × 10⁻⁹ = ${num(3 * wave * 1e-9, 4)} m.`, `Below the line: 4 × 3.142 × 2.8 × 10⁻¹⁵ = ${num(4 * Math.PI * R0, 4)} m.`, `Divided: ${num(q * 1e6)}, or ${num(q)} million.`],
          sense: "So in each radian the electron loses only one part in some tens of millions of its energy.",
          // Another way: what it holds, divided by what crosses a sphere around it in one radian.
          proof: () => { const w = pace(wave), x = 1e-12; return (0.5 * ELECTRON * w * w * x * x) / (sent(CHARGE, x, w) / w) / 1e6; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const width = round(1000 / (2 * Math.PI * ns), 3), f = LIGHT / (nm * 1e-9), t = 1000 / (2 * Math.PI * width), q = (f / width) * 1e-12;
        const story = nm > 380 ? `The line of ${name} at ${nm} nm has a frequency of ${num(f)} a second` : `A line of ${name} in the ultraviolet, at ${nm} nm, has a frequency of ${num(f)} a second`;
        return {
          question: `${story}. In very cold gas its width is measured as ${num(width)} million a second. How long does it take until the light of such an atom has fallen to 37 percent? Answer in billionths of a second.`,
          right: { value: t, why: `Q is frequency over width, ${num(q)} million. The time is Q/ω, and with ω = 2π × the frequency that is 1/(2π × width) = ${num(t)} billionths of a second.` },
          wrong: [
            { value: 1000 / width, why: "You divided one by the width. That counts cycles. The time is Q divided by the radians in a second, and there are 2π in each cycle.", mistake: "lost-units", work: [`1/(${num(width)} × 10⁶) = ${num(1000 / width)} × 10⁻⁹ s`] },
            { value: q, why: "That is Q in millions, the number of radians until the light has faded. How long do so many radians take?", mistake: "next-door", work: [`${num(f)}/(${num(width)} × 10⁶) = ${num(q * 1e6)}`] },
            { value: width, why: "That is the width of the line. A wide line belongs to a short flash, so the two cannot be the same.", mistake: "next-door", work: [`${num(width)}`] },
            { value: (2 * Math.PI * 1000) / width, why: "You multiplied by 2π where you should divide. More radians in a second make the time shorter.", mistake: "upside-down", work: [`2π/(${num(width)} × 10⁶) = ${num((2 * Math.PI * 1000) / width)} × 10⁻⁹ s`] },
          ],
          typed: { unit: "billionths of a second", hint: "First Q = frequency ÷ width. That many radians pass until 37 percent are left. How many radians pass in a second?" },
          solution: [`The width of a line, compared with its frequency, is 1/Q. So Q = ${num(f)}/(${num(width)} × 10⁶) = ${num(q * 1e6, 4)}.`, "After Q radians the light has fallen to 37 percent.", `In a second there are ω = 2π × ${num(f)} = ${num(2 * Math.PI * f, 4)} radians.`, `The time is ${num(q * 1e6, 4)}/(${num(2 * Math.PI * f, 4)}) = ${num(t * 1e-9)} s, or ${num(t)} billionths of a second.`],
          sense: "The frequency has dropped out. A narrow line means a long flash, whatever its color.",
          // Another way: lose the share width/frequency in each radian, in small steps, and read the clock.
          proof: () => { let e = 1, radians = 0; const Qn = f / (width * 1e6), step = Qn / 1000; while (e > 1 / Math.E) { e -= (e * step) / Qn; radians += step; } return (radians / (2 * Math.PI * f)) * 1e9; },
        };
      }
      if (kind === 1) {
        const k = r.pick([5, 8, 10, 20, 25, 40, 50, 80, 100]), long = (GO * ns * 100) / k, lamp = r.pick(["In a hot lamp", "In a dense gas", "In a lamp under high pressure"]);
        return {
          question: `Left alone, ${atom} shines for ${num(ns)} billionths of a second. ${lamp} the atoms bump into each other and cut the flashes short. That makes the line ${k} times as wide as the natural one. About how long is each train of waves there? Answer in centimeters.`,
          right: { value: long, why: `${k} times the width means flashes ${k} times as short: ${num(ns / k, 4)} billionths of a second. In that time light goes ${num(long)} cm.` },
          wrong: [
            { value: GO * ns * 100, why: "That is the train of an atom that is left alone. Here the flashes are cut short.", mistake: "one-part-only", work: [`${num(ns)} × 30 = ${num(GO * ns * 100)} cm`] },
            { value: GO * ns * 100 * k, why: "A wider line belongs to a shorter train, not to a longer one.", mistake: "upside-down", work: [`${num(ns)} × 30 × ${k} = ${num(GO * ns * 100 * k)} cm`] },
            { value: long / 100, why: "That is in meters. The question asks for centimeters.", mistake: "lost-units", work: [`${num(ns / k, 4)} × 0.3 = ${num(long / 100)} m`] },
            { value: (GO * ns * 100) / Math.sqrt(k), why: "You took a root. The width and the time go together evenly, one up and the other down by the same factor.", mistake: "wrong-power", work: [`√${k} = ${num(Math.sqrt(k), 4)}`, `${num(GO * ns * 100)}/${num(Math.sqrt(k), 4)} = ${num((GO * ns * 100) / Math.sqrt(k))} cm`] },
          ],
          typed: { unit: "cm", hint: "The spread in frequency and the length of the flash belong together. If one grows ten times, what does the other do?" },
          solution: ["To tell two frequencies apart you must watch until one is a full wave ahead. Half the time, and only frequencies twice as far apart can be told apart.", `So a line ${k} times as wide means flashes ${k} times as short: ${num(ns)}/${k} = ${num(ns / k, 4)} billionths of a second.`, `Light goes 30 cm in a billionth of a second: ${num(ns / k, 4)} × 30 = ${num(long)} cm.`],
          sense: `Left alone, the train would be ${num(GO * ns)} m long.`,
          // Another way: count the waves. A line k times as wide needs k times fewer of them to blur, and each is one wavelength long.
          proof: () => { const natural = (LIGHT * ns * 1e-9) / (nm * 1e-9), count = 1 / ((1 / natural) * k); return count * nm * 1e-9 * 100; },
        };
      }
      const p = r.pick([1, 2, 5, 10, 20, 25, 50, 0.1]), t = ns * Math.log(100 / p);
      return {
        question: `The light of ${atom} falls to 37 percent in ${num(ns)} billionths of a second. After what time is ${num(p)} percent of it left? Answer in billionths of a second.`,
        right: { value: t, why: `We need e to the power −t/${num(ns)} to be ${num(p / 100)}. So t/${num(ns)} is the natural logarithm of ${num(100 / p)}, ${num(Math.log(100 / p))}, and t = ${num(t)}.` },
        wrong: [
          { value: (ns * (100 - p)) / 63.2, why: "You let the light fall by the same 63 parts of the first 100 again and again. But the less is left, the less goes away.", mistake: "all-gone", work: [`(100 − ${num(p)})/63.2 = ${num((100 - p) / 63.2, 4)}`, `${num((100 - p) / 63.2, 4)} × ${num(ns)} = ${num((ns * (100 - p)) / 63.2)}`] },
          { value: Math.log(100 / p), why: "That is the number of fading times. Multiply it by the length of one.", mistake: "next-door", work: [`ln ${num(100 / p)} = ${num(Math.log(100 / p))}`] },
          { value: ns * Math.log10(100 / p), why: "That is the logarithm to the base 10. The light falls by factors of e, so the natural logarithm belongs here.", mistake: "wrong-power", work: [`log ${num(100 / p)} = ${num(Math.log10(100 / p), 4)}`, `${num(ns)} × ${num(Math.log10(100 / p), 4)} = ${num(ns * Math.log10(100 / p))}`] },
        ],
        typed: { unit: "billionths of a second", hint: "Each fading time multiplies by 1/e. How many of them make this share? The key ln tells you." },
        solution: [`After the time t the share e^(−t/${num(ns)}) is left.`, `It should be ${num(p / 100)}, or 1/${num(100 / p)}. So e to the power t/${num(ns)} must be ${num(100 / p)}.`, `Which power of e is ${num(100 / p)}? The natural logarithm says it: ${num(Math.log(100 / p), 4)}.`, `t = ${num(Math.log(100 / p), 4)} × ${num(ns)} = ${num(t)} billionths of a second.`],
        sense: p < 36 ? "Less than 37 percent is left, so it must take longer than one fading time." : "More than 37 percent is left, so it takes less than one fading time.",
        proof: () => { let e = 1, now = 0; const dt = ns / 20000; while (e > p / 100) { e -= (e * dt) / ns; now += dt; } return now; },
      };
    },
  },
  {
    id: "crowd-or-choir", name: "Many together: N times or N² times",
    spot: "Several atoms, drops, molecules or aerials send at once, and you are asked how bright they are together.",
    teach: [
      "Stand on a line and toss a coin 100 times. For heads take a step to the right, for tails a step to the left. In the end you are usually only about 10 steps from where you began, because most steps undo each other. Now take all 100 steps to the right, and you are 100 steps away. Waves add up like steps. If their timing is left to chance, they mostly undo each other. If they keep step, they all count.",
      "In step it is easy: 100 waves of height 1 make one wave of height 100. Brightness is the square, so it is 10,000 times one atom.",
      "By chance something is left over too, as with the coin. The height is then about √100 = 10, and the brightness 10² = 100. So for random atoms the brightnesses add, just as if each shone alone.",
      "Which of the two is it? Separate atoms in a lamp: chance. The molecules of a clump much smaller than a wave: in step, because the same light shakes them at the same moment. Gather single molecules into clumps of N, and each clump gives N² times one molecule, while there are N times fewer clumps. So the same water scatters N times as much.",
    ],
    see: {
      demo: { plot: "masts" },
      guess: "One mast alone gives a strength of 1. Leave the delay at 0 and read off \"Across the line, 0°\". Will two masts give 2, or more? Then change the delay slowly, all the way around, and think of the average.",
      saw: "In step they give 4. At a delay of 180° they give 0, and at 90° just 2. If you go through all delays evenly, the average is 2. That is what separate atoms give, because their delay keeps jumping by chance.",
    },
    plan: [
      "Ask whether the waves arrive in step or by chance.",
      "In step: add the heights first, and square the sum.",
      "By chance: square each height first, and add the squares.",
      "Read what it is compared with: one atom alone, or the same atoms spread out.",
    ],
    say: {
      ask: "How can the same water scatter far more light when it gathers into tiny drops?",
      points: ["Spread out, the molecules scatter by chance and the brightnesses add", "In a tiny drop all molecules are shaken in step", "Their waves add first, and the sum is squared", "So N molecules give N² instead of N"],
      model: "Spread out in the air, the molecules send their waves with random timing, so a thousand of them give a thousand times the light of one. In a drop much smaller than a wave of light, all thousand are shaken at the same moment. Their waves add up to one that is a thousand times as high, and squared that is a million. The same water does a thousand times more, only because it stands together.",
    },
    step: "N times or N² times",
    before: { lesson: "interference", what: "how two waves add, and why the brightness goes as the square of the height" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 2) {
          const [a, b] = r.some([1, 2, 3, 4, 5, 6, 7, 8], 2), how = r.pick(["in step", "half a cycle apart", "chance"] as const);
          const F = how === "in step" ? (a + b) ** 2 : how === "chance" ? a * a + b * b : (a - b) ** 2;
          const places = r.pick([["Two radio masts send waves of the same length.", "At your house"], ["Two loudspeakers hum the same note.", "At your ear"], ["Two beams split from one laser meet on a wall.", "At one spot"]]);
          const lamps = r.pick(["Two atoms shine independently of each other.", "Two lamps of the same color shine on a wall.", "Two stars shine into one telescope and cannot be told apart."]);
          return {
            question: how === "chance" ? `${lamps} Alone, one would give a wave of height ${a} and the other a wave of height ${b}. Their timing jumps by chance. How bright are they together, on average? (Brightness is the height squared.)` : `${places[0]} ${places[1]} the one wave has the height ${a} and the other the height ${b}, and they arrive ${how}. How strong are they together? (Strength is the height squared.)`,
            right: { value: F, why: how === "chance" ? `By chance the brightnesses add: ${a}² + ${b}² = ${a * a + b * b}.` : how === "in step" ? `In step the heights add: ${a} + ${b} = ${a + b}. Squared, that is ${F}.` : `Half a cycle apart, one is up when the other is down: ${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}. Squared, that is ${F}.` },
            wrong: [
              ...(how === "chance" ? [{ value: (a + b) ** 2, why: "That would be right if the two kept step. Here the timing jumps, and they cancel as often as they help.", mistake: "always-in-step", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] }] : [{ value: a * a + b * b, why: `That is the rule for lamps, which know nothing of each other. These two keep a fixed timing, so add the waves first.`, mistake: "lamps-just-add", work: [`${a}² + ${b}² = ${a * a + b * b}`] }]),
              ...(how === "half a cycle apart" ? [{ value: (a + b) ** 2, why: "That is for two waves in step. Half a cycle apart, the one pulls down while the other pushes up.", mistake: "always-in-step", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] }] : []),
              { value: how === "half a cycle apart" ? Math.abs(a - b) : a + b, why: "That is a height. The strength is the square.", mistake: "field-for-brightness", work: [how === "half a cycle apart" ? `${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}` : `${a} + ${b} = ${a + b}`] },
            ],
            typed: { unit: "", hint: how === "chance" ? "No fixed timing: square first, or add first?" : "They keep a fixed timing. So add the waves first, and then square." },
            solution: how === "chance" ? ["The timing jumps by chance, so the term with the timing averages to zero.", "What is left is the sum of the two brightnesses.", `${a}² + ${b}² = ${a * a} + ${b * b} = ${F}.`] : [how === "in step" ? `The peaks arrive together, so the heights add: ${a} + ${b} = ${a + b}.` : `One is at its peak when the other is at its lowest, so the heights subtract: ${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}.`, `The strength is the square: ${Math.abs(how === "in step" ? a + b : a - b)}² = ${F}.`],
            sense: how === "chance" ? `It lies between ${(a - b) ** 2}, which they give half a cycle apart, and ${(a + b) ** 2}, which they give in step.` : how === "in step" ? `More than ${a * a + b * b}, the sum for two that come by chance. In other directions there is less.` : `Less than ${a * a + b * b}. Where two waves work against each other it is darker.`,
            proof: () => { if (how === "chance") return byChance([a, b]); let sum = 0; for (let i = 0; i < 360; i++) sum += 2 * (a * Math.cos(i * DEG) + b * Math.cos((i + (how === "in step" ? 0 : 180)) * DEG)) ** 2; return sum / 360; },
          };
        }
        const n = r.pick([3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 16, 20, 25, 30, 40, 50, 100]), step = kind === 0, F = step ? n * n : n;
        const story = step ? r.pick([`${n} equal radio masts send in step. Straight ahead all their waves arrive together. How many times the energy of one mast alone arrives there?`, `${n} atoms are made to flash in step toward you. How many times as bright are they as one of them alone?`, `A tiny grain holds ${n} equal molecules and is much smaller than a wave of light. How many times as much light does it scatter as a single molecule?`]) : r.pick([`${n} equal atoms shine, and each one starts its flashes by chance. How many times as bright are they as one of them alone?`, `${n} equal molecules fly about at random, far apart, in a beam of light. How many times as much light do they send sideways as one of them?`, `${n} equal lamps shine on a wall. How many times as bright is it as with one lamp?`]);
        return {
          question: story,
          right: { value: F, why: step ? `In step the heights add to ${n}, and brightness is the square: ${n}² = ${num(F)}.` : `Without a fixed timing the brightnesses add, so ${n} give ${n} times as much.` },
          wrong: step ? [
            { value: n, why: "That is the rule for sources without a common timing. Here the waves add first.", mistake: "lamps-just-add", work: [`${n} × 1 = ${n}`] },
            { value: 2 * n, why: `Squared means ${n} times ${n}, not two times ${n}.`, mistake: "wrong-power", work: [`2 × ${n} = ${2 * n}`] },
          ] : [
            { value: n * n, why: "That is for waves in step. These have no common timing, and they cancel as often as they help.", mistake: "always-in-step", work: [`${n}² = ${num(n * n)}`] },
            { value: Math.sqrt(n), why: `√${n} is about the height that chance leaves over. The brightness is the square of that.`, mistake: "field-for-brightness", work: [`√${n} = ${num(Math.sqrt(n))}`] },
          ],
          typed: { unit: "times", hint: step ? "How high is the sum of all the waves? And the brightness?" : "Do these waves keep step?" },
          solution: step ? [`The waves arrive together, so their heights add: ${n} waves of height 1 make one of height ${n}.`, `Brightness goes as the square: ${n} × ${n} = ${num(F)}.`] : ["There is no fixed timing between them. The part that depends on the timing averages to zero.", `So each adds its own brightness: ${n} × 1 = ${n}.`],
          sense: step ? "No energy is made from nothing. What is gained here is missing in other directions." : "This is what you expect of lamps, and it is right for them.",
          proof: () => (step ? together(ones(n)) : byChance(ones(n))),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), n = r.pick([5, 8, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 150, 200, 250, 300, 400, 500, 800]);
        if (kind === 0) {
          const [who, what] = r.pick([["atoms", "flash"], ["molecules", "shine"], ["small aerials", "send"]] as const);
          return {
            question: `Take ${n} equal ${who}. First they ${what} with random timing. Then someone makes them all ${what} in step toward you. How many times as strong is what you receive now, compared with before?`,
            right: { value: n, why: `At random they give ${n} times one of them, in step ${n}² = ${num(n * n)} times. The step from the one to the other is a factor of ${n}.` },
            wrong: [
              { value: n * n, why: `That is the comparison with a single one. The random crowd already gives ${n} times as much.`, mistake: "next-door", work: [`${n}² = ${num(n * n)}`] },
              { value: 1, why: "Each one does send as much as before. But when the waves arrive together they add first, and the square of a sum is more than the sum of the squares.", mistake: "lamps-just-add", work: [`${n} before, ${n} now`] },
              { value: Math.sqrt(n), why: "The heights go from about the root of the number to the number itself, and that is this factor. The strength is the square.", mistake: "field-for-brightness", work: [`${n}/√${n} = ${num(Math.sqrt(n))}`] },
            ],
            typed: { unit: "times", hint: "Work out both cases, compared with a single one. Then divide." },
            solution: [`Random timing: the brightnesses add, so ${n} times one of them.`, `In step: the heights add to ${n}, and squared that is ${num(n * n)} times one of them.`, `${num(n * n)}/${n} = ${n} times as strong as before.`],
            sense: "You get this only in the directions where they arrive in step. Elsewhere it gets darker.",
            proof: () => together(ones(n)) / byChance(ones(n)),
          };
        }
        const [stuff, place] = r.pick([["Water vapor", "clumps"], ["The vapor above a hot kettle", "tiny clumps"], ["Soap in water", "tiny clumps"], ["Sulfur in a beaker", "fine grains"], ["The hot gas above a small fire", "tiny specks"], ["Dissolved silica in a hot spring", "tiny grains"]] as const);
        if (kind === 1) return {
          question: `${stuff} gathers into ${place} of about ${n} molecules each, still much smaller than a wave of light. How many times as much light does it scatter now as when the molecules were single and spread out?`,
          right: { value: n, why: `One clump gives ${n}² = ${num(n * n)}, and the ${n} single molecules gave ${n}. That is ${n} times as much from the same stuff.` },
          wrong: [
            { value: n * n, why: "That compares one clump with one single molecule. But the same stuff makes fewer clumps than it had molecules.", mistake: "next-door", work: [`${n} × ${n} = ${num(n * n)}`] },
            { value: 1, why: "The number of molecules is the same. But in a clump their waves keep step, and then they add before they are squared.", mistake: "lamps-just-add", work: ["The same molecules, the same light"] },
            { value: Math.sqrt(n), why: "The root is what chance leaves over. In a clump nothing is left to chance: all are shaken at the same moment.", mistake: "wrong-power", work: [`√${n} = ${num(Math.sqrt(n))}`] },
          ],
          typed: { unit: "times", hint: "Follow one clump. How much light does it give, and how much did the same molecules give before?" },
          solution: [`Follow the ${n} molecules of one clump.`, `Spread out, they scatter by chance: ${n} units of light.`, `In the clump they are shaken in step, so the waves add to a height of ${n}, which is ${num(n * n)} units.`, `${num(n * n)}/${n} = ${n} times as much.`],
          sense: "Nothing has been added, and still it gets so much brighter. This is why something clear turns milky when grains begin to grow.",
          proof: () => together(ones(n)) / byChance(ones(n)),
        };
        const root = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20]), F = root * root;
        const [things, one] = r.pick([["equal radio masts, all in step,", "mast"], ["equal small dishes, all in step,", "dish"], ["equal molecules in one tiny clump", "molecule"], ["equal loudspeakers, all in step,", "loudspeaker"]] as const);
        return {
          question: `How many ${things} do you need to get ${num(F)} times the strength of a single ${one}, at a place where all their waves arrive together?`,
          right: { value: root, why: `In step the strength goes as the square of the number, and ${root}² = ${num(F)}.` },
          wrong: [
            { value: F, why: "That is the number you would need with random timing. In step far fewer will do.", mistake: "lamps-just-add", work: [`${num(F)} × 1 = ${num(F)}`] },
            { value: F / 2, why: "You halved it. The number has to be squared, so take the root.", mistake: "wrong-power", work: [`${num(F)}/2 = ${num(F / 2)}`] },
            { value: F * F, why: "Turned over. The strength is the square of the number, so the number is the root.", mistake: "upside-down", work: [`${num(F)}² = ${num(F * F)}`] },
          ],
          typed: { unit: "", hint: "In step, the strength is the square of the number." },
          solution: [`In step the heights add, so a number N of them gives a wave of height N.`, "The strength is the square, N².", `N² = ${num(F)}, so N = ${root}.`],
          sense: "This is why astronomers and radio stations put many small aerials to work together.",
          proof: () => { let count = 0; while (together(ones(count)) < F) count++; return count; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.pick([1.2, 1.25, 1.5, 1.6, 2, 2.5, 3, 4, 5]), start = r.pick([5, 8, 10, 12, 15, 20]), n = k ** 3, stuff = r.pick(["Water drops in rising steam", "Very fine oil drops in water", "Sulfur grains in a beaker", "Droplets in young fog"]);
        // Above a radius of 30 nm the front and the back of a drop begin to get out of step for blue light.
        if (start * k > 30) return null;
        return {
          question: `${stuff} have a radius of ${start} nm. Small ones join into larger ones, until the radius is ${num(start * k)} nm. That is still far less than a wave of light, and the total amount of stuff has not changed. How many times as much light is scattered now?`,
          right: { value: n, why: `${stuff.startsWith("Sulfur") ? "A grain" : "A drop"} now holds ${num(k)}³ = ${num(n)} times the molecules. It scatters ${num(n)}² times as much, and there are ${num(n)} times fewer of them. So ${num(n)} times as much is scattered in all.` },
          wrong: [
            { value: n * n, why: "That compares a single new one with a single old one. But there are fewer of them now, by the same factor by which each has grown.", mistake: "next-door", work: [`(${num(k)}³)² = ${num(n * n)}`] },
            { value: k * k, why: "You went by the area. Drops and grains this small do not catch light like a disk. All their molecules work together, and their number goes as the volume.", mistake: "wrong-power", work: [`${num(k)}² = ${num(k * k)}`] },
            { value: k, why: "You passed the factor of the radius on as it was. The number of molecules goes as the volume, which is the cube of the radius.", mistake: "grows-evenly", work: [`${num(start * k)}/${start} = ${num(k)}`] },
          ],
          typed: { unit: "times", hint: "How many times as many molecules does one of them hold? What does that do for its light, and how many of them are left?" },
          solution: [`The radius has grown ${times(k)}, so each one has ${num(k)}³ = ${num(n, 4)} times the volume and the molecules.`, `These are shaken in step, so one ${stuff.startsWith("Sulfur") ? "grain" : "drop"} scatters ${num(n, 4)}² = ${num(n * n)} times as much as an old one.`, `The stuff is the same, so there are ${num(n, 4)} times fewer of them.`, `${num(n, 4)}²/${num(n, 4)} = ${num(n)} times as much light in all.`],
          sense: "It cannot go on like this. When they get as large as a wave, front and back are out of step, and blue stops growing first.",
          // Another way: let an old drop hold 200 molecules, the whole stuff a million, and add up all the drops.
          proof: () => { const old = 200, now = old * n, drops = (hold: number) => (1e6 / hold) * together([hold]); return drops(now) / drops(old); },
        };
      }
      if (kind === 1) {
        const n = r.pick([5, 8, 10, 12, 15, 20, 30, 40, 50]), p = r.pick([10, 20, 25, 30, 40, 50, 60]), F = (p / 100) * n + 1 - p / 100;
        const what = r.pick(["water vapor", "a clear vapor", "dissolved sulfur", "a dissolved dye"]);
        return {
          question: `In ${what}, ${p} percent of the molecules gather into clumps of ${n}, much smaller than a wave of light. The others stay single. How many times as much light is scattered now as before?`,
          right: { value: F, why: `The ${p} percent scatter ${n} times as well, which gives ${num((p / 100) * n)}. The single ones still give ${num(1 - p / 100)}. Together ${num(F)}.` },
          wrong: [
            { value: n, why: `That would be right if all of them had gathered. Only ${p} percent have.`, mistake: "one-part-only", work: [`${n}²/${n} = ${n}`] },
            { value: (p / 100) * n, why: "You left out the molecules that stay single. They go on scattering as before.", mistake: "one-part-only", work: [`${num(p / 100)} × ${n} = ${num((p / 100) * n)}`] },
            { value: (p / 100) * n * n + 1 - p / 100, why: `${n}² is what one clump gives, compared with one molecule. But there are ${n} times fewer clumps than molecules in them.`, mistake: "next-door", work: [`${num(p / 100)} × ${num(n * n)} + ${num(1 - p / 100)} = ${num((p / 100) * n * n + 1 - p / 100)}`] },
          ],
          typed: { unit: "times", hint: "Split the molecules into two groups. What does each group give now, compared with all of them before?" },
          solution: [`Take 100 molecules. Before, they give 100 units of light.`, `Now ${p} of them are in clumps. Per molecule a clump gives ${n}²/${n} = ${n} units, so these give ${p} × ${n} = ${num(p * n)}.`, `The other ${100 - p} still give ${100 - p}.`, `Together ${num(p * n + 100 - p)} units instead of 100, or ${num(F)} times as much.`],
          sense: `The ${p} percent that stand together do most of the work: ${num(p * n)} of the ${num(p * n + 100 - p)} units.`,
          proof: () => { const groups = p, single = ((100 - p) / p) * n * p; return (groups * together(ones(n)) + single) / (groups * n + single); },
        };
      }
      const m = r.pick([2, 3, 4, 5, 6, 8, 10]), k = r.pick([1.5, 2, 2.5, 3, 4, 5]), far = r.pick([20, 30, 40, 50, 60, 80, 100, 150, 200]), M = m * k;
      if (!Number.isInteger(M)) return null;
      const [user, unit] = r.pick([["A probe in space can just hear them at", "million km"], ["A ship can just hear the signal at", "km"], ["The signal is just strong enough for a receiver at", "km"], ["An airplane can just receive them at", "km"]] as const);
      return {
        question: `${m} equal aerials in a row send in step. ${user} a distance of ${far} ${unit}, straight ahead. How far away could it be with ${M} such aerials, each as strong as before? Answer in ${unit}.`,
        right: { value: far * k, why: `${times(k)} the aerials give ${times(k)} the field. The field falls as 1/r, so the same field is reached ${times(k)} as far out: ${num(far * k)}.` },
        wrong: [
          { value: far * Math.sqrt(k), why: "You let the energy grow like the number of aerials. In step it grows like the square of the number.", mistake: "lamps-just-add", work: [`√${num(k)} = ${num(Math.sqrt(k), 4)}`, `${far} × ${num(Math.sqrt(k), 4)} = ${num(far * Math.sqrt(k))}`] },
          { value: far * k * k, why: "The energy straight ahead grows by the square. But it also falls as the square of the distance, and the two squares undo each other.", mistake: "field-for-brightness", work: [`${far} × ${num(k)}² = ${num(far * k * k)}`] },
          { value: far, why: "More aerials in step do make the signal stronger, so it reaches farther.", mistake: "next-door", work: ["The same strength for each aerial, the same distance"] },
        ],
        typed: { unit, hint: "How does the energy straight ahead go with the number of aerials? And how with the distance?" },
        solution: [`In step the energy goes as the square of the number: (${M}/${m})² = ${num(k * k)} times as much at the same place.`, "With the distance the energy falls as 1/r².", `So it is down to the old value where r² is ${num(k * k)} times as large, and r is ${times(k)} as large.`, `${far} × ${num(k)} = ${num(far * k)} ${unit}.`],
        sense: "The power that is sent has grown only as the number. The rest comes from sending it more straight ahead and less elsewhere.",
        proof: () => solve((d) => together(ones(M)) / (d * d) - together(ones(m)) / (far * far), far / 2, far * 20),
      };
    },
  },
  {
    id: "order-and-chance", name: "Why clear things stay dark from the side", concept: true,
    spot: "Many atoms are shaken by one beam, and the question is whether you see light from the side: a window, still water, a crystal, a dusty room, the open air.",
    teach: [
      "Sit beside a long row of drummers. They all drum the same beat, but each one starts a little later than the one before. Somewhere down the row there is one who hits just when the first one lifts the stick. To your ear the two fill each other's gaps. Along the whole row every drummer has such a partner, and you hear no beat at all.",
      "In glass the light plays the conductor. It runs along the row and shakes each atom a bit later than the one before. Half a wave farther on the shaking is the opposite. Seen from the side, that atom undoes the first. This works only if there is an atom at the right place, and in glass and water there always is, because the atoms stand so close.",
      "Straight ahead it is different. An atom farther along is shaken later, but its light also has less far to go. The two make up for each other, so there all of them arrive in step. The beam goes on.",
      "Air is not even. By chance one small box holds 110 molecules and its partner box 95. The surplus has no partner, and its light comes out at the side. That surplus is the blue of the sky.",
    ],
    see: {
      demo: { plot: "array" },
      guess: "Aerials stand half a wave apart in an even row, all in step. With 2 of them, some of the energy goes off at a slant of 45°. What happens there with 40 of them: more, because there are more aerials, or less?",
      saw: "With 2 aerials about a fifth of the full strength goes off at 45°. With 40 there is hardly anything left there, and all of it goes straight ahead. The more even places there are, the better the cancelling to the side.",
    },
    plan: [
      "Ask what brings light to the viewer at all: something must turn it aside.",
      "Look for the partner: is there an atom half a wave farther along the beam, whose light cancels the first?",
      "If they stand evenly and close, it cancels to the side, and only straight ahead is left.",
      "If chance makes some places fuller than others, the surplus is left over. If the whole piece is smaller than half a wave, there is no partner at all.",
    ],
    say: {
      ask: "Light shakes all the atoms in a window, and shaken atoms shine in all directions. So why does the window not glow from the side?",
      points: ["Each atom does send light to the side", "Half a wave farther along the beam another atom shakes the opposite way", "Seen from the side, the two cancel", "The atoms stand so close and even that each one has such a partner"],
      model: "The atoms do send light sideways, every one of them. But the beam reaches the atoms farther along a little later. Half a wave farther on there is one that shakes just the opposite way, and seen from the side its light cancels that of the first. In glass the atoms stand so close and so evenly that there is always such a partner. Only straight ahead do all of them arrive in step.",
    },
    step: "Why a window does not glow",
    before: { lesson: "refractive-index", what: "how light shakes the electrons in glass, and how their waves add to the beam" },
    make: fromCases({
      1: [
        (r) => {
          const [beam, stuff] = r.pick([["A sunbeam falls through a window into a room", "dust"], ["A laser pointer throws a dot on the wall", "chalk dust"], ["The light of a film projector goes over your head to the screen", "smoke"], ["A lighthouse sends its beam over the sea at night", "mist"], ["The headlights of a car shine over an empty road", "fog"]] as const);
          return {
            question: `${beam}. When there is ${stuff} in the air, you see the beam from the side. When the air is very clean, you hardly do. What does the ${stuff} do?`,
            right: ["It turns a part of the light toward you", "Light that passes by never gets into your eye. Something has to send it to you."],
            wrong: [["It gives the light a color, and before that the light had none", "The light has all its colors already. What is missing is not color. Nothing sends the light into your eye.", "colored-things"], ["It keeps the light together, which would run out on the way otherwise", "Light does not run out. Without anything in its way, the beam goes on even better.", "runs-out"], ["Nothing. The beam is there to be seen in both cases, only it is easier to notice", "You see only what goes into your eye. A beam that passes by in clean air stays dark for you.", "trusted-the-eye"]],
            solution: ["You see something only when light from it goes into your eye.", "The light of the beam is on its way to somewhere else, and in clean air it just goes on.", `The ${stuff} scatters some of it in all directions, and a part of that comes to you.`],
            sense: "On photographs from space the sky beside the Sun is black, though the sunlight is there.",
            because: `The spot where the beam lands gets a little darker when there is ${stuff} in the air. So the light that you see from the side has been taken out of the beam.`,
          };
        },
        (r) => {
          const [thing, name] = r.pick([["a window pane", "glass"], ["the wall of an aquarium", "glass"], ["a block of clear ice", "ice"], ["a glass of very clean, still water", "water"], ["a large clear crystal of salt", "salt"]] as const);
          return {
            question: `Light goes through ${thing} and shakes the electrons of every atom in it. Shaken electrons send out light on all sides. Why do you see hardly any from the side?`,
            right: ["For each atom there is another one half a wave farther on, and its light cancels the first", "The atoms stand so close that such a partner is always there. Only straight ahead do they all agree."],
            wrong: [[`The light to the side is used up in the ${name} before it gets out`, `Clear ${name} takes hardly any light away, or you could not look through it. The light to the side never forms.`, "runs-out"], ["There is no light to be seen, so the electrons are not shaken at all", "They are. If they were not, light would go through as fast as through empty space, and it would not be bent.", "trusted-the-eye"]],
            solution: ["Every atom does send light to the side.", "The beam reaches atoms farther along a little later. Half a wave farther on, the atom shakes just the opposite way.", "To someone who looks from the side both are equally far away, so their waves cancel.", "The atoms stand close and even, so every one of them has such a partner."],
            sense: "Dust on the surface or a scratch does light up, because there the even order ends.",
            because: "If the light were turned aside, it would be missing from the beam. But the beam comes out almost as bright as it went in, apart from what the two surfaces send back.",
          };
        },
        (r) => {
          const wave = r.pick([400, 420, 480, 500, 520, 600]), who = r.pick(PEOPLE);
          return {
            question: `A beam with a wavelength of ${wave} nm runs through a row of equal atoms. ${who} looks at the row from the side, from far away, and picks out two atoms that stand ${wave / 2} nm apart along the beam. What do the two send to ${who} together?`,
            right: ["Nothing. Their waves cancel", `${wave / 2} nm is half a wave. The second atom is shaken half a cycle later, so it pushes down when the first one pushes up.`],
            wrong: [["Twice the light of one atom", "That would be right if they knew nothing of each other. But one beam shakes them both, with a fixed delay between them.", "lamps-just-add"], ["Four times the light of one atom", "That would be right if they were shaken at the same moment. The beam gets to the second one half a cycle later.", "always-in-step"]],
            solution: [`The beam needs half a cycle to go ${wave / 2} nm, because that is half of ${wave} nm.`, "So the second atom always shakes the opposite way.", `Both are equally far from ${who}, so the opposite waves arrive together and cancel.`],
            sense: `Two atoms a whole wave apart, ${wave} nm, would be in step again. But for each of them there is one in between that cancels it.`,
            because: `Take a photograph at one moment. The field of the beam points up at the first atom and down at the second, half a wave on. Equal pushes in opposite directions give nothing at the side.`,
          };
        },
        (r) => {
          const [clear, milky, bits] = r.pick([["a glass of clean water", "a few drops of milk are stirred in", "tiny drops of fat"], ["the air over a lake in the evening", "fog forms", "small drops of water"], ["a clear soup", "some cream is stirred in", "tiny drops of fat"], ["clean water in a tank", "fine clay is stirred up from the bottom", "small grains of clay"]] as const);
          return {
            question: `You shine a flashlight through ${clear} and look from the side. Hardly anything is to be seen. Then ${milky}, and the beam lights up. What has changed?`,
            right: [`There are ${bits} now, and their light has no partner that cancels it`, "They lie by chance. Their light to the side is not undone as it is in an even liquid."],
            wrong: [["There are far more molecules now, and each gives its share", `There are hardly more than before. What counts is that some of them now stand together in ${bits}.`, "lamps-just-add"], ["Something white is in it now, and it makes the light white", "The light was white before. It is only turned aside now.", "colored-things"]],
            solution: ["Before, the light to the side was canceled almost everywhere, or there was very little of it.", `Now there are ${bits}, at places that chance has chosen.`, "They turn light aside, and nothing cancels it."],
            sense: "Very little of it is enough, because molecules that stand together scatter in step.",
            because: "The beam gets weaker at the far end at the same moment. The light that shows at the side is just what the beam has lost.",
          };
        },
      ],
      2: [
        (r) => {
          const [gas, what] = r.pick([["the air of a whole room", "the faint blue light that it scatters"], ["a tall column of clear gas", "the light that it sends to the side"], ["a cubic kilometer of air", "its share of the blue of the sky"], ["the gas in a long glass tube", "the light that you see from the side"]] as const);
          return {
            question: `Imagine that every molecule in ${gas} could be set out in perfectly even rows, far closer together than a wave of light is long. What happens to ${what}?`,
            right: ["It nearly vanishes", "Now every molecule has a partner half a wave farther on that cancels it to the side. Before, chance left some without one."],
            wrong: [["It gets much stronger, because now they all work together", "They work together straight ahead. To the side, working in order means canceling.", "always-in-step"], ["It stays the same, because there are as many molecules as before", "The number has not changed, but the places have. The light to the side came only from the unevenness.", "lamps-just-add"]],
            solution: ["Ask who sends light to the side: only what has no partner half a wave farther on.", "With chance places some spots are fuller than others, and the surplus has no partner.", "In even rows there is no surplus, so to the side nearly everything cancels."],
            sense: "A clear crystal is just this case, and it is dark from the side.",
            because: "The beam would come out a little brighter at the far end than before. If less is missing there, less has gone off to the side.",
          };
        },
        (r) => {
          const thing = r.pick(["a long tank of clean water", "a thick block of glass", "a long glass fiber", "a deep clear crystal"]);
          return {
            question: `A beam runs through ${thing}. The first atoms are shaken a little earlier than the last ones. Why do the waves of all of them still arrive in step straight ahead?`,
            right: ["An atom farther along is shaken later, but its wave has less far to go", "The two make up for each other. The wave of the first atom and the light that shakes the second one cover the same way, side by side."],
            wrong: [["The beam shakes all of them at the same moment", "It does not. The beam needs time to get from one atom to the next, and that is why they cancel to the side.", "always-in-step"], ["They do not. Ahead their brightnesses add as if they came by chance", "Then the light ahead would not bend or slow down. In fact all the waves ahead keep a fixed timing.", "lamps-just-add"]],
            solution: ["Take two atoms, one a bit farther along the beam.", "The light of the first one has to cover the distance between them, and so has the beam before it can shake the second.", "So both waves set out from the second atom at the same moment, and go on side by side."],
            sense: "This is why there is a beam at all behind a thick piece of glass, and not only light on all sides.",
            because: "Two runners on one road, where one starts later but closer to the goal by just the way the other has run by then, arrive together. This works for any distance between them.",
          };
        },
        (r) => {
          const root = r.pick([10, 20, 30, 50, 100]), n = root * root;
          return {
            question: `In a gas a small box holds ${num(n)} molecules on average, by chance. A partner box half a wave farther on cancels what is equal in both. How much light does the box send to the side, compared with a single molecule?`,
            right: [`About ${num(n)} times as much, from a surplus of about ${root}`, `Chance makes the number differ by about √${num(n)} = ${root}. They are in step, so their light is ${root}² = ${num(n)}.`],
            wrong: [[`About ${root} times as much, from a surplus of about ${root}`, "The surplus is right. But these molecules stand close together and are shaken in step, so the height has to be squared.", "field-for-brightness"], [`About ${num(n * n)} times as much, because all of them are in step`, "All of them are, but the partner box cancels nearly all of it. Only the surplus counts.", "always-in-step"]],
            solution: ["If both boxes held exactly the same number, nothing would be left.", `Chance makes the numbers differ. For ${num(n)} on average the usual surplus is about √${num(n)} = ${root}.`, `The surplus sits in one small box, so it shines in step: a wave ${root} high, and ${root}² = ${num(n)} in brightness.`],
            sense: `This is just what ${num(n)} separate molecules would give if each shone by itself.`,
            because: `Try it with coins. Toss ${num(n)} of them many times, and the square of the difference between heads and tails is ${num(n)} on average.`,
          };
        },
        (r) => {
          const [where, how] = r.pick([["An undersea cable", "after a hundred kilometers"], ["A cable between two cities", "after some tens of kilometers"], ["The link between two data centers", "after some tens of kilometers"]] as const);
          return {
            question: `${where} carries light through fibers of the purest glass. It holds no dirt and swallows hardly any light. Still the light is noticeably weaker ${how}. Why?`,
            right: ["A slight unevenness was frozen into the glass, so to the side not everything cancels", "Where the glass is a bit denser or thinner by chance, the partner does not quite match, and some light leaves the fiber."],
            wrong: [["Light gets tired and runs out after so long a way", "It crosses empty space for billions of years. Here something turns a part of it aside.", "runs-out"], ["Glass is a little green, and the color takes the light away", "That is true for window glass, which has iron in it. This glass is pure, and what is left is scattering.", "colored-things"]],
            solution: ["In perfectly even glass all the light to the side would cancel.", "Glass was once a liquid. When it became solid, small differences from place to place were frozen in.", "At such places a bit of light is left over at the side and leaves the fiber. Over many kilometers this adds up."],
            sense: "Such fibers use infrared light, because this scattering goes as the frequency to the fourth power.",
            because: "Send blue light through the same fiber, and it fades much sooner than red. That is the mark of scattering by things smaller than a wave.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 4, 5]);
          return {
            question: `You pump more of the same gas into a bottle of thin gas, until it holds ${num(k)} times as many molecules as before. They still fly about at random. How much light does the gas scatter to the side now, compared with before?`,
            right: [`${num(k)} times as much`, "Chance surpluses give just as much as molecules that shine by themselves. So the light goes evenly with the number."],
            wrong: [[`${k * k} times as much, because they shine together`, "They would if they were in one clump much smaller than a wave. In a bottle most of them cancel each other, and only the chance surplus is left.", "always-in-step"], [`${num(Math.sqrt(k))} times as much, because the surplus grows as the root`, "The surplus does grow as the root. But it shines in step, so it has to be squared, and that brings the number back.", "field-for-brightness"]],
            solution: [`A small box now holds ${num(k)} times as many molecules on average.`, `Its chance surplus goes as the root of the number, so it is √${k} times as large.`, `The surplus shines in step, so its light goes as the square: ${num(k)} times as much.`],
            sense: "This is why air high on a mountain, where it is thinner, makes a darker sky.",
            because: `Think of ${num(k)} bottles like the first, one behind the other. Each scatters its own share, and nothing connects their molecules.`,
          };
        },
      ],
      3: [
        (r) => {
          const fluid = r.pick(["carbon dioxide", "xenon", "ethane"]);
          return {
            question: `A closed glass tube holds ${fluid}, clear as water. At one special temperature it suddenly turns milky, and a degree warmer it is clear again. Nothing was added. What happens at that temperature?`,
            right: ["Chance crowds and gaps grow as large as a wave of light, so partner places no longer match", "Where a dense crowd lies half a wave from a gap, the two cannot cancel, and much light goes to the side."],
            wrong: [["More molecules come into the tube and scatter more light", "The tube is closed. The number is the same, but they crowd together differently.", "lamps-just-add"], ["A white substance forms and dissolves again", "No new substance is needed. Uneven places in something clear are enough to make it look white.", "colored-things"]],
            solution: ["Normally the crowds that chance makes are tiny, and most of the light to the side cancels.", "Near this special point the fluid can hardly decide between being dense and being thin. Large regions become denser, others thinner.", "When they are as large as a wave, a place and its partner half a wave farther on are very different, and the light to the side is left over."],
            sense: "It is milky, not blue, because regions as large as a wave scatter all colors.",
            because: "Shake the tube or wait: the milkiness follows the temperature alone. So it comes from how the same molecules arrange themselves, not from anything new.",
          };
        },
        (r) => {
          const [crystal, wave] = r.pick([["salt", "0.15"], ["quartz", "0.15"], ["copper", "0.15"], ["diamond", "0.07"]] as const);
          return {
            question: `Visible light goes through a perfect crystal and none comes off to the side. X-rays with waves of ${wave} nm go into a crystal of ${crystal}, whose layers of atoms are some tenths of a nanometer apart. They do come off, in a few sharp beams. Why not visible light?`,
            right: ["The X-ray waves are so short that in some directions all layers can agree", "The way from one layer to the next can be a whole wave longer. A wave of light is a thousand times too long for that, so there is always a partner that cancels."],
            wrong: [["Each atom scatters X-rays by itself, and so their number is all that counts", "Then the X-rays would come off in all directions alike. Sharp beams need waves that keep step.", "lamps-just-add"], ["X-rays shake all atoms in step, in every direction", "Then they would come off everywhere, very strongly. In step holds only for a few directions, and in all the others they cancel.", "always-in-step"]],
            solution: ["To the side, light from one layer is canceled by a layer from which it comes half a wave later. With waves of 500 nm there is always such a layer.", "With X-rays the way from one layer to the next is as large as the wave itself.", "In a few directions it is just one whole wave, or two. There all layers are in step, and a beam comes off."],
            sense: "These beams show how the atoms stand. You met them in the lesson on diffraction.",
            because: "Take longer and longer waves. The angles of the beams get larger, until twice the distance of the layers is less than one wave. Then no direction is left for a beam.",
          };
        },
        (r) => {
          const where = r.pick(["In a very clear lake", "In the clear sea far from any coast", "In a tank of the purest water"]);
          return {
            question: `${where} a cubic meter holds about 1,300 times as many molecules as a cubic meter of air. Yet it scatters only about 200 times as much blue light. How can that be?`,
            right: ["In the liquid the molecules stand close and more evenly, so more of their light cancels", "The surplus that chance leaves is smaller where hardly any room is free."],
            wrong: [["It cannot be. 1,300 times the molecules must give 1,300 times the light", "That holds for a thin gas, where each place is filled by pure chance. In a liquid the molecules are packed, and crowds and gaps are much smaller.", "lamps-just-add"], ["The light runs out in water before it can be scattered", "The question is what one cubic meter does with the light that is there. And light that is gone has to have gone somewhere.", "runs-out"]],
            solution: ["Only the unevenness sends light to the side.", "In a gas the number in a small box differs by the root of the number.", "A liquid is nearly full. No box can hold many more or many fewer molecules than its neighbor.", "So the surplus is smaller than in a gas of the same density, and each molecule scatters less."],
            sense: "Set the molecules out in the even rows of a perfect crystal, and the light to the side nearly vanishes.",
            because: "Compare a half-empty bus with a full one. In the half-empty bus the number of people on the left and on the right can differ a lot. In the full one it cannot.",
          };
        },
        (r) => {
          const size = r.pick([10, 15, 20, 30]), stuff = r.pick(["glass", "quartz", "plastic"]);
          return {
            question: `A large block of clear ${stuff} sends almost no light to the side. What about a tiny bead of the same ${stuff}, only ${size} nm across, in light of 500 nm?`,
            right: ["It does send light to the side, with all its atoms in step", "The partner would have to be 250 nm away, and the bead ends long before. So nothing in it cancels."],
            wrong: [["None, because clear stuff turns no light aside, as the block shows", "In the block the light to the side is canceled, not absent from the start. That needs a partner half a wave farther on, and the bead is too small to hold one.", "trusted-the-eye"], ["Some, but only as much as its atoms would send one by one", "They are all shaken at the same moment, so their waves add first. That gives far more than one by one.", "lamps-just-add"]],
            solution: ["In the block every atom has a partner half a wave farther on, 250 nm away or less inside the material.", `The bead is only ${size} nm across, so no atom in it has a partner.`, "All its atoms are shaken at nearly the same moment. Their waves add, and then comes the square."],
            sense: "This is why fine clear powder in water looks bluish or white, while a clear block of the same stuff looks like nothing.",
            because: "Let the bead grow in your mind, atom by atom. At first each new atom only adds to the others. The first canceling starts when it is about as long as half a wave.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} says: "To the side the light of the atoms in glass cancels. So energy is destroyed there." What is wrong with that?`,
            right: ["That energy never leaves the beam. It all goes on straight ahead", "The light to the side is not made and then destroyed. The waves add up so that all of the energy goes forward."],
            wrong: [["Nothing. In glass some light always gets used up in this way", "Clear glass passes on nearly all of it. Canceling to the side uses nothing up.", "runs-out"], ["Each atom sends its share to the side, so the energy is there. It is only too weak to be seen", "The shares do not add up like lamps. Where the waves cancel, no energy arrives, and no instrument would find any.", "lamps-just-add"]],
            solution: ["Waves that cancel in one direction add up in another.", "To the side the atoms of glass are out of step, and no energy goes there.", "Straight ahead they are in step with the beam, and that is where all the energy goes."],
            sense: "Two radio masts do the same: silence in one direction, four times the strength of one mast in another.",
            because: "Measure the beam before and behind a clear block, and allow for what the two faces send back. Nothing is missing, so nothing was destroyed.",
          };
        },
      ],
    }),
  },
  {
    id: "blue-over-red", name: "How strongly each color is turned aside",
    spot: "Two colors, wavelengths or frequencies are compared, or the rhythm of the light is set beside the rhythm of the electrons that it shakes.",
    teach: [
      "Push a child on a swing much too fast, ten little pushes in the time of one swing, and it hardly moves. Push very slowly, and it follows your hand: it hangs a bit to one side, then a bit to the other. How far depends on how hard you push, not on how slowly. Air is the second case. Its electrons have a very fast rhythm of their own, in the ultraviolet, and visible light is slow for them. So blue and red light move them about equally far.",
      "But equally far is not equally much light. A swing that is just as wide and 1.5 times as fast sends 1.5 × 1.5 × 1.5 × 1.5 = 5 times as much. That is the whole secret of blue over red.",
      "With wavelengths, turn the fraction over, because a long wave is a slow one. 450 nm against 675 nm: the red wave is 1.5 times as long, so the blue one is scattered 5 times as strongly.",
      "The rule holds only far below the electrons' own rhythm. At that rhythm they swing wildly, and the target becomes huge. Far above it, as for X-rays, the spring no longer matters, and each electron is the same small target for all colors.",
    ],
    see: {
      demo: { plot: "scattertarget" },
      guess: "Read off the target at 0.2 of the natural frequency. Now double it to 0.4. How many times as large will the target be: 2, 4 or 16 times? Then look at 1, and at 3.",
      saw: "It goes from 0.0017 to 0.035, about 20 times as much. The fourth power alone gives 16, and the rest comes because 0.4 is already a bit nearer to the electron's own rhythm. At 1 stands a high peak, 6.25 times as large as a free electron. At 3 the curve is down to about 1.24, on its way to 1, the free electron.",
    },
    plan: [
      "Compare the light with the electrons' own rhythm. Much slower: fourth power. Much faster: the same for all colors. Equal: a huge target.",
      "For the fourth power, find how many times larger the frequency is. With wavelengths it is long ÷ short.",
      "Multiply the factor by itself, and the result by itself.",
      "Check the direction: the shorter wave must come out stronger.",
    ],
    say: {
      ask: "Blue light has only about one and a half times the frequency of red. Why is it scattered about five times as strongly?",
      points: ["Both colors move the electrons of air about equally far", "Blue does it 1.5 times as often", "The acceleration goes as the square of that, 2.25", "The light goes as the square of the acceleration, about 5"],
      model: "The electrons in air have a much faster rhythm of their own, so blue and red light push them about equally far. But blue pushes them back and forth one and a half times as often. Their acceleration is then more than twice as large, because the frequency counts twice in it. And the light they send out goes as the square of the acceleration. That makes it about five times as much.",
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
          [`Two radar beams of equal strength meet a rain shower. The drops are much smaller than both waves. The waves of the second radar are ${times(k)} as long.`, true],
          [`Thin smoke has grains far smaller than a wave of light. Red light and infrared light of the same strength shine into it, and the infrared waves are ${times(k)} as long as the red ones.`, true],
        ] as const)[kind];
        const fast = ["the light with the higher frequency", "the light of the first lamp", "the first radar beam", "the red light"][kind], slow = ["the other light", "the light of the second lamp", "the second beam", "the infrared light"][kind];
        return {
          question: `${text} ${down ? `How many times less is ${slow} scattered than ${fast}?` : `How many times as strongly is ${fast} scattered as ${slow}?`}`,
          right: { value: F, why: `Scattering goes as the frequency to the fourth power: ${num(k)}⁴ = ${num(F)}.${longer ? " The shorter wave has the higher frequency." : ""}` },
          wrong: [
            { value: k, why: "You let the scattering grow evenly with the frequency. It grows with the fourth power.", mistake: "grows-evenly", work: [`${times(k)} the frequency, ${times(k)} the light`] },
            { value: k * k, why: "That is the factor for the acceleration of the electrons. The light goes as the square of that.", mistake: "wrong-power", work: [`${num(k)}² = ${num(k * k)}`] },
            { value: 1 / F, why: `Turned over. The ${longer ? "shorter wave is the faster one, and it" : "faster one"} is scattered more, not less.`, mistake: "wave-or-frequency", work: [`1/${num(k)}⁴ = ${num(1 / F)}`] },
            { value: 4 * k, why: `You multiplied by 4. The fourth power means that ${num(k)} stands there four times as a factor.`, mistake: "wrong-power", work: [`4 × ${num(k)} = ${num(4 * k)}`] },
          ],
          typed: { unit: "times", hint: "Fourth power: square the factor, and square the result." },
          solution: [longer ? `Both travel at the speed of light. So waves ${times(k)} as long mean a frequency ${times(k)} smaller.` : `The one light has ${times(k)} the frequency of the other, and both are far below the rhythm of the electrons in air.`, `${kind < 2 ? "The molecules are" : kind === 2 ? "The drops are" : "The grains are"} much smaller than a wave. So scattering goes as the fourth power of the frequency.`, `${num(k)}² = ${num(k * k, 4)}, and ${num(k * k, 4)}² = ${num(F)}.`],
          sense: kind === 2 ? "So a weather radar with short waves sees even light rain, and one with long waves looks through it to the heavy rain behind." : kind === 3 ? "This is why infrared cameras see through thin smoke and haze." : "Small differences in color become large differences in scattering.",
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
          question: percent ? `Equal amounts of ${a} light (${wa} nm) and ${b} light (${num(wb)} nm) shine into clean air. Of the ${a} light 100 units are scattered. How many units of the ${b} light?` : `Equal amounts of ${a} light (${wa} nm) and ${b} light (${num(wb)} nm) shine into clean air. How many times as strongly is the ${a} light scattered?`,
          right: { value: V, why: `The ${b} wave is ${num(wb)}/${wa} = ${num(k, 4)} times as long. So ${a} is scattered (${num(wb)}/${wa})⁴ = ${num(F, 4)} times as strongly${percent ? `, and of ${b} there are 100/${num(F, 4)} = ${num(V)} units` : ""}.` },
          wrong: percent ? [
            { value: 100 / k, why: "You let it go evenly with the wavelength. It goes as the fourth power.", mistake: "grows-evenly", work: [`100 × ${wa}/${num(wb)} = ${num(100 / k)}`] },
            { value: 100 / k ** 2, why: "That is only the square. The acceleration already has it, and the light squares it once more.", mistake: "wrong-power", work: [`100 × (${wa}/${num(wb)})² = ${num(100 / k ** 2)}`] },
            { value: 100 * F, why: `The longer wave is the slower one, and it is scattered less. Yours makes ${b} stronger than ${a}.`, mistake: "wave-or-frequency", work: [`100 × ${num(F, 4)} = ${num(100 * F, 4)}`] },
          ] : [
            { value: k, why: "That is how many times as long the wave is. Scattering goes as the fourth power of it.", mistake: "grows-evenly", work: [`${num(wb)}/${wa} = ${num(k)}`] },
            { value: k * k, why: "That is the factor for the acceleration. The light goes as its square.", mistake: "wrong-power", work: [`(${num(wb)}/${wa})² = ${num(k * k)}`] },
            { value: 1 / F, why: `Turned over. That is how strongly ${b} is scattered, compared with ${a}.`, mistake: "wave-or-frequency", work: [`(${wa}/${num(wb)})⁴ = ${num(1 / F)}`] },
            { value: 4 * k, why: "The 4 is a power and not a factor.", mistake: "wrong-power", work: [`4 × ${num(k, 4)} = ${num(4 * k)}`] },
          ],
          typed: { unit: percent ? "units" : "times", hint: "Which one has the higher frequency, and by what factor? Then the fourth power." },
          solution: [`Both are light, so they have the same speed. The frequency of ${a} is ${num(wb)}/${wa} = ${num(k, 4)} times that of ${b}.`, "The electrons in air have a much faster rhythm of their own, so scattering goes as the fourth power of the frequency.", `${num(k, 4)}² = ${num(k * k, 4)}, and ${num(k * k, 4)}² = ${num(F, 4)}.`, ...(percent ? [`So for 100 units of ${a} there are 100/${num(F, 4)} = ${num(V)} units of ${b}.`] : [])],
          sense: percent ? `Less than 100, because ${b} has the longer wave.` : `More than 1, because ${a} has the shorter wave. The true sky also depends on how much of each color the Sun sends.`,
          proof: () => { const ratio = target(pace(wa), FAR) / target(pace(wb), FAR); return percent ? 100 / ratio : ratio; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const from = r.pick([400, 420, 450, 470, 500, 550, 589]), f = r.pick([2, 3, 4, 5, 6, 8, 10, 16, 20]), wave = from * f ** 0.25, half = f === 2 ? "half" : `only ${{ 3: "a third", 4: "a quarter", 5: "a fifth", 6: "a sixth", 8: "an eighth", 10: "a tenth", 16: "a sixteenth", 20: "a twentieth" }[f]}`;
        return {
          question: `Clean air scatters light of ${from} nm with a certain strength. Which wavelength does it scatter ${half} as strongly? Answer in nanometers.`,
          right: { value: wave, why: `The wavelength must grow by the fourth root of ${f}, which is ${num(f ** 0.25, 4)}: ${from} × ${num(f ** 0.25, 4)} = ${num(wave, 4)} nm.` },
          wrong: [
            { value: from * f, why: "You made the wave longer by the whole factor. That would scatter far less, because the fourth power works against it.", mistake: "grows-evenly", work: [`${from} × ${f} = ${num(from * f)} nm`] },
            { value: from * Math.sqrt(f), why: `The square root undoes only a square. For a fourth power take the root again.`, mistake: "wrong-power", work: [`${from} × √${f} = ${num(from * Math.sqrt(f), 4)} nm`] },
            { value: from / f ** 0.25, why: "You went to a shorter wave. That is scattered more, not less.", mistake: "wave-or-frequency", work: [`${from}/${num(f ** 0.25, 4)} = ${num(from / f ** 0.25)} nm`] },
          ],
          typed: { unit: "nm", hint: "Longer or shorter? And which factor, to the fourth power, gives this ratio?" },
          solution: ["Less scattering means a slower shaking, so a longer wave.", `The factor k must satisfy k⁴ = ${f}. So k is the root of the root: √${f} = ${num(Math.sqrt(f), 4)}, and √${num(Math.sqrt(f), 4)} = ${num(f ** 0.25, 4)}.`, `${from} × ${num(f ** 0.25, 4)} = ${num(wave, 4)} nm.`],
          sense: `Check it: (${num(wave, 4)}/${from})⁴ is about ${f}.`,
          proof: () => solve((w) => target(pace(w), pace(5)) * f - target(pace(from), pace(5)), from, from * 3),
        };
      }
      if (kind === 1) {
        const own = r.pick([60, 70, 80, 90, 100, 110, 120, 130, 150]), k = r.pick([2, 2.5, 3, 4, 5, 6]), wave = own * k, F = (k * k - 1) ** 2;
        return {
          question: `An electron in a molecule has its own rhythm at a wavelength of ${own} nm. Light of ${num(wave)} nm shines on it. How many times smaller is its target than that of a free electron?`,
          right: { value: F, why: `The factor is ω⁴/(ω₀² − ω²)². The electron's own rhythm is ${times(k)} as fast as the light, so it is 1/(${num(k)}² − 1)² = 1/${num(F)}.` },
          wrong: [
            { value: k ** 4, why: "That is the plain fourth power. It holds far below the electron's own rhythm. Here the light is close enough that the 1 in the bracket counts.", mistake: "one-part-only", work: [`${num(k)}⁴ = ${num(k ** 4)}`] },
            { value: k * k - 1, why: "That is the factor for the swing. The light goes as the square of it.", mistake: "field-for-brightness", work: [`${num(k)}² − 1 = ${num(k * k - 1)}`] },
            { value: k, why: "You compared the wavelengths and stopped there. The target goes with a high power of this.", mistake: "grows-evenly", work: [`${num(wave)}/${own} = ${num(k)}`] },
          ],
          typed: { unit: "times", hint: "The factor is ω⁴/(ω₀² − ω²)². Take ω = 1. How large is ω₀ then?" },
          solution: [`Measure frequencies in units of the light, ω = 1. The electron's own wave is ${times(k)} shorter, so ω₀ = ${num(k)}.`, `The factor ω⁴/(ω₀² − ω²)² becomes 1/(${num(k)}² − 1)² = 1/${num(k * k - 1)}².`, `That is 1/${num(F)}. A free electron has the factor 1, so this target is ${num(F)} times smaller.`],
          sense: "The spring holds the electron back. A free electron has nothing that holds it.",
          proof: () => target(pace(1), pace(10000)) / target(pace(wave), pace(own)),
        };
      }
      const [name, nm] = r.pick([["sodium", 589], ["rubidium", 780], ["cesium", 852], ["calcium", 423], ["strontium", 461], ["lithium", 671], ["potassium", 767], ["ytterbium", 399], ["barium", 553], ["magnesium", 285], ["mercury", 254], ["indium", 410], ["chromium", 425], ["aluminum", 396], ["silver", 328]] as const), side = r.chance(0.5), um = nm / 1000, S = (3 * um * um) / (2 * Math.PI), V = side ? Math.sqrt(S) * 1000 : S;
      return {
        question: `An atom of ${name} stands in light of ${nm} nm, just its own rhythm. Nothing but its own light brakes the electron, so its target is 3 λ²/(2π). ${side ? "If you draw this target as a square, how long is a side of it? Answer in nanometers." : "How large is that in square micrometers (thousandths of a millimeter, squared)?"}`,
        right: { value: V, why: side ? `3 × ${nm}²/(2π) is ${num(S * 1e6, 4)} square nanometers, and the root of that is ${num(V)} nm.` : `λ is ${num(um)} micrometers: 3 × ${num(um)}²/(2π) = ${num(S)}.` },
        wrong: side ? [
          { value: (3 * nm) / (2 * Math.PI), why: "You took the root of λ² only. The 3 and the 2π stand under the root as well.", mistake: "one-part-only", work: [`3 × ${nm}/(2π) = ${num((3 * nm) / (2 * Math.PI))}`] },
          { value: S * 1e6, why: "That is the area. The side of the square is its root.", mistake: "next-door", work: [`3 × ${nm}²/(2π) = ${num(S * 1e6, 4)}`] },
          { value: 0.3, why: "That is about the size of the atom itself. The target says how much light it deals with, and in its own rhythm that is far more.", mistake: "next-door", work: ["The atom is about 0.3 nm across."] },
        ] : [
          { value: um * um, why: "The factor 3/(2π) was left out.", mistake: "one-part-only", work: [`${num(um)}² = ${num(um * um)}`] },
          { value: (3 * um) / (2 * Math.PI), why: "The wavelength has to be squared, or the result is no area.", mistake: "grows-evenly", work: [`3 × ${num(um)}/(2π) = ${num((3 * um) / (2 * Math.PI))}`] },
          { value: (3 * um * um) / 2, why: "The π below the line was left out.", mistake: "one-part-only", work: [`3 × ${num(um)}²/2 = ${num((3 * um * um) / 2)}`] },
        ],
        typed: { unit: side ? "nm" : "square micrometers", hint: side ? "First the area. A square with this area has the root of it as its side." : "Turn the wavelength into micrometers first: 1,000 nm are one micrometer." },
        solution: side ? [`λ² = ${nm}² = ${num(nm * nm)} square nanometers.`, `3 × ${num(nm * nm)}/(2π) = ${num(S * 1e6, 4)} square nanometers. This is the target.`, `The side of a square with this area is √${num(S * 1e6, 4)} = ${num(V)} nm.`] : [`${nm} nm are ${num(um)} micrometers, and squared that is ${num(um * um, 4)}.`, `3 × ${num(um * um, 4)} = ${num(3 * um * um, 4)}.`, `Divided by 2π = 6.283 that is ${num(S)} square micrometers.`],
        sense: "The atom itself is only some tenths of a nanometer across. In its own rhythm it catches light from an area hundreds of thousands of times its own, or even more.",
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
    spot: "Numbers for molecules in a cubic meter, a cross section σ, a typical distance L, or what is left of a beam after some way through air or fog.",
    teach: [
      "Walk through a wood with your eyes shut. How far do you get before you bump into a tree? That depends on two things: how many trees stand on each square meter, and how thick they are. Twice as many trees, half the way. Trees twice as thick, half the way again.",
      "For light the trees are molecules, and the thickness is the target σ, an area. Look into a box of air one meter long and one square meter wide. It holds N molecules, and their targets together cover N σ. If that is 0.01 square meters, one hundredth of the light is hit in each meter. So the typical way is 100 m: L = 1/(N σ).",
      "Not all the light is gone after that. The targets stand at random, and some hide behind others. Each meter takes a hundredth of what reaches it. After 100 m that leaves 0.99 a hundred times over, and this is 0.37. After 200 m it is 0.37 × 0.37 = 0.14.",
      "Every color has its own L, because σ goes as the frequency to the fourth power. In clean air it is about 40 km for blue light and more than 200 km for red.",
    ],
    see: {
      demo: { plot: "scatter" },
      guess: "The thickness is counted in typical distances of the light at 400 nm. Set it to 1. How much of that light is left in the direct beam: nothing, or some? Then set it to 2.",
      saw: "At a thickness of 1 the curve for the beam still stands at 0.37 at 400 nm. At 2 it stands at 0.14, which is 0.37 × 0.37. It never reaches zero. And at the red end, at 700 nm, 81 percent of the beam is still there.",
    },
    plan: [
      "Find N σ: targets in a cubic meter times the size of each. It is the share that is hit in each meter.",
      "The typical distance is L = 1/(N σ). It comes out in meters.",
      "Another color? Change σ or L with the fourth power first.",
      "What is left after the way x is e^(−x/L): 0.37 for each L.",
    ],
    say: {
      ask: "Air lets blue light go about 40 km before most of it is scattered. Is it quite dark after 40 km then?",
      points: ["No, 37 percent is still left", "The molecules lie at random and leave gaps", "Each layer takes the same share of what reaches it", "After another 40 km 37 percent of that is left"],
      model: "No. The 40 km say after what way the targets together would just cover the whole opening. But they lie at random, some behind others, so there are gaps. Each layer takes only a small share of what still reaches it. After 40 km a bit more than a third of the beam is left, after 80 km a seventh, and it never becomes nothing.",
    },
    step: "How far does light get?",
    before: { lesson: "transients", what: "how something fades that loses the same share in every step, and what 1/e or 37 percent has to do with it" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const flow = r.pick([50, 100, 200, 250, 400, 500, 800, 1000]), out = r.pick([0.2, 0.5, 1, 2, 4, 5, 10, 20]), area = (out / flow) * 1e4;
          if (area < 1 || area > 1500) return null;
          const thing = r.pick(["A small cloud of dust", "A puff of smoke", ...(area <= 60 ? ["A glass of water with a little milk in it"] : ["A swarm of tiny flies", "A small patch of fog"])]);
          return {
            question: `Light brings ${num(flow)} W to each square meter. ${thing} scatters ${num(out)} W of it in all directions. How large a target is that? Answer in square centimeters.`,
            right: { value: area, why: `${num(out)}/${num(flow)} = ${num(out / flow)} square meters, and a square meter has 10,000 square centimeters.` },
            wrong: [
              { value: out / flow, why: "That is in square meters. The question asks for square centimeters.", mistake: "lost-units", work: [`${num(out)}/${num(flow)} = ${num(out / flow)}`] },
              { value: flow / out, why: "Turned over. Something that scatters more light must be the larger target.", mistake: "upside-down", work: [`${num(flow)}/${num(out)} = ${num(flow / out)}`] },
              { value: (out / flow) * 100, why: "A square meter is 100 cm wide and 100 cm high, so it has 100 × 100 square centimeters.", mistake: "lost-units", work: [`${num(out / flow)} × 100 = ${num((out / flow) * 100)}`] },
            ],
            typed: { unit: "cm²", hint: "How much of a square meter must catch the light to collect this power?" },
            solution: ["The target is the area that would collect just this much light if it caught all that falls on it.", `${num(out)} W is the share ${num(out)}/${num(flow)} = ${num(out / flow)} of what one square meter gets. So the target is ${num(out / flow)} m².`, `× 10,000 that is ${num(area)} cm².`],
            sense: "It says how much light the thing deals with. The thing itself may be larger or smaller.",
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
          question: `A cubic meter of ${place} holds ${each} ${per}. For light each one is a target of ${small} m². What is the typical distance L that light gets, in meters?`,
          right: { value: L, why: `In each meter the targets cover N σ = ${num(N * sigma)} of the opening. So L = 1/${brackets(num(N * sigma))} = ${num(L)} m.` },
          wrong: [
            { value: N * sigma, why: "That is the share that is hit in each meter. The distance is one divided by it.", mistake: "next-door", work: [`${each} × ${small} = ${num(N * sigma)}`] },
            { value: L * 10, why: "The way is right, but a power of ten got lost. Add the powers once more.", mistake: "lost-units", work: [`1/${brackets(num((N * sigma) / 10))} = ${num(L * 10)} m`] },
            { value: N / sigma, why: "You divided the one by the other. But a larger target must make the distance shorter as well, so both belong below the line.", mistake: "upside-down", work: [`${brackets(each)}/${brackets(small)} = ${num(N / sigma)}`] },
          ],
          typed: { unit: "m", hint: "What part of the opening do the targets of one meter cover? After how many meters would it be all of it?" },
          solution: [`In one meter behind an opening of one square meter there are ${each} ${per}.`, `Together they cover ${each} × ${small} = ${num(N * sigma)} m² of the opening.`, `L is the length at which they would cover all of it: 1/${brackets(num(N * sigma))} = ${num(L)} m.`],
          sense: L < 100 ? (kind === 1 ? "In such fog you see only the nearest cars, and you should drive slowly." : "Not so thin for the eye: after a hundred meters most of the light is gone from the beam.") : L < 1500 ? "You can still see houses at the end of the street, but not the hills." : "The air still looks nearly clear, but far things look pale.",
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
          const where = high ? (gas === "clean air" ? (n < 1 ? r.pick(["High up, where airplanes fly,", "Far above all mountains"]) : n < 1.4 ? r.pick(["On one of the highest mountains", "High up in the air"]) : r.pick(["On a high mountain", "Some kilometers above the ground"])) : "In a long tube at low pressure") : gas === "clean air" ? "Near the ground" : "In a long tube at the pressure of the air";
          return {
            question: `${where} a cubic meter of ${gas} holds ${num(n)} × 10²⁵ molecules. For ${color} each one is a target of ${num(size)} × 10⁻³⁰ m². What is the typical distance L that this light gets? Answer in kilometers.`,
            right: { value: km, why: `N σ = ${num(n * size)} × 10⁻⁵ for each meter, so L = 1/(${num(n * size, 4)} × 10⁻⁵) = ${num(km * 1000, 4)} m, or ${num(km)} km.` },
            wrong: [
              { value: km * 1000, why: "That is in meters. The question asks for kilometers.", mistake: "lost-units", work: [`L = ${num(km * 1000, 4)} m`] },
              { value: N * size * 1e-30, why: "You multiplied and stopped there. N σ says which part of the light is hit in each meter. The distance is one divided by it.", mistake: "next-door", work: [`${num(n)} × 10²⁵ × ${num(size)} × 10⁻³⁰ = ${num(n * size)} × 10⁻⁵`] },
              { value: km / 10, why: "The digits are right, but a power of ten got lost. 25 − 30 is −5.", mistake: "lost-units", work: [`1/(${num(n * size, 4)} × 10⁻⁴) = ${num(km * 100, 4)} m`] },
            ],
            typed: { unit: "km", hint: "Multiply the two numbers. Divide 1 by the result, and turn meters into kilometers." },
            solution: [`In each meter the targets cover N σ = ${num(n)} × 10²⁵ × ${num(size)} × 10⁻³⁰ = ${num(n * size, 4)} × 10⁻⁵ of the opening.`, `L = 1/(${num(n * size, 4)} × 10⁻⁵) = ${num(km * 1000, 4)} m.`, `That is ${num(km)} km.`],
            sense: high ? "Fewer molecules, so the light gets farther than near the ground, where it is some tens of kilometers." : "Some tens of kilometers. The gas in a single room does almost nothing to the light.",
            proof: () => { let left = 1, way = 0; const step = km / 2000; while (left > 1 / Math.E) { left -= left * N * size * 1e-30 * step * 1000; way += step; } return way; },
          };
        }
        const L = r.pick([10, 20, 24, 25, 30, 40, 50, 80, 100, 200]), k = r.pick([0.25, 0.5, 1.5, 2, 2.5, 3]), x = L * k, left = 100 * Math.exp(-k), where = r.pick(x <= 40 ? ["through clean air", "across a valley", "over a plain on a clear day", "over the sea in clean air"] : ["through clean air", "through air as clean and dense as at the ground"]);
        if (x > 400) return null;
        return {
          question: `For light of a certain color the typical distance in clean air is ${L} km. A beam runs ${num(x)} km ${where}. How many percent of it are left?`,
          right: { value: left, why: `The way is ${num(k)} typical distances long, and e to the power −${num(k)} is ${num(left / 100)}.` },
          wrong: [
            ...(k < 1 ? [{ value: 100 * (1 - k), why: "You took away the same amount for each kilometer. But each layer takes a share of what still reaches it, and that gets less.", mistake: "all-gone", work: [`${num(x)}/${L} = ${num(k)}`, `100 × (1 − ${num(k)}) = ${num(100 * (1 - k))}`] }] : [{ value: 36.8 / k, why: `You divided 36.8 by ${num(k)}. But each typical distance multiplies by 0.368 again.`, mistake: "all-gone", work: [`36.8/${num(k)} = ${num(36.8 / k)}`] }]),
            { value: 100 - left, why: "That is the part that has been turned aside. The question asks for what is left in the beam.", mistake: "sky-or-beam", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
            { value: 36.8, why: `37 percent are left after one typical distance. This way is ${num(k)} of them long.`, mistake: "next-door", work: ["e⁻¹ = 0.37"] },
          ],
          typed: { unit: "%", hint: "How many typical distances is the way long? Each one leaves a factor of 1/e." },
          solution: [`${num(x)}/${L} = ${num(k)}, so the way is ${num(k)} typical distances long.`, "Every layer takes the same share of what reaches it, so what is left is e^(−x/L).", `e to the power −${num(k)} is ${num(left / 100)}, and that is ${num(left)} percent.`],
          sense: k > 1 ? "Longer than one typical distance, so less than 37 percent. But it is not nothing." : "Shorter than one typical distance, so more than 37 percent.",
          proof: () => 100 * throughLayers(k),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const wave = r.pick([450, 480, 500, 550, 580, 600, 650, 700]), x = r.pick([24, 30, 40, 48, 60, 80, 100, 120, 150, 200, 300]), k4 = (wave / 400) ** 4, L = 24 * k4, left = 100 * Math.exp(-x / L), wrongL = 24 * (wave / 400);
        if (left < 2 || left > 93) return null;
        const story = r.pick([`The light of the low Sun crosses ${x} km of air as dense as at the ground.`, ...(x <= 80 ? [`A lamp stands ${x} km away on a mountain, and the air is clean.`, `A beam runs from one hilltop to another, ${x} km away, in clean air.`] : [])]);
        return {
          question: `${story} For light of 400 nm the typical distance L is 24 km. How many percent of the light of ${wave} nm are left in the beam?`,
          right: { value: left, why: `The wave is ${num(wave / 400)} times as long, so L is ${num(wave / 400)}⁴ = ${num(k4, 4)} times as long: ${num(L, 4)} km. Then e to the power −${x}/${num(L, 4)} is ${num(left / 100)}.` },
          wrong: [
            { value: 100 * Math.exp(-x / 24), why: "That is what is left of the light of 400 nm. A longer wave gets much farther.", mistake: "one-part-only", work: [`e^(−${x}/24) = ${num(Math.exp(-x / 24))}`] },
            { value: 100 * Math.exp(-x / wrongL), why: "You let the distance grow evenly with the wavelength. It grows with the fourth power.", mistake: "grows-evenly", work: [`L = 24 × ${num(wave / 400)} = ${num(wrongL, 4)} km`, `e^(−${x}/${num(wrongL, 4)}) = ${num(Math.exp(-x / wrongL))}`] },
            { value: 100 - left, why: "That is the part that has been turned aside. It lights the sky for somebody else.", mistake: "sky-or-beam", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
            ...(x < L ? [{ value: 100 * (1 - x / L), why: "You took the same amount away for each kilometer. Each layer takes a share of what still reaches it.", mistake: "all-gone", work: [`100 × (1 − ${x}/${num(L, 4)}) = ${num(100 * (1 - x / L))}`] }] : []),
          ],
          typed: { unit: "%", hint: "First the typical distance for this color, with the fourth power. Then e^(−x/L)." },
          solution: [`σ goes as the frequency to the fourth power. So L goes as the wavelength to the fourth power.`, `(${wave}/400)⁴ = ${num(wave / 400)}⁴ = ${num(k4, 4)}, and L = 24 × ${num(k4, 4)} = ${num(L, 4)} km.`, `The way is ${x}/${num(L, 4)} = ${num(x / L, 4)} typical distances long.`, `e to the power −${num(x / L, 4)} is ${num(left / 100)}, so ${num(left)} percent are left.`],
          sense: `Of the light of 400 nm only ${num(100 * Math.exp(-x / 24), 2)} percent are left on the same way. So the beam has turned toward the red.`,
          // Another way: layer by layer, with a target that comes from driving the electrons at this color.
          proof: () => 100 * throughLayers((x / 24) * (target(pace(wave), pace(5)) / target(pace(400), pace(5)))),
        };
      }
      if (kind === 1) {
        const nu = r.pick([2.6, 2.7, 2.8, 2.9, 3, 4.2, 4.4, 4.5]), gas = nu > 4 ? r.pick(["carbon dioxide", "a heavy clear gas"]) : r.pick(["clean air", "nitrogen", "argon"]), wave = r.pick([450, 500, 530, 550, 600]), real = r.pick([2.2, 2.4, 2.5, 2.6, 2.7]) * 1e25;
        const L = round((3 * (wave * 1e-9) ** 4 * real) / (32 * Math.PI ** 3 * (nu * 1e-4) ** 2) / 1000, 2) * 1000, N = (32 * Math.PI ** 3 * (nu * 1e-4) ** 2 * L) / (3 * (wave * 1e-9) ** 4), V = N / 1e25;
        const top = 32 * Math.PI ** 3 * (nu * 1e-4) ** 2 * L, low = 3 * (wave * 1e-9) ** 4;
        return {
          question: `In ${gas} light of ${wave} nm has a typical distance of ${num(L / 1000)} km, and its index lies ${num(nu * 1e-4)} above 1. How many molecules are in each cubic meter? Use N = 32π³ (n − 1)² L/(3 λ⁴), and answer in units of 10²⁵.`,
          right: { value: V, why: `Above the line stands ${num(top)}, below it ${num(low)}. Divided, that is ${num(N)} molecules in each cubic meter.` },
          wrong: [
            { value: V / (nu * 1e-4), why: `The n − 1 was not squared. The haze goes as the square of the reply of a molecule.`, mistake: "field-for-brightness", work: [`32π³ × ${num(nu * 1e-4)} × ${num(L)}/(${num(low)}) = ${num(N / (nu * 1e-4))}`] },
            { value: V / 1000, why: "L went in in kilometers. Everything here has to be in meters.", mistake: "lost-units", work: [`L = ${num(L / 1000)}, and N = ${num(N / 1000)}`] },
            { value: V * 3, why: "The 3 below the line was left out.", mistake: "one-part-only", work: [`${num(top)}/(${num(low / 3)}) = ${num(N * 3)}`] },
          ],
          typed: { unit: "× 10²⁵", hint: "Everything in meters. Work out the top and the bottom by themselves, and then divide." },
          solution: [`(n − 1)² = (${num(nu * 1e-4)})² = ${num((nu * 1e-4) ** 2, 4)}, and 32π³ = 992.`, `Above the line: 992 × ${num((nu * 1e-4) ** 2, 4)} × ${num(L)} = ${num(top, 4)}.`, `Below the line: λ⁴ = (${num(wave * 1e-9)})⁴ = ${num((wave * 1e-9) ** 4, 4)}, and three times that is ${num(low, 4)}.`, `N = ${num(top, 4)}/(${num(low, 4)}) = ${num(N)} in each cubic meter.`],
          sense: "Any gas at the pressure of the air and at room temperature has about 2.5 × 10²⁵ molecules in a cubic meter. So this fits.",
          // Another way: guess a number, let one such molecule shine, and see how far light would get.
          proof: () => {
            const far = (count: number) => { const alpha = (2 * nu * 1e-4) / count, field = 1000, w = pace(wave); return 1 / (count * (sent(1, alpha * EPSILON * field, w) / (0.5 * EPSILON * LIGHT * field * field))); };
            return solve((c) => far(c * 1e25) - L, 0.1, 100);
          },
        };
      }
      const L = r.pick([24, 30, 40, 50, 60, 80, 100, 150, 200]), p = r.pick([5, 10, 20, 25, 50, 60, 70, 75, 80, 90]), x = L * Math.log(100 / p), what = r.pick(["A beam runs through clean air.", "Light of one color crosses clean air.", ...(x <= 80 ? ["A lighthouse on a high cliff shines through clean air.", "A laser beam runs from a mountain out over a plain in clean air."] : [])]);
      if (x > 400) return null;
      return {
        question: `${what} For its color the typical distance is ${L} km. After what way is ${p} percent of it left in the beam? Answer in kilometers.`,
        right: { value: x, why: `e^(−x/${L}) must be ${num(p / 100)}. So x/${L} is the natural logarithm of ${num(100 / p)}, ${num(Math.log(100 / p))}, and x = ${num(x)} km.` },
        wrong: [
          { value: L * (1 - p / 100), why: `You let the beam end after ${L} km and took an even part of that. But each kilometer takes only a share of what is left.`, mistake: "all-gone", work: [`${L} × ${num(1 - p / 100)} = ${num(L * (1 - p / 100))} km`] },
          { value: L * Math.log10(100 / p), why: "That is the logarithm to the base 10. The beam falls by factors of e, so take the natural one.", mistake: "wrong-power", work: [`log ${num(100 / p, 4)} = ${num(Math.log10(100 / p), 4)}`, `${L} × ${num(Math.log10(100 / p), 4)} = ${num(L * Math.log10(100 / p))} km`] },
          { value: L * Math.log(100 / (100 - p)), why: `That is where ${p} percent have been turned aside. The question asks where ${p} percent are left.`, mistake: "sky-or-beam", work: [`${L} × ln(100/${100 - p}) = ${num(L * Math.log(100 / (100 - p)))} km`] },
        ],
        typed: { unit: "km", hint: "Which power of e gives this share? The key ln tells you how many typical distances that is." },
        solution: [`After the way x the share e^(−x/${L}) is left.`, `It should be ${num(p / 100)}, or 1/${num(100 / p, 4)}. So e to the power x/${L} is ${num(100 / p, 4)}.`, `The natural logarithm of ${num(100 / p, 4)} is ${num(Math.log(100 / p), 4)}. The way is so many typical distances long.`, `x = ${num(Math.log(100 / p), 4)} × ${L} = ${num(x)} km.`],
        sense: p < 37 ? "Less than 37 percent, so it must be more than one typical distance." : "More than 37 percent, so it must be less than one typical distance.",
        proof: () => { let left = 1, way = 0; const step = L / 20000; while (left > p / 100) { left -= (left * step) / L; way += step; } return way; },
      };
    },
  },
  {
    id: "colors-of-the-sky", name: "Blue skies, red suns, white clouds", concept: true,
    spot: "The question asks why something looks blue, red, white or dark in the open: the sky, the Sun, hills, smoke, clouds, milk.",
    teach: [
      "Put a sieve under a stream of mixed sand. The fine grains fall through and make one heap, the coarse ones stay on top and make another. The two heaps look quite different, and yet no grain has been colored. Air sorts sunlight in the same way. Mostly blue is turned aside, and mostly red goes straight on.",
      "So there are always two lights to look at. Look away from the lamp or the Sun, and you see the heap that was turned aside: bluish. Look straight at it through much air, and you see what is left: yellow, orange, at last red. The more is missing from the one, the more is in the other.",
      "This sorting is done only by things much smaller than a wave of light: single molecules, or very fine grains. As grains grow, blue reaches its limit first, because its waves are shorter, and then red catches up. Drops of a cloud, many waves across, turn all colors aside alike. That is white.",
      "And in the end there is your eye. It does not list the colors that arrive. It makes one out of all of them, and it sees violet only weakly.",
    ],
    see: {
      demo: { plot: "scatter" },
      guess: "The air above you counts as 0.4 when the Sun is overhead, and as about 14 when it stands at the horizon. Guess for both how much of the light at 450 nm (blue) and at 700 nm (red) is left in the beam. Then move the slider.",
      saw: "At 0.4 about 78 percent of the blue and 96 percent of the red get through, so the Sun looks nearly white. At 14 there is practically no blue left, and still about 22 percent of the red. That is the red Sun.",
    },
    plan: [
      "Which light goes into the eye: the part turned aside, or the part that is left in the beam?",
      "How large are the grains? Far smaller than a wave: blue is turned aside most. Many waves across: all colors alike.",
      "How much air or haze has the light crossed? The more, the redder is what is left.",
      "Which light came in at the start? What has no blue in it any more cannot scatter blue.",
    ],
    say: {
      ask: "Why is the sky blue and the setting Sun red, if both are sunlight?",
      points: ["Air turns blue light aside much more than red", "In the sky you see the light that was turned aside", "In the setting Sun you see what is left after a long way through the air", "So the one has just what the other one lacks"],
      model: "Sunlight has all colors. The molecules of the air turn blue light aside about five times as strongly as red. When I look at the sky away from the Sun, I see only light that was turned aside, so it is mostly blue. When I look at the low Sun, its light has come straight through hundreds of kilometers of air. The blue has been taken out on the way, and what is left is red.",
    },
    step: "Why clouds are white",
    make: fromCases({
      1: [
        (r) => {
          const [where, who] = r.pick([["On the Moon", "an astronaut who"], ["On Mercury, which has no air,", "a robot that"], ["Outside a space station", "an astronaut who"], ["On a small asteroid", "the camera of a probe that"]] as const);
          return {
            question: `${where} the Sun shines brightly. What does the sky look like to ${who} looks away from the Sun, in the middle of the day?`,
            right: ["Black", "The light from there would have to be sunlight that something turned aside, and there is no air to do it."],
            wrong: [["Blue, as it is here", "The blue is not a color of space. It is sunlight that air has turned aside, and here is no air.", "colored-things"], ["White, because the ground throws the sunlight up", "The ground does throw light up. But nothing up there sends it back down to the eye.", "colored-things"], ["Blue, but too weak to be noticed", "There is no weak blue either. The sunlight just flies past, and nothing turns any part of it toward the eye.", "colored-things"]],
            solution: ["Light comes to the eye only from where something sends it.", "Away from the Sun there is no lamp. On the Earth it is the air that turns sunlight toward us.", "Without air nothing does that, and the sky is black, right beside a bright Sun."],
            sense: "All photographs that astronauts took on the Moon in full daylight show a black sky.",
            because: "Climb high on the Earth, and the sky gets darker and darker as the air above you gets less. The airless case is only the end of that way.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), color = r.pick(["deep red", "orange", "dark red"]);
          return {
            question: `${who} watches the Sun go down. It looks ${color}. At noon its light had plenty of blue. Where is the blue of this light now?`,
            right: ["It was turned aside on the long way and lights the sky for people farther west", "The low Sun sends its light through nearly 40 times as much air as at noon. The blue has left the beam on the way."],
            wrong: [["It has been used up, because blue light tires sooner", "Light does not tire. Clear air turns the blue aside, and it goes on in other directions.", "runs-out"], ["There is none any more, because the Sun itself gets redder and cooler in the evening", "The Sun shines the same all day. At this moment it stands high and white for people farther west.", "trusted-the-eye"]],
            solution: ["The light of the low Sun comes in along the ground, through hundreds of kilometers of air.", "Air turns blue aside about five times as strongly as red. After so long a way nearly all the blue has left the beam.", "It has not disappeared. It is scattered light now, the blue sky over places farther west."],
            sense: "What you see in the Sun is what is left over.",
            because: "Fly after the Sun toward the west, fast enough, and it gets white again before your eyes. So the change lies in the way through the air, not in the Sun.",
          };
        },
        (r) => {
          const [thing, much] = r.pick([["A cloud", "a cloud"], ["Fog", "fog"], ["The spray of a waterfall", "the spray"], ["The mist above a hot spring", "the mist"], ["The white plume above a cooling tower", "the plume"]] as const);
          return {
            question: `${thing} is made of water drops, and water is clear. Why does ${much} look white?`,
            right: ["The drops are many waves of light across, so they turn all colors aside about equally", "Only grains much smaller than a wave prefer blue. For large drops red has caught up, and white light stays white."],
            wrong: [["Water turns white when it cools down in the air", "Cold water is as clear as warm water, and so is a clear ice cube. The size of the drops makes the white.", "colored-things"], ["There are so many molecules in it that every color comes out in large amounts", "The same molecules were there before as vapor, and the air was clear. What has changed is that they now stand together in drops.", "lamps-just-add"]],
            solution: ["Drops turn light aside, whatever they are made of.", "Tiny clumps would favor blue. But these drops are about a hundredth of a millimeter across, some 20 waves of light.", "At that size all colors are turned aside about equally. White comes in and white goes out."],
            sense: "Snow, foam and crushed ice are white for a similar reason: many clear pieces, much larger than a wave.",
            because: "Shine red light on it, and it looks red. Shine blue light on it, and it looks blue. So it has no color of its own, and passes on what it gets.",
          };
        },
        (r) => {
          const [hills, far] = r.pick([["Wooded hills", "40 km"], ["Dark mountains", "60 km"], ["The cliffs of an island", "30 km"], ["Brown rocky mountains", "70 km"]] as const);
          return {
            question: `${hills} ${far} away look blue on a clear day. When you get there, nothing on them is blue. Where does the blue come from?`,
            right: ["From the lit air between you and them", "The Sun shines on this air too, and it turns blue light toward you, just like the sky."],
            wrong: [["Red light is taken out on the long way, and blue is left over", "It is the other way around. On a long way the blue is turned aside, and red is left.", "sky-or-beam"], ["The leaves and rocks do have some blue in them that shows only from far away", "Then you would see it better close by. Between you and them there is lit air, and that is what you see.", "colored-things"]],
            solution: ["Dark hills send you only little light of their own.", "Between you and them there are many kilometers of air in the sunlight.", "This air scatters blue light toward you. You see a piece of sky in front of the hills."],
            sense: "The farther away they are, the more air lies between, and the paler and bluer they get. Painters use this to show distance.",
            because: "Put a black board far away in place of the hills. It sends no light at all, and still it would look bluish. So the light must come from in between.",
          };
        },
        (r) => {
          const [when, dark] = r.pick([["at noon", "nearly white"], ["high above the desert at midday", "nearly white"], ["seen from an airplane at noon", "white"]] as const);
          return {
            question: `The Sun ${when} looks ${dark}, and in the evening it looks red. What is different in the evening?`,
            right: ["Its light crosses far more air, and the air turns the blue aside", "Near the horizon the light comes in along the ground, through nearly 40 times as much air."],
            wrong: [["The air turns red light aside most, and so we see more red", "What is turned aside is missing from the beam. If that were red, the setting Sun would look blue.", "sky-or-beam"], ["The Sun is farther away in the evening, and the blue does not get so far", "It is as far away as before, and blue light gets just as far through empty space. What counts is the air.", "runs-out"]],
            solution: ["The Sun sends the same light all day.", "Overhead, the light crosses the air by the shortest way. At the horizon it crosses nearly 40 times as much.", "On this way almost all the blue is turned aside. Red goes on, and that is what reaches you."],
            sense: "The rising Sun is red for the same reason, and so are the Moon and bright stars when they are low.",
            because: "Someone on a high mountain sees the same Sun less red at the same moment, because less air lies in the way.",
          };
        },
      ],
      2: [
        (r) => {
          const [claim, right, why, no1, no2] = r.pick([
            ["the sky is blue because it mirrors the sea", "The sky is just as blue in the middle of a large continent", "There is no sea to be mirrored there, so the story fails.", ["The sea looks blue on a clear day", "That fits this story, and it also fits the other one, in which the sea mirrors the sky."], ["Most of the Earth is covered by water", "True, but the sky would be blue either way. This fact decides nothing."]],
            ["air is blue, like a very thin blue ink", "The Sun looks red when its light has crossed the most air", "Ink lets blue through, so more of it would make the light bluer. Air does the opposite.", ["You cannot see any blue in a glass of air", "Very thin ink in a glass looks clear too. This fits both stories."], ["The sky is blue on all continents", "It would be if air were ink, and it is if air scatters. This decides nothing."]],
            ["the red of the evening Sun comes from red dust in the air", "The Sun also turns orange and red over the open sea, far from any land", "There is no red dust out there, and the color is there all the same.", ["There is more dust near the ground", "True, but clean air is also thickest near the ground. This fits both stories."], ["Deserts often have fine red sunsets", "They do, but so do places without dust. This cannot decide."]],
          ] as const);
          const who = r.pick(PEOPLE);
          return {
            question: `${who} says that ${claim}. Which fact speaks against it?`,
            right: [right, why],
            wrong: [[no1[0], no1[1], "next-door"], [no2[0], no2[1], "next-door"]],
            solution: [`Take ${who}'s story seriously and ask what it would lead to.`, "Then look for a fact that would have to be different if the story were true. A fact that fits both stories does not help.", `${right}. ${why}`],
            sense: "This is how ideas are tested: not by collecting facts that fit, but by looking for one that would not.",
            because: "Go through the facts one by one and imagine the story were true. Two of them would be just as they are. Only this one would have to be different.",
          };
        },
        (r) => {
          const place = r.pick(["in the shade of a house, under a clear blue sky", "under a beach umbrella with open sky all around", "in the shade of a single tree on a mountain meadow"]);
          return {
            question: `Ultraviolet light has shorter waves than blue, and our eyes do not see it. Someone sits ${place}. Does ultraviolet light from the Sun still reach the skin there?`,
            right: ["Yes, a lot of it, from the whole sky", "Air turns ultraviolet aside even more than blue. So the sky shines with it, though nobody sees it."],
            wrong: [["No, or the sky would look violet there", "The eye does not see it. That says nothing about whether it is there.", "trusted-the-eye"], ["No, because it all comes straight from the Sun, and there is shade", "That is so for light that is left in the beam. But much of the ultraviolet has been turned aside and comes from all parts of the sky.", "sky-or-beam"]],
            solution: ["Shorter waves are turned aside more: the fourth power again.", "So a large part of the ultraviolet does not come from the Sun directly, but from the whole sky.", "The shade keeps off the direct beam only. The open sky still shines on the skin."],
            sense: "You can get a sunburn in the shade. It only takes longer.",
            because: "The same argument as for blue: in the shade under a blue sky it is far from dark. What holds for blue holds even more for shorter waves.",
          };
        },
        (r) => {
          const what = r.pick(["white clouds stand out", "the white sails of a boat stand out", "a white church tower stands out", "snowy mountains stand out"]);
          return {
            question: `A photographer takes a black-and-white picture through a red glass, which lets only red light pass. In the picture ${what} against the sky. How does the blue sky look?`,
            right: ["Dark, nearly black", "The light of the sky has little red in it. White things send red as well as every other color."],
            wrong: [["Bright, because red light gets through the air best", "It does get through best, and that is why so little of it is turned aside to the camera. The red is in the beam, not in the sky.", "sky-or-beam"], ["Just as bright as without the glass, because the picture has no colors", "The picture has no colors, but the glass still stops most of the light of the sky. It is dark there.", "trusted-the-eye"]],
            solution: ["The camera gets only the red part of all light.", "The sky sends light that was turned aside, and that is mostly blue. Red is only a small part of it.", "White things send all colors, red too. So they stay bright, and the sky gets dark."],
            sense: "Photographers used this trick for dramatic skies long before there was color film.",
            because: "With a blue glass it goes the other way: the sky gets as bright as the clouds, and they can hardly be told apart.",
          };
        },
        (r) => {
          const [smoke, dark, light] = r.pick([["the thin smoke of a wood fire", "a dark forest", "the bright sky"], ["the thin smoke of an incense stick", "a black curtain", "a bright window"], ["the thin haze behind an old engine", "a dark wall", "a white wall in the sun"]] as const);
          return {
            question: `Before ${dark} ${smoke} looks blue. The same smoke, before ${light}, looks brownish. How can that be?`,
            right: ["Before the dark you see the light that it turns aside, before the bright you see what it lets through", "Its grains are far smaller than a wave. They turn blue aside, and the light that goes straight on has lost some blue."],
            wrong: [["The smoke changes its color as it moves on and cools", "Look at one and the same bit of smoke as the background changes. Its color changes with the background, not with the time.", "colored-things"], ["In both cases you see light that it turns aside, only there is more of it before the bright", "Then both would be blue. Before the bright you mostly see light that has come straight through.", "sky-or-beam"]],
            solution: ["Ask where the light in your eye comes from.", `Before ${dark} hardly any light comes from behind. You see light from the side that the smoke has turned toward you, mostly blue.`, `Before ${light} most of the light comes from behind and goes straight through. Some of its blue has been turned aside, so it looks yellow or brown.`],
            sense: "It is a small sky and a small sunset, one beside the other.",
            because: "Smoke with large grains or drops is white before the dark and gray before the bright, without any blue or brown. So the small size of the grains must be the reason.",
          };
        },
        (r) => {
          const [liquid, name] = r.pick([["a glass of water with a few drops of milk", "milk"], ["a glass of water with a little soap stirred in", "soap"], ["a tank of water with very little fine white paint", "paint"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} shines a white flashlight through ${liquid} onto a white card behind it. The glass looks bluish from the side. What color is the spot on the card?`.replace("The glass looks", liquid.startsWith("a tank") ? "The tank looks" : "The glass looks"),
            right: ["Yellowish or orange", "The card gets the light that is left in the beam, and some of its blue has been turned aside."],
            wrong: [["Bluish too, because the light has gone through something bluish", "The blue is what has left the beam. It goes to the sides, and the card gets the rest.", "sky-or-beam"], [`White, because ${name} is white`, `A lot of ${name} looks white. This little has only very small grains far apart, and they sort the colors.`, "colored-things"]],
            solution: ["White light goes in, and it has all colors.", "The very small grains turn mostly blue aside. That is what you see from the side.", "What goes on to the card has less blue than before, and white without some of its blue is yellowish."],
            sense: `Add much more ${name}, and everything turns white: then the light is scattered many times before it gets out.`,
            because: "Put the light from the side and the light on the card together again, and you have white. If one of them is bluish, the other one must be the opposite.",
          };
        },
        (r) => {
          const star = r.pick(["the Moon", "a bright white star", "the planet Venus"]);
          return {
            question: `High in the sky ${star} looks white. Just above the horizon ${star === "a bright white star" ? "the same star" : "it"} looks yellow or orange. Someone says: "Then the sky at night must be orange too, near the horizon." What is wrong with that?`,
            right: ["The air turns blue aside, so the light that is left in the beam gets orange, and the light that is turned aside is bluish", "The two are opposites. What is missing in the one is found in the other."],
            wrong: [["Nothing. The air there turns orange light toward us, and so both look orange", "If orange were turned aside, it would be missing from the beam, and the beam would look blue.", "sky-or-beam"], ["There is no light in the sky at night at all, or we would see it", "There is a little, and photographs with a long exposure show it. In moonlight the sky is even blue.", "trusted-the-eye"]],
            solution: ["Near the horizon the light crosses much more air.", "On this way blue is turned aside. The beam that is left looks yellow or orange.", "The light that was turned aside is what the sky gets, and that is bluish."],
            sense: "On photographs taken in the light of the full Moon the sky looks blue, as it does by day.",
            because: "Moonlight is sunlight sent on by the Moon. What air does with sunlight by day, it does with the same light by night, only everything is much weaker.",
          };
        },
      ],
      3: [
        (r) => {
          const when = r.pick(["The full Moon moves into the shadow of the Earth", "During a total eclipse of the Moon it lies in the middle of the Earth's shadow", "In the middle of an eclipse no sunlight reaches the Moon directly"]);
          return {
            question: `${when}. It does not turn black. It glows in a dark copper red. Where does this light come from?`,
            right: ["From sunlight that has gone through the Earth's air, all around the edge, and lost its blue there", "The air bends it a little inward, into the shadow. On the long way nearly all the blue has been turned aside."],
            wrong: [["From red light that the air turns aside most strongly", "Air turns red aside least. That is why red is what stays in the beam.", "wave-or-frequency"], ["From the Moon itself, which glows because it is still hot from the sunlight", "Its ground gets hardly hotter than boiling water, and iron has to be above 500 degrees to glow red.", "colored-things"]],
            solution: ["The Earth has a thin shell of air. Sunlight that skims through it crosses even more air than at sunset.", "The blue is turned aside there, and red goes on. The air also bends the light a little, so it falls into the shadow.", "This red light falls on the Moon, and the Moon sends it back to us."],
            sense: "Someone on the Moon would see the dark Earth with a thin red ring around it: all the sunrises and sunsets of the world at once.",
            because: "After large volcanic eruptions, when the high air is full of dust, the eclipsed Moon is almost black. So the light must have come through our air.",
          };
        },
        (r) => {
          const k = r.pick([10, 15, 20, 30]);
          return {
            question: `Imagine a planet with a Sun like ours and clean air of the same kind, but ${k} times as much of it above each square meter. How does its Sun look at noon?`,
            right: ["Yellow, orange or even red, as ours does when it is low", "What counts is how much air the light crosses. There even the shortest way is a long one."],
            wrong: [["Bluer than ours, because there is more blue air in front of it", "Air does not add blue to the beam. It takes blue out of it.", "sky-or-beam"], ["White like ours, because it is the same kind of Sun and the same kind of air", "The kind is the same, but not the amount. Our own Sun is white overhead and red at the horizon, only because more air lies in the way.", "one-part-only"]],
            solution: ["With the Sun overhead our air counts as about 0.4 of the typical distance for the shortest waves.", `There it counts as ${num(0.4 * k)}. We have so much air in the way only when the Sun is low.`, "So the blue is mostly turned aside, and what reaches the ground is yellow to red."],
            sense: "Its sky would be very bright and rather whitish, because the light is scattered several times before it gets down.",
            because: "Climb a high mountain here, and you go the other way: less air above you, a whiter Sun and a darker sky.",
          };
        },
        (r) => {
          const [grains, where] = r.pick([["Fine grains of sulfur", "in a clear beaker"], ["Tiny crystals", "in a cooling solution"], ["Fine drops of oil", "in a glass of water with alcohol"]] as const);
          return {
            question: `${grains} grow slowly ${where}, from the size of molecules to many waves of light across. A white lamp shines through. What does the light from the side look like as time goes on?`,
            right: ["First bluish, then white", "Small grains favor blue. As they reach the size of a wave, blue stops gaining first, and red catches up."],
            wrong: [["First yellow, then orange, then red", "That is what happens to the light that goes straight through. The side gets what the beam loses.", "sky-or-beam"], ["Blue, and then deeper and deeper blue, because each grain gets stronger and stronger", "That holds only as long as all molecules of a grain are in step. In a grain as large as a wave they are not, and blue notices it first.", "always-in-step"], ["First white, then blue, because larger grains favor the shorter waves", "It is the small grains that favor the short waves. Grains many waves across treat all colors alike.", "wave-or-frequency"]],
            solution: ["At first the grains are much smaller than a wave: blue is turned aside most.", "They grow, and everything gets brighter, for the molecules of a grain work in step.", "When a grain is as large as a wave of blue, front and back are out of step for blue, but not yet for red.", "Red catches up, and in the end all colors come out alike: white."],
            sense: "The beam that goes straight through turns yellow, orange and red meanwhile. It is a sunset on a table.",
            because: "The start and the end are both known: single molecules make the blue sky, and drops much larger than a wave make white clouds. The growing grains go from the one to the other.",
          };
        },
        (r) => {
          const [thing, col] = r.pick([["The clouds", "pink and orange"], ["Snowy mountain tops", "pink"], ["The white sails of a ship", "orange"], ["The white trails of airplanes", "pink and orange"]] as const);
          return {
            question: `At noon ${thing.charAt(0).toLowerCase()}${thing.slice(1)} are white, because they turn all colors aside alike. At sunset they are ${col}. Do they treat red differently in the evening?`,
            right: ["No. The light that reaches them has already lost its blue in the air", "They still pass on every color alike. They pass on what they get, and in the evening that is mostly red and orange."],
            wrong: [["Yes. In the evening the Sun stands low, and long waves are scattered more strongly then", "How strongly a color is scattered does not depend on the time of day. And air scatters long waves less, not more.", "wave-or-frequency"], ["Yes. They cool down in the evening, and that gives them a color", "Cooler drops and cooler snow are just as clear or white. Only the light that falls on them has changed.", "colored-things"]],
            solution: ["What you see of them is the light that they get, turned toward you.", "At noon they get nearly white light, so they look white.", "In the evening their light has crossed hundreds of kilometers of air. Its blue is gone, and they pass on the rest."],
            sense: "A white wall in the light of a red lamp looks red too.",
            because: "High clouds stay white longer than low ones, though they are made alike. Their light crosses less of the dense air near the ground.",
          };
        },
        (r) => {
          const [smoke, wind] = r.pick([["Above a chimney fine smoke looks bluish. A hundred meters on", "drifts with the damp wind"], ["Near a small grass fire the thin smoke looks bluish. Farther on", "drifts over a cold lake"], ["Right behind an old truck the haze looks bluish. In the cold damp air", "spreads and lingers"]] as const);
          return {
            question: `${smoke}, where it ${wind}, it looks white. What has happened to its grains?`,
            right: ["Water has gathered on them, and they have grown as large as a wave of light or larger", "Tiny grains favor blue. Large ones turn all colors aside alike."],
            wrong: [["Many more grains have joined them, and so much blue looks white", "More grains of the same size make a stronger blue, not a white. The size has changed, not the number.", "lamps-just-add"], ["A blue substance in them has burned away or washed out", "There never was one. The blue came from the small size of the grains.", "colored-things"]],
            solution: ["Bluish light from the side is the mark of grains much smaller than a wave.", "White means that all colors are turned aside alike, and that takes grains about as large as a wave or larger.", "In damp air water settles on the grains, so they grow."],
            sense: "Clouds begin in the same way: each drop grows on a tiny grain of dust or salt.",
            because: "Watch it from the other side, against the Sun: the bluish smoke colors the Sun brown, and the white one only dims it. So it no longer sorts the colors.",
          };
        },
        (r) => {
          const peak = r.pick(["100 km", "120 km", "150 km"]);
          return {
            question: `On a very clear day a dark forest far away looks blue. A snowy peak ${peak} away, lit by the Sun, looks slightly yellow. Why not blue as well?`,
            right: ["The snow sends its own bright light, and on the way that loses blue", "With the dark forest you see hardly anything but the lit air. With the bright snow you mostly see light that has come straight through."],
            wrong: [["The air above snow is yellowish, and the air above a forest is bluish", "It is the same clean air. What differs is what stands behind it: something bright or something dark.", "colored-things"], ["On so long a way the air turns yellow light aside more than blue", "Shorter waves are always turned aside more, on a short way and on a long one.", "wave-or-frequency"]],
            solution: ["From each of them two lights reach you: its own, which has come through the air, and the light of the lit air in front.", "The forest is dark, so the blue light of the air wins.", "The snow is very bright. Its light has lost some blue on the way, and it outshines the air. So the peak looks slightly yellow."],
            sense: "It is the sky and the sunset at once, side by side.",
            because: "When a cloud puts the peak in the shade, its own light goes down, and then it looks bluish like the forest. So it depends on how bright the thing behind the air is.",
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
      idea: "where-it-goes", level: 1, options: [{ mistake: "along-the-shake", work: ["It moves up and down, so its light goes up and down, and nothing comes to the side."] }, { mistake: "runs-out", work: ["Far enough away, all the light is used up."] }, null],
      solution: ["Only the motion that looks sideways from your place sends you light.", "From the side, level with the charge, you see all of the up and down motion. That is the brightest place.", "From straight above or below, the charge only comes nearer and goes away again. Nothing of that is sideways: sin 0° is 0.", "Going far away makes the light weaker on each square meter, but never zero."],
      sense: "This is why a radio goes silent when an airplane flies right over the mast of the station.",
    },
    // Two charges swing over the same distance. Charge A has twice the frequency of charge B.
    tl2stm: {
      idea: "shaking-shines", level: 1,
      typed: [
        { value: 4, why: "4 is the factor for the acceleration, and for the field. The light goes as the square of that.", mistake: "wrong-power", work: ["2 × 2 = 4"] },
        { value: 2, why: "You let the light grow evenly with the frequency. But a faster swing needs more speed, and it also has less time to turn around.", mistake: "grows-evenly", work: ["Twice the frequency, twice the light"] },
        { value: 8, why: "That is 2 × 4, or three factors of 2. The fourth power has four of them.", mistake: "wrong-power", work: ["2 × 2 × 2 = 8"] },
      ],
      solution: ["A swings twice as often over the same distance, so it moves twice as fast.", "It also has to turn this speed around in half the time. So its acceleration is 2 × 2 = 4 times as large.", "The field follows the acceleration, and the energy goes as the square of the field.", "4 × 4 = 16 times as much light."],
      sense: "It is the same rule that makes the sky blue. Blue has about 1.5 times the frequency of red, and 1.5 to the fourth power is about 5.",
    },
    // For those who went deeper: a short rod on a car
    "9625o9": {
      idea: "shaking-shines", level: 3,
      typed: [
        { value: 8, why: "A tenth of the length gives a tenth of the field. But resistance belongs to power, and that goes as the square of the field.", mistake: "field-for-brightness", work: ["80/10 = 8 ohms"] },
        { value: 0.01, why: "A hundredth is the share. The question asks for the ohms: a hundredth of 80.", mistake: "next-door", work: ["0.1 × 0.1 = 0.01"] },
        { value: 8000, why: "Turned over. A shorter rod sends out less, so it acts like a smaller resistor, not like a larger one.", mistake: "upside-down", work: ["80 × 100 = 8,000 ohms"] },
      ],
      solution: ["At the same current the field goes as current times length. A tenth of the length gives a tenth of the field.", "The power goes as the square of the field: 0.1 × 0.1 = 0.01.", "The power is ½ I₀² R, and the current is the same. So R has fallen to a hundredth as well.", "80/100 = 0.8 ohms."],
      sense: "It has to be much less than the 80 ohms of the long rod. The metal itself may have more resistance than that, and so short rods waste much of the power as heat.",
    },
    // An atom shines for about 16 billionths of a second.
    "1xmcl1x": {
      idea: "atom-fades", level: 1,
      typed: [
        { value: 53.3, why: "You divided by 0.3. But in each billionth of a second light goes less than a meter, so the number of meters must be smaller than 16.", mistake: "upside-down", work: ["16/0.3 = 53.3"] },
        { value: 4.8e9, why: "You took the 3 × 10⁸ m of a whole second, but left the time in billionths.", mistake: "lost-units", work: ["3 × 10⁸ × 16 = 4.8 × 10⁹"] },
        { value: 0.3, why: "That is how far light gets in one billionth of a second. The atom shines for 16 of them.", mistake: "next-door", work: ["1 × 0.3 = 0.3 m"] },
      ],
      solution: ["Follow the front of the light. It leaves the atom first and runs on while the atom still shines.", "In each billionth of a second it gets 0.3 m farther.", "When the atom stops, the front is 16 × 0.3 = 4.8 m away. The waves fill the whole way in between."],
      sense: "With waves of 600 nm there are 8 million crests in it.",
    },
    // Take 100 equal atoms. Someone makes them all shine in step toward you.
    kdftzt: {
      idea: "crowd-or-choir", level: 2, options: [{ mistake: "lamps-just-add", work: ["100 atoms before, 100 atoms now"] }, null, { mistake: "next-door", work: ["100² = 10,000, compared with one atom"] }],
      solution: ["At random the brightnesses add: 100 atoms give 100 times one atom.", "In step the waves add first. 100 waves of height 1 make one of height 100, and squared that is 10,000 times one atom.", "The question compares these two: 10,000/100 = 100 times as bright."],
      sense: "In other directions the waves are out of step and it is darker, so no energy comes from nothing.",
    },
    // Imagine that you could stop every molecule of the air and set them all out in perfectly even rows
    jpvj7r: {
      idea: "order-and-chance", level: 2, options: [{ mistake: "always-in-step", work: ["In order, they all help each other, in every direction."] }, null, { mistake: "lamps-just-add", work: ["The same number of molecules, the same light"] }],
      solution: ["Light goes to the side only from what has no partner half a wave farther on.", "In real air chance makes some places fuller than others. The surplus has no partner, and that is the light of the sky.", "In perfectly even rows, much closer than a wave, every molecule has its partner. To the side everything cancels.", "So the blue nearly vanishes, and the beam goes straight on, as in a clear crystal."],
      sense: "A block of clear ice holds far more molecules than the same volume of air, and you can look right through it.",
    },
    // Before we put it together: a friend says that air is simply a blue gas, like very thin blue ink.
    "1pzl7hj": {
      idea: "colors-of-the-sky", level: 2, options: [{ mistake: "next-door", work: ["This is so with thin ink, too."] }, { mistake: "next-door", work: ["This speaks against the mirror of the sea, not against ink."] }, null],
      solution: ["Take the ink seriously. It lets blue through and swallows the rest. Then more of it must make the light bluer.", "The light of the setting Sun has crossed the most air of all. If air were ink, that Sun would be the bluest.", "It is red. So the air does not let blue pass best. It turns blue aside, out of the beam.", "The other two facts would be the same for ink and for scattering, so they cannot decide."],
      sense: "A good test is a fact that would have to be different if the story were true.",
    },
    // A red wave is 1.6 times as long as a blue one, so blue has 1.6 times the frequency.
    c9g2mx: {
      idea: "blue-over-red", level: 1,
      typed: [
        { value: 2.56, why: "That is 1.6 squared, the factor for the acceleration. The light goes as the square of that.", mistake: "wrong-power", work: ["1.6 × 1.6 = 2.56"] },
        { value: 1.6, why: "You let the scattering grow evenly with the frequency. It goes as the fourth power.", mistake: "grows-evenly", work: ["1.6 times the frequency, 1.6 times the light"] },
        { value: 4.096, why: "There is one factor of 1.6 too few. The fourth power has four of them.", mistake: "wrong-power", work: ["1.6 × 1.6 × 1.6 = 4.1"] },
        { value: 0.153, why: "Turned over. Blue has the higher frequency, so it is scattered more, not less.", mistake: "wave-or-frequency", work: ["1/6.55 = 0.153"] },
      ],
      solution: ["In air visible light is far below the natural rhythm of the electrons, so scattering goes as the fourth power of the frequency.", "Blue has 1.6 times the frequency of red.", "1.6² = 2.56, and 2.56² = 6.55."],
      sense: "So the light of the sky is mostly from the blue end. That is what you see.",
    },
    // Air at the ground has 2.5 × 10²⁵ molecules in each cubic meter.
    "1s81b4p": {
      idea: "how-far", level: 2,
      typed: [
        { value: 40000, why: "Right in meters. The question asks for kilometers.", mistake: "lost-units", work: ["1/(2.5 × 10⁻⁵) = 40,000 m"] },
        { value: 2.5e-5, why: "That is the share of the light that is hit in each meter. The distance is one divided by it.", mistake: "next-door", work: ["2.5 × 10²⁵ × 1.0 × 10⁻³⁰ = 2.5 × 10⁻⁵"] },
        { value: 2.5e55, why: "You divided N by σ. But a larger target must make the distance shorter, so both belong below the line.", mistake: "upside-down", work: ["2.5 × 10²⁵/(1.0 × 10⁻³⁰) = 2.5 × 10⁵⁵"] },
      ],
      solution: ["Look into a tube of air with an opening of one square meter. One meter of it holds 2.5 × 10²⁵ molecules.", "Their targets together cover 2.5 × 10²⁵ × 1.0 × 10⁻³⁰ = 2.5 × 10⁻⁵ of the opening.", "The typical distance is the length at which they would cover all of it: 1/(2.5 × 10⁻⁵) = 40,000 m.", "That is 40 km."],
      sense: "On clear days you can see mountains 100 km away. Between you and them there are more than two of these distances, and so they look pale and blue.",
    },
    // Violet is scattered even more than blue. Why doesn't the sky look violet?
    "1txf56b": {
      idea: "colors-of-the-sky", level: 2, options: [{ mistake: "trusted-the-eye", work: ["Nobody sees violet, so there is none."] }, { mistake: "colored-things", work: ["Something must have taken the violet away."] }, null],
      solution: ["Two things decide what you see: how much of each color arrives, and how well the eye sees it.", "The Sun sends less violet than blue. And on its way down through the air more of the violet is turned aside again, some of it back into space. So less arrives than the fourth power alone would say.", "The eye is much weaker for violet than for blue, and it makes one color out of the whole mix.", "All colors with most from the blue end look pale blue to us."],
      sense: "A bee, whose eyes see ultraviolet, would give the sky another color.",
    },
    // Water vapor gathers into tiny clumps of 1,000 molecules
    "1ulm1jr": {
      idea: "crowd-or-choir", level: 2,
      typed: [
        { value: 1000000, why: "That compares one clump with one single molecule. But the clump has used up 1,000 molecules, and spread out they gave 1,000 units already.", mistake: "next-door", work: ["1,000 × 1,000 = 1,000,000"] },
        { value: 1, why: "The number of molecules is the same. But in a clump they are shaken in step, so their waves add before they are squared.", mistake: "lamps-just-add", work: ["The same water, the same light"] },
        { value: 31.6, why: "The root is what chance leaves over. In a clump nothing is left to chance.", mistake: "wrong-power", work: ["√1,000 = 31.6"] },
      ],
      solution: ["Follow the 1,000 molecules of one clump.", "Spread out by chance they gave 1,000 units of light, one each.", "In the clump they are all shaken in step. The waves add to a height of 1,000, and squared that is 1,000,000 units.", "1,000,000/1,000 = 1,000 times as much."],
      sense: "No water has been added. That is why clear, damp air can turn into bright haze within minutes.",
    },
    // Clouds are made of water, and water is clear. Why are clouds white?
    "113chjx": {
      idea: "colors-of-the-sky", level: 1, options: [null, { mistake: "colored-things", work: ["Something white has to make the white."] }, { mistake: "colored-things", work: ["The white must come from something white."] }],
      solution: ["Water drops turn light aside, though water itself is clear.", "Clumps much smaller than a wave turn blue aside most. But a cloud drop is about 10,000 nm across, some 20 waves of green light.", "At that size front and back are out of step for every color, and all are turned aside about equally.", "White light comes in, and white light goes out."],
      sense: "The same clouds turn pink at sunset, because then the light that reaches them has no blue any more.",
    },
  },
};
