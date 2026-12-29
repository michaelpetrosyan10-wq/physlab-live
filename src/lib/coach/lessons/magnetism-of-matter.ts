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
    thinking: "Every magnet you've held pulled on iron and steel and left everything else alone. So it seems a thing either sticks to a magnet or has nothing to do with it, and that only a second magnet could ever be pushed away. If something else happens near a magnet, there must be iron in it, or some other reason.",
    why: [
      "You can try this with a strong magnet. Push a grape onto each end of a drinking straw and hang the straw by a thread from its middle, away from any draft. Once it's still, bring the magnet close to one grape, and the grape slowly drifts away. Turn the magnet around, and it drifts away again.",
      "So even a grape feels a push, and it's the same for both poles. It's more than ten thousand times weaker than the pull on iron, which is why nobody notices it in the kitchen.",
    ],
    fix: "Expect every material to respond. Then ask how: gently away from the magnet, gently toward it, or with a leap like iron.",
    always: "Everything responds to a magnet. The question is which way, and how strongly.",
  },
  {
    id: "one-effect", habit: "names", name: "Took push and pull for one effect",
    thinking: "Both effects are weak, and both show up only near a strong magnet. So they look like a single property that's positive in some materials and negative in others, and you'd expect heat and cold to treat both the same.",
    why: [
      "Take a plain crystal and a blue copper salt and cool both to half their temperature, counted from absolute zero. The pull on the salt doubles, but the push on the crystal stays the same. One cause couldn't do both.",
      "The field makes the push itself, in every atom, out of electrons that were already going around. The pull needs atoms that are magnets before any field comes along. Then the field tries to line them up while heat keeps shaking them out of line.",
    ],
    fix: "Ask whether the atoms are magnets by themselves. If they are, there's a pull, and heat weakens it. The push doesn't depend on either one.",
    always: "The push is in every atom and ignores heat. The pull needs ready-made magnets and likes the cold.",
  },
  {
    id: "strong-is-enough", habit: "change", name: "A strong field is enough",
    thinking: "The stronger the magnet, the harder it pulls. That's what your hand tells you. But the field around every magnet you've held also fades quickly with distance, so you never got to feel those two things separately.",
    why: [
      "Lay a compass needle on a piece of cork floating in a bowl of water. The needle turns, but the cork doesn't drift north. The Earth's field is the same at both ends of the needle, so one end is pulled one way just as hard as the other end is pulled the other way.",
      "Something is left over only when the field is stronger at one end than at the other. So a force takes two things: a field that makes the little magnet or lines it up, and a change in that field from place to place.",
    ],
    fix: "Ask how much the field changes from one side of the object to the other. An even field can turn it, but there's no net pull.",
    always: "There's no net force unless the field changes from place to place.",
  },
  {
    id: "like-a-compass", habit: "everyday", name: "Expected it to line up like a compass",
    thinking: "A compass needle turns toward the field and comes to rest pointing along it. An atom is a small magnet too, so you'd expect it to do the same sooner or later, with the torque bringing it there.",
    why: [
      "A compass needle has friction and hardly any spin. With each swing it loses a little energy to the pin and the air, so in the end it comes to rest.",
      "A spinning top is different. Gravity keeps trying to tip it over, but it doesn't fall. It circles around the vertical, because the torque only turns its spin sideways. An atom is like that top. Its energy in the field depends on its angle, so as long as nothing takes energy from it, the angle can't change.",
    ],
    fix: "For a spinning magnet, a torque means sideways. Before you let it tip toward the field, say where its energy goes.",
    always: "The torque leads a spinning magnet around the field, not toward it.",
  },
  {
    id: "runs-down", habit: "everyday", name: "Expected it to wear out",
    thinking: "Swings come to rest, wheels stop, and the current in a wire ends when the battery is dead. So it seems that anything going around should slow down and stop, or fade away, unless something keeps driving it.",
    why: [
      "A wheel stops because of friction, and a current stops because of the resistance of the wire. Both take the energy away in tiny bits and turn it into heat.",
      "An atom in its lowest state has no tiny bits to give away. If its motion could wear out, every atom would have collapsed long ago, and you wouldn't have a chair to sit on.",
    ],
    fix: "Ask what could take the energy, and whether there's a lower level to drop to. If there isn't, the motion stays.",
    always: "There's no friction inside an atom, so what goes around keeps going around.",
  },
  {
    id: "opposites-cancel", habit: "direction", name: "Thought opposites always cancel",
    thinking: "Plus and minus, left and right: opposites cancel. That's true for two opposite charges, and for the magnets the two electrons had before. So it seems like it should be true for everything about the pair.",
    why: [
      "Picture two people on an escalator that isn't running, one walking up and one walking down. When it starts to run upward, one of them gets faster and the other slower, but both have gained the same speed upward. Their motions are opposite, but the changes are the same.",
      "Or take a spinning disc with plus charge on its rim and just as much minus charge near the hub. The charges add up to zero. But the rim goes around a much larger area, so the two currents don't make equal magnets.",
    ],
    fix: "Work out the exact quantity the question asks about, for each part and with its sign. Add only after that.",
    always: "Add up the thing you're asked for, not the thing that causes it.",
  },
  {
    id: "other-case", habit: "names", name: "Used the number of another case",
    thinking: "The rules for an orbit, a spin, an atom and a nucleus all look the same. The difference hides in one number, either g or the mass on the bottom. So it's easy to use a number that belongs somewhere else, or to leave out g because it looks like a detail.",
    why: [
      "Look at a single electron. Its spin has only half a unit of angular momentum, but it's as strong a magnet as a whole unit of orbit. That's twice what the rule for orbits gives you. So you have to ask for g every time: it's 1 for an orbit, 2 for an electron's spin, and a whole atom has its own.",
      "The mass matters just as much. In 1 tesla an electron's spin responds to microwaves at 28 GHz, while a proton, which is 1,836 times heavier, responds to radio waves at 42.6 MHz. If the mass made no difference, one transmitter would work for both.",
    ],
    fix: "First say what it is: an orbit, a spin or a mixture, and an electron or a nucleus. Then put its own g and its own mass into the rule, even when g is 1.",
    always: "Orbit or spin? Electron or nucleus? Then look up its g and its mass.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Guessed how one depends on the other",
    thinking: "You saw which quantities belong together. It's harder to remember how: proportional, with the square, not at all, or one going up as the other goes down. The first guess often comes from another rule that looks similar.",
    why: [
      "What an orbit gains in a field goes as r². One r comes from the electric field, which is stronger on a larger circle, and the other from the longer lever arm. So an electron twice as far out counts four times as much.",
      "But the rate of precession depends only on B. A larger angle means a larger torque, but the tip of the arrow then has just that much farther to go, so the angle drops out. Nobody can guess things like that, but you can check each one in a line.",
    ],
    fix: "Write down the rule and find the quantity that changes. Is it on the top or the bottom, and what's its power?",
    always: "Write down the rule, double one thing, and see what happens.",
  },
  {
    id: "plain-arrow", habit: "picture", name: "Treated it as an ordinary arrow",
    thinking: "An ordinary arrow can point any way it likes, and if you look along its own direction you find its full length. Every arrow you've ever drawn is like that, so you'd expect an atom's arrow to be the same.",
    why: [
      "Send silver atoms through a magnet that sorts them by how much they point up. Ordinary arrows would come out as one broad smear. What you really get is two sharp lines with nothing in between.",
      "The length is strange too. For j = 1 the rungs are 1, 0 and −1. Their squares are 1, 0 and 1, so the average is ⅔. All three directions are alike, so J² is 3 × ⅔ = 2 units. But along any one line you never find more than 1, and its square is only 1.",
    ],
    fix: "Along one direction, use the rungs j, j − 1 and so on down to −j. For the whole length, use j (j + 1). Keep the two apart.",
    always: "Along a line there are only rungs. The whole length squared is j times j plus 1.",
  },
  {
    id: "rungs-and-steps", habit: "sums", name: "Lost count of the rungs",
    thinking: "It's 2j steps from top to bottom, so 2j levels sounds right. Or you may have counted only the rungs above zero, or left out the one at zero because it looks like nothing at all.",
    why: [
      "A straight fence with 10 gaps between its posts has 11 posts. There's always one more post than there are gaps.",
      "Write out the rungs for j = 1, and you get 1, 0 and −1. That's three rungs, though it's only two steps from top to bottom. The rung at 0 is as real as the others. If you send a beam of these atoms through an uneven field, it splits into three, and the middle one goes straight on.",
    ],
    fix: "Write out the whole ladder, from j down to −j in steps of one. Then count rungs or steps, whichever the question asks for.",
    always: "Write out the ladder. There's always one more rung than there are steps.",
  },
  {
    id: "half-classical", habit: "limits", name: "Took our pictures for classical physics",
    thinking: "Circling charges, spinning tops and induced currents all look like ordinary classical physics, and they gave the right sizes. So if someone says classical physics fails here, you'd think it's only by a little: a missing formula, or a number that's slightly off.",
    why: [
      "Look at what our pictures took for granted. The electron circles forever with a fixed amount of angular momentum. In classical physics an orbit can have any size, heat can change it, and nothing keeps it going.",
      "Now be strict, and let heat share out all the motions by Boltzmann's rule. Then as many electrons go left as right, with the field or without it. The magnetism comes out as exactly zero, not a little less than the measured value.",
    ],
    fix: "Ask what each picture assumes without saying so. A fixed amount of angular momentum that never runs down is quantum physics.",
    always: "Fixed angular momentum that never wears out is borrowed from quantum physics.",
  },
  {
    id: "field-gives-energy", habit: "cause", name: "Let the magnetic force do work",
    thinking: "A magnetic force can be strong, and a push usually makes things faster or slower. So you'd expect a strong field to change how fast the electrons move, or how much energy they have.",
    why: [
      "Walk around a post while holding a tight rope tied to it. The rope pulls on you the whole time, but always sideways to your steps. It bends your path without ever making you faster.",
      "The magnetic force on a moving charge is always like that, at a right angle to the motion. In a ring-shaped accelerator, magnets can bend a beam for hours without giving it any energy. All its energy comes from electric fields along the way.",
    ],
    fix: "Before you let a force change an energy, ask whether it points along the motion. A magnetic force never does.",
    always: "A sideways push bends the path but doesn't change the speed.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true, you need it, and it took some work to get there, so it feels like the answer. But it's from the middle of the problem, and there's one more thing to take into account.",
    why: [
      "Say an orbit's magnet grows by 5 millionths of a unit for each electron, and the atom has 10 of them. The 5 is right, but it's not the answer for the whole atom yet.",
      "The unit often gives it away. A current is in amperes, but the strength of a magnet is in amperes times square meters. A frequency is in turns per second, and a time is in seconds. If the unit doesn't fit the question, there's a step missing.",
    ],
    fix: "Say out loud what you've found, with its unit if it's a number. Then read the last sentence of the question again.",
    always: "Say what you've found, then read the question once more.",
  },
  {
    id: "lost-number", habit: "sums", name: "Lost a sign, a ½ or a power",
    thinking: "All the letters of the rule are there and the digits look right, so it seems complete. What went wrong is small and has no letter of its own: a minus sign, a ½, a 2π, the number of electrons, or a power of ten. One of them got lost, or got in once too often.",
    why: [
      "Each of these numbers stands for something real. One turn per second is 2π radians per second, because that's how many radii fit around a circle. In a ball, only two of the three directions are at right angles to the field, and that's where a factor of two thirds comes from. Ten electrons do ten times as much as one. And a minus sign says \"the other way,\" so if you lose it, a push becomes a pull.",
      "With powers of ten, add the exponents when you multiply, as in 10⁻³⁴ × 10¹⁰ = 10⁻²⁴, subtract them when you divide, and double them when you square. Being off by three is the difference between a millimeter and a meter.",
    ],
    fix: "Say what each plain number in the rule stands for, and what you're counting: turns or radians, one electron or all of them. Ask which way the result points. And work out the powers of ten on a line of their own.",
    always: "Check the sign, the ½, the 2π, how many there are, and the power of ten.",
  },
  {
    id: "too-messy", habit: "limits", name: "Thought it was too messy to answer",
    thinking: "A crowd of electrons all pushing on each other looks hopeless. So if there's a short answer, it seems like something must be missing: maybe they don't really push on each other, or the field doesn't do anything. Otherwise, how could anyone know?",
    why: [
      "Film a swarm of bees while you slowly turn the camera. Nobody can work out the path of a single bee. But one thing is certain: once the camera has turned all the way around, the swarm in the film has too, no matter how the bees fly and bump into each other.",
      "That's how a weak field affects an atom. One slow rotation makes up for the field for all the electrons at once. They still push on each other as hard as before, but those pushes don't change when everything turns together, because the distances stay the same.",
    ],
    fix: "Don't ask what each part does. Ask what's the same for all of them. Here that's the ratio of charge to mass, and the distances.",
    always: "In a crowd, look for what stays the same when the whole crowd turns.",
  },
  {
    id: "two-views", habit: "names", name: "Took two views for two things",
    thinking: "One is something turning, and the other is a gap between two energies. They have different units and look like different chapters of physics. So if the numbers agree, it seems like luck, or like one of them must cause the other.",
    why: [
      "Pluck a guitar string. You can hear its note, or you can film it in slow motion and count the vibrations. Those are two ways to look at one string. If the note and the count agreed for every string you tried, you wouldn't call it luck.",
      "So try it here. Double the field, and both numbers double. Use a proton instead of an electron, and both drop to 42.6 million. That's not luck. The turning rate and the energy step are both made of g (q/2m) B.",
    ],
    fix: "When two numbers agree, change something and see if they still agree. Then write both as formulas and compare the letters.",
    always: "When two numbers are equal, change one thing and look again.",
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
        question: `${capital(thing)} hangs on a thread next to the pointed pole of a strong magnet. It moves very gently ${push ? "away from" : "toward"} the point. What kind of material is it?`,
        right: push ? ["Diamagnetic", "The field turns every atom in it into a weak magnet that points against the field, and a magnet like that is pushed toward where the field is weak."] : ["Paramagnetic", "It already has small magnets in it, electrons whose spins don't cancel. The field lines up a few more of them its way, and then they're pulled to where it's strong."],
        wrong: [
          push ? ["Paramagnetic", "Paramagnetic materials are pulled toward the strong field. They have ready-made magnets in them, and the field lines those up with itself.", "one-effect"] : ["Diamagnetic", "Diamagnetic materials are pushed away from the strong field, because the magnets the field makes in them point against it.", "one-effect"],
          ["Ferromagnetic", `Iron and its few relatives leap to the magnet. This is only a gentle ${push ? "push, and it goes the other way" : "pull, many thousands of times weaker"}.`, "magnets-pull"],
          ["None. Magnets don't affect things like this", "They do, but so weakly that you need a strong magnet and a very still thread to see it.", "magnets-pull"],
        ],
        solution: [`It responds only gently, so it isn't one of the few materials like iron.`, `It moves ${push ? "away from" : "toward"} the point, which is where the field is strongest.`, push ? "Weakly pushed toward the weak field is exactly what diamagnetic means." : "Weakly pulled toward the strong field is exactly what paramagnetic means."],
        sense: push ? "Every material has this push. You see it when there's no stronger pull to hide it." : "The push is there too, but the pull on the ready-made magnets hides it.",
        because: push ? "If there had been magnets in it already, the field would have lined them up, and it would have moved toward the point." : "If the field had made these magnets, they'd point against it, and the whole thing would move away from the point.",
      };
    },
    (r) => {
      const thing = r.pick([...PUSHED, ...PULLED]), B = r.pick([1, 2, 5]);
      return {
        question: `${capital(thing)} hangs exactly halfway between two wide, flat poles. The field there is ${B} tesla, and it's the same everywhere nearby. Which way does the magnet move it?`,
        right: ["Neither way", "The field makes small magnets in it or lines up the ones it has, but the two ends of each one are pushed equally hard in opposite directions."],
        wrong: [
          ["Toward one of the poles, because the field is strong", "Strong isn't enough. The field is just as strong on the other side, so there's nothing left over.", "strong-is-enough"],
          ["Out to the side, away from both poles", "For that the field would have to be weaker on that side, and here it's the same all around.", "strong-is-enough"],
        ],
        solution: ["In the field, each atom either is a small magnet or becomes one, with two ends.", "One end is pushed one way and the other end the opposite way.", "The field is the same at both ends, so the two pushes are equal, and nothing is left over."],
        sense: "That's why the magnet in the lesson has one pointed pole. Near a point, the field changes quickly.",
        because: "To be pushed toward one side, there has to be something different about that side. In an even field every place is the same.",
      };
    },
    (r) => {
      const thing = r.pick(PUSHED.filter((t) => !/water|grape|wood|graphite|bismuth/.test(t))), [T1, T2] = r.pick([[300, 150], [300, 100], [280, 140], [300, 75]] as const);
      return {
        question: `Near a pointed magnet pole, ${thing} is gently pushed away at ${T1} K. You cool it to ${T2} K. What happens to the push?`,
        right: ["It hardly changes", "The push comes from the motion of the electrons inside each atom, and heat doesn't disturb that."],
        wrong: [
          [`It gets ${T1 / T2} times as strong`, "That's true for the pull on atoms that are magnets by themselves, because heat shakes them out of line. There are none of those here.", "one-effect", [`${T1} / ${T2} = ${T1 / T2}`]],
          [`It gets ${T1 / T2} times weaker`, "Heat doesn't drive the push. The field makes it, in every atom, warm or cold.", "one-effect", [`${T2} / ${T1} = 1/${T1 / T2}`]],
          ["It turns into a pull", "Cooling can't turn these atoms into magnets of their own.", "magnets-pull"],
        ],
        solution: ["It's pushed away, so its atoms aren't magnets by themselves.", "The field makes the small magnets, by changing the motion of the electrons inside the atoms.", "Heat shakes whole atoms around and hardly affects what goes on inside them. So the push stays the same."],
        sense: "In the lesson's graph, this is the flat line.",
        because: "Heat can only spoil an order that's already there. Here nothing had to be lined up, so there's nothing to spoil.",
      };
    },
    (r) => {
      const thing = r.pick(["a crystal of copper sulfate", "a crystal of a manganese salt", "a crystal of an iron salt", "a crystal of a nickel salt", "a small tube of oxygen gas"]), [T1, T2] = r.pick([[300, 150], [300, 100], [280, 140], [320, 80], [300, 75], [300, 60], [250, 125]] as const), k = T1 / T2, gas = /gas/.test(thing);
      if (gas && T2 < 100) return null;
      return {
        question: `Near a pointed pole, ${thing} is gently pulled toward the magnet at ${T1} K. You cool it to ${T2} K and hold it in the same place. How strong is the pull now?`,
        right: { text: `${k} times as strong`, value: k, why: `The pull goes as one over the temperature, and ${T1} / ${T2} = ${k}.` },
        wrong: [
          { text: "Just as strong", value: 1, why: "That's how the push behaves, the one the field makes in every atom. This is a pull on ready-made magnets, and heat shakes those out of line.", mistake: "one-effect" },
          { text: `${num(1 / k)} times as strong`, value: 1 / k, why: "That's upside down. When it's colder there's less shaking, so more of the small magnets stay in line.", mistake: "wrong-power", work: [`${T2} / ${T1} = ${num(1 / k)}`] },
          { text: `${k * k} times as strong`, value: k * k, why: "The pull goes as one over the temperature, not one over its square.", mistake: "wrong-power", work: [`(${T1} / ${T2})² = ${k * k}`] },
        ],
        solution: ["It's pulled, so its atoms are small magnets by themselves.", "The field lines them up and heat shakes them out of line again. At half the temperature, twice as many stay in line.", `The temperature drops by a factor of ${T1} / ${T2} = ${k}, so the pull becomes ${k} times as strong.`],
        sense: "Count from absolute zero. Going from 20 °C to 10 °C would change almost nothing.",
        proof: () => { const x = 1e-4, share = (y: number) => (Math.exp(y) - Math.exp(-y)) / (Math.exp(y) + Math.exp(-y)); return share(x * k) / share(x); },
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["a grape at the end of a hanging straw", "a slice of graphite on a thread", "a piece of bismuth on a thread", "a drop of water in a hanging glass tube", "a silver bead on a thread"]);
      return {
        question: `You bring the north pole of a strong magnet close to ${thing}, and it drifts away. Then you turn the magnet around and bring up the south pole. What happens?`,
        right: ["It drifts away again", "The field makes the small magnets in it, and they always point against the field. Turn the field around, and they turn around with it."],
        wrong: [
          ["It's pulled to the magnet", "That would happen if it had fixed poles of its own, like a second magnet. But its poles are made fresh by whatever field you bring.", "magnets-pull"],
          ["Nothing happens", "Both poles do the same thing here. All that matters is that the field is strong and fades with distance.", "magnets-pull"],
        ],
        solution: ["It isn't a magnet before you come along. Your field turns it into one, and always the kind that gets pushed away.", "With the south pole in front, the field is reversed, and so are the small magnets it makes.", "Both signs flip together, so the push stays a push."],
        sense: "A second magnet would swing around and stick, but a grape can't do that.",
        because: "The force depends on both the field and the magnetism it makes. Both have flipped their sign, and minus times minus is plus.",
      };
    },
    (r) => {
      const cold = r.pick([60, 80, 100]), what = r.pick(["A pale crystal", "A piece of colored glass", "A plastic bead with a blue pigment", "A clear pebble"]);
      return {
        question: `${what} is gently pushed away from a magnet at room temperature. At ${cold} K the same piece is gently pulled in. What's the best explanation?`,
        right: ["A few of its atoms are magnets, and in the cold their pull beats the push", "The push was there the whole time and hasn't changed. The pull grew as one over the temperature."],
        wrong: [
          ["The push itself reverses in the cold", "It can't. It comes from the electrons inside each atom, and heat or cold hardly affects them.", "one-effect"],
          ["The cold turned it into something like iron, which magnets attract", "Then it would leap to the magnet. A gentle pull that grows step by step comes from a few scattered small magnets.", "magnets-pull"],
        ],
        solution: ["Every material has the push, and it's just as strong in the cold as at room temperature.", "If the piece gets pulled in at all, some of its atoms must be magnets by themselves.", `Their pull is weak at 300 K and ${num(300 / cold, 2)} times stronger at ${cold} K. Somewhere in between, it overtakes the push.`],
        sense: "Chemists use this to find traces of such atoms in a sample.",
        because: "Warm it up again and the pull fades until the push wins, so nothing in the material changed for good.",
      };
    },
    (r) => {
      const T = r.pick([280, 290, 300]), P = r.pick([4, 6, 8, 12, 15, 18, 20]), D = r.pick([10, 12, 16, 20, 24, 30, 36, 40]), at = (T * P) / D;
      if (P >= D * 0.9 || at < 30) return null;
      return {
        question: `A crystal contains a little magnetic salt. At ${T} K its magnetic atoms are pulled in with ${P} units of force, while the push on all its atoms adds up to ${D} units. At what temperature do the two cancel, so that it hangs still next to the magnet?`,
        right: { text: `At ${num(at)} K`, value: at, why: `The pull has to grow from ${P} to ${D}, by a factor of ${num(D / P, 4)}. So the temperature has to be lower by that factor: ${T} / ${num(D / P, 4)} = ${num(at)} K.` },
        wrong: [
          { text: `At ${num((T * D) / P)} K`, value: (T * D) / P, why: "That's upside down. Heat weakens the pull, so warming it takes you farther away from the balance.", mistake: "wrong-power", work: [`${T} × ${D} / ${P} = ${num((T * D) / P)} K`] },
          { text: "At no temperature, because both grow the same way in the cold", value: "none", why: "Only the pull grows in the cold. The push doesn't depend on the temperature.", mistake: "one-effect" },
          { text: `At ${T - (D - P)} K`, value: T - (D - P), why: "The pull doesn't gain one unit for every degree. It goes as one over the temperature.", mistake: "wrong-power", work: [`${D} − ${P} = ${D - P}`, `${T} − ${D - P} = ${T - (D - P)} K`] },
        ],
        solution: [`The push is ${D} units at any temperature.`, `The pull is ${P} units at ${T} K and grows as one over the temperature, so it's ${P} × ${T} / T.`, `They cancel when ${P} × ${T} / T = ${D}. So T = ${P} × ${T} / ${D} = ${num(at)} K.`],
        sense: `That's colder than ${T} K, as it should be, because the pull has to catch up.`,
        proof: () => solve((t) => D - (P * T) / t, 5, 5000),
      };
    },
    (r) => {
      const [T1, T2] = r.pick([[300, 150], [300, 100], [300, 75], [280, 70], [300, 200], [300, 60]] as const), P = r.pick([4, 6, 8, 10, 12, 16, 20]), D = r.pick([5, 9, 11, 14, 18, 25]), k = T1 / T2, now = P * k - D;
      if (Math.abs(now) < 2 || Math.abs(P - D) < 2) return null;
      return {
        question: `At ${T1} K the magnetic atoms in a crystal are pulled in with ${P} units of force, while the push on all its atoms adds up to ${D} units. What's the total force at ${T2} K? Count an inward pull as plus.`,
        right: { value: now, why: `The pull grows to ${P} × ${T1} / ${T2} = ${num(P * k)}, and the push stays at ${D}. Together that's ${num(now)}.` },
        wrong: [
          { value: (P - D) * k, why: "You let both of them grow in the cold, but the push doesn't depend on the temperature.", mistake: "one-effect", work: [`${P} − ${D} = ${num(P - D)}`, `${num(P - D)} × ${num(k)} = ${num((P - D) * k)}`] },
          { value: P / k - D, why: "That's upside down. In the cold there's less shaking, so the pull gets stronger.", mistake: "wrong-power", work: [`${P} × ${T2} / ${T1} = ${num(P / k, 4)}`, `${num(P / k, 4)} − ${D} = ${num(P / k - D, 4)}`] },
          { value: P * k, why: "That's the pull alone. The push is still there.", mistake: "stopped-early", work: [`${P} × ${T1} / ${T2} = ${num(P * k)}`] },
          { value: P - D, why: `That's the total at ${T1} K. The pull is different at ${T2} K.`, mistake: "one-effect", work: [`${P} − ${D} = ${num(P - D)}`] },
        ],
        typed: { unit: "units", hint: "Work out the two separately. Which one depends on the temperature, and how?" },
        solution: [`The pull goes as one over the temperature, so it's ${P} × ${T1} / ${T2} = ${num(P * k)} units.`, `The push comes from inside every atom and stays at ${D} units.`, `Pull minus push is ${num(P * k)} − ${D} = ${num(now)} units.`],
        sense: now > 0 ? (P > D ? "It was pulled in before, and now it's pulled harder." : "It was pushed before, and now it's pulled. That's where the curve in the lesson's graph crosses zero.") : "It's still pushed away, but less than before.",
        proof: () => { let pull = P; const steps = 20000; for (let i = 0; i < steps; i++) { const t = T1 + ((T2 - T1) * (i + 0.5)) / steps; pull -= (pull / t) * ((T2 - T1) / steps); } return pull - D; },
      };
    },
    (r) => ({
      question: `Someone pours liquid nitrogen, at 77 K, between the poles of a strong magnet, and it runs straight through. Then ${r.pick(["liquid oxygen, at 90 K,", "pale blue liquid oxygen, at 90 K,"])} is poured in the same way, and it stays hanging between the poles. Why?`,
      right: ["Oxygen molecules are small magnets, and nitrogen molecules aren't", "In oxygen there are two electrons whose spins don't cancel. The field lines them up and pulls them to where it's strongest."],
      wrong: [
        ["Cold liquids stick to magnets, and oxygen is the colder one", "It's actually the warmer of the two. And cold only helps when there are magnets that can be lined up.", "one-effect"],
        ["There are traces of iron in the oxygen", "Pure oxygen does the same thing. The pull is real without any iron.", "magnets-pull"],
      ],
      solution: ["Nitrogen is even colder, so the cold can't be the reason.", "To be pulled into a field, a material needs small magnets of its own.", "Oxygen molecules have them and nitrogen molecules don't. At 90 K the shaking is weak enough for the field to hold the liquid up."],
      sense: "The oxygen in warm air is pulled too, but more weakly for each molecule. Some oxygen meters in hospitals work this way.",
      because: "The magnet is the same and the temperature is nearly the same. Only the molecules differ, so the reason has to be in them.",
    }),
  ],
  3: [
    (r) => {
      const thing = r.pick(FLOATERS);
      return {
        question: `${capital(an(thing))} floats a little above the middle of an upright, tube-shaped magnet. The field is strongest exactly in the middle, 16 tesla. What would happen if you put the ${thing} right there, where the field is strongest?`,
        right: ["It would fall, because right in the middle the field doesn't change with height", "If the field doesn't change from place to place there's no force, no matter how strong the field is."],
        wrong: [
          ["It would float even better, because that's where the field is strongest", "The push needs a field that's weaker on one side. In the middle, it's as strong a little above as a little below.", "strong-is-enough"],
          ["It would be pulled to the wall of the tube, like iron", "It isn't pulled toward the strong field the way iron is. It's gently pushed out of it.", "magnets-pull"],
        ],
        solution: [`The ${thing} is diamagnetic, like water, so in the field it becomes a weak magnet that points against the field.`, "The force on it is what's left over between its two ends, and that depends on how quickly the field fades with height.", "At its strongest point the field has stopped growing and hasn't started to fade, so it isn't changing there. With no force to hold it up, gravity wins.", "Higher up the field fades quickly, and there the push can support the weight."],
        sense: "The best place is where the strength times the change is largest, some way above the middle.",
        because: "The top of a hill is level. In the same way, a field that's at its highest value isn't changing right there.",
      };
    },
    (r) => {
      const [weak, strong] = [r.pick(["a tiny bead of graphite", "a tiny drop of water", "a bit of bismuth"]), r.pick(["a bit of aluminum", "a crystal of copper sulfate", "a tiny drop of liquid oxygen"])];
      return {
        question: `Four magnets are arranged so that the field is weakest in the middle between them and gets stronger in every direction from there. Ignore gravity. Which of these can come to rest in the middle and stay there, ${weak} or ${strong}?`,
        right: [capital(weak), "It's pushed toward the weak field, and from every side that means toward the middle."],
        wrong: [
          [capital(strong), "It's pulled toward the strong field, so the slightest shift from the middle sends it off to one of the magnets.", "one-effect"],
          ["Both", "They're driven opposite ways, one toward the weak field and the other toward the strong field.", "one-effect"],
          ["Neither, because magnets can't hold anything but iron", "The forces are weak, but they're there. With nothing else pulling, they decide.", "magnets-pull"],
        ],
        solution: ["In the middle the field doesn't change, so there's no force on either of them. The question is what happens after a small nudge.", `${capital(weak)} is diamagnetic. If it's nudged outward, the field ahead is stronger, so it gets pushed back.`, `${capital(strong)} is paramagnetic. If it's nudged outward, it gets pulled on toward the stronger field and doesn't come back.`],
        sense: "Physicists trap cold atoms this way. Only atoms whose magnets point against the field stay in the trap.",
        because: "Think of a valley and a hilltop. A ball can balance at either one, but only in the valley does it come back after a nudge.",
      };
    },
    (r) => {
      const [salt, weak, strong] = r.pick([["iron", 2, 10], ["manganese", 5, 20], ["iron", 3, 15], ["manganese", 2, 12]] as const);
      return {
        question: `A thin glass tube holds a ${weak} percent solution of ${an(salt)} salt. Hanging in air, it's pulled toward a magnet's pole. Now it hangs near the same pole in a dish with a ${strong} percent solution of the same salt. Which way does it move?`,
        right: ["Away from the pole", "The liquid around it is pulled harder. It crowds toward the pole and pushes the weaker tube out of the way."],
        wrong: [
          ["Toward the pole, because the salt is paramagnetic", "It is pulled, that's true. But the liquid around it is pulled harder and takes its place.", "stopped-early"],
          ["Toward the pole, and faster, because there's more salt now", "There is more salt, but it's in the liquid outside. So the liquid is pulled harder, not the tube.", "stopped-early"],
          ["It stays put, because there's glass between them", "Glass doesn't stop a magnetic field.", "magnets-pull"],
        ],
        solution: ["Both the solution in the tube and the one around it are pulled toward the pole.", `The liquid outside has ${strong} percent salt, so it's pulled ${num(strong / weak)} times as hard as the same amount of liquid inside the tube.`, "Only one of them can be at the pole. The stronger pull wins, and the tube gets pushed away."],
        sense: "A helium balloon does the same thing in air. Gravity pulls it down, but it goes up, because the air is pulled harder.",
        because: `If you filled the tube with the ${strong} percent solution, it would match its surroundings and stay put. With less salt than that, it has to go the opposite way from a tube with more.`,
      };
    },
    (r) => {
      const k = r.pick([1.5, 2, 2.5, 3, 4, 5]), thing = r.pick(PUSHED), closer = r.chance(0.5);
      return {
        question: closer
          ? `You turn up the current of an electromagnet, and its field becomes ${k} times as strong everywhere. How many times as strong is the gentle push on ${thing} next to its pointed pole now?`
          : `${capital(thing)} next to the pointed pole of an electromagnet is pushed away with a tiny force. The field is made ${k} times as strong everywhere. By what factor does the force change?`,
        right: { value: k * k, why: `The small magnets in it become ${k} times as strong, and the change in the field from place to place also becomes ${k} times as large. Together that's ${k} × ${k} = ${num(k * k)}.` },
        wrong: [
          { value: k, why: "You counted the field once, but it does two things here. It makes the small magnets, and its change from place to place pushes them.", mistake: "strong-is-enough", work: [`${k} times the field, ${k} times the force`] },
          { value: 1, why: "Then a weak magnet would push as hard as a strong one. But the field makes the small magnets, so its strength matters.", mistake: "magnets-pull" },
          { value: 2 * k, why: "The two factors multiply, they don't add.", mistake: "wrong-power", work: [`${k} + ${k} = ${num(2 * k)}`] },
        ],
        typed: { unit: "times", hint: "The field has two jobs here. What are they?" },
        solution: ["The force is the strength of the small magnets times how quickly the field changes from place to place.", `The field makes the small magnets, so with ${k} times the field they're ${k} times as strong.`, `If the field is ${k} times as strong everywhere, it also changes ${k} times as much over each centimeter.`, `${k} × ${k} = ${num(k * k)}.`],
        sense: "This is why the floating frog needs 16 tesla. In half that field, the push would support only a quarter of its weight.",
        // The energy of a thing whose magnetism the field has to make goes with B². How quickly it changes with the place is the force.
        proof: () => { const field = (s: number, z: number) => s / (1 + z * z), energy = (s: number, z: number) => 0.5 * field(s, z) ** 2, push = (s: number) => energy(s, 1) - energy(s, 1.001); return push(k) / push(1); },
      };
    },
    (r) => {
      const n = r.pick([2, 3, 4, 5]), T1 = r.pick(n === 5 ? [300, 350] : n === 3 ? [240, 300, 330] : [240, 280, 300, 320]), p = r.pick([4, 5, 6, 8, 9, 12, 15]), D = r.pick([3, 7, 10, 11, 13, 16, 20]), a = p - D, b = n * p - D;
      if (Math.abs(a) < 2 || Math.abs(b) < 2 || Math.abs(b - a) < 2) return null;
      const say = (x: number) => `${Math.abs(x)} units ${x > 0 ? "inward" : "outward"}`;
      return {
        question: `Near a strong magnet, the total force on a crystal is ${say(a)} at ${T1} K and ${say(b)} at ${T1 / n} K. How large is the outward push that doesn't depend on the temperature?`,
        right: { value: D, why: `The pull at ${T1} K is ${num(p)}, because it grew to ${n} times that and gained ${num(b - a)}. The total is ${num(a)}, so the push is ${num(p)} − ${a < 0 ? `(${num(a)})` : num(a)} = ${D}.` },
        wrong: [
          { value: b - a, why: "That's how much the pull grew between the two temperatures. The push is the part that stays the same.", mistake: "stopped-early", work: [`${num(b)} − ${a < 0 ? `(${num(a)})` : num(a)} = ${num(b - a)}`] },
          { value: p, why: `That's the pull at ${T1} K. There's one step left, which is to compare it with the total there.`, mistake: "stopped-early", work: [`${num(b - a)} / ${n - 1} = ${num(p)}`] },
          { value: Math.abs(a), why: "That's the total of push and pull together, so the pull is still in it.", mistake: "one-effect", work: [`The force at ${T1} K: ${Math.abs(a)}`] },
        ],
        typed: { unit: "units", hint: `At ${T1 / n} K the pull is ${n} times as large as at ${T1} K, and the push is the same. Count inward as plus.` },
        solution: [`Call the pull at ${T1} K P and the push D, and count inward as plus.`, `At ${T1} K: P − D = ${num(a)}. At ${T1 / n} K the pull is ${n} times as large: ${n} P − D = ${num(b)}.`, `Subtract the first from the second. D drops out, which leaves ${n === 2 ? "P" : `${n - 1} P`} = ${num(b - a)}, so P = ${num(p)}.`, `Then D = ${num(p)} − ${a < 0 ? `(${num(a)})` : num(a)} = ${D} units.`],
        sense: "Two temperatures are enough to separate the two effects, because only one of them depends on heat.",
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
        question: `A charged ${thing} circles on a silk thread. Its mass is ${num(m)} g, its charge is ${q} billionths of a coulomb, and its angular momentum is ${num(J)} J·s. How strong a magnet does this motion make?`,
        right: { value: mu, why: `The charge over twice the mass is ${q} × 10⁻⁹ / ${num((2 * m) / 1000)} = ${num(q / ((2 * m) / 1000))} × 10⁻⁹, and multiplying by ${num(J)} gives ${num(mu)} × 10⁻⁹ A·m².` },
        wrong: [
          { value: 2 * mu, why: "The 2 on the bottom is missing. The rule is charge over twice the mass.", mistake: "lost-number", work: [`q / m = ${num(q / (m / 1000))} × 10⁻⁹`, `× ${num(J)} = ${num(2 * mu)} × 10⁻⁹`] },
          { value: mu / 1000, why: "You put in the mass in grams, but the rule needs kilograms.", mistake: "lost-number", work: [`${q} / (2 × ${num(m)}) = ${num(q / (2 * m))}`, `× ${num(J)} = ${num(mu / 1000)}`] },
          { value: q * J, why: "You left out the mass. With the same angular momentum, something lighter turns faster and makes a stronger magnet.", mistake: "lost-number", work: [`${q} × ${num(J)} = ${num(q * J)}`] },
        ],
        typed: { unit: "A·m²", hint: "μ = (q/2m) J. Convert the grams to kilograms first." },
        solution: ["Everything that circles counts twice, its mass in the angular momentum and its charge in the magnet.", `So the magnet is the angular momentum times q/2m. Here q/2m = ${q} × 10⁻⁹ / (2 × ${num(m / 1000)}) = ${num(q / ((2 * m) / 1000))} × 10⁻⁹ C/kg.`, `μ = ${num(q / ((2 * m) / 1000))} × 10⁻⁹ × ${num(J)} = ${num(mu)} × 10⁻⁹ A·m².`],
        sense: "That's far too weak to notice, since a toy magnet has about 1 A·m². An electron has a huge charge for its mass, so atoms do much better.",
        // The same circle seen as a current: how often the charge comes by, times the area.
        proof: () => loopSum(q, v / (TURN * radius), radius),
      }, -9);
    }
    if (kind === 1) {
      const [ring, around] = r.pick(RINGS), q = r.pick([2, 5, 8, 10, 20, 30, 50]), f = 3e8 / around, radius = around / TURN, A = round(PI * radius * radius), rate = round(f / 1e6), I = (q * 1e-9 * rate * 1e6), mu = I * A;
      return either(r, {
        question: `${ring} encloses an area of ${num(A)} m². A bunch of particles with a charge of ${q} billionths of a coulomb goes around it ${num(rate)} million times a second. How strong a magnet is this ring?`,
        right: { value: mu, why: `The current is ${q} × 10⁻⁹ × ${num(rate)} × 10⁶ = ${num(I)} A, and multiplying by the area, ${num(A)} m², gives ${num(mu)} A·m².` },
        wrong: [
          { value: I, why: "That's the current, in amperes. The strength of the magnet also depends on the area the current goes around.", mistake: "stopped-early", work: [`${q} × 10⁻⁹ × ${num(rate)} × 10⁶ = ${num(I)} A`] },
          { value: q * 1e-9 * A, why: "You used the charge as if it were the current. The bunch comes by again and again every second, and each pass counts.", mistake: "lost-number", work: [`${q} × 10⁻⁹ × ${num(A)} = ${num(q * 1e-9 * A)}`] },
          { value: I * around, why: `You multiplied by the distance around the ring, ${around} m. What counts is the area inside.`, mistake: "wrong-power", work: [`${num(I)} × ${around} = ${num(I * around)}`] },
        ],
        typed: { unit: "A·m²", hint: "First find the current, which is the charge times how often it comes by each second. Then multiply by the area." },
        solution: ["A charge going around a ring is a current, equal to the charge times the number of trips per second.", `I = ${q} × 10⁻⁹ C × ${num(rate)} × 10⁶ = ${num(I)} A.`, `The strength of the magnet is the current times the area: ${num(I)} × ${num(A)} = ${num(mu)} A·m².`],
        sense: "The unit tells you the same thing: amperes times square meters.",
        proof: () => loopSum(q * 1e-9, rate * 1e6, radius),
      });
    }
    const proton = r.chance(0.4), n = r.int(1, proton ? 6 : 12), unit = proton ? 5.05 : 9.27, mu = n * unit, other = proton ? 9.27 : 5.05;
    return either(r, {
      question: `${proton ? "A proton orbits inside a nucleus" : "An electron orbits in an atom"} with ${n} ħ of angular momentum. For ${proton ? "a proton" : "an electron"}, one unit of orbit makes a magnet of ${unit} × 10${proton ? "⁻²⁷" : "⁻²⁴"} A·m²${proton ? ", and for an electron 9.27 × 10⁻²⁴" : ", and for a proton 5.05 × 10⁻²⁷"}. How strong a magnet is this orbit?`,
      right: { value: mu, why: `The magnet is proportional to the angular momentum: ${n} × ${unit} = ${num(mu)}.` },
      wrong: [
        { value: proton ? n * other * 1000 : (n * other) / 1000, why: `That's the unit for ${proton ? "an electron" : "a proton"}. The mass is on the bottom of q/2m, and the two masses differ by a factor of 1,836.`, mistake: "other-case", work: [`${n} × ${other} × 10${proton ? "⁻²⁴" : "⁻²⁷"} = ${num(n * other)} × 10${proton ? "⁻²⁴" : "⁻²⁷"}`] },
        { value: 2 * mu, why: "Spin is twice as strong for the same angular momentum. But this is an orbit, so g is 1.", mistake: "other-case", work: [`2 × ${n} × ${unit} = ${num(2 * mu)}`] },
        { value: n * n * unit, why: `The magnet is proportional to the angular momentum itself, not to its square.`, mistake: "wrong-power", work: [`${n}² × ${unit} = ${num(n * n * unit)}`] },
      ],
      typed: { unit: "A·m²", hint: "Which particle is this, and how many units does it have?" },
      solution: ["For an orbit the magnet is (q/2m) J, so it's proportional to the angular momentum.", `One unit of orbit makes ${unit} × 10${proton ? "⁻²⁷" : "⁻²⁴"} A·m² for ${proton ? "a proton" : "an electron"}.`, `${n === 1 ? "There's just one unit, so that's already the answer" : `${n} units make ${n} × ${unit} = ${num(mu)}, times that power of ten`}.`],
      sense: proton ? "An electron with the same angular momentum would be about two thousand times stronger, because it's so much lighter." : "Nearly all atomic magnets are a small number of these units.",
      proof: () => { const m = proton ? PROTON : ELECTRON, radius = proton ? 3e-15 : 2e-10, v = (n * HBAR) / (m * radius); return loopSum(e, v / (TURN * radius), radius) * (proton ? 1e27 : 1e24); },
    }, proton ? -27 : -24);
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [atom, g, j] = r.pick(ATOMS), top = g * j * 9.27;
      return either(r, {
        question: `${capital(an(atom))} atom has j = ${half(j)} and g = ${g}. What's the strongest magnet it can be along a field, which is when it has ${half(j)} ħ of angular momentum along it? One Bohr magneton is 9.27 × 10⁻²⁴ A·m².`,
        right: { value: top, why: `Multiply g by the units along the field and by one Bohr magneton: ${g} × ${j} × 9.27 = ${num(top)}.` },
        wrong: [
          { value: j * 9.27, why: "You used the rule for orbits, but this atom isn't a pure orbit. It has a g of its own.", mistake: "other-case", work: [`${j} × 9.27 = ${num(j * 9.27)}`] },
          { value: g * 9.27, why: `That's for one whole unit along the field. This atom can have ${half(j)}.`, mistake: "lost-number", work: [`${g} × 9.27 = ${num(g * 9.27)}`] },
          { value: g * Math.sqrt(j * (j + 1)) * 9.27, why: "You used the length of the whole arrow. It never lies fully along the field, and the most you can find along it is j units.", mistake: "plain-arrow", work: [`√(${j} × ${j + 1}) = ${num(Math.sqrt(j * (j + 1)))}`, `${g} × ${num(Math.sqrt(j * (j + 1)))} × 9.27 = ${num(g * Math.sqrt(j * (j + 1)) * 9.27)}`] },
          { value: 2 * j * 9.27, why: "A g of 2 is for pure spin, and this atom has its own.", mistake: "other-case", work: [`2 × ${j} × 9.27 = ${num(2 * j * 9.27)}`] },
        ],
        typed: { unit: "A·m²", hint: "μ = g (q/2m) J, and one unit of J with g = 1 makes one Bohr magneton." },
        solution: [`With g = 1, one unit of angular momentum makes one Bohr magneton, 9.27 × 10⁻²⁴ A·m².`, `Here g is ${g}, so each unit makes ${g} of them.`, `The most you can have along the field is j ħ, which is ${half(j)} ħ. So we get ${g} × ${j} × 9.27 = ${num(top)}, times 10⁻²⁴ A·m².`],
        sense: `In Bohr magnetons that's ${num(g * j)}. ${g * j < 3.5 ? "It's a small number, as it nearly always is." : g * j > 9 ? "Hardly any atom is stronger." : "That's strong for an atom."}`,
        proof: () => (e / (2 * ELECTRON)) * g * j * (PLANCK / TURN) * 1e24,
      }, -24);
    }
    if (kind === 1) {
      const [core, g, j] = r.pick(CORES), top = g * j * 5.05;
      return either(r, {
        question: `The nucleus of ${core} has j = ${half(j)} and g = ${g}, where g goes with the mass of the proton. One unit ħ of orbit makes 9.27 × 10⁻²⁴ A·m² for an electron and 5.05 × 10⁻²⁷ for a proton. What's the strongest magnet this nucleus can be along a field?`,
        right: { value: top, why: `${g} × ${j} × 5.05 = ${num(top)}. For a nucleus you use the proton's unit.` },
        wrong: [
          { value: g * j * 9270, why: "You used the electron's unit. A nucleus is made of heavy particles, so its unit is about two thousand times smaller.", mistake: "other-case", work: [`${g} × ${j} × 9.27 × 10⁻²⁴ = ${num(g * j * 9.27)} × 10⁻²⁴`] },
          { value: j * 5.05, why: "The g is missing, and it's quite different from one nucleus to another.", mistake: "other-case", work: [`${j} × 5.05 = ${num(j * 5.05)}`] },
          { value: 2 * j * 5.05, why: "A g of 2 is for the spin of an electron. Protons and neutrons have parts inside, so each nucleus has a g of its own.", mistake: "other-case", work: [`2 × ${j} × 5.05 = ${num(2 * j * 5.05)}`] },
          { value: g * 5.05, why: `That's for one whole unit along the field. The most this nucleus can have is ${half(j)}.`, mistake: "lost-number", work: [`${g} × 5.05 = ${num(g * 5.05)}`] },
        ],
        typed: { unit: "A·m²", hint: "Which of the two units goes with a nucleus? Multiply it by g and by j." },
        solution: ["The mass is on the bottom of q/2m, so for a nucleus we use the proton's unit, 5.05 × 10⁻²⁷ A·m².", `Its g is ${g}, and the most angular momentum it can have along the field is ${half(j)} ħ.`, `${g} × ${j} × 5.05 = ${num(top)}, times 10⁻²⁷ A·m².`],
        sense: `One Bohr magneton is ${num(9270 / top, 2)} times as strong, so nuclei are weak magnets.`,
        proof: () => (e / (2 * PROTON)) * g * j * (PLANCK / TURN) * 1e27,
      }, -27);
    }
    const [atom, g, j] = r.pick(ATOMS.filter((a) => a[1] !== 2)), off = r.pick([1, 0]), m = off && j > 1 ? j - 1 : j, mu = round(g * m * 9.27);
    if (Math.abs(g - 1) < 0.07 || Math.abs(mu / (m * 9.27) - g) > 0.005) return null;
    return {
      question: `In a sorted beam, ${atom} atoms with ${half(m)} ħ of angular momentum along the field have a magnetic moment of ${num(mu)} × 10⁻²⁴ A·m² along it. What is g for this atom? One Bohr magneton is 9.27 × 10⁻²⁴ A·m².`,
      right: { value: mu / (m * 9.27), why: `A pure orbit with ${half(m)} ħ would have ${m} × 9.27 = ${num(m * 9.27)}. This atom has ${num(mu)}, so g = ${num(mu)} / ${num(m * 9.27)} = ${num(mu / (m * 9.27))}.` },
      wrong: [
        { value: mu / 9.27, why: "That's the moment in Bohr magnetons. You still have to divide it by the units of angular momentum.", mistake: "stopped-early", work: [`${num(mu)} / 9.27 = ${num(mu / 9.27)}`] },
        { value: (m * 9.27) / mu, why: "That's upside down. A stronger magnet for the same angular momentum has to mean a larger g.", mistake: "wrong-power", work: [`${num(m * 9.27)} / ${num(mu)} = ${num((m * 9.27) / mu)}`] },
        { value: 2, why: "A g of 2 is for pure spin. In an atom orbit and spin are mixed, and the measurement tells you how.", mistake: "other-case" },
        { value: 1, why: "A g of 1 is for a pure orbit. In an atom orbit and spin are mixed, and the measurement tells you how.", mistake: "other-case" },
      ],
      typed: { unit: "", hint: "What moment would a pure orbit have with the same angular momentum? How many times that is this one?" },
      solution: ["The number g compares the atom with a pure orbit that has the same angular momentum.", `A pure orbit with ${half(m)} ħ has ${m} × 9.27 = ${num(m * 9.27)}, times 10⁻²⁴ A·m².`, `The atom has ${num(mu)}, so g = ${num(mu)} / ${num(m * 9.27)} = ${num(mu / (m * 9.27))}.`],
      sense: g < 1 ? "It's below 1, which happens when spin and orbit point opposite ways." : "It's between 1 for orbit and 2 for spin, so it's a mixture.",
      proof: () => solve((q) => q * EXACT * m * HBAR - mu * 1e-24, 0, 10),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [metal, M, rho] = r.pick([["iron", 1.7, 7870], ["nickel", 0.5, 8900], ["cobalt", 1.4, 8900]] as const), R = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.5, 2]), L = (2 * M * 1e6) / (2 * HALF), I = (rho * (R / 1000) ** 2) / 2, w = (L / I) * 1000;
    return {
      question: `${capital(an(metal))} rod with a radius of ${num(R)} mm hangs still on a thin thread. All its atomic magnets, ${num(M * 1e6)} A·m² in each cubic meter, point up along the rod. Then a short pulse in a coil flips them all over. They're electron spins, so g = 2 and q/2m = 8.79 × 10¹⁰. How fast does the rod turn afterward, in thousandths of a radian per second? In each cubic meter the rod itself has a moment of inertia of ½ ρ R², with ρ = ${num(rho)} kg/m³.`,
      right: { value: w, why: `The angular momentum of the spins changes by 2 × ${num(M * 1e6)} / (2 × 8.79 × 10¹⁰) = ${num(L)} J·s in each cubic meter, and the rod has to take up the opposite. Dividing by ½ ρ R² = ${num(I)} gives ${num(w / 1000)} rad/s.` },
      wrong: [
        { value: w / 2, why: "Going from all up to all down changes it by twice the full amount, not once.", mistake: "lost-number", work: [`${num(M * 1e6)} / (2 × 8.79 × 10¹⁰) = ${num(L / 2)}`, `${num(L / 2)} / ${under(I)} = ${num(w / 2000)} rad/s`] },
        { value: 2 * w, why: "You used the rule for orbits, g = 1. For the same magnet, a spin has only half as much angular momentum. Rods like this one were an early sign of that.", mistake: "other-case", work: [`2 × ${num(M * 1e6)} / (8.79 × 10¹⁰) = ${num(2 * L)}`, `${num(2 * L)} / ${under(I)} = ${num((2 * w) / 1000)} rad/s`] },
        { value: w * 1836, why: "You used the mass of the proton, but the magnets in iron and its relatives are electrons.", mistake: "other-case", work: [`q/2m = 4.79 × 10⁷`, `That gives ${num((w * 1836) / 1000)} rad/s`] },
      ],
      typed: { unit: "thousandths of a rad/s", hint: "There's no torque from outside, so the angular momentum of the rod and the spins together stays zero. How much do the spins change by, in each cubic meter?" },
      solution: [
        "Every magnet made of electron spins also carries angular momentum, J = μ / (g × q/2m).",
        `In each cubic meter that's ${num(M * 1e6)} / (2 × 8.79 × 10¹⁰) = ${num(L / 2)} J·s. Flipping from up to down changes it by twice that, ${num(L)}.`,
        "Nothing outside twists the rod, so the rod as a whole has to start turning and take up the opposite amount.",
        `In each cubic meter, the rod has a moment of inertia of ½ × ${num(rho)} × (${num(R)} × 10⁻³)² = ${num(I)}.`,
        `ω = ${num(L)} / ${under(I)} = ${num(w / 1000)} rad/s, or ${num(w)} thousandths.`,
      ],
      sense: `One full turn would take ${num(TURN / (w / 1000) / 60, 2)} minutes. Einstein and de Haas saw the effect in 1915 by flipping the magnets again and again in step with the rod's own swing.`,
      proof: () => { const length = 0.05, atoms = (M * 1e6 * PI * (R / 1000) ** 2 * length) / MOMENT, mass = rho * PI * (R / 1000) ** 2 * length; return ((atoms * HBAR) / ((mass * (R / 1000) ** 2) / 2)) * 1000; },
    };
  }
  if (kind === 1) {
    const q = r.pick([10, 20, 30, 40, 50, 60, 80]), R1 = r.pick([10, 12, 15, 20]), R2 = r.pick([4, 5, 6, 8, 9]), n = r.pick([10, 20, 25, 50, 100]), plus = q * n * PI * (R1 / 100) ** 2, minus = q * n * PI * (R2 / 100) ** 2, all = plus - minus, thing = r.pick(["A plastic disc", "A wooden wheel", "A flat turntable"]);
    return {
      question: `${thing} has ${q} billionths of a coulomb of plus charge spread around a circle with a radius of ${R1} cm, and just as much minus charge around a circle with a radius of ${R2} cm. So its total charge is zero. It spins ${n} times a second. How strong a magnet is it, in units of 10⁻⁹ A·m²?`,
      right: { value: all, why: `The outer circle makes ${num(plus, 4)} and the inner one ${num(minus, 4)} the other way, both times 10⁻⁹. That leaves ${num(all, 4)} × 10⁻⁹ A·m².` },
      wrong: [
        { value: 0, why: "The charges cancel, but their magnets don't, because the plus charge goes around a larger area.", mistake: "opposites-cancel", work: [`${q} − ${q} = 0`] },
        { value: plus + minus, why: "The minus charge goes around the same way, so its current runs the opposite way. You have to subtract its magnet.", mistake: "lost-number", work: [`${num(plus, 4)} + ${num(minus, 4)} = ${num(plus + minus, 4)}`] },
        { value: plus, why: "That's only the outer circle. The inner one works against it.", mistake: "stopped-early", work: [`${q} × ${n} × π × ${R1 / 100}² = ${num(plus, 4)}`] },
      ],
      typed: { unit: "× 10⁻⁹ A·m²", hint: "There are two circles, so there are two currents. Work out current times area for each one, with its sign." },
      solution: [`Each circle is a current. A charge of ${q} × 10⁻⁹ C comes by ${n} times a second, which is ${num(q * n)} × 10⁻⁹ A.`, `Outside: ${num(q * n)} × π × ${R1 / 100}² = ${num(plus, 4)}, times 10⁻⁹ A·m².`, `Inside: ${num(q * n)} × π × ${R2 / 100}² = ${num(minus, 4)}, but the other way, because the charge is negative.`, `Together ${num(plus, 4)} − ${num(minus, 4)} = ${num(all, 4)}, times 10⁻⁹ A·m².`],
      sense: "It has no total charge, and it's still a magnet. A neutron does the same thing with the charges inside it.",
      // Think of the ring between the two circles. All charge that has moved outward sweeps it once a turn.
      proof: () => area((x) => q * n * TURN * x, R2 / 100, R1 / 100, 500),
    };
  }
  const [ion, Z] = r.pick([["a hydrogen atom", 1], ["a helium atom that has lost one electron", 2], ["a lithium atom that has lost two electrons", 3], ["a carbon atom that has lost five electrons", 6]] as const), n = r.pick([1, 2, 3, 4, 5, 6]), radius = round((0.529 * n * n) / Z), v = round((2.19 * Z) / n), mu = (1.602e-19 * v * 1e6 * radius * 1e-10) / 2 / 9.27e-24;
  return {
    question: `In Bohr's old picture of ${ion}, the electron moves at ${num(v)} million m/s in a circle with a radius of ${num(radius)} × 10⁻¹⁰ m. How strong a magnet is that, in Bohr magnetons of 9.27 × 10⁻²⁴ A·m²? Use q = 1.602 × 10⁻¹⁹ C.`,
    right: { value: mu, why: `μ = q v r / 2 = ${num(mu * 9.27)} × 10⁻²⁴ A·m², and that's ${num(mu, 2)} Bohr ${Math.round(mu) === 1 ? "magneton" : "magnetons"}.` },
    wrong: [
      { value: 2 * mu, why: "The ½ is missing. Current times area gives q v / (2π r) × π r² = q v r / 2.", mistake: "lost-number", work: [`q v r = ${num(2 * mu * 9.27)} × 10⁻²⁴`, `${num(2 * mu * 9.27)} / 9.27 = ${num(2 * mu)}`] },
      { value: mu * 9.27, why: "That's in units of 10⁻²⁴ A·m². The question asks for Bohr magnetons.", mistake: "stopped-early", work: [`q v r / 2 = ${num(mu * 9.27)} × 10⁻²⁴`] },
    ],
    typed: { unit: "Bohr magnetons", hint: "The current is q v / (2π r) and the area is π r². What's left when you multiply them?" },
    solution: ["The electron comes by v / (2π r) times a second, so the current is q v / (2π r).", "Multiplying by the area π r² gives μ = q v r / 2.", `1.602 × ${num(v)} × ${num(radius)} / 2 = ${num(mu * 0.927)}. The powers of ten are −19 + 6 − 10 = −23, so μ = ${num(mu * 9.27)} × 10⁻²⁴ A·m².`, `Dividing by 9.27 × 10⁻²⁴ gives ${num(mu, 2)}.`],
    sense: `The angular momentum m v r also comes out as ${n} ħ. The size and the speed don't matter by themselves, only their product.`,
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
        right: { value: f, why: `42.6 million × ${B} millionths = 42.6 × ${B} = ${num(f)}, because the million and the millionth cancel.` },
        wrong: [
          { value: f * 1e6, why: "You lost the millionths. The Earth's field is far weaker than 1 tesla, so the protons have to circle more slowly.", mistake: "lost-number", work: [`42.6 million × ${B} = ${num(f * 1e6)}`] },
          { value: 42.6e6 / B, why: `You divided by ${B}. The field is ${B} millionths of a tesla, so multiply by ${B} and by a millionth.`, mistake: "wrong-power", work: [`42.6 million / ${B} = ${num(42.6e6 / B)}`] },
          { value: f / 1000, why: "That's off by a thousand. A million times a millionth is exactly 1.", mistake: "lost-number", work: [`42.6 × ${B} / 1,000 = ${num(f / 1000)}`] },
          { value: 28000 * B, why: "That's the rate for an electron's spin. A proton is far heavier and circles 658 times more slowly.", mistake: "other-case", work: [`28 billion × ${B} millionths = ${num(28000 * B)}`] },
        ],
        typed: { unit: "turns a second", hint: "The rate is proportional to the field. What's a million times a millionth?" },
        solution: ["The rate of circling is g (q/2m) B, so it's proportional to the field.", `In 1 tesla it's 42.6 million. Here the field is ${B} millionths of that.`, `42.6 × ${B} = ${num(f)} turns a second.`],
        sense: "You could hear it. A tone with that many vibrations a second is a whistle.",
        proof: () => byPhoton(1.4106e-26, 0.5, B * 1e-6),
      });
    }
    const [name, per, mu, j] = r.pick(NUCLEI), B = r.pick([0.2, 0.5, 1.5, 2, 3, 4.7, 7, 9.4, 11.7]), f = per * B, where = r.pick(["in a laboratory magnet of", "in a magnet of", "in a scanner of"]), back = r.chance(0.35), who = `The nuclei of ${name}`;
    if (back) return either(r, {
      question: `${who} circle ${per} million times a second in 1 tesla. In an unknown field they circle ${num(f)} million times a second. How strong is that field?`,
      right: { value: B, why: `The rate is proportional to the field, so it's ${num(f)} / ${per} = ${num(B)}.` },
      wrong: [
        { value: per / f, why: "That's upside down. Faster circling means a stronger field.", mistake: "wrong-power", work: [`${per} / ${num(f)} = ${num(per / f)}`] },
        { value: Math.sqrt(B), why: "The rate is proportional to the field, not to its square, so you don't need a root.", mistake: "wrong-power", work: [`√(${num(f)} / ${per}) = ${num(Math.sqrt(B))}`] },
        { value: f / 28, why: "You used the 28 for an electron's spin. These are nuclei, and they have a rate of their own.", mistake: "other-case", work: [`${num(f)} / 28 = ${num(f / 28)}`] },
      ],
      typed: { unit: "T", hint: "How many times faster than in 1 tesla are they circling?" },
      solution: [`In 1 tesla they circle ${per} million times a second, and the rate is proportional to the field.`, `That's ${num(f)} / ${per} = ${num(B)} times as fast, so the field is ${num(B)} T.`],
      sense: "This is the most precise way there is to measure a magnetic field, because all you have to do is count.",
      proof: () => solve((b) => byPhoton(mu, j, b) - f * 1e6, 0, 100),
    });
    return either(r, {
      question: `${who} circle ${per} million times a second in 1 tesla. How fast do they circle ${where} ${num(B)} tesla?`,
      right: { value: f, why: `The rate is proportional to the field: ${per} × ${num(B)} = ${num(f)} million a second.` },
      wrong: [
        { value: per / B, why: "That's upside down. A stronger field means a stronger torque, so the arrow goes around faster.", mistake: "wrong-power", work: [`${per} / ${num(B)} = ${num(per / B)}`] },
        { value: per * B * B, why: "The field comes in only once. The magnet of a nucleus is always there and doesn't grow with the field.", mistake: "wrong-power", work: [`${per} × ${num(B)}² = ${num(per * B * B)}`] },
        { value: per, why: "That's the rate in 1 tesla. In another field it's different.", mistake: "stopped-early" },
        { value: 28000 * B, why: "That's the rate for an electron's spin. Nuclei are thousands of times heavier.", mistake: "other-case", work: [`28,000 × ${num(B)} = ${num(28000 * B)}`] },
      ],
      typed: { unit: "million turns a second", hint: "Twice the field means twice the torque. So how does the rate depend on the field?" },
      solution: ["The rate is g (q/2m) B. For one kind of nucleus, only the field can change.", `A field of ${num(B)} tesla is ${num(B)} times 1 tesla, so we get ${per} × ${num(B)} = ${num(f)} million turns a second.`],
      sense: "Radio waves have frequencies like this, and that's why we can use them to talk to nuclei.",
      proof: () => byPhoton(mu, j, B) / 1e6,
    });
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [a, b] = r.pick([[30, 90], [90, 30], [60, 20], [20, 60], [30, 60], [60, 30], [45, 90], [90, 45], [80, 40]] as const), [name, per] = r.pick(NUCLEI), B = r.pick([0.5, 1, 2, 3]), f = per * B, ratio = Math.sin(b * RAD) / Math.sin(a * RAD);
      return {
        question: `A ${name} nucleus is in a field of ${B} tesla. Its arrow leans at ${a}° to the field and circles ${num(f)} million times a second. Another nucleus of the same kind leans at ${b}°. How often does it circle?`,
        right: { text: `${num(f)} million times a second`, value: f, why: "The torque goes as sin θ, but so does the size of the circle the tip has to follow. The angle drops out." },
        wrong: [
          { text: `${num(f * ratio)} million times a second`, value: f * ratio, why: `You took the ${ratio > 1 ? "larger" : "smaller"} torque into account, and that part is right. But the tip's circle has ${ratio > 1 ? "grown" : "shrunk"} by exactly the same factor.`, mistake: "wrong-power", work: [`sin ${b}° / sin ${a}° = ${num(ratio, 4)}`, `${num(f)} × ${num(ratio, 4)} = ${num(f * ratio)}`] },
          { text: `${num(f / ratio)} million times a second`, value: f / ratio, why: "You took the size of the tip's circle into account, but the torque changes by the same factor.", mistake: "wrong-power", work: [`${num(f)} / ${num(ratio, 4)} = ${num(f / ratio)}`] },
          { text: "Not at all. It swings over to the field and stays there", value: 0, why: "The torque leads a spinning magnet around the field, not toward it. To line up it would have to lose energy.", mistake: "like-a-compass" },
        ],
        solution: ["The torque is μ B sin θ. That's how much J changes each second, always sideways.", "The tip of the arrow moves on a circle of radius J sin θ.", "The rate is the torque over the radius: μ B sin θ / (J sin θ) = μ B / J. The angle is gone.", `So they all circle equally often, ${num(f)} million times a second.`],
        sense: "This is why a whole crowd of nuclei can circle in step, even though each one leans at its own angle.",
        proof: () => (f * follow(1, 1, b).turns) / follow(1, 1, a).turns,
      };
    }
    if (kind === 1) {
      const a = r.pick([20, 30, 40, 50, 60, 70, 110, 120, 150]), wait = r.pick(["an hour", "a day", "a week", "a year"]), [who, B] = [r.pick(["atomic magnet", "silver atom", "hydrogen nucleus", "sodium atom"]), r.pick([0.1, 1, 5])];
      return {
        question: `${capital(an(who))} is alone in empty space, in a steady field of ${B} tesla. Its arrow leans at ${a}° to the field. You come back after ${wait}. At what angle do you find it?`,
        right: { text: `At ${a}°, still circling`, value: a, why: "The torque is always sideways, so it leads the arrow around but never closer. And there's nothing around to take its energy." },
        wrong: [
          { text: "At 0°, lined up with the field", value: 0, why: "A compass needle does this, because friction takes its energy. This one has nothing to give its energy to.", mistake: "like-a-compass" },
          { text: `At ${a}°, but it's come to rest`, value: "rest", why: "The field never stops twisting it, and there's no friction. As long as the field is there, it circles.", mistake: "runs-down" },
          ...(a > 90 ? [{ text: "At 180°, turned against the field", value: 180, why: "Turning farther away would take energy, and there's nothing around to supply it.", mistake: "like-a-compass" }] : [{ text: "At 90°, at a right angle to the field", value: 90, why: "That would change its energy, and it's all alone. There's nothing special about this angle.", mistake: "like-a-compass" }]),
        ],
        solution: ["The torque from the field is at right angles to both the arrow and the field.", "So it moves the tip sideways, in a circle around the direction of the field, and the angle stays the same.", "To get closer it would have to lose energy, because its energy is −μ B cos θ. In empty space there's nothing to take it."],
        sense: "In a solid it's different. There the neighbors keep bumping it, so it can settle.",
        proof: () => Math.round(follow(2, B, a).angle),
      };
    }
    const [atom, g] = r.pick(ATOMS), B = r.pick([0.1, 0.2, 0.5, 1, 2, 3]), f = PER_G * g * B;
    return either(r, {
      question: `A pure orbit of an electron (g = 1) would circle 14 billion times a second in 1 tesla. ${capital(an(atom))} atom has g = ${g}. How fast does it circle in ${B} tesla?`,
      right: { value: f, why: `The rate is proportional to g and to B: 14 × ${g} × ${B} = ${num(f)} billion a second.` },
      wrong: [
        { value: PER_G * B, why: "The g is missing. This atom isn't a pure orbit.", mistake: "other-case", work: [`14 × ${B} = ${num(PER_G * B)}`] },
        { value: (PER_G * B) / g, why: "That's upside down. A larger g means a stronger magnet for the same angular momentum, so the torque is stronger and it circles faster.", mistake: "wrong-power", work: [`14 × ${B} / ${g} = ${num((PER_G * B) / g)}`] },
        { value: 28 * B, why: "28 is for pure spin, with g = 2. This atom has its own g.", mistake: "other-case", work: [`28 × ${B} = ${num(28 * B)}`] },
        { value: PER_G * g, why: "That's the rate in 1 tesla.", mistake: "stopped-early", work: [`14 × ${g} = ${num(PER_G * g)}`] },
      ],
      typed: { unit: "billion turns a second", hint: "ω = g (q/2m) B. What does g do to the rate, and what does B do?" },
      solution: ["The rate is g (q/2m) B.", "For g = 1 in 1 tesla, that's 14 billion turns a second.", `With g = ${g} in ${B} tesla, it's 14 × ${g} × ${B} = ${num(f)} billion.`],
      sense: "Notice that you didn't need the number j. A longer arrow feels a stronger torque, but it's also harder to turn.",
      proof: () => follow(g, B, 60).turns / 1e9,
    });
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const base = r.pick([1980, 2010, 2060, 2130, 2170, 2260]), shift = r.pick([3, 4, 5, 6, 8, 10, 12, 15]) * r.sign(), what = r.pick(["an old iron anchor under the sand", "a buried steel drum", "an iron cannon on the sea floor", "a sunken engine", "an iron chest in a field"]), dB = shift / 0.0426;
    return {
      question: `Far from any iron, the protons in a bottle circle ${num(base)} times a second. Above ${what} they circle ${num(base + shift)} times a second. In 1 tesla it would be 42.6 million. By how many billionths of a tesla has the iron changed the field? Use plus for stronger.`,
      right: { value: dB, why: `The rate has changed by ${num(shift)} a second. Dividing by 42.6 million per tesla gives ${num(dB)} billionths of a tesla.` },
      wrong: [
        { value: ((base + shift) / 42.6) * 1000, why: "That's the whole field at this spot. The question is how much the iron has changed it.", mistake: "stopped-early", work: [`${num(base + shift)} / (42.6 × 10⁶) = ${num((base + shift) / 42.6e6)} T`] },
        { value: shift * 42.6, why: "You multiplied, but to get from the rate back to the field you have to divide.", mistake: "wrong-power", work: [`${num(shift)} × 42.6 = ${num(shift * 42.6)}`] },
        { value: shift / 42.6, why: "That's in millionths of a tesla. In billionths the number is a thousand times larger.", mistake: "lost-number", work: [`${num(shift)} / 42.6 = ${num(shift / 42.6)} millionths`] },
        { value: shift / 28, why: "28 billion a second is the rate for an electron's spin, but the bottle shows you protons.", mistake: "other-case", work: [`${num(shift)} / 28 = ${num(shift / 28)}`] },
      ],
      typed: { unit: "billionths of a tesla", hint: "Only the change in the rate matters. How much field goes with one turn a second?" },
      solution: [`The rate has changed by ${num(base + shift)} − ${num(base)} = ${num(shift)} turns a second.`, "The rate is proportional to the field, so a change in one goes with a change in the other.", `${num(shift)} / (42.6 × 10⁶) = ${num(dB * 1e-9)} T, which is ${num(dB)} billionths.`],
      sense: `The whole field is about ${num(base / 0.0426, 2)} billionths, so this is only ${num(Math.abs(shift / base) * 100, 2)} percent of it, and the bottle still notices.`,
      proof: () => solve((d) => byPhoton(1.4106e-26, 0.5, base / 42.6e6 + d * 1e-9) - byPhoton(1.4106e-26, 0.5, base / 42.6e6) - shift, -2000, 2000),
    };
  }
  if (kind === 1) {
    const B = r.pick([1, 1.5, 3, 7]), ppm = r.pick([1, 2, 5, 10, 20, 50]), df = 42.6 * B * ppm, t = 1000 / (2 * df), what = r.pick(["Two groups of protons in a sample", "The protons in two corners of a bottle of water", "Protons in two parts of a large molecule"]);
    return {
      question: `${what} start circling side by side. One group is in exactly ${num(B)} tesla, and the other is in a field that's ${ppm === 1 ? "one millionth" : `${ppm} millionths`} stronger. Protons circle 42.6 million times a second in 1 tesla. After how many milliseconds do the two groups first point in opposite directions?`,
      right: { value: t, why: `The rates differ by 42.6 × ${num(B)} × ${ppm} = ${num(df)} turns a second. To get half a turn apart takes 1 / (2 × ${num(df)}) s = ${num(t)} ms.` },
      wrong: [
        { value: 2 * t, why: "By then one group is a whole turn ahead, so they point the same way again. Opposite means half a turn.", mistake: "lost-number", work: [`1 / ${num(df)} s = ${num(2 * t)} ms`] },
        { value: 1000 / (2 * 42.6e6 * B), why: "That's half a turn for one group alone. The other one turns almost as fast, so you need the difference between the two rates.", mistake: "stopped-early", work: [`42.6 × 10⁶ × ${num(B)} = ${num(42.6e6 * B)} turns a second`, `½ / ${under(42.6e6 * B)} s = ${num(1000 / (2 * 42.6e6 * B))} ms`] },
        { value: t / PI, why: "There's a 2π too many. The 42.6 million counts whole turns, not radians.", mistake: "lost-number", work: [`${num(2 * t)} / (2π) = ${num(t / PI)}`] },
      ],
      typed: { unit: "ms", hint: "By how many turns a second do the two rates differ? When does that add up to half a turn?" },
      solution: [`In ${num(B)} tesla protons circle 42.6 × 10⁶ × ${num(B)} = ${num(42.6e6 * B)} times a second.`, `The rate is proportional to the field, so ${ppm === 1 ? "one millionth" : `${ppm} millionths`} more field means ${num(df)} more turns a second.`, "They point in opposite directions when one is half a turn ahead.", `½ / ${num(df)} = ${num(t / 1000)} s, or ${num(t)} ms.`],
      sense: "So a crowd of protons soon gets out of step unless the field is extremely even, and that's why these magnets are so hard to build.",
      proof: () => { const one = byPhoton(1.4106e-26, 0.5, B), other = byPhoton(1.4106e-26, 0.5, B * (1 + ppm * 1e-6)); return solve((ms) => (other - one) * (ms / 1000) - 0.5, 0, 1000); },
    };
  }
  if (kind === 2) {
    const B = r.pick([0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2]), life = r.pick([1, 2, 3]), n = 135.5 * B * 2.2 * life;
    return {
      question: `A muon is a heavy, short-lived relative of the electron. On average it lives 2.2 millionths of a second. Its spin circles 135.5 million times a second in 1 tesla. How many turns does it make in a field of ${B} tesla if it lives ${life === 1 ? "exactly the average time" : `${life} times as long as the average`}?`,
      right: { value: n, why: `The rate is 135.5 × ${B} = ${num(135.5 * B)} turns in a millionth of a second, and ${num(135.5 * B)} × ${num(2.2 * life)} = ${num(n)}.` },
      wrong: [
        { value: 135.5 * 2.2 * life, why: `That's for 1 tesla. In ${B} tesla the torque is weaker, so it circles more slowly.`, mistake: "stopped-early", work: [`135.5 × ${num(2.2 * life)} = ${num(135.5 * 2.2 * life)}`] },
        { value: n * TURN, why: "That's in radians. The 135.5 million already counts turns, so you don't need a 2π.", mistake: "lost-number", work: [`${num(n)} × 2π = ${num(n * TURN)}`] },
        { value: 28000 * B * 2.2 * life, why: "28 billion is the rate for an electron. The muon has the same charge but 207 times the mass.", mistake: "other-case", work: [`28,000 × ${B} × ${num(2.2 * life)} = ${num(28000 * B * 2.2 * life)}`] },
        { value: (135.5 * 2.2 * life) / B, why: "The field belongs on the top. A stronger field makes it circle faster.", mistake: "wrong-power", work: [`135.5 × ${num(2.2 * life)} / ${B} = ${num((135.5 * 2.2 * life) / B)}`] },
      ],
      typed: { unit: "turns", hint: "First find the rate in this field, then multiply by the time. Watch the millions and the millionths, because they cancel." },
      solution: [`In ${B} tesla the rate is 135.5 million × ${B} = ${num(135.5 * B)} million turns a second.`, `It lives ${life === 1 ? "" : `${life} × 2.2 = `}${num(2.2 * life)} millionths of a second.`, `A million times a millionth is 1, so ${num(135.5 * B)} × ${num(2.2 * life)} = ${num(n)} turns.`],
      sense: "When a muon decays, it throws out an electron, mostly along its spin. So a counter next to it can follow the spin as it turns, and that tells you the field inside a material.",
      // Its mass is 206.77 electron masses and its g is 2.0023, so follow the arrow itself.
      proof: () => follow(2.0023 / 206.768, B, 90).turns * 2.2e-6 * life,
    };
  }
  const a = r.pick([20, 30, 45, 60, 90]), [atom, g, j] = r.pick(ATOMS.filter((q) => q[2] >= 1.5)), B = r.pick([0.5, 1, 2, 3, 5]), twist = g * j * 9.27 * B * Math.sin(a * RAD), J = j * 1.055, w = twist / (J * Math.sin(a * RAD));
  return {
    question: `Treat ${an(atom)} atom as a little top. Its magnetic moment is ${num(g * j * 9.27)} × 10⁻²⁴ A·m², and its angular momentum along the same line is ${num(J)} × 10⁻³⁴ J·s. It leans at ${a}° to a field of ${B} tesla. How fast does its arrow circle, in billions of radians per second?`,
    right: { value: w * 10, why: `ω = μ B / J = ${num(g * j * 9.27)} × 10⁻²⁴ × ${B} / (${num(J)} × 10⁻³⁴) = ${num(w * 1e10)} rad/s. The angle drops out.` },
    wrong: [
      ...(a === 90 ? [] : [{ value: w * 10 * Math.sin(a * RAD), why: "You counted the angle in the torque but not in the path of the tip. The tip moves on a smaller circle too.", mistake: "wrong-power", work: [`μ B sin ${a}° / J = ${num(w * 1e10 * Math.sin(a * RAD))}`] }]),
      { value: (w * 10) / TURN, why: "That's in whole turns. The question asks for radians, and each turn has 2π of them.", mistake: "lost-number", work: [`${num(w * 10)} / (2π) = ${num((w * 10) / TURN)}`] },
      { value: w, why: "You lost a power of ten. 10⁻²⁴ / 10⁻³⁴ is 10¹⁰, and a billion is only 10⁹.", mistake: "lost-number", work: [`${num(g * j * 9.27)} × ${B} / ${num(J)} = ${num(w)}`] },
      { value: 0, why: "It doesn't swing into line and rest there. A spinning magnet circles around the field.", mistake: "like-a-compass" },
    ],
    typed: { unit: "billion rad/s", hint: "Each second the torque μ B sin θ moves the tip sideways by that much. How large is the circle the tip moves on?" },
    solution: [`The torque is μ B sin θ, and that's how much J changes each second, always sideways.`, `The tip moves on a circle of radius J sin θ. So each second it goes around by μ B sin θ / (J sin θ) = μ B / J radians.`, `${num(g * j * 9.27)} × 10⁻²⁴ × ${B} = ${num(g * j * 9.27 * B)} × 10⁻²⁴ N·m.`, `Dividing by ${num(J)} × 10⁻³⁴ J·s gives ${num(w * 1e10)} rad/s, or ${num(w * 10)} billion.`],
    sense: `In turns that's ${num((w * 10) / TURN)} billion a second. ${a === 90 ? "It would be the same at any other angle." : `It would be the same at 90°, or at any other angle.`}`,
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
      const hot = r.pick(["", " Its atom is also warmer, 300 K instead of 150 K."]);
      return {
        question: `Switching on a field gives an electron in an atom a little extra magnetism. A second electron circles ${far}, ${field}.${hot} How many times as large is its extra magnetism?`,
        right: { value: what, why: `The extra magnetism goes as r² B, so it's ${num(a)}² × ${num(b)} = ${num(what)}.${hot ? " Heat plays no part in it." : ""}` },
        wrong: [
          { value: a * b, why: "The distance is squared. One r comes from the electric field, which is stronger farther out, and the other from the longer lever arm.", mistake: "wrong-power", work: [`${num(a)} × ${num(b)} = ${num(a * b)}`] },
          { value: a * a * b * b, why: "The field comes in only once. It makes the extra motion, and that's all it does.", mistake: "wrong-power", work: [`(${num(a)} × ${num(b)})² = ${num((a * b) ** 2)}`] },
          ...(hot ? [{ value: what / 2, why: "Heat doesn't weaken this magnetism. It would only weaken the lining up of ready-made magnets.", mistake: "one-effect", work: [`${num(a)}² × ${num(b)} × 150 / 300 = ${num(what / 2)}`] }] : []),
          { value: b / (a * a), why: "Farther out means more here, not less. On a larger circle, the push along the circle is stronger.", mistake: "wrong-power", work: [`${num(b)} / ${num(a)}² = ${num(b / (a * a))}`] },
        ],
        typed: { unit: "times", hint: "The rule is q² r² B / 4m. Which of these letters have changed?" },
        solution: ["The extra magnetism is q² r² B / 4m. Only r and B can be different for two electrons.", `The distance gives a factor of ${num(a)}² = ${num(a * a)}, and the field gives a factor of ${num(b)}.`, `Together that's ${num(a * a)} × ${num(b)} = ${num(what)}.${hot ? " There's no temperature in the rule, so the heat changes nothing." : ""}`],
        sense: "The electrons farthest out matter most, so an atom with a wide electron cloud is pushed away harder.",
        proof: () => gained(a * 1e-10, b) / gained(1e-10, 1),
      };
    }
    const radius = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), B = r.pick([0.5, 1, 2, 3, 5, 10]), J = (1.602 * radius * radius * B) / 2;
    if (kind === 1) return either(r, {
      question: `An electron circles ${num(radius)} × 10⁻¹⁰ m from the nucleus. A field that goes straight through its orbit grows from zero to ${num(B)} tesla. The extra angular momentum is q r² B / 2, with q = 1.602 × 10⁻¹⁹ C. How large is it?`,
      right: { value: J * 10, why: `1.602 × ${num(radius)}² × ${num(B)} / 2 = ${num(J)}, and the powers of ten are −19 − 20 = −39.` },
      wrong: [
        { value: 20 * J, why: "You left out the ½. It comes from the area divided by the circumference, π r² / (2π r) = r / 2.", mistake: "lost-number", work: [`1.602 × ${num(radius)}² × ${num(B)} = ${num(2 * J)}, times 10⁻³⁹`] },
        { value: (J * 10) / radius, why: "You have to square the distance.", mistake: "wrong-power", work: [`1.602 × ${num(radius)} × ${num(B)} / 2 = ${num(J / radius)}, times 10⁻³⁹`] },
        ...(B === 1 ? [] : [{ value: (J * 10) / B, why: `That's for 1 tesla, but here the field grows to ${num(B)} tesla.`, mistake: "stopped-early", work: [`1.602 × ${num(radius)}² / 2 = ${num(J / B)}, times 10⁻³⁹`] }]),
        { value: J * 1e11, why: "You have to square the 10⁻¹⁰ of the distance too, which makes it 10⁻²⁰.", mistake: "lost-number", work: [`−19 − 10 = −29, so ${num(J)} × 10⁻²⁹`] },
      ],
      typed: { unit: "J·s", hint: "Square the distance, including its power of ten. Then work out the digits and the powers separately." },
      solution: ["While the field grows, an electric field runs in circles around it and pushes the electron along its orbit.", `The torque adds up to a gain of q r² B / 2, no matter how quickly the field was switched on.`, `Digits: 1.602 × ${num(radius * radius)} × ${num(B)} / 2 = ${num(J)}. Powers of ten: −19 − 20 = −39.`, `So ${num(J * 10)} × 10⁻⁴⁰ J·s.`],
      sense: `Compare that with one unit ħ, which is 1.055 × 10⁻³⁴. It's only ${num((J * 1e-39) / 1.055e-34 * 1e6)} millionths of that.`,
      proof: () => gained(radius * 1e-10, B) * 1e40,
    }, -40);
    const t1 = r.pick([1, 2, 5, 10]), t2 = t1 * r.pick([2, 5, 10, 20, 60]), g1 = r.pick([1.2, 2, 2.4, 3.2, 4, 5, 6, 8]), k = r.pick([1, 1, 2, 3]);
    return {
      question: `A field is raised steadily from zero to ${num(B)} tesla in ${t1 === 1 ? "one second" : `${t1} seconds`}. An electron in an atom gains ${g1} × 10⁻⁴⁰ J·s of angular momentum. Now you do it again more slowly, in ${t2} seconds, going up to ${num(k * B)} tesla. How much does it gain this time, in units of 10⁻⁴⁰ J·s?`,
      right: { value: k * g1, why: `A slower change pushes more weakly but for a longer time, and the two cancel. Only the final field counts, so it's ${k === 1 ? "the same as before" : `${k} times as much`}.` },
      wrong: [
        { value: (k * g1 * t1) / t2, why: "It's true that the push is weaker when the field grows slowly. But it also lasts longer.", mistake: "stopped-early", work: [`${num(k * g1)} × ${t1} / ${t2} = ${num((k * g1 * t1) / t2)}`] },
        { value: (k * g1 * t2) / t1, why: "It's true that the push lasts longer. But it's also weaker by the same factor.", mistake: "stopped-early", work: [`${num(k * g1)} × ${t2} / ${t1} = ${num((k * g1 * t2) / t1)}`] },
        { value: 0, why: "What an atom gains doesn't fade while you slowly raise the field. There's no friction in there.", mistake: "runs-down" },
      ],
      typed: { unit: "× 10⁻⁴⁰ J·s", hint: "How strong is the push along the circle, and how long does it last?" },
      solution: ["The electric field around the circle depends on how fast the magnetic field grows.", `If the same change takes ${num(t2 / t1)} times as long, the push is ${num(t2 / t1)} times weaker, but it also lasts ${num(t2 / t1)} times longer.`, `So the total gain depends only on the final field. ${k === 1 ? "That's the same as before" : `That's ${k} times as strong`}, so the gain is ${num(k * g1)}.`],
      sense: "There's no time anywhere in the rule q r² B / 2.",
      proof: () => { let sum = 0; const n = 1000, unit = g1 / B; for (let i = 0; i < n; i++) sum += unit * ((k * B) / t2) * (t2 / n); return sum; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 1), B = r.pick([1, 2, 3, 5, 8, 10]);
    if (kind === 0) {
      const radius = r.pick([0.5, 0.6, 0.7, 0.8, 1, 1.2, 1.5]), size = FLAT * radius * radius * 1e-20 * B * 1e29, flat = r.chance(0.5), ball = ROUND * radius * radius * 1e-20 * B * 1e29, value = flat ? size : ball, c = flat ? "7.04" : "4.70";
      return either(r, {
        question: flat
          ? `An electron moves around the nucleus in a flat circle of radius ${num(radius)} × 10⁻¹⁰ m, with a field of ${B} tesla going straight through the circle. For an electron q²/4m is 7.04 × 10⁻⁹. What extra moment has the field given it? Count along the field as plus.`
          : `An electron is spread out over a ball. The average of r², its distance from the nucleus squared, is (${num(radius)} × 10⁻¹⁰ m)². For an electron q²/6m is 4.70 × 10⁻⁹. What extra moment does a field of ${B} tesla give it? Count along the field as plus.`,
        right: { value: -value, why: `${c} × ${num(radius)}² × ${B} = ${num(value)}, and the powers of ten give −9 − 20 = −29. The minus sign says it points against the field.` },
        wrong: [
          { value, why: "The size is right. But induction always works against the change that causes it, so the new magnet points against the field.", mistake: "lost-number", work: [`+${num(value)} × 10⁻²⁹`] },
          { value: -value / radius, why: "You have to square the distance, because the rule has r² B.", mistake: "wrong-power", work: [`${c} × ${num(radius)} × ${B} = ${num(value / radius)}`] },
          { value: flat ? -ball : -size, why: flat ? "You used the sixth, which is for an electron spread out over a ball. This one moves in a flat circle with the field straight through it, so it's a quarter." : "You used the quarter, which is for a flat circle. In a ball only two of the three directions are at right angles to the field, which makes it a sixth.", mistake: "lost-number", work: [`${flat ? "4.70" : "7.04"} × ${num(radius)}² × ${B} = ${num(flat ? ball : size)}`] },
        ],
        typed: { unit: "A·m²", hint: "Square the distance, including its power of ten. And which way does induction always push?" },
        solution: [`The size is ${flat ? "q² r² B / 4m" : "q² ⟨r²⟩ B / 6m"}.`, `Digits: ${c} × ${num(radius * radius)} × ${B} = ${num(value)}. Powers of ten: −9 − 20 = −29.`, "For the sign, remember that the extra motion works against the change in the field. So its magnet points against the field, and that's minus."],
        sense: `One Bohr magneton is 9.27 × 10⁻²⁴, so this is ${num((value * 1e-29) / 9.27e-24 * 1e6)} millionths of one. No wonder nobody notices it.`,
        proof: () => -EXACT * gained(radius * 1e-10, B) * (flat ? 1 : offAxis()) * 1e29,
      }, -29);
    }
    const own = r.pick([9.27, 18.54, 27.81]), radius = r.pick([0.5, 0.8, 1, 1.5]), extra = FLAT * radius * radius * 1e-20 * B * 1e29, pairs = r.pick([1, 2, 3, 4]), all = 2 * pairs * extra;
    return either(r, {
      question: `In an atom, ${pairs === 1 ? "a pair of electrons circles" : `${pairs} pairs of electrons circle`} in opposite directions. Each electron has a moment of ${num(own)} × 10⁻²⁴ A·m², one in each pair up and the other down. A field pointing up is switched on, and each electron gets an extra moment with a size of ${num(extra)} × 10⁻²⁹. What's the total moment of the atom now? Count up as plus.`,
      right: { value: -all, why: `Their own moments cancel, but the extra pieces all point against the field: ${2 * pairs} × ${num(extra)} = ${num(all)}, downward.` },
      wrong: [
        { value: 0, why: "Their own moments cancel, but the extra pieces don't. One electron sped up and the other slowed down, and both changes point the same way.", mistake: "opposites-cancel", work: [`+${num(extra)} − ${num(extra)} = 0`] },
        { value: all, why: "The pieces do add up, but they point against the field, because induction works against the change.", mistake: "lost-number", work: [`${2 * pairs} × ${num(extra)} = ${num(all)}`] },
        { value: -extra, why: `That's one electron, and the atom has ${2 * pairs} of them.`, mistake: "lost-number", work: [`One electron: −${num(extra)}`] },
      ],
      typed: { unit: "A·m²", hint: "Take the two kinds of moment one at a time, first the electrons' own and then the extra pieces with their signs." },
      solution: ["Before the field came, each pair canceled, with one up and one down.", "The extra piece is −q² r² B / 4m. The charge is squared, and nothing in it says which way the electron was going.", `So every electron adds −${num(extra)} × 10⁻²⁹. For ${2 * pairs} electrons that's −${num(all)} × 10⁻²⁹ A·m².`],
      sense: "That's why every atom feels the push, even one that had no magnetism before.",
      // One electron gains speed along its way, the other loses it. The difference of the two moments is what shows.
      proof: () => { const J0 = own / EXACT / 1e24, change = extra / EXACT / 1e29; let sum = 0; for (let i = 0; i < pairs; i++) sum += -EXACT * ((-J0 + change) + (J0 + change)); return sum * 1e29; },
    }, -29);
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [gas, n, m1] = r.pick(GASES), B = r.pick([1, 2, 3, 5, 8, 10, 14]), all = round(m1 * B), square = (all * 1e-29) / (n * ROUND * B), radius = Math.sqrt(square) * 1e10;
    return {
      question: `How large is an atom? In ${B} tesla, one ${gas} atom is found to have an extra moment of ${num(all)} × 10⁻²⁹ A·m² against the field. It has ${n} electrons, and each one adds (q²/6m) ⟨r²⟩ B, with q²/6m = 4.70 × 10⁻⁹. What's a typical distance of the electrons from the nucleus, the square root of ⟨r²⟩, in units of 10⁻¹⁰ m?`,
      right: { value: radius, why: `Each electron has ${num(all / n)} × 10⁻²⁹. Dividing by 4.70 × 10⁻⁹ × ${B} gives ⟨r²⟩ = ${num(square)} m², and the square root is ${num(radius)} × 10⁻¹⁰ m.` },
      wrong: [
        { value: radius * Math.sqrt(n), why: `The ${n} electrons share this moment, but you gave it all to one.`, mistake: "lost-number", work: [`${num(all)} × 10⁻²⁹ / (4.70 × 10⁻⁹ × ${B}) = ${num(square * n)}`, `The root is ${num(radius * Math.sqrt(n))} × 10⁻¹⁰`] },
        { value: square * 1e20, why: "That's ⟨r²⟩ itself, in units of 10⁻²⁰ m². You still have to take the square root.", mistake: "stopped-early", work: [`⟨r²⟩ = ${num(square * 1e20)} × 10⁻²⁰`] },
        { value: radius * Math.sqrt(B), why: `The measurement was made in ${B} tesla, so you have to divide by B too.`, mistake: "stopped-early", work: [`Without B: ⟨r²⟩ = ${num(square * B * 1e20)} × 10⁻²⁰`, `The root is ${num(radius * Math.sqrt(B))}`] },
      ],
      typed: { unit: "× 10⁻¹⁰ m", hint: "First find one electron's share. Then solve for ⟨r²⟩, and take the square root at the end." },
      solution: [`One electron has ${num(all)} × 10⁻²⁹ / ${n} = ${num(all / n, 4)} × 10⁻²⁹ A·m².`, `So ⟨r²⟩ = ${num(all / n, 4)} × 10⁻²⁹ / (4.70 × 10⁻⁹ × ${B}) = ${num(square)} m².`, `The square root is ${num(Math.sqrt(square))} m, or ${num(radius)} × 10⁻¹⁰ m.`],
      sense: "That's just the size of an atom. A magnet and a sensitive scale have measured something no eye can see.",
      proof: () => solve((x) => n * EXACT * gained(x * 1e-10, B) * offAxis() * 1e29 - all, 0.05, 5),
    };
  }
  if (kind === 1) {
    const thing = r.pick(FLOATERS), B = r.pick([10, 12, 14, 15, 16, 18, 20]), radius = 0.68, mu = 10 * ROUND * radius * radius * 1e-20 * B, weight = 2.99e-26 * 9.8, need = weight / mu;
    return {
      question: `What does it take to float ${an(thing)}? Look at one water molecule in it. It has 10 electrons, about ${radius} × 10⁻¹⁰ m from the middle, so each one gets a moment of (4.70 × 10⁻⁹) ⟨r²⟩ B against the field. The molecule's mass is 2.99 × 10⁻²⁶ kg. The push on it is its moment times how quickly the field fades with height. In a field of ${B} tesla, by how many tesla per meter does the field have to fade?`,
      right: { value: need, why: `The molecule's moment is ${num(mu)} A·m² and its weight is ${num(weight)} N. Dividing the weight by the moment gives ${num(need)} T/m.` },
      wrong: [
        { value: need * 10, why: "You counted one electron. The molecule has 10, and they're all pushed the same way.", mistake: "lost-number", work: [`${num(mu / 10)} A·m² for one electron`, `${num(weight)} / ${under(mu / 10)} = ${num(need * 10)}`] },
        { value: need * B, why: `That's with the moment in 1 tesla. In ${B} tesla, the field makes the moment ${B} times as large.`, mistake: "stopped-early", work: [`Moment in 1 tesla: ${num(mu / B)}`, `${num(weight)} / ${under(mu / B)} = ${num(need * B)}`] },
        { value: need / 9.8, why: "You used the mass as if it were the weight. Gravity pulls with 9.8 newtons on each kilogram.", mistake: "stopped-early", work: [`2.99 × 10⁻²⁶ / ${under(mu)} = ${num(need / 9.8)}`] },
      ],
      typed: { unit: "T/m", hint: "The upward push has to equal the weight of the molecule. First find its moment in this field." },
      solution: [`One electron has 4.70 × 10⁻⁹ × (${radius} × 10⁻¹⁰)² × ${B} = ${num(mu / 10)} A·m², so ten of them have ${num(mu)}.`, `The weight of the molecule is 2.99 × 10⁻²⁶ × 9.8 = ${num(weight)} N.`, "The push is the moment times how quickly the field fades, and it has to equal the weight.", `So the field has to fade by ${num(weight)} / ${under(mu)} = ${num(need)} tesla per meter.`],
      sense: `That's ${num(need / 100, 2)} tesla for each centimeter. A few magnets in the world can do it. Every molecule in the ${thing} is held up on its own, so nothing hurts.`,
      proof: () => solve((s) => s * 10 * EXACT * gained(radius * 1e-10, B) * offAxis() - weight, 1, 5000),
    };
  }
  const [ring, n, radius] = r.pick([["Benzene", 6, 1.39], ["A larger ring molecule", 10, 2.2], ["A larger ring molecule", 14, 3.1], ["A large ring molecule", 18, 4]] as const), B = r.pick([1, 2, 5, 7, 10, 14, 20]), value = n * FLAT * radius * radius * 1e-20 * B * 1e28;
  return {
    question: `${ring} has ${n} electrons that can move all the way around its flat ring, which has a radius of ${radius} × 10⁻¹⁰ m. That makes it unusually diamagnetic when the field goes through the ring. How large is the extra moment of these electrons in ${B} tesla straight through the ring, in units of 10⁻²⁸ A·m²? For an electron q²/4m = 7.04 × 10⁻⁹.`,
    right: { value, why: `Each electron has 7.04 × 10⁻⁹ × (${radius} × 10⁻¹⁰)² × ${B} = ${num(value / n / 1e28)} A·m², so ${n} of them have ${num(value)} × 10⁻²⁸.` },
    wrong: [
      { value: value / n, why: `That's one electron, but all ${n} move around the ring.`, mistake: "lost-number", work: [`7.04 × ${num(radius * radius)} × ${B} = ${num((value / n) * 10)}, times 10⁻²⁹`] },
      { value: (value * ROUND) / FLAT, why: "You used the sixth, which is for a ball. These electrons move in a flat circle with the field straight through it, so all of r² counts.", mistake: "lost-number", work: [`${n} × 4.70 × ${num(radius * radius)} × ${B} = ${num(((value * ROUND) / FLAT) * 10)}, times 10⁻²⁹`] },
      { value: value / radius, why: "You have to square the radius.", mistake: "wrong-power", work: [`${n} × 7.04 × ${radius} × ${B} = ${num((value / radius) * 10)}, times 10⁻²⁹`] },
      { value: 0, why: "Half of them go each way, so their own magnets cancel. But the extra pieces all point against the field.", mistake: "opposites-cancel" },
    ],
    typed: { unit: "× 10⁻²⁸ A·m²", hint: "For a flat ring with the field straight through it, it's a quarter, not a sixth. And don't forget how many electrons there are." },
    solution: ["The electrons move around the whole ring, so r is the radius of the ring. The circle is flat, so we use q² r² B / 4m.", `One electron: 7.04 × 10⁻⁹ × ${num(radius * radius)} × 10⁻²⁰ × ${B} = ${num(value / n / 1e28)} A·m².`, `All ${n}: ${num(value / 1e28)} A·m², against the field.`],
    sense: `If each electron stayed near one atom, 0.7 × 10⁻¹⁰ m out, this would be about ${num((radius * radius) / (0.49 * 2 / 3), 2)} times weaker. Chemists use this to recognize ring molecules.`,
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
      question: `${r.pick(["A helium atom", "A neon atom", "A water molecule", "A big atom with many electrons", "An argon atom"])} sits in a weak field of 1 tesla. Seen from the ground, all its electrons are carried around together at 14 billion turns a second. How fast does your carousel have to turn in ${B} tesla, so that the atom looks as if there were no field?`,
      right: { value: 14 * B, why: `The rate is q B / 2m, so it's proportional to the field: 14 × ${B} = ${num(14 * B)} billion turns a second.` },
      wrong: [
        { value: 14 / B, why: "That's upside down. A stronger field pushes harder sideways, so the carousel has to turn faster to make up for it.", mistake: "wrong-power", work: [`14 / ${B} = ${num(14 / B)}`] },
        { value: 28 * B, why: "28 is for an electron's spin. Orbits are carried around half as fast.", mistake: "other-case", work: [`28 × ${B} = ${num(28 * B)}`] },
        { value: 14 * B * B, why: "The magnetic force is proportional to the field itself, not to its square.", mistake: "wrong-power", work: [`14 × ${B}² = ${num(14 * B * B)}`] },
      ],
      typed: { unit: "billion turns a second", hint: "The carousel's sideways force, 2 m v ω, has to be as large as q v B. So how does ω depend on B?" },
      solution: ["The carousel's sideways force is 2 m v ω and the field's is q v B. They cancel when ω = q B / 2m.", "So the rate is proportional to the field. It doesn't matter how many electrons there are or how they push on each other.", `A field of ${B} tesla is ${B} times 1 tesla, so we get 14 × ${B} = ${num(14 * B)} billion turns a second.`],
      sense: "That sounds fast, but an electron in an atom orbits its nucleus many thousands of times while the carousel turns once.",
      proof: () => faster(B) / 1e9,
    });
    const f = r.pick([0.7, 1.4, 2.8, 4.2, 7, 21, 28, 35, 42, 70, 84, 98]);
    return either(r, {
      question: `In 1 tesla, the electron cloud of an atom whose spins cancel turns as a whole 14 billion times a second. In what field does it turn ${num(f)} billion times a second?`,
      right: { value: f / 14, why: `The rate is proportional to the field: ${num(f)} / 14 = ${num(f / 14)} T.` },
      wrong: [
        { value: f / 28, why: "28 is for spin. The electron cloud is carried around half as fast.", mistake: "other-case", work: [`${num(f)} / 28 = ${num(f / 28)}`] },
        { value: 14 / f, why: "That's upside down. Faster turning means a stronger field.", mistake: "wrong-power", work: [`14 / ${num(f)} = ${num(14 / f)}`] },
        { value: f * 14, why: "You multiplied, but the question is how many times 14 goes into the rate.", mistake: "wrong-power", work: [`${num(f)} × 14 = ${num(f * 14)}`] },
      ],
      typed: { unit: "T", hint: "How many times faster is that than in 1 tesla?" },
      solution: ["The rate at which the whole cloud turns is proportional to the field.", `${num(f)} / 14 = ${num(f / 14)}, so the field is ${num(f / 14)} T.`],
      sense: "The strongest steady fields in laboratories are around 45 tesla.",
      proof: () => solve((b) => faster(b) / 1e9 - f, 0, 100),
    });
  }
  if (level === 2) {
    const kind = r.int(0, 3), B = r.pick([0.5, 1, 1.5, 2, 3, 5, 10]);
    if (kind === 0) return either(r, {
      question: `In an atom, two electrons circle in opposite directions at the same rate. A field of ${B} tesla is switched on, straight through their circles. In 1 tesla, an atom turns as a whole 14 billion times a second. By how much do the rates of the two electrons now differ?`,
      right: { value: 28 * B, why: `One gains ${num(14 * B)} billion turns a second and the other loses just as many. The difference is twice that.` },
      wrong: [
        { value: 14 * B, why: "That's how much each of them has changed. One sped up and the other slowed down, so they're twice that far apart.", mistake: "stopped-early", work: [`14 × ${B} = ${num(14 * B)}`] },
        { value: 0, why: "That would be true if the field had changed both the same way. But seen from the ground, the turning adds to one of them and takes away from the other.", mistake: "opposites-cancel" },
        { value: 56 * B, why: "You used the 28 for spin for each of them, but these are orbits.", mistake: "other-case", work: [`2 × 28 × ${B} = ${num(56 * B)}`] },
      ],
      typed: { unit: "billion turns a second", hint: "Seen from the ground, everything is carried around one way, at 14 billion turns a second for each tesla. What does that do to each electron?" },
      solution: ["Seen from the carousel, both circle just as they did before.", `The carousel itself turns 14 × ${B} = ${num(14 * B)} billion times a second.`, "Seen from the ground, that's added to the electron going the same way and subtracted from the other one.", `They differ by 2 × ${num(14 * B)} = ${num(28 * B)} billion turns a second.`],
      sense: "In the atom's light, this shows up as two lines, one on each side of the old one.",
      proof: () => (faster(B) - -faster(B)) / 1e9,
    });
    if (kind === 1) {
      const radius = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 3]), v = 8.79 * radius * B;
      return {
        question: `An electron is ${num(radius)} × 10⁻¹⁰ m from the axis of its atom. A field of ${B} tesla makes the atom turn as a whole at q B / 2m, with q/2m = 8.79 × 10¹⁰. How much extra speed does this give the electron?`,
        right: { value: v, why: `The atom turns at 8.79 × 10¹⁰ × ${B} = ${num(HALF * B)} rad/s, and multiplying by the distance gives ${num(v)} m/s.` },
        wrong: [
          { value: v / TURN, why: "Speed is the radius times the rate in radians per second, so there's no 2π to divide by.", mistake: "lost-number", work: [`${num(v)} / (2π) = ${num(v / TURN)}`] },
          { value: 2 * v, why: "That's with q B / m, but the carousel turns at half that rate.", mistake: "lost-number", work: [`2 × 8.79 × ${num(radius)} × ${B} = ${num(2 * v)}`] },
          { value: 8.79 * B, why: "That's the speed at 10⁻¹⁰ m. On a carousel you move faster if you're farther out and slower if you're closer in.", mistake: "stopped-early", work: [`8.79 × ${B} = ${num(8.79 * B)}`] },
        ],
        typed: { unit: "m/s", hint: "How fast does a point on a carousel move at a given distance from the axis?" },
        solution: [`The atom turns at ω = 8.79 × 10¹⁰ × ${B} = ${num(HALF * B)} rad/s.`, "On a carousel, your speed is ω times your distance from the axis.", `${num(HALF * B)} × ${num(radius)} × 10⁻¹⁰ = ${num(v)} m/s.`],
        sense: `The electron itself moves at about 2 million m/s, so the field changes that by only ${num((v / 2e6) * 1e6)} millionths.`,
        // The electric field of the growing B gives the electron q r² B / 2 of angular momentum, and that is m v r.
        proof: () => gained(radius * 1e-10, B) / (ELECTRON * radius * 1e-10),
      };
    }
    if (kind === 2) {
      const [who, k, what] = r.pick([["muon", 207, "a short-lived relative of the electron"], ["pion", 273, "a short-lived particle from cosmic rays"], ["antiproton", 1836, "the opposite of a proton"], ["kaon", 966, "a short-lived particle from accelerators"]] as const), f = (14 * B) / k;
      return either(r, {
        question: `${who === "antiproton" ? "An" : "A negative"} ${who}, ${what}, has the same charge as an electron and ${num(k)} times its mass. It can be caught in an atom, where it orbits the nucleus. In 1 tesla, the orbit of an electron is carried around 14 billion times a second. How often is the orbit of the ${who} carried around in ${B} tesla?`,
        right: { value: f * 1000, why: `The rate is q B / 2m, with the particle's own mass on the bottom: 14 × ${B} / ${num(k)} = ${num(f)} billion, or ${num(f * 1000)} million a second.` },
        wrong: [
          { value: 14000 * B, why: "That's for an electron. A heavier particle feels the same sideways force on a much slower carousel.", mistake: "other-case", work: [`14 × ${B} = ${num(14 * B)} billion`] },
          { value: 2000 * f, why: "You started with the 28 for a spin. This is an orbit, and orbits are carried around at half that rate.", mistake: "other-case", work: [`28 × ${B} / ${num(k)} = ${num(2 * f)} billion`] },
          { value: (14000 * B) / Math.sqrt(k), why: "The mass comes in directly, without a square root.", mistake: "wrong-power", work: [`14 × ${B} / √${num(k)} = ${num((14 * B) / Math.sqrt(k))} billion`] },
        ],
        typed: { unit: "million turns a second", hint: "ω = q B / 2m. What has changed, and is it on the top or the bottom?" },
        solution: ["The carousel's sideways force is 2 m v ω, and it has to be as large as q v B.", `The charge is the same, but the mass is ${num(k)} times larger, so the rate has to be ${num(k)} times smaller.`, `14 × ${B} / ${num(k)} = ${num(f)} billion, or ${num(f * 1000)} million turns a second.`],
        sense: "So Larmor's trick works for many electrons at once only because they all have the same ratio of charge to mass. With one of these particles among them, no single carousel would work.",
        proof: () => faster(B, 1e-10, 2e6, ELECTRON * k) / 1e6,
      });
    }
    // Only atoms whose spins cancel: in the others spin and orbit hold together, and the atom has a g of its own.
    const n = r.pick([2, 4, 10, 18, 36, 54]), atom = { 2: "helium", 4: "beryllium", 10: "neon", 18: "argon", 36: "krypton", 54: "xenon" }[n]!, say = (x: number) => `${num(x)} billion turns a second`;
    return {
      question: `In ${B} tesla, the orbit of a single electron is carried around ${num(14 * B)} billion times a second. ${capital(an(atom))} atom has ${n} electrons, which push on each other strongly. Their spins cancel. How fast are all their orbits carried around?`,
      right: { text: say(14 * B), value: 14 * B, why: "The pushes between electrons depend only on their distances, and those look the same from a carousel. So one rate works for all of them." },
      wrong: [
        { text: "Nobody can say, because they push on each other", value: "unknown", why: "It's true that nobody can work out each path. But one slow rotation makes up for the field for all of them, whatever they do to each other.", mistake: "too-messy" },
        { text: say(14 * B * n), value: 14 * B * n, why: `The charge is ${n} times as large, but so is the mass that has to turn.`, mistake: "lost-number", work: [`${n} × ${num(14 * B)} = ${num(14 * B * n)}`] },
        { text: say((14 * B) / n), value: (14 * B) / n, why: "Each electron feels its own sideways force from the field, so they don't have to share one.", mistake: "wrong-power", work: [`${num(14 * B)} / ${n} = ${num((14 * B) / n)}`] },
        { text: say(28 * B), value: 28 * B, why: "That's the rate for a spin, which precesses twice as fast. The question is about the orbits.", mistake: "other-case", work: [`2 × ${num(14 * B)} = ${num(28 * B)}`] },
      ],
      solution: ["Take a carousel that turns at q B / 2m. For every electron, whatever its speed, the carousel's sideways force cancels the magnetic one.", "The pushes between the electrons and the pull of the nucleus at the center depend only on distances, so they look the same from the carousel.", `So the whole crowd moves as it would without a field, while it's carried around at ${num(14 * B)} billion turns a second.`],
      sense: "All electrons have the same ratio of charge to mass. If one were different, the trick would fail.",
      // Every electron at another distance and with another speed: they all gain the same.
      proof: () => { let sum = 0; for (let i = 0; i < n; i++) sum += faster(B, (0.3 + (0.2 * i) / n) * 1e-10, 2e6 + (1e6 * i) / n); return sum / n / 1e9; },
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const [color, atom, length] = r.pick(LINES), B = r.pick([0.5, 1, 1.5, 2, 3, 5]), one = ((length * 1e-9) ** 2 * 14e9 * B) / 3e8, both = 2 * one * 1e12;
    return {
      question: `The ${color} light of ${atom} at ${num(length)} billionths of a meter comes from atoms whose spins cancel. In a field each orbit is carried around, and the line splits into three. One stays in the old place, one is 14 billion vibrations a second higher for each tesla, and one is lower by the same amount. How far apart are the two outer lines in ${B} tesla, in units of 10⁻¹² m? A small change in frequency Δf changes the wavelength by λ² Δf / c, with c = 3 × 10⁸ m/s.`,
      right: { value: both, why: `The outer two are 2 × 14 × ${B} = ${num(28 * B)} billion vibrations a second apart, and λ² times that over c is ${num(both)} × 10⁻¹² m.` },
      wrong: [
        { value: both / 2, why: "That's from the middle line to one outer line. The outer two are twice as far apart.", mistake: "stopped-early", work: [`(${num(length)} × 10⁻⁹)² × ${num(14 * B)} × 10⁹ / (3 × 10⁸) = ${num(one)} m`] },
        { value: 2 * both, why: "You used the 28 for spin for each line. Here the spins cancel, so only the orbits are left.", mistake: "other-case", work: [`2 × ${num(28 * B)} billion instead of ${num(28 * B)} billion`, `2 × ${num(both, 4)} = ${num(2 * both)}`] },
      ],
      typed: { unit: "× 10⁻¹² m", hint: "First find the difference in frequency between the two outer lines. Then turn it into a difference in wavelength." },
      solution: [`In ${B} tesla the orbits are carried around 14 × ${B} = ${num(14 * B)} billion times a second.`, `So one outer line is that much higher and the other that much lower, which makes them ${num(28 * B)} billion vibrations a second apart.`, `In wavelength that's (${num(length)} × 10⁻⁹)² × ${num(28 * B)} × 10⁹ / (3 × 10⁸) = ${num(2 * one)} m.`, `That's ${num(both)} × 10⁻¹² m.`],
      sense: `On the same scale, the line itself is at ${num(length * 1000)}. You need a very good instrument to see the difference, and Zeeman had one in 1896.`,
      proof: () => { const f = LIGHT / (length * 1e-9), d = faster(B); return (LIGHT / (f - d) - LIGHT / (f + d)) * 1e12; },
    };
  }
  if (kind === 1) {
    const [length, g] = r.pick(SUN), B = r.pick([0.1, 0.12, 0.15, 0.18, 0.2, 0.25, 0.28, 0.3, 0.35, 0.4]), shift = round(((length * 1e-9) ** 2 * 14e9 * g * B * 1e12) / 3e8), field = (shift * 1e-12 * 3e8) / ((length * 1e-9) ** 2 * 14e9 * g);
    return {
      question: `In the light of a sunspot, an iron line at ${num(length)} billionths of a meter has split into several. The outer ones are ${num(shift)} × 10⁻¹² m from the middle. This line responds with g = ${g}, which means ${num(14 * g)} billion vibrations a second for each tesla. How strong is the field in the spot? Use Δλ = λ² Δf / c, with c = 3 × 10⁸ m/s.`,
      right: { value: field, why: `The shift corresponds to ${num((shift * 1e-12 * 3e8) / (length * 1e-9) ** 2 / 1e9)} billion vibrations a second. Dividing by ${num(14 * g)} billion for each tesla gives ${num(field)} T.` },
      wrong: [
        { value: field * g, why: `You used 14 billion for each tesla, as for a pure orbit. This line responds ${g} times as strongly.`, mistake: "other-case", work: [`${num((shift * 1e-12 * 3e8) / (length * 1e-9) ** 2 / 1e9, 4)} / 14 = ${num(field * g)}`] },
        { value: field / 2, why: "You split the shift in half, but it's already measured from the middle to one side.", mistake: "lost-number", work: [`${num(field)} / 2 = ${num(field / 2)}`] },
        { value: (shift * 1e-12 * 3e8) / (length * 1e-9) ** 2 / 1e9, why: "That's the change in frequency, in billions a second. You still have to find the field.", mistake: "stopped-early", work: [`${num(shift)} × 10⁻¹² × 3 × 10⁸ / (${num(length)} × 10⁻⁹)² = ${num((shift * 1e-12 * 3e8) / (length * 1e-9) ** 2)}`] },
      ],
      typed: { unit: "T", hint: "First turn the change in wavelength into a change in frequency: Δf = c Δλ / λ²." },
      solution: ["Solve the rule we're given for the frequency: Δf = c Δλ / λ².", `Δf = 3 × 10⁸ × ${num(shift)} × 10⁻¹² / (${num(length)} × 10⁻⁹)² = ${num((shift * 1e-12 * 3e8) / (length * 1e-9) ** 2, 4)} vibrations a second.`, `Each tesla gives ${num(14 * g)} × 10⁹ of them.`, `So the field is ${num((shift * 1e-12 * 3e8) / (length * 1e-9) ** 2 / 1e9, 4)} / ${num(14 * g)} = ${num(field)} T.`],
      sense: `That's ${num(field / 5e-5, 2)} times the Earth's field, over an area larger than our whole planet. George Hale discovered it this way in 1908.`,
      proof: () => solve((b) => { const f = LIGHT / (length * 1e-9); return (LIGHT / (f - g * faster(b)) - LIGHT / f) * 1e12 - shift; }, 0.001, 5),
    };
  }
  if (kind === 2) {
    const B = r.pick([0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1]), v = r.pick([1, 2, 3, 5, 10]), f = 28 * B;
    return {
      question: `In a field of ${B} tesla, the electrons bound in an atom are carried around at q B / 2m, which is ${num(14 * B)} billion turns a second. Now a free electron flies through the same field at ${v} million m/s, at a right angle to it, with no nucleus to hold it. How many times a second does it go around its circle?`,
      right: { value: f, why: `Only the field keeps a free electron on its circle, so q v B = m v ω and ω = q B / m. That's twice as fast, ${num(f)} billion.` },
      wrong: [
        { value: 14 * B, why: "That rate is for electrons held by a nucleus, where the field only changes a motion that's already there. Here the field makes the whole circle.", mistake: "other-case", work: [`14 × ${B} = ${num(14 * B)}`] },
        { value: f * v, why: "A higher speed makes the circle larger, but it doesn't raise the rate. The faster electron has farther to go.", mistake: "wrong-power", work: [`${num(f)} × ${v} = ${num(f * v)}`] },
        { value: 28 * B * TURN, why: "That's in radians, not turns.", mistake: "lost-number", work: [`${num(f)} × 2π = ${num(f * TURN)}`] },
      ],
      typed: { unit: "billion turns a second", hint: "Here the sideways push q v B is the only force. What does it have to equal for motion in a circle?" },
      solution: ["In the atom the nucleus keeps the electron in orbit, and the field only adds a little. The free electron has nothing but the field.", "To move in a circle, the push q v B has to equal m v ω.", "The speed drops out, so ω = q B / m, twice the rate of the carousel.", `So it's 2 × ${num(14 * B)} = ${num(f)} billion turns a second.`],
      sense: "On the carousel we left out some small forces that go as the square of the rate. Next to the pull of a nucleus they don't matter. A free electron has no nucleus, so we can't ignore them, and the trick doesn't work.",
      proof: () => { const speed = v * 1e6, radius = solve((x) => (e * speed * B) - (ELECTRON * speed * speed) / x, 1e-9, 100); return speed / (TURN * radius) / 1e9; },
    };
  }
  const own = r.pick([["a hydrogen atom", 6.58], ["an outer electron of an alkali atom", 1.5], ["a helium atom", 19]] as const), part = r.pick([100, 1000, 10000, 100000]), B = (own[1] * 1e15) / part / 14e9;
  return {
    question: `Larmor's trick works as long as the carousel turns much more slowly than the electrons do. In ${own[0].startsWith("an outer") ? "the outer shell of an alkali atom" : own[0]}, an electron goes around about ${own[1]} × 10¹⁵ times a second. The carousel turns 14 billion times a second for each tesla. In what field would the carousel reach ${part === 100 ? "one hundredth" : part === 1000 ? "one thousandth" : part === 10000 ? "one ten-thousandth" : "one hundred-thousandth"} of the electron's rate?`,
    right: { value: B, why: `The carousel has to turn ${own[1]} × 10¹⁵ / ${num(part)} = ${num((own[1] * 1e15) / part)} times a second, and dividing that by 14 × 10⁹ gives ${num(B)} T.` },
    wrong: [
      { value: B * part, why: "That's where the two rates are equal. The question asks for a small fraction of that.", mistake: "stopped-early", work: [`${own[1]} × 10¹⁵ / (14 × 10⁹) = ${num(B * part)}`] },
      { value: B / 2, why: "28 billion is the rate for spins. The carousel for orbits turns 14 billion times a second in 1 tesla.", mistake: "other-case", work: [`${num((own[1] * 1e15) / part)} / (28 × 10⁹) = ${num(B / 2)}`] },
      { value: B * 1000, why: "You're off by three powers of ten. 14 billion is 14 × 10⁹.", mistake: "lost-number", work: [`${num((own[1] * 1e15) / part)} / (14 × 10⁶) = ${num(B * 1000)}`] },
    ],
    typed: { unit: "T", hint: "How many turns a second does the carousel make then? And how many tesla does that take?" },
    solution: [`The carousel has to turn ${own[1]} × 10¹⁵ / ${num(part)} = ${num((own[1] * 1e15) / part)} times a second.`, "Each tesla gives 14 × 10⁹ turns a second.", `${num((own[1] * 1e15) / part)} / (14 × 10⁹) = ${num(B)} T.`],
    sense: B > 60 ? "No steady magnet on Earth reaches this. Some dead stars have fields like this and far stronger ones, and they squeeze the atoms there out of shape." : "Steady laboratory fields go up to about 45 tesla, and in all of them the trick is an excellent approximation.",
    proof: () => solve((b) => faster(b, 1e-10, TURN * own[1] * 1e5) - (own[1] * 1e15) / part, 0, 50000),
  };
};

/* ---------- 6. Why old physics gives zero ---------- */

const zero: Record<Level, ((r: Random) => Case | Made | null)[]> = {
  1: [
    (r) => {
      const v = r.pick([1, 2, 3, 5, 8]), B = r.pick([0.01, 0.1, 1, 5]), n = r.pick([10, 100, 1000, 1000000]), who = r.pick(["An electron", "A proton"]);
      return {
        question: `${who} circles in a steady field of ${B} tesla at ${v} million m/s, in empty space. How fast is it after ${num(n)} turns? Ignore the little bit of radiation it gives off.`,
        right: { text: `${v} million m/s, the same as before`, value: v, why: "The magnetic push is always at a right angle to the motion, so it bends the path and does no work." },
        wrong: [
          { text: "Faster, because the field pushes it all the time", value: "faster", why: "It does push, but always sideways. To speed something up, a push has to point along the motion.", mistake: "field-gives-energy" },
          { text: "Slower, because circling wears it out", value: "slower", why: "There's no friction in empty space, and a sideways push doesn't take energy away either.", mistake: "runs-down" },
          { text: `${num(v * 2)} million m/s, if the field is strong enough`, value: 2 * v, why: "A stronger field makes the circle smaller, but it doesn't make the motion faster.", mistake: "field-gives-energy" },
        ],
        solution: ["The magnetic force is q v × B, which is always at a right angle to the velocity.", "Only a force along the motion does work. This one has no part along the motion, so it does none.", `The kinetic energy stays the same, and so does the speed: ${v} million m/s.`],
        sense: "This one fact, together with Boltzmann's rule for heat, shows that classical physics can't explain magnets.",
        proof: () => { let x = v, y = 0; for (let i = 0; i < 20000; i++) { const a = 0.01, nx = (x * (1 - (a * a) / 4) - y * a) / (1 + (a * a) / 4), ny = (y * (1 - (a * a) / 4) + x * a) / (1 + (a * a) / 4); x = nx; y = ny; } return Math.hypot(x, y); },
      };
    },
    (r) => {
      const left = r.pick([480, 500, 730, 1200, 2600]), B = r.pick([1, 5, 20]), [here, there] = r.pick([["left", "right"], ["up", "down"], ["north", "south"], ["east", "west"]] as const);
      return {
        question: `Use strictly classical physics. A body has settled at some temperature without a field. In a small part of it, ${num(left)} electrons go ${here} with a certain speed, and on average just as many go ${there}. Now it settles again in a field of ${B} tesla, at the same temperature. How many go ${here} with that speed, on average?`,
        right: { text: `${num(left)}, the same as before`, value: left, why: "By Boltzmann's rule, the number depends only on the energy. The field does no work, so each motion has the same energy as without it." },
        wrong: [
          { text: `More than ${num(left)}, because the field favors one direction`, value: "more", why: "To favor a direction, the field would have to give it a lower energy. It can't, because it does no work on a moving charge.", mistake: "field-gives-energy" },
          { text: `Fewer than ${num(left)}, because the field bends their paths away`, value: "fewer", why: "It bends some of them away, but it bends just as many others into this direction.", mistake: "field-gives-energy" },
        ],
        solution: ["Once a body has settled, it follows Boltzmann's rule: the chance of a motion goes as e^(−energy/kT).", "The magnetic force does no work, so an electron with this speed has the same energy as before.", `So the number is the same too. ${num(left)} go ${here} and just as many go ${there}, and their currents cancel.`],
        sense: "The same is true for every speed and every direction, so there's no current left over anywhere.",
        // All the field does is turn every velocity by some angle. Turn a crowd that goes all ways alike, and count again.
        proof: () => { const share = (bend: number) => { let all = 0, one = 0; for (let i = 0; i < 360; i++) { const w = Math.exp(-1); all += w; if ((i + bend) % 360 < 90) one += w; } return one / all; }; return (left * share(Math.round(17 * B))) / share(0); },
      };
    },
    (r) => {
      const thing = r.pick(["A magnet on a refrigerator door", "A compass needle", "The magnet in a loudspeaker", "A magnetic clasp on a handbag", "A bar magnet in a school"]);
      return {
        question: `${thing} stays magnetic for years without a battery. What does that prove about the world?`,
        right: ["That the world isn't purely classical, since no classical body can settle and stay a magnet", "The angular momentum inside its atoms comes in fixed amounts and can't run down. Only quantum physics has that."],
        wrong: [
          ["Nothing special. The classical laws of electricity and magnetism explain it well", "They tell you what field it makes once its currents are there. They can't tell you why the currents don't die out.", "half-classical"],
          ["That there must be a hidden source of energy driving it", "A steady magnet gives away no energy, so it doesn't need any. Nothing slows down the motion inside an atom.", "runs-down"],
        ],
        solution: ["The magnet has been at about the same temperature for years, so it's had plenty of time to settle.", "In classical physics, a settled body has as many electrons going one way as the other, with or without a field. There couldn't be a magnet left.", "But there it is. So classical physics is missing something, and that's angular momentum in fixed amounts that don't run down."],
        sense: "You don't need a laboratory to see quantum physics at work. A note on a refrigerator door will do.",
        because: "Every bump from heat is a chance for a current to lose a little. After years of bumps a classical magnet would have nothing left, but this one is still holding.",
      };
    },
    (r) => {
      const [scene, who] = r.pick([["The magnets of an accelerator act on a proton that races around the ring", "proton"], ["In an old television a steady magnetic field acts on the electrons of the beam", "electron"], ["The field of the Earth acts on a fast proton from the Sun", "proton"], ["In a bubble chamber a strong steady field acts on a flying electron", "electron"]] as const);
      return {
        question: `${scene}. What can this force change about the ${who}?`,
        right: ["Only the direction it's moving in", "The force is at a right angle to the velocity, so it turns the motion without changing how fast it is."],
        wrong: [
          ["Both its direction and its speed", "To change the speed, a force needs a part along the motion, and the magnetic force has none.", "field-gives-energy"],
          ["Its speed, if the field is strong enough", "No matter how strong the field is, its force is still at a right angle to the motion.", "field-gives-energy"],
        ],
        solution: ["The force is q v × B, and a cross product is at a right angle to both v and B.", "A force at a right angle to the motion does no work.", "So the speed and the energy stay the same, and only the direction changes."],
        sense: "It's like a rope that keeps you moving in a circle. It pulls on you, but you don't get any faster.",
        because: "If a steady field could speed up charges, a magnet on a table would be an engine that runs for free.",
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["a copper coin", "a lump of iron", "a piece of glass", "a crystal of copper sulfate", "a bar of aluminum"]), B = r.pick([1, 5, 20, 45]), T = r.pick([2, 20, 77, 300]);
      return {
        question: `Suppose the world were strictly classical, all the way down to the atoms. How magnetic would ${thing} be in a field of ${B} tesla, after it has settled at ${T} K?`,
        right: ["Not at all", "The field does no work, so it can't change the chances of any motion. Just as many charges go one way as the other."],
        wrong: [
          [T < 100 ? "Very, because it's cold and the field is strong" : "A little, because heat disturbs the order", "Temperature only matters if the field makes a difference in energy, and in classical physics it doesn't.", "field-gives-energy"],
          ["Nearly as much as we measure, just a bit too little", "Classical physics doesn't come close. Every current has an equal one running against it, so the sum is zero.", "half-classical"],
        ],
        solution: [`At ${T} K the chance of each motion goes as e^(−energy/kT).`, "The kinetic energy is the same with the field as without it, because a magnetic force does no work.", "So nothing changes when you turn on the field. There was no net current without it, so there's none now."],
        sense: "It's true for every material, every temperature and every field, and that makes it a very strong statement.",
        because: "The field doesn't appear anywhere in the sum over all motions, so the result can't depend on it. And with no field, the result is zero.",
      };
    },
    (r) => {
      const wait = r.pick(["A second", "A minute", "An hour"]), thing = r.pick(["a block of copper", "a body made of charges that obey only classical physics", "a ring of ordinary wire"]);
      return {
        question: `A field is switched on, and currents start to flow in ${thing}. ${wait} later the field is steady, and the body has settled at room temperature. What has happened to these currents?`,
        right: ["They're gone, because bumps and friction have turned them into heat", "The electric field that drove them was only there while the magnetic field was growing."],
        wrong: [
          ["They keep flowing as long as the field is there", "That happens in atoms, where nothing can wear the motion away. In a wire or a classical body, bumps wear it down.", "half-classical"],
          ["They've grown, because the steady field keeps driving them", "A steady magnetic field does no work. Only a changing one makes an electric field that drives charges.", "field-gives-energy"],
        ],
        solution: ["While the field grows, there's an electric field in circles around it, and that drives the currents.", "Once the field is steady, nothing drives them anymore.", "The moving charges bump into things and their motion turns into heat, so after a moment nothing is left."],
        sense: "Drop a strong magnet through a copper pipe. Currents in the copper slow it down as long as it moves, but once it lies still, they're gone.",
        because: "If they kept flowing, their bumps would make heat forever, and that energy would have to come from nowhere.",
      };
    },
    (r) => {
      const [picture, claim] = r.pick([["the picture of an electron that gains speed in its orbit while the field is switched on", "the push on every atom"], ["the picture of an atom as a top that circles around the field", "the frequencies of atoms in a field"], ["the picture of an atom seen from a carousel", "the turning of the whole atom"]] as const);
      return {
        question: `In this lesson, ${picture} gives the right result for ${claim}. But strict classical physics gives no magnetism at all. What has the picture borrowed from quantum physics?`,
        right: ["A motion inside the atom that stays the same size and never wears out", "In classical physics heat could change that motion freely, and friction would end it."],
        wrong: [
          ["Nothing. The picture is purely classical, so the strict result must be wrong", "The strict result is right for classical physics. The picture is only partly classical, because it lets orbits last.", "half-classical"],
          ["That magnetic forces do work on the electrons", "They don't, in classical physics or in quantum physics. While the field grows, it's the electric field that does the work.", "field-gives-energy"],
        ],
        solution: ["Look for what the picture takes for granted.", "It starts from an electron in an orbit with a certain radius, or an atom with a certain angular momentum, and assumes that it stays that way.", "Classical physics gives no reason for that. Any size would do, and bumps would keep changing it. The fixed amount is quantum physics."],
        sense: "Once you accept that one thing, the picture gives you the right answer. The full quantum calculation gives the same formulas.",
        because: "Take away the fixed motion and let heat share everything out freely, and all these effects are gone.",
      };
    },
    (r) => {
      const body = r.pick(["a metal ball", "a copper plate", "a drop of salt water"]);
      return {
        question: `Put ${body} in an electric field, and its charges shift until one side is positive and the other negative. Even the strictest classical physics says so. Why doesn't a magnetic field arrange the charges in the same way?`,
        right: ["An electric field changes a charge's energy from place to place, and a magnetic field doesn't", "Heat shares out the motions by their energy alone. If the field makes no difference in energy, it makes no difference at all."],
        wrong: [
          ["Magnetic fields are much too weak to arrange charges like that", "Even an endlessly strong one couldn't do it. What matters is the kind of force, not how strong it is.", "half-classical"],
          ["Charges don't feel a magnetic field, so it can't push them to one side", "Moving charges do, and strongly. But the push is always sideways and does no work.", "field-gives-energy"],
        ],
        solution: ["In a body that has settled, the chances go as e^(−energy/kT).", "An electric field does work on a charge that moves along it. So a charge has less energy on one side, and more charges gather there.", "A magnetic field does no work, no matter which way a charge moves. No place and no motion costs less energy, so nothing gets arranged."],
        sense: "The rule is the same but the two fields give different results, and the reason is work.",
        because: "Move a charge around in a steady magnetic field and bring it back at the same speed. No matter what path it took, the field did no work on it.",
      };
    },
  ],
  3: [
    (r) => {
      const place = r.pick(["a box", "a metal plate", "a round cavity"]);
      return {
        question: `In a strong field, the free electrons in ${place} all move in small circles, and all in the same direction. Each circle is a little magnet pointing against the field. Why is the total still zero in classical physics?`,
        right: ["Electrons at the wall bounce along it the other way around, and that cancels the small circles", "They can't finish their circles there. Only a few of them travel along the edge, but they go around the whole area, and area counts as much as current."],
        wrong: [
          ["Half of the electrons circle the other way, so their magnets cancel in pairs", "They all have the same charge, so the field bends them all the same way.", "opposites-cancel"],
          ["Friction has stopped the circles, so there's no current left to make a magnet", "Heat keeps the electrons moving. They circle the whole time, and the total is still zero.", "runs-down"],
          ["It isn't zero, so classical physics does explain a magnet here", "It looks that way as long as you forget the edge. With the edge, the sum is exactly zero.", "half-classical"],
        ],
        solution: ["Deep inside, every small circle has neighbors, and where two circles touch, their currents run opposite ways.", "So no current is left inside. The only place one could remain is along the edge.", "But at the edge, the electrons hit the wall and bounce on, step by step, all the way around in the opposite direction.", "Boltzmann's rule says the two cancel exactly, because near the wall, too, as many electrons go one way as the other."],
        sense: "Niels Bohr found this in 1911, and Hendrika van Leeuwen proved it again in 1919. It was a sign that atoms need new laws.",
        because: "Anywhere in the body, near the wall or far from it, the chance of a motion depends only on its energy, and going left takes as much as going right.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says: "Classical physics can explain a paramagnet. Take small magnets of a fixed strength, free to point anywhere. Their energy is −μ B cos θ, so Boltzmann's rule turns more of them along the field." The calculation is right. Where is the quantum physics hiding?`,
        right: ["In the words \"of a fixed strength\"", "In classical physics, nothing holds an atom's current at one value. Heat could change it, and then the sum over all currents gives zero."],
        wrong: [
          ["In Boltzmann's rule", "That rule is older than quantum physics and works in both.", "half-classical"],
          ["Nowhere, so classical physics does explain paramagnets", "Ask why every atom should have the same μ, and why it should keep it. Classical physics has no answer.", "half-classical"],
          ["In the energy, since a magnetic field can't give any", "For a magnet of fixed strength, the energy −μ B cos θ is right in both. The question is why its strength is fixed.", "field-gives-energy"],
        ],
        solution: ["Go through the argument and ask what allows each step.", "Boltzmann's rule is allowed in classical physics, and so is the energy of a fixed magnet in a field.", "But a magnet of fixed strength is a current that stays the same whatever the field and the heat do. Classical physics has nothing like that.", "So the borrowed piece is the assumption at the start."],
        sense: "Arguments like this are still useful, as long as you keep an eye on what they borrow.",
        because: "Let the strength of each magnet change freely with the motion of its charges, and the same rule gives no magnetism at all.",
      };
    },
    (r) => {
      const where = r.pick(["in a perfectly round and smooth trap", "in empty space, held together in a round cloud", "in the magnetic bottle of a laboratory, far from any wall"]);
      return {
        question: `A cloud of electrons turns freely ${where}. It can keep circling for a long time, so it's a magnet, and yet all of this is classical physics. How does that fit with the rule that classical physics gives no magnetism?`,
        right: ["The rule is for bodies that have settled, and this cloud can't give away its angular momentum", "It has nothing to rub against, so its angular momentum stays, and so does the current. It never reaches the state that Boltzmann's rule describes."],
        wrong: [
          ["It doesn't fit, so the rule is wrong", "The rule has a condition. The body must have settled at some temperature, in surroundings that stand still.", "half-classical"],
          ["The field keeps giving the cloud new energy, and that keeps the current going", "A steady magnetic field doesn't give any. And the cloud doesn't need any, because nothing takes it away.", "field-gives-energy"],
          ["The cloud must secretly be slowing down, so it isn't really a magnet", "What could slow it down? There's nothing here that can take away its angular momentum.", "runs-down"],
        ],
        solution: ["Every rule has conditions. This one is for a body that has settled in its surroundings.", "To settle, the charges have to be able to give away their angular momentum by bumping into something that stands still.", "The free, round cloud can't do that. It keeps its angular momentum, so it keeps its current."],
        sense: "In a wire or a stone there are plenty of bumps, so the rule is true there after a tiny moment.",
        because: "Put a rough wall that stands still into the trap, and the cloud soon stops turning. Then the rule works for it too.",
      };
    },
    (r) => {
      const k = r.pick([2, 5, 10, 100]);
      return {
        question: `Imagine a world where ħ, the unit of angular momentum, is ${k} times smaller, but the electron has the same charge and mass. How strong would the magnet of an electron's spin be there?`,
        right: { text: `Weaker by a factor of ${k}`, value: 1 / k, why: `The moment is g (q/2m) times half of ħ. If ħ went to zero, the moment would vanish, and that's the classical world.` },
        wrong: [
          { text: "Just as strong, since charge and mass are the same", value: 1, why: "Charge and mass only give you the ratio of magnet to angular momentum. How much angular momentum there is depends on ħ.", mistake: "half-classical" },
          { text: `Stronger by a factor of ${k}`, value: k, why: "That's upside down. A smaller unit means less angular momentum, and that makes a weaker magnet.", mistake: "wrong-power", work: [`g (q/2m) × ħ / 2: the ħ is on the top`] },
          { text: `Weaker by a factor of ${num(k * k)}`, value: 1 / (k * k), why: "ħ comes in only once.", mistake: "wrong-power" },
        ],
        solution: ["The magnet of a spin is g (q/2m) times its angular momentum, which is half of ħ.", `If ħ is ${k} times smaller, so is the angular momentum, and so is the magnet.`, "If you keep making ħ smaller, the atomic magnets fade away. At ħ = 0 we're in the classical world, which has none."],
        sense: "So the two results fit together. Magnetism exists because ħ isn't zero.",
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
      right: { value: n, why: `Going from ${half(j)} down to −${half(j)} in steps of one, there are 2 × ${half(j)} + 1 = ${n} rungs.` },
      wrong: [
        { value: 2 * j, why: "That's the number of steps. A ladder has one more rung than it has steps.", mistake: "rungs-and-steps", work: [`2 × ${j} = ${2 * j}`] },
        { value: Number.isInteger(j) ? j + 1 : j + 0.5, why: "You counted only the rungs from zero up. The arrow can also point the other way.", mistake: "rungs-and-steps", work: [`Without the rungs below zero: ${Number.isInteger(j) ? j + 1 : j + 0.5}`] },
        { value: j * (j + 1), why: "That's J² in units of ħ², the squared length of the whole arrow. It isn't a number of rungs.", mistake: "plain-arrow", work: [`${j} × ${j + 1} = ${num(j * (j + 1))}`] },
      ],
      typed: { unit: "results", hint: "Write out the ladder: j, j − 1, and so on down to −j. Then count." },
      solution: [`The results form a ladder with steps of one unit, from ${half(j)} to −${half(j)}.`, n <= 6 ? `They're ${list(j)}. That makes ${n}.` : `From top to bottom there are ${2 * j} steps, and there's always one more rung than steps, so ${n}.`],
      sense: `If you sent a beam of these atoms through an uneven field, it would come out as ${n} beams.`,
      proof: () => rungs(j).length,
    };
    if (kind === 1) return {
      question: `A beam of ${r.pick(["unknown atoms", "atoms from an oven", "atoms of a new element", "atoms from a hot wire", "atoms from a discharge tube"])} goes through an uneven field and comes out as ${num(n)} separate beams. What is j for these atoms?`,
      right: { value: j, why: `The number of rungs is 2j + 1 = ${n}, so 2j = ${n - 1} and j = ${half(j)}.` },
      wrong: [
        { value: n / 2, why: "First take away the one extra rung, and then halve.", mistake: "rungs-and-steps", work: [`${n} / 2 = ${num(n / 2)}`] },
        { value: n - 1, why: "That's the number of steps from top to bottom, which is 2j. You still have to halve it.", mistake: "stopped-early", work: [`${n} − 1 = ${n - 1}`] },
        { value: n, why: "The number of beams is 2j + 1, not j.", mistake: "rungs-and-steps" },
      ],
      typed: { unit: "", hint: "Each beam is one rung. The ladder goes from j down to −j in steps of one." },
      solution: ["Each beam is one rung of the ladder.", `From the top rung to the bottom one there ${n === 2 ? "is" : "are"} ${n} − 1 = ${n - 1} ${n === 2 ? "step" : "steps"} of one unit, and that distance is 2j.`, `So j = ${n - 1} / 2 = ${half(j)}.`],
      sense: Number.isInteger(j) ? "An odd number of beams means there's a rung at zero, so j is a whole number." : "An even number of beams means there's none in the middle, so j is a whole number and a half.",
      proof: () => solve((x) => 2 * x + 1 - n, 0, 50),
    };
    const m = rungs(j), good = r.pick(m), off = r.pick([0.5, 1.5, 0.25, 0.7]) * r.sign(), odd = round(good + off);
    if (Math.abs(odd) >= j || m.includes(odd) || j < 1) return null;
    const fine = r.some(m.filter((x) => x !== 0), 2);
    const show = (x: number) => `${Number.isInteger(2 * x) ? half(x) : num(x)} ħ`;
    return {
      question: `${capital(an(atom))} atom has j = ${half(j)}. Which of these can you never find when you measure its angular momentum along a direction?`,
      right: { text: show(odd), value: odd, why: `The rungs are one unit apart, starting at ${half(j)}. This value falls between two of them.` },
      wrong: fine.map((x) => ({ text: show(x), value: x, why: x < 0 ? "This is a rung below zero. The arrow points mostly the other way then, and that's allowed." : `This is a rung: ${half(j)} minus a whole number.`, mistake: "rungs-and-steps" })),
      solution: [`Start at the top, at ${half(j)}, and go down in steps of one.`, n <= 6 ? `The rungs are ${list(j)}.` : `The rungs are ${m.slice(0, 3).map(half).join(", ")} and so on, down to −${half(j)}.`, `${show(odd)} isn't one of them.`],
      sense: "An ordinary arrow could give you any value between the two ends, but an atom can't.",
      proof: () => [odd, ...fine].find((x) => !Number.isInteger(round(j - x, 6)))!,
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), [atom, , jAtom] = r.pick(ATOMS), j = r.pick([jAtom, jAtom, 1, 2, 3, 5, 5.5, 9, 10, 12]), sq = j * (j + 1), what = j === jAtom ? `${an(atom)} atom` : j === 5.5 ? "a nucleus" : j > 8 ? "a rotating molecule" : r.pick(["an atom", "a nucleus", "a rotating molecule"]);
    const hint = "No direction is special. So J² is three times the average of J_z² over the rungs, which comes out as j (j + 1).";
    if (kind === 0) return {
      question: `${capital(what)} has j = ${half(j)}. What is J², the square of its total angular momentum, in units of ħ²?`,
      right: { value: sq, why: `J² = j (j + 1) = ${j} × ${j + 1} = ${num(sq)}.` },
      wrong: [
        { value: j * j, why: "That would be true only if the arrow could lie fully along a line. It never does, because there's always some of it sideways.", mistake: "plain-arrow", work: [`${j}² = ${num(j * j)}`] },
        { value: sq / 3, why: "That's the average of J_z² alone. The other two directions have just as much.", mistake: "lost-number", work: [`${j} × ${j + 1} / 3 = ${num(sq / 3)}`] },
        { value: 2 * j + 1, why: "That's how many rungs there are.", mistake: "rungs-and-steps", work: [`2 × ${j} + 1 = ${num(2 * j + 1)}`] },
        { value: Math.sqrt(sq), why: "That's the length itself. The question asks for its square.", mistake: "stopped-early", work: [`√${num(sq)} = ${num(Math.sqrt(sq))}`] },
      ],
      typed: { unit: "ħ²", hint },
      solution: ["By the Pythagorean theorem, J² is the sum of the squares along three directions, and on average the three are equal.", j <= 2.5 ? `The rungs are ${list(j)}. The average of their squares is ${num(sq / 3)}.` : `The average of the squared rungs from ${half(j)} to −${half(j)} is ${num(sq / 3)}.`, `Three times that is ${num(sq)}, and the rule agrees: j (j + 1) = ${j} × ${j + 1}.`],
      sense: `That's more than j² = ${num(j * j)}, by ${j}.`,
      proof: () => 3 * meanSquare(j),
    };
    if (kind === 1) {
      const m = r.pick(rungs(j)), side = sq - m * m;
      return {
        question: `${capital(what)} has j = ${half(j)} and is on the rung J_z = ${half(m)} ħ. How large is the sideways part, J_x² + J_y², in units of ħ²?`,
        right: { value: side, why: `J² = ${j} × ${j + 1} = ${num(sq)}, and the part along z uses up ${num(m * m)} of it. That leaves ${num(side)}.` },
        wrong: [
          { value: j * j - m * m, why: Math.abs(m) === j ? "Then there would be nothing left sideways on this rung. But the whole arrow is longer than its highest rung." : "You used j² for the square of the whole arrow, but it's j (j + 1).", mistake: "plain-arrow", work: [`${num(j * j)} − ${num(m * m)} = ${num(j * j - m * m)}`] },
          { value: sq, why: "That's the square of the whole arrow. You still have to subtract the part along z.", mistake: "stopped-early", work: [`${j} × ${j + 1} = ${num(sq)}`] },
          { value: (2 * sq) / 3, why: "That's the average over all the rungs. On one particular rung it's different.", mistake: "lost-number", work: [`${num(sq)} × 2 / 3 = ${num((2 * sq) / 3)}`] },
          { value: Math.sqrt(side), why: "That's the length of the sideways part. The question asks for its square.", mistake: "stopped-early", work: [`√${num(side)} = ${num(Math.sqrt(side))}`] },
        ],
        typed: { unit: "ħ²", hint: "Pythagoras says J² = J_x² + J_y² + J_z². Start by finding J²." },
        solution: [`The square of the whole arrow is j (j + 1) = ${j} × ${j + 1} = ${num(sq)}.`, `Along z it has ${half(m)}, and the square of that is ${num(m * m)}.`, `By the Pythagorean theorem, the rest is sideways: ${num(sq)} − ${num(m * m)} = ${num(side)}.`],
        sense: "It's never zero. The arrow can't point exactly along a line, and nobody can say which way the rest of it points.",
        // The whole square by counting over the rungs, not by the rule.
        proof: () => 3 * meanSquare(j) - m * m,
      };
    }
    return {
      question: `Measurements on ${j === jAtom ? r.pick(["some atoms", "an ion in a crystal", "a gas of atoms"]) : j === 5.5 ? "a nucleus" : j > 8 ? "a rotating molecule" : r.pick(["a rotating molecule", "a nucleus"])} give J² = ${num(sq)} ħ². What's the most angular momentum you can find along a line, in units of ħ?`,
      right: { value: j, why: `We need j (j + 1) = ${num(sq)}, and j = ${half(j)} works, because ${j} × ${j + 1} = ${num(sq)}.` },
      wrong: [
        { value: Math.sqrt(sq), why: "That's the length of the whole arrow, and it can never lie fully along a line.", mistake: "plain-arrow", work: [`√${num(sq)} = ${num(Math.sqrt(sq))}`] },
        { value: j + 1, why: "You took the larger of the two factors in j (j + 1).", mistake: "rungs-and-steps", work: [`${j} × ${j + 1} = ${num(sq)}`] },
        { value: Math.sqrt(sq / 3), why: "That's a typical size along one direction, not the largest one.", mistake: "lost-number", work: [`√(${num(sq)} / 3) = ${num(Math.sqrt(sq / 3))}`] },
        { value: sq / 2, why: "Half of the square isn't the length. Look for a number that gives this when you multiply it by one more than itself.", mistake: "wrong-power", work: [`${num(sq)} / 2 = ${num(sq / 2)}`] },
      ],
      typed: { unit: "ħ", hint: "Which whole or half number gives this when you multiply it by one more than itself?" },
      solution: ["J² is j (j + 1), and the most you find along a line is j.", `So we need a number that gives ${num(sq)} when it's multiplied by one more than itself. The square root of ${num(sq)} is ${num(Math.sqrt(sq))}, so try a little below that.`, `${j} × ${j + 1} = ${num(sq)}, so j = ${half(j)}.`],
      sense: "Only whole and half numbers can come out. If you got anything else, the measurement would be off.",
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
        ? `${capital(an(atom))} atom has j = ${half(j)}. Draw its angular momentum as an arrow with its true length. When the atom is on its highest rung, what's the angle between the arrow and the field, in degrees?`
        : `${capital(an(atom))} atom has j = ${half(j)} and is on the rung ${half(m)}. Draw its angular momentum as an arrow with its true length. At what angle does the arrow lean away from the field, in degrees?`,
      right: { value: angle, why: `The arrow is √(${j} × ${j + 1}) = ${num(Math.sqrt(sq))} long and has ${half(m)} along the field. cos θ = ${num(m / Math.sqrt(sq))}, so θ = ${num(angle)}°.` },
      wrong: [
        kind === 0
          ? { value: 0, why: "Then the arrow would be only j long. It's longer than that, so even on the highest rung some of it is sideways.", mistake: "plain-arrow", work: [`cos θ = ${j} / ${j} = 1, so θ = 0`] }
          : { value: Math.acos(m / j) / RAD, why: "You used j for the length of the arrow. The true length is the square root of j (j + 1).", mistake: "plain-arrow", work: [`cos θ = ${m} / ${j} = ${num(m / j)}`, `θ = ${num(Math.acos(m / j) / RAD)}°`] },
        { value: Math.acos(m / sq) / RAD, why: "You left out the square root. j (j + 1) is the square of the length.", mistake: "stopped-early", work: [`cos θ = ${m} / ${num(sq)} = ${num(m / sq)}`, `θ = ${num(Math.acos(m / sq) / RAD)}°`] },
        { value: 90 - angle, why: "That's the angle between the arrow and the plane at right angles to the field. The part along the field goes with the cosine.", mistake: "wrong-power", work: [`sin θ = ${num(m / Math.sqrt(sq))}`, `θ = ${num(90 - angle)}°`] },
        { value: angle * RAD, why: "That's in radians, but the question asks for degrees.", mistake: "lost-number", work: [`θ = ${num(angle * RAD)}`] },
      ],
      typed: { unit: "°", hint: "How long is the arrow, and how much of it lies along the field? Dividing the two gives you the cosine." },
      solution: [`The length of the arrow is √(j (j + 1)) = √${num(sq)} = ${num(Math.sqrt(sq))}.`, `Along the field it has ${half(m)}.`, `So cos θ = ${m} / ${num(Math.sqrt(sq))} = ${num(m / Math.sqrt(sq))}, and θ = ${num(angle)}°.`],
      sense: kind === 0 ? (j < 1 ? "For j = ½ the arrow never gets closer than this. It's hardly lined up at all." : j > 5 ? "The larger j is, the closer it can get. An ordinary top can get so close that you'd never see the difference." : "It's still far from lined up, and this is the best it can do.") : "This is only a picture. Nobody can say which way the sideways part points.",
      proof: () => Math.atan(Math.sqrt(3 * meanSquare(j) - m * m) / m) / RAD,
    };
  }
  if (kind === 2) {
    const j = r.pick([10, 20, 30, 50, 80, 100, 150, 200, 300, 500, 1000]), angle = Math.atan(1 / Math.sqrt(j)) / RAD, back = r.chance(0.5), thing = r.pick(["A large molecule", "A cluster of atoms", "A big molecule in a cold gas"]);
    if (back) return {
      question: `${thing} is rotating with a large j. On its highest rung, its arrow leans only ${num(angle)}° away from the field. About how large is j?`,
      right: { value: j, why: `On the highest rung there's j along the field and √j sideways, so tan θ = 1/√j. That gives j = 1 / tan² ${num(angle)}° = ${num(j)}.` },
      wrong: [
        { value: Math.sqrt(j), why: "That's the square root of j. The tangent is one over that root, so you still have to square it.", mistake: "stopped-early", work: [`1 / tan ${num(angle)}° = ${num(Math.sqrt(j))}`] },
        { value: 2 * j, why: "Then the sideways part would have to be the square root of 2j. But its square is J² − J_z² = j (j + 1) − j², which is j.", mistake: "lost-number", work: [`2 / tan² ${num(angle)}° = ${num(2 * j)}`] },
        { value: 90 / angle, why: "The angle isn't inversely proportional to j. It goes as one over the square root.", mistake: "wrong-power", work: [`90 / ${num(angle)} = ${num(90 / angle)}`] },
      ],
      typed: { unit: "", hint: "On the highest rung J_z = j. How much is left sideways? Use J² = j (j + 1)." },
      solution: ["On the highest rung there's j along the field.", "Sideways there's J² − J_z² = j (j + 1) − j² = j, so that part is √j long.", `tan θ = √j / j = 1/√j. Here tan ${num(angle)}° = ${num(Math.tan(angle * RAD))}.`, `So √j = ${num(Math.sqrt(j))}, and j is about ${num(j)}.`],
      sense: "A toy top has a j beyond 10³⁰, so its smallest angle is far too small to ever be seen.",
      proof: () => solve((x) => Math.acos(x / Math.sqrt(x * (x + 1))) / RAD - angle, 0.5, 5000),
    };
    return {
      question: `${thing} is rotating with j = ${num(j)}. How close can its arrow get to the direction of the field? Give the smallest angle, in degrees.`,
      right: { value: angle, why: `On the highest rung there are ${num(j)} units along the field and √${num(j)} = ${num(Math.sqrt(j))} sideways. So tan θ = ${num(1 / Math.sqrt(j))}, and θ = ${num(angle)}°.` },
      wrong: [
        { value: 0, why: "It never gets all the way there. J² is j (j + 1) and not j², so some of it is always sideways.", mistake: "plain-arrow", work: [`cos θ = ${num(j)} / ${num(j)} = 1, so θ = 0`] },
        { value: Math.atan(1 / j) / RAD, why: "The sideways part is √j units long, not one unit.", mistake: "wrong-power", work: [`tan θ = 1 / ${num(j)}`, `θ = ${num(Math.atan(1 / j) / RAD)}°`] },
        { value: angle * RAD, why: "That's in radians.", mistake: "lost-number", work: [`θ = ${num(angle * RAD)}`] },
      ],
      typed: { unit: "°", hint: "On the highest rung, how much is along the field, and how much is left sideways?" },
      solution: [`On the highest rung there are ${num(j)} units along the field.`, `Sideways there's J² − J_z² = j (j + 1) − j² = j = ${num(j)}, so that part is √${num(j)} = ${num(Math.sqrt(j), 4)} units long.`, `tan θ = ${num(Math.sqrt(j), 4)} / ${num(j)} = ${num(1 / Math.sqrt(j))}, and θ = ${num(angle)}°.`],
      sense: "For j = ½ the smallest angle is 54.7°. The larger j gets, the more it's like an ordinary top.",
      proof: () => Math.acos(j / Math.sqrt(j * (j + 1))) / RAD,
    };
  }
  const j = r.pick([1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5]), shares = rungs(j), top = r.pick(j === 1 ? [1] : [1, 2]), gone = shares.slice(0, top), left = shares.slice(top), mean = left.reduce((a, m) => a + m * m, 0) / left.length;
  const atom = r.pick(["Some atoms", "Certain ions", "The atoms of a beam"]);
  return {
    question: `${atom} with j = ${half(j)} are spread evenly over all their rungs. A filter removes ${top === 1 ? "the ones on the highest rung" : "the ones on the two highest rungs"}. For the atoms that are left, what's the average of J_z², in units of ħ²?`,
    right: { value: mean, why: `The rungs that are left are ${left.map(half).join(", ")}. The average of their squares is ${num(left.reduce((a, m) => a + m * m, 0))} / ${left.length} = ${num(mean)}.` },
    wrong: [
      { value: (j * (j + 1)) / 3, why: "That's the average over all the rungs. The filter has changed the crowd, and now the directions aren't all alike.", mistake: "stopped-early", work: [`${j} × ${j + 1} / 3 = ${num((j * (j + 1)) / 3)}`] },
      { value: left.reduce((a, m) => a + m * m, 0) / shares.length, why: `You divided by the old number of rungs, but only ${left.length} ${left.length === 1 ? "is" : "are"} left.`, mistake: "rungs-and-steps", work: [`${num(left.reduce((a, m) => a + m * m, 0))} / ${shares.length} = ${num(left.reduce((a, m) => a + m * m, 0) / shares.length)}`] },
      { value: (left.reduce((a, m) => a + m, 0) / left.length) ** 2, why: "You averaged first and squared afterward. That way the rungs above and below zero cancel, so square each one first.", mistake: "opposites-cancel", work: [`The average rung is ${num(left.reduce((a, m) => a + m, 0) / left.length)}`, `Squared: ${num((left.reduce((a, m) => a + m, 0) / left.length) ** 2)}`] },
    ],
    typed: { unit: "ħ²", hint: "Write down the rungs that are left, square each one, and take the average." },
    solution: [`All the rungs are ${list(j)}. The filter removes ${gone.map(half).join(" and ")}.`, `That leaves ${left.map(half).join(", ")}, with the squares ${left.map((m) => num(m * m)).join(", ")}.`, `The squares add up to ${num(left.reduce((a, m) => a + m * m, 0))}, and dividing by ${left.length} gives ${num(mean)}.`],
    sense: `In the full crowd it was ${num((j * (j + 1)) / 3)}, a third of j (j + 1). After the filter, the field's direction is special, so the rule with the third no longer works.`,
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
        { value: MEV * B, why: "The g is missing. It tells you how strong a magnet goes with one unit of angular momentum.", mistake: "other-case", work: [`0.058 × ${B} = ${num(MEV * B)}`] },
        { value: step * 2 * j, why: "That's from the lowest level to the highest. The question asks for one step.", mistake: "rungs-and-steps", work: [`${num(step)} × ${num(2 * j)} = ${num(step * 2 * j)}`] },
        { value: (MEV * B) / g, why: "That's upside down. A larger g means a stronger magnet, so it takes more energy to turn it.", mistake: "wrong-power", work: [`0.058 × ${B} / ${g} = ${num((MEV * B) / g)}`] },
        { value: MEV * g, why: `That's the step in 1 tesla.`, mistake: "stopped-early", work: [`0.058 × ${g} = ${num(MEV * g)}`] },
      ],
      typed: { unit: "thousandths of an eV", hint: "U = g μ_B B × (J_z/ħ), and J_z changes by one unit from rung to rung." },
      solution: ["The energy is g μ_B B times the number of the rung.", "Neighboring rungs differ by one, so one step is g μ_B B.", `${g} × 0.058 × ${B} = ${num(step)} thousandths of an electronvolt.`],
      sense: "At room temperature, the random jostling of heat is worth about 25 thousandths of an eV, far more than a step like this.",
      proof: () => ((g * MOMENT * B) / EV) * 1000,
    });
    if (kind === 1) return either(r, {
      question: `In 1 tesla, a photon with 14 billion vibrations a second lifts an atom with g = 1 by one step. What frequency does it take for ${an(atom)} atom, with g = ${g}, in ${B} tesla?`,
      right: { value: f, why: `The step is proportional to g and to B: 14 × ${g} × ${B} = ${num(f)} billion vibrations a second.` },
      wrong: [
        { value: PER_G * B, why: "The g is missing.", mistake: "other-case", work: [`14 × ${B} = ${num(PER_G * B)}`] },
        { value: f * 2 * j, why: "That's enough energy for the whole ladder at once. The question asks for one step, and all the steps are the same size.", mistake: "rungs-and-steps", work: [`${num(f)} × ${num(2 * j)} = ${num(f * 2 * j)}`] },
        { value: (PER_G * g) / B, why: "That's upside down. In a stronger field the levels fan out more, so the photon needs a higher frequency.", mistake: "wrong-power", work: [`14 × ${g} / ${B} = ${num((PER_G * g) / B)}`] },
        { value: PER_G * g, why: "That's for 1 tesla.", mistake: "stopped-early", work: [`14 × ${g} = ${num(PER_G * g)}`] },
      ],
      typed: { unit: "GHz", hint: "A billion vibrations a second is 1 GHz. How does one step of the ladder depend on g and on B?" },
      solution: ["A photon brings the energy h f, and that has to equal one step, g μ_B B.", "For g = 1 in 1 tesla, that's 14 billion vibrations a second.", `Here it's 14 × ${g} × ${B} = ${num(f)} billion a second, or ${num(f)} GHz.`],
      sense: "It's also the rate at which the atom circles around the field, so the top and the ladder agree.",
      proof: () => turning(g * MOMENT, B, 0.5, -0.5) / PLANCK / 1e9,
    });
    if (kind === 2) {
      const [who, rate, unit] = r.chance(0.5) ? [r.pick(["The spin of an electron", "The spin of a free electron in a crystal"]), 28 * B, "billion"] as const : ((q) => [`The spin of ${an(q[0])} nucleus`, q[1] * B, "million"] as const)(r.pick(NUCLEI.filter((q) => q[3] === 0.5))), say = (x: number) => `${num(x)} ${unit} vibrations a second`;
      return {
        question: `${who} circles ${num(rate)} ${unit} times a second around a field of ${B} tesla. It has only two levels, up and down. Which photon lifts it from the lower one to the upper one?`,
        right: { text: `One with ${say(rate)}`, value: rate, why: "One step of energy is ħ times the rate of circling in radians per second. So the photon's frequency is the number of turns a second." },
        wrong: [
          { text: "You can't tell, because circling has nothing to do with energy levels", value: "unknown", why: "Both come from g (q/2m) B. The top and the ladder are two views of the same thing.", mistake: "two-views" },
          { text: `One with ${say(rate / 2)}`, value: rate / 2, why: "That's half a step, from the middle to the upper level. But the lower level is just as far below the middle, so it takes a whole step.", mistake: "rungs-and-steps", work: [`½ × ${num(rate)} = ${num(rate / 2)}`] },
          { text: `One with ${say(rate * TURN)}`, value: rate * TURN, why: "There's a 2π too many. Turns a second go with vibrations a second, and radians a second go with radians a second.", mistake: "lost-number", work: [`2π × ${num(rate)} = ${num(rate * TURN)}`] },
        ],
        solution: ["The spin circles at the rate ω = g (q/2m) B.", "From rung to rung, its angular momentum along the field changes by ħ, so its magnet changes by g (q/2m) ħ. Multiply by B and you get one step of energy, ħ ω.", `A photon brings h f = ħ ω, so f is the number of turns a second, ${num(rate)} ${unit}.`],
        sense: "If you change the field, both change together. So the photon's frequency tells you how fast the spin circles, without your having to watch it.",
        proof: () => (unit === "billion" ? turning(2 * MOMENT, B, 0.5, -0.5) / PLANCK / 1e9 : ((x) => byPhoton(x[2], x[3], B) / 1e6)(NUCLEI.find((x) => Math.abs(x[1] * B - rate) < 1e-9)!)),
      };
    }
    const F = r.pick([5.6, 9.5, 14, 28, 35, 42, 70, 94, 140]), field = F / (PER_G * g);
    return either(r, {
      question: `A microwave source makes photons with ${num(F)} billion vibrations a second. In what field do they lift ${an(atom)} atom, with g = ${g}, by exactly one step? For g = 1, a step takes 14 billion a second for each tesla.`,
      right: { value: field, why: `This atom needs 14 × ${g} = ${num(PER_G * g)} billion a second for each tesla, and ${num(F)} / ${num(PER_G * g)} = ${num(field)} T.` },
      wrong: [
        { value: F / PER_G, why: "The g is missing. This atom's levels fan out with a g of their own.", mistake: "other-case", work: [`${num(F)} / 14 = ${num(F / PER_G)}`] },
        { value: (F * g) / PER_G, why: "The g ended up on the wrong side. A stronger magnet needs less field for the same step.", mistake: "wrong-power", work: [`${num(F)} × ${g} / 14 = ${num((F * g) / PER_G)}`] },
        { value: (PER_G * g) / F, why: "That's upside down. Photons with a higher frequency need a stronger field.", mistake: "wrong-power", work: [`${num(PER_G * g)} / ${num(F)} = ${num((PER_G * g) / F)}`] },
      ],
      typed: { unit: "T", hint: "How many billion vibrations a second does this atom need in 1 tesla?" },
      solution: [`In 1 tesla, one step of this atom takes 14 × ${g} = ${num(PER_G * g)} billion vibrations a second.`, "The step is proportional to the field.", `So the field is ${num(F)} / ${num(PER_G * g)} = ${num(field)} T.`],
      sense: "In practice you keep the microwaves the same and slowly turn up the field until the atoms absorb them.",
      proof: () => solve((b) => (g * MOMENT * b) / PLANCK / 1e9 - F, 0, 100),
    });
  }
  if (level === 2) {
    const kind = r.int(0, 2), [atom, g, j] = r.pick(ATOMS), B = r.pick([0.2, 0.5, 1, 2, 3, 5]);
    if (kind === 0) return {
      question: `${capital(an(atom))} atom has j = ${half(j)} and g = ${g}. One Bohr magneton in 1 tesla is worth 0.058 thousandths of an electronvolt. How far apart are its lowest and highest levels in ${B} tesla?`,
      right: { value: 2 * j * MEV * g * B, why: `One step is ${g} × 0.058 × ${B} = ${num(MEV * g * B)}, and there are 2j = ${2 * j} of them from bottom to top.` },
      wrong: [
        { value: (2 * j + 1) * MEV * g * B, why: `There are ${2 * j + 1} levels, but only ${2 * j} ${j === 0.5 ? "gap" : "gaps"} between them.`, mistake: "rungs-and-steps", work: [`${2 * j + 1} × ${num(MEV * g * B)} = ${num((2 * j + 1) * MEV * g * B)}`] },
        { value: j * MEV * g * B, why: "That's from the middle to the top. The ladder goes just as far down.", mistake: "rungs-and-steps", work: [`${j} × ${num(MEV * g * B)} = ${num(j * MEV * g * B)}`] },
        { value: 2 * j * MEV * B, why: "The g is missing.", mistake: "other-case", work: [`${2 * j} × 0.058 × ${B} = ${num(2 * j * MEV * B)}`] },
        { value: MEV * g * B, why: "That's just one step.", mistake: "stopped-early", work: [`${g} × 0.058 × ${B} = ${num(MEV * g * B)}`] },
      ],
      typed: { unit: "thousandths of an eV", hint: "How large is one step, and how many steps are there from bottom to top?" },
      solution: [`One step is g μ_B B = ${g} × 0.058 × ${B} = ${num(MEV * g * B)} thousandths of an eV.`, `The rungs go from ${half(j)} to −${half(j)}, which is ${2 * j} ${j === 0.5 ? "step" : "steps"}.`, `${2 * j} × ${num(MEV * g * B)} = ${num(2 * j * MEV * g * B)} thousandths of an eV.`],
      sense: `Without the field, all ${2 * j + 1} levels have the same energy.`,
      proof: () => (turning(g * j * MOMENT, B, 1, -1) / EV) * 1000,
    };
    if (kind === 1) {
      const f = round(PER_G * g * B), got = f / (PER_G * B);
      return {
        question: `In ${B} tesla, certain atoms absorb microwaves with ${num(f)} billion vibrations a second and climb one step of their ladder. For g = 1 it would take 14 billion a second for each tesla. What is g for these atoms?`,
        right: { value: got, why: `With g = 1 it would take 14 × ${B} = ${num(PER_G * B)} billion a second. They need ${num(f)}, so g = ${num(f)} / ${num(PER_G * B)} = ${num(got)}.` },
        wrong: [
          { value: f / PER_G, why: `You also have to divide by the field, ${B} tesla.`, mistake: "stopped-early", work: [`${num(f)} / 14 = ${num(f / PER_G)}`] },
          { value: (PER_G * B) / f, why: "That's upside down. A larger g needs photons with a higher frequency.", mistake: "wrong-power", work: [`${num(PER_G * B)} / ${num(f)} = ${num((PER_G * B) / f)}`] },
          { value: got / 2, why: "You compared it with 28, but that's for pure spin and already has g = 2 in it.", mistake: "other-case", work: [`${num(f)} / (28 × ${B}) = ${num(got / 2)}`] },
        ],
        typed: { unit: "", hint: "What frequency would an atom with g = 1 need in this field?" },
        solution: ["The photon brings h f, and one step is g μ_B B.", `With g = 1, the step in ${B} tesla would take 14 × ${B} = ${num(PER_G * B)} billion vibrations a second.`, `These atoms need ${num(f)}, so g = ${num(f)} / ${num(PER_G * B)} = ${num(got)}.`],
        sense: got > 1.95 && got < 2.05 ? "A g of 2 means pure spin." : got < 1 ? "It's below 1, so spin and orbit point opposite ways here." : "It's neither 1 nor 2, so it's a mixture of orbit and spin.",
        proof: () => solve((q) => turning(q * MOMENT, B, 0.5, -0.5) / PLANCK / 1e9 - f, 0, 20),
      };
    }
    const m = r.pick(rungs(j).filter((x) => x !== 0)), U = m * g * MEV * B;
    return {
      question: `The energy of an atom in a field is U = g μ_B B × (J_z/ħ), counted from the level without a field. ${capital(an(atom))} atom with g = ${g} is on the rung ${half(m)}. What's its energy in ${B} tesla? One Bohr magneton in 1 tesla is worth 0.058 thousandths of an eV.`,
      right: { value: U, why: `${g} × 0.058 × ${B} × ${m < 0 ? `(${num(m)})` : num(m)} = ${num(U)} thousandths of an eV.` },
      wrong: [
        { value: -U, why: "The sign is reversed. The electron's charge is negative, so its magnet points opposite to J. When J points along the field, the energy is high.", mistake: "lost-number", work: [`−μ B with μ along J: ${num(-U)}`] },
        { value: Math.sign(U) * g * MEV * B, why: `That's one step, but the atom is on the rung ${half(m)}.`, mistake: "stopped-early", work: [`${g} × 0.058 × ${B} = ${num(g * MEV * B)}`] },
        { value: m * MEV * B, why: "The g is missing.", mistake: "other-case", work: [`0.058 × ${B} × ${m < 0 ? `(${num(m)})` : num(m)} = ${num(m * MEV * B)}`] },
        { value: (m + j) * g * MEV * B, why: "You counted from the lowest level. The question counts from the level without a field, which is in the middle.", mistake: "rungs-and-steps", work: [`Counted from the bottom: ${num(m + j)} × ${num(g * MEV * B)} = ${num((m + j) * g * MEV * B)}`] },
      ],
      typed: { unit: "thousandths of an eV", hint: "Put in the number of the rung with its sign." },
      solution: [`One step is g μ_B B = ${g} × 0.058 × ${B} = ${num(g * MEV * B)} thousandths of an eV.`, `The rung is ${half(m)}, so U = ${num(g * MEV * B)} × ${m < 0 ? `(${num(m)})` : num(m)} = ${num(U)}.`, `${m > 0 ? "J points along the field, so the magnet points against it, and that's a high energy." : "J points against the field, so the magnet points along it, and that's a low energy."}`],
      sense: "The levels are spread evenly above and below the old one, so their average hasn't moved.",
      proof: () => (turning(g * j * MOMENT, B, 0, -m / j) / EV) * 1000,
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [atom, g] = r.pick(ATOMS), T = r.pick([0.5, 1, 2, 4, 10, 20, 77, 300]), B = (0.0862 * T) / (MEV * g);
    return {
      question: `When can a field compete with heat? The energy of heat, kT, is 0.0862 thousandths of an electronvolt for each kelvin. In what field is one step of ${an(atom)} atom, with g = ${g}, as large as kT at ${T} K? One Bohr magneton in 1 tesla is worth 0.058 thousandths of an eV.`,
      right: { value: B, why: `kT is 0.0862 × ${T} = ${num(0.0862 * T)}, and one step in 1 tesla is ${g} × 0.058 = ${num(MEV * g)}. Dividing the first by the second gives ${num(B)} T.` },
      wrong: [
        { value: B * g, why: "The g is missing from the step.", mistake: "other-case", work: [`${num(0.0862 * T)} / 0.058 = ${num(B * g)}`] },
        { value: 1 / B, why: "That's upside down. More heat needs more field.", mistake: "wrong-power", work: [`${num(MEV * g)} / ${num(0.0862 * T)} = ${num(1 / B)}`] },
        { value: B / T, why: `That's for 1 K. At ${T} K, kT is ${T < 1 ? "smaller" : "larger"}.`, mistake: "stopped-early", work: [`0.0862 / ${num(MEV * g)} = ${num(B / T)}`] },
      ],
      typed: { unit: "T", hint: "Write down both energies, one step in B tesla and kT at this temperature. When are they equal?" },
      solution: [`For heat we have kT = 0.0862 × ${T} = ${num(0.0862 * T)} thousandths of an eV.`, `One step in B tesla is ${g} × 0.058 × B = ${num(MEV * g)} × B.`, `They're equal when B = ${num(0.0862 * T)} / ${num(MEV * g)} = ${num(B)} T.`],
      sense: B > 45 ? "No steady magnet in the world is that strong. So heat wins at this temperature, and the atoms are hardly lined up." : "A laboratory can make a field like that, so at this temperature you can line the atoms up well. We'll do that in the next lesson.",
      proof: () => solve((b) => turning(g * MOMENT, b, 0.5, -0.5) - BOLTZMANN * T, 0, 1e5),
    };
  }
  if (kind === 1) {
    const B = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), [low, high, name] = r.pick([[2, 0.67, "sodium, at 589.6 billionths of a meter,"], [2, 0.67, "potassium, at 769.9 billionths of a meter,"], [2, 0.67, "rubidium, at 794.8 billionths of a meter,"], [0.67, 2, "aluminum, at 394.4 billionths of a meter,"]] as const), one = MEV * B, up = high / 2, down = low / 2, outer = 2 * (up + down) * one, inner = 2 * Math.abs(up - down) * one;
    return {
      question: `A line of ${name} comes from atoms dropping from an upper level with j = ½ and g = ${high} to a lower one with j = ½ and g = ${low}. In a field each level splits in two, so there are four possible drops. How far apart in energy are the two outermost of the four lines in ${B} tesla? One Bohr magneton in 1 tesla is worth 0.058 thousandths of an eV.`,
      right: { value: outer, why: `The upper level shifts by ±${num(up)} and the lower one by ±${num(down)} Bohr magnetons. The largest and smallest drops differ from the old one by ±${num(up + down)}, so they're ${num(2 * (up + down))} × ${num(one)} = ${num(outer)} apart.` },
      wrong: [
        { value: inner, why: "Those are the two inner lines, where the upper and lower levels shift the same way. The outer ones come from levels that shift in opposite directions.", mistake: "opposites-cancel", work: [`2 × (${num(Math.max(up, down))} − ${num(Math.min(up, down))}) × ${num(one)} = ${num(inner)}`] },
        { value: outer / 2, why: "That's from the old line to one of the outer ones. The other one is just as far away on the other side.", mistake: "stopped-early", work: [`(${num(up)} + ${num(down)}) × ${num(one)} = ${num(outer / 2)}`] },
        { value: 2 * outer, why: "The rungs of j = ½ are ±½, so a level shifts by g/2 Bohr magnetons, not by g.", mistake: "rungs-and-steps", work: [`2 × (${high} + ${low}) × ${num(one)} = ${num(2 * outer)}`] },
        { value: 2 * low * one, why: "You split only one of the two levels, but the photon carries the difference between both of them.", mistake: "stopped-early", work: [`2 × ${low} × ${num(one)} = ${num(2 * low * one)}`] },
      ],
      typed: { unit: "thousandths of an eV", hint: "Draw both levels, each split in two. Which drop is the largest, and which is the smallest?" },
      solution: ["On the rungs ±½, the energy shifts by ±g/2 Bohr magnetons times the field.", `The upper level shifts by ±${num(up)} and the lower one by ±${num(down)}.`, `The largest drop goes from the raised upper level to the lowered lower one, so it's larger by ${num(up)} + ${num(down)} = ${num(up + down)}. The smallest is smaller by the same amount.`, `So they're 2 × ${num(up + down)} × 0.058 × ${B} = ${num(outer)} thousandths of an eV apart.`],
      sense: "This was a real puzzle after Zeeman's discovery. There were more than three lines, in places that no picture of orbits could explain. Spin, with its g of 2, solved it.",
      proof: () => { const all = [0.5, -0.5].flatMap((a) => [0.5, -0.5].map((b) => ((high * a - low * b) * MOMENT * B * 1000) / EV)); return Math.max(...all) - Math.min(...all); },
    };
  }
  const F = r.pick([9.5, 34, 35, 94, 95]), [a, b] = r.pick([[2, 1.5], [2, 1.33], [2.65, 2], [2, 1.25], [2, 1.2], [1.5, 1.2], [2, 0.67], [1.5, 0.8]] as const), one = F / (PER_G * a), two = F / (PER_G * b);
  return {
    question: `A gas contains two kinds of atoms, one with g = ${a} and one with g = ${b}. Microwaves with ${num(F)} billion vibrations a second shine on it while the field is slowly turned up from zero. First one kind absorbs them, then the other. How many tesla apart are the two fields? For g = 1, a step takes 14 billion vibrations a second for each tesla.`,
    right: { value: two - one, why: `g = ${a} responds at ${num(F)} / ${num(PER_G * a)} = ${num(one)} T, and g = ${b} at ${num(F)} / ${num(PER_G * b)} = ${num(two)} T. The difference is ${num(two - one)} T.` },
    wrong: [
      { value: F / (PER_G * (a - b)), why: "You subtracted the two values of g first. But g is on the bottom, so you have to find each field separately.", mistake: "wrong-power", work: [`${a} − ${b} = ${num(a - b)}`, `${num(F)} / (14 × ${num(a - b)}) = ${num(F / (PER_G * (a - b)))}`] },
      { value: two, why: "That's where the second kind responds. The question asks how far apart the two fields are.", mistake: "stopped-early", work: [`${num(F)} / (14 × ${b}) = ${num(two)}`] },
      { value: one, why: "That's where the first kind responds. Now find the second one and compare.", mistake: "stopped-early", work: [`${num(F)} / (14 × ${a}) = ${num(one)}`] },
      { value: (F * (a - b)) / PER_G, why: "You put g on the top. A stronger magnet needs less field for the same step.", mistake: "wrong-power", work: [`${num(F)} × ${num(a - b)} / 14 = ${num((F * (a - b)) / PER_G)}`] },
    ],
    typed: { unit: "T", hint: "At which field does each kind have a step of exactly this size?" },
    solution: ["The photon stays the same. Each kind responds when its step g μ_B B is exactly that size.", `For g = ${a} it's 14 × ${a} = ${num(PER_G * a)} billion for each tesla, so it responds at ${num(F)} / ${num(PER_G * a)} = ${num(one)} T.`, `For g = ${b} it's ${num(F)} / ${num(PER_G * b)} = ${num(two)} T.`, `So they're ${num(two - one)} T apart.`],
    sense: "The stronger magnet responds first, because it needs less field. This is how you can tell different kinds of atoms apart.",
    proof: () => solve((x) => (b * MOMENT * x) / PLANCK / 1e9 - F, 0, 1000) - solve((x) => (a * MOMENT * x) / PLANCK / 1e9 - F, 0, 1000),
  };
};

const ideas: Idea[] = [
  {
    id: "push-or-pull", name: "Pushed or pulled by a magnet", concept: true,
    spot: "Something that isn't iron hangs, floats or cools near a strong magnet, and you're asked which way it goes, how strongly, or why.",
    teach: [
      "If you hold two strong magnets with like poles facing, you feel a push. A grape isn't a magnet. But when you bring one close, every atom in the grape turns into a very weak magnet, and always with the like pole facing yours. So the grape is pushed away, whichever pole you hold out. This is called diamagnetism, and everything has it, warm or cold.",
      "Some atoms are also small magnets from the start. Picture a crowd of compass needles that someone keeps shaking. A field turns a few more of them its way than the other way, so the whole thing gets pulled in. This is paramagnetism. With less shaking, more of them stay in line, and at half the temperature the pull is twice as strong.",
      "What you see is the sum of the two. Say the push is 12 and the pull is 24 at room temperature. That makes 12 inward. At twice the temperature the pull is only 12, and they cancel. If it's hotter still, the push wins.",
      "Both of them need a field that changes from place to place. In an even field, each small magnet is pushed one way at one end and just as hard the other way at the other end.",
    ],
    see: {
      demo: { plot: "warmmagnet" },
      guess: "The crystal in this graph contains 5 percent of a magnetic salt. Find the temperature where push and pull cancel. Then double the salt to 10 percent. Does that temperature go up, go down or stay the same?",
      saw: "It goes up from 205 K to 410 K, which is off the edge of the graph. With twice the salt, the pull is twice as strong at every temperature, so it can hold out against the same push up to twice the temperature. The flat line, which is the push, hasn't moved at all.",
    },
    plan: [
      "Ask whether the field changes from place to place. If it doesn't, there's no net force.",
      "Ask whether the atoms are magnets by themselves. If they aren't, there's only the push.",
      "The push doesn't depend on the temperature. The pull goes as one over the temperature in kelvin.",
      "Add the two with their signs.",
    ],
    say: {
      ask: "A friend says, \"Magnets only work on iron.\" What do you say?",
      points: ["Every material responds, but most only very weakly", "In every atom, a field makes small magnets that point against it, so things are pushed away", "Atoms that are already magnets get lined up and pulled in, more strongly in the cold", "Iron is a special case, many thousands of times stronger"],
      model: "Magnets work on everything, but usually so weakly that you don't notice. A field turns every atom into a tiny magnet that points against it, so a grape or a drop of water is gently pushed away. Some atoms are already small magnets. The field lines them up, and they're gently pulled in, more strongly when it's cold. Iron does something special that's many thousands of times stronger.",
    },
    step: "Everything is, a little",
    before: { lesson: "dipoles", what: "why a pair of opposite poles feels a net force only in a field that changes from place to place" },
    make: mix(moves),
  },
  {
    id: "turning-makes-moment", name: "From angular momentum to magnet",
    spot: "You know how much angular momentum something has, or how a charge goes around, and you're asked how strong a magnet it is, or the other way around.",
    teach: [
      "Watch one charged object going around in a circle and keep track of two things. One is how much mass goes around, which is the angular momentum, m v r. The other is how much charge goes around, which is the magnet, current times area, q v r / 2. Both come from the same motion. So the magnet is always q/2m times the angular momentum, whatever the size of the circle or the speed.",
      "Try it with small numbers. With 3 coulombs on 2 kilograms, q/2m = 3/4, so 8 units of angular momentum always give 6 units of magnet, on a small fast circle or a large slow one. An electron has a huge charge for its mass, so it has 8.79 × 10¹⁰ instead of 3/4. A proton has 1,836 times the mass, so it's a far weaker magnet.",
      "Spin doesn't follow this rule. For the same angular momentum it's twice the magnet. So we put a number g into the rule, μ = g (q/2m) J. It's 1 for an orbit, 2 for the spin of an electron, and a whole atom has its own.",
      "Something with no total charge can still be a magnet. What counts isn't how much charge there is, but how much of it goes around, and around how large an area.",
    ],
    see: {
      demo: { plot: "magnetlevels" },
      guess: "Set g to 1 and the field to 1 tesla, and read off the photon that climbs one step. Then raise g to 2, with the same angular momentum. What do you think will happen to the photon?",
      saw: "It goes from 14.0 to 28.0 GHz. With g = 2, the same angular momentum makes twice the magnet, so it takes twice the energy to climb one step.",
    },
    plan: [
      "Ask what's going around: an electron, a proton or a charged object. Use its own charge and mass.",
      "Ask whether it's an orbit, a spin or a mixture, and find g.",
      "Use μ = g (q/2m) J. For electrons, count in Bohr magnetons: each unit ħ makes g of them.",
      "If there are several parts, turn each one into a magnet first, and only then add them with their signs.",
    ],
    say: {
      ask: "A neutron has no charge. So how can it be a magnet?",
      points: ["A magnet needs charge that goes around, not charge left over", "Inside there are positive and negative parts that add up to zero", "They don't all move alike, so their magnets don't cancel", "A spinning disc with plus on the rim and minus near the hub does the same thing"],
      model: "Having no total charge doesn't mean there are no charges inside. Think of a spinning disc with plus charge on its rim and just as much minus charge near the hub. The total is zero, but the rim goes around a much larger area, so there's a magnet left over. In the neutron the parts are quarks. Their charges add up to zero, but their spins and motions still make a magnet.",
    },
    step: "A circling charge is a magnet",
    before: { lesson: "rotation", what: "angular momentum, and why it is mass times speed times distance from the center" },
    make: moment,
  },
  {
    id: "circling-rate", name: "Circling around the field",
    spot: "An atom, a nucleus or a muon with spin is in a steady field, and you're asked how fast it circles, what angle it leans at, or what the rate tells you.",
    teach: [
      "Spin a toy top and let it lean. Gravity keeps trying to tip it over, but it doesn't fall. Instead its axis moves around the vertical, always leaning by the same amount, because a torque moves the axis of a spinning object sideways. An atomic magnet in a field does the same thing. It circles around the direction of the field and never gets any closer.",
      "How fast does it circle? Take an arrow of length 10 that leans at 30°, so its tip is 5 away from the axis. Say the torque at that angle moves the tip by 10 each second. Moving 10 on a circle of radius 5 is 2 radians a second. Now let the arrow lie at 90°. The tip is 10 away, and the torque is twice as strong, so it moves 20 each second. That's 2 radians a second again, so the angle drops out.",
      "What's left is the magnet divided by the angular momentum, times the field: ω = μ B / J = g (q/2m) B. So if you count the turns, you know the field, or in a known field you know g. In 1 tesla an electron's spin makes 28 billion turns a second, and a proton's makes 42.6 million.",
    ],
    see: {
      demo: { plot: "muonturn" },
      guess: "A muon is a short-lived relative of the electron, and when it decays it throws out an electron, mostly along its spin. The waves in the counter show its spin going around. In 5 thousandths of a tesla, one turn takes 1.48 millionths of a second. How long will it take in twice the field?",
      saw: "It takes 0.74 millionths of a second, half as long, because the rate is proportional to the field. With no field the waves are gone, and all you see is the muons slowly dying out.",
    },
    plan: [
      "Ask whose spin it is. Use its own rate in 1 tesla, or work it out from g (q/2m).",
      "Multiply by the field in tesla. The angle and the length of the arrow don't matter.",
      "Check whether the question asks for turns or radians. One turn is 2π radians.",
      "If you think it should tip toward the field, ask where its energy would go.",
    ],
    say: {
      ask: "Why doesn't an atomic magnet in empty space swing into line with the field, the way a compass needle does?",
      points: ["The atom has angular momentum, like a spinning top", "The torque from the field moves its arrow sideways, not toward the field", "Its energy depends on the angle, so to line up it has to give energy away", "A needle has friction for that, but the lone atom has nothing"],
      model: "The atom has spin, so it behaves like a top and not like a needle. The field exerts a torque on it, but that moves its axis sideways, so it circles around the field at a fixed angle. To line up it would have to lose energy, because its energy depends on the angle. A compass needle loses energy to friction. An atom alone in space has nothing to give it to, so it just keeps circling.",
    },
    step: "A magnet that spins does not just turn over",
    before: { lesson: "gyroscopes", what: "why a spinning wheel responds to a torque by moving sideways" },
    make: circling,
  },
  {
    id: "fighting-the-change", name: "The push made in every atom",
    spot: "A field is switched on, and you're asked what extra motion or magnetism the electrons get, which way it points, or how large an atom is.",
    teach: [
      "Push a strong magnet toward a copper ring hanging on a thread, and the ring swings away. While the field through it grows, an electric field drives a current around the ring, and that current makes a magnet that works against yours. Hold the magnet still and the current dies, because copper has resistance. Now imagine a ring with no resistance at all. The current would keep going, and so would the push. An electron's orbit in an atom is like that ring.",
      "How much does one electron gain? A growing field pushes it along its circle, and that push is proportional to r. The lever arm is also r, so the gain goes as r². The angular momentum grows by q r² B / 2, and that makes a magnet of q² r² B / 4m. Only the final field counts. If you switch it on slowly, the push is weaker but lasts longer.",
      "The extra magnet always points against the field, whichever way the electron was going. One electron speeds up and another slows down, but both changes point the same way, so they add up over all the electrons.",
      "An electron spread out over a ball has only two of its three directions at right angles to the field, and that turns the quarter into a sixth. In 1 tesla the gain is only a few millionths of a Bohr magneton.",
    ],
    see: {
      demo: { plot: "warmmagnet" },
      guess: "Set the salt to 0, so all that's left is the plain crystal, with no atoms that are magnets by themselves. How do you think the push will change between 50 K and 400 K?",
      saw: "It doesn't change at all. The line is flat at −12 millionths. The push depends on the charge and mass of the electrons and on how far out they are, and heat hardly affects any of those.",
    },
    plan: [
      "Is it a flat circle with the field straight through it, or a ball? Use q²/4m for the circle and q²/6m for the ball.",
      "Multiply by r² and by B. Don't forget to square the power of ten of the distance.",
      "Give it a minus sign, because it always points against the field.",
      "Multiply by the number of electrons that take part. You don't need the temperature.",
    ],
    say: {
      ask: "In helium, the two electrons cancel each other's magnetism. So why is helium still pushed away by a magnet?",
      points: ["Their own magnets do cancel", "While the field is switched on, each electron gets a little extra motion", "That extra motion always works against the field, whichever way the electron was going", "So the extra pieces add up, and nothing in the atom wears them away"],
      model: "Before the magnet comes, the two cancel. While its field grows, an electric field in circles changes the motion of both electrons. For each of them, the change makes a small magnet that points against the field, no matter how it was moving before. So these two pieces add up instead of canceling. There's no friction inside an atom, so they last as long as the field does, and the atom is pushed toward the weaker field.",
    },
    step: "Pushed away: how it works",
    before: { lesson: "induction", what: "how a changing magnetic field makes an electric field in circles, and which way it drives a current" },
    make: against,
  },
  {
    id: "from-a-carousel", name: "The atom seen from a carousel",
    spot: "A whole atom with many electrons is in a weak field, light from atoms splits in a field, or a rate of q B / 2m comes up.",
    teach: [
      "Film an atom with a camera that slowly turns. In the film, all the electrons seem to be pushed a little sideways, only because the camera is turning. The faster an electron moves, the larger this apparent push is, 2 m v ω. Now switch on a magnetic field. It pushes sideways too, and again a faster electron is pushed harder, by q v B.",
      "So let the camera turn just fast enough that one cancels the other: 2 m v ω = q v B. The speed drops out, and ω = q B / 2m. In that film you can't tell there's a field, for any electron, fast or slow, near or far. The pushes between the electrons look the same as before, because turning the camera doesn't change any distances.",
      "Now you know what really happens. The whole atom does what it always did while it's carried around at this rate, 14 billion turns a second in 1 tesla. An electron that circles the same way gains that much, and one that circles the other way loses it. In the light from the atoms, this shows up as extra lines on both sides.",
      "There's one condition. The camera has to turn slowly compared with the electrons. They go around some 10¹⁵ times a second or more, so in any laboratory field it does.",
    ],
    see: {
      demo: { plot: "magnetlevels" },
      guess: "Set j to 1 and g to 1, which is a pure orbit, and the field to 1 tesla. In this field an atom's orbits are carried around 14 billion times a second. Which photon do you think will climb one step of the ladder?",
      saw: "It takes a photon of 14.0 GHz, exactly the rate of the carousel. Raise the field to 2 tesla and both become 28. The carousel and the ladder tell the same story.",
    },
    plan: [
      "Make sure all the moving particles have the same ratio of charge to mass, and that the field is weak.",
      "Turn at ω = q B / 2m. For electrons, that's 14 billion turns a second for each tesla.",
      "Seen from there, nothing has changed. Seen from the ground, add this rotation to everything.",
      "For spins, use twice the rate.",
    ],
    say: {
      ask: "A xenon atom has 54 electrons that all push on each other. How can you say what a weak field does to them without a computer?",
      points: ["Seen from something that turns, moving objects seem to be pushed sideways", "At the right rate, that cancels the magnetic push for every electron", "The pushes between electrons depend only on distances, so they look the same", "So the atom does what it did before, while it slowly turns as a whole"],
      model: "Look at the atom from a carousel. From there, moving things seem to be pushed sideways, just as they are in a magnetic field. At the right rate the two cancel, and they do it for all the electrons at once, because every electron has the same charge and mass. Their pushes on each other look the same from there too. So the atom goes on as if there were no field, and seen from the ground, it slowly turns as a whole.",
    },
    step: "Look at it from a carousel",
    before: { lesson: "gyroscopes", what: "the Coriolis force you feel when you walk on something that turns" },
    make: carousel,
  },
  {
    id: "old-physics-zero", name: "Why classical physics has no magnets", concept: true,
    spot: "The question asks what classical physics says about magnets, what a magnetic force can and can't do, or what our pictures have borrowed.",
    teach: [
      "Imagine a huge hall full of skaters who bump into each other all day. Say that only effort decides how many skate each way. Going left takes as much effort as going right, so as many go left as right. Now add a wind that never pushes anyone forward or back, but only turns them a little to the side. Nobody has to work any harder or less hard, so the count stays the same.",
      "Heat works like that. By Boltzmann's rule, the chance of a motion depends only on its energy. And a magnetic force is like that wind. It's always at a right angle to the motion, so it does no work and changes no energy. So with a field, as many charges go one way as the other, just as they did without it. There's no net current, and so there's no magnet.",
      "This is exact, for any field, any temperature and any material. So strictly classical physics has no magnets at all, not even weak ones. But there's a magnet holding a note on your refrigerator door, so the world can't be classical.",
      "What saves the magnets is that angular momentum inside an atom comes in fixed amounts, which heat can't wear away bit by bit. Our pictures took that for granted.",
    ],
    plan: [
      "Ask whether the body has settled at some temperature. Boltzmann's rule only works if it has.",
      "Ask whether the field changes the energy of a motion. A magnetic field doesn't.",
      "Then nothing changes, and there's as much current one way as the other.",
      "If an argument does give you magnetism, look for what it assumes: angular momentum of a fixed size that never wears out.",
    ],
    say: {
      ask: "How can a refrigerator magnet prove that the world isn't classical?",
      points: ["In classical physics, heat shares out motions by their energy alone", "A magnetic force does no work, so it changes no energy", "Then as many charges go one way as the other, and there's no net current", "Real magnets need angular momentum in fixed amounts that heat can't wear down"],
      model: "In classical physics, heat shares out all motions by their energy. A magnetic force only pushes sideways and does no work, so it changes no energy. Then just as many electrons go one way as the other, with a field or without it, and there's no current left to make a magnet. But the magnet stays on the door for years. So the electrons in it must have angular momentum in fixed amounts that heat can't take away, and that's quantum physics.",
    },
    step: "Classical physics gives exactly zero",
    before: { lesson: "statistical-mechanics", what: "Boltzmann's rule: how energy and temperature set the chance of a state" },
    make: mix(zero),
  },
  {
    id: "rungs-and-length", name: "The ladder and the whole length",
    spot: "You're given j or asked for it, along with values along a direction, a number of beams or levels, or J², the square of the total angular momentum.",
    teach: [
      "Think of a building where the elevator stops only at whole floors, one unit apart. There are as many floors above the ground as below, so it has to look the same upside down. You can do that in two ways. Either there's a floor at street level, and the stops are 2, 1, 0, −1 and −2, or the street is halfway between two floors, and the stops are 1½, ½, −½ and −1½. We call the top floor j, so j is a whole number or a whole number and a half. From top to bottom there are 2j steps, and that makes 2j + 1 floors.",
      "An atom's angular momentum along any line works like that elevator. You always find it on a floor and never between two.",
      "What about the whole arrow? By the Pythagorean theorem, J² = J_x² + J_y² + J_z². No direction is special, so on average all three are the same. For j = 1 the floors are 1, 0 and −1, with the squares 1, 0 and 1, so the average is ⅔. Three times that is 2, which is 1 × 2. In general it's j (j + 1).",
      "So the whole arrow is longer than the top floor is high. Even at the top some of it is sideways, and nobody can say which way.",
    ],
    see: {
      demo: { plot: "magnetlevels" },
      guess: "Each line in this graph is one rung. Set j to 1 and count the lines. Then set j to 1.5. How many will there be, and will one of them stay at zero?",
      saw: "For j = 1 there are three, and the middle one stays at zero. For j = 1.5 there are four, two above and two below, with none at zero. When j is a whole number and a half, there's no rung in the middle.",
    },
    plan: [
      "Write out the ladder: j, j − 1, and so on down to −j. Count rungs or steps, whichever the question asks for.",
      "For the whole length use J² = j (j + 1), in units of ħ².",
      "For the sideways part, subtract the square of the rung from J².",
      "Check whether the question asks for the length or its square, and take a square root if you need to.",
    ],
    say: {
      ask: "If j is the largest value along a line, why is J² equal to j (j + 1) and not j²?",
      points: ["J² is the sum of the squares along three directions", "No direction is special, so on average the three are equal", "Three times the average of the squared rungs is j (j + 1)", "So the arrow is longer than its highest rung and never lies fully along the line"],
      model: "J² is the sum of three squares, one for each direction. No direction is special, so on average they're equal, and J² is three times the average of the squared rungs. For j = 1 the squares are 1, 0 and 1. Their average is two thirds, and three times that is 2, not 1. So the whole arrow is longer than anything you can find along one line, and even on the highest rung some of it is sideways.",
    },
    step: "Only certain directions",
    before: { lesson: "vectors", what: "how the parts of an arrow and its whole length are related by the Pythagorean theorem" },
    make: ladder,
  },
  {
    id: "energy-steps", name: "Levels that fan out",
    spot: "An atom with a given g is in a field, and the question is about energies, photons, microwaves, or lines of light that split.",
    teach: [
      "Hold a compass needle and turn it away from north. You have to do a little work, and the farther you turn it, the more work it takes. So the energy of a magnet depends on its angle to the field. A needle can point at any angle, so it can have any energy between the lowest and the highest.",
      "An atom can only be on its rungs. So it can have only certain energies, one for each rung, evenly spaced: U = g μ_B B times the number of the rung. Without a field, all the rungs have the same energy. Turn up the field, and they spread out like the ribs of a hand fan.",
      "In 1 tesla, a Bohr magneton is worth 0.058 thousandths of an electronvolt. So with g = 2 the step is 0.116, and with g = 1.5 it's 0.087. The number j tells you how many steps there are, not how large they are.",
      "A photon that brings exactly one step, h f = g μ_B B, lifts the atom by one rung. That takes 14 billion vibrations a second for each unit of g and each tesla. It's also the rate at which the atom circles if you think of it as a top. That's no accident, because one step is ħ times that rate in radians per second.",
    ],
    see: {
      demo: { plot: "magnetlevels" },
      guess: "Read off one step for j = 0.5 and g = 2 in 1 tesla. Then set j to 2, with the same g and the same field. Does the step get larger, get smaller or stay the same?",
      saw: "It stays at 0.116 thousandths of an electronvolt, and the photon stays at 28.0 GHz. There are five levels now, so the whole fan is wider. But the distance between neighbors depends only on g and on the field.",
    },
    plan: [
      "One step is g μ_B B. For a photon, that's 14 GHz times g times B.",
      "For a level, multiply the step by the number of its rung, with its sign.",
      "From bottom to top there are 2j steps.",
      "For a line of light, take the difference between two levels, and let each one shift with its own g.",
      "Compare the step with kT to see how much heat matters.",
    ],
    say: {
      ask: "Why does one line in the light from an atom split into several when you switch on a magnet?",
      points: ["A line comes from a drop between two levels", "In a field each level splits into 2j + 1 levels, one for each rung", "They're g μ_B B apart, and each level has its own g", "So there are several drops with slightly different energies, and that gives several colors"],
      model: "Each line comes from atoms dropping from one level to another, and the photon carries away the difference in energy. In a field, the atom can only be on certain rungs, and each rung has a slightly different energy. So one level becomes several, close together. Now there are several possible drops with slightly different energies, and they give several lines with slightly different colors. The stronger the field, the farther apart they are.",
    },
    step: "A ladder of energies",
    before: { lesson: "waves-and-particles", what: "photons with the energy h f, and energy levels in an atom" },
    make: steps,
  },
];

export const coach: LessonCoach = {
  lesson: "magnetism-of-matter", mistakes, ideas,
  questions: {
    // A frog can be made to float in the air above the middle of a very strong magnet.
    "17a903b": {
      idea: "push-or-pull", level: 2, options: [null, { mistake: "magnets-pull", work: ["Magnets act on iron. The frog reacts, so there must be iron in it."] }, { mistake: "magnets-pull", work: ["Frogs have nothing to do with magnets, so it must be gravity that changed."] }],
      solution: [
        "Something holds the frog up against its weight, and nothing is touching it. So the magnet must be pushing on it.",
        "Which way does it push? The field is strongest inside the magnet and fades as you go up. The frog is pushed up, so it's pushed toward the weaker field.",
        "Being pushed toward the weak field is what diamagnetic means, and it's what water does. A frog is mostly water.",
        "Iron would be pulled the other way, down into the strong field.",
      ],
      sense: "The push on each atom is tiny, but so is each atom's weight. In 16 tesla, with a field that fades by about 80 tesla per meter, the two are equal.",
    },
    // How strong a magnet is an electron with one unit of angular momentum?
    "8ignfl": {
      idea: "turning-makes-moment", level: 1,
      typed: [
        { value: 18.54, why: "Spin is twice as strong for the same angular momentum. But here it's just q/2m times one unit, with nothing extra.", mistake: "other-case", work: ["2 × 1.055 × 8.79 = 18.54"] },
        { value: 92.7, why: "The digits are right, but you're off by one power of ten. Add the exponents: −34 + 10 = −24.", mistake: "lost-number", work: ["1.055 × 8.79 = 9.27", "read as 92.7 × 10⁻²⁴"] },
        { value: 8.33, why: "You divided the two numbers. The rule says to multiply the angular momentum by q/2m.", mistake: "wrong-power", work: ["8.79 / 1.055 = 8.33"] },
        { value: 4.64, why: "The 2 on the bottom is already in the 8.79 × 10¹⁰, so you halved it a second time.", mistake: "lost-number", work: ["1.055 × 8.79 / 2 = 4.64"] },
      ],
      solution: ["A circling charge makes a magnet that's proportional to its angular momentum: μ = (q/2m) J.", "Here J is one unit, 1.055 × 10⁻³⁴ J·s, and q/2m is 8.79 × 10¹⁰.", "Digits: 1.055 × 8.79 = 9.27. Powers of ten: −34 + 10 = −24.", "So μ = 9.27 × 10⁻²⁴ A·m²."],
      sense: "That's tiny, but a cubic centimeter of iron has nearly 10²³ atoms with about two of these each. When they're lined up, they make a strong magnet.",
    },
    // A neutron has no electric charge, and yet it is a magnet.
    xvvidv: {
      idea: "turning-makes-moment", level: 2, options: [{ mistake: "opposites-cancel", work: ["There's no charge, so there's no current and no magnet."] }, { mistake: "opposites-cancel", work: ["The charge is zero, so the mass must be doing it."] }, null],
      solution: ["All the magnetism we know of comes from charge, either charge that goes around or the spin of charged particles.", "The neutron has no total charge. But zero can also be a sum of plus and minus.", "Magnets don't add up like charges. A plus part and a minus part can move differently, and then their magnets don't cancel.", "So there must be charged parts inside."],
      sense: "A spinning disc with plus charge on the rim and minus charge near the hub is like that. It's neutral, but it's still a magnet.",
    },
    // A proton circles 42.6 million times a second in a field of 1 tesla. How many times in the Earth's field?
    "1s2whdt": {
      idea: "circling-rate", level: 1,
      typed: [
        { value: 2.13, why: "The digits are right. But a million times a millionth is 1, so it's just 42.6 × 50.", mistake: "lost-number", work: ["42.6 × 50 = 2,130, read as thousands"] },
        { value: 852000, why: "You divided by 50. The Earth's field is 50 millionths of a tesla, so multiply the 42.6 million by 50 millionths.", mistake: "wrong-power", work: ["42.6 million / 50 = 852,000"] },
        { value: 1400000, why: "That's the rate for an electron's spin. A proton is far heavier and circles much more slowly.", mistake: "other-case", work: ["28 billion × 50 millionths = 1,400,000"] },
        { value: 13383, why: "There's an extra 2π in there. The 42.6 million already counts whole turns.", mistake: "lost-number", work: ["2,130 × 2π = 13,383"] },
      ],
      solution: ["The rate of circling is g (q/2m) B, so it's proportional to the field.", "In 1 tesla it's 42.6 million turns a second.", "The Earth's field is 50 millionths of a tesla, so the rate is 42.6 million × 50 millionths.", "A million times a millionth is 1, and that leaves 42.6 × 50 = 2,130 turns a second."],
      sense: "The field is 20,000 times weaker than 1 tesla, so the rate is 20,000 times slower. Two thousand vibrations a second is a tone you can hear.",
    },
    // One atomic magnet is alone in empty space, at 60° to a steady field.
    "95q5b1": {
      idea: "circling-rate", level: 2, options: [{ mistake: "like-a-compass", work: ["The field pulls it toward its own direction, so after an hour it must be there."] }, null, { mistake: "runs-down", work: ["Everything that circles slows down in the end."] }],
      solution: ["The atom has angular momentum, so it behaves like a spinning top.", "The torque from the field is at a right angle to its arrow. It moves the tip sideways, around the direction of the field, and never toward it.", "To get closer to the field it would have to lose energy, because its energy depends on the angle. There's nothing around to take it.", "There's no friction, so it doesn't slow down either. It's still circling at 60°."],
      sense: "In an hour, the spin of an electron in 1 tesla makes about 10¹⁴ turns, and the angle hasn't changed.",
    },
    // Two electrons circle in opposite directions, so their magnets cancel. A magnet comes near.
    chrcjw: {
      idea: "fighting-the-change", level: 2, options: [{ mistake: "opposites-cancel", work: ["The electrons go opposite ways, so the changes do too, and plus and minus make zero."] }, null, { mistake: "one-effect", work: ["A magnet lines things up with its field and pulls them in."] }],
      solution: ["While the field grows, there's an electric field in circles around it, all in the same direction.", "It pushes one electron along its motion and the other against it. So one speeds up and the other slows down.", "More motion one way and less motion the other way change the total in the same direction.", "Induction always works against the change that causes it, so this change is against the field. Both extra pieces point that way, and they add up."],
      sense: "You can see it in the formula too. In −q² r² B / 4m the charge is squared, and there's no letter for which way the electron goes.",
    },
    // What makes Larmor's theorem work for a complicated atom with many electrons?
    zzf576: {
      idea: "from-a-carousel", level: 2, options: [null, { mistake: "too-messy", work: ["Pushes between electrons would spoil it, so there can't be any."] }, { mistake: "too-messy", work: ["There are so many electrons and just one short rule, so the field can't be doing much."] }],
      solution: ["Seen from a carousel, every moving object seems to be pushed sideways, by 2 m v ω. In a field, every moving charge really is pushed sideways, by q v B.", "They cancel when ω = q B / 2m. The speed has dropped out, and all that's left of the electron is its charge divided by its mass.", "All electrons have the same ratio of charge to mass, so one turning rate works for all of them at once.", "Their pushes on each other depend only on distances, and those look the same from a carousel."],
      sense: "If you put in one particle with a different mass, no single carousel would work for all of them.",
    },
    // Why can classical physics not explain any magnet?
    kkjks8: {
      idea: "old-physics-zero", level: 2, options: [{ mistake: "half-classical", work: ["If classical physics fails here, it must be missing a formula."] }, null, { mistake: "half-classical", work: ["The pictures gave nearly the right sizes, so there can't be much missing."] }],
      solution: ["Take a body that has settled at some temperature. By Boltzmann's rule, the chance of any motion depends only on its energy.", "A magnetic force is always at a right angle to the motion. It does no work, so it changes no energy.", "So every motion is as likely with the field as without it, and as many electrons go left as right.", "That leaves no net current, and so no magnetism, at any temperature and in any field."],
      sense: "Exactly zero is a strong statement. The magnet on your refrigerator door contradicts it, and that's how we know something new is going on.",
    },
    // An atom has j = 2. What is J², in units of ħ²?
    "3jvvt8": {
      idea: "rungs-and-length", level: 2,
      typed: [
        { value: 4, why: "That's the square of the highest rung. The arrow never lies fully along z, so the square of the whole arrow is larger.", mistake: "plain-arrow", work: ["2² = 4"] },
        { value: 2, why: "That's the average of J_z² alone. The other two directions have just as much, so multiply it by three.", mistake: "lost-number", work: ["(4 + 1 + 0 + 1 + 4) / 5 = 2"] },
        { value: 7.5, why: "You divided by 4. The rung at 0 counts too, so there are five.", mistake: "rungs-and-steps", work: ["10 / 4 = 2.5", "3 × 2.5 = 7.5"] },
        { value: 30, why: "You didn't divide the sum of the squares by the number of rungs, five.", mistake: "stopped-early", work: ["4 + 1 + 0 + 1 + 4 = 10", "3 × 10 = 30"] },
      ],
      solution: ["By the Pythagorean theorem, J² is J_x² + J_y² + J_z².", "The five rungs 2, 1, 0, −1 and −2 have the squares 4, 1, 0, 1 and 4. They add up to 10, so the average is 10 / 5 = 2.", "No direction is special, so x and y have the same average, and 3 × 2 = 6.", "The rule agrees: j (j + 1) = 2 × 3 = 6."],
      sense: "The arrow is √6 = 2.45 units long, but you never find more than 2 along any line.",
    },
    // An electron's spin circles 28 billion times a second in 1 tesla, and a photon of 28 GHz lifts it.
    "15a1qyv": {
      idea: "energy-steps", level: 2, options: [{ mistake: "two-views", work: ["Turns per second and electronvolts are different things, so they have nothing to do with each other."] }, { mistake: "two-views", work: ["The numbers agree, so one must be causing the other."] }, null],
      solution: ["If you think of it as a top, the spin circles at the rate ω = g (q/2m) B.", "If you think of it as a ladder, one step is g μ_B B, and μ_B is (q/2m) ħ. So the step is ħ × g (q/2m) B, which is ħ ω.", "A photon that brings this step has h f = ħ ω, so f is the number of turns a second.", "Both come from the same combination, g (q/2m) B, so it's no coincidence."],
      sense: "It works for a proton too, with 42.6 million turns a second in 1 tesla and radio photons of 42.6 MHz.",
    },
  },
};
