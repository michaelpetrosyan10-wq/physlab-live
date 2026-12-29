/** The coach for "The two-hole puzzle": arrows and their squares, stripes, traces, what knowing costs, and notes written beforehand. */
import { area, type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, ELECTRON, many, num, PEOPLE, plus, round } from "../write";
import type { Random } from "../random";

const mistakes: Mistake[] = [
  {
    id: "one-or-other", habit: "everyday", name: "Sorted them by hole",
    thinking: "Everything you've ever seen go through a wall with two doors used one of them, and if you didn't see which, that was only because you weren't looking. So it seems safe to say the same about every electron: it was hole 1 or hole 2.",
    why: [
      "You can test that with counts. If every electron belongs to one hole, then opening a second hole can only bring more of them. But at a dark stripe you may get 50 a minute with one hole open and none with both, and nobody was turned away at the door.",
      "For marbles the statement is true, and their counts do add. But if you calculate from it for electrons that leave no trace, you get a smooth hill, and the screen shows stripes.",
    ],
    fix: "Before anything else, ask whether something leaves a trace of the path. If it does, sort by holes. If it doesn't, don't sort at all, but add one arrow for each path.",
    always: "No trace, no sorting. Add the arrows.",
  },
  {
    id: "squared-first", habit: "adding", name: "Added the counts",
    thinking: "You had a number for each hole, so you added them. That's how it works for marbles, for visitors coming in through two doors, and for two lamps in a room.",
    why: [
      "Think of noise-canceling headphones. They add a second sound to the first, and it gets quieter, which couldn't happen if loudness itself added up. What adds is the push of the air at each moment, and two pushes can go opposite ways.",
      "Now with numbers. Counts of 16 and 9 come from arrows of 4 and 3. If the arrows point opposite ways, 1 is left, and 1² is 1. Adding the counts would have given you 25.",
    ],
    fix: "Take the square root of each count to get its arrow, add the arrows with their directions, and square once at the very end.",
    always: "Root, add with direction, square. The square comes last.",
  },
  {
    id: "arrow-or-square", habit: "names", name: "Mixed up the arrow and its square",
    thinking: "Every path comes with two numbers, the length of its arrow and the count or chance. On paper they're both just numbers, and nothing about them tells you which is which.",
    why: [
      "A wave that's twice as high shakes a boat with four times the energy. So height and energy are different things, and doubling one doesn't double the other.",
      "Here's a way to tell them apart. A chance is never above 1 or below 0, while an arrow can point anywhere and its parts can be negative. If your number has a direction or a minus sign, it belongs to an arrow. If it's something you could count, it's a square.",
    ],
    fix: "Write φ next to every arrow and P next to every chance or count. To get from φ to P you square the length, and to get back you take the root.",
    always: "What you count is a square. The arrow is its root.",
  },
  {
    id: "lost-lag", habit: "direction", name: "Lost the direction of an arrow",
    thinking: "You had the arrows, but put them together as if they pointed some other way than they do. That's easy to do, because on paper a 3 looks the same whether it helps or works against you.",
    why: [
      "Two people push a swing equally hard. If they push at the same moment, it goes high. If one always pushes half a swing late, it hardly moves. The pushes are just as strong in both cases, and only the timing is different.",
      "For the arrows, the timing comes from the length of the path. Half a wavelength more turns an arrow around, and a whole wavelength more brings it back to where it was.",
    ],
    fix: "First turn the difference between the paths into an angle, with 360° for one whole wavelength. Then draw the second arrow at that angle, tip to tail with the first.",
    always: "Angle first: one extra wavelength is one full turn.",
  },
  {
    id: "needs-a-reader", habit: "cause", name: "Thought that someone has to look",
    thinking: "Words like \"watch\" and \"observe\" sound as if a person had to be there. So it seems that a trace nobody ever reads can't do anything to the electrons.",
    why: [
      "Leave the lamp on, lock the lab and go home while a camera photographs the screen. The next morning the picture shows no stripes, even though nobody was there to see a single flash.",
      "What matters is how the world ends up. If an atom sits in a different place after path 1 than after path 2, those are two different ends, and the atom has no idea whether anyone will ever check.",
    ],
    fix: "Leave people out of it. Go through the whole world, down to the last atom, and ask whether path 1 and path 2 leave it in the same state.",
    always: "Don't ask who's looking. Ask whether anything ends up different.",
  },
  {
    id: "any-change-counts", habit: "limits", name: "Took every mark for a trace of the path",
    thinking: "You've seen lamps and marks destroy the stripes. After that, every blink, every hit and every change near the electron looks dangerous.",
    why: [
      "Think of a doorman who counts everyone entering a building but can't see which staircase they take. His list may be long, but it tells you nothing about the stairs.",
      "A lamp that blinks at the source is like that, and so is a mark that comes out the same for both holes. The world does change, but it changes the same way for both paths. So there's still only one end, and the arrows add.",
    ],
    fix: "Compare the two ends with each other, not with the world as it was before. Only a difference between path 1 and path 2 matters.",
    always: "Does the mark tell the paths apart? If not, it's harmless.",
  },
  {
    id: "jelly-or-crowd", habit: "picture", name: "Explained it with jelly or with a crowd",
    thinking: "The waves we know are either something spread out, like water, or lots of things moving together, like a crowd in a stadium. So it's natural to think an electron must be one or the other.",
    why: [
      "If an electron were spread out like jelly, two detectors side by side would sometimes each get a piece of it. That has never happened. You always find a whole electron in one place.",
      "And if the stripes came from a crowd, single electrons wouldn't make any. So send one a minute, with each one alone in the machine. After some thousands of them the stripes are there, just as before.",
    ],
    fix: "Keep two things apart. What lands is a whole electron. What spreads out and adds like a wave is the amplitude, and its square is the chance.",
    always: "It lands whole. Only the chance is wavy.",
  },
  {
    id: "better-tools", habit: "everyday", name: "Waited for a better tool",
    thinking: "Plenty of things that used to be impossible to measure are easy today. So it's natural to expect that better instruments will get past this limit too.",
    why: [
      "The limit doesn't come from poor instruments. Light that's gentle enough has long waves, and long waves give a blurry picture. It's the same λ in both cases, and nobody can build a light whose λ is long and short at once.",
      "And if someone did get around it, they'd have the stripes and the hole together, and the rules would contradict each other. Very clever people have been trying for about a hundred years, and nobody has managed it.",
    ],
    fix: "Look for a number that decides both things at once. If there is one, no tool can win on both sides.",
    always: "Is it the tool or the rule? Look for the number that's in both.",
  },
  {
    id: "dim-is-gentle", habit: "everyday", name: "Thought a dim lamp is gentle",
    thinking: "When you turn down a lamp, the light feels softer to your eyes. So it seems a dim lamp should also push more softly and disturb each electron only a little.",
    why: [
      "Imagine turning down a hailstorm. You could have fewer stones, or you could have smaller ones. With light of one color you only get the first kind: there are fewer photons, and each one is as big as before.",
      "So under a dim lamp an electron gets hit by a whole photon or by none. The ones that were hit make smooth hills, and the rest make perfect stripes. Nobody gets hit just a little.",
    ],
    fix: "A dimmer lamp sends fewer photons. To get softer ones you need a longer wavelength. Those are two different knobs.",
    always: "Dimmer means fewer, redder means softer.",
  },
  {
    id: "big-is-exempt", habit: "limits", name: "Let big things off the hook",
    thinking: "Everyone calls quantum mechanics the theory of the very small, and nobody has ever seen a door or a plate do anything strange. So it seems to have nothing to say about big things.",
    why: [
      "Molecules of two thousand atoms have made stripes, and nobody has found a size where that stops. The stripes just get too fine to see. For a speck of dust, a million billion of them fit under one detector.",
      "Big things can't be exempt, either. If the plate with the holes didn't have to obey the rules, its kick could give away the hole while the stripes were still there. The rules only work for the electron if they work for the plate too.",
    ],
    fix: "Use the same rules for everything and calculate how big the effect is. For large things it comes out far too small to notice.",
    always: "Same rules for every size. Just calculate how big the effect is.",
  },
  {
    id: "note-in-pocket", habit: "cause", name: "Believed in a note written beforehand",
    thinking: "In daily life, however things turn out, something settled it in advance. Mail two gloves in two boxes, open one, and you know what's in the other, because it was settled when they were packed. So it seems that electrons and photons should carry their answers with them too.",
    why: [
      "But gloves only get asked one question. Ask the photons one of three, picked at random while they're flying, and their note needs three answers. There are only two kinds, yes and no, so two of the three are always alike, whoever wrote the note.",
      "So when the two sides get different questions, a note makes them agree at least 1 time in 3. Nature agrees 1 time in 4, and no gloves, notes or gears inside them can do that.",
    ],
    fix: "Write a few notes yourself and count how often they agree. Then compare that with what's measured.",
    always: "Three questions, two kinds of answer: notes agree at least a third of the time.",
  },
  {
    id: "one-place-only", habit: "part", name: "Looked at only one part",
    thinking: "Something in the problem caught your eye, like the brightest stripe or the first of several pieces, and you worked with that. The rest is easy to miss because it's quiet: the dark stripes, the second kick, the other answers.",
    why: [
      "Rake a flat bed of sand into ridges and furrows. A ridge can be twice as high as the bed was, but there isn't any more sand. It came out of the furrows on either side.",
      "Stripes work the same way. Where four times as many electrons land, others are missing right next to it, and you need both to get the total right.",
    ],
    fix: "Ask what the question covers: one spot or the whole screen, one piece or all of them. Then list everything that belongs to it.",
    always: "One spot or all of it? List every part before you count.",
  },
  {
    id: "other-way-around", habit: "scaling", name: "Used the wrong power",
    thinking: "You knew that one thing depends on the other. But here more of one can mean less of the other, or there's a square or a root in between, and our first instinct is that everything grows in step.",
    why: [
      "Hold two fingers in front of a lamp and look through the gap between them. The light spreads out most when the gap is narrowest. In the same way, moving two holes closer together makes the stripes wider.",
      "Or take the voltage that pulls the electrons. Four times the voltage gives twice the speed, so the wavelength is half as long. It isn't a quarter, and it isn't four times.",
    ],
    fix: "Write down the formula and check each letter: is it on top or on the bottom, and is it squared or under a root? Then change only that one.",
    always: "Top or bottom? Squared or under a root? Check, then change it.",
  },
  {
    id: "lost-power", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "Nanometers, micrometers and meters all meet in one line here, with long strings of zeros. Your method can be right all the way through, and one slip between units still ruins the size.",
    why: [
      "A nanometer is to a meter what a marble is to the whole Earth. If you slip from nano to micro, you're off by a factor of 1,000, like taking one step and calling it a kilometer.",
      "It helps to check the size. In real experiments the stripes are about as wide as a hair, 50 micrometers, or maybe ten times finer. If you get kilometers, or something smaller than an atom, go back to the powers.",
    ],
    fix: "Turn everything into meters first, with powers of ten. And divide lengths by lengths early, so that the units drop out.",
    always: "Everything in meters first. Then compare with a hair.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers and put them together upside down. With several letters above and below a line, that happens to everybody.",
    why: [
      "Push one number to an extreme. If the screen is very far away, the stripes have to be wide. If your formula makes them narrow, the L is on the wrong side.",
      "The units help too. A wavelength times a distance divided by a distance is a length. If you end up with one over a length, the fraction is upside down.",
    ],
    fix: "Say it in words first: if this goes up, does that go up or down? Then check that your formula says the same.",
    always: "Make one number huge and see whether the answer goes the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped at another number",
    thinking: "The number you found really does belong to this problem, and it took some work to get. But it's a step along the way, or the answer to the question next door.",
    why: [
      "The angle between two stripes, for example, is true and useful. But it isn't a distance on the screen until you take one more step and multiply by L.",
      "It's like asking what the whole basket costs and hearing the price of one apple. The price is right, but it isn't what you asked.",
    ],
    fix: "Say what your number is, in words and with its unit. Then hold it up against the last sentence of the question.",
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
  spot: "There are two or more paths to one place, and nothing records which was used. You know what each gives alone, or its amplitude, and you want to know what they give together.",
  teach: [
    "Noise-canceling headphones listen to the roar of an airplane and play the same roar back upside down. Now there are two sounds, and it's quiet. So loudness doesn't add up. What adds is the push of the air at each moment, and one push can be the opposite of the other.",
    "Write each push as an arrow, say one 4 long and one 3 long. If they point the same way they make 7, and if they point opposite ways they make 1. Loudness goes as the square, so you get 49 or 1. Alone they gave 16 and 9, but in neither case do you get their sum, 25.",
    "For electrons it's the same arithmetic with counts. Take the root of each count to get its arrow, add the arrows with their directions, and square the result. If the angle between them is δ, that gives a₁² + a₂² + 2 a₁ a₂ cos δ.",
    "You can also write an arrow as 3 + 4 i, which means go 3 to the right and 4 up. Its length is √(3² + 4²) = 5. To add two arrows written this way, add the parts across, and separately add the parts up.",
  ],
  see: {
    demo: { plot: "arrows" },
    guess: "Make the second path half as strong as the first, 0.5 instead of 1. What will the largest and smallest chances be, and will the dark places still be completely dark? Make a guess, then read off the line for paths that can be told apart.",
    saw: "The chance swings between 2.25 and 0.25, which are (1 + 0.5)² and (1 − 0.5)². To get complete darkness, both arrows have to be the same length. If the paths can be told apart, you get 1.25 everywhere, 1² + 0.5², exactly halfway between the two.",
  },
  plan: [
    "Does anything leave a trace of the path? If so, add the counts and you're done.",
    "Take the root of each count to get the arrows.",
    "Find the angle between them. One extra wavelength is 360°.",
    "Add them at that angle, or part by part if they're written with i.",
    "Square the length, and compare it with the plain sum of the counts.",
  ],
  say: {
    ask: "I open a second hole, and fewer electrons arrive at this spot. How do you calculate something like that?",
    points: ["Each path has an arrow, and its square is the count", "You add the arrows, not the counts", "If they point opposite ways, the sum is short", "The square of a short sum is small, even smaller than what one hole gives alone"],
    model: "Each hole has an arrow, and its length is the root of the count you get from that hole alone. With both holes open, I put the arrows tip to tail. If one path is half a wavelength longer, its arrow points the opposite way, so it takes away from the first one. What's left is short, and its square is small. That's how 16 and 9 can make 1. Only if something leaves a trace of the path do I add 16 and 9 themselves.",
  },
  step: "An arrow for each hole",
  before: { lesson: "interference", what: "how two waves of any size and timing add up" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.6)) {
        const a = r.int(2, 12), b = r.not(1, 10, [a]), same = r.chance(0.5), N1 = a * a, N2 = b * b, value = same ? (a + b) ** 2 : (a - b) ** 2, water = r.chance(0.35), [what, per, one, two] = r.pick(ARRIVALS);
        const [boat, wall] = r.pick([["A boat", "gap"], ["A buoy", "gap"], ["A floating bottle", "opening"]] as const), unit = water ? "" : per;
        return {
          question: water ? `${boat} is behind a harbor wall. Waves through ${wall} 1 alone reach it with an intensity of ${N1}, and waves through ${wall} 2 alone with ${N2}. Now both are open, and the two waves arrive there exactly ${same ? "in step" : "out of step"}. What's the intensity?` : `With only ${one} open, ${N1} ${what} ${per} arrive at a certain spot. With only ${two} open, it's ${N2}. Nothing records the path, and at this spot the two arrows point ${same ? "the same way" : "opposite ways"}. How many ${what} ${per} arrive with both open?`,
          right: { value, why: `The arrows are √${N1} = ${a} and √${N2} = ${b}. ${same ? `Together that's ${a} + ${b} = ${a + b}` : `They point opposite ways, which leaves ${Math.abs(a - b)}`}, and ${same ? a + b : Math.abs(a - b)}² = ${value}.` },
          wrong: [
            miss(N1 + N2, water ? "When two waves meet, it's their heights that add, not their intensities." : "That would be right for marbles, or if something recorded the path. Here you add the arrows first and then square.", "squared-first", `${N1} + ${N2} = ${N1 + N2}`),
            miss(same ? (a - b) ** 2 : (a + b) ** 2, same ? "That's for arrows that point opposite ways. Here they point the same way." : "That's for arrows that point the same way. Here they work against each other.", "lost-lag", `(${a} ${same ? "−" : "+"} ${b})² = ${same ? (a - b) ** 2 : (a + b) ** 2}`),
            miss(same ? a + b : Math.abs(a - b), "That's the length of the whole arrow. You still have to square it.", "arrow-or-square", `√${N1} ${same ? "+" : "−"} √${N2} = ${num(same ? a + b : a - b)}`),
            miss(Math.abs(N1 - N2), water ? "You subtracted the intensities. It's the heights that work against each other, and those are the roots." : "You subtracted the counts. It's the arrows that work against each other, and their lengths are the roots.", "arrow-or-square", `${Math.max(N1, N2)} − ${Math.min(N1, N2)} = ${Math.abs(N1 - N2)}`),
          ],
          typed: { unit, hint: water ? "Intensity is the square of the height, so find the two heights first." : "The counts are squares, so find the two arrows first." },
          solution: [`${water ? "Intensities" : "Counts"} are squares, so we take the roots: √${N1} = ${a} and √${N2} = ${b}.`, same ? `They point the same way, so they add: ${a} + ${b} = ${a + b}.` : `They point opposite ways, so the short one takes away from the long one: ${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}.`, `Now square it: ${same ? a + b : Math.abs(a - b)}² = ${value}.`],
          sense: same ? `That's more than ${N1} + ${N2} = ${N1 + N2}. What's extra here is missing in other places.` : `That's less than the ${Math.max(N1, N2)} that one of them gives alone. You've added a path, and the total went down.`,
          proof: () => shaken([[a, 0], [b, same ? 0 : 180]]),
        };
      }
      const [x, y0] = r.pick(PARTS), y = y0 * r.sign(), P = x * x + y * y, many_ = r.pick([100, 200, 500, 1000, 2000]), value = many_ * P, [what] = r.pick(ARRIVALS);
      if (!Number.isInteger(round(value, 8))) return null;
      return {
        question: `The amplitude for one of the ${what} to land in a certain detector is φ = ${complex(x, y)}. If you send ${num(many_)} of them, about how many land there?`,
        right: { value: round(value, 8), why: `The square of the length is ${num(x)}² + ${num(Math.abs(y))}² = ${num(P)}, and that fraction of ${num(many_)} is ${num(value)}.` },
        wrong: [
          miss(many_ * Math.sqrt(P), "That's the length of the arrow. The chance is its square.", "arrow-or-square", `√${num(P)} = ${num(Math.sqrt(P))}`, `${num(Math.sqrt(P))} × ${num(many_)} = ${num(many_ * Math.sqrt(P))}`),
          miss(many_ * (x + Math.abs(y)) ** 2, "The two parts are at right angles, so you combine them with Pythagoras instead of just adding them.", "lost-lag", `(${num(x)} + ${num(Math.abs(y))})² = ${num((x + Math.abs(y)) ** 2)}`),
          miss(many_ * Math.abs(x * x - y * y), "You multiplied φ by itself, and i × i gave you a minus sign. What we need is the square of the arrow's length.", "arrow-or-square", `${num(x)}² − ${num(Math.abs(y))}² = ${num(x * x - y * y)}`),
          miss(many_ * x, "That's only the part across. The part with i belongs to the arrow too.", "one-place-only", `${num(x)} × ${num(many_)} = ${num(many_ * x)}`),
        ],
        typed: { unit: what, hint: "The chance is the square of the arrow's length. The parts across and up are at right angles." },
        solution: [`φ = ${complex(x, y)} is an arrow that goes ${num(x)} across and ${num(Math.abs(y))} ${y > 0 ? "up" : "down"}.`, `Pythagoras gives the square of its length, ${num(x * x)} + ${num(y * y)} = ${num(P)}, and that's the chance.`, `So out of ${num(many_)}, about ${num(P)} × ${num(many_)} = ${num(value)} land there.`],
        sense: "A real count would scatter a little around this number, as it does with coin flips.",
        proof: () => many_ * shaken([[x, 0], [Math.abs(y), y > 0 ? 90 : 270]]),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2), [what, per, one, two] = r.pick(ARRIVALS);
      if (kind === 0) {
        const [part, lag, cos] = r.pick(LAGS), a = r.int(2, 12), b = r.int(2, 12), N1 = a * a, N2 = b * b, value = N1 + N2 + 2 * a * b * cos;
        return {
          question: `With only ${one} open, ${N1} ${what} ${per} arrive at a certain spot, and with only ${two} open, it's ${N2}. The path through ${two} is ${part} of a wavelength longer, and nothing records which one was used. How many ${what} ${per} arrive with both open?`,
          right: { value, why: `The arrows are ${a} and ${b}, at an angle of ${lag}°, so we get ${N1} + ${N2} + 2 × ${a} × ${b} × ${cos < 0 ? "(−0.5)" : cos} = ${num(value)}.` },
          wrong: [
            miss(N1 + N2, "The counts only add if something records the path, or if the arrows are at right angles.", "squared-first", `${N1} + ${N2} = ${N1 + N2}`),
            miss(N1 + N2 - 2 * a * b * cos, `The extra piece has the wrong sign. At ${lag}° the cosine is ${cos < 0 ? "negative" : "positive"}.`, "lost-lag", `${N1} + ${N2} ${plus(-2 * a * b * cos)} = ${num(N1 + N2 - 2 * a * b * cos)}`),
            miss((a + b) ** 2, `That's for arrows that point exactly the same way. Here one of them has turned by ${lag}°.`, "lost-lag", `(${a} + ${b})² = ${(a + b) ** 2}`),
            miss((a - b) ** 2, "That's for a path half a wavelength longer, which makes the arrows point opposite ways.", "lost-lag", `(${a} − ${b})² = ${(a - b) ** 2}`),
          ].filter((w) => w.value > 0),
          typed: { unit: per, hint: `One wavelength is a full turn, so how many degrees is ${part} of it? Then use a₁² + a₂² + 2 a₁ a₂ cos δ.` },
          solution: [`The arrows are √${N1} = ${a} and √${N2} = ${b}.`, `One extra wavelength is a full turn, 360°, so ${part} of one turns the second arrow by ${lag}°, and cos ${lag}° = ${num(cos)}.`, `a₁² + a₂² + 2 a₁ a₂ cos δ = ${N1} + ${N2} + 2 × ${a} × ${b} × ${cos < 0 ? "(−0.5)" : cos}.`, `That's ${N1 + N2} ${plus(2 * a * b * cos)} = ${num(value)}.`],
          sense: `It has to lie between (${a} − ${b})² = ${(a - b) ** 2} and (${a} + ${b})² = ${(a + b) ** 2}, and it does.`,
          proof: () => shaken([[a, 0], [b, lag]]),
        };
      }
      if (kind === 1) {
        const [x1, y1, x2, y2] = [r.int(1, 6), r.not(-5, 5, [0]), r.not(-5, 5, [0]), r.not(-5, 5, [0])].map((n) => n / 10), X = x1 + x2, Y = y1 + y2, P = X * X + Y * Y, apart = x1 * x1 + y1 * y1 + x2 * x2 + y2 * y2;
        if (P > 1 || P < 0.01 || apart > 1) return null;
        const inside = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
        return {
          question: `Each of the ${what} can reach a detector by two paths that nothing can tell apart. The amplitudes are φ₁ = ${complex(x1, y1)} and φ₂ = ${complex(x2, y2)}. What's the chance of finding it there, in percent?`,
          right: { value: 100 * P, why: `φ₁ + φ₂ = ${complex(X, Y)}, and the square of its length is ${num(X * X)} + ${num(Y * Y)} = ${num(P)}, so ${num(100 * P)}%.` },
          wrong: [
            miss(100 * apart, "You squared each path first and then added. That's only right if something can tell the paths apart.", "squared-first", `${num(x1 * x1 + y1 * y1)} + ${num(x2 * x2 + y2 * y2)} = ${num(apart)}`),
            miss(100 * Math.sqrt(P), "That's the length of the whole arrow. The chance is its square.", "arrow-or-square", `√${num(P)} = ${num(Math.sqrt(P))}`),
            miss(100 * Math.min(1, (Math.hypot(x1, y1) + Math.hypot(x2, y2)) ** 2), "You added the two lengths. That only works if both arrows point the same way.", "lost-lag", `(${num(Math.hypot(x1, y1), 4)} + ${num(Math.hypot(x2, y2), 4)})² = ${num((Math.hypot(x1, y1) + Math.hypot(x2, y2)) ** 2)}`),
          ],
          typed: { unit: "%", hint: "Add the parts without i, and add the parts with i. Then use Pythagoras to get the square of the length." },
          solution: [`Across we get ${num(x1)} ${plus(x2)} = ${num(X)}, and up we get ${num(y1)} ${plus(y2)} = ${num(Y)}.`, `So the whole arrow goes ${num(X)} across and ${num(Y)} up.`, `The square of its length is ${inside(X)}² + ${inside(Y)}² = ${num(X * X)} + ${num(Y * Y)} = ${num(P)}.`, `So the chance is ${num(100 * P)}%.`],
          sense: `If something told the paths apart, it would be ${num(100 * apart)}%. Here the arrows ${P > apart ? "help each other" : "work against each other"}.`,
          proof: () => 100 * shaken([[x1, 0], [y1, 90], [x2, 0], [y2, 90]]),
        };
      }
      const a = r.int(3, 12), b = r.not(1, 10, [a]), same = r.chance(0.6), both = same ? (a + b) ** 2 : (a - b) ** 2, N1 = a * a, value = b * b;
      if (!same && b > a) return null;
      return {
        question: `You're counting ${what} in ${same ? "the middle of a bright stripe" : "the middle of a dark stripe"}. With both holes open and nothing recording the path, you get ${both} ${per}. With only hole 1 open, you get ${N1}, and hole 1 is ${same && b > a ? "the weaker one" : "the stronger one"}. How many ${per} would you get with only hole 2 open?`,
        right: { value, why: `The whole arrow is √${both} = ${Math.abs(same ? a + b : a - b)}, and hole 1 has √${N1} = ${a}. So hole 2 has ${b}, and ${b}² = ${value}.` },
        wrong: [
          miss(Math.abs(both - N1), "You subtracted the counts. It's the arrows that add, so take the roots first.", "squared-first", `${Math.max(both, N1)} − ${Math.min(both, N1)} = ${Math.abs(both - N1)}`),
          miss(b, "That's the arrow of hole 2. The count is its square.", "arrow-or-square", `${same ? `${a + b} − ${a}` : `${a} − ${a - b}`} = ${b}`),
          miss(both / 2, "The two holes don't share it equally. You know what hole 1 gives alone, so you can work out hole 2.", "one-or-other", `${both} / 2 = ${num(both / 2)}`),
        ],
        typed: { unit: per, hint: `Work backward. The root of ${both} is the length of the whole arrow, so which part of it belongs to hole 1?` },
        solution: [`The whole arrow has length √${both} = ${Math.abs(same ? a + b : a - b)}, and the one for hole 1 has √${N1} = ${a}.`, same ? "In a bright stripe the two point the same way, so their lengths add." : "In a dark stripe they point opposite ways, so the short one takes away from the long one.", `So the arrow for hole 2 is ${same ? `${a + b} − ${a}` : `${a} − ${a - b}`} = ${b} long.`, `Alone, it gives ${b}² = ${value}.`],
        sense: `Let's check: (${a} ${same ? "+" : "−"} ${b})² = ${both}.`,
        proof: () => solve((q) => (same ? 1 : -1) * (shaken([[a, 0], [Math.sqrt(q), same ? 0 : 180]]) - both), 0, same ? 400 : a * a),
      };
    }
    const kind = r.int(0, 2), [what, per] = r.pick(ARRIVALS);
    if (kind === 0) {
      const n = r.pick([3, 3, 4]), one = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), [part, lag] = r.pick([["a sixth", 60], ["a quarter", 90], ["half", 180], ["an eighth", 45], ["a whole", 360]] as const), arrows = Array.from({ length: n }, (_, i) => [1, i * lag] as const), square = round(shaken(arrows), 6), value = one * square;
      if (square < 0.01) return null;
      const across = arrows.reduce((s, [, q]) => s + Math.cos((q * Math.PI) / 180), 0), up = arrows.reduce((s, [, q]) => s + Math.sin((q * Math.PI) / 180), 0), clean = (x: number) => round(Math.abs(x) < 1e-9 ? 0 : x, 5);
      return {
        question: `A plate has ${n === 3 ? "three" : "four"} equal holes in a row. Each one alone sends ${one} ${what} ${per} to a certain spot. From each hole to the next, the path gets longer by ${part === "a whole" ? "a whole wavelength" : part === "half" ? "half a wavelength" : `${part} of a wavelength`}. Nothing records which hole was used. How many ${what} ${per} arrive there with all the holes open?`,
        right: { value, why: `Each of the ${n} arrows is turned by ${lag}° from the one before. Tip to tail they make an arrow whose square is ${num(square, 4)}, and ${num(square, 4)} × ${one} = ${num(value, 4)}.` },
        wrong: [
          miss(n * one, "You added the counts from the holes. That only works if something records the path.", "squared-first", `${n} × ${one} = ${n * one}`),
          miss(n * n * one, "That's what you'd get if all the arrows pointed the same way. Here each one is turned from the one before.", "lost-lag", `${n}² × ${one} = ${n * n * one}`),
          miss(one * Math.sqrt(square), "That's the length of the whole arrow, measured in arrows of one hole. You still have to square it.", "arrow-or-square", `${num(Math.sqrt(square))} × ${one} = ${num(one * Math.sqrt(square))}`),
          miss(shaken(arrows.slice(0, 2)) * one, "You only used the first two holes. The others send arrows too.", "one-place-only", `Two arrows at ${lag}°: ${num(shaken(arrows.slice(0, 2)))} × ${one}`),
        ].filter((w) => w.value > 0.01),
        typed: { unit: per, hint: `Make each arrow 1 long. The second is turned by ${lag}° and the third by ${2 * lag}°${n === 4 ? `, and the fourth by ${3 * lag}°` : ""}. Add the parts across, then the parts up.` },
        solution: [`Let's say each hole's arrow is 1 long. They point at ${arrows.map(([, q]) => `${q}°`).join(", ")}.`, `Across they make ${arrows.map(([, q]) => num(round(clean(Math.cos((q * Math.PI) / 180)), 4), 4)).map((t, i) => (i === 0 ? t : t.startsWith("−") ? `− ${t.slice(1)}` : `+ ${t}`)).join(" ")} = ${num(round(clean(across), 4), 4)}.`, `Up they make ${arrows.map(([, q]) => num(round(clean(Math.sin((q * Math.PI) / 180)), 4), 4)).map((t, i) => (i === 0 ? t : t.startsWith("−") ? `− ${t.slice(1)}` : `+ ${t}`)).join(" ")} = ${num(round(clean(up), 4), 4)}.`, `The square of the length is ${num(across ** 2 < 1e-9 ? 0 : across ** 2, 4)} + ${num(up ** 2 < 1e-9 ? 0 : up ** 2, 4)} = ${num(square, 4)}. One hole alone gives ${one}, so ${num(square, 4)} × ${one} = ${num(value, 4)} arrive.`],
        sense: lag === 360 ? `A full turn changes nothing, so all the arrows point the same way, and ${n === 3 ? "three" : "four"} holes give ${n * n} times as many as one.` : `In step you'd get ${n * n * one}. ${value < one * 1.01 ? "Here all the holes together give no more than one of them alone." : "Turned away from each other, the arrows don't get as far."}`,
        proof: () => { let x = 0, y = 0; for (let i = 0; i < n; i++) { x += Math.sqrt(one) * Math.cos((i * lag * Math.PI) / 180); y += Math.sqrt(one) * Math.sin((i * lag * Math.PI) / 180); } return x * x + y * y; },
      };
    }
    if (kind === 1) {
      const [, lag, cos] = r.pick([...LAGS, ["", 180, -1]] as const), a = r.int(3, 12), b = r.int(3, 12), both = a * a + b * b + 2 * a * b * cos;
      if (both < 1) return null;
      return {
        question: `At a certain spot, ${a * a} ${what} ${per} arrive with only hole 1 open, and ${b * b} with only hole 2 open. With both open it's ${num(both)}, and nothing records the path. What's the angle between the two arrows, from 0° to 180°?`,
        right: { value: lag, why: `The extra piece is ${num(both)} − ${a * a} − ${b * b} = ${num(both - a * a - b * b)}, and 2 × ${a} × ${b} = ${2 * a * b}. So cos δ = ${num(cos)}, and δ = ${lag}°.` },
        wrong: [
          miss(180 - lag, "The extra piece lost its sign. If you count fewer than the plain sum, the angle is more than 90°.", "lost-lag", `cos δ = ${num(-cos)} gives ${180 - lag}°`),
          miss((Math.acos(Math.max(-1, Math.min(1, (both - a * a - b * b) / (a * b)))) * 180) / Math.PI, "You left out the 2 in 2 a₁ a₂ cos δ.", "one-place-only", `${num(both - a * a - b * b)} / ${a * b} = ${num((both - a * a - b * b) / (a * b))}`),
          miss((Math.acos(Math.max(-1, Math.min(1, both / (a + b) ** 2))) * 180) / Math.PI, "You compared the count with the brightest one possible. The cosine only goes with the extra piece, so subtract the two single counts first.", "arrow-or-square", `${num(both)} / ${(a + b) ** 2} = ${num(both / (a + b) ** 2)}`),
          miss(0, "At 0° it would be as bright as possible, and that's more than was counted.", "lost-lag", `(${a} + ${b})² = ${(a + b) ** 2}`),
        ],
        typed: { unit: "°", hint: "Subtract the two single counts from the count with both open. What's left is 2 a₁ a₂ cos δ." },
        solution: [`The plain sum would be ${a * a} + ${b * b} = ${a * a + b * b}. The actual count is ${num(both)}, so the extra piece is ${num(both - a * a - b * b)}.`, `That piece is 2 a₁ a₂ cos δ. The arrows are √${a * a} = ${a} and √${b * b} = ${b}, so 2 a₁ a₂ is 2 × ${a} × ${b} = ${2 * a * b}.`, `That gives cos δ = ${num(both - a * a - b * b)} / ${2 * a * b} = ${num(cos)}.`, `The angle with that cosine is ${lag}°.`],
        sense: `So one path is ${{ 60: "a sixth of a", 90: "a quarter of a", 120: "a third of a", 180: "half a" }[lag]} wavelength longer than the other, possibly plus some whole wavelengths.`,
        // Another way: try every whole degree and keep the one that comes closest to the count.
        proof: () => { let best = 0, off = Infinity; for (let q = 0; q <= 180; q++) { const miss_ = Math.abs(shaken([[a, 0], [b, q]]) - both); if (miss_ < off) { off = miss_; best = q; } } return best; },
      };
    }
    if (what === "photons") return null;
    const a = r.int(3, 10), b = r.int(2, 9), dark = r.chance(0.5), share = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75]), sum = a * a + b * b, blind = dark ? (a - b) ** 2 : (a + b) ** 2, value = share * sum + (1 - share) * blind;
    return {
      question: `Hole 1 alone sends ${a * a} ${what} ${per} to a certain spot, and hole 2 alone sends ${b * b}. With both open, the spot is in the middle of a ${dark ? "dark" : "bright"} stripe. Now you put a dim lamp behind the plate, and it catches ${num(100 * share)}% of the ${what}. How many ${per} arrive at this spot?`,
      right: { value, why: `The ones that were caught follow the plain sum, ${sum}, and the rest follow the stripe, ${blind}. So ${num(share)} × ${sum} + ${num(1 - share)} × ${blind} = ${num(value)}.` },
      wrong: [
        miss(sum, "That's for a lamp that catches all of them. This one misses many, and those still make stripes.", "dim-is-gentle", `${a * a} + ${b * b} = ${sum}`),
        miss(blind, "That's the count with the lamp off. The ones the lamp catches don't follow the stripes anymore.", "one-place-only", `(${a} ${dark ? "−" : "+"} ${b})² = ${blind}`),
        miss((1 - share) * sum + share * blind, "You swapped the two shares. It's the ones that were caught that follow the plain sum.", "upside-down", `${num(1 - share)} × ${sum} + ${num(share)} × ${blind} = ${num((1 - share) * sum + share * blind)}`),
        miss(share * sum, "Those are only the ones that were caught. The others arrive here too.", "one-place-only", `${num(share)} × ${sum} = ${num(share * sum)}`),
      ].filter((w) => w.value > 0),
      typed: { unit: per, hint: `Make two groups. What would this spot get if all of them were caught, and what if none were?` },
      solution: ["Each one is either caught or not, and none is caught just a little. So we make two lists.", `If all were caught, we'd square first: ${a}² + ${b}² = ${sum}. If none were, we'd add first: (${a} ${dark ? "−" : "+"} ${b})² = ${blind}.`, `The caught ones give ${num(share)} × ${sum} = ${num(share * sum)}, and the missed ones give ${num(1 - share)} × ${blind} = ${num((1 - share) * blind)}.`, `Together that's ${num(value)}.`],
      sense: `It has to lie between the two extremes, ${Math.min(sum, blind)} and ${Math.max(sum, blind)}.`,
      // Another way: a lamp that catches a share is like a second arrow that has turned by every angle equally often for this share.
      proof: () => { let sumUp = 0; for (let k = 0; k < 36; k++) sumUp += shaken([[a, 0], [b, 10 * k]]); return (share * sumUp) / 36 + (1 - share) * shaken([[a, 0], [b, dark ? 180 : 0]]); },
    };
  },
};

/** Meters in a unit that gives a handy number. */
const handy = (m: number): [number, string] => (m < 1e-6 ? [m * 1e9, "nanometers"] : m < 1e-3 ? [m * 1e6, "micrometers"] : m < 1 ? [m * 1e3, "mm"] : [m, "m"]);
const ONE: Record<string, string> = { picometers: "a picometer is 10⁻¹² m", nanometers: "a nanometer is 10⁻⁹ m", micrometers: "a micrometer is 10⁻⁶ m", mm: "a millimeter is 10⁻³ m" };
/** A length with its unit: 1 micrometer, 2.5 micrometers. */
const sized = (n: number, unit: string) => `${num(n)} ${num(n) === "1" ? unit.replace(/meters$/, "meter") : unit}`;
const microns = (n: number) => `${num(n)} ${n === 1 ? "micrometer" : "micrometers"}`;
/** Waves that one can hear, see or ride on: wavelength, distance of the two sources, distance to the line of places, all in meters. */
const PLACES = [
  ["Two loudspeakers", "play the same tone, with a wavelength of", [0.3, 0.4, 0.5, 0.6], [4, 5, 6], [20, 25, 30, 40], "You walk along a line", "loud places"],
  ["Two gaps in a harbor wall", "let waves in from the sea, with a wavelength of", [2, 3, 4, 5], [40, 50, 60], [300, 400, 500, 600], "A row of boats floats", "wild places"],
  ["Two radio masts", "send the same wave, with a wavelength of", [3, 4, 5, 6], [50, 60, 80, 100], [1000, 2000, 3000], "A car drives along a road", "places with strong reception"],
  ["Two small floats in a pond", "bob in step and make ripples with a wavelength of", [0.02, 0.03, 0.04], [0.3, 0.4, 0.5], [2, 3, 4], "A row of water beetles floats", "places with strong ripples"],
] as const;
/** What flies, its mass in kg, speeds in m/s, distances of the slits in nm. */
const FLIERS = [
  ["Neutrons", 1.67e-27, [200, 400, 800, 1000, 2000], [20000, 50000, 100000]], ["Electrons", ELECTRON, [2e6, 4e6, 5e6, 8e6, 1e7, 1.45e7], [200, 250, 500, 1000]],
  ["Helium atoms", 6.65e-27, [400, 900, 1000, 1800], [1000, 8000]], ["Molecules of 60 carbon atoms", 1.2e-24, [100, 120, 150, 200, 220], [100, 200]],
  ["Sodium atoms", 3.82e-26, [600, 800, 1000], [200, 400]], ["Large dye molecules", 8.5e-25, [100, 150, 200], [100, 200]],
] as const;

const stripeWidth: Idea = {
  id: "stripe-width", name: "How far apart the stripes are",
  spot: "There are two holes, a screen and a wavelength, or a speed that gives you the wavelength. You want the distance between stripes, or how it changes when something else does.",
  teach: [
    "Two loudspeakers stand 5 m apart and hum the same tone, with waves half a meter long. You walk along a line 20 m away. In the middle it's loud, because both paths are equally long. As you step to the side, one path gets longer and the other shorter. Once they differ by a whole wavelength, crest meets crest again and it's loud again. That happens every 2 m.",
    "Why 2 m? The paths to a place far away are nearly parallel. If they lean by a tenth, one of them is longer by a tenth of the 5 m between the speakers. That's half a meter, one wavelength. And leaning by a tenth over 20 m takes you 2 m to the side. In letters, that's λ L/d.",
    "So longer waves or a screen farther away make wider stripes. Holes farther apart make narrower ones, because then even a small step to the side makes a whole wavelength of difference.",
    "With electrons only one thing is new. The wavelength is h/p, with h = 6.6 × 10⁻³⁴ and p = m v. Something heavy or fast has a large p, so it has short waves and fine stripes. For a marble they're so fine that nothing can show them.",
  ],
  see: {
    demo: { plot: "finestripes" },
    guess: "Particles land on a counter that's 0.25 wide. At the first momentum the stripes are 3 apart. If you set the momentum to 2, will they move apart or closer together? Then go all the way to 16, but first guess whether the counter will still show them.",
    saw: "At twice the momentum they're 1.5 apart, half as far. At 16 times they're only 0.19 apart, so the counter covers more than one stripe at once and shows the average, a smooth hill. The stripes are still there, and that's how marbles hide theirs.",
  },
  plan: [
    "Do you have the wavelength? If not, get it from λ = h/p with p = m v.",
    "Turn everything into meters.",
    "Work out λ/d first. It has no unit, and it's the angle from one stripe to the next.",
    "Multiply by L to get the distance on the screen.",
    "Does the size make sense? Compare it with a hair, about 60 micrometers.",
  ],
  say: {
    ask: "Why do the stripes get wider when I move the two holes closer together? I'd expect the opposite.",
    points: ["You get a bright stripe when one path is a whole wavelength longer", "The difference between the paths grows with the distance between the holes", "With close holes you have to go far to the side to get a whole wavelength", "So the stripes are farther apart"],
    model: "The next bright stripe comes where one path is a whole wavelength longer than the other. How fast that difference grows as I move to the side depends on how far apart the holes are. If they're close together, the two paths are almost the same, so I have to go a long way before they differ by a whole wavelength. That puts the bright places far apart. If the holes are far apart, a small step is enough.",
  },
  step: "How wide are the stripes?",
  before: { lesson: "interference", what: "why two sources make strong and weak places, and how the difference between the paths decides which you get" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.55)) {
        const [who, wave, ls, ds, Ls, line, places] = r.pick(PLACES), l = r.pick(ls), d = r.pick(ds), L = r.pick(Ls), value = (l * L) / d;
        if (Math.abs(sideways(l, L, d) - value) > 0.008 * value) return null;
        return {
          question: `${who} ${num(d)} m apart ${wave} ${num(l, 4)} m. ${line} ${num(L)} m away. How far apart are the ${places}, near the middle, in meters?`,
          right: { value, why: `λ L/d = ${num(l, 4)} × ${num(L)} / ${num(d)} = ${num(value)} m.` },
          wrong: [
            miss((d * L) / l, "You swapped λ and d. Longer waves have to spread the places out, not bring them closer together.", "upside-down", `${num(d)} × ${num(L)} / ${num(l, 4)} = ${num((d * L) / l)}`),
            miss(l / d, "That's the angle from one place to the next. You still have to multiply by the distance.", "stopped-early", `${num(l, 4)} / ${num(d)} = ${num(l / d, 4)}`),
            miss(l, "One wavelength is how much longer the path has to get, not how far you have to move to the side.", "stopped-early", `One wavelength, ${num(l, 4)} m`),
            miss(value / 2, "Halfway there, one path is half a wavelength longer, so the two waves cancel.", "one-place-only", `½ × ${num(value, 4)} = ${num(value / 2)} m`),
          ],
          typed: { unit: "m", hint: "The next strong place comes when one path is a whole wavelength longer: λ L/d." },
          solution: [`The two waves help each other fully where one path is longer than the other by a whole number of wavelengths.`, `From one such place to the next, the direction changes by λ/d = ${num(l, 4)} / ${num(d)} = ${num(l / d, 4)}.`, `At a distance of ${num(L)} m, that's ${num(l / d, 4)} × ${num(L)} = ${num(value)} m.`],
          sense: `Halfway between two of them, ${num(value / 2)} m from the middle, the waves cancel.`,
          proof: () => sideways(l, L, d),
        };
      }
      const [part, what, up] = r.pick([["L", "you move the screen to %", true], ["d", "you use slits %", false], ["λ", "you use waves %", true]] as const), k = r.pick([2, 3, 4, 5]), more = r.chance(0.5), first = r.pick([12, 20, 24, 30, 36, 40, 48, 60, 120]), unit = r.pick(["micrometers", "mm"]), grows = up === more, value = grows ? first * k : first / k;
      const small = ["", "", "half", "a third", "a quarter", "a fifth"][k], by = part === "L" ? (more ? `${k} times the distance` : `${small}${k > 2 ? " of" : ""} the distance`) : `${more ? `${k} times` : small} as ${part === "d" ? "far apart" : "long"}`;
      return {
        question: `Behind two slits you see bright stripes ${first} ${unit} apart. Then ${what.replace("%", by)}, and everything else stays the same. How far apart are the stripes now, in ${unit}?`,
        right: { value, why: `The stripes are λ L/d apart, and ${part} is ${up ? "on top" : "on the bottom"}. So the distance becomes ${grows ? `${k} times as large` : `${small} as large`}: ${num(value)} ${unit}.` },
        wrong: [
          miss(grows ? first / k : first * k, `It goes the other way. In λ L/d, the ${part} is ${up ? "on top" : "on the bottom"}.`, "other-way-around", `${first} ${grows ? "/" : "×"} ${k} = ${num(grows ? first / k : first * k)}`),
          miss(first, "The pattern does change. It depends on the difference between the two paths, and you've changed that.", "one-place-only", `It stays at ${first}`),
          miss(grows ? first * k * k : first / (k * k), "There's no square in λ L/d.", "other-way-around", `${first} ${grows ? "×" : "/"} ${k}² = ${num(grows ? first * k * k : first / (k * k))}`),
        ],
        typed: { unit, hint: `The distance between stripes is λ L/d. Is ${part} on top or on the bottom?` },
        solution: ["The stripes are λ L/d apart.", `Only ${part} has changed, by a factor of ${k}, and it's ${up ? "on top" : "on the bottom"}.`, `So ${first} ${grows ? "×" : "/"} ${k} = ${num(value)} ${unit}.`],
        sense: { L: "The directions stay the same, and they spread apart with distance, like the beams of two headlights.", d: "Moving the holes closer together makes the stripes wider. Most people are surprised by that the first time.", λ: "Red light makes wider stripes than blue light." }[part],
        proof: () => { const [l, L, d] = [1e-5, 1, 0.01], f = more ? k : 1 / k; return (first * sideways(part === "λ" ? l * f : l, part === "L" ? L * f : L, part === "d" ? d * f : d)) / sideways(l, L, d); },
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const [who, nm, ds, unitD] = r.pick([["Electrons pushed by 600 volts", 0.05, [200, 250, 400, 500], "nm"], ["Fast electrons", 0.005, [1, 2, 4, 5], "µm"], ["Very cold neutrons", 2, [20, 40, 50, 100], "µm"], ["Light from a red laser", 630, [50, 100, 200, 300], "µm"], ["Green light", 530, [40, 80, 100, 200], "µm"], ["Slow helium atoms", 0.1, [1, 2, 4, 8], "µm"], ["X-rays", 0.15, [5, 10, 20], "µm"]] as const), dShow = r.pick(ds), d = dShow * (unitD === "nm" ? 1e-9 : 1e-6), L = r.pick([0.3, 0.5, 0.8, 1, 1.5, 2]), l = nm * 1e-9, x = (l * L) / d, [value, unit] = handy(x), f = value / x, askL = r.chance(0.3), light = who.includes("ight");
        const show = round(value, 3), Lout = ((show / f) * d) / l;
        return {
          question: askL ? `${who} ${light ? "has" : "have"} a wavelength of ${num(nm)} nm. ${light ? "It goes" : "They go"} through two slits ${unitD === "nm" ? `${dShow} nm` : microns(dShow)} apart and ${light ? "makes" : "make"} stripes ${sized(show, unit)} apart. How far away is the screen, in meters?` : `${who} with a wavelength of ${num(nm)} nm ${light ? "goes" : "go"} through two slits ${unitD === "nm" ? `${dShow} nm` : microns(dShow)} apart. The screen is ${num(L)} m away. How far apart are the bright stripes, in ${unit}?`,
          right: askL ? { value: Lout, why: `Solving x = λ L/d for L gives L = x d/λ = ${num(show / f)} × ${num(d)} / ${below(l, 4)} = ${num(Lout)} m.` } : { value, why: `λ/d = ${num(l, 4)} / ${below(d)} = ${num(l / d, 4)}, and times ${num(L)} m that's ${num(x)} m, or ${sized(value, unit)}.` },
          wrong: askL ? [
            miss(1 / Lout, "The fraction is upside down. A screen farther away has wider stripes, so x goes on top.", "upside-down", `λ / (x d) = ${below(l, 4)} / (${num(show / f)} × ${num(d)}) = ${num(1 / Lout)}`),
            miss(Lout * 1000, "You slipped somewhere between nanometers, micrometers and meters.", "lost-power", `The digits are right, but the size came out as ${num(Lout * 1000)}`),
            miss(Lout * 2, "From bright to bright is one whole λ L/d. You took it for half of one.", "one-place-only", `2 × ${num(Lout)} = ${num(Lout * 2)} m`),
          ] : [
            miss(value * 1000, `You slipped somewhere between nanometers, micrometers and meters.`, "lost-power", `${num(x)} m written as ${num(value * 1000)} ${unit}`),
            miss((l * f) / d, "That's the angle λ/d. You still need the distance to the screen.", "stopped-early", `λ/d = ${num(l / d, 4)}`, `Read as a length in ${unit}: ${num((l * f) / d)}`),
            miss(value / 2, "At that place one path is half a wavelength longer, so it's dark there.", "one-place-only", `½ λ L/d = ${num(value / 2)} ${unit}`),
            miss(value / (L * L), "You divided by the distance to the screen. But farther away the stripes have to be wider.", "other-way-around", `λ / (d L) = ${num(value / (L * L))}`),
          ],
          typed: { unit: askL ? "m" : unit, hint: askL ? "x = λ L/d. Turn everything into meters and solve for L." : "Use λ L/d. Work out λ/d first, with both in meters. It has no unit." },
          solution: [`In meters, λ = ${num(l, 4)} m and d = ${num(d)} m.`, askL ? `The stripes are ${num(show)} ${unit} = ${num(show / f)} m apart.` : `λ/d = ${num(l / d, 4)}. It has no unit, because we divided meters by meters. This is the angle from one stripe to the next.`, askL ? `x = λ L/d, so L = x d/λ = ${num(show / f)} × ${num(d)} / ${below(l, 4)}.` : `Now multiply by the distance: ${num(l / d, 4)} × ${num(L)} m = ${num(x)} m.`, askL ? `L = ${num(Lout)} m.` : unit === "m" ? `That's ${num(value)} m.` : `${capital(ONE[unit])}, so that's ${sized(value, unit)}.`],
          sense: unit === "mm" ? "You could see stripes like these with the naked eye." : "A hair is about 60 micrometers wide, so to see stripes like these you need a magnifier or a fine detector.",
          proof: () => (askL ? solve((q) => sideways(l, q, d) - show / f, 0.01, 50) : sideways(l, L, d) * f),
        };
      }
      const [who, m, vs] = r.pick(FLIERS), v = r.pick(vs), p = m * v, l = PLANCK_H / p, [value, unit] = l < 1e-10 ? [l * 1e12, "picometers"] : [l * 1e9, "nanometers"], f = value / l;
      return {
        question: `${who} have a mass of ${num(m)} kg each and fly at ${num(v)} m/s. What's their wavelength, in ${unit}? (h = 6.6 × 10⁻³⁴, and ${ONE[unit]}.)`,
        right: { value, why: `p = ${num(m)} × ${num(v)} = ${num(p)}, and h/p = ${num(l, 4)} m, or ${sized(value, unit)}.` },
        wrong: [
          miss(value * 1000, "The digits are right. You slipped somewhere between meters and the small units.", "lost-power", `${num(l, 4)} m written as ${num(value * 1000)} ${unit}`),
          miss(value * v, "You divided h by the mass alone. Momentum is mass times speed.", "one-place-only", `h / m = ${num(l * v, 4)}, or ${num(value * v)} in ${unit}`),
          miss(value * 2, "You used half of m v, as in ½ m v². Momentum doesn't have that half.", "stopped-early", `h / (½ m v) = ${num(2 * l)} m, or ${num(2 * value)} ${unit}`),
          miss(value / v, "You used v² instead of v. That's for energy. Momentum is m v.", "other-way-around", `h / (m v²) = ${num(l / v)}, or ${num(value / v)} in ${unit}`),
        ],
        typed: { unit, hint: "First find the momentum, p = m v. Then λ = h/p, in meters." },
        solution: [`The momentum is p = m v = ${num(m)} × ${num(v)} = ${num(p)}.`, `λ = h/p = 6.6 × 10⁻³⁴ / ${below(p)} = ${num(l, 4)} m.`, `In ${unit}: ${num(value)}.`],
        sense: `An atom is about 100 picometers wide. ${l > 1.5e-10 ? "This wavelength is longer than that." : l < 5e-11 ? "This wavelength is a good deal shorter." : "This wavelength is about the same size."}`,
        // A wave whose arrow turns once over the length λ carries h/λ: find the length at which this is the momentum that was built up by a steady push.
        proof: () => { let push = 0; for (let i = 0; i < 1000; i++) push += (m * v) / 1000; return f * solve((q) => push - PLANCK_H / q, l / 10, l * 10); },
      };
    }
    const kind = r.int(0, 3);
    if (kind === 0) {
      const [who, m, vs, ds] = r.pick(FLIERS), v = r.pick(vs), dnm = r.pick(ds), L = r.pick([0.5, 1, 1.25, 2, 5]), l = PLANCK_H / (m * v), d = dnm * 1e-9, x = (l * L) / d, [value, unit] = handy(x), f = value / x;
      return {
        question: `${who} (${num(m)} kg each) fly at ${num(v)} m/s through two slits ${num(dnm)} nm apart. How far apart are the stripes on a screen ${num(L)} m behind the slits, in ${unit}? (h = 6.6 × 10⁻³⁴)`,
        right: { value, why: `λ = h/(m v) = ${num(l, 4)} m, and λ L/d = ${num(l, 4)} × ${num(L)} / ${below(d)} = ${num(x)} m, or ${sized(value, unit)}.` },
        wrong: [
          miss(value * 1000, "You slipped somewhere between nanometers, micrometers and meters.", "lost-power", `${num(x)} m written as ${num(value * 1000)} ${unit}`),
          miss(l * f, "That's the wavelength. To get the distance on the screen, use λ L/d.", "stopped-early", `λ = ${num(l, 4)} m = ${num(l * f)} ${unit}`),
          miss(value * v, "You left the speed out of the momentum.", "one-place-only", `λ = h / m = ${num(l * v, 4)} m`, `λ L/d = ${num(x * v)} m = ${num(value * v)} ${unit}`),
          miss(value / 2, "At that place one path is half a wavelength longer, so it's dark there.", "one-place-only", `½ λ L/d = ${num(value / 2)}`),
        ],
        typed: { unit, hint: "There are two steps: λ = h/(m v), then λ L/d. Do it all in meters." },
        solution: [`The momentum is ${num(m)} × ${num(v)} = ${num(m * v)}.`, `That gives a wavelength of 6.6 × 10⁻³⁴ / ${below(m * v)} = ${num(l, 4)} m.`, `The angle from one stripe to the next is λ/d = ${num(l, 4)} / ${below(d)} = ${num(l / d, 4)}.`, `On the screen, that's ${num(l / d, 4)} × ${num(L)} = ${num(x)} m, or ${sized(value, unit)}.`],
        sense: who.includes("olecules") ? "People have really done experiments like this. The molecules are far larger than their own wavelength, and they still make stripes." : "For comparison, a hair is about 60 micrometers wide.",
        proof: () => sideways(l, L, d) * f,
      };
    }
    if (kind === 1) {
      const V1 = r.pick([100, 150, 200, 300, 400, 600]), k = r.pick([4, 9, 16, 25].filter((q) => q * V1 <= 5400)), root = Math.sqrt(k), up = r.chance(0.5), first = r.pick([15, 24, 30, 36, 45, 60, 90, 120]), value = up ? first / root : first * root;
      return {
        question: `Electrons pushed by ${num(up ? V1 : V1 * k)} volts make stripes ${first} micrometers apart. Then you change the voltage to ${num(up ? V1 * k : V1)} volts, and everything else stays the same. How far apart are the stripes now, in micrometers? (The electrons are still slow compared with light.)`,
        right: { value, why: `The voltage sets the energy, ½ m v². ${up ? `With ${k} times the energy the speed is ${root} times as large, so the wavelength is 1/${root} as long` : `With 1/${k} of the energy the speed is 1/${root} as large, so the wavelength is ${root} times as long`}: ${num(value)} micrometers.` },
        wrong: [
          miss(up ? first / k : first * k, "The voltage sets the energy, and that goes as the square of the speed. But the wavelength depends on the speed itself.", "other-way-around", `${first} ${up ? "/" : "×"} ${k} = ${num(up ? first / k : first * k)}`),
          miss(up ? first * root : first / root, `${up ? "More" : "Less"} voltage makes the electrons ${up ? "faster" : "slower"}, and ${up ? "faster ones have shorter" : "slower ones have longer"} waves.`, "other-way-around", `${first} ${up ? "×" : "/"} ${root} = ${num(up ? first * root : first / root)}`),
          miss(first, "The speed has changed, so the wavelength has too.", "one-place-only", `It stays at ${first}`),
        ],
        typed: { unit: "micrometers", hint: "If the energy is ½ m v², how does the speed change with the voltage? And how does the wavelength change with the speed?" },
        solution: ["The voltage gives the electrons energy of motion, ½ m v².", up ? `${k} times the voltage means ${k} times the energy. Energy goes as v², so the speed and the momentum are √${k} = ${root} times as large.` : `1/${k} of the voltage means 1/${k} of the energy. Energy goes as v², so the speed and the momentum are √(1/${k}) = 1/${root} as large.`, `Since λ = h/p, the wavelength becomes ${up ? `1/${root} as long` : `${root} times as long`}, and the distance between stripes changes with it.`, `So we get ${first} ${up ? "/" : "×"} ${root} = ${num(value)} micrometers.`],
        sense: "The lesson's numbers fit this. 600 volts gave 0.05 nm and 50,000 volts about 0.005 nm, so 83 times the voltage made the wavelength a little over a tenth as long.",
        proof: () => { const speed = (V: number) => solve((v) => 0.5 * ELECTRON * v * v - 1.602e-19 * V, 0, 1e9), l = (V: number) => PLANCK_H / (ELECTRON * speed(V)); return up ? (first * l(V1 * k)) / l(V1) : (first * l(V1)) / l(V1 * k); },
      };
    }
    if (kind === 2) {
      const [thing, m, v, dm, wide] = r.pick([["A speck of dust", 1e-9, 1e-3, 1e-3, 1e-3], ["A grain of flour", 1e-10, 1e-2, 1e-3, 1e-3], ["A grain of sand", 1e-6, 1e-2, 1e-2, 1e-3], ["A mosquito", 2e-6, 0.5, 0.05, 1e-2], ["A marble", 5e-3, 2, 0.05, 1e-2], ["A tiny drop of fog", 5e-13, 1e-3, 1e-4, 1e-3], ["A single bacterium", 1e-15, 1e-4, 1e-5, 1e-4]] as const), L = r.pick([1, 2, 5]), l = PLANCK_H / (m * v), x = (l * L) / dm, count = wide / x;
      return {
        question: `${thing} (${num(m)} kg) moves at ${num(v)} m/s toward a wall with two openings ${num(dm * 1000)} mm apart. The screen is ${num(L)} m behind the wall. How many stripes would fit side by side under a detector ${num(wide * 1000)} mm wide? (h = 6.6 × 10⁻³⁴)`,
        right: { text: `About ${num(count, 2)}`, value: count, why: `λ = h/(m v) = ${num(l, 2)} m, so the stripes are λ L/d = ${num(x, 2)} m apart, and ${num(wide)} / ${below(x, 2)} = ${num(count, 2)}.` },
        wrong: r.shuffle([
          { ...miss(1, "The wavelength is far too short for that. The hill is what you see when a huge number of stripes get averaged.", "big-is-exempt", "Something this big makes one smooth hill"), text: "None, one smooth hill covers it all" },
          { ...miss(x / wide, "The fraction is upside down. Ask how many times the width of a stripe fits into the detector.", "upside-down", `${num(x, 2)} / ${num(wide)} = ${num(x / wide, 2)}`), text: `About ${num(x / wide, 2)}` },
          { ...miss(count / 1e6, "You slipped with the powers of ten along the way. Turn all lengths into meters first.", "lost-power", `${num(count, 2)} became ${num(count / 1e6, 2)}`), text: `About ${num(count / 1e6, 2)}` },
          { ...miss(wide / l, "You divided by the wavelength. The stripes are farther apart than that, by a factor of L/d.", "stopped-early", `${num(wide)} / ${below(l, 2)} = ${num(wide / l, 2)}`), text: `About ${num(wide / l, 2)}` },
          { ...miss(count * 1e6, "You slipped with the powers of ten along the way. Turn all lengths into meters first.", "lost-power", `${num(count, 2)} became ${num(count * 1e6, 2)}`), text: `About ${num(count * 1e6, 2)}` },
        ]),
        solution: [`p = m v = ${num(m)} × ${num(v)} = ${num(m * v)}.`, `λ = h/p = ${num(l, 2)} m.`, `The stripes are λ L/d = ${num(l, 2)} × ${num(L / dm)} = ${num(x, 2)} m apart.`, `So ${num(wide)} / ${below(x, 2)} = ${num(count, 2)} of them fit under the detector.`],
        sense: "The detector shows the average over all of them, and that's the plain sum P₁ + P₂. That's why we never see these stripes in daily life.",
        proof: () => wide / sideways(l, L, dm),
      };
    }
    const nm = r.pick([0.05, 0.1, 0.2, 500, 600]), l = nm * 1e-9, d = nm < 1 ? r.pick([250, 500, 1000]) * 1e-9 : r.pick([50, 100, 200]) * 1e-6, L = r.pick([0.5, 1, 2]), waves = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), x = (waves * l * L) / d, [show, unit] = handy(x), bright = Number.isInteger(waves);
    return {
      question: `Waves ${num(nm)} nm long go through two slits ${d < 1e-6 ? `${num(d * 1e9)} nm` : microns(round(d * 1e6, 6))} apart. A detector on the screen, ${num(L)} m behind them, is ${sized(show, unit)} to the side of the middle. By how many wavelengths is one path longer than the other there? (This also tells you whether it's bright or dark.)`,
      right: { value: waves, why: `One path is longer by d x/L = ${num(d)} × ${num(x)} / ${num(L)} = ${num((d * x) / L)} m. That's ${many(waves, "wavelength")}, so it's ${bright ? "bright" : "dark"} there.` },
      wrong: [
        miss(1 / waves, "The fraction is upside down. Divide the extra path by the wavelength.", "upside-down", `λ L / (d x) = ${num(1 / waves)}`),
        miss(waves * 1000, "You slipped somewhere between nanometers, micrometers and meters.", "lost-power", `The digits are right, but the size came out as ${num(waves * 1000)}`),
        miss(waves * 2, "You counted half wavelengths. The question asks for whole ones.", "one-place-only", `${many(waves, "wavelength")}, or ${many(waves * 2, "half wavelength")}`),
      ],
      typed: { unit: "wavelengths", hint: "One path is longer by d x/L. How many wavelengths fit into that?" },
      solution: [`One path is longer by d x/L. In meters, that's ${num(d)} × ${num(x)} / ${num(L)} = ${num((d * x) / L)} m.`, `One wavelength is ${num(l, 4)} m, so the difference is ${many(waves, "wavelength")}.`, bright ? "That's a whole number, so crest meets crest and the place is bright." : "That leaves half a wavelength over, so crest meets trough and the place is dark."],
      sense: `The stripes are λ L/d = ${num((l * L) / d)} m apart, and the detector is ${many(waves, "such step")} from the middle.`,
      proof: () => (2 * x * d) / (Math.hypot(L, x + d / 2) + Math.hypot(L, x - d / 2)) / l,
    };
  },
};

const booksBalance: Idea = {
  id: "books-balance", name: "Nothing is created and nothing is lost",
  spot: "You're comparing bright and dark stripes with each other, with the whole screen, or with what the holes give when something records the path.",
  teach: [
    "Take a flat bed of sand and rake it into ridges and furrows. All the sand in the ridges came out of the furrows, and you haven't added a grain. If you smooth it flat again, it's as deep as before.",
    "Two holes together give you the flat bed: what hole 1 gives plus what hole 2 gives. Interference is the rake. Say 9 and 1 a second arrive at a place with one hole open, so the bed is 10 deep. The arrows are 3 and 1, so the ridges are 4² = 16 and the furrows are 2² = 4. And the average, (16 + 4) / 2, is 10 again.",
    "So a bright stripe is above the plain sum by exactly as much as a dark one is below it, 2 a₁ a₂. For the whole screen, that means two equal holes let through twice as many as one. You only get four times as many on top of a ridge.",
    "It also tells you what you'll see if a counter is wider than the stripes, or if something records the path. Either way the ridges are gone and the flat bed is left.",
  ],
  see: {
    demo: { plot: "whichhole" },
    guess: "Set the slider to 0%, so that nothing records the path, and read off the middle and the dark stripe beside it. Then go to 100%. The middle is going to lose electrons. Will the dark stripe gain about as many, or will some get lost?",
    saw: "The middle drops from 3.81 to 1.90, and the dark stripe rises from 0.01 to 1.78. So one loses about 1.9 and the other gains about 1.8. (It isn't exactly the same, because the two places aren't quite equally far from the holes.) The electrons have only been moved.",
  },
  plan: [
    "Is it one spot or the whole screen? For the whole screen, add the counts from the holes.",
    "The flat bed is a₁² + a₂². The ridge is (a₁ + a₂)², and the furrow is (a₁ − a₂)².",
    "The flat bed is halfway between ridge and furrow.",
    "To work backward, take the roots of ridge and furrow. They're a₁ + a₂ and a₁ − a₂.",
  ],
  say: {
    ask: "If four times as many electrons land in the middle, where do the extra ones come from?",
    points: ["Two holes let through twice as many in total", "The middle gets twice as many as that", "The dark stripes get fewer, down to none", "Over the whole screen it evens out"],
    model: "They're missing somewhere else. Two holes let through twice as many electrons as one, and no more than that. In the middle of a bright stripe you get four times as many, but in the dark stripes beside it you get hardly any. If I count the whole screen, ridges and furrows together, it comes to exactly twice as many. Interference doesn't make electrons. It only changes where they're likely to land.",
  },
  step: "Both rules at one spot",
  make: (r, level): Made | null => {
    const [what, per] = r.pick(ARRIVALS);
    if (level === 1) {
      const a = r.int(2, 10), b = r.not(1, 9, [a]), kind = r.int(0, 2);
      if (kind === 0) {
        const N1 = r.pick([200, 300, 400, 500, 600, 900, 1200]), equal = r.chance(0.4), N2 = equal ? N1 : r.pick([100, 150, 250, 350, 450, 800]);
        return {
          question: `With only hole 1 open, ${num(N1)} ${what} ${per} reach the screen, counted over the whole of it. With only hole 2 open, it's ${num(N2)}${equal ? " as well" : ""}. Now both are open, and you see clear stripes. How many ${what} ${per} reach the whole screen?`,
          right: { value: N1 + N2, why: `Interference moves them from dark places to bright ones and doesn't lose any, so it's ${num(N1)} + ${num(N2)} = ${num(N1 + N2)}.` },
          wrong: [
            miss((Math.sqrt(N1) + Math.sqrt(N2)) ** 2, "Adding the arrows gives you the count in the middle of a bright stripe. The dark stripes are part of the screen too.", "one-place-only", `(√${num(N1)} + √${num(N2)})² = ${num((Math.sqrt(N1) + Math.sqrt(N2)) ** 2)}`),
            miss(Math.max(N1, N2), "The second hole lets through its own share, and those don't get lost.", "one-place-only", `The larger one: ${num(Math.max(N1, N2))}`),
            miss((N1 + N2) / 2, "The stripes don't swallow half of them. Whatever is missing in the dark ones lands in the bright ones.", "one-place-only", `Half of ${num(N1 + N2)} = ${num((N1 + N2) / 2)}`),
          ],
          typed: { unit: per, hint: "This time it's the whole screen and not one spot. Do the stripes create or lose any?" },
          solution: ["At a single spot, the count can be more or less than the plain sum, because the extra piece 2 a₁ a₂ cos δ is positive as often as it's negative.", `Over the whole screen, the extra piece adds up to zero.`, `So ${num(N1)} + ${num(N2)} = ${num(N1 + N2)} arrive in all.`],
          sense: "Each hole lets through its own share. If the total could be anything else, interference would be creating or destroying particles.",
          proof: () => { let all = 0; for (let i = 0; i < 24; i++) all += shaken([[Math.sqrt(N1), 0], [Math.sqrt(N2), 15 * i]]); return all / 24; },
        };
      }
      const bright = (a + b) ** 2, dark = (a - b) ** 2, flat = a * a + b * b, askDark = kind === 2;
      if (askDark && dark === 0) return null;
      return {
        question: askDark ? `In the middle of a bright stripe, ${bright} ${what} ${per} arrive. When something records the path, the stripes vanish and ${flat} ${per} arrive everywhere around there. How many ${what} ${per} arrive in the middle of a dark stripe when nothing records the path?` : `Behind two holes, ${bright} ${what} ${per} arrive in the middle of a bright stripe, and ${dark} in the middle of the dark stripe beside it. Then you switch on a lamp that records the path of every single one. How many ${per} arrive at each of these places now?`,
        right: askDark ? { value: dark, why: `The dark stripe is as far below ${flat} as the bright one is above it: ${bright} − ${flat} = ${bright - flat}, and ${flat} − ${bright - flat} = ${dark}.` } : { value: flat, why: `The plain sum is halfway between bright and dark: (${bright} + ${dark}) / 2 = ${flat}.` },
        wrong: askDark ? [
          miss(bright - flat, "That's how far the bright stripe is above the plain sum. The dark one is just as far below it.", "stopped-early", `${bright} − ${flat} = ${bright - flat}`),
          miss(flat / 2, "The dark stripe doesn't lose half. It loses exactly what the bright one gains.", "one-place-only", `${flat} / 2 = ${num(flat / 2)}`),
          miss(flat, "That's the count when the path is recorded. The dark stripe gets fewer.", "one-place-only", `${flat} everywhere`),
        ] : [
          miss(bright + dark, "You added them, but those counts are for two different places. What you need is the average.", "one-place-only", `${bright} + ${dark} = ${bright + dark}`),
          miss(bright, "Once the path is recorded, the bright stripe loses what interference had brought there.", "one-place-only", `It stays at ${bright}`),
          miss(((a + b + Math.abs(a - b)) / 2) ** 2, "That's what the stronger hole gives alone. The other one is open too.", "one-place-only", `The stronger hole alone: ${Math.max(a, b) ** 2}`),
        ],
        typed: { unit: per, hint: askDark ? "How far is the bright stripe above the plain sum? The dark one is just as far below it." : "Rake the ridges back into the furrows. How deep is the flat bed?" },
        solution: askDark ? [`The plain sum is ${flat}. The bright stripe has ${bright} − ${flat} = ${bright - flat} more, and that's 2 a₁ a₂.`, `The dark stripe has just as much less, so it gets ${flat} − ${bright - flat} = ${dark}.`] : ["The bright stripe is a₁² + a₂² + 2 a₁ a₂, and the dark one is a₁² + a₂² − 2 a₁ a₂.", `If you add them, the extra pieces cancel, so ${bright} + ${dark} = ${bright + dark} is twice the plain sum.`, `So ${bright + dark} / 2 = ${flat} arrive at each place.`],
        sense: `The arrows are ${a} and ${b}: ${a}² + ${b}² = ${flat}, (${a} + ${b})² = ${bright} and (${a} − ${b})² = ${dark}.`,
        proof: () => (askDark ? shaken([[a, 0], [b, 180]]) : (shaken([[a, 0], [b, 40]]) + shaken([[a, 0], [b, 220]])) / 2),
      };
    }
    if (level === 2) {
      const a = r.int(3, 12), b = r.int(1, a - 1), bright = (a + b) ** 2, dark = (a - b) ** 2, strong = r.chance(0.5), value = strong ? a * a : b * b;
      if (r.chance(0.5)) return {
        question: `Behind two unequal holes, ${bright} ${what} ${per} arrive in the middle of the bright stripes and ${dark} in the middle of the dark ones. How many ${per} would arrive there with only the ${strong ? "stronger" : "weaker"} hole open?`,
        right: { value, why: `The roots are a₁ + a₂ = ${a + b} and a₁ − a₂ = ${a - b}. So the arrows are ${a} and ${b}, and ${strong ? a : b}² = ${value}.` },
        wrong: [
          miss((bright + (strong ? dark : -dark)) / 2, strong ? "That's what both holes give when the path is recorded." : "Half the difference is 2 a₁ a₂, the height of a ridge above the flat bed. It doesn't belong to one hole.", "squared-first", `(${bright} ${strong ? "+" : "−"} ${dark}) / 2 = ${num((bright + (strong ? dark : -dark)) / 2)}`),
          miss(strong ? a : b, "That's the arrow of this hole. The count is its square.", "arrow-or-square", `(${a + b} ${strong ? "+" : "−"} ${a - b}) / 2 = ${strong ? a : b}`),
          miss(strong ? b * b : a * a, `That's the ${strong ? "weaker" : "stronger"} hole.`, "stopped-early", `${strong ? b : a}² = ${strong ? b * b : a * a}`),
          miss(bright / 4, "A quarter would be right for two equal holes. If these were equal, the dark stripes would be empty.", "one-place-only", `${bright} / 4 = ${num(bright / 4)}`),
        ],
        typed: { unit: per, hint: "The roots of the two counts are the sum and the difference of the two arrows." },
        solution: [`The bright count is (a₁ + a₂)², so a₁ + a₂ = √${bright} = ${a + b}.`, `The dark count is (a₁ − a₂)², so a₁ − a₂ = √${dark} = ${a - b}.`, `Half the sum of those is ${a}, and half the difference is ${b}. These are the arrows.`, `The ${strong ? "stronger" : "weaker"} hole alone gives ${strong ? a : b}² = ${value}.`],
        sense: `Let's check: ${a}² + ${b}² = ${a * a + b * b}, and that's halfway between ${bright} and ${dark}.`,
        proof: () => solve((q) => { const other = (bright + dark) / 2 - q; return shaken([[Math.sqrt(q), 0], [Math.sqrt(Math.max(0, other)), 0]]) - bright; }, strong ? (bright + dark) / 4 : 0, strong ? (bright + dark) / 2 : (bright + dark) / 4),
      };
      const N = r.pick([20, 25, 30, 40, 50, 60, 80]), k = r.pick([1, 2, 3, 4]), top = r.chance(0.5), weak = N / (k * k), value2 = (Math.sqrt(N) + (top ? 1 : -1) * Math.sqrt(weak)) ** 2;
      if (value2 < 0.5 || !Number.isInteger(weak * 4)) return null;
      return {
        question: `Hole 1 alone brings ${N} ${what} ${per} to a place on the screen. ${k === 1 ? "Hole 2 is just as large" : `Hole 2 is covered by a thin foil that lets only 1 in ${k * k} through, so it brings ${num(weak)}`}. Nothing records the path. How many ${what} ${per} arrive at the ${top ? "brightest" : "darkest"} places near there?`,
        right: { value: value2, why: `The arrow of hole 2 is ${k === 1 ? "just as long" : `1/${k} as long`}, so the sum is ${num(1 + (top ? 1 : -1) / k)} times as long as the arrow of hole 1. The square of that times ${N} is ${num(value2)}.` },
        wrong: [
          miss(N + weak, "That's the plain sum. It's right when something records the path.", "squared-first", `${N} + ${num(weak)} = ${num(N + weak)}`),
          miss(top ? 4 * N : N - weak, top ? "You only get four times as many from two equal holes." : "You subtracted the counts. It's the arrows that work against each other.", top ? "one-place-only" : "squared-first", top ? `4 × ${N} = ${4 * N}` : `${N} − ${num(weak)} = ${num(N - weak)}`),
          miss(N * (1 + (top ? 1 : -1) / (k * k)) ** 2, `1 in ${k * k} is a count. The arrow shrinks by the root of that, to 1/${k}.`, "arrow-or-square", `(1 ${top ? "+" : "−"} 1/${k * k})² × ${N} = ${num(N * (1 + (top ? 1 : -1) / (k * k)) ** 2)}`),
          miss((Math.sqrt(N) + (top ? -1 : 1) * Math.sqrt(weak)) ** 2, `That's a ${top ? "dark" : "bright"} place.`, "lost-lag", `(1 ${top ? "−" : "+"} 1/${k})² × ${N} = ${num((Math.sqrt(N) + (top ? -1 : 1) * Math.sqrt(weak)) ** 2)}`),
        ].filter((w) => w.value > 0),
        typed: { unit: per, hint: `Measure in arrows of hole 1. How long is the arrow of hole 2 if its square is ${k === 1 ? "just as large" : `1/${k * k}`}?` },
        solution: [`Let's say the arrow of hole 1 is 1 long. Its square stands for ${N}.`, k === 1 ? "The arrow of hole 2 is 1 long as well." : `Hole 2 brings 1/${k * k} of that, so its arrow is √(1/${k * k}) = 1/${k} long.`, `At the ${top ? "brightest places they point the same way" : "darkest places they point opposite ways"}, so we get 1 ${top ? "+" : "−"} ${k === 1 ? "1" : `1/${k}`} = ${num(1 + (top ? 1 : -1) / k)}.`, `The square is ${num((1 + (top ? 1 : -1) / k) ** 2)}, and times ${N} that's ${num(value2)}.`],
        sense: k > 1 ? `The plain sum would be ${num(N + weak)}. So even a hole that brings only ${num(100 / (k * k), 2)}% as many as the other makes clear stripes.` : "For two equal holes, that's four times what one gives.",
        proof: () => N * shaken([[1, 0], [1 / k, top ? 0 : 180]]),
      };
    }
    const a = r.int(3, 10), b = r.int(2, a - 1), flat = a * a + b * b, extra = 2 * a * b;
    if (r.chance(0.5)) {
      const caught = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8]), bright = flat + (1 - caught) * extra, dark = flat - (1 - caught) * extra;
      if (what === "photons" || dark <= 0) return null;
      return {
        question: `Hole 1 alone brings ${a * a} ${what} ${per} to a place, and hole 2 alone brings ${b * b}. A dim lamp records the path of some of them. Now ${num(bright, 4)} ${per} arrive in the middle of the bright stripes and ${num(dark, 4)} in the middle of the dark ones. What percentage of the ${what} does the lamp catch?`,
        right: { value: 100 * caught, why: `Full stripes would rise ${extra} above the plain sum of ${flat}. These rise only ${num(bright, 4)} − ${flat} = ${num(bright - flat)}, which is ${num(1 - caught)} of that. So ${num(100 * caught)}% were caught.` },
        wrong: [
          miss(100 * (1 - caught), "That's the share that wasn't caught. Those are the ones that still make stripes.", "stopped-early", `${num(bright - flat)} / ${extra} = ${num(1 - caught)}`),
          miss((100 * dark) / bright, "You compared the dark stripe with the bright one. But the holes aren't equal, so the dark stripes wouldn't be empty even without a lamp.", "one-place-only", `${num(dark, 4)} / ${num(bright, 4)} = ${num(dark / bright)}`),
          miss((100 * dark) / flat, "You compared the dark stripe with the plain sum. But a dark stripe can get some even without a lamp.", "one-place-only", `${num(dark, 4)} / ${flat} = ${num(dark / flat)}`),
        ],
        typed: { unit: "%", hint: "How far would the bright stripes rise above the plain sum without a lamp? And how far do they rise now?" },
        solution: [`The ones that are caught give the flat sum, ${a * a} + ${b * b} = ${flat}. The ones that are missed make full stripes, up to 2 × ${a} × ${b} = ${extra} above and below that.`, `Now the bright stripes only rise ${num(bright, 4)} − ${flat} = ${num(bright - flat)} above it.`, `So the share that was missed is ${num(bright - flat)} / ${extra} = ${num(1 - caught)}.`, `The lamp caught ${num(100 * caught)}%.`],
        sense: `The average of bright and dark is (${num(bright, 4)} + ${num(dark, 4)}) / 2 = ${flat}, with the lamp or without it. Nothing gets lost.`,
        proof: () => 100 * solve((q) => bright - (q * (shaken([[a, 0], [b, 90]])) + (1 - q) * shaken([[a, 0], [b, 0]])), 0, 1),
      };
    }
    const top = r.chance(0.5), value = flat + (top ? 1 : -1) * 0.637 * extra;
    if (value <= 0.5) return null;
    return {
      question: `On one part of the screen, hole 1 alone would send ${a * a} ${what} ${per} to a detector, and hole 2 alone ${b * b}. With both open there are stripes, and the detector is half as wide as the distance between two bright ones. It's centered on the middle of a ${top ? "bright" : "dark"} stripe. How many ${per} does it count? (Averaged over the half turn around its top, a cosine is 0.637.)`,
      right: { value, why: `The extra piece is ${top ? "+" : "−"}${extra} right in the middle of the stripe, but averaged over this detector it's only 0.637 of that. So ${flat} ${top ? "+" : "−"} 0.637 × ${extra} = ${num(value)}.` },
      wrong: [
        miss(flat + (top ? 1 : -1) * extra, "That's for a very narrow detector, right in the middle of the stripe. This one also covers places where the arrows have turned away from that.", "one-place-only", `${flat} ${top ? "+" : "−"} ${extra} = ${flat + (top ? 1 : -1) * extra}`),
        miss(flat, "The extra piece only averages to zero if the detector covers whole stripes. This one covers half of one.", "one-place-only", `${a * a} + ${b * b} = ${flat}`),
        miss(flat + (top ? -1 : 1) * 0.637 * extra, `You've got the sign the wrong way around. Near a ${top ? "bright" : "dark"} stripe the extra piece ${top ? "adds" : "takes away"}.`, "lost-lag", `${flat} ${top ? "−" : "+"} 0.637 × ${extra} = ${num(flat + (top ? -1 : 1) * 0.637 * extra)}`),
        miss(flat + (top ? 1 : -1) * 0.637 * a * b, "The extra piece is 2 a₁ a₂ cos δ. You left out the 2.", "one-place-only", `${flat} ${top ? "+" : "−"} 0.637 × ${a * b} = ${num(flat + (top ? 1 : -1) * 0.637 * a * b)}`),
      ].filter((w) => w.value > 0),
      typed: { unit: per, hint: "The plain sum is the same everywhere. You only have to average the extra piece, 2 a₁ a₂ cos δ, over the detector." },
      solution: [`The plain sum is ${a * a} + ${b * b} = ${flat}, and it's the same all over the detector.`, `The extra piece is 2 a₁ a₂ cos δ, with 2 × ${a} × ${b} = ${extra}.`, `The detector is half as wide as the distance between bright stripes, so δ makes half a turn across it. Around the middle of a ${top ? "bright" : "dark"} stripe the cosine averages ${top ? "" : "−"}0.637.`, `So it counts ${flat} ${top ? "+" : "−"} 0.637 × ${extra} = ${num(value)}.`],
      sense: `A detector as wide as a whole stripe would count ${flat} and wouldn't notice the stripes at all. That's why nobody sees the stripes that marbles make.`,
      proof: () => { let sum = 0; for (let i = 0; i < 60; i++) sum += shaken([[a, 0], [b, (top ? 0 : 180) - 90 + 3 * (i + 0.5)]]); return sum / 60; },
    };
  },
};

const LANDINGS: Cases = {
  1: [
    (r) => {
      const [grain, film] = r.pick([["one small spot turns dark", "photographic plate"], ["one dot lights up", "camera chip"], ["one point flashes", "glowing screen"]] as const), what = r.pick(["electrons", "photons", "neutrons", "atoms"]);
      return {
        question: `When one of the ${what} lands on a ${film}, ${grain}. You turn the source down until hardly anything arrives. What does the ${film} show after a short while?`,
        right: ["A few full marks, scattered around", "Each one lands whole, in one place. A weak source sends fewer of them, but they aren't any weaker."],
        wrong: [["The whole pattern of stripes, very faint", "That's what a weak water wave would do. Here every arrival makes one full mark, and it takes a great many of them to build up stripes.", "jelly-or-crowd"], ["Nothing, because such a weak beam can't make a mark", "Every single one can make a full mark. There are fewer of them, but none is too weak.", "dim-is-gentle"]],
        solution: ["When you turn down the source, fewer of them set out, but each one is the same as before.", "Whatever arrives, arrives whole and makes one full mark.", "So after a short while there are a few marks. It takes thousands to show the stripes."],
        sense: "Photographs taken in very weak light look just like this, grainy, with single bright specks.",
        because: "If single arrivals were too faint to leave a mark, it would take two at once, and the number of marks would drop as the square of the strength. In fact it drops in step with it.",
      };
    },
    (r) => {
      const what = r.pick(["electrons", "photons", "neutrons"]), n = r.pick([2, 10, 100]);
      return {
        question: `The screen is covered with ${n} detectors, side by side. The source sends ${what} so rarely that there's never more than one on its way. How many detectors click for each one that arrives?`,
        right: ["Always exactly one, and nobody can say in advance which", "What arrives is whole. Only the chance is spread over all the detectors."],
        wrong: [["Several at once, each a little, because it's spread out like a wave", "Two detectors have never shared one. What's spread out is the amplitude, and the chance along with it.", "jelly-or-crowd"], ["Always the same one, because they all start out alike", "They start out alike and still land in different places. The same start gives you the same chances, not the same place.", "note-in-pocket"]],
        solution: ["One click is one whole arrival. No detector ever reports half of one.", "So each one that arrives gives exactly one click.", "The amplitude doesn't tell you which detector it will be. It gives you a chance for each of them."],
        sense: "The chances of all the detectors add up to 1, because it has to land somewhere.",
        because: "Add up all the clicks at the end of the day, and you get exactly the number that arrived. If some had been shared, there would be too many.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), what = r.pick(["electrons", "photons", "atoms"]), gap = r.pick(["one a minute", "one every ten seconds", "one an hour"]);
      return {
        question: `${who} says, "The stripes come from the ${what} pushing each other around on the way." To test this, only ${gap} is sent. What do you see after many thousands of them?`,
        right: ["The same stripes, so they aren't caused by pushing", "Each one was alone in the apparatus. Whatever makes the stripes has to work for a single one."],
        wrong: [["One smooth hill, so the idea is right", "People have tried this, and the stripes were there. No partner is needed.", "jelly-or-crowd"], ["Two sharp heaps, one behind each hole", "That's what you'd get if each one went straight through one hole. But even one that's all alone lands where the two arrows help each other.", "one-or-other"]],
        solution: ["If the stripes came from pushing, one that's alone couldn't help to make them.", `With ${gap}, each one is alone. The one before it landed long ago.`, "The stripes appear anyway. So what adds up is the two paths of a single particle, not two particles."],
        sense: "In the lesson, the electrons are 124 km apart on average, in an apparatus only a meter or two long.",
        because: "Take a thousand machines that each fire a single shot, and lay their results on top of each other. You get the same stripes, even though those shots never met.",
      };
    },
    (r) => {
      const [thing, whole] = r.pick([["an electron", "electron"], ["a neutron", "neutron"], ["a photon", "photon"], ["a sodium atom", "atom"]] as const);
      return {
        question: `Somebody asks you, "Is ${thing} a wave or a little ball?" Which answer fits everything that's been measured?`,
        right: [`It lands whole like a ball, but its chances add up like waves`, "That says what it does in both parts of the experiment. No single picture from daily life can do that."],
        wrong: [["A little ball, and it takes a crowd of them to make the waves", `You get the pattern even if you send them one by one, so it isn't something a crowd does.`, "jelly-or-crowd"], ["A wave, spread out over the whole screen until somebody looks", `Nobody has ever caught a piece of ${thing}. And a film shows the marks whether anyone looks or not.`, "jelly-or-crowd"]],
        solution: ["When it arrives, it makes one whole mark in one place. That's like a ball.", "But the pattern has dark places where either hole alone would send some. Only arrows that add can do that, as they do for waves.", `So say what the ${whole} does, and don't force it into one picture.`],
        sense: "People call this wave-particle duality. The name doesn't explain anything, but it reminds you which arithmetic to use where.",
        because: "Each picture gets one measurement wrong. The ball can't leave a dark stripe empty, and the wave can't make a click in just one place.",
      };
    },
    (r) => {
      const n = r.pick([10, 20, 50]), percent = r.pick([10, 20, 30]), mean = (n * percent) / 100, what = r.pick(["electrons", "photons", "neutrons"]);
      return {
        question: `According to the amplitude, the chance for a certain detector is ${percent}%. You send ${n} ${what}. What will this detector report?`,
        right: [`Around ${many(mean, "click")}, maybe a few more or fewer`, "Each one is found there whole or not at all. The chance only tells you how often that happens on average."],
        wrong: [[`Exactly ${many(mean, "click")}, because the rule is exact`, "The chance is exact, but where each one lands is still open. With so few of them the count scatters, as it does with dice.", "note-in-pocket"], [`${n} soft clicks, each with ${percent}% of the strength`, `Nothing ever arrives in part. The ${percent}% is a chance, not a piece of the thing.`, "jelly-or-crowd"]],
        solution: [`A chance of ${percent}% means that out of a great many, ${percent} in a hundred land here.`, `Out of ${n}, that would be ${mean} on average.`, "But each one lands either here or somewhere else, and nobody can say which. So the count scatters around that number."],
        sense: "With a million of them, the count would match the chance to within a fraction of a percent.",
        because: "Do the same thing twice, and the two counts will usually be a little different. So an exact number can't be right.",
      };
    },
  ],
  2: [
    (r) => {
      // The two arrows must be nearly equal, or the dark place could not be this dark: (√n1 − √n2)² is the least that can arrive.
      const [n1, n2] = r.pick([[30, 25], [40, 35], [45, 40], [50, 45], [60, 55], [25, 30], [35, 40], [45, 50]] as const), dark = r.pick([0, 1, 2, 3]), who = r.pick(PEOPLE);
      return {
        question: `At one spot, ${n1} electrons a minute arrive with only hole 1 open and ${n2} with only hole 2 open. With both open, only ${dark === 0 ? "a stray one now and then arrives" : `${dark} a minute ${dark === 1 ? "arrives" : "arrive"}`}. ${who} says, "Each electron still goes through one hole and doesn't notice the other." What do these numbers say about that?`,
        right: ["They contradict it, because then the count couldn't drop", `An electron that goes through hole 1 without noticing hole 2 lands as before. So the two groups would add up to ${n1 + n2}, and opening a second hole could never bring fewer.`],
        wrong: [["They fit, because we just don't know which hole each one took", "Not knowing wouldn't change the count. The two groups would still add.", "one-or-other"], ["They only show that the holes get in each other's way", "The electrons go through one at a time, so there's nobody in the other hole to get in the way.", "jelly-or-crowd"]],
        solution: [`If each one goes through one hole and doesn't notice the other, the electrons at this spot come in two groups, ${n1} from hole 1 and ${n2} from hole 2.`, `That makes ${n1 + n2} a minute.`, `But the count was ${dark === 0 ? "almost zero" : dark}. So the statement fails for electrons that leave no trace of the path.`],
        sense: "For marbles the statement is right, and their counts do add.",
        because: "Close hole 1 again, and electrons come back to this spot. If closing a door brings more visitors, you can't sort the visitors by doors.",
      };
    },
    (r) => {
      const push = r.pick([["Some of the electrons get 500 volts, and others get anything up to 2,000", "speed"], ["The voltage of the source keeps wandering up and down", "speed"], ["The hot wire is used without the steady voltage behind it, so the electrons have all kinds of speeds", "speed"]] as const);
      return {
        question: `${push[0]}. The holes, the screen and the vacuum are perfect, and nothing records the path. Why are the stripes blurred?`,
        right: ["Each speed has its own wavelength, so its stripes have their own spacing", "Each electron follows clear stripes. But many different sets lie on top of each other, and they don't line up."],
        wrong: [["The fast ones catch up with the slow ones and push them aside", "You can send them one at a time and get the same blur, so nobody is pushing anybody.", "jelly-or-crowd"], ["The different speeds tell you which hole each one went through", "The speed has nothing to do with the hole. It's the same for both paths.", "any-change-counts"]],
        solution: ["λ = h/p, so a faster electron has a shorter wavelength.", "The stripes are λ L/d apart, so they're closer together for the fast electrons and farther apart for the slow ones.", "In the middle they're all bright. Farther out, the bright stripes of some land on the dark stripes of others."],
        sense: "That's why the lesson gives all the electrons the same voltage.",
        because: "Pick out the marks of all the electrons with one particular speed. Those alone show perfect stripes.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), first = r.pick(["left of the middle", "right of the middle", "far out on the left", "nearly in the middle"]);
      return {
        question: `${who} prepares two electrons in exactly the same way. The first one lands ${first}. What does quantum mechanics say about the second?`,
        right: ["It has the same chances as the first, and that's all we can say", "The same start gives the same amplitudes, and so the same chances. But the start doesn't settle where a single electron lands."],
        wrong: [[`It will land ${first} too, if the start was really the same`, "That's how physics worked until the 1920s: an exact start gives an exact end. For electrons that turned out to be wrong.", "note-in-pocket"], ["Nothing at all, because it's pure chance", "Where a single one lands is chance, but the places aren't equally likely. How likely each one is can be calculated very exactly.", "one-place-only"]],
        solution: ["From the start you can work out the amplitude for each place on the screen.", "Its square is the chance for that place, and it's the same for both electrons.", "Nobody can calculate more than that, however well the start is known."],
        sense: "With a million electrons you can predict very well how many land in each place. With one you can't.",
        because: "People have looked for some sign on the electron that gives away in advance where it will land, and nobody has found one. Experiments have even ruled out simple hidden signs.",
      };
    },
    (r) => {
      const [thing, size] = r.pick([["Molecules with 60 carbon atoms", "about a nanometer wide"], ["Large dye molecules", "made of more than a hundred atoms"], ["Molecules of about two thousand atoms", "heavier than many proteins"]] as const);
      return {
        question: `${thing}, ${size}, are sent through a fine grating one at a time. Nothing records which slit each one used. What does the detector find?`,
        right: ["Stripes, as with electrons, only very fine ones", "The rules are the same for every size. A large mass only makes the wavelength shorter."],
        wrong: [["One smooth hill, because something that big must take one slit", "People have tried it, and they found stripes. So far nobody has found a size where they stop.", "big-is-exempt"], ["Pieces of molecules in several places at once", "Each molecule lands whole, in one place. It's the chance that has stripes.", "jelly-or-crowd"]],
        solution: ["Nothing records the path, so the arrows for the different paths add.", "The wavelength is h/p. A large mass means a large p, so the waves are short and the stripes are close together.", "With a fine grating and a long distance behind it, you can still make them visible."],
        sense: "With bigger things it gets harder to avoid leaving a trace. A single photon given off by a hot molecule can be enough.",
        because: "The formula for the stripes only contains the mass and the speed. It says nothing about how many atoms something may have.",
      };
    },
    (r) => {
      const last = r.pick(["70,000", "50,000", "100,000"]);
      return {
        question: `A film shows a screen where electrons land one at a time. After 10 you see scattered dots, after 200 there's still no order, and after ${last} there are clear stripes. What's different about the later electrons?`,
        right: ["Nothing, they all had the same chances as the first one", "Only the number of marks has grown. It takes a lot of marks to show a pattern in the chances."],
        wrong: [["They follow the marks left by the earlier ones", "The earlier ones are part of the screen by now, and nothing about them could guide a later electron.", "jelly-or-crowd"], ["By then there are enough of them to make a wave together", "They came one at a time right to the end, so there were never two that could have done something together.", "jelly-or-crowd"]],
        solution: ["Every electron has two paths and leaves no trace of which. So the arrows add in the same way for each one.", "Each mark is drawn from the same chances, from the first to the last.", "Ten marks could be anywhere. With many thousands, you can see which places stay empty."],
        sense: "It's the same with a loaded die. Ten rolls prove nothing, and ten thousand leave no doubt.",
        because: "Cut the film into pieces of a thousand electrons each and compare the early ones with the late ones. Nobody could tell them apart.",
      };
    },
  ],
  3: [
    (r) => {
      const [a, b] = r.some(PEOPLE, 2);
      return {
        question: `${a} says, "A wave goes through both holes and steers a little ball." ${b} says, "Nothing is anywhere until it lands." Both calculate the same number of electrons for every place on the screen. How could the counts on this screen decide between them?`,
        right: ["They can't, because both stories predict the same counts", "An experiment can only show that a count is different from what was predicted. If two stories agree on every count, they pass together or fail together."],
        wrong: [["With a better detector that shows the electron on its way", "A detector along the way records the hole. That changes the experiment, and both stories agree on how.", "better-tools"], [`They decide for ${b}, because nobody has ever seen the ball on its way`, `${a}'s story also says you can't see it on its way without ruining the stripes. So that doesn't decide anything.`, "jelly-or-crowd"]],
        solution: ["All a screen can test is how many land in each place.", "Both stories give the same numbers for that.", "So the screen can't tell which story is true. And nobody has found a test that can."],
        sense: "The first story is the theory of de Broglie and Bohm. In it, things that are far apart act on each other instantly, and a lot of people don't like that.",
        because: "To decide, you'd need at least one case where the two predict different counts, and for these two there isn't one.",
      };
    },
    (r) => {
      const n = r.pick([2, 3, 4]), one = r.pick([10, 20, 25, 50]);
      return {
        question: `A thin plate has ${n + 1} equal holes, and nothing records the path. In the middle of the screen, where all the paths are equally long, one open hole gives ${one} electrons a second. Somebody sorts the electrons by hole and expects ${(n + 1) * one}. What will the count really be?`,
        right: [`${(n + 1) * (n + 1) * one}, because you add the arrows before you square`, `${n + 1} equal arrows pointing the same way are ${n + 1} times as long as one, and the square of that is ${(n + 1) ** 2}.`],
        wrong: [[`${(n + 1) * one}, because each electron comes through one of the holes`, "That's the count you'd get if something recorded the path. Here nothing does.", "one-or-other"], [`${2 * (n + 1) * one}, twice the plain sum, as with two holes`, `With two holes you get 2² = 4 times one hole, which is twice the plain sum. With ${n + 1} holes the square is ${(n + 1) ** 2}.`, "other-way-around"]],
        solution: ["In the middle all the paths are equally long, so all the arrows point the same way.", `Together they're ${n + 1} times as long as one.`, `The count goes as the square, so it's ${n + 1}² × ${one} = ${(n + 1) ** 2 * one} a second.`],
        sense: `The extra ones are missing in other places. Over the whole screen you get ${n + 1} times one hole, and no more.`,
        because: "Open the holes one after another. Each new hole raises the count in the middle by more than the one before did, which couldn't happen if each hole just brought its own electrons.",
      };
    },
    (r) => {
      const [thing, why] = r.pick([["marbles", "their wavelengths are absurdly short, and air and light hit them all the time"], ["grains of sand", "their wavelengths are absurdly short, and air and light hit them all the time"], ["raindrops", "their wavelengths are absurdly short, and air and light hit them all the time"]] as const);
      return {
        question: `The rules hold for ${thing} too. So why does nobody ever see stripes when ${thing} fly through two openings?`,
        right: ["The stripes are far too fine, and air and light leave traces anyway", `Either reason leads to the plain sum: ${why}.`],
        wrong: [["Because the rules only hold for things as small as atoms", "Nobody has found a limit like that. The stripes get too fine to see, but the rules don't stop.", "big-is-exempt"], ["Because nobody has looked with good enough instruments yet", "The stripes are more than a billion times finer than an atomic nucleus, and every air molecule that hits leaves a trace. No instrument can help with that.", "better-tools"]],
        solution: ["λ = h/p, and with such a large momentum the wavelength is many billion times smaller than an atom.", "The stripes are just as absurdly close together. Any detector covers a huge number of them and shows the average, P₁ + P₂.", "Even without that, every air molecule that bounces off leaves a trace of the path, and with a trace the chances add too."],
        sense: "So common sense is safe with big things. It isn't a second law, just what the same rules come to when the stripes can't be seen.",
        because: "The extra piece 2 a₁ a₂ cos δ is positive as often as it's negative. Average it over many stripes, or over many different traces, and nothing is left.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), what = r.pick(["electron", "photon", "neutron"]);
      return {
        question: `${who} suggests, "Maybe each ${what} is a wave while it's flying, and shrinks to a point when it hits the screen. Then a very large, very thin screen should sometimes get two hits from one." What do the experiments say?`,
        right: ["There are never two from one, so it isn't a thing that's spread out", `We can say how likely each place is. That doesn't give us a picture of what the ${what} is on its way.`],
        wrong: [["Now and then there are two, when the wave is wide enough", "People have looked for that very carefully, with detectors far apart. It's one or none, never two.", "jelly-or-crowd"], ["It depends on whether somebody is watching the screen at the time", "A film in a closed box shows single marks too. Nobody has to watch.", "needs-a-reader"]],
        solution: [`Something that's spread out could leave one part of itself here and another part there.`, "But two detectors, however far apart, have never both clicked for a single one.", `So the ${what} itself isn't spread out. The amplitude is, and that's a number for each place whose square is a chance.`],
        sense: "This is why we ask what it does and not what it's like.",
        because: "The energy tells you the same thing. Each click brings the full energy of one, so two clicks would have to bring twice what was sent.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), n = r.pick([20, 30, 40, 50]);
      return {
        question: `With only hole 1 open, ${n} electrons a second arrive at a detector. ${who} asks, "The arrow for this path has a length and a direction. The count gives me the length. How can I find out something about the direction?"`,
        right: ["Open the second hole and see whether the count goes up or down", "With one arrow you only ever see its square. The direction shows up when you add a second arrow."],
        wrong: [["Count for longer, until the number is exact enough to show it", "That gives you the length more and more exactly. But the square of an arrow is the same whichever way it points.", "better-tools"], ["You can't, because only the square of an arrow can be measured", "You can't see it in one arrow alone. But where two paths meet, it makes the difference between a bright place and a dark one.", "arrow-or-square"]],
        solution: ["With one path open, the chance is the square of the length. Turn the arrow, and nothing changes.", "With two paths open, you add the arrows first, so the result depends on the angle between them.", "So the second hole does show you the direction, though only compared with the other arrow. You can read it from where the stripes are."],
        sense: "It's like a clock without numbers. One hand alone tells you nothing, but the angle between two hands does.",
        because: "Turn both arrows by the same angle, and their sum is as long as before. So all you can ever find is the difference between their directions.",
      };
    },
  ],
};

const wholeAndWavy: Idea = {
  id: "whole-and-wavy", name: "It lands whole, the chance is wavy", concept: true,
  spot: "You're asked what arrives, what's spread out, or what somebody's picture of the electron gets wrong.",
  teach: [
    "Think of a lottery with one prize and a million tickets sold all over the country. Before the draw, every town has a chance. Afterward there's one winner in one place. Nobody would say that the winner had been spread across the country and then shrank. It was the chance that was spread out.",
    "Half of that is true for electrons too. You always find a whole electron in one place, never in two. What covers the whole screen is a number for each place, the amplitude, and its square is the chance.",
    "The other half is new. Chances in a lottery can only add up, but amplitudes are arrows, and arrows can cancel. That's how a place can get no electrons at all even though either hole alone would send some. No lottery can do that.",
    "And it isn't something a crowd does. Every electron follows these chances by itself. You just need a lot of them to see the stripes, the same way one roll of a die can't show you whether the die is fair.",
  ],
  see: {
    demo: { widget: "slits" },
    guess: "Nobody watches the holes. Press Send one, slowly, twenty times. Will you see the stripes by then? Guess how many electrons it takes until you can point at an empty stripe and be sure of it: 20, 100 or 500.",
    saw: "After twenty there are just scattered marks, each one full and in one place. After about a hundred you start to suspect something, and after 500 the empty stripes are easy to see. No single mark was ever faint or wide. The pattern is in the chances, and it takes a lot of marks to show it.",
  },
  plan: [
    "Is the question about one arrival or about many?",
    "A single one lands whole, in one place, and you only know the chance in advance.",
    "With many, the counts follow the square of the total amplitude.",
    "Test every picture against two facts: you get one full click at a time, and there are dark places that only appear when both holes are open.",
  ],
  say: {
    ask: "If each electron lands at one single point, where's the wave?",
    points: ["You always find a whole electron, in one place", "Nobody can predict the place, only the chance for it", "The chance comes from an amplitude for each path, and amplitudes add like waves", "It takes many electrons to make the pattern visible"],
    model: "The wave isn't something that lands. Each electron makes one mark in one place, and nobody can predict where. What we can calculate is the chance for every place. It comes from an amplitude, an arrow for each path, and those arrows add and cancel just as waves do. So the wave is in the chances. One electron can't show it to you, but after thousands of marks you see the stripes.",
  },
  step: "Lumps and waves",
  before: { lesson: "probability", what: "what a chance tells you about one try, and what it tells you about many" },
  make: fromCases(LANDINGS),
};

const TRACES: Cases = {
  1: [
    (r) => {
      const [lamp, where] = r.pick([["A strong lamp shines on the two holes", "in a locked room"], ["A bright lamp stands behind the plate", "in an empty basement"], ["Light falls on the holes from the side", "in a lab where everyone has gone home for the night"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${lamp} ${where}. Every electron that passes scatters light, but nobody sees a single flash. ${who} develops the film the next day. What's on it?`,
        right: ["A smooth hill without stripes", "The scattered light is different for the two holes. That's a trace of the path, whether anybody sees it or not."],
        wrong: [["Stripes, because nobody was looking", "The electrons can't know whether anyone is looking. The light flew off from hole 1 or from hole 2, and that's enough.", "needs-a-reader"], ["Stripes, until someone looks at the film", "The marks were on the film long before that. Looking at them the next day doesn't move any.", "needs-a-reader"]],
        solution: ["Compare the two ends. After path 1, light has flown off from hole 1, and after path 2, from hole 2.", "Those are two different worlds, whether a person is there or not.", "Different ends don't interfere, so we square each one and then add. That gives a smooth hill."],
        sense: "The laws hold in empty rooms too. Otherwise the stars couldn't have formed before there was anyone to look.",
        because: "Replace the person with a camera, or with a wall that the light warms up a little. For the electrons, those can't be different cases.",
      };
    },
    (r) => {
      const [mark, what] = r.pick([["a lamp at the source blinks each time an electron sets out", "blink"], ["a counter at the source goes up by one for each electron that sets out", "count"], ["a needle beside the source jumps each time an electron sets out", "jump"], ["a bell rings each time an electron leaves the hot wire", "sound"]] as const);
      return {
        question: `In a two-hole machine, ${mark}. There's no lamp at the holes, and the vacuum is perfect. Are there stripes?`,
        right: ["Yes, clear ones", `The ${what} tells you that an electron is on its way. It tells you nothing about the hole.`],
        wrong: [["No, because the electron is being recorded", "The electron is recorded, but its path isn't. The record is the same for hole 1 and for hole 2.", "any-change-counts"], [`Only if nobody notices the ${what}`, "It doesn't matter whether anybody notices. What matters is whether it tells the paths apart, and it doesn't.", "needs-a-reader"]],
        solution: [`Write down the world after path 1: electron at x, one ${what} at the source.`, `And after path 2: electron at x, one ${what} at the source.`, "There's no difference. So it's one end with two paths, the arrows add, and there are stripes."],
        sense: "Every real source leaves some mark like this, and you still get stripes.",
        because: `Give someone the complete list of all of them and ask which holes they went through. All that person can do is guess.`,
      };
    },
    (r) => {
      const [bad, hits, stuff] = r.pick([["The pump has failed, and there is some air near the holes", "Many electrons bump into a molecule there", "air"], ["A little gas has leaked in beside the holes", "Many electrons bump into an atom there", "gas"], ["Dust floats around the holes", "Many electrons bump into a grain on their way", "dust"]] as const);
      return {
        question: `${bad}. ${hits}. There's no detector anywhere near. What happens to the stripes?`,
        right: ["They get weaker or vanish, because whatever was hit keeps a trace", "If something was knocked away near hole 1, that's a record of hole 1, just as good as a detector."],
        wrong: [[`Nothing happens to them, because ${stuff} isn't a detector`, `A detector is just something that ends up different for the two paths. ${capital(stuff)} can do that very well.`, "needs-a-reader"], ["They get brighter, because the electrons are guided to them", "Nothing guides them. Each hit ruins the stripes for that electron.", "any-change-counts"]],
        solution: ["An electron that bumps into something near hole 1 sends it flying. At hole 2 it would have hit something else.", "So the two paths end in different worlds, and it's the chances that add, not the arrows.", "The electrons that hit nothing still make stripes. The more of them get hit, the weaker the stripes."],
        sense: "This is one reason why these experiments are done in a very good vacuum.",
        because: "Take one electron that hit something. In principle you could find what it hit and tell from its motion where that happened.",
      };
    },
    (r) => {
      const both = r.chance(0.5), what = r.pick(["atoms", "neutrons"]);
      return {
        question: `Each of the ${what} carries a tiny magnet inside that points up. ${both ? "A weak field at each hole flips it, at hole 1 just as at hole 2" : "A weak field at hole 1 flips it. At hole 2 it stays as it is"}. Nothing pushes the ${what} aside. Are there stripes?`,
        right: both ? ["Yes, because the magnet points down after either hole", "Something has changed, but in the same way for both. It doesn't tell the paths apart."] : ["No, because the magnet carries a note about the hole", "Down means hole 1, and up means hole 2. That's a trace, even though nothing got pushed."],
        wrong: both ? [["No, because the magnet was changed at the holes", "It was changed, but in the same way at both. If a magnet points down, that doesn't tell you the hole.", "any-change-counts"], ["No, unless nobody measures the magnets", "Measuring them wouldn't tell you anything. They all point down.", "needs-a-reader"]] : [["Yes, because nothing was pushed aside", "It doesn't take a push. The note is enough.", "one-place-only"], ["Yes, as long as nobody measures the magnets", "The note is there whether anyone reads it or not. The two ends are different worlds.", "needs-a-reader"]],
        solution: both ? ["After path 1, each one is at x with its magnet down.", "After path 2, each one is at x with its magnet down.", "There's no difference anywhere, so the arrows add, and we get stripes."] : ["After path 1, each one is at x with its magnet down.", "After path 2, each one is at x with its magnet up.", "The two ends are different, so we square each one by itself and get no stripes."],
        sense: both ? "Change alone does no harm. It takes a difference between the two paths, and here there isn't one." : "Experiments with atoms have shown this. Changing something inside them at one hole, with hardly any push, made the stripes disappear.",
        because: both ? "Sort the marks on the screen by the magnet, and they all end up on one list." : "Sort the marks on the screen by the magnet, and you get two lists, one smooth hill for each hole.",
      };
    },
    (r) => {
      const [c1, c2] = r.pick([["red", "blue"], ["green", "violet"], ["yellow", "blue"]] as const);
      return {
        question: `Hole 1 is lit by a ${c1} lamp and hole 2 by a ${c2} one. Every electron scatters one photon. The light flies out of the window, and nobody checks its color. Are there stripes?`,
        right: ["No, because the color gives away the hole", `Out there, either a ${c1} photon is on its way or a ${c2} one. Those are two different ends.`],
        wrong: [["Yes, because nobody looks at the colors", "The photon has its color whether anybody looks at it or not.", "needs-a-reader"], ["Yes, because the electron gets hit by light at both holes", "It gets hit either way, but not in the same way. The light that flies off is different.", "one-place-only"]],
        solution: [`After path 1, the electron is at x and a ${c1} photon is on its way.`, `After path 2, the electron is at x and a ${c2} photon is on its way.`, "The two ends are different, so we square each one by itself and add the chances. There are no stripes."],
        sense: "Even two lamps of the same color would destroy the stripes, as long as the light shows which hole it came from.",
        because: `Catch one of those photons years later on another star, and its color still tells you which hole the electron used.`,
      };
    },
  ],
  2: [
    (r) => {
      const share = r.pick([10, 20, 30, 40]);
      return {
        question: `A dim lamp behind the holes catches only ${share}% of the electrons. The others get through without a flash, and you put their marks on a list of their own. What pattern do they make?`,
        right: ["Perfect stripes, as in the dark", "No photon touched them, so there's no trace of their path. For them the lamp might as well be off."],
        wrong: [[`Stripes that are ${share}% paler than in the dark`, "That's what all of them look like together. But an electron gets hit by a whole photon or by none, and these were hit by none.", "dim-is-gentle"], ["A smooth hill, because the lamp was on", "Having the lamp on does nothing to them. Only a photon that bounces off does.", "any-change-counts"]],
        solution: ["Light comes in photons. A dim lamp sends fewer of them, and each one hits as hard as ever.", "So there are two kinds of electrons, those that got hit and those that didn't.", "The ones without a flash left no trace, so their arrows add and they make perfect stripes. The ones with a flash make smooth hills."],
        sense: "It's just like lists 1, 2 and 3 in the lesson. With a dim lamp you only look at fewer electrons.",
        because: "Turn the lamp down more and more. The list without flashes gets longer, but its pattern stays the same, all the way until the lamp is off.",
      };
    },
    (r) => {
      const eff = r.chance(0.5);
      return {
        question: `Only hole 1 has a detector. It never misses an electron, and it doesn't stop them. ${eff ? "You look only at electrons that landed without any click" : "Hole 2 has nothing at all"}. ${eff ? "What pattern do these make?" : "Are there stripes on the screen?"}`,
        right: eff ? ["The smooth hill of hole 2, no stripes", "No click tells you something too: it was hole 2. So these electrons only have one path."] : ["No, because no click means hole 2", "Click or no click tells the two paths apart, so one detector is enough."],
        wrong: eff ? [["Stripes, because nothing was detected", "You did find something out. If a detector that never misses stays silent, it wasn't hole 1.", "one-place-only"], ["The hill of hole 1, a little weaker", "The ones from hole 1 all made a click, and you're only looking at those without one.", "stopped-early"]] : [["Half of them make stripes, the ones from hole 2", "The silence tells you about those too. For stripes, both paths have to be open to the same electron.", "one-or-other"], ["Yes, because only one of the two paths is watched", "If you know about one, you know about the other. No click means it was hole 2.", "one-place-only"]],
        solution: ["Path 1 ends with a click, and path 2 ends without one.", "A click and no click are two different worlds, so the paths can be told apart.", eff ? "Without a click, only path 2 is left. One arrow alone makes no stripes, just the hill of hole 2." : "So we square each one by itself and then add, which gives a smooth hill."],
        sense: "If one of two doors has a doorman who sees everyone, he also knows who came in through the other door.",
        because: "Take away hole 1 altogether. The electrons that made no click land just as they would then, so hole 1 plays no part for them.",
      };
    },
    (r) => {
      const [who, other] = r.some(PEOPLE, 2);
      return {
        question: `${who} says, "The lamp only wipes out the stripes because the light kicks the electrons." ${other} marks atoms at hole 1 by flipping a switch inside them, with almost no kick. The stripes vanish. What does that show?`,
        right: ["The trace is enough, and it doesn't take a strong kick", "The atoms flew on as before. Only the note inside them was new, and the stripes were gone."],
        wrong: [["There must have been a hidden kick after all", "You can calculate how big the kick is, and it's far too small to smear out the stripes. It was the note that did it.", "one-place-only"], ["Nothing, unless someone reads the notes in the atoms", "Nobody needs to. The notes turn one end into two different ones.", "needs-a-reader"]],
        solution: ["The lamp does two things at once. It gives a kick and leaves a trace.", "With the atoms, the kick is almost gone, but the trace is still there.", "The stripes vanish anyway, so the trace can do it alone."],
        sense: "A kick is one way to leave a trace, but it isn't the only one.",
        because: "Flip the switch inside the atoms at both holes in the same way. The tiny kicks are the same as before, but the stripes come back.",
      };
    },
    (r) => {
      const wave = r.pick([["ten", 10], ["twenty", 20], ["fifty", 50]] as const);
      return {
        question: `Every electron scatters one photon behind the holes, but the light is so red that its wavelength is ${wave[0]} times the distance between the holes. Are there stripes?`,
        right: ["Yes, nearly perfect ones, because this light can't tell the holes apart", `Each flash is a blur ${wave[0]} times as wide as the distance between the holes. It tells you that an electron passed, but hardly anything about where.`],
        wrong: [["No, because every electron got hit by light on its way to the screen", "Getting hit isn't what matters. The light flies off in almost the same way from both holes.", "any-change-counts"], ["Yes, and with a good lens you could also see which hole it was", "No lens can show anything much finer than about one wavelength, however well it's made.", "better-tools"]],
        solution: ["Compare the ends. After path 1 a photon has flown off, and after path 2 one has too.", "With such a long wavelength, the two photons are almost exactly alike, whichever hole they came from.", "So the ends are hardly different, and the arrows add almost as they do in the dark."],
        sense: "Make the light bluer, and the flash gets sharper. The better it shows you the hole, the more the stripes fade.",
        because: `You can see it from the kick too. It moves the electron by at most about 1/${wave[1]} of a stripe, and that's too little to notice.`,
      };
    },
    (r) => {
      const [store, end] = r.pick([["on a roll of paper", "is burned"], ["in a notebook", "is thrown into the fire"], ["on a strip of film", "is burned"]] as const), who = r.pick(PEOPLE);
      return {
        question: `A machine records for each electron which hole its flash came from, ${store}. After the last electron, the record ${end} before anyone has read it. Then ${who} looks at the screen. Are there stripes on it?`,
        right: ["No, the marks landed long ago, and the light and ashes still differ", "To take back the trace, every photon and every atom would have to end up as it would have after the other path. Burning doesn't do that."],
        wrong: [["Yes, because now nobody can ever find out the hole", "In practice nobody can. But the world is still different in countless places, and that's what matters.", "needs-a-reader"], ["Yes, the stripes appear once the record has been destroyed", "The marks are already on the screen. Nothing that happens to the record later can move them.", "needs-a-reader"]],
        solution: ["When an electron landed, light had already flown off from hole 1 or hole 2, and the record had been written. Those are two different ends.", "So the marks built up a smooth hill without stripes.", "Destroying the record doesn't move any marks. And the smoke and ashes of a \"1\" are different from those of a \"2\" in a great many atoms."],
        sense: "Something can be impossible to read and still be there.",
        because: "If burning the record made stripes, you could decide today where yesterday's electrons landed.",
      };
    },
  ],
  3: [
    (r) => {
      const what = r.pick(["atoms", "neutrons"]);
      return {
        question: `At hole 1, a pulse flips the tiny magnet inside each of the ${what} that pass. A little farther along the same path, before the two paths meet, a second pulse flips it back exactly. On path 2 the magnet is never touched. Nothing else anywhere remembers it. Are there stripes?`,
        right: ["Yes, because in the end nothing in the world tells the paths apart", "What matters is the world at the end. The note is really gone, so there's one end with two paths."],
        wrong: [["No, because the path was recorded once, and that can't be undone", "It can be undone if you undo every trace, here and everywhere else. With big things that's very hard, but with a single particle it's possible.", "any-change-counts"], ["No, unless nobody ever knew about the note while it was there", "It makes no difference who knows. We only compare the two ends of the world.", "needs-a-reader"]],
        solution: ["On path 1 the magnet is flipped and then flipped back, so it ends up pointing as it did at the start.", "On path 2 the magnet is never touched, so it also points as it did at the start.", "The two ends are the same, down to the last atom. So the arrows add, and there are stripes."],
        sense: "With a flash of light that has flown off into the night, this is hopeless. Nobody can bring back every trace of it.",
        because: "Ask somebody at the end to find out which hole it was. There's nothing left in the whole world for them to examine.",
      };
    },
    (r) => {
      const third = r.chance(0.5), light = r.pick(["red", "green", "blue"]);
      return {
        question: `${capital(light)} light from a laser goes through two slits. A filter over slit 1 lets through only light that shakes up and down, and one over slit 2 only light that shakes left and right. ${third ? "Then you put a third filter in front of the screen, at 45°, halfway between the two. What does the screen show?" : "What does the screen show?"}`,
        right: third ? ["Stripes, only with less light", "Behind the third filter all the light shakes the same way. Nothing about it tells you anymore which slit it came through."] : ["No stripes, only a smooth hill", "Each photon carries a note about its slit in the way it shakes. That's a trace, even though nothing got pushed."],
        wrong: third ? [["No stripes, because the slits had already marked the light", "The mark was the direction it shakes in. The third filter replaces that with the same direction for all of it.", "any-change-counts"], ["Nothing, because crossed filters stop all the light", "On either path, the light only meets one of the two crossed filters. And half of what gets through that also passes a filter at 45°.", "one-place-only"]] : [["Stripes, because filters aren't detectors", "They don't have to be. The light itself carries the note away.", "needs-a-reader"], ["Stripes, but tilted halfway between the two", "Two arrows only add when the ends are alike in every way. Here the light at the screen is different.", "any-change-counts"]],
        solution: third ? ["Behind the slits, each photon shakes up and down or left and right, depending on its slit.", "A filter at 45° lets through half of each kind, and what comes out shakes at 45° in both cases.", "So the ends are alike again and the arrows add. We get stripes, with half the light."] : ["After slit 1 the light shakes up and down, and after slit 2 it shakes left and right.", "One more filter would be enough to find out the slit, so the two ends are different.", "We square each one and then add, so there are no stripes."],
        sense: "You can try this at home with a laser pointer and pieces of polarizing film. Never look into the beam.",
        because: third ? "Turn the third filter upright, and only light from slit 1 gets through. At 45°, both slits have an equal share in every photon that gets through." : "You get the same result if you treat light as an ordinary wave, because two waves that shake at right angles can never cancel each other.",
      };
    },
    (r) => {
      const [k, left] = r.pick([[3, "about two fifths"], [4, "nearly two thirds"], [5, "about three quarters"], [6, "about four fifths"]] as const);
      return {
        question: `Each electron scatters one photon with a wavelength ${k} times the distance between the holes. The flash is a blur, so you can guess the hole from it, but you'll often be wrong. What does the screen show?`,
        right: ["Stripes, but weaker ones", `The trace only partly tells the paths apart, so the stripes are only partly lost. Here ${left} of their strength is left.`],
        wrong: [["No stripes at all, because there's a trace", "It's a poor trace. The light after path 1 and the light after path 2 are similar, though not the same.", "any-change-counts"], ["Full stripes, because you can't be sure of the hole", "Not being sure isn't enough. For full stripes, the light would have to be exactly the same for both holes.", "one-or-other"]],
        solution: ["Compare the light that flew off from hole 1 with the light from hole 2.", `With a wavelength ${k} times the distance between the holes, they're partly alike and partly different.`, "The part that's alike lets the arrows add. The other part gives away the path.", "So the screen shows a mixture, stripes on top of a smooth hill."],
        sense: "You can see this in the graph with the red lamp. Little by little you lose track of the hole, and the stripes come back.",
        because: "With a very short wavelength there are no stripes, and with a very long one they're perfect. Nothing jumps in between, so somewhere there have to be weaker ones.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [thing, move] = r.pick([["a tiny mirror", "bounces back a little"], ["a thin loose plate", "moves a little"], ["a speck of dust", "starts to drift"]] as const), it = thing.replace(/^a /, "the ");
      return {
        question: `On path 1 a photon is reflected by ${thing}, which ${move}. On path 2 it meets a fixed wall. ${who} calculates that the kick is a thousand times smaller than the uncertainty that the momentum of ${it} already had. Can there be stripes?`,
        right: ["Yes, because nobody could tell from it whether it was kicked", "Its state is practically the same before and after the kick. So it holds no trace of the path."],
        wrong: [["No, because a kick is a kick, however small it may be", "A kick only leaves a trace if the thing is different afterward. Here the difference drowns in what was already uncertain.", "any-change-counts"], ["No, because a better instrument could still measure the kick", "The uncertainty doesn't come from the instrument. It's part of the state of the thing itself.", "better-tools"]],
        solution: [`Is the world different after path 1? ${capital(it)} has been kicked, but only a little.`, "Its momentum was a thousand times more uncertain than that, so its state is almost the same with the kick as without it.", "So the two ends can hardly be told apart, the arrows add, and we get stripes."],
        sense: "Mirrors in real experiments get kicked by every photon, and the stripes are still perfect.",
        because: "It's the plate on rollers seen from the other side. If the position is sharp enough for stripes, the motion is too uncertain to give away the hole.",
      };
    },
    (r) => {
      const near = r.pick(["a hundredth of a millimeter", "a tenth of a millimeter"]);
      return {
        question: `Here the lamp isn't at the holes but far behind them, ${near} in front of the screen. Every electron scatters a photon there, and the light shows sharply where the electron is at that moment. Are there stripes?`,
        right: ["Yes, because that close to the screen the place says nothing about the hole", "The electron can get to each spot there from either hole. The flash shows you the spot, but not the path."],
        wrong: [["No, because every electron was seen before it got to the screen", "It was seen, but in a place that belongs to both paths. The flash is the same whichever hole it came through.", "any-change-counts"], ["No, because the photon kicks the electron out of its stripe", "It does get a kick. But it's almost there, and over such a short distance the kick hardly moves it.", "one-place-only"]],
        solution: ["After path 1, the electron is at x and a photon has left from just in front of x.", "After path 2, the electron is at x and a photon has left from the very same place.", "The two ends are alike, so the arrows add and we get stripes."],
        sense: "The light does the screen's job a moment early. The screen shows where the electron is too, and it still has stripes on it.",
        because: "Move the lamp slowly toward the holes. The stripes only start to fade once the two paths are far enough apart for a flash to tell them apart.",
      };
    },
  ],
};

const theTrace: Idea = {
  id: "the-trace", name: "Is there a trace of the path?", concept: true,
  spot: "There are lamps, marks, molecules or detectors somewhere in the machine, and you're asked whether there are stripes.",
  teach: [
    "Two paths lead through a snowy forest to the same hut, and a visitor is sitting by the fire. Did he take the left path or the right one? If there's a line of footprints, the answer is out there in the snow, even if nobody ever goes to look. If both paths have been swept clean, the answer isn't anywhere.",
    "For electrons, that makes all the difference. With footprints there are two different ends, so you square each one and then add, and you get a smooth hill. Without them there's one end with two paths, so you add the arrows and then square, and you get stripes. A photon that flew off, a molecule that got bumped, a switch inside an atom: these are all footprints.",
    "But a mark only counts if it tells the paths apart. A bell at the hut that rings for every visitor says nothing about the path, and neither do footprints that look the same on both.",
    "Some traces are blurry, so you can guess the path but you'll sometimes be wrong. The better you can guess, the weaker the stripes.",
  ],
  see: {
    demo: { plot: "flashcount" },
    guess: "Each electron scatters a photon, and two detectors catch the light, one near each hole. The slider says how often a flash ends up in the wrong one. At 0 the flash always gives you the right hole, and at 50 it's no better than a coin toss. Guess how much of the stripes is left at 5 and at 20.",
    saw: "At 0 nothing is left, and at 50 the stripes are perfect, even though a photon was scattered every time. At 5 you have 44% of them, and at 20 already 80%. So it isn't the light itself that ruins the stripes. It's how well the light tells the holes apart.",
  },
  plan: [
    "Write down the whole world after path 1: the electron, photons, atoms, everything.",
    "Write down the whole world after path 2.",
    "If there's any difference between the two, square each one and then add. No stripes.",
    "If there's no difference, add the arrows and then square. Stripes.",
    "Don't ask who's looking, or how strong the push was.",
  ],
  say: {
    ask: "Do the stripes vanish because someone looks at the electrons?",
    points: ["Nobody has to look. A lamp in a locked room does it just as well", "What matters is whether anything in the world ends up different for the two paths", "A mark that's the same for both paths does no harm", "Even a note inside an atom, without a push, is enough"],
    model: "No, people have nothing to do with it. What matters is whether the electron leaves something behind that's different for the two paths, like a photon that flew off, a molecule that got bumped, or a switched atom. If there's a trace like that, the two paths end in different worlds. Then the chances add and there are no stripes, even if nobody ever looks. A mark that's the same for both holes does no harm at all.",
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
  id: "the-bargain", name: "What it costs to know the path",
  spot: "Someone wants to find the hole from a kick, using light or a moving plate. Or you need a position and a momentum at the same time.",
  teach: [
    "Listen to a very short click. You know exactly when it happened, but nobody can say what note it was. Hold a long note, and the pitch is clear, but now it has no exact moment. A pitch takes many waves, and many waves take time. That isn't your ears' fault. It's how waves work.",
    "For an electron, the wavelength gives you the momentum, p = h/λ. If its wave only fills a short stretch Δx, you can't count the wavelengths in it to better than about one. That leaves the momentum uncertain by about h/Δx. So Δx times Δp is about h, or more.",
    "Now try this on the lamp. Light that shows fine detail has short waves, and short waves push hard. The kick can move the electron by d/λ stripes. To see the hole you need λ shorter than d, and then the kick is a whole stripe or more.",
    "The plate on rollers does no better. Its two possible kicks differ by p d/L, so you have to know its momentum at least that well. Then its position is uncertain by h L/(p d), which is λ L/d, exactly one stripe. Every trick ends up paying the same price.",
  ],
  see: {
    demo: { plot: "redlamp" },
    guess: "Every electron meets one photon, and you want at least half of the stripes back. How long does the light's wavelength have to be, measured in distances between the holes: 1, 2, or between 3 and 4? Guess, then move the slider. Also look at how wide the flash is by then.",
    saw: "At 2 there's nothing left, at 3 you have 41%, and at 3.5 already 54%. By then the flash is a blur three and a half times as wide as the distance between the holes, so it hardly tells you which hole it was. No setting gives you both.",
  },
  plan: [
    "What do you want to know, a position or a momentum? The other one is uncertain by at least about h divided by it.",
    "The momentum of the particle is p = h/λ. Its sideways part is p times the angle.",
    "Compare with a stripe, λ L/d. A photon moves the electron by up to d/λ stripes.",
    "The two kicks to the plate differ by p d/L, not by half of that.",
    "At the end, ask whether you could see the hole and keep the stripes. If it looks that way, something is wrong.",
  ],
  say: {
    ask: "Why can't we just measure the kick to the plate very precisely and find out the hole that way?",
    points: ["The kicks from the two holes differ only a little, by p d/L", "To see that, you have to know the plate's momentum that well", "Then its position is uncertain by at least h divided by that", "That's exactly one stripe, so the pattern gets smeared out"],
    model: "We can. But then we have to know the plate's momentum very precisely beforehand, or the tiny kick gets lost in it. And a sharp momentum means an uncertain position. When you work out how uncertain, it's exactly the distance from one bright stripe to the next. So the holes are a little higher for one electron and a little lower for the next, and bright stripes land on dark ones. We know the hole, and the stripes are gone.",
  },
  step: "Now nature asks its price",
  before: { lesson: "diffraction", what: "why a wave that's squeezed through a narrow opening spreads out behind it" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const dUm = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6, 8]), nm = r.pick([100, 200, 250, 400, 500, 600, 750, 1000, 1500, 2000]), value = (dUm * 1000) / nm, what = r.pick(["electron", "atom"]);
        if (value < 0.05 || value === 1) return null;
        return {
          question: `Two holes are ${microns(dUm)} apart. A photon with a wavelength of ${num(nm)} nanometers bounces off an ${what} at one of them. What's the most the kick can move the ${what} on the screen, measured in stripes?`,
          right: { value, why: `The kick is worth d/λ stripes. In nanometers, that's ${num(dUm * 1000)} / ${num(nm)} = ${num(value)}.` },
          wrong: [
            miss(1 / value, "The fraction is upside down. A shorter wave pushes harder, so λ goes on the bottom.", "upside-down", `${num(nm)} / ${num(dUm * 1000)} = ${num(1 / value)}`),
            miss(dUm / nm, "You had one length in micrometers and the other in nanometers.", "lost-power", `${num(dUm)} / ${num(nm)} = ${num(dUm / nm)}`),
            miss(value * value, "The push goes as 1/λ. There's no square in it.", "other-way-around", `(${num(dUm * 1000)} / ${num(nm)})² = ${num(value * value)}`),
          ],
          typed: { unit: "stripes", hint: "The shift divided by the distance between stripes is d/λ. Put both lengths in the same unit." },
          solution: [`A photon pushes with up to h/λ. On the screen, that moves the ${what} by up to d/λ stripes.`, `d = ${microns(dUm)} = ${num(dUm * 1000)} nm.`, `So we get ${num(dUm * 1000)} / ${num(nm)} = ${num(value)} stripes.`],
          sense: value > 1 ? "With light like this you can tell which hole it was, because the wavelength is shorter than the distance between the holes. But the stripes get smeared out." : value > 0.4 ? "The wavelength is longer than the distance between the holes, so the flash is already a poor guide to the hole. And even so, there's hardly anything left of the stripes." : `According to the graph with the red lamp, about ${num((100 * Math.sin(2 * Math.PI * value)) / (2 * Math.PI * value), 2)}% of the stripes are left. But the wavelength is ${num(1 / value)} times the distance between the holes, so the flash hardly shows you the hole.`,
          // With real numbers for the beam: how far off it lands, next to how far apart the stripes are.
          proof: () => { const [beam, L, d] = [5e-12, 1, dUm * 1e-6]; return ((L * (PLANCK_H / (nm * 1e-9))) / (PLANCK_H / beam)) / sideways(beam, L, d); },
        };
      }
      const [thing, lengths] = r.pick(KNOWN), dx = r.pick(lengths), dp = PLANCK_H / dx, back = r.chance(0.4), given = back ? round(dp, 2) : dx, value = PLANCK_H / given, unit = back ? "m" : "kg·m/s";
      return {
        question: back ? `The momentum of ${thing.toLowerCase()} is known to about ${num(given)} kg·m/s. How well can its position be known at best? (Δx Δp is at least about h = 6.6 × 10⁻³⁴.)` : `The position of ${thing.toLowerCase()} is known to about ${num(given)} m. How uncertain is its momentum at least? (Δx Δp is at least about h = 6.6 × 10⁻³⁴.)`,
        right: { ...as(unit)(miss(value, `The two spreads multiplied give at least about h. So it's 6.6 × 10⁻³⁴ / ${below(given)} = ${num(value)} ${unit}.`, "")), text: `About ${num(value)} ${unit}` },
        wrong: r.shuffle([
          { ...miss(PLANCK_H * given, `You multiplied. But it's the product of the two that gives h, so divide h by the one you know.`, "upside-down", `6.6 × 10⁻³⁴ × ${num(given)} = ${num(PLANCK_H * given)}`), text: `About ${num(PLANCK_H * given)} ${unit}` },
          { ...miss(value * 1000, "You slipped with the powers of ten. When you divide, you subtract the powers.", "lost-power", `${num(value)} became ${num(value * 1000)}`), text: `About ${num(value * 1000)} ${unit}` },
          { ...miss(value / 1000, "You slipped with the powers of ten. When you divide, you subtract the powers.", "lost-power", `${num(value)} became ${num(value / 1000)}`), text: `About ${num(value / 1000)} ${unit}` },
          { ...miss(given, `You gave the other one the same digits. But the two aren't equal. All we know is that their product is at least about h.`, "stopped-early", `${num(given)} for both`), text: `About ${num(given)} ${unit}` },
          { ...miss(0, "Instruments aren't the problem here. Nothing at all can have both of them as sharp as you like.", "better-tools", "A good instrument finds it exactly"), text: "You can know it exactly, with a good instrument" },
        ]),
        solution: [`Δx Δp is at least about h.`, `We know one of them: ${back ? "Δp" : "Δx"} = ${num(given)} ${back ? "kg·m/s" : "m"}.`, `The other is at least h / ${below(given)} = ${num(value)} ${unit}.`],
        sense: thing.startsWith("An electron in an atom") ? (back ? "That's about the size of an atom. To squeeze the electron into less space, you'd have to give it more momentum, and that's why atoms don't collapse." : "For something as light as an electron, that's a lot. It's the reason atoms don't collapse.") : thing.includes("dust") ? "For a speck of dust, nobody will ever notice a momentum that small. That's why we never run into the limit in daily life." : "The sharper one gets, the more uncertain the other. Their product can't go below about h.",
        proof: () => (back ? solve((q) => given - byCounting(q), value / 100, value * 100) : byCounting(given)),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 3), [nm, ds, who] = r.pick(BEAMS), dUm = r.pick(ds), d = dUm * 1e-6, l = nm * 1e-9, L = r.pick([0.5, 0.8, 1, 1.5, 2]), p = PLANCK_H / l, x = (l * L) / d;
      if (kind === 0) {
        const value = (p * d) / L;
        return {
          question: `${who} with a momentum of ${num(p)} kg·m/s go through a plate with two holes ${microns(dUm)} apart and land in the middle of a screen ${num(L)} m away. A particle at the upper hole gives the plate one kick, and a particle at the lower hole gives it another. By how much do the two kicks differ?`,
          right: { value, text: `${num(value)} kg·m/s`, why: `One hole is d/2 above the middle and the other d/2 below, which makes a whole d. So it's p d/L = ${num(p)} × ${num(d)} / ${num(L)} = ${num(value)}.` },
          wrong: r.shuffle([
            as("kg·m/s")(miss(value / 2, "That's the kick from one hole. The other hole gives one just as large in the opposite direction, so they differ by twice that.", "one-place-only", `p d / (2 L) = ${num(value / 2)}`)),
            as("kg·m/s")(miss(p, "That's the whole momentum, and nearly all of it points forward. Only the small part up or down kicks the plate.", "stopped-early", `p = ${num(p)}`)),
            as("kg·m/s")(miss((p * L) / d, "The angle is d/L, and you used L/d. The sideways part can't be larger than the whole.", "upside-down", `p L / d = ${num((p * L) / d)}`)),
            as("kg·m/s")(miss((value * d) / L, "You used the angle d/L twice. The sideways part of p is p times the angle, once.", "other-way-around", `p (d/L)² = ${num((value * d) / L)}`)),
            as("kg·m/s")(miss(value / 1000, "You slipped with the powers of ten. A micrometer is 10⁻⁶ m.", "lost-power", `${num(value)} became ${num(value / 1000)}`)),
          ]),
          solution: [`From the upper hole to the middle of the screen, the path goes down by d/2 while it goes forward by L. So the fraction d/(2 L) of p points down, and that's ${num(value / 2)}.`, "From the lower hole, the same fraction points up. In each case the plate gets the opposite kick.", `So the two kicks differ by p d/L = ${num(p)} × ${num(d)} / ${num(L)} = ${num(value)} kg·m/s.`],
          sense: "Even a grain of sand that creeps one millimeter in a million years has far more momentum than that.",
          proof: () => kicksApart(p, d, L),
        };
      }
      if (kind === 1) {
        const [value, unit] = handy(x), f = value / x;
        return {
          question: `${who} with a wavelength of ${num(nm)} nm fly through a plate with two holes ${microns(dUm)} apart, toward a screen ${num(L)} m away. The plate is on rollers, and its momentum is known just well enough to tell from its kick which hole was used. How uncertain is its position then, in ${unit}?`,
          right: { value, why: `The kicks differ by p d/L, so the position is uncertain by h L/(p d) = λ L/d = ${num(x)} m, or ${sized(value, unit)}. That's exactly one stripe.` },
          wrong: [
            miss(value * 2, "You used the kick from one hole, p d/(2 L). What you have to tell apart are the two kicks, and they differ by twice that.", "one-place-only", `h / (p d / (2 L)) = ${num(2 * x)} m`),
            miss(value * 1000, "You slipped somewhere between nanometers, micrometers and meters.", "lost-power", `${num(x)} m written as ${num(value * 1000)} ${unit}`),
            miss(dUm * 1e-6 * f, "That's the distance between the holes. The uncertainty of the plate's position is a different length, h divided by the difference between the kicks.", "stopped-early", `d = ${microns(dUm)}`),
          ],
          typed: { unit, hint: "The kicks differ by p d/L, with p = h/λ. Then use Δx = h/Δp." },
          solution: ["To tell the holes apart, you have to know the plate's momentum to Δp = p d/L.", "Then its position is uncertain by Δx = h/Δp = h L/(p d).", "h/p is the wavelength, so that's λ L/d.", `With the numbers, ${num(l)} × ${num(L)} / ${below(d)} = ${num(x)} m, or ${sized(value, unit)}.`],
          sense: "That's exactly the distance from one bright stripe to the next. So bright ones land on dark ones, and the pattern is gone.",
          proof: () => f * solve((q) => kicksApart(p, d, L) - byCounting(q), x / 100, x * 100),
        };
      }
      if (kind === 2) {
        const nmLight = r.pick([200, 400, 500, 600, 800, 1000, 2000]), shift = (L * l) / (nmLight * 1e-9), [value, unit] = handy(shift), f = value / shift;
        return {
          question: `${who} have a wavelength of ${num(nm)} nm. Just behind the holes, a photon with a wavelength of ${num(nmLight)} nm hits one of these particles and gives it about all of its momentum, sideways. How far does this move the place where the particle lands, on a screen ${num(L)} m away, in ${unit}?`,
          right: { value, why: `The direction changes by ${num(nm)} / ${num(nmLight)} = ${num(nm / nmLight)}, and times ${num(L)} m that's ${num(shift)} m, or ${sized(value, unit)}.` },
          wrong: [
            miss(value / L, "That's the change in direction, or how far it gets you over 1 m. You still have to multiply by the distance to the screen.", "stopped-early", `${num(nm)} / ${num(nmLight)} = ${num(nm / nmLight)}`),
            miss(value * 1000, "The digits are right. You slipped somewhere between the units.", "lost-power", `${num(shift)} m written as ${num(value * 1000)} ${unit}`),
            miss(x * f, "That's the distance between two stripes. How far the kick moves it doesn't depend on the distance between the holes.", "stopped-early", `λ L/d = ${num(x)} m`),
            miss(value / 2, "About all of the photon's momentum goes sideways here, not half of it.", "one-place-only", `½ × ${num(value, 4)} = ${num(value / 2)}`),
          ],
          typed: { unit, hint: "The light gives a sideways momentum h/λ, and the particle has a forward momentum h/λ with its own wavelength. Divide them to get the change in direction." },
          solution: [`The sideways push is h divided by ${num(nmLight)} nm, and the forward momentum is h divided by ${num(nm)} nm.`, `If you divide the first by the second, h cancels: ${num(nm)} / ${num(nmLight)} = ${num(nm / nmLight)}. This is the change in direction.`, `Over ${num(L)} m, that's ${num(nm / nmLight)} × ${num(L)} = ${num(shift)} m, or ${sized(value, unit)}.`],
          sense: `The stripes here are ${sized(x * f, unit)} apart. So the kick moves it by ${num(shift / x)} ${shift / x > 1.005 ? "stripes, and the pattern gets smeared out" : shift / x > 0.995 ? "stripe, and the pattern gets smeared out" : "of a stripe"}.`,
          proof: () => { const side = PLANCK_H / (nmLight * 1e-9), on = p; let at = 0; for (let i = 0; i < 500; i++) at += ((side / on) * L) / 500; return at * f; },
        };
      }
      const part = r.pick([[10, "a tenth"], [5, "a fifth"], [4, "a quarter"], [20, "a twentieth"], [8, "an eighth"]] as const), hole = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 2.5, 4]), value = part[0] * hole;
      return {
        question: `Two holes are ${microns(hole)} apart. A photon bounces off an electron, and the kick mustn't move it by more than ${part[1]} of a stripe. How long does the photon's wavelength have to be at least, in micrometers?`,
        right: { value, why: `The kick is worth d/λ stripes. For ${part[1]} of a stripe, λ has to be ${part[0]} times d, and ${part[0]} × ${num(hole)} = ${microns(value)}.` },
        wrong: [
          miss(hole / part[0], "Waves that short push very hard. A gentle push takes a long wave.", "upside-down", `${num(hole)} / ${part[0]} = ${num(hole / part[0])}`),
          miss(hole, "If λ is equal to d, the kick is worth a whole stripe.", "stopped-early", `λ = d = ${num(hole)}`),
          miss(value / 2, "With half that wavelength, the push is twice as hard.", "other-way-around", `½ × ${num(value)} = ${num(value / 2)}`),
        ],
        typed: { unit: "micrometers", hint: "The kick is worth d/λ stripes. Set that equal to the fraction you're allowed." },
        solution: ["A kick moves the electron by up to d/λ stripes.", `That can be 1/${part[0]} at most, so λ has to be at least ${part[0]} × d.`, `λ = ${part[0]} × ${num(hole)} = ${microns(value)}.`],
        sense: `But then the flash is a blur ${part[0]} times as wide as the distance between the holes, and nobody can tell from it which hole it was.`,
        proof: () => solve((q) => ((PLANCK_H / (q * 1e-6)) / (PLANCK_H / 5e-12)) / sideways(5e-12, 1, hole * 1e-6) - 1 / part[0], hole / 100, hole * 1000),
      };
    }
    const kind = r.int(0, 2), [nm, ds, who] = r.pick(BEAMS), dUm = r.pick(ds), d = dUm * 1e-6, l = nm * 1e-9, L = r.pick([0.5, 0.8, 1, 1.5, 2]), p = PLANCK_H / l, x = (l * L) / d;
    if (kind === 0) {
      const [k, part] = r.pick([[10, "a tenth"], [5, "a fifth"], [4, "a quarter"], [20, "a twentieth"], [8, "an eighth"], [50, "a fiftieth"], [3, "a third"]] as const), mass = r.pick(["1 g", "20 g", "1 kg", "5 kg"]);
      return {
        question: `${who} with a wavelength of ${num(nm)} nm make stripes behind two holes ${microns(dUm)} apart, on a screen ${num(L)} m away. To keep the stripes sharp, the position of the plate (${mass}) has to be known to ${part} of a stripe. That makes its momentum uncertain, by at least how many times the difference between the two kicks?`,
        right: { value: k, why: `If you knew the position to λ L/d, you'd get Δp = p d/L, exactly the difference between the kicks. ${capital(part)} of that length means ${k} times the momentum.` },
        wrong: [
          miss(1 / k, "It's the other way around. The sharper the position, the larger the uncertainty of the momentum.", "upside-down", `1/${k} = ${num(1 / k)}`),
          miss(1, "That's for a position known to a whole stripe. Here you know it better than that.", "one-place-only", "Δp = p d/L"),
          miss(k * k, "The two spreads multiplied give h. There's no square in that.", "other-way-around", `${k}² = ${k * k}`),
          miss(2 * k, "The two kicks differ by p d/L. You compared with the kick from one hole, which is half of that.", "one-place-only", `2 × ${k} = ${2 * k}`),
        ],
        typed: { unit: "times", hint: "One stripe is λ L/d, and h divided by that is p d/L. What happens to Δp if Δx is only a fraction of a stripe?" },
        solution: [`The position is known to Δx = 1/${k} × λ L/d.`, `So the momentum is uncertain by Δp = h/Δx = ${k} × h d/(λ L) = ${k} × p d/L, because h/λ = p.`, `The two kicks differ by p d/L, so the uncertainty is ${k} times that.`],
        sense: `The kick gets lost in it, and nobody can tell which hole it was. The mass of ${mass} doesn't matter, and neither do the other numbers.`,
        proof: () => byCounting(x / k) / kicksApart(p, d, L),
      };
    }
    if (kind === 1) {
      const share = r.pick([2, 4, 5, 10]), w = d / share, spread = (l * L) / w, [value, unit] = handy(spread), f = value / spread;
      return {
        question: `Someone manages to find out where a particle is at the plate, to within ${num(w * 1e9)} nm. The two holes are ${microns(dUm)} apart, so this gives away the hole. The wavelength of the beam is ${num(nm)} nm, and the screen is ${num(L)} m away. How wide is the region of the screen where it might land, at least, in ${unit}?`,
        right: { value, why: `Its sideways momentum is uncertain by h/Δx, and its forward momentum is h/λ. That makes an angle of λ/Δx = ${num(l / w)}, and times ${num(L)} m that's ${num(spread)} m, or ${sized(value, unit)}.` },
        wrong: [
          miss(x * f, `That's the distance between two stripes, λ L/d. Here you know the position much better than to d, so it spreads out more.`, "stopped-early", `λ L/d = ${num(x)} m`),
          miss(value / (share * share), "You divided where you should have multiplied. The better you know the position, the wider it spreads.", "other-way-around", `λ L/d = ${num(x * f)} ${unit}`, `${num(x * f)} / ${share} = ${num(value / (share * share))}`),
          miss(value * 1000, "The digits are right. You slipped somewhere between the units.", "lost-power", `${num(spread)} m written as ${num(value * 1000)} ${unit}`),
          miss(w * f, "That's how well you knew the position at the plate. On the way to the screen, the uncertain momentum spreads it out.", "stopped-early", `It stays within ${num(w * 1e9)} nm`),
        ],
        typed: { unit, hint: "Sideways you have Δp = h/Δx, and forward p = h/λ. Divide the first by the second to get the angle." },
        solution: [`The sideways momentum is uncertain by at least h/Δx, with Δx = ${num(w)} m.`, `The forward momentum is h/λ, with λ = ${num(l)} m.`, `The angle is (h/Δx) / (h/λ) = λ/Δx = ${num(l / w)}. The h cancels.`, `Over ${num(L)} m, that's ${num(l / w)} × ${num(L)} = ${num(spread)} m, or ${sized(value, unit)}.`],
        sense: `The stripes are ${sized(x * f, unit)} apart, so it's spread over ${share} of them. You know the hole, and the stripes are gone.`,
        proof: () => (f * L * byCounting(w)) / p,
      };
    }
    const grams = r.pick([0.001, 0.01, 0.1, 1, 10]), M = grams / 1000, v = (p * d) / L / M;
    return {
      question: `${who} with a wavelength of ${num(nm)} nm go through a plate that weighs ${num(grams)} g, with two holes ${microns(dUm)} apart. The screen is ${num(L)} m away. How precisely do you have to know the speed of the plate to tell from its kick which hole was used? (h = 6.6 × 10⁻³⁴)`,
      right: { value: v, text: `To about ${num(v, 2)} m/s`, why: `p = h/λ = ${num(p)}, and the kicks differ by p d/L = ${num((p * d) / L)}. Divided by ${num(M)} kg, that's ${num(v, 2)} m/s.` },
      wrong: r.shuffle([
        { ...miss(p / M, "You used the whole momentum. Only the small part up or down, d/L of it, makes the difference between the kicks.", "one-place-only", `p / M = ${num(p / M, 2)} m/s`), text: `To about ${num(p / M, 2)} m/s` },
        { ...miss(v / 1000, "You put the mass in as grams. It has to be in kilograms.", "lost-power", `${num((p * d) / L)} / ${num(grams)} = ${num(v / 1000, 2)}`), text: `To about ${num(v / 1000, 2)} m/s` },
        { ...miss(-1, "It does get a kick, because momentum is never lost. The kick is just very small.", "big-is-exempt", "A plate is too heavy to be kicked by something so small"), text: "You can't tell at all, because a plate gets no kick" },
        { ...miss(v / 2, "That's the kick from one hole. The two kicks point opposite ways, so they differ by twice that.", "one-place-only", `p d / (2 L M) = ${num(v / 2, 2)} m/s`), text: `To about ${num(v / 2, 2)} m/s` },
        { ...miss((p * L) / d / M, "The angle is d/L, and you used L/d. The sideways part can't be larger than the whole.", "upside-down", `p L / (d M) = ${num((p * L) / d / M, 2)} m/s`), text: `To about ${num((p * L) / d / M, 2)} m/s` },
      ]),
      solution: [`Each one has a momentum of p = h/λ = 6.6 × 10⁻³⁴ / ${below(l)} = ${num(p)}.`, `The two kicks differ by p d/L = ${num(p)} × ${num(d)} / ${num(L)} = ${num((p * d) / L)}.`, `As a speed of the plate, that's ${num((p * d) / L)} / ${below(M)} = ${num(v, 2)} m/s.`],
      sense: `At that speed the plate would take ${num(1e-10 / v / 3.16e7, 2)} years to move by the width of an atom. And even if you could measure that, its position would then be uncertain by one stripe.`,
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
  spot: "Pairs of photons are asked questions far apart. You count how often they agree, and you want to know whether hidden gears or notes could explain it.",
  teach: [
    "Two friends play a game against you. You put them in separate rooms and ask each of them one of three questions, picked at random, and they can only say yes or no. When both get the same question, they always have to give the same answer. They can agree on anything beforehand, but they can't talk during the game. How can they do it? They have to settle all three answers in advance, with a note such as yes, yes, no.",
    "Now see what happens when their questions are different. With three answers of only two kinds, two are always alike. So at least one of the three pairs of questions has equal answers, and the friends agree at least 1 time in 3, whatever they write. They can't get below that.",
    "Photons play this game too. The questions are three positions of a filter, and the answer is whether the photon passes. With the same question they always agree. With different ones they agree only 1 time in 4, because the filters are turned by 60°, and cos² 60° is 1/4.",
    "That's less than a third, so they can't be carrying notes. No hidden gears set at the start can do this, unless something instantly tells one photon what the other is being asked.",
  ],
  see: {
    demo: { plot: "malus" },
    guess: "This curve shows how often the two sides agree when their filters are turned by some angle from each other. With three positions 60° apart, notes have to agree at least 1 time in 3. What will the curve say at 60°: 50%, 33% or 25%? Then compare 30° and 60°. How often do the two sides disagree?",
    saw: "At 60° they agree only 25% of the time, less than any notes can. At 30° they agree 75% of the time, so they disagree 25%. With notes, two steps of 30° could give at most 50% disagreement, but at 60° the curve gives 75%. So you can catch the notes with two steps as well.",
  },
  plan: [
    "Is the question about what notes can do, or about what quantum mechanics says?",
    "For notes, write them down and count the pairs of questions with equal answers.",
    "With three questions the lowest is 1 in 3, and no mixture of notes gets below that.",
    "In quantum mechanics, the chance of equal answers is cos² of the angle between the filters.",
    "Compare the two numbers. That difference is what an experiment looks for.",
  ],
  say: {
    ask: "Couldn't the two photons have agreed on everything when they were made, like twins with a secret plan?",
    points: ["They don't know which question is coming, so the plan needs an answer to each", "With three questions and two kinds of answers, two answers are alike", "So with different questions they'd agree at least 1 time in 3", "In experiments they agree only 1 time in 4"],
    model: "That's a good idea, and you can test it. The plan would need an answer to each of the three questions, because the photons only find out which one they get on the way. There are only two kinds of answers, so two of the three are the same. That means they'd agree at least one time in three when the questions are different. In experiments it's one time in four, so a plan made at the start can't be the explanation.",
  },
  step: "Going deeper: how to catch a note written beforehand",
  before: { lesson: "polarization", what: "how much light gets through a filter that's turned by some angle, the cos² rule" },
  make: (r, level): Made | null => {
    const N = r.pick([240, 300, 480, 600, 900, 1200, 1800, 2400, 3000, 6000]);
    if (level === 1) {
      if (r.chance(0.55)) {
        const n = r.pick([3, 3, 4, 5]), note = r.pick(allNotes(n)), share = agrees(note), yes = note.reduce((a, b) => a + b, 0), value = N * share, equal = Math.round(share * pairsOf(n)), what = r.pick(["photons", "players in two rooms", "photons in a crystal experiment"]);
        if (share === 0 || !Number.isInteger(round(value, 9))) return null;
        return {
          question: `Suppose ${num(N)} pairs of ${what} all carry the same note for ${COUNT_WORDS[n]} questions: ${spoken(note)}. The two sides of each pair are asked two different questions, picked at random. In about how many pairs do both sides give the same answer?`,
          right: { value: Math.round(value), why: `There are ${pairsOf(n)} ways to pick two different questions, and ${equal} of them ${equal === 1 ? "has" : "have"} equal answers. So it's ${equal}/${pairsOf(n)} of ${num(N)}, which is ${num(value)}.` },
          wrong: [
            miss(N * (1 - share), "Those are the pairs that give different answers.", "stopped-early", `${pairsOf(n) - equal}/${pairsOf(n)} × ${num(N)} = ${num(N * (1 - share))}`),
            miss(N, "With the same note they always agree on the same question. But here the questions are different.", "one-place-only", "The same note, so always the same answer"),
            miss(N / 2, "This isn't a coin toss. You know what the note says, so you can count.", "one-place-only", `Half of ${num(N)}`),
            miss((N * Math.max(yes, n - yes)) / n, "That's the share of the more common answer. What you need is how often two of the answers are alike.", "stopped-early", `${Math.max(yes, n - yes)}/${n} × ${num(N)} = ${num((N * Math.max(yes, n - yes)) / n)}`),
          ],
          typed: { unit: "pairs", hint: `List all the pairs of different questions: 1 and 2, 1 and 3, and so on. How many of the ${pairsOf(n)} have equal answers on the note?` },
          solution: [`The note says ${note.map((a, i) => `${i + 1}: ${a ? "yes" : "no"}`).join(", ")}.`, `There are ${pairsOf(n)} ways to pick two different questions. ${equal === pairsOf(n) ? "They all have equal answers, because the note says the same everywhere." : `The answers are alike for ${note.flatMap((a, i) => note.slice(i + 1).flatMap((b, j) => (a === b ? [`${i + 1} and ${i + j + 2}`] : []))).join(", ")}. That makes ${equal}.`}`, `So we get ${equal}/${pairsOf(n)} × ${num(N)} = ${num(value)} pairs.`],
          sense: n === 3 ? (share === 1 ? "A note with three equal answers always agrees. Any other note for three questions agrees 1 time in 3." : "With three questions, no note can agree less often than 1 time in 3.") : `With ${COUNT_WORDS[n]} questions and two kinds of answers, some have to be alike, whatever the note says.`,
          proof: () => { let same = 0; for (let k = 0; k < N * n * (n - 1); k++) { const i = k % n, j = (i + 1 + (Math.floor(k / n) % (n - 1))) % n; if (note[i] === note[j]) same++; } return same / (n * (n - 1)); },
        };
      }
      const angle = r.pick([15, 20, 22.5, 25, 30, 35, 40, 50, 60, 65, 70, 75]), share = throughFilter(angle), agree = r.chance(0.65), value = N * (agree ? share : 1 - share), cos = Math.cos((angle * Math.PI) / 180);
      return {
        question: `A crystal sends out pairs of photons that always agree when both filters are set the same way. Now one filter is turned by ${num(angle)}° from the other. In about how many of ${num(N)} pairs do the two sides ${agree ? "agree, with both passing or both stopped" : "disagree, with one passing and the other stopped"}?`,
        right: { value, why: `The chance that they agree is cos² ${num(angle)}° = ${num(share)}. ${agree ? `Times ${num(N)}, that's ${num(value)}.` : `So the chance that they disagree is ${num(1 - share)}, and times ${num(N)} that's ${num(value)}.`}` },
        wrong: [
          miss(N * (agree ? 1 - share : share), agree ? "Those are the pairs that disagree, with sin² of the angle." : "Those are the pairs that agree.", "stopped-early", `${num(agree ? 1 - share : share, 4)} × ${num(N)} = ${num(N * (agree ? 1 - share : share))}`),
          miss(N * (agree ? cos : 1 - cos), `The cosine is the arrow. The chance is its square.`, "arrow-or-square", `cos ${num(angle)}° = ${num(cos)}`),
          miss(N * (agree ? 1 - angle / 90 : angle / 90), "You made it change evenly with the angle. But it goes as the square of the cosine, which changes slowly at first.", "other-way-around", `${num(angle)} / 90 = ${num(angle / 90)}`),
        ],
        typed: { unit: "pairs", hint: "The chance that they agree is cos² of the angle between the filters." },
        solution: [`If one photon passes its filter, the other behaves like light that shakes in that same direction.`, `It meets a filter turned by ${num(angle)}°, so it passes with a chance of cos² ${num(angle)}° = ${num(cos, 4)}² = ${num(share)}.`, `If the first one is stopped, the other is stopped too with the same chance. So they agree in ${num(share)} of all pairs.`, agree ? `${num(share, 4)} × ${num(N)} = ${num(value)}.` : `They disagree in 1 − ${num(share, 4)} = ${num(1 - share, 4)} of them: ${num(value)}.`],
        sense: "At 0° they always agree, at 90° they never do, and at 45° it's half the time.",
        proof: () => { const across = Math.sin((angle * Math.PI) / 180) ** 2, along = (1 + Math.cos((2 * angle * Math.PI) / 180)) / 2; return N * (agree ? along : across); },
      };
    }
    if (level === 2) {
      if (r.chance(0.55)) {
        const s = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7]), value = N * (s + (1 - s) / 3);
        return {
          question: `Suppose ${num(100 * s)}% of ${num(N)} photon pairs carry a note with three equal answers, and the rest carry notes with two equal answers and a different one. Each time, the two sides are asked two different questions, picked at random. In how many pairs would they agree?`,
          right: { value, why: `The first kind always agrees, which gives ${num(s * N)}. The second kind agrees 1 time in 3, which gives ${num((1 - s) * N)} / 3 = ${num(((1 - s) * N) / 3)}. Together that's ${num(value)}.` },
          wrong: [
            miss(N / 3, "One in three is the lowest that notes can go. But the notes with three equal answers agree every time.", "one-place-only", `${num(N)} / 3 = ${num(N / 3)}`),
            miss(s * N, "Those are only the notes with three equal answers. The others agree 1 time in 3.", "one-place-only", `${num(s)} × ${num(N)} = ${num(s * N)}`),
            miss(N * (s + (2 * (1 - s)) / 3), "Two of the three answers are equal, but that gives only one equal pair out of the three pairs of questions.", "stopped-early", `2/3 × ${num((1 - s) * N)} = ${num((2 * (1 - s) * N) / 3)}`, `${num(s * N)} + ${num((2 * (1 - s) * N) / 3)} = ${num(N * (s + (2 * (1 - s)) / 3))}`),
            miss(N / 4, "That's what quantum mechanics predicts. This question is about notes.", "stopped-early", `cos² 60° × ${num(N)} = ${num(N / 4)}`),
          ],
          typed: { unit: "pairs", hint: "Make two groups. How often does a note like yes, yes, yes agree, and how often does one like yes, no, yes?" },
          solution: [`With three equal answers, the two sides agree whatever you ask them. That's ${num(s)} × ${num(N)} = ${num(s * N)} pairs.`, "With a note like yes, yes, no, only one of the three pairs of questions has equal answers, so they agree 1 time in 3.", `That gives ${num((1 - s) * N)} / 3 = ${num(((1 - s) * N) / 3)} pairs.`, `Together that's ${num(s * N)} + ${num(((1 - s) * N) / 3)} = ${num(value)}.`],
          sense: `That's more than a third, ${num(N / 3)}. Nature gives only a quarter, ${num(N / 4)}, so no mixture like this will do.`,
          proof: () => N * (s * agrees([1, 1, 1]) + (1 - s) * ((agrees([1, 1, 0]) + agrees([0, 1, 0]) + agrees([0, 1, 1])) / 3)),
        };
      }
      const ask = r.int(0, 2), least = N * Math.min(...allNotes(3).map(agrees)), nature = N * throughFilter(60), value = [least, least - nature, nature][ask], who = r.pick(["A team sends", "Two students send", "A laboratory sends", "Some friends with a good crystal send"]);
      return {
        question: `${who} ${num(N)} photon pairs to two filters. Each filter is set at random to one of three directions, 60° apart, and we only count pairs with different settings here. ${["If the photons carry notes, how many pairs have to agree at least?", "If quantum mechanics is right, fewer pairs agree than any notes would allow. How many fewer than the lowest number for notes?", "If quantum mechanics is right, how many pairs agree?"][ask]}`,
        right: { value, why: [`On every note, at least one of the three pairs of questions has equal answers, so it's ${num(N)} / 3 = ${num(least)}.`, `Notes give at least ${num(N)} / 3 = ${num(least)}. Quantum mechanics and nature give ${num(N)} / 4 = ${num(nature)}. That's ${num(least - nature)} fewer.`, `cos² 60° = 1/4, and a quarter of ${num(N)} is ${num(nature)}.`][ask] },
        wrong: [
          [miss(nature, "That's what quantum mechanics predicts. Notes can't get that low.", "stopped-early", `${num(N)} / 4 = ${num(nature)}`), miss(0, "All three answers would have to be different. But there are only two kinds, yes and no.", "one-place-only", "The notes could be written so that they never agree"), miss(N / 2, "Pure chance would give half. But notes can go lower than that, down to a third.", "one-place-only", `${num(N)} / 2 = ${num(N / 2)}`)],
          [miss(least, "That's the lowest number for notes. The question is how far nature stays below it.", "stopped-early", `${num(N)} / 3 = ${num(least)}`), miss(nature, "That's how many agree. The question is how far that falls short.", "stopped-early", `${num(N)} / 4 = ${num(nature)}`), miss(N / 2 - nature, "Notes don't have to agree half the time. They can go down to a third.", "one-place-only", `${num(N / 2)} − ${num(nature)} = ${num(N / 2 - nature)}`)],
          [miss(least, "That's the lowest that notes could go. Quantum mechanics predicts fewer.", "note-in-pocket", `${num(N)} / 3 = ${num(least)}`), miss(N / 2, "cos 60° is ½, but the chance is its square.", "arrow-or-square", `½ × ${num(N)} = ${num(N / 2)}`), miss(N * 0.75, "Those are the pairs that disagree, with sin² 60°.", "stopped-early", `¾ × ${num(N)} = ${num(N * 0.75)}`)],
        ][ask],
        typed: { unit: "pairs", hint: ["There are three answers of two kinds. How many of the three pairs of questions must have equal answers?", "Work out two numbers: the lowest for notes, and cos² 60° for nature.", "The chance that they agree is cos² of the angle between the filters."][ask] },
        solution: [["A note needs an answer to each of the three questions.", "There are only two kinds of answer, yes and no, so two of the three are alike.", `So of the three ways to pick two different questions, at least one gives equal answers. ${num(N)} / 3 = ${num(least)}.`], [`On every note, at least one of the three pairs of questions has equal answers. That gives at least ${num(N)} / 3 = ${num(least)}.`, `Quantum mechanics says cos² 60° = 1/4, which gives ${num(nature)}, and the experiments agree with that.`, `${num(least)} − ${num(nature)} = ${num(least - nature)}.`], ["If one photon passes, the other behaves like light that shakes in that same direction.", "It meets a filter turned by 60°, so it passes with a chance of cos² 60° = ½² = 1/4. If one is stopped, the other is stopped too 1 time in 4.", `A quarter of ${num(N)} is ${num(nature)}.`]][ask],
        sense: "With a few thousand pairs, the difference between a third and a quarter is much bigger than any scatter you'd get by chance.",
        proof: () => { let same = N; for (const note of allNotes(3)) same = Math.min(same, N * agrees(note)); const q = N * (1 - Math.sin(Math.PI / 3) ** 2); return [same, same - q, q][ask]; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [steps, angle] = r.pick([[2, 10], [2, 15], [2, 20], [2, 22.5], [2, 25], [2, 30], [3, 10], [3, 15], [3, 20], [3, 25], [4, 10], [4, 15], [4, 20]] as const), small = Math.round(N * (1 - throughFilter(angle))), most = steps * small, nature = Math.round(N * (1 - throughFilter(steps * angle))), ask = r.chance(0.5), value = ask ? most : nature - most;
      return {
        question: `When both filters are set the same way, the two sides always agree. Turned by ${num(angle)}° from each other, they disagree in about ${num(small)} of ${num(N)} pairs. Suppose the photons carry notes. ${ask ? `In how many of ${num(N)} pairs can they disagree at most when the filters are turned by ${num(steps * angle)}°?` : `Then ${steps} steps of ${num(angle)}° can give at most ${steps} times as many. By how many pairs does quantum mechanics go beyond that when the filters are turned by ${num(steps * angle)}°? (It says sin² of the angle.)`}`,
        right: { value, why: ask ? `If the answers at the two ends are different, the note must change in at least one of the ${steps} steps. Each step has ${num(small)} changes, so it's at most ${steps} × ${num(small)} = ${num(most)}.` : `sin² ${num(steps * angle)}° × ${num(N)} = ${num(nature)}, and notes allow at most ${num(most)}. The difference is ${num(value)}.` },
        wrong: ask ? [
          miss(nature, "That's what quantum mechanics says, and nature agrees. Notes can't go that high.", "stopped-early", `sin² ${num(steps * angle)}° × ${num(N)} = ${num(nature, 4)}`),
          miss(small, "A different set of notes may change at each step, so the changes can add up.", "one-place-only", `The same as for ${num(angle)}°: ${num(small)}`),
          miss(N, "For that, every note would have to change along the way. The count for the small angle doesn't allow it.", "one-place-only", `All ${num(N)}`),
          miss(small * steps * steps, "With notes it adds up evenly, step by step, and not as the square. It's quantum mechanics that grows almost as the square.", "other-way-around", `${steps}² × ${num(small)} = ${num(small * steps * steps)}`),
        ] : [
          miss(nature, "That's the whole number for quantum mechanics. You still have to subtract what notes could do.", "stopped-early", `sin² ${num(steps * angle)}° × ${num(N)} = ${num(nature, 4)}`),
          miss(most, "That's the most that notes could do. The question is how far quantum mechanics goes beyond it.", "stopped-early", `${steps} × ${num(small)} = ${num(most)}`),
          miss(nature - small, `You compared with a single step. Notes may change at each of the ${steps} steps.`, "one-place-only", `${num(nature, 4)} − ${num(small)} = ${num(nature - small, 4)}`),
        ],
        typed: { unit: "pairs", hint: ask ? `Go from the first position to the last in ${steps} steps. If a note has different answers at the ends, it must have changed somewhere along the way.` : `First multiply sin² ${num(steps * angle)}° by the number of pairs. Then subtract the most that notes allow.` },
        solution: ask ? [`Think of ${steps + 1} questions: 0°, ${Array.from({ length: steps }, (_, i) => `${num((i + 1) * angle)}°`).join(", ")}. A note has an answer to each of them.`, `If the first and last answers are different, the answer must have changed in at least one of the ${steps} steps.`, `In each step, ${num(small)} of the ${num(N)} notes change.`, `So at most ${steps} × ${num(small)} = ${num(most)} can have different answers at the ends.`] : [`Quantum mechanics says sin² ${num(steps * angle)}° = ${num(1 - throughFilter(steps * angle), 4)}, and times ${num(N)} that's about ${num(nature)}.`, `With notes, different answers at the ends take a change in at least one of the ${steps} steps, and each step has only ${num(small)}. So it's at most ${num(most)}.`, `${num(nature, 4)} − ${num(most)} = ${num(value, 4)}.`],
        sense: "For small angles, sin² grows as the square of the angle, while notes can only add up evenly. That's where the two part ways.",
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
        question: `In an experiment with three filter positions, the two sides agree in ${percent}% of the pairs with different settings. ${r.pick(["Someone", "A student", "A friend"])} wants to explain this with notes. A share s of the notes has three equal answers and always agrees, and the rest have two equal answers and agree 1 time in 3. How large does s have to be, in percent, with its sign?`,
        right: { text: `${num(value)}%${possible ? "" : ", which is impossible"}`, value, why: `s + (1 − s)/3 = ${num(percent / 100)} gives s = (3 × ${num(percent / 100)} − 1)/2 = ${num(value / 100)}. ${possible ? "A mixture like that is possible." : "A share can't be below zero, so no notes can do it."}` },
        wrong: r.shuffle([
          { ...miss(percent, `Then the other notes would never agree. But each of them agrees 1 time in 3.`, "one-place-only", `s = ${percent}%`), text: `${percent}%` },
          { ...miss(3 * percent - 100, `You lost a 2 when you solved for s. s − s/3 is two thirds of s, not one third.`, "one-place-only", `3 × ${percent} − 100 = ${num(3 * percent - 100)}`), text: `${num(3 * percent - 100)}%${possible ? "" : ", which is impossible"}` },
          { ...miss(percent / 3, "You divided by three. But you have to add up the two kinds of notes: s + (1 − s)/3.", "stopped-early", `${percent} / 3 = ${num(percent / 3)}`), text: `${num(percent / 3)}%` },
          { ...miss(100 - percent, "That's how often they disagree.", "stopped-early", `100 − ${percent} = ${100 - percent}`), text: `${100 - percent}%` },
        ]),
        solution: [`Notes with three equal answers always agree, which gives s. The others agree 1 time in 3, which gives (1 − s)/3.`, `So s + (1 − s)/3 = ${num(percent / 100)}. Multiply by 3 to get 3 s + 1 − s = ${num((3 * percent) / 100)}.`, `Then 2 s = ${num((3 * percent) / 100)} − 1 = ${num((3 * percent) / 100 - 1)}, so s = ${num(value / 100)}, or ${num(value)}%.`, possible ? "That's a share between 0 and 100%, so notes could explain this result." : "A share can't be below zero, so no mixture of notes can explain this result."],
        sense: "At 33.3% the share is exactly zero, and below that notes are ruled out. For filters 60° apart, nature gives 25%.",
        proof: () => 100 * solve((s) => s * agrees([0, 0, 0]) + (1 - s) * agrees([1, 0, 1]) - percent / 100, -1, 1.5),
      };
    }
    const n = r.pick([4, 5, 6, 7]), M = n === 7 ? r.pick([210, 420, 840, 1050, 2100, 4200]) : N, least = Math.min(...allNotes(n).map(agrees)), value = M * least, nature = (M * (n - 2)) / (2 * (n - 1)), half = Math.floor(n / 2), same = pairsOf(half) + pairsOf(n - half);
    if (!Number.isInteger(round(value, 9))) return null;
    return {
      question: `In a new test the filters have ${COUNT_WORDS[n]} positions instead of three. The two sides always agree when they're set the same way. Now ${num(M)} pairs meet two different positions, picked at random. If they carried notes, in how many of these pairs would the two sides have to agree at least?`,
      right: { value, why: `You get the fewest equal pairs with ${half} answers of one kind and ${n - half} of the other: ${same} of ${pairsOf(n)} pairs of questions. So it's ${same}/${pairsOf(n)} × ${num(M)} = ${num(value)}.` },
      wrong: [
        miss(M / 3, "A third is the lowest for three questions. Here there are more, so you have to count again.", "stopped-early", `${num(M)} / 3 = ${num(M / 3)}`),
        miss(M / pairsOf(n), `It's true that at least one pair of questions has equal answers. But with ${COUNT_WORDS[n]} questions there have to be more of them.`, "one-place-only", `1/${pairsOf(n)} × ${num(M)} = ${num(M / pairsOf(n))}`),
        miss(M / 2, "Half is what pure chance would give. A clever note can go lower than that.", "one-place-only", `${num(M)} / 2 = ${num(M / 2)}`),
        miss(M * (1 - least), "That's the most that could disagree.", "stopped-early", `${pairsOf(n) - same}/${pairsOf(n)} × ${num(M)} = ${num(M * (1 - least))}`),
      ],
      typed: { unit: "pairs", hint: `Which note has the fewest equal pairs: ${n} times yes, or yes and no mixed as evenly as possible? Count its pairs.` },
      solution: [`There are ${n} × ${n - 1} / 2 = ${pairsOf(n)} ways to pick two different questions.`, `You get the fewest equal answers when yes and no are mixed as evenly as possible, ${half} of one kind and ${n - half} of the other.`, `The number of pairs of the same kind is ${pairsOf(half)} + ${pairsOf(n - half)} = ${same}.`, `So it's at least ${same} of ${pairsOf(n)}, which gives ${num(M)} × ${same} / ${pairsOf(n)} = ${num(value)}.`],
      // For directions spread evenly over the half turn the average of cos² over all different pairs is (n − 2)/(2 (n − 1)), and no other choice brings it lower.
      sense: n % 2 ? `If the positions are spread evenly over half a turn, quantum mechanics gives ${n - 2}/${2 * (n - 1)} of all pairs, about ${num(Math.round(nature))}. That's fewer than notes allow again, but the gap is smaller than with three positions.` : `If the positions are spread evenly over half a turn, quantum mechanics gives ${num(nature)} too, exactly this limit and no less. So this test couldn't catch the notes, but the one with three positions can.`,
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
        { value: 25, why: "You added the intensities. But at the boat it's the heights of the two waves that add, and here one lifts while the other lowers.", mistake: "squared-first", work: ["16 + 9 = 25"] },
        { value: 49, why: "That would be right in step, crest on crest. Here the two are out of step and work against each other.", mistake: "lost-lag", work: ["4 + 3 = 7", "7² = 49"] },
        { value: 7, why: "You subtracted the intensities. It's the heights that you subtract, and they're the roots, 4 and 3.", mistake: "arrow-or-square", work: ["16 − 9 = 7"] },
      ],
      solution: ["An intensity is the square of a height, so the heights are √16 = 4 and √9 = 3.", "Out of step means that one wave has its trough where the other has its crest. The heights work against each other, which leaves 4 − 3 = 1.", "Now square it to get back to the intensity: 1² = 1."],
      sense: "That's less than either gap gives alone. Close one gap, and the boat bobs harder again.",
    },
    // Slower electrons, wavelength 0.05 nm, slits 250 nm apart, screen 0.3 m away.
    "1klm2ol": {
      idea: "stripe-width", level: 2,
      typed: [
        { value: 60000, why: "That's in nanometers. One micrometer is 1,000 nanometers, so divide by 1,000.", mistake: "lost-power", work: ["0.00006 m = 60,000 nm"] },
        { value: 0.06, why: "That's in millimeters. In micrometers it's 1,000 times as many.", mistake: "lost-power", work: ["0.00006 m = 0.06 mm"] },
        { value: 200, why: "That's the angle from one stripe to the next, in millionths. You still have to multiply by the distance to the screen, 0.3 m.", mistake: "stopped-early", work: ["0.05 / 250 = 0.0002"] },
        { value: 30, why: "Halfway there, one path is half a wavelength longer, so it's dark. From bright to bright is a whole λ L/d.", mistake: "one-place-only", work: ["½ × 60 = 30"] },
      ],
      solution: ["The bright stripes are λ L/d apart.", "Start with λ/d. Both are in nanometers, so the unit drops out: 0.05 / 250 = 0.0002. This is the angle from one stripe to the next.", "Multiply by the distance to the screen: 0.0002 × 0.3 m = 0.00006 m.", "A micrometer is a millionth of a meter, so that's 60 micrometers."],
      sense: "That's about the width of a hair, which is why an experiment like this needs a magnifier behind the slits.",
    },
    // Each electron arrives in one piece, at one place. So what is wavy?
    "9zt0un": {
      idea: "whole-and-wavy", level: 1, options: [{ mistake: "jelly-or-crowd", work: ["A wave is spread out.", "So the electron has to be spread out too."] }, null, { mistake: "jelly-or-crowd", work: ["Water waves are made by many drops moving together.", "So the stripes are made by many electrons moving together."] }],
      solution: ["Start with what's measured. Each electron makes one whole mark in one place, so the electron itself isn't spread out.", "It isn't a crowd either, because the stripes appear even when you send the electrons one at a time.", "What goes through both holes and adds like a wave is the amplitude. Its square gives you the chance of finding the electron at each place."],
      sense: "The wave tells you where the electron is likely to land. The wave itself doesn't land.",
    },
    // Count the electrons on the whole screen, bright stripes and dark ones together.
    "1hh98jp": {
      idea: "books-balance", level: 1, options: [{ mistake: "one-place-only", work: ["In the middle there are 2² = 4 times as many.", "So there are 4 times as many everywhere."] }, { mistake: "one-place-only", work: ["The dark stripes take away what the bright ones bring.", "So the total is the same as with one hole."] }, null],
      solution: ["Each hole lets through its own share, so two equal holes let through twice as many as one.", "At a single spot you may get four times as many, or none. The extra piece 2 a₁ a₂ cos δ is positive as often as it's negative.", "Over the whole screen it adds up to zero. What's missing in the dark stripes is in the bright ones.", "So the total is twice as many."],
      sense: "If you got four times as many in total, you could make electrons out of nothing by drilling a second hole.",
    },
    // One path alone gives 100 electrons a second at a spot, and the other alone gives 100 too. In step and unwatched.
    h9tjlc: {
      idea: "arrows-then-square", level: 1,
      typed: [
        { value: 200, why: "You added the counts. That's right if something records the path. Unwatched, you add the arrows first and then square.", mistake: "squared-first", work: ["100 + 100 = 200"] },
        { value: 20, why: "That's the length of the whole arrow, 10 + 10. The count is its square.", mistake: "arrow-or-square", work: ["√100 + √100 = 20"] },
        { value: 100, why: "The second path is open too, and it changes the count at this spot.", mistake: "one-place-only", work: ["One path gives 100"] },
        { value: 40000, why: "You squared the counts. They're already squares, so take the roots first.", mistake: "arrow-or-square", work: ["100 + 100 = 200", "200² = 40,000"] },
      ],
      solution: ["A count goes as the square of the arrow, so each path has an arrow of length √100 = 10.", "In step they point the same way, so we get 10 + 10 = 20.", "Square it: 20² = 400 electrons a second.", "There's a shortcut too: twice the arrow gives 2² = 4 times the count of one path."],
      sense: "That's twice the plain sum. The extra 200 are missing in the dark stripes nearby.",
    },
    // Three machines, A, B and C. Which one still makes clear stripes?
    hsk5y0: {
      idea: "the-trace", level: 2, options: [{ mistake: "needs-a-reader", work: ["The atom could tell you the hole.", "But nobody checks it, so nothing is known."] }, null, { mistake: "needs-a-reader", work: ["A detector is a machine that somebody built.", "Air isn't a machine like that."] }],
      solution: ["For each machine, compare the world after path 1 with the world after path 2.", "In A, the atom is either loose or still in place. That's a difference, so there are no stripes.", "In B, the lamp at the source has blinked, whichever hole it was. There's no difference, so the arrows add, and there are stripes.", "In C, either a molecule near hole 1 got hit or one near hole 2. That's a difference, so the stripes are lost for every electron that hits one."],
      sense: "In none of the three does it matter whether a person is there. A mark only counts if it tells the paths apart.",
    },
    // Suppose somebody builds a plate whose position and momentum are both known far better than Heisenberg allows.
    "1o85ldz": {
      idea: "the-bargain", level: 2, options: [null, { mistake: "big-is-exempt", work: ["Heisenberg's rule is about tiny things.", "A plate is big, so the rule says nothing about it."] }, { mistake: "better-tools", work: ["Better measurements always make a theory better.", "So the numbers for the electrons get more exact."] }],
      solution: ["An electron from the upper hole kicks the plate one way, and one from the lower hole kicks it the other way. If you know the plate's momentum well enough, the kick gives away the hole.", "If you also know its position that well, the holes don't wobble and the stripes stay clear.", "Then you'd have the hole and the stripes together, and the rules for the electron say that can't happen.", "So a plate like that would show that quantum mechanics is wrong. The uncertainty principle has to hold for plates too."],
      sense: "In numbers, if you know the plate's momentum well enough to tell the hole, its position is uncertain by exactly one stripe.",
    },
    // Could there be hidden gears inside the electron that decide in advance where it goes?
    "1wtvaql": {
      idea: "the-notes", level: 2, options: [null, { mistake: "note-in-pocket", work: ["Everything is settled by something in advance.", "We just can't see the gears yet."] }, { mistake: "better-tools", work: ["You can't test it with today's tools.", "So nobody has tried."] }],
      solution: ["Gears that decide in advance are like a note with the answers on it. Ask each photon of a pair one of three questions, picked at random while they're flying.", "Any note needs three answers, and there are only two kinds. So when the questions are different, the two sides agree at least 1 time in 3.", "Quantum mechanics says 1 time in 4, and the experiments agree with it.", "So simple gears inside each particle can't do it. Only gears that act instantly across space aren't ruled out."],
      sense: "People could have argued forever about what's hidden behind things. Here it was settled by counting.",
    },
  },
};
