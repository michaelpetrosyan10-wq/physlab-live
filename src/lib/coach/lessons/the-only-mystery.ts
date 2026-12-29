/** The coach for "The two-hole puzzle": arrows and their squares, stripes, traces, what knowing costs, and notes written beforehand. */
import { area, type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, ELECTRON, many, num, PEOPLE, plus, round } from "../write";
import type { Random } from "../random";

const mistakes: Mistake[] = [
  {
    id: "one-or-other", habit: "everyday", name: "Sorted them by the hole they used",
    thinking: "Everything you have ever seen go through a wall with two doors took one of them. If you do not know which, that is only your not knowing. So it seems safe to say of each electron: it was hole 1 or it was hole 2.",
    why: [
      "Test the sentence with counts. If every electron belongs to one hole, a second hole can only bring more of them. At a dark stripe 50 a minute arrive with one hole open, and none with both. Nobody was sent away at the door.",
      "For marbles the sentence is harmless, because the counts do add. For electrons that leave no trace of the way, whoever starts from it gets a plain hill, and the screen shows stripes.",
    ],
    fix: "Ask first whether anything records the way. If something does, sort them by holes. If nothing does, do not sort them at all: add an arrow for each way.",
    always: "No trace, no sorting. Then only the arrows add.",
  },
  {
    id: "squared-first", habit: "adding", name: "Added the counts",
    thinking: "Each hole alone gives a number, and the numbers were given, so you added them. That is how it goes with marbles, with visitors at two doors and with two lamps in a room.",
    why: [
      "Put on headphones that cancel noise. They add a second sound to the first one, and it gets quieter. If loudness itself were added, that could never happen. What adds is the push of the air at each moment, and pushes can point against each other.",
      "In numbers: arrows of 4 and 3 stand for the counts 16 and 9. Against each other they leave 1, and 1² is 1. The sum of the counts would be 25.",
    ],
    fix: "Take the root of each count to get the arrow. Add the arrows with their directions. Then square, once, at the end.",
    always: "Root, add with direction, square. The square comes last.",
  },
  {
    id: "arrow-or-square", habit: "names", name: "Mixed up the arrow and its square",
    thinking: "There are two numbers for each way, the length of the arrow and the count or chance. Both are just numbers on paper, and nothing about them says which is which.",
    why: [
      "A wave twice as high shakes a boat with four times the energy. So height and energy are not the same number, and twice the one is not twice the other.",
      "A test: a chance can never be above 1 or below 0. An arrow can point anywhere, and its parts may be negative. If your number points or has a minus, it is an arrow. If it can be counted, it is a square.",
    ],
    fix: "Write φ beside every arrow and P beside every chance or count. From φ to P you square the length, from P to φ you take the root.",
    always: "Counted things are squares. Arrows are their roots.",
  },
  {
    id: "lost-lag", habit: "direction", name: "Lost the direction of an arrow",
    thinking: "You took the right lengths, and then put the two arrows together as if they pointed another way than they do. On paper a 3 looks the same whether it helps or works against.",
    why: [
      "Two people push a swing with the same strength. If both push at the same moment, it goes high. If one always pushes half a swing too late, it stands still. The pushes are the same size in both cases. Only the timing differs.",
      "For the arrows the timing is the length of the way. Half a wave more turns the arrow around, a whole wave more brings it back.",
    ],
    fix: "Turn the difference of the ways into an angle first: one whole wavelength is 360°. Draw the second arrow with this angle, tip to tail.",
    always: "First the angle: one wave more is one full turn.",
  },
  {
    id: "needs-a-reader", habit: "cause", name: "Thought that someone must look",
    thinking: "Words like \"watch\" and \"observe\" sound as if a person had to be there. So it seems that a mark which nobody reads cannot do anything to the electrons.",
    why: [
      "Lock the laboratory with the lamp on and go home. A camera photographs the screen. The next morning the film shows no stripes, although no one was there to see a single flash.",
      "What counts is the world at the end. If an atom sits in another place after way 1 than after way 2, these are two different ends. The atom does not know whether anyone will ever check it.",
    ],
    fix: "Forget the people. Go through the world, down to the last atom, and ask whether way 1 and way 2 leave it in the same state.",
    always: "Not \"who looks?\" but \"is anything different?\"",
  },
  {
    id: "any-change-counts", habit: "limits", name: "Took every mark for a trace of the way",
    thinking: "Lamps and marks destroy the stripes, that much is clear. So every blink, every hit and every change near the electron seems to be dangerous for them.",
    why: [
      "Think of a doorman who counts everyone who enters the building and does not see which staircase they take. His list is long, and it tells you nothing about the stairs.",
      "The same with a lamp at the source, or with a mark that is equal for both holes. The world does change, but in the same way for both. So there is still only one end, and the arrows add.",
    ],
    fix: "Compare the two ends with each other, not with the world before. Only a difference between way 1 and way 2 counts.",
    always: "Does the mark tell the ways apart? If not, it does no harm.",
  },
  {
    id: "jelly-or-crowd", habit: "picture", name: "Explained it with jelly or with a crowd",
    thinking: "Waves that we know are either something spread out, like water, or many things moving together, like a crowd in a stadium. So the electron should be one or the other.",
    why: [
      "If the electron were spread out like jelly, two detectors side by side would sometimes each get a piece. In all these years not one has done so. It is always a whole electron, at one place.",
      "If it were a crowd, single electrons would make no stripes. Send one every minute, so that each is alone in the machine. After some thousands the stripes are there as always.",
    ],
    fix: "Keep two things apart. What lands is whole. What spreads and adds like a wave is the amplitude, the number from which one gets the chance.",
    always: "It lands whole. Only the chance is wavy.",
  },
  {
    id: "better-tools", habit: "everyday", name: "Waited for a better tool",
    thinking: "Many things that were once impossible to measure are easy today. So it is natural to believe that this limit, too, will fall when the instruments get better.",
    why: [
      "The limit does not come from bad instruments. Light that is gentle enough has long waves, and long waves give a coarse picture. The same number λ stands in both. No factory can build a light in which it is large and small at once.",
      "And if someone could get around it, the rules would contradict each other: stripes and the hole at the same time. For a hundred years people have tried very hard to do that, and not one of them has succeeded.",
    ],
    fix: "Ask which number stands on both sides of the bargain. If one number decides both, no tool can win on both sides.",
    always: "Is it the tool, or is it the rule? Look for the number that is in both.",
  },
  {
    id: "dim-is-gentle", habit: "everyday", name: "Thought a dim lamp touches softly",
    thinking: "When you turn a lamp down, everything gets softer to the eye. So a dim lamp should also push more softly and disturb every electron only a little.",
    why: [
      "Turn down a hailstorm. There are two ways: fewer stones, or smaller ones. Light of one color can only do the first. Each photon stays as large as it was, and there are fewer of them.",
      "So with a dim lamp an electron is hit by a whole photon or by none. The ones that were hit make plain hills, the others make perfect stripes. Nobody is hit a little.",
    ],
    fix: "Dim means fewer photons. Softer photons need a longer wavelength. Keep the two apart.",
    always: "Dimmer is fewer, redder is softer.",
  },
  {
    id: "big-is-exempt", habit: "limits", name: "Let big things off",
    thinking: "Quantum mechanics is called the theory of the very small, and nobody has ever seen a door or a plate behave oddly. So it seems to have no say about large things.",
    why: [
      "Molecules of two thousand atoms have made stripes, and nobody has found a size at which it stops. The effect only gets too fine to see. For a speck of dust a million billion stripes fit under one detector.",
      "And large things may not be exempt. If the plate with the holes were free of the rule, its kick would give the hole away while the stripes stayed. The rules for the electron need the plate to obey them too.",
    ],
    fix: "Use the same rules for everything, and work out how large the effect is. For large things it comes out too small to notice.",
    always: "Same rules for all sizes. Work out how small it gets.",
  },
  {
    id: "note-in-pocket", habit: "cause", name: "Believed in a note written beforehand",
    thinking: "Whatever comes out in daily life was settled beforehand by something. Two gloves are sent off in two boxes: open one, and you know at once what is in the other, for it was settled when they were packed. So electrons and photons, too, should carry along how it will end.",
    why: [
      "Gloves are asked only one question. Ask the photons one of three, drawn by lot while they fly. Then the note must hold three answers of only two kinds, yes or no. Two of them are always alike, whoever wrote the note.",
      "So when the two sides are asked different questions, they must agree at least 1 time in 3. Nature agrees 1 time in 4. No glove, note or gear can do that.",
    ],
    fix: "Write down a few notes yourself and count how often they agree. Compare with the count that is measured.",
    always: "Three questions, two kinds of answer: a note must agree a third of the time.",
  },
  {
    id: "one-place-only", habit: "part", name: "Looked at one part only",
    thinking: "One thing stands out here, such as the brightest stripe or the first of several pieces. You worked with it, and the rest is easy to miss because it is quiet: the dark stripes, the second kick, the other answers.",
    why: [
      "Rake a flat bed of sand into ridges and furrows. A ridge can be twice as high as the bed was. That does not mean that there is more sand. It came out of the furrows beside it.",
      "The same with the stripes. Where four times as many land, others are missing next to it, and both belong to the account.",
    ],
    fix: "Ask what the question covers: one spot or the whole screen, one piece or all of them. Then list everything that belongs to it.",
    always: "One spot or all of it? List every part before you count.",
  },
  {
    id: "other-way-around", habit: "scaling", name: "Let it go with the wrong power",
    thinking: "You knew that the two things hang together. But more of the one gives less of the other here, or it goes with a square or a root, and at first thought everything seems to grow together evenly.",
    why: [
      "Hold two fingers close together in front of a lamp and spread them. It is the narrow gap that spreads the light most. In the same way, holes that are closer together make wider stripes.",
      "Or take the push on the electrons. Four times the voltage gives twice the speed, so half the wavelength. Not a quarter, and not four times.",
    ],
    fix: "Write the formula and mark each letter: above the line or below, plain, squared or under a root. Then change only that one.",
    always: "Above the line or below it? Square or root? Then change it.",
  },
  {
    id: "lost-power", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "Nanometers, micrometers and meters meet in one line here, and the numbers have long tails of zeros. The method can be right all the way, and one step between units spoils the size.",
    why: [
      "A nanometer is to a meter as a marble is to the whole Earth. A slip between nano and micro is a factor of 1,000, as between a step and a kilometer.",
      "A test of the size helps. In real experiments the stripes are about as wide as a hair, 50 micrometers, or some ten times finer. If you get kilometers, or less than an atom, look at the powers.",
    ],
    fix: "Turn everything into meters first, with powers of ten. Divide lengths by lengths early, for then the units drop out.",
    always: "All in meters first. Compare the result with a hair.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers and put them together the wrong way around. With several letters above and below a line this happens to everybody.",
    why: [
      "Push one number to an extreme. If the screen is moved very far away, the stripes must get wide. If your formula makes them narrow, the L stands on the wrong side.",
      "Units help as well. A wavelength times a distance divided by a distance is a length. If you get one over a length, the fraction is turned over.",
    ],
    fix: "Say it in words first: more of this, more or less of that? Then look whether your formula says the same.",
    always: "Make one number huge and see whether the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped at another number",
    thinking: "What you found belongs to this problem, and it took some work to get there. But it is a number on the way, or it answers the question next door.",
    why: [
      "The angle between two stripes is a true and useful number. But it is not yet a distance on the screen. That takes one more step, times L.",
      "It is like asking for the price of the whole basket and being told the price of one apple. Right, and still not the answer.",
    ],
    fix: "Say what your number is, in words and with its unit. Then hold it against the last sentence of the question.",
    always: "Name your number, then read the last sentence again.",
  },
];

/** One wrong number, and what was done to get it. */
const miss = (value: number, why: string, mistake: string, ...work: string[]) => ({ value, why, mistake, ...(work.length > 0 && { work }) });
/** Gives numbers their unit, for questions with choices. */
const as = (unit: string, digits = 3) => (w: ReturnType<typeof miss>) => ({ ...w, text: `${num(w.value, digits)} ${unit}` });
/** A number in brackets when it is written as a power of ten, so that one can divide by it. */
const below = (n: number, digits = 3) => (num(n, digits).includes("×") ? `(${num(n, digits)})` : num(n, digits));
type Cases = Record<Level, (Case | ((r: Random) => Case))[]>;
const PLANCK_H = 6.6e-34;

/**
 * What a detector really gets from several waves: let all the arrows turn like clock hands, add their heights at each moment, square, and take
 * the average over one turn. One wave of height a gives a²/2 in this way, so the result is doubled.
 */
const shaken = (arrows: readonly (readonly [length: number, degrees: number])[]) =>
  (2 * area((t) => arrows.reduce((sum, [a, lag]) => sum + a * Math.cos(t + (lag * Math.PI) / 180), 0) ** 2, 0, 2 * Math.PI, 720)) / (2 * Math.PI);
/** How far to the side the ways from the two holes differ by `extra`, found with Pythagoras for both of them. */
const sideways = (extra: number, L: number, d: number) =>
  solve((x) => (2 * x * d) / (Math.hypot(L, x + d / 2) + Math.hypot(L, x - d / 2)) - extra, 0, 3 * ((extra * L) / d));

const LAGS = [["a sixth", 60, 0.5], ["a quarter", 90, 0], ["a third", 120, -0.5]] as const;
/** What arrives, how it is counted, and how one of the ways is opened alone. */
const ARRIVALS = [
  ["electrons", "a second", "hole 1", "hole 2"], ["neutrons", "a minute", "slit 1", "slit 2"], ["cold atoms", "a second", "slit 1", "slit 2"], ["photons", "a second", "hole 1", "hole 2"], ["molecules", "a minute", "slit 1", "slit 2"],
] as const;
const PARTS = [[0.3, 0.4], [0.4, 0.3], [0.6, 0.2], [0.5, 0.1], [0.1, 0.7], [0.2, 0.4], [0.1, 0.3], [0.6, 0.6], [0.8, 0.3], [0.2, 0.2], [0.5, 0.6], [0.7, 0.4]] as const;
/** 0.3 − 0.4 i */
const complex = (a: number, b: number) => `${num(a)} ${b < 0 ? "−" : "+"} ${num(Math.abs(b))} i`;

const arrowsThenSquare: Idea = {
  id: "arrows-then-square", name: "Add the arrows, then square",
  spot: "Two or more ways lead to one place, and nothing records the way. You know what each gives alone, or its amplitude, and are asked what they give together.",
  teach: [
    "Headphones that cancel noise listen to the roar of an airplane and play the same roar once more, turned upside down. Two sounds, and it gets quiet. So loudness does not add up. What adds is the push of the air at each moment, and one push can be the opposite of the other.",
    "Write each push as an arrow. Say the one is 4 long and the other 3. If they point the same way they make 7, and if they point opposite ways they make 1. Loudness goes with the square: 49 or 1. Alone they gave 16 and 9. The sum of these two, 25, never shows up at such places.",
    "For electrons it is the same arithmetic with counts. Take the root of a count to get the arrow, add the arrows with their directions, square the result. For a direction in between, use a₁² + a₂² + 2 a₁ a₂ cos δ, where δ is the angle between them.",
    "An arrow may also be written as 3 + 4 i: go 3 to the right and 4 up. Its length is √(3² + 4²) = 5. To add two such numbers, add the parts across and the parts up, each by itself.",
  ],
  see: {
    demo: { plot: "arrows" },
    guess: "Make the second path half as strong, 0.5, against 1 for the first. What are the largest and the smallest chance then? Guess whether the dark places are still completely dark. Then read off the line for paths that can be told apart.",
    saw: "It swings between 2.25 and 0.25, which are (1 + 0.5)² and (1 − 0.5)². Full darkness needs two arrows of the same length. If the paths can be told apart, it is 1.25 everywhere, 1² + 0.5², just halfway between the two.",
  },
  plan: [
    "Does anything record the way? If it does, add the counts and stop.",
    "Get the arrows: the root of each count.",
    "Find the angle between them. One wavelength more is 360°.",
    "Add them with this angle, or part by part if they are written with i.",
    "Square the length. Compare with the plain sum of the counts.",
  ],
  say: {
    ask: "I open a second hole and fewer electrons arrive at this spot. How do you calculate such a thing?",
    points: ["Each way has an arrow, whose square is the count", "The arrows add, not the counts", "If they point against each other, the sum is short", "The square of a short sum is small, smaller than what one hole gives alone"],
    model: "Each hole has an arrow, and its length is the root of the count that this hole gives alone. With both open I put the arrows tip to tail. If one way is half a wavelength longer, its arrow points the opposite way, so it takes away from the first one instead of adding. What is left is short, and its square is small. So 16 and 9 can make 1. Only when something records the way do I add 16 and 9 themselves.",
  },
  step: "An arrow for each hole",
  before: { lesson: "interference", what: "how two waves of any size and timing add up" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.6)) {
        const a = r.int(2, 12), b = r.not(1, 10, [a]), same = r.chance(0.5), N1 = a * a, N2 = b * b, value = same ? (a + b) ** 2 : (a - b) ** 2, water = r.chance(0.35), [what, per, one, two] = r.pick(ARRIVALS);
        const [boat, wall] = r.pick([["A boat", "gap"], ["A buoy", "gap"], ["A floating bottle", "opening"]] as const), unit = water ? "" : per;
        return {
          question: water ? `${boat} lies behind a harbor wall. Waves through ${wall} 1 alone reach it with an intensity of ${N1}, waves through ${wall} 2 alone with ${N2}. Now both are open, and at this place the two waves arrive exactly ${same ? "in step" : "out of step"}. What is the intensity?` : `With only ${one} open, ${N1} ${what} ${per} arrive at a certain spot. With only ${two} open it is ${N2}. Nothing records the way, and at this spot the two arrows point ${same ? "the same way" : "opposite ways"}. How many ${per} arrive with both open?`,
          right: { value, why: `The arrows are √${N1} = ${a} and √${N2} = ${b}. ${same ? `Together ${a} + ${b} = ${a + b}` : `Against each other they leave ${Math.abs(a - b)}`}, and ${same ? a + b : Math.abs(a - b)}² = ${value}.` },
          wrong: [
            miss(N1 + N2, water ? "Intensities do not add when two waves meet. The heights do." : "That would be right for marbles, or if something recorded the way. Here the arrows add, and then comes the square.", "squared-first", `${N1} + ${N2} = ${N1 + N2}`),
            miss(same ? (a - b) ** 2 : (a + b) ** 2, same ? "That is for arrows that point against each other. Here they point the same way." : "That is for arrows that point the same way. Here they work against each other.", "lost-lag", `(${a} ${same ? "−" : "+"} ${b})² = ${same ? (a - b) ** 2 : (a + b) ** 2}`),
            miss(same ? a + b : Math.abs(a - b), "That is the length of the whole arrow. The square is still missing.", "arrow-or-square", `√${N1} ${same ? "+" : "−"} √${N2} = ${num(same ? a + b : a - b)}`),
            miss(Math.abs(N1 - N2), water ? "You took the difference of the two intensities. It is the heights that work against each other, and they are the roots." : "You took the difference of the two counts. It is the arrows that work against each other, and their lengths are the roots.", "arrow-or-square", `${Math.max(N1, N2)} − ${Math.min(N1, N2)} = ${Math.abs(N1 - N2)}`),
          ],
          typed: { unit, hint: water ? "Intensity is the square of the height. Find the two heights first." : "The counts are squares. Find the two arrows first." },
          solution: [`${water ? "Intensities" : "Counts"} are squares, so take the roots: √${N1} = ${a} and √${N2} = ${b}.`, same ? `They point the same way, so they add: ${a} + ${b} = ${a + b}.` : `They point opposite ways, so the short one takes away from the long one: ${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}.`, `Now square: ${same ? a + b : Math.abs(a - b)}² = ${value}.`],
          sense: same ? `More than ${N1} + ${N2} = ${N1 + N2}. What is too much here is missing at other places.` : `Less than ${Math.max(N1, N2)}, which one of them gives alone. More ways, and fewer arrive.`,
          proof: () => shaken([[a, 0], [b, same ? 0 : 180]]),
        };
      }
      const [x, y0] = r.pick(PARTS), y = y0 * r.sign(), P = x * x + y * y, many_ = r.pick([100, 200, 500, 1000, 2000]), value = many_ * P, [what] = r.pick(ARRIVALS);
      if (!Number.isInteger(round(value, 8))) return null;
      return {
        question: `The amplitude for one of the ${what} to land in a certain detector is φ = ${complex(x, y)}. If ${num(many_)} of them are sent, about how many land there?`,
        right: { value: round(value, 8), why: `The square of the length is ${num(x)}² + ${num(Math.abs(y))}² = ${num(P)}. That share of ${num(many_)} is ${num(value)}.` },
        wrong: [
          miss(many_ * Math.sqrt(P), "That is the length of the arrow. The chance is its square.", "arrow-or-square", `√${num(P)} = ${num(Math.sqrt(P))}`, `${num(Math.sqrt(P))} × ${num(many_)} = ${num(many_ * Math.sqrt(P))}`),
          miss(many_ * (x + Math.abs(y)) ** 2, "The two parts stand at a right angle. They go together by Pythagoras, and not by plain adding.", "lost-lag", `(${num(x)} + ${num(Math.abs(y))})² = ${num((x + Math.abs(y)) ** 2)}`),
          miss(many_ * Math.abs(x * x - y * y), "You multiplied φ by itself, and i × i made a minus. But it is the length of the arrow that is squared.", "arrow-or-square", `${num(x)}² − ${num(Math.abs(y))}² = ${num(x * x - y * y)}`),
          miss(many_ * x, "That is only the part across. The part up belongs to the arrow too.", "one-place-only", `${num(x)} × ${num(many_)} = ${num(many_ * x)}`),
        ],
        typed: { unit: what, hint: "The chance is the square of the length of the arrow. The parts across and up make a right angle." },
        solution: [`φ = ${complex(x, y)} is an arrow: ${num(x)} across and ${num(Math.abs(y))} ${y > 0 ? "up" : "down"}.`, `By Pythagoras the square of its length is ${num(x * x)} + ${num(y * y)} = ${num(P)}. That is the chance.`, `Of ${num(many_)} that makes about ${num(P)} × ${num(many_)} = ${num(value)}.`],
        sense: "A real count scatters a little around this number, as with coins.",
        proof: () => many_ * shaken([[x, 0], [Math.abs(y), y > 0 ? 90 : 270]]),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2), [what, per, one, two] = r.pick(ARRIVALS);
      if (kind === 0) {
        const [part, lag, cos] = r.pick(LAGS), a = r.int(2, 12), b = r.int(2, 12), N1 = a * a, N2 = b * b, value = N1 + N2 + 2 * a * b * cos;
        return {
          question: `With only ${one} open, ${N1} ${what} ${per} arrive at a certain spot, and with only ${two} open ${N2}. The way through ${two} is ${part} of a wavelength longer, and nothing records the way. How many ${per} arrive with both open?`,
          right: { value, why: `The arrows are ${a} and ${b}, at an angle of ${lag}°. ${N1} + ${N2} + 2 × ${a} × ${b} × ${cos < 0 ? "(−0.5)" : cos} = ${num(value)}.` },
          wrong: [
            miss(N1 + N2, "The counts add only if something records the way, or if the arrows stand at a right angle.", "squared-first", `${N1} + ${N2} = ${N1 + N2}`),
            miss(N1 + N2 - 2 * a * b * cos, `The extra piece has the wrong sign. At ${lag}° the cosine is ${cos < 0 ? "below" : "above"} zero.`, "lost-lag", `${N1} + ${N2} ${plus(-2 * a * b * cos)} = ${num(N1 + N2 - 2 * a * b * cos)}`),
            miss((a + b) ** 2, `That would be arrows that point exactly the same way. One of them has turned by ${lag}°.`, "lost-lag", `(${a} + ${b})² = ${(a + b) ** 2}`),
            miss((a - b) ** 2, "That would be half a wavelength more, and the arrows straight against each other.", "lost-lag", `(${a} − ${b})² = ${(a - b) ** 2}`),
          ].filter((w) => w.value > 0),
          typed: { unit: per, hint: `One wavelength is a full turn. How many degrees is ${part} of it? Then a₁² + a₂² + 2 a₁ a₂ cos δ.` },
          solution: [`The arrows: √${N1} = ${a} and √${N2} = ${b}.`, `One wavelength more is a full turn, 360°. So ${part} of it turns the second arrow by ${lag}°, and cos ${lag}° = ${num(cos)}.`, `a₁² + a₂² + 2 a₁ a₂ cos δ = ${N1} + ${N2} + 2 × ${a} × ${b} × ${cos < 0 ? "(−0.5)" : cos}.`, `That is ${N1 + N2} ${plus(2 * a * b * cos)} = ${num(value)}.`],
          sense: `It must lie between (${a} − ${b})² = ${(a - b) ** 2} and (${a} + ${b})² = ${(a + b) ** 2}, and it does.`,
          proof: () => shaken([[a, 0], [b, lag]]),
        };
      }
      if (kind === 1) {
        const [x1, y1, x2, y2] = [r.int(1, 6), r.not(-5, 5, [0]), r.not(-5, 5, [0]), r.not(-5, 5, [0])].map((n) => n / 10), X = x1 + x2, Y = y1 + y2, P = X * X + Y * Y, apart = x1 * x1 + y1 * y1 + x2 * x2 + y2 * y2;
        if (P > 1 || P < 0.01 || apart > 1) return null;
        const inside = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
        return {
          question: `One of the ${what} can reach a detector in two ways that nothing can tell apart. The amplitudes are φ₁ = ${complex(x1, y1)} and φ₂ = ${complex(x2, y2)}. What is the chance that it is found there, in percent?`,
          right: { value: 100 * P, why: `φ₁ + φ₂ = ${complex(X, Y)}, and the square of its length is ${num(X * X)} + ${num(Y * Y)} = ${num(P)}, so ${num(100 * P)}%.` },
          wrong: [
            miss(100 * apart, "You squared each way first and then added. That is right only if something tells the ways apart.", "squared-first", `${num(x1 * x1 + y1 * y1)} + ${num(x2 * x2 + y2 * y2)} = ${num(apart)}`),
            miss(100 * Math.sqrt(P), "That is the length of the whole arrow. The chance is its square.", "arrow-or-square", `√${num(P)} = ${num(Math.sqrt(P))}`),
            miss(100 * Math.min(1, (Math.hypot(x1, y1) + Math.hypot(x2, y2)) ** 2), "You added the two lengths. That would be right only if both arrows pointed the same way.", "lost-lag", `(${num(Math.hypot(x1, y1), 4)} + ${num(Math.hypot(x2, y2), 4)})² = ${num((Math.hypot(x1, y1) + Math.hypot(x2, y2)) ** 2)}`),
          ],
          typed: { unit: "%", hint: "Add the parts without i, and add the parts with i. Then the square of the length, by Pythagoras." },
          solution: [`Across: ${num(x1)} ${plus(x2)} = ${num(X)}. Up: ${num(y1)} ${plus(y2)} = ${num(Y)}.`, `So the whole arrow is ${num(X)} across and ${num(Y)} up.`, `The square of its length: ${inside(X)}² + ${inside(Y)}² = ${num(X * X)} + ${num(Y * Y)} = ${num(P)}.`, `The chance is ${num(100 * P)}%.`],
          sense: `If something told the ways apart, it would be ${num(100 * apart)}%. Here the arrows ${P > apart ? "help each other" : "work against each other"}.`,
          proof: () => 100 * shaken([[x1, 0], [y1, 90], [x2, 0], [y2, 90]]),
        };
      }
      const a = r.int(3, 12), b = r.not(1, 10, [a]), same = r.chance(0.6), both = same ? (a + b) ** 2 : (a - b) ** 2, N1 = a * a, value = b * b;
      if (!same && b > a) return null;
      return {
        question: `At a certain spot ${both} ${what} ${per} arrive with both holes open and nothing recording the way. It is ${same ? "the middle of a bright stripe" : "the middle of a dark stripe"}. With only hole 1 open it is ${N1}, and hole 1 is ${same && b > a ? "the weaker one" : "the stronger one"}. How many ${per} come with only hole 2 open?`,
        right: { value, why: `The whole arrow is √${both} = ${Math.abs(same ? a + b : a - b)}, that of hole 1 is √${N1} = ${a}. So hole 2 has ${b}, and ${b}² = ${value}.` },
        wrong: [
          miss(Math.abs(both - N1), "You took away the counts. The arrows add, so take the roots first.", "squared-first", `${Math.max(both, N1)} − ${Math.min(both, N1)} = ${Math.abs(both - N1)}`),
          miss(b, "That is the arrow of hole 2. The count is its square.", "arrow-or-square", `${same ? `${a + b} − ${a}` : `${a} − ${a - b}`} = ${b}`),
          miss(both / 2, "It is not shared equally. Hole 1 alone has been measured, and so hole 2 can be worked out.", "one-or-other", `${both} / 2 = ${num(both / 2)}`),
        ],
        typed: { unit: per, hint: `Work backward: the root of ${both} is the length of the whole arrow. Which piece of it belongs to hole 1?` },
        solution: [`The whole arrow has the length √${both} = ${Math.abs(same ? a + b : a - b)}. That of hole 1 is √${N1} = ${a}.`, same ? "In a bright stripe the two point the same way, so their lengths add." : "In a dark stripe they point against each other, so the short one is taken away from the long one.", `Hole 2 has ${same ? `${a + b} − ${a}` : `${a} − ${a - b}`} = ${b}.`, `Alone it brings ${b}² = ${value}.`],
        sense: `Test: (${a} ${same ? "+" : "−"} ${b})² = ${both}.`,
        proof: () => solve((q) => (same ? 1 : -1) * (shaken([[a, 0], [Math.sqrt(q), same ? 0 : 180]]) - both), 0, same ? 400 : a * a),
      };
    }
    const kind = r.int(0, 2), [what, per] = r.pick(ARRIVALS);
    if (kind === 0) {
      const n = r.pick([3, 3, 4]), one = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), [part, lag] = r.pick([["a sixth", 60], ["a quarter", 90], ["half", 180], ["an eighth", 45], ["a whole", 360]] as const), arrows = Array.from({ length: n }, (_, i) => [1, i * lag] as const), square = round(shaken(arrows), 6), value = one * square;
      if (square < 0.01) return null;
      const across = arrows.reduce((s, [, q]) => s + Math.cos((q * Math.PI) / 180), 0), up = arrows.reduce((s, [, q]) => s + Math.sin((q * Math.PI) / 180), 0), clean = (x: number) => round(Math.abs(x) < 1e-9 ? 0 : x, 5);
      return {
        question: `A plate has ${n === 3 ? "three" : "four"} equal holes in a row. Each one alone sends ${one} ${what} ${per} to a certain spot. From one hole to the next the way gets longer by ${part === "a whole" ? "a whole wavelength" : part === "half" ? "half a wavelength" : `${part} of a wavelength`}. Nothing records the way. How many ${per} arrive there with all of them open?`,
        right: { value, why: `The ${n} arrows turn by ${lag}° from one to the next. Tip to tail they make an arrow whose square is ${num(square, 4)}, and ${num(square, 4)} × ${one} = ${num(value, 4)}.` },
        wrong: [
          miss(n * one, "You added the counts of the holes. That holds only if something records the way.", "squared-first", `${n} × ${one} = ${n * one}`),
          miss(n * n * one, "That would be all arrows pointing the same way. Here each one is turned against the last.", "lost-lag", `${n}² × ${one} = ${n * n * one}`),
          miss(one * Math.sqrt(square), "That is the length of the whole arrow, counted in arrows of one hole. The square is missing.", "arrow-or-square", `${num(Math.sqrt(square))} × ${one} = ${num(one * Math.sqrt(square))}`),
          miss(shaken(arrows.slice(0, 2)) * one, "You used only the first two holes. The others send their arrows too.", "one-place-only", `Two arrows at ${lag}°: ${num(shaken(arrows.slice(0, 2)))} × ${one}`),
        ].filter((w) => w.value > 0.01),
        typed: { unit: per, hint: `Let each arrow be 1 long. The second is turned by ${lag}°, the third by ${2 * lag}°${n === 4 ? `, the fourth by ${3 * lag}°` : ""}. Add the parts across and the parts up.` },
        solution: [`Count in arrows of one hole. They point at ${arrows.map(([, q]) => `${q}°`).join(", ")}.`, `Across they make ${arrows.map(([, q]) => num(round(clean(Math.cos((q * Math.PI) / 180)), 4), 4)).map((t, i) => (i === 0 ? t : t.startsWith("−") ? `− ${t.slice(1)}` : `+ ${t}`)).join(" ")} = ${num(round(clean(across), 4), 4)}.`, `Up they make ${arrows.map(([, q]) => num(round(clean(Math.sin((q * Math.PI) / 180)), 4), 4)).map((t, i) => (i === 0 ? t : t.startsWith("−") ? `− ${t.slice(1)}` : `+ ${t}`)).join(" ")} = ${num(round(clean(up), 4), 4)}.`, `The square of the length is ${num(across ** 2 < 1e-9 ? 0 : across ** 2, 4)} + ${num(up ** 2 < 1e-9 ? 0 : up ** 2, 4)} = ${num(square, 4)}. Each hole alone stands for ${one}, so ${num(square, 4)} × ${one} = ${num(value, 4)} arrive.`],
        sense: lag === 360 ? `A whole turn changes nothing, so all of them point the same way: ${n === 3 ? "three" : "four"} holes bring ${n * n} times as many as one.` : `In step it would be ${n * n * one}. ${value < one * 1.01 ? "So all the holes together bring no more here than one of them alone." : "Turned against each other they reach less."}`,
        proof: () => { let x = 0, y = 0; for (let i = 0; i < n; i++) { x += Math.sqrt(one) * Math.cos((i * lag * Math.PI) / 180); y += Math.sqrt(one) * Math.sin((i * lag * Math.PI) / 180); } return x * x + y * y; },
      };
    }
    if (kind === 1) {
      const [, lag, cos] = r.pick([...LAGS, ["", 180, -1]] as const), a = r.int(3, 12), b = r.int(3, 12), both = a * a + b * b + 2 * a * b * cos;
      if (both < 1) return null;
      return {
        question: `At a certain spot ${a * a} ${what} ${per} arrive with only hole 1 open, and ${b * b} with only hole 2 open. With both open it is ${num(both)}, and nothing records the way. By how many degrees is one arrow turned against the other? (Give the angle between 0° and 180°.)`,
        right: { value: lag, why: `The extra piece is ${num(both)} − ${a * a} − ${b * b} = ${num(both - a * a - b * b)}, and 2 × ${a} × ${b} = ${2 * a * b}. So cos δ = ${num(cos)}, and δ = ${lag}°.` },
        wrong: [
          miss(180 - lag, "The sign of the extra piece got lost. If fewer arrive than the plain sum, the angle is larger than 90°.", "lost-lag", `cos δ = ${num(-cos)} gives ${180 - lag}°`),
          miss((Math.acos(Math.max(-1, Math.min(1, (both - a * a - b * b) / (a * b)))) * 180) / Math.PI, "The 2 in 2 a₁ a₂ cos δ was left out.", "one-place-only", `${num(both - a * a - b * b)} / ${a * b} = ${num((both - a * a - b * b) / (a * b))}`),
          miss((Math.acos(Math.max(-1, Math.min(1, both / (a + b) ** 2))) * 180) / Math.PI, "You compared the count with the brightest one possible. The cosine belongs to the extra piece alone, after the two counts have been taken away.", "arrow-or-square", `${num(both)} / ${(a + b) ** 2} = ${num(both / (a + b) ** 2)}`),
          miss(0, "At 0° it would be as bright as possible, and that is more than was counted.", "lost-lag", `(${a} + ${b})² = ${(a + b) ** 2}`),
        ],
        typed: { unit: "°", hint: "Take the two counts away from the count with both open. What is left is 2 a₁ a₂ cos δ." },
        solution: [`The plain sum would be ${a * a} + ${b * b} = ${a * a + b * b}. They counted ${num(both)}, so the extra piece is ${num(both - a * a - b * b)}.`, `It is 2 a₁ a₂ cos δ, with the arrows √${a * a} = ${a} and √${b * b} = ${b}: 2 × ${a} × ${b} = ${2 * a * b}.`, `cos δ = ${num(both - a * a - b * b)} / ${2 * a * b} = ${num(cos)}.`, `The angle with this cosine is ${lag}°.`],
        sense: `So one way is ${{ 60: "a sixth of a", 90: "a quarter of a", 120: "a third of a", 180: "half a" }[lag]} wavelength longer than the other, or that and some whole wavelengths more.`,
        // Another way: try every whole degree and keep the one that comes closest to the count.
        proof: () => { let best = 0, off = Infinity; for (let q = 0; q <= 180; q++) { const miss_ = Math.abs(shaken([[a, 0], [b, q]]) - both); if (miss_ < off) { off = miss_; best = q; } } return best; },
      };
    }
    if (what === "photons") return null;
    const a = r.int(3, 10), b = r.int(2, 9), dark = r.chance(0.5), share = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75]), sum = a * a + b * b, blind = dark ? (a - b) ** 2 : (a + b) ** 2, value = share * sum + (1 - share) * blind;
    return {
      question: `Hole 1 alone sends ${a * a} ${what} ${per} to a certain spot, hole 2 alone ${b * b}. With both open it is the middle of a ${dark ? "dark" : "bright"} stripe. Now a dim lamp stands behind the plate and catches ${num(100 * share)}% of the ${what}. How many ${per} arrive at this spot?`,
      right: { value, why: `Those that were caught follow the plain sum ${sum}, the others the stripe with ${blind}. ${num(share)} × ${sum} + ${num(1 - share)} × ${blind} = ${num(value)}.` },
      wrong: [
        miss(sum, "That would be a lamp that catches all of them. This one misses many, and those still make stripes.", "dim-is-gentle", `${a * a} + ${b * b} = ${sum}`),
        miss(blind, "That is the count in the dark. Those that the lamp catches no longer follow the stripes.", "one-place-only", `(${a} ${dark ? "−" : "+"} ${b})² = ${blind}`),
        miss((1 - share) * sum + share * blind, "The two shares have changed places. It is the caught ones that follow the plain sum.", "upside-down", `${num(1 - share)} × ${sum} + ${num(share)} × ${blind} = ${num((1 - share) * sum + share * blind)}`),
        miss(share * sum, "Those are only the ones that were caught. The others arrive here too.", "one-place-only", `${num(share)} × ${sum} = ${num(share * sum)}`),
      ].filter((w) => w.value > 0),
      typed: { unit: per, hint: `Make two groups. What would this spot get if all were caught, and what if none were?` },
      solution: ["Each one is caught or it is not. None is caught a little. So make two lists.", `If all were caught: square first, ${a}² + ${b}² = ${sum}. If none were: add first, (${a} ${dark ? "−" : "+"} ${b})² = ${blind}.`, `Caught: ${num(share)} × ${sum} = ${num(share * sum)}. Missed: ${num(1 - share)} × ${blind} = ${num((1 - share) * blind)}.`, `Together ${num(value)}.`],
      sense: `It must lie between ${Math.min(sum, blind)} and ${Math.max(sum, blind)}, the two extremes.`,
      // Another way: a lamp that catches a share is like a second arrow that has turned by every angle equally often for this share.
      proof: () => { let sumUp = 0; for (let k = 0; k < 36; k++) sumUp += shaken([[a, 0], [b, 10 * k]]); return (share * sumUp) / 36 + (1 - share) * shaken([[a, 0], [b, dark ? 180 : 0]]); },
    };
  },
};

/** Meters in a unit that gives a handy number. */
const handy = (m: number): [number, string] => (m < 1e-6 ? [m * 1e9, "nanometers"] : m < 1e-3 ? [m * 1e6, "micrometers"] : m < 1 ? [m * 1e3, "mm"] : [m, "m"]);
const ONE: Record<string, string> = { picometers: "a picometer is 10⁻¹² m", nanometers: "a nanometer is 10⁻⁹ m", micrometers: "a micrometer is 10⁻⁶ m", mm: "a millimeter is 10⁻³ m" };
const microns = (n: number) => `${num(n)} ${n === 1 ? "micrometer" : "micrometers"}`;
/** Waves that one can hear, see or ride on: wavelength, distance of the two sources, distance to the line of places, all in meters. */
const PLACES = [
  ["Two loudspeakers", "play the same tone, with a wavelength of", [0.3, 0.4, 0.5, 0.6], [4, 5, 6], [20, 25, 30, 40], "You walk along a line", "loud places"],
  ["Two gaps in a harbor wall", "let waves in from the sea, with a wavelength of", [2, 3, 4, 5], [40, 50, 60], [300, 400, 500, 600], "Boats lie in a row", "wild places"],
  ["Two radio masts", "send the same wave, with a wavelength of", [3, 4, 5, 6], [50, 60, 80, 100], [1000, 2000, 3000], "A car drives along a road", "places with strong reception"],
  ["Two small floats in a pond", "bob in step and make ripples with a wavelength of", [0.02, 0.03, 0.04], [0.3, 0.4, 0.5], [2, 3, 4], "Beetles sit in a row", "places with strong ripples"],
] as const;
/** What flies, its mass in kg, speeds in m/s, distances of the slits in nm. */
const FLIERS = [
  ["Neutrons", 1.67e-27, [200, 400, 800, 1000, 2000], [20000, 50000, 100000]], ["Electrons", ELECTRON, [2e6, 4e6, 5e6, 8e6, 1e7, 1.45e7], [200, 250, 500, 1000]],
  ["Helium atoms", 6.65e-27, [400, 900, 1000, 1800], [1000, 8000]], ["Molecules of 60 carbon atoms", 1.2e-24, [100, 120, 150, 200, 220], [100, 200]],
  ["Sodium atoms", 3.82e-26, [600, 800, 1000], [200, 400]], ["Large dye molecules", 8.5e-25, [100, 150, 200], [100, 200]],
] as const;

const stripeWidth: Idea = {
  id: "stripe-width", name: "How far apart the stripes are",
  spot: "Two holes, a screen and a wavelength, or a speed from which the wavelength follows. The distance between stripes is asked, or what it does when something is changed.",
  teach: [
    "Two loudspeakers stand 5 m apart and hum the same tone, with waves half a meter long. You walk along a line 20 m away. In the middle it is loud, for both ways are equally long. Take a step to the side: one way gets longer, the other shorter. When the difference has grown to one whole wave, crest meets crest again and it is loud once more. That happens every 2 m.",
    "Why 2 m? Lines to a far place run side by side. If they lean by one part in ten, one of them starts a tenth of 5 m behind the other, which is half a meter, one wave. And one part in ten on 20 m is 2 m. In letters: λ L/d.",
    "Longer waves or a screen farther away make wider stripes. Holes farther apart make narrower ones, because then a small step to the side already makes a whole wave of difference.",
    "For electrons only one thing is new: the wavelength is h/p, with h = 6.6 × 10⁻³⁴ and p = m v. Heavy or fast means a large p, so a short wave and fine stripes. For a marble they are so fine that nothing can show them.",
  ],
  see: {
    demo: { plot: "finestripes" },
    guess: "Particles land on a counter that is 0.25 wide. At the first momentum the stripes are 3 apart. Set the momentum to 2. Will the stripes move apart or together? Then go on to 16. Guess first whether the counter will still show them.",
    saw: "At twice the momentum they are 1.5 apart, half as far. At 16 times they are only 0.19 apart. The counter now covers more than one of them at once and shows the average, a smooth hill. The stripes are still there. That is how marbles hide theirs.",
  },
  plan: [
    "Is the wavelength given? If not, get it from λ = h/p with p = m v.",
    "Turn everything into meters.",
    "Work out λ/d first. It has no unit and is the angle from stripe to stripe.",
    "Times L gives the distance on the screen.",
    "Is it plausible? Compare with a hair, about 60 micrometers.",
  ],
  say: {
    ask: "Why do the stripes get wider when I bring the two holes closer together? I would expect the opposite.",
    points: ["A bright stripe comes when one way is a whole wave longer", "The difference of the ways grows with the distance between the holes", "With close holes one must go far to the side to collect a whole wave", "So the stripes move apart"],
    model: "The next bright stripe comes where one way has become a whole wavelength longer than the other. How quickly this difference grows when I go to the side depends on how far apart the holes are. If they are close together, the two ways are nearly the same, and I must go a long way to the side before a whole wave has been collected. So the bright places lie far apart. With holes far apart a small step is enough.",
  },
  step: "How wide are the stripes?",
  before: { lesson: "interference", what: "why two sources make strong and weak places, and how the difference of the ways decides" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.55)) {
        const [who, wave, ls, ds, Ls, line, places] = r.pick(PLACES), l = r.pick(ls), d = r.pick(ds), L = r.pick(Ls), value = (l * L) / d;
        if (Math.abs(sideways(l, L, d) - value) > 0.008 * value) return null;
        return {
          question: `${who} ${num(d)} m apart ${wave} ${num(l, 4)} m. ${line} ${num(L)} m away. How far apart are the ${places}, near the middle, in meters?`,
          right: { value, why: `λ L/d = ${num(l, 4)} × ${num(L)} / ${num(d)} = ${num(value)} m.` },
          wrong: [
            miss((d * L) / l, "λ and d have changed places. Longer waves must make the places move apart, not together.", "upside-down", `${num(d)} × ${num(L)} / ${num(l, 4)} = ${num((d * L) / l)}`),
            miss(l / d, "That is the angle from one place to the next. It still has to be multiplied by the distance.", "stopped-early", `${num(l, 4)} / ${num(d)} = ${num(l / d, 4)}`),
            miss(l, "One wavelength is how much longer the way must get, not how far you must go to the side.", "stopped-early", `One wave, ${num(l, 4)} m`),
            miss(value / 2, "Halfway there one way is half a wave longer. There the two waves cancel.", "one-place-only", `½ × ${num(value, 4)} = ${num(value / 2)} m`),
          ],
          typed: { unit: "m", hint: "The next strong place comes when one way is a whole wavelength longer: λ L/d." },
          solution: [`Strong places lie where one way is a whole number of waves longer than the other.`, `From one to the next the direction changes by λ/d = ${num(l, 4)} / ${num(d)} = ${num(l / d, 4)}.`, `At a distance of ${num(L)} m that makes ${num(l / d, 4)} × ${num(L)} = ${num(value)} m.`],
          sense: `Halfway between two of them, ${num(value / 2)} m from the middle, the waves cancel.`,
          proof: () => sideways(l, L, d),
        };
      }
      const [part, what, up] = r.pick([["L", "the screen is moved to %", true], ["d", "slits % are used", false], ["λ", "waves % are used", true]] as const), k = r.pick([2, 3, 4, 5]), more = r.chance(0.5), first = r.pick([12, 20, 24, 30, 36, 40, 48, 60, 120]), unit = r.pick(["micrometers", "mm"]), grows = up === more, value = grows ? first * k : first / k;
      const small = ["", "", "half", "a third", "a quarter", "a fifth"][k], by = part === "L" ? (more ? `${k} times the distance` : `${small}${k > 2 ? " of" : ""} the distance`) : `${more ? `${k} times` : small} as ${part === "d" ? "far apart" : "long"}`;
      return {
        question: `Behind two slits bright stripes appear, ${first} ${unit} apart. Then ${what.replace("%", by)}, and all else stays the same. How far apart are the stripes now, in ${unit}?`,
        right: { value, why: `The stripes are λ L/d apart, and ${part} stands ${up ? "above" : "below"} the line. So the distance becomes ${grows ? `${k} times as large` : `${small} as large`}: ${num(value)} ${unit}.` },
        wrong: [
          miss(grows ? first / k : first * k, `It goes the other way. In λ L/d the ${part} stands ${up ? "above" : "below"} the line.`, "other-way-around", `${first} ${grows ? "/" : "×"} ${k} = ${num(grows ? first / k : first * k)}`),
          miss(first, "The pattern does change. The difference of the two ways is what counts, and it has changed.", "one-place-only", `It stays at ${first}`),
          miss(grows ? first * k * k : first / (k * k), "There is no square in λ L/d.", "other-way-around", `${first} ${grows ? "×" : "/"} ${k}² = ${num(grows ? first * k * k : first / (k * k))}`),
        ],
        typed: { unit, hint: `The distance between stripes is λ L/d. Does ${part} stand above or below the line?` },
        solution: ["The stripes are λ L/d apart.", `Only ${part} has changed, by a factor of ${k}, and it stands ${up ? "above" : "below"} the line.`, `So ${first} ${grows ? "×" : "/"} ${k} = ${num(value)} ${unit}.`],
        sense: { L: "Farther away the same directions have moved farther apart, like the beams of two headlights.", d: "Holes that are closer together make wider stripes. That surprises most people the first time.", λ: "Red light makes wider stripes than blue light." }[part],
        proof: () => { const [l, L, d] = [1e-5, 1, 0.01], f = more ? k : 1 / k; return (first * sideways(part === "λ" ? l * f : l, part === "L" ? L * f : L, part === "d" ? d * f : d)) / sideways(l, L, d); },
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const [who, nm, ds, unitD] = r.pick([["Electrons pushed by 600 volts", 0.05, [200, 250, 400, 500], "nm"], ["Fast electrons", 0.005, [1, 2, 4, 5], "µm"], ["Very cold neutrons", 2, [20, 40, 50, 100], "µm"], ["Light from a red laser", 630, [50, 100, 200, 300], "µm"], ["Green light", 530, [40, 80, 100, 200], "µm"], ["Slow helium atoms", 0.1, [1, 2, 4, 8], "µm"], ["X-rays", 0.15, [5, 10, 20], "µm"]] as const), dShow = r.pick(ds), d = dShow * (unitD === "nm" ? 1e-9 : 1e-6), L = r.pick([0.3, 0.5, 0.8, 1, 1.5, 2]), l = nm * 1e-9, x = (l * L) / d, [value, unit] = handy(x), f = value / x, askL = r.chance(0.3), light = who.includes("ight");
        const show = round(value, 3), Lout = ((show / f) * d) / l;
        return {
          question: askL ? `${who} ${light ? "has" : "have"} a wavelength of ${num(nm)} nm. ${light ? "It goes" : "They go"} through two slits ${unitD === "nm" ? `${dShow} nm` : microns(dShow)} apart and ${light ? "makes" : "make"} stripes ${num(show)} ${unit} apart. How far away is the screen, in meters?` : `${who} with a wavelength of ${num(nm)} nm ${light ? "goes" : "go"} through two slits ${unitD === "nm" ? `${dShow} nm` : microns(dShow)} apart. The screen is ${num(L)} m away. How far apart are the bright stripes, in ${unit}?`,
          right: askL ? { value: Lout, why: `From x = λ L/d follows L = x d/λ = ${num(show / f)} × ${num(d)} / ${below(l, 4)} = ${num(Lout)} m.` } : { value, why: `λ/d = ${num(l, 4)} / ${below(d)} = ${num(l / d, 4)}, and times ${num(L)} m that is ${num(x)} m, or ${num(value)} ${unit}.` },
          wrong: askL ? [
            miss(1 / Lout, "The fraction is turned over. A screen farther away has wider stripes, so x stands above the line.", "upside-down", `λ / (x d) = ${below(l, 4)} / (${num(show / f)} × ${num(d)}) = ${num(1 / Lout)}`),
            miss(Lout * 1000, "A step between nanometers, micrometers and meters went astray.", "lost-power", `The digits are right, the size is ${num(Lout * 1000)}`),
            miss(Lout * 2, "The distance from bright to bright is one whole λ L/d. You took it for half of one.", "one-place-only", `2 × ${num(Lout)} = ${num(Lout * 2)} m`),
          ] : [
            miss(value * 1000, `A step between nanometers, micrometers and meters went astray.`, "lost-power", `${num(x)} m written as ${num(value * 1000)} ${unit}`),
            miss((l * f) / d, "That is the angle λ/d. The distance to the screen still has to come in.", "stopped-early", `λ/d = ${num(l / d, 4)}`, `Taken for a length and written in ${unit}: ${num((l * f) / d)}`),
            miss(value / 2, "At that place one way is half a wave longer. It is dark there.", "one-place-only", `½ λ L/d = ${num(value / 2)} ${unit}`),
            miss(value / (L * L), "You divided by the distance to the screen. Farther away the stripes must be wider.", "other-way-around", `λ / (d L) = ${num(value / (L * L))}`),
          ],
          typed: { unit: askL ? "m" : unit, hint: askL ? "x = λ L/d. Turn everything into meters and solve for L." : "λ L/d. Work out λ/d first, with both in meters. It has no unit." },
          solution: [`In meters: λ = ${num(l, 4)} m and d = ${num(d)} m.`, askL ? `The stripes: ${num(show)} ${unit} = ${num(show / f)} m.` : `λ/d = ${num(l / d, 4)}. Meters divided by meters leave no unit. This is the angle from one stripe to the next.`, askL ? `x = λ L/d, so L = x d/λ = ${num(show / f)} × ${num(d)} / ${below(l, 4)}.` : `Times the distance: ${num(l / d, 4)} × ${num(L)} m = ${num(x)} m.`, askL ? `L = ${num(Lout)} m.` : unit === "m" ? `That is ${num(value)} m.` : `${capital(ONE[unit])}, so it is ${num(value)} ${unit}.`],
          sense: unit === "mm" ? "Such stripes can be seen with the naked eye." : "A hair is about 60 micrometers wide. Stripes like these need a magnifier or a fine detector.",
          proof: () => (askL ? solve((q) => sideways(l, q, d) - show / f, 0.01, 50) : sideways(l, L, d) * f),
        };
      }
      const [who, m, vs] = r.pick(FLIERS), v = r.pick(vs), p = m * v, l = PLANCK_H / p, [value, unit] = l < 1e-10 ? [l * 1e12, "picometers"] : [l * 1e9, "nanometers"], f = value / l;
      return {
        question: `${who} have a mass of ${num(m)} kg each and fly at ${num(v)} m/s. What is their wavelength, in ${unit}? (h = 6.6 × 10⁻³⁴, and ${ONE[unit]}.)`,
        right: { value, why: `p = ${num(m)} × ${num(v)} = ${num(p)}, and h/p = ${num(l, 4)} m, or ${num(value)} ${unit}.` },
        wrong: [
          miss(value * 1000, "The digits are right. A step between meters and small units went astray.", "lost-power", `${num(l, 4)} m written as ${num(value * 1000)} ${unit}`),
          miss(value * v, "You divided h by the mass alone. The momentum is mass times speed.", "one-place-only", `h / m = ${num(l * v, 4)}, or ${num(value * v)} in ${unit}`),
          miss(value * 2, "You used half of m v, as in ½ m v². The momentum has no half in it.", "stopped-early", `h / (½ m v) = ${num(2 * l)} m, or ${num(2 * value)} ${unit}`),
          miss(value / v, "You took v² instead of v. That belongs to energy. Momentum is m v.", "other-way-around", `h / (m v²) = ${num(l / v)}, or ${num(value / v)} in ${unit}`),
        ],
        typed: { unit, hint: "First the momentum p = m v. Then λ = h/p, in meters." },
        solution: [`The momentum is p = m v = ${num(m)} × ${num(v)} = ${num(p)}.`, `λ = h/p = 6.6 × 10⁻³⁴ / ${below(p)} = ${num(l, 4)} m.`, `In ${unit}: ${num(value)}.`],
        sense: `An atom is about 100 picometers wide. ${l > 1.5e-10 ? "This wave is longer than that." : l < 5e-11 ? "This wave is a good deal shorter." : "This wave is of about the same size."}`,
        // A wave whose arrow turns once over the length λ carries h/λ: find the length at which this is the momentum that was built up by a steady push.
        proof: () => { let push = 0; for (let i = 0; i < 1000; i++) push += (m * v) / 1000; return f * solve((q) => push - PLANCK_H / q, l / 10, l * 10); },
      };
    }
    const kind = r.int(0, 3);
    if (kind === 0) {
      const [who, m, vs, ds] = r.pick(FLIERS), v = r.pick(vs), dnm = r.pick(ds), L = r.pick([0.5, 1, 1.25, 2, 5]), l = PLANCK_H / (m * v), d = dnm * 1e-9, x = (l * L) / d, [value, unit] = handy(x), f = value / x;
      return {
        question: `${who} (${num(m)} kg each) fly at ${num(v)} m/s through two slits ${num(dnm)} nm apart. How far apart are the stripes on a screen ${num(L)} m behind them, in ${unit}? (h = 6.6 × 10⁻³⁴)`,
        right: { value, why: `λ = h/(m v) = ${num(l, 4)} m, and λ L/d = ${num(l, 4)} × ${num(L)} / ${below(d)} = ${num(x)} m, or ${num(value)} ${unit}.` },
        wrong: [
          miss(value * 1000, "A step between nanometers, micrometers and meters went astray.", "lost-power", `${num(x)} m written as ${num(value * 1000)} ${unit}`),
          miss(l * f, "That is the wavelength. From it the distance on the screen is λ L/d.", "stopped-early", `λ = ${num(l, 4)} m = ${num(l * f)} ${unit}`),
          miss(value * v, "The speed was left out of the momentum.", "one-place-only", `λ = h / m = ${num(l * v, 4)} m`, `λ L/d = ${num(x * v)} m = ${num(value * v)} ${unit}`),
          miss(value / 2, "At that place one way is half a wave longer. It is dark there.", "one-place-only", `½ λ L/d = ${num(value / 2)}`),
        ],
        typed: { unit, hint: "Two steps: λ = h/(m v), then λ L/d. All in meters." },
        solution: [`Momentum: ${num(m)} × ${num(v)} = ${num(m * v)}.`, `Wavelength: 6.6 × 10⁻³⁴ / ${below(m * v)} = ${num(l, 4)} m.`, `Angle from stripe to stripe: λ/d = ${num(l, 4)} / ${below(d)} = ${num(l / d, 4)}.`, `On the screen: ${num(l / d, 4)} × ${num(L)} = ${num(x)} m, which is ${num(value)} ${unit}.`],
        sense: who.includes("olecules") ? "Such experiments have been done. The molecules are far larger than their own wavelength, and still they make stripes." : "A hair is about 60 micrometers wide, so one can compare.",
        proof: () => sideways(l, L, d) * f,
      };
    }
    if (kind === 1) {
      const V1 = r.pick([100, 150, 200, 300, 400, 600]), k = r.pick([4, 9, 16, 25].filter((q) => q * V1 <= 5400)), root = Math.sqrt(k), up = r.chance(0.5), first = r.pick([15, 24, 30, 36, 45, 60, 90, 120]), value = up ? first / root : first * root;
      return {
        question: `Electrons pushed by ${num(up ? V1 : V1 * k)} volts make stripes ${first} micrometers apart. Then the voltage is changed to ${num(up ? V1 * k : V1)} volts, and all else stays the same. How far apart are the stripes now, in micrometers? (The electrons are still slow next to light.)`,
        right: { value, why: `The voltage gives energy, ½ m v². ${up ? `${k} times the energy is ${root} times the speed, so the wave is 1/${root} as long` : `1/${k} of the energy is 1/${root} of the speed, so the wave is ${root} times as long`}: ${num(value)} micrometers.` },
        wrong: [
          miss(up ? first / k : first * k, "The voltage goes with the energy, and that goes with the square of the speed. The wavelength goes with the speed.", "other-way-around", `${first} ${up ? "/" : "×"} ${k} = ${num(up ? first / k : first * k)}`),
          miss(up ? first * root : first / root, `${up ? "More" : "Less"} voltage makes them ${up ? "faster" : "slower"}, and ${up ? "faster ones have shorter" : "slower ones have longer"} waves.`, "other-way-around", `${first} ${up ? "×" : "/"} ${root} = ${num(up ? first * root : first / root)}`),
          miss(first, "The speed has changed, and with it the wavelength.", "one-place-only", `It stays at ${first}`),
        ],
        typed: { unit: "micrometers", hint: "How does the speed go with the voltage, if the energy is ½ m v²? And the wavelength with the speed?" },
        solution: ["The push of the voltage turns into energy of motion, ½ m v².", up ? `${k} times the voltage is ${k} times the energy. That goes with v², so the speed and the momentum are √${k} = ${root} times as large.` : `1/${k} of the voltage is 1/${k} of the energy. That goes with v², so the speed and the momentum are √(1/${k}) = 1/${root} as large.`, `λ = h/p, so the wave becomes ${up ? `1/${root} as long` : `${root} times as long`}, and the stripes go with it.`, `${first} ${up ? "/" : "×"} ${root} = ${num(value)} micrometers.`],
        sense: "In the lesson 600 volts gave 0.05 nm and 50,000 volts about 0.005 nm: 83 times the voltage, and about a ninth to a tenth of the wavelength.",
        proof: () => { const speed = (V: number) => solve((v) => 0.5 * ELECTRON * v * v - 1.602e-19 * V, 0, 1e9), l = (V: number) => PLANCK_H / (ELECTRON * speed(V)); return up ? (first * l(V1 * k)) / l(V1) : (first * l(V1)) / l(V1 * k); },
      };
    }
    if (kind === 2) {
      const [thing, m, v, dm, wide] = r.pick([["A speck of dust", 1e-9, 1e-3, 1e-3, 1e-3], ["A grain of flour", 1e-10, 1e-2, 1e-3, 1e-3], ["A grain of sand", 1e-6, 1e-2, 1e-2, 1e-3], ["A mosquito", 2e-6, 0.5, 0.05, 1e-2], ["A marble", 5e-3, 2, 0.05, 1e-2], ["A tiny drop of fog", 5e-13, 1e-3, 1e-4, 1e-3], ["A single bacterium", 1e-15, 1e-4, 1e-5, 1e-4]] as const), L = r.pick([1, 2, 5]), l = PLANCK_H / (m * v), x = (l * L) / dm, count = wide / x;
      return {
        question: `${thing} (${num(m)} kg) drifts at ${num(v)} m/s toward a wall with two openings ${num(dm * 1000)} mm apart. The screen is ${num(L)} m behind it. How many stripes would fit side by side under a detector ${num(wide * 1000)} mm wide? (h = 6.6 × 10⁻³⁴)`,
        right: { text: `About ${num(count, 2)}`, value: count, why: `λ = h/(m v) = ${num(l, 2)} m, so the stripes are λ L/d = ${num(x, 2)} m apart, and ${num(wide)} / ${below(x, 2)} = ${num(count, 2)}.` },
        wrong: r.shuffle([
          { ...miss(1, "Its wave is far too short for that. No detector could show a single stripe of this kind.", "big-is-exempt", "A large thing makes one plain hill"), text: "None, one plain hill covers it all" },
          { ...miss(x / wide, "The fraction is turned over. Ask how many times the width of a stripe fits into the detector.", "upside-down", `${num(x, 2)} / ${num(wide)} = ${num(x / wide, 2)}`), text: `About ${num(x / wide, 2)}` },
          { ...miss(count / 1e6, "A power of ten went astray on the way. Turn all lengths into meters first.", "lost-power", `${num(count, 2)} became ${num(count / 1e6, 2)}`), text: `About ${num(count / 1e6, 2)}` },
          { ...miss(wide / l, "You divided by the wavelength. The stripes are farther apart than that, by the factor L/d.", "stopped-early", `${num(wide)} / ${below(l, 2)} = ${num(wide / l, 2)}`), text: `About ${num(wide / l, 2)}` },
          { ...miss(count * 1e6, "A power of ten went astray on the way. Turn all lengths into meters first.", "lost-power", `${num(count, 2)} became ${num(count * 1e6, 2)}`), text: `About ${num(count * 1e6, 2)}` },
        ]),
        solution: [`p = m v = ${num(m)} × ${num(v)} = ${num(m * v)}.`, `λ = h/p = ${num(l, 2)} m.`, `Stripes: λ L/d = ${num(l, 2)} × ${num(L / dm)} = ${num(x, 2)} m apart.`, `Under the detector: ${num(wide)} / ${below(x, 2)} = ${num(count, 2)} of them.`],
        sense: "The detector shows the average over all of them, and that is the plain sum P₁ + P₂. So daily life never sees the stripes.",
        proof: () => wide / sideways(l, L, dm),
      };
    }
    const nm = r.pick([0.05, 0.1, 0.2, 500, 600]), l = nm * 1e-9, d = nm < 1 ? r.pick([250, 500, 1000]) * 1e-9 : r.pick([50, 100, 200]) * 1e-6, L = r.pick([0.5, 1, 2]), waves = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), x = (waves * l * L) / d, [show, unit] = handy(x), bright = Number.isInteger(waves);
    return {
      question: `Waves ${num(nm)} nm long go through two slits ${d < 1e-6 ? `${num(d * 1e9)} nm` : microns(round(d * 1e6, 6))} apart. A detector stands on the screen, ${num(L)} m behind them, ${num(show)} ${unit} to the side of the middle. By how many wavelengths is one way longer than the other there? (This also tells whether it is bright or dark.)`,
      right: { value: waves, why: `One way is longer by d x/L = ${num(d)} × ${num(x)} / ${num(L)} = ${num((d * x) / L)} m. That is ${many(waves, "wavelength")}, so it is ${bright ? "bright" : "dark"} there.` },
      wrong: [
        miss(1 / waves, "The fraction is turned over. Divide the extra way by the wavelength.", "upside-down", `λ L / (d x) = ${num(1 / waves)}`),
        miss(waves * 1000, "A step between nanometers, micrometers and meters went astray.", "lost-power", `The digits are right, the size is ${num(waves * 1000)}`),
        miss(waves * 2, "You counted half waves. A whole wave more is one full turn.", "one-place-only", `${many(waves, "wave")}, or ${many(waves * 2, "half wave")}`),
      ],
      typed: { unit: "wavelengths", hint: "One way is longer by d x/L. How many times does the wavelength fit into that?" },
      solution: [`One way is longer by d x/L. In meters: ${num(d)} × ${num(x)} / ${num(L)} = ${num((d * x) / L)} m.`, `One wavelength is ${num(l, 4)} m, so that is ${num(waves)} of them.`, bright ? "A whole number of waves: crest meets crest, and the place is bright." : "Half a wave is left over: crest meets trough, and the place is dark."],
      sense: `The stripes are λ L/d = ${num((l * L) / d)} m apart, and the detector stands ${many(waves, "such step")} from the middle.`,
      proof: () => (2 * x * d) / (Math.hypot(L, x + d / 2) + Math.hypot(L, x - d / 2)) / l,
    };
  },
};

const booksBalance: Idea = {
  id: "books-balance", name: "Nothing is made and nothing is lost",
  spot: "Bright and dark stripes are compared with each other, with the whole screen, or with what the holes give when the way is recorded.",
  teach: [
    "Take a flat bed of sand and a rake. Rake it into ridges and furrows. The sand of the ridges came out of the furrows, and not one grain has been added. If you flatten the bed again, it is as deep as before.",
    "The two holes together bring a flat bed: what hole 1 gives plus what hole 2 gives. Interference is the rake. Say 9 and 1 a second arrive at a place with one hole open. The bed is 10 deep. The arrows are 3 and 1, so the ridges are 4² = 16 and the furrows 2² = 4. And (16 + 4) / 2 is 10 again.",
    "So a bright stripe is above the plain sum by just as much as a dark one is below it, by 2 a₁ a₂. For the whole screen it means: two equal holes let through twice as many as one. Four times as many is true only on the ridge.",
    "It also shows what you see when a counter is wider than the stripes, or when something records the way. In both cases the ridges are gone, and the flat bed is left.",
  ],
  see: {
    demo: { plot: "whichhole" },
    guess: "Set the slider to 0%, so that nothing records the way. Read off the middle and the dark stripe beside it. Then go to 100%. The middle will lose. Does the dark stripe gain about as much, or do electrons get lost?",
    saw: "The middle falls from 3.81 to 1.90. The dark stripe rises from 0.01 to 1.78. One loses about 1.9 and the other gains about 1.8. (The two places are not quite equally far from the holes, so it is not exactly the same.) The electrons have only been moved.",
  },
  plan: [
    "One spot or the whole screen? For the whole screen add the counts of the holes.",
    "The flat bed is a₁² + a₂². The ridge is (a₁ + a₂)², the furrow (a₁ − a₂)².",
    "The flat bed lies halfway between ridge and furrow.",
    "Going backward: the roots of ridge and furrow are a₁ + a₂ and a₁ − a₂.",
  ],
  say: {
    ask: "If four times as many electrons land in the middle, where do the extra ones come from?",
    points: ["Two holes let through twice as many in all", "In the middle there are twice as many as that", "At the dark stripes there are fewer, down to none", "Over the whole screen the two balance"],
    model: "They are missing somewhere else. Two holes let through twice as many electrons as one, and not more. In the middle of a bright stripe four times as many land, but at the dark stripes beside it hardly any. If I count the whole screen, ridges and furrows together, it comes out as exactly twice as many. Interference makes no electrons. It only decides where they are likely to land.",
  },
  step: "Both rules at one spot",
  make: (r, level): Made | null => {
    const [what, per] = r.pick(ARRIVALS);
    if (level === 1) {
      const a = r.int(2, 10), b = r.not(1, 9, [a]), kind = r.int(0, 2);
      if (kind === 0) {
        const N1 = r.pick([200, 300, 400, 500, 600, 900, 1200]), equal = r.chance(0.4), N2 = equal ? N1 : r.pick([100, 150, 250, 350, 450, 800]);
        return {
          question: `With only hole 1 open, ${num(N1)} ${what} ${per} reach the screen, counted over the whole of it. With only hole 2 open it is ${num(N2)}${equal ? " as well" : ""}. Now both are open and clear stripes appear. How many ${per} reach the whole screen?`,
          right: { value: N1 + N2, why: `Interference moves them from dark places to bright ones and loses none: ${num(N1)} + ${num(N2)} = ${num(N1 + N2)}.` },
          wrong: [
            miss((Math.sqrt(N1) + Math.sqrt(N2)) ** 2, "Adding the arrows gives the count in the middle of a bright stripe. The dark stripes belong to the screen as well.", "one-place-only", `(√${num(N1)} + √${num(N2)})² = ${num((Math.sqrt(N1) + Math.sqrt(N2)) ** 2)}`),
            miss(Math.max(N1, N2), "The second hole lets through its own share. They do not get lost.", "one-place-only", `The larger one: ${num(Math.max(N1, N2))}`),
            miss((N1 + N2) / 2, "The stripes do not swallow half of them. What is missing in the dark ones lands in the bright ones.", "one-place-only", `Half of ${num(N1 + N2)} = ${num((N1 + N2) / 2)}`),
          ],
          typed: { unit: per, hint: "This time it is the whole screen and not one spot. Do the stripes make or lose any?" },
          solution: ["At a single spot the count can be more or less than the plain sum. The extra piece 2 a₁ a₂ cos δ is as often positive as negative.", `Over the whole screen it adds up to nothing.`, `So ${num(N1)} + ${num(N2)} = ${num(N1 + N2)} arrive in all.`],
          sense: "Each hole lets through what it lets through. Nothing else could be true, or one could make particles out of nothing.",
          proof: () => { let all = 0; for (let i = 0; i < 24; i++) all += shaken([[Math.sqrt(N1), 0], [Math.sqrt(N2), 15 * i]]); return all / 24; },
        };
      }
      const bright = (a + b) ** 2, dark = (a - b) ** 2, flat = a * a + b * b, askDark = kind === 2;
      if (askDark && dark === 0) return null;
      return {
        question: askDark ? `In the middle of a bright stripe ${bright} ${what} ${per} arrive. When something records the way, the stripes vanish and ${flat} ${per} arrive everywhere around there. How many ${per} arrive in the middle of a dark stripe, when nothing records the way?` : `Behind two holes ${bright} ${what} ${per} arrive in the middle of a bright stripe and ${dark} in the middle of the dark stripe beside it. Then a lamp is switched on that records the way of every single one. How many ${per} arrive at these places now?`,
        right: askDark ? { value: dark, why: `The dark stripe lies as far below ${flat} as the bright one lies above: ${bright} − ${flat} = ${bright - flat}, and ${flat} − ${bright - flat} = ${dark}.` } : { value: flat, why: `The plain sum lies halfway between bright and dark: (${bright} + ${dark}) / 2 = ${flat}.` },
        wrong: askDark ? [
          miss(bright - flat, "That is how much the bright stripe has above the plain sum. The dark one has as much below it.", "stopped-early", `${bright} − ${flat} = ${bright - flat}`),
          miss(flat / 2, "The dark stripe does not lose half. It loses just what the bright one gains.", "one-place-only", `${flat} / 2 = ${num(flat / 2)}`),
          miss(flat, "That is the count with a record of the way. In the dark stripe there are fewer.", "one-place-only", `${flat} everywhere`),
        ] : [
          miss(bright + dark, "The average is asked, not the sum. The two counts belong to two different places.", "one-place-only", `${bright} + ${dark} = ${bright + dark}`),
          miss(bright, "With the record of the way the bright stripe loses what the interference had brought there.", "one-place-only", `It stays at ${bright}`),
          miss(((a + b + Math.abs(a - b)) / 2) ** 2, "That is what the stronger hole gives alone. The other one is open as well.", "one-place-only", `The stronger hole alone: ${Math.max(a, b) ** 2}`),
        ],
        typed: { unit: per, hint: askDark ? "By how much does the bright stripe lie above the plain sum? The dark one lies as far below." : "Rake the ridges back into the furrows. How deep is the flat bed?" },
        solution: askDark ? [`The plain sum is ${flat}. The bright stripe has ${bright} − ${flat} = ${bright - flat} more. That is 2 a₁ a₂.`, `The dark stripe has just as much less: ${flat} − ${bright - flat} = ${dark}.`] : ["The bright stripe is a₁² + a₂² + 2 a₁ a₂, the dark one a₁² + a₂² − 2 a₁ a₂.", `Add them, and the extra pieces cancel: ${bright} + ${dark} = ${bright + dark} is twice the plain sum.`, `So ${bright + dark} / 2 = ${flat} arrive.`],
        sense: `The arrows are ${a} and ${b}: ${a}² + ${b}² = ${flat}, (${a} + ${b})² = ${bright} and (${a} − ${b})² = ${dark}.`,
        proof: () => (askDark ? shaken([[a, 0], [b, 180]]) : (shaken([[a, 0], [b, 40]]) + shaken([[a, 0], [b, 220]])) / 2),
      };
    }
    if (level === 2) {
      const a = r.int(3, 12), b = r.int(1, a - 1), bright = (a + b) ** 2, dark = (a - b) ** 2, strong = r.chance(0.5), value = strong ? a * a : b * b;
      if (r.chance(0.5)) return {
        question: `Behind two unequal holes ${bright} ${what} ${per} arrive in the middle of the bright stripes and ${dark} in the middle of the dark ones. How many ${per} would arrive there with only the ${strong ? "stronger" : "weaker"} hole open?`,
        right: { value, why: `The roots are a₁ + a₂ = ${a + b} and a₁ − a₂ = ${a - b}. So the arrows are ${a} and ${b}, and ${strong ? a : b}² = ${value}.` },
        wrong: [
          miss((bright + (strong ? dark : -dark)) / 2, strong ? "That is what both holes give when the way is recorded." : "Half of the difference is 2 a₁ a₂, the height of a ridge above the flat bed. It does not belong to one hole.", "squared-first", `(${bright} ${strong ? "+" : "−"} ${dark}) / 2 = ${num((bright + (strong ? dark : -dark)) / 2)}`),
          miss(strong ? a : b, "That is the arrow of this hole. The count is its square.", "arrow-or-square", `(${a + b} ${strong ? "+" : "−"} ${a - b}) / 2 = ${strong ? a : b}`),
          miss(strong ? b * b : a * a, `That is the ${strong ? "weaker" : "stronger"} hole.`, "stopped-early", `${strong ? b : a}² = ${strong ? b * b : a * a}`),
          miss(bright / 4, "A quarter would be right for two equal holes. These are not equal, or the dark stripes would be empty.", "one-place-only", `${bright} / 4 = ${num(bright / 4)}`),
        ],
        typed: { unit: per, hint: "The roots of the two counts are the sum and the difference of the two arrows." },
        solution: [`The bright count is (a₁ + a₂)², so a₁ + a₂ = √${bright} = ${a + b}.`, `The dark count is (a₁ − a₂)², so a₁ − a₂ = √${dark} = ${a - b}.`, `Half the sum of the two is ${a}, half the difference is ${b}. These are the arrows.`, `The ${strong ? "stronger" : "weaker"} hole alone gives ${strong ? a : b}² = ${value}.`],
        sense: `Test: ${a}² + ${b}² = ${a * a + b * b}, and that is halfway between ${bright} and ${dark}.`,
        proof: () => solve((q) => { const other = (bright + dark) / 2 - q; return shaken([[Math.sqrt(q), 0], [Math.sqrt(Math.max(0, other)), 0]]) - bright; }, strong ? (bright + dark) / 4 : 0, strong ? (bright + dark) / 2 : (bright + dark) / 4),
      };
      const N = r.pick([20, 25, 30, 40, 50, 60, 80]), k = r.pick([1, 2, 3, 4]), top = r.chance(0.5), weak = N / (k * k), value2 = (Math.sqrt(N) + (top ? 1 : -1) * Math.sqrt(weak)) ** 2;
      if (value2 < 0.5 || !Number.isInteger(weak * 4)) return null;
      return {
        question: `Hole 1 alone brings ${N} ${what} ${per} to a place on the screen. ${k === 1 ? "Hole 2 is just as large" : `Hole 2 is covered by a thin foil that lets only 1 in ${k * k} through, so it brings ${num(weak)}`}. Nothing records the way. How many ${per} arrive at the ${top ? "brightest" : "darkest"} places near there?`,
        right: { value: value2, why: `The arrow of hole 2 is ${k === 1 ? "equally long" : `1/${k} of the other`}, so together ${num(1 + (top ? 1 : -1) / k)} of an arrow. Its square times ${N} is ${num(value2)}.` },
        wrong: [
          miss(N + weak, "That is the plain sum. It holds when something records the way.", "squared-first", `${N} + ${num(weak)} = ${num(N + weak)}`),
          miss(top ? 4 * N : N - weak, top ? "Four times as many come only from two equal holes." : "You took the difference of the counts. The arrows are what work against each other.", top ? "one-place-only" : "squared-first", top ? `4 × ${N} = ${4 * N}` : `${N} − ${num(weak)} = ${num(N - weak)}`),
          miss(N * (1 + (top ? 1 : -1) / (k * k)) ** 2, `1 in ${k * k} is a count. The arrow gets shorter by the root of it, to 1/${k}.`, "arrow-or-square", `(1 ${top ? "+" : "−"} 1/${k * k})² × ${N} = ${num(N * (1 + (top ? 1 : -1) / (k * k)) ** 2)}`),
          miss((Math.sqrt(N) + (top ? -1 : 1) * Math.sqrt(weak)) ** 2, `That is a ${top ? "dark" : "bright"} place.`, "lost-lag", `(1 ${top ? "−" : "+"} 1/${k})² × ${N} = ${num((Math.sqrt(N) + (top ? -1 : 1) * Math.sqrt(weak)) ** 2)}`),
        ].filter((w) => w.value > 0),
        typed: { unit: per, hint: `Count in arrows of hole 1. How long is the arrow of hole 2, if its square is ${k === 1 ? "just as large" : `1/${k * k}`}?` },
        solution: [`Let the arrow of hole 1 be 1 long. Its square stands for ${N}.`, k === 1 ? "The arrow of hole 2 is 1 long as well." : `Hole 2 brings 1/${k * k} of that, so its arrow is √(1/${k * k}) = 1/${k} long.`, `At the ${top ? "brightest places they point the same way" : "darkest places they point against each other"}: 1 ${top ? "+" : "−"} ${k === 1 ? "1" : `1/${k}`} = ${num(1 + (top ? 1 : -1) / k)}.`, `Squared: ${num((1 + (top ? 1 : -1) / k) ** 2)}, and times ${N} that is ${num(value2)}.`],
        sense: k > 1 ? `The plain sum would be ${num(N + weak)}. Even a hole that brings only ${num(100 / (k * k), 2)}% of the other makes clear stripes.` : "For two equal holes it is four times what one gives.",
        proof: () => N * shaken([[1, 0], [1 / k, top ? 0 : 180]]),
      };
    }
    const a = r.int(3, 10), b = r.int(2, a - 1), flat = a * a + b * b, extra = 2 * a * b;
    if (r.chance(0.5)) {
      const caught = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8]), bright = flat + (1 - caught) * extra, dark = flat - (1 - caught) * extra;
      if (what === "photons" || dark <= 0) return null;
      return {
        question: `Hole 1 alone brings ${a * a} ${what} ${per} to a place, hole 2 alone ${b * b}. A dim lamp records the way of some of them. Then ${num(bright, 4)} ${per} arrive in the middle of the bright stripes and ${num(dark, 4)} in the middle of the dark ones. What percentage of them does the lamp catch?`,
        right: { value: 100 * caught, why: `Full stripes would reach ${extra} above the plain sum of ${flat}. These reach only ${num(bright, 4)} − ${flat} = ${num(bright - flat)}, which is ${num(1 - caught)} of it. So ${num(100 * caught)}% were caught.` },
        wrong: [
          miss(100 * (1 - caught), "That is the share that was not caught. Those are the ones that still make stripes.", "stopped-early", `${num(bright - flat)} / ${extra} = ${num(1 - caught)}`),
          miss((100 * dark) / bright, "You compared the dark stripe with the bright one. But without a lamp the dark ones need not be empty, for the holes are not equal.", "one-place-only", `${num(dark, 4)} / ${num(bright, 4)} = ${num(dark / bright)}`),
          miss((100 * dark) / flat, "You compared the dark stripe with the plain sum. A dark stripe can hold something even without a lamp.", "one-place-only", `${num(dark, 4)} / ${flat} = ${num(dark / flat)}`),
        ],
        typed: { unit: "%", hint: "How far would the bright stripes rise above the plain sum without a lamp? How far do they rise now?" },
        solution: [`Those that are caught lie flat: ${a * a} + ${b * b} = ${flat}. Those that are missed make full stripes, up to 2 × ${a} × ${b} = ${extra} above and below that.`, `Now the bright stripes reach only ${num(bright, 4)} − ${flat} = ${num(bright - flat)} above it.`, `So the share that was missed is ${num(bright - flat)} / ${extra} = ${num(1 - caught)}.`, `The lamp caught ${num(100 * caught)}%.`],
        sense: `The average of bright and dark is (${num(bright, 4)} + ${num(dark, 4)}) / 2 = ${flat}, with lamp and without. Nothing is lost.`,
        proof: () => 100 * solve((q) => bright - (q * (shaken([[a, 0], [b, 90]])) + (1 - q) * shaken([[a, 0], [b, 0]])), 0, 1),
      };
    }
    const top = r.chance(0.5), value = flat + (top ? 1 : -1) * 0.637 * extra;
    if (value <= 0.5) return null;
    return {
      question: `At a certain part of the screen hole 1 alone would bring ${a * a} ${what} ${per} to a detector, and hole 2 alone ${b * b}. With both open there are stripes, and the detector is half as wide as the distance between two bright ones. It stands with its middle in the middle of a ${top ? "bright" : "dark"} stripe. How many ${per} does it count? (The average of a cosine over half a turn around its top is 0.637.)`,
      right: { value, why: `The extra piece is ±${extra} at the middle of a stripe, but on average over this detector only 0.637 of that. ${flat} ${top ? "+" : "−"} 0.637 × ${extra} = ${num(value)}.` },
      wrong: [
        miss(flat + (top ? 1 : -1) * extra, "That would be a very narrow detector, right in the middle of the stripe. This one also covers places where the arrows are half turned.", "one-place-only", `${flat} ${top ? "+" : "−"} ${extra} = ${flat + (top ? 1 : -1) * extra}`),
        miss(flat, "The extra piece vanishes only for a detector that covers whole stripes. This one covers half of one.", "one-place-only", `${a * a} + ${b * b} = ${flat}`),
        miss(flat + (top ? -1 : 1) * 0.637 * extra, `The sign is turned around. Around a ${top ? "bright" : "dark"} stripe the extra piece ${top ? "adds" : "takes away"}.`, "lost-lag", `${flat} ${top ? "−" : "+"} 0.637 × ${extra} = ${num(flat + (top ? -1 : 1) * 0.637 * extra)}`),
        miss(flat + (top ? 1 : -1) * 0.637 * a * b, "The extra piece is 2 a₁ a₂ cos δ. The 2 was left out.", "one-place-only", `${flat} ${top ? "+" : "−"} 0.637 × ${a * b} = ${num(flat + (top ? 1 : -1) * 0.637 * a * b)}`),
      ].filter((w) => w.value > 0),
      typed: { unit: per, hint: "The plain sum is the same everywhere. Only the extra piece 2 a₁ a₂ cos δ has to be averaged over the detector." },
      solution: [`The plain sum is ${a * a} + ${b * b} = ${flat}, the same all over the detector.`, `The extra piece is 2 a₁ a₂ cos δ, with 2 × ${a} × ${b} = ${extra}.`, `Half the distance between bright stripes is half a turn of δ. Around the middle of a ${top ? "bright" : "dark"} stripe the cosine is ${top ? "" : "−"}0.637 on average.`, `So it counts ${flat} ${top ? "+" : "−"} 0.637 × ${extra} = ${num(value)}.`],
      sense: `A detector as wide as a whole stripe would count ${flat}, and the stripes would be gone for it. That is why nobody sees the stripes of marbles.`,
      proof: () => { let sum = 0; for (let i = 0; i < 60; i++) sum += shaken([[a, 0], [b, (top ? 0 : 180) - 90 + 3 * (i + 0.5)]]); return sum / 60; },
    };
  },
};

const LANDINGS: Cases = {
  1: [
    (r) => {
      const [grain, film] = r.pick([["one small spot turns dark", "photographic plate"], ["one dot lights up", "camera chip"], ["one point flashes", "glowing screen"]] as const), what = r.pick(["electrons", "photons", "neutrons", "atoms"]);
      return {
        question: `When one of the ${what} lands on a ${film}, ${grain}. You turn the source down until hardly anything arrives. What has shown itself on the ${film} after a short while?`,
        right: ["A few full marks, scattered about", "Each one lands whole, at one place. A weak source sends fewer of them, not weaker ones."],
        wrong: [["The complete pattern of stripes, very faint", "That is how a weak water wave would look. Here every arrival makes one full mark, and the stripes grow only from very many.", "jelly-or-crowd"], ["Nothing, for so weak a beam cannot make a mark", "Each single one can make a full mark. There are fewer of them, but none is too weak.", "dim-is-gentle"]],
        solution: ["What changes when the source is turned down? Fewer set out. Each of them is the same as before.", "Whoever arrives, arrives whole and makes one full mark.", "So after a short while there are a few marks. The stripes need thousands."],
        sense: "Photographs taken in very weak light look just like this: grainy, with single bright specks.",
        because: "If single arrivals were faint, two weak ones would be needed for a mark, and the number of marks would fall with the square of the strength. It falls evenly.",
      };
    },
    (r) => {
      const what = r.pick(["electrons", "photons", "neutrons"]), n = r.pick([2, 10, 100]);
      return {
        question: `The screen is covered with ${n} detectors, side by side. The source sends ${what} so rarely that never more than one is on its way. How many detectors click for each one that arrives?`,
        right: ["Always exactly one, and nobody can say beforehand which", "What arrives is whole. Only the chance is spread over all the detectors."],
        wrong: [["Several at once, each a little, because it is spread out like a wave", "Two detectors have never shared one. What is spread is the amplitude, and with it the chance.", "jelly-or-crowd"], ["Always the same one, because all of them start alike", "They start alike and land in different places. The same start gives the same chances, and not the same place.", "note-in-pocket"]],
        solution: ["One click is one whole arrival. No detector ever reports a half.", "So for each one that arrives there is exactly one click.", "Which detector it will be, the amplitude does not say. It gives a chance for each of them."],
        sense: "The chances of all the detectors together make 1, for it must land somewhere.",
        because: "Add up all the clicks at the end of the day, and the total is just the number sent. If some had been shared, there would be too many.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), what = r.pick(["electrons", "photons", "atoms"]), gap = r.pick(["one a minute", "one every ten seconds", "one an hour"]);
      return {
        question: `${who} says: "The stripes come from the ${what} that push each other about on the way." In a test only ${gap} is sent. What comes out after many thousands?`,
        right: ["The same stripes, so they do not push each other into stripes", "Each one was alone in the apparatus. Whatever makes the stripes must work for a single one."],
        wrong: [["One plain hill, so the idea is right", "This has been tried, and the stripes were there. No partner is needed.", "jelly-or-crowd"], ["Two sharp heaps, one behind each hole", "That would be so if each went straight through one hole. Even a lone one lands where the two arrows help each other.", "one-or-other"]],
        solution: ["If they pushed each other, a lone one could not take part in stripes.", `With ${gap} each is alone. The one before it has landed long ago.`, "The stripes come all the same. So two ways of one and the same particle add, and not two particles."],
        sense: "In the lesson the electrons are on average 124 km apart in an apparatus of a meter or two.",
        because: "Take the results of a thousand machines that each fire a single shot and lay them on top of each other. The same stripes appear, though these shots never met.",
      };
    },
    (r) => {
      const [thing, whole] = r.pick([["an electron", "electron"], ["a neutron", "neutron"], ["a photon", "photon"], ["a sodium atom", "atom"]] as const);
      return {
        question: `Somebody asks you: "Is ${thing} a wave or a little ball?" Which answer fits everything that has been measured?`,
        right: [`It lands whole like a ball, and the chance of where it lands adds up like waves`, "That says what it does, in both parts of the experiment. No single picture from daily life does."],
        wrong: [["A little ball, and the waves are made by the crowd", `The pattern also comes when they are sent one by one. So it is not a matter of the crowd.`, "jelly-or-crowd"], ["A wave, spread out over the whole screen until somebody looks", `No one has ever caught a part of ${thing}. And a film shows the marks whether somebody looks or not.`, "jelly-or-crowd"]],
        solution: ["Arrival: one mark, one place, always a whole one. That is like a ball.", "Pattern: dark places where either hole alone would send some. Only arrows that add can do that, as with waves.", `So say what the ${whole} does and leave the picture open.`],
        sense: "The name for this, wave-particle duality, explains nothing. It reminds you which arithmetic belongs where.",
        because: "Each of the two pictures alone gets one measurement wrong. The ball cannot leave a dark stripe empty, and the wave cannot click in one single place.",
      };
    },
    (r) => {
      const n = r.pick([10, 20, 50]), percent = r.pick([10, 20, 30]), mean = (n * percent) / 100, what = r.pick(["electrons", "photons", "neutrons"]);
      return {
        question: `For one detector the amplitude gives a chance of ${percent}%. You send ${n} ${what}. What will this detector report?`,
        right: [`Around ${many(mean, "click")}, perhaps a few more or fewer`, "Each one is found there whole, or not at all. The chance tells only how often that happens on average."],
        wrong: [[`Exactly ${many(mean, "click")}, since the rule is exact`, "The chance is exact, but each single one is still open. With so few the count scatters, as with a die.", "note-in-pocket"], [`${n} soft clicks, each with ${percent}% of the strength`, "Nothing arrives in part. What is a part here is the chance and not the thing.", "jelly-or-crowd"]],
        solution: [`A chance of ${percent}% means: of very many, ${percent} in a hundred land here.`, `Of ${n} that would be ${mean} on average.`, "But every single one lands here or elsewhere, and nobody can say which. So the count scatters around this number."],
        sense: "With a million of them the count would come very close to the chance, within a fraction of a percent.",
        because: "Do the same thing twice, and the two counts will usually differ a little. An exact promise could not do that.",
      };
    },
  ],
  2: [
    (r) => {
      // The two arrows must be nearly equal, or the dark place could not be this dark: (√n1 − √n2)² is the least that can arrive.
      const [n1, n2] = r.pick([[30, 25], [40, 35], [45, 40], [50, 45], [60, 55], [25, 30], [35, 40], [45, 50]] as const), dark = r.pick([0, 1, 2, 3]), who = r.pick(PEOPLE);
      return {
        question: `At one spot ${n1} electrons a minute arrive with only hole 1 open and ${n2} with only hole 2 open. With both open only ${dark === 0 ? "a stray one now and then arrives" : `${dark} a minute ${dark === 1 ? "arrives" : "arrive"}`}. ${who} says: "Each electron still takes one hole, and it does not notice the other." What do these numbers say about that?`,
        right: ["They contradict it, for then at least as many would have to arrive as with one hole", `Whoever takes hole 1 without noticing hole 2 lands as before. So the two groups would add up to ${n1 + n2}, and a second open hole could never bring fewer.`],
        wrong: [["They fit, since one just does not know which hole each one took", "Not knowing would change nothing about the count. The two groups would add all the same.", "one-or-other"], ["They only show that the holes get in each other's way", "The electrons pass one at a time. There is nobody in the other hole who could be in the way.", "jelly-or-crowd"]],
        solution: [`If each takes one hole and does not notice the other, the electrons at the spot come in two groups: ${n1} by hole 1 and ${n2} by hole 2.`, `That makes ${n1 + n2} a minute.`, `But they counted ${dark === 0 ? "almost none" : dark}. So the sentence does not hold for electrons that leave no trace of the way.`],
        sense: "For marbles the sentence is right, and their counts do add.",
        because: "Close hole 1 again, and electrons come back to this spot. A closed door that brings more visitors shows that they were not sorted by doors.",
      };
    },
    (r) => {
      const push = r.pick([["Some of the electrons get 500 volts and others anything up to 2,000", "speed"], ["The voltage of the source wanders up and down all the time", "speed"], ["The hot wire is used without the steady voltage behind it, so the electrons have all kinds of speeds", "speed"]] as const);
      return {
        question: `${push[0]}. Holes, screen and vacuum are perfect, and nothing records the way. Why are the stripes blurred?`,
        right: ["Each speed has its own wavelength, and so stripes of its own width", "Each electron follows clear stripes. But the many sets lie on top of each other and do not fit together."],
        wrong: [["The fast ones overtake the slow ones and push them aside", "They can be sent one at a time, and the blur is the same. No one pushes anyone.", "jelly-or-crowd"], ["Different speeds tell which hole each one took", "The speed has nothing to do with the hole. It is the same for both ways.", "any-change-counts"]],
        solution: ["λ = h/p, so a faster electron has a shorter wave.", "The stripes are λ L/d apart, so they are narrower for the fast ones and wider for the slow ones.", "In the middle all of them are bright. Farther out the bright stripes of some fall on the dark ones of others."],
        sense: "That is why in the lesson all of them get the same voltage.",
        because: "Pick out the marks of all electrons with one certain speed. Those alone show perfect stripes.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), first = r.pick(["left of the middle", "right of the middle", "far out on the left", "nearly in the middle"]);
      return {
        question: `${who} prepares two electrons in exactly the same way. The first lands ${first}. What does quantum mechanics say about the second?`,
        right: ["The same chances as for the first, and nothing more", "The same start gives the same amplitudes, so the same chances. Where a single one lands is not fixed by the start."],
        wrong: [[`It will land ${first} too, if the start was really the same`, "So it was before 1925: the exact start gives the exact end. For electrons this has turned out to be wrong.", "note-in-pocket"], ["Nothing at all, for pure chance rules", "Chance rules for the single one, but not evenly. How likely each place is can be calculated very exactly.", "one-place-only"]],
        solution: ["From the start one can work out the amplitude for each place on the screen.", "Its square is the chance for that place. For both electrons it is the same.", "More than that nobody can calculate, however well the start is known."],
        sense: "For a million electrons the numbers at each place can be foretold very well. For one it cannot be done.",
        because: "Everyone who has tried to find a sign on the electron, before it lands, that tells its place has found none. And simple hidden signs have been ruled out by experiment.",
      };
    },
    (r) => {
      const [thing, size] = r.pick([["Molecules with 60 carbon atoms", "about a nanometer wide"], ["Large dye molecules", "made of more than a hundred atoms"], ["Molecules of about two thousand atoms", "heavier than many proteins"]] as const);
      return {
        question: `${thing}, ${size}, are sent through a fine grating one at a time. Nothing records which slit each of them used. What does the detector find?`,
        right: ["Stripes, as with electrons, only very fine ones", "The rules are the same for all sizes. A large mass only makes the wavelength shorter."],
        wrong: [["One plain hill, for so large a thing must take one slit", "It has been tried, and stripes were found. Nobody has yet found a size at which they stop.", "big-is-exempt"], ["Pieces of molecules at several places at once", "Each molecule lands whole, at one place. It is the chance that shows stripes.", "jelly-or-crowd"]],
        solution: ["Nothing records the way, so the arrows of the ways add.", "The wavelength is h/p. With a large mass p is large, so the wave is short and the stripes are close together.", "With a fine grating and a long way they can be made visible all the same."],
        sense: "What gets harder with size is to keep every trace away. One photon given off by the hot molecule can be enough.",
        because: "The formula for the stripes holds only mass and speed. Nowhere in it does it say how many atoms something may have.",
      };
    },
    (r) => {
      const last = r.pick(["70,000", "50,000", "100,000"]);
      return {
        question: `A film shows a screen on which electrons land one at a time. After 10 there are scattered dots, after 200 still no order, after ${last} clear stripes. What is different about the later electrons?`,
        right: ["Nothing, each of them followed the same chances as the first", "Only the number of marks has grown. A pattern in the chances needs many marks to show."],
        wrong: [["They follow the marks of the earlier ones", "The earlier ones are part of the screen by now. A later electron finds nothing of them that could guide it.", "jelly-or-crowd"], ["By then there are enough of them to make a wave together", "They came one at a time to the end. At no moment were there two that could have done something together.", "jelly-or-crowd"]],
        solution: ["For every electron there are two ways and no trace. So for each one the arrows add in the same way.", "Each mark is drawn from the same chances, the first as well as the last.", "Ten marks can lie anywhere. With many thousands the empty places stand out."],
        sense: "It is the same with a loaded die. Ten rolls prove nothing, ten thousand leave no doubt.",
        because: "Cut the film into pieces of a thousand electrons and lay the early pieces beside the late ones. No one can tell them apart.",
      };
    },
  ],
  3: [
    (r) => {
      const [a, b] = r.some(PEOPLE, 2);
      return {
        question: `${a} says: "A wave goes through both holes and steers a small ball." ${b} says: "Nothing is anywhere until it lands." Both work out the same number of electrons for every place on the screen. How could the counts on this screen decide between them?`,
        right: ["It cannot, since both stories foretell the same counts", "An experiment can only show that a count differs from what was foretold. Where two stories agree on every count, both pass or both fail."],
        wrong: [["With a better detector, which shows the electron on the way", "A detector on the way records the hole. It changes the experiment, and both stories say in what way.", "better-tools"], [`It decides for ${b}, because the ball has never been seen on its way`, `In ${a}'s story it cannot be seen on its way either without spoiling the stripes. So that decides nothing.`, "jelly-or-crowd"]],
        solution: ["What can a screen test? Only how many land at each place.", "Both stories give the same numbers for that.", "So the screen cannot tell which story is true. Nobody has yet found a test that can."],
        sense: "The first story is that of de Broglie and Bohm. In it things far apart must act on each other at once, and many people do not like that.",
        because: "To decide, one would need one single case in which the two foretell different counts, and in these two there is none.",
      };
    },
    (r) => {
      const n = r.pick([2, 3, 4]), one = r.pick([10, 20, 25, 50]);
      return {
        question: `A thin plate has ${n + 1} equal holes, and nothing records the way. In the middle of the screen, where all ways are equally long, one open hole gives ${one} electrons a second. Somebody sorts the electrons by holes in thought and expects ${(n + 1) * one}. What will be counted?`,
        right: [`${(n + 1) * (n + 1) * one}, because the arrows add before one squares`, `${n + 1} equal arrows in the same direction are ${n + 1} times as long. The square of that is ${(n + 1) ** 2}.`],
        wrong: [[`${(n + 1) * one}, because each electron comes by one of the holes`, "That would be the count if something recorded the way. Here nothing does.", "one-or-other"], [`${2 * (n + 1) * one}, twice the plain sum, as with two holes`, `With two holes it is 2² = 4 times one hole, twice the plain sum. With ${n + 1} holes the square is ${(n + 1) ** 2}.`, "other-way-around"]],
        solution: ["In the middle all ways are equally long, so all arrows point the same way.", `Together they are ${n + 1} times as long as one.`, `The count goes with the square: ${n + 1}² × ${one} = ${(n + 1) ** 2 * one} a second.`],
        sense: `What is too much here is missing elsewhere. Over the whole screen it is ${n + 1} times one hole, no more.`,
        because: "Let the holes open one after the other. The count in the middle goes up by more with each new hole, and that could not be if each hole only brought its own electrons.",
      };
    },
    (r) => {
      const [thing, why] = r.pick([["marbles", "their waves are absurdly short, and air and light hit them all the time"], ["grains of sand", "their waves are absurdly short, and air and light hit them all the time"], ["raindrops", "their waves are absurdly short, and air and light hit them all the time"]] as const);
      return {
        question: `The rules hold for ${thing} too. Then why does nobody ever see stripes when ${thing} fly through two openings?`,
        right: ["The stripes would be far too fine, and air and light leave traces of the way anyway", `Both reasons lead to the same thing, the plain sum: ${why}.`],
        wrong: [["Because the rules hold only for things as small as atoms", "No such border has been found. The effect gets too fine, but the rules do not stop.", "big-is-exempt"], ["Because no one has yet looked with good enough instruments", "The stripes would be more than a billion times finer than an atomic nucleus. And every hit by an air molecule is a trace. No instrument helps against that.", "better-tools"]],
        solution: ["λ = h/p. With so large a momentum the wave is many billion times smaller than an atom.", "The stripes are just as absurdly close together. Every detector covers a huge number of them and shows the average, P₁ + P₂.", "And even without that, each air molecule that bounces off is a trace of the way. With a trace the chances add too."],
        sense: "So common sense is safe with large things. It is a special case and not a second law.",
        because: "The extra piece 2 a₁ a₂ cos δ is as often positive as negative. Averaged over many stripes, or over many different traces, nothing of it is left.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), what = r.pick(["electron", "photon", "neutron"]);
      return {
        question: `${who} suggests: "Perhaps each ${what} is a wave while it flies, and shrinks to a point when it hits the screen. Then a very large, very thin screen should sometimes get two hits from one." What do the experiments say?`,
        right: ["Never two from one, so the picture of a thing that is spread out does not hold", `One can say how likely each place is. A picture of what the ${what} is on its way does not follow from that.`],
        wrong: [["Now and then two, when the wave is wide enough", "That has been searched for with great care, with detectors far apart. It is one or none, never two.", "jelly-or-crowd"], ["It depends on whether somebody watches the screen", "A film in a closed box shows single marks as well. Nobody has to watch.", "needs-a-reader"]],
        solution: [`A spread-out thing could give a part of itself here and a part there.`, "Two detectors, however far apart, have never both clicked for a single one.", `So it is not the ${what} that is spread out, but the amplitude. That is a number for each place, and its square is a chance.`],
        sense: "This is why we ask what it does and not what it is like.",
        because: "The energy tells the same. Each click brings the full energy of one, and two clicks would have to bring twice what was sent.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), n = r.pick([20, 30, 40, 50]);
      return {
        question: `With only hole 1 open ${n} electrons a second arrive at a detector. ${who} asks: "The arrow of this way has a length and a direction. The count gives the length. How can I find out something about its direction?"`,
        right: ["Open the second hole and see whether the count goes up or down", "One arrow alone shows only its square. The direction shows itself when a second arrow is added."],
        wrong: [["Count for longer, until the number is exact enough", "Then the length is known better and better. The square of an arrow is the same whichever way it points.", "better-tools"], ["It is not real, for only the square can be measured", "Alone it cannot be seen. But where two ways meet, it decides between a bright place and a dark one.", "arrow-or-square"]],
        solution: ["With one way open the chance is the square of the length. Turn the arrow, and nothing changes.", "With two ways open the arrows are added first. Now the result depends on the angle between them.", "So the second hole makes the direction visible, not by itself but compared with the other arrow. The place of the stripes shows it."],
        sense: "It is like a clock without numbers. One hand alone tells nothing, but the angle between two hands does.",
        because: "Turn both arrows by the same angle, and the length of their sum stays the same. So only the difference of the directions can ever be found.",
      };
    },
  ],
};

const wholeAndWavy: Idea = {
  id: "whole-and-wavy", name: "It lands whole, the chance is wavy", concept: true,
  spot: "You are asked what arrives, what is spread out, or what somebody's picture of the electron gets wrong.",
  teach: [
    "Think of a lottery with one prize and a million tickets, spread all over the country. Before the draw there is a chance in every town. After it there is one winner in one place. Nobody would say that the winner was spread over the country before and then shrank. What was spread out was the chance.",
    "With electrons one half of this is the same. The electron is found whole, in one place, and never in two. What covers the whole screen is a number for each place, the amplitude, and its square is the chance.",
    "The other half is new. Lottery chances can only add up. Amplitudes are arrows, and they can cancel. That is why a place can get none at all, though either hole alone would send some. No lottery can do that.",
    "And it is not a matter of the crowd. Each single electron follows these chances by itself. The stripes show only when many have landed, just as one roll of a die does not show whether the die is fair.",
  ],
  see: {
    demo: { widget: "slits" },
    guess: "Nobody watches the holes. Press Send one, slowly, twenty times. Will you see the stripes by then? Guess how many electrons it takes until you can point at an empty stripe and be sure of it: 20, 100 or 500.",
    saw: "After twenty there are only scattered marks, each one full and at one place. After about a hundred one begins to suspect something. After 500 the empty stripes are plain to see. No single mark was ever faint or wide. The pattern lies in the chances, and only many marks can show it.",
  },
  plan: [
    "Is the question about one arrival or about many?",
    "One: it lands whole, at one place, and only the chance is known beforehand.",
    "Many: the counts follow the square of the whole amplitude.",
    "Test every picture with two facts: one full click at a time, and dark places that open holes make dark.",
  ],
  say: {
    ask: "If each electron lands at one single point, where is the wave?",
    points: ["The electron is always found whole, at one place", "Nobody can foretell the place, only the chance for it", "The chance comes from an amplitude for each way, and amplitudes add like waves", "Many electrons together make the pattern visible"],
    model: "The wave is not something that lands. Each electron makes one mark at one place, and that place cannot be foretold. What can be calculated is the chance for every place. It comes from an amplitude, an arrow for each way, and these arrows add and cancel just as waves do. So the wave is in the chances. One electron does not show it. After thousands of marks the stripes stand there.",
  },
  step: "Lumps and waves",
  before: { lesson: "probability", what: "what a chance says about one try, and what it says about many" },
  make: fromCases(LANDINGS),
};

const TRACES: Cases = {
  1: [
    (r) => {
      const [lamp, where] = r.pick([["A strong lamp shines on the two holes", "in a locked room"], ["A bright lamp stands behind the plate", "in a cellar where nobody is"], ["Light falls on the holes from the side", "in a laboratory that has been left for the night"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${lamp} ${where}. Every passing electron scatters light. Nobody sees a single flash. ${who} develops the film the next day. What is on it?`,
        right: ["A plain hill without stripes", "The scattered light differs for the two holes. That is a trace of the way, whether anybody sees it or not."],
        wrong: [["Stripes, for nobody looked", "The electrons cannot know whether someone looks. The light flew off from hole 1 or from hole 2, and that is enough.", "needs-a-reader"], ["Stripes, until the film is looked at", "The marks are on the film long before that. Looking at it the next day moves none of them.", "needs-a-reader"]],
        solution: ["Compare the two ends. After way 1 light has flown off from hole 1, after way 2 from hole 2.", "These are two different worlds, whether a person is there or not.", "Different ends do not interfere: square each and add. That is a plain hill."],
        sense: "The laws hold in empty rooms too. Otherwise the stars could not have formed before there was anybody to look.",
        because: "Take a camera instead of a person, or a wall that the light warms a little. For the electrons these cannot be different cases.",
      };
    },
    (r) => {
      const [mark, what] = r.pick([["a lamp at the source blinks each time an electron sets out", "blink"], ["a counter at the source adds one for each electron that sets out", "count"], ["a needle beside the source jumps each time an electron sets out", "jump"], ["a bell rings each time an electron leaves the hot wire", "sound"]] as const);
      return {
        question: `In a two-hole machine ${mark}. There is no lamp at the holes, and the vacuum is perfect. Are there stripes?`,
        right: ["Yes, clear ones", `The ${what} says that an electron is on its way. About the hole it says nothing.`],
        wrong: [["No, because the electron is being recorded", "It is recorded, but not its way. The record is the same for hole 1 and for hole 2.", "any-change-counts"], [`Only if nobody notices the ${what}`, "Whether somebody notices makes no difference. What counts is whether it tells the ways apart, and it does not.", "needs-a-reader"]],
        solution: [`Write down the world after way 1: electron at x, one ${what} at the source.`, `After way 2: electron at x, one ${what} at the source.`, "There is no difference. So it is one end with two ways, the arrows add, and there are stripes."],
        sense: "Every real source leaves some such mark, and the stripes are there all the same.",
        because: `Give someone the complete list of all of them and ask for the holes. That person can only guess.`,
      };
    },
    (r) => {
      const [bad, hits, stuff] = r.pick([["The pump has failed, and there is some air near the holes", "Many electrons knock into a molecule there", "air"], ["A little gas has leaked in beside the holes", "Many electrons knock into an atom there", "gas"], ["Dust floats around the holes", "Many electrons shake a grain on their way", "dust"]] as const);
      return {
        question: `${bad}. ${hits}. There is no detector anywhere near. What happens to the stripes?`,
        right: ["They get weak or vanish, since what was hit keeps a trace of the way", "A molecule or grain that was pushed near hole 1 is a record of hole 1, just as good as a detector."],
        wrong: [[`Nothing, since ${stuff} is not a detector`, `A detector is only something that ends up different for the two ways. ${capital(stuff)} can do that very well.`, "needs-a-reader"], ["They get brighter, since the electrons are guided", "Nothing guides them. Each hit spoils the stripes for that electron.", "any-change-counts"]],
        solution: ["An electron that knocks into something near hole 1 leaves it moving. By hole 2 it would have moved something else.", "So the two ways end in different worlds, and the chances add instead of the arrows.", "The electrons that hit nothing still make stripes. The more are hit, the weaker the stripes."],
        sense: "This is why such experiments are done in a very good vacuum.",
        because: "Take one electron that was hit. In principle one could find the molecule and see from its motion where it was struck.",
      };
    },
    (r) => {
      const both = r.chance(0.5), what = r.pick(["atoms", "neutrons"]);
      return {
        question: `Each of the ${what} carries a tiny magnet inside that points up. ${both ? "A weak field at both holes turns it over, at hole 1 just as at hole 2" : "A weak field at hole 1 turns it over. At hole 2 it stays as it is"}. Nothing pushes the ${what} aside. Are there stripes?`,
        right: both ? ["Yes, for the magnet points down after either hole", "Something has changed, but in the same way for both. It does not tell the ways apart."] : ["No, for the magnet itself carries a note about the hole", "Down means hole 1, up means hole 2. That is a trace, although nothing was pushed."],
        wrong: both ? [["No, for the magnet was changed at the holes", "It was changed, but equally. From a magnet that points down nobody can read the hole.", "any-change-counts"], ["No, unless nobody measures the magnets", "Measuring them would tell nothing. Every one of them points down.", "needs-a-reader"]] : [["Yes, for nothing was pushed aside", "The push is not what matters most. The note is enough.", "one-place-only"], ["Yes, as long as nobody measures the magnets", "The note is there, read or not. The two ends are different worlds.", "needs-a-reader"]],
        solution: both ? ["After way 1: landed at x, magnet down.", "After way 2: landed at x, magnet down.", "No difference anywhere, so the arrows add: stripes."] : ["After way 1: landed at x, magnet down.", "After way 2: landed at x, magnet up.", "The two ends differ, so each is squared by itself: no stripes."],
        sense: both ? "Not the change itself does the harm, only a difference between the two ways. Here there is a change and no difference." : "Experiments with atoms have shown this. A change inside them at one hole, with hardly any push, took the stripes away.",
        because: both ? "Sort the marks on the screen by the magnet, and all of them land on one list." : "Sort the marks on the screen by the magnet, and you get two lists, one plain hill for each hole.",
      };
    },
    (r) => {
      const [c1, c2] = r.pick([["red", "blue"], ["green", "violet"], ["yellow", "blue"]] as const);
      return {
        question: `Hole 1 is lit by a ${c1} lamp and hole 2 by a ${c2} one. Every electron scatters one photon. The light flies out of the window, and nobody sorts it by color. Are there stripes?`,
        right: ["No, for the color tells the hole", `Out there a ${c1} photon is on its way, or a ${c2} one. These are two different ends.`],
        wrong: [["Yes, for nobody looks at the colors", "The photon has its color whether anybody looks at it or not.", "needs-a-reader"], ["Yes, for the electron is hit by light in the same way at both holes", "It is hit in both cases, but not in the same way. The light that flies off differs.", "one-place-only"]],
        solution: [`After way 1: electron at x, a ${c1} photon on its way.`, `After way 2: electron at x, a ${c2} photon on its way.`, "The two ends differ. So each is squared by itself, and the chances add: no stripes."],
        sense: "Even with two lamps of one color there would be no stripes, as long as the light shows from which hole it came.",
        because: `Catch one photon years later on another star, and its color still says which hole the electron used.`,
      };
    },
  ],
  2: [
    (r) => {
      const share = r.pick([10, 20, 30, 40]);
      return {
        question: `A dim lamp behind the holes catches only ${share}% of the electrons. The others pass without a flash. You put the marks of these others on a list of their own. What pattern do they make?`,
        right: ["Perfect stripes, as in the dark", "No photon touched them, so there is no trace of their way. For them the lamp might as well be off."],
        wrong: [[`Stripes that are ${share}% paler than in the dark`, "That is how all of them together look. But an electron is hit by a whole photon or by none, and these were hit by none.", "dim-is-gentle"], ["A plain hill, because the lamp was on", "The lamp being on does nothing to them. Only a photon that bounces off does.", "any-change-counts"]],
        solution: ["Light comes in photons. A dim lamp sends fewer of them, each as strong as ever.", "So there are two kinds of electrons: hit or not hit.", "Those without a flash left no trace, so their arrows add: perfect stripes. Those with a flash make plain hills."],
        sense: "The lists 1, 2 and 3 of the lesson show this. A dim lamp only looks at fewer electrons.",
        because: "Turn the lamp down more and more. The third list gets longer, but its pattern stays the same, up to the lamp that is off.",
      };
    },
    (r) => {
      const eff = r.chance(0.5);
      return {
        question: `Only hole 1 has a detector. It never misses an electron and does not stop it. ${eff ? "You look only at electrons that landed without any click" : "Hole 2 has nothing at all"}. ${eff ? "What pattern do these make?" : "Are there stripes on the screen?"}`,
        right: eff ? ["The plain hill of hole 2, no stripes", "No click is news too: it was hole 2. So these have only one way."] : ["No, for no click means hole 2", "Click or no click tells the two ways apart. One detector is enough for that."],
        wrong: eff ? [["Stripes, for nothing was detected", "Something was found out all the same. A detector that never misses and stays silent tells that it was not hole 1.", "one-place-only"], ["The hill of hole 1, a little weaker", "Those by hole 1 all made a click, and you look only at those without one.", "stopped-early"]] : [["Half of them make stripes, namely those by hole 2", "Those by hole 2 are known too, by the silence. For stripes both ways must be open to one and the same electron.", "one-or-other"], ["Yes, for only one of the two ways is watched", "Whoever knows the one knows the other. If there was no click, it was hole 2.", "one-place-only"]],
        solution: ["Way 1 ends with a click, way 2 ends without one.", "Click and no click are two different worlds. So the ways can be told apart.", eff ? "Without a click only way 2 is left. One arrow alone makes no stripes, just the hill of hole 2." : "Each is squared by itself and then they are added: a plain hill."],
        sense: "If one of two doors has a doorman who sees everyone, he also knows who came by the other door.",
        because: "Take away hole 1 altogether. The electrons without a click land just as they do then, so hole 1 has no part in them.",
      };
    },
    (r) => {
      const [who, other] = r.some(PEOPLE, 2);
      return {
        question: `${who} says: "The lamp wipes out the stripes only because the light kicks the electrons." ${other} marks atoms at hole 1 by switching something inside them, with almost no kick. The stripes vanish. What follows?`,
        right: ["The trace is enough, a strong kick is not needed", "The atoms flew on as before. Only the note inside them was new, and the stripes were gone."],
        wrong: [["There must have been a hidden kick after all", "One can work out how large the kick is, and it is far too small to smear the stripes. The note is what counts.", "one-place-only"], ["It follows only if someone reads the notes", "Nobody needs to. The notes make two different ends out of one.", "needs-a-reader"]],
        solution: ["With the lamp there are two things together: a kick and a trace.", "With the switched atoms the kick is nearly gone and the trace is still there.", "The stripes vanish all the same. So the trace alone can do it."],
        sense: "A kick is one way to leave a trace, and not the only one.",
        because: "Switch the inside of the atoms at both holes in the same way. The tiny kicks are the same as before, but the stripes come back.",
      };
    },
    (r) => {
      const wave = r.pick([["ten", 10], ["twenty", 20], ["fifty", 50]] as const);
      return {
        question: `Every electron now scatters one photon behind the holes. But the light is so red that its wave is ${wave[0]} times as long as the distance between the holes. Are there stripes?`,
        right: ["Yes, nearly perfect ones, for such light cannot tell the holes apart", `The flash is a blur ${wave[0]} times as wide as the distance between the holes. It says that an electron passed, and hardly anything about where.`],
        wrong: [["No, for every electron was hit by light", "Being hit is not what counts. The light flies off in almost the same way from both holes.", "any-change-counts"], ["Yes, and with a good lens one could see the hole as well", "No lens can show anything finer than about one wavelength. That is not a fault of the lens.", "better-tools"]],
        solution: ["Compare the ends. After way 1 a photon has flown off, and after way 2 as well.", "With a wave that long the two photons are almost exactly alike, whichever hole they came from.", "So the ends hardly differ, and the arrows add almost as in the dark."],
        sense: "Make the light bluer, and the flash gets sharper. The better it shows the hole, the more the stripes fade.",
        because: `The kick tells the same story. It is worth only about 1/${wave[1]} of a stripe, too little to move anything out of place.`,
      };
    },
    (r) => {
      const [store, end] = r.pick([["on a roll of paper", "is burned"], ["in a notebook", "is thrown into the fire"], ["on a strip of film", "is burned"]] as const), who = r.pick(PEOPLE);
      return {
        question: `A machine notes for each electron at which hole its flash was, ${store}. After the last electron the record ${end}, before anybody has read it. Then ${who} looks at the screen. Are there stripes on it?`,
        right: ["No, the marks landed long ago, and the light and the ashes still differ", "To take the trace back, every photon and every atom would have to be as after the other way. Burning does not do that."],
        wrong: [["Yes, for now nobody can ever find out the hole", "Nobody can in practice. But the world still differs in countless places, and that is what counts.", "needs-a-reader"], ["Yes, the stripes appear when the record is gone", "The marks are on the screen already. Nothing that happens to the notes later can move them.", "needs-a-reader"]],
        solution: ["When an electron landed, light had flown off from hole 1 or from hole 2, and the record had been written. Two different ends.", "So each mark fell on a plain hill, without stripes.", "Destroying the record moves no mark. And smoke and ashes of a \"1\" differ from those of a \"2\" in very many atoms."],
        sense: "Not being able to read something is not the same as there being nothing to read.",
        because: "If burning the notes made stripes, one could decide today where the electrons of yesterday have landed.",
      };
    },
  ],
  3: [
    (r) => {
      const what = r.pick(["atoms", "neutrons"]);
      return {
        question: `At hole 1 a pulse turns over the inner magnet of each of the ${what} that pass. A little farther on along the same way, before the two ways meet, a second pulse turns it back exactly. On way 2 the magnet is never touched. Nothing else anywhere remembers it. Are there stripes?`,
        right: ["Yes, for in the end nothing in the world tells the ways apart", "What counts is the world at the end. The note is gone, really gone, so there is one end with two ways."],
        wrong: [["No, for the way was recorded once, and that cannot be undone", "It can be undone if every trace is undone, here and everywhere. That is very hard with large things, but possible with a single one.", "any-change-counts"], ["No, unless nobody ever knew of the note", "Knowing has no part in it. The comparison is between the two ends of the world.", "needs-a-reader"]],
        solution: ["Way 1: magnet turned over, then turned back. At the end it points as at the start.", "Way 2: magnet never touched. At the end it points as at the start.", "The two ends are the same, down to the last atom. So the arrows add, and there are stripes."],
        sense: "With a flash of light that has flown off into the night this is hopeless. Nobody can bring every trace of it back.",
        because: "Ask somebody at the end to find out the hole. There is nothing left in the whole world that this person could examine.",
      };
    },
    (r) => {
      const third = r.chance(0.5), light = r.pick(["red", "green", "blue"]);
      return {
        question: `${capital(light)} light from a laser goes through two slits. A filter over slit 1 lets through only light that shakes up and down, one over slit 2 only light that shakes left and right. ${third ? "Then a third filter, halfway between the two at 45°, is put in front of the screen. What does the screen show?" : "What does the screen show?"}`,
        right: third ? ["Stripes, only with less light", "Behind the third filter all the light shakes alike. Nothing on it tells any more which slit it came by."] : ["No stripes, only a plain hill", "Each photon carries a note of its slit: the way it shakes. That is a trace, though nothing was pushed."],
        wrong: third ? [["No stripes, for the slits had marked the light already", "The mark was in the way it shakes. The third filter has replaced that by one and the same for all.", "any-change-counts"], ["Nothing, for crossed filters stop all light", "On either way the light meets only one of the two crossed filters. And of what comes out, half passes a filter at 45°.", "one-place-only"]] : [["Stripes, for filters are not detectors", "They need not be. The light itself carries the note away.", "needs-a-reader"], ["Stripes, but tilted halfway between the two", "Two arrows add only when the ends are alike in everything. Here the light at the screen differs.", "any-change-counts"]],
        solution: third ? ["Behind the slits each photon shakes up and down or left and right, depending on the slit.", "A filter at 45° lets through half of each kind, and what comes out shakes at 45° in both cases.", "So the ends are alike again, and the arrows add: stripes, with half the light."] : ["After slit 1 the light shakes up and down, after slit 2 left and right.", "One look through a filter could tell the slit. So the two ends differ.", "Square each and add: no stripes."],
        sense: "You can try this at home with a laser pointer and pieces of polarizing film. Never look into the beam.",
        because: third ? "Turn the third filter upright, and only light from slit 1 comes through. At 45° both slits have an equal share in every photon that passes." : "With light as a plain wave it comes out the same: two waves that shake at a right angle can never cancel each other.",
      };
    },
    (r) => {
      const [k, left] = r.pick([[3, "about two fifths"], [4, "nearly two thirds"], [5, "about three quarters"], [6, "about four fifths"]] as const);
      return {
        question: `Each electron scatters one photon with a wave ${k} times as long as the distance between the holes. The flash is a blur, and from it one can guess the hole, though one is often wrong. What does the screen show?`,
        right: ["Stripes that are weakened", `The trace tells the ways apart only in part, so the stripes are lost only in part. Here ${left} of their strength is left.`],
        wrong: [["No stripes at all, for there is a trace", "The trace is a poor one. After way 1 and after way 2 the light is similar, though not the same.", "any-change-counts"], ["Full stripes, for one cannot be sure of the hole", "Not being sure is not enough. For full stripes the light would have to be just the same for both holes.", "one-or-other"]],
        solution: ["Compare the light that flew off from hole 1 with the light from hole 2.", `With a wave ${k} times as long as the distance they are partly alike, and partly not.`, "The part that is alike keeps the arrows adding. The other part tells the way.", "So the screen shows a mixture: stripes on top of a plain hill."],
        sense: "The graph with the red lamp shows it. The knowledge of the hole and the stripes change places little by little.",
        because: "At a very short wave there are no stripes, and at a very long one they are perfect. In between nothing jumps, so there must be weakened ones.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [thing, move] = r.pick([["a tiny mirror", "bounces back a little"], ["a thin loose plate", "moves a little"], ["a speck of dust", "starts to drift"]] as const), it = thing.replace(/^a /, "the ");
      return {
        question: `On way 1 a photon is reflected by ${thing}, which ${move}. On way 2 it meets a fixed wall. ${who} works out that the kick is a thousand times smaller than the uncertainty that the momentum of ${it} had before. Can there be stripes?`,
        right: ["Yes, for nobody could find out from it whether it was kicked", "Before and after the kick its state is practically the same. So it holds no trace of the way."],
        wrong: [["No, for a kick is a kick, however small", "A kick leaves a trace only if the thing is different afterward. Here the difference drowns in what was uncertain before.", "any-change-counts"], ["No, for with a better instrument one could still measure it", "The uncertainty does not come from the instrument. It belongs to the state of the thing itself.", "better-tools"]],
        solution: [`Is the world different after way 1? ${capital(it)} has got a tiny kick.`, "But its momentum was uncertain a thousand times more than that. The state with the kick and the state without it are nearly the same.", "So the ends can hardly be told apart, and the arrows add: stripes."],
        sense: "Mirrors in real experiments are kicked by every photon, and still there are perfect stripes.",
        because: "It is the plate on rollers seen from the other side. Its place was sharp enough for the stripes, so its motion was too vague to give the hole away.",
      };
    },
    (r) => {
      const near = r.pick(["a hundredth of a millimeter", "a tenth of a millimeter"]);
      return {
        question: `This time the lamp does not stand at the holes but far behind them, ${near} in front of the screen. Every electron scatters a photon there. The light shows sharply where the electron is at that moment. Are there stripes?`,
        right: ["Yes, for so near to the screen the place says nothing about the hole", "To each spot there the electron may have come from either hole. The flash shows the spot, and not the way."],
        wrong: [["No, for every electron was seen", "It was seen, but at a place that belongs to both ways. The flash is the same whichever hole it came by.", "any-change-counts"], ["No, for the photon kicks it out of its stripe", "It does get a kick. But it is nearly there, and on so short a way it is hardly thrown off.", "one-place-only"]],
        solution: ["After way 1: electron at x, a photon from the place just in front of x.", "After way 2: electron at x, a photon from the very same place.", "The two ends are alike, so the arrows add: stripes."],
        sense: "The light does the work of the screen a moment too early. A screen also shows where the electron is, and the stripes are on it.",
        because: "Move the lamp slowly toward the holes. Only when the two ways have parted far enough for a flash to tell them apart do the stripes begin to fade.",
      };
    },
  ],
};

const theTrace: Idea = {
  id: "the-trace", name: "Is there a trace of the way?", concept: true,
  spot: "Lamps, marks, molecules or detectors stand somewhere in the machine, and you are asked whether there are stripes.",
  teach: [
    "Two paths lead through a snowy forest to the same hut. A visitor sits by the fire. Did he come by the left path or by the right one? If there is a line of footprints, the forest knows it, even if no one ever goes out to look. If both paths have been swept clean, nothing in the world knows it.",
    "For electrons this makes the difference. Footprints: two different ends, square each and add, a plain hill. No footprints: one end with two ways, add the arrows and then square, stripes. A photon that flew off, a molecule that was pushed, a switch inside an atom, all these are footprints.",
    "But a mark counts only if it tells the paths apart. A bell at the hut that rings for every visitor says nothing about the path. Neither do footprints that look the same on both.",
    "Some traces are blurred. Then you can guess the way and are sometimes wrong. The better one can guess, the weaker the stripes.",
  ],
  see: {
    demo: { plot: "flashcount" },
    guess: "Each electron scatters a photon. Two detectors catch the light, one near each hole. The slider says how often a flash ends up in the wrong one. At 0 the flash always names the right hole. At 50 it is no better than tossing a coin. Guess how much of the stripes is left at 5 and at 20.",
    saw: "At 0 nothing is left, and at 50 the stripes are perfect, though a photon was scattered every time. At 5 there are 44% of them left, and at 20 already 80%. So it is not the light itself that spoils the stripes. It is how well it tells the holes apart.",
  },
  plan: [
    "Write down the whole world after way 1: electron, photons, atoms, everything.",
    "Write down the whole world after way 2.",
    "Any difference between the two: square each and add, no stripes.",
    "No difference: add the arrows, then square, stripes.",
    "Do not ask who looks, or how strong the push was.",
  ],
  say: {
    ask: "Do the stripes vanish because someone looks at the electrons?",
    points: ["Nobody has to look. A lamp in a locked room does it just as well", "What counts is whether anything in the world ends up different for the two ways", "A mark that is the same for both ways does no harm", "Even a note inside an atom, without a push, is enough"],
    model: "No, people have nothing to do with it. What counts is whether the electron leaves something behind that is different for the two ways: a photon that flew off, a molecule that was pushed, a switched atom. If there is such a trace, the two ways end in different worlds, and then the chances add and there are no stripes, even if nobody ever looks. A mark that is the same for both holes does no harm at all.",
  },
  step: "Nobody needs to look",
  make: fromCases(TRACES),
};

/** Turning an uncertain length into an uncertain momentum by counting waves: on a stretch this long one cannot tell n waves from n + 1. */
const byCounting = (length: number) => { const carry = (waves: number) => PLANCK_H / (length / waves); return carry(41) - carry(40); };
/** The two kicks of the plate, straight from the slanted ways: how much of the momentum points down, once from the upper hole and once from the lower. */
const kicksApart = (p: number, d: number, L: number) => { const down = (from: number) => (p * from) / Math.hypot(L, from); return down(d / 2) - down(-d / 2); };
const KNOWN = [["An electron at a hole", [1e-7, 2e-7, 5e-7, 1e-6]], ["A plate with two holes", [1e-7, 5e-7, 1e-6, 2.5e-6]], ["An atom in a trap", [1e-8, 2e-8, 1e-7]], ["A speck of dust", [1e-6, 1e-5, 1e-4]], ["An electron in an atom", [1e-10, 2e-10, 5e-10]], ["A neutron between two walls", [1e-9, 1e-8, 1e-6]]] as const;
const BEAMS = [[0.005, [1, 2, 4], "Fast electrons"], [0.05, [0.25, 0.5, 1], "Electrons pushed by 600 volts"], [0.1, [1, 2, 5], "Helium atoms"], [0.01, [1, 2, 4], "Electrons"], [0.2, [2, 4, 5], "Slow neutrons"]] as const;

const theBargain: Idea = {
  id: "the-bargain", name: "What it costs to know the way",
  spot: "Someone wants to find the hole from a push, with light or with a moving plate, or a place and a momentum are to be known together.",
  teach: [
    "Listen to a very short click. You know exactly when it happened, but nobody can say what tone it was. Hold a long note, and the tone is clear, but now it has no exact moment. A tone needs many waves, and many waves take time. It is not your ears. It is what waves are.",
    "For an electron the wavelength tells the momentum: p = h/λ. If its wave fills only a short stretch Δx, one cannot count the waves on it better than to about one. That leaves the momentum open by about h/Δx. So Δx times Δp is about h, or more.",
    "Now use it on the lamp. Fine light has short waves, and short waves push hard. The push throws the electron off by d/λ stripes. To see the hole you need λ below d, and then it is thrown off by a stripe or more.",
    "And on the plate that rolls. Its two possible kicks differ by p d/L. To tell them apart, its momentum must be known at least that well. Then its place is uncertain by h L/(p d), and that is λ L/d, exactly one stripe. Every trick ends at the same price.",
  ],
  see: {
    demo: { plot: "redlamp" },
    guess: "Every electron meets one photon. You want at least half of the stripes back. How long must the wave of the light be, counted in distances between the holes: 1, 2 or between 3 and 4? Guess, then move the slider. Look also at how wide the flash is then.",
    saw: "At 2 there is nothing left, at 3 it is 41%, at 3.5 already 54%. By then the flash is a blur three and a half times as wide as the distance between the holes, and no longer shows the hole. There is no setting at which one gets both.",
  },
  plan: [
    "What is to be known, a place or a momentum? The other one is uncertain by at least about h divided by it.",
    "Momentum of the particle: p = h/λ. The part to the side is p times the slant.",
    "Compare with a stripe, λ L/d. A photon throws the electron off by d/λ stripes.",
    "The two kicks of the plate differ by p d/L, not by half of that.",
    "At the end ask: could one see the hole and keep the stripes? If it looks so, something is wrong.",
  ],
  say: {
    ask: "Why can't we just measure the kick of the plate very precisely and find out the hole that way?",
    points: ["The kicks from the two holes differ only a little, by p d/L", "To see this, the plate's momentum must be known that well", "Then its place is uncertain by at least h divided by that", "That is just one stripe, so the pattern is smeared out"],
    model: "We can. But then the momentum of the plate must be known very sharply before, or the small kick drowns. And a sharp momentum means a vague place. How vague? It comes out as just the distance from one bright stripe to the next. So the holes are a little higher for one electron and a little lower for the next, and bright stripes fall on dark ones. We know the hole, and the stripes are gone.",
  },
  step: "Now nature asks its price",
  before: { lesson: "diffraction", what: "why a wave that is squeezed through a narrow opening spreads out behind it" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const dUm = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6, 8]), nm = r.pick([100, 200, 250, 400, 500, 600, 750, 1000, 1500, 2000]), value = (dUm * 1000) / nm, what = r.pick(["electron", "atom"]);
        if (value < 0.05 || value === 1) return null;
        return {
          question: `Two holes are ${microns(dUm)} apart. A photon with a wavelength of ${num(nm)} nanometers bounces off an ${what} at one of them. By up to how many stripes does the hit throw the ${what} off on the screen?`,
          right: { value, why: `The kick is worth d/λ stripes. In nanometers: ${num(dUm * 1000)} / ${num(nm)} = ${num(value)}.` },
          wrong: [
            miss(1 / value, "The fraction is turned over. A shorter wave pushes harder, so λ stands below the line.", "upside-down", `${num(nm)} / ${num(dUm * 1000)} = ${num(1 / value)}`),
            miss(dUm / nm, "One length was in micrometers and the other in nanometers.", "lost-power", `${num(dUm)} / ${num(nm)} = ${num(dUm / nm)}`),
            miss(value * value, "The push goes evenly with 1/λ. There is no square in it.", "other-way-around", `(${num(dUm * 1000)} / ${num(nm)})² = ${num(value * value)}`),
          ],
          typed: { unit: "stripes", hint: "The shift divided by the width of a stripe is d/λ. Bring both lengths to the same unit." },
          solution: [`A photon pushes with up to h/λ. On the screen that throws the ${what} off by d/λ stripes.`, `d = ${microns(dUm)} = ${num(dUm * 1000)} nm.`, `${num(dUm * 1000)} / ${num(nm)} = ${num(value)} stripes.`],
          sense: value > 1 ? "With such light one can tell the hole, since the wave is shorter than the distance between the holes. And the stripes are smeared out." : value > 0.4 ? "The wave is longer than the distance between the holes, so the flash already shows the hole badly. And hardly anything is left of the stripes all the same." : `By the graph with the red lamp about ${num((100 * Math.sin(2 * Math.PI * value)) / (2 * Math.PI * value), 2)}% of the stripes are left. But the wave is ${num(1 / value)} times as long as the distance between the holes, so the flash hardly shows the hole.`,
          // With real numbers for the beam: how far off it lands, next to how far apart the stripes are.
          proof: () => { const [beam, L, d] = [5e-12, 1, dUm * 1e-6]; return ((L * (PLANCK_H / (nm * 1e-9))) / (PLANCK_H / beam)) / sideways(beam, L, d); },
        };
      }
      const [thing, lengths] = r.pick(KNOWN), dx = r.pick(lengths), dp = PLANCK_H / dx, back = r.chance(0.4), given = back ? round(dp, 2) : dx, value = PLANCK_H / given, unit = back ? "m" : "kg·m/s";
      return {
        question: back ? `The momentum of ${thing.toLowerCase()} is known to about ${num(given)} kg·m/s. To what length, at best, can its place be known then? (Δx Δp is at least about h = 6.6 × 10⁻³⁴.)` : `The place of ${thing.toLowerCase()} is known to about ${num(given)} m. How uncertain is its momentum at least? (Δx Δp is at least about h = 6.6 × 10⁻³⁴.)`,
        right: { ...as(unit)(miss(value, `The two spreads multiplied make at least h. So it is 6.6 × 10⁻³⁴ / ${below(given)} = ${num(value)} ${unit}.`, "")), text: `About ${num(value)} ${unit}` },
        wrong: r.shuffle([
          { ...miss(PLANCK_H * given, `You multiplied. But the product of both is h, so divide h by the one that is known.`, "upside-down", `6.6 × 10⁻³⁴ × ${num(given)} = ${num(PLANCK_H * given)}`), text: `About ${num(PLANCK_H * given)} ${unit}` },
          { ...miss(value * 1000, "A power of ten went astray. When you divide, the powers are subtracted.", "lost-power", `${num(value)} became ${num(value * 1000)}`), text: `About ${num(value * 1000)} ${unit}` },
          { ...miss(value / 1000, "A power of ten went astray. When you divide, the powers are subtracted.", "lost-power", `${num(value)} became ${num(value / 1000)}`), text: `About ${num(value / 1000)} ${unit}` },
          { ...miss(given, `You gave the other one the same digits. The two are not alike: only their product is fixed, and it is h.`, "stopped-early", `${num(given)} for both`), text: `About ${num(given)} ${unit}` },
          { ...miss(0, "This is no question of the instruments. For no thing at all can both be known as sharply as one likes.", "better-tools", "A good instrument finds it exactly"), text: "It can be known exactly, with a good instrument" },
        ]),
        solution: [`Δx Δp is at least about h.`, `One of them is known: ${back ? "Δp" : "Δx"} = ${num(given)} ${back ? "kg·m/s" : "m"}.`, `The other is at least h / ${below(given)} = ${num(value)} ${unit}.`],
        sense: thing.startsWith("An electron in an atom") ? (back ? "That is about the size of an atom. To squeeze the electron into less, one would have to give it more momentum. That is why atoms do not collapse." : "For something as light as an electron that is a lot. It is why atoms do not collapse.") : thing.includes("dust") ? "For dust nobody will ever notice a momentum that small. So in daily life the limit goes unseen." : "The sharper the one, the vaguer the other. Their product cannot get below about h.",
        proof: () => (back ? solve((q) => given - byCounting(q), value / 100, value * 100) : byCounting(given)),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 3), [nm, ds, who] = r.pick(BEAMS), dUm = r.pick(ds), d = dUm * 1e-6, l = nm * 1e-9, L = r.pick([0.5, 0.8, 1, 1.5, 2]), p = PLANCK_H / l, x = (l * L) / d;
      if (kind === 0) {
        const value = (p * d) / L;
        return {
          question: `${who} with a momentum of ${num(p)} kg·m/s go through a plate with two holes ${microns(dUm)} apart and land in the middle of a screen ${num(L)} m away. The plate gets one kick from the upper hole and another from the lower one. By how much do the two kicks differ?`,
          right: { value, text: `${num(value)} kg·m/s`, why: `From d/2 on one side to d/2 on the other is a whole d. So it is p d/L = ${num(p)} × ${num(d)} / ${num(L)} = ${num(value)}.` },
          wrong: r.shuffle([
            as("kg·m/s")(miss(value / 2, "That is the kick from one hole. From the other hole it is just as large the other way, so they differ by twice that.", "one-place-only", `p d / (2 L) = ${num(value / 2)}`)),
            as("kg·m/s")(miss(p, "That is the whole momentum. Nearly all of it points forward. Only the small part up or down kicks the plate to the side.", "stopped-early", `p = ${num(p)}`)),
            as("kg·m/s")(miss((p * L) / d, "The slant is d/L, and you took L/d. The part to the side cannot be larger than the whole.", "upside-down", `p L / d = ${num((p * L) / d)}`)),
            as("kg·m/s")(miss((value * d) / L, "The slant d/L went in twice. The part of p to the side is p times the slant, once.", "other-way-around", `p (d/L)² = ${num((value * d) / L)}`)),
            as("kg·m/s")(miss(value / 1000, "A power of ten went astray. A micrometer is 10⁻⁶ m.", "lost-power", `${num(value)} became ${num(value / 1000)}`)),
          ]),
          solution: [`From the upper hole to the middle of the screen it goes d/2 down on the way L. So of p the share d/(2 L) points down: ${num(value / 2)}.`, "From the lower hole the same share points up. The plate gets the opposite kick each time.", `The two differ by p d/L = ${num(p)} × ${num(d)} / ${num(L)} = ${num(value)} kg·m/s.`],
          sense: "A grain of sand that creeps along by one millimeter in a million years has far more momentum than that.",
          proof: () => kicksApart(p, d, L),
        };
      }
      if (kind === 1) {
        const [value, unit] = handy(x), f = value / x;
        return {
          question: `${who} with a wavelength of ${num(nm)} nm fly through a plate with two holes ${microns(dUm)} apart, toward a screen ${num(L)} m away. The plate can roll, and its momentum is known just well enough to tell from its kick which hole was used. How uncertain is its place then, in ${unit}?`,
          right: { value, why: `The kicks differ by p d/L, so the place is uncertain by h L/(p d) = λ L/d = ${num(x)} m, or ${num(value)} ${unit}. That is just one stripe.` },
          wrong: [
            miss(value * 2, "You used the kick of one hole, p d/(2 L). What must be told apart are the two kicks, and they differ by twice that.", "one-place-only", `h / (p d / (2 L)) = ${num(2 * x)} m`),
            miss(value * 1000, "A step between nanometers, micrometers and meters went astray.", "lost-power", `${num(x)} m written as ${num(value * 1000)} ${unit}`),
            miss(dUm * 1e-6 * f, "That is the distance between the holes. How uncertain the plate gets is another length, h divided by the difference of the kicks.", "stopped-early", `d = ${num(dUm)} micrometers`),
          ],
          typed: { unit, hint: "Difference of the kicks: p d/L, with p = h/λ. Then Δx = h/Δp." },
          solution: ["To tell the holes apart, the plate's momentum must be known to Δp = p d/L.", "Then its place is uncertain by Δx = h/Δp = h L/(p d).", "h/p is the wavelength, so this is λ L/d.", `${num(l)} × ${num(L)} / ${below(d)} = ${num(x)} m, or ${num(value)} ${unit}.`],
          sense: "It is exactly the distance from one bright stripe to the next. So bright ones fall on dark ones, and the pattern is gone.",
          proof: () => f * solve((q) => kicksApart(p, d, L) - byCounting(q), x / 100, x * 100),
        };
      }
      if (kind === 2) {
        const nmLight = r.pick([200, 400, 500, 600, 800, 1000, 2000]), shift = (L * l) / (nmLight * 1e-9), [value, unit] = handy(shift), f = value / shift;
        return {
          question: `${who} have a wavelength of ${num(nm)} nm. Just behind the holes one of them is hit by a photon of ${num(nmLight)} nm, and gets about its whole momentum to the side. How far off does it land on a screen ${num(L)} m away, in ${unit}?`,
          right: { value, why: `The direction changes by ${num(nm)} / ${num(nmLight)} = ${num(nm / nmLight)}, and times ${num(L)} m that is ${num(shift)} m, or ${num(value)} ${unit}.` },
          wrong: [
            miss(value / L, "That is the change of direction, or what it makes on 1 m. The distance to the screen still has to come in.", "stopped-early", `${num(nm)} / ${num(nmLight)} = ${num(nm / nmLight)}`),
            miss(value * 1000, "The digits are right. A step between units went astray.", "lost-power", `${num(shift)} m written as ${num(value * 1000)} ${unit}`),
            miss(x * f, "That is the distance between two stripes. The shift does not depend on the distance of the holes.", "stopped-early", `λ L/d = ${num(x)} m`),
            miss(value / 2, "About the whole momentum of the photon goes to the side, not half of it.", "one-place-only", `½ × ${num(value, 4)} = ${num(value / 2)}`),
          ],
          typed: { unit, hint: "Sideways momentum h/λ of the light, forward momentum h/λ of the particle. Their ratio is the change of direction." },
          solution: [`Push to the side: h divided by ${num(nmLight)} nm. Momentum forward: h divided by ${num(nm)} nm.`, `Divide the one by the other, and h cancels: ${num(nm)} / ${num(nmLight)} = ${num(nm / nmLight)}. This is the change of direction.`, `On ${num(L)} m it makes ${num(nm / nmLight)} × ${num(L)} = ${num(shift)} m, or ${num(value)} ${unit}.`],
          sense: `The stripes are ${num(x * f)} ${unit} apart here. So the hit moves it by ${num(shift / x)} ${shift / x > 1.005 ? "stripes, and the pattern is smeared" : shift / x > 0.995 ? "stripe, and the pattern is smeared" : "of a stripe"}.`,
          proof: () => { const side = PLANCK_H / (nmLight * 1e-9), on = p; let at = 0; for (let i = 0; i < 500; i++) at += ((side / on) * L) / 500; return at * f; },
        };
      }
      const part = r.pick([[10, "a tenth"], [5, "a fifth"], [4, "a quarter"], [20, "a twentieth"], [8, "an eighth"]] as const), hole = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 2.5, 4]), value = part[0] * hole;
      return {
        question: `Two holes are ${microns(hole)} apart. A photon bounces off an electron and must not throw it off by more than ${part[1]} of a stripe. How long must its wave be at least, in micrometers?`,
        right: { value, why: `The hit is worth d/λ stripes. For ${part[1]} of a stripe λ must be ${part[0]} times d: ${part[0]} × ${num(hole)} = ${microns(value)}.` },
        wrong: [
          miss(hole / part[0], "Such short waves push very hard. A gentle push needs a long wave.", "upside-down", `${num(hole)} / ${part[0]} = ${num(hole / part[0])}`),
          miss(hole, "With λ equal to d the hit is worth a whole stripe.", "stopped-early", `λ = d = ${num(hole)}`),
          miss(value / 2, "Half of that wave pushes twice as hard.", "other-way-around", `½ × ${num(value)} = ${num(value / 2)}`),
        ],
        typed: { unit: "micrometers", hint: "The hit is worth d/λ stripes. Set this equal to the share that is allowed." },
        solution: ["A hit throws the electron off by d/λ stripes.", `This may be 1/${part[0]} at most, so λ must be at least ${part[0]} × d.`, `λ = ${part[0]} × ${num(hole)} = ${microns(value)}.`],
        sense: `But then the flash is a blur ${part[0]} times as wide as the distance between the holes. Nobody can tell the hole from it.`,
        proof: () => solve((q) => ((PLANCK_H / (q * 1e-6)) / (PLANCK_H / 5e-12)) / sideways(5e-12, 1, hole * 1e-6) - 1 / part[0], hole / 100, hole * 1000),
      };
    }
    const kind = r.int(0, 2), [nm, ds, who] = r.pick(BEAMS), dUm = r.pick(ds), d = dUm * 1e-6, l = nm * 1e-9, L = r.pick([0.5, 0.8, 1, 1.5, 2]), p = PLANCK_H / l, x = (l * L) / d;
    if (kind === 0) {
      const [k, part] = r.pick([[10, "a tenth"], [5, "a fifth"], [4, "a quarter"], [20, "a twentieth"], [8, "an eighth"], [50, "a fiftieth"], [3, "a third"]] as const), mass = r.pick(["1 g", "20 g", "1 kg", "5 kg"]);
      return {
        question: `${who} with a wavelength of ${num(nm)} nm make stripes behind two holes ${microns(dUm)} apart, on a screen ${num(L)} m away. To keep the stripes sharp, the plate (${mass}) must stay in place to within ${part} of a stripe. Then its momentum is uncertain. How many times as large as the difference between the two kicks is this uncertainty, at least?`,
        right: { value: k, why: `A place known to λ L/d would leave Δp = p d/L, just the difference of the kicks. ${capital(part)} of that length means ${k} times the momentum.` },
        wrong: [
          miss(1 / k, "Turned over. The sharper the place, the larger the uncertainty of the momentum.", "upside-down", `1/${k} = ${num(1 / k)}`),
          miss(1, "That would be a place known to a whole stripe. Here it is known better.", "one-place-only", "Δp = p d/L"),
          miss(k * k, "The two spreads multiplied make h. There is no square in that.", "other-way-around", `${k}² = ${k * k}`),
          miss(2 * k, "The two kicks differ by p d/L. You compared with the kick of one hole, which is half of that.", "one-place-only", `2 × ${k} = ${2 * k}`),
        ],
        typed: { unit: "times", hint: "One stripe is λ L/d, and h divided by it is p d/L. What happens to Δp if Δx is a fraction of a stripe?" },
        solution: [`The place: Δx = 1/${k} × λ L/d.`, `The momentum: Δp = h/Δx = ${k} × h d/(λ L) = ${k} × p d/L, since h/λ = p.`, `The two kicks differ by p d/L. So the uncertainty is ${k} times that.`],
        sense: `The kick drowns, and nobody can read off the hole. The mass of ${mass} has no part in it, and neither have the other numbers.`,
        proof: () => byCounting(x / k) / kicksApart(p, d, L),
      };
    }
    if (kind === 1) {
      const share = r.pick([2, 4, 5, 10]), w = d / share, spread = (l * L) / w, [value, unit] = handy(spread), f = value / spread;
      return {
        question: `Someone manages to find out where an electron is at the plate, to within ${num(w * 1e9)} nm. The two holes are ${microns(dUm)} apart, so this tells the hole. The electrons have a wavelength of ${num(nm)} nm, and the screen is ${num(L)} m away. Over how wide a stretch of the screen is the place where it lands spread out, at least, in ${unit}?`,
        right: { value, why: `Sideways its momentum is uncertain by h/Δx, forward it is h/λ. The slant is λ/Δx = ${num(l / w)}, and times ${num(L)} m that is ${num(spread)} m, or ${num(value)} ${unit}.` },
        wrong: [
          miss(x * f, `That is the distance between two stripes, λ L/d. Here the place is known much better than to d, so the spread is larger.`, "stopped-early", `λ L/d = ${num(x)} m`),
          miss(value / (share * share), "You divided where you should multiply. The better the place is known, the wider it spreads.", "other-way-around", `λ L/d = ${num(x * f)} ${unit}`, `${num(x * f)} / ${share} = ${num(value / (share * share))}`),
          miss(value * 1000, "The digits are right. A step between units went astray.", "lost-power", `${num(spread)} m written as ${num(value * 1000)} ${unit}`),
          miss(w * f, "That is how well the place was known at the plate. On the way to the screen the uncertain momentum spreads it out.", "stopped-early", `It stays within ${num(w * 1e9)} nm`),
        ],
        typed: { unit, hint: "Δp = h/Δx to the side, p = h/λ forward. The slant is the one divided by the other." },
        solution: [`Sideways momentum: uncertain by at least h/Δx, with Δx = ${num(w)} m.`, `Forward momentum: h/λ, with λ = ${num(l)} m.`, `Slant: (h/Δx) / (h/λ) = λ/Δx = ${num(l / w)}. The h cancels.`, `On ${num(L)} m that makes ${num(l / w)} × ${num(L)} = ${num(spread)} m, or ${num(value)} ${unit}.`],
        sense: `The stripes are ${num(x * f)} ${unit} apart, so it is spread over ${share} of them. The hole is known, and the stripes are gone.`,
        proof: () => (f * L * byCounting(w)) / p,
      };
    }
    const grams = r.pick([0.001, 0.01, 0.1, 1, 10]), M = grams / 1000, v = (p * d) / L / M;
    return {
      question: `${who} with a wavelength of ${num(nm)} nm go through a plate of ${num(grams)} g with two holes ${microns(dUm)} apart. The screen is ${num(L)} m away. How finely must one know the speed of the plate, to tell from its kick which hole was used? (h = 6.6 × 10⁻³⁴)`,
      right: { value: v, text: `To about ${num(v, 2)} m/s`, why: `p = h/λ = ${num(p)}, the kicks differ by p d/L = ${num((p * d) / L)}, and divided by ${num(M)} kg that is ${num(v, 2)} m/s.` },
      wrong: r.shuffle([
        { ...miss(p / M, "You used the whole momentum. Only the small part up or down, d/L of it, kicks the plate to the side.", "one-place-only", `p / M = ${num(p / M, 2)} m/s`), text: `To about ${num(p / M, 2)} m/s` },
        { ...miss(v / 1000, "The mass went in as grams. It must be in kilograms.", "lost-power", `${num((p * d) / L)} / ${num(grams)} = ${num(v / 1000, 2)}`), text: `To about ${num(v / 1000, 2)} m/s` },
        { ...miss(-1, "It does get a kick, for momentum is never lost. It is only very small.", "big-is-exempt", "A plate is too heavy to be kicked by an electron"), text: "It cannot be told at all, for a plate gets no kick" },
        { ...miss(v / 2, "That is the kick from one hole. The two kicks point opposite ways, so they differ by twice that.", "one-place-only", `p d / (2 L M) = ${num(v / 2, 2)} m/s`), text: `To about ${num(v / 2, 2)} m/s` },
        { ...miss((p * L) / d / M, "The slant is d/L, and you took L/d. The part to the side cannot be larger than the whole.", "upside-down", `p L / (d M) = ${num((p * L) / d / M, 2)} m/s`), text: `To about ${num((p * L) / d / M, 2)} m/s` },
      ]),
      solution: [`Momentum of each one: p = h/λ = 6.6 × 10⁻³⁴ / ${below(l)} = ${num(p)}.`, `The two kicks differ by p d/L = ${num(p)} × ${num(d)} / ${num(L)} = ${num((p * d) / L)}.`, `As a speed of the plate: ${num((p * d) / L)} / ${below(M)} = ${num(v, 2)} m/s.`],
      sense: `At that speed it would need ${num(1e-10 / v / 3.16e7, 2)} years to move by the width of an atom. Even if one could measure that, the plate's place would then be uncertain by one stripe.`,
      proof: () => kicksApart(p, d, L) / M,
    };
  },
};

/** All the notes one can write for this many questions, with 1 for yes and 0 for no. */
const allNotes = (questions: number) => Array.from({ length: 2 ** questions }, (_, i) => Array.from({ length: questions }, (_, q) => (i >> q) & 1));
/** Asks both sides every two different questions, and counts how often a note gives the same answer. */
const agrees = (note: readonly number[]) => { let same = 0, all = 0; for (let i = 0; i < note.length; i++) for (let j = 0; j < note.length; j++) if (i !== j) { all++; if (note[i] === note[j]) same++; } return same / all; };
const spoken = (note: readonly number[]) => note.map((a) => (a ? "yes" : "no")).join(", ");
const pairsOf = (n: number) => (n * (n - 1)) / 2;
/** Light that shakes in one direction is two waves that turn opposite ways. A turned filter shifts one of them ahead and the other one back. */
const throughFilter = (degrees: number) => shaken([[0.5, degrees], [0.5, -degrees]]);
const COUNT_WORDS = ["", "", "two", "three", "four", "five", "six", "seven"];

const theNotes: Idea = {
  id: "the-notes", name: "Can a note written beforehand do it?",
  spot: "Pairs of photons are asked questions far apart. You count how often they agree, and ask whether hidden gears or notes could explain it.",
  teach: [
    "Two friends play a game against you. You put them in separate rooms and ask each one of three questions, drawn by lot. Only yes or no is allowed. When both get the same question, they must always give the same answer. They may agree on anything before, but not talk during the game. How can they manage it? They must fix all three answers beforehand, a note such as yes, yes, no.",
    "Now watch what happens when their questions are different. Of three answers with only two kinds, two are always alike. So among the three pairs of questions at least one gives equal answers. The friends agree at least 1 time in 3, whatever they write. They cannot do less.",
    "Photons play this game too. Three positions of a filter are the questions, passing or not is the answer. With the same question they always agree. With different ones they agree only 1 time in 4, for the filters are turned by 60°, and cos² 60° is 1/4.",
    "Less than a third! So they do not carry a note. No hidden gears that were set at the start can do this, unless something tells the one, at once, what the other is being asked.",
  ],
  see: {
    demo: { plot: "malus" },
    guess: "This curve says how often the two sides agree if their filters are turned against each other by some angle. Notes must agree at least 1 time in 3 when three positions 60° apart are used. Guess what the curve says at 60°: 50%, 33% or 25%? Then look at 30° and 60° together: how often do the sides disagree?",
    saw: "At 60° they agree in 25% of all cases, less than any note can do. At 30° it is 75%, so they disagree in 25%. Two steps of 30° could then give 50% disagreement at most with notes. The curve says 75% at 60°. That is the same trick with two steps, and nature again goes beyond what notes can do.",
  },
  plan: [
    "What is asked: what a note can do, or what quantum mechanics says?",
    "Notes: write them down and count the pairs of questions with equal answers.",
    "With three questions the least is 1 in 3. Mixtures of notes cannot get below it.",
    "Quantum mechanics: equal answers with the chance cos² of the angle between the filters.",
    "Compare the two numbers. The difference is what an experiment looks for.",
  ],
  say: {
    ask: "Couldn't the two photons have agreed on everything when they were made, like twins with a secret plan?",
    points: ["They do not know which question will come, so the plan must hold an answer to each", "With three questions and two kinds of answers, two answers are alike", "So with different questions they would agree at least 1 time in 3", "They are found to agree only 1 time in 4"],
    model: "That is a good idea, and one can test it. The plan would have to hold an answer to each of the three questions, for they learn the question only on the way. There are only two kinds of answers, so two of the three are the same. Then, with different questions, they would agree at least one time in three. The experiment gives one time in four. So no plan made at the start can be behind it.",
  },
  step: "Going deeper: how to catch a note written beforehand",
  before: { lesson: "polarization", what: "how much light passes a filter that is turned by some angle, the cos² rule" },
  make: (r, level): Made | null => {
    const N = r.pick([240, 300, 480, 600, 900, 1200, 1800, 2400, 3000, 6000]);
    if (level === 1) {
      if (r.chance(0.55)) {
        const n = r.pick([3, 3, 4, 5]), note = r.pick(allNotes(n)), share = agrees(note), yes = note.reduce((a, b) => a + b, 0), value = N * share, equal = Math.round(share * pairsOf(n)), what = r.pick(["photons", "players in two rooms", "photons in a crystal experiment"]);
        if (share === 0 || !Number.isInteger(round(value, 9))) return null;
        return {
          question: `Suppose that ${num(N)} pairs of ${what} all carry the same note for ${COUNT_WORDS[n]} questions: ${spoken(note)}. The two sides of each pair are asked two different questions, drawn by lot. In about how many pairs do both sides give the same answer?`,
          right: { value: Math.round(value), why: `There are ${pairsOf(n)} ways to pick two different questions, and ${equal} of them ${equal === 1 ? "has" : "have"} equal answers. ${equal}/${pairsOf(n)} of ${num(N)} is ${num(value)}.` },
          wrong: [
            miss(N * (1 - share), "Those are the pairs that give different answers.", "stopped-early", `${pairsOf(n) - equal}/${pairsOf(n)} × ${num(N)} = ${num(N * (1 - share))}`),
            miss(N, "They carry the same note, so they agree on the same question. Here the questions are different.", "one-place-only", "The same note, so always the same answer"),
            miss(N / 2, "Yes or no is not a coin here. The note is given, so one can count.", "one-place-only", `Half of ${num(N)}`),
            miss((N * Math.max(yes, n - yes)) / n, "That is the share of the more common answer. The question is how often two of the answers are alike.", "stopped-early", `${Math.max(yes, n - yes)}/${n} × ${num(N)} = ${num((N * Math.max(yes, n - yes)) / n)}`),
          ],
          typed: { unit: "pairs", hint: `List all pairs of different questions: 1 and 2, 1 and 3, and so on. How many of the ${pairsOf(n)} have equal answers on the note?` },
          solution: [`The note says ${note.map((a, i) => `${i + 1}: ${a ? "yes" : "no"}`).join(", ")}.`, `Two different questions can be picked in ${pairsOf(n)} ways. ${equal === pairsOf(n) ? "All of them have equal answers, for the note says the same everywhere." : `The answers are alike for ${note.flatMap((a, i) => note.slice(i + 1).flatMap((b, j) => (a === b ? [`${i + 1} and ${i + j + 2}`] : []))).join(", ")}. That is ${equal}.`}`, `${equal}/${pairsOf(n)} × ${num(N)} = ${num(value)} pairs.`],
          sense: n === 3 ? (share === 1 ? "A note with three equal answers always agrees. Any other note for three questions agrees 1 time in 3." : "With three questions no note can agree less often than 1 time in 3.") : `With ${COUNT_WORDS[n]} questions and two kinds of answers some must be alike, whatever the note says.`,
          proof: () => { let same = 0; for (let k = 0; k < N * n * (n - 1); k++) { const i = k % n, j = (i + 1 + (Math.floor(k / n) % (n - 1))) % n; if (note[i] === note[j]) same++; } return same / (n * (n - 1)); },
        };
      }
      const angle = r.pick([15, 20, 22.5, 25, 30, 35, 40, 50, 60, 65, 70, 75]), share = throughFilter(angle), agree = r.chance(0.65), value = N * (agree ? share : 1 - share), cos = Math.cos((angle * Math.PI) / 180);
      return {
        question: `A crystal sends out pairs of photons that always agree when both filters stand the same way. Now one filter is turned by ${num(angle)}° against the other. In about how many of ${num(N)} pairs do the two sides ${agree ? "agree, both passing or both stopped" : "disagree, one passing and the other stopped"}?`,
        right: { value, why: `They agree with the chance cos² ${num(angle)}° = ${num(share)}. ${agree ? `Times ${num(N)} that is ${num(value)}.` : `So they disagree with ${num(1 - share)}, and times ${num(N)} that is ${num(value)}.`}` },
        wrong: [
          miss(N * (agree ? 1 - share : share), agree ? "Those are the pairs that disagree, with sin² of the angle." : "Those are the pairs that agree.", "stopped-early", `${num(agree ? 1 - share : share, 4)} × ${num(N)} = ${num(N * (agree ? 1 - share : share))}`),
          miss(N * (agree ? cos : 1 - cos), `The cosine is the arrow. The chance is its square.`, "arrow-or-square", `cos ${num(angle)}° = ${num(cos)}`),
          miss(N * (agree ? 1 - angle / 90 : angle / 90), "You let it go evenly with the angle. It goes with the square of the cosine, which changes slowly at first.", "other-way-around", `${num(angle)} / 90 = ${num(angle / 90)}`),
        ],
        typed: { unit: "pairs", hint: "The chance to agree is cos² of the angle between the filters." },
        solution: [`When one photon passes its filter, the other behaves like light that shakes in that direction.`, `It meets a filter turned by ${num(angle)}° and passes with the chance cos² ${num(angle)}° = ${num(cos, 4)}² = ${num(share)}.`, `If the first is stopped, the other is stopped too with the same chance. So they agree in ${num(share)} of all pairs.`, agree ? `${num(share, 4)} × ${num(N)} = ${num(value)}.` : `They disagree in 1 − ${num(share, 4)} = ${num(1 - share, 4)} of them: ${num(value)}.`],
        sense: "At 0° they always agree, at 90° never, and at 45° half of the time.",
        proof: () => { const across = Math.sin((angle * Math.PI) / 180) ** 2, along = (1 + Math.cos((2 * angle * Math.PI) / 180)) / 2; return N * (agree ? along : across); },
      };
    }
    if (level === 2) {
      if (r.chance(0.55)) {
        const s = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7]), value = N * (s + (1 - s) / 3);
        return {
          question: `Suppose that ${num(100 * s)}% of ${num(N)} photon pairs carry a note with three equal answers, and the rest notes with two equal answers and a different one. Each time the two sides are asked two different questions, drawn by lot. In how many pairs would they agree?`,
          right: { value, why: `The first kind always agrees: ${num(s * N)}. The second agrees 1 time in 3: ${num((1 - s) * N)} / 3 = ${num(((1 - s) * N) / 3)}. Together ${num(value)}.` },
          wrong: [
            miss(N / 3, "One in three is the least that notes can do. The notes with three equal answers agree every time.", "one-place-only", `${num(N)} / 3 = ${num(N / 3)}`),
            miss(s * N, "Those are only the notes with three equal answers. The others agree 1 time in 3.", "one-place-only", `${num(s)} × ${num(N)} = ${num(s * N)}`),
            miss(N * (s + (2 * (1 - s)) / 3), "Two of the three answers are equal, but that makes only one of the three pairs of questions.", "stopped-early", `2/3 × ${num((1 - s) * N)} = ${num((2 * (1 - s) * N) / 3)}`, `${num(s * N)} + ${num((2 * (1 - s) * N) / 3)} = ${num(N * (s + (2 * (1 - s)) / 3))}`),
            miss(N / 4, "That is what quantum mechanics foretells. The question is about notes.", "stopped-early", `cos² 60° × ${num(N)} = ${num(N / 4)}`),
          ],
          typed: { unit: "pairs", hint: "Make two groups. How often does a note like yes, yes, yes agree, and how often one like yes, no, yes?" },
          solution: [`With three equal answers the two sides agree whatever is asked: ${num(s)} × ${num(N)} = ${num(s * N)} pairs.`, "With a note like yes, yes, no only one of the three pairs of questions gives equal answers. So 1 time in 3.", `That makes ${num((1 - s) * N)} / 3 = ${num(((1 - s) * N) / 3)} pairs.`, `Together ${num(s * N)} + ${num(((1 - s) * N) / 3)} = ${num(value)}.`],
          sense: `It is more than a third, ${num(N / 3)}. Nature gives only a quarter, ${num(N / 4)}, so no such mixture will do.`,
          proof: () => N * (s * agrees([1, 1, 1]) + (1 - s) * ((agrees([1, 1, 0]) + agrees([0, 1, 0]) + agrees([0, 1, 1])) / 3)),
        };
      }
      const ask = r.int(0, 2), least = N * Math.min(...allNotes(3).map(agrees)), nature = N * throughFilter(60), value = [least, least - nature, nature][ask], who = r.pick(["A team sends", "Two students send", "A laboratory sends", "Some friends with a good crystal send"]);
      return {
        question: `${who} ${num(N)} photon pairs to two filters. The settings are drawn by lot from three directions, each at 60° to the others, and only pairs with different settings are counted here. ${["How many of them must agree at least, if the photons carry notes?", "Fewer agree than any notes would allow. How many fewer is that than the least for notes, if quantum mechanics is right?", "How many of them do agree, if quantum mechanics is right?"][ask]}`,
        right: { value, why: [`On every note at least one of the three pairs of questions has equal answers: ${num(N)} / 3 = ${num(least)}.`, `Notes: at least ${num(N)} / 3 = ${num(least)}. Quantum mechanics and nature: ${num(N)} / 4 = ${num(nature)}. That is ${num(least - nature)} fewer.`, `cos² 60° = 1/4, and a quarter of ${num(N)} is ${num(nature)}.`][ask] },
        wrong: [
          [miss(nature, "That is what quantum mechanics foretells. Notes cannot get so low.", "stopped-early", `${num(N)} / 4 = ${num(nature)}`), miss(0, "All three answers would have to be different. But there are only two kinds, yes and no.", "one-place-only", "The notes could be made so that they never agree"), miss(N / 2, "By chance alone it would be half. But notes can do less than that, down to a third.", "one-place-only", `${num(N)} / 2 = ${num(N / 2)}`)],
          [miss(least, "That is the least number for notes. The question is how far nature stays below it.", "stopped-early", `${num(N)} / 3 = ${num(least)}`), miss(nature, "That is the number that agree. The question is by how much it falls short.", "stopped-early", `${num(N)} / 4 = ${num(nature)}`), miss(N / 2 - nature, "Notes need not agree half of the time. They can go down to a third.", "one-place-only", `${num(N / 2)} − ${num(nature)} = ${num(N / 2 - nature)}`)],
          [miss(least, "That is the least that notes could do. Quantum mechanics foretells fewer.", "note-in-pocket", `${num(N)} / 3 = ${num(least)}`), miss(N / 2, "cos 60° is ½, but the chance is its square.", "arrow-or-square", `½ × ${num(N)} = ${num(N / 2)}`), miss(N * 0.75, "Those are the pairs that disagree, with sin² 60°.", "stopped-early", `¾ × ${num(N)} = ${num(N * 0.75)}`)],
        ][ask],
        typed: { unit: "pairs", hint: ["Three answers, two kinds. How many of the three pairs of questions must have equal answers?", "Work out two numbers: the least for notes, and cos² 60° for nature.", "The chance to agree is cos² of the angle between the filters."][ask] },
        solution: [["A note must hold an answer to each of the three questions.", "Yes and no are only two kinds, so two of the three answers are alike.", `Of the three ways to pick two different questions at least one gives equal answers. ${num(N)} / 3 = ${num(least)}.`], [`Notes: at least one of three pairs of questions has equal answers, so at least ${num(N)} / 3 = ${num(least)}.`, `Quantum mechanics: cos² 60° = 1/4, so ${num(nature)}. The experiments agree with this.`, `${num(least)} − ${num(nature)} = ${num(least - nature)}.`], ["When the one photon passes, the other behaves like light that shakes in that direction.", "It meets a filter turned by 60°, and passes with the chance cos² 60° = ½² = 1/4. If the one is stopped, the other is stopped too in 1 case out of 4.", `A quarter of ${num(N)} is ${num(nature)}.`]][ask],
        sense: "With some thousands of pairs the difference between a third and a quarter is far larger than any scatter by chance.",
        proof: () => { let same = N; for (const note of allNotes(3)) same = Math.min(same, N * agrees(note)); const q = N * (1 - Math.sin(Math.PI / 3) ** 2); return [same, same - q, q][ask]; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [steps, angle] = r.pick([[2, 10], [2, 15], [2, 20], [2, 22.5], [2, 25], [2, 30], [3, 10], [3, 15], [3, 20], [3, 25], [4, 10], [4, 15], [4, 20]] as const), small = Math.round(N * (1 - throughFilter(angle))), most = steps * small, nature = Math.round(N * (1 - throughFilter(steps * angle))), ask = r.chance(0.5), value = ask ? most : nature - most;
      return {
        question: `When both filters stand the same way, the two sides always agree. Turned by ${num(angle)}° against each other, they disagree in about ${num(small)} of ${num(N)} pairs. Suppose the photons carry notes. ${ask ? `In how many of ${num(N)} pairs can they disagree at most, when the filters are turned by ${num(steps * angle)}°?` : `Then ${steps} steps of ${num(angle)}° can bring at most ${steps} times as many. By how many pairs does quantum mechanics go beyond that, when the filters are turned by ${num(steps * angle)}°? (It says sin² of the angle.)`}`,
        right: { value, why: ask ? `To differ at the ends, a note must change in at least one of the ${steps} steps. Each step has ${num(small)} changes, so at most ${steps} × ${num(small)} = ${num(most)}.` : `sin² ${num(steps * angle)}° × ${num(N)} = ${num(nature)}, and notes allow at most ${num(most)}. The difference is ${num(value)}.` },
        wrong: ask ? [
          miss(nature, "That is what quantum mechanics says, and nature too. Notes cannot do that much.", "stopped-early", `sin² ${num(steps * angle)}° × ${num(N)} = ${num(nature, 4)}`),
          miss(small, "At each step other notes may change. So the changes can add up.", "one-place-only", `The same as for ${num(angle)}°: ${num(small)}`),
          miss(N, "They could disagree every time only if every note changed on the way. The counts for the small angle do not allow that.", "one-place-only", `All ${num(N)}`),
          miss(small * steps * steps, "Notes add up evenly with the steps, not with the square. It is quantum mechanics that grows nearly with the square.", "other-way-around", `${steps}² × ${num(small)} = ${num(small * steps * steps)}`),
        ] : [
          miss(nature, "That is the whole number for quantum mechanics. Take away what notes could do.", "stopped-early", `sin² ${num(steps * angle)}° × ${num(N)} = ${num(nature, 4)}`),
          miss(most, "That is the most that notes could do. The question is how far quantum mechanics goes beyond it.", "stopped-early", `${steps} × ${num(small)} = ${num(most)}`),
          miss(nature - small, `You compared with a single step. Notes may change at each of the ${steps} steps.`, "one-place-only", `${num(nature, 4)} − ${num(small)} = ${num(nature - small, 4)}`),
        ],
        typed: { unit: "pairs", hint: ask ? `Go from the first position to the last in ${steps} steps. A note whose ends differ must have changed somewhere on the way.` : `First sin² ${num(steps * angle)}° times the number of pairs. Then take away the most that notes allow.` },
        solution: ask ? [`Think of ${steps + 1} questions: 0°, ${Array.from({ length: steps }, (_, i) => `${num((i + 1) * angle)}°`).join(", ")}. A note has an answer to each.`, `If the answers to the first and the last differ, the answer must have changed in at least one of the ${steps} steps.`, `In each step ${num(small)} of the ${num(N)} notes change.`, `So at most ${steps} × ${num(small)} = ${num(most)} can differ at the ends.`] : [`Quantum mechanics: sin² ${num(steps * angle)}° = ${num(1 - throughFilter(steps * angle), 4)}, times ${num(N)} that is about ${num(nature)}.`, `Notes: ends that differ need a change in at least one of the ${steps} steps, and each step has only ${num(small)}. At most ${num(most)}.`, `${num(nature, 4)} − ${num(most)} = ${num(value, 4)}.`],
        sense: "For small angles sin² grows with the square of the angle, and notes can only add up evenly. That is where the two part.",
        // Fill in the notes one by one: in every step other notes change. Then count those whose ends differ, and make sure that no kind of note does better.
        proof: () => {
          const changes = (note: number[]) => note.slice(1).filter((a, i) => a !== note[i]).length;
          if (allNotes(steps + 1).some((note) => note[0] !== note[steps] && changes(note) < 1)) return 0;
          let differ = 0;
          for (let s = 0; s < steps; s++) for (let i = 0; i < 1000; i++) differ += small / 1000;
          return ask ? differ : N * Math.sin((steps * angle * Math.PI) / 180) ** 2 - differ;
        },
      };
    }
    if (kind === 1) {
      const percent = r.pick([25, 26, 28, 30, 40, 45, 50, 55, 60, 65, 70, 80]), possible = percent >= 34, value = ((3 * percent) / 100 - 1) * 50;
      return {
        question: `In an experiment with three filter positions the two sides agree in ${percent}% of the pairs with different settings. ${r.pick(["Someone", "A student", "A friend"])} wants to explain it with notes: a share s of notes with three equal answers, which always agree, and the rest with two equal answers, which agree 1 time in 3. How large must s be, in percent, with its sign?`,
        right: { text: `${num(value)}%${possible ? "" : ", which is impossible"}`, value, why: `s + (1 − s)/3 = ${num(percent / 100)} gives s = (3 × ${num(percent / 100)} − 1)/2 = ${num(value / 100)}. ${possible ? "Such a mixture exists." : "A share below zero does not exist, so no notes can do it."}` },
        wrong: r.shuffle([
          { ...miss(percent, `Then the other notes would never agree. But each of them agrees 1 time in 3.`, "one-place-only", `s = ${percent}%`), text: `${percent}%` },
          { ...miss(3 * percent - 100, `You solved for s and lost the 2: s − s/3 is two thirds of s, not one third.`, "one-place-only", `3 × ${percent} − 100 = ${num(3 * percent - 100)}`), text: `${num(3 * percent - 100)}%${possible ? "" : ", which is impossible"}` },
          { ...miss(percent / 3, "You divided by three. But the two kinds of notes have to be added: s + (1 − s)/3.", "stopped-early", `${percent} / 3 = ${num(percent / 3)}`), text: `${num(percent / 3)}%` },
          { ...miss(100 - percent, "That is how often they disagree.", "stopped-early", `100 − ${percent} = ${100 - percent}`), text: `${100 - percent}%` },
        ]),
        solution: [`Those with three equal answers always agree: s. The others agree 1 time in 3: (1 − s)/3.`, `Together s + (1 − s)/3 = ${num(percent / 100)}. Multiply by 3: 3 s + 1 − s = ${num((3 * percent) / 100)}.`, `2 s = ${num((3 * percent) / 100)} − 1 = ${num((3 * percent) / 100 - 1)}, so s = ${num(value / 100)}, or ${num(value)}%.`, possible ? "That is a share between 0 and 100%, so notes could explain this result." : "A share below zero makes no sense. So no mixture of notes can explain this result."],
        sense: "At 33.3% the share is just zero. Below that, notes are ruled out. For filters 60° apart nature gives 25%.",
        proof: () => 100 * solve((s) => s * agrees([0, 0, 0]) + (1 - s) * agrees([1, 0, 1]) - percent / 100, -1, 1.5),
      };
    }
    const n = r.pick([4, 5, 6, 7]), M = n === 7 ? r.pick([210, 420, 840, 1050, 2100, 4200]) : N, least = Math.min(...allNotes(n).map(agrees)), value = M * least, nature = (M * (n - 2)) / (2 * (n - 1)), half = Math.floor(n / 2), same = pairsOf(half) + pairsOf(n - half);
    if (!Number.isInteger(round(value, 9))) return null;
    return {
      question: `In a new test the filters have ${COUNT_WORDS[n]} positions instead of three. The two sides always agree when they stand the same way. ${num(M)} pairs meet different positions, drawn by lot. In how many of them would the two sides have to agree at least, if they carried notes?`,
      right: { value, why: `The fewest equal pairs come from ${half} answers of one kind and ${n - half} of the other: ${same} of ${pairsOf(n)} pairs of questions. ${same}/${pairsOf(n)} × ${num(M)} = ${num(value)}.` },
      wrong: [
        miss(M / 3, "A third is the least for three questions. Here there are more, so count anew.", "stopped-early", `${num(M)} / 3 = ${num(M / 3)}`),
        miss(M / pairsOf(n), `At least one pair of questions with equal answers is true, but with ${COUNT_WORDS[n]} questions there must be more of them.`, "one-place-only", `1/${pairsOf(n)} × ${num(M)} = ${num(M / pairsOf(n))}`),
        miss(M / 2, "Half would be pure chance. A clever note can do less than that.", "one-place-only", `${num(M)} / 2 = ${num(M / 2)}`),
        miss(M * (1 - least), "Those are the pairs that may differ at most.", "stopped-early", `${pairsOf(n) - same}/${pairsOf(n)} × ${num(M)} = ${num(M * (1 - least))}`),
      ],
      typed: { unit: "pairs", hint: `Which note has the fewest equal pairs: ${n} yes, or yes and no mixed as evenly as possible? Count its pairs.` },
      solution: [`Two different questions can be picked in ${n} × ${n - 1} / 2 = ${pairsOf(n)} ways.`, `Equal answers are fewest when yes and no are mixed as evenly as possible: ${half} of one kind and ${n - half} of the other.`, `Pairs of the same kind: ${pairsOf(half)} + ${pairsOf(n - half)} = ${same}.`, `So at least ${same} of ${pairsOf(n)}: ${num(M)} × ${same} / ${pairsOf(n)} = ${num(value)}.`],
      // For directions spread evenly over the half turn the average of cos² over all different pairs is (n − 2)/(2 (n − 1)), and no other choice brings it lower.
      sense: n % 2 ? `With the positions spread evenly over half a turn, quantum mechanics gives ${n - 2}/${2 * (n - 1)} of all pairs, about ${num(Math.round(nature))}. That is again fewer than notes allow, but the gap is smaller than with three positions.` : `With the positions spread evenly over half a turn, quantum mechanics gives ${num(nature)} too, just this limit and no less. So this test could not catch the notes. The one with three positions can.`,
      proof: () => { let fewest = 1; for (let yes = 0; yes <= n; yes++) { let equal = 0; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (i < yes === j < yes) equal++; fewest = Math.min(fewest, equal / pairsOf(n)); } return M * fewest; },
    };
  },
};

export const coach: LessonCoach = {
  lesson: "the-only-mystery", mistakes,
  ideas: [arrowsThenSquare, stripeWidth, booksBalance, wholeAndWavy, theTrace, theBargain, theNotes],
  questions: {
    // With only gap 1 open, a boat records an intensity of 16, with only gap 2 open 9. Both open, exactly out of step.
    n95369: {
      idea: "arrows-then-square", level: 1,
      typed: [
        { value: 25, why: "You added the intensities. But at the boat it is the heights of the two waves that add, and here one lifts while the other lowers.", mistake: "squared-first", work: ["16 + 9 = 25"] },
        { value: 49, why: "That would be right in step, crest on crest. Here the two are out of step and work against each other.", mistake: "lost-lag", work: ["4 + 3 = 7", "7² = 49"] },
        { value: 7, why: "You took the difference of the intensities. The heights are what subtract, and they are the roots, 4 and 3.", mistake: "arrow-or-square", work: ["16 − 9 = 7"] },
      ],
      solution: ["An intensity is the square of a height. So the heights are √16 = 4 and √9 = 3.", "Out of step means that one wave has its trough where the other has its crest. The heights work against each other: 4 − 3 = 1.", "Now back to the intensity: 1² = 1."],
      sense: "It is less than either gap gives alone. Close one gap, and the boat bobs harder again.",
    },
    // Slower electrons, wavelength 0.05 nm, slits 250 nm apart, screen 0.3 m away.
    "1klm2ol": {
      idea: "stripe-width", level: 2,
      typed: [
        { value: 60000, why: "Those are nanometers. One micrometer is 1,000 nanometers, so divide by 1,000.", mistake: "lost-power", work: ["0.00006 m = 60,000 nm"] },
        { value: 0.06, why: "Those are millimeters. In micrometers it is 1,000 times as many.", mistake: "lost-power", work: ["0.00006 m = 0.06 mm"] },
        { value: 200, why: "That is the angle from stripe to stripe, in millionths. The distance to the screen, 0.3 m, still has to come in.", mistake: "stopped-early", work: ["0.05 / 250 = 0.0002"] },
        { value: 30, why: "Halfway one way is half a wave longer, and there it is dark. From bright to bright is a whole λ L/d.", mistake: "one-place-only", work: ["½ × 60 = 30"] },
      ],
      solution: ["The bright stripes are λ L/d apart.", "λ/d: both are in nanometers, so the unit drops out: 0.05 / 250 = 0.0002. This is the angle from one stripe to the next.", "Times the distance to the screen: 0.0002 × 0.3 m = 0.00006 m.", "A micrometer is a millionth of a meter, so that is 60 micrometers."],
      sense: "About the width of a hair. That is why such an experiment needs a magnifier behind the slits.",
    },
    // Each electron arrives in one piece, at one place. So what is wavy?
    "9zt0un": {
      idea: "whole-and-wavy", level: 1, options: [{ mistake: "jelly-or-crowd", work: ["A wave is spread out.", "So the electron must be spread out too."] }, null, { mistake: "jelly-or-crowd", work: ["Water waves are made by many drops together.", "So the stripes are made by many electrons together."] }],
      solution: ["What is measured? Each electron makes one mark at one place, always a whole one. So the electron itself is not spread out.", "And the stripes come even when the electrons are sent one at a time. So it is no crowd either.", "What goes through both holes and adds like a wave is the amplitude. Its square gives the chance to find the electron at a place."],
      sense: "The wave tells where one is likely to land. It does not land itself.",
    },
    // Count the electrons on the whole screen, bright stripes and dark ones together.
    "1hh98jp": {
      idea: "books-balance", level: 1, options: [{ mistake: "one-place-only", work: ["In the middle there are 2² = 4 times as many.", "So there are 4 times as many everywhere."] }, { mistake: "one-place-only", work: ["The dark stripes take away what the bright ones bring.", "So it stays as with one hole."] }, null],
      solution: ["Each hole lets through its own share, so two equal holes let through twice as many as one.", "At a single spot there may be four times as many, or none. The extra piece 2 a₁ a₂ cos δ is as often positive as negative.", "Over the whole screen it adds up to nothing. What is missing in the dark stripes lies in the bright ones.", "So the total is twice as many."],
      sense: "If there were four times as many in all, one could make electrons out of nothing by drilling a second hole.",
    },
    // One path alone gives 100 electrons a second at a spot, and the other alone gives 100 too. In step and unwatched.
    h9tjlc: {
      idea: "arrows-then-square", level: 1,
      typed: [
        { value: 200, why: "You added the counts. That is right if something records the way. Unwatched, the arrows add first, and then comes the square.", mistake: "squared-first", work: ["100 + 100 = 200"] },
        { value: 20, why: "That is the length of the whole arrow, 10 + 10. The count is its square.", mistake: "arrow-or-square", work: ["√100 + √100 = 20"] },
        { value: 100, why: "The second way is open too, and it changes the count at this spot.", mistake: "one-place-only", work: ["One path gives 100"] },
        { value: 40000, why: "You squared the counts. They are squares already, so take the roots first.", mistake: "arrow-or-square", work: ["100 + 100 = 200", "200² = 40,000"] },
      ],
      solution: ["A count goes as the square of the arrow. So each path has an arrow of length √100 = 10.", "In step they point the same way: 10 + 10 = 20.", "Square it: 20² = 400 electrons a second.", "Shorter: twice the arrow gives 2² = 4 times the count of one path."],
      sense: "It is twice the plain sum. The extra 200 are missing at the dark stripes beside it.",
    },
    // Three machines, A, B and C. Which one still makes clear stripes?
    hsk5y0: {
      idea: "the-trace", level: 2, options: [{ mistake: "needs-a-reader", work: ["The atom could tell the hole.", "But nobody asks it, so nothing is known."] }, null, { mistake: "needs-a-reader", work: ["A detector is a machine that somebody built.", "Air is not such a machine."] }],
      solution: ["Compare for each machine the world after way 1 with the world after way 2.", "A: the atom is loose or it is in its place. That is a difference, so no stripes.", "B: the lamp at the source has blinked, whichever hole it was. No difference, so the arrows add, and there are stripes.", "C: a molecule near hole 1 was hit, or one near hole 2. That is a difference, so the stripes are lost for every electron that hits one."],
      sense: "None of the three asks whether a person is there. A mark counts only if it tells the ways apart.",
    },
    // Suppose somebody builds a plate whose position and momentum are both known far better than Heisenberg allows.
    "1o85ldz": {
      idea: "the-bargain", level: 2, options: [null, { mistake: "big-is-exempt", work: ["Heisenberg's rule is about tiny things.", "A plate is large, so the rule says nothing about it."] }, { mistake: "better-tools", work: ["Better measurements always make a theory better.", "So the numbers for the electrons get more exact."] }],
      solution: ["An electron from the upper hole kicks the plate one way, one from the lower hole the other way. If the plate's momentum is known sharply enough, the kick gives the hole away.", "If its place is known sharply too, the holes do not wobble, and the stripes stay clear.", "Then one would have the hole and the stripes together. The rules for the electron say that this cannot be.", "So such a plate would show that quantum mechanics is wrong. The uncertainty principle must hold for plates as well."],
      sense: "In numbers: known well enough for the hole, the plate's place is uncertain by exactly one stripe.",
    },
    // Could there be hidden gears inside the electron that decide in advance where it goes?
    "1wtvaql": {
      idea: "the-notes", level: 2, options: [null, { mistake: "note-in-pocket", work: ["Everything has a reason beforehand.", "We only cannot see the gears yet."] }, { mistake: "better-tools", work: ["It cannot be tested today.", "So nobody has tried."] }],
      solution: ["Gears that decide beforehand are like a note with the answers. Ask a pair of photons one of three questions each, drawn by lot while they fly.", "Any note must hold three answers of only two kinds. So with different questions the two sides agree at least 1 time in 3.", "Quantum mechanics says 1 time in 4, and the experiments agree with it.", "So simple gears of its own cannot do it. Only gears that reach across space at once are not ruled out."],
      sense: "It is one of the few cases where a question about what lies behind things was decided by counting.",
    },
  },
};
