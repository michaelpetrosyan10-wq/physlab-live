/** The coach for "Magnetism in matter". See README.md in the folder above. */
import type { Random } from "../random";
import { area, type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, BOLTZMANN, capital, CHARGE as e, ELECTRON, HBAR, LIGHT, num, PEOPLE, PLANCK, PROTON, raised, round } from "../write";

const { PI } = Math, TURN = 2 * PI, RAD = PI / 180;
/** The numbers of the lesson: q/2m of an electron, its frequency for a g of 1 in billions, and the Bohr magneton in thousandths of an electronvolt for each tesla. */
const HALF = 8.79e10, PER_G = 14, MEV = 0.058;
/** With the full digits, for proofs. */
const EXACT = e / (2 * ELECTRON), MOMENT = EXACT * HBAR;

const mistakes: Mistake[] = [
  {
    id: "magnets-pull", habit: "everyday", name: "Magnets pull, or do nothing",
    thinking: "Every magnet you have held pulled iron and steel and left the rest alone. So it seems that a thing either sticks to a magnet or has nothing to do with it, and that a push needs a second magnet with poles of its own. When something else happens near a magnet, there must be iron in it, or another reason.",
    why: [
      "Push a grape onto each end of a drinking straw and hang the straw by a thread from its middle, where there is no draft. When it is quiet, bring a strong magnet close to one grape. The grape drifts slowly away. Turn the magnet around, and it drifts away again.",
      "So a push is there even in a grape, with either pole. It is more than ten thousand times weaker than the pull on iron, and that is why nobody notices it in the kitchen.",
    ],
    fix: "Expect every material to answer. Then ask which way: gently away, gently toward the magnet, or with a leap like iron.",
    always: "Everything answers to a magnet. Ask which way, and how strongly.",
  },
  {
    id: "one-effect", habit: "names", name: "Took push and pull for one effect",
    thinking: "Both are weak, and both show up only near a strong magnet. So they look like one property that comes with a plus in some materials and a minus in others, and heat and cold should treat both alike.",
    why: [
      "Cool a plain crystal and a blue copper salt to half their temperature, counted from absolute zero. The pull on the salt doubles. The push on the plain crystal stays what it was. A single cause could not answer in two ways.",
      "The push is made by the field in every atom, out of electrons that were circling already. The pull needs atoms that are magnets before any field comes. It is a contest between the field, which lines them up, and heat, which shakes them out of line.",
    ],
    fix: "Ask two questions: are the atoms magnets by themselves, and does heat disturb them? For the pull both answers are yes. For the push both are no.",
    always: "The push is in every atom and ignores heat. The pull needs ready-made magnets and likes the cold.",
  },
  {
    id: "strong-is-enough", habit: "change", name: "A strong field is enough",
    thinking: "The stronger the magnet, the harder it pulls: that is what your hand feels. But the field around every magnet you have held also fades quickly, so you never felt the two things apart.",
    why: [
      "Lay a compass needle on a piece of cork that floats in a bowl of water. The needle turns, but the cork does not drift north. The Earth's field is the same at both ends of the needle, so one end is pulled one way and the other end just as hard the other way.",
      "Only when the field is stronger at one end than at the other is something left over. So the force needs two things: a field that makes or holds the little magnet, and a change of the field from place to place.",
    ],
    fix: "Ask how much the field changes from one side of the thing to the other. In an even field there can be a twist, but no net pull.",
    always: "No force without a field that changes from place to place.",
  },
  {
    id: "like-a-compass", habit: "everyday", name: "Swings into line like a compass",
    thinking: "A compass needle turns toward the field and comes to rest along it. An atom is a small magnet too, so sooner or later it should do the same, and the twist should be what brings it there.",
    why: [
      "A needle has friction and hardly any spin. With each swing it hands a little energy to the pin and the air, and so it ends at rest.",
      "A toy top is pulled over by gravity all the time, and yet it does not fall. It circles around the upright line, because the pull only turns its spin sideways. The atom is such a top. Its energy in the field depends on its angle. When nobody takes energy from it, the angle cannot change.",
    ],
    fix: "For a spinning magnet a twist means sideways. Before you let it tip toward the field, say who takes its energy.",
    always: "The twist leads a spinning magnet around, not over.",
  },
  {
    id: "runs-down", habit: "everyday", name: "It must wear out in the end",
    thinking: "Swings come to rest, wheels stop, and the current in a wire ends when the battery is gone. So whatever circles should get slower and stop, or fade away, if nothing keeps driving it.",
    why: [
      "What stops a wheel is rubbing, and what stops a current is the resistance of the wire. Both take the energy away in tiny bits and turn it into heat.",
      "An atom in its lowest state has no tiny bits to give away. If its motion could wear out, all atoms would have collapsed long ago, and there would be no chair for you to sit on.",
    ],
    fix: "Ask what could take the energy, and whether there is a lower rung to go to. If not, the motion stays.",
    always: "Nothing rubs inside an atom. What circles there goes on circling.",
  },
  {
    id: "opposites-cancel", habit: "direction", name: "Opposite things, so all cancels",
    thinking: "Plus and minus, left and right: opposite things cancel. That is true for the two charges, or for the magnets the two electrons had before. So it seems to hold for everything about the pair.",
    why: [
      "Think of two people on an escalator, one walking up and one walking down. Now the escalator starts to run upward. One of them gets faster and the other slower, and yet both have gained the same amount upward. Opposite motions, but equal changes.",
      "Or take a disc with plus charge on its rim and as much minus charge near the hub, and let it spin. The charges add up to zero. But the rim goes around a much larger area, so the two currents do not make equal magnets.",
    ],
    fix: "Work out the very thing that is asked, for each part and with its sign. Only then add.",
    always: "Add up what is asked for, not what stands behind it.",
  },
  {
    id: "other-case", habit: "names", name: "Took the number of another case",
    thinking: "The rules for an orbit, a spin, an atom and a nucleus look the same. What differs hides in one number: the g, or the mass below the line. So a number that is right somewhere else slips in, or the g is left out because it looks like a detail.",
    why: [
      "Look at one electron. Its spin has only half a unit of angular momentum, and yet it is as strong a magnet as a whole unit of orbit. For its turning it is twice the magnet that the rule for orbits gives. So g has to be asked for each time: 1 for an orbit, 2 for an electron's spin, and a number of its own for a whole atom.",
      "The mass shows in two machines. In 1 tesla the spin of an electron answers to microwaves at 28 GHz, and a proton, which is 1,836 times heavier, to radio waves at 42.6 MHz. If the mass made no difference, one transmitter would do for both.",
    ],
    fix: "Name the thing first: orbit, spin or a mixture, electron or nucleus. Then write its own g and its own mass into the rule, even when g is 1.",
    always: "Orbit or spin, electron or nucleus? Then find its g and its mass.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Guessed how one goes with the other",
    thinking: "You saw which quantities belong together. How they belong together is harder to keep in mind: evenly, with the square, not at all, or one up while the other goes down. The first guess often comes from another rule that looks alike.",
    why: [
      "What an orbit gains in a field goes with r². One r comes from the electric field, which is stronger on a larger circle, and the other from the longer arm. So an electron twice as far out counts four times.",
      "The rate of circling goes with B alone. A larger angle gives a larger twist, but the tip of the arrow then has just as much farther to go, and the angle drops out. Nobody can guess such things. But you can check each one in a line.",
    ],
    fix: "Write the rule down. Then change one thing in it and see where it stands, above or below, and with which power.",
    always: "Write the rule, double one thing, and see what happens.",
  },
  {
    id: "plain-arrow", habit: "picture", name: "Drew it as an ordinary arrow",
    thinking: "An ordinary arrow can point any way it likes, and looking along its own direction you find its full length. All arrows you have ever drawn are like that, so an atom's arrow should be too.",
    why: [
      "Send silver atoms through a magnet that sorts them by how much they point up. Ordinary arrows would come out as one broad smear. What arrives are two sharp lines with nothing between them.",
      "The length is strange as well. For j = 1 the rungs are 1, 0 and −1. Their squares are 1, 0 and 1, and the average is ⅔. With three directions alike, J² is 3 × ⅔ = 2 units. Yet along any line you never find more than 1, whose square is 1.",
    ],
    fix: "Along one direction use the rungs j, j − 1, down to −j. For the whole length use j (j + 1). Keep the two apart.",
    always: "Along a line: only rungs. The whole length squared: j times j plus 1.",
  },
  {
    id: "rungs-and-steps", habit: "sums", name: "Lost count of the rungs",
    thinking: "From top to bottom it is 2j steps, so 2j levels sounds right. Or only the rungs above zero were counted, or the one at zero left out, because zero looks like nothing at all.",
    why: [
      "A straight fence with 10 boards between its posts has 11 posts. There is always one more post than there are gaps.",
      "Write the rungs out for j = 1: they are 1, 0 and −1. That makes three, though it is only two steps from top to bottom. The rung 0 is as real as the others. A beam of such atoms splits into three, and the middle one goes straight on.",
    ],
    fix: "Write the whole ladder down, from j in steps of one to −j. Then count rungs or steps, whichever is asked.",
    always: "Write out the ladder. There is one rung more than steps.",
  },
  {
    id: "half-classical", habit: "limits", name: "Took our pictures for pure old physics",
    thinking: "Circling charges, tops and induced currents all look like ordinary old physics, and they gave the right sizes. So if somebody says that old physics fails here, it can only be a small matter: a missing formula, or a number that is a little off.",
    why: [
      "Look at what the pictures took for granted: an electron that circles for ever, with a fixed amount of turning. In the old physics an orbit can have any size, and heat may change it at will. Nothing there keeps it going.",
      "Now be strict and let heat share out all motions by Boltzmann's rule. Then as many electrons go left as right, with the field and without it. What comes out is exactly zero, not a little less than the measured value.",
    ],
    fix: "Ask of each picture what it assumes without saying so. A fixed amount of turning that never runs down is quantum physics.",
    always: "Fixed turning that never wears out is borrowed from quantum physics.",
  },
  {
    id: "field-gives-energy", habit: "cause", name: "Let the magnetic force do work",
    thinking: "The magnetic force can be strong, and a push usually makes things faster or slower. So a strong field should change how fast the electrons move, and with that their share of the heat.",
    why: [
      "Walk around a post with a tight rope in your hand. The rope pulls on you all the time, but always sideways to your steps. It bends your path, and it never makes you faster.",
      "The magnetic force on a moving charge is always of that kind, at a right angle to the motion. In a ring-shaped accelerator magnets bend the beam for hours, and it gains nothing from them. Its energy comes from electric fields on the way.",
    ],
    fix: "Before you let a force change an energy, ask whether it points along the motion. A magnetic force never does.",
    always: "A sideways push bends the path. It does not change the speed.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true and you need it, and it took some work to get there. So it feels like the answer. But it comes from the middle of the way, and one more thing plays a part.",
    why: [
      "Say that an orbit's magnet grows by 5 millionths of a unit for one electron, and the atom has 10 of them. The 5 is right, and it is not yet the atom.",
      "The unit often gives it away. A current is in amperes, and a magnet's strength is in amperes times square meters. A frequency is in turns a second, and a time in seconds. If the unit does not fit the question, a step is missing.",
    ],
    fix: "Say aloud what you have found, and a number with its unit. Then read the last sentence of the question again.",
    always: "Say what you have found, then read the question once more.",
  },
  {
    id: "lost-number", habit: "sums", name: "Lost a sign, a ½, a power of ten",
    thinking: "All the letters of the rule are there and the digits look right, so it seems complete. What went wrong is small and has no letter: a minus sign, a ½, a 2π, how many electrons take part, or a power of ten. One of them was lost, or came in once too often.",
    why: [
      "Each of these numbers stands for something you can point at. One turn a second is 2π radians a second, for that is how many radii fit around a circle. In a ball only two of three directions lie across the field, and that makes two thirds. Ten electrons do ten times as much as one. And a minus says \"the other way\": without it a push becomes a pull.",
      "With powers of ten the small numbers are added when you multiply, 10⁻³⁴ × 10¹⁰ = 10⁻²⁴, taken away when you divide, and doubled when you square. Three places too many is the difference between a millimeter and a meter.",
    ],
    fix: "Say what each plain number in the rule stands for, and what is counted: turns or radians, one electron or all. Ask which way the result points. Give the powers of ten a line of their own.",
    always: "Check the sign, the ½ and the 2π, how many there are, and the power of ten.",
  },
  {
    id: "too-messy", habit: "limits", name: "Too many electrons for a clear answer",
    thinking: "A crowd of electrons that all push on each other looks hopeless. So if there is a short answer, it seems that something must be missing: the pushes between them, or any effect of the field. Otherwise nobody could know.",
    why: [
      "Film a swarm of bees, and slowly turn the camera. Nobody can work out the path of a single bee. But one thing is certain: when the camera has turned once, the swarm on the film has turned once too, however the bees fly and bump into each other.",
      "That is what a weak field does to an atom. One slow turning undoes the field for all the electrons at once. Their pushes on each other are as strong as before. They only do not change when everything turns together, because the distances stay the same.",
    ],
    fix: "Do not ask what each part does. Ask what is the same for all of them: here the charge for each mass, and the distances.",
    always: "In a crowd, look for what does not change when all of it turns.",
  },
  {
    id: "two-views", habit: "names", name: "Took two views for two things",
    thinking: "One is something that turns, and the other is a distance between two energies. They have different units and look like different chapters of physics. So if the numbers agree, it seems to be luck, or one must be the cause of the other.",
    why: [
      "Pluck a guitar string. You can hear its tone, and you can count its swings on a slowed-down film. Two ways to look, one string. If tone and count agreed for every string you try, you would not call it luck.",
      "So try it here. Double the field, and both numbers double. Take a proton in place of an electron, and both fall to 42.6 million. That is no luck: the turning and the step of energy are both made of g (q/2m) B.",
    ],
    fix: "When two numbers agree, change something and see whether they still agree. Then write both as formulas and compare the letters.",
    always: "Equal numbers? Change one thing and look again.",
  },
];

/** The same problem to be typed, or with choices. `power` is for answers in units of a power of ten. */
function either(r: Random, made: Made, power = 0): Made {
  const { typed, ...rest } = made, unit = typed!.unit, base = `× 10${raised(power)}`;
  if (r.chance(0.5)) return power ? { ...made, question: `${made.question} Answer in units of 10${raised(power)} ${unit}.`, typed: { ...typed!, unit: `${base} ${unit}` } } : made;
  const real = (v: number) => (power ? Number(`${round(v, 9)}e${power}`) : v), text = (v: number) => (unit === "times" && num(v) === "1" ? "No change" : power && Math.abs(v) >= 0.01 && Math.abs(v) < 1e4 ? `${num(v)} ${base} ${unit}` : `${num(real(v)).replace(/^10(?=[^\d.,])/, "1 × 10")} ${unit}`.trimEnd());
  const proof = made.proof as () => number;
  // Often one of the wrong answers is left out, so that the place of the right one gives nothing away.
  const out = r.int(0, 2 * made.wrong.length - 3), wrong = made.wrong.length > 2 ? made.wrong.filter((_, i) => i !== out) : made.wrong;
  return {
    ...rest, right: { ...made.right, value: real(made.right.value as number), text: text(made.right.value as number) }, proof: () => real(proof()),
    wrong: wrong.map((w) => ({ ...w, value: real(w.value as number), text: text(w.value as number) })),
  };
}
/** Situations and calculations in one idea. */
const mix = (all: Record<Level, ((r: Random) => Case | Made | null)[]>) => (r: Random, level: Level): Made | null => {
  const made = r.pick(all[level])(r);
  return made && Array.isArray(made.right) ? fromCases({ 1: [made as Case], 2: [made as Case], 3: [made as Case] })(r, level) : (made as Made | null);
};
/** A number below a line: a power of ten needs brackets there. */
const under = (n: number): string => (num(n).includes("10") && /[⁻⁰¹²³⁴-⁹]/.test(num(n)) ? `(${num(n)})` : num(n));
/** 1.5 becomes 1½. */
const half = (n: number): string => (Number.isInteger(n) ? num(n) : `${n < 0 ? "−" : ""}${Math.floor(Math.abs(n)) || ""}½`);
/** The rungs of an atom's ladder, from the top. */
const rungs = (j: number): number[] => Array.from({ length: Math.round(2 * j + 1) }, (_, i) => j - i);
/** Real atoms in their lowest state: g and j. */
const ATOMS = [["silver", 2, 0.5], ["sodium", 2, 0.5], ["aluminum", 0.67, 0.5], ["fluorine", 1.33, 1.5], ["nitrogen", 2, 1.5], ["vanadium", 0.4, 1.5], ["lutetium", 0.8, 1.5], ["oxygen", 1.5, 2], ["titanium", 0.67, 2], ["manganese", 2, 2.5], ["chromium", 2, 3], ["thulium", 1.14, 3.5], ["iron", 1.5, 4], ["nickel", 1.25, 4], ["neodymium", 0.6, 4], ["cobalt", 1.33, 4.5], ["praseodymium", 0.73, 4.5], ["erbium", 1.16, 6], ["holmium", 1.2, 7.5], ["dysprosium", 1.24, 8]] as const;
/** Real nuclei and the muon: turns in millions a second for each tesla, and the measured moment along the field with the number j, for proofs with energies. */
const NUCLEI = [["hydrogen", 42.6, 1.4106e-26, 0.5], ["fluorine", 40.1, 1.3278e-26, 0.5], ["phosphorus", 17.2, 5.716e-27, 0.5], ["carbon-13", 10.7, 3.548e-27, 0.5], ["sodium", 11.3, 1.1202e-26, 1.5], ["lithium-7", 16.5, 1.6446e-26, 1.5]] as const;

const PUSHED = ["a small piece of bismuth", "a drop of water in a thin glass tube", "a thin slice of graphite", "a silver bead", "a gold ring", "a bit of lead", "a copper bead", "a grape", "a crystal of table salt", "a chip of dry wood"] as const;
const PULLED = ["a bit of aluminum", "a piece of platinum", "a blue crystal of copper sulfate", "a crystal of a manganese salt", "a small glass tube of liquid oxygen", "a bit of titanium", "a piece of tungsten", "a bit of magnesium"] as const;
const FLOATERS = ["frog", "hazelnut", "strawberry", "grasshopper", "small tomato"] as const;

/* ---------- 1. Pushed or pulled ---------- */

const moves: Record<Level, ((r: Random) => Case | Made | null)[]> = {
  1: [
    (r) => {
      const push = r.chance(0.5), thing = r.pick(push ? PUSHED : PULLED);
      return {
        question: `${capital(thing)} hangs on a thread beside the pointed pole of a strong magnet. It moves very gently ${push ? "away from" : "toward"} the point. What kind of material is it?`,
        right: push ? ["Diamagnetic", "The field turns every atom in it into a weak magnet against itself, and that is pushed toward where the field is weak."] : ["Paramagnetic", "There are small magnets in it already: electrons whose spins do not cancel. The field turns a few more of them its way, and then they are pulled to where it is strong."],
        wrong: [
          push ? ["Paramagnetic", "Those are pulled toward the strong field. There are ready-made magnets in them, and the field lines them up with it.", "one-effect"] : ["Diamagnetic", "Those are pushed away from the strong field. The magnets that the field makes in them point against it.", "one-effect"],
          ["Ferromagnetic", `Iron and its few relatives leap to the magnet. This is only a gentle ${push ? "push, and the other way" : "pull, many thousands of times weaker"}.`, "magnets-pull"],
          ["None. A magnet does not act on such a thing", "It does, only so weakly that you need a strong magnet and a quiet thread to see it.", "magnets-pull"],
        ],
        solution: [`It answers gently, so it is not one of the few materials like iron.`, `It moves ${push ? "away from" : "toward"} the point, where the field is strongest.`, push ? "Weak and pushed toward the weak field: that is what diamagnetic means." : "Weak and pulled toward the strong field: that is what paramagnetic means."],
        sense: push ? "Every material has this push. It shows when nothing stronger covers it." : "The push is there as well, but the pull of the ready-made magnets covers it.",
        because: push ? "Magnets that were there already would be turned into line by the field, and then the thing would move toward the point." : "If the field had made these magnets against itself, the thing would move away from the point.",
      };
    },
    (r) => {
      const thing = r.pick([...PUSHED, ...PULLED]), B = r.pick([1, 2, 5]);
      return {
        question: `${capital(thing)} hangs exactly between two wide, flat poles. The field there is ${B} tesla and the same everywhere around it. Which way does the magnet move it?`,
        right: ["Neither way", "The field makes or lines up small magnets in it, but both ends of each are pushed equally hard, in opposite directions."],
        wrong: [
          ["To one of the poles, because the field is strong", "Strong is not enough. The field is just as strong on the other side of the thing, so nothing is left over.", "strong-is-enough"],
          ["Out to the side, away from both poles", "It would have to feel a weaker field on that side. Here the field is the same all around.", "strong-is-enough"],
        ],
        solution: ["In the field each atom is, or becomes, a small magnet with two ends.", "One end is pushed one way and the other end the opposite way.", "The field is the same at both ends, so the two pushes are equally large, and nothing is left over."],
        sense: "This is why the lesson's magnet has one pointed pole. Around a point the field changes quickly.",
        because: "A push toward one side would need a reason why this side is better than the other. In an even field all places are alike, and there is none.",
      };
    },
    (r) => {
      const thing = r.pick(PUSHED.filter((t) => !/water|grape|wood|graphite|bismuth/.test(t))), [T1, T2] = r.pick([[300, 150], [300, 100], [280, 140], [300, 75]] as const);
      return {
        question: `Near a pointed magnet pole ${thing} is pushed gently away at ${T1} K. You cool it to ${T2} K. What becomes of the push?`,
        right: ["It hardly changes", "The push comes from the electrons inside each atom, and heat does not reach their motion."],
        wrong: [
          [`It gets ${T1 / T2} times as strong`, "That holds for the pull on atoms that are magnets by themselves, because heat shakes them out of line. Here there are none.", "one-effect", [`${T1} / ${T2} = ${T1 / T2}`]],
          [`It gets ${T1 / T2} times weaker`, "Heat does not drive the push. The field makes it, in every atom alike, warm or cold.", "one-effect", [`${T2} / ${T1} = 1/${T1 / T2}`]],
          ["It turns into a pull", "Cold does not make magnets out of atoms that are none.", "magnets-pull"],
        ],
        solution: ["It is pushed away, so its atoms are no magnets by themselves.", "The field makes the small magnets, by changing the motion of electrons deep in the atoms.", "The shaking of heat moves whole atoms and hardly touches that. So the push stays what it is."],
        sense: "In the graph of the lesson this is the flat line.",
        because: "Heat can only spoil an order that was there. Here nothing had to be lined up, so there is nothing to spoil.",
      };
    },
    (r) => {
      const thing = r.pick(["a crystal of copper sulfate", "a crystal of a manganese salt", "a crystal of an iron salt", "a crystal of a nickel salt", "a small tube of oxygen gas"]), [T1, T2] = r.pick([[300, 150], [300, 100], [280, 140], [320, 80], [300, 75], [300, 60], [250, 125]] as const), k = T1 / T2, gas = /gas/.test(thing);
      if (gas && T2 < 100) return null;
      return {
        question: `Near a pointed pole ${thing} is pulled gently toward the magnet at ${T1} K. You cool it to ${T2} K and hold it at the same place. How strong is the pull now?`,
        right: { text: `${k} times as strong`, value: k, why: `The pull goes as one over the temperature, and ${T1} / ${T2} = ${k}.` },
        wrong: [
          { text: "Just as strong", value: 1, why: "That is how the push behaves, the one that the field makes in every atom. This is a pull on ready-made magnets, and heat shakes those out of line.", mistake: "one-effect" },
          { text: `${num(1 / k)} times as strong`, value: 1 / k, why: "Turned over. Cold means less shaking, so more of the small magnets stay in line.", mistake: "wrong-power", work: [`${T2} / ${T1} = ${num(1 / k)}`] },
          { text: `${k * k} times as strong`, value: k * k, why: "The temperature comes in once, not with its square.", mistake: "wrong-power", work: [`(${T1} / ${T2})² = ${k * k}`] },
        ],
        solution: ["It is pulled, so its atoms are small magnets by themselves.", "The field turns them its way, and heat shakes them out of line again. Half the temperature, twice as many left in line.", `The temperature goes down by a factor of ${T1} / ${T2} = ${k}, so the pull becomes ${k} times as strong.`],
        sense: "Count from absolute zero. Going from 20 °C to 10 °C would change almost nothing.",
        proof: () => { const x = 1e-4, share = (y: number) => (Math.exp(y) - Math.exp(-y)) / (Math.exp(y) + Math.exp(-y)); return share(x * k) / share(x); },
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["a grape at the end of a hanging straw", "a slice of graphite on a thread", "a piece of bismuth on a thread", "a drop of water in a hanging glass tube", "a silver bead on a thread"]);
      return {
        question: `You bring the north pole of a strong magnet close to ${thing}, and it drifts away. Now you turn the magnet around and bring the south pole. What happens?`,
        right: ["It drifts away again", "The field makes the small magnets in the thing, always against itself. Turn the field around, and they turn around with it."],
        wrong: [
          ["It is pulled to the magnet", "That would be so if the thing had fixed poles of its own, like a second magnet. Its poles are made anew by each field.", "magnets-pull"],
          ["Nothing happens", "Both poles act alike here. What counts is that a strong field is there, and that it fades with distance.", "magnets-pull"],
        ],
        solution: ["The thing is no magnet before you come. Your field makes it one, and always so that it is pushed.", "With the south pole in front, the field is turned around, and so are the small magnets that it makes.", "Both signs change together, so the push stays a push."],
        sense: "A second magnet would swing around and stick. A grape cannot do that.",
        because: "Minus times minus is plus: the force goes with the field and with what the field has made, and both have changed their sign.",
      };
    },
    (r) => {
      const cold = r.pick([60, 80, 100]), what = r.pick(["A pale crystal", "A piece of colored glass", "A plastic bead with a blue pigment", "A clear pebble"]);
      return {
        question: `${what} is pushed gently away from a magnet at room temperature. At ${cold} K the same piece is gently pulled in. What is the best explanation?`,
        right: ["A few of its atoms are small magnets, and their pull has grown in the cold until it beats the push", "The push was there all the time and has not changed. The pull grew as one over the temperature."],
        wrong: [
          ["The push itself turns around in the cold", "It cannot. It comes from the electrons inside each atom, and heat or cold hardly touches them.", "one-effect"],
          ["The cold has turned it into something like iron", "Then it would leap to the magnet. A gentle pull that grows step by step is the work of a few scattered small magnets.", "magnets-pull"],
        ],
        solution: ["The push is there in every material, and it is as strong in the cold as in the warm.", "If it is pulled in at all, there must be atoms in it that are magnets by themselves.", `Their pull is weak at 300 K and ${num(300 / cold, 2)} times stronger at ${cold} K. Somewhere on the way it passes the push.`],
        sense: "Chemists use this to find traces of such atoms in a sample.",
        because: "Warm it up again and the pull fades while the push is back, so nothing in the material was changed for good.",
      };
    },
    (r) => {
      const T = r.pick([280, 290, 300]), P = r.pick([4, 6, 8, 12, 15, 18, 20]), D = r.pick([10, 12, 16, 20, 24, 30, 36, 40]), at = (T * P) / D;
      if (P >= D * 0.9 || at < 30) return null;
      return {
        question: `A crystal holds a little magnetic salt. At ${T} K the magnetic atoms are pulled in with ${P} units of force, while the push that acts on all atoms adds up to ${D} units. At what temperature does it hang still beside the magnet?`,
        right: { text: `At ${num(at)} K`, value: at, why: `The pull must grow from ${P} to ${D}, by a factor of ${num(D / P, 4)}. So the temperature must be that much lower: ${T} / ${num(D / P, 4)} = ${num(at)} K.` },
        wrong: [
          { text: `At ${num((T * D) / P)} K`, value: (T * D) / P, why: "Turned over. Heat weakens the pull, so warming takes you farther away from the balance.", mistake: "wrong-power", work: [`${T} × ${D} / ${P} = ${num((T * D) / P)} K`] },
          { text: "At no temperature, because both grow alike in the cold", value: "none", why: "Only the pull grows in the cold. The push does not depend on the temperature.", mistake: "one-effect" },
          { text: `At ${T - (D - P)} K`, value: T - (D - P), why: "The pull does not gain one unit for every degree. It goes as one over the temperature.", mistake: "wrong-power", work: [`${D} − ${P} = ${D - P}`, `${T} − ${D - P} = ${T - (D - P)} K`] },
        ],
        solution: [`The push is ${D} units at every temperature.`, `The pull is ${P} units at ${T} K and grows as one over the temperature: ${P} × ${T} / T.`, `They cancel when ${P} × ${T} / T = ${D}. So T = ${P} × ${T} / ${D} = ${num(at)} K.`],
        sense: `Colder than ${T} K, as it must be, because the pull has to catch up.`,
        proof: () => solve((t) => D - (P * T) / t, 5, 5000),
      };
    },
    (r) => {
      const [T1, T2] = r.pick([[300, 150], [300, 100], [300, 75], [280, 70], [300, 200], [300, 60]] as const), P = r.pick([4, 6, 8, 10, 12, 16, 20]), D = r.pick([5, 9, 11, 14, 18, 25]), k = T1 / T2, now = P * k - D;
      if (Math.abs(now) < 2 || Math.abs(P - D) < 2) return null;
      return {
        question: `At ${T1} K the magnetic atoms in a crystal are pulled in with ${P} units of force, while the push that acts on all atoms adds up to ${D} units. What is the total at ${T2} K? Count a pull inward as plus.`,
        right: { value: now, why: `The pull grows to ${P} × ${T1} / ${T2} = ${num(P * k)}, and the push stays ${D}. Together ${num(now)}.` },
        wrong: [
          { value: (P - D) * k, why: "You let both of them grow in the cold. The push does not care about the temperature.", mistake: "one-effect", work: [`${P} − ${D} = ${num(P - D)}`, `${num(P - D)} × ${num(k)} = ${num((P - D) * k)}`] },
          { value: P / k - D, why: "Turned over. In the cold there is less shaking, so the pull gets stronger.", mistake: "wrong-power", work: [`${P} × ${T2} / ${T1} = ${num(P / k, 4)}`, `${num(P / k, 4)} − ${D} = ${num(P / k - D, 4)}`] },
          { value: P * k, why: "That is the pull alone. The push is still there.", mistake: "stopped-early", work: [`${P} × ${T1} / ${T2} = ${num(P * k)}`] },
          { value: P - D, why: `That is the total at ${T1} K. The pull is not the same at ${T2} K.`, mistake: "one-effect", work: [`${P} − ${D} = ${num(P - D)}`] },
        ],
        typed: { unit: "units", hint: "Treat the two separately. Which of them depends on the temperature, and how?" },
        solution: [`The pull goes as one over the temperature: ${P} × ${T1} / ${T2} = ${num(P * k)} units.`, `The push comes from inside every atom and stays ${D} units.`, `Pull minus push: ${num(P * k)} − ${D} = ${num(now)} units.`],
        sense: now > 0 ? (P > D ? "It was pulled before, and now more strongly." : "It was pushed before, and now it is pulled. That is the crossing in the graph of the lesson.") : "It is still pushed away, though less than before.",
        proof: () => { let pull = P; const steps = 20000; for (let i = 0; i < steps; i++) { const t = T1 + ((T2 - T1) * (i + 0.5)) / steps; pull -= (pull / t) * ((T2 - T1) / steps); } return pull - D; },
      };
    },
    (r) => ({
      question: `Someone pours liquid nitrogen, at 77 K, between the poles of a strong magnet. It runs straight through. Then ${r.pick(["liquid oxygen, at 90 K,", "pale blue liquid oxygen, at 90 K,"])} is poured in the same way, and it stays hanging between the poles. Why?`,
      right: ["Oxygen molecules are small magnets, and nitrogen molecules are not", "In oxygen two electrons are left whose spins do not cancel. The field lines them up and pulls them to where it is strongest."],
      wrong: [
        ["Cold liquids stick to magnets, and oxygen is the colder one", "It is the warmer one of the two. And cold helps only where there are magnets that can be lined up.", "one-effect"],
        ["There are traces of iron in the oxygen", "Pure oxygen does the same. The pull is real without any iron.", "magnets-pull"],
      ],
      solution: ["Nitrogen is even colder, so the cold alone cannot be the reason.", "To be pulled into a field, a material needs small magnets of its own.", "Oxygen molecules have them, nitrogen molecules do not. At 90 K the shaking is weak enough for the field to hold the liquid up."],
      sense: "The oxygen in warm air is pulled as well, but each molecule less strongly. Some oxygen meters in hospitals work with this pull.",
      because: "The same magnet, the same shape and almost the same cold: only the molecules differ, so the reason must lie in them.",
    }),
  ],
  3: [
    (r) => {
      const thing = r.pick(FLOATERS);
      return {
        question: `${capital(an(thing))} floats a little above the middle of an upright, tube-shaped magnet. The field is strongest exactly in the middle, 16 tesla. What would happen if you put the ${thing} there, in the strongest field of all?`,
        right: ["It would fall, because right in the middle the field does not change with height", "Without a change of the field from place to place there is no force, however strong the field is."],
        wrong: [
          ["It would be held even better, because the field is strongest there", "The push needs a field that is weaker on one side. In the middle it is as strong a bit above as a bit below.", "strong-is-enough"],
          ["It would be pulled to the wall of the tube like iron", "Water is not pulled to the strong field but pushed out of it, and gently.", "magnets-pull"],
        ],
        solution: [`The ${thing} is mostly water. In the field it becomes a weak magnet against the field.`, "The force on it is what is left over between its two ends, and that depends on how quickly the field fades with height.", "At the strongest place the field has stopped growing and has not begun to fade, so it does not change there. No force, and gravity wins.", "Higher up the field fades quickly, and there the push can carry the weight."],
        sense: "The best place is where strength and change together are largest, some way above the middle.",
        because: "The top of a hill is level. In the same way a field that is largest at a point does not change right there.",
      };
    },
    (r) => {
      const [weak, strong] = [r.pick(["a tiny bead of graphite", "a tiny drop of water", "a bit of bismuth"]), r.pick(["a bit of aluminum", "a crystal of copper sulfate", "a tiny drop of liquid oxygen"])];
      return {
        question: `Four magnets are placed so that the field is weakest in the middle between them and grows in every direction outward. Leave out gravity. Which of the two can come to rest in the middle and stay there: ${weak} or ${strong}?`,
        right: [capital(weak), "It is pushed toward weak field, and from every side that means toward the middle."],
        wrong: [
          [capital(strong), "It is pulled toward strong field. The least shift from the middle sends it on to one of the magnets.", "one-effect"],
          ["Both", "They are driven opposite ways: one toward the weak field, the other toward the strong.", "one-effect"],
          ["Neither, because magnets cannot hold anything but iron", "The forces are weak, but they are there. With nothing else pulling, they decide.", "magnets-pull"],
        ],
        solution: ["In the middle the field does not change, so there is no force on either of them. The question is what happens after a small nudge.", `${capital(weak)} is diamagnetic. Pushed out a little, it feels stronger field ahead and is pushed back.`, `${capital(strong)} is paramagnetic. Pushed out a little, it is pulled on toward the stronger field and does not come back.`],
        sense: "Cold atoms are caught in this way: only those whose magnets stand against the field stay in such a trap.",
        because: "Think of a valley and a hilltop. A ball is without force at both places, but only in the valley does a nudge bring it back.",
      };
    },
    (r) => {
      const [salt, weak, strong] = r.pick([["iron", 2, 10], ["manganese", 5, 20], ["iron", 3, 15], ["manganese", 2, 12]] as const);
      return {
        question: `A thin glass tube with a ${weak} percent solution of ${an(salt)} salt is pulled toward a pole when it hangs in air. Now it hangs in a dish with a ${strong} percent solution of the same salt, near the same pole. Which way does it move?`,
        right: ["Away from the pole", "The liquid around it is pulled more strongly. It crowds to the pole and pushes the weaker tube out of the way."],
        wrong: [
          ["Toward the pole, because the salt is paramagnetic", "It is pulled, that is true. But the liquid around it is pulled harder and takes the place.", "stopped-early"],
          ["Toward the pole, and faster, because now there is more salt", "There is more salt, but it is in the liquid outside. So it is the liquid that is pulled harder, not the tube.", "stopped-early"],
          ["It stays, because glass is between them", "Glass does not stop a magnetic field.", "magnets-pull"],
        ],
        solution: ["In the field both the solution in the tube and the one around it are pulled toward the pole.", `A bit of the liquid outside, with ${strong} percent salt, is pulled ${num(strong / weak)} times as hard as the same amount inside the tube.`, "Only one of them can be at the pole. The stronger pull wins, and the tube is pushed away."],
        sense: "In air a helium balloon does the same: gravity pulls it down, and yet it goes up, because the air is pulled harder.",
        because: `Fill the tube with the ${strong} percent solution, and it would be like its surroundings and stay. With less salt than that it must go the other way than with more.`,
      };
    },
    (r) => {
      const k = r.pick([1.5, 2, 2.5, 3, 4, 5]), thing = r.pick(PUSHED), closer = r.chance(0.5);
      return {
        question: closer
          ? `The current of an electromagnet is raised, and its field becomes ${k} times as strong everywhere. How many times as strong is the gentle push on ${thing} beside its pointed pole now?`
          : `${capital(thing)} beside the pointed pole of an electromagnet is pushed away with a tiny force. The field is made ${k} times as strong at every place. By what factor does the force change?`,
        right: { value: k * k, why: `The small magnets in it become ${k} times as strong, and the change of the field from place to place also becomes ${k} times as large. Together ${k} × ${k} = ${num(k * k)}.` },
        wrong: [
          { value: k, why: "You counted the field once. But it does two things here: it makes the small magnets, and its change from place to place pushes them.", mistake: "strong-is-enough", work: [`${k} times the field, ${k} times the force`] },
          { value: 1, why: "Then a weak magnet would push as hard as a strong one. The field makes the small magnets, so its strength counts.", mistake: "magnets-pull" },
          { value: 2 * k, why: "The two factors multiply. They are not added.", mistake: "wrong-power", work: [`${k} + ${k} = ${num(2 * k)}`] },
        ],
        typed: { unit: "times", hint: "The field does two jobs. Which two?" },
        solution: ["The force is the strength of the small magnets times the change of the field over a short way.", `The field makes the small magnets. With ${k} times the field they are ${k} times as strong.`, `If the field is ${k} times as strong at each place, its change over a centimeter is ${k} times as large too.`, `${k} × ${k} = ${num(k * k)}.`],
        sense: "This is why the floating frog needs 16 tesla. With half of that, only a quarter of its weight would be carried.",
        // The energy of a thing whose magnetism the field has to make goes with B². How quickly it changes with the place is the force.
        proof: () => { const field = (s: number, z: number) => s / (1 + z * z), energy = (s: number, z: number) => 0.5 * field(s, z) ** 2, push = (s: number) => energy(s, 1) - energy(s, 1.001); return push(k) / push(1); },
      };
    },
    (r) => {
      const n = r.pick([2, 3, 4, 5]), T1 = r.pick(n === 5 ? [300, 350] : n === 3 ? [240, 300, 330] : [240, 280, 300, 320]), p = r.pick([4, 5, 6, 8, 9, 12, 15]), D = r.pick([3, 7, 10, 11, 13, 16, 20]), a = p - D, b = n * p - D;
      if (Math.abs(a) < 2 || Math.abs(b) < 2 || Math.abs(b - a) < 2) return null;
      const say = (x: number) => `${Math.abs(x)} units ${x > 0 ? "inward" : "outward"}`;
      return {
        question: `Near a strong magnet a crystal feels a total force of ${say(a)} at ${T1} K, and of ${say(b)} at ${T1 / n} K. How large is the push outward that does not depend on the temperature?`,
        right: { value: D, why: `The pull at ${T1} K is ${num(p)}: it grew ${n} times and so gained ${num(b - a)}. The total is ${num(a)}, so the push is ${num(p)} − ${a < 0 ? `(${num(a)})` : num(a)} = ${D}.` },
        wrong: [
          { value: b - a, why: "That is how much the pull has grown between the two temperatures. The push is what stays the same.", mistake: "stopped-early", work: [`${num(b)} − ${a < 0 ? `(${num(a)})` : num(a)} = ${num(b - a)}`] },
          { value: p, why: `That is the pull at ${T1} K. One step is left: compare it with the total there.`, mistake: "stopped-early", work: [`${num(b - a)} / ${n - 1} = ${num(p)}`] },
          { value: Math.abs(a), why: "That is the total of push and pull together. The pull is already working in it.", mistake: "one-effect", work: [`The force at ${T1} K: ${Math.abs(a)}`] },
        ],
        typed: { unit: "units", hint: `At ${T1 / n} K the pull is ${n} times as large as at ${T1} K. The push is the same. Take inward as plus.` },
        solution: [`Call the pull at ${T1} K P, and the push D. Inward is plus.`, `At ${T1} K: P − D = ${num(a)}. At ${T1 / n} K the pull is ${n} times as large: ${n} P − D = ${num(b)}.`, `Take the first from the second. D drops out: ${n === 2 ? "P" : `${n - 1} P`} = ${num(b - a)}, so P = ${num(p)}.`, `Then D = ${num(p)} − ${a < 0 ? `(${num(a)})` : num(a)} = ${D} units.`],
        sense: "Two temperatures are enough to take the two effects apart, because only one of them listens to heat.",
        proof: () => solve((d) => (b + d) / (a + d) - n, Math.max(-a, -b, 0) + 1e-6, 1000),
      };
    },
  ],
};

/* ---------- 2. A turning charge is a magnet ---------- */

/** Rings of real accelerators: once around, in meters. */
const RINGS = [["A small electron ring", 24], ["An electron ring for making X-rays", 240], ["A large electron ring", 844], ["A ring for heavy ions", 216], ["An old electron ring", 100]] as const;
/** Nuclei with their measured g and the number j. */
const CORES = [["hydrogen", 5.59, 0.5], ["fluorine", 5.26, 0.5], ["phosphorus", 2.26, 0.5], ["carbon-13", 1.4, 0.5], ["sodium", 1.48, 1.5], ["lithium-7", 2.17, 1.5], ["aluminum", 1.46, 2.5], ["copper-63", 1.48, 1.5], ["cobalt-59", 1.32, 3.5], ["gallium-69", 1.34, 1.5], ["bromine-79", 1.4, 1.5], ["iodine-127", 1.12, 2.5], ["silver-107", 0.227, 0.5], ["boron-11", 1.79, 1.5]] as const;
/** Lets charges run around a circle as many short currents, and adds up the magnet: current times area, piece by piece. */
const loopSum = (q: number, turns: number, radius: number, pieces = 720) => { let sum = 0; for (let i = 0; i < pieces; i++) { const a = (TURN * i) / pieces, b = (TURN * (i + 1)) / pieces; sum += (q * turns * radius * radius * (Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b))) / 2; } return sum; };

const moment = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const q = r.pick([20, 40, 50, 80, 100, 150]), m = r.pick([1, 2, 4, 5, 8]), radius = r.pick([0.2, 0.3, 0.4, 0.5]), v = r.pick([1, 1.5, 2, 3]), J = (m / 1000) * v * radius, mu = (q * v * radius) / 2, thing = r.pick(["bead", "small foam ball", "plastic ball", "bit of foil"]);
      return either(r, {
        question: `A charged ${thing} circles on a silk thread. It has ${num(m)} g and ${q} billionths of a coulomb, and its angular momentum is ${num(J)} J·s. How strong a magnet does its circling make?`,
        right: { value: mu, why: `The charge over twice the mass is ${q} × 10⁻⁹ / ${num((2 * m) / 1000)} = ${num(q / ((2 * m) / 1000))} × 10⁻⁹, and times ${num(J)} that gives ${num(mu)} × 10⁻⁹ A·m².` },
        wrong: [
          { value: 2 * mu, why: "The 2 under the line is missing. The rule is charge over twice the mass.", mistake: "lost-number", work: [`q / m = ${num(q / (m / 1000))} × 10⁻⁹`, `× ${num(J)} = ${num(2 * mu)} × 10⁻⁹`] },
          { value: mu / 1000, why: "The mass went in as grams. The rule wants kilograms.", mistake: "lost-number", work: [`${q} / (2 × ${num(m)}) = ${num(q / (2 * m))}`, `× ${num(J)} = ${num(mu / 1000)}`] },
          { value: q * J, why: "The mass was left out. The same angular momentum with a lighter thing means more turning, and a stronger magnet.", mistake: "lost-number", work: [`${q} × ${num(J)} = ${num(q * J)}`] },
        ],
        typed: { unit: "A·m²", hint: "μ = (q/2m) J. Turn the grams into kilograms first." },
        solution: ["Every bit of a circling thing counts twice: with its mass in the angular momentum, and with its charge in the magnet.", `So the magnet is the angular momentum times q/2m. Here q/2m = ${q} × 10⁻⁹ / (2 × ${num(m / 1000)}) = ${num(q / ((2 * m) / 1000))} × 10⁻⁹ C/kg.`, `μ = ${num(q / ((2 * m) / 1000))} × 10⁻⁹ × ${num(J)} = ${num(mu)} × 10⁻⁹ A·m².`],
        sense: "Far too weak to notice. A toy magnet has about 1 A·m². An electron has a charge so large for its mass that atoms do much better.",
        // The same circle seen as a current: how often the charge comes by, times the area.
        proof: () => loopSum(q, v / (TURN * radius), radius),
      }, -9);
    }
    if (kind === 1) {
      const [ring, around] = r.pick(RINGS), q = r.pick([2, 5, 8, 10, 20, 30, 50]), f = 3e8 / around, radius = around / TURN, A = round(PI * radius * radius), rate = round(f / 1e6), I = (q * 1e-9 * rate * 1e6), mu = I * A;
      return either(r, {
        question: `${ring} encloses an area of ${num(A)} m². A bunch with a charge of ${q} billionths of a coulomb runs around it ${num(rate)} million times a second. How strong a magnet is this ring?`,
        right: { value: mu, why: `The current is ${q} × 10⁻⁹ × ${num(rate)} × 10⁶ = ${num(I)} A, and times the area ${num(A)} m² that is ${num(mu)} A·m².` },
        wrong: [
          { value: I, why: "That is the current, in amperes. How strong the magnet is also depends on the area that the current runs around.", mistake: "stopped-early", work: [`${q} × 10⁻⁹ × ${num(rate)} × 10⁶ = ${num(I)} A`] },
          { value: q * 1e-9 * A, why: "You took the charge for the current. The bunch comes by again and again in every second, and each time counts.", mistake: "lost-number", work: [`${q} × 10⁻⁹ × ${num(A)} = ${num(q * 1e-9 * A)}`] },
          { value: I * around, why: `You multiplied by the way around, ${around} m. What counts is the area inside.`, mistake: "wrong-power", work: [`${num(I)} × ${around} = ${num(I * around)}`] },
        ],
        typed: { unit: "A·m²", hint: "First the current: charge times how often it comes by in a second. Then times the area." },
        solution: ["A charge that runs around a ring is a current: charge times the number of trips a second.", `I = ${q} × 10⁻⁹ C × ${num(rate)} × 10⁶ = ${num(I)} A.`, `The strength of the magnet is current times area: ${num(I)} × ${num(A)} = ${num(mu)} A·m².`],
        sense: "The unit says it all: amperes times square meters.",
        proof: () => loopSum(q * 1e-9, rate * 1e6, radius),
      });
    }
    const proton = r.chance(0.4), n = r.int(1, proton ? 6 : 12), unit = proton ? 5.05 : 9.27, mu = n * unit, other = proton ? 9.27 : 5.05;
    return either(r, {
      question: `${proton ? "A proton circles inside a nucleus" : "An electron circles in an atom"} with ${n} ħ of angular momentum. For ${proton ? "a proton" : "an electron"} one unit of circling makes a magnet of ${unit} × 10${proton ? "⁻²⁷" : "⁻²⁴"} A·m²${proton ? ", and for an electron 9.27 × 10⁻²⁴" : ", and for a proton 5.05 × 10⁻²⁷"}. How strong a magnet is this circling?`,
      right: { value: mu, why: `The magnet goes evenly with the angular momentum: ${n} × ${unit} = ${num(mu)}.` },
      wrong: [
        { value: proton ? n * other * 1000 : (n * other) / 1000, why: `That is the unit of ${proton ? "an electron" : "a proton"}. The mass stands below in q/2m, and the two masses differ by a factor of 1,836.`, mistake: "other-case", work: [`${n} × ${other} × 10${proton ? "⁻²⁴" : "⁻²⁷"} = ${num(n * other)} × 10${proton ? "⁻²⁴" : "⁻²⁷"}`] },
        { value: 2 * mu, why: "Twice as strong for the same angular momentum: that is how spin behaves. This is an orbit, and its g is 1.", mistake: "other-case", work: [`2 × ${n} × ${unit} = ${num(2 * mu)}`] },
        { value: n * n * unit, why: `The magnet goes with the angular momentum itself, not with its square.`, mistake: "wrong-power", work: [`${n}² × ${unit} = ${num(n * n * unit)}`] },
      ],
      typed: { unit: "A·m²", hint: "Whose unit is it, and how many units are there?" },
      solution: ["For an orbit the magnet is (q/2m) J, so it goes evenly with the angular momentum.", `One unit of ${proton ? "a proton's" : "an electron's"} circling makes ${unit} × 10${proton ? "⁻²⁷" : "⁻²⁴"} A·m².`, `${n === 1 ? "There is one unit, so that is the answer already" : `${n} units make ${n} × ${unit} = ${num(mu)}, times that power of ten`}.`],
      sense: proton ? "About two thousand times weaker than an electron with the same turning, because the proton is so heavy." : "Nearly all atomic magnets are a small number of these units.",
      proof: () => { const m = proton ? PROTON : ELECTRON, radius = proton ? 3e-15 : 2e-10, v = (n * HBAR) / (m * radius); return loopSum(e, v / (TURN * radius), radius) * (proton ? 1e27 : 1e24); },
    }, proton ? -27 : -24);
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [atom, g, j] = r.pick(ATOMS), top = g * j * 9.27;
      return either(r, {
        question: `${capital(an(atom))} atom has j = ${half(j)} and g = ${g}. How strong a magnet is it at most along a field, that is, with ${half(j)} ħ of angular momentum along it? One Bohr magneton is 9.27 × 10⁻²⁴ A·m².`,
        right: { value: top, why: `g times the units along the field times one Bohr magneton: ${g} × ${j} × 9.27 = ${num(top)}.` },
        wrong: [
          { value: j * 9.27, why: "You used the rule for orbits. In this atom orbit and spin are mixed, and g says how.", mistake: "other-case", work: [`${j} × 9.27 = ${num(j * 9.27)}`] },
          { value: g * 9.27, why: `That is one unit along the field. This atom can have ${half(j)}.`, mistake: "lost-number", work: [`${g} × 9.27 = ${num(g * 9.27)}`] },
          { value: g * Math.sqrt(j * (j + 1)) * 9.27, why: "You took the length of the whole arrow. It never lies fully along the field, and at most j units point along it.", mistake: "plain-arrow", work: [`√(${j} × ${j + 1}) = ${num(Math.sqrt(j * (j + 1)))}`, `${g} × ${num(Math.sqrt(j * (j + 1)))} × 9.27 = ${num(g * Math.sqrt(j * (j + 1)) * 9.27)}`] },
          { value: 2 * j * 9.27, why: "A g of 2 is for pure spin. This atom has its own.", mistake: "other-case", work: [`2 × ${j} × 9.27 = ${num(2 * j * 9.27)}`] },
        ],
        typed: { unit: "A·m²", hint: "μ = g (q/2m) J, and one unit of J with g = 1 makes one Bohr magneton." },
        solution: [`One unit of angular momentum with g = 1 makes one Bohr magneton, 9.27 × 10⁻²⁴ A·m².`, `Here g is ${g}, so each unit makes ${g} of them.`, `The most along the field is j ħ, that is ${half(j)} ħ: ${g} × ${j} × 9.27 = ${num(top)}, times 10⁻²⁴ A·m².`],
        sense: `That is ${num(g * j)} Bohr magnetons. ${g * j < 3.5 ? "A small number, as nearly always." : g * j > 9 ? "Hardly any atom is stronger." : "A strong one among the atoms."}`,
        proof: () => (e / (2 * ELECTRON)) * g * j * (PLANCK / TURN) * 1e24,
      }, -24);
    }
    if (kind === 1) {
      const [core, g, j] = r.pick(CORES), top = g * j * 5.05;
      return either(r, {
        question: `The nucleus of ${core} has j = ${half(j)} and g = ${g}, where g is counted with the mass of the proton. One unit ħ of orbit makes 9.27 × 10⁻²⁴ A·m² for an electron and 5.05 × 10⁻²⁷ for a proton. How strong a magnet is this nucleus at most along a field?`,
        right: { value: top, why: `${g} × ${j} × 5.05 = ${num(top)}. For nuclei the proton's unit counts.` },
        wrong: [
          { value: g * j * 9270, why: "You took the unit of the electron. A nucleus is made of heavy particles, so its magnet is about two thousand times weaker.", mistake: "other-case", work: [`${g} × ${j} × 9.27 × 10⁻²⁴ = ${num(g * j * 9.27)} × 10⁻²⁴`] },
          { value: j * 5.05, why: "The g is missing. Nuclei have quite different ones.", mistake: "other-case", work: [`${j} × 5.05 = ${num(j * 5.05)}`] },
          { value: 2 * j * 5.05, why: "A g of 2 belongs to the spin of the electron. Protons and neutrons have parts inside, and nuclei have a g of their own.", mistake: "other-case", work: [`2 × ${j} × 5.05 = ${num(2 * j * 5.05)}`] },
          { value: g * 5.05, why: `That is a whole unit along the field. This nucleus can have at most ${half(j)}.`, mistake: "lost-number", work: [`${g} × 5.05 = ${num(g * 5.05)}`] },
        ],
        typed: { unit: "A·m²", hint: "Which of the two units belongs to a nucleus? Then multiply it by g and by j." },
        solution: ["The mass stands below in q/2m, so for a nucleus take the proton's unit, 5.05 × 10⁻²⁷ A·m².", `Its g is ${g}, and at most ${half(j)} ħ of angular momentum can lie along the field.`, `${g} × ${j} × 5.05 = ${num(top)}, times 10⁻²⁷ A·m².`],
        sense: `One Bohr magneton is ${num(9270 / top, 2)} times as strong. Nuclei are weak magnets.`,
        proof: () => (e / (2 * PROTON)) * g * j * (PLANCK / TURN) * 1e27,
      }, -27);
    }
    const [atom, g, j] = r.pick(ATOMS.filter((a) => a[1] !== 2)), off = r.pick([1, 0]), m = off && j > 1 ? j - 1 : j, mu = round(g * m * 9.27);
    if (Math.abs(g - 1) < 0.07 || Math.abs(mu / (m * 9.27) - g) > 0.005) return null;
    return {
      question: `In a sorted beam, ${atom} atoms with ${half(m)} ħ of angular momentum along the field show a moment of ${num(mu)} × 10⁻²⁴ A·m² along it. What is the g of this atom? One Bohr magneton is 9.27 × 10⁻²⁴ A·m².`,
      right: { value: mu / (m * 9.27), why: `A pure orbit with ${half(m)} ħ would have ${m} × 9.27 = ${num(m * 9.27)}. The atom has ${num(mu)}, so g = ${num(mu)} / ${num(m * 9.27)} = ${num(mu / (m * 9.27))}.` },
      wrong: [
        { value: mu / 9.27, why: "That is the moment in Bohr magnetons. It still has to be shared out over the units of angular momentum.", mistake: "stopped-early", work: [`${num(mu)} / 9.27 = ${num(mu / 9.27)}`] },
        { value: (m * 9.27) / mu, why: "Turned over. A stronger magnet for the same turning must give a larger g.", mistake: "wrong-power", work: [`${num(m * 9.27)} / ${num(mu)} = ${num((m * 9.27) / mu)}`] },
        { value: 2, why: "2 is for pure spin. In an atom orbit and spin are mixed, and the measurement tells how.", mistake: "other-case" },
        { value: 1, why: "1 is for a pure orbit. In an atom orbit and spin are mixed, and the measurement tells how.", mistake: "other-case" },
      ],
      typed: { unit: "", hint: "What moment would a pure orbit have with the same angular momentum? How many times that is it here?" },
      solution: ["g compares the atom with a pure orbit that has the same angular momentum.", `A pure orbit with ${half(m)} ħ has ${m} × 9.27 = ${num(m * 9.27)}, times 10⁻²⁴ A·m².`, `The atom has ${num(mu)}, so g = ${num(mu)} / ${num(m * 9.27)} = ${num(mu / (m * 9.27))}.`],
      sense: g < 1 ? "Below 1. That happens when spin and orbit stand against each other." : "Between 1 for orbit and 2 for spin. It is a mixture.",
      proof: () => solve((q) => q * EXACT * m * HBAR - mu * 1e-24, 0, 10),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [metal, M, rho] = r.pick([["iron", 1.7, 7870], ["nickel", 0.5, 8900], ["cobalt", 1.4, 8900]] as const), R = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.5, 2]), L = (2 * M * 1e6) / (2 * HALF), I = (rho * (R / 1000) ** 2) / 2, w = (L / I) * 1000;
    return {
      question: `${capital(an(metal))} rod with a radius of ${num(R)} mm hangs still on a thin thread. All its atomic magnets, ${num(M * 1e6)} A·m² in each cubic meter, point up along the rod. A short pulse in a coil turns them all over. They are electron spins, so g = 2 and q/2m = 8.79 × 10¹⁰. How fast does the rod turn afterward, in thousandths of a radian per second? The rod's own mass has ½ ρ R² of turning inertia in each cubic meter, with ρ = ${num(rho)} kg/m³.`,
      right: { value: w, why: `The spins change by 2 × ${num(M * 1e6)} / (2 × 8.79 × 10¹⁰) = ${num(L)} J·s in each cubic meter, and the rod must take up the opposite. Divided by ½ ρ R² = ${num(I)} that is ${num(w / 1000)} rad/s.` },
      wrong: [
        { value: w / 2, why: "From all up to all down is a change of twice the full amount, not once.", mistake: "lost-number", work: [`${num(M * 1e6)} / (2 × 8.79 × 10¹⁰) = ${num(L / 2)}`, `${num(L / 2)} / ${under(I)} = ${num(w / 2000)} rad/s`] },
        { value: 2 * w, why: "You used the rule for orbits, g = 1. For the same magnet a spin has only half as much angular momentum. Rods like this one were an early sign of it.", mistake: "other-case", work: [`2 × ${num(M * 1e6)} / (8.79 × 10¹⁰) = ${num(2 * L)}`, `${num(2 * L)} / ${under(I)} = ${num((2 * w) / 1000)} rad/s`] },
        { value: w * 1836, why: "You took the mass of the proton. The magnets in iron and its relatives are electrons.", mistake: "other-case", work: [`q/2m = 4.79 × 10⁷`, `That gives ${num((w * 1836) / 1000)} rad/s`] },
      ],
      typed: { unit: "thousandths of a rad/s", hint: "No outside twist acts, so the angular momentum of rod and spins together stays zero. How much do the spins change by, in each cubic meter?" },
      solution: [
        "Every magnet of electron spins also carries angular momentum: J = μ / (g × q/2m).",
        `In each cubic meter that is ${num(M * 1e6)} / (2 × 8.79 × 10¹⁰) = ${num(L / 2)} J·s. Turning from up to down changes it by twice that, ${num(L)}.`,
        "Nothing outside twists the rod, so the rod as a whole must start to turn and take up the opposite amount.",
        `The rod has ½ × ${num(rho)} × (${num(R)} × 10⁻³)² = ${num(I)} of turning inertia in each cubic meter.`,
        `ω = ${num(L)} / ${under(I)} = ${num(w / 1000)} rad/s, or ${num(w)} thousandths.`,
      ],
      sense: `Once around would take ${num(TURN / (w / 1000) / 60, 2)} minutes. Einstein and de Haas saw it in 1915 by flipping the magnets again and again in step with the rod's own swing.`,
      proof: () => { const length = 0.05, atoms = (M * 1e6 * PI * (R / 1000) ** 2 * length) / MOMENT, mass = rho * PI * (R / 1000) ** 2 * length; return ((atoms * HBAR) / ((mass * (R / 1000) ** 2) / 2)) * 1000; },
    };
  }
  if (kind === 1) {
    const q = r.pick([10, 20, 30, 40, 50, 60, 80]), R1 = r.pick([10, 12, 15, 20]), R2 = r.pick([4, 5, 6, 8, 9]), n = r.pick([10, 20, 25, 50, 100]), plus = q * n * PI * (R1 / 100) ** 2, minus = q * n * PI * (R2 / 100) ** 2, all = plus - minus, thing = r.pick(["A plastic disc", "A wooden wheel", "A flat turntable"]);
    return {
      question: `${thing} carries ${q} billionths of a coulomb of plus charge along a circle of ${R1} cm radius, and just as much minus charge along a circle of ${R2} cm radius. It has no charge in total. It spins ${n} times a second. How strong a magnet is it, in units of 10⁻⁹ A·m²?`,
      right: { value: all, why: `The outer circle makes ${num(plus, 4)} and the inner one ${num(minus, 4)} the other way, both times 10⁻⁹. What is left is ${num(all, 4)} × 10⁻⁹ A·m².` },
      wrong: [
        { value: 0, why: "The charges cancel, but their magnets do not. The plus charge runs around a larger area.", mistake: "opposites-cancel", work: [`${q} − ${q} = 0`] },
        { value: plus + minus, why: "The minus charge goes around the same way, so its current is opposite. Its magnet has to be taken away.", mistake: "lost-number", work: [`${num(plus, 4)} + ${num(minus, 4)} = ${num(plus + minus, 4)}`] },
        { value: plus, why: "That is the outer circle alone. The inner one works against it.", mistake: "stopped-early", work: [`${q} × ${n} × π × ${R1 / 100}² = ${num(plus, 4)}`] },
      ],
      typed: { unit: "× 10⁻⁹ A·m²", hint: "Two circles, two currents. Work out current times area for each, with its sign." },
      solution: [`Each circle is a current: ${q} × 10⁻⁹ C come by ${n} times a second, so ${num(q * n)} × 10⁻⁹ A.`, `Outside: ${num(q * n)} × π × ${R1 / 100}² = ${num(plus, 4)}, times 10⁻⁹ A·m².`, `Inside: ${num(q * n)} × π × ${R2 / 100}² = ${num(minus, 4)}, and the other way, because the charge is minus.`, `Together ${num(plus, 4)} − ${num(minus, 4)} = ${num(all, 4)}, times 10⁻⁹ A·m².`],
      sense: "No charge in total, and yet a magnet. A neutron does the same trick with the charges inside it.",
      // Think of the ring between the two circles. All charge that has moved outward sweeps it once a turn.
      proof: () => area((x) => q * n * TURN * x, R2 / 100, R1 / 100, 500),
    };
  }
  const [ion, Z] = r.pick([["a hydrogen atom", 1], ["a helium atom that has lost one electron", 2], ["a lithium atom that has lost two electrons", 3], ["a carbon atom that has lost five electrons", 6]] as const), n = r.pick([1, 2, 3, 4, 5, 6]), radius = round((0.529 * n * n) / Z), v = round((2.19 * Z) / n), mu = (1.602e-19 * v * 1e6 * radius * 1e-10) / 2 / 9.27e-24;
  return {
    question: `In Bohr's old picture of ${ion}, the electron runs at ${num(v)} million m/s on a circle of ${num(radius)} × 10⁻¹⁰ m. How strong a magnet is that, counted in Bohr magnetons of 9.27 × 10⁻²⁴ A·m²? Take q = 1.602 × 10⁻¹⁹ C.`,
    right: { value: mu, why: `μ = q v r / 2 = ${num(mu * 9.27)} × 10⁻²⁴ A·m², and that is ${num(mu, 2)} Bohr ${Math.round(mu) === 1 ? "magneton" : "magnetons"}.` },
    wrong: [
      { value: 2 * mu, why: "The ½ is missing. Current times area gives q v / (2π r) × π r² = q v r / 2.", mistake: "lost-number", work: [`q v r = ${num(2 * mu * 9.27)} × 10⁻²⁴`, `${num(2 * mu * 9.27)} / 9.27 = ${num(2 * mu)}`] },
      { value: mu * 9.27, why: "Those are the units of 10⁻²⁴ A·m². The question counts in Bohr magnetons.", mistake: "stopped-early", work: [`q v r / 2 = ${num(mu * 9.27)} × 10⁻²⁴`] },
    ],
    typed: { unit: "Bohr magnetons", hint: "Current is q v / (2π r) and area is π r². What is left of them when you multiply?" },
    solution: ["The electron comes by v / (2π r) times a second, so the current is q v / (2π r).", "Times the area π r² that gives μ = q v r / 2.", `1.602 × ${num(v)} × ${num(radius)} / 2 = ${num(mu * 0.927)}. The powers of ten are −19 + 6 − 10 = −23, so μ = ${num(mu * 9.27)} × 10⁻²⁴ A·m².`, `Divided by 9.27 × 10⁻²⁴ that is ${num(mu, 2)}.`],
    sense: `The angular momentum m v r comes out as ${n} ħ as well. The size and the speed do not matter by themselves, only their product.`,
    proof: () => (ELECTRON * v * 1e6 * radius * 1e-10) / HBAR,
  };
};

/* ---------- 3. Circling around the field ---------- */

/**
 * Follows the arrow J of a spinning magnet in short steps, as the law says: J changes along the twist μ × B, and μ goes with J.
 * `g` belongs to an electron. Gives the turns in one second and the angle to the field at the end. The field points along z.
 */
function follow(g: number, field: number, degrees: number, steps = 2000): { turns: number; angle: number } {
  let x = Math.sin(degrees * RAD), y = 0;
  const z = Math.cos(degrees * RAD), rate = g * EXACT * field, dt = 0.5 / (rate * steps);
  let done = 0;
  for (let i = 0; i < steps; i++) {
    // The twist per unit of J, first here and then in the middle of the step.
    const mx = x - (y * rate * dt) / 2, my = y + (x * rate * dt) / 2, nx = x - my * rate * dt, ny = y + mx * rate * dt;
    done += Math.atan2(x * ny - y * nx, x * nx + y * ny); x = nx; y = ny;
  }
  return { turns: done / TURN / (steps * dt), angle: Math.atan2(Math.hypot(x, y), z) / RAD };
}
/** The same rate from the ladder: the photon that lifts a nucleus over the whole step from fully along to fully against, shared out over the 2j steps. */
const byPhoton = (mu: number, j: number, field: number) => (2 * mu * field) / (2 * j) / PLANCK;

const circling = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    if (r.chance(0.4)) {
      const [place, B] = r.pick([["near the equator", 30], ["in Brazil", 24], ["in Italy", 46], ["in Canada", 56], ["in Siberia", 60], ["in India", 44], ["in Australia", 57], ["in Mexico", 41], ["in Norway", 52]] as const), nucleus = r.pick(["water", "wax", "paraffin oil", "alcohol", "kerosene"]), f = 42.6 * B;
      return either(r, {
        question: `The protons in a bottle of ${nucleus} circle 42.6 million times a second in 1 tesla. How many times a second do they circle ${place}, where the Earth's field is ${B} millionths of a tesla?`,
        right: { value: f, why: `42.6 million × ${B} millionths = 42.6 × ${B} = ${num(f)}. The million and the millionth cancel.` },
        wrong: [
          { value: f * 1e6, why: "The millionths were lost. The Earth's field is far weaker than 1 tesla, so the protons must circle more slowly.", mistake: "lost-number", work: [`42.6 million × ${B} = ${num(f * 1e6)}`] },
          { value: 42.6e6 / B, why: `You divided by ${B}. The field is ${B} millionths of a tesla, so multiply by ${B} and by a millionth.`, mistake: "wrong-power", work: [`42.6 million / ${B} = ${num(42.6e6 / B)}`] },
          { value: f / 1000, why: "Off by a thousand. A million times a millionth is exactly 1.", mistake: "lost-number", work: [`42.6 × ${B} / 1,000 = ${num(f / 1000)}`] },
          { value: 28000 * B, why: "That is the rate for the spin of an electron. A proton is far heavier and circles 658 times more slowly.", mistake: "other-case", work: [`28 billion × ${B} millionths = ${num(28000 * B)}`] },
        ],
        typed: { unit: "turns a second", hint: "The rate goes evenly with the field. What is a million times a millionth?" },
        solution: ["The rate of circling is g (q/2m) B, so it goes evenly with the field.", `In 1 tesla it is 42.6 million. Here the field is ${B} millionths of that.`, `42.6 × ${B} = ${num(f)} turns a second.`],
        sense: "You could hear it. A tone with so many swings a second is a whistle.",
        proof: () => byPhoton(1.4106e-26, 0.5, B * 1e-6),
      });
    }
    const [name, per, mu, j] = r.pick(NUCLEI), B = r.pick([0.2, 0.5, 1.5, 2, 3, 4.7, 7, 9.4, 11.7]), f = per * B, where = r.pick(["in a laboratory magnet of", "in a magnet of", "in a scanner of"]), back = r.chance(0.35), who = `The nuclei of ${name}`;
    if (back) return either(r, {
      question: `${who} circle ${per} million times a second in 1 tesla. In an unknown field they circle ${num(f)} million times a second. How strong is this field?`,
      right: { value: B, why: `The rate goes evenly with the field: ${num(f)} / ${per} = ${num(B)}.` },
      wrong: [
        { value: per / f, why: "Turned over. Faster circling means a stronger field.", mistake: "wrong-power", work: [`${per} / ${num(f)} = ${num(per / f)}`] },
        { value: Math.sqrt(B), why: "The field comes in once, not with its square. So no root is needed.", mistake: "wrong-power", work: [`√(${num(f)} / ${per}) = ${num(Math.sqrt(B))}`] },
        { value: f / 28, why: "You used the 28 of an electron's spin. These are nuclei, and they have a rate of their own.", mistake: "other-case", work: [`${num(f)} / 28 = ${num(f / 28)}`] },
      ],
      typed: { unit: "T", hint: "How many times faster than in 1 tesla do they circle?" },
      solution: [`In 1 tesla they circle ${per} million times a second, and the rate goes evenly with the field.`, `Here it is ${num(f)} / ${per} = ${num(B)} times as much, so the field is ${num(B)} T.`],
      sense: "This is the most exact way there is to measure a magnetic field: you only have to count.",
      proof: () => solve((b) => byPhoton(mu, j, b) - f * 1e6, 0, 100),
    });
    return either(r, {
      question: `${who} circle ${per} million times a second in 1 tesla. How fast do they circle ${where} ${num(B)} tesla?`,
      right: { value: f, why: `The rate goes evenly with the field: ${per} × ${num(B)} = ${num(f)} million a second.` },
      wrong: [
        { value: per / B, why: "Turned over. A stronger field twists harder, and the arrow goes around faster.", mistake: "wrong-power", work: [`${per} / ${num(B)} = ${num(per / B)}`] },
        { value: per * B * B, why: "The field comes in once. The magnet of a nucleus is always there and does not grow with the field.", mistake: "wrong-power", work: [`${per} × ${num(B)}² = ${num(per * B * B)}`] },
        { value: per, why: "That is the rate in 1 tesla. Another field, another rate.", mistake: "stopped-early" },
        { value: 28000 * B, why: "That is the rate for the spin of an electron. Nuclei are thousands of times heavier.", mistake: "other-case", work: [`28,000 × ${num(B)} = ${num(28000 * B)}`] },
      ],
      typed: { unit: "million turns a second", hint: "Twice the field, twice the twist. So how does the rate go with the field?" },
      solution: ["The rate is g (q/2m) B. For one kind of nucleus only the field can change.", `${num(B)} tesla is ${num(B)} times 1 tesla, so ${per} × ${num(B)} = ${num(f)} million turns a second.`],
      sense: "Radio waves swing at such rates, and that is how one talks to nuclei.",
      proof: () => byPhoton(mu, j, B) / 1e6,
    });
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [a, b] = r.pick([[30, 90], [90, 30], [60, 20], [20, 60], [30, 60], [60, 30], [45, 90], [90, 45], [80, 40]] as const), [name, per] = r.pick(NUCLEI), B = r.pick([0.5, 1, 2, 3]), f = per * B, ratio = Math.sin(b * RAD) / Math.sin(a * RAD);
      return {
        question: `The arrow of a ${name} nucleus stands at ${a}° to a field of ${B} tesla and circles ${num(f)} million times a second. Another nucleus of the same kind stands at ${b}°. How often does it circle?`,
        right: { text: `${num(f)} million times a second`, value: f, why: "The twist goes with sin θ, but so does the way that the tip has to go around. The angle drops out." },
        wrong: [
          { text: `${num(f * ratio)} million times a second`, value: f * ratio, why: `You counted the ${ratio > 1 ? "larger" : "smaller"} twist, and that is right as far as it goes. But the circle of the tip has ${ratio > 1 ? "grown" : "shrunk"} by just the same factor.`, mistake: "wrong-power", work: [`sin ${b}° / sin ${a}° = ${num(ratio, 4)}`, `${num(f)} × ${num(ratio, 4)} = ${num(f * ratio)}`] },
          { text: `${num(f / ratio)} million times a second`, value: f / ratio, why: "You counted the longer or shorter way of the tip, but not that the twist changes by the same factor.", mistake: "wrong-power", work: [`${num(f)} / ${num(ratio, 4)} = ${num(f / ratio)}`] },
          { text: "Not at all. It swings over to the field and stays there", value: 0, why: "A spinning magnet is led around the field, not toward it. For that it would have to give away energy.", mistake: "like-a-compass" },
        ],
        solution: ["The twist is μ B sin θ. That is how much J changes in each second, sideways.", "The tip of the arrow runs on a circle of radius J sin θ.", "Turns a second go as twist over radius: μ B sin θ / (J sin θ) = μ B / J. No angle is left.", `So all of them circle equally often, ${num(f)} million times a second.`],
        sense: "This is why a whole crowd of nuclei can circle in step, though each stands at its own angle.",
        proof: () => (f * follow(1, 1, b).turns) / follow(1, 1, a).turns,
      };
    }
    if (kind === 1) {
      const a = r.pick([20, 30, 40, 50, 60, 70, 110, 120, 150]), wait = r.pick(["an hour", "a day", "a week", "a year"]), [who, B] = [r.pick(["atomic magnet", "silver atom", "hydrogen nucleus", "sodium atom"]), r.pick([0.1, 1, 5])];
      return {
        question: `${capital(an(who))} is alone in empty space, in a steady field of ${B} tesla. Its arrow stands at ${a}° to the field. You come back after ${wait}. At what angle does it stand?`,
        right: { text: `At ${a}°, still circling`, value: a, why: "The twist is always sideways, so it leads the arrow around and never closer. And nobody is there to take its energy." },
        wrong: [
          { text: "At 0°, lined up with the field", value: 0, why: "A compass needle does this, because friction takes its energy. This one has nobody to give energy to.", mistake: "like-a-compass" },
          { text: `At ${a}°, but it has come to rest`, value: "rest", why: "The field goes on twisting it, and nothing rubs. As long as the field is there, it circles.", mistake: "runs-down" },
          ...(a > 90 ? [{ text: "At 180°, turned against the field", value: 180, why: "Turning farther away would cost energy, and nobody gives it any.", mistake: "like-a-compass" }] : [{ text: "At 90°, straight across the field", value: 90, why: "That would change its energy, and it is alone. Nothing prefers this angle.", mistake: "like-a-compass" }]),
        ],
        solution: ["The twist of the field stands at a right angle to the arrow and to the field.", "So it moves the tip sideways, on a circle around the direction of the field. The angle stays.", "To get closer it would have to lose energy, for its energy is −μ B cos θ. In empty space there is nothing to take it."],
        sense: "In a solid it is different. There the neighbors shake it, and it can settle.",
        proof: () => Math.round(follow(2, B, a).angle),
      };
    }
    const [atom, g] = r.pick(ATOMS), B = r.pick([0.1, 0.2, 0.5, 1, 2, 3]), f = PER_G * g * B;
    return either(r, {
      question: `A pure orbit of an electron (g = 1) would circle 14 billion times a second in 1 tesla. ${capital(an(atom))} atom has g = ${g}. How fast does it circle in ${B} tesla?`,
      right: { value: f, why: `The rate goes with g and with B: 14 × ${g} × ${B} = ${num(f)} billion a second.` },
      wrong: [
        { value: PER_G * B, why: "The g is missing. This atom is not a pure orbit.", mistake: "other-case", work: [`14 × ${B} = ${num(PER_G * B)}`] },
        { value: (PER_G * B) / g, why: "Turned over. A larger g is a stronger magnet for the same angular momentum, so it is twisted harder and circles faster.", mistake: "wrong-power", work: [`14 × ${B} / ${g} = ${num((PER_G * B) / g)}`] },
        { value: 28 * B, why: "28 is for pure spin, with g = 2. This atom has its own g.", mistake: "other-case", work: [`28 × ${B} = ${num(28 * B)}`] },
        { value: PER_G * g, why: "That is the rate in 1 tesla.", mistake: "stopped-early", work: [`14 × ${g} = ${num(PER_G * g)}`] },
      ],
      typed: { unit: "billion turns a second", hint: "ω = g (q/2m) B. What does g do, and what does B do?" },
      solution: ["The rate is g (q/2m) B.", "For g = 1 and 1 tesla it is 14 billion turns a second.", `With g = ${g} and ${B} tesla it is 14 × ${g} × ${B} = ${num(f)} billion.`],
      sense: "Notice what is not needed: the number j. A longer arrow is twisted harder but is also harder to turn.",
      proof: () => follow(g, B, 60).turns / 1e9,
    });
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const base = r.pick([1980, 2010, 2060, 2130, 2170, 2260]), shift = r.pick([3, 4, 5, 6, 8, 10, 12, 15]) * r.sign(), what = r.pick(["an old iron anchor under the sand", "a buried steel drum", "an iron cannon on the sea floor", "a sunken engine", "an iron chest in a field"]), dB = shift / 0.0426;
    return {
      question: `Far from any iron, the protons in a bottle circle ${num(base)} times a second. Above ${what} they circle ${num(base + shift)} times a second. In 1 tesla it would be 42.6 million times. By how many billionths of a tesla has the iron changed the field? Give a plus for stronger.`,
      right: { value: dB, why: `The rate has changed by ${num(shift)} a second. Divided by 42.6 million per tesla that is ${num(dB)} billionths of a tesla.` },
      wrong: [
        { value: ((base + shift) / 42.6) * 1000, why: "That is the whole field at this place. The question is how much the iron has changed it.", mistake: "stopped-early", work: [`${num(base + shift)} / (42.6 × 10⁶) = ${num((base + shift) / 42.6e6)} T`] },
        { value: shift * 42.6, why: "You multiplied. From the rate back to the field you must divide.", mistake: "wrong-power", work: [`${num(shift)} × 42.6 = ${num(shift * 42.6)}`] },
        { value: shift / 42.6, why: "Those are millionths of a tesla. In billionths the number is a thousand times larger.", mistake: "lost-number", work: [`${num(shift)} / 42.6 = ${num(shift / 42.6)} millionths`] },
        { value: shift / 28, why: "28 billion a second is the rate for an electron's spin. The bottle shows you protons.", mistake: "other-case", work: [`${num(shift)} / 28 = ${num(shift / 28)}`] },
      ],
      typed: { unit: "billionths of a tesla", hint: "Only the change of the rate matters. How much field belongs to one turn a second?" },
      solution: [`The rate has changed by ${num(base + shift)} − ${num(base)} = ${num(shift)} turns a second.`, "It goes evenly with the field, so the change of the rate belongs to the change of the field.", `${num(shift)} / (42.6 × 10⁶) = ${num(dB * 1e-9)} T, which is ${num(dB)} billionths.`],
      sense: `The whole field is about ${num(base / 0.0426, 2)} billionths, so this is ${num(Math.abs(shift / base) * 100, 2)} percent of it. The bottle notices it all the same.`,
      proof: () => solve((d) => byPhoton(1.4106e-26, 0.5, base / 42.6e6 + d * 1e-9) - byPhoton(1.4106e-26, 0.5, base / 42.6e6) - shift, -2000, 2000),
    };
  }
  if (kind === 1) {
    const B = r.pick([1, 1.5, 3, 7]), ppm = r.pick([1, 2, 5, 10, 20, 50]), df = 42.6 * B * ppm, t = 1000 / (2 * df), what = r.pick(["Two groups of protons in a sample", "The protons in two corners of a bottle of water", "Protons in two parts of a large molecule"]);
    return {
      question: `${what} start to circle side by side. One group is in exactly ${num(B)} tesla, the other in a field that is ${ppm === 1 ? "one millionth" : `${ppm} millionths`} stronger. Protons circle 42.6 million times a second in 1 tesla. After how many milliseconds do the two groups point in opposite directions for the first time?`,
      right: { value: t, why: `The rates differ by 42.6 × ${num(B)} × ${ppm} = ${num(df)} turns a second. Half a turn of difference takes 1 / (2 × ${num(df)}) s = ${num(t)} ms.` },
      wrong: [
        { value: 2 * t, why: "By then one group is a whole turn ahead, and they point the same way again. Opposite means half a turn.", mistake: "lost-number", work: [`1 / ${num(df)} s = ${num(2 * t)} ms`] },
        { value: 1000 / (2 * 42.6e6 * B), why: "That is half a turn of one group alone. The other one turns nearly as fast, so you need the difference of the two rates.", mistake: "stopped-early", work: [`42.6 × 10⁶ × ${num(B)} = ${num(42.6e6 * B)} turns a second`, `½ / ${under(42.6e6 * B)} s = ${num(1000 / (2 * 42.6e6 * B))} ms`] },
        { value: t / PI, why: "A 2π too many. The 42.6 million counts whole turns, not radians.", mistake: "lost-number", work: [`${num(2 * t)} / (2π) = ${num(t / PI)}`] },
      ],
      typed: { unit: "ms", hint: "By how many turns a second do the two rates differ? When does that make half a turn?" },
      solution: [`In ${num(B)} tesla protons circle 42.6 × 10⁶ × ${num(B)} = ${num(42.6e6 * B)} times a second.`, `The rate goes with the field, so ${ppm === 1 ? "one millionth" : `${ppm} millionths`} more field means ${num(df)} turns a second more.`, "They point opposite when one is half a turn ahead.", `½ / ${num(df)} = ${num(t / 1000)} s, or ${num(t)} ms.`],
      sense: "So a crowd of protons gets out of step soon, unless the field is extremely even. That is why such magnets are hard to build.",
      proof: () => { const one = byPhoton(1.4106e-26, 0.5, B), other = byPhoton(1.4106e-26, 0.5, B * (1 + ppm * 1e-6)); return solve((ms) => (other - one) * (ms / 1000) - 0.5, 0, 1000); },
    };
  }
  if (kind === 2) {
    const B = r.pick([0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2]), life = r.pick([1, 2, 3]), n = 135.5 * B * 2.2 * life;
    return {
      question: `A muon is a heavy, short-lived relative of the electron. On average it lives 2.2 millionths of a second. Its spin circles 135.5 million times a second in 1 tesla. How many turns does it make in a field of ${B} tesla, if it lives ${life === 1 ? "just the average time" : `${life} times as long as the average`}?`,
      right: { value: n, why: `The rate is 135.5 × ${B} = ${num(135.5 * B)} turns in a millionth of a second, and ${num(135.5 * B)} × ${num(2.2 * life)} = ${num(n)}.` },
      wrong: [
        { value: 135.5 * 2.2 * life, why: `That is for 1 tesla. In ${B} tesla the twist is weaker, and the circling slower.`, mistake: "stopped-early", work: [`135.5 × ${num(2.2 * life)} = ${num(135.5 * 2.2 * life)}`] },
        { value: n * TURN, why: "Those are radians. The 135.5 million counts turns already, so no 2π is needed.", mistake: "lost-number", work: [`${num(n)} × 2π = ${num(n * TURN)}`] },
        { value: 28000 * B * 2.2 * life, why: "28 billion is the rate of an electron. The muon has the same charge but 207 times the mass.", mistake: "other-case", work: [`28,000 × ${B} × ${num(2.2 * life)} = ${num(28000 * B * 2.2 * life)}`] },
        { value: (135.5 * 2.2 * life) / B, why: "The field belongs above the line. A stronger field makes it circle faster.", mistake: "wrong-power", work: [`135.5 × ${num(2.2 * life)} / ${B} = ${num((135.5 * 2.2 * life) / B)}`] },
      ],
      typed: { unit: "turns", hint: "First the rate in this field. Then rate times time. Do not lose the millions and the millionths: they cancel." },
      solution: [`In ${B} tesla the rate is 135.5 million × ${B} = ${num(135.5 * B)} million turns a second.`, `It lives ${life === 1 ? "" : `${life} × 2.2 = `}${num(2.2 * life)} millionths of a second.`, `A million times a millionth is 1, so ${num(135.5 * B)} × ${num(2.2 * life)} = ${num(n)} turns.`],
      sense: "When the muon ends, it throws an electron out, mostly along its spin. So a counter beside it sees the turning, and with that the field inside a material.",
      // Its mass is 206.77 electron masses and its g is 2.0023, so follow the arrow itself.
      proof: () => follow(2.0023 / 206.768, B, 90).turns * 2.2e-6 * life,
    };
  }
  const a = r.pick([20, 30, 45, 60, 90]), [atom, g, j] = r.pick(ATOMS.filter((q) => q[2] >= 1.5)), B = r.pick([0.5, 1, 2, 3, 5]), twist = g * j * 9.27 * B * Math.sin(a * RAD), J = j * 1.055, w = twist / (J * Math.sin(a * RAD));
  return {
    question: `Treat ${an(atom)} atom as a little top. Its magnet has ${num(g * j * 9.27)} × 10⁻²⁴ A·m², and its angular momentum along the same line is ${num(J)} × 10⁻³⁴ J·s. It leans at ${a}° to a field of ${B} tesla. By how many billion radians does its arrow go around in one second?`,
    right: { value: w * 10, why: `ω = μ B / J = ${num(g * j * 9.27)} × 10⁻²⁴ × ${B} / (${num(J)} × 10⁻³⁴) = ${num(w * 1e10)} rad/s. The angle drops out.` },
    wrong: [
      ...(a === 90 ? [] : [{ value: w * 10 * Math.sin(a * RAD), why: "You counted the angle in the twist but not in the way of the tip. The tip runs on a smaller circle too.", mistake: "wrong-power", work: [`μ B sin ${a}° / J = ${num(w * 1e10 * Math.sin(a * RAD))}`] }]),
      { value: (w * 10) / TURN, why: "Those are whole turns. The question asks for radians, and each turn has 2π of them.", mistake: "lost-number", work: [`${num(w * 10)} / (2π) = ${num((w * 10) / TURN)}`] },
      { value: w, why: "One power of ten was lost: 10⁻²⁴ / 10⁻³⁴ is 10¹⁰, and a billion is only 10⁹.", mistake: "lost-number", work: [`${num(g * j * 9.27)} × ${B} / ${num(J)} = ${num(w)}`] },
      { value: 0, why: "It does not swing into line and rest there. A spinning magnet goes around the field.", mistake: "like-a-compass" },
    ],
    typed: { unit: "billion rad/s", hint: "In each second the twist μ B sin θ moves the tip sideways. How large is the circle on which the tip runs?" },
    solution: [`The twist is μ B sin θ, and that much J changes in each second, always sideways.`, `The tip runs on a circle of radius J sin θ. So in each second it goes around by μ B sin θ / (J sin θ) = μ B / J radians.`, `${num(g * j * 9.27)} × 10⁻²⁴ × ${B} = ${num(g * j * 9.27 * B)} × 10⁻²⁴ N·m.`, `Divided by ${num(J)} × 10⁻³⁴ J·s that is ${num(w * 1e10)} rad/s, or ${num(w * 10)} billion.`],
    sense: `In turns that is ${num((w * 10) / TURN)} billion a second. ${a === 90 ? "At any other angle it would be the same." : `It would be the same at 90°, or at any other angle.`}`,
    proof: () => (follow(g, B, a).turns * TURN) / 1e9,
  };
};

/* ---------- 4. The push in every atom ---------- */

/** What one electron on a circle gains, found by raising the field in small steps: the circling electric field pushes it along, and the twist adds up. Gives J in J·s. */
function gained(radius: number, field: number, steps = 500): number {
  let J = 0;
  const second = 1 / steps;
  for (let i = 0; i < steps; i++) {
    const before = (field * i) / steps, after = (field * (i + 1)) / steps, around = (PI * radius * radius * (after - before)) / second;
    J += e * (around / (TURN * radius)) * radius * second;
  }
  return J;
}
/** The average squared distance from an axis, for points spread evenly over a ball's skin of radius 1. */
const offAxis = (steps = 400) => { let sum = 0, all = 0; for (let i = 0; i < steps; i++) { const a = (PI * (i + 0.5)) / steps, ring = Math.sin(a); sum += ring * Math.sin(a) ** 2; all += ring; } return sum / all; };
/** q²/4m and q²/6m of an electron. The first belongs to a flat circle across the field, the second to a ball. */
const FLAT = 7.04e-9, ROUND = 4.7e-9;
/** Noble gases and helium: electrons, and the measured moment of one atom in 1 tesla, in units of 10⁻²⁹ A·m². */
const GASES = [["helium", 2, 3.12], ["neon", 10, 11.2], ["argon", 18, 32], ["krypton", 36, 47.8], ["xenon", 54, 72.9]] as const;

const against = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const a = r.pick([1, 2, 3, 0.5]), b = r.pick([1, 2, 3, 4, 5, 0.5]), what = a * a * b;
      if ((a === 1 && b === 1) || Math.abs(what - 1) < 0.06) return null;
      const far = a === 1 ? "at the same distance from the nucleus" : a === 0.5 ? "only half as far from the nucleus" : a === 2 ? "twice as far from the nucleus" : "3 times as far from the nucleus", field = b === 1 ? "in the same field" : b === 0.5 ? "in a field half as strong" : b === 2 ? "in a field twice as strong" : `in a field ${b} times as strong`;
      const hot = r.pick(["", " The second atom is also warmer, 300 K instead of 150 K."]);
      return {
        question: `Switching on a field gives an electron in an atom a little extra magnetism. A second electron circles ${far}, ${field}.${hot} How many times as large is its extra magnetism?`,
        right: { value: what, why: `The extra part goes with r² B: ${num(a)}² × ${num(b)} = ${num(what)}.${hot ? " Heat has no part in it." : ""}` },
        wrong: [
          { value: a * b, why: "The distance comes in with its square: once for the stronger electric field out there, once for the longer arm.", mistake: "wrong-power", work: [`${num(a)} × ${num(b)} = ${num(a * b)}`] },
          { value: a * a * b * b, why: "The field comes in once. It makes the extra motion, and that is all.", mistake: "wrong-power", work: [`(${num(a)} × ${num(b)})² = ${num((a * b) ** 2)}`] },
          ...(hot ? [{ value: what / 2, why: "Heat does not weaken this magnetism. It would weaken the lining up of ready-made magnets.", mistake: "one-effect", work: [`${num(a)}² × ${num(b)} × 150 / 300 = ${num(what / 2)}`] }] : []),
          { value: b / (a * a), why: "Farther out is more here, not less. On a larger circle the push along the circle is stronger.", mistake: "wrong-power", work: [`${num(b)} / ${num(a)}² = ${num(b / (a * a))}`] },
        ],
        typed: { unit: "times", hint: "The rule is q² r² B / 4m. Which of these letters have changed?" },
        solution: ["The extra magnetism is q² r² B / 4m. Only r and B can differ between two electrons.", `The distance gives a factor of ${num(a)}² = ${num(a * a)}, and the field a factor of ${num(b)}.`, `Together ${num(a * a)} × ${num(b)} = ${num(what)}.${hot ? " There is no temperature in the rule, so the heat changes nothing." : ""}`],
        sense: "The electrons far out count most. So a large atom is pushed away harder than a small one.",
        proof: () => gained(a * 1e-10, b) / gained(1e-10, 1),
      };
    }
    const radius = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), B = r.pick([0.5, 1, 2, 3, 5, 10]), J = (1.602 * radius * radius * B) / 2;
    if (kind === 1) return either(r, {
      question: `An electron circles ${num(radius)} × 10⁻¹⁰ m from the nucleus. A field across its circle grows from zero to ${num(B)} tesla. The extra angular momentum is q r² B / 2, with q = 1.602 × 10⁻¹⁹ C. How large is it?`,
      right: { value: J * 10, why: `1.602 × ${num(radius)}² × ${num(B)} / 2 = ${num(J)}, and the powers of ten are −19 − 20 = −39.` },
      wrong: [
        { value: 20 * J, why: "The ½ was left out. It comes from area over circumference, π r² / (2π r) = r / 2.", mistake: "lost-number", work: [`1.602 × ${num(radius)}² × ${num(B)} = ${num(2 * J)}, times 10⁻³⁹`] },
        { value: (J * 10) / radius, why: "The distance has to be squared.", mistake: "wrong-power", work: [`1.602 × ${num(radius)} × ${num(B)} / 2 = ${num(J / radius)}, times 10⁻³⁹`] },
        ...(B === 1 ? [] : [{ value: (J * 10) / B, why: `That is for 1 tesla. Here the field grows to ${num(B)} tesla.`, mistake: "stopped-early", work: [`1.602 × ${num(radius)}² / 2 = ${num(J / B)}, times 10⁻³⁹`] }]),
        { value: J * 1e11, why: "The 10⁻¹⁰ of the distance has to be squared as well, and that makes 10⁻²⁰.", mistake: "lost-number", work: [`−19 − 10 = −29, so ${num(J)} × 10⁻²⁹`] },
      ],
      typed: { unit: "J·s", hint: "Square the distance, with its power of ten. Then digits and powers in two lines." },
      solution: ["While the field grows, an electric field runs in circles around it and pushes the electron along its path.", `The twist adds up to q r² B / 2, however quickly the field was switched on.`, `Digits: 1.602 × ${num(radius * radius)} × ${num(B)} / 2 = ${num(J)}. Powers of ten: −19 − 20 = −39.`, `So ${num(J * 10)} × 10⁻⁴⁰ J·s.`],
      sense: `Compare it with one unit ħ, 1.055 × 10⁻³⁴. It is only ${num((J * 1e-39) / 1.055e-34 * 1e6)} millionths of that.`,
      proof: () => gained(radius * 1e-10, B) * 1e40,
    }, -40);
    const t1 = r.pick([1, 2, 5, 10]), t2 = t1 * r.pick([2, 5, 10, 20, 60]), g1 = r.pick([1.2, 2, 2.4, 3.2, 4, 5, 6, 8]), k = r.pick([1, 1, 2, 3]);
    return {
      question: `A field is raised evenly from zero to ${num(B)} tesla in ${t1 === 1 ? "one second" : `${t1} seconds`}. An electron in an atom gains ${g1} × 10⁻⁴⁰ J·s of angular momentum. Now the same is done slowly, in ${t2} seconds, up to ${num(k * B)} tesla. How much does it gain this time, in units of 10⁻⁴⁰ J·s?`,
      right: { value: k * g1, why: `A slower change gives a weaker push for a longer time, and the two cancel. Only the final field counts: ${k === 1 ? "the same as before" : `${k} times as much`}.` },
      wrong: [
        { value: (k * g1 * t1) / t2, why: "The push is weaker when the field grows slowly, that is true. But it also works for a longer time.", mistake: "stopped-early", work: [`${num(k * g1)} × ${t1} / ${t2} = ${num((k * g1 * t1) / t2)}`] },
        { value: (k * g1 * t2) / t1, why: "It works for a longer time, that is true. But the push is weaker by the same factor.", mistake: "stopped-early", work: [`${num(k * g1)} × ${t2} / ${t1} = ${num((k * g1 * t2) / t1)}`] },
        { value: 0, why: "A gain in an atom does not fade while you are slowly raising the field. Nothing rubs in there.", mistake: "runs-down" },
      ],
      typed: { unit: "× 10⁻⁴⁰ J·s", hint: "How strong is the push along the circle, and for how long does it act?" },
      solution: ["The electric field around the circle goes with how fast the magnetic field grows.", `${num(t2 / t1)} times slower means a push ${num(t2 / t1)} times weaker for the same change, and it lasts ${num(t2 / t1)} times longer.`, `So the twist times the time depends only on the field at the end. ${k === 1 ? "That is the same" : `That is ${k} times as strong`}, so the gain is ${num(k * g1)}.`],
      sense: "In the rule q r² B / 2 there is no time at all.",
      proof: () => { let sum = 0; const n = 1000, unit = g1 / B; for (let i = 0; i < n; i++) sum += unit * ((k * B) / t2) * (t2 / n); return sum; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 1), B = r.pick([1, 2, 3, 5, 8, 10]);
    if (kind === 0) {
      const radius = r.pick([0.5, 0.6, 0.7, 0.8, 1, 1.2, 1.5]), size = FLAT * radius * radius * 1e-20 * B * 1e29, flat = r.chance(0.5), ball = ROUND * radius * radius * 1e-20 * B * 1e29, value = flat ? size : ball, c = flat ? "7.04" : "4.70";
      return either(r, {
        question: flat
          ? `An electron runs around the nucleus on a flat circle of radius ${num(radius)} × 10⁻¹⁰ m, straight across a field of ${B} tesla. For an electron q²/4m is 7.04 × 10⁻⁹. What extra moment has the field given it? Count along the field as plus.`
          : `An electron is spread over a ball. The average of r², its squared distance from the nucleus, is (${num(radius)} × 10⁻¹⁰ m)². For an electron q²/6m is 4.70 × 10⁻⁹. What extra moment does a field of ${B} tesla give it? Count along the field as plus.`,
        right: { value: -value, why: `${c} × ${num(radius)}² × ${B} = ${num(value)}, with −9 − 20 = −29 as the power of ten. The minus says that it points against the field.` },
        wrong: [
          { value, why: "The size is right. But induction always works against the change that makes it, so the new magnet points against the field.", mistake: "lost-number", work: [`+${num(value)} × 10⁻²⁹`] },
          { value: -value / radius, why: "The distance has to be squared: r² B.", mistake: "wrong-power", work: [`${c} × ${num(radius)} × ${B} = ${num(value / radius)}`] },
          { value: flat ? -ball : -size, why: flat ? "You used the sixth. That is for an electron spread over a ball. This one runs flat across the field, and there it is a quarter." : "You used the quarter of a flat circle. In a ball only two of the three directions lie across the field, which makes it a sixth.", mistake: "lost-number", work: [`${flat ? "4.70" : "7.04"} × ${num(radius)}² × ${B} = ${num(flat ? ball : size)}`] },
        ],
        typed: { unit: "A·m²", hint: "Square the distance with its power of ten. And which way does induction always push?" },
        solution: [`The size is ${flat ? "q² r² B / 4m" : "q² ⟨r²⟩ B / 6m"}.`, `Digits: ${c} × ${num(radius * radius)} × ${B} = ${num(value)}. Powers of ten: −9 − 20 = −29.`, "The sign: the extra motion fights the change of the field. So its magnet points against the field, and that is minus."],
        sense: `One Bohr magneton is 9.27 × 10⁻²⁴, so this is ${num((value * 1e-29) / 9.27e-24 * 1e6)} millionths of one. No wonder that nobody notices it.`,
        proof: () => -EXACT * gained(radius * 1e-10, B) * (flat ? 1 : offAxis()) * 1e29,
      }, -29);
    }
    const own = r.pick([9.27, 18.54, 27.81]), radius = r.pick([0.5, 0.8, 1, 1.5]), extra = FLAT * radius * radius * 1e-20 * B * 1e29, pairs = r.pick([1, 2, 3, 4]), all = 2 * pairs * extra;
    return either(r, {
      question: `In an atom ${pairs === 1 ? "a pair of electrons circles" : `${pairs} pairs of electrons circle`} in opposite directions. Each electron has a moment of ${num(own)} × 10⁻²⁴ A·m², one of each pair up and the other down. A field pointing up is switched on, and the size of the extra moment of each electron is ${num(extra)} × 10⁻²⁹. What is the total moment of the atom now? Up is plus.`,
      right: { value: -all, why: `Their own moments cancel. The extra pieces all point against the field: ${2 * pairs} × ${num(extra)} = ${num(all)}, downward.` },
      wrong: [
        { value: 0, why: "Their own moments cancel, but the extra pieces do not. One electron got faster and the other slower, and both changes point the same way.", mistake: "opposites-cancel", work: [`+${num(extra)} − ${num(extra)} = 0`] },
        { value: all, why: "The pieces do add up, but they point against the field, because induction fights the change.", mistake: "lost-number", work: [`${2 * pairs} × ${num(extra)} = ${num(all)}`] },
        { value: -extra, why: `That is one electron. The atom has ${2 * pairs} of them.`, mistake: "lost-number", work: [`One electron: −${num(extra)}`] },
      ],
      typed: { unit: "A·m²", hint: "Take the two kinds of moment one after the other: first the electrons' own, then the extra pieces with their signs." },
      solution: ["Before the field came, each pair cancelled: one up, one down.", "The extra piece is −q² r² B / 4m. It has the charge squared, and nothing in it says which way the electron was going.", `So every electron adds −${num(extra)} × 10⁻²⁹. For ${2 * pairs} electrons that is −${num(all)} × 10⁻²⁹ A·m².`],
      sense: "This is why every atom is pushed away, also one that had no magnetism before.",
      // One electron gains speed along its way, the other loses it. The difference of the two moments is what shows.
      proof: () => { const J0 = own / EXACT / 1e24, change = extra / EXACT / 1e29; let sum = 0; for (let i = 0; i < pairs; i++) sum += -EXACT * ((-J0 + change) + (J0 + change)); return sum * 1e29; },
    }, -29);
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [gas, n, m1] = r.pick(GASES), B = r.pick([1, 2, 3, 5, 8, 10, 14]), all = round(m1 * B), square = (all * 1e-29) / (n * ROUND * B), radius = Math.sqrt(square) * 1e10;
    return {
      question: `How large is an atom? In ${B} tesla one ${gas} atom is measured to get an extra moment of ${num(all)} × 10⁻²⁹ A·m² against the field. It has ${n} electrons, and for each of them the size is (q²/6m) ⟨r²⟩ B, with q²/6m = 4.70 × 10⁻⁹. How far from the nucleus are the electrons, as the root of ⟨r²⟩, in units of 10⁻¹⁰ m?`,
      right: { value: radius, why: `Each electron has ${num(all / n)} × 10⁻²⁹. Divided by 4.70 × 10⁻⁹ × ${B} that gives ⟨r²⟩ = ${num(square)} m², and the root is ${num(radius)} × 10⁻¹⁰ m.` },
      wrong: [
        { value: radius * Math.sqrt(n), why: `The ${n} electrons share this moment. You gave it all to one.`, mistake: "lost-number", work: [`${num(all)} × 10⁻²⁹ / (4.70 × 10⁻⁹ × ${B}) = ${num(square * n)}`, `The root is ${num(radius * Math.sqrt(n))} × 10⁻¹⁰`] },
        { value: square * 1e20, why: "That is ⟨r²⟩ itself, in units of 10⁻²⁰ m². The root is still missing.", mistake: "stopped-early", work: [`⟨r²⟩ = ${num(square * 1e20)} × 10⁻²⁰`] },
        { value: radius * Math.sqrt(B), why: `The measurement was made in ${B} tesla, so B has to be divided out.`, mistake: "stopped-early", work: [`Without B: ⟨r²⟩ = ${num(square * B * 1e20)} × 10⁻²⁰`, `The root is ${num(radius * Math.sqrt(B))}`] },
      ],
      typed: { unit: "× 10⁻¹⁰ m", hint: "First find the share of one electron. Then solve for ⟨r²⟩, and take the root at the end." },
      solution: [`One electron has ${num(all)} × 10⁻²⁹ / ${n} = ${num(all / n, 4)} × 10⁻²⁹ A·m².`, `So ⟨r²⟩ = ${num(all / n, 4)} × 10⁻²⁹ / (4.70 × 10⁻⁹ × ${B}) = ${num(square)} m².`, `The root is ${num(Math.sqrt(square))} m, that is ${num(radius)} × 10⁻¹⁰ m.`],
      sense: "Just the size of an atom. A magnet and a sensitive balance have measured something no eye can see.",
      proof: () => solve((x) => n * EXACT * gained(x * 1e-10, B) * offAxis() * 1e29 - all, 0.05, 5),
    };
  }
  if (kind === 1) {
    const thing = r.pick(FLOATERS), B = r.pick([10, 12, 14, 15, 16, 18, 20]), radius = 0.68, mu = 10 * ROUND * radius * radius * 1e-20 * B, weight = 2.99e-26 * 9.8, need = weight / mu;
    return {
      question: `What does it take to float ${an(thing)}? Look at one water molecule in it. It has 10 electrons at about ${radius} × 10⁻¹⁰ m from the middle, so each gets (4.70 × 10⁻⁹) ⟨r²⟩ B against the field. The molecule has 2.99 × 10⁻²⁶ kg. The push on it is its moment times how quickly the field fades with height. In a field of ${B} tesla, by how many tesla per meter must the field fade?`,
      right: { value: need, why: `The molecule's moment is ${num(mu)} A·m², and its weight ${num(weight)} N. The one divided into the other gives ${num(need)} T/m.` },
      wrong: [
        { value: need * 10, why: "You counted one electron. The molecule has 10, and all of them push the same way.", mistake: "lost-number", work: [`${num(mu / 10)} A·m² for one electron`, `${num(weight)} / ${under(mu / 10)} = ${num(need * 10)}`] },
        { value: need * B, why: `That is with the moment in 1 tesla. In ${B} tesla the field makes a moment ${B} times as large.`, mistake: "stopped-early", work: [`Moment in 1 tesla: ${num(mu / B)}`, `${num(weight)} / ${under(mu / B)} = ${num(need * B)}`] },
        { value: need / 9.8, why: "You used the kilograms as if they were the weight. The pull of gravity is 9.8 newtons for each kilogram.", mistake: "stopped-early", work: [`2.99 × 10⁻²⁶ / ${under(mu)} = ${num(need / 9.8)}`] },
      ],
      typed: { unit: "T/m", hint: "The push upward must equal the weight of the molecule. First find its moment in this field." },
      solution: [`One electron: 4.70 × 10⁻⁹ × (${radius} × 10⁻¹⁰)² × ${B} = ${num(mu / 10)} A·m². Ten of them have ${num(mu)}.`, `The weight of the molecule is 2.99 × 10⁻²⁶ × 9.8 = ${num(weight)} N.`, "The push is moment times how quickly the field fades. It has to equal the weight.", `So the field must fade by ${num(weight)} / ${under(mu)} = ${num(need)} tesla per meter.`],
      sense: `That is ${num(need / 100, 2)} tesla on each centimeter. A few magnets in the world can do it, and every molecule in the ${thing} is carried by itself, so nothing hurts.`,
      proof: () => solve((s) => s * 10 * EXACT * gained(radius * 1e-10, B) * offAxis() - weight, 1, 5000),
    };
  }
  const [ring, n, radius] = r.pick([["Benzene", 6, 1.39], ["A larger ring molecule", 10, 2.2], ["A larger ring molecule", 14, 3.1], ["A large ring molecule", 18, 4]] as const), B = r.pick([1, 2, 5, 7, 10, 14, 20]), value = n * FLAT * radius * radius * 1e-20 * B * 1e28;
  return {
    question: `${ring} has ${n} electrons that can run all the way around its flat ring, which has a radius of ${radius} × 10⁻¹⁰ m. Its field-made magnetism is unusually strong across the ring. How large is the extra moment of these electrons in ${B} tesla straight across the ring, in units of 10⁻²⁸ A·m²? For an electron q²/4m = 7.04 × 10⁻⁹.`,
    right: { value, why: `Each electron has 7.04 × 10⁻⁹ × (${radius} × 10⁻¹⁰)² × ${B} = ${num(value / n / 1e28)} A·m², and ${n} of them ${num(value)} × 10⁻²⁸.` },
    wrong: [
      { value: value / n, why: `That is one electron. All ${n} run around the ring.`, mistake: "lost-number", work: [`7.04 × ${num(radius * radius)} × ${B} = ${num((value / n) * 10)}, times 10⁻²⁹`] },
      { value: (value * ROUND) / FLAT, why: "You used the sixth, which is for a ball. These electrons run flat across the field, so all of r² counts.", mistake: "lost-number", work: [`${n} × 4.70 × ${num(radius * radius)} × ${B} = ${num(((value * ROUND) / FLAT) * 10)}, times 10⁻²⁹`] },
      { value: value / radius, why: "The radius has to be squared.", mistake: "wrong-power", work: [`${n} × 7.04 × ${radius} × ${B} = ${num((value / radius) * 10)}, times 10⁻²⁹`] },
      { value: 0, why: "Half of them run each way, so their own magnets cancel. The extra pieces all point against the field.", mistake: "opposites-cancel" },
    ],
    typed: { unit: "× 10⁻²⁸ A·m²", hint: "A flat ring across the field: a quarter, not a sixth. Do not forget how many electrons there are." },
    solution: ["The electrons run around the whole ring, so r is the radius of the ring, and the circle is flat: use q² r² B / 4m.", `One electron: 7.04 × 10⁻⁹ × ${num(radius * radius)} × 10⁻²⁰ × ${B} = ${num(value / n / 1e28)} A·m².`, `All ${n}: ${num(value / 1e28)} A·m², against the field.`],
    sense: `If each electron stayed near one atom, 0.7 × 10⁻¹⁰ m out, it would be about ${num((radius * radius) / (0.49 * 2 / 3), 2)} times weaker. Chemists find ring molecules by this.`,
    proof: () => n * EXACT * gained(radius * 1e-10, B) * 1e28,
  };
};

/* ---------- 5. Seen from a carousel ---------- */

/**
 * How much more often an electron comes around when a field is switched on, found by balancing forces on a circle that keeps its size:
 * m v² / r is the pull of the nucleus, and the field adds q v B. Gives turns a second.
 */
const faster = (field: number, radius = 1e-10, v0 = 2e6, mass = ELECTRON) => solve((dv) => (2 * v0 * dv + dv * dv) / radius - (e * (v0 + dv) * field) / mass, 0, v0) / (TURN * radius);
/** Lines of atoms whose spins cancel, so that only the orbits count: color, and length in billionths of a meter. */
const LINES = [["red", "cadmium", 643.8], ["red", "helium", 667.8], ["red", "zinc", 636.2], ["violet", "calcium", 422.7], ["blue", "strontium", 460.7], ["green", "barium", 553.5], ["green", "helium", 501.6]] as const;
/** Lines that are used to measure the field on the Sun: length, and how strongly they answer. */
const SUN = [[525, 3], [630.3, 2.5], [617.3, 2.5]] as const;

const carousel = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 1), B = r.pick([0.1, 0.2, 0.3, 0.5, 1.5, 2, 3, 4, 5, 7, 10]);
    if (kind === 0) return either(r, {
      question: `${r.pick(["A helium atom", "A neon atom", "A water molecule", "A big atom with many electrons", "An argon atom"])} sits in a weak field of 1 tesla. Seen from the ground, all its electrons are carried around together, 14 billion turns a second. How fast do you have to turn your carousel in ${B} tesla to see the atom as if there were no field?`,
      right: { value: 14 * B, why: `The rate is q B / 2m. It goes evenly with the field: 14 × ${B} = ${num(14 * B)} billion turns a second.` },
      wrong: [
        { value: 14 / B, why: "Turned over. A stronger field gives a stronger sideways force, so the carousel must turn faster to undo it.", mistake: "wrong-power", work: [`14 / ${B} = ${num(14 / B)}`] },
        { value: 28 * B, why: "28 is for the spin of an electron. Orbits are carried around half as fast.", mistake: "other-case", work: [`28 × ${B} = ${num(28 * B)}`] },
        { value: 14 * B * B, why: "The magnetic force goes with the field itself, not with its square.", mistake: "wrong-power", work: [`14 × ${B}² = ${num(14 * B * B)}`] },
      ],
      typed: { unit: "billion turns a second", hint: "The sideways force of the carousel, 2 m v ω, must be as large as q v B. How does ω go with B?" },
      solution: ["The carousel's sideways force is 2 m v ω, and the field's is q v B. They cancel when ω = q B / 2m.", "So the rate goes evenly with the field. How many electrons there are, and how they push each other, does not matter.", `${B} tesla is ${B} times 1 tesla: 14 × ${B} = ${num(14 * B)} billion turns a second.`],
      sense: "That sounds fast, but an electron in an atom goes around its nucleus many thousands of times while you turn once.",
      proof: () => faster(B) / 1e9,
    });
    const f = r.pick([0.7, 1.4, 2.8, 4.2, 7, 21, 28, 35, 42, 70, 84, 98]);
    return either(r, {
      question: `In 1 tesla the electron cloud of an atom with cancelled spins turns as a whole 14 billion times a second. In what field does it turn ${num(f)} billion times a second?`,
      right: { value: f / 14, why: `The rate goes evenly with the field: ${num(f)} / 14 = ${num(f / 14)} T.` },
      wrong: [
        { value: f / 28, why: "28 belongs to spin. The cloud is carried around half as fast.", mistake: "other-case", work: [`${num(f)} / 28 = ${num(f / 28)}`] },
        { value: 14 / f, why: "Turned over. Faster turning means a stronger field.", mistake: "wrong-power", work: [`14 / ${num(f)} = ${num(14 / f)}`] },
        { value: f * 14, why: "You multiplied. Ask how many times 14 goes into the rate.", mistake: "wrong-power", work: [`${num(f)} × 14 = ${num(f * 14)}`] },
      ],
      typed: { unit: "T", hint: "How many times faster than in 1 tesla?" },
      solution: ["The turning of the whole cloud goes evenly with the field.", `${num(f)} / 14 = ${num(f / 14)}, so the field is ${num(f / 14)} T.`],
      sense: "The strongest steady fields in laboratories are around 45 tesla.",
      proof: () => solve((b) => faster(b) / 1e9 - f, 0, 100),
    });
  }
  if (level === 2) {
    const kind = r.int(0, 3), B = r.pick([0.5, 1, 1.5, 2, 3, 5, 10]);
    if (kind === 0) return either(r, {
      question: `In an atom two electrons circle in opposite directions, each at the same rate. A field of ${B} tesla is switched on across their circles. In 1 tesla an atom turns as a whole 14 billion times a second. By how much do the rates of the two electrons now differ?`,
      right: { value: 28 * B, why: `One gains ${num(14 * B)} billion turns a second and the other loses as much. The difference is twice that.` },
      wrong: [
        { value: 14 * B, why: "That is how much each of them has changed. One got faster and the other slower, so they are twice that apart.", mistake: "stopped-early", work: [`14 × ${B} = ${num(14 * B)}`] },
        { value: 0, why: "Then the field would have changed both alike. Seen from the ground, the turning helps one of them along and holds the other back.", mistake: "opposites-cancel" },
        { value: 56 * B, why: "You used the 28 of spin for each of them. These are orbits.", mistake: "other-case", work: [`2 × 28 × ${B} = ${num(56 * B)}`] },
      ],
      typed: { unit: "billion turns a second", hint: "Seen from the ground, everything turns one way, at 14 billion a second for each tesla. What does that do to each electron?" },
      solution: ["Seen from the carousel, both circle just as before.", `The carousel itself turns 14 × ${B} = ${num(14 * B)} billion times a second.`, "Seen from the ground, this is added to the electron that goes the same way, and taken from the other one.", `They differ by 2 × ${num(14 * B)} = ${num(28 * B)} billion turns a second.`],
      sense: "In light this shows as two lines, one on each side of the old one.",
      proof: () => (faster(B) - -faster(B)) / 1e9,
    });
    if (kind === 1) {
      const radius = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 3]), v = 8.79 * radius * B;
      return {
        question: `An electron is ${num(radius)} × 10⁻¹⁰ m from the axis of its atom. A field of ${B} tesla makes the atom turn as a whole at q B / 2m, with q/2m = 8.79 × 10¹⁰. How much extra speed does this give the electron?`,
        right: { value: v, why: `The turning is 8.79 × 10¹⁰ × ${B} = ${num(HALF * B)} rad/s, and times the distance that is ${num(v)} m/s.` },
        wrong: [
          { value: v / TURN, why: "Speed is radius times the rate in radians per second. There is no 2π to divide by.", mistake: "lost-number", work: [`${num(v)} / (2π) = ${num(v / TURN)}`] },
          { value: 2 * v, why: "That is with q B / m. The carousel turns at half of that rate.", mistake: "lost-number", work: [`2 × 8.79 × ${num(radius)} × ${B} = ${num(2 * v)}`] },
          { value: 8.79 * B, why: "That is the speed at 10⁻¹⁰ m. Farther out on a carousel you move faster, closer in more slowly.", mistake: "stopped-early", work: [`8.79 × ${B} = ${num(8.79 * B)}`] },
        ],
        typed: { unit: "m/s", hint: "How fast does a point on a carousel move, at a given distance from the axis?" },
        solution: [`The atom turns at ω = 8.79 × 10¹⁰ × ${B} = ${num(HALF * B)} rad/s.`, "On a carousel the speed is ω times the distance from the axis.", `${num(HALF * B)} × ${num(radius)} × 10⁻¹⁰ = ${num(v)} m/s.`],
        sense: `The electron itself runs at about 2 million m/s. The field changes that by ${num((v / 2e6) * 1e6)} millionths. It is a very gentle thing.`,
        // The electric field of the growing B gives the electron q r² B / 2 of angular momentum, and that is m v r.
        proof: () => gained(radius * 1e-10, B) / (ELECTRON * radius * 1e-10),
      };
    }
    if (kind === 2) {
      const [who, k, what] = r.pick([["muon", 207, "a short-lived relative of the electron"], ["pion", 273, "a short-lived particle from cosmic rays"], ["antiproton", 1836, "the opposite of a proton"], ["kaon", 966, "a short-lived particle from accelerators"]] as const), f = (14 * B) / k;
      return either(r, {
        question: `${who === "antiproton" ? "An" : "A negative"} ${who}, ${what}, has the same charge as an electron and ${num(k)} times its mass. It can be caught in an atom and then circles the nucleus. In 1 tesla the orbit of an electron is carried around 14 billion times a second. How often is the orbit of the ${who} carried around in ${B} tesla?`,
        right: { value: f * 1000, why: `The rate is q B / 2m, with its own mass below: 14 × ${B} / ${num(k)} = ${num(f)} billion, or ${num(f * 1000)} million a second.` },
        wrong: [
          { value: 14000 * B, why: "That is an electron. The heavier particle needs a much slower carousel to feel the same sideways force.", mistake: "other-case", work: [`14 × ${B} = ${num(14 * B)} billion`] },
          { value: 2000 * f, why: "You began with the 28 of a spin. This is an orbit, and orbits are carried around at half of that.", mistake: "other-case", work: [`28 × ${B} / ${num(k)} = ${num(2 * f)} billion`] },
          { value: (14000 * B) / Math.sqrt(k), why: "The mass comes in once, not with a root.", mistake: "wrong-power", work: [`14 × ${B} / √${num(k)} = ${num((14 * B) / Math.sqrt(k))} billion`] },
        ],
        typed: { unit: "million turns a second", hint: "ω = q B / 2m. What has changed, and where does it stand?" },
        solution: ["The carousel's sideways force is 2 m v ω, and it has to be as large as q v B.", `The charge is the same, but the mass is ${num(k)} times larger. So the rate must be ${num(k)} times smaller.`, `14 × ${B} / ${num(k)} = ${num(f)} billion, that is ${num(f * 1000)} million turns a second.`],
        sense: "So Larmor's trick works for many electrons at once only because they all have the same charge for their mass. With one of these among them, no single carousel would do.",
        proof: () => faster(B, 1e-10, 2e6, ELECTRON * k) / 1e6,
      });
    }
    // Only atoms whose spins cancel: in the others spin and orbit hold together, and the atom has a g of its own.
    const n = r.pick([2, 4, 10, 18, 36, 54]), atom = { 2: "helium", 4: "beryllium", 10: "neon", 18: "argon", 36: "krypton", 54: "xenon" }[n]!, say = (x: number) => `${num(x)} billion turns a second`;
    return {
      question: `In ${B} tesla a single electron on an orbit is carried around ${num(14 * B)} billion times a second. ${capital(an(atom))} atom has ${n} electrons, which push on each other strongly. Their spins cancel. How fast are the orbits of all of them carried around?`,
      right: { text: say(14 * B), value: 14 * B, why: "The pushes between electrons depend only on their distances, and those look the same from a carousel. So one rate does it for all." },
      wrong: [
        { text: "Nobody can say, because they push on each other", value: "unknown", why: "Each path is indeed hopeless to work out. But one slow turning undoes the field for all of them, whatever they do to each other.", mistake: "too-messy" },
        { text: say(14 * B * n), value: 14 * B * n, why: `The charge is ${n} times as large, but so is the mass that has to be turned.`, mistake: "lost-number", work: [`${n} × ${num(14 * B)} = ${num(14 * B * n)}`] },
        { text: say((14 * B) / n), value: (14 * B) / n, why: "Each electron feels its own sideways force from the field. They do not have to share one.", mistake: "wrong-power", work: [`${num(14 * B)} / ${n} = ${num((14 * B) / n)}`] },
        { text: say(28 * B), value: 28 * B, why: "That is the rate of a spin, which turns twice as fast. The question is about the orbits.", mistake: "other-case", work: [`2 × ${num(14 * B)} = ${num(28 * B)}`] },
      ],
      solution: ["Take a carousel at the rate q B / 2m. For every electron, whatever its speed, the sideways force of the carousel cancels the magnetic one.", "The pushes between the electrons, and the pull of the nucleus at the center, depend only on distances. From the carousel they look the same.", `So the whole crowd moves as it would without a field, and is carried around at ${num(14 * B)} billion turns a second.`],
      sense: "All electrons have the same charge for their mass. If one were different, the trick would fail.",
      // Every electron at another distance and with another speed: they all gain the same.
      proof: () => { let sum = 0; for (let i = 0; i < n; i++) sum += faster(B, (0.3 + (0.2 * i) / n) * 1e-10, 2e6 + (1e6 * i) / n); return sum / n / 1e9; },
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const [color, atom, length] = r.pick(LINES), B = r.pick([0.5, 1, 1.5, 2, 3, 5]), one = ((length * 1e-9) ** 2 * 14e9 * B) / 3e8, both = 2 * one * 1e12;
    return {
      question: `The ${color} light of ${atom} at ${num(length)} billionths of a meter comes from atoms whose spins cancel. In a field each orbit is carried around, and the line splits into three: one in the old place, one 14 billion swings a second higher for each tesla, and one as much lower. How far apart are the two outer lines in ${B} tesla, in millionths of a millionth of a meter? A small change of the frequency by Δf changes the length by λ² Δf / c, with c = 3 × 10⁸ m/s.`,
      right: { value: both, why: `The outer two are 2 × 14 × ${B} = ${num(28 * B)} billion swings a second apart, and λ² × that / c = ${num(both)} × 10⁻¹² m.` },
      wrong: [
        { value: both / 2, why: "That is from the middle line to one outer line. The outer two are twice as far apart.", mistake: "stopped-early", work: [`(${num(length)} × 10⁻⁹)² × ${num(14 * B)} × 10⁹ / (3 × 10⁸) = ${num(one)} m`] },
        { value: 2 * both, why: "You took the 28 of spin for each line. Here the spins cancel, and only the orbits are left.", mistake: "other-case", work: [`2 × ${num(28 * B)} billion in place of ${num(28 * B)} billion`, `2 × ${num(both, 4)} = ${num(2 * both)}`] },
      ],
      typed: { unit: "× 10⁻¹² m", hint: "First the difference of the frequencies of the two outer lines. Then turn it into a difference of lengths." },
      solution: [`In ${B} tesla the orbits are carried around 14 × ${B} = ${num(14 * B)} billion times a second.`, `So one outer line is that much higher and the other that much lower. They are ${num(28 * B)} billion swings a second apart.`, `In length: (${num(length)} × 10⁻⁹)² × ${num(28 * B)} × 10⁹ / (3 × 10⁸) = ${num(2 * one)} m.`, `That is ${num(both)} × 10⁻¹² m.`],
      sense: `The line itself is at ${num(length * 1000)} on the same scale. You need a very good instrument, and Zeeman had one in 1896.`,
      proof: () => { const f = LIGHT / (length * 1e-9), d = faster(B); return (LIGHT / (f - d) - LIGHT / (f + d)) * 1e12; },
    };
  }
  if (kind === 1) {
    const [length, g] = r.pick(SUN), B = r.pick([0.1, 0.12, 0.15, 0.18, 0.2, 0.25, 0.28, 0.3, 0.35, 0.4]), shift = round(((length * 1e-9) ** 2 * 14e9 * g * B * 1e12) / 3e8), field = (shift * 1e-12 * 3e8) / ((length * 1e-9) ** 2 * 14e9 * g);
    return {
      question: `In the light of a sunspot an iron line at ${num(length)} billionths of a meter has split into several. The outer ones are ${num(shift)} millionths of a millionth of a meter from the middle. This line answers with g = ${g}: ${num(14 * g)} billion swings a second for each tesla. How strong is the field in the spot? Use Δλ = λ² Δf / c, with c = 3 × 10⁸ m/s.`,
      right: { value: field, why: `The shift belongs to ${num((shift * 1e-12 * 3e8) / (length * 1e-9) ** 2 / 1e9)} billion swings a second. Divided by ${num(14 * g)} billion for each tesla that is ${num(field)} T.` },
      wrong: [
        { value: field * g, why: `You took 14 billion for each tesla, as for a pure orbit. This line answers ${g} times as strongly.`, mistake: "other-case", work: [`${num((shift * 1e-12 * 3e8) / (length * 1e-9) ** 2 / 1e9, 4)} / 14 = ${num(field * g)}`] },
        { value: field / 2, why: "You counted the shift twice. It is already from the middle to one side.", mistake: "lost-number", work: [`${num(field)} / 2 = ${num(field / 2)}`] },
        { value: (shift * 1e-12 * 3e8) / (length * 1e-9) ** 2 / 1e9, why: "That is the change of the frequency, in billions a second. The field is still to be found.", mistake: "stopped-early", work: [`${num(shift)} × 10⁻¹² × 3 × 10⁸ / (${num(length)} × 10⁻⁹)² = ${num((shift * 1e-12 * 3e8) / (length * 1e-9) ** 2)}`] },
      ],
      typed: { unit: "T", hint: "Turn the change of length into a change of frequency first: Δf = c Δλ / λ²." },
      solution: ["Solve the given rule for the frequency: Δf = c Δλ / λ².", `Δf = 3 × 10⁸ × ${num(shift)} × 10⁻¹² / (${num(length)} × 10⁻⁹)² = ${num((shift * 1e-12 * 3e8) / (length * 1e-9) ** 2, 4)} swings a second.`, `Each tesla gives ${num(14 * g)} × 10⁹ of them.`, `So the field is ${num((shift * 1e-12 * 3e8) / (length * 1e-9) ** 2 / 1e9, 4)} / ${num(14 * g)} = ${num(field)} T.`],
      sense: `That is ${num(field / 5e-5, 2)} times the Earth's field, over an area larger than our planet. George Hale found it in this way in 1908.`,
      proof: () => solve((b) => { const f = LIGHT / (length * 1e-9); return (LIGHT / (f - g * faster(b)) - LIGHT / f) * 1e12 - shift; }, 0.001, 5),
    };
  }
  if (kind === 2) {
    const B = r.pick([0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1]), v = r.pick([1, 2, 3, 5, 10]), f = 28 * B;
    return {
      question: `In a field of ${B} tesla the electrons bound in an atom are carried around at q B / 2m, that is ${num(14 * B)} billion turns a second. Now a free electron flies through the same field at ${v} million m/s, square to it. No nucleus holds it. How many times a second does it go around its circle?`,
      right: { value: f, why: `A free electron is held on its circle by the field alone: q v B = m v ω, so ω = q B / m. That is twice as fast, ${num(f)} billion.` },
      wrong: [
        { value: 14 * B, why: "That rate is for electrons that a nucleus holds. There the field only changes a motion that is already going on. Here the field makes the whole circle.", mistake: "other-case", work: [`14 × ${B} = ${num(14 * B)}`] },
        { value: f * v, why: "The speed makes the circle larger, but not the rate higher. The faster electron has a longer way.", mistake: "wrong-power", work: [`${num(f)} × ${v} = ${num(f * v)}`] },
        { value: 28 * B * TURN, why: "Those are radians, not turns.", mistake: "lost-number", work: [`${num(f)} × 2π = ${num(f * TURN)}`] },
      ],
      typed: { unit: "billion turns a second", hint: "Here the sideways push q v B is the only force. What must it equal on a circle?" },
      solution: ["In the atom the nucleus makes the circle, and the field only adds a little. The free electron has nothing but the field.", "On its circle the push q v B must equal m v ω.", "The speed drops out: ω = q B / m, twice the rate of the carousel.", `So it is 2 × ${num(14 * B)} = ${num(f)} billion turns a second.`],
      sense: "On the carousel we left out some small forces that go with the square of the rate. Next to the pull of a nucleus nobody notices them. For a free electron they are all there is, and so the trick does not work for it.",
      proof: () => { const speed = v * 1e6, radius = solve((x) => (e * speed * B) - (ELECTRON * speed * speed) / x, 1e-9, 100); return speed / (TURN * radius) / 1e9; },
    };
  }
  const own = r.pick([["a hydrogen atom", 6.58], ["an outer electron of an alkali atom", 1.5], ["a helium atom", 19]] as const), part = r.pick([100, 1000, 10000, 100000]), B = (own[1] * 1e15) / part / 14e9;
  return {
    question: `Larmor's trick works as long as the carousel turns much more slowly than the electrons do. In ${own[0].startsWith("an outer") ? "the outer shell of an alkali atom" : own[0]} an electron goes around about ${own[1]} × 10¹⁵ times a second. The carousel turns 14 billion times a second for each tesla. In what field would the carousel reach ${part === 100 ? "one hundredth" : part === 1000 ? "one thousandth" : part === 10000 ? "a ten thousandth" : "a hundred thousandth"} of the electron's rate?`,
    right: { value: B, why: `The carousel must turn ${own[1]} × 10¹⁵ / ${num(part)} = ${num((own[1] * 1e15) / part)} times a second, and that divided by 14 × 10⁹ is ${num(B)} T.` },
    wrong: [
      { value: B * part, why: "That is where both rates are equal. The question asks for a small part of it.", mistake: "stopped-early", work: [`${own[1]} × 10¹⁵ / (14 × 10⁹) = ${num(B * part)}`] },
      { value: B / 2, why: "28 billion is the rate of spins. The carousel for orbits turns 14 billion times a second in 1 tesla.", mistake: "other-case", work: [`${num((own[1] * 1e15) / part)} / (28 × 10⁹) = ${num(B / 2)}`] },
      { value: B * 1000, why: "Three powers of ten slipped. 14 billion is 14 × 10⁹.", mistake: "lost-number", work: [`${num((own[1] * 1e15) / part)} / (14 × 10⁶) = ${num(B * 1000)}`] },
    ],
    typed: { unit: "T", hint: "How fast is the carousel then, in turns a second? And how many tesla give that?" },
    solution: [`The carousel has to turn ${own[1]} × 10¹⁵ / ${num(part)} = ${num((own[1] * 1e15) / part)} times a second.`, "Each tesla gives 14 × 10⁹ turns a second.", `${num((own[1] * 1e15) / part)} / (14 × 10⁹) = ${num(B)} T.`],
    sense: B > 60 ? "No steady magnet on Earth reaches this. Around some dead stars there are such fields and far stronger ones, and atoms there are quite deformed." : "Laboratory fields go up to about 45 tesla. So in every one of them the trick is as good as exact.",
    proof: () => solve((b) => faster(b, 1e-10, TURN * own[1] * 1e5) - (own[1] * 1e15) / part, 0, 50000),
  };
};

/* ---------- 6. Why old physics gives zero ---------- */

const zero: Record<Level, ((r: Random) => Case | Made | null)[]> = {
  1: [
    (r) => {
      const v = r.pick([1, 2, 3, 5, 8]), B = r.pick([0.01, 0.1, 1, 5]), n = r.pick([10, 100, 1000, 1000000]), who = r.pick(["An electron", "A proton"]);
      return {
        question: `${who} circles in a steady field of ${B} tesla at ${v} million m/s, in empty space. How fast is it after ${num(n)} turns? Leave out that it sends out a little radiation.`,
        right: { text: `${v} million m/s, as before`, value: v, why: "The magnetic push is always at a right angle to the motion. It bends the path and does no work." },
        wrong: [
          { text: "Faster, because the field pushes it all the time", value: "faster", why: "It pushes, but always sideways. To make something faster, a push must point along the motion.", mistake: "field-gives-energy" },
          { text: "Slower, because circling wears it out", value: "slower", why: "Nothing rubs in empty space, and a sideways push takes no energy away either.", mistake: "runs-down" },
          { text: `${num(v * 2)} million m/s, if the field is strong enough`, value: 2 * v, why: "A stronger field makes the circle smaller, not the motion faster.", mistake: "field-gives-energy" },
        ],
        solution: ["The magnetic force is q v × B. It always stands at a right angle to the velocity.", "Work is the force along the way. Along the way there is none, so no work is done.", `The energy of motion stays, and so does the speed: ${v} million m/s.`],
        sense: "This one fact, together with Boltzmann's rule for heat, shows that old physics has no magnets.",
        proof: () => { let x = v, y = 0; for (let i = 0; i < 20000; i++) { const a = 0.01, nx = (x * (1 - (a * a) / 4) - y * a) / (1 + (a * a) / 4), ny = (y * (1 - (a * a) / 4) + x * a) / (1 + (a * a) / 4); x = nx; y = ny; } return Math.hypot(x, y); },
      };
    },
    (r) => {
      const left = r.pick([480, 500, 730, 1200, 2600]), B = r.pick([1, 5, 20]), [here, there] = r.pick([["left", "right"], ["up", "down"], ["north", "south"], ["east", "west"]] as const);
      return {
        question: `Take strictly the physics from before the quantum. In a body that has settled at some temperature, without a field, ${num(left)} electrons in a small part of it go ${here} with a certain speed, and on average just as many go ${there}. Now it settles again in a field of ${B} tesla, at the same temperature. How many go ${here} with that speed, on average?`,
        right: { text: `${num(left)}, as before`, value: left, why: "By Boltzmann's rule the number depends only on the energy. The field does no work, so the energy of a motion is the same as without it." },
        wrong: [
          { text: `More than ${num(left)}, because the field favors one direction`, value: "more", why: "A favored direction would need a lower energy. The field cannot give one, because it does no work on a moving charge.", mistake: "field-gives-energy" },
          { text: `Fewer than ${num(left)}, because the field bends their paths away`, value: "fewer", why: "It bends some away and just as many others into this direction.", mistake: "field-gives-energy" },
        ],
        solution: ["What settles by heat follows Boltzmann's rule: the chance of a motion goes as e^(−energy/kT).", "The magnetic force does no work, so the energy of an electron with this speed is the same as before.", `So the number is the same too: ${num(left)} go ${here}, and as many go ${there}. Their currents cancel.`],
        sense: "The same holds for every speed and every direction. So no current is left over, anywhere.",
        // All the field does is turn every velocity by some angle. Turn a crowd that goes all ways alike, and count again.
        proof: () => { const share = (bend: number) => { let all = 0, one = 0; for (let i = 0; i < 360; i++) { const w = Math.exp(-1); all += w; if ((i + bend) % 360 < 90) one += w; } return one / all; }; return (left * share(Math.round(17 * B))) / share(0); },
      };
    },
    (r) => {
      const thing = r.pick(["A magnet on a refrigerator door", "A compass needle", "The magnet in a loudspeaker", "A magnetic clasp on a handbag", "A bar magnet in a school"]);
      return {
        question: `${thing} keeps its magnetism for years without a battery. What does that prove about the world?`,
        right: ["That the world is not ruled by the old physics alone, because there every magnetism would vanish in a body that has settled", "The turning inside its atoms comes in fixed amounts and cannot run down. Only quantum physics has that."],
        wrong: [
          ["Nothing special. The old laws of electricity and magnetism explain it well", "They tell what field it makes, once its currents are there. They cannot say why the currents do not die.", "half-classical"],
          ["That there must be a hidden source of energy that drives it", "A steady magnet gives away no energy, so it needs none. What circles in an atom has nothing that slows it down.", "runs-down"],
        ],
        solution: ["The magnet has been at the same temperature for years, so it had all the time it needs to settle.", "In the old physics a settled body has as many electrons going one way as the other, with or without a field. No magnet could be left.", "Yet it is there. So the old physics is missing something: fixed amounts of angular momentum that do not run down."],
        sense: "You need no laboratory to see quantum physics at work. A note on a refrigerator will do.",
        because: "Every bump of heat is a chance to lose a little of a current. After years of bumps a magnet of the old physics would have nothing left, and this one still holds.",
      };
    },
    (r) => {
      const [scene, who] = r.pick([["The magnets of an accelerator act on a proton that races around the ring", "proton"], ["In an old television a steady magnetic field acts on the electrons of the beam", "electron"], ["The field of the Earth acts on a fast proton from the Sun", "proton"], ["In a bubble chamber a strong steady field acts on a flying electron", "electron"]] as const);
      return {
        question: `${scene}. What can this force change about the ${who}?`,
        right: ["Only the direction in which it moves", "The force stands at a right angle to the velocity, so it turns the motion and leaves its size alone."],
        wrong: [
          ["The direction and also the speed", "For a change of speed the force must have a part along the motion. The magnetic force has none.", "field-gives-energy"],
          ["The speed, if the field is strong enough", "However strong the field is, its force is still at a right angle to the motion.", "field-gives-energy"],
        ],
        solution: ["The force is q v × B. The cross product stands at a right angle to both v and B.", "A force across the motion does no work.", "So neither the speed nor the energy changes. Only the direction does."],
        sense: "A rope that holds you on a circle does the same. It pulls, and you get no faster.",
        because: "If a steady field could speed charges up, a magnet on a table would be an engine that runs for nothing.",
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["a copper coin", "a lump of iron", "a piece of glass", "a crystal of copper sulfate", "a bar of aluminum"]), B = r.pick([1, 5, 20, 45]), T = r.pick([2, 20, 77, 300]);
      return {
        question: `Suppose the old physics were strictly true, all the way down to the atoms. How much magnetism would ${thing} have in a field of ${B} tesla, after it has settled at ${T} K?`,
        right: ["None at all", "The field does no work, so it cannot change the chances of any motion. Just as many charges go one way as the other."],
        wrong: [
          [T < 100 ? "A lot, because it is cold and the field is strong" : "A little, because heat disturbs the order", "Heat and cold matter only when the field makes a difference in energy. In the old physics it makes none.", "field-gives-energy"],
          ["Nearly the measured amount, only a bit too small", "The old physics does not come close. Every current has another one of the same size against it, and the sum is zero.", "half-classical"],
        ],
        solution: [`At ${T} K the chance of each motion goes as e^(−energy/kT).`, "The energy of motion is the same with the field as without, because a magnetic force does no work.", "So nothing changes when the field comes. Without the field there was no net current, and so there is none now."],
        sense: "It holds for every material, every temperature and every field. That is what makes it such a strong statement.",
        because: "Nowhere in the sum over all motions does the field appear, so the result cannot depend on it, and at zero field it is zero.",
      };
    },
    (r) => {
      const wait = r.pick(["A second", "A minute", "An hour"]), thing = r.pick(["a block of copper", "a body made of charges that obey only the old physics", "a ring of ordinary wire"]);
      return {
        question: `A field is switched on, and currents start to run in ${thing}. ${wait} later the field is steady, and the body has settled at the temperature of the room. What has become of these currents?`,
        right: ["They are gone, because bumps and friction have turned them into heat", "The electric field that drove them was there only while the magnetic field was growing."],
        wrong: [
          ["They still run, as long as the field is there", "That happens in atoms, where nothing can wear the motion away. In a wire or a body of the old physics everything rubs.", "half-classical"],
          ["They have grown, because the steady field goes on driving them", "A steady magnetic field does no work. Only a changing one makes an electric field that drives charges.", "field-gives-energy"],
        ],
        solution: ["While the field grows, there is an electric field in circles around it, and that drives the currents.", "When the field is steady, nothing drives them any more.", "In a wire the charges bump into things, and their motion turns into heat. After a moment nothing is left."],
        sense: "Drop a strong magnet through a copper pipe. It is slowed down as long as it moves, and not at all when it lies still.",
        because: "If they went on, their bumps would go on making heat for ever, and nobody would be paying for it.",
      };
    },
    (r) => {
      const [picture, claim] = r.pick([["the picture of an electron that gains speed on its circle while the field is switched on", "the push on every atom"], ["the picture of an atom as a top that circles around the field", "the frequencies of atoms in a field"], ["the picture of an atom seen from a carousel", "the turning of the whole atom"]] as const);
      return {
        question: `In this lesson ${picture} gives the right result for ${claim}. But strict old physics gives no magnetism at all. What has the picture borrowed from quantum physics?`,
        right: ["A motion inside the atom that keeps its size and never wears out", "In the old physics heat could change that motion at will, and friction would end it."],
        wrong: [
          ["Nothing. The picture is pure old physics, so the strict result must be wrong", "The strict result is right for the old physics. The picture is only partly old: it lets orbits last.", "half-classical"],
          ["That magnetic forces do work on the electrons", "They do not, in the old physics or the new. While the field grows it is the electric field that does the work.", "field-gives-energy"],
        ],
        solution: ["Look for what the picture takes for granted.", "It starts from an electron that circles with a certain radius, or from an atom with a certain angular momentum, and lets it stay so.", "The old physics has no reason for that: any size would do, and bumps would change it all the time. The fixed amount is quantum physics."],
        sense: "Grant it this one thing, and it leads you right. The full quantum calculation gives the same formulas.",
        because: "Take the fixed motion away, let heat share out everything freely, and all these effects are gone.",
      };
    },
    (r) => {
      const body = r.pick(["a metal ball", "a copper plate", "a drop of salt water"]);
      return {
        question: `Put ${body} in an electric field, and its charges move over until one side is plus and the other minus. Even the strictest old physics says so. Why does a magnetic field not order the charges in the same way?`,
        right: ["An electric field gives a charge a different energy at different places, and a magnetic field does not", "Heat fills the motions by their energy alone. Where the field makes no difference in energy, it makes no difference at all."],
        wrong: [
          ["Magnetic fields are too weak for that", "Even an endlessly strong one could not do it. It is a matter of what kind of force it is, not of how strong it is.", "half-classical"],
          ["Charges do not feel a magnetic field", "Moving charges do, and strongly. But the push is always sideways and does no work.", "field-gives-energy"],
        ],
        solution: ["In a settled body the chances go as e^(−energy/kT).", "An electric field does work on a charge that moves along it. So a charge has less energy on one side, and more of them gather there.", "A magnetic field does no work, whatever way a charge moves. No place and no motion gets cheaper, so nothing is ordered."],
        sense: "The same rule, two fields, two results. The word that decides is work.",
        because: "Move a charge around in a steady magnetic field and bring it back with the same speed as before: it took no energy, whatever the way was.",
      };
    },
  ],
  3: [
    (r) => {
      const place = r.pick(["a box", "a metal plate", "a round cavity"]);
      return {
        question: `In a strong field the free electrons in ${place} all run in small circles, and all the same way around. Each circle is a little magnet against the field. Why is the total still zero in the old physics?`,
        right: ["At the walls the electrons cannot finish their circles. They bounce along the wall in the opposite sense, and that large current cancels all the small circles", "Around the edge a few electrons run around the whole area, and area counts as much as current."],
        wrong: [
          ["Half of the electrons circle the other way", "All of them have the same charge, so the field bends all of them the same way.", "opposites-cancel"],
          ["Friction has stopped the circles", "The heat keeps the electrons moving. They circle all the time, and still the total is zero.", "runs-down"],
          ["It is not zero, so here the old physics does explain a magnet", "It looks so, as long as you forget the edge. With the edge the sum is exactly zero.", "half-classical"],
        ],
        solution: ["Deep inside, every small circle has a neighbor. Where two circles touch, their currents run opposite ways.", "So inside no current is left. All that could remain is a current along the edge.", "At the edge the circles hit the wall and bounce on, step by step, all the way around, in the opposite sense.", "Boltzmann's rule says that the two cancel exactly, because near the wall too as many electrons go one way as the other."],
        sense: "Niels Bohr found this in 1911, and Hendrika van Leeuwen proved it anew in 1919. It was a sign that atoms need new laws.",
        because: "At any point, near the wall or far from it, the chance of a motion depends on its energy alone, and going left costs as much as going right.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says: "Old physics can explain a paramagnet. Take small magnets of a fixed strength, free to point anywhere. Their energy is −μ B cos θ, so Boltzmann's rule turns more of them along the field." The sum is right. Where is the quantum physics hidden?`,
        right: ["In the words \"of a fixed strength\"", "In the old physics nothing keeps an atom's current at one value. Heat could change it, and then the sum over all currents gives zero."],
        wrong: [
          ["In Boltzmann's rule", "That rule is older than quantum physics and holds in both.", "half-classical"],
          ["Nowhere. So the old physics does explain paramagnets", "Ask why every atom should have the same μ, and keep it. The old physics has no answer to that.", "half-classical"],
          ["In the energy, since a magnetic field cannot give any", "For a magnet of fixed strength the energy −μ B cos θ is right in both. The question is why its strength is fixed.", "field-gives-energy"],
        ],
        solution: ["Go through the argument and ask of every step what allows it.", "Boltzmann's rule: allowed in the old physics. Energy of a fixed magnet in a field: allowed.", "But a magnet of fixed strength is a current that keeps its size, whatever the field and the heat do. In the old physics no such thing exists.", "So the assumption at the start is the borrowed piece."],
        sense: "Such arguments are still useful. Just keep an eye on what they borrow.",
        because: "Let the strength of each magnet vary freely with the motion of its charges, and the same rule gives no magnetism at all.",
      };
    },
    (r) => {
      const where = r.pick(["in a perfectly round and smooth trap", "in empty space, held together in a round cloud", "in the magnetic bottle of a laboratory, far from any wall"]);
      return {
        question: `A cloud of electrons turns freely ${where}. It can go on circling for a long time, and so it is a magnet, though all this is old physics. How does that fit with the rule that old physics gives no magnetism?`,
        right: ["The rule is about bodies that have settled. This cloud has nothing to rub against, so it never gives its turning away", "Its angular momentum stays, and with it the current. It never reaches the state that Boltzmann's rule describes."],
        wrong: [
          ["It does not fit, so the rule is wrong", "The rule has a condition: the body must have settled at some temperature, in surroundings that stand still.", "half-classical"],
          ["The field gives the cloud new energy all the time", "A steady magnetic field gives none. And none is needed, because nothing takes any away.", "field-gives-energy"],
          ["The cloud must secretly be slowing down, so it is no magnet", "What could slow it down? In a round smooth trap there is nothing that can take its turning.", "runs-down"],
        ],
        solution: ["Every rule has a place where it holds. This one holds for a body that has settled in its surroundings.", "To settle, the charges must be able to give away their turning, by bumps against something that stands still.", "The free round cloud cannot. Its angular momentum is kept, so its current is too."],
        sense: "In a wire or a stone there are bumps enough, and there the rule holds after a tiny moment.",
        because: "Put a rough, resting wall into the trap, and the cloud soon stops turning. Then the rule holds for it too.",
      };
    },
    (r) => {
      const k = r.pick([2, 5, 10, 100]);
      return {
        question: `Imagine a world in which ħ, the unit of angular momentum, is ${k} times smaller, with the same charge and mass of the electron. How strong would the magnet of one electron spin be there?`,
        right: { text: `Weaker by a factor of ${k}`, value: 1 / k, why: `The moment is g (q/2m) times half of ħ. With ħ going to zero it would vanish, and that is the old physics.` },
        wrong: [
          { text: "Just as strong, since charge and mass are the same", value: 1, why: "Charge and mass give only the ratio of magnet to turning. The amount of turning is set by ħ.", mistake: "half-classical" },
          { text: `Stronger by a factor of ${k}`, value: k, why: "Turned over. A smaller unit of angular momentum means less turning, and a weaker magnet.", mistake: "wrong-power", work: [`g (q/2m) × ħ / 2: the ħ stands above`] },
          { text: `Weaker by a factor of ${num(k * k)}`, value: 1 / (k * k), why: "ħ comes in once.", mistake: "wrong-power" },
        ],
        solution: ["The magnet of a spin is g (q/2m) times its angular momentum, and that is half a unit of ħ.", `If ħ is ${k} times smaller, so is the angular momentum, and so is the magnet.`, "Make ħ smaller and smaller, and the atomic magnets fade away. At ħ = 0 we are in the old physics, which has none."],
        sense: "So the two results fit together. Magnetism is there because ħ is not zero.",
        proof: () => solve((x) => x * MOMENT - EXACT * 2 * (HBAR / k) * 0.5, 0, 10),
      };
    },
  ],
};

/* ---------- 7. Rungs ---------- */

/** The average of the squared rungs, by counting. */
const meanSquare = (j: number) => { const all = rungs(j); return all.reduce((a, m) => a + m * m, 0) / all.length; };
const list = (j: number): string => rungs(j).map(half).join(", ").replace(/, ([^,]*)$/, " and $1");

const ladder = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const [atom, , j] = r.pick(ATOMS), n = 2 * j + 1, kind = r.int(0, 2);
    if (kind === 0) return {
      question: `${capital(an(atom))} atom in its lowest state has j = ${half(j)}. You measure how much of its angular momentum lies along some direction. How many different results can you get?`,
      right: { value: n, why: `From ${half(j)} down to −${half(j)} in steps of one there are 2 × ${half(j)} + 1 = ${n} rungs.` },
      wrong: [
        { value: 2 * j, why: "That is the number of steps. A ladder has one rung more than it has steps.", mistake: "rungs-and-steps", work: [`2 × ${j} = ${2 * j}`] },
        { value: Number.isInteger(j) ? j + 1 : j + 0.5, why: "You counted only the rungs from zero upward. The arrow can also point the other way.", mistake: "rungs-and-steps", work: [`Without the rungs below zero: ${Number.isInteger(j) ? j + 1 : j + 0.5}`] },
        { value: j * (j + 1), why: "That is J² in units of ħ², the squared length of the whole arrow. It is not a number of rungs.", mistake: "plain-arrow", work: [`${j} × ${j + 1} = ${num(j * (j + 1))}`] },
      ],
      typed: { unit: "results", hint: "Write the ladder down: j, j − 1, and so on to −j. Then count." },
      solution: [`The results are a ladder with steps of one unit, from ${half(j)} to −${half(j)}.`, n <= 6 ? `They are ${list(j)}. That makes ${n}.` : `From top to bottom there are ${2 * j} steps, and one rung more than steps: ${n}.`],
      sense: `A beam of such atoms, sent through an uneven field, would come out as ${n} beams.`,
      proof: () => rungs(j).length,
    };
    if (kind === 1) return {
      question: `A beam of ${r.pick(["unknown atoms", "atoms from an oven", "atoms of a new element", "atoms from a hot wire", "atoms from a discharge tube"])} is sent through an uneven field and comes out as ${num(n)} separate beams. What is the j of these atoms?`,
      right: { value: j, why: `The number of rungs is 2j + 1 = ${n}, so 2j = ${n - 1} and j = ${half(j)}.` },
      wrong: [
        { value: n / 2, why: "The one rung too many has to go first. Then halve.", mistake: "rungs-and-steps", work: [`${n} / 2 = ${num(n / 2)}`] },
        { value: n - 1, why: "That is the number of steps from top to bottom, and it is 2j. Halve it.", mistake: "stopped-early", work: [`${n} − 1 = ${n - 1}`] },
        { value: n, why: "The number of beams is 2j + 1, not j.", mistake: "rungs-and-steps" },
      ],
      typed: { unit: "", hint: "Each beam is one rung. The ladder goes from j down to −j in steps of one." },
      solution: ["Each beam is one rung of the ladder.", `From the top rung to the bottom one there ${n === 2 ? "is" : "are"} ${n} − 1 = ${n - 1} ${n === 2 ? "step" : "steps"} of one unit, and that distance is 2j.`, `So j = ${n - 1} / 2 = ${half(j)}.`],
      sense: Number.isInteger(j) ? "An odd number of beams means a rung at zero, and a whole j." : "An even number of beams means that there is none in the middle, and then j is a half more than a whole number.",
      proof: () => solve((x) => 2 * x + 1 - n, 0, 50),
    };
    const m = rungs(j), good = r.pick(m), off = r.pick([0.5, 1.5, 0.25, 0.7]) * r.sign(), odd = round(good + off);
    if (Math.abs(odd) >= j || m.includes(odd) || j < 1) return null;
    const fine = r.some(m.filter((x) => x !== 0), 2);
    const show = (x: number) => `${Number.isInteger(2 * x) ? half(x) : num(x)} ħ`;
    return {
      question: `${capital(an(atom))} atom has j = ${half(j)}. Which of these can never be found when you measure its angular momentum along a direction?`,
      right: { text: show(odd), value: odd, why: `The rungs lie one unit apart, starting at ${half(j)}. This one lies between two of them.` },
      wrong: fine.map((x) => ({ text: show(x), value: x, why: x < 0 ? "This is a rung below zero. The arrow then points mostly the other way, and that is allowed." : `This is a rung: ${half(j)} minus a whole number.`, mistake: "rungs-and-steps" })),
      solution: [`Start at the top, ${half(j)}, and go down in steps of one.`, n <= 6 ? `The rungs are ${list(j)}.` : `The rungs are ${m.slice(0, 3).map(half).join(", ")} and so on, down to −${half(j)}.`, `${show(odd)} is not among them.`],
      sense: "An ordinary arrow could give any value between the ends. An atom cannot.",
      proof: () => [odd, ...fine].find((x) => !Number.isInteger(round(j - x, 6)))!,
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), [atom, , jAtom] = r.pick(ATOMS), j = r.pick([jAtom, jAtom, 1, 2, 3, 5, 5.5, 9, 10, 12]), sq = j * (j + 1), what = j === jAtom ? `${an(atom)} atom` : j === 5.5 ? "a nucleus" : j > 8 ? "a molecule that turns" : r.pick(["an atom", "a nucleus", "a molecule that turns"]);
    const hint = "No direction is special. So J² is three times the average of J_z² over the rungs, and that makes j (j + 1).";
    if (kind === 0) return {
      question: `${capital(what)} has j = ${half(j)}. What is J², the squared length of its whole angular momentum, in units of ħ²?`,
      right: { value: sq, why: `J² = j (j + 1) = ${j} × ${j + 1} = ${num(sq)}.` },
      wrong: [
        { value: j * j, why: "That would be the whole length only if the arrow could lie fully along a line. It never does, and something is always left sideways.", mistake: "plain-arrow", work: [`${j}² = ${num(j * j)}`] },
        { value: sq / 3, why: "That is the average of J_z² alone. The two other directions have just as much.", mistake: "lost-number", work: [`${j} × ${j + 1} / 3 = ${num(sq / 3)}`] },
        { value: 2 * j + 1, why: "That is how many rungs there are.", mistake: "rungs-and-steps", work: [`2 × ${j} + 1 = ${num(2 * j + 1)}`] },
        { value: Math.sqrt(sq), why: "That is the length itself. The question asks for its square.", mistake: "stopped-early", work: [`√${num(sq)} = ${num(Math.sqrt(sq))}`] },
      ],
      typed: { unit: "ħ²", hint },
      solution: ["By Pythagoras J² is the sum of the squares along three directions, and on average the three are equal.", j <= 2.5 ? `The rungs are ${list(j)}. The average of their squares is ${num(sq / 3)}.` : `The average of the squared rungs from ${half(j)} to −${half(j)} is ${num(sq / 3)}.`, `Three times that is ${num(sq)}, and the rule j (j + 1) = ${j} × ${j + 1} says the same.`],
      sense: `It is more than j² = ${num(j * j)}, by ${j}.`,
      proof: () => 3 * meanSquare(j),
    };
    if (kind === 1) {
      const m = r.pick(rungs(j)), side = sq - m * m;
      return {
        question: `${capital(what)} has j = ${half(j)} and stands on the rung J_z = ${half(m)} ħ. How large is the part that lies across, J_x² + J_y², in units of ħ²?`,
        right: { value: side, why: `J² = ${j} × ${j + 1} = ${num(sq)}, and the part along z takes ${num(m * m)} of it. What is left is ${num(side)}.` },
        wrong: [
          { value: j * j - m * m, why: Math.abs(m) === j ? "Then nothing would be left across on this rung. But the whole arrow is longer than its highest rung." : "You took j² for the whole length. It is j (j + 1).", mistake: "plain-arrow", work: [`${num(j * j)} − ${num(m * m)} = ${num(j * j - m * m)}`] },
          { value: sq, why: "That is the whole square. The part along z has to be taken away.", mistake: "stopped-early", work: [`${j} × ${j + 1} = ${num(sq)}`] },
          { value: (2 * sq) / 3, why: "That is the average over all rungs. On one certain rung it is different.", mistake: "lost-number", work: [`${num(sq)} × 2 / 3 = ${num((2 * sq) / 3)}`] },
          { value: Math.sqrt(side), why: "That is the length across. The question asks for its square.", mistake: "stopped-early", work: [`√${num(side)} = ${num(Math.sqrt(side))}`] },
        ],
        typed: { unit: "ħ²", hint: "Pythagoras: J² = J_x² + J_y² + J_z². First find J²." },
        solution: [`The whole square is j (j + 1) = ${j} × ${j + 1} = ${num(sq)}.`, `Along z there is ${half(m)}, and its square is ${num(m * m)}.`, `By Pythagoras the rest lies across: ${num(sq)} − ${num(m * m)} = ${num(side)}.`],
        sense: "It is never zero. An atom cannot point exactly along a line, and nobody can say which way the rest points.",
        // The whole square by counting over the rungs, not by the rule.
        proof: () => 3 * meanSquare(j) - m * m,
      };
    }
    return {
      question: `Measurements on ${j === jAtom ? r.pick(["some atoms", "an ion in a crystal", "a gas of atoms"]) : j === 5.5 ? "a nucleus" : j > 8 ? "a molecule that turns" : r.pick(["a molecule that turns", "a nucleus"])} give J² = ${num(sq)} ħ². What is the most angular momentum that you can find along a line, in units of ħ?`,
      right: { value: j, why: `j (j + 1) = ${num(sq)} has the solution j = ${half(j)}, for ${j} × ${j + 1} = ${num(sq)}.` },
      wrong: [
        { value: Math.sqrt(sq), why: "That is the length of the whole arrow. It can never lie fully along a line.", mistake: "plain-arrow", work: [`√${num(sq)} = ${num(Math.sqrt(sq))}`] },
        { value: j + 1, why: "In j (j + 1) you took the larger of the two factors.", mistake: "rungs-and-steps", work: [`${j} × ${j + 1} = ${num(sq)}`] },
        { value: Math.sqrt(sq / 3), why: "That is a typical size along one direction, not the largest.", mistake: "lost-number", work: [`√(${num(sq)} / 3) = ${num(Math.sqrt(sq / 3))}`] },
        { value: sq / 2, why: "Half of the square is not the length. Look for the number that gives this when it is multiplied by one more than itself.", mistake: "wrong-power", work: [`${num(sq)} / 2 = ${num(sq / 2)}`] },
      ],
      typed: { unit: "ħ", hint: "Which whole or half number, times one more than itself, gives this?" },
      solution: ["J² is j (j + 1), and along a line you find at most j.", `Look for a number that gives ${num(sq)} when you multiply it by one more than itself. The root of ${num(sq)} is ${num(Math.sqrt(sq))}, so try a little below that.`, `${j} × ${j + 1} = ${num(sq)}, so j = ${half(j)}.`],
      sense: "Only whole and half numbers can come out. If something else did, the measurement would be off.",
      proof: () => { let k = 0.5; while (3 * meanSquare(k) < sq - 1e-6) k += 0.5; return k; },
    };
  }
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const [atom, , j] = r.pick(ATOMS), m = kind === 0 ? j : r.pick(rungs(j).filter((x) => x > 0 && x < j)), sq = j * (j + 1);
    if (m === undefined) return null;
    const angle = Math.acos(m / Math.sqrt(sq)) / RAD;
    return {
      question: kind === 0
        ? `${capital(an(atom))} atom has j = ${half(j)}. Draw its angular momentum as an arrow with its true length. When it stands on the highest rung, what angle is there between the arrow and the field, in degrees?`
        : `${capital(an(atom))} atom has j = ${half(j)} and stands on the rung ${half(m)}. Draw its angular momentum as an arrow with its true length. At what angle to the field does the arrow lean, in degrees?`,
      right: { value: angle, why: `The arrow is √(${j} × ${j + 1}) = ${num(Math.sqrt(sq))} long and has ${half(m)} along the field. cos θ = ${num(m / Math.sqrt(sq))}, so θ = ${num(angle)}°.` },
      wrong: [
        kind === 0
          ? { value: 0, why: "Then the arrow would be only j long. It is longer, so on the highest rung something still lies across.", mistake: "plain-arrow", work: [`cos θ = ${j} / ${j} = 1, so θ = 0`] }
          : { value: Math.acos(m / j) / RAD, why: "You took j for the length of the arrow. The true length is the root of j (j + 1).", mistake: "plain-arrow", work: [`cos θ = ${m} / ${j} = ${num(m / j)}`, `θ = ${num(Math.acos(m / j) / RAD)}°`] },
        { value: Math.acos(m / sq) / RAD, why: "The root was left out. j (j + 1) is the square of the length.", mistake: "stopped-early", work: [`cos θ = ${m} / ${num(sq)} = ${num(m / sq)}`, `θ = ${num(Math.acos(m / sq) / RAD)}°`] },
        { value: 90 - angle, why: "That is the angle to the plane across the field. The part along the field belongs to the cosine.", mistake: "wrong-power", work: [`sin θ = ${num(m / Math.sqrt(sq))}`, `θ = ${num(90 - angle)}°`] },
        { value: angle * RAD, why: "That is the angle in radians. The question asks for degrees.", mistake: "lost-number", work: [`θ = ${num(angle * RAD)}`] },
      ],
      typed: { unit: "°", hint: "How long is the arrow, and how much of it lies along the field? The cosine compares the two." },
      solution: [`The length of the arrow is √(j (j + 1)) = √${num(sq)} = ${num(Math.sqrt(sq))}.`, `Along the field it has ${half(m)}.`, `So cos θ = ${m} / ${num(Math.sqrt(sq))} = ${num(m / Math.sqrt(sq))}, and θ = ${num(angle)}°.`],
      sense: kind === 0 ? (j < 1 ? "For j = ½ the arrow is never closer than this. It is hardly lined up at all." : j > 5 ? "The larger j is, the closer it can come. A toy top comes as close as you can see." : "Still far from lined up, and this is the best it can do.") : "This is only a picture. Nobody can say which way the part across the field points.",
      proof: () => Math.atan(Math.sqrt(3 * meanSquare(j) - m * m) / m) / RAD,
    };
  }
  if (kind === 2) {
    const j = r.pick([10, 20, 30, 50, 80, 100, 150, 200, 300, 500, 1000]), angle = Math.atan(1 / Math.sqrt(j)) / RAD, back = r.chance(0.5), thing = r.pick(["A large molecule", "A cluster of atoms", "A big molecule in a cold gas"]);
    if (back) return {
      question: `${thing} turns with a large number j. On its highest rung its arrow leans only ${num(angle)}° away from the line. About how large is j?`,
      right: { value: j, why: `On the highest rung j lies along the line and √j across, so tan θ = 1/√j. That gives j = 1 / tan² ${num(angle)}° = ${num(j)}.` },
      wrong: [
        { value: Math.sqrt(j), why: "That is the root of j. The tangent goes as one over the root, so it has to be squared.", mistake: "stopped-early", work: [`1 / tan ${num(angle)}° = ${num(Math.sqrt(j))}`] },
        { value: 2 * j, why: "Then the part across would have to be the root of 2j. It is J² − J_z² = j (j + 1) − j², and that is j.", mistake: "lost-number", work: [`2 / tan² ${num(angle)}° = ${num(2 * j)}`] },
        { value: 90 / angle, why: "The angle does not shrink evenly with j. It goes with one over the root.", mistake: "wrong-power", work: [`90 / ${num(angle)} = ${num(90 / angle)}`] },
      ],
      typed: { unit: "", hint: "On the highest rung J_z = j. How much is left across? Use J² = j (j + 1)." },
      solution: ["On the highest rung there is j along the line.", "Across it there is J² − J_z² = j (j + 1) − j² = j, so the part across is √j long.", `tan θ = √j / j = 1/√j. Here tan ${num(angle)}° = ${num(Math.tan(angle * RAD))}.`, `So √j = ${num(Math.sqrt(j))}, and j is about ${num(j)}.`],
      sense: "A toy top has a j beyond 10³⁰. Its smallest angle is far too small ever to be seen.",
      proof: () => solve((x) => Math.acos(x / Math.sqrt(x * (x + 1))) / RAD - angle, 0.5, 5000),
    };
    return {
      question: `${thing} turns with j = ${num(j)}. How close can its arrow come to the line of the field? Give the smallest angle, in degrees.`,
      right: { value: angle, why: `On the highest rung ${num(j)} units lie along the field and √${num(j)} = ${num(Math.sqrt(j))} across. tan θ = ${num(1 / Math.sqrt(j))}, so θ = ${num(angle)}°.` },
      wrong: [
        { value: 0, why: "Never quite. J² is j (j + 1) and not j², so a part always lies across.", mistake: "plain-arrow", work: [`cos θ = ${num(j)} / ${num(j)} = 1, so θ = 0`] },
        { value: Math.atan(1 / j) / RAD, why: "The part across is √j units long, not one unit.", mistake: "wrong-power", work: [`tan θ = 1 / ${num(j)}`, `θ = ${num(Math.atan(1 / j) / RAD)}°`] },
        { value: angle * RAD, why: "That is in radians.", mistake: "lost-number", work: [`θ = ${num(angle * RAD)}`] },
      ],
      typed: { unit: "°", hint: "How much is along the field on the highest rung, and how much is left across?" },
      solution: [`On the highest rung ${num(j)} units lie along the field.`, `Across it there is J² − J_z² = j (j + 1) − j² = j = ${num(j)}, so √${num(j)} = ${num(Math.sqrt(j), 4)} units.`, `tan θ = ${num(Math.sqrt(j), 4)} / ${num(j)} = ${num(1 / Math.sqrt(j))}, and θ = ${num(angle)}°.`],
      sense: "For j = ½ the smallest angle is 54.7°. With growing j the atom turns bit by bit into the top you know.",
      proof: () => Math.acos(j / Math.sqrt(j * (j + 1))) / RAD,
    };
  }
  const j = r.pick([1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5]), shares = rungs(j), top = r.pick(j === 1 ? [1] : [1, 2]), gone = shares.slice(0, top), left = shares.slice(top), mean = left.reduce((a, m) => a + m * m, 0) / left.length;
  const atom = r.pick(["Some atoms", "Certain ions", "The atoms of a beam"]);
  return {
    question: `${atom} with j = ${half(j)} are spread evenly over all their rungs. A filter takes out ${top === 1 ? "those on the highest rung" : "those on the two highest rungs"}. What is now the average of J_z², in units of ħ², over the atoms that are left?`,
    right: { value: mean, why: `Left are the rungs ${left.map(half).join(", ")}. The average of their squares is ${num(left.reduce((a, m) => a + m * m, 0))} / ${left.length} = ${num(mean)}.` },
    wrong: [
      { value: (j * (j + 1)) / 3, why: "That is the average over all rungs. The filter has changed the crowd, and now the directions are no longer alike.", mistake: "stopped-early", work: [`${j} × ${j + 1} / 3 = ${num((j * (j + 1)) / 3)}`] },
      { value: left.reduce((a, m) => a + m * m, 0) / shares.length, why: `You divided by the old number of rungs. Only ${left.length} ${left.length === 1 ? "is" : "are"} left.`, mistake: "rungs-and-steps", work: [`${num(left.reduce((a, m) => a + m * m, 0))} / ${shares.length} = ${num(left.reduce((a, m) => a + m * m, 0) / shares.length)}`] },
      { value: (left.reduce((a, m) => a + m, 0) / left.length) ** 2, why: "You averaged first and squared afterward. Then rungs above and below zero cancel. Square each one first.", mistake: "opposites-cancel", work: [`The average rung is ${num(left.reduce((a, m) => a + m, 0) / left.length)}`, `Squared: ${num((left.reduce((a, m) => a + m, 0) / left.length) ** 2)}`] },
    ],
    typed: { unit: "ħ²", hint: "Write down the rungs that are left, square each of them, and take the average." },
    solution: [`All the rungs are ${list(j)}. The filter removes ${gone.map(half).join(" and ")}.`, `Left are ${left.map(half).join(", ")}, with the squares ${left.map((m) => num(m * m)).join(", ")}.`, `Their sum is ${num(left.reduce((a, m) => a + m * m, 0))}, and shared by ${left.length} that is ${num(mean)}.`],
    sense: `In the full crowd it was ${num((j * (j + 1)) / 3)}, a third of j (j + 1). After sorting, the field's direction is special, and the third no longer holds.`,
    proof: () => { const n = shares.length, whole = (j * (j + 1) * n) / 3; return (whole - gone.reduce((a, m) => a + m * m, 0)) / (n - top); },
  };
};

/* ---------- 8. Steps of energy ---------- */

/** The work, in J, that it takes to turn a magnet around against the twist μ B sin θ, from one part along the field to another. */
const turning = (mu: number, field: number, from: number, to: number) => { const a = Math.acos(from), b = Math.acos(to); return area((x) => mu * field * Math.sin(x), a, b, 4000); };
const EV = 1.602e-19;

const steps = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const [atom, g, j] = r.pick(ATOMS), B = r.pick([0.2, 0.5, 1, 1.5, 2, 3, 5, 10]), kind = r.int(0, 3), step = MEV * g * B, f = PER_G * g * B;
    if (kind === 0) return either(r, {
      question: `${capital(an(atom))} atom has g = ${g}. One Bohr magneton in 1 tesla is worth 0.058 thousandths of an electronvolt. How far apart are neighboring levels of this atom in a field of ${B} tesla?`,
      right: { value: step, why: `One step is g μ_B B: ${g} × 0.058 × ${B} = ${num(step)} thousandths of an eV.` },
      wrong: [
        { value: MEV * B, why: "The g is missing. It says how strong a magnet belongs to one unit of angular momentum.", mistake: "other-case", work: [`0.058 × ${B} = ${num(MEV * B)}`] },
        { value: step * 2 * j, why: "That is from the lowest level to the highest. The question asks for one step.", mistake: "rungs-and-steps", work: [`${num(step)} × ${num(2 * j)} = ${num(step * 2 * j)}`] },
        { value: (MEV * B) / g, why: "Turned over. A larger g is a stronger magnet, and it costs more to turn it.", mistake: "wrong-power", work: [`0.058 × ${B} / ${g} = ${num((MEV * B) / g)}`] },
        { value: MEV * g, why: `That is the step in 1 tesla.`, mistake: "stopped-early", work: [`0.058 × ${g} = ${num(MEV * g)}`] },
      ],
      typed: { unit: "thousandths of an eV", hint: "U = g μ_B B × (J_z/ħ), and from rung to rung J_z changes by one unit." },
      solution: ["The energy is g μ_B B times the number of the rung.", "Neighboring rungs differ by one, so one step is g μ_B B.", `${g} × 0.058 × ${B} = ${num(step)} thousandths of an electronvolt.`],
      sense: "The jostling of heat at room temperature has about 25 of these units. So the steps are small.",
      proof: () => ((g * MOMENT * B) / EV) * 1000,
    });
    if (kind === 1) return either(r, {
      question: `A photon of 14 billion swings a second lifts an atom with g = 1 by one step in 1 tesla. What frequency does it take for ${an(atom)} atom, with g = ${g}, in ${B} tesla?`,
      right: { value: f, why: `The step goes with g and with B: 14 × ${g} × ${B} = ${num(f)} billion swings a second.` },
      wrong: [
        { value: PER_G * B, why: "The g is missing.", mistake: "other-case", work: [`14 × ${B} = ${num(PER_G * B)}`] },
        { value: f * 2 * j, why: "That photon would climb the whole ladder at once. One step is enough, and all steps are alike.", mistake: "rungs-and-steps", work: [`${num(f)} × ${num(2 * j)} = ${num(f * 2 * j)}`] },
        { value: (PER_G * g) / B, why: "Turned over. In a stronger field the levels fan out, and the photon must swing faster.", mistake: "wrong-power", work: [`14 × ${g} / ${B} = ${num((PER_G * g) / B)}`] },
        { value: PER_G * g, why: "That is for 1 tesla.", mistake: "stopped-early", work: [`14 × ${g} = ${num(PER_G * g)}`] },
      ],
      typed: { unit: "GHz", hint: "A billion swings a second is 1 GHz. How does one step of the ladder go with g and with B?" },
      solution: ["A photon brings the energy h f, and that has to be one step, g μ_B B.", "For g = 1 in 1 tesla it is 14 billion swings a second.", `Here it is 14 × ${g} × ${B} = ${num(f)} billion a second, or ${num(f)} GHz.`],
      sense: "It is also the rate at which the atom circles around the field. Top and ladder agree.",
      proof: () => turning(g * MOMENT, B, 0.5, -0.5) / PLANCK / 1e9,
    });
    if (kind === 2) {
      const [who, rate, unit] = r.chance(0.5) ? [r.pick(["The spin of an electron", "The spin of a free electron in a crystal"]), 28 * B, "billion"] as const : ((q) => [`The spin of ${an(q[0])} nucleus`, q[1] * B, "million"] as const)(r.pick(NUCLEI.filter((q) => q[3] === 0.5))), say = (x: number) => `${num(x)} ${unit} swings a second`;
      return {
        question: `${who} circles ${num(rate)} ${unit} times a second around a field of ${B} tesla. It has only two levels, up and down. Which photon lifts it from the lower one to the upper?`,
        right: { text: `One with ${say(rate)}`, value: rate, why: "One step of energy is ħ times the rate of circling. So the photon swings just as often as the spin goes around." },
        wrong: [
          { text: "That cannot be said, for circling has nothing to do with levels", value: "unknown", why: "Both come from g (q/2m) B. The top and the ladder are two views of one thing.", mistake: "two-views" },
          { text: `One with ${say(rate / 2)}`, value: rate / 2, why: "From the middle to the upper level it would be half a step. But the lower level lies just as far below, so it is a whole step.", mistake: "rungs-and-steps", work: [`½ × ${num(rate)} = ${num(rate / 2)}`] },
          { text: `One with ${say(rate * TURN)}`, value: rate * TURN, why: "A 2π too many. Turns a second go with swings a second, and radians a second with radians a second.", mistake: "lost-number", work: [`2π × ${num(rate)} = ${num(rate * TURN)}`] },
        ],
        solution: ["The spin circles at the rate ω = g (q/2m) B.", "From rung to rung its angular momentum along the field changes by ħ, so its magnet changes by g (q/2m) ħ. Times B, that is one step of energy: ħ ω.", `A photon brings h f = ħ ω. So f is the number of turns a second, ${num(rate)} ${unit}.`],
        sense: "Change the field, and both change together. The number of swings tells you how fast the spin circles, without looking.",
        proof: () => (unit === "billion" ? turning(2 * MOMENT, B, 0.5, -0.5) / PLANCK / 1e9 : ((x) => byPhoton(x[2], x[3], B) / 1e6)(NUCLEI.find((x) => Math.abs(x[1] * B - rate) < 1e-9)!)),
      };
    }
    const F = r.pick([5.6, 9.5, 14, 28, 35, 42, 70, 94, 140]), field = F / (PER_G * g);
    return either(r, {
      question: `A microwave source gives photons of ${num(F)} billion swings a second. In what field do they lift ${an(atom)} atom, with g = ${g}, by exactly one step? For g = 1 the step takes 14 billion a second in each tesla.`,
      right: { value: field, why: `This atom takes 14 × ${g} = ${num(PER_G * g)} billion a second for each tesla, and ${num(F)} / ${num(PER_G * g)} = ${num(field)} T.` },
      wrong: [
        { value: F / PER_G, why: "The g is missing. This atom's levels fan out with their own g.", mistake: "other-case", work: [`${num(F)} / 14 = ${num(F / PER_G)}`] },
        { value: (F * g) / PER_G, why: "The g went to the wrong side. A stronger magnet needs less field for the same step.", mistake: "wrong-power", work: [`${num(F)} × ${g} / 14 = ${num((F * g) / PER_G)}`] },
        { value: (PER_G * g) / F, why: "Turned over. Faster photons need a stronger field.", mistake: "wrong-power", work: [`${num(PER_G * g)} / ${num(F)} = ${num((PER_G * g) / F)}`] },
      ],
      typed: { unit: "T", hint: "How many billion swings a second does this atom need in 1 tesla?" },
      solution: [`In 1 tesla one step of this atom needs 14 × ${g} = ${num(PER_G * g)} billion swings a second.`, "The step goes evenly with the field.", `So the field is ${num(F)} / ${num(PER_G * g)} = ${num(field)} T.`],
      sense: "In practice one keeps the microwaves and slowly turns up the field until the atoms swallow them.",
      proof: () => solve((b) => (g * MOMENT * b) / PLANCK / 1e9 - F, 0, 100),
    });
  }
  if (level === 2) {
    const kind = r.int(0, 2), [atom, g, j] = r.pick(ATOMS), B = r.pick([0.2, 0.5, 1, 2, 3, 5]);
    if (kind === 0) return {
      question: `${capital(an(atom))} atom has j = ${half(j)} and g = ${g}. One Bohr magneton in 1 tesla is worth 0.058 thousandths of an electronvolt. How far is it from the lowest level to the highest in ${B} tesla?`,
      right: { value: 2 * j * MEV * g * B, why: `One step is ${g} × 0.058 × ${B} = ${num(MEV * g * B)}, and from bottom to top there are 2j = ${2 * j} of them.` },
      wrong: [
        { value: (2 * j + 1) * MEV * g * B, why: `There are ${2 * j + 1} levels, but only ${2 * j} ${j === 0.5 ? "gap" : "gaps"} between them.`, mistake: "rungs-and-steps", work: [`${2 * j + 1} × ${num(MEV * g * B)} = ${num((2 * j + 1) * MEV * g * B)}`] },
        { value: j * MEV * g * B, why: "That is from the middle to the top. The ladder goes just as far down.", mistake: "rungs-and-steps", work: [`${j} × ${num(MEV * g * B)} = ${num(j * MEV * g * B)}`] },
        { value: 2 * j * MEV * B, why: "The g is missing.", mistake: "other-case", work: [`${2 * j} × 0.058 × ${B} = ${num(2 * j * MEV * B)}`] },
        { value: MEV * g * B, why: "That is one step.", mistake: "stopped-early", work: [`${g} × 0.058 × ${B} = ${num(MEV * g * B)}`] },
      ],
      typed: { unit: "thousandths of an eV", hint: "How large is one step? How many steps lie between bottom and top?" },
      solution: [`One step is g μ_B B = ${g} × 0.058 × ${B} = ${num(MEV * g * B)} thousandths of an eV.`, `The rungs go from ${half(j)} to −${half(j)}, and that is ${2 * j} ${j === 0.5 ? "step" : "steps"}.`, `${2 * j} × ${num(MEV * g * B)} = ${num(2 * j * MEV * g * B)} thousandths of an eV.`],
      sense: `Without the field all ${2 * j + 1} levels lie on top of each other.`,
      proof: () => (turning(g * j * MOMENT, B, 1, -1) / EV) * 1000,
    };
    if (kind === 1) {
      const f = round(PER_G * g * B), got = f / (PER_G * B);
      return {
        question: `In ${B} tesla certain atoms swallow microwaves of ${num(f)} billion swings a second, and climb one step of their ladder. For g = 1 it would be 14 billion a second in each tesla. What is the g of these atoms?`,
        right: { value: got, why: `With g = 1 it would take 14 × ${B} = ${num(PER_G * B)} billion a second. They need ${num(f)}, so g = ${num(f)} / ${num(PER_G * B)} = ${num(got)}.` },
        wrong: [
          { value: f / PER_G, why: `The field of ${B} tesla has to be divided out too.`, mistake: "stopped-early", work: [`${num(f)} / 14 = ${num(f / PER_G)}`] },
          { value: (PER_G * B) / f, why: "Turned over. A larger g needs faster photons.", mistake: "wrong-power", work: [`${num(PER_G * B)} / ${num(f)} = ${num((PER_G * B) / f)}`] },
          { value: got / 2, why: "You compared with 28, which is pure spin and already has g = 2 in it.", mistake: "other-case", work: [`${num(f)} / (28 × ${B}) = ${num(got / 2)}`] },
        ],
        typed: { unit: "", hint: "What frequency would an atom with g = 1 need in this field?" },
        solution: ["The photon brings h f, and one step is g μ_B B.", `With g = 1 the step in ${B} tesla would take 14 × ${B} = ${num(PER_G * B)} billion swings a second.`, `The atoms need ${num(f)}, so g = ${num(f)} / ${num(PER_G * B)} = ${num(got)}.`],
        sense: got > 1.95 && got < 2.05 ? "A g of 2 says: pure spin." : got < 1 ? "Below 1. Spin and orbit stand against each other here." : "Neither 1 nor 2. It is a mixture of orbit and spin.",
        proof: () => solve((q) => turning(q * MOMENT, B, 0.5, -0.5) / PLANCK / 1e9 - f, 0, 20),
      };
    }
    const m = r.pick(rungs(j).filter((x) => x !== 0)), U = m * g * MEV * B;
    return {
      question: `The energy of an atom in a field is U = g μ_B B × (J_z/ħ), counted from the level without a field. ${capital(an(atom))} atom, g = ${g}, stands on the rung ${half(m)}. What is its energy in ${B} tesla? One Bohr magneton in 1 tesla is 0.058 thousandths of an eV.`,
      right: { value: U, why: `${g} × 0.058 × ${B} × ${m < 0 ? `(${num(m)})` : num(m)} = ${num(U)} thousandths of an eV.` },
      wrong: [
        { value: -U, why: "The sign turned around. The electron's charge is negative, so its magnet points against J. With J along the field the energy is high.", mistake: "lost-number", work: [`−μ B with μ along J: ${num(-U)}`] },
        { value: Math.sign(U) * g * MEV * B, why: `That is one step. The atom stands on the rung ${half(m)}.`, mistake: "stopped-early", work: [`${g} × 0.058 × ${B} = ${num(g * MEV * B)}`] },
        { value: m * MEV * B, why: "The g is missing.", mistake: "other-case", work: [`0.058 × ${B} × ${m < 0 ? `(${num(m)})` : num(m)} = ${num(m * MEV * B)}`] },
        { value: (m + j) * g * MEV * B, why: "You counted from the lowest level. The question counts from the level without a field, which lies in the middle.", mistake: "rungs-and-steps", work: [`Counted from the bottom: ${num(m + j)} × ${num(g * MEV * B)} = ${num((m + j) * g * MEV * B)}`] },
      ],
      typed: { unit: "thousandths of an eV", hint: "Put the rung in with its sign." },
      solution: [`One step is g μ_B B = ${g} × 0.058 × ${B} = ${num(g * MEV * B)} thousandths of an eV.`, `The rung is ${half(m)}, so U = ${num(g * MEV * B)} × ${m < 0 ? `(${num(m)})` : num(m)} = ${num(U)}.`, `${m > 0 ? "J points along the field, the magnet against it, and that is a high energy." : "J points against the field, the magnet along it, and that is a low energy."}`],
      sense: "The levels lie evenly above and below the old one, so their average has not moved.",
      proof: () => (turning(g * j * MOMENT, B, 0, -m / j) / EV) * 1000,
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [atom, g] = r.pick(ATOMS), T = r.pick([0.5, 1, 2, 4, 10, 20, 77, 300]), B = (0.0862 * T) / (MEV * g);
    return {
      question: `When is the field a match for heat? The energy of heat, kT, is 0.0862 thousandths of an electronvolt for each kelvin. In what field is one step of ${an(atom)} atom, with g = ${g}, as large as kT at ${T} K? One Bohr magneton in 1 tesla is 0.058 thousandths of an eV.`,
      right: { value: B, why: `kT is 0.0862 × ${T} = ${num(0.0862 * T)}, and one step in 1 tesla is ${g} × 0.058 = ${num(MEV * g)}. Divided: ${num(B)} T.` },
      wrong: [
        { value: B * g, why: "The g is missing in the step.", mistake: "other-case", work: [`${num(0.0862 * T)} / 0.058 = ${num(B * g)}`] },
        { value: 1 / B, why: "Turned over. More heat needs more field.", mistake: "wrong-power", work: [`${num(MEV * g)} / ${num(0.0862 * T)} = ${num(1 / B)}`] },
        { value: B / T, why: `That is for 1 K. At ${T} K the heat is ${T < 1 ? "smaller" : "larger"}.`, mistake: "stopped-early", work: [`0.0862 / ${num(MEV * g)} = ${num(B / T)}`] },
      ],
      typed: { unit: "T", hint: "Write both energies down: one step in B tesla, and kT at this temperature. When are they equal?" },
      solution: [`The heat: kT = 0.0862 × ${T} = ${num(0.0862 * T)} thousandths of an eV.`, `One step in B tesla: ${g} × 0.058 × B = ${num(MEV * g)} × B.`, `They are equal when B = ${num(0.0862 * T)} / ${num(MEV * g)} = ${num(B)} T.`],
      sense: B > 45 ? "No steady magnet in the world is that strong. So at this temperature heat wins, and atoms are hardly lined up." : "A laboratory can make such a field. So at this temperature the atoms can be lined up well. The next lesson does it.",
      proof: () => solve((b) => turning(g * MOMENT, b, 0.5, -0.5) - BOLTZMANN * T, 0, 1e5),
    };
  }
  if (kind === 1) {
    const B = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), [low, high, name] = r.pick([[2, 0.67, "sodium, at 589.6 billionths of a meter,"], [2, 0.67, "potassium, at 769.9 billionths of a meter,"], [2, 0.67, "rubidium, at 794.8 billionths of a meter,"], [0.67, 2, "aluminum, at 394.4 billionths of a meter,"]] as const), one = MEV * B, up = high / 2, down = low / 2, outer = 2 * (up + down) * one, inner = 2 * Math.abs(up - down) * one;
    return {
      question: `A line of ${name} comes from atoms that fall from an upper level with j = ½ and g = ${high} to a lower one with j = ½ and g = ${low}. In a field each level splits in two, so four different falls are possible. How far apart in energy are the two outermost of the four lines in ${B} tesla? One Bohr magneton in 1 tesla is 0.058 thousandths of an eV.`,
      right: { value: outer, why: `The upper level moves by ±${num(up)} and the lower by ±${num(down)} Bohr magnetons. The extreme falls differ from the old one by ±${num(up + down)}, so they are ${num(2 * (up + down))} × ${num(one)} = ${num(outer)} apart.` },
      wrong: [
        { value: inner, why: "Those are the two inner lines, where upper and lower level move the same way. The outer ones belong to levels that move in opposite directions.", mistake: "opposites-cancel", work: [`2 × (${num(Math.max(up, down))} − ${num(Math.min(up, down))}) × ${num(one)} = ${num(inner)}`] },
        { value: outer / 2, why: "That is from the old line to one of the outer ones. The other lies just as far on the other side.", mistake: "stopped-early", work: [`(${num(up)} + ${num(down)}) × ${num(one)} = ${num(outer / 2)}`] },
        { value: 2 * outer, why: "The rungs of j = ½ are ±½, so a level moves by g/2 Bohr magnetons, not by g.", mistake: "rungs-and-steps", work: [`2 × (${high} + ${low}) × ${num(one)} = ${num(2 * outer)}`] },
        { value: 2 * low * one, why: "You split only one of the two levels. A photon carries the difference of both.", mistake: "stopped-early", work: [`2 × ${low} × ${num(one)} = ${num(2 * low * one)}`] },
      ],
      typed: { unit: "thousandths of an eV", hint: "Draw both levels, each split in two. Which fall is the longest, and which the shortest?" },
      solution: ["On the rung ±½ an energy moves by ±g/2 Bohr magnetons times the field.", `The upper level moves by ±${num(up)}, the lower one by ±${num(down)}.`, `The longest fall starts at the raised upper level and ends at the lowered lower one: longer by ${num(up)} + ${num(down)} = ${num(up + down)}. The shortest is shorter by the same.`, `They are 2 × ${num(up + down)} × 0.058 × ${B} = ${num(outer)} thousandths of an eV apart.`],
      sense: "This is the riddle that Zeeman left: more lines than three, at places that no picture of orbits could explain. The spin with its g of 2 solved it.",
      proof: () => { const all = [0.5, -0.5].flatMap((a) => [0.5, -0.5].map((b) => ((high * a - low * b) * MOMENT * B * 1000) / EV)); return Math.max(...all) - Math.min(...all); },
    };
  }
  const F = r.pick([9.5, 34, 35, 94, 95]), [a, b] = r.pick([[2, 1.5], [2, 1.33], [2.65, 2], [2, 1.25], [2, 1.2], [1.5, 1.2], [2, 0.67], [1.5, 0.8]] as const), one = F / (PER_G * a), two = F / (PER_G * b);
  return {
    question: `A gas holds two kinds of atoms, one with g = ${a} and one with g = ${b}. Microwaves of ${num(F)} billion swings a second shine on it, and the field is slowly turned up from zero. First one kind swallows the waves, then the other. How many tesla lie between? For g = 1 a step takes 14 billion swings a second in each tesla.`,
    right: { value: two - one, why: `g = ${a} answers at ${num(F)} / ${num(PER_G * a)} = ${num(one)} T, and g = ${b} at ${num(F)} / ${num(PER_G * b)} = ${num(two)} T. The difference is ${num(two - one)} T.` },
    wrong: [
      { value: F / (PER_G * (a - b)), why: "You took the difference of the two g first. But g stands below the line, so each field has to be found by itself.", mistake: "wrong-power", work: [`${a} − ${b} = ${num(a - b)}`, `${num(F)} / (14 × ${num(a - b)}) = ${num(F / (PER_G * (a - b)))}`] },
      { value: two, why: "That is where the second kind answers. The question asks for the way between the two.", mistake: "stopped-early", work: [`${num(F)} / (14 × ${b}) = ${num(two)}`] },
      { value: one, why: "That is where the first kind answers. Now find the second and compare.", mistake: "stopped-early", work: [`${num(F)} / (14 × ${a}) = ${num(one)}`] },
      { value: (F * (a - b)) / PER_G, why: "The g went above the line. A stronger magnet needs less field for the same step.", mistake: "wrong-power", work: [`${num(F)} × ${num(a - b)} / 14 = ${num((F * (a - b)) / PER_G)}`] },
    ],
    typed: { unit: "T", hint: "At which field does each kind have a step of just this size?" },
    solution: ["The photon stays the same. Each kind answers when its step g μ_B B has just this size.", `g = ${a}: 14 × ${a} = ${num(PER_G * a)} billion for each tesla, so it answers at ${num(F)} / ${num(PER_G * a)} = ${num(one)} T.`, `g = ${b}: ${num(F)} / ${num(PER_G * b)} = ${num(two)} T.`, `Between them lie ${num(two - one)} T.`],
    sense: "The stronger magnet answers first, because it needs less field. This is how one tells kinds of atoms apart.",
    proof: () => solve((x) => (b * MOMENT * x) / PLANCK / 1e9 - F, 0, 1000) - solve((x) => (a * MOMENT * x) / PLANCK / 1e9 - F, 0, 1000),
  };
};

const ideas: Idea[] = [
  {
    id: "push-or-pull", name: "Pushed or pulled by a magnet", concept: true,
    spot: "Something that is not iron hangs, floats or cools near a strong magnet, and you are asked which way it goes, how strongly, or why.",
    teach: [
      "Hold two strong magnets with like poles facing, and you feel a push. Now think of a grape. It is no magnet. But when a magnet comes near, every atom in it turns into a very weak one, and always with the like pole toward the magnet that comes. So the grape is pushed away, whichever pole you hold out. This is diamagnetism. Everything has it, warm or cold.",
      "Some atoms are also small magnets from the start. Picture a crowd of compass needles that somebody keeps shaking. A field turns a few more of them its way than the other way, and then the thing is pulled in. This is paramagnetism. Less shaking leaves more of them in line: at half the temperature the pull is twice as strong.",
      "What you see is the sum of the two. Say the push is 12 and the pull is 24 at room temperature. That makes 12 inward. At twice the temperature the pull is only 12, and nothing is left over. Hotter still, and the thing is pushed.",
      "Both need a field that changes from place to place. In an even field each small magnet is pushed one way at one end and just as hard the other way at the other end.",
    ],
    see: {
      demo: { plot: "warmmagnet" },
      guess: "The crystal in this graph holds 5 percent of a magnetic salt. Read off where push and pull cancel. Then double the salt to 10 percent. Does that temperature go up, down, or stay?",
      saw: "It goes from 205 K up to 410 K, beyond the edge of the graph. With twice the salt the pull is twice as strong at every temperature, so it holds out against the same push up to twice the temperature. The flat line, the push, has not moved at all.",
    },
    plan: [
      "Ask whether the field changes from place to place. If it does not, there is no force.",
      "Ask whether the atoms are magnets by themselves. If not, only the push is there.",
      "The push ignores the temperature. The pull goes as one over it, counted in kelvin.",
      "Add the two with their signs.",
    ],
    say: {
      ask: "A friend says: \"Magnets only work on iron.\" What do you tell your friend?",
      points: ["Every material answers, but most only very weakly", "In all atoms a field makes small magnets against itself, so things are pushed away", "Atoms that are magnets already are lined up and pulled in, more strongly in the cold", "Iron is a special case and many thousands of times stronger"],
      model: "Magnets work on everything, only so weakly that you do not notice. A field turns every atom into a tiny magnet against itself, so a grape or a drop of water is gently pushed away. Some atoms are small magnets already. The field lines them up, and they are gently pulled in, more strongly when it is cold. Iron does something of its own that is many thousands of times stronger.",
    },
    step: "Everything is, a little",
    before: { lesson: "dipoles", what: "why a pair of opposite poles feels a net force only in a field that changes from place to place" },
    make: mix(moves),
  },
  {
    id: "turning-makes-moment", name: "Turning charge, turning mass",
    spot: "You know how much something turns, or how a charge goes around, and are asked how strong a magnet it is, or the other way around.",
    teach: [
      "Watch one charged thing on its circle and keep two books. In the first book you write how much mass goes around: that is the angular momentum, m v r. In the second you write how much charge goes around: that is the magnet, current times area, q v r / 2. It is the same motion in both books. So the one is the other times q/2m, whatever the size of the circle and the speed.",
      "Small numbers: 3 coulombs on 2 kilograms make q/2m = 3/4. Then 8 units of angular momentum always mean 6 units of magnet, on a small fast circle as well as on a large slow one. An electron has a huge charge for its mass, 8.79 × 10¹⁰ in place of 3/4. A proton has 1,836 times the mass, so it is a far weaker magnet.",
      "Spin has a second book that does not fit the first: for the same angular momentum it is twice the magnet. So we write a number g into the rule, μ = g (q/2m) J. For an orbit g is 1, for the spin of an electron 2, and a whole atom has its own.",
      "The charges in a thing may add up to zero, and it can still be a magnet. What counts is not how much charge there is but how much of it goes around how large an area.",
    ],
    see: {
      demo: { plot: "magnetlevels" },
      guess: "Set g to 1 and the field to 1 tesla, and read off the photon that climbs one step. Now raise g to 2, with the same angular momentum. What will happen to the photon?",
      saw: "It goes from 14.0 to 28.0 GHz. With g = 2 the same turning is twice the magnet, so it costs twice the energy to turn it by one step.",
    },
    plan: [
      "Ask what turns: an electron, a proton, or a charged thing. Take its own charge and mass.",
      "Ask whether it is an orbit, a spin or a mixture, and find g.",
      "Put it in: μ = g (q/2m) J. For electrons count in Bohr magnetons, one for each unit ħ.",
      "With several parts, turn each one into a magnet first, and only then add them with their signs.",
    ],
    say: {
      ask: "A neutron has no charge. How can it be a magnet?",
      points: ["A magnet needs charge that goes around, not charge left over", "Inside there are plus and minus parts that add up to zero", "They do not move alike, so their magnets do not cancel", "A spinning disc with plus on the rim and minus near the hub does the same"],
      model: "No charge in total does not mean no charges inside. Take a spinning disc with plus charge on its rim and as much minus charge near the hub. Together that is zero, but the rim sweeps a much larger area, so a magnet is left over. In the neutron the parts are quarks. Their charges add up to zero, and their spins and motions do not cancel in the same way.",
    },
    step: "A circling charge is a magnet",
    before: { lesson: "rotation", what: "angular momentum, and why it is mass times speed times distance from the center" },
    make: moment,
  },
  {
    id: "circling-rate", name: "Circling around the field",
    spot: "An atom, a nucleus or a muon with spin is in a steady field, and you are asked how fast it circles, at what angle it stands, or what the rate tells you.",
    teach: [
      "Spin a toy top and let it lean. Gravity twists it all the time and wants to tip it over, and yet it does not fall. Its axis walks around the upright line, always at the same lean. A twist moves the axis of a spinning thing sideways. An atomic magnet in a field does the same. It walks around the direction of the field and gets no nearer.",
      "How fast? Take an arrow of length 10 that leans at 30°. Its tip is 5 away from the axis. Let the twist at that angle move the tip by 10 in each second. Ten on a circle of radius 5 makes 2 radians a second. Now let it lie at 90°. The tip is 10 away, and the twist is twice as strong, 20 in each second. Again 2 radians a second. The angle drops out.",
      "What stays is the magnet over the angular momentum, times the field: ω = μ B / J = g (q/2m) B. So count the turns and you know the field, or in a known field you know g. In 1 tesla the spin of an electron makes 28 billion turns a second and a proton 42.6 million.",
    ],
    see: {
      demo: { plot: "muonturn" },
      guess: "A muon is a short-lived relative of the electron, and when it dies it throws out an electron, mostly along its spin. The waves in the counter show its spin going around. In 5 thousandths of a tesla one turn takes 1.48 millionths of a second. What will it take in twice the field?",
      saw: "0.74 millionths, half as long. The rate goes evenly with the field. With no field the waves are gone, and only the slow dying out of the muons is left.",
    },
    plan: [
      "Whose spin is it? Take the rate for 1 tesla that belongs to it, or work it out from g (q/2m).",
      "Multiply by the field in tesla. The angle and the length of the arrow do not come in.",
      "Decide whether turns or radians are asked. One turn is 2π radians.",
      "If it should tip toward the field, ask who takes its energy.",
    ],
    say: {
      ask: "Why does an atomic magnet in empty space not swing into line with the field, as a compass needle does?",
      points: ["The atom has angular momentum, like a spinning top", "The twist of the field moves its arrow sideways, not toward the field", "Its energy depends on the angle, so to line up it must give energy away", "A needle has friction for that, and the lone atom has nobody"],
      model: "The atom spins, so it behaves like a top and not like a needle. The field twists it, but that moves its axis sideways, and so it circles around the field at a fixed angle. To line up it would have to lose energy, because its energy depends on the angle. A compass needle loses it by friction. An atom alone in space has nobody to give it to, so it goes on circling.",
    },
    step: "A magnet that spins does not just turn over",
    before: { lesson: "gyroscopes", what: "why a spinning wheel answers a twist by moving sideways" },
    make: circling,
  },
  {
    id: "fighting-the-change", name: "The push made in every atom",
    spot: "A field is switched on, and you are asked what extra motion or magnetism the electrons get, which way it points, or how large an atom is.",
    teach: [
      "Push a strong magnet toward a copper ring that hangs on a thread, and the ring swings away. While the field grows, an electric field drives a current around the ring, and that current makes a magnet against yours. Hold the magnet still and the current dies, because copper resists. Now imagine a ring without any resistance. The current would stay, and so would the push. An electron's circle in an atom is such a ring.",
      "How much does one electron gain? A growing field through a circle of radius r pushes along the circle with a strength that goes with r. The arm on which it pushes is also r. So the gain goes with r²: angular momentum q r² B / 2, and as a magnet q² r² B / 4m. Only the final field counts. Switch it on slowly, and the push is weaker but lasts longer.",
      "The sign is always against the field, for every electron, whichever way it was going. One gets faster and one slower, and both changes point the same way. So they add up over all the electrons.",
      "An electron spread over a ball has only two of its three directions across the field. That turns the quarter into a sixth. In 1 tesla the gain is a few millionths of a Bohr magneton.",
    ],
    see: {
      demo: { plot: "warmmagnet" },
      guess: "Set the salt to 0, so that only the plain crystal is left, with no atoms that are magnets by themselves. How will the push change between 50 K and 400 K?",
      saw: "Not at all. The line is flat at −12 millionths. The push depends on the charge, the mass and the size of the electrons' paths, and heat reaches none of them.",
    },
    plan: [
      "Is it a flat circle across the field, or a ball? Take q²/4m or q²/6m.",
      "Multiply by r² and by B. Square the power of ten of the distance as well.",
      "Give it a minus: it always points against the field.",
      "Multiply by the number of electrons that take part. Leave the temperature out.",
    ],
    say: {
      ask: "In helium the two electrons cancel each other's magnetism. Why is helium still pushed away by a magnet?",
      points: ["Their own magnets do cancel", "While the field is switched on, each electron gets an extra bit of circling", "The extra bit always works against the field, whichever way the electron was going", "So the extra bits add up, and nothing in the atom wears them away"],
      model: "Before the magnet comes, the two cancel. While its field grows, an electric field in circles changes the motion of both. For each of them the change makes a small magnet against the field, no matter how it was moving before. So these two pieces do not cancel, they add up. Nothing rubs inside an atom, so they stay as long as the field does, and the atom is pushed toward the weaker field.",
    },
    step: "Pushed away: how it works",
    before: { lesson: "induction", what: "how a changing magnetic field makes an electric field in circles, and which way it drives a current" },
    make: against,
  },
  {
    id: "from-a-carousel", name: "The atom seen from a carousel",
    spot: "A whole atom with many electrons is in a weak field, light from atoms splits in a field, or a rate of q B / 2m comes in.",
    teach: [
      "Film an atom with a camera that slowly turns. On the film all electrons seem to be pushed sideways a little, because the camera turns under them. The faster an electron runs, the larger this seeming push: 2 m v ω. Now switch on a magnetic field. It pushes sideways too, and again the more, the faster an electron runs: q v B.",
      "So let the camera turn just fast enough that one undoes the other: 2 m v ω = q v B. The speed drops out, and ω = q B / 2m. On that film no field is to be seen, for any electron, fast or slow, near or far. The pushes between the electrons look the same as before, since the camera does not change distances.",
      "Take the camera away, and you know what really happens. The whole atom does what it always did, and is carried around at this rate, 14 billion turns a second in 1 tesla. An electron that circles the same way gains that much, one that circles the other way loses it. In the light of the atoms this shows as extra lines on both sides.",
      "There is one condition: the turning must be slow compared with the electrons' own. They make some 10¹⁵ turns a second or more, so in every laboratory it is.",
    ],
    see: {
      demo: { plot: "magnetlevels" },
      guess: "Set j to 1 and g to 1, a pure orbit, and the field to 1 tesla. An atom's orbits are carried around 14 billion times a second in this field. What photon will climb one step of the ladder?",
      saw: "One of 14.0 GHz, just the rate of the carousel. Raise the field to 2 tesla and both become 28. The carousel and the ladder tell the same story.",
    },
    plan: [
      "Make sure that all the moving particles have the same charge for their mass, and that the field is weak.",
      "Turn at ω = q B / 2m. For electrons that is 14 billion turns a second for each tesla.",
      "Seen from there nothing has changed. Seen from the ground, add this turning to everything.",
      "For spins take twice the rate.",
    ],
    say: {
      ask: "A xenon atom has 54 electrons that all push on each other. How can one say what a weak field does to them without a computer?",
      points: ["Seen from something that turns, moving things feel a seeming sideways push", "At the right rate it cancels the magnetic push for every electron", "The pushes between electrons depend only on distances, so they look the same", "So the atom does what it did before, and turns slowly as a whole"],
      model: "Look at the atom from a carousel. Things that move seem to be pushed sideways there, just as they are in a magnetic field. At the right rate the two cancel, and they do it for all the electrons at once, since all have the same charge and mass. Their pushes on each other look the same from there. So the atom goes on as if there were no field, and seen from the ground it slowly turns as a whole.",
    },
    step: "Look at it from a carousel",
    before: { lesson: "gyroscopes", what: "the Coriolis force that you feel when you walk on something that turns" },
    make: carousel,
  },
  {
    id: "old-physics-zero", name: "Why old physics has no magnets", concept: true,
    spot: "The question asks what classical physics says about magnets, what a magnetic force can and cannot do, or what our pictures have borrowed.",
    teach: [
      "Imagine a huge hall full of skaters who bump into each other all day. Let the rule of the place be that only effort decides how many skate in which way. Going left costs as much as going right, so as many go left as right. Now somebody adds a wind that never pushes forward or back but only turns everyone a little to the side. Nobody has to work more or less. So the count stays: as many left as right.",
      "Heat is such a rule. By Boltzmann the chance of a motion depends only on its energy. And a magnetic force is such a wind. It is always at a right angle to the motion, so it does no work and changes no energy. So with a field there are as many charges going one way as the other, just as without. No current is left, and so no magnet.",
      "This is exact, for any strength of the field, any heat and any material. So strict old physics has no magnets at all, not even weak ones. A note held to a refrigerator door shows that the world is different.",
      "What saves the magnets is that the turning inside an atom comes in fixed amounts, which heat cannot shift bit by bit. Our pictures took that for granted.",
    ],
    plan: [
      "Ask whether the thing has settled at some temperature. Only then does Boltzmann's rule hold.",
      "Ask whether the field changes the energy of a motion. A magnetic field does not.",
      "Then nothing changes: as much current one way as the other.",
      "If an argument does give magnetism, look for what it assumes: a turning of fixed size that never wears out.",
    ],
    say: {
      ask: "Why can one say that a refrigerator magnet proves quantum physics?",
      points: ["In the old physics heat shares out motions by their energy alone", "A magnetic force does no work, so it changes no energy", "Then as many charges go one way as the other, and there is no net current", "Real magnets need turning in fixed amounts that heat cannot wear down"],
      model: "In the old physics heat shares out all motions by their energy. A magnetic force pushes only sideways and does no work, so it changes no energy. Then just as many electrons go one way as the other, with a field or without, and no current is left to make a magnet. But the magnet is there, on the door, for years. So the electrons in it must have a turning in fixed amounts that heat cannot take away, and that is quantum physics.",
    },
    step: "Classical physics gives exactly zero",
    before: { lesson: "statistical-mechanics", what: "Boltzmann's rule: how energy and temperature set the chance of a state" },
    make: mix(zero),
  },
  {
    id: "rungs-and-length", name: "The ladder and the whole length",
    spot: "A number j is given or asked, together with values along a direction, a number of beams or levels, or the square J² of the whole angular momentum.",
    teach: [
      "Think of a house with an elevator that stops only at whole floors, one unit apart. It has as many floors above the ground as below, so it must look the same if you turn it upside down. There are two ways to build that. Either there is a floor at street level, and the stops are 2, 1, 0, −1, −2. Or the street lies halfway between two floors, and the stops are 1½, ½, −½, −1½. The top floor is j, and j is a whole number or a half more. From top to bottom there are 2j steps, and so 2j + 1 floors.",
      "An atom's angular momentum along any line is such an elevator. You find it on a floor, and never between two.",
      "Now the whole arrow. By Pythagoras J² = J_x² + J_y² + J_z². No direction is better than another, so each of the three gives the same on average. For j = 1 the floors are 1, 0 and −1, with the squares 1, 0 and 1. The average is ⅔. Three times that is 2, which is 1 × 2. In general it is j (j + 1).",
      "So the whole arrow is longer than its top floor. Even at the top some part lies across, and nobody can say which way.",
    ],
    see: {
      demo: { plot: "magnetlevels" },
      guess: "Each line in this graph is one rung. Set j to 1 and count the lines. Then set j to 1.5. How many will there be, and will one of them stay at zero?",
      saw: "For j = 1 there are three, and the middle one stays at zero. For j = 1.5 there are four, two above and two below, and none at zero. A half number has no rung in the middle.",
    },
    plan: [
      "Write the ladder: j, j − 1, and so on to −j. Count rungs or steps, whichever is asked.",
      "For the whole length use J² = j (j + 1), in units of ħ².",
      "For the part across, take the square of the rung away from J².",
      "Look whether the length or its square is asked, and take a root if needed.",
    ],
    say: {
      ask: "If j is the largest value along a line, why is J² not j² but j (j + 1)?",
      points: ["J² is the sum of the squares along three directions", "No direction is special, so on average the three are equal", "The average of the squared rungs, times three, gives j (j + 1)", "So the arrow is longer than its highest rung and never lies fully along the line"],
      model: "J² is the sum of three squares, one for each direction. No direction is special, so on average they are equal, and J² is three times the average of the squared rungs. For j = 1 the squares are 1, 0 and 1. The average is two thirds, and three times that is 2, not 1. So the whole arrow is longer than anything you can find along one line. Even on the highest rung some of it lies across.",
    },
    step: "Only certain directions",
    before: { lesson: "vectors", what: "how an arrow's parts and its whole length go together, by Pythagoras" },
    make: ladder,
  },
  {
    id: "energy-steps", name: "Levels that fan out",
    spot: "An atom with a given g is in a field, and the question is about energies, photons, microwaves, or lines of light that split.",
    teach: [
      "Hold a compass needle and turn it away from north. You have to do a little work, and the farther you turn it, the more. So a magnet's energy depends on how it stands in the field. A needle can stand at any angle and have any energy between the two ends.",
      "An atom can stand only on its rungs. So it can have only certain energies, one for each rung, evenly spaced: U = g μ_B B times the number of the rung. Without a field all rungs cost the same and lie on top of each other. Turn up the field, and they fan out like the ribs of a hand fan.",
      "Numbers: a Bohr magneton in 1 tesla is worth 0.058 thousandths of an electronvolt. With g = 2 the step is 0.116, and with g = 1.5 it is 0.087. The number j says how many steps there are, not how large they are.",
      "A photon that brings just one step, h f = g μ_B B, lifts the atom by one rung. That is 14 billion swings a second for each unit of g and each tesla. It is also the rate at which the atom circles, seen as a top. That is no accident: one step is ħ times that rate.",
    ],
    see: {
      demo: { plot: "magnetlevels" },
      guess: "Read off one step for j = 0.5 and g = 2 in 1 tesla. Now set j to 2, with the same g and the same field. Does the step get larger, smaller, or stay as it is?",
      saw: "It stays at 0.116 thousandths of an electronvolt, and the photon at 28.0 GHz. There are now five levels, so the whole fan is wider. But the distance between neighbors depends only on g and on the field.",
    },
    plan: [
      "One step is g μ_B B. As a photon that is 14 GHz times g times B.",
      "For a level, multiply the step by the number of its rung, with its sign.",
      "From bottom to top there are 2j steps.",
      "For a line of light take the difference of two levels, and let each move with its own g.",
      "Compare with kT to see whether heat cares.",
    ],
    say: {
      ask: "Why does one line in the light of an atom split into several when a magnet is switched on?",
      points: ["A line comes from a fall between two levels", "In a field each level splits into 2j + 1 levels, one for each rung", "They lie g μ_B B apart, with a g for each level", "So there are several falls with slightly different energies, and so several colors"],
      model: "Each line comes from atoms that fall from one level to another, and the photon carries the difference. In a field the atom's magnet can stand only on certain rungs, and each rung has a slightly different energy. So one level becomes several, close together. Now there are several possible falls, each with a slightly different energy, and that makes several lines with slightly different colors. The stronger the field, the farther apart they lie.",
    },
    step: "A ladder of energies",
    before: { lesson: "waves-and-particles", what: "photons with the energy h f, and levels in an atom" },
    make: steps,
  },
];

export const coach: LessonCoach = {
  lesson: "magnetism-of-matter", mistakes, ideas,
  questions: {
    // A frog can be made to float in the air above the middle of a very strong magnet.
    "17a903b": {
      idea: "push-or-pull", level: 2, options: [null, { mistake: "magnets-pull", work: ["Magnets act on iron. The frog reacts, so there must be iron in it."] }, { mistake: "magnets-pull", work: ["A frog has nothing to do with magnets, so gravity must have changed."] }],
      solution: [
        "Something holds the frog up against its weight, and nothing touches it. So the magnet must push on it.",
        "Which way? The field is strongest inside the magnet and fades upward. The frog is pushed up, so toward the weaker field.",
        "Pushed toward weak field: that is diamagnetic, and it is what water does. A frog is mostly water.",
        "Iron would be pulled the other way, down into the strong field.",
      ],
      sense: "The push on each atom is tiny, but so is the weight of each atom. In 16 tesla, with a field that fades by some 80 tesla in each meter, the two are equal.",
    },
    // How strong a magnet is an electron with one unit of angular momentum?
    "8ignfl": {
      idea: "turning-makes-moment", level: 1,
      typed: [
        { value: 18.54, why: "Twice as strong for the same angular momentum: that is how spin behaves. Here it is q/2m times one unit, with nothing more.", mistake: "other-case", work: ["2 × 1.055 × 8.79 = 18.54"] },
        { value: 92.7, why: "The digits are right and one power of ten is off. Add the powers: −34 + 10 = −24.", mistake: "lost-number", work: ["1.055 × 8.79 = 9.27", "read as 92.7 × 10⁻²⁴"] },
        { value: 8.33, why: "You divided the two numbers. The rule says angular momentum times q/2m.", mistake: "wrong-power", work: ["8.79 / 1.055 = 8.33"] },
        { value: 4.64, why: "The 2 under the line is already in the 8.79 × 10¹⁰. You halved a second time.", mistake: "lost-number", work: ["1.055 × 8.79 / 2 = 4.64"] },
      ],
      solution: ["A circling charge makes a magnet that goes with its angular momentum: μ = (q/2m) J.", "Here J is one unit, 1.055 × 10⁻³⁴ J·s, and q/2m is 8.79 × 10¹⁰.", "Digits: 1.055 × 8.79 = 9.27. Powers of ten: −34 + 10 = −24.", "So μ = 9.27 × 10⁻²⁴ A·m²."],
      sense: "Tiny, but a cubic centimeter of iron holds nearly 10²³ atoms with about two of these each. Lined up, they make a strong magnet.",
    },
    // A neutron has no electric charge, and yet it is a magnet.
    xvvidv: {
      idea: "turning-makes-moment", level: 2, options: [{ mistake: "opposites-cancel", work: ["No charge, so no current, so no magnet."] }, { mistake: "opposites-cancel", work: ["The charge is zero, so the mass must do it."] }, null],
      solution: ["All magnetism that we know belongs to charge: charge that goes around, or the spin of a charged particle.", "The neutron has no charge in total. But zero can also be a sum of plus and minus.", "Magnets do not add up like charges. A plus part and a minus part can move differently, and then their magnets do not cancel.", "So there must be charged parts inside."],
      sense: "A spinning disc with plus charge on the rim and minus charge near the hub is just such a thing: neutral, and still a magnet.",
    },
    // A proton circles 42.6 million times a second in a field of 1 tesla. How many times in the Earth's field?
    "1s2whdt": {
      idea: "circling-rate", level: 1,
      typed: [
        { value: 2.13, why: "The digits are right. A million times a millionth is 1, so it is 42.6 × 50 and nothing more.", mistake: "lost-number", work: ["42.6 × 50 = 2,130, read as thousands"] },
        { value: 852000, why: "You divided by 50. The Earth's field is 50 millionths of a tesla, so multiply the million by 50 millionths.", mistake: "wrong-power", work: ["42.6 million / 50 = 852,000"] },
        { value: 1400000, why: "That is the rate for the spin of an electron. A proton is far heavier and circles much more slowly.", mistake: "other-case", work: ["28 billion × 50 millionths = 1,400,000"] },
        { value: 13383, why: "A 2π came in. The 42.6 million already counts whole turns.", mistake: "lost-number", work: ["2,130 × 2π = 13,383"] },
      ],
      solution: ["The rate of circling is g (q/2m) B. It goes evenly with the field.", "In 1 tesla it is 42.6 million turns a second.", "The Earth's field is 50 millionths of a tesla, so the rate is 42.6 million × 50 millionths.", "A million times a millionth is 1. What is left is 42.6 × 50 = 2,130 turns a second."],
      sense: "A field 20,000 times weaker than 1 tesla, and a rate 20,000 times slower. Two thousand swings a second is a tone that you can hear.",
    },
    // One atomic magnet is alone in empty space, at 60° to a steady field.
    "95q5b1": {
      idea: "circling-rate", level: 2, options: [{ mistake: "like-a-compass", work: ["The field twists it toward its own direction, so after an hour it must be there."] }, null, { mistake: "runs-down", work: ["Everything that circles slows down in the end."] }],
      solution: ["The atom has angular momentum, so it behaves like a spinning top.", "The twist of the field stands at a right angle to its arrow. It moves the tip sideways, around the direction of the field, and never toward it.", "To get closer to the field it would have to lose energy, because its energy depends on the angle. Nobody is there to take it.", "Nothing rubs, so it does not slow down either. It still circles at 60°."],
      sense: "In an hour the spin of an electron in 1 tesla makes about 10¹⁴ turns, and the angle has not changed.",
    },
    // Two electrons circle in opposite directions, so their magnets cancel. A magnet comes near.
    chrcjw: {
      idea: "fighting-the-change", level: 2, options: [{ mistake: "opposites-cancel", work: ["The electrons go opposite ways, so the changes do too: plus and minus make zero."] }, null, { mistake: "one-effect", work: ["A magnet lines things up with its field and pulls them in."] }],
      solution: ["While the field grows, there is an electric field in circles around it, all one way around.", "It pushes the one electron along its path, and the other against its path. One gets faster, the other slower.", "More of one turning and less of the opposite turning change the total in the same way.", "By the rule of induction this change is against the field. So both extra pieces point against it, and they add up."],
      sense: "The formula shows it too: −q² r² B / 4m has the charge squared, and no letter for the direction of the electron.",
    },
    // What makes Larmor's theorem work for a complicated atom with many electrons?
    zzf576: {
      idea: "from-a-carousel", level: 2, options: [null, { mistake: "too-messy", work: ["Pushes between electrons would spoil it, so there must be none."] }, { mistake: "too-messy", work: ["So many electrons, and one short rule: then the field cannot do much."] }],
      solution: ["Seen from a carousel, every moving thing feels a seeming sideways push, 2 m v ω. In a field every moving charge feels a real one, q v B.", "They cancel when ω = q B / 2m. The speed has dropped out, and what is left is the charge over the mass.", "All electrons have the same charge for their mass. So one rate of turning does it for all of them at once.", "Their pushes on each other depend only on distances, and those look the same from a carousel."],
      sense: "Put one particle with another mass among them, and no single carousel would do for all.",
    },
    // Why can classical physics not explain any magnet?
    kkjks8: {
      idea: "old-physics-zero", level: 2, options: [{ mistake: "half-classical", work: ["If old physics fails here, a formula must be missing."] }, null, { mistake: "half-classical", work: ["The pictures gave nearly the right sizes, so only a little can be missing."] }],
      solution: ["Take a body that has settled at some temperature. By Boltzmann's rule the chance of any motion depends only on its energy.", "A magnetic force is always at a right angle to the motion. It does no work, so it changes no energy.", "So with the field every motion is as likely as without it: as many electrons go left as right.", "No net current is left, and so no magnetism, at any temperature and in any field."],
      sense: "Exactly zero is a strong statement. A real magnet on a real door contradicts it, and that is how one knows that something new is at work.",
    },
    // An atom has j = 2. What is J², in units of ħ²?
    "3jvvt8": {
      idea: "rungs-and-length", level: 2,
      typed: [
        { value: 4, why: "That is the square of the highest rung. The arrow never lies fully along z, so its whole square is larger.", mistake: "plain-arrow", work: ["2² = 4"] },
        { value: 2, why: "That is the average of J_z² alone. The two other directions have just as much, so take three times that.", mistake: "lost-number", work: ["(4 + 1 + 0 + 1 + 4) / 5 = 2"] },
        { value: 7.5, why: "You divided by 4. The rung 0 counts as well, so there are five.", mistake: "rungs-and-steps", work: ["10 / 4 = 2.5", "3 × 2.5 = 7.5"] },
        { value: 30, why: "You did not divide the sum of the squares by the five rungs.", mistake: "stopped-early", work: ["4 + 1 + 0 + 1 + 4 = 10", "3 × 10 = 30"] },
      ],
      solution: ["By Pythagoras J² is J_x² + J_y² + J_z².", "The five rungs 2, 1, 0, −1 and −2 have the squares 4, 1, 0, 1 and 4. Their sum is 10, and the average is 10 / 5 = 2.", "No direction is special, so x and y give the same on average: 3 × 2 = 6.", "The rule agrees: j (j + 1) = 2 × 3 = 6."],
      sense: "The arrow is √6 = 2.45 units long, but along any line you never find more than 2.",
    },
    // An electron's spin circles 28 billion times a second in 1 tesla, and a photon of 28 GHz lifts it.
    "15a1qyv": {
      idea: "energy-steps", level: 2, options: [{ mistake: "two-views", work: ["Turns a second and electronvolts are different things, so they have nothing to do with each other."] }, { mistake: "two-views", work: ["The numbers agree, so the one must be the cause of the other."] }, null],
      solution: ["As a top: the spin circles at the rate ω = g (q/2m) B.", "As a ladder: one step is g μ_B B, and μ_B is (q/2m) ħ. So the step is ħ × g (q/2m) B, which is ħ ω.", "A photon that brings this step has h f = ħ ω. So f is just the number of turns a second.", "Both come from the same combination g (q/2m) B. It is no coincidence."],
      sense: "It holds for a proton as well: 42.6 million turns a second in 1 tesla, and radio photons of 42.6 MHz.",
    },
  },
};
