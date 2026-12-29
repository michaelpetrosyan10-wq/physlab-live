import { area, type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { CHARGE, ELECTRON, HBAR, LIGHT, num, PEOPLE, PLANCK, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "little-ball", habit: "picture", name: "Saw the electron as a little ball",
    thinking: "You pictured the electron as a tiny ball, and for a ball your answer makes sense. A ball can't get past a hill that's too high for it, it's always in one place, and it can only push things by bumping into them.",
    why: [
      "Ammonia puts that picture to the test. Its nitrogen sits behind a hill that's far too high for it, so a ball would stay there forever. But the nitrogen goes over and back billions of times a second, and radio receivers pick up that rhythm. An electron gets through a hill in the same way.",
      "Bumping can't explain the force either. An electron would bump just as much in the added mixture as in the subtracted one, but the first holds the protons together and the second drives them apart.",
    ],
    fix: "Think of two amplitudes, one for each home, and a link that feeds one into the other. Then ask what that does to the energy.",
    always: "Ask what the energy does, not where the little ball is.",
  },
  {
    id: "one-or-other", habit: "everyday", name: "Thought it had to be one or the other",
    thinking: "Everything you've ever held was in one state at a time. So if a thing has two states, it seems it must really be in one of them without telling us, or else be jumping between them too fast to see.",
    why: [
      "Benzene lets us check. If each molecule were in one of the two pictures, its bonds would alternate between long and short, but X-rays show six equal ones. And if it jumped back and forth, it would still have the energy of a picture, but the measured energy is 1.6 eV lower than either.",
      "It may help to think of a chord. When two notes sound together, the air doesn't switch back and forth between them. It moves in one way that has both notes in it.",
    ],
    fix: "Treat the mixture as a state of its own. The two pictures are just the words we use to describe it.",
    always: "A mixture is one steady state with an energy of its own.",
  },
  {
    id: "familiar-force", habit: "cause", name: "Blamed a force you know",
    thinking: "When two things attract or repel, it seems there must be a force with a name behind it. Gravity, magnetism and electric charge are the ones we know, so you picked one of those.",
    why: [
      "Compare the sizes. Gravity between two protons is about 10³⁶ times weaker than the electric force between them. The magnetism of two electrons in a molecule is worth about 0.0001 eV, while a bond is worth several eV.",
      "A force is the slope of an energy. If the total energy goes down as two things get closer, they're pulled together, no matter what that energy is made of. Here it's the link that decides how low the energy can get.",
    ],
    fix: "Ask how the total energy changes with the distance. Things get pushed in whichever direction makes it go down.",
    always: "Look at the slope of the energy, and compare sizes before you blame a force.",
  },
  {
    id: "more-is-stronger", habit: "everyday", name: "Thought more electrons mean more glue",
    thinking: "One shared electron makes a bond, and two make a stronger one. So it looks as if electrons are a kind of glue, and every extra one makes things stick better.",
    why: [
      "Try it with helium. Two helium atoms bring four electrons, twice as many as two hydrogens, so with more glue they should stick twice as well. But helium is a gas of single atoms, and no other gas is so hard to turn into a liquid.",
      "The low level only has room for two electrons, with opposite spins. The next two have to go into the upper level, and there they lose at least as much as the first two gained.",
    ],
    fix: "Fill the levels from the bottom, two electrons in each. Then compare what the lower ones gain with what the upper ones cost.",
    always: "Two electrons per level, then count what the upper ones cost.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left one piece out",
    thinking: "You used the piece that stands out, and you were right to. But there was another one, and it's easy to miss when the question only mentions it in passing or hides it in a word like \"each\" or \"swap\".",
    why: [
      "Every piece changes the answer. Two states 5 eV from the middle with no link stay at 5. Two equal states with a link of 1 eV are 1 from the middle. With both, you get 5.1. If you leave one out, you've solved a different problem.",
      "It's the same when you swap two electrons. Their places get swapped and so do their spins, and if you only do one of those, you've only done half the swap.",
    ],
    fix: "Go through the question again and write down every number and every condition. Each one is there for a reason.",
    always: "List all the pieces first, and check them off as you use them.",
  },
  {
    id: "added-plainly", habit: "adding", name: "Added instead of using the triangle",
    thinking: "There are two effects, the difference and the link, so you added them up like two prices on a bill. It feels natural that a link of 1 eV should always be worth 1 eV.",
    why: [
      "Take a difference of 10 and a link of 1. The level is 10.05 from the middle, not 11. You can check that by squaring it: 10.05² is 101, which is 100 + 1. So it's the squares that add.",
      "If you walk 10 steps east and then 1 step north, you're hardly any farther from where you started than after the first 10. The difference and the link are at a right angle in just the same way.",
    ],
    fix: "Draw a right triangle with D and A as the short sides. The long side tells you how far the levels are from the middle.",
    always: "Difference and link: square both, add, take the root.",
  },
  {
    id: "half-the-gap", habit: "names", name: "Mixed up a whole and its half",
    thinking: "A lot of things in this lesson come as a whole and a half. There's the distance between the levels and from the middle to one of them, an angle and half of it, a full swing and the trip over. You used one where the other belongs, and everyone who works with two levels does that now and then.",
    why: [
      "Draw three lines: the middle, one level above it and one below. From the middle to a level is one step, which is A, or D, or μB. From level to level is two steps.",
      "A photon lifts the molecule from one level to the other, so it needs 2A. But what sharing gains is counted from the middle, so that's just A. In ammonia, A is 0.00005 eV and the gap is 0.0001 eV, and it's the gap that gives the 24 gigahertz.",
      "It's similar for a spin in a sideways field. A full turn takes it from up all the way back to up, and half a turn takes it to down.",
    ],
    fix: "Sketch the three lines, and mark what you're given and what you're asked for.",
    always: "Draw the middle and the two levels, then ask: one step or two?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is right, and you do need it along the way. After some work it's easy to feel you're done, but the question wants the step that comes after it, or the other part of it.",
    why: [
      "Take two homes 5 eV above and below the middle, with a link of 1 eV. The long side is 5.1, and that's where the level is. If that were the gain, these two would gain five times as much as two equal homes with the same link, which can't be right.",
      "Or take benzene. It's true that the picture predicts 360 kJ. But that number doesn't use the measurement yet, so it can't tell you how stable benzene is.",
    ],
    fix: "Say in words what your number is. Then read the last sentence of the question again and compare.",
    always: "Name your number, then read the last sentence again.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the rule upside down",
    thinking: "You had the right numbers but combined them the wrong way around. That happens easily when a rule says \"the more of this, the less of that\", because we expect more to give more.",
    why: [
      "Try an extreme case. A photon has no mass, and the electric force reaches all the way to the stars, so less mass must mean more reach. If your version gives the heavy particle the longer reach, it's upside down.",
      "Light works that way too. Blue light has more energy than red light, and it has the shorter wavelength.",
    ],
    fix: "Before you trust a rule, put it into words: if this gets larger, does that get larger or smaller?",
    always: "Make one number huge and see which way the answer goes.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Used the wrong kind of scaling",
    thinking: "You knew that one thing changes with the other, but not quite how. Maybe you made it proportional when it really goes with the square or by factors, or the other way around. Or a square or a root got lost along the way.",
    why: [
      "You meet three kinds of rule in this lesson. The rate of a spin is proportional to the field: twice the field, twice as fast. A chance is an amplitude squared, so 3/5 becomes 9/25. And a wave that dies away goes by factors: 37 percent is left after one step, 14 after two, 5 after three.",
      "If you mix them up, you soon get nonsense. Suppose the wave lost 63 percent of its starting size in every step. Then nothing would be left after two, and no molecule could hold together.",
    ],
    fix: "Before you scale anything, say which kind of rule it is.",
    always: "Proportional, squared, or by factors? Decide before you calculate.",
  },
  {
    id: "seen-is-swallowed", habit: "cause", name: "Took the absorbed color for the visible one",
    thinking: "A dye that works on red light sounds like a red dye. The calculation gives you a color, and it's tempting to think that's the color of the cloth.",
    why: [
      "Follow the light. White light falls on the cloth, the red stays in it, and your eye gets what's left. Leaves do the same thing. They absorb red and blue light for energy, and you see the green they send back.",
      "Or look at a red lamp through a piece of blue glass. The lamp looks dark, because blue glass is blue precisely because it absorbs red.",
    ],
    fix: "Take the absorbed color out of white light, and ask what's left.",
    always: "The absorbed color is missing. You see the rest.",
  },
  {
    id: "average-is-answer", habit: "names", name: "Took the average for a result",
    thinking: "Halfway between two states, you expected a value halfway between, like zero between −μB and +μB. And that would be right for the average of many measurements.",
    why: [
      "Toss a coin, and count heads as 1 and tails as 0. The average is one half, but no single toss ever comes out half heads.",
      "Now send spins that are at a right angle to the field through a magnet that sorts them, and see where they land. Half go up and half go down. The spot in the middle, where zero would be, stays empty.",
    ],
    fix: "Ask which values a single measurement can give. Then ask how often each one comes up.",
    always: "One measurement gives one of the definite values. Only the average lies between.",
  },
  {
    id: "compass-pull", habit: "everyday", name: "Expected the field to pull it into line",
    thinking: "A compass needle turns until it points along the field, and then it stays there. A spin is a little magnet too, so it seems the field should pull it into line in the same way.",
    why: [
      "Watch a compass closely. At first the needle swings back and forth, and it only settles down because friction takes its energy away. Without friction it would keep swinging.",
      "A spin has no friction, and it behaves like a top. Gravity pulls on a leaning top, but instead of falling over, the top swings around. A spin does that too. It goes around the field and always keeps the same tilt.",
    ],
    fix: "Draw the field as an axis, and let the spin go around it at a fixed angle.",
    always: "A spin goes around the field. It doesn't fall into line.",
  },
  {
    id: "fast-and-far", habit: "names", name: "Mixed up how fast and how far",
    thinking: "A stronger field does more, so it seems it should also carry the spin farther over. And it does do more of something, because everything goes faster.",
    why: [
      "Think of a clock. If you make it run twice as fast, its hand doesn't get any longer. The strength of the field is like the speed of the hand, and the direction of the field is what the hand goes around.",
      "Try the lesson's graph with the field at 45° from up. At most half goes over, whether the field is 1 or 2 thousandths of a tesla. With 2 it just gets there in half the time.",
    ],
    fix: "Ask two separate questions. Which way does the field point? That tells you how far. How strong is it? That tells you how fast.",
    always: "Strength sets how fast. Direction sets how far.",
  },
  {
    id: "heat-means-tough", habit: "direction", name: "Thought more heat meant a more stable molecule",
    thinking: "A lot of heat sounds like a lot of strength, so the molecule that gives off more seems to be the more stable one. Then the missing heat ends up on the wrong side.",
    why: [
      "Let two balls roll down into the same valley. The one that arrives faster must have started higher. In the same way, a molecule that gives off more heat on the way to the same end product must have started with more energy, and that makes it less stable.",
      "Benzene gives off only 208 kJ where we'd expect 360. It had less to give because it was already lower, and that's exactly why it's so hard to attack.",
    ],
    fix: "Draw the shared end product at the bottom, and draw each starting point above it by the heat it gives off.",
    always: "Same end product: less heat out means it started lower.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "Your pieces are right, but one of them went in the wrong way around: plus for minus, higher for lower, or parallel for opposite. That's easy to do when there's a level above and one below, and the two mixtures differ only by a minus sign.",
    why: [
      "Here the sign decides whether there's a molecule at all. E₀ − A holds two protons together, and E₀ + A drives them apart.",
      "It matters in a swap too. \"Up, down\" minus \"down, up\" turns into minus itself when you swap the two. With a plus in the middle, it stays the same.",
    ],
    fix: "Say in words whether the result should be higher or lower, or whether its sign should change. Then compare that with what you wrote.",
    always: "Say in words which way it goes, and only then look at the sign.",
  },
];

/** The lowest or the highest average energy that any mixture of two linked states has, found by trying the mixtures one after another. */
const tryMixtures = (first: number, second: number, link: number, best: (a: number, b: number) => number) => {
  let found = first;
  for (let i = 1; i < 6000; i++) { const c = Math.cos((Math.PI * i) / 6000), s = Math.sin((Math.PI * i) / 6000); found = best(found, first * c * c + second * s * s - 2 * link * c * s); }
  return found;
};
/** Lets the law of change work in small steps, starting surely in state 1. Energies are counted in ħ per unit of time. `see` is told the chance for state 2 after each step. */
const follow = (first: number, second: number, link: number, time: number, see?: (chance: number) => void) => {
  const rate = ([a, b, c, d]: number[]) => [first * b - link * d, link * c - first * a, second * d - link * b, link * a - second * c];
  const steps = Math.ceil(40 * time * (Math.abs(first) + Math.abs(second) + link)) + 200, dt = time / steps;
  let z = [1, 0, 0, 0];
  const go = (by: number[], much: number) => z.map((q, i) => q + by[i] * much);
  for (let i = 0; i < steps; i++) {
    const k1 = rate(z), k2 = rate(go(k1, dt / 2)), k3 = rate(go(k2, dt / 2)), k4 = rate(go(k3, dt));
    z = z.map((q, j) => q + (dt * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])) / 6);
    see?.(z[2] ** 2 + z[3] ** 2);
  }
  return z[2] ** 2 + z[3] ** 2;
};
/** The most that ever goes over, read off while the law of change runs for at least one full swing. */
const mostOver = (half: number, link: number) => { let most = 0; follow(half, -half, link, Math.PI / link, (c) => { most = Math.max(most, c); }); return most; };
/** Right triangles in whole numbers: two short sides and the long one. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [9, 12, 15], [12, 9, 15], [20, 21, 29], [21, 20, 29], [12, 16, 20], [16, 12, 20]] as const;
/** Planck's constant in millionths of an eV times billionths of a second, rounded as in the questions, and the exact one divided by 2π for the proofs. */
const H = 4.14, HB = 4.1357 / (2 * Math.PI);

const sharedBond: Idea = {
  id: "shared-bond", name: "Why sharing makes a bond", concept: true,
  spot: "There's one electron and two atoms, or anything else that can leak from one home to another. You're asked what attracts, what repels, or how the distance matters.",
  teach: [
    "Imagine two neighbors who share a snow shovel. If they live next door to each other, it goes back and forth all day and they're both better off. If they live a day's walk apart, sharing is useless. So it pays to live closer, even though nobody is pulling them together.",
    "An electron shared by two protons works in much the same way. The link A tells us how easily it gets across, and in the added mixture, sharing lowers the energy by A. At 0.2 nanometers the pair is 1.4 eV below an atom and a distant proton, and at 0.14 nanometers it's 2.4 eV below. The energy goes down as they get closer, so they're pulled together. That's the bond.",
    "So why don't they fall into each other? The two protons also repel, and when they're very close, the repulsion grows faster than what sharing gains. At 0.08 nanometers the energy is back up to −2.3 eV. The lowest point is in between, at 0.106 nanometers, and that's where the pair settles.",
    "It all depends on the link. The electron's wave dies away between the protons by the same factor in every step, so at twice the distance the link isn't half as strong but very much weaker. And in the subtracted mixture the same link raises the energy, so there the protons fly apart.",
  ],
  see: {
    demo: { plot: "ionbond" },
    guess: "With the full link, the lowest point of the lower curve is 2.8 eV below zero. If you make the link half as strong, will the bond be half as deep? Take a guess, then slide the link to 50% and find the new lowest point.",
    saw: "It's only about 0.7 eV deep, a quarter and not a half, and it's farther out, near 0.17 nm. With half the link, the repulsion between the protons wins much sooner. So a bond is very sensitive to how easily the electron gets across.",
  },
  plan: [
    "Name the two homes and what goes between them.",
    "Ask what the change does to the link. A shorter distance or an easier hill makes it stronger.",
    "Pick the mixture. The added one is at E₀ − A, the subtracted one at E₀ + A.",
    "See which way the energy goes down. That's the way things get pushed.",
    "Remember that E₀ shoots up when the two protons get very close.",
  ],
  say: {
    ask: "How can one electron hold two protons together when the protons repel each other?",
    points: ["The electron can be at either proton, with an amplitude to go across", "In the added mixture the energy is lower than at either home", "The closer the protons, the stronger the link and the lower the energy", "Very close up the repulsion wins, so they stay a certain distance apart"],
    model: "The electron doesn't belong to just one proton. It's in a mixture of both homes, and in the added mixture its energy is lower than it would be at either one. The closer the protons are, the more easily the electron gets across and the lower the energy goes, so they're pulled together. That stops when their own repulsion grows faster than what sharing gains, and that's where they stay.",
  },
  step: "So that is a bond",
  before: { lesson: "maser", what: "the two mixtures of ammonia, one above and one below the middle" },
  make: fromCases({
    1: [
      (r) => {
        const [thing, hill, home] = r.pick([["The electron of a hydrogen atom", "a hill of energy to a bare proton 0.5 nm away", "at the other proton"], ["The nitrogen of an ammonia molecule", "the hill in the middle of the three hydrogens", "on the other side"], ["A proton that sits at one of two equal oxygens in a small molecule", "a low hill between the two", "at the other oxygen"], ["An electron in a tiny box on a chip", "a thin wall to a second box", "in the second box"]] as const);
        return {
          question: `${thing} faces ${hill}, and it doesn't have enough energy to get over. Can it ever be found ${home}?`,
          right: ["Yes, because its wave reaches through the hill", "Inside the hill the wave dies away, but it doesn't stop. What's left of it on the far side is the amplitude to be there."],
          wrong: [["No, because it doesn't have the energy", "A ball would stay there forever. But a wave only dies away inside the hill, and if the hill is thin, some of it is left on the other side.", "little-ball"], ["Only if something gives it the energy first", "That's another way to get over, and heat can do it. But it isn't needed, because the wave leaks through without any help.", "little-ball"]],
          solution: ["A ball couldn't do it. Without enough energy, it can't get over.", "But the wave doesn't end where the hill begins. It dies away by the same factor in every step.", `The hill is thin, so a little of the wave is left on the far side. That's an amplitude to be found ${home}.`],
          sense: "How much this matters depends on the thickness. Behind a thick hill there's so little left that you could wait forever.",
          because: "We can measure crossings like this. Without them, ammonia would have one level where experiments find two.",
        };
      },
      (r) => {
        const [near, far] = r.pick([[0.12, 0.2], [0.14, 0.24], [0.16, 0.3], [0.14, 0.2], [0.12, 0.16]] as const);
        return {
          question: `The two protons of H₂⁺ are moved from ${far} nm apart to ${near} nm, and the electron stays in the added mixture. What happens to the link and the energy?`,
          right: ["The link grows and the energy goes down", "The electron doesn't have as far to go, so more of its wave gets there. And the energy of the added mixture is E₀ − A, so a larger A lowers it."],
          wrong: [["The link grows and the energy goes up", "The link does grow. But in the added mixture it's subtracted from E₀, so the energy goes down.", "lost-sign"], ["The link shrinks and the energy goes up", "The link isn't a string that goes slack. It tells you how easily the electron gets across, and a shorter distance makes that easier.", "upside-down"]],
          solution: [`At ${near} nm the electron has less distance to cross than at ${far} nm.`, "So the wave doesn't die away as much, and the link A grows.", "The added mixture has the energy E₀ − A, so its energy goes down."],
          sense: "This works down to 0.106 nm. Any closer, and the repulsion between the protons takes over.",
          because: `If you let go of the protons at ${far} nm, they move toward each other. Nothing that starts from rest moves by itself to where its energy is higher.`,
        };
      },
      (r) => {
        const [a, b, e] = r.pick([["a hydrogen atom and a proton", "protons", "the electron"], ["a cesium atom and a cesium ion", "ions", "the outer electron"], ["a lithium atom and a lithium ion", "ions", "the outer electron"], ["a sodium atom and a sodium ion", "ions", "the outer electron"]] as const);
        return {
          question: `You bring ${a} close together and wait until ${e} is in the lowest state of the pair. Which of the two is it at now?`,
          right: [`It's equally likely at either one, in one steady mixture`, "The two homes are alike, so the state with the lowest energy uses both of them equally."],
          wrong: [["At the one where it started, because it belongs there", "The lowest state has no memory of where the electron started. The two homes are exactly alike, so it can't prefer one.", "one-or-other"], ["First at one and then at the other, back and forth", "That would happen if you had just put it at one of them. But in the lowest state, nothing changes with time.", "one-or-other"]],
          solution: [`The two ${b} are alike, so the electron has the same energy E₀ at each.`, "With a link, the states of definite energy are the added and the subtracted mixture.", "In both of them the two amplitudes are the same size, so there's a chance of one half for each side."],
          sense: "Nothing about the pair could tell you which side is which, so the answer has to treat them both the same.",
          because: `Turn the pair around, and the ${b} have changed places, but nothing you can measure is different. So neither can have more than half.`,
        };
      },
      (r) => {
        const [near, e1, far, e2] = r.pick([[0.14, "−2.43", 0.2, "−1.42"], [0.16, "−2.09", 0.24, "−0.90"], [0.12, "−2.71", 0.16, "−2.09"], [0.2, "−1.42", 0.3, "−0.41"]] as const);
        return {
          question: `The energy of two protons that share an electron is ${e1} eV at ${near} nm and ${e2} eV at ${far} nm. In between it changes smoothly. Which way are the protons pushed there?`,
          right: ["Toward each other", "The energy is lower when they're closer, and things are pushed the way the energy goes down."],
          wrong: [["Away from each other, because the energy is below zero", "Being below zero only tells you that they're bound. What pushes them is the slope, and the energy goes down toward the smaller distance.", "lost-sign"], ["Away from each other, because both have a plus charge", "They do repel, but this energy already includes that, along with what the electron does. The total goes down as they get closer.", "familiar-force"]],
          solution: [`Compare the two energies: ${e1} eV at ${near} nm is lower than ${e2} eV at ${far} nm.`, "So the energy goes down as they get closer.", "Force is the slope of the energy, and it points the way the energy goes down. That's toward each other."],
          sense: "Picture a ball on a slope whose lower end is at the smaller distance. That's where it rolls.",
          because: "To pull them apart, somebody would have to raise the energy, and that takes work. So they must be holding on to each other.",
        };
      },
    ],
    2: [
      (r) => {
        const [r0, e, e0] = r.pick([[0.08, "−2.27", "0.08 nm"], [0.09, "−2.65", "0.09 nm"], [0.06, "−0.23", "0.06 nm"]] as const);
        return {
          question: `The energy of H₂⁺ is lowest at 0.106 nm, where it's −2.80 eV. You squeeze the protons together to ${r0} nm, where it's ${e} eV, and let go. What do they do?`,
          right: ["They move apart, back toward 0.106 nm", "On this side of the valley the energy goes down as the distance grows, because the repulsion rises faster than what sharing gains."],
          wrong: [["They keep moving closer, because the link is stronger there", "It's true that the link is stronger. But E₀ includes the repulsion of the protons, and this close it has gone up even more.", "one-part-only"], ["They stay there, because the energy is still below zero", "Being below zero means they're bound, but not that they're at rest. They can only rest at the bottom of the valley.", "stopped-early"]],
          solution: [`Compare: ${e} eV at ${e0} is higher than −2.80 eV at 0.106 nm.`, "So from here the energy goes down as the distance grows.", "They're pushed apart, back toward the bottom of the valley."],
          sense: "It acts like a spring, which pushes back when you squeeze it and pulls back when you stretch it.",
          because: "Getting closer would cost energy that nobody gives them. The slope is zero only at the bottom, so that's the only place they can rest.",
        };
      },
      (r) => {
        const [who, d] = [r.pick(PEOPLE), r.pick(["1 centimeter", "1 millimeter", "10 centimeters"])];
        return {
          question: `${who} says: "If an electron is shared by all the protons it can leak to, then the atom in my hand shares its electron with an atom ${d} away." What's the best answer?`,
          right: ["In principle yes, but crossing takes unimaginably long", "The wave drops to 37 percent over every 0.053 nm. After millions of those steps, the time to cross is a number with millions of digits."],
          wrong: [["Yes, and it goes back and forth all the time", "The link shrinks by the same factor in every tiny step. At this distance it isn't just a little weaker, it's weaker than you could ever measure.", "wrong-power"], ["No, because without enough energy an electron can never leave its atom", "When two atoms are side by side, it does cross without the energy. What keeps it from happening here is the distance.", "little-ball"]],
          solution: ["The link drops by the same factor in every step, and a step is only 0.053 nm.", `There are many millions of steps in ${d}.`, "The time to go over is h/(4A). With a link this tiny, that's a number with millions of digits, far longer than the age of the universe."],
          sense: "At 0.1 nm it takes less than a thousandth of a millionth of a millionth of a second. Only the distance is different.",
          because: "Atoms in a thin gas behave as if each had its own electron, and nobody has ever seen one leak across a gap like that.",
        };
      },
      (r) => {
        const [what, away] = r.pick([["the electron is in the subtracted mixture", "0.106 nm"], ["the electron is in the upper of the two states", "0.12 nm"], ["the two amplitudes of the electron are equal in size but have opposite signs", "0.14 nm"]] as const);
        return {
          question: `Two protons are ${away} apart, and ${what}. What happens when you let go of the protons?`,
          right: ["They fly apart", "In this mixture the energy is E₀ + A. The link raises it, and raises it more the closer they get, so they're pushed outward."],
          wrong: [["They hold together, just more weakly", "That would be a shallower valley. But here the link adds to the energy, so there's hardly a valley at all.", "lost-sign"], ["They hold together just as well, because the electron is shared equally in both mixtures", "It is shared equally in both. But what matters is the energy, which is E₀ − A in one and E₀ + A in the other.", "one-part-only"]],
          solution: ["This is the subtracted mixture, with the energy E₀ + A.", "As the protons get closer, A grows, so this energy goes up. The repulsion in E₀ goes up too.", "So the energy goes down as they move apart, and that's the way they're pushed."],
          sense: "At 0.106 nm this level is about 9 eV above an atom and a distant proton, so nothing stays up there.",
          because: "When light lifts the electron from the lower state to the upper one, these molecules are seen to break in two.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), depth = r.pick(["2.8 eV", "about 270 kJ per mole"]);
        return {
          question: `${who} asks what the depth of the valley of H₂⁺, ${depth}, really means. What do you say?`,
          right: ["It's the energy it takes to pull the proton and the atom far apart", "Far apart the energy is zero, and in the valley it's lower by that much. To get out, you pay the difference."],
          wrong: [["It's the energy stored in the bond, which comes out when you break it", "It's the other way around. You get energy out when the bond forms, and you have to put it back in to break it.", "lost-sign"], ["It's the energy needed to pull the electron out of the molecule", "That's a different energy. Here the electron stays with one of the protons, and only the two halves are separated.", "one-part-only"]],
          solution: ["Zero means an atom with the other proton far away.", "In the valley the energy is lower than that by the depth.", "So to pull them far apart, you have to put in exactly this energy."],
          sense: "It's like a ball in a pit, where the depth tells you how much work it takes to lift it out.",
          because: "When a proton and an atom join, they give off this energy, for example as light. To separate them again, you have to give it back.",
        };
      },
      (r) => {
        const [thing, change] = r.pick([["H₂⁺", "the hill between the protons were made much higher and wider"], ["two linked boxes on a chip", "the wall between them were made much thicker"], ["H₂⁺", "the electron could no longer leak from one proton to the other"]] as const);
        return {
          question: `Imagine that in ${thing} ${change}, and everything else stayed the same. What would happen to the two levels?`,
          right: ["They'd move together, and sharing would gain nothing", "The levels are at E₀ − A and E₀ + A. When the link A goes to zero, both go to E₀."],
          wrong: [["Both would go down, because the electron is held more firmly", "The middle, E₀, stays where it is. Only the link gets weaker, so the lower level goes up and the upper one goes down.", "one-part-only"], ["They'd move farther apart, because the homes are more separated", "Separating the homes makes the link weaker, and it's the link that pushes the levels apart.", "upside-down"]],
          solution: ["The harder it is to cross, the smaller the link A.", "The levels are E₀ − A and E₀ + A, so the gap between them is 2A.", "As A goes to zero, both end up at E₀. Then no mixture has less energy than a single home, and sharing gains nothing."],
          sense: "If there's no way across, it can't matter that there's a second home at all.",
          because: "Without any crossing, the two homes have nothing to do with each other, so each has the energy it would have alone.",
        };
      },
    ],
    3: [
      (r) => {
        const factor = r.pick(["about 200 times", "207 times"]);
        return {
          question: `A muon is like an electron but ${factor} as heavy. Suppose a muon holds two protons together instead of an electron. How big is this molecule compared with H₂⁺?`,
          right: ["Roughly 200 times smaller", "The wave dies away with q = √(2mW), and in a muon atom W is larger by the same factor as m. So q is about 200 times larger, and every distance shrinks by that much."],
          wrong: [["The same size, because the charges are the same", "The charges are the same. But how far the wave reaches depends on the mass, and that's what makes the link.", "one-part-only"], ["Larger, because a heavy particle pushes the protons apart", "A heavier particle doesn't push harder. Its wave dies away over a shorter distance, so the protons have to come closer to share it.", "little-ball"]],
          solution: ["The size of the molecule depends on how far the wave leaks, and it drops to 37 percent over ħ/√(2mW).", "In an atom with a muon, m is about 200 times larger, and so is the energy W that holds it.", "√(200 × 200) = 200, so every step is 200 times shorter.", "So the protons have to get about 200 times closer before the link is just as strong."],
          sense: "When they're this close, two heavy hydrogen nuclei can leak into each other and fuse. This has been seen, even at room temperature.",
          because: "If you make every length 200 times shorter and every energy 200 times larger, the whole problem looks just like H₂⁺ again.",
        };
      },
      (r) => {
        const [atom, W, bond] = r.pick([["sodium", "5.1", "0.35"], ["lithium", "5.4", "0.31"]] as const);
        return {
          question: `It takes 13.6 eV to pull the electron out of hydrogen, but only ${W} eV for the outer electron of ${atom}. How far apart would you expect two ${atom} ions that share one electron to be, compared with 0.106 nm in H₂⁺?`,
          right: ["Farther apart, and more weakly held", `With less energy missing, the wave dies away more slowly and the link reaches farther. The measured distance is about ${bond} nm.`],
          wrong: [["Closer, because the electron gets across more easily", "It does get across more easily, but that means the link is already strong at a larger distance. The ions don't need to come closer, and they're too big to.", "upside-down"], ["The same, because the shared electron and its charge are the same", "The electron is the same, but the energy it's missing in between isn't. That decides how fast its wave dies away.", "one-part-only"]],
          solution: ["Between the ions, the wave dies away with q = √(2mW), where W is the missing energy.", `Here W is smaller, so q is smaller and the wave reaches farther.`, `So the link is already strong at a larger distance, and the ions settle farther out, at about ${bond} nm.`, "All the energies are smaller than in hydrogen, so the bond is weaker too, about 1 eV."],
          sense: "Atoms that hold their electron loosely are large, and so are their molecules.",
          because: "In an atom like this, the outer electron is already three or more times as far out as in hydrogen, so two of these clouds meet at a larger distance.",
        };
      },
      (r) => {
        const what = r.pick(["A flash of ultraviolet light", "A fast electron flying past", "A collision"]);
        return {
          question: `${what} lifts the electron of H₂⁺ from the lower to the upper mixture. The protons are at 0.106 nm and haven't had time to move. What happens next?`,
          right: ["The molecule falls apart, and the two pieces fly off fast", "In the upper mixture the energy goes down all the way out, from about 9 eV to 0. The difference becomes energy of motion."],
          wrong: [["It stays together and slowly swings back and forth", "To swing back and forth, it would need a valley. In the subtracted mixture there's only a slope that leads outward.", "lost-sign"], ["Nothing, because the electron is still shared by the same two protons", "It's still shared half and half. But the sign between the two amplitudes has changed, and that changes the energy.", "one-part-only"]],
          solution: ["Now the energy is E₀ + A instead of E₀ − A. At 0.106 nm that's about +9 eV.", "Far apart it's 0, and in between it goes down all the way.", "So the protons are pushed apart, and about 9 eV turn into the motion of the two pieces."],
          sense: "Lifting the electron takes about 2.8 + 9 = 11.8 eV, so visible light, with 3 eV at most, can't do it.",
          because: "When light breaks H₂⁺ apart, detectors catch pieces that move with several eV of energy.",
        };
      },
      (r) => {
        const [d1, d2, n1, n2] = r.pick([[0.5, 1, "ten", "twenty"], [0.6, 1.2, "eleven", "twenty-two"], [0.7, 1.4, "thirteen", "twenty-six"]] as const);
        return {
          question: `Two protons are ${d1} nm apart, and the electron needs a certain time to go over. Now you double the distance to ${d2} nm. How does the time change?`,
          right: ["It gets many thousands of times longer", `It was about ${n1} steps of 0.053 nm, and now it's about ${n2}. Every step costs nearly the same factor, so you multiply by the factor of the first half all over again.`],
          wrong: [["It doubles", "That's how it would be for something that runs across at a steady speed. A leaking wave loses a factor in every step.", "little-ball"], ["It gets four times as long", "A square would be a good guess for a force that spreads out. But this wave dies away by factors, which is far steeper.", "wrong-power"]],
          solution: ["The time to go over is h/(4A), so we need to know what happens to the link.", `The wave drops to 37 percent over every 0.053 nm, and doubling the distance adds about ${n1} more steps.`, `Each step makes the time about 2.7 times longer, and ${n1} factors of 2.7 make many thousands. (The exact link also has the distance in front, which softens this a little.)`],
          sense: "Going from 0.1 nm to 1 nm, the lesson found a factor of millions.",
          because: "Double the distance three more times, and the time is far longer than the age of the universe. No doubling or squaring could do that.",
        };
      },
    ],
  }),
};

/** Two states with a difference and a link, as they turn up in real things. The unit, and what the energies are about. */
const PAIRS = [
  ["An electron can be at either of two different atoms", "eV", "with the electron at one atom", "with it at the other"],
  ["An electron can be in either of two tiny boxes on a chip", "millionths of an eV", "in one box", "in the other"],
  ["A molecule can flip like ammonia, and an electric field makes its two sides unequal", "millionths of an eV", "on one side", "on the other"],
  ["A proton can be at either of two different oxygens", "thousandths of an eV", "at one oxygen", "at the other"],
] as const;

const unequalHomes: Idea = {
  id: "unequal-homes", name: "What a link does to two levels",
  spot: "Two states have a link A, and they're either equal or lie D above and D below the middle. You're asked where the levels are, how large the gap is, or what sharing gains.",
  teach: [
    "Put a finger on the edge of a table and move it 5 cm along the edge. Now move it 1 cm straight in. How far is it from where it started? Not 6 cm, only 5.1. A small step sideways hardly adds anything to a long distance. But if you hadn't moved along the edge at all, that same 1 cm would be the whole distance.",
    "The two levels work just like this. D is the distance along the edge, which is how far each home is from the middle. The link A is the step sideways. How far you end up from the start is how far each level is from the middle: √(D² + A²).",
    "So the link gives you its full A only when the homes are equal. With D = 5 and A = 1, the lower level is at 5.1 instead of 5, so sharing gains just 0.1. Unequal partners don't share well.",
    "The link always pushes the two levels apart, and the upper one goes up as much as the lower one goes down. So the middle stays where it is, and the gap between the levels is twice the long side.",
  ],
  see: {
    demo: { plot: "levels" },
    guess: "Set the link to 1. In the middle of the graph, where the homes are equal, the lower level is 1 below zero. Now look at a difference of 4, so that each home is 2 from the middle. How far below 2 is the lower curve there? Guess first.",
    saw: "At a difference of 4 it's at −2.24. Without a link the lower home would be at −2, so the same link now gains only 0.24. Far from the middle, the curves come very close to the straight lines, and there the link is worth almost nothing.",
  },
  plan: [
    "Find the middle of the two energies, and D, the distance of each one from it.",
    "Write down the link A. Its sign doesn't matter for the levels.",
    "Long side = √(D² + A²). The levels are that far above and below the middle.",
    "See what the question wants. A level: middle ± long side. The gap: twice the long side. The gain: long side − D.",
  ],
  say: {
    ask: "Why does a shared electron hold two equal atoms together well, and two very different ones badly?",
    points: ["What matters is how much the link lowers the lower level", "With equal homes, that's the whole link A", "With unequal homes it's √(D² + A²) − D, which is much smaller", "The electron then spends nearly all its time at the cheaper atom, so it's hardly shared"],
    model: "Sharing helps because it pushes the lower level down. With equal atoms, it goes down by the whole link. With unequal atoms, that level is already low because one atom is cheaper, and the link adds only a little, since the two combine like the sides of a right triangle. The electron spends nearly all its time at the cheaper atom, and that's hardly sharing.",
  },
  step: "What does sharing gain now?",
  before: { lesson: "maser", what: "how the levels of ammonia move in an electric field, worked out line by line" },
  make: (r, level): Made | null => {
    const who = r.pick(PEOPLE);
    if (level === 1 && r.chance(0.5)) {
      const [story, unit, low, high] = r.pick([["Two equal atoms share a single electron. Stuck at one of them, it would have an energy of", "eV", -14, -4], ["An electron can be in either of two equal boxes on a chip. Stuck in one, it would have an energy of", "thousandths of an eV", 8, 30], ["Two pictures of a molecule look exactly alike. Each one alone would have an energy of", "eV", -20, -6]] as const);
      const E0 = r.int(low * 2, high * 2) / 2, A = r.int(4, 30) / 10, up = r.chance(0.35), s = up ? 1 : -1, value = E0 + s * A;
      const show = (x: number) => `${num(x)} ${unit}`, line = (k: number) => `${num(E0)} ${k < 0 ? "−" : "+"} ${num(Math.abs(k))} = ${num(E0 + k)}`;
      return {
        question: `${story} ${num(E0)} ${unit}. The link between the two is ${num(A)} ${unit}. What is the ${up ? "highest" : "lowest"} level?`,
        right: { text: show(value), value, why: `The two are equal, so the levels are at E₀ − A and E₀ + A. The ${up ? "upper" : "lower"} one is ${line(s * A)}.` },
        wrong: [
          { text: show(E0 - s * A), value: E0 - s * A, why: `That's the other level. The ${up ? "highest" : "lowest"} one is ${up ? "above" : "below"} ${num(E0)}.`, mistake: "lost-sign", work: [line(-s * A)] },
          { text: show(E0), value: E0, why: "That's the energy of one home by itself. You still need what the link does.", mistake: "one-part-only", work: [`E₀ = ${num(E0)}`] },
          { text: show(E0 + 2 * s * A), value: E0 + 2 * s * A, why: `Twice ${num(A)} is the gap between the levels. From the middle to one level it's ${num(A)}.`, mistake: "half-the-gap", work: [line(2 * s * A)] },
        ],
        solution: [`The two homes are alike, so D = 0 and the levels are at E₀ ± A.`, `For the ${up ? "highest" : "lowest"} level we use the ${up ? "plus" : "minus"}: ${line(s * A)} ${unit}.`],
        sense: `Sharing makes one level lower and one higher, with ${num(E0)} halfway between them.`,
        proof: () => tryMixtures(E0, E0, A, up ? Math.max : Math.min),
      };
    }
    if (level === 1) {
      const [story, unit] = r.pick(PAIRS), [a, b, c] = r.pick(TRIPLES), k = r.pick(unit === "eV" ? [0.1, 0.2] : [1, 2, 5]), D = round(a * k, 5), A = round(b * k, 5), L = round(c * k, 5), up = r.chance(0.5);
      return {
        question: `${story}. The two states lie ${num(D)} above and ${num(D)} below the middle, and the link is ${num(A)}, all in ${unit}. How far ${up ? "above" : "below"} the middle is the ${up ? "upper" : "lower"} level?`,
        right: { value: L, why: `It's the long side of the triangle: √(${num(D)}² + ${num(A)}²) = ${num(L)}.` },
        wrong: [
          { value: D + A, why: "You just added them. But the difference and the link are at a right angle, so it's their squares that add.", mistake: "added-plainly", work: [`${num(D)} + ${num(A)} = ${num(D + A)}`] },
          { value: D, why: "That's where the level would be without a link. The link pushes it farther from the middle.", mistake: "one-part-only", work: [`D = ${num(D)}`] },
          { value: A, why: "That would be right for two equal states, but these two are different.", mistake: "one-part-only", work: [`A = ${num(A)}`] },
          { value: 2 * L, why: "That's the gap between the lower and the upper level. From the middle, it's half of that.", mistake: "half-the-gap", work: [`2 × ${num(L)} = ${num(2 * L)}`] },
        ],
        typed: { unit, hint: "D and the link are the two short sides of a right triangle. How long is the third side?" },
        solution: [`D is ${num(D)} and A is ${num(A)}, and they're the short sides of a right triangle.`, `${num(D)}² + ${num(A)}² = ${num(D * D, 5)} + ${num(A * A, 5)} = ${num(L * L, 5)}, and the root is ${num(L)}.`],
        sense: `It's more than ${num(Math.max(D, A))} and less than ${num(D + A)}, as the long side has to be.`,
        proof: () => Math.abs(tryMixtures(D, -D, A, up ? Math.max : Math.min)),
      };
    }
    if (level === 2) {
      const [story, unit, here, there] = r.pick(PAIRS), k = unit === "eV" ? 0.5 : r.pick([5, 10]), A = k * r.pick([1, 2, 3, 4]), D = k * r.int(1, 12);
      if (D < A * 0.7 || D > A * 7) return null;
      const L = Math.hypot(D, A), g = round(L - D, L - D < 10 ? 3 : 4), long = round(D + g, 7);
      if (r.chance(0.5)) return {
        question: `${story}. Without a link, its energy would be ${num(2 * D)} higher ${here} than ${there}. The link is ${num(A)}, all in ${unit}. How much lower does the link make the lowest level?`,
        right: { value: L - D, why: `Each state is ${num(D)} from the middle. √(${num(D)}² + ${num(A)}²) − ${num(D)} = ${num(long, 7)} − ${num(D)} = ${num(g)}.` },
        wrong: [
          { value: A, why: `You only gain the full ${num(A)} when the two homes are equal. These differ by ${num(2 * D)}.`, mistake: "added-plainly", work: [`The link is ${num(A)}, so the gain is ${num(A)}.`] },
          { value: L, why: `That's how far the level is from the middle. Without the link it was already ${num(D)} below.`, mistake: "stopped-early", work: [`√(${num(D)}² + ${num(A)}²) = ${num(long, 7)}`] },
          { value: Math.hypot(2 * D, A) - 2 * D, why: `${num(2 * D)} is the difference between the two states. Each one is only half as far from the middle.`, mistake: "half-the-gap", work: [`√(${num(2 * D)}² + ${num(A)}²) − ${num(2 * D)} = ${num(round(Math.hypot(2 * D, A) - 2 * D, 2))}`] },
        ],
        typed: { unit, hint: `How far is each state from the middle? Then find the long side, and see how much lower that is than before.` },
        solution: [`The two differ by ${num(2 * D)}, so each is D = ${num(D)} from the middle.`, `With the link, the lower level is √(${num(D)}² + ${num(A)}²) = ${num(long, 7)} below the middle.`, `Without the link it was ${num(D)} below. So the gain is ${num(long, 7)} − ${num(D)} = ${num(g)}.`],
        sense: `Two equal homes with this link would gain ${num(A)}. The difference has cost us ${g < A / 2 ? "most" : "part"} of that${D > 2 * A ? ". The quick estimate A²/(2D) gives " + num(round((A * A) / (2 * D), 3)) : ""}.`,
        proof: () => -D - tryMixtures(D, -D, A, Math.min),
      };
      if (L < 1.08 * D) return null;
      const mid = k * r.int(-16, -4), E1 = mid + D, E2 = mid - D;
      return {
        question: `${story}. Without a link, the energies would be ${num(E1)} ${here} and ${num(E2)} ${there}, and the link is ${num(A)}, all in ${unit}. How far apart are the two levels?`,
        right: { value: 2 * L, why: `Half the difference is ${num(D)}. The levels are √(${num(D)}² + ${num(A)}²) = ${num(L, 4)} above and below the middle, so they're ${num(2 * L)} apart.` },
        wrong: [
          { value: L, why: "That's from the middle to one level. The question asks for the gap between the two levels.", mistake: "half-the-gap", work: [`√(${num(D)}² + ${num(A)}²) = ${num(L, 4)}`] },
          { value: 2 * D, why: "That's how far apart they'd be without a link. A link always pushes them farther apart.", mistake: "one-part-only", work: [`${num(E1)} − (${num(E2)}) = ${num(2 * D)}`] },
          { value: 2 * D + 2 * A, why: "You added the full link on top. But for the difference and the link, it's the squares that add.", mistake: "added-plainly", work: [`${num(2 * D)} + 2 × ${num(A)} = ${num(2 * D + 2 * A)}`] },
          { value: Math.hypot(2 * D, A), why: `You combined the whole difference ${num(2 * D)} with a single link. Either count both from the middle, or double both.`, mistake: "half-the-gap", work: [`√(${num(2 * D)}² + ${num(A)}²) = ${num(Math.hypot(2 * D, A))}`] },
        ],
        typed: { unit, hint: "First find how far each energy is from the middle. The gap is twice the long side." },
        solution: [`The two energies differ by ${num(2 * D)}, so D = ${num(D)}.`, `Long side: √(${num(D)}² + ${num(A)}²) = ${num(L, 4)}.`, `One level is that far above the middle and the other that far below: 2 × ${num(L, 4)} = ${num(2 * L)}.`],
        sense: `It's more than the ${num(2 * D)} without a link, and more than the ${num(2 * A)} of two equal homes.`,
        proof: () => tryMixtures(E1, E2, A, Math.max) - tryMixtures(E1, E2, A, Math.min),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [a, b, c] = r.pick(TRIPLES), k = r.pick([1, 2, 3, 4]), G0 = a * k, diff = b * k, G = c * k;
      if (G > 100 || G0 < 5) return null;
      return {
        question: `A molecule flips like ammonia. Without a field, its two levels are ${G0} gigahertz apart. (If you divide a gap by h, you can give it in gigahertz.) In a certain field the gap is ${G} gigahertz. By how many gigahertz do the energies of the two sides now differ?`,
        right: { value: diff, why: `The gap is the long side, and the difference and the ${G0} from the link are the short ones: √(${G}² − ${G0}²) = ${diff}.` },
        wrong: [
          { value: G - G0, why: `The gap did grow by ${G - G0}. But the difference and the link add as squares, so the difference between the sides is larger than that.`, mistake: "added-plainly", work: [`${G} − ${G0} = ${G - G0}`] },
          { value: diff / 2, why: "That's how far each side has moved from the middle. The question asks how far apart they are.", mistake: "half-the-gap", work: [`√(${G}² − ${G0}²) / 2 = ${num(diff / 2)}`] },
          { value: Math.hypot(G, G0), why: `You added the squares. But ${G} is already the long side, and you're looking for a short one.`, mistake: "upside-down", work: [`√(${G}² + ${G0}²) = ${num(Math.hypot(G, G0))}`] },
        ],
        typed: { unit: "gigahertz", hint: "Double all three sides of the triangle, and it's still a right triangle, with sides 2D, 2A and the gap. Which one do you need?" },
        solution: [`Without a field, the gap is 2A = ${G0}.`, `In the field it's 2√(D² + A²) = ${G}. That's the long side of a triangle with short sides 2D and 2A.`, `So (2D)² = ${G}² − ${G0}² = ${num(G * G)} − ${num(G0 * G0)} = ${num(diff * diff)}.`, `The two sides differ by 2D = ${diff} gigahertz.`],
        sense: `Check it by going forward: √(${diff}² + ${G0}²) = ${G}.`,
        proof: () => solve((d) => tryMixtures(d / 2, -d / 2, G0 / 2, Math.max) * 2 - G, 0, 400),
      };
    }
    if (kind === 1) {
      const A = r.pick([1, 1.2, 1.5, 2, 2.4, 3]), share = r.pick([0.1, 0.2, 0.25, 0.4, 0.5]), g = round(A * share, 4), D = (A * A - g * g) / (2 * g);
      if (D > 10) return null;
      return {
        question: `${who} is looking for two different atoms that one electron can still hold together. The link will be ${num(A)} eV, and sharing has to lower the energy by at least ${num(g)} eV. What's the farthest the two homes can be above and below the middle?`,
        right: { value: D, why: `√(D² + A²) has to be D + ${num(g)}. Square it: A² = 2 × ${num(g)} × D + ${num(g)}², so D = (${num(A * A)} − ${num(g * g, 5)}) / ${num(2 * g)} = ${num(D)} eV.` },
        wrong: [
          { value: 2 * D, why: "That's how far apart the two homes can be. The question asks how far each can be from the middle.", mistake: "half-the-gap", work: [`(${num(A * A)} − ${num(g * g, 5)}) / ${num(g)} = ${num(2 * D)}`] },
          { value: A - g, why: `You let the difference use up the link at a steady rate. But a difference costs a lot at first and then less and less.`, mistake: "added-plainly", work: [`${num(A)} − ${num(g)} = ${num(A - g)}`] },
          { value: A * A - g * g, why: `This is 2 × ${num(g)} × D, so you still have to divide.`, mistake: "stopped-early", work: [`${num(A * A)} − ${num(g * g, 5)} = ${num(A * A - g * g)}`] },
        ],
        typed: { unit: "eV", hint: "Write down the condition: √(D² + A²) = D + gain. If you square both sides, D² drops out." },
        solution: [`The gain is √(D² + A²) − D, and we set it equal to ${num(g)}.`, `So √(D² + A²) = D + ${num(g)}.`, `Square both sides: D² + A² = D² + 2 × ${num(g)} × D + ${num(g)}². The D² drops out.`, `${num(A * A)} = ${num(2 * g)} D + ${num(g * g, 5)}, so D = (${num(A * A)} − ${num(g * g, 5)}) / ${num(2 * g)} = ${num(D)} eV.`],
        sense: `Equal homes would gain the full ${num(A)} eV. The less you need to gain, the more the homes can differ.`,
        proof: () => solve((d) => -d - tryMixtures(d, -d, A, Math.min) - g, 0, 60),
      };
    }
    const U = r.pick([6, 8, 9, 10, 12, 14, 15, 16, 20]), a = r.pick([1, 1.5, 2, 2.5, 3, 4]), D = U / 2, L = Math.hypot(D, a), push = L - D, p = round(push, 3);
    if (U < 2.4 * a) return null;
    const costly = r.pick(["the state in which both electrons are at the same proton", "a state in which the electron cloud is pulled out of shape", "one more picture of the molecule, a costly one", "the state with the electron in a higher level of its atom"]);
    return {
      question: `In a first sketch of a molecule, you left out ${costly}. It's ${U} eV above the lowest level of your sketch, and the link between them is ${num(a)} eV. How much does the lowest level move when you put it in?`,
      right: { text: `Down by ${num(p)} eV`, value: "right", why: `The two are ${num(D)} eV from their middle. √(${num(D)}² + ${num(a)}²) − ${num(D)} = ${num(p)} eV, and a link always pushes the lower one down.` },
      wrong: [
        { text: `Up by ${num(p)} eV`, value: "up", why: "The size is right. But a link pushes two levels apart, so the lower one goes down.", mistake: "lost-sign", work: ["The costly state pulls it up."] },
        { text: `Down by ${num(a)} eV`, value: "whole link", why: `A link of ${num(a)} is worth the full ${num(a)} only for two equal states. These are ${U} eV apart.`, mistake: "added-plainly", work: [`The link is ${num(a)}, so it moves by ${num(a)}.`] },
        { text: `Down by ${num(round(Math.hypot(U, a) - U, 3))} eV`, value: "whole gap", why: `${U} eV is the whole gap between the two. The triangle needs the distance from the middle, ${num(D)}.`, mistake: "half-the-gap", work: [`√(${U}² + ${num(a)}²) − ${U} = ${num(round(Math.hypot(U, a) - U, 3))}`] },
        { text: "Not at all, because the state costs too much to be used", value: "nothing", why: "A link always mixes in a little of the costly state, however high it is.", mistake: "one-part-only", work: ["It costs too much, so it doesn't count."] },
      ],
      solution: [`Take the two states by themselves. They're ${U} eV apart, so each is D = ${num(D)} eV from their middle.`, `With the link, the lower one is √(${num(D)}² + ${num(a)}²) = ${num(round(D + p, 7), 7)} eV below the middle.`, `Before, it was ${num(D)} below, so it has moved down by ${num(p)} eV.`],
      sense: "Adding a state never raises the bottom level. For H₂⁺, the shortest list gave a valley of 1.8 eV, and with all the states it's 2.8.",
      proof: () => (Math.abs(tryMixtures(U, 0, a, Math.min) + push) < push / 200 ? "right" : "another value"),
    };
  },
};

const pairBond: Idea = {
  id: "pair-bond", name: "Two electrons to a level", concept: true,
  spot: "There are two or more electrons, with their spins. You're asked whether atoms hold together, what a swap does, or why parallel spins push atoms apart.",
  teach: [
    "Two identical twins are sitting in two chairs. If they switch chairs, you can't tell. Electrons are just as identical, but nature adds a strict rule. When two electrons trade places, everything about them gets swapped, and the amplitude of the pair has to turn into minus itself.",
    "That amplitude is a product of two parts. One says which electron is at which proton, and the other says which spin points which way. The minus sign can come from either part, but not from both, because minus times minus is plus.",
    "The low level is the added one, \"left, right\" plus \"right, left\". It stays the same in a swap, so the minus has to come from the spins, and only one combination does that: \"up, down\" minus \"down, up\". That's why two electrons in the low level have opposite spins. Parallel spins stay the same in a swap, so then the places have to supply the minus. That puts the pair in the upper level, and the atoms push each other away.",
    "Chemistry's way of counting comes from this. Two electrons fill the low level, and the next two have to go up. If the high level gets as many as the low one, nothing is gained.",
  ],
  see: {
    demo: { plot: "ionbond" },
    guess: "These are the two levels for one electron, but the graph for more electrons looks much the same. Read off both curves at 0.106 nm. If two electrons are in the lower level and two in the upper one, do the gain and the cost cancel exactly?",
    saw: "The lower curve is at −2.8 eV and the upper one at +9 eV. The upper level costs far more than the lower one gains, because the protons repel too. So when both levels are full, the atoms don't just fail to hold together. They push each other apart.",
  },
  plan: [
    "Count the electrons that will be shared.",
    "Fill the low level first, with two electrons of opposite spin. The others have to go up.",
    "More below than above: it holds. As many above as below: it doesn't.",
    "For a swap, exchange both places and spins, and count the minus signs. There has to be exactly one.",
  ],
  say: {
    ask: "Why do two hydrogen atoms make a molecule when two helium atoms don't?",
    points: ["The two atoms have a low and a high shared level", "Each level has room for two electrons with opposite spins", "Hydrogen brings two electrons, and both fit into the low level", "Helium brings four, so two have to go up, and that costs what the others gain"],
    model: "When two atoms meet, their homes combine into one lower and one higher level, and each has room for two electrons with opposite spins. Two hydrogens bring two electrons. Both go into the low level, so the energy goes down and they hold together. Two heliums bring four, so two of them have to go into the high level, and that takes back everything the first two gained. So helium atoms stay single.",
  },
  step: "Which spins go with which mixture?",
  before: { lesson: "identical-particles", what: "why the amplitude of two electrons changes sign when they're swapped" },
  make: fromCases({
    1: [
      (r) => {
        const [state, sign, what] = r.pick([["\"up, up\"", "plus", "Both words are the same, so swapping them changes nothing"], ["\"down, down\"", "plus", "Both words are the same, so swapping them changes nothing"], ["\"up, down\" + \"down, up\"", "plus", "The two terms just trade places, and a sum doesn't care about the order"], ["\"up, down\" − \"down, up\"", "minus", "It becomes \"down, up\" − \"up, down\", which is what you had with every sign flipped"]] as const);
        const plus = sign === "plus";
        return {
          question: `The spins of two electrons are in the state ${state}. The first word is for electron a, the second for electron b. What happens to this spin part when you swap the two?`,
          right: [plus ? "It stays the same" : "It turns into minus itself", `${what}.`],
          wrong: [[plus ? "It turns into minus itself, because electrons always change the sign" : "It stays the same, because it's a mixture of the same two terms", plus ? "The whole amplitude, places and spins together, has to change its sign. This part doesn't have to do it alone." : "The terms are the same, but now the minus is in front of the other one. That flips every sign.", plus ? "one-part-only" : "lost-sign"], ["It becomes zero", "Nothing gets lost in a swap. The amplitudes just trade places, and at most the sign changes.", "lost-sign"]],
          solution: ["To swap, exchange the first and the second word everywhere.", `${what}.`, plus ? "So this spin part gives a plus, and the places have to supply the minus." : "So this spin part supplies the minus, and the places can stay the same."],
          sense: plus ? "These spins go with the subtracted places, the upper level." : "These spins go with the added places, the lower level.",
          because: "If you swap twice, you have to be back where you started. Only a sign of plus one or minus one does that.",
        };
      },
      (r) => {
        const [part, other, swap] = r.pick([["\"left, right\" + \"right, left\"", "the spins have to supply the minus, and only one opposite pair does that: \"up, down\" − \"down, up\"", "stays as it is"], ["\"left, right\" − \"right, left\"", "the spins have to stay the same, and parallel spins do", "turns into minus itself"]] as const);
        const added = swap === "stays as it is";
        return {
          question: `Two electrons are shared by two protons, and the part of the amplitude for the places is ${part}. What do the spins have to be like?`,
          right: [added ? "Opposite, in the mixture with a minus" : "Unchanged by a swap, like \"up, up\"", `In a swap, the places part ${swap}. The product has to change its sign, so ${other}.`],
          wrong: [[added ? "Parallel, like \"up, up\"" : "Opposite, in the mixture with a minus", added ? "Then neither part would change its sign, and the whole thing would stay the same. Electrons aren't allowed to do that." : "Then both parts would change their sign, and minus times minus is plus. Electrons aren't allowed to do that.", "lost-sign"], ["Anything, because the spins have nothing to do with the places", "We write the two parts separately, but the rule is about their product. Exactly one of them has to change its sign.", "one-part-only"]],
          solution: [`Swap the places: this part ${swap}.`, "The whole amplitude, places times spins, has to turn into minus itself.", `So ${other}.`],
          sense: added ? "This is the low level, the one that makes the bond." : "This is the high level, where the atoms push each other apart.",
          because: added ? "Hydrogen molecules in their lowest state show no magnetism from the electrons' spins, which is what you'd expect if the spins are opposite." : "Three spin states stay the same in a swap: \"up, up\", \"down, down\" and \"up, down\" + \"down, up\". And this level really is found as a group of three.",
        };
      },
      (r) => {
        const [who, n] = [r.pick(PEOPLE), r.pick(["third", "fourth"])];
        return {
          question: `The low shared level of two atoms holds two electrons with opposite spins. ${who} wants to put in a ${n} one as well. Why doesn't that work?`,
          right: ["Its spin would match one of the spins already there", "Two electrons in the same level can't have the same spin. Along any line a spin can only be up or down, and both are taken."],
          wrong: [["There's no room, because electrons are little balls that take up space", "Space isn't the problem. Two electrons with opposite spins can be in the same place with no trouble at all.", "little-ball"], ["The magnetism of the electrons pushes it out", "Their magnetism is worth about 0.0001 eV, which could never lift an electron by several eV.", "familiar-force"]],
          solution: ["A level only describes where the electron is. Its spin can still be up or down.", "If two electrons agree in everything, a swap changes nothing, but the amplitude has to change its sign. Only zero does both.", "So there's room for one with spin up and one with spin down, and the next has to go to a higher level."],
          sense: "This is why chemists draw a bond as two dots.",
          because: "We see the same thing in atoms. The lowest level of every atom holds two electrons, and the third one in lithium is much higher.",
        };
      },
      (r) => {
        const [spins, good] = r.pick([["opposite spins, in the mixture with a minus", true], ["parallel spins, both up", false], ["parallel spins, both down", false]] as const);
        return {
          question: `Two hydrogen atoms come together. Their electrons have ${spins}. What happens?`,
          right: [good ? "They can form a molecule, since both electrons can use the low level" : "They push each other away", good ? "Opposite spins supply the minus in the swap, so the places can be in the added mixture." : "Parallel spins leave only the subtracted mixture of the places, and its energy goes up as the atoms approach."],
          wrong: [[good ? "They push each other away, because opposite spins don't match" : "They form a molecule, because spins that agree hold together", good ? "Opposite spins are exactly what the low level needs." : "It sounds reasonable, but it's the other way around. Spins that agree keep both electrons from sharing the low level.", "lost-sign"], ["It doesn't matter, because spins are far too weak to hold atoms", "As magnets they are too weak. But the spins decide which mixture of places is allowed, and that's worth several eV.", "one-part-only"]],
          solution: [`Swap the two electrons. The spins ${good ? "supply a minus" : "stay the same"}.`, `So the places have to ${good ? "stay the same: the added mixture" : "supply the minus: the subtracted mixture"}.`, `Its energy ${good ? "goes down as the atoms come together, to 4.7 eV below two single atoms" : "goes up as the atoms come together"}.`],
          sense: "The spins only decide which level is allowed. The energy itself is electric.",
          because: good ? "Hydrogen gas is made of pairs, H₂, and their electron spins cancel." : "When all the spins are held parallel, in a strong magnetic field and extreme cold, hydrogen has been kept as single atoms.",
        };
      },
    ],
    2: [
      (r) => {
        type Row = [string, number, number, string, Case["wrong"]];
        const [what, low, high, fact, wrong] = r.pick<Row>([
          ["Two helium atoms come close together. They bring 4 electrons in all", 2, 2, "Helium is a gas of single atoms.", [["Yes, twice as well as two hydrogens, with twice as many electrons", "Electrons aren't glue. Only the ones in the low level help, and it has room for two.", "more-is-stronger"], ["No, because helium atoms have no charge", "Hydrogen atoms have no overall charge either, and they bind.", "familiar-force"]]],
          ["A helium atom and a helium ion with one electron come close together. They bring 3 electrons in all", 2, 1, "This ion, He₂⁺, really is found in electric discharges, bound by about 2.5 eV.", [["No, because a bond has to be exactly one pair", "A pair makes the best bond, but what matters is whether there are more below than above.", "one-part-only"], ["Yes, because every electron adds to the bond", "Only the ones below add to it. The one above takes some of it away.", "more-is-stronger"]]],
          ["Two protons come close together, and they have a single electron between them", 1, 0, "This is H₂⁺, bound by 2.8 eV.", [["No, because one electron is too few for a bond", "A pair makes a better bond. But one electron in the low level already gains something, and there's nothing above to take it back.", "one-part-only"], ["Yes, but only because the electron orbits both of them", "Nothing has to orbit anything. The electron is in the added mixture, and its energy is lower there.", "little-ball"]]],
          ["Two hydrogen atoms whose electrons have opposite spins come close together. They bring 2 electrons in all", 2, 0, "This is H₂, bound by 4.7 eV.", [["No, because the two electrons repel each other", "They do, and that takes back part of the gain. But a good part is left.", "one-part-only"], ["No, that would take spins that agree", "It's the other way around. If the spins agreed, the two couldn't share the low level.", "lost-sign"]]],
        ]);
        const holds = low > high, above = high === 0 ? "none" : high;
        return {
          question: `${what}. The two homes make a low and a high shared level. Do they hold together?`,
          right: [holds ? `Yes, with ${low} below and ${above} above` : `No, with ${low} below and ${high} above`, holds ? "More is gained below than is lost above, so the energy goes down." : "The upper two lose what the lower two gain, and a little more."],
          wrong,
          solution: ["The low level holds two electrons with opposite spins, and the high level takes the next two.", `Here ${low} ${low === 1 ? "is" : "are"} below and ${above} above.`, holds ? "The gain is larger than the loss, so the energy goes down as they come together, and they hold." : "All of the gain is taken back, so nothing holds them."],
          sense: fact,
          because: holds ? "It takes energy to pull them apart again, so their energy must be lower together." : "Helium boils at only 4 degrees above absolute zero, so its atoms hardly attract each other at all.",
        };
      },
      (r) => {
        const [size, times] = r.pick([["0.0001 eV", "tens of thousands of"], ["a ten-thousandth of an eV", "tens of thousands of"]] as const), who = r.pick(PEOPLE);
        return {
          question: `${who} says: "Two hydrogen atoms with parallel spins push each other away because their electrons are little magnets." At this distance the magnetism is worth ${size}, and the repulsion is worth several eV. What do you answer?`,
          right: ["No. The spins only decide which mixture is allowed", `The magnetism is ${times} times too weak. Parallel spins force the places into the subtracted mixture, and its high energy is electric, not magnetic.`],
          wrong: [["Yes. Like poles repel, even in tiny magnets", "They do act on each other like magnets. But that energy is tiny compared with the real repulsion.", "familiar-force"], ["Yes. Many weak pushes can add up to a strong one", "There are only two electrons here, so there's just this one pair of magnets.", "more-is-stronger"]],
          solution: [`Compare the sizes: ${size} from the magnetism, but several eV measured.`, "So the push has to come from something else that depends on the spins.", "That's the exclusion rule. Parallel spins leave only the subtracted places, which have a high electric energy."],
          sense: "The magnetism of iron comes about in a similar way.",
          because: "Turn both spins sideways together, so they're still parallel. As magnets they now sit differently, but the repulsion stays the same.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), [d1, d2] = r.pick([["2.8 eV", "4.7 eV"], ["2.8 eV", "4.7 eV, and not 5.6"]] as const);
        return {
          question: `One shared electron binds two protons with ${d1}. Two shared electrons bind them with ${d2}. ${who} asks why a second electron doesn't double the bond. Why doesn't it?`,
          right: ["The two electrons also repel each other", "Both use the low level, so both gain. But they're close together, and since they repel, that costs part of the gain."],
          wrong: [["The second one has to go into the upper level", "With opposite spins, both fit into the low level. If one were in the upper level, the bond would be much weaker still.", "one-part-only"], ["The second one is farther out and hardly takes part", "Both are in the same mixture and do the same job. There's no first or second electron here.", "little-ball"]],
          solution: ["Both electrons go into the low level, one with spin up and one with spin down.", "Each of them gains from being shared, so you'd expect twice the gain.", "But they repel each other, and that takes back part of it."],
          sense: "The bond is shorter too, 0.074 nm instead of 0.106. Two electrons pull the protons closer.",
          because: "A single electron has no other electron to repel it. That's a new effect with two, so the total can't be exactly two times one.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), both = r.chance(0.5);
        return {
          question: `For two electrons, ${who} writes: places "left, right" ${both ? "−" : "+"} "right, left", spins "up, down" ${both ? "−" : "+"} "down, up". Is this allowed?`,
          right: [both ? "No, because in a swap the two minus signs cancel" : "No, because in a swap neither part changes its sign", "The whole amplitude has to turn into minus itself. For that, exactly one of the two parts has to change."],
          wrong: [["Yes, because the spins of the two are opposite", both ? "The spins are opposite, but you have to check the sign with both parts together, and here the two minus signs cancel." : "The spins are opposite in each term. But with a plus between the terms, this mixture stays the same in a swap, just like \"up, up\".", "one-part-only"], [both ? "Yes, because a minus is exactly what electrons need" : "Yes, because a sum treats the two electrons alike", both ? "There are two of them, and that's one too many." : "It does. But electrons can have a sum in one part only if the other part supplies the minus.", "lost-sign"]],
          solution: [`Swap the places: this part ${both ? "turns into minus itself" : "stays the same"}.`, `Swap the spins: this part ${both ? "turns into minus itself too" : "stays the same too"}.`, `${both ? "Minus times minus is plus" : "Plus times plus is plus"}. But two electrons need a minus, so this state doesn't exist in nature.`],
          sense: "Change the sign in one of the two parts, and it would be fine.",
          because: "Write out all four products and swap a and b in each. You get the same four back with the same signs, and electrons aren't allowed to do that.",
        };
      },
    ],
    3: [
      (r) => {
        const who = r.pick(PEOPLE), n = r.pick(["four", "all four"]);
        return {
          question: `${who} imagines a world where electrons don't have to follow the exclusion rule, so any number of them can use the same level. Two helium atoms meet. What would happen there?`,
          right: ["They'd bind, with all four electrons in the low level", "Only the rule sends two of them up. Without it, all four would gain."],
          wrong: [["Nothing would change, because helium atoms have no charge", "Hydrogen atoms have no overall charge, and they bind. What keeps helium apart is that the low level is full.", "familiar-force"], ["They'd push apart even more, because more electrons repel more", "Electrons repel each other equally in both worlds. The difference is that none of them has to go up.", "one-part-only"]],
          solution: ["In our world the low level holds two, so two of the four electrons go up.", `In that world ${n} could go into the low level.`, "Each of them would gain and none would have to pay for the upper level, so the atoms would hold together."],
          sense: "In that world, all atoms would stick and shrink into each other. This rule is the reason matter takes up as much space as it does.",
          because: "In our world He₂⁺, with one electron fewer in the upper level, does hold together. Taking the second one out as well helps even more.",
        };
      },
      (r) => {
        const how = r.pick(["A passing electron", "A collision in an electric discharge", "A hit by a slow electron"]);
        return {
          question: `${how} flips one of the two spins in a hydrogen molecule, so that both are now parallel. What happens to the molecule?`,
          right: ["It falls apart into two atoms", "With parallel spins, only the subtracted mixture of the places is left, and its energy goes down as the atoms move apart."],
          wrong: [["Nothing, because a spin is far too weak to break a bond", "The magnetism of a spin is weak. But with the new spins, the two electrons can't both stay in the low level.", "familiar-force"], ["It holds even better, because the spins now agree", "Spins that agree keep the two electrons from sharing the level that makes the bond.", "lost-sign"]],
          solution: ["Before, the spins were opposite, and both electrons used the low level.", "Parallel spins don't change in a swap, so the places have to supply the minus. That's the subtracted mixture.", "It has no valley, so the two atoms are pushed apart. Changing the spin this way costs a lot of energy, and the hit had to bring it."],
          sense: "Hydrogen lamps work this way. Molecules lifted into states like this fall apart and give off a broad band of ultraviolet light.",
          because: "Think of it backward: two atoms with parallel spins are never seen to join into a molecule when they meet.",
        };
      },
      (r) => {
        const [third, name] = r.pick([["a third hydrogen atom", "H₃"], ["one more hydrogen atom", "H₃"]] as const), who = r.pick(PEOPLE);
        return {
          question: `H₂ is held together well. ${who} brings up ${third} and hopes to get a good molecule ${name}. Why does hydrogen stop at two?`,
          right: ["The third electron has to go up, because the low level is full", "In a higher level, it pushes the atom away. Its spin matches one of the two already there, and that pair is only allowed the upper mixture."],
          wrong: [["Three protons repel each other too strongly", "They do repel, but three protons with two electrons, H₃⁺, hold together well. So the protons aren't what prevents it.", "familiar-force"], ["It doesn't stop. Every extra atom is held just as well", "Then hydrogen would be a solid lump and not a gas of pairs. The low level is full with two.", "more-is-stronger"]],
          solution: ["In H₂, the two electrons fill the low level with opposite spins.", "The third electron's spin is up or down, so it matches one of them.", "So it's forced into a higher level, and there the energy goes up as the atom approaches. The pair stays a pair."],
          sense: "This is what chemists mean when they say a bond is full: one pair, and no more partners.",
          because: "Hydrogen gas is made of pairs, and they attract each other so weakly that it only turns liquid at about 20 degrees above absolute zero.",
        };
      },
      (r) => {
        const [atom, inner, gap] = r.pick([["Lithium", 2, "1.1 eV"], ["Sodium", 10, "0.7 eV"]] as const);
        return {
          question: `${atom} atoms have ${inner} inner electrons in full levels and one outer electron. Two of these atoms do form a molecule, with a weak bond of ${gap}. Which electrons make it?`,
          right: ["The two outer ones, as a pair with opposite spins", "They share a low level of their own, with room for both. The full inner levels gain nothing overall."],
          wrong: [[`All ${2 * inner + 2} of them, each adding a little`, "The inner ones fill both their low and their high shared levels. What some gain, the others lose.", "more-is-stronger"], ["None, because full inner levels push the atoms apart", "They would if they got very close. But the outer electrons reach much farther, and they form a bond before that happens.", "one-part-only"]],
          solution: ["The inner electrons fill both the low and the high shared levels, as in helium, so they add nothing.", "Each atom brings one outer electron, and with opposite spins the two fit into the low level of the outer homes.", "The upper level of the outer homes stays empty, so there's a gain, and that makes a bond."],
          sense: "The outer electrons are held loosely and far out, so the bond is long and weak compared with hydrogen's.",
          because: "If you take away the outer electron of each atom, the two ions that are left just push each other apart.",
        };
      },
    ],
  }),
};

/** Things that can be traded, with m c² in millions of eV. The last few are made up, for a theorist's notebook. */
const CARRIERS = [["pion", 140], ["kaon", 494], ["eta", 548], ["rho", 775], ["omega", 783], ["phi", 1020], ["Higgs particle", 125000], ["W particle of the weak force", 80400], ["Z particle of the weak force", 91200]] as const;
/** In millions of eV times 10⁻¹⁵ m, rounded as in the questions. The proofs work with the constants themselves. */
const HC = 197;
/** How far e^(−m c R/ħ) reaches, from the constants in kilograms, meters and seconds: the distance where it has fallen to e^(−1). In 10⁻¹⁵ m. */
const reachOf = (mev: number) => { const m = (mev * 1e6 * CHARGE) / LIGHT ** 2; return solve((R) => Math.exp(-1) - Math.exp((-m * LIGHT * R * 1e-15) / HBAR), 1e-6, 1000); };
/** Atoms, and the energy in eV that holds their outermost electron. */
const HOLDS = [["cesium", 3.89], ["potassium", 4.34], ["sodium", 5.14], ["lithium", 5.39], ["calcium", 6.11], ["magnesium", 7.65], ["copper", 7.73], ["iron", 7.9], ["gold", 9.23], ["mercury", 10.4], ["carbon", 11.3], ["neon", 21.6], ["helium", 24.6]] as const;

const reach: Idea = {
  id: "reach", name: "How far a force reaches",
  spot: "Something gets traded even though the energy for it isn't there: a pion, a rho, a photon, or an electron going through a hill. You're asked how far it reaches or how much is left.",
  teach: [
    "Imagine someone walking away from you with a lamp in thick fog. After 10 meters, about a third of the light is left. After 20 meters it's a third of that third, about a tenth. After 50 meters it's less than a hundredth. There's no edge where the light stops. But there is a length over which it drops to a certain fraction, and after a few of those lengths you can hardly see it.",
    "When nobody has the energy to pay for a traded particle, it's in that kind of fog all the way across. Its wave drops to 37 percent over a length of ħ/(m c), which we call the reach. A heavier particle is missing more energy, so its fog is thicker.",
    "If you count energy in millions of eV and length in units of 10⁻¹⁵ m, ħ c is 197. So the reach is 197 ÷ (m c²). For the pion, with 140, that's 1.4 units, a little less than the width of a proton. A particle ten times as heavy gets a tenth of that.",
    "Without mass there's no fog at all. The wave still spreads out, which weakens it as 1/R, but that never quite ends. That's the electric force.",
  ],
  see: {
    demo: { plot: "yukawafield" },
    guess: "With the pion's 140 MeV, about 24% is left at distance 2, compared with a carrier without mass. Now double the mass to 280 MeV. Will half of that 24% be left? Take a guess, then move the slider.",
    saw: "Only about 6% is left. The exponent has doubled, so the fraction gets squared: 0.24 × 0.24 = 0.06. Making the carrier heavier doesn't just take a bit more away. It works by factors.",
  },
  plan: [
    "Ask how much energy is missing: the whole m c² of a traded particle, or only a few eV for a slow electron.",
    "Reach of a traded particle: 197 ÷ (m c² in millions of eV), in 10⁻¹⁵ m. For a slow electron: ħ/√(2mW).",
    "Count how many reaches fit into the distance. Each one leaves 37 percent of what was there.",
    "If the wave spreads out in all directions, divide by the distance as well.",
    "Check: heavier has to mean shorter.",
  ],
  say: {
    ask: "Why does the nuclear force have such a short reach, while the electric force reaches the stars?",
    points: ["Both can be seen as the trading of a particle", "The pion has mass, and nobody can pay for it, so its wave dies away", "The heavier the particle, the shorter the reach, ħ/(m c)", "The photon has no mass, so nothing dies away and only 1/R is left"],
    model: "We can think of both forces as trading a particle. The nuclear force trades pions. A pion has mass, and nobody has the energy for it, so its wave dies away on the way across, and it would die away even sooner if the pion were heavier. After a few times 10⁻¹⁵ meters there's hardly anything left. The photon has no mass, so its wave doesn't die away. It only gets weaker by spreading out, and that's why the electric force never quite ends.",
  },
  step: "A wave without energy",
  before: { lesson: "relativistic-energy", what: "how energy, momentum and mass are connected" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const known = r.chance(0.35), [name, mass] = known ? r.pick(CARRIERS) : ["", r.pick([2, 5, 10, 17, 20, 25, 35, 40, 50, 60, 70, 80, 100, 120, 180, 220, 250, 300, 350, 400, 450, 600, 700, 900, 1200, 1500, 2000, 3000])] as const;
      const R = HC / mass, pion = HC / 140;
      if (r.chance(0.65)) return {
        question: known ? `The ${name} has m c² = ${num(mass)} MeV (million eV). If a force comes from trading it, how far does that force reach? Take ħ c = 197 MeV times 10⁻¹⁵ m.` : `A theorist proposes a new particle with m c² = ${num(mass)} MeV (million eV) that nuclei could trade. How far would that force reach? Take ħ c = 197 MeV times 10⁻¹⁵ m.`,
        right: { value: R, why: `The reach is ħ c ÷ (m c²) = 197 ÷ ${num(mass)} = ${num(197 / mass)}, in units of 10⁻¹⁵ m.` },
        wrong: [
          { value: mass / HC, why: "You divided the other way around. That would make a heavy particle reach farther than a light one.", mistake: "upside-down", work: [`${num(mass)} ÷ 197 = ${num(mass / 197)}`] },
          { value: (pion * mass) / 140, why: `You started from the pion and made the reach grow with the mass. But a particle ${mass > 140 ? "heavier" : "lighter"} than the pion ${mass > 140 ? "doesn't reach as far" : "reaches farther"}.`, mistake: "upside-down", work: [`${num(mass)} ÷ 140 = ${num(mass / 140, 4)}`, `1.41 × ${num(mass / 140, 4)} = ${num(round((1.41 * mass) / 140, 3))}`] },
          { value: pion * (140 / mass) ** 2, why: "You used the square of the mass, but in ħ/(m c) the mass appears only once.", mistake: "wrong-power", work: [`1.41 × (140 ÷ ${num(mass)})² = ${num(1.407 * (140 / mass) ** 2)}`] },
        ],
        typed: { unit: "× 10⁻¹⁵ m", hint: "The reach is ħ/(m c). Multiply the top and bottom by c, and you get ħ c divided by m c²." },
        solution: ["Nobody can pay for the particle, so its wave dies away, dropping to 37 percent over every ħ/(m c).", `With ħ c = 197, that's 197 ÷ ${num(mass)} = ${num(197 / mass)}, in units of 10⁻¹⁵ m.`],
        sense: `The pion, with 140 MeV, reaches 1.41. This one is ${mass > 140 ? "heavier, so it doesn't reach as far" : mass < 140 ? "lighter, so it reaches farther" : "that very pion"}.`,
        proof: () => reachOf(mass),
      };
      const d = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.6, 2, 2.5, 3, 4, 5, 6, 8, 10, 15, 20, 30, 50]), m = HC / d;
      return {
        question: `Suppose you find a new force between nuclei that reaches about ${num(d)} × 10⁻¹⁵ m. What is m c² of the particle being traded? Take ħ c = 197 MeV times 10⁻¹⁵ m.`,
        right: { value: m, why: `The reach is ħ c ÷ (m c²), so m c² = 197 ÷ ${num(d)} = ${num(197 / d)} MeV.` },
        wrong: [
          { value: HC * d, why: "You multiplied. That would make a particle with a long reach heavy, and it's the other way around.", mistake: "upside-down", work: [`197 × ${num(d)} = ${num(197 * d)}`] },
          { value: (140 * d) / pion, why: "You compared it with the pion, but you made the mass grow with the reach.", mistake: "upside-down", work: [`${num(d)} ÷ 1.41 = ${num(d / 1.41, 4)}`, `140 × ${num(d / 1.41, 4)} = ${num(round((140 * d) / 1.41, 3))}`] },
          { value: d / HC, why: "The fraction is upside down. This way it isn't even an energy.", mistake: "upside-down", work: [`${num(d)} ÷ 197 = ${num(d / 197)}`] },
        ],
        typed: { unit: "MeV", hint: "Reach = ħ c ÷ (m c²). Solve it for m c²." },
        solution: ["Reach = ħ c ÷ (m c²). Solve for m c², and you get m c² = ħ c ÷ reach.", `197 ÷ ${num(d)} = ${num(197 / d)} MeV.`],
        sense: `The pion's 140 MeV gives a reach of 1.41. ${d > 1.41 ? "This force reaches farther, so its particle is lighter." : "This force doesn't reach as far, so its particle is heavier."} That's how Yukawa found the pion on paper in 1935.`,
        proof: () => solve((q) => reachOf(q) - d, 1, 1200),
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const r0 = r.pick([0.5, 0.8, 1, 1.4, 2, 2.5]), n1 = r.pick([1, 1, 2]), n2 = n1 + r.pick([1, 2, 3, 4]), [R1, R2] = [round(n1 * r0, 4), round(n2 * r0, 4)], step = n2 - n1, value = (n2 / n1) * Math.exp(step), power = step === 1 ? "e" : `e${raised(step)}`;
        return {
          question: `A force between nuclei comes from trading a particle with a reach of ${num(r0)} × 10⁻¹⁵ m. The energy between the two goes as e^(−R/reach)/R. How many times smaller is it at a distance of ${num(R2)} than at ${num(R1)}, in the same unit?`,
          right: { value, why: `From ${num(R1)} to ${num(R2)} is ${step === 1 ? "one reach" : `${step} reaches`}, which gives a factor of ${num(Math.exp(step))}. Spreading out gives another ${num(R2)} ÷ ${num(R1)} = ${num(n2 / n1)}.` },
          wrong: [
            { value: Math.exp(step), why: "That's just the fading. The energy also gets divided by the distance, because the wave spreads out.", mistake: "one-part-only", work: [`${power} = ${num(Math.exp(step))}`] },
            { value: n2 / n1, why: "That's just the spreading out, which is all you'd have for a particle without mass. This one also fades on the way.", mistake: "one-part-only", work: [`${num(R2)} ÷ ${num(R1)} = ${num(n2 / n1)}`] },
            { value: (n2 / n1) ** 2, why: "You used the square law, as for gravity and light. But this wave also fades, which makes it drop much faster.", mistake: "wrong-power", work: [`${num(n2 / n1)}² = ${num((n2 / n1) ** 2)}`] },
          ],
          typed: { unit: "times", hint: "Two things make it smaller: the fading, a factor of e = 2.72 for each reach, and the spreading out." },
          solution: [`Count the reaches from one to the other: (${num(R2)} − ${num(R1)}) ÷ ${num(r0)} = ${step}.`, `The fading makes it ${power} = ${num(Math.exp(step))} times smaller.`, `The spreading out makes it ${num(R2)} ÷ ${num(R1)} = ${num(n2 / n1)} times smaller.`, `Both together: ${num(n2 / n1)} × ${num(Math.exp(step), 4)} = ${num(value)}.`],
          sense: `Without mass, it would get only ${num(n2 / n1)} times smaller. The mass makes all the difference.`,
          // Another way: watch the slope. The energy loses 1/reach + 1/R of itself on every bit of the way.
          proof: () => Math.exp(area((x) => 1 / r0 + 1 / x, R1, R2)),
        };
      }
      const s = r.pick([0.053, 0.06, 0.08, 0.1, 0.12]), n = r.pick([2, 3, 4, 5]), x = round(s * n, 4), left = 100 * 0.368 ** n;
      const [where, thing] = r.pick([["between two atoms", "an electron"], ["through a thin layer of oxide on a wire", "an electron"], ["from a sharp metal tip to a surface below it", "an electron"], ["through the wall between two boxes on a chip", "an electron"]] as const);
      return {
        question: `On its way ${where}, the wave of ${thing} drops to 37 percent (36.8, to be exact) over every ${num(s)} nm. What percent of the wave is left after ${num(x)} nm?`,
        right: { value: left, why: `${num(x)} ÷ ${num(s)} = ${n} steps. ${n} factors of 0.368 make ${num(left / 100)}, so ${num(left)} percent is left.` },
        wrong: [
          { value: 36.8 / n, why: "You divided the 37 percent among the steps. But each step takes the same fraction of what's still there.", mistake: "wrong-power", work: [`37 ÷ ${n} = ${num(37 / n)}`] },
          { value: 36.8, why: `That's after the first ${num(s)} nm. The wave still has ${n === 2 ? "one more step" : `${n - 1} more steps`} to go.`, mistake: "stopped-early", work: ["After one step: 37 percent"] },
          { value: 100 * Math.exp(-2 * n), why: "That's the chance, the square of the wave. The question asks for the wave itself.", mistake: "wrong-power", work: [`${num(left / 100, 4)}² = ${num((left / 100) ** 2)}`] },
        ],
        typed: { unit: "%", hint: "How many steps are there? In each one, the wave drops to 37 percent of what it was at the start of that step." },
        solution: [`Count the steps: ${num(x)} ÷ ${num(s)} = ${n}.`, `Each step leaves 37 percent of what was there: 0.368 × 0.368${n > 2 ? " × 0.368".repeat(n - 2) : ""} = ${num(left / 100)}.`, `That's ${num(left)} percent.`],
        sense: "The link between two homes shrinks in the same way, and that's why bonds only form between neighbors.",
        proof: () => { let wave = 100; for (let i = 0; i < 20000; i++) wave -= (wave * (x / s)) / 20000; return wave; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [atom, W] = r.pick(HOLDS), s = 0.053 * Math.sqrt(13.6 / W);
      return {
        question: `In hydrogen, where the electron is held with 13.6 eV, its wave drops to 37 percent over every 0.053 nm outside the atom. The outermost electron of ${atom} is held with ${num(W)} eV. Over how many nanometers does its wave drop to 37 percent?`,
        right: { value: s, why: `The step is ħ/√(2mW), so it goes as 1/√W: 0.053 × √(13.6 ÷ ${num(W)}) = ${num(s)} nm.` },
        wrong: [
          { value: (0.053 * 13.6) / W, why: "You made the step go as 1/W. But in q = √(2mW), the energy is under a square root.", mistake: "wrong-power", work: [`0.053 × 13.6 ÷ ${num(W)} = ${num((0.053 * 13.6) / W)}`] },
          { value: 0.053 * Math.sqrt(W / 13.6), why: `The fraction is upside down. ${W < 13.6 ? "Less" : "More"} energy is missing here than in hydrogen, so the wave ${W < 13.6 ? "reaches farther" : "doesn't reach as far"}.`, mistake: "upside-down", work: [`0.053 × √(${num(W)} ÷ 13.6) = ${num(0.053 * Math.sqrt(W / 13.6))}`] },
          { value: 0.053, why: "That's hydrogen. How fast the wave dies away depends on how much energy is missing.", mistake: "one-part-only", work: ["The same electron, the same 0.053 nm"] },
        ],
        typed: { unit: "nm", hint: "q = √(2mW), and the step is ħ/q. Only W has changed. What does that do to q?" },
        solution: ["The wave dies away as e^(−q r/ħ) with q = √(2mW), so it drops to 37 percent over ħ/q.", `The mass is the same, so only W matters. It has changed by the factor ${num(W)} ÷ 13.6 = ${num(W / 13.6)}.`, `So q has changed by the square root of that, ${num(Math.sqrt(W / 13.6), 4)}, and we divide the step by it.`, `0.053 ÷ ${num(Math.sqrt(W / 13.6), 4)} = ${num(s)} nm.`],
        sense: W < 13.6 ? "A loosely held electron reaches farther out. Atoms like this are large, and their bonds are long." : "A tightly held electron hardly reaches out at all, so an atom like this keeps to itself.",
        proof: () => solve((x) => Math.exp(-1) - Math.exp((-Math.sqrt(2 * ELECTRON * W * CHARGE) * x * 1e-9) / HBAR), 0.001, 1),
      };
    }
    if (kind === 1) {
      const [name, m2] = r.pick(CARRIERS.filter((c) => c[1] > 500 && c[1] < 1100)), R = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), many = Math.exp((R * (m2 - 140)) / HC);
      if (many > 5000) return null;
      return {
        question: `Two nuclear particles are ${num(R)} × 10⁻¹⁵ m apart. They can trade a pion (140 MeV) or the ${name} (${num(m2)} MeV). Compare only the fading, e^(−m c R/ħ). How many times more is left of the pion's wave than of the other one's? Take ħ c = 197 in these units.`,
        right: { value: many, why: `The two exponents differ by (${num(m2)} − 140) × ${num(R)} ÷ 197 = ${num((R * (m2 - 140)) / HC, 4)}, and e to that is ${num(many)}.` },
        wrong: [
          { value: Math.exp((R * m2) / HC), why: `You left the pion's wave at full size. It fades too, just not as much.`, mistake: "one-part-only", work: [`e^(${num(m2)} × ${num(R)} ÷ 197) = ${num(Math.exp((R * m2) / HC))}`] },
          { value: m2 / 140, why: "That's how many times heavier it is. But the fading goes by factors, because the mass is in the exponent.", mistake: "wrong-power", work: [`${num(m2)} ÷ 140 = ${num(m2 / 140)}`] },
          { value: (R * (m2 - 140)) / HC, why: "That's the difference between the two exponents. You still have to raise e to that power.", mistake: "stopped-early", work: [`${num(m2 - 140)} × ${num(R)} ÷ 197 = ${num((R * (m2 - 140)) / HC, 4)}`] },
        ],
        typed: { unit: "times", hint: "Write both as e to a power. To divide them, you subtract the powers." },
        solution: [`For the pion, the exponent is 140 × ${num(R)} ÷ 197 = ${num((140 * R) / HC, 4)}.`, `For the ${name}, it's ${num(m2)} × ${num(R)} ÷ 197 = ${num((m2 * R) / HC, 4)}.`, `To divide the two waves, subtract the exponents, which leaves ${num((R * (m2 - 140)) / HC, 4)}.`, `e^${num((R * (m2 - 140)) / HC, 4)} = ${num(many)}.`],
        sense: "From a distance you feel mostly the pions. The heavier ones matter only when the two particles are nearly touching.",
        proof: () => { const [a, b] = [HC / 140, HC / m2]; let [p, q] = [1, 1]; for (let i = 0; i < 20000; i++) { p *= 1 - R / a / 20000; q *= 1 - R / b / 20000; } return p / q; },
      };
    }
    const n = r.pick([2, 3, 4]), share = [0, 0, 14, 5, 1.8][n], R = r.pick([0.4, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4]), m = (HC * n) / R;
    return {
      question: `Somebody measures a force between nuclei and compares it with one that only weakens as 1/R. At ${num(R)} × 10⁻¹⁵ m, only ${share} percent is left of what the other one would have. (0.37² = 0.14, 0.37³ = 0.05, 0.37⁴ = 0.018.) What is m c² of the particle being traded? Take ħ c = 197 MeV times 10⁻¹⁵ m.`,
      right: { value: m, why: `${share} percent means ${n} reaches. So one reach is ${num(R)} ÷ ${n} = ${num(R / n, 4)}, and 197 ÷ ${num(R / n, 4)} = ${num((197 * n) / R)} MeV.` },
      wrong: [
        { value: HC / R, why: `You used ${num(R)} itself as the reach. But after one reach, there would still be 37 percent.`, mistake: "one-part-only", work: [`197 ÷ ${num(R)} = ${num(197 / R)}`] },
        { value: HC / (R * n), why: `There are ${n} reaches in this distance, so one reach is shorter than ${num(R)}, not longer.`, mistake: "upside-down", work: [`${num(R)} × ${n} = ${num(R * n)}`, `197 ÷ ${num(R * n)} = ${num(197 / (R * n))}`] },
        { value: (HC * share) / 100 / R, why: "You made the mass proportional to what's left. But it depends on the number of steps, and each one leaves 37 percent.", mistake: "wrong-power", work: [`197 ÷ ${num(R)} × ${num(share / 100)} = ${num(((197 / R) * share) / 100)}`] },
      ],
      typed: { unit: "MeV", hint: "How many factors of 0.37 give what's left? That's how many reaches fit into the distance." },
      solution: [`${n} factors of 0.37 give ${num(share / 100)}, so the distance is ${n} reaches.`, `One reach is ${num(R)} ÷ ${n} = ${num(R / n, 4)}, in units of 10⁻¹⁵ m.`, `m c² = ħ c ÷ reach = 197 ÷ ${num(R / n, 4)} = ${num((197 * n) / R)} MeV.`],
      sense: `The pion has 140 MeV. This particle would be ${m > 145 ? "heavier" : m < 135 ? "lighter" : "that pion"}.`,
      proof: () => solve((q) => Math.exp(-R / reachOf(q)) - Math.exp(-n), 1, 3000),
    };
  },
};

/** Molecules with several double bonds on paper, and the heat in kJ that a mole of them really gives when hydrogen is added to all of it. */
const RINGS = [["Toluene, a ring of six with a small tail", 3, 205], ["Naphthalene, two rings side by side", 5, 333], ["Anthracene, three rings in a row", 7, 486]] as const;

const belowBoth: Idea = {
  id: "below-both", name: "A mixture lies below its pictures",
  spot: "A molecule can be drawn in two ways, like benzene. You're asked what it really does, or how much lower its energy is, usually from measured heats.",
  teach: [
    "Two hikers walk down to the same lake. The first one goes down 360 meters and the second only 208. Who started lower? The second one did, by 152 meters. You don't need to know how high either of them started, because they end at the same lake.",
    "Chemists do this with molecules. If you add hydrogen to every double bond, different molecules end up as the same product, and the heat that comes out tells you how far down they came. Benzene on paper, with three double bonds, should give off 3 × 120 = 360 kJ per mole. The real one gives off 208, so it started 152 kJ lower.",
    "Why is it lower? Because it has two pictures that are exactly alike, with a link between them. The real molecule isn't in either one. It's in the added mixture, which is below both of them by A. It doesn't jump between them, because nothing changes with time in this state, and all six bonds are the same length.",
    "To get from a mole to one molecule, divide by 96: if each molecule gives off 1 eV, a mole gives off 96 kJ. So 152 kJ is 1.6 eV for each molecule, and in our two-state picture that's A.",
  ],
  see: {
    demo: { plot: "levels" },
    guess: "Let the unit of energy be 1 eV and set the link to 1.5, close to benzene's 1.6. How far is the molecule below its two pictures when they're equal? And if one picture gets 4 eV costlier than the other, will the molecule be farther below the cheaper one, or not as far?",
    saw: "With equal pictures, it's 1.5 below. At a difference of 4, the lower level is at −2.5 and the cheaper picture alone is at −2, so only 0.5 is left. Two pictures help each other most when they're exactly alike.",
  },
  plan: [
    "Count the double bonds on paper, and multiply by the heat of one. That's what the picture predicts.",
    "Subtract the measured heat. What's missing is how much lower the real molecule is.",
    "To get eV for one molecule, divide the kJ per mole by 96. With two equal pictures, that's A.",
    "Check the direction: less heat out means it started lower, so it's more stable.",
  ],
  say: {
    ask: "People say that benzene \"flips\" between two forms. What's wrong with that?",
    points: ["If it flipped, it would have the energy of the two forms, but its energy is lower", "All six bonds have the same length, between single and double", "It's in one steady mixture of both", "A state of definite energy doesn't change with time"],
    model: "If it flipped, it would have one form now and the other a moment later, with the energy of either one. But benzene is 1.6 eV lower than both, and all its bonds are the same length at every moment. It's in one steady mixture, and nothing about that changes with time. The two forms are just our two drawings of it, and the molecule doesn't look like either one.",
  },
  step: "Measure it with heat",
  make: (r, level): Made | null => {
    const heat = r.int(112, 126), n = r.int(3, 6), low = r.int(Math.ceil(n * 14), n * 55), given = n * heat - low, promise = n * heat, who = r.pick(PEOPLE);
    const thing = r.pick(["A chemist makes a new flat ring molecule", `${who} finds a flat molecule in coal tar`, "A dye maker uses a flat molecule", `${who} works with a molecule made of flat rings`]);
    if (level === 1) {
      const kind = r.int(0, 5);
      if (kind < 2) {
        const [real, m, q] = r.pick(RINGS), known = kind === 0 && r.chance(0.5), [N, h, Q, name] = known ? [m, 120, q, `${real}, has ${m} double bonds on paper`] : [n, heat, given, `${thing}. On paper it has ${n} double bonds`] as const, lower = N * h - Q;
        return {
          question: `${name}. Adding hydrogen to just one bond like that gives off ${h} kJ of heat per mole. Adding it to all of this molecule gives off only ${num(Q)} kJ. How many kJ lower is it than its picture?`,
          right: { value: lower, why: `The picture predicts ${N} × ${h} = ${num(N * h)} kJ. The measured heat is ${num(Q)}, so ${num(lower)} kJ is missing.` },
          wrong: [
            { value: N * h, why: "That's what the picture predicts. How much of it is missing?", mistake: "stopped-early", work: [`${N} × ${h} = ${num(N * h)} kJ`] },
            { value: Math.abs(Q - h), why: `You compared it with one double bond. The picture has ${N} of them.`, mistake: "one-part-only", work: [`${num(Math.max(Q, h))} − ${num(Math.min(Q, h))} = ${num(Math.abs(Q - h))} kJ`] },
            { value: N * h + Q, why: "You added the two heats. But both end at the same place, so it's the difference that tells you how far apart they started.", mistake: "lost-sign", work: [`${num(N * h)} + ${num(Q)} = ${num(N * h + Q)} kJ`] },
          ],
          typed: { unit: "kJ", hint: "First work out what the picture predicts. Then compare it with what was measured." },
          solution: [`${N} separate double bonds would give off ${N} × ${h} = ${num(N * h)} kJ.`, `The real molecule gives off ${num(Q)} kJ on its way to the same end product.`, `So it started ${num(N * h)} − ${num(Q)} = ${num(lower)} kJ lower.`],
          sense: `For one molecule that's ${num(lower / 96, 2)} eV. Compare that with benzene's 1.6.`,
          proof: () => { let missing = 0; for (let bond = 1; bond <= N; bond++) missing += h - Q / N; return missing; },
        };
      }
      if (kind < 4) {
        const [X, Y] = r.pick([["A", "B"], ["P", "Q"], ["X", "Y"]] as const), qx = r.int(180, 420), d = r.int(12, 90), qy = qx + r.sign() * d, lower = qx < qy ? X : Y, higher = lower === X ? Y : X, small = Math.min(qx, qy), large = Math.max(qx, qy);
        return {
          question: `Two substances, ${X} and ${Y}, are made of the same atoms. If you add hydrogen, both turn into the same end product. On the way, a mole of ${X} gives off ${qx} kJ of heat and a mole of ${Y} gives off ${qy} kJ. Which one has the lower energy, and by how much?`,
          right: { text: `${lower}, by ${d} kJ`, value: `${lower}${d}`, why: `Both end at the same place. ${lower} gave off less heat on the way down, so it started lower.` },
          wrong: [
            { text: `${higher}, by ${d} kJ`, value: `${higher}${d}`, why: `${higher} gave off more heat, so it started higher up.`, mistake: "heat-means-tough", work: [`${higher} gives off more, ${large} kJ, so it must be the more stable one.`] },
            { text: `${lower}, by ${small} kJ`, value: `${lower}${small}`, why: `That's how far ${lower} is above the end product. The question compares it with ${higher}.`, mistake: "stopped-early", work: [`${lower} gives off ${small} kJ.`] },
            { text: "You can't tell without knowing the energy of the end product", value: "unknown", why: "You don't need it. It's the same for both, so it drops out when you compare them.", mistake: "one-part-only", work: ["The end product isn't given."] },
          ],
          solution: [`Draw the end product at the bottom. ${X} is ${qx} kJ above it and ${Y} is ${qy} kJ above it.`, `The smaller height is ${small}, so ${lower} is lower, by ${large} − ${small} = ${d} kJ.`],
          sense: `${lower} is the more stable of the two, so it has less to give off.`,
          proof: () => { let [x, y] = [0, 0]; for (let i = 0; i < qx; i++) x += 1; for (let i = 0; i < qy; i++) y += 1; return x < y ? `${X}${y - x}` : `${Y}${x - y}`; },
        };
      }
      return {
        question: `${thing}. On paper it has ${n} double bonds, and one alone would give off ${heat} kJ per mole when you add hydrogen. The mixing of its pictures lowers its energy by ${low} kJ per mole. How much heat does a mole give off when you add hydrogen everywhere?`,
        right: { value: given, why: `The picture predicts ${n} × ${heat} = ${num(promise)} kJ. The molecule starts ${low} lower, so it gives off ${num(promise)} − ${low} = ${num(given)} kJ.` },
        wrong: [
          { value: promise + low, why: "You added what the mixing saves. But a molecule that's already lower doesn't have as far to come down.", mistake: "heat-means-tough", work: [`${num(promise)} + ${low} = ${num(promise + low)} kJ`] },
          { value: promise, why: "That's what the picture predicts. The mixing has already taken away part of it.", mistake: "one-part-only", work: [`${n} × ${heat} = ${num(promise)} kJ`] },
          { value: Math.abs(heat - low), why: `You counted one double bond, but there are ${n}.`, mistake: "one-part-only", work: [`${Math.max(heat, low)} − ${Math.min(heat, low)} = ${Math.abs(heat - low)} kJ`] },
        ],
        typed: { unit: "kJ", hint: "How much heat would the picture give? And does the real molecule start higher or lower than that?" },
        solution: [`${n} separate double bonds would give off ${n} × ${heat} = ${num(promise)} kJ.`, `The real molecule starts ${low} kJ lower, so it gives off ${num(promise)} − ${low} = ${num(given)} kJ.`],
        sense: "It's less than the picture predicts, as for every molecule of this kind.",
        proof: () => solve((q) => promise - q - low, 0, 2000),
      };
    }
    if (level === 2) {
      const A = low / 96;
      if (r.chance(0.6)) return {
        question: `${thing}. On paper it has ${n} double bonds, and adding hydrogen to one alone would give off ${heat} kJ per mole. The whole molecule gives off ${num(given)} kJ per mole. How many eV does the mixing save for each molecule? (1 eV for each molecule makes 96 kJ per mole.)`,
        right: { value: A, why: `${n} × ${heat} − ${num(given)} = ${low} kJ per mole is missing, and ${low} ÷ 96 = ${num(A)} eV for each molecule.` },
        wrong: [
          { value: given / 96, why: "That's the heat that did come out. What the mixing saved is the heat that didn't.", mistake: "stopped-early", work: [`${num(given)} ÷ 96 = ${num(given / 96)}`] },
          { value: promise / 96, why: "That's what the picture predicts for each molecule. First you have to subtract what was measured.", mistake: "stopped-early", work: [`${num(promise)} ÷ 96 = ${num(promise / 96)}`] },
          { value: Math.abs(given - heat) / 96, why: `You compared it with one double bond. The picture has ${n}.`, mistake: "one-part-only", work: [`${num(Math.max(given, heat))} − ${num(Math.min(given, heat))} = ${num(Math.abs(given - heat))}`, `${num(Math.abs(given - heat))} ÷ 96 = ${num(Math.abs(given - heat) / 96)}`] },
          { value: 96 / low, why: "The division is upside down. More missing heat has to mean more energy saved.", mistake: "upside-down", work: [`96 ÷ ${low} = ${num(96 / low)}`] },
        ],
        typed: { unit: "eV", hint: "First find the missing heat per mole. Then convert it: 96 kJ per mole is 1 eV for each molecule." },
        solution: [`The picture predicts ${n} × ${heat} = ${num(promise)} kJ.`, `The measured heat is ${num(given)}, so ${num(promise)} − ${num(given)} = ${low} kJ is missing.`, `96 kJ per mole is 1 eV for each molecule, so this is ${low} ÷ 96 = ${num(A)} eV.`],
        sense: "The heat of a warm room is worth about 0.026 eV for each molecule, far too little to undo this.",
        proof: () => (promise * 1000 - given * 1000) / 6.022e23 / CHARGE,
      };
      const gain = r.int(4, 30) / 10, kJ = 96 * gain, out = promise - kJ;
      if (out < heat * 0.6) return null;
      return {
        question: `Two equal pictures of a molecule are linked with A = ${num(gain)} eV. Each picture has ${n} double bonds, and one alone would give off ${heat} kJ per mole when you add hydrogen. How much heat do you expect from a mole of the real molecule? (1 eV for each molecule makes 96 kJ per mole.)`,
        right: { value: out, why: `The mixture is ${num(gain)} eV below the pictures, and that's ${num(gain)} × 96 = ${num(kJ, 4)} kJ per mole. So ${num(promise)} − ${num(kJ, 4)} = ${num(out, 4)} kJ.` },
        wrong: [
          { value: promise + kJ, why: "You added the gain. But the mixture is lower, so it has less heat to give off.", mistake: "heat-means-tough", work: [`${num(promise)} + ${num(kJ, 4)} = ${num(promise + kJ, 4)}`] },
          { value: promise - 2 * kJ, why: `2A is the gap between the lower and the upper mixture. Below the pictures it's only A.`, mistake: "half-the-gap", work: [`2 × ${num(gain)} × 96 = ${num(2 * kJ, 4)}`, `${num(promise)} − ${num(2 * kJ, 4)} = ${num(promise - 2 * kJ, 4)}`] },
          { value: promise, why: "That's just the picture. The link has already lowered the real molecule.", mistake: "one-part-only", work: [`${n} × ${heat} = ${num(promise)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "kJ", hint: "How far below the pictures is the added mixture? Turn that into kJ per mole." },
        solution: [`For two equal states with a link, the lower mixture is A = ${num(gain)} eV below the pictures.`, `Per mole, that's ${num(gain)} × 96 = ${num(kJ, 4)} kJ.`, `A picture would give off ${n} × ${heat} = ${num(promise)} kJ, so the real molecule gives off ${num(promise)} − ${num(kJ, 4)} = ${num(out, 4)} kJ.`],
        sense: "The more stable the mixing makes it, the less heat it has left to give off.",
        proof: () => (tryMixtures(promise / 96, promise / 96, gain, Math.min)) * 96,
      };
    }
    const [a, b, c] = r.pick(TRIPLES.filter((t) => t[2] < 27)), k = r.pick([0.1, 0.2, 0.25]), D = round(a * k, 4), A = round(b * k, 4), L = round(c * k, 4), gain = round(L - D, 4), kJ = 96 * gain, out = promise - kJ;
    if (r.chance(0.45)) {
      if (A > 3 || A < 0.5 || D > 2.5 || kJ < 12 || out < heat * 0.6) return null;
      return {
        question: `A molecule has two pictures with the same number of double bonds. But one costs ${num(2 * D)} eV more than the other, because it has a plus and a minus charge pulled apart. The link between the two is ${num(A)} eV. The cheaper picture would give off ${num(promise)} kJ per mole when you add hydrogen. How much do you expect to measure? (1 eV for each molecule makes 96 kJ per mole.)`,
        right: { value: out, why: `Each picture is ${num(D)} eV from their middle, so the link gains √(${num(D)}² + ${num(A)}²) − ${num(D)} = ${num(gain)} eV, or ${num(kJ, 4)} kJ. ${num(promise)} − ${num(kJ, 4)} = ${num(out, 4)}.` },
        wrong: [
          { value: promise - 96 * A, why: `You only gain the full ${num(A)} eV when the two pictures are equal.`, mistake: "added-plainly", work: [`${num(A)} × 96 = ${num(96 * A, 4)}`, `${num(promise)} − ${num(96 * A, 4)} = ${num(promise - 96 * A, 4)}`] },
          { value: promise + kJ, why: "The size of the gain is right. But a molecule with lower energy gives off less heat.", mistake: "heat-means-tough", work: [`${num(promise)} + ${num(kJ, 4)} = ${num(promise + kJ, 4)}`] },
          { value: promise - 96 * L, why: `${num(L)} eV is how far the level is below the middle. The cheaper picture was already ${num(D)} below.`, mistake: "stopped-early", work: [`${num(L)} × 96 = ${num(96 * L, 4)}`, `${num(promise)} − ${num(96 * L, 4)} = ${num(promise - 96 * L, 4)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "kJ", hint: "First find what the link gains for two unequal pictures: long side minus D. Then turn it into kJ per mole." },
        solution: [`The pictures differ by ${num(2 * D)} eV, so D = ${num(D)}. The lower level is √(${num(D)}² + ${num(A)}²) = ${num(L)} eV below the middle.`, `The cheaper picture is ${num(D)} below, so the gain is ${num(L)} − ${num(D)} = ${num(gain)} eV.`, `Per mole, that's ${num(gain)} × 96 = ${num(kJ, 4)} kJ.`, `The molecule starts lower by that much, so it gives off ${num(promise)} − ${num(kJ, 4)} = ${num(out, 4)} kJ.`],
        sense: `With two equal pictures it would have been ${num(96 * A, 4)} kJ less, not ${num(kJ, 4)}.`,
        proof: () => promise + 96 * (tryMixtures(D, -D, A, Math.min) + D),
      };
    }
    const gap = (2 * low) / 96, wave = 1240 / gap;
    if (gap < 1.6 || gap > 9) return null;
    return {
      question: `${thing}. It has two equal pictures with ${n} double bonds each. One bond like that gives off ${heat} kJ per mole when you add hydrogen, but the whole molecule gives off only ${num(given)} kJ. In the two-state picture, what wavelength of light lifts it to its upper mixture? (96 kJ per mole is 1 eV for each molecule. Wavelength in nm = 1,240 ÷ energy in eV.)`,
      right: { value: wave, why: `The missing ${low} kJ gives A = ${num(low / 96, 4)} eV. The gap is twice that, ${num(gap, 4)} eV, and 1,240 ÷ ${num(gap, 4)} = ${num(wave)} nm.` },
      wrong: [
        { value: 2 * wave, why: `You used A, the step from the pictures down to the lower mixture. The light has to lift it from the lower mixture to the upper one, and that's 2A.`, mistake: "half-the-gap", work: [`1,240 ÷ ${num(low / 96, 4)} = ${num(2 * wave)}`] },
        { value: 1240 / (given / 96), why: "You used the heat that came out. What the mixing saved is the heat that's missing.", mistake: "stopped-early", work: [`${num(given)} ÷ 96 = ${num(given / 96, 4)}`, `1,240 ÷ ${num(given / 96, 4)} = ${num(1240 / (given / 96))}`] },
        { value: 1240 * gap, why: "You multiplied. But more energy means a shorter wavelength.", mistake: "upside-down", work: [`1,240 × ${num(gap, 4)} = ${num(1240 * gap)}`] },
      ],
      typed: { unit: "nm", hint: "Use the heats to find A in eV. The gap from the lower to the upper mixture is 2A." },
      solution: [`The picture predicts ${n} × ${heat} = ${num(promise)} kJ, so ${num(promise)} − ${num(given)} = ${low} kJ is missing.`, `For each molecule, that's ${low} ÷ 96 = ${num(low / 96, 4)} eV. With two equal pictures, that's A.`, `The upper mixture is just as far above the pictures, so the gap is 2A = ${num(gap, 4)} eV.`, `1,240 ÷ ${num(gap, 4)} = ${num(wave)} nm.`],
      sense: `${wave < 400 ? "That's ultraviolet, so the substance looks clear" : wave < 700 ? "That's visible light, so the substance would have a color" : "That's infrared, which our eyes can't see"}. Trust the kind of light more than the exact number. For benzene this picture gives 390 nm, and the measured value is 250.`,
      proof: () => { const e0 = promise / 96, a = e0 - given / 96, joules = (tryMixtures(e0, e0, a, Math.max) - tryMixtures(e0, e0, a, Math.min)) * CHARGE; return (PLANCK * LIGHT * 1e9) / joules; },
    };
  },
};

/** Three wide bands of visible light: what is swallowed, and what the cloth looks like then. */
const BANDS = [[440, 480, "blue", "yellow"], [510, 555, "green", "magenta"], [620, 690, "red", "blue-green"]] as const;

const gapAndColor: Idea = {
  id: "gap-and-color", name: "From the gap to the color",
  spot: "You have a dye with its gap, its link or its wavelength. You're asked which light it absorbs, what color it looks, or how well light can pull on it.",
  teach: [
    "A coin slot takes only one size of coin, and a molecule with two levels is just as picky. It absorbs a photon only if the photon has exactly the energy to get from the lower level to the upper one. With two equal pictures that's 2A, one A from the lower level to the middle and another A from there to the upper level.",
    "Now turn that energy into a wavelength. A photon of 1 eV has a wavelength of 1,240 nm, and one with twice the energy has half of that, so wavelength = 1,240 ÷ energy. A gap of 2 eV absorbs 620 nm, which is red. A gap of 3.1 eV absorbs 400 nm, the last violet we can see. If you make the chain between the two ends longer, the link gets weaker, so the gap gets smaller and the wavelength longer.",
    "What do you see? The dye has taken one color out of white light, and the rest is what reaches your eye.",
    "How strongly it absorbs is a separate question. Light needs something to pull on, a charge that's at one end in one picture and at the other end in the other. The farther the charge moves, the better light can pull on it, and the chance of a jump goes as the square of that distance.",
  ],
  see: {
    demo: { plot: "chainlevels" },
    guess: "Here an electron can be at any atom of a chain, so there are more than two levels, but the idea is the same. With 4 atoms, the gap to the next level is 1.24 A. Make the chain 8 atoms long. Does the gap grow or shrink, and which way does the absorbed color move?",
    saw: "It shrinks to 0.69 A, and a smaller gap means a longer wavelength. So short chains absorb only ultraviolet and look clear, while long ones, like those in carrots, absorb blue light and look orange.",
  },
  plan: [
    "Find the gap. For two equal pictures it's 2A, for unequal ones 2√(D² + A²).",
    "Wavelength in nm = 1,240 ÷ gap in eV.",
    "Below 400 nm is ultraviolet, above 700 nm is infrared, and in between is a color.",
    "If you're asked how it looks, take that color out of white and name the rest.",
  ],
  say: {
    ask: "A dye absorbs red light. Why doesn't the cloth look red?",
    points: ["White light has all colors in it", "The dye takes the red out, because red photons fit its gap", "Your eye gets only what comes back", "White without red looks blue-green"],
    model: "Red photons have exactly the energy that lifts the dye from its lower level to its upper one, so they stay in the cloth. The other colors don't fit, so they come back to my eye. White light without its red looks blue-green. So I see what the dye leaves behind, not what it takes.",
  },
  step: "Which color goes missing?",
  before: { lesson: "color", what: "what the eye makes of light when some of the colors are missing" },
  make: (r, level): Made | null => {
    const who = r.pick(PEOPLE), dye = r.pick(["A dye", "A food color", "The ink of a pen", "A dye for wool", "A plant color", "A dye in a solar cell"]);
    const nm = (e: number) => 1240 / e, hue = (w: number) => (w < 440 ? "violet" : w < 485 ? "blue" : w < 505 ? "blue-green" : w < 565 ? "green" : w < 590 ? "yellow" : w < 620 ? "orange" : "red");
    if (level === 1) {
      const gap = r.int(178, 308) / 100, w = nm(gap);
      if (r.chance(0.6)) return {
        question: `${dye} has a gap of ${num(gap)} eV between its lower and its upper level. What wavelength of light does it absorb? (Wavelength in nm = 1,240 ÷ energy in eV.)`,
        right: { value: w, why: `The photon has to supply the whole gap: 1,240 ÷ ${num(gap)} = ${num(w)} nm.` },
        wrong: [
          { value: 1240 * gap, why: "You multiplied. That would give a larger gap a longer wavelength, but photons with more energy have shorter wavelengths.", mistake: "upside-down", work: [`1,240 × ${num(gap)} = ${num(1240 * gap)}`] },
          { value: 2 * w, why: `You used half of the gap. But the ${num(gap)} eV already goes from level to level.`, mistake: "half-the-gap", work: [`${num(gap)} ÷ 2 = ${num(gap / 2)}`, `1,240 ÷ ${num(gap / 2)} = ${num(2 * w)}`] },
          { value: w / 2, why: `You doubled the energy. But the ${num(gap)} eV is already the whole gap, not the link.`, mistake: "half-the-gap", work: [`2 × ${num(gap)} = ${num(2 * gap)}`, `1,240 ÷ ${num(2 * gap)} = ${num(w / 2)}`] },
        ],
        typed: { unit: "nm", hint: "One photon has to supply the whole gap. Put its energy into the rule." },
        solution: [`To get from the lower to the upper level, one photon has to supply ${num(gap)} eV.`, `Its wavelength is 1,240 ÷ ${num(gap)} = ${num(w)} nm.`],
        sense: `That's ${hue(w)} light, between the 400 and 700 nm our eyes can see. The dye keeps it, and you see the rest.`,
        proof: () => { const f = (gap * CHARGE) / PLANCK; return (LIGHT / f) * 1e9; },
      };
      const L = 5 * r.int(82, 138), e = 1240 / L, linkAsked = r.chance(0.5);
      return {
        question: linkAsked ? `${dye} with two equal pictures absorbs light of ${L} nm. How large is the link A between the two pictures? (Energy in eV = 1,240 ÷ wavelength in nm.)` : `${dye} absorbs light of ${L} nm. How large is the gap between its two levels? (Energy in eV = 1,240 ÷ wavelength in nm.)`,
        right: { value: linkAsked ? e / 2 : e, why: linkAsked ? `The gap is 1,240 ÷ ${L} = ${num(e, 4)} eV. That's 2A, so A = ${num(e / 2)} eV.` : `The photon supplies 1,240 ÷ ${L} = ${num(e, 4)} eV, and that's the whole gap.` },
        wrong: [
          { value: linkAsked ? e : e / 2, why: linkAsked ? "That's the gap, from the lower to the upper level. The link is half of it." : "That's from the middle to one level. The photon lifts it from level to level.", mistake: "half-the-gap", work: [linkAsked ? `1,240 ÷ ${L} = ${num(e, 4)}` : `1,240 ÷ ${L} ÷ 2 = ${num(e / 2)}`] },
          { value: L / 1240, why: "The fraction is upside down. A shorter wavelength has to mean more energy.", mistake: "upside-down", work: [`${L} ÷ 1,240 = ${num(L / 1240)}`] },
          { value: 2 * e, why: "You doubled it. But the photon already takes it all the way from level to level.", mistake: "half-the-gap", work: [`2 × ${num(e, 4)} = ${num(2 * e)}`] },
        ],
        typed: { unit: "eV", hint: linkAsked ? "First find the energy of the photon, which is the gap. How many links is that?" : "The energy of one photon of this light is the gap." },
        solution: linkAsked ? [`A photon of ${L} nm has 1,240 ÷ ${L} = ${num(e, 4)} eV, and that's the gap.`, `The two levels are A above and A below the pictures, so the gap is 2A and A = ${num(e / 2)} eV.`] : [`A photon of ${L} nm has 1,240 ÷ ${L} = ${num(e, 4)} eV.`, "It gets absorbed because that's exactly what it takes to go from the lower to the upper level. So this is the gap."],
        sense: `This is ${hue(L)} light. Our eyes see photons from about 1.8 eV, deep red, to 3.1 eV, the last violet.`,
        proof: () => ((PLANCK * LIGHT) / (L * 1e-9) / CHARGE) * (linkAsked ? 0.5 : 1),
      };
    }
    if (level === 2) {
      if (r.chance(0.55)) {
        const [from, to, eaten, seen] = r.pick(BANDS), w = r.int(from, to), A = round(1240 / w / 2, 3), other = r.pick(BANDS.filter((b) => b[3] !== seen));
        return {
          question: `${dye} has two equal pictures, with the charge at one end or the other, and a link of ${num(A)} eV. What color does it look in white light? (Wavelength in nm = 1,240 ÷ energy in eV.)`,
          right: { text: `It absorbs ${eaten} and looks ${seen}`, value: seen, why: `The gap is 2A = ${num(2 * A, 4)} eV, and 1,240 ÷ ${num(2 * A, 4)} = ${num(nm(2 * A))} nm is ${eaten}. White without ${eaten} looks ${seen}.` },
          wrong: [
            { text: `It absorbs ${eaten} and looks ${eaten}`, value: eaten, why: `The ${eaten} light stays in the dye, so it's exactly the color that doesn't come back to you.`, mistake: "seen-is-swallowed", work: [`1,240 ÷ ${num(2 * A, 4)} = ${num(nm(2 * A))} nm`, `That's ${eaten}, so it looks ${eaten}.`] },
            { text: "It looks clear, because it absorbs only infrared", value: "clear", why: `You used A as the gap. From the lower to the upper level it's 2A, and that's visible light.`, mistake: "half-the-gap", work: [`1,240 ÷ ${num(A)} = ${num(nm(A))} nm, infrared`] },
            { text: `It absorbs ${other[2]} and looks ${other[3]}`, value: other[3], why: `${num(nm(2 * A))} nm is ${eaten}, not ${other[2]}. Red has the longest wavelengths, from about 620 nm. Green is shorter, and blue is below 490.`, mistake: "upside-down", work: [`A gap of ${num(2 * A, 4)} eV, so ${other[2]}`] },
          ],
          solution: [`The gap between the two mixtures is 2A = ${num(2 * A, 4)} eV.`, `It absorbs light of 1,240 ÷ ${num(2 * A, 4)} = ${num(nm(2 * A))} nm, which is ${eaten}.`, `Take ${eaten} out of white light, and what's left looks ${seen}.`],
          sense: "Hold a bottle of the dye in front of a lamp and you'll see the same thing. The absorbed color is missing.",
          // The other way around: which color of light lifts the energy of a photon to the gap?
          proof: () => { const f = (2 * A * CHARGE) / PLANCK; return BANDS.find((b) => LIGHT / f > b[0] * 0.99e-9 && LIGHT / f < b[1] * 1.01e-9)![3]; },
        };
      }
      const half = r.pick([0.2, 0.25, 0.3, 0.4, 0.6, 0.7, 0.8]), k = r.pick([1.5, 2, 2.5, 3, 4]), far = round(half * k, 4);
      if (far > 2) return null;
      return {
        question: `In one dye, a whole electron charge sits ${num(half)} nm to the left or to the right of the middle. In a second, longer dye, it sits ${num(far)} nm to one side. If nothing else is different, how many times larger is the second molecule's chance of absorbing a photon of light that fits it?`,
        right: { value: k * k, why: `The dipole, charge times distance, is ${num(far)} ÷ ${num(half)} = ${num(k)} times as large. The amplitude is proportional to it, and the chance is the square: ${num(k)}² = ${num(k * k)}.` },
        wrong: [
          { value: k, why: "That's how many times larger the dipole is, which gives you the amplitude. The chance is its square.", mistake: "wrong-power", work: [`${num(far)} ÷ ${num(half)} = ${num(k)}`] },
          { value: (2 * k) ** 2, why: "You measured one from end to end and the other from the middle. Measure both the same way.", mistake: "half-the-gap", work: [`2 × ${num(far)} ÷ ${num(half)} = ${num(2 * k)}`, `${num(2 * k)}² = ${num((2 * k) ** 2)}`] },
          { value: k ** 3, why: "The charge counts once and the distance once, and then you square the whole thing. Nothing gets a third power.", mistake: "wrong-power", work: [`${num(k)}³ = ${num(k ** 3)}`] },
        ],
        typed: { unit: "times", hint: "What does light pull on? And how does the chance depend on it?" },
        solution: ["Light pulls on the dipole, which is charge times distance from the middle.", `The charge is the same and the distance is ${num(k)} times as large, so the dipole is ${num(k)} times as large.`, `The amplitude for a jump goes as the dipole, and the chance is its square: ${num(k)} × ${num(k)} = ${num(k * k)}.`],
        sense: "Long molecules with a charge that moves from end to end make the strongest dyes.",
        proof: () => { const push = (d: number) => follow(0, 0, CHARGE * d * 1e18, 0.1); return push(far) / push(half); },
      };
    }
    if (r.chance(0.5)) {
      const [a, b] = r.pick(TRIPLES.filter((t) => t[2] < 30)), A = r.int(90, 140) / 100, D = round((A * a) / b, 3), L = Math.hypot(D, A), w = nm(2 * L);
      if (D < 0.25 || D > 3.5) return null;
      const why = r.pick(["Now a group that attracts electrons is attached to one end", "Now acid is added, which attaches itself to one end", "Now one end is replaced by a different group"]);
      return {
        question: `${dye} with two equal ends has a link of ${num(A)} eV, so it absorbs ${num(nm(2 * A))} nm. ${why}, and that puts the two pictures ${num(D)} eV above and below their middle. The link stays the same. What wavelength does it absorb now? (Wavelength in nm = 1,240 ÷ energy in eV.)`,
        right: { value: w, why: `The gap is now 2√(${num(D)}² + ${num(A)}²) = ${num(2 * L, 4)} eV, and 1,240 ÷ ${num(2 * L, 4)} = ${num(w)} nm.` },
        wrong: [
          { value: nm(2 * A), why: "You used only the link. But the two ends aren't alike anymore, and that pushes the levels farther apart.", mistake: "one-part-only", work: [`1,240 ÷ ${num(2 * A, 4)} = ${num(nm(2 * A))}`] },
          { value: nm(2 * (D + A)), why: "You just added the difference and the link. But they're the short sides of a right triangle.", mistake: "added-plainly", work: [`2 × (${num(D)} + ${num(A)}) = ${num(2 * (D + A))}`, `1,240 ÷ ${num(2 * (D + A))} = ${num(nm(2 * (D + A)))}`] },
          { value: nm(L), why: `${num(L, 4)} eV is from the middle to one level. The photon has to lift it from level to level, twice as far.`, mistake: "half-the-gap", work: [`√(${num(D)}² + ${num(A)}²) = ${num(L, 4)}`, `1,240 ÷ ${num(L, 4)} = ${num(nm(L))}`] },
        ],
        typed: { unit: "nm", hint: "The two pictures are different now. What's the gap for two unequal states with a link?" },
        solution: [`With unequal ends, the levels are √(D² + A²) above and below the middle.`, `√(${num(D)}² + ${num(A)}²) = ${num(L, 4)} eV, so the gap is ${num(2 * L, 4)} eV.`, `1,240 ÷ ${num(2 * L, 4)} = ${num(w)} nm.`],
        sense: `The wavelength got shorter${w < 400 ? ", and it's ultraviolet now, so the color is gone" : ""}. Making the two ends different always moves the color this way.`,
        proof: () => (PLANCK * LIGHT * 1e9) / ((tryMixtures(D, -D, A, Math.max) - tryMixtures(D, -D, A, Math.min)) * CHARGE),
      };
    }
    const w1 = 5 * r.int(60, 100), q = r.pick([0.8, 0.85, 0.9]), k = r.pick([2, 3, 4]), w = w1 / q ** k;
    return {
      question: `A molecule with two equal pictures absorbs ${w1} nm. ${who} makes the chain between its two ends longer. Each new piece of chain leaves ${num(q * 100)} percent of the link. What wavelength does it absorb with ${k} new pieces?`,
      right: { value: w, why: `${k} factors of ${q} make ${num(q ** k, 4)}, and that's how much of the link is left. The gap shrinks by the same factor, so the wavelength grows: ${w1} ÷ ${num(q ** k, 4)} = ${num(w)} nm.` },
      wrong: [
        { value: w1 * q ** k, why: "You made the wavelength shorter. But a weaker link means a smaller gap, and photons with less energy have longer wavelengths.", mistake: "upside-down", work: [`${w1} × ${num(q ** k, 4)} = ${num(w1 * q ** k)}`] },
        { value: w1 / q, why: `That's for one new piece, and there are ${k} of them.`, mistake: "one-part-only", work: [`${w1} ÷ ${q} = ${num(w1 / q)}`] },
        { value: w1 / (1 - k * (1 - q)), why: `You took away ${num((1 - q) * 100)} percent of the original link each time. But every piece leaves ${num(q * 100)} percent of what was there just before it.`, mistake: "wrong-power", work: [`1 − ${k} × ${num(1 - q)} = ${num(1 - k * (1 - q), 4)}`, `${w1} ÷ ${num(1 - k * (1 - q), 4)} = ${num(w1 / (1 - k * (1 - q)))}`] },
      ],
      typed: { unit: "nm", hint: "What's left of the link after all the new pieces? The gap changes by the same factor. And the wavelength?" },
      solution: [`Each piece leaves ${num(q * 100)} percent of the link, so ${k} of them leave ${`${q} × `.repeat(k - 1)}${q} = ${num(q ** k, 4)} of it.`, "The gap is 2A, so it shrinks by the same factor.", `The wavelength is 1,240 ÷ gap, so when the gap shrinks, it grows: ${w1} ÷ ${num(q ** k, 4)} = ${num(w)} nm.`],
      sense: "Longer chains move the absorbed light from violet toward red. Dye makers use this all the time.",
      proof: () => { let link = 1240 / w1 / 2; for (let i = 0; i < k; i++) link -= link * (1 - q); return 1240 / (tryMixtures(0, 0, link, Math.max) - tryMixtures(0, 0, link, Math.min)); },
    };
  },
};

/** Spins one half: how many million times they turn in a second for each tesla, and the strength of their magnet in joules per tesla, measured on its own. */
const SPINS = [["A proton", 42.58, 1.41061e-26], ["The nucleus of carbon-13", 10.71, 3.5477e-27], ["The nucleus of fluorine", 40.08, 1.32779e-26], ["The nucleus of phosphorus", 17.24, 5.7155e-27], ["The nucleus of helium-3", 32.43, 1.07461e-26], ["A neutron", 29.16, 9.6624e-27], ["A muon", 135.5, 4.49045e-26]] as const;
/** Arrows with three parts and a whole length. */
const ARROWS = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 5, 14, 15], [2, 10, 11, 15], [4, 5, 20, 21]] as const;

const spinInField: Idea = {
  id: "spin-in-field", name: "A spin in a magnetic field",
  spot: "A spin one half is in a magnetic field. You're asked for its energies, which states have a definite energy, or how fast it turns.",
  teach: [
    "Spin a top and let it lean. It doesn't fall over. Its axis slowly swings around the vertical and keeps its tilt. A spin in a magnetic field does the same thing, going around the field at a fixed angle.",
    "To see why, think of two clock hands. A spin that leans is a mixture of \"along the field\" and \"against the field\". Those two states have the energies −μB and +μB, so their hands turn in opposite directions. You can't see either hand, but the angle between them tells you which way around the spin is leaning. That angle grows at a rate set by the difference between the two energies, 2μB.",
    "So the spin makes 2μB/h turns a second. The rate is proportional to the field, so twice the field gives twice the rate. A proton in 1 tesla makes 42.58 million turns a second, and in 3 tesla three times as many.",
    "Only two states have a definite energy, the spins along the field and straight against it. Any other direction is a mixture of those two. If you measure its energy, you get −μB or +μB, each with its own chance, and never anything in between. And no direction in space is special. A field with three parts has the length √(Bx² + By² + Bz²), and that length is all that matters for the energies.",
  ],
  see: {
    demo: { plot: "tiltfield" },
    guess: "The field points sideways, at 90°, and its strength is 1 thousandth of a tesla. The electron goes once around in 35.7 billionths of a second. If you double the field, does the spin get farther over, go around faster, or both?",
    saw: "It was already going all the way to down, and it still does. But now one turn takes only 17.8 billionths of a second. The strength of the field sets how fast it goes, and nothing else.",
  },
  plan: [
    "Find the full length B of the field, from its parts if they're given.",
    "The two energies are −μB along the field and +μB against it. The gap is 2μB.",
    "The rate is the gap divided by h, so it's proportional to the field.",
    "For any other direction of the spin, ask how much there is of each of the two states.",
  ],
  say: {
    ask: "Why does a spin go around a magnetic field, when a compass needle lines up with it?",
    points: ["A leaning spin is a mixture of along and against the field", "The two parts have different energies, so their hands turn at different rates", "The sizes stay the same, so the tilt does too", "The needle lines up only because friction takes its energy away"],
    model: "A leaning spin is a mixture of two states, along the field and against it. In a steady field neither one feeds the other, so their sizes don't change and neither does the tilt. But their two hands turn at different rates, and that carries the spin around the field. A compass needle would swing forever too, but friction takes its energy away, so it ends up lined up with the field.",
  },
  step: "Two hands drift apart",
  before: { lesson: "spin-half", what: "how the two amplitudes of a spin tell you which way it points" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [who, rate, magnet] = r.pick(SPINS), B1 = r.pick([1, 1, 0.5, 1.5, 2, 3]), k = r.pick([0.5, 1.5, 2, 3, 4, 6, 7]), B2 = B1 * k, f1 = rate * B1, f2 = rate * B2, back = r.chance(0.35);
      const place = B2 < 1.5 ? "a small magnet" : [1.5, 3].includes(B2) && who.startsWith("The nucleus") ? "a hospital scanner" : "a laboratory magnet";
      if (B2 > 20) return null;
      const real = (2 * magnet) / PLANCK / 1e6;
      if (back) return {
        question: `${who} turns ${num(f1, 4)} million times a second in a field of ${num(B1)} tesla. In ${place} it turns ${num(f2, 4)} million times a second. How strong is the field there?`,
        right: { value: B2, why: `The rate is proportional to the field. It's ${num(f2, 4)} ÷ ${num(f1, 4)} = ${num(k)} times as fast, so the field is ${num(k)} × ${num(B1)} = ${num(B2)} tesla.` },
        wrong: [
          { value: B1 * Math.sqrt(k), why: "You took the square root. But the rate is proportional to the field, not to its square.", mistake: "wrong-power", work: [`√${num(k)} × ${num(B1)} = ${num(B1 * Math.sqrt(k))}`] },
          { value: B1 / k, why: `You turned the fraction upside down. ${k > 1 ? "Turning faster takes a stronger field" : "Turning more slowly means a weaker field"}.`, mistake: "upside-down", work: [`${num(B1)} ÷ ${num(k)} = ${num(B1 / k)}`] },
          { value: B1 * k * k, why: "You squared the factor. But the energies are ±μB, so B counts only once.", mistake: "wrong-power", work: [`${num(k)}² × ${num(B1)} = ${num(B1 * k * k)}`] },
        ],
        typed: { unit: "tesla", hint: "How many times as fast does it turn? The rate is proportional to the field." },
        solution: [`Compare the two rates: ${num(f2, 4)} ÷ ${num(f1, 4)} = ${num(k)}.`, `The rate is 2μB/h, so it's proportional to B. The field is ${num(k)} × ${num(B1)} = ${num(B2)} tesla.`],
        sense: "Labs really do measure fields this way. Counting turns is more precise than almost any other method.",
        proof: () => solve((b) => real * b - f2, 0, 100),
      };
      return {
        question: `${who} is a spin one half. In a field of ${num(B1)} tesla it turns ${num(f1, 4)} million times a second. How many million turns a second does it make in ${place} of ${num(B2)} tesla?`,
        right: { value: f2, why: `The rate is proportional to the field: ${num(f1, 4)} × ${num(B2)} ÷ ${num(B1)} = ${num(f2)} million a second.` },
        wrong: [
          { value: f1 * k * k, why: "You made the rate go as the square of the field. But the two energies are ±μB, so it's proportional to the field.", mistake: "wrong-power", work: [`${num(f1, 4)} × ${num(k)}² = ${num(f1 * k * k)}`] },
          { value: f1 / k, why: "The fraction is upside down. A stronger field makes the two hands drift apart faster.", mistake: "upside-down", work: [`${num(f1, 4)} ÷ ${num(k)} = ${num(f1 / k)}`] },
          { value: f1, why: `That's the rate in ${num(B1)} tesla. It changes when the field does.`, mistake: "one-part-only", work: ["The same particle, the same rate"] },
        ],
        typed: { unit: "million a second", hint: `How many times as strong is the new field? The rate changes by the same factor.` },
        solution: [`The field is ${num(B2)} ÷ ${num(B1)} = ${num(k)} times as strong.`, `The rate is 2μB/h, so it's ${num(k)} times as large: ${num(k)} × ${num(f1, 4)} = ${num(f2)} million a second.`],
        sense: "These are the frequencies of radio waves. That's why hospital scanners, which turn the protons in your body, work with radio.",
        proof: () => real * B2,
      };
    }
    if (level === 2) {
      if (r.chance(0.25)) {
        const X = r.pick([6, 10, 12, 20, 24, 30, 40, 50, 58, 90]), angle = r.pick([60, 90, 90, 120]), part = 100 * Math.cos((angle * Math.PI) / 360) ** 2, low = num(round(part)), high = num(round(100 - part)), who = r.pick(["an electron", "a proton", "a neutron", "a muon"]);
        const lean = angle === 90 ? "is at a right angle to a magnetic field" : `leans ${angle}° away from a magnetic field`, mean = -X * Math.cos((angle * Math.PI) / 180);
        return {
          question: `The magnet of ${who} ${lean}. Along the field it would have the energy −${X}, and against the field +${X}, in millionths of an eV. You measure its energy once. What can you get?`,
          right: { text: angle === 90 ? `−${X} or +${X}, each with 50 percent` : `−${X} with ${low} percent, or +${X} with ${high} percent`, value: "two", why: `Only these two states have a definite energy, and one measurement gives one of the two. The chance for "along" is cos² of half the angle, cos² ${angle / 2}° = ${num(part / 100)}.` },
          wrong: [
            { text: angle === 90 ? "0 every time" : `${mean > 0 ? "+" : ""}${num(round(mean))} every time`, value: "mean", why: "That's the average over many measurements. You never get it in a single one.", mistake: "average-is-answer", work: [`−${X} × cos ${angle}° = ${num(round(mean))}`] },
            { text: `−${X} every time, because the field pulls it into line first`, value: "low", why: "The field doesn't pull it into line. The spin goes around the field and keeps its angle.", mistake: "compass-pull", work: ["It turns like a compass needle until it lines up with the field."] },
            ...(angle === 90 ? [{ text: `Any value from −${X} to +${X}`, value: "any", why: "There's no state with a definite energy between the two, so a measurement never gives a value there.", mistake: "average-is-answer", work: ["It points in between, so its energy is somewhere in between."] }] : [{ text: `−${X} with ${high} percent, or +${X} with ${low} percent`, value: "turned", why: `Those are the two possible results, but you switched the chances. At ${angle}° it points more ${angle < 90 ? "along the field than against it" : "against the field than along it"}.`, mistake: "lost-sign", work: [`sin² ${angle / 2}° = ${num(1 - part / 100)} for "along"`] }]),
          ],
          solution: [`Only two states have a definite energy: along the field with −${X}, and against it with +${X}.`, `A spin at ${angle}° to the field is a mixture of the two. The amplitude for "along" is cos ${angle / 2}° = ${num(Math.cos((angle * Math.PI) / 360))}, and for "against" it's sin ${angle / 2}° = ${num(Math.sin((angle * Math.PI) / 360))}.`, `One measurement gives one of the two energies. The chances are the squares, ${low} and ${high} percent.`],
          sense: `Over many measurements the average is ${num(round(mean))}, but no single one gives that number.`,
          // The average of many tries is the energy of an ordinary little magnet at this angle, −μB cos θ. Which chance makes that average?
          proof: () => { const p = solve((q) => q * -X + (1 - q) * X - mean, 0, 1); return Math.abs(100 * p - part) < 1e-6 && Math.abs(p - round(part) / 100) < 1e-6 ? "two" : "another"; },
        };
      }
      if (r.chance(0.5)) {
        const [a, b, c, len] = r.pick(ARROWS), k = r.pick([1, 2, 5, 10]), [x, y, z] = r.shuffle([a, b, c]).map((q) => q * k), L = len * k, gap = r.chance(0.5), value = gap ? 2 * L : L;
        const signs = [r.sign(), r.sign(), r.sign()], [mx, my, mz] = [x * signs[0], y * signs[1], z * signs[2]];
        return {
          question: `An electron is in a magnetic field that doesn't point along any of the axes. If you multiply its three parts by μ, you get μBx = ${num(mx)}, μBy = ${num(my)} and μBz = ${num(mz)}, in millionths of an eV. ${gap ? "How far apart are its two energies?" : "What is the higher of its two energies?"}`,
          right: { value, why: `Only the length of the field matters: √(${x}² + ${y}² + ${z}²) = ${L}. The energies are +${L} and −${L}${gap ? `, so they're ${2 * L} apart` : ""}.` },
          wrong: [
            { value: gap ? L : 2 * L, why: gap ? "That's from the middle to one level. The question asks for the gap between the two levels." : "That's the gap between the two levels. One is above zero and the other just as far below.", mistake: "half-the-gap", work: [gap ? `√(${x}² + ${y}² + ${z}²) = ${L}` : `2 × ${L} = ${2 * L}`] },
            { value: (x + y + z) * (gap ? 2 : 1), why: "You just added the parts. But they're at right angles, so it's their squares that add.", mistake: "added-plainly", work: [`${x} + ${y} + ${z} = ${x + y + z}`, ...(gap ? [`2 × ${x + y + z} = ${2 * (x + y + z)}`] : [])] },
            { value: z * (gap ? 2 : 1), why: "You used only the part along z, the numbers on the diagonal. The other two parts make the links, and they count too.", mistake: "one-part-only", work: [gap ? `2 × ${z} = ${2 * z}` : `+μBz has the size ${z}`] },
            { value: Math.hypot(x, z) * (gap ? 2 : 1), why: "You left out the part along y. It puts an i in the links, but it counts just like the others.", mistake: "one-part-only", work: [`√(${x}² + ${z}²) = ${num(Math.hypot(x, z), 4)}`, ...(gap ? [`2 × ${num(Math.hypot(x, z), 4)} = ${num(2 * Math.hypot(x, z))}`] : [])] },
          ],
          typed: { unit: "millionths of an eV", hint: "No direction is special. What's the length of an arrow with these three parts?" },
          solution: [`The diagonal has −μBz and +μBz, so D = ${z}.`, `The size of the link is √((μBx)² + (μBy)²), so A² = ${x}² + ${y}² = ${num(x * x + y * y)}.`, `√(D² + A²) = √(${num(z * z)} + ${num(x * x + y * y)}) = √${num(L * L)} = ${L}. That's μ times the length of the field.`, `The energies are −${L} and +${L}${gap ? `, and they're ${2 * L} apart` : ""}.`],
          sense: "Imagine turning the whole lab so that the field points up. That can't change the energies, and then they're ±μB.",
          // The first line of the law and the second, for any E: the two ratios of the amplitudes must agree. Their difference is zero at the level.
          proof: () => { const A = Math.hypot(mx, my); return solve((E) => (E - Math.abs(mz)) - (A * A) / (E + Math.abs(mz)), 0.001, 1000) * (gap ? 2 : 1); },
        };
      }
      const electron = r.chance(0.5), B = r.pick(electron ? [0.1, 0.2, 0.3, 0.34, 0.5, 0.8, 1, 1.25, 2, 3, 3.4, 5] : [0.5, 1, 1.5, 2, 3, 4, 5, 7, 9.4, 11.7, 14, 18, 21]), mu = electron ? 57.9 : 0.088, f = (2 * mu * B) / H;
      const thing = electron ? "An electron" : "A proton";
      return {
        question: `${thing} is in a field of ${num(B)} tesla. The strength of its magnet is μ = ${num(mu)} millionths of an eV per tesla. ${electron ? "Microwaves" : "Radio waves"} can flip it from the lower to the upper energy. What frequency do they need, in billions of swings per second? (h = 4.14 millionths of an eV for each billion a second.)`,
        right: { value: f, why: `The photon has to supply the whole gap, 2 × ${num(mu)} × ${num(B)} = ${num(2 * mu * B)}. Divided by 4.14, that's ${num((2 * mu * B) / 4.14)} billion a second.` },
        wrong: [
          { value: f / 2, why: "You used μB, which is from the middle to one level. The photon has to lift it from the lower to the upper one.", mistake: "half-the-gap", work: [`${num(mu)} × ${num(B)} ÷ 4.14 = ${num((mu * B) / 4.14)}`] },
          { value: 2 * mu * B, why: "That's the gap, which is an energy. Divide it by h to get the frequency.", mistake: "stopped-early", work: [`2 × ${num(mu)} × ${num(B)} = ${num(2 * mu * B)}`] },
          { value: 2 * mu * B * H, why: "You multiplied by h. The energy of a photon is h times its frequency, so the frequency is the energy divided by h.", mistake: "upside-down", work: [`${num(2 * mu * B)} × 4.14 = ${num(2 * mu * B * 4.14)}`] },
          { value: (2 * mu * B * B) / H, why: "You put the field in twice. The energies are −μB and +μB, so B counts only once.", mistake: "wrong-power", work: [`2 × ${num(mu)} × ${num(B)}² ÷ 4.14 = ${num((2 * mu * B * B) / 4.14)}`] },
        ],
        typed: { unit: "billion a second", hint: "The energies are −μB and +μB. One photon has to supply the whole gap, and its energy is h times its frequency." },
        solution: [`Along the field the energy is −μB, and against it +μB. The gap is 2μB = 2 × ${num(mu)} × ${num(B)} = ${num(2 * mu * B)} millionths of an eV.`, "A photon of frequency f has the energy h f, so f is the gap divided by h.", `${num(2 * mu * B)} ÷ 4.14 = ${num((2 * mu * B) / 4.14)} billion a second.`],
        sense: "That's also the rate at which the spin goes around the field, so the wave pushes in step with it.",
        proof: () => ((electron ? 28.025 : 0.04258) * B),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [who, rate] = r.pick([["A proton", 0.04258], ["An electron", 28.03], ["A carbon-13 nucleus", 0.01071], ["A fluorine nucleus", 0.04008], ["A neutron", 0.02916]] as const), mT = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1]), half = r.chance(0.6);
      /** Thousand turns in a second. */
      const f = rate * mT * 1000, t = (half ? 500 : 250) / f;
      if (f < 1 || f > 5000) return null;
      const field = mT < 1 ? `${num(round(1000 * mT))} millionths` : "1 thousandth", full = num(1000 / f, 4), shown = (x: number) => num(x, x < 1000 ? 3 : 4);
      const goal = half ? "surely down" : "an equal mixture of up and down";
      return {
        question: `${who} is up. You switch on a sideways field of ${field} of a tesla, and in it the spin turns ${num(f)} thousand times a second. After how many microseconds do you have to switch it off, so that the spin is ${goal} for the first time?`,
        right: { value: t, why: `One turn takes 1,000 ÷ ${num(f)} = ${full} microseconds. From up to ${half ? "down is half" : "sideways is a quarter of"} a turn: ${shown(t)}.` },
        wrong: [
          { value: 1000 / f, why: "That's a whole turn, and by then the spin is up again.", mistake: "stopped-early", work: [`1,000 ÷ ${num(f)} = ${full}`] },
          { value: half ? 250 / f : 500 / f, why: half ? "That's a quarter of a turn. The spin is sideways then, half up and half down." : "That's half a turn. By then the spin is surely down.", mistake: "half-the-gap", work: [`${full} ÷ ${half ? 4 : 2} = ${shown(half ? 250 / f : 500 / f)}`] },
          { value: (half ? 0.5 : 0.25) * f, why: "You multiplied the fraction of a turn by the rate. But turning faster should take less time.", mistake: "upside-down", work: [`${half ? "0.5" : "0.25"} × ${num(f)} = ${num((half ? 0.5 : 0.25) * f)}`] },
        ],
        typed: { unit: "microseconds", hint: `The spin goes around the field like a hand around a clock. What fraction of a full turn takes it from up to ${half ? "down" : "sideways"}?` },
        solution: ["The spin goes around the sideways field, from up through sideways to down and back up again.", `The spin makes ${num(f)} thousand turns a second, and a second has a million microseconds, so one whole turn takes 1,000 ÷ ${num(f)} = ${full} microseconds.`, `To get ${half ? "to down, it needs half a turn" : "sideways, it needs a quarter of a turn"}: ${full} ÷ ${half ? 2 : 4} = ${shown(t)}.`],
        sense: half ? "If you wait that long again, it's back up. So the switch has to be quick and well timed." : "This is how a scanner tips over the protons in your body.",
        // The law of change with only a link in the table: turn it on, and watch the clock until the chance is reached.
        proof: () => { const w = (Math.PI * f) / 1000; let at = 0, step = 0, was = 0; const T = 1000 / f; follow(0, 0, w, T, (c) => { step++; if (!at && (half ? c < was : c >= 0.5)) at = step; was = c; }); const steps = Math.ceil(40 * T * w) + 200; return ((half ? at - 1 : at) / steps) * T; },
      };
    }
    if (kind === 1) {
      const B = r.pick([1.5, 3, 7]), extra = r.pick([2, 3, 4, 5, 6, 8, 10, 20, 25, 40, 50]), full = r.chance(0.5), drift = 42.58 * extra, t = (full ? 1000 : 500) / drift;
      return {
        question: `In a scanner of ${num(B)} tesla, two protons are in different places. The second one feels ${extra} millionths of a tesla more. Both start out pointing sideways in the same direction. After how many milliseconds do they point ${full ? "the same way again for the first time" : "opposite ways for the first time"}? (A proton makes 42.58 million turns a second for each tesla.)`,
        right: { value: t, why: `Only the difference matters: 42.58 × ${extra} = ${num(drift, 4)} turns a second. ${full ? "A whole" : "Half a"} turn of lead takes ${full ? "1" : "0.5"} ÷ ${num(drift, 4)} seconds, or ${num(t)} milliseconds.` },
        wrong: [
          { value: full ? t / 2 : 2 * t, why: full ? "That's half a turn of lead. They point opposite ways then." : "That's a whole turn of lead. They point the same way again then.", mistake: "half-the-gap", work: [`${full ? "0.5" : "1"} ÷ ${num(drift, 4)} = ${num((full ? t / 2 : 2 * t) / 1000)} seconds, or ${num(full ? t / 2 : 2 * t)} milliseconds`] },
          { value: (full ? 1 : 0.5) / (42.58 * B) / 1000, why: `That's ${full ? "one turn" : "half a turn"} of a single proton in the whole field, which both of them make together. What separates them is the difference.`, mistake: "one-part-only", work: [`42.58 × ${num(B)} = ${num(42.58 * B, 5)} million turns a second`, `${full ? "1" : "0.5"} ÷ ${num(42.58 * B, 5)} = ${num((full ? 1 : 0.5) / (42.58 * B))} millionths of a second`] },
          { value: drift / 1000 * (full ? 1 : 0.5), why: "You multiplied. But a larger difference should separate them sooner.", mistake: "upside-down", work: [`${full ? "1" : "0.5"} × ${num(drift, 4)} ÷ 1,000 = ${num(round((drift * (full ? 1 : 0.5)) / 1000, 3))}`] },
        ],
        typed: { unit: "milliseconds", hint: "Both of them turn at nearly the same rate. How many turns does the faster one gain in a second?" },
        solution: [`Both go around the field about ${num(42.58 * B)} million times a second. What matters is how much faster the second one is.`, `The rate is proportional to the field, so the difference is 42.58 × ${extra} = ${num(drift, 4)} turns a second. (Millions and millionths cancel.)`, `They point ${full ? "the same way again after a lead of one turn" : "opposite ways after a lead of half a turn"}: ${full ? "1" : "0.5"} ÷ ${num(drift, 4)} = ${num(t / 1000)} seconds.`, `That's ${num(t)} milliseconds.`],
        sense: "That's how a scanner finds out where a proton is. It makes the field a little stronger from one side to the other.",
        proof: () => { const [a, b] = [(2 * SPINS[0][2] * B) / PLANCK, (2 * SPINS[0][2] * (B + extra * 1e-6)) / PLANCK]; return ((full ? 1 : 0.5) / (b - a)) * 1000; },
      };
    }
    const f = r.pick([2, 4, 5, 8, 10, 20, 25, 40, 50]), part = r.pick([0.1, 0.125, 0.15, 0.2, 0.25, 0.3, 0.35, 0.375, 0.4]), t = round((1000 * part) / f, 6), turn = round(360 * part, 6), down = 100 * Math.sin((turn * Math.PI) / 360) ** 2;
    if (down > 97) return null;
    const who = r.pick(["An electron", "A proton", "A spin in a quantum computer", "A neutron"]);
    return {
      question: `${who} is up. A sideways field turns it at ${f} million turns a second. You switch the field off after ${num(t)} billionths of a second. What's the chance, in percent, of finding it down?`,
      right: { value: down, why: `It has made ${f} × ${num(t)} ÷ 1,000 = ${num((f * t) / 1000)} of a turn, or ${num(turn)}°. The chance for down is sin² of half of that: ${num(down)} percent.` },
      wrong: [
        { value: 100 * Math.sin((turn * Math.PI) / 180) ** 2, why: "You used the whole angle. For spin one half you need half the angle, because at a lean of 180° it's surely down.", mistake: "half-the-gap", work: [`sin² ${num(turn)}° = ${num(Math.sin((turn * Math.PI) / 180) ** 2)}`] },
        { value: (100 * turn) / 180, why: "You made the chance proportional to the turning. But it grows slowly at first, fastest in the middle and slowly again at the end.", mistake: "wrong-power", work: [`${num(turn)} ÷ 180 = ${num(turn / 180)}`] },
        { value: 100 * Math.sin((turn * Math.PI) / 360), why: "That's the amplitude. Square it to get the chance.", mistake: "wrong-power", work: [`sin ${num(turn / 2)}° = ${num(Math.sin((turn * Math.PI) / 360))}`] },
        { value: 100 - down, why: "That's the chance that it's still up.", mistake: "stopped-early", work: [`cos² ${num(turn / 2)}° = ${num(1 - down / 100)}`] },
      ].filter((w) => w.value > 0.5),
      typed: { unit: "%", hint: "How many degrees has it turned? Then use the rule for a spin that leans by that angle." },
      solution: [`In ${num(t)} billionths of a second it makes ${f} × ${num(t)} ÷ 1,000 = ${num((f * t) / 1000)} turns. That's ${num(turn)}°.`, "The field is sideways, so that's also how far the spin leans from up.", `The amplitude for down is the sine of half the lean: sin ${num(turn / 2)}° = ${num(Math.sin((turn * Math.PI) / 360))}.`, `Squared: ${num(down / 100)}, or ${num(down)} percent.`],
      sense: `At 90° it would be 50 percent. Here it leans by ${num(turn)}°, so it's ${turn < 89.9 ? "less" : turn > 90.1 ? "more" : "exactly that"}.`,
      proof: () => 100 * follow(0, 0, Math.PI * f * 0.001, t),
    };
  },
};

/** Two-state things for the story of going over, with the unit of their energies. */
const GOERS = [
  ["An electron starts out in the first of two tiny boxes on a chip", "millionths of an eV", "in the second box", "The two boxes lie"], ["A molecule that flips like ammonia starts out on one side, in an electric field", "millionths of an eV", "on the other side", "The two sides lie"],
  ["A bit of a quantum computer starts out in state 1", "millionths of an eV", "in state 2", "The two states lie"], ["A spin starts out up in a slanted field. The upright part of the field makes up and down differ in energy, and its sideways part is the link", "millionths of an eV", "down", "Up and down lie"],
] as const;

const goingOver: Idea = {
  id: "going-over", name: "How much goes over",
  spot: "Something surely starts in one of two linked states, or a spin starts up in a slanted field. You're asked how much can ever go over, when, or which way the field has to point.",
  teach: [
    "Stick a pencil into an apple at a slant and spin the apple around its stem. The tip of the pencil goes around a cone. If the pencil is nearly in line with the stem, its tip draws a tiny circle. If it sticks out at a right angle, the tip swings all the way to the opposite side.",
    "Anything with two states has an arrow like that. Up is state 1 and down is state 2. The Hamiltonian acts as a pretend field that the arrow swings around, with the link A as its sideways part and D as its upright part. When the states are equal, D is zero, so the field is sideways and the arrow goes from up all the way to down. When D is large, the field is nearly upright. The arrow starts out almost in line with it and hardly gets away.",
    "The far side of the cone tells us the most that ever goes over: A²/(D² + A²). With A = 3 and D = 4 that's 9 out of 25, or 36 percent. You compare the square of the link with the square of the long side.",
    "How fast it goes is a separate question. The arrow makes 2√(D² + A²)/h turns a second, and it gets to the far side after half a turn, at the time h/(4√(D² + A²)). So with a difference in energy, it gets there sooner but doesn't go as far.",
  ],
  see: {
    demo: { plot: "flip" },
    guess: "In this graph, the difference in energy is the whole one, 2D. Set the link to 0.5 and the difference to 1, so that D is 0.5 too. What's the most that goes over? Then keep the difference and make the link 1. Guess both.",
    saw: "It's 50% when D equals the link, and 80% when the link is twice as large as D. Look at the time, too. With the stronger link, the first crest comes much earlier.",
  },
  plan: [
    "Write down A, and D counted from the middle, so half of the difference.",
    "Long side: √(D² + A²).",
    "The most that goes over is A² ÷ (long side)². Don't forget the squares.",
    "The first time it gets there: h/(4 × long side).",
    "For a spin in a field at an angle θ from up, the largest chance for down is sin² θ.",
  ],
  say: {
    ask: "An electron can leak from one box to another. Why does it never get over completely when the boxes have different energies?",
    points: ["Picture an arrow: up is box 1, down is box 2", "The Hamiltonian is a pretend field that the arrow swings around", "With equal boxes the field is sideways, and the arrow gets all the way down", "A difference tilts the field, and the arrow only goes around a cone"],
    model: "I picture an arrow that points up for box 1 and down for box 2, and it swings around a pretend field. The link is the sideways part of that field, and the difference in energy is the upright part. If the boxes are equal, the field is sideways and the arrow swings all the way down. If they're different, the field is tilted, so the arrow just goes around a cone and comes back.",
  },
  step: "Around the cone",
  before: { lesson: "hamiltonian", what: "how the chance goes back and forth between two equal states" },
  make: (r, level): Made | null => {
    const [start, unit, end, lie] = r.pick(GOERS);
    if (level === 1) {
      const [a, b, c] = r.pick(TRIPLES), k = r.pick([1, 1, 2, 3, 5]), D = a * k, A = b * k, L = c * k, share = (100 * A * A) / (L * L), ask = r.chance(0.75), value = ask ? share : 100 - share;
      if (share < 4 || value < 3) return null;
      return {
        question: `${start}. ${lie} ${D} above and ${D} below the middle, and the link is ${A}, all in ${unit}. ${ask ? `What's the largest chance, in percent, of finding it ${end} later?` : "What's the smallest chance, in percent, that it's still where it started?"}`,
        right: { value, why: `The long side is √(${D}² + ${A}²) = ${L}. At most ${num(A * A)}/${num(L * L)} = ${num(share)} percent goes over${ask ? "" : `, so at least ${num(100 - share)} percent stays`}.` },
        wrong: [
          { value: ask ? (100 * A) / L : 100 - (100 * A) / L, why: "You compared the sides themselves, which gives you an amplitude. The chance is its square.", mistake: "wrong-power", work: [`${A}/${L} = ${num(A / L, 4)}`, ...(ask ? [] : [`1 − ${num(A / L, 4)} = ${num(1 - A / L)}`])] },
          { value: 100 - value, why: ask ? "That's the part that never leaves. The question asks for the other part." : "That's the part that goes over. The question asks for the part that stays.", mistake: "stopped-early", work: [ask ? `${num(D * D)}/${num(L * L)} = ${num((D * D) / (L * L))}` : `${num(A * A)}/${num(L * L)} = ${num(share / 100)}`] },
          { value: ask ? (100 * A) / (A + D) : (100 * D) / (A + D), why: "You just added the difference and the link. But they're at a right angle, so it's their squares that count.", mistake: "added-plainly", work: [`${ask ? A : D}/(${D} + ${A}) = ${num((ask ? A : D) / (A + D))}`] },
          { value: ask ? (100 * A * A) / (4 * D * D + A * A) : 100 - (100 * A * A) / (4 * D * D + A * A), why: `You used the whole difference ${2 * D} as D. But D is counted from the middle.`, mistake: "half-the-gap", work: [`${num(A * A)}/(${num(4 * D * D)} + ${num(A * A)}) = ${num((A * A) / (4 * D * D + A * A))}`, ...(ask ? [] : [`1 − ${num((A * A) / (4 * D * D + A * A))} = ${num(1 - (A * A) / (4 * D * D + A * A))}`])] },
        ],
        typed: { unit: "%", hint: "Find the long side from D and A. Then compare the square of the link with the square of the long side." },
        solution: [`D = ${D} and A = ${A}, so the long side is √(${num(D * D)} + ${num(A * A)}) = ${L}.`, `The most that goes over is A² ÷ (long side)² = ${num(A * A)}/${num(L * L)} = ${num(share)} percent.`, ...(ask ? [] : [`What stays is the rest: 100 − ${num(share)} = ${num(100 - share)} percent.`])],
        sense: `The link is ${A > D ? "larger" : "smaller"} than D, so ${A > D ? "more" : "less"} than half goes over.`,
        proof: () => (ask ? 100 * mostOver(D, A) : 100 - 100 * mostOver(D, A)),
      };
    }
    if (level === 2) {
      if (r.chance(0.4)) {
        const who = r.pick(["An electron", "A proton", "A neutron", "A muon"]), angle = r.pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70]), rad = (angle * Math.PI) / 180, B = r.pick([1, 2, 3, 5]), value = 100 * Math.sin(rad) ** 2;
        return {
          question: `${who} is up. Then a field of ${B} ${B === 1 ? "thousandth" : "thousandths"} of a tesla is switched on, pointing ${angle}° away from up. What's the largest chance, in percent, of finding the spin down at some later time?`,
          right: { value, why: `The spin goes around the field on a cone. On the far side it leans by 2 × ${angle}° = ${2 * angle}°, and the chance for down is sin² of half of that: sin² ${angle}° = ${num(value)} percent.` },
          wrong: [
            { value: 100 * Math.sin(rad / 2) ** 2, why: `That's the chance for a spin that points along the field, ${angle}° from up. But this one swings past the field, just as far to the other side.`, mistake: "compass-pull", work: [`sin² ${num(angle / 2)}° = ${num(Math.sin(rad / 2) ** 2)}`] },
            { value: 100 * Math.sin(rad), why: "That's the amplitude. Square it to get the chance.", mistake: "wrong-power", work: [`sin ${angle}° = ${num(Math.sin(rad))}`] },
            { value: 100, why: `Only a field at a right angle carries it all the way, no matter how strong the field is. This one is at ${angle}°.`, mistake: "fast-and-far", work: ["Wait long enough, and it gets to down."] },
            { value: 100 - value, why: "That's the chance that it's still up at that moment.", mistake: "stopped-early", work: [`cos² ${angle}° = ${num(1 - value / 100)}`] },
          ],
          typed: { unit: "%", hint: "How far does the spin lean when it's on the far side of the cone? Then take half of that angle." },
          solution: [`The spin starts out up, ${angle}° from the field, and it keeps that angle as it goes around.`, `On the far side it's ${angle}° beyond the field, so it leans by ${2 * angle}° from up.`, `The amplitude for down is the sine of half the lean, sin ${angle}° = ${num(Math.sin(rad))}.`, `Squared, that's ${num(value)} percent.`],
          sense: `The strength of the field doesn't matter here. With ${num(2 * B)} thousandths of a tesla, it would just go faster.`,
          proof: () => 100 * mostOver(Math.cos(rad), Math.sin(rad)),
        };
      }
      const A = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 20]), D = round(A * r.pick([0.5, 0.75, 1, 1.5, 2, 2.5]), 4), L = Math.hypot(D, A), t = H / (4 * L);
      return {
        question: `${start}. ${lie} ${num(2 * D)} ${unit} apart, and the link is ${A}. After how many billionths of a second is the chance of finding it ${end} largest for the first time? (h = 4.14 millionths of an eV times a billionth of a second.)`,
        right: { value: t, why: `Each state is ${num(D)} from the middle, so the long side is √(${num(D)}² + ${A}²) = ${num(L, 4)}. The time is h/(4 × ${num(L, 4)}) = ${num(t)}.` },
        wrong: [
          { value: H / (4 * A), why: "You used only the link, which gives the time for two equal states. The difference makes the arrow go around faster.", mistake: "one-part-only", work: [`4.14/(4 × ${A}) = ${num(H / (4 * A))}`] },
          { value: H / (2 * L), why: "By then it's all the way back. It gets to the far side in half that time.", mistake: "half-the-gap", work: [`4.14/(2 × ${num(L, 4)}) = ${num(H / (2 * L))}`] },
          { value: H / (4 * (D + A)), why: "You just added the difference and the link. But they're the short sides of a right triangle.", mistake: "added-plainly", work: [`4.14/(4 × (${num(D)} + ${A})) = ${num(H / (4 * (D + A)))}`] },
        ],
        typed: { unit: "billionths of a second", hint: "With equal states, the time to go over is h/(4A). What takes the place of A when the states are different?" },
        solution: [`They're ${num(2 * D)} apart, so D = ${num(D)}. The long side is √(${num(D)}² + ${A}²) = ${num(L, 4)}.`, `The gap is twice that, ${num(2 * L, 4)}, so the arrow goes around ${num(2 * L, 4)} ÷ 4.14 = ${num((2 * L) / H, 4)} times in a billionth of a second.`, `The far side is half a turn away: 0.5 ÷ ${num((2 * L) / H, 4)} = ${num(t)} billionths of a second.`],
        sense: `At that moment, the chance of finding it ${end} is ${num((100 * A * A) / (L * L))} percent, and it never gets any larger.`,
        proof: () => { const T = H / (2 * A), steps = Math.ceil((40 * T * (2 * D + A)) / HB) + 200; let step = 0, at = 0, was = 0; follow(D / HB, -D / HB, A / HB, T, (c) => { step++; if (!at && c < was) at = step - 1; was = c; }); return (at / steps) * T; },
      };
    }
    if (r.chance(0.5)) {
      const A = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), p = r.pick([50, 60, 75, 80, 90, 95, 98, 99, 99.9]), D = A * Math.sqrt(100 / p - 1);
      return {
        question: `${start}. The link is ${A} ${unit}. At the best moment, the chance of finding it ${end} has to be at least ${num(p)} percent. What's the largest energy difference the two states can have?`,
        right: { value: 2 * D, why: `A²/(D² + A²) = ${num(p / 100)} gives D² = A² × (1/${num(p / 100)} − 1), so D = ${num(D)}. The two states can differ by 2D = ${num(2 * D)}.` },
        wrong: [
          { value: D, why: "That's how far each one can be from the middle. The question asks how far apart they can be.", mistake: "half-the-gap", work: [`${A} × √(1/${num(p / 100)} − 1) = ${num(D)}`] },
          { value: 2 * A * (1 - p / 100), why: `You made the loss proportional to the difference. But it goes as the square, so a small difference costs very little.`, mistake: "wrong-power", work: [`${num(100 - p)} percent of ${A} is ${num((A * (100 - p)) / 100)}`, `2 × ${num((A * (100 - p)) / 100)} = ${num((2 * A * (100 - p)) / 100)}`] },
          { value: (2 * D * D) / A, why: "You still need a square root. The condition gives you D², not D.", mistake: "wrong-power", work: [`${A} × (1/${num(p / 100)} − 1) = ${num((D * D) / A, 4)}`, `2 × ${num((D * D) / A, 4)} = ${num((2 * D * D) / A)}`] },
        ],
        typed: { unit, hint: "Set A²/(D² + A²) equal to the chance you need, and solve for D. How far apart are the two states then?" },
        solution: [`The most that goes over is A²/(D² + A²), and that has to be ${num(p / 100)}.`, `So D² + A² = A²/${num(p / 100)}, and D² = ${num(A * A)} × (1/${num(p / 100)} − 1) = ${num(D * D)}.`, `The square root is D = ${num(D)}, counted from the middle.`, `So they can be 2D = ${num(2 * D)} ${unit} apart.`],
        sense: p > 97 ? `That's ${num((200 * D) / A, 2)} percent of the link. People who build quantum computers have to tune this very carefully.` : "Try an extreme case: for exactly 100 percent, the two would have to be equal.",
        proof: () => 2 * solve((d) => 100 * mostOver(d, A) - p, A * 1e-4, 2 * A),
      };
    }
    const f0 = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15]), k = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10], [15, 8, 17]] as const), inTune = f0 * 2, off = round((inTune * k[1]) / k[0], 4), all = Math.hypot(inTune, off), part = r.pick([0.25, 0.3, 0.4, 0.5]), t = round((1000 * part) / all, 2), most = (inTune / all) ** 2, turned = 2 * Math.PI * all * t * 0.001, chance = 100 * most * Math.sin(turned / 2) ** 2;
    if (chance < 5) return null;
    return {
      question: `Microwaves turn the arrow of a quantum bit. When they're perfectly tuned, the pretend field is sideways, and the arrow makes ${inTune} million turns a second around it. Now the waves are out of tune, which adds an upright part worth ${num(off)} million turns a second. The bit starts in state 1. What's the chance, in percent, of finding it in state 2 after ${num(t)} billionths of a second?`,
      right: { value: chance, why: `Together the two parts are worth √(${inTune}² + ${num(off)}²) = ${num(all, 4)} million turns a second. At most ${num(100 * most)} percent goes over, and after ${num(round((all * t) / 1000, 3))} of a turn it's ${num(chance)}.` },
      wrong: [
        { value: 100 * Math.sin(Math.PI * inTune * t * 0.001) ** 2, why: "You left out the upright part. It tilts the field and makes the turning faster.", mistake: "one-part-only", work: [`sin² of half of ${num(round(0.36 * inTune * t, 3))}° = ${num(Math.sin(Math.PI * inTune * t * 0.001) ** 2)}`] },
        { value: 100 * most, why: "That's the most that ever goes over. At this moment, the arrow isn't at the far side of the cone.", mistake: "stopped-early", work: [`${inTune}²/${num(all, 4)}² = ${num(most, 4)}`] },
        { value: 100 * Math.sin(turned / 2) ** 2, why: "You found how far around the arrow is. But it moves on a cone, and even the far side of the cone isn't state 2.", mistake: "one-part-only", work: [`sin² of half of ${num((turned * 180) / Math.PI, 4)}° = ${num(Math.sin(turned / 2) ** 2, 4)}`] },
      ],
      typed: { unit: "%", hint: "There are two questions. How much can go over at most? And how far around the field is the arrow by then? Multiply the first by sin² of half the turning angle." },
      solution: [
        `The two parts of the field are at a right angle: √(${inTune}² + ${num(off)}²) = ${num(all, 4)} million turns a second.`,
        `The most that goes over is ${inTune}²/${num(all, 4)}² = ${num(most, 4)}.`,
        `In ${num(t)} billionths of a second, the arrow makes ${num(round((all * t) / 1000, 3))} of a turn, which is ${num((turned * 180) / Math.PI, 4)}°.`,
        `Along the way, the chance goes as sin² of half this angle: sin² ${num((turned * 90) / Math.PI, 4)}° = ${num(Math.sin(turned / 2) ** 2, 4)}. It's the same rule as for equal states, just faster.`,
        `Multiply the two: ${num(most, 4)} × ${num(Math.sin(turned / 2) ** 2, 4)} = ${num(chance / 100)}, or ${num(chance)} percent.`,
      ],
      sense: "With perfect tuning and the right timing, it would be 100 percent. That's why the waves have to be tuned so well.",
      proof: () => 100 * follow(Math.PI * off * 0.001, -Math.PI * off * 0.001, Math.PI * inTune * 0.001, t),
    };
  },
};

export const coach: LessonCoach = {
  lesson: "two-states", mistakes, ideas: [sharedBond, unequalHomes, pairBond, reach, belowBoth, gapAndColor, spinInField, goingOver],
  questions: {
    // What pulls the two protons of H₂⁺ together?
    "1x4vf7x": {
      idea: "shared-bond", level: 1, options: [{ mistake: "little-ball" }, null, { mistake: "familiar-force" }],
      solution: ["In the added mixture, the electron has the energy E₀ − A.", "When the protons get closer, the electron gets across more easily, so the link A grows and this energy goes down.", "Force is the slope of the energy, and it pushes the way the energy goes down. That's toward each other.", "Very close up, the repulsion of the protons in E₀ rises faster, so they stay at 0.106 nm."],
      sense: "Turn the link down to nothing in the graph \"Find the valley\", and the valley all but disappears. So it really is the link that does it.",
    },
    // Two equal states have a link of 1 eV. Now make them unequal, 5 eV above and below the middle.
    atqu6j: {
      idea: "unequal-homes", level: 2,
      typed: [
        { value: 1, why: "You only gain the full 1 eV when the two homes are equal. These are 10 eV apart.", mistake: "added-plainly", work: ["The link is 1 eV, so the gain is 1 eV."] },
        { value: 5.099, why: "That's how far the level is below the middle. Without the link it was already 5 below. How much is new?", mistake: "stopped-early", work: ["√(5² + 1²) = 5.099"] },
        { value: 0.05, why: "You put the whole 10 eV into the triangle. But each home is only 5 from the middle.", mistake: "half-the-gap", work: ["√(10² + 1²) − 10 = 0.05"] },
        { value: 0.2, why: "The quick rule needs a factor of one half. The gain is about A²/(2D), and here that's 1/10.", mistake: "half-the-gap", work: ["1² / 5 = 0.2"] },
      ],
      solution: ["Each home is D = 5 eV from the middle, and the link is A = 1 eV.", "With the link, the lower level is √(5² + 1²) = √26 = 5.099 eV below the middle.", "Without it, the lower home was 5 below. So the link lowers it by 5.099 − 5 = 0.099 eV.", "The quick rule agrees: A²/(2D) = 1/10 = 0.1."],
      sense: "That's ten times less than for equal homes. Sharing an electron only pays off when the partners are alike.",
    },
    // Two hydrogen atoms meet, with parallel spins. They repel each other. Why?
    "1hqnhqj": {
      idea: "pair-bond", level: 2, options: [{ mistake: "familiar-force" }, { mistake: "familiar-force" }, null],
      solution: ["When you swap the two electrons, the whole amplitude has to turn into minus itself. It's a product of places and spins.", "Parallel spins look the same after the swap, so they give a plus.", "Then the minus has to come from the places: \"left, right\" minus \"right, left\".", "That's the subtracted mixture, the upper level. Its energy goes up as the atoms approach, so they're pushed apart."],
      sense: "The magnetism of the two electrons is worth about 0.0001 eV here, and the repulsion is worth several eV. So it can't be magnetism.",
    },
    // Another particle that protons and neutrons can trade is the rho.
    "1y95899": {
      idea: "reach", level: 1,
      typed: [
        { value: 3.934, why: "You divided the other way around. That would make the heavy rho reach farther than the pion.", mistake: "upside-down", work: ["775 ÷ 197 = 3.93"] },
        { value: 7.81, why: "You started from the pion's 1.41 and made the reach grow with the mass. But a heavier particle doesn't reach as far.", mistake: "upside-down", work: ["775 ÷ 140 = 5.54", "1.41 × 5.54 = 7.81"] },
        { value: 0.046, why: "You used the square of the mass. But in ħ/(m c), the mass appears only once.", mistake: "wrong-power", work: ["1.41 × (140 ÷ 775)² = 0.046"] },
        { value: 1.41, why: "That's the reach of the pion, with 140 MeV. The rho is much heavier.", mistake: "one-part-only", work: ["197 ÷ 140 = 1.41"] },
      ],
      solution: ["The wave of a traded particle drops to 37 percent over every ħ/(m c). That's its reach.", "Multiply the top and bottom by c, and you get ħ c ÷ (m c²). In these units ħ c is 197.", "197 ÷ 775 = 0.254, so the reach is 0.25 × 10⁻¹⁵ m."],
      sense: "The rho is 5.54 times as heavy as the pion, so its reach is 5.54 times shorter: 1.41 ÷ 5.54 = 0.25.",
    },
    // Benzene gives only 208 kJ. How many kJ lower does it lie than its picture promises?
    "1ru5by8": {
      idea: "below-both", level: 2,
      typed: [
        { value: 360, why: "That's what the picture predicts. How much of it is missing in the measurement?", mistake: "stopped-early", work: ["3 × 120 = 360"] },
        { value: 88, why: "You compared it with one double bond. The picture of benzene has three.", mistake: "one-part-only", work: ["208 − 120 = 88"] },
        { value: 568, why: "You added the two heats. But both lead down to the same end product, so it's the difference that tells you how far apart they started.", mistake: "lost-sign", work: ["360 + 208 = 568"] },
        { value: 208, why: "That's how far the real molecule is above the end product. The question compares it with the picture.", mistake: "stopped-early", work: ["Measured: 208 kJ"] },
      ],
      solution: ["If the three double bonds were separate, adding hydrogen would give off 3 × 120 = 360 kJ.", "Real benzene ends up as the same product, but it gives off only 208 kJ.", "So it started lower, by 360 − 208 = 152 kJ.", "For one molecule that's 152 ÷ 96 = 1.6 eV, which is the link A between its two pictures."],
      sense: "The 152 kJ is more than one whole double bond gives off. No wonder benzene is so hard to attack.",
    },
    // Benzene has two ways to arrange its double bonds. What does the real molecule do?
    "1hynq3i": {
      idea: "below-both", level: 2, options: [null, { mistake: "one-or-other" }, { mistake: "one-or-other" }],
      solution: ["The two pictures are exactly alike, and there's a link between them. So the states of definite energy are the added and the subtracted mixture.", "The molecule is in the lower one, at E₀ − A, which is below either picture.", "A state of definite energy doesn't change with time. So nothing jumps, and all six bonds are alike at every moment."],
      sense: "Both measurements agree with this. All six bonds are 0.140 nm long, between single and double, and benzene gives off 152 kJ less heat than either picture predicts.",
    },
    // The gap 2A in a dye is 2.27 eV. What wavelength does it take in?
    iy73t9: {
      idea: "gap-and-color", level: 1,
      typed: [
        { value: 1092.5, why: "You halved the 2.27 eV first. But that's already the whole gap 2A, from level to level.", mistake: "half-the-gap", work: ["2.27 ÷ 2 = 1.135", "1,240 ÷ 1.135 = 1,093"] },
        { value: 273, why: "You doubled the 2.27 eV. But the 2 is already in it, because the gap is 2A.", mistake: "half-the-gap", work: ["2 × 2.27 = 4.54", "1,240 ÷ 4.54 = 273"] },
        { value: 2814.8, why: "You multiplied. But more energy means a shorter wavelength, so you have to divide by the energy.", mistake: "upside-down", work: ["1,240 × 2.27 = 2,815"] },
        { value: 0.00183, why: "The fraction is upside down. The wavelength of visible light is several hundred nanometers.", mistake: "upside-down", work: ["2.27 ÷ 1,240 = 0.00183"] },
      ],
      solution: ["The photon has to lift the dye from the lower to the upper level, so it has to supply the whole gap, 2.27 eV.", "Its wavelength is 1,240 ÷ 2.27 = 546 nm.", "That's green. The dye takes the green out of white light, and red and blue are left. So the cloth looks magenta, not green."],
      sense: "Visible light goes from about 400 to 700 nm, and 546 is near the middle.",
    },
    // A field points sideways, along x. A spin in it is up, along z. Does this spin have a definite energy?
    hcvfdj: {
      idea: "spin-in-field", level: 2, options: [{ mistake: "compass-pull" }, { mistake: "average-is-answer" }, null],
      solution: ["The states with a definite energy point along the field and against it, so along x and against x. They have the energies −μB and +μB.", "Up along z is at a right angle to both. Its amplitudes for them both have the size 1/√2.", "So a measurement gives −μB half of the time and +μB the other half. There's no definite energy.", "That's also why the spin doesn't stay the way it is. It goes around the field."],
      sense: "The average is zero, but no single measurement ever gives zero.",
    },
    // Two states are linked with A = 3 units. One lies 4 units above the middle, the other 4 below.
    g5f2qp: {
      idea: "going-over", level: 2,
      typed: [
        { value: 60, why: "3/5 is the sine, an amplitude. The chance is its square.", mistake: "wrong-power", work: ["3/5 = 0.6"] },
        { value: 64, why: "That's the part that never leaves. The question asks for the part that goes over.", mistake: "stopped-early", work: ["4²/5² = 0.64"] },
        { value: 42.9, why: "You just added the 3 and the 4. But they're at a right angle, so the long side is 5.", mistake: "added-plainly", work: ["3/(3 + 4) = 0.43"] },
        { value: 12.3, why: "You used the whole difference of 8 as D. But each state is only 4 from the middle.", mistake: "half-the-gap", work: ["8² + 3² = 73", "9/73 = 0.123"] },
      ],
      solution: ["Picture the arrow. It starts out pointing up and swings around a pretend field that has a sideways part of 3 and an upright part of 4.", "This field is √(3² + 4²) = 5 long, and the sine of its angle from the vertical is 3/5.", "On the far side of the cone, the arrow leans by twice that angle. The chance for the other state is sin² of half the lean, so it's sin² of the field's own angle.", "(3/5)² = 9/25 = 0.36, or 36 percent."],
      sense: "D is larger than the link, so less than half goes over. With equal states, everything would.",
    },
    // A proton turns 42.58 million times a second in 1 tesla. How many in 3 tesla?
    ikmrxh: {
      idea: "spin-in-field", level: 1,
      typed: [
        { value: 383.22, why: "You made the rate go as the square of the field. But the energies are −μB and +μB, so it's proportional to the field.", mistake: "wrong-power", work: ["42.58 × 3² = 383.2"] },
        { value: 14.19, why: "You divided. But a stronger field makes the two hands drift apart faster.", mistake: "upside-down", work: ["42.58 ÷ 3 = 14.19"] },
        { value: 255.48, why: "The 2 in the gap 2μB is already included in the 42.58. You counted it twice.", mistake: "half-the-gap", work: ["2 × 3 × 42.58 = 255.5"] },
        { value: 42.58, why: "That's the rate in 1 tesla. It changes when the field does.", mistake: "one-part-only", work: ["The same proton, the same rate"] },
      ],
      solution: ["The rate is 2μB/h, so it's proportional to the field.", "The field is 3 times as strong, so the rate is 3 times as large.", "3 × 42.58 = 127.7 million turns a second."],
      sense: "That's a radio wave of 128 megahertz, a little above the FM stations, and it's the frequency such a scanner uses.",
    },
    // A spin starts out up. You want to turn it exactly to down with a steady magnetic field.
    "1sb3o1p": {
      idea: "going-over", level: 2, options: [{ mistake: "compass-pull" }, null, { mistake: "fast-and-far" }],
      solution: ["A spin goes around the field and keeps its angle to it.", "If the field points up or down, the spin is already in line with it and has nothing to go around. It stays up, no matter how strong the field is.", "Only a field at a right angle carries it around a circle that passes through down.", "After half a turn it's there. If you don't switch the field off, the spin keeps going and comes back up."],
      sense: "If the field leaned by 45°, the spin would get no farther than sideways, and there you'd find it down only half the time.",
    },
  },
};
