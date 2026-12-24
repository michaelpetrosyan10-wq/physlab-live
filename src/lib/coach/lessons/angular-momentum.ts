/** The coach for "Angular momentum". See README.md in the folder above. */
import type { Random } from "../random";
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "amplitude-not-chance", habit: "names", name: "Mixed up amplitude and chance",
    thinking: "An amplitude and a chance are both plain numbers, and both belong to the same event. One is the square of the other, and here the one stands where the other belongs.",
    why: [
      "Tilt a spin one half by 90°. The amplitude is 0.707 for up and as large for down. If these were chances, they would add up to 1.41, more than certain. Squared they are ½ and ½, and that makes 1.",
      "An amplitude can also be below zero, such as −0.125 for spin 2 at 60°. A counter can never show less than nothing.",
    ],
    fix: "Finish the amplitude first. Then square it, once, and speak of chances, percent and counts. The way back is a square root.",
    always: "Counters show squares. Square once at the end, and take the root on the way back.",
  },
  {
    id: "wrong-order", habit: "adding", name: "Added and squared in the wrong order",
    thinking: "There is more than one way, or more than one kind, and there are two recipes: add first and then square, or square first and then add. On paper both look right, and here it was the other one.",
    why: [
      "Ask whether the results differ. One half is up and one is down, before and after. Did both stay, or did both flip? The atom at the end is the same, and nothing keeps a record. So the amplitudes add, and they can cancel each other.",
      "Right-handed and left-handed light are different things at the end, and a filter can sort them. They cannot cancel, just as an apple does not cancel a pear. So square each by itself and add the counts.",
    ],
    fix: "Same end and no trace of the way: add, then square. Different ends: square each, then add.",
    always: "Can anything tell them apart? Then square first. If nothing can, add first.",
  },
  {
    id: "light-without-spin", habit: "part", name: "Left the light out of the count",
    thinking: "Light is something that we see and that warms us. That it also carries turning along, in a fixed amount, shows in nothing we meet in daily life.",
    why: [
      "It has been measured. Hang a thin plate on a fine thread and send light through it, such that right-handed light goes in and left-handed light comes out. The plate begins to turn. Each photon has handed it a little.",
      "With an atom it is the same account. If it had one unit about a line before and has none after, the unit is not gone. The photon has it. And if there is nothing to hand over, no photon can fly along that line, for it cannot go without its +1 or −1.",
    ],
    fix: "Write two lines, before and after. On the second line stand both the atom and the photon.",
    always: "Put the photon on the list too, with +1 or −1, never 0.",
  },
  {
    id: "own-flight", habit: "viewpoint", name: "Counted along two different lines",
    thinking: "Right-handed means +1, so a right-handed photon got its +1. Along its own flight that is true. But this one flies the other way, and the count goes along one line that was chosen before.",
    why: [
      "Drive one screw down into the floor and another one up into the ceiling. For your hand both turn the same way. Now think of both as seen from above. The one in the floor goes clockwise, and the one in the ceiling the other way around.",
      "So a right-handed photon that flies up has +1 about the upward line, and a right-handed one that flies down has −1 about it. Back to back the two make 0, although both are right-handed.",
    ],
    fix: "Choose one line and say which way is plus. For everything that flies the other way, turn the sign around.",
    always: "One line, one plus. Flying the other way turns the sign.",
  },
  {
    id: "zero-means-none", habit: "names", name: "Took m = 0 for no spin",
    thinking: "The number says zero, and zero sounds like nothing there. So a thing with m = 0 seems to have no spin at all, and then it could not prefer any direction.",
    why: [
      "A wheel that rolls past you turns about a level line. About the vertical line it does not turn at all, so there it has zero. And yet it turns.",
      "It can be counted. Take atoms of spin one with m = 0 and tilt the machine by 90°. Half of them show +1 and half show −1. Atoms with spin zero would show 0 at every tilt.",
    ],
    fix: "Keep two numbers apart. The number j says how much it turns, and m how much of that is about your line.",
    always: "j belongs to the thing, m to the line you chose.",
  },
  {
    id: "evenly-with-angle", habit: "scaling", name: "Let it change evenly with the angle",
    thinking: "60° is two thirds of the way to 90°, so two thirds of the change should have happened. A straight line between two ends that you know is the first thing one tries.",
    why: [
      "Hold a book flat under a lamp and tilt it slowly. At first its shadow hardly gets narrower. At 30° it still has 87 percent of its width, at 60° it has half, and then it goes fast. Turning always works like this, by sines and cosines.",
      "Here a square comes on top, and it bends the curve even more. The experiments follow the bent curves and not the straight line.",
    ],
    fix: "Never take a share of the angle. Take its cosine or sine, and only then go on.",
    always: "Angles do not share out evenly. Take the cosine first.",
  },
  {
    id: "whole-angle", habit: "names", name: "Took the whole angle for the half",
    thinking: "The machine is tilted by θ, so cos θ seems to be the number to use. For arrows and for the shaking of light it is.",
    why: [
      "Turn a half upside down, by 180°. What was up is now surely down, so the chance of up must be 0. But cos 180° is −1, and its square says that it is surely still up. cos 90° is 0, and that fits. So a half goes by half the angle.",
      "At a tilt of 90° cos θ is 0, and no half would ever be found up. Counted is one in two.",
    ],
    fix: "For each half the chance to stay up is cos²(θ/2), and that is (1 + cos θ)/2.",
    always: "Halves go by half the angle. Test your formula at 180°.",
  },
  {
    id: "acts-over-there", habit: "cause", name: "Thought one photon changes the other",
    thinking: "You measure here, and at once you know something about over there. So it feels as if your measurement had done something to the other photon.",
    why: [
      "Ask what the person over there can count. Your photon passes half the time, and then theirs passes with sin² of the angle between the filters. Yours stops half the time, and then theirs passes with cos². Together ½ sin² + ½ cos², and that is ½ at every angle.",
      "Turn your filter as you like, or take it away. Over there one half pass, before and after. In their list nothing shows what you did.",
    ],
    fix: "Keep apart what one side alone can count, and what shows only when both lists lie side by side.",
    always: "One side alone sees half and half, whatever the other side does.",
  },
  {
    id: "fixed-list", habit: "everyday", name: "Took the answers as fixed before",
    thinking: "A glove in a drawer is a left or a right one before you look. So each photon should carry its answers along for every angle, and the filter only reads them off.",
    why: [
      "Give the photons any lists you like, for 0°, 30°, 60° and 90°. At equal angles they do the opposite, and at 90° apart they do the same. So on the way each pair must switch at least once, and in 100 pairs the three steps share at least 100 switches.",
      "Counted are 25 at each step, which is 75 in all. No lists can do that, so there are none.",
    ],
    fix: "Ask how the second photon is polarized once the first has answered. Then take the amplitude from there to its filter.",
    always: "Linked photons carry no lists. Work out the amplitude.",
  },
  {
    id: "j-is-a-count", habit: "names", name: "Mixed up j, 2j and 2j + 1",
    thinking: "Three counts lie close together here: j itself, the 2j halves in it, and its 2j + 1 positions. When j is a small number, one is quickly taken for another.",
    why: [
      "Look at the smallest case, one electron. It has j = ½. It is 1 half, and 2j = 1. It has 2 positions, up and down, and 2j + 1 = 2. Three different numbers for one thing.",
      "Between halves and positions it is like a fence. A fence with 4 gaps has 5 posts. From m = 2 down to m = −2 there are 4 steps and 5 places to stand.",
    ],
    fix: "Say which one you need: how large it is, j, how many halves it is made of, 2j, or how many positions it can show, 2j + 1.",
    always: "Test your count on the electron: spin ½, 1 half, 2 positions.",
  },
  {
    id: "like-sticks", habit: "picture", name: "Put spins together like sticks",
    thinking: "Lay two sticks end to end and you have the sum of their lengths. Bend them, and you can get any length below that. So a total spin seems to be either the sum alone or anything down to zero.",
    why: [
      "Count the states. Two halves have four: up up, up down, down up and down down. A total of 1 uses only three of them. One is left over, so there must be another total besides the sum. It is 0.",
      "But not everything goes. Spins 2 and 1 have 5 × 3 = 15 states, and the totals 3, 2 and 1 use 7 + 5 + 3 = 15. Nothing is left for a total of 0.",
    ],
    fix: "Go from the sum down to the difference, in whole steps. Then compare the number of states on both sides.",
    always: "From the sum down to the difference in whole steps. Then count the states.",
  },
  {
    id: "equal-shares", habit: "limits", name: "Took it for equal shares",
    thinking: "There are several possible results, and the question does not seem to favor one of them. With a coin or a die that means equal chances.",
    why: [
      "A die has equal chances because its faces are alike. Here the results are not. Tilt a machine by only 1°, and nearly every atom stays in the beam in which it was. The amplitudes decide, and they are seldom equal.",
      "Take three halves with two up and one down. The orders are up up down, up down up and down up up. The last one is down in one of three, and not in one of two.",
    ],
    fix: "Ask for the amplitude of each result, or count the ways that lead to it.",
    always: "Several results are not equal results. Look for the amplitudes.",
  },
  {
    id: "one-way-only", habit: "part", name: "Counted only a part",
    thinking: "You found one way in which it happens, or one kind that arrives, and worked it out well. Nothing in the result tells you that others are missing.",
    why: [
      "Add up all results as a test. Tilt a spin one by 90°. It is in the top beam again with ¼ and in the bottom beam with ¼. For the middle one of the two halves has to flip. If only the first could do it, that would be ¼ too. Then ¼ of the atoms would be missing.",
      "The same with light. To the side an atom with m = 1 sends as many right-handed photons as left-handed ones. A counter without a filter catches both.",
    ],
    fix: "Before you calculate, list every way, every kind and every piece. At the end all chances must make 1.",
    always: "List all ways and all kinds first. Do the chances add up to 1?",
  },
  {
    id: "other-share", habit: "reading", name: "Answered for the other one",
    thinking: "Two answers stand side by side here, such as up and down, along and across, sending and swallowing. What you found is true, but it belongs to the other one.",
    why: [
      "Try the case that needs no thinking. With no tilt at all everything stays as it was. If your answer gives nothing there, it belongs to the one that flips: sin² is 0 at no tilt, and cos² is 1.",
      "Or work out both of them, each with its name. Then you see which is which, and very often the two together make the whole.",
    ],
    fix: "Write the name beside each number, and read the last sentence of the question once more.",
    always: "Name both answers, then choose the one that was asked for.",
  },
  {
    id: "shakes-along-flight", habit: "picture", name: "Let light shake along its flight",
    thinking: "Sound shakes the air to and fro along its way, and a push goes forward. So it seems that light also pushes things in the direction in which it flies.",
    why: [
      "Look at a lamp through two polarizing filters and turn one of them. It gets dark and bright again. If light shook along its flight, turning a filter about that line could change nothing.",
      "In the language of this lesson: about its flight a photon has +1 or −1 and never 0. The missing 0 is just the one that would shake along the flight.",
    ],
    fix: "Draw the flight as an arrow first. Everything that shakes lies at a right angle to it.",
    always: "Light shakes across its flight, never along it.",
  },
  {
    id: "must-be-seen", habit: "everyday", name: "Trusted only what can be seen",
    thinking: "To know how something turns, you look at it. A thing that is too small to see and gone in no time seems out of reach for good.",
    why: [
      "A rocket on New Year's Eve is gone in a second. But from the way its sparks fly you can tell whether it was spinning when it burst.",
      "A state of spin 1 that comes from two spinless pieces sends nothing out at 90°. A state of spin 0 sends as much there as anywhere. One counter at 90° tells the two apart, and nobody has seen either of them.",
    ],
    fix: "Ask what the thing leaves behind: directions, energies, polarizations. Then count.",
    always: "What is gone can still be counted by its pieces.",
  },
];

/** Spins are kept as twice their size, so that every number is whole: 3 is 3/2, 4 is 2. */
const spin = (twice: number): string => (twice % 2 ? (twice === 1 ? "½" : `${twice}/2`) : `${twice / 2}`);
/** With its sign, as for m: "+1", "−½", "0". */
const signed = (twice: number): string => (twice === 0 ? "0" : `${twice < 0 ? "−" : "+"}${spin(Math.abs(twice))}`);
const hand = (h: number): string => (h > 0 ? "right-handed" : "left-handed");
const other = (h: number): string => hand(-h);
const listed = (all: readonly string[]): string => (all.length < 2 ? all.join("") : `${all.slice(0, -1).join(", ")} and ${all[all.length - 1]}`);
const clear = (x: number): number => (Math.abs(x) < 1e-12 ? 0 : x);
/** How many ways there are to pick k out of n. */
const picks = (n: number, k: number): number => { let ways = 1; for (let i = 1; i <= k; i++) ways = (ways * (n - k + i)) / i; return k < 0 || k > n ? 0 : Math.round(ways); };

type Wrong = Made["wrong"][number];
const miss = (value: number, mistake: string, why: string, ...work: string[]): Wrong => ({ value, mistake, why, ...(work.length && { work }) });
const unitOf = (unit: string) => (unit === "" || unit === "%" || unit === "°" ? unit : ` ${unit}`);
/** The same problem, sometimes with a number to type and sometimes with choices. */
function either(r: Random, unit: string, hint: string, made: Omit<Made, "typed">, say?: (x: number) => string): Made {
  if (r.chance(0.6)) return { ...made, typed: { unit, hint } };
  // A counter shows whole numbers, so a wrong choice must not give itself away by a fraction.
  const shown = (x: number) => num(/photon|pair|atom|nuclei/.test(unit) && Math.abs(x) >= 20 ? Math.round(x) : x);
  const text = (value: number | string) => (say ? say(value as number) : `${shown(value as number)}${value === 1 ? unitOf(unit).replace(/s$/, "").replace("nuclei", "nucleus") : unitOf(unit)}`);
  return { ...made, right: { ...made.right, text: text(made.right.value) }, wrong: made.wrong.map((w) => ({ ...w, text: text(w.value) })) };
}
/** A spin as the lessons write it: 1.5 is "3/2". Anything that is no spin stays a plain number. */
const asSpin = (x: number): string => (Math.abs(2 * x - Math.round(2 * x)) < 1e-9 ? spin(Math.round(2 * x)) : num(x));
/** Whole photons and atoms only. */
const whole = (x: number) => Math.abs(x - Math.round(x)) < 1e-6;

/** Angles whose cosines are easy to work with. */
interface Tilt { deg: number; c: number }
const NICE: Tilt[] = [[36.9, 0.8], [53.1, 0.6], [60, 0.5], [66.4, 0.4], [78.5, 0.2], [101.5, -0.2], [113.6, -0.4], [120, -0.5], [126.9, -0.6], [143.1, -0.8]].map(([deg, c]) => ({ deg, c }));
const SQUARES: Tilt[] = [...NICE, ...[[30, Math.sqrt(0.75)], [45, Math.SQRT1_2], [135, -Math.SQRT1_2], [150, -Math.sqrt(0.75)], [90, 0]].map(([deg, c]) => ({ deg, c }))];
const bare = ({ deg, c }: Tilt): boolean => Math.abs(round(c, 2) - c) < 1e-9 && deg !== 90;
/** "60°, where cos θ = 0.5" or "30°, where cos² θ = 0.75". */
const at = (t: Tilt): string => `${num(t.deg)}°, where ${bare(t) || t.deg === 90 ? `cos θ = ${num(t.c)}` : `cos² θ = ${num(t.c * t.c)}`}`;
/** "0.5²" or "(−0.5)²" or "0.75": the square of the cosine, ready for a line of work. */
const square = (t: Tilt): string => num(clear(round(t.c * t.c, 6)));

/**
 * Turns a spin by many tiny tilts and gives its amplitudes for all positions, the highest m first.
 * It knows only what one tiny tilt does, so it is a test for every formula of this lesson.
 */
function tilted(twice: number, downs: number, cosine: number): number[] {
  const steps = 60 + 8 * twice, small = Math.acos(cosine) / steps, link = (k: number) => Math.sqrt(k * (twice - k + 1)) / 2;
  const change = (a: number[]) => a.map((_, k) => (k > 0 ? -link(k) * a[k - 1] : 0) + (k < twice ? link(k + 1) * a[k + 1] : 0));
  let a: number[] = Array.from({ length: twice + 1 }, (_, k) => (k === downs ? 1 : 0));
  const plus = (b: number[], by: number) => a.map((x, k) => x + b[k] * by);
  for (let i = 0; i < steps; i++) {
    const one = change(a), two = change(plus(one, small / 2)), three = change(plus(two, small / 2)), four = change(plus(three, small));
    a = a.map((x, k) => x + (small / 6) * (one[k] + 2 * two[k] + 2 * three[k] + four[k]));
  }
  return a;
}

const alongALine: Idea = {
  id: "along-a-line", name: "Count the turning about one line", concept: true,
  spot: "Light leaves or enters an atom exactly along a line, or two pieces fly apart back to back. You are asked what is allowed, which way something turns, or what is left behind.",
  teach: [
    "Sit on an office chair that turns easily, and hold a spinning bicycle wheel flat in your hands. Turn the wheel over, and you begin to turn yourself. You can hand turning from one thing to another. But the sum of it about the line through the chair stays what it was.",
    "With atoms it is the same account, only that it is paid in whole units of ħ. Before: what the atom has about the line. After: what the atom has left, and what the light takes along. Both sides must be the same number.",
    "Light has a rule of its own. About the line of its flight a photon has +1 or −1, never 0. So look along the flight. If the atom has 0 before and 0 after, no photon fits, and this way is shut.",
    "Stay with one line and one plus. A right-handed photon that flies up has +1 about the upward line. A right-handed one that flies down turns the other way as seen from the same place, so it has −1. Two such photons, back to back, make 0.",
  ],
  see: {
    demo: { plot: "photonangle" },
    guess: "An atom has m = +1 about the upward line and drops to spin zero. The photons that go straight up are right-handed. What about the ones that go straight down, at 180°? Decide first. Then read off 0° and 180°, and do the same for m = 0.",
    saw: "At 0° all of them are right-handed, and at 180° all of them are left-handed. Both bring +1 about the upward line, because the second kind flies the other way. With m = 0 there is nothing at either end: a photon with 0 along its flight does not exist.",
  },
  plan: [
    "Choose the line, usually the one along the flight, and say which way is plus.",
    "Write down what is there before, about this line.",
    "Write down everything after: the atom, and each photon with +1 or −1. A photon that flies against the plus gets the opposite sign of its own.",
    "Make both sides equal. If nothing fits, it does not happen.",
  ],
  say: {
    ask: "Two photons fly apart back to back from something with spin zero. A friend says: one must be right-handed and one left-handed, so that they cancel. Is that so?",
    points: ["The sum about one line must be 0", "The photons fly in opposite directions along this line", "Right-handed and flying the other way counts as −1", "So the two have the same handedness"],
    model: "The turnings do have to cancel, but about one and the same line. The second photon flies the other way. If it is right-handed too, then about the line of the first one it has −1. So +1 and −1 make 0, and both have the same handedness. One of each would make +2 or −2, and that is not allowed.",
  },
  step: "An atom lets go of light",
  before: { lesson: "rotation", what: "angular momentum, and that the total about a line stays the same when nothing twists from outside" },
  make: fromCases({
    1: [
      (r) => {
        const [thing, it] = r.pick([["An atom of strontium", "atom"], ["An atom of helium", "atom"], ["An atom of calcium", "atom"], ["A nucleus", "nucleus"]] as const), m = r.sign(), way = r.sign(), h = m * way, to = way > 0 ? "up" : "down";
        return {
          question: `${thing} is in a state of spin one, with m = ${signed(2 * m)} about the upward line. It drops to a state of spin zero and sends one photon straight ${to}. How does the photon turn?`,
          right: [`It is ${hand(h)}`, `The ${it} has nothing left, so the photon has all of the ${signed(2 * m)} about the upward line. ${way > 0 ? "It flies up, so along its own flight that is the same number." : `It flies down, so along its own flight the sign turns around: ${signed(2 * h)}.`}`],
          wrong: [
            [`It is ${other(h)}`, way > 0 ? `Then it would have ${signed(-2 * m)} about the upward line. The ${it} had ${signed(2 * m)}.` : `That would be right if it flew up. A ${other(h)} photon that flies down has ${signed(-2 * m)} about the upward line.`, way > 0 ? "other-share" : "own-flight"],
            ["Either way, each half of the time", `Then half of the photons would not fit the ${signed(2 * m)} that was there before. The account decides, not chance.`, "equal-shares"],
            ["It does not turn", `Every photon has +1 or −1 along its flight. And the ${signed(2 * m)} of the ${it} has to go somewhere.`, "light-without-spin"],
          ],
          solution: [`Before: ${signed(2 * m)} about the upward line.`, `After: the ${it} has spin zero, so it has 0. The photon must bring ${signed(2 * m)} about the upward line.`, way > 0 ? "It flies up, so its own flight is this very line." : "It flies down. Its own flight points against the line, so along its flight the sign is the opposite.", `Along its flight it has ${signed(2 * h)}, and that is ${hand(h)}.`],
          sense: `Straight ${way > 0 ? "down" : "up"} the same atoms send ${other(h)} photons. About one line both bring the same.`,
          because: `Seen from above, the light must go around the same way as the ${it} did. ${way > 0 ? "For the photon this is also the view against its flight." : "But the photon is then seen from behind, and from behind every turning looks the other way around."}`,
        };
      },
      (r) => {
        const thing = r.pick(["atoms of calcium", "atoms of helium", "atoms of magnesium", "nuclei"]), where = r.pick(["straight up", "straight down"]);
        return {
          question: `Lined-up ${thing} have spin one, with m = 0 along the vertical. Each drops to spin zero and sends out one photon. How much of this light goes exactly ${where}?`,
          right: ["None of it, for neither kind of photon fits", "About the vertical line there is 0 before. Such a photon would bring +1 or −1, and the rest has nothing to balance it."],
          wrong: [
            ["As much as in any other direction, for m = 0 means that nothing turns", "They have spin one, and it is only about the vertical line that they show 0. So they do have a favorite direction.", "zero-means-none"],
            [`As much as from ${thing} with m = +1, but half of it right-handed and half left-handed`, "Neither kind fits. A right-handed photon needs +1 before, a left-handed one −1, and here there is 0.", "equal-shares"],
            ["Most of it, but the photons do not turn", "Photons that do not turn along their flight do not exist. Each has +1 or −1.", "light-without-spin"],
          ],
          solution: ["Look along the vertical line, for this is the flight we ask about.", `Before there is 0 about it, since m = 0. Afterward the ${thing === "nuclei" ? "nucleus" : "atom"} has spin zero, so it has 0 as well.`, "A photon along this line would add +1 or −1. Then the two sides are not equal, so there is no such photon."],
          sense: "All this light goes out to the sides, most of it at 90°.",
          because: "Think of a charge that swings up and down along the vertical. From straight above you look along its swing and see it stand still, so no light comes from it.",
        };
      },
      (r) => {
        const [name, energy, way] = r.pick([["oxygen-16", "6.05", "It makes an electron and a positron out of its energy."], ["calcium-40", "3.35", "It makes an electron and a positron out of its energy."], ["germanium-72", "0.69", "It hands its energy to one of the electrons of its atom, and that one flies out."], ["zirconium-90", "1.76", "It hands the energy to one of its electrons, or makes an electron and a positron."]] as const);
        return {
          question: `The nucleus of ${name} has an excited state of spin zero, ${energy} MeV above its lowest state. The lowest state has spin zero too. Can it get down by sending out one photon?`,
          right: ["No, not in any direction", "About the line of the flight there is 0 before. Afterward the photon alone would have +1 or −1."],
          wrong: [
            ["Yes, evenly in all directions, since spin zero has no favorite one", "It is true that nothing is favored. But in every single direction the photon would bring +1 or −1 out of nothing.", "light-without-spin"],
            ["Yes, half of the photons right-handed and half left-handed", "On average that makes 0. But the count must come out right for each nucleus and each photon, not on average.", "equal-shares"],
          ],
          solution: ["Take any direction and suppose that the photon flies along it.", "Before, the nucleus has 0 about this line, since its spin is zero.", "After, the nucleus has 0 again, and the photon has +1 or −1. The sum is not 0.", "So no direction is possible, and one photon alone cannot do it."],
          sense: `The nucleus has to find another way. ${way}`,
          because: "Two photons, or an electron and a positron, can have turnings that cancel. For a single photon there is no partner to cancel it.",
        };
      },
      () => ({
        question: "An atom of spin one can show +1, 0 or −1 about any line. What can a photon show about the line along which it flies?",
        right: ["+1 or −1, but never 0", "Right-handed is +1 and left-handed is −1. There is no third kind of light."],
        wrong: [["+1, 0 or −1, like any other thing with one unit", "That holds for things that can stand still, such as an atom. Light cannot stand still, and its 0 is missing.", "other-share"], ["Always 0, since it flies straight and does not go around", "It does not go around the line, but it carries spin. Light can make a plate turn that hangs on a thread.", "light-without-spin"]],
        solution: ["Along its flight a photon is right-handed or left-handed. These are its two states, +1 and −1.", "All other light is a mixture of the two. Light that shakes along a line is half of each.", "A state with 0 has never been found, and the rules for light have no place for it."],
        sense: "This missing 0 shuts many jumps in atoms and nuclei.",
        because: "Light shakes at right angles to its flight, and this leaves two directions of shaking. Two directions give two states, not three.",
      }),
      (r) => {
        const h = r.sign(), way = r.sign(), to = way > 0 ? "up" : "down", left = -h * way, thing = r.pick(["nucleus", "atom"]), a = an(thing);
        return {
          question: `${capital(a)} of spin zero sends out one photon straight ${to}. The photon is ${hand(h)}. What does the ${thing} have about the upward line afterward?`,
          right: [signed(2 * left), `The photon took ${signed(-2 * left)} about the upward line, and the sum must stay 0.`],
          wrong: [
            [signed(-2 * left), way > 0 ? "That is what the photon has. The rest must balance it, so it has the opposite." : `You gave the photon ${signed(2 * h)} about the upward line. But it flies down, so about this line it has ${signed(-2 * h)}.`, way > 0 ? "other-share" : "own-flight"],
            ["0, as before", `Then the ${signed(-2 * left)} of the photon would have come out of nothing.`, "light-without-spin"],
            ["+1 or −1, each half of the time", "Before you know the photon, that is so. But here you know it, and then only one of them fits.", "equal-shares"],
          ],
          solution: ["Before there is 0 about every line.", `The photon is ${hand(h)}, so it has ${signed(2 * h)} along its own flight. It flies ${to}, so about the upward line that is ${signed(-2 * left)}.`, `The sum must still be 0. So ${signed(2 * left)} is left behind.`],
          sense: "The kick of a photon is not only straight back. It also sets the rest turning.",
          because: `A photon of the same kind that flies in and is swallowed would undo it, and bring the ${thing} back to 0.`,
        };
      },
      (r) => {
        const [thing, whole_, each, unit] = r.pick([["Positronium with spin zero, an electron and a positron around each other,", 1022, 511, "keV"], ["A neutral pion, a particle of spin zero,", 135, 67.5, "MeV"], ["An eta particle, which has spin zero,", 548, 274, "MeV"], ["A Higgs particle, which has spin zero,", 125, 62.5, "GeV"]] as const);
        return {
          question: `${thing} is at rest and has the energy ${num(whole_)} ${unit}. It ends in two photons. How much energy has each of them?`,
          right: [`${each} ${unit}`, "The two fly apart back to back and must push equally hard, or the pair would have a push that was not there before. Equal push means equal energy."],
          wrong: [
            [`${num(whole_)} ${unit}`, "That is the energy of both together. Each photon has its share of it.", "other-share"],
            ["Any amount, as long as the two add up", "You kept only the account of the energy. There is also the one of the push: the thing was at rest, so the two must push equally hard.", "one-way-only"],
          ],
          solution: ["All the energy goes into the two photons.", "Before, nothing moved, so the pushes of the two must cancel. They fly in opposite directions and push equally hard.", `The push of a photon goes with its energy. So both have the same: ${num(whole_)} / 2 = ${each} ${unit}.`],
          sense: "With three photons it is different. Then many ways to share are possible, for three pushes can cancel in many ways.",
          because: "Turn the whole thing by half a turn, and the two photons change places. Nothing told them apart before, so neither can have more than the other.",
        };
      },
    ],
    2: [
      (r) => {
        const a = r.pick([200, 220, 240, 260, 280, 300, 390, 400, 420, 440, 460, 480, 500]), each = (1022 - a) / 2, half = (511 - a) / 2;
        return {
          question: `Positronium with spin one ends in three photons. One of them has ${a} keV, and the other two share the rest equally. An electron at rest has 511 keV, and so has a positron. How much energy has each of the two?`,
          right: [`${each} keV`, `Both particles vanish, so there are 1,022 keV. After the ${a} keV of the first photon ${1022 - a} are left for two.`],
          wrong: [
            ["341 keV", "That is a third of the whole. It would be right if all three shared equally, and the first one did not.", "equal-shares", ["1,022 / 3 = 341 keV"]],
            [`${1022 - a} keV`, "That is what the two have together. Each has half of it.", "other-share", [`1,022 − ${a} = ${1022 - a} keV`]],
            ...(half > 8 ? [[`${half} keV`, "You counted the energy of one particle only. The electron and the positron both vanish.", "one-way-only", [`(511 − ${a}) / 2 = ${half} keV`]] as [string, string, string, string[]]] : []),
          ],
          solution: ["Electron and positron both vanish, and all their energy goes into the light: 2 × 511 = 1,022 keV.", `The first photon has ${a} keV, so 1,022 − ${a} = ${1022 - a} keV are left.`, `The other two share them equally: ${1022 - a} / 2 = ${each} keV each.`],
          sense: "No photon can have more than 511 keV here. Each one is pushed back by the two others.",
          because: `Add up all three: ${a} + ${each} + ${each} = 1,022 keV, just what vanished.`,
        };
      },
      (r) => {
        const a = r.sign(), b = r.sign(), sum = a - b, from = r.pick(["Two photons fly apart back to back", "A tiny thing vanishes, and two photons fly off in opposite directions", "Two photons leave a point on a vertical line"]);
        return {
          question: `${from}, one straight up and one straight down. ${a === b ? `Both are ${hand(a)}.` : `The upper one is ${hand(a)}, the lower one ${hand(b)}.`} How much do the two have together about the upward line?`,
          right: [signed(2 * sum), `The upper one has ${signed(2 * a)}. The lower one has ${signed(2 * b)} along its own flight, and so ${signed(-2 * b)} about the upward line.`],
          wrong: [
            [signed(2 * (a + b)), "You added what each has along its own flight. The lower one flies the other way, so about the upward line its sign turns around.", "own-flight"],
            [signed(2 * a), "That is the upper one alone. The lower one has a part in it too.", "one-way-only"],
            ...(sum ? [[signed(-2 * sum), "That is the count about the downward line. The question asks about the upward one.", "other-share"] as [string, string, string]] : []),
          ],
          solution: ["One line for both: upward is plus.", `The upper photon flies along it and is ${hand(a)}: ${signed(2 * a)}.`, `The lower one is ${hand(b)}, ${signed(2 * b)} along its own flight. It flies against the line, so it counts as ${signed(-2 * b)}.`, `Together: ${signed(2 * sum)}.`],
          sense: sum ? "So one of each cannot come from a thing with spin zero or one, because these never show 2." : "So two of the same kind can come from a thing with spin zero.",
          because: "Turn your head and look along the lower flight instead. All signs turn around, and the size of the sum is the same.",
        };
      },
      (r) => {
        const from = r.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]), h = r.sign(), way = r.sign(), took = h * way * 2, left = from - took, to = way > 0 ? "up" : "down", thing = r.pick(["nucleus", "atom"]);
        return {
          question: `${capital(an(thing))} has m = ${signed(from)} about the upward line. It sends ${h > 0 ? "a right-handed" : "a left-handed"} photon straight ${to}. What is its m afterward?`,
          right: [signed(left), `The photon takes ${signed(took)} about the upward line along, and ${signed(from)} less ${signed(took)} is ${signed(left)}.`],
          wrong: [
            [signed(from + took), way > 0 ? "That is the m after swallowing such a photon. When it is sent out, it takes its unit away." : "You counted the photon along its own flight. It flies down, so about the upward line its sign turns around.", way > 0 ? "other-share" : "own-flight"],
            [signed(from), "Then the photon would have taken nothing along. But it always has one unit about its flight.", "light-without-spin"],
          ],
          solution: [`Before: ${signed(from)} about the upward line.`, `The photon is ${hand(h)} and flies ${to}, so about the upward line it has ${signed(took)}.`, `What is left, plus ${signed(took)}, must make ${signed(from)}.`, `So m = ${signed(left)} afterward.`],
          sense: "One photon along the line always changes m by exactly one unit, up or down.",
          because: "Run it backward: the photon comes in along the same line and is swallowed. Its unit is added again, and the old m is back.",
        };
      },
      (r) => {
        const [a, b, c] = r.pick([["helium-4", "carbon-12", "oxygen-16"], ["helium-4", "oxygen-16", "neon-20"], ["helium-4", "neon-20", "magnesium-24"], ["helium-4", "magnesium-24", "silicon-28"], ["carbon-12", "oxygen-16", "silicon-28"]] as const);
        return {
          question: `A nucleus of ${a} and one of ${b} fly toward each other along a line. Both have spin zero. For a moment they merge into ${c}. What do you know about its spin?`,
          right: ["About this line it has m = 0, whatever its spin is", "Things that move along a line do not go around it, and the two brought no spin along."],
          wrong: [
            ["Its spin is zero, since the two had none", "Only the count about this one line is 0. They may have passed a little beside each other, and then the merged nucleus turns about a level line.", "zero-means-none"],
            ["Every m is equally likely, since nobody lined it up", "The line of the beam did line it up. Any other m than 0 would have come from nowhere.", "equal-shares"],
            ["Nothing at all, since it falls apart at once", "It lives very briefly, that is true. But the account about the line holds in every moment.", "must-be-seen"],
          ],
          solution: ["Before: no spin on either side, and motion along the line. Motion along a line does not go around it.", "So about this line there is 0.", `The same must be true of the ${c}: m = 0 about this line.`, "How large its spin is stays open. A spin of 1, 2 or 3 can also show 0 about a line."],
          sense: "This is how one gets lined-up nuclei for nothing: by letting two spinless ones meet on a line.",
          because: "The whole setup looks the same when you turn it about the line of the beam. A state with another m would change its phase in such a turn.",
        };
      },
      (r) => {
        const N = r.pick([300, 500, 800, 1200]), m = r.sign(), thing = r.pick(["strontium", "calcium", "helium"]);
        return {
          question: `Atoms of ${thing} with m = ${signed(2 * m)} along the vertical send ${N} ${hand(m)} photons an hour into a counter straight above them. You prepare the same number of atoms with m = ${signed(-2 * m)}. What does the counter get now?`,
          right: [`${N} ${other(m)} photons an hour`, "It is the mirror image of the first case. The turning goes the other way, up is still up, and electric forces do not notice the difference."],
          wrong: [
            [`${N} ${hand(m)} photons an hour`, `A ${hand(m)} photon that goes up brings ${signed(2 * m)}. These atoms have ${signed(-2 * m)} to give.`, "light-without-spin"],
            [`${N / 2} photons of each kind an hour`, `Each photon that goes up must bring exactly ${signed(-2 * m)}, so all are of one kind.`, "equal-shares"],
          ],
          solution: ["Stand a mirror upright beside the first atoms. In the mirror up is still up, but everything turns the other way.", `So m = ${signed(2 * m)} becomes m = ${signed(-2 * m)}, and ${hand(m)} light becomes ${other(m)}.`, "Electric forces work in the mirror just as they do here, so it happens equally often.", `That makes ${N} ${other(m)} photons an hour.`],
          sense: `The count agrees too: a ${other(m)} photon that flies up has ${signed(-2 * m)}, and that is what the atom had.`,
          because: "Turn the first setup upside down. The atoms now have the other m, and the light that went down before goes up. Up and down got equal numbers.",
        };
      },
      (r) => {
        const [thing, each] = r.pick([["Positronium with spin zero, an electron and a positron around each other", "511 keV"], ["A neutral pion, a particle of spin zero", "67.5 MeV"], ["An eta particle, which has spin zero", "274 MeV"], ["A Higgs particle, which has spin zero", "62.6 GeV"]] as const), h = r.sign();
        return {
          question: `${thing}, ends in two photons of ${each} each. They fly apart back to back. One of them is found to be ${hand(h)}. What is the other one?`,
          right: [`${capital(hand(h))} too`, "About one line the two must make 0. They fly in opposite directions, so for that both have the same handedness."],
          wrong: [
            [`${capital(other(h))}, so that the two cancel`, "They must cancel about one and the same line. The second photon flies the other way, and there the opposite handedness would make 2 instead of 0.", "own-flight"],
            ["Either one, each half of the time", "Before the first one is measured, both pairs are possible. Once you know the first, the count about the line leaves only one.", "equal-shares"],
          ],
          solution: ["Before there is spin zero, so 0 about every line.", `Take the flight of the first photon as the line. It is ${hand(h)}: ${signed(2 * h)}.`, `The other one must have ${signed(-2 * h)} about this line.`, `It flies the other way, so along its own flight that is ${signed(2 * h)}: ${hand(h)}.`],
          sense: "Two screws with the same thread, driven apart from the middle, turn opposite ways as seen from one side.",
          because: "Turn the whole thing upside down. The two photons change places and keep their handedness. For a thing without any direction it must look the same as before, and it does.",
        };
      },
      (r) => {
        const h = r.sign(), way = r.sign(), m = h * way, from = way > 0 ? "from below, so it flies up" : "from above, so it flies down", thing = r.pick(["An atom of helium", "An atom of calcium", "An atom of strontium", "An atom of argon"]);
        return {
          question: `${thing} has spin zero. It swallows one ${hand(h)} photon that comes ${from}. What is the m of the atom about the upward line now?`,
          right: [signed(2 * m), `The atom had 0, and the photon brought ${signed(2 * m)} about this line.`],
          wrong: [
            [signed(-2 * m), way > 0 ? "That is what would be left after sending out such a photon. Here it is swallowed, so its unit is added." : `Along its own flight it has ${signed(2 * h)}. But it flies against the upward line, so about this line it has ${signed(2 * m)}.`, way > 0 ? "other-share" : "own-flight"],
            ["0, since light only brings energy", "Light also brings one unit of turning, always. The atom must take it over.", "light-without-spin"],
          ],
          solution: ["Before: the atom has 0.", `The photon is ${hand(h)}, ${signed(2 * h)} along its flight. It flies ${way > 0 ? "up, along the line" : "down, against the line"}, so it brings ${signed(2 * m)}.`, `Afterward there is only the atom, and it must have it all: m = ${signed(2 * m)}.`],
          sense: "In the laboratory this is the way to line up atoms: shine light of one handedness on them.",
          because: "Let the atom send the photon back out along the same line, and all is as before. So swallowing adds just what sending takes away.",
        };
      },
    ],
    3: [
      (r) => {
        const [thing, pieces] = r.pick([["A rho particle has spin one. It breaks up into two pions", "pions"], ["A phi particle has spin one. It breaks up into two kaons", "kaons"], ["An excited neon nucleus of spin one breaks up into helium and oxygen", "nuclei"]] as const), m = r.pick([1, -1, 0]);
        const none = "None of them", most = `More than in any other direction`, same = "As many as in any other direction";
        return {
          question: `${thing}, and these have no spin at all. It was lined up with m = ${signed(2 * m)} about the vertical. How many of the ${pieces} fly off exactly up and down?`,
          right: m ? [none, `Pieces without spin that move along the line have 0 about it. The ${signed(2 * m)} would be lost.`] : [most, "About the vertical there is 0 before, and pieces that move along it have 0 as well. The amplitude is cos θ, and it is largest there."],
          wrong: m
            ? [[most, "That is so for the light of an atom with this m. A photon can bring the unit along as its own spin, and these pieces have none.", "other-share"], [same, "It was lined up, so it has a favorite direction. And along this line the account does not come out.", "equal-shares"]]
            : [[none, "That is so for light, since a photon can never have 0 along its flight. Pieces without spin always have 0 along theirs.", "other-share"], [same, "It has spin one, and only about the vertical it shows 0. A thing with spin zero would send its pieces evenly.", "zero-means-none"]],
          solution: ["Take the vertical as the line.", `Before: m = ${signed(2 * m)}.`, `After: the ${pieces} have no spin, and things that move along the line do not go around it. So they have 0 about it.`, m ? "0 is not what was there before, so this direction is shut." : "The two sides agree. This direction is open, and the amplitude cos θ is even largest there."],
          sense: m ? "They fly off mostly to the sides. Going around the vertical, a pair at 90° can carry the unit." : "At 90° none come out, since cos 90° is 0.",
          because: m ? "Think of a flywheel on an upright axle that bursts. Its pieces fly off to the sides, not along the axle." : "Tilt your axis to 90°. There this state is half +1 and half −1, with nothing at 0, so along such a line no spinless pieces can come out. What is missing at the side is found near the axis.",
        };
      },
      (r) => {
        const start = r.pick(["In 2012 a new particle was found at CERN. It sometimes ends in two photons", "Suppose a new particle turns up at a large machine, and it sometimes ends in two photons", "In a flash of a trillionth of a second a new particle comes and goes. Two photons are all that it leaves"]);
        return {
          question: `${start}. Which spin can you rule out at once?`,
          right: ["Spin one", "A state of spin one can never go to two photons, just like positronium with spin one."],
          wrong: [
            ["Spin zero, because two photons always bring spin along", "Each brings one unit, but they fly apart. Two of the same handedness have 0 together about their line.", "own-flight"],
            ["None, because nobody can look at the particle itself", "Nobody has to. What comes out must fit the account, and that leaves only some spins.", "must-be-seen"],
          ],
          solution: ["Look along the line of the two photons. Together they have 0, +2 or −2 about it, never +1 or −1.", "So a thing of spin one could only do it from its state with m = 0.", "But in a half turn about a level line this state changes its sign, and a pair of photons does not. So its amplitude is 0.", "Spin one is out. For spin zero nothing speaks against it."],
          sense: "Physicists used just this argument for the Higgs particle. Its spin was later found to be zero.",
          because: "Positronium shows it in the laboratory: with spin zero it ends in two photons, and with spin one it lives a thousand times longer, because it needs three.",
        };
      },
      (r) => {
        const a = 10 * r.int(28, 50), b = 10 * r.int(28, 50), c = 2 * 511 - a - b;
        if (c > 505 || Math.abs(c - 340.7) < 25 || a === b) return shutCase();
        const who = r.pick(PEOPLE);
        return {
          question: `Positronium with spin one ends in three photons. ${who} measures two of them, ${a} keV and ${b} keV. An electron at rest has 511 keV, and so has a positron. What energy has the third photon?`,
          right: [`${c} keV`, `The two particles had 2 × 511 = 1,022 keV together, and ${a + b === 1000 ? "1,000" : num(a + b)} keV are already found.`],
          wrong: [
            ["341 keV", "That is a third of the whole, right only when all three share equally. Here two are known, and they took other shares.", "equal-shares", ["1,022 / 3 = 341 keV"]],
            ["511 keV", "Each photon has 511 keV when there are only two of them, as from positronium with spin zero.", "other-share", ["1,022 / 2 = 511 keV"]],
            ...(Math.abs(a + b - 511 - c) > 40 && Math.abs(a + b - 511 - 511) > 40 && Math.abs(a + b - 511 - 341) > 40 ? [[`${a + b - 511} keV`, "You counted the energy of one of the two particles only. Both vanish.", "one-way-only", [`${num(a + b)} − 511 = ${a + b - 511} keV`]] as [string, string, string, string[]]] : []),
          ],
          solution: ["Electron and positron vanish, and all their energy goes into the light.", "That is 2 × 511 = 1,022 keV.", `Two photons have ${a} + ${b} = ${num(a + b)} keV.`, `The third has 1,022 − ${num(a + b)} = ${c} keV.`],
          sense: "No photon of the three can have more than 511 keV. The other two must balance its push, and for that they need at least as much energy together.",
          because: `Check it by adding all three: ${a} + ${b} + ${c} = 1,022 keV, which is just what vanished.`,
        };
      },
      (r) => {
        const h = r.sign(), way = r.sign(), next = -h * way, to = way > 0 ? "up, like the first" : "down, opposite to the first";
        return {
          question: `A nucleus of spin zero sends out a photon straight up and is then in a state of spin one. A moment later it sends out a second photon and has spin zero again. The first photon was ${hand(h)}. The second one happens to fly straight ${to}. How does it turn?`,
          right: [`It is ${hand(next)}`, `The first took ${signed(2 * h)}, so ${signed(-2 * h)} was left. The second must bring just that about the upward line.`],
          wrong: [
            [`It is ${other(next)}`, way > 0 ? `Then the two would have ${signed(4 * h)} together, and the nucleus started with 0.` : `About the upward line that would be ${signed(2 * h)}. It flies down, so its sign turns around.`, way > 0 ? "light-without-spin" : "own-flight"],
            ["Either way, each half of the time", "The first photon has settled it. What it took is missing in the nucleus.", "equal-shares"],
            ["Along this line there can be no second photon", "That would be so if the nucleus had 0 about the line. But the first photon has left it with one unit.", "zero-means-none"],
          ],
          solution: ["Before the first flash there is 0 about the upward line.", `The first photon flies up and takes ${signed(2 * h)}. The nucleus is left with ${signed(-2 * h)}.`, `At the end the nucleus has 0 again, so the second photon must carry ${signed(-2 * h)} about the upward line.`, `It flies ${way > 0 ? "up, so that is also what it has along its flight" : `down, so along its own flight it is ${signed(2 * next)}`}: ${hand(next)}.`],
          sense: "Two flashes in a row are linked, though a moment lies between them.",
          because: "All in all a thing with spin zero has turned into another with spin zero. So the two photons together must have 0 about the line, whatever happened in between.",
        };
      },
      (r) => {
        const thing = r.pick(["atom", "nucleus"]), h = r.sign();
        return {
          question: `${capital(an(thing))} of spin one has m = 0 along the vertical. This time it drops to a lower state that has spin one as well. Can a photon go straight up?`,
          right: [`Yes, if the ${thing} keeps the opposite unit`, `A right-handed photon takes +1 and leaves m = −1, a left-handed one takes −1 and leaves m = +1. Both make 0 together.`],
          wrong: [
            [`No, with m = 0 no light ever goes straight up`, "That is so when the lower state has spin zero, for then nothing can balance the photon. Here the lower state can.", "one-way-only"],
            ["Yes, a photon with 0 along its flight", "There is no such photon. It has +1 or −1, and something else must balance it.", "light-without-spin"],
          ],
          solution: ["Before: 0 about the vertical.", "After: a photon that flies up has +1 or −1.", `The lower state has spin one, so it can have m = −1 or m = +1 and make the sum 0 again.`, h > 0 ? "So both kinds of light can go straight up." : "So the way is open, for right-handed and for left-handed light."],
          sense: "The rule is about the sum. That nothing goes up from m = 0 was true only because nothing was left to balance it.",
          because: `If you know the m of the ${thing} afterward, you know the handedness of the photon, and the other way around. Each such pair adds up to the 0 of the start.`,
        };
      },
      (r) => {
        const h = r.sign();
        return {
          question: `Hydrogen can be lifted from its lowest state to the next one by swallowing two photons at once. In both states the electron does not go around the nucleus, and its own spin stays as it is. Two laser beams come from opposite sides, one flying up and one flying down. The atom takes one photon from each. The one that flies up is ${hand(h)}. What must the other be?`,
          right: [`${capital(hand(h))} as well`, "Together the two must bring 0 about the line of the beams, and they fly opposite ways."],
          wrong: [
            [other(h).replace(/^./, (c) => c.toUpperCase()), `It flies down, so ${other(h)} counts as ${signed(2 * h)} about the upward line. Then the two would bring ${signed(4 * h)}.`, "own-flight"],
            ["Either one, since only the energy counts", "The atom has 0 before and after. So the two photons together must not bring any turning.", "light-without-spin"],
          ],
          solution: ["Before and after, the motion of the electron has 0 about every line, and its own spin does not change.", "So the two photons must bring 0 together.", `The one that flies up is ${hand(h)}: ${signed(2 * h)}. So the other must bring ${signed(-2 * h)} about the upward line.`, `It flies down, so along its own flight that is ${signed(2 * h)}: ${hand(h)}.`],
          sense: "This jump has been measured to about 15 digits. With beams from two sides the motion of the atoms cancels out.",
          because: "It is the decay of a spinless thing into two photons, run backward. There too both photons have the same handedness.",
        };
      },
      () => shutCase(),
    ],
  }),
};

function shutCase() {
  return {
    question: "Positronium with spin one and m = 0 about a line could send two right-handed photons back to back along this line, for the count is 0 before and after. Yet it never does. Why not?",
    right: ["In a half turn about a level line the atom's state changes its sign, and the pair of photons does not", "What comes out must change in the same way as what was there. Only an amplitude of zero does both."] as [string, string],
    wrong: [
      ["The two right-handed photons have +2 about the line", "One of them flies the other way. So they have +1 and −1 about the line, and that makes 0.", "own-flight"],
      ["With m = 0 the atom has no spin that it could give away", "It has spin one. Only about this one line it shows 0.", "zero-means-none"],
      ["Light carries no turning, so nothing could take away the spin of the atom", "Each photon has one unit, +1 or −1 along its flight. About this line the two make 0 together, and that would fit.", "light-without-spin"],
    ] as [string, string, string][],
    solution: ["The count about the line allows it: 0 before, and +1 − 1 = 0 after.", "Now give everything a half turn about a level line. The two photons change places and stay right-handed. They are alike, so the pair is the same as before.", "The state of spin one with m = 0 has the amplitude cos θ to be itself after a tilt by θ. For 180° that is −1, so it changes its sign.", "What comes out would have to stay the same and also change its sign. Only zero does that."],
    sense: "So it needs three photons, and lives over a thousand times longer than positronium with spin zero.",
    because: "For spin zero nothing changes in any turn, and there the two photons are allowed. The experiments show just this difference.",
  };
}

/**
 * The same light from a little charge that swings (m = 0) or runs in a circle (m = 1 or −1): you get as much as you see of its motion.
 * No amplitudes for spin one in it. Without `h` both kinds of light together. Straight up from m = 1 it is 1.
 */
function glow(m: number, c: number, h?: number): number {
  const along = m ? c / Math.SQRT2 : -Math.sqrt(1 - c * c), across = m / Math.SQRT2;
  return h === undefined ? along * along + across * across : ((along + h * across) / Math.SQRT2) ** 2;
}
/** Lined-up atoms: which ones, and a sentence about them. */
const GLOWING = ["strontium", "calcium", "helium", "magnesium", "mercury", "barium", "zinc", "cadmium"] as const;

const lightPattern: Idea = {
  id: "light-pattern", name: "Where a lined-up atom sends its light",
  spot: "Atoms of spin one with a known m drop to spin zero, and you are asked how much light goes in some direction, how much of it is right-handed, or which m the atoms had.",
  teach: [
    "Hold a hoop in front of you. Face on it is a full circle, and from the edge it is only a line. An atom with m = 1 sends light as a charge does that runs around such a hoop. Face on you see the whole motion, two directions of shaking. From the edge you see one of the two. So to the side goes half as much light as along the axis.",
    "An atom with m = 0 is like a charge that swings along a rod. Look along the rod, and you see no motion and get no light. From the side you see all of it. That is sin² θ.",
    "Now with amplitudes. For m = +1 the amplitude for right-handed light at the angle θ is (1 + cos θ)/2, and for left-handed light (1 − cos θ)/2. At 60° these are 0.75 and 0.25, and the counts are 0.5625 and 0.0625, together 0.625.",
    "Never add the two before you square. A filter can tell right from left, so they are two different ends. Added first, they would always make 1, the same light everywhere, and the counters say otherwise.",
  ],
  see: {
    demo: { plot: "photonangle" },
    guess: "Atoms with m = +1. Straight up all the light is right-handed, and to the side it is half and half. Guess how many of the photons at 60° are left-handed: about a third, a quarter, or fewer. Then set the angle to 60 and read it off.",
    saw: "Right-handed 0.56, left-handed 0.06, together 0.625. So only one in ten is left-handed, though 60° is two thirds of the way to the side. The amplitudes there are 3 to 1, and squares make 9 to 1 of it.",
  },
  plan: [
    "Which m does the atom have? For m = 0 use sin² θ, for m = +1 or −1 use (1 + cos² θ)/2.",
    "Is only one handedness asked? Then take its amplitude, (1 + cos θ)/2 or (1 − cos θ)/2, and square it. For m = −1 the two change places.",
    "Atoms with different m do not interfere. Add their counts, each with its share.",
    "Compare with a place that you know: 1 straight up for m = ±1, and 1 to the side for m = 0.",
  ],
  say: {
    ask: "Why does an atom with m = 1 send twice as much light along its axis as to the side?",
    points: ["Along the axis all light has one handedness, with the full amplitude", "To the side both amplitudes are one half", "Squared they are one quarter each, together one half", "Or: a circle seen from its edge shows only one of its two directions of motion"],
    model: "Along the axis the photon takes the whole unit, and its amplitude is the full one. To the side the atom looks half right-handed and half left-handed, so each kind has half the amplitude. I square each, a quarter and a quarter, and add, because the two kinds can be told apart. That makes one half. It also fits a charge on a circle: from the edge I see only half of its motion.",
  },
  step: "From amplitudes to a count",
  before: { lesson: "spin-one", what: "the amplitudes of a spin one seen by a tilted machine" },
  make: (r, level): Made | null => {
    const atom = r.pick(GLOWING), N = r.pick([200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 1600, 2000, 2400, 3000, 4000, 5000, 8000, 10000]);
    if (level === 1) {
      const t = r.pick(SQUARES), c2 = t.c * t.c, middle = r.chance(0.4), m = r.sign();
      if (middle) {
        const v = N * (1 - c2);
        if (t.deg === 90 || !whole(v)) return null;
        return either(r, "photons", "For m = 0 the count goes as sin² θ, and sin² θ is 1 − cos² θ.", {
          question: `Lined-up atoms of ${atom} have spin one and m = 0 along the vertical. They drop to spin zero and send out light. A counter exactly to the side, at 90°, gets ${num(N)} photons a minute. How many does the same counter get at ${at(t)}?`,
          right: { value: v, why: `The count goes as sin² θ = 1 − ${square(t)} = ${num(1 - c2)}, and at 90° sin² θ is 1. So ${num(N)} × ${num(1 - c2)} = ${num(v)}.` },
          wrong: [
            miss(N * c2, "other-share", "You took cos² θ. That would give the most light along the axis, and with m = 0 there is none.", `${num(N)} × ${square(t)} = ${num(N * c2)}`),
            miss(N * Math.sqrt(1 - c2), "amplitude-not-chance", "That is with sin θ, as the amplitude goes. The counter shows the square.", `${num(N)} × ${num(Math.sqrt(1 - c2), 4)} = ${num(N * Math.sqrt(1 - c2), 4)}`),
            miss((N * (1 + c2)) / 2, "other-share", "That is the pattern for m = +1 or −1. These atoms have m = 0.", `${num(N)} × (1 + ${square(t)})/2 = ${num((N * (1 + c2)) / 2)}`),
            miss(N * (1 - Math.abs(90 - t.deg) / 90), "evenly-with-angle", "You let the light fade evenly with the angle. It follows the square of the sine.", `${num(Math.abs(90 - t.deg))}° from the side is ${num(Math.abs(90 - t.deg) / 90)} of the way to the axis`),
          ],
          solution: ["Atoms with m = 0 send light as a charge does that swings along the vertical: the count goes as sin² θ.", `sin² θ = 1 − cos² θ = 1 − ${square(t)} = ${num(1 - c2)}.`, `At 90° sin² θ is 1, and there ${num(N)} photons arrive. So here it is ${num(N)} × ${num(1 - c2)} = ${num(v)}.`],
          sense: "Less than at the side, and close to the axis nothing would be left.",
          proof: () => (N * glow(0, t.c)) / glow(0, 0),
        });
      }
      const fold = Math.min(t.deg, 180 - t.deg), line = 1 - fold / 180, back = r.chance(0.3), share = (1 + c2) / 2, v = back ? N / share : N * share;
      if (!whole(v) || (t.deg === 90 && r.chance(0.7))) return null;
      const place = t.deg === 90 ? "90°, exactly to the side" : at(t);
      return either(r, "photons", "The count goes as (1 + cos² θ)/2. Straight up that is 1.", {
        question: `Lined-up atoms of ${atom} have spin one and m = ${m > 0 ? "+1" : "−1"} along the vertical. They drop to spin zero and send out light. ${back ? `A counter at ${place}, gets ${num(N)} photons a minute. How many does the same counter get straight above?` : `Straight above them a counter gets ${num(N)} photons a minute. How many does the same counter get at ${place}?`} Both kinds of light count.`,
        right: { value: v, why: `The count goes as (1 + cos² θ)/2 = (1 + ${square(t)})/2 = ${num(share, 4)}, and straight up it is 1. So ${num(N)} ${back ? "/" : "×"} ${num(share, 4)} = ${num(v)}.` },
        wrong: [
          miss(back ? N * share : N * c2, back ? "other-share" : "one-way-only", back ? "You went the other way. More light goes along the axis than in any other direction." : "cos² θ alone would leave nothing at the side. The 1 in 1 + cos² θ is there too: the shaking that you see from everywhere.", back ? `${num(N)} × ${num(share, 4)} = ${num(N * share)}` : `${num(N)} × ${square(t)} = ${num(N * c2)}`),
          miss(back ? N / c2 : N * (1 - c2), back ? "one-way-only" : "other-share", back ? "cos² θ alone would leave nothing at the side. The 1 in 1 + cos² θ is there too: the shaking that you see from everywhere." : "That is sin² θ, the pattern for m = 0.", back ? `${num(N)} / ${square(t)} = ${num(N / c2)}` : `${num(N)} × (1 − ${square(t)}) = ${num(N * (1 - c2))}`),
          miss(N, "wrong-order", "If you add the amplitudes for right-handed and left-handed light first, they always make 1. But the two kinds can be told apart, so square each one by itself.", `(1 ${plus(clear(t.c))})/2 + (1 ${plus(clear(-t.c))})/2 = 1`),
          miss(back ? N / line : N * line, "evenly-with-angle", "You went evenly from 1 along the axis to one half at the side. The curve is bent: it goes with the square of the cosine.", `${num(fold)}° of 90° leaves 1 − ${num(fold)}/180 = ${num(line)}`),
        ].filter((w) => Number.isFinite(w.value as number)),
        solution: [`From m = ${m > 0 ? "+1" : "−1"} the count goes as (1 + cos² θ)/2. This is the sum of right-handed and left-handed light.`, `Straight up cos² θ = 1, and the count is 1.`, `At this angle it is (1 + ${square(t)})/2 = ${num(share, 4)}.`, back ? `So straight above it is ${num(N)} / ${num(share, 4)} = ${num(v)}.` : `So ${num(N)} × ${num(share, 4)} = ${num(v)}.`],
        sense: "It is never less than half of what goes along the axis.",
        proof: () => (back ? N / glow(1, t.c) : N * glow(1, t.c)),
      });
    }
    if (level === 2) {
      const which = r.int(0, 2);
      if (which === 0) {
        const t = r.pick(NICE), m = r.sign(), h = r.sign(), a = (1 + m * h * t.c) / 2, b = 1 - a, v = N * a * a;
        if (!whole(v) || v < 1) return null;
        const sign = m * h > 0 ? "+" : "−", kind = hand(h);
        return either(r, "photons", `The amplitude for ${kind} light from m = ${m > 0 ? "+1" : "−1"} is (1 ${sign} cos θ)/2. Square it.`, {
          question: `Atoms of ${atom} with spin one and m = ${m > 0 ? "+1" : "−1"} along the vertical drop to spin zero. Straight up ${num(N)} photons a minute arrive in a counter, all ${hand(m)}. Now the counter stands at ${at(t)}, and in front of it is a filter that lets only ${kind} light through. How many photons a minute does it get?`,
          right: { value: v, why: `The amplitude is (1 ${sign} cos θ)/2 = ${num(a)} of the one straight up. Squared that is ${num(a * a, 4)}, and ${num(N)} × ${num(a * a, 4)} = ${num(v)}.` },
          wrong: [
            miss(N * a, "amplitude-not-chance", `${num(a)} is the amplitude. The number of photons goes with its square.`, `${num(N)} × ${num(a)} = ${num(N * a)}`),
            miss(N * b * b, "other-share", `That is the ${other(h)} light at this angle. The filter stops it.`, `${num(b)}² = ${num(b * b, 4)}`, `${num(N)} × ${num(b * b, 4)} = ${num(N * b * b)}`),
            miss((N * (1 + t.c * t.c)) / 2, "one-way-only", "You did not count the filter. That is right-handed and left-handed light together.", `${num(N)} × (1 + ${square(t)})/2 = ${num((N * (1 + t.c * t.c)) / 2)}`),
            miss((N * (1 + t.c * t.c)) / 4, "equal-shares", "You took half of all the light. The two kinds are equal only exactly at the side.", `${num((N * (1 + t.c * t.c)) / 2)} / 2 = ${num((N * (1 + t.c * t.c)) / 4)}`),
          ],
          solution: [`Tilt the axis along the flight. Seen from there the atom is partly +1 and partly −1, and ${kind} light comes from the ${h > 0 ? "+1" : "−1"} part.`, `For m = ${m > 0 ? "+1" : "−1"} the amplitude of that part is (1 ${sign} cos θ)/2 = ${num(a)}.`, `Squared: ${num(a)}² = ${num(a * a, 4)}.`, `Straight up it was 1, with ${num(N)} photons. So here ${num(N)} × ${num(a * a, 4)} = ${num(v)}.`],
          sense: `The other kind has the amplitude ${num(b)}. The two always add up to 1, and the counts do not.`,
          proof: () => N * glow(m, t.c, h),
        });
      }
      if (which === 1) {
        const t = r.pick(NICE), m = r.sign(), h = r.sign(), a = (1 + m * h * t.c) / 2, b = 1 - a, v = (100 * a * a) / (a * a + b * b), who = r.pick(PEOPLE);
        return either(r, "%", `Work out both counts, ((1 + cos θ)/2)² and ((1 − cos θ)/2)². Which share is ${hand(h)}?`, {
          question: `${who} looks at lined-up atoms of ${atom} with m = ${m > 0 ? "+1" : "−1"} along the vertical, which drop from spin one to spin zero. What percent of the photons that fly off at ${at(t)}, are ${hand(h)}?`,
          right: { value: v, why: `The amplitudes are ${num(a)} for ${hand(h)} and ${num(b)} for ${other(h)}. The squares are ${num(a * a, 4)} and ${num(b * b, 4)}, so the share is ${num(a * a, 4)} / ${num(a * a + b * b, 4)}, or ${num(v)}%.` },
          wrong: [
            miss(100 * a, "amplitude-not-chance", "You compared the amplitudes. Photons are counted by the squares.", `${num(a)} / (${num(a)} + ${num(b)}) = ${num(a)}`),
            miss(100 - v, "other-share", `That is the share of the ${other(h)} light.`, `${num(b * b, 4)} / ${num(a * a + b * b, 4)} = ${num(1 - v / 100)}`),
            miss(100 * a * a, "one-way-only", "You compared with the light that goes straight up. The question is about all photons at this angle.", `${num(a)}² = ${num(a * a, 4)}`),
            miss(50, "equal-shares", "The two kinds are equal only exactly at the side, at 90°."),
          ],
          solution: [`For m = ${m > 0 ? "+1" : "−1"} the amplitude for ${hand(h)} light is (1 ${m * h > 0 ? "+" : "−"} cos θ)/2 = ${num(a)}, and for ${other(h)} light it is ${num(b)}.`, `Counts: ${num(a)}² = ${num(a * a, 4)} and ${num(b)}² = ${num(b * b, 4)}.`, `Together ${num(a * a + b * b, 4)}.`, `The share is ${num(a * a, 4)} / ${num(a * a + b * b, 4)} = ${num(v / 100)}, which is ${num(v)}%.`],
          sense: "Along the axis it is all or nothing, and at the side half. In between the squares make the stronger kind even stronger.",
          proof: () => (100 * glow(m, t.c, h)) / glow(m, t.c),
        });
      }
      const t = r.pick(SQUARES), c2 = t.c * t.c, zero = r.pick([20, 25, 30, 40, 50, 60, 70, 75, 80]), one = 100 - zero, m = r.sign(), share = (one * (1 + c2)) / 200 + (zero * (1 - c2)) / 100, v = N * share;
      if (t.deg === 90 || !whole(v)) return null;
      return either(r, "photons", "Atoms with different m do not interfere. Work out each group by itself and add the counts.", {
        question: `In a cloud of ${atom} atoms with spin one, ${one}% have m = ${m > 0 ? "+1" : "−1"} along the vertical and ${zero}% have m = 0. All drop to spin zero. If every atom had m = ${m > 0 ? "+1" : "−1"}, a counter straight above would get ${num(N)} photons a minute. How many does it get from this cloud at ${at(t)}?`,
        right: { value: v, why: `Each group for itself: ${num(one / 100)} × ${num((1 + c2) / 2, 4)} + ${num(zero / 100)} × ${num(1 - c2, 4)} = ${num(share, 4)}, and ${num(N)} × ${num(share, 4)} = ${num(v)}.` },
        wrong: [
          miss((N * one * (1 + c2)) / 200, "one-way-only", "You counted only the first group. The atoms with m = 0 send light too, mostly to the sides.", `${num(N)} × ${num(one / 100)} × ${num((1 + c2) / 2, 4)} = ${num((N * one * (1 + c2)) / 200)}`),
          miss((N * (1 + c2)) / 2, "one-way-only", `You took all atoms as having m = ${m > 0 ? "+1" : "−1"}.`, `${num(N)} × ${num((1 + c2) / 2, 4)} = ${num((N * (1 + c2)) / 2)}`),
          miss(N * ((one * (1 - c2)) / 100 + (zero * (1 + c2)) / 200), "other-share", "You gave each group the pattern of the other one.", `${num(one / 100)} × ${num(1 - c2, 4)} + ${num(zero / 100)} × ${num((1 + c2) / 2, 4)}`),
          miss((2 * N) / 3, "equal-shares", "That is what a gas sends in every direction, with a third of the atoms for each m. This cloud has other shares.", `${num(N)} × 2/3 = ${num((2 * N) / 3)}`),
        ],
        solution: [`Atoms with m = ${m > 0 ? "+1" : "−1"} give (1 + cos² θ)/2 = ${num((1 + c2) / 2, 4)}. Atoms with m = 0 give sin² θ = ${num(1 - c2, 4)}.`, `With their shares: ${num(one / 100)} × ${num((1 + c2) / 2, 4)} = ${num((one * (1 + c2)) / 200, 4)}, and ${num(zero / 100)} × ${num(1 - c2, 4)} = ${num((zero * (1 - c2)) / 100, 4)}.`, `They are different atoms, so the counts add: ${num(share, 4)}.`, `${num(N)} × ${num(share, 4)} = ${num(v)} photons.`],
        sense: "Each atom gives something between 0 and 1 of the full number, so the sum must lie there too.",
        proof: () => N * ((one / 100) * glow(m, t.c) + (zero / 100) * glow(0, t.c)),
      });
    }
    if (r.chance(0.5)) {
      // From three counts back to the shares of the three kinds of atoms.
      const up = 5 * r.int(2, 16), down = 5 * r.int(0, 10), zero = 100 - up - down;
      if (zero < 5 || zero > 85 || up === down) return null;
      const n = N / 100, R = n * up, L = n * down, side = (R + L) / 2 + n * zero;
      if (![R, L, side].every(whole)) return null;
      const want = r.pick(["0", "+1"] as const), v = want === "0" ? zero : up;
      return either(r, "%", "What do the atoms with m = +1 and −1 send to the side? Only the rest comes from m = 0.", {
        question: `A cloud of ${atom} atoms with spin one is lined up along the vertical, but not perfectly. The atoms drop to spin zero. A counter straight above gets ${num(R)} right-handed and ${L ? num(L) : "no"} left-handed photons a minute. The same counter exactly to the side gets ${num(side)} photons a minute of both kinds together. What percent of the atoms have m = ${want}?`,
        right: { value: v, why: `The ${num(R + L)} from above belong to m = +1 and −1, and these give ${num((R + L) / 2)} at the side. So ${num(side)} − ${num((R + L) / 2)} = ${num(n * zero)} come from m = 0, and ${num(want === "0" ? n * zero : R)} of ${num(N)} is ${v}%.` },
        wrong: want === "0" ? [
          miss((100 * side) / (R + L + side), "one-way-only", "You took all the light at the side as coming from m = 0. The other atoms send half as much to the side as straight up.", `${num(side)} / (${num(R + L)} + ${num(side)}) = ${num(side / (R + L + side))}`),
          miss((100 * Math.max(0, side - R - L)) / N, "other-share", "You took away what these atoms send straight up. To the side they send only half of that.", `${num(side)} − ${num(R + L)} = ${num(side - R - L)}`),
          miss(up + down, "other-share", "That is the share of the atoms with m = +1 and −1 together.", `${num(R + L)} / ${num(N)} = ${num((up + down) / 100)}`),
          miss(100 / 3, "equal-shares", "A third each holds for a gas that nobody has lined up. Then the counters would all get the same.", "100 / 3 = 33.3"),
        ].filter((w) => (w.value as number) > 0) : [
          miss((100 * R) / (R + L), "one-way-only", "That is the share among the photons that go up. The atoms with m = 0 send none up, so you have left them out.", `${num(R)} / ${num(R + L)} = ${num(R / (R + L))}`),
          miss(down, "other-share", "Those are the atoms with m = −1. They send the left-handed photons up.", `${num(L)} / ${num(N)} = ${num(L / N)}`),
          miss(zero, "other-share", "Those are the atoms with m = 0.", `${num(n * zero)} / ${num(N)} = ${num(zero / 100)}`),
          miss(100 / 3, "equal-shares", "A third each holds only for a gas that nobody has lined up.", "100 / 3 = 33.3"),
        ].filter((w) => (w.value as number) > 0),
        solution: [
          "Straight up, right-handed light comes only from m = +1 and left-handed only from m = −1. From m = 0 nothing goes up.",
          `Give each kind its number of photons for the best direction: m = +1 has ${num(R)}, and m = −1 has ${num(L)}.`,
          `To the side these atoms send half as much: ${num(R + L)} / 2 = ${num((R + L) / 2)}.`,
          `The rest at the side, ${num(side)} − ${num((R + L) / 2)} = ${num(n * zero)}, comes from m = 0, which sends its full number there.`,
          `All atoms together stand for ${num(R)} + ${num(L)} + ${num(n * zero)} = ${num(N)}. So the share is ${num(want === "0" ? n * zero : R)} / ${num(N)} = ${v}%.`,
        ],
        sense: "With this trick one checks in the laboratory how well a cloud of atoms is lined up.",
        // Try all shares in steps of 1 percent until the three counters show the right numbers.
        proof: () => {
          for (let a = 0; a <= 100; a++) for (let b = 0; a + b <= 100; b++) {
            const z = 100 - a - b, at90 = (a * glow(1, 0) + b * glow(-1, 0) + z * glow(0, 0)) / (a * glow(1, 1, 1) + b * glow(-1, 1, 1) + z * glow(0, 1, 1) + 1e-12);
            const pair = (b * glow(-1, 1, -1)) / (a * glow(1, 1, 1) + 1e-12);
            if (Math.abs(at90 - side / R) < 1e-6 && Math.abs(pair - L / R) < 1e-6) return want === "0" ? z : a;
          }
          return -1;
        },
      });
    }
    const [root, c] = r.pick([[1.5, 0.2], [2, 1 / 3], [2.5, 3 / 7], [3, 0.5], [4, 0.6], [5, 2 / 3], [6, 5 / 7], [7, 0.75], [9, 0.8], [3.5, 5 / 9], [1.25, 1 / 9], [8, 7 / 9]] as const), few = r.pick([4, 8, 12, 16, 20, 32, 40, 48, 60, 80, 100]), lots = few * root * root, m = r.sign(), above = r.chance(0.5);
    if (!whole(lots) || lots > 9000) return null;
    // Above the level most of the light has the handedness of m, below it the other one.
    const from = (x: number) => { const deg = (Math.acos(x) * 180) / Math.PI; return above ? deg : 180 - deg; }, v = from(c), ratio = root * root, bad = (ratio - 1) / (ratio + 1), strong = above ? m : -m, minus = above ? "" : "−";
    return either(r, "°", `The two counts are squares of (1 + cos θ)/2 and (1 − cos θ)/2. What is the ratio of the amplitudes?`, {
      question: `Atoms of ${atom} with spin one and m = ${m > 0 ? "+1" : "−1"} along the vertical drop to spin zero. In one direction a counter gets ${num(lots)} ${hand(strong)} and ${num(few)} ${other(strong)} photons in the same time. At what angle from the upward line does it stand?`,
      right: { value: v, why: `The counts are as ${num(ratio)} to 1, so the amplitudes are as ${num(root)} to 1. They are (1 + cos θ)/2 for ${hand(m)} and (1 − cos θ)/2 for ${other(m)} light, which gives cos θ = ${minus}${num(root - 1)}/${num(root + 1)} = ${minus}${num(c)}, and θ = ${num(v)}°.` },
      wrong: [
        miss(from(bad), "amplitude-not-chance", "You took the counts for the amplitudes. First take the root of their ratio.", `cos θ = ${minus}(${num(ratio)} − 1)/(${num(ratio)} + 1) = ${minus}${num(bad)}`),
        miss(180 - v, "other-share", `There the ${other(strong)} light would be the stronger one. These atoms send ${hand(m)} light upward and ${other(m)} light downward.`, `cos θ = ${above ? "−" : ""}${num(c)}`),
        miss(from(1 / root), "one-way-only", "You set cos θ equal to the ratio of the amplitudes. But both of them contain cos θ.", `cos θ = ${minus}1/${num(root)} = ${minus}${num(1 / root)}`),
        miss(above ? 180 / (ratio + 1) : (180 * ratio) / (ratio + 1), "evenly-with-angle", "You divided the way from up to down in the ratio of the counts. The angle comes in by its cosine.", `180° / ${num(ratio + 1)} = ${num(180 / (ratio + 1))}°${above ? "" : " from below"}`),
      ],
      solution: [`The counts go as the squares of the amplitudes. ${num(lots)} to ${num(few)} is ${num(ratio)} to 1, so the amplitudes are as ${num(root)} to 1.`, above ? `From m = ${m > 0 ? "+1" : "−1"} the ${hand(m)} light has (1 + cos θ)/2, and it is the stronger one: 1 + cos θ = ${num(root)} × (1 − cos θ).` : `From m = ${m > 0 ? "+1" : "−1"} the ${other(m)} light has (1 − cos θ)/2, and it is the stronger one: 1 − cos θ = ${num(root)} × (1 + cos θ).`, `Bring the cosines to one side: ${num(root + 1)} cos θ = ${minus}${num(root - 1)}, and cos θ = ${minus}${num(c)}.`, `The angle with this cosine is ${num(v)}°.`],
      sense: `Upward these atoms send ${hand(m)} light. Here it is the ${above ? "stronger" : "weaker"} kind, so the counter must stand in the ${above ? "upper half, below" : "lower half, beyond"} 90°.`,
      proof: () => solve((deg) => { const x = Math.cos((deg * Math.PI) / 180); return few * glow(m, x, strong) - lots * glow(m, x, -strong); }, 1, 179),
    });
  },
};

/**
 * Light through an atom of spin zero, by its two ways, m = +1 and m = −1, with the usual jump of opposite parity.
 * It comes in shaking at an angle (in degrees) from the plane of the two flights. Behind the atom stands a filter at an angle too.
 * Right-handed is (x + iy)/√2. Real and imaginary parts are carried along by hand.
 */
function throughFilter(shaking: number, c: number, filter: number): number {
  const a = (shaking * Math.PI) / 180, b = (filter * Math.PI) / 180, same = (1 + c) / 2, swap = -(1 - c) / 2, root = Math.SQRT1_2;
  const right = [Math.cos(a) * root, -Math.sin(a) * root], left = [Math.cos(a) * root, Math.sin(a) * root];
  const outR = right.map((x, i) => x * same + left[i] * swap), outL = left.map((x, i) => x * same + right[i] * swap);
  // ⟨filter | right⟩ is (cos b + i sin b)/√2, and with −i for left.
  const x = (outR[0] * Math.cos(b) - outR[1] * Math.sin(b) + outL[0] * Math.cos(b) + outL[1] * Math.sin(b)) * root;
  const y = (outR[1] * Math.cos(b) + outR[0] * Math.sin(b) + outL[1] * Math.cos(b) - outL[0] * Math.sin(b)) * root;
  return x * x + y * y;
}
const scattered = (shaking: number, c: number) => throughFilter(shaking, c, 0) + throughFilter(shaking, c, 90);
const COLD = ["helium", "neon", "argon", "krypton", "calcium", "strontium"] as const;

const lineOfShaking: Idea = {
  id: "line-of-shaking", name: "As much light as you see of the shaking",
  spot: "Light that shakes along a line, or sunlight, is scattered by atoms. You are asked how much goes in some direction, how it shakes there, or what a polarizing filter shows.",
  teach: [
    "Watch a child on a swing. From beside it you see the whole swinging. Stand in front of it, and the child hardly moves to either side. It only comes nearer and goes away. The swinging is the same, but from there you do not see it.",
    "Light that shakes along a line sets an atom swinging along this line. And the atom sends you as much light as you can see of the swinging. If the line lies in the plane of the two flights, you see cos θ of it. If it stands across that plane, you see all of it, wherever you are.",
    "That was the amplitude. The counter shows the square: cos² θ for shaking in the plane, 1 for shaking across.",
    "Sunlight is an even mix. Half of it shakes one way and half the other, and nothing links the two. So take the average of the counts, (1 + cos² θ)/2. At 90° the first half is gone. What is left shakes along one line only, across the flight of the sunlight. That is why a filter can darken the sky there.",
  ],
  see: {
    demo: { plot: "skypolar" },
    guess: "Sunlight hits the air, and you look at an angle of 60° from the Sun. The upper line is light that shakes across the plane of Sun, air and you. How high will the curve for shaking in this plane be there: two thirds, one half, or a quarter? Set the angle to 60 and compare.",
    saw: "It is a quarter, because half of the shaking is seen and the count is the square. So 1 and ¼ arrive, and the polarized share is ¾ out of 1¼, or 60%. At 90° the lower curve is zero, and the light is polarized completely.",
  },
  plan: [
    "Draw the two flights, in and out. They span a plane.",
    "Split the shaking of the incoming light into a part in this plane and a part across it.",
    "The amplitude in the plane shrinks to cos θ. The one across stays whole.",
    "Square each and add. For sunlight each part has half of the photons.",
    "If there is a filter, only the part along its line counts.",
  ],
  say: {
    ask: "Why does a polarizing filter darken the blue sky most at a right angle to the Sun?",
    points: ["Sunlight shakes the air only across its own flight", "Seen from the side, one of the two directions of shaking points at you and gives no light", "So the light from there shakes along a single line", "A filter across this line stops nearly all of it"],
    model: "Sunlight shakes the electrons in the air in all directions across its flight, but never along it. If I look at a right angle to the Sun, one of these directions points straight at me, and I see nothing of that shaking. Only the other is left. So the light from there shakes along one line. When I turn my filter across this line, the sky gets dark. Close to the Sun I see both directions, and there the filter does little.",
  },
  step: "As much as you can see",
  before: { lesson: "polarization", what: "light that shakes along a line, and what a polarizing filter does" },
  make: (r, level): Made | null => {
    const atom = r.pick(COLD), N = r.pick([200, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 8000]);
    if (level === 1) {
      const t = r.pick(SQUARES), c2 = t.c * t.c, which = r.pick(["in", "in", "across", "sun"] as const), v = N * (which === "in" ? c2 : which === "across" ? 1 : (1 + c2) / 2);
      if (!whole(v) || v < 1 || (which === "across" && t.deg === 90)) return null;
      const upright = r.chance(0.5), shakes = upright === (which === "in") ? "up and down" : "level, across the beam", walk = upright ? "upward, in the upright plane that holds the beam," : "around the cloud on the level of the beam";
      const place = t.deg === 90 ? "90°" : at(t), parts = which === "sun" ? "(1 + cos² θ)/2" : which === "in" ? "cos² θ" : "1";
      const [shone, tell] = which === "sun" ? [`A narrow beam of sunlight, an even mix of all directions of shaking, flies level through a cloud of cold ${atom} atoms`, ""] : [`A level laser beam flies through a cloud of cold ${atom} atoms`, ` Its light shakes ${shakes}.`];
      return either(r, "photons", which === "sun" ? "Half of the light shakes in the plane of the two flights, half across it. Work out each half by itself." : "Does the shaking lie in the plane of the two flights, or across it?", {
        question: `${shone}, which have spin zero.${tell} In a counter almost straight ahead, ${num(N)} scattered photons a second arrive. Now it is moved ${walk} until it stands at ${place}, from the direction of the beam. How many arrive there?`.replace("90°, from", "90° from"),
        right: { value: v, why: which === "in" ? `The shaking lies in the plane of the two flights. So the amplitude is cos θ, and the count goes as cos² θ = ${square(t)}: ${num(N)} × ${square(t)} = ${num(v)}.` : which === "across" ? "The shaking stands across the plane of the two flights. You see all of it from every place in this plane, so the number stays the same." : `The half that shakes in the plane is seen with cos² θ = ${square(t)}, the half across it fully: (1 + ${square(t)})/2 = ${num((1 + c2) / 2, 4)}.` },
        wrong: [
          ...(which === "in" ? [
            miss(N * Math.abs(t.c), "amplitude-not-chance", "You used cos θ. That is the amplitude, and the counter shows its square.", `${num(N)} × ${num(Math.abs(t.c))} = ${num(N * Math.abs(t.c))}`),
            miss(N, "other-share", "That is so for light that shakes across the plane of the two flights. Here you look partly along the shaking.", "The shaking is seen fully from everywhere."),
            miss((N * (1 + c2)) / 2, "other-share", "That is the rule for sunlight, half of which shakes the other way. This light all shakes along one line.", `${num(N)} × (1 + ${square(t)})/2 = ${num((N * (1 + c2)) / 2)}`),
            miss(N * (1 - Math.min(t.deg, 180 - t.deg) / 90), "evenly-with-angle", "You let the light fade evenly with the angle. It goes by the square of the cosine."),
          ] : which === "across" ? [
            miss(N * c2, "other-share", "That is so for light that shakes in the plane of the two flights. Here the shaking stands across it.", `${num(N)} × ${square(t)} = ${num(N * c2)}`),
            miss((N * (1 + c2)) / 2, "other-share", "That is the rule for sunlight. This light all shakes along one line.", `${num(N)} × (1 + ${square(t)})/2 = ${num((N * (1 + c2)) / 2)}`),
            miss(N * (1 - Math.min(t.deg, 180 - t.deg) / 180), "evenly-with-angle", "You let the light fade with the angle. But from everywhere in this plane you see the shaking from the side, in full."),
          ] : [
            miss(N * c2, "one-way-only", "You counted only the half that shakes in the plane. The other half is seen in full from everywhere.", `${num(N)} × ${square(t)} = ${num(N * c2)}`),
            miss((N * (1 + Math.abs(t.c))) / 2, "amplitude-not-chance", "You used cos θ where its square belongs.", `${num(N)} × (1 + ${num(Math.abs(t.c))})/2 = ${num((N * (1 + Math.abs(t.c))) / 2)}`),
            miss((N * (1 + Math.abs(t.c)) ** 2) / 4, "wrong-order", "You added the two amplitudes and then squared. In sunlight nothing links the two, so each has to be squared by itself.", `((1 + ${num(Math.abs(t.c))})/2)² = ${num(((1 + Math.abs(t.c)) / 2) ** 2, 4)}`),
            miss(N, "other-share", "That holds only for the half that shakes across the plane."),
          ]),
        ].filter((w) => (w.value as number) > 0),
        solution: [
          "The flight in and the flight out span a plane. Ask how the light shakes compared with this plane.",
          which === "sun" ? "Sunlight is half of each: half of the photons shake in the plane, half across it." : `The counter moved ${upright ? "in the upright plane" : "on the level"}, and the light shakes ${shakes.split(",")[0]}. So the shaking ${which === "in" ? "lies in the plane" : "stands across it"}.`,
          which === "in" ? "Of a shaking in the plane you see the part cos θ. That is the amplitude, and the count goes as cos² θ." : which === "across" ? "A shaking across the plane is seen in full from every place in it. The amplitude is 1 at every angle." : `Shaking in the plane counts with cos² θ = ${square(t)}, shaking across it with 1. The average is ${num((1 + c2) / 2, 4)}.`,
          which === "across" ? `So the counter gets ${num(N)} photons, as before.` : `So ${num(N)} × ${num(v / N, 4)} = ${num(v)} photons.`,
        ],
        sense: which === "in" ? "At 90° it would be nothing, since you look straight along the shaking there." : which === "across" ? "Think of a ball that bobs up and down on a spring. Walk around it, and from every side you see all of its bobbing." : `The rule ${parts} gives 1 straight ahead and one half at 90°.`,
        proof: () => N * (which === "sun" ? (scattered(0, t.c) + scattered(90, t.c)) / 2 : scattered(which === "in" ? 0 : 90, t.c)),
      });
    }
    if (level === 2) {
      const which = r.int(0, 4);
      if (which === 0) {
        const along = r.chance(0.5), thing = r.pick(["An atom", "A nucleus"]), backward = r.chance(0.5), equal = "They have equal parity", odd = "They have opposite parity", acr = "Across the axis", ax = "Along the axis";
        const facts = `${thing} of spin one has m = ${r.chance(0.5) ? "+1" : "−1"} along the vertical axis and drops to a state of spin zero. You look at its light exactly from the side, through a polarizing filter.`;
        // Put the two kinds of light together with the factor P, as in the lesson, and see which line is left.
        const line = (P: number) => { const x = 0.5 + P * 0.5, y = 0.5 - P * 0.5; return x * x > y * y ? ax : acr; };
        if (backward) return {
          question: `${facts} The two states have ${along ? "equal" : "opposite"} parity. Along which line does the light shake?`,
          right: { text: along ? ax : acr, value: along ? ax : acr, why: along ? "With equal parity P is +1, and x + iy + x − iy leaves only x. That is the line along the axis." : "With opposite parity P is −1, and x + iy − (x − iy) leaves only y. That is the line across the axis." },
          wrong: [
            { text: along ? acr : ax, value: along ? acr : ax, why: `That is so for ${along ? "opposite" : "equal"} parity.`, mistake: "other-share" },
            { text: "Along the flight of the light, toward you", value: "flight", why: "Light never shakes along its flight. Only the two lines across it are open.", mistake: "shakes-along-flight" },
            { text: "Along any line, since right-handed and left-handed are equal", value: "any", why: "Equal amounts are there, but nothing tells them apart when you look only at the shaking. So the amplitudes add, and one line cancels.", mistake: "wrong-order" },
          ],
          solution: ["At a right angle the two amplitudes are equal in size, ½ for each handedness.", `The left-handed one carries the factor P, and P is ${along ? "+1 for equal" : "−1 for opposite"} parity.`, along ? "Right plus left: (x + iy) + (x − iy) = 2x." : "Right minus left: (x + iy) − (x − iy) = 2iy.", along ? "x is the line along the axis of the atom." : "y is the line across the axis of the atom."],
          sense: along ? "It is the light of a tiny magnet that turns." : "It is the light of a charge that runs in a circle: from the edge you see it go to and fro across the axis.",
          proof: () => line(along ? 1 : -1),
        };
        return {
          question: `${facts} The most light comes through when the filter stands ${along ? "along the axis" : "across the axis"}. What do you learn about the two states?`,
          right: { text: along ? equal : odd, value: along ? equal : odd, why: along ? "Light along the axis means that x is left, and x is left when P is +1." : "Light across the axis means that y is left, and y is left when P is −1." },
          wrong: [
            { text: along ? odd : equal, value: along ? odd : equal, why: `Then the light would shake ${along ? "across" : "along"} the axis.`, mistake: "other-share" },
            { text: "Nothing, since a filter shows only the light and not the states", value: "nothing", why: "The light carries the sign P along. Which line is left depends on it.", mistake: "must-be-seen" },
          ],
          solution: ["At a right angle both kinds of light come with amplitudes of equal size. The left-handed one has the factor P.", "For P = −1 the sum is (x + iy) − (x − iy) = 2iy, across the axis. For P = +1 it is 2x, along the axis.", `The filter shows light ${along ? "along" : "across"} the axis, so P is ${along ? "+1" : "−1"}.`, `P is +1 for equal and −1 for opposite parity. So they have ${along ? "equal" : "opposite"} parity.`],
          sense: "So a piece of plastic film in front of a counter tells about a property that nobody can see.",
          proof: () => (line(-1) === (along ? ax : acr) ? odd : equal),
        };
      }
      if (which < 3) {
        const a = r.pick([30, 45, 60, 36.9, 53.1]), cos2 = { 30: 0.75, 45: 0.5, 60: 0.25, 36.9: 0.64, 53.1: 0.36 }[a]!, t = r.pick(SQUARES), c2 = t.c * t.c, v = 100 * (cos2 * c2 + 1 - cos2), true_ = (Math.acos(Math.sqrt(cos2)) * 180) / Math.PI;
        const lone = Math.sqrt(cos2) * Math.abs(t.c) + Math.sqrt(1 - cos2);
        return either(r, "%", "Split the shaking into a part in the plane of the two flights and a part across it.", {
          question: `Laser light is scattered by ${atom} atoms of spin zero. It shakes along a line that makes ${num(a)}° with the plane of the two flights${a === 36.9 ? " (cos² 36.9° = 0.64)" : a === 53.1 ? " (cos² 53.1° = 0.36)" : ""}. How many photons go off at ${t.deg === 90 ? "90°" : at(t)}, in percent of those that go straight ahead?`,
          right: { value: v, why: `In the plane lies ${num(cos2)} of the light, seen with ${square(t)}. Across it stands ${num(1 - cos2)}, seen in full. Together ${num(cos2 * c2, 4)} + ${num(1 - cos2)} = ${num(v / 100, 4)}.` },
          wrong: [
            miss(100 * c2, "one-way-only", "You took all the light as shaking in the plane. The part across it does not fade.", `${square(t)} of all`),
            miss(50 * (1 + c2), "equal-shares", "That is half and half, as for sunlight. Here the angle of the shaking gives other shares.", `(1 + ${square(t)})/2 = ${num((1 + c2) / 2, 4)}`),
            miss(100 * ((1 - cos2) * c2 + cos2), "other-share", "You exchanged the two parts. The cosine of the angle to the plane gives the part in the plane.", `${num(1 - cos2)} × ${square(t)} + ${num(cos2)} = ${num((1 - cos2) * c2 + cos2, 4)}`),
            miss((100 * lone * lone) / (Math.sqrt(cos2) + Math.sqrt(1 - cos2)) ** 2, "wrong-order", "You added the two amplitudes like plain numbers. They shake along two different lines at a right angle, so square each and then add."),
          ],
          solution: [`The part in the plane has the amplitude cos ${num(a)}°, and its share of the light is cos² ${num(a)}° = ${num(cos2)}. Across the plane is the rest, ${num(1 - cos2)}.`, `At this angle the part in the plane counts with cos² θ = ${square(t)}: ${num(cos2)} × ${square(t)} = ${num(cos2 * c2, 4)}.`, `The part across is seen in full: ${num(1 - cos2)}.`, `Together ${num(v / 100, 4)}, or ${num(v, 4)}%.`],
          sense: `It must lie between ${num(100 * c2)}%, for shaking in the plane, and 100%, for shaking across it.`,
          proof: () => 100 * scattered(true_, t.c),
        });
      }
      const t = r.pick(SQUARES), c2 = t.c * t.c, inPlane = r.chance(0.5), v = (100 * (inPlane ? c2 : 1)) / (1 + c2), who = r.pick(PEOPLE);
      if (t.deg === 90) return null;
      const line = inPlane ? "in the plane of Sun, air and eye" : "across the plane of Sun, air and eye";
      return either(r, "%", "Of the sunlight one half shakes each way. How much of each half arrives at this angle?", {
        question: `${who} looks at clear sky in a direction at ${at(t)}, from the flight of the sunlight. Suppose that every photon was scattered only once. ${who} holds up a filter that lets through only light that shakes ${line}. What percent of the light from there passes?`,
        right: { value: v, why: `Of light that shakes in the plane ${square(t)} arrives, of light that shakes across it 1. So the share is ${inPlane ? square(t) : "1"} / ${num(1 + c2)} = ${num(v / 100)}.` },
        wrong: [
          miss(100 - v, "other-share", `That is the share that shakes ${inPlane ? "across the plane" : "in the plane"}.`, `${inPlane ? "1" : square(t)} / ${num(1 + c2)} = ${num(1 - v / 100)}`),
          miss(inPlane ? 100 * c2 : 100, "one-way-only", inPlane ? "You compared with the light that shakes across the plane. The question asks for the share of all the light." : "The other half is there as well. It is stopped by the filter, so not everything passes.", inPlane ? `${square(t)} / 1` : "All of it is seen in full."),
          miss((100 * (inPlane ? Math.abs(t.c) : 1)) / (1 + Math.abs(t.c)), "amplitude-not-chance", "You compared the amplitudes. The light goes with the squares.", `${inPlane ? num(Math.abs(t.c), 4) : "1"} / ${num(1 + Math.abs(t.c), 4)} = ${num((inPlane ? Math.abs(t.c) : 1) / (1 + Math.abs(t.c)), 4)}`),
          miss(50, "equal-shares", "Before the air it is half and half. Scattering has changed that, since you see less of one shaking than of the other."),
        ],
        solution: ["Half of the sunlight shakes in the plane and half across it.", `At this angle the first half is seen with cos² θ = ${square(t)}, the second in full.`, `So the two arrive as ${square(t)} to 1, and together they are ${num(1 + c2)}.`, `The filter lets through ${inPlane ? square(t) : "1"} of ${num(1 + c2)}. That is ${num(v)}%.`],
        sense: "In the real sky some light has been scattered twice, so the shares are a little less uneven.",
        proof: () => (100 * throughFilter(inPlane ? 0 : 90, t.c, inPlane ? 0 : 90)) / (scattered(0, t.c) + scattered(90, t.c)),
      });
    }
    const which = r.int(0, 2);
    if (which === 0) {
      const c = r.pick([0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2]), most = r.pick([100, 200, 300, 400, 500, 600, 800, 900, 1000, 1200, 2000]), least = most * c * c, v = (Math.acos(c) * 180) / Math.PI, who = r.pick(PEOPLE), [place, unit] = r.pick([["a patch of clear sky", "units of light"], ["clean air over a dark mountain", "units of light"], ["a glass tank of clean gas, lit by a beam of sunlight,", "photons a second"]] as const);
      if (!whole(least)) return null;
      return either(r, "°", "The brightest and the darkest setting show the two directions of shaking. How do they compare?", {
        question: `${who} looks at ${place} through a polarizing filter and turns it. At the brightest setting a meter shows ${num(most)} ${unit}, at the darkest ${num(least)}. Every photon was scattered only once. What angle, below 90°, lies between the flight of the sunlight and the flight of the light to ${who}?`,
        right: { value: v, why: `The two directions of shaking arrive as 1 to cos² θ. ${num(least)} / ${num(most)} = ${num(c * c)}, so cos θ = ${num(c)}, and θ = ${num(v)}°.` },
        wrong: [
          miss((Math.acos(c * c) * 180) / Math.PI, "amplitude-not-chance", `${num(c * c)} is the ratio of the counts, and that is cos² θ. Take the root first.`, `cos θ = ${num(c * c)}`),
          miss(90 * (1 - c * c), "evenly-with-angle", "You let the darkest setting fade evenly from 0° to 90°. It goes by the square of the cosine.", `90° × (1 − ${num(c * c)}) = ${num(90 * (1 - c * c))}°`),
          miss(90 - v, "other-share", `That is the angle whose sine is ${num(c)}. Here the light in the plane fades with the cosine.`, `90° − ${num(v)}° = ${num(90 - v)}°`),
        ],
        solution: ["Sunlight shakes half in the plane of the two flights and half across it. The half across arrives in full, at the brightest setting.", "The half in the plane arrives with cos² θ, at the darkest setting.", `cos² θ = ${num(least)} / ${num(most)} = ${num(c * c)}.`, `The root is cos θ = ${num(c)}, so θ = ${num(v)}°.`],
        sense: v > 60 ? "The sky gets much darker as the filter turns. So the direction must be well off to the side." : "The filter does not make a great difference. So the direction must be rather close to the line of the sunlight.",
        proof: () => solve((deg) => { const x = Math.cos((deg * Math.PI) / 180); return most * throughFilter(0, x, 0) - least * throughFilter(90, x, 90); }, 0.5, 89.5),
      });
    }
    if (which === 1) {
      const t = r.pick(SQUARES), c2 = t.c * t.c, back = r.chance(0.35), shown = back ? N * c2 : N, v = back ? N : N * c2, first = "in the plane of the first two flights", second = "at a right angle to that plane";
      if (t.deg === 90 || !whole(N * c2) || N * c2 < 5) return null;
      const [beam, a, b] = r.pick([["X-rays, an even mix of all directions of shaking,", "a small block of carbon", "a second block of carbon"], ["A beam of sunlight, an even mix of all directions of shaking,", `a cloud of cold ${atom}`, "a second cloud of the same kind"], ["Light from a hot lamp, an even mix of all directions of shaking,", `a glass bulb with ${atom}`, "a second bulb of the same gas"]] as const);
      return either(r, "photons", "What is left of each direction of shaking after the first stop? Which of the two does each counter see?", {
        question: `${beam} ${beam.startsWith("X") ? "hit" : "hits"} ${a}. Some of the rays leave it at ${at(t)}, and hit ${b}. Around that one stand two counters, both at 90° to the flight between the two. One stands ${first}, the other ${second}. The ${back ? "second" : "first"} counter gets ${num(shown)} photons an hour. How many does the ${back ? "first" : "second"} one get?`,
        right: { value: v, why: `After the first stop, shaking across the plane is whole, and shaking in it is down to cos² θ = ${square(t)}. The first counter sees only the one across, the second only the one in the plane.` },
        wrong: [
          miss(shown, "equal-shares", "That would be so if the rays between the two were still an even mix. The first stop has made them uneven.", "Both see one half."),
          miss(back ? (N * c2 * c2) : N * Math.abs(t.c), back ? "other-share" : "amplitude-not-chance", back ? "You went the wrong way. The first counter sees the shaking that was not weakened, so it gets more." : "You used cos θ. That is the amplitude, and counters show the square.", back ? `${num(shown)} × ${square(t)} = ${num(N * c2 * c2)}` : `${num(N)} × ${num(Math.abs(t.c))} = ${num(N * Math.abs(t.c))}`),
          miss(back ? shown / Math.abs(t.c) : (N * (1 + c2)) / 2, back ? "amplitude-not-chance" : "other-share", back ? "You used cos θ. That is the amplitude, and counters show the square." : "That is how much of an even mix is scattered at this angle, both directions of shaking together. Each counter here sees only one of them.", back ? `${num(shown)} / ${num(Math.abs(t.c))} = ${num(shown / Math.abs(t.c))}` : `${num(N)} × (1 + ${square(t)})/2 = ${num((N * (1 + c2)) / 2)}`),
        ],
        solution: [
          "At the first stop shaking across the plane goes on in full, and shaking in the plane is weakened to cos θ. The counts are as 1 to cos² θ.",
          `Here cos² θ = ${square(t)}. So the rays between the two are no longer an even mix.`,
          "The first counter lies in the plane and at 90°. It looks straight along the shaking in the plane, so it sees only the one across.",
          "The second counter stands across the plane. It looks straight along the shaking across, and sees only the one in the plane.",
          `So second to first is as ${square(t)} to 1: ${back ? `${num(shown)} / ${square(t)}` : `${num(N)} × ${square(t)}`} = ${num(v)}.`,
        ],
        sense: "In 1906 Charles Barkla did this with X-rays and two blocks of carbon. So he found that X-rays shake across their flight, as light does.",
        // Follow the two kinds through both stops. At 90° the second stop shows only the shaking that stands across its own plane.
        proof: () => {
          const inside = throughFilter(0, t.c, 0), across = throughFilter(90, t.c, 90);
          const one = inside * scattered(0, 0) + across * scattered(90, 0), two = inside * scattered(90, 0) + across * scattered(0, 0);
          return back ? (shown * one) / two : (shown * two) / one;
        },
      });
    }
    const a = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70]), t = r.pick(NICE), size = Math.abs(t.c), tan = Math.tan((a * Math.PI) / 180), v = (Math.atan(tan / size) * 180) / Math.PI;
    return either(r, "°", "Two amplitudes: cos θ in the plane, 1 across. The new line of shaking has these two as its sides.", {
      question: `A filter gives a beam of light that shakes along a line at ${a}° to the plane of the two flights (tan ${a}° = ${num(tan, 4)}). The light is scattered by ${atom} atoms of spin zero and flies off at ${at(t)}. What angle does its line of shaking make with the plane now?`,
      right: { value: v, why: `The amplitude in the plane shrinks to ${num(size)} of what it was, the one across stays. So the tangent becomes ${num(tan, 4)} / ${num(size)} = ${num(tan / size, 4)}, and that is ${num(v)}°.` },
      wrong: [
        miss(a, "one-way-only", "You left the shaking as it was. But from the new place you see less of the part in the plane.", `The line stays at ${a}°.`),
        miss((Math.atan(tan * size) * 180) / Math.PI, "other-share", "You weakened the part across the plane. That one is seen in full. The part in the plane gets smaller.", `tan = ${num(tan, 4)} × ${num(size)} = ${num(tan * size, 4)}`),
        miss((Math.atan(tan / (size * size)) * 180) / Math.PI, "amplitude-not-chance", "You used cos² θ, as for a count. A line of shaking is made of amplitudes, so take cos θ.", `tan = ${num(tan, 4)} / ${num(size * size)} = ${num(tan / (size * size), 4)}`),
        miss(90, "other-share", "That would be so for light that flies off at exactly 90°. There nothing is left of the part in the plane."),
      ],
      solution: [`Split the shaking: cos ${a}° in the plane and sin ${a}° across it. The ratio across to in-plane is tan ${a}° = ${num(tan, 4)}.`, `At this angle the part in the plane is seen only with the amplitude ${num(size)}. The part across is seen in full.`, `So the ratio is now ${num(tan, 4)} / ${num(size)} = ${num(tan / size, 4)}.`, `The angle with this tangent is ${num(v)}°.`],
      sense: "The line of shaking turns away from the plane. The closer to 90° the light flies off, the more it does.",
      // Turn a filter behind the atom to its darkest place. The light shakes at a right angle to it.
      proof: () => { let best = 0, low = Infinity; for (let f = 90; f <= 180; f += 0.02) { const got = throughFilter(a, size, f); if (got < low) { low = got; best = f; } } return best - 90; },
    });
  },
};

/**
 * Two linked photons at two filters, from the state itself: xy − yx, or xx + yy for the other kind.
 * Gives the chances for pass and pass, pass and stop, stop and pass, stop and stop.
 */
function filters(one: number, two: number, alike = false): [number, number, number, number] {
  const line = (deg: number): [number, number] => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  const both = (a: [number, number], b: [number, number]) => ((alike ? a[0] * b[0] + a[1] * b[1] : a[0] * b[1] - a[1] * b[0]) * Math.SQRT1_2) ** 2;
  const a = line(one), b = line(two), aStop = line(one + 90), bStop = line(two + 90);
  return [both(a, b), both(a, bStop), both(aStop, b), both(aStop, bStop)];
}
/** All lists for n steps from 0° to 90° that begin with "opposite" and end with "same". The fewest switches that one of them has. */
function fewestSwitches(n: number): number {
  let least = Infinity;
  for (let list = 0; list < 2 ** (n - 1); list++) {
    let last = 0, switches = 0;
    for (let k = 1; k <= n; k++) { const now = k === n ? 1 : (list >> (k - 1)) & 1; if (now !== last) switches++; last = now; }
    least = Math.min(least, switches);
  }
  return least;
}
/** Lists for three directions. In how many of the three choices of two different directions do the lists do the opposite, at the very least? */
function fewestOpposite(): number {
  let least = Infinity;
  for (let list = 0; list < 8; list++) {
    const says = (k: number) => (list >> k) & 1;
    // The second list is the opposite of the first, so equal entries mean opposite results.
    least = Math.min(least, [[0, 1], [0, 2], [1, 2]].filter(([a, b]) => says(a) === says(b)).length);
  }
  return least;
}

const linkedPhotons: Idea = {
  id: "linked-photons", name: "Two linked photons at two filters",
  spot: "Pairs of photons that are always polarized at right angles fly to two filters. You are asked how often both do the same, what one side sees, or what lists could explain.",
  teach: [
    "Play a game with a friend. You are led into two rooms. In each room a card shows 0°, 30°, 60° or 90°, and each of you must say “pass” or “stop”. The rules: with equal cards say opposite things, with cards 90° apart say the same. Before the game you may agree on anything. What can you agree on? Only on a list, an answer for each card.",
    "Now read your friend's list beside yours, from 0° to 90°. It begins with “opposite” and ends with “same”. So somewhere in the three steps it switches. Whatever you agree on, with cards 30° apart you say the same in at least one third of the games.",
    "Linked photons keep both rules as well. But with filters 30° apart they do the same in only one quarter of the cases. No list can get so low.",
    "To find that number, let the first photon answer. Say it passes a filter along 0°. Then the second is polarized along 90°. Its filter stands at the angle δ from the first, so it is 90° − δ away from there. It passes with cos²(90° − δ), and that is sin² δ. At 30° it is ¼.",
  ],
  see: {
    demo: { plot: "photonpair" },
    guess: "The straight line is what simple lists give, and the curve is what photons do. Where are the two farthest apart? Try 15°, 25° and 30° before you decide, and then the other half of the graph.",
    saw: "At 20° the lists give 22 percent and the photons 12. At 15° and 25° the gap is nearly as wide. At 45° the two cross at 50 percent, and beyond that it is the other way around: at 70° the photons do the same in 88 percent and the lists in 78. Only at 0°, 45° and 90° could you mistake one for the other.",
  },
  plan: [
    "Find the angle δ between the two filters. Their directions alone do not matter.",
    "Pairs polarized at right angles do the same with sin² δ and the opposite with cos² δ. For pairs polarized alike it is the other way around.",
    "If only “both pass” is asked, take half of sin² δ, because both can also stop.",
    "If only one side is asked, it is always one half.",
    "For lists: count the steps from 0° to 90°. Each step needs at least its share of the switches.",
  ],
  say: {
    ask: "If I measure my photon and the other one is at once polarized at a right angle to it, why can I not send a message that way?",
    points: ["I cannot choose whether mine passes or stops", "Over there one half pass, whatever I do", "The link shows only when both lists are compared", "To compare them, someone must send an ordinary message"],
    model: "I can choose how my filter stands, but not whether my photon passes. That is chance. For the person over there it works out like this: whatever filter I use, and even if I use none, one half of their photons pass. Their list looks like the tosses of a coin. That it fits mine shows only when we lay the two lists side by side. And for that one of us has to call the other.",
  },
  step: "Two linked photons",
  before: { lesson: "polarization", what: "that light passes a filter with cos² of the angle" },
  make: (r, level): Made | null => {
    const [one, two] = r.some(PEOPLE, 2), N = r.pick([200, 400, 600, 800, 1000, 1200, 1600, 2000, 2400, 3000, 4000, 6000, 8000, 10000]);
    const pairs = r.pick(["Positronium with spin zero ends in pairs of photons that are always polarized at right angles to each other", "A crystal turns laser light into pairs of linked photons, always polarized at right angles to each other", "A source sends out pairs of linked photons, always polarized at right angles to each other"]);
    const sine2 = (deg: number) => Math.sin((deg * Math.PI) / 180) ** 2;
    if (level === 1) {
      const d = r.pick([10, 15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75, 80]), a = 5 * r.int(0, 14), b = a + d, s = sine2(d), which = r.int(0, 3);
      const setup = `${pairs}. ${one} has a filter at ${a}° in front of a counter, and ${two}, far away on the other side, has one at ${b}°.`;
      if (which === 0) return either(r, "photons", "What does one side alone see? Half of the time the other photon passes, half of the time it stops. Work out both cases.", {
        question: `${setup} ${num(N)} pairs are sent. How many photons pass the filter of ${two}, on average?`,
        right: { value: N / 2, why: "One side alone sees half of its photons pass, however the other filter stands." },
        wrong: [
          miss(N * s, "acts-over-there", `That is in how many pairs both do the same. It would be right for ${two} only if every photon of ${one} passed.`, `sin² ${d}° = ${num(s, 4)}`, `${num(N)} × ${num(s, 4)} = ${num(N * s, 4)}`),
          miss(N * (1 - s), "acts-over-there", `That is in how many pairs the two do the opposite. The filter of ${one} has no say in how many pass on this side.`, `cos² ${d}° = ${num(1 - s, 4)}`, `${num(N)} × ${num(1 - s, 4)} = ${num(N * (1 - s), 4)}`),
          miss((N * s) / 2, "one-way-only", `Those are the pairs in which both pass. The photon of ${two} can also pass when the one of ${one} stops.`, `${num(N)} × ½ × ${num(s, 4)} = ${num((N * s) / 2, 4)}`),
          miss(N, "other-share", "That is the number of photons that arrive at the filter. Not all of them pass."),
        ],
        solution: [`The photon of ${one} passes half the time. Then the one of ${two} passes with sin² ${d}° = ${num(s, 4)}.`, `It stops the other half of the time. Then the one of ${two} passes with cos² ${d}° = ${num(1 - s, 4)}.`, `Together ½ × ${num(s, 4)} + ½ × ${num(1 - s, 4)} = ½.`, `So ${num(N / 2)} of ${num(N)} pass.`],
        sense: "It must be so at any angle. If it were not, one could send news faster than light by turning a filter.",
        proof: () => { const [pp, , sp] = filters(a, b); return N * (pp + sp); },
      });
      const same = which !== 3, share = same ? s : 1 - s, v = N * share;
      return either(r, "pairs", `The angle between the filters is ${d}°. Say the first photon passes. Along which direction is the second one polarized then?`, {
        question: `${setup} ${num(N)} pairs are sent. In how many do the two photons do ${same ? "the same, both pass or both stop" : "the opposite, one passes and one stops"}? Give the average.`,
        right: { value: v, why: `The filters are ${b} − ${a} = ${d}° apart. The photons do ${same ? "the same with sin²" : "the opposite with cos²"} ${d}° = ${num(share, 4)}, and ${num(N)} × ${num(share, 4)} = ${num(v, 4)}.` },
        wrong: [
          miss(N * (1 - share), "other-share", `That is how often they do ${same ? "the opposite" : "the same"}. Test it with equal filters, where they always do the opposite.`, `${num(N)} × ${same ? "cos²" : "sin²"} ${d}° = ${num(N * (1 - share), 4)}`),
          miss(N * (same ? d / 90 : 1 - d / 90), "fixed-list", "That is what simple lists would give, a straight line from 0° to 90°. Photons follow the square of the sine.", `${d}° / 90° = ${num(d / 90)}`),
          miss(N * Math.sqrt(share), "amplitude-not-chance", "You forgot the square. The sine and the cosine are amplitudes.", `${num(N)} × ${num(Math.sqrt(share), 4)} = ${num(N * Math.sqrt(share), 4)}`),
          miss(N / 2, "equal-shares", "Half and half is what each side sees alone. Compared with each other, the two depend on the angle."),
        ],
        solution: [`Only the angle between the filters matters: ${b} − ${a} = ${d}°.`, `Say the photon of ${one} passes at ${a}°. Then the other one is polarized along ${a + 90}°, at a right angle.`, `From there to the filter at ${b}° it is ${90 - d}°. So it passes too with cos² ${90 - d}° = ${num(s, 4)}. If the first one stops, the second stops too with the same chance.`, `So they do the same with ${num(s, 4)}${same ? "" : `, and the opposite with 1 − ${num(s, 4)} = ${num(share, 4)}`}. Of ${num(N)} pairs that is ${num(v, 4)}.`],
        sense: `At 0° they never do the same and at 90° always. At ${d}° it has to be ${d < 45 ? "less" : "more"} than half${same ? "" : `, so the opposite comes ${d < 45 ? "more" : "less"} than half the time`}.`,
        proof: () => { const [pp, ps, sp, ss] = filters(a, b); return N * (same ? pp + ss : ps + sp); },
      });
    }
    if (level === 2) {
      const which = r.int(0, 2);
      if (which === 0) {
        const d = r.pick([10, 15, 20, 30, 35, 40, 45, 50, 60, 65, 70, 75, 80]), a = 5 * r.int(0, 10), b = a + d, s = sine2(d), v = (N * s) / 2;
        return either(r, "pairs", "First: how often does the first photon pass? Then: how is the second one polarized, and how often does it pass its filter?", {
          question: `${pairs}. ${one} sets a filter to ${a}° and ${two} sets one to ${b}°. In how many of ${num(N)} pairs do both photons pass, on average?`,
          right: { value: v, why: `The first passes in half of the cases. Then the second passes with sin² ${d}° = ${num(s, 4)}. So ${num(N)} × ½ × ${num(s, 4)} = ${num(v, 4)}.` },
          wrong: [
            miss(N * s, "other-share", "In these pairs both do the same. But in half of them both stop.", `${num(N)} × ${num(s, 4)} = ${num(N * s, 4)}`),
            miss(N / 4, "equal-shares", "Half and half of that would be right if the two had nothing to do with each other.", `${num(N)} × ½ × ½ = ${num(N / 4)}`),
            miss((N * (1 - s)) / 2, "other-share", "You took the second photon as polarized like the first. It is polarized at a right angle to it.", `${num(N)} × ½ × cos² ${d}° = ${num((N * (1 - s)) / 2, 4)}`),
            miss((N * d) / 180, "fixed-list", "That is what simple lists would give. Photons follow the square of the sine.", `${num(N)} × ½ × ${d}/90 = ${num((N * d) / 180)}`),
          ],
          solution: [`Any photon of the pair passes any filter half the time. So ${num(N / 2)} pass at ${a}°.`, `Their partners are then polarized along ${a + 90}°. To the filter at ${b}° that is ${a + 90 - b}°.`, `They pass with cos² ${a + 90 - b}° = ${num(s, 4)}.`, `${num(N / 2)} × ${num(s, 4)} = ${num(v, 4)} pairs.`],
          sense: `If both filters stood the same way, no pair would pass. The farther apart, the more, up to ${num(N / 2)} at 90°.`,
          proof: () => N * filters(a, b)[0],
        });
      }
      if (which === 1) {
        const share = r.pick([0.04, 0.09, 0.16, 0.2, 0.25, 0.3, 0.36, 0.4, 0.6, 0.64, 0.7, 0.75, 0.8, 0.81, 0.9]), S = N * share, d = (Math.asin(Math.sqrt(share)) * 180) / Math.PI;
        return either(r, "°", "The two do the same with sin² of the angle. What is the root of the share?", {
          question: `${pairs}. ${one} and ${two} each have a filter, but they have forgotten how far apart the filters were turned. In ${num(S)} of ${num(N)} pairs both photons did the same. What was the angle between the filters, between 0° and 90°?`,
          right: { value: d, why: `The share is ${num(S)} / ${num(N)} = ${num(share, 4)}, and that is sin² of the angle. So the sine is ${num(Math.sqrt(share))} and the angle ${num(d)}°.` },
          wrong: [
            miss(90 * share, "fixed-list", "You let the share grow evenly with the angle, as with simple lists. Photons follow the square of the sine.", `90° × ${num(share, 4)} = ${num(90 * share)}°`),
            miss(90 - d, "other-share", "That would be right if they did the opposite this often. At small angles these photons nearly always do the opposite.", `cos² = ${num(share, 4)}`),
            miss((Math.asin(share) * 180) / Math.PI, "amplitude-not-chance", `${num(share, 4)} is the square of the sine. Take the root first.`, `sin = ${num(share, 4)}`),
          ],
          solution: [`Both did the same in ${num(S)} / ${num(N)} = ${num(share, 4)} of the pairs.`, "For linked photons this share is sin² of the angle between the filters.", `The root of ${num(share, 4)} is ${num(Math.sqrt(share))}.`, `The angle with this sine is ${num(d)}°.`],
          sense: share < 0.5 ? "They did the opposite more often than the same, so the angle must be below 45°." : "They did the same more often than the opposite, so the angle must be above 45°.",
          proof: () => solve((deg) => { const [pp, , , ss] = filters(0, deg); return pp + ss - share; }, 0.1, 89.9),
        });
      }
      const d = r.pick([10, 15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75, 80]), a = 5 * r.int(0, 8), s = sine2(d), both = r.chance(0.5), v = N * (both ? (1 - s) / 2 : 1 - s);
      return either(r, "pairs", "Here the partner is polarized the same way as the first photon, not at a right angle. How far is it from there to the second filter?", {
        question: `Some excited atoms of calcium send out pairs of linked photons of another kind, xx + yy: the two are always polarized the same way. ${one} sets a filter to ${a}° and ${two} one to ${a + d}°. In how many of ${num(N)} pairs do both photons ${both ? "pass" : "do the same, both pass or both stop"}, on average?`,
        right: { value: v, why: `If the first passes at ${a}°, the second is polarized along ${a}° too. To its filter that is ${d}°, so it passes with cos² ${d}° = ${num(1 - s, 4)}.${both ? " And the first passes only half the time." : ""}` },
        wrong: [
          miss(N * (both ? s / 2 : s), "other-share", "That is right for pairs that are polarized at right angles, as from positronium. These are polarized the same way.", `sin² ${d}° = ${num(s, 4)}`),
          miss(N * (both ? 1 - s : (1 - s) / 2), both ? "other-share" : "one-way-only", both ? "In these pairs both do the same. But in half of them both stop." : "You counted the pairs in which both pass. Both can also stop.", `${num(N)}${both ? "" : " × ½"} × ${num(1 - s, 4)} = ${num(N * (both ? 1 - s : (1 - s) / 2), 4)}`),
          miss(N * (both ? 0.25 : 0.5), "equal-shares", "That would be so if the two had nothing to do with each other."),
          miss(N * (1 - d / 90) * (both ? 0.5 : 1), "fixed-list", "That is the straight line that simple lists would give.", `1 − ${d}/90 = ${num(1 - d / 90)}`),
        ],
        solution: [`Say the first photon passes its filter at ${a}°. With this kind of pair the other one is then polarized along ${a}° as well.`, `Its filter stands ${d}° away, so it passes with cos² ${d}° = ${num(1 - s, 4)}.`, "If the first one stops, the second stops with the same chance.", both ? `The first passes in half of the cases: ${num(N)} × ½ × ${num(1 - s, 4)} = ${num(v, 4)}.` : `So they do the same in ${num(N)} × ${num(1 - s, 4)} = ${num(v, 4)} pairs.`],
        sense: "With equal filters such photons always do the same, and at 90° never. It is the picture of positronium turned around.",
        proof: () => { const [pp, , , ss] = filters(a, a + d, true); return N * (both ? pp : pp + ss); },
      });
    }
    const which = r.int(0, 3);
    if (which < 3) {
      const n = r.pick([3, 4, 5, 6, 9, 10]), d = 90 / n, s = sine2(d), M = n * r.pick([20, 40, 60, 80, 100, 200, 300, 500]), lists = M / n;
      const facts = `${pairs}. ${one} and ${two} use only filters whose angles are ${num(d)}° apart, and count ${num(M)} pairs.`;
      if (which === 0) return either(r, "pairs", `At equal angles they do the opposite, at 90° apart the same. How many steps of ${num(d)}° lie between?`, {
        question: `${facts} Suppose that each photon carries a fixed list with its answer for every angle, and that no direction is special. In how many pairs, at the very least, would both photons do the same?`,
        right: { value: lists, why: `From 0° to 90° there are ${n} steps of ${num(d)}°. In every pair the lists must switch in at least one of them, so each step gets at least 1/${n} of ${num(M)}.` },
        wrong: [
          miss(M * s, "other-share", "That is what photons really do, by quantum mechanics. No lists can get so low.", `${num(M)} × sin² ${num(d)}° = ${num(M * s, 4)}`),
          miss(M / 2, "equal-shares", "Half and half is what each side sees alone. For the two together the lists are bound by what they must do at 0° and at 90°."),
          miss(M / 3, "one-way-only", `One third belongs to three steps of 30°. Here the steps are ${num(d)}°, and there are ${n} of them.`, `${num(M)} / 3 = ${num(M / 3)}`),
          miss(M / (n + 1), "j-is-a-count", `You counted the angles, 0° and 90° included. What counts are the steps between them.`, `${num(M)} / ${n + 1} = ${num(M / (n + 1))}`),
        ].filter((w) => n !== 3 || w.mistake !== "one-way-only"),
        solution: ["Keep the first filter at 0° and read the list of the second photon from 0° to 90°.", "At 0° it says the opposite of the first photon, at 90° the same. So on the way it must switch at least once.", `The way has 90 / ${num(d)} = ${n} steps. No direction is special, so each step has an equal share of the switches.`, `A switch in the first step means that at ${num(d)}° both do the same. So at least ${num(M)} / ${n} = ${num(lists)} pairs.`],
        sense: `Photons do it in only about ${num(M * s, 4)} pairs. So they carry no lists.`,
        proof: () => (M * fewestSwitches(n)) / n,
      });
      if (which === 1) return either(r, "pairs", "Two numbers: the least that lists allow, and what linked photons really do.", {
        question: `${facts} If the photons carried fixed lists, both would have to do the same in at least a certain number of these pairs. By how many pairs do real photons stay below that, on average?`,
        right: { value: lists - M * s, why: `Lists need at least ${num(M)} / ${n} = ${num(lists)}. Photons give ${num(M)} × sin² ${num(d)}° = ${num(M * s, 4)}. The gap is ${num(lists - M * s, 4)}.` },
        wrong: [
          miss(M * s, "other-share", "That is how often they do the same. The question asks how far this lies below the least that lists allow.", `${num(M)} × ${num(s, 4)} = ${num(M * s, 4)}`),
          miss(lists, "fixed-list", "That is the least for lists. Take away what the photons really do.", `${num(M)} / ${n} = ${num(lists)}`),
          miss(Math.abs(lists - M * Math.sin((d * Math.PI) / 180)), "amplitude-not-chance", "You took the sine itself. The chance is its square.", `${num(M)} × sin ${num(d)}° = ${num(M * Math.sin((d * Math.PI) / 180))}`),
        ],
        solution: [`From 0° to 90° there are ${n} steps of ${num(d)}°. Lists must switch somewhere on the way, so at least ${num(M)} / ${n} = ${num(lists)} pairs do the same.`, `Quantum mechanics says sin² ${num(d)}° = ${num(s, 4)}.`, `So on average ${num(M)} × ${num(s, 4)} = ${num(M * s, 4)} pairs do the same.`, `The gap is ${num(lists)} less ${num(M * s, 4)}, and that is about ${num(lists - M * s, 4)} pairs.`],
        sense: "Experiments with millions of pairs find just this gap. It is far larger than what chance could do.",
        proof: () => { const [pp, , , ss] = filters(0, d); return M * (fewestSwitches(n) / n - pp - ss); },
      });
      return either(r, "%", "How often do they do the same at one step? Then add up all steps.", {
        question: `${pairs}. Go from 0° to 90° in ${n} equal steps of ${num(d)}°. Fixed lists would have to switch at least once on the way, so the shares of “both do the same” for the ${n} steps would add up to at least 100%. To how many percent do they add up for real photons?`,
        right: { value: 100 * n * s, why: `At one step it is sin² ${num(d)}° = ${num(s, 4)}. There are ${n} steps: ${n} × ${num(100 * s, 4)}% = ${num(100 * n * s, 4)}%.` },
        wrong: [
          miss(100, "fixed-list", "That is the least for lists. Photons do not switch answers that were there before, so they need not get to 100%."),
          miss(100 * s, "one-way-only", `That is one step. There are ${n} of them.`, `sin² ${num(d)}° = ${num(s, 4)}`),
          miss(100 * n * Math.sin((d * Math.PI) / 180), "amplitude-not-chance", "You added the sines. The chance is the square of the sine.", `${n} × ${num(Math.sin((d * Math.PI) / 180), 4)} = ${num(n * Math.sin((d * Math.PI) / 180), 4)}`),
        ],
        solution: [`For one step the filters are ${num(d)}° apart, and both photons do the same with sin² ${num(d)}° = ${num(s, 4)}.`, "No direction is special, so it is the same for every step.", `${n} × ${num(s, 4)} = ${num(n * s, 4)}, or ${num(100 * n * s, 4)}%.`, "Lists cannot stay below 100%. So the photons do not carry any."],
        sense: "With more and smaller steps the sum gets smaller still, since the square of a small sine is tiny.",
        proof: () => { let sum = 0; for (let k = 0; k < n; k++) { const [pp, , , ss] = filters(k * d, (k + 1) * d); sum += 100 * (pp + ss); } return sum; },
      });
    }
    // Three directions, 60 degrees apart, chosen by chance on both sides.
    const M = 12 * r.pick([10, 20, 25, 50, 75, 100, 150, 200, 250, 300, 400, 500]), ask = r.int(0, 2), v = ask === 0 ? M / 3 : ask === 1 ? M / 4 : M / 12;
    return either(r, "pairs", ask === 1 ? "Say the first photon passes. How is the second one polarized, and how far is it from there to its filter?" : "Three entries, each pass or stop. Can all three be different from each other?", {
      question: `${pairs}. ${one} and ${two} each choose for every pair one of three directions, 0°, 60° or 120°, by throwing a die. They look only at the ${num(M)} pairs for which they chose different directions. ${ask === 0 ? "Suppose that the photons carried fixed lists. In how many of these pairs, at the very least, would the two do the opposite?" : ask === 1 ? "In how many of these pairs do the two photons really do the opposite, on average?" : "Fixed lists would need a certain least number of pairs in which the two do the opposite. By how many pairs do real photons stay below that, on average?"}`,
      right: { value: v, why: ask === 0 ? "Of three entries, each pass or stop, two must be equal. So for at least one of the three choices of two directions the photons do the opposite." : ask === 1 ? `Different directions are 60° apart, and cos² 60° = ¼. So ${num(M)} / 4 = ${num(v, 4)}.` : `Lists need at least ${num(M)} / 3 = ${num(M / 3)}. Photons give ${num(M)} × cos² 60° = ${num(M / 4)}. The gap is ${num(v, 4)}.` },
      wrong: [
        miss(ask === 0 ? M / 4 : M / 3, ask === 0 ? "other-share" : "fixed-list", ask === 0 ? "That is what photons really do. Lists cannot get so low." : "That is the least for lists. Photons do not carry any.", ask === 0 ? `${num(M)} × cos² 60° = ${num(M / 4)}` : `${num(M)} / 3 = ${num(M / 3)}`),
        miss(M / 2, "equal-shares", "That would be so if the two had nothing to do with each other."),
        miss((3 * M) / 4, "other-share", "That is how often they do the same at 60°.", `${num(M)} × sin² 60° = ${num((3 * M) / 4)}`),
        miss(ask === 2 ? M / 4 : (2 * M) / 3, ask === 2 ? "other-share" : "fixed-list", ask === 2 ? "That is what photons really do. How far below the lists is that?" : "That is 120°/180°, a share of the angle.", ask === 2 ? `${num(M)} × ¼ = ${num(M / 4)}` : `${num(M)} × 2/3 = ${num((2 * M) / 3)}`),
      ],
      solution: [
        ...(ask !== 1 ? ["With lists: at equal directions the two always do the opposite, so the second list is the first one turned around.", `The first list has three entries, each pass or stop. At least two of them are equal. For these two directions the photons do the opposite, so in at least one of the three choices. That is ${num(M)} / 3 = ${num(M / 3)}.`] : ["Different directions are 60° apart here, for 120° is as good as 60° the other way."]),
        ...(ask !== 0 ? ["Real photons: say the first one passes at 0°. Then the second is polarized along 90°, and its filter at 60° is 30° away. It passes with cos² 30° = ¾, and does the opposite with ¼.", `So ${num(M)} / 4 = ${num(M / 4)} pairs.`] : [`Photons do it in only ${num(M / 4)} of them, for cos² 60° = ¼. So they carry no lists.`]),
        ...(ask === 2 ? [`The gap is ${num(M / 3)} − ${num(M / 4)} = ${num(M / 12)}.`] : ask === 1 ? [`Fixed lists would need at least ${num(M / 3)}.`] : []),
      ],
      sense: "Three directions and one die are enough to rule out all lists.",
      proof: () => { const lists = (M * fewestOpposite()) / 3, [, ps, sp] = filters(0, 60), [, ps2, sp2] = filters(120, 60), real = (M * (ps + sp + ps2 + sp2)) / 2; return ask === 0 ? lists : ask === 1 ? real : lists - real; },
    });
  },
};

/** "0.75 × 0.75 × 0.75" for a few, "0.75 to the power 7" for many. */
const power = (x: number, n: number): string => (n <= 4 ? Array(n).fill(num(x)).join(" × ") : `${num(x)}${[..."⁰¹²³⁴⁵⁶⁷⁸⁹"][n] ?? ` to the power ${n}`}`);
/** Whole tilts whose half angles are easy: the chance of one half to stay up is (1 + cos θ)/2. */
const TILTS: Tilt[] = [...NICE, { deg: 90, c: 0 }];
const cosOf = (t: Tilt): string => `${num(t.deg)}° (cos θ = ${num(t.c)})`;

const spinFromHalves: Idea = {
  id: "spin-from-halves", name: "Build a spin from halves and tilt it",
  spot: "Atoms of some spin j are in a known state, the machine is tilted, and you are asked for the chance of a beam. Or the chance is given, and the tilt or the spin is asked.",
  teach: [
    "Put four coins on a tray, all heads up, and give the tray a knock. Say each coin stays heads up with the chance ¾, by itself. Then all four stay with ¾ × ¾ × ¾ × ¾, about 32 in 100. Exactly one turns over with 4 × ¾ × ¾ × ¾ × ¼, for any of the four can be the one.",
    "A spin 2 in its top state is such a tray. It is four halves, all up. A tilted machine asks each half again, and the chance to stay up is cos²(θ/2), or (1 + cos θ)/2. At 60° that is ¾. So the top beam gets 32 percent, and the next one 42.",
    "Why half the angle? At a tilt of 180° up has become down, so the chance to stay must be 0 there and not already at 90°.",
    "Take care when the state does not begin with all halves alike. With ups and downs mixed, there may be several ways to the very same end: all stay, or one up and one down both flip. Nothing tells which. Then add the amplitudes first, with −sin(θ/2) for an up that flips and +sin(θ/2) for a down, and square at the end.",
  ],
  see: {
    demo: { plot: "spinbeams" },
    guess: "Set the tilt to 60° and the number of halves to 1, then 2, 4, 10 and 40. Does the bunch of beams move, or does it get narrower? Guess what the average of m ÷ j will be each time.",
    saw: "The average stays at 0.5 all the time, and that is cos 60°. What shrinks is the spread: 0.87 with one half, 0.43 with four, 0.14 with forty. So an arrow of length j that leans by 60° is what a great many halves look like together.",
  },
  plan: [
    "Turn the spin into halves: there are 2j of them, and j + m are up.",
    "One half stays up with cos²(θ/2) = (1 + cos θ)/2 and flips with the rest.",
    "All up at the start: multiply the chances, and multiply by the number of ways to pick the ones that flip.",
    "Ups and downs mixed: write each way to the same end as an amplitude with its sign, add them, and square.",
  ],
  say: {
    ask: "Why does a spinning wheel point in one direction, when a spinning electron shows only up or down?",
    points: ["A wheel is made of a huge number of halves", "Each half goes by chance, up or down", "With many halves the chances even out, and nearly all results lie close to the average", "The average is j cos θ, what an ordinary arrow would show"],
    model: "Tilt a machine by 60°, and one half shows up in three of four cases. Nothing in between. Now take very many halves together. Three quarters of them are up, a quarter down, and with so many the shares hardly vary. So the total is always close to one half of the largest possible, and that is what an arrow leaning by 60° shows. A wheel has about 10³⁴ halves, so you never notice the steps.",
  },
  step: "Any spin from halves",
  before: { lesson: "spin-half", what: "the amplitudes of a spin one half under a tilt" },
  make: (r, level): Made | null => {
    const t = r.pick(TILTS), U = (1 + t.c) / 2, V = 1 - U, N = r.pick([1000, 2000, 5000, 10000, 20000]), things = r.pick(["atoms", "nuclei"]);
    if (level === 1) {
      const n = r.int(2, 7), down = r.chance(0.3), p = down ? V : U, v = N * p ** n, wrongAngle = down ? 1 - t.c * t.c : t.c * t.c;
      if (v < 15) return null;
      return either(r, things, `How many halves is spin ${spin(n)} made of? Each one ${down ? "must flip, with the chance (1 − cos θ)/2" : "must stay up, with the chance (1 + cos θ)/2"}.`, {
        question: `${num(N)} ${things} of spin ${spin(n)} are in the top state, m = ${signed(n)}. They fly into a machine that is tilted by ${cosOf(t)}. How many are found in ${down ? "its lowest beam" : "its top beam"}, on average?`,
        right: { value: v, why: `Spin ${spin(n)} is ${n} halves. Each ${down ? "flips" : "stays up"} with (1 ${down ? "−" : "+"} cos θ)/2 = ${num(p)}, and all must. ${power(p, n)} = ${num(p ** n)}, which makes ${num(v)} of ${num(N)}.` },
        wrong: [
          miss(N * p, "one-way-only", `That is the chance of a single half. ${n === 2 ? "Both" : `All ${n}`} must ${down ? "flip" : "stay"}.`, `${num(N)} × ${num(p)} = ${num(N * p)}`),
          ...(n % 2 === 0 && n > 2 ? [miss(N * p ** (n / 2), "j-is-a-count", `You multiplied ${n / 2} times. Spin ${spin(n)} is made of ${n} halves, not of ${n / 2}.`, `${power(p, n / 2)} = ${num(p ** (n / 2))}`)] : []),
          miss(N * wrongAngle ** n, "whole-angle", "You used cos² θ. A half goes by half the angle, and cos²(θ/2) is (1 + cos θ)/2.", `${down ? "1 − cos² θ" : "cos² θ"} = ${num(wrongAngle)}`, `${power(wrongAngle, n)} = ${num(wrongAngle ** n)}`),
          miss(N / (n + 1), "equal-shares", `There are ${n + 1} beams, but they do not get equal shares.`, `${num(N)} / ${n + 1} = ${num(N / (n + 1))}`),
          miss(N * (down ? U : V) ** n, "other-share", `Those are the ${things} in ${down ? "the top beam" : "the lowest beam"}.`, `${power(down ? U : V, n)} = ${num((down ? U : V) ** n)}`),
        ],
        solution: [`Spin ${spin(n)} is made of 2 × ${spin(n)} = ${n} halves, and in the top state all of them are up.`, `A half ${down ? "flips" : "stays up"} with ${down ? "sin²(θ/2) = (1 − cos θ)/2" : "cos²(θ/2) = (1 + cos θ)/2"} = ${num(p)}.`, `For the ${down ? "lowest" : "top"} beam ${n === 2 ? "both" : `all ${n}`} must ${down ? "flip" : "stay"}: ${power(p, n)} = ${num(p ** n)}.`, `Of ${num(N)} ${things} that is ${num(v)}.`],
        sense: "The more halves there are, the harder it gets that all of them do the same.",
        proof: () => N * tilted(n, 0, t.c)[down ? n : 0] ** 2,
      });
    }
    if (level === 2) {
      if (r.chance(0.3)) {
        const n = r.pick([10, 12, 16, 20, 24, 30, 40, 50, 60]), v = (n / 2) * t.c, lean = t.deg;
        if (t.c === 0) return null;
        return either(r, "", "What does one half bring on average? It is up with (1 + cos θ)/2 and down with the rest.", {
          question: `A large molecule has the spin ${spin(n)}. It is in its top state, m = ${signed(n)}. You measure m with a machine that is tilted by ${cosOf(t)}, on very many such molecules. What is the average of m?`,
          right: { value: v, why: `Each of the ${n} halves is up with ${num(U)} and down with ${num(V)}, so on average it brings ½ × (${num(U)} − ${num(V)}) = ${num(t.c / 2)}. Together ${num(v)}, which is j cos θ.` },
          wrong: [
            miss((n / 2) * U, "one-way-only", "You counted only the halves that are up. The ones that are down bring −½ each.", `${spin(n)} × ${num(U)} = ${num((n / 2) * U)}`),
            miss(n * t.c, "j-is-a-count", `You counted one unit for each of the ${n} halves. A half brings only ½.`, `${n} × ${num(t.c)} = ${num(n * t.c)}`),
            miss((n / 2) * (1 - lean / 90), "evenly-with-angle", "You let the average fall evenly with the angle. It follows the cosine.", `1 − ${num(lean)}/90 = ${num(1 - lean / 90)}`),
            miss((n / 2) * t.c * t.c, "whole-angle", "You used cos² θ as the chance of a half. The chance is (1 + cos θ)/2, and the average then goes as cos θ.", `${spin(n)} × ${num(t.c * t.c)} = ${num((n / 2) * t.c * t.c)}`),
          ],
          solution: [`The molecule is like ${n} halves, all up.`, `Seen from the tilted machine, each is up with (1 + cos θ)/2 = ${num(U)} and down with ${num(V)}.`, `On average a half brings ½ × ${num(U)} − ½ × ${num(V)} = ${num(t.c / 2)}.`, `${n} of them bring ${num(v)}. That is j cos θ = ${spin(n)} × ${num(t.c)}.`],
          sense: "It is just what an ordinary arrow of length j would show. With many halves nearly every single result lies close to it.",
          proof: () => { const a = tilted(n, 0, t.c); return a.reduce((sum, x, k) => sum + (n / 2 - k) * x * x, 0); },
        });
      }
      const n = r.int(2, 6), k = r.int(1, n - 1), C = picks(n, k), one = U ** (n - k) * V ** k, v = N * C * one, line = (x: number, m: number) => (m === 1 ? num(x) : power(x, m));
      if (v < 15 || (t.c === 0 && r.chance(0.6))) return null;
      return either(r, things, `${k === 1 ? "One half" : `${k} halves`} must flip. In how many ways can ${k === 1 ? "it" : "they"} be picked out of ${n}?`, {
        question: `${num(N)} ${things} of spin ${spin(n)} are in the top state, m = ${signed(n)}. The machine is tilted by ${cosOf(t)}. How many are found in the beam with m = ${signed(n - 2 * k)}, on average?`,
        right: { value: v, why: `${k === 1 ? "One of the" : `${k} of the`} ${n} halves must flip, and there are ${C} ways to pick ${k === 1 ? "it" : "them"}. Each way has the chance ${num(one, 4)}. So ${C} × ${num(one, 4)} × ${num(N)} = ${num(v, 4)}.` },
        wrong: [
          miss(N * one, "one-way-only", `That is one way only. Any ${k === 1 ? "one" : k} of the ${n} halves can flip.`, `${line(U, n - k)} × ${line(V, k)} = ${num(one, 4)}`),
          miss(N * C * V ** (n - k) * U ** k, "other-share", `You exchanged the two chances. That is the beam with m = ${signed(2 * k - n)}.`, `${C} × ${line(V, n - k)} × ${line(U, k)} = ${num(C * V ** (n - k) * U ** k)}`),
          miss(N / (n + 1), "equal-shares", `There are ${n + 1} beams, but they do not get equal shares.`, `${num(N)} / ${n + 1} = ${num(N / (n + 1))}`),
          ...(C * C * one < 0.98 ? [miss(N * C * C * one, "wrong-order", `You added the ${C} amplitudes and then squared, and that brings ${C} × ${C}. But the ${C} orders are different ends for the halves. Square each one, then add.`, `${C} × ${C} × ${num(one, 4)} = ${num(C * C * one, 4)}`)] : []),
          miss(N * C * (t.c * t.c) ** (n - k) * (1 - t.c * t.c) ** k, "whole-angle", "You used cos² θ for the chance to stay up. For a half it is (1 + cos θ)/2.", `cos² θ = ${num(t.c * t.c)}`),
        ],
        solution: [`Spin ${spin(n)} is ${n} halves, all up. Each half brings ½ up or down, so m = ${signed(n - 2 * k)} means ${n - k} up and ${k} down.`, `A half stays up with (1 + cos θ)/2 = ${num(U)} and flips with ${num(V)}.`, `One order, with certain halves flipped: ${line(U, n - k)} × ${line(V, k)} = ${num(one, 4)}.`, `There are ${C} such orders, and they are different ends. So their chances add: ${C} × ${num(one, 4)} = ${num(C * one, 4)}.`, `Of ${num(N)} ${things} that is ${num(v, 4)}.`],
        sense: `All ${n + 1} beams together get everything, so no beam can have more than ${num(N)}.`,
        proof: () => N * tilted(n, 0, t.c)[k] ** 2,
      });
    }
    const which = r.int(0, 4);
    if (which === 0) {
      const n = r.int(2, 8), P = U ** n, wrongN = n / 2;
      if (P < 0.03 || t.c === 0) return null;
      return either(r, "°", `How many halves are there? Which chance must one half have, so that all of them together give this?`, {
        question: `${capital(things)} of spin ${spin(n)} are in their top state and fly into a tilted machine. ${num(100 * P)}% of them are found in its top beam. By what angle is it tilted?`,
        right: { value: t.deg, why: `Spin ${spin(n)} is ${n} halves, so one half stays up with the ${n === 2 ? "square root" : `${n}th root`} of ${num(P)}, which is ${num(U)}. Then cos θ = 2 × ${num(U)} − 1 = ${num(t.c)}.`.replace(/3th/g, "third") },
        wrong: [
          miss((Math.acos(U) * 180) / Math.PI, "whole-angle", `You set cos θ equal to ${num(U)}. But that is cos²(θ/2), and so (1 + cos θ)/2.`, `cos θ = ${num(U)}`),
          miss((Math.acos(Math.sqrt(U)) * 180) / Math.PI, "other-share", "That is θ/2, the half angle. The machine is tilted by the whole one.", `cos(θ/2) = ${num(Math.sqrt(U))}`),
          ...(wrongN >= 1 && 2 * P ** (1 / wrongN) - 1 > -1 ? [miss((Math.acos(2 * P ** (1 / wrongN) - 1) * 180) / Math.PI, "j-is-a-count", `You worked with ${spin(n)} halves. There are ${n}.`, `One half: ${num(P ** (1 / wrongN))}`)] : []),
          miss(180 * (1 - P), "evenly-with-angle", "You let the share fall evenly from 0° to 180°.", `180° × (1 − ${num(P)}) = ${num(180 * (1 - P))}°`),
        ],
        solution: [`Spin ${spin(n)} is made of ${n} halves, and all of them must stay up.`, `So the chance of one half, multiplied by itself ${n} times, is ${num(P)}. That gives ${num(U)} for one half.`, `One half stays up with (1 + cos θ)/2 = ${num(U)}. So cos θ = ${num(t.c)}.`, `The angle with this cosine is ${num(t.deg)}°.`],
        sense: t.c > 0 ? "The tilt is below 90°, since one half still stays up more often than not." : "One half flips more often than not, so the tilt must be more than 90°.",
        proof: () => solve((deg) => tilted(n, 0, Math.cos((deg * Math.PI) / 180))[0] ** 2 - P, 1, 179),
      });
    }
    if (which === 1) {
      const n = r.int(2, 9), P = U ** n;
      if (P < 0.005) return null;
      return either(r, "", "How often must you multiply the chance of one half by itself to get this? That is the number of halves.", {
        question: `A beam of ${things} is prepared in the top state, but nobody knows their spin. A machine tilted by ${cosOf(t)} finds ${num(100 * P)}% of them in its top beam. What is the spin j?`,
        right: { value: n / 2, why: `One half stays up with ${num(U)}. Multiplied by itself ${n} times, that is ${num(P)}. So there are ${n} halves, and j = ${spin(n)}.` },
        wrong: [
          miss(n, "j-is-a-count", `${n} is the number of halves. Each has the spin ½, so j is half as much.`, `${power(U, n)} = ${num(P)}`),
          miss((n + 1) / 2, "j-is-a-count", `With this spin there would be ${n + 1} halves, one too many. The number of beams, 2j + 1, is ${n + 1}.`, `2j = ${n + 1}`),
          miss((1 / P - 1) / 2, "equal-shares", "You took the top beam as one of 2j + 1 equal shares. The beams are not equally strong.", `2j + 1 = 1 / ${num(P, 4)} = ${num(1 / P, 4)}`),
          miss((n - 1) / 2, "j-is-a-count", `With this spin there would be only ${many(n - 1, "half", "halves")}. Count the factors, and not the signs between them.`),
        ].filter((w) => (w.value as number) > 0.4),
        solution: [`One half stays up with (1 + cos θ)/2 = ${num(U)}.`, "For the top beam all halves must stay up, so multiply until you get the right number.", `${power(U, n)} = ${num(P)}. So there are ${n} halves.`, `2j = ${n}, and j = ${spin(n)}.`],
        sense: `Such a spin has ${n + 1} beams. You found it by looking at one of them.`,
        proof: () => { let best = 0, near = Infinity; for (let k = 1; k <= 14; k++) { const off = Math.abs(tilted(k, 0, t.c)[0] ** 2 - P); if (off < near) { near = off; best = k; } } return best / 2; },
      }, asSpin);
    }
    // Ups and downs mixed: several ways to the same end.
    const [a, b] = r.pick([[1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [2, 2], [4, 1], [3, 2], [2, 3]] as const), n = a + b, u = Math.sqrt(U), s = Math.sqrt(V);
    const ways = (x: number, y: number) => Array.from({ length: Math.min(a, b) + 1 }, (_, k) => picks(a, k) * picks(b, k) * x ** (n - 2 * k) * y ** (2 * k)), terms = ways(u, s), sum = (list: number[]) => list.reduce((all, x, k) => all + (k % 2 ? -x : x), 0);
    const A = sum(terms), v = 100 * A * A, whole2 = sum(ways(Math.abs(t.c), Math.sqrt(1 - t.c * t.c)));
    if (v < 1) return null;
    const how = (k: number) => `${picks(a, k) * picks(b, k) === 1 ? "" : `${picks(a, k) * picks(b, k)} × `}${[...(n - 2 * k ? [`${num(u, 4)}${n - 2 * k > 1 ? "²³⁴⁵"[n - 2 * k - 2] : ""}`] : []), ...(k ? [`${num(s, 4)}${"²⁴"[k - 1]}`] : [])].join(" × ")} = ${num(terms[k], 4)}`;
    const signs = terms.map((x, k) => `${k === 0 ? "" : k % 2 ? "− " : "+ "}${num(x, 4)}`).join(" ");
    return either(r, "%", "List the ways: all stay, or an up and a down both flip. Give each an amplitude with its sign, and add before you square.", {
      question: `${capital(things)} of spin ${spin(n)} are in the state m = ${signed(a - b)}. The machine is tilted by ${cosOf(t)}. What is the chance, in percent, to find them in the beam m = ${signed(a - b)} again? (cos(θ/2) = ${num(u, 4)} and sin(θ/2) = ${num(s, 4)}.)`,
      right: { value: v, why: `${capital(many(a, "half", "halves"))} up and ${b} down, before and after. All stay, or as many ups as downs flip: ${signs} = ${num(A, 4)}. Squared that is ${num(A * A, 4)}.` },
      wrong: [
        ...(terms.reduce((all, x) => all + x * x, 0) < 1 ? [miss(100 * terms.reduce((all, x) => all + x * x, 0), "wrong-order", "You squared each way by itself. But the end is the same, and nothing tells which halves have flipped. Add first, with the signs.", `${terms.map((x) => `${num(x, 4)}²`).join(" + ")} = ${num(terms.reduce((all, x) => all + x * x, 0), 4)}`)] : []),
        miss(100 * terms[0] ** 2, "one-way-only", "You counted only the way in which all halves stay. An up and a down can also both flip.", `${num(terms[0], 4)}² = ${num(terms[0] ** 2, 4)}`),
        miss(100 * Math.abs(A), "amplitude-not-chance", `${num(Math.abs(A), 4)} is the size of the amplitude. Square it.`, `${signs} = ${num(A, 4)}`),
        miss(100 * whole2 * whole2, "whole-angle", "You used cos θ and sin θ. A half goes by half the angle."),
        miss(100 / (n + 1), "equal-shares", `There are ${n + 1} beams, but they do not get equal shares.`, `100 / ${n + 1} = ${num(100 / (n + 1))}`),
      ],
      solution: [
        `m = ${signed(a - b)} with ${n} halves means ${a} up and ${b} down. Every order counts alike, so begin with any one of them.`,
        `All stay: ${how(0)}.`,
        `One up and one down flip, ${many(a * b, "way")}: ${how(1)}. The up that flips brings a minus sign.`,
        ...(terms.length > 2 ? [`Two ups and two downs flip: ${how(2)}. Two minus signs make a plus.`] : []),
        `The end is the same, so add the amplitudes: ${signs} = ${num(A, 4)}.`,
        `Square it: ${num(A * A, 4)}, which is ${num(v, 4)}%.`,
      ],
      sense: "With no tilt all halves stay, and the chance is 100%. The ways partly cancel, so it falls quickly when you tilt.",
      proof: () => 100 * tilted(n, b, t.c)[b] ** 2,
    });
  },
};

/** Real nuclei and twice their spin. */
const NUCLEI = [["hydrogen-1", 1], ["iron-57", 1], ["deuterium", 2], ["lithium-6", 2], ["nitrogen-14", 2], ["lithium-7", 3], ["beryllium-9", 3], ["boron-11", 3], ["sodium-23", 3], ["chlorine-35", 3], ["potassium-39", 3], ["rubidium-87", 3], ["gold-197", 3], ["oxygen-17", 5], ["aluminum-27", 5], ["manganese-55", 5], ["rubidium-85", 5], ["iodine-127", 5], ["boron-10", 6], ["sodium-22", 6], ["vanadium-51", 7], ["cobalt-59", 7], ["cesium-133", 7], ["holmium-165", 7], ["tantalum-181", 7], ["uranium-235", 7], ["potassium-40", 8], ["krypton-83", 9], ["strontium-87", 9], ["niobium-93", 9], ["indium-115", 9], ["bismuth-209", 9], ["cobalt-60", 10], ["vanadium-50", 12], ["lutetium-176", 14]] as const;
/** How many states have each m, for several spins together. The key is twice m. */
function byM(parts: readonly number[]): Map<number, number> {
  let all = new Map([[0, 1]]);
  for (const j of parts) {
    const next = new Map<number, number>();
    for (const [m, ways] of all) for (let k = -j; k <= j; k += 2) next.set(m + k, (next.get(m + k) ?? 0) + ways);
    all = next;
  }
  return all;
}
/** The totals, found only by counting states: take a whole ladder away from the top, and look what is left. */
function laddersLeft(parts: readonly number[]): number[] {
  const left = byM(parts), found: number[] = [];
  for (let top = Math.max(...left.keys()); top >= 0; top--) while ((left.get(top) ?? 0) > 0) { found.push(top); for (let m = -top; m <= top; m += 2) left.set(m, left.get(m)! - 1); }
  return found;
}
/** The totals of two spins by the rule of the lesson. */
const totals = (a: number, b: number): number[] => Array.from({ length: Math.min(a, b) + 1 }, (_, k) => a + b - 2 * k);
const spins = (list: readonly number[]): string => listed(list.map(spin));

const addingSpins: Idea = {
  id: "adding-spins", name: "Count positions and put spins together",
  spot: "You are asked how many beams or states there are, or which total spins two or more parts can have.",
  teach: [
    "Take two dice of your own. One shows +1, 0 or −1, the other +½ or −½. Write down every sum. There are 3 × 2 = 6 of them: 3/2, ½, ½, −½, −½ and −3/2.",
    "Now tidy up. A thing of spin 3/2 is a complete ladder, with one rung each at 3/2, ½, −½ and −3/2. Take this ladder out of the heap. What is left? One ½ and one −½. That is a complete ladder too, the ladder of a spin ½. So spin 1 and spin ½ make 3/2 or ½, and nothing else fits.",
    "It goes like this for any two spins. The longest ladder reaches up to the sum. The next one starts one rung lower, and so on, down to the difference of the two. Whole steps only, and each total once.",
    "And one ladder has 2j + 1 rungs. From j down to −j there are 2j steps, and a ladder with 2j steps has one rung more. So you can always check: the rungs of all ladders together must be as many as the states you began with.",
  ],
  see: {
    demo: { plot: "magnetlevels" },
    guess: "A magnet spreads the positions of an atom apart, each to its own energy. Set j to ½, then 1, 3/2 and 2, and count the lines. Before you do: how many will there be for 3/2? And what does j = 0 do?",
    saw: "Two, three, four and five lines, always 2j + 1. For j = 0 there is a single line that does not split, because it has only the one position. The steps are equally high, for m always goes down by one whole unit.",
  },
  plan: [
    "One spin j has 2j + 1 positions, from m = j down to −j in whole steps.",
    "Two spins together have (2j₁ + 1) × (2j₂ + 1) states.",
    "The totals go from the sum down to the difference, in whole steps, each once.",
    "Three or more: put two together first, then add the next one to each of their totals.",
    "Check: the positions of all totals together must give the number of states.",
  ],
  say: {
    ask: "Why can two spins of ½ make 1 or 0, but never ½?",
    points: ["Each brings +½ or −½ to m", "The sums are 1, 0, 0 and −1, never a half", "A total of 1 needs m = 1, 0 and −1", "What is left over is one state with m = 0, and that is a total of 0"],
    model: "I write down the m of all four states: up up is 1, up down and down up are 0, down down is −1. A total of ½ would need states with m = ½ and −½, and there are none. A total of 1 needs one state each at 1, 0 and −1. I take these out, and one state with 0 is left. That is a total of 0. So 1 or 0, and all four states are used up.",
  },
  step: "One and a half",
  before: { lesson: "spin-one", what: "how a beam of spin one splits into three" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [name, j] = r.pick(NUCLEI), which = r.int(0, 2);
      if (which === 0) return either(r, "beams", "From m = j down to −j in whole steps. Count the places, not the steps.", {
        question: `A nucleus of ${name} has spin ${spin(j)}. A beam of such nuclei goes through a strong uneven magnet that sorts them by m. Into how many beams does it split?`,
        right: { value: j + 1, why: `There are 2j + 1 positions, and 2 × ${spin(j)} + 1 = ${j + 1}.` },
        wrong: [
          miss(j, "j-is-a-count", `${j} is 2j, the number of steps from the top to the bottom. There is one place more than steps.`, `2 × ${spin(j)} = ${j}`),
          miss(j / 2 + 1, "j-is-a-count", "You counted j + 1. That leaves out the positions below zero, or half of them.", `${spin(j)} + 1 = ${num(j / 2 + 1)}`),
          miss(2 * (j + 1), "j-is-a-count", "You counted every position twice. Up and down are already both among the 2j + 1.", `2 × ${j + 1} = ${2 * (j + 1)}`),
        ],
        solution: [`The possible m go from ${signed(j)} down to ${signed(-j)} in whole steps.`, `From top to bottom that is 2j = ${j} ${j === 1 ? "step" : "steps"}.`, `${capital(many(j, "step"))} ${j === 1 ? "has" : "have"} ${j + 1} places. So there are ${j + 1} beams.`],
        sense: "An electron has j = ½ and splits into two beams, as 2 × ½ + 1 says.",
        proof: () => { let places = 0; for (let m = -j; m <= j; m += 2) places++; return places; },
      });
      if (which === 1) return either(r, "", "The number of beams is 2j + 1. Go backward.", {
        question: `A beam of ${name} nuclei goes through a strong uneven magnet and splits into ${j + 1} beams. What is the spin j of these nuclei?`,
        right: { value: j / 2, why: `2j + 1 = ${j + 1}, so 2j = ${j} and j = ${spin(j)}.` },
        wrong: [
          miss((j + 1) / 2, "j-is-a-count", "You halved the number of beams. First take 1 away, for there is one beam more than steps.", `${j + 1} / 2 = ${num((j + 1) / 2)}`),
          miss(j, "j-is-a-count", `${j} is the number of steps, and that is 2j.`, `${j + 1} − 1 = ${j}`),
          miss(j + 1, "j-is-a-count", "That is the number of positions, 2j + 1, and not the spin itself."),
        ],
        solution: [`${j + 1} beams have ${j} ${j === 1 ? "step" : "steps"} between the highest and the lowest.`, `The steps go from m = j down to −j, so 2j = ${j}.`, `j = ${spin(j)}.`],
        sense: j % 2 ? "An even number of beams means a spin with a half in it. There is no beam at m = 0." : "An odd number of beams means a whole spin. One beam goes straight on, with m = 0.",
        proof: () => { for (let twice = 0; twice < 40; twice++) if ((byM([twice]).size) === j + 1) return twice / 2; return -1; },
      }, asSpin);
      const list = (all: readonly number[]) => spins(all), right = laddersLeft([j, 1]), text = list(totals(j, 1));
      const run = Array.from({ length: Math.floor((j + 1) / 2) + 1 }, (_, k) => j + 1 - 2 * k), halves = [j + 1, j, j - 1];
      return {
        question: `${name === "hydrogen-1" || name === "deuterium" ? `An atom of ${name} has a nucleus with spin ${spin(j)} and one electron with spin ½. The electron` : `All electrons but one have been torn from an atom of ${name}. Its nucleus has spin ${spin(j)}. The last electron has spin ½ and`} does not go around the nucleus. Which total spins can the two have together?`,
        right: { text, value: text, why: `From the sum, ${spin(j)} + ½ = ${spin(j + 1)}, down to the difference, ${spin(j)} − ½ = ${spin(j - 1)}. That is one whole step.` },
        wrong: [
          { text: `Only ${spin(j + 1)}`, value: "sum", why: `Then there would be ${j + 2} states. But ${j + 1} positions times 2 make ${2 * (j + 1)}.`, mistake: "like-sticks", work: [`${spin(j)} + ½ = ${spin(j + 1)}`] },
          { text: list(halves), value: list(halves), why: "The totals go down in whole steps. The m of the two is always a sum of the same kind, with a half in it or without.", mistake: "like-sticks", work: ["Down from the sum in half steps"] },
          ...(run.length > 3 ? [{ text: `${spins(run.slice(0, 2))}, and on down to ${spin(run[run.length - 1])}`, value: "run", why: `With its two positions the electron allows only two totals. These two already use up all ${2 * (j + 1)} states.`, mistake: "like-sticks", work: ["Down from the sum as far as it goes"] }] : []),
        ],
        solution: [`Largest total: both as parallel as possible, ${spin(j)} + ½ = ${spin(j + 1)}.`, `Smallest total: the difference, ${spin(j - 1)}. Between them there is one whole step, so there are just these two.`, `Check the states: ${j + 1} × 2 = ${2 * (j + 1)}, and ${j + 2} + ${j} = ${2 * (j + 1)}.`],
        sense: "The two totals have slightly different energies. In ordinary hydrogen and cesium the jumps between them give radio waves, and those of cesium run our clocks.",
        proof: () => spins(right),
      };
    }
    if (level === 2) {
      const [[na, a], [nb, b]] = r.some(NUCLEI.filter((n) => n[1] < 11), 2), which = r.int(0, 4), low = Math.abs(a - b), top = a + b, all = totals(a, b), states = (a + 1) * (b + 1);
      const setup = `Take a nucleus of ${na}, spin ${spin(a)}, and a nucleus of ${nb}, spin ${spin(b)}, together.`, check = `Check: ${all.map((x) => x + 1).join(" + ")} = ${states} positions, and ${a + 1} × ${b + 1} = ${states} states.`;
      const rule = `The totals go from the sum ${spin(a)} + ${spin(b)} = ${spin(top)} down to the difference ${spin(low)}, in whole steps${all.length > 1 ? `: ${spins(all)}` : ""}.`;
      if (which === 0) return either(r, "states", "Each position of the one goes with every position of the other.", {
        question: `${setup} How many states do the two spins have together?`,
        right: { value: states, why: `The first has ${a + 1} positions, the second ${b + 1}, and every one goes with every other: ${a + 1} × ${b + 1} = ${states}.` },
        wrong: [
          miss(a + b + 2, "one-way-only", "You added. But each position of the one can go with every position of the other.", `${a + 1} + ${b + 1} = ${a + b + 2}`),
          miss(top + 1, "like-sticks", `Those are only the states of the largest total, ${spin(top)}.`, `2 × ${spin(top)} + 1 = ${top + 1}`),
          miss(a * b, "j-is-a-count", "You used 2j for the number of positions. It is 2j + 1.", `${a} × ${b} = ${a * b}`),
        ],
        solution: [`Positions of the first: 2 × ${spin(a)} + 1 = ${a + 1}.`, `Positions of the second: 2 × ${spin(b)} + 1 = ${b + 1}.`, `Together ${a + 1} × ${b + 1} = ${states}.`, `By totals, ${spins(all)}: ${all.map((x) => x + 1).join(" + ")} = ${states}. No state gets lost.`],
        sense: "The number stays the same, whether you name the states by the two m or by the total.",
        proof: () => laddersLeft([a, b]).reduce((sum, x) => sum + x + 1, 0),
      });
      if (which === 1) return either(r, "", "From the sum down to the difference in whole steps. How many places are that?", {
        question: `${setup} How many different total spins can the two have?`,
        right: { value: all.length, why: `${rule} That makes ${all.length}.` },
        wrong: [
          miss(top + 1, "other-share", `That is the number of positions of the largest total, ${spin(top)}.`, `2 × ${spin(top)} + 1 = ${top + 1}`),
          miss(all.length - 1, "j-is-a-count", "You counted the steps between the totals, and not the totals.", `${spin(top)} − ${spin(low)} = ${all.length - 1}`),
          miss(Math.floor(top / 2) + 1, "like-sticks", `You went on down to ${top % 2 ? "½" : "0"}. The totals end at the difference of the two.`, `${spin(top)} down to ${top % 2 ? "½" : "0"}`),
          miss(1, "like-sticks", "The sum is only the largest total. Then there would be too few states."),
          miss(states, "other-share", "That is the number of states. Each total has several of them.", `${a + 1} × ${b + 1} = ${states}`),
        ].filter((w) => (w.value as number) > 0),
        solution: [`Largest total: ${spin(a)} + ${spin(b)} = ${spin(top)}.`, `Smallest total: the difference, ${spin(low)}.`, `In whole steps: ${spins(all)}. That makes ${all.length}.`, check],
        sense: "It is always as many as the smaller spin has positions, because the smaller one can be set in that many ways against the larger.",
        proof: () => new Set(laddersLeft([a, b])).size,
      });
      if (which === 2) {
        if (low === 0) return null;
        return either(r, "", "The smallest total is where the two work against each other as far as they can.", {
          question: `${setup} What is the smallest total spin that the two can have?`,
          right: { value: low / 2, why: `The totals end at the difference of the two spins: ${spin(Math.max(a, b))} − ${spin(Math.min(a, b))} = ${spin(low)}.` },
          wrong: [
            miss(top / 2, "other-share", "That is the largest total, with both parallel.", `${spin(a)} + ${spin(b)} = ${spin(top)}`),
            miss(low / 2 + 1, "j-is-a-count", "You stopped one step early. The way down has as many steps as the smaller spin has halves."),
            miss(low === 1 ? 1 : 0.5, "like-sticks", `So small a total would need states that are not there. The larger spin cannot be balanced fully by the smaller one.`),
            miss(low, "j-is-a-count", `${low} is the difference counted in halves. In units of ħ it is half as much.`, `${a > b ? `${a} − ${b}` : `${b} − ${a}`} = ${low}`),
          ],
          solution: ["Begin at the sum and go down. Each step the smaller spin gives up one unit against the larger.", `The smaller one, ${spin(Math.min(a, b))}, has ${Math.min(a, b)} ${Math.min(a, b) === 1 ? "step" : "steps"} to give. So go from ${spin(top)} down by ${Math.min(a, b)}.`, `That is ${spin(low)}, the difference of the two.`, check],
          sense: "Only two equal spins can cancel to 0.",
          proof: () => Math.min(...laddersLeft([a, b])) / 2,
        }, asSpin);
      }
      if (which === 3) {
        const M = r.pick(all.filter((x) => x > 0)), ways = byM([a, b]).get(M)!, fromTop = (top - M) / 2;
        if (!M || fromTop < 1) return null;
        return either(r, "states", "Begin at the highest m. How many ways are there there, and how many one step lower?", {
          question: `${setup} In how many of their states is the m of the two together ${signed(M)}?`,
          right: { value: ways, why: `The first can have given up 0, 1, 2 or more units, and the second the rest of the ${fromTop}. That makes ${ways} ways.` },
          wrong: [
            miss(fromTop, "j-is-a-count", "You counted the steps down from the top. There is one way more than steps, for the first can also give up none.", `${spin(top)} − ${spin(M)} = ${fromTop}`),
            miss(1, "one-way-only", `That is so only for the highest m, ${signed(top)}. Lower down the units can be shared in several ways.`),
            miss(states, "other-share", `That is the number of all their states, with every m.`, `${a + 1} × ${b + 1} = ${states}`),
            miss(M + 1, "other-share", `That is the number of positions of the one total ${spin(M)}.`, `2 × ${spin(M)} + 1 = ${M + 1}`),
          ],
          solution: [`The highest m is ${signed(top)}, with both at their top.`, `For ${signed(M)} the two together must give up ${fromTop} ${fromTop === 1 ? "unit" : "units"}.`, `The first can give up from 0 to ${a} and the second from 0 to ${b}. The ways to share: first ${listed(Array.from({ length: ways }, (_, k) => String(Math.max(0, fromTop - b) + k)))}, second the rest.`, `So there are ${ways} states. By totals it is the same: ${listed(all.filter((x) => x >= M).map(spin))} ${all.filter((x) => x >= M).length === 1 ? "has" : "each have"} one state with this m.`],
          sense: "One step down from the top there is always one way more, until the smaller spin has nothing left to give.",
          proof: () => all.filter((x) => x >= M).length,
        });
      }
      const text = spins(all), down = Array.from({ length: Math.floor(top / 2) + 1 }, (_, k) => top - 2 * k), half = Array.from({ length: top - low + 1 }, (_, k) => top - k), short = totals(a, b).slice(0, -1);
      if (all.length > 5 || all.length < 2) return null;
      return {
        question: `${setup} Which total spins can the two have?`,
        right: { text, value: text, why: `${rule} They use up all ${states} states.` },
        wrong: [
          ...(down.length !== all.length && down.length < 7 ? [{ text: spins(down), value: spins(down), why: `You went on below the difference. These totals would need ${down.reduce((sum, x) => sum + x + 1, 0)} states, and there are only ${states}.`, mistake: "like-sticks" }] : []),
          { text: `Only ${spin(top)}`, value: "sum", why: `That total has ${top + 1} states, and there are ${states}. The others must belong to something.`, mistake: "like-sticks" },
          ...(half.length < 8 ? [{ text: spins(half), value: spins(half), why: "The steps are whole ones. The m of the two together is either always whole or always has a half in it.", mistake: "like-sticks" }] : []),
          ...(short.length > 1 ? [{ text: spins(short), value: spins(short), why: `One total is missing. These have only ${short.reduce((sum, x) => sum + x + 1, 0)} states, and there are ${states}.`, mistake: "j-is-a-count" }] : []),
        ],
        solution: [`Largest: ${spin(a)} + ${spin(b)} = ${spin(top)}. Smallest: the difference, ${spin(low)}.`, `Whole steps from one to the other: ${text}.`, check],
        sense: "Counting the states is a test that finds every mistake of this kind.",
        proof: () => spins(laddersLeft([a, b])),
      };
    }
    const parts: readonly number[] = r.pick([[1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1, 1], [2, 1, 1], [3, 1, 1], [4, 1, 1], [5, 1, 1], [7, 1, 1], [2, 2, 1], [3, 2, 1], [4, 2, 1], [5, 2, 1], [2, 2, 2], [3, 2, 2], [3, 3, 1], [3, 3, 2], [4, 2, 2], [4, 3, 1], [5, 3, 1], [2, 1, 1, 1], [3, 1, 1, 1], [2, 2, 1, 1]] as const);
    /** Family after family, as one does by hand. */
    const chain: number[][] = [[parts[0]]];
    for (const j of parts.slice(1)) chain.push(chain[chain.length - 1].flatMap((x) => totals(x, j)).toSorted((x, y) => y - x));
    const end = chain[chain.length - 1], J = r.pick([...new Set(end)]), times = end.filter((x) => x === J).length, m = byM(parts).get(J)!, all = parts.reduce((x, j) => x * (j + 1), 1), inAll = r.chance(0.35), v = inAll ? times * (J + 1) : times;
    if (times === 1 && (inAll || r.chance(0.8))) return null;
    const family = (list: readonly number[]) => listed([...new Set(list)].map((x) => { const n = list.filter((y) => y === x).length; return n === 1 ? spin(x) : `${spin(x)} (${n} times)`; }));
    const story = parts.every((j) => j === 1) ? `${capital(["three", "four", "five"][parts.length - 3])} electrons, each with spin ½, sit in ${["three", "four", "five"][parts.length - 3]} different places of a crystal` : `A molecule holds ${parts.length === 3 ? "three" : "four"} things with spin, ${spins(parts)}`;
    return either(r, inAll ? "states" : "", `Put the first two together. Then add the next spin to each of their totals.`, {
      question: `${story}. ${inAll ? `How many of all their ${num(all)} states have the total spin ${spin(J)}?` : `Put them together one after the other. How many times does the total spin ${spin(J)} turn up?`}`,
      right: { value: v, why: `One after the other the totals come out as ${family(end)}. So ${spin(J)} turns up ${many(times, "time")}${inAll ? `, each time with ${J + 1} ${J === 0 ? "state" : "states"}: ${times} × ${J + 1} = ${v}` : ""}.` },
      wrong: [
        miss(inAll ? J + 1 : 1, "one-way-only", inAll ? `That is one family with this total. There are ${times} of them.` : "Each total comes once only when there are two parts. With three or more it can be reached in several ways.", inAll ? `2 × ${spin(J)} + 1 = ${J + 1}` : "Each total once"),
        miss(m, "other-share", `That is the number of states with m = ${signed(J)}. Some of them belong to larger totals.`, `States with m = ${signed(J)}: ${m}`),
        miss(inAll ? times : times * (J + 1), "other-share", inAll ? `That is how many families there are. Each has ${J + 1} ${J === 0 ? "state" : "states"}.` : `That is the number of states with this total. Each family has ${J + 1}.`, `${times} × ${J + 1} = ${times * (J + 1)}`),
        miss(end.length, "other-share", "That is the number of all families, with every total."),
      ],
      solution: [
        ...chain.slice(1).map((list, k) => `${k === 0 ? `The first two, ${spin(parts[0])} and ${spin(parts[1])}, make` : `Add ${an(`spin ${spin(parts[k + 1])}`).replace(/^an? /, "a ")} to each of these, from the sum down to the difference:`} ${family(list)}.`),
        `${spin(J)} turns up ${many(times, "time")}${inAll ? `, and each family has ${J + 1} ${J === 0 ? "state" : "states"}. ${times} × ${J + 1} = ${v}` : ""}.`,
        ...(chain.length < 5 ? [`Check: all families together have ${end.map((x) => x + 1).join(" + ")} = ${num(all)} states, as many as ${parts.map((j) => j + 1).join(" × ")}.`] : []),
      ],
      sense: "It does not matter in which order you put them together. The number comes out the same.",
      // Another way: states with m = J, less those with m one higher. Every larger total has one of each.
      proof: () => { const n = m - (byM(parts).get(J + 2) ?? 0); return inAll ? n * (J + 1) : n; },
    });
  },
};

/** The amplitude from m = 0 to m′ = 0 for spins 0 to 4, as in the lesson and its graph. */
const LEGENDRE = [() => 1, (c: number) => c, (c: number) => (3 * c * c - 1) / 2, (c: number) => (5 * c ** 3 - 3 * c) / 2, (c: number) => (35 * c ** 4 - 30 * c * c + 3) / 8];
const FORMULA = ["1", "cos θ", "(3 cos² θ − 1)/2", "(5 cos³ θ − 3 cos θ)/2", "(35 cos⁴ θ − 30 cos² θ + 3)/8"];
/** The same amplitude from many tiny tilts. */
const tilting = (j: number, c: number) => tilted(2 * j, j, c)[j];
/** The second of two flashes, straight ahead = 1, from tiny tilts: the nucleus has m = +1 and the light takes +1 or −1. */
const second = (j: number, c: number) => { const a = tilted(2 * j, j - 1, c); return a[j - 1] ** 2 + a[j + 1] ** 2; };
const flash = (j: number, c2: number) => (j === 1 ? 1 + c2 : 1 - 3 * c2 + 4 * c2 * c2);
/** Two spinless pieces that merge for a moment, and what they are for that time. */
const MERGERS = [["Helium nuclei hit carbon nuclei and merge with them for a moment into oxygen", "helium"], ["Helium nuclei hit oxygen nuclei and merge with them for a moment into neon", "helium"], ["Helium nuclei hit magnesium nuclei and merge with them for a moment into silicon", "helium"], ["Carbon nuclei hit oxygen nuclei and merge with them for a moment into silicon", "carbon"], ["Helium nuclei hit neon nuclei and merge with them for a moment into magnesium", "helium"]] as const;

const hiddenSpin: Idea = {
  id: "hidden-spin", name: "Read the spin from the angles",
  spot: "Something short-lived falls apart, or a nucleus sends out two flashes, and the directions are counted. You are asked how many arrive at an angle, or which spin was there in between.",
  teach: [
    "Sprinkle sand on a metal plate and stroke its edge with a bow. The sand runs away from where the plate shakes and gathers along quiet lines. You need not hear the tone. The number of quiet lines tells you which one it was.",
    "A short-lived nucleus leaves such a pattern in the directions of its pieces. If two pieces without spin made it along a line, it has m = 0 about this line. If two such pieces come out along another line, it had m′ = 0 about that one. So the amplitude for the angle between the two lines is known for each spin: 1, cos θ, (3 cos² θ − 1)/2, and so on.",
    "The quiet places are where this amplitude is zero. Spin 0 has none, spin 1 has one at 90°, spin 2 has two, spin j has j of them between 0° and 180°.",
    "The counter shows squares. For spin 2 at 60° the amplitude is (3 × 0.25 − 1)/2 = −0.125, and the count is 0.0156 of the one along the beam. That is close to a quiet place, and spin 1 would give 0.25 there. One counter is enough to tell the two apart.",
  ],
  see: {
    demo: { plot: "hiddenspin" },
    guess: "Set the spin to 2 and look at 90°. Is the count there zero, small or large? Decide with the formula (3 cos² θ − 1)/2 before you look. Then find the places where nothing comes out, and compare with spin 1 and spin 3.",
    saw: "For spin 2 the count at 90° is a quarter of the one along the line, for the amplitude there is −½. The two gaps lie near 55° and 125°. Spin 1 and spin 3 have a gap at 90° itself. So one look at 90° tells you whether j is odd or even.",
  },
  plan: [
    "Pieces without spin that meet or part along a line: m = 0 about this line.",
    "Take the amplitude for the spin: 1, cos θ, (3 cos² θ − 1)/2, and so on. Put in the cosine.",
    "Square it. That is the count, compared with the one along the beam.",
    "To find an unknown spin, look for the gaps, or compare the counts for each spin that might be.",
  ],
  say: {
    ask: "How can you know the spin of a nucleus that existed for less than a trillionth of a second?",
    points: ["It was made along a line by pieces without spin, so m = 0 about this line", "Each spin sends its pieces out in its own pattern of angles", "You repeat it many times and count at many angles", "The number of gaps, or the shape of the curve, gives the spin"],
    model: "I do not look at the nucleus, I count its pieces. Two nuclei without spin met along a line, so whatever they formed had no turning about this line. When it falls apart, each spin has its own amplitude for each angle. Spin 1 sends nothing out at 90°, spin 2 nothing at 55° and 125°, and spin 0 sends the same everywhere. I repeat it a million times, draw the counts against the angle, and see which curve it is.",
  },
  step: "Detective work",
  before: { lesson: "spin-one", what: "that the middle beam of a spin one has the amplitude cos θ to be the middle beam again" },
  make: (r, level): Made | null => {
    const [story, piece] = r.pick(MERGERS), N = r.pick([400, 800, 1000, 1600, 2000, 4000, 5000, 8000, 10000]), setup = `${story}. All these nuclei have spin zero.`;
    if (level === 1) {
      const j = r.pick([1, 1, 2, 2, 2, 0]), t = r.pick(SQUARES), c2 = t.c * t.c, A = LEGENDRE[j](t.c), v = N * A * A;
      if (v < 8 || (j === 0 && r.chance(0.5))) return null;
      const line = j === 2 ? `(3 × ${square(t)} − 1)/2 = ${num(A)}` : `cos θ = ${num(t.c)}`;
      return either(r, "nuclei", j ? `The amplitude is ${FORMULA[j]}. The counter shows its square.` : "A thing of spin zero has no direction. What does that say about its pieces?", {
        question: `${setup} The state in which they merge has spin ${j}${j === 2 ? ", with the amplitude (3 cos² θ − 1)/2" : ""}, and it breaks up into the same two pieces. Along the beam a counter gets ${num(N)} ${piece} nuclei an hour. How many does the same counter get at ${t.deg === 90 ? "90°" : at(t)}, on average?`,
        right: { value: v, why: j ? `The amplitude is ${line}. Squared that is ${num(A * A, 4)}, and ${num(N)} × ${num(A * A, 4)} = ${num(v, 4)}.` : "Spin zero has no direction that it could remember. So the pieces fly off evenly, and the count is the same at every angle." },
        wrong: [
          ...(j ? [
            miss(N * Math.abs(A), "amplitude-not-chance", `${num(Math.abs(A))} is the size of the amplitude. The count goes with its square.`, `${num(N)} × ${num(Math.abs(A))} = ${num(N * Math.abs(A))}`),
            ...(j === 2 ? [miss(N * c2, "other-share", "That is the pattern of spin 1. This state has spin 2.", `${num(N)} × ${square(t)} = ${num(N * c2)}`)] : [miss(N * ((3 * c2 - 1) / 2) ** 2, "other-share", "That is the pattern of spin 2. This state has spin 1.", `((3 × ${square(t)} − 1)/2)² = ${num(((3 * c2 - 1) / 2) ** 2)}`)]),
            miss((N * (1 + c2)) / 2, "other-share", "That is the pattern for light from an atom. Light brings its own spin along, and these pieces have none.", `${num(N)} × (1 + ${square(t)})/2 = ${num((N * (1 + c2)) / 2)}`),
            miss(N, "zero-means-none", "About the beam m is 0, but the state has a spin. So the pieces do not fly off evenly."),
          ] : [
            miss(N * c2, "other-share", "That is the pattern of spin 1.", `${num(N)} × ${square(t)} = ${num(N * c2)}`),
            miss((N * (1 + c2)) / 2, "other-share", "That is the pattern for light from an atom with m = 1.", `${num(N)} × (1 + ${square(t)})/2 = ${num((N * (1 + c2)) / 2)}`),
            miss(N * (1 - Math.min(t.deg, 180 - t.deg) / 90), "evenly-with-angle", "You let the count fade with the angle. A state of spin zero has no favorite direction."),
          ]),
        ].filter((w) => (w.value as number) > 0),
        solution: ["Everything moves along the beam and nothing has a spin of its own. So the merged nucleus has m = 0 about the beam.", j ? `For spin ${j} the amplitude to have m = 0 also about the flight of the pieces is ${j === 2 ? line : `cos θ = ${num(clear(t.c))}`}.` : "For spin zero there is only m = 0, about every line. The amplitude is 1 at every angle.", j ? `The count goes with the square: ${num(A * A, 4)}. Along the beam it is 1.` : "So the counts are the same everywhere.", `${j ? `${num(N)} × ${num(A * A, 4)} = ${num(v, 4)}` : `That is ${num(N)}`} ${piece} nuclei an hour.`],
        sense: j === 2 ? "Close to 55° and 125° it would be nothing, for there the amplitude goes through zero." : j === 1 ? "At 90° it would be nothing." : "If the counts were not the same everywhere, you would know that the spin is not zero.",
        proof: () => N * tilting(j, t.c) ** 2,
      });
    }
    if (level === 2) {
      const which = r.int(0, 3);
      if (which === 0) {
        const j = r.int(0, 3), t = r.pick(SQUARES), all = [0, 1, 2, 3].map((k) => LEGENDRE[k](t.c) ** 2), count = N * all[j];
        if ([0, 1, 2, 3].some((k) => k !== j && Math.abs(all[k] - all[j]) < 0.12 * Math.max(all[k], all[j]) + 0.01) || (count < 5 && count > 0)) return null;
        return {
          question: `${setup} Then they break apart again. Along the beam a counter gets ${num(N)} ${piece} nuclei an hour, and at ${t.deg === 90 ? "90°" : at(t)}, it gets ${count < 1 ? "none" : `about ${num(count, 4)}`}. Which spin did the merged nucleus have?`.replace("90°, it", "90° it"),
          right: { text: String(j), value: j, why: `The share is ${num(all[j], 4)}. For spin ${j} the amplitude ${FORMULA[j]} is ${num(clear(round(LEGENDRE[j](t.c), 6)))} there, and its square fits.` },
          wrong: r.shuffle([0, 1, 2, 3].filter((k) => k !== j)).map((k) => (k === 0
            ? { text: "0", value: 0, why: "Then the count would be the same at every angle. That m is 0 about the beam does not mean that the spin is 0.", mistake: "zero-means-none" }
            : { text: String(k), value: k, why: `Spin ${k} would give ${num(N * all[k], 4)} there.`, mistake: j === 0 || Math.abs(Math.abs(LEGENDRE[k](t.c)) - all[j]) > 0.02 ? "other-share" : "amplitude-not-chance", work: [`${FORMULA[k]} = ${num(clear(round(LEGENDRE[k](t.c), 6)))}`, `${num(N)} × ${num(all[k], 4)} = ${num(N * all[k], 4)}`] })),
          solution: [`The share at this angle is ${count < 1 ? "0" : num(count, 4)} / ${num(N)} = ${num(clear(round(all[j], 6)), 4)}.`, `Now try the spins one after the other, squaring each amplitude. Spin 0 gives 1, spin 1 gives cos² θ = ${square(t)}.`, `Spin 2 gives ((3 cos² θ − 1)/2)² = ${num(all[2])}, and spin 3 gives ((5 cos³ θ − 3 cos θ)/2)² = ${num(clear(round(all[3], 9)))}.`, `Only spin ${j} fits.`],
          sense: "To be sure one measures at many angles. One angle can fool you where two curves cross.",
          proof: () => [0, 1, 2, 3].reduce((best, k) => (Math.abs(tilting(k, t.c) ** 2 - count / N) < Math.abs(tilting(best, t.c) ** 2 - count / N) ? k : best), 0),
        };
      }
      if (which === 1) {
        const side = r.int(0, 2), mid = r.int(0, 1), j = 2 * side + mid, half = r.chance(0.6);
        if (j < 1) return null;
        return either(r, "", "A spin j has j gaps between 0° and 180°. They lie the same way on both sides of 90°.", {
          question: `${setup} Then they break apart again. ${half ? `A counter is moved from the line of the beam, 0°, to 90°. On the way it finds ${side ? many(side, "angle") : "no angle"} below 90° where nothing arrives, and at 90° itself it finds ${mid ? "nothing either" : `plenty of ${piece} nuclei`}.` : `A counter is moved all the way from 0° to 180°. It finds ${many(j, "angle")} where nothing arrives${mid ? ", one of them at 90°" : ", and at 90° it finds plenty"}.`} What is the spin of the merged nucleus?`,
          right: { value: j, why: half ? `Beyond 90° the pattern is the same once more. So there are ${side} + ${side}${mid ? " + 1" : ""} = ${j} gaps in all, and spin j has j gaps.` : `Spin j has j gaps between 0° and 180°, so j = ${j}.` },
          wrong: [
            miss(side + mid, "one-way-only", half ? "You counted only the gaps on this side. From 90° to 180° the same ones come again." : "You counted only the gaps up to 90°. The ones beyond belong to it as well."),
            miss(j + 1, "j-is-a-count", `Between ${j} ${j === 1 ? "gap" : "gaps"} and the two ends there are ${j + 1} bright places. The spin is the number of gaps.`),
            miss(2 * j + 1, "j-is-a-count", `That is the number of positions of a spin ${j}. The gaps in the pattern are as many as j itself.`, `2 × ${j} + 1 = ${2 * j + 1}`),
            miss(2 * (side + mid), "other-share", "You counted the gap at 90° twice. It lies in the middle and has no partner."),
          ].filter((w) => (w.value as number) > 0),
          solution: ["Counting with m = 0 about the beam and about the flight of the pieces, spin j has j angles between 0° and 180° where the amplitude is zero.", half ? `Below 90° there ${side === 1 ? "is 1 gap" : `are ${side} gaps`}, so beyond 90° there ${side === 1 ? "is 1" : `are ${side}`} as well, for only cos² θ matters.` : "All of these were in reach of the counter.", `${mid ? "One more lies at 90°, as for every odd spin. " : "At 90° there is none, as for every even spin. "}Together ${j}, so the spin is ${j}.`],
          sense: `It also tells the parity: ${mid ? "odd, since cos θ comes in with odd powers" : "even, since cos θ comes in with even powers"}.`,
          proof: () => { // The spin whose amplitude, by tiny tilts, changes its sign this many times.
            for (let k = 0; k < 7; k++) { let gaps = 0, last = 1; for (let d = 2.5; d < 180; d += 5) { const now = Math.sign(tilting(k, Math.cos((d * Math.PI) / 180))); if (now !== last) gaps++; last = now; } if (gaps === j) return k; }
            return -1;
          },
        });
      }
      const j = r.int(1, 2), t = r.pick(SQUARES), c2 = t.c * t.c, W = flash(j, c2), ahead = r.chance(0.4), v = ahead ? (N * W) / 2 : N * W;
      if (t.deg === 90 || (ahead && Math.abs(c2 - 1) < 0.01)) return null;
      return either(r, "photons", j === 1 ? "After the first flash the nucleus has m = +1 or −1 along its line. How does such a state send its light?" : "The count goes as 1 − 3 cos² θ + 4 cos⁴ θ. At 90° that is 1, straight ahead it is 2.", {
        question: `A nucleus of spin zero sends out a photon, is for a moment in a state of spin ${j}, sends out a second photon and has spin zero again. One counter catches the first photon. A second counter at ${ahead ? "0°, on the line of the first photon," : "90° from the first photon"} catches ${num(N)} partners a day. How many does it catch at ${at(t)}?${j === 2 ? " (For spin 2 in between the count goes as 1 − 3 cos² θ + 4 cos⁴ θ.)" : ""}`,
        right: { value: v, why: j === 1 ? `The count goes as 1 + cos² θ = ${num(W)}, against ${ahead ? "2 straight ahead" : "1 at 90°"}. So ${num(N)} × ${ahead ? `${num(W)}/2` : num(W)} = ${num(v, 4)}.` : `1 − 3 × ${square(t)} + 4 × ${num(c2 * c2, 4)} = ${num(W, 4)}, against ${ahead ? "2 straight ahead" : "1 at 90°"}. So ${num(N)} × ${ahead ? `${num(W, 4)}/2` : num(W, 4)} = ${num(v, 4)}.` },
        wrong: [
          miss(ahead ? (N * flash(3 - j, c2)) / 2 : N * flash(3 - j, c2), "other-share", `That is the pattern for spin ${3 - j} in between.`, `${j === 2 ? "1 + cos² θ" : "1 − 3 cos² θ + 4 cos⁴ θ"} = ${num(flash(3 - j, c2), 4)}`),
          miss(N, "equal-shares", "The two photons are linked. The first one takes one unit along and leaves the nucleus lined up, so not all directions are alike."),
          miss(ahead ? N * W : (N * W) / 2, "other-share", ahead ? "You compared with 1. But straight ahead the count is 2 in these units." : "You divided by the count straight ahead. The number you know was taken at 90°, where the count is 1.", `${num(N)} × ${ahead ? num(W, 4) : `${num(W, 4)}/2`} = ${num(ahead ? N * W : (N * W) / 2)}`),
          miss(N * c2, "one-way-only", "cos² θ alone is only one piece of it. At 90° nothing would be left.", `${num(N)} × ${square(t)} = ${num(N * c2)}`),
        ],
        solution: ["The first photon takes +1 or −1 about its line. So the nucleus is left with −1 or +1 about this line, never with 0.", j === 1 ? "From such a state of spin 1 the light goes as 1 + cos² θ." : "For spin 2 the turning rule gives 1 − 3 cos² θ + 4 cos⁴ θ.", `At this angle that is ${num(W, 4)}. ${ahead ? "Straight ahead it is 2." : "At 90° it is 1."}`, `So ${num(N)} × ${num(W, 4)}${ahead ? " / 2" : ""} = ${num(v, 4)} photons.`],
        sense: "Without the link, the number would be the same at every angle.",
        proof: () => (N * second(j, t.c)) / second(j, ahead ? 1 : 0),
      });
    }
    const which = r.int(0, 1);
    if (which === 0) {
      const j = r.int(1, 3), t = r.pick(SQUARES), P = LEGENDRE[j](t.c) ** 2, S = r.pick([400, 600, 800, 1000, 1200, 1600, 2000, 3000, 4000]), B = r.pick([50, 60, 80, 100, 120, 150, 200, 300]), v = S * P + B;
      if (P < 0.02 || t.deg === 90) return null;
      const gap = j === 1 ? "90°" : j === 2 ? "54.7°" : "39.2°", c3 = num(clear(round(LEGENDRE[j](t.c), 6)));
      return either(r, `${piece} nuclei`, `At ${gap} spin ${j} sends out nothing. So what arrives there tells how many bounce off without merging.`, {
        question: `${setup} The state in which they merge has spin ${j}, and it breaks up into the same two pieces, with the amplitude ${FORMULA[j]}. But some ${piece} nuclei bounce off without merging, and we take their number as the same at every angle. A counter gets ${num(S + B)} an hour close to the beam and ${num(B)} an hour at ${gap}, where spin ${j} sends out nothing. How many does it get at ${at(t)}?`,
        right: { value: v, why: `${num(B)} bounce off everywhere. So ${num(S + B)} − ${num(B)} = ${num(S)} come from the merged state along the beam. At this angle its share is ${num(P, 4)}: ${num(S * P, 4)} + ${num(B)} = ${num(v, 4)}.` },
        wrong: [
          miss(S * P, "one-way-only", `The ${num(B)} that bounce off arrive at this angle too.`, `${num(S)} × ${num(P, 4)} = ${num(S * P, 4)}`),
          miss((S + B) * P, "one-way-only", `You treated all ${num(S + B)} as coming from the merged state. ${num(B)} of them only bounced off.`, `${num(S + B)} × ${num(P, 4)} = ${num((S + B) * P, 4)}`),
          miss(S * Math.sqrt(P) + B, "amplitude-not-chance", "You took the amplitude for the count. Square it.", `${num(S)} × ${num(Math.sqrt(P), 4)} + ${num(B)} = ${num(S * Math.sqrt(P) + B, 4)}`),
          miss((S + B) * P + B, "other-share", `You added the ${num(B)}, which is right, but you did not take them out of the ${num(S + B)} along the beam.`, `${num(S + B)} × ${num(P, 4)} + ${num(B)} = ${num((S + B) * P + B)}`),
        ],
        solution: [`At ${gap} the merged state sends out nothing. So the ${num(B)} there have only bounced off, and as many do so at every angle.`, `Along the beam ${num(S + B)} − ${num(B)} = ${num(S)} come from the merged state.`, `At this angle its amplitude is ${c3}, and the square is ${num(P, 4)}.`, `So ${num(S)} × ${num(P, 4)} = ${num(S * P, 4)} come from it, and ${num(B)} more bounce off.`, `Together ${num(v, 4)}.`],
        sense: "In a real experiment the two can also interfere, and then the curves are fitted together. The idea is the same.",
        proof: () => { const share = tilting(j, t.c) ** 2; return (S + B) * share + B * (1 - share); },
      });
    }
    const j = r.int(1, 2), x = r.pick<number>(j === 1 ? [0.9, 0.8, 0.7, 0.64, 0.6, 0.5, 0.4, 0.36, 0.3, 0.25, 0.2, 0.16, 0.1, 0.09, 0.04] : [0.81, 0.7, 0.64, 0.6, 0.5, 0.49, 0.4, 0.36, 0.3, 0.25, 0.2, 0.16, 0.1, 0.09, 0.04, 0.01]), root = Math.sqrt(x), c2 = j === 1 ? x : (1 + 2 * root) / 3, v = (Math.acos(Math.sqrt(c2)) * 180) / Math.PI;
    const bad = j === 1 ? x * x : (1 + 2 * x) / 3, zero = j === 1 ? 90 : 54.7;
    return either(r, "°", "The count is the square of the amplitude. So take the root first, and then solve for cos θ.", {
      question: `${setup} The state in which they merge has spin ${j}${j === 2 ? ", with the amplitude (3 cos² θ − 1)/2" : ""}, and it breaks up into the same two pieces. Along the beam ${num(N)} ${piece} nuclei an hour arrive. The counter is moved away from the beam until only ${num(N * x)} an hour are left, before it comes to the first gap. At what angle does it stand?`,
      right: { value: v, why: j === 1 ? `cos² θ = ${num(N * x)} / ${num(N)} = ${num(x)}, so cos θ = ${num(root, 4)}, and θ = ${num(v, 4)}°.` : `The amplitude is the root of ${num(x)}, ${num(root, 4)}. So 3 cos² θ − 1 = ${num(2 * root, 4)}, cos² θ = ${num(c2, 4)}, and θ = ${num(v, 4)}°.` },
      wrong: [
        miss((Math.acos(Math.sqrt(bad)) * 180) / Math.PI, "amplitude-not-chance", `You took ${num(x)} for the amplitude. It is a ratio of counts, so take the root first.`, j === 1 ? `cos θ = ${num(x)}` : `cos² θ = (1 + 2 × ${num(x)})/3 = ${num(bad)}`),
        miss(zero * (1 - x), "evenly-with-angle", `You let the count fall evenly from the beam to the gap at ${num(zero)}°. It follows the square of the amplitude.`, `${num(zero)}° × (1 − ${num(x)}) = ${num(zero * (1 - x))}°`),
        miss((Math.acos(Math.sqrt(j === 1 ? (1 + 2 * root) / 3 : x)) * 180) / Math.PI, "other-share", `That is the angle for spin ${3 - j}.`, j === 1 ? `cos² θ = (1 + 2 × ${num(root, 4)})/3` : `cos² θ = ${num(x)}`),
        ...(j === 2 ? [miss((Math.acos(c2) * 180) / Math.PI, "amplitude-not-chance", `${num(c2, 4)} is cos² θ. One more root is needed before you look for the angle.`, `cos θ = ${num(c2, 4)}`)] : []),
      ],
      solution: [`The share is ${num(N * x)} / ${num(N)} = ${num(x)}. This is the square of the amplitude, so the amplitude is ${num(root, 4)}. Before the first gap it is above zero.`, ...(j === 1 ? [`For spin 1 the amplitude is cos θ itself: cos θ = ${num(root, 4)}.`] : [`(3 cos² θ − 1)/2 = ${num(root, 4)} gives 3 cos² θ = ${num(1 + 2 * root, 4)}, and cos² θ = ${num(c2, 4)}.`, `So cos θ = ${num(Math.sqrt(c2))}.`]), `The angle is ${num(v, 4)}°.`],
      sense: `It must lie between the beam and the first gap at ${num(zero)}°.`,
      proof: () => solve((deg) => tilting(j, Math.cos((deg * Math.PI) / 180)) ** 2 - x, 0.5, zero),
    });
  },
};

/** Two parts of which the second is a half: what they are called, and twice the spin of the first. */
const COUPLES = [
  { all: "A deuteron, spin 1, and a neutron, spin ½,", first: "deuteron", last: "neutron", L: 2 },
  { all: "In an atom of heavy hydrogen the nucleus, spin 1, and the electron, spin ½,", first: "nucleus", last: "electron", L: 2 },
  { all: "In an atom of sodium the nucleus, spin 3/2, and the outer electron, spin ½,", first: "nucleus", last: "electron", L: 3 },
  { all: "In an atom of rubidium-85 the nucleus, spin 5/2, and the outer electron, spin ½,", first: "nucleus", last: "electron", L: 5 },
  { all: "In an atom of cesium the nucleus, spin 7/2, and the outer electron, spin ½,", first: "nucleus", last: "electron", L: 7 },
  { all: "An electron goes around a nucleus with two ħ. Its motion, which counts like a spin 2, and its spin ½", first: "motion", last: "spin", L: 4 },
  { all: "An electron goes around a nucleus with three ħ. Its motion, which counts like a spin 3, and its spin ½", first: "motion", last: "spin", L: 6 },
] as const;
const share = (over: number, under: number): string => { let [a, b] = [over, under]; while (b) [a, b] = [b, a % b]; return `${over / a}/${under / a}`; };
/** By counting only: in the state with the largest total every order of the halves is alike. How often do `d` of the `downs` lie among the last `last` of `all` halves? */
const orders = (all: number, last: number, downs: number, d: number) => (picks(last, d) * picks(all - last, downs - d)) / picks(all, downs);

const twoInOne: Idea = {
  id: "two-in-one", name: "What the parts show when the total is known",
  spot: "Two spins are in a state with a known total and a known m. You measure one of the parts and ask for the chances. Or the parts are known, and the total is asked.",
  teach: [
    "Write on three cards: up up down, up down up, down up up. These are all the ways to have two halves up and one down. Draw a card. In how many cases is the last one down? In one of three. That is the whole secret of the state with total 3/2 and m = ½: it treats its three halves alike, so all three cards count the same.",
    "Now call the first two halves a deuteron and the last one a neutron. The neutron is down with the chance ⅓, and then the deuteron is at +1, because both together must make ½. It is up with ⅔, and then the deuteron is at 0. The amplitudes are the roots: √(1/3) and √(2/3).",
    "The same two pieces make one more state, the one with total ½. It must never be mistaken for the first, so the chances change places, ⅔ and ⅓, and one amplitude gets a minus sign.",
    "For larger spins go down from the top, where both parts are at their highest m. One step down gives each part a share, with the factor √((j + m)(j − m + 1)). At the top that is √(2j). So squared, the shares are as the two spins: the larger spin has more halves, and more often it is the one that has gone down.",
  ],
  see: {
    demo: { plot: "spinpair" },
    guess: "This is hydrogen, with electron and proton, two halves. Without a field one of its states has total 1 and m = 0. What are the two chances then, electron up with proton down and the reverse? Guess, set the field to 0 and read them off. Then turn the field up.",
    saw: "Without a field both are 50 percent. That is (up down + down up)/√2 squared. With a field one grows and the other shrinks, and they always make 100 percent together. In a strong field the state no longer has a sure total: the field prefers a direction, and then the total is no longer kept.",
  },
  plan: [
    "Write down which pairs are possible: the two m must add up to the m of the whole.",
    "Find the amplitude in front of the pair that is asked, and square it.",
    "For the other total with the same pairs, the chances change places.",
    "If no amplitudes are given, begin at the top, where both m are as large as they can be, and step down.",
    "Check that all chances add up to 1.",
  ],
  say: {
    ask: "The total is 3/2 and m = ½, both surely. Why is the spin of the neutron then not sure?",
    points: ["Two pairs give m = ½: deuteron +1 with neutron down, and deuteron 0 with neutron up", "The state is a mixture of both", "The chances are ⅓ and ⅔", "Once the neutron is measured, the deuteron is sure as well"],
    model: "Because there are two ways to make ½ out of the parts, +1 with −½ and 0 with +½. The state with total 3/2 has an amplitude for each of them, and only both together have the sure total. If I measure the neutron, I get down in one of three cases and up in two of three. Then I know the deuteron too, since both must add to ½. But the sure total of 3/2 is gone.",
  },
  step: "Build the state with m = ½",
  before: { lesson: "hyperfine", what: "two halves with total 1 or 0, in hydrogen" },
  make: (r, level): Made | null => {
    const N = r.pick([300, 500, 600, 1000, 1200, 2000, 3000, 6000]);
    if (level < 3) {
      const { all, first, last, L } = r.pick(COUPLES), big = r.chance(0.5), J = big ? L + 1 : L - 1, M = r.pick(Array.from({ length: J + 1 }, (_, k) => J - 2 * k).filter((x) => Math.abs(x) < L + 1));
      const up = (L + (big ? M : -M) + 1) / 2 / (L + 1), down = 1 - up, D = 2 * (L + 1), over = Math.round(up * D), sUp = share(over, D), sDown = share(D - over, D), pair = (x: number, y: string) => `|${signed(x)}, ${y}⟩`;
      const state = `√(${sDown}) ${pair(M + 1, "down")} ${big ? "+" : "−"} √(${sUp}) ${pair(M - 1, "up")}`, askDown = r.chance(0.5), p = askDown ? down : up, one = askDown ? sDown : sUp, m1 = askDown ? M + 1 : M - 1, word = askDown ? "down" : "up", v = N * p;
      const tell = `In |…⟩ stands first the m of the ${first}, then the ${last}.`, count = () => { const q = orders(L + 1, 1, (L + 1 - M) / 2, 1); return askDown === big ? q : 1 - q; };
      if (level === 1) return either(r, "", "Square the amplitude in front of the pair that is asked.", {
        question: `${all} are together in the state ${state}. ${tell} The total spin is ${spin(J)}. In ${num(N)} such cases ${r.chance(0.5) ? `the ${last} is measured along the axis. How often is it ${word}` : `the m of the ${first} is measured. How often is it ${signed(m1)}`}, on average?`,
        right: { value: v, why: `In front of ${pair(m1, word)} stands √(${one}). Squared that is ${one}, and ${one} of ${num(N)} is ${num(v)}.` },
        wrong: [
          miss(N * (1 - p), "other-share", `That is the number for ${pair(askDown ? M - 1 : M + 1, askDown ? "up" : "down")}.`, `${askDown ? sUp : sDown} of ${num(N)} = ${num(N * (1 - p))}`),
          miss(N * Math.sqrt(p), "amplitude-not-chance", `√(${one}) = ${num(Math.sqrt(p))} is the amplitude. The number of cases goes with its square.`, `${num(N)} × ${num(Math.sqrt(p), 4)} = ${num(N * Math.sqrt(p), 4)}`),
          miss(N / 2, "equal-shares", "There are two possible results, but their amplitudes are not equal.", `${num(N)} / 2 = ${num(N / 2)}`),
          miss((N * Math.sqrt(p)) / (Math.sqrt(p) + Math.sqrt(1 - p)), "amplitude-not-chance", "You shared the cases in the ratio of the amplitudes. The chances are the squares."),
        ],
        solution: [`Only two pairs can have m = ${signed(M)} together, and they stand in the state.`, `The ${last} is ${word} in the pair ${pair(m1, word)}, and there the ${first} is at ${signed(m1)}.`, `Its amplitude is √(${one})${!big && !askDown ? ", with a minus sign that does not matter for the square" : ""}. The chance is ${one}.`, `${one} of ${num(N)} is ${num(v)}.`],
        sense: `The two chances, ${sDown} and ${sUp}, add up to 1.`,
        proof: () => N * count(),
      });
      const which = r.int(0, 2);
      if (which === 0) {
        const j = r.int(1, 9), m = j - 2 * r.int(0, j - 1), value = Math.sqrt(((j + m) / 2) * ((j - m) / 2 + 1)), a = (j + m) / 2, b = (j - m) / 2;
        if (j === 1 && r.chance(0.8)) return null;
        return either(r, "", "Count the halves: a = j + m are up and b = j − m are down. Any of the ups can be turned.", {
          question: `A thing of spin ${spin(j)} is in its state with m = ${signed(m)}. “Step down” turns each of its up halves into a down half in turn and adds the results. That gives the next lower state times a number. What is this number?`,
          right: { value, why: `√((j + m)(j − m + 1)) = √(${a} × ${b + 1}) = ${num(value)}.` },
          wrong: [
            miss(a * (b + 1), "amplitude-not-chance", "The root is missing. This is the square of the factor.", `${a} × ${b + 1} = ${a * (b + 1)}`),
            miss(Math.sqrt(b * (a + 1)), "other-share", "That is the factor for a step up.", `√(${b} × ${a + 1}) = ${num(Math.sqrt(b * (a + 1)))}`),
            miss(Math.sqrt(a * Math.max(b, 0.0001)), "j-is-a-count", "The 1 is missing. Each new order has one down more than the old ones, and that is the number of ways to reach it.", `√(${a} × ${b}) = ${num(Math.sqrt(a * b))}`),
            miss(a, "one-way-only", `${a} is the number of ups that can be turned. But the new orders are reached in several ways, and the states must keep their length.`),
          ].filter((w) => (w.value as number) > 0.05),
          solution: [`The state is made of ${j} halves, with a = j + m = ${a} up and b = j − m = ${b} down.`, `${a === 1 ? "The one up" : `Any of the ${a} ups`} can be turned, and each new order is reached from ${b + 1 === 1 ? "one old one" : `${b + 1} old ones`}.`, `The factor is √(a (b + 1)) = √(${a} × ${b + 1}) = ${num(value)}.`],
          sense: "At the bottom there is no up half left, and the factor is 0. Below the lowest state there is nothing.",
          // Build the even mixture of all orders, turn the halves one by one, and measure the length of the result.
          proof: () => { const list = new Map<number, number>(); let start = 0; for (let s = 0; s < 2 ** j; s++) if ([...s.toString(2)].filter((x) => x === "1").length === a) { start++; for (let k = 0; k < j; k++) if ((s >> k) & 1) list.set(s - 2 ** k, (list.get(s - 2 ** k) ?? 0) + 1); } return Math.sqrt([...list.values()].reduce((sum, x) => sum + x * x, 0) / start); },
        });
      }
      if (which === 1) {
        const J2 = big ? L - 1 : L + 1;
        if (Math.abs(M) > J2) return null;
        return either(r, "%", "Two states made of the same two pairs, and neither may ever be found in the other.", {
          question: `${all} have the total spin ${spin(J)} and m = ${signed(M)} in the state ${state}. ${tell} The same two pairs also make a state with the total ${spin(J2)} and the same m. What is the chance, in percent, to find the ${last} ${word} in that one?`,
          right: { value: 100 * (1 - p), why: `The two states exclude each other, so the chances change places. Here the ${last} is ${word} with ${one}, there with ${askDown ? sUp : sDown}.` },
          wrong: [
            miss(100 * p, "other-share", `That is the chance in the state with total ${spin(J)}.`, `(√(${one}))² = ${one}`),
            miss(50, "equal-shares", "The two states share the pairs, but not half and half."),
            miss(100 * Math.sqrt(1 - p), "amplitude-not-chance", "That is the amplitude. Square it.", `√(${askDown ? sUp : sDown}) = ${num(Math.sqrt(1 - p))}`),
          ],
          solution: ["Whoever surely has the one total must never be found with the other. So matching amplitudes, multiplied and added, must give 0.", `With √(${sDown}) and ${big ? "" : "−"}√(${sUp}) in the first state, that works only if the second has √(${sUp}) and √(${sDown}) in the opposite places, and a minus sign less or more.`, `So there the ${last} is ${word} with the chance ${askDown ? sUp : sDown}, or ${num(100 * (1 - p))}%.`],
          sense: `Add up the chances of the pair ${pair(m1, word)} for both totals: ${one} + ${askDown ? sUp : sDown} = 1. This pair must be found with one of the two totals.`,
          proof: () => 100 * (1 - count()),
        });
      }
      return either(r, "%", "The amplitude is the same in both directions: from the state to the pair, and from the pair to the state.", {
        question: `${all} are prepared one by one: the ${first} surely has m = ${signed(m1)}, and the ${last} is surely ${word}. Then the total spin is measured. What is the chance, in percent, to find ${spin(J)}? The state with total ${spin(J)} and m = ${signed(M)} is ${state}. ${tell}`,
        right: { value: 100 * p, why: `The amplitude to find ${pair(m1, word)} in that state is √(${one}), and it is as large the other way around. Squared it is ${one}, or ${num(100 * p)}%.` },
        wrong: [
          miss(100 * (1 - p), "other-share", `That is the chance for the other total, ${spin(big ? L - 1 : L + 1)}.`, `1 − ${one} = ${askDown ? sUp : sDown}`),
          miss(50, "equal-shares", "Two totals are possible, but they are not equally likely."),
          miss(100 * Math.sqrt(p), "amplitude-not-chance", "That is the amplitude. Square it.", `√(${one}) = ${num(Math.sqrt(p))}`),
          miss((100 * (J + 1)) / (2 * (L + 1)), "equal-shares", `You counted states: ${J + 1} of ${2 * (L + 1)} have this total. But this pair is one certain state, and its amplitudes decide.`, `${J + 1} / ${2 * (L + 1)} = ${num((J + 1) / (2 * (L + 1)))}`),
        ],
        solution: [`The pair is ${pair(m1, word)}, with m = ${signed(M)} in all.`, `The state with total ${spin(J)} contains it with the amplitude √(${one})${!big && !askDown ? " in size" : ""}.`, "The chance to go from the one state to the other is the same in both directions.", `So it is ${one}, or ${num(100 * p)}%.`],
        sense: "The parts are sure here and the total is not. In a state with a sure total it is the other way around.",
        proof: () => 100 * count(),
      });
    }
    const which = r.int(0, 2);
    if (which < 2) {
      const [[na, a], [nb, b]] = r.some(NUCLEI.filter((n) => n[1] > 0 && n[1] < 11), 2), top = which === 0, S = a + b, p = top ? a / S : b / S;
      if (a === b) return null;
      return either(r, "%", "At the top both are at their highest m. Step down once. The factor for a spin at its top is √(2j).", {
        question: `Two nuclei, ${na} with spin ${spin(a)} and ${nb} with spin ${spin(b)}, have together the total spin ${spin(top ? S : S - 2)} and m = ${signed(S - 2)}. You measure the ${na} nucleus. What is the chance, in percent, to find it one step below its top, at m = ${signed(a - 2)}?`,
        right: { value: 100 * p, why: `${top ? "" : `In the state with the largest total it would be ${a}/${S}. This one excludes that state, so the chances change places. `}The shares are as the numbers of halves, ${a} and ${b}, and here it is ${share(top ? a : b, S)}.` },
        wrong: [
          miss(100 * (1 - p), "other-share", top ? `That is the chance that the other nucleus, ${nb}, is the one that has gone down.` : `That is the chance for the largest total, ${spin(S)}, with the same m.`, `${share(top ? b : a, S)} = ${num(1 - p)}`),
          miss(50, "equal-shares", "One of the two is one step down, but not each equally often. The larger spin has more halves that can turn."),
          miss(100 * Math.sqrt(p), "amplitude-not-chance", "That is the amplitude. Square it.", `√(${share(top ? a : b, S)}) = ${num(Math.sqrt(p))}`),
          miss((100 * a * a) / (a * a + b * b), "amplitude-not-chance", "You squared the factors twice. The factors are √(2j), and their squares are 2j.", `${a * a} / (${a * a} + ${b * b})`),
        ],
        solution: [
          `At the top, with total ${spin(S)} and m = ${signed(S)}, both are at their highest m.`,
          `Step down. Each part has the factor √(2j) there: √${a} for ${na}, and √${b} for ${nb}.`,
          `So the state with total ${spin(S)} and m = ${signed(S - 2)} has √(${a}/${S}) for “${na} one down” and √(${b}/${S}) for “${nb} one down”.`,
          ...(top ? [] : [`The state with total ${spin(S - 2)} is made of the same two pairs and excludes the first one. So the two chances change places.`]),
          `The chance is ${share(top ? a : b, S)}, or ${num(100 * p)}%.`,
        ],
        sense: top ? "One half has turned, and each half has the same chance to be the one. The larger spin has more of them." : "With the largest total the larger spin is more often one down. For the next total it is the smaller one.",
        proof: () => { const q = orders(S, a, 1, 1); return 100 * (top ? q : 1 - q); },
      });
    }
    const [[na, a], [nb, b]] = r.some(NUCLEI.filter((n) => n[1] > 1 && n[1] < 10), 2), S = a + b, d = r.int(0, 2), ways = picks(S, 2), good = picks(a, d) * picks(b, 2 - d), p = good / ways;
    const what = d === 1 ? "each of the two one step below its top" : d === 2 ? `the ${na} nucleus two steps below its top and the ${nb} nucleus at its top` : `the ${nb} nucleus two steps below its top and the ${na} nucleus at its top`;
    return either(r, "%", "With the largest total, all orders of the halves are alike. Two halves are down. Count the ways to place them.", {
      question: `Two nuclei, ${na} with spin ${spin(a)} and ${nb} with spin ${spin(b)}, have together the largest possible total, ${spin(S)}, with m = ${signed(S - 4)}. Both are measured along the axis. What is the chance, in percent, to find ${what}?`,
      right: { value: 100 * p, why: `The ${S} halves have 2 down, and all ${ways} ways to place them are alike. ${good} of them fit: ${good}/${ways} = ${num(p)}.` },
      wrong: [
        miss(100 / 3, "equal-shares", "Three pairs are possible, but not equally often. Some can be made in more ways than others.", "100 / 3 = 33.3"),
        miss(100 * Math.sqrt(p), "amplitude-not-chance", "That is the amplitude. Square it.", `√(${good}/${ways}) = ${num(Math.sqrt(p))}`),
        miss(100 * (d === 1 ? (a * b) / (S * S) : d === 2 ? (a / S) ** 2 : (b / S) ** 2), "one-way-only", d === 1 ? "You counted only one order: first the one, then the other. It also happens the other way around." : "You let the same half turn twice. Once it is down, only the others are left.", d === 1 ? `${a}/${S} × ${b}/${S}` : d === 2 ? `(${a}/${S})²` : `(${b}/${S})²`),
        miss(100 * (1 - p), "other-share", "That is the chance for the other two pairs together."),
      ],
      solution: [
        `The two nuclei are together like ${a} + ${b} = ${S} halves. With the largest total, all orders of them count alike.`,
        `At the top all are up, and m is ${signed(S)}. For m = ${signed(S - 4)} two halves must be down.`,
        `Ways to pick 2 out of ${S}: ${S} × ${S - 1} / 2 = ${ways}.`,
        d === 1 ? `One down in each nucleus: ${a} × ${b} = ${good} ways.` : `Both down in the same nucleus, 2 out of ${d === 2 ? a : b}: ${d === 2 ? a : b} × ${(d === 2 ? a : b) - 1} / 2 = ${good} ${good === 1 ? "way" : "ways"}.`,
        `The chance is ${good}/${ways} = ${num(100 * p)}%.`,
      ],
      sense: `The other two pairs have ${num(100 * (1 - p))}% between them.`,
      // Another way: step down twice from the top with the factors √((j + m)(j − m + 1)).
      proof: () => { const f = (j: number, k: number) => Math.sqrt((j - k) * (k + 1)); let state = [1, 0, 0]; for (let k = 0; k < 2; k++) { const next = [0, 0, 0]; for (let x = 0; x <= k; x++) { next[x + 1] += state[x] * f(a, x); next[x] += state[x] * f(b, k - x); } const long = Math.hypot(...next); state = next.map((y) => y / long); } return 100 * state[d] ** 2; },
    });
  },
};

const ideas: Idea[] = [alongALine, lightPattern, lineOfShaking, linkedPhotons, spinFromHalves, addingSpins, hiddenSpin, twoInOne];

export const coach: LessonCoach = {
  lesson: "angular-momentum", mistakes, ideas,
  questions: {
    // How many positions does a thing of spin 2 have?
    f1to0u: {
      idea: "adding-spins", level: 1,
      typed: [
        { value: 4, why: "4 is 2j, the number of steps from the top to the bottom. There is one place more than steps.", mistake: "j-is-a-count", work: ["2 × 2 = 4"] },
        { value: 2, why: "2 is the size of the spin. Its positions are all the values of m from +2 down to −2.", mistake: "j-is-a-count" },
        { value: 3, why: "You counted 2, 1 and 0, or j + 1. The positions below zero belong to it as well.", mistake: "j-is-a-count", work: ["2 + 1 = 3"] },
      ],
      solution: ["The possible m go from j down to −j in whole steps: 2, 1, 0, −1, −2.", "From top to bottom that is 2j = 4 steps, and 4 steps have 5 places.", "So there are 2 × 2 + 1 = 5 positions."],
      sense: "Test it on an electron: 2 × ½ + 1 = 2, up and down.",
    },
    // An atom in a state with spin zero could drop to a lower state that also has spin zero.
    "1kyitd5": {
      idea: "along-a-line", level: 1, options: [{ mistake: "light-without-spin", work: ["Spin zero has no direction, so nothing speaks against it."] }, { mistake: "light-without-spin", work: ["One of the two kinds of light will fit."] }, null],
      solution: ["Take any direction, and suppose the photon flies along it. Count about this line.", "Before, the atom has spin zero, so it has 0.", "Afterward the atom has 0 again, and the photon has +1 or −1. There is no photon with 0.", "0 on one side and +1 or −1 on the other do not match, whatever the direction. So no single photon can do it."],
      sense: "Two photons can do it, because their +1 and −1 can cancel. That is much slower, and just what is seen in hydrogen.",
    },
    // An atom starts with m = +1. Straight up, 1,000 photons arrive in a counter in an hour.
    "1qhww48": {
      idea: "light-pattern", level: 1,
      typed: [
        { value: 250, why: "cos² θ alone would leave nothing at the side. The 1 in 1 + cos² θ is there too: the shaking that you see from everywhere.", mistake: "one-way-only", work: ["1,000 × 0.25 = 250"] },
        { value: 750, why: "You used cos θ where its square belongs: (1 + cos² θ)/2. Or you took sin² θ, and that is the pattern for m = 0.", mistake: "amplitude-not-chance", work: ["(1 + 0.5)/2 = 0.75", "1,000 × 0.75 = 750"] },
        { value: 562.5, why: "That is the right-handed light alone. At 60° some left-handed light arrives as well.", mistake: "one-way-only", work: ["((1 + 0.5)/2)² = 0.5625"] },
        { value: 1000, why: "Added first, the two amplitudes always make 1. But a filter can tell right-handed from left-handed light, so square each one by itself.", mistake: "wrong-order", work: ["0.75 + 0.25 = 1"] },
        { value: 1250, why: "1 + cos² θ is 1.25 here, but straight up it is 2 and not 1. Compare the two.", mistake: "other-share", work: ["1,000 × (1 + 0.25) = 1,250"] },
      ],
      solution: ["Right-handed light has the amplitude (1 + cos θ)/2 = 0.75 at 60°, and left-handed light (1 − cos θ)/2 = 0.25.", "The two can be told apart, so square each: 0.5625 and 0.0625. Together 0.625.", "The short way is (1 + cos² θ)/2 = (1 + 0.25)/2 = 0.625.", "Straight up the same formula gives 1, and there 1,000 photons arrive. So here it is 625."],
      sense: "It must lie between 500, for the side, and 1,000, for the axis. 60° is closer to the side, and so is 625.",
    },
    // In a hot gas the excited atoms are not lined up.
    yoy3jz: {
      idea: "light-pattern", level: 2, options: [{ mistake: "one-way-only", work: ["Two of three kinds send 1 + cos² θ."] }, null, { mistake: "other-share", work: ["An antenna sends sin² θ."] }],
      solution: ["Atoms with different m are different atoms, so add their counts.", "m = +1 and m = −1 give (1 + cos² θ)/2 each, together 1 + cos² θ.", "m = 0 gives sin² θ.", "The sum is 1 + cos² θ + sin² θ = 2, at every angle."],
      sense: "A gas looks the same from all sides. If its light did not, you could read a direction off something that has none.",
    },
    // Light that shakes in the plane of the two flights is scattered by such atoms.
    "1nz511g": {
      idea: "line-of-shaking", level: 1,
      typed: [
        { value: 50, why: "0.5 is the amplitude, the part of the shaking that you see. The photons are counted by its square.", mistake: "amplitude-not-chance", work: ["cos 60° = 0.5"] },
        { value: 62.5, why: "That is right for an even mix, such as sunlight. This light all shakes in the plane.", mistake: "other-share", work: ["(1 + 0.25)/2 = 0.625"] },
        { value: 33.33, why: "You let the light fade evenly from 0° to 90°. It goes with the square of the cosine.", mistake: "evenly-with-angle", work: ["1 − 60/90 = 0.33"] },
        { value: 100, why: "That is right for light that shakes across the plane. You see such shaking in full from everywhere.", mistake: "other-share" },
        { value: 75, why: "That is sin² 60°. It would give the least light straight ahead, where you see the shaking in full.", mistake: "other-share", work: ["1 − 0.25 = 0.75"] },
      ],
      solution: ["The line of the shaking lies in the plane of the two flights. From 60° you see only a part of it.", "That part is cos 60° = 0.5. This is the amplitude, compared with straight ahead.", "The photons go with the square: 0.5² = 0.25, so 25 percent."],
      sense: "At 90° you would look along the shaking and see nothing. At 60° a quarter is left.",
    },
    // Light from the Sun is an even mix. For those scattered by exactly 90° the light shakes along a straight line.
    "10ai3us": {
      idea: "line-of-shaking", level: 2, options: [null, { mistake: "shakes-along-flight" }, { mistake: "equal-shares", work: ["Sunlight shakes in all directions, so what is scattered does too."] }],
      solution: ["Let the sunlight fly toward the north. It shakes the atoms in two directions, east and west or up and down, never along north and south.", "You stand to the east, so the scattered light reaches you flying east. Of the shaking east and west you see nothing, for you look along it.", "What is left is the shaking up and down. It stands across the flight of the sunlight and across your line of sight.", "So the light shakes along one line, across the direction in which the sunlight came."],
      sense: "Turn a polarizing filter toward such a patch of sky, and it gets dark and bright again.",
    },
    // An electron at rest has an energy of 511 keV. Positronium with spin one turns into three photons.
    df4i8q: {
      idea: "along-a-line", level: 2,
      typed: [
        { value: 170.33, why: "You shared the energy of one particle. The electron and the positron both vanish.", mistake: "one-way-only", work: ["511 / 3 = 170.3 keV"] },
        { value: 511, why: "That is the share when there are only two photons, as from positronium with spin zero.", mistake: "other-share", work: ["1,022 / 2 = 511 keV"] },
        { value: 1022, why: "That is the energy of all three photons together. Each gets a third of it.", mistake: "other-share", work: ["511 + 511 = 1,022 keV"] },
      ],
      solution: ["Electron and positron both vanish, so 511 + 511 = 1,022 keV go into light.", "With spin one there are three photons, for a spin one can never end in two.", "In equal shares each gets 1,022 / 3 = 340.7 keV."],
      sense: "Less than the 511 keV that each gets when there are two. A detector can tell the two kinds of positronium apart by that.",
    },
    // Can linked photons send news faster than light?
    "1u9o5ej": {
      idea: "linked-photons", level: 2, options: [null, { mistake: "acts-over-there" }, { mistake: "acts-over-there" }],
      solution: ["News means that something over there depends on what I do here. So ask what can be counted over there alone.", "Say my filter stands at some angle from theirs. If my photon passes, theirs passes with sin² of this angle. If mine stops, theirs passes with cos².", "Each of the two happens half the time: ½ sin² + ½ cos² = ½. The angle has gone away.", "So over there one half pass, whatever I do. Only the two lists laid side by side show the link, and one of them must be sent in the ordinary way."],
      sense: "It is as if two people each threw a coin and found later that the coins had always fallen in opposite ways. Strange, but no message.",
    },
    // An atom has spin 3/2 and is in its top state. You tilt the machine by 90°.
    "1j6z0wx": {
      idea: "spin-from-halves", level: 1,
      typed: [
        { value: 50, why: "That is the chance of a single half. Here three of them must all stay up.", mistake: "one-way-only", work: ["cos² 45° = 0.5"] },
        { value: 25, why: "That is two halves, a spin one. A spin 3/2 is made of three.", mistake: "j-is-a-count", work: ["0.5 × 0.5 = 0.25"] },
        { value: 0, why: "You used cos 90°, which is 0. A half goes by half the angle, and cos 45° is not 0.", mistake: "whole-angle", work: ["cos² 90° = 0"] },
        { value: 37.5, why: "That is the chance that exactly two of the three stay up, so the next beam.", mistake: "other-share", work: ["3 × 0.5 × 0.5 × 0.5 = 0.375"] },
      ],
      solution: ["A spin 3/2 is made of three halves, and in the top state all of them are up.", "Each half stays up with cos²(θ/2) = cos² 45° = 0.5.", "To be in the top state again, all three must stay: 0.5 × 0.5 × 0.5 = 0.125.", "That is 12.5 percent."],
      sense: "The four beams get 12.5, 37.5, 37.5 and 12.5 percent. That adds up to 100, and at 90° up and down must be alike.",
    },
    // For spin 2 the amplitude is (3 cos² θ − 1)/2. At what angle do no pieces come out?
    "8pwlmp": {
      idea: "hidden-spin", level: 2,
      typed: [
        { value: 70.53, why: "You took cos θ = 1/3. But 1/3 is cos² θ, so one more root is needed.", mistake: "amplitude-not-chance", work: ["cos θ = 0.333"] },
        { value: 90, why: "At 90° spin 1 has its gap. For spin 2 the amplitude there is −½, and pieces do come out.", mistake: "other-share", work: ["cos θ = 0"] },
        { value: 35.26, why: "That is the angle whose sine is 0.577, or 90° less the right one. The formula has the cosine.", mistake: "other-share", work: ["sin θ = 0.577"] },
        { value: 60, why: "Two gaps shared out evenly from 0° to 180° would lie at 60° and 120°. But the angle comes in by its cosine.", mistake: "evenly-with-angle", work: ["180° / 3 = 60°"] },
      ],
      solution: ["No pieces come out where the amplitude is zero, so (3 cos² θ − 1)/2 = 0.", "Then 3 cos² θ = 1, and cos² θ = 1/3.", "Take the root: cos θ = 0.577.", "The angle with this cosine is 54.7°."],
      sense: "Check it at 60°, a little beyond: (3 × 0.25 − 1)/2 = −0.125. The sign has changed, so the zero lies just before 60°.",
    },
    // How can one learn the spin of a state that lives a trillionth of a second?
    "19wvyqw": {
      idea: "hidden-spin", level: 1, options: [{ mistake: "must-be-seen", work: ["Make the picture quickly enough."] }, null, { mistake: "must-be-seen", work: ["What is gone at once cannot be examined."] }],
      solution: ["The state is made along a line by pieces without spin, so you know that m = 0 about this line.", "When it falls apart, each possible spin gives another pattern of directions.", "So repeat it many times and count the pieces at many angles.", "Then see which curve fits. Spin 1 has one gap, spin 2 has two, and so on."],
      sense: "The spins of a great many nuclei and particles are known in just this way.",
    },
    // Now combine three halves. Which total spins are possible?
    a2lrb2: {
      idea: "adding-spins", level: 2, options: [{ mistake: "like-sticks", work: ["½ + ½ + ½ = 3/2"] }, { mistake: "like-sticks", work: ["Down from 3/2 in half steps"] }, null],
      solution: ["Write down the m of all eight states: 3/2 once, ½ three times, −½ three times, −3/2 once.", "A total of 3/2 needs one state each at 3/2, ½, −½ and −3/2. Take these four away.", "Left are two states with ½ and two with −½. That is a total of ½, twice.", "So 3/2 and ½ are possible. Check: 4 + 2 + 2 = 8."],
      sense: "Or two at a time: two halves make 1 or 0. With the third half, 1 gives 3/2 or ½, and 0 gives ½.",
    },
    // A deuteron and a neutron have a total spin of 3/2 and m = ½.
    "1mauaqk": {
      idea: "two-in-one", level: 1,
      typed: [
        { value: 66.67, why: "That is the chance to find the neutron up, with the deuteron at 0.", mistake: "other-share", work: ["(√(2/3))² = 2/3"] },
        { value: 57.74, why: "√(1/3) = 0.577 is the amplitude. The chance is its square.", mistake: "amplitude-not-chance", work: ["√(1/3) = 0.577"] },
        { value: 50, why: "Up and down are the two results, but they are not equally likely here.", mistake: "equal-shares", work: ["100 / 2 = 50"] },
      ],
      solution: ["The state is √(1/3) |+1, down⟩ + √(2/3) |0, up⟩.", "The neutron is down only in the first pair, and its amplitude is √(1/3).", "Squared that is 1/3, or 33.3 percent.", "Without the formula: three halves, one of them down, and all orders alike. The last half is the down one in one of three orders."],
      sense: "The whole has more up than down in it, so the neutron should be up more often than down. It is, two to one.",
    },
    // Test the general rule. For spins 2 and 1 it gives the totals 3, 2 and 1.
    "7yy2": {
      idea: "adding-spins", level: 1,
      typed: [
        { value: 8, why: "You added the positions. But each of the 5 goes with every one of the 3.", mistake: "one-way-only", work: ["5 + 3 = 8"] },
        { value: 7, why: "Those are the states of the largest total alone. The totals 2 and 1 have states as well.", mistake: "like-sticks", work: ["2 × 3 + 1 = 7"] },
        { value: 12, why: "You used 2j positions for each total. There are 2j + 1.", mistake: "j-is-a-count", work: ["6 + 4 + 2 = 12"] },
        { value: 6, why: "You added the totals themselves. Count the positions of each.", mistake: "j-is-a-count", work: ["3 + 2 + 1 = 6"] },
      ],
      solution: ["Spin 2 has 5 positions, and spin 1 has 3.", "Every position of the one goes with every position of the other: 5 × 3 = 15.", "By totals: 3, 2 and 1 have 7, 5 and 3 positions. Together 15 as well."],
      sense: "Naming the states in another way cannot make more or fewer of them. So the two counts must agree.",
    },
    // Two deuterons together have the total spin 2 and m = 0.
    "11zckk5": {
      idea: "two-in-one", level: 3,
      typed: [
        { value: 33.33, why: "That would be equal shares for the three pairs, and it is also the chance for the total 0. For the total 2 the middle pair is the strongest.", mistake: "equal-shares", work: ["100 / 3 = 33.3"] },
        { value: 81.65, why: "2/√6 = 0.816 is the amplitude. The chance is its square.", mistake: "amplitude-not-chance", work: ["2 / √6 = 0.816"] },
        { value: 16.67, why: "That is the chance for the pair |+1, −1⟩. The pair |0, 0⟩ can be reached in two ways, so its amplitude is twice as large.", mistake: "other-share", work: ["(1/√6)² = 1/6"] },
        { value: 50, why: "The amplitudes are 1, 2 and 1. As shares these would give a half, but the chances go with their squares, 1, 4 and 1.", mistake: "amplitude-not-chance", work: ["2 / (1 + 2 + 1) = 0.5"] },
      ],
      solution: ["The state is (|+1, −1⟩ + 2 |0, 0⟩ + |−1, +1⟩)/√6.", "The amplitude of |0, 0⟩ is 2/√6, and its square is 4/6 = 0.667.", "By counting: four halves with two down can stand in 6 orders, all alike. In 2 × 2 = 4 of them each deuteron has one up and one down, so both show 0.", "4 of 6 is 66.7 percent."],
      sense: "The other two pairs have 1/6 each. Together that makes 1.",
    },
  },
};
